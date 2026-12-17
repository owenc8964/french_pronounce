/* ============================================================
   sync_supabase.js — 跨裝置同步（Supabase REST，免 SDK）
   ------------------------------------------------------------
   開頁自動從雲端拉下來合併；本地 clb7_* 一有變動 2.5 秒內自動上傳；
   離開／切走頁面再上傳一次。多裝置共用同一個 ROOM。
   🔒 2026-12-18 起要登入才同步（見下面「登入身分」段）；本機工具讀進度用 tools/read_progress.py。
   合併規則：陣列去重（用 ts/id/week）、per-key 物件取 last 較新、
   game 數值取大、日期字串取較新——時數不會重複計，各裝置進度都保留。
   ============================================================ */
(function () {
  'use strict';
  var URL  = 'https://hgkqyrglftljxaieberm.supabase.co';
  var KEY  = 'sb_publishable_lPnh46F2Z2wj6qVs5nn56g_RwRpUO8_';
  var ROOM = 'owen-clb7-k9f3a72q';               // 所有裝置用同一個房間鑰匙
  if (URL.indexOf('<') >= 0 || !KEY) return;      // 沒設定就停用，不影響現況

  function collect() {
    var d = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf('clb7_') === 0 && k !== 'clb7_session') {
        var raw = localStorage.getItem(k);
        if (TOMB[k]) { var o = sp(raw); if (Array.isArray(o)) raw = JSON.stringify(scrub(k, o)); }   /* 送上雲端前濾掉 */
        d[k] = raw;
      }
    }
    return d;
  }
  function sp(s) { try { return JSON.parse(s); } catch (e) { return s; } }

  /* ── 刪除名單（tombstone，2026-09-13）──────────────────────────
     ⚠️ 為什麼不能直接刪雲端：陣列合併是「各裝置取聯集」，
       只要任何一台裝置的 localStorage 還留著那筆，下次同步就會被加回去。
     ⭐ 所以要刪的紀錄登記在這裡：讀進來、存本地、送上雲端三個關口都濾掉，
       每台裝置下次開頁就自動清乾淨。
     登記內容：clb7_tracker 裡 10 筆「剛好 180 分鐘」的紀錄——
       session_timer.js 關分頁／手機鎖屏後閒置偵測沒在跑，
       下次開頁直接把 3 小時上限整筆記進去（共 30h，佔網站內計時 77%）。
       Owen 09-13：「全刪」。根因已在 session_timer.js 同日修掉。 */
  var TOMB = {
    clb7_tracker: [1783351876339, 1783409815595, 1783740270609, 1784041627314, 1784267710435,
                   1784709941922, 1785386865893, 1786328851922, 1787757994275, 1789197823511]
  };
  function scrub(k, v) {
    var t = TOMB[k];
    if (!t || !Array.isArray(v)) return v;
    return v.filter(function (e) { return !(e && e.ts != null && t.indexOf(e.ts) >= 0); });
  }

  /* 主線進度：章取大；同一章節點取大；done／cleared 聯集（每節點 true 優先於 'skip'） */
  function mergeStory(a, b) {
    var o = Object.assign({}, a, b);
    var ca = a.ch || 1, cb = b.ch || 1;
    o.ch = Math.max(ca, cb);
    o.node = ca === cb ? Math.max(a.node || 0, b.node || 0) : (ca > cb ? (a.node || 0) : (b.node || 0));
    o.done = {};
    [a.done || {}, b.done || {}].forEach(function (d) {
      Object.keys(d).forEach(function (chId) {
        var t = o.done[chId] = o.done[chId] || {};
        Object.keys(d[chId] || {}).forEach(function (i) { if (t[i] !== true) t[i] = d[chId][i]; });
      });
    });
    o.cleared = Object.assign({}, a.cleared || {}, b.cleared || {});
    o.skipped = Math.max(a.skipped || 0, b.skipped || 0);
    return o;
  }

  function merge(local, inc) {
    if (Array.isArray(local) && Array.isArray(inc)) {
      var seen = {}, out = [];
      var id = function (e) {
        return e && e.ts != null ? 't' + e.ts
             : e && e.id != null && e.date != null ? e.id + '|' + e.date
             : e && e.week != null ? 'w' + e.week
             : JSON.stringify(e);
      };
      local.concat(inc).forEach(function (e) { var k = id(e); if (!seen[k]) { seen[k] = 1; out.push(e); } });
      return out;
    }
    if (local && inc && typeof local === 'object' && typeof inc === 'object') {
      if ('xp' in local || 'streak' in local) {
        /* ⭐ 2026-10-03 修（Owen：「主線打贏的那關沒有過、又跳到今日地城」）：
           原本一律「雲端蓋本機」——打完還沒上傳完就換頁／iPad 重新載入，拉回來的舊雲端把主線進度與分頁蓋掉。
           現在：兩邊有存檔時間 _t（quest.html 的 save() 會寫）就以「比較新的那份」為底；
           主線進度只會往前（章、節點取大、完成紀錄聯集），⛔ 永遠不倒退。 */
        var newer = (local._t || 0) > (inc._t || 0) ? local : inc;
        var older = newer === local ? inc : local;
        var out0 = Object.assign({}, older, newer, {
          xp: Math.max(local.xp || 0, inc.xp || 0),
          streak: Math.max(local.streak || 0, inc.streak || 0),
          lastDate: (String(inc.lastDate || '') > String(local.lastDate || '')) ? inc.lastDate : local.lastDate
        });
        if (local.story && inc.story) out0.story = mergeStory(local.story, inc.story);
        return out0;
      }
      var out = Object.assign({}, local);
      Object.keys(inc).forEach(function (k) {
        var a = out[k], b = inc[k];
        if (a == null) out[k] = b;
        else if (a && b && typeof a === 'object' && typeof b === 'object') out[k] = (b.last || 0) >= (a.last || 0) ? b : a;
        else out[k] = b;
      });
      return out;
    }
    if (typeof local === 'string' && typeof inc === 'string') return inc > local ? inc : local;
    return inc != null ? inc : local;
  }

  function apply(rm) {
    if (!rm) return;
    Object.keys(rm).forEach(function (k) {
      var inc = scrub(k, sp(rm[k])), ls = localStorage.getItem(k);   /* 從雲端讀進來時濾掉 */
      if (ls == null) { _si.call(localStorage, k, typeof inc === 'string' ? inc : JSON.stringify(inc)); return; }
      var o = scrub(k, changed[k] ? merge(inc, sp(ls)) : merge(sp(ls), inc));   /* 這台剛改、還沒送上去的，衝突時以這台為準 */
      _si.call(localStorage, k, typeof o === 'string' ? o : JSON.stringify(o));
    });
  }

  /* ── 🔒 登入身分（2026-12-18，Owen：「接著鎖學習進度」）────────────────
     進度表改成只有 Owen 登入後才讀寫得到；登入跟口袋／小鎮／考試之塔同一組（tcfvault_session，⛔ 不可用 clb7_ 開頭，會被同步上傳）。
     ⭐ 沒登入也能照常練習，紀錄留在這台裝置；登入後先拉雲端合併，再送上去。
     ⭐ 還沒成功讀過雲端（ok=false）就 ⛔ 不准送：送出是整包覆蓋，拿舊資料去送會蓋掉別台的進度。 */
  var LS = 'tcfvault_session', ok = false, dirty = false, everOk = false, changed = {}, pulling = null, refreshing = null;
  function sess() { try { return JSON.parse(localStorage.getItem(LS)); } catch (e) { return null; } }
  function fresh(s) { return s && s.access_token && Date.now() < (s.expires_at || 0) - 60000; }
  function keep(j, em) { _si.call(localStorage, LS, JSON.stringify({ access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, email: (j.user && j.user.email) || em })); return j.access_token; }
  function auth(type, body) { return fetch(URL + '/auth/v1/token?grant_type=' + type, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
  function fail(code) { var e = new Error(code); e.code = code; return e; }
  function token() {
    var s = sess();
    if (!s) return Promise.reject(fail('login'));
    if (fresh(s)) return Promise.resolve(s.access_token);
    if (!refreshing) refreshing = auth('refresh_token', { refresh_token: s.refresh_token }).then(function (r) {
      if (r.ok) return r.json().then(function (j) { return keep(j, s.email); });
      var n = sess(); if (fresh(n)) return n.access_token;              /* 別的程式或分頁剛換過，就用新的 */
      throw fail(r.status >= 500 || r.status === 429 ? 'net' : 'login');
    }).then(function (v) { refreshing = null; return v; }, function (e) { refreshing = null; throw e; });
    return refreshing;
  }
  function head(tok) { return { apikey: KEY, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }; }

  function pull() {
    if (pulling) return pulling;
    ok = false;
    pulling = token().then(function (tok) {
      return fetch(URL + '/rest/v1/clb7_sync?id=eq.' + ROOM + '&select=payload', { headers: head(tok), cache: 'no-store' });
    }).then(function (r) { if (!r.ok) throw fail(r.status === 401 ? 'login' : 'net'); return r.json(); })
      .then(function (x) { if (!x[0] && ROOM.indexOf('TEST') < 0) throw fail('net');   /* 正式那筆一定存在；空的＝權限不對，⛔ 不可以當成新的去覆蓋 */
        if (x[0] && x[0].payload) apply(x[0].payload); ok = everOk = true; pill(false); })
      .catch(function (e) { if (e && e.code === 'login') pill(true); })
      .then(function () { pulling = null; if (ok && dirty) return send(); });
    return pulling;
  }
  function send() {
    var s = sess();
    if (!fresh(s)) return token().then(send, function (e) { if (e && e.code === 'login') pill(true); });
    var sent = changed; changed = {}; dirty = false;                     /* 通行證有效就馬上送，離開頁面時才來得及 */
    return fetch(URL + '/rest/v1/clb7_sync', {
      method: 'POST',
      headers: Object.assign(head(s.access_token), { Prefer: 'resolution=merge-duplicates' }),
      body: JSON.stringify({ id: ROOM, payload: collect(), updated_at: new Date().toISOString() })
    }).then(function (r) { if (!r.ok) { back(); if (r.status === 401) pill(true); } }, back);
    function back() { dirty = true; changed = Object.assign(sent, changed); }
  }
  function push() {
    if (ok) return send();
    dirty = true;
    return pull();
  }

  /* 左下角一顆小鈕：沒登入時才出現，可以關掉（這次開著的期間不再出現），⛔ 不擋練習。放在主畫面模式的「←」上方 */
  function pill(on) {
    var el = document.getElementById('clbLogin');
    if (!on) { if (el) el.remove(); return; }
    var off = false; try { off = sessionStorage.getItem('clblogin_off'); } catch (e) {}
    if (el || off || !document.body || document.getElementById('lg')) return;   /* lg＝口袋自己的登入框 */
    el = document.createElement('div'); el.id = 'clbLogin';
    el.style.cssText = 'position:fixed;left:calc(12px + env(safe-area-inset-left));bottom:calc(64px + env(safe-area-inset-bottom));z-index:2147482000;max-width:min(290px,calc(100vw - 24px));' +
      'background:rgba(20,24,34,.95);color:#ddd8cc;border:1px solid #3a4a70;border-radius:14px;font:14px/1.5 -apple-system,"PingFang TC",system-ui,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.4)';
    var bt = 'font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:10px 12px;min-height:44px;margin:0;width:auto';
    var inp = 'display:block;width:100%;box-sizing:border-box;margin:0 0 8px;padding:9px 10px;border-radius:9px;border:1px solid #35608a;background:#07080f;color:#f3dc9a;font:16px system-ui';
    el.innerHTML = '<div style="display:flex;align-items:center"><button type="button" data-o style="' + bt + '">🔑 登入，進度才會同步</button><button type="button" data-x aria-label="關掉" style="' + bt + ';margin-left:auto;color:#8890a0">✕</button></div>' +
      '<form hidden style="padding:0 12px 12px;margin:0"><input type="email" autocomplete="username" placeholder="信箱" required style="' + inp + '"><input type="password" autocomplete="current-password" placeholder="密碼" required style="' + inp + '">' +
      '<button style="' + bt + ';width:100%;background:#f0c060;color:#1a1400;border-radius:9px;font-weight:700">登入</button><div data-m style="margin-top:6px;font-size:13px;color:#a0a8b4"></div></form>';
    var f = el.querySelector('form'), I = f.querySelectorAll('input'), m = el.querySelector('[data-m]');
    ['keydown', 'keyup', 'keypress', 'click', 'pointerdown', 'touchstart'].forEach(function (n) { el.addEventListener(n, function (e) { e.stopPropagation(); }); });   /* 不要觸發頁面的快捷鍵或點擊 */
    el.querySelector('[data-o]').onclick = function () { f.hidden = !f.hidden; if (!f.hidden) I[0].focus(); };
    el.querySelector('[data-x]').onclick = function () { try { sessionStorage.setItem('clblogin_off', '1'); } catch (e) {} el.remove(); };
    f.onsubmit = function (ev) {
      ev.preventDefault(); m.textContent = '登入中…'; var em = I[0].value.trim();
      auth('password', { email: em, password: I[1].value }).then(function (r) {
        if (!r.ok) { m.textContent = r.status === 400 ? '信箱或密碼不對，再試一次' : '現在登不進去，等一下再試'; return; }
        return r.json().then(function (j) { keep(j, em); dirty = true; return pull(); }).then(function () { if (!ok) m.textContent = '登入了，但進度還沒接上，重新整理再試'; });
      }).catch(function () { m.textContent = '沒有網路，連上再試'; });
    };
    document.body.appendChild(el);
  }

  var t = null;
  // 縮短到 700ms：完成一步立刻就有機會推上雲端，減少「還沒推完就被切走/背景」丟失的機率
  function sched() { clearTimeout(t); t = setTimeout(push, 700); }

  // hook setItem：本地 clb7_* 一變就排程上傳（apply 用原生 _si，避免遞迴）
  var _si = localStorage.setItem;
  localStorage.setItem = function (k, v) {
    _si.apply(localStorage, arguments);
    if (String(k).indexOf('clb7_') === 0) { if (everOk) changed[k] = 1; sched(); }   /* 接上雲端之後才算「剛改的」，免得新裝置的預設值蓋掉雲端 */
  };

  window.ClbSync = { pull: pull, push: push };

  // 開頁先把本地已登記刪除的紀錄清掉；有清到就排程上傳，讓雲端也跟著乾淨
  Object.keys(TOMB).forEach(function (k) {
    var raw = localStorage.getItem(k); if (raw == null) return;
    var o = sp(raw); if (!Array.isArray(o)) return;
    var c = scrub(k, o);
    if (c.length !== o.length) { _si.call(localStorage, k, JSON.stringify(c)); sched(); }
  });

  pull();                                                   // 開頁先拉遠端合併
  window.addEventListener('pagehide', push);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) push();
    else pull();  // 切回這個分頁／裝置時，重新拉一次，抓另一台裝置剛做的進度
  });
})();
