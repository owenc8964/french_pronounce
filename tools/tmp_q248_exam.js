// Q248 唯讀：逐條對模考資料（listening／reading／dict）查報告說的字還在不在。不寫任何檔。
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', 'assets/tcf/exam');
const J = { l: JSON.parse(fs.readFileSync(R + '/listening.json', 'utf8')), r: JSON.parse(fs.readFileSync(R + '/reading.json', 'utf8')) };
const get = (id, n) => { const t = J[id[1] === 'o' ? 'l' : 'r'].tests.find(t => t.id === id); return t && t.questions.find(q => q.q === n); };
const chk = [
  ['co_42', 27, '電梯'], ['co_42', 33, '因為'], ['co_42', 32, '唱片'], ['co_42', 32, 'dop|disque'], ['co_37', 36, '答案'], ['co_41', 16, '自由時間|沒提'], ['co_42', 35, '爭議|écologiste'],
  ['co_42', 2, '飲料'], ['co_40', 39, '小問題'], ['co_35', 16, '退休|睡過'], ['co_39', 32, 'M[ée]t[eè](c|que)'], ['co_39', 32, '自由派'], ['co_39', 26, '您懂的'], ['co_35', 34, '部長'], ['co_38', 19, '一百五十|postulants'],
  ['co_41', 22, '感興趣'], ['co_41', 28, 'Châtiment'], ['co_35', 28, "l'émission|la mission|le rôle de chacun"], ['co_36', 29, 'au bord|au bar'], ['co_42', 39, '爭議'], ['co_35', 37, 'infraction|extraction|rural|rare'], ['co_35', 38, 'du tri|tripalium'],
  ['co_42', 8, '蒙特利爾'], ['co_42', 23, '她'], ['co_36', 2, '市政府'], ['co_38', 31, '因為我希望'], ['co_36', 23, 'conseille'], ['co_42', 34, 'de ma capitale'], ['co_42', 15, 'séance de fin'], ['co_35', 30, 'il est né'], ['co_12', 22, 'conseils）'],
  ['co_10', 13, '二樓'], ['co_12', 27, 'as-tu te'], ['co_20', 33, 'ne serait-il pas tant'],
  ['ce_32', 6, 'fêter'], ['ce_28', 7, '.'], ['ce_26', 21, '.'],
  ['ce_6', 19, 'chez vous'], ['ce_6', 28, '背景'], ['ce_6', 12, '標題'], ['ce_6', 34, 'ressources'], ['ce_6', 11, '細節'], ['ce_6', 16, 'mode|有機'],
];
for (const [id, n, re] of chk) {
  const q = get(id, n); if (!q) { console.log(id, n, '找不到'); continue; }
  const X = new RegExp(re, 'g'); let out = [];
  if (re === '.') out.push('opts=' + JSON.stringify(q.opts) + ' ans=' + q.answer + ' opts_zh=' + JSON.stringify(q.opts_zh || ''));
  else if (id === 'ce_6') out.push('focus=' + JSON.stringify(q.focus));
  else Object.entries(q).forEach(([k, v]) => { if (/tok|_free|_old/.test(k)) return; const s = typeof v === 'string' ? v : JSON.stringify(v); let m, c = 0; X.lastIndex = 0; while ((m = X.exec(s)) && c++ < 3) out.push(k + '：…' + s.slice(Math.max(0, m.index - 22), m.index + 34).replace(/\n/g, '⏎')); });
  console.log(`[${id}#${n}] /${re}/ → ${out.length}`); out.forEach(o => console.log('   ' + o));
}
for (const k of ['l', 'r']) { const s = JSON.stringify(J[k]); console.log(k, 'Correctanswer', (s.match(/Correct ?answer/g) || []).length, '計程車氣', (s.match(/計程車氣/g) || []).length, '答案：/正確答案', (s.match(/正確答案/g) || []).length); }
J.r.tests.forEach(t => t.questions.forEach(q => { if ((q.opts || []).some(o => /Correct ?answer/.test(o))) console.log('黏字', t.id, q.q); }));
// 選項重複
for (const k of ['l', 'r']) J[k].tests.forEach(t => t.questions.forEach(q => { const o = (q.opts || []).map(x => x.trim().toLowerCase()); if (o.length && new Set(o).size < o.length) console.log('選項重複', t.id, q.q, JSON.stringify(q.opts)); }));
// 聽寫題庫
let n = { mark: [], q: [], end: [], rep: [] };
fs.readdirSync(R + '/dict').filter(f => f.endsWith('.js')).forEach(f => {
  const s = fs.readFileSync(R + '/dict/' + f, 'utf8');
  if (f === 'co_1.js' || f === 'index.js') console.log(f, s.slice(0, 300));
  (s.match(/"(?:[^"\\]|\\.)*"/g) || []).forEach(x => { if (/（[^）]*(片段|疑似|截斷|混在一起|糊掉|出入|對不上)/.test(x)) n.mark.push(f + x.slice(0, 50)); if (/Question\s*\d+/.test(x)) n.q.push(f + x.slice(0, 50)); if (/\s(les|le|la|de|pour|et|à)\."$/.test(x)) n.end.push(f + x.slice(-40)); if (/journal de gore|ce mois-ci ce mois-ci|paresseuse et lui|qu'est-ce que tu as décidé/.test(x)) n.rep.push(f + x.slice(0, 80)); });
});
Object.entries(n).forEach(([k, v]) => console.log('聽寫', k, v.length, v.slice(0, 4)));
for (const f of fs.readdirSync(R + '/_dexzh')) { const s = fs.readFileSync(R + '/_dexzh/' + f, 'utf8'); ['愛炫耀的人', '你決定好了嗎', '血腥日記'].forEach(w => { const i = s.indexOf(w); if (i >= 0) console.log('譯文仍在', f, s.slice(Math.max(0, i - 20), i + 12)); }); }
