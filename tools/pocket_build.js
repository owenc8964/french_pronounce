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
   唯一不是模考頁來的：寫作的 qui／que／où／dont、y／en 例句——模考頁沒有，改從 french_notes.html 對應課次撈（上課筆記，不是考題）
   ═══════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const EX = path.join(ROOT, 'assets/tcf/exam');
const load = (f, name) => { const window = {}; new Function('window', fs.readFileSync(path.join(EX, f), 'utf8'))(window); if (!window[name]) throw new Error(f + ' 沒有 ' + name); return window[name]; };

const T2 = load('lucas/t2path.js', 'LT2PATH');
const T3P = load('lucas/t3path.js', 'LT3PATH');
const T3 = load('lucas/t3.js', 'LT3');
const T3X = load('lucas/t3x.js', 'LT3X');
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
  const groups = T2.types.map((t, i) => ({ id: 't2s' + i, name: t.n, sub: '狀況', hint: t.sub, cards: t.q.map(card) }));
  FR.forEach(f => { if (f.q.length) groups.push({ id: 't2w:' + f.want, name: f.want, sub: '想知道', hint: (f.open ? f.open + '｜' : '') + f.rule, cards: f.q.map(q => mcard(q, f)) }); });
  /* 🧭 脈絡整理：模考頁口說二「脈絡圖」那條對話線，一站一站攤開（Owen 12-15：「脈絡整理也在這邊放一份」）
     站名、說明照 mock_t2path.js 的 HUBS／HUBTIP；開場、附和、救援、追問五招直接讀 mock_t2path.js；收尾兩句照 endHtml()（改那邊要一起改這裡）
     ⛔ 接話例子（follow）是照考題情境寫的，不放 */
  const M = require(path.join(ROOT, 'mock_t2path.js'));
  const R = (fr, z) => ({ fr, z });
  const OC = w => { const O = M.OPENCLOSE[w]; return [R(O.open, O.zh[0]), R(O.ctx.replace(/\[(.*?)\]/g, '‹$1›'), O.zh[1])]; };
  const frameBlk = id => FR.filter((f, k) => T2.frames[id] && T2.frames[id].some(x => x.q === f.q)).map(f => ({ h: f.want, sub: f.open ? f.open + '｜' + f.rule : f.rule, rows: f.q.map(q => R(q.m.replace(/\[(.*?)\]/g, '‹$1›'), q.z)) }));
  const map = [
    { n: '認題型', tip: '先看題目是哪一種狀況，照固定的順序一塊一塊問。', blocks: [{ h: '每題都能問', sub: '一塊問完接不下去，就從這裡挑一句', rows: T2.core.C.q.map(q => R(q.fr, q.z)) }]
      .concat(T2.types.map(t => ({ h: t.n, sub: t.sub, fold: 1, rows: t.q.map(q => R((fr[q.id] || q).fr, q.z)) }))) },
    { n: '開場', tip: '打招呼、說來意，再說一句自己的狀況就可以開始問。', blocks: [{ h: '用 vous', sub: '店員、仲介、櫃台、同事', rows: OC('vous') }, { h: '用 tu', sub: '朋友、鄰居', rows: OC('tu') }] },
    { n: '開新話題', tip: '想知道什麼，就用那個開頭。', blocks: M.TYPES.filter(t => t.br === 'open').flatMap(t => frameBlk(t.id)) },
    { n: '抓關鍵字', tip: '考官回答時不用全懂，抓一個聽得懂的字（時間、價錢、地方）就能追問。', blocks: [{ h: '🛟 真的沒聽懂', sub: '用救援句，不扣分', rows: M.RESCUE('vous').map(([f, z]) => R(f, z)).concat([R(M.RESCUE('tu')[0][0], '可以再說一次嗎？（對朋友）')]) }] },
    { n: '附和', tip: '他講完，你先應一聲再往下問，馬上像在聊天。哪一個都不會錯。', blocks: [{ h: '挑一個說', rows: M.REACT.map(([f, z]) => R(f, z)) }] },
    { n: '追問', tip: '問完一塊，換下一塊（大約 4–5 次）。', blocks: [{ h: '接話的五招', rows: M.MOVES.map(m => R(m.pat, m.name + '：' + m.when)) }].concat(M.TYPES.filter(t => t.br === 'yn').flatMap(t => frameBlk(t.id))) },
    { n: '收尾', tip: '用自己的話確認一次，再道謝。', blocks: [{ h: '① 先確認（vous、tu 都一樣）', rows: [R("Donc, si je comprends bien, …, c'est ça ?", '所以，如果我沒理解錯，是…，對嗎？（「…」放你剛剛聽到的重點）')] },
      { h: '② 再道謝、道別', rows: [R('Merci beaucoup pour votre aide. Bonne journée !', 'vous：非常感謝您的幫忙，祝您有美好的一天！'), R('Super, merci pour tes conseils ! À bientôt !', 'tu：太好了，謝謝你的建議！下次見！')] }] },
  ];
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

/* ── ✍️ 寫作框架：Lucas 句型表（模考頁「模板和工具 → 句型」同一份）＋筆記的關係代名詞、y／en ── */
{
  const sx = {}; T3X.sx.forEach(g => { sx[g.h] = g; });
  const fromSx = (h, name) => {
    const g = sx[h]; if (!g) { console.warn('⚠️ 找不到句型組：' + h); return null; }
    const pat = g.rows.filter(r => r.k === 'pat').map(r => r.fr);
    const cards = g.rows.filter(r => r.k === 'ex' && r.zh).map((r, i) => ({ id: 'w:' + h + ':' + i, z: r.zh, fr: r.fr, tip: '' }));
    return cards.length ? { id: 'w:' + h, name: name || h, hint: pat.join(' ／ '), cards } : null;
  };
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
    fromSx('條件式1', '條件式：我想要'), fromSx('條件式2・需要做某事', '條件式：應該要'), fromSx('條件式3・想做某事（j’aimerais＝我想要，不是「喜歡」）', '條件式：我想做'),
    fromSx('虛擬式1・很重要', '虛擬式：…很重要'), fromSx('虛擬式2・儘管', '虛擬式：雖然'), fromSx('虛擬式3・為了（for）', '虛擬式：為了讓'),
    fromSx('副動詞・En + 現在分詞(ant)', '副動詞 en + -ant'),
    fromNotes('Les pronoms relatifs qui / que / où', 'rel1', 'qui／que／où', '後面直接是動詞 → qui；後面先有主詞 → que；在那個地方、那個時候 → où'),
    fromNotes('Les pronoms relatifs simples qui, que, dont, où', 'rel2', 'qui／que／dont／où（B1）', '動詞或名詞後面要接 de 的 → dont（parler de、la réputation de…）'),
    fromNotes('Les pronoms y et en', 'yen', 'y／en', 'y 代替地點或「à＋東西」；en 代替「de＋東西」或「從那裡」'),
    fromSx('遞進關係(然後)', '連接詞：然後'), fromSx('因果關係', '連接詞：因為、所以'), fromSx('轉折關係', '連接詞：但是'), fromSx('補充說明', '連接詞：還有'),
  ].filter(Boolean);
  const used = new Set(groups.map(g => g.id));
  T3X.sx.forEach(g => { if (!used.has('w:' + g.h)) { const x = fromSx(g.h); if (x) groups.push(x); } });
  secs.push({ id: 'w', em: '✍️', name: '寫作框架', note: '看中文和用途，說出（或在心裡寫出）法文句子。每篇作文用一兩句就好，不用數。', groups });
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
