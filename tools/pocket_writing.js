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
  ['很重要的是', '讓他們懂得生命需要關心和耐心，這很重要。', '{Il est essentiel qu’}ils {comprennent} qu’un être vivant a besoin d’attention et de patience.', [['固定搭配', '「…很重要」'], [S, 'il est essentiel que 後面用虛擬式']]],
  ['會帶來什麼', '這個經驗會讓他們更獨立，也會讓他們更成熟。', 'Cette expérience {les} {rendra} plus autonomes et {leur} {permettra} de gagner en maturité.', [['les', '他們。rendre 後面直接接人'], [F, 'rendre → rendra'], ['leur', '他們。permettre 後面是「à＋人」，所以用 leur'], [F, 'permettre → permettra']]],
  ['結論', '總之，雖然有麻煩的地方，寵物還是帶給孩子很多情感和教育上的好處。', 'En conclusion, {malgré} ses contraintes, un animal apporte {de nombreux} bienfaits affectifs et éducatifs aux enfants.', [['連接詞', '儘管，後面接名詞（bien que 才接句子）'], ['用字', '比 beaucoup de 好一點，跟著名詞變化']]],
  ['雖然…但是…', '雖然它們有很多好處，對環境的影響還是讓人很擔心。', '{Bien qu’}ils {offrent} de nombreux avantages, leur impact environnemental suscite de sérieuses préoccupations.', [['連接詞', '雖然'], [S, 'bien que 後面用虛擬式，這裡剛好跟現在式長得一樣']]],
  ['一方面', '一方面，塑膠讓好幾個行業做事更方便。', '{D’une part}, le plastique facilite les activités dans plusieurs secteurs.', [['連接詞', '一方面。後面要有 D’autre part（另一方面）']]],
  ['應該怎麼做', '面對這些問題，應該減少一次性塑膠，多用可分解的產品。', 'Face à ces enjeux, {il faudrait} réduire l’usage des plastiques à usage unique et favoriser les produits biodégradables.', [[C, '「應該要」，後面直接接原形 réduire、favoriser']]],
  ['以後', '未來，這些做法會幫助我們兼顧經濟發展和環保。', 'À l’avenir, ces mesures {contribueront à} concilier progrès économique et protection de l’environnement.', [[F, 'contribuer → contribueront，後面接 à＋原形']]],
];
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
