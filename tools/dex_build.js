#!/usr/bin/env node
/* 字的圖鑑：字 → 88 套考題裡的真句子（聽力附「只播這一句」的秒數）
   2026-12-04 Owen：「先做字的圖鑑」「但你聽力可以精準到只播那句嗎」
   輸入：assets/tcf/exam/{reading,listening}.json、_asr/*.json（語音辨識的逐字時間）、cues.js＋cues_manual.json（每題起點）
   輸出：assets/tcf/exam/dex/<字首>.js → TCF_DEX_LOAD(字首, { S:[[test,q,'r'|'l',句子,t0,t1,中文?]], K:{ 'lemma|POS': [[句號,起,迄,字的秒數],…] } })
   句子：以 . ? ! 切；沒標點的長段（語音稿常見）取目標字前後各 ~12 個字，前後加 …
   秒數：在該題的時間範圍裡找語音辨識的字，跟句子逐字比對；對不上（<60%）就不給秒數，前端只顯示文字
   用法：node tools/dex_build.js [--check]   （--check 印抽樣比對，給人看準不準） */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'assets', 'tcf', 'exam');
const CHECK = process.argv.includes('--check');
const POS = new Set(['NOUN', 'VERB', 'ADJ', 'ADV', 'AUX', 'ADP', 'SCONJ', 'CCONJ', 'PRON', 'DET']);   // 介系詞也收（vers、hors 他有標）
const MAXC = 220, WIN = 12;

const R = JSON.parse(fs.readFileSync(path.join(ROOT, 'reading.json'), 'utf8'));
const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'listening.json'), 'utf8'));
const CUES = (() => { const s = fs.readFileSync(path.join(ROOT, 'cues.js'), 'utf8'); return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); })();
let MAN = {}; try { MAN = JSON.parse(fs.readFileSync(path.join(ROOT, 'cues_manual.json'), 'utf8')); } catch (e) {}

const norm = w => w.toLowerCase().normalize('NFC').replace(/[’`]/g, "'").replace(/[^a-zàâäçéèêëîïôöùûüÿœæ0-9']/g, '');
const words = s => s.replace(/[’`]/g, "'").split(/[\s'\-–—]+/).map(norm).map(w => w.replace(/'/g, '')).filter(Boolean);

/* 句子邊界：回傳 [起,迄]（含目標字），太長就截窗 */
function span(text, a, b) {
  let s = a, e = b;
  while (s > 0 && !/[.?!…]/.test(text[s - 1])) s--;
  while (e < text.length && !/[.?!…]/.test(text[e])) e++;
  if (e < text.length) e++;
  // 選項行「A. xxx」：A. 不算句號
  while (s > 0 && /(^|\s|\n)[A-D]\.$/.test(text.slice(Math.max(0, s - 3), s))) { s -= 2; while (s > 0 && !/[.?!…]/.test(text[s - 1])) s--; }
  let pre = '', post = '';
  if (e - s > MAXC) {
    const before = text.slice(s, a).split(/\s+/), after = text.slice(b, e).split(/\s+/);
    if (before.length > WIN) { s = a - before.slice(-WIN).join(' ').length; pre = '…'; }
    if (after.length > WIN) { e = b + after.slice(0, WIN).join(' ').length; post = '…'; }
  }
  while (s < a && /\s/.test(text[s])) s++;
  while (e > b && /\s/.test(text[e - 1])) e--;
  return { s, e, pre, post };
}

/* 語音辨識：每套攤平成 [{w,n,t0,t1}] */
const ASR = {};
function asr(id, audio) {
  if (ASR[id]) return ASR[id];
  const f = path.join(ROOT, '_asr', path.basename(audio).replace(/\.mp3$/, '.json'));
  const out = [];
  try {
    const j = JSON.parse(fs.readFileSync(f, 'utf8'));
    for (const sg of j.segments || []) for (const w of sg.words || []) {
      for (const p of words(w.word)) out.push({ n: p, t0: w.start, t1: w.end });
    }
  } catch (e) {}
  return (ASR[id] = out);
}
function cueList(id) {
  const base = CUES[id] || [], m = MAN[id] || {};
  return Array.from({ length: 40 }, (_, i) => m[i + 1] ? m[i + 1].t : (typeof base[i] === 'number' ? base[i] : null));
}
/* 在 [from,to] 秒裡找最像這段字的位置 → [t0,t1,比對率] */
function locate(A, from, to, sw, ti) {
  const lo = A.findIndex(x => x.t0 >= from - 1), hiRaw = A.findIndex(x => x.t0 > to + 1);
  if (lo < 0) return null; const hi = hiRaw < 0 ? A.length : hiRaw;
  let best = null;
  for (let i = lo; i < hi; i++) {
    if (A[i].n !== sw[ti]) continue;
    // 以目標字為錨，往前往後貪婪對齊（允許辨識多/少一兩個字）
    let hit = 1, j = i, k = ti, first = i, last = i;
    while (k > 0 && j > lo) { k--; let f = -1; for (let d = 1; d <= 3 && j - d >= lo; d++) if (A[j - d].n === sw[k]) { f = j - d; break; } if (f >= 0) { hit++; j = f; first = f; } }
    j = i; k = ti;
    while (k < sw.length - 1 && j < hi - 1) { k++; let f = -1; for (let d = 1; d <= 3 && j + d < hi; d++) if (A[j + d].n === sw[k]) { f = j + d; break; } if (f >= 0) { hit++; j = f; last = f; } }
    const r = hit / sw.length;
    if (!best || r > best.r) best = { r, first, last, anchor: A[i].t0 };
  }
  if (!best) return null;
  return [Math.max(0, A[best.first].t0 - 0.25), A[best.last].t1 + 0.35, best.r, best.anchor];
}

/* 片語 key：小寫、’→'、空白收成一格（跟 mock.html 的 PH_KEY 一樣） */
const phn = f => String(f).toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ').trim();
const phk = f => phn(f) + '|PHR';
const PHM = require(path.join(__dirname, '..', 'tcf_phrases.js'));
const LISTK = new Set(PHM.LIST.map(e => phn(e.fr)));
/* 他自己框的片語（ph:'mine'，不在片語表裡）→ 用字面找；只收標過要背的 */
const MINE = (() => { const last = {};
  try { for (const r of JSON.parse(fs.readFileSync(path.join(ROOT, 'vocab', 'log.json'), 'utf8'))) if (r.pos === 'PHR' && 'star' in r) last[phn(r.lemma)] = !!r.star; } catch (e) {}
  return Object.keys(last).filter(k => last[k] && !LISTK.has(k) && k.length >= 4); })();
const S = [], SI = {}, K = {}, TK = {};   // TK：每套考題有哪些字（選單上「這套有你標過的字」用，不受每字 40 句上限影響）
let nA = 0, nAok = 0; const samples = [];
for (const [skill, src, fld] of [['reading', R, 'text_fr'], ['listening', L, 'script_fr']]) {
  for (const t of src.tests) {
    const cl = skill === 'listening' ? cueList(t.id) : null;
    for (const q of t.questions) {
      const text = q[fld] || ''; if (!text || !q.tok) continue;
      const seen = new Set();
      const add = (key, a, b) => {
        const surf = text.slice(a, b);
          const sp = span(text, a, b);
          const sk = t.id + '#' + q.q + '#' + sp.s + '#' + sp.e;
          if (seen.has(key + sk)) return; seen.add(key + sk);
          let sid = SI[sk];
          if (sid === undefined) {
            const fr = sp.pre + text.slice(sp.s, sp.e).replace(/\s*\n\s*/g, ' ') + sp.post;
            let t0 = null, t1 = null;
            if (skill === 'listening') {
              nA++;
              const from = cl[q.q - 1], to = cl.slice(q.q).find(x => typeof x === 'number' && x > from);
              const sw = words(text.slice(sp.s, sp.e)), tw = words(surf)[0];
              const ti = Math.max(0, words(text.slice(sp.s, a)).length);
              if (typeof from === 'number' && sw.length && sw[ti] === tw) {
                const hit = locate(asr(t.id, t.audio), from, to || from + 120, sw, ti);
                if (hit && hit[2] >= 0.6) { t0 = +hit[0].toFixed(2); t1 = +hit[1].toFixed(2); nAok++; if (CHECK && samples.length < 400) samples.push({ id: t.id, q: q.q, fr, t0, t1, r: hit[2] }); }
              }
            }
            sid = SI[sk] = S.length; S.push([t.id, q.q, skill === 'reading' ? 'r' : 'l', fr, t0, t1]);
          }
          const off = sp.pre.length + (a - sp.s);
          // 句子把換行換成空白，長度不變，所以位移照算
          let tw = null;
          if (S[sid][4] !== null) {   // 這個字在錄音裡的秒數（聽到就按用）
            const A = ASR[t.id] || [], tn = words(surf)[0];
            const c = A.filter(x => x.n === tn && x.t0 >= S[sid][4] - 0.1 && x.t1 <= S[sid][5] + 0.1);
            if (c.length === 1) tw = +c[0].t0.toFixed(2);
            else if (c.length > 1) {   // 同一句出現兩次：照前面有幾個同樣的字挑第幾個
              const nth = words(text.slice(sp.s, a)).filter(w => w === tn).length;
              tw = +(c[Math.min(nth, c.length - 1)].t0).toFixed(2);
            }
          }
          (K[key] = K[key] || []).push([sid, off, off + (b - a), tw]);
          (TK[t.id] = TK[t.id] || new Set()).add(key);
      };
      for (const tk of q.tok) {
        const [a, b, lem, pos] = tk; if (!POS.has(pos)) continue;
        const surf = text.slice(a, b); if (surf.length < 2) continue;
        add((lem || surf).toLowerCase() + '|' + (pos === 'AUX' ? 'VERB' : pos), a, b);
      }
      /* 12-04 片語：片語表（tcf_phrases.js，跟查字彈窗同一套比對）＋他自己框的片語（字面找） */
      for (const h of PHM.matchTok(text, q.tok)) add(phk(PHM.LIST[h.id].fr), q.tok[h.i0][0], q.tok[h.i1][1]);
      if (MINE.length) { const low = text.toLowerCase().replace(/’/g, "'");
        for (const m of MINE) { let i = -1; while ((i = low.indexOf(m, i + 1)) >= 0) {
          if (/[a-zà-ÿœ]/.test(low[i - 1] || '') || /[a-zà-ÿœ]/.test(low[i + m.length] || '')) continue;
          add(m + '|PHR', i, i + m.length); } } }
    }
  }
}
/* 分檔：照字的第一個字母切（iPad 只載標過的字那幾份）；每個字最多 MAXK 句，先挑有秒數的聽力句、再閱讀，盡量分散在不同套 */
const MAXK = 40;
/* 句子中譯（tools/dex_zh.js）＋原形判錯要拿掉的句子 */
const hsh = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const ZD = path.join(ROOT, '_dexzh'), ZH = {}; let DROP = {};
if (fs.existsSync(ZD)) for (const f of fs.readdirSync(ZD)) {
  if (!f.endsWith('.json') || f.startsWith('work')) continue;
  const j = JSON.parse(fs.readFileSync(path.join(ZD, f), 'utf8'));
  if (f === 'drop.json') DROP = j; else Object.assign(ZH, j);
}
for (const s of S) { const z = ZH[hsh(s[3])]; if (z) s[6] = z; }
for (const [k, hs] of Object.entries(DROP)) if (K[k]) { const set = new Set(hs); K[k] = K[k].filter(e => !set.has(hsh(S[e[0]][3]))); }
/* ── ✍️ 聽寫（12-04 Owen：「模考聽力如果能抓到很清楚的位置，可以做聽寫練習；重音可有可無，用正確率去抓」）──
   從上面對到秒數的聽力句挑「聽寫用」的：整句（不是截窗的 …）、5–24 個字、不是旁白念題號。
   ⭐ 要比圖鑑更嚴：錄音裡那段辨識到的字，跟句子兩邊都要對得上（LCS ÷ 兩邊較長的 ≥ 0.85）——
      不然逐字稿錯一個字，他就會被判錯（冤枉）。同一句出在好幾套只留一次。
   輸出：dict/<套題>.js → TCF_DICT_LOAD(套題, [[題號, 法文, 起, 迄, 中文?, 對齊率]])；dict/_index.js → 每套各長度幾句 */
function lcs(a, b) { const m = Array(b.length + 1).fill(0); for (const x of a) { let prev = 0; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = x === b[j - 1] ? prev + 1 : Math.max(m[j], m[j - 1]); prev = t; } } return m[b.length]; }
const DICT = {}, DSEEN = new Set(); let nD = 0;
for (const s of S) {
  if (s[2] !== 'l' || s[4] === null || /…/.test(s[3])) continue;
  if (/^\s*(question|exercice|écoutez|ecoutez)\b/i.test(s[3])) continue;
  if (/(^|\s)[a-dA-D][.)](\s|$)|^[A-Da-d][.)]\S/.test(s[3])) continue;   // 選項句（A. …／句中夾 b.）：錄音會念字母，聽寫時會混淆
  if (/\s\.$/.test(s[3].trim()) || /\s[A-Z]\.$/.test(s[3].trim())) continue;   // 殘句：「…pour .」「…de M.」（12-04 翻譯時發現）
  if (/^\s*[–—-]/.test(s[3])) continue;   // 截窗殘句（開頭是破折號）
  const zh = s[6] || ZH[hsh(s[3].trim())] || '';
  if (/聽錯|殘句|不完整|併在一起/.test(zh)) continue;   // 翻譯時標出逐字稿本身有錯 → 照聽到的寫反而被判錯（12-04 中句補翻時發現）
  const sw = words(s[3]); if (sw.length < 5 || sw.length > 24) continue;
  const key = sw.join(' '); if (DSEEN.has(key)) continue;
  const heard = (ASR[s[0]] || []).filter(x => x.t0 >= s[4] - 0.05 && x.t1 <= s[5] + 0.05).map(x => x.n);
  const r = lcs(sw, heard) / Math.max(sw.length, heard.length);
  if (r < 0.85) continue;
  DSEEN.add(key); nD++;
  (DICT[s[0]] = DICT[s[0]] || []).push([s[1], s[3].trim(), s[4], s[5], zh, +r.toFixed(2)]);
}
{
  const DD = path.join(ROOT, 'dict'); fs.mkdirSync(DD, { recursive: true });
  for (const f of fs.readdirSync(DD)) if (f.endsWith('.js')) fs.unlinkSync(path.join(DD, f));
  const IDX = {};
  for (const [id, list] of Object.entries(DICT)) {
    list.sort((a, b) => a[0] - b[0] || a[2] - b[2]);
    fs.writeFileSync(path.join(DD, id + '.js'), '/* tools/dex_build.js 產生，⛔ 不要手改 */\nwindow.TCF_DICT_LOAD&&TCF_DICT_LOAD(' + JSON.stringify(id) + ',' + JSON.stringify(list) + ');\n');
    const c = [0, 0, 0]; list.forEach(x => { const n = words(x[1]).length; c[n <= 9 ? 0 : n <= 15 ? 1 : 2]++; }); IDX[id] = c;
  }
  fs.writeFileSync(path.join(DD, '_index.js'), '/* tools/dex_build.js 產生 */\nwindow.TCF_DICT_INDEX=' + JSON.stringify(IDX) + ';\n');
}
const fold = k => k.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const shard = k => { const c = fold(k).slice(0, 2).replace(/[^a-z]/g, '_'); return c.length === 2 ? c : (c + '__').slice(0, 2); };
const SH = {};
for (const [k, list] of Object.entries(K)) {
  const rank = e => (S[e[0]][4] !== null && e[3] !== null ? 0 : S[e[0]][2] === 'r' ? 1 : 2);
  const byT = {}; list.slice().sort((x, y) => rank(x) - rank(y)).forEach(e => { (byT[S[e[0]][0]] = byT[S[e[0]][0]] || []).push(e); });
  const pick = [], qs = Object.values(byT);
  const same = new Set(), key2 = e => S[e[0]][3].toLowerCase().replace(/[^a-zà-ÿœ]/g, '');   // 同一篇文章出在好幾套 → 只留一次
  for (let i = 0; pick.length < MAXK && qs.some(q => q.length > i); i++) for (const q of qs) if (q[i] && pick.length < MAXK && !same.has(key2(q[i]))) { same.add(key2(q[i])); pick.push(q[i]); }
  const c = shard(k), o = SH[c] = SH[c] || { S: [], m: {}, K: {} };
  o.K[k] = pick.map(e => { let j = o.m[e[0]]; if (j === undefined) { j = o.m[e[0]] = o.S.length; o.S.push(S[e[0]]); } return [j, e[1], e[2], e[3]]; });
}
const DIR = path.join(ROOT, 'dex'); fs.mkdirSync(DIR, { recursive: true });
for (const f of fs.readdirSync(DIR)) if (f.endsWith('.js')) fs.unlinkSync(path.join(DIR, f));
let tot = 0, big = 0;
for (const [c, o] of Object.entries(SH)) {
  const out = '/* tools/dex_build.js 產生，⛔ 不要手改 */\nwindow.TCF_DEX_LOAD&&TCF_DEX_LOAD(' + JSON.stringify(c) + ',' + JSON.stringify({ S: o.S, K: o.K }) + ');\n';
  fs.writeFileSync(path.join(DIR, c + '.js'), out); tot += out.length; big = Math.max(big, out.length);
}
try { fs.unlinkSync(path.join(ROOT, 'dex.js')); } catch (e) {}
// 每套的字表：字 → 編號，省空間
const KL = Object.keys(K).sort(), KI = {}; KL.forEach((k, i) => { KI[k] = i; });
const TT = {}; for (const [id, set] of Object.entries(TK)) TT[id] = [...set].map(k => KI[k]).sort((a, b) => a - b);
fs.writeFileSync(path.join(DIR, '_tests.js'), '/* tools/dex_build.js 產生 */\nwindow.TCF_DEX_TESTS=' + JSON.stringify({ K: KL, T: TT }) + ';\n');
console.log('句子', S.length, '字', Object.keys(K).length, '分檔', Object.keys(SH).length, '共', (tot / 1048576).toFixed(2) + 'MB', '最大一份', (big / 1024).toFixed(0) + 'KB',
  '聽力句對上秒數', nAok + '/' + nA, '聽寫句', nD);
if (CHECK) {
  // 抽樣：把秒數範圍裡辨識到的字印出來，跟句子並排
  const pick = samples.filter((_, i) => i % Math.max(1, Math.floor(samples.length / 12)) === 0).slice(0, 12);
  for (const s of pick) {
    const A = ASR[s.id] || [];
    const heard = A.filter(x => x.t0 >= s.t0 && x.t1 <= s.t1 + 0.1).map(x => x.n).join(' ');
    console.log(`\n${s.id} Q${s.q} ${s.t0}-${s.t1} 比對${Math.round(s.r * 100)}%\n  句子：${s.fr}\n  錄音：${heard}`);
  }
}
