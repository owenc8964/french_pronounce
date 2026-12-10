/* Q237 稽核用（2026-12-10，排程）：把問句脈絡每一題照 mock_t2path.js 的邏輯組句，跟 Lucas 原句（t2path.js 裡的 luc）並排列出
   只讀不寫資料檔；輸出到 stdout。用法：node tools/q237_t2path_audit.js > 某個暫存檔 */
const fs = require('fs'), vm = require('vm'), path = require('path');
const R = path.join(__dirname, '..');
const M = require(path.join(R, 'mock_t2path.js'));
const W = {}; vm.runInNewContext(fs.readFileSync(path.join(R, 'assets/tcf/exam/lucas/t2path.js'), 'utf8'), { window: W });
const D = W.LT2PATH;
let n = 0, withLuc = 0, same = 0;
D.items.forEach((it, i) => {
  n++;
  const s = M.sentence(it), eq = it.luc && M.norm(it.luc) === M.norm(s);
  if (it.luc) withLuc++; if (eq) same++;
  console.log([i, it.t, it.s, it.op, it.gn || '-', eq ? 'SAME' : it.luc ? 'DIFF' : 'NOLUC', it.zh, s, it.luc || '', it.lucz || '', it.alt ? it.alt.ty + ':' + it.alt.fr : ''].join(' | '));
});
console.log('# total', n, 'withLuc', withLuc, 'same', same);
console.log('# follow', D.follow.length);
D.follow.forEach((f, i) => console.log(['F' + i, f.t, f.mv, f.q, f.a, f.az, f.f, f.fz, f.foc].join(' | ')));
