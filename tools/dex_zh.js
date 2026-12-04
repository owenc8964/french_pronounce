#!/usr/bin/env node
/* 字的圖鑑：句子中譯（12-04 Owen：「句子也幫我加中文翻譯」）
   考題原本只有整題的中文（script_zh／src_zh），沒有逐句；圖鑑抽出來的是單句，要另外翻。
   做法：只翻「他標過的字」會抽到的句子（全部 5 萬句太多），翻的人看整題中文當底，取出對應那句，讓用字跟題目解析一致。

   用法：
     node tools/dex_zh.js prep [每字幾句，預設 12]   → assets/tcf/exam/_dexzh/work.json（還沒翻的句子：h、法文、整題中文）
     （翻好的寫成 _dexzh/<任意名>.json：{ "h": "中文", … }，可分好幾份）
     node tools/dex_zh.js check                       → 檢查翻好的檔：h 對不對得上、有沒有空的、是不是簡體
     node tools/dex_build.js                          → 把中文併進 dex/*.js（S 的第 7 欄）
   _dexzh/drop.json：{ '字|詞性': [h,…] } 原形判錯的句子（nous sommes 被當成 somme）→ build 時從那個字拿掉
   標過的字＝vocab/log.json 每字最後一次 star ＋ vocab/lv_log.jsonl 的 star／unstar（高頻單字頁）
   ⚠️ assets/tcf/ 不進 git；這支程式進 git。 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'assets', 'tcf', 'exam'), ZD = path.join(ROOT, '_dexzh');
const hsh = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const fold = k => k.normalize('NFD').replace(/[̀-ͯ]/g, '');
const shard = k => { const c = fold(k).slice(0, 2).replace(/[^a-z]/g, '_'); return c.length === 2 ? c : (c + '__').slice(0, 2); };
const dk = k => { const [l, p] = String(k).toLowerCase().split('|');
  return (p === 'phr' ? l.replace(/’/g, "'").replace(/\s+/g, ' ').trim() : l) + '|' + (p === 'aux' ? 'VERB' : String(p || '').toUpperCase()); };

function done() {
  const out = {}; if (!fs.existsSync(ZD)) return out;
  for (const f of fs.readdirSync(ZD)) if (f.endsWith('.json') && !f.startsWith('work') && f !== 'drop.json') Object.assign(out, JSON.parse(fs.readFileSync(path.join(ZD, f), 'utf8')));
  return out;
}
function starred() {
  const last = {};
  for (const r of JSON.parse(fs.readFileSync(path.join(ROOT, 'vocab', 'log.json'), 'utf8')))
    if ('star' in r) last[dk(String(r.lemma) + '|' + r.pos)] = !!r.star;
  try {
    for (const l of fs.readFileSync(path.join(ROOT, 'vocab', 'lv_log.jsonl'), 'utf8').split('\n')) {
      if (!l.trim()) continue; const j = JSON.parse(l); if (j.r === 'star' || j.r === 'unstar') last[dk(j.k)] = j.r === 'star';
    }
  } catch (e) {}
  return Object.keys(last).filter(k => last[k]);
}
function paraZh() {
  const m = {};
  for (const [f, fld] of [['reading.json', 'src_zh'], ['listening.json', 'script_zh']])
    for (const t of JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')).tests)
      for (const q of t.questions) m[t.id + ':' + q.q] = (q[fld] || '').replace(/\n(?:問題|题目|Question)[\s\S]*$/, '').trim();
  return m;
}
const cmd = process.argv[2];
if (cmd === 'prep') {
  const per = +process.argv[3] || 12, have = done(), P = paraZh(), seen = new Set(), work = [];
  global.window = global; const SH = {}; global.TCF_DEX_LOAD = (c, o) => { SH[c] = o; };
  for (const k of starred()) {
    const c = shard(k); if (!SH[c]) { try { require(path.join(ROOT, 'dex', c + '.js')); } catch (e) { continue; } }
    const o = SH[c]; if (!o || !o.K[k]) continue;
    for (const [j] of o.K[k].slice(0, per)) {
      const s = o.S[j], h = hsh(s[3]); if (have[h] || seen.has(h)) continue; seen.add(h);
      work.push({ h, k, src: s[0] + ':' + s[1], fr: s[3], para_zh: P[s[0] + ':' + s[1]] || '' });
    }
  }
  fs.mkdirSync(ZD, { recursive: true });
  fs.writeFileSync(path.join(ZD, 'work.json'), JSON.stringify(work, null, 1));
  console.log('標過的字', starred().length, '要翻', work.length, '句（已翻', Object.keys(have).length, '）→ _dexzh/work.json');
} else if (cmd === 'dict') {
  /* 12-04 聽寫句補中文（Owen：「補翻短句先」）：node tools/dex_zh.js dict [s|m|l] [分幾份]
     → _dexzh/work_dict_<n>.json（還沒翻的聽寫句：h、法文、整題中文），翻好寫成 _dexzh/dict_<長度>_<n>.json */
  const len = process.argv[3] || 's', parts = +process.argv[4] || 4, LEN = { s: [5, 9], m: [10, 15], l: [16, 24] }[len];
  const have = done(), P = paraZh(), DD = path.join(ROOT, 'dict'), out = [];
  global.window = global; const D = {}; global.TCF_DICT_LOAD = (id, l) => { D[id] = l; };
  for (const f of fs.readdirSync(DD)) if (!f.startsWith('_')) require(path.join(DD, f));
  const toks = x => String(x).match(/[\p{L}\p{N}]+/gu) || [];
  for (const [id, l] of Object.entries(D)) for (const x of l) {
    const n = toks(x[1]).length, h = hsh(x[1]); if (n < LEN[0] || n > LEN[1] || x[4] || have[h]) continue;
    out.push({ h, src: id + ':' + x[0], fr: x[1], para_zh: P[id + ':' + x[0]] || '' });
  }
  for (const f of fs.readdirSync(ZD)) if (/^work_dict_\d+\.json$/.test(f)) fs.unlinkSync(path.join(ZD, f));
  const per = Math.ceil(out.length / parts);
  for (let i = 0; i < parts; i++) fs.writeFileSync(path.join(ZD, `work_dict_${i + 1}.json`), JSON.stringify(out.slice(i * per, (i + 1) * per), null, 1));
  console.log('要翻', out.length, '句，分', parts, '份 → _dexzh/work_dict_1..' + parts + '.json');
} else if (cmd === 'check') {
  const have = done(), W = fs.existsSync(path.join(ZD, 'work.json')) ? JSON.parse(fs.readFileSync(path.join(ZD, 'work.json'), 'utf8')) : [];
  const want = new Set(W.map(w => w.h)); let bad = 0;
  const SIMP = /[们这个说时来对过会还没为与问题实现发经页开关]/;
  for (const [h, z] of Object.entries(have)) {
    if (!z || !String(z).trim()) { console.log('空的', h); bad++; }
    else if (SIMP.test(z)) { console.log('疑似簡體', h, z); bad++; }
  }
  const miss = W.filter(w => !have[w.h]);
  console.log('已翻', Object.keys(have).length, '這批還沒翻', miss.length, '有問題', bad);
} else console.log('用法：node tools/dex_zh.js prep [每字幾句] | check');
