// 換課後逐篇讀：印出這堂課口說三整篇（中文＋法文、字數）、小辭典漏掉的字、頁面組出來的跟先看中文是否一致
// 用法：node tools/pocket_build.js && node tools/pocket_class_read.js
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), w = {};
new Function('window', fs.readFileSync(R + '/assets/tcf/pocket/data.js', 'utf8'))(w);
const D = w.POCKET, S3 = D.secs.find(s => s.id === 't3'), S2 = D.secs.find(s => s.id === 't2'), h = fs.readFileSync(R + '/pocket.html', 'utf8');
const cl = x => x.replace(/‹([^›\u0001]*)(\u0001.*?)?›/g, '$1').replace(/[<>⟦⟧]/g, '').replace(/\s+/g, ' ').trim(), wc = x => x.split(/\s+/).filter(q => /[a-zà-ÿœ0-9]/i.test(q)).length;
const P = new Function('sec', 'D', h.slice(h.indexOf('const zhOf ='), h.indexOf('/* 整篇中文（12-22')) + ';return { sideT, tplParas, glossOf }')(() => S3, D);
const small = new Set('le la les l un une des de du d et en à au aux ce cet cette ces que qu qui se s je j tu nous vous on il elle est son sa ses mon ma mes leur leurs plus par pour dans avec sur a y ne n pas'.split(' '));
const T = S3.tasks[0]; let bad = 0;
T.ready.w.forEach(([n, m, v, sd, cb]) => {
  const e = S3.zh.list.find(x => x.n === n), full = e.s.map(q => cl(q[2])).join(' ');
  console.log(`\n## ${n}（${m}${sd ? ' 反方' : ' 正方'}）${wc(full)} 字`); e.s.forEach(q => console.log(`[${q[0]}] ${q[1]}\n   ${cl(q[2])}`));
  const st = { a: {}, m: { o3: m }, w: {}, sd: { [m]: sd }, cb: { [m]: cb } }; Object.entries(v).forEach(([k, x]) => { st.w['o3:' + m + ':' + k] = x; });
  const page = cl(P.tplParas(P.sideT(T, st, m), st, m).join(' ')); if (page !== full) { bad++; console.log('⚠️ 頁面組出來的不一樣：\n' + page); }
  const miss = [...new Set(P.glossOf(full).miss.map(x => x.toLowerCase()).filter(x => !small.has(x)))]; if (miss.length) console.log('小辭典漏：' + miss.join('、'));
});
console.log('\n## 口說二'); S2.ask.list.forEach(s => console.log(`${s.n}：${s.g.reduce((a, g) => a + g[1].length, 0)} 句`));
const dm = new Set(); JSON.stringify([S2.ask, T.ready]).toLowerCase().replace(/[^a-zà-ÿœ]+/g, ' ').split(' ').forEach(x => { if (x.length > 3 && !(D.dict || {})[x]) dm.add(x); });
console.log('點兩下查不到的字：' + [...dm].join('、')); console.log(bad ? `⚠️ ${bad} 篇不一致` : '✓ 頁面和先看中文一致');
