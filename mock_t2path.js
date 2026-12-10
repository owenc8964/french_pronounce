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
const typeOf = op => TYPES.find(t => t.ops.includes(op));
function build(op, th, gn) { const O = OPS[op]; return { pre: O.pre(gn, th), th, post: ' ?' }; }
const sentence = it => { const b = build(it.op, it.th, it.gn); return b.pre + b.th + b.post; };
const norm = s => String(s || '').replace(/[’]/g, "'").replace(/\s+/g, ' ').replace(/\s*\?\s*$/, '').trim().toLowerCase();
const gnTag = gn => ({ ms: '陽', fs: '陰', mp: '陽・複', fp: '陰・複' })[gn] || '';
if (typeof module !== 'undefined') { module.exports = { OPS, TYPES, build, sentence, norm }; return; }

let D = null, LOAD = 0, cur = null, VIEW = 'map';
const app = () => document.getElementById('t2App');
const id = it => it.op + ':' + it.th + ':' + it.t;
const day = () => { let d = get(K_DAY, null); if (!d || d.d !== today()) { d = { d: today(), n: 0, off: false, skip: [] }; put(K_DAY, d); } return d; };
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
    `<div class="tp-tabs">${b('map', '🗺 脈絡圖')}${b('drill', '🎯 演練')}${b('lib', '📖 分類單字')}</div>`;
}
function render() { if (VIEW === 'drill') { if (!cur) return next(); return paint(); } app().innerHTML = tabs() + (VIEW === 'map' ? mapHtml() : libHtml()); bind(); }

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
function mapHtml() {
  return `<div class="tp-intro">心裡冒出一個中文問題時，照這條路走：<b>① 中文裡是哪一種</b> → <b>② 說出那一種的開頭</b>（整塊背，像 j'ai mangé）→ <b>③ 這句屬於哪一塊</b> → <b>④ 填上要問的東西</b>。` +
    `<br>Lucas：分區塊問、每塊問幾句、總共 10–12 句；日常聊天，越自然越好，不用倒裝。<br>` +
    `<span class="tp-op">黃色</span>＝開頭，<span class="tp-th">藍色</span>＝要問的東西。例句是照路徑組出來的，跟 Lucas 原句一樣或是 Claude 組的，演練時會標出來。</div>` +
    `<div class="tp-br"><div class="tp-brh">🌳 主幹：打開一個區塊（開放式，對方會多講幾句）</div>${TYPES.filter(t => t.br === 'open').map(typeCard).join('')}</div>` +
    `<div class="tp-br yn"><div class="tp-brh">🌿 支線：確認、追問（是非題，對方可能只回 oui／non，偶爾用）</div>${TYPES.filter(t => t.br === 'yn').map(typeCard).join('')}</div>` +
    `<div class="lv-btns" style="justify-content:center"><button class="go" onclick="T2PATH.open('drill')">🎯 開始演練</button></div>`;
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
    : `<div class="tp-src">✏️ 這句是 Claude 照路徑組的${it.luc ? `。Lucas 原本問：<span class="fr">${esc(it.luc)}</span>${say(it.luc)}<small>${esc(it.lucz)}</small>` : ''}</div>`;
  if (cur.ty.br === 'yn') h += `<div class="tp-note">這是是非題（確認／追問用）。想多聽對方講，可以改走主幹，例如「什麼／哪些」或「…怎麼樣」。</div>`;
  return h + `</div>`;
}
function paint() {
  if (!cur) return next();
  const it = cur.it, T = D.topics[it.t];
  let h = tabs() + topicSel() +
    `<div class="lv-tag">${esc(T.cat)}・${esc(T.title)}${T.who ? `・用 ${T.who}` : ''}</div>` +
    `<div class="lv-prompt" style="font-size:1.15rem">你想問：「${esc(it.zh)}」</div>`;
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
function setTopic(v) { put(K_TOPIC, v); cur = null; next(); }
function setMode(v) { put(K_MODE, v); cur = null; next(); }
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
window.T2PATH = { open, next, choose, reveal, rate, known, skip, off, unOff, setTopic, setMode, rep };
})();
