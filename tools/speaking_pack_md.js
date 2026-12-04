/* 產生 assets/tcf/exam/口說練習包_給ChatGPT.md（12-04 Owen：「整理一個口說 md 檔，讓我轉交給 ChatGPT 陪我練第二第三題」）。用法：node tools/speaking_pack_md.js（在專案根目錄跑） */
const fs=require('fs'),R=process.cwd();
global.window={};for(const f of ['t2s','t3','t3x'])require(R+'/assets/tcf/exam/lucas/'+f+'.js');
const t2src=fs.readFileSync(R+'/assets/tcf/exam_isle/exam_t2_sits.js','utf8');
const t2=eval(t2src.replace(/var EXAM_T2_CATS=/,'global.CATS=').replace(/var EXAM_T2_SITS=/,'global.SITS=')+';({cats:global.CATS,sits:global.SITS})');
const t3src=fs.readFileSync(R+'/assets/tcf/exam_isle/exam_t3_data.js','utf8');
const T3=eval('('+t3src.replace(/^[\s\S]*?var EXAM_T3=/,'').trim().replace(/;\s*$/,'')+')');
const L2=window.LT2S.items, L3=window.LT3.items, U=window.LT3X.univ;
const single=new Set(L3.filter(x=>x.intro||/單一/.test(x.note||'')).map(x=>x.fr));
const isSingle=f=>single.has(f)||/(préférez|préférence|entre .* et |^pourquoi|le plus important|la plus prioritaire|quel problème|quel est le type|ou les citoyens)/i.test(f);
let o=[];const P=s=>o.push(s);
P(`# TCF Canada 口說練習包（第二題、第三題）— 給 ChatGPT 的說明

> 這份檔案是我（Owen）準備 **TCF Canada 口說**用的。請你當我的**考官＋教練**，陪我練第二題（Tâche 2）和第三題（Tâche 3）。
> 我的目標：口說 **NCLC 7（大約 10/20 分以上）**。考試日期 2027-04-18。程度約 A2→B1，聽力比較弱。
> 素材來源：我的老師 Lucas 的課程講義（第二題 23 個情境＋推薦問句、第三題 25 題範例）、我自己整理的考古題庫。

---

## 一、請你怎麼陪我練（規則）

**語言**
- 對話全程用**法文**（你演考官）。說明、回饋用**繁體中文**（台灣用語）。⛔ 不要用簡體、不要用英文解釋。
- 考官說話速度：一開始**稍慢、清楚**；我說「正常速度」就改成正常考試語速。

**流程**
1. 我說「第二題」或「第三題」，你就**從下面題庫隨機挑一題**（我也可能自己指定）。
2. 照真實考試的方式出題、計時（見第二、三節）。
3. 練習中**不要打斷我糾錯**。全部結束後再給回饋。
4. 我說「下一題」就換題；我說「這題跳過」就直接換，不用問原因。

**回饋格式（每次練完）**
1. **一句總評**：這次最好的地方。
2. **錯誤清單**（最多 5 個，挑最影響分數的）：我說的原句 → 改正 → 錯誤類型（陰陽性／動詞變位／時態／介係詞／問句結構／用字…）。
   ⚠️ **只修正我說的句子，不要幫我改內容、不要整段重寫成你的版本**。我的想法要是我自己的。
3. **一個下次要注意的重點**（只要一個）。
4. 第二題另外告訴我：我問了幾個問題、分了幾個區塊、tu/vous 有沒有一致。
5. 第三題另外告訴我：架構有沒有清楚（開頭／兩邊或三點／結尾）、時間有沒有講滿、追問有沒有接住。
- ⛔ 不要給我分母式的打擊（像「20 個錯誤」）；⛔ 不要給長篇範文要我背。

**我的弱點（請特別注意）**
- 陰陽性常錯：錯的時候請把冠詞＋名詞整塊給我（例如 *une voiture*），不要講規則。
- 聽力弱：第三題追問如果我說 *Pardon, vous pouvez répéter ?*，請**放慢**再說一次，換簡單一點的說法。

---

## 二、第二題（Tâche 2・interaction）

**真實考法**（Lucas 上課講的）
- 考官給一張情境卡 → 我有 **2 分鐘準備**（可以寫關鍵字）→ **3 分 30 秒**我問問題、你回答。
- 我演情境裡的人、你演對方（店員、朋友、同事…）。**你的回答要短、自然、可以帶一點新資訊**，讓我能接著問。
- 好的表現：**分區塊問**（一塊問完再換，例如旅遊：景點→交通→住宿→餐廳），每塊 2–4 句，總共 10–12 個問題；對朋友用 *tu*、對店員/仲介用 *vous*，整場不換。
- 這是日常聊天，不需要高級句型，自然流暢最重要。

**請你這樣跑**
1. 用法文唸出情境（附一行中文大意），然後說「準備 2 分鐘，好了跟我說」。
2. 我說好了就開始，你只回答、不主動帶話題；3 分 30 秒到了（或我問了大約 12 題）就結束。
3. 回饋時，可以拿下面 Lucas 的推薦問句跟我**對照**：我漏了哪個區塊。

### A. Lucas 的 23 個情境（附他推薦的問句）
`);
for(const it of L2){
  P(`\n#### ${it.cat}｜${it.title}${it.who?`（用 ${it.who}）`:''}\n> ${it.fr}\n>\n> 中文：${it.zh}\n`);
  for(const s of it.sides){P(`- **${s.lab}**`);for(const p of s.pts)P(`  - ${p.fr}`);}
}
P(`\n### B. 考古題庫的其他情境（${t2.sits.length} 題，只有情境，沒有推薦問句）\n`);
const byc={};t2.sits.forEach(s=>(byc[s[0]]=byc[s[0]]||[]).push(s));
for(const c in byc){P(`\n**${t2.cats[c]||c}**\n`);byc[c].forEach((s,i)=>P(`${i+1}. ${s[1]}　（${s[2]}）`));}

P(`
---

## 三、第三題（Tâche 3・expression d'un point de vue）

**真實考法**（Lucas 上課講的）
- 考官**唸出題目**（沒有紙、沒有準備時間）→ 我講 **4 分 30 秒**表達觀點。
- 考官**中途可能追問**（最多大約 3 題）：我要聽懂、簡短回答一兩句，再回到我的架構。
- 4 分半要**講滿**；結尾被時間切掉沒關係。語速快、架構清楚比句子漂亮重要。

**請你這樣跑**
1. 用法文唸題目（不要先給中文；我說「中文」才給）。
2. 我講的時候你不插話；大約講到 2 分鐘、3 分半的時候各追問一題（短、跟我講的內容有關）。
3. 4 分 30 秒到了就結束，給回饋。

**兩種題型、兩套架構**
1. **是非題／看法題**（大多數題目：「…好不好？」「適合所有人嗎？」「你怎麼看？」）→ **正反兩面＋我的立場**
2. **選一邊的題目**（二選一、問為什麼、問哪個最重要）→ Lucas 說這種**不適合正反兩面，選一邊講三點**

**我在背的萬用句**（你不用教我新的，聽我有沒有用出來就好）

第一套（正反兩面）
- 開頭：*Dans la société actuelle, ce phénomène a déclenché de vifs débats.*　或　*Aujourd'hui, … est de plus en plus courant.*
- *Cependant, on peut se demander si …*（把題目改成直述句；si + il → s'il）
- *Certains affirment que …, tandis que d'autres pensent au contraire que …*
- *De mon point de vue, …*
- 中間：*D'un côté, …*（正方兩點）*Mais de l'autre côté, …*（反方兩點）；每點＝論點＋說明＋例子
- 結尾：*En conclusion, bien que …（虛擬式）, de mon point de vue, …*　或　*En conclusion, je pense qu'il faut s'adapter selon la situation.*

第二套（選一邊、三點）
- 開頭：第一句就直接回答（例：*La protection de l'environnement est le problème mondial le plus important aujourd'hui.*）
- *De mon point de vue, …*
- *Tout d'abord, … Ensuite, … Enfin, …*
- 結尾：*En conclusion, …*＋*Il faudrait donc …*

Lucas 表上其他的串聯句：${U.flatMap(s=>s.rows.map(r=>'*'+r.fr+'*')).filter(x=>!/société actuelle|Certains affirment|mon point|Tout d|D’un côté|bien que|Il faudrait/.test(x)).join('、')}

### A. Lucas 的 25 題（附他的論點，可以拿來對照我漏了什麼）
`);
for(const it of L3){
  P(`\n#### ${it.cat}｜${it.fr}\n中文：${it.zh}${it.note?`\n\n⚠️ Lucas：${it.note}`:''}${it.intro?`\n\n開頭示範：*${it.intro}*`:''}\n`);
  for(const s of it.sides){P(`- **${s.lab}${s.claim?'：'+s.claim:''}**`);for(const p of s.pts)P(`  - ${p.fr}（${p.zh}）`);}
}
const lf=new Set(L3.map(x=>x.fr));
const rest=T3.filter(x=>!lf.has(x.fr));
P(`\n### B. 考古題庫（${rest.length} 題，只有題目）\n\n標 🔀 的是「選一邊、講三點」型（第二套架構）；其他用第一套。\n`);
rest.forEach((x,i)=>P(`${i+1}. ${isSingle(x.fr)?'🔀 ':''}${x.fr}　（${x.zh||x.t||''}）`));
P(`\n---\n\n_整理日期：2026-12-04。法文句子都來自 Lucas 的講義、考古題庫，或我自己寫的句子；中文說明由 Claude 整理。_\n`);
fs.writeFileSync(R+'/assets/tcf/exam/口說練習包_給ChatGPT.md',o.join('\n'));
console.log('L2',L2.length,'T2bank',t2.sits.length,'L3',L3.length,'T3rest',rest.length,'single',rest.filter(x=>isSingle(x.fr)).length);
