#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   📱 手機背誦頁的資料產生程式（2026-12-15，規格 PRD_pocket.md）
   用法：node tools/pocket_build.js   → 寫出 pocket_data.js（⭐ 公開、進 git）

   ⭐ 資料全部跟模考頁同一份來源（Owen 12-15：「都從 mock 找資料就對了」），
     模考頁資料更新後（lucas_mock_build.py、lucas_t2path_build.js、lucas_t3path_build.js、查字按 ☆）重跑一次就同步。
   ⛔ 只挑不會洩漏 TCF 考題的部分（Owen：「找不會破壞規則的資料（洩漏 TCF 考古題）」）：
     - 口說二：只拿通用問句（core／types／frames）。⛔ 不拿 topics、sits、items、follow（考題情境原文）
     - 口說三：只拿開頭結尾、分界線、論點句型、Lucas 論點本身。⛔ 不拿題目（fr、zh）和正反方主張（一看就知道題目）
     - 純認單字：只拿字、原形、中文。⛔ 不拿查字時那句考題原句（sent）
   不是模考頁來的：寫作的範文句子（pocket_writing.js，Lucas Excel「写作范文」）、qui／que／où／dont、y／en 例句——模考頁沒有，改從 french_notes.html 對應課次撈（上課筆記，不是考題）
   ═══════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const EX = path.join(ROOT, 'assets/tcf/exam');
const load = (f, name) => { const window = {}; new Function('window', fs.readFileSync(path.join(EX, f), 'utf8'))(window); if (!window[name]) throw new Error(f + ' 沒有 ' + name); return window[name]; };

const T2 = load('lucas/t2path.js', 'LT2PATH');
const T3P = load('lucas/t3path.js', 'LT3PATH');
const T3 = load('lucas/t3.js', 'LT3');
const LOG = JSON.parse(fs.readFileSync(path.join(EX, 'vocab/log.json'), 'utf8'));

const secs = [];

/* ── 🔤 純認單字：查字按「☆ 要背」，每個字取最後一次 star 狀態（跟 secretary_status.js 同一個算法） ── */
{
  const last = {};
  LOG.forEach(e => { if (!('star' in e)) return; const k = (e.lemma || e.w).toLowerCase(); last[k] = e; });
  const keep = Object.values(last).filter(e => e.star).sort((a, b) => b.ts - a.ts);
  const card = e => {
    const lem = e.lemma && e.lemma.toLowerCase() !== e.w.toLowerCase() ? e.lemma : '';
    /* 12-15 Owen：「聽力單字用聽，閱讀單字用看」→ 聽力查的先聽（listen）、閱讀查的先看字（see） */
    return Object.assign({ id: 'v:' + (e.lemma || e.w).toLowerCase(), fr: e.w, lem, z: e.zh || '' }, e.skill === 'listening' ? { listen: 1 } : { see: 1 });
  };
  const by = s => keep.filter(e => e.skill === s).map(card);
  secs.push({ id: 'v', em: '🔤', name: '純認單字', note: '聽力查過的字用聽的：按 🔊 聽，猜是什麼字。閱讀查過的字用看的：看字想意思。都是只要認得就好，不用寫出來。',
    groups: [{ id: 'v-ce', name: '閱讀查過的', cards: by('reading') }, { id: 'v-co', name: '聽力查過的', cards: by('listening') }].filter(g => g.cards.length) });
}

/* ── 🛎 口說二：遇到狀況怎麼問（脈絡圖那一份） ── */
{
  const fr = {}, tip = {};
  Object.values(T2.core).forEach(c => c.q.forEach(q => { fr[q.id] = q; }));
  /* frames：沒有 want 的那組是「整句記」，接在上一組後面；q 沒有 id 的是脈絡圖補的換字例句，用 m（[ ] 換字、< > 固定） */
  const FR = [];
  Object.values(T2.frames).forEach(arr => { let prev = ''; arr.forEach(f => { const want = f.want || (prev + '（整句記）'); if (f.want) prev = f.want; FR.push({ want, open: f.open || '', rule: f.rule || '', q: f.q }); }); });
  FR.forEach(f => f.q.forEach(q => { if (q.id && !tip[q.id]) tip[q.id] = (f.open ? f.open + '｜' : '') + f.rule; }));
  const card = q => ({ id: 't2:' + q.id, z: q.z, fr: (fr[q.id] || q).fr, tip: tip[q.id] || '' });
  const mcard = (q, f) => ({ id: q.id ? 't2:' + q.id : 't2m:' + q.m, z: q.z, fr: q.m.replace(/\[(.*?)\]/g, '‹$1›'), tip: '' });
  /* 最近練過的主題排最後（Owen 12-15）：① 上課練過的（LES＝上課日期，上完一堂加一個）② 模考頁練過的（lv_log）→ last；手機頁自己練的由頁面記 */
  const LES = { 1: '2026-12-02', 2: '2026-12-14' }, last = {};
  const hit = (sit, ts) => { const t = T2.types.find(x => x.sit.includes(sit)); if (t && ts > (last[t.n] || 0)) last[t.n] = ts; };
  load('lucas/t2s.js', 'LT2S').items.forEach(t => { const d = LES[(/\d+/.exec(t.les || '') || [])[0]]; if (d) hit('L' + t.id, Date.parse(d + 'T12:00:00')); });
  const LV = path.join(EX, 'vocab/lv_log.jsonl');
  if (fs.existsSync(LV)) fs.readFileSync(LV, 'utf8').split('\n').filter(Boolean).forEach(l => { const e = JSON.parse(l), m = /^t2core:(L\w+|\d+)$/.exec(e.k || ''); if (m && (e.r === 'ok' || e.r === 'bad')) hit(m[1][0] === 'L' ? m[1] : +m[1], e.ts); });
  const groups = T2.types.map((t, i) => ({ id: 't2s' + i, name: t.n, sub: '狀況', hint: t.sub, last: last[t.n] || 0, cards: t.q.map(card) }));
  FR.forEach(f => { if (f.q.length) groups.push({ id: 't2w:' + f.want, name: f.want, sub: '想知道', hint: (f.open ? f.open + '｜' : '') + f.rule, cards: f.q.map(q => mcard(q, f)) }); });
  /* 🧭 生成問句的方法＝模考頁脈絡圖的問法那一塊（Owen 12-15：「脈絡圖不是這個，是 mock 網頁上生成問句的方法」）
     中文是哪一種（TYPES）→ 想知道什麼 → 開頭 → 一條文法 → 只換後面（frames）。⛔ 不要再改回「開場→收尾」的對話順序 */
  const M = require(path.join(ROOT, 'mock_t2path.js'));
  const map = M.TYPES.map(t => {
    const [cue, warn] = t.cue.split('；⚠️');
    return { n: t.name, yn: t.br === 'yn' ? 1 : 0, cue, warn: (warn || '').trim(),
      frames: T2.frames[t.id].map(f => ({ want: f.want || '', open: f.open || '', rule: f.rule || '',
        rows: f.q.map(q => ({ fr: q.m.replace(/\[(.*?)\]/g, '‹$1›'), z: q.z })) })) };
  });
  secs.push({ id: 't2', em: '🛎', name: '口說二', note: '看到「什麼狀況、想知道什麼」，說出法文問句。可以照狀況背，也可以照「想知道什麼」背，兩邊是同一批句子。',
    groups, map });
}

/* ── 💬 口說三：開頭結尾 → 連接詞 → 分界線 → 論點句型 → 一點講長 → Lucas 論點 ── */
{
  const C = (id, z, fr, tip) => ({ id, z, fr, tip: tip || '' });
  const groups = [];
  groups.push({ id: 't3e', name: '萬用開頭結尾', hint: '藍字換成這一題的內容，其他照背', cards: T3P.ends.map(q => C('t3:' + q.id, q.z, q.fr)) });
  /* 連接詞跟 mock_t3path.js 的 CN／CU 同一套（12-14 起跟模板統一） */
  groups.push({ id: 't3c', name: '連接詞', hint: '正反兩面：Tout d\'abord → De plus → Cependant → Par ailleurs；選一邊：Tout d\'abord → Ensuite → Enfin',
    cards: [["Tout d'abord", '首先（第一點）'], ['De plus', '而且（第二點）'], ['Cependant', '不過（轉到另一邊）'], ['Par ailleurs', '另外（另一邊第二點）'], ['Ensuite', '接著（選一邊的第二點）'], ['Enfin', '最後（選一邊的第三點）']]
      .map(([f, z]) => C('t3c:' + f, z, f)) });
  groups.push({ id: 't3cut', name: '看情況：分界線', hint: '答「看情況」時，選一條線把兩邊分開', cards: T3P.tpl.cut.map((c, i) => C('t3cut:' + i, c.n + '　' + c.z, c.fr.replace(/…/g, '‹…›'))) });
  Object.entries(T3P.core).forEach(([k, n]) => {
    const cards = ['+', '-'].flatMap(s => (T3P.all[s + k] || []).map(q => C('t3:' + q.id, (s === '+' ? '👍 ' : '👎 ') + q.z, q.fr)));
    if (cards.length) groups.push({ id: 't3k' + k, name: '論點：' + n, sub: '論點句型', hint: '‹…› 換成這一題的主題', cards });
  });
  groups.push({ id: 't3how', name: '一點講長（Lucas 範文）', hint: '講完一句就問自己「為什麼？」「例如？」', cards: T3P.tpl.how.map((x, i) => C('t3how:' + i, x.n + '：' + x.z, x.fr)) });
  const cats = {};
  T3.items.forEach(it => it.sides.forEach((s, si) => s.pts.forEach((p, pi) => {
    if (!p.fr || !p.zh) return;
    (cats[it.cat] = cats[it.cat] || []).push(C('t3l:' + it.id + ':' + si + ':' + pi, p.zh, p.fr));
  })));
  Object.entries(cats).forEach(([c, cards]) => groups.push({ id: 't3l:' + c, name: 'Lucas 論點：' + c, sub: 'Lucas 論點', cards }));
  secs.push({ id: 't3', em: '💬', name: '口說三',
    note: '考場結構（Lucas 12-02 課）：開頭先引題 → 一正一反、各兩個論點 → 結尾，講滿 4 分半；時間不夠就加例子。考官追問時，一句話回答再拉回來。\n第 2 課：先看題目決定結構；四點不用平均講，主力那一點講長，其他三點講短。',
    groups });
}

/* ── ✍️ 寫作：Lucas 範文的句子，三步漸進（pocket_writing.js）；筆記的關係代名詞、y／en 排在後面，不混進每天那一輪
   12-15 拿掉 Lucas 句型表那 40 句（Owen：「牽涉到太多單字，範圍太大」），要看還在模考頁 ── */
{
  /* 筆記：從 unit-title 那一行撈到下一個 unit-title，只要完整法文句（大寫開頭、句號結尾，排除中文說明列） */
  const NOTES = fs.readFileSync(path.join(ROOT, 'french_notes.html'), 'utf8').split('\n');
  const fromNotes = (title, id, name, hint, filter) => {
    const s = NOTES.findIndex(l => l.includes('unit-title') && l.includes(title));
    if (s < 0) { console.warn('⚠️ 筆記找不到：' + title); return null; }
    let e = NOTES.findIndex((l, i) => i > s && l.includes('unit-title')); if (e < 0) e = NOTES.length;
    const blk = NOTES.slice(s, e).join('\n'), cards = [];
    const re = /<li><span class="fr">(.*?)<\/span><span class="zh">(.*?)<\/span>/g; let m;
    const strip = x => x.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();
    while ((m = re.exec(blk))) {
      const fr = strip(m[1]), z = strip(m[2]);
      if (!/^[A-ZÀ-Ý]/.test(fr) || !/[.!?]$/.test(fr) || /[一-鿿]/.test(fr)) continue;
      if (filter && !filter(fr)) continue;
      cards.push({ id: 'wn:' + id + ':' + cards.length, z, fr, tip: '' });
    }
    return cards.length ? { id: 'wn:' + id, name, hint, cards } : null;
  };
  const groups = [
    fromNotes('Les pronoms relatifs qui / que / où', 'rel1', 'qui／que／où', '後面直接是動詞 → qui；後面先有主詞 → que；在那個地方、那個時候 → où'),
    fromNotes('Les pronoms relatifs simples qui, que, dont, où', 'rel2', 'qui／que／dont／où（B1）', '動詞或名詞後面要接 de 的 → dont（parler de、la réputation de…）'),
    fromNotes('Les pronoms y et en', 'yen', 'y／en', 'y 代替地點或「à＋東西」；en 代替「de＋東西」或「從那裡」'),
  ].filter(Boolean).map(g => Object.assign(g, { sub: '之後再加：代名詞', later: 1 }));
  /* 範文的句子排前面，一句分三步（step）；骨架＝‹ › 外面 */
  const model = require('./pocket_writing.js').map(g => ({ id: 'wm:' + g.id, name: g.name, hint: g.hint, sub: 'Lucas 範文的句子',
    cards: g.s.map(([use, z, fr, tip], i) => ({ id: 'wm:' + g.id + ':' + fr.replace(/[‹›]/g, '').slice(0, 24), use, z, fr, tip, step: 1 })) }));
  secs.push({ id: 'w', em: '✍️', name: '寫作', note: '句子都從 Lucas 的範文來。一句分三步，隔天再往下一步：\n① 看法文，懂意思就好\n② 藍色的字先給你，只想骨架\n③ 看中文，說出整句', groups: model.concat(groups) });
}

/* ── 輸出 ── */
const leak = JSON.stringify(secs);
[...T2.sits.map(s => s[1]), ...Object.values(T2.topics).map(t => t.fr), ...T3.items.map(t => t.fr)].forEach(q => {
  if (q && q.length > 25 && leak.includes(q.slice(0, 40))) throw new Error('⛔ 考題原文混進來了：' + q.slice(0, 60));
});
const n = secs.map(s => s.name + ' ' + s.groups.reduce((a, g) => a + g.cards.length, 0) + ' 張／' + s.groups.length + ' 組').join('；');
const out = `/* 自動產生：node tools/pocket_build.js（${new Date().toISOString().slice(0, 10)}）⛔ 不要手改。資料跟模考頁同一份來源，不含考題原文 */\nwindow.POCKET=${JSON.stringify({ built: new Date().toISOString().slice(0, 10), secs })};\n`;
fs.writeFileSync(path.join(ROOT, 'pocket_data.js'), out);
console.log('pocket_data.js 寫好了：' + n + '，' + Math.round(out.length / 1024) + ' KB');
