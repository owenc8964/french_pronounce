/* ═══════════════════════════════════════════════════════════════
   mock.html 的 Lucas 分頁（2026-12-02，規格 PRD_mock_lucas.md）
   Owen：「我應該會很懶得點開那個 google sheet，所以想把全部東西整合進我的 mock 分頁」
   ⛔ 這個檔是公開的，只有介面邏輯；Lucas 的內容在 assets/tcf/exam/lucas/*.js（tools/lucas_mock_build.py 產生，不進 git）
   ⛔ 只寫 tcfmock_* 的 localStorage key（mock.html 不載入雲端同步）
   用到 mock.html 的全域函式：esc、frTokHtml、wpSay、wpSayBtn、DATA_DIR

   口說二、口說三共用同一套流程（makeDrill）：
   ① 法文題目（🔊 聽考官念、中文翻譯收合）→ 自己用中文想
   ② 翻開 Lucas 的中文 → 自評想到幾個
   ③ 看著中文，用法文說出每一句（一句一句翻開對照）→ 自評說不說得出來
   間隔看 ③ 法文那一關：說不出來 1 天、一部分 2 天、說得出來 3→7→21→45 天
   沒練過的題目：Lucas 標了「下堂課」的那一課先出，再照他的順序
   📖 總覽：全部攤開，三種看法（全部顯示／遮法文／中法都遮），被遮的那一句點一下才顯示
   三層出口：會了（不刪，久一點才出）／⏭ 這題跳過（不計分）／今天先不要

   💬 口說三（觀點題）——Owen：「觀點也可以做，但是先給我中文」；12-02 第二版：「題目不要是中文，全法文，但可以點開中文翻譯」
   🛎 口說二（情境問句）——Lucas 12-02 課堂：「一定是分區塊來問」「兩分鐘準備可以寫關鍵詞」「十到十二個問題」
   ═══════════════════════════════════════════════════════════════ */
(function () {
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
function loadScript(path, ok, bad) {
  const sc = document.createElement('script'); sc.src = DATA_DIR + path + '?v=' + Date.now();
  sc.onload = ok; sc.onerror = bad; document.head.appendChild(sc);
}
function logSend(rows) {   /* 作答紀錄跟高頻單字同一個檔，連不上就算了：自評題不補送 */
  try { fetch('api/lv-log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rows }) }).catch(() => {}); } catch (e) {}
}
function bindSay(root) { root.querySelectorAll('button.say').forEach(b => b.onclick = ev => wpSay(b.dataset.say, ev)); }
const GAP = [3, 7, 21, 45];
const OV_MODES = ['👀 全部顯示', '🙈 遮住法文', '🙈 中文法文都遮'];
const lesNo = s => { const m = /(\d+)/.exec(s || ''); return m ? +m[1] : 0; };

function makeDrill(C) {
  const N = C.name, K_SRS = C.key, K_KNOWN = C.key + '_known', K_DAY = C.key + '_day';
  let T = null, LOAD = 0, cur = null, OV_HIDE = 0, NEXT = 0;
  const app = () => document.getElementById(C.app);
  const has = it => it.sides.some(s => s.pts.length);
  function day() { let D = get(K_DAY, null); if (!D || D.d !== today()) { D = { d: today(), off: false, n: 0, skip: [] }; put(K_DAY, D); } return D; }
  /* 課次標記：Lucas 說「標 2 的就是下節課要念的」→ 最大的那一課＝下堂課 */
  function les(it) {
    if (!it.les) return '';
    return `<span class="t3-les">${esc(it.les)}${lesNo(it.les) === NEXT ? '・下堂課' : ''}</span>`;
  }
  function tags(it) { return `<span class="t3-cat">${esc(it.cat)}</span>${C.who ? C.who(it) : ''}${les(it)}`; }

  function open() {
    if (LOAD === 2) return home();
    if (LOAD === 1) return;
    LOAD = 1; app().innerHTML = '載入中…';
    loadScript(C.file, () => { T = (window[C.data] && window[C.data].items) || []; NEXT = Math.max(0, ...T.map(it => lesNo(it.les))); LOAD = 2; home(); },
      () => { LOAD = 0; app().innerHTML = `<div class="msg">${C.noun}資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>`; });
  }

  function home() {
    const D = day(), S = get(K_SRS, {}), t = today(), P = T.filter(has);
    const due = P.filter(it => S[it.id] && S[it.id].due <= t).length, fresh = P.filter(it => !S[it.id]).length;
    const nextLes = NEXT ? P.filter(it => lesNo(it.les) === NEXT && !S[it.id]).length : 0;
    app().innerHTML = `<div class="lv-prompt">${C.title}</div>` +
      /* 12-13 Owen：「沒有找到我們昨天設計的流程」→ 主要的練習放首頁第一顆、最大，⛔ 不要埋在分頁裡 */
      `<div class="lv-hero"><button onclick="${C.main.call}">${C.main.btn}</button><p>${C.main.say}</p></div>` +
      /* 12-13 Owen：「練習選擇有點太多了，要不要收斂一下」→ 首頁只留主要練習＋keep，其他收進「以前的練習」。⛔ 沒刪（他說過不要砍內容）；新練習要進首頁就得換掉一個 */
      `<div class="lv-keep">${C.keep.map(a => `<button onclick="${a.call}">${a.btn}</button>`).join('')}</div>` + C.skeleton() + `<details class="t3-all lv-old"><summary>以前的練習</summary>` +
      `<div class="lv-done">${D.off ? `今天先不練${C.noun}了。` : (D.n ? `今天練過 <b>${D.n}</b> ${C.unit}。` : C.intro)}` +
      `${!D.off && (due || fresh) ? `<br><span style="font-size:.8rem;color:#607080">${due ? '有題目該回來了' : nextLes ? `第${NEXT}課（下堂課）還有 ${nextLes} ${C.unit}沒練過，會先出` : '還有沒練過的題目'}</span>` : ''}</div>` +
      `<div class="lv-btns" style="justify-content:center">` +
      (D.off ? `<button class="go" onclick="${N}.unOff()">還是要練</button>` : `<button onclick="${N}.next()">${D.n ? '再練一' + C.unit : '開始練一' + C.unit}</button>`) +
      `<button onclick="${N}.overview()">📖 總覽（看著背）</button>` +
      (C.acts || []).map(a => `<button onclick="${a.call}">${a.btn}</button>`).join('') + `</div>` +
      `<details class="t3-all sub"><summary>全部 ${T.length} ${C.unit}（點一${C.unit}直接練）</summary>` +
      T.map(it => { const s = S[it.id]; const m = !s ? '' : s.r === 2 ? '　✓' : s.r === 1 ? '　◐' : '　·';
        return `<button onclick="${N}.go('${it.id}')">${tags(it)} ${C.listLine(it)}<span style="color:#445060">${m}</span>` +
          `<div class="t3-zhs">${C.listSub(it)}${has(it) ? '' : '　（Lucas 還沒給問句）'}</div></button>`; }).join('') +
      `</details></details>`;
    bindSay(app());
  }

  function sideCls(s) { return C.sideCls ? C.sideCls(s) : (s.lab === '反方' ? 'con' : 'pro'); }
  function labTxt(s) { return esc(s.lab) + (s.claim ? '：' + esc(s.claim) : ''); }
  function sideZh(s) {
    return `<div class="t3-side ${sideCls(s)}"><div class="t3-lab">${labTxt(s)}</div>` +
      `<ol>${s.pts.map(p => `<li>${esc(p.zh)}</li>`).join('')}</ol></div>`;
  }
  function sideFr(s) {
    return `<div class="t3-side ${sideCls(s)}"><div class="t3-lab">${labTxt(s)}</div>` +
      s.pts.map((p, i) => `<p class="frt t3-fr">${i + 1}. ${frTokHtml(p.fr, p.tok, false)}${wpSayBtn(p.fr)}</p><div class="lv-exzh">${esc(p.zh)}</div>` +
        (p.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(p.orig)}</div>` : '')).join('') + `</div>`;
  }
  /* ③ 說法文：每句先只給中文，自己用法文說，再按「看法文」對照 */
  function sideSay(s) {
    return `<div class="t3-side ${sideCls(s)}"><div class="t3-lab">${esc(s.lab)}</div>` +
      s.pts.map((p, i) => `<div class="t3-say"><div class="t3-sayzh">${i + 1}. ${esc(p.zh)}</div>` +
        `<button class="t3-peek" onclick="${N}.peek(this)">看法文</button>` +
        `<div class="t3-sayfr" style="display:none"><p class="frt t3-fr">${frTokHtml(p.fr, p.tok, false)}${wpSayBtn(p.fr)}</p>` +
        (p.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(p.orig)}</div>` : '') + `</div></div>`).join('') + `</div>`;
  }

  /* 📖 總覽（12-02 Owen：「應該要有一個總覽我可以看著背」「應該不只遮住法文，要有連中文都要遮住的」） */
  function overview() {
    cur = null;
    app().innerHTML = `<div class="lv-prompt">📖 ${C.noun}總覽</div>` +
      `<div class="lv-btns" style="justify-content:center"><button onclick="${N}.home()">↩ 回${C.noun}</button>` +
      OV_MODES.map((m, i) => `<button class="${i === OV_HIDE ? 'go' : ''}" onclick="${N}.ovHide(${i})">${m}</button>`).join('') + `</div>` +
      `<div class="lv-hint" style="text-align:center">${['', C.ovHint1, C.ovHint2][OV_HIDE]}</div>` +
      `<div class="t3-ov${OV_HIDE ? ' hide' : ''}${OV_HIDE === 2 ? ' hidezh' : ''}" id="${C.app}Ov">` +
      T.map((it, n) => `<div class="t3-ovq"><div class="t3-ovh">${tags(it)} ${n + 1}.${C.ovHead ? ' ' + C.ovHead(it) : ''}</div>` +
        `<p class="frt t3-fr t3-qfr">${frTokHtml(it.fr, it.tok, false)}${wpSayBtn(it.fr)}</p><div class="lv-exzh t3-qzh">${esc(it.zh)}</div>` +
        (it.intro ? `<p class="frt t3-fr">${frTokHtml(it.intro, it.introTok, false)}${wpSayBtn(it.intro)}</p><div class="lv-exzh">${esc(it.introZh || '')}</div>` : '') +
        (has(it) ? it.sides.map(sideFr).join('') : `<div class="t3-empty">Lucas 還沒給這${C.unit}的問句：可以先自己想。</div>`) + `</div>`).join('') + `</div>`;
    bindSay(app());
    /* 被遮的句子：第一下只是打開（不觸發查字／發音） */
    app().querySelectorAll(`#${C.app}Ov p.t3-fr, #${C.app}Ov .lv-exzh, #${C.app}Ov .t3-lab, #${C.app}Ov .t3-orig`).forEach(el => el.addEventListener('click', e => {
      if (getComputedStyle(el).filter !== 'none') { e.stopPropagation(); e.preventDefault(); el.classList.add('show'); }
    }, true));
    window.scrollTo(0, 0);
  }
  function ovHide(i) { OV_HIDE = i; overview(); }

  /* 📋 參考資料（12-02 Owen：「要能完全取代 Lucas 的網頁跟 sheet」）——跟總覽一樣三種看法、點兩下查字 */
  let REF = 0;
  const REF_D = {};
  function ref(i) {
    REF = i; const R = C.refs[i];
    if (!REF_D[i]) {
      app().innerHTML = '載入中…';
      return loadScript(R.file, () => { REF_D[i] = window[R.data]; ref(i); },
        () => { app().innerHTML = `<div class="msg">資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>`; });
    }
    cur = null;
    const row = r => r.k === 'h' ? `<div class="t3-sub">${esc(r.zh)}</div>`
      : r.k === 'pat' ? `<div class="t3-lab t3-pat">${esc(r.fr)}</div>` + (r.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(r.orig)}</div>` : '')
      : (r.lab ? `<div class="t3-rlab">${esc(r.lab)}</div>` : '') +
        `<p class="frt t3-fr">${frTokHtml(r.fr, r.tok, false)}${wpSayBtn(r.fr)}</p>` + (r.zh ? `<div class="lv-exzh">${esc(r.zh)}</div>` : '') +
        (r.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(r.orig)}</div>` : '') + (r.src ? `<div class="t3-src">📐 ${esc(r.src)}</div>` : '');
    const sec = s => `<details class="t3-sec" open><summary>${s.no ? s.no + '. ' : ''}${esc(s.h)}</summary>${s.rows.map(row).join('')}</details>`;
    const G = R.groups(REF_D[i]);
    app().innerHTML = `<div class="lv-prompt">${R.btn}</div>` +
      `<div class="lv-btns" style="justify-content:center"><button onclick="${N}.home()">↩ 回${C.noun}</button>` +
      OV_MODES.map((m, j) => `<button class="${j === OV_HIDE ? 'go' : ''}" onclick="${N}.refHide(${j})">${m}</button>`).join('') + `</div>` +
      `<div class="lv-hint" style="text-align:center">${['法文點兩下可以查字', R.hint1, R.hint2][OV_HIDE]}</div>` +
      (G.length > 1 ? `<div class="lv-btns" style="justify-content:center">${G.map((g, j) => `<button onclick="document.getElementById('${C.app}G${j}').scrollIntoView({behavior:'smooth'})">${g.title}</button>`).join('')}</div>` : '') +
      `<div class="t3-ov${OV_HIDE ? ' hide' : ''}${OV_HIDE === 2 ? ' hidezh' : ''}" id="${C.app}Ov">` +
      G.map((g, j) => `<div class="t3-grp" id="${C.app}G${j}">${G.length > 1 ? `<div class="lv-prompt">${g.title}</div>` : ''}${g.note ? `<div class="t3-tip">${g.note}</div>` : ''}${g.secs.map(sec).join('')}</div>`).join('') + `</div>`;
    bindSay(app());
    app().querySelectorAll(`#${C.app}Ov p.t3-fr, #${C.app}Ov .lv-exzh, #${C.app}Ov .t3-lab, #${C.app}Ov .t3-rlab, #${C.app}Ov .t3-orig`).forEach(el => el.addEventListener('click', e => {
      if (getComputedStyle(el).filter !== 'none') { e.stopPropagation(); e.preventDefault(); el.classList.add('show'); }
    }, true));
    window.scrollTo(0, 0);
  }
  function refHide(j) { OV_HIDE = j; const y = window.scrollY; ref(REF); window.scrollTo(0, y); }

  function pick() {
    const S = get(K_SRS, {}), K = get(K_KNOWN, {}), D = day(), t = today();
    const ok = T.filter(it => has(it) && !D.skip.includes(it.id) && !(cur && cur.it.id === it.id) &&
      !(K[it.id] && t - K[it.id].last < 14 * K[it.id].n));
    const due = ok.filter(it => S[it.id] && S[it.id].due <= t).sort((a, b) => S[a.id].r - S[b.id].r || S[a.id].due - S[b.id].due);
    if (due.length) return due[0];
    const fresh = ok.filter(it => !S[it.id]);
    /* 下堂課的先出（Lucas：課堂上是正式 performance，標了課次的要先準備），其餘照 Lucas 的順序（他說先背前面） */
    return fresh.find(it => NEXT && lesNo(it.les) === NEXT) || fresh[0] || null;
  }
  function next() {
    const it = pick();
    if (!it) { app().innerHTML = `<div class="lv-done">今天該想的題目都想過了 👍<br><span style="font-size:.8rem;color:#607080">想多練可以從「全部」挑一${C.unit}。</span></div><div class="lv-btns" style="justify-content:center"><button onclick="${N}.home()">回到${C.noun}首頁</button></div>`; return; }
    show(it);
  }
  function go(id) { const it = T.find(x => x.id === id); if (it) show(it); }

  function exits() {
    return `<div class="lv-exits"><button onclick="${N}.known()">✓ 會了</button><button onclick="${N}.skip()">⏭ 這題跳過</button>` +
      `<button onclick="${N}.off()">今天先不要</button><button onclick="${N}.rep(this)">🚩 回報</button><button onclick="${N}.home()">↩ 首頁</button></div>`;
  }
  function show(it) {
    cur = { it, t0: Date.now(), stage: has(it) ? 1 : 0 };
    app().innerHTML = `<div class="t3-head">${tags(it)}</div>` +
      `<p class="frt t3-q">${frTokHtml(it.fr, it.tok, false)}</p>` +
      `<div class="lv-btns" style="justify-content:center">${wpSayBtn(it.fr).replace('>🔊<', '>🔊 聽考官念<')}</div>` +
      `<details class="t3-frq"><summary>🀄 中文翻譯${C.zhBy ? C.zhBy : ''}</summary><div class="t3-zhq">${esc(it.zh)}</div>` +
      (it.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(it.orig)}</div>` : '') + `</details>` +
      (has(it) ? `<div class="t3-hint">${C.hint(it)}</div>` +
        `<div class="lv-btns" style="justify-content:center;margin-top:14px"><button class="go" onclick="${N}.flip()">想好了，看 Lucas 的</button></div>` + exits()
        : `<div class="t3-hint">Lucas 還沒給這${C.unit}的問句，可以先自己想；他補上之後重新下載 Excel 就會出現。</div>` +
          `<div class="lv-btns" style="justify-content:center;margin-top:14px"><button onclick="${N}.home()">↩ 回${C.noun}</button></div>`);
    bindSay(app());
  }
  function peek(b) { const f = b.nextElementSibling; f.style.display = ''; b.remove(); bindSay(f); }
  function peekAll() { app().querySelectorAll('.t3-peek').forEach(peek); }
  function flip() {
    if (!cur || cur.stage !== 1) return;
    cur.stage = 2; const it = cur.it;
    const q = app().querySelector('.t3-hint'); if (q) q.remove();
    const b = app().querySelector(`.lv-btns [onclick="${N}.flip()"]`); if (b) b.parentNode.remove();
    const box = document.createElement('div'); box.id = C.app + 'Box';
    box.innerHTML = `<div class="t3-sub">① Lucas 的${C.what}（中文）</div>` + it.sides.map(sideZh).join('') +
      `<div class="t3-sub">${C.rateZhQ}</div><div class="lv-btns t3-rate" style="justify-content:center">` +
      `<button class="go" onclick="${N}.rateZh(2)">都想到了</button><button onclick="${N}.rateZh(1)">想到一部分</button><button onclick="${N}.rateZh(0)">沒想到</button></div>`;
    app().insertBefore(box, app().querySelector('.lv-exits'));
  }
  function rateZh(r) {
    if (!cur || cur.stage !== 2) return;
    cur.stage = 3; cur.rz = r; const it = cur.it;
    document.getElementById(C.app + 'Box').innerHTML = `<div class="t3-sub">② 現在用法文說出來：看中文，先自己說，再按「看法文」對照</div>` +
      (it.intro ? `<div class="t3-say"><div class="t3-sayzh">總論點：${esc(it.introZh || '')}</div><button class="t3-peek" onclick="${N}.peek(this)">看法文</button>` +
        `<div class="t3-sayfr" style="display:none"><p class="frt t3-fr">${frTokHtml(it.intro, it.introTok, false)}${wpSayBtn(it.intro)}</p></div></div>` : '') +
      it.sides.map(sideSay).join('') +
      `<div class="lv-btns" style="justify-content:center"><button onclick="${N}.peekAll()">全部看法文</button></div>` +
      `<div class="t3-sub">法文說得出來嗎？</div><div class="lv-btns t3-rate" id="${C.app}RateFr" style="justify-content:center">` +
      `<button class="go" onclick="${N}.rate(2)">說得出來</button><button onclick="${N}.rate(1)">說出一部分</button><button onclick="${N}.rate(0)">說不出來</button></div>` +
      `<div class="lv-hint">法文點兩下可以查字</div>`;
  }
  function rate(r) {
    if (!cur || cur.stage !== 3) return;
    cur.stage = 4; const it = cur.it, S = get(K_SRS, {}), t = today();
    const s = S[it.id] || { lv: -1, n: 0 };
    if (r === 2) { s.lv = Math.min(GAP.length - 1, s.lv + 1); s.due = t + GAP[s.lv]; }
    else { s.lv = Math.max(-1, s.lv - (r === 0 ? 1 : 0)); s.due = t + (r === 1 ? 2 : 1); }
    s.r = r; s.rz = cur.rz; s.n++; s.last = Date.now(); S[it.id] = s; put(K_SRS, S);
    const D = day(); D.n++; put(K_DAY, D);
    const R = ['bad', 'part', 'ok'];
    logSend([{ k: C.log + ':' + it.id, r: R[cur.rz], qt: C.log + 'zh', ms: Date.now() - cur.t0, ts: Date.now() },
             { k: C.log + ':' + it.id, r: R[r], qt: C.log + 'fr', ms: Date.now() - cur.t0, ts: Date.now() }]);
    peekAll();
    const rb = document.getElementById(C.app + 'RateFr');
    const msg = ['明天再練一次', '後天再回來補', '👍 隔久一點再考你'][r];
    if (rb) rb.outerHTML = `<div class="t3-sub" style="text-align:center">${msg}</div>` +
      `<div class="lv-btns" style="justify-content:center;margin-top:8px"><button class="go" id="${C.app}Next" onclick="${N}.next()">下一${C.unit}</button></div>`;
    bindSay(app());
  }
  function known() {
    if (!cur) return; const K = get(K_KNOWN, {}), k = K[cur.it.id] || { n: 0 };
    k.n++; k.last = today(); K[cur.it.id] = k; put(K_KNOWN, K);
    logSend([{ k: C.log + ':' + cur.it.id, r: 'known', qt: C.log, ts: Date.now() }]); next();
  }
  function skip() {
    if (!cur) return; const D = day(); if (!D.skip.includes(cur.it.id)) D.skip.push(cur.it.id); put(K_DAY, D);
    logSend([{ k: C.log + ':' + cur.it.id, r: 'skip', qt: C.log, ts: Date.now() }]); next();
  }
  function off() { const D = day(); D.off = true; put(K_DAY, D); cur = null; home(); }
  function unOff() { const D = day(); D.off = false; put(K_DAY, D); next(); }
  /* 12-04 改用 mock.html 的共用回報框：選哪裡怪＋自動附上當下第幾關、畫面上的字；送失敗會說（之前送沒送到都說「收到」） */
  function rep(btn) {
    if (!cur || typeof repOpen !== 'function') return; const c = cur;
    repOpen(btn, { title: '這題哪裡怪？', k: C.log + ':' + c.it.id, qt: C.log,
      types: [['中文怪', 'zh'], ['法文錯', 'ex'], ['發音怪', 'say'], ['區塊／標籤分得不對', 'other'], ['其他', 'other']],
      ctx: () => '第 ' + (c.stage || 0) + ' 關｜題目：' + String(c.it.fr || '').slice(0, 200) + '｜畫面：' + repSnap(app(), 380) });
  }
  document.addEventListener('keydown', e => {
    const P = document.getElementById(C.panel);
    if (!cur || !P || !P.classList.contains('active')) return;
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'Enter') { if (cur.stage === 1) flip(); else { const b = document.getElementById(C.app + 'Next'); if (b) b.click(); } }
    else if (cur.stage === 2 && /^[123]$/.test(e.key)) rateZh(3 - +e.key);
    else if (cur.stage === 3 && /^[123]$/.test(e.key)) rate(3 - +e.key);
  });
  window[N] = { open, home: () => { cur = null; home(); }, next, go, flip, rateZh, rate, peek, peekAll, overview, ovHide, ref, refHide, known, skip, off, unOff, rep };
}

/* ══ 💬 口說三 ══ */
makeDrill({
  name: 'LT3P', app: 't3App', panel: 't3Panel', file: 'lucas/t3.js', data: 'LT3', key: 'tcfmock_t3', log: 't3',
  title: '💬 口說第三題：先想中文，再說法文', noun: '觀點題', unit: '題', what: '論點',
  intro: '聽到題目 → 先用中文想正反兩面 → 再用法文說出來。', rateZhQ: '你剛剛想到幾個？',
  listLine: it => esc(it.fr), listSub: it => esc(it.zh),
  ovHint1: '論點的法文模糊了：看中文先自己說，點一下那句才顯示', ovHint2: '只留題目：先自己想正反、用法文說，點一下才顯示中文或法文',
  hint(it) {
    if (it.intro || /單一/.test(it.note)) return 'Lucas：這題適合<b>只講一個觀點、分三點</b>。先想：你會選什麼？三個理由？';
    if (it.note) return 'Lucas：' + esc(it.note) + '。先想：你選哪一邊？三個理由？';
    return '先自己想：<b>正方兩點、反方兩點</b>（中文就好，想不出來也沒關係）';
  },
  main: { btn: '💡 想講什麼', call: 'T3PATH.open()', say: '看法文原題 → 點你想到的論點 → 一句一句翻成法文' },
  keep: [{ btn: '🧰 串聯工具', call: 'LT3P.ref(0)' }],
  refs: [{ btn: '🧰 串聯工具', file: 'lucas/t3x.js', data: 'LT3X',
    hint1: '法文模糊了：看中文先自己說，點一下那句才顯示', hint2: '只留標題：先自己說出句型和例句，點一下才顯示',
    groups: X => [
      /* 12-03 Owen：「依照題庫給我幾套萬用開頭結尾，越少套但越萬用越好」「Lucas 說某些口說題目有些不同」
         → 兩套：是非題（正反兩面）／Lucas 標「單一方向三段論」的題（二選一、為什麼、哪個最…）
         ⛔ 法文只用 Lucas 的句子（從 X.univ 撈，連 tok 一起）＋Owen 自己跟 ChatGPT 談出來的句子 */
      (() => {
        const U = [].concat(...X.univ.map(s => s.rows)), u = re => Object.assign({}, U.find(r => re.test(r.fr || '')) || { fr: '' });
        const own = (fr, zh) => ({ fr, zh, src: 'Owen 自己的句子（中文 Claude 翻）' });
        const lab = (r, l) => Object.assign(r, { lab: l });
        return { title: '🎯 兩套萬用句（背這個）', note: '題庫 224 題裡大約 205 題是「好不好／適合嗎／你怎麼看」→ 用第一套。'
          + 'Lucas 特別標出來的「二選一、問為什麼、哪個最重要」大約 19 題，問的不是「是不是」，<span class="fr">on peut se demander si</span> 和正反兩面都套不上 → 用第二套，選一邊講三點。'
          + '<br>⏱ 沒有準備時間，開頭要背到不用想；4 分半講滿；考官追問就簡短回答，再回到自己的架構。中間內容不用背，講得像自己的話就好。',
          secs: [
            { h: '第一套：是非題、看法題（正反兩面）', rows: [
              lab(u(/^Dans la société actuelle/), '開頭① 背景（二選一）'),
              own("Aujourd’hui, … est de plus en plus courant.", '現在，……越來越普遍。（講趨勢的題目用這句）'),
              lab(own('Cependant, on peut se demander si …', '不過，我們可以問：……是不是……（把題目改成直述句放進去；si + il → s’il）'), '開頭② 點出問題'),
              lab(u(/^Certains affirment/), '開頭③ 兩邊的人＋我的看法'),
              u(/^De mon point de vue/),
              lab(u(/^D[’']un côté/), '中間：正兩點、反兩點'),
              lab(u(/^En conclusion, bien que/), '結尾（二選一）'),
              own("En conclusion, je pense qu’il faut s’adapter selon la situation.", '總之，我認為要看情況調整。（「適合所有人嗎」這類題目最順）')] },
            { h: '第二套：Lucas 標的「選一邊、講三點」', rows: [
              lab({ fr: 'La protection de l’environnement est le problème mondial le plus important aujourd’hui.', zh: '保護環境是今天世界上最重要的問題。', src: 'Lucas 示範：第一句就直接回答' }, '開頭：直接回答'),
              u(/^De mon point de vue/),
              lab(u(/^Tout d[’']abord/), '中間：三點'),
              lab({ fr: 'En conclusion, …', zh: '總之，……', src: 'Lucas 骨架' }, '結尾'),
              u(/^Il faudrait donc/)] }] };
      })(),
      { title: '🔑 萬用開頭結尾', secs: X.univ,
        note: '每一塊都出自 Lucas 的表（議論文樣本＋句型結構參考），「…」的地方填你自己的內容。開頭和結尾背熟，考場上一開口就不會卡；中間的連接詞在下面「句型結構參考」。' },
      { title: '🧱 句型結構參考', secs: X.sx, note: '例句的中文是 Claude 翻的（Lucas 表上只有法文）。' },
      { title: '🗓 表達法', secs: X.ex, note: '時間、地點、天氣這些在口說二、寫作也一直用得到。Lucas 只寫法文的那幾行，中文是 Claude 補的。' }] }],
  /* 骨架卡：Lucas 這堂課講的 T3 結構＋考場重點（逐字稿 2026-12-02）；句型照標準法文 */
  skeleton: () => `<details class="t3-skel"><summary>🧱 第三題怎麼講（Lucas 的骨架）</summary>
  <ol>
    <li><b>開頭</b>：點題＋有人這樣想、有人那樣想＋我的看法<br>
      <span class="fr">Dans la société actuelle, ce phénomène a déclenché de vifs débats.</span>${wpSayBtn('Dans la société actuelle, ce phénomène a déclenché de vifs débats.')}<br>
      <span class="fr">Certains affirment que…, tandis que d’autres pensent au contraire que…</span><br>
      <span class="fr">De mon point de vue, …</span></li>
    <li><b>正方兩點</b>：<span class="fr">D’un côté, …</span>　每點＝論點＋說明＋例子</li>
    <li><b>反方兩點</b>：<span class="fr">Mais de l’autre côté, …</span></li>
    <li><b>結尾</b>：<span class="fr">En conclusion, …</span>（時間到還沒講完沒關係）</li>
  </ol>
  <div class="t3-tip">只選一邊的題目：<span class="fr">Tout d’abord… Ensuite… Enfin…</span> 三點，每點也是論點＋說明＋例子。</div>
  <div class="t3-tip">⏱ 4 分半要<b>講滿</b>；太短就多加例子。考官會中途追問（最多可能 3 題）：<b>一定要聽懂</b>，沒聽清楚就請他重複，回答一兩句就好，再回到自己的架構。</div>
  <div class="t3-tip">要拿 10 分：時間抓好、內容對題、語速快。考場上題目是考官念的，<b>沒有紙、沒有準備時間</b>。</div>
  <div class="t3-tip" style="color:#607080">✏️ Lucas 原表寫 Certains se soutiennent en affirmant que… tandis que d’autres réfutent en disant que…：se soutenir 不是「主張」、réfuter 要接受詞，這裡照標準法文寫。</div>
  </details>`,
});

/* ══ 🛎 口說二：情境問句（口语T2） ══
   區塊名稱是 Claude 分的（Lucas 表上只有一句一句的問句）；題目中文是 Claude 翻的 */
makeDrill({
  name: 'LT2P', app: 't2App', panel: 't2Panel', file: 'lucas/t2s.js', data: 'LT2S', key: 'tcfmock_t2s', log: 't2s',
  title: '🛎 口說第二題：分區塊問問題', noun: '情境題', unit: '個情境', what: '問句（照區塊排）',
  intro: '看題目 → 像考場那 2 分鐘一樣，先用中文想要問哪幾塊 → 再用法文問出來。', rateZhQ: '你想到的區塊和問題，跟 Lucas 的差多少？',
  zhBy: '（Claude 翻）', sideCls: () => 'ask',
  main: { btn: '💡 想問什麼', call: "T2PATH.open('idea')", say: '看法文原題 → 點你想到的範疇和題目 → 一句一句翻成法文' },
  keep: [{ btn: '💬 接話', call: "T2PATH.open('fol')" }, { btn: '📋 Lucas 100 問', call: 'LT2P.ref(0)' }],
  acts: [{ btn: '🧭 脈絡圖', call: "T2PATH.open('map')" }, { btn: '❓ 這句怎麼問？', call: "T2PATH.open('ask')" }, { btn: '🎬 演練', call: "T2PATH.open('drill')" }, { btn: '⏱ 湊滿', call: "T2PATH.open('fill')" }, { btn: '🗂 分類單字', call: "T2PATH.open('lib')" }, { btn: '📚 問句統整', call: 'LT2SUM.open()' }, { btn: '🎯 問句選擇題', call: 'LT2C.open()' }],
  refs: [{ btn: '📋 Lucas 100 問', file: 'lucas/t2q.js', data: 'LT2Q',
    hint1: '問句的法文模糊了：看中文先自己問，點一下那句才顯示', hint2: '只留大類：先想這一類會問什麼，點一下才顯示',
    groups: Q => [{ title: '📋 Lucas 100 問', secs: Q.secs, note: '照 Lucas 表上的大類／小類排。換情境也能用的萬用問句，考場上想不到問什麼就從這裡拿。' }] }],
  who: it => it.who ? `<span class="t3-who">${it.who === 'tu' ? '用 tu' : '用 vous'}</span>` : '',
  listLine: it => esc(it.title), listSub: it => esc(it.zh),
  ovHead: it => esc(it.title),
  ovHint1: '問句的法文模糊了：看中文先自己問，點一下那句才顯示', ovHint2: '只留題目：先自己想區塊、用法文問，點一下才顯示中文或法文',
  hint: it => `先用中文想：<b>3–4 個區塊，每塊 2–4 個問題</b>（總共 10–12 個）。<br>題目括號裡就是考官給的方向。` +
    (it.who ? `<br>Lucas 這題的問句用 <b>${it.who}</b>。` : ''),
  /* Lucas 12-02 課堂講的 T2 考法（逐字稿） */
  skeleton: () => `<details class="t3-skel"><summary>🧱 第二題怎麼問（Lucas 講的）</summary>
  <div class="t3-tip">⏱ <b>2 分鐘準備</b>：有紙筆，寫關鍵字就好 → <b>3 分半提問</b>，考官回答。</div>
  <div class="t3-tip">📦 <b>分區塊問</b>：一塊問完再換下一塊（例如旅遊：景點 → 交通 → 住宿 → 餐廳），不要一題一個主題跳來跳去。每塊問 2–4 句，總共大約 10–12 個問題。</div>
  <div class="t3-tip">💬 這是<b>日常聊天</b>，不需要高級句型，越自然、越流暢分數越高。<span class="fr">Est-ce que…?</span>、直接用語調問、倒裝都可以。</div>
  <div class="t3-tip">🙋 看清楚自己的角色：對朋友用 <span class="fr">tu</span>，對店員、仲介、櫃台用 <span class="fr">vous</span>，整場不要換來換去。</div>
  <div class="t3-tip">🗂 一共 14 個主題，換主題用字就不一樣：每個主題都要練過。照顧小孩、文化產品推薦比較難；課程、旅遊最簡單。</div>
  </details>`,
});

/* ══ 📚 口說二問句統整（12-03）══
   Owen：「以情境為主、文法為輔，畢竟考試是用情境出題做開端」「老師的 excel 裡 T2 每種情境都有推薦句，依照那些內容去做對應就好了，不用自己產生太多」
   「Q3（同一句三種問法）有點多餘，就準備考試的問法就好，不要弄到太複雜」
   → 只用 Lucas 口语T2 的句子（lucas/t2s.js），照他的大類／情境排；每句自動標「用哪種問法」，每大類列最常用的三種
   ⛔ 法文一句都不是 Claude 寫的；標籤是程式照句首判斷（多問句的格子看第一句），判錯可以 🚩 */
(function () {
  const TAGS = [
    ['heure', '幾點、哪天', 'À quelle heure…', 'info', /à quelle heure|quel jour|quelle date|à partir de quand/i],
    ['quel', '哪些、什麼樣的＋名詞', 'Quel(s)／Quelle(s)…', 'info', /(^|[^a-zà-ÿ])(quel|quelle|quels|quelles)\b/i],
    ['lequel', '哪一個', 'Lequel…', 'info', /\b(lequel|laquelle|lesquels|lesquelles)\b/i],
    ['combien', '多少（錢、個、久）', 'Combien…', 'info', /\bcombien\b/i],
    ['comment', '怎麼、如何', 'Comment…', 'info', /\bcomment\b/i],
    ['ou', '哪裡', 'Où…', 'info', /(^|[^a-zà-ÿ])où([^a-zà-ÿ]|$)/i],
    ['quand', '什麼時候', 'Quand…', 'info', /\bquand\b/i],
    ['pourquoi', '為什麼', 'Pourquoi…', 'info', /\bpourquoi\b/i],
    ['qui', '誰', 'Qui…', 'info', /^(à |avec |pour |de |chez )?qui\b/i],
    ['que', '什麼（事情）', 'Que／Qu’est-ce que…', 'info', /qu['’]est-ce qu|^que |\bquoi\b|^qu['’]/i],
    ['ya', '有沒有', 'Y a-t-il／Est-ce qu’il y a／Il y a… ?', 'yn', /y a-t-il|est-ce qu['’]il y a|^il y a|il y aura/i],
    ['puis', '可以…嗎', 'Peut-on／Puis-je…', 'yn', /^(puis-je|peut-on|pourrais-je|pourrait-on|est-ce que je peux|est-ce qu['’]on peut|je peux|on peut)/i],
    ['pouvez', '請您／請你…', 'Pouvez-vous／Peux-tu…', 'yn', /^(pouvez-vous|pourriez-vous|peux-tu|pourrais-tu|est-ce que vous pouvez|est-ce que tu peux|est-ce que vous pourriez|est-ce que tu pourrais)/i],
    ['avez', '您有／您提供…嗎', 'Avez-vous／Proposez-vous…', 'yn', /^(avez-vous|as-tu|proposez-vous|offrez-vous|acceptez-vous|est-ce que vous avez|est-ce que tu as|est-ce que vous proposez|est-ce que vous offrez)\s+(?![a-zà-ÿ]+(é|i|u|is|it)\b)/i],
    ['yn', '是不是、會不會', 'Est-ce que… ／直接用語調', 'yn', /./]];
  const BY = {}; TAGS.forEach(t => { BY[t[0]] = t; });
  /* 12-03 Owen：「標題也改成法文」→ 每個標題都是從 Lucas 那題的法文題目裡摘出來的詞組（不是另外造句），中文標題縮小放旁邊 */
  const FRT = window.LT2_FRT || {};   // 12-10：Lucas 題目摘出的法文標題放在不上傳的 assets/tcf/exam/private_text.js
  const frT = it => FRT[it.id] || it.title;
  const tagOf = fr => TAGS.find(t => t[4].test(String(fr).split('?')[0].trim()))[0];
  const app = () => document.getElementById('t2App');
  const chip = (k, n) => `<span class="qs-chip ${BY[k][3]}"><b>${esc(BY[k][1])}</b>　<span class="fr">${esc(BY[k][2])}</span>${n ? ` <i>${n}</i>` : ''}</span>`;
  function open() {
    const S = (window.LT2S && LT2S.items) || [];
    if (!S.length) { app().innerHTML = '<div class="msg">情境資料還沒載入，先回口說二再按一次。</div>'; return; }
    const all = {}, cats = [];
    S.forEach(it => { if (!cats.includes(it.cat)) cats.push(it.cat); it.sides.forEach(d => d.pts.forEach(p => { const k = tagOf(p.fr); all[k] = (all[k] || 0) + 1; })); });
    const order = ks => ks.sort((a, b) => TAGS.findIndex(t => t[0] === a) - TAGS.findIndex(t => t[0] === b));
    const legend = g => order(Object.keys(all).filter(k => BY[k][3] === g)).sort((a, b) => all[b] - all[a]).map(k => chip(k, all[k])).join('');
    let h = `<div class="lv-prompt">📚 口說二問句統整</div>` +
      `<div class="lv-btns" style="justify-content:center"><button onclick="LT2P.home()">↩ 回口說二</button><button onclick="LT2C.open()">🎯 去練選擇題</button></div>` +
      `<div class="lv-hint" style="text-align:center">照 Lucas 的情境排；每句標出用哪種問法（句子全部是 Lucas 表上的）。點情境打開，例句點兩下可以查字。</div>` +
      `<div class="qs-legend"><div class="qs-lh">要問「資訊」→ 用疑問詞</div>${legend('info')}` +
      `<div class="qs-lh">要問「有沒有／可不可以／是不是」→ 句首套開頭</div>${legend('yn')}</div>`;
    cats.forEach(cat => {
      const its = S.filter(it => it.cat === cat), cnt = {};
      its.forEach(it => it.sides.forEach(d => d.pts.forEach(p => { const k = tagOf(p.fr); cnt[k] = (cnt[k] || 0) + 1; })));
      const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 3);
      h += `<details class="qs-cat"><summary><span class="t3-cat">${esc(cat)}</span> <span class="fr">${its.map(it => esc(frT(it))).join(' · ')}</span>` +
        `<div class="qs-top">最常用：${top.map(k => chip(k)).join('')}</div></summary>`;
      its.forEach(it => {
        const g = {};
        it.sides.forEach(d => d.pts.forEach(p => { const k = tagOf(p.fr); (g[k] = g[k] || []).push(p); }));
        h += `<div class="qs-sit"><div class="qs-st"><span class="fr">${esc(frT(it))}</span> <small class="qs-stz">${esc(it.title)}</small>${it.who ? `<span class="t3-who">${it.who === 'tu' ? '用 tu' : '用 vous'}</span>` : ''}</div>` +
          `<p class="frt t3-fr qs-task">${frTokHtml(it.fr, it.tok, false)}${wpSayBtn(it.fr)}</p><div class="lv-exzh">${esc(it.zh)}</div>` +   /* 12-03 Owen：題目要用法文 */
          order(Object.keys(g)).map(k => `<div class="qs-g">${chip(k)}` +
            g[k].map(p => `<p class="frt t3-fr">${frTokHtml(p.fr, p.tok, false)}${wpSayBtn(p.fr)}</p><div class="lv-exzh">${esc(p.zh)}</div>`).join('') + `</div>`).join('') +
          `</div>`;
      });
      h += `</details>`;
    });
    app().innerHTML = h;
    bindSay(app());
    window.scrollTo(0, 0);
  }
  window.LT2SUM = { open, _tag: tagOf };
})();

/* ══ 🎯 口說二選擇題：「你想問＿＿，要選哪一句？」（12-02 Owen：「口說二的選擇題也做進來」）══
   題庫＝小鎮同一份（口語寶典＋Lucas 100 問，218 句，exam_isle/t2_ask.js → build 加斷詞 → lucas/t2ask.js）
   ⭐ 精準：錯的三句同一類、意思不同（same 同組的不互當錯誤選項），越像越優先 —— 邏輯照 ask_game.js
   選完四句都攤開＋各自中文：差在哪裡就是這題要學的
   間隔：錯隔天、對 3→7→21 天；三層出口：會了（3 天×次數內不出）／⏭ 這題跳過（今天不再出、不計分）／今天先不要
   ⛔ 進度只存 tcfmock_t2ask*（不碰小鎮的 clb7_ask_*） */
(function () {
  const K = 'tcfmock_t2ask', K_KNOWN = K + '_known', K_DAY = K + '_day', GAP = [1, 3, 7, 21];
  let D = null, LOAD = 0, cur = null;
  const app = () => document.getElementById('t2App');
  const day = () => { let d = get(K_DAY, null); if (!d || d.d !== today()) { d = { d: today(), n: 0, off: false, skip: [] }; put(K_DAY, d); } return d; };
  const words = s => String(s).toLowerCase().replace(/[’']/g, ' ').replace(/[?!.,;:()«»]/g, ' ').split(/\s+/).filter(w => w.length > 2);
  const sim = (a, b) => { const A = words(a), B = words(b); return A.filter(w => B.includes(w)).length / Math.max(1, Math.min(A.length, B.length)); };
  const slotOf = id => (D.slots || []).find(s => s.id === id) || { em: '❓', name: '' };
  const pool = it => D.items.filter(x => x.id !== it.id && x.slot === it.slot && !(it.same != null && x.same === it.same) && x.zh !== it.zh);
  function distract(it) {
    const out = [], used = {};
    pool(it).map(x => ({ x, s: sim(it.fr, x.fr) + Math.random() * .35 })).sort((a, b) => b.s - a.s).forEach(o => {
      if (out.length >= 3) return;
      if (o.x.same != null) { if (used[o.x.same]) return; used[o.x.same] = 1; }
      out.push(o.x);
    });
    return out;
  }
  function pick() {
    const S = get(K, {}), KN = get(K_KNOWN, {}), d = day(), t = today();
    const ok = D.items.filter(it => !d.skip.includes(it.id) && !(cur && cur.it.id === it.id) &&
      !(KN[it.id] && t - KN[it.id].last < 3 * KN[it.id].n) && pool(it).length >= 3);
    const due = ok.filter(it => S[it.id] && S[it.id].due <= t);
    if (due.length) return due[Math.floor(Math.random() * due.length)];
    const fresh = ok.filter(it => !S[it.id]);
    if (!fresh.length) return null;
    const slots = [...new Set(fresh.map(it => it.slot))], sl = slots[Math.floor(Math.random() * slots.length)];   /* 先平均挑類別：各類題數差很多 */
    const c = fresh.filter(it => it.slot === sl);
    return c[Math.floor(Math.random() * c.length)];
  }
  function open() {
    if (LOAD === 2) return next();
    if (LOAD === 1) return;
    LOAD = 1; app().innerHTML = '載入中…';
    loadScript('lucas/t2ask.js', () => { D = window.LT2A; LOAD = 2; next(); },
      () => { LOAD = 0; app().innerHTML = '<div class="msg">問句題庫讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>'; });
  }
  const head = () => { const d = day(); return `<div class="lv-head"><span><button class="t3-back" onclick="LT2P.home()">↩ 口說二</button></span><span>${d.n ? `今天答了 ${d.n} 題` : ''}</span></div>`; };
  function next() {
    const d = day();
    if (d.off) { app().innerHTML = head() + `<div class="lv-done">今天先不做選擇題了。<br><button class="lv-main" onclick="LT2C.unOff()">還是要做</button></div>`; return; }
    const it = pick();
    if (!it) { cur = null; app().innerHTML = head() + `<div class="lv-done">今天該做的問句題都做完了 👍</div>`; return; }
    const sl = slotOf(it.slot), opts = [it].concat(distract(it)).sort(() => Math.random() - .5);
    const who = (it.slot === 'fete' || it.tu) ? '對朋友（tu）' : '用 vous（對櫃台、店員、同事）';
    cur = { it, opts, t0: Date.now(), done: false };
    app().innerHTML = head() +
      `<div class="lv-tag">${sl.em} ${esc(sl.name)}</div>` +
      `<div class="lv-prompt" style="font-size:1.15rem">你想問：「${esc(it.zh)}」</div>` +
      `<div class="lv-hint" style="text-align:center">${who}，要選哪一句？</div>` +
      `<div class="t2c-opts">${opts.map((o, k) => `<button class="t2c-opt" data-k="${k}" onclick="LT2C.choose(${k})">${esc(o.fr)}</button>`).join('')}</div>` +
      `<div id="t2cFb"></div>` +
      `<div class="lv-exits"><button onclick="LT2C.known()">✓ 會了</button><button onclick="LT2C.skip()">⏭ 這題跳過</button>` +
      `<button onclick="LT2C.off()">今天先不要</button><button onclick="LT2C.rep(this)">🚩 回報</button></div>`;
  }
  function choose(k) {
    if (!cur || cur.done) return;
    cur.done = true;
    const it = cur.it, o = cur.opts[k], ok = o.id === it.id, S = get(K, {}), t = today();
    const r = S[it.id] || { s: 0 };
    r.s = ok ? Math.min(r.s + 1, GAP.length - 1) : 0;      /* 對：3→7→21 天；錯：明天 */
    r.due = t + GAP[r.s]; r.last = Date.now(); r.n = (r.n || 0) + 1; if (!ok) r.miss = (r.miss || 0) + 1;
    S[it.id] = r; put(K, S);
    const d = day(); d.n++; put(K_DAY, d);
    logSend([{ k: 't2ask:' + it.id, r: ok ? 'ok' : 'bad', qt: 't2ask', ms: Date.now() - cur.t0, ts: Date.now() }]);
    /* 12-04 Owen：答完不要自動念，改成自己按（每句旁邊都有 🔊）——跟其他頁一致 */
    /* 四句都攤開：對的那句＋其他三句各自在問什麼 */
    app().querySelectorAll('.t2c-opt').forEach(b => {
      const y = cur.opts[+b.dataset.k], right = y.id === it.id, mine = y === o;
      b.disabled = true; b.classList.add(right ? 'right' : mine ? 'wrong' : 'other');
      b.outerHTML = `<div class="t2c-opt ${right ? 'right' : mine ? 'wrong' : 'other'}">${right ? '✓ ' : mine ? '✗ ' : ''}` +
        `<p class="frt t2c-fr">${frTokHtml(y.fr, y.tok, false)}${wpSayBtn(y.fr)}</p><div class="lv-exzh">${esc(y.zh)}</div></div>`;   /* 查字要 <p> 包住 */
    });
    document.getElementById('t2cFb').innerHTML = `<div class="lv-done" style="font-size:.88rem">${ok ? '✓ 對了' : '要問的是打 ✓ 的那句，明天會再出一次'}` +
      `<br><span style="font-size:.76rem;color:#607080">考試時這只是第一步：考官回答後，要接著他的回答再問或回應。法文點兩下可以查字。</span></div>` +
      `<div class="lv-btns" style="justify-content:center"><button class="go" id="t2cNext" onclick="LT2C.next()">下一題</button></div>`;
    bindSay(app());
  }
  function known() {
    if (!cur) return; const KN = get(K_KNOWN, {}), k = KN[cur.it.id] || { n: 0 };
    k.n++; k.last = today(); KN[cur.it.id] = k; put(K_KNOWN, KN);
    logSend([{ k: 't2ask:' + cur.it.id, r: 'known', qt: 't2ask', ts: Date.now() }]); next();
  }
  function skip() {
    if (!cur) return; const d = day(); if (!d.skip.includes(cur.it.id)) d.skip.push(cur.it.id); put(K_DAY, d);
    if (!cur.done) logSend([{ k: 't2ask:' + cur.it.id, r: 'skip', qt: 't2ask', ts: Date.now() }]);
    next();
  }
  function off() { const d = day(); d.off = true; put(K_DAY, d); cur = null; next(); }
  function unOff() { const d = day(); d.off = false; put(K_DAY, d); next(); }
  function rep(btn) {
    if (!cur || typeof repOpen !== 'function') return; const c = cur;
    repOpen(btn, { title: '這題哪裡怪？', k: 't2ask:' + c.it.id, qt: 't2ask',
      types: [['兩個選項其實意思一樣', 'judge'], ['判我錯（冤枉）', 'judge'], ['中文怪', 'zh'], ['法文錯', 'ex'], ['其他', 'other']],
      ctx: () => '題目：' + String(c.it.fr || '').slice(0, 200) + '｜' + (c.done ? '已作答' : '還沒選') + '｜畫面：' + repSnap(app(), 400) });
  }
  document.addEventListener('keydown', e => {
    const P = document.getElementById('t2Panel');
    if (!cur || !P || !P.classList.contains('active') || !app().querySelector('.t2c-opt') && !document.getElementById('t2cNext')) return;
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (!cur.done && /^[1-4]$/.test(e.key)) choose(+e.key - 1);
    else if (cur.done && e.key === 'Enter') { const b = document.getElementById('t2cNext'); if (b) b.click(); }
  });
  window.LT2C = { open, next, choose, known, skip, off, unOff, rep };
})();
})();
