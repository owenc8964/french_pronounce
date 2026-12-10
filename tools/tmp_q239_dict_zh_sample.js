/* Q239 聽寫句子中譯抽查：固定種子抽樣（唯讀，不改任何資料檔）
   node tools/tmp_q239_dict_zh_sample.js [種子=20261210] [每組=45]
   來源：assets/tcf/exam/_dexzh/dict_s_*.json（短句）、dict_m_*.json（中句）＝ hash→中文；
        法文原句從 assets/tcf/exam/dict/*.js 反查（hash 同 dex_build.js），查不到的從 work_dict_*.json 補。 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'assets', 'tcf', 'exam'), ZD = path.join(ROOT, '_dexzh'), DD = path.join(ROOT, 'dict');
const SEED = +(process.argv[2] || 20261210), N = +(process.argv[3] || 45);
const hsh = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
// mulberry32
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const FR = {};
global.window = global; global.TCF_DICT_LOAD = (id, l) => { for (const x of l) FR[hsh(x[1])] = { src: id + ':' + x[0], fr: x[1], zhLive: x[4], r: x[5] }; };
for (const f of fs.readdirSync(DD)) if (!f.startsWith('_') && f.endsWith('.js')) require(path.join(DD, f));
const W = {};
for (const f of fs.readdirSync(ZD)) if (/^work_dict_\d+\.json$/.test(f)) for (const w of JSON.parse(fs.readFileSync(path.join(ZD, f), 'utf8'))) W[w.h] = w;
const out = {};
for (const g of ['s', 'm']) {
  const zh = {};
  for (const f of fs.readdirSync(ZD).sort()) if (new RegExp('^dict_' + g + '_\\d+\\.json$').test(f)) Object.assign(zh, JSON.parse(fs.readFileSync(path.join(ZD, f), 'utf8')));
  const keys = Object.keys(zh).sort();
  const r = rng(SEED + (g === 'm' ? 1 : 0));
  const pool = keys.slice();
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pick = pool.slice(0, N).map(h => ({ h, ...(FR[h] || (W[h] ? { src: W[h].src, fr: W[h].fr, zhLive: '(不在聽寫中)' } : { fr: '?' })), zh: zh[h] }));
  const nLive = keys.filter(h => FR[h]).length;
  out[g] = { total: keys.length, inLive: nLive, sample: pick };
}
const traditionalCheck = s => /[们这说对还时会过个来为后问题经现发里没让国吗么们开关间页]/.test(s);
for (const g of ['s', 'm']) for (const p of out[g].sample) p.simpHint = traditionalCheck(p.zh || '');
console.log(JSON.stringify({ seed: SEED, n: N, s: { total: out.s.total, inLive: out.s.inLive }, m: { total: out.m.total, inLive: out.m.inLive } }));
for (const g of ['s', 'm']) out[g].sample.forEach((p, i) => console.log([g + (i + 1), p.h, p.src, p.r, p.simpHint ? 'SIMP?' : '', p.fr, '｜', p.zh, p.zhLive && p.zhLive !== p.zh ? '｜LIVE≠:' + p.zhLive : ''].join('\t')));
