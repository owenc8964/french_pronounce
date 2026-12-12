/* ══ 🧭 口說二「問句脈絡」（2026-12-10）══
   Owen：「希望看完之後腦中是自帶脈絡，中文的問題可以翻譯，心中有想問的可以走那個詳細的脈絡直接問出來」
         「可以在那個脈絡圖下做實際演練嗎？問一個問題，走脈絡（選路徑），得出答案」「分門別類的單字呢」
         「我以為要盡量在這個環節做開放式問句」→ 主幹＝開放式，是非題只是確認／追問的支線
         「T2 沒有一定要照他的句子，但還是要保持自然順暢，然後標注這是你生成的」
   路徑：① 中文裡是哪一種（什麼／多少／怎麼…）→ ② 那一種的開頭（整塊背）→ ③ 這句屬於哪一塊 → ④ 要問的東西
   ⛔ 這個檔公開：只有開頭模板（通用文法）和介面；題目在 assets/tcf/exam/lucas/t2path.js（不進 git，tools/lucas_t2path_build.js 產生）
   組出來的句子跟 Lucas 原句一樣就標「＝Lucas 原句」，不一樣就標「✏️ Claude 照路徑組的」並附 Lucas 原本的問法
   三層出口：✓ 會了（不刪，久一點才出）／⏭ 這題跳過（今天不再出、不計分）／今天先不要
   哪一種常選錯，那一種就多出（Owen：一直有題、往卡住的地方傾斜）
   進度只存 tcfmock_t2path*（mock.html 不載入雲端同步） */
(function () {
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const K = 'tcfmock_t2path', K_KNOWN = K + '_known', K_DAY = K + '_day', K_MODE = K + '_mode', K_TOPIC = K + '_topic';
const vowel = s => /^[aeiouyhâàéèêëîïôûœ]/i.test(s);

/* ── 開頭（通用文法，不是 Lucas 的內容）──
   slot：def＝le/la/les＋名詞（要知道陰陽性單複數）／bare＝不加冠詞的名詞／indef＝un/une/des＋名詞／inf＝動詞原形／cl＝一句話 */
const OPS = {
  Q1: { slot: 'def', show: 'Quel(le) est… ／ Quel(le)s sont…', hint: '問「是什麼、是哪個」：後面接 le／la／les＋名詞，Quel 跟著名詞變（陽 Quel、陰 Quelle、複數加 s）',
        pre: gn => ({ ms: 'Quel est ', fs: 'Quelle est ', mp: 'Quels sont ', fp: 'Quelles sont ' })[gn] },
  Q2: { slot: 'bare', show: "Qu'est-ce qu'il y a comme…", hint: '問「有哪些（種類）」：comme 後面直接接名詞，不加冠詞', pre: () => "Qu'est-ce qu'il y a comme " },
  C1: { slot: 'def', show: 'Combien coûte(nt)…', hint: '多少錢', pre: gn => /p$/.test(gn) ? 'Combien coûtent ' : 'Combien coûte ' },
  C2: { slot: 'bare', show: 'Il y a combien de…', hint: '多少個（數量）：de 後面接名詞複數，不加冠詞', pre: (gn, th) => vowel(th) ? "Il y a combien d'" : 'Il y a combien de ' },
  C3: { slot: 'def', show: 'Combien de temps dure(nt)…', hint: '多久（時間長度）', pre: gn => /p$/.test(gn) ? 'Combien de temps durent ' : 'Combien de temps dure ' },
  M1: { slot: 'inf', show: 'Comment on fait pour…', hint: '怎麼做、怎麼去：後面接動詞原形', pre: () => 'Comment on fait pour ' },
  E1: { slot: 'def', show: 'Comment est ／ Comment sont…', hint: '「…怎麼樣」：請對方描述、評價', pre: gn => /p$/.test(gn) ? 'Comment sont ' : 'Comment est ' },
  O1: { slot: 'def', show: 'Où se trouve(nt)…', hint: '某個東西在哪裡', pre: gn => /p$/.test(gn) ? 'Où se trouvent ' : 'Où se trouve ' },
  O2: { slot: 'inf', show: "Où est-ce qu'on peut…", hint: '在哪裡可以做某件事：後面接動詞原形', pre: () => "Où est-ce qu'on peut " },
  W1: { slot: 'def', show: "C'est quand, …", hint: '哪一天、什麼時候', pre: () => "C'est quand, " },
  W2: { slot: 'def', show: "C'est à quelle heure, …", hint: '幾點', pre: () => "C'est à quelle heure, " },
  R1: { slot: 'def', show: 'Qui est ／ Qui sont…', hint: '是誰', pre: gn => /p$/.test(gn) ? 'Qui sont ' : 'Qui est ' },
  P1: { slot: 'cl', show: 'Pourquoi…', hint: '為什麼：後面接一句話（主詞＋動詞）', pre: () => 'Pourquoi ' },
  Y1: { slot: 'indef', show: "Est-ce qu'il y a…", hint: '有沒有：後面接 un／une／des＋名詞', pre: () => "Est-ce qu'il y a " },
  Y2: { slot: 'inf', show: "Est-ce qu'on peut…", hint: '可不可以：後面接動詞原形', pre: () => "Est-ce qu'on peut " },
  Y3: { slot: 'cl', show: 'Est-ce que…', hint: '是不是、…嗎：後面接一句普通的話', pre: (gn, th) => vowel(th) ? "Est-ce qu'" : 'Est-ce que ' },
};
const TYPES = [
  { id: 'quoi', br: 'open', name: '什麼／哪些／哪個', cue: '中文有「什麼、哪些、哪個」；⚠️ 「號碼、金額、租期是多少」「時刻表是幾點」也走這裡：法文把那個數值當成一樣東西問（Quel est le numéro…）', ops: ['Q1', 'Q2'] },
  { id: 'combien', br: 'open', name: '多少（錢、個、多久）', cue: '中文有「多少錢、幾個、幾次、多久」', ops: ['C1', 'C2', 'C3'] },
  { id: 'comment', br: 'open', name: '怎麼做／怎麼去', cue: '中文有「怎麼、如何」＋動作', ops: ['M1'] },
  { id: 'eval', br: 'open', name: '…怎麼樣', cue: '中文是「…怎麼樣」，請對方描述', ops: ['E1'] },
  { id: 'ou', br: 'open', name: '在哪裡', cue: '中文有「在哪裡、去哪裡買／看」', ops: ['O1', 'O2'] },
  { id: 'quand', br: 'open', name: '什麼時候／幾點', cue: '中文有「什麼時候、哪一天、幾點」', ops: ['W1', 'W2'] },
  { id: 'qui', br: 'open', name: '誰', cue: '中文有「誰、找誰」', ops: ['R1'] },
  { id: 'pourquoi', br: 'open', name: '為什麼', cue: '中文有「為什麼」', ops: ['P1'] },
  { id: 'ya', br: 'yn', name: '有沒有', cue: '中文是「有沒有…」', ops: ['Y1'] },
  { id: 'peut', br: 'yn', name: '可以…嗎', cue: '中文是「可以…嗎、能不能」', ops: ['Y2'] },
  { id: 'oui', br: 'yn', name: '是不是／…嗎', cue: '其他「…嗎」的問題', ops: ['Y3'] },
];
/* 接話的五招（課本《Communication essentielle A2》對話逐字稿裡追問的樣子，見 research/2026-10-22_口說T2四類課本素材索引.md 第五節） */
const MOVES = [
  { id: 'A', name: '抓字再問', when: '對方提到一個新東西 → 抓那個字往下問（或直接反問那個字）', pat: 'Et ＋ 那個東西, ＋ 問句 ?' },
  { id: 'B', name: '問怎麼進行', when: '對方提到一件要做的事、一個活動 → 問實際上怎麼弄', pat: '…, comment ça se passe ?' },
  { id: 'C', name: '問差別', when: '對方給了兩個選項、兩種方案 → 問差在哪', pat: 'Quelle est la différence (entre…) ?' },
  { id: 'D', name: '確認', when: '對方給了數字、條件、規定 → 用自己的話說一遍確認', pat: 'Donc, …, c\'est ça ?' },
  { id: 'E', name: '反應＋換下一塊', when: '這一塊問完了 → 先回一句，再換話題', pat: 'D\'accord ! Et pour … ?' }];
const typeOf = op => TYPES.find(t => t.ops.includes(op));
/* ── 小變化：三種說法（12-10 Owen 定案：「太複雜我一定跳過，太簡單會考不好，重點是要有點小變化」）──
   直接問（原句）／客氣：Je voudrais savoir ＋ 疑問詞（只配不用轉換的開頭）／口語：把東西先講、句尾 c'est où ? 之類
   ⛔ 不放 Pourriez-vous、si 子句、倒裝：要現場轉換文法，會拖慢也容易錯 */
const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
const qu = gn => ({ ms: 'quel est', fs: 'quelle est', mp: 'quels sont', fp: 'quelles sont' })[gn];
const pl = gn => /p$/.test(gn);
const dE = th => /^[aeiouyhâéèêîô]/i.test(th) ? "d'" + th : 'de ' + th;
const ALTS = {
  Q1: (th, gn) => [['客氣', `Je voudrais savoir ${qu(gn)} ${th}.`], ['口語', `C'est quoi, ${th} ?`]],
  Q2: th => [['口語', `Il y a quoi comme ${th} ?`]],
  C1: (th, gn) => [['客氣', `Je voudrais savoir combien ${pl(gn) ? 'coûtent' : 'coûte'} ${th}.`], ['口語', `Ça coûte combien, ${th} ?`]],
  C2: th => [['客氣', `Je voudrais savoir combien ${dE(th)} il y a.`]],
  C3: (th, gn) => [['客氣', `Je voudrais savoir combien de temps ${pl(gn) ? 'durent' : 'dure'} ${th}.`], ['口語', `Ça dure combien de temps, ${th} ?`]],
  M1: th => [['客氣', `Je voudrais savoir comment on fait pour ${th}.`], ['口語', `On fait comment pour ${th} ?`]],
  E1: (th, gn) => [['客氣', `Je voudrais savoir comment ${pl(gn) ? 'sont' : 'est'} ${th}.`], ['口語', `${cap(th)}, c'est comment ?`]],
  O1: (th, gn) => [['客氣', `Je voudrais savoir où ${pl(gn) ? 'se trouvent' : 'se trouve'} ${th}.`], ['口語', `${cap(th)}, c'est où ?`]],
  O2: th => [['客氣', `Je voudrais savoir où on peut ${th}.`], ['口語', `On peut ${th} où ?`]],
  W2: (th, gn) => [['客氣', `Je voudrais savoir à quelle heure ${pl(gn) ? 'sont' : 'est'} ${th}.`]],
  R1: (th, gn) => [['客氣', `Je voudrais savoir qui ${pl(gn) ? 'sont' : 'est'} ${th}.`], ['口語', `C'est qui, ${th} ?`]],
  P1: th => [['客氣', `Je voudrais savoir pourquoi ${th}.`]],
  Y1: th => [['口語', `Il y a ${th} ?`]],
  Y2: th => [['口語', `On peut ${th} ?`]],
  Y3: th => [['口語', `${cap(th)} ?`]],
};
const alts = it => (ALTS[it.op] ? ALTS[it.op](it.th, it.gn) : []).map(([tag, fr]) => ({ tag, fr: fr.replace(/ de le /g, ' du ').replace(/ de les /g, ' des ') }));

/* ── 反應詞（考官回答完先回一句，最便宜的「像在聊天」）── */
const REACT = [["Ah d'accord.", '好，了解（萬用）'], ['Je vois.', '我懂了（對方在解釋、講困難）'], ['Super !', '太好了（好消息）'],
  ["C'est pratique !", '真方便（近、快、包含在內）'], ['Ah bon ?', '是喔？（意外的事）']];

/* ── 救援句：聽不懂時用（請對方重複、解釋本來就算互動能力，不扣分）── */
const RESCUE = w => [[w === 'tu' ? 'Pardon, tu peux répéter ?' : 'Pardon, vous pouvez répéter ?', '不好意思，可以再說一次嗎？（整句沒聽懂）'],
  ["C'est-à-dire ?", '什麼意思？（聽到了但不懂某個字）']];

/* ── 開場與收尾：各一句就好（Claude 寫的通用句）── */
const OPENCLOSE = {
  vous: { open: "Bonjour, j'aurais quelques questions à vous poser.", ctx: "Je cherche…, alors j'ai besoin de quelques informations.", close: "Donc, si je comprends bien, …, c'est ça ? Merci beaucoup !" },
  tu: { open: "Salut ! J'ai quelques questions à te poser.", ctx: "Je pense à…, et j'aimerais ton avis.", close: "Donc, si je comprends bien, …, c'est ça ? Super, merci !" } };
const whoOf = it => { const T = D.topics[it.t]; return (T && T.who) || (/\b(tu|ton|ta|tes|te|toi)\b|\bt'/i.test(sentence(it)) ? 'tu' : 'vous'); };

function build(op, th, gn) { const O = OPS[op]; return { pre: O.pre(gn, th), th, post: ' ?' }; }
const sentence = it => { const b = build(it.op, it.th, it.gn); return b.pre + b.th + b.post; };
const norm = s => String(s || '').replace(/[’]/g, "'").replace(/\s+/g, ' ').replace(/\s*\?\s*$/, '').trim().toLowerCase();
const gnTag = gn => ({ ms: '陽', fs: '陰', mp: '陽・複', fp: '陰・複' })[gn] || '';
if (typeof module !== 'undefined') { module.exports = { OPS, TYPES, build, sentence, norm, alts, OPENCLOSE, REACT, RESCUE }; return; }

let D = null, LOAD = 0, cur = null, VIEW = 'map';
const app = () => document.getElementById('t2App');
const id = it => it.op + ':' + it.th + ':' + it.t;
const day = () => { let d = get(K_DAY, null); if (!d || d.d !== today()) { d = { d: today(), n: 0, off: false, skip: [] }; put(K_DAY, d); } return d; };
function speak(text, rate) {
  if (!('speechSynthesis' in window) || !text) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'fr-FR'; u.rate = rate || 1;
    const v = typeof wpVoice === 'function' ? wpVoice() : null; if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {}
}
function say(fr) { return typeof wpSayBtn === 'function' ? wpSayBtn(fr) : ''; }
function bind() { app().querySelectorAll('button.say').forEach(b => b.onclick = ev => wpSay(b.dataset.say, ev)); }
function logSend(rows) { try { fetch('api/lv-log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rows }) }).catch(() => {}); } catch (e) {} }
function sentHtml(it) {
  const b = build(it.op, it.th, it.gn);
  return `<span class="tp-op">${esc(b.pre)}</span><span class="tp-th">${esc(b.th)}</span>${esc(b.post)}`;
}

function open(v) {
  if (v) VIEW = v;
  if (LOAD === 2) return render();
  if (LOAD === 1) return;
  LOAD = 1; app().innerHTML = '載入中…';
  const sc = document.createElement('script'); sc.src = DATA_DIR + 'lucas/t2path.js?v=' + Date.now();
  sc.onload = () => { D = window.LT2PATH; LOAD = 2; render(); };
  sc.onerror = () => { LOAD = 0; app().innerHTML = '<div class="msg">問句脈絡的資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>'; };
  document.head.appendChild(sc);
}
function tabs() {
  const d = day();
  const b = (v, t) => `<button class="${VIEW === v ? 'on' : ''}" onclick="T2PATH.open('${v}')">${t}</button>`;
  return `<div class="lv-head"><span><button class="t3-back" onclick="LT2P.home()">↩ 口說二</button></span><span>${d.n ? `今天問了 ${d.n} 句` : ''}</span></div>` +
    `<div class="tp-tabs">${b('map', '🗺 脈絡圖')}${b('drill', '🎯 演練')}${b('fol', '💬 接話')}${b('fill', '🧩 湊滿')}${b('lib', '📖 分類單字')}</div>`;
}
function render() { if (VIEW === 'drill') { if (!cur) return next(); return paint(); } if (VIEW === 'fill') return fillPaint(); if (VIEW === 'fol') return folPaint(); if (VIEW === 'map') return mapPaint(); app().innerHTML = tabs() + libHtml(); bind(); }

/* ── 🗺 脈絡圖 ── */
function examples(t, n) {
  const seen = {}, out = [];
  D.items.filter(it => t.ops.includes(it.op)).forEach(it => { if (out.length < n && !seen[it.t]) { seen[it.t] = 1; out.push(it); } });
  return out;
}
function typeCard(t) {
  return `<div class="tp-type"><div class="tp-tn">${esc(t.name)}</div><div class="tp-cue">${esc(t.cue)}</div>` +
    t.ops.map(o => `<div class="tp-opl"><span class="tp-op fr">${esc(OPS[o].show)}</span><div class="tp-cue">${esc(OPS[o].hint)}</div>` +
      examples({ ops: [o] }, 2).map(it => `<div class="tp-ex"><span class="fr">${sentHtml(it)}</span>${say(sentence(it))}<small>${esc(it.zh)}</small></div>`).join('') + `</div>`).join('') +
    `</div>`;
}
/* ── 🗺 脈絡圖＝網（12-11 Owen：「條列式已經是把網又重新條列呈現了，要改成真的脈絡圖，有體感的找路」）──
   上面一條對話線（開場→打開一塊→聽→反應→追問→換下一塊→收尾）；點一站，下面長出它的分支；點分支再長一層；最下面是那個節點的內容
   🧭 找路：給一個中文問題，在網上點出路（哪一站→哪種問題→哪個開頭） */
/* 12-11 美化：地鐵圖——主線一條、每站一個顏色；點站，分支線從站往下彎到左側，子站沿分支垂直排，選了子站再往右長出開頭 */
const HUBS = [['oc', '開場', 90, '#c8a878'], ['open', '開新話題', 250, '#e8b23a'], ['lis', '聽回答', 410, '#4fb3bf'], ['rx', '回一句', 560, '#6cc07a'], ['fol', '追問', 710, '#a58be6'], ['end', '收尾', 860, '#c8a878']];
const SHORT = { quoi: '什麼／哪些', combien: '多少', comment: '怎麼做', eval: '…怎麼樣', ou: '在哪裡', quand: '什麼時候', qui: '誰', pourquoi: '為什麼', ya: '有沒有', peut: '可以…嗎', oui: '…嗎？' };
const OPSHORT = { Q1: 'Quel(le) est…', Q2: "Qu'est-ce qu'il y a comme…", C1: 'Combien coûte…', C2: 'Il y a combien de…', C3: 'Combien de temps dure…', M1: 'Comment on fait pour…',
  E1: 'Comment est…', O1: 'Où se trouve…', O2: "Où est-ce qu'on peut…", W1: "C'est quand, …", W2: "C'est à quelle heure, …", R1: 'Qui est…', P1: 'Pourquoi…',
  Y1: "Est-ce qu'il y a…", Y2: "Est-ce qu'on peut…", Y3: 'Est-ce que…' };
let MS = { hub: 'open', l1: null, l2: null }, FIND = null;
function kids(hub) {
  if (hub === 'open') return TYPES.filter(t => t.br === 'open').map(t => ({ id: 'c:' + t.id, lab: SHORT[t.id], zh: 1 }));
  if (hub === 'fol') return MOVES.map(m => ({ id: 'm:' + m.id, lab: m.name, zh: 1 })).concat(TYPES.filter(t => t.br === 'yn').map(t => ({ id: 'c:' + t.id, lab: SHORT[t.id], zh: 1, yn: 1 })));
  if (hub === 'rx') return REACT.map((r, k) => ({ id: 'r:' + k, lab: r[0] }));
  if (hub === 'lis') return RESCUE('vous').map((r, k) => ({ id: 's:' + k, lab: '🛟 ' + r[0] })).concat([{ id: 's:foc', lab: '抓一個字', zh: 1 }]);
  if (hub === 'oc') return [{ id: 'o:open', lab: 'Bonjour, j\'aurais…' }, { id: 'o:ctx', lab: '說自己的狀況', zh: 1 }, { id: 'o:tu', lab: 'Salut ! J\'ai…' }];
  if (hub === 'end') return [{ id: 'e:vous', lab: 'Donc, …, c\'est ça ? Merci !' }, { id: 'e:tu', lab: '…Super, merci !' }];
  return [];
}
function kids2(l1) { if (!l1 || !l1.startsWith('c:')) return []; const t = TYPES.find(x => 'c:' + x.id === l1); return t.ops.map(o => ({ id: 'p:' + o, lab: OPSHORT[o] })); }
const tw = n => n.zh ? n.lab.length * 14 + 26 : n.lab.length * 6.7 + 26;
function mapSvg() {
  const W = 940, Y = 56, COL = 90, Y0 = 124, GAP = 40;
  const hub = HUBS.find(h => h[0] === MS.hub), hx = hub[2], C = hub[3], K = kids(MS.hub), K2 = kids2(MS.l1);
  const st = id => FIND ? (FIND.ok.includes(id) ? ' ok' : FIND.bad.includes(id) ? ' bad' : '') : '';
  const ys = []; K.forEach((k, i) => ys.push(i ? ys[i - 1] + GAP + (k.yn && !K[i - 1].yn ? 26 : 0) : Y0));
  const lastY = ys[ys.length - 1], H = lastY + 34;
  let g = '';
  /* 換下一塊：追問→開新話題的回頭線 */
  g += `<path class="tm-loop" d="M710,${Y - 26} C710,-14 250,-14 250,${Y - 26}" marker-end="url(#tmA)"/><text class="tm-lab" x="480" y="-8">問完一塊，換下一塊（4–5 次）</text>`;
  /* 主線 */
  g += `<line class="tm-main" x1="90" y1="${Y}" x2="710" y2="${Y}"/><line class="tm-main dash" x1="710" y1="${Y}" x2="860" y2="${Y}"/>`;
  /* 分支線：站 → 往下 → 彎到左欄 → 往下 */
  const r = 12, turn = Y + 36;
  const bp = hx === COL ? `M${hx},${Y} V${lastY}` : `M${hx},${Y} V${turn - r} Q${hx},${turn} ${hx - r},${turn} H${COL + r} Q${COL},${turn} ${COL},${turn + r} V${lastY}`;
  g += `<path class="tm-br" style="stroke:${C}" d="${bp}"/>`;
  /* 子站 */
  K.forEach((k, i) => {
    const y = ys[i], on = MS.l1 === k.id;
    if (k.yn && i && !K[i - 1].yn) g += `<text class="tm-grp" x="${COL + 18}" y="${y - 24}">是非題（確認用，偶爾問）</text>`;
    g += `<g class="tm-k${on ? ' on' : ''}${k.yn ? ' yn' : ''}${st(k.id)}" onclick="T2PATH.mL1('${k.id}')"><rect class="hit" x="${COL - 14}" y="${y - 17}" width="200" height="34"/>` +
      `<circle cx="${COL}" cy="${y}" r="${on ? 7 : 5.5}" style="stroke:${C};${on ? 'fill:' + C : ''}"/><text x="${COL + 18}" y="${y + 5}"${k.zh ? '' : ' class="fr"'}>${esc(k.lab)}</text></g>`;
  });
  /* 開頭：從選到的子站往右長 */
  if (K2.length) {
    const ki = K.findIndex(k => k.id === MS.l1), y = ys[ki]; let x = 300;
    g += `<line class="tm-br thin" style="stroke:${C}" x1="${COL + 18 + tw(K[ki]) - 20}" y1="${y}" x2="${x}" y2="${y}"/>`;
    K2.forEach(k => { const w = tw(k), on = MS.l2 === k.id;
      g += `<g class="tm-op${on ? ' on' : ''}${st(k.id)}" onclick="T2PATH.mL2('${k.id}')"><rect x="${x}" y="${y - 15}" width="${w}" height="30" rx="15" style="stroke:${C};${on ? 'fill:' + C : ''}"/><text x="${x + w / 2}" y="${y + 5}" class="fr">${esc(k.lab)}</text></g>`;
      if (k !== K2[K2.length - 1]) g += `<line class="tm-br thin" style="stroke:${C}" x1="${x + w}" y1="${y}" x2="${x + w + 14}" y2="${y}"/>`;
      x += w + 14; });
  }
  /* 主線上的站（畫在最上層） */
  HUBS.forEach(([id, lab, x, c]) => {
    const on = MS.hub === id;
    g += `<g class="tm-h${on ? ' on' : ''}${st('h:' + id)}" onclick="T2PATH.mHub('${id}')"><rect class="hit" x="${x - 56}" y="${Y - 40}" width="112" height="58"/>` +
      `<circle cx="${x}" cy="${Y}" r="${on ? 11 : 8}" style="stroke:${c};${on ? 'fill:' + c : ''}"/><text x="${x}" y="${Y - 20}" style="${on ? 'fill:' + c : ''}">${esc(lab)}</text></g>`;
  });
  return `<div class="tm-wrap"><svg class="tm" viewBox="0 -30 ${W} ${H + 30}"><defs><marker id="tmA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#8a7a50"/></marker></defs>${g}</svg></div>`;
}
const HUBTIP = { oc: '打招呼、說來意，再說一句自己的狀況就可以開始問。', open: '心裡冒出一個中文問題 → 看它是哪一種 → 那一種的開頭整塊說出來 → 補上要問的東西。開放式問題，對方會多講。',
  lis: '考官回答時，抓一個你聽得懂的字（時間、價錢、地方）。聽不懂就用救援句，不扣分。', rx: '先回一句再往下問，馬上像在聊天。哪一個都不會錯。',
  fol: '用剛剛抓到的字追問一兩句，這一塊就問完了，再回到「開新話題」換下一塊。是非題放這裡：確認用。', end: '用自己的話確認一次，再道謝。' };
function panelHtml() {
  const id = MS.l2 || MS.l1;
  const C = HUBS.find(h => h[0] === MS.hub)[3];
  if (!id) return `<div class="tm-panel" style="border-left-color:${C}"><div class="tm-ph" style="color:${C}">${esc(HUBS.find(h => h[0] === MS.hub)[1])}</div>${esc(HUBTIP[MS.hub])}<div class="tp-cue">點左邊分支上的站看內容。</div></div>`;
  let h = '';
  if (id.startsWith('p:')) {
    const o = id.slice(2), ex = D.items.filter(it => it.op === o), A = ex.length ? alts(ex[0]) : [];
    h = `<div class="tm-big fr">${esc(OPS[o].show)}</div><div class="tp-cue">${esc(OPS[o].hint)}</div>` +
      examples({ ops: [o] }, 3).map(it => `<div class="tp-ex"><span class="fr">${sentHtml(it)}</span>${say(sentence(it))}<small>${esc(it.zh)}</small></div>`).join('') +
      (A.length ? `<div class="tp-cue" style="margin-top:6px">🔁 小變化</div>` + A.map(a => `<div class="tp-ex"><span class="tp-tag on">${a.tag}</span><span class="fr">${esc(a.fr)}</span>${say(a.fr)}</div>`).join('') : '');
  } else if (id.startsWith('c:')) {
    const t = TYPES.find(x => 'c:' + x.id === id);
    h = `<div class="tm-big">${esc(t.name)}</div><div class="tp-cue">${esc(t.cue)}</div><div class="tp-cue">點它下面的開頭看例句。</div>`;
  } else if (id.startsWith('m:')) {
    const m = MOVES.find(x => 'm:' + x.id === id), f = D.follow.find(x => x.mv === m.id);
    h = `<div class="tm-big">${esc(m.name)}</div><div class="tp-cue">${esc(m.when)}</div><div class="tm-big fr" style="font-size:1rem">${esc(m.pat)}</div>` +
      (f ? `<div class="tp-ex"><small>考官</small><span class="fr">${esc(f.a)}</span>${say(f.a)}</div><div class="tp-ex"><small>你</small><span class="fr">${esc(f.f)}</span>${say(f.f)}<small>${esc(f.fz)}</small></div>` : '');
  } else if (id.startsWith('r:')) { const r = REACT[+id.slice(2)]; h = `<div class="tm-big fr">${esc(r[0])} ${say(r[0])}</div><div class="tp-cue">${esc(r[1])}</div>`; }
  else if (id === 's:foc') h = `<div class="tm-big">抓一個字</div><div class="tp-cue">考官的回答不用全懂，抓到一個字就能追問：<span class="fr">… le marché By ? → Le marché By, c'est ouvert le dimanche ?</span></div>`;
  else if (id.startsWith('s:')) { const r = RESCUE('vous')[+id.slice(2)]; h = `<div class="tm-big fr">${esc(r[0])} ${say(r[0])}</div><div class="tp-cue">${esc(r[1])}　對朋友：<span class="fr">${esc(RESCUE('tu')[0][0])}</span></div>`; }
  else if (id.startsWith('o:')) { const x = id === 'o:open' ? OPENCLOSE.vous.open : id === 'o:tu' ? OPENCLOSE.tu.open : OPENCLOSE.vous.ctx; h = `<div class="tm-big fr">${esc(x)} ${x.includes('…') ? '' : say(x)}</div>` + (id === 'o:ctx' ? `<div class="tp-cue">對朋友：<span class="fr">${esc(OPENCLOSE.tu.ctx)}</span></div>` : ''); }
  else if (id.startsWith('e:')) { const x = OPENCLOSE[id.slice(2)].close; h = `<div class="tm-big fr">${esc(x)}</div>`; }
  return `<div class="tm-panel" style="border-left-color:${C}">${h}<small class="tp-cue">✏️ 例句、外框、通用句是 Claude 組的</small></div>`;
}
function findHtml() {
  if (!FIND) return `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.mFind()">🧭 找路：給我一個中文問題</button><button onclick="T2PATH.open('drill')">🎯 演練</button><button onclick="T2PATH.open('fol')">💬 練接話</button></div>`;
  const it = FIND.it;
  let h = `<div class="tm-find"><div class="lv-prompt" style="font-size:1.1rem">🧭 你想問：「${esc(it.zh)}」</div>`;
  h += FIND.done ? `<div class="tp-sent fr">${sentHtml(it)} ${say(sentence(it))}</div>` + alts(it).map(a => `<div class="tp-ex"><span class="tp-tag on">${a.tag}</span><span class="fr">${esc(a.fr)}</span>${say(a.fr)}</div>`).join('') +
    `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.mFind()">下一題</button></div>`
    : `<div class="tp-cue" style="text-align:center">在網上點出路：${FIND.step === 0 ? '先點哪一站？' : FIND.step === 1 ? '這是哪一種問題？' : '用哪個開頭？'}</div>`;
  if (FIND.note) h += `<div class="tp-note">${FIND.note}</div>`;
  return h + `<div class="lv-exits"><button onclick="T2PATH.mKnown()">✓ 會了</button><button onclick="T2PATH.mFind()">⏭ 這題跳過</button><button onclick="T2PATH.mStop()">結束找路</button></div></div>`;
}
function mapHtml() { return `<div class="tm-top">一場對話就是這條線：從左走到右，中間「開新話題 → 聽 → 回一句 → 追問」繞 4–5 圈。點一站，往下看它的路。</div>` + mapSvg() + (FIND ? findHtml() + panelHtml() : panelHtml() + findHtml()); }
function mapPaint() { app().innerHTML = tabs() + mapHtml(); bind(); }
function fTarget() { const ty = typeOf(FIND.it.op); return [ty.br === 'yn' ? 'h:fol' : 'h:open', 'c:' + ty.id, 'p:' + FIND.it.op]; }
function fCheck(id) {
  if (!FIND || FIND.done) return true;
  const tg = fTarget(), want = tg[FIND.step];
  if (id === want) { FIND.ok.push(id); FIND.step++; FIND.note = ''; if (FIND.step === 3) { FIND.done = true; logSend([{ k: 't2path:' + id_(FIND.it), r: FIND.bad.length ? 'bad' : 'ok', qt: 't2pathmap', ts: Date.now() }]); } return true; }
  const it = FIND.it;
  if (FIND.step === 1 && it.alt && id === 'c:' + it.alt.ty) { FIND.note = `也對！<span class="fr">${esc(it.alt.fr)}</span>${say(it.alt.fr)}　地圖上走另一條常用的路：「${esc(SHORT[typeOf(it.op).id])}」`; FIND.ok.push(tg[1]); FIND.step = 2; return 'jump'; }
  FIND.bad.push(id);
  FIND.note = FIND.step === 0 ? (want === 'h:fol' ? '這是是非題：放在「追問」那站（確認用）。' : '想問新東西＝「開新話題」那站。')
    : FIND.step === 1 ? `這句是「${esc(typeOf(it.op).name)}」：${esc(typeOf(it.op).cue)}` : esc(OPS[it.op].hint);
  return false;
}
const id_ = it => it.op + ':' + it.th + ':' + it.t;
function mHub(h) { const r = fCheck('h:' + h); MS = { hub: h, l1: null, l2: null }; if (r === false) MS.hub = h; mapPaint(); }
function mL1(k) { const r = fCheck(k); MS.l1 = r === 'jump' ? fTarget()[1] : k; MS.l2 = null; mapPaint(); }
function mL2(k) { fCheck(k); MS.l2 = k; mapPaint(); }
function mFind() { const it = pick(); if (!it) return; FIND = { it, step: 0, ok: [], bad: [], note: '', done: false }; MS = { hub: 'oc', l1: null, l2: null }; mapPaint(); }
function mStop() { FIND = null; MS = { hub: 'open', l1: null, l2: null }; mapPaint(); }
function mKnown() { if (!FIND) return; const KN = get(K_KNOWN, {}), k = id(FIND.it), r = KN[k] || { n: 0 }; r.n++; r.last = today(); KN[k] = r; put(K_KNOWN, KN); mFind(); }

function ocList(xs) { return xs.map(x => `<div class="tp-ex"><span class="fr">${esc(x)}</span>${x.includes('…') ? '' : say(x)}</div>`).join(''); }
function varHtml() {
  const ex = [['直接問', 'Où se trouve la banque ?', '平常就這樣問'], ['客氣', 'Je voudrais savoir où se trouve la banque.', '對店員、仲介、櫃台。Je voudrais savoir ＋ 原本的問句，不用倒裝，句尾是句號'],
    ['口語', "La banque, c'est où ?", "對朋友。東西先講再接 c'est où ?／c'est comment ?；或 C'est quoi, … ?／Ça coûte combien, … ?"]];
  return `<div class="tp-br var"><div class="tp-brh">🔁 小變化：同一個問題三種說法，考場上輪著用（背這兩個外框就好）</div>` +
    ex.map(([tag, fr, cue]) => `<div class="tp-ex"><span class="tp-tag on">${tag}</span><span class="fr">${esc(fr)}</span>${say(fr)}<small>${esc(cue)}</small></div>`).join('') +
    `<small class="tp-cue">客氣外框只接 où／quand／combien／comment／quel／qui／pourquoi 開頭；Qu'est-ce qu'il y a comme… 和 Est-ce que… 照原句問就好（要轉文法，不值得）。演練時系統會偶爾指定用哪一種。✏️ Claude 依文法組的。</small></div>`;
}
function ocHtml() {
  const blk = (w, lab) => { const O = OPENCLOSE[w]; return `<div class="tp-type"><div class="tp-tn">${lab}</div><div class="tp-cue">開場</div>${ocList([O.open])}` +
    `<div class="tp-cue">說一下自己的狀況（可省略）</div>${ocList([O.ctx])}<div class="tp-cue">收尾：確認＋道謝</div>${ocList([O.close])}</div>`; };
  return `<div class="tp-br oc"><div class="tp-brh">🚪 開場・反應・收尾（每題都能用，背熟就好）</div>` +
    blk('vous', '用 vous（店員、仲介、櫃台、同事）') + blk('tu', '用 tu（朋友、鄰居）') +
    `<div class="tp-type"><div class="tp-tn">👂 反應詞：考官回答完，先回一句再問下一句</div>` +
    REACT.map(([fr, zh]) => `<div class="tp-ex"><span class="fr">${esc(fr)}</span>${say(fr)}<small>${esc(zh)}</small></div>`).join('') + `</div>` +
    `<div class="tp-type"><div class="tp-tn">🛟 救援句：聽不懂就直接問，不扣分（會請對方重複或解釋，本來就算互動能力）</div>` +
    RESCUE('vous').concat([RESCUE('tu')[0]]).map(([fr, zh]) => `<div class="tp-ex"><span class="fr">${esc(fr)}</span>${say(fr)}<small>${esc(zh)}</small></div>`).join('') + `</div>` +
    `<small class="tp-cue">✏️ Claude 寫的通用句。</small></div>`;
}

/* ── 📖 分類單字：情境 → 區塊 → 要問的東西 ── */
function libHtml() {
  const tids = Object.keys(D.topics).map(Number);
  return `<div class="tp-intro">每個情境照區塊排，<span class="tp-th">藍色</span>是可以填進開頭的東西。標「陽／陰」的是名詞，決定要用 Quel 還是 Quelle；` +
    `沒標的是動詞原形或一句話，接在 pour／peut／que 後面。</div>` +
    tids.map(t => {
      const T = D.topics[t], its = D.items.filter(it => it.t === t);
      return `<details class="qs-cat"><summary><span class="t3-cat">${esc(T.cat)}</span> ${esc(T.title)}${T.who ? ` <small>用 ${T.who}</small>` : ''}</summary>` +
        T.sides.map((lab, s) => {
          const xs = its.filter(it => it.s === s); if (!xs.length) return '';
          const uniq = []; xs.forEach(it => { if (!uniq.some(u => u.th === it.th)) uniq.push(it); });
          return `<div class="tp-blk"><div class="tp-blkh">${esc(lab)}</div>` + uniq.map(it =>
            `<div class="tp-w"><span class="tp-th fr">${esc(it.th)}</span>${say(it.th)}${gnTag(it.gn) ? `<span class="tp-gn">${gnTag(it.gn)}</span>` : ''}<small>${esc(it.thz)}</small></div>`).join('') + `</div>`;
        }).join('') + `</details>`;
    }).join('');
}

/* ── 🎯 演練 ── */
function pick() {
  const S = get(K, {}), KN = get(K_KNOWN, {}), d = day(), t = today(), topic = get(K_TOPIC, '');
  let ok = D.items.filter(it => !d.skip.includes(id(it)) && !(cur && id(cur.it) === id(it)) &&
    !(KN[id(it)] && t - KN[id(it)].last < 3 * KN[id(it)].n) && (topic === '' || String(it.t) === String(topic)));
  if (!ok.length) return null;
  const miss = {}, n = {};
  Object.keys(S).forEach(k => { const it = D.items.find(x => id(x) === k); if (!it) return; const ty = typeOf(it.op).id; n[ty] = (n[ty] || 0) + (S[k].n || 0); miss[ty] = (miss[ty] || 0) + (S[k].miss || 0); });
  const w = ok.map(it => {
    const r = S[id(it)], ty = typeOf(it.op).id;
    let x = 1 + 3 * (miss[ty] || 0) / ((n[ty] || 0) + 2) + (r ? (r.miss || 0) * .7 : .8);   /* 常錯的種類、錯過的題、沒做過的題優先 */
    if (r && r.day === t) x *= .15;                                                          /* 今天做過的少出 */
    if (typeOf(it.op).br === 'yn') x *= .6;                                                  /* 主幹是開放式 */
    return x;
  });
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ok.length; i++) { r -= w[i]; if (r <= 0) return ok[i]; }
  return ok[ok.length - 1];
}
function thingOpts(it) {
  const slot = OPS[it.op].slot, same = x => OPS[x.op].slot === slot && x.th !== it.th;
  const pool = D.items.filter(x => same(x) && x.t === it.t).sort(() => Math.random() - .5)
    .concat(D.items.filter(x => same(x) && x.t !== it.t).sort(() => Math.random() - .5));
  const out = [it.th]; pool.forEach(x => { if (out.length < 4 && !out.includes(x.th)) out.push(x.th); });
  return out.sort(() => Math.random() - .5);
}
function next() {
  const d = day();
  if (d.off) { cur = null; app().innerHTML = tabs() + `<div class="lv-done">今天先不演練了。<br><button class="lv-main" onclick="T2PATH.unOff()">還是要做</button></div>`; return; }
  const it = pick();
  if (!it) { cur = null; app().innerHTML = tabs() + topicSel() + `<div class="lv-done">這個範圍今天能出的題都出完了 👍</div>`; return; }
  const ty = typeOf(it.op);
  cur = { it, ty, step: 0, pick: [], miss: [], done: false, t0: Date.now(), opts: thingOpts(it), said: null };
  const A = alts(it);
  if (A.length && Math.random() < .35) { const want = whoOf(it) === 'tu' ? '口語' : '客氣'; cur.style = A.find(a => a.tag === want) || A[0]; }
  if (get(K_MODE, 'path') === 'say') cur.step = -1;
  paint();
}
function topicSel() {
  const topic = get(K_TOPIC, ''), mode = get(K_MODE, 'path');
  return `<div class="tp-sel"><select onchange="T2PATH.setTopic(this.value)"><option value="">全部情境</option>${Object.keys(D.topics).map(t =>
    `<option value="${t}"${String(topic) === t ? ' selected' : ''}>${esc(D.topics[t].title)}</option>`).join('')}</select>` +
    `<select onchange="T2PATH.setMode(this.value)"><option value="path"${mode === 'path' ? ' selected' : ''}>選路徑</option><option value="say"${mode === 'say' ? ' selected' : ''}>自己說（看中文直接開口）</option></select></div>`;
}
const STEPS = ['① 這是哪一種問題？', '② 用哪個開頭？', '③ 這句屬於哪一塊？', '④ 要問的東西是？'];
function stepChoices(k) {
  const it = cur.it, T = D.topics[it.t];
  if (k === 0) return { right: cur.ty.id, list: TYPES.map(t => [t.id, t.name, t.br]) };
  if (k === 1) return { right: it.op, list: cur.ty.ops.map(o => [o, OPS[o].show]) };
  if (k === 2) return { right: String(it.s), list: T.sides.map((l, s) => [String(s), l]).filter(x => D.items.some(y => y.t === it.t && String(y.s) === x[0])) };
  return { right: it.th, list: cur.opts.map(o => [o, o]) };
}
function stepHtml(k) {
  const C = stepChoices(k), done = cur.pick[k] != null, fr = k === 1 || k === 3;
  const btn = ([v, lab, br]) => {
    let cls = 'tp-c' + (br === 'yn' ? ' yn' : '') + (fr ? ' fr' : '');
    if (done) cls += v === C.right ? ' right' : v === cur.pick[k] ? (cur.altHit && k === 0 ? ' alt' : ' wrong') : ' dim';
    return `<button class="${cls}" ${done ? 'disabled' : ''} onclick="T2PATH.choose(${k}, this.dataset.v)" data-v="${esc(v)}">${esc(lab)}</button>`;
  };
  let note = '';
  if (done && k === 0 && cur.altHit) {
    note = `也對！這樣問也可以：<span class="fr">${esc(cur.it.alt.fr)}</span>${say(cur.it.alt.fr)} <small>（✏️ Claude 組的）</small><br>下面走另一個常用說法：「${esc(cur.ty.name)}」。`;
  } else if (done && cur.pick[k] !== C.right) {
    const TRAP = { combien: '中文說「多少」，但問的是一個號碼、金額或數值本身 → 法文當成「是哪個」來問：Quel est le numéro／le montant…（combien 問的是「有幾個、要多少錢」）',
      quand: '問的是時刻表或一段時間 → 把它當成一樣東西問：Quels sont les horaires…／Quelle est la durée…',
      ou: '這裡把地點當成一個名詞來問：Quel est le lieu…', eval: '這裡把狀況當成一個名詞來問：Quel est l\'état…' };
    if (k === 0) note = cur.ty.id === 'quoi' && TRAP[cur.pick[0]] ? TRAP[cur.pick[0]] : `這句是「${esc(cur.ty.name)}」：${esc(cur.ty.cue)}`;
    if (k === 1) note = esc(OPS[cur.it.op].hint);
    if (k === 2) note = `這句在「${esc(D.topics[cur.it.t].sides[cur.it.s])}」那一塊`;
    if (k === 3) note = `要問的是「${esc(cur.it.thz)}」`;
  }
  return `<div class="tp-step"><div class="tp-sh">${STEPS[k]}</div><div class="tp-cs${k === 0 ? ' types' : ''}">${C.list.map(btn).join('')}</div>${note ? `<div class="tp-note">${note}</div>` : ''}</div>`;
}
function resultHtml() {
  const it = cur.it, s = sentence(it), same = it.luc && norm(it.luc) === norm(s), T = D.topics[it.t];
  const chips = [cur.ty.name, OPS[it.op].show, T.sides[it.s], it.th + '＝' + it.thz];
  let h = `<div class="tp-res"><div class="tp-path">${chips.map(c => `<span>${esc(c)}</span>`).join('<b>›</b>')}</div>` +
    `<div class="tp-sent fr">${sentHtml(it)} ${say(s)}</div>`;
  h += same ? `<div class="tp-src ok">✓ 跟 Lucas 的原句一樣</div>`
    : !it.luc ? `<div class="tp-src">✏️ 這題 Lucas 的表上沒有，是 Claude 補的（句子也是 Claude 組的）</div>`
    : `<div class="tp-src">✏️ 這句是 Claude 照路徑組的${it.luc ? `。Lucas 原本問：<span class="fr">${esc(it.luc)}</span>${say(it.luc)}<small>${esc(it.lucz)}</small>` : ''}</div>`;
  const A = alts(it);
  if (cur.style) h += `<div class="tp-alts"><div class="tp-sh">🔁 這題要的說法（${cur.style.tag}）</div><div class="tp-sent fr">${esc(cur.style.fr)} ${say(cur.style.fr)}</div><small class="tp-cue">✏️ Claude 依文法組的</small></div>`;
  else if (A.length) h += `<details class="tp-alts"><summary class="tp-sh">🔁 其他說法</summary>` +
    A.map(a => `<div class="tp-ex"><span class="tp-tag on">${a.tag}</span><span class="fr">${esc(a.fr)}</span>${say(a.fr)}</div>`).join('') + `<small class="tp-cue">✏️ Claude 依文法組的</small></details>`;
  if (cur.ty.br === 'yn') h += `<div class="tp-note">這是是非題（確認／追問用）。想多聽對方講，可以改走主幹，例如「什麼／哪些」或「…怎麼樣」。</div>`;
  return h + `</div>`;
}
function paint() {
  if (!cur) return next();
  const it = cur.it, T = D.topics[it.t];
  let h = tabs() + topicSel() +
    `<div class="lv-tag">${esc(T.cat)}・${esc(T.title)}${T.who ? `・用 ${T.who}` : ''}</div>` +
    `<div class="lv-prompt" style="font-size:1.15rem">你想問：「${esc(it.zh)}」</div>` +
    (cur.style ? `<div class="tp-note" style="text-align:center">🔁 這題用<b>${cur.style.tag}</b>的說法講${cur.style.tag === '客氣' ? '（Je voudrais savoir ＋ 問句）' : "（對朋友的短句，像 …, c'est où ?／C'est quoi, … ?）"}</div>` : '');
  if (cur.step === -1) {
    h += `<div class="lv-hint" style="text-align:center">先自己走一遍：哪一種 → 開頭 → 哪一塊 → 要問什麼，用法文說出整句</div>` +
      `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.reveal()">說好了，看答案</button></div>`;
  } else if (cur.said !== undefined && cur.step === 4 && cur.pick.length === 0) {
    h += resultHtml() + (cur.said == null ? `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.rate(1)">說得出來</button><button onclick="T2PATH.rate(0)">還要想</button></div>`
      : `<div class="lv-btns" style="justify-content:center"><button class="go" id="tpNext" onclick="T2PATH.next()">下一題</button></div>`);
  } else {
    for (let k = 0; k <= Math.min(cur.step, 3); k++) h += stepHtml(k);
    if (cur.step >= 4) h += resultHtml() + `<div class="lv-btns" style="justify-content:center"><button class="go" id="tpNext" onclick="T2PATH.next()">下一題</button></div>`;
  }
  h += `<div class="lv-exits"><button onclick="T2PATH.known()">✓ 會了</button><button onclick="T2PATH.skip()">⏭ 這題跳過</button>` +
    `<button onclick="T2PATH.off()">今天先不要</button><button onclick="T2PATH.rep(this)">🚩 回報</button></div>`;
  app().innerHTML = h; bind();
}
function record(ok) {
  const S = get(K, {}), k = id(cur.it), r = S[k] || { n: 0, miss: 0 };
  r.n++; if (!ok) r.miss++; r.day = today(); r.last = Date.now(); S[k] = r; put(K, S);
  const d = day(); d.n++; put(K_DAY, d);
  logSend([{ k: 't2path:' + k, r: ok ? 'ok' : 'bad', qt: 't2path', ms: Date.now() - cur.t0, ts: Date.now(), miss: cur.miss.join(',') }]);
}
function choose(k, v) {
  if (!cur || cur.pick[k] != null || k !== cur.step) return;
  const C = stepChoices(k); cur.pick[k] = v;
  if (k === 0 && v !== C.right && cur.it.alt && cur.it.alt.ty === v) cur.altHit = true;   /* 中文表面那一種也能問：算對，再帶他走常用說法 */
  else if (v !== C.right) cur.miss.push(k + 1);
  cur.step = k + 1;
  if (cur.step === 1 && cur.ty.ops.length === 1) { cur.pick[1] = cur.it.op; cur.step = 2; }   /* 只有一個開頭就直接亮出來 */
  if (cur.step === 4) { cur.done = true; record(!cur.miss.length); }
  paint();
}
function reveal() { if (!cur) return; cur.step = 4; cur.said = null; paint(); }
function rate(ok) { if (!cur || cur.said != null) return; cur.said = ok; cur.done = true; if (!ok) cur.miss.push(0); record(!!ok); paint(); }
function known() {
  if (!cur) return; const KN = get(K_KNOWN, {}), k = id(cur.it), r = KN[k] || { n: 0 };
  r.n++; r.last = today(); KN[k] = r; put(K_KNOWN, KN);
  logSend([{ k: 't2path:' + k, r: 'known', qt: 't2path', ts: Date.now() }]); next();
}
function skip() {
  if (!cur) return; const d = day(), k = id(cur.it); if (!d.skip.includes(k)) d.skip.push(k); put(K_DAY, d);
  if (!cur.done) logSend([{ k: 't2path:' + k, r: 'skip', qt: 't2path', ts: Date.now() }]);
  next();
}
function off() { const d = day(); d.off = true; put(K_DAY, d); cur = null; next(); }
function unOff() { const d = day(); d.off = false; put(K_DAY, d); next(); }
function setTopic(v) { put(K_TOPIC, v); cur = null; FOL = null; if (VIEW === 'fol') return folPaint(); next(); }
function setMode(v) { put(K_MODE, v); cur = null; FOL = null; if (VIEW === 'fol') return folPaint(); next(); }
function rep(btn) {
  if (!cur || typeof repOpen !== 'function') return; const c = cur;
  repOpen(btn, { title: '這題哪裡怪？', k: 't2path:' + id(c.it), qt: 't2path',
    types: [['組出來的法文不自然／錯', 'ex'], ['中文怪', 'zh'], ['分類（種類／區塊）不對', 'judge'], ['選項有兩個都對', 'judge'], ['其他', 'other']],
    ctx: () => '題目：' + c.it.zh + '｜組句：' + sentence(c.it) + '｜Lucas：' + (c.it.luc || '').slice(0, 160) + '｜錯在第 ' + (c.miss.join(',') || '無') + ' 步｜畫面：' + repSnap(app(), 300) });
}
document.addEventListener('keydown', e => {
  const P = document.getElementById('t2Panel');
  if (!cur || VIEW !== 'drill' || !P || !P.classList.contains('active') || (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))) return;
  if (e.key === 'Enter') { const b = document.getElementById('tpNext'); if (b) b.click(); }
});
/* ── 🧩 湊滿練習：考試真題目 → 挑 3–4 塊 → 每塊問幾句 → 數到 10–12 句（12-10 Owen：題目少、要能湊滿）──
   題目＝考場島同一份（exam_t2_sits，137 題）；區塊從題目括號拆，對得上通用區塊就給那一塊的問句當提示
   自己開口、自己按 ＋1（口說不用麥克風）；⏱ 3 分半可開可不開 */
const K_FILL = K + '_fill';
const GEN_MAP = [
  [0, /activit|contenu|déroulement|programme|type|service|cours|atelier|spectacle|exposition|plat|repas|méthode|tâche|loisir|\bsport|visite|organisation|planning|préparation|modalité|menu|restaura|concert|attraction|circuit|musée|zoo|aquarium/i],
  [1, /horaire|durée|fréquence|date|calendrier|période|congé|délai/i],
  [2, /lieu|localisation|emplacement|transport|trajet|accès|quartier|situation|itinéraire|piste|distance|hébergement|destination|ville/i],
  [3, /prix|tarif|coût|budget|abonnement|formule|paiement|loyer|salaire|réduction|offre|frais/i],
  [4, /inscription|condition|démarche|document|niveau|règle|admission|contrat|emprunt|retour/i],
  [5, /participant|collègue|voisin|habitant|ambiance|personnalit|invité|professeur|gardien|accueil|médecin|membre|acteur|artiste|organisateur|personne|partenaire/i],
  [6, /équipement|matériel|instrument|vélo|pièce|chambre/i],
  [7, /conseil|avis|recommandation|intérêt|expérience|goût|habitude/i]];
let FILL = null, FT = null;
function aspects(fr) {
  const m = [...fr.matchAll(/\(([^)]{4,})\)/g)].pop() || /questions?\s+(?:sur|concernant)\s+([^.?!]+)/i.exec(fr); if (!m) return [];   /* 跳過 ami(e) 這種括號；沒括號的題目抓「des questions sur …」後面那串 */
  return m[1].replace(/\b(?:(?:le|la|les|votre|vos|ton|ta|tes|son|sa|ses|leur|leurs|ce|cette|ces|des|du)\s+|l['’])/gi, '').split(/,|\bet\b|\//).map(x => x.replace(/\betc\b\.?|…|\.\.\./g, '').trim()).filter(x => x.length > 1)
    .map(lab => { const g = GEN_MAP.find(r => r[1].test(lab)); return { lab, g: g ? g[0] : null }; });
}
function fillNew() {
  const d = day(), F = get(K_FILL, {}), t = today();
  const ok = D.sits.map((x, i) => i).filter(i => !(d.fskip || []).includes(i) && !(F[i] && t - F[i].last < 7) && !(FILL && FILL.i === i));
  const pool = ok.length ? ok : D.sits.map((x, i) => i);
  const i = pool[Math.floor(Math.random() * pool.length)], fr = D.sits[i][1];
  FILL = { i, step: 0, sel: [], chips: aspects(fr), n: {}, open: {}, oc: {}, done: false };
  if (FT) { clearInterval(FT); FT = null; }
}
const fillWho = fr => /pose-moi|\bton |\bta |\btes |\btu\b/i.test(fr) ? 'tu' : 'vous';
const fillTotal = () => Object.values(FILL.n).reduce((a, b) => a + b, 0);
function fillPaint() {
  const d = day();
  if (d.foff) { app().innerHTML = tabs() + `<div class="lv-done">今天先不湊滿了。<br><button class="lv-main" onclick="T2PATH.fUnOff()">還是要做</button></div>`; return; }
  if (!FILL) fillNew();
  const X = D.sits[FILL.i], fr = X[1], who = fillWho(fr), G = D.topics.G;
  let h = tabs() + `<div class="lv-tag">${esc((D.sitCats || {})[X[0]] || X[0])}・考試口說二・用 ${who}</div>` +
    `<div class="tp-sit fr">${esc(fr)} ${say(fr)}</div><details class="tp-zh"><summary>中文</summary>${esc(X[2])}</details>`;
  if (FILL.step === 0) {
    const chip = (key, lab, sub) => `<button class="tp-chip${FILL.sel.includes(key) ? ' on' : ''}" onclick="T2PATH.fSel('${key}')">${esc(lab)}${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
    h += `<div class="tp-sh">① 像考場那 2 分鐘：挑 3–4 塊要問的（題目括號裡的優先，不夠就加通用區塊）</div>` +
      (FILL.chips.length ? '' : `<div class="tp-note">這題沒列方向：直接從下面的通用區塊挑，或想想這個情境自己會擔心什麼。</div>`) +
      `<div class="tp-chips">${FILL.chips.map((c, k) => chip('a' + k, c.lab, c.g != null ? G.sides[c.g] : '')).join('')}</div>` +
      `<div class="tp-sh" style="margin-top:8px">通用區塊</div><div class="tp-chips">${G.sides.map((l, g) => chip('g' + g, l)).join('')}</div>` +
      `<div class="lv-btns" style="justify-content:center"><button class="go" ${FILL.sel.length < 2 ? 'disabled' : ''} onclick="T2PATH.fGo()">開始問（${FILL.sel.length} 塊）</button></div>`;
  } else {
    const tot = fillTotal();
    h += `<div class="tp-fillhead"><span>已問 <b>${tot}</b> 句・目標 10–12</span><button onclick="T2PATH.fTimer()" id="tpTimer">${FT ? '' : '⏱ 3 分半'}</button></div>`;
    if (who === 'tu') h += `<div class="tp-note">對朋友用 tu：提示裡的 vos／votre 換成 tes／ton／ta。</div>`;
    const ocCard = (k, lab, xs) => `<div class="tp-blkc${FILL.oc[k] ? ' on' : ''}"><div class="tp-blkr"><span>${lab}</span><span class="tp-cnt"><button class="${FILL.oc[k] ? 'go' : ''}" onclick="T2PATH.fOc('${k}')">${FILL.oc[k] ? '✓ 說了' : '說了'}</button></span></div>` +
      `<button class="tp-hbtn" onclick="T2PATH.fHint('oc_${k}')">${FILL.open['oc_' + k] ? '收起提示' : '💡 提示'}</button>${FILL.open['oc_' + k] ? `<div class="tp-hint">${ocList(xs)}</div>` : ''}</div>`;
    const OC = OPENCLOSE[who];
    h += ocCard('open', '🚪 開場：打招呼＋說來意', [OC.open, OC.ctx]);
    h += FILL.sel.map(key => {
      const a = key[0] === 'a' ? FILL.chips[+key.slice(1)] : null, g = a ? a.g : +key.slice(1), lab = a ? a.lab : G.sides[g], n = FILL.n[key] || 0;
      let hint = '';
      if (FILL.open[key]) {
        const xs = g != null ? D.items.filter(it => it.t === 'G' && it.s === g) : [];
        hint = `<div class="tp-hint">` + (xs.length ? xs.map(it => `<div class="tp-ex"><span class="fr">${sentHtml(it)}</span>${say(sentence(it))}<small>${esc(it.zh)}</small></div>`).join('') : '') +
          (a ? `<div class="tp-cue">「${esc(a.lab)}」套開頭：${['Q1', 'Q2', 'E1', 'C1', 'M1', 'Y1'].map(o => `<span class="tp-op fr">${esc(OPS[o].show)}</span>`).join('　')}</div>` : '') + `</div>`;
      }
      return `<div class="tp-blkc${n ? ' on' : ''}"><div class="tp-blkr"><span class="fr">${esc(lab)}</span>${a && g != null ? `<small>${esc(G.sides[g])}</small>` : ''}` +
        `<span class="tp-cnt"><button onclick="T2PATH.fN('${key}',-1)">－</button><b>${n}</b><button class="go" onclick="T2PATH.fN('${key}',1)">＋1 問了一句</button></span></div>` +
        `<button class="tp-hbtn" onclick="T2PATH.fHint('${key}')">${FILL.open[key] ? '收起提示' : '💡 提示'}</button>${hint}</div>`;
    }).join('');
    h += ocCard('close', '🚪 收尾：確認＋道謝', [OC.close]);
    if (FILL.done) {
      const tot2 = fillTotal(), blocks = FILL.sel.filter(k => FILL.n[k]).length;
      h += `<div class="tp-res">這題問了 ${tot2} 句、分 ${blocks} 塊。` + (tot2 < 10 ? `Lucas 說考場上大約 10–12 句：下次每塊再往下多問一句就夠了。` : `句數夠了 👍`) +
        (!FILL.oc.open || !FILL.oc.close ? `<br>開場、收尾各一兩句，背熟了每題都能用。` : '') + `</div>` +
        `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.fNext()">下一題</button></div>`;
    } else h += `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.fDone()">問完了</button></div>`;
  }
  h += `<div class="lv-exits"><button onclick="T2PATH.fSkip()">⏭ 換一題</button><button onclick="T2PATH.fOff()">今天先不要</button></div>`;
  app().innerHTML = h; bind();
}
function fSel(k) { const i = FILL.sel.indexOf(k); if (i >= 0) FILL.sel.splice(i, 1); else FILL.sel.push(k); fillPaint(); }
function fGo() { if (FILL.sel.length < 2) return; FILL.step = 1; fillPaint(); }
function fN(k, dx) { if (FILL.done) return; FILL.n[k] = Math.max(0, (FILL.n[k] || 0) + dx); fillPaint(); }
function fOc(k) { if (FILL.done) return; FILL.oc[k] = !FILL.oc[k]; fillPaint(); }
function fHint(k) { FILL.open[k] = !FILL.open[k]; fillPaint(); }
function fTimer() {
  if (FT) return; const end = Date.now() + 210000;
  const tick = () => { const b = document.getElementById('tpTimer'), left = Math.max(0, end - Date.now()), m = Math.floor(left / 60000), sec = Math.floor(left / 1000) % 60;
    if (b) b.textContent = left ? `⏱ ${m}:${String(sec).padStart(2, '0')}` : '⏱ 時間到'; if (!left) { clearInterval(FT); FT = null; } };
  FT = setInterval(tick, 500); tick();
}
function fDone() {
  FILL.done = true; if (FT) { clearInterval(FT); FT = null; }
  const F = get(K_FILL, {}), r = F[FILL.i] || { n: 0 }; r.n++; r.last = today(); r.q = fillTotal(); F[FILL.i] = r; put(K_FILL, F);
  logSend([{ k: 't2fill:' + FILL.i, r: 'ok', qt: 't2fill', q: fillTotal(), blocks: FILL.sel.length, ts: Date.now() }]);
  fillPaint();
}
function fNext() { fillNew(); fillPaint(); }
function fSkip() { const d = day(); d.fskip = d.fskip || []; if (!d.fskip.includes(FILL.i)) d.fskip.push(FILL.i); put(K_DAY, d); fNext(); }
function fOff() { const d = day(); d.foff = true; put(K_DAY, d); fillPaint(); }
function fUnOff() { const d = day(); d.foff = false; put(K_DAY, d); fillPaint(); }
/* ── 💬 接話：你問 → 考官回答 → 你接著追問（12-10 Owen：要解決追問）──
   考官回答和追問全部是 Claude 寫的（Owen 同意 T2 可用生成句，要標註）
   「反應＋換下一塊」永遠是合法的接法：選它不算錯，但會提醒這裡還有東西可以追（冤枉＝不好玩） */
const K_FOL = K + '_fol';
let FOL = null;
const fid = f => f.t + ':' + f.q;
function folPick() {
  const S = get(K_FOL, {}), KN = get(K_KNOWN, {}), d = day(), t = today(), topic = get(K_TOPIC, '');
  let ok = D.follow.filter(f => !(d.folskip || []).includes(fid(f)) && !(FOL && fid(FOL.f) === fid(f)) &&
    !(KN['fol:' + fid(f)] && t - KN['fol:' + fid(f)].last < 3 * KN['fol:' + fid(f)].n) && (topic === '' || topic === 'G' || String(f.t) === String(topic)));
  if (!ok.length) return null;
  const w = ok.map(f => { const r = S[fid(f)]; let x = r ? 1 + (r.miss || 0) : 1.8; if (r && r.day === t) x *= .15; return x; });
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ok.length; i++) { r -= w[i]; if (r <= 0) return ok[i]; }
  return ok[ok.length - 1];
}
function folNew() {
  const f = folPick(); if (!f) { FOL = { none: true }; return; }
  const others = D.follow.filter(x => x !== f && x.f !== f.f).sort(() => Math.random() - .5);
  const opts = [f.f].concat(others.filter(x => x.t === f.t).concat(others.filter(x => x.t !== f.t)).slice(0, 2).map(x => x.f)).sort(() => Math.random() - .5);
  const T = D.topics[f.t], who = (T && T.who) || (/\b(tu|ton|ta|tes|te|toi)\b|\bt'/i.test(f.q + ' ' + f.f) ? 'tu' : 'vous');
  FOL = { f, step: get(K_MODE, 'path') === 'say' ? -1 : 0, pick: [], miss: [], alt: false, opts, t0: Date.now(), said: null, rx: null, txt: false,
    who, hard: Math.random() < .2, resc: null };
  setTimeout(() => speak(f.a, FOL && FOL.hard ? 1.15 : 1), 300);
}
function ansHtml(f) {
  if (!f.foc) return esc(f.a);
  const i = f.a.indexOf(f.foc);
  return esc(f.a.slice(0, i)) + `<span class="tp-foc">${esc(f.foc)}</span>` + esc(f.a.slice(i + f.foc.length));
}
function folPaint() {
  const d = day();
  if (d.foloff) { app().innerHTML = tabs() + `<div class="lv-done">今天先不練接話了。<br><button class="lv-main" onclick="T2PATH.folUnOff()">還是要做</button></div>`; return; }
  if (!FOL) folNew();
  if (FOL.none) { app().innerHTML = tabs() + topicSel() + `<div class="lv-done">這個範圍今天能出的接話題都出完了 👍</div>`; FOL = null; return; }
  const f = FOL.f, T = D.topics[f.t], mv = MOVES.find(m => m.id === f.mv);
  let h = tabs() + topicSel() + `<div class="lv-tag">${esc(T.cat)}・${esc(T.title)}${T.who ? `・用 ${T.who}` : ''}</div>` +
    `<div class="tp-dlg"><div class="tp-me"><small>你問</small><span class="fr">${esc(f.q)}</span>${say(f.q)}</div>` +
    `<div class="tp-ex2"><small>考官${FOL.hard ? '（這題講比較快）' : ''}</small>` +
      (FOL.txt || FOL.resc != null || FOL.rx != null || FOL.step === 2 ? `<span class="fr">${ansHtml(f)}</span>${say(f.a)}<details class="tp-zh"${FOL.resc === 1 ? ' open' : ''}><summary>中文</summary>${esc(f.az)}</details>`
      : `<span>👂 先聽</span> <button class="tp-hbtn" onclick="T2PATH.folPlay(1)">🔊 再聽</button><button class="tp-hbtn" onclick="T2PATH.folPlay(.7)">🐢 慢速</button>` +
        (FOL.hard ? '' : ` <button class="tp-hbtn" onclick="T2PATH.folTxt()">看文字</button>`)) + `</div></div>` +
    (FOL.resc != null ? `<div class="tp-note">👍 考場上就這樣：說「${esc(RESCUE(FOL.who)[FOL.resc][0])}」，考官會${FOL.resc === 0 ? '再說一次（通常會放慢）' : '換個方式解釋'}。這不扣分。</div>` : '');
  if (FOL.step === -1) {
    h += `<div class="lv-hint" style="text-align:center">先聽 → 回一句反應（Ah d'accord…）→ 抓他講的一個點，用法文追問</div>` +
      `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.folReveal()">說好了，看答案</button></div>`;
  } else {
    if (!FOL.say) {
      h += `<div class="tp-step"><div class="tp-sh">① 先回一句反應（說出來，點你說的那個）${FOL.hard && FOL.resc == null ? '：聽不懂就先用救援句' : ''}</div><div class="tp-cs">` + REACT.map(([fr, zh], k) => {
        const cls = 'tp-c fr' + (FOL.rx != null ? (fr === FOL.rx ? ' right' : f.rx && fr === f.rx ? ' alt' : ' dim') : '');
        return `<button class="${cls}" ${FOL.rx != null ? 'disabled' : ''} onclick="T2PATH.folRx(${k})">${esc(fr)}</button>`;
      }).join('') + (FOL.rx == null && FOL.resc == null ? RESCUE(FOL.who).map(([fr], k) => `<button class="tp-c fr yn" onclick="T2PATH.folResc(${k})">🛟 ${esc(fr)}</button>`).join('') : '') + `</div>` + (FOL.rx != null && f.rx && FOL.rx !== f.rx ? `<div class="tp-note">可以！這裡「${esc(f.rx)}」也很順。</div>` : '') + `</div>`;
    }
    if (!FOL.say && FOL.rx != null) {
      const done0 = FOL.pick[0] != null;
      h += `<div class="tp-step"><div class="tp-sh">② 接著用哪一招追問？</div><div class="tp-cs">` + MOVES.map(m => {
        let cls = 'tp-c' + (done0 ? (m.id === f.mv ? ' right' : m.id === FOL.pick[0] ? (FOL.alt ? ' alt' : ' wrong') : ' dim') : '');
        return `<button class="${cls}" ${done0 ? 'disabled' : ''} onclick="T2PATH.folChoose(0,'${m.id}')"><b>${esc(m.name)}</b> <span class="fr tp-op">${esc(m.pat)}</span></button>`;
      }).join('') + `</div>`;
      if (done0 && FOL.alt) h += `<div class="tp-note">換下一塊永遠可以，不算錯。不過對方剛給了可以追的東西，先追一句「${esc(mv.name)}」再換塊，句數就多一句、也更像聊天。</div>`;
      else if (done0 && FOL.pick[0] !== f.mv) h += `<div class="tp-note">這裡用「${esc(mv.name)}」：${esc(mv.when)}</div>`;
      h += `</div>`;
      if (FOL.step >= 1) {
        const done1 = FOL.pick[1] != null;
        h += `<div class="tp-step"><div class="tp-sh">③ 你的下一句是？</div><div class="tp-cs">` + FOL.opts.map((o, k) => {
          let cls = 'tp-c fr' + (done1 ? (o === f.f ? ' right' : o === FOL.pick[1] ? ' wrong' : ' dim') : '');
          return `<button class="${cls}" ${done1 ? 'disabled' : ''} onclick="T2PATH.folChoose(1,${k})">${esc(o)}</button>`;
        }).join('') + `</div>` + (done1 && FOL.pick[1] !== f.f ? `<div class="tp-note">那句接不上考官剛說的話。</div>` : '') + `</div>`;
      }
    }
    if (FOL.step >= 2) {
      h += `<div class="tp-res"><div class="tp-path"><span>${esc(mv.name)}</span><b>›</b><span class="fr">${esc(mv.pat)}</span></div>` +
        (() => { const r = f.mv === 'E' ? '' : (FOL.rx || f.rx || "Ah d'accord."); const full = (r ? r + ' ' : '') + f.f;
          return `<div class="tp-sent fr">${esc(full)} ${say(full)}</div><div class="tp-src">${esc(f.fz)}${r ? `（前面先回「${esc(r)}」）` : ''}</div>`; })() +
        `<div class="tp-src">✏️ 考官的回答和這句追問都是 Claude 寫的</div></div>` +
        (FOL.say && FOL.said === null ? `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.folRate(1)">說得出來</button><button onclick="T2PATH.folRate(0)">還要想</button></div>`
          : `<div class="lv-btns" style="justify-content:center"><button class="go" id="tpNext" onclick="T2PATH.folNext()">下一題</button></div>`);
    }
  }
  h += `<div class="lv-exits"><button onclick="T2PATH.folKnown()">✓ 會了</button><button onclick="T2PATH.folSkip()">⏭ 這題跳過</button>` +
    `<button onclick="T2PATH.folOff()">今天先不要</button><button onclick="T2PATH.folRep(this)">🚩 回報</button></div>`;
  app().innerHTML = h; bind();
}
function folRecord(ok) {
  const S = get(K_FOL, {}), k = fid(FOL.f), r = S[k] || { n: 0, miss: 0 };
  r.n++; if (!ok) r.miss++; r.day = today(); r.last = Date.now(); S[k] = r; put(K_FOL, S);
  const d = day(); d.n++; put(K_DAY, d);
  logSend([{ k: 't2fol:' + k, r: ok ? 'ok' : 'bad', qt: 't2fol', ms: Date.now() - FOL.t0, ts: Date.now(), miss: FOL.miss.join(',') }]);
}
function folChoose(k, v) {
  if (!FOL || FOL.pick[k] != null || FOL.step !== k) return;
  const f = FOL.f;
  if (k === 0) { FOL.pick[0] = v; if (v !== f.mv) { if (v === 'E') FOL.alt = true; else FOL.miss.push(1); } FOL.step = 1; }
  else { const o = FOL.opts[v]; FOL.pick[1] = o; if (o !== f.f) FOL.miss.push(2); FOL.step = 2; folRecord(!FOL.miss.length); }
  folPaint();
}
function folRx(k) { if (!FOL || FOL.rx != null) return; FOL.rx = REACT[k][0]; folPaint(); }
function folPlay(r) { if (FOL && FOL.f) speak(FOL.f.a, r); }
function folResc(k) { if (!FOL || FOL.rx != null || FOL.resc != null) return; FOL.resc = k; folPaint(); speak(FOL.f.a, .7); }
function folTxt() { if (!FOL) return; FOL.txt = true; folPaint(); }
function folReveal() { if (!FOL) return; FOL.step = 2; FOL.say = true; FOL.said = null; folPaint(); }
function folRate(ok) { if (!FOL || FOL.said != null) return; FOL.said = ok; if (!ok) FOL.miss.push(0); folRecord(!!ok); folPaint(); }
function folNext() { FOL = null; folPaint(); }
function folKnown() { if (!FOL || !FOL.f) return; const KN = get(K_KNOWN, {}), k = 'fol:' + fid(FOL.f), r = KN[k] || { n: 0 }; r.n++; r.last = today(); KN[k] = r; put(K_KNOWN, KN); folNext(); }
function folSkip() { if (!FOL || !FOL.f) return; const d = day(); d.folskip = d.folskip || []; d.folskip.push(fid(FOL.f)); put(K_DAY, d); folNext(); }
function folOff() { const d = day(); d.foloff = true; put(K_DAY, d); FOL = null; folPaint(); }
function folUnOff() { const d = day(); d.foloff = false; put(K_DAY, d); folPaint(); }
function folRep(btn) {
  if (!FOL || !FOL.f || typeof repOpen !== 'function') return; const c = FOL;
  repOpen(btn, { title: '這題哪裡怪？', k: 't2fol:' + fid(c.f), qt: 't2fol',
    types: [['考官回答不自然', 'ex'], ['追問不自然／錯', 'ex'], ['招式分類不對（別招也行）', 'judge'], ['中文怪', 'zh'], ['其他', 'other']],
    ctx: () => '你問：' + c.f.q + '｜考官：' + c.f.a + '｜追問：' + c.f.f + '｜選了：' + (c.pick.join(',') || '還沒選') + '｜畫面：' + repSnap(app(), 300) });
}
window.T2PATH = { mHub, mL1, mL2, mFind, mStop, mKnown, folRx, folTxt, folPlay, folResc, folChoose, folReveal, folRate, folNext, folKnown, folSkip, folOff, folUnOff, folRep, open, next, choose, reveal, rate, known, skip, off, unOff, setTopic, setMode, rep, fSel, fGo, fN, fOc, fHint, fTimer, fDone, fNext, fSkip, fOff, fUnOff };
})();
