/* ══ ✍️ 聽寫（2026-12-04）══
   Owen：「模考聽力如果你能抓到很清楚的位置，我覺得可以做聽寫練習。一樣重音可有可無，然後用正確率去抓好了，
         這樣就不會有整句九成對但還是錯，很挫折的感覺」
         「正確率也要做個統計：今日正確率多少，我們的正確率有沒有持續在提升」
   資料：tools/dex_build.js → assets/tcf/exam/dict/<套題>.js（TCF_DICT_LOAD(套題, [[題號, 法文, 起, 迄, 中文?, 對齊率]])）
         只收錄音辨識和逐字稿兩邊都對得上（≥0.85）的整句；⛔ 法文全是考題原句，不是 Claude 寫的
   對答案：逐字比（大小寫、標點、重音都不管；œ＝oe）→ 拼錯一個字母算半對 → 正確率＝對的 ÷（句子字數、你打的字數取大的）
           ⛔ 不是全對／全錯
   統計：每天記「字數、對了多少」（用字數加權，長句不會被短句稀釋）；每種長度分開記，比較走勢才公平
         同一句這輪重聽寫的那次不算進統計（不然越練越灌水）；跳過不算
   出口（練習頁鐵律）：✓ 會了（記 tcfmock_dict_known，之後少出、⛔ 不刪）／⏭ 這句跳過（不計分、記次數降頻）／⏭ 這輪先到這裡／🚩 回報
   ⛔ 不自動播（按 ▶ 才播）；⛔ 只寫 tcfmock_dict* key
   用到 mock.html 的全域：lsGet、lsSet、esc、show、DATA_DIR、badAu、getHist、repOpen、repSnap、clock、skipNote、skipW、backToSetup、BL */
const DICT = (function () {
  const K = 'tcfmock_dict', K_KN = 'tcfmock_dict_known', K_SET = 'tcfmock_dict_set', K_DAY = 'tcfmock_dict_days', ROUND = 8;
  const LEN = { s: ['短句', 5, 9], m: ['中句', 10, 15], l: ['長句', 16, 24] };
  const app = () => document.getElementById('dictApp');
  const setG = () => lsGet(K_SET, { len: 's', src: 'all', slow: false });
  const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const tlabel = (id, q) => `🎧 聽力 Test ${id.replace(/^\D+_/, '')} 第 ${q} 題`;
  const auSrc = id => DATA_DIR + 'audio/co_test' + id.replace(/^co_/, '') + '.mp3';
  window.TCF_DICT = window.TCF_DICT || {};
  window.TCF_DICT_LOAD = (id, list) => { TCF_DICT[id] = list; };
  let R = null, cur = null, au = null, auTimer = null;

  /* ── 載入 ── */
  function script(src, cb) { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = cb; document.head.appendChild(s); }
  function index(cb) { if (window.TCF_DICT_INDEX) return cb(); script(DATA_DIR + 'dict/_index.js', cb); }
  function loadTests(ids, cb) {
    const need = ids.filter(id => !TCF_DICT[id]); let left = need.length; if (!left) return cb();
    need.forEach(id => script(DATA_DIR + 'dict/' + id + '.js', () => { if (!TCF_DICT[id]) TCF_DICT[id] = []; if (--left === 0) cb(); }));
  }

  /* ── 比對 ── */
  const fold = w => w.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const toks = s => String(s).match(/[\p{L}\p{N}]+/gu) || [];
  function ed(a, b) {   // 字母編輯距離
    const m = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) { let p = m[0]; m[0] = i;
      for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
    return m[b.length];
  }
  const near = (a, b) => { const d = ed(a, b), n = Math.max(a.length, b.length); return n >= 4 && (d <= 1 || (n >= 8 && d <= 2)); };
  /* 逐字對齊：一樣 0、拼錯一點 0.5、換成別的字／少打／多打 1 → 回推每個字的狀態 */
  function judge(ref, typed) {
    const A = toks(ref).map(fold), B = toks(typed).map(fold), n = A.length, m = B.length;
    const D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
    const cost = (i, j) => (A[i] === B[j] ? 0 : near(A[i], B[j]) ? 0.5 : 1);
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + cost(i - 1, j - 1));
    const st = Array(n).fill('miss'), got = Array(n).fill(''), extra = [];
    let i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + cost(i - 1, j - 1)) { const c = cost(i - 1, j - 1); st[i - 1] = c === 0 ? 'ok' : c === 0.5 ? 'near' : 'bad'; got[i - 1] = toks(typed)[j - 1]; i--; j--; }
      else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { st[i - 1] = 'miss'; i--; }
      else { extra.unshift(toks(typed)[j - 1]); j--; }
    }
    const credit = st.reduce((s, x) => s + (x === 'ok' ? 1 : x === 'near' ? 0.5 : 0), 0);
    const denom = Math.max(n, m) || 1;
    return { st, got, extra, credit, words: denom, acc: credit / denom };
  }
  /* 句子照原文顯示，每個字照狀態上色 */
  function paint(ref, J) {
    let k = 0;
    return esc(ref).replace(/[\p{L}\p{N}]+/gu, w => {
      const s = J.st[k], g = J.got[k]; k++;
      return `<span class="dc-w dc-${s}">${w}${(s === 'near' || s === 'bad') && g ? `<small>${esc(g)}</small>` : ''}</span>`;
    });
  }

  /* ── 統計 ── */
  function dayAdd(len, J) {
    const D = lsGet(K_DAY, {}), k = dayKey(), d = D[k] = D[k] || {}, x = d[len] = d[len] || { n: 0, w: 0, c: 0 };
    x.n++; x.w += J.words; x.c += J.credit; lsSet(K_DAY, D);
  }
  const pct = (c, w) => (w ? Math.round(c / w * 100) : null);
  function sumDays(D, len, from, to) {   // [from, to) 天前
    let w = 0, c = 0, n = 0;
    for (let i = from; i < to; i++) { const d = new Date(); d.setDate(d.getDate() - i); const x = (D[dayKey(d)] || {})[len]; if (x) { w += x.w; c += x.c; n += x.n; } }
    return { w, c, n };
  }
  function statsHtml(len) {
    const D = lsGet(K_DAY, {}), t = sumDays(D, len, 0, 1), a = sumDays(D, len, 0, 7), b = sumDays(D, len, 7, 14);
    const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const x = (D[dayKey(d)] || {})[len]; days.push({ d, p: x ? pct(x.c, x.w) : null, n: x ? x.n : 0 }); }
    if (!days.some(x => x.p !== null)) return `<div class="lv-hint">${LEN[len][0]}還沒有聽寫紀錄，做完第一輪這裡會出現今天的正確率和走勢。</div>`;
    /* 高度從「最低那天 −15」畫到 100，不然 60% 和 80% 看起來差不多高、看不出進步；每條上面直接標數字 */
    const ps = days.filter(x => x.p !== null).map(x => x.p), lo = Math.max(0, Math.min(...ps) - 15);
    const bars = days.map(x => `<div class="dc-bar" title="${x.d.getMonth() + 1}/${x.d.getDate()}${x.p !== null ? ' ' + x.p + '%（' + x.n + ' 句）' : ''}">` +
      (x.p !== null ? `<em>${x.p}</em>` : '') + `<i style="height:${x.p === null ? 0 : Math.max(6, (x.p - lo) / (100 - lo) * 100)}%"></i><span>${x.d.getDate()}</span></div>`).join('');
    const pa = pct(a.c, a.w), pb = pct(b.c, b.w);
    const trend = pa !== null && pb !== null
      ? (pa - pb >= 2 ? `最近 7 天 <b>${pa}%</b>，比前 7 天（${pb}%）<b class="dc-up">高 ${pa - pb} 點</b>` : pb - pa >= 2 ? `最近 7 天 <b>${pa}%</b>，前 7 天是 ${pb}%` : `最近 7 天 <b>${pa}%</b>，跟前 7 天（${pb}%）差不多`)
      : pa !== null ? `最近 7 天 <b>${pa}%</b>（再過幾天就能跟前一週比）` : '';
    return `<div class="dc-stats"><div>📊 ${LEN[len][0]}・今天 ${t.n ? `<b>${pct(t.c, t.w)}%</b>（${t.n} 句）` : '還沒做'}</div>` +
      `<div class="dc-chart">${bars}</div><div class="dc-trend">${trend}</div>` +
      `<div class="lv-hint">正確率用字數算：每個字對了多少。只算每句第一次聽寫，重聽寫和跳過的不算。</div></div>`;
  }

  /* ── 選單卡 ── */
  function card() {
    const box = document.getElementById('dictCard'); if (!box) return;
    const D = lsGet(K_DAY, {}), t = D[dayKey()] || {}; let w = 0, c = 0, n = 0;
    Object.values(t).forEach(x => { w += x.w; c += x.c; n += x.n; });
    box.innerHTML = `<div class="resume-card dict-card"><div class="rc-t">✍️ <b>聽寫</b>　${n ? `今天 <b>${n}</b> 句・正確率 <b>${pct(c, w)}%</b>` : '模考聽力的真句子，只播那一句'}<br>` +
      `<small>聽一句、打出來，算每個字對了多少（重音、大小寫、標點都不管）</small></div>` +
      `<button class="go" onclick="DICT.open()">開始</button></div>`;
  }
  function open() { if (window.BL) BL.stop(); show('dictPanel'); app().innerHTML = '載入中…'; index(home); }
  function home() {
    stop(); R = null; cur = null;
    const S = setG(), b = (k, v, lab) => `<button class="${S[k] === v ? 'go' : ''}" onclick="DICT.set('${k}','${v}')">${lab}</button>`;
    const done = new Set(getHist().filter(h => h.skill === 'listening').map(h => h.id));
    app().innerHTML = `<div class="lv-prompt">✍️ 聽寫</div>` + statsHtml(S.len) +
      `<div class="lv-tag" style="margin-top:12px">長度</div><div class="lv-btns">${b('len', 's', '短句 5–9 字')}${b('len', 'm', '中句 10–15 字')}${b('len', 'l', '長句 16 字以上')}</div>` +
      `<div class="lv-tag" style="margin-top:12px">從哪裡出</div><div class="lv-btns">${b('src', 'all', '全部套題')}${done.size ? b('src', 'done', '我做過的套題（' + done.size + '）') : ''}</div>` +
      `<div class="lv-btns" style="margin-top:8px"><button class="${S.slow ? 'go' : ''}" onclick="DICT.set('slow',${!S.slow})">🐢 慢速播放${S.slow ? '：開' : '：關'}</button></div>` +
      `<div class="lv-hint">按 ▶ 才會播（不會自己播），想聽幾次都可以。一輪 ${ROUND} 句；正確率不到八成的句子，這輪最後會再出一次。🔴 錄音品質差的套題不出。</div>` +
      `<button class="lv-main" onclick="DICT.start()">開始</button>` +
      `<div class="lv-btns" style="justify-content:center;margin-top:14px"><button onclick="DICT.close()">↩ 回模考選單</button></div>`;
  }
  function set(k, v) { const S = setG(); S[k] = v === 'true' ? true : v === 'false' ? false : v; lsSet(K_SET, S); home(); }

  /* ── 一輪 ── */
  function start() {
    const S = setG(), [, lo, hi] = LEN[S.len], bad = (typeof badAu === 'function' ? badAu() : {}) || {};
    const done = new Set(getHist().filter(h => h.skill === 'listening').map(h => h.id));
    let ids = Object.keys(window.TCF_DICT_INDEX || {}).filter(id => !(id in bad) && (S.src !== 'done' || done.has(id)));
    if (!ids.length) ids = Object.keys(window.TCF_DICT_INDEX || {}).filter(id => !(id in bad));
    ids = ids.sort(() => Math.random() - .5).slice(0, 6);   // 一次載幾套就夠（一套約 10KB）
    app().innerHTML = '載入中…';
    loadTests(ids, () => {
      const st = lsGet(K, {}), kn = lsGet(K_KN, {}), now = Date.now();
      const all = [];
      ids.forEach(id => (TCF_DICT[id] || []).forEach(x => { const n = toks(x[1]).length; if (n >= lo && n <= hi) all.push({ id, q: x[0], fr: x[1], t0: x[2], t1: x[3], zh: x[4] || '', uid: id + ':' + x[0] + ':' + x[2] }); }));
      /* 沒做過的優先；做過但不到八成、隔了一天以上的回來；會了的、剛跳過的往後 */
      const sc = o => { const s = st[o.uid], k = kn[o.uid] || {};
        return (s ? (s.best < 0.8 && now - s.last > 864e5 ? 6 : -4) : 4) - (k.n ? 8 : 0) - skipW(k, now) * 2 + Math.random() * 3; };
      const pool = all.map(o => [o, sc(o)]).sort((a, b) => b[1] - a[1]).slice(0, ROUND).map(p => p[0]);
      if (!pool.length) { app().innerHTML = `<div class="lv-done">這個長度目前沒有句子可以出，換個長度看看。</div><button class="lv-main" onclick="DICT.home()">回去</button>`; return; }
      R = { q: pool, again: new Set(), res: [], len: S.len };
      next();
    });
  }
  function next() {
    stop();
    if (!R) return home();
    if (!R.q.length) return done();
    const o = R.q.shift(), retry = R.again.has(o.uid) && R.res.some(r => r.o.uid === o.uid);
    cur = { o, retry, plays: 0, t0: Date.now(), checked: false };
    app().innerHTML = `<div class="lv-head"><span>✍️ 聽寫</span><span>這輪還有 ${R.q.length + 1} 句</span></div>` +
      `<div class="lv-tag">${tlabel(o.id, o.q)}${retry ? '・再聽寫一次' : ''}</div>` +
      `<div class="dc-play"><button class="lv-big-say" id="dcPlay" onclick="DICT.listen()">▶ 播這一句</button></div>` +
      `<textarea id="dcIn" class="dc-in" rows="3" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" lang="fr" placeholder="聽到什麼就打什麼（重音、大小寫、標點都不用管）"></textarea>` +
      `<button class="lv-main" id="dcCheck" onclick="DICT.check()">對答案</button>` +
      `<div id="dcAfter"></div>` + exits();
    window.scrollTo(0, 0);
  }
  const exits = () => `<div class="lv-exits"><button onclick="DICT.known()">✓ 會了</button><button onclick="DICT.skip()">⏭ 這句跳過</button>` +
    `<button onclick="DICT.done()">⏭ 這輪先到這裡</button><button onclick="DICT.rep(this)">🚩 回報</button></div>`;
  function listen() {
    if (!cur) return; const o = cur.o, b = document.getElementById('dcPlay'); cur.plays++;
    if (b) b.textContent = '▶ 播放中…';
    play(o.id, o.t0, o.t1, () => { const b2 = document.getElementById('dcPlay'); if (b2) b2.textContent = '↻ 再聽一次'; });
    const inp = document.getElementById('dcIn'); if (inp && !cur.checked) inp.focus({ preventScroll: true });
  }
  function check() {
    if (!cur || cur.checked) return;
    const inp = document.getElementById('dcIn'), typed = inp ? inp.value : '';
    if (!typed.trim()) { const a = document.getElementById('dcAfter'); a.innerHTML = '<div class="lv-hint">還沒打字。聽不出來的話，可以按「⏭ 這句跳過」。</div>'; return; }
    cur.checked = true; inp.readOnly = true; document.getElementById('dcCheck').remove();
    const o = cur.o, J = judge(o.fr, typed), p = Math.round(J.acc * 100);
    if (!cur.retry) {   // 統計只算第一次
      dayAdd(R.len, J);
      const st = lsGet(K, {}), s = st[o.uid] || { n: 0, best: 0 }; s.n++; s.best = Math.max(s.best, J.acc); s.acc = J.acc; s.last = Date.now(); st[o.uid] = s; lsSet(K, st);
    }
    R.res.push({ o, p, retry: cur.retry });
    const again = !cur.retry && J.acc < 0.8 && !R.again.has(o.uid);
    if (again) { R.again.add(o.uid); R.q.push(o); }
    log(J.acc >= 0.95 ? 'ok' : J.acc >= 0.5 ? 'part' : 'bad', J.acc);
    document.getElementById('dcAfter').innerHTML = `<div class="lv-info">` +
      `<div class="dc-pct ${p >= 90 ? 'hi' : p >= 60 ? 'mid' : 'lo'}">${p}%</div>` +
      `<p class="frt dc-ref">${paint(o.fr, J)}</p>` +
      (J.extra.length ? `<div class="lv-hint">多打的：${J.extra.map(esc).join('、')}</div>` : '') +
      `<div class="dc-legend"><span class="dc-w dc-ok">對</span><span class="dc-w dc-near">差一點（算半個）</span><span class="dc-w dc-bad">不一樣（小字是你打的）</span><span class="dc-w dc-miss">沒打到</span></div>` +
      (o.zh ? `<div class="dx-szh">整句：${esc(o.zh)}</div>` : '') +
      `<div class="lv-btns" style="justify-content:center"><button onclick="DICT.listen()">▶ 再聽這句</button></div>` +
      (again ? `<div class="lv-hint">這輪最後會再聽寫一次（那次不算進統計）</div>` : '') +
      `</div><button class="lv-main" id="dcNext" onclick="DICT.next()">下一句 →</button>`;
  }
  function log(r, acc) {
    try { fetch('api/lv-log', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rows: [{ k: ('dict:' + cur.o.uid).slice(0, 110), r, st: acc == null ? null : Math.min(9, Math.floor(acc * 10)), qt: 'dict-' + (R ? R.len : ''), ms: Date.now() - cur.t0, ts: Date.now() }] }) }).catch(() => {}); } catch (e) {}
  }
  function known() {
    if (!cur) return; const kn = lsGet(K_KN, {}), k = kn[cur.o.uid] || {}; k.n = (k.n || 0) + 1; k.at = k.last = Date.now(); kn[cur.o.uid] = k; lsSet(K_KN, kn);
    log('known'); R.q = R.q.filter(o => o.uid !== cur.o.uid); next();
  }
  function skip() { if (!cur) return; if (!cur.checked) { log('skip'); skipNote(K_KN, cur.o.uid); } R.q = R.q.filter(o => o.uid !== cur.o.uid); next(); }
  function done() {
    stop(); if (!R) return home();
    const first = R.res.filter(r => !r.retry);
    const D = lsGet(K_DAY, {}), t = (D[dayKey()] || {})[R.len];
    app().innerHTML = `<div class="lv-prompt">✍️ 這輪結束</div>` +
      (t ? `<div class="lv-done">今天${LEN[R.len][0]}的正確率：<b>${pct(t.c, t.w)}%</b></div>` : '') +
      (first.length ? first.map(r => `<div class="lv-row"><span class="dc-rowfr">${esc(r.o.fr)}</span><b class="dc-rp ${r.p >= 90 ? 'hi' : r.p >= 60 ? 'mid' : 'lo'}">${r.p}%</b></div>`).join('') : '') +
      `<button class="lv-main" onclick="DICT.start()">再一輪</button>` +
      `<div class="lv-btns" style="justify-content:center;margin-top:10px"><button onclick="DICT.home()">看統計／換長度</button><button onclick="DICT.close()">↩ 回模考選單</button></div>`;
    R = null; cur = null; window.scrollTo(0, 0);
  }
  function close() { stop(); R = null; cur = null; backToSetup(); }
  function rep(btn) {
    if (!cur) return; const c = cur, o = c.o;
    repOpen(btn, { title: '這句聽寫哪裡有問題？', k: 'dict:' + o.uid, qt: 'dict-' + (R ? R.len : ''),
      types: [['播的不是這句／被切掉', 'say'], ['文字跟錄音不一樣（逐字稿錯）', 'ex'], ['判我錯（冤枉）', 'judge'], ['中文翻錯', 'zh'], ['其他', 'other']],
      ctx: () => [tlabel(o.id, o.q) + '（' + o.id + '）', '句子：' + o.fr, '播 ' + clock(o.t0) + '–' + clock(o.t1) + '（' + o.t0 + '–' + o.t1 + ' 秒）・聽了 ' + c.plays + ' 次',
        '我打的：' + ((document.getElementById('dcIn') || {}).value || '（還沒打）').slice(0, 200), c.checked ? '正確率 ' + (R && R.res.length ? R.res[R.res.length - 1].p : '?') + '%' : '還沒對答案'].join('｜') });
  }

  /* ── 播放：只播那一句 ── */
  function stop() { clearInterval(auTimer); auTimer = null; if (au) try { au.pause(); } catch (e) {} }
  function play(id, t0, t1, onEnd) {
    stop();
    if (!au) { au = new Audio(); au.preload = 'auto'; }
    const src = auSrc(id), go = () => {
      au.playbackRate = setG().slow ? 0.8 : 1;
      au.currentTime = t0; const p = au.play(); if (p && p.catch) p.catch(() => {});
      auTimer = setInterval(() => { if (au.currentTime >= t1 || au.ended) { stop(); onEnd && onEnd(); } }, 50);
    };
    if (!au.src.endsWith(src.replace(/^.*\//, '')) || au.readyState < 1) { au.src = src; au.addEventListener('loadedmetadata', go, { once: true }); au.load(); }
    else go();
  }

  /* 鍵盤：Enter 對答案（Shift+Enter 換行）／對完 Enter 下一句；Ctrl+空白 或 Tab 重播 */
  document.addEventListener('keydown', e => {
    const P = document.getElementById('dictPanel'); if (!cur || !P || !P.classList.contains('active')) return;
    if (e.target && e.target.closest && e.target.closest('.rep-box')) return;
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!cur.checked) check(); else next(); }
    else if (e.key === 'Tab' || (e.key === ' ' && e.ctrlKey)) { e.preventDefault(); listen(); }
  });
  return { open, home, set, start, next, listen, check, known, skip, done, close, rep, card, _judge: judge, _cur: () => cur, _au: () => au };
})();
try { DICT.card(); } catch (e) {}
