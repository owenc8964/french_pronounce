/* 口說二「問句脈絡」資料產生器（2026-12-10）
   來源：assets/tcf/lucas/t2path_items.txt（Claude 依 Lucas 口语T2 問句整理：種類＋開頭＋要問的東西；不進 git）
        assets/tcf/exam/lucas/t2s.js（Lucas 各情境原句，ref「情境.區塊.句」）、assets/tcf/exam/lucas/t2q.js（Lucas 100 問，ref「q.大類.列」）
        assets/tcf/exam_isle/exam_t2_sits.js（考試口說二題目 137 題，給「湊滿練習」用）
        assets/tcf/lucas/t2follow.txt（「接話」：考官回答＋追問，Claude 寫的）
        assets/tcf/lucas/t2path_scenes.txt（每個情境一句白話）
        assets/tcf/lucas/t2frames.txt（脈絡圖每一種問法：想法＋開頭＋一條文法＋例句；例句只能是共用句或 Lucas 原句）
   輸出：assets/tcf/exam/lucas/t2path.js（window.LT2PATH，不進 git）
   開頭模板與組句邏輯在公開的 mock_t2path.js，這裡只打包內容
   用法：node tools/lucas_t2path_build.js  */
const fs = require('fs'), vm = require('vm');
const W = {}; vm.runInNewContext(fs.readFileSync('assets/tcf/exam/lucas/t2s.js', 'utf8'), { window: W });
vm.runInNewContext(fs.readFileSync('assets/tcf/exam/lucas/t2q.js', 'utf8'), { window: W });
const X = {}; vm.runInNewContext(fs.readFileSync('assets/tcf/exam_isle/exam_t2_sits.js', 'utf8') + ';this.S=EXAM_T2_SITS;this.C=EXAM_T2_CATS', X);
const S = W.LT2S.items, Q = W.LT2Q.secs;
const GEN = { title: '通用區塊（任何情境都能套）', cat: '通用', who: 'vous', sides: ['內容和活動', '時間', '地點和交通', '費用', '報名和條件', '人', '設備和文件', '意見和建議'] };
const rows = fs.readFileSync('assets/tcf/lucas/t2path_items.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#'));
const items = rows.map(l => {
  const [t, s, zh, op, th, thz, gn, ref, alt] = l.split('|');
  if (!zh || !op || !th) throw new Error('欄位不足：' + l);
  let p = null;
  if (ref) {
    const r = ref.split('.');
    p = r[0] === 'q' ? Q[+r[1]].rows[+r[2]] : S[+r[0]].sides[+r[1]].pts[+r[2]];
    if (!p) throw new Error('ref 找不到：' + l);
  }
  return { t: t === 'G' ? 'G' : +t, s: +s, zh, op, th, thz, gn: gn || '', luc: p ? p.fr : '', lucz: p ? p.zh : '',
    alt: alt ? { ty: alt.split(':')[0], fr: alt.slice(alt.indexOf(':') + 1) } : null };
});
const topics = {};
items.forEach(it => { if (!topics[it.t]) { if (it.t === 'G') topics.G = GEN; else { const T = S[it.t]; topics[it.t] = { title: T.title, cat: T.cat, who: T.who || '', sides: T.sides.map(d => d.lab) }; } } });
/* 情境白話：你是誰、在問誰（assets/tcf/lucas/t2path_scenes.txt，Claude 寫的） */
fs.readFileSync('assets/tcf/lucas/t2path_scenes.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).forEach(l => { const [t, sc] = l.split('|'); if (!topics[t]) throw new Error('沒有這個情境：' + l); topics[t].scene = sc; });
Object.keys(topics).forEach(t => { if (!topics[t].scene) throw new Error('缺情境白話：' + t); });
/* 考題原文：Lucas 情境就是考題；通用區塊沒有自己的考題，借考場島的「運動老師辦集訓」（內容、時間、地點、費用、報名、人、設備都問得到） */
const GS = X.S.find(x => x[1].includes('(gymnastique, yoga, ping-pong, etc.)')); if (!GS) throw new Error('通用區塊借的考題不見了');
Object.keys(topics).forEach(t => { if (t === 'G') { topics.G.fr = GS[1]; topics.G.zh = '我是運動老師（體操、瑜伽、桌球等）。我下週末要辦一場集訓，你有興趣，問我問題（地點、程度、參加的人等）。'; } else { topics[t].fr = S[t].fr; topics[t].zh = S[t].zh; } if (!topics[t].fr) throw new Error('缺考題：' + t); });
const sits = X.S.map(x => [x[0], x[1], x[2]]);
/* 想問什麼：固定句型（assets/tcf/lucas/t2core.txt）＋每個考題用到哪幾個範疇、換成哪幾個字。組好的句子直接寫進資料；換進去的字用 ‹ › 包起來（畫面標藍） */
const core = {}, idea = [], route = [], nrm = x => x.replace(/’/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const who = fr => /\bami\b|ami\(e\)/i.test(fr) || /(?<![\wÀ-ÿ])(ton|ta|tes|tu)(?![\wÀ-ÿ])|pose-moi/i.test(fr) ? 'tu' : 'vous';
const de = x => x.startsWith('les ') ? 'des ' + x.slice(4) : x.startsWith('le ') ? 'du ' + x.slice(3) : x.startsWith('un') ? "d'" + x : 'de ' + x;
const bare = x => { const n = x.replace(/^les /, ''); return (/^[aeiouyhéèêâîô]/i.test(n) ? "d'" : 'de ') + n; };   /* combien de…／types de… 不加冠詞 */
const fill = (q, k, wd, w) => {
  const get = c => { const x = ((c === 'N' || (c === 'L' && k === 'O')) && wd[k]) || wd[c]; if (!x) throw new Error(`缺字 ${c}（範疇 ${k}）：` + JSON.stringify(wd)); return x; };
  let pl = false;
  const zh = q.z.replace(/\[(\w)\]/g, (m, c) => get(c).zh);
  let fr = q.f.replace(/\{(.*?)\/(.*?)\}/g, w === 'tu' ? '$2' : '$1').replace(/\[(de )?(\w)\]/g, (m, d, c) => { const x = get(c).fr; if (/^les /.test(x)) pl = true;
    return '‹' + (!d ? x : 'GB'.includes(c) ? bare(x) : de(x)) + '›'; }).replace(/\(nt\)/g, () => pl ? 'nt' : '');
  if (w === 'tu') fr = fr.replace(/votre voyage/, 'ton voyage');
  return { z: zh, fr };
};
/* 句子編號（C0、P2…）＝固定門牌，每題共用同一個 → 熟練度跨題累計。x＝撤掉的句子，位置留著 */
const one = (id, wd, w, st) => { const q = core[id[0]] && core[id[0]].q[+id.slice(1)]; if (!q || !q.f) throw new Error('沒有這一句：' + id); return { id, ...fill({ z: q.z, f: q.f.replace(/<(.*?)\/(.*?)>/g, st ? '$1' : '$2') }, id[0], wd, w) }; };
const words = ws => { const wd = {}; ws.filter(Boolean).forEach(x => { const [c, v] = x.split('='); if (v === '-') return; const [fr, zh] = v.split(':'); if (!zh) throw new Error('字少中文：' + x); wd[c] = { fr, zh }; }); return wd; };
const luc = {};
fs.readFileSync('assets/tcf/lucas/t2core.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).forEach(l => {
  if (l[0] === '!') { const [n, k] = l.slice(1).trim().split('|'); route.push({ n, k: [...k] }); return; }
  if (l[0] !== '@' && l[0] !== '&') { const [k, n, ...q] = l.split('|'); if (core[k] || !q.length) throw new Error('範疇格式錯：' + l); core[k] = { n, q: q.map(x => { const [z, f] = x.split('='); return { z, f }; }) }; return; }
  const [hd, ...ws] = l.slice(1).split('|'), [i0, ...tk] = hd.trim().split(/ +/), st = i0.endsWith('*'), i = i0.replace('*', ''), wd = words(ws);
  if (l[0] === '&') { const T = S.find(t => t.id === i); if (!T) throw new Error('沒有這個情境：' + l); const w = T.who || who(T.fr); luc[i] = tk.map(id => one(id, wd, w, st)); return; }
  if (!X.S[+i] || idea[+i] !== undefined) throw new Error('考題編號錯：' + l);
  if (tk[0] === '-') { idea[+i] = null; return; }
  const no = tk.filter(t => t[0] === '-').map(t => t.slice(1)), w = who(X.S[+i][1]), ids = [];
  tk.filter(t => t[0] !== '-').forEach(t => { if (t[0] === '+') ids.push(t.slice(1)); else { if (!core[t]) throw new Error('範疇代號錯：' + l); core[t].q.forEach((q, j) => { if (q.f) ids.push(t + j); }); } });
  const use = [...new Set(ids)].filter(x => !no.includes(x)), ks = [...new Set(use.map(x => x[0]))];
  const bl = ks.map(k => ({ k, q: use.filter(x => x[0] === k).sort().map(x => one(x, wd, w, st)) }));
  const used = bl.flatMap(b => b.q).map(q => q.fr).join(' '), wl = []; Object.entries(wd).forEach(([c, x]) => { if (c !== 'p' && !wl.some(y => y[0] === x.fr) && used.includes(x.fr.replace(/^(les |le )/, ''))) wl.push([x.fr, x.zh]); });
  idea[+i] = { b: bl, w: wl };
});
{ const r = route.flatMap(s => s.k); if (new Set(r).size !== r.length || r.length !== Object.keys(core).length || r.some(k => !core[k])) throw new Error('每個範疇要剛好在一站'); }
X.S.forEach((x, i) => { if (idea[i] === undefined) throw new Error('考題缺範疇：' + i + ' ' + x[2]); });
/* 每句出現在幾題（重複率），順便當「先看一遍」的排序依據 */
const cnt = {}; idea.filter(Boolean).forEach(x => x.b.forEach(b => b.q.forEach(q => cnt[q.id] = (cnt[q.id] || 0) + 1))); Object.values(luc).forEach(x => x.forEach(q => cnt[q.id] = (cnt[q.id] || 0) + 1));
/* 「先看一遍」的例子 */
{ const EX = { N: { fr: 'le film', zh: '電影' }, L: { fr: 'le restaurant', zh: '餐廳' }, G: { fr: 'les participants', zh: '參加的人' }, B: { fr: 'les cours', zh: '課' }, J: { fr: "l'appartement", zh: '公寓' }, p: { fr: 'la', zh: '它' } };
  const CAR = { fr: 'la voiture', zh: '車' }, BED = { fr: 'le canapé', zh: '沙發' };
  Object.keys(core).forEach(k => { core[k] = { n: core[k].n, q: core[k].q.map((q, j) => q.f ? { ...one(k + j, k === 'a' ? { ...EX, N: CAR } : k === 'c' ? { ...EX, N: BED } : EX, 'vous', k === 'O' && j < 2), c: cnt[k + j] || 0 } : null).filter(Boolean) }; });
  const all = Object.values(core).flatMap(c => c.q); console.log('關鍵句', all.length, all.map(q => q.id + ':' + q.c).join(' ')); const z = all.filter(q => !q.c); if (z.length) throw new Error('沒有用到的句子：' + z.map(q => q.id)); }
/* 題型分類（assets/tcf/lucas/t2types.txt）：同一類＝固定問同一組句子。q＝這類的固定句，字取自這一類第一個有這句的考題 */
const types = fs.readFileSync('assets/tcf/lucas/t2types.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => {
  const [n, sub, ks, a, b] = l.split('|'), f = x => x.split(' ').filter(Boolean), sit = f(a).map(i => 'L' + S[+i].id).concat(f(b).map(Number));
  const of = i => typeof i === 'number' ? (idea[i] || { b: [] }).b.flatMap(x => x.q) : luc[i.slice(1)] || [];
  const all = f(b).map(Number).concat(sit).flatMap(of), q = f(ks).map(k => { const x = all.find(y => y.id === k); if (!x) throw new Error(`「${n}」這類沒有題目用到 ${k}`); return x; });
  sit.forEach(i => { if (!of(i).length) throw new Error('這題沒有問句，不能分類：' + i); });
  return { n, sub, q, sit };
});
{ const a = types.flatMap(t => t.sit), need = S.map(t => 'L' + t.id).concat(idea.map((x, i) => x ? i : null).filter(x => x !== null)); const miss = need.filter(i => !a.includes(i)), dup = a.filter((x, i) => a.indexOf(x) !== i); if (miss.length || dup.length) throw new Error('分類漏了／重複：' + miss + '／' + dup); }
console.log('題型', types.map(t => t.n + ' ' + t.sit.length).join('、'));
/* 脈絡圖的問法（assets/tcf/lucas/t2frames.txt）：一個想法一個開頭。m＝法文帶記號（[ ] 可以換的、< > 也算開頭） */
const frames = {}, home = {};
{ const all = Object.fromEntries(Object.values(core).flatMap(c => c.q).map(q => [q.id, q])), plain = x => nrm(x.replace(/[‹›[\]<>]/g, ''));
  const part = x => x.split('?').map(y => nrm(y)).filter(Boolean), src = new Set(S.flatMap(T => T.sides.flatMap(d => d.pts.map(p => p.fr))).concat(Q.flatMap(c => c.rows.map(r => r.fr))).flatMap(part));
  let T = null, F = null;
  fs.readFileSync('assets/tcf/lucas/t2frames.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).forEach(l => {
    if (l[0] === '=') { T = frames[l.slice(1).trim()] = []; return; }
    if (l[0] === '>') { const [want, open, rule] = l.slice(1).split('|'); if (!rule) throw new Error('問法缺文法：' + l); T.push(F = { want, open, rule, q: [] }); return; }
    if (l[0] === '*') { T.push(F = { whole: 1, rule: l.slice(1), q: [] }); return; }
    const [i0, m, z] = l.split('|'), id = i0.replace('+', '');
    if (!F.whole && !/\[.+\]/.test(m)) throw new Error('沒標可以換的部分：' + l);
    if (id === '~') { const miss = part(plain(m)).filter(x => !src.has(x)); if (!z || miss.length) throw new Error('不是 Lucas 的原句：' + l); F.q.push({ m, z }); return; }
    if (!all[id] || plain(all[id].fr) !== plain(m)) throw new Error('跟共用句對不上：' + l + '／' + (all[id] || {}).fr);
    if (i0[0] !== '+') { if (home[id]) throw new Error('共用句放了兩個家：' + id); home[id] = 1; }
    F.q.push({ id, m, z: all[id].z, c: all[id].c });
  });
  const miss = Object.keys(all).filter(k => !home[k]); if (miss.length) throw new Error('共用句沒放進任何問法：' + miss);
  console.log('問法', Object.entries(frames).map(([k, f]) => k + ' ' + f.filter(x => !x.whole).length).join('、')); }
/* 「你問的」只能用脈絡圖教的開頭（t2frames.txt 的開頭，12-14 Owen：「好，一起換」） */
const OPEN = /^(Quel(le)?s? (est|sont) |Comment (est|sont) |Comment ça se passe, |Comment puis-je aller |Comment ((bien|les|se) )*[a-zéè]+(er|ir|re)(?= )|Où se trouve |Où peut-on |Quand est-ce qu|À quelle heure (?!est-ce)|Qui (est|sont) |Pourquoi [\wÀ-ÿ]+-(tu|vous) |Y a-t-il |Pouvez-vous |Peux-tu |Peut-on |Est-ce qu(?!['’]il y a|['’]on peut)|Combien de temps (faut-il pour|prend) |Combien de .+ y a-t-il |À quelle distance est )/;
/* 接話：你問 → 考官回答 → 追問（assets/tcf/lucas/t2follow.txt，全部 Claude 寫的） */
const follow = fs.readFileSync('assets/tcf/lucas/t2follow.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => {
  const [t, q, a, az, mv, f, fz, foc, rx, k, qz] = l.split('|');
  if (!f || !/^[A-E]$/.test(mv)) throw new Error('接話欄位錯：' + l);
  if (!OPEN.test(q)) throw new Error('「你問的」不是脈絡圖教的開頭：' + l);
  if (foc && !a.includes(foc)) throw new Error('抓的字不在回答裡：' + l);
  const RX = ["Ah d'accord.", 'Je vois.', 'Super !', "C'est pratique !", 'Ah bon ?'];
  if (mv === 'E' ? rx : !RX.includes(rx)) throw new Error('反應詞錯（E 留空，其他要是五個之一）：' + l);
  return { t: +t, q, a, az, mv, f, fz, foc: foc || '', rx: rx || '', ...(k ? { k } : {}), ...(qz ? { qz } : {}) };
});
fs.writeFileSync('assets/tcf/exam/lucas/t2path.js', '/* 自動產生（tools/lucas_t2path_build.js），不進 git */\nwindow.LT2PATH = ' + JSON.stringify({ topics, items, sits, sitCats: X.C, follow, core, idea, luc, route, types, frames }) + ';\n');
const c = {}; items.forEach(i => c[i.t] = (c[i.t] || 0) + 1);
console.log('follow', follow.length, 'items', items.length, 'sits', sits.length, JSON.stringify(c));
