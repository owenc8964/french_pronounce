/* ═══════════════════════════════════════════════════════════════
   mock.html 的 Lucas 分頁（2026-12-02，規格 PRD_mock_lucas.md）
   Owen：「我應該會很懶得點開那個 google sheet，所以想把全部東西整合進我的 mock 分頁」
   ⛔ 這個檔是公開的，只有介面邏輯；Lucas 的內容在 assets/tcf/exam/lucas/*.js（tools/lucas_mock_build.py 產生，不進 git）
   ⛔ 只寫 tcfmock_* 的 localStorage key（mock.html 不載入雲端同步）
   用到 mock.html 的全域函式：esc、frTokHtml、wpSay、wpSayBtn、DATA_DIR

   💬 口說三（觀點題）——Owen：「觀點也可以做，但是先給我中文，就是一個題目看到，先想到中文的正反」
   12-02 第二版（Owen：「應該要有一個總覽我可以看著背；中文只是第一階段，先想出中文，但法文還是要說得出來；
   題目不要是中文，全法文，但可以點開中文翻譯」）
   ① 法文題目（🔊 可聽、中文翻譯收合）→ 自己想正反兩面（中文就好）
   ② 翻開 Lucas 的中文正反 → 自評想到幾個
   ③ 看著中文，用法文說出每一點（一點一點翻開對照）→ 自評說不說得出來
   間隔看 ③ 法文那一關：說不出來 1 天、一部分 2 天、說得出來 3→7→21→45 天
   📖 總覽：20 題全部攤開（法文＋中文），可以遮住法文自己考
   三層出口：會了（不刪，久一點才出）／⏭ 這題跳過（不計分）／今天先不要
   ═══════════════════════════════════════════════════════════════ */
(function () {
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
function loadScript(path, ok, bad) {
  const sc = document.createElement('script'); sc.src = DATA_DIR + path + '?v=' + Date.now();
  sc.onload = ok; sc.onerror = bad; document.head.appendChild(sc);
}
function logSend(rows) {   /* 作答紀錄跟高頻單字同一個檔（k 開頭 t3:），連不上就算了：自評題不補送 */
  try { fetch('api/lv-log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rows }) }).catch(() => {}); } catch (e) {}
}
function bindSay(root) { root.querySelectorAll('button.say').forEach(b => b.onclick = ev => wpSay(b.dataset.say, ev)); }

/* ══ 💬 口說三 ══ */
const K_SRS = 'tcfmock_t3', K_KNOWN = 'tcfmock_t3_known', K_DAY = 'tcfmock_t3_day';
const GAP = [3, 7, 21, 45];
let T = null, LOAD = 0, cur = null;
const app = () => document.getElementById('t3App');
function day() { let D = get(K_DAY, null); if (!D || D.d !== today()) { D = { d: today(), off: false, n: 0, skip: [] }; put(K_DAY, D); } return D; }

function open() {
  if (LOAD === 2) return home();
  if (LOAD === 1) return;
  LOAD = 1; app().innerHTML = '載入中…';
  loadScript('lucas/t3.js', () => { T = (window.LT3 && LT3.items) || []; LOAD = 2; home(); },
    () => { LOAD = 0; app().innerHTML = '<div class="msg">觀點題資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>'; });
}

/* 骨架卡：Lucas 這堂課講的 T3 結構＋考場重點（逐字稿 2026-12-02）；句型照標準法文 */
function skeleton() {
  return `<details class="t3-skel"><summary>🧱 第三題怎麼講（Lucas 的骨架）</summary>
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
  </details>`;
}

function home() {
  const D = day(), S = get(K_SRS, {}), t = today();
  const due = T.filter(it => S[it.id] && S[it.id].due <= t).length, fresh = T.filter(it => !S[it.id]).length;
  app().innerHTML = `<div class="lv-prompt">💬 口說第三題：先想中文，再說法文</div>` + skeleton() +
    `<div class="lv-done">${D.off ? '今天先不練觀點題了。' : (D.n ? `今天練過 <b>${D.n}</b> 題。` : '聽到題目 → 先用中文想正反兩面 → 再用法文說出來。')}` +
    `${!D.off && (due || fresh) ? `<br><span style="font-size:.8rem;color:#607080">${due ? '有題目該回來了' : '還有沒練過的題目'}</span>` : ''}</div>` +
    `<div class="lv-btns" style="justify-content:center">` +
    (D.off ? `<button class="go" onclick="LT3P.unOff()">還是要練</button>` : `<button class="go" onclick="LT3P.next()">${D.n ? '再練一題' : '開始練一題'}</button>`) +
    `<button onclick="LT3P.overview()">📖 總覽（看著背）</button></div>` +
    `<details class="t3-all"><summary>全部 ${T.length} 題（點一題直接練）</summary>` +
    T.map(it => { const s = S[it.id]; const m = !s ? '' : s.r === 2 ? '　✓' : s.r === 1 ? '　◐' : '　·';
      return `<button onclick="LT3P.go('${it.id}')"><span class="t3-cat">${esc(it.cat)}</span> ${esc(it.fr)}<span style="color:#445060">${m}</span><div class="t3-zhs">${esc(it.zh)}</div></button>`; }).join('') +
    `</details>`;
  bindSay(app());
}

/* 📖 總覽：全部攤開看著背；三種看法（12-02 Owen：「應該不只遮住法文，要有連中文都要遮住的」）
   全部顯示 → 🙈 遮法文（看中文自己說法文）→ 🙈🙈 中法都遮（只看題目，自己想正反再說法文）；被遮的那一句點一下才顯示 */
let OV_HIDE = 0;
const OV_MODES = ['👀 全部顯示', '🙈 遮住法文', '🙈 中文法文都遮'];
function overview() {
  cur = null;
  app().innerHTML = `<div class="lv-prompt">📖 觀點題總覽</div>` +
    `<div class="lv-btns" style="justify-content:center"><button onclick="LT3P.home()">↩ 回觀點題</button>` +
    OV_MODES.map((m, i) => `<button class="${i === OV_HIDE ? 'go' : ''}" onclick="LT3P.ovHide(${i})">${m}</button>`).join('') + `</div>` +
    `<div class="lv-hint" style="text-align:center">${['', '論點的法文模糊了：看中文先自己說，點一下那句才顯示', '只留題目：先自己想正反、用法文說，點一下才顯示中文或法文'][OV_HIDE]}</div>` +
    `<div class="t3-ov${OV_HIDE ? ' hide' : ''}${OV_HIDE === 2 ? ' hidezh' : ''}" id="t3Ov">` +
    T.map((it, n) => `<div class="t3-ovq"><div class="t3-ovh"><span class="t3-cat">${esc(it.cat)}</span> ${n + 1}.</div>` +
      `<p class="frt t3-fr t3-qfr">${frTokHtml(it.fr, it.tok, false)}${wpSayBtn(it.fr)}</p><div class="lv-exzh t3-qzh">${esc(it.zh)}</div>` +
      (it.intro ? `<p class="frt t3-fr">${frTokHtml(it.intro, it.introTok, false)}${wpSayBtn(it.intro)}</p><div class="lv-exzh">${esc(it.introZh || '')}</div>` : '') +
      it.sides.map(sideFr).join('') + `</div>`).join('') + `</div>`;
  bindSay(app());
  /* 被遮的句子：第一下只是打開（不觸發查字／發音） */
  app().querySelectorAll('#t3Ov p.t3-fr, #t3Ov .lv-exzh, #t3Ov .t3-lab').forEach(el => el.addEventListener('click', e => {
    if (getComputedStyle(el).filter !== 'none') { e.stopPropagation(); e.preventDefault(); el.classList.add('show'); }
  }, true));
  window.scrollTo(0, 0);
}
function ovHide(i) { OV_HIDE = i; overview(); }

function pick() {
  const S = get(K_SRS, {}), K = get(K_KNOWN, {}), D = day(), t = today();
  const ok = T.filter(it => !D.skip.includes(it.id) && !(cur && cur.it.id === it.id) &&
    !(K[it.id] && t - K[it.id].last < 14 * K[it.id].n));
  const due = ok.filter(it => S[it.id] && S[it.id].due <= t).sort((a, b) => S[a.id].r - S[b.id].r || S[a.id].due - S[b.id].due);
  if (due.length) return due[0];
  const fresh = ok.filter(it => !S[it.id]);
  if (fresh.length) return fresh[0];   /* 照 Lucas 的順序（他說先背前面） */
  return null;
}

function next() {
  const it = pick();
  if (!it) { app().innerHTML = `<div class="lv-done">今天該想的題目都想過了 👍<br><span style="font-size:.8rem;color:#607080">想多練可以從「全部題目」挑一題。</span></div><div class="lv-btns" style="justify-content:center"><button onclick="LT3P.home()">回到觀點題首頁</button></div>`; return; }
  show(it);
}
function go(id) { const it = T.find(x => x.id === id); if (it) show(it); }

function hint(it) {
  if (it.intro || /單一/.test(it.note)) return 'Lucas：這題適合<b>只講一個觀點、分三點</b>。先想：你會選什麼？三個理由？';
  if (it.note) return 'Lucas：' + esc(it.note) + '。先想：你選哪一邊？三個理由？';
  return '先自己想：<b>正方兩點、反方兩點</b>（中文就好，想不出來也沒關係）';
}
function exits() {
  return `<div class="lv-exits"><button onclick="LT3P.known()">✓ 會了</button><button onclick="LT3P.skip()">⏭ 這題跳過</button>` +
    `<button onclick="LT3P.off()">今天先不要</button><button onclick="LT3P.rep()">🚩 回報</button><button onclick="LT3P.home()">↩ 首頁</button></div>`;
}
function show(it) {
  cur = { it, t0: Date.now(), stage: 1 };
  app().innerHTML = `<div class="t3-head"><span class="t3-cat">${esc(it.cat)}</span></div>` +
    `<p class="frt t3-q">${frTokHtml(it.fr, it.tok, false)}</p>` +
    `<div class="lv-btns" style="justify-content:center">${wpSayBtn(it.fr).replace('>🔊<', '>🔊 聽考官念<')}</div>` +
    `<details class="t3-frq"><summary>🀄 中文翻譯</summary><div class="t3-zhq">${esc(it.zh)}</div>` +
    (it.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(it.orig)}</div>` : '') + `</details>` +
    `<div class="t3-hint">${hint(it)}</div>` +
    `<div class="lv-btns" style="justify-content:center;margin-top:14px"><button class="go" onclick="LT3P.flip()">想好了，看 Lucas 的</button></div>` + exits();
  bindSay(app());
}

function sideZh(s) {
  return `<div class="t3-side ${s.lab === '反方' ? 'con' : 'pro'}"><div class="t3-lab">${esc(s.lab)}${s.claim ? '：' + esc(s.claim) : ''}</div>` +
    `<ol>${s.pts.map(p => `<li>${esc(p.zh)}</li>`).join('')}</ol></div>`;
}
function sideFr(s) {
  return `<div class="t3-side ${s.lab === '反方' ? 'con' : 'pro'}"><div class="t3-lab">${esc(s.lab)}${s.claim ? '：' + esc(s.claim) : ''}</div>` +
    s.pts.map((p, i) => `<p class="frt t3-fr">${i + 1}. ${frTokHtml(p.fr, p.tok, false)}${wpSayBtn(p.fr)}</p><div class="lv-exzh">${esc(p.zh)}</div>` +
      (p.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(p.orig)}</div>` : '')).join('') + `</div>`;
}
/* ③ 說法文：每點先只給中文，自己用法文說，再按「看法文」對照 */
function sideSay(s, si) {
  return `<div class="t3-side ${s.lab === '反方' ? 'con' : 'pro'}"><div class="t3-lab">${esc(s.lab)}</div>` +
    s.pts.map((p, i) => `<div class="t3-say"><div class="t3-sayzh">${i + 1}. ${esc(p.zh)}</div>` +
      `<button class="t3-peek" onclick="LT3P.peek(this)">看法文</button>` +
      `<div class="t3-sayfr" style="display:none"><p class="frt t3-fr">${frTokHtml(p.fr, p.tok, false)}${wpSayBtn(p.fr)}</p>` +
      (p.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(p.orig)}</div>` : '') + `</div></div>`).join('') + `</div>`;
}
function peek(b) { const f = b.nextElementSibling; f.style.display = ''; b.remove(); bindSay(f); }
function peekAll() { app().querySelectorAll('.t3-peek').forEach(peek); }
function flip() {
  if (!cur || cur.stage !== 1) return;
  cur.stage = 2; const it = cur.it;
  const q = app().querySelector('.t3-hint'); if (q) q.remove();
  const b = app().querySelector('.lv-btns [onclick="LT3P.flip()"]'); if (b) b.parentNode.remove();
  const box = document.createElement('div'); box.id = 't3Box';
  box.innerHTML = `<div class="t3-sub">① Lucas 的論點（中文）</div>` + it.sides.map(sideZh).join('') +
    `<div class="t3-sub">你剛剛想到幾個？</div><div class="lv-btns t3-rate" style="justify-content:center">` +
    `<button class="go" onclick="LT3P.rateZh(2)">都想到了</button><button onclick="LT3P.rateZh(1)">想到一部分</button><button onclick="LT3P.rateZh(0)">沒想到</button></div>`;
  app().insertBefore(box, app().querySelector('.lv-exits'));
}
function rateZh(r) {
  if (!cur || cur.stage !== 2) return;
  cur.stage = 3; cur.rz = r; const it = cur.it;
  document.getElementById('t3Box').innerHTML = `<div class="t3-sub">② 現在用法文說出來：看中文，先自己說，再按「看法文」對照</div>` +
    (it.intro ? `<div class="t3-say"><div class="t3-sayzh">總論點：${esc(it.introZh || '')}</div><button class="t3-peek" onclick="LT3P.peek(this)">看法文</button>` +
      `<div class="t3-sayfr" style="display:none"><p class="frt t3-fr">${frTokHtml(it.intro, it.introTok, false)}${wpSayBtn(it.intro)}</p></div></div>` : '') +
    it.sides.map(sideSay).join('') +
    `<div class="lv-btns" style="justify-content:center"><button onclick="LT3P.peekAll()">全部看法文</button></div>` +
    `<div class="t3-sub">法文說得出來嗎？</div><div class="lv-btns t3-rate" id="t3RateFr" style="justify-content:center">` +
    `<button class="go" onclick="LT3P.rate(2)">說得出來</button><button onclick="LT3P.rate(1)">說出一部分</button><button onclick="LT3P.rate(0)">說不出來</button></div>` +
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
  logSend([{ k: 't3:' + it.id, r: R[cur.rz], qt: 't3zh', ms: Date.now() - cur.t0, ts: Date.now() },
           { k: 't3:' + it.id, r: R[r], qt: 't3fr', ms: Date.now() - cur.t0, ts: Date.now() }]);
  peekAll();
  const rb = document.getElementById('t3RateFr');
  const msg = ['明天再練一次', '後天再回來補', '👍 隔久一點再考你'][r];
  if (rb) rb.outerHTML = `<div class="t3-sub" style="text-align:center">${msg}</div>` +
    `<div class="lv-btns" style="justify-content:center;margin-top:8px"><button class="go" id="t3Next" onclick="LT3P.next()">下一題</button></div>`;
  bindSay(app());
}
function known() {
  if (!cur) return; const K = get(K_KNOWN, {}), k = K[cur.it.id] || { n: 0 };
  k.n++; k.last = today(); K[cur.it.id] = k; put(K_KNOWN, K);
  logSend([{ k: 't3:' + cur.it.id, r: 'known', qt: 't3', ts: Date.now() }]); next();
}
function skip() {
  if (!cur) return; const D = day(); if (!D.skip.includes(cur.it.id)) D.skip.push(cur.it.id); put(K_DAY, D);
  logSend([{ k: 't3:' + cur.it.id, r: 'skip', qt: 't3', ts: Date.now() }]); next();
}
function off() { const D = day(); D.off = true; put(K_DAY, D); cur = null; home(); }
function unOff() { const D = day(); D.off = false; put(K_DAY, D); next(); }
function rep() {
  if (!cur) return;
  const note = window.prompt('這題哪裡怪？（中文怪、法文錯、題目分類…）');
  if (!note) return;
  try { fetch('api/lv-report', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ k: 't3:' + cur.it.id, type: 'other', note: note.slice(0, 1000), qt: 't3' }) }).catch(() => {}); } catch (e) {}
  alert('收到，下次整理時會看。');
}
document.addEventListener('keydown', e => {
  if (!cur || !document.getElementById('t3Panel') || !document.getElementById('t3Panel').classList.contains('active')) return;
  if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === 'Enter') { if (cur.stage === 1) flip(); else { const b = document.getElementById('t3Next'); if (b) b.click(); } }
  else if (cur.stage === 2 && /^[123]$/.test(e.key)) rateZh(3 - +e.key);
  else if (cur.stage === 3 && /^[123]$/.test(e.key)) rate(3 - +e.key);
});

window.LT3P = { open, home: () => { cur = null; home(); }, next, go, flip, rateZh, rate, peek, peekAll, overview, ovHide, known, skip, off, unOff, rep };
})();
