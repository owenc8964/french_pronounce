#!/usr/bin/env node
/* 💬 給 ChatGPT（或別的 AI）直接讀的純文字頁，全部放在 ai/，總入口 ai/index.html
   用法：node tools/ai_build.js（pocket_build.js 會自動跑，⛔ 不要手改 ai/ 裡的檔）
   Owen 2026-12-17：「給他一個明確的入口讓他直接讀內容」「每次更新都讓那個入口資訊更完整」「有的內容 且他看了會有幫助的 都可以讓他直接讀或讓我一鍵生成資訊」
   為什麼要這個：網站的頁面要跑程式才有內容，別的 AI 抓到的是空殼；這裡全部寫在 HTML 裡
   來源：pocket_data.js（口說二三、寫作、單字）、lucas_notes.md（TCF 老師課堂重點）、codex.js（一章一頁）
   ⛔ 公開頁：不放名字、考題原文、作文全文、練習紀錄。模考頁（mock）的題目不可以放 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PK = path.join(ROOT, 'assets/tcf/pocket'), SRC = PK + '/src/', OUT = path.join(PK, 'ai');   /* 🔒 12-18 起不公開：全文放進 ai.json，登入口袋後一鍵複製。⛔ 不要再寫回 repo 的 ai/ */
module.exports = function () {
  fs.mkdirSync(OUT, { recursive: true });
  const window = {}; new Function('window', fs.readFileSync(path.join(PK, 'data.js'), 'utf8'))(window);
  const secs = window.POCKET.secs, made = new Set(), stat = [], TXT = {};
  const W = secs.find(x => x.id === 'w'), e = x => String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  /* 小格直接放這種問法最常用的字 */
  const full = (T, t, m) => String(t).replace(/‹(.*?)›/g, (z, k) => { const b = T.blanks[k]; return b && b.mini ? `‹${b['d_' + m] || b.d}›` : z; });
  const fullZ = (T, t, m) => String(t).replace(/‹(.*?)›/g, (z, k) => { const b = T.blanks[k], d = b && b.mini && (b['d_' + m] || b.d); return d ? b.w.find(w => w[0] === d)[1].replace(/（.*?）/g, '') : '[' + k + ']'; });
  const sk = x => e(x.replace(/[<>⟦⟧]/g, '').replace(/‹(.*?)›/g, '[$1]')), li = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>', pair = (a, b) => `${e(a)} ＝ ${e(b)}`;
  const day = new Date().toISOString().slice(0, 10), BASE = 'https://owenc8964.github.io/french_pronounce/ai/';
  /* 🀄 口語中文的框架和每一篇 */
  const zhPart = (S, no) => (S.zh ? [`<h2>${no}、框架的口語中文，和每一篇的中文</h2><p>我連中文都還不習慣這種寫法。先讓我用中文把順序講順，再一段一段變成法文。</p>`, ...(S.zh.ends ? [`<p>題目最後一句：${S.zh.ends.two[3].map(x => pair(x[1], x[0])).join('；')}。有時候整題只有一句：${S.zh.ends.one[2].map(x => `${e(x[0])} 用「${e(x[2])}」`).join('；')}。</p>`] : []), ...S.zh.frame.map(([n, a, w, k], i) => `<h3>${e(n)}</h3>` + (k ? `<p>題目像：${k.ex.map(x => pair(x[1], x[0])).join('；')}。${e(k.how)}${e(k.why)}</p>` : '') + (w ? `<p>${e(w)}${i ? '下面只列跟第一種不同的段落。' : ''}</p>` : '') + li(a.filter(q => !w || !i || q[4]).map(q => `${e(q[0])}（${e(q[1])}）：${e(q[2])} ＝ <span lang="fr">${e(q[3])}</span>`))), ...S.zh.list.map(x => `<h3>${e(x.n)}</h3>` + li(x.s.map(q => `${e(q[1])} ＝ <span lang="fr">${e(q[2].replace(/[<>‹›]/g, ''))}</span>`)))] : []);
  /* 寫一頁：最後一行的結束碼＝ChatGPT 報得出來才算整頁讀完 */
  const page = (file, title, H, js) => {
    const body = `<h1>${e(title)}</h1>\n` + H.join('\n').replace(/Lucas 的/g, '老師的').replace(/Lucas /g, '老師').replace(/Lucas/g, '老師').replace(/ ?Owen ?/g, '我').replace(/⛔ ?/g, ''), code = require('crypto').createHash('md5').update(body).digest('hex').slice(0, 6);
    if (/undefined|\[object/.test(body)) throw new Error(file + ' 有壞掉的內容');
    const f = path.join(OUT, file), old = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
    made.add(file); stat.push([file, body.length]);
    TXT[file] = body.replace(/<\/(li|p|h1|h2|h3|tr)>|<br>/g, '\n').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\n\s*\n+/g, '\n').trim() + '\n結束碼 ' + code;
    const html = `<!DOCTYPE html>\n<html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${e(title)}</title>\n<!-- 自動產生：node tools/ai_build.js ⛔ 不要手改 -->\n<style>body{max-width:720px;margin:0 auto;padding:16px;font:16px/1.7 -apple-system,system-ui,sans-serif;overflow-wrap:anywhere}li{margin:6px 0}table{border-collapse:collapse}td,th{border:1px solid #bbb;padding:4px 8px}button{font:inherit;font-size:14px;padding:8px 12px;margin:4px 0;border:1px solid #888;border-radius:8px;background:#fff;color:#111}</style></head><body><main>\n${body}\n<p>更新日期：${day}。全文到這裡結束。結束碼：${code}</p>\n</main>${js || ''}</body></html>\n`, nd = x => x.replace(/更新日期：[\d-]+/, '');
    if (nd(old) !== nd(html)) fs.writeFileSync(f, html);   /* 內容沒變就不重寫，更新日期才準 */
  };
  const ME = ['我是中文母語的法文學習者，正在準備 TCF Canada。請用繁體中文說明，法文句子保持法文。', '一次只練一步，等我回答再往下。'];
  const H = [];
  H.push('<h2>一、請你怎麼帶我</h2>' + li([...ME, '我可以先用中文講想法，你再帶我放進那一步的骨架句。', '骨架句和步驟順序照這一頁，不要換成另一套模板。我現在要把這一套練熟。', '我缺想法的時候，給我兩三個方向讓我挑，不要直接替我寫完整篇。', '每題只有這一篇。遇到套不進去的題目，幫我想換哪一格，不要給我另一套寫法。', '第三題舉例照固定公式：Par exemple, une personne qui … peut …. Cela lui permet de …. 主角可以換成孩子、公司、國家。', '第一題、第二題的經歷要用我自己的，不要替我編。', '單字優先用這一頁的；一定要用別的字時，請標出「這是補充的字」。', '我貼作文給你時，先標出哪裡錯、是哪一類錯，讓我自己改一次，再給正確寫法。', '一篇最多教我兩三個新字。我重複用同一個片語時，提醒我換這一頁的另一個說法。', '最後檢查字數、時態、陰陽性、有沒有回答到題目。'].map(e)));
  H.push('<p>記號：方括號 [ ] 是要換成這一題內容的地方，其他照背。「補」表示老師的教材裡沒有找到原字，是後來補的。</p>');
  H.push('<h2>二、三題的字數</h2>' + li(W.tasks.slice().sort((a, b) => (a.id < b.id ? -1 : 1)).map(T => e(`${T.name}（${T.what}）：${T.goal[0]}–${T.goal[1]} 字`))));
  W.tasks.slice().sort((a, b) => (a.id < b.id ? -1 : 1)).forEach((T, ti) => {
    H.push(`<h2>${'三四五'[ti]}、${e(T.name)}模板：${e(T.what)}</h2>`);
    const ms = T.modes || [['f', '', '']], pk = (x, k, m) => (x[k + '_' + m] !== undefined ? x[k + '_' + m] : x[k]);
    if (T.modes) H.push('<p>' + e(T.modeQ || '句子一樣，只差 tu 和 vous') + '：' + e(T.modes.map(m => `${m[2]}（${m[1]}）`).join('、')) + '。</p>');
    T.steps.forEach((x, i) => {
      if (i === 0 || T.steps[i - 1].p !== x.p) H.push(`<p><b>${e(T.parts[x.p][0])}</b>，${e(T.parts[x.p][1])}。${e(T.parts[x.p][2])}</p>`);
      H.push(`<h3>${e(T.name)}第 ${i + 1} 步：${e(x.n)}</h3>`);
      const rows = []; ms.forEach(m => { if (m[0] !== 'f' && x['f_' + m[0]] === undefined) return; const nm = m[0] === 'f' ? ms.filter(q => q[0] === 'f' || x['f_' + q[0]] === undefined).map(q => q[2]).join('、') : m[2]; rows.push(`骨架${nm ? '（' + e(nm) + (x['n_' + m[0]] ? '：' + e(x['n_' + m[0]]) : '') + '）' : ''}：<span lang="fr">${sk(full(T, pk(x, 'f', m[0]), m[0]))}</span><br>意思：${e(fullZ(T, pk(x, 'z', m[0]), m[0]))}${pk(x, 'star', m[0]) ? `<br>拿分點：${e(pk(x, 'star', m[0]))}` : ''}`); });
      if (x.tip) rows.push('提醒：' + e(x.tip)); if (x.ex) rows.push('範例：' + pair(x.ex[0], x.ex[1])); (x.ways || []).forEach(w => rows.push(`換個說法（${e(w[0])}）：${pair(w[1], w[2])}`)); (x.stories || []).forEach(q => rows.push(`我自己的經驗（${e(q[1])}）：${pair(q[2], q[3])}`));
      H.push(li(rows));
    });
    H.push(`<h3>${e(T.name)}每一格可以填的字</h3>` + li(Object.entries(T.blanks).filter(([, b]) => b.w).map(([n, b]) => `<b>[${e(n)}]</b>${b.t ? `（${pair(b.t, b.z)}）` : ''}：` + b.w.map(w => pair(w[0].replace('§', '…'), w[1]) + (w[2] ? '（補）' : '')).join('；'))));
    if (T.angles) H.push(`<h3>${e(T.name)}的理由方向</h3><p>每個方向三個片語，順序是：好處、例子裡先怎樣、例子的結果（ce qui l’aide à 後面）。立場寫成一個動作，後面的 cela 都指這個動作，所以只講好處，不用另外背反對的版本。</p>` + li(T.angles.map(a => `<b>${e(a[0])}</b>：${a.slice(1).map(q => pair(q[0], q[1])).join('；')}`)));
    H.push(`<h3>${e(T.name)}寫完檢查</h3>` + li(T.check.map(e)));
    const tp = W.topics.filter(q => q.t.startsWith(T.topic)); if (tp.length) H.push(`<h3>${e(T.name)}題目可以往哪裡寫</h3>` + li(tp.map(q => `<b>${e(q.n)}</b>：` + q.s.map(y => e(y[1] || y.d)).join('；'))));
  });
  H.push('<h2>六、我寫作文時卡住過的單字和片語</h2>' + li(require(SRC + 'pocket_writing.js').t3words.map(w => pair(w[2], w[1]) + '。' + e(w[3]))));
  H.push('<h2>七、可以參考的句子和裡面的文法</h2>' + li(W.groups.find(g => g.id === 'wc').cards.map(c => `${c.use ? e(c.use) + '：' : ''}${pair(c.fr.replace(/[{}]/g, ''), c.z)}<br>文法：` + e((c.fr.match(/\{.*?\}/g) || []).map((x, i) => x.slice(1, -1) + '（' + (c.gr[i][0] === '（同一組）' ? '' : c.gr[i][0] + '，') + c.gr[i][1] + '）').join('；')))));
  H.push('<h2>八、老師的句型表：模板裡沒用到的</h2>' + li(require(SRC + 'pocket_writing.js').frames.map(w => `${e(w[0])}：${pair(w[2], w[1])}。${e(w[3])}`)));
  H.push(...zhPart(W, '九'));
  page('writing.html', 'TCF Canada 寫作：三題模板（給 AI 家教讀）', H);

  const cardLi = (c, pre) => `${pre && c.use ? e(c.use) + '：' : ''}${e(c.z)} ＝ <span lang="fr">${/^lc:/.test(c.id) ? e(c.fr.replace(/[<>‹›]/g, '')) : sk(c.fr)}</span>${c.x ? `<br>完整例句（${e(c.x.n)}）：${e(c.x.z)} ＝ <span lang="fr">${e(c.x.fr.replace(/[<>‹›]/g, ''))}</span>` : ''}${c.tip ? `<br>提醒：${e(c.tip)}` : ''}`;
  /* 🗓 下堂課要用的放最前面，上完課那天重建就自動拿掉 */
  const now = Math.floor(Date.now() / 864e5), cls = S => S.groups.filter(g => g.until && now <= g.until);
  const first = (S, P) => { const G = cls(S); if (G.length) P.push(`<h2>這幾天先練這些：${e(G[0].sub || G[0].name.split('：')[0])}要用</h2><p>先練這一段，都順了再練後面的。</p>` + G.map(g => `<h3>${e(g.name)}</h3>` + li(g.cards.map(c => cardLi(c, 1)))).join('')); };
  /* 口說二：先方法（中文哪一種 → 開頭 → 換後面），再照狀況列問句 */
  { const S2 = secs.find(x => x.id === 't2'), P = [];
    P.push('<h2>一、請你怎麼帶我</h2>' + li([...ME, '口說第二題是我向你問問題、拿到資訊。你扮演題目裡的那個人（朋友、店員、房東、同事），我來問。', '先給我一個情境，跟我說你是誰、我想知道什麼。情境你自己出，換不同的生活主題。', '我說「finish」之前都還沒講完：不要接話、不要鼓勵、不要提示、不要改錯。一定要出聲就只說「嗯」。', '我說「提示」，或直接問你問題，你才可以先開口。只回答我問的，答完繼續等我說「finish」。', '我問完一句會說「finish」，你才用簡單的法文回答一兩句，再等我問下一句。', '我說「提示」，只給那一類問句的開頭；說「答案」，才給整句。', '我故意用短句，例如 C’est combien ?、Ça parle de quoi ?。資訊問到就好，不要叫我改成長句或倒裝句。優先用這一頁的句子，不要一直教我新句子。', '開頭盡量只用這幾種：C’est…、Il y a…、On／Tu／Vous 加動詞、Qu’est-ce que…。', '一輪問 10 句左右，一塊問完再換下一塊。你已經回答過的，我會跳過不問。中間都不要改錯。', '我說「沒問題了」，就提醒我還可以問地點、時間或價錢，只說中文。', '全部問完，我說「結束」，你才說哪幾個字你聽成別的字，和最多兩個文法錯，再請我把那幾句重說一次。口音不用管。', '如果是用語音練，請你念慢一點。'].map(e)) + '<p>記號：方括號 [ ] 是可以換的字，其他照背。</p>');
    first(S2, P);
    P.push('<h2>二、怎麼生出一句問句</h2><p>先想中文是哪一種問題，再選開頭，最後只換後面。</p>');
    S2.map.forEach(t => { P.push(`<h3>${e(t.n)}${t.yn ? '（是非題，確認用）' : ''}</h3><p>${e(t.cue)}${t.warn ? '。注意：' + e(t.warn) : ''}</p>` + li(t.frames.map(f => `<b>${e(f.want || '整句直接用')}</b>${f.open ? '，開頭：' + e(f.open) : ''}${f.rule ? '<br>文法：' + e(f.rule) : ''}<br>` + f.rows.map(q => `${e(q.z)} ＝ <span lang="fr">${sk(q.fr)}</span>`).join('<br>')))); });
    P.push('<h2>三、照狀況練：遇到什麼狀況，可以問什麼</h2>');
    S2.groups.filter(g => g.sub === '狀況').forEach(g => P.push(`<h3>${e(g.name)}</h3>${g.hint ? `<p>${e(g.hint)}</p>` : ''}` + li(g.cards.map(c => `${e(c.z)} ＝ <span lang="fr">${sk(c.fr)}</span>`))));
    page('speaking2.html', 'TCF Canada 口說第二題：問問題（給 AI 家教讀）', P); }
  /* 口說三 */
  { const S3 = secs.find(x => x.id === 't3'), P = [], seen = {};
    P.push('<h2>一、請你怎麼帶我</h2>' + li([...ME, '口說第三題是我對一個問題說看法，大約講 4 分半。你扮演考官。', '先給我一個生活化的題目，例如科技、工作、教育、環境。題目你自己出。', '我說「finish」之前都還沒講完：不要接話、不要鼓勵、不要提示、不要改錯。一定要出聲就只說「嗯」。', '我說「提示」，或直接問你問題，你才可以先開口。只回答我問的，答完繼續等我說「finish」。', '唸完題目就安靜，我自己從頭講到尾，不要一步一步帶我。', '我說「我先用唸的」，就改成檢查斷句和發音：我唸完一段說「finish」，你先照樣說出你聽到的，再說一個最該改的斷句，和最多兩個會聽成別的字的音，然後等我。方向對就好，不管口音。', '說自己的經驗時，內容由我說，不要替我編。我說「給我方向」，才從這一頁給我兩三個挑。', '結構和句子優先用這一頁的。我是背骨架、中間自己講，不是背整篇稿。', '我說「finish」，才開始討論：挑兩三個最重要的錯誤，請我把那幾句重說一次。再用一兩個問題追問我，練一句話回答再拉回主題。'].map(e)) + '<p>記號：方括號 [ ] 和「…」是要換成這一題內容的地方。👍 是好處，👎 是壞處。</p>');
    first(S3, P); cls(S3).forEach(g => g.cards.forEach(c => { seen[c.fr] = 1; }));
    P.push('<h2>二、整體結構</h2><p>' + e(S3.note).replace(/\n/g, '<br>') + '</p><h2>三、模板：照這個順序講</h2>' + li(S3.tasks[0].steps.map((x, i) => `${i + 1}. ${e(x.n)}：<span lang="fr">${sk(full(S3.tasks[0], x.f, x.only === 'p' ? 'p' : 'f'))}</span><br>意思：${e(fullZ(S3.tasks[0], x.z, 'f'))}${['v', 'c', 'o', 'p'].filter(m => !x.only || (x.only.includes(m) && x.only[0] !== m)).map(m => { const O = S3.tasks[0], t = full(O, x['f_' + m] || (m === 'p' && x.f_c) || x.f, m); return t === full(O, x.f, 'f') ? '' : `<br>${({ v: '選一邊', c: '說法題', o: '開放題', p: '說一群人' })[m]}時：<span lang="fr">${sk(t)}</span>`; }).join('')}${x.only ? '<br>用在：' + [...x.only].map(c => ({ f: '看情況', v: '選一邊', c: '說法題', o: '開放題', p: '說一群人' })[c]).join('、') : ''}${x.tip ? '<br>提醒：' + e(x.tip) : ''}`)) + '<h2>四、可以用的句子</h2>');
    /* Lucas 論點在「論點：…」和照主題那幾組都有，只列一次 */
    S3.groups.forEach(g => { const cs = g.cards.filter(c => !seen[c.fr] && (seen[c.fr] = 1)); if (cs.length) P.push(`<h3>${e(g.name)}</h3>${g.hint ? `<p>${e(g.hint)}</p>` : ''}` + li(cs.map(c => cardLi(c, 1)))); });
    P.push(...zhPart(S3, '最後'));
    page('speaking3.html', 'TCF Canada 口說第三題：說看法（給 AI 家教讀）', P); }
  /* 純認單字 */
  { const V = secs.find(x => x.id === 'v'), P = ['<h2>一、請你怎麼帶我</h2>' + li([...ME, '這些是我練聽力和閱讀時查過的字，只要看到或聽到能認得，不用會寫、不用造句。', '一次出五個字，我說中文意思。答錯的過幾題再出一次。', '可以把幾個字放進一句簡單的法文，讓我猜意思。'].map(e))];
    V.groups.forEach((g, i) => P.push(`<h2>${'二三'[i]}、${e(g.name)}</h2>` + li(g.cards.map(c => `<span lang="fr">${e(c.fr)}</span>${c.lem ? `（原形 ${e(c.lem)}）` : ''} ＝ ${e(c.z || '還沒有中文')}`))));
    page('vocab.html', 'TCF Canada 單字：看到要認得（給 AI 家教讀）', P); }
  /* 課堂筆記只放 TCF 老師（Lucas）的（12-17 Owen：「課堂筆記不用全部喔 只需要Lucas」），⛔ 不要再把 french_notes.html 的家教課放進來 */
  { const P = ['<h2>請你怎麼帶我</h2>' + li([...ME, '這是我 TCF 老師上課講的重點。我問考試怎麼準備時，照這裡的說法回答。', '改我的作文或口說時，用這裡的檢查項目。', '可以挑一條考我：先問我記得什麼，再讓我用法文做一句。'].map(e))]; let it = [];
    const out = () => { if (it.length) P.push(li(it.map(e))); it = []; };
    fs.readFileSync(path.join(SRC, 'lucas_notes.md'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').split('\n').forEach(l => { if (/^- /.test(l)) return it.push(l.slice(2)); out(); if (/^### /.test(l)) P.push(`<h3>${e(l.slice(4))}</h3>`); else if (/^## /.test(l)) P.push(`<h2>${e(l.slice(3))}</h2>`); }); out();
    page('lucas.html', 'TCF Canada 老師課堂筆記（給 AI 家教讀）', P); }
  /* 文法資料庫：一章一頁 */
  const CX = new Function(fs.readFileSync(path.join(ROOT, 'codex.js'), 'utf8') + ';return CODEX')(), gram = [];
  const ln = x => (typeof x === 'string' ? e(x) : [x.r ? e(x.r) : '', x.fr ? `<span lang="fr">${e(x.fr)}</span>${x.zh ? ' ＝ ' + e(x.zh) : ''}` : ''].filter(Boolean).join('<br>'));
  CX.forEach(c => {
    page(`grammar-${c.n}.html`, `法文文法第 ${c.n} 章：${c.name}（給 AI 家教讀）`, ['<h2>請你怎麼帶我</h2>' + li([...ME, '編號（例如 5-2-2）是我記文法的位置，提到文法時請帶上編號，不要改編號。', '用這一頁的例句出題。我講得出規則卻答錯，就直接給五句同結構的短練習，不用重講。'].map(e)),
      ...c.sections.flatMap(q => [`<h2>${e(q.n)} ${e(q.name)}（${e(q.fr)}）</h2>`, ...(q.items || []).map(t => `<h3>${e(t.n)} ${e(t.name)}${t.fr ? `（${e(t.fr)}）` : ''}，${e(t.lvl || '')}</h3><p>${e(t.brief || '')}</p>` +
        [['重點', t.pts], ['怎麼用', t.usage], ['例句', (t.ex || []).concat(t.more || [])], ['例外', t.exc]].filter(z => z[1] && z[1].length).map(z => `<p><b>${z[0]}</b></p>` + li(z[1].map(ln))).join(''))])]);
    gram.push([`grammar-${c.n}.html`, `第 ${c.n} 章　${c.name}`, c.sections.map(q => q.name).join('、')]);
  });
  /* 總入口：AI 讀得到全部網址；人用的話每項有一顆複製鈕 */
  const main = [['speaking2.html', '口說第二題', '問問題：怎麼生出一句問句、各種狀況可以問什麼'], ['speaking3.html', '口說第三題', '說看法：結構、連接詞、好處和壞處的句子、範文'], ['writing.html', '寫作', '三題的模板、每一步可以填的字、文法和檢查'], ['lucas.html', '老師課堂筆記', 'TCF 老師講的考試重點、文法、寫作和口說方法'], ['vocab.html', '單字', '聽力和閱讀查過的字，認得就好']];
  const row = ([f, n, d]) => `<a href="${f}">${e(n)}</a>：${e(d)}<br>網址：${BASE}${f}<br><button data-f="${f}" data-n="${e(n)}">複製給 ChatGPT</button>`;
  page('index.html', 'TCF Canada 法文練習總入口（給 AI 家教讀）', ['<p>我是中文母語的法文學習者，正在準備 TCF Canada。請先問我今天要練哪一項，再打開那一頁整頁讀完，照那一頁的「請你怎麼帶我」陪我練。打不開就直接說，不要猜內容。</p>',
    '<h2>考試練習</h2>' + li(main.map(row)), '<h2>文法資料庫</h2>' + li(gram.map(row))],
    /* 複製鈕＝把那一頁全文放進剪貼簿（12-17 Owen：「Chatgpt 口說模式沒辦法直接整理網站內容 最好是一鍵複製要給他的prompt」）；先抓好再等人點，手機才准複製 */
    `<script>var P={};document.querySelectorAll('button').forEach(function(b){fetch(b.dataset.f).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){P[b.dataset.f]=new DOMParser().parseFromString(h.slice(h.indexOf('<main>')).replace(/<\\/(li|p|h1|h2|h3)>|<br>/g,'\\n'),'text/html').body.textContent.replace(/\\n\\s*\\n+/g,'\\n').trim()}).catch(function(){})});document.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;var x=P[b.dataset.f];if(!x){b.textContent='還沒準備好，等一下再按';return}navigator.clipboard.writeText('請照下面的內容陪我練「'+b.dataset.n+'」。需要的內容都在這裡，不用上網。讀完只要回我「準備好了」，等我說開始。\\n\\n'+x).then(function(){b.textContent='複製好了，到 ChatGPT 貼上'},function(){b.textContent='沒有複製成功，再按一次'})})</script>`);
  fs.writeFileSync(path.join(PK, 'ai.json'), JSON.stringify([...main.map(x => ['考試練習', ...x]), ...gram.map(x => ['文法資料庫', ...x])].map(([g, f, n, d]) => ({ g, n, d, t: TXT[f] }))));
  fs.readdirSync(OUT).filter(f => !made.has(f)).forEach(f => fs.unlinkSync(path.join(OUT, f)));
  stat.sort((a, b) => b[1] - a[1]); console.log(`ai/ 寫好了：${stat.length} 頁，最長 ${stat[0][0]} ${Math.round(stat[0][1] / 1000)}K 字元`);
};
if (require.main === module) module.exports();
