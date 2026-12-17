/* Q246 核對用：直接抽 pocket.html 的填字函式來跑，展開每一步的所有組合。只讀不寫。
   node tools/tmp_q246_tpl_expand.js lines|own|count|edge|data */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const { tasks } = require('./pocket_tpl.js');
const html = fs.readFileSync(path.join(ROOT, 'pocket.html'), 'utf8');
const s0 = html.indexOf('const pickv ='), s1 = html.indexOf('const tfmt =');
const { pickv, tplLine, fillLine } = new Function(html.slice(s0, s1) + '; return { pickv, tplLine, fillLine };')();
const clean = x => x.replace(/‹([^›]*?)\u0001[^›]*›/g, '$1').replace(/[<>]/g, '');
const TOP = { '主題': ['la sieste au travail', 'les réseaux sociaux', 'voyager seul'], A: ['la vie en ville', 'les achats en ligne', 'habiter seul'], B: ['la vie à la campagne', 'les achats en magasin', 'habiter avec ses parents'], '做這件事': ['fait la sieste'], '朋友的名字': ['Victor'] };
const modes = T => (T.modes ? T.modes.map(m => m[0]) : ['f']);
const opts = (T, k) => ((T.blanks[k] || {}).w || []).map(w => w[0]).concat(TOP[k] || []);
const wc = t => t.split(/\s+/).filter(w => /[a-zà-ÿœ0-9]/i.test(w)).length;
function* combos(T, x, m) {
  const as = x.menu ? T.angles.map((a, i) => i) : [-1];
  for (const a of as) {
    const st = { a: { [x.menu || 0]: a }, w: {} }, ks = [...new Set((tplLine(T, x, st, m).match(/‹.*?›/g) || []).map(k => k.slice(1, -1)))];
    const go = function* (i) { if (i === ks.length) { yield { s: clean(fillLine(T, tplLine(T, x, st, m), st, m)), a, w: Object.assign({}, st.w) }; return; }
      for (const o of opts(T, ks[i])) { st.w[T.id + ':' + m + ':' + ks[i]] = o; yield* go(i + 1); } };
    yield* go(0);
  }
}
const cmd = process.argv[2] || 'lines';
if (cmd === 'lines') {
  let all = 0;
  for (const T of tasks) for (const m of modes(T)) { let tot = 0; console.log('\n##', T.id, m);
    for (const x of T.steps) { const r = [...combos(T, x, m)]; tot += r.length;
      const left = r.filter(y => /‹/.test(y.s)).length;
      console.log('--', x.n, r.length, left ? '未填 ' + left : '');
      /* 先機械檢查，再印：每個格子的每個片語至少出現一次 */
      const bad = r.filter(y => /\b(de|que|ne|je|me|te|se) [aeiouéèêàâîôh]|\b(de|à) les? (?!\w+er\b)|  |d’[^aeiouyhéèêàâîô]|qu’[^aeiouyhéèêàâîô]/i.test(y.s));
      bad.slice(0, 5).forEach(y => console.log('   !!', y.s));
      const seen = new Set(); r.forEach(y => { const ks = Object.entries(y.w).map(e => e.join('=')).concat('a' + y.a); if (ks.some(k => !seen.has(k))) { ks.forEach(k => seen.add(k)); console.log('  ', y.s); } });
    } all += tot; console.log('小計', tot); }
  console.log('總計', all);
}
if (cmd === 'count') {
  for (const T of tasks) for (const m of modes(T)) {
    /* 每段最少／最多／平均字數：各步獨立，直接相加；只用第一個主題樣本 */
    const P = T.parts.map(() => [0, 0, 0]);
    const keep = Object.assign({}, TOP); Object.keys(TOP).forEach(k => { TOP[k] = TOP[k].slice(0, 1); });
    for (const x of T.steps) { const n = [...combos(T, x, m)].map(y => wc(y.s)); P[x.p][0] += Math.min(...n); P[x.p][1] += Math.max(...n); P[x.p][2] += n.reduce((a, b) => a + b, 0) / n.length; }
    Object.assign(TOP, keep);
    console.log(T.id, m, P.map(p => p.map(v => Math.round(v)).join('/')).join(' | '), '全篇', [0, 1, 2].map(i => Math.round(P.reduce((a, p) => a + p[i], 0))).join('/'), '目標', T.goal.join('-'));
  }
  const T = tasks.find(t => t.id === 't3');   /* 第一段不到 40 字的比例 */
  for (const m of ['f', 'no', 'two']) for (const topic of [0, 1, 2]) { const k2 = Object.assign({}, TOP); ['主題', 'A', 'B'].forEach(k => { TOP[k] = [TOP[k][topic]]; });
    const [p, q] = T.steps.filter(x => x.p === 0).map(x => [...combos(T, x, m)].map(y => wc(y.s))), v = q.map(n => n + p[0]);
    console.log('第一段', m, k2[m === 'two' ? 'A' : '主題'][topic], '最少', Math.min(...v), '最多', Math.max(...v), '<40 的', v.filter(n => n < 40).length + '/' + v.length); Object.assign(TOP, k2); }
}
if (cmd === 'own') {
  const W = path.join(ROOT, 'assets/tcf/lucas/web'), src = fs.readFileSync(path.join(ROOT, 'tools/pocket_build.js'), 'utf8');
  const nm = new Function('return ' + src.match(/nm = (x => .*);/)[1])();
  const strip = w => nm(w).replace(/^((des|de|une?|l[ea]|les|tous|très|à|on) |[ld]’)+/, '');
  const C = nm(fs.readFileSync(path.join(W, 'core.txt'), 'utf8')), X = nm(fs.readFileSync(path.join(W, 'xlsx_all.txt'), 'utf8'));
  const show = w => { const s = strip(w); return [C, X].map(t => { const i = t.indexOf(s); if (i < 0) return '-'; const b = t[i - 1] || ' ', e = t[i + s.length] || ' '; return /[a-zà-ÿœ]/.test(b) || /[a-zà-ÿœ]/.test(e) ? '字中字:' + t.slice(Math.max(0, i - 12), i + s.length + 12).replace(/\n/g, ' ') : 'Y'; }).join(' , '); };
  for (const T of tasks) { for (const [k, b] of Object.entries(T.blanks)) (b.w || []).forEach(w => console.log(T.id, k, '|', w[0], '|', show(w[0]))); (T.angles || []).forEach(a => [1, 2].forEach(s => a[s].forEach(q => console.log('方向', a[0], s, '|', q[0], '|', show(q[0]))))); }
}
if (cmd === 'edge') {
  const t = (id, m, n, w, a) => { const T = tasks.find(x => x.id === id), st = { a: a || {}, w: {} }; Object.entries(w).forEach(([k, v]) => { st.w[id + ':' + m + ':' + k] = v; }); const x = T.steps.find(y => y.n.startsWith(n)); console.log('-', clean(fillLine(T, tplLine(T, x, st, m), st, m))); };
  t('t2', 'f', '什麼時候', { '多久': 'trois mois', '什麼活動': 'un cours de yoga', '為了什麼': 'me détendre' });
  t('t2', 'f', '什麼時候', { '多久': 'trois mois', '什麼活動': 'un concours de haut niveau', '為了什麼': 'progresser' });
  t('t2', 'f', '什麼時候', { '多久': 'trois mois', '什麼活動': 'le festival', '為了什麼': 'progresser' });
  t('t2', 'f', '本來', { '沒有什麼': 'entraînement', '怕做不到什麼': 'réussir', '多虧什麼': 'les professeurs' });
  t('t1', 'inv', '好處', { '什麼時候到': 'samedi matin', '多出來的時間': 'le soleil' });
  t('t1', 'f', '說明', { '他最近的樣子': 'dormais mal', '什麼事': 'tes études', '他應該做什麼': 'te reposes davantage' });
  t('t3', 'f', '點題', { '主題': 'ces voyages' }); t('t3', 'f', '點題', { '主題': 'le sport et la musique' }); t('t3', 'two', '兩邊', {});
  t('t3', 'f', '壞處', { '人': 'personnes âgées', '怎麼被對待': 'protégés', '該做什麼': 'trouver un équilibre' }); t('t3', 'f', '理由 1', { '主題': 'la sieste' });
  for (const T of tasks) for (const m of modes(T)) { const miss = new Set(); T.steps.forEach(x => (pickv(x, 'f', m).match(/‹.*?›/g) || []).forEach(k => { if (!T.blanks[k.slice(1, -1)]) miss.add(k); })); console.log('沒有輸入格', T.id, m, [...miss].join(' ')); }
}
if (cmd === 'full') {
  const ang = { f: [0, 6], no: [0, 4], two: [1, 3] }, T = tasks.find(t => t.id === 't3');
  for (const m of ['f', 'no', 'two']) { const st = { a: { 1: ang[m][0], 2: ang[m][1] }, w: {} }; Object.keys(T.blanks).forEach(k => { const o = opts(T, k); st.w['t3:' + m + ':' + k] = o[0]; });
    console.log('\n##', m); console.log(T.steps.map(x => clean(fillLine(T, tplLine(T, x, st, m), st, m))).join('\n')); }
}
if (cmd === 'data') {   /* pocket_data.js 跟來源有沒有一致 */
  const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'pocket_data.js'), 'utf8'))(w); const S = w.POCKET.secs.find(s => s.id === 'w');
  tasks.forEach((T, i) => { const D = JSON.parse(JSON.stringify(S.tasks[i])); let mk = []; Object.entries(D.blanks).forEach(([k, b]) => (b.w || []).forEach((x, j) => { if (x[2]) mk.push(x[0]); const o = T.blanks[k].w[j]; if (o.length < x.length) x.length = o.length; })); console.log(T.id, '一致', JSON.stringify(D) === JSON.stringify(T), '✏️', [...new Set(mk)].length, [...new Set(mk)].join(' / ')); });
  S.groups.slice(0, 3).forEach(g => { console.log('\n##', g.name, g.cards.length); g.cards.forEach(c => console.log(c.use, '|', c.z, '|', c.fr)); });
}
