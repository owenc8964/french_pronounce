#!/usr/bin/env node
/* 每種題目寫一篇，測寫作模板撐不撐得住（2026-12-17 Owen：「每個主題都做一次」「再去回測…找到一個高分又不會太複雜的版本」）
   用 pocket.html 真正的填字函式組文章，骨架不能改。題目和填的內容都是 Claude 寫的，⛔ 不是考題，也不是 Lucas 的。
   node tools/tpl_topic_test.js（全文）｜ node tools/tpl_topic_test.js sum（只看表）
   改完一定要逐篇讀切不切題，⛔ 不能只看字數過關 */
const fs = require('fs'), path = require('path'), { tasks } = require('../assets/tcf/pocket/src/pocket_tpl.js');
const h = fs.readFileSync(path.join(__dirname, '../pocket.html'), 'utf8');
const { tplParas } = new Function(h.slice(h.indexOf('const PALIAS ='), h.indexOf('const tfmt =')) + h.slice(h.indexOf('const wcnt ='), h.indexOf('function tplView(')) + ';return { tplParas };')();
const R = [], D = { 健: 0, 錢: 1, 友: 2, 活: 3, 學: 4, 環: 5, 時: 6, 新: 7, 自: 8 };
/* 第三題：題目、立場（+ 贊成、- 反對，或自己寫的做法）、兩個方向、文章重點 1／2、人、他做了什麼、其他改的格 */
const A = (zh, topic, st, a, p1, p2, who, why, act, o) => R.push({ t: 't3', zh, m: 'f', a, w: Object.assign({ '題目': topic, '我的做法': st === '+' ? 'encourager §' : st === '-' ? 'limiter §' : st, '文章 1 的重點': p1, '文章 2 的重點': p2, '人': who, '他們有什麼不同': why, '他做了什麼': act }, o) });
A('科技：手機進教室', 'l’usage du téléphone en classe', '-', '學時', 'acquérir de nouvelles connaissances', 'nuire à la concentration', 'élèves', 'écoutent mieux en classe', 'laisse son téléphone à la maison');
A('工作：一週上班四天', 'la semaine de quatre jours', '+', '健學', 'rendre la vie plus agréable', 'entraîner des frais supplémentaires', 'employés', 'ont trois jours de repos', 'revient au bureau bien reposé');
A('教育：回家作業', 'les devoirs à la maison', '-', '健活', 'acquérir de nouvelles connaissances', 'demander du temps et des efforts', 'élèves', 'sont déjà fatigués après l’école', 'a moins de devoirs');
A('家庭：跟祖父母同住', 'la vie avec les grands-parents', '+', '友錢', 'être plus efficace', 'provoquer des conflits', 'enfants', 'ne restent plus seuls après l’école', 'habite avec ses grands-parents', { '誰': 'une famille' });
A('環境：市中心禁止汽車', 'l’usage de la voiture en ville', '-', '環健', 'être plus efficace', 'augmenter la pollution', 'habitants', 'respirent un air plus propre', 'se déplace à vélo');
A('飲食：學校素食餐', 'le repas végétarien à la cantine', '+', '環健', 'réduire la pollution', 'provoquer des conflits', 'élèves', 'mangent moins de viande', 'mange plus de légumes');
A('二選一：網購或去商店', 'l’achat en ligne', 'choisir l’achat en ligne', '錢時', 'être plus efficace', 'entraîner des risques', 'consommateurs', 'comparent facilement les prix', 'achète en ligne');
A('二選一：城市或鄉下', 'la vie à la campagne', 'choisir la vie à la campagne', '健活', 'rendre la vie plus agréable', 'demander du temps et des efforts', 'habitants', 'respirent un air plus propre', 'vit loin du bruit', { '小缺點': 'demander du temps et des efforts' });
A('旅行：跟團', 'le voyage en groupe', '+', '友活', 'rendre la vie plus agréable', 'entraîner des frais supplémentaires', 'voyageurs', 'partagent les mêmes activités', 'part avec un guide');
A('文化：博物館免費', 'la gratuité des musées', '+', '錢活', 'acquérir de nouvelles connaissances', 'entraîner des frais supplémentaires', 'habitants', 'ne paient plus l’entrée', 'visite un musée le week-end');
A('移民：先學語言', 'l’apprentissage de la langue avant le départ', '+', '友學', 'acquérir de nouvelles connaissances', 'demander du temps et des efforts', 'nouveaux arrivants', 'parlent plus facilement avec leurs voisins', 'parle la langue du pays', { '為什麼 2': 'on développe de nouvelles compétences' });
A('醫療：線上看診', 'la consultation médicale en ligne', '-', '健活', 'être plus efficace', 'entraîner des risques', 'patients', 'ont besoin d’un vrai examen', 'voit son médecin au cabinet');
A('難題：街頭塗鴉', 'les dessins sur les murs de la ville', '-', '錢活', 'rendre la vie plus agréable', 'provoquer des conflits', 'habitants', 'paient moins pour le nettoyage', 'vit dans une rue propre', { '好處 2': 'préserver la beauté de la ville', '為什麼 2': 'les rues sont plus belles', '結果': 'se sentir fier' });
A('難題：履歷放照片', 'la photo sur le CV', '-', '學學', 'être plus efficace', 'générer des inégalités', 'employés', 'sont choisis pour leurs compétences', 'cherche un travail', { '好處 1': 'créer une société plus juste', '人': 'jeunes', '好處 2': 'lutter contre les inégalités', '為什麼 2': 'on regarde d’abord l’expérience', '結果': 'obtenir un entretien plus facilement' });
A('難題：直接給窮人錢', 'l’aide directe aux personnes pauvres', '+', '活學', 'rendre la vie plus agréable', 'générer des inégalités', 'citoyens', 'achètent ce dont ils ont vraiment besoin', 'suit une formation', { '為什麼 2': 'on développe de nouvelles compétences', '結果': 'trouver un emploi', '怎樣': 'mieux accompagnés' });
A('難題：打獵', 'la chasse', '-', '活環', 'élargir son cercle social', 'entraîner des risques', 'habitants', 'se promènent sans danger', 'respecte les animaux', { '怎樣': 'mieux protégés' });
/* 12-18 題目集裡「自己的生活」那幾組：結尾不能說幫助整個社會 */
A('生活：合租', 'la vie en colocation', '+', '錢友', 'réduire les dépenses', 'provoquer des conflits', 'jeunes', 'partagent le loyer', 'habite avec des amis');
A('生活：電子書', 'le livre numérique', '+', '時新', 'être plus efficace', 'nuire à la santé', 'jeunes', 'ont toujours un livre avec eux', 'lit des romans étrangers sur sa tablette');
A('生活：一個人旅行', 'le voyage en solo', '+', '自新', 'acquérir de nouvelles connaissances', 'entraîner des risques', 'voyageurs', 'choisissent leur propre rythme', 'part seul');
A('生活：外食', 'le dîner au restaurant', '-', '錢健', 'élargir son cercle social', 'entraîner des frais supplémentaires', 'parents', 'cuisinent à la maison', 'prépare ses repas');
A('生活：自製清潔用品', 'la fabrication de produits à la maison', '+', '錢環', 'réduire les dépenses', 'entraîner des risques', 'consommateurs', 'utilisent des ingrédients simples', 'fabrique son savon');
A('生活：同事做朋友', 'l’amitié entre collègues', '+', '友活', 'élargir son cercle social', 'provoquer des conflits', 'employés', 's’entraident plus facilement', 'a des amis au bureau');
A('生活：帶寵物上班', 'la présence d’un animal au bureau', '+', '健友', 'rendre la vie plus agréable', 'nuire à la concentration', 'employés', 'font des pauses plus agréables', 'vient au bureau avec son chien');
A('生活：跟爸媽住', 'la vie chez ses parents', '+', '錢友', 'réduire les dépenses', 'provoquer des conflits', 'jeunes', 'ne paient pas de loyer', 'habite encore chez ses parents');
A('設施：監視器', 'la vidéosurveillance en ville', 'développer §', '活友', 'garantir la sécurité', 'entraîner des frais supplémentaires', 'habitants', 'se sentent plus en sécurité', 'rentre tard le soir', { '好處 2': 'améliorer la vie en ville', '為什麼 2': 'les rues deviennent plus sûres', '結果': 'marcher sans crainte', '建議': 'établir des règles claires' });
A('習慣：塑膠', 'l’usage du plastique', 'éviter §', '環錢', 'être plus efficace', 'augmenter la pollution', 'consommateurs', 'produisent moins de déchets', 'utilise un sac en tissu');
A('大型運動賽事', 'les grands événements sportifs', '+', '友活', 'rendre la vie plus agréable', 'entraîner des frais supplémentaires', 'habitants', 'partagent la même passion', 'assiste à un match');
A('動物園', 'les zoos', '-', '環新', 'acquérir de nouvelles connaissances', 'demander du temps et des efforts', 'enfants', 'peuvent les observer dans la nature', 'visite une réserve naturelle', { '好處 1': 'mieux respecter les animaux' });
const K2 = ['稱呼', '多久', '做了什麼', '為了什麼', '最喜歡什麼', '一起做了什麼', '認識了什麼', '還讓我做到什麼', '繼續做什麼'];
const B = (zh, ...v) => R.push({ t: 't2', zh, m: 'f', a: '', w: Object.fromEntries(K2.map((k, i) => [k, v[i]])) });
B('課程：烹飪課', 'Salut à tous !', 'quelques mois', 'suivre un cours de cuisine', 'acquérir de nouvelles compétences', 'le travail en équipe', 'préparé un repas ensemble', 'des recettes traditionnelles', 'renforcer ma confiance en moi', 'approfondir mes connaissances');
B('工作：培訓', 'Chers collègues,', 'quelques jours', 'suivre une formation professionnelle', 'perfectionner mes compétences', 'les conseils concrets du formateur', 'préparé une présentation en petits groupes', 'des méthodes simples pour gérer mon temps', 'améliorer ma façon de travailler', 'approfondir mes connaissances');
B('工作：公司一天培訓', 'Chers collègues,', 'quelques jours', 'participer à une journée de formation dans notre entreprise', 'acquérir de nouvelles compétences', 'les conseils concrets du formateur', 'préparé une présentation en petits groupes', 'des méthodes simples pour gérer mon temps', 'améliorer ma façon de travailler', 'relever de nouveaux défis');
B('工作：自己打 participer à', 'Chers collègues,', 'une semaine', 'participer à une journée de formation au sein de mon entreprise', 'perfectionner mes compétences', 'le travail en équipe', 'préparé une présentation en petits groupes', 'des méthodes simples pour gérer mon temps', 'mieux comprendre ce sujet', 'approfondir mes connaissances');
B('旅行：登山', 'Bonjour à tous,', 'quelques mois', 'faire un voyage à la montagne', 'changer d’air', 'les paysages impressionnants', 'visité un petit village', 'une région remarquable', 'oublier le stress du quotidien', 'explorer d’autres endroits');
B('活動：音樂節', 'Salut à tous !', 'une semaine', 'participer à un festival de musique', 'passer du temps avec mes amis', 'la qualité des spectacles', 'vu trois concerts', 'des artistes peu connus', 'oublier le stress du quotidien', 'explorer d’autres endroits');
B('環保：清理公園', 'Chers collègues,', 'quelques jours', 'participer à une journée de nettoyage dans un parc', 'protéger la nature', 'le travail en équipe', 'ramassé de nombreux déchets', 'des gestes simples pour la planète', 'mieux comprendre ce sujet', 'agir pour l’environnement');
B('餐廳評論', 'Bonjour à tous,', 'une semaine', 'dîner dans un nouveau restaurant', 'passer du temps avec mes amis', 'la cuisine locale', 'goûté plusieurs plats', 'de nouvelles saveurs', 'oublier le stress du quotidien', 'explorer d’autres endroits');
/* 題目集第二題裡屬於「長期改變」的 13 題（去掉重複的片段），和要講缺點的題目 */
const BL = (zh, o, ...v) => { B(zh, ...v); Object.assign(R[R.length - 1].w, o); };
B('長期：搬到鄉下', 'Salut à tous !', 'quelques mois', 'quitter la ville pour vivre à la campagne', 'améliorer ma qualité de vie', 'le calme et la nature', 'créé de beaux souvenirs ensemble', 'un mode de vie plus équilibré', 'oublier le stress du quotidien', 'explorer d’autres endroits');
B('長期：接待外國學生', 'Salut à tous !', 'quelques mois', 'accueillir un étudiant étranger pendant une semaine', 'acquérir de nouvelles compétences', 'la richesse des échanges', 'préparé un repas ensemble', 'une culture très différente', 'renforcer ma confiance en moi', 'approfondir mes connaissances');
B('長期：新工作第一週', 'Salut à tous !', 'une semaine', 'commencer un nouveau travail', 'perfectionner mes compétences', 'le travail en équipe', 'préparé une présentation en petits groupes', 'des méthodes simples pour gérer mon temps', 'renforcer ma confiance en moi', 'relever de nouveaux défis');
B('長期：幫助老人的協會', 'Bonjour à tous,', 'quelques mois', 'aider les personnes âgées dans une association', 'acquérir de nouvelles compétences', 'la richesse des échanges', 'créé de beaux souvenirs ensemble', 'de belles histoires de vie', 'renforcer ma confiance en moi', 'approfondir mes connaissances');
B('長期：社區協會', 'Bonjour à tous,', 'quelques mois', 'rejoindre une association de quartier', 'acquérir de nouvelles compétences', 'la richesse des échanges', 'aidé des enfants à faire leurs devoirs', 'des familles de cultures différentes', 'renforcer ma confiance en moi', 'approfondir mes connaissances');
B('長期：到國外工作', 'Salut à tous !', 'quelques mois', 'travailler à l’étranger', 'perfectionner mes compétences', 'le travail en équipe', 'créé de beaux souvenirs ensemble', 'une culture très différente', 'renforcer ma confiance en moi', 'explorer d’autres endroits');
B('長期：到國外念書', 'Bonjour à tous,', 'quelques mois', 'faire des études à l’étranger', 'perfectionner mes compétences', 'la richesse des échanges', 'visité un petit village', 'une culture très différente', 'renforcer ma confiance en moi', 'approfondir mes connaissances');
B('長期：線上課程', 'Bonjour à tous,', 'quelques mois', 'suivre une formation en ligne', 'perfectionner mes compétences', 'les conseils concrets du formateur', 'préparé une présentation en petits groupes', 'des méthodes simples pour gérer mon temps', 'améliorer ma façon de travailler', 'approfondir mes connaissances');
B('長期：學外語', 'Bonjour à tous,', 'quelques mois', 'apprendre le français', 'perfectionner mes compétences', 'la richesse des échanges', 'préparé une présentation en petits groupes', 'une culture très différente', 'renforcer ma confiance en moi', 'approfondir mes connaissances');
B('長期：不用社群網站', 'Salut à tous !', 'quelques mois', 'ne plus utiliser les réseaux sociaux', 'améliorer ma qualité de vie', 'le calme et la nature', 'créé de beaux souvenirs ensemble', 'un mode de vie plus équilibré', 'oublier le stress du quotidien', 'explorer d’autres endroits');
BL('要講缺點：參觀城市', { '不喜歡什麼': 'le bruit' }, 'Bonjour à tous,', 'quelques jours', 'visiter une ville que je ne connaissais pas', 'changer d’air', 'la cuisine locale', 'goûté plusieurs plats', 'une région remarquable', 'oublier le stress du quotidien', 'explorer d’autres endroits');
/* 不喜歡的經歷（12-20）：步驟一樣，只換幾個字 */
const N = (zh, w) => R.push({ t: 't2', zh, m: 'n', a: '', w });
N('不喜歡：音樂節', { '稱呼': 'Salut à tous !', '多久': 'une semaine', '做了什麼': 'participer à un festival de musique', '為了什麼': 'passer du temps avec mes amis', '最喜歡什麼': 'la qualité des spectacles', '發生了什麼': 'attendu deux heures', '不喜歡什麼': 'les prix trop élevés', '浪費了什麼': 'une soirée entière', '害我不能做什麼': 'me reposer', '繼續做什麼': 'explorer d’autres endroits' });
N('不喜歡：餐廳', { '稱呼': 'Bonjour à tous,', '多久': 'quelques jours', '做了什麼': 'dîner dans un nouveau restaurant', '為了什麼': 'passer du temps avec mes amis', '最喜歡什麼': 'la cuisine locale', '因為什麼': 'du service très lent', '發生了什麼': 'attendu deux heures', '不喜歡什麼': 'les prix trop élevés', '浪費了什麼': 'une soirée entière', '害我不能做什麼': 'me reposer', '學到什麼': 'comparer les avis en ligne', '繼續做什麼': 'explorer d’autres endroits' });
N('不喜歡：旅行', { '稱呼': 'Bonjour à tous,', '多久': 'quelques mois', '做了什麼': 'faire un voyage à la montagne', '為了什麼': 'changer d’air', '最喜歡什麼': 'les paysages impressionnants', '因為什麼': 'd’un programme trop chargé', '發生了什麼': 'dormi dans une chambre bruyante', '不喜歡什麼': 'les prix trop élevés', '浪費了什麼': 'beaucoup de temps', '害我不能做什麼': 'profiter de mes vacances', '學到什麼': 'mieux préparer mes voyages', '繼續做什麼': 'explorer d’autres endroits' });
N('不喜歡：培訓', { '稱呼': 'Chers collègues,', '多久': 'quelques jours', '做了什麼': 'suivre une formation professionnelle', '為了什麼': 'perfectionner mes compétences', '最喜歡什麼': 'la richesse des échanges', '發生了什麼': 'changé de salle trois fois', '不喜歡什麼': 'le bruit', '浪費了什麼': 'une journée entière', '花了什麼': 'beaucoup d’énergie', '害我不能做什麼': 'progresser', '推薦給誰': 'progresser dans leur métier', '學到什麼': 'mieux choisir mes activités', '繼續做什麼': 'approfondir mes connaissances' });
const K1 = ['寫信的目的', '在哪裡', '什麼時候', '東西 1', '東西 2', '有什麼好', '為什麼'];
const C = (zh, m, who, ...v) => R.push({ t: 't1', zh, m, a: '', w: Object.assign(Object.fromEntries(K1.map((k, i) => [k, v[i]]).filter(x => x[1])), m === 'v' ? { '稱呼': who } : { '朋友的名字': who }) });
C('邀請：生日', 'f', 'Victor', 'inviter à mon anniversaire', 'chez moi', 'samedi à dix heures', 'un repas savoureux', 'de la musique', 'une bonne occasion de se retrouver', 'on ne s’est pas vus depuis longtemps');
C('邀請大家：野餐', 'v', 'Chers collègues', 'inviter à un pique-nique', 'près de chez moi', 'samedi à dix heures', 'un repas savoureux', 'de la musique', 'une bonne occasion de se retrouver', 'on ne s’est pas vus depuis longtemps');
C('推薦：餐廳', 'f', 'Victor', 'recommander un restaurant', 'au centre-ville', 'ouvert tous les jours', 'des plats savoureux', 'une belle terrasse', 'un choix idéal', 'le prix est abordable');
C('報近況：搬家', 'f', 'Victor', 'donner de mes nouvelles et te parler de mon nouveau quartier', 'tout près du métro', 'et j’y habite depuis un mois', 'des espaces verts', 'de nombreux magasins');
C('給資訊：出租公寓', 'v', 'Bonjour Madame', 'donner des informations sur mon appartement', 'au centre-ville', 'disponible dès maintenant', 'une cuisine équipée', 'une connexion Internet', 'un choix idéal', 'le prix est abordable');
C('請人幫忙：搬家', 'f', 'Victor', 'demander un service pour mon déménagement', 'chez moi', 'samedi à dix heures', 'des meubles à porter', 'des cartons à ranger', 'une aide précieuse pour moi', 'j’ai de nombreuses choses à faire');
C('報近況：新工作', 'f', 'Camille', 'annoncer une bonne nouvelle : j’ai trouvé un travail', 'au centre-ville', 'et j’y travaille depuis un mois', 'une équipe accueillante', 'un métier passionnant');
C('報近況：週末到鄉下', 'f', 'Victor', 'raconter mon week-end', 'à la campagne', 'samedi dernier', 'des espaces verts', 'une ambiance chaleureuse');
C('報近況：比賽贏了', 'v', 'Chers amis', 'annoncer une bonne nouvelle : mon équipe a gagné', 'dans mon club de sport', 'samedi dernier', 'une ambiance chaleureuse', 'un vrai esprit d’équipe');
C('報近況：新學校', 'f', 'Alex', 'donner de mes nouvelles et te parler de mon université', 'au centre-ville', 'et j’y étudie depuis un mois', 'des professeurs à l’écoute', 'de nombreuses activités');
C('找室友', 'v', 'Bonjour à tous', 'proposer une chambre dans mon appartement', 'tout près du métro', 'disponible dès maintenant', 'une cuisine équipée', 'une connexion Internet', 'un choix idéal', 'le prix est abordable');
C('賣腳踏車', 'f', 'Victor', 'proposer mon vélo à vendre', 'chez moi', 'disponible dès maintenant', 'un panier pratique', 'un antivol solide', 'un choix idéal', 'le prix est abordable');
C('寫給房屋仲介', 'v', 'Bonjour Madame', 'demander de l’aide pour trouver un logement', 'pour le mois prochain', 'si possible près du métro', 'un appartement de deux pièces', 'un loyer raisonnable', 'particulièrement utile pour moi', 'mon nouveau travail commence bientôt');
C('找語伴', 'v', 'Bonjour à tous', 'demander de l’aide pour trouver un partenaire de conversation', 'en ligne ou dans un café', 'chaque samedi matin', 'une personne motivée', 'un peu de temps pour discuter', 'particulièrement utile pour moi', 'je veux progresser en français');
C('想要的禮物', 'v', 'Chers amis', 'donner des idées de cadeau', 'pour mon anniversaire', 'samedi à dix heures', 'un pull en taille moyenne', 'une écharpe pour l’hiver', 'un choix idéal', 'il fait très froid ici');
C('交代看家', 'f', 'Cédric', 'expliquer ce qu’il faut faire pendant mes vacances', 'chez moi', 'tous les deux jours', 'arroser les plantes', 'nourrir le chat', 'une aide précieuse pour moi', 'je serai à l’étranger');
C('投訴', 'v', 'Bonjour Monsieur', 'signaler un problème avec ma commande numéro 245', 'pour un téléphone', 'acheté lundi dernier', 'un écran qui ne s’allume plus', 'des rayures sur le côté', 'normal de me rembourser', 'j’ai gardé le ticket de caisse');
/* Lucas 的得分文法，每篇都要有（12-14 課、Excel「T3 句型结构参考」） */
const G = {
  t3: { 條件式: /serait préférable|il faudrait/i, 虛擬式: /il est indispensable que .* soient/, 雖然虛擬式: /bien que .* puisse/i, 過去: /(a|ont) suscité/, 未來: /nous aiderons/, 'en＋-ant': /en faisant/, 不只也: /non seulement .* mais aussi/, 對比: /tandis que/, comme放句首: /ensuite, comme /i, 最好的方法之一: /l’une des meilleures façons/ },
  t2: { 條件式: /recommanderais/, 虛擬式: /bien que .* soit/i, 過去: /j’ai (décidé|accepté)/, 未完成過去: /j’(hésitais|étais)/, 未來: /je vais continuer/i, 'en＋-ant': /en (sortant|participant|faisant)/i, 不只也: /non seulement .* mais aussi/, 代詞en: /en vaut/, comme放句首: /\. Comme / },
  t1: { 條件式: /je voudrais.*j’aimerais/s, 虛擬式: /que (tu (me répondes|viennes)|vous (me répondiez|veniez))/, 雖然虛擬式: /bien que .* soit/i, 未來: /(appellerai|enverrai)/, 代詞en: /en (penses|pensez|parler)/ },
};
const sum = [], out = [], wc = x => x.split(/\s+/).filter(w => /[a-zà-ÿœ0-9]/i.test(w)).length;
R.forEach((r, n) => {
  const T = tasks.find(x => x.id === r.t), st = { a: {}, w: {} }; [...r.a].forEach((c, i) => { st.a[i + 1] = D[c]; });
  Object.entries(r.w).forEach(([k, v]) => { if (!T.blanks[k]) throw new Error(r.zh + ' 沒有這格：' + k); st.w[r.t + ':' + r.m + ':' + k] = v; });
  if (T.blanks['你的名字']) st.w[r.t + ':' + r.m + ':你的名字'] = 'Max';
  const P = tplParas(T, st, r.m).map(x => x.replace(/‹(.*?)›/g, (z, v) => { if (!v.includes('\u0001')) throw new Error(r.zh + ' 沒填：' + v); return v.split('\u0001')[0]; }).replace(/[<>]/g, '')), c = P.map(wc), tot = c.reduce((a, b) => a + b);
  const miss = Object.entries(G[r.t]).filter(([, re]) => !re.test(P.join(' '))).map(([k]) => k);
  const own = Object.entries(r.w).filter(([k, v]) => k !== '朋友的名字' && !(T.blanks[k].w || []).some(w => w[0] === v)).map(([, v]) => v);
  const ok = tot >= T.goal[0] && tot <= T.goal[1] && (r.t !== 't3' || (c[0] >= 40 && c[0] <= 60 && c[1] >= 80 && c[1] <= 120));
  sum.push([T.name, r.zh, r.t === 't3' ? c.join('＋') + '＝' + tot : tot, ok ? '✅' : '❌', miss.length ? '❌ 少 ' + miss.join('、') : '✅', own.length]);
  out.push(`### ${n + 1}. ${T.name}｜${r.zh}\n\n${P.join('\n\n')}\n\n${tot} 字。自己打的：${own.join('｜') || '無'}\n`);
});
if (process.argv[2] === 'sum') sum.forEach(x => console.log(x.join(' | '))); else console.log(`| 題 | 主題 | 字數 | 字數合規定 | 得分文法齊全 | 自己打幾格 |\n|---|---|---|---|---|---|\n${sum.map(x => '| ' + x.join(' | ') + ' |').join('\n')}\n\n${out.join('\n')}`);
