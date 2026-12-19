#!/usr/bin/env node
/* tools/secretary_status.js — 備考秘書的「狀態總表」（2026-12-11）
 *
 * 給透過 remote-control 連進來的 Claude（Duet）用：一次看完 Owen 最近練了什麼、離考試多久、有什麼待處理。
 * ⛔ 只讀：雲端只發 GET，不寫任何檔、不 push。說明書在 SECRETARY.md。
 *
 * 用法：node tools/secretary_status.js          （預設看最近 14 天）
 *       node tools/secretary_status.js 7        （看最近 7 天）
 *       node tools/secretary_status.js 7 --local （只看這台電腦的檔案，不連雲端）
 *       node tools/secretary_status.js --json   （機器讀的格式）
 */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const DAYS = +(process.argv.find(a => /^\d+$/.test(a)) || 14);
const JSON_OUT = process.argv.includes('--json'), LOCAL = process.argv.includes('--local');
const now = Date.now(), since = now - DAYS * 86400000;
const EXAM = new Date('2027-04-18T09:00:00+08:00'), REG_OPEN = new Date('2027-03-02T09:00:00+08:00');
const out = { days: DAYS, generated: new Date().toISOString() };
const day = ms => new Date(ms + 8 * 3600000).toISOString().slice(0, 10);   // 台灣日期
const rd = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return null; } };

/* 1. 倒數 */
out.exam = { date: '2027-04-18', daysLeft: Math.ceil((EXAM - now) / 86400000), regOpenIn: Math.ceil((REG_OPEN - now) / 86400000) };

/* 2. 本機作答紀錄（模考頁 /api/lv-log → assets/tcf/exam/vocab/lv_log.jsonl） */
{
  const txt = rd('assets/tcf/exam/vocab/lv_log.jsonl') || '', byQt = {}, byDay = {};
  txt.split('\n').forEach(l => {
    if (!l.trim()) return; let r; try { r = JSON.parse(l); } catch (e) { return; }
    (Array.isArray(r) ? r : r.rows || [r]).forEach(x => {
      if (!x || !x.ts || x.ts < since) return;
      const q = x.qt || '(未標)'; const b = byQt[q] || (byQt[q] = { n: 0, ok: 0, bad: 0, skip: 0, known: 0 });
      b.n++; if (b[x.r] != null) b[x.r]++; byDay[day(x.ts)] = (byDay[day(x.ts)] || 0) + 1;
    });
  });
  out.localLog = { byType: byQt, byDay };
}

/* 2a. 四科追蹤（12-19）：模考成績（mock.html 交卷送的 qt=mock）、查過字的題各難度段對錯、寫作篇數、口說紀錄。規則在 PLAN_TCF_2026-11.md 第六節 */
{
  const M = {}, talk = { t2: 0, t3: 0 }, Q = {}, bands = { reading: {}, listening: {} };
  (rd('assets/tcf/exam/vocab/lv_log.jsonl') || '').split('\n').forEach(l => {
    let x; try { x = JSON.parse(l); } catch (e) { return; }
    if (x.qt === 'mock') { if (x.r === 'skip') delete M[x.ts]; else M[x.ts] = x; return; }
    if (x.ts >= since && x.r !== 'star' && x.r !== 'unstar') { if (/^t2/.test(x.qt)) talk.t2++; else if (/^t3/.test(x.qt) || /^t3/.test(x.k)) talk.t3++; }
  });
  try { JSON.parse(rd('assets/tcf/exam/vocab/log.json') || '[]').forEach(x => { if (x.ts >= since && bands[x.skill] && (x.res === 'ok' || x.res === 'bad')) Q[x.test + '#' + x.q] = x; }); } catch (e) {}
  Object.values(Q).forEach(x => { const b = x.q <= 10 ? '1–10' : x.q <= 20 ? '11–20' : x.q <= 29 ? '21–29' : '30–39', r = bands[x.skill][b] || (bands[x.skill][b] = [0, 0]); r[x.res === 'ok' ? 0 : 1]++; });
  const scores = Object.values(M).sort((a, b) => a.ts - b.ts).map(x => { const [, id, est, sc, mode, lv] = x.k.split('|'); return { d: day(x.ts), id, skill: /^co/.test(id) ? '聽力' : '閱讀', est: +est || null, score: sc, mode: { exam: '模擬考', full: '整套', single: '單題' }[mode] || mode, min: x.ms ? Math.round(x.ms / 60000) : null, lv, reserved: +(id.match(/\d+/) || [0])[0] >= 35 }; });
  let wr = []; try { wr = fs.readdirSync(path.join(ROOT, 'assets/tcf/lucas')).filter(f => /^寫作作業_/.test(f)).map(f => ({ f, t: fs.statSync(path.join(ROOT, 'assets/tcf/lucas', f)).mtimeMs })); } catch (e) {}
  out.four = { scores: scores.slice(-12), recentScores: scores.filter(s => Date.parse(s.d) >= since - 864e5).length, bands, writing: { all: wr.length, recent: wr.filter(w => w.t >= since).map(w => w.f) }, talk };
}

/* 2b. 單字：高頻單字（Lucas 444 字，lv_log 的 new／old）、模考查字（vocab/log.json）、Anki（本機收藏檔，只讀複本） */
{
  const V = { lucas: { cards: 0, words: {}, rate: {} }, lookup: { n: 0, words: {}, ok: 0, bad: 0 }, anki: null };
  (rd('assets/tcf/exam/vocab/lv_log.jsonl') || '').split('\n').forEach(l => {
    let x; try { x = JSON.parse(l); } catch (e) { return; }
    if (!x || !x.ts || x.ts < since || !/^(new|old)$/.test(x.qt)) return;
    V.lucas.cards++; V.lucas.words[x.k] = 1; V.lucas.rate[x.r] = (V.lucas.rate[x.r] || 0) + 1;
  });
  try { JSON.parse(rd('assets/tcf/exam/vocab/log.json') || '[]').forEach(x => { if (x.ts < since) return; V.lookup.n++; V.lookup.words[x.lemma || x.w] = 1; if (x.res === 'ok') V.lookup.ok++; else if (x.res === 'bad') V.lookup.bad++; }); } catch (e) {}
  try {
    const os = require('os'), COL = path.join(os.homedir(), 'Library/Application Support/Anki2/使用者 1/collection.anki2');
    if (fs.existsSync(COL)) {
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sec-anki-'));
      fs.copyFileSync(COL, path.join(tmp, 'c.anki2'));
      ['-wal', '-shm'].forEach(e => { if (fs.existsSync(COL + e)) fs.copyFileSync(COL + e, path.join(tmp, 'c.anki2' + e)); });
      const q = cp.execFileSync('sqlite3', [path.join(tmp, 'c.anki2'), `select count(*), count(distinct cid), coalesce(sum(time),0), max(id) from revlog where id >= ${since};`], { encoding: 'utf8' }).trim().split('|');
      const last = cp.execFileSync('sqlite3', [path.join(tmp, 'c.anki2'), 'select max(id) from revlog;'], { encoding: 'utf8' }).trim();
      fs.rmSync(tmp, { recursive: true, force: true });
      V.anki = { reviews: +q[0], cards: +q[1], minutes: Math.round(+q[2] / 60000), lastReview: last ? day(+last) : null };
    }
  } catch (e) { V.anki = { error: e.message.split('\n')[0] }; }
  out.vocab = { lucas: { cards: V.lucas.cards, words: Object.keys(V.lucas.words).length, rate: V.lucas.rate },
    lookup: { n: V.lookup.n, words: Object.keys(V.lookup.words).length, ok: V.lookup.ok, bad: V.lookup.bad }, anki: V.anki };
}

/* 2c. 家教筆記（french_notes.html 最後三課）＋最近改動日期 */
{
  const h = rd('french_notes.html') || '', L = [];
  const re = /<summary><span class="summary-num">(第\d+課)<\/span><span class="summary-title">([^<]*)<\/span>/g; let m;
  while ((m = re.exec(h))) L.push(m[1] + ' ' + m[2].replace(/[【】]/g, '').slice(0, 70));
  let last = ''; try { last = cp.execFileSync('git', ['log', '-1', '--format=%ad', '--date=short', '--', 'french_notes.html'], { cwd: ROOT, encoding: 'utf8' }).trim(); } catch (e) {}
  out.notes = { latest: L.slice(-3), lastUpdate: last };
}

/* 2d. Lucas：上課逐字稿、Lucas 給的資料、口說二三頁面資料的更新時間（內容在 assets/tcf/，只在本機） */
{
  const ls = dir => { try { return fs.readdirSync(path.join(ROOT, dir)).filter(f => !f.startsWith('.')).map(f => { const st = fs.statSync(path.join(ROOT, dir, f)); return { f: dir + '/' + f, t: st.mtimeMs, dir: st.isDirectory() }; }); } catch (e) { return []; } };
  const files = ls('assets/tcf/lucas').concat(ls('assets/tcf/exam/lucas')).filter(x => !x.dir).sort((a, b) => b.t - a.t);
  const tr = ls('assets/_inbox').filter(x => /lucas/i.test(x.f)).sort((a, b) => b.t - a.t);
  out.lucas = { latestTranscript: tr[0] ? tr[0].f : null, recent: files.filter(x => x.t >= since).map(x => `${x.f}（${day(x.t)}）`), all: files.length };
}

/* 3. 模考回報（🚩，assets/tcf/exam/reports.json）、單字回報（vocab/lv_reports.json） */
{
  let rep = []; try { rep = JSON.parse(rd('assets/tcf/exam/reports.json') || '[]'); } catch (e) {}
  const recent = rep.filter(r => { const t = Date.parse(r.at || r.t || 0); return t && t >= since; });
  let lv = []; try { lv = JSON.parse(rd('assets/tcf/exam/vocab/lv_reports.json') || '[]'); } catch (e) {}
  out.reports = { mockTotal: rep.length, mockRecent: recent.length, vocabPending: Array.isArray(lv) ? lv.length : Object.keys(lv).length };
}

/* 4. 排程報告（reports/*.md）：最新幾份的檔名 */
try { out.scheduledReports = fs.readdirSync(path.join(ROOT, 'reports')).filter(f => /^\d{4}-\d\d-\d\d/.test(f)).sort().slice(-4); } catch (e) { out.scheduledReports = []; }

/* 5. 最近改了系統什麼（git） */
try { out.gitRecent = cp.execFileSync('git', ['log', `--since=${DAYS}.days`, '--pretty=%ad %s', '--date=short'], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').filter(Boolean).slice(0, 15); } catch (e) { out.gitRecent = []; }

/* 6. 雲端（各練習頁同步的 clb7_*）：只讀 */
async function cloud() {
  const src = rd('sync_supabase.js') || '';
  const URL = (src.match(/var URL\s*=\s*'([^']+)'/) || [])[1], KEY = (src.match(/var KEY\s*=\s*'([^']+)'/) || [])[1], ROOM = (src.match(/var ROOM\s*=\s*'([^']+)'/) || [])[1];
  if (!URL || !KEY || !ROOM) return { error: '讀不到 sync_supabase.js 的設定' };
  if (/TEST/.test(ROOM)) return { error: 'ROOM 現在是測試值（' + ROOM + '），有人在測試中，先別讀' };
  try {
    const r = await fetch(`${URL}/rest/v1/clb7_sync?id=eq.${ROOM}&select=payload,updated_at`, { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } });
    if (!r.ok) return { error: 'HTTP ' + r.status };
    const j = await r.json(); if (!j.length) return { error: '雲端沒有資料' };
    const P = j[0].payload || {}, keys = {};
    let lastActive = 0; const activeDays = {};
    /* 在每個值裡找時間戳（ts／t／last／date／at…），估「最近一次動到」和「有練的日子」 */
    const scan = (v, k, depth) => {
      if (depth > 4 || v == null) return;
      if (typeof v === 'number' && v > 1.6e12 && v < now + 864e5) { lastActive = Math.max(lastActive, v); keys[k].last = Math.max(keys[k].last || 0, v); if (v >= since) activeDays[day(v)] = 1; return; }
      if (typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v)) { const t = Date.parse(v); if (t && t < now + 864e5) { keys[k].last = Math.max(keys[k].last || 0, t); if (t >= since) activeDays[day(t)] = 1; } return; }
      if (typeof v === 'object') Object.values(v).slice(-400).forEach(x => scan(x, k, depth + 1));
    };
    Object.keys(P).forEach(k => {
      let v = P[k]; if (typeof v === 'string') { try { v = JSON.parse(v); } catch (e) {} }
      keys[k] = { size: Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : 1 };
      scan(v, k, 0);
    });
    /* 網站內時數：clb7_tracker（陣列，每筆有秒數或毫秒數＋日期，欄位名自動判斷） */
    let tr = P.clb7_tracker; if (typeof tr === 'string') { try { tr = JSON.parse(tr); } catch (e) { tr = null; } }
    let secTot = 0, secRecent = 0;
    if (Array.isArray(tr)) tr.forEach(x => {
      const s = x.sec || x.seconds || (x.ms ? x.ms / 1000 : 0) || (x.min ? x.min * 60 : 0) || (x.dur ? x.dur / 1000 : 0);
      const t = x.ts || x.t || Date.parse(x.date || x.d || '') || 0;
      secTot += s || 0; if (t >= since) secRecent += s || 0;
    });
    const recentKeys = Object.entries(keys).filter(([, v]) => v.last >= since).sort((a, b) => b[1].last - a[1].last).map(([k, v]) => `${k}（${day(v.last)}）`);
    /* 口袋背誦（12-20 Owen：「要，讀口袋紀錄」）：只看張數、整篇順不順、跟著講的時間；⛔ 不印法文內容。日期存的是「第幾天」 */
    let pk = P.clb7_pocket_known; if (typeof pk === 'string') { try { pk = JSON.parse(pk); } catch (e) { pk = null; } }
    const d0 = Math.floor((since + 8 * 3600000) / 86400000), dn = n => new Date(n * 86400000).toISOString().slice(5, 10), pocket = { days: {}, runs: [], paces: [], shaky: 0 };
    const SN = { v: '單字', t2: '口說二', t3: '口說三', w: '寫作' }, RN = { t1: '寫作第一題', t2: '寫作第二題', t3: '寫作第三題', 'o3:f': '口說三兩邊都講', 'o3:c': '口說三說法題', 'o3:v': '口說三選一邊', 'o3:o': '口說三開放題', 'o3:p': '口說三現象題' };
    Object.entries(pk || {}).forEach(([k, v]) => {
      const h = ((v || {}).h || []).filter(x => x[0] > d0);
      if (k.startsWith('day:')) h.forEach(x => { const n = SN[k.slice(4)] || k.slice(4), r = pocket.days[n] || (pocket.days[n] = { fresh: 0, again: 0, on: [] }); r.fresh += x[1]; r.again += x[2]; r.on.push(dn(x[0])); });
      else if (k.startsWith('run:')) h.forEach(x => pocket.runs.push(`${dn(x[0])} ${RN[k.slice(4)] || k.slice(4)} ${x[1] ? '順' : '有卡住'}`));
      else if (k.startsWith('pace:')) h.forEach(x => pocket.paces.push(`${dn(x[0])} ${k.slice(5)} ${Math.floor(x[1] / 60)}:${String(x[1] % 60).padStart(2, '0')}（${['看全文', '只留論點', '只看中文'][x[2]]}）`));
      else if (v && v.act === 'a') pocket.shaky++;
    });
    return { pocket: pk ? pocket : null, updated: j[0].updated_at, keyCount: Object.keys(keys).length, lastActive: lastActive ? day(lastActive) : null,
      activeDays: Object.keys(activeDays).sort(), recentKeys, trackerHours: { total: +(secTot / 3600).toFixed(1), recent: +(secRecent / 3600).toFixed(1) } };
  } catch (e) { return { error: e.message }; }
}

(async () => {
  out.cloud = LOCAL ? { error: '這次只看本機（--local）' } : await cloud();
  if (JSON_OUT) return console.log(JSON.stringify(out, null, 2));
  const L = [], F = out.four, bt = o => ['1–10', '11–20', '21–29', '30–39'].filter(b => o[b]).map(b => `${b} 題 對 ${o[b][0]} 錯 ${o[b][1]}`).join('、') || '沒有紀錄';
  L.push(`📅 考試 2027-04-18：還有 ${out.exam.daysLeft} 天（報名 3/2–3/12，還有 ${out.exam.regOpenIn} 天開放）`);
  L.push(`\n☁️ 雲端（各練習頁，最近 ${DAYS} 天）`);
  if (out.cloud.error) L.push('  讀不到：' + out.cloud.error);
  else {
    L.push(`  最近一次動到：${out.cloud.lastActive || '看不出來'}；有動作的日子：${out.cloud.activeDays.join('、') || '無'}`);
    L.push(`  網站內時數：累計 ${out.cloud.trackerHours.total} h，最近 ${out.cloud.trackerHours.recent} h（⚠️ 不含 Anki、Duolingo、模考頁）`);
    L.push(`  最近有寫入的資料：${out.cloud.recentKeys.slice(0, 12).join('、') || '無'}`);
  }
  L.push(`\n📈 四科（最近 ${DAYS} 天；規則看 PLAN_TCF_2026-11.md 第六節）`);
  L.push('  🎧 聽力，有查字的題：' + bt(F.bands.listening)); L.push('  📖 閱讀，有查字的題：' + bt(F.bands.reading)); L.push('     ⚠️ 只有查過字的題才有紀錄，比實際偏低，不能當分數');
  L.push('  📝 模考成績（聽力門檻 458、閱讀 453，估算）：' + (F.scores.length ? '' : '還沒有紀錄')); F.scores.forEach(s => L.push(`     ${s.d} ${s.skill} ${s.id} ${s.mode} ${s.score}，估 ${s.est || '—'}${s.min ? `，${s.min} 分鐘` : ''}${s.lv ? `（${s.lv}）` : ''}${s.reserved ? '　⚠️ 第 35–44 套要留到考前' : ''}`));
  L.push(`  ✍️ 寫作：存檔 ${F.writing.all} 份，最近動過 ${F.writing.recent.length} 份`); L.push(`  🗣 口說：模考頁 口說二 ${F.talk.t2} 筆、口說三 ${F.talk.t3} 筆（ChatGPT、上課的看不到，要問他）`);
  const pk = out.cloud.pocket;
  if (!pk) L.push('  🎒 口袋：這次沒讀到');
  else {
    L.push('  🎒 口袋背誦：' + (Object.entries(pk.days).map(([n, r]) => `${n} 新的 ${r.fresh} 張、複習 ${r.again} 張（${r.on.join('、')}）`).join('；') || '這段時間沒有紀錄') + `；目前標「還不熟」${pk.shaky} 張`);
    if (pk.runs.length) L.push('     整篇講一遍：' + pk.runs.join('；'));
    L.push('     跟著講：' + (pk.paces.join('；') || '還沒有紀錄'));
  }
  L.push(`\n🖥 模考頁作答（本機，最近 ${DAYS} 天）`);
  const T = Object.entries(out.localLog.byType);
  if (!T.length) L.push('  沒有紀錄');
  T.sort((a, b) => b[1].n - a[1].n).forEach(([q, b]) => L.push(`  ${q}：${b.n} 筆（對 ${b.ok}、錯 ${b.bad}、跳過 ${b.skip}、會了 ${b.known}）`));
  if (Object.keys(out.localLog.byDay).length) L.push('  有作答的日子：' + Object.keys(out.localLog.byDay).sort().join('、'));
  const V = out.vocab;
  L.push(`\n🔤 單字（最近 ${DAYS} 天）`);
  L.push(`  高頻單字（Lucas 444 字）：翻了 ${V.lucas.cards} 張、${V.lucas.words} 個字；自評 ${Object.entries(V.lucas.rate).map(([k, v]) => (({ r0: '不熟', r1: '還行', r2: '熟了' })[k] || k) + ' ' + v).join('、') || '—'}`);
  L.push(`  模考查字：${V.lookup.n} 次、${V.lookup.words} 個字（認得 ${V.lookup.ok}、不認得 ${V.lookup.bad}）`);
  L.push('  Anki：' + (!V.anki ? '找不到收藏檔' : V.anki.error ? '讀不到（' + V.anki.error + '）' : `複習 ${V.anki.reviews} 次、${V.anki.cards} 張卡、約 ${V.anki.minutes} 分鐘；最後一次 ${V.anki.lastReview || '—'}`));
  L.push(`\n📓 家教筆記（最後更新 ${out.notes.lastUpdate || '—'}）`); out.notes.latest.forEach(n => L.push('  ' + n));
  L.push(`\n👨‍🏫 Lucas：最新逐字稿 ${out.lucas.latestTranscript || '—'}；最近 ${DAYS} 天更新的資料 ${out.lucas.recent.length} 份`); out.lucas.recent.slice(0, 6).forEach(f => L.push('  ' + f));
  L.push(`\n🚩 回報：模考共 ${out.reports.mockTotal} 則（最近 ${out.reports.mockRecent}）；單字回報待處理 ${out.reports.vocabPending} 則`);
  L.push(`\n📊 最新排程報告：${out.scheduledReports.join('、') || '無'}（在 reports/）`);
  L.push(`\n🔧 最近 ${DAYS} 天系統改動 ${out.gitRecent.length} 筆：`); out.gitRecent.slice(0, 8).forEach(g => L.push('  ' + g.slice(0, 90)));
  console.log(L.join('\n'));
})();
