/* ═══════════════════════════════════════════════════════════════
   💡 口說三：想講什麼（2026-12-12 第二版）
   第一版「走五圈、整段講」被否決（口說二同款：「實在是有看沒懂」「事倍功半」）→ 跟口說二「想問什麼」用同一套流程：
   法文原題（中文收合）→ 用中文想正反論點 → 點出自己想到的 → 只把想到的一句一句翻成法文、打開對 → 沒翻對的當場背到對（隔天先出）→ 最後才看沒想到的
   開頭、結尾句固定，自動排在前後，熟了就不再出。連接詞照他選的順序加（D'un côté／De plus…）
   ⛔ 畫面上不要出現「圈」「路線」；⛔ 沒點的論點不逼他翻
   每個論點要加自己的例子（Lucas：論述或案例）：例子是 Owen 的，⛔ Claude 不代寫；跟著範疇存，換題也能用
   ⛔ 這個檔公開：只有介面。內容在 assets/tcf/exam/lucas/t3path.js（不進 git，tools/lucas_t3path_build.js 產生）；只寫 tcfmock_t3path* 的 localStorage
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
/* ‹ ›＝換題目要換的字（藍）；< >＝固定的連接詞（黃）；「 / 」＝唸的時候斷在這裡 */
const txt = fr => fr.replace(/[‹›<>]/g, '').replace(/ \/ /g, ' '), fmt = fr => esc(fr).replace(/‹(.*?)›/g, '<span class="tp-th">$1</span>').replace(/&lt;(.*?)&gt;/g, '<span class="tp-op">$1</span>').replace(/ \/ /g, ' <span style="opacity:.45">/</span> ');
const solid = id => { const r = st().r[id]; return !!r && r.ok >= OKN; };
const cards = t => t.sides.flatMap(s => s.b), base = () => Object.values(D.all).flat().concat(D.ends);
const ended = () => { const a = base(); return a.filter(q => solid(q.id)).length >= a.length * .9; };
function due() {   /* 昨天以前沒翻對的，最多 5 句 */
  const R = st().r, t = today(), seen = {};
  return base().concat(D.items.flatMap(t => cards(t).flatMap(b => b.q)).filter(q => q.luc)).filter(q => { const r = R[q.id]; return r && r.bad && r.last < t && !seen[q.id] && (seen[q.id] = 1); }).slice(0, 5);
}
function fresh(first) {
  const d = day(), S = st(), t = today();
  if (first) { const q = due(); if (q.length) { I = { i: null, st: 2, run: q, at: 0, up: 0, mk: {}, t0: Date.now() }; return; } }
  const all = D.items.map((x, i) => i).filter(i => !(I && I.i === i));
  let ok = all.filter(i => !d.skip.includes(i) && !(S.s[i] && t - S.s[i] < 4)); if (!ok.length) ok = all.filter(i => !d.skip.includes(i)); if (!ok.length) ok = all;
  const top = ok.map(i => [cards(D.items[i]).flatMap(b => b.q).reduce((n, q) => n + (solid(q.id) ? 0 : (S.r[q.id] || {}).bad ? 4 : 2), Math.random()), i]).sort((a, b) => b[0] - a[0]).slice(0, 6);
  I = { i: top[Math.floor(Math.random() * top.length)][1], st: 0, cat: {}, pk: {}, run: [], at: 0, up: 0, mk: {}, t0: Date.now() };
}
/* 連接詞：每個論點的第一句前面加一個。只選了後面那一邊，就從 Tout d'abord 開始。12-14 起跟模板同一套 */
const CN = [[["Tout d'abord", '首先'], ['De plus', '而且']], [['Cependant', '不過'], ['Par ailleurs', '另外']]], CU = [["Tout d'abord", '首先'], ['Ensuite', '接著'], ['Enfin', '最後']];
const low = s => /^‹?(Internet|Google)/.test(s) ? s : s.replace(/^(‹?)(\S)/, (m, a, b) => a + b.toLowerCase());
function order(t) {
  const out = t.open.filter(q => !solid(q.id)); let g = 0;
  t.sides.forEach(s => { let j = 0; const B = s.b.map(b => b.q.filter(q => I.pk[q.id])).filter(q => q.length);
    B.forEach(Q => { const c = t.u ? CU[B.length > 1 && j === B.length - 1 ? 2 : j ? 1 : 0] : CN[g][j]; Q.forEach((q, k) => out.push(k || !c ? q : { ...q, z: c[1] + '，' + q.z, fr: c[0] + ', ' + low(q.fr) })); j++; }); if (B.length) g = 1; });
  return out.concat(t.end.filter(q => !solid(q.id)));
}
const list = q => `<div class="tp-ls">` + q.map(x => `<div class="it"><span class="s">${say(txt(x.fr))}</span><div class="b"><div class="z">${esc(x.z)}</div><div class="f fr">${fmt(x.fr)}</div></div></div>`).join('') + `</div>`;
const sec = (n, q) => `<div class="id-g"><h5>${esc(n)}</h5>${list(q)}</div>`;
const hint = q => { if (I.i == null || q.luc || !/‹/.test(q.fr)) return ''; const f = txt(q.fr).toLowerCase(), w = D.items[I.i].w.filter(([x]) => f.includes(x.toLowerCase())).sort((a, b) => b[0].length - a[0].length)[0]; return w ? `<div class="id-hw"><b class="fr">${esc(w[0])}</b>${esc(w[1])}</div>` : ''; };
/* 12-13：沒有首頁，打開就在練習裡；查資料的兩個分頁畫在 mock_lucas.js */
let VIEW = 'say';
function shell(v, b) {
  VIEW = v; const t = (k, n, f) => `<button class="${v === k ? 'on' : ''}" onclick="${f}()">${n}</button>`;
  app().innerHTML = `<div class="tp t3w"><div class="tp-tabs">${t('say', '想講什麼', 'T3PATH.practice')}${t('ref', '模板和工具', 'T3PATH.tpl')}${t('lib', 'Lucas 論點', 'LT3P.lib')}</div><div class="tp-body${v === 'say' ? '' : ' wide'}">${v === 'ref' ? tplNav() : ''}${b}</div></div>`;
  app().querySelectorAll('button.say').forEach(b => b.onclick = ev => wpSay(b.dataset.say, ev));
}
/* 完整一篇（12-14）：開場 → 兩點 → 兩點 → 結尾。論點是 Lucas 原句，不改短只斷句；例子是簡單版 */
function fullView(t) {
  const pts = s => list(t.full.filter(x => x.s === s).flatMap((x, j) => { const c = CN[s][j]; return [{ z: c[1] + '，' + x.z, fr: '<' + c[0] + '>, ' + low(x.fr) }, { z: '例如，' + x.exz, fr: '<Par exemple>, ' + low(x.ex) }]; }));
  const nm = s => t.full.filter(x => x.s === s).map(x => x.n).join('、');
  return `<div class="tp-sec"><h4>開場</h4>${list(t.open)}</div><div class="tp-sec"><h4>一方面<small>${esc(nm(0))}</small></h4>${pts(0)}</div><div class="tp-sec"><h4>另一方面<small>${esc(nm(1))}</small></h4>${pts(1)}</div><div class="tp-sec"><h4>結尾</h4>${list(t.end)}</div>` +
    `<p class="tp-cue">斜線是唸的時候可以停的地方。唸不順就從最後一段開始，一段一段往前加。論點是 Lucas 的，例子是 Claude 寫的簡單版，有自己的例子就換掉。</p>`;
}
/* 模板（12-14 Owen：「做一些清楚的模板分析跟框架」）：開頭結尾從 t3core.txt 來，跟練習用的是同一套；其他在 t3full.txt */
function tplView(k) {
  const E = id => D.ends.find(q => q.id === id), job = (n, q) => ({ ...q, z: n + '：' + q.z }), box = (h, t, b) => `<div class="tp-sec"><h4>${h}${t ? `<small>${t}</small>` : ''}</h4>${b}</div>`;
  const con = (a, z) => ({ z, fr: '<' + a + '>, ‹…›' }), p = x => `<p class="tp-note" style="margin:0 0 12px">${x}</p>`;
  const eg = D.items.filter(t => t.full);
  return [
    () => `<div class="tp-sh">先聽題目問什麼，決定結構</div>` +
      box('你覺得呢？你同意嗎？', '大多數', p('答「看情況」：一方面兩點，另一方面兩點。用「看情況」的模板。')) +
      box('為什麼？比較喜歡哪個？哪個最重要？', '少數', p('直接選一邊，講三點。不用整理兩邊的看法。') + list([job('直接回答', E('u1')), con("Tout d'abord", '第一點：首先……'), con('Ensuite', '第二點：接著……'), con('Enfin', '第三點：最後……'), job('再說一次立場', E('u9'))])),
    () => `<div class="tp-sh">只換藍字，其他照背</div><div class="tm-flow">` +
      box('開場', '約 35 秒', p('三句各做一件事，先不要講理由，留給後面。') + list([job('點出現象', E('n1')), job('兩邊的看法', E('n3')), job('我的立場', E('o4'))]) + `<div class="tp-var">題目不適合講「越來越多」的時候，第一句換成</div>` + list([E('n2')])) +
      box('一方面：兩點', '主力 75 秒，另一點 35 秒', list([con("Tout d'abord", '第一點：首先……'), con('De plus', '第二點：而且……')])) +
      box('另一方面：兩點', '每點約 35 秒', list([con('Cependant', '轉到另一邊：不過……'), con('Par ailleurs', '第二點：另外……')])) +
      box('結尾', '約 25 秒', p('沒有新內容，把分界線再講一次就好。') + list([job('收尾', E('n7')), job('一邊', E('n8')), job('另一邊', E('n9'))])) + `</div>` +
      `<p class="tp-cue">秒數是 Claude 估的，加起來大約 4 分鐘；第二點也講長一些，就接近 4 分半。</p>`,
    () => `<div class="tp-sh">看什麼情況？選一條線</div>` + p('選好了，四點放哪一邊和結尾怎麼講就一起決定了。') +
      D.tpl.cut.map(c => box(esc(c.n), '', p('適合：' + esc(c.t)) + list([{ z: c.z, fr: c.fr.replace(/…/g, '‹…›') }]))).join(''),
    () => `<div class="tp-sh">主力那一點怎麼講長</div>` + p('每講完一句就問自己「為什麼？」「例如？」，各答一句。其他三點講論點加一個例子就夠。下面是 Lucas 範文「養寵物」的一段。') +
      box('照顧動物 → 耐心和責任感', '', list(D.tpl.how.map(x => job(x.n, x)))),
    () => `<div class="tp-sh">套好模板的題目，點進去看</div><div class="id-menu">${eg.map(t => `<button onclick="T3PATH.full('${t.id}')">${esc(t.zh)}</button>`).join('')}</div>`,
  ][k]();
}
/* 12-14 Owen：「頁面太長了，幾乎看不到底」「請分段，用小標點選進去」→ 一次只畫一段，⛔ 不要再接成一長頁。後三個是 Lucas 的表（mock_lucas.js 畫） */
const TPN = ['先看題目', '看情況模板', '分界線', '一點講長', '完整一篇'], TPL = ['開頭結尾', '句型', '表達法'];
let TP = 1;
const tplNav = () => { const b = (n, i) => `<button class="${TP === i ? 'on' : ''}" style="padding:7px 14px" aria-pressed="${TP === i}" onclick="T3PATH.tpl(${i})">${n}</button>`, row = (n, xs) => `<div class="tp-cue" style="margin-bottom:6px">${n}</div><div class="lv-sub" style="flex-wrap:wrap;margin-bottom:12px">${xs}</div>`;
  return row('模板', TPN.map(b).join('')) + row('Lucas 的表', TPL.map((n, i) => b(n, i + 5)).join('')); };
const tplGo = i => { if (typeof i === 'number') TP = i; return TP < 5 ? shell('ref', tplView(TP)) : LT3P.ref(TP - 5); };
/* 自己挑題目：下堂課的題攤在最上面（12-14，跟口說二一樣，⛔ 不要再收到底下）；做到一半才收成「換題目」 */
const lesNo = t => +((/(\d+)/.exec(t.les || '') || [0, 0])[1]);
/* 下堂課是第幾課看口說二、三合起來標到最大的那一課（D.les）；Lucas 還沒標這一課的口說三，就先放 D.pick */
const marked = () => D.items.filter(t => D.les && lesNo(t) === D.les), nextLes = () => { const m = marked(); return m.length ? m : D.pick.map(i => D.items.find(t => t.id === i)); };
function menu(mid) {
  const nx = nextLes(), S = st().s, ix = t => D.items.indexOf(t);
  const one = t => { const on = I && I.i === ix(t); return `<button class="${on ? 'on' : ''}"${on ? ' aria-current="true"' : ''} onclick="T3PATH.go('${t.id}')">${esc(t.zh)}${S[ix(t)] === today() ? '<small>今天練過</small>' : ''}</button>`; };
  const g = (n, xs) => xs.length ? `<div class="g">${n ? `<h5>${n}</h5>` : ''}${xs.map(one).join('')}</div>` : '';
  const all = g(`下堂課（第 ${D.les} 課）` + (marked().length ? '' : '<small style="display:block;font-weight:400;color:var(--cue)">Lucas 還沒標這課的口說三，這幾題是 Claude 先挑的</small>'), nx) + `<details class="id-all"><summary>其他 Lucas 的題目</summary>${g('', D.items.filter(t => !nx.includes(t)))}</details>`;
  return mid ? `<details class="id-menu id-top"><summary>換題目</summary>${all}</details>` : `<div class="id-menu id-top">${all}</div>`;
}
/* 練的是下堂課的題 → 接著出下堂課還沒練的，練完才回到抽題 */
function nextOne() {
  const nx = nextLes().map(t => D.items.indexOf(t)), S = st().s, skip = day().skip || [];
  if (I && nx.includes(I.i)) { const n = nx.find(i => i !== I.i && S[i] !== today() && !skip.includes(i)); if (n != null) return T3PATH.go(D.items[n].id); }
  fresh(); go();
}
/* 卡住先給開頭：連接詞＋前幾個字 */
const opener = q => { const w = txt(q.fr).split(' '), c = /^(Cependant, à long terme|À court terme|En conclusion|De plus|Cependant|Par ailleurs|Tout d'abord|Ensuite|Enfin), /.exec(txt(q.fr)); return w.slice(0, (c ? c[1].split(' ').length : 0) + 3).join(' ') + ' …'; };
function paint() {
  const d = day(), btn = (t, f, c) => `<button class="${c == null ? 'go' : c}" onclick="T3PATH.${f}()">${t}</button>`, bar = x => `<div class="lv-btns">${x}</div>`;
  const show = b => shell('say', b);
  if (d.off) return show(menu() + `<div class="lv-done">今天先不練這個了。</div>` + bar(btn('還是要練', 'unOff')));
  if (!I) fresh(1);
  const t = I.i == null ? null : D.items[I.i];
  let h = menu(t && (I.st === 1 || I.st === 2)) + (t ? `<div class="id-ex${I.st ? ' sm' : ''}"><div class="fr">${esc(t.fr)} ${say(t.fr)}</div><details><summary>中文</summary>${esc(t.zh)}</details></div>` : `<div class="tp-sh">先把上次沒翻對的幾句翻一次</div>`);
  if (I.st === 0) h += `<div class="id-do"><p>${t.u ? '選一邊，用中文想三個理由。' : '用中文想：正反兩面，各想兩個論點。'}</p></div>` + bar(btn('想好了', 'start') + (t.full ? btn('看完整一篇', 'full', '') : '')) +
    `<details class="id-all"><summary>先看一遍所有論點和句子</summary>` + D.route.flatMap(r => r.k).map(c => sec(D.core[c], D.all['+' + c].concat(D.all['-' + c]))).join('') + sec('開頭和結尾：正反兩面的題', D.ends.filter(q => q.id[0] !== 'u')) + sec('開頭和結尾：選一邊的題', D.ends.filter(q => q.id[0] === 'u')) +
    `<small class="tp-cue">「…」換成那一題的字。句型是 Claude 照 Lucas 的論點和動詞改寫的，開頭結尾跟「模板和工具」是同一套</small></details>`;
  else if (I.st === 4) h += fullView(t) + bar(btn('蓋起來，自己想一次', 'back') + btn('下一題', 'next', ''));
  else if (I.st === 1) {
    const n = Object.keys(I.pk).length;
    h += `<div class="tp-sh">點你剛剛有想到的</div>` + t.sides.map((s, si) => `<div class="sd">${esc(s.n)}</div><div class="id-pk">` + s.b.map(b => { const k = si + b.c; return `<div class="c${I.cat[k] ? ' on' : ''}"><button class="n" aria-pressed="${!!I.cat[k]}" onclick="T3PATH.cat('${k}')">${esc(D.core[b.c])}</button>` +
      b.q.map(q => `<button class="q${I.pk[q.id] ? ' on' : ''}" aria-pressed="${!!I.pk[q.id]}" onclick="T3PATH.pick('${q.id}','${k}')">${esc(q.z)}${q.luc ? '<small>Lucas</small>' : ''}</button>`).join('') + `</div>`; }).join('') + `</div>`).join('') +
      bar(btn(n ? `把這 ${n} 句翻成法文` : '都沒想到，直接看', 'run')) + (n && order(t).length > n ? `<div class="id-n">還沒熟的開頭和結尾句會一起出</div>` : '');
  } else if (I.st === 2) {
    const q = I.run[I.at];
    h += `<div class="id-one"><div class="z">${esc(q.z)}</div>${I.up === 0 ? hint(q) : ''}${I.hint && (I.up === 0 || I.up === 3) ? `<div class="fr">${esc(opener(q))}</div>` : ''}${I.up === 1 || I.up === 2 ? `<div class="fr">${fmt(q.fr)} ${say(txt(q.fr))}</div>` : ''}</div>` +
      bar(I.up === 1 ? btn('翻對了', 'ok') + btn('沒翻對', 'bad', '') : I.up === 2 ? btn('蓋起來再說一次', 'hide') : btn('打開對', 'show') + (I.hint || I.up ? '' : btn('給我開頭', 'hint', ''))) +
      `<div class="id-n">${I.run.length - I.at > 1 ? `後面還有 ${I.run.length - I.at - 1} 句` : '最後一句'}　<button onclick="T3PATH.drop()">這句跳過</button></div>`;
  } else {
    const v = Object.values(I.mk), ok = v.filter(x => x === 'ok').length, bad = v.length - ok, E = get(K_EX, {}), C = [...new Set(t.sides.flatMap((s, si) => s.b.filter(b => I.cat[si + b.c]).map(b => b.c)))];
    const left = t.sides.map(s => [s.n, s.b.map(b => [D.core[b.c], b.q.filter(q => !I.pk[q.id])]).filter(x => x[1].length)]).filter(x => x[1].length);
    h += `<div class="id-sum">${v.length ? `一次翻對 <b>${ok}</b> 句${bad ? `，後來補起來 <b>${bad}</b> 句` : ''}。` : ''}${ended() ? `<small>這些句子都熟了。接下來拿沒看過的題目，自己整段講。</small>` : ''}</div>` +
      (C.length ? `<div class="tp-sh">每個論點補一個自己的例子</div>` + C.map(c => `<label class="exl">${esc(D.core[c])}<input class="exin" placeholder="中文幾個字就好，別題也能用" value="${esc(E[c] || '').replace(/"/g, '&quot;')}" onchange="T3PATH.setEx('${c}',this.value)"></label>`).join('') : '') +
      bar(btn('下一題', 'next')) + (t.full ? `<details class="id-all"><summary>這題的完整一篇</summary>${fullView(t)}</details>` : '') + (I.run.length > 1 ? `<details class="id-all"><summary>把剛剛的句子串起來，整段講一次</summary>${list(I.all)}</details>` : '') +
      (left.length ? `<div class="tp-sh" style="margin-top:26px">這題還可以講</div>` + left.map(([n, b]) => `<div class="sd">${esc(n)}</div>` + b.map(x => sec(x[0], x[1])).join('')).join('') : '') +
      `<details class="id-all"><summary>Lucas 這題的論點</summary>${t.luc.map(s => sec(s.n, s.p.map(([fr, z]) => ({ fr, z })))).join('')}</details>`;
  }
  show(h + `<div class="lv-exits">${I.st < 2 ? `<button onclick="T3PATH.skip()">⏭ 這題跳過</button>` : ''}<button onclick="T3PATH.off()">今天先不要</button><button onclick="T3PATH.rep(this)">🚩 回報</button></div>`);
}
const go = () => { paint(); const e = app(); if (e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: 'start' }); };
function save(id, v) {   /* ok：同一天只加一次；bad：歸零，隔天先出 */
  const S = st(), r = S.r[id] || { ok: 0, n: 0 }, t = today();
  if (v === 'ok') { if (r.okd !== t) r.ok++; r.okd = t; r.bad = 0; } else { r.ok = 0; r.okd = 0; r.bad = 1; }
  r.n++; r.last = t; S.r[id] = r; put(K, S);
}
function fin() {
  const t = D.items[I.i], S = st(), d = day(); S.s[I.i] = today(); put(K, S); d.n++; put(K_DAY, d);
  const miss = I.run.filter(q => I.mk[q.id] === 'bad').map(q => txt(q.fr)).join(' / ');
  try { fetch('api/lv-log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rows: [{ k: 't3path:' + t.id, r: miss ? 'bad' : 'ok', qt: 't3path', ms: Date.now() - I.t0, ts: Date.now(), miss }] }) }).catch(() => {}); } catch (e) {}
  I.st = 3; go();
}
function step() { I.at++; I.up = 0; I.hint = 0; if (I.at < I.run.length) return go(); if (I.i == null) { fresh(); return go(); } fin(); }
window.T3PATH = {
  open() {
    if (LOAD === 2) return VIEW === 'ref' ? tplGo() : VIEW === 'lib' ? LT3P.lib() : paint(); if (LOAD === 1) return; LOAD = 1; app().innerHTML = '載入中…';
    const sc = document.createElement('script'); sc.src = DATA_DIR + 'lucas/t3path.js?v=' + Date.now();
    sc.onload = () => { D = window.LT3PATH; LOAD = 2; paint(); }; sc.onerror = () => { LOAD = 0; app().innerHTML = '<div class="msg">口說三的資料讀不到（要在 Mac mini 的模考伺服器上開這頁）。</div>'; };
    document.head.appendChild(sc);
  },
  shell, tpl: tplGo, practice() { paint(); }, hint() { I.hint = 1; paint(); },
  go(id) { const d = day(); if (d.off) { d.off = false; put(K_DAY, d); } I = { i: D.items.findIndex(t => t.id === id), st: 0, cat: {}, pk: {}, run: [], at: 0, up: 0, mk: {}, t0: Date.now() }; go(); },
  start() { if (I.st) return; I.st = 1; go(); },
  full(id) { if (typeof id === 'string') this.go(id); I.st = 4; go(); }, back() { I.st = 0; go(); },
  cat(k) { if (I.cat[k]) { delete I.cat[k]; D.items[I.i].sides[+k[0]].b.find(b => b.c === k[1]).q.forEach(q => delete I.pk[q.id]); } else I.cat[k] = 1; paint(); },
  pick(id, k) { if (I.pk[id]) delete I.pk[id]; else { I.pk[id] = 1; I.cat[k] = 1; } paint(); },
  run() { const n = Object.keys(I.pk).length; I.run = n ? order(D.items[I.i]) : []; I.all = I.run; I.at = 0; I.up = 0; if (!n) return fin(); I.st = 2; go(); },
  show() { I.up = 1; paint(); }, hide() { I.up = 3; paint(); },
  ok() { const q = I.run[I.at]; if (!I.mk[q.id]) { I.mk[q.id] = 'ok'; save(q.id, 'ok'); } step(); },
  bad() { const q = I.run[I.at]; if (!I.mk[q.id]) { I.mk[q.id] = 'bad'; save(q.id, 'bad'); } I.up = 2; paint(); },
  drop() { if (I.i == null) { const S = st(); S.r[I.run[I.at].id].bad = 0; put(K, S); } step(); },
  next() { nextOne(); },
  skip() { const d = day(); d.skip.push(I.i); put(K_DAY, d); nextOne(); },
  off() { const d = day(); d.off = true; put(K_DAY, d); paint(); }, unOff() { const d = day(); d.off = false; put(K_DAY, d); paint(); },
  setEx(c, v) { const E = get(K_EX, {}); E[c] = v.trim().slice(0, 80); put(K_EX, E); },
  rep(b) {
    if (!I || typeof repOpen !== 'function') return; const t = I.i == null ? null : D.items[I.i];
    repOpen(b, { title: '這題哪裡怪？', k: 't3path:' + (t ? t.id : 'rev'), qt: 't3path', types: [['這一點套在這題很怪', 'judge'], ['我想到的論點沒有列', 'judge'], ['中文怪', 'zh'], ['法文不自然／錯', 'ex'], ['其他', 'other']],
      ctx: () => '題目：' + (t ? t.fr : '（複習）') + '｜選了：' + Object.keys(I.pk || {}).join(',') + '｜標記：' + JSON.stringify(I.mk) + '｜畫面：' + repSnap(app(), 500) });
  },
};
})();
