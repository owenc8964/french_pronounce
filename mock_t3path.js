/* ═══════════════════════════════════════════════════════════════
   🧭 口說三：走一圈找論點（2026-12-12）
   Owen：「接下來換口說三，也用脈絡去記」→ 跟口說二「想問什麼」同一套：路線固定、句型固定，每題只換一個字（‹ › 藍色），⛔ 不逐句背、⛔ 不砍範疇
   路線＝從自己一圈一圈走出去：自己 → 時間和錢 → 身邊的人 → 學習和工作 → 社會和環境（順序永遠不變），每一圈都有好處版和壞處版
   講的順序：開頭 → 一方面兩點 → 另一方面兩點 → 結尾（Lucas 標「選一邊」的題：開頭 → 三個理由 → 結尾）
   每一點＝論點＋說明＋⭐ 自己的例子。例子是 Owen 的，⛔ Claude 不代寫；例子跟著範疇走，換題目也能用
   流程：聽題目 → 用中文走一圈 → 從開頭講到結尾 → 打開對，只標卡住的 → 卡住的那一段整段重講 → 隔天先重講
   ⛔ 這個檔公開：只有介面。內容在 assets/tcf/exam/lucas/t3path.js（不進 git，tools/lucas_t3path_build.js 產生）
   ⛔ 只寫 tcfmock_t3path* 的 localStorage
   ═══════════════════════════════════════════════════════════════ */
(function () {
const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const K = 'tcfmock_t3path', K_EX = K + '_ex', K_DAY = K + '_day', OKN = 2;
let D = null, LOAD = 0, I = null;
const app = () => document.getElementById('t3App');
const day = () => { let d = get(K_DAY, null); if (!d || d.d !== today()) { d = { d: today(), n: 0, skip: [], off: false }; put(K_DAY, d); } return d; };
const st = () => { const S = get(K, {}); return { s: S.s || {}, r: S.r || {} }; };
const say = fr => typeof wpSayBtn === 'function' ? wpSayBtn(fr) : '';
const txt = fr => fr.replace(/[‹›]/g, ''), fmt = fr => esc(fr).replace(/‹(.*?)›/g, '<span class="tp-th">$1</span>').replace(/ \?$/, '&nbsp;?');
const ring = c => D.route.findIndex(r => r.k.includes(c));
/* 一題拆成幾段：開頭、每一點、結尾。複習以「段」為單位，⛔ 不拆成單句 */
const segs = t => t.parts.flatMap(b => b.q ? [{ n: b.n, q: b.q }] : b.pts.map((p, j) => ({ side: j ? '' : b.n, c: p.c, q: p.q })));
const ex = c => get(K_EX, {})[c] || '';
const hd = s => s.c ? `<h5><i>${ring(s.c) + 1}</i>${esc(D.route[ring(s.c)].n)}<small>${esc(D.core[s.c])}</small></h5>` : `<h5><i class="e">${s.n === '結尾' ? '尾' : '頭'}</i>${esc(s.n)}</h5>`;
const exLine = c => `例子：${ex(c) ? esc(ex(c)) : '講一個你自己的'}`;
const solid = id => { const r = st().r[id]; return !!r && r.ok >= OKN; };
const sents = () => Object.values(D.all).flat().concat(D.ends);
const ended = () => { const a = sents(); return a.filter(q => solid(q.id)).length >= a.length * .9; };
function due() {   /* 昨天以前卡住的：今天先把那幾段重講，最多 3 段 */
  const R = st().r, t = today(), bad = q => { const r = R[q.id]; return r && r.bad && r.last < t; };
  const out = []; [['開頭', /^[ou][1-8]/], ['結尾', /^[ou]9/]].forEach(([n, re]) => ['o', 'u'].forEach(w => { const q = D.ends.filter(q => q.id[0] === w && re.test(q.id)); if (q.some(bad)) out.push({ n, q }); }));
  D.route.flatMap(r => r.k).forEach(c => ['+', '-'].forEach(g => { if (D.all[g + c].some(bad)) out.push({ c, q: D.all[g + c] }); }));
  return out.slice(0, 3);
}
function fresh(first) {
  const d = day(), S = st(), t = today();
  if (first) { const q = due(); if (q.length) { I = { i: null, st: 2, rev: q, up: 1, mk: {} }; return; } }
  const all = D.items.map((x, i) => i).filter(i => !(I && I.i === i));
  let ok = all.filter(i => !d.skip.includes(i) && !(S.s[i] && t - S.s[i] < 4)); if (!ok.length) ok = all.filter(i => !d.skip.includes(i)); if (!ok.length) ok = all;
  const top = ok.map(i => [segs(D.items[i]).flatMap(s => s.q).reduce((n, q) => n + (solid(q.id) ? 0 : (S.r[q.id] || {}).bad ? 4 : 2), Math.random()), i]).sort((a, b) => b[0] - a[0]).slice(0, 5);   /* 從沒走順的最多的裡面抽 */
  I = { i: top[Math.floor(Math.random() * top.length)][1], st: 0, mk: {}, rev: [], up: 1 };
}
const row = q => { const m = I.mk[q.id]; return `<div class="id-q op ${m || ''}"><span>${esc(q.z)}</span><div class="fr">${fmt(q.fr)} ${say(txt(q.fr))}</div><div class="mk"><button class="${m === 'bad' ? 'on' : ''}" onclick="T3PATH.mark('${q.id}','bad')">卡住</button><button class="${m === 'no' ? 'on' : ''}" onclick="T3PATH.mark('${q.id}','no')">沒講</button></div></div>`; };
const line = t => segs(t).map(s => (s.side ? `</ol><div class="sd">${esc(s.side)}</div><ol class="id-line">` : s.n === '結尾' ? `</ol><ol class="id-line">` : '') +
  `<li class="${s.c ? '' : 'e'}">${hd(s)}<p>${s.q.map(q => `<span>${esc(q.z)}</span>`).join('')}</p>${s.c ? `<p class="ex">${exLine(s.c)}</p>` : ''}</li>`).join('');
function lib() {   /* 整條線：每一圈的好處版、壞處版，加上自己的例子 */
  const r = q => `<div class="id-q"><span>${esc(q.z)}</span><div class="fr">${fmt(q.fr)} ${say(txt(q.fr))}</div></div>`, E = (w, t) => `<div class="sd">${t}</div>` + D.ends.filter(q => q.id[0] === w).map(r).join('');
  return `<details class="id-all"><summary>先看一遍這條線，填自己的例子</summary>` + D.route.map((g, j) => `<div class="id-g">` + g.k.map(c => hd({ c }) + `<div class="exq">好處</div>${D.all['+' + c].map(r).join('')}<div class="exq">壞處</div>${D.all['-' + c].map(r).join('')}` +
    `<input class="exin" aria-label="${esc(D.core[c])}的例子" placeholder="「${esc(D.core[c])}」你自己的例子，中文幾個字就好" value="${esc(ex(c))}" onchange="T3PATH.setEx('${c}',this.value)">`).join('') + `</div>`).join('') +
    E('o', '開頭和結尾：正反兩面的題') + E('u', '開頭和結尾：選一邊講三個理由的題') + `<small class="tp-cue">句型是 Claude 照 Lucas 的論點和動詞改寫的，開頭結尾照你那兩套萬用句。「…」換成那一題的字</small></details>`;
}
function paint() {
  const d = day(), btn = (t, f, c) => `<button class="${c == null ? 'go' : c}" onclick="T3PATH.${f}()">${t}</button>`, bar = x => `<div class="lv-btns">${x}</div>`;
  const show = b => { app().innerHTML = `<div class="tp t3w"><div class="tp-tabs"><button class="back" onclick="LT3P.home()" title="回口說三">↩</button><button class="on">走一圈找論點</button></div><div class="tp-body">${b}</div></div>`; app().querySelectorAll('button.say').forEach(b => b.onclick = ev => wpSay(b.dataset.say, ev)); };
  if (d.off) return show(`<div class="lv-done">今天先不練這個了。</div>` + bar(btn('還是要練', 'unOff')));
  if (!I) fresh(1);
  const t = I.i == null ? null : D.items[I.i];
  let h = t ? `<div class="id-sit fr">${esc(t.fr)} ${say(t.fr)}</div><details class="id-fr"><summary>中文題目</summary>${esc(t.zh)}</details>` : `<div class="id-sit">先把上次卡住的那一段講順</div>`;
  if (I.st === 0) h += `<div class="id-do"><b>你會講什麼？</b><p>從自己一圈一圈走出去，${t.u ? '選一邊，想三個理由' : '想兩個好處、兩個壞處'}。用中文想就好，沒東西的圈就跳過。</p></div><div class="id-road">${D.route.map((s, j) => `<span><i>${j + 1}</i>${esc(s.n)}</span>`).join('')}</div>` + bar(btn('想好了', 'start')) + lib();
  else if (I.st === 1 && !I.op) h += `<div class="id-w">${t.w.map(([f, z]) => `<span><b class="fr">${esc(f)}</b>${esc(z)}</span>`).join('')}</div><div class="tp-sh">從開頭用法文講到結尾，每一點都加自己的例子</div><ol class="id-line">${line(t)}</ol>` + bar(btn('講完了，打開對', 'reveal'));
  else if (I.st === 1) h += `<div class="tp-sh">對一下。只標卡住的</div>` + segs(t).map(s => (s.side ? `<div class="sd">${esc(s.side)}</div>` : '') + `<div class="id-g">${hd(s)}${s.q.map(row).join('')}</div>`).join('') +
    `<details class="id-all"><summary>Lucas 這題的論點</summary>${t.luc.map(s => `<div class="sd">${esc(s.n)}</div>` + s.p.map(([f, z]) => `<div class="id-q"><span>${esc(z)}</span><div class="fr">${esc(f)} ${say(f)}</div></div>`).join('')).join('')}</details>` + bar(btn('對完了', 'done'));
  else if (I.st === 2) {
    const g = I.rev[0];
    h += `<div class="tp-sh">${I.up === 1 ? '這一段重講：先看，唸一次' : I.up ? '對一下' : '把這一段整段講出來'}</div><div class="id-g id-rev">${hd(g)}${g.q.map(q => `<div class="z">${esc(q.z)}</div>${I.up ? `<div class="fr">${fmt(q.fr)} ${say(txt(q.fr))}</div>` : ''}`).join('')}${g.c ? `<div class="exq" style="margin-top:12px">${exLine(g.c)}</div>` : ''}</div>` +
      bar((I.up === 1 ? btn('蓋起來講', 'hide') : I.up === 2 ? btn('講順了', 'ok') + btn('再看一次', 'again', '') : btn('打開對', 'peek')) + btn('這段先跳過', 'drop', ''));
  } else {
    const Q = segs(t).flatMap(s => s.q), ok = Q.filter(q => !I.mk[q.id]).length, n = d.n;
    h += `<div class="id-sum">${ok ? `講順 <b>${ok}</b> 句${I.fix ? `，又補起來 <b>${I.fix}</b> 段` : ''}。` : '這題看過了。'}<small>這次講了 ${Math.floor(I.sec / 60)} 分 ${I.sec % 60} 秒。考場要講到 4 分半，差的時間用自己的例子補。</small>${ended() ? `<small>這條線走熟了。接下來拿沒看過的題目，自己走一圈。</small>` : ''}</div>` + bar(btn('下一題', 'next'));
  }
  show(h + `<div class="lv-exits">${I.st < 2 ? `<button onclick="T3PATH.skip()">⏭ 這題跳過</button>` : ''}<button onclick="T3PATH.off()">今天先不要</button><button onclick="T3PATH.rep(this)">🚩 回報</button></div>`);
}
const top = () => { const e = app().querySelector('.id-sit'); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'start' }); };
const go = () => { paint(); top(); };
/* ok：同一天只加一次；bad：歸零；fix：隔天補起來，只解除 bad */
function save(id, v) {
  const S = st(), t = today(); if (v === 'fix' && !S.r[id]) return; const r = S.r[id] || { ok: 0, n: 0 };
  if (v === 'ok') { if (r.okd !== t) r.ok++; r.okd = t; r.bad = 0; } else if (v === 'bad') { r.ok = 0; r.okd = 0; r.bad = 1; } else r.bad = 0;
  r.n++; r.last = t; S.r[id] = r; put(K, S);
}
function done() {
  const t = D.items[I.i], G = segs(t);
  G.flatMap(s => s.q).forEach(q => { if (I.mk[q.id] !== 'no') save(q.id, I.mk[q.id] || 'ok'); });
  I.rev = G.filter(s => s.q.some(q => I.mk[q.id] === 'bad')); I.fix = 0; I.up = 1;
  const S = st(); S.s[I.i] = today(); put(K, S); const d = day(); d.n++; put(K_DAY, d);
  const miss = G.flatMap(s => s.q).filter(q => I.mk[q.id] === 'bad').map(q => txt(q.fr)).join(' / ');
  try { fetch('api/lv-log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rows: [{ k: 't3path:' + t.id, r: miss ? 'bad' : 'ok', qt: 't3path', ms: I.sec * 1000, ts: Date.now(), miss }] }) }).catch(() => {}); } catch (e) {}
  I.st = I.rev.length ? 2 : 3; go();
}
const step = () => { I.up = 1; if (!I.rev.length) { if (I.i == null) fresh(); else I.st = 3; } go(); };
const A = {
  open() {
    if (LOAD === 2) return paint(); if (LOAD === 1) return; LOAD = 1; app().innerHTML = '載入中…';
    const sc = document.createElement('script'); sc.src = DATA_DIR + 'lucas/t3path.js?v=' + Date.now();
    sc.onload = () => { D = window.LT3PATH; LOAD = 2; paint(); }; sc.onerror = () => { LOAD = 0; app().innerHTML = '<div class="msg">口說三的資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>'; };
    document.head.appendChild(sc);
  },
  start() { if (I.st) return; I.st = 1; I.t0 = Date.now(); go(); },
  reveal() { I.op = 1; I.sec = Math.round((Date.now() - I.t0) / 1000); go(); },
  mark(id, v) { if (I.mk[id] === v) delete I.mk[id]; else I.mk[id] = v; paint(); },
  done, hide() { I.up = 0; paint(); }, peek() { I.up = 2; paint(); },
  again() { I.up = 1; if (I.rev.length > 1) I.rev.push(I.rev.shift()); paint(); },
  ok() { const g = I.rev.shift(); if (I.i == null) g.q.forEach(q => save(q.id, 'fix')); else I.fix++; step(); },
  drop() { const g = I.rev.shift(); if (I.i == null) g.q.forEach(q => save(q.id, 'fix')); step(); },
  next() { fresh(); go(); },
  skip() { const d = day(); d.skip.push(I.i); put(K_DAY, d); fresh(); go(); },
  off() { const d = day(); d.off = true; put(K_DAY, d); paint(); }, unOff() { const d = day(); d.off = false; put(K_DAY, d); paint(); },
  setEx(c, v) { const E = get(K_EX, {}); E[c] = v.trim().slice(0, 80); put(K_EX, E); },
  rep(b) {
    if (!I || typeof repOpen !== 'function') return; const t = I.i == null ? null : D.items[I.i];
    repOpen(b, { title: '這題哪裡怪？', k: 't3path:' + (t ? t.id : 'rev'), qt: 't3path', types: [['這一點套在這題很怪', 'judge'], ['這題有更好的論點', 'judge'], ['中文怪', 'zh'], ['法文不自然／錯', 'ex'], ['其他', 'other']],
      ctx: () => '題目：' + (t ? t.fr : '（複習）') + '｜標記：' + JSON.stringify(I.mk) + '｜畫面：' + repSnap(app(), 500) });
  },
};
window.T3PATH = A;
})();
