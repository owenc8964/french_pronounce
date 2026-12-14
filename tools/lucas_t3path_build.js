/* 口說三「想講什麼」資料（2026-12-12）：assets/tcf/lucas/t3core.txt ＋ exam/lucas/t3.js → exam/lucas/t3path.js（都不進 git）
   用法：node tools/lucas_t3path_build.js　格式說明在 t3core.txt 開頭。換進去的字用 ‹ › 包起來（畫面標藍） */
const fs = require('fs');
global.window = {}; require('../assets/tcf/exam/lucas/t3.js');
require('../assets/tcf/exam/lucas/t2s.js');
/* 下堂課＝口說二、三的表上標到最大的那一課（12-14：口說三只標到第 2 課，但下堂課是第 3 課） */
const lesNo = t => +((/(\d+)/.exec(t.les || '') || [0, 0])[1]), les = Math.max(...window.LT3.items.concat(window.LT2S.items).map(lesNo));
let pick = [];
const T = window.LT3.items, route = [], core = {}, fr = {}, oc = {}, items = [];
const pair = x => { const i = x.indexOf('='); return { z: x.slice(0, i), f: x.slice(i + 1) }; };
const word = x => { const i = x.lastIndexOf(':'); if (i < 0) throw new Error('字少中文：' + x); return { fr: x.slice(0, i), zh: x.slice(i + 1) }; };
const up = s => s.replace(/^(‹?)(\S)/, (m, a, b) => a + b.toUpperCase());
const pl = x => /^(les|des|leurs) /.test(x);
const fill = (q, W) => { const X = W.X, p = X && pl(X.fr);
  return { z: q.z.replace(/\[(\w)\]/g, (m, c) => W[c].zh), fr: q.f.replace(/\{(.*?)\/(.*?)\}/g, p ? '$2' : '$1').replace(/\[(\w)\]/g, (m, c) => '‹' + W[c].fr + '›').replace(/que ‹(?=[aeiouyéèê])/gi, "qu'‹") }; };
/* 一個論點＝同一個範疇的兩句（論點＋說明）。連接詞由畫面照他選的順序加，這裡不放 */
const pt = x => { const m = /^([+-])(\w)=(.*)$/.exec(x); if (!m || !fr[m[1] + m[2]]) throw new Error('論點格式錯：' + x);
  const k = m[1] + m[2], w = word(m[3]); return { c: m[2], w, q: fr[k].map((q, i) => { const r = fill(q, { X: w }); return { id: k + i, z: r.z, fr: up(r.fr) }; }) }; };
fs.readFileSync('assets/tcf/lucas/t3core.txt', 'utf8').split('\n').filter(l => l.trim() && l[0] !== '#').forEach(l => {
  const p = l.split('|');
  if (l[0] === '&') { if (+p[0].slice(1) === les) pick = p[1].split(' ').map(i => { if (!T[i]) throw new Error('沒有這題：' + l); return T[i].id; }); return; }
  if (l[0] === '!') return route.push({ n: p[0].slice(1), k: [...p[1]] });
  if (l[0] === '*') { core[p[0].slice(1)] = p[1]; return; }
  if (/^[+-]\w\|/.test(l)) { fr[p[0]] = p.slice(1).map(pair); if (fr[p[0]].length !== 2) throw new Error('要剛好兩句：' + l); return; }
  if (/^[nou]\d\|/.test(l)) { oc[p[0]] = pair(p.slice(1).join('|')); return; }
  const i = +p[0].slice(1), W = {}, rest = []; let luc = []; if (l[0] !== '@' || !T[i] || items[i]) throw new Error('看不懂：' + l);
  p.slice(1).forEach(x => { if (/^[QOYZABD]=/.test(x)) W[x[0]] = word(x.slice(2)); else if (x.startsWith('L=')) luc = x.slice(2).split(' '); else rest.push(x); });
  const u = !!W.D, cut = rest.indexOf('/'), R = route.flatMap(r => r.k), wl = [];
  const sd = u ? [{ n: '選一邊，三個理由', xs: rest }] : [{ n: '一方面：' + W.Y.zh, xs: rest.slice(0, cut) }, { n: '另一方面：' + W.Z.zh, xs: rest.slice(cut + 1) }];
  const sides = sd.map(({ n, xs }, si) => { if (xs.length !== (u ? 3 : 2)) throw new Error('論點數不對：' + l);
    const C = []; xs.map(pt).forEach(p => { C.push({ c: p.c, q: p.q }); if (!wl.some(y => y[0] === p.w.fr)) wl.push([p.w.fr, p.w.zh]); });
    luc.filter(x => x[0] === 'ab'[si]).forEach(x => { const s = T[i].sides[si], p = s && s.pts[+x[1]]; if (!p || !core[x[2]]) throw new Error('Lucas 論點編號錯：' + x + ' ' + l);
      const q = { id: 'L' + i + x.slice(0, 2), z: p.zh, fr: p.fr, luc: 1 }, o = C.find(y => y.c === x[2]); if (o) o.q.push(q); else C.push({ c: x[2], q: [q] }); });
    return { n, b: C.sort((x, y) => R.indexOf(x.c) - R.indexOf(y.c)) }; });
  const oq = re => Object.keys(oc).filter(k => re.test(k) && (oc[k].f.match(/\[(\w)\]/g) || []).every(x => W[x[1]])).map(k => ({ id: k, ...fill(oc[k], W) }));
  items[i] = { id: T[i].id, les: T[i].les, fr: T[i].fr, zh: T[i].zh, u, w: wl, sides, open: oq(u ? /^u[1-8]/ : W.O ? /^n[13]|^o4/ : /^n[23]|^o4/), end: oq(u ? /^u9/ : W.A && W.B ? /^n[789]/ : /^n[67]/).sort((a, b) => (b.id === 'n7') - (a.id === 'n7')), luc: T[i].sides.map(s => ({ n: s.claim || s.lab, p: s.pts.map(x => [x.fr, x.zh]) })) };
});
T.forEach((t, i) => { if (!items[i]) throw new Error('缺考題：' + i + ' ' + t.zh); });
{ const r = route.flatMap(s => s.k); if (new Set(r).size !== r.length || r.length !== Object.keys(core).length || r.some(k => !core[k] || !fr['+' + k] || !fr['-' + k])) throw new Error('每個範疇要剛好在一圈，而且好壞都要有'); }
const dots = { O: { fr: 'de …', zh: '……' }, A: { fr: '…', zh: '……' }, B: { fr: '…', zh: '……' }, X: { fr: '…', zh: '……' }, Q: { fr: 'si …', zh: '……是不是……' }, Y: { fr: '…', zh: '……' }, Z: { fr: '…', zh: '……' }, D: { fr: '…', zh: '……' } };
const all = {}; Object.keys(fr).forEach(k => { all[k] = fr[k].map((q, i) => ({ id: k + i, ...fill(q, dots) })); });
const ends = Object.keys(oc).map(k => ({ id: k, ...fill(oc[k], dots) }));
const used = new Set(items.flatMap(t => [...t.open, ...t.end, ...t.sides.flatMap(s => s.b.flatMap(b => b.q))]).map(q => q.id));
console.log('沒有考題用到的句子', [...Object.values(all).flat(), ...ends].map(q => q.id).filter(x => !used.has(x)));
/* 模板頁：完整一篇、一點怎麼講長、分界線（assets/tcf/lucas/t3full.txt） */
const tpl = { how: [], cut: [] }, nrm = x => x.replace(/ \/ /g, ' ').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
{ let it = null;
  fs.readFileSync('assets/tcf/lucas/t3full.txt', 'utf8').split('\n').filter(l => l.trim() && l[0] !== '#').forEach(l => {
    if (l[0] === '@') { it = +l.slice(1); if (!items[it]) throw new Error('沒有這題：' + l); items[it].full = []; return; }
    const p = l.slice(/^[>%]/.test(l) ? 1 : 0).split('|');
    if (l[0] === '>') { tpl.how.push({ n: p[0], fr: p[1], z: p[2] }); return; }
    if (l[0] === '%') { tpl.cut.push({ n: p[0], t: p[1], fr: p[2], z: p[3], src: p[4] }); return; }
    if (p.length !== 6) throw new Error('完整一篇欄位錯：' + l);
    const fix = p[2][0] === '~', f = p[2].replace('~', ''), o = T[it].sides['ab'.indexOf(p[0][0])].pts[+p[0][1]];
    if (!o || (!fix && nrm(o.fr) !== nrm(f))) throw new Error('不是 Lucas 的原句：' + l + '／' + (o || {}).fr);
    items[it].full.push({ s: 'ab'.indexOf(p[0][0]), n: p[1], fr: f, z: p[3], ex: p[4], exz: p[5] });
  });
  items.forEach(t => { if (t.full && (t.full.length !== 4 || t.full.map(x => x.s).join('') !== '0011')) throw new Error('完整一篇要正反各兩點：' + t.zh); }); }
fs.writeFileSync('assets/tcf/exam/lucas/t3path.js', '/* tools/lucas_t3path_build.js 產生，⛔ 不要手改、不進 git */\nwindow.LT3PATH=' + JSON.stringify({ route, core, all, ends, items, tpl, les, pick }) + ';\n');
console.log('下堂課第', les, '課，口說三標了', items.filter(t => lesNo(t) === les).length, '題，先練', pick.length);
console.log('考題', items.length, '句型', Object.values(all).flat().length, '開頭結尾', ends.length);
