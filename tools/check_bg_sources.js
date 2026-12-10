// tools/check_bg_sources.js — 核對 mock_bg.js「口說寫作的習慣」例句標的出處（課本／筆記／Lucas）是否真的找得到（只讀）
// 課本＝assets/.textbook_cache.txt；筆記＝french_notes.html；Lucas＝assets/tcf/exam/lucas/ 底下所有文字檔
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const rd = p => { try { return fs.readFileSync(path.join(R, p), 'utf8'); } catch (e) { return ''; } };
const norm = s => s.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').toLowerCase();
const book = norm(rd('assets/.textbook_cache.txt')), notes = norm(rd('french_notes.html').replace(/<[^>]+>/g, ' '));
let lucas = '';
(function walk(d) {
  let L = []; try { L = fs.readdirSync(path.join(R, d)); } catch (e) { return; }
  for (const f of L) { const p = path.join(d, f); const st = fs.statSync(path.join(R, p)); if (st.isDirectory()) walk(p); else if (/\.(txt|md|json|js|html)$/.test(f) && st.size < 5e6) lucas += norm(rd(p)) + '\n'; }
})('assets/tcf/exam/lucas');
console.log(`課本 ${book.length} 字元、筆記 ${notes.length}、Lucas ${lucas.length}`);
const src = rd('mock_bg.js');
const ex = [...src.matchAll(/\['((?:[^'\\]|\\.)+)',\s*'(課本|筆記|Lucas|)'\]/g)].map(m => [m[1].replace(/\\'/g, "'"), m[2]]);
for (const [fr, lab] of ex) {
  const key = norm(fr.replace(/…/g, '').replace(/,\s*$/, '').trim());
  const parts = key.split(/\s*\.\.\.\s*|…/).filter(Boolean);
  const f = s => parts.every(p => s.includes(p.trim()));
  console.log(`${f(book) ? '課本✓' : '課本✗'} ${f(notes) ? '筆記✓' : '筆記✗'} ${f(lucas) ? 'Lucas✓' : 'Lucas✗'}｜標「${lab || '無'}」｜${fr}`);
}
