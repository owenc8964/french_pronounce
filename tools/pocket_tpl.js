/* 📝 口袋「寫作模板」三題共用（2026-12-17 第三版：每題只有一篇）
   Owen：「收斂成越少越好 然後用少量的調整 去涵蓋各種題目」「盡量不要有太多變化型的 甚至不要有太多分支」「寫出來的答案又要到位 且能高分」
   ⭐⭐ 規則：一題一篇。遇到套不進去的題目，先想「換哪一格」，⛔ 不要再加一種寫法（前一版加到 13 種、72 句，他說很吃力）。
     - 第三題沒有贊成／反對／二選一：立場寫成一個動作（贊成＝encourager、反對＝limiter、二選一＝choisir），之後的 cela 都指這個動作，所以永遠只講好處
     - 第一題只有 tu／vous 的差別，句子一樣
     - 能固定的就固定，不要做成一格
   ⭐⭐ Lucas 的得分文法一定要在骨架裡（12-17 Owen 抓到我縮短時把 Il est indispensable que… soient 刪掉）：條件式、虛擬式（12-14 課：「最少會這一句」）、過去／現在／未來、四類連接詞、en＋-ant、non seulement… mais aussi。
     tpl_topic_test.js 會逐篇檢查，少一個就是 ❌。要縮短就刪空泛的句子，⛔ 不要刪這些
   ⭐ 這份是唯一來源：模板畫面、背誦卡、給 ChatGPT 的指令都從這裡產生（pocket_build.js）。改完跑 tools/tpl_topic_test.js 逐篇讀。
   steps：p 第幾段｜f 骨架，< >＝照背（橘）、‹ ›＝要換的（藍，名字對到 blanks）｜z 中文｜ex [例句, 中文]｜star 拿分點｜tip｜ways 換個說法 [想講什麼, 法文, 中文]；f_v、z_v＝用 vous 時
     ⟦ ⟧＝字數夠才寫：第二段超過 120 字，畫面從最後面開始拿掉
   blanks：t 樞紐｜z 中文｜w [法文, 中文]｜ph 沒有清單時的提示｜d 沒挑時先填這個。w 裡的 § ＝「題目」那格的字
   ✏️ 由 build 自動標：Lucas 的單字庫／Excel 找得到原字就不標，找不到＝Claude 補的 */

/* 理由方向：[名字, 好處, 為什麼（理由 2 用；理由 1 的為什麼自己寫，才會切題）, 例子的結果]，都接原形動詞，⛔ 不要放要配合陰陽性的形容詞。
   題庫 41 題算過，這 6 個可以讓 39 題左右湊到兩個理由（立場可以自己選） */
const angles = [
  ['健康', ['améliorer la santé', '改善健康'], ['on adopte de meilleures habitudes', '會養成更好的習慣'], ['être plus dynamique', '更有精神']],
  ['錢', ['économiser de l’argent', '省錢'], ['la vie coûte de plus en plus cher', '生活費越來越貴'], ['dépenser moins d’argent', '少花一點錢']],
  ['家人朋友', ['renforcer les liens avec les autres', '加深跟別人的關係'], ['on passe plus de temps ensemble', '相處的時間變多'], ['partager de bons moments avec les autres', '跟別人一起度過愉快的時光']],
  ['生活品質', ['améliorer la qualité de vie', '改善生活品質'], ['la vie quotidienne devient plus agréable', '日常生活變得更舒服'], ['se sentir mieux au quotidien', '每天都覺得比較舒服']],
  ['學習和工作', ['obtenir de meilleurs résultats', '表現得更好'], ['on se concentre mieux', '比較專心'], ['faire des progrès', '進步']],
  ['環境', ['protéger l’environnement', '保護環境'], ['la pollution est un problème de plus en plus grave', '污染問題越來越嚴重'], ['avoir un mode de vie plus écologique', '過更環保的生活']],
];
/* 這題跟誰有關：[[複數, 中文], 例子裡的那個人] */
const people = [[['élèves', '學生'], 'un élève'], [['enfants', '孩子'], 'un enfant'], [['jeunes', '年輕人'], 'un jeune'], [['parents', '父母'], 'un parent'], [['employés', '員工'], 'un employé'], [['habitants', '居民'], 'un habitant'], [['consommateurs', '消費者'], 'un consommateur'], [['voyageurs', '旅客'], 'un voyageur'], [['patients', '病人'], 'un patient'], [['nouveaux arrivants', '新移民'], 'un nouvel arrivant'], [['citoyens', '民眾'], 'un citoyen']];

const t3 = { id: 't3', name: '第三題', what: '說看法', goal: [120, 180], topic: '第三題', angles, people,
  parts: [['第一段：整理兩篇文章', '40–60 字', '只寫文章說了什麼，不放自己的意見。'], ['第二段：我的看法', '80–120 字', '先決定立場，後面的 cela 都是指你的立場，所以只要講好處。']],
  steps: [
    { p: 0, n: '點題', pre: '人', f: '<Ces dernières années>, ‹題目› <a suscité de nombreux débats, et les avis sont partagés>.', z: '這幾年，…引起許多討論，大家看法不同。', star: '過去（複合過去式）：a suscité。', tip: '題目寫成名詞，前面有 le、la、les；複數時 a 會變 ont。兩個選一個的題目，寫你選的那一個。' },
    { p: 0, n: '兩邊的人', f: '<Certains pensent que c’est une bonne chose et que cela permet de> ‹文章 1 的重點›, <tandis que d’autres estiment que cela pose des problèmes et peut> ‹文章 2 的重點›.', z: '有些人認為這是好事，可以…；有些人則認為這會帶來問題，可能會…。', star: '連接詞 tandis que：把兩邊放在同一句對比。', tip: '文章 1 放說好的那篇，文章 2 放說壞的那篇。寫完就換行。', ex: ['Certains pensent que c’est une pratique saine, tandis que d’autres estiment que c’est trop dangereux.', '有些人認為這很健康，有些人則認為太危險。'] },
    { p: 1, n: '立場', f: '<À mon avis, il serait préférable de> ‹我的做法›, <car les avantages l’emportent sur les inconvénients>.', z: '我認為最好…，因為好處大於壞處。', star: '條件式：il serait。「好處大於壞處」也在 Lucas 的句型表。', tip: '贊成用 encourager（鼓勵），反對用 limiter（限制），兩個選一個用 choisir（選擇）。' },
    { p: 1, n: '理由 1', menu: 1, f: '<Tout d’abord, cela permet de> ‹好處 1›. <En effet, les> ‹人› ‹他們有什麼不同›.', z: '首先，這可以…。確實，這些人…。', star: '固定搭配 permettre de。「他們有什麼不同」寫只有這一題才有的事。', tip: '短短一句就好，動詞用「他們」的現在式，例如 écoutent mieux en classe（上課更專心）。' },
    { p: 1, n: '理由 2 和例子', menu: 2, f: '<Ensuite, cela contribue à> ‹好處 2›, <car> ‹為什麼 2›. <Par exemple>, ‹誰› <qui> ‹他做了什麼› <peut> ‹結果›.', z: '接著，這有助於…，因為…。例如，一個…的人可以…。', star: '固定搭配 contribuer à。這裡最能看出切不切題：「他做了什麼」寫這一題的事。', tip: '「他做了什麼」的動詞要配合「他」，例如 travaille、fait、a、n’a pas。' },
    { p: 1, n: '回應另一邊', f: '<Bien que cela puisse> ‹小缺點›, <des solutions existent. Il faudrait fixer des règles claires, et il est indispensable que les> ‹人› <soient bien informés>.', z: '雖然這可能會…，還是有解決辦法。應該訂清楚的規則，而且一定要讓…了解情況。', star: '這一步分數最多。虛擬式兩次：bien que… puisse、il est indispensable que… soient；條件式一次：il faudrait。', tip: '虛擬式只要背 puisse 和 soient 兩個字。贊成時，小缺點自動用文章 2 的重點。', ex: ['Il est indispensable que les enfants soient protégés contre les dangers.', '一定要保護孩子遠離危險。'] },
    { p: 1, n: '結論', f: '<En conclusion, en faisant ce choix, nous aiderons non seulement les> ‹人›, <mais aussi toute la société>.', z: '總之，做這個選擇，我們不只能幫助…，也能幫助整個社會。', star: '三個一次拿：en＋-ant（en faisant）、未來（nous aiderons）、non seulement… mais aussi。', tip: '除了「人」，整句都不用換。' },
  ],
  blanks: {
    '題目': { ph: 'la semaine de quatre jours' },
    '人': { t: 'aux … / que les …', z: '這題跟誰最有關？例子裡的那個人會自動填好。', w: people.map(p => p[0]) },
    '文章 1 的重點': { t: 'Cela permet de …', z: '這可以…', w: angles.map(a => a[1]).concat([['gagner du temps', '省時間'], ['protéger les gens', '保護大家'], ['apprendre de nouvelles choses', '學到新東西'], ['rencontrer de nouvelles personnes', '認識新的人']]) },
    '文章 2 的重點': { t: 'Cela peut …', z: '這可能會…', w: [['nuire à la santé', '傷害健康'], ['coûter cher', '很花錢'], ['prendre beaucoup de temps', '花很多時間'], ['comporter des risques', '有風險'], ['nuire à la concentration', '影響專心'], ['créer des conflits', '造成衝突'], ['créer des inégalités', '造成不公平'], ['augmenter la pollution', '增加污染']] },
    '我的做法': { t: 'Il est préférable de …', z: '最好…', ph: 'choisir les achats en ligne', w: [['encourager §', '我贊成：鼓勵它'], ['limiter §', '我反對：限制它']] },
    '好處 1': { ph: 'améliorer la santé' }, '他們有什麼不同': { t: 'En effet, les employés …', z: '確實，這些人…（先自己寫，想不到再挑）', ph: 'ont trois jours de repos', w: [['sont moins fatigués', '比較不累'], ['dépensent moins chaque mois', '每個月少花錢'], ['passent plus de temps ensemble', '相處的時間變多'], ['ont plus de temps libre', '空閒時間變多'], ['se sentent plus en sécurité', '覺得比較安全'], ['se concentrent mieux', '比較專心'], ['respirent un air plus propre', '呼吸比較乾淨的空氣']] }, '好處 2': { ph: 'économiser de l’argent' }, '為什麼 2': { ph: 'la vie coûte de plus en plus cher' },
    '誰': { w: [['une personne', '一個人'], ['une famille', '一個家庭'], ['une entreprise', '一家公司']] },
    '他做了什麼': { ph: 'travaille quatre jours par semaine' },
    '結果': { t: '… peut …', z: '…可以…', w: angles.map(a => a[3]) },
    '小缺點': { t: 'Certes, cela peut …', z: '的確，這可能會…', d: 'changer certaines habitudes', w: [['changer certaines habitudes', '改變一些習慣'], ['coûter cher', '很花錢'], ['prendre beaucoup de temps', '花很多時間'], ['créer des conflits', '造成衝突']] },
  },
  check: ['第一段 40–60 字，第二段 80–120 字。', '「他們有什麼不同」「他做了什麼」寫的是只有這一題才有的事嗎？', '兩個理由不一樣嗎？', '題目是複數（les、des）時，動詞有跟著變嗎？', 'de、à 碰到 le、les 有沒有變成 du、des、au、aux？', '全篇只有一個立場嗎？', '得分文法都在嗎？serait、faudrait（條件式），puisse、soient（虛擬式），a suscité（過去），aiderons（未來），en faisant。'],
};

const t2 = { id: 't2', name: '第二題', what: '分享經歷', goal: [120, 150], modes: null, topic: '第二題',
  parts: [['開頭：做了什麼', '約 45 字', '骨架來自 Lucas 的鋼琴課範文。上課、活動、旅行都用這一篇。'], ['中間：喜歡什麼、有什麼收穫', '約 50 字', '這一段最重要，寫這一題才有的東西。'], ['結尾：推薦和以後', '約 40 字', '']],
  steps: [
    { p: 0, n: '稱呼', f: '‹稱呼›', z: '先看寫給誰。', nocard: 1, br: 1 },
    { p: 0, n: '做了什麼、為什麼', f: '<Il y a> ‹多久›, <j’ai décidé de> ‹做了什麼› <afin de> ‹為了什麼›.', z: '…前，我決定…，為了…。', star: '過去（複合過去式）：j’ai décidé。afin de 說目的。', tip: 'de 和 afin de 後面都放原形動詞。', ex: ['Il y a quelques mois, j’ai décidé de m’inscrire dans une école de musique afin d’apprendre le piano.', '幾個月前，我決定報名音樂學校，想學鋼琴。'] },
    { p: 0, n: '本來擔心，後來好了', f: '<Au départ, j’hésitais un peu, car c’était la première fois. Heureusement, cette inquiétude a rapidement disparu grâce à l’ambiance chaleureuse>.', z: '一開始我有點猶豫，因為那是第一次。還好，氣氛很溫馨，這個擔心很快就沒了。', star: '兩種過去：當時的狀態用 hésitais、était，後來的變化用 a disparu。連接詞 grâce à。' },
    { p: 1, n: '最喜歡什麼', f: '<J’ai particulièrement apprécié> ‹最喜歡什麼›. <Tout le monde était très accueillant, et nous avons> ‹一起做了什麼›.', z: '我特別喜歡…。大家都很親切，我們一起…。', star: '未完成過去式描述人，複合過去式講發生的事。「一起做了什麼」越具體越好。', tip: 'nous avons 後面放過去分詞，例如 préparé、visité、vu。', ways: [['題目要你也說缺點', 'Le seul point négatif, c’était le prix, qui était un peu élevé.', '唯一的缺點是價錢，有點高。']] },
    { p: 1, n: '有什麼收穫', f: '<J’ai non seulement découvert> ‹認識了什麼›, <mais aussi rencontré des personnes formidables. De plus, cette expérience m’a permis de> ‹還讓我做到什麼›.', z: '我不只認識了…，也遇到很棒的人。而且，這次經驗讓我…。', star: 'non seulement… mais aussi 是高一級的句型。', tip: 'découvert 和 rencontré 共用前面的 j’ai。', ex: ['Au fil des semaines, j’ai non seulement acquis de nouvelles connaissances musicales, mais aussi amélioré ma façon de jouer.', '幾個星期下來，我不只學到新的音樂知識，也彈得更好了。'] },
    { p: 2, n: '推薦', f: '<Bien que tout ne soit pas parfait, cela en vaut vraiment la peine. C’est pourquoi je recommanderais vivement cette expérience à ceux qui souhaitent essayer quelque chose de nouveau>.', z: '雖然不是樣樣完美，但真的很值得。所以我很推薦給想嘗試新事物的人。', star: '虛擬式：bien que… soit；條件式：recommanderais；en vaut la peine 是整塊記。' },
    { p: 2, n: '以後', f: '<En sortant de ma routine, j’ai beaucoup appris. Je vais continuer à> ‹繼續做什麼›, <et j’espère avoir l’occasion de recommencer>.', z: '走出平常的生活，我學到很多。我會繼續…，也希望有機會再來一次。', star: 'en＋-ant：en sortant（Lucas：結尾用很好寫）；未來：je vais continuer。', tip: '最後一行署名。' },
  ],
  blanks: {
    '稱呼': { w: [['Bonjour à tous,', '公開的訊息'], ['Salut à tous !', '部落格、朋友'], ['Chers collègues,', '寫給同事']] },
    '多久': { w: [['quelques mois', '幾個月'], ['une semaine', '一個星期'], ['quelques jours', '幾天']] },
    '做了什麼': { t: 'J’ai décidé de …', z: '我決定…', w: [['suivre un cours de cuisine', '上烹飪課'], ['suivre une formation professionnelle', '上職業培訓'], ['participer à un festival de musique', '參加音樂節'], ['faire un voyage à la montagne', '去山上旅行'], ['participer à une journée de nettoyage dans un parc', '參加公園清潔日'], ['dîner dans un nouveau restaurant', '去新餐廳吃晚餐']] },
    '為了什麼': { t: '… afin de …', z: '…為了…', w: [['apprendre quelque chose d’utile', '學有用的東西'], ['passer du temps avec mes amis', '跟朋友相處'], ['découvrir la région', '認識這個地區'], ['protéger la nature', '保護大自然'], ['développer mes compétences', '培養能力']] },
    '最喜歡什麼': { t: 'J’ai particulièrement apprécié …', z: '我特別喜歡…', w: [['le travail en équipe', '團隊合作'], ['les paysages magnifiques', '很美的風景'], ['la qualité des spectacles', '表演的品質'], ['la cuisine locale', '當地的菜'], ['le contenu utile', '實用的內容']] },
    '一起做了什麼': { t: 'Nous avons …', z: '我們…', w: [['préparé un repas ensemble', '一起做了一餐'], ['travaillé en petits groupes', '分小組練習'], ['visité un petit village', '參觀一個小村莊'], ['vu trois concerts', '看了三場演唱會'], ['ramassé beaucoup de déchets', '撿了很多垃圾'], ['goûté plusieurs plats', '嚐了好幾道菜']] },
    '認識了什麼': { t: 'J’ai découvert …', z: '我認識了…', w: [['une autre façon de travailler', '另一種工作方式'], ['une belle région', '一個漂亮的地區'], ['de nouveaux artistes', '新的藝術家'], ['de nouvelles recettes', '新的食譜'], ['des gestes simples pour la planète', '對地球好的簡單做法']] },
    '還讓我做到什麼': { t: 'Cette expérience m’a permis de …', z: '這次經驗讓我…', w: [['prendre confiance en moi', '更有自信'], ['oublier le stress du travail', '忘掉工作的壓力'], ['améliorer ma façon de travailler', '改善工作方式'], ['mieux comprendre ce sujet', '更懂這個主題']] },
    '繼續做什麼': { t: 'Je vais continuer à …', z: '我會繼續…', w: [['apprendre de nouvelles choses', '學新東西'], ['découvrir de nouveaux endroits', '去新的地方'], ['développer mes compétences', '培養能力'], ['protéger l’environnement', '保護環境']] },
  },
  check: ['全篇 120–150 字。', '有稱呼和署名嗎？', '「最喜歡什麼」和「認識了什麼」寫的是這一題的東西嗎？', '發生的事用複合過去式，當時的樣子用未完成過去式？', '題目要你也說缺點嗎？要的話加一句。'],
};

const t1 = { id: 't1', name: '第一題', what: '寫短訊', goal: [60, 120], topic: '第一題',
  modes: [['f', '一個朋友', '用 tu'], ['v', '好幾個人、不認識', '用 vous']],
  parts: [['短信：一件事講清楚', '60–120 字', '邀請、推薦、報近況、給資訊、請人幫忙都用這一篇。題目問的每一點，放在第 3 步。']],
  steps: [
    { p: 0, n: '打招呼', f: 'Salut ‹朋友的名字›, <j’espère que tu vas bien et que tout se passe bien au travail>.', f_v: '‹稱呼›, <j’espère que vous allez bien>.', z_v: '…，希望你們（您）一切都好。', z: '嗨…，希望你一切都好，工作也順利。', nocard: 1, br: 1 },
    { p: 0, n: '說來意', f: '<Je t’écris parce que je voudrais te> ‹寫信的目的›.', f_v: '<Je vous écris parce que je voudrais vous> ‹寫信的目的›.', z: '我寫信給你，是因為我想…。', star: '條件式 je voudrais，客氣又清楚。' },
    { p: 0, n: '說清楚細節', f: '<C’est> ‹在哪裡›, ‹什麼時候›. <Il y a> ‹東西 1› <et> ‹東西 2›.', z: '在…，…。有…和…。', star: '題目問的地點、時間、內容都在這裡回答。', tip: '約的是以後的事，il y a 換成 il y aura。題目多問一點，就多寫一句短的。', ways: [['題目問價錢', 'Cela coûte cent dollars.', '價錢是一百元。'], ['題目問要帶什麼', 'Il faut apporter un plat.', '要帶一道菜。']] },
    { p: 0, n: '為什麼值得', f: '<Je pense vraiment que ce serait> ‹有什麼好›, <car> ‹為什麼›. <Bien que ton emploi du temps soit chargé, j’aimerais que tu me répondes avant la fin de la semaine>.', f_v: '<Je pense vraiment que ce serait> ‹有什麼好›, <car> ‹為什麼›. <Bien que votre emploi du temps soit chargé, j’aimerais que vous me répondiez avant la fin de la semaine>.', z: '我真的覺得這會是…，因為…。雖然你行程很滿，我希望你能在週末前回我。', star: '這一步分數最多。條件式：ce serait、j’aimerais；虛擬式：bien que… soit、que tu me répondes。' },
    { p: 0, n: '結尾', f: '<Dis-moi ce que tu en penses et n’hésite pas à m’écrire si tu as des questions. Je t’appellerai vendredi pour en parler. À bientôt !>', f_v: '<Dites-moi ce que vous en pensez et n’hésitez pas à m’écrire si vous avez des questions. Je vous appellerai vendredi pour en parler. À bientôt !>', z: '告訴我你的想法，有問題就寫信給我。我星期五會打給你聊這件事。再見！', star: '未來：je t’appellerai；en 代替前面說的事。', tip: '最後一行署名。' },
  ],
  blanks: {
    '朋友的名字': { ph: 'Victor' },
    '稱呼': { w: [['Bonjour à tous', '大家好'], ['Chers collègues', '各位同事'], ['Bonjour Madame', '寫給一位女士'], ['Bonjour Monsieur', '寫給一位先生']] },
    '寫信的目的': { t: 'Je voudrais te …', z: '我想…', w: [['inviter à mon anniversaire', '邀你來我的生日'], ['recommander un restaurant', '推薦你一間餐廳'], ['donner de mes nouvelles', '跟你說我的近況'], ['donner des informations sur mon appartement', '給你公寓的資訊'], ['demander un service', '請你幫個忙']] },
    '在哪裡': { t: 'C’est …', z: '在…', w: [['chez moi', '我家'], ['au centre-ville', '市中心'], ['près de chez moi', '我家附近'], ['tout près du métro', '離地鐵很近']] },
    '什麼時候': { w: [['samedi à dix heures', '星期六十點'], ['ouvert tous les jours', '每天都開'], ['disponible dès maintenant', '現在就可以用'], ['à dix minutes de mon travail', '離我上班的地方十分鐘']] },
    '東西 1': { t: 'Il y a …', z: '有…', w: [['un bon repas', '一頓好吃的'], ['des jeux', '遊戲'], ['des plats délicieux', '好吃的菜'], ['des espaces verts', '綠地'], ['une cuisine équipée', '設備齊全的廚房'], ['des meubles à porter', '家具要搬']] },
    '東西 2': { w: [['de la musique', '音樂'], ['une belle terrasse', '漂亮的露天座位'], ['beaucoup de magasins', '很多商店'], ['une connexion Internet', '網路'], ['des cartons à ranger', '箱子要整理']] },
    '有什麼好': { t: 'Ce serait …', z: '這會是…', w: [['une bonne occasion de se voir', '見面的好機會'], ['un très bon choix', '很好的選擇'], ['une grande aide pour moi', '幫我一個大忙']] },
    '為什麼': { w: [['on ne s’est pas vus depuis longtemps', '我們很久沒見了'], ['c’est calme et agréable', '又安靜又舒服'], ['le prix est raisonnable', '價錢合理'], ['j’ai beaucoup de choses à faire', '我有很多事要做']] },
  },
  check: ['全篇 60–120 字，老師建議約 110。', '題目問的每一點，都在第 3 步回答了嗎？', '從頭到尾都用 tu，或都用 vous？', '有打招呼、道別和署名嗎？'],
};
exports.tasks = [t2, t1, t3];   /* 順序＝背誦的先後（12-17）：第二題（Lucas 作業）→ 第一題 → 第三題（最長，等 Lucas 看過再背） */
