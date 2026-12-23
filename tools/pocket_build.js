#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   📱 手機背誦頁的資料產生程式（2026-12-15，規格 PRD_pocket.md）
   用法：node tools/pocket_build.js && python3 tools/upload_pocket_supabase.py
   🔒 12-18 起內容不進公開 repo（Owen：「口袋的網頁有點太招搖了」「搬成要登入」）：寫到 assets/tcf/pocket/（不進 git），上傳到 Supabase 私人空間 pocket/，登入（通行證）才讀得到。
   原始資料在 assets/tcf/pocket/src/（pocket_tpl.js、pocket_writing.js、pocket_t3map.js、lucas_notes.md），⛔ 不要搬回 tools/

   ⭐ 資料全部跟模考頁同一份來源（Owen 12-15：「都從 mock 找資料就對了」），
     模考頁資料更新後（lucas_mock_build.py、lucas_t2path_build.js、lucas_t3path_build.js、查字按 ☆）重跑一次就同步。
   ⛔ 只挑不會洩漏 TCF 考題的部分（Owen：「找不會破壞規則的資料（洩漏 TCF 考古題）」）：
     - 口說二：只拿通用問句（core／types／frames）。⛔ 不拿 topics、sits、items、follow（考題情境原文）
     - 口說三：只拿開頭結尾、分界線、論點句型、Lucas 論點本身。⛔ 不拿題目（fr、zh）和正反方主張（一看就知道題目）
     - 純認單字：只拿字、原形、中文。⛔ 不拿查字時那句考題原句（sent）
   不是模考頁來的：寫作的範文句子（pocket_writing.js，Lucas Excel「写作范文」）、qui／que／où／dont、y／en 例句——模考頁沒有，改從 french_notes.html 對應課次撈（上課筆記，不是考題）
   ═══════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PK = path.join(ROOT, 'assets/tcf/pocket'), SRC = PK + '/src/';
const EX = path.join(ROOT, 'assets/tcf/exam');
const load = (f, name) => { const window = {}; new Function('window', fs.readFileSync(path.join(EX, f), 'utf8'))(window); if (!window[name]) throw new Error(f + ' 沒有 ' + name); return window[name]; };

const T2 = load('lucas/t2path.js', 'LT2PATH');
const T3P = load('lucas/t3path.js', 'LT3PATH');
const T3 = load('lucas/t3.js', 'LT3');
const LOG = JSON.parse(fs.readFileSync(path.join(EX, 'vocab/log.json'), 'utf8'));

/* 🗓 這堂課用哪一份：每堂一個檔，換課只改這裡，⛔ 舊的不要覆蓋。第 3 堂＝pocket_class.js */
const CLASSF = 'pocket_class_04.js';
const secs = [];

/* 🧠 背誦法（12-18 Owen：「把背誦法簡明扼要的整理在口袋上」）：寫作、口說三共用一份，依據 research/2026-12-18_背整篇演講稿的方法_對照背誦計畫.md、2026-12-21_背整段話的實驗論文.md。每條第三格＝為什麼（Owen：「加上一些學理分析跟原因 背起來比較有感」），只寫查證過的，經驗談要標 */
const HOW = {
  t: '怎麼背：先整篇，再補卡住的地方',
  s: [
    ['第一步：中文先講順', '先不碰法文。打開「🀄 先看中文」，看著中文把整篇講一遍，再按「遮住中文」，只看每段的標題和關鍵字自己講。意思到了就好，不用一字不差。順了再往下。', '訪問 12 個背得最好的學生，多數是先弄懂整篇，才開始背。同一個研究裡，33 人背完 7 篇範文，議論文分數有進步（沒有對照組，不能全算是背誦的功勞）。'],
    ['晚上 12 分鐘', '中文順了，換法文。新的一篇先看著法文講一遍：「跟著講」選「看全文」，約 4 分鐘。看著講順了，才改成「只看中文」。接著背 3 張新的，加上到期要複習的，看中文先說出聲再翻。最後把卡住的那幾段連起來再講一次。', '背散文的實驗：整篇一起背的，比一句一句背的少重複幾次，幾個月後也留得多（1913，只有一位受試者）。2026 年用外語講故事的實驗結果一樣：整篇練的人進步比較多，說得比較快，尤其是講同一篇的時候。'],
    ['早上 8 分鐘', '先不看，回想昨晚那 3 張，再把整篇講一遍，記一下順不順。時間不夠，就從中間或結尾挑一段。', '一次連講很多遍不划算：同一個故事連講六遍的人，講得變慢，也更常重複自己的話。早晚分開講比較好。背外語單字的實驗也發現，睡過一覺再背，要重背的次數少約一半。'],
    ['卡在兩段中間', '從前一段的最後一句開始，直接連到下一段，中間不停。', '這是背古蘭經的人和音樂家的經驗，還沒找到實驗比較過。'],
    ['講給一個人聽，要出聲', '心裡想著「我要說服他」，不要死背字，也不要只在腦中默念。', '帶著目的講給人聽，記得 60%，死背的 50%（演員的方法，大學生做的實驗）。背定義的實驗裡，把答案真的寫出來，也比只在心裡想記得多。'],
    ['同一題先講順', '不看也順了，再換題目。', '口說實驗裡，同一篇連講三輪的人，流利度後來還在；每次換題目的人，沒有留住。'],
    ['怎樣算熟', '一張卡有三天都是一次就講對，才算熟（亮綠點）。整篇則是一邊做家事一邊講，不會斷。', '學生練外語句子的實驗：只有一天全對的人，兩週後還記得，兩個月後就掉很多；有三天全對的人，兩個月後還是接近滿分（2026）。做家事那招是 TED 講者的經驗。'],
  ],
  r: ['忘了順序，就走一遍你家（寫作第三題、口說三）', [['門口', '大家在吵什麼'], ['玄關', '兩種看法'], ['沙發', '我的立場'], ['廚房', '第一點'], ['餐桌', '第二點'], ['浴室', '另一面、怎麼解決'], ['陽台', '結論']], '斷掉就跳到下一站繼續講，不用從頭來。人很會記位置，所以用位置記順序；句子本身，還是要靠說出聲。'],
};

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
  const LES = { 1: '2026-12-02', 2: '2026-12-14', 3: '2026-12-22' }, last = {};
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

/* ── 💬 口說三：開頭結尾 → 連接詞 → 分界線 → 論點句型 → Lucas 範文 → Lucas 論點 ── */
{
  const C = (id, z, fr, tip) => ({ id, z, fr, tip: tip || '' });
  const groups = [];
  groups.push({ id: 't3e', name: '萬用開頭結尾', hint: '藍字換成這一題的內容，其他照背', cards: T3P.ends.map(q => C('t3:' + q.id, q.z, q.fr)) });
  /* 連接詞跟 mock_t3path.js 的 CN／CU 同一套（12-14 起跟模板統一） */
  groups.push({ id: 't3c', name: '連接詞', hint: '正反兩面：Tout d\'abord → De plus → Cependant → Par ailleurs；選一邊：Tout d\'abord → Ensuite → Enfin',
    cards: [["Tout d'abord", '首先（第一點）'], ['De plus', '而且（第二點）'], ['Cependant', '不過（轉到另一邊）'], ['Par ailleurs', '另外（另一邊第二點）'], ['Ensuite', '接著（選一邊的第二點）'], ['Enfin', '最後（選一邊的第三點）']]
      .map(([f, z]) => C('t3c:' + f, z, f)) });
  /* 舉例公式：跟寫作第三題模板第 5 步同一句。第一句＝Lucas 範文句型，第二句和例句是 Claude 寫的 ✏️ */
  groups.push({ id: 't3x', name: '舉例公式', hint: '每個論點後面都用這兩句。題目換了，就換主角：一個人、孩子、公司、國家', cards: [
    ['例如，一個…的人可以…。這讓他能夠…。（好處）', 'Par exemple, une personne qui ‹做什麼› peut ‹結果›. Cela lui permet de ‹好處›.', 'peut 和 de 後面都接原形動詞。lui 不分男女。'],
    ['例如，一個…的人可能…。這讓他沒辦法…。（壞處）', 'Par exemple, une personne qui ‹做什麼› peut ‹不好的結果›. Cela l’empêche de ‹做不到什麼›.', 'l’ 不分男女。'],
    ['例如，騎車上班的人可以每天運動。這讓他保持健康。', 'Par exemple, une personne qui va au travail à vélo peut faire du sport tous les jours. Cela lui permet de rester en bonne santé.', '✏️'],
    ['例如，在家自學的孩子可能覺得孤單。這讓他交不到朋友。', 'Par exemple, un enfant qui étudie à la maison peut se sentir seul. Cela l’empêche de se faire des amis.', '✏️ 主角換成孩子。seul 跟 un enfant 配合'],
    ['例如，允許午睡的公司可以減少員工的疲勞。這讓公司提升效率。', 'Par exemple, une entreprise qui autorise la sieste peut réduire la fatigue des employés. Cela lui permet d’améliorer la productivité.', '✏️ 主角換成公司'],
    ['例如，辦大型比賽的國家可能花太多錢。這讓國家沒辦法投資教育。', 'Par exemple, un pays qui organise une grande compétition peut dépenser trop d’argent. Cela l’empêche d’investir dans l’éducation.', '✏️ 主角換成國家'],
  ].map(([z, fr, tip], i) => C('t3x:' + i, z, fr, tip)) });
  groups.push({ id: 't3cut', name: '看情況：分界線', hint: '答「看情況」時，選一條線把兩邊分開', cards: T3P.tpl.cut.map((c, i) => C('t3cut:' + i, c.n + '　' + c.z, c.fr.replace(/…/g, '‹…›'))) });
  /* Lucas 論點：有「完整一篇」的題（t3path 的 full）用那邊補完整的句子和中文。⛔ 那邊的例子是 Claude 編的，不放；例子用 Lucas 範文（essays） */
  const TM = require(SRC + 'pocket_t3map.js'), PT = {};
  T3.items.forEach(it => { const full = (T3P.items.find(x => x.id === it.id) || {}).full || []; it.sides.forEach((s, si) => { const F = full.filter(f => f.s === si); s.pts.forEach((p, pi) => {
    const k = it.id + ':' + si + ':' + pi, f = F[pi]; if (!p.fr || !p.zh) return;
    PT[k] = C('t3l:' + k, TM.zh[k] || (f ? f.z : p.zh), f ? f.fr.replace(/ \/ /g, ' ').replace(/^~/, '') : p.fr);
    if (TM.fix[k]) { PT[k].fr = TM.fix[k][0]; PT[k].tip = TM.fix[k][1]; }
  }); }); });
  const theme = (k, s) => ((TM.map[k] || {})[s] || []).map(id => { if (!PT[id]) throw new Error('口說三主題對照找不到：' + id); return PT[id]; })
    .concat(TM.more.filter(m => m[0] === k && m[1] === s).map(m => C('t3m:' + m[2].slice(0, 30), m[3], m[2]))).map(c => Object.assign({}, c, { z: (s === '+' ? '👍 ' : '👎 ') + c.z }));
  Object.entries(T3P.core).forEach(([k, n]) => {
    const cards = ['+', '-'].flatMap(s => (T3P.all[s + k] || []).map(q => C('t3:' + q.id, (s === '+' ? '👍 ' : '👎 ') + q.z, q.fr, /…/.test(q.fr) ? '藍色的…換成這一題的主題' : '')).concat(theme(k, s)));
    if (cards.length) groups.push({ id: 't3k' + k, name: '論點：' + n, sub: '論點句型', hint: '', cards });
  });
  TM.essays.forEach(([n, how, rows]) => groups.push({ id: 't3e:' + n, name: '範文：' + n, sub: 'Lucas 範文，照講的順序', hint: how, cards: rows.map(([use, z, fr, , tip]) => Object.assign(C('t3e:' + fr.slice(0, 40), z, fr, tip), { use })) }));
  const cats = {};
  T3.items.forEach(it => it.sides.forEach((s, si) => s.pts.forEach((p, pi) => {
    const k = it.id + ':' + si + ':' + pi; if (!PT[k]) return;
    (cats[it.cat] = cats[it.cat] || []).push(PT[k]);
  })));
  Object.entries(cats).forEach(([c, cards]) => groups.push({ id: 't3l:' + c, name: 'Lucas 論點：' + c, sub: 'Lucas 論點', cards }));
  secs.push({ id: 't3', how: HOW, em: '💬', name: '口說三',
    note: '考場結構（Lucas 12-02 課）：開頭先引題 → 一正一反、各兩個論點 → 結尾，講滿 4 分半；時間不夠就加例子。考官追問時，一句話回答再拉回來。\n第 2 課：先看題目決定結構；四點不用平均講，主力那一點講長，其他三點講短。',
    groups });
}

/* ── ✍️ 寫作：一句話＋這句出現的文法（pocket_writing.js）。範文兩句配筆記一句，混成一條，不分主題 ── */
{
  const W = require(SRC + 'pocket_writing.js'), strip = x => x.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();
  /* 筆記句的中文從 french_notes.html 撈；法文對不上就停（筆記改過要一起改） */
  const NOTES = {}, re = /<li><span class="fr">(.*?)<\/span><span class="zh">(.*?)<\/span>/g, src = fs.readFileSync(path.join(ROOT, 'french_notes.html'), 'utf8'); let m;
  while ((m = re.exec(src))) NOTES[strip(m[1])] = strip(m[2]);
  const card = (use, z, fr, g) => { const t = fr.replace(/[{}]/g, ''); return { id: 'wg:' + t.slice(0, 40), use, z, fr, gr: g }; };
  const A = W.model.map(([use, z, fr, g]) => card(use, z, fr, g));
  const B = W.notes.map(([fr, g]) => { const z = NOTES[fr.replace(/[{}]/g, '')]; if (!z) throw new Error('筆記找不到這句：' + fr); return card('', z, fr, g); });
  const cards = []; while (A.length || B.length) cards.push(...A.splice(0, 2), ...B.splice(0, 1));
  const core = W.core.map(h => { const c = cards.filter(x => x.fr.replace(/[{}]/g, '').startsWith(h)); if (c.length !== 1) throw new Error('核心句對到 ' + c.length + ' 句：' + h); return c[0]; });
  const rest = cards.filter(c => !core.includes(c));
  const topics = W.topics.map(T => ({ t: T.t, n: T.n, s: T.s.map(([i, d]) => { if (!core[i - 1]) throw new Error('題目對到不存在的核心句：' + T.n); return { c: core[i - 1].id, d }; }) }));
  core.forEach(c => { c.on = topics.filter(T => T.s.some(x => x.c === c.id)).map(T => T.n.replace(/（.*）/, '')); if (!c.on.length) throw new Error('核心句沒有配到題目：' + c.fr); });
  /* 📝 三題模板（pocket_tpl.js）：畫面和背誦卡同一份來源。w 的第三格 1＝✏️（Lucas 單字庫和 Excel 都找不到原字）
     xlsx_all.txt＝Excel 全部文字，換新版 Excel 時重倒一次（python openpyxl 逐格寫出） */
  const LW = path.join(ROOT, 'assets/tcf/lucas/web'), nm = x => x.toLowerCase().replace(/['’]/g, '’').replace(/(^|[ ’])(mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leurs?)(?= )/g, '$1#').replace(/\s+/g, ' ');
  const LU = nm(fs.readFileSync(path.join(LW, 'core.txt'), 'utf8') + ' ' + fs.readFileSync(path.join(LW, 'xlsx_all.txt'), 'utf8'));
  const own = w => !LU.includes(nm(w).replace(/^((des|de|une?|l[ea]|les|tous|très|à|on) |[ld]’)+/, ''));
  const tasks = JSON.parse(JSON.stringify(require(SRC + 'pocket_tpl.js').tasks)), elide = x => x.replace(/(^|[ >’<])(de|que|ne|je|me|te|se)(>?) (<?‹?)(?=[aeiouyhàâéèêîô])/gi, (m, a, b, c, d) => a + b.slice(0, -1) + '’' + c + d);
  const pen = T => [...(T.angles || []), ...(T.more || []), ...(T.bad || [])].forEach(a => a.slice(1).forEach(q => { if (q.length < 3 && own(q[0])) q.push(1); }));   /* 方向裡補的片語也標 ✏️ */
  tasks.forEach(pen);
  /* 小格在卡片上直接放最常用的那個字（藍色），下面列出可以換成什麼：一張卡就涵蓋各種題目 */
  const mini = T => { const f = t => t.replace(/‹(.*?)›/g, (z, k) => ((T.blanks[k] || {}).mini ? `‹${T.blanks[k].d}›` : z));
    f.z = t => t.replace(/‹(.*?)›/g, (z, k) => { const b = T.blanks[k]; return b && b.mini ? b.w.find(w => w[0] === b.d)[1].replace(/（.*?）/g, '') : / 短$/.test(k) ? (k[0] === '分' ? '〔這一邊〕' : '〔另一邊〕') : `〔${k}〕`; });
    f.alt = t => [...t.matchAll(/‹(.*?)›/g)].map(q => T.blanks[q[1]]).filter(b => b && b.mini).map(b => `換字：${b.d} → ${b.w.filter(w => w[0] !== b.d).map(w => `${w[0]}（${w[1].replace(/（.*/, '')}）`).join('、')}\n`).join(''); return f; };
  const tgs = tasks.map(T => {
    Object.values(T.blanks).forEach(b => (b.w || []).forEach(w => { if (w.length < 3 && own(w[0])) w.push(1); }));
    const at = n => T.name + '　' + n, show = mini(T), cards = T.steps.filter(x => !x.nocard).map((x, i) => ({ id: 'tq:' + T.id + ':' + x.n, lv: 0, use: at((i + 1) + ' ' + x.n), z: show.z(x.z), fr: show(x.f).replace(/[⟦⟧]/g, ''), tip: show.alt(x.f) + (x.star ? '⭐ ' + x.star : '') + (x.ex ? '\n例：' + x.ex[0] + '\n' + x.ex[1] : '') }));
    /* 一個方向一張：四個片語一起背，理由和例子都用它 */
    (T.angles || []).filter(a => !(T.more || []).some(q => q[0] === a[0])).forEach(a => cards.push({ id: 'tq:dir:' + a[0], lv: 1, use: '第三題　理由：' + a[0], z: a.slice(1).map((q, i) => ['好處', '例子先怎樣', '結果'][i] + '：' + q[1]).join('　'), fr: a.slice(1).map(q => q[0]).join('. '), tip: 'Ensuite, c’est l’une des meilleures façons de ①. Par exemple, une personne qui … ②, ce qui l’aide à ③.' }));
    return { id: 'wt:' + T.id, name: T.name + '模板', unit: '張', run: [T.id], cards };
  });
  const stuck = W.t3words.map(([st, z, fr, tip, src]) => ({ id: 'ww:' + fr.slice(0, 40), lv: 1, z, fr, tip: tip + (src === 'L' ? '' : ' ✏️'), use: '用在：' + st }));
  /* 法文一定要跟 Excel「T3 句型结构参考」原句一樣，對不上就停 */
  const XL = fs.readFileSync(path.join(LW, 'xlsx_all.txt'), 'utf8').replace(/’/g, "'");
  const frames = W.frames.map(([use, z, fr, tip]) => { if (!XL.includes(fr.replace(/’/g, "'"))) throw new Error('句型表找不到這句：' + fr); return { id: 'wf:' + fr.slice(0, 40), lv: 2, use, z, fr, tip: tip || '' }; });
  { const seen = {}; tgs.forEach(g => g.cards.forEach(c => { if (seen[c.id]) throw new Error('背誦卡重複：' + c.id); seen[c.id] = 1; })); }
  /* 💬 口說三模板（pocket_tpl_o3.js）：跟寫作一樣的句子不再出卡；其他組變成「不用背」的參考 */
  { const O = JSON.parse(JSON.stringify(require(SRC + 'pocket_tpl_o3.js').o3)), S3 = secs.find(s => s.id === 't3');
    Object.values(O.blanks).forEach(b => (b.w || []).forEach(w => { if (w.length < 3 && own(w[0])) w.push(1); })); pen(O);
    const show = mini(O);
    const cards = O.steps.filter(x => !x.same).map(x => ({ id: 'to:' + x.n, lv: !x.only || x.only.includes('f') ? 0 : 2, use: '口說三　' + x.n, z: show.z(x.z), fr: show(x.f), tip: (x.only === 'vo' ? '' : show.alt(x.f)) + (x.tip || '') }));
    /* 換問法只換幾段字，一種問法一張；核心先背，說法題（約六成）接著，其他之後 */
    O.swaps.forEach(([m, lv, n, z, fr, tip]) => cards.push({ id: 'to:swap:' + m, lv, use: '口說三　換問法：' + n, z, fr, tip }));
    const have = new Set(tasks.find(t => t.id === 't3').angles.slice(0, 6).map(a => a[0]));   /* 後三個（時間、新事物、自由）的卡放口說三 */
    const dir = (a, s) => ({ id: 'to:' + s + a[0], lv: 1, use: '口說三　' + (s === '+' ? '好處：' : '壞處：') + a[0], z: a.slice(1).map((q, i) => ['論點', '為什麼', '例子', '所以'][i] + '：' + q[1]).join('　'), fr: a.slice(1).map(q => q[0]).join('. '), tip: (s === '+' ? 'Cela permet de ①. En effet, ②. Par exemple, … peut ③, ce qui l’aide à ④.' : 'Cela peut ①, puisque ②. … elle risque de ③, ce qui l’empêche de ④.') + (a.slice(1).some(q => q[2]) ? '\n✏️ 補的：' + a.slice(1).filter(q => q[2]).map(q => q[0]).join('、') : '') });
    S3.flat = 1; S3.tasks = [O]; S3.groups.forEach(g => { g.look = 1; });
    const sto = (O.steps.find(x => x.stories) || {}).stories || [];   /* 12-18 口說島的經驗升到 B2：整段照背 */
    S3.groups.unshift({ id: 'to', name: '兩邊都講＋說法題', unit: '張', run: ['o3:f', 'o3:c'], cards: cards.filter(c => c.lv < 2) }, { id: 'to2', name: '其他三種問法（之後再背）', unit: '張', run: ['o3:v', 'o3:o', 'o3:p'], cards: cards.filter(c => c.lv === 2) }, { id: 'tos', name: '我的經驗（B2 版）', unit: '段', cards: sto.map(q => ({ id: 'tos:' + q[0], lv: 2, use: '口說三　我的經驗：' + q[1], z: q[3], fr: q[2], tip: '出自' + q[4] + '，內容是你自己講的，只升了文法' })) }, { id: 'tod', name: '好處和壞處的方向', unit: '張', cards: O.angles.filter(a => !have.has(a[0])).map(a => dir(a, '+')).concat(O.bad.map(a => dir(a, '-'))) });
    S3.note = '五種問法共用同一套句子，只換幾個字。打開模板，照題目的法文選一種，字就會換好。\n每一點都是：論點 → 為什麼 → 例子。第一點講最久，加一個自己的經驗。\n很多句子跟寫作是同一套，背過的不用再背。'; }
  secs.push({ id: 'w', how: HOW, em: '✍️', name: '寫作', flat: 1, topics, tasks, note: '每題只有一篇，換題目只換藍色的字，句子不變。背完打開模板寫寫看，同一題順了再換題目。要背的順序已經排好。',
    groups: [...tgs, { id: 'ww', name: '我卡住過的字', look: 1, cards: stuck }, { id: 'wf', name: 'Lucas 句型表：模板裡沒用到的', look: 1, cards: frames }, { id: 'wc', name: '範文句子和文法', look: 1, cards: core.concat(rest) }] });
}

/* ── 🗓 下堂 Lucas 課（pocket_class.js）：口說二 4 個狀況的問句、口說三的論點卡（用模板真正的填字函式組，跟整篇同一句） ── */
{
  const CL = require(SRC + CLASSF), until = Math.floor(Date.parse(CL.day + 'T00:00:00Z') / 864e5), S2 = secs.find(s => s.id === 't2'), S3 = secs.find(s => s.id === 't3'), T = S3.tasks[0];
  /* 🛎 上課看著問：同一批句子，照問的順序排成一頁（12-22 Owen：「我可以看著問的那種 仿造口說三」） */
  S2.ask = { name: CL.name, list: CL.t2.map(([n, q, o]) => { if (o.g.reduce((a, x) => a + x[1], 0) !== q.length) throw new Error('口說二分段的句數不對：' + n); let k = 0; return { n: n.replace(/（.*?）$/, ''), who: o.who, g: o.g.map(([t, c]) => [t, q.slice(k, k += c)]), old: o.old }; }) };
  { const AD = require(SRC + 'pocket_t2add.js'), mk = ([z, fr, tip]) => ({ id: 't2a:' + fr.replace(/[‹›]/g, '').slice(0, 50), z, fr, tip }); S2.groups.find(g => g.id === 't2s0').cards.push(...AD.rent.map(mk)); const at = S2.groups.findIndex(g => g.sub === '想知道'); S2.groups.splice(at, 0, { id: AD.group.id, name: AD.group.name, sub: '狀況', hint: AD.group.hint, last: 0, cards: AD.group.cards.map(mk) }); }
  S2.groups.unshift(...CL.t2.map(([n, q], i) => ({ id: 'lc2' + CL.day + i, name: n, sub: CL.name, until, cards: q.map(([z, fr, tip]) => ({ id: 'lc:' + fr.slice(0, 50), z, fr, tip: tip || '' })) })));
  const h = fs.readFileSync(path.join(ROOT, 'pocket.html'), 'utf8');
  const { tplLine, stepsOf, fillLine, stepZh, sideT } = new Function('sec', 'D', h.slice(h.indexOf('const zhOf ='), h.indexOf('const tfmt =')) + h.slice(h.indexOf('const bare ='), h.indexOf('const tplParas =')) + ';return { tplLine, stepsOf, fillLine, stepZh, sideT }')(() => ({ tasks: [T] }), {});
  T.lineZh = Object.assign({}, T.lineZh, CL.zh);
  CL.t3.forEach(t => Object.entries(t.w).forEach(([k, [f, z]]) => { if (!T.blanks[k]) throw new Error('口說三沒有這格：' + k); T.lineZh[f] = z; }));
  T.ready = { name: CL.name, until, w: CL.t3.map(t => [t.n, t.m, Object.fromEntries(Object.entries(t.w).map(([k, v]) => [k, v[0]])), t.sd || '', t.cb || 0, t.own || 0]) };
  const gr = CL.t3.filter(t => !t.same).map((t, i) => { const st = { a: {}, w: {}, sd: { [t.m]: t.sd }, cb: { [t.m]: t.cb } }, key = (t.g || t.n) + (t.sd ? '（反方）' : ''), T1 = sideT(T, st, t.m); Object.entries(t.w).forEach(([k, v]) => { st.w['o3:' + t.m + ':' + k] = v[0]; });
    const P = [['好處一', '第一點：論點和為什麼', '第一點：例子'], ['好處二', '第二點'], ['壞處一', '另一面第一點'], ['壞處二', '另一面第二點']];
    return { id: 'lc3' + CL.day + i, name: CL.name + '：' + (t.g || t.n), unit: '張', until, cards: P.map(([n, ...ns]) => { const xs = ns.map(q => stepsOf(T1, t.m, st).find(x => x.n === q));
      return { id: 'lc:' + key + ':' + n, lv: 0, use: key + '　' + (t.sd ? { 好處一: '我的理由一', 好處二: '我的理由二', 壞處一: '承認對方一', 壞處二: '承認對方二' }[n] : n), z: xs.map(x => stepZh(T1, x, st, t.m)).join(''), fr: xs.map(x => fillLine(T1, tplLine(T1, x, st, t.m), st, t.m).replace(/‹([^›\u0001]*)\u0001.*?›/g, '‹$1›')).join(' '), tip: '' }; }) }; });
  S3.groups.unshift(...gr);
}

/* ── 📖 模板卡下面的完整例句（pocket_ex.js）：用 pocket.html 真正的填字函式組，跟整篇同一句 ── */
{
  const EX = require(SRC + 'pocket_ex.js'), S3 = secs.find(s => s.id === 't3'), O = S3.tasks[0], W = secs.find(s => s.id === 'w');
  const h = fs.readFileSync(path.join(ROOT, 'pocket.html'), 'utf8');
  const { tplLine, stepsOf, fillLine, stepZh, vow, sideT, skipOpt } = new Function('sec', 'D', h.slice(h.indexOf('const zhOf ='), h.indexOf('const tfmt =')) + h.slice(h.indexOf('const bare ='), h.indexOf('const tplParas =')) + ';return { tplLine, stepsOf, fillLine, stepZh, vow, sideT, skipOpt }')(() => ({ tasks: [O] }), {});
  const cut = x => x.replace(/‹([^›\u0001]*)\u0001.*?›/g, '‹$1›').replace(/[⟦⟧]/g, '');
  const make = (T, m, e, names) => {
    const st = { a: {}, w: {}, sd: { [m]: e.sd }, cb: { [m]: e.cb } }, C = sideT(Object.assign({}, T, { lineZh: Object.assign({}, T.lineZh) }), st, m);
    Object.entries(e.w).forEach(([k, [f, z]]) => { if (!T.blanks[k]) throw new Error('例句：沒有這格 ' + T.id + ' ' + k); st.w[T.id + ':' + m + ':' + k] = f; C.lineZh[f] = z; });
    (e.a || []).forEach((n, i) => { st.a[i + 1] = T.angles.findIndex(a => a[0] === n); });
    const xs = names.map(n => { const x = stepsOf(C, m, st).find(x => x.n === n); if (!x) throw new Error('例句：沒有這步 ' + T.id + m + ' ' + n); return x; });
    return { n: e.n, z: xs.map(x => stepZh(C, x, st, m)).join('').replace(/([\u4e00-\u9fff]) (?=[\u4e00-\u9fff])/g, '$1'), fr: xs.map(x => cut(fillLine(C, tplLine(C, x, st, m), st, m))).join(' ') };
  };
  /* 🎬 跟著講：老師的論點＝下堂課那幾題（T.ready），整理好的＝另外三種問法各一篇 */
  O.samples = ['v', 'o', 'p'].map(m => { const e = EX.o3[m]; O.lineZh = Object.assign({}, O.lineZh); Object.values(e.w).forEach(([f, z]) => { O.lineZh[f] = O.lineZh[f] || z; }); return [e.n, m, Object.fromEntries(Object.entries(e.w).map(([k, v]) => [k, v[0]]))]; });
  const all = [...W.groups, ...S3.groups].flatMap(g => g.cards), put = (c, x) => { if (/[‹〔][\u4e00-\u9fff]|undefined/.test(x.fr + x.z) || /[a-zà-ÿ]{4}/.test(x.z.replace(/Victor/g, ''))) throw new Error('例句沒填滿：' + c.id + '\n' + x.fr + '\n' + x.z); c.x = x; };
  const dz = (a, i) => a[i][1];
  all.forEach(c => { let q;
    if ((q = c.id.match(/^tq:(t[123]):(.*)$/))) { const T = W.tasks.find(t => t.id === q[1]); put(c, make(T, 'f', EX[q[1]], [q[2]])); c.tip = c.tip.replace(/\n?例：[\s\S]*$/, '').trim(); }
    else if ((q = c.id.match(/^tq:dir:(.*)$/))) { const a = W.tasks.find(t => t.id === 't3').angles.find(a => a[0] === q[1]), p = EX.dir[q[1]]; put(c, { n: '接成一段', fr: vow(`<Ensuite, c’est l’une des meilleures façons de> ‹${a[1][0]}›. <Par exemple>, ‹${p[0]}› <qui> ‹${p[1]}› ‹${a[2][0]}›, <ce qui l’aide à> ‹${a[3][0]}›.`), z: `接著，這是${dz(a, 1)}最好的方法之一。例如，${p[2]}，${dz(a, 2)}，這幫他${dz(a, 3)}。` }); }
    else if ((q = c.id.match(/^to:([+-])(.*)$/))) { const pos = q[1] === '+', a = (pos ? O.angles : O.bad).find(a => a[0] === q[2]), p = EX[q[1]][q[2]];
      put(c, { n: '接成一段', fr: vow(pos ? `<Cela permet de> ‹${a[1][0]}›. <En effet>, ‹${a[2][0]}›. <Par exemple, une personne qui> ‹${p[0]}› <peut> ‹${a[3][0]}›, <ce qui l’aide à> ‹${a[4][0]}›.` : `<Cela peut> ‹${a[1][0]}›, <puisque> ‹${a[2][0]}›. <Prenons l’exemple d’une personne qui> ‹${p[0]}› <: elle risque de> ‹${a[3][0]}›, <ce qui l’empêche de> ‹${a[4][0]}›.`),
        z: pos ? `這可以${dz(a, 1)}。確實，${dz(a, 2)}。例如，${p[1]}，可以${dz(a, 3)}，這幫她${dz(a, 4)}。` : `這可能${dz(a, 1)}，因為${dz(a, 2)}。拿${p[1]}來說：她可能會${dz(a, 3)}，這讓她沒辦法${dz(a, 4)}。` }); }
    else if ((q = c.id.match(/^to:swap:(.)$/))) put(c, make(O, q[1], EX.o3[q[1]], EX.swap[q[1]]));
    else if (c.id === 'to:我的經驗') { const s = all.find(y => y.id === 'tos:' + EX.story); c.x = { n: '你自己的經驗，可以整段換進來', z: s.z, fr: s.fr }; }
    else if ((q = c.id.match(/^to:(.*)$/))) { const x = O.steps.find(y => y.n === q[1]), m = !x.only || x.only.includes('f') ? 'f' : x.only[0]; put(c, make(O, m, EX.o3[m], [q[1]])); }
  });
  /* 🀄 先看中文（pocket_zh.js）：口語中文是人工寫的，法文照樣用模板組，兩邊一定對得上 */
  { const ZH = require(SRC + 'pocket_zh.js'), CL = require(SRC + CLASSF);
    const one = (T, m, e, z0, src) => { const own = z0.same ? src[z0.same] : {}, kw = Object.assign({}, ZH.key[z0.same || e.n], z0.same ? { 點題: '鄉下比城市愜意？' } : {}), st = { a: {}, w: {}, sd: { [m]: e.sd }, cb: { [m]: e.cb } }, C = sideT(T, st, m); Object.entries(e.w).forEach(([k, v]) => { st.w[T.id + ':' + m + ':' + k] = v[0]; });
      const xs = stepsOf(C, m, st).filter(x => !x.sign && !skipOpt(C, x, st, m)).sort((a, b) => a.p - b.p);
      const s = xs.map(x => { const z = z0[x.n] || own[x.n]; if (!z) throw new Error('先看中文：' + e.n + ' 少了這一步的中文 ' + x.n); const f = make(T, m, e, [x.n]); if (/[‹〔][\u4e00-\u9fff]|undefined/.test(f.fr)) throw new Error('先看中文：法文沒填滿 ' + e.n + ' ' + x.n); return [x.n, z, f.fr, x.p, kw[x.n] || '']; });
      const bad = Object.keys(kw).filter(k => !xs.some(x => x.n === k)); if (bad.length || !Object.keys(kw).length) throw new Error('先看中文：關鍵字的段名對不上 ' + e.n + ' ' + bad);
      return Object.assign({ n: e.n, s }, e.sd ? { sd: e.sd } : {}); };
    S3.zh = { ends: ZH.ends, diff: ZH.diff, frame: ZH.t3.frame, list: [...CL.t3.map(t => Object.assign(one(O, t.m, t, ZH.t3.essays[t.n] || {}, ZH.t3.essays), { g: CL.name })), ...['v', 'o', 'p'].map(m => Object.assign(one(O, m, EX.o3[m], ZH.t3.essays[EX.o3[m].n] || {}, ZH.t3.essays), { g: '其他三種問法' }))] };
    const x = ZH.w.extra, wt = id => W.tasks.find(t => t.id === id);
    W.zh = { diff: ZH.diff, frame: ZH.w.frame, list: [['t1', 'f', EX.t1], ['t2', 'f', EX.t2], [x.t, x.m, x], ['t3', 'f', EX.t3]].map(([id, m, e]) => Object.assign(one(wt(id), m, e, ZH.w.essays[e.n] || {}, ZH.w.essays), { g: wt(id).name })) }; }
  /* 背誦卡的中文也用同一份口語中文 */
  { const ZH = require(SRC + 'pocket_zh.js'), CL = require(SRC + CLASSF), E3 = ZH.t3.essays;
    all.forEach(c => { let q;
      if ((q = c.id.match(/^tq:(t[123]):(.*)$/))) { const z = (ZH.w.essays[EX[q[1]].n] || {})[q[2]]; if (z) c.x.z = z; }
      else if ((q = c.id.match(/^to:(.*)$/))) { const x = O.steps.find(y => y.n === q[1]); if (x) { const m = !x.only || x.only.includes('f') ? 'f' : x.only[0], z = (E3[EX.o3[m].n] || {})[x.n]; if (z) c.x.z = z; } }
      else if ((q = c.id.match(/^lc:(.*):(好處一|好處二|壞處一|壞處二)$/))) { const t = CL.t3.find(t => (t.g || t.n) + (t.sd ? '（反方）' : '') === q[1]), z = { 好處一: ['第一點：論點和為什麼', '第一點：例子'], 好處二: ['第二點'], 壞處一: ['另一面第一點'], 壞處二: ['另一面第二點'] }[q[2]].map(n => E3[t.n][n]); c.z = z.join(''); } }); }
  const miss = all.filter(c => /^(tq|to):/.test(c.id) && !c.x); if (miss.length) throw new Error('沒有例句：' + miss.map(c => c.id));
}

/* ── 輸出 ── */
const leak = JSON.stringify(secs);
[...T2.sits.map(s => s[1]), ...Object.values(T2.topics).map(t => t.fr), ...T3.items.map(t => t.fr)].forEach(q => {
  if (q && q.length > 25 && leak.includes(q.slice(0, 40))) throw new Error('⛔ 考題原文混進來了：' + q.slice(0, 60));
});
/* 這堂課的原題：Owen 要上課照著念，明確放行，所以在外漏檢查之後才加。口袋要登入才看得到，⛔ ai_build 不要印 qs */
secs.find(s => s.id === 't2').gpt = require(SRC + 'pocket_t2gpt.js');   /* 口說二給 ChatGPT 的帶法 */
{ const CL = require(SRC + CLASSF), S3 = secs.find(s => s.id === 't3'); CL.t3.forEach(t => { if (!(CL.qs || {})[t.n]) throw new Error('這堂課少了原題：' + t.n); }); S3.qs = CL.qs; S3.hear = require(SRC + 'pocket_hear.js'); S3.hearcmp = S3.hear.cmp; S3.hearck = S3.hear.ck; S3.hearrs = S3.hear.rs; }
const n = secs.map(s => s.name + ' ' + s.groups.reduce((a, g) => a + g.cards.length, 0) + ' 張／' + s.groups.length + ' 組').join('；');
const out = `/* 自動產生：node tools/pocket_build.js（${new Date().toISOString().slice(0, 10)}）⛔ 不要手改。資料跟模考頁同一份來源，不含考題原文 */\nwindow.POCKET=${JSON.stringify({ built: new Date().toISOString().slice(0, 10), secs, gloss: require(SRC + 'pocket_gloss.js'), dict: fs.existsSync(SRC + 'pocket_dict.js') ? require(SRC + 'pocket_dict.js') : {} })};\n`;
fs.writeFileSync(path.join(PK, 'data.js'), out);
require('./ai_build.js')();   /* 💬 給 ChatGPT 的全文，口袋裡一鍵複製 */
console.log('assets/tcf/pocket/data.js 寫好了（還沒上傳）：' + n + '，' + Math.round(out.length / 1024) + ' KB');
