/* Q246：查模板的骨架和範例在 Lucas 資料裡有沒有原句。只讀不寫。 */
const fs = require('fs'), path = require('path'), W = path.join(__dirname, '../assets/tcf/lucas/web');
const n = x => x.toLowerCase().replace(/['’]/g, '’').replace(/[\s  ]+/g, ' ').replace(/ ([,.!])/g, '$1');
const R = { core: fs.readFileSync(path.join(W, 'core.txt'), 'utf8'), xlsx: fs.readFileSync(path.join(W, 'xlsx_all.txt'), 'utf8') }, L = { core: n(R.core), xlsx: n(R.xlsx) };
const pieces = process.argv.slice(2);
if (pieces.length) pieces.forEach(q => Object.keys(L).forEach(k => { let i = -1, c = 0; while ((i = L[k].indexOf(n(q), i + 1)) >= 0 && c++ < 3) console.log(q, '|', k, '|', L[k].slice(Math.max(0, i - 90), i + n(q).length + 110)); if (!c) console.log(q, '|', k, '| 沒有'); }));
else require('./pocket_tpl.js').tasks.forEach(T => T.steps.forEach(x => {
  const hit = s => Object.keys(L).filter(k => L[k].includes(n(s).replace(/[.!]$/, ''))).join('+') || '沒有';
  if (x.ex) console.log(T.id, x.n, '範例', hit(x.ex[0]), '|', x.ex[0].split('. ').map(hit).join(' / '));
  (x.ways || []).forEach(w => console.log(T.id, x.n, '換說法', hit(w[1]), '|', w[1]));
  ['f', 'f_no', 'f_two', 'f_inv', 'f_rec'].forEach(k => x[k] && (x[k].match(/<[^>]*>/g) || []).forEach(p => { const s = p.slice(1, -1); if (s.length > 12) console.log(T.id, x.n, k, hit(s), '|', s); }));
}));
