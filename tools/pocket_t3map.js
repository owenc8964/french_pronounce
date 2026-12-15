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
  'lc77ab9:0:0': '讀很久的書，可以學到深入的知識，也能培養專業能力。', 'lc77ab9:0:1': '在某些行業，像是醫學、法律或工程，一定要有大學文憑。',
  'lc77ab9:1:0': '工作經驗能培養實際的能力，也更了解就業市場的要求。', 'lc77ab9:1:1': '讀很久的書，可能會晚進職場，也要花不少錢。',
  'lc231e2:0:0': '一邊讀書一邊工作，可能會非常累。', 'lc231e2:0:1': '有工作的學生，通常比較少時間見朋友、運動和過自己的生活。',
  'lc231e2:1:0': '學生打工可以得到第一份工作經驗。', 'lc231e2:1:1': '邊工作邊讀書，年輕人學會承擔責任，也變得更獨立、更自律。',
  'l1bb55b:0:1': '豆類、當季蔬菜和穀物，可能比肉和某些海鮮便宜。', 'l1bb55b:1:0': '吃素如果吃得不均衡，可能會缺某些營養。', 'l1bb55b:1:1': '這讓外食的選擇變得很少。',
};
