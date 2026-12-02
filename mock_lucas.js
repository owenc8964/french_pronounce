/* ═══════════════════════════════════════════════════════════════
   mock.html 的 Lucas 分頁（2026-12-02，規格 PRD_mock_lucas.md）
   Owen：「我應該會很懶得點開那個 google sheet，所以想把全部東西整合進我的 mock 分頁」
   ⛔ 這個檔是公開的，只有介面邏輯；Lucas 的內容在 assets/tcf/exam/lucas/*.js（tools/lucas_mock_build.py 產生，不進 git）
   ⛔ 只寫 tcfmock_* 的 localStorage key（mock.html 不載入雲端同步）
   用到 mock.html 的全域函式：esc、frTokHtml、wpSay、wpSayBtn、DATA_DIR

   💬 口說三（觀點題）——Owen：「觀點也可以做，但是先給我中文，就是一個題目看到，先想到中文的正反」
   ① 只給中文題目（🔊 可聽法文：考試時題目是考官念的，沒有紙）→ 自己想正反兩面
   ② 翻開 Lucas 的中文正反 → 自評：都想到／想到一部分／沒想到
   ③ 再看法文（點兩下查字、🔊）
   沒想到的比較快再出：沒想到 1 天、一部分 2 天、都想到 3→7→21→45 天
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
  app().innerHTML = `<div class="lv-prompt">💬 口說第三題：先用中文想正反</div>` + skeleton() +
    `<div class="lv-done">${D.off ? '今天先不練觀點題了。' : (D.n ? `今天想過 <b>${D.n}</b> 題。` : '看到題目，先自己想正方兩點、反方兩點，中文就好。')}` +
    `${!D.off && (due || fresh) ? `<br><span style="font-size:.8rem;color:#607080">${due ? '有題目該回來了' : '還有沒看過的題目'}</span>` : ''}</div>` +
    `<div class="lv-btns" style="justify-content:center">` +
    (D.off ? `<button class="go" onclick="LT3P.unOff()">還是要練</button>` : `<button class="go" onclick="LT3P.next()">${D.n ? '再想一題' : '開始想一題'}</button>`) + `</div>` +
    `<details class="t3-all"><summary>全部 ${T.length} 題（點一題直接練）</summary>` +
    T.map(it => { const s = S[it.id]; const m = !s ? '' : s.r === 2 ? '　✓' : s.r === 1 ? '　◐' : '　·';
      return `<button onclick="LT3P.go('${it.id}')"><span class="t3-cat">${esc(it.cat)}</span> ${esc(it.zh)}<span style="color:#445060">${m}</span></button>`; }).join('') +
    `</details>`;
  bindSay(app());
}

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
    `<div class="t3-q">${esc(it.zh)}</div>` +
    `<div class="lv-btns" style="justify-content:center">${wpSayBtn(it.fr).replace('>🔊<', '>🔊 聽考官念法文題目<')}</div>` +
    `<details class="t3-frq"><summary>👀 看法文題目</summary><p class="frt t3-fr">${frTokHtml(it.fr, it.tok, false)}</p>` +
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
  return `<div class="t3-side ${s.lab === '反方' ? 'con' : 'pro'}"><div class="t3-lab">${esc(s.lab)}</div>` +
    s.pts.map((p, i) => `<p class="frt t3-fr">${i + 1}. ${frTokHtml(p.fr, p.tok, false)}${wpSayBtn(p.fr)}</p><div class="lv-exzh">${esc(p.zh)}</div>` +
      (p.orig ? `<div class="t3-orig">✏️ Lucas 原文：${esc(p.orig)}</div>` : '')).join('') + `</div>`;
}
function flip() {
  if (!cur || cur.stage !== 1) return;
  cur.stage = 2; const it = cur.it;
  const q = app().querySelector('.t3-hint'); if (q) q.remove();
  const b = app().querySelector('.lv-btns [onclick="LT3P.flip()"]'); if (b) b.parentNode.remove();
  const box = document.createElement('div');
  box.innerHTML = `<div class="t3-sub">Lucas 的論點（中文）</div>` + it.sides.map(sideZh).join('') +
    `<div class="t3-sub">你剛剛想到幾個？</div><div class="lv-btns t3-rate" style="justify-content:center">` +
    `<button class="go" onclick="LT3P.rate(2)">都想到了</button><button onclick="LT3P.rate(1)">想到一部分</button><button onclick="LT3P.rate(0)">沒想到</button></div>` +
    `<div id="t3Fr"></div>`;
  app().insertBefore(box, app().querySelector('.lv-exits'));
}
function rate(r) {
  if (!cur || cur.stage !== 2) return;
  cur.stage = 3; const it = cur.it, S = get(K_SRS, {}), t = today();
  const s = S[it.id] || { lv: -1, n: 0 };
  if (r === 2) { s.lv = Math.min(GAP.length - 1, s.lv + 1); s.due = t + GAP[s.lv]; }
  else { s.lv = Math.max(-1, s.lv - (r === 0 ? 1 : 0)); s.due = t + (r === 1 ? 2 : 1); }
  s.r = r; s.n++; s.last = Date.now(); S[it.id] = s; put(K_SRS, S);
  const D = day(); D.n++; put(K_DAY, D);
  logSend([{ k: 't3:' + it.id, r: ['bad', 'part', 'ok'][r], qt: 't3', ms: Date.now() - cur.t0, ts: Date.now() }]);
  const rb = app().querySelector('.t3-rate'); if (rb) rb.outerHTML = `<div class="t3-sub" style="text-align:center">${['沒關係，明天再想一次', '後天再回來補', '👍 隔久一點再考你'][r]}</div>`;
  const it2 = it;
  document.getElementById('t3Fr').innerHTML = `<div class="t3-sub">法文怎麼說</div>` +
    (it2.intro ? `<p class="frt t3-fr">${frTokHtml(it2.intro, it2.introTok, false)}${wpSayBtn(it2.intro)}</p>` : '') +
    it2.sides.map(sideFr).join('') + `<div class="lv-hint">法文點兩下可以查字</div>` +
    `<div class="lv-btns" style="justify-content:center;margin-top:12px"><button class="go" id="t3Next" onclick="LT3P.next()">下一題</button></div>`;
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
  else if (cur.stage === 2 && /^[123]$/.test(e.key)) rate(3 - +e.key);
});

window.LT3P = { open, home: () => { cur = null; home(); }, next, go, flip, rate, known, skip, off, unOff, rep };
})();
