/* ============================================================
   gram_rules.js — 文法學習框架的單一真相來源
   ------------------------------------------------------------
   GRAM_POINTS：每個文法點的定義（涵蓋哪些 quiz topics、規則卡內容）。
   map.html 文法大局觀、gram_trainer.html、quiz.html 選課器標記、
   dashboard.html 步驟②推薦，全部讀這份。
   階段狀態存 localStorage `clb7_gram_stage`（見 PRD.md）：
   0=未開課 1=📖理解 2=🪜半開卷 3=🎯遮規則 4=🧪考題 5=⚡反射
   現役點沒有記錄時預設 stage=2（2026-07-11 Owen 決定全部重走）。
   ⚠️ 課程教到新文法時：unlocked 改 true＋補 lessons/rule（含 why），
   這是「六項連動」之外的第七項（見 HANDOFF.md 卡片庫維護）。
   ------------------------------------------------------------
   rule.why（07-11 加入）＝「為什麼長這樣」由上而下大局觀，呼應
   Owen 的學習哲學：例外要被解釋成歷史的自然結果，不是要背的規定。
   顯示順序刻意是 title → why → points → examples（先大局再細節）。
   語氣紅線：講到「足以解釋規則為什麼長這樣」就停，不說故事。
   ============================================================ */

const GRAM_CATS = {
  'verbe-present': { label: '動詞・現在式', icon: '🔤' },
  'verbe-temps':   { label: '動詞・時態',   icon: '⏱️' },
  'verbe-mode':    { label: '動詞・語氣/建議/被動', icon: '🎭' },
  'pronoms':       { label: '代名詞',       icon: '👤' },
  'base':          { label: '冠詞・疑問・否定・介係詞', icon: '🧱' },
  'adjectifs':     { label: '形容詞・比較', icon: '🎨' },
  'discours':      { label: '連接詞・論述', icon: '🧵' },
};

const GRAM_POINTS = [

  // ═══ A1 ═══════════════════════════════════════════════════
  { id:'etre-avoir', name:'Être & Avoir', icon:'⚡', zone:'A1', cat:'verbe-present',
    lessons:[1,4], topics:['etre-avoir','cest-il-est'], unlocked:true,
    rule:{
      title:'être（是）/ avoir（有）— 法文兩大骨架動詞',
      why:'全語言通則：越常用的字被唸得越多、磨損得越兇，所以最不規則——être/avoir 是法文使用頻率最高的兩個動詞，變位是千年口語磨出來的形狀，本來就不該套公式。而「我25歲」說 J\'ai 25 ans，是因為法文把年齡、餓、冷、熱當成「身上帶著的東西」（承襲拉丁文的講法）——你「擁有」25年的歲數，不是你「是」25歲。',
      points:[
        'être：je suis / tu es / il est / nous sommes / vous êtes / ils sont',
        'avoir：j\'ai / tu as / il a / nous avons / vous avez / ils ont',
        '年齡、感受（冷熱餓）用 avoir 不用 être：J\'ai 25 ans、Il a chaud',
        'c\'est + 冠詞 + 名詞（C\'est une ville）；il est + 形容詞/職業無冠詞（Il est grenoblois）',
      ],
      examples:[
        { fr:"Je suis taïwanais.", zh:'我是台灣人。' },
        { fr:"J'ai 25 ans.", zh:'我25歲。（年齡用 avoir）' },
        { fr:"Rouen ? C'est une ville française.", zh:'盧昂？那是一座法國城市。' },
      ]}},

  { id:'er-verbs', name:'Verbes en -ER', icon:'📝', zone:'A1', cat:'verbe-present',
    lessons:[2], topics:['er-verbs'], unlocked:true,
    rule:{
      title:'-ER 規則動詞 — 90% 的法文動詞都長這樣',
      why:'口語法文早就把拉丁文的字尾唸掉了——parle/parles/parlent 同音不是巧合，是同一個口語形狀配三種拼法；那張六格變位表其實是「拼字表」不是「發音表」，真正用耳朵要記的只有 nous -ons 和 vous -ez 兩格。也因為這組最簡單，所有新動詞一律加入這組（googler、liker），所以它才佔 90%。',
      points:[
        '去掉 -er，加字尾：je -e / tu -es / il -e / nous -ons / vous -ez / ils -ent',
        '口語同音：parle / parles / parlent 唸起來一模一樣，-ent 完全不發音',
        '拼寫小變化：nous mangeons（-geons 保留 g 的軟音）、j\'achète（è 開音節）',
        '母音開頭動詞 je → j\'：j\'aime、j\'habite',
      ],
      examples:[
        { fr:'Je parle chinois et anglais.', zh:'我說中文和英文。' },
        { fr:'Nous mangeons au restaurant.', zh:'我們在餐廳吃飯。（-geons！）' },
        { fr:"J'habite à Taipei.", zh:'我住在台北。（j\' 母音縮寫）' },
      ]}},

  { id:'articles', name:'Articles', icon:'📚', zone:'A1', cat:'base',
    lessons:[2,3,5], topics:['articles'], unlocked:true,
    rule:{
      title:'冠詞 — 每個名詞前面都要有一頂帽子',
      why:'拉丁文根本沒有冠詞——法文的 le/la 是從「那個」（指示詞 ille）磨出來的，un/une 是從「一個」磨出來的，講久了變成每個名詞的義務配件。部分冠詞 du/de la 字面就是「de＋冠詞」＝「那東西的一部分」——吃「一些」魚而不是整條魚。du/au 這些縮合是快速口語把 de+le、à+le 黏成一個音，不是新規則。',
      points:[
        '定冠詞（特定/都知道的）：le / la / l\' / les',
        '不定冠詞（第一次提到）：un / une / des',
        '部分冠詞（不定量，吃喝常用）：du / de la / de l\' / des',
        '縮合：de+le=du、à+le=au、de+les=des、à+les=aux',
        '量詞與否定後全部變 de：beaucoup de pâtes、pas de viande',
      ],
      examples:[
        { fr:"J'aime la musique.", zh:'我喜歡音樂。（泛指用定冠詞）' },
        { fr:'Je mange du poisson.', zh:'我吃魚。（不定量陽性 du）' },
        { fr:'Je ne mange pas de viande.', zh:'我不吃肉。（否定後變 de）' },
      ]}},

  { id:'determinants', name:'Possessifs & Démonstratifs', icon:'🏷️', zone:'A1', cat:'base',
    lessons:[2,3,7,8], topics:['possessives','family-possessives','demonstrative-adj'], unlocked:true,
    rule:{
      title:'所有格與指示詞 — 跟著「後面的名詞」變，不跟著人變',
      why:'文法上這些字是「形容詞」，而法文形容詞永遠跟自己修飾的名詞配合——所以 sa femme 的 sa 看的是 femme 是陰性，不管主人是他還是她（英文 his/her 看主人，法文相反，這是中文使用者最大的坑）。mon amie、cet hôtel 這些母音前變形只有一個理由：法文極度討厭兩個母音相撞（ma amie 唸起來卡），寧可借陽性形來墊。',
      points:[
        '所有格：mon/ma/mes、ton/ta/tes、son/sa/ses、notre/nos、votre/vos、leur/leurs',
        '⚠️ sa femme = 他的太太也可以是她的太太——看名詞性別不看主人性別',
        '陰性名詞遇母音開頭改用陽性形：mon amie（不說 ma amie）',
        '指示詞：ce（陽）/ cet（陽+母音：cet hôtel）/ cette（陰）/ ces（複數）',
      ],
      examples:[
        { fr:'Sa femme est fleuriste.', zh:'他的太太是花店老闆。（femme陰性→sa）' },
        { fr:"C'est mon amie Sophia.", zh:'這是我朋友蘇菲亞。（amie母音開頭→mon）' },
        { fr:'Cet ordinateur est cher.', zh:'這台電腦很貴。（母音前 ce→cet）' },
      ]}},

  { id:'pronouns', name:'Pronoms (toniques · COD · COI · y)', icon:'👤', zone:'A1', cat:'pronoms',
    lessons:[9,11,12,15,31,34,40], topics:['pronoms-toniques','cod-pronouns','coi-pronouns','pronom-y','place-pronoms-cod-coi'], unlocked:true,   // 10-11（第40課）補 COI 的 y／08-28：on-vs-nous 移到獨立的 pronom-on 點（第28課把它拉成完整的一節）／09-07（第31課）補上 COI
    rule:{
      title:'代名詞三家族 — 重讀、直接／間接受詞、地點',
      why:'法文的 je/tu/il 被磨到只剩輕輕一個音，虛弱到不能單獨站著、不能被強調（不能只回答 "je"）——所以保留了一套有重音的「加強版」moi/toi/lui/eux 專門扛這些場合。受詞代名詞放動詞前面也是同一件事：它們是黏在動詞上的輕音節，像磁鐵吸在動詞前。COD／COI 的分工不是隨機的：COD 直接接在動詞後面（je vois qui/quoi），COI 是因為那個動詞本身的文法要求要接 à（je parle à qui），代名詞只是把「à＋人」壓縮掉——保留的是動詞原本的介係詞需求，不是代名詞自己發明的規則。on 原本是「人」這個名詞（拉丁 homo），「人們都這樣」講久了就變成口語的「我們」，所以動詞跟 il 同形。',
      points:[
        '重讀代名詞（強調/介詞後）：moi, toi, lui, elle, nous, vous, eux, elles — chez lui、et toi ?',
        'COD 直接受詞（放動詞前）：me/te/le/la/nous/vous/les — Je le connais',
        'COD 母音前縮寫：me→m\'、te→t\'、le/la→l\' — Le droit m\'intéresse',
        'COI 間接受詞（動詞本身要求接 à）：me/te/lui/nous/vous/leur — Je lui conseille de partir',
        'COD 跟 COI 第1、2人稱長得一樣（me/te/nous/vous），只有第三人稱不同：COD le/la/les vs COI lui/leur',
        '判斷法：這個動詞後面直接接名詞還是要接 à？直接接→COD，要接 à→COI（apporter/conseiller/demander/donner/écrire/expliquer/lire/offrir/prêter/répondre 這批動詞固定要 à quelqu\'un）',
        '⚠️ COI leur（給他們）永遠不加 s，不要跟所有格 leur/leurs（他們的）搞混——兩套規則字面一樣但功能不同',
        '⚠️⚠️ 兩個動詞連用時，代名詞貼著「真正支配它」的那個動詞，不是句子最前面的動詞：J\'aime beaucoup la faire（la 貼 faire，因為 la sieste 是 faire 的受詞）',
        '⭐⭐⭐ COD＋COI 同一句疊用時，順序固定 COD 在前、COI 在後：Tu as acheté l\'oreiller à Marc ? — Je le lui ai acheté.',
        '⭐ 位置（第34課）：簡單時態放動詞前（Vous la connaissez）；複合時態放助動詞前（Je les ai aimés）；futur proche 與兩個動詞連用放原形前（Je vais le regarder）',
        '⚠️ 否定 ne…pas 夾住變位動詞，代名詞位置不動：Je ne l\'ai pas vu／Je ne vais pas le regarder',
        '⚠️ COD 放在 avoir 前面，過去分詞要配合 COD：Les premières scènes, je les ai trouvées nulles（COI 不配合：le film leur a plu）',
        'on = 口語的 nous，動詞跟 il/elle 同形：On habite à Lyon',
        'y 代替地點：J\'y vais（我去那裡）',
        '⭐ y 也代替「à ＋ 東西／想法」（COI，第40課 p.163）：Je réponds à ce message → J\'y réponds；Il pense à ses vacances → Il y pense',
        '⭐⭐ 人看動詞：répondre／parler／téléphoner／donner à ＋ 人 → lui／leur（Je leur réponds）；penser／réfléchir／faire attention à、反身動詞 s\'intéresser à ＋ 人 → à ＋ 重讀代名詞（Il pense à lui）。⚠️ 課本說「人一律 à ＋ 重讀代名詞」講得太絕對',
        'y 跟反身代名詞一起：反身代名詞在前、y 在後（Je ne m\'y intéresse pas）；肯定命令式放後面（Pensez-y !）',
      ],
      examples:[
        { fr:'Chez eux, on mange bien.', zh:'在他們家吃得很好。（ils→eux）' },
        { fr:'Je ne la connais pas.', zh:'我不認識她。（COD放動詞前）' },
        { fr:"Tu m'aides ?", zh:'你幫我嗎？（me→m\'）' },
        { fr:'Tu donnes des conseils à Hamid ? — Oui, je lui conseille de dormir sur le côté.', zh:'你給 Hamid 建議嗎？——對，我建議他側睡。（COI：lui＝à Hamid）' },
        { fr:'Béatrice ne leur téléphone jamais le soir.', zh:'Béatrice 晚上從不打電話給他們。（COI複數 leur 不加s）' },
        { fr:'Tu as acheté l\'oreiller parfait à Marc ? — Oui, je le lui ai acheté.', zh:'你買了完美的枕頭給 Marc 嗎？——對，我買給他了。（COD＋COI疊用，COD在前）' },
        { fr:'Il pense à ses vacances. Il y pense.', zh:'他在想他的假期。他在想這件事。（à ＋ 東西 → y）' },
        { fr:'Il pense à son collègue. Il pense à lui.', zh:'他在想他的同事。（penser à ＋ 人 → à lui）' },
      ]}},

  { id:'pronoms-y-en', name:'Pronoms y / en', icon:'📍', zone:'A2', cat:'pronoms',
    lessons:[21,29], topics:['pronoms-y-en'], unlocked:true,
    rule:{
      title:'y 與 en — 兩個地方代名詞',
      why:'法文不喜歡把講過的地方再講一次，所以給了兩個超短的替身。它們的分工不是隨機的：y 來自拉丁文 ibi（在那裡），en 來自 inde（從那裡）——一個管「在／去」，一個管「從」，兩千年沒變過。所以判斷方式不是背表，是問方向：這句是「去那裡」還是「從那裡回來」。而它們之所以插在動詞前面，跟 COD 代名詞同一個原因——都是被磨到沒有重音的小音節，只能靠在動詞身上站著。',
      points:[
        'y ＝ 取代 à／sur／sous／dans ＋ 地點：「在那裡、去那裡」',
        'en ＝ 取代 de／du／de la／des ＋ 地點：「從那裡（來／回來／離開）」',
        '⚡ 判斷口訣：先問「這句是去還是回」——去/在→y，從那裡→en',
        '位置：夾在主詞和動詞中間（J\'y vais／Je m\'y promène）',
        '⚠️ passé composé 放在「助動詞」前面，不是分詞前面：Il en est parti ✅／Il est en parti ❌',
        '⚠️ 否定把 ne…pas 包住「y/en＋助動詞」整組：On n\'y a pas dormi',
        '同一個問句可以用 y 也可以用 en，取決於你自己怎麼造回答句：je n\'en suis pas sorti（沿用 sortir de）vs j\'y suis encore（改講「還在那裡」）',
        'ici（近）／là-bas（遠）也能代替地方，常跟 y 互換：J\'y vais ＝ Je vais là-bas',
        '⚠️ Il part en Australie 的 en 是「去某國」的介係詞，不是代名詞——代名詞要用 y（Il y va）',
        '⭐ 2026-08-31（第29課）：en 的第二個身分是「取代量」——只要那個東西前面是 de／du／de la／des，就用 en 收掉',
        'en 也取代不定冠詞 une／un／des，但⚠️ 數字要留下來：Tu as une grande poêle ? → J\'en ai une',
        '⚠️ 精確數量與數量副詞也一樣留在後面：je n\'en propose pas trois／j\'en consomme beaucoup',
        '⚠️⚠️ passé composé 的 en 放在**助動詞**前面：J\'en ai mangé／Je n\'en ai pas mangé',
        '⚠️⚠️ en vs le/la：不特定的「量」用 en，特定的那一個東西用 le/la（j\'en veux vs je le veux）',
        '⛔ vouloir 後面不能空著：不能只說「Oui, je veux」，要 j\'en veux 或 je le veux',
        '⚠️ 口語常把 ne 吃掉：j\'en ai pas（＝je n\'en ai pas）',
      ],
      examples:[
        { fr:'Le climat est agréable sur cette île ? — Oui, il y est très agréable.', zh:'這島氣候好嗎？——那裡很好。（sur→y）' },
        { fr:"Tu reviens de la plage ? — Oui, j'en reviens à l'instant.", zh:'你從海灘回來？——剛回來。（de→en）' },
        { fr:"Vous avez dormi sous la tente ? — Non, on n'y a pas dormi.", zh:'睡帳篷了嗎？——沒睡那裡。（否定＋PC 的位置）' },
        { fr:'Il est parti du chalet ? — Il en est parti à 6 h.', zh:'他從木屋走了？——6點從那裡走的。' },
        { fr:'Tu as une grande poêle ? — Oui, j\'en ai une.', zh:'你有大平底鍋嗎？——有，我有一個。（⚠️ une 要留下來）' },
        { fr:'Vous consommez beaucoup de fruits ? — Oui, j\'en consomme beaucoup.', zh:'你們吃很多水果嗎？——對，我吃很多。' },
        { fr:'Je n\'en ai pas mangé.', zh:'我沒吃過。（n\' ＋ en ＋ 助動詞 ＋ pas ＋ 分詞）' },
        { fr:'De l\'eau ? j\'en veux. / L\'ordinateur ? je le veux.', zh:'水？我要一些。／那台電腦？我要它。（en 是量、le 是特定那個）' },
      ]}},

  { id:'questions', name:'Questions simples', icon:'❓', zone:'A1', cat:'base',
    lessons:[1,2,32,46], topics:['question-words','pronoms-interrogatifs','interrogation-registres'], unlocked:true,   // 09-11（第32課）補上疑問代名詞 lequel 家族；10-27（第46課 B1 p.27）三種語域＋倒裝細節
    rule:{
      title:'問句三招＋quel 要配合＋lequel 代替名詞',
      why:'三種問法其實是三個歷史地層：倒裝（Viens-tu ?）最老、最書面；est-ce que 字面是「是不是說…」，是後來發明的萬用問句支架——插上去之後後面維持正常語序，什麼都不用動；語調上揚是日常口語。考試寫作用倒裝加分，口說用 est-ce que 和語調就夠。quel 是形容詞，所以照形容詞的天性跟名詞配合。⭐ 2026-09-11（第32課）：lequel 就是 le（那個）＋ quel（哪）黏成一個字——quel 是形容詞，要靠名詞才站得住；名詞前面已經講過、不想重複時，就在 quel 前面黏一個定冠詞，讓它自己變成代名詞站起來。所以它跟代替的名詞配合性數，四個形就是 le／la／les ＋ quel 的四個形。',
      points:[
        '三種問法：①語調上揚 Tu viens ? ②Est-ce que tu viens ? ③倒裝 Viens-tu ?',
        '疑問詞：qui（誰）que/quoi（什麼）où（哪裡）quand（何時）comment（如何）combien（多少）pourquoi（為何）',
        'quel 像形容詞要配合：quel âge（陽單）/ quelle ville（陰單）/ quels artistes（陽複）/ quelles langues（陰複）',
        '⭐ 第32課 lequel／laquelle／lesquels／lesquelles：在前面已經提過的一群人或東西裡問「哪一個／哪些」，單獨使用、跟代替的名詞配合',
        '⚠️ 判斷：後面有名詞 → quel（Quels conseils peux-tu me donner ?）；後面沒有名詞、直接接動詞 → lequel（Lesquels sont les moins chers ?）',
        '口語 Lequel tu préfères ?（不倒裝）；寫作 Lequel préfères-tu ?',
        '⭐ 第46課（B1 p.27）語域：語調上揚和 est-ce que 同一級（familier／standard，🎙 est-ce que 沒有比較正式）；倒裝＝soutenu，疑問詞一定放前面（On peut faire quoi ? → Que peut-on faire ?）',
        '⭐ 名詞主詞不能直接倒裝，動詞後補代名詞：Pourquoi les bonnes manières sont-elles importantes ?',
        '⭐ 動詞母音結尾＋il／elle／on → 中間加 -t-：Quand va-t-il répondre ? Qu\'a-t-il publié ?（已經有 t 的不加：apparaissent-elles）',
        '受詞代名詞跟著動詞一起前移：La racontez-vous ? Lui as-tu donné un cadeau ?',
      ],
      examples:[
        { fr:'Tu habites dans quelle ville ?', zh:'你住在哪個城市？（ville陰性→quelle）' },
        { fr:'Quelles langues tu parles ?', zh:'你說哪些語言？（複數陰性）' },
        { fr:'Voici trois numéros d\'urgence, lequel composez-vous ?', zh:'這裡有三個緊急電話，您撥哪一個？（第32課）' },
        { fr:'Tu as vu ces tisanes ? Laquelle choisis-tu ?', zh:'你看到這些花草茶了嗎？你選哪一種？（tisane 陰單 → laquelle）' },
        { fr:'Pourquoi les bonnes manières sont-elles importantes ?', zh:'為什麼禮儀很重要？（第46課 B1 p.27：名詞主詞倒裝補 elles）' },
        { fr:'Quand va-t-il répondre ?', zh:'他什麼時候會回？（va＋il → -t-）' },
        { fr:'Que peut-on faire ?', zh:'我們能做什麼？（正式；日常說 On peut faire quoi ?）' },
      ]}},

  { id:'prepositions', name:'Prépositions (lieu · pays · transport)', icon:'📍', zone:'A1', cat:'base',
    lessons:[2,4,6,11,57], topics:['preposition-country','preposition-place-transport','prepositions-lieu2'], unlocked:true,
    rule:{
      title:'介係詞 — 國家看性別、地點看縮合、人用 chez',
      why:'國家介係詞的分裂其實只有一條歷史線：本來都是「à＋冠詞」，陰性的 en la France 講快了冠詞被吃掉剩 en France；陽性的 à le Canada 黏成 au Canada——所以「en＝陰性、au＝陽性」不是兩條規則，是同一次縮合的兩種下場。城市沒有冠詞所以維持乾淨的 à。chez 來自拉丁文 casa（家）——「在某人家/某人的店」，所以只能接人不能接地方。交通工具 en/à 的分界是「進得去的用 en（在裡面），跨上去的用 à」。',
      points:[
        '國家：en + 陰性國（en France）、au + 陽性國（au Canada）、aux + 複數（aux États-Unis）、à + 城市/島（à Taipei, à Taiwan）',
        '⚠️ 字尾 -e 大多陰性，但 le Mexique 例外 → au Mexique',
        '去店家：à la boucherie / au marché / aux caisses；去「某人那裡」用 chez：chez le poissonnier、chez moi',
        '交通：en + 有廂體（en bus, en voiture）、à + 騎跨/步行（à pied, à vélo）',
        '方位：à droite de / à gauche de / en face du / entre A et B',
        '⭐ 第57課 B1 p.94：介系詞後面接名詞（dans le musée、le long de la Loire、autour de nous）；副詞自己用，通常跟著動詞（je vais dehors、aller loin）',
        '成對記：sur／dessus、sous／dessous、dans／dedans、hors de／dehors、loin de／loin；partout ↔ nulle part（配 ne）；ici／là-bas／ailleurs（別的地方）',
        '⚠️ de＋le 照樣縮：le long du fleuve、au bout du monde；人在這裡說 venir ici，⛔ 不說 aller ici',
      ],
      examples:[
        { fr:'Je vais en France.', zh:'我去法國。（la France 陰性→en）' },
        { fr:'Pour le poisson, je vais chez le poissonnier.', zh:'買魚我去魚販那裡。（人→chez）' },
        { fr:"Je vais à l'école en bus.", zh:'我搭公車上學。' },
        { fr:"Le guide est sur la table ? Oui, il est dessus.", zh:'旅遊指南在桌上嗎？對，在上面。（有名詞 sur、沒名詞 dessus，第57課）' },
        { fr:"Alors pourquoi partir loin quand l'aventure est partout ?", zh:'冒險到處都有，何必跑那麼遠？（loin、partout 是副詞，第57課）' },
      ]}},

  // ═══ A2 ═══════════════════════════════════════════════════
  { id:'reflechis', name:'Verbes pronominaux', icon:'🔁', zone:'A2', cat:'verbe-present',
    lessons:[1,8,9], topics:['reflexive-verbs'], unlocked:true,
    rule:{
      title:'反身動詞 — 動作回到自己身上，代詞跟人稱走',
      why:'法文的邏輯很直白：laver 是「洗（某個東西）」，你洗自己就得說出來——se laver＝「洗自己」。英文把這個標記丟了（wash 自帶洗自己的意思），法文保留了拉丁文的 se，所以中文使用者會覺得「多了一個字」，其實是法文比較誠實：動作有沒有射出去、射到誰，句子裡都看得到。代詞跟人稱走（me/te/se…）是因為「自己」當然是誰做就是誰。',
      points:[
        '反身代詞：je me / tu te / il se / nous nous / vous vous / ils se',
        '母音前縮寫：je m\'appelle、tu t\'habilles、il s\'appelle',
        '否定包法：ne + 反身代詞 + 動詞 + pas → Je ne me réveille pas à 7h',
        '常用：se lever（起床）se doucher（洗澡）s\'habiller（穿衣）se coucher（睡覺）',
      ],
      examples:[
        { fr:"Je m'appelle Owen.", zh:'我叫 Owen。' },
        { fr:'Nous nous habillons.', zh:'我們穿衣服。（nous 不縮寫）' },
        { fr:'Je ne me réveille pas à 7h.', zh:'我沒有在7點醒來。（ne放反身代詞前）' },
      ]}},

  { id:'ir-re', name:'Verbes -IR / -RE / modaux', icon:'🔧', zone:'A2', cat:'verbe-present',
    lessons:[4,5,7,9], topics:['ir-re-verbs','irregular-verbs-3rd-group','pouvoir-vouloir'], unlocked:true,
    rule:{
      title:'第二、三組動詞 — 套模式不硬背',
      why:'這些是拉丁文其他變位家族的倖存者：-IR 組的 -iss-（finissons）是拉丁文「逐漸變成」的詞綴化石，-RE 組是另一支。第三組的「不規則」動詞（faire/prendre/venir…）全是超高頻字——跟 être/avoir 同一個道理，用得越兇磨得越怪，但也因為天天聽得到，靠輸入量自然會熟，不值得拿表格硬背。pouvoir/vouloir 是「情態動詞」：自己變位、後面的動詞永遠原形，跟英文 can/want to 同一個架構。',
      points:[
        '-IR 規則（finir/choisir）：je -is / tu -is / il -it / nous -issons / vous -issez / ils -issent',
        '-RE 規則（vendre/répondre）：je -s / tu -s / il -（無字尾）/ nous -ons / vous -ez / ils -ent',
        'mettre 雙t只在複數：je mets / nous mettons；prendre 複數丟d：nous prenons / ils prennent',
        'faire 特殊：vous faites（不是 faisez！）/ ils font；aller + 原形 = 即將要做',
        'pouvoir（能）/ vouloir（想要）：je peux / veux、il peut / veut、ils peuvent / veulent＋原形動詞',
      ],
      examples:[
        { fr:'Nous choisissons le menu.', zh:'我們選套餐。（-issons）' },
        { fr:'Vous faites la cuisine ce soir ?', zh:'你們今晚煮飯嗎？（faites！）' },
        { fr:'Elle veut partir.', zh:'她想離開。（elle veut 不是 veux）' },
      ]}},

  { id:'imperatif', name:"L'impératif", icon:'📣', zone:'A2', cat:'verbe-mode',
    lessons:[6,40,42], topics:['imperative-mood','imperatif-pronoms'], unlocked:true,   // 10-11（第40課 p.170）加「命令式＋代名詞」
    rule:{
      title:'命令式 — 去掉主詞直接說',
      why:'命令的對象就站在你面前，主詞是廢話——所以全世界的命令式都砍主詞，法文也一樣。-ER 動詞 tu 形要去掉 s（Mange !）看起來像例外，其實是命令式保留了更古老的形狀：拉丁文命令式本來就沒有 s，是後來直述句的 tu manges 自己長出 s，命令式沒跟上而已——老的才是本尊。',
      points:[
        '只有三個人稱：tu / nous / vous，把主詞拿掉：Montez dans le bus !',
        '-ER 動詞 tu 形去掉 s：Tu manges → Mange !（其他組保留 s：Finis !）',
        '否定命令：N\'achetez pas de tickets !（ne...pas 照包）',
        '常見招牌/廣播用語：Venez nombreux !（歡迎大家來）',
        '⭐ 代名詞（第40課 p.170）肯定命令式放動詞後、加連字號：Multiplions-les !',
        '肯定命令式裡 me／te 換成 moi／toi：Mobilise-toi !',
        '-er 動詞 tu 形 ＋ en／y 要把 -s 加回來，好唸（連音 [z]）：Fabriques-en toi-même.／Penses-y.',
        '否定命令式代名詞放動詞前，什麼都不變：Ne leur faites pas peur.／N\'en achète pas.',
      ],
      examples:[
        { fr:'Montez dans le bus !', zh:'上公車！（vous形去主詞）' },
        { fr:"N'achetez pas de tickets !", zh:'不要買票！（否定命令）' },
        { fr:'Ce sont les petits gestes qui comptent. Multiplions-les !', zh:'重要的是小小的舉動，我們多做一些吧！（肯定 → 放後面）' },
        { fr:'Laissez les animaux où ils sont et ne leur faites pas peur.', zh:'讓動物待在原地，不要嚇牠們。（否定 → 放前面）' },
        { fr:'Fabriques-en toi-même.', zh:'自己做一些。（tu ＋ en → 加回 -s）' },
      ]}},

  { id:'futur-proche', name:'Futur proche', icon:'🔮', zone:'A2', cat:'verbe-temps',
    lessons:[8], topics:['futur-proche'], unlocked:false,  // 07-16：Owen反映還沒學到，暫鎖（原本標lesson8教過，跟實際進度對不上）
    rule:{
      title:'近未來 — aller 變位 + 原形動詞',
      why:'跟英文 "I\'m going to..." 一模一樣的演化：「走去做某事」的移動動詞，講久了移動的意思淡掉、只剩「即將」。口語法文偏愛它勝過未來式，理由很實際：只要會 aller 的六格，任何動詞的未來都能講——不用學新字尾。這是口語永遠的方向：用「幫手字＋原形」取代「背新變位」。',
      points:[
        '公式：aller（現在式變位）+ 動詞原形 = 即將/打算做',
        'aller：je vais / tu vas / il va / nous allons / vous allez / ils vont',
        '⚠️ 只有 aller 變位，後面動詞永遠原形：je vais finir（不是 je vais finis）',
        '否定包 aller：Je ne vais pas partir.',
      ],
      examples:[
        { fr:'Demain soir, je vais finir la robe.', zh:'明晚我要把洋裝做完。' },
        { fr:'Mes filles vont être contentes.', zh:'我女兒們會很開心。（ils/elles vont）' },
      ]}},

  { id:'passe', name:'Passé composé & passé récent', icon:'⏮️', zone:'A2', cat:'verbe-temps',
    lessons:[10,11,14,17,19,37], topics:['passe-compose','passe-recent','accord-participe-passe'], unlocked:true,   // 09-29 第37課（Édito A2 p.145）：avoir＋COD 在前的配合
    rule:{
      title:'複合過去式 — 助動詞（avoir/être）+ 過去分詞',
      why:'J\'ai mangé 字面是「我擁有 被吃完的東西」——用「有＋完成品」表達過去，這樣就不用為過去式背一整套新變位（又是口語的偷懶智慧，英文 have eaten 同款）。être 家族的動詞（去/來/出生/死…）不是「做了什麼」而是「主詞自己變成了什麼狀態、移到了哪裡」——所以分詞像形容詞一樣描述主詞，也因此要跟主詞配合（elle est sortie 加 e，跟 elle est grande 同一個道理）。venir de + 原形是 aller + 原形的鏡像：「從做完某事走過來」＝剛剛做完。',
      points:[
        '大多數動詞用 avoir：J\'ai mangé、Ils ont acheté、Vous avez trouvé',
        '17個移動/狀態動詞用 être（A2課本清單：aller, venir, revenir, arriver, partir, rentrer, retourner, monter, descendre, entrer, sortir, tomber, naître, mourir, devenir, rester, passer）＋全部反身動詞：Je suis allé(e)',
        '⚠️ 用 être 時過去分詞要配合主詞：Elle est sortie（+e）、Ils sont partis（+s）',
        '過去分詞：-er→é（mangé）、-ir→i（fini）、-re→u（vendu）',
        '否定包助動詞：On n\'a pas trouvé de lit',
        '剛剛做完 = venir de + 原形：Je viens de finir（我剛結束）',
        '⭐ 第37課：用 avoir 時，COD 放在動詞「前面」（le／la／les、que）才配合 COD：C\'est une visite que nous avons adorée／Les informations, on les a eues',
        '⚠️ COD 在後面就不配合：Il a adoré cette ville。🎙 判斷法：對分詞問 quoi ?／qui ?，看答案在前還是在後——⛔ avoir 句不看主詞',
        '🔊 只有 -t／-s 結尾的分詞聽得出配合：découverte、prise、mise、faite、écrite、offerte、peinte',
      ],
      examples:[
        { fr:'C\'est une ville qu\'il a adorée.', zh:'這是一座他很愛的城市。（que＝une ville 在前 → +e）' },
        { fr:'On a pris les brochures ? — Non, on ne les a pas prises.', zh:'（les＝les brochures 在前 → +es，s 唸出來）' },
        { fr:'Vous avez trouvé des meubles ?', zh:'你們找到家具了嗎？' },
        { fr:'Elle est sortie.', zh:'她出去了。（être＋陰性配合+e）' },
        { fr:'Je viens de finir.', zh:'我剛剛結束。（passé récent）' },
      ]}},

  { id:'imparfait', name:"L'imparfait", icon:'🌊', zone:'A2', cat:'verbe-temps',
    lessons:[15,20,36,43,44], topics:['imparfait','pc-imparfait-recit'], unlocked:true,   // 09-24 第36課（Édito A2 p.142）：passé composé／imparfait 在故事裡怎麼切換；10-19 第43課：B1 p.13「Pour raconter des événements passés」＋老師「口說要秀不同時態」；10-24 第44課：B1 p.14 兩個時態各四種用法
    rule:{
      title:'未完成過去式 — 描述過去的狀態與習慣（完整六人稱）',
      why:'法文的兩個過去式不是「兩套要背的規則」，是攝影機的兩顆鏡頭：imparfait 是廣角鏡拍背景（當時天氣如何、場景長怎樣——名字本身就是拉丁文「未完成」，事情攤在那裡沒有起訖），passé composé 是特寫鏡頭拍事件（然後發生了什麼）。問自己「這句是佈景還是劇情」，鏡頭就選對了。至於變位為什麼要繞去 nous 形——因為 nous 形保留了動詞真正的字根（finissons 的 -iss-、écrivons 的 v），原形反而是被磨掉的版本；而字根一律避開 r 音，是為了不跟未來式（-rai/-ras）撞聲音。',
      points:[
        '字尾所有動詞都一樣，零例外：-ais / -ais / -ait / -ions / -iez / -aient',
        '字根＝présent 的 nous 形砍掉 -ons（finir→nous finissons→finiss-；écrire→nous écrivons→écriv-）',
        '⚠️ 不能砍原形！-er 動詞剛好兩種砍法同結果，碰到 -ir / -re 動詞就整組錯',
        'être 是唯一例外字根：ét- → j\'étais',
        '拼字微調：-ger 在 a 開頭字尾前保留 e（je mangeais / nous mangions）、-cer 變 ç（je déplaçais / nous déplacions）',
        '⚠️ 字根本身以 i 結尾的動詞會出現雙 i：nous étudiions、nous riions（寫作扣分點）',
        '用途分工：背景/狀態/過去習慣用 imparfait，「發生了一次的事」用 passé composé，同一段話兩者常並存',
        '時間副詞是路標：souvent／toujours／chaque jour／de temps en temps／à cette époque／quand j\'étais petit → imparfait',
        '🔊 je/tu/il/ils 四個字尾同音（/ɛ/），聽力靠主詞分辨不是靠字尾',
        '⭐ 第36課：講故事時，imparfait 描述情境（持續中）、passé composé 帶出新動作（一次、轉變）。soudain／tout à coup／quand 後面通常是 passé composé',
        '⭐ 🎙 最常見的句型：先 imparfait 搭場景，再 passé composé 帶出突然發生的事——Il était en route quand il a eu l\'idée…',
        '🎙 老師的考試提醒：整段都用 imparfait 也講得通，但寫作／口說描述過去時一定要會切換（DELF 策略頁：描述用 imparfait、敘事用 passé composé）',
      ],
      examples:[
        { fr:"Elle marchait en montagne quand elle a entendu un animal.", zh:'她在山裡走著，突然聽到動物的聲音。（場景＋事件）' },
        { fr:"Hier, il faisait mauvais.", zh:'昨天天氣不好。（描述→imparfait）' },
        { fr:"Quand j'étais petit, je partais en vacances avec mes parents.", zh:'我小時候會跟父母去度假。（過去習慣）' },
        { fr:"Je mangeais beaucoup, mais j'ai grossi.", zh:'我以前吃很多，但我變胖了。（習慣 imparfait ＋ 單次事件 PC）' },
        { fr:"Chaque semaine, nous étudiions ensemble.", zh:'我們每週一起讀書。（⚠️ 雙 i）' },
      ]}},

  { id:'negation', name:'Négation & quantités', icon:'🚫', zone:'A2', cat:'base',
    lessons:[1,6,16,18,19,53], topics:['negation','frequency-adverbs','intensite'], unlocked:true,
    rule:{
      title:'否定家族＋頻率＋強度 — ne...X 換尾巴',
      why:'原本真正的否定詞只有 ne，後面那些字全是加強語氣的名詞：pas＝一步（「連一步都不走」）、personne＝一個人、rien＝一件東西（拉丁 rem）、jamais＝永遠。講了幾百年，加強的字反而搶走了否定的意義——這就是為什麼今天「換尾巴」就換否定意思，也是為什麼口語常把 ne 丟掉（je sais pas）：真正扛意義的是尾巴。否定後冠詞變 de 跟 beaucoup de 同邏輯——數量歸零也是一種數量。',
      points:[
        'ne...pas（不）ne...jamais（從不）ne...plus（不再）ne...rien（什麼都不）ne...personne（誰都不）',
        '否定後 un/une/du/des → de：pas de pain、plus de sport',
        '頻率光譜：toujours（總是）> souvent > parfois > rarement > jamais',
        '強度光譜：un peu < assez < très/beaucoup < trop（過頭，帶負面）',
        'très + 形容詞（très grand）；beaucoup + 動詞後（je mange beaucoup）',
        'passé composé 裡 pas/plus/rien/jamais 夾在助動詞和分詞中間（il n\'a rien mangé）；personne是例外，放分詞後面（il n\'a vu personne）',
        'personne 當主詞放動詞/助動詞前（Personne n\'est venu）；當受詞（COD）放動詞/分詞後（Je n\'ai vu personne）——跟一般主詞位置規則一致，不是特例',
      ],
      examples:[
        { fr:'On ne va jamais au musée le mardi.', zh:'我們星期二從不去博物館。' },
        { fr:'Je ne connais personne à Paris.', zh:'我在巴黎誰都不認識。' },
        { fr:'Il travaille trop.', zh:'他工作過頭了。（trop帶負面）' },
        { fr:"Je n'ai rencontré personne à la fête.", zh:'我在派對上誰都沒遇到。（PC中personne放分詞後）' },
        { fr:"Il ne fait plus de boxe.", zh:'他不再打拳了。（狀態改變）' },
      ]}},

  { id:'adjectifs-accord', name:'Accord & place des adjectifs', icon:'🎨', zone:'A2', cat:'adjectifs',
    lessons:[7,8,10,19,22,55], topics:['adjective-agreement','adjective-position'], unlocked:true,
    rule:{
      title:'形容詞 — 性數配合＋位置決定意思',
      why:'形容詞是名詞的衛星，衛星穿主星的制服——這是拉丁文傳下來的整套配合邏輯，跟冠詞、所有格是同一件事。位置的大原則：客觀分類的形容詞放後面（une voiture rouge），少數超高頻的主觀評價字（美醜好壞大小新舊，BAGS）搶到名詞前面的黃金位置。bel/nouvel 母音前變形跟 mon amie 完全同一個理由：法文不准兩個母音相撞。',
      points:[
        '基本配合：陰性+e（grand→grande）、複數+s（grands）、陰複+es（grandes）',
        '常見變形：-eux→-euse（courageux→courageuse）、-if→-ive、-er→-ère；有些不變（rouge, drôle）',
        '大多放名詞後：une robe bleue；BAGS類（美醜好壞大小新舊）放前面：un beau garçon、une nouvelle voiture',
        '母音前特殊形：beau→bel（un bel homme）、nouveau→nouvel（un nouvel ordinateur）',
        '形容詞在前時 des → de：de beaux objets',
        '⚠️ 國籍・顏色・形狀三類「一律」放名詞後（客觀分類）：une île espagnole、des bateaux blancs',
        '⚡ 兩個形容詞同時出現：短的在前、國籍/顏色在後，名詞夾中間——un bon restaurant français、de gros bateaux blancs',
        '✍️ 本該在後的形容詞刻意提前＝強調，句子更有感情：Les boutiques incroyables → Les incroyables boutiques !',
        '⚠️ 少數形容詞位置改變意思，最常見的是 propre：mon propre mug（我自己的）vs un mug propre（乾淨的）',
        '⭐ 第55課（B1 p.79）位置一換意思就變：放前面多半是抽象、主觀的意思，放後面是字面的意思——un grand homme 偉人／un homme grand 高個子、un seul chien 只有一隻／un chien seul 孤單、un ancien président 前任／un meuble ancien 老的、un pauvre homme 可憐／un homme pauvre 沒錢、ma chère mamie 親愛的／une voiture chère 貴的、un curieux bâtiment 奇怪／une personne curieuse 好奇、différentes idées 各種／des idées différentes 不一樣的、un drôle d\'homme 怪人／un homme drôle 好笑的人',
        'prochain／dernier：講時間放後面（la semaine prochaine、la semaine dernière），其他放前面（la prochaine visite）',
        'nouveau ≠ neuf：un nouveau téléphone＝對我來說是新的（可能二手）；un téléphone neuf＝全新、剛出廠（neuf 放後面）',
      ],
      examples:[
        { fr:'Elle porte des jupes courtes.', zh:'她穿短裙。（陰複+es）' },
        { fr:'Un bel homme.', zh:'一個美男子。（母音前beau→bel）' },
        { fr:'De beaux objets.', zh:'一些漂亮的物品。（形容詞在前des→de）' },
        { fr:'un bon restaurant français', zh:'一家好的法式餐廳（短的在前、國籍在後）' },
        { fr:"d'excellentes épices", zh:'一些極好的香料（形容詞在前，母音前 des→d\'）' },
        { fr:'mon propre mug / un mug propre', zh:'我自己的杯子／一個乾淨的杯子（位置改變意思）' },
        { fr:'un grand homme / un homme grand', zh:'偉人／高個子的男人（第55課）' },
        { fr:'La prochaine visite a lieu dans une heure.', zh:'下一場導覽一小時後開始。（不是時間 → 放前面，第55課）' },
      ]}},

  { id:'nominalisation', name:"La nominalisation de l'adjectif", icon:'🔤', zone:'B1', cat:'adjectifs',
    lessons:[55], topics:['nominalisation'], unlocked:true,   // 12-04 第55課 B1 p.81
    rule:{
      title:'形容詞變名詞 — 加字尾，做出來的多半是陰性',
      why:'寫作和閱讀很常把「誰怎麼樣」濃縮成一個名詞：Il est patient → sa patience。字尾沒有規則可循（老師：lent 不會變 lente，是 la lenteur），只能一個一個記；但記住常見字尾，看到生字就能反推它從哪個形容詞來。',
      points:[
        '-té／-ité：bon → la bonté、actif → l\'activité、rapide → la rapidité、beau → la beauté',
        '-eur：lent → la lenteur｜-ise：franc → la franchise｜-isme／-iste：humain → l\'humanisme、l\'humaniste（⚠️ -isme 是陽性，例外）',
        '-ance／-ence：tolérant → la tolérance、intelligent → l\'intelligence',
        '-esse：gentil → la gentillesse、souple → la souplesse、fin → la finesse（⚠️ 不是 finalité）',
        '-itude：exact → l\'exactitude、seul → la solitude｜-tion：concentré → la concentration',
        '-ie：diplomate → la diplomatie（t 唸 [s]）｜-erie：drôle → la drôlerie',
        '反過來：名詞加 -eux／-euse 變形容詞：le danger → dangereux、l\'envie → envieux、la peur → peureux',
      ],
      examples:[
        { fr:'Hugo aime les gens gentils. Il apprécie la gentillesse.', zh:'Hugo 喜歡親切的人，他欣賞親切。（B1 p.81）' },
        { fr:'Nicolas veut être seul. Il aime la solitude.', zh:'Nicolas 想一個人，他喜歡獨處。（B1 p.81 練習 3a）' },
      ]}},

  { id:'comparaison', name:'La comparaison', icon:'⚖️', zone:'A2', cat:'adjectifs',
    lessons:[14,25,26,32], topics:['comparaison','superlatif'], unlocked:true,   // 09-11（第32課）補上最高級
    rule:{
      title:'比較級 — 先問「我在比什麼詞類」，詞類決定寫法',
      why:'三個等級（moins／aussi・autant／plus）是固定的，真正決定寫法的是你在比什麼詞類。副詞和形容詞是「性質」，比較詞把它夾在中間；動詞是「動作」，沒辦法被夾住，所以比較詞只能跟在後面；名詞是「數量」，而法文講不確定的數量一律要 de——所以 plus de／moins de／autant de 的那個 de 不是新規則，是 beaucoup de 那條規則在比較句裡的同一張臉。同等級的 aussi 與 autant 也是同一個道理：aussi 修飾性質（形容詞副詞），autant 衡量分量（動作與數量），中文都翻成「一樣」，法文分得很清楚。⭐ 2026-09-11（第32課）最高級不是新系統：把比較級前面加上定冠詞 le／la／les，意思就從「比較」變成「在一個範圍裡排第一」——定冠詞就是那個「唯一的、第一名」的標記。所以 un meilleur documentaire 只能是「一部更好的」（比較級），要「最」一定要有 le；要「之一」就說 un des meilleurs。',
      points:[
        '副詞／形容詞：比較詞夾中間 → moins loin que、aussi grande que、plus grande que',
        '動詞：動詞先出現，比較詞跟在後面 → Les jeunes déménagent moins que les personnes âgées',
        '名詞：一定要加 de → Il y a plus de chambres que dans notre maison',
        '⚠️⚠️ 同等級：形容詞副詞用 aussi，動詞與名詞用 autant（不能說 déménagent aussi que）',
        '⚠️ 只有「優等」有不規則：bon → meilleur、bien → mieux、mauvais → pire／plus mauvais、mal → pire／plus mal',
        'moins 與 aussi 那兩欄完全照原形放，不用背例外',
        '⚠️ bon（東西品質、食物）配 meilleur；bien（感覺、活動）配 mieux。aimer 是動詞 → J\'aime mieux（⛔ 不是 j\'aime meilleur）',
        '⚠️ j\'aime bien ＜ j\'aime ＜ j\'aime beaucoup——加 bien 反而變弱',
        'moins bien ＝ pire（比較不好就是比較糟）；古語 pis 只留在 Tant pis !（算了）',
        '比較對象是代名詞時用重讀形：que moi / que lui / qu\'eux',
        '⭐ 第32課 最高級：le／la／les ＋ plus／moins ＋ 形容詞（＋ de ＋ 範圍）→ C\'est l\'infirmière la plus sympathique de l\'hôpital',
        '⭐ 形容詞本來放名詞後 → 冠詞出現兩次（la tisane la plus efficace）；本來放名詞前 → 一次（le meilleur remède）',
        '⚠️⚠️ bon → le／la／les meilleur(e)(s)（四個形）；bien → le mieux（副詞，永遠不變，⛔ la mieux）；另有 le pire（最糟）',
        '⭐ 老師的判斷流程：一般形容詞 → plus；遇到 bon → meilleur；遇到 bien（修飾動詞）→ mieux。⛔ le plus bon、⛔ le plus meilleur',
        '⚠️ un des meilleurs ＝ 最好的之一；un meilleur X ＝ 一個「更好的」X（比較級）',
        '⭐ le moins mauvais ＝「最不壞的」——不夠好到可以說 le meilleur 時用（C\'est la position de sommeil la moins mauvaise）',
      ],
      examples:[
        { fr:'La chambre de Tom est moins grande que la chambre d\'Anna.', zh:'Tom 的房間比 Anna 的小。（形容詞夾中間）' },
        { fr:'Il y a autant de chambres que dans notre maison.', zh:'房間數跟我們家一樣多。（名詞要 de，同等用 autant）' },
        { fr:'On vit bien en ville, mais on vit mieux à la campagne.', zh:'城市過得不錯，鄉下更好。（bien → mieux）' },
        { fr:'J\'aime mieux ce quartier.', zh:'我更喜歡這一區。（aimer 是動詞，配 mieux 不配 meilleur）' },
        { fr:'C\'est le meilleur bar à sieste de la ville.', zh:'這是全城最好的午睡吧。（第32課：meilleur 修飾名詞）' },
        { fr:'C\'est ce sirop pour la toux qui fonctionne le mieux.', zh:'是這款咳嗽糖漿效果最好。（第32課：le mieux 修飾動詞）' },
      ]}},

  { id:'condition-si', name:'La condition (si / quand)', icon:'🔀', zone:'A2', cat:'base',
    lessons:[25,28], topics:['condition-si'], unlocked:true,
    rule:{
      title:'si 條件句（A2 完整版）— 條件永遠用現在式，結果有三種收法',
      why:'法文的 si 句真正的難點不在 si 本身，在「兩邊各用什麼時態」。A2 只需要最單純的一組：條件那半永遠是現在式，結果那半看你想做什麼——陳述一個常態就用現在式，要對方去做某件事就用命令式。命令式那一版之所以語氣更強，不是因為多了什麼標記，而是因為命令式本來就沒有主詞、直接把動作丟給對方。至於 s\'il 的縮寫，也不是文法規定，純粹是 si 和 il 都是 i 開頭、兩個 i 連著唸不順——所以只在 il／ils 前面縮，si on、si elle 都不縮。⚠️ 2026-08-28（第28課）補上第三種收法：結果那半可以用**未來式**（si tu passes une semaine sans smartphone, tu perdras l\'habitude）——第27課學完未來式才有材料，所以課本把它排在這裡。同時要跟 **quand ＋ 未來 ＋ 未來** 分開：si 是「不一定會發生」，quand 是「一定會發生」，中文都翻成「當…就…」所以中文幫不上忙，只能靠確定性判斷。',
      points:[
        'si ＋ 現在式 ＋ 現在式：陳述常態 → Si je veux lire, je vais à la bibliothèque',
        'si ＋ 現在式 ＋ 命令式：語氣更強、帶勸告 → Si tu es malade, va à la pharmacie !',
        'si ＋ 現在式 ＋ 未來式：預測一個還沒發生的結果 → Si tu passes une semaine sans smartphone, tu perdras l\'habitude（第28課新增）',
        '⚠️⚠️ 不管哪一式，**si 後面永遠是現在式**——⛔ si tu achèteras、si tu voudras 都是錯的',
        '⭐ quand ＋ 未來式 ＋ 未來式：講未來「一定會發生」的事 → Quand tu auras 18 ans, je t\'achèterai un ordinateur',
        '⚠️ si vs quand 的判準是**確定性**，不是中文翻譯（兩個都能翻成「當…就…」）',
        '⚠️ 句子裡有 en général 就是在講習慣 → 回到第一式（現在＋現在），不是預測',
        '⚠️ si → s\' 只在 il / ils 前面：S\'il pleut…',
        '⚠️⚠️ si on、si elle、si tu 都不縮寫（老師說很多法國人自己也寫錯成 si il）',
        '兩個子句順序可以對調：Tu peux passer chez moi si ça t\'arrange',
        'B1 之後才會學另外兩式（假設、悔恨），見記憶宮殿 6-6-1',
      ],
      examples:[
        { fr:'Si je veux lire, je vais à la bibliothèque.', zh:'如果我想看書，我就去圖書館。（現在式＋現在式）' },
        { fr:'Si tu es malade, va à la pharmacie !', zh:'如果你不舒服，就去藥局！（現在式＋命令式，語氣強）' },
        { fr:'S\'il pleut, on peut aller au Centre de la BD.', zh:'如果下雨，我們可以去漫畫中心。（si + il → s\'il）' },
        { fr:'Si on part vivre sur une île déserte…', zh:'如果我們去荒島生活…（⚠️ si on 不縮寫）' },
        { fr:'Si tu passes une semaine sans ordi et sans smartphone, tu perdras l\'habitude.', zh:'如果你一週不用電腦跟手機，你就會戒掉這個習慣。（現在式＋未來式，第28課）' },
        { fr:'Quand tu auras 18 ans, je t\'achèterai un ordinateur.', zh:'你18歲的時候，我會買一台電腦給你。（⭐ quand ＋ 未來 ＋ 未來＝確定會發生）' },
        { fr:'En général, si je dois aller dans un endroit que je ne connais pas, je mets mon GPS.', zh:'一般來說，如果我要去不認識的地方，我就開 GPS。（⚠️ en général＝習慣，回到現在＋現在）' },
      ]}},

  { id:'tout-chaque', name:'Tout / chaque (全部 vs 每一個)', icon:'🔢', zone:'A2', cat:'base',
    lessons:[26,51,52], topics:['tout-chaque'], unlocked:true,
    rule:{
      title:'tout / toute / tous / toutes vs chaque — 整批看還是一個一個看',
      why:'這兩個字中文都可以翻成「每」，但法文分得很清楚：chaque 是把東西一個一個拆開看，所以後面永遠是單數，而且 chaque 本身完全不變化；tout 是把東西當成一整批看，所以它要跟那批名詞配合性數，後面通常還帶著冠詞（tous les jours）。第三種身分最容易漏掉——tout 也可以單獨當中性代名詞用，意思是「所有東西」（Tout va bien），這時它不配合任何東西，永遠寫 t-o-u-t。⚠️ 真正的陷阱在於 tout 跟 tous 唸起來一模一樣，所以這是一條「用看的」規則不是「用聽的」規則：要寫對只能回頭看名詞是什麼性數。',
      points:[
        'chaque ＋ 單數名詞，chaque 永遠不變化 → Chaque qualité peut cacher un défaut',
        'tout / toute / tous / toutes 要跟名詞配合性數 → J\'aime tous les aspects de sa personnalité',
        '⚠️ tout 跟 tous 同音——只能靠後面的名詞決定寫法',
        'tout 當中性代名詞＝「所有東西」時不變化 → Tout va bien / Tout ira bien',
        'tous les ＋ 數字 ＋ 時間＝每隔多久一次 → tous les trois mois（⚠️ 這個結構不能換 chaque）',
        '很多情況兩個都對：tous les jours ＝ chaque jour、toutes les semaines ＝ chaque semaine',
        '⚠️ chaque 要指到「一個一個」的單位：chaque membre de ma famille，不是 chaque famille',
        'passer ＋ 時間 ＋ à ＋ 原形：J\'ai passé toute l\'année à jouer au golf',
      ],
      examples:[
        { fr:'Chaque qualité peut cacher un défaut.', zh:'每個優點都可能藏著一個缺點。（chaque ＋ 單數）' },
        { fr:'J\'aime tous les aspects de sa personnalité.', zh:'我喜歡他個性的每一面。（tous ＋ 陽性複數）' },
        { fr:'Toutes les qualités ont un opposé positif.', zh:'所有優點都有正面的另一面。（toutes ＋ 陰性複數）' },
        { fr:'Tout va bien.', zh:'一切都好。（中性代名詞，不變化）' },
      ]}},

  { id:'pronoms-possessifs', name:'Pronoms possessifs (le mien…)', icon:'🔖', zone:'A2', cat:'pronoms',
    lessons:[27], topics:['pronoms-possessifs'], unlocked:true,
    rule:{
      title:'所有格代名詞 — 名詞被吃掉了，所以後面什麼都不接',
      why:'英文的 my 跟 mine 是同一件事的兩個形狀：my 後面一定要說出東西（my shoes），mine 後面什麼都不說（it\'s mine）。法文完全一樣——mon／ton／son 是形容詞，後面接名詞；le mien／le tien／le sien 是代名詞，把「所有格＋名詞」整組收掉。因為名詞被收進代名詞裡了，它必須自己帶著那個名詞的性數，所以配合的對象永遠是「東西」不是「人」：一個男生說「我的照片」也是 la sienne，因為 photo 是陰性。定冠詞是這組字的身分證——沒有 le／la／les 就不成立。至於 nôtre／vôtre 頭上那頂帽子，它不只是區分記號，還帶著發音：形容詞 notre／votre 的 o 是開口 [ɔ]，代名詞 nôtre／vôtre 的 o 是閉口 [o]（⚠️ 老師課堂說「聽起來一樣」，那是口語把兩個音中和掉的實際現象，不是標準——寫一定要分，考試與正式場合唸也要分）。leur 那一行則完全不變，沒有這個問題。',
      points:[
        '結構：定冠詞 ＋ mien／tien／sien／nôtre／vôtre／leur，後面不接名詞',
        '⚠️⚠️ 配合的是「被代替的名詞」不是擁有者：sa photo → la sienne（不管他是男是女）',
        'je: le mien / la mienne / les miens / les miennes',
        'tu: le tien / la tienne / les tiens / les tiennes',
        'il·elle·on: le sien / la sienne / les siens / les siennes',
        'nous: le nôtre / la nôtre / les nôtres（陰陽同形）',
        'vous: le vôtre / la vôtre / les vôtres（陰陽同形）',
        'ils·elles: le leur / la leur / les leurs（陰陽同形，且不加帽子）',
        '⚠️ nôtre／vôtre 當代名詞時有 accent circonflexe，形容詞 notre／votre 沒有',
        '⚠️ 複數整組加 s：les leurs、les nôtres、les vôtres（課文的 pas les leurs＝不是他們的臉）',
        'à ＋ les nôtres → aux nôtres（跟一般冠詞縮合一樣）',
      ],
      examples:[
        { fr:"C'est ma photo de profil. → C'est la mienne.", zh:'這是我的大頭照。→ 這是我的。（photo 陰性單數）' },
        { fr:'Ton appareil photo est en panne ? Prends le mien.', zh:'你的相機壞了？拿我的。（appareil 陽性單數）' },
        { fr:'Ce sont mes chats. → Ce sont les miens.', zh:'這些是我的貓。（chat 陽性複數 → les miens）' },
        { fr:"C'est votre texte ? Oui, c'est le vôtre.", zh:'這是您的文章嗎？是的，是您的。（帽子別忘了）' },
        { fr:'Des gens qui ont des intérêts semblables aux nôtres.', zh:'興趣跟我們相近的人。（à ＋ les nôtres）' },
      ]}},

  { id:'futur-simple', name:'Le futur simple', icon:'🚀', zone:'A2', cat:'verbe-temps',
    lessons:[27], topics:['futur-simple'], unlocked:true,
    rule:{
      title:'簡單未來式 — 原形整個留著，字尾就是 avoir 的現在式',
      why:'未完成過去式要先想現在式的 nous 再換字尾，中間隔了一步；簡單未來式沒有那一步——直接拿原形當骨架。字尾也不是新東西，就是 avoir 的現在式 ai／as／a／ons／ez／ont 黏在後面（這是歷史真相：拉丁文用「原形＋habere」表達「我有這件事要做」，久了黏成一個字，所以未來式字面上是「我有得做」）。骨架是原形，代表中間那個 r 一定在，這就是辨認未來式最可靠的訊號：écrivais 有 v 是過去、écrirai 有 r 是未來。不規則的部分只有字根，字尾一個都沒變過，所以背的量比看起來少很多。',
      points:[
        '規則式：原形 ＋ ai / as / a / ons / ez / ont（＝avoir 的現在式）',
        '⚠️ -re 動詞去掉最後的 e：prendre → je prendrai',
        '⚠️⚠️ 骨架是原形不是現在式：écrire → j\'écrirai（⛔ 不是 écriverai；imparfait 才看 nous écrivons）',
        '不規則只在字根：avoir→aur-、être→ser-、faire→fer-、aller→ir-、voir→verr-、savoir→saur-',
        '不規則（續）：devoir→devr-、pouvoir→pourr-、vouloir→voudr-、(de)venir→(de)viendr-',
        '⚠️ 無人稱動詞只有 il 這一格：falloir → il faudra、pleuvoir → il pleuvra',
        '⚠️⚠️ quand ＋ 未來事件時，法文兩邊都用未來式（中文的「當…時」會讓人誤用現在式）',
        '用途：預測、計畫、承諾、書面與正式場合；口語講馬上要做的事仍用 aller ＋ 原形',
        '⚠️ acheter 這類要加 accent：j\'achèterai',
      ],
      examples:[
        { fr:'Demain, je prendrai ma voiture.', zh:'明天我會開我的車。（-re 去掉 e）' },
        { fr:'Quand nous irons au salon, tu viendras avec nous ?', zh:'我們去展覽時你會來嗎？（兩邊都是未來式）' },
        { fr:'Il y aura des robots partout, ce sera comme dans les films.', zh:'到處都會是機器人，就像電影裡一樣。' },
        { fr:'Quand le prof ne pourra pas venir, il donnera ses cours à distance.', zh:'老師不能來的時候，他會遠距上課。' },
        { fr:'Il faudra apprendre vite.', zh:'到時候得學得快。（falloir 只有 il 這一格）' },
      ]}},

  { id:'pronom-on', name:'Le pronom on (三種意思)', icon:'🙋', zone:'A2', cat:'pronoms',
    lessons:[9,28], topics:['on-vs-nous'], unlocked:true,
    rule:{
      title:'le pronom on — 一個字三種意思，但變位只有一種',
      why:'on 不是「nous 的口語版」這麼簡單，它其實是法文用來**把主詞模糊掉**的工具。當你不想說（或不知道）動作是誰做的，法文不像英文有 someone／people／we 三個字可選，它就丟一個 on 出來，讓聽的人自己從情境補。所以判斷 on 是哪一種，靠的不是文法而是**句子在講誰的事**：講一個對所有人成立的通則就是 les gens、講一件不知道誰幹的事就是 quelqu\'un、說話者自己在裡面就是 nous。也因為 on 本質上是個「第三人稱的空位」，它的變位永遠跟 il / elle 一樣——這一格不會因為它代表「我們」就變。',
      points:[
        'on ＝ quelqu\'un（某人）：不知道也不在乎是誰 → On a volé mon téléphone.',
        'on ＝ les gens（大家、人們）：對所有人成立的通則 → Dans ce pays, on aime les nouvelles technologies.',
        'on ＝ nous（我們）：口語幾乎都用 on，nous 太正式 → On va au salon des innovations.',
        '⚠️⚠️ 不管哪一種意思，**變位永遠照 il / elle**：⛔ on visiteras → ✅ on visitera',
        '⭐ 書面唯一的線索：on ＝ nous 時，過去分詞／形容詞可以配合成複數 → On est allés à la RoboCup.',
        '⚠️ 判斷法：把 quelqu\'un／les gens／nous 三個都代進去唸一次，只有一個講得通',
        '⚠️ 句子裡出現 chez moi、mon téléphone 這種「我的東西」時，on 通常不是 nous',
      ],
      examples:[
        { fr:'On a volé mon téléphone.', zh:'有人偷了我的手機。（＝quelqu\'un）' },
        { fr:'Dans ce pays, on aime beaucoup les nouvelles technologies.', zh:'在這個國家，大家很喜歡新科技。（＝les gens）' },
        { fr:'On va au salon des innovations.', zh:'我們要去創新展。（＝nous）' },
        { fr:'Quand on vit sans téléphone, on est plus libre.', zh:'人不用手機的時候比較自由。（＝les gens，⚠️ 不是 nous）' },
        { fr:'Quand on ira à Paris, on visitera le musée.', zh:'我們去巴黎的時候會參觀博物館。（⚠️ on 照 il 變位，沒有 -s）' },
      ]}},

  { id:'conseils', name:'Conseils & obligations', icon:'💡', zone:'A2', cat:'verbe-mode',
    lessons:[11,13,29,30], topics:['giving-advice','ilfaut-devoir','interdiction-demande'], unlocked:true,
    rule:{
      title:'建議與義務 — il faut / devoir / conseiller',
      why:'兩種義務、兩個來源：il faut 的 il 是假主詞（跟 il pleut 的 il 一樣，沒有人在那裡）——「（世界）需要…」，所以是不針對誰的一般義務；devoir 本義是「欠」（現在還這樣用：il me doit 10 euros 他欠我10歐），你「欠」這個動作＝你個人有義務做——這就是兩者分工的全部邏輯。Défense de / Merci de 是公告體：名詞開頭、不指名道姓，跟中文「禁止吸菸」同一種語氣。',
      points:[
        'il faut + 原形 = 一般性的「必須/該」（不指定誰）：Il faut boire de l\'eau',
        'devoir + 原形 = 個人義務：je dois / tu dois / il doit / nous devons / vous devez / ils doivent',
        '給建議：Je te conseille de + 原形；Tu peux + 原形（軟性建議）',
        '禁止/請求：Défense de + 原形（禁止…）；Merci de + 原形（請…，公告用語）',
        '⭐ 2026-08-31（第29課）義務四式：il faut ＋ 原形／il est nécessaire de／il est indispensable de／vous avez l\'obligation de',
        '⭐ 對應的禁止四式：il ne faut pas ＋ 原形／il est interdit de／il est défendu de／vous ne devez pas',
        '⚠️⚠️ 只有 il faut 與 vous devez 直接接原形，其餘一律 de ＋ 原形（兩個動詞就兩個 de：de manger et de boire）',
        '⚠️ 語感：interdit 比較硬（真的違規），défendu 比較軟（勸阻、對你不好）',
        '⚠️⚠️ 反身動詞的**肯定**命令式，代名詞放動詞後面加連字號、te 變 toi：Lavez-vous les mains !／Brosse-toi les dents.',
        '⚠️ 否定命令式的代名詞又回到動詞前面：Ne vous lavez pas les mains ici.',
        '⭐ 2026-09-04（第30課）：課文D「La charte Locmiam」是這整組義務／禁止句型的真實應用——一份 APP 使用規範幾乎全用這套句型寫成',
      ],
      examples:[
        { fr:'Il faut faire du sport tous les jours.', zh:'每天都要運動。（一般義務）' },
        { fr:'Je te conseille de faire du sport.', zh:'我建議你做運動。（conseiller de）' },
        { fr:'Défense de marcher sur la pelouse.', zh:'禁止踐踏草坪。' },
        { fr:'Dans ce restaurant, il faut réserver la table à l\'avance.', zh:'在這家餐廳必須事先訂位。（il faut 不加 de）' },
        { fr:'Dans le métro taïwanais, il est interdit de manger et de boire.', zh:'台灣捷運裡禁止飲食。（兩個原形各自帶 de）' },
        { fr:'Lavez-vous les mains !', zh:'請洗手！（反身動詞的肯定命令式，代名詞後移）' },
        { fr:'Il est interdit de vendre vos plats de manière régulière. La vente doit rester occasionnelle.', zh:'禁止定期販售你的菜，銷售必須維持在偶爾的程度。（第30課 charte Locmiam）' },
      ]}},

  { id:'restriction-ne-que', name:'La restriction : ne...que', icon:'🎯', zone:'A2', cat:'negation',
    lessons:[30,51], topics:['restriction-ne-que'], unlocked:true,
    rule:{
      title:'ne...que — 限制，不是否定',
      why:'ne...que 長得像否定句（有 ne），但骨子裡是「只」，跟 pas／jamais／rien 那一組真正的否定完全不同陣營——它限制的是「數量、範圍」，不是「有沒有發生」。可以直接換成 uniquement／juste／seulement，換完句子的邏輯完全不變，這是判斷它是不是這個文法點最快的測試：換得過就是限制，換不過就是別的。也因為它不是真否定，跟 en、pronom 疊用時完全不衝突，反而是口說評論最常見的疊法（je n\'en dis que du bien）。',
      points:[
        'ne/n\' 放動詞前面，que/qu\' 放動詞後面：Je ne mets que 4 étoiles sur 5.',
        '可以換成同義字：uniquement／juste／seulement，意思不變',
        '⚠️⚠️ pas que ≠ ne...que：pas que＝不只（Elle n\'achète pas que des produits sains.）；ne...que＝只',
        '⭐ ne...plus que＝現在只剩下…（plus＝不再 ＋ que＝限制）：Il ne mange plus que du poulet.',
        '⭐⭐ 常跟 pronom en 疊用：en 收掉那個東西，que 限制數量或頻率——Je n\'en bois qu\'une fois par semaine.',
        '母音開頭用 qu\'：Je ne suis qu\'allergique aux œufs.',
        '⭐ 餐廳評論最愛用的兩句固定搭配：je ne mets que + 星數／je ne peux en dire que du bien',
      ],
      examples:[
        { fr:'Ce restaurant ne propose que des plats à base de riz.', zh:'這間餐廳只提供以米為主的菜。' },
        { fr:'Elle ne mange que les légumes de son potager.', zh:'她只吃自己菜園種的菜。' },
        { fr:'Je ne mets qu\'une étoile, et encore, je suis gentil.', zh:'我只給一顆星，而且已經算客氣了。' },
        { fr:'Je suis ravi(e) de cette expérience ; je ne peux en dire que du bien.', zh:'我對這次體驗非常滿意；我只能說它的好話。（en＋ne...que 疊用）' },
        { fr:'Nous n\'allons que dans des restaurants sans étoile.', zh:'我們只去沒有星等的餐廳。' },
        { fr:'Ce chef n\'a eu que de bonnes critiques.', zh:'這位主廚只得到好評。（critique 在法文可正可負，跟英文假朋友要小心）' },
      ]}},

  { id:'indicateurs-temps', name:'Les indicateurs de temps (2)', icon:'📅', zone:'B1', cat:'base',
    lessons:[56], topics:['indicateurs-temps-recit'], unlocked:true,   // 12-07 第56課 B1 p.89
    rule:{
      title:'時間詞有兩套 — 先問「我是從現在算，還是從故事裡那天算」',
      why:'hier／demain／la semaine prochaine 都是從「說話的現在」往前往後算；講過去的故事時，參考點是故事裡的那一天，就要換成 la veille／le lendemain／la semaine suivante。用錯了別人會聽成真的昨天、明天（老師：講過去的事說 demain，別人會以為你在講明天）。',
      points:[
        '以現在為準：hier／aujourd\'hui／demain；la semaine dernière／cette semaine／la semaine prochaine；le mois dernier／ce mois-ci／le mois prochain',
        '以那天為準：la veille／ce jour-là／le lendemain；la semaine d\'avant・précédente／cette semaine-là／la semaine d\'après・suivante；le mois d\'avant・précédent／ce mois-là／le mois d\'après・suivant',
        'demain 只能講未來；le lendemain 參考點在過去就是過去、在未來就是未來：Le lendemain de Noël, je vais à Paris',
        '🎙 老師補的：le surlendemain＝那天的再隔天（不說 après-lendemain）',
        '-ci＝現在這個；-là＝故事裡那個：ce mois-ci ≠ ce mois-là',
        '以那天為準常配 plus-que-parfait：Au début du voyage, on s\'était mariés l\'année précédente',
      ],
      examples:[
        { fr:"Elle a acheté ses billets et le lendemain elle était dans l'avion !", zh:'她買了票，隔天就在飛機上了！（B1 p.89 練習 2b）' },
        { fr:"Il est allé à l'ambassade mais, ce jour-là, c'était fermé.", zh:'他去了大使館，但那天沒開。（B1 p.89 練習 2e）' },
        { fr:"Le mois prochain, je vais en France. Et le mois suivant, je vais à Hong Kong.", zh:'下個月我要去法國，再下一個月去香港。（🎙 老師）' },
      ]}},

  { id:'duree-temps', name:'La durée (pendant · depuis · il y a)', icon:'⏳', zone:'A2', cat:'base',
    lessons:[16,19,45], topics:['duree'], unlocked:true,   // 10-25 第45課 B1 p.19：多了 dans／pour／en／ça fait… que
    rule:{
      title:'時間表達四天王 — 問自己「事情結束了沒」',
      why:'法文切時間只看一件事：括號閉合了沒。pendant 是閉合的括號（一段有頭有尾的時間），il y a 是往回量到過去的一個點，depuis 是開口的括號——起點在過去、另一端還連著現在。「depuis 要配現在式」不是例外，是法文最誠實的地方：事情現在還在發生，當然用現在式（J\'habite ici depuis deux ans＝我現在還住著）。中文和英文都用過去式講這種句子，所以這格才需要特別練。',
      points:[
        'pendant + 時長 = 一段（已結束或明確起訖）：J\'ai travaillé pendant trois ans',
        'depuis + 起點/時長 = 到現在還在繼續：J\'habite ici depuis deux ans（動詞用現在式！）',
        'il y a + 時長 = …之前（過去一個時間點）：Ils ont déménagé il y a dix jours',
        'à + 年紀 = 在幾歲時：Je suis arrivée en France à deux ans',
        'longtemps（很久）/ toujours（一直）當副詞直接放動詞後',
        '⭐ 第45課：dans + 時長 = …之後（未來）：Il reviendra dans deux jours',
        '⭐ 第45課：pour + 時長 = 預定多久：Je pars pour deux semaines',
        '⭐ 第45課：en + 時長 = 花多久完成：Elle a couru cinq kilomètres en 34 minutes（🎙 不能說 « fini pendant deux heures »）',
        '⭐ 第45課：ça fait + 時長 + que ＝ depuis：Ça fait deux ans que j\'habite à Toulouse',
      ],
      examples:[
        { fr:"J'habite ici depuis deux ans.", zh:'我住在這裡兩年了（還住著→depuis+現在式）。' },
        { fr:'Ils ont déménagé il y a dix jours.', zh:'他們十天前搬家了。（il y a=之前）' },
      ]}},

  { id:'heure', name:"L'heure (officielle · courante)", icon:'🕐', zone:'A2', cat:'base',
    lessons:[24], topics:['numbers-dates-heure'], unlocked:true,
    rule:{
      title:'報時的兩套系統 — 半點是分界線，它站在 et 那一邊',
      why:'法文有兩套報時法，不是「正式/隨便」的差別，是兩種不同的計數方式。官方版（24 小時制）是行政與交通系統的產物——火車時刻表不能有 am/pm 的歧義，所以直接把數字唸完，treize heures quarante-cinq。口語版留著更古老的邏輯：人講時間是看鐘面指針，快到整點時你講的不是「一點四十五」，是「差一刻到兩點」。所以 moins 不是文法規則，是「指針已經過半、眼睛自動去看下一個整點」這件事的語言化。半點之所以不能說 moins，是因為指針正好在正中間——它還沒開始往下一個整點靠，你也就還沒有理由改用倒數。',
      points:[
        '官方版（考卷／電視表／車票）：24 小時制，直接唸數字 → treize heures quarante-cinq',
        '口語版（講話）：12 小時制，用鐘面 → deux heures moins le quart',
        '過半之前用 et：et quart（+15）、et demie（+30）、et vingt（+20）',
        '過半之後改看下一個整點差多少，用 moins：moins vingt、moins le quart、moins dix',
        '⚠️⚠️ 半點只能說 et demie，不可以說 moins trente／moins la demie（老師當場糾正過）',
        '⚠️ le quart＝15 分鐘、la demie＝30 分鐘，兩個字不可以混用',
        'heure 是陰性，所以配 une heure、demie 要加 e（見記憶宮殿 9-4-3）',
        '兩套都要會：考題寫官方版（看得懂才找得到答案），老師問你時用口語版（聽得懂才答得出來）',
      ],
      examples:[
        { fr:'Il est treize heures quarante-cinq.', zh:'13:45（官方版，考卷上的寫法）' },
        { fr:'Il est deux heures moins le quart.', zh:'差一刻兩點（口語版，同一個時間）' },
        { fr:'Il est une heure et demie.', zh:'一點半（⚠️ 半點一律 et demie，不能用 moins）' },
        { fr:'À quelle heure commence l\'atelier de cuisine ?', zh:'烹飪工作坊幾點開始？' },
      ]}},

  { id:'cause-consequence', name:'La cause et la conséquence', icon:'➡️', zone:'A2', cat:'discours',
    lessons:[33,51], topics:['cause-consequence'], unlocked:true,   // 09-14（第33課）主文法
    rule:{
      title:'因果連接詞 — 先分方向（原因往前指／結果往後推），再看後面接什麼、在哪裡用',
      why:'原因和結果是同一條因果線的兩端，連接詞只是決定你站在哪一端講話：站在結果這邊回頭指原因，用 parce que／car／grâce à／à cause de；站在原因這邊往下推結果，用 donc／alors／c\'est pourquoi。方向定了之後剩下兩個岔路，都不是新規則：① 後面接名詞還是句子——grâce à、à cause de 本身是介系詞，介系詞只能接名詞，所以 à／de 碰到 le／les 照樣縮成 au、aux、du、des；要接一整個句子就得換 parce que（que 就是專門帶子句的）。② 口說還是書面——car、donc、c\'est pourquoi、c\'est pour cela que 偏書面，alors、c\'est pour ça que 偏口說；c\'est pour ça que 跟 c\'est pour cela que 其實是同一句，ça 就是 cela 在嘴裡被磨短的樣子。car 不能單獨回答 Pourquoi ? 也是結構決定的：car 是對等連接詞，任務是把兩個句子並排接起來，前面沒有句子就沒東西可接；parce que 帶的是從屬子句，可以自己站出來當答案。grâce à 裡的 grâce 是「恩典、感謝」，本身就帶謝意，所以只接好事。',
      points:[
        '原因＋句子：parce que（口說書面都可以）／car（主要書面）→ Des journalistes utilisent Twitch parce que／car c\'est interactif',
        '原因＋名詞：grâce à（正面）／à cause de（負面）→ grâce aux réseaux sociaux、à cause du mauvais temps、à cause d\'Internet',
        '結果：donc（主要書面，可放句首或動詞後面）／alors（主要口說）',
        '結果：c\'est pourquoi／c\'est pour cela que（書面）／c\'est pour ça que（口說）；que 碰母音 → c\'est pour cela qu\'ils',
        '⚠️ 回答 Pourquoi ? 只能用 Parce que…，⛔ 不能用 Car…',
        '⚠️ 方向別搞反：後半句回答「為什麼」→ parce que／car；回答「所以怎樣」→ donc／alors（第33課當堂用 donc 帶原因被糾正）',
        '⭐ 口訣 Mais où est donc Ornicar ?＝七個對等連接詞 mais／ou／et／donc／or／ni／car',
        '⭐ ni … ni 要配 ne：Ce n\'est ni bon ni mauvais（口語常省 ne）',
      ],
      examples:[
        { fr:'Grâce à Twitch, les médias classiques essaient de toucher un public plus jeune et plus connecté.', zh:'多虧了 Twitch，傳統媒體試著接觸更年輕、更常上網的觀眾。（正面原因＋名詞）' },
        { fr:'À cause d\'Internet, la presse papier a des difficultés.', zh:'因為網路，紙本報紙經營困難。（負面原因＋名詞）' },
        { fr:'Les articles sont trop longs, c\'est pourquoi je ne lis que les titres.', zh:'文章太長，所以我只看標題。（書面結果）' },
        { fr:'J\'adore l\'actualité et la BD, alors je me suis abonné à La Revue Dessinée.', zh:'我超愛時事和漫畫，所以訂了《La Revue Dessinée》。（口說結果）' },
        { fr:'Le succès de Twitch n\'a donc rien d\'étonnant.', zh:'所以 Twitch 會成功一點也不奇怪。（donc 放動詞後）' },
      ]}},

  { id:'subjonctif', name:'Subjonctif présent', icon:'🌀', zone:'A2', cat:'verbe-mode',
    lessons:[34,46,53], topics:['subjonctif-present'], unlocked:true,   // 09-15（第34課 Édito A2 p.117）從 B1 佔位點搬來解鎖；verb_sprint／dashboard 的 gram:'subjonctif' 本來就指這個 id
    rule:{
      title:'虛擬式現在 — 不是在報告事實，是把動作放進「必須／評價」的框框',
      why:'直陳式在說「這件事是真的」；虛擬式在說「我對這件事的要求或看法」——Il faut que tu regardes 不是說你正在看，而是把「你看」這件事放進必要的框框。所以開關在主句：il faut que、il est important que 表達必要，c\'est bien que、c\'est normal que（il est／c\'est ＋ 形容詞或 bien ＋ que）表達評價。形也沒有新東西，全部借你會的：je／tu／il／ils 拿現在式 ils 的字根（ils informent → inform-）加 e／es／e／ent，nous／vous 直接跟 imparfait 一樣。所以 -er 動詞的 je／tu／il／ils 聽起來跟現在式一模一樣，真正會露出馬腳的只有三種：nous／vous 多出來的 i（que nous mangions）、字根本來就跟 je 形不同的動詞（ils finissent → que je finisse），以及少數真的不規則的 être／avoir／aller／faire。',
      points:[
        '觸發（必要）：il faut que、il ne faut pas que、il est important que、il est indispensable que',
        '觸發（評價）：c\'est bien que、c\'est normal que、c\'est très bien que',
        'je／tu／il／ils：現在式 ils 的字根 ＋ e／es／e／ent（ils informent → que j\'informe）',
        'nous／vous：跟 imparfait 一樣（que nous informions、que vous informiez）',
        '⭐ -er 動詞 je／tu／il／ils 跟現在式同形；-ir 等字根跟著 ils：ils finissent → que je finisse、ils dorment → que je dorme',
        '⚠️⚠️ que nous mangions，⛔ 不是 mangeons（🎙 老師：很多法國人口語也講錯）',
        '不規則：être → sois／soit／soyons／soient；avoir → aie／ait／ayons／aient；aller → aille／allions；faire → fasse／fassions',
        '⚠️ aie／aies／ait／aient 全部唸 [ɛ]，跟 j\'ai 同音，只能看拼字',
        'il faut ＋ 原形＝泛指；il faut que ＋ 虛擬式＝指定某人（⭐ 第46課 B1 p.29 再整理：講自己也是指定的人 → Il faut que j\'apprenne le français；il est nécessaire／important 接原形要加 de）',
        '⭐ 第41課：pour que（為了讓…）後面也接虛擬式——Pour que votre chat se sente bien… ；savoir → que ses camarades sachent',
      ],
      examples:[
        { fr:'Il faut que tu fasses attention sur les réseaux sociaux.', zh:'你在社群網路上要小心。（faire → fasses）' },
        { fr:'Il est important qu\'ils s\'adaptent aux différents publics.', zh:'它們要適應不同的受眾，這很重要。' },
        { fr:'C\'est très bien que les personnes âgées soient plus connectées.', zh:'老年人更常上網，這很好。（評價 → soient）' },
        { fr:'Il ne faut pas que vous postiez de photos de vos enfants.', zh:'你們不可以貼小孩的照片。（vous 形＝imparfait）' },
        { fr:'Aujourd\'hui, il faut absolument que j\'aille voir l\'immigration.', zh:'今天我一定得去一趟移民局。（aller → aille）' },
      ]}},

  { id:'conditionnel', name:'Conditionnel présent', icon:'🎀', zone:'A2', cat:'verbe-mode',
    lessons:[35,36,50], topics:['conditionnel-present'], unlocked:true,   // 09-22（第35課 Édito A2 p.128）；B1 的 'futur' 佔位點 name 寫「Futur & conditionnel」，兩半現在都在 A2 各自解鎖了
    rule:{
      title:'條件式現在 — 把同一句話從「我要」調成「我想，是不是可以」',
      why:'未來式講的是「時間上的之後」；條件式講的是「現實上隔一層」——動作沒有真的發生，只是想要、建議、提議，所以說出口就不會像命令。它的零件全部是借來的，一個新東西都沒有：詞幹跟未來式一模一樣（整個原形，那個 r 一定在），字尾跟未完成過去一模一樣（-ais／-ais／-ait／-ions／-iez／-aient）。所以可以直接記成「未來式的 r ＋ 過去的字尾」＝本來會發生、但現在只是想想。也因為這樣，它最容易跟左右兩邊搞混：跟未來式只差一個 i（aimerions／aimerons），跟未完成過去只差一個 r（aimerait／aimait）。',
      points:[
        '形成：原形（-re 去掉 e）＋ -ais / -ais / -ait / -ions / -iez / -aient',
        '四個用途：① 禮貌請求 ② 表達願望 ③ 給建議 ④ 提議',
        '⚠️ 跟 futur 差一個 i：nous aimerions（條件式，有 i）vs nous aimerons（未來式，沒有 i）',
        '⚠️ 跟 imparfait 差一個 r：elle aimait（以前喜歡，沒有 r）vs elle aimerait（會想要，有 r）',
        '不規則詞幹跟 futur simple 完全一樣：avoir→aur-、être→ser-、faire→fer-、aller→ir-、voir→verr-、savoir→saur-',
        '不規則（續）：pouvoir→pourr-、vouloir→voudr-、devoir→devr-、venir→viendr-、il faut→il faudrait',
        '⭐⭐ 🎙 老師的考試定位：這個時態「看得懂就好，不用會講」——真正要產出的只有三個：je voudrais、tu pourrais／on pourrait、j\'aimerais',
        '⭐ On pourrait… 不只是「可以嗎」，更常是提議「我們可以…啊」',
        '第36課第五個用途：想像不是真的事、做假設——Dans un monde sans argent, il n\'y aurait pas de banques.',
        '🎙 跟未來式的分法：Nous n\'achèterons pas…＝宣布決定；Nous n\'achèterions pas…＝在想像',
        '⚠️ 搭 si 的標準用法：si＋imparfait → conditionnel（Si j\'avais…, j\'aurais…）；si＋présent → futur 是另一組（第25課），⛔ 不能交叉',
      ],
      examples:[
        { fr:'Je voudrais un café.', zh:'我想要一杯咖啡。（禮貌請求）' },
        { fr:'Tu pourrais me donner plus d\'informations s\'il te plaît ?', zh:'你可以給我多一點資訊嗎？（禮貌請求）' },
        { fr:'J\'aimerais arrêter d\'acheter du matériel de sport.', zh:'我想不要再買運動器材了。（願望）' },
        { fr:'Tu devrais refaire tes photos !', zh:'你應該重拍照片！（建議）' },
        { fr:'Ça te dirait d\'en discuter ?', zh:'你想聊聊這件事嗎？（提議）' },
        { fr:'On pourrait louer des kayaks !', zh:'我們可以租獨木舟啊！（提議）' },
      ]}},

  // ═══ B1（已教的部分）══════════════════════════════════════
  { id:'relatifs', name:'Pronoms relatifs (qui · que · dont · où)', icon:'🔗', zone:'B1', cat:'pronoms',
    lessons:[16,23,58,59], topics:['qui-que'], unlocked:true,   // 12-17 第59課 p.113 練習； 12-13 第58課 Édito B1 p.104 加入 dont
    rule:{
      title:'關係代名詞 qui / que / dont / où — 看子句裡缺的是主詞、受詞、de 後面那個，還是地方',
      why:'法文早就把拉丁文的「格」（主格/受格字尾）丟光了，唯獨在這裡留了一對活化石：qui 是主格（它自己當子句的主詞），que 是受格（子句另有主詞、它當受詞）。所以選 qui 還是 que 從來不是背搭配，是看你挖掉的那個洞原本是主詞還是受詞——qui 後面直接接動詞（洞在主詞位），que 後面先出現新主詞（洞在受詞位）。où 走的是另一條路：它本來就是疑問詞「哪裡」，被借來補「在那個地方」這個洞，所以先行詞看起來像不像地方不是判準，判準是子句裡缺的到底是哪一格。',
      points:[
        'qui 代替主詞（qui後面直接接動詞）：la France est un pays qui change',
        'que 代替受詞（que後面有新的主詞）：c\'est un métier que j\'adore',
        'où 代替地點補語（原句是「介詞＋地方」）：Voici la chambre où je dors.（= je dors dans la chambre）',
        '判斷口訣：關係子句裡「動詞前有沒有人」——沒有→qui、有→que；講的是「在那個地方」→où',
        '老師的測試法：翻成英文能用 where 才是 où；只能用 that / which 就是 qui / que',
        '⚠️ 最常踩的陷阱：先行詞是地方也不一定用 où——la pièce que je préfère（which I prefer，缺的是受詞）、un studio que mes parents ont acheté（買的是那間房＝受詞）',
        'où 也能接時間：le jour où nous nous sommes rencontrés（quand 不是關係代名詞）',
        'qui 永不縮寫；que 母音前變 qu\'：le livre qu\'il lit、un foyer qu\'il aime',
        '⭐ 第58課 dont＝de＋名詞：名詞＋de（les enseignants de l\'école → une école dont les enseignants…）或動詞＋de（parler de → une entreprise dont ils m\'ont parlé）',
        '帶 de 的動詞整塊記：avoir besoin de、avoir envie de、avoir peur de、parler de、rêver de、s\'occuper de、être responsable de、entendre parler de → 都用 dont',
        '⚠️ dont 後面不再用 son／sa／ses 指同一個東西（⛔ une école dont ses enseignants）；指別人可以：la formation dont ses professeurs lui ont parlé（第59課，ses＝他的）；陷阱：un master que … rêvent de faire（缺的是 faire 的受詞 → que）',
      ],
      examples:[
        { fr:"L'homme qui parle est mon prof.", zh:'正在說話的那個人是我老師。（qui+動詞）' },
        { fr:"C'est un métier que j'adore.", zh:'這是一個我熱愛的職業。（que+主詞je）' },
        { fr:"Voici la chambre où je dors.", zh:'這就是我睡的房間。（où＝dans la chambre）' },
        { fr:"Le salon est la pièce que je préfère.", zh:'客廳是我最喜歡的房間。（⚠️ 是 que 不是 où）' },
        { fr:"J'envisage de faire un autre stage dans une entreprise dont ils m'ont parlé.", zh:'我在考慮去他們跟我提過的公司再實習一次。（parler de → dont，第58課）' },
        { fr:"C'est une université dont la réputation est bonne.", zh:'這是一所名聲很好的大學。（la réputation de l\'université → dont，第58課）' },
      ]}},

  // ═══ 未開課（B1/B2 佔位，教到才解鎖） ══════════════════════
  // ⚠️ topics 刻意留空：這是 B1「表達立場/論述」的佔位點，之前掛著 connectors-pour-parceque，
  //    導致 quiz.html 的 getPool() 把第7課 pour/parce que/mais 那 5 題整批當成「超前進度」排除。
  //    pour/parce que 第2/7/16課都教過，不該被鎖。教到 B1 論述時再把新 topic 掛回來。
  { id:'opinions',     name:'Opinions & débats',        icon:'💬', zone:'B1', cat:'discours',    lessons:[], topics:[], unlocked:false },
  { id:'futur',        name:'Futur & conditionnel',     icon:'🌟', zone:'B1', cat:'verbe-temps', lessons:[], topics:[], unlocked:false },   // ⚠️ 佔位點：兩半都已在 A2 各自解鎖（futur-simple 第27課、conditionnel 第35課）→ ⛔ 新的時態不要再掛這裡
  { id:'discours',     name:'Discours indirect',        icon:'💭', zone:'B1', cat:'discours',    lessons:[], topics:[], unlocked:false },
  { id:'pluperfect',   name:'Plus-que-parfait',         icon:'⏪', zone:'B1', cat:'verbe-temps', lessons:[45,52,56], topics:['plus-que-parfait'], unlocked:true,   // 10-25 第45課（Édito B1 p.21）解鎖；12-07 第56課 B1 p.88 跟其他過去時態放一起
    rule:{
      title:'愈過去式 — 過去的過去',
      why:'講過去的故事時，時間軸上已經有一個「過去的參考點」；比那個點更早發生的事，就往後退一格用 plus-que-parfait。做法完全照抄 passé composé，只把助動詞從現在式換成 imparfait——所以它不是新東西，是把你已經會的兩樣拼起來。',
      points:[
        '做法：être／avoir 的 imparfait ＋ 過去分詞（j\'avais dit、elle était allée、nous avions fait、ils étaient partis）',
        '用途：比另一件過去的事更早——J\'ai lu le livre que tu m\'avais conseillé（推薦在前，讀在後）',
        '配合規則跟 passé composé 一樣：être 跟主詞配合（Elles étaient sorties）',
        '⚠️ 反身動詞是間接結構（parler à quelqu\'un）時不配合：Ils s\'étaient parlé',
        '語序跟 passé composé 一樣：Vous n\'étiez jamais venus avant ce soir ?',
        '🎙 老師：有「比某個過去更早」的參考點（avant ce soir）才需要它；沒有的話 passé composé 就好。比 passé composé、imparfait 少用',
        '（第56課）一句裡三個時態各管一件事：Elle n\'avait jamais beaucoup voyagé（更早）et elle a compris（這次發生）pourquoi j\'aimais tant cela（一直以來的狀態）',
        '（第56課）🎙 老師的判斷法：把句子後半拿掉看看——Tu es déjà allée en Asie ? 是現在問；加上 quand tu es partie au Cambodge，參考點變過去 → tu étais déjà allée',
        '（第56課）⚠️ avoir＋直接受詞放前面照樣要配合：ils ne m\'ont pas écoutée（說話的是女生；課堂上老師好像說拿掉 e，課本是對的）',
      ],
      examples:[
        { fr:"J'ai lu le livre que tu m'avais conseillé.", zh:'我讀了你（之前）推薦給我的那本書。' },
        { fr:"Vous n'étiez jamais venus avant ce soir ?", zh:'你們今晚之前從來沒來過嗎？' },
        { fr:"L'aîné, Paul-Émile, était parti faire ses études à Dijon.", zh:'老大 Paul-Émile（那時）已經去第戎念書了。' },
        { fr:"Avant l'été dernier, ses enfants n'étaient jamais partis en colonie de vacances.", zh:'去年夏天以前，他的小孩從沒參加過夏令營。（B1 p.88 練習 5e）' },
        { fr:"J'avais déjà appris le français quand je suis arrivé au Canada.", zh:'我到加拿大的時候，已經學過法文了。（第56課你造的句子）' },
      ]}},
  { id:'cond-passe',   name:'Conditionnel passé',       icon:'😔', zone:'B2', cat:'verbe-temps', lessons:[], topics:[], unlocked:false },
  { id:'subj-passe',   name:'Subjonctif passé',         icon:'🌀', zone:'B2', cat:'verbe-mode',  lessons:[], topics:[], unlocked:false },
  { id:'passe-simple', name:'Passé simple',             icon:'📜', zone:'B2', cat:'verbe-temps', lessons:[], topics:[], unlocked:false },
  { id:'concordance',  name:'Concordance des temps',    icon:'🔄', zone:'B2', cat:'verbe-temps', lessons:[], topics:[], unlocked:false },
  { id:'passive', name:'La forme passive', icon:'🔃', zone:'A2', cat:'verbe-mode',
    lessons:[42,54], topics:['forme-passive'], unlocked:true,   // 10-16（第42課 Édito A2 p.177）從 B2 佔位點就地解鎖（照 gerondif 的做法）；map.html 的 passive 地塊靠同一個 id 連著，⛔ 不要改 id
    rule:{
      title:'被動式 — être ＋ 過去分詞（＋ par 做的人）：時態全看 être',
      why:'主動句和被動句講的是同一件事，只是鏡頭對準的東西不一樣：主動句的主角是「做事的人」（Un botaniste développe la méthode），被動句把「被做的東西」拉到主詞的位置（La méthode est développée par un botaniste），用來強調結果、或根本不想提是誰做的。換的方法很機械：原本的受詞變主詞，原本的動詞一律變成過去分詞，原本是什麼時態就交給 être 去扛。因為主詞換了，過去分詞就像形容詞一樣要跟新主詞配合陰陽單複。',
      points:[
        '結構：主詞 ＋ être（變位）＋ 過去分詞 ＋ par ＋ 做的人',
        '⭐ 時態全看 être：présent est cultivé／passé composé a été cultivé／futur sera cultivé；過去分詞本身不變時態',
        '🎙 passé composé 換成被動：中間加 été（a créé → a été créé）',
        '過去分詞跟主詞配合：La méthode est développée；Les micro-forêts ont été inventées；J\'ai été contactée（Nadia）',
        '換回主動：par 後面那個人變主詞，助動詞／動詞跟著新主詞變（ont été inventées par Akira → Akira a inventé）',
        '⭐（第54課）虛擬式、原形也照同一條：il faut que ce camion libère → que la rue soit libérée；on doit trouver → une solution doit être trouvée（devoir 不動，原形 trouver 變 être trouvé(e)）',
        '（第54課）不寫 par：不知道是誰、不重要、或原本主詞是 on（On a pris les décisions → Les décisions ont été prises）',
        '（第54課）不知道是誰 → 也可以用 on 說主動句：Ma voiture a été volée ＝ On a volé ma voiture',
        '（第54課）se faire／se laisser ＋ 原形也是被動的意思：Ils se sont fait arrêter（fait 永遠不配合、後面維持原形）；Il s\'est laissé convaincre（沒抵抗、讓自己被說動）',
        '⚠️（第54課）被動主詞一定是原本的直接受詞：Pablo s\'est fait remettre la médaille → La médaille a été remise à Pablo（⛔ Pablo a été remis）',
        '⚠️ être ＋ 名詞不是被動：La campagne sera un succès 是主動句',
        '⚠️ 只有能直接接受詞的動詞才能變被動；partir 不行（Ma fille est partie 是複合過去式）',
      ],
      examples:[
        { fr:'La méthode est développée par un botaniste.', zh:'這個方法是一位植物學家發展出來的。（présent；la méthode → développée）' },
        { fr:'Le site a été créé par Chantal Perdigau.', zh:'這個網站是 Chantal Perdigau 創立的。（passé composé → a été）' },
        { fr:'Mon jardin sera cultivé par une personne compétente.', zh:'我的花園將由一位能幹的人照顧耕種。（futur → sera）' },
        { fr:'Les micro-forêts ont été inventées par Akira Miyawaki.', zh:'微型森林是宮脇昭發明的。（陰性複數 → inventées）' },
        { fr:'Une solution doit être trouvée pour protéger ce monument.', zh:'必須找到保護這座古蹟的辦法。（第54課；devoir ＋ être trouvée）' },
        { fr:'Les grimpeurs se sont fait arrêter par la police.', zh:'攀爬者被警察逮捕了。（第54課；se faire ＋ 原形）' },
      ]}},
  { id:'pronoms-demonstratifs', name:'Pronoms démonstratifs', icon:'👉', zone:'A2', cat:'pronoms',
    lessons:[38], topics:['pronoms-demonstratifs'], unlocked:true,   // 10-02 第38課（Édito A2 p.149）
    rule:{
      title:'指示代名詞 — 把名詞拿掉，用 celui／celle／ceux／celles 代替',
      why:'ce／cette／ces 是「這個」後面一定要接名詞；celui 這一組是「這個」把名詞吞進去自己站——所以它一定要知道吞掉的是哪個名詞，陰陽單複跟著那個名詞走。這也是為什麼法文的陰陽性那麼重要：聽到 celle 你就知道對方在講的是陰性的那個東西。',
      points:[
        '四個形：celui（陽單）／celle（陰單）／ceux（陽複）／celles（陰複）',
        '三種接法：＋-ci／-là（這個／那個）、＋qui／que（…的那個）、＋de（某某的那個：celles de ma sœur）',
        '🎙 -ci 是主要的、先講的；-là 用來對比——⛔ 不會先講 celui-là 再講 celui-ci',
        '🎙 後面接 qui／que 就不加 -ci／-là：celle qui est au coin de la rue',
        '泛指「…的人」用 ceux qui：Ceux qui aiment le tourisme local…',
        '⚠️ ceux（那些）≠ eux（他們）；ceci／cela／ça 不分陰陽、不代替特定名詞',
      ],
      examples:[
        { fr:'Tu préfères celui-ci ou celui-là ?', zh:'你比較喜歡這個還是那個？' },
        { fr:'Mes photos sont moins belles que celles de ma sœur.', zh:'我的照片沒有我姊姊的好看。（une photo → celles）' },
        { fr:"J'ai visité beaucoup de pays, mais celui que j'ai préféré, c'est le Sénégal.", zh:'我去過很多國家，但最喜歡的是塞內加爾。' },
      ]}},
  { id:'mise-en-relief', name:'La mise en relief', icon:'🔦', zone:'A2', cat:'discours',
    lessons:[38], topics:['mise-en-relief'], unlocked:true,   // 10-02 第38課（Édito A2 p.156）
    rule:{
      title:'強調句 — C\'est／Ce sont ＋ 要強調的那一塊 ＋ qui／que',
      why:'法文的字序很固定，沒辦法像中文一樣靠把字往前移來強調；所以用 c\'est… qui／que 把要強調的那一塊「框出來」放到最前面。qui／que 的選法跟關係代名詞完全一樣：被框起來的那一塊在後半句是主語用 qui、是受詞用 que。',
      points:[
        '強調主語：C\'est／Ce sont ＋ 名詞／重讀代名詞 ＋ qui ＋ 動詞（C\'est la prof qui a changé ma vie）',
        '強調受詞：C\'est／Ce sont ＋ 名詞／重讀代名詞 ＋ que ＋ 另一個主語（C\'est une expérience que je ne regrette pas）',
        '⚠️ 陷阱：Ce sont les matières qui l\'intéressent——l\' 是受詞，主語還是 les matières → qui',
        'ce qui／ce que 可以放句首：Ce qui est le plus difficile, c\'est l\'organisation du travail',
        '口語常一律用 c\'est（C\'est elles qui…）；🎙 寫的時候用 ce sont',
        '⚠️ 課本 p.156 表格 que 欄的重讀代名詞例句印成了 qui 的句子，是課本的錯',
      ],
      examples:[
        { fr:"C'est vous qui m'avez fait découvrir le théâtre !", zh:'是您讓我發現了戲劇！（主語 → qui）' },
        { fr:"Ce sont des matières que j'ai toujours aimées.", zh:'這些是我一直很喜歡的科目。（受詞 → que＋配合）' },
        { fr:"Ce que ce prof m'a donné, c'est l'amour des livres.", zh:'這位老師給我的，是對書的熱愛。' },
      ]}},
  { id:'discours-rapporte', name:'Le discours rapporté', icon:'🗨️', zone:'A2', cat:'discours',
    lessons:[39], topics:['discours-rapporte','message-formel'], unlocked:true,   // 10-05 第39課（Édito A2 p.159）
    rule:{
      title:'間接引語 — 轉述別人說的話（que）和問的問題（si／ce que／ce qui／疑問詞）',
      why:'直接引語是把原話放進引號；間接引語是把那句話「收進」自己的句子裡，變成一個從屬子句。所以它需要一個接口：陳述句的接口是 que（跟所有 dire que、penser que 一樣）；問句本身就帶著接口（où、pourquoi、comment 直接照搬），只有三個用 est-ce que 組出來的問句要換成能當接口的形式：est-ce que → si、qu\'est-ce que → ce que、qu\'est-ce qui → ce qui。que／qui 的選法跟關係代名詞、強調句一模一樣。',
      points:[
        '轉述陳述句：dire, répondre, affirmer, ajouter, annoncer, déclarer, expliquer, répéter ＋ que',
        '轉述問題：demander, se demander, vouloir savoir, aimer savoir ＋ 疑問詞（où, qui, quand, comment, pourquoi, quel…）',
        'est-ce que（或沒有疑問詞的問句）→ si；⭐ 這裡的 si＝是否，不是「如果」',
        'qu\'est-ce que → ce que（後面接主詞）；qu\'est-ce qui → ce qui（後面接動詞）',
        '⚠️ 代名詞要跟著換：« pour nous » → pour eux；« vous intéresse » → m\'intéresse',
        '⚠️ 「說」的動詞不能接 si／疑問詞；「問」的動詞不能接 que',
        '🎙 最常用的是 Je me demande si…／J\'aimerais savoir si…／Je voudrais savoir ce que…（aimer savoir 用條件式）',
        '🎙 正式訊息用倒裝更客氣：Acceptez-vous de… ?／Pouvez-vous… ?（accepter 要 de，pouvoir 不用）',
      ],
      examples:[
        { fr:"Elle se demande si le CV est utile.", zh:'她在想履歷有沒有用。（est-ce que → si）' },
        { fr:"Elle me demande pourquoi ce poste m'intéresse.", zh:'她問我為什麼對這個職位有興趣。' },
        { fr:"Ils disent que c'est plus facile pour eux d'avoir un CV d'une page.", zh:'他們說一頁的履歷對他們來說比較容易。' },
      ]}},
  { id:'expression-but', name:"L'expression du but", icon:'🎯', zone:'A2', cat:'discours',
    lessons:[41,58], topics:['expression-but'], unlocked:true,   // 10-13（第41課 Édito A2 p.173）
    rule:{
      title:'目的 — pour ＋ 原形，pour que ＋ 虛擬式：看主詞換了沒',
      why:'「為了…」在法文有兩種接法，分界線只有一條：後半句的動作是誰做的。如果還是前半句那個人（公雞叫，是為了公雞自己去通知），就不需要再說一次主詞，直接 pour ＋ 原形。如果換了一個人（母雞叫，是為了讓同伴知道），就要用 pour que 把新的主詞帶出來；而 que 後面的事是「希望發生、還沒發生」的，所以用虛擬式。否定時，pour ne pas 兩個字一起放在原形前面；pour que 則是虛擬式照一般方式否定。',
      points:[
        '同一個主詞 → pour ＋ 原形：Le coq chante pour informer en cas d\'urgence',
        '主詞不同 → pour que ＋ 虛擬式：La poule crie pour que ses camarades sachent qu\'il y a un danger',
        '否定：pour ne pas ＋ 原形（ne pas 一起放前面）；pour que ＋ ne … pas ＋ 虛擬式',
        'pour que 遇母音開頭的主詞 → pour qu\'il、pour qu\'elle',
        '🎙 給建議很常用：Pour que tu sois en forme, je te conseille de faire du yoga',
        '比較正式的說法：dans le but de ＋ 原形',
        '第58課 B1 p.109：pour ↔ afin 可互換——afin de ＋ 原形（⚠️ 有 de）、afin que ＋ 虛擬式；mon objectif, c\'est de ＋ 原形',
      ],
      examples:[
        { fr:"Le coq chante pour informer en cas d'urgence.", zh:'公雞叫是為了在緊急時通知大家。（同一個主詞 → pour）' },
        { fr:"La poule crie pour que ses camarades sachent qu'il y a un danger.", zh:'母雞叫是為了讓同伴知道有危險。（主詞不同 → pour que ＋ 虛擬式）' },
        { fr:"Ils ne buvaient pas d'eau stagnante pour ne pas s'empoisonner.", zh:'牠們不喝不流動的水，以免中毒。（否定 → pour ne pas）' },
        { fr:'Il faut protéger la biodiversité pour que les espèces animales ne disparaissent pas.', zh:'必須保護生物多樣性，物種才不會消失。（pour que 的否定）' },
      ]}},

  { id:'gerondif', name:'Le gérondif', icon:'🌊', zone:'A2', cat:'verbe-mode',
    lessons:[35,59], topics:['gerondif'], unlocked:true,   // 12-17 第59課 Édito B1 p.111 加「條件」用法；09-22（第35課 Édito A2 p.131）從 B2 佔位點就地解鎖；map.html 的 gerondif 地塊靠同一個 id 連著，⛔ 不要改 id
    rule:{
      title:'副動詞 — en ＋ 動詞-ant，把兩件事黏成一句',
      why:'中文可以把兩個動作直接串起來（「他一邊工作一邊唱歌」），法文不行——⛔ Il travaille chante 是壞句。要讓第二個動作降級成「附帶說明」，就得換成一個不標人稱的形式，那就是 gérondif。它回答的是「同時在做什麼」「怎麼做到的」，第59課再加一種：「如果……」（條件）。零件一樣是借的：詞幹取 nous 現在式去掉 -ons（跟 imparfait 取詞幹的方式一模一樣），字尾固定 -ant，前面加 en。⭐ 所以第35課兩個文法點是同一個結構——都在借別的時態的零件，不是新系統：conditionnel ＝未來式詞幹＋未完成過去字尾，gérondif ＝ nous 現在式詞幹＋-ant。',
      points:[
        '形成：en ＋（nous 現在式去掉 -ons）＋ -ant：nous regardons → en regardant',
        '用途①：兩個動作同時發生 — Il travaille en chantant.',
        '用途②：做某事的方式，回答「comment ?」 — Elle est venue en courant.',
        '⭐ 用途③（第59課 B1 p.111）：條件，可以換成 si — En suivant tous les cours, tu pourras passer au niveau supérieur.（＝ Si tu suis tous les cours）',
        '三種用法會重疊：En discutant avec ma petite-fille, j\'ai découvert… 是「透過聊天」也是「聊天的時候」，不用硬分',
        'se 動詞的 se 跟著主詞變：elle … en s\'inscrivant／nous … en nous inscrivant',
        '拼字：prendre → en prenant（一個 n）、voyager → en voyageant（e 留著）、croire → en croyant',
        '不規則只有三個：être → en étant、avoir → en ayant、savoir → en sachant',
        '代名詞夾在 en 和動詞中間：Je fais du jardinage en lui parlant.',
        '⚠️ 取詞幹要先過 nous：boire → nous buvons → en buvant（⛔ 不是 boirant）',
        '⚠️⚠️ 主詞必須跟主句同一個人（課本沒提，但這是 gérondif 的硬規則）',
        '⚠️ 🎙 老師的但書：étant／ayant／sachant 實際上很少用，認得就好，⛔ 別硬塞進作文',
        '⚠️ 同音陷阱：faisant（做）vs faisan（雉雞，沒有 t）',
      ],
      examples:[
        { fr:'Elles cuisinent en écoutant de la musique.', zh:'她們一邊聽音樂一邊做菜。（同時）' },
        { fr:'Elles tricotent en regardant la télévision.', zh:'她們一邊看電視一邊織毛線。（同時）' },
        { fr:'On mange mieux en cuisinant soi-même.', zh:'自己下廚吃得比較好。（方式）' },
        { fr:'Il a vendu son vélo en mettant une annonce sur Leboncoin.', zh:'他靠貼廣告把腳踏車賣掉了。（方式）' },
        { fr:'Je regarde des blogs créatifs en buvant un café.', zh:'我一邊喝咖啡一邊看手作部落格。（boire → nous buvons → buvant）' },
        { fr:'Je fais du jardinage en lui parlant.', zh:'我一邊跟他講話一邊做園藝。（代名詞夾在中間）' },
        { fr:'En travaillant tous les jours, on y arrive.', zh:'每天努力就做得到。（條件，第59課）' },
        { fr:"J'ai appris le français en voyageant dans beaucoup de pays francophones.", zh:'我是靠在很多法語國家旅行學會法文的。（方式，第59課）' },
      ]}},
  { id:'pron-avances', name:'Pronoms avancés (y·en·doubles)', icon:'🔗', zone:'B2', cat:'pronoms', lessons:[], topics:[], unlocked:false },
  { id:'connecteurs',  name:'Connecteurs avancés',      icon:'🧵', zone:'B2', cat:'discours',    lessons:[], topics:[], unlocked:false },
];

/* ── 共用 helper ──────────────────────────────────────────── */

// 階段定義（顯示用）
const GRAM_STAGES = {
  0: { label:'未開課', icon:'🔒' },
  1: { label:'理解',   icon:'📖' },
  2: { label:'半開卷', icon:'🪜' },
  3: { label:'遮規則', icon:'🎯' },
  4: { label:'考題',   icon:'🧪' },
  5: { label:'反射',   icon:'⚡' },
};

// 讀取某文法點目前階段：未開課=0；現役沒記錄=2（全部重走的預設）
function gramStageOf(pointId) {
  const p = GRAM_POINTS.find(x => x.id === pointId);
  if (!p || !p.unlocked) return 0;
  try {
    const st = JSON.parse(localStorage.getItem('clb7_gram_stage') || '{}');
    const rec = st[pointId];
    return rec && typeof rec.stage === 'number' ? rec.stage : 2;
  } catch (e) { return 2; }
}

// 寫入階段（附歷史）
function gramSetStage(pointId, stage, acc) {
  let st;
  try { st = JSON.parse(localStorage.getItem('clb7_gram_stage') || '{}'); } catch (e) { st = {}; }
  const rec = st[pointId] || { hist: [] };
  rec.stage = stage;
  rec.hist = (rec.hist || []).concat([{ d: new Date().toLocaleDateString('zh-TW'), stage, acc: (acc == null ? null : acc) }]).slice(-30);
  st[pointId] = rec;
  localStorage.setItem('clb7_gram_stage', JSON.stringify(st));
}

// topic → 所屬文法點（quiz 選課器標記用）；找不到回傳 null（詞彙類不受框架管）
function gramPointOfTopic(topic) {
  return GRAM_POINTS.find(p => p.topics.indexOf(topic) >= 0) || null;
}

// 檢舉題目池（陣列，元素 {id, d, src, q}）
function gramFlaggedIds() {
  try { return (JSON.parse(localStorage.getItem('clb7_flagged_qs') || '[]')).map(f => f.id); }
  catch (e) { return []; }
}
function gramFlagQuestion(qid, src, qText) {
  let arr;
  try { arr = JSON.parse(localStorage.getItem('clb7_flagged_qs') || '[]'); } catch (e) { arr = []; }
  if (!arr.some(f => f.id === qid)) {
    arr.push({ id: qid, d: new Date().toLocaleDateString('zh-TW'), src: src, q: (qText || '').slice(0, 80) });
    localStorage.setItem('clb7_flagged_qs', JSON.stringify(arr));
  }
  return arr.length;
}
