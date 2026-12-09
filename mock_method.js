/* mock_method.js — 🧭 考試方法（2026-12-09）
   Owen 12-08：「這些發現很重要！你幫我整理進 mock 裡頭」
   來源：research/2026-12-08_TCF閱讀聽力在考什麼.md（88 套 3428 題的「這題在考什麼」統計＋外部研究）
   每個真例都能點：用單題模式打開那套、跳到那題（選完答案就看得到解析和最後的「這題在考什麼」）
   ⛔ 這頁只放題庫原文的例子，不自編法文 */
window.METHOD = (() => {
  const ex = refs => refs.map(([id, q]) =>
    `<button class="mm-ex" onclick="METHOD.go('${id}',${q})">${id.startsWith('ce') ? '閱讀' : '聽力'} ${id.replace(/^c[eo]_/, '第 ')} 套 #${q}</button>`).join('');

  const FIND = [
    { n: '1', h: '跟原文字最像的選項，通常不是答案', b: '拿每個選項跟原文比，重疊字最多的那個，只有約 <b>20%</b> 是正解——比亂猜的 25% 還低。閱讀、聽力、每個難度段都一樣。<br>⇒ <b>正解多半是「換了說法」的那個</b>；照抄原文字的，先懷疑它。', r: [['ce_6', 1], ['ce_6', 8]] },
    { n: '2', h: '陷阱的樣子很固定，而且都借原文的字', b: '前三名：<b>講反</b>、<b>把配角當主角</b>（背景、舉例、比喻）、<b>時間錯置</b>（以前／已經／之後）。刪選項時問下面「四問」。', r: [['ce_19', 37], ['ce_4', 20], ['co_27', 24]] },
    { n: '3', h: '越後面，越要抓語氣、推一步', b: '閱讀「語氣態度」從前段幾乎 0% 升到第 30 題以後 15%，「推論」3%→15%；「換句話說」反而 35%→16%。聽力同方向，而且語氣更早出現。<br>⇒ 後面讀不懂時，<b>數評價字是正還是負</b>，選方向一致的。', r: [['ce_10', 37], ['co_13', 22]] },
    { n: '4', h: '題目問法告訴你「找哪一種東西」，不一定告訴你「在哪」', b: '問缺點／立場 → 轉折詞（mais、cependant、pourtant）後面機率高一倍多，但四分之三還是不在那裡；問「提供什麼」→ 答案在前四分之一的只有四成。<br>⇒ 先認清要找的是<b>原因／目的／立場／賣什麼／給誰</b>，再去整篇找。', r: [['ce_31', 20], ['ce_6', 39]] },
  ];

  const ASK = [
    ['講反了嗎？', '肯定↔否定、優點↔缺點、被推翻的舊說法', [['ce_19', 37], ['ce_29', 30]]],
    ['是配角嗎？', '背景、舉例、比喻、順帶一提的事', [['ce_4', 20], ['co_24', 29], ['ce_9', 39]]],
    ['時間對嗎？', '以前住的、已經做完的、之後才要做的', [['co_27', 24], ['ce_11', 15], ['ce_4', 6]]],
    ['是那個人嗎？', '別人說的、別人做的、寄信和收信的人對調', [['ce_32', 9], ['co_10', 13]]],
  ];
  const ASK_MORE = [
    ['換掉一個東西', '租的是會議室不是房間', [['ce_32', 6], ['ce_16', 5]]],
    ['原文沒提、加料', '只說成長，沒說創紀錄', [['ce_33', 23]]],
    ['拼裝', '兩個碎片湊成沒發生的事：「便宜」＋「週末」→ 長週末度假', [['ce_6', 11], ['ce_9', 36]]],
    ['同字不同意', 'travaux 是整修，不是工作多', [['ce_17', 31]]],
    ['誇大', '「只有」變「人人」、「很少」變「最後一個」', [['ce_14', 23], ['co_8', 33]]],
  ];

  const READ = [
    ['先讀題目＋選項，認清在問哪一種，<b>心裡押一個</b>（見第五節）；讀的時候只找能證實或推翻它的那一句', [['ce_13', 18]]],
    ['問「賣什麼／提供什麼」→ 先看標題和第一句', [['ce_6', 11]]],
    ['問「缺點／批評／作者怎麼想」→ 先掃 mais、pourtant、cependant，讀後面那句', [['ce_31', 20]]],
    ['找到那句，<b>往上歸一層</b>再對選項：一串例子 → 一個類別', [['ce_23', 5], ['ce_6', 16]]],
    ['刪掉「字最像但講歪」的選項（四問）', []],
    ['第 30 題以後讀不懂 → 數評價字正負，選方向一致的', [['ce_10', 37]]],
  ];
  const LISTEN = [
    ['選項一出現就掃：<b>認出劇本，心裡押一個方向</b>（見第五節）；⛔ 聽到選項裡的同一個字不要就選', [['co_2s', 25]]],
    ['第 1–10 題回應題：聽疑問詞——Quand 答時間、depuis combien de temps 答一段時間、邀約答接受或拒絕', [['co_13', 8], ['co_23', 9]]],
    ['對話題：記住「誰要什麼」；別人的理由、被反駁的理由不算', [['co_25', 18]]],
    ['聽到 mais 就豎起耳朵，立場常在它後面', [['co_20', 16]]],
    ['長段落聽不懂 → 抓口氣：拒絕、抱怨、驚喜、懷疑', [['co_13', 22], ['co_25', 34]]],
    ['問句播完才選；留下「跟大意一致、換了說法」的那個。不倒扣，不要留白', []],
  ];

  /* 題型：名稱跟「這題在考什麼」框裡的一樣（tools/exam_focus_apply.py 的 TYPES） */
  const TYPES = [
    ['換句話說', '閱讀 27%・聽力 16%', '題目問的那一件事', '動詞、名詞的意思', '照抄原文字但講歪', [['ce_6', 1], ['ce_14', 23]]],
    ['主旨', '閱讀 14%・聽力 10%', '標題、第一句、結論句', '一再出現的同一類字', '選項太窄，只講一個例子', [['ce_4', 9], ['co_27', 23]]],
    ['目的', '閱讀 13%・聽力 9%', '信的開頭、請求句', 'pourrais-tu、je vous envoie', '把背景、交換條件當目的', [['ce_40', 6], ['ce_14', 38]]],
    ['細節', '閱讀 13%・聽力 25%', '題目指定的人、時、地', '數字、地點、名詞', '換掉一個元素', [['ce_6', 2], ['ce_32', 9]]],
    ['因果', '閱讀 9%・聽力 15%', 'parce que、grâce à、pour', '原因那句', '別人的理由、被反駁的理由', [['co_19', 24], ['co_25', 18]]],
    ['轉折', '閱讀 4%・聽力 3%', '轉折詞後面', 'mais、pourtant、cependant', '選了轉折前面的說法', [['ce_6', 39], ['ce_31', 20]]],
    ['語氣態度', '閱讀 7%・聽力 5%', '形容詞、驚嘆、反問', '評價字是正還是負', '有原文的字但被否定了', [['ce_10', 37], ['ce_6', 36]]],
    ['推論', '閱讀 7%・聽力 11%', '結論、反例', 'néanmoins、條件句', '原文沒提的延伸', [['co_16', 35], ['ce_29', 30]]],
    ['身分對象', '閱讀 3%・聽力 1%', '稱呼、署名、情境字', 'Chers collègues、bureau', '寄信和收信的人對調', [['ce_6', 10], ['ce_15', 9]]],
    ['數字時間', '各 2–3%', '起訖時間', 'depuis、jusqu\'à、pendant', '時段 vs 長度 vs 起點', [['ce_39', 5], ['co_21', 10]]],
    ['單字', '各 2%', '一整串同類字', '例如衣服、天氣的字', '—', [['ce_6', 16]]],
  ];

  /* 12-09 盲測：research/2026-12-09_先看選項能猜多少_盲測.md（只收在沒用過的套上也成立的） */
  const PRIOR = [
    ['② 溫和合理', '選說得通、不誇張的，不選強烈動作（治好、禁止、拒絕、強迫）。約 65–70%', [['ce_13', 30], ['co_15', 19]]],
    ['③ 成對、落單', '兩個剛好相反 → 答案多半在這兩個裡（哪邊要看文章）；三個同方向、一個相反 → 多半是落單的', [['co_2s', 21], ['ce_18', 36]]],
    ['④ 分清「確定」和「感覺」', '很確定的先猜約 85–90% 對；只是感覺的只有五成多 → 感覺的那種要整段讀', []],
  ];
  /* 12-09 Owen：「那些常識差在哪裡？如果你能解釋出來也許就能對我有用」→ 模型靠常識猜中的題逐題分類，只收他用得上的四種 */
  const WHY = [
    ['日常訊息 → 選最典型的那件事', '短訊息、廣告、告示、電話留言是為了辦一件普通的事，不會寫來講怪事。鄰居來信＝嫌吵；打給同事＝會晚到；網購衣服的缺點＝換貨麻煩', [['ce_12', 14], ['ce_18', 11], ['ce_27', 11], ['co_2s', 18], ['co_41', 19]]],
    ['機構、計畫 → 看名字，想它存在的理由', '名字常常直接說出目的（Avenir jeunesse＝找工作、DisMoiGoût＝了解口味）。協會做的是改變觀念、協助、宣導，不是立法、強制、補貼（那是政府）', [['ce_12', 12], ['ce_13', 18], ['ce_18', 33], ['ce_18', 29]]],
    ['作者講立場 → 選溫和、細緻的', '大腦「還是個謎」、法文「由說的人塑造」、農民「覺得不被理解」、自動翻譯「還需要改進」', [['ce_27', 34], ['ce_27', 26], ['ce_27', 39]]],
    ['報新聞、實驗、發現 → 選令人意外的', '不意外就不會上新聞：小提琴盲測是新琴贏、小鎮居民超低價加滿油、理髮師拿頭髮清海洋。⚠️ 這種題「大家都這樣說」的答案常是陷阱：年輕人出問題不是螢幕、綠氫的優點不是減碳、急診醫師要的是親切', [['ce_12', 29], ['ce_18', 17], ['co_41', 27], ['co_41', 16], ['ce_18', 37], ['ce_27', 15]]],
  ];
  const WARN = [
    ['「大家都這樣說」的標準答案', '螢幕有害、減碳、罷工…題目問的是這篇的具體重點時，常是陷阱', [['co_41', 16], ['ce_18', 37]]],
    ['答案在轉折後面', '先講大家以為的，再 mais／pourtant／sauf que 翻轉 → 「第一印象」那個是錯的', [['ce_18', 39]]],
    ['溫和其實只是模糊', '動詞很空（connaître、donner des conseils、réduire）vs 一件明確的事 → 先考慮明確的', [['co_2s', 26], ['co_12', 22]]],
    ['問「發現了什麼」', 'constat、découvert → 正解常是一句尖銳、具體的話', [['ce_13', 36]]],
    ['四個都是日常小事、都很短', '聽力第 11–30 題常見 → 看選項沒用，只能靠聽', [['co_15', 16]]],
  ];
  const app = () => document.getElementById('methodApp');
  function card() {
    const box = document.getElementById('methodCard'); if (!box) return;
    box.innerHTML = `<div class="resume-card method-card"><div class="rc-t">🧭 <b>考試方法</b>　88 套 3428 題整理出來的<br>` +
      `<small>先看選項就能猜一半以上・陷阱的四問・每種題怎麼抓</small></div>` +
      `<button class="go" onclick="METHOD.open()">打開</button></div>`;
  }
  let back = 'setupPanel';
  function open(type) {
    const a = document.querySelector('.panel.active');
    back = a && a.id !== 'methodPanel' ? a.id : 'setupPanel';   /* 從解析點進來 → 返回鍵回到那題，不丟作答 */
    if (window.BL && back === 'setupPanel') BL.stop();
    show('methodPanel'); render();
    window.scrollTo(0, 0);
    if (type) { const el = document.getElementById('mmT_' + type); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); } }
  }
  function render() {
    const steps = L => '<ol class="mm-steps">' + L.map(([t, r]) => `<li>${t}${r.length ? '<div class="mm-exs">' + ex(r) + '</div>' : ''}</li>`).join('') + '</ol>';
    app().innerHTML =
      `<div class="mm-top"><button onclick="METHOD.back()">${back === 'setupPanel' ? '← 回選單' : '← 回到剛剛那題'}</button><span>點任何一個「閱讀／聽力 第 N 套 #題」就會打開那題（單題模式，選完看解析最後面）</span></div>` +
      `<h2 class="mm-h">🧭 考試方法</h2><div class="mm-sub">不用全懂：抓對「要找哪一種東西」，再把「字最像但講歪」的選項刪掉。</div>` +
      `<h3 class="mm-h3">一、四個發現</h3>` +
      FIND.map(f => `<div class="mm-find"><div class="mm-n">${f.n}</div><div><b>${f.h}</b><p>${f.b}</p><div class="mm-exs">${ex(f.r)}</div></div></div>`).join('') +
      `<h3 class="mm-h3">二、刪選項的四問</h3><div class="mm-asks">` +
      ASK.map(([q, d, r], i) => `<div class="mm-ask"><div class="mm-q">2-${i + 1}　${q}</div><div class="mm-d">${d}</div><div class="mm-exs">${ex(r)}</div></div>`).join('') + `</div>` +
      `<details class="mm-more"><summary>還有五種比較少見的陷阱</summary>` +
      ASK_MORE.map(([q, d, r]) => `<div class="mm-ask small"><div class="mm-q">${q}</div><div class="mm-d">${d}</div><div class="mm-exs">${ex(r)}</div></div>`).join('') + `</details>` +
      `<h3 class="mm-h3">三、作答順序</h3><div class="mm-two"><div><div class="mm-col">📖 閱讀（60 分鐘）</div>${steps(READ)}</div>` +
      `<div><div class="mm-col">🎧 聽力（35 分鐘，只播一次）</div>${steps(LISTEN)}</div></div>` +
      `<h3 class="mm-h3">四、每種題怎麼抓</h3><div class="mm-sub">名稱跟解析最後「🎯 這題在考・…」一樣</div><div class="mm-types">` +
      TYPES.map(([t, pct, where, what, trap, r], i) => `<div class="mm-type" id="mmT_${t}"><div class="mm-tt">4-${i + 1}　${t}<span>${pct}</span></div>` +
        `<div><span class="k">先看</span>${where}</div><div><span class="k">抓</span>${what}</div><div><span class="k">陷阱</span>${trap}</div><div class="mm-exs">${ex(r)}</div></div>`).join('') + `</div>` +
      `<h3 class="mm-h3">五、先看選項就能猜一半以上</h3>` +
      `<div class="mm-sub">盲測（12-09）：不給文章，閱讀第 11–39 題猜中約 <b>70%</b>；聽力只看選項，猜中約 <b>60%</b>（亂猜 25%）。兩輪、不同的套，結果一樣。<br>` +
      `⛔ 靠的不是字：絕對字、照抄題幹、最長的選項，拿其他 76 套驗證全都沒用。靠的是下面三種判斷。⛔ 先猜不是不讀，是讓你讀的時候只要找一句。</div>` +
      `<div class="mm-col" style="margin-top:10px">① 先問：這篇為什麼存在？（模型的「常識」大多是這個）</div>` +
      WHY.map(([q, d, r]) => `<div class="mm-ask small"><div class="mm-q">${q}</div><div class="mm-d">${d}</div><div class="mm-exs">${ex(r)}</div></div>`).join('') +
      `<div class="mm-d" style="margin:4px 0 8px">另外兩種你現在不必追：法國社會常見議題（育嬰假、女性談薪水、鄉下缺獸醫）要靠平常接觸，而且正是上面 ⚠️ 的陷阱來源；百科知識（仿生學、羅丹）規則幫不上，好在題數不多。</div>` +
      PRIOR.map(([q, d, r]) => `<div class="mm-ask small"><div class="mm-q">${q}</div><div class="mm-d">${d}</div><div class="mm-exs">${ex(r)}</div></div>`).join('') +
      `<div class="mm-col" style="margin-top:10px">⚠️ 這時候不要信「最合理的那個」</div>` +
      WARN.map(([q, d, r]) => `<div class="mm-ask small"><div class="mm-q">${q}</div><div class="mm-d">${d}</div><div class="mm-exs">${ex(r)}</div></div>`).join('') +
      `<div class="mm-foot">題型和陷阱是 Claude 分的，不是官方分類；有 83 題答案可能有爭議，解析裡會標 ⚠️。完整報告：research/2026-12-08_TCF閱讀聽力在考什麼.md</div>`;
  }
  function go(id, q) {
    if (back !== 'setupPanel' && typeof cur !== 'undefined' && cur && !cur.submitted && !confirm('會離開現在這套去開那一題，確定嗎？（單題模式下次會接著做）')) return;
    document.getElementById('instantMode').checked = true;
    document.getElementById('mockMode').checked = false;
    startTest(id, () => { jump(q - 1); });
  }
  return { card, open, go, back: () => show(back) };
})();
METHOD.card();
