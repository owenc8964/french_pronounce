/* Q246：全篇字數的分布（各步獨立，直接卷積，等於把所有整篇組合都算過）。只讀不寫。 */
const fs = require('fs'), path = require('path'), { tasks } = require('./pocket_tpl.js');
const html = fs.readFileSync(path.join(__dirname, '../pocket.html'), 'utf8'), a = html.indexOf('const pickv ='), b = html.indexOf('const tfmt =');
const { tplLine, fillLine } = new Function(html.slice(a, b) + '; return { tplLine, fillLine };')();
const TOP = { '主題': ['la sieste au travail'], A: ['la vie en ville'], B: ['la vie à la campagne'], '做這件事': ['fait la sieste'], '朋友的名字': ['Victor'] };
const wc = t => t.replace(/‹([^›]*?)\u0001[^›]*›/g, '$1').replace(/[<>]/g, '').split(/\s+/).filter(w => /[a-zà-ÿœ0-9]/i.test(w)).length;
for (const T of tasks) for (const m of (T.modes || [['f']]).map(x => x[0])) {
  const D = T.parts.map(() => ({ 0: 1 }));
  for (const x of T.steps) { const h = {};
    for (const an of x.menu ? T.angles.map((q, i) => i) : [-1]) { const st = { a: { [x.menu || 0]: an }, w: {} }, ks = [...new Set((tplLine(T, x, st, m).match(/‹.*?›/g) || []).map(k => k.slice(1, -1)))];
      (function go(i) { if (i === ks.length) { const n = wc(fillLine(T, tplLine(T, x, st, m), st, m)); h[n] = (h[n] || 0) + 1; return; } for (const o of TOP[ks[i]] || T.blanks[ks[i]].w.map(w => w[0])) { st.w[T.id + ':' + m + ':' + ks[i]] = o; go(i + 1); } })(0); }
    const d = {}; for (const p in D[x.p]) for (const q in h) d[+p + +q] = (d[+p + +q] || 0) + D[x.p][p] * h[q]; D[x.p] = d; }
  const tot = D.reduce((p, q) => { const d = {}; for (const i in p) for (const j in q) d[+i + +j] = (d[+i + +j] || 0) + p[i] * q[j]; return d; });
  const sum = d => Object.values(d).reduce((x, y) => x + y, 0), pct = (d, f) => (100 * Object.entries(d).filter(([k]) => f(+k)).reduce((x, e) => x + e[1], 0) / sum(d)).toFixed(1) + '%';
  console.log(T.id, m, '整篇組合', sum(tot).toExponential(2), '低於下限', pct(tot, n => n < T.goal[0]), '高於上限', pct(tot, n => n > T.goal[1]), T.id === 't3' ? '第一段<40 ' + pct(D[0], n => n < 40) + '；開頭多 3 字後 ' + pct(D[0], n => n + 3 < 40) + '；再多 5 字 ' + pct(D[0], n => n + 8 < 40) + '；第二段<80 ' + pct(D[1], n => n < 80) : '加署名 1 字後低於下限 ' + pct(tot, n => n + 1 < T.goal[0]));
}
