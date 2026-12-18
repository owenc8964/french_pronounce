#!/usr/bin/env node
/* 每種題目寫一篇，測寫作模板撐不撐得住（2026-12-17 Owen：「每個主題都做一次」「再去回測…找到一個高分又不會太複雜的版本」）
   用 pocket.html 真正的填字函式組文章，骨架不能改。題目和填的內容都是 Claude 寫的，⛔ 不是考題，也不是 Lucas 的。
   node tools/tpl_topic_test.js（全文）｜ node tools/tpl_topic_test.js sum（只看表）
   改完一定要逐篇讀切不切題，⛔ 不能只看字數過關 */
const fs = require('fs'), path = require('path'), { tasks } = require('../assets/tcf/pocket/src/pocket_tpl.js');
const h = fs.readFileSync(path.join(__dirname, '../pocket.html'), 'utf8');
const { tplParas } = new Function(h.slice(h.indexOf('const PALIAS ='), h.indexOf('const tfmt =')) + h.slice(h.indexOf('const wcnt ='), h.indexOf('function tplView(')) + ';return { tplParas };')();
const R = [], D = { 健: 0, 錢: 1, 友: 2, 活: 3, 學: 4, 環: 5 };
/* 第三題：題目、立場（+ 贊成、- 反對，或自己寫的做法）、兩個方向、文章重點 1／2、人、他做了什麼、其他改的格 */
const A = (zh, topic, st, a, p1, p2, who, why, act, o) => R.push({ t: 't3', zh, m: 'f', a, w: Object.assign({ '題目': topic, '我的做法': st === '+' ? 'encourager §' : st === '-' ? 'limiter §' : st, '文章 1 的重點': p1, '文章 2 的重點': p2, '人': who, '他們有什麼不同': why, '他做了什麼': act }, o) });
A('科技：手機進教室', 'l’usage du téléphone en classe', '-', '學友', 'apprendre de nouvelles choses', 'nuire à la concentration', 'élèves', 'écoutent mieux en classe', 'laisse son téléphone à la maison');
A('工作：一週上班四天', 'la semaine de quatre jours', '+', '健學', 'améliorer la qualité de vie', 'créer des conflits', 'employés', 'ont trois jours de repos', 'travaille quatre jours par semaine');
A('教育：回家作業', 'les devoirs à la maison', '-', '健友', 'apprendre de nouvelles choses', 'prendre beaucoup de temps', 'élèves', 'sont déjà fatigués après l’école', 'a moins de devoirs');
A('家庭：跟祖父母同住', 'la vie avec les grands-parents', '+', '友錢', 'gagner du temps', 'créer des conflits', 'enfants', 'ne restent plus seuls après l’école', 'habite avec ses grands-parents');
A('環境：市中心禁止汽車', 'l’usage de la voiture en ville', '-', '環健', 'gagner du temps', 'augmenter la pollution', 'habitants', 'respirent un air plus propre', 'se déplace à vélo');
A('飲食：學校素食餐', 'le repas végétarien à la cantine', '+', '環健', 'protéger l’environnement', 'créer des conflits', 'élèves', 'mangent moins de viande', 'mange plus de légumes');
A('二選一：網購或去商店', 'l’achat en ligne', 'choisir l’achat en ligne', '錢活', 'gagner du temps', 'comporter des risques', 'consommateurs', 'comparent facilement les prix', 'achète en ligne');
A('二選一：城市或鄉下', 'la vie à la campagne', 'choisir la vie à la campagne', '健活', 'améliorer la qualité de vie', 'prendre beaucoup de temps', 'habitants', 'respirent un air plus propre', 'vit loin du bruit', { '小缺點': 'prendre beaucoup de temps' });
A('旅行：跟團', 'le voyage en groupe', '+', '友活', 'rencontrer de nouvelles personnes', 'coûter cher', 'voyageurs', 'partagent les mêmes activités', 'part avec un guide');
A('文化：博物館免費', 'la gratuité des musées', '+', '錢活', 'apprendre de nouvelles choses', 'coûter cher', 'habitants', 'ne paient plus l’entrée', 'visite un musée le week-end');
A('移民：先學語言', 'l’apprentissage de la langue avant le départ', '+', '友學', 'rencontrer de nouvelles personnes', 'prendre beaucoup de temps', 'nouveaux arrivants', 'parlent plus facilement avec leurs voisins', 'parle la langue du pays');
A('醫療：線上看診', 'la consultation médicale en ligne', '-', '健活', 'gagner du temps', 'comporter des risques', 'patients', 'ont besoin d’un vrai examen', 'voit son médecin au cabinet');
A('難題：街頭塗鴉', 'les dessins sur les murs de la ville', '-', '錢活', 'améliorer la qualité de vie', 'créer des conflits', 'habitants', 'ne paient plus pour nettoyer les murs', 'vit dans une rue propre');
A('難題：履歷放照片', 'la photo sur le CV', '-', '學活', 'gagner du temps', 'créer des inégalités', 'employés', 'sont choisis pour leurs compétences', 'cherche un travail', { '好處 1': 'créer une société plus juste', '人': 'jeunes', '結果': 'obtenir un entretien plus facilement' });
A('難題：直接給窮人錢', 'l’aide directe aux personnes pauvres', '+', '活健', 'améliorer la qualité de vie', 'créer des inégalités', 'citoyens', 'achètent ce dont ils ont vraiment besoin', 'reçoit de l’aide', { '結果': 'avoir moins de stress', '怎樣': 'mieux accompagnés' });
A('難題：打獵', 'la chasse', '-', '活環', 'rencontrer de nouvelles personnes', 'comporter des risques', 'habitants', 'se promènent sans danger', 'respecte les animaux', { '怎樣': 'mieux protégés' });
const K2 = ['稱呼', '多久', '做了什麼', '為了什麼', '最喜歡什麼', '一起做了什麼', '認識了什麼', '還讓我做到什麼', '繼續做什麼'];
const B = (zh, ...v) => R.push({ t: 't2', zh, m: 'f', a: '', w: Object.fromEntries(K2.map((k, i) => [k, v[i]])) });
B('課程：烹飪課', 'Salut à tous !', 'quelques mois', 'suivre un cours de cuisine', 'apprendre quelque chose d’utile', 'le travail en équipe', 'préparé un repas ensemble', 'de nouvelles recettes', 'prendre confiance en moi', 'apprendre de nouvelles choses');
B('工作：培訓', 'Chers collègues,', 'quelques jours', 'suivre une formation professionnelle', 'développer mes compétences', 'le contenu utile', 'travaillé en petits groupes', 'de nouveaux outils', 'améliorer ma façon de travailler', 'apprendre de nouvelles choses');
B('旅行：登山', 'Bonjour à tous,', 'quelques mois', 'faire un voyage à la montagne', 'découvrir la région', 'les paysages magnifiques', 'visité un petit village', 'une belle région', 'oublier le stress du travail', 'découvrir de nouveaux endroits');
B('活動：音樂節', 'Salut à tous !', 'une semaine', 'participer à un festival de musique', 'passer du temps avec mes amis', 'la qualité des spectacles', 'vu trois concerts', 'de nouveaux artistes', 'oublier le stress du travail', 'découvrir de nouveaux endroits');
B('環保：清理公園', 'Chers collègues,', 'quelques jours', 'participer à une journée de nettoyage dans un parc', 'protéger la nature', 'le travail en équipe', 'ramassé beaucoup de déchets', 'des gestes simples pour la planète', 'mieux comprendre ce sujet', 'protéger l’environnement');
B('餐廳評論', 'Bonjour à tous,', 'une semaine', 'dîner dans un nouveau restaurant', 'passer du temps avec mes amis', 'la cuisine locale', 'goûté plusieurs plats', 'de nouvelles saveurs', 'oublier le stress du travail', 'découvrir de nouveaux endroits');
const K1 = ['寫信的目的', '在哪裡', '什麼時候', '東西 1', '東西 2', '有什麼好', '為什麼'];
const C = (zh, m, who, ...v) => R.push({ t: 't1', zh, m, a: '', w: Object.assign(Object.fromEntries(K1.map((k, i) => [k, v[i]])), m === 'v' ? { '稱呼': who } : { '朋友的名字': who }) });
C('邀請：生日', 'f', 'Victor', 'inviter à mon anniversaire', 'chez moi', 'samedi à dix heures', 'un bon repas', 'de la musique', 'une bonne occasion de se voir', 'on ne s’est pas vus depuis longtemps');
C('邀請大家：野餐', 'v', 'Chers collègues', 'inviter à un pique-nique', 'près de chez moi', 'samedi à dix heures', 'un bon repas', 'de la musique', 'une bonne occasion de se voir', 'on ne s’est pas vus depuis longtemps');
C('推薦：餐廳', 'f', 'Victor', 'recommander un restaurant', 'au centre-ville', 'ouvert tous les jours', 'des plats délicieux', 'une belle terrasse', 'un très bon choix', 'le prix est raisonnable');
C('報近況：搬家', 'f', 'Victor', 'donner de mes nouvelles et te parler de mon nouveau quartier', 'tout près du métro', 'à dix minutes de mon travail', 'des espaces verts', 'beaucoup de magasins', 'un plaisir de te revoir', 'on ne s’est pas vus depuis longtemps');
C('給資訊：出租公寓', 'v', 'Bonjour Madame', 'donner des informations sur mon appartement', 'au centre-ville', 'disponible dès maintenant', 'une cuisine équipée', 'une connexion Internet', 'un très bon choix', 'le prix est raisonnable');
C('請人幫忙：搬家', 'f', 'Victor', 'demander un service pour mon déménagement', 'chez moi', 'samedi à dix heures', 'des meubles à porter', 'des cartons à ranger', 'une grande aide pour moi', 'j’ai beaucoup de choses à faire');
/* Lucas 的得分文法，每篇都要有（12-14 課、Excel「T3 句型结构参考」） */
const G = {
  t3: { 條件式: /serait préférable|il faudrait/i, 虛擬式: /il est indispensable que .* soient/, 雖然虛擬式: /bien que .* puisse/i, 過去: /(a|ont) suscité/, 未來: /nous aiderons/, 'en＋-ant': /en faisant/, 不只也: /non seulement .* mais aussi/, 對比: /tandis que/ },
  t2: { 條件式: /recommanderais/, 虛擬式: /bien que .* soit/i, 過去: /j’ai décidé/, 未完成過去: /j’(hésitais|étais)/, 未來: /je vais continuer/i, 'en＋-ant': /en sortant/i, 不只也: /non seulement .* mais aussi/, 代詞en: /en vaut/ },
  t1: { 條件式: /je voudrais.*j’aimerais/s, 虛擬式: /que (tu (me répondes|viennes)|vous (me répondiez|veniez))/, 雖然虛擬式: /bien que .* soit/i, 未來: /(appellerai|enverrai)/, 代詞en: /en (penses|pensez)/ },
};
const sum = [], out = [], wc = x => x.split(/\s+/).filter(w => /[a-zà-ÿœ0-9]/i.test(w)).length;
R.forEach((r, n) => {
  const T = tasks.find(x => x.id === r.t), st = { a: {}, w: {} }; [...r.a].forEach((c, i) => { st.a[i + 1] = D[c]; });
  Object.entries(r.w).forEach(([k, v]) => { if (!T.blanks[k]) throw new Error(r.zh + ' 沒有這格：' + k); st.w[r.t + ':' + r.m + ':' + k] = v; });
  const P = tplParas(T, st, r.m).map(x => x.replace(/‹(.*?)›/g, (z, v) => { if (!v.includes('\u0001')) throw new Error(r.zh + ' 沒填：' + v); return v.split('\u0001')[0]; }).replace(/[<>]/g, '')), c = P.map(wc), tot = c.reduce((a, b) => a + b);
  const miss = Object.entries(G[r.t]).filter(([, re]) => !re.test(P.join(' '))).map(([k]) => k);
  const own = Object.entries(r.w).filter(([k, v]) => k !== '朋友的名字' && !(T.blanks[k].w || []).some(w => w[0] === v)).map(([, v]) => v);
  const ok = tot >= T.goal[0] && tot <= T.goal[1] && (r.t !== 't3' || (c[0] >= 40 && c[0] <= 60 && c[1] >= 80 && c[1] <= 120));
  sum.push([T.name, r.zh, r.t === 't3' ? c.join('＋') + '＝' + tot : tot, ok ? '✅' : '❌', miss.length ? '❌ 少 ' + miss.join('、') : '✅', own.length]);
  out.push(`### ${n + 1}. ${T.name}｜${r.zh}\n\n${P.join('\n\n')}\n\n${tot} 字。自己打的：${own.join('｜') || '無'}\n`);
});
if (process.argv[2] === 'sum') sum.forEach(x => console.log(x.join(' | '))); else console.log(`| 題 | 主題 | 字數 | 字數合規定 | 得分文法齊全 | 自己打幾格 |\n|---|---|---|---|---|---|\n${sum.map(x => '| ' + x.join(' | ') + ' |').join('\n')}\n\n${out.join('\n')}`);
