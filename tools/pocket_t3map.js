/* 💬 手機背誦頁口說三：Lucas 的論點歸到 9 個論點主題（2026-12-15，Owen：「每個主題為什麼都那麼少句？」「一段一段記很棒」）
   內容只是編號（題目id:哪一邊:第幾點），句子讀 t3.js；只挑短的、換題也能用的。more＝Lucas「T3范文」的短句（逐字） */
exports.map = {
  S: { '+': ['lcf0359:0:0', 'lcf0359:0:1', 'l8ad312:0:1', 'l0103dc:0:0', 'l0103dc:0:1', 'lc13db5:0:1'], '-': ['lc231e2:0:0', 'l9bcce7:0:1', 'l1bb55b:1:0'] },
  L: { '+': ['lc492be:0:0', 'lc231e2:1:1'], '-': ['lc492be:1:0', 'l1bb55b:1:1', 'l4b1105:1:1'] },
  T: { '+': ['lb38c3d:0:2', 'lddb1df:0:0', 'l4b1105:0:1'], '-': ['lc231e2:0:1', 'lb5d87c:1:0'] },
  A: { '+': ['lc492be:0:1', 'lb38c3d:0:1', 'l1bb55b:0:1', 'le262ff:1:1'], '-': ['lc77ab9:1:1'] },
  R: { '+': ['l8ad312:0:0', 'lc13db5:0:0', 'lc13db5:1:1', 'lfb3709:1:0', 'lfb3709:1:1'], '-': ['lc492be:1:1', 'lfb3709:0:0', 'lfb3709:0:1'] },
  E: { '+': ['l9dc789:0:0', 'l9dc789:0:1', 'l7f8cd1:0:0', 'l7f8cd1:0:1', 'l685fc2:0:1'], '-': ['l7f8cd1:1:0', 'l7f8cd1:1:1'] },
  W: { '+': ['le262ff:0:0', 'lc77ab9:0:0', 'lc77ab9:1:0', 'lc231e2:1:0', 'lf9a49f:0:1'], '-': ['l4b1105:1:0', 'lc77ab9:0:1'] },
  P: { '+': ['l8ad312:0:2', 'l0103dc:0:2', 'lf636a1:0:0', 'le576cc:0:1', 'lf636a1:0:1'], '-': ['le576cc:1:0', 'lf636a1:1:1', 'le576cc:1:1'] },
  V: { '+': ['lb5d87c:0:0', 'lf7b4d7:0:0', 'lf7b4d7:0:1', 'le576cc:0:0'], '-': ['l9bcce7:0:0', 'lf7b4d7:1:0'] },
};
exports.more = [
  ['L', '+', 'Voyager seul offre une grande souplesse dans l’organisation du séjour.', '一個人旅行，行程安排起來很有彈性。'],
  ['T', '-', 'Les entraînements fréquents peuvent empiéter sur le temps consacré aux études et aux activités personnelles.', '常常訓練，可能會占掉讀書和個人活動的時間。'],
  ['A', '+', 'Cette évolution offre davantage de flexibilité et permet également de réduire les frais liés aux déplacements quotidiens.', '這個改變更有彈性，也能減少每天通勤的花費。'],
  ['A', '-', 'Voyager seul peut revenir plus cher, car certaines dépenses ne peuvent pas être partagées avec d’autres voyageurs.', '一個人旅行可能比較貴，因為有些花費沒辦法跟別人分攤。'],
  ['W', '+', 'Aimer son travail permet de renforcer sa motivation.', '喜歡自己的工作會更有動力。'],
];
/* t3.js 有些中文只是大意（「經濟保障也很重要」），看了想不出整句 → 這裡換成整句的意思 */
exports.zh = {
  'l7f8cd1:1:1': '書沒辦法讓人每天直接和當地人交流。', 'l0103dc:0:1': '照顧動物能帶來成就感和滿足感。', 'lb38c3d:0:1': '電影票通常比某些戲劇表演便宜，可以省錢。',
  'lddb1df:0:1': '在線上社群可以遇到經歷相似的人，比較不會覺得孤單。', 'l685fc2:0:1': '老年人能幫年輕人從不同角度看問題，想法更開闊。',
  'l5f09c9:0:0': '這能鼓勵市民多搭大眾運輸。', 'l5f09c9:0:1': '這能減少通勤的壓力，改善居民的生活品質。', 'l5f09c9:1:0': '這需要加稅，才能補上少掉的收入。', 'l5f09c9:1:1': '這可能讓搭乘的人變多，大眾運輸變得太擠。',
  'lc77ab9:0:0': '讀很久的書，可以學到深入的知識，也能培養專業能力。', 'lc77ab9:0:1': '在某些行業，像是醫學、法律或工程，一定要有大學文憑。',
  'lc77ab9:1:0': '工作經驗能培養實際的能力，也更了解就業市場的要求。', 'lc77ab9:1:1': '讀很久的書，可能會晚進職場，也要花不少錢。',
  'lc231e2:0:0': '一邊讀書一邊工作，可能會非常累。', 'lc231e2:0:1': '有工作的學生，通常比較少時間見朋友、運動和過自己的生活。',
  'lc231e2:1:0': '學生打工可以得到第一份工作經驗。', 'lc231e2:1:1': '邊工作邊讀書，年輕人學會承擔責任，也變得更獨立、更自律。',
  'l1bb55b:0:1': '豆類、當季蔬菜和穀物，可能比肉和某些海鮮便宜。', 'l1bb55b:1:0': '吃素如果吃得不均衡，可能會缺某些營養。', 'l1bb55b:1:1': '這讓外食的選擇變得很少。',
};
/* 📄 Lucas「T3范文」六篇，照講的順序一段一段背（12-15 Owen：「我是覺得可用 Lucas 的範文」→ 取代 Claude 編的例子）
   ⛔ 法文一字不改、不放整篇、不放題目。[這句在做什麼, 中文, 法文] */
exports.essays = [
  ['寵物', '選一邊，講三點', [
    ['開頭', '現在越來越多人選擇在家養寵物，特別是貓和狗。', 'Aujourd’hui, de plus en plus de personnes choisissent d’avoir des animaux de compagnie chez elles, notamment des chats et des chiens.', 0, 'Lucas 原文寫 chez eux。personnes 是陰性，標準寫法是 chez elles'],
    ['第一點', '首先，養寵物可以減輕壓力，心理也更健康。', 'Tout d’abord, avoir un animal de compagnie permet de réduire le stress et d’améliorer le bien-être psychologique.'],
    ['為什麼', '和動物一起生活的人，常常和牠有很深的感情。', 'Les personnes qui vivent avec un animal développent souvent un lien affectif très fort avec lui.'],
    ['第二點', '接著，照顧動物能培養耐心和責任感。', 'Ensuite, s’occuper d’un animal permet de développer la patience et le sens des responsabilités.'],
    ['例子', '例如養了狗，每天都要餵牠、帶牠散步、陪牠玩。', 'Par exemple, lorsqu’on adopte un chien, il faut le nourrir, le promener et jouer avec lui tous les jours.'],
    ['再補一句', '就算很忙或很累，還是要繼續照顧牠。', 'Même lorsqu’on est occupé ou fatigué, on doit continuer à prendre soin de lui.'],
    ['第三點', '最後，寵物能增加和別人的互動。', 'Enfin, les animaux de compagnie favorisent les interactions sociales.'],
    ['例子', '因為每天帶狗散步，他可以慢慢認識鄰居，擴大交友圈。', 'Grâce aux promenades quotidiennes avec son chien, elle peut progressivement faire connaissance avec ses voisins et élargir son cercle social.'],
    ['結尾', '整體來說，和動物一起生活讓日常更愉快、更豐富。', 'Dans l’ensemble, vivre avec un animal rend notre quotidien plus agréable et plus enrichissant.'],
  ]],
  ['一個人旅行', '看情況，兩邊都講', [
    ['開頭', '旅行在我們的生活中很重要，因為能讓我們離開日常、放鬆。', 'Aujourd’hui, les voyages occupent une place importante dans notre vie, car ils nous permettent de nous évader du quotidien et de nous détendre.'],
    ['立場', '我認為一個人旅行有優點也有缺點。', 'Pour ma part, je pense que voyager seul a ses avantages et ses inconvénients.'],
    ['看情況', '最後還是要看目的地，還有旅途中打算做什麼。', 'Tout dépend finalement de la destination et des activités qu’on prévoit pendant le séjour.'],
    ['一方面', '一方面，一個人旅行，行程安排很有彈性。', 'D’une part, voyager seul offre une grande souplesse dans l’organisation du séjour.'],
    ['例子', '例如喜歡歷史的人，可以花一整天逛博物館和古蹟。', 'Par exemple, une personne passionnée d’histoire pourrait consacrer toute une journée à la découverte de musées et de monuments historiques.', 1],
    ['另一方面', '另一方面，這種旅行方式也有一些限制。', 'D’autre part, cette manière de voyager présente également certaines limites.'],
    ['為什麼', '一個人旅行可能比較貴，因為有些花費沒辦法跟別人分攤。', 'Tout d’abord, voyager seul peut revenir plus cher, car certaines dépenses ne peuvent pas être partagées avec d’autres voyageurs.'],
    ['例子', '如果三、四個人一起旅行，就可以分攤這些費用。', 'Si trois ou quatre personnes voyageaient ensemble, elles pourraient partager ces frais.'],
    ['再一點', '和親友分享這些經驗，可以交換感想，一起留下美好回憶。', 'En partageant ces expériences avec des proches, on peut échanger ses impressions et créer de beaux souvenirs ensemble.'],
  ]],
  ['孩子和運動比賽', '看情況，兩邊都講', [
    ['立場', '我認為這個問題沒有標準答案。', 'Pour ma part, je pense qu’il n’existe pas de réponse universelle à cette question.', 1],
    ['一方面', '一方面，參加運動比賽對孩子的成長有很多好處。', 'D’une part, participer à des compétitions sportives présente de nombreux avantages pour le développement personnel des enfants.'],
    ['為什麼', '另外，比賽也有助於培養堅強的心理。', 'Par ailleurs, elles contribuent à développer leur force mentale.'],
    ['再補一句', '這些能力一輩子都用得到。', 'Ces compétences leur seront utiles tout au long de leur vie.'],
    ['另一方面', '的確，常常訓練可能會占掉讀書和個人活動的時間。', 'En effet, les entraînements fréquents peuvent empiéter sur le temps consacré aux études et aux activités personnelles.'],
    ['為什麼', '孩子可能會沒有足夠的時間寫功課和休息。', 'Les enfants risqueraient alors de manquer de temps pour faire leurs devoirs et se reposer suffisamment.'],
    ['再一點', '最後，不是每個孩子的興趣都一樣。', 'Enfin, tous les enfants n’ont pas les mêmes centres d’intérêt.'],
    ['結尾', '不過，最重要的還是看孩子有多少時間，還有他自己想不想。', 'Néanmoins, cela dépend avant tout du temps dont disposent les enfants et de leurs envies personnelles.'],
  ]],
  ['喜歡工作和成功', '大致同意，再補保留', [
    ['開頭', '現在，事業成功在我們的社會裡很重要。', 'Aujourd’hui, la réussite professionnelle occupe une place importante dans notre société.'],
    ['立場', '我認為，喜歡自己的工作對事業成功很有幫助。', 'À mon avis, aimer son travail contribue largement à la réussite professionnelle.'],
    ['第一點', '首先，喜歡自己的工作會更有動力。', 'Tout d’abord, aimer son travail permet de renforcer sa motivation.'],
    ['第二點', '另外，熱情能讓人遇到困難時堅持下去。', 'Par ailleurs, la passion aide à persévérer face aux difficultés.'],
    ['例子', '例如在科學研究中，研究人員可能要花好幾年做一個計畫，才會有成果。', 'Par exemple, dans le domaine de la recherche scientifique, les chercheurs peuvent consacrer plusieurs années à un projet avant d’obtenir des résultats.'],
    ['但是', '不過，事業成功不是只靠熱情。', 'Cependant, la réussite professionnelle ne dépend pas uniquement de la passion.'],
    ['為什麼', '此外，選擇職業時常常會考慮到錢。', 'En outre, les considérations financières influencent souvent les choix de carrière.'],
    ['結尾', '所以這個問題沒有標準答案。', 'Il n’existe donc pas de réponse unique à cette question.', 1],
  ]],
  ['經濟和環保', '選一邊，講三點', [
    ['兩邊的人', '有些人認為保護環境會拖慢經濟成長，有些人則認為創新可以兩邊兼顧。', 'Certains pensent que protéger l’environnement risque de freiner la croissance économique, tandis que d’autres estiment que l’innovation permet de trouver un équilibre entre ces deux objectifs.'],
    ['立場', '我贊成第二種看法，接下來會說明為什麼。', 'Pour ma part, je partage ce deuxième point de vue et je vais vous expliquer pourquoi.'],
    ['第一點', '首先，發展再生能源可以減少對化石燃料的依賴，又不用放棄經濟活力。', 'Tout d’abord, le développement des énergies renouvelables permet de réduire notre dépendance aux combustibles fossiles sans renoncer au dynamisme économique.'],
    ['再補一句', '投資這些產業（再生能源），各國就能減少碳足跡。', 'En investissant dans ces filières, les pays pourront limiter leur empreinte carbone.'],
    ['第二點', '企業可以設計耐用、能修、能回收的產品。', 'Les entreprises peuvent concevoir des produits durables, réparables et recyclables.'],
    ['小結', '這表示保護環境的同時，也可以發展經濟。', 'Cela montre qu’il est possible de protéger l’environnement tout en favorisant le développement économique.'],
    ['第三點', '最後，環保轉型是創造工作的好機會。', 'Enfin, la transition écologique représente une véritable opportunité de création d’emplois.'],
    ['結尾', '總之，經濟發展和環境保護不一定互相矛盾。', 'En conclusion, le développement économique et la protection de l’environnement ne sont pas nécessairement contradictoires.'],
  ]],
  ['網路和工作', '看行業，講三點', [
    ['看情況', '我認為這個問題要看行業和職位來討論。', 'À mon avis, il faut examiner cette question en fonction des secteurs et des postes concernés.', 0, 'Lucas 原文用 Pour ma part 開頭。它後面通常接 je（Pour ma part, je pense que…），接 il faut 時用 À mon avis 比較順'],
    ['第一點', '首先，遠距工作的發展，大大改變了許多行業的工作方式。', 'Tout d’abord, le développement du travail à distance a considérablement modifié l’organisation professionnelle dans de nombreux secteurs.'],
    ['例子', '有些公司讓員工遠距上班，或是一部分時間進公司。', 'Certaines entreprises proposent des postes en télétravail ou en mode hybride à leurs salariés.'],
    ['好處', '這個改變更有彈性，也能減少每天通勤的花費。', 'Cette évolution offre davantage de flexibilité et permet également de réduire les frais liés aux déplacements quotidiens.'],
    ['結尾', '未來隨著人工智慧發展，這些改變應該還會更快。', 'À l’avenir, avec le développement de l’intelligence artificielle, ces transformations devraient encore s’accélérer.'],
  ]],
];
/* 12-15 品質檢查：原文有錯或不是完整句子的，改成標準法文，卡片上標出改了什麼（來源優先序：標準法文 ＞ Lucas） */
exports.fix = {
  'l685fc2:0:1': ['Les personnes âgées peuvent aider les jeunes à envisager les problèmes sous différents angles et à élargir leur façon de penser.', '原文開頭是 Ils，單獨看不知道是誰，而且 personnes 是陰性，所以直接寫出主詞'],
  'lfb3709:0:0': ['Les gens passent de plus en plus de temps devant les écrans au lieu de communiquer directement avec les autres.', '原文寫 Les personnes。泛指「人們」時，法文用 les gens'],
  'l9bcce7:0:2': ['La dégradation des terres et la disparition des ressources marines peuvent détruire les activités économiques traditionnelles.', '原文兩個主詞中間是逗號，少了 et'],
  'l5f09c9:0:0': ["Cela permet d'encourager les citoyens à utiliser davantage les transports en commun.", '原文只有片段，Cela permet de 是補的'],
  'l5f09c9:0:1': ["Cela permet d'améliorer la qualité de vie des habitants en réduisant le stress lié aux déplacements.", '原文只有片段，Cela permet de 是補的'],
  'l5f09c9:1:0': ['Cela nécessite une augmentation des impôts pour compenser la perte de revenus.', '原文只有片段，Cela nécessite 是補的'],
  'l5f09c9:1:1': ['Cela peut entraîner une hausse de la fréquentation et provoquer une surcharge des transports.', '原文只有片段，Cela peut 是補的'],
};
