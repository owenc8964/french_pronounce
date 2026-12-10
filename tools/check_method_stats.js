// tools/check_method_stats.js — 重算考試方法頁引用的幾個 _focus 統計（只讀）
// ① 題型比例（閱讀／聽力）② see 只有 1 段的比例 ③ 「抓語氣就夠」題次
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'assets/tcf/exam/_focus');
const agg = { ce: { n: 0, one: 0, t: {}, tone: 0, seq: [0, 0] }, co: { n: 0, one: 0, t: {}, tone: 0, seq: [0, 0] } };
let sets = { ce: 0, co: 0 };
for (const f of fs.readdirSync(D).filter(f => /^c[eo]_\w+\.json$/.test(f))) {
  const k = f.slice(0, 2); sets[k]++;
  const j = JSON.parse(fs.readFileSync(path.join(D, f), 'utf8'));
  for (const [q, v] of Object.entries(j)) {
    const a = agg[k]; a.n++;
    a.t[v.t] = (a.t[v.t] || 0) + 1;
    if ((v.see || []).length === 1) a.one++;
    if (/抓語氣就夠/.test(v.k || '')) a.tone++;
  }
}
for (const k of ['ce', 'co']) {
  const a = agg[k];
  console.log(`\n${k === 'ce' ? '閱讀' : '聽力'}：${sets[k]} 套 ${a.n} 題次；see 只有 1 段 ${a.one}（${(100 * a.one / a.n).toFixed(1)}%）；「抓語氣就夠」${a.tone}`);
  console.log(Object.entries(a.t).sort((x, y) => y[1] - x[1]).map(([t, c]) => `${t} ${(100 * c / a.n).toFixed(1)}%`).join('、'));
}
