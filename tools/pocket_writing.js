/* ✍️ 手機背誦頁「寫作」的句子（2026-12-15）
   Owen：「寫作牽涉到太多單字，範圍太大，不然多用範文的句子以及 Lucas 的提詞，目前沒有很熟，需要漸進式」
   來源：Lucas Excel「写作范文」四篇，只挑骨架能重複用的句子，⛔ 不放整篇、⛔ 不放題目原文。法文一字不改，有的只取到句子中間（cut）
   ‹ ›＝這一題的內容（單字先給他，不用背）；‹ ›外面＝要背的骨架。[用途, 中文, 法文, 一句文法, cut] */
module.exports = [
  { id: 't1', name: '第一篇：寫給朋友，勸他做一件事', hint: '說來意 → 以前和現在 → 雖然…應該… → 提議', s: [
    ['說來意', '我寫信給你，是希望你多花點時間運動。', 'Je t’écris parce que je voudrais que tu ‹consacres davantage de temps aux activités sportives›.', 'je voudrais 是條件式（客氣的「想要」）；voudrais que 後面的動詞用虛擬式'],
    ['提議', '我提議我們從下週末就一起運動。', 'Je te propose qu’on fasse ‹du sport ensemble dès le week-end prochain›.', 'propose que 後面用虛擬式：on fasse'],
    ['雖然…，應該…', '雖然你的工作很重要，你還是應該照顧身體。', 'Bien que ‹ton travail› soit ‹important›, il faudrait que tu prennes soin de ‹ta santé›.', '一句有兩種：il faudrait 是條件式；bien que、il faudrait que 後面都用虛擬式（soit、prennes）', 1],
    ['說好處', '我真的覺得這可以讓你平常過得更舒服。', 'Je pense vraiment que cela pourrait améliorer ‹ton bien-être au quotidien›.', 'pourrait 是條件式：「可能可以」'],
    ['以前和現在', '以前你常和朋友運動，但這陣子我發現你工作很多。', 'Avant, tu ‹faisais souvent du sport avec tes amis›, mais depuis quelque temps, j’ai remarqué que tu ‹travaillais beaucoup›.', '以前的習慣用未完成過去式（faisais）；「我發現了」是一件事，用複合過去式', 1],
    ['說以後', '我們慢慢開始，你很快就會看到這個新習慣的好處。', 'On va ‹commencer progressivement›, et tu verras rapidement ‹les bienfaits de cette nouvelle habitude›.', 'on va＋原形、tu verras，兩種未來'],
  ] },
  { id: 't2', name: '第二篇：分享一次經歷', hint: '怎麼開始 → 本來擔心 → 後來好轉 → 最喜歡什麼 → 學到什麼 → 推薦', s: [
    ['怎麼開始', '幾個月前，我決定報名音樂學校，想學鋼琴。', 'Il y a quelques mois, j’ai décidé de ‹m’inscrire dans une école de musique› afin d’‹apprendre le piano›.', 'il y a＋時間＝「多久以前」；afin de＋原形＝為了'],
    ['最喜歡什麼', '我特別喜歡學校的氣氛。', 'J’ai particulièrement apprécié ‹l’ambiance de l’école›.', '比 j’ai aimé 好一點的說法，後面直接接名詞'],
    ['總結', '這次經歷讓我收穫很多。', 'Cette expérience m’a beaucoup apporté.', '整句固定，不用換'],
    ['推薦', '我很推薦這間學校給想學音樂的人。', 'Je recommanderais vivement ‹cette école› à ceux qui souhaitent ‹apprendre la musique›.', 'recommanderais 是條件式；ceux qui＝「…的人」，qui 後面直接接動詞'],
    ['本來擔心', '因為我沒學過音樂，一開始很怕跟不上課程。', 'Comme je n’avais aucune ‹formation musicale›, je craignais au départ de ne pas réussir à ‹suivre le rythme des cours›.', '當時的狀態和感覺用未完成過去式：avais、craignais'],
    ['後來好轉', '還好，因為有一位細心的老師，這個擔心很快就沒了。', 'Heureusement, cette inquiétude a rapidement disparu grâce à ‹un professeur attentif›.', 'grâce à＝多虧了（好的原因）', 1],
    ['學到什麼', '幾個星期下來，我不只學到新的音樂知識，也彈得更好了。', 'Au fil des semaines, j’ai non seulement acquis ‹de nouvelles connaissances musicales›, mais aussi amélioré ‹ma façon de jouer›.', 'non seulement…, mais aussi…＝不只…，也…'],
    ['以後', '我會繼續練鋼琴，也希望以後有機會參加表演。', 'Je vais continuer à ‹pratiquer le piano› et j’espère avoir l’occasion de ‹participer à une représentation› à l’avenir.', 'continuer à＋原形、avoir l’occasion de＋原形'],
  ] },
  { id: 't3a', name: '第三篇：說看法，選一邊', hint: '現象 → 兩邊的人怎麼想 → 我的立場 → 第一點 → 結論', s: [
    ['現象', '現在越來越多孩子養寵物。', 'De nos jours, de plus en plus d’‹enfants ont un animal de compagnie›.', 'de plus en plus de＋名詞，不加 les'],
    ['我的立場', '我認為好處大於壞處。', 'À mon avis, les avantages l’emportent sur les inconvénients.', '整句固定，不用換'],
    ['第一點', '首先，寵物帶給孩子快樂。', 'Tout d’abord, ‹un animal› apporte ‹de la joie› aux ‹enfants›.', 'apporter A à B；à＋les＝aux'],
    ['兩邊的人', '有些人認為牠是珍貴的夥伴，有些人則強調責任和花費。', 'Certains y voient ‹un compagnon précieux›, tandis que d’autres soulignent ‹les responsabilités et les dépenses que cela entraîne›.', 'y＝「在這件事上」；tandis que＝而（另一邊）'],
    ['很重要的是', '讓他們懂得生命需要關心和耐心，這很重要。', 'Il est essentiel qu’ils comprennent qu’‹un être vivant a besoin d’attention et de patience›.', 'il est essentiel que 後面用虛擬式'],
    ['會帶來什麼', '這個經驗會讓他們更獨立，也會讓他們更成熟。', 'Cette expérience les rendra plus ‹autonomes› et leur permettra de ‹gagner en maturité›.', 'rendre 誰 → les；permettre à 誰 → leur'],
    ['結論', '總之，雖然有麻煩的地方，寵物還是帶給孩子很多情感和教育上的好處。', 'En conclusion, malgré ses contraintes, ‹un animal› apporte de nombreux bienfaits ‹affectifs et éducatifs aux enfants›.', 'malgré＋名詞＝儘管'],
  ] },
  { id: 't3b', name: '第四篇：說看法，兩面都講', hint: '雖然…但是… → 要兩面看 → 一方面 → 另一方面 → 應該怎麼做', s: [
    ['要兩面看', '所以應該兩面都看。', 'Il convient donc d’adopter une approche nuancée.', '整句固定，不用換'],
    ['一方面', '一方面，塑膠讓好幾個行業做事更方便。', 'D’une part, ‹le plastique› facilite ‹les activités dans plusieurs secteurs›.', 'D’une part 一定要配後面的 D’autre part'],
    ['另一方面', '另一方面，大量使用會造成嚴重的汙染。', 'D’autre part, son utilisation massive entraîne ‹une pollution importante›.', 'entraîner＝造成，後面直接接名詞'],
    ['雖然…但是…', '雖然它們有很多好處，對環境的影響還是讓人很擔心。', 'Bien qu’ils offrent de nombreux avantages, leur impact ‹environnemental› suscite de sérieuses préoccupations.', 'bien que 後面用虛擬式（offrent 剛好和現在式長得一樣）'],
    ['應該怎麼做', '面對這些問題，應該減少一次性塑膠，多用可分解的產品。', 'Face à ces enjeux, il faudrait réduire ‹l’usage des plastiques à usage unique› et favoriser ‹les produits biodégradables›.', 'il faudrait 是條件式，後面直接接原形'],
    ['以後', '未來，這些做法會幫助我們兼顧經濟發展和環保。', 'À l’avenir, ces mesures contribueront à ‹concilier progrès économique et protection de l’environnement›.', 'contribuer à＋原形；contribueront 是未來式'],
  ] },
];
