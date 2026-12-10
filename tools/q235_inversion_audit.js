#!/usr/bin/env node
/* Q235（2026-12-10）模考倒裝說明核對用：唯讀。
   從 mock.html 抽出 invClassify／invExplain／morphZh 原樣執行，掃 assets/tcf/exam/{listening,reading}.json 所有文字＋tok，
   用跟 frTokHtml 一樣的偵測邏輯找出每一處倒裝，輸出分類、說明、動詞形態標記；再用固定種子分層抽樣。
   ⛔ 不寫任何資料檔，只輸出到 argv[2]（預設印到 stdout）。
   用法：node tools/q235_inversion_audit.js <輸出json路徑> [種子，預設 20261210] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'mock.html'), 'utf8');
const cut = (a, b) => { const i = html.indexOf(a), j = html.indexOf(b, i); if (i < 0 || j < 0) throw new Error('找不到 ' + a); return html.slice(i, j); };
const code = cut('const POS_ZH', 'function morphZh(f)') + cut('function morphZh(f)', '\nconst INV_SAY') + '\n' + cut('const INV_SAY', 'function frTokHtml');
const ctx = { console };
ctx.esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
ctx.window = ctx; vm.createContext(ctx);
const PRIV = path.join(ROOT, 'assets/tcf/exam/private_text.js');   // 人工指定表（不進 git）；跟頁面一樣先載
if (fs.existsSync(PRIV)) vm.runInContext(fs.readFileSync(PRIV, 'utf8'), ctx);
vm.runInContext(code + '\nthis.invClassify=invClassify;this.invExplain=invExplain;this.morphZh=typeof morphZh==="function"?morphZh:null;', ctx);

function scan(text, tok, where, out) {
  text = String(text || ''); if (!tok || !tok.length) return;
  tok.forEach((t, ti) => {
    const n1 = tok[ti + 1]; if (!n1 || n1[0] !== t[1] || !/^(VERB|AUX)$/.test(t[3])) return;
    let w1 = text.slice(n1[0], n1[1]), end = n1[1];
    if (/^-t$/i.test(w1)) { const n2 = tok[ti + 2]; if (!n2 || n2[0] !== n1[1]) return; w1 = '-t' + text.slice(n2[0], n2[1]); end = n2[1]; }
    const m = /^-(?:t-)?(il|elle|on|ils|elles|je|tu|nous|vous|ce)$/i.exec(w1); if (!m) return;
    const sj = m[1].toLowerCase(); let cl = ['OTH'], err = '';
    try { cl = ctx.invClassify(text, t[0], t[1], end, sj, tok, ti); } catch (e) { err = String(e); }
    if (cl[0] === 'CMP') { out.push(Object.assign({}, where, { sf: text.slice(t[0], end), typ: 'CMP', ctx: text.slice(Math.max(0, t[0] - 90), end + 40) })); return; }
    const info = [text.slice(t[0], end), text.slice(t[0], t[1]), sj, cl[0], String(cl[1] || '').replace(/\|/g, ' ')].join('|');
    let s = t[0]; while (s > 0 && !/[.!?…\n]/.test(text[s - 1])) s--;
    let k = end; while (k < text.length && !/[.!?…\n]/.test(text[k])) k++;
    out.push(Object.assign({}, where, {
      sf: text.slice(t[0], end), sj, typ: cl[0], N: cl[1] || '', err,
      lemma: t[2], pos: t[3], f: t[4], fZh: ctx.morphZh ? ctx.morphZh(t[4] || '') : '',
      explain: ctx.invExplain(info).replace(/<[^>]+>/g, ''),
      sent: text.slice(s, Math.min(text.length, k + 1)).trim().slice(0, 260)
    }));
  });
}
const all = [];
for (const sk of ['listening', 'reading']) {
  const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/tcf/exam', sk + '.json'), 'utf8'));
  for (const T of D.tests) for (const q of T.questions || []) {
    const W = f => ({ skill: sk, test: T.id, q: q.q, field: f });
    if (q.script_fr) scan(q.script_fr, q.tok, W('script_fr'), all);
    if (q.text_fr) scan(q.text_fr, q.tok, W('text_fr'), all);
    (q.opts || []).forEach((o, i) => scan(o, (q.opts_tok || [])[i], W('opt' + i), all));
    if (q.stem && q.stem_tok) scan(q.stem, q.stem_tok, W('stem'), all);
  }
}
// 固定種子分層抽樣：每類至少 min(全部, 8)，總數補到 ≥ 70
const SEED = +(process.argv[3] || 20261210);
let st = SEED >>> 0; const rnd = () => { st = (st + 0x6D2B79F5) >>> 0; let t = st; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const by = {}; all.forEach((x, i) => { x.id = i; (by[x.typ] = by[x.typ] || []).push(x); });
const pick = new Set();
Object.keys(by).sort().forEach(k => shuf(by[k]).slice(0, 8).forEach(x => pick.add(x.id)));
for (const x of shuf(all.filter(x => x.typ !== 'CMP'))) { if (pick.size >= 72) break; pick.add(x.id); }
const counts = {}; Object.keys(by).forEach(k => counts[k] = by[k].length);
const res = { seed: SEED, total: all.length, counts, sample: all.filter(x => pick.has(x.id)), all };
const o = process.argv[2];
if (o) fs.writeFileSync(o, JSON.stringify(res, null, 1)); else console.log(JSON.stringify({ seed: SEED, total: all.length, counts }, null, 1));
console.error('total', all.length, JSON.stringify(counts), 'sample', pick.size);
