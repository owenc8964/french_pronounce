/* 口說二「問句脈絡」資料產生器（2026-12-10）
   來源：assets/tcf/lucas/t2path_items.txt（Claude 依 Lucas 口语T2 問句整理：種類＋開頭＋要問的東西；不進 git）
        assets/tcf/exam/lucas/t2s.js（Lucas 各情境原句，ref「情境.區塊.句」）、assets/tcf/exam/lucas/t2q.js（Lucas 100 問，ref「q.大類.列」）
        assets/tcf/exam_isle/exam_t2_sits.js（考試口說二題目 137 題，給「湊滿練習」用）
        assets/tcf/lucas/t2follow.txt（「接話」：考官回答＋追問，Claude 寫的）
        assets/tcf/lucas/t2path_scenes.txt（每個情境一句白話）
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
fs.readFileSync('assets/tcf/lucas/t2core.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).forEach(l => {
  if (l[0] === '!') { const [n, k] = l.slice(1).trim().split('|'); route.push({ n, k: [...k] }); return; }
  if (l[0] !== '@') { const [k, n, ...q] = l.split('|'); if (core[k] || !q.length) throw new Error('範疇格式錯：' + l); core[k] = { n, q: q.map(x => { const [z, f] = x.split('='); return { z, f }; }) }; return; }
  const [hd, ...ws] = l.slice(1).split('|'), [i, ...k0] = hd.trim().split(/ +/), ks = k0.filter(k => k === '-' || k[0] !== '-'), no = k0.filter(k => k.length > 1).map(k => k.slice(1)); if (!X.S[+i] || idea[+i] !== undefined) throw new Error('考題編號錯：' + l);
  if (ks[0] === '-') { idea[+i] = null; return; }
  if (new Set(ks).size !== ks.length || ks.some(k => !core[k])) throw new Error('範疇代號錯：' + l);
  if (!ks.includes('C')) ks.push('C');   /* 每題都收在「請教對方」 */
  const wd = {}, w = who(X.S[+i][1]); ws.filter(Boolean).forEach(x => { const [c, v] = x.split('='); if (v === '-') { wd[c] = '-'; return; } const [fr, zh] = v.split(':'); if (!zh) throw new Error('字少中文：' + l); wd[c] = { fr, zh }; });
  const bl = ks.map(k => ({ k, q: core[k].q.map((q, j) => ({ id: k + j, q })).filter(x => !no.includes(x.id) && !(wd.M === '-' && x.q.f.includes('[M]'))).map(x => ({ id: x.id, ...fill(x.q, k, wd, w) })) }));
  const used = bl.flatMap(b => b.q).map(q => q.fr).join(' '), wl = []; Object.values(wd).forEach(x => { if (x !== '-' && !wl.some(y => y[0] === x.fr) && used.includes(x.fr.replace(/^(les |le )/, ''))) wl.push([x.fr, x.zh]); });
  idea[+i] = { b: bl, w: wl };
});
{ const r = route.flatMap(s => s.k); if (new Set(r).size !== r.length || r.length !== Object.keys(core).length || r.some(k => !core[k])) throw new Error('每個範疇要剛好在一站'); }
X.S.forEach((x, i) => { if (idea[i] === undefined) throw new Error('考題缺範疇：' + i + ' ' + x[2]); });
/* 「先看一遍」的例子：報名課程那題的字；沒用到的範疇各補一個 */
{ const EX = { N: { fr: 'le cours', zh: '課程' }, L: { fr: 'la salle de cours', zh: '教室' }, V: { fr: "s'inscrire au cours", zh: '報名課程' }, G: { fr: 'les participants', zh: '參加的人' }, M: { fr: 'le professeur', zh: '老師' }, B: { fr: 'les cours', zh: '課' },
    H: { fr: "l'appartement", zh: '公寓' }, J: { fr: "l'appartement", zh: '公寓' }, a: { fr: 'la voiture', zh: '車' }, Y: { fr: 'le film', zh: '電影' }, O: { fr: 'le cours', zh: '課程' } };
  Object.keys(core).forEach(k => { core[k] = { n: core[k].n, q: core[k].q.map(q => fill(q, k, EX, 'vous')) }; }); console.log('句型', Object.values(core).flatMap(c => c.q).length); }
/* 接話：你問 → 考官回答 → 追問（assets/tcf/lucas/t2follow.txt，全部 Claude 寫的） */
const follow = fs.readFileSync('assets/tcf/lucas/t2follow.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => {
  const [t, q, a, az, mv, f, fz, foc, rx] = l.split('|');
  if (!f || !/^[A-E]$/.test(mv)) throw new Error('接話欄位錯：' + l);
  if (foc && !a.includes(foc)) throw new Error('抓的字不在回答裡：' + l);
  const RX = ["Ah d'accord.", 'Je vois.', 'Super !', "C'est pratique !", 'Ah bon ?'];
  if (mv === 'E' ? rx : !RX.includes(rx)) throw new Error('反應詞錯（E 留空，其他要是五個之一）：' + l);
  return { t: +t, q, a, az, mv, f, fz, foc: foc || '', rx: rx || '' };
});
fs.writeFileSync('assets/tcf/exam/lucas/t2path.js', '/* 自動產生（tools/lucas_t2path_build.js），不進 git */\nwindow.LT2PATH = ' + JSON.stringify({ topics, items, sits, sitCats: X.C, follow, core, idea, route }) + ';\n');
const c = {}; items.forEach(i => c[i.t] = (c[i.t] || 0) + 1);
console.log('follow', follow.length, 'items', items.length, 'sits', sits.length, JSON.stringify(c));
