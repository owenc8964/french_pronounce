// tools/check_method_dump.js — 印出指定題目的原文／逐字稿（核對考試方法頁真例用）
// 用法：node tools/check_method_dump.js co_10:13 ce_6:8 …
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const tests = {};
for (const f of ['reading.json', 'listening.json'])
  for (const t of JSON.parse(fs.readFileSync(path.join(R, 'assets/tcf/exam', f), 'utf8')).tests) tests[t.id] = t;
if (process.argv[2] === '--ids') { console.log(Object.keys(tests).join(' ')); process.exit(); }
for (const a of process.argv.slice(2)) {
  const [id, q] = a.split(':'); const t = tests[id];
  const it = t && t.questions.find(x => x.q === +q);
  console.log(`\n== ${a}（${t ? t.label : '無此套'}）`);
  if (!it) continue;
  console.log(it.text_fr || it.script_fr || '');
  console.log('選項：', (it.opts || []).join('｜'), '答', it.answer);
}
