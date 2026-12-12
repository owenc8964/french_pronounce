/* 口說三「走一圈找論點」資料（2026-12-12）：assets/tcf/lucas/t3core.txt ＋ exam/lucas/t3.js → exam/lucas/t3path.js（都不進 git）
   用法：node tools/lucas_t3path_build.js　格式說明在 t3core.txt 開頭。換進去的字用 ‹ › 包起來（畫面標藍） */
const fs = require('fs');
global.window = {}; require('../assets/tcf/exam/lucas/t3.js');
const T = window.LT3.items, route = [], core = {}, fr = {}, oc = {}, items = [];
const pair = x => { const i = x.indexOf('='); return { z: x.slice(0, i), f: x.slice(i + 1) }; };
const word = x => { const i = x.lastIndexOf(':'); if (i < 0) throw new Error('字少中文：' + x); return { fr: x.slice(0, i), zh: x.slice(i + 1) }; };
const low = s => s.replace(/^(‹?)(\S)/, (m, a, b) => /^‹?Internet/.test(s) ? m : a + b.toLowerCase()), up = s => s.replace(/^(‹?)(\S)/, (m, a, b) => a + b.toUpperCase());
const pl = x => /^(les|des|leurs) /.test(x);
const fill = (q, W) => { const X = W.X, p = X && pl(X.fr);
  return { z: q.z.replace(/\[(\w)\]/g, (m, c) => W[c].zh), fr: q.f.replace(/\{(.*?)\/(.*?)\}/g, p ? '$2' : '$1').replace(/\[(\w)\]/g, (m, c) => '‹' + W[c].fr + '›') }; };
/* 連接詞：正反兩面 D'un côté／De plus → Mais de l'autre côté／Par ailleurs；選一邊 Tout d'abord／Ensuite／Enfin。只算在那一點的第一句前面 */
const CN = { a: ["D'un côté", 'De plus'], b: ["Mais de l'autre côté", 'Par ailleurs'], u: ["Tout d'abord", 'Ensuite', 'Enfin'] }, CZ = { a: ['一方面', '而且'], b: ['但另一方面', '另外'], u: ['首先', '接著', '最後'] };
const pt = (x, side, j) => { const m = /^([+-])(\w)=(.*)$/.exec(x); if (!m || !fr[m[1] + m[2]]) throw new Error('論點格式錯：' + x);
  const k = m[1] + m[2], w = word(m[3]), q = fr[k].map(q => fill(q, { X: w }));
  return { k, c: m[2], q: q.map((q, i) => ({ id: k + i, z: (i ? '' : CZ[side][j] + '，') + q.z, fr: i ? up(q.fr) : CN[side][j] + ', ' + low(q.fr) })), w: [w.fr, w.zh] }; };
fs.readFileSync('assets/tcf/lucas/t3core.txt', 'utf8').split('\n').filter(l => l.trim() && l[0] !== '#').forEach(l => {
  const p = l.split('|');
  if (l[0] === '!') return route.push({ n: p[0].slice(1), k: [...p[1]] });
  if (l[0] === '*') { core[p[0].slice(1)] = p[1]; return; }
  if (/^[+-]\w\|/.test(l)) { fr[p[0]] = p.slice(1).map(pair); if (fr[p[0]].length !== 2) throw new Error('要剛好兩句：' + l); return; }
  if (/^[ou]\d\|/.test(l)) { oc[p[0]] = pair(p.slice(1).join('|')); return; }
  const i = +p[0].slice(1), W = {}, rest = []; if (l[0] !== '@' || !T[i] || items[i]) throw new Error('看不懂：' + l);
  p.slice(1).forEach(x => { if (/^[QYZD]=/.test(x)) W[x[0]] = word(x.slice(2)); else rest.push(x); });
  const u = !!W.D, cut = rest.indexOf('/'), blk = u ? [['', rest, 'u']] : [['一方面', rest.slice(0, cut), 'a'], ['另一方面', rest.slice(cut + 1), 'b']];
  const R = route.flatMap(r => r.k), oq = (re) => Object.keys(oc).filter(k => re.test(k)).map(k => ({ id: k, ...fill(oc[k], W) }));
  const parts = [{ n: '開頭', q: oq(u ? /^u[1-8]/ : /^o[1-8]/) }];
  blk.forEach(([n, xs, s]) => { if (xs.length !== (u ? 3 : 2)) throw new Error('論點數不對：' + l);
    const o = xs.map(x => R.indexOf(x[1])); if (o.some((v, j) => j && v < o[j - 1])) throw new Error('論點沒有照 5 圈順序：' + l);
    parts.push({ n: n || '三個理由', pts: xs.map((x, j) => pt(x, s, j)) }); });
  parts.push({ n: '結尾', q: oq(u ? /^u9/ : /^o9/) });
  const wl = []; parts.forEach(b => (b.pts || []).forEach(x => { if (!wl.some(y => y[0] === x.w[0])) wl.push(x.w); delete x.w; }));
  items[i] = { id: T[i].id, fr: T[i].fr, zh: T[i].zh, les: T[i].les || '', u, w: wl, parts, luc: T[i].sides.map(s => ({ n: s.claim || s.lab, p: s.pts.map(x => [x.fr, x.zh]) })) };
});
T.forEach((t, i) => { if (!items[i]) throw new Error('缺考題：' + i + ' ' + t.zh); });
{ const r = route.flatMap(s => s.k); if (new Set(r).size !== r.length || r.length !== Object.keys(core).length || r.some(k => !core[k] || !fr['+' + k] || !fr['-' + k])) throw new Error('每個範疇要剛好在一圈，而且好壞都要有'); }
const dots = { X: { fr: '…', zh: '……' }, Q: { fr: 'si …', zh: '……是不是……' }, Y: { fr: '…', zh: '……' }, Z: { fr: '…', zh: '……' }, D: { fr: '…', zh: '……' } };
const all = {}; Object.keys(fr).forEach(k => { all[k] = fr[k].map((q, i) => ({ id: k + i, ...fill(q, dots) })); });
const ends = Object.keys(oc).map(k => ({ id: k, ...fill(oc[k], dots) }));
const used = new Set(items.flatMap(t => t.parts.flatMap(b => b.q || b.pts.flatMap(x => x.q))).map(q => q.id));
console.log('沒有考題用到的句子', [...Object.values(all).flat(), ...ends].map(q => q.id).filter(x => !used.has(x)));
fs.writeFileSync('assets/tcf/exam/lucas/t3path.js', '/* tools/lucas_t3path_build.js 產生，⛔ 不要手改、不進 git */\nwindow.LT3PATH=' + JSON.stringify({ route, core, all, ends, items }) + ';\n');
console.log('考題', items.length, '句型', Object.values(all).flat().length, '開頭結尾', ends.length);
