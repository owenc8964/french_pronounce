/* Q245 臨時：ai/ 的法文跟 assets/ 本機教材比對連續字串；只讀不寫 */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const N = +(process.argv[2] || 7), only = process.argv[3] || '';
const norm = x => x.replace(/<[^>]+>/g, ' ‖ ').replace(/&[a-z]+;/g, ' ').toLowerCase().replace(/[’']/g, ' ').replace(/[^a-zàâäçéèêëîïôöùûüœæ‖]+/g, ' ').replace(/‖/g, ' ‖ ').split(/\s+/).filter(Boolean);
const idx = new Map();
fs.readdirSync(R + '/ai').filter(f => f.endsWith('.html')).forEach(f => fs.readFileSync(R + '/ai/' + f, 'utf8').split('\n').forEach((l, i) => {
  l.replace(/<span lang="fr">/g, '‖').split(/[‖＝；一-鿿]/).forEach(s => { const w = norm(s).filter(x => x !== '‖'); for (let k = 0; k + N <= w.length; k++) { const g = w.slice(k, k + N).join(' '); if (!idx.has(g)) idx.set(g, f + ':' + (i + 1)); } });
}));
const files = []; (function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = d + '/' + e.name; if (e.isDirectory()) walk(p); else if (/\.(json|js|txt|md|html|bak[^/]*)$/.test(e.name) && fs.statSync(p).size < 4e7) files.push(p); }); })(R + '/assets/tcf');
if (fs.existsSync(R + '/assets/_inbox')) fs.readdirSync(R + '/assets/_inbox').forEach(f => files.push(R + '/assets/_inbox/' + f));
const res = {}; let n = 0;
files.filter(f => !/bak/.test(f)).forEach(f => { n++; const raw = fs.readFileSync(f, 'utf8').replace(/\\n/g, ' ').replace(/\\u([0-9a-f]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16))), w = norm(raw).filter(x => x !== '‖'), hit = new Set();
  for (let k = 0; k + N <= w.length; k++) { const g = w.slice(k, k + N).join(' '); if (idx.has(g)) hit.add(g); } if (hit.size) res[path.relative(R, f)] = hit; });
console.log('索引', idx.size, '比對檔', n);
Object.entries(res).sort((a, b) => b[1].size - a[1].size).forEach(([f, h]) => { const by = {}; h.forEach(g => by[idx.get(g)] = (by[idx.get(g)] || 0) + 1); console.log('\n' + f, h.size, JSON.stringify(by)); if (only && f.includes(only)) [...h].forEach(g => console.log('   ', idx.get(g), g)); });
