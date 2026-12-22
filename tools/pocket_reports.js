#!/usr/bin/env node
/* 🚩 讀口袋的回報（pocket.html 每一頁的 🚩 → clb7_pocket_reports），用本機的口袋資料對回當時那張卡、那一步。
   node tools/pocket_reports.js        全部｜ node tools/pocket_reports.js 3   最近 3 天
   ⛔ 回報是 Owen 寫的意見；雲端那份只有代號，原句只印在這裡，不要寫進公開檔案 */
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..'), PK = path.join(ROOT, 'assets/tcf/pocket/data.js');
const src = fs.readFileSync(path.join(ROOT, 'sync_supabase.js'), 'utf8'), g = k => src.match(new RegExp('var ' + k + "\\s*=\\s*'([^']+)'"))[1], URL_ = g('URL'), KEY = g('KEY'), ROOM = g('ROOM');
const w = {}; new Function('window', fs.readFileSync(PK, 'utf8'))(w);
const cards = Object.fromEntries(w.POCKET.secs.flatMap(s => s.groups.flatMap(x => x.cards)).map(c => [c.id, c])), T = Object.fromEntries(w.POCKET.secs.flatMap(s => s.tasks || []).map(t => [t.id, t]));
const days = +process.argv[2] || 9999;
(async () => {
  const r = await fetch(`${URL_}/rest/v1/clb7_sync?id=eq.${ROOM}&select=v:payload->>clb7_pocket_reports`, { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } });
  if (!r.ok) throw new Error('讀不到：HTTP ' + r.status);
  const a = JSON.parse(((await r.json())[0] || {}).v || '[]').filter(x => Date.now() - x.ts < days * 864e5).sort((x, y) => x.ts - y.ts);
  console.log(`口袋回報 ${a.length} 則`);
  a.forEach((x, i) => {
    const at = x.at || {}, c = cards[at.id], t = T[at.t], s = t && t.steps.find(q => q.n === at.step);
    console.log(`\n${i + 1}. ${new Date(x.ts).toLocaleString('zh-TW')}（內容版本 ${x.v}）\n   他說：${x.note}\n   在哪：${[at.s, at.p, at.g, at.t, at.m && '問法 ' + at.m, at.step, at.k].filter(Boolean).join('｜')}${at.flip ? '｜看答案後' : ''}${at.blur ? '｜模糊中' : ''}${at.hide ? '｜' + ['', '只留開頭', '只看中文'][at.hide] : ''}`);
    if (at.id) console.log(c ? `   卡片：${c.z}\n         ${c.fr}${c.x ? `\n   例句：${c.x.z}\n         ${c.x.fr}` : ''}` : `   卡片 ${at.id}：現在的資料裡找不到了`);
    if (at.zc) { const [k, i, j] = at.zc.split('|'), Z = (w.POCKET.secs.find(q => q.id === at.s) || {}).zh, o = Z && (k === 'F' ? Z.frame[i] : Z.list && Z.list[i]), q = o && (k === 'F' ? o[1][j] : o.s[j]), zh = q && (k === 'F' ? q[2] : q[1]).replace(/[〔〕]/g, '');   /* 🀄 先看中文：代號對回那一段 */
      console.log(`   哪一段：${k === 'E' ? '題目最後一句' : o ? (k === 'F' ? '框架 ' + o[0] : o.n) + '｜' + (q ? q[0] : j) : at.zc}`); if (q) console.log(`   中文：${zh}${at.r ? `\n   圈的：「${[...zh].slice(...at.r).join('')}」` : ''}\n   法文：${k === 'F' ? q[3] : q[2]}`); }
    if (at.r && !at.zc) console.log(`   圈的位置：這一步中文的第 ${at.r[0] + 1}–${at.r[1]} 字（自己填的題目，雲端沒有存內容）`);
    if (s) console.log(`   那一步：${s['f_' + at.m] || s.f}`);
    if (at.w && Object.keys(at.w).length) console.log('   填的字：' + Object.entries(at.w).map(([k, v]) => `${k}＝${typeof v === 'number' && t.blanks[k] && t.blanks[k].w[v] ? t.blanks[k].w[v][0] : v}`).join('、'));
  });
})().catch(e => { console.error(String(e.message || e)); process.exit(1); });
