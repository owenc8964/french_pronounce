/* ═══════════════════════════════════════════════════════════════
   mock.html 的 Lucas 分頁（2026-12-02，規格 PRD_mock_lucas.md）
   Owen：「我應該會很懶得點開那個 google sheet，所以想把全部東西整合進我的 mock 分頁」
   ⛔ 這個檔是公開的，只有介面邏輯；Lucas 的內容在 assets/tcf/exam/lucas/*.js（tools/lucas_mock_build.py 產生，不進 git）
   ⛔ 只寫 tcfmock_* 的 localStorage key（mock.html 不載入雲端同步）
   用到 mock.html 的全域函式：esc、frTokHtml、wpSay、wpSayBtn、DATA_DIR

   12-13 起這個檔只管「查 Lucas 的資料」（makeLib）：題目＋他的句子、參考資料，三種看法（全部顯示／遮法文／中法都遮），被遮的點一下才顯示
   練習在 mock_t2path.js（口說二）和 mock_t3path.js（口說三）。舊的逐題練、問句統整、選擇題已併進去，原始碼在 git 2026-12-12 之前
   ═══════════════════════════════════════════════════════════════ */
(function () {
function loadScript(path, ok, bad) {
  const sc = document.createElement('script'); sc.src = DATA_DIR + path + '?v=' + Date.now();
  sc.onload = ok; sc.onerror = bad; document.head.appendChild(sc);
}
function bindSay(root) { root.querySelectorAll('button.say').forEach(b => b.onclick = ev => wpSay(b.dataset.say, ev)); }
const OV_MODES = ['👀 全部顯示', '🙈 遮住法文', '🙈 中文法文都遮'];
const lesNo = s => { const m = /(\d+)/.exec(s || ''); return m ? +m[1] : 0; };

function makeLib(C) {
  const N = C.name;
  let T = null, LOAD = 0, OV_HIDE = 0, NEXT = 0;
  const app = () => document.getElementById(C.app);
  const has = it => it.sides.some(s => s.pts.length);
  /* 課次標記：Lucas 說「標 2 的就是下節課要念的」→ 最大的那一課＝下堂課 */
  function les(it) {
    if (!it.les) return '';
    return `<span class="t3-les">${esc(it.les)}${lesNo(it.les) === NEXT ? '・下堂課' : ''}</span>`;
  }
  function tags(it) { return `<span class="t3-cat">${esc(it.cat)}</span>${C.who ? C.who(it) : ''}${les(it)}`; }

  function load(ok) {
    if (LOAD === 2) return ok();
    if (LOAD === 1) return;
    LOAD = 1; C.show('載入中…');
    loadScript(C.file, () => { T = (window[C.data] && window[C.data].items) || []; NEXT = Math.max((window.LT3PATH || {}).les || 0, ...T.map(it => lesNo(it.les))); LOAD = 2; ok(); },
      () => { LOAD = 0; C.show(`<div class="msg">${C.noun}資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>`); });
  }
  const modes = f => `<div class="lv-btns">` + OV_MODES.map((m, i) => `<button class="${i === OV_HIDE ? 'go' : ''}" onclick="${N}.${f}(${i})">${m}</button>`).join('') + `</div>`;
  /* 同一個分頁裡有兩份資料時，上面一排切換 */
  const sub = on => C.subs ? `<div class="lv-sub">` + C.subs.map(([n, f]) => `<button class="${f === on ? 'on' : ''}" onclick="${N}.${f}()">${n}</button>`).join('') + `</div>` : '';

  function sideCls(s) { return C.sideCls ? C.sideCls(s) : (s.lab === '反方' ? 'con' : 'pro'); }
  function labTxt(s) { return esc(s.lab) + (s.claim ? '：' + esc(s.claim) : ''); }
  function sideFr(s) {
    return `<div class="t3-side ${sideCls(s)}"><div class="t3-lab">${labTxt(s)}</div>` +
      s.pts.map((p, i) => `<p class="frt t3-fr">${i + 1}. ${frTokHtml(p.fr, p.tok, false)}${wpSayBtn(p.fr)}</p><div class="lv-exzh">${esc(p.zh)}</div>` +
        (p.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(p.orig)}</div>` : '')).join('') + `</div>`;
  }
  /* 📖 總覽（12-02 Owen：「應該要有一個總覽我可以看著背」「應該不只遮住法文，要有連中文都要遮住的」） */
  function lib() { load(paint); }
  function paint() {
    C.show(sub('lib') + C.skeleton() + modes('ovHide') +
      `<div class="lv-hint" style="text-align:center">${['', C.ovHint1, C.ovHint2][OV_HIDE]}</div>` +
      `<div class="t3-ov${OV_HIDE ? ' hide' : ''}${OV_HIDE === 2 ? ' hidezh' : ''}" id="${C.app}Ov">` +
      T.map((it, n) => `<div class="t3-ovq"><div class="t3-ovh">${tags(it)} ${n + 1}.${C.ovHead ? ' ' + C.ovHead(it) : ''}${has(it) ? ` <button class="lv-go" onclick="${C.go}('${it.id}')">練這題</button>` : ''}</div>` +
        `<p class="frt t3-fr t3-qfr">${frTokHtml(it.fr, it.tok, false)}${wpSayBtn(it.fr)}</p><div class="lv-exzh t3-qzh">${esc(it.zh)}</div>` +
        (it.intro ? `<p class="frt t3-fr">${frTokHtml(it.intro, it.introTok, false)}${wpSayBtn(it.intro)}</p><div class="lv-exzh">${esc(it.introZh || '')}</div>` : '') +
        (has(it) ? it.sides.map(sideFr).join('') : `<div class="t3-empty">Lucas 還沒給這${C.unit}的問句：可以先自己想。</div>`) + `</div>`).join('') + `</div>`);
    bindSay(app());
    /* 被遮的句子：第一下只是打開（不觸發查字／發音） */
    app().querySelectorAll(`#${C.app}Ov p.t3-fr, #${C.app}Ov .lv-exzh, #${C.app}Ov .t3-lab, #${C.app}Ov .t3-orig`).forEach(el => el.addEventListener('click', e => {
      if (getComputedStyle(el).filter !== 'none') { e.stopPropagation(); e.preventDefault(); el.classList.add('show'); }
    }, true));
    window.scrollTo(0, 0);
  }
  function ovHide(i) { OV_HIDE = i; paint(); }

  /* 📋 參考資料（12-02 Owen：「要能完全取代 Lucas 的網頁跟 sheet」）——跟總覽一樣三種看法、點兩下查字 */
  let REF = 0, GRP = null;   /* GRP：一次只看其中一組（口說三） */
  const REF_D = {};
  function ref(i) {
    i = i || 0; REF = i; const R = C.refs[i];
    if (!REF_D[i]) {
      C.show('載入中…', 'ref');
      return loadScript(R.file, () => { REF_D[i] = window[R.data]; ref(i); },
        () => C.show(`<div class="msg">資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>`, 'ref'));
    }
    const row = r => r.k === 'h' ? `<div class="t3-sub">${esc(r.zh)}</div>`
      : r.k === 'pat' ? `<div class="t3-lab t3-pat">${esc(r.fr)}</div>` + (r.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(r.orig)}</div>` : '')
      : (r.lab ? `<div class="t3-rlab">${esc(r.lab)}</div>` : '') +
        `<p class="frt t3-fr">${frTokHtml(r.fr, r.tok, false)}${wpSayBtn(r.fr)}</p>` + (r.zh ? `<div class="lv-exzh">${esc(r.zh)}</div>` : '') +
        (r.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(r.orig)}</div>` : '') + (r.src ? `<div class="t3-src">📐 ${esc(r.src)}</div>` : '');
    const G0 = R.groups(REF_D[i]), G = GRP == null ? G0 : [G0[GRP]], was = new Set([...app().querySelectorAll('.t3-sec[open] > summary')].map(e => e.textContent));
    const sec = s => `<details class="t3-sec"${GRP == null || G[0].secs.flatMap(x => x.rows).length <= 15 || was.has((s.no ? s.no + '. ' : '') + s.h) ? ' open' : ''}><summary>${s.no ? s.no + '. ' : ''}${esc(s.h)}</summary>${s.rows.map(row).join('')}</details>`;
    C.show(sub('ref') + modes('refHide') +
      `<div class="lv-hint" style="text-align:center">${['法文點兩下可以查字', R.hint1, R.hint2][OV_HIDE]}</div>` +
      (G.length > 1 ? `<div class="lv-btns" style="justify-content:center">${G.map((g, j) => `<button onclick="document.getElementById('${C.app}G${j}').scrollIntoView({behavior:'smooth'})">${g.title}</button>`).join('')}</div>` : '') +
      `<div class="t3-ov${OV_HIDE ? ' hide' : ''}${OV_HIDE === 2 ? ' hidezh' : ''}" id="${C.app}Ov">` +
      G.map((g, j) => `<div class="t3-grp" id="${C.app}G${j}">${G.length > 1 ? `<div class="lv-prompt">${g.title}</div>` : ''}${g.note ? `<div class="t3-tip">${g.note}</div>` : ''}${g.secs.map(sec).join('')}</div>`).join('') + `</div>`, 'ref');
    bindSay(app());
    app().querySelectorAll(`#${C.app}Ov p.t3-fr, #${C.app}Ov .lv-exzh, #${C.app}Ov .t3-lab, #${C.app}Ov .t3-rlab, #${C.app}Ov .t3-orig`).forEach(el => el.addEventListener('click', e => {
      if (getComputedStyle(el).filter !== 'none') { e.stopPropagation(); e.preventDefault(); el.classList.add('show'); }
    }, true));
    window.scrollTo(0, 0);
  }
  function refHide(j) { OV_HIDE = j; const y = window.scrollY; ref(REF); window.scrollTo(0, y); }

  window[N] = { lib, ovHide, ref: g => { GRP = typeof g === 'number' ? g : null; ref(0); }, refHide };
}

/* ══ 💬 口說三 ══ */
makeLib({
  name: 'LT3P', app: 't3App', panel: 't3Panel', file: 'lucas/t3.js', data: 'LT3',
  noun: '觀點題', unit: '題', show: (h, v) => T3PATH.shell(v || 'lib', h), go: 'T3PATH.go',
  ovHint1: '論點的法文模糊了：看中文先自己說，點一下那句才顯示', ovHint2: '只留題目：先自己想正反、用法文說，點一下才顯示中文或法文',
  refs: [{ btn: '🧰 串聯工具', file: 'lucas/t3x.js', data: 'LT3X',
    hint1: '法文模糊了：看中文先自己說，點一下那句才顯示', hint2: '只留標題：先自己說出句型和例句，點一下才顯示',
    groups: X => [
      /* 12-14：「兩套萬用句」換成模板，畫在 mock_t3path.js 的 tplView()，接在這頁最上面（⛔ 不要再有第二套開頭結尾） */
      { title: '🔑 萬用開頭結尾', secs: X.univ,
        note: '每一塊都出自 Lucas 的表（議論文樣本＋句型結構參考），「…」的地方填你自己的內容。開頭和結尾背熟，考場上一開口就不會卡；中間的連接詞在下面「句型結構參考」。' },
      { title: '🧱 句型結構參考', secs: X.sx, note: '例句的中文是 Claude 翻的（Lucas 表上只有法文）。' },
      { title: '🗓 表達法', secs: X.ex, note: '時間、地點、天氣這些在口說二、寫作也一直用得到。Lucas 只寫法文的那幾行，中文是 Claude 補的。' }] }],
  /* 骨架卡：Lucas 這堂課講的 T3 結構＋考場重點（逐字稿 2026-12-02）；句型照標準法文 */
  skeleton: () => `<details class="t3-skel"><summary>🧱 第三題考場重點（怎麼講看「模板和工具」）</summary>
  <div class="t3-tip">⏱ 4 分半要<b>講滿</b>；太短就多加例子。考官會中途追問（最多可能 3 題）：<b>一定要聽懂</b>，沒聽清楚就請他重複，回答一兩句就好，再回到自己的架構。</div>
  <div class="t3-tip">要拿 10 分：時間抓好、內容對題、語速快。考場上題目是考官念的，<b>沒有紙、沒有準備時間</b>。</div>
  </details>`,
});

/* ══ 🛎 口說二：情境問句（口语T2） ══
   區塊名稱是 Claude 分的（Lucas 表上只有一句一句的問句）；題目中文是 Claude 翻的 */
makeLib({
  name: 'LT2P', app: 't2App', panel: 't2Panel', file: 'lucas/t2s.js', data: 'LT2S',
  noun: '情境題', unit: '個情境', sideCls: () => 'ask', show: h => T2PATH.show(h, true), go: 'T2PATH.idPickSit',
  subs: [['情境題', 'lib'], ['100 問', 'ref']],
  refs: [{ btn: '📋 Lucas 100 問', file: 'lucas/t2q.js', data: 'LT2Q',
    hint1: '問句的法文模糊了：看中文先自己問，點一下那句才顯示', hint2: '只留大類：先想這一類會問什麼，點一下才顯示',
    groups: Q => [{ title: '📋 Lucas 100 問', secs: Q.secs, note: '照 Lucas 表上的大類／小類排。換情境也能用的萬用問句，考場上想不到問什麼就從這裡拿。' }] }],
  who: it => it.who ? `<span class="t3-who">${it.who === 'tu' ? '用 tu' : '用 vous'}</span>` : '',
  ovHead: it => esc(it.title),
  ovHint1: '問句的法文模糊了：看中文先自己問，點一下那句才顯示', ovHint2: '只留題目：先自己想區塊、用法文問，點一下才顯示中文或法文',
  /* Lucas 12-02 課堂講的 T2 考法（逐字稿） */
  skeleton: () => `<details class="t3-skel"><summary>🧱 第二題怎麼問（Lucas 講的）</summary>
  <div class="t3-tip">⏱ <b>2 分鐘準備</b>：有紙筆，寫關鍵字就好 → <b>3 分半提問</b>，考官回答。</div>
  <div class="t3-tip">📦 <b>分區塊問</b>：一塊問完再換下一塊（例如旅遊：景點 → 交通 → 住宿 → 餐廳），不要一題一個主題跳來跳去。每塊問 2–4 句，總共大約 10–12 個問題。</div>
  <div class="t3-tip">💬 這是<b>日常聊天</b>，不需要高級句型，越自然、越流暢分數越高。<span class="fr">Est-ce que…?</span>、直接用語調問、倒裝都可以。</div>
  <div class="t3-tip">🙋 看清楚自己的角色：對朋友用 <span class="fr">tu</span>，對店員、仲介、櫃台用 <span class="fr">vous</span>，整場不要換來換去。</div>
  <div class="t3-tip">🗂 一共 14 個主題，換主題用字就不一樣：每個主題都要練過。照顧小孩、文化產品推薦比較難；課程、旅遊最簡單。</div>
  </details>`,
});
})();
