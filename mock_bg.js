/* mock_bg.js — 🌍 生活與溝通背景（2026-12-09）
   Owen 12-09：「把更多相關需要的資訊全盤讓我了解個大概，不要只有在題目範圍中，當然不要有太多無關緊要的」
              「甚至有相關單字在那個頁面，讓我知道這個主題會有什麼特別的單字」「特殊口說寫作習慣我覺得更需要整理出來」
              （前一輪）「不要洩題、不要為了題目湊故事、題目內容都不要參雜」
   ⛔ 不放任何題目內容；法文只用課本（Édito／Communication essentielle）、french_notes、Lucas 教材裡出現過的說法，和制度名詞
   單字：「考題常見」＝88 套題目裡這個主題特別常出現的字（tools 沒進 repo；統計方法見 HANDOFF 12-09）；「生活必備」＝題庫少見但住在那裡一定會碰到的制度字
   故事：research/2026-12-09_出題老師的世界_故事.md → 由 mock_method.js 的 STORY 顯示，這頁直接借用 */
window.BG = (() => {
  /* ── 一、口說寫作的習慣 ── 每條：[標題, 說明 HTML, 例句（出處）] */
  const HABITS = [
    ['先說 Bonjour，再說事情',
     '在法國和魁北克，走進店裡、到窗口辦事、打電話，第一句一定是 Bonjour（晚上 Bonsoir），沒打招呼就直接問事情會被當成沒禮貌。離開時說 Merci, bonne journée。口說第二題的角色扮演也一樣：先打招呼，再進正題，最後道謝。',
     [['Bonjour', ''], ['Excusez-moi', '課本'], ['Bonne journée', '課本']]],
    ['tu 還是 vous',
     '不熟的人、店員、窗口、房東、主管一律用 vous；朋友、家人、小孩、熟的同事用 tu。考試題目會告訴你對方是誰：寫給朋友就整篇用 tu，問旅行社、協會、學校就整篇用 vous。⚠️ 中途換來換去是很常見的扣分點。魁北克的人比法國更快改用 tu，但考試照「不熟用 vous」就不會錯。',
     []],
    ['信和 email 的開頭結尾分三級',
     '法國人很在意開頭和結尾跟對象相不相配。用錯不會看不懂，但會讓人覺得你不懂規矩。<br>' +
     '<b>朋友、家人</b>：開頭 Cher Marc, ／ Chère Rose,，結尾 Bises, ／ Bisous, ／ À bientôt !<br>' +
     '<b>不熟但不正式</b>（寫給學校、協會、店家的 email）：開頭 Madame, Monsieur, 或 Bonjour,，結尾 Cordialement, ／ Bien cordialement, ／ Bien à vous,，前面常加一句 Merci d\'avance.<br>' +
     '<b>正式信</b>（申請、投訴、行政）：開頭 Madame, Monsieur,，結尾用整句的固定套語（下面兩種擇一，背整塊）。',
     [['Veuillez agréer, Madame, Monsieur, mes salutations distinguées.', '課本'], ['Je vous prie d\'agréer, Madame, Monsieur, mes salutations distinguées.', '課本'], ['Je vous remercie d\'avance de votre réponse.', '課本']]],
    ['請求要繞一點彎：用條件式',
     '法文的禮貌主要靠動詞變化，不靠多加「請」。直接說 Je veux… 聽起來像在命令；用條件式 Je voudrais…、Pourriez-vous…、Je souhaiterais… 才是一般大人的客氣說法。寫作第一題和口說第二題，所有的請求都用這幾個開頭最安全。',
     [['Je voudrais savoir…', '課本'], ['Pourriez-vous me donner…', '課本'], ['Je souhaiterais…', '課本']]],
    ['講話時的「過門」字',
     '法語母語者想下一句時，不會沉默，而是說 Euh…、Bon…、Alors…，接話時常說 Du coup（所以）、D\'accord、Ça marche（好、沒問題）。你在口說時也可以用 Alors… 或 Bon… 爭取一兩秒，比整個停住自然很多。⚠️ Du coup 很口語，寫作不要用。',
     [['Alors…', '課本'], ['Bon…', '課本'], ['Du coup', '課本'], ['Ça marche', '課本']]],
    ['聽不懂就問，這也是溝通',
     '口說第二題是真的在對話，考官也預期你會確認細節。聽不懂時禮貌地請對方再說一次，比亂答或沉默好。',
     [['Excusez-moi, vous pouvez répéter ?', '課本']]],
    ['發表看法的法式習慣：先承認另一邊',
     '法國學生從中學就練一種議論文格式（dissertation）：先講一方的道理、再講另一方、最後下結論。所以法語讀者心中「成熟的看法」，是先承認對方有道理，再說自己的立場；一面倒、說得很絕對，反而顯得幼稚。這跟閱讀題「選溫和、細緻的」是同一套價值觀。<br>口說第三題和寫作第三題用得到的整套句型，Lucas 的「💬 口說三」工具箱已經整理好了，這裡只放骨架。',
     [['C\'est vrai que…, mais…', '筆記'], ['Même si…', '課本'], ['D\'un côté… de l\'autre…', 'Lucas'], ['Selon moi', '課本'], ['Par exemple', '課本'], ['En conclusion', 'Lucas']]],
    ['用連接詞把順序講出來',
     '法語讀者很依賴連接詞來跟上你的思路。條列兩三個理由時，用 D\'abord → Ensuite → Enfin 標出來；補充用 En effet（確實、因為），轉折用 Cependant。不用很多，但每段都要有。',
     [['D\'abord', '筆記'], ['Ensuite', '課本'], ['Enfin', '課本'], ['En effet', '課本'], ['Cependant', 'Lucas']]],
    ['寫法文時的小規矩（台灣人最常錯）',
     '• <b>? ! : ;</b> 前面要空一格（法國的排版習慣；魁北克只有冒號前空）。<br>' +
     '• 引號用 <b>« »</b>，不用 " "。<br>' +
     '• 星期、月份、語言、國籍形容詞都<b>小寫</b>：lundi、décembre、le français、un ami canadien（但「人」要大寫：un Canadien）。<br>' +
     '• 時間寫 <b>14 h 30</b>（法國多用 24 小時制）；日期寫 le 9 décembre，不寫 December 9。<br>' +
     '• 數字的小數點用<b>逗號</b>：2,5 ; 千位用空格：1 500 €，而且 € 放在數字<b>後面</b>（魁北克的 $ 也放後面：20 $）。',
     []],
  ];
  const EXAM = '<b>考試格式（TCF Canada）</b><br>' +
    '口說約 12 分鐘：①回答關於自己的問題（約 2 分鐘）②角色扮演，你要問問題把事情辦成（約 5 分半，前面有 2 分鐘準備）③對一個話題說出看法（約 4 分半）。<br>' +
    '寫作 60 分鐘三篇：①寫訊息（60–120 字）②寫文章或部落格，講經驗或描述（120–150 字）③讀兩段看法相反的短文，先摘要、再寫自己的看法（合計 120–180 字）。<br>' +
    '<small>口說第二題要問的資訊（時間、地點、交通、價錢、活動、規定），剛好就是寫作第一題要給的資訊。</small>';

  /* ── 二、主題 ── [名稱, 背景 HTML, 考題常見單字 [fr, zh], 生活必備 [fr, zh]] */
  const T = [
    ['🏠 住房',
     '法國租房要準備很多文件：薪資證明、保證人（garant）、押金（caution，通常一個月房租）。搬進搬出都要和房東一起做「點交」（état des lieux），逐項記錄房況，退押金時就看這份。房客依法要買住宅保險。學生和年輕人很多是合租（colocation）。<br>' +
     '魁北克：房間數用「3 ½、4 ½」算，浴室算半間；租約多半 7 月 1 日到期，那天全省大搬家；房租糾紛有專門的租屋法庭（Tribunal administratif du logement）。',
     [['le loyer', '房租'], ['le propriétaire', '房東'], ['le locataire', '房客'], ['le logement', '住所'], ['la colocation', '合租'], ['l\'immeuble (m.)', '大樓'], ['le studio', '小套房'], ['l\'étage (m.)', '樓層'], ['le voisin', '鄰居'], ['déménager', '搬家'], ['louer', '租'], ['l\'annonce (f.)', '廣告']],
     [['la caution', '押金'], ['le bail', '租約'], ['l\'état des lieux (m.)', '點交'], ['le garant', '保證人'], ['meublé', '附家具的']]],
    ['💼 工作',
     '法國最想要的是 CDI（不定期合約，等於穩定正職），CDD 是有期限的合約。新人先過試用期（période d\'essai）。法定每週 35 小時、年假 5 週；年輕人很多先實習（stage）或建教合作（alternance）才找到正職。失業時去公立就業服務機構登記（以前叫 Pôle emploi，2024 年起改名 France Travail）。<br>' +
     '魁北克：標準工時 40 小時，年假滿一年 2 週、滿三年 3 週；面試常說 entrevue（法國說 entretien）；外國學歷常需要認證，很多新移民要轉行。',
     [['l\'emploi (m.)', '工作；職位'], ['l\'entreprise (f.)', '公司'], ['le salarié', '受僱員工'], ['recruter', '招募'], ['le stage', '實習'], ['la carrière', '職涯'], ['le chômage', '失業'], ['postuler', '應徵'], ['le poste', '職位'], ['l\'entretien (m.)', '面談'], ['la formation', '培訓'], ['le salaire', '薪水'], ['le candidat', '應徵者'], ['la compétence', '能力']],
     [['le CDI', '正職合約'], ['le CDD', '定期合約'], ['la période d\'essai', '試用期'], ['les congés payés', '帶薪假'], ['le télétravail', '遠距工作']]],
    ['🏛 行政手續',
     '法國行政的口頭禪是「文件要齊」（dossier complet）：住址證明（justificatif de domicile，通常是最近的水電帳單）、身分證件、照片，少一張就不受理。很多手續都要先上網預約。市政府（mairie）管出生結婚登記、小學註冊、護照；居留證歸國家機關 préfecture（現在多半先在網路上申請）。<br>' +
     '魁北克：新移民的社會保險號碼（NAS）、健保卡、駕照分別在不同機關辦；政府提供免費法語課（Francisation Québec）。',
     [['l\'inscription (f.)', '報名；註冊'], ['s\'inscrire', '報名'], ['le dossier', '資料；檔案'], ['le passeport', '護照'], ['la photocopie', '影本'], ['administratif', '行政的'], ['déposer', '送交'], ['la démarche', '手續'], ['remplir', '填寫'], ['la mairie', '市政府']],
     [['le justificatif de domicile', '住址證明'], ['la pièce d\'identité', '身分證件'], ['le titre de séjour', '居留證'], ['le rendez-vous', '預約'], ['la préfecture', '省府（居留證）']]],
    ['🩺 健康',
     '法國看病先預約家庭醫生（médecin traitant），醫生開處方（ordonnance）再去藥局拿藥；藥師可以對小病給建議。公共健保用綠色的 carte Vitale 刷卡，自付的部分多數人再買補充保險（mutuelle）。急診叫 les urgences。<br>' +
     '魁北克：健保卡由 RAMQ 發；家庭醫生很難排，很多人去免預約診所（clinique sans rendez-vous）。',
     [['le médecin', '醫生'], ['le patient', '病人'], ['la santé', '健康'], ['le médicament', '藥'], ['la maladie', '疾病'], ['la pharmacie', '藥局'], ['l\'hôpital (m.)', '醫院'], ['le soin', '照護'], ['consulter', '看診'], ['guérir', '治癒'], ['le stress', '壓力']],
     [['l\'ordonnance (f.)', '處方'], ['la carte Vitale', '法國健保卡'], ['la mutuelle', '補充保險'], ['les urgences (f.)', '急診']]],
    ['🚆 交通',
     '法國城市靠大眾運輸和腳踏車，大城市有月票（abonnement，巴黎叫 Navigo），公司要負擔員工一半。長途搭火車（TGV 高鐵），誤點可以申請補償。鐵路和大眾運輸常有罷工（grève），出門前要查。開車要有駕照（permis de conduire），法國駕照是 12 點扣分制。共乘（covoiturage）很普遍。<br>' +
     '魁北克：大城市以外幾乎要開車；冬天規定要換雪胎（12 月 1 日到 3 月 15 日）。',
     [['la gare', '火車站'], ['la voiture', '汽車'], ['le train', '火車'], ['le transport', '交通'], ['le trajet', '路程'], ['le vélo', '腳踏車'], ['le billet', '票'], ['la circulation', '交通流量'], ['le métro', '地鐵'], ['le covoiturage', '共乘'], ['l\'aéroport (m.)', '機場'], ['le retard', '延誤'], ['le voyageur', '旅客']],
     [['la grève', '罷工'], ['l\'abonnement (m.)', '月票；訂閱'], ['la correspondance', '轉乘'], ['le permis de conduire', '駕照']]],
    ['🛒 購物消費',
     '法國的折扣季（soldes）由法律規定，一月和夏天各四週。網購 14 天內可以無理由退貨，實體店買的要看店家規定，常常只給店內抵用券（avoir）；新品有兩年法定保固。很多小店週日不開、八月休假。食品包裝上的 Nutri-Score（A–E）是營養分級。<br>' +
     '魁北克：標價不含稅，結帳才加聯邦稅和省稅（TPS＋TVQ）；餐廳要另給 15–20% 小費；最大的折扣日是 12 月 26 日。',
     [['le produit', '產品'], ['le magasin', '商店'], ['l\'achat (m.)', '購買'], ['le consommateur', '消費者'], ['le prix', '價格'], ['le client', '顧客'], ['la commande', '訂單'], ['rembourser', '退款'], ['la livraison', '送貨'], ['la marque', '品牌'], ['le rayon', '貨架區'], ['le vêtement', '衣服'], ['échanger', '交換；換貨'], ['les soldes (m.)', '折扣季']],
     [['le ticket de caisse', '收據'], ['la facture', '發票；帳單'], ['la garantie', '保固'], ['l\'avoir (m.)', '店內抵用券']]],
    ['🎭 文化休閒',
     '法國人把文化當日常：不少博物館每月有一天免費，18–25 歲的歐盟居民進國立博物館免費；電影院有優惠週（春天、夏初各一次）；6 月 21 日全國街頭音樂節。劇院和音樂廳流行年度套票（abonnement）。到處都有協會辦的活動。<br>' +
     '魁北克：夏天是節慶季，蒙特婁有爵士音樂節、搞笑藝術節；6 月 24 日是魁北克的國慶（Fête nationale）。',
     [['le film', '電影'], ['le théâtre', '劇院；戲劇'], ['le musée', '博物館'], ['le cinéma', '電影院'], ['l\'artiste', '藝術家'], ['le festival', '藝術節'], ['le réalisateur', '導演'], ['le spectacle', '表演'], ['l\'œuvre (f.)', '作品'], ['l\'exposition (f.)', '展覽'], ['la scène', '舞台'], ['la comédie', '喜劇'], ['le concert', '音樂會'], ['le tableau', '畫']],
     [['la séance', '場次'], ['le vernissage', '展覽開幕'], ['l\'association (f.)', '協會']]],
    ['🎓 教育',
     '法國學制：幼兒園（école maternelle）→ 小學 5 年 → collège 4 年（年級倒數：6e 到 3e）→ lycée 3 年，最後考 bac（高中會考），通過才能上大學。大學 licence 3 年、master 2 年；另有考試很難進的菁英學校（grandes écoles）。公立學校免費、全國統一課綱；九月開學叫 la rentrée。<br>' +
     '魁北克：小學 6 年 → 中學 5 年 → cégep（2 年大學預科或 3 年技職）→ 大學。⚠️ 魁北克的 baccalauréat 是大學學士，跟法國的 bac 不一樣。',
     [['l\'élève', '學生（中小學）'], ['l\'école (f.)', '學校'], ['l\'enseignant (m.)', '教師'], ['scolaire', '學校的'], ['l\'étudiant (m.)', '大學生'], ['la classe', '班級'], ['le cours', '課'], ['l\'université (f.)', '大學'], ['l\'apprentissage (m.)', '學習；學徒'], ['l\'orientation (f.)', '升學輔導'], ['la bourse', '獎學金'], ['le collège', '國中'], ['le métier', '職業'], ['l\'établissement (m.)', '學校；機構']],
     [['le lycée', '高中'], ['le bac', '高中會考'], ['le cégep', '魁北克大學預科'], ['la rentrée', '開學']]],
    ['🌱 環境',
     '環保是法國社會的主流價值，不太有人公開反對。日常會碰到的是垃圾分類（tri sélectif，各城市顏色規則不同）、有機（bio）、在地短通路（circuit court，例如直接跟附近農民訂菜籃）。新聞常談氣候暖化、塑膠、能源轉型。<br>' +
     '魁北克：電力大多來自水力；回收和堆肥由各市政府負責，規則各城不同。',
     [['l\'écologie (f.)', '生態；環保'], ['écologique', '環保的'], ['le déchet', '垃圾'], ['l\'environnement (m.)', '環境'], ['la pollution', '污染'], ['climatique', '氣候的'], ['recycler', '回收'], ['le recyclage', '回收'], ['durable', '永續的'], ['le réchauffement', '暖化'], ['le plastique', '塑膠'], ['l\'énergie (f.)', '能源'], ['sensibiliser', '提高意識']],
     [['le tri sélectif', '垃圾分類'], ['bio', '有機的'], ['le circuit court', '短通路']]],
    ['📱 網路媒體',
     '法國人對隱私很敏感：歐盟有個資保護法（RGPD）和「被遺忘權」。學校和家長常爭論小孩用螢幕的時間，很多學校禁止學生在校內用手機。媒體常討論假新聞和社群網路的影響。電視晚間新聞在 20 點。<br>' +
     '加拿大法語的公共媒體是 Radio-Canada（ICI Radio-Canada）。⚠️ 魁北克的法語用詞比較保守：email 說 courriel，聊天說 clavardage。',
     [['internet (m.)', '網路'], ['l\'écran (m.)', '螢幕'], ['le média', '媒體'], ['numérique', '數位的'], ['l\'ordinateur (m.)', '電腦'], ['le smartphone', '智慧型手機'], ['le réseau', '網路；網絡'], ['la télévision', '電視'], ['l\'information (f.)', '資訊'], ['diffuser', '播送'], ['l\'application (f.)', 'App'], ['la source', '來源']],
     [['les réseaux sociaux (m.)', '社群網站'], ['en ligne', '線上'], ['le courriel', 'email（魁北克）']]],
    ['🏖 旅行假期',
     '法國學校每六到八週放兩週假，暑假兩個月；放假第一個週末高速公路大塞車是固定新聞。法國人度假多半在國內：海邊、露營、鄉間民宿（gîte、chambre d\'hôte），小孩去夏令營（colonie）。七、八月很多人整月不在。<br>' +
     '魁北克：夏天租湖邊木屋（chalet），冬天滑雪；法定假期比法國少。',
     [['le camping', '露營'], ['l\'hôtel (m.)', '旅館'], ['le séjour', '停留；行程'], ['le voyage', '旅行'], ['le tourisme', '觀光'], ['le touriste', '遊客'], ['la plage', '海灘'], ['les vacances (f.)', '假期'], ['réserver', '預訂'], ['la réservation', '預約'], ['la formule', '套裝方案'], ['la destination', '目的地']],
     [['le gîte', '鄉間出租屋'], ['la chambre d\'hôte', '民宿'], ['la colonie', '夏令營'], ['le chalet', '木屋']]],
  ];

  const app = () => document.getElementById('bgApp');
  const say = fr => `<span class="bg-w" onclick="wpSay('${fr.replace(/\s*\((m|f)\.\)/, '').replace(/'/g, "\\'")}',event)">${fr}</span>`;
  const chips = L => L.map(([fr, zh]) => `<span class="bg-chip">${say(fr)}<i>${zh}</i></span>`).join('');
  function card() {
    const box = document.getElementById('bgCard'); if (!box) return;
    box.innerHTML = `<div class="resume-card method-card"><div class="rc-t">🌍 <b>生活與溝通背景</b>　法國和魁北克的日常、口說寫作的習慣<br>` +
      `<small>出題老師覺得你應該懂的事・每個主題的常見單字</small></div>` +
      `<button class="go" onclick="BG.open()">打開</button></div>`;
  }
  function open() {
    if (window.BL) BL.stop();
    show('bgPanel'); render(); window.scrollTo(0, 0);
  }
  function render() {
    const S = window.METHOD && METHOD.story ? METHOD.story() : null;
    app().innerHTML =
      `<div class="mm-top"><button onclick="show('setupPanel')">← 回選單</button><span>單字點一下會念出來</span></div>` +
      `<h2 class="mm-h">🌍 生活與溝通背景</h2><div class="mm-sub">這頁沒有任何題目內容。法文說法都出自你的課本、筆記或 Lucas 的教材；制度和習慣是真的，法國和魁北克不同的地方分開寫。</div>` +
      `<h3 class="mm-h3">一、口說寫作的習慣</h3>` +
      HABITS.map(([h, d, ex], i) => `<details class="mm-story"${i < 3 ? ' open' : ''}><summary>${i + 1}. ${h}</summary><p>${d}</p>` +
        (ex.length ? '<div class="bg-ex">' + ex.map(([fr, src]) => `<span>${say(fr)}${src ? `<small>${src}</small>` : ''}</span>`).join('') + '</div>' : '') + `</details>`).join('') +
      `<div class="mm-story" style="padding:10px 12px">${EXAM}</div>` +
      `<h3 class="mm-h3">二、主題：背景＋常見單字</h3><div class="mm-sub">「考題常見」＝88 套題目裡這個主題特別常出現的字；「生活必備」＝題目裡少見，但住在那裡一定會碰到。</div>` +
      T.map(([h, bg, w1, w2]) => `<details class="mm-story"><summary>${h}</summary><p>${bg}</p>` +
        `<div class="bg-lab">考題常見</div><div class="bg-chips">${chips(w1)}</div>` +
        `<div class="bg-lab">生活必備</div><div class="bg-chips">${chips(w2)}</div></details>`).join('') +
      (S ? `<h3 class="mm-h3">三、故事版：搬去住一年</h3>` + S : '');
  }
  return { card, open };
})();
BG.card();
