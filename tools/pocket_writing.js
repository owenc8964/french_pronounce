/* ✍️ 手機背誦頁「寫作」的句子（2026-12-15 第三版）
   Owen：「點進去之後有一句話，然後你跟我說這句話有什麼文法在這個時候裡面出現」「通常不會點進去我今天要練一個主題」
   → 一句話＋這句出現的文法。⛔ 不分文法主題、⛔ 不挖空（「第二句就要挖空真的有點太難」）、⛔ 不要只給中文叫他講整句（「跳接太大」）
   來源：model＝Lucas Excel「写作范文」四篇（⛔ 不放整篇、不放題目）；notes＝french_notes.html 第 21、23 課、B1 p.104。法文一字不改，cut＝只取到句子中間
   { } ＝這句裡的文法，照順序對應後面的 [文法名, 一句說明]。[用途, 中文, 法文, [文法…], cut] */
const C = '條件式', S = '虛擬式', I = '未完成過去式', P = '複合過去式', F = '未來';
exports.model = [
  ['說來意', '我寫信給你，是希望你多花點時間運動。', 'Je t’écris parce que {je voudrais} que tu {consacres} davantage de temps aux activités sportives.', [[C, '客氣地說「我想要」'], [S, '「希望別人做」：voudrais que 後面的動詞用虛擬式']]],
  ['提議', '我提議我們從下週末就一起運動。', 'Je te propose qu’on {fasse} du sport ensemble dès le week-end prochain.', [[S, 'proposer que 後面用虛擬式，faire → fasse']]],
  ['雖然…，應該…', '雖然你的工作很重要，你還是應該照顧身體。', '{Bien que} ton travail {soit} important, {il faudrait} que tu {prennes} soin de ta santé.', [['連接詞', '雖然'], [S, 'bien que 後面用虛擬式，être → soit'], [C, '「應該要」，比 il faut 委婉'], [S, 'il faudrait que 後面用虛擬式，prendre → prennes']], 1],
  ['說好處', '我真的覺得這可以讓你平常過得更舒服。', 'Je pense vraiment que cela {pourrait} améliorer ton bien-être au quotidien.', [[C, 'pouvoir → pourrait，「可能可以」。je pense que 後面不用虛擬式']]],
  ['以前和現在', '以前你常和朋友運動，但這陣子我發現你工作很多。', 'Avant, tu {faisais} souvent du sport avec tes amis, mais depuis quelque temps, {j’ai remarqué} que tu {travaillais} beaucoup.', [[I, '以前的習慣'], [P, '發生了一件事：我發現了'], [I, '那段時間一直是這樣']], 1],
  ['說以後', '我們慢慢開始，你很快就會看到這個新習慣的好處。', '{On va commencer} progressivement, et {tu verras} rapidement les bienfaits de cette nouvelle habitude.', [[F, 'aller＋原形：馬上要做的'], [F, '簡單未來式，voir → verras：之後會發生的']]],
  ['怎麼開始', '幾個月前，我決定報名音樂學校，想學鋼琴。', '{Il y a quelques mois}, {j’ai décidé} de m’inscrire dans une école de musique {afin d’}apprendre le piano.', [['時間', 'il y a＋時間＝「多久以前」'], [P, '發生了一件事：我決定了'], ['連接詞', 'afin de＋原形＝為了。主詞不同時才用 afin que＋虛擬式']]],
  ['本來擔心', '因為我沒學過音樂，一開始很怕跟不上課程。', '{Comme} je {n’avais} aucune formation musicale, je {craignais} au départ de ne pas réussir à suivre le rythme des cours.', [['連接詞', '因為，放在句子開頭'], [I, '當時的狀態：沒有'], [I, '當時的感覺：擔心']]],
  ['後來好轉', '還好，因為有一位細心的老師，這個擔心很快就沒了。', 'Heureusement, cette inquiétude {a} rapidement {disparu} {grâce à} un professeur attentif.', [[P, 'a … disparu 是一組，rapidement 夾在中間'], ['（同一組）', 'disparaître → disparu'], ['連接詞', '多虧了，後面直接接名詞']], 1],
  ['最喜歡什麼', '我特別喜歡學校的氣氛。', '{J’ai} particulièrement {apprécié} l’ambiance de l’école.', [[P, 'ai … apprécié 是一組，副詞夾在中間'], ['（同一組）', '比 aimé 好一點的用字']]],
  ['學到什麼', '幾個星期下來，我不只學到新的音樂知識，也彈得更好了。', 'Au fil des semaines, j’ai {non seulement} acquis de nouvelles connaissances musicales, {mais aussi} amélioré ma façon de jouer.', [['連接詞', '不只…'], ['連接詞', '…也。兩個動詞共用前面的 j’ai']]],
  ['推薦', '我很推薦這間學校給想學音樂的人。', 'Je {recommanderais} vivement cette école à ceux {qui} souhaitent apprendre la musique.', [[C, '客氣地推薦。只多一個字尾，就有條件式了'], ['qui', 'ceux qui＝「…的人」。後面直接是動詞，所以用 qui']]],
  ['以後', '我會繼續練鋼琴，也希望以後有機會參加表演。', '{Je vais continuer} à pratiquer le piano et j’espère {avoir l’occasion de} participer à une représentation à l’avenir.', [[F, 'aller＋原形'], ['固定搭配', '有機會做…，後面接原形']]],
  ['現象', '現在越來越多孩子養寵物。', 'De nos jours, {de plus en plus d’}enfants ont un animal de compagnie.', [['固定搭配', '越來越多，de 後面直接接名詞，不加 les']]],
  ['兩邊的人', '有些人認為牠是珍貴的夥伴，有些人則強調責任和花費。', 'Certains {y} voient un compagnon précieux, {tandis que} d’autres soulignent les responsabilités et les dépenses {que} cela entraîne.', [['y', '代替前面那件事，「在這件事裡」看到…'], ['連接詞', '而，用來對比兩邊'], ['que', '代替前面的責任和花費。後面先有主詞 cela，所以用 que']]],
  ['很重要的是', '讓他們懂得生命需要關心和耐心，這很重要。', '{Il est essentiel qu’}ils {comprennent} qu’un être vivant a besoin d’attention et de patience.', [['固定搭配', '「…很重要」'], [S, 'il est essentiel que 後面用虛擬式。ils 的 comprennent 剛好跟現在式長得一樣']]],
  ['會帶來什麼', '這個經驗會讓他們更獨立，也會讓他們更成熟。', 'Cette expérience {les} {rendra} plus autonomes et {leur} {permettra} de gagner en maturité.', [['les', '他們。rendre 後面直接接人'], [F, 'rendre → rendra'], ['leur', '他們。permettre 後面是「à＋人」，所以用 leur'], [F, 'permettre → permettra']]],
  ['結論', '總之，雖然有麻煩的地方，寵物還是帶給孩子很多情感和教育上的好處。', 'En conclusion, {malgré} ses contraintes, un animal apporte {de nombreux} bienfaits affectifs et éducatifs aux enfants.', [['連接詞', '儘管，後面接名詞（bien que 才接句子）'], ['用字', '比 beaucoup de 好一點，跟著名詞變化']]],
  ['雖然…但是…', '雖然它們（塑膠產品）有很多好處，對環境的影響還是讓人很擔心。', '{Bien qu’}ils {offrent} de nombreux avantages, leur impact environnemental suscite de sérieuses préoccupations.', [['連接詞', '雖然'], [S, 'bien que 後面用虛擬式，這裡剛好跟現在式長得一樣']]],
  ['一方面', '一方面，塑膠讓好幾個行業做事更方便。', '{D’une part}, le plastique facilite les activités dans plusieurs secteurs.', [['連接詞', '一方面。後面要有 D’autre part（另一方面）']]],
  ['應該怎麼做', '面對這些問題，應該減少一次性塑膠，多用可分解的產品。', 'Face à ces enjeux, {il faudrait} réduire l’usage des plastiques à usage unique et favoriser les produits biodégradables.', [[C, '「應該要」，後面直接接原形 réduire、favoriser']]],
  ['以後', '未來，這些做法會幫助我們兼顧經濟發展和環保。', 'À l’avenir, ces mesures {contribueront à} concilier progrès économique et protection de l’environnement.', [[F, 'contribuer → contribueront，後面接 à＋原形']]],
];
/* 12-15 加：Owen「寫作也多放一點 Lucas 範文的句子」。前半＝寫作範文剩下好用的，後半＝口說三範文裡寫看法也用得上的（Excel「T3范文」） */
exports.model.push(
  ['描述大家', '學生都很有動力，也常常互相鼓勵。', 'Les élèves {étaient} tous motivés et {s’encourageaient} régulièrement.', [[I, '描述當時的樣子'], [I, '互相鼓勵：s’encourager，當時一直這樣']]],
  ['描述老師', '老師會花時間改我們的錯，也回答我們的問題。', 'Le professeur {prenait} {le temps de} corriger nos erreurs et de répondre à nos questions.', [[I, '當時常常這樣做'], ['固定搭配', 'prendre le temps de＋原形＝花時間做…']]],
  ['我的立場', '我認為好處大於壞處。', '{À mon avis}, les avantages {l’emportent sur} les inconvénients.', [['連接詞', '我認為，後面直接接句子'], ['固定搭配', '勝過、大於。整塊記']]],
  ['第一點', '首先，寵物帶給孩子快樂。', '{Tout d’abord}, un animal {apporte} de la joie {aux} enfants.', [['連接詞', '首先'], ['固定搭配', 'apporter 東西 à 人＝帶給某人…'], ['縮合', 'à＋les＝aux']]],
  ['什麼時候有用', '他們覺得孤單時，牠可以陪他們，也幫他們放鬆。', '{Lorsqu’}ils se sentent seuls, il peut {leur} tenir compagnie et {les} aider à se détendre.', [['連接詞', '當…的時候，比 quand 正式一點'], ['leur', 'tenir compagnie à＋人，所以用 leur'], ['les', 'aider 後面直接接人，所以用 les']]],
  ['自己的例子', '我的寵物常常安慰我。', 'Mon animal {m’}{a} souvent {réconforté}.', [['me', '「我」，放在動詞前面'], [P, 'a … réconforté 是一組，souvent 夾在中間'], ['（同一組）', 'réconforter＝安慰']]],
  ['第二點', '接著，照顧動物教孩子有責任感。', '{Ensuite}, s’occuper d’un animal {apprend} aux enfants le sens des responsabilités.', [['連接詞', '接著'], ['固定搭配', 'apprendre 東西 à 人＝教某人…。這裡的主詞是「照顧動物」這件事']]],
  ['要做什麼', '他們要餵牠、給牠喝水、照顧牠。', 'Ils doivent {le} nourrir, {lui} donner de l’eau et prendre soin {de lui}.', [['le', 'nourrir 後面直接接牠'], ['lui', 'donner 東西 à＋牠，所以用 lui'], ['de lui', 'prendre soin de 後面接動物或人，放在 de 後面']]],
  ['最後一點', '最後，寵物可以成為家裡重要的一員，留給孩子一輩子的珍貴回憶。', 'Enfin, un animal peut devenir un membre important de la famille et laisser aux enfants des souvenirs précieux {qui} {les} {accompagneront} toute leur vie.', [['qui', '代替 souvenirs。後面沒有主詞，所以用 qui'], ['les', '他們（孩子）'], [F, 'accompagner → accompagneront']]],
  ['要兩面看', '所以應該兩面都看。', '{Il convient} donc {d’}adopter une approche nuancée.', [['固定搭配', 'il convient de＋原形＝應該，比較正式'], ['（同一組）', 'de 碰到母音變 d’']]],
  ['說好處', '它（塑膠）讓產品可以用比較低的成本包裝和運送。', 'Il {permet d’}emballer et de transporter les produits à moindre coût.', [['固定搭配', 'permettre de＋原形＝讓人可以…。兩個動詞，de 要講兩次']]],
  ['另一方面', '另一方面，大量使用它（塑膠）會造成嚴重的汙染。', '{D’autre part}, son utilisation massive {entraîne} une pollution importante.', [['連接詞', '跟 D’une part 配一對'], ['用字', '造成，後面直接接名詞']]],
  ['原因和結果', '因為它（塑膠）分解得很慢，一部分垃圾最後會進到海裡，威脅海洋生態。', '{Comme} il se dégrade très lentement, une partie des déchets finit dans les océans, {menaçant} les écosystèmes marins.', [['連接詞', '因為，放在句子開頭'], ['動詞 -ant', '接在後面補一個結果：「於是威脅到…」']]],
  ['說兩個壞處', '而且焚燒會產生有害物質，掩埋則可能破壞土壤。', '{De plus}, l’incinération peut produire des substances nocives, {tandis que} l’enfouissement {risque de} dégrader les sols.', [['連接詞', '而且'], ['連接詞', '而，用來對比兩件事'], ['固定搭配', 'risquer de＋原形＝可能會（不好的事）']]],
  ['假設', '如果三、四個人一起旅行，就可以分攤這些費用。', '{Si} trois ou quatre personnes {voyageaient} ensemble, elles {pourraient} partager ces frais.', [['假設', '如果（只是假設）'], [I, 'si 後面用未完成過去式，⛔ 不用條件式'], [C, '另一半才用條件式：「就可以」']]],
  ['假設', '如果更鼓勵綠色投資，也能帶動新的公司出現。', '{Si} les investissements verts {étaient} davantage encouragés, ils {pourraient} également favoriser l’émergence de nouvelles entreprises.', [['假設', '如果（只是假設）'], [I, 'si 後面用未完成過去式'], [C, '另一半用條件式']], 1],
  ['靠著做什麼', '和親友分享這些經驗，可以交換感想，一起留下美好回憶。', '{En partageant} ces expériences avec des proches, {on} peut échanger ses impressions et créer de beaux souvenirs ensemble.', [['en＋-ant', '靠著做…、在做…的時候'], ['用字', 'on＝大家、人們，寫看法很好用']]],
  ['靠著做什麼', '投資這些產業（再生能源），各國就能減少碳足跡。', '{En investissant} dans ces filières, les pays {pourront} limiter leur empreinte carbone.', [['en＋-ant', '靠著投資…'], [F, 'pouvoir → pourront']]],
  ['同時做到', '這表示保護環境的同時，也可以發展經濟。', 'Cela montre qu’{il est possible de} protéger l’environnement {tout en favorisant} le développement économique.', [['固定搭配', '可以做…，後面接原形'], ['en＋-ant', '加 tout＝「同時」']]],
  ['應該看什麼', '不過，最重要的還是看孩子有多少時間，還有他自己想不想。', '{Néanmoins}, cela {dépend} avant tout {du} temps {dont} disposent les enfants et de leurs envies personnelles.', [['連接詞', '然而，比 mais 正式'], ['固定搭配', 'dépendre de＝要看…'], ['縮合', 'de＋le＝du'], ['dont', '代替「de＋時間」，因為 disposer 後面要接 de']]],
  ['建議', '所以最好尊重他們的選擇。', '{Il serait} donc {préférable de} respecter leurs choix.', [[C, 'être → serait，客氣地給建議'], ['固定搭配', 'il serait préférable de＋原形＝最好…']], 1],
  ['可能的壞處', '孩子可能會沒有足夠的時間寫功課和休息。', 'Les enfants {risqueraient} alors {de manquer de} temps pour faire leurs devoirs et se reposer suffisamment.', [[C, 'risquer → risqueraient，「可能會」，語氣比較保留'], ['固定搭配', 'manquer de＋名詞＝缺少，不加 le／la']]],
  ['以前', '以前大部分的員工每天都要去辦公室。', 'Auparavant, la plupart des employés {devaient} aller au bureau tous les jours.', [[I, '以前的情況：devoir → devaient']]],
  ['現在變了', '首先，遠距工作的發展，大大改變了許多行業的工作方式。', 'Tout d’abord, le développement du travail à distance {a} considérablement {modifié} l’organisation professionnelle dans {de nombreux} secteurs.', [[P, 'a … modifié 是一組，副詞夾在中間'], ['（同一組）', '主詞是 le développement（單數），所以用 a'], ['用字', '比 beaucoup de 好一點']]],
  ['看情況', '最後還是要看目的地，還有旅途中打算做什麼。', '{Tout dépend} finalement {de} la destination et {des} activités {qu’}on prévoit pendant le séjour.', [['固定搭配', 'tout dépend de＝都要看…'], ['（同一組）', '兩個東西，de 要講兩次'], ['縮合', 'de＋les＝des'], ['que', '代替 activités。後面先有主詞 on，所以用 que']]],
);
exports.notes = [
  ['Je loue un studio {qui} est dans une ferme.', [['qui', '代替 studio。後面直接是動詞 est，所以用 qui']]],
  ['Le salon est la pièce {que} je préfère.', [['que', '代替 pièce。後面先有主詞 je，所以用 que']]],
  ['Voici la chambre {où} je dors.', [['où', '代替地點：在那個房間裡']]],
  ["C'est une université {dont} la réputation est bonne.", [['dont', '代替「de＋大學」：la réputation de cette université']]],
  ["Le climat est agréable sur cette île ? — Oui, il {y} est très agréable.", [['y', '代替地點 sur cette île：在那裡']]],
  ["Tu reviens de la plage ? — Oui, j'{en} reviens à l'instant.", [['en', '代替「de＋地點」：從那裡']]],
  ['Les colocataires sont des personnes {qui} partagent un appartement.', [['qui', '代替 personnes。後面直接是動詞 partagent']]],
  ["Le professeur a cité un auteur {dont} je n'avais jamais entendu {parler}.", [['dont', '代替「de＋作者」，因為 parler 後面要接 de'], ['（同一組）', 'entendre parler de＝聽說過']]],
  ["L'expérience {que} j'ai {acquise} pendant mes stages m'a permis d'intégrer ce master.", [['que', '代替 expérience。後面先有主詞 je'], ['配合', 'que 代替的是陰性名詞，又放在動詞前面，所以 acquis 加 e']]],
  ["On se souvient de cette année {où} il a réussi ses examens du premier coup !", [['où', '也可以代替時間：在那一年']]],
  ["Tu es sortie de l'aéroport ? — Non, j'{y} suis encore.", [['y', '代替地點：我還在那裡']]],
];
/* 12-16 加：寫作第三題的點題（Owen：「引發激烈討論跟引起許多討論，都可以放進口袋背誦」）。✏️＝Claude 照 Lucas 的說法組的，⛔ 不是範文原句（範文那兩句會把考題說出來，所以不用）。déclenché 那句是 Lucas 句型表原句 */
exports.model.push(
  ['點題：引起許多討論（最好用）✏️', '現在，人工智慧引起許多討論。', 'Aujourd’hui, l’intelligence artificielle {suscite} {de nombreux} débats.', [['固定搭配', '主詞放這一題的主題。主題是單數用 suscite，複數用 suscitent'], ['用字', '比 beaucoup de 好一點，後面直接接複數名詞']]],
  ['點題：引發激烈爭論（語氣比較重）', '在現今社會，這個現象引發了激烈的爭論。', 'Dans la société actuelle, ce phénomène {a déclenché} {de} vifs débats.', [[P, 'déclencher＝引發。接在「現象」那句後面用；日常的小題目用 suscite 就好'], ['用字', '形容詞 vifs 在名詞前面，所以用 de，不用 des']]],
  ['兩邊的人', '有些人認為保護環境可能會拖慢經濟成長，有些人則認為創新可以兩邊兼顧。', 'Certains {pensent que} protéger l’environnement {risque de} freiner la croissance économique, {tandis que} d’autres {estiment que} l’innovation permet de trouver un équilibre entre ces deux objectifs.', [['用字', '也可以換成 soutiennent que（主張）'], ['固定搭配', 'risquer de＋原形＝可能會（不好的事）'], ['連接詞', '而，用來對比兩邊'], ['用字', '也可以換成 affirment que（認為、斷言）。這些 que 後面都用普通的現在式']]],
);
/* ⭐ 核心句（原本 15 句，12-16 加一句點題；12-15 Owen：「好，挑挑看」）：先只出這些，每句都按過兩次「會了」（隔天以上）才放其他句子。
   挑法：換題目也能用；T1 寫給朋友、T2 分享經歷、T3 說看法都有；條件式、虛擬式、過去、未來、連接詞都有。寫句子開頭（去掉 { }） */
exports.core = [
  'Je t’écris parce que', 'Je te propose qu’on', 'Bien que ton travail',
  'Il y a quelques mois', 'Comme je n’avais', 'J’ai particulièrement', 'Au fil des semaines', 'Je recommanderais', 'Je vais continuer',
  'Certains y voient', 'À mon avis, les avantages', 'Il est essentiel', 'Cette expérience les', 'Si trois ou quatre', 'Face à ces enjeux',
  'Aujourd’hui, l’intelligence',   /* 12-16 加在最後面，⛔ 不要插中間：topics 用第幾句對應 */
];
/* 📝 第三題模板（12-16 Owen：「之後一開始就是對照著模板填寫進去」「把老師推薦的好句型整理進去」）：一頁看完，對照著寫，⛔ 不是考他的挖空題
   f＝模板（‹ ›＝換成這一題的內容）；ex＝填好長什麼樣子（Lucas 原句）；no＝選反對時；alt＝同一步換著用（Lucas 範文／句型表）。✏️＝Claude 組的
   ⛔ 例子不要用城市騎車（那題是作業，也是考題） */
exports.t3tpl = [
  { part: '第一段：整理兩篇文章', words: '約 50 字（40–60）', tip: '只寫文章說了什麼，不放自己的意見。寫完第 2 步就換行。', steps: [
    { n: '點題', w: 12, when: '每一篇的第一句都用它，不用想。', f: 'Aujourd’hui, ‹主題› suscite de nombreux débats.', z: '現在，…引起許多討論。', tip: '主題是單數用 suscite，複數用 suscitent。',
      ex: ['Aujourd’hui, l’intelligence artificielle suscite de nombreux débats.', '現在，人工智慧引起許多討論。✏️'],
      alt: [['De nos jours, de plus en plus d’enfants ont un animal de compagnie.', '現在越來越多…（先說現象）'], ['Dans la société actuelle, ce phénomène a déclenché de vifs débats.', '引發激烈爭論（語氣重，嚴重的題目才用）']] },
    { n: '兩邊的人', w: 38, when: '讀完兩篇文章，各挑兩個重點放進去。寫完就換行。', f: 'Certains pensent que ‹文章 1 的重點›, tandis que d’autres estiment que ‹文章 2 的重點›.', z: '有些人認為…，有些人則認為…。', tip: 'que 後面放完整句子，碰到 il、elle、on 變 qu’。用自己的話，不要照抄文章。',
      ex: ['Certains pensent que protéger l’environnement risque de freiner la croissance économique, tandis que d’autres estiment que l’innovation permet de trouver un équilibre entre ces deux objectifs.', '有些人認為保護環境可能會拖慢經濟成長，有些人則認為創新可以兩邊兼顧。'],
      alt: [['Certains y voient un compagnon précieux, tandis que d’autres soulignent les responsabilités et les dépenses que cela entraîne.', '有些人看到…，有些人強調…（後面放名詞）']] } ] },
  { part: '第二段：我的看法', words: '約 120 字（80–120）', tip: '兩個理由就夠。每個理由寫兩句：好處，加上為什麼或例子。', steps: [
    { n: '立場', w: 9, when: '第二段第一句。先問自己：哪一邊我想得到兩個理由？就選那邊。', f: 'À mon avis, les avantages l’emportent sur les inconvénients.', z: '我認為好處大於壞處。', tip: '整句照用。', no: 'À mon avis, les inconvénients l’emportent sur les avantages.',
      alt: [['Les bénéfices de l’intelligence artificielle sont supérieurs aux inconvénients.', '…的好處大於壞處']] },
    { n: '理由 1', w: 33, when: '第一個理由。問自己：這件事讓人可以做什麼？再答一次「為什麼」。', f: 'Tout d’abord, ‹主題› permet de ‹原形動詞›. En effet, ‹為什麼›.', z: '首先，…讓人可以…。確實，…。', tip: 'permet de 後面接原形動詞。', no: 'Tout d’abord, ‹主題› peut nuire à ‹名詞›. En effet, ‹為什麼›.',
      ex: ['Tout d’abord, avoir un animal de compagnie permet de réduire le stress et d’améliorer le bien-être psychologique.', '首先，養寵物可以減輕壓力，也讓心理更健康。'],
      alt: [['Le télétravail permet aux employés de mieux organiser leur temps.', '讓某人可以做…：permettre à 人 de＋原形'], ['Les embouteillages empêchent de nombreux employés d’arriver à l’heure au travail.', '讓某人不能做…：empêcher 人 de＋原形'], ['Le manque de sommeil peut nuire à la santé.', '傷害…：nuire à＋名詞（說壞處）']] },
    { n: '理由 2', w: 35, when: '第二個理由。問自己：它有助於什麼？再答「我身邊誰是這樣」。', f: 'Ensuite, ‹主題› contribue à ‹原形動詞›. Par exemple, ‹例子›.', z: '接著，…有助於…。例如，…。', tip: '例子用自己的經驗最好寫。', no: 'Ensuite, ‹主題› risque de ‹原形動詞›. Par exemple, ‹例子›.',
      ex: ['Les transports publics contribuent à diminuer la pollution atmosphérique.', '大眾運輸有助於減少空氣污染。'],
      alt: [['En faisant du sport régulièrement, on reste en bonne santé.', '靠著做…，就可以…：en＋-ant（老師說寫結尾也好用）'], ['Les méthodes d’enseignement ont une influence directe sur la motivation des élèves.', '對…有影響：avoir une influence sur'], ['Ensuite, s’occuper d’un animal apprend aux enfants le sens des responsabilités.', '教人學會…：apprendre 東西 à 人']] },
    { n: '壞處和建議', w: 23, when: '兩個理由都寫完以後。問自己：誰應該被保護？應該做什麼？', star: '虛擬式＋條件式都在這一步', f: 'Cependant, il est indispensable que ‹les＋人或東西› soient ‹過去分詞›. Il faudrait donc ‹原形動詞›.', z: '不過，一定要讓…被…。所以應該…。', tip: '虛擬式只要記 soit（單數）和 soient（複數）。過去分詞跟著主詞變：les enfants → protégés。',
      ex: ['Il est indispensable que les enfants soient protégés contre les dangers.', '一定要保護孩子不受危險。'],
      alt: [['Face à ces enjeux, il faudrait réduire l’usage des plastiques à usage unique et favoriser les produits biodégradables.', '面對這些問題，應該減少…、多用…'], ['Il serait donc préférable de respecter leurs choix.', '最好…（語氣比較輕）'], ['Bien que les nouvelles technologies soient avantageuses, elles peuvent également favoriser l’isolement social.', '雖然有好處，也可能…：bien que＋虛擬式']] },
    { n: '結論', w: 18, when: '最後一句。先輕輕帶過壞處，停在你選的那一邊。', f: 'En conclusion, malgré ‹壞處，放名詞›, ‹主題› apporte de nombreux bienfaits à ‹誰›.', z: '總之，雖然有…，…還是帶給…很多好處。', tip: 'malgré 後面放名詞。à＋le＝au，à＋les＝aux。', no: 'En conclusion, malgré ses avantages, ‹主題› présente trop de risques.',
      ex: ['En conclusion, malgré ses contraintes, un animal apporte de nombreux bienfaits affectifs et éducatifs aux enfants.', '總之，雖然有麻煩的地方，寵物還是帶給孩子很多情感和教育上的好處。'],
      alt: [['À l’avenir, ces mesures contribueront à concilier progrès économique et protection de l’environnement.', '未來，這些做法會幫助…（多一個未來式）']] } ] },
];
/* 🔑 單字和片語（12-17 Owen：「你分析出來的重點單字、精準片語，都幫我放進口袋那個寫作」）：從他寫的第一篇第三題整理，卡住或寫得不準的地方。
   [第幾步, 中文, 法文, 說明, 出處]；出處 L＝Lucas 詞庫／句型表／範文，✏️＝Claude 補的。⛔ 控制在 15 個左右，之後每寫一篇只換掉熟的，不要一直加 */
exports.t3words = [
  ['理由', '有助於減少污染', 'contribuer à réduire la pollution', 'contribuer à＋原形動詞。permettre de 用過一次以後，第二次換這個。', 'L'],
  ['理由', '避開塞車', 'éviter les embouteillages', 'un embouteillage，通常用複數。', 'L'],
  ['理由', '比較少的空間', 'moins d’espace', 'moins de＋名詞＝比較少。le moins 是「最少」，意思不同。碰到母音變 d’。', '✏️'],
  ['理由', '…，這樣就能省時間', '…, ce qui permet de gagner du temps', 'ce qui 代替前面整件事；只寫 qui，就只代替前面那一個名詞。', '✏️'],
  ['理由', '保持健康', 'rester en bonne santé', 'en bonne santé 是一塊，中間不加 la。', 'L'],
  ['理由', '方便的工具', 'un outil pratique', 'pratique＝方便、實用，陰陽性長得一樣。', 'L'],
  ['例子', '我發現他比較有精神', 'J’ai remarqué qu’il est plus dynamique', '說身邊的人的改變用這個。De mon point de vue 是講看法，不是講看到的事。', '✏️'],
  ['例子', '比較少生病', 'tomber malade moins souvent', 'tomber 要跟著人變：il tombe malade moins souvent。', '✏️'],
  ['壞處', '有風險', 'comporter des risques', 'Cette technologie comporte des risques.（這項科技有風險）', 'L'],
  ['壞處', '危害健康', 'nuire à la santé', 'nuire à＋名詞。', 'L'],
  ['建議', '應該保護騎車的人', 'Il est indispensable que les cyclistes soient protégés', '要保護的是人：un cycliste。un véhicule 是車輛，汽車也算。', '✏️'],
  ['建議', '幫助更多人', 'aider davantage de personnes', 'davantage de＋名詞＝plus de，比較正式。', 'L'],
  ['建議', '採取措施減少污染', 'prendre des mesures pour réduire la pollution', '想不到具體建議時很好用：Il faudrait prendre des mesures pour…', 'L'],
  ['結論', '保護環境', 'protéger l’environnement', '可以接在別的動作後面：de réduire la pollution et de protéger l’environnement。', 'L'],
];
exports.t3check = ['兩段有分開嗎？全篇約 170 字，最多 180。', '沒有離題，也沒有整句照抄文章？', 'à＋le＝au、à＋les＝aux、de＋le＝du、de＋les＝des 都縮合了嗎？', '名詞的陰陽性確定嗎？形容詞、過去分詞有跟上嗎？', '有一句虛擬式（soit／soient）和一句條件式（il faudrait）嗎？'];
/* 🧭 看題目想句子（12-15 Owen：「寫這些句子可以運用的題目跟方向，這樣我才更好喚出這些答案」）
   題目只寫一般的方向，⛔ 不放考題原文；方向只給中文，⛔ 不替他編法文。步驟＝[core 第幾句（從 1 算）, 這題可以往哪裡說] */
exports.topics = [
  { t: '第一題：寫給朋友', n: '勸朋友改習慣', s: [[1, '說來意：希望他多休息、少熬夜、多出門'], [3, '先體諒再勸：雖然工作、考試很重要，還是該顧身體'], [2, '提議這週末一起做一件事']] },
  { t: '第一題：寫給朋友', n: '邀請朋友', s: [[1, '說來意：希望他來過週末、來參加聚會'], [2, '提議一起做什麼：運動、做菜、去看表演'], [9, '說你的期待：希望有機會見面']] },
  { t: '第一題：寫給朋友', n: '推薦一個地方（市場、餐廳）', s: [[6, '說你特別喜歡那裡的什麼：氣氛、產品、價錢'], [8, '推薦給哪一種人：喜歡新鮮蔬果、喜歡安靜的人'], [2, '提議下次一起去']] },
  { t: '第二題：分享經歷', n: '上課、公司培訓', s: [[4, '多久以前、為什麼決定參加'], [5, '本來擔心什麼：沒有經驗，怕跟不上'], [6, '最喜歡的部分：老師、同事、氣氛'], [7, '學到兩樣東西：不只…，也…'], [8, '推薦給哪些同事'], [9, '之後會繼續做什麼']] },
  { t: '第二題：分享經歷', n: '參加活動（音樂節、派對、展覽）', s: [[4, '什麼時候、為什麼決定去'], [6, '最喜歡什麼：音樂、布置、食物、組織'], [8, '推薦給哪一種人'], [9, '希望明年再參加']] },
  { t: '第二題：分享經歷', n: '旅行、留學、住在國外', s: [[4, '什麼時候、為什麼決定去'], [5, '一開始怕什麼：不會語言、一個人'], [7, '收穫兩樣：不只語言進步，也認識朋友'], [9, '之後還想去哪裡、做什麼']] },
  { t: '第三題：說看法', n: '該不該讓孩子做某件事（運動、寵物、手機）', s: [[16, '點題：這件事引起許多討論'], [10, '兩邊：有人看到好處，有人擔心時間、花費、危險'], [11, '你的立場：好處大於壞處'], [13, '對孩子的好處：更獨立、更有自信'], [12, '條件：孩子要懂得什麼，例如要有責任、要守規則']] },
  { t: '第三題：說看法', n: '城市交通（騎車、大眾運輸）', s: [[16, '點題：這件事引起許多討論'], [10, '兩邊：有人看到方便、健康，有人強調危險、天氣'], [11, '你的立場：好處大於壞處'], [14, '假設：如果更多人騎車或共乘，就可以減少什麼'], [15, '城市應該做什麼：少一點車，多一點自行車道']] },
  { t: '第三題：說看法', n: '工作和科技（遠距工作、網路）', s: [[16, '點題：這件事引起許多討論'], [10, '兩邊：有人看到自由，有人強調孤單、分心'], [11, '你的立場：好處大於壞處'], [14, '假設：如果每週在家工作兩天，就可以省下什麼'], [12, '條件：公司或員工要懂得什麼']] },
  { t: '第三題：說看法', n: '環保（塑膠、垃圾、節約）', s: [[16, '點題：這件事引起許多討論'], [10, '兩邊：有人看到方便，有人強調汙染'], [14, '假設：如果大家一起做，就可以改變什麼'], [12, '很重要的是：大家要懂得什麼'], [15, '應該減少什麼、多用什麼']] },
];
