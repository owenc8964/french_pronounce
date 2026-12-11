#!/usr/bin/env node
/* tools/secretary_status.js — 備考秘書的「狀態總表」（2026-12-11）
 *
 * 給透過 remote-control 連進來的 Claude（Duet）用：一次看完 Owen 最近練了什麼、離考試多久、有什麼待處理。
 * ⛔ 只讀：雲端只發 GET，不寫任何檔、不 push。說明書在 SECRETARY.md。
 *
 * 用法：node tools/secretary_status.js          （預設看最近 14 天）
 *       node tools/secretary_status.js 7        （看最近 7 天）
 *       node tools/secretary_status.js --json   （機器讀的格式）
 */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const DAYS = +(process.argv.find(a => /^\d+$/.test(a)) || 14);
const JSON_OUT = process.argv.includes('--json');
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
    return { updated: j[0].updated_at, keyCount: Object.keys(keys).length, lastActive: lastActive ? day(lastActive) : null,
      activeDays: Object.keys(activeDays).sort(), recentKeys, trackerHours: { total: +(secTot / 3600).toFixed(1), recent: +(secRecent / 3600).toFixed(1) } };
  } catch (e) { return { error: e.message }; }
}

(async () => {
  out.cloud = await cloud();
  if (JSON_OUT) return console.log(JSON.stringify(out, null, 2));
  const L = [];
  L.push(`📅 考試 2027-04-18：還有 ${out.exam.daysLeft} 天（報名 3/2–3/12，還有 ${out.exam.regOpenIn} 天開放）`);
  L.push(`\n☁️ 雲端（各練習頁，最近 ${DAYS} 天）`);
  if (out.cloud.error) L.push('  讀不到：' + out.cloud.error);
  else {
    L.push(`  最近一次動到：${out.cloud.lastActive || '看不出來'}；有動作的日子：${out.cloud.activeDays.join('、') || '無'}`);
    L.push(`  網站內時數：累計 ${out.cloud.trackerHours.total} h，最近 ${out.cloud.trackerHours.recent} h（⚠️ 不含 Anki、Duolingo、模考頁）`);
    L.push(`  最近有寫入的資料：${out.cloud.recentKeys.slice(0, 12).join('、') || '無'}`);
  }
  L.push(`\n🖥 模考頁作答（本機，最近 ${DAYS} 天）`);
  const T = Object.entries(out.localLog.byType);
  if (!T.length) L.push('  沒有紀錄');
  T.sort((a, b) => b[1].n - a[1].n).forEach(([q, b]) => L.push(`  ${q}：${b.n} 筆（對 ${b.ok}、錯 ${b.bad}、跳過 ${b.skip}、會了 ${b.known}）`));
  if (Object.keys(out.localLog.byDay).length) L.push('  有作答的日子：' + Object.keys(out.localLog.byDay).sort().join('、'));
  L.push(`\n🚩 回報：模考共 ${out.reports.mockTotal} 則（最近 ${out.reports.mockRecent}）；單字回報待處理 ${out.reports.vocabPending} 則`);
  L.push(`\n📊 最新排程報告：${out.scheduledReports.join('、') || '無'}（在 reports/）`);
  L.push(`\n🔧 最近 ${DAYS} 天系統改動 ${out.gitRecent.length} 筆：`); out.gitRecent.slice(0, 8).forEach(g => L.push('  ' + g.slice(0, 90)));
  console.log(L.join('\n'));
})();
