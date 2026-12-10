/* 口說二「問句脈絡」資料產生器（2026-12-10）
   來源：assets/tcf/lucas/t2path_items.txt（Claude 依 Lucas 口语T2 問句整理：種類＋開頭＋要問的東西；不進 git）
        assets/tcf/exam/lucas/t2s.js（Lucas 原句，用 ref 對回去）
   輸出：assets/tcf/exam/lucas/t2path.js（window.LT2PATH，不進 git）
   開頭模板與組句邏輯在公開的 mock_t2path.js（T2PATH_CORE），這裡只打包內容
   用法：node tools/lucas_t2path_build.js  */
const fs = require('fs'), vm = require('vm');
const W = {}; vm.runInNewContext(fs.readFileSync('assets/tcf/exam/lucas/t2s.js', 'utf8'), { window: W });
const S = W.LT2S.items;
const rows = fs.readFileSync('assets/tcf/lucas/t2path_items.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#'));
const items = rows.map((l, i) => {
  const [t, s, zh, op, th, thz, gn, ref, alt] = l.split('|');
  const [a, b, c] = (ref || '').split('.').map(Number), p = ref ? S[a].sides[b].pts[c] : null;
  if (ref && !p) throw new Error('ref 找不到：' + l);
  return { t: +t, s: +s, zh, op, th, thz, gn: gn || '', luc: p ? p.fr : '', lucz: p ? p.zh : '', alt: alt ? { ty: alt.split(':')[0], fr: alt.slice(alt.indexOf(':') + 1) } : null };
});
const topics = {};
items.forEach(it => { if (!topics[it.t]) { const T = S[it.t]; topics[it.t] = { title: T.title, cat: T.cat, who: T.who || '', sides: T.sides.map(d => d.lab) }; } });
fs.writeFileSync('assets/tcf/exam/lucas/t2path.js', '/* 自動產生（tools/lucas_t2path_build.js），不進 git */\nwindow.LT2PATH = ' + JSON.stringify({ topics, items }) + ';\n');
console.log('items', items.length, 'topics', Object.keys(topics).length);
