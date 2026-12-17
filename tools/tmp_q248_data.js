// Q248 唯讀：查口袋資料、t2core 行、模考 json 現況。不寫任何檔。
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(R, f), 'utf8');
const mode = process.argv[2];
if (mode === 'core') {
  const L = rd('assets/tcf/lucas/t2core.txt').split('\n');
  [45, 55, 56, 61, 71, 80, 91, 92, 93, 94, 98, 102, 103, 107, 110, 115, 124, 125, 135, 138, 142, 157, 163, 194, 200].forEach(n => console.log(n + ': ' + L[n - 1]));
}
if (mode === 'pocket') {
  const w = {}; new Function('window', rd('pocket_data.js'))(w);
  const ids = process.argv[3].split('~');
  w.POCKET.secs.forEach(s => { console.log('##', s.id, s.groups.map(g => g.id + '(' + g.name + ')' + g.cards.length).join(' | ')); });
  w.POCKET.secs.forEach(s => s.groups.forEach(g => g.cards.forEach(c => {
    if (ids.some(i => c.id === i || (i.endsWith('*') && c.id.startsWith(i.slice(0, -1))))) console.log(`[${c.id}] 組「${g.name}」 z=${c.z} | fr=${c.fr} | lem=${c.lem || ''} | tip=${c.tip || ''}`);
  })));
}
if (mode === 'q') {
  // 參數：listening|reading  套 題 欄(逗號)
  const J = JSON.parse(rd('assets/tcf/exam/' + process.argv[3] + '.json'));
  const T = J.tests || J; const arr = Array.isArray(T) ? T : Object.values(T);
  if (!process.argv[4]) { console.log(Object.keys(J), arr.length, JSON.stringify(arr[0]).slice(0, 1500)); process.exit(); }
  process.argv[4].split(',').forEach(x => {
    const [s, n] = x.split('#'); const t = arr.find(a => a.id === s) || (T[s]); const q = t && t.questions.find(q => (q.q || q.n || q.no || q.num) == n);
    if (!q) return console.log(x, '找不到', t && Object.keys(t.questions[0]));
    console.log('=== ' + x); Object.keys(q).filter(k => (process.argv[5] || '').split(',').includes(k)).forEach(k => console.log(k + ': ' + JSON.stringify(q[k])));
  });
}
if (mode === 'find') {
  const J = JSON.parse(rd('assets/tcf/exam/' + process.argv[3] + '.json')); const T = J.tests || J;
  const re = new RegExp(process.argv[4]);
  (Array.isArray(T) ? T : Object.entries(T).map(([k, v]) => Object.assign({ id: k }, v))).forEach(t => (t.questions || []).forEach(q => Object.entries(q).forEach(([k, v]) => {
    const s = typeof v === 'string' ? v : JSON.stringify(v); const m = s && re.exec(s); if (m) console.log(t.id, q.q || q.n || q.no || q.num, k, s.slice(Math.max(0, m.index - 30), m.index + 60).replace(/\n/g, '⏎'));
  })));
}
