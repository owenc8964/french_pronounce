/* Q249 臨時核對腳本：只讀。比對 pocket_writing / pocket_t3map 與 Lucas 文字檔、pocket_data.js、t3.js */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(R, f), 'utf8');
const W = require('./pocket_writing.js'), TM = require('./pocket_t3map.js');
const nm = x => x.replace(/[’‘]/g, "'").replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();
const X = nm(rd('assets/tcf/lucas/web/xlsx_all.txt')), CORE = nm(rd('assets/tcf/lucas/web/core.txt'));
const win = {}; new Function('window', rd('pocket_data.js'))(win); const P = win.POCKET;
const inX = s => X.includes(nm(s)) ? 'OK' : X.includes(nm(s).replace(/[.,]$/, '')) ? 'cut' : X.toLowerCase().includes(nm(s).toLowerCase().replace(/[.,]$/, '')) ? 'case' : 'NO';
const mode = process.argv[2];
if (mode === 'src') {
  W.model.forEach(([u, z, f, g, cut], i) => { const r = inX(f.replace(/[{}]/g, '')); if (r !== 'OK' || cut) console.log('model', i, r, 'cut=' + !!cut, f.replace(/[{}]/g, '').slice(0, 70)); });
  TM.essays.forEach(e => e[2].forEach(r => { const q = inX(r[2]); if (q !== 'OK' || r[3] || r[4]) console.log('essay', e[0], q, 'cut=' + !!r[3], 'tip=' + !!r[4], r[2].slice(0, 70)); }));
  TM.more.forEach(m => { const q = inX(m[2]); if (q !== 'OK') console.log('more', q, m[2]); });
  W.t3words.forEach(w => console.log('word', w[4], 'xlsx', inX(w[2]), 'core', CORE.toLowerCase().includes(nm(w[2]).toLowerCase()), w[2]));
  // { } 數與 gr 數
  W.model.concat(W.notes.map(n => ['', '', n[0], n[1]])).forEach(m => { const n = (m[2].match(/\{.*?\}/g) || []).length; if (n !== m[3].length) console.log('括號數不合', m[2]); });
}
if (mode === 'data') {
  const w = P.secs.find(s => s.id === 'w'), wc = w.groups.find(g => g.id === 'wc');
  console.log('built', P.built, P.secs.map(s => s.name + ':' + s.groups.map(g => g.id + '=' + g.cards.length).join(',')).join('\n'));
  const all = W.model.concat(W.notes.map(n => ['', '', n[0], n[1]]));
  all.forEach(m => { const f = m[2]; const c = wc.cards.find(c => c.fr === f); if (!c) console.log('產出檔沒有', f); else if (m[1] && c.z !== m[1]) console.log('中文不同', f); });
  W.core.forEach((h, i) => { const c = wc.cards[i]; console.log(i + 1, c.fr.replace(/[{}]/g, '').startsWith(h) ? 'ok' : 'XX', c.fr.replace(/[{}]/g, '').slice(0, 60), '|', (c.on || []).join('/')); });
  W.topics.forEach((T, i) => { const t = w.topics[i]; T.s.forEach(([n, d], k) => { const c = wc.cards[n - 1]; if (t.s[k].c !== c.id || t.s[k].d !== d) console.log('topic 對不上', T.n, n); }); });
  P.secs.forEach(s => { const seen = {}; s.groups.forEach(g => { const ids = {}; g.cards.forEach(c => { if (ids[c.id]) console.log('同組重複 id', g.id, c.id); ids[c.id] = 1; if (seen[c.id] && seen[c.id].fr !== c.fr) console.log('同 id 不同法文', c.id, '|', seen[c.id].fr, '|', c.fr); seen[c.id] = c; }); }); });
  // 筆記句
  wc.cards.filter(c => !c.use).forEach(c => console.log('note', c.z, '|', c.fr));
}
if (mode === 't3') {
  const s = P.secs.find(x => x.id === 't3'); s.groups.filter(g => g.id !== 't3c' && !g.id.startsWith('t3e:')).forEach(g => { console.log('##', g.id, g.name, g.cards.length); if (g.id.startsWith('t3l:') || !process.argv[3] || 1) g.cards.forEach(c => console.log(c.id, '|', c.z, '|', c.fr, c.tip ? '| TIP ' + c.tip : '')); });
}
if (mode === 't2') {
  const s = P.secs.find(x => x.id === 't2'); s.groups.forEach(g => { if (process.argv[3] && !g.name.match(process.argv[3])) return; console.log('##', g.id, g.name, '| last', g.last, '|', g.hint); g.cards.forEach(c => console.log(c.id, '|', c.z, '|', c.fr)); });
}
if (mode === 'v') { const s = P.secs.find(x => x.id === 'v'); const want = ['convier','convenir','sacrer','sacré','dérangé','déranger','attache','attacher','passerelle','palais','déléguer','délégué','intervenir','intervenant','trivial','grata','persona non grata','blanc de volaille','dépensé un centime','argent de poche','déclenche','déclencher','compte','compter']; s.groups.forEach(g => g.cards.forEach(c => { if (want.includes(c.id.slice(2)) || !c.z) console.log(c.id, '|', c.fr, '|', c.lem, '|', c.z); })); }
