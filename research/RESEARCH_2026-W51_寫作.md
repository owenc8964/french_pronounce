# RESEARCH 2026-W51 — ✍️ 寫作 Expression écrite

> 每週輪替研究。ISO 週 51 → 51 % 4 = 3 → ✍️ 寫作。
> 上兩輪寫作是 **2026-W39**（找到 H 修訂循環家族）與 **2026-W47**（找到 N 用法查證／語料驅動家族）。
> 本檔**不重複** W39 的 WCF 統合分析（Kang & Han／Chen & Renandya／Scherer 2024）、Truscott vs Ferris、DWCF 操作定義，
> 也不重複 W47 的 DDL 三個統合分析、Reverso／Le Migou 工具盤點、「三個問號」實驗，
> 以及 `2026-09-06_SOLO_B_一個人怎麼練寫.md`、`2026-09-04_範文水準與評分標準.md`、11-05～11-08 四份寫作專題。

---

## ⚠️ 本週的證據等級（先講限制）

- 🟢 **全檔都是檢索摘要層級，一篇原文都沒讀到。**
  這個 session 的環境（`Ielts CLB9`）網路設定是 `network.type: limited` ＋ **`allowed_hosts: []`**，
  本週實測 `WebFetch` 對 `journals.sagepub.com`／`www.sciencedirect.com`／`files.eric.ed.gov`／
  `onlinelibrary.wiley.com`／`jalt-publications.org` 全部 `ENOTFOUND`。
  → ⚠️ 這跟 11-06／11-07 那幾份「逐頁讀了 PDF」的檔案**不是同一個證據等級**，引用時要分開看。
  → **這是連續第三輪寫作研究（W39／W47／W51）因為同一個原因讀不到原文。**
    要恢復，Owen 要在環境設定的 Network access 把學術站加進 Allowed domains
    （至少 `journals.sagepub.com`、`www.sciencedirect.com`、`files.eric.ed.gov`、
     `link.springer.com`、`onlinelibrary.wiley.com`、`www.tandfonline.com`、`hal.science`）。
- 🔴 本週**刻意沒用**的數字：某第三方頁面說 Brown 等的貝氏統合分析有「524 個組內 d、262 個組間、中期 0.5586」，
  **出處與頁面來歷都不明** → ⛔ 只記在衝突欄，不當依據。
- 🔴 `g = 0.907`（範文統合分析）只在 ResearchGate 的摘要副本看到，**ScienceDirect 原頁被擋** → ⛔ 用前要對原文。

三級標記沿用：🟢 摘要層級／🟡 二手（部落格・備考站・出版社）／🔴 待驗證。

---

## 1. 這週查到什麼

> 掃全景的問法（照研究法鐵律，先問對立家族）：
> **「要把一句法文學對，全世界有哪些互相對立的『證據型態』可以餵給學習者？」**
> 掃出兩種，而且語言學界自己就給了名字：
> - **負向證據（negative evidence）**＝有人告訴你「這裡錯了」——WCF、錯誤代碼、糾錯。⭐ 這就是 repo 的 **H 家族**。
> - ⭐⭐ **正向證據（positive evidence）**＝**沒有人標任何錯**，只給你一個「同樣意思的正確版本」，
>   由你自己去做差異偵測——**範文（model texts）** 與 **重寫對照（reformulation）**。
>
> ⭐ 第二種在這個 repo 的**十七個家族裡完全沒有**。本週主線就是它。
> （⚠️ 它跟 N 不一樣：N 是「你帶問題去問語料的分布」，R 是「有人把你的整段重寫一遍，你自己找差別」。）

### 1A. 研究證據（有實證、有樣本數的）

#### ⭐⭐ ① 這個構念有正式名字，而且已經被系統性回顧過了 — Cao & Mao 🟢

**Cao, Z. & Mao, Z.（RELC Journal 55(1), 209–218）**，〈Studies on Positive Evidence Feedback in Second Language Writing: Status Quo and Implications〉。
⚠️ **引用年份有兩種**：線上首發 2022-01，期刊號 2024-04，所以文獻裡 Cao & Mao (2022) 與 (2024) 指的是同一篇。

- 回顧 **23 篇**關於 **reformulation 與 model texts 當 PEF（Positive Evidence Feedback）** 的研究
- 分三條線：① reformulation 的 noticing 與納入 ② model 的 noticing 與納入 ③ PEF 對 L2 寫作的效果
- ⭐⭐ 作者的主張直接對上 W39 的核心發現：**「語言準確度只是 L2 寫作教學的一小部分」**，
  並建議未來研究 PEF 對**內容與組織**的價值。
  → 這正好是 W39 的 Scherer, Graham & Busse (2024) 留下的洞：
    **只給表層回饋，對外語（FL）學習者的深層表現是 −0.23**。
    ⭐ **PEF 是結構上的那個補位——它買的東西剛好就是表層回饋買不到的那一塊。**

⚠️ **侷限**：是**系統性回顧不是統合分析**，⛔ 查不到 pooled 效果量；23 篇的程度分布、語言分布全未查到；摘要層級。

---

#### ⭐⭐ ② 範文當回饋的統合分析：g = 0.907 🟢🔴

〈Model texts as a form of feedback in second language writing: A meta-analysis〉，***System* 139（2026-06）**。

| 項目 | 值 |
|---|---|
| 整體效果量 | **g = 0.907**（作者自稱 medium-to-large） |
| 顯著調節變項 | **學習者程度**、教育階段、**寫作體裁**、**模式（mode）** |
| 收錄篇數／總人數 | ⛔ **查不到** |

⚠️⚠️ **這一條的證據等級最弱但數字最大，要特別小心**：
`g = 0.907` 只出現在 ResearchGate 的摘要副本，ScienceDirect 原頁被擋 → 🔴 **用前必須對原文**。
⛔ 在對過之前，不要把這個數字寫進系統的任何說明文字。

📌 它補上的洞：repo 在 `2026-10-22_超強學習者_給Owen的應用.md` 把「寫→對照範文→改」這條標成
**「效果大小未查證」**。本週終於有一個 pooled 數字了，⚠️ 但它自己也還沒驗證。

---

#### ⭐ ③ 重寫（reformulation）的 2026 系統性回顧，而且它點名了 AI 這一支 🟢

〈A systematic review of human- and emerging AI-generated reformulation in L2 writing〉，
*Asian-Pacific Journal of Second and Foreign Language Education*（2026，PRISMA）。

- **26 篇**實證研究，檢索到 **2026-01-13**
- ⭐ 定義了三階段任務：**composing（自己先寫）→ comparing（對照）→ rewriting（重寫）**
- ⭐⭐ **AI 版幾乎是空白**：整個 26 篇裡 AI 生成的重寫只有**兩篇學習者導向研究＋兩篇語料／回饋導向研究**
- 作者的結論帶一個警告：要幫學習者**批判性地評估 AI 的重寫版 vs 自己的草稿**，教師中介仍然重要

⚠️ **侷限**：回顧不是統合分析、無 pooled 效果量；「26 篇」只對過摘要。

⭐ **對 Owen 的意義**：三階段裡的 **comparing 是獨立的一步**。
這一條本身就夠判系統的病了——見第 4 節缺口 1。

---

#### ⚠️ ④ 正向證據買到的是詞彙與內容，**不是準確度**（四個來源同向，衝突要並陳）🟢

| 來源 | 樣本 | 說了什麼 |
|---|---|---|
| **Coyle & Roca de Larios (2014, SSLA)** | 11–12 歲西班牙 EFL 配對 | ⭐ **糾錯在修訂的語言可接受度與可理解度上勝過範文**；範文組注意到並寫進去的主要是**詞彙**，糾錯組注意到的是**文法** |
| 範文系統性回顧（2025，25 篇） | 25 篇 | 範文「特別有效的是**詞彙與內容**」 |
| **Hamano-Bunce (2025, *LTR*)** | 未查到 | **comparator texts 在詞彙 noticing 上勝過 direct WCF** |
| 另一篇回顧（轉述） | — | models／reformulations 在**書面準確度**上**不如**教師 direct WCF |

⭐⭐ **正確的讀法不是「誰比較好」，是「兩種回饋買的東西不一樣」**：
- **負向證據（H）→ 文法與準確度**
- **正向證據（R）→ 詞彙、內容、組織**

⇒ ⛔ **不要拿 R 去取代 H**，也 ⛔ 不要以為加了 R 準確度就會漲。
⇒ ⭐ 這跟 W39 的 Scherer「**併用**」那一列（深層 0.54 ＋ 表層 0.36）是同一個答案從另一邊走到的。

---

#### ⚠️⚠️ ⑤ 本週最重要的衝突：A2 到底受益還是受害，兩個文獻方向相反 🟢

**這一條決定 Owen 現在該不該用這個家族，所以兩邊都寫。**

**(a) noticing 那一側說：程度越低，拿到的越少**
- **Kang (2020, *System* 89:102196)**：實驗組對照**兩篇**範文、控制組（**n = 20**）只做自我訂正。
  學習者初期主要注意到的是**詞彙**問題；⭐ **程度越高，注意到並寫進去的特徵越多**；
  程度低的偏向只注意**表層**特徵。
- 另有研究：**guided noticing 的學習者，以及語言分析能力（LAA）高的學習者，能從範文萃取更多資訊**。

**(b) 認知負荷那一側說：新手受益「最多」**
- **worked example effect**：研讀範例對**新手**比自己解題有效；
  **expertise reversal effect**：知識累積後優勢縮小甚至反轉（機制＝冗餘效應）。
- 寫作側有直接證據：**Nückles, Hübner, Dümer & Renkl (2010)** 在「學習日誌寫作技能」上找到 expertise reversal。
- ⚠️ 但 *Contemporary Educational Psychology* (2012) 的法律案例推理研究：**新手與進階都有 worked example 效果、沒有反轉**
  ⇒ 可能取決於**任務結構化程度**（寫作是低結構任務）。

**(c) ⭐ 法文側唯一一篇（而且它就掛在 worked example 底下）**
- **HAL hal-04902095**〈S'appuyer sur des modèles de textes pour enseigner la production écrite en langue seconde : quel guidage didactique ?〉
  - **N = 123**，法國海外高中（lycée français à l'étranger）
  - 比較「**主動研讀同體裁範文**」vs「**直接教該體裁的特徵**」→ 量化與質性分析都**支持範文**
  - ⭐ 明確掛在**認知負荷理論的 worked example effect** 底下，並自己提到 **expertise reversal** 當警示
  - ⚠️ **侷限**：中學生不是成人；在法語學校環境（不是台灣的 FL 情境）；效果量未查到

**(d) ⚠️ 相反方向的一條**：一篇幼齡低程度 EFL 研究發現 **LAA 高低兩組在「注意到的問題總量」上無顯著差**
（⚠️ LAA 是學習者性向，不是 CEFR 程度，⛔ 不能直接當程度的證據）。

> ### ⭐ 我對這個衝突的假說（⚠️ 無直接支持，標成假說）
> **兩邊量的不是同一件事。**
> - worked example 量的是「**下一題做得怎麼樣**」——範例當**研讀材料**，不需要你先有產出。
> - noticing 量的是「**你自己比對後報告注意到什麼**」——它要求你**先有一個可以拿來比的草稿**，
>   而且把**差異偵測這件事整包丟給學習者**。
>
> ⇒ **卡住 A2 的不是「看範文」，是「自己找差別」那一步。**
> ⇒ 操作上的推論：**A2 要把 comparing 這一步指路化（guided noticing）——
>    明講「去比第幾句的哪一個東西」，⛔ 不要指望自由比對。**
>    （旁證：上面 (a) 最後一行，guided noticing 的人萃取得更多。）
> ⇒ **這個假說是可以測的**，見第 5 節。

---

#### ⑥ W47 列為必讀的那一篇：本週**仍然讀不到** 🟢🔴

**Brown, D., Liu, Q. & Norouzian, R.（*Language Teaching Research* 30(3), 1357–1389）**
〈Effectiveness of written corrective feedback in developing L2 accuracy: A Bayesian meta-analysis〉
（線上首發 2023-02-11，期刊號 2026-03，DOI `10.1177/13621688221147374`）

- ✅ 確認到的：貝氏統合分析；**首次在統合分析層級區分短／中／長期效果**；有第二個研究問題問「哪些因素會削弱它的效果」
- ⛔ **效果量、可信區間、調節變項全部查不到**（SAGE 被擋）
- ⚠️ **「21 篇」這個數字可能不是這篇的**——有來源把「21 篇／g ≈ 0.54」歸給 **Kang & Han (2015)**。
  ⛔ 在讀到原文前，不要說 Brown 等收了 21 篇。
- 🔴 第三方頁面提到的「524 組內 d／262 組間／中期 0.5586」**來歷不明** → ⛔ 不用。

⇒ **結論：`METHOD_MAP.md` 的 H 家族「每週 2–3 次、每次 10–15 分鐘」這一行，本週無法依據新證據改寫。**
   這是第三輪掛著了，📌 繼續掛。

---

#### ⑦ 計時速寫／自由書寫：W47 判過 ⛔ 不另立家族，本週新證據**不翻案** 🟢

W47 已經把「計時速寫」歸進 **A**。本週掃到新的一批，還是撐不起一個家族：

| 來源 | 樣本／劑量 | 數字 |
|---|---|---|
| **Choi（*IJAL*, 2026）** 中學 EFL 自由書寫 | **8 次** | 新的限時回想任務流暢度顯著上升，**d = 0.24（小）**；⚠️ 另一個 d = 0.46 不確定對應哪個比較 |
| **Hwang**（夏威夷大學，個案） | 15 週、**70 次 × 10 分鐘** | wpm **19.5 → 30.1**；⚠️ 個案、無對照組 |
| 職前教師研究 | 一學期 | wpm **9.81 → 16.81**；⚠️ 作者自稱「變化不算劇烈」 |
| JALT 2021：計時寫作 vs 翻譯 vs 句子合併 | 小樣本 | T1–T3 **d = 1.43**、T2–T3 **d = .95**；作者結論「計時寫作對流暢度效果最大」 |

⚠️⚠️ **取捨警告，而且雙向都有實例**：
- 一篇說持續的流暢度練習「流暢度上升但**準確度略降**」
- 另一篇有兩名受試者**流暢度與複雜度下降、準確度上升**，作者建議那個人改練準確度

⇒ ⛔ **維持不另立家族**（歸 A 的自動化側 ＋ F 的降焦慮側）。
⭐ 唯一帶走的一條：**wpm 是個便宜又客觀的指標**（不吃自評），而 **TCF T3 是限時的**。
⚠️ 但 ⛔ 不要在練習時顯示它——這是 repo 自己 `2026-10-01_限時閱讀與時間壓力.md` 與
`2026-10-02_限時練習與反射化.md` 已經拍板的（後台記、不顯示、不倒數）。

---

### 1B. 社群做法（🟡 無對照組，跟上面分開看）

- **r/WriteStreak（français）**：每天寫一段、母語者免費訂正。
  ⚠️ **reddit 本週直接搜尋仍然進不來**，以下全部是第三方備考站的轉述，🟡 不是一手。
- **備考站的 12 週計畫**：從「兩天一篇 300 字」爬到「每天完整限時 T1＋T2」。
  ⭐ 它的自我編輯法是 **寫完 → 等 24 小時 → 重讀 → 修**。🟡 行銷內容，但「等 24 小時」跟 repo 的 J 家族同向。
- **TCF Canada 寫作 AI 批改服務**：逐句訂正＋估分＋NCLC 等級。⚠️ 估分是估的，⛔ 不是官方。
- **官方格式**（🟡 備考站轉述，**與 repo 現值一致**）：60 分鐘、三題固定順序、不能選題；
  T1 短訊息 60–120 字、T2 文章或故事 120–150 字、T3 綜述兩份短文件＋自己表態，合計 120–180 字。
- ⭐ **FLE 教學現場：範文法本來就是主流做法**
  - CLE 的《**Expression écrite 2**》（A2/B1，針對成人與大齡青少年、備考 DELF A2）的做法就是
    「讀簡短文件並回答問題 → **照那個模式**寫一篇」。
  - 一份 FLE A2 教案明寫：在產出寫作時，**鼓勵學習者「重述」而不是整篇照讀範文**。
    ⭐ 這跟上面 ③ 的「comparing 要是獨立一步」是同一個直覺的教室版。
  - Cap sur le FLE 的寫作坊學習單（A2–C2）每一張都是「**一篇範文 ＋ 方法問題 ＋ 自己寫**」。
- **Hidden (2023)**：把**重述（reformulation）**當成成人 FLE 識讀能力發展的槓桿，主張**明確教重述的操作**。
  🟡 未讀原文，只有轉述。⭐ 但它是本週唯一一條「成人 FLE ＋ reformulation」的線索。

---

## 2. 家族歸類

| # | 發現 | 家族 |
|---|---|---|
| ① | Cao & Mao：PEF 這個構念本身 | ⭐⭐ **新家族 R** |
| ② | 範文統合分析 g = 0.907 | ⭐ **R** |
| ③ | 重寫的 PRISMA 回顧（寫→對照→重寫）＋ AI 支線 | ⭐ **R** ＋ **D**（AI 那一半） |
| ④ | 正向證據買詞彙與內容、負向證據買準確度 | **R vs H 的分工** |
| ⑤ | A2 受益還是受害（noticing vs worked example） | **R 的邊界**（⚠️ 跟 N 撞在同一個警示上） |
| ⑥ | Brown 等貝氏統合分析（讀不到） | **H**（📌 劑量仍掛著） |
| ⑦ | 計時速寫／自由書寫 | **A** ＋ **F**（⛔ 維持不另立，W47 未翻案） |
| 1B | FLE 教材的範文流程、r/WriteStreak、24 小時再讀 | **R** ＋ **J**（間隔）＋ **F** |

### ⭐⭐ 新家族：R. 正向證據回饋（範文與重寫對照）

**成立的理由（照 METHOD_MAP 收家族的標準：它是不是一個新的槓桿）**

1. **語言學界自己把它當一類**（Cao & Mao 的 PEF，23 篇回顧），不是我硬切的。
2. **它的回饋極性跟 H 相反**：H 是「有人標出你哪裡錯」（負向證據），
   R 是「**沒有人標任何錯**，但你手上多了一個正確版本」（正向證據）。
3. **它買的東西跟 H 不一樣**（第 ④ 條四個來源同向）：R → 詞彙／內容／組織；H → 文法／準確度。
   ⭐ 而 W39 的 Scherer −0.23 說的就是「只有 H 會壓到深層」⇒ **R 是結構上的補位，不是備胎。**
4. **它的重複單位也不同**：H 重複的是「同一篇改到全對」，
   R 重複的是「**你的版本 vs 正確版本之間的差集**」——⭐ 差集本身才是教材。
5. ⛔ 它**不是** N：N 是你帶著一個問題去問語料的分布；R 是整段被重寫，由你去找差別。
6. ⛔ 它**不是** E：E 從你在乎的內容挖句子，**沒有拿你自己的嘗試去比**。

### ⭐⭐⭐ 這個家族在**這個專案**裡的合法性判定（本週最該記住的一條）

R 有兩支，**在 `CLAUDE.md` 的鐵律下，兩支的合法性不一樣**：

| 支線 | 是什麼 | 在本專案 |
|---|---|---|
| ✅ **重寫對照（reformulation）** | 把 **Owen 自己寫的那幾句**用正確法文重寫一遍，**保留他的意思** | ✅ **合法**——這正是鐵律 2 寫明的那個動作：「先讓他用自己的話講，**Claude 只修正語法**」 |
| ⛔ **範文（model text）** | 針對同一題，寫一篇**示範作文**給他比對 | ⛔ **違反鐵律 1**（禁止 Claude 自創法文句子當教材），**除非範文來自課本或官方樣卷** |

⇒ ⭐ **這個專案只能走 reformulation 那一支。**
⇒ ⚠️ 但注意：**上面那些效果量（尤其 g = 0.907）主要是 model texts 的**，
   reformulation 那一支的 pooled 效果量本週**查不到**（只有 26 篇的回顧、沒有統合）。
   ⛔ **不要把範文的數字借給重寫對照用。**
⇒ 📌 如果哪天要用範文，合法素材只有兩種：**課本（Édito／Cahier／`assets/.textbook_cache.txt`）** 與 **官方樣卷**。

---

## 3. 可以直接抄的實作參數

| 參數 | 數值 | 依據 | 等級 |
|---|---|---|---|
| **流程骨架** | **composing → comparing → rewriting**（三步，⭐ comparing 是獨立一步） | APJSFLE 2026 PRISMA 回顧（26 篇） | 🟢 |
| **比對的對象** | **Owen 自己那段的重寫版**（⛔ 不是範文） | `CLAUDE.md` 鐵律 1／2 | — |
| **比對時要不要指路** | ⭐ **要**（guided noticing）——明講去比哪一句的哪個東西 | 「guided noticing 萃取更多」＋ expertise reversal；⚠️ **是假說** | 🟢⚠️ |
| **一次比幾個差別** | **1–3 個**，⛔ 不是全部 | 延用 W47 的「>22 條回饋 → 改對率掉到 60%」＋ Shute 2008（回饋太長會被跳過） | 🟢 |
| **重寫版要不要附解釋** | ⛔ **先不要**——解釋一出現就變回負向證據，comparing 就被跳過 | ③＋④ 的結構推論；⚠️ 無直接實驗 | ⚠️ 推論 |
| **段落長度** | **10 分鐘一段**（沿用 DWCF，⛔ 不是整篇作文） | H 家族既有參數（W39） | 🟢 |
| **間隔** | 寫完 → **隔 24 小時**再重讀 → 再進 comparing | 🟡 備考站；方向與 J 家族一致 | 🟡 |
| **頻率** | ⛔ **本週無法給新數字**——Brown 等讀不到，沿用 H 的「每週 2–3 次」（⚠️ 那是約定不是證據） | ⑥ | 🔴 |
| **流暢度指標** | **wpm**，⭐ 後台記、⛔ 不顯示、⛔ 不倒數 | ⑦ ＋ repo 既有拍板（10-01／10-02） | 🟢 |
| **流暢度劑量（若要做）** | 10 分鐘 × 一學期數十次才看得到 wpm 翻倍；8 次只買到 **d = 0.24** | Hwang（70 次）／Choi（8 次） | 🟢 |
| **⛔ 不要期待的** | R **不會**提升文法準確度 | ④（四個來源同向） | 🟢 |
| **🔴 不准寫進系統文字的** | `g = 0.907`、Brown 等的任何數字、「21 篇」 | 本檔 ⚠️ 段 | 🔴 |

---

## 4. 跟現有系統的缺口對照

> 讀了 `tcf_writing.html`（含 `buildPrompt()`）、`writing.html`、`dashboard.html`。

### ⭐⭐⭐ 缺口 1（本週最重要）：重寫那一行**已經在了，但位置把它廢掉了**

`tcf_writing.html` `buildPrompt()` 的回覆格式最後一行是：

```
最該修的兩個錯：（各附正確寫法）
做得好的一點：
重寫示範：（只重寫最差的一句）
```

⭐ **系統裡已經有一行 reformulation 了。** 但它排在「最該修的兩個錯（**各附正確寫法**）」**後面** ⇒

| 文獻的三階段 | 系統現在實際發生的 |
|---|---|
| composing（自己寫） | ✅ 有 |
| ⭐ **comparing（自己找差別）** | ⛔ **不存在**——正確寫法在上一行就給完了 |
| rewriting（自己重寫） | ⛔ **不存在**——重寫的是 Claude，不是 Owen |

⇒ **PEF 的有效成分（自己做差異偵測）被結構性地消掉了。**
⇒ ⭐ 最小修法**不是加功能，是改順序**：把重寫版放在**最前面**、把「各附正確寫法」拿掉或摺疊，
   中間插一句「**先自己找出 N 個差別再往下看**」。
   ⚠️ **但這是改程式＝Owen 決定**，⛔ 本檔不改。而且 ⛔ 不要在第 5 節的實驗跑過之前就改。

### 缺口 2：沒有「Owen 自己重寫一次」這一步（W39 指出過，三個月仍 0）

`grep` 兩個寫作頁：**沒有任何地方讓他把修過的版本再寫一次並存起來**。
⇒ H 與 R 兩個家族都卡在同一個洞上。

### ⚠️ 缺口 3：LLM 的天性正好是這個家族的風險

- 文獻評論：LLM 回饋「**傾向立即重寫、不做引出（without elicitation）**」，
  而學習者改過的產出「**也可能只是機械性照抄**」。
- *System*（2026-07）79 篇 GenAI × L2 寫作回顧：GenAI 在寫作歷程上的應用**仍然淺層，偏向立刻完成任務而非長期能力發展**。
- ⚠️ 也就是說：**AI 最擅長、最愛做的那件事（直接給你一個漂亮版本），剛好就是 R 家族最容易空轉的形狀。**
⇒ ⭐ 要擋這個，靠的不是更好的 prompt，是**介面上的一道牆**（先寫下差別才看得到解釋）。

### 缺口 4：⭐ 跳過三層出口在兩個寫作頁都仍然是 0

```
tcf_writing.html: 0    writing.html: 0    table_drill.html: 23
```
⚠️ 這是**違反練習頁鐵律**的狀態（W39 指出、W47 覆述、本週仍然 0）。
⛔ **這不是研究問題，是待辦。**

### 缺口 5：dashboard 仍然只讀 `clb7_writing`

`tcf_writing.html` 存 `clb7_tcf_writing`／`clb7_tcf_writing_seen`，
`dashboard.html` 只 grep 得到 `clb7_writing` ⇒ TCF 寫作的紀錄**在儀表板上看不到**（W47 已指出，仍在）。

---

## 5. 一個 15 分鐘就能試的實驗（明天就能做，⛔ 不用等我改程式）

### 🧪 「蓋住答案的差異偵測」——直接測第 ⑤ 條那個衝突

**為什麼是這個實驗**：第 ⑤ 條有兩個方向相反的預測，而它們對 Owen 的建議完全相反
（一邊說 A2 從範例得益最多，一邊說程度低只看得到表層）。
⭐ 我的假說是「**卡住的是自己找差別那一步，不是看正確版本**」。
**這個實驗 15 分鐘就能分辨這兩件事**，而且 ⛔ 不需要任何新功能。

**材料**：他**最近寫過的任何一段法文**（`tcf_writing.html` 的歷史，或今天寫的 5–8 句）。
⛔ 不要為這個實驗另寫一篇。⛔ 不要用範文（違反鐵律 1）。

**步驟（總共 15 分鐘）**

| 分鐘 | 動作 |
|---|---|
| 0–1 | 把那段貼給 Claude，說：「**只把它用正確法文重寫一遍，保留我的意思。⛔ 不要標任何錯、不要任何解釋、不要說我哪裡錯了。**」 |
| 1–2 | ⭐ **先不要看對照**。把自己的版本和重寫版**並排**（左右兩欄或上下兩段） |
| 2–8 | ⭐⭐ **自己找差別**，寫下來。目標 **3 個**（不夠就停在 2 個）。每個差別只寫兩件事：① 差在哪個字／哪個結構 ② **我猜為什麼**（一句話就好） |
| 8–9 | ⭐ **押注**：每個差別標「我本來就知道該這樣寫，只是沒寫出來（✂️）／我根本不知道（🧠）」 |
| 9–13 | **這時候才**問 Claude：「我找到這 3 個差別，對嗎？**我還漏掉幾個？**（只說數量跟類別，先不要講內容）」 → 再要他講**你漏掉的那幾個裡最重要的一個** |
| 13–15 | 記四個數字（寫在哪都行，手機備忘錄也可以） |

### ⭐⭐ 要記的四個數字（這才是實驗的重點，⛔ 不是「改對幾句」）

1. **自己找到幾個 / Claude 總共改了幾處**（＝差異偵測的命中率）
2. 找到的那幾個裡，**幾個是文法、幾個是用字／搭配**
3. **✂️ 幾個、🧠 幾個**
4. **花最久的是哪一步**（找差別？還是看懂為什麼？）

### ⭐ 怎麼讀這四個數字

| 結果 | 診斷 | 依 `CLAUDE.md` 教學鐵律該做什麼 |
|---|---|---|
| **命中率高（≥ 一半）** | ⭐ **自由比對對他有效** ⇒ worked example 那一側對 ⇒ **R 可以做，而且不用指路** | 把 `buildPrompt()` 的順序倒過來（缺口 1 的最小修法） |
| **命中率低（≲ 1/4）** | ⚠️ **自己找差別才是瓶頸**（＝我的假說） ⇒ **自由比對在 A2 無效** | ⭐ comparing 必須**指路**：Claude 先說「去看第 2 句的動詞」，⛔ 不要只丟兩個版本 |
| **找到的幾乎全是文法** | ⚠️ 他的眼睛只看得到 treatable 那一類 | ⭐ 下一次指定「**至少一個要是用字或搭配**」——那正是 R 本來該買、而 H 買不到的那一塊（第 ④ 條） |
| **✂️ 居多** | ✂️ **自動化缺口** | ⭐ 直接給壓縮練習（同結構連發 5–8 個），⛔ **不要重講規則** |
| **🧠 居多** | 🧠 **概念缺口** | 回去補那個結構，⛔ 不要當成「忘了」 |

⭐ **跑 3 次就有資料**（下限依 `2026-09-20_單一受試者設計最少資料點與效果量.md`）。
⛔ **不要為這個實驗先做功能**——第 1 分鐘那句話貼進對話框就能跑。
⭐ 而且它同時驗證缺口 1 的修法值不值得做。

---

## 6. 🎮 怎麼讓它更好玩

> ⚠️ 先講清楚這個家族的娛樂性風險：**「把兩段文字並排找不同」聽起來像作業，不像遊戲。**
> ⭐ 但它其實天生就是一個**已經存在的遊戲類型**——**找碴（spot the difference）**。
> 差別只在於：找碴遊戲的樂趣來自「**我先找到**」，而現在的系統是「**答案先跳出來**」。
> ⭐⭐ 也就是說，缺口 1 那個順序問題**同時是教學問題也是好玩問題**——修它一次兩個都修到。

### ⭐ 具體做法：**「大家來找碴（法文版）」——N 個差別，自己先找**

照 `table_drill.html` 的黃金範本做，不是新發明一套：

| 元素 | 做法 | 為什麼 |
|---|---|---|
| **出題** | 左欄：Owen 寫的原句。右欄：重寫版。⭐ **上面只寫一個數字：`差別 3 處`** | 找碴遊戲的核心就是「知道有幾個、但不知道在哪」。⭐ 這一個數字就把「看答案」變成「挑戰」 |
| **作答** | 點／圈他認為不同的地方，每點一個就即時 ✅ / ❌ | 不用打字＝低摩擦；⭐ 符合 repo「不要為了完整讓他做反射化的題」 |
| **揭曉** | 找滿 3 個、或按「我找不到了」 → 才顯示**他漏掉的那幾個** | ⭐ 這一道牆就是缺口 3 說的那道牆——擋住 AI 直接餵答案 |
| ⭐ **計分** | 顯示 **3/3 找到**，⛔ 不顯示「你錯了幾個」 | 找到是成就、沒找到不是失敗 |
| ⭐⭐ **跳過** | 「⏭ 這題跳過」＋「這個差別我會了」＋「今天跳過」**三層都要有** | 練習頁鐵律，⛔ 不可省（而兩個寫作頁現在是 0，見缺口 4） |
| **成長** | 找碴命中率餵進夥伴成長／XP | 交付鐵律：新功能的資料要**能進遊戲** |

### ⭐ 為什麼這個玩法特別適合 Owen（不是通用的遊戲化說法）

1. **它不需要任何新教材**——素材是**他自己寫的句子**，⛔ 零違反鐵律 1 的風險。
2. **它把最枯燥的一步變成最有趣的一步**：原本「讀 AI 的批改」是被動的，
   ⭐ 現在「找出 3 個差別」是主動的，而且**答對與否當場就知道**。
3. ⭐⭐ **它是 repo 的八角框架弱項的解藥**：`2026-10-01_八角框架對照遊戲.md` 診斷出
   「右腦白帽（① 使命 ③ 創意）弱」。找碴買不到使命，⭐ **但它買到「好奇」**——
   「還有 1 個差別在哪？」是這個專案目前幾乎沒有的一種驅動力。
4. **它天然有難度旋鈕**：差別數從 1 開始；熟了之後 ⭐ **不說有幾個**（最難的一檔）。
   ⚠️ 依 `2026-09-29_逐步換題型有沒有比固定題型好.md`，成功率要維持在 **0.86–0.94** 那個甜區。

### ⛔ 不要做的
- ⛔ 不要加倒數計時（10-01／10-02 已拍板）
- ⛔ 不要用紅色 badge 標他沒找到的（練習頁鐵律：措辭中性）
- ⛔ 不要一次顯示超過 3 個差別——>22 條回饋 → 改對率掉到 60%（W47）
- ⛔ 不要用 Claude 寫的**範文**當右欄（違反鐵律 1）；右欄只能是**他自己那句的重寫版**

---

## 7. 來源

### 研究（🟢 摘要層級，⛔ 本週一篇原文都沒讀到）

**正向證據回饋（R 家族的主線）**
- ⭐⭐ Cao, Z. & Mao, Z.〈Studies on Positive Evidence Feedback in Second Language Writing: Status Quo and Implications〉, *RELC Journal* 55(1), 209–218（線上首發 2022-01／期刊號 2024-04；**23 篇**）：https://journals.sagepub.com/doi/10.1177/00336882211072905
- ⭐⭐〈Model texts as a form of feedback in second language writing: A meta-analysis〉, *System* 139（2026-06；**g = 0.907** 🔴 待驗證）：https://www.sciencedirect.com/science/article/abs/pii/S0346251X26000576
- ⭐〈A systematic review of human- and emerging AI-generated reformulation in L2 writing〉, *APJSFLE*（2026，PRISMA，**26 篇**，檢索到 2026-01-13）：https://link.springer.com/article/10.1186/s40862-026-00465-x
- Coyle, Y. & Roca de Larios, J.（2014, *SSLA*）兒童 EFL：糾錯 vs 範文的 noticing 與產出：https://www.semanticscholar.org/paper/EXPLORING-THE-ROLE-PLAYED-BY-ERROR-CORRECTION-AND-A-Coyle-Larios/5ce87d2b6a0caa7aa4aa36f4dd1d8b4324c14e29
- Hamano-Bunce, D.（2025, *LTR*）direct WCF vs comparator texts，對修訂與新作文的複雜度與準確度：https://journals.sagepub.com/doi/full/10.1177/13621688221127643
- Kang, E.（2020, *System* 89:102196）兩篇範文 vs 自我訂正（控制組 **n = 20**）：https://www.sciencedirect.com/science/article/abs/pii/S0346251X19303628
- 範文系統性回顧（2025，**25 篇**；「對詞彙與內容特別有效」）：https://www.researchgate.net/publication/385250104_Model_texts_as_a_feedback_instrument_in_second_language_writing_A_systematic_review
- 範文當回饋（*Frontiers in Psychology* 2023）：https://pmc.ncbi.nlm.nih.gov/articles/PMC10344447/
- Adams, R.（2003）L2 output, reformulation and noticing：https://doi.org/10.1191/1362168803lr127oa
- 三階段寫作任務中的 noticing（Qi & Lapkin 2001, *JSLW*）：https://www.sciencedirect.com/science/article/abs/pii/S1060374301000467

**認知負荷側（第 ⑤ 條的另一半）**
- ⭐ HAL hal-04902095〈S'appuyer sur des modèles de textes pour enseigner la production écrite en langue seconde : quel guidage didactique ?〉（**N = 123**，法國海外高中；worked example effect）：https://hal.science/hal-04902095v1/document
- Expertise reversal effect（特刊導論，*Instructional Science*）：https://link.springer.com/article/10.1007/s11251-009-9102-0 ／ https://en.wikipedia.org/wiki/Expertise_reversal_effect
- Worked-example effect：https://en.wikipedia.org/wiki/Worked-example_effect
- ⚠️ 反例：低結構任務（法律案例推理）新手與進階都有 worked example 效果、**無反轉**, *CEP* 2012：https://www.sciencedirect.com/science/article/abs/pii/S0361476X12000677

**H 家族（劑量，⛔ 本週仍讀不到）**
- Brown, D., Liu, Q. & Norouzian, R.（*LTR* 30(3), 1357–1389）貝氏統合分析：https://journals.sagepub.com/doi/10.1177/13621688221147374 ／ https://www.semanticscholar.org/paper/f7689c947577af685ebbca929ad15a59621eeded ／ 作者自建頁 https://izeh.github.io/meta.html

**AI 側**
- ⭐ ChatGPT 生成的範文當回饋工具（*Innovation in Language Learning and Teaching* 2025；⚠️ 只查到一個 **n = 36** 的知覺題樣本，總人數未查到）：https://www.tandfonline.com/doi/full/10.1080/17501229.2025.2525341
- ⭐⭐〈The influence of GenAI on second language writing instruction: A systematic review〉, *System*（2026-07，**79 篇**；「GenAI 在寫作歷程上仍然淺層」）：https://www.sciencedirect.com/science/article/abs/pii/S0346251X26001120
- 〈Effectiveness of GenAI in enhancing writing performance: a meta-analysis〉（**g = 0.80**，⚠️ 只有 **k = 11**）：https://link.springer.com/article/10.1186/s40862-026-00444-2
- AI 回饋對大學英語寫作的統合分析（**43 篇／234 個效果量**，整體 **g = 0.58**；GenAI 0.70 > AWE 0.53）：https://www.tandfonline.com/doi/full/10.1080/2331186X.2026.2665494
- ⚠️ 貝氏再分析質疑上述統合分析被灌水（**415 研究／1,206 效果量／71,454 人**，pooled 從 −0.66 到 2.51）：https://www.researchgate.net/publication/414490643
- AI 聊天機器人當修訂輔助（*JCAL* 2026，錯誤頻率 ηp² = 0.695）：https://onlinelibrary.wiley.com/doi/full/10.1002/jcal.70259
- 〈What Are We Missing in AI-Supported L2 Writing Research?〉(*JCAL* 2026，2014–2024 回顧)：https://onlinelibrary.wiley.com/doi/abs/10.1002/jcal.70262

**流暢度側（⑦，⛔ 不另立家族）**
- Choi（*IJAL* 2026）自由書寫 × 中學 EFL（**8 次**，**d = 0.24**）：https://onlinelibrary.wiley.com/doi/10.1111/ijal.70026
- Hwang（夏威夷大學）自由書寫個案（**70 × 10 分鐘 / 15 週**，wpm 19.5 → 30.1）：https://www.hawaii.edu/sls/wp-content/uploads/2014/09/Hwang.pdf
- JALT 2021：計時寫作 vs 翻譯 vs 句子合併的 CAF 發展（**d = 1.43 / .95**）：https://jalt-publications.org/sites/default/files/pdf-article/jalt2021-pcp-015.pdf
- 職前教師 L2 寫作焦慮與流暢度（wpm 9.81 → 16.81）：https://files.eric.ed.gov/fulltext/EJ1366107.pdf
- 限時寫作中 CAF 的發展：https://vl.lcc.lt/object/elaba:244859385/244859385.pdf

### 實務／社群（🟡 無對照組）

- TCF Canada 免費資源指南（提到 r/WriteStreak、LanguageTool、BonPatron；12 週計畫；「寫完等 24 小時再改」）：https://tcfcanadahub.com/blog/preparing-for-tcf-canada-on-a-limited-budget-2026-the-complete-guide-to-free-resources-to-reach-nclc-8-with-a-0-investment
- r/WriteStreak（français）鏡像：https://reddit.artemislena.eu/r/writeStreak ／ https://spokira.com/blog/en/french/best-subreddits-to-learn-french-2026
- TCF Canada 寫作三題格式：https://frenchforpr.com/tcf-canada/expression-ecrite/ ／ https://ciel-language.academy/blog/tcf-canada-writing-tasks-examples/
- AI 批改服務（⚠️ 估分不是官方）：https://www.tcfcanadacoach.com/en/
- ⭐ CLE《Expression écrite 2》A2/B1（成人；「讀短文件 → 照那個模式寫」）：https://www.cle-international.com/adolescents/expression-ecrite-2-niveaux-a2b1-livre-9782090352054.html
- FLE A2 教案（「鼓勵學習者重述而不是整篇照讀範文」）：https://lecoursgratuit.com/fiche-pedagogique-fle-a2/
- Cap sur le FLE 寫作坊學習單（每張＝範文＋方法問題＋自己寫）：https://capsurlefle.com/atelier-decriture/
- 法語重述技巧教材（univ-oeb）：http://tele-ens.univ-oeb.dz/moodle/pluginfile.php/394814/mod_resource/content/1/Cours%20n%C2%B001%20techniques%20de%20%20reformulation.pdf

### 🔴 待驗證（⛔ 用前必須對原文，⛔ 不要寫進系統文字）

- **`g = 0.907`**（範文統合分析）——只在 ResearchGate 摘要副本看到
- **Brown 等的任何數字**——包含「21 篇」（可能是 Kang & Han 2015 的）、第三方頁面的「524／262／0.5586」
- ChatGPT 範文研究的**總樣本數**（只查到 n = 36 的知覺題）
- 範文統合分析的**收錄篇數與總人數**
- `tcf_writing.html` prompt 裡的「四條自動不及格」→ 11-05 查到官方 2026-04 版是**七條**（W47 已列，**仍未修**）

---

## 8. 下一週之前，這份留下的開放問題

1. ⭐⭐ **缺口 1 的順序要不要改？**（把重寫版移到最前、把「各附正確寫法」摺起來）
   這是本週唯一一個「**不用寫新功能、只改一個 prompt 字串**」就能做的事。
   ⚠️ **改系統＝Owen 決定。** 📌 但第 5 節的實驗**不需要它**（貼對話框就能跑）→ ⭐ 建議先跑 3 次再決定。
2. ⭐ **reformulation 那一支的 pooled 效果量**：本週只找到 26 篇的回顧，**沒有統合分析**。
   ⚠️ 而本專案只能走這一支（鐵律 1）⇒ **我們實際要用的那一半，數字最弱。** 下一輪該專門找它。
3. ⚠️ **第 ⑤ 條的衝突沒解決**，而且它跟 **N 家族撞在同一個 expertise reversal 警示上**（W47 §2.4）。
   ⭐ 兩個家族在 A2 都卡在「**誰當引導者**」這同一個問題 → 下一輪值得把它當**一個**問題查，不是兩個。
4. 📌 **Brown 等 (2026) 第三度掛著**。H 家族的劑量建議仍然是約定不是證據。
5. ⛔ **法文 ＋ 成人 ＋ A2 的 PEF 實驗：查無。** 法文側只有一篇 N=123 的中學研究與 Hidden 的理論主張。
6. ⚠️ **計時器語意第六次跨技能出現**（W37／W38／W39／W40／W47／本週）。
7. ⬜ **W39 的缺口到今天四個月**：重寫步驟仍 0、dashboard 仍只讀 `clb7_writing`、
   ⭐ **跳過三層出口在兩個寫作頁仍是 0（＝違反練習頁鐵律）**。⛔ 這條不是研究問題，是待辦。
8. ⚠️ **連續第三輪因為 `allowed_hosts: []` 讀不到原文。** 這已經不是偶發狀況，
   ⭐ 它系統性地把每週研究的證據等級壓在「摘要層級」——也就是本檔第 3 節有三格是 🔴／⚠️ 的根因。
