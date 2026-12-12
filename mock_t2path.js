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
  { id: 'E', name: '附和＋換下一塊', when: '這一塊問完了 → 先回一句，再換話題', pat: 'D\'accord ! Et pour … ?' }];
const typeOf = op => TYPES.find(t => t.ops.includes(op));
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
const whoOf = it => { const T = D.topics[it.t]; return (T && T.who) || (/(^|[^\wÀ-ÿ])((tu|ton|ta|tes|te|toi)(?![\wÀ-ÿ])|t')/i.test(sentence(it)) ? 'tu' : 'vous'); };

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
  return `<span class="tp-op">${esc(b.pre)}</span><span class="tp-th">${esc(b.th)}</span>${esc(b.post).replace(' ', '&nbsp;')}`;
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
/* 12-12 閱讀動線：所有分頁同一個外框（show）、同一種句子列（rows：喇叭固定在左、法文、中文緊跟在後）
   原則：視線只往下走。點了之後內容在同一個位置換掉，⛔ 不把答案放到畫面另一頭；做完的步驟收成一行 */
function tabs() {
  const d = day();
  const b = (v, t) => `<button class="${VIEW === v ? 'on' : ''}" onclick="T2PATH.open('${v}')">${t}</button>`;
  return `<div class="tp-tabs"><button class="back" onclick="LT2P.home()" title="回口說二">↩</button>${b('map', '脈絡圖')}${b('idea', '想問什麼')}${b('ask', '這句怎麼問？')}${b('drill', '演練')}${b('fol', '接話')}${b('fill', '湊滿')}${b('lib', '分類單字')}</div>`;
}
const show = (body, wide) => { const n = day().n; app().innerHTML = `<div class="tp">${tabs()}<div class="tp-body${wide ? ' wide' : ''}">${body}${n && !wide ? `<div class="tp-today">今天問了 ${n} 句</div>` : ''}</div></div>`; bind(); };
/* 句子組（12-12 第二輪，Owen：「中文的重點不明確、容易跳行、讀得很累」）：中文在上、法文緊貼在下，一組一組讀，⛔ 不再左右分欄
   xs：{ fr（已轉義的 HTML）, say（要唸的字，空＝不給喇叭）, zh（HTML）, tag, alts } */
const rows = xs => `<div class="tp-ls">` + xs.map(x => `<div class="it${x.zh ? '' : ' nz'}"><span class="s">${x.say ? say(x.say) : ''}</span><div class="b">` +
  (x.zh ? `<div class="z">${x.tag ? `<span class="tp-tag ${x.tag === '考官' ? 'ex' : 'on'}">${x.tag}</span>` : ''}${x.zh}</div>` : '') + `<div class="f fr">${!x.zh && x.tag ? `<span class="tp-tag on">${x.tag}</span>` : ''}${x.fr}</div>` +
  (x.alts && x.alts.length ? `<div class="al"><div class="alh">同一句，換個說法</div>${x.alts.map(a => `<div class="a">${say(a.fr)}<span class="tp-tag on">${a.tag}</span><span class="fr">${esc(a.fr)}</span></div>`).join('')}</div>` : '') + `</div></div>`).join('') + `</div>`;
/* 中文的重點＝疑問詞，跟法文開頭同一個顏色（金）。⛔ 只用在脈絡圖和提示，題目上不標：標了等於洩題 */
const KEY = /為什麼|什麼時候|怎麼樣|有沒有|是不是|能不能|可不可以|哪一天|幾點|多少錢|多少|多久|多長|多大|怎麼|如何|哪裡|哪些|哪個|哪一?[區種家條間位台款本]|什麼|幾[個次條天種號樓件]|誰/;
const keyZh = z => { const e = esc(z); return KEY.test(e) ? e.replace(KEY, '<b>$&</b>') : e.replace(/可以|會不會|能|嗎/g, '<b>$&</b>'); };
const useZh = z => esc(z).replace(/（([^（）]*)）$/, '<small>$1</small>');
const itRow = it => ({ fr: sentHtml(it), say: sentence(it), zh: keyZh(it.zh) });
const altRow = a => ({ fr: esc(a.fr), say: a.fr, tag: a.tag });
/* 對話＝泡泡（12-12 Owen：「連續性的對話要跟條列式的問題做區別」）：考官靠左、你靠右，照順序往下。xs：{ me, fr（HTML）, say, zh, note（泡泡前面的小提示） } */
const chat = xs => `<div class="tp-chat">` + xs.map(x => (x.note ? `<div class="nt">${x.note}</div>` : '') +
  `<div class="bu ${x.me ? 'me' : 'ex'}"><div class="w">${x.me ? '你' : '考官'}${x.say ? say(x.say) : ''}</div><div class="z">${esc(x.zh)}</div><div class="f fr">${x.fr}</div></div>`).join('') + `</div>`;
const rxZh = r => ((REACT.find(x => x[0] === r) || ['', ''])[1]).replace(/（.*）$/, '');
function folChat(f, half) {
  const q = D.items.find(it => sentence(it) === f.q), r = f.mv === 'E' ? '' : f.rx;
  const ex = half && f.foc ? `<span class="dim">${esc(f.a.slice(0, f.a.indexOf(f.foc)))}</span><span class="tp-foc">${esc(f.foc)}</span><span class="dim">${esc(f.a.slice(f.a.indexOf(f.foc) + f.foc.length))}</span>` : ansHtml(f);
  return chat([{ me: 1, fr: esc(f.q), say: f.q, zh: q ? q.zh : '' }, { fr: ex, say: f.a, zh: f.az },
    { me: 1, fr: (r ? `<span class="rx">${esc(r)}</span> ` : '') + esc(f.f), say: (r ? r + ' ' : '') + f.f, zh: (r ? rxZh(r) + '！' : '') + f.fz, note: f.foc ? `聽到 <b class="fr">${esc(f.foc)}</b>，拿來問` : '' }]);
}
const txRow = (fr, zh, tag) => ({ fr: esc(fr).replace(/\[(.*?)\]/g, '<span class="tp-th">$1</span>'), say: fr.includes('…') ? '' : fr.replace(/[[\]]/g, ''), zh: useZh(zh || ''), tag });
/* 做完的步驟：一行。st＝ok／alt／bad */
const doneLine = (lab, st, right, picked, note) => `<div class="tp-dn ${st}"><span class="n">${lab}</span><span>${st === 'bad' ? `<s>${picked}</s> → ` : ''}<b>${right}</b></span></div>${note ? `<div class="tp-note">${note}</div>` : ''}`;
/* 新的一步如果掉到畫面外，捲到剛好看得到 */
function reveal1() { const e = app().querySelector('.tp-res') || app().querySelector('.tp-step'); if (!e) return; const r = e.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
function render() { if (VIEW === 'drill') { if (!cur) return next(); return paint(); } if (VIEW === 'fill') return fillPaint(); if (VIEW === 'fol') return folPaint(); if (VIEW === 'map') return mapPaint(); if (VIEW === 'ask') return askPaint(); if (VIEW === 'idea') return idPaint(); show(libHtml(), true); }

/* ── 🗺 脈絡圖 ── */
function examples(t, n) {
  const seen = {}, out = [];
  D.items.filter(it => t.ops.includes(it.op)).forEach(it => { if (out.length < n && !seen[it.t]) { seen[it.t] = 1; out.push(it); } });
  return out;
}
/* ── 🗺 脈絡圖＝網（12-11 Owen：「條列式已經是把網又重新條列呈現了，要改成真的脈絡圖，有體感的找路」）──
   上面一條對話線（開場→打開一塊→聽→反應→追問→換下一塊→收尾）；點一站，下面長出它的分支；點分支再長一層；最下面是那個節點的內容
   同一種有兩個以上開頭時先收起來（opSec）；原本在圖上點三層的「找路」已改成一題點一次的「這句怎麼問？」（askPaint） */
/* 12-12 重排：線在最上面；站往下接一個框，左邊是這站的選項、右邊是內容，選一個就把它的開頭和例句全部攤開（⛔ 不再分兩次點） */
/* 第 4 欄 1＝串接（開場／附和／收尾）：虛線＋虛線框，字小一級；實心的大站才是要花腦力的（Owen：「回一句本身是串接，跟開場收尾一樣，以虛線或括號呈現」） */
const HUBS = [['oc', '開場', '#b3a68c', 1], ['open', '開新話題', '#f0b93a'], ['lis', '抓關鍵字', '#4fc3d0'], ['rx', '附和', '#b3a68c', 1], ['fol', '追問', '#b39af0'], ['end', '收尾', '#b3a68c', 1]];
const SHORT = { quoi: '什麼／哪些', combien: '多少', comment: '怎麼做', eval: '…怎麼樣', ou: '在哪裡', quand: '什麼時候', qui: '誰', pourquoi: '為什麼', ya: '有沒有', peut: '可以…嗎', oui: '…嗎？' };
let MS = { hub: 'open', l1: 'c:quoi' };
function kids(hub) {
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
/* 一個開頭＝一張卡：中文意思（大）→ 法文開頭（金）→ 怎麼接（小）→ 例句。
   同一種有兩個以上開頭時預設收起來，先看得到全部開頭，想看再點開（12-12 Owen：「主題比較多就要一直往下看，做伸縮，預設縮小」） */
function opSec(o, k, all) {
  const ex = D.items.filter(it => it.op === o), A = ex.length ? alts(ex[0]) : [], [, want, how] = /^(?:問)?([^：]*)(?:：(.*))?$/.exec(OPS[o].hint);
  const R = examples({ ops: [o] }, 3).map(itRow); if (R[0]) R[0].alts = A;
  const H = `<h4>${esc(want.replace(/[「」]/g, ''))}</h4><div class="opn fr">${esc(OPS[o].show)}</div>`, B = `${how ? `<p class="how">${esc(how)}</p>` : ''}${rows(R)}`;
  return all.length > 1 ? `<details class="tp-sec op fold"${MS.op === o ? ' open' : ''}><summary><div>${H}</div><i></i></summary>${B}</details>` : `<section class="tp-sec op">${H}${B}</section>`;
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
function contentHtml() {
  const h = MS.hub, oc = (w, ks) => { const O = OPENCLOSE[w], a = [O.open, O.ctx, O.close]; return rows(ks.map(k => txRow(a[k], O.zh[k]))); };
  const two = ks => sec('用 vous', '店員、仲介、櫃台、同事', oc('vous', ks)) + sec('用 tu', '朋友、鄰居', oc('tu', ks));
  if (HUBTIP[h]) {
    const H = head(HUBTIP[h][0], HUBTIP[h][1]);
    if (h === 'oc') return H + two([0, 1]);
    if (h === 'end') return H + endHtml();
    if (h === 'rx') return H + sec('挑一個說', '', rows(REACT.map(([fr, zh]) => txRow(fr, zh))));
    const f = D.follow.filter(x => x.mv === 'A')[1];
    return H + sec('聽到一個字，就拿來問', '灰色的沒聽懂也沒關係', folChat(f, 1)) +
      sec('🛟 真的沒聽懂', '用救援句，不扣分', rows(RESCUE('vous').map(([fr, zh]) => txRow(fr, zh)).concat([txRow(RESCUE('tu')[0][0], '可以再說一次嗎？（對朋友）')])));
  }
  if (MS.l1.startsWith('m:')) {
    const m = MOVES.find(x => 'm:' + x.id === MS.l1), f = D.follow.find(x => x.mv === m.id), [a, b] = m.when.split(' → ');
    return head(m.name, a) + `<section class="tp-sec op"><h4>${esc(b || m.name)}</h4><div class="opn fr">${esc(m.pat)}</div>${f ? folChat(f) : ''}</section>`;
  }
  const t = TYPES.find(x => 'c:' + x.id === MS.l1);
  return head(t.name, t.cue) + t.ops.map(opSec).join('');
}
/* 一路往下讀：同站下一個 → 下一站 */
function after() {
  const K1 = kids(MS.hub), i = K1.findIndex(k => k.id === MS.l1);
  if (i >= 0 && K1[i + 1]) return { hub: MS.hub, l1: K1[i + 1].id, lab: K1[i + 1].lab };
  const j = HUBS.findIndex(h => h[0] === MS.hub); return HUBS[j + 1] ? { hub: HUBS[j + 1][0], lab: HUBS[j + 1][1] } : null;
}
function readHtml() {
  const n = after();
  return contentHtml() + `<div class="tm-foot"><small class="tp-cue">✏️ 例句、外框、通用句是 Claude 組的</small>${n ? `<button onclick="T2PATH.mNext()">${esc(n.lab)} →</button>` : ''}</div>`;
}
function mapHtml() {
  const C = (HUBS.find(h => h[0] === MS.hub) || [0, 0, '#4a5670'])[2], rail = railHtml();
  return     `<div class="tm-map" style="--c:${C}">${lineHtml()}<div class="tm-box${rail ? '' : ' solo'}">${rail}<div class="tm-pane">${readHtml()}</div></div></div>`;
}
function mapPaint() { show(mapHtml(), true); }
const first = h => (kids(h)[0] || { id: null }).id;
function mHub(h) { MS = { hub: h, l1: first(h) }; mapPaint(); }
function mL1(k) { MS.l1 = k; MS.op = null; mapPaint(); }
function mNext() { const n = after(); if (!n) return; MS = { hub: n.hub, l1: n.l1 || first(n.hub) }; mapPaint(); const e = app().querySelector('.tm-map'); if (e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'start' }); }

/* ── 🎯 這句怎麼問？（12-12 重做，Owen：「題目很多看不懂，而且操作很複雜」）──
   原本要在地圖上點三層（哪一站→哪一種→哪個開頭）；現在一題只點一次：看情境＋中文 → 選開頭 → 整句出來
   ⛔ 干擾項不能是「這樣問也通」的開頭（冤枉＝不好玩）：同一種、中文字面那一種、quoi 一律不當干擾項（Quel est l'état…／Comment est… 兩個都通） */
const LOOK = [['quand', /什麼時候|幾點|哪一?天|年|時/], ['combien', /多少|幾|多久|多長|多大|期|費|價|金/], ['ou', /哪裡|區|地方|城市|哪一?家|哪間|哪一?站|航廈|學校|飯店|餐廳|店/], ['eval', /怎麼樣|程度|狀況|類型|評價|看法|個性/], ['qui', /誰|主辦|作家|角色/], ['comment', /怎麼|方式|流程/], ['ya', /有/], ['pourquoi', /為什麼/]];
let ASK = null;
const openerOf = (o, it) => o === 'Q1' ? ({ ms: 'Quel est', fs: 'Quelle est', mp: 'Quels sont', fp: 'Quelles sont' })[it.gn] || 'Quel est' : OPS[o].pre(it.gn, it.th).trim();
function askOpts(it) {
  const ty = typeOf(it.op), no = LOOK.filter(x => x[1].test(it.zh)).map(x => x[0]).concat(ty.id, 'quoi', ty.id === 'quoi' ? 'eval' : [], it.alt ? it.alt.ty : [], ty.br === 'yn' ? ['ya', 'peut', 'oui'] : []);
  const mix = a => a.sort(() => Math.random() - .5), C = mix(TYPES.filter(t => !no.includes(t.id)).map(t => mix(t.ops.slice())[0]));
  return mix([it.op].concat(C.sort((a, b) => (OPS[b].slot === OPS[it.op].slot) - (OPS[a].slot === OPS[it.op].slot)).slice(0, 2)));   /* 接得上同一種字的優先，才有得想 */
}
function askNew() { const it = pick(ASK && ASK.it); ASK = it ? { it, opts: askOpts(it), pk: null, t0: Date.now() } : { none: true }; }
/* 考題（12-12 Owen：「還是要以考題為主，演練要把最一開始的題目丟上去」）：法文原題＋一句白話，整段中文收起來；同一個考題連問幾句再換（STK） */
const sceneHtml = t => { const T = D.topics[t]; return `<div class="tp-exam"><div class="h"><span>考題</span>${T.fr ? say(T.fr) : ''}${VIEW !== 'ask' && get(K_TOPIC, '') !== '' ? '' : '<button class="sw" onclick="T2PATH.swap()">換一個考題</button>'}</div>` +
  `<div class="fr q">${esc(T.fr || '')}</div><details><summary>${esc(T.scene || T.title)}</summary>${esc(T.zh || '')}</details></div>`; };
let STK = null;   /* { t, n }：現在這個考題、已經連出幾題 */
const STKN = 5;
/* 同一個考題還有題就先留在這題；滿 5 題或出完才放開（回傳要從哪些題裡挑） */
const stick = ok => { if (STK && STK.n < STKN) { const a = ok.filter(x => String(x.t) === STK.t); if (a.length) return a; } const b = STK ? ok.filter(x => String(x.t) !== STK.t) : ok; return b.length ? b : ok; };
const stuck = x => { if (x) STK = STK && STK.t === String(x.t) && STK.n < STKN ? { t: STK.t, n: STK.n + 1 } : { t: String(x.t), n: 1 }; return x; };
function swap() { if (STK) STK.n = STKN; if (VIEW === 'ask') return askNext(); if (VIEW === 'fol') return folNext(); next(); }
function askPaint() {
  if (!ASK) askNew();
  if (ASK.none) { ASK = null; return show(`<div class="lv-done">今天能出的題都出完了 👍</div>`); }
  const it = ASK.it, pk = ASK.pk, ty = typeOf(it.op);
  let h = sceneHtml(it.t) + `<div class="tp-q"><b>${esc(it.zh)}</b></div>`;
  if (pk == null) h += `<div class="tp-have"><span class="fr tp-th">${esc(it.th)}</span><span>${esc(it.thz)}</span></div><div class="tp-sh">前面接哪一個？</div>` +
    `<div class="tp-cs ask">${ASK.opts.map(o => `<button class="tp-c fr" onclick="T2PATH.askPick('${o}')">${esc(openerOf(o, it))}…</button>`).join('')}</div>`;
  else {
    const ok = pk === it.op, t2 = typeOf(pk), A = alts(it);
    h += `<div class="tp-res"><div class="tp-sent fr">${sentHtml(it)} ${say(sentence(it))}</div>` +
      (ok ? '' : `<p class="tp-note"><span class="fr">${esc(openerOf(pk, it))}…</span> 是問「${esc(SHORT[t2.id])}」；這句要問的是「${esc(SHORT[ty.id])}」。</p>`) +
      (A.length ? `<div class="tp-var">換個說法</div>` + rows(A.map(altRow)) : '') + `</div>` +
      `<div class="lv-btns"><button class="go" onclick="T2PATH.askNext()">下一題</button><button onclick="T2PATH.askMap()">看它在脈絡圖的位置</button></div>`;
  }
  show(h + `<div class="lv-exits"><button onclick="T2PATH.askKnown()">✓ 會了</button><button onclick="T2PATH.askSkip()">⏭ 這題跳過</button><button onclick="T2PATH.askRep(this)">🚩 回報</button></div>`);
}
function askPick(o) { if (!ASK || ASK.pk != null) return; ASK.pk = o; logSend([{ k: 't2path:' + id(ASK.it), r: o === ASK.it.op ? 'ok' : 'bad', qt: 't2pathmap', pick: o, ms: Date.now() - ASK.t0, ts: Date.now() }]); askPaint(); }
function askNext() { askNew(); askPaint(); }
function askKnown() { if (!ASK) return; const KN = get(K_KNOWN, {}), k = id(ASK.it), r = KN[k] || { n: 0 }; r.n++; r.last = today(); KN[k] = r; put(K_KNOWN, KN); askNext(); }
function askSkip() { if (!ASK) return; const d = day(), k = id(ASK.it); if (!d.skip.includes(k)) d.skip.push(k); put(K_DAY, d); askNext(); }
function askMap() { const ty = typeOf(ASK.it.op); MS = { hub: ty.br === 'yn' ? 'fol' : 'open', l1: 'c:' + ty.id, op: ASK.it.op }; open('map'); }
function askRep(btn) {
  if (!ASK || typeof repOpen !== 'function') return; const c = ASK;
  repOpen(btn, { title: '這題哪裡怪？', k: 't2path:' + id(c.it), qt: 't2pathmap', types: [['中文看不懂', 'zh'], ['選項有兩個都對', 'judge'], ['法文不自然／錯', 'ex'], ['其他', 'other']],
    ctx: () => '情境：' + (D.topics[c.it.t].scene || '') + '｜題目：' + c.it.zh + '｜正解：' + sentence(c.it) + '｜選項：' + c.opts.join(',') + '｜選了：' + (c.pk || '還沒選') });
}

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

/* ── 🎯 演練 ── */
/* not：剛做過、這次別出的那題（「這句怎麼問？」不受演練的情境篩選影響） */
function pick(not) {
  const S = get(K, {}), KN = get(K_KNOWN, {}), d = day(), t = today(), topic = VIEW === 'ask' ? '' : get(K_TOPIC, '');
  let ok = D.items.filter(it => it !== not && !d.skip.includes(id(it)) && !(cur && id(cur.it) === id(it)) &&
    !(KN[id(it)] && t - KN[id(it)].last < 3 * KN[id(it)].n) && (topic === '' || String(it.t) === String(topic)));
  if (!ok.length) return null;
  ok = stick(ok);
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
  for (let i = 0; i < ok.length; i++) { r -= w[i]; if (r <= 0) return stuck(ok[i]); }
  return stuck(ok[ok.length - 1]);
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
  if (d.off) { cur = null; show(`<div class="lv-done">今天先不演練了。<br><button class="lv-main" onclick="T2PATH.unOff()">還是要做</button></div>`); return; }
  const it = pick();
  if (!it) { cur = null; show(topicSel() + `<div class="lv-done">這個範圍今天能出的題都出完了 👍</div>`); return; }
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
const STEPS = ['① 這是哪一種問題？', '② 用哪個開頭？', '③ 這句屬於哪一塊？', '④ 要問的東西是？'], STEPD = ['① 哪一種', '② 開頭', '③ 哪一塊', '④ 問什麼'];
function stepChoices(k) {
  const it = cur.it, T = D.topics[it.t];
  if (k === 0) return { right: cur.ty.id, list: TYPES.map(t => [t.id, t.name, t.br]) };
  if (k === 1) return { right: it.op, list: cur.ty.ops.map(o => [o, OPS[o].show]) };
  if (k === 2) return { right: String(it.s), list: T.sides.map((l, s) => [String(s), l]).filter(x => D.items.some(y => y.t === it.t && String(y.s) === x[0])) };
  return { right: it.th, list: cur.opts.map(o => [o, o]) };
}
function stepHtml(k) {
  const C = stepChoices(k), done = cur.pick[k] != null, fr = k === 1 || k === 3;
  const btn = ([v, lab, br]) => `<button class="tp-c${br === 'yn' ? ' yn' : ''}${fr ? ' fr' : ''}" onclick="T2PATH.choose(${k}, this.dataset.v)" data-v="${esc(v)}">${esc(lab)}</button>`;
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
  if (done) {
    const lab = v => { const x = C.list.find(y => y[0] === v); return `<span${fr ? ' class="fr"' : ''}>${esc(x ? x[1] : v)}</span>`; };
    return doneLine(STEPD[k], cur.pick[k] === C.right ? 'ok' : cur.altHit && k === 0 ? 'alt' : 'bad', lab(C.right), lab(cur.pick[k]), note);
  }
  return `<div class="tp-step"><div class="tp-sh">${STEPS[k]}</div><div class="tp-cs${k % 2 === 0 ? ' types' : ''}">${C.list.map(btn).join('')}</div></div>`;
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
    rows(A.map(altRow)) + `<small class="tp-cue">✏️ Claude 依文法組的</small></details>`;
  if (cur.ty.br === 'yn') h += `<div class="tp-note">這是是非題（確認／追問用）。想多聽對方講，可以改走主幹，例如「什麼／哪些」或「…怎麼樣」。</div>`;
  return h + `</div>`;
}
function paint() {
  if (!cur) return next();
  const it = cur.it, T = D.topics[it.t];
  let h = topicSel() +
    sceneHtml(it.t) +
    `<div class="tp-q">你想問：<b>${esc(it.zh)}</b></div>` +
    (cur.style ? `<div class="tp-note">🔁 這題用<b>${cur.style.tag}</b>的說法講${cur.style.tag === '客氣' ? '（Je voudrais savoir ＋ 問句）' : "（對朋友的短句，像 …, c'est où ?／Tu pars quand ?）"}</div>` : '');
  if (cur.step === -1) {
    h += `<div class="lv-hint">先自己走一遍：哪一種 → 開頭 → 哪一塊 → 要問什麼，用法文說出整句</div>` +
      `<div class="lv-btns"><button class="go" onclick="T2PATH.reveal()">說好了，看答案</button></div>`;
  } else if (cur.said !== undefined && cur.step === 4 && cur.pick.length === 0) {
    h += resultHtml() + (cur.said == null ? `<div class="lv-btns"><button class="go" onclick="T2PATH.rate(1)">說得出來</button><button onclick="T2PATH.rate(0)">還要想</button></div>`
      : `<div class="lv-btns"><button class="go" id="tpNext" onclick="T2PATH.next()">下一題</button></div>`);
  } else {
    for (let k = 0; k <= Math.min(cur.step, 3); k++) if (cur.step < 4 || cur.pick[k] !== stepChoices(k).right) h += stepHtml(k);   /* 做完後只留要看的那幾步，對的在結果裡 */
    if (cur.step >= 4) h += resultHtml() + `<div class="lv-btns"><button class="go" id="tpNext" onclick="T2PATH.next()">下一題</button></div>`;
  }
  h += `<div class="lv-exits"><button onclick="T2PATH.known()">✓ 會了</button><button onclick="T2PATH.skip()">⏭ 這題跳過</button>` +
    `<button onclick="T2PATH.off()">今天先不要</button><button onclick="T2PATH.rep(this)">🚩 回報</button></div>`;
  show(h);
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
  paint(); reveal1();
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
const fillWho = fr => /pose-moi|(^|[^\wÀ-ÿ])(ton|ta|tes|tu)(?![\wÀ-ÿ])/i.test(fr) ? 'tu' : 'vous';
const fillTotal = () => Object.values(FILL.n).reduce((a, b) => a + b, 0);
function fillPaint() {
  const d = day();
  if (d.foff) { show(`<div class="lv-done">今天先不湊滿了。<br><button class="lv-main" onclick="T2PATH.fUnOff()">還是要做</button></div>`); return; }
  if (!FILL) fillNew();
  const X = D.sits[FILL.i], fr = X[1], who = fillWho(fr), G = D.topics.G;
  let h = `<div class="lv-tag">${esc((D.sitCats || {})[X[0]] || X[0])}・考試口說二・用 ${who}</div>` +
    `<div class="tp-sit fr">${esc(fr)} ${say(fr)}</div><details class="tp-zh"><summary>中文</summary>${esc(X[2])}</details>`;
  if (FILL.step === 0) {
    const chip = (key, lab, sub) => `<button class="tp-chip${FILL.sel.includes(key) ? ' on' : ''}" onclick="T2PATH.fSel('${key}')">${esc(lab)}${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
    h += `<div class="tp-sh">① 像考場那 2 分鐘：挑 3–4 塊要問的（題目括號裡的優先，不夠就加通用區塊）</div>` +
      (FILL.chips.length ? '' : `<div class="tp-note">這題沒列方向：直接從下面的通用區塊挑，或想想這個情境自己會擔心什麼。</div>`) +
      `<div class="tp-chips">${FILL.chips.map((c, k) => chip('a' + k, c.lab, c.g != null ? G.sides[c.g] : '')).join('')}</div>` +
      `<div class="tp-sh" style="margin-top:8px">通用區塊</div><div class="tp-chips">${G.sides.map((l, g) => chip('g' + g, l)).join('')}</div>` +
      `<div class="lv-btns"><button class="go" ${FILL.sel.length < 2 ? 'disabled' : ''} onclick="T2PATH.fGo()">開始問（${FILL.sel.length} 塊）</button></div>`;
  } else {
    const tot = fillTotal();
    h += `<div class="tp-fillhead"><span>已問 <b>${tot}</b> 句・目標 10–12</span><button onclick="T2PATH.fTimer()" id="tpTimer">${FT ? '' : '⏱ 3 分半'}</button></div>`;
    if (who === 'tu') h += `<div class="tp-note">對朋友用 tu：提示裡的 vos／votre 換成 tes／ton／ta。</div>`;
    const ocCard = (k, lab, xs) => `<div class="tp-blkc${FILL.oc[k] ? ' on' : ''}"><div class="tp-blkr"><span>${lab}</span><button class="tp-hbtn" onclick="T2PATH.fHint('oc_${k}')">${FILL.open['oc_' + k] ? '收起提示' : '💡 提示'}</button><span class="tp-cnt"><button class="${FILL.oc[k] ? 'go' : ''}" onclick="T2PATH.fOc('${k}')">${FILL.oc[k] ? '✓ 說了' : '說了'}</button></span></div>${FILL.open['oc_' + k] ? `<div class="tp-hint">${rows(xs)}</div>` : ''}</div>`;
    const OC = OPENCLOSE[who];
    h += ocCard('open', '🚪 開場：打招呼＋說來意', [txRow(OC.open, OC.zh[0]), txRow(OC.ctx, OC.zh[1])]);
    h += FILL.sel.map(key => {
      const a = key[0] === 'a' ? FILL.chips[+key.slice(1)] : null, g = a ? a.g : +key.slice(1), lab = a ? a.lab : G.sides[g], n = FILL.n[key] || 0;
      let hint = '';
      if (FILL.open[key]) {
        const xs = g != null ? D.items.filter(it => it.t === 'G' && it.s === g) : [];
        hint = `<div class="tp-hint">` + (xs.length ? rows(xs.map(itRow)) : '') +
          (a ? `<div class="tp-cue">「${esc(a.lab)}」套開頭：${['Q1', 'Q2', 'E1', 'C1', 'M1', 'Y1'].map(o => `<span class="tp-op fr">${esc(OPS[o].show)}</span>`).join('　')}</div>` : '') + `</div>`;
      }
      return `<div class="tp-blkc${n ? ' on' : ''}"><div class="tp-blkr"><span class="fr">${esc(lab)}</span>${a && g != null ? `<small>${esc(G.sides[g])}</small>` : ''}` +
        `<button class="tp-hbtn" onclick="T2PATH.fHint('${key}')">${FILL.open[key] ? '收起提示' : '💡 提示'}</button><span class="tp-cnt"><button onclick="T2PATH.fN('${key}',-1)">－</button><b>${n}</b><button class="go" onclick="T2PATH.fN('${key}',1)">＋1 問了一句</button></span></div>${hint}</div>`;
    }).join('');
    h += ocCard('close', '🚪 收尾：確認＋道謝', [txRow(OC.close, OC.zh[2])]);
    if (FILL.done) {
      const tot2 = fillTotal(), blocks = FILL.sel.filter(k => FILL.n[k]).length;
      h += `<div class="tp-res">這題問了 ${tot2} 句、分 ${blocks} 塊。` + (tot2 < 10 ? `Lucas 說考場上大約 10–12 句：下次每塊再往下多問一句就夠了。` : `句數夠了 👍`) +
        (!FILL.oc.open || !FILL.oc.close ? `<br>開場、收尾各一兩句，背熟了每題都能用。` : '') + `</div>` +
        `<div class="lv-btns"><button class="go" onclick="T2PATH.fNext()">下一題</button></div>`;
    } else h += `<div class="lv-btns"><button class="go" onclick="T2PATH.fDone()">問完了</button></div>`;
  }
  h += `<div class="lv-exits"><button onclick="T2PATH.fSkip()">⏭ 換一題</button><button onclick="T2PATH.fOff()">今天先不要</button></div>`;
  show(h);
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
/* ── 💡 想問什麼（12-12 第四版）──
   Owen：「想出其他問句固然好，但會導致結果發散，而且我會沒有精準的背出準備好的題目」「不想在口說二花太多時間，寫作跟口說三才是」
   → ⛔ 不再給一堆問題挑。固定一小組句型（D.core，多半是 Lucas 的），每個考題都從裡面拿
   Owen：「分類單字的方向滿好的，但希望主要是能通用又看起來合理，不罐頭」→ 句型不變、只換一個字（‹ › 藍色）；這題會用到的字先列給他，⛔ 字不是考點，句型才是
   Owen：「太久了，我希望總共只花五小時」→ 只背 D.route 裡那 12 個範疇，其他範疇收起來當參考、不出；要背的都熟了就直接說口說二可以停
   Owen：「不是一句一句背，而是用脈絡去記」→ 每題都走同一條線（D.route 5 站，順序永遠不變），整段講完再一次打開對；卡住的從那一站整站重講，⛔ 不拆成單句
   流程：看考題先沿著線想要問什麼（中文）→ 從第一站講到最後 → 打開對，只標卡住的 → 卡住的那一站重講到順
   分三次（不同天）都背對＝熟了，之後不用點開。一天 3 題就說可以收工；標「沒講」的句子不算，⛔ 不催 */
const K_IDEA = K + '_core', IDN = 3;
let IDEA = null;
const idGet = () => { const S = get(K_IDEA, {}); return { s: S.s || {}, r: S.r || {} }; };
const idMain = k => D.route.some(s => s.k.includes(k));
const idQs = i => D.route.flatMap(s => s.k).map(k => D.idea[i].b.find(b => b.k === k)).filter(Boolean).map(b => ({ k: b.k, n: D.core[b.k].n, q: b.q }));
/* 照 5 站分好：[{ j 第幾站, n 站名, b 這站有的範疇 }]，沒有東西可問的站不出現 */
const idStops = B => D.route.map((s, j) => ({ j, n: s.n, b: B.filter(b => s.k.includes(b.k)) })).filter(s => s.b.length);
const idHd = s => `<h5><i>${s.j + 1}</i>${esc(s.n)}</h5>`;
const idTxt = fr => fr.replace(/[‹›]/g, ''), idFr = fr => esc(fr).replace(/‹(.*?)›/g, '<span class="tp-th">$1</span>').replace(/ \?$/, '&nbsp;?');
const idEnd = () => D.route.flatMap(s => s.k).every(k => D.core[k].q.every((q, j) => idSolid(k + j)));   /* 要背的全熟了 */
const idSolid = id => { const r = idGet().r[id]; return !!r && r.ok >= IDN; };
/* 昨天以前卡住、還沒補回來的 → 今天一打開先把那一站重講，最多 2 站 */
const idDue = () => { const R = idGet().r, t = today(), k = Object.keys(D.core).filter(k => idMain(k) && D.core[k].q.some((q, j) => { const r = R[k + j]; return r && r.bad && r.last < t; }));
  return idStops(k.map(k => ({ k, n: D.core[k].n, q: D.core[k].q.map((q, j) => ({ id: k + j, z: q.z, fr: q.fr })) }))).slice(0, 2); };
function idNew(first) {
  const d = day(), S = idGet(), t = today(), not = d.idskip || [], all = D.sits.map((x, i) => i).filter(i => D.idea[i] && idQs(i).length > 1 && !(IDEA && IDEA.i === i));
  if (first) { const q = idDue(); if (q.length) { IDEA = { i: null, st: 2, rev: q, up: 1, old: 1, mk: {} }; return; } }
  let ok = all.filter(i => !not.includes(i) && !(S.s[i] && t - S.s[i] < 7)); if (!ok.length) ok = all;
  const w = ok.map(i => 1 + idQs(i).flatMap(b => b.q).reduce((n, q) => n + (idSolid(q.id) ? 0 : (S.r[q.id] || {}).bad ? 4 : 2), 0));   /* 有沒背熟的句子的考題多出 */
  let r = Math.random() * w.reduce((a, b) => a + b, 0), k = 0; while (k < ok.length - 1 && (r -= w[k]) > 0) k++;
  IDEA = { i: ok[k], st: 0, mk: {}, rev: [], up: 1, t0: Date.now() };
}
function idRow(q) {
  const m = IDEA.mk[q.id];
  return `<div class="id-q op ${m || ''}"><span>${esc(q.z)}</span><div class="fr">${idFr(q.fr)} ${say(idTxt(q.fr))}</div>` +
    `<div class="mk"><button class="${m === 'bad' ? 'on' : ''}" onclick="T2PATH.idMark('${q.id}','bad')">卡住</button><button class="${m === 'no' ? 'on' : ''}" onclick="T2PATH.idMark('${q.id}','no')">沒講</button></div></div>`;
}
/* 中文線索：只給每一站要問的事，不給法文 */
const idLine = (B, full) => `<ol class="id-line">${idStops(B).map(s => `<li>${idHd(s)}${s.b.map(b => `<p>${full ? b.q.map(q => `<span>${esc(q.z)}</span>`).join('') : esc(b.n)}</p>`).join('')}</li>`).join('')}</ol>`;
function idAll() {
  const K1 = Object.keys(D.core), seen = {}, c = {}, B = K1.map(k => ({ k, n: D.core[k].n, q: D.core[k].q })); D.idea.forEach(o => o && o.b.forEach(b => { c[b.k] = (c[b.k] || 0) + 1; }));
  const list = () => K1.filter(k => !idMain(k)).sort((a, b) => c[b] - c[a]).map(k => { const q = D.core[k].q.filter(x => !seen[x.fr] && (seen[x.fr] = 1)); return q.length ? sec(esc(D.core[k].n), '', rows(q.map(x => ({ fr: idFr(x.fr), say: idTxt(x.fr), zh: esc(x.z) })))) : ''; }).join('');
  return `<details class="id-all"><summary>先看一遍這條線</summary>` + idStops(B).map(s => `<div class="id-g">${idHd(s)}${rows(s.b.flatMap(b => b.q).map(x => ({ fr: idFr(x.fr), say: idTxt(x.fr), zh: esc(x.z) })))}</div>`).join('') +
    `<small class="tp-cue">每題都走這 5 站，順序不變；用不到的站就跳過。<span class="tp-th">藍色</span>換成那一題的字。句型大多來自 Lucas，換字是 Claude 配的</small></details><details class="id-all"><summary>其他句型（不用背，想看再看）</summary>` + list() + `</details>`;
}
function idPaint() {
  const d = day();
  if (d.idoff) return show(`<div class="lv-done">今天先不背了。<br><button class="lv-main" onclick="T2PATH.idUnOff()">還是要背</button></div>`);
  if (!IDEA) idNew(1);
  const I = IDEA, X = I.i == null ? null : D.sits[I.i], btn = (t, f, c) => `<button class="${c == null ? 'go' : c}" onclick="T2PATH.${f}()">${t}</button>`, bar = x => `<div class="lv-btns">${x}</div>`;
  let h = X ? `<div class="id-sit">${esc(X[2])}</div><details class="id-fr"><summary>法文原題</summary><div class="fr">${esc(X[1])} ${say(X[1])}</div></details>` : `<div class="id-sit">先把上次卡住的那一站講順</div>`;
  if (I.st === 0) h += `<div class="id-do"><b>你會問什麼？</b><p>想像你真的要去，沿著這 5 站走一遍。用中文想就好，用不到的站跳過。</p></div><div class="id-road">${D.route.map((s, j) => `<span><i>${j + 1}</i>${esc(s.n)}</span>`).join('')}</div>` + bar(btn('想好了', 'idGo')) + idAll();
  else if (I.st === 1) {
    const B = idQs(I.i);
    h += (D.idea[I.i].w.length ? `<div class="id-w">${D.idea[I.i].w.map(([f, z]) => `<span><b class="fr">${esc(f)}</b>${esc(z)}</span>`).join('')}</div>` : '') +
      (I.op ? `<div class="tp-sh">對一下。只標卡住的</div>` + idStops(B).map(s => `<div class="id-g">${idHd(s)}${s.b.flatMap(b => b.q).map(idRow).join('')}</div>`).join('') + bar(btn('對完了', 'idNext'))
        : `<div class="tp-sh">從第一站一路用法文講到最後，中間不要停</div>` + idLine(B, 1) + bar(btn('講完了，打開對', 'idOpen')));
  }
  else if (I.st === 2) {
    const g = I.rev[0], Q = g.b.flatMap(b => b.q);
    h += `<div class="tp-sh">${I.up === 1 ? '這一站重講：先看，唸一次' : I.up ? '對一下' : '把這一站整段講出來'}</div><div class="id-g id-rev">${idHd(g)}${Q.map(q => `<div class="z">${esc(q.z)}</div>${I.up ? `<div class="fr">${idFr(q.fr)} ${say(idTxt(q.fr))}</div>` : ''}`).join('')}</div>` +
      bar((I.up === 1 ? btn('蓋起來講', 'idHide') : I.up === 2 ? btn('講順了', 'idOk') + btn('再看一次', 'idAgain', '') : btn('打開對', 'idShow')) + btn('這站先跳過', 'idDrop', ''));
  } else {
    const all = idQs(I.i).flatMap(b => b.q), ok = all.filter(q => !I.mk[q.id]).length, n = d.idn || 0;
    h += `<div class="id-sum">${ok ? `講順 <b>${ok}</b> 句${I.fix ? `，又補起來 <b>${I.fix}</b> 站` : ''}。` : '這題看過了。'}${idEnd() ? `<small>要背的句型都熟了，口說二可以停在這裡，時間給口說三和寫作。</small>` : n >= 3 ? `<small>今天口說二做了 ${n} 題，可以收工，去做口說三或寫作。</small>` : ''}</div>` + bar(btn(n >= 3 ? '再一題' : '下一題', 'idNew', n >= 3 ? '' : 'go'));
  }
  show(h + `<div class="lv-exits">${I.st < 2 ? `<button onclick="T2PATH.idSkip()">⏭ 這題跳過</button>` : ''}<button onclick="T2PATH.idOff()">今天先不要</button><button onclick="T2PATH.idRep(this)">🚩 回報</button></div>`);
}
const idTop = () => { const e = app().querySelector('.id-sit'); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'start' }); };
/* ok：同一天只加一次；bad：歸零。rev＝複習後補起來的：只解除 bad，不算一次「背對」 */
function idSave(id, v) {
  const S = idGet(), r = S.r[id] || { ok: 0, n: 0 }, t = today();
  if (v === 'ok') { if (r.okd !== t) r.ok++; r.okd = t; r.bad = 0; } else if (v === 'bad') { r.ok = 0; r.okd = 0; r.bad = 1; } else { if (!S.r[id]) return; if (IDEA.old) r.bad = 0; }
  r.n++; r.last = t; S.r[id] = r; put(K_IDEA, S);
}
function idGo() { if (IDEA.st) return; IDEA.st = 1; idPaint(); }
function idOpen() { IDEA.op = 1; idPaint(); idTop(); }
function idMark(id, v) { if (IDEA.mk[id] === v) delete IDEA.mk[id]; else IDEA.mk[id] = v; idPaint(); }
function idNext() {
  const I = IDEA, qs = idQs(I.i).flatMap(b => b.q);
  qs.forEach(q => { if (I.mk[q.id] !== 'no') idSave(q.id, I.mk[q.id] || 'ok'); });
  I.rev = idStops(idQs(I.i)).filter(s => s.b.some(b => b.q.some(q => I.mk[q.id] === 'bad'))); I.fix = 0; I.up = 1;
  const S = idGet(); S.s[I.i] = today(); put(K_IDEA, S); const d = day(); d.idn = (d.idn || 0) + 1; put(K_DAY, d);
  logSend([{ k: 't2core:' + I.i, r: I.rev.length ? 'bad' : 'ok', qt: 't2core', ms: Date.now() - I.t0, ts: Date.now(), miss: qs.filter(q => I.mk[q.id] === 'bad').map(q => idTxt(q.fr)).join(' / ') }]);
  I.st = I.rev.length ? 2 : 3; idPaint(); idTop();
}
const idStep = () => { const I = IDEA; I.up = 1; if (!I.rev.length) { if (I.i == null) return idNextSit(); I.st = 3; } idPaint(); idTop(); };
function idHide() { IDEA.up = 0; idPaint(); }
function idShow() { IDEA.up = 2; idPaint(); }
function idAgain() { IDEA.up = 1; if (IDEA.rev.length > 1) IDEA.rev.push(IDEA.rev.shift()); idPaint(); }
function idOk() { const g = IDEA.rev.shift(); IDEA.fix = (IDEA.fix || 0) + 1; g.b.forEach(b => b.q.forEach(q => idSave(q.id, 'rev'))); idStep(); }
function idDrop() { const g = IDEA.rev.shift(); if (IDEA.old) g.b.forEach(b => b.q.forEach(q => idSave(q.id, 'rev'))); idStep(); }
function idNextSit() { idNew(); idPaint(); idTop(); }
function idSkip() { const d = day(); (d.idskip = d.idskip || []).push(IDEA.i); put(K_DAY, d); idNextSit(); }
function idOff() { const d = day(); d.idoff = true; put(K_DAY, d); idPaint(); }
function idUnOff() { const d = day(); d.idoff = false; put(K_DAY, d); idPaint(); }
function idRep(btn) {
  if (!IDEA || typeof repOpen !== 'function') return; const I = IDEA;
  repOpen(btn, { title: '這題哪裡怪？', k: 't2core:' + I.i, qt: 't2core', types: [['這句套在這個考題很怪', 'judge'], ['少了一個重要的範疇', 'judge'], ['中文怪', 'zh'], ['法文不自然／錯', 'ex'], ['其他', 'other']],
    ctx: () => '考題：' + (I.i == null ? '（複習）' : D.sits[I.i][2] + '｜範疇：' + idQs(I.i).map(b => b.n).join('、')) + '｜標記：' + JSON.stringify(I.mk) + '｜畫面：' + repSnap(app(), 500) });
}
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
  ok = stick(ok);
  const w = ok.map(f => { const r = S[fid(f)]; let x = r ? 1 + (r.miss || 0) : 1.8; if (r && r.day === t) x *= .15; return x; });
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ok.length; i++) { r -= w[i]; if (r <= 0) return stuck(ok[i]); }
  return stuck(ok[ok.length - 1]);
}
function folNew() {
  const f = folPick(); if (!f) { FOL = { none: true }; return; }
  const others = D.follow.filter(x => x !== f && x.f !== f.f).sort(() => Math.random() - .5);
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
window.T2PATH = { idGo, idOpen, idMark, idNext, idHide, idShow, idAgain, idOk, idDrop, idNew: idNextSit, idSkip, idOff, idUnOff, idRep, swap, mHub, mL1, mNext, askPick, askNext, askKnown, askSkip, askMap, askRep, folRx, folTxt, folPlay, folResc, folChoose, folReveal, folRate, folNext, folKnown, folSkip, folOff, folUnOff, folRep, open, next, choose, reveal, rate, known, skip, off, unOff, setTopic, setMode, rep, fSel, fGo, fN, fOc, fHint, fTimer, fDone, fNext, fSkip, fOff, fUnOff };
})();
