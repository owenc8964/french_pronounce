// tools/check_method_refs.js — 核對 mock_method.js 裡每個「真例」按鈕（套號、題號）對到的題目
// 用法：node tools/check_method_refs.js > 輸出.txt
// 只讀不寫：讀 mock_method.js、assets/tcf/exam/reading.json、listening.json、_focus/*.json
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(R, 'mock_method.js'), 'utf8');
const tests = {};
for (const f of ['reading.json', 'listening.json']) {
  const j = JSON.parse(fs.readFileSync(path.join(R, 'assets/tcf/exam', f), 'utf8'));
  for (const t of j.tests) tests[t.id] = t;
}
const focus = id => { try { return JSON.parse(fs.readFileSync(path.join(R, 'assets/tcf/exam/_focus', id + '.json'), 'utf8')); } catch (e) { return null; } };
// 逐行找區塊名稱與 ['ce_6', 1] 形式的引用
let block = '?', line = 0, total = 0, bad = 0;
const lines = src.split('\n');
for (const L of lines) {
  line++;
  const m = L.match(/const (\w+) = \[/); if (m) block = m[1];
  const refs = [...L.matchAll(/\['(c[eo]_\w+)',\s*(\d+)\]/g)];
  if (!refs.length) continue;
  const label = (L.match(/\[\s*'([^']+)'/) || L.match(/h: '([^']+)'/) || [, ''])[1];
  console.log(`\n### ${block} L${line}｜${label.replace(/<[^>]+>/g, '').slice(0, 60)}`);
  for (const [, id, qs] of refs) {
    total++;
    const q = +qs, t = tests[id];
    if (!t) { bad++; console.log(`  ✗ ${id} #${q}：套不存在`); continue; }
    const it = t.questions.find(x => x.q === q);
    if (!it) { bad++; console.log(`  ✗ ${id} #${q}：題不存在（本套 ${t.questions.length} 題）`); continue; }
    const idx = t.questions.indexOf(it);
    const fo = focus(id), fq = fo && fo[String(q)];
    const ai = 'ABCD'.indexOf(it.answer);
    console.log(`  - ${id} #${q}（陣列位置 ${idx}${idx !== q - 1 ? ' ⚠️ jump(q-1) 會跳錯' : ''}）答 ${it.answer}：${(it.opts || [])[ai] || ''}`);
    console.log(`    題幹：${(it.stem || '').slice(0, 120)}`);
    if (it.script_fr) console.log(`    問句：${(it.script_fr.match(/Question\s*:?\s*(.*)$/m) || [, ''])[1].slice(0, 120)}`);
    console.log(`    選項：${(it.opts || []).map((o, i) => 'ABCD'[i] + '.' + o).join('｜').slice(0, 260)}`);
    console.log(`    focus：${fq ? `[${fq.t}] ${fq.k}` : '（無）'}`);
    if (it.key_zh) console.log(`    key_zh：${it.key_zh.replace(/\n/g, ' ').slice(0, 260)}`);
    if (it.ans_note || it.dispute) console.log(`    爭議：${JSON.stringify(it.ans_note || it.dispute)}`);
  }
}
console.log(`\n總計 ${total} 個引用，找不到 ${bad} 個`);
