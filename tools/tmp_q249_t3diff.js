/* Q249 臨時：口說三 t3l 卡片的法文跟 t3.js（Lucas 原句）不一樣、卡片又沒標的 */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), win = {};
['pocket_data.js', 'assets/tcf/exam/lucas/t3.js', 'assets/tcf/exam/lucas/t3path.js'].forEach(f => new Function('window', fs.readFileSync(path.join(R, f), 'utf8'))(win));
const nm = x => x.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.;]$/, ''), pt = {};
win.LT3.items.forEach(it => it.sides.forEach((s, i) => s.pts.forEach((p, j) => { pt['t3l:' + it.id + ':' + i + ':' + j] = p; })));
let n = 0; const seen = {};
win.POCKET.secs.find(s => s.id === 't3').groups.forEach(g => g.cards.forEach(c => { if (!c.id.startsWith('t3l:') || seen[c.id]) return; seen[c.id] = 1; n++; const p = pt[c.id]; if (nm(p.fr) !== nm(c.fr)) console.log(c.tip ? '有標' : '沒標', c.id, '\n  原', p.fr, '\n  卡', c.fr); }));
console.log('t3l 不重複', n, '沒進手機頁的', Object.keys(pt).filter(k => !seen[k]).length);
const X = nm(fs.readFileSync(path.join(R, 'assets/tcf/lucas/web/xlsx_all.txt'), 'utf8')).toLowerCase();
console.log('ends 在 Excel 找不到的骨架：'); win.POCKET.secs.find(s => s.id === 't3').groups.filter(g => g.id === 't3e' || g.id.startsWith('t3k')).forEach(g => g.cards.forEach(c => { if (!/^t3:/.test(c.id)) return; const ks = c.fr.split(/‹.*?›/).map(x => nm(x).replace(/^[,. ]+|[,. ]+$/g, '')).filter(x => x.length > 5); if (!ks.every(k => X.includes(k.toLowerCase()))) console.log(' ', c.id, c.fr); }));
console.log(Object.keys(win.LT3PATH.ends[0]), JSON.stringify(win.LT3PATH.all['+S'][0]));
