/* Q249 臨時：照 pocket.html 的 isDue／mixPool／order／start 邏輯，在記憶體裡模擬「每天背 N 輪、全部按會了」。不碰 localStorage、不碰雲端 */
const fs = require('fs'), path = require('path'), win = {};
new Function('window', fs.readFileSync(path.join(__dirname, '../pocket_data.js'), 'utf8'))(win);
const P = win.POCKET, IV = [1, 3, 7, 14, 30], NEW = 5, ROUND = 10;
const uniq = cs => { const s = {}; return cs.filter(c => !s[c.id] && (s[c.id] = 1)); };
function sim(S, rounds, days) {
  const K = {}, seen = {}, G = {}; let clock = 0;
  const due = (c, d) => { const r = K[c.id]; return !r || d - r.d >= IV[Math.min(r.n - 1, 4)]; };
  const gs = () => { if (S.id !== 't2') return S.groups; const subs = [...new Set(S.groups.map(g => g.sub))]; const l = g => Math.max(g.last || 0, G[g.id] || 0); return subs.flatMap(u => S.groups.filter(g => g.sub === u).sort((a, b) => l(a) - l(b))); };
  S.groups.forEach(g => g.cards.forEach(c => { if (!c.gid) c.gid = g.id; }));
  const pool = d => { if (!S.flat) return uniq(gs().flatMap(g => g.cards)); const lv = c => c.lv == null ? 2 : c.lv, all = [0, 1, 2].flatMap(n => S.groups.flatMap(g => g.cards.filter(c => lv(c) === n))), du = all.filter(c => due(c, d)); return du.filter(c => K[c.id]).concat(du.filter(c => !K[c.id]).slice(0, NEW)); };
  const total = uniq(S.groups.flatMap(g => g.cards)).length, log = [];
  for (let d = 1; d <= days; d++) {
    for (let r = 0; r < rounds; r++) uniq(pool(d)).filter(c => due(c, d)).slice(0, ROUND).forEach(c => { const k = K[c.id] || (K[c.id] = { n: 0 }); k.n++; k.d = d; if (!seen[c.id]) seen[c.id] = d; G[c.gid] = 2e12 + (++clock); });
    if ([7, 14, 30, 60, 90, 180, 275].includes(d)) log.push(d + '天=' + Object.keys(seen).length);
  }
  const first = {}; S.groups.forEach(g => { const x = g.cards.map(c => seen[c.id]).filter(Boolean); first[g.name] = (x.length ? Math.min(...x) : '沒出過') + '(' + x.length + '/' + g.cards.length + ')'; });
  console.log('\n' + S.name, '每天', rounds, '輪，共', total, '張不重複：', log.join(' '), S.groups.length < 35 ? '\n  各組第一次出現在第幾天：' + Object.entries(first).map(([a, b]) => a + ' ' + b).join('；') : '');
  if (S.flat) { const wc = S.groups.find(g => g.id === 'wc').cards; console.log('  核心 16 句第一次出現：', wc.slice(0, 16).map(c => seen[c.id] || '-').join(','), '其他：', wc.slice(16).map(c => seen[c.id] || '-').join(',')); }
}
P.secs.forEach(S => [1, 2].forEach(r => sim(S, r, 275)));
console.log('寫作 lv 張數', [0, 1, undefined].map(v => P.secs.find(s => s.id === 'w').groups.flatMap(g => g.cards).filter(c => c.lv === v).length));
