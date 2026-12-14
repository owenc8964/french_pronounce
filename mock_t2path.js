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
  M1: { slot: 'inf', show: 'Comment faire pour…', hint: '怎麼做、怎麼去：後面接動詞原形', pre: () => 'Comment faire pour ' },
  E1: { slot: 'def', show: 'Comment est ／ Comment sont…', hint: '「…怎麼樣」：請對方描述、評價', pre: gn => /p$/.test(gn) ? 'Comment sont ' : 'Comment est ' },
  O1: { slot: 'def', show: 'Où se trouve(nt)…', hint: '某個東西在哪裡', pre: gn => /p$/.test(gn) ? 'Où se trouvent ' : 'Où se trouve ' },
  O2: { slot: 'inf', show: "Où est-ce qu'on peut…", hint: '在哪裡可以做某件事：後面接動詞原形', pre: () => "Où est-ce qu'on peut " },
  /* 12-12 Owen：「C'est quand, … 感覺太口語」→ 主要問法換成 …est-ce que＋一句話；口語的「Tu pars quand ?」收在換個說法 */
  W1: { slot: 'cl', show: 'Quand est-ce que…', hint: '哪一天、什麼時候：後面接一句普通的話（主詞＋動詞）', pre: (gn, th) => vowel(th) ? "Quand est-ce qu'" : 'Quand est-ce que ' },
  W2: { slot: 'cl', show: 'À quelle heure est-ce que…', hint: '幾點：後面接一句普通的話（主詞＋動詞）', pre: (gn, th) => vowel(th) ? "À quelle heure est-ce qu'" : 'À quelle heure est-ce que ' },
  R1: { slot: 'def', show: 'Qui est ／ Qui sont…', hint: '是誰', pre: gn => /p$/.test(gn) ? 'Qui sont ' : 'Qui est ' },
  P1: { slot: 'cl', show: 'Pourquoi est-ce que…', hint: '為什麼：後面接一句普通的話（主詞＋動詞）', pre: (gn, th) => vowel(th) ? "Pourquoi est-ce qu'" : 'Pourquoi est-ce que ' },
  Y1: { slot: 'indef', show: "Est-ce qu'il y a…", hint: '有沒有：後面接 un／une／des＋名詞', pre: () => "Est-ce qu'il y a " },
  Y2: { slot: 'inf', show: "Est-ce qu'on peut…", hint: '可不可以：後面接動詞原形', pre: () => "Est-ce qu'on peut " },
  Y3: { slot: 'cl', show: 'Est-ce que…', hint: '是不是、…嗎：後面接一句普通的話', pre: (gn, th) => vowel(th) ? "Est-ce qu'" : 'Est-ce que ' },
};
const TYPES = [
  { id: 'quoi', br: 'open', name: '什麼／哪些／哪個', cue: '中文有「什麼、哪些、哪個」；⚠️ 費用、時間表、最好的季節也走這裡：法文當成一樣東西來問', ops: ['Q1', 'Q2'] },
  { id: 'combien', br: 'open', name: '多少、多久、多遠', cue: '中文有「多少錢、幾個、多久、多遠」', ops: ['C1', 'C2', 'C3'] },
  { id: 'comment', br: 'open', name: '怎麼進行／怎麼去／怎麼做', cue: '中文有「怎麼、如何」＋動作', ops: ['M1'] },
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
  { id: 'E', name: '附和＋換下一塊', when: '這一塊問完了 → 先回一句，再換話題', pat: 'D\'accord ! Et pour … ?' }];
/* ── 小變化：三種說法（12-10 Owen 定案：「太複雜我一定跳過，太簡單會考不好，重點是要有點小變化」）──
   直接問（原句）／客氣：Je voudrais savoir ＋ 疑問詞（只配不用轉換的開頭）／口語：把東西先講、句尾 c'est où ? 之類
   ⭐ 口語的上限＝Lucas 的 100 問（12-12 Owen：「不要比 Lucas 給的一百句口語就好，不用超正式」）：他有 Ça va durer combien de temps ?、Comment ça se passe ?，
   所以疑問詞放後面可以；⛔ C'est quoi／Il y a quoi／C'est qui、Pourquoi＋直接接主詞，一百句裡都沒有，不放
   ⛔ 不放 Pourriez-vous、si 子句、倒裝：要現場轉換文法，會拖慢也容易錯 */
const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
const qu = gn => ({ ms: 'quel est', fs: 'quelle est', mp: 'quels sont', fp: 'quelles sont' })[gn];
const pl = gn => /p$/.test(gn);
const dE = th => /^[aeiouyhâéèêîô]/i.test(th) ? "d'" + th : 'de ' + th;
const ALTS = {
  Q1: (th, gn) => [['客氣', `Je voudrais savoir ${qu(gn)} ${th}.`]],
  C1: (th, gn) => [['客氣', `Je voudrais savoir combien ${pl(gn) ? 'coûtent' : 'coûte'} ${th}.`], ['口語', `Ça coûte combien, ${th} ?`]],
  C2: th => [['客氣', `Je voudrais savoir combien il y a ${dE(th)}.`]],
  C3: (th, gn) => [['客氣', `Je voudrais savoir combien de temps ${pl(gn) ? 'durent' : 'dure'} ${th}.`], ['口語', `Ça dure combien de temps, ${th} ?`]],
  M1: th => [['客氣', `Je voudrais savoir comment on fait pour ${th}.`], ['口語', `Comment on fait pour ${th} ?`]],
  E1: (th, gn) => [['客氣', `Je voudrais savoir comment ${pl(gn) ? 'sont' : 'est'} ${th}.`], ['口語', `${cap(th)}, c'est comment ?`]],
  O1: (th, gn) => [['客氣', `Je voudrais savoir où ${pl(gn) ? 'se trouvent' : 'se trouve'} ${th}.`], ['口語', `${cap(th)}, c'est où ?`]],
  O2: th => [['客氣', `Je voudrais savoir où on peut ${th}.`], ['口語', `On peut ${th} où ?`]],
  W1: th => [['客氣', `Je voudrais savoir quand ${th}.`], ['口語', `${cap(th)} quand ?`]],
  W2: th => [['客氣', `Je voudrais savoir à quelle heure ${th}.`], ['口語', `${cap(th)} à quelle heure ?`]],
  R1: (th, gn) => [['客氣', `Je voudrais savoir qui ${pl(gn) ? 'sont' : 'est'} ${th}.`]],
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

/* ── 開場與收尾：各一句就好（Claude 寫的通用句）──
   [ ] 裡面＝換成這一題的情況（畫面上藍色）。12-12 Owen：「開場的例句也對一下那一百句」→ j'aurais／alors／j'aimerais 比一百句正式，換成現在式 j'ai… */
const OPENCLOSE = {
  vous: { open: "Bonjour, j'ai quelques questions à vous poser.", ctx: "Je cherche [un appartement], et j'ai besoin de quelques informations.", close: "Donc, si je comprends bien, …, c'est ça ? Merci beaucoup !",
    zh: ['您好，我有幾個問題想請教。', '我在找房子，需要一些資訊。（藍色換成這題的情況）', '所以，如果我沒理解錯，是…，對嗎？非常感謝！'] },
  tu: { open: "Salut ! J'ai quelques questions à te poser.", ctx: "Je voudrais [habiter au Québec], et j'ai besoin de tes conseils.", close: "Donc, si je comprends bien, …, c'est ça ? Super, merci !",
    zh: ['嗨！我有幾個問題想問你。', '我想去魁北克住，需要你的建議。（藍色換成這題的情況）', '所以，如果我沒理解錯，是…，對嗎？太好了，謝謝！'] } };

function build(op, th, gn) { const O = OPS[op]; return { pre: O.pre(gn, th), th, post: ' ?' }; }
const sentence = it => { const b = build(it.op, it.th, it.gn); return b.pre + b.th + b.post; };
const norm = s => String(s || '').replace(/[’]/g, "'").replace(/\s+/g, ' ').replace(/\s*\?\s*$/, '').trim().toLowerCase();
const gnTag = gn => ({ ms: '陽', fs: '陰', mp: '陽・複', fp: '陰・複' })[gn] || '';
if (typeof module !== 'undefined') { module.exports = { OPS, TYPES, build, sentence, norm, alts, OPENCLOSE, REACT, RESCUE }; return; }

let D = null, LOAD = 0, VIEW = 'idea';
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
  return `<span class="tp-op">${esc(b.pre)}</span><span class="tp-th">${esc(b.th)}</span>${esc(b.post).replace(' ', '&nbsp;')}`;
}

function open(v) {
  if (v) VIEW = v;
  if (LOAD === 2) return render();
  if (LOAD === 1) return;
  LOAD = 1; app().innerHTML = '載入中…';
  const sc = document.createElement('script'); sc.src = DATA_DIR + 'lucas/t2path.js?v=' + Date.now();
  sc.onload = () => { D = window.LT2PATH; const s2 = document.createElement('script'); s2.src = DATA_DIR + 'lucas/t2s.js?v=' + Date.now(); s2.onload = s2.onerror = () => { LOAD = 2; render(); }; document.head.appendChild(s2); };
  sc.onerror = () => { LOAD = 0; app().innerHTML = '<div class="msg">問句脈絡的資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>'; };
  document.head.appendChild(sc);
}
/* 12-12 閱讀動線：所有分頁同一個外框（show）、同一種句子列（rows：喇叭固定在左、法文、中文緊跟在後）
   原則：視線只往下走。點了之後內容在同一個位置換掉，⛔ 不把答案放到畫面另一頭；做完的步驟收成一行 */
/* 12-13 Owen：「你要有邏輯的收掉，合併那些功能，全有全無也很奇怪」「要看脈絡圖還要點一堆，又變得更不順暢」→ 沒有首頁，打開就在練習裡，全部一下到：
   練：想問什麼（併入 練情境、這句怎麼問、演練、問句選擇題、湊滿）、接話　查：脈絡圖、單字、Lucas 句子（併入 總覽、100 問、問句統整）
   ⛔ 新功能先想併進哪一個，不要再多開分頁 */
function tabs() {
  const d = day();
  const b = (v, t) => `<button class="${VIEW === v ? 'on' : ''}" onclick="T2PATH.open('${v}')">${t}</button>`;
  return `<div class="tp-tabs">${b('idea', '想問什麼')}${b('fol', '接話')}${b('map', '脈絡圖')}${b('lib', '單字')}${b('luc', 'Lucas 句子')}</div>`;
}
const show = (body, wide) => { const n = day().n; app().innerHTML = `<div class="tp">${tabs()}<div class="tp-body${wide ? ' wide' : ''}">${body}${n && !wide ? `<div class="tp-today">今天問了 ${n} 句</div>` : ''}</div></div>`; bind(); };
/* 句子組（12-12 第二輪，Owen：「中文的重點不明確、容易跳行、讀得很累」）：中文在上、法文緊貼在下，一組一組讀，⛔ 不再左右分欄
   xs：{ fr（已轉義的 HTML）, say（要唸的字，空＝不給喇叭）, zh（HTML）, tag, alts } */
const rows = xs => `<div class="tp-ls">` + xs.map(x => `<div class="it${x.zh ? '' : ' nz'}"><span class="s">${x.say ? say(x.say) : ''}</span><div class="b">` +
  (x.zh ? `<div class="z">${x.tag ? `<span class="tp-tag ${x.tag === '考官' ? 'ex' : 'on'}">${x.tag}</span>` : ''}${x.zh}</div>` : '') + `<div class="f fr">${!x.zh && x.tag ? `<span class="tp-tag on">${x.tag}</span>` : ''}${x.fr}</div>` +
  (x.alts && x.alts.length ? `<div class="al"><div class="alh">同一句，換個說法</div>${x.alts.map(a => `<div class="a">${say(a.fr)}<span class="tp-tag on">${a.tag}</span><span class="fr">${esc(a.fr)}</span></div>`).join('')}</div>` : '') + `</div></div>`).join('') + `</div>`;
const useZh = z => esc(z).replace(/（([^（）]*)）$/, '<small>$1</small>');
/* 對話＝泡泡（12-12 Owen：「連續性的對話要跟條列式的問題做區別」）：考官靠左、你靠右，照順序往下。xs：{ me, fr（HTML）, say, zh, note（泡泡前面的小提示） } */
const chat = xs => `<div class="tp-chat">` + xs.map(x => (x.note ? `<div class="nt">${x.note}</div>` : '') +
  `<div class="bu ${x.me ? 'me' : 'ex'}"><div class="w">${x.me ? '你' : '考官'}${x.say ? say(x.say) : ''}</div><div class="z">${esc(x.zh)}</div><div class="f fr">${x.fr.replace(/ ([?!])/g, '&nbsp;$1')}</div></div>`).join('') + `</div>`;
const rxZh = r => ((REACT.find(x => x[0] === r) || ['', ''])[1]).replace(/（.*）$/, '');
function folChat(f, half) {
  const q = f.qz ? { zh: f.qz } : D.items.find(it => sentence(it) === f.q), r = f.mv === 'E' ? '' : f.rx;
  const ex = half && f.foc ? `<span class="dim">${esc(f.a.slice(0, f.a.indexOf(f.foc)))}</span><span class="tp-foc">${esc(f.foc)}</span><span class="dim">${esc(f.a.slice(f.a.indexOf(f.foc) + f.foc.length))}</span>` : ansHtml(f);
  return chat([{ me: 1, fr: esc(f.q), say: f.q, zh: q ? q.zh : '' }, { fr: ex, say: f.a, zh: f.az },
    { me: 1, fr: (r ? `<span class="rx">${esc(r)}</span> ` : '') + esc(f.f), say: (r ? r + ' ' : '') + f.f, zh: (r ? rxZh(r) + '！' : '') + f.fz, note: f.foc ? `聽到 <b class="fr">${esc(f.foc)}</b>，拿來問` : '' }]);
}
const txRow = (fr, zh, tag) => ({ fr: esc(fr).replace(/\[(.*?)\]/g, '<span class="tp-th">$1</span>'), say: fr.includes('…') ? '' : fr.replace(/[[\]]/g, ''), zh: useZh(zh || ''), tag });
/* 做完的步驟：一行。st＝ok／alt／bad */
const doneLine = (lab, st, right, picked, note) => `<div class="tp-dn ${st}"><span class="n">${lab}</span><span>${st === 'bad' ? `<s>${picked}</s> → ` : ''}<b>${right}</b></span></div>${note ? `<div class="tp-note">${note}</div>` : ''}`;
/* 新的一步如果掉到畫面外，捲到剛好看得到 */
function reveal1() { const e = app().querySelector('.tp-res') || app().querySelector('.tp-step'); if (!e) return; const r = e.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
function render() { if (VIEW === 'fol') return folPaint(); if (VIEW === 'map') return mapPaint(); if (VIEW === 'lib') return show(libHtml(), true); if (VIEW === 'luc') return LT2P.lib(); idPaint(); }

/* ── 🗺 脈絡圖 ── */
/* ── 🗺 脈絡圖＝網（12-11 Owen：「條列式已經是把網又重新條列呈現了，要改成真的脈絡圖，有體感的找路」）──
   上面一條對話線（開場→打開一塊→聽→反應→追問→換下一塊→收尾）；點一站，下面長出它的分支；點分支再長一層；最下面是那個節點的內容
   同一種有兩個以上開頭時，第一張攤開、其他先收著（frSec）；原本在圖上點三層的「找路」已改成一題點一次的「這句怎麼問？」（askPaint） */
/* 12-12 重排：線在最上面；站往下接一個框，左邊是這站的選項、右邊是內容，選一個就把它的開頭和例句全部攤開（⛔ 不再分兩次點） */
/* 第 4 欄 1＝串接（開場／附和／收尾）：虛線＋虛線框，字小一級；實心的大站才是要花腦力的（Owen：「回一句本身是串接，跟開場收尾一樣，以虛線或括號呈現」） */
/* 12-14 Owen：「共用的句子應該可以加進脈絡圖，畢竟他是思考脈絡」→ 最前面一站「認題型」（考試先有兩分鐘準備，就是在做這件事）；各種問法底下也列出屬於它的共用句 */
const HUBS = [['ty', '認題型', '#7fb8f0'], ['oc', '開場', '#b3a68c', 1], ['open', '開新話題', '#f0b93a'], ['lis', '抓關鍵字', '#4fc3d0'], ['rx', '附和', '#b3a68c', 1], ['fol', '追問', '#b39af0'], ['end', '收尾', '#b3a68c', 1]];
const SHORT = { quoi: '什麼／哪些', combien: '多少', comment: '怎麼', eval: '…怎麼樣', ou: '在哪裡', quand: '什麼時候', qui: '誰', pourquoi: '為什麼', ya: '有沒有', peut: '可以…嗎', oui: '…嗎？' };
let MS = { hub: 'ty', l1: null }, MSI = null;   /* MSI：圖上次停的是哪一題，換題才重新對到題型 */
function kids(hub) {
  if (hub === 'ty') return [{ id: 't:*', lab: '每題都能問' }].concat(D.types.map((T, i) => ({ id: 't:' + i, lab: T.n.split('、')[0] })));
  if (hub === 'open') return TYPES.filter(t => t.br === 'open').map(t => ({ id: 'c:' + t.id, lab: SHORT[t.id] }));
  if (hub === 'fol') return MOVES.map(m => ({ id: 'm:' + m.id, lab: m.name })).concat(TYPES.filter(t => t.br === 'yn').map(t => ({ id: 'c:' + t.id, lab: SHORT[t.id], yn: 1 })));
  return [];   /* 其他站內容短，直接整站攤開 */
}
const HUBTIP = { oc: ['開場', '打招呼、說來意，再說一句自己的狀況就可以開始問。'],
  lis: ['抓關鍵字', '考官回答時不用全懂，抓一個聽得懂的字（時間、價錢、地方）就能追問。'], rx: ['附和', '他講完，你先應一聲再往下問，馬上像在聊天。哪一個都不會錯。'],
  end: ['收尾', '用自己的話確認一次，再道謝。'] };
function lineHtml() {
  return `<div class="tm-line"><div class="tm-loop"><span>問完一塊，換下一塊（4–5 次）</span></div>` + HUBS.map(([hid, lab, c, link]) =>
    `<button class="tm-h${link ? ' link' : ''}${MS.hub === hid ? ' on' : ''}" style="--c:${c}" onclick="T2PATH.mHub('${hid}')"><span>${lab}</span>${link ? '' : '<i></i>'}</button>`).join('') + `</div>`;
}
function railHtml() {
  const K1 = kids(MS.hub); if (!K1.length) return '';
  return `<div class="tm-rail">` + K1.map((k, i) => (k.yn && !K1[i - 1].yn ? `<div class="tm-grp">是非題（確認用）</div>` : '') +
    `<button class="tm-k${MS.l1 === k.id ? ' on' : ''}" onclick="T2PATH.mL1('${k.id}')"><i></i>${esc(k.lab)}</button>`).join('') + `</div>`;
}
const sec = (title, cue, body) => `<section class="tp-sec"><h4>${title}${cue ? `<small>${cue}</small>` : ''}</h4>${body}</section>`;
const head = (t, cue) => { const [a, b] = cue.split('；⚠️'); return `<header class="tm-hd"><h3>${esc(t)}</h3><p>${esc(a)}</p>${b ? `<p class="w">⚠️ ${esc(b.trim())}</p>` : ''}</header>`; };
/* 12-14 Owen：「還是要以好記，有想法跟文法並行，這樣比較不會錯」→ 一個想法一個開頭：想法（大）→ 開頭（金）→ 一條文法 → 只換後面（藍）。
   開頭、文法、例句都在 assets/tcf/lucas/t2frames.txt，例句只有共用句和 Lucas 原句（⛔ 不再放 Claude 照模板組的）。
   第一張攤開，其他先收著但看得到想法和開頭；沒有共用句的標「備用」 */
const frFr = (m, whole) => { const e = x => esc(x).replace(/ \?$/, '&nbsp;?'); if (whole) return e(m);
  const i = m.indexOf('['); return (i > 0 ? `<span class="tp-op">${esc(m.slice(0, i))}</span>` : '') + m.slice(i).split(/(\[.*?\]|<.*?>)/).map(x => x[0] === '[' ? `<span class="tp-th">${esc(x.slice(1, -1))}</span>` : x[0] === '<' ? `<span class="tp-op">${esc(x.slice(1, -1))}</span>` : e(x)).join(''); };
const frRows = F => { const q = idSort(F.q), r = xs => rows(xs.map(x => ({ fr: frFr(x.m, F.whole), say: x.m.replace(/[[\]<>]/g, ''), zh: esc(x.z) + (x.id ? idStar(x) : '') })));
  return r(q.slice(0, 5)) + (q.length > 5 ? `<details class="id-all"><summary>同一個開頭，還有 ${q.length - 5} 句</summary>${r(q.slice(5))}</details>` : ''); };
function frSec(F, k, all) {
  if (F.whole) return `<section class="tp-sec op whole"><h4>整句直接用</h4><p class="how">${esc(F.rule)}</p>${frRows(F)}</section>`;
  const one = all.filter(x => !x.whole).length === 1, H = `<h4>${esc(F.want)}${F.q.some(x => x.id) ? '' : '<small>備用</small>'}</h4><div class="opn fr">${esc(F.open)}</div>`, B = `<p class="how"><b>文法</b>${esc(F.rule)}</p>${frRows(F)}`;
  return one ? `<section class="tp-sec op">${H}${B}</section>` : `<details class="tp-sec op fold"${all.findIndex(x => !x.whole) === k ? ' open' : ''}><summary><div>${H}</div><i></i></summary>${B}</details>`;
}
/* 收尾：① 確認兩種都一樣 ② 差別只在道謝道別 ③ 各一段完整對話（Claude 寫的） */
function endHtml() {
  const V = ['Merci beaucoup pour votre aide. Bonne journée !', '非常感謝您的幫忙，祝您有美好的一天！'], T = ['Super, merci pour tes conseils ! À bientôt !', '太好了，謝謝你的建議！下次見！'];
  const t = (who, cue, xs) => sec('例子：' + who, cue, chat(xs.map(([me, fr, zh]) => ({ me, fr: esc(fr), say: fr, zh }))));
  return `<section class="tp-sec op"><h4>① 先確認：vous 和 tu 都一樣</h4><div class="opn fr">Donc, si je comprends bien, …, c'est ça ?</div><p class="how">所以，如果我沒理解錯，是…，對嗎？（「…」放你剛剛聽到的重點）</p></section>` +
    sec('② 再道謝、道別：差別在這裡', '', rows([txRow(V[0], V[1], 'vous'), txRow(T[0], T[1], 'tu')])) +
    t('對仲介，用 vous', '', [[1, "Donc, si je comprends bien, le loyer est de 900 dollars et je peux visiter samedi, c'est ça ?", '所以，如果我沒理解錯，租金是 900 元，我星期六可以去看房，對嗎？'], [0, "Oui, c'est ça. Samedi à dix heures.", '對，沒錯。星期六十點。'], [1, 'Parfait. ' + V[0], '好極了。' + V[1]]]) +
    t('對朋友，用 tu', '', [[1, "Donc, si je comprends bien, le film dure deux heures et je peux le voir en ligne, c'est ça ?", '所以，如果我沒理解錯，電影兩小時，可以在線上看，對嗎？'], [0, "Oui, c'est ça. Tu vas adorer !", '對，沒錯。你一定會很喜歡！'], [1, T[0], T[1]]]);
}
/* 認題型：固定句照問的順序，一塊一塊往下走，最後請教對方 */
function typeHtml() {
  const C = D.core.C.q, go = T => `<div class="lv-btns"><button class="go" onclick="T2PATH.idTypeGo(${D.types.indexOf(T)})">練這類的題</button></div>`;
  if (MS.l1 === 't:*') return head('每題都能問', '哪一種題型都用得到。一塊問完接不下去，就從這裡挑一句。') + sec('共用句', '', idRows(C));
  const T = D.types[+MS.l1.slice(2)], G = [];
  T.q.filter(q => q.id[0] !== 'C').forEach(q => { const k = q.id[0], g = G.find(x => x.k === k); if (g) g.q.push(q); else G.push({ k, q: [q] }); });
  const top = T.q.filter(q => q.id[0] === 'C'), end = C.filter(q => /^C[01]$/.test(q.id));
  return head(T.n, '看到這類題，照這個順序問。') + `<div class="tm-flow">` + (top.length ? sec('看法和推薦', '', idRows(top)) : '') + G.map(g => sec(esc(D.core[g.k].n), '', idRows(g.q))).join('') + sec('最後請教對方', '', idRows(end)) + `</div>` + go(T);
}
/* 圖上的接話例子，你問的那句也要用圖上教的開頭 */
const mapFol = (mv, n) => { const a = D.follow.filter(x => x.mv === mv); return a[n] || a[0]; };
function contentHtml() {
  if (MS.hub === 'ty') return typeHtml();
  const h = MS.hub, oc = (w, ks) => { const O = OPENCLOSE[w], a = [O.open, O.ctx, O.close]; return rows(ks.map(k => txRow(a[k], O.zh[k]))); };
  const two = ks => sec('用 vous', '店員、仲介、櫃台、同事', oc('vous', ks)) + sec('用 tu', '朋友、鄰居', oc('tu', ks));
  if (HUBTIP[h]) {
    const H = head(HUBTIP[h][0], HUBTIP[h][1]);
    if (h === 'oc') return H + two([0, 1]);
    if (h === 'end') return H + endHtml();
    if (h === 'rx') return H + sec('挑一個說', '', rows(REACT.map(([fr, zh]) => txRow(fr, zh))));
    const f = mapFol('A', 1);
    return H + sec('聽到一個字，就拿來問', '灰色的沒聽懂也沒關係', folChat(f, 1)) +
      sec('🛟 真的沒聽懂', '用救援句，不扣分', rows(RESCUE('vous').map(([fr, zh]) => txRow(fr, zh)).concat([txRow(RESCUE('tu')[0][0], '可以再說一次嗎？（對朋友）')])));
  }
  if (MS.l1.startsWith('m:')) {
    const m = MOVES.find(x => 'm:' + x.id === MS.l1), f = mapFol(m.id, 0), [a, b] = m.when.split(' → ');
    return head(m.name, a) + `<section class="tp-sec op"><h4>${esc(b || m.name)}</h4><div class="opn fr">${esc(m.pat)}</div>${f ? folChat(f) : ''}</section>`;
  }
  const t = TYPES.find(x => 'c:' + x.id === MS.l1);
  return head(t.name, t.cue) + D.frames[t.id].map(frSec).join('');
}
/* 一路往下讀：同站下一個 → 下一站 */
function after() {
  const K1 = kids(MS.hub), i = K1.findIndex(k => k.id === MS.l1);
  if (i >= 0 && K1[i + 1]) return { hub: MS.hub, l1: K1[i + 1].id, lab: K1[i + 1].lab };
  const j = HUBS.findIndex(h => h[0] === MS.hub); return HUBS[j + 1] ? { hub: HUBS[j + 1][0], lab: HUBS[j + 1][1] } : null;
}
function readHtml() {
  const n = after();
  return contentHtml() + `<div class="tm-foot"><small class="tp-cue">${MS.hub === 'ty' ? '都是 Lucas 的句子，<span class="tp-th">藍色</span>換成那一題的名詞' : MS.l1 && MS.l1[0] === 'c' ? '都是 Lucas 的句子，<span class="tp-op">金色</span>是開頭，<span class="tp-th">藍色</span>可以換' : '✏️ 這一站的例子是 Claude 組的'}</small>${n ? `<button onclick="T2PATH.mNext()">${esc(n.lab)} →</button>` : ''}</div>`;
}
function mapHtml() {
  const C = (HUBS.find(h => h[0] === MS.hub) || [0, 0, '#4a5670'])[2], rail = railHtml();
  return     `<div class="tm-map" style="--c:${C}">${lineHtml()}<div class="tm-box${rail ? '' : ' solo'}">${rail}<div class="tm-pane">${readHtml()}</div></div></div>`;
}
/* 正在練某一題時打開圖 → 直接停在那一題的題型 */
function mapPaint() {
  const i = IDEA && IDEA.i; if (MS.hub === 'ty' && (MS.l1 == null || (i != null && MSI !== i))) { MS.l1 = 't:' + (i == null ? '*' : D.types.indexOf(idType(i))); MSI = i; }
  show(mapHtml(), true);
}
const first = h => (kids(h)[0] || { id: null }).id;
function mHub(h) { MS = { hub: h, l1: h === 'ty' ? null : first(h) }; mapPaint(); }
function mL1(k) { MS.l1 = k; mapPaint(); }
function mNext() { const n = after(); if (!n) return; MS = { hub: n.hub, l1: n.l1 || first(n.hub) }; mapPaint(); const e = app().querySelector('.tm-map'); if (e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'start' }); }

/* 考題（12-12 Owen：「還是要以考題為主，演練要把最一開始的題目丟上去」）：法文原題＋一句白話，整段中文收起來；同一個考題連問幾句再換（STK） */
const sceneHtml = t => { const T = D.topics[t]; return `<div class="tp-exam"><div class="h"><span>考題</span>${T.fr ? say(T.fr) : ''}${get(K_TOPIC, '') !== '' ? '' : '<button class="sw" onclick="T2PATH.swap()">換一個考題</button>'}</div>` +
  `<div class="fr q">${esc(T.fr || '')}</div><details><summary>${esc(T.scene || T.title)}</summary>${esc(T.zh || '')}</details></div>`; };
let STK = null;   /* { t, n }：現在這個考題、已經連出幾題 */
const STKN = 5;
/* 同一個考題還有題就先留在這題；滿 5 題或出完才放開（回傳要從哪些題裡挑） */
const stick = ok => { if (STK && STK.n < STKN) { const a = ok.filter(x => String(x.t) === STK.t); if (a.length) return a; } const b = STK ? ok.filter(x => String(x.t) !== STK.t) : ok; return b.length ? b : ok; };
const stuck = x => { if (x) STK = STK && STK.t === String(x.t) && STK.n < STKN ? { t: STK.t, n: STK.n + 1 } : { t: String(x.t), n: 1 }; return x; };
function swap() { if (STK) STK.n = STKN; folNext(); }
/* ── 📖 分類單字：情境 → 區塊 → 要問的東西 ── */
function libHtml() {
  const tids = Object.keys(D.topics).map(k => k === 'G' ? k : +k);
  return `<div class="tp-intro">每個情境照區塊排，<span class="tp-th">藍色</span>是可以填進開頭的東西。標「陽／陰」的是名詞，決定要用 Quel 還是 Quelle；` +
    `沒標的是動詞原形或一句話，接在 pour／peut／que 後面。</div>` +
    tids.map(t => {
      const T = D.topics[t], its = D.items.filter(it => it.t === t);
      return `<details class="qs-cat"><summary><span class="t3-cat">${esc(T.cat)}</span> ${esc(T.title)}${T.who ? ` <small>用 ${T.who}</small>` : ''}</summary><div class="tp-cols">` +
        T.sides.map((lab, s) => {
          const xs = its.filter(it => it.s === s); if (!xs.length) return '';
          const uniq = []; xs.forEach(it => { if (!uniq.some(u => u.th === it.th)) uniq.push(it); });
          return `<div class="tp-blk"><div class="tp-blkh">${esc(lab)}</div><div class="tp-wd">` + uniq.map(it =>
            `<div>${say(it.th)}<p><span class="z">${esc(it.thz)}</span><span class="tp-th fr">${esc(it.th)}</span>${gnTag(it.gn) ? `<span class="tp-gn">${gnTag(it.gn)}</span>` : ''}</p></div>`).join('') + `</div></div>`;
        }).join('') + `</div></details>`;
    }).join('');
}

function topicSel() {
  const topic = get(K_TOPIC, ''), mode = get(K_MODE, 'path');
  return `<div class="tp-sel"><select onchange="T2PATH.setTopic(this.value)"><option value="">全部情境</option>${Object.keys(D.topics).map(t =>
    `<option value="${t}"${String(topic) === t ? ' selected' : ''}>${esc(D.topics[t].title)}</option>`).join('')}</select>` +
    `<select onchange="T2PATH.setMode(this.value)"><option value="path"${mode === 'path' ? ' selected' : ''}>選路徑</option><option value="say"${mode === 'say' ? ' selected' : ''}>自己說（看中文直接開口）</option></select></div>`;
}
function setTopic(v) { put(K_TOPIC, v); FOL = null; folPaint(); }
function setMode(v) { put(K_MODE, v); FOL = null; folPaint(); }
/* ── 💡 想問什麼（12-12 第六版）──
   Owen：「那個五站實在是有看沒懂。原題目應該才是重點，中文的標題反而才應該是縮起來的」
   「想好了之後（範疇跟每個範疇兩題），應該要讓我點選我有想出來的範疇，跟範疇中想到的題目，然後才一句一句對想到的題目是否能準確翻成法文」
   → 流程：法文原題 → 中文想範疇和問題 → 點出想到的 → 自己排順序 → 照順序一句一句翻成法文、打開對 → 沒翻對的當場背到對（隔天再出）→ 最後才看沒想到的
   ⛔ 畫面上不要再出現「站」「路線」（D.route 只拿來排範疇的順序）；⛔ 沒點的題目不逼他翻
   先前定案：固定一組句型只換一個字（不發散、不罐頭）、範疇不要砍、口說二不花太多時間。兩個不同天翻對＝熟了；一天 3 題就說可以收工，⛔ 不催 */
/* 12-14：「重點是找出關鍵常出現且不突兀的好問句」「重複性實在太低」→ 固定約 60 句關鍵句（Lucas 100 問或他的推薦答案，原文不改寫），
   每題最上面是「幾乎每題都能問」那幾句，其他只放貼題的；同一句在每題共用同一個編號，熟練度跨題累計。⛔ 不要再加自己造的句子、⛔ 不要把一百句全塞進每題 */
const K_IDEA = K + '_core', IDN = 2;
let IDEA = null;
const idGet = () => { const S = get(K_IDEA, {}); return { s: S.s || {}, r: S.r || {}, g: S.g || {}, o: S.o || {} };   /* g：他標的好問句　o：每題他自己排的順序 */ };
/* I.i：數字＝考題（D.sits）；'L…'＝Lucas 的情境（範疇＝他的區塊，問題＝他的原句）；null＝複習 */
const lucAll = () => ((window.LT2S && LT2S.items) || []).filter(t => t.sides.some(s => s.pts.length) || (D && D.luc && D.luc[t.id]));
const lucBy = i => lucAll().find(t => 'L' + t.id === i);
const lucQs = t => t.sides.filter(s => s.pts.length).map((s, n) => ({ k: 'b' + n, n: s.lab, q: s.pts.map((x, j) => ({ id: 'L' + t.id + '_' + n + '_' + j, z: x.zh, fr: x.fr })) }));
const idSit = i => { const t = lucBy(i); return t ? [t.fr, t.zh] : D.sits[i].slice(1); };
const idKs = () => D.route.flatMap(s => s.k);
/* Lucas 的情境：關鍵句（D.luc）在前、他的推薦答案在後 */
const idCore = qs => idKs().map(k => ({ k, n: D.core[k].n, q: qs.filter(q => q.id[0] === k) })).filter(b => b.q.length);
/* 題型（12-14 Owen：「題目有類似題型的你可以歸納，租賃（費用、開店的時間）」）：同一類固定問同一組，排在通用句後面，順序每題一樣 */
const idType = i => D.types.find(t => t.sit.includes(i));
const idQs = i => {
  const t = lucBy(i), T = idType(i), all = t ? D.luc[t.id] || [] : D.idea[i].b.flatMap(b => b.q), C = all.filter(q => q.id[0] === 'C'), K = T.q.map(k => all.find(q => q.id === k.id && q.id[0] !== 'C')).filter(Boolean), o = all.filter(q => !C.includes(q) && !K.includes(q));
  return [{ k: 'C', n: '幾乎每題都能問', q: C }, { k: 'T*', n: T.n + '：都問這幾句', q: K }].filter(b => b.q.length).concat(t ? (o.length ? [{ k: 'K*', n: '這題也合適', q: o }] : []).concat(lucQs(t)) : idCore(o)); };
const idTxt = fr => fr.replace(/[‹›]/g, ''), idFr = fr => esc(fr).replace(/‹(.*?)›/g, '<span class="tp-th">$1</span>').replace(/ \?$/, '&nbsp;?');
const idSolid = id => { const r = idGet().r[id]; return !!r && r.ok >= IDN; };
const idLib = () => idKs().flatMap(k => D.core[k].q);
const idEnd = () => { const a = idLib(); return a.filter(q => idSolid(q.id)).length >= a.length * .9; };   /* 九成熟了就可以停 */
/* 昨天以前沒翻對、還沒補回來的 → 今天一打開先翻這幾句，最多 5 句 */
const idDue = () => { const R = idGet().r, t = today(); return idLib().concat(lucAll().flatMap(lucQs).flatMap(b => b.q)).filter(q => { const r = R[q.id]; return r && r.bad && r.last < t; }).slice(0, 5); };
function idNew(first) {
  const d = day(), S = idGet(), t = today(), not = d.idskip || [], all = D.sits.map((x, i) => i).filter(i => D.idea[i] && !(IDEA && IDEA.i === i));
  if (first) { const q = idDue(); if (q.length) { IDEA = { i: null, st: 2, run: q, at: 0, up: 0, mk: {}, t0: Date.now() }; return; } }
  let ok = all.filter(i => !not.includes(i) && !(S.s[i] && t - S.s[i] < 7)); if (!ok.length) ok = all;
  const top = ok.map(i => [idQs(i).flatMap(b => b.q).reduce((n, q) => n + (idSolid(q.id) ? 0 : (S.r[q.id] || {}).bad ? 4 : 2), Math.random()), i]).sort((a, b) => b[0] - a[0]).slice(0, 8);   /* 還沒熟的句子最多的 8 題裡抽，冷門範疇才輪得到 */
  IDEA = { i: top[Math.floor(Math.random() * top.length)][1], st: 0, cat: {}, pk: {}, run: [], at: 0, up: 0, mk: {}, t0: Date.now() };
}
/* ⭐ 好問句：他自己標的，這一句在每一題都會亮、排在那一類最前面 */
const idStar = q => { const on = !!idGet().g[q.id]; return `<button class="id-st${on ? ' on' : ''}" data-g="${q.id}" aria-pressed="${on}" aria-label="標成好問句" onclick="T2PATH.idGood('${q.id}')">${on ? '★' : '☆'}<span> 好問句</span></button>`; };
function idGood(id) {
  const S = idGet(), on = !S.g[id]; if (on) S.g[id] = today(); else delete S.g[id]; put(K_IDEA, S);
  document.querySelectorAll(`.id-st[data-g="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.innerHTML = (on ? '★' : '☆') + '<span> 好問句</span>'; });
  logSend([{ k: 't2core:' + id, r: on ? 'star' : 'unstar', qt: 't2core', ts: Date.now() }]);
}
const idSort = q => { const g = idGet().g; return q.filter(x => g[x.id]).concat(q.filter(x => !g[x.id])); };
const idRows = q => rows(idSort(q).map(x => ({ fr: idFr(x.fr), say: idTxt(x.fr), zh: esc(x.z) + idStar(x) })));
const idSec = B => B.map(b => `<div class="id-g"><h5>${esc(b.n)}</h5>${idRows(b.q)}</div>`).join('');
/* 這一句要換進去的字：先給他，字不是考點 */
const idWord = q => { if (!D.idea[IDEA.i]) return ''; const f = idTxt(q.fr); const w = D.idea[IDEA.i].w.filter(([x]) => { const y = x.replace(/^(les|le) /, ''); return f.includes(x) || (y !== x && f.includes(y)); }).sort((a, b) => b[0].length - a[0].length)[0]; return /‹/.test(q.fr) && w ? `<div class="id-hw"><b class="fr">${esc(w[0])}</b>${esc(w[1])}</div>` : ''; };
/* 自己挑題目（12-14 Owen：「找不到今天要出的四題」「想問什麼可不可以直接讓我挑題目」）：下堂課的題直接攤在最上面，複習、做完、今天先不練的畫面也看得到。
   ⛔ 不要再收到底下。做到一半時才收成一行「換題目」，免得誤點把這題洗掉 */
const lucNo = t => +((/(\d+)/.exec(t.les || '') || [0, 0])[1]);
const lucNext = () => { const A = lucAll(), mx = Math.max(0, ...A.map(lucNo)); return A.filter(t => mx && lucNo(t) === mx); };
function idMenu(mid) {
  const nx = lucNext(), S = idGet().s, cur = IDEA && IDEA.i;
  const one = i => { const t = lucBy(i), on = cur === i; return `<button class="${on ? 'on' : ''}"${on ? ' aria-current="true"' : ''} onclick="T2PATH.idPickSit('${t ? t.id : i}')">${esc(t ? t.title : D.sits[i][2])}${t ? '<small>Lucas</small>' : ''}${S[i] === today() ? '<small>今天練過</small>' : ''}</button>`; };
  const all = (nx.length ? `<div class="g"><h5>下堂課（第 ${lucNo(nx[0])} 課）</h5>${nx.map(t => one('L' + t.id)).join('')}</div>` : '') + `<details class="id-all"><summary>照題型挑（${D.types.length} 類）</summary>` +
    D.types.map(T => `<details class="id-ty"><summary><b>${esc(T.n)}</b><small>${esc(T.sub)}</small></summary><details class="id-all"><summary>這類固定問的句子</summary>${idRows(T.q)}</details>${T.sit.filter(i => typeof i === 'number' || lucBy(i)).map(one).join('')}</details>`).join('') + `</details>`;
  return mid ? `<details class="id-menu id-top"><summary>換題目</summary>${all}</details>` : `<div class="id-menu id-top">${all}</div>`;
}
/* 卡住先給開頭（取代「這句怎麼問」「選擇題」「演練」） */
const idOpenr = q => { const w = idTxt(q.fr).split(' '); return w.slice(0, /^(Combien de|À quelle|Quel)/.test(q.fr) ? 3 : 2).join(' ') + ' …'; };
/* ⏱ 3 分半（12-13 Owen：「把計時器加回來」）：翻句子那一步的右上角，可開可不開，按一下開始、再按一下關掉。
   去看脈絡圖照樣走；做完或時間到就停在那裡，只說用了多久、問了幾句，⛔ 不評分、不打斷 */
const IDT = 210000;
let IDTK = null;
const idMS = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const idAsk = I => Object.keys(I.mk).length - I.tn;
const idTmTxt = I => { if (!I.tm) return '⏱ 計時 3 分半'; const left = I.tm + IDT - Date.now(); return left > 0 ? `⏱ ${idMS(left)}` : '⏱ 時間到'; };
const idTmBar = I => `<div class="tp-fillhead"><span>${I.tm ? `問了 <b>${idAsk(I)}</b> 句` : ''}</span><button id="idTm" aria-label="計時 3 分半，開始或關掉" onclick="T2PATH.idTimer()">${idTmTxt(I)}</button></div>`;
function idTimer() {
  const I = IDEA; clearInterval(IDTK);
  if (I.tm) I.tm = 0;
  else {
    I.tm = Date.now(); I.tn = Object.keys(I.mk).length;
    IDTK = setInterval(() => { if (IDEA !== I || !I.tm || I.st !== 2) return clearInterval(IDTK); const b = document.getElementById('idTm'); if (b) b.textContent = idTmTxt(I); if (Date.now() >= I.tm + IDT) clearInterval(IDTK); }, 250);
  }
  idPaint();
}
function idPaint() {
  const d = day();
  if (d.idoff) return show(idMenu() + `<div class="lv-done">今天先不練了。<br><button class="lv-main" onclick="T2PATH.idUnOff()">還是要練</button></div>`);
  if (!IDEA) idNew(1);
  const I = IDEA, X = I.i == null ? null : idSit(I.i), btn = (t, f, c) => `<button class="${c == null ? 'go' : c}" onclick="T2PATH.${f}()">${t}</button>`, bar = x => `<div class="lv-btns">${x}</div>`;
  let h = idMenu(X && [1, 2, 4].includes(I.st)) + (X ? `<div class="id-ex${I.st ? ' sm' : ''}"><div class="fr">${esc(X[0])} ${say(X[0])}</div><details><summary>中文</summary>${esc(X[1])}</details></div>` : `<div class="tp-sh">先把上次沒翻對的幾句翻一次</div>`);
  if (I.st === 0) h += `<div class="id-do"><p>用中文想四到五個範疇，每個範疇想兩個問題。</p></div>` + bar(btn('想好了', 'idGo') + (idLast(I.i).length > 1 ? btn(`用上次排的 ${idLast(I.i).length} 句`, 'idAgain', '') : '')) +
    `<details class="id-all"><summary>先看一遍所有範疇和句子</summary>${idSec(idKs().map(k => ({ n: D.core[k].n, q: D.core[k].q })))}<small class="tp-cue">都是 Lucas 的句子。<span class="tp-th">藍色</span>是換成那一題的名詞</small></details>`;
  else if (I.st === 1) {
    const n = Object.keys(I.pk).length;
    h += `<div class="tp-sh">點你剛剛有想到的</div><div class="id-pk">` + idQs(I.i).map(b => `<div class="c${I.cat[b.k] ? ' on' : ''}"><button class="n" aria-pressed="${!!I.cat[b.k]}" onclick="T2PATH.idCat('${b.k}')">${esc(b.n)}</button>${idSort(b.q).map(q => `<button class="q${I.pk[q.id] ? ' on' : ''}" aria-pressed="${!!I.pk[q.id]}" onclick="T2PATH.idPick('${q.id}','${b.k}')">${idGet().g[q.id] ? '★ ' : ''}${esc(q.z)}</button>`).join('')}</div>`).join('') + `</div>` +
      bar(btn(n > 1 ? `排這 ${n} 句的順序` : n ? '把這句翻成法文' : '都沒想到，直接看', 'idRun')) + `<div class="id-n">考場 3 分半大約問 10 到 12 句，追問也算</div>`;
  } else if (I.st === 4) h += idOrdHtml(I);
  else if (I.st === 2) {
    const q = I.run[I.at];
    h += (X ? idTmBar(I) : '') + `<div class="id-one"><div class="z">${esc(q.z)}</div>${X && I.up === 0 ? idWord(q) : ''}${I.hint && (I.up === 0 || I.up === 3) ? `<div class="fr">${esc(idOpenr(q))}</div>` : ''}${I.up === 1 || I.up === 2 ? `<div class="fr">${idFr(q.fr)} ${say(idTxt(q.fr))}</div>${idStar(q)}` : ''}</div>` +
      bar(I.up === 0 ? btn('打開對', 'idShow') + (I.hint ? '' : btn('給我開頭', 'idHint', '')) : I.up === 1 ? btn('翻對了', 'idOk') + btn('沒翻對', 'idBad', '') : I.up === 2 ? btn('蓋起來再說一次', 'idHide') : btn('打開對', 'idShow')) +
      `<div class="id-n">${I.run.length - I.at > 1 ? `後面還有 ${I.run.length - I.at - 1} 句` : '最後一句'}　<button onclick="T2PATH.idDrop()">這句跳過</button></div>`;
  } else {
    const v = Object.values(I.mk), ok = v.filter(x => x === 'ok').length, bad = v.length - ok, n = d.idn || 0, left = idQs(I.i).map(b => ({ n: b.n, q: b.q.filter(q => !I.pk[q.id]) })).filter(b => b.q.length);
    h += `<div class="id-sum">${v.length ? `一次翻對 <b>${ok}</b> 句${bad ? `，後來補起來 <b>${bad}</b> 句` : ''}。` : ''}${I.tu ? `<small>⏱ ${I.tu >= IDT ? '3 分半到了' : `用了 ${idMS(I.tu)}`}，問了 ${idAsk(I)} 句。</small>` : ''}${idEnd() ? `<small>這些句子都熟了，口說二可以停在這裡，時間給口說三和寫作。</small>` : n >= 3 ? `<small>今天口說二做了 ${n} 題，可以收工，去做口說三或寫作。</small>` : ''}</div>` +
      bar(btn(n >= 3 ? '再一題' : '下一題', 'idNew', n >= 3 ? '' : 'go') + (I.i == null ? '' : btn('同類型再一題', 'idSame', ''))) +
      (I.run.length > 1 ? `<details class="id-all"><summary>照你排的順序，從頭到尾問一次</summary>${rows(I.run.map(x => ({ fr: idFr(x.fr), say: idTxt(x.fr), zh: esc(x.z) })))}</details>` : '') + (left.length ? `<div class="tp-sh" style="margin-top:26px">這題還可以問</div>` + idSec(left) : '');
  }
  show(h + `<div class="lv-exits">${I.st < 2 || I.st === 4 ? `<button onclick="T2PATH.idSkip()">⏭ 這題跳過</button>` : ''}<button onclick="T2PATH.idOff()">今天先不要</button><button onclick="T2PATH.idRep(this)">🚩 回報</button></div>`);
}
const idTop = () => { const e = app(); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'start' }); };
/* ok：同一天只加一次；bad：歸零，隔天先出 */
function idSave(id, v) {
  const S = idGet(), r = S.r[id] || { ok: 0, n: 0 }, t = today();
  if (v === 'ok') { if (r.okd !== t) r.ok++; r.okd = t; r.bad = 0; } else { r.ok = 0; r.okd = 0; r.bad = 1; }
  r.n++; r.last = t; S.r[id] = r; put(K_IDEA, S);
}
function idGo() { if (IDEA.st) return; IDEA.st = 1; idPaint(); idTop(); }
function idCat(k) { const I = IDEA; if (I.cat[k]) { delete I.cat[k]; idQs(I.i).find(b => b.k === k).q.forEach(q => delete I.pk[q.id]); } else I.cat[k] = 1; idPaint(); }
function idPick(id, k) { const I = IDEA; if (I.pk[id]) delete I.pk[id]; else { I.pk[id] = 1; I.cat[k] = 1; } idPaint(); }
/* ── 排順序（12-14 Owen：「最大的問題，是選了題目後沒辦法自己排序，有邏輯的依序問」）──
   選完 → 照自己會問的順序點一遍（可上下移、拿掉）→ 之後就照這個順序一句一句問。順序跟著這一題存起來，下次可以直接用。
   ⛔ 不准再默默照系統的分類排；沒排完的接在後面，一句都不排也可以開始 */
const idPool = I => idQs(I.i).flatMap(b => b.q.map(q => ({ ...q, c: q.id.includes('_') ? b.n : D.core[q.id[0]].n }))).filter(q => I.pk[q.id]);
const idLast = i => { if (i == null) return []; const a = idQs(i).flatMap(b => b.q.map(q => q.id)); return (idGet().o[i] || []).filter(x => a.includes(x)); };
/* 建議順序：是什麼 → 時間地點 → 費用手續 → 細節 → Lucas 這題的區塊 → 請對方給建議放最後 */
const idSug = I => { const R = idKs(), at = q => q.id[0] === 'C' ? 999 : q.id.includes('_') ? 900 : R.indexOf(q.id[0]); return idPool(I).map((q, n) => [at(q), n, q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]); };
function idOrdHtml(I) {
  const P = idPool(I), O = I.ord.map(x => P.find(q => q.id === x)), L = P.filter(q => !I.ord.includes(q.id)), b = (t, l, f, off) => `<button style="padding:8px 12px" aria-label="${l}"${off ? ' disabled' : ''} onclick="T2PATH.${f}">${t}</button>`;
  const sm = q => `<small style="display:block;color:var(--cue)">${esc(q.c)}</small>`;
  return `<div class="tp-sh">照你會問的順序，一句一句點</div><p class="tp-note" style="margin:0 0 14px">可以這樣想：先問基本的，同一件事連著問完再換下一件，最後才請對方給建議。</p>` +
    O.map((q, n) => `<div class="id-q" style="display:flex;align-items:center;gap:12px"><b style="color:#f0c060;min-width:1.2em">${n + 1}</b><div style="flex:1;min-width:0">${esc(q.z)}${sm(q)}</div><div class="mk" style="gap:5px">${b('↑', '往前移', `idMv(${n},-1)`, !n)}${b('↓', '往後移', `idMv(${n},1)`, n === O.length - 1)}${b('✕', '拿回去重排', `idOut(${n})`)}</div></div>`).join('') +
    (L.length ? `<div class="tp-var">${O.length ? '還沒排的' : '你選的'}</div>` + L.map(q => `<button class="id-q" onclick="T2PATH.idOrd('${q.id}')">${esc(q.z)}${sm(q)}</button>`).join('') : '') +
    `<div class="lv-btns"><button class="go" onclick="T2PATH.idStart()">${O.length ? '照這個順序開始問' : '不排，直接開始'}</button>${O.length ? '' : `<button onclick="T2PATH.idAuto()">先幫我排一個，我再改</button>`}<button onclick="T2PATH.idBack()">回去改選的句子</button></div>` +
    (O.length && L.length ? `<div class="id-n">沒排的 ${L.length} 句會接在最後面</div>` : '');
}
function idRun() { const I = IDEA, n = Object.keys(I.pk).length; I.ord = (I.ord || []).filter(x => I.pk[x]); if (n < 2) return idStart(); I.st = 4; idPaint(); idTop(); }
function idOrd(x) { const O = IDEA.ord; if (!O.includes(x)) O.push(x); idPaint(); }
function idMv(n, d) { const O = IDEA.ord; if (O[n + d] == null) return; [O[n], O[n + d]] = [O[n + d], O[n]]; idPaint(); }
function idOut(n) { IDEA.ord.splice(n, 1); idPaint(); }
function idAuto() { IDEA.ord = idSug(IDEA).map(q => q.id); idPaint(); }
function idBack() { IDEA.st = 1; idPaint(); idTop(); }
function idAgain() { const I = IDEA, L = idLast(I.i); idQs(I.i).forEach(b => b.q.forEach(q => { if (L.includes(q.id)) { I.pk[q.id] = 1; I.cat[b.k] = 1; } })); I.ord = L; I.st = 4; idPaint(); idTop(); }
function idStart() {
  const I = IDEA, O = I.ord, S = idGet(), P = idSug(I);
  I.run = O.map(x => P.find(q => q.id === x)).concat(P.filter(q => !O.includes(q.id)));
  if (O.length) { S.o[I.i] = I.run.map(q => q.id); put(K_IDEA, S); }
  I.at = 0; I.up = 0; if (!I.run.length) return idFin(); I.st = 2; idPaint(); idTop();
}
/* up：0 先自己翻 → 1 打開對 →（沒翻對）2 看著唸 → 3 蓋起來再說 → 1 */
function idHint() { IDEA.hint = 1; idPaint(); }
function idPickSit(t) { const d = day(); if (d.idoff) { d.idoff = false; put(K_DAY, d); } IDEA = { i: /^\d+$/.test(t) ? +t : 'L' + t, st: 0, cat: {}, pk: {}, run: [], at: 0, up: 0, mk: {}, t0: Date.now() }; VIEW = 'idea'; idPaint(); idTop(); }
function idShow() { IDEA.up = 1; idPaint(); }
function idHide() { IDEA.up = 3; idPaint(); }
function idOk() { const I = IDEA, q = I.run[I.at]; if (!I.mk[q.id]) { I.mk[q.id] = 'ok'; idSave(q.id, 'ok'); } idStep(); }
function idBad() { const I = IDEA, q = I.run[I.at]; if (!I.mk[q.id]) { I.mk[q.id] = 'bad'; idSave(q.id, 'bad'); } I.up = 2; idPaint(); }
function idDrop() { const I = IDEA, q = I.run[I.at]; if (I.i == null) { const S = idGet(); S.r[q.id].bad = 0; put(K_IDEA, S); } idStep(); }
function idStep() { const I = IDEA; I.at++; I.up = 0; I.hint = 0; if (I.at < I.run.length) { idPaint(); return idTop(); } if (I.i == null) return idNextSit(); idFin(); }
function idFin() {
  const I = IDEA, S = idGet(), d = day(), all = idQs(I.i); S.s[I.i] = today(); put(K_IDEA, S); d.idn = (d.idn || 0) + 1; put(K_DAY, d);
  const miss = I.run.filter(q => I.mk[q.id] === 'bad').map(q => idTxt(q.fr)).join(' / ');
  logSend([{ k: 't2core:' + I.i, r: miss ? 'bad' : 'ok', qt: 't2core', ms: Date.now() - I.t0, ts: Date.now(), miss, pick: I.run.length + '/' + all.flatMap(b => b.q).length }]);
  if (I.tm) I.tu = Date.now() - I.tm;
  I.st = 3; idPaint(); idTop();
}
/* 練的是下堂課的題 → 接著出下堂課還沒練的，練完才回到抽題 */
function idNextSit() {
  const nx = lucNext().map(t => 'L' + t.id), S = idGet().s, skip = day().idskip || [];
  if (IDEA && nx.includes(IDEA.i)) { const n = nx.find(i => i !== IDEA.i && S[i] !== today() && !skip.includes(i)); if (n) return idPickSit(n.slice(1)); }
  idNew(); idPaint(); idTop();
}
/* 同一類接著練：固定句在下一題馬上再出現一次 */
function idSame() {
  const T = idType(IDEA.i), S = idGet().s, skip = day().idskip || [], A = T.sit.filter(i => i !== IDEA.i && (typeof i === 'number' || lucBy(i)));
  const ok = A.filter(i => S[i] !== today() && !skip.includes(i)), i = (ok.length ? ok : A).sort((a, b) => (S[a] || 0) - (S[b] || 0))[0];
  if (i == null) return idNextSit(); idPickSit(String(i).replace(/^L/, ''));
}
function idTypeGo(n) { const S = idGet().s, A = D.types[n].sit.filter(i => typeof i === 'number' || lucBy(i)), i = A.slice().sort((a, b) => (S[a] || 0) - (S[b] || 0))[0]; idPickSit(String(i).replace(/^L/, '')); }
function idSkip() { const d = day(); (d.idskip = d.idskip || []).push(IDEA.i); put(K_DAY, d); idNextSit(); }
function idOff() { const d = day(); d.idoff = true; put(K_DAY, d); idPaint(); }
function idUnOff() { const d = day(); d.idoff = false; put(K_DAY, d); idPaint(); }
function idRep(btn) {
  if (!IDEA || typeof repOpen !== 'function') return; const I = IDEA;
  repOpen(btn, { title: '這題哪裡怪？', k: 't2core:' + I.i, qt: 't2core', types: [['這是好問句', 'other'], ['這句套在這個考題很怪', 'judge'], ['我想到的範疇沒有列', 'judge'], ['中文怪', 'zh'], ['法文不自然／錯', 'ex'], ['其他', 'other']],
    ctx: () => '考題：' + (I.i == null ? '（複習）' : idSit(I.i)[1] + '｜範疇：' + idQs(I.i).map(b => b.n).join('、')) + '｜選了：' + Object.keys(I.pk || {}).join(',') + '｜標記：' + JSON.stringify(I.mk) + '｜畫面：' + repSnap(app(), 500) });
}
/* ── 💬 接話：你問 → 考官回答 → 你接著追問（12-10 Owen：要解決追問）──
   考官回答和追問全部是 Claude 寫的（Owen 同意 T2 可用生成句，要標註）
   「反應＋換下一塊」永遠是合法的接法：選它不算錯，但會提醒這裡還有東西可以追（冤枉＝不好玩） */
const K_FOL = K + '_fol';
let FOL = null;
const fid = f => f.t + ':' + (f.k || f.q);   /* k＝換問句前的舊問句，以前的練習紀錄照樣接得上 */
function folPick() {
  const S = get(K_FOL, {}), KN = get(K_KNOWN, {}), d = day(), t = today(), topic = get(K_TOPIC, '');
  let ok = D.follow.filter(f => !(d.folskip || []).includes(fid(f)) && !(FOL && fid(FOL.f) === fid(f)) &&
    !(KN['fol:' + fid(f)] && t - KN['fol:' + fid(f)].last < 3 * KN['fol:' + fid(f)].n) && (topic === '' || topic === 'G' || String(f.t) === String(topic)));
  if (!ok.length) return null;
  ok = stick(ok);
  const w = ok.map(f => { const r = S[fid(f)]; let x = r ? 1 + (r.miss || 0) : 1.8; if (r && r.day === t) x *= .15; return x; });
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ok.length; i++) { r -= w[i]; if (r <= 0) return stuck(ok[i]); }
  return stuck(ok[ok.length - 1]);
}
function folNew() {
  const f = folPick(); if (!f) { FOL = { none: true }; return; }
  const key = x => (x.foc || '').replace(/^(?:de la|de l'|au|aux|à la|à l'|du|des|le|la|les|l'|un|une)\s*/i, '').toLowerCase(), fk = key(f), said = (f.q + ' ' + f.a).toLowerCase();
  /* 12-14 Owen：「為啥我這回答會錯」——拿來混的選項，抓的字如果考官這句也有講，那就是對的接法，不能放 */
  const others = D.follow.filter(x => x !== f && x.f !== f.f && !(fk && x.f.toLowerCase().includes(fk)) && !(key(x) && said.includes(key(x)))).sort(() => Math.random() - .5);
  const opts = [f.f].concat(others.filter(x => x.t === f.t).concat(others.filter(x => x.t !== f.t)).slice(0, 2).map(x => x.f)).sort(() => Math.random() - .5);
  const T = D.topics[f.t], who = (T && T.who) || (/(^|[^\wÀ-ÿ])((tu|ton|ta|tes|te|toi)(?![\wÀ-ÿ])|t')/i.test(f.q + ' ' + f.f) ? 'tu' : 'vous');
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
  if (d.foloff) { show(`<div class="lv-done">今天先不練接話了。<br><button class="lv-main" onclick="T2PATH.folUnOff()">還是要做</button></div>`); return; }
  if (!FOL) folNew();
  if (FOL.none) { show(topicSel() + `<div class="lv-done">這個範圍今天能出的接話題都出完了 👍</div>`); FOL = null; return; }
  const f = FOL.f, T = D.topics[f.t], mv = MOVES.find(m => m.id === f.mv);
  let h = topicSel() + sceneHtml(f.t) +
    `<div class="tp-dlg"><div class="tp-me"><small>你問</small><span class="fr">${esc(f.q)}</span>${say(f.q)}</div>` +
    `<div class="tp-ex2"><small>考官${FOL.hard ? '（這題講比較快）' : ''}</small>` +
      (FOL.txt || FOL.resc != null || FOL.rx != null || FOL.step === 2 ? `<span class="fr">${ansHtml(f)}</span>${say(f.a)}<details class="tp-zh"${FOL.resc === 1 ? ' open' : ''}><summary>中文</summary>${esc(f.az)}</details>`
      : `<span>👂 先聽</span> <button class="tp-hbtn" onclick="T2PATH.folPlay(1)">🔊 再聽</button><button class="tp-hbtn" onclick="T2PATH.folPlay(.7)">🐢 慢速</button>` +
        (FOL.hard ? '' : ` <button class="tp-hbtn" onclick="T2PATH.folTxt()">看文字</button>`)) + `</div></div>` +
    (FOL.resc != null ? `<div class="tp-note">👍 考場上就這樣：說「${esc(RESCUE(FOL.who)[FOL.resc][0])}」，考官會${FOL.resc === 0 ? '再說一次（通常會放慢）' : '換個方式解釋'}。這不扣分。</div>` : '');
  if (FOL.step === -1) {
    h += `<div class="lv-hint">先聽 → 附和一句（Ah d'accord…）→ 抓他講的一個點，用法文追問</div>` +
      `<div class="lv-btns"><button class="go" onclick="T2PATH.folReveal()">說好了，看答案</button></div>`;
  } else {
    if (!FOL.say) {
      h += FOL.rx != null ? doneLine('① 附和', 'ok', `<span class="fr">${esc(FOL.rx)}</span>`, '', f.rx && FOL.rx !== f.rx ? `可以！這裡「${esc(f.rx)}」也很順。` : '')
        : `<div class="tp-step"><div class="tp-sh">① 先附和一句（說出來，點你說的那個）${FOL.hard && FOL.resc == null ? '：聽不懂就先用救援句' : ''}</div><div class="tp-cs types">` +
          REACT.map(([fr], k) => `<button class="tp-c fr" onclick="T2PATH.folRx(${k})">${esc(fr)}</button>`).join('') +
          (FOL.resc == null ? RESCUE(FOL.who).map(([fr], k) => `<button class="tp-c fr yn" onclick="T2PATH.folResc(${k})">🛟 ${esc(fr)}</button>`).join('') : '') + `</div></div>`;
    }
    if (!FOL.say && FOL.rx != null) {
      const done0 = FOL.pick[0] != null;
      const nm = x => esc((MOVES.find(m => m.id === x) || {}).name || '');
      h += done0 ? doneLine('② 哪一招', FOL.pick[0] === f.mv ? 'ok' : FOL.alt ? 'alt' : 'bad', nm(f.mv), nm(FOL.pick[0]),
          FOL.alt ? `換下一塊永遠可以，不算錯。不過對方剛給了可以追的東西，先追一句「${esc(mv.name)}」再換塊，句數就多一句、也更像聊天。` : FOL.pick[0] !== f.mv ? `這裡用「${esc(mv.name)}」：${esc(mv.when)}` : '')
        : `<div class="tp-step"><div class="tp-sh">② 接著用哪一招追問？</div><div class="tp-cs">` + MOVES.map(m =>
          `<button class="tp-c mv" onclick="T2PATH.folChoose(0,'${m.id}')"><b>${esc(m.name)}</b><span class="fr tp-op">${esc(m.pat)}</span></button>`).join('') + `</div></div>`;
      if (FOL.step >= 1) {
        h += FOL.pick[1] != null ? (FOL.pick[1] !== f.f ? doneLine('③ 下一句', 'bad', '看下面這句', `<span class="fr">${esc(FOL.pick[1])}</span>`, '那句接不上考官剛說的話。') : '')
          : `<div class="tp-step"><div class="tp-sh">③ 你的下一句是？</div><div class="tp-cs">` + FOL.opts.map((o, k) => `<button class="tp-c fr" onclick="T2PATH.folChoose(1,${k})">${esc(o)}</button>`).join('') + `</div></div>`;
      }
    }
    if (FOL.step >= 2) {
      h += `<div class="tp-res"><div class="tp-path"><span>${esc(mv.name)}</span><b>›</b><span class="fr">${esc(mv.pat)}</span></div>` +
        (() => { const r = f.mv === 'E' ? '' : (FOL.rx || f.rx || "Ah d'accord."); const full = (r ? r + ' ' : '') + f.f;
          return `<div class="tp-sent fr">${esc(full)} ${say(full)}</div><div class="tp-src">${esc(f.fz)}${r ? `（前面先回「${esc(r)}」）` : ''}</div>`; })() +
        `<div class="tp-src">✏️ 考官的回答和這句追問都是 Claude 寫的</div></div>` +
        (FOL.say && FOL.said === null ? `<div class="lv-btns"><button class="go" onclick="T2PATH.folRate(1)">說得出來</button><button onclick="T2PATH.folRate(0)">還要想</button></div>`
          : `<div class="lv-btns"><button class="go" id="tpNext" onclick="T2PATH.folNext()">下一題</button></div>`);
    }
  }
  h += `<div class="lv-exits"><button onclick="T2PATH.folKnown()">✓ 會了</button><button onclick="T2PATH.folSkip()">⏭ 這題跳過</button>` +
    `<button onclick="T2PATH.folOff()">今天先不要</button><button onclick="T2PATH.folRep(this)">🚩 回報</button></div>`;
  show(h);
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
  folPaint(); reveal1();
}
function folRx(k) { if (!FOL || FOL.rx != null) return; FOL.rx = REACT[k][0]; folPaint(); reveal1(); }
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
window.T2PATH = { idGood, idSame, idTypeGo, open, tabs, show, idGo, idCat, idPick, idPickSit, idRun, idOrd, idMv, idOut, idAuto, idBack, idAgain, idStart, idTimer, idHint, idShow, idHide, idOk, idBad, idDrop, idNew: idNextSit, idSkip, idOff, idUnOff, idRep, swap, mHub, mL1, mNext, folRx, folTxt, folPlay, folResc, folChoose, folReveal, folRate, folNext, folKnown, folSkip, folOff, folUnOff, folRep, setTopic, setMode };
})();
