// 卡片庫 — 自動從 french_notes.html 抽取（phrase-list + 詞彙表，逐列解析）
// 新課筆記加入後要重跑抽取腳本（見 HANDOFF「複習卡系統」）
const CHUNKS = [
 {
  "id": "L1_Bonjour___Bonsoir",
  "lesson": 1,
  "fr": "Bonjour / Bonsoir",
  "zh": "你好（白天）／晚上好",
  "note": ""
 },
 {
  "id": "L1_Salut__",
  "lesson": 1,
  "fr": "Salut !",
  "zh": "嗨！（朋友之間）",
  "note": ""
 },
 {
  "id": "L1__a_va_____Tu_vas_bien__",
  "lesson": 1,
  "fr": "Ça va ? / Tu vas bien ?",
  "zh": "你好嗎？",
  "note": ""
 },
 {
  "id": "L1_Vous_allez_bien__",
  "lesson": 1,
  "fr": "Vous allez bien ?",
  "zh": "您好嗎？（正式）",
  "note": ""
 },
 {
  "id": "L1_Oui__ça_va__merci__Et_to",
  "lesson": 1,
  "fr": "Oui, ça va, merci. Et toi ?",
  "zh": "好，謝謝。你呢？",
  "note": ""
 },
 {
  "id": "L1_Très_bien__merci__Et_vou",
  "lesson": 1,
  "fr": "Très bien, merci. Et vous ?",
  "zh": "很好，謝謝。您呢？（正式）",
  "note": ""
 },
 {
  "id": "L1_Au_revoir_____bientôt",
  "lesson": 1,
  "fr": "Au revoir / À bientôt",
  "zh": "再見／待會見",
  "note": ""
 },
 {
  "id": "L1___demain_____lundi",
  "lesson": 1,
  "fr": "À demain / À lundi",
  "zh": "明天見／星期一見",
  "note": ""
 },
 {
  "id": "L1___plus_____plus_tard",
  "lesson": 1,
  "fr": "À plus / À plus tard",
  "zh": "之後見（不指定時間）／待會見（當天）",
  "note": ""
 },
 {
  "id": "L1_Ciao",
  "lesson": 1,
  "fr": "Ciao",
  "zh": "義大利語借詞，法國人說再見常用",
  "note": ""
 },
 {
  "id": "L1_Bonne_journée__",
  "lesson": 1,
  "fr": "Bonne journée !",
  "zh": "祝你有美好的一天！（對話結束時說，等於 goodbye）",
  "note": ""
 },
 {
  "id": "L1_Bonne_soirée___Bonne_nui",
  "lesson": 1,
  "fr": "Bonne soirée / Bonne nuit",
  "zh": "晚上愉快／晚安",
  "note": ""
 },
 {
  "id": "L1_Comment_ça_s'écrit__",
  "lesson": 1,
  "fr": "Comment ça s'écrit ?",
  "zh": "這怎麼拼／寫？",
  "note": ""
 },
 {
  "id": "L1_Vous_pouvez_répéter__s'i",
  "lesson": 1,
  "fr": "Vous pouvez répéter, s'il vous plaît ?",
  "zh": "可以再說一次嗎？（正式）",
  "note": ""
 },
 {
  "id": "L1_Tu_peux_répéter__",
  "lesson": 1,
  "fr": "Tu peux répéter ?",
  "zh": "可以再說一次嗎？（朋友）",
  "note": ""
 },
 {
  "id": "L1_Je_ne_comprends_pas_",
  "lesson": 1,
  "fr": "Je ne comprends pas.",
  "zh": "我聽不懂。",
  "note": ""
 },
 {
  "id": "L1_Comment_on_dit__en_franç",
  "lesson": 1,
  "fr": "Comment on dit… en français ?",
  "zh": "……用法文怎麼說？",
  "note": ""
 },
 {
  "id": "L1_Excusez_moi__je_suis_en_",
  "lesson": 1,
  "fr": "Excusez-moi, je suis en retard.",
  "zh": "對不起，我遲到了。",
  "note": ""
 },
 {
  "id": "L1_S'il_vous_plaît___S'il_t",
  "lesson": 1,
  "fr": "S'il vous plaît / S'il te plaît",
  "zh": "請（正式／朋友）",
  "note": ""
 },
 {
  "id": "L1_Pardon____Excusez_moi___",
  "lesson": 1,
  "fr": "Pardon. / Excusez-moi. / Excuse-moi.",
  "zh": "不好意思 / 對不起（正式／朋友）",
  "note": ""
 },
 {
  "id": "L1_Je___Moi",
  "lesson": 1,
  "fr": "Je → Moi",
  "zh": "我（強調）",
  "note": ""
 },
 {
  "id": "L1_Tu___Toi",
  "lesson": 1,
  "fr": "Tu → Toi",
  "zh": "你（強調）",
  "note": ""
 },
 {
  "id": "L1_Vous___Vous",
  "lesson": 1,
  "fr": "Vous → Vous",
  "zh": "您／你們（不變）",
  "note": ""
 },
 {
  "id": "L1_Je_suis_taïwanais___taïw",
  "lesson": 1,
  "fr": "Je suis taïwanais / taïwanaise.",
  "zh": "我是台灣人。（男／女）",
  "note": ""
 },
 {
  "id": "L1_Tu_es_français__",
  "lesson": 1,
  "fr": "Tu es français ?",
  "zh": "你是法國人嗎？",
  "note": ""
 },
 {
  "id": "L1_Non__je_suis_suisse_",
  "lesson": 1,
  "fr": "Non, je suis suisse.",
  "zh": "不，我是瑞士人。",
  "note": ""
 },
 {
  "id": "L1_Elle_s'appelle_Jolie__El",
  "lesson": 1,
  "fr": "Elle s'appelle Jolie. Elle est japonaise.",
  "zh": "她叫 Jolie，她是日本人。",
  "note": ""
 },
 {
  "id": "L1_Nous_sommes_taïwanais___",
  "lesson": 1,
  "fr": "Nous sommes taïwanais / taïwanaises.",
  "zh": "我們是台灣人。（複數男／女）",
  "note": ""
 },
 {
  "id": "L1_Aujourd'hui__c'est_le_ma",
  "lesson": 1,
  "fr": "Aujourd'hui, c'est le mardi 12 mai 2026.",
  "zh": "今天是2026年5月12日，星期二。",
  "note": ""
 },
 {
  "id": "L1_Demain__c'est_mercredi_",
  "lesson": 1,
  "fr": "Demain, c'est mercredi.",
  "zh": "明天是星期三。",
  "note": ""
 },
 {
  "id": "L1_Mon_anniversaire__c'est_",
  "lesson": 1,
  "fr": "Mon anniversaire, c'est le 4 juin.",
  "zh": "我的生日是6月4日。",
  "note": ""
 },
 {
  "id": "L1_La_fête_nationale__c'est",
  "lesson": 1,
  "fr": "La fête nationale, c'est le 14 juillet.",
  "zh": "法國國慶日是7月14日。",
  "note": ""
 },
 {
  "id": "L1_Le_premier_mai__c'est_la",
  "lesson": 1,
  "fr": "Le premier mai, c'est la fête du Travail.",
  "zh": "5月1日是勞動節。",
  "note": ""
 },
 {
  "id": "L2_le_sport",
  "lesson": 2,
  "fr": "le sport",
  "zh": "運動（陽性）",
  "note": ""
 },
 {
  "id": "L2_le_cinéma",
  "lesson": 2,
  "fr": "le cinéma",
  "zh": "電影（陽性）",
  "note": ""
 },
 {
  "id": "L2_le_café",
  "lesson": 2,
  "fr": "le café",
  "zh": "咖啡（陽性，-é 非一般陰性 -e）",
  "note": ""
 },
 {
  "id": "L2_la_musique",
  "lesson": 2,
  "fr": "la musique",
  "zh": "音樂（陰性）",
  "note": ""
 },
 {
  "id": "L2_la_ville",
  "lesson": 2,
  "fr": "la ville",
  "zh": "城市（陰性）",
  "note": ""
 },
 {
  "id": "L2_l'histoire",
  "lesson": 2,
  "fr": "l'histoire",
  "zh": "歷史（陰性，母音開頭）",
  "note": ""
 },
 {
  "id": "L2_l'art",
  "lesson": 2,
  "fr": "l'art",
  "zh": "藝術（陽性，母音開頭）",
  "note": ""
 },
 {
  "id": "L2_les_amis",
  "lesson": 2,
  "fr": "les amis",
  "zh": "朋友們（複數）",
  "note": ""
 },
 {
  "id": "L2_un_appartement",
  "lesson": 2,
  "fr": "un appartement",
  "zh": "一間公寓",
  "note": ""
 },
 {
  "id": "L2_une_ville",
  "lesson": 2,
  "fr": "une ville",
  "zh": "一座城市",
  "note": ""
 },
 {
  "id": "L2_des_amis",
  "lesson": 2,
  "fr": "des amis",
  "zh": "一些朋友",
  "note": ""
 },
 {
  "id": "L2_le_chien",
  "lesson": 2,
  "fr": "le chien",
  "zh": "那隻狗（特定，彼此知道是哪隻）",
  "note": ""
 },
 {
  "id": "L2_un_chien",
  "lesson": 2,
  "fr": "un chien",
  "zh": "一隻狗（泛指）",
  "note": ""
 },
 {
  "id": "L2_en_France___en_Italie___",
  "lesson": 2,
  "fr": "en France / en Italie / en Chine",
  "zh": "在／去法國、義大利、中國（陰性）",
  "note": ""
 },
 {
  "id": "L2_au_Canada___au_Mexique__",
  "lesson": 2,
  "fr": "au Canada / au Mexique / au Brésil",
  "zh": "在／去加拿大、墨西哥、巴西（陽性）",
  "note": ""
 },
 {
  "id": "L2_aux__tats_Unis___aux_Pay",
  "lesson": 2,
  "fr": "aux États-Unis / aux Pays-Bas",
  "zh": "在／去美國、荷蘭（複數）",
  "note": ""
 },
 {
  "id": "L2_à_Paris___à_Lyon___à_Tai",
  "lesson": 2,
  "fr": "à Paris / à Lyon / à Taipei",
  "zh": "在／去巴黎、里昂、台北（城市）",
  "note": ""
 },
 {
  "id": "L2_à_Taiwan",
  "lesson": 2,
  "fr": "à Taiwan",
  "zh": "在／去台灣（例外：島嶼，無性別）",
  "note": ""
 },
 {
  "id": "L2_Tu_habites_dans_quelle_v",
  "lesson": 2,
  "fr": "Tu habites dans quelle ville ?",
  "zh": "你住在哪個城市？",
  "note": ""
 },
 {
  "id": "L2_Tu_parles_quelle_langue_",
  "lesson": 2,
  "fr": "Tu parles quelle langue ?",
  "zh": "你說什麼語言？",
  "note": ""
 },
 {
  "id": "L2_Quel_âge_as_tu__",
  "lesson": 2,
  "fr": "Quel âge as-tu ?",
  "zh": "你幾歲？",
  "note": ""
 },
 {
  "id": "L2_Tu_aimes_quelle_musique_",
  "lesson": 2,
  "fr": "Tu aimes quelle musique ?",
  "zh": "你喜歡什麼音樂？",
  "note": ""
 },
 {
  "id": "L2_l'art__m_",
  "lesson": 2,
  "fr": "l'art (m)",
  "zh": "藝術",
  "note": ""
 },
 {
  "id": "L2_le_cinéma__m_",
  "lesson": 2,
  "fr": "le cinéma (m)",
  "zh": "電影",
  "note": ""
 },
 {
  "id": "L2_la_musique__f_",
  "lesson": 2,
  "fr": "la musique (f)",
  "zh": "音樂",
  "note": ""
 },
 {
  "id": "L2_le_sport__m_",
  "lesson": 2,
  "fr": "le sport (m)",
  "zh": "運動",
  "note": ""
 },
 {
  "id": "L2_les_langues__f_pl_",
  "lesson": 2,
  "fr": "les langues (f.pl)",
  "zh": "語言",
  "note": ""
 },
 {
  "id": "L2_la_bande_dessinée__f_",
  "lesson": 2,
  "fr": "la bande dessinée (f)",
  "zh": "法式漫畫（BD）",
  "note": ""
 },
 {
  "id": "L2_la_librairie__f_",
  "lesson": 2,
  "fr": "la librairie (f)",
  "zh": "書店 ⚠️（不是圖書館！）",
  "note": ""
 },
 {
  "id": "L2_la_bibliothèque__f_",
  "lesson": 2,
  "fr": "la bibliothèque (f)",
  "zh": "圖書館",
  "note": ""
 },
 {
  "id": "L2_la_rue__f_",
  "lesson": 2,
  "fr": "la rue (f)",
  "zh": "街道",
  "note": ""
 },
 {
  "id": "L2_le_quartier__m_",
  "lesson": 2,
  "fr": "le quartier (m)",
  "zh": "街區、社區",
  "note": ""
 },
 {
  "id": "L2_sympa",
  "lesson": 2,
  "fr": "sympa",
  "zh": "不錯、友善（sympathique 的縮寫，口語）",
  "note": ""
 },
 {
  "id": "L2_Emma",
  "lesson": 2,
  "fr": "Emma",
  "zh": "雙 m 要念清楚 [ɛ-ma]，不能輕音帶過",
  "note": ""
 },
 {
  "id": "L2_les_z'_tats_Unis",
  "lesson": 2,
  "fr": "les z'États-Unis",
  "zh": "liaison：les 的 s 遇母音開頭要連音，不能分開念",
  "note": ""
 },
 {
  "id": "L2_Sénégalais___Sénégalaise",
  "lesson": 2,
  "fr": "Sénégalais / Sénégalaise",
  "zh": "[se-ne-ga-lɛ/lɛz]，記憶：「賽內街」",
  "note": ""
 },
 {
  "id": "L2_quatre_vingts",
  "lesson": 2,
  "fr": "quatre-vingts",
  "zh": "[katʁə.vɛ̃]，老師確認這是難點，多練習",
  "note": ""
 },
 {
  "id": "L2_J'aime_aller_en_France_",
  "lesson": 2,
  "fr": "J'aime aller en France.",
  "zh": "兩動詞連用：第一個變位，第二個用原形不變（aller 不加 s/e）",
  "note": ""
 },
 {
  "id": "L2_On_habite_à_Lyon_",
  "lesson": 2,
  "fr": "On habite à Lyon.",
  "zh": "on = nous（口語），但動詞變位同 il/elle → habite，不是 habitons",
  "note": ""
 },
 {
  "id": "L2_quel___quelle___quels___",
  "lesson": 2,
  "fr": "quel / quelle / quels / quelles",
  "zh": "四種寫法發音完全相同 [kɛl]，依名詞性別與單複數選",
  "note": ""
 },
 {
  "id": "L2_la_librairie___library",
  "lesson": 2,
  "fr": "la librairie ≠ library",
  "zh": "假朋友！librairie = 書店；圖書館 = bibliothèque",
  "note": ""
 },
 {
  "id": "L2_______quatre_virgule_hui",
  "lesson": 2,
  "fr": "4,8 → quatre virgule huit",
  "zh": "法文小數用 virgule（逗號），不用 point（句點）",
  "note": ""
 },
 {
  "id": "L2_______________",
  "lesson": 2,
  "fr": "06 89 34 72 51",
  "zh": "電話號碼兩位兩位念，念成一位一位對方會聽不懂",
  "note": ""
 },
 {
  "id": "L2_septante___huitante___no",
  "lesson": 2,
  "fr": "septante / huitante / nonante",
  "zh": "比利時/瑞士的 70/80/90，比法國規律，考試不考但聽得懂即可",
  "note": ""
 },
 {
  "id": "L2_Qui__",
  "lesson": 2,
  "fr": "Qui ?",
  "zh": "誰？Who?",
  "note": ""
 },
 {
  "id": "L2_Où__",
  "lesson": 2,
  "fr": "Où ?",
  "zh": "在哪裡？Where?",
  "note": ""
 },
 {
  "id": "L2_Pourquoi__",
  "lesson": 2,
  "fr": "Pourquoi ?",
  "zh": "為什麼？Why? → 回答用 parce que（因為）",
  "note": ""
 },
 {
  "id": "L2_Comment__",
  "lesson": 2,
  "fr": "Comment ?",
  "zh": "怎麼？How?",
  "note": ""
 },
 {
  "id": "L2_Combien__",
  "lesson": 2,
  "fr": "Combien ?",
  "zh": "多少（數量）？How many / How much?",
  "note": ""
 },
 {
  "id": "L2_Qu'est_ce_que__",
  "lesson": 2,
  "fr": "Qu'est-ce que ?",
  "zh": "什麼？What?（主詞後接動詞）",
  "note": ""
 },
 {
  "id": "L2_Quel___Quelle__",
  "lesson": 2,
  "fr": "Quel / Quelle ?",
  "zh": "哪個？（接名詞，隨性別變化）→ 見第2課冠詞區塊",
  "note": ""
 },
 {
  "id": "L2_Qui_est_ce_____C'est_qui",
  "lesson": 2,
  "fr": "Qui est-ce ? / C'est qui ?",
  "zh": "這是誰？",
  "note": ""
 },
 {
  "id": "L2_Tu_habites_où__",
  "lesson": 2,
  "fr": "Tu habites où ?",
  "zh": "你住在哪裡？",
  "note": ""
 },
 {
  "id": "L2_Pourquoi_tu_aimes_le_spo",
  "lesson": 2,
  "fr": "Pourquoi tu aimes le sport ?",
  "zh": "你為什麼喜歡運動？",
  "note": ""
 },
 {
  "id": "L2_Parce_que_c'est_sympa__",
  "lesson": 2,
  "fr": "Parce que c'est sympa !",
  "zh": "因為很好玩！",
  "note": ""
 },
 {
  "id": "L2_Combien_de_langues_tu_pa",
  "lesson": 2,
  "fr": "Combien de langues tu parles ?",
  "zh": "你說幾種語言？",
  "note": ""
 },
 {
  "id": "L2_la_France__l'Italie__la_",
  "lesson": 2,
  "fr": "la France, l'Italie, la Suisse, la Chine",
  "zh": "字尾 -e → 陰性（en）",
  "note": ""
 },
 {
  "id": "L2_le_Canada__le_Brésil__le",
  "lesson": 2,
  "fr": "le Canada, le Brésil, le Japon",
  "zh": "字尾子音 → 陽性（au）",
  "note": ""
 },
 {
  "id": "L2_le_Mexique",
  "lesson": 2,
  "fr": "le Mexique",
  "zh": "⚠️ 例外：字尾 -e 但陽性 → au Mexique",
  "note": ""
 },
 {
  "id": "L2_les__tats_Unis__les_Pays",
  "lesson": 2,
  "fr": "les États-Unis, les Pays-Bas, les Philippines",
  "zh": "複數 → aux",
  "note": ""
 },
 {
  "id": "L2_Taiwan__Chypre",
  "lesson": 2,
  "fr": "Taiwan, Chypre",
  "zh": "島嶼無性別 → à Taiwan（同城市）",
  "note": ""
 },
 {
  "id": "L2_Je_parle_chinois__taïwan",
  "lesson": 2,
  "fr": "Je parle chinois, taïwanais et anglais.",
  "zh": "我說中文、台語和英文。",
  "note": ""
 },
 {
  "id": "L2_Il_parle_français_et_esp",
  "lesson": 2,
  "fr": "Il parle français et espagnol.",
  "zh": "他說法文和西班牙文。",
  "note": ""
 },
 {
  "id": "L2_Je_m'appelle_Emma__je_su",
  "lesson": 2,
  "fr": "Je m'appelle Emma, je suis brésilienne et j'aime le cinéma.",
  "zh": "我叫 Emma，我是巴西人，我喜歡電影。",
  "note": ""
 },
 {
  "id": "L2_Elle_s'appelle_Sanae__el",
  "lesson": 2,
  "fr": "Elle s'appelle Sanae, elle est japonaise et elle aime l'art.",
  "zh": "她叫 Sanae，她是日本人，她喜歡藝術。",
  "note": ""
 },
 {
  "id": "L2_Tu_es_chinois_et_tu_aime",
  "lesson": 2,
  "fr": "Tu es chinois et tu aimes le sport.",
  "zh": "你是中國人，你喜歡運動。",
  "note": ""
 },
 {
  "id": "L2_Il_est_suisse_et_il_aime",
  "lesson": 2,
  "fr": "Il est suisse et il aime les langues.",
  "zh": "他是瑞士人，他喜歡語言。",
  "note": ""
 },
 {
  "id": "L2_Je_suis_sénégalaise_et_j",
  "lesson": 2,
  "fr": "Je suis sénégalaise et j'aime la musique.",
  "zh": "我是塞內加爾人，我喜歡音樂。",
  "note": ""
 },
 {
  "id": "L3_l'appartement__m__",
  "lesson": 3,
  "fr": "l'appartement (m.)",
  "zh": "公寓",
  "note": ""
 },
 {
  "id": "L3_la_maison",
  "lesson": 3,
  "fr": "la maison",
  "zh": "房子（獨棟）",
  "note": ""
 },
 {
  "id": "L3_la_mer",
  "lesson": 3,
  "fr": "la mer",
  "zh": "海（非大洋）",
  "note": ""
 },
 {
  "id": "L3_la_plage",
  "lesson": 3,
  "fr": "la plage",
  "zh": "沙灘",
  "note": ""
 },
 {
  "id": "L3_le_quartier",
  "lesson": 3,
  "fr": "le quartier",
  "zh": "街區、鄰里",
  "note": ""
 },
 {
  "id": "L3_la_rue",
  "lesson": 3,
  "fr": "la rue",
  "zh": "街道",
  "note": ""
 },
 {
  "id": "L3_l'université__f__",
  "lesson": 3,
  "fr": "l'université (f.)",
  "zh": "大學",
  "note": ""
 },
 {
  "id": "L3_le_colocataire___la_colo",
  "lesson": 3,
  "fr": "le colocataire / la colocataire",
  "zh": "室友（共租）",
  "note": ""
 },
 {
  "id": "L3_le_locataire___la_locata",
  "lesson": 3,
  "fr": "le locataire / la locataire",
  "zh": "房客（租屋者）",
  "note": ""
 },
 {
  "id": "L3_J'adore_le_cinéma____",
  "lesson": 3,
  "fr": "J'adore le cinéma. ❤❤",
  "zh": "我超愛電影（最強）",
  "note": ""
 },
 {
  "id": "L3_J'aime_le_sport___",
  "lesson": 3,
  "fr": "J'aime le sport. ❤",
  "zh": "我喜歡運動",
  "note": ""
 },
 {
  "id": "L3_Je_n'aime_pas_la_danse_",
  "lesson": 3,
  "fr": "Je n'aime pas la danse.",
  "zh": "我不喜歡跳舞",
  "note": ""
 },
 {
  "id": "L3_Je_n'adore_pas_",
  "lesson": 3,
  "fr": "Je n'adore pas.",
  "zh": "我不是很愛（還可以接受）",
  "note": ""
 },
 {
  "id": "L3_Elle_déteste_skier____",
  "lesson": 3,
  "fr": "Elle déteste skier. ✗✗",
  "zh": "她討厭滑雪（最強厭惡）",
  "note": ""
 },
 {
  "id": "L3_Je_ne_suis_pas_fort_e__e",
  "lesson": 3,
  "fr": "Je ne suis pas fort(e) en natation.",
  "zh": "我游泳不太行",
  "note": ""
 },
 {
  "id": "L3_la_danse___danser",
  "lesson": 3,
  "fr": "la danse / danser",
  "zh": "舞蹈／跳舞",
  "note": ""
 },
 {
  "id": "L3_la_natation___nager",
  "lesson": 3,
  "fr": "la natation / nager",
  "zh": "游泳（名詞／動詞）",
  "note": ""
 },
 {
  "id": "L3_le_ski___skier",
  "lesson": 3,
  "fr": "le ski / skier",
  "zh": "滑雪（名詞／動詞）",
  "note": ""
 },
 {
  "id": "L3_la_marche___marcher",
  "lesson": 3,
  "fr": "la marche / marcher",
  "zh": "步行（名詞／動詞）",
  "note": ""
 },
 {
  "id": "L3_le_basket___le_foot",
  "lesson": 3,
  "fr": "le basket / le foot",
  "zh": "籃球／足球",
  "note": ""
 },
 {
  "id": "L3_la_guitare",
  "lesson": 3,
  "fr": "la guitare",
  "zh": "吉他（f.）",
  "note": ""
 },
 {
  "id": "L3_le_piano",
  "lesson": 3,
  "fr": "le piano",
  "zh": "鋼琴（m.）",
  "note": ""
 },
 {
  "id": "L3_le_violon",
  "lesson": 3,
  "fr": "le violon",
  "zh": "小提琴（m.）",
  "note": ""
 },
 {
  "id": "L3_le_tambour",
  "lesson": 3,
  "fr": "le tambour",
  "zh": "鼓（m.）",
  "note": ""
 },
 {
  "id": "L3_la_batterie",
  "lesson": 3,
  "fr": "la batterie",
  "zh": "爵士鼓組（f.）",
  "note": ""
 },
 {
  "id": "L3_la_place__de_cinéma_",
  "lesson": 3,
  "fr": "la place (de cinéma)",
  "zh": "電影票（一張位子）",
  "note": ""
 },
 {
  "id": "L3_les_grands_parents",
  "lesson": 3,
  "fr": "les grands-parents",
  "zh": "祖父母／外祖父母",
  "note": ""
 },
 {
  "id": "L3_la_grand_mère__mamie_",
  "lesson": 3,
  "fr": "la grand-mère (mamie)",
  "zh": "奶奶／外婆（mamie 暱稱）",
  "note": ""
 },
 {
  "id": "L3_le_grand_père__papi_",
  "lesson": 3,
  "fr": "le grand-père (papi)",
  "zh": "爺爺／外公（papi 暱稱）",
  "note": ""
 },
 {
  "id": "L3_la_mère__maman_",
  "lesson": 3,
  "fr": "la mère (maman)",
  "zh": "媽媽（maman 直接稱呼時用）",
  "note": ""
 },
 {
  "id": "L3_le_père__papa_",
  "lesson": 3,
  "fr": "le père (papa)",
  "zh": "爸爸（papa 直接稱呼時用）",
  "note": ""
 },
 {
  "id": "L3_le_fils___la_fille",
  "lesson": 3,
  "fr": "le fils / la fille",
  "zh": "兒子／女兒",
  "note": ""
 },
 {
  "id": "L3_le_fils_unique___la_fill",
  "lesson": 3,
  "fr": "le fils unique / la fille unique",
  "zh": "獨生子／獨生女",
  "note": ""
 },
 {
  "id": "L3_le_frère___la_s_ur",
  "lesson": 3,
  "fr": "le frère / la sœur",
  "zh": "兄弟／姐妹",
  "note": ""
 },
 {
  "id": "L3_les_petits_enfants",
  "lesson": 3,
  "fr": "les petits-enfants",
  "zh": "孫子女",
  "note": ""
 },
 {
  "id": "L3_le_petit_fils___la_petit",
  "lesson": 3,
  "fr": "le petit-fils / la petite-fille",
  "zh": "孫子／孫女",
  "note": ""
 },
 {
  "id": "L3_l'oncle__m_____la_tante",
  "lesson": 3,
  "fr": "l'oncle (m.) / la tante",
  "zh": "伯叔舅（通用）／姑阿姨（通用）",
  "note": ""
 },
 {
  "id": "L3_le_cousin___la_cousine",
  "lesson": 3,
  "fr": "le cousin / la cousine",
  "zh": "表兄弟／表姐妹（不分父系母系）",
  "note": ""
 },
 {
  "id": "L3_le_neveu___la_nièce",
  "lesson": 3,
  "fr": "le neveu / la nièce",
  "zh": "姪子／姪女（兄弟姐妹之子女）",
  "note": ""
 },
 {
  "id": "L3_le_mari___la_femme",
  "lesson": 3,
  "fr": "le mari / la femme",
  "zh": "丈夫／妻子（femme 也是「女人」）",
  "note": ""
 },
 {
  "id": "L3_la_belle_mère___le_beau_",
  "lesson": 3,
  "fr": "la belle-mère / le beau-père",
  "zh": "婆婆∕岳母 ／ 公公∕岳父",
  "note": ""
 },
 {
  "id": "L3_la_belle_s_ur___le_beau_",
  "lesson": 3,
  "fr": "la belle-sœur / le beau-frère",
  "zh": "嫂嫂∕弟媳∕大姑等 ／ 大伯∕小叔等",
  "note": ""
 },
 {
  "id": "L3_être_marié_e____célibata",
  "lesson": 3,
  "fr": "être marié(e) / célibataire",
  "zh": "已婚／單身",
  "note": ""
 },
 {
  "id": "L3_mon_frère__sa_femme_et_s",
  "lesson": 3,
  "fr": "mon frère, sa femme et ses enfants",
  "zh": "我弟弟、他的太太和他的孩子們",
  "note": ""
 },
 {
  "id": "L3_Sophia_et_son_mari",
  "lesson": 3,
  "fr": "Sophia et son mari",
  "zh": "Sophia 和她的丈夫",
  "note": ""
 },
 {
  "id": "L3_nos_amis_Robin_et_Aya",
  "lesson": 3,
  "fr": "nos amis Robin et Aya",
  "zh": "我們的朋友 Robin 和 Aya",
  "note": ""
 },
 {
  "id": "L3_l'ami_de_mon_père",
  "lesson": 3,
  "fr": "l'ami de mon père",
  "zh": "我爸爸的朋友（de = 的）",
  "note": ""
 },
 {
  "id": "L3_J'ai_un_oncle__Il_a____a",
  "lesson": 3,
  "fr": "J'ai un oncle. Il a 48 ans.",
  "zh": "我有一個叔叔，他48歲",
  "note": ""
 },
 {
  "id": "L3_Ses_neveux_adorent_les_e",
  "lesson": 3,
  "fr": "Ses neveux adorent les enfants de Clara.",
  "zh": "他的姪子們很喜歡Clara的孩子",
  "note": ""
 },
 {
  "id": "L3_Notre_fille_déteste_le_s",
  "lesson": 3,
  "fr": "Notre fille déteste le sport.",
  "zh": "我們的女兒討厭運動",
  "note": ""
 },
 {
  "id": "L3_acteur___actrice",
  "lesson": 3,
  "fr": "acteur / actrice",
  "zh": "演員",
  "note": ""
 },
 {
  "id": "L3_coiffeur___coiffeuse",
  "lesson": 3,
  "fr": "coiffeur / coiffeuse",
  "zh": "美髮師",
  "note": ""
 },
 {
  "id": "L3_traducteur___traductrice",
  "lesson": 3,
  "fr": "traducteur / traductrice",
  "zh": "翻譯",
  "note": ""
 },
 {
  "id": "L3_facteur___factrice",
  "lesson": 3,
  "fr": "facteur / factrice",
  "zh": "郵差",
  "note": ""
 },
 {
  "id": "L3_informaticien___informat",
  "lesson": 3,
  "fr": "informaticien / informaticienne",
  "zh": "資訊人員",
  "note": ""
 },
 {
  "id": "L3_infirmier___infirmière",
  "lesson": 3,
  "fr": "infirmier / infirmière",
  "zh": "護理師",
  "note": ""
 },
 {
  "id": "L3_étudiant___étudiante",
  "lesson": 3,
  "fr": "étudiant / étudiante",
  "zh": "學生",
  "note": ""
 },
 {
  "id": "L3_professeur___professeure",
  "lesson": 3,
  "fr": "professeur / professeure",
  "zh": "老師",
  "note": ""
 },
 {
  "id": "L3_fleuriste",
  "lesson": 3,
  "fr": "fleuriste",
  "zh": "花店老闆（陰陽同形）",
  "note": ""
 },
 {
  "id": "L3_le_marché",
  "lesson": 3,
  "fr": "le marché",
  "zh": "市場",
  "note": ""
 },
 {
  "id": "L3_le_supermarché",
  "lesson": 3,
  "fr": "le supermarché",
  "zh": "超市（super = 大型）",
  "note": ""
 },
 {
  "id": "L3_l'hypermarché",
  "lesson": 3,
  "fr": "l'hypermarché",
  "zh": "大賣場（hyper = 超大型）",
  "note": ""
 },
 {
  "id": "L3_Je_prépare_la_liste_des_",
  "lesson": 3,
  "fr": "Je prépare la liste des invités pour notre mariage.",
  "zh": "我在準備我們婚禮的賓客名單。",
  "note": ""
 },
 {
  "id": "L3_J'invite_mes_parents__ma",
  "lesson": 3,
  "fr": "J'invite mes parents, ma grand-mère.",
  "zh": "我邀請我的父母、我的奶奶。",
  "note": ""
 },
 {
  "id": "L3_Mon_frère__sa_femme_et_s",
  "lesson": 3,
  "fr": "Mon frère, sa femme et ses enfants.",
  "zh": "我弟弟、他的妻子和他的孩子們。",
  "note": ""
 },
 {
  "id": "L3_Nos_amis_Robin_et_Aya_",
  "lesson": 3,
  "fr": "Nos amis Robin et Aya.",
  "zh": "我們的朋友 Robin 和 Aya。",
  "note": ""
 },
 {
  "id": "L3_Monsieur_Bertoli__l'ami_",
  "lesson": 3,
  "fr": "Monsieur Bertoli, l'ami de mon père.",
  "zh": "Bertoli 先生，我爸爸的朋友。",
  "note": ""
 },
 {
  "id": "L3_Son_petit_fils_a_deux_mo",
  "lesson": 3,
  "fr": "Son petit-fils a deux mois.",
  "zh": "他的孫子兩個月大。",
  "note": ""
 },
 {
  "id": "L3__e",
  "lesson": 3,
  "fr": "-e",
  "zh": "-e（不變）",
  "note": "fleuriste"
 },
 {
  "id": "L4_célibataire",
  "lesson": 4,
  "fr": "célibataire",
  "zh": "單身（官方文件用語，不等於「沒有伴侶」）",
  "note": ""
 },
 {
  "id": "L4_en_couple",
  "lesson": 4,
  "fr": "en couple",
  "zh": "有伴侶（口語）",
  "note": ""
 },
 {
  "id": "L4_se_marier",
  "lesson": 4,
  "fr": "se marier",
  "zh": "結婚（動詞）",
  "note": ""
 },
 {
  "id": "L4_le_mariage",
  "lesson": 4,
  "fr": "le mariage",
  "zh": "婚禮 / 婚姻（名詞）",
  "note": ""
 },
 {
  "id": "L4_le_mari___la_femme",
  "lesson": 4,
  "fr": "le mari / la femme",
  "zh": "丈夫 / 妻子（婚後稱謂）",
  "note": ""
 },
 {
  "id": "L4_le_marié___la_mariée",
  "lesson": 4,
  "fr": "le marié / la mariée",
  "zh": "新郎 / 新娘（婚禮當天）",
  "note": ""
 },
 {
  "id": "L4_le_petit_ami___la_petite",
  "lesson": 4,
  "fr": "le petit ami / la petite amie",
  "zh": "男友 / 女友",
  "note": ""
 },
 {
  "id": "L4_le_petit_copain___la_pet",
  "lesson": 4,
  "fr": "le petit copain / la petite copine",
  "zh": "男友 / 女友（口語，同義）",
  "note": ""
 },
 {
  "id": "L4_le_collège___collégien__",
  "lesson": 4,
  "fr": "le collège → collégien / collégienne",
  "zh": "國中（約12–15歲）",
  "note": ""
 },
 {
  "id": "L4_le_lycée___lycéen___lycé",
  "lesson": 4,
  "fr": "le lycée → lycéen / lycéenne",
  "zh": "高中（約15–18歲）",
  "note": ""
 },
 {
  "id": "L4_l'université___étudiant_",
  "lesson": 4,
  "fr": "l'université → étudiant / étudiante",
  "zh": "大學生",
  "note": ""
 },
 {
  "id": "L4_la_boulangerie___le_boul",
  "lesson": 4,
  "fr": "la boulangerie / le boulanger, la boulangère",
  "zh": "麵包店 / 麵包師",
  "note": ""
 },
 {
  "id": "L4_la_boucherie___le_bouche",
  "lesson": 4,
  "fr": "la boucherie / le boucher, la bouchère",
  "zh": "肉店 / 肉販",
  "note": ""
 },
 {
  "id": "L4_la_fromagerie___le_froma",
  "lesson": 4,
  "fr": "la fromagerie / le fromager, la fromagère",
  "zh": "起司店 / 起司師",
  "note": ""
 },
 {
  "id": "L4_la_poissonnerie___le_poi",
  "lesson": 4,
  "fr": "la poissonnerie / le poissonnier, la poissonnière",
  "zh": "魚店 / 魚販",
  "note": ""
 },
 {
  "id": "L4_l'épicerie__f_____l'épic",
  "lesson": 4,
  "fr": "l'épicerie (f.) / l'épicier, l'épicière",
  "zh": "雜貨店 / 雜貨商",
  "note": ""
 },
 {
  "id": "L4_le_marché",
  "lesson": 4,
  "fr": "le marché",
  "zh": "市場（週末去市場買新鮮食材）",
  "note": ""
 },
 {
  "id": "L4_le_supermarché",
  "lesson": 4,
  "fr": "le supermarché",
  "zh": "超市",
  "note": ""
 },
 {
  "id": "L4_les_caisses_automatiques",
  "lesson": 4,
  "fr": "les caisses automatiques (f.pl.)",
  "zh": "自動結帳機",
  "note": ""
 },
 {
  "id": "L4_les_céréales__f_pl_____l",
  "lesson": 4,
  "fr": "les céréales (f.pl.) : la farine, les pâtes (f.pl.), le riz",
  "zh": "穀物：麵粉、義大利麵、米飯",
  "note": ""
 },
 {
  "id": "L4_l'huile_d'olive__f__",
  "lesson": 4,
  "fr": "l'huile d'olive (f.)",
  "zh": "橄欖油",
  "note": ""
 },
 {
  "id": "L4_l'_uf__m_____des__ufs",
  "lesson": 4,
  "fr": "l'œuf (m.) → des œufs",
  "zh": "雞蛋（複數：des œufs）",
  "note": ""
 },
 {
  "id": "L4_le_poisson___le_poulet__",
  "lesson": 4,
  "fr": "le poisson / le poulet / la viande",
  "zh": "魚 / 雞肉 / 肉類",
  "note": ""
 },
 {
  "id": "L4_une_boîte_de_thon",
  "lesson": 4,
  "fr": "une boîte de thon",
  "zh": "一罐鮪魚",
  "note": ""
 },
 {
  "id": "L4_une_bouteille_de_jus_de_",
  "lesson": 4,
  "fr": "une bouteille de jus de pommes",
  "zh": "一瓶蘋果汁（de = 由…做成）",
  "note": ""
 },
 {
  "id": "L4_un_kilo_de_pommes",
  "lesson": 4,
  "fr": "un kilo de pommes",
  "zh": "一公斤蘋果",
  "note": ""
 },
 {
  "id": "L4_un_panier_de_légumes",
  "lesson": 4,
  "fr": "un panier de légumes",
  "zh": "一籃蔬菜",
  "note": ""
 },
 {
  "id": "L4_un_paquet_de_pâtes",
  "lesson": 4,
  "fr": "un paquet de pâtes",
  "zh": "一包義大利麵",
  "note": ""
 },
 {
  "id": "L4_un_pot_de_crème",
  "lesson": 4,
  "fr": "un pot de crème",
  "zh": "一罐鮮奶油",
  "note": ""
 },
 {
  "id": "L4_Je_voudrais_une_baguette",
  "lesson": 4,
  "fr": "Je voudrais une baguette, s'il vous plaît.",
  "zh": "我想要一條法棍，謝謝。（voudrais = vouloir 的條件式，比 je veux 有禮貌）",
  "note": ""
 },
 {
  "id": "L4_C'est_à_qui__",
  "lesson": 4,
  "fr": "C'est à qui ?",
  "zh": "輪到誰了？（商店常用）",
  "note": ""
 },
 {
  "id": "L4_Ce_sera_tout__",
  "lesson": 4,
  "fr": "Ce sera tout ?",
  "zh": "就這樣嗎？（店員問顧客）",
  "note": ""
 },
 {
  "id": "L4_Oui__ce_sera_tout_",
  "lesson": 4,
  "fr": "Oui, ce sera tout.",
  "zh": "是的，就這樣。",
  "note": ""
 },
 {
  "id": "L4_Vous_payez_comment__",
  "lesson": 4,
  "fr": "Vous payez comment ?",
  "zh": "您怎麼付款？",
  "note": ""
 },
 {
  "id": "L4_Par_carte_bancaire_",
  "lesson": 4,
  "fr": "Par carte bancaire.",
  "zh": "刷卡。（carte bleue = 簽帳卡，非信用卡）",
  "note": ""
 },
 {
  "id": "L4_En_espèces_",
  "lesson": 4,
  "fr": "En espèces.",
  "zh": "付現金。",
  "note": ""
 },
 {
  "id": "L4_Combien_coûte_une_baguet",
  "lesson": 4,
  "fr": "Combien coûte une baguette ? / Ça coûte combien ?",
  "zh": "一條法棍多少錢？",
  "note": ""
 },
 {
  "id": "L4_Elle_coûte___euro_____a_",
  "lesson": 4,
  "fr": "Elle coûte 1 euro. / Ça coûte 1 euro.",
  "zh": "它賣一歐元。",
  "note": ""
 },
 {
  "id": "L4___________seize_euros_qu",
  "lesson": 4,
  "fr": "16,90 € = seize euros quatre-vingt-dix",
  "zh": "金額讀法：單位放在中間（seize euros quatre-vingt-dix）",
  "note": ""
 },
 {
  "id": "L5_la_viande__f__",
  "lesson": 5,
  "fr": "la viande (f.)",
  "zh": "肉",
  "note": ""
 },
 {
  "id": "L5_le_poisson__m__",
  "lesson": 5,
  "fr": "le poisson (m.)",
  "zh": "魚",
  "note": ""
 },
 {
  "id": "L5_le_fromage__m__",
  "lesson": 5,
  "fr": "le fromage (m.)",
  "zh": "起司",
  "note": ""
 },
 {
  "id": "L5_le_pain__m__",
  "lesson": 5,
  "fr": "le pain (m.)",
  "zh": "麵包",
  "note": ""
 },
 {
  "id": "L5_les_légumes__m_pl__",
  "lesson": 5,
  "fr": "les légumes (m.pl.)",
  "zh": "蔬菜",
  "note": ""
 },
 {
  "id": "L5_les_fruits__m_pl__",
  "lesson": 5,
  "fr": "les fruits (m.pl.)",
  "zh": "水果",
  "note": ""
 },
 {
  "id": "L5_les_pâtes__f_pl__",
  "lesson": 5,
  "fr": "les pâtes (f.pl.)",
  "zh": "義大利麵 / 麵食",
  "note": ""
 },
 {
  "id": "L5_le_riz__m__",
  "lesson": 5,
  "fr": "le riz (m.)",
  "zh": "米飯",
  "note": ""
 },
 {
  "id": "L5_l'huile__f__",
  "lesson": 5,
  "fr": "l'huile (f.)",
  "zh": "油",
  "note": ""
 },
 {
  "id": "L5_les__ufs__m_pl__",
  "lesson": 5,
  "fr": "les œufs (m.pl.)",
  "zh": "雞蛋",
  "note": ""
 },
 {
  "id": "L5_la_farine__f__",
  "lesson": 5,
  "fr": "la farine (f.)",
  "zh": "麵粉",
  "note": ""
 },
 {
  "id": "L5_le_beurre__m__",
  "lesson": 5,
  "fr": "le beurre (m.)",
  "zh": "奶油",
  "note": ""
 },
 {
  "id": "L5_Je_commande_de_l'eau_",
  "lesson": 5,
  "fr": "Je commande de l'eau.",
  "zh": "我點水。",
  "note": ""
 },
 {
  "id": "L5_Je_mange_du_pain_avec_du",
  "lesson": 5,
  "fr": "Je mange du pain avec du beurre.",
  "zh": "我吃麵包配奶油。",
  "note": ""
 },
 {
  "id": "L5_On_a_de_la_blanquette_de",
  "lesson": 5,
  "fr": "On a de la blanquette de veau.",
  "zh": "我們有白汁小牛肉。",
  "note": ""
 },
 {
  "id": "L5_Je_ne_mange_pas_de_viand",
  "lesson": 5,
  "fr": "Je ne mange pas de viande.",
  "zh": "我不吃肉。",
  "note": ""
 },
 {
  "id": "L5_Il_n'y_a_pas_de_dessert_",
  "lesson": 5,
  "fr": "Il n'y a pas de dessert aujourd'hui.",
  "zh": "今天沒有甜點。",
  "note": ""
 },
 {
  "id": "L5_l'entrée__f__",
  "lesson": 5,
  "fr": "l'entrée (f.)",
  "zh": "前菜",
  "note": ""
 },
 {
  "id": "L5_le_plat__du_jour___m__",
  "lesson": 5,
  "fr": "le plat (du jour) (m.)",
  "zh": "主菜（今日主菜）",
  "note": ""
 },
 {
  "id": "L5_le_dessert__m__",
  "lesson": 5,
  "fr": "le dessert (m.)",
  "zh": "甜點",
  "note": ""
 },
 {
  "id": "L5_la_formule__f__",
  "lesson": 5,
  "fr": "la formule (f.)",
  "zh": "套餐",
  "note": ""
 },
 {
  "id": "L5_l'addition__f__",
  "lesson": 5,
  "fr": "l'addition (f.)",
  "zh": "帳單",
  "note": ""
 },
 {
  "id": "L5_le_sel__m_____le_poivre_",
  "lesson": 5,
  "fr": "le sel (m.) / le poivre (m.)",
  "zh": "鹽 / 胡椒",
  "note": ""
 },
 {
  "id": "L5_la_carafe_d'eau",
  "lesson": 5,
  "fr": "la carafe d'eau",
  "zh": "一壺自來水（法國免費）",
  "note": ""
 },
 {
  "id": "L5_sur_place___à_emporter",
  "lesson": 5,
  "fr": "sur place / à emporter",
  "zh": "內用 / 外帶",
  "note": ""
 },
 {
  "id": "L5_la_blanquette_de_veau",
  "lesson": 5,
  "fr": "la blanquette de veau",
  "zh": "白汁小牛肉（法國家常菜）",
  "note": ""
 },
 {
  "id": "L5_le_steak_frites",
  "lesson": 5,
  "fr": "le steak-frites",
  "zh": "牛排配薯條",
  "note": ""
 },
 {
  "id": "L5_le_croque_monsieur_végét",
  "lesson": 5,
  "fr": "le croque-monsieur végétarien",
  "zh": "素版烤熱三明治",
  "note": ""
 },
 {
  "id": "L5_le_magret_de_canard",
  "lesson": 5,
  "fr": "le magret de canard",
  "zh": "鴨胸肉",
  "note": ""
 },
 {
  "id": "L5_la_quiche",
  "lesson": 5,
  "fr": "la quiche",
  "zh": "法式鹹派",
  "note": ""
 },
 {
  "id": "L5_le_gâteau_mousse_au_choc",
  "lesson": 5,
  "fr": "le gâteau mousse au chocolat",
  "zh": "巧克力慕斯蛋糕",
  "note": ""
 },
 {
  "id": "L5_la_glace",
  "lesson": 5,
  "fr": "la glace",
  "zh": "冰淇淋",
  "note": ""
 },
 {
  "id": "L5_le_riz_au_lait",
  "lesson": 5,
  "fr": "le riz au lait",
  "zh": "牛奶米布丁",
  "note": ""
 },
 {
  "id": "L5_la_tarte_aux_pommes",
  "lesson": 5,
  "fr": "la tarte aux pommes",
  "zh": "蘋果塔",
  "note": ""
 },
 {
  "id": "L5_le_café_crème",
  "lesson": 5,
  "fr": "le café crème",
  "zh": "加奶咖啡（類似拿鐵）",
  "note": ""
 },
 {
  "id": "L5_Quel_est_le_plat_du_jour",
  "lesson": 5,
  "fr": "Quel est le plat du jour ?",
  "zh": "今日主菜是什麼？",
  "note": ""
 },
 {
  "id": "L5_Je_voudrais_le_steak_fri",
  "lesson": 5,
  "fr": "Je voudrais le steak-frites.",
  "zh": "我想要牛排薯條。（正式點餐）",
  "note": ""
 },
 {
  "id": "L5_Pour_moi__la_blanquette_",
  "lesson": 5,
  "fr": "Pour moi, la blanquette de veau.",
  "zh": "我要白汁小牛肉。（口語）",
  "note": ""
 },
 {
  "id": "L5_Une_formule_entrée_plat_",
  "lesson": 5,
  "fr": "Une formule entrée/plat, s'il vous plaît.",
  "zh": "請給我前菜+主菜套餐。",
  "note": ""
 },
 {
  "id": "L5_L'addition__s'il_vous_pl",
  "lesson": 5,
  "fr": "L'addition, s'il vous plaît.",
  "zh": "請給我帳單。",
  "note": ""
 },
 {
  "id": "L5_Une_carafe_d'eau__s'il_v",
  "lesson": 5,
  "fr": "Une carafe d'eau, s'il vous plaît.",
  "zh": "請給我一壺水。（免費）",
  "note": ""
 },
 {
  "id": "L5_Avec_plaisir__",
  "lesson": 5,
  "fr": "Avec plaisir !",
  "zh": "很樂意！（服務員回應）",
  "note": ""
 },
 {
  "id": "L5_Bonne_dégustation__",
  "lesson": 5,
  "fr": "Bonne dégustation !",
  "zh": "請慢用！（比 bon appétit 更精緻）",
  "note": ""
 },
 {
  "id": "L5_C'est_bon__",
  "lesson": 5,
  "fr": "C'est bon !",
  "zh": "好吃！",
  "note": ""
 },
 {
  "id": "L5_C'est_délicieux__",
  "lesson": 5,
  "fr": "C'est délicieux !",
  "zh": "太美味了！",
  "note": ""
 },
 {
  "id": "L5_C'est_mauvais_",
  "lesson": 5,
  "fr": "C'est mauvais.",
  "zh": "不好吃。",
  "note": ""
 },
 {
  "id": "L5_C'est_pas_mal_",
  "lesson": 5,
  "fr": "C'est pas mal.",
  "zh": "還不錯。（口語縮略）",
  "note": ""
 },
 {
  "id": "L5_l'assiette__f__",
  "lesson": 5,
  "fr": "l'assiette (f.)",
  "zh": "盤子",
  "note": ""
 },
 {
  "id": "L5_la_fourchette__f__",
  "lesson": 5,
  "fr": "la fourchette (f.)",
  "zh": "叉子",
  "note": ""
 },
 {
  "id": "L5_le_couteau__m__",
  "lesson": 5,
  "fr": "le couteau (m.)",
  "zh": "刀子",
  "note": ""
 },
 {
  "id": "L5_la_cuillère__f__",
  "lesson": 5,
  "fr": "la cuillère (f.)",
  "zh": "湯匙",
  "note": ""
 },
 {
  "id": "L5_le_verre__m__",
  "lesson": 5,
  "fr": "le verre (m.)",
  "zh": "玻璃杯",
  "note": ""
 },
 {
  "id": "L5_la_carafe__f__",
  "lesson": 5,
  "fr": "la carafe (f.)",
  "zh": "水壺 / 玻璃瓶",
  "note": ""
 },
 {
  "id": "L5_faire_les_courses",
  "lesson": 5,
  "fr": "faire les courses",
  "zh": "購物（買食物日用品）",
  "note": ""
 },
 {
  "id": "L5_faire_la_cuisine",
  "lesson": 5,
  "fr": "faire la cuisine",
  "zh": "做飯",
  "note": ""
 },
 {
  "id": "L5_faire_du_sport",
  "lesson": 5,
  "fr": "faire du sport",
  "zh": "運動",
  "note": ""
 },
 {
  "id": "L5_Qu'est_ce_que_tu_fais__",
  "lesson": 5,
  "fr": "Qu'est-ce que tu fais ?",
  "zh": "你在做什麼？",
  "note": ""
 },
 {
  "id": "L5_Ils_ont_des_enfants_",
  "lesson": 5,
  "fr": "Ils ont des enfants.",
  "zh": "他們有孩子。（avoir）",
  "note": ""
 },
 {
  "id": "L5_Ils_sont_professeurs_",
  "lesson": 5,
  "fr": "Ils sont professeurs.",
  "zh": "他們是老師。（être）",
  "note": ""
 },
 {
  "id": "L5_Ils_vont_au_marché_",
  "lesson": 5,
  "fr": "Ils vont au marché.",
  "zh": "他們去市場。（aller）",
  "note": ""
 },
 {
  "id": "L5_Ils_font_la_cuisine_",
  "lesson": 5,
  "fr": "Ils font la cuisine.",
  "zh": "他們做飯。（faire）",
  "note": ""
 },
 {
  "id": "L5_la_boulangerie",
  "lesson": 5,
  "fr": "la boulangerie",
  "zh": "麵包・甜點",
  "note": "麵包・甜點"
 },
 {
  "id": "L5_la_boucherie",
  "lesson": 5,
  "fr": "la boucherie",
  "zh": "肉類",
  "note": "肉類"
 },
 {
  "id": "L5_l'épicerie",
  "lesson": 5,
  "fr": "l'épicerie",
  "zh": "雜貨（蔬果、罐頭…）",
  "note": "雜貨（蔬果、罐頭…）"
 },
 {
  "id": "L5_la_poissonnerie",
  "lesson": 5,
  "fr": "la poissonnerie",
  "zh": "魚・海鮮",
  "note": "魚・海鮮"
 },
 {
  "id": "L5_la_fromagerie",
  "lesson": 5,
  "fr": "la fromagerie",
  "zh": "起司",
  "note": "起司"
 },
 {
  "id": "L5_la_pâtisserie",
  "lesson": 5,
  "fr": "la pâtisserie",
  "zh": "蛋糕・甜點",
  "note": "蛋糕・甜點"
 },
 {
  "id": "L6_midi",
  "lesson": 6,
  "fr": "midi",
  "zh": "正午 12:00 pm（陽性）",
  "note": ""
 },
 {
  "id": "L6_minuit",
  "lesson": 6,
  "fr": "minuit",
  "zh": "午夜 12:00 am（陽性）",
  "note": ""
 },
 {
  "id": "L6_du_matin",
  "lesson": 6,
  "fr": "du matin",
  "zh": "早上（8h du matin）",
  "note": ""
 },
 {
  "id": "L6_de_l'après_midi",
  "lesson": 6,
  "fr": "de l'après-midi",
  "zh": "下午（4h de l'après-midi）",
  "note": ""
 },
 {
  "id": "L6_du_soir",
  "lesson": 6,
  "fr": "du soir",
  "zh": "晚上（8h du soir）",
  "note": ""
 },
 {
  "id": "L6_le_centre_ville",
  "lesson": 6,
  "fr": "le centre-ville",
  "zh": "市中心",
  "note": ""
 },
 {
  "id": "L6_la_banlieue",
  "lesson": 6,
  "fr": "la banlieue",
  "zh": "郊區（非市中心）",
  "note": ""
 },
 {
  "id": "L6_le_quartier",
  "lesson": 6,
  "fr": "le quartier",
  "zh": "街區、社區",
  "note": ""
 },
 {
  "id": "L6_la_rue",
  "lesson": 6,
  "fr": "la rue",
  "zh": "街（一般道路）",
  "note": ""
 },
 {
  "id": "L6_l'avenue__f__",
  "lesson": 6,
  "fr": "l'avenue (f.)",
  "zh": "大道（有商店＋行人）",
  "note": ""
 },
 {
  "id": "L6_le_boulevard",
  "lesson": 6,
  "fr": "le boulevard",
  "zh": "林蔭大道（以車為主）",
  "note": ""
 },
 {
  "id": "L6_le_chemin",
  "lesson": 6,
  "fr": "le chemin",
  "zh": "小路",
  "note": ""
 },
 {
  "id": "L6_le_carrefour",
  "lesson": 6,
  "fr": "le carrefour",
  "zh": "十字路口（也是家樂福！）",
  "note": ""
 },
 {
  "id": "L6_le_quai",
  "lesson": 6,
  "fr": "le quai",
  "zh": "河岸邊、碼頭",
  "note": ""
 },
 {
  "id": "L6_le_pont",
  "lesson": 6,
  "fr": "le pont",
  "zh": "橋",
  "note": ""
 },
 {
  "id": "L6_la_place",
  "lesson": 6,
  "fr": "la place",
  "zh": "廣場（開放空間）",
  "note": ""
 },
 {
  "id": "L6_le_fleuve",
  "lesson": 6,
  "fr": "le fleuve",
  "zh": "大河（流入海的）",
  "note": ""
 },
 {
  "id": "L6_la_mairie",
  "lesson": 6,
  "fr": "la mairie",
  "zh": "市政廳（前面有法國國旗）",
  "note": ""
 },
 {
  "id": "L6_la_gare",
  "lesson": 6,
  "fr": "la gare",
  "zh": "火車站",
  "note": ""
 },
 {
  "id": "L6_le_commissariat",
  "lesson": 6,
  "fr": "le commissariat",
  "zh": "警察局",
  "note": ""
 },
 {
  "id": "L6_la_banque",
  "lesson": 6,
  "fr": "la banque",
  "zh": "銀行",
  "note": ""
 },
 {
  "id": "L6_la_bibliothèque",
  "lesson": 6,
  "fr": "la bibliothèque",
  "zh": "圖書館（非 librairie = 書店）",
  "note": ""
 },
 {
  "id": "L6_l'église__f__",
  "lesson": 6,
  "fr": "l'église (f.)",
  "zh": "教堂",
  "note": ""
 },
 {
  "id": "L6_la_cathédrale",
  "lesson": 6,
  "fr": "la cathédrale",
  "zh": "大教堂",
  "note": ""
 },
 {
  "id": "L6_la_fontaine",
  "lesson": 6,
  "fr": "la fontaine",
  "zh": "噴泉",
  "note": ""
 },
 {
  "id": "L6_le_musée",
  "lesson": 6,
  "fr": "le musée",
  "zh": "博物館",
  "note": ""
 },
 {
  "id": "L6_le_parc___le_jardin",
  "lesson": 6,
  "fr": "le parc / le jardin",
  "zh": "公園 / 花園",
  "note": ""
 },
 {
  "id": "L6_la_poste",
  "lesson": 6,
  "fr": "la poste",
  "zh": "郵局",
  "note": ""
 },
 {
  "id": "L6_le_théâtre",
  "lesson": 6,
  "fr": "le théâtre",
  "zh": "劇院（cinéma = 電影院）",
  "note": ""
 },
 {
  "id": "L6_le_kiosque__à_journaux_",
  "lesson": 6,
  "fr": "le kiosque (à journaux)",
  "zh": "報亭",
  "note": ""
 },
 {
  "id": "L6_l'école__f__",
  "lesson": 6,
  "fr": "l'école (f.)",
  "zh": "學校",
  "note": ""
 },
 {
  "id": "L6_voici",
  "lesson": 6,
  "fr": "voici",
  "zh": "這裡是⋯（ici = 這裡，手邊的）",
  "note": ""
 },
 {
  "id": "L6_voilà",
  "lesson": 6,
  "fr": "voilà",
  "zh": "那裡是⋯ / 瞧！（là = 那裡，也用來介紹某人）",
  "note": ""
 },
 {
  "id": "L6_près_de_chez_moi",
  "lesson": 6,
  "fr": "près de chez moi",
  "zh": "在我家附近",
  "note": ""
 },
 {
  "id": "L6_loin_du_centre",
  "lesson": 6,
  "fr": "loin du centre",
  "zh": "離市中心很遠",
  "note": ""
 },
 {
  "id": "L6_Il_n'est_pas_loin_",
  "lesson": 6,
  "fr": "Il n'est pas loin.",
  "zh": "不遠。（pas loin ≈ près）",
  "note": ""
 },
 {
  "id": "L6_les_transports_en_commun",
  "lesson": 6,
  "fr": "les transports en commun (m.)",
  "zh": "大眾交通工具",
  "note": ""
 },
 {
  "id": "L6_le_covoiturage",
  "lesson": 6,
  "fr": "le covoiturage",
  "zh": "共乘（carpooling）",
  "note": ""
 },
 {
  "id": "L6_gratuit___gratuite",
  "lesson": 6,
  "fr": "gratuit / gratuite",
  "zh": "免費的",
  "note": ""
 },
 {
  "id": "L6_se_déplacer",
  "lesson": 6,
  "fr": "se déplacer",
  "zh": "移動、出行",
  "note": ""
 },
 {
  "id": "L6_économiser_de_l'argent",
  "lesson": 6,
  "fr": "économiser de l'argent",
  "zh": "省錢",
  "note": ""
 },
 {
  "id": "L6_Prenez_le_métro__",
  "lesson": 6,
  "fr": "Prenez le métro !",
  "zh": "搭地鐵去！",
  "note": ""
 },
 {
  "id": "L6_Montez_dans_le_bus_",
  "lesson": 6,
  "fr": "Montez dans le bus.",
  "zh": "上公車。",
  "note": ""
 },
 {
  "id": "L6_Descendez_à_l'arrêt_Répu",
  "lesson": 6,
  "fr": "Descendez à l'arrêt République.",
  "zh": "在共和廣場站下車。",
  "note": ""
 },
 {
  "id": "L6_N'achetez_pas_de_tickets",
  "lesson": 6,
  "fr": "N'achetez pas de tickets.",
  "zh": "不用買票。（否定命令）",
  "note": ""
 },
 {
  "id": "L6_Regarde_sur_ton_téléphon",
  "lesson": 6,
  "fr": "Regarde sur ton téléphone.",
  "zh": "看你的手機。（tu 形）",
  "note": ""
 },
 {
  "id": "L6_Sois_sympa__",
  "lesson": 6,
  "fr": "Sois sympa !",
  "zh": "友善一點！（être tu）",
  "note": ""
 },
 {
  "id": "L6_Ayez_confiance__",
  "lesson": 6,
  "fr": "Ayez confiance !",
  "zh": "要有信心！（avoir vous）",
  "note": ""
 },
 {
  "id": "L6_____etc_",
  "lesson": 6,
  "fr": ":10 etc.",
  "zh": "直接加分鐘",
  "note": "Il est deux heures dix."
 },
 {
  "id": "L6_toujours",
  "lesson": 6,
  "fr": "toujours",
  "zh": "總是 always",
  "note": "Je vais toujours au musée."
 },
 {
  "id": "L6_souvent",
  "lesson": 6,
  "fr": "souvent",
  "zh": "常常 often",
  "note": "Je vais souvent au musée."
 },
 {
  "id": "L6_déjà",
  "lesson": 6,
  "fr": "déjà",
  "zh": "已經 already",
  "note": "Nous avons déjà vu ce film."
 },
 {
  "id": "L6_jamais",
  "lesson": 6,
  "fr": "jamais",
  "zh": "從不 never",
  "note": "Je ne vais jamais au théâtre."
 },
 {
  "id": "L6_ne_____jamais",
  "lesson": 6,
  "fr": "ne ... jamais",
  "zh": "從不",
  "note": "Je ne vais jamais au cinéma."
 },
 {
  "id": "L6_ne_____rien",
  "lesson": 6,
  "fr": "ne ... rien",
  "zh": "什麼都不",
  "note": "Elle ne boit rien."
 },
 {
  "id": "L6_ne_____personne",
  "lesson": 6,
  "fr": "ne ... personne",
  "zh": "沒有任何人",
  "note": "Je ne connais personne ici."
 },
 {
  "id": "L6_ne_____plus",
  "lesson": 6,
  "fr": "ne ... plus",
  "zh": "不再（已停止）",
  "note": "Il ne fait plus de sport."
 },
 {
  "id": "L7_se_déplacer",
  "lesson": 7,
  "fr": "se déplacer",
  "zh": "移動、出行（反身動詞）",
  "note": ""
 },
 {
  "id": "L7_l'arrêt__m_____la_statio",
  "lesson": 7,
  "fr": "l'arrêt (m.) / la station",
  "zh": "（公車）站 / （地鐵）站，意思相同",
  "note": ""
 },
 {
  "id": "L7_la_ligne",
  "lesson": 7,
  "fr": "la ligne",
  "zh": "路線（ex. la ligne bleue）",
  "note": ""
 },
 {
  "id": "L7_l'itinéraire__m__",
  "lesson": 7,
  "fr": "l'itinéraire (m.)",
  "zh": "路線圖、行程路徑",
  "note": ""
 },
 {
  "id": "L7_la_carte_de_transport",
  "lesson": 7,
  "fr": "la carte de transport",
  "zh": "交通卡（悠遊卡）",
  "note": ""
 },
 {
  "id": "L7_le_ticket___le_jeton",
  "lesson": 7,
  "fr": "le ticket / le jeton",
  "zh": "票 / 代幣（台灣地鐵用 jeton）",
  "note": ""
 },
 {
  "id": "L7_louer_une_voiture",
  "lesson": 7,
  "fr": "louer une voiture",
  "zh": "租車（louer = to rent）",
  "note": ""
 },
 {
  "id": "L7_monter_dans_le_bus",
  "lesson": 7,
  "fr": "monter dans le bus",
  "zh": "上公車",
  "note": ""
 },
 {
  "id": "L7_d'ici_jusqu'à_là_bas",
  "lesson": 7,
  "fr": "d'ici jusqu'à là-bas",
  "zh": "從這裡一直到那裡",
  "note": ""
 },
 {
  "id": "L7_Pour_aller_au_travail__j",
  "lesson": 7,
  "fr": "Pour aller au travail, je prends ma voiture.",
  "zh": "去上班我開車。",
  "note": ""
 },
 {
  "id": "L7_Ma_famille_n'utilise_que",
  "lesson": 7,
  "fr": "Ma famille n'utilise que les transports en commun.",
  "zh": "我家只用大眾交通。",
  "note": ""
 },
 {
  "id": "L7_Au_Japon__on_va_louer_un",
  "lesson": 7,
  "fr": "Au Japon, on va louer une voiture.",
  "zh": "在日本我們要租車。",
  "note": ""
 },
 {
  "id": "L7_Ne_prends_pas_la_voiture",
  "lesson": 7,
  "fr": "Ne prends pas la voiture.",
  "zh": "不要開車。（否定命令 tu）",
  "note": ""
 },
 {
  "id": "L7_La_semaine__j'utilise_le",
  "lesson": 7,
  "fr": "La semaine, j'utilise les transports en commun.",
  "zh": "工作日我搭大眾交通。",
  "note": ""
 },
 {
  "id": "L7_Le_week_end__je_prends_m",
  "lesson": 7,
  "fr": "Le week-end, je prends ma voiture.",
  "zh": "週末我開車。",
  "note": ""
 },
 {
  "id": "L7_un_jean__m__",
  "lesson": 7,
  "fr": "un jean (m.)",
  "zh": "牛仔褲（複數 des jeans）",
  "note": ""
 },
 {
  "id": "L7_une_jupe__f__",
  "lesson": 7,
  "fr": "une jupe (f.)",
  "zh": "裙子",
  "note": ""
 },
 {
  "id": "L7_une_robe__f__",
  "lesson": 7,
  "fr": "une robe (f.)",
  "zh": "洋裝",
  "note": ""
 },
 {
  "id": "L7_un_t_shirt__m__",
  "lesson": 7,
  "fr": "un t-shirt (m.)",
  "zh": "T恤",
  "note": ""
 },
 {
  "id": "L7_une_chemise__f__",
  "lesson": 7,
  "fr": "une chemise (f.)",
  "zh": "（男）襯衫",
  "note": ""
 },
 {
  "id": "L7_un_short__m__",
  "lesson": 7,
  "fr": "un short (m.)",
  "zh": "短褲",
  "note": ""
 },
 {
  "id": "L7_un_pull__m__",
  "lesson": 7,
  "fr": "un pull (m.)",
  "zh": "毛衣、厚上衣（sweater）",
  "note": ""
 },
 {
  "id": "L7_un_pantalon__m__",
  "lesson": 7,
  "fr": "un pantalon (m.)",
  "zh": "長褲",
  "note": ""
 },
 {
  "id": "L7_une_veste__f__",
  "lesson": 7,
  "fr": "une veste (f.)",
  "zh": "外套、夾克",
  "note": ""
 },
 {
  "id": "L7_un_costume__m__",
  "lesson": 7,
  "fr": "un costume (m.)",
  "zh": "西裝",
  "note": ""
 },
 {
  "id": "L7_des_baskets__f_pl__",
  "lesson": 7,
  "fr": "des baskets (f.pl.)",
  "zh": "運動鞋（sports shoes）",
  "note": ""
 },
 {
  "id": "L7_des_chaussures__f_pl__",
  "lesson": 7,
  "fr": "des chaussures (f.pl.)",
  "zh": "鞋子",
  "note": ""
 },
 {
  "id": "L7_une_ceinture__f__",
  "lesson": 7,
  "fr": "une ceinture (f.)",
  "zh": "皮帶",
  "note": ""
 },
 {
  "id": "L7_des_lunettes_de_soleil__",
  "lesson": 7,
  "fr": "des lunettes de soleil (f.pl.)",
  "zh": "太陽眼鏡",
  "note": ""
 },
 {
  "id": "L7_un_sac_à_main__m__",
  "lesson": 7,
  "fr": "un sac à main (m.)",
  "zh": "手提包（handbag）",
  "note": ""
 },
 {
  "id": "L7_des_bijoux__m_pl__",
  "lesson": 7,
  "fr": "des bijoux (m.pl.)",
  "zh": "首飾、珠寶（jewellery）",
  "note": ""
 },
 {
  "id": "L7_neuf___neuve",
  "lesson": 7,
  "fr": "neuf / neuve",
  "zh": "全新的（new）",
  "note": ""
 },
 {
  "id": "L7_d'occasion",
  "lesson": 7,
  "fr": "d'occasion",
  "zh": "二手的（used）",
  "note": ""
 },
 {
  "id": "L7_le_prix",
  "lesson": 7,
  "fr": "le prix",
  "zh": "價格（combien ça coûte ?）",
  "note": ""
 },
 {
  "id": "L7_cher___chère",
  "lesson": 7,
  "fr": "cher / chère",
  "zh": "貴",
  "note": ""
 },
 {
  "id": "L7_pas_cher___bon_marché",
  "lesson": 7,
  "fr": "pas cher / bon marché",
  "zh": "便宜（法語沒有「便宜」一字，說「不貴」或「好市場」）",
  "note": ""
 },
 {
  "id": "L7_une_bonne_affaire",
  "lesson": 7,
  "fr": "une bonne affaire",
  "zh": "划算、好買賣（good deal）",
  "note": ""
 },
 {
  "id": "L7_les_affaires__f_pl__",
  "lesson": 7,
  "fr": "les affaires (f.pl.)",
  "zh": "東西（mes affaires = my things）也可指「生意」：un homme d'affaires = 商人",
  "note": ""
 },
 {
  "id": "L7_Tu_fais_quelle_taille__",
  "lesson": 7,
  "fr": "Tu fais quelle taille ?",
  "zh": "你穿幾號？（衣服）",
  "note": ""
 },
 {
  "id": "L7_Je_fais_du_S___M___L___X",
  "lesson": 7,
  "fr": "Je fais du S / M / L / XL.",
  "zh": "我穿 S / M / L / XL。",
  "note": ""
 },
 {
  "id": "L7_Tu_fais_du____",
  "lesson": 7,
  "fr": "Tu fais du 38.",
  "zh": "你穿 38 號。（褲子褲頭尺寸）",
  "note": ""
 },
 {
  "id": "L7_Tu_chausses_combien__",
  "lesson": 7,
  "fr": "Tu chausses combien ?",
  "zh": "你穿幾號鞋？",
  "note": ""
 },
 {
  "id": "L7_Je_chausse_du____",
  "lesson": 7,
  "fr": "Je chausse du 42.",
  "zh": "我穿 42 號鞋。",
  "note": ""
 },
 {
  "id": "L7_Tu_fais_combien__",
  "lesson": 7,
  "fr": "Tu fais combien ?",
  "zh": "你幾公分？（身高）",
  "note": ""
 },
 {
  "id": "L7_Je_fais__m___",
  "lesson": 7,
  "fr": "Je fais 1m80.",
  "zh": "我 180 公分。",
  "note": ""
 },
 {
  "id": "L7_C'est_à_la_mode____C'est",
  "lesson": 7,
  "fr": "C'est à la mode. / C'est tendance.",
  "zh": "這很流行。（= trendy）",
  "note": ""
 },
 {
  "id": "L7_Ce_n'est_pas_à_la_mode_",
  "lesson": 7,
  "fr": "Ce n'est pas à la mode.",
  "zh": "這不流行了。",
  "note": ""
 },
 {
  "id": "L7_Il___Elle_me_plaît_",
  "lesson": 7,
  "fr": "Il / Elle me plaît.",
  "zh": "我喜歡它。（plaire = to please；主詞是「物」！）",
  "note": ""
 },
 {
  "id": "L7_Je_trouve_ça_joli_e__",
  "lesson": 7,
  "fr": "Je trouve ça joli(e).",
  "zh": "我覺得這很好看。",
  "note": ""
 },
 {
  "id": "L7_Il_me_va_bien_",
  "lesson": 7,
  "fr": "Il me va bien.",
  "zh": "這件穿起來很適合我。（look good on me）",
  "note": ""
 },
 {
  "id": "L7_Il_adore_la_mode_",
  "lesson": 7,
  "fr": "Il adore la mode.",
  "zh": "他很愛時尚。",
  "note": ""
 },
 {
  "id": "L7_mille",
  "lesson": 7,
  "fr": "mille",
  "zh": "1 000（注意：不加 s）",
  "note": ""
 },
 {
  "id": "L7_un_million___deux_millio",
  "lesson": 7,
  "fr": "un million / deux millions",
  "zh": "1 000 000（複數加 s）",
  "note": ""
 },
 {
  "id": "L7_un_milliard___deux_milli",
  "lesson": 7,
  "fr": "un milliard / deux milliards",
  "zh": "1 000 000 000（複數加 s）",
  "note": ""
 },
 {
  "id": "L7_parce_que___parce_qu'",
  "lesson": 7,
  "fr": "parce que / parce qu'",
  "zh": "原因（因為）",
  "note": "Parce que c'est pratique."
 },
 {
  "id": "L7_mais",
  "lesson": 7,
  "fr": "mais",
  "zh": "轉折（但是）",
  "note": "Mais ça coûte cher."
 },
 {
  "id": "L7_avec",
  "lesson": 7,
  "fr": "avec",
  "zh": "伴隨（和、帶著）",
  "note": "Avec mon mari."
 },
 {
  "id": "L7_la_semaine___en_semaine",
  "lesson": 7,
  "fr": "la semaine / en semaine",
  "zh": "工作日",
  "note": "週一～週五（5天）"
 },
 {
  "id": "L7_le_week_end",
  "lesson": 7,
  "fr": "le week-end",
  "zh": "週末",
  "note": "週六、週日（2天）"
 },
 {
  "id": "L7_une_semaine",
  "lesson": 7,
  "fr": "une semaine",
  "zh": "一整週",
  "note": "7天"
 },
 {
  "id": "L8_un_beau_sac_à_dos",
  "lesson": 8,
  "fr": "un beau sac à dos",
  "zh": "一個漂亮的背包（子音開頭，用 beau）",
  "note": ""
 },
 {
  "id": "L8_un_bel_immeuble",
  "lesson": 8,
  "fr": "un bel immeuble",
  "zh": "一棟漂亮的建築（母音開頭，beau → bel）",
  "note": ""
 },
 {
  "id": "L8_un_bel_homme",
  "lesson": 8,
  "fr": "un bel homme",
  "zh": "一個美男子（h 不發音，視為母音開頭）",
  "note": ""
 },
 {
  "id": "L8_un_nouvel_ordinateur",
  "lesson": 8,
  "fr": "un nouvel ordinateur",
  "zh": "一台新電腦（母音開頭，nouveau → nouvel）",
  "note": ""
 },
 {
  "id": "L8_une_nouvelle_voiture",
  "lesson": 8,
  "fr": "une nouvelle voiture",
  "zh": "一輛新車（陰性 nouvelle）",
  "note": ""
 },
 {
  "id": "L8_de_beaux_objets",
  "lesson": 8,
  "fr": "de beaux objets",
  "zh": "一些漂亮的物品（複數 beaux；des → de，因為形容詞在前）",
  "note": ""
 },
 {
  "id": "L8_la_chemise___le_t_shirt_",
  "lesson": 8,
  "fr": "la chemise / le t-shirt / le pull",
  "zh": "襯衫 / T恤 / 毛衣",
  "note": ""
 },
 {
  "id": "L8_le_pantalon___le_jean___",
  "lesson": 8,
  "fr": "le pantalon / le jean / la jupe",
  "zh": "長褲 / 牛仔褲 / 裙子",
  "note": ""
 },
 {
  "id": "L8_le_gilet___le_manteau",
  "lesson": 8,
  "fr": "le gilet / le manteau",
  "zh": "背心、針織外套 / 大衣",
  "note": ""
 },
 {
  "id": "L8_l'imperméable__m_____l'i",
  "lesson": 8,
  "fr": "l'imperméable (m.) / l'imper",
  "zh": "雨衣（口語簡稱 imper）",
  "note": ""
 },
 {
  "id": "L8_le_costume",
  "lesson": 8,
  "fr": "le costume",
  "zh": "整套西裝（外套+褲子）",
  "note": ""
 },
 {
  "id": "L8_la_robe__courte_",
  "lesson": 8,
  "fr": "la robe (courte)",
  "zh": "（短）洋裝；注意 court 陰性加 -e，t 才發音",
  "note": ""
 },
 {
  "id": "L8_le_bijou___les_bijoux",
  "lesson": 8,
  "fr": "le bijou / les bijoux",
  "zh": "珠寶（複數不規則：-x）",
  "note": ""
 },
 {
  "id": "L8_la_ceinture___le_chapeau",
  "lesson": 8,
  "fr": "la ceinture / le chapeau / la casquette",
  "zh": "腰帶 / 帽子 / 鴨舌帽",
  "note": ""
 },
 {
  "id": "L8_les_chaussures__f_____le",
  "lesson": 8,
  "fr": "les chaussures (f.) / les baskets / les bottes",
  "zh": "鞋子 / 運動鞋 / 靴子",
  "note": ""
 },
 {
  "id": "L8_la_cravate___les_lunette",
  "lesson": 8,
  "fr": "la cravate / les lunettes de soleil",
  "zh": "領帶 / 太陽眼鏡",
  "note": ""
 },
 {
  "id": "L8_le_parapluie___le_paraso",
  "lesson": 8,
  "fr": "le parapluie / le parasol",
  "zh": "雨傘（防雨 para+pluie） / 陽傘（防太陽 para+soleil）",
  "note": ""
 },
 {
  "id": "L8_le_sac_à_main___le_sac_à",
  "lesson": 8,
  "fr": "le sac à main / le sac à dos",
  "zh": "手提包（女用） / 背包",
  "note": ""
 },
 {
  "id": "L8_blanc_blanche__bleu__gri",
  "lesson": 8,
  "fr": "blanc/blanche, bleu, gris/grise, jaune",
  "zh": "白、藍、灰、黃",
  "note": ""
 },
 {
  "id": "L8_marron__noir_noire__rose",
  "lesson": 8,
  "fr": "marron, noir/noire, rose, rouge, vert/verte, orange",
  "zh": "棕、黑、粉、紅、綠、橘",
  "note": ""
 },
 {
  "id": "L8_rouge___jaune___orange__",
  "lesson": 8,
  "fr": "rouge + jaune = orange ; bleu + jaune = vert",
  "zh": "調色口訣",
  "note": ""
 },
 {
  "id": "L8_en_coton___en_laine___en",
  "lesson": 8,
  "fr": "en coton / en laine / en soie",
  "zh": "棉 / 羊毛 / 絲",
  "note": ""
 },
 {
  "id": "L8_en_cuir___en_jean___en_l",
  "lesson": 8,
  "fr": "en cuir / en jean / en lin",
  "zh": "皮革 / 牛仔布 / 麻（夏天材質）",
  "note": ""
 },
 {
  "id": "L8_Tu_fais_quelle_taille__",
  "lesson": 8,
  "fr": "Tu fais quelle taille ?",
  "zh": "你穿幾號？（衣服尺碼）",
  "note": ""
 },
 {
  "id": "L8_Je_fais_du_S___M___L___X",
  "lesson": 8,
  "fr": "Je fais du S / M / L / XL.",
  "zh": "我穿 S / M / L / XL。",
  "note": ""
 },
 {
  "id": "L8_Tu_chausses_combien__",
  "lesson": 8,
  "fr": "Tu chausses combien ?",
  "zh": "你穿幾號鞋？（chausser = 穿鞋）",
  "note": ""
 },
 {
  "id": "L8_Je_chausse_du____",
  "lesson": 8,
  "fr": "Je chausse du 42.",
  "zh": "我穿 42 號鞋。",
  "note": ""
 },
 {
  "id": "L8_mon_tour_de_taille___mon",
  "lesson": 8,
  "fr": "mon tour de taille / mon tour de poitrine",
  "zh": "我的腰圍 / 我的胸圍（tour = 一圈）",
  "note": ""
 },
 {
  "id": "L8_la_pointure",
  "lesson": 8,
  "fr": "la pointure",
  "zh": "鞋子尺碼專用字（taille 是衣服尺碼）",
  "note": ""
 },
 {
  "id": "L8_Il_fait_beau____Il_y_a_d",
  "lesson": 8,
  "fr": "Il fait beau. / Il y a du soleil.",
  "zh": "天氣好。/ 有太陽。",
  "note": ""
 },
 {
  "id": "L8_Il_fait_mauvais____Il_fa",
  "lesson": 8,
  "fr": "Il fait mauvais. / Il fait moche.",
  "zh": "天氣不好。（moche 較口語）",
  "note": ""
 },
 {
  "id": "L8_Il_fait_chaud____Il_fait",
  "lesson": 8,
  "fr": "Il fait chaud. / Il fait froid.",
  "zh": "天氣熱。 / 天氣冷。",
  "note": ""
 },
 {
  "id": "L8_Il_pleut____Il_neige_",
  "lesson": 8,
  "fr": "Il pleut. / Il neige.",
  "zh": "下雨。 / 下雪。",
  "note": ""
 },
 {
  "id": "L8_Il_y_a_du_vent____Il_y_a",
  "lesson": 8,
  "fr": "Il y a du vent. / Il y a du brouillard.",
  "zh": "有風。 / 有霧。",
  "note": ""
 },
 {
  "id": "L8_Il_fait____degrés____Il_",
  "lesson": 8,
  "fr": "Il fait 30 degrés. / Il fait -10°C.",
  "zh": "氣溫 30 度。/ 零下 10 度。",
  "note": ""
 },
 {
  "id": "L8_en_hiver__en_été__en_aut",
  "lesson": 8,
  "fr": "en hiver, en été, en automne",
  "zh": "在冬天、夏天、秋天（用 en）",
  "note": ""
 },
 {
  "id": "L8_au_printemps",
  "lesson": 8,
  "fr": "au printemps",
  "zh": "在春天（例外用 au，因為 printemps 發音關係）",
  "note": ""
 },
 {
  "id": "L8_en_janvier__en_avril__en",
  "lesson": 8,
  "fr": "en janvier, en avril, en juillet…",
  "zh": "月份前一律用 en",
  "note": ""
 },
 {
  "id": "L8_début_septembre___mi_sep",
  "lesson": 8,
  "fr": "début septembre / mi-septembre / fin septembre",
  "zh": "九月初 / 九月中 / 九月底",
  "note": ""
 },
 {
  "id": "L8_Noël__c'est_en_décembre_",
  "lesson": 8,
  "fr": "Noël, c'est en décembre.",
  "zh": "聖誕節在十二月。（年份也用 en：en 2025）",
  "note": ""
 },
 {
  "id": "L8_Demain_soir__je_vais_fin",
  "lesson": 8,
  "fr": "Demain soir, je vais finir la robe.",
  "zh": "明晚我要把洋裝做完。",
  "note": ""
 },
 {
  "id": "L8_L'hiver_va_être_difficil",
  "lesson": 8,
  "fr": "L'hiver va être difficile.",
  "zh": "冬天會很難過。",
  "note": ""
 },
 {
  "id": "L8_La_semaine_prochaine__no",
  "lesson": 8,
  "fr": "La semaine prochaine, nous allons tricoter un pull.",
  "zh": "下星期我們要織一件毛衣。",
  "note": ""
 },
 {
  "id": "L8_Mes_filles_vont_être_con",
  "lesson": 8,
  "fr": "Mes filles vont être contentes.",
  "zh": "我女兒們會很開心。",
  "note": ""
 },
 {
  "id": "L8_Venez_nombreux__",
  "lesson": 8,
  "fr": "Venez nombreux !",
  "zh": "歡迎所有人來！（nombreux = 很多人，廣告用語）",
  "note": ""
 },
 {
  "id": "L8_ce_téléphone",
  "lesson": 8,
  "fr": "ce téléphone",
  "zh": "這支手機（子音開頭，陽性單數）",
  "note": ""
 },
 {
  "id": "L8_cet_ordinateur",
  "lesson": 8,
  "fr": "cet ordinateur",
  "zh": "這台電腦（母音開頭，ce → cet）",
  "note": ""
 },
 {
  "id": "L8_cette_valise",
  "lesson": 8,
  "fr": "cette valise",
  "zh": "這個行李箱（陰性單數）",
  "note": ""
 },
 {
  "id": "L8_ces_téléphones_sont_des_",
  "lesson": 8,
  "fr": "ces téléphones sont des iPhones.",
  "zh": "這些手機是 iPhone。（複數 ces，不分陰陽）",
  "note": ""
 },
 {
  "id": "L8_le_téléphone__portable__",
  "lesson": 8,
  "fr": "le téléphone (portable) / le smartphone",
  "zh": "（手機）/ 智慧型手機",
  "note": ""
 },
 {
  "id": "L8_la_montre_connectée",
  "lesson": 8,
  "fr": "la montre connectée",
  "zh": "智能手錶（connecté = 連網的）",
  "note": ""
 },
 {
  "id": "L8_l'ordinateur__portable__",
  "lesson": 8,
  "fr": "l'ordinateur (portable) / la tablette",
  "zh": "（筆記型）電腦 / 平板",
  "note": ""
 },
 {
  "id": "L8_les_écouteurs_sans_fil",
  "lesson": 8,
  "fr": "les écouteurs sans fil",
  "zh": "無線耳機",
  "note": ""
 },
 {
  "id": "L8_une_enceinte__Bluetooth_",
  "lesson": 8,
  "fr": "une enceinte (Bluetooth)",
  "zh": "（藍牙）喇叭（不是耳機！是音響）",
  "note": ""
 },
 {
  "id": "L8_la_batterie_externe",
  "lesson": 8,
  "fr": "la batterie externe",
  "zh": "行動電源（口語也說 power bank）",
  "note": ""
 },
 {
  "id": "L8_le_porte_clés___le_porte",
  "lesson": 8,
  "fr": "le porte-clés / le portefeuille",
  "zh": "鑰匙圈 / 錢包",
  "note": ""
 },
 {
  "id": "L8_le_cadre_photo___l'étui",
  "lesson": 8,
  "fr": "le cadre photo / l'étui",
  "zh": "相框 / （眼鏡等的）盒子・套",
  "note": ""
 },
 {
  "id": "L8_la_valise",
  "lesson": 8,
  "fr": "la valise",
  "zh": "行李箱",
  "note": ""
 },
 {
  "id": "L8_carré_e____rond_e____rec",
  "lesson": 8,
  "fr": "carré(e) / rond(e) / rectangulaire",
  "zh": "方形 / 圓形 / 長方形",
  "note": ""
 },
 {
  "id": "L8_léger_légère___lourd_e_",
  "lesson": 8,
  "fr": "léger/légère / lourd(e)",
  "zh": "輕的 / 重的",
  "note": ""
 },
 {
  "id": "L8_le_poids___la_taille",
  "lesson": 8,
  "fr": "le poids / la taille",
  "zh": "重量 / 大小尺寸",
  "note": ""
 },
 {
  "id": "L8__a_sert_à_quoi_______quo",
  "lesson": 8,
  "fr": "Ça sert à quoi ? / À quoi ça sert ?",
  "zh": "這是做什麼用的？（兩種語序都可以）",
  "note": ""
 },
 {
  "id": "L8__a_sert_à_téléphoner_",
  "lesson": 8,
  "fr": "Ça sert à téléphoner.",
  "zh": "這是用來打電話的。（sert à + 原形動詞）",
  "note": ""
 },
 {
  "id": "L8__a_sert_à_écouter_de_la_",
  "lesson": 8,
  "fr": "Ça sert à écouter de la musique.",
  "zh": "這是用來聽音樂的。",
  "note": ""
 },
 {
  "id": "L8__a_sert_à_se_repérer____",
  "lesson": 8,
  "fr": "Ça sert à se repérer. / Ça sert à se connecter.",
  "zh": "這是用來定位的。/ 用來連網的。",
  "note": ""
 },
 {
  "id": "L8_se_réveiller",
  "lesson": 8,
  "fr": "se réveiller",
  "zh": "醒來（je me réveille）",
  "note": ""
 },
 {
  "id": "L8_se_lever",
  "lesson": 8,
  "fr": "se lever",
  "zh": "起床（je me lève）",
  "note": ""
 },
 {
  "id": "L8_se_doucher",
  "lesson": 8,
  "fr": "se doucher",
  "zh": "洗澡（je me douche）",
  "note": ""
 },
 {
  "id": "L8_s'habiller___mettre_des_",
  "lesson": 8,
  "fr": "s'habiller / mettre des vêtements",
  "zh": "穿衣服（je m'habille / je mets des vêtements）",
  "note": ""
 },
 {
  "id": "L8_se_coiffer",
  "lesson": 8,
  "fr": "se coiffer",
  "zh": "整理頭髮（je me coiffe）",
  "note": ""
 },
 {
  "id": "L8_se_maquiller",
  "lesson": 8,
  "fr": "se maquiller",
  "zh": "化妝（je me maquille）",
  "note": ""
 },
 {
  "id": "L8_prendre_le_petit_déjeune",
  "lesson": 8,
  "fr": "prendre le petit déjeuner",
  "zh": "吃早餐（不是反身動詞）",
  "note": ""
 },
 {
  "id": "L8_se_coucher",
  "lesson": 8,
  "fr": "se coucher",
  "zh": "上床睡覺（je me couche）",
  "note": ""
 },
 {
  "id": "L9_un_jour",
  "lesson": 9,
  "fr": "un jour",
  "zh": "一天（24小時的概念）",
  "note": ""
 },
 {
  "id": "L9_une_journée",
  "lesson": 9,
  "fr": "une journée",
  "zh": "白天醒著的時間（不含睡覺）",
  "note": ""
 },
 {
  "id": "L9_Bonne_journée__",
  "lesson": 9,
  "fr": "Bonne journée !",
  "zh": "祝你有美好的一天！（不是 bonjour，bonjour 只是「嗨」）",
  "note": ""
 },
 {
  "id": "L9_se_lever",
  "lesson": 9,
  "fr": "se lever",
  "zh": "起床、下床（離開床的動作）",
  "note": ""
 },
 {
  "id": "L9_se_coucher",
  "lesson": 9,
  "fr": "se coucher",
  "zh": "上床、躺下準備睡（進入床的動作，不一定馬上睡著）",
  "note": ""
 },
 {
  "id": "L9_dormir",
  "lesson": 9,
  "fr": "dormir",
  "zh": "睡覺（睡著的狀態）",
  "note": ""
 },
 {
  "id": "L9_s'endormir",
  "lesson": 9,
  "fr": "s'endormir",
  "zh": "入睡（從醒著進入睡著的那個瞬間）",
  "note": ""
 },
 {
  "id": "L9_se_réveiller",
  "lesson": 9,
  "fr": "se réveiller",
  "zh": "醒來（睜開眼睛）",
  "note": ""
 },
 {
  "id": "L9_se_brosser_les_dents",
  "lesson": 9,
  "fr": "se brosser les dents",
  "zh": "刷牙",
  "note": ""
 },
 {
  "id": "L9_se_raser",
  "lesson": 9,
  "fr": "se raser",
  "zh": "刮鬍子",
  "note": ""
 },
 {
  "id": "L9_faire_des_insomnies___l'",
  "lesson": 9,
  "fr": "faire des insomnies / l'insomnie",
  "zh": "失眠",
  "note": ""
 },
 {
  "id": "L9_se_promener",
  "lesson": 9,
  "fr": "se promener",
  "zh": "散步",
  "note": ""
 },
 {
  "id": "L9_s'organiser",
  "lesson": 9,
  "fr": "s'organiser",
  "zh": "安排自己（的事情）",
  "note": ""
 },
 {
  "id": "L9_une_émission",
  "lesson": 9,
  "fr": "une émission",
  "zh": "（電視/廣播）節目",
  "note": ""
 },
 {
  "id": "L9_un_e__collègue",
  "lesson": 9,
  "fr": "un(e) collègue",
  "zh": "同事",
  "note": ""
 },
 {
  "id": "L9_une_compétition__sportiv",
  "lesson": 9,
  "fr": "une compétition (sportive)",
  "zh": "（體育）競賽",
  "note": ""
 },
 {
  "id": "L9_interviewer___une_interv",
  "lesson": 9,
  "fr": "interviewer / une interview",
  "zh": "採訪（法文 interview 只用在記者採訪，不用於求職面試）",
  "note": ""
 },
 {
  "id": "L9_poser_des_questions",
  "lesson": 9,
  "fr": "poser des questions",
  "zh": "提問（不能說 demander des questions）",
  "note": ""
 },
 {
  "id": "L9_filmer",
  "lesson": 9,
  "fr": "filmer",
  "zh": "錄影、拍攝",
  "note": ""
 },
 {
  "id": "L9_discuter___une_discussio",
  "lesson": 9,
  "fr": "discuter / une discussion",
  "zh": "聊、討論（法文比英文 discuss 輕鬆，可以只是閒聊）",
  "note": ""
 },
 {
  "id": "L9_arrêter_de_travailler",
  "lesson": 9,
  "fr": "arrêter de travailler",
  "zh": "停止工作（arrêter de + 原形）",
  "note": ""
 },
 {
  "id": "L9_rentrer__à_la_maison_",
  "lesson": 9,
  "fr": "rentrer (à la maison)",
  "zh": "回家",
  "note": ""
 },
 {
  "id": "L9_surfer_sur_internet",
  "lesson": 9,
  "fr": "surfer sur internet",
  "zh": "上網瀏覽",
  "note": ""
 },
 {
  "id": "L9_le_bricolage___bricoler",
  "lesson": 9,
  "fr": "le bricolage / bricoler",
  "zh": "DIY手工修繕 / 做手工修繕",
  "note": ""
 },
 {
  "id": "L9_faire_la_cuisine",
  "lesson": 9,
  "fr": "faire la cuisine",
  "zh": "做飯",
  "note": ""
 },
 {
  "id": "L9_faire_la_vaisselle",
  "lesson": 9,
  "fr": "faire la vaisselle",
  "zh": "洗碗（vaisselle = 所有餐具的總稱）",
  "note": ""
 },
 {
  "id": "L9_faire_la_table",
  "lesson": 9,
  "fr": "faire la table",
  "zh": "擺餐桌（把 vaisselle 放上桌準備用餐）",
  "note": ""
 },
 {
  "id": "L9_faire_du_jogging",
  "lesson": 9,
  "fr": "faire du jogging",
  "zh": "慢跑",
  "note": ""
 },
 {
  "id": "L9_un_film_policier",
  "lesson": 9,
  "fr": "un film policier",
  "zh": "警匪片",
  "note": ""
 },
 {
  "id": "L9_On_ne_sait_pas_comment_i",
  "lesson": 9,
  "fr": "On ne sait pas comment il s'appelle.",
  "zh": "沒人知道他叫什麼名字。（on = 沒有人特定指稱、泛指大眾）",
  "note": ""
 },
 {
  "id": "L9_Les_Français_n'aiment_pa",
  "lesson": 9,
  "fr": "Les Français n'aiment pas ça. / On n'aime pas ça.",
  "zh": "法國人不喜歡這個。（on 可指某個群體，包含說話者自己）",
  "note": ""
 },
 {
  "id": "L9_On_va_au_cinéma_ce_soir_",
  "lesson": 9,
  "fr": "On va au cinéma ce soir ?",
  "zh": "我們今晚要去看電影嗎？（口語中 on 常直接取代 nous，更自然親切）",
  "note": ""
 },
 {
  "id": "L9_Je_peux_le_faire_",
  "lesson": 9,
  "fr": "Je peux le faire.",
  "zh": "我可以做這件事。（le = 那件事，代替前面提過的東西）",
  "note": ""
 },
 {
  "id": "L9_Je_ne_peux_pas_",
  "lesson": 9,
  "fr": "Je ne peux pas.",
  "zh": "我不能。（沒辦法、沒空）",
  "note": ""
 },
 {
  "id": "L9_Je_ne_veux_pas____Je_n'a",
  "lesson": 9,
  "fr": "Je ne veux pas. / Je n'ai pas envie.",
  "zh": "我不想。（envie = 想做的慾望，n'avoir pas envie = 不想做）",
  "note": ""
 },
 {
  "id": "L9__a_te_dit__",
  "lesson": 9,
  "fr": "Ça te dit ?",
  "zh": "你有興趣嗎？（ça = 這件事，te = 對你來說；更口語的問法）",
  "note": ""
 },
 {
  "id": "L9__a_lui_dit__",
  "lesson": 9,
  "fr": "Ça lui dit ?",
  "zh": "他/她有興趣嗎？（lui = 他/她，間接受詞代名詞）",
  "note": ""
 },
 {
  "id": "L9_le_jeudi",
  "lesson": 9,
  "fr": "le jeudi",
  "zh": "每個星期四（單數定冠詞 + 星期 = 固定每週這天，不是只說某一個星期四）",
  "note": ""
 },
 {
  "id": "L9_tous_les_jeudis",
  "lesson": 9,
  "fr": "tous les jeudis",
  "zh": "每個星期四（複數，意思和 le jeudi 完全相同）",
  "note": ""
 },
 {
  "id": "L9_jeudi",
  "lesson": 9,
  "fr": "jeudi",
  "zh": "星期四（沒有冠詞 = 只指某一個特定的星期四）",
  "note": ""
 },
 {
  "id": "L10_Qu'est_ce_que_tu_viens_d",
  "lesson": 10,
  "fr": "Qu'est-ce que tu viens de dire ?",
  "zh": "你剛說什麼？",
  "note": ""
 },
 {
  "id": "L10_Elle_vient_de_commencer_",
  "lesson": 10,
  "fr": "Elle vient de commencer, donc elle est encore là.",
  "zh": "她剛開始，所以她還在。",
  "note": ""
 },
 {
  "id": "L10_faire_du_bricolage",
  "lesson": 10,
  "fr": "faire du bricolage",
  "zh": "做 DIY、修繕",
  "note": "bricoler"
 },
 {
  "id": "L10_faire_les_courses",
  "lesson": 10,
  "fr": "faire les courses",
  "zh": "買菜、購物（食品）",
  "note": "—（⚠️ 複數！）"
 },
 {
  "id": "L10_faire_la_cuisine___faire",
  "lesson": 10,
  "fr": "faire la cuisine / faire à manger",
  "zh": "煮飯",
  "note": "cuisiner"
 },
 {
  "id": "L10_faire_du_jardinage",
  "lesson": 10,
  "fr": "faire du jardinage",
  "zh": "園藝",
  "note": "jardiner"
 },
 {
  "id": "L10_faire_une_lessive",
  "lesson": 10,
  "fr": "faire une lessive",
  "zh": "洗衣服",
  "note": "—"
 },
 {
  "id": "L10_faire_la_vaisselle",
  "lesson": 10,
  "fr": "faire la vaisselle",
  "zh": "洗碗",
  "note": "—"
 },
 {
  "id": "L10_faire_le_ménage",
  "lesson": 10,
  "fr": "faire le ménage",
  "zh": "打掃家裡",
  "note": "—"
 },
 {
  "id": "L10_faire_du_dessin___dessin",
  "lesson": 10,
  "fr": "faire du dessin / dessiner",
  "zh": "畫畫",
  "note": "aller à un cours de dessin = 去上畫畫課"
 },
 {
  "id": "L10_se_promener___se_balader",
  "lesson": 10,
  "fr": "se promener / se balader",
  "zh": "散步",
  "note": "promener qqn = 帶某人/寵物去走走"
 },
 {
  "id": "L10_faire_des_sorties___sort",
  "lesson": 10,
  "fr": "faire des sorties / sortir",
  "zh": "出去玩、與朋友外出",
  "note": "Elle fait beaucoup de sorties avec ses amis"
 },
 {
  "id": "L10_écouter_de_la_musique___",
  "lesson": 10,
  "fr": "écouter de la musique / la radio",
  "zh": "聽音樂/廣播",
  "note": ""
 },
 {
  "id": "L10_faire_du_jogging___du_sp",
  "lesson": 10,
  "fr": "faire du jogging / du sport",
  "zh": "跑步、運動",
  "note": ""
 },
 {
  "id": "L10_jouer_à_un_jeu_vidéo",
  "lesson": 10,
  "fr": "jouer à un jeu vidéo",
  "zh": "打電動",
  "note": "jouer = 玩，jeu = 遊戲（同字根）"
 },
 {
  "id": "L10_jouer_à_des_jeux_de_soci",
  "lesson": 10,
  "fr": "jouer à des jeux de société",
  "zh": "玩桌遊",
  "note": "Monopoly、棋類…"
 },
 {
  "id": "L10_lire",
  "lesson": 10,
  "fr": "lire",
  "zh": "看書",
  "note": ""
 },
 {
  "id": "L10_regarder_la_télé___un_fi",
  "lesson": 10,
  "fr": "regarder la télé / un film",
  "zh": "看電視/電影",
  "note": "télévision → la télé（口語縮寫）"
 },
 {
  "id": "L10_surfer_sur_internet",
  "lesson": 10,
  "fr": "surfer sur internet",
  "zh": "上網",
  "note": ""
 },
 {
  "id": "L10_voir_des_amis___sa_famil",
  "lesson": 10,
  "fr": "voir des amis / sa famille",
  "zh": "見朋友/家人",
  "note": ""
 },
 {
  "id": "L11_Vous_avez_trouvé_des_meu",
  "lesson": 11,
  "fr": "Vous avez trouvé des meubles ?",
  "zh": "你們找到家具了嗎？",
  "note": ""
 },
 {
  "id": "L11_On_n'a_pas_trouvé_de_lit",
  "lesson": 11,
  "fr": "On n'a pas trouvé de lit, mais on a trouvé deux fauteuils.",
  "zh": "我們沒找到床，但找到兩張扶手椅。",
  "note": ""
 },
 {
  "id": "L11_Ils_ont_déménagé_il_y_a_",
  "lesson": 11,
  "fr": "Ils ont déménagé il y a dix jours.",
  "zh": "他們十天前搬家了。",
  "note": ""
 },
 {
  "id": "L11_Tu_connais_Marc_et_Lydia",
  "lesson": 11,
  "fr": "Tu connais Marc et Lydia ? — Je les connais un peu.",
  "zh": "你認識 Marc 和 Lydia 嗎？— 我有點認識他們。",
  "note": ""
 },
 {
  "id": "L11_J'adore_ce_quartier__je_",
  "lesson": 11,
  "fr": "J'adore ce quartier, je le trouve très agréable.",
  "zh": "我很愛這個街區，我覺得它很宜人。",
  "note": ""
 },
 {
  "id": "L11_Tu_as_vu_Sophie_____Non_",
  "lesson": 11,
  "fr": "Tu as vu Sophie ? — Non, je ne l'ai pas vue.",
  "zh": "你有看到 Sophie 嗎？— 沒，我沒看到她。",
  "note": ""
 },
 {
  "id": "L11_déménager",
  "lesson": 11,
  "fr": "déménager",
  "zh": "搬出（move out）",
  "note": "On a déménagé il y a 10 jours."
 },
 {
  "id": "L11_emménager",
  "lesson": 11,
  "fr": "emménager",
  "zh": "搬入（move in）",
  "note": "On emménage dans le nouvel appartement."
 },
 {
  "id": "L11_la_chambre",
  "lesson": 11,
  "fr": "la chambre",
  "zh": "臥室",
  "note": "⚠️ chambre = 臥室；pièce = 泛指任何房間"
 },
 {
  "id": "L11_la_salle_de_bain",
  "lesson": 11,
  "fr": "la salle de bain",
  "zh": "浴室",
  "note": "bain = 浴缸；se baigner = 泡澡／游泳"
 },
 {
  "id": "L11_la_cuisine",
  "lesson": 11,
  "fr": "la cuisine",
  "zh": "廚房",
  "note": ""
 },
 {
  "id": "L11_le_salon",
  "lesson": 11,
  "fr": "le salon",
  "zh": "客廳",
  "note": ""
 },
 {
  "id": "L11_la_salle_à_manger",
  "lesson": 11,
  "fr": "la salle à manger",
  "zh": "餐廳",
  "note": ""
 },
 {
  "id": "L11_le_séjour",
  "lesson": 11,
  "fr": "le séjour",
  "zh": "起居室",
  "note": "salon + salle à manger 合一 = le séjour"
 },
 {
  "id": "L11_le_grenier",
  "lesson": 11,
  "fr": "le grenier",
  "zh": "閣樓",
  "note": "法國人堆雜物的地方 → vide-grenier"
 },
 {
  "id": "L11_la_terrasse",
  "lesson": 11,
  "fr": "la terrasse",
  "zh": "露台",
  "note": "法國人愛在 terrasse 喝咖啡、吃飯"
 },
 {
  "id": "L11_le_jardin",
  "lesson": 11,
  "fr": "le jardin",
  "zh": "花園",
  "note": ""
 },
 {
  "id": "L11_le_frigo",
  "lesson": 11,
  "fr": "le frigo",
  "zh": "冰箱",
  "note": "réfrigérateur 的俗稱（品牌名轉通用詞，同 renard 取代 goupil）"
 },
 {
  "id": "L11_le_four_à_micro_ondes",
  "lesson": 11,
  "fr": "le four à micro-ondes",
  "zh": "微波爐",
  "note": "也說 le micro-ondes；four 單獨用 = 烤箱"
 },
 {
  "id": "L11_le_lave_linge",
  "lesson": 11,
  "fr": "le lave-linge",
  "zh": "洗衣機",
  "note": "linge = 待洗的衣物（dirty laundry）"
 },
 {
  "id": "L11_le_lave_vaisselle",
  "lesson": 11,
  "fr": "le lave-vaisselle",
  "zh": "洗碗機",
  "note": "法國家庭幾乎都有"
 },
 {
  "id": "L11_la_cuisinière",
  "lesson": 11,
  "fr": "la cuisinière",
  "zh": "瓦斯爐／電磁爐",
  "note": ""
 },
 {
  "id": "L11_j'ai",
  "lesson": 11,
  "fr": "j'ai",
  "zh": "-ER → 去掉 -er 加 -é",
  "note": "j'ai trouvé"
 },
 {
  "id": "L11_à_gauche__de_",
  "lesson": 11,
  "fr": "à gauche (de)",
  "zh": "在…左邊",
  "note": "à gauche du canapé"
 },
 {
  "id": "L11_à_droite__de_",
  "lesson": 11,
  "fr": "à droite (de)",
  "zh": "在…右邊",
  "note": "à droite de la fenêtre"
 },
 {
  "id": "L11_sur",
  "lesson": 11,
  "fr": "sur",
  "zh": "在…上面",
  "note": "sur la table"
 },
 {
  "id": "L11_sous",
  "lesson": 11,
  "fr": "sous",
  "zh": "在…下面",
  "note": "sous la chaise"
 },
 {
  "id": "L11_devant",
  "lesson": 11,
  "fr": "devant",
  "zh": "在…前面",
  "note": "devant le canapé"
 },
 {
  "id": "L11_derrière",
  "lesson": 11,
  "fr": "derrière",
  "zh": "在…後面",
  "note": "Je place la table derrière le canapé."
 },
 {
  "id": "L11_à_côté__de_",
  "lesson": 11,
  "fr": "à côté (de)",
  "zh": "在…旁邊",
  "note": "à côté des fenêtres"
 },
 {
  "id": "L11_en_face__de_",
  "lesson": 11,
  "fr": "en face (de)",
  "zh": "在…對面",
  "note": "en face du canapé"
 },
 {
  "id": "L11_entre",
  "lesson": 11,
  "fr": "entre",
  "zh": "在…之間",
  "note": "entre les deux chaises"
 },
 {
  "id": "L11_l'appartement__m__",
  "lesson": 11,
  "fr": "l'appartement (m.)",
  "zh": "公寓",
  "note": ""
 },
 {
  "id": "L11_l'ascenseur__m__",
  "lesson": 11,
  "fr": "l'ascenseur (m.)",
  "zh": "電梯",
  "note": "parties communes（公共區域）"
 },
 {
  "id": "L11_le_couloir",
  "lesson": 11,
  "fr": "le couloir",
  "zh": "走廊",
  "note": "parties communes"
 },
 {
  "id": "L11_l'escalier__m__",
  "lesson": 11,
  "fr": "l'escalier (m.)",
  "zh": "樓梯",
  "note": "parties communes"
 },
 {
  "id": "L11_le_hall",
  "lesson": 11,
  "fr": "le hall",
  "zh": "大廳入口",
  "note": "parties communes"
 },
 {
  "id": "L11_le_balcon",
  "lesson": 11,
  "fr": "le balcon",
  "zh": "陽台",
  "note": ""
 },
 {
  "id": "L11_le_local_à_poubelles",
  "lesson": 11,
  "fr": "le local à poubelles",
  "zh": "垃圾房",
  "note": ""
 },
 {
  "id": "L11_le_local_à_vélos",
  "lesson": 11,
  "fr": "le local à vélos",
  "zh": "腳踏車停放室",
  "note": ""
 },
 {
  "id": "L11_la_pelouse",
  "lesson": 11,
  "fr": "la pelouse",
  "zh": "草坪",
  "note": "Défense de marcher sur la pelouse."
 },
 {
  "id": "L11_la_résidence",
  "lesson": 11,
  "fr": "la résidence",
  "zh": "住宅社區",
  "note": ""
 },
 {
  "id": "L11_le_la_voisin_e_",
  "lesson": 11,
  "fr": "le/la voisin(e)",
  "zh": "鄰居",
  "note": "Respectez vos voisins !"
 },
 {
  "id": "L11_les_meubles__m_pl__",
  "lesson": 11,
  "fr": "les meubles (m.pl.)",
  "zh": "家具（總稱）",
  "note": "Vous avez trouvé des meubles ?"
 },
 {
  "id": "L11_un_lit",
  "lesson": 11,
  "fr": "un lit",
  "zh": "床",
  "note": "On n'a pas trouvé de lit."
 },
 {
  "id": "L11_un_canapé",
  "lesson": 11,
  "fr": "un canapé",
  "zh": "沙發",
  "note": "Je place la table derrière le canapé."
 },
 {
  "id": "L11_un_fauteuil",
  "lesson": 11,
  "fr": "un fauteuil",
  "zh": "扶手椅",
  "note": "On a trouvé deux fauteuils pas chers."
 },
 {
  "id": "L11_une_armoire",
  "lesson": 11,
  "fr": "une armoire",
  "zh": "衣櫃",
  "note": "On cherche aussi une armoire."
 },
 {
  "id": "L11_un_bureau",
  "lesson": 11,
  "fr": "un bureau",
  "zh": "書桌",
  "note": ""
 },
 {
  "id": "L11_une_table_basse",
  "lesson": 11,
  "fr": "une table basse",
  "zh": "茶几",
  "note": ""
 },
 {
  "id": "L11_des_objets_de_décoration",
  "lesson": 11,
  "fr": "des objets de décoration",
  "zh": "裝飾物品",
  "note": ""
 },
 {
  "id": "L12_le_bras",
  "lesson": 12,
  "fr": "le bras",
  "zh": "手臂",
  "note": ""
 },
 {
  "id": "L12_le_dos",
  "lesson": 12,
  "fr": "le dos",
  "zh": "背部",
  "note": "j'ai mal au dos = 背痛"
 },
 {
  "id": "L12_le_genou",
  "lesson": 12,
  "fr": "le genou",
  "zh": "膝蓋",
  "note": "複數：les genoux"
 },
 {
  "id": "L12_la_gorge",
  "lesson": 12,
  "fr": "la gorge",
  "zh": "喉嚨",
  "note": "j'ai mal à la gorge = 喉嚨痛"
 },
 {
  "id": "L12_la_jambe",
  "lesson": 12,
  "fr": "la jambe",
  "zh": "腿",
  "note": ""
 },
 {
  "id": "L12_la_main",
  "lesson": 12,
  "fr": "la main",
  "zh": "手",
  "note": ""
 },
 {
  "id": "L12_le_pied",
  "lesson": 12,
  "fr": "le pied",
  "zh": "腳",
  "note": ""
 },
 {
  "id": "L12_la_tête",
  "lesson": 12,
  "fr": "la tête",
  "zh": "頭",
  "note": ""
 },
 {
  "id": "L12_le_ventre",
  "lesson": 12,
  "fr": "le ventre",
  "zh": "肚子",
  "note": ""
 },
 {
  "id": "L12_la_bouche",
  "lesson": 12,
  "fr": "la bouche",
  "zh": "嘴巴",
  "note": ""
 },
 {
  "id": "L12_la_dent___les_dents",
  "lesson": 12,
  "fr": "la dent / les dents",
  "zh": "牙齒",
  "note": "le dentiste = 牙醫"
 },
 {
  "id": "L12_le_nez",
  "lesson": 12,
  "fr": "le nez",
  "zh": "鼻子",
  "note": ""
 },
 {
  "id": "L12_l'_il__m_____les_yeux",
  "lesson": 12,
  "fr": "l'œil (m.) / les yeux",
  "zh": "眼睛",
  "note": "⚠️ 不規則複數：œil → yeux"
 },
 {
  "id": "L12_l'oreille__f__",
  "lesson": 12,
  "fr": "l'oreille (f.)",
  "zh": "耳朵",
  "note": ""
 },
 {
  "id": "L12_la_fièvre",
  "lesson": 12,
  "fr": "la fièvre",
  "zh": "發燒",
  "note": "J'ai 39°C."
 },
 {
  "id": "L12_la_grippe",
  "lesson": 12,
  "fr": "la grippe",
  "zh": "流感",
  "note": "比 rhume 嚴重，會發燒"
 },
 {
  "id": "L12_un_rhume",
  "lesson": 12,
  "fr": "un rhume",
  "zh": "感冒（輕微）",
  "note": "流鼻水、輕微不適"
 },
 {
  "id": "L12_tousser___la_toux",
  "lesson": 12,
  "fr": "tousser / la toux",
  "zh": "咳嗽 / 咳嗽（名詞）",
  "note": ""
 },
 {
  "id": "L12_éternuer",
  "lesson": 12,
  "fr": "éternuer",
  "zh": "打噴嚏",
  "note": ""
 },
 {
  "id": "L12_malade",
  "lesson": 12,
  "fr": "malade",
  "zh": "生病的",
  "note": "Je suis malade."
 },
 {
  "id": "L12_l'hôpital__m__",
  "lesson": 12,
  "fr": "l'hôpital (m.)",
  "zh": "醫院",
  "note": "Je suis allé à l'hôpital."
 },
 {
  "id": "L12_la_pharmacie",
  "lesson": 12,
  "fr": "la pharmacie",
  "zh": "藥局",
  "note": ""
 },
 {
  "id": "L12_le_paracétamol",
  "lesson": 12,
  "fr": "le paracétamol",
  "zh": "普拿疼",
  "note": ""
 },
 {
  "id": "L12_le_sirop",
  "lesson": 12,
  "fr": "le sirop",
  "zh": "糖漿（止咳藥）",
  "note": ""
 },
 {
  "id": "L12_la_radio",
  "lesson": 12,
  "fr": "la radio",
  "zh": "X 光",
  "note": ""
 },
 {
  "id": "L12_la_vitamine_C",
  "lesson": 12,
  "fr": "la vitamine C",
  "zh": "維他命 C",
  "note": ""
 },
 {
  "id": "L12_la_visite_à_domicile",
  "lesson": 12,
  "fr": "la visite à domicile",
  "zh": "醫生到府看診",
  "note": "↔ téléconsultation（線上看診）"
 },
 {
  "id": "L12_le_médecin___le_docteur",
  "lesson": 12,
  "fr": "le médecin / le docteur",
  "zh": "醫生",
  "note": "chez mon médecin = 去看醫生"
 },
 {
  "id": "L12_le_dentiste",
  "lesson": 12,
  "fr": "le dentiste",
  "zh": "牙醫",
  "note": "médecin spécialiste des dents"
 },
 {
  "id": "L12_l'infirmier___l'infirmiè",
  "lesson": 12,
  "fr": "l'infirmier / l'infirmière",
  "zh": "護士（男/女）",
  "note": ""
 },
 {
  "id": "L12_le_pharmacien___la_pharm",
  "lesson": 12,
  "fr": "le pharmacien / la pharmacienne",
  "zh": "藥師（男/女）",
  "note": ""
 },
 {
  "id": "L13_la_salle_de_sport",
  "lesson": 13,
  "fr": "la salle de sport",
  "zh": "健身房",
  "note": "(f) ≠ gymnase（體操場/學校體育館）"
 },
 {
  "id": "L13_le_gymnase",
  "lesson": 13,
  "fr": "le gymnase",
  "zh": "體育館（體操）",
  "note": "(m) 做 gymnastique 的地方"
 },
 {
  "id": "L13_l'appareil__de_sport_",
  "lesson": 13,
  "fr": "l'appareil (de sport)",
  "zh": "健身器材",
  "note": "(m) appareil = 機器裝置（cf. appareil photo = 相機）"
 },
 {
  "id": "L13_le_vestiaire",
  "lesson": 13,
  "fr": "le vestiaire",
  "zh": "更衣室",
  "note": "(m) "
 },
 {
  "id": "L13_la_douche",
  "lesson": 13,
  "fr": "la douche",
  "zh": "淋浴",
  "note": "(f) prendre une douche = 洗澡"
 },
 {
  "id": "L13_le_sauna",
  "lesson": 13,
  "fr": "le sauna",
  "zh": "三溫暖",
  "note": "(m) "
 },
 {
  "id": "L13_la_serviette_de_bain",
  "lesson": 13,
  "fr": "la serviette de bain",
  "zh": "浴巾",
  "note": "(f) 放在器材上用"
 },
 {
  "id": "L13_le_maillot_de_bain",
  "lesson": 13,
  "fr": "le maillot de bain",
  "zh": "泳衣",
  "note": "(m) 進三溫暖必穿"
 },
 {
  "id": "L13_le_coach___l'entraîneur",
  "lesson": 13,
  "fr": "le coach / l'entraîneur",
  "zh": "教練",
  "note": "(m) entraîner = 訓練；entraîneur = 訓練者"
 },
 {
  "id": "L13_le_professeur_particulie",
  "lesson": 13,
  "fr": "le professeur particulier",
  "zh": "私人教練／家教",
  "note": "(m) particulier = 一對一的人"
 },
 {
  "id": "L13_le_certificat_médical",
  "lesson": 13,
  "fr": "le certificat médical",
  "zh": "醫療證明",
  "note": "(m) 入會前有時需要"
 },
 {
  "id": "L13_allumer",
  "lesson": 13,
  "fr": "allumer",
  "zh": "開（電器）",
  "note": "allumer ≠ éteindre（關）"
 },
 {
  "id": "L13_éteindre",
  "lesson": 13,
  "fr": "éteindre",
  "zh": "關（電器）",
  "note": "éteindre son téléphone = 關手機"
 },
 {
  "id": "L13_nettoyer",
  "lesson": 13,
  "fr": "nettoyer",
  "zh": "清潔、擦乾淨",
  "note": "après l'utilisation（使用後清潔器材）"
 },
 {
  "id": "L13_Pouvoir___inf_",
  "lesson": 13,
  "fr": "Pouvoir + inf.",
  "zh": "較婉轉，是建議",
  "note": "較婉轉，是建議"
 },
 {
  "id": "L13_Il_faut___inf_",
  "lesson": 13,
  "fr": "Il faut + inf.",
  "zh": "一般通則，針對所有人",
  "note": "一般通則，針對所有人"
 },
 {
  "id": "L13_la_corde_à_sauter",
  "lesson": 13,
  "fr": "la corde à sauter",
  "zh": "跳繩",
  "note": "100–150 kcal / 20 min"
 },
 {
  "id": "L13_la_marche_rapide",
  "lesson": 13,
  "fr": "la marche rapide",
  "zh": "快走",
  "note": "150–300 kcal / 30 min"
 },
 {
  "id": "L13_le_yoga",
  "lesson": 13,
  "fr": "le yoga",
  "zh": "瑜伽",
  "note": "150–300 kcal / 1h"
 },
 {
  "id": "L13_faire_de_la_trottinette",
  "lesson": 13,
  "fr": "faire de la trottinette",
  "zh": "騎滑板車",
  "note": "150–300 kcal"
 },
 {
  "id": "L13_jardiner",
  "lesson": 13,
  "fr": "jardiner",
  "zh": "園藝",
  "note": "300–450 kcal / 1h30"
 },
 {
  "id": "L13_la_natation",
  "lesson": 13,
  "fr": "la natation",
  "zh": "游泳",
  "note": "300–450 kcal / 30 min"
 },
 {
  "id": "L13_la_course_à_pied",
  "lesson": 13,
  "fr": "la course à pied",
  "zh": "跑步",
  "note": "+450 kcal / 30 min"
 },
 {
  "id": "L13_le_judo",
  "lesson": 13,
  "fr": "le judo",
  "zh": "柔道",
  "note": "+450 kcal"
 },
 {
  "id": "L13_le_rugby",
  "lesson": 13,
  "fr": "le rugby",
  "zh": "橄欖球",
  "note": "+450 kcal / match"
 },
 {
  "id": "L13_le_tennis",
  "lesson": 13,
  "fr": "le tennis",
  "zh": "網球",
  "note": "+450 kcal / 1h30"
 },
 {
  "id": "L13_la_musculation",
  "lesson": 13,
  "fr": "la musculation",
  "zh": "重訓",
  "note": "+450 kcal / 1h30"
 },
 {
  "id": "L13_la_gymnastique",
  "lesson": 13,
  "fr": "la gymnastique",
  "zh": "體操",
  "note": "300–450 kcal / 1h30"
 },
 {
  "id": "L13_le_volley__le_volley_bal",
  "lesson": 13,
  "fr": "le volley (le volley-ball)",
  "zh": "排球",
  "note": "+450 kcal"
 },
 {
  "id": "L13_l'alimentation_saine",
  "lesson": 13,
  "fr": "l'alimentation saine",
  "zh": "健康飲食",
  "note": "(f) avoir une alimentation saine"
 },
 {
  "id": "L13_équilibré_e_",
  "lesson": 13,
  "fr": "équilibré(e)",
  "zh": "均衡的",
  "note": "(adj) une alimentation équilibrée（= saine）"
 },
 {
  "id": "L13_gras___grasse",
  "lesson": 13,
  "fr": "gras / grasse",
  "zh": "油脂多的",
  "note": "(adj) Le saumon est un aliment gras."
 },
 {
  "id": "L13_salé_e_",
  "lesson": 13,
  "fr": "salé(e)",
  "zh": "鹹的",
  "note": "(adj) les aliments salés（鹹食）"
 },
 {
  "id": "L13_sucré_e_",
  "lesson": 13,
  "fr": "sucré(e)",
  "zh": "甜的",
  "note": "(adj) les aliments sucrés（甜食）"
 },
 {
  "id": "L13_l'huile",
  "lesson": 13,
  "fr": "l'huile",
  "zh": "食用油",
  "note": "(f) huile d'olive（橄欖油）"
 },
 {
  "id": "L13_la_calorie___kcal",
  "lesson": 13,
  "fr": "la calorie / kcal",
  "zh": "卡路里",
  "note": "(f) beaucoup de calories dans les sucrés"
 },
 {
  "id": "L13_le_produit",
  "lesson": 13,
  "fr": "le produit",
  "zh": "食品/產品",
  "note": "(m) produits gras, salés, sucrés"
 },
 {
  "id": "L13_le_saumon",
  "lesson": 13,
  "fr": "le saumon",
  "zh": "鮭魚",
  "note": "(m) aliment gras mais bon pour la santé"
 },
 {
  "id": "L13_le_chocolat_noir",
  "lesson": 13,
  "fr": "le chocolat noir",
  "zh": "黑巧克力",
  "note": "(m) bon pour la santé mais beaucoup de calories"
 },
 {
  "id": "L13_les_vacances",
  "lesson": 13,
  "fr": "les vacances",
  "zh": "假期",
  "note": "(f pl) 永遠複數；Bonnes vacances !"
 },
 {
  "id": "L13_l'hébergement",
  "lesson": 13,
  "fr": "l'hébergement",
  "zh": "住宿（泛指）",
  "note": "(m) un endroit où dormir"
 },
 {
  "id": "L13_le_logement",
  "lesson": 13,
  "fr": "le logement",
  "zh": "住所/住處",
  "note": "(m) logement = place to live"
 },
 {
  "id": "L13_la_location",
  "lesson": 13,
  "fr": "la location",
  "zh": "租屋/租借",
  "note": "(f) louer = 租；location = 租的東西"
 },
 {
  "id": "L13_la_chambre_d'hôte",
  "lesson": 13,
  "fr": "la chambre d'hôte",
  "zh": "民宿（主人同住）",
  "note": "(f) hôte = 主人；住在別人家裡的房間"
 },
 {
  "id": "L13_l'échange_de_maison",
  "lesson": 13,
  "fr": "l'échange de maison",
  "zh": "換屋度假",
  "note": "(m) 互換住所，gratuit（免費）"
 },
 {
  "id": "L13_le_camping",
  "lesson": 13,
  "fr": "le camping",
  "zh": "露營",
  "note": "(m) dormir sous une tente"
 },
 {
  "id": "L13_la_tente",
  "lesson": 13,
  "fr": "la tente",
  "zh": "帳篷",
  "note": "(f) "
 },
 {
  "id": "L13_le_van",
  "lesson": 13,
  "fr": "le van",
  "zh": "廂型車（車旅）",
  "note": "(m) voyage en van = 車旅"
 },
 {
  "id": "L13_le_parasol",
  "lesson": 13,
  "fr": "le parasol",
  "zh": "陽傘（遮陽）",
  "note": "(m) ≠ parapluie（雨傘）"
 },
 {
  "id": "L13_parapluie",
  "lesson": 13,
  "fr": "parapluie",
  "zh": "雨傘",
  "note": "(m) para- = 防；pluie = 雨"
 },
 {
  "id": "L13_la_météo",
  "lesson": 13,
  "fr": "la météo",
  "zh": "天氣（預報）",
  "note": "(f) La météo peut être un problème."
 },
 {
  "id": "L13_peut_être",
  "lesson": 13,
  "fr": "peut-être",
  "zh": "也許、可能",
  "note": "(adv) ⚠️ peut-être 是一個詞，≠ peut être（能夠是）"
 },
 {
  "id": "L13_gratuit_e_",
  "lesson": 13,
  "fr": "gratuit(e)",
  "zh": "免費的",
  "note": "(adj) Les logements sont gratuits. （換屋）"
 },
 {
  "id": "L13_écologique",
  "lesson": 13,
  "fr": "écologique",
  "zh": "環保的",
  "note": "(adj) plus écologique que l'avion"
 },
 {
  "id": "L13_indépendant_e_",
  "lesson": 13,
  "fr": "indépendant(e)",
  "zh": "自由/獨立的",
  "note": "(adj) être indépendant avec un van"
 },
 {
  "id": "L14_quelqu'un",
  "lesson": 14,
  "fr": "quelqu'un",
  "zh": "某人",
  "note": ""
 },
 {
  "id": "L14_quelque_chose",
  "lesson": 14,
  "fr": "quelque chose",
  "zh": "某事、某東西",
  "note": ""
 },
 {
  "id": "L14_Est_ce_que_le_petit_déje",
  "lesson": 14,
  "fr": "Est-ce que le petit déjeuner est compris ?",
  "zh": "早餐有含嗎？",
  "note": ""
 },
 {
  "id": "L14_Est_ce_que_les_animaux_s",
  "lesson": 14,
  "fr": "Est-ce que les animaux sont acceptés ?",
  "zh": "可以帶寵物嗎？",
  "note": ""
 },
 {
  "id": "L14_Est_ce_qu'il_y_a_un_park",
  "lesson": 14,
  "fr": "Est-ce qu'il y a un parking pour les voitures ?",
  "zh": "有停車場嗎？",
  "note": ""
 },
 {
  "id": "L14_J'arrive_le____et_je_par",
  "lesson": 14,
  "fr": "J'arrive le 25 et je pars le 28.",
  "zh": "我 25 號到、28 號走。",
  "note": ""
 },
 {
  "id": "L14_bon___meilleur__que_",
  "lesson": 14,
  "fr": "bon → meilleur (que)",
  "zh": "好 → 更好",
  "note": "❌ plus bon ✅ La cuisine est meilleure au « Bistrot de la mer » que « Chez Albert »."
 },
 {
  "id": "L14_mauvais___pire__que_",
  "lesson": 14,
  "fr": "mauvais → pire (que)",
  "zh": "壞 → 更壞",
  "note": "❌ plus mauvais ✅ pire"
 },
 {
  "id": "L14_J'aime_le_café__mais_le_",
  "lesson": 14,
  "fr": "J'aime le café, mais le thé est meilleur.",
  "zh": "我喜歡咖啡，但茶更好。",
  "note": ""
 },
 {
  "id": "L14_de_la___de",
  "lesson": 14,
  "fr": "Je viens de France.",
  "zh": "我來自法國。（陰性國家：de la 要縮成 de，不說 de la France）",
  "note": "同樣規則：la Chine → je viens de Chine"
 },
 {
  "id": "L14_de_du___d'_devant_a__e__",
  "lesson": 14,
  "fr": "de/du → d' devant a, e, i, o, u",
  "zh": "母音前縮寫",
  "note": "d'Irlande、d'Irak、d'Amsterdam"
 },
 {
  "id": "L14_Je_viens_de_Taïwan_",
  "lesson": 14,
  "fr": "Je viens de Taïwan.",
  "zh": "我來自台灣。（國名不加冠詞，跟城市一樣處理）",
  "note": "我們不說 le Taïwan，就像不說 le Bordeaux"
 },
 {
  "id": "L14_Il_est_sorti____Elle_est",
  "lesson": 14,
  "fr": "Il est sorti. / Elle est sortie.",
  "zh": "他出去了／她出去了",
  "note": "陰性 +e"
 },
 {
  "id": "L14_Ils_sont_sortis____Elles",
  "lesson": 14,
  "fr": "Ils sont sortis. / Elles sont sorties.",
  "zh": "他們／她們出去了",
  "note": "複數 +s；全女性 +es"
 },
 {
  "id": "L14_nous_sommes_allé_e_s",
  "lesson": 14,
  "fr": "nous sommes allé(e)s",
  "zh": "我們去了",
  "note": "nous 是誰決定加不加 e：一男九女也算「有男」→ 不加 e；全女才加"
 },
 {
  "id": "L14_C'est_un_pays_génial__",
  "lesson": 14,
  "fr": "C'est un pays génial !",
  "zh": "這國家超讚！",
  "note": ""
 },
 {
  "id": "L14_C'est_magnifique__",
  "lesson": 14,
  "fr": "C'est magnifique !",
  "zh": "太美了！",
  "note": "L'Islande est magnifique."
 },
 {
  "id": "L14_Les_gens_sont_gentils_",
  "lesson": 14,
  "fr": "Les gens sont gentils.",
  "zh": "人很友善",
  "note": "les gens = 泛指人們"
 },
 {
  "id": "L14_C'est_sympa_et_animé_",
  "lesson": 14,
  "fr": "C'est sympa et animé.",
  "zh": "很棒又熱鬧",
  "note": "animé = 熱鬧（≠ 英文 anime 動畫！）Taipei est très animé."
 },
 {
  "id": "L14_Alors__le_wwoofing__qu'e",
  "lesson": 14,
  "fr": "Alors, le wwoofing, qu'est-ce que c'est ?",
  "zh": "那麼，wwoofing 是什麼？",
  "note": "Alors + qu'est-ce que c'est = 開啟話題萬用組"
 },
 {
  "id": "L14__a_va__",
  "lesson": 14,
  "fr": "Ça va ?",
  "zh": "（課堂上）這樣懂嗎？",
  "note": "不只是問好——老師確認理解的口頭禪"
 },
 {
  "id": "L14_On_peut_passer_ça_",
  "lesson": 14,
  "fr": "On peut passer ça.",
  "zh": "這個我們可以跳過",
  "note": ""
 },
 {
  "id": "L14_Je_vais_te_montrer_",
  "lesson": 14,
  "fr": "Je vais te montrer.",
  "zh": "我示範給你看",
  "note": ""
 },
 {
  "id": "L14_C'est_pareil_",
  "lesson": 14,
  "fr": "C'est pareil.",
  "zh": "一樣的意思",
  "note": "allé 和 parti 差在哪？C'est pareil."
 },
 {
  "id": "L14_Je_ne_connais_pas_non_pl",
  "lesson": 14,
  "fr": "Je ne connais pas non plus.",
  "zh": "我也不認識",
  "note": "non plus = 否定句的「也」（肯定句用 aussi）"
 },
 {
  "id": "L14_Je_ne_connais_que_Monet_",
  "lesson": 14,
  "fr": "Je ne connais que Monet.",
  "zh": "我只認識莫內",
  "note": "⭐ ne... que = 只——超好用句型"
 },
 {
  "id": "L14_Non__je_ne_crois_pas_",
  "lesson": 14,
  "fr": "Non, je ne crois pas.",
  "zh": "不，我不這麼認為",
  "note": ""
 },
 {
  "id": "L14_C'est_à_côté_de_l'Espagn",
  "lesson": 14,
  "fr": "C'est à côté de l'Espagne.",
  "zh": "在西班牙旁邊",
  "note": ""
 },
 {
  "id": "L14_C'est_près_de_où_je_vis_",
  "lesson": 14,
  "fr": "C'est près de où je vis.",
  "zh": "離我住的地方很近",
  "note": ""
 },
 {
  "id": "L14_Je_t'envoie_ça_sur_AirDr",
  "lesson": 14,
  "fr": "Je t'envoie ça sur AirDrop.",
  "zh": "我用 AirDrop 傳給你",
  "note": "envoyer qqch à qqn 的現代日常版"
 },
 {
  "id": "L14_Tu_peux_dire___",
  "lesson": 14,
  "fr": "Tu peux dire...",
  "zh": "你可以說...",
  "note": ""
 },
 {
  "id": "L14___la_semaine_prochaine__",
  "lesson": 14,
  "fr": "À la semaine prochaine !",
  "zh": "下週見！",
  "note": ""
 },
 {
  "id": "L14_meilleur___plus_bon",
  "lesson": 14,
  "fr": "meilleur ≠ plus bon",
  "zh": "差點說出 plus bon",
  "note": "跟英文不說 more good 一樣；只有 bon→meilleur、mauvais→pire 兩個例外"
 },
 {
  "id": "L14_le_wwoofing",
  "lesson": 14,
  "fr": "le wwoofing",
  "zh": "農場志工換宿",
  "note": "(m) 工作 4 小時/天換免費食宿"
 },
 {
  "id": "L14_la_micro_aventure",
  "lesson": 14,
  "fr": "la micro-aventure",
  "zh": "微探險",
  "note": "(f) près de chez vous 的小冒險"
 },
 {
  "id": "L14_l'argent",
  "lesson": 14,
  "fr": "l'argent",
  "zh": "錢",
  "note": "(m) ⚠️ 也是「銀」——古時用銀當錢；en argent = 銀製的"
 },
 {
  "id": "L14_biologique",
  "lesson": 14,
  "fr": "biologique",
  "zh": "有機的",
  "note": "(adj) une ferme biologique 有機農場；≠ 英文 biological"
 },
 {
  "id": "L14_gratuit___gratuitement",
  "lesson": 14,
  "fr": "gratuit / gratuitement",
  "zh": "免費的／免費地",
  "note": "(adj) c'est gratuit（形容詞）；manger gratuitement（副詞）"
 },
 {
  "id": "L14_courageux___courageuse",
  "lesson": 14,
  "fr": "courageux / courageuse",
  "zh": "勇敢的",
  "note": "(adj) -eux → -euse"
 },
 {
  "id": "L14_l'aventure",
  "lesson": 14,
  "fr": "l'aventure",
  "zh": "冒險",
  "note": "(f) vous adorez l'aventure ?"
 },
 {
  "id": "L14_une_expérience",
  "lesson": 14,
  "fr": "une expérience",
  "zh": "體驗、經驗",
  "note": "(f) faites une expérience différente"
 },
 {
  "id": "L14_un_igloo",
  "lesson": 14,
  "fr": "un igloo",
  "zh": "冰屋",
  "note": "(m) nuit dans un igloo（微探險例子）"
 },
 {
  "id": "L14_extraordinaire",
  "lesson": 14,
  "fr": "extraordinaire",
  "zh": "非凡的",
  "note": "(adj) vivez quelques heures extraordinaires !"
 },
 {
  "id": "L14_offrir__à_qqn_",
  "lesson": 14,
  "fr": "offrir (à qqn)",
  "zh": "送（給某人）",
  "note": "on lui a offert une journée = 我們送了他一天（COI）"
 },
 {
  "id": "L14_une_journée",
  "lesson": 14,
  "fr": "une journée",
  "zh": "一整天",
  "note": "(f) une journée au circuit du Mans"
 },
 {
  "id": "L14_la_campagne",
  "lesson": 14,
  "fr": "la campagne",
  "zh": "鄉下",
  "note": "(f) à la campagne；⚠️ 不是 champagne（香檳）！"
 },
 {
  "id": "L14_l'île",
  "lesson": 14,
  "fr": "l'île",
  "zh": "島",
  "note": "(f) Taïwan est une île"
 },
 {
  "id": "L14_la_mer",
  "lesson": 14,
  "fr": "la mer",
  "zh": "海",
  "note": "(f) à la mer"
 },
 {
  "id": "L14_la_montagne",
  "lesson": 14,
  "fr": "la montagne",
  "zh": "山",
  "note": "(f) à la montagne"
 },
 {
  "id": "L14_le_village",
  "lesson": 14,
  "fr": "le village",
  "zh": "村莊",
  "note": "(m) visiter un village traditionnel"
 },
 {
  "id": "L14_l'hébergement",
  "lesson": 14,
  "fr": "l'hébergement",
  "zh": "住宿（總稱）",
  "note": "(m) 可以睡覺的地方的統稱"
 },
 {
  "id": "L14_le_camping",
  "lesson": 14,
  "fr": "le camping",
  "zh": "露營／露營區",
  "note": "(m) 野營帳篷或 camping de vacances（有 mobil-home 的營地）"
 },
 {
  "id": "L14_la_tente",
  "lesson": 14,
  "fr": "la tente",
  "zh": "帳篷",
  "note": "(f) on dort sous une tente（睡「在帳篷下」）"
 },
 {
  "id": "L14_la_chambre_d'hôtes",
  "lesson": 14,
  "fr": "la chambre d'hôtes",
  "zh": "民宿（含主人）",
  "note": "(f) une chambre avec des personnes = 跟屋主住"
 },
 {
  "id": "L14_l'échange_d'appartements",
  "lesson": 14,
  "fr": "l'échange d'appartements",
  "zh": "換屋",
  "note": "(m) échange de maisons 同理；上一課看過"
 },
 {
  "id": "L14_la_ferme",
  "lesson": 14,
  "fr": "la ferme",
  "zh": "農場",
  "note": "(f) une maison avec des animaux à la campagne"
 },
 {
  "id": "L14_la_location__de_vacances",
  "lesson": 14,
  "fr": "la location (de vacances)",
  "zh": "度假租屋",
  "note": "(f) ⚠️ location = 租，不是英文 location！租一週；長租一年也叫 location"
 },
 {
  "id": "L14_le_logement",
  "lesson": 14,
  "fr": "le logement",
  "zh": "住所",
  "note": "(m) housing 總稱；location 是租的行為"
 },
 {
  "id": "L14_l'auberge_de_jeunesse",
  "lesson": 14,
  "fr": "l'auberge de jeunesse",
  "zh": "青年旅館",
  "note": "(f) jeunesse = 年輕；多人一室（老師在里昂住過兩週）"
 },
 {
  "id": "L14_l'avion___l'aéroport",
  "lesson": 14,
  "fr": "l'avion → l'aéroport",
  "zh": "飛機 → 機場",
  "note": "(m) 🔊 a-é-ro-port 四個音節，不是英文 air-port"
 },
 {
  "id": "L14_le_van",
  "lesson": 14,
  "fr": "le van",
  "zh": "廂型車",
  "note": "(m) 跟英文一樣"
 },
 {
  "id": "L14_se_baigner",
  "lesson": 14,
  "fr": "se baigner",
  "zh": "玩水、泡水",
  "note": "反身動詞"
 },
 {
  "id": "L14_bronzer",
  "lesson": 14,
  "fr": "bronzer",
  "zh": "曬黑、日光浴",
  "note": "bronze 是古銅色 → bronzer = 變成這個顏色"
 },
 {
  "id": "L14_faire_de_la_randonnée",
  "lesson": 14,
  "fr": "faire de la randonnée",
  "zh": "健行",
  "note": "= hiking"
 },
 {
  "id": "L14_faire_du_surf",
  "lesson": 14,
  "fr": "faire du surf",
  "zh": "衝浪",
  "note": ""
 },
 {
  "id": "L14_goûter_la_cuisine_locale",
  "lesson": 14,
  "fr": "goûter la cuisine locale",
  "zh": "品嚐當地菜",
  "note": "goûter = 品嚐（動詞）"
 },
 {
  "id": "L14_le_goûter",
  "lesson": 14,
  "fr": "le goûter",
  "zh": "下午點心",
  "note": "(m) 🇫🇷 法國小孩四點的點心時間；因為晚餐吃很晚（19h30–20h）"
 },
 {
  "id": "L14_prendre_des_photos",
  "lesson": 14,
  "fr": "prendre des photos",
  "zh": "拍照",
  "note": ""
 },
 {
  "id": "L14_l'arrivée___le_départ",
  "lesson": 14,
  "fr": "l'arrivée / le départ",
  "zh": "抵達／離開",
  "note": "(f) date d'arrivée、date de départ"
 },
 {
  "id": "L14_la_chambre_simple___doub",
  "lesson": 14,
  "fr": "la chambre simple / double / familiale",
  "zh": "單人房／雙人房／家庭房",
  "note": "(f) "
 },
 {
  "id": "L14_le_lit_simple___double__",
  "lesson": 14,
  "fr": "le lit simple / double / bébé",
  "zh": "單人床／雙人床／嬰兒床",
  "note": "(m) "
 },
 {
  "id": "L14_le_petit_déjeuner_est_co",
  "lesson": 14,
  "fr": "le petit déjeuner est compris",
  "zh": "早餐含在內",
  "note": "compris = inclus；是分詞當形容詞，不是動詞變位！"
 },
 {
  "id": "L14_les_animaux_sont_accepté",
  "lesson": 14,
  "fr": "les animaux sont acceptés",
  "zh": "接受寵物",
  "note": "同上：accepté 分詞當形容詞"
 },
 {
  "id": "L14_le_parking_privé___publi",
  "lesson": 14,
  "fr": "le parking privé / public",
  "zh": "私人／公共停車場",
  "note": "(m) une école privée / publique 同一組字（法國人偏好公立學校）"
 },
 {
  "id": "L14_un_adulte___un_enfant",
  "lesson": 14,
  "fr": "un adulte / un enfant",
  "zh": "成人／小孩",
  "note": "(m) 幾歲算 enfant 每家標準不同，要確認"
 },
 {
  "id": "L14_du___au____juillet",
  "lesson": 14,
  "fr": "du 5 au 11 juillet",
  "zh": "7月5日到11日",
  "note": "du... au... = from... to..."
 },
 {
  "id": "L14_à_quelle_date__",
  "lesson": 14,
  "fr": "à quelle date ?",
  "zh": "什麼日期？",
  "note": "問訂房日期"
 },
 {
  "id": "L14_proche",
  "lesson": 14,
  "fr": "proche",
  "zh": "近的",
  "note": "(adj) = près；beaucoup plus proche 近很多"
 },
 {
  "id": "L14_neuf___ancien",
  "lesson": 14,
  "fr": "neuf / ancien",
  "zh": "新的／舊的（物）",
  "note": "(adj) ⚠️ 物品用 neuf/ancien"
 },
 {
  "id": "L14_jeune___vieux",
  "lesson": 14,
  "fr": "jeune / vieux",
  "zh": "年輕的／老的（人）",
  "note": "(adj) ⚠️ 人用 jeune/vieux——Je suis plus jeune que ma sœur."
 },
 {
  "id": "L14_celui___celle",
  "lesson": 14,
  "fr": "celui / celle",
  "zh": "那個（the one）",
  "note": "(m) celui-là = that one；比較兩家旅館時用"
 },
 {
  "id": "L14_la_proximité",
  "lesson": 14,
  "fr": "la proximité",
  "zh": "距離、鄰近程度",
  "note": "(f) proximité du centre-ville 900 m"
 },
 {
  "id": "L14_le_bâtiment",
  "lesson": 14,
  "fr": "le bâtiment",
  "zh": "建築物",
  "note": "(m) beauté du bâtiment 建築美感"
 },
 {
  "id": "L14_l'année_de_construction",
  "lesson": 14,
  "fr": "l'année de construction",
  "zh": "建造年份",
  "note": "(f) 1965"
 },
 {
  "id": "L14_écologique",
  "lesson": 14,
  "fr": "écologique",
  "zh": "環保的",
  "note": "(adj) Le vélo est plus écologique que l'avion."
 },
 {
  "id": "L14_agréable",
  "lesson": 14,
  "fr": "agréable",
  "zh": "宜人的、舒服的",
  "note": "(adj) Les vacances à la mer sont aussi agréables que..."
 },
 {
  "id": "L14_Il_est_rentré_de_Taïwan_",
  "lesson": 14,
  "fr": "Il est rentré de Taïwan.",
  "zh": "他從台灣回來了",
  "note": "rentrer de + 地方"
 },
 {
  "id": "L14_Elles_sont_parties_où_ce",
  "lesson": 14,
  "fr": "Elles sont parties où cet été ?",
  "zh": "她們今年夏天去了哪？",
  "note": "過去式（已經出發了）；parties 全女性 +es"
 },
 {
  "id": "L14_Elle_est_arrivée_à_la_pl",
  "lesson": 14,
  "fr": "Elle est arrivée à la plage.",
  "zh": "她到海灘了",
  "note": "arrivée +e"
 },
 {
  "id": "L14_il_y_a_trois_jours",
  "lesson": 14,
  "fr": "il y a trois jours",
  "zh": "三天前",
  "note": "⭐ il y a + 時間 = ...之前；Elle est arrivée au Kazakhstan il y a trois jours."
 },
 {
  "id": "L14_l'année_dernière___proch",
  "lesson": 14,
  "fr": "l'année dernière / prochaine",
  "zh": "去年／明年",
  "note": "dernière 上一個、prochaine 下一個；À la semaine prochaine ! 下週見"
 },
 {
  "id": "L14_une_région",
  "lesson": 14,
  "fr": "une région",
  "zh": "地區（法國行政區）",
  "note": "(f) en + région：en Bretagne, en Provence, en Normandie"
 },
 {
  "id": "L14_un_endroit",
  "lesson": 14,
  "fr": "un endroit",
  "zh": "地點、地方",
  "note": "(m) C'est un endroit parfait pour la randonnée."
 },
 {
  "id": "L14_un_champ",
  "lesson": 14,
  "fr": "un champ",
  "zh": "田野",
  "note": "(m) des champs（Cézanne 的畫）"
 },
 {
  "id": "L14_une_rivière",
  "lesson": 14,
  "fr": "une rivière",
  "zh": "河",
  "note": "(f) Courbet 的畫裡有"
 },
 {
  "id": "L14_l'herbe",
  "lesson": 14,
  "fr": "l'herbe",
  "zh": "草",
  "note": "(f) de l'herbe verte"
 },
 {
  "id": "L14_un_chemin",
  "lesson": 14,
  "fr": "un chemin",
  "zh": "小路",
  "note": "(m) Monet 的畫裡有"
 },
 {
  "id": "L14_un_lac",
  "lesson": 14,
  "fr": "un lac",
  "zh": "湖",
  "note": "(m) un lac dans le bois de Boulogne"
 },
 {
  "id": "L14_un_canard",
  "lesson": 14,
  "fr": "un canard",
  "zh": "鴨子",
  "note": "(m) il y a aussi deux canards"
 },
 {
  "id": "L14_faire_du_bateau",
  "lesson": 14,
  "fr": "faire du bateau",
  "zh": "划船",
  "note": "Deux femmes font du bateau."
 },
 {
  "id": "L14_se_promener",
  "lesson": 14,
  "fr": "se promener",
  "zh": "散步",
  "note": "agréable pour se promener"
 },
 {
  "id": "L14_un_an___une_année",
  "lesson": 14,
  "fr": "un an / une année",
  "zh": "年",
  "note": "(m) 數字用 an（un an）；強調期間用 année（plusieurs années）"
 },
 {
  "id": "L14__gne_____campagne__monta",
  "lesson": 14,
  "fr": "-gne [ɲ]：campagne, montagne",
  "zh": "唸成了 champagne",
  "note": "軟鼻音「涅」，一點點就好；campagne（鄉下）≠ champagne（香檳）是兩個字！"
 },
 {
  "id": "L14_ville__vil_",
  "lesson": 14,
  "fr": "ville [vil]",
  "zh": "套用 -ille = [ij] 規則",
  "note": "⚠️ ville、village 是例外，L 要發出來；famille、travaille 才唸 [ij]"
 },
 {
  "id": "L14_aéroport",
  "lesson": 14,
  "fr": "aéroport",
  "zh": "唸成英文 air-port",
  "note": "法文四個音節：a-é-ro-port"
 },
 {
  "id": "L15_Salut___Bonjour",
  "lesson": 15,
  "fr": "Salut / Bonjour",
  "zh": "嗨／你好（明信片開頭）",
  "note": ""
 },
 {
  "id": "L15_Cher_______",
  "lesson": 15,
  "fr": "Cher + 男生名字",
  "zh": "親愛的...（陽性）",
  "note": ""
 },
 {
  "id": "L15_Ch_re_______",
  "lesson": 15,
  "fr": "Chère + 女生名字",
  "zh": "親愛的...（陰性）",
  "note": ""
 },
 {
  "id": "L15___bient_t__",
  "lesson": 15,
  "fr": "À bientôt !",
  "zh": "再會！（明信片結尾）",
  "note": ""
 },
 {
  "id": "L15_Bisous___Je_t_embrasse",
  "lesson": 15,
  "fr": "Bisous / Je t'embrasse",
  "zh": "親一個／抱你（信末用語）",
  "note": ""
 },
 {
  "id": "L15_Je_suis_en_vacances_chez",
  "lesson": 15,
  "fr": "Je suis en vacances chez des amis à Marseille. C'est génial !",
  "zh": "我在馬賽朋友家度假，超讚的！",
  "note": ""
 },
 {
  "id": "L15_Je_vais___la_plage__je_m",
  "lesson": 15,
  "fr": "Je vais à la plage, je me baigne dans les Calanques et je bronze !",
  "zh": "我去海灘，在Calanques峽灣戲水、曬太陽！",
  "note": ""
 },
 {
  "id": "L15_Hier__il_ne_faisait_pas_",
  "lesson": 15,
  "fr": "Hier, il ne faisait pas beau. Il y avait des nuages.",
  "zh": "昨天天氣不好，有雲。",
  "note": ""
 },
 {
  "id": "L15_Ce_n_est_pas_normal___Ma",
  "lesson": 15,
  "fr": "Ce n'est pas normal à Marseille !",
  "zh": "這在馬賽不正常！",
  "note": ""
 },
 {
  "id": "L15_Alors__j_ai_visit__le_Mu",
  "lesson": 15,
  "fr": "Alors, j'ai visité le Mucem. C'était très intéressant !",
  "zh": "於是我去參觀了Mucem博物館，很有趣！",
  "note": ""
 },
 {
  "id": "L15_Aujourd_hui__j_ai_pris_l",
  "lesson": 15,
  "fr": "Aujourd'hui, j'ai pris le bateau.",
  "zh": "今天我搭了船。",
  "note": ""
 },
 {
  "id": "L15_J_ai_visit__le_ch_teau_d",
  "lesson": 15,
  "fr": "J'ai visité le château d'If.",
  "zh": "我參觀了伊夫堡。",
  "note": ""
 },
 {
  "id": "L15_Il_se_trouve_sur_une__le",
  "lesson": 15,
  "fr": "Il se trouve sur une île à 4 kilomètres de Marseille.",
  "zh": "它位於離馬賽4公里的一座島上。",
  "note": "se trouver = 位於"
 },
 {
  "id": "L15_Et_demain__je_vais_faire",
  "lesson": 15,
  "fr": "Et demain, je vais faire une randonnée à cheval avec mes amis pour découvrir la Provence.",
  "zh": "明天我要跟朋友騎馬健行探索普羅旺斯。",
  "note": ""
 },
 {
  "id": "L15_On_va_pique_niquer__je_s",
  "lesson": 15,
  "fr": "On va pique-niquer, je suis très contente !",
  "zh": "我們要野餐，我好開心！",
  "note": ""
 },
 {
  "id": "L15_il_fait___il_faisait",
  "lesson": 15,
  "fr": "il fait → il faisait",
  "zh": "天氣（présent → imparfait）",
  "note": ""
 },
 {
  "id": "L15_il_y_a___il_y_avait",
  "lesson": 15,
  "fr": "il y a → il y avait",
  "zh": "有（présent → imparfait）",
  "note": ""
 },
 {
  "id": "L15_c_est___c__tait",
  "lesson": 15,
  "fr": "c'est → c'était",
  "zh": "是（présent → imparfait）",
  "note": ""
 },
 {
  "id": "L15_Hier__il_faisait_mauvais",
  "lesson": 15,
  "fr": "Hier, il faisait mauvais.",
  "zh": "昨天天氣不好（imparfait）",
  "note": ""
 },
 {
  "id": "L15_Hier__il_y_avait_des_nua",
  "lesson": 15,
  "fr": "Hier, il y avait des nuages.",
  "zh": "昨天有雲（imparfait）",
  "note": ""
 },
 {
  "id": "L15_Hier__il_faisait_froid_",
  "lesson": 15,
  "fr": "Hier, il faisait froid.",
  "zh": "昨天天氣冷（imparfait）",
  "note": ""
 },
 {
  "id": "L15_Hier__c__tait_calme_",
  "lesson": 15,
  "fr": "Hier, c'était calme.",
  "zh": "昨天很平靜（imparfait）",
  "note": ""
 },
 {
  "id": "L15_Tu_es_parti___la_Martini",
  "lesson": 15,
  "fr": "Tu es parti à la Martinique.",
  "zh": "你去了馬提尼克島（partir用être）",
  "note": ""
 },
 {
  "id": "L15_Nous_avons_fait_du_surf_",
  "lesson": 15,
  "fr": "Nous avons fait du surf.",
  "zh": "我們去衝浪了（faire用avoir）",
  "note": ""
 },
 {
  "id": "L15_Il_est_n__en_Franche_Com",
  "lesson": 15,
  "fr": "Il est né en Franche-Comté.",
  "zh": "他在弗朗什-孔泰出生（naître用être）",
  "note": ""
 },
 {
  "id": "L15_Je_suis_sorti_tous_les_s",
  "lesson": 15,
  "fr": "Je suis sorti tous les soirs !",
  "zh": "我每晚都出去！（sortir用être）",
  "note": ""
 },
 {
  "id": "L15_Elle_a_vu_des_animaux_",
  "lesson": 15,
  "fr": "Elle a vu des animaux.",
  "zh": "她看到了動物（voir用avoir）",
  "note": ""
 },
 {
  "id": "L15_Vous_avez_pris_des_photo",
  "lesson": 15,
  "fr": "Vous avez pris des photos.",
  "zh": "你們拍了照片（prendre用avoir）",
  "note": ""
 },
 {
  "id": "L15_le_champ",
  "lesson": 15,
  "fr": "le champ",
  "zh": "田野",
  "note": ""
 },
 {
  "id": "L15_le_chemin",
  "lesson": 15,
  "fr": "le chemin",
  "zh": "小路",
  "note": ""
 },
 {
  "id": "L15_la_for_t",
  "lesson": 15,
  "fr": "la forêt",
  "zh": "森林",
  "note": ""
 },
 {
  "id": "L15_le_lac",
  "lesson": 15,
  "fr": "le lac",
  "zh": "湖",
  "note": ""
 },
 {
  "id": "L15_la_plage",
  "lesson": 15,
  "fr": "la plage",
  "zh": "海灘",
  "note": ""
 },
 {
  "id": "L15_la_rivi_re",
  "lesson": 15,
  "fr": "la rivière",
  "zh": "河",
  "note": ""
 },
 {
  "id": "L15_l_arbre",
  "lesson": 15,
  "fr": "l'arbre",
  "zh": "樹",
  "note": ""
 },
 {
  "id": "L15_la_fleur",
  "lesson": 15,
  "fr": "la fleur",
  "zh": "花",
  "note": ""
 },
 {
  "id": "L15_l_herbe",
  "lesson": 15,
  "fr": "l'herbe",
  "zh": "草",
  "note": ""
 },
 {
  "id": "L15_la_plante",
  "lesson": 15,
  "fr": "la plante",
  "zh": "植物",
  "note": ""
 },
 {
  "id": "L15_le_canard",
  "lesson": 15,
  "fr": "le canard",
  "zh": "鴨子",
  "note": ""
 },
 {
  "id": "L15_le_chat",
  "lesson": 15,
  "fr": "le chat",
  "zh": "貓",
  "note": ""
 },
 {
  "id": "L15_le_cheval",
  "lesson": 15,
  "fr": "le cheval",
  "zh": "馬",
  "note": ""
 },
 {
  "id": "L15_le_chien",
  "lesson": 15,
  "fr": "le chien",
  "zh": "狗",
  "note": ""
 },
 {
  "id": "L15_le_lapin",
  "lesson": 15,
  "fr": "le lapin",
  "zh": "兔子",
  "note": ""
 },
 {
  "id": "L15_l_oiseau",
  "lesson": 15,
  "fr": "l'oiseau",
  "zh": "鳥",
  "note": ""
 },
 {
  "id": "L15_le_poisson",
  "lesson": 15,
  "fr": "le poisson",
  "zh": "魚",
  "note": ""
 },
 {
  "id": "L15_la_poule",
  "lesson": 15,
  "fr": "la poule",
  "zh": "母雞",
  "note": ""
 },
 {
  "id": "L15_la_vache",
  "lesson": 15,
  "fr": "la vache",
  "zh": "母牛",
  "note": ""
 },
 {
  "id": "L15_faire_du_bateau",
  "lesson": 15,
  "fr": "faire du bateau",
  "zh": "划船",
  "note": ""
 },
 {
  "id": "L15_faire_de_la_plong_e",
  "lesson": 15,
  "fr": "faire de la plongée",
  "zh": "潛水",
  "note": ""
 },
 {
  "id": "L15_pique_niquer",
  "lesson": 15,
  "fr": "pique-niquer",
  "zh": "野餐",
  "note": "je pique-nique, tu pique-niques…（規則動詞）"
 },
 {
  "id": "L15_faire_une_randonn_e___ch",
  "lesson": 15,
  "fr": "faire une randonnée à cheval",
  "zh": "騎馬健行",
  "note": ""
 },
 {
  "id": "L15_se_baigner",
  "lesson": 15,
  "fr": "se baigner",
  "zh": "戲水、泡水",
  "note": "se baigner dans les Calanques"
 },
 {
  "id": "L15_bronzer",
  "lesson": 15,
  "fr": "bronzer",
  "zh": "曬太陽、曬黑",
  "note": "⚠️ 不是「bronze」（銅色/材質名詞），bronzer 是動詞"
 },
 {
  "id": "L15_le_b_uf",
  "lesson": 15,
  "fr": "le bœuf",
  "zh": "牛肉",
  "note": "對應動物 ox/cow，英文肉名 beef"
 },
 {
  "id": "L15_le_mouton",
  "lesson": 15,
  "fr": "le mouton",
  "zh": "羊肉",
  "note": "對應動物 sheep，英文肉名 mutton"
 },
 {
  "id": "L15_le_porc",
  "lesson": 15,
  "fr": "le porc",
  "zh": "豬肉",
  "note": "對應動物 pig，英文肉名 pork"
 },
 {
  "id": "L15_le_veau",
  "lesson": 15,
  "fr": "le veau",
  "zh": "小牛肉",
  "note": "對應動物 calf，英文肉名 veal"
 },
 {
  "id": "L15_l__tudiant_ambassadeur",
  "lesson": 15,
  "fr": "l'étudiant ambassadeur",
  "zh": "學生大使",
  "note": ""
 },
 {
  "id": "L15_les__tudes_sup_rieures",
  "lesson": 15,
  "fr": "les études supérieures",
  "zh": "高等教育",
  "note": "= université"
 },
 {
  "id": "L15_la_formation",
  "lesson": 15,
  "fr": "la formation",
  "zh": "學程、科系",
  "note": ""
 },
 {
  "id": "L15__changer_sur_la_vie__tud",
  "lesson": 15,
  "fr": "échanger sur la vie étudiante",
  "zh": "交流學生生活",
  "note": ""
 },
 {
  "id": "L15_poser_une_question",
  "lesson": 15,
  "fr": "poser une question",
  "zh": "提問",
  "note": ""
 },
 {
  "id": "L15_assister___un_cours__en_",
  "lesson": 15,
  "fr": "assister à un cours (en amphi)",
  "zh": "旁聽一堂課（在大講堂）",
  "note": "amphi = amphithéâtre"
 },
 {
  "id": "L15_visiter_le_campus",
  "lesson": 15,
  "fr": "visiter le campus",
  "zh": "參觀校園",
  "note": ""
 },
 {
  "id": "L15_interroger",
  "lesson": 15,
  "fr": "interroger",
  "zh": "詢問、提問",
  "note": "= poser des questions"
 },
 {
  "id": "L15_un_sujet",
  "lesson": 15,
  "fr": "un sujet",
  "zh": "主題",
  "note": ""
 },
 {
  "id": "L15_un_m_tier",
  "lesson": 15,
  "fr": "un métier",
  "zh": "職業",
  "note": ""
 },
 {
  "id": "L15_le_restaurant_universita",
  "lesson": 15,
  "fr": "le restaurant universitaire",
  "zh": "大學餐廳",
  "note": "口語簡稱 le resto U"
 },
 {
  "id": "L15_le_secr_tariat",
  "lesson": 15,
  "fr": "le secrétariat",
  "zh": "（大學）系辦、行政處",
  "note": ""
 },
 {
  "id": "L15_Parcoursup",
  "lesson": 15,
  "fr": "Parcoursup",
  "zh": "法國大學選校系統",
  "note": "線上申請大學用"
 },
 {
  "id": "L15_Les_futurs__tudiants_nou",
  "lesson": 15,
  "fr": "Les futurs étudiants nous interrogent sur beaucoup de sujets.",
  "zh": "未來的學生會問我們很多主題的問題。",
  "note": ""
 },
 {
  "id": "L15_Quels_m_tiers_on_peut_fa",
  "lesson": 15,
  "fr": "Quels métiers on peut faire après ces études ?",
  "zh": "讀完這個科系可以做什麼工作？",
  "note": ""
 },
 {
  "id": "L15_Combien_il_y_a_d_heures_",
  "lesson": 15,
  "fr": "Combien il y a d'heures de cours par semaine ?",
  "zh": "一週有幾小時的課？",
  "note": ""
 },
 {
  "id": "L15_Comment_est_le_restauran",
  "lesson": 15,
  "fr": "Comment est le restaurant universitaire ?",
  "zh": "大學餐廳怎麼樣？",
  "note": ""
 },
 {
  "id": "L15_Nous_avons_parl__des_cou",
  "lesson": 15,
  "fr": "Nous avons parlé des cours et de l'université. C'était très intéressant.",
  "zh": "我們聊了課程和大學的事，很有趣。",
  "note": ""
 },
 {
  "id": "L15_Pour_contacter_les__tudi",
  "lesson": 15,
  "fr": "Pour contacter les étudiants ambassadeurs, allez sur Parcoursup ou demandez au secrétariat de votre future université.",
  "zh": "要聯絡學生大使，上Parcoursup網站，或問你未來大學的系辦。",
  "note": ""
 },
 {
  "id": "L15_J__tudie_le_droit_",
  "lesson": 15,
  "fr": "J'étudie le droit.",
  "zh": "我讀法律系。",
  "note": ""
 },
 {
  "id": "L15_J__tudie_l_anatomie_",
  "lesson": 15,
  "fr": "J'étudie l'anatomie.",
  "zh": "我讀解剖學。",
  "note": ""
 },
 {
  "id": "L15_Je_suis__tudiant_e__en_l",
  "lesson": 15,
  "fr": "Je suis étudiant(e) en licence/master d'économie.",
  "zh": "我是經濟系學士生/碩士生。",
  "note": ""
 },
 {
  "id": "L15_Je_suis_en_quatri_me_ann",
  "lesson": 15,
  "fr": "Je suis en quatrième année.",
  "zh": "我大四了。",
  "note": ""
 },
 {
  "id": "L15_J_ai_eu_ma_licence_l_ann",
  "lesson": 15,
  "fr": "J'ai eu ma licence l'année dernière.",
  "zh": "我去年拿到學士學位。",
  "note": ""
 },
 {
  "id": "L15_Les_cours_sont_excellent",
  "lesson": 15,
  "fr": "Les cours sont excellents.",
  "zh": "課程很棒。",
  "note": ""
 },
 {
  "id": "L15_L_universit____La_biblio",
  "lesson": 15,
  "fr": "L'université / La bibliothèque est agréable.",
  "zh": "學校／圖書館很舒適。",
  "note": ""
 },
 {
  "id": "L15_Le_resto_U_n_est_pas_che",
  "lesson": 15,
  "fr": "Le resto U n'est pas cher.",
  "zh": "大學餐廳不貴。",
  "note": ""
 },
 {
  "id": "L15_Le_droit_m_int_resse_",
  "lesson": 15,
  "fr": "Le droit m'intéresse.",
  "zh": "法律讓我感興趣",
  "note": "COD代名詞 m'"
 },
 {
  "id": "L15_Je_te_comprends_",
  "lesson": 15,
  "fr": "Je te comprends.",
  "zh": "我懂你",
  "note": "COD代名詞 te"
 },
 {
  "id": "L15_Ils_vous__coutent_",
  "lesson": 15,
  "fr": "Ils vous écoutent.",
  "zh": "他們聽你們說",
  "note": "COD代名詞 vous"
 },
 {
  "id": "L15_Tu_m_aides___faire_cet_e",
  "lesson": 15,
  "fr": "Tu m'aides à faire cet exercice ?",
  "zh": "你可以幫我做這個練習嗎？",
  "note": "COD代名詞 m'"
 },
 {
  "id": "L16_C_est_une_pause_pendant_",
  "lesson": 16,
  "fr": "C'est une pause pendant les études.",
  "zh": "這是學業中的一個空檔",
  "note": "pendant + 明確期間"
 },
 {
  "id": "L16_La_c_sure_dure_longtemps",
  "lesson": 16,
  "fr": "La césure dure longtemps ?",
  "zh": "空檔年持續很久嗎？",
  "note": "longtemps 只問長短，跟現在有沒有繼續無關"
 },
 {
  "id": "L16_Nous_avons_toujours_le_s",
  "lesson": 16,
  "fr": "Nous avons toujours le statut étudiant.",
  "zh": "我們現在還保有學生身份",
  "note": "toujours + 現在式 = 還在繼續"
 },
 {
  "id": "L16_Je_suis_arriv_e_en_Franc",
  "lesson": 16,
  "fr": "Je suis arrivée en France à deux ans.",
  "zh": "我兩歲的時候到法國",
  "note": "à + 年紀 = 時間點"
 },
 {
  "id": "L16_Je_suis_arriv_e_en_Franc_2",
  "lesson": 16,
  "fr": "Je suis arrivée en France il y a deux ans.",
  "zh": "我兩年前到法國",
  "note": "il y a = 距今多久，動作已結束"
 },
 {
  "id": "L16_Je_suis_dentiste_depuis_",
  "lesson": 16,
  "fr": "Je suis dentiste depuis douze ans.",
  "zh": "我當牙醫師已經12年了",
  "note": "depuis = 從那時到現在，狀態持續"
 },
 {
  "id": "L16_le_dipl_me",
  "lesson": 16,
  "fr": "le diplôme",
  "zh": "學位、畢業證書",
  "note": ""
 },
 {
  "id": "L16_l_enseignant_e_",
  "lesson": 16,
  "fr": "l'enseignant(e)",
  "zh": "教師",
  "note": "跟 le professeur 同義，較中性正式"
 },
 {
  "id": "L16_l__tudiant_e_",
  "lesson": 16,
  "fr": "l'étudiant(e)",
  "zh": "大學生",
  "note": ""
 },
 {
  "id": "L16__tudier",
  "lesson": 16,
  "fr": "étudier",
  "zh": "學習、研讀",
  "note": ""
 },
 {
  "id": "L16_faire_des__tudes",
  "lesson": 16,
  "fr": "faire des études",
  "zh": "唸書、就學",
  "note": "= étudier"
 },
 {
  "id": "L16_faire_un_stage",
  "lesson": 16,
  "fr": "faire un stage",
  "zh": "實習",
  "note": "un stagiaire = 實習生"
 },
 {
  "id": "L16_s_inscrire____",
  "lesson": 16,
  "fr": "s'inscrire (à)",
  "zh": "報名、註冊",
  "note": "je me suis inscrit(e) à..."
 },
 {
  "id": "L16_la_note",
  "lesson": 16,
  "fr": "la note",
  "zh": "成績、分數",
  "note": "法國滿分20分，不是100分"
 },
 {
  "id": "L16_le_commerce",
  "lesson": 16,
  "fr": "le commerce",
  "zh": "商業",
  "note": ""
 },
 {
  "id": "L16_le_droit",
  "lesson": 16,
  "fr": "le droit",
  "zh": "法律",
  "note": "⚠️ 別跟 drôle（好笑的）搞混"
 },
 {
  "id": "L16_l__conomie",
  "lesson": 16,
  "fr": "l'économie",
  "zh": "經濟",
  "note": ""
 },
 {
  "id": "L16_l_informatique",
  "lesson": 16,
  "fr": "l'informatique",
  "zh": "資訊工程",
  "note": ""
 },
 {
  "id": "L16_les_langues",
  "lesson": 16,
  "fr": "les langues",
  "zh": "外語（研究語言本身）",
  "note": ""
 },
 {
  "id": "L16_les_lettres",
  "lesson": 16,
  "fr": "les lettres",
  "zh": "文學",
  "note": "跟 langues 不同科系"
 },
 {
  "id": "L16_les_math_matiques__les_m",
  "lesson": 16,
  "fr": "les mathématiques (les maths)",
  "zh": "數學",
  "note": ""
 },
 {
  "id": "L16_les_sciences",
  "lesson": 16,
  "fr": "les sciences",
  "zh": "科學",
  "note": ""
 },
 {
  "id": "L16_La_France_est_un_pays_qu",
  "lesson": 16,
  "fr": "La France est un pays qui change.",
  "zh": "法國是個一直在變的國家",
  "note": "qui 取代主詞"
 },
 {
  "id": "L16_C_est_un_m_tier_que_j_ad",
  "lesson": 16,
  "fr": "C'est un métier que j'adore.",
  "zh": "這是我熱愛的職業",
  "note": "que 取代受詞（COD）"
 },
 {
  "id": "L16_J_ai_un_travail_qui_est_",
  "lesson": 16,
  "fr": "J'ai un travail qui est intéressant.",
  "zh": "我的工作很有趣",
  "note": "qui + 動詞（qui當主詞）"
 },
 {
  "id": "L16_J_ai_des_coll_gues_que_j",
  "lesson": 16,
  "fr": "J'ai des collègues que j'aime beaucoup.",
  "zh": "我有很喜歡的同事",
  "note": "que + 主詞 + 動詞"
 },
 {
  "id": "L16_Je_suis_com_dienne_et_da",
  "lesson": 16,
  "fr": "Je suis comédienne et danseuse. En France ou à l'étranger, je change souvent de ville pour mon travail.",
  "zh": "我是女演員兼舞者。在法國或國外，我常為了工作換城市。",
  "note": "Elsa"
 },
 {
  "id": "L16_C_est_un_m_tier_que_j_ad_2",
  "lesson": 16,
  "fr": "C'est un métier que j'adore mais, parfois, c'est difficile : j'ai un rythme très différent du rythme des autres Français.",
  "zh": "這是我熱愛的職業，但有時很難：我的作息跟其他法國人很不一樣。",
  "note": ""
 },
 {
  "id": "L16_Je_suis_n_e_en_Alg_rie_e",
  "lesson": 16,
  "fr": "Je suis née en Algérie et je suis arrivée en France à deux ans. Je suis informaticienne.",
  "zh": "我在阿爾及利亞出生，兩歲時到法國。我是資訊工程師。",
  "note": "Hana"
 },
 {
  "id": "L16_La_France_est_un_pays_qu_2",
  "lesson": 16,
  "fr": "La France est un pays qui change mais qui garde aussi ses traditions.",
  "zh": "法國是個一直在變、但也保留傳統的國家。",
  "note": ""
 },
 {
  "id": "L16_Je_travaille_comme_chauf",
  "lesson": 16,
  "fr": "Je travaille comme chauffeur. J'ai créé mon entreprise de transport de personnes.",
  "zh": "我當司機。我創立了自己的載客運輸公司。",
  "note": "Cyril"
 },
 {
  "id": "L16__tre_ind_pendant__c_est_",
  "lesson": 16,
  "fr": "Être indépendant, c'est une chose que j'aime. Je n'ai pas de chef, pas de directeur. Je rêve de développer cette entreprise !",
  "zh": "獨立工作是我喜歡的事。我沒有老闆、沒有主管。我夢想把這間公司做大！",
  "note": ""
 },
 {
  "id": "L16_le_bureau",
  "lesson": 16,
  "fr": "le bureau",
  "zh": "辦公室",
  "note": ""
 },
 {
  "id": "L16_le_poste",
  "lesson": 16,
  "fr": "le poste",
  "zh": "職位／辦公桌位子",
  "note": "⚠️ 雙重意思"
 },
 {
  "id": "L16_le_contrat",
  "lesson": 16,
  "fr": "le contrat",
  "zh": "合約",
  "note": "signer un contrat"
 },
 {
  "id": "L16_les_horaires",
  "lesson": 16,
  "fr": "les horaires",
  "zh": "上班時段",
  "note": ""
 },
 {
  "id": "L16_la_machine___caf_",
  "lesson": 16,
  "fr": "la machine à café",
  "zh": "咖啡機",
  "note": ""
 },
 {
  "id": "L16_la_pause_d_jeuner",
  "lesson": 16,
  "fr": "la pause-déjeuner",
  "zh": "午休",
  "note": "法國通常只有一個正式休息時段"
 },
 {
  "id": "L16_le_restaurant_d_entrepri",
  "lesson": 16,
  "fr": "le restaurant d'entreprise",
  "zh": "公司餐廳",
  "note": "只有大公司才有"
 },
 {
  "id": "L16_le_salaire",
  "lesson": 16,
  "fr": "le salaire",
  "zh": "薪水",
  "note": ""
 },
 {
  "id": "L16_le_t_l_travail___faire_d",
  "lesson": 16,
  "fr": "le télétravail / faire du télétravail",
  "zh": "遠端工作",
  "note": "動詞可說 télétravailler（非正式）"
 },
 {
  "id": "L16_l_agriculteur___l_agricu",
  "lesson": 16,
  "fr": "l'agriculteur / l'agricultrice",
  "zh": "農夫",
  "note": ""
 },
 {
  "id": "L16_l_artiste__m__f__",
  "lesson": 16,
  "fr": "l'artiste (m./f.)",
  "zh": "藝術家",
  "note": ""
 },
 {
  "id": "L16_le_boucher___la_bouch_re",
  "lesson": 16,
  "fr": "le boucher / la bouchère",
  "zh": "肉販",
  "note": ""
 },
 {
  "id": "L16_le_chauffeur",
  "lesson": 16,
  "fr": "le chauffeur",
  "zh": "司機",
  "note": ""
 },
 {
  "id": "L16_le_com_dien___la_com_die",
  "lesson": 16,
  "fr": "le comédien / la comédienne",
  "zh": "演員（不限電影，脫口秀也算）",
  "note": ""
 },
 {
  "id": "L16_le_danseur___la_danseuse",
  "lesson": 16,
  "fr": "le danseur / la danseuse",
  "zh": "舞者",
  "note": ""
 },
 {
  "id": "L16_le_la_journaliste",
  "lesson": 16,
  "fr": "le/la journaliste",
  "zh": "記者",
  "note": ""
 },
 {
  "id": "L16_le_la_libraire",
  "lesson": 16,
  "fr": "le/la libraire",
  "zh": "書店店員",
  "note": ""
 },
 {
  "id": "L16_le_la_photographe",
  "lesson": 16,
  "fr": "le/la photographe",
  "zh": "攝影師",
  "note": ""
 },
 {
  "id": "L16_le_policier___la_polici_",
  "lesson": 16,
  "fr": "le policier / la policière",
  "zh": "警察",
  "note": ""
 },
 {
  "id": "L16_communiquer",
  "lesson": 16,
  "fr": "communiquer",
  "zh": "溝通",
  "note": ""
 },
 {
  "id": "L16__crire_un_mail",
  "lesson": 16,
  "fr": "écrire un mail",
  "zh": "寫信/寫email",
  "note": ""
 },
 {
  "id": "L16_lire_un_rapport",
  "lesson": 16,
  "fr": "lire un rapport",
  "zh": "讀報告",
  "note": ""
 },
 {
  "id": "L16_s_organiser",
  "lesson": 16,
  "fr": "s'organiser",
  "zh": "安排自己的工作/行程",
  "note": ""
 },
 {
  "id": "L16_pr_parer_une_r_union",
  "lesson": 16,
  "fr": "préparer une réunion",
  "zh": "準備會議",
  "note": ""
 },
 {
  "id": "L16_travailler_sur_un_dossie",
  "lesson": 16,
  "fr": "travailler sur un dossier",
  "zh": "處理一份文件/案子",
  "note": ""
 },
 {
  "id": "L16_le_mail___le_courriel",
  "lesson": 16,
  "fr": "le mail / le courriel",
  "zh": "email",
  "note": "實體信件是 le courrier（假朋友）"
 },
 {
  "id": "L16_l_ordinateur__portable_",
  "lesson": 16,
  "fr": "l'ordinateur (portable)",
  "zh": "（筆記型）電腦",
  "note": ""
 },
 {
  "id": "L16_le_t_l_phone___le_smartp",
  "lesson": 16,
  "fr": "le téléphone / le smartphone",
  "zh": "電話/智慧型手機",
  "note": ""
 },
 {
  "id": "L16_la_visioconf_rence",
  "lesson": 16,
  "fr": "la visioconférence",
  "zh": "視訊會議",
  "note": ""
 },
 {
  "id": "L16_le_chef___la_cheffe",
  "lesson": 16,
  "fr": "le chef / la cheffe",
  "zh": "主管",
  "note": ""
 },
 {
  "id": "L16_le_la_coll_gue",
  "lesson": 16,
  "fr": "le/la collègue",
  "zh": "同事",
  "note": ""
 },
 {
  "id": "L16_le_directeur___la_direct",
  "lesson": 16,
  "fr": "le directeur / la directrice",
  "zh": "總監、負責整間公司的人",
  "note": ""
 },
 {
  "id": "L16_l__quipe__f__",
  "lesson": 16,
  "fr": "l'équipe (f.)",
  "zh": "團隊",
  "note": ""
 },
 {
  "id": "L16_le_la_responsable",
  "lesson": 16,
  "fr": "le/la responsable",
  "zh": "主管、負責人",
  "note": ""
 },
 {
  "id": "L16_Je_travaille_beaucoup_",
  "lesson": 16,
  "fr": "Je travaille beaucoup.",
  "zh": "我工作很多",
  "note": "beaucoup 修飾動詞"
 },
 {
  "id": "L16_Je_suis_tr_s_content_",
  "lesson": 16,
  "fr": "Je suis très content.",
  "zh": "我很開心",
  "note": "très 修飾形容詞"
 },
 {
  "id": "L16_Je_suis_trop_fatigu__",
  "lesson": 16,
  "fr": "Je suis trop fatigué.",
  "zh": "我太累了",
  "note": "trop 帶負面意味，暗示想改變狀況"
 },
 {
  "id": "L16_C_est_trop_bien__",
  "lesson": 16,
  "fr": "C'est trop bien !",
  "zh": "這太好了！",
  "note": "口語中trop有時反而加強正面語氣"
 },
 {
  "id": "L16_Je_suis_pour_le_t_l_trav",
  "lesson": 16,
  "fr": "Je suis pour le télétravail parce que c'est pratique.",
  "zh": "我贊成遠端工作，因為很方便。",
  "note": ""
 },
 {
  "id": "L16_Je_suis_contre_le_t_l_tr",
  "lesson": 16,
  "fr": "Je suis contre le télétravail parce que je n'aime pas travailler à la maison.",
  "zh": "我反對遠端工作，因為我不喜歡在家工作。",
  "note": ""
 },
 {
  "id": "L16_Mon_patron_est_contre_le",
  "lesson": 16,
  "fr": "Mon patron est contre le télétravail.",
  "zh": "我老闆反對遠端工作。",
  "note": "patron = 老闆"
 },
 {
  "id": "L16__a_ne_veut_pas_dire___",
  "lesson": 16,
  "fr": "Ça ne veut pas dire...",
  "zh": "這不代表......",
  "note": "澄清誤解時的開頭"
 },
 {
  "id": "L16_Tu_comprends_tout_de_sui",
  "lesson": 16,
  "fr": "Tu comprends tout de suite ?",
  "zh": "你馬上就懂了？",
  "note": ""
 },
 {
  "id": "L16_On_va_voir_le_prochain_",
  "lesson": 16,
  "fr": "On va voir le prochain.",
  "zh": "我們來看下一個。",
  "note": ""
 },
 {
  "id": "L16_Est_ce_que_toi__tu____",
  "lesson": 16,
  "fr": "Est-ce que toi, tu...?",
  "zh": "那你呢，你......？",
  "note": "換人提問的起手式"
 },
 {
  "id": "L16_Tout___fait_",
  "lesson": 16,
  "fr": "Tout à fait.",
  "zh": "完全正確、沒錯。",
  "note": ""
 },
 {
  "id": "L16__a__on_va_voir_l__",
  "lesson": 16,
  "fr": "Ça, on va voir là.",
  "zh": "這個我們接下來會看到。",
  "note": ""
 },
 {
  "id": "L16_Je_ne_sais_pas_si_c_est_",
  "lesson": 16,
  "fr": "Je ne sais pas si c'est un mot officiel, mais tout le monde comprend.",
  "zh": "我不知道這是不是正式的字，但大家都聽得懂。",
  "note": ""
 },
 {
  "id": "L17_avoir___eu",
  "lesson": 17,
  "fr": "avoir → eu",
  "zh": "過去分詞：有",
  "note": "J'ai eu"
 },
 {
  "id": "L17_devoir___dû",
  "lesson": 17,
  "fr": "devoir → dû",
  "zh": "過去分詞：必須（我當時不得不）",
  "note": "J'ai dû partir."
 },
 {
  "id": "L17_dire___dit",
  "lesson": 17,
  "fr": "dire → dit",
  "zh": "過去分詞：說",
  "note": "J'ai dit"
 },
 {
  "id": "L17_écrire___écrit",
  "lesson": 17,
  "fr": "écrire → écrit",
  "zh": "過去分詞：寫",
  "note": "J'ai écrit"
 },
 {
  "id": "L17_être___été",
  "lesson": 17,
  "fr": "être → été",
  "zh": "過去分詞：是（j'ai été＝我去過/當過一次）",
  "note": "J'ai été au lac une fois."
 },
 {
  "id": "L17_faire___fait",
  "lesson": 17,
  "fr": "faire → fait",
  "zh": "過去分詞：做",
  "note": "J'ai fait"
 },
 {
  "id": "L17_mettre___mis",
  "lesson": 17,
  "fr": "mettre → mis",
  "zh": "過去分詞：放（也＝進球）",
  "note": "Mbappé a mis un but."
 },
 {
  "id": "L17_naître___né",
  "lesson": 17,
  "fr": "naître → né",
  "zh": "過去分詞：出生（配être要配合）",
  "note": "Elle est née."
 },
 {
  "id": "L17_mourir___mort",
  "lesson": 17,
  "fr": "mourir → mort",
  "zh": "過去分詞：死（配être）",
  "note": "Il est mort hier."
 },
 {
  "id": "L17_ouvrir___ouvert",
  "lesson": 17,
  "fr": "ouvrir → ouvert",
  "zh": "過去分詞：開",
  "note": "J'ai ouvert la porte."
 },
 {
  "id": "L17_prendre___pris",
  "lesson": 17,
  "fr": "prendre → pris",
  "zh": "過去分詞：拿/搭",
  "note": "J'ai pris le métro."
 },
 {
  "id": "L17_recevoir___reçu",
  "lesson": 17,
  "fr": "recevoir → reçu",
  "zh": "過去分詞：收到（c+u要ç）",
  "note": "J'ai reçu un message."
 },
 {
  "id": "L17_tenir___tenu___obtenir__",
  "lesson": 17,
  "fr": "tenir → tenu / obtenir → obtenu",
  "zh": "過去分詞：握住/取得",
  "note": "J'ai obtenu mon diplôme."
 },
 {
  "id": "L17_venir___venu___devenir__",
  "lesson": 17,
  "fr": "venir → venu / devenir → devenu",
  "zh": "過去分詞：來/變成（配être）",
  "note": "Il est venu."
 },
 {
  "id": "L17_vivre___vécu",
  "lesson": 17,
  "fr": "vivre → vécu",
  "zh": "過去分詞：住/活",
  "note": "J'ai vécu à Taïwan pendant cinq ans."
 },
 {
  "id": "L17_lire___lu",
  "lesson": 17,
  "fr": "lire → lu",
  "zh": "過去分詞：讀（一個音節，不是li-u）",
  "note": "Tu as lu le roman ?"
 },
 {
  "id": "L17_perdre___perdu",
  "lesson": 17,
  "fr": "perdre → perdu",
  "zh": "過去分詞：丟失",
  "note": "J'ai perdu"
 },
 {
  "id": "L17_vouloir___voulu",
  "lesson": 17,
  "fr": "vouloir → voulu",
  "zh": "過去分詞：想要",
  "note": "J'ai voulu"
 },
 {
  "id": "L17_voir___vu",
  "lesson": 17,
  "fr": "voir → vu",
  "zh": "過去分詞：看見",
  "note": "J'ai vu"
 },
 {
  "id": "L17_Ils_se_sont_mariés_il_y_",
  "lesson": 17,
  "fr": "Ils se sont mariés il y a deux ans.",
  "zh": "他們兩年前結婚了",
  "note": "反身動詞配être，分詞+s"
 },
 {
  "id": "L17_Je_me_suis_installée_à_L",
  "lesson": 17,
  "fr": "Je me suis installée à Lyon.",
  "zh": "我（女）在里昂安頓下來了",
  "note": "反身動詞PC，陰性+e"
 },
 {
  "id": "L17_Je_suis_tombée_amoureuse",
  "lesson": 17,
  "fr": "Je suis tombée amoureuse de la France.",
  "zh": "我（女）愛上了法國",
  "note": "tomber amoureux de 固定搭配"
 },
 {
  "id": "L17_Ma_fille_est_née_il_y_a_",
  "lesson": 17,
  "fr": "Ma fille est née il y a un an.",
  "zh": "我女兒一年前出生",
  "note": "il y a＝距今…前"
 },
 {
  "id": "L17_J_ai_ouvert_mon_magasin_",
  "lesson": 17,
  "fr": "J'ai ouvert mon magasin il y a deux ans.",
  "zh": "我兩年前開了店",
  "note": "c'est ouvert（開著）是形容詞不是PC"
 },
 {
  "id": "L17_Je_ne_l_ai_pas_reçu_",
  "lesson": 17,
  "fr": "Je ne l'ai pas reçu.",
  "zh": "我沒收到它",
  "note": "COD代名詞夾在ne和ai中間"
 },
 {
  "id": "L17_Je_ne_l_ai_pas_mangé_",
  "lesson": 17,
  "fr": "Je ne l'ai pas mangé.",
  "zh": "我沒吃它",
  "note": "COD+PC否定的完整包法"
 },
 {
  "id": "L17_Je_vis_à_Taïwan_depuis_c",
  "lesson": 17,
  "fr": "Je vis à Taïwan depuis cinq ans.",
  "zh": "我住台灣五年了（還住著）",
  "note": "depuis＋現在式"
 },
 {
  "id": "L17_J_ai_vécu_à_Taïwan_penda",
  "lesson": 17,
  "fr": "J'ai vécu à Taïwan pendant cinq ans.",
  "zh": "我在台灣住過五年（已結束）",
  "note": "pendant＋PC"
 },
 {
  "id": "L17_dans_un_an",
  "lesson": 17,
  "fr": "dans un an",
  "zh": "一年後（還沒發生）",
  "note": "跟英文in one year同邏輯；il y a un an＝一年前"
 },
 {
  "id": "L17_l_année_dernière",
  "lesson": 17,
  "fr": "l'année dernière",
  "zh": "去年",
  "note": "la semaine dernière＝上週，同模式"
 },
 {
  "id": "L17_Je_suis_mort_de_rire_",
  "lesson": 17,
  "fr": "Je suis mort de rire.",
  "zh": "我笑死了（MDR）",
  "note": "mort de + 名詞＝…死了；口語"
 },
 {
  "id": "L17_Je_suis_mort_de_froid_",
  "lesson": 17,
  "fr": "Je suis mort de froid.",
  "zh": "我冷死了",
  "note": "同 mort de 系列"
 },
 {
  "id": "L17_Pas_encore_",
  "lesson": 17,
  "fr": "Pas encore.",
  "zh": "還沒",
  "note": "encore＝再/還；pas encore＝not yet"
 },
 {
  "id": "L17_J_ai_tenu_deux_ans_",
  "lesson": 17,
  "fr": "J'ai tenu deux ans.",
  "zh": "我撐了兩年",
  "note": "tenir＝握住，也＝撐住（工作）"
 },
 {
  "id": "L17_la_marque",
  "lesson": 17,
  "fr": "la marque",
  "zh": "品牌",
  "note": "Quelle marque de téléphone ?（DELF字卡高頻）"
 },
 {
  "id": "L17_le_numéro_de_téléphone",
  "lesson": 17,
  "fr": "le numéro de téléphone",
  "zh": "電話號碼",
  "note": "Quel est votre numéro de téléphone ?"
 },
 {
  "id": "L17_une_action_ponctuelle",
  "lesson": 17,
  "fr": "une action ponctuelle",
  "zh": "一次性的動作（課本對PC用途的定義）",
  "note": "PC=講過去有起訖的動作"
 },
 {
  "id": "L17_Comment_ça_s_écrit__",
  "lesson": 17,
  "fr": "Comment ça s'écrit ?",
  "zh": "怎麼拼？",
  "note": "DELF口說第一部分必考"
 },
 {
  "id": "L17_Je_viens_de_Keelung_",
  "lesson": 17,
  "fr": "Je viens de Keelung.",
  "zh": "我來自基隆（ville d'origine的答法）",
  "note": "venir de + 城市"
 },
 {
  "id": "L17_au_vingt_et_unième_étage",
  "lesson": 17,
  "fr": "au vingt-et-unième étage",
  "zh": "在21樓",
  "note": "樓層用序數：vingt-et-unième"
 },
 {
  "id": "L17_le_coup_de_foudre",
  "lesson": 17,
  "fr": "le coup de foudre",
  "zh": "一見鐘情",
  "note": "字面：閃電打到；課文《Une histoire d'amour》註解：amour immédiat, à la première vue"
 },
 {
  "id": "L17_faire_connaissance",
  "lesson": 17,
  "fr": "faire connaissance",
  "zh": "認識、結識",
  "note": "faire的固定搭配，不是connaître"
 },
 {
  "id": "L17_prendre_son_temps",
  "lesson": 17,
  "fr": "prendre son temps",
  "zh": "慢慢來、不急",
  "note": "課文《Une histoire d'amour》貫穿全文的主題句，出現兩次"
 },
 {
  "id": "L17_agrandir_la_famille",
  "lesson": 17,
  "fr": "agrandir la famille",
  "zh": "擴大家庭",
  "note": "生小孩的委婉說法"
 },
 {
  "id": "L17_accueillir_un_enfant",
  "lesson": 17,
  "fr": "accueillir un enfant",
  "zh": "迎接一個孩子",
  "note": "比 avoir un enfant 更文學/正式"
 },
 {
  "id": "L18_avoir_un_coup_de_foudre_",
  "lesson": 18,
  "fr": "avoir un coup de foudre pour quelqu'un",
  "zh": "對某人一見鍾情",
  "note": "coup＝重擊；跟coup de soleil（曬傷）、coup de poing（一拳）同構詞"
 },
 {
  "id": "L18_déménager_puis_s_instal",
  "lesson": 18,
  "fr": "déménager, puis s'installer",
  "zh": "先搬家，再安頓下來",
  "note": "兩個動作一前一後"
 },
 {
  "id": "L18_être_célibataire_ou_en_c",
  "lesson": 18,
  "fr": "être célibataire ou en couple",
  "zh": "單身或穩定交往中",
  "note": ""
 },
 {
  "id": "L18_faire_connaissance",
  "lesson": 18,
  "fr": "faire connaissance",
  "zh": "認識、結識",
  "note": "faire的固定搭配，不是connaître"
 },
 {
  "id": "L18_se_faire_des_ami_e_s",
  "lesson": 18,
  "fr": "se faire des ami(e)s",
  "zh": "交朋友",
  "note": ""
 },
 {
  "id": "L18_se_marier_avec_quelqu_un",
  "lesson": 18,
  "fr": "se marier avec quelqu'un",
  "zh": "跟某人結婚",
  "note": ""
 },
 {
  "id": "L18_se_séparer_de_quelqu_un",
  "lesson": 18,
  "fr": "se séparer de quelqu'un",
  "zh": "跟某人分手",
  "note": "適用任何伴侶關係，不限已婚"
 },
 {
  "id": "L18_tomber_amoureux_amoureu",
  "lesson": 18,
  "fr": "tomber amoureux, amoureuse de quelqu'un",
  "zh": "愛上某人",
  "note": "可以是慢慢發生，跟coup de foudre的「瞬間」對比"
 },
 {
  "id": "L18_une_connaissance_pas_un",
  "lesson": 18,
  "fr": "une connaissance, pas un ami",
  "zh": "點頭之交，不是朋友",
  "note": "connaître（認識，動詞）≠ une connaissance（點頭之交，名詞）"
 },
 {
  "id": "L18_le_conjoint_la_conjoint",
  "lesson": 18,
  "fr": "le conjoint, la conjointe",
  "zh": "同居伴侶",
  "note": "不用結婚也能這樣稱呼"
 },
 {
  "id": "L18_le_marié_la_mariée",
  "lesson": 18,
  "fr": "le marié, la mariée",
  "zh": "新郎、新娘",
  "note": "只在結婚當天用，婚後改叫le mari/la femme"
 },
 {
  "id": "L18_c_est_la_plus_belle_renc",
  "lesson": 18,
  "fr": "c'est la plus belle rencontre",
  "zh": "這是最美的相遇",
  "note": "la rencontre可以加形容詞"
 },
 {
  "id": "L18_chercher_du_travail",
  "lesson": 18,
  "fr": "chercher du travail",
  "zh": "找工作（還沒找到）",
  "note": "trouver du travail才是已經找到"
 },
 {
  "id": "L18_obtenir_un_diplôme",
  "lesson": 18,
  "fr": "obtenir un diplôme",
  "zh": "取得文憑",
  "note": "tenir握住→obtenir取得，同一字根"
 },
 {
  "id": "L18_travailler_dans_une_entr",
  "lesson": 18,
  "fr": "travailler dans une entreprise",
  "zh": "在企業工作",
  "note": "醫生/牙醫診所不叫entreprise，叫cabinet"
 },
 {
  "id": "L18_un_cabinet_dentaire",
  "lesson": 18,
  "fr": "un cabinet dentaire",
  "zh": "牙醫診所",
  "note": "醫療診所固定用cabinet，不用entreprise"
 },
 {
  "id": "L18_un_e_écrivain_e_",
  "lesson": 18,
  "fr": "un(e) écrivain(e)",
  "zh": "作家（寫書）",
  "note": "跟寫歌的compositeur、寫劇本的scénariste分開"
 },
 {
  "id": "L18_un_compositeur_une_comp",
  "lesson": 18,
  "fr": "un compositeur, une compositrice",
  "zh": "作曲家（寫歌）",
  "note": "-teur→-trice規則變化"
 },
 {
  "id": "L18_un_chanteur_une_chanteu",
  "lesson": 18,
  "fr": "un chanteur, une chanteuse",
  "zh": "歌手",
  "note": "⚠️例外：-teur→-teuse，不是-trice"
 },
 {
  "id": "L18_un_e_scénariste",
  "lesson": 18,
  "fr": "un(e) scénariste",
  "zh": "編劇",
  "note": "寫電影劇本 scénario 的人"
 },
 {
  "id": "L18_profiter_de_l_eau_fraîch",
  "lesson": 18,
  "fr": "profiter de l'eau fraîche",
  "zh": "享受清涼的水",
  "note": ""
 },
 {
  "id": "L18_faire_une_balade_sur_une",
  "lesson": 18,
  "fr": "faire une balade sur une rivière",
  "zh": "在河上隨意划行、閒晃",
  "note": "balade＝promenade的同義字"
 },
 {
  "id": "L18_un_bon_moyen_de_rester_e",
  "lesson": 18,
  "fr": "un bon moyen de rester en bonne santé",
  "zh": "保持健康的好方法",
  "note": "moyen＝manière的近義字"
 },
 {
  "id": "L18_en_plein_air",
  "lesson": 18,
  "fr": "en plein air",
  "zh": "戶外",
  "note": "對比en intérieur（室內）"
 },
 {
  "id": "L18_permettre_aux_plus_petit",
  "lesson": 18,
  "fr": "permettre aux plus petits de monter sans problème",
  "zh": "讓小小孩也能順利往上爬",
  "note": "les plus petits＝相對大人而言的小孩；monter比escalader廣義"
 },
 {
  "id": "L18_Vous_n_avez_rien_oublié_",
  "lesson": 18,
  "fr": "Vous n'avez rien oublié ?",
  "zh": "你什麼都沒忘吧？",
  "note": "法文反著問：你沒忘記什麼——不是英文式「你忘了什麼嗎」"
 },
 {
  "id": "L18_Ce_n_est_pas_du_tout_mon",
  "lesson": 18,
  "fr": "Ce n'est pas du tout mon truc.",
  "zh": "這完全不是我的菜",
  "note": "mon truc是mon chose的口語替代字"
 },
 {
  "id": "L18_Ma_passion_c_est_les_je",
  "lesson": 18,
  "fr": "Ma passion, c'est les jeux vidéo.",
  "zh": "我的熱情所在是電玩",
  "note": "強調真心熱愛的固定句型 Ma passion, c'est..."
 },
 {
  "id": "L18_J_aime_bien_sortir_",
  "lesson": 18,
  "fr": "J'aime bien sortir.",
  "zh": "我還蠻喜歡出門的",
  "note": "j'aime bien比j'aime弱，不是「很喜歡」"
 },
 {
  "id": "L18_Je_ne_connais_personne_i",
  "lesson": 18,
  "fr": "Je ne connais personne ici.",
  "zh": "我在這裡誰都不認識",
  "note": "personne當COD，放動詞後"
 },
 {
  "id": "L18_Je_n_ai_rencontré_person",
  "lesson": 18,
  "fr": "Je n'ai rencontré personne.",
  "zh": "我沒遇到任何人",
  "note": "PC裡personne是例外，放分詞後面（不是夾在中間）"
 },
 {
  "id": "L18_Personne_n_est_là_",
  "lesson": 18,
  "fr": "Personne n'est là.",
  "zh": "沒有人在這裡",
  "note": "personne當主詞時放在最前面，跟一般主詞規則一樣"
 },
 {
  "id": "L18_Il_ne_fait_plus_de_boxe_",
  "lesson": 18,
  "fr": "Il ne fait plus de boxe.",
  "zh": "他不再打拳了",
  "note": "ne...plus＝狀態改變（曾經做過，現在停了）"
 },
 {
  "id": "L18_Elle_n_a_jamais_fait_de_",
  "lesson": 18,
  "fr": "Elle n'a jamais fait de l'escalade.",
  "zh": "她從沒做過攀岩",
  "note": "jamais夾在助動詞a和分詞fait中間"
 },
 {
  "id": "L18_Il_n_y_a_plus_de_pain_",
  "lesson": 18,
  "fr": "Il n'y a plus de pain.",
  "zh": "麵包沒了",
  "note": "否定的plus，s不發音，跟肯定「更多」的plus發音不同"
 },
 {
  "id": "L19_faire_une_balade",
  "lesson": 19,
  "fr": "faire une balade",
  "zh": "散步、隨意閒晃",
  "note": "＝une promenade"
 },
 {
  "id": "L19_faire_une_visite_guidée",
  "lesson": 19,
  "fr": "faire une visite guidée",
  "zh": "參加一個有導覽的參觀行程",
  "note": ""
 },
 {
  "id": "L19_visiter_une_exposition",
  "lesson": 19,
  "fr": "visiter une exposition",
  "zh": "參觀展覽",
  "note": "visiter一定接地點"
 },
 {
  "id": "L19_voir_une_pièce_de_théâtr",
  "lesson": 19,
  "fr": "voir une pièce de théâtre",
  "zh": "看一齣戲",
  "note": "表演/戲劇用voir不用visiter"
 },
 {
  "id": "L19_l_accrobranche",
  "lesson": 19,
  "fr": "l'accrobranche",
  "zh": "樹頂繩索探險",
  "note": ""
 },
 {
  "id": "L19_être_amateur_de_football",
  "lesson": 19,
  "fr": "être amateur de football",
  "zh": "對足球很有研究、很熱衷",
  "note": "être amateur de + 名詞≠單講amateur（業餘）"
 },
 {
  "id": "L19_faire_une_compétition_de",
  "lesson": 19,
  "fr": "faire une compétition de vélo",
  "zh": "參加一場自行車比賽",
  "note": "une compétition讓活動變可數"
 },
 {
  "id": "L19_faire_une_randonnée_à_vé",
  "lesson": 19,
  "fr": "faire une randonnée à vélo de trois heures",
  "zh": "騎一趟三小時的腳踏車行程",
  "note": "跟faire du vélo（泛指不可數）對比"
 },
 {
  "id": "L19_jouer_aux_jeux_vidéo",
  "lesson": 19,
  "fr": "jouer aux jeux vidéo",
  "zh": "打電動",
  "note": "jouer à + 遊戲"
 },
 {
  "id": "L19_faire_un_tableau",
  "lesson": 19,
  "fr": "faire un tableau",
  "zh": "畫一幅畫",
  "note": "tableau＝一幅畫的實體"
 },
 {
  "id": "L19_Ça_te_dit_",
  "lesson": 19,
  "fr": "Ça te dit ?",
  "zh": "你有興趣嗎？",
  "note": "邀約常用句"
 },
 {
  "id": "L19_On_se_retrouve_chez_moi_",
  "lesson": 19,
  "fr": "On se retrouve chez moi à 19h ?",
  "zh": "我們19點在我家碰面好嗎？",
  "note": ""
 },
 {
  "id": "L19_Ça_marche_",
  "lesson": 19,
  "fr": "Ça marche !",
  "zh": "成交！說定了！",
  "note": "口語，字面「它走」"
 },
 {
  "id": "L19_Je_m_excuse_mais_je_ne_",
  "lesson": 19,
  "fr": "Je m'excuse, mais je ne peux pas.",
  "zh": "抱歉，但我不行。",
  "note": "婉拒邀約的完整句"
 },
 {
  "id": "L19_Ce_n_est_pas_possible_",
  "lesson": 19,
  "fr": "Ce n'est pas possible.",
  "zh": "沒辦法、不可能。",
  "note": "婉拒用語"
 },
 {
  "id": "L19_J_ai_fait_ma_première_co",
  "lesson": 19,
  "fr": "J'ai fait ma première compétition il y a onze ans.",
  "zh": "我十一年前參加了第一場比賽。",
  "note": "il y a + 時長＝過去…前"
 },
 {
  "id": "L19_Pendant_deux_semaines_j",
  "lesson": 19,
  "fr": "Pendant deux semaines, j'ai fait la connaissance de beaucoup d'athlètes.",
  "zh": "這兩週我認識了很多選手。",
  "note": "pendant＝明確的一段期間"
 },
 {
  "id": "L19_Les_places_sont_en_vente",
  "lesson": 19,
  "fr": "Les places sont en vente depuis hier.",
  "zh": "票昨天開始賣了（現在還在賣）。",
  "note": "depuis＝持續到現在"
 },
 {
  "id": "L19_de_nouvelles_expériences",
  "lesson": 19,
  "fr": "de nouvelles expériences",
  "zh": "新的經驗",
  "note": "形容詞放名詞前面，des要縮成de"
 },
 {
  "id": "L19_Je_l_ai_fait_moi_même_",
  "lesson": 19,
  "fr": "Je l'ai fait moi-même.",
  "zh": "我自己做的。",
  "note": "moi-même＝我自己"
 },
 {
  "id": "L19_Ta_fille_a_les_mêmes_yeu",
  "lesson": 19,
  "fr": "Ta fille a les mêmes yeux que toi.",
  "zh": "你女兒的眼睛跟你一樣。",
  "note": "les mêmes + 名詞＝相同的"
 },
 {
  "id": "L19_même_si_nous_venons_de_p",
  "lesson": 19,
  "fr": "même si nous venons de pays différents",
  "zh": "即使我們來自不同的國家",
  "note": "même si＝即使（讓步連接詞）"
 },
 {
  "id": "L19_le_nouvel_entraîneur",
  "lesson": 19,
  "fr": "le nouvel entraîneur",
  "zh": "新教練",
  "note": "entraîneur名詞≠entraîner動詞"
 },
 {
  "id": "L19_médaille_d_or_d_argent_",
  "lesson": 19,
  "fr": "médaille d'or, d'argent, de bronze",
  "zh": "金牌、銀牌、銅牌",
  "note": "argent也有「銀」的意思"
 },
 {
  "id": "L20_se_souvenir_de",
  "lesson": 20,
  "fr": "se souvenir de",
  "zh": "記得、想起",
  "note": "反身動詞，後面一定接 de：je me souviens de ce jour"
 },
 {
  "id": "L20_se_rappeler",
  "lesson": 20,
  "fr": "se rappeler",
  "zh": "記得、想起",
  "note": "意思跟 se souvenir 一樣，但直接接受詞、不加 de"
 },
 {
  "id": "L20_un_souvenir",
  "lesson": 20,
  "fr": "un souvenir",
  "zh": "回憶；紀念品",
  "note": "兩個意思同一個字——紀念品就是「一段回憶」"
 },
 {
  "id": "L20_la_mémoire",
  "lesson": 20,
  "fr": "la mémoire",
  "zh": "記憶（力）",
  "note": "腦內裝置；souvenir 是裝在裡面的一則則內容"
 },
 {
  "id": "L20_l_enfance",
  "lesson": 20,
  "fr": "l'enfance",
  "zh": "童年",
  "note": "replonger dans mon enfance＝一頭栽回童年"
 },
 {
  "id": "L20_oublier",
  "lesson": 20,
  "fr": "oublier",
  "zh": "忘記",
  "note": "impossible de les oublier＝不可能忘掉"
 },
 {
  "id": "L20_graver",
  "lesson": 20,
  "fr": "graver",
  "zh": "刻（在…上）",
  "note": "gravé dans ma mémoire＝刻在我記憶裡"
 },
 {
  "id": "L20_être_attaché_e_à",
  "lesson": 20,
  "fr": "être attaché(e) à",
  "zh": "依戀、捨不得",
  "note": "可對地方也可對人：attaché à cet endroit / à lui"
 },
 {
  "id": "L20_mon_plus_mauvais_souveni",
  "lesson": 20,
  "fr": "mon plus mauvais souvenir",
  "zh": "我最糟的回憶",
  "note": "⚠️ mauvais＝壞的，要加 le/mon plus 才是最高級"
 },
 {
  "id": "L20_dire",
  "lesson": 20,
  "fr": "dire",
  "zh": "說（說出一句話）",
  "note": "dire quelque chose à quelqu'un"
 },
 {
  "id": "L20_parler_de",
  "lesson": 20,
  "fr": "parler de",
  "zh": "談論、講到",
  "note": "je vais vous parler de ma maison"
 },
 {
  "id": "L20_raconter",
  "lesson": 20,
  "fr": "raconter",
  "zh": "敘述、講故事",
  "note": "有情節的才用 raconter：raconter mes souvenirs"
 },
 {
  "id": "L20_répondre_à",
  "lesson": 20,
  "fr": "répondre à",
  "zh": "回答",
  "note": "考卷高頻：Répondez en français."
 },
 {
  "id": "L20_sourire",
  "lesson": 20,
  "fr": "sourire",
  "zh": "微笑",
  "note": "Souriez !＝笑一個！（跟 rire 笑出聲不同）"
 },
 {
  "id": "L20_replonger_dans",
  "lesson": 20,
  "fr": "replonger dans",
  "zh": "再次一頭栽進…",
  "note": "plonger＝潛入，re- 是再一次"
 },
 {
  "id": "L20_tenir_la_main",
  "lesson": 20,
  "fr": "tenir la main",
  "zh": "牽手",
  "note": "je lui tenais la main＝我牽著她的手"
 },
 {
  "id": "L20_tremper",
  "lesson": 20,
  "fr": "tremper",
  "zh": "浸、泡",
  "note": "tremper sa tartine dans le café"
 },
 {
  "id": "L20_goûter",
  "lesson": 20,
  "fr": "goûter",
  "zh": "嚐一口",
  "note": "juste pour goûter＝只是嚐嚐看"
 },
 {
  "id": "L20_se_déplacer",
  "lesson": 20,
  "fr": "se déplacer",
  "zh": "移動、往來奔波",
  "note": "不只搬家：je me déplace souvent pour mon travail"
 },
 {
  "id": "L20_la_saveur",
  "lesson": 20,
  "fr": "la saveur",
  "zh": "風味、滋味",
  "note": "不限食物，任何品味到的味道；Saveurs de Corse"
 },
 {
  "id": "L20_l_odeur",
  "lesson": 20,
  "fr": "l'odeur",
  "zh": "氣味（中性）",
  "note": "好聞難聞都能用"
 },
 {
  "id": "L20_le_parfum",
  "lesson": 20,
  "fr": "le parfum",
  "zh": "香味；香水",
  "note": "不只是香水！le parfum des fleurs＝花香"
 },
 {
  "id": "L20_sentir",
  "lesson": 20,
  "fr": "sentir",
  "zh": "聞起來；聞",
  "note": "ça sentait bon＝（當時）聞起來好香"
 },
 {
  "id": "L20_culinaire",
  "lesson": 20,
  "fr": "culinaire",
  "zh": "烹飪的、跟吃有關的",
  "note": "des souvenirs culinaires＝關於吃的回憶"
 },
 {
  "id": "L20_délicieux_délicieuse",
  "lesson": 20,
  "fr": "délicieux, délicieuse",
  "zh": "美味的"
 },
 {
  "id": "L20_la_confiture",
  "lesson": 20,
  "fr": "la confiture",
  "zh": "果醬",
  "note": "本課出現最多次的字"
 },
 {
  "id": "L20_la_figue",
  "lesson": 20,
  "fr": "la figue",
  "zh": "無花果"
 },
 {
  "id": "L20_l_abricot",
  "lesson": 20,
  "fr": "l'abricot",
  "zh": "杏桃"
 },
 {
  "id": "L20_la_clémentine",
  "lesson": 20,
  "fr": "la clémentine",
  "zh": "小柑橘",
  "note": "也是女生名字"
 },
 {
  "id": "L20_la_tartine",
  "lesson": 20,
  "fr": "la tartine",
  "zh": "塗醬麵包片",
  "note": "預設是「麵包＋抹的東西」：tartine de confiture/de beurre"
 },
 {
  "id": "L20_le_beurre",
  "lesson": 20,
  "fr": "le beurre",
  "zh": "奶油"
 },
 {
  "id": "L20_le_beignet",
  "lesson": 20,
  "fr": "le beignet",
  "zh": "炸糕、甜甜圈類點心",
  "note": "科西嘉叫 frappes，老師家鄉叫 merveilles"
 },
 {
  "id": "L20_la_madeleine",
  "lesson": 20,
  "fr": "la madeleine",
  "zh": "瑪德蓮蛋糕",
  "note": "貝殼形小蛋糕，也是本課關鍵文化詞"
 },
 {
  "id": "L20_le_café_au_lait",
  "lesson": 20,
  "fr": "le café au lait",
  "zh": "咖啡歐蕾",
  "note": "法國人早餐會把麵包泡進去"
 },
 {
  "id": "L20_assis_e_",
  "lesson": 20,
  "fr": "assis(e)",
  "zh": "坐著",
  "note": "on adorait manger assis＝我們超愛坐著吃"
 },
 {
  "id": "L20_debout",
  "lesson": 20,
  "fr": "debout",
  "zh": "站著",
  "note": "不變化，永遠是 debout"
 },
 {
  "id": "L20_couché_e_",
  "lesson": 20,
  "fr": "couché(e)",
  "zh": "躺著、睡下",
  "note": "來自 se coucher（就寢）"
 },
 {
  "id": "L20_allongé_e_",
  "lesson": 20,
  "fr": "allongé(e)",
  "zh": "躺著、平躺",
  "note": "allongés dans l'herbe＝躺在草地上"
 },
 {
  "id": "L20_la_maison_familiale",
  "lesson": 20,
  "fr": "la maison familiale",
  "zh": "老家、家族的房子",
  "note": "familial(e) 是形容詞"
 },
 {
  "id": "L20_la_cheminée",
  "lesson": 20,
  "fr": "la cheminée",
  "zh": "壁爐；煙囪",
  "note": "跟英文 chimney 同源"
 },
 {
  "id": "L20_le_feu",
  "lesson": 20,
  "fr": "le feu",
  "zh": "火",
  "note": "第14課學過 un feu de forêt"
 },
 {
  "id": "L20_le_jardin",
  "lesson": 20,
  "fr": "le jardin",
  "zh": "花園、院子"
 },
 {
  "id": "L20_l_herbe",
  "lesson": 20,
  "fr": "l'herbe",
  "zh": "草、草地"
 },
 {
  "id": "L20_humide",
  "lesson": 20,
  "fr": "humide",
  "zh": "潮濕的"
 },
 {
  "id": "L20_une_étoile",
  "lesson": 20,
  "fr": "une étoile",
  "zh": "星星",
  "note": "跟西班牙文 estrella 同源（拉丁文 stella）"
 },
 {
  "id": "L20_la_Grande_Ourse",
  "lesson": 20,
  "fr": "la Grande Ourse",
  "zh": "大熊座（北斗七星）",
  "note": "ours＝熊，所以是「大熊」"
 },
 {
  "id": "L20_une_étoile_filante",
  "lesson": 20,
  "fr": "une étoile filante",
  "zh": "流星",
  "note": "filer＝飛快移動"
 },
 {
  "id": "L20_faire_un_v_u",
  "lesson": 20,
  "fr": "faire un vœu",
  "zh": "許願",
  "note": "看到流星要說：Fais un vœu !"
 },
 {
  "id": "L20_le_printemps",
  "lesson": 20,
  "fr": "le printemps",
  "zh": "春天",
  "note": "au printemps；其他季節用 en"
 },
 {
  "id": "L20_à_cette_époque",
  "lesson": 20,
  "fr": "à cette époque",
  "zh": "那個時候",
  "note": "講一段人生時期，配 imparfait"
 },
 {
  "id": "L20_chaque_jour_tous_les_j",
  "lesson": 20,
  "fr": "chaque jour ＝ tous les jours",
  "zh": "每天",
  "note": "chaque 不變化、後面接單數"
 },
 {
  "id": "L20_de_temps_en_temps",
  "lesson": 20,
  "fr": "de temps en temps",
  "zh": "偶爾、時不時",
  "note": "老師說超好用，也可拿來謙虛"
 },
 {
  "id": "L20_parfois",
  "lesson": 20,
  "fr": "parfois",
  "zh": "有時候",
  "note": "parfois＋imparfait＝重複發生的習慣"
 },
 {
  "id": "L20_d_abord",
  "lesson": 20,
  "fr": "d'abord",
  "zh": "首先",
  "note": "講故事的開場路標"
 },
 {
  "id": "L20_encore_aujourd_hui",
  "lesson": 20,
  "fr": "encore aujourd'hui",
  "zh": "直到今天仍然",
  "note": "encore 這裡不是「再一次」"
 },
 {
  "id": "L20_quand_j_étais_petit_e_",
  "lesson": 20,
  "fr": "quand j'étais petit(e)",
  "zh": "當我小時候",
  "note": "口說寫作萬用開場，必背"
 },
 {
  "id": "L20_nous_faisons_je_faisai",
  "lesson": 20,
  "fr": "nous faisons → je faisais",
  "zh": "faire 的 imparfait",
  "note": "⚠️ 拼 fai- 但唸 /fə/，法文少數拼寫騙人的常用字"
 },
 {
  "id": "L20_nous_finissons_je_fini",
  "lesson": 20,
  "fr": "nous finissons → je finissais",
  "zh": "finir 的 imparfait",
  "note": "⚠️ 不能砍原形！-ir 動詞的 nous 形多了 -iss-"
 },
 {
  "id": "L20_nous_écrivons_j_écriva",
  "lesson": 20,
  "fr": "nous écrivons → j'écrivais",
  "zh": "écrire 的 imparfait",
  "note": "⚠️ écri- 是錯的，要用 nous 形裡的 v"
 },
 {
  "id": "L20_nous_sommes_j_étais",
  "lesson": 20,
  "fr": "nous sommes ❌ → j'étais",
  "zh": "être 的 imparfait（唯一例外）",
  "note": "字根 ét-，不從 nous 形推"
 },
 {
  "id": "L20_nous_étudions_nous_étu",
  "lesson": 20,
  "fr": "nous étudions → nous étudiions",
  "zh": "étudier 的 imparfait",
  "note": "⚠️ 雙 i：字根 étudi-＋字尾 -ions"
 },
 {
  "id": "L20_je_mangeais_nous_mangi",
  "lesson": 20,
  "fr": "je mangeais / nous mangions",
  "zh": "manger 的 imparfait",
  "note": "字尾 a 開頭要補 e；字尾 i 開頭不用"
 },
 {
  "id": "L20_je_déplaçais_nous_dépl",
  "lesson": 20,
  "fr": "je déplaçais / nous déplacions",
  "zh": "déplacer 的 imparfait",
  "note": "c 遇 a 要加尾巴變 ç；遇 i 不用"
 },
 {
  "id": "L20_Souriez_",
  "lesson": 20,
  "fr": "Souriez !",
  "zh": "笑一個！",
  "note": "拍照時的固定說法"
 },
 {
  "id": "L20_Sans_hésiter_",
  "lesson": 20,
  "fr": "Sans hésiter.",
  "zh": "毫不猶豫。",
  "note": "Ma préférée, sans hésiter, c'est la figue."
 },
 {
  "id": "L20_Bon_d_accord_",
  "lesson": 20,
  "fr": "Bon, d'accord.",
  "zh": "好吧，那好。",
  "note": "⚠️ 句首的 bon 是「勉強接受」的語氣詞，不會單獨說"
 },
 {
  "id": "L20_Juste_pour_goûter_",
  "lesson": 20,
  "fr": "Juste pour goûter.",
  "zh": "只是嚐一口而已。",
  "note": "juste＝只是"
 },
 {
  "id": "L20_Fais_un_v_u_",
  "lesson": 20,
  "fr": "Fais un vœu !",
  "zh": "快許願！",
  "note": "看到流星的反應，跟中文一樣"
 },
 {
  "id": "L20_Ça_me_replonge_dans_mon_",
  "lesson": 20,
  "fr": "Ça me replonge dans mon enfance.",
  "zh": "這讓我一下子回到童年。",
  "note": "看到懷舊的東西就可以用"
 },
 {
  "id": "L20_C_est_ma_madeleine_de_Pr",
  "lesson": 20,
  "fr": "C'est ma madeleine de Proust.",
  "zh": "這是我的普魯斯特瑪德蓮。",
  "note": "指任何會瞬間喚回童年的東西（物品/歌/顏色/氣味）"
 },
 {
  "id": "L21_la_vue",
  "lesson": 21,
  "fr": "la vue",
  "zh": "視覺；景色",
  "note": "五感之一；也指「景色」：une vue magnifique"
 },
 {
  "id": "L21_l_odorat",
  "lesson": 21,
  "fr": "l'odorat",
  "zh": "嗅覺",
  "note": "⚠️ 跟 l'odeur（氣味）不同：odorat 是能力，odeur 是聞到的東西"
 },
 {
  "id": "L21_le_goût",
  "lesson": 21,
  "fr": "le goût",
  "zh": "味覺；味道",
  "note": "名詞；「去嚐」是動詞 goûter"
 },
 {
  "id": "L21_le_toucher",
  "lesson": 21,
  "fr": "le toucher",
  "zh": "觸覺",
  "note": "五感之一"
 },
 {
  "id": "L21_l_ouïe",
  "lesson": 21,
  "fr": "l'ouïe",
  "zh": "聽覺",
  "note": "唸 /wi/（像 oui）；動詞是 entendre／écouter"
 },
 {
  "id": "L21_voir",
  "lesson": 21,
  "fr": "voir",
  "zh": "看到（被動、非刻意）",
  "note": "J'ai vu des oiseaux＝我看到一些鳥"
 },
 {
  "id": "L21_regarder",
  "lesson": 21,
  "fr": "regarder",
  "zh": "看（刻意、專注）",
  "note": "⚠️ 電影一定用 regarder：J'ai regardé un film"
 },
 {
  "id": "L21_entendre",
  "lesson": 21,
  "fr": "entendre",
  "zh": "聽到（被動）",
  "note": "跟 voir 同邏輯"
 },
 {
  "id": "L21_écouter",
  "lesson": 21,
  "fr": "écouter",
  "zh": "聽（專注）",
  "note": "跟 regarder 同邏輯"
 },
 {
  "id": "L21_le_bruit",
  "lesson": 21,
  "fr": "le bruit",
  "zh": "聲音、噪音",
  "note": "中性偏負面"
 },
 {
  "id": "L21_le_chant_des_oiseaux",
  "lesson": 21,
  "fr": "le chant des oiseaux",
  "zh": "鳥鳴",
  "note": "le chant＝鳴叫、歌聲（來自 chanter）"
 },
 {
  "id": "L21_sentir_bon_sentir_mauv",
  "lesson": 21,
  "fr": "sentir bon ≠ sentir mauvais",
  "zh": "聞起來香／難聞",
  "note": "⚠️ 後面接 bon/mauvais 不變化"
 },
 {
  "id": "L21_Ça_sent_mauvais_",
  "lesson": 21,
  "fr": "Ça sent mauvais.",
  "zh": "（口語）這下不妙了。",
  "note": "字面是「聞起來很臭」，實際用來講不好的預感"
 },
 {
  "id": "L21_l_album_photos",
  "lesson": 21,
  "fr": "l'album photos",
  "zh": "相簿",
  "note": "⚠️ photos 恆用複數"
 },
 {
  "id": "L21_développer_des_photos",
  "lesson": 21,
  "fr": "développer des photos",
  "zh": "沖洗照片",
  "note": "développer 這裡不是「發展」"
 },
 {
  "id": "L21_un_souvenir_d_enfance",
  "lesson": 21,
  "fr": "un souvenir d'enfance",
  "zh": "童年回憶"
 },
 {
  "id": "L21_un_souvenir_d_adolescenc",
  "lesson": 21,
  "fr": "un souvenir d'adolescence",
  "zh": "青少年時期的回憶"
 },
 {
  "id": "L21_un_souvenir_de_jeunesse",
  "lesson": 21,
  "fr": "un souvenir de jeunesse",
  "zh": "年輕時的回憶",
  "note": "⚠️ la jeunesse 約 20–25 歲，不是童年"
 },
 {
  "id": "L21_un_souvenir_d_école",
  "lesson": 21,
  "fr": "un souvenir d'école",
  "zh": "學校的回憶"
 },
 {
  "id": "L21_un_souvenir_de_famille",
  "lesson": 21,
  "fr": "un souvenir de famille",
  "zh": "家庭回憶"
 },
 {
  "id": "L21_un_souvenir_de_vacances",
  "lesson": 21,
  "fr": "un souvenir de vacances",
  "zh": "假期回憶",
  "note": "vacances 恆複數"
 },
 {
  "id": "L21_l_adolescence",
  "lesson": 21,
  "fr": "l'adolescence",
  "zh": "青春期"
 },
 {
  "id": "L21_la_jeunesse",
  "lesson": 21,
  "fr": "la jeunesse",
  "zh": "年輕時期（約20-25歲）",
  "note": "⚠️ 比 adolescence 大，別翻成童年"
 },
 {
  "id": "L21_agréable",
  "lesson": 21,
  "fr": "agréable",
  "zh": "愉快的"
 },
 {
  "id": "L21_joyeux_joyeuse",
  "lesson": 21,
  "fr": "joyeux, joyeuse",
  "zh": "歡樂的",
  "note": "Joyeux anniversaire !＝生日快樂"
 },
 {
  "id": "L21_heureux_heureuse",
  "lesson": 21,
  "fr": "heureux, heureuse",
  "zh": "幸福的、開心的",
  "note": "反義是 triste"
 },
 {
  "id": "L21_triste",
  "lesson": 21,
  "fr": "triste",
  "zh": "悲傷的",
  "note": "heureux／joyeux 的反義"
 },
 {
  "id": "L21_inoubliable",
  "lesson": 21,
  "fr": "inoubliable",
  "zh": "難忘的",
  "note": "⚠️ 中性：好到難忘、爛到難忘都能用"
 },
 {
  "id": "L21_Joyeux_anniversaire_",
  "lesson": 21,
  "fr": "Joyeux anniversaire !",
  "zh": "生日快樂！",
  "note": "也可以說 Bon anniversaire !"
 },
 {
  "id": "L21_y_à_sur_sous_dan",
  "lesson": 21,
  "fr": "y ＝ à / sur / sous / dans ＋ 地點",
  "zh": "y＝在那裡／去那裡",
  "note": "看到 à, sur, sous, dans 就用 y"
 },
 {
  "id": "L21_en_de_du_de_la_d",
  "lesson": 21,
  "fr": "en ＝ de / du / de la / des ＋ 地點",
  "zh": "en＝從那裡",
  "note": "看到 de 開頭就用 en"
 },
 {
  "id": "L21_J_y_vais_souvent_",
  "lesson": 21,
  "fr": "J'y vais souvent.",
  "zh": "我常去那裡。",
  "note": "y 夾在主詞和動詞之間"
 },
 {
  "id": "L21_Oui_j_en_reviens_à_l_in",
  "lesson": 21,
  "fr": "Oui, j'en reviens à l'instant.",
  "zh": "對，我剛從那裡回來。",
  "note": "à l'instant＝剛剛"
 },
 {
  "id": "L21_Il_en_est_parti_à_six_he",
  "lesson": 21,
  "fr": "Il en est parti à six heures.",
  "zh": "他六點從那裡離開。",
  "note": "⚠️ passé composé 裡 y/en 放助動詞前面"
 },
 {
  "id": "L21_Non_on_n_y_a_pas_dormi_",
  "lesson": 21,
  "fr": "Non, on n'y a pas dormi.",
  "zh": "不，我們沒在那裡睡。",
  "note": "否定＋PC：n'＋y＋助動詞＋pas＋分詞"
 },
 {
  "id": "L21_Je_m_y_promène_très_souv",
  "lesson": 21,
  "fr": "Je m'y promène très souvent.",
  "zh": "我很常在那裡散步。",
  "note": "反身動詞：me→m'，再接 y"
 },
 {
  "id": "L21_J_y_suis_encore_",
  "lesson": 21,
  "fr": "J'y suis encore.",
  "zh": "我還在那裡。",
  "note": "跟 je n'en suis pas sorti 是同一題的兩種答法"
 },
 {
  "id": "L21_là_bas",
  "lesson": 21,
  "fr": "là-bas",
  "zh": "那裡（較遠）",
  "note": "可以代替 y：Je vais là-bas ＝ J'y vais"
 },
 {
  "id": "L21_ici",
  "lesson": 21,
  "fr": "ici",
  "zh": "這裡（離說話者近）",
  "note": "跟 là-bas 相對"
 },
 {
  "id": "L21_venir_de",
  "lesson": 21,
  "fr": "venir de",
  "zh": "來自（出身）",
  "note": "⚠️ Tu viens du Japon ?＝你是日本來的嗎"
 },
 {
  "id": "L21_revenir_de",
  "lesson": 21,
  "fr": "revenir de",
  "zh": "從…回來（去了一趟）",
  "note": "⚠️ Tu reviens du Japon ?＝你剛從日本回來嗎"
 },
 {
  "id": "L21_repartir",
  "lesson": 21,
  "fr": "repartir",
  "zh": "再次離開（來過一趟又走）",
  "note": "本來就不是那裡的人，走時用 repartir"
 },
 {
  "id": "L21_redescendre",
  "lesson": 21,
  "fr": "redescendre",
  "zh": "（上去之後）再下來",
  "note": "re-＝再一次"
 },
 {
  "id": "L21_remonter",
  "lesson": 21,
  "fr": "remonter",
  "zh": "再上去一次"
 },
 {
  "id": "L21_le_paysage",
  "lesson": 21,
  "fr": "le paysage",
  "zh": "風景、景色",
  "note": "本課關鍵字"
 },
 {
  "id": "L21_marquer_quelqu_un",
  "lesson": 21,
  "fr": "marquer quelqu'un",
  "zh": "在某人心裡留下深刻印記",
  "note": "⚠️ 不是「標記」：ça me marque＝我忘不掉"
 },
 {
  "id": "L21_à_jamais",
  "lesson": 21,
  "fr": "à jamais",
  "zh": "永遠地",
  "note": "marquer à jamais＝一輩子忘不了"
 },
 {
  "id": "L21_en_pleine_nature",
  "lesson": 21,
  "fr": "en pleine nature",
  "zh": "在大自然裡"
 },
 {
  "id": "L21_touristique",
  "lesson": 21,
  "fr": "touristique",
  "zh": "觀光的、遊客多的"
 },
 {
  "id": "L21_magique",
  "lesson": 21,
  "fr": "magique",
  "zh": "神奇的"
 },
 {
  "id": "L21_une_grande_variété_de",
  "lesson": 21,
  "fr": "une grande variété de",
  "zh": "非常多樣的…",
  "note": "la variété＝多樣性"
 },
 {
  "id": "L21_classé_au_patrimoine_mon",
  "lesson": 21,
  "fr": "classé au patrimoine mondial de l'UNESCO",
  "zh": "列入UNESCO世界遺產",
  "note": "le patrimoine＝遺產"
 },
 {
  "id": "L21_sublime",
  "lesson": 21,
  "fr": "sublime",
  "zh": "絕美的",
  "note": "比 magnifique 更強"
 },
 {
  "id": "L21_le_sommet",
  "lesson": 21,
  "fr": "le sommet",
  "zh": "山頂"
 },
 {
  "id": "L21_l_intérieur_de_l_île",
  "lesson": 21,
  "fr": "l'intérieur de l'île",
  "zh": "島的內陸"
 },
 {
  "id": "L21_la_barrière_de_corail",
  "lesson": 21,
  "fr": "la barrière de corail",
  "zh": "珊瑚礁",
  "note": "le corail＝珊瑚"
 },
 {
  "id": "L21_le_silence",
  "lesson": 21,
  "fr": "le silence",
  "zh": "寂靜"
 },
 {
  "id": "L21_s_évader",
  "lesson": 21,
  "fr": "s'évader",
  "zh": "逃離日常、放空",
  "note": "原意是越獄，引申為度假式抽離"
 },
 {
  "id": "L21_faire_l_ascension_de",
  "lesson": 21,
  "fr": "faire l'ascension de",
  "zh": "攀登…",
  "note": "l'ascension＝登頂"
 },
 {
  "id": "L21_enchanté_e_",
  "lesson": 21,
  "fr": "enchanté(e)",
  "zh": "陶醉的；幸會",
  "note": "⚠️ 兩義：課文是「非常開心」，初次見面才是「幸會」"
 },
 {
  "id": "L21_Que_demander_de_plus_",
  "lesson": 21,
  "fr": "Que demander de plus ?",
  "zh": "夫復何求？",
  "note": "已經很完美時的固定說法"
 },
 {
  "id": "L21_au_bord_de_la_mer",
  "lesson": 21,
  "fr": "au bord de la mer",
  "zh": "在海邊",
  "note": "le bord＝邊（Bordeaux 就是 bord de l'eau 來的）"
 },
 {
  "id": "L21_espérer",
  "lesson": 21,
  "fr": "espérer",
  "zh": "希望",
  "note": "名詞是 l'espoir；-er 動詞"
 },
 {
  "id": "L15_On_va_revenir_au_passé_c",
  "lesson": 15,
  "fr": "On va revenir au passé composé.",
  "zh": "我們回到passé composé。",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L15_Ça_va_C_est_bon_",
  "lesson": 15,
  "fr": "Ça va ? C'est bon ?",
  "zh": "懂了嗎？可以嗎？（確認理解口頭禪）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L15_Vous_voyez_",
  "lesson": 15,
  "fr": "Vous voyez ?",
  "zh": "你們看到了嗎？（懂了嗎）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L15_Vous_connaissez_les_stea",
  "lesson": 15,
  "fr": "Vous connaissez les steaks frites ?",
  "zh": "你們知道牛排薯條這道菜嗎？",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L15_C_est_à_toi_",
  "lesson": 15,
  "fr": "C'est à toi !",
  "zh": "輪到你了！",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L15_Je_ne_vous_comprends_pas",
  "lesson": 15,
  "fr": "Je ne vous comprends pas.",
  "zh": "我聽不懂你們（說的）。",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L15_Au_fait_",
  "lesson": 15,
  "fr": "Au fait !",
  "zh": "對了、順帶一提！",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L17_C_est_un_truc_",
  "lesson": 17,
  "fr": "C'est un truc.",
  "zh": "這是個小訣竅／小玩意（truc＝萬用的「東西」）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L17_Ah_non_je_ne_vais_pas_t",
  "lesson": 17,
  "fr": "Ah non, je ne vais pas te dire.",
  "zh": "啊不，我不告訴你（賣關子）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L17_Parlez_moi_de_votre_fami",
  "lesson": 17,
  "fr": "Parlez-moi de votre famille.",
  "zh": "跟我聊聊您的家庭（考官指令句型 Parlez-moi de...）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L17_Ou_toute_autre_question_",
  "lesson": 17,
  "fr": "Ou toute autre question adaptée au niveau A1.",
  "zh": "或任何適合A1程度的其他問題（考官文件用語）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L18_Ma_s_ur_et_son_mari_ont_",
  "lesson": 18,
  "fr": "Ma sœur et son mari ont eu un enfant l'année dernière.",
  "zh": "我姊姊和她先生去年生了一個小孩（l'année dernière＝去年；année是陰性，配dernière）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L18_Ils_sont_tombés_amoureux",
  "lesson": 18,
  "fr": "Ils sont tombés amoureux en 2019.",
  "zh": "他們2019年墜入愛河（tomber配être，注意這裡跟avoir un coup de foudre不同，用的是tomber）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L18_Je_vais_me_marier_l_an_p",
  "lesson": 18,
  "fr": "Je vais me marier l'an prochain.",
  "zh": "我明年要結婚（futur proche反身動詞：vais me marier，不是vais marier）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L18_Elle_n_est_pas_célibatai",
  "lesson": 18,
  "fr": "Elle n'est pas célibataire, elle vit en couple.",
  "zh": "她不是單身，她穩定交往中（vivre：je vis, tu vis, il vit, nous vivons——單數三個人稱都是S結尾）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L18_Je_me_suis_installé_e_à",
  "lesson": 18,
  "fr": "Je me suis installé(e) à Taipei il y a cinq ans.",
  "zh": "我五年前在台北定居下來（s'installer的passé composé）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L18_Tu_préfères_vendredi_ou_",
  "lesson": 18,
  "fr": "Tu préfères vendredi ou dimanche ?",
  "zh": "你比較想約週五還是週日？（排下次上課常聽到的問法）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L18_On_peut_arrêter_là_",
  "lesson": 18,
  "fr": "On peut arrêter là.",
  "zh": "我們可以在這裡先停（下課用語）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L19_Le_nouvel_entraîneur_c_",
  "lesson": 19,
  "fr": "Le nouvel entraîneur, c'est Zidane.",
  "zh": "新教練是席丹（entraîneur名詞＝教練，entraîner動詞＝訓練/教練別人）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L19_Ça_marche__2",
  "lesson": 19,
  "fr": "Ça marche.",
  "zh": "成交、說定了（口語，字面「它走」，等同ça me va）",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L19_Ça_fonctionne_",
  "lesson": 19,
  "fr": "Ça fonctionne.",
  "zh": "它（機器/東西）運作正常——形容「物品」用fonctionne比marche更準確",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L20_Tu_vois_Là_c_est_la_G",
  "lesson": 20,
  "fr": "Tu vois ? Là, c'est la Grande Ourse.",
  "zh": "你看到嗎？那邊，那是大熊座。",
  "note": "指東西給人看的口語起手式｜🎙老師課堂口語"
 },
 {
  "id": "L20_Oh_une_étoile_filante_",
  "lesson": 20,
  "fr": "Oh, une étoile filante ! Fais un vœu !",
  "zh": "喔，流星！快許願！",
  "note": "跟中文一模一樣的反應｜🎙老師課堂口語"
 },
 {
  "id": "L20_C_est_quoi_parfois_",
  "lesson": 20,
  "fr": "C'est quoi, parfois ?",
  "zh": "parfois 是什麼意思？",
  "note": "老師抽問的固定句型，也可以反過來自己問：C'est quoi, « saveur » ?｜🎙老師課堂口語"
 },
 {
  "id": "L20_Est_ce_que_tu_partais_en",
  "lesson": 20,
  "fr": "Est-ce que tu partais en vacances avec tes parents quand tu étais petit ?",
  "zh": "你小時候會跟父母去度假嗎？",
  "note": "整句就是 imparfait 的實戰示範，也是口說考試會被問的題型｜🎙老師課堂口語"
 },
 {
  "id": "L20_Ce_n_est_pas_très_loin_",
  "lesson": 20,
  "fr": "Ce n'est pas très loin.",
  "zh": "不算太遠。",
  "note": "🎙老師課堂口語"
 },
 {
  "id": "L21_On_peut_essayer_ensemble",
  "lesson": 21,
  "fr": "On peut essayer ensemble.",
  "zh": "我們可以一起試試看。",
  "note": "課堂帶練習的起手式｜🎙老師課堂口語"
 },
 {
  "id": "L21_D_abord_je_le_lis_au_pr",
  "lesson": 21,
  "fr": "D'abord, je le lis au présent. Et après, tu essayes de le mettre à l'imparfait.",
  "zh": "我先用現在式唸一遍，然後你試著把它改成未完成式。",
  "note": "mettre à＝把…改成（某個時態）｜🎙老師課堂口語"
 },
 {
  "id": "L21_Tu_l_as_fait_ou_non_",
  "lesson": 21,
  "fr": "Tu l'as fait ou non ?",
  "zh": "你做了沒？",
  "note": "問作業的固定句｜🎙老師課堂口語"
 },
 {
  "id": "L21_On_est_bon_",
  "lesson": 21,
  "fr": "On est bon ?",
  "zh": "我們 OK 了嗎？／都懂了嗎？",
  "note": "課堂確認用語，比 Vous comprenez ? 口語｜🎙老師課堂口語"
 },
 {
  "id": "L21_Il_n_y_a_pas_besoin_de_c",
  "lesson": 21,
  "fr": "Il n'y a pas besoin de chercher.",
  "zh": "不需要去找。",
  "note": "講 être 不用找 nous 形時說的｜🎙老師課堂口語"
 },
 {
  "id": "L21_On_n_en_revient_pas_",
  "lesson": 21,
  "fr": "On n'en revient pas.",
  "zh": "（延伸）我們無法相信。",
  "note": "跟課文的 on en revient enchanté 同結構，但這句是固定用法「難以置信」｜🎙老師課堂口語"
 },
 {
  "id": "L22_Quel_temps_fait_il_",
  "lesson": 22,
  "fr": "Quel temps fait-il ?",
  "zh": "天氣怎麼樣？",
  "note": "標準問法；回答一律用 Il fait…"
 },
 {
  "id": "L22_Il_fait_beau_Il_fait_",
  "lesson": 22,
  "fr": "Il fait beau. / Il fait mauvais.",
  "zh": "天氣好／天氣不好",
  "note": "⚠️ 下雨下雪例外：Il pleut. / Il neige."
 },
 {
  "id": "L22_le_temps",
  "lesson": 22,
  "fr": "le temps",
  "zh": "天氣；時間",
  "note": "⚠️ 一字兩義：Quel temps fait-il ?（天氣）／Je n'ai pas le temps（時間）"
 },
 {
  "id": "L22_la_canicule",
  "lesson": 22,
  "fr": "la canicule",
  "zh": "熱浪",
  "note": "⚠️ 太熱＋持續太久才叫 canicule（heat wave），不是單純的熱"
 },
 {
  "id": "L22_la_chaleur",
  "lesson": 22,
  "fr": "la chaleur",
  "zh": "熱、高溫",
  "note": "單純的熱，程度沒有 canicule 強"
 },
 {
  "id": "L22_la_fraîcheur",
  "lesson": 22,
  "fr": "la fraîcheur",
  "zh": "涼爽",
  "note": "⚠️ 不是冷！18-20度那種舒服的涼；froid 才是冷"
 },
 {
  "id": "L22_le_ciel_bleu_le_ciel_g",
  "lesson": 22,
  "fr": "le ciel bleu / le ciel gris",
  "zh": "藍天／灰濛濛的天空",
  "note": "un temps gris＝陰天"
 },
 {
  "id": "L22_le_climat",
  "lesson": 22,
  "fr": "le climat",
  "zh": "氣候",
  "note": "⚠️ climat＝長期氣候；météo＝當下天氣"
 },
 {
  "id": "L22_l_orage",
  "lesson": 22,
  "fr": "l'orage",
  "zh": "暴風雨、雷雨",
  "note": "⚠️ 整個天氣現象；雷聲是 le tonnerre"
 },
 {
  "id": "L22_le_tonnerre",
  "lesson": 22,
  "fr": "le tonnerre",
  "zh": "雷（聲）",
  "note": "打雷那個聲音"
 },
 {
  "id": "L22_la_pluie_il_pleut",
  "lesson": 22,
  "fr": "la pluie / il pleut",
  "zh": "雨／下雨"
 },
 {
  "id": "L22_le_soleil",
  "lesson": 22,
  "fr": "le soleil",
  "zh": "太陽",
  "note": "il fait du soleil＝出太陽"
 },
 {
  "id": "L22_la_température_les_degr",
  "lesson": 22,
  "fr": "la température (les degrés)",
  "zh": "溫度（度數）",
  "note": "Il fait 30 degrés."
 },
 {
  "id": "L22_un_temps_humide_un_tem",
  "lesson": 22,
  "fr": "un temps humide ≠ un temps sec",
  "zh": "潮濕的天氣／乾燥的天氣",
  "note": "sec 的陰性是 sèche"
 },
 {
  "id": "L22_le_vent_souffler",
  "lesson": 22,
  "fr": "le vent / souffler",
  "zh": "風／吹",
  "note": "Le vent souffle à 80 km/h."
 },
 {
  "id": "L22_La_météo_annonce_des_ora",
  "lesson": 22,
  "fr": "La météo annonce des orages.",
  "zh": "氣象預報說有雷雨。",
  "note": "annoncer＝預報"
 },
 {
  "id": "L22_à_marée_basse_à_marée_",
  "lesson": 22,
  "fr": "à marée basse ≠ à marée haute",
  "zh": "退潮時／漲潮時",
  "note": "la marée＝潮汐"
 },
 {
  "id": "L22_la_côte",
  "lesson": 22,
  "fr": "la côte",
  "zh": "海岸",
  "note": "⚠️ 可能是岩岸，不一定有沙灘（跟 plage 不同）"
 },
 {
  "id": "L22_la_dune",
  "lesson": 22,
  "fr": "la dune",
  "zh": "沙丘",
  "note": "法國最有名的是 la dune du Pilat（歐洲最高）"
 },
 {
  "id": "L22_la_mouette",
  "lesson": 22,
  "fr": "la mouette",
  "zh": "海鷗"
 },
 {
  "id": "L22_le_port",
  "lesson": 22,
  "fr": "le port",
  "zh": "港口"
 },
 {
  "id": "L22_le_sable",
  "lesson": 22,
  "fr": "le sable",
  "zh": "沙"
 },
 {
  "id": "L22_la_prairie",
  "lesson": 22,
  "fr": "la prairie",
  "zh": "草原、牧草地",
  "note": "à la campagne"
 },
 {
  "id": "L22_le_chalet",
  "lesson": 22,
  "fr": "le chalet",
  "zh": "木屋",
  "note": "à la montagne"
 },
 {
  "id": "L22_un_bon_restaurant_frança",
  "lesson": 22,
  "fr": "un bon restaurant français",
  "zh": "一家好的法式餐廳",
  "note": "⭐ 短形容詞在前、國籍在後，名詞夾中間"
 },
 {
  "id": "L22_une_petite_île_espagnole",
  "lesson": 22,
  "fr": "une petite île espagnole",
  "zh": "一座西班牙小島",
  "note": "⭐ petite 在前、espagnole（國籍）在後，兩個都配陰性"
 },
 {
  "id": "L22_de_gros_bateaux_blancs",
  "lesson": 22,
  "fr": "de gros bateaux blancs",
  "zh": "一些白色大船",
  "note": "⭐ gros 在前→des變de；blancs（顏色）在後配陽性複數"
 },
 {
  "id": "L22_de_jolies_espadrilles",
  "lesson": 22,
  "fr": "de jolies espadrilles",
  "zh": "一些漂亮的草編鞋",
  "note": "⭐ 形容詞放複數名詞前 → des 縮成 de"
 },
 {
  "id": "L22_d_excellentes_épices",
  "lesson": 22,
  "fr": "d'excellentes épices",
  "zh": "一些極好的香料",
  "note": "⭐ 母音前再縮成 d'；épice 陰性所以 excellentes 加 es"
 },
 {
  "id": "L22_mon_propre_mug",
  "lesson": 22,
  "fr": "mon propre mug",
  "zh": "我自己的杯子",
  "note": "⚠️ propre 在名詞前＝「自己的」"
 },
 {
  "id": "L22_un_mug_propre",
  "lesson": 22,
  "fr": "un mug propre",
  "zh": "一個乾淨的杯子",
  "note": "⚠️ propre 在名詞後＝「乾淨的」"
 },
 {
  "id": "L22_Les_incroyables_boutique",
  "lesson": 22,
  "fr": "Les incroyables boutiques !",
  "zh": "那些超誇張的店！",
  "note": "本該在後的形容詞刻意提前＝強調，句子更有感情"
 },
 {
  "id": "L22_au_quotidien",
  "lesson": 22,
  "fr": "au quotidien",
  "zh": "日常地、每天",
  "note": "Je fais ça au quotidien."
 },
 {
  "id": "L22_quotidien_hebdomadaire",
  "lesson": 22,
  "fr": "quotidien / hebdomadaire / mensuel / annuel",
  "zh": "每日／每週／每月／每年的",
  "note": "一整組一起記"
 },
 {
  "id": "L22_la_pause",
  "lesson": 22,
  "fr": "la pause",
  "zh": "休息時間",
  "note": "la pause déjeuner／la pause café"
 },
 {
  "id": "L22_selon_une_étude",
  "lesson": 22,
  "fr": "selon une étude",
  "zh": "根據一項研究",
  "note": "寫作引述句型"
 },
 {
  "id": "L22_universel_le_",
  "lesson": 22,
  "fr": "universel(le)",
  "zh": "普世的、人人都懂的"
 },
 {
  "id": "L22_entrer_en_contact_avec",
  "lesson": 22,
  "fr": "entrer en contact avec",
  "zh": "跟…建立連結"
 },
 {
  "id": "L22_les_personnes_âgées",
  "lesson": 22,
  "fr": "les personnes âgées",
  "zh": "長者",
  "note": "âgé＝年長的"
 },
 {
  "id": "L22_le_bulletin_météo",
  "lesson": 22,
  "fr": "le bulletin météo",
  "zh": "氣象預報（節目）"
 },
 {
  "id": "L22_prévoir_les_prévisions",
  "lesson": 22,
  "fr": "prévoir / les prévisions",
  "zh": "預測／預報"
 },
 {
  "id": "L22_être_accro_à",
  "lesson": 22,
  "fr": "être accro à",
  "zh": "離不開、上癮",
  "note": "口語"
 },
 {
  "id": "L22_ramener",
  "lesson": 22,
  "fr": "ramener",
  "zh": "帶回來",
  "note": "ramener des souvenirs＝帶紀念品回來"
 },
 {
  "id": "L22_prolonger",
  "lesson": 22,
  "fr": "prolonger",
  "zh": "延長",
  "note": "prolonger la période des congés"
 },
 {
  "id": "L22_les_congés",
  "lesson": 22,
  "fr": "les congés",
  "zh": "（有薪）假期",
  "note": "Je suis en congé.／prendre des congés＝請假"
 },
 {
  "id": "L22_prendre_des_congés",
  "lesson": 22,
  "fr": "prendre des congés",
  "zh": "請假、休假",
  "note": "J'ai 10 jours de congé par an."
 },
 {
  "id": "L22_une_dépense",
  "lesson": 22,
  "fr": "une dépense",
  "zh": "開銷、花費",
  "note": "動詞 dépenser＝花錢"
 },
 {
  "id": "L22_incontournable",
  "lesson": 22,
  "fr": "incontournable",
  "zh": "躲不掉的、必經的",
  "note": "contourner＝繞過 → in-contournable"
 },
 {
  "id": "L22_un_montant_moyen",
  "lesson": 22,
  "fr": "un montant moyen",
  "zh": "平均金額",
  "note": "montant ≒ prix；moyen＝平均的"
 },
 {
  "id": "L22_opter_pour",
  "lesson": 22,
  "fr": "opter pour",
  "zh": "選擇",
  "note": "＝choisir，比較正式"
 },
 {
  "id": "L22_un_globe_trotteur",
  "lesson": 22,
  "fr": "un globe-trotteur",
  "zh": "環球旅人"
 },
 {
  "id": "L22_les_espadrilles",
  "lesson": 22,
  "fr": "les espadrilles",
  "zh": "草編鞋",
  "note": "巴斯克地區的特產"
 },
 {
  "id": "L22_les_épices",
  "lesson": 22,
  "fr": "les épices",
  "zh": "香料",
  "note": "une épice（陰性）"
 },
 {
  "id": "L22_la_marinière",
  "lesson": 22,
  "fr": "la marinière",
  "zh": "（法式）橫條衫",
  "note": "來自 le marin（水手）"
 },
 {
  "id": "L22_un_produit_local",
  "lesson": 22,
  "fr": "un produit local",
  "zh": "在地產品"
 },
 {
  "id": "L22_en_forme_de",
  "lesson": 22,
  "fr": "en forme de",
  "zh": "…造型的",
  "note": "un magnet en forme de Statue de la Liberté"
 },
 {
  "id": "L22_parler_de_la_pluie_et_du",
  "lesson": 22,
  "fr": "parler de la pluie et du beau temps",
  "zh": "閒聊、聊無關緊要的事",
  "note": "⭐ 超實用慣用語，字面是「聊雨和好天氣」"
 },
 {
  "id": "L22_hexagonal_e_",
  "lesson": 22,
  "fr": "hexagonal(e)",
  "zh": "法國（本土）的",
  "note": "因為法國本土形狀像六邊形（l'Hexagone）"
 },
 {
  "id": "L22_le_Pays_basque",
  "lesson": 22,
  "fr": "le Pays basque",
  "zh": "巴斯克地區",
  "note": "橫跨法西邊界，不是國家；有自己的語言與旗幟"
 },
 {
  "id": "L22_un_restaurant_gastronomi",
  "lesson": 22,
  "fr": "un restaurant gastronomique / étoilé",
  "zh": "米其林星級餐廳",
  "note": "étoile＝星星 → étoilé＝有星星的"
 },
 {
  "id": "L22_un_ciel_étoilé",
  "lesson": 22,
  "fr": "un ciel étoilé",
  "zh": "滿天星斗的夜空",
  "note": "同一個 étoilé 用在天空"
 },
 {
  "id": "L22_l_armée_de_terre_l_arm",
  "lesson": 22,
  "fr": "l'armée de terre / l'armée de l'air / la marine",
  "zh": "陸軍／空軍／海軍",
  "note": "老師的妹妹是 météorologue dans la marine"
 },
 {
  "id": "L22_ravi_e_de_te_rencontrer",
  "lesson": 22,
  "fr": "ravi(e) de te rencontrer",
  "zh": "很高興認識你",
  "note": "＝Enchanté；ravi＝非常開心"
 },
 {
  "id": "L22_Il_bise_",
  "lesson": 22,
  "fr": "Il bise !",
  "zh": "好冷！（比利時說法）",
  "note": "bise＝寒風"
 },
 {
  "id": "L22_Il_neigeote_",
  "lesson": 22,
  "fr": "Il neigeote !",
  "zh": "下小雪（瑞士、加拿大說法）",
  "note": "⚠️ 法國本土不這樣說，因為雪下得少"
 },
 {
  "id": "L22_Rentre_le_chien_il_va_a",
  "lesson": 22,
  "fr": "Rentre le chien, il va avoir peur.",
  "zh": "把狗帶進來，牠會害怕。",
  "note": "rentrer 這裡是及物「把…帶進來」"
 },
 {
  "id": "L23_un_toit",
  "lesson": 23,
  "fr": "un toit",
  "zh": "屋頂 → 引申「住的地方」",
  "note": "課文標題 comment trouver un toit＝怎麼找到住的地方"
 },
 {
  "id": "L23_l_immeuble",
  "lesson": 23,
  "fr": "l'immeuble",
  "zh": "大樓（整棟）",
  "note": "⚠️ 跟 appartement 差在整棟 vs 一戶：un appartement dans un immeuble"
 },
 {
  "id": "L23_le_studio",
  "lesson": 23,
  "fr": "le studio",
  "zh": "套房（一房到底）",
  "note": "床、廚房全在同一個空間，沒有隔間"
 },
 {
  "id": "L23_le_T1_le_T2",
  "lesson": 23,
  "fr": "le T1 / le T2",
  "zh": "一房／兩房",
  "note": "T＝type、F＝famille；⚠️ 數字不含廚房與衛浴"
 },
 {
  "id": "L23_un_T2_un_séjour_une_",
  "lesson": 23,
  "fr": "un T2 = un séjour + une chambre",
  "zh": "一個客廳＋一個房間",
  "note": "法文數 pièces 不算廚房、不算衛浴——那兩個每間都有"
 },
 {
  "id": "L23_la_résidence_universitai",
  "lesson": 23,
  "fr": "la résidence universitaire",
  "zh": "大學宿舍",
  "note": "課文：法國只有 12% 學生住這裡"
 },
 {
  "id": "L23_le_foyer",
  "lesson": 23,
  "fr": "le foyer",
  "zh": "青年公寓；收容之家",
  "note": "foyer de jeunes travailleurs 收 16–30 歲"
 },
 {
  "id": "L23_Loue_appartement_deux_pi",
  "lesson": 23,
  "fr": "Loue appartement deux pièces.",
  "zh": "出租兩房公寓。",
  "note": "課本廣告原句；裡面其實還有 cuisine、salle de bain、balcon"
 },
 {
  "id": "L23_la_pièce",
  "lesson": 23,
  "fr": "la pièce",
  "zh": "房間（計數單位）",
  "note": "算「幾房」用它：une grande pièce principale"
 },
 {
  "id": "L23_la_salle_d_eau",
  "lesson": 23,
  "fr": "la salle d'eau",
  "zh": "浴室（＝la salle de bain）",
  "note": "兩個字同義，salle de bain 更常用；老師記法：最需要水的那間"
 },
 {
  "id": "L23_une_cuisine_américaine",
  "lesson": 23,
  "fr": "une cuisine américaine",
  "zh": "開放式廚房",
  "note": "對著客廳或飯廳的那種"
 },
 {
  "id": "L23_un_coin_bureau",
  "lesson": 23,
  "fr": "un coin bureau",
  "zh": "書桌角落",
  "note": "coin＝角落"
 },
 {
  "id": "L23_la_véranda",
  "lesson": 23,
  "fr": "la véranda",
  "zh": "玻璃陽光房",
  "note": "在裡面又像在外面，通常有屋頂但看得到外面"
 },
 {
  "id": "L23_la_buanderie",
  "lesson": 23,
  "fr": "la buanderie",
  "zh": "洗衣間",
  "note": "放洗衣機、晾衣服的房間"
 },
 {
  "id": "L23_le_rez_de_chaussée",
  "lesson": 23,
  "fr": "le rez-de-chaussée",
  "zh": "一樓（地面層）",
  "note": "⚠️ 電梯按鈕寫 RDC；chaussée＝路面 → 貼著路面那層"
 },
 {
  "id": "L23_l_étage",
  "lesson": 23,
  "fr": "l'étage",
  "zh": "樓層（樓上）",
  "note": "⚠️ 法文 premier étage＝台灣二樓；au quatrième étage＝台灣五樓"
 },
 {
  "id": "L23_la_cave_le_sous_sol",
  "lesson": 23,
  "fr": "la cave / le sous-sol",
  "zh": "地下室",
  "note": "sol＝地面，sous-sol＝地面之下；電梯上寫 SS1、SS2"
 },
 {
  "id": "L23_le_garage",
  "lesson": 23,
  "fr": "le garage",
  "zh": "車庫",
  "note": "動詞 garer＝停車；⚠️ 有牆有門才叫 garage，露天的叫 un parking"
 },
 {
  "id": "L23_sans_ascenseur",
  "lesson": 23,
  "fr": "sans ascenseur",
  "zh": "沒有電梯",
  "note": "租屋廣告常見，代表要爬樓梯"
 },
 {
  "id": "L23_une_annonce",
  "lesson": 23,
  "fr": "une annonce",
  "zh": "啟事、廣告",
  "note": "任何張貼給人看的都算：annonce de travail（徵人）／annonce de location（招租）"
 },
 {
  "id": "L23_ancien_ne_neuf_neuve",
  "lesson": 23,
  "fr": "ancien(ne) ≠ neuf, neuve",
  "zh": "老舊的 ≠ 全新的",
  "note": "租屋廣告的固定對照組"
 },
 {
  "id": "L23_calme_bruyant_e_",
  "lesson": 23,
  "fr": "calme ≠ bruyant(e)",
  "zh": "安靜的 ≠ 吵的",
  "note": "bruit＝噪音 → bruyant"
 },
 {
  "id": "L23_clair_e_sombre",
  "lesson": 23,
  "fr": "clair(e) ≠ sombre",
  "zh": "明亮的 ≠ 昏暗的",
  "note": "講空間用這組：un studio très clair"
 },
 {
  "id": "L23_clair_foncé",
  "lesson": 23,
  "fr": "clair ≠ foncé",
  "zh": "淺 ≠ 深",
  "note": "講顏色用這組：vert clair（淺綠）／vert foncé（深綠）"
 },
 {
  "id": "L23_l_ombre",
  "lesson": 23,
  "fr": "l'ombre",
  "zh": "影子",
  "note": "mon ombre＝我的影子；sombre 就是「被 ombre 蓋滿」＝暗"
 },
 {
  "id": "L23_disponible",
  "lesson": 23,
  "fr": "disponible",
  "zh": "可入住的、有空的",
  "note": "⚠️ 不是 gratuit（免費）！是英文的 available"
 },
 {
  "id": "L23_équipé_e_",
  "lesson": 23,
  "fr": "équipé(e)",
  "zh": "配備齊全的",
  "note": "une cuisine équipée＝廚房家電都有"
 },
 {
  "id": "L23_meublé_e_",
  "lesson": 23,
  "fr": "meublé(e)",
  "zh": "附家具的",
  "note": "⚠️ 來自 un meuble（家具）"
 },
 {
  "id": "L23_rénové_e_",
  "lesson": 23,
  "fr": "rénové(e)",
  "zh": "翻新的",
  "note": "本來就是住的地方，只是舊了 → 弄新。Magnifique T2 rénové"
 },
 {
  "id": "L23_aménagé_e_",
  "lesson": 23,
  "fr": "aménagé(e)",
  "zh": "改建成可住的",
  "note": "本來不是住的地方（閣樓、農舍）→ 改成能住。同字根：déménager 搬走／le ménage 打掃"
 },
 {
  "id": "L23_la_superficie",
  "lesson": 23,
  "fr": "la superficie",
  "zh": "面積",
  "note": "單位是 le mètre carré (m²)；台灣一坪約 3–4 平方公尺"
 },
 {
  "id": "L23_bon_marché_pas_cher",
  "lesson": 23,
  "fr": "bon marché / pas cher",
  "zh": "便宜的",
  "note": "⚠️ 法文沒有單一個字對應英文 cheap"
 },
 {
  "id": "L23_neuf_nouveau",
  "lesson": 23,
  "fr": "neuf ≠ nouveau",
  "zh": "全新的（沒人用過）≠ 新的（對我而言是新的）",
  "note": "Cette maison neuve（從沒人住過）／le nouvel iPhone（新款，不代表沒人用過）"
 },
 {
  "id": "L23_le_loyer",
  "lesson": 23,
  "fr": "le loyer",
  "zh": "房租",
  "note": "⚠️ 同字根：louer（租）／location（租的房子）／locataire（房客）"
 },
 {
  "id": "L23_les_charges",
  "lesson": 23,
  "fr": "les charges",
  "zh": "管理費（水電網等雜費）",
  "note": "⚠️ charges comprises＝含雜費，租屋廣告必看的一句"
 },
 {
  "id": "L23_les_frais",
  "lesson": 23,
  "fr": "les frais",
  "zh": "費用",
  "note": "⚠️ 一字兩義：frais 當形容詞是「新鮮的」（les fruits frais）"
 },
 {
  "id": "L23_l_abonnement_à_Internet",
  "lesson": 23,
  "fr": "l'abonnement à Internet",
  "zh": "網路月租",
  "note": "abonnement＝訂閱、月租"
 },
 {
  "id": "L23_l_assurance",
  "lesson": 23,
  "fr": "l'assurance",
  "zh": "保險",
  "note": "法國租屋強制要保"
 },
 {
  "id": "L23_le_chauffage",
  "lesson": 23,
  "fr": "le chauffage",
  "zh": "暖氣",
  "note": "⚠️ 來自 chaud（熱）／chauffer（加熱）"
 },
 {
  "id": "L23_un_ménage",
  "lesson": 23,
  "fr": "un ménage",
  "zh": "一戶人家",
  "note": "⚠️ 同一個字：faire le ménage＝打掃（第10課）；un ménage＝一戶人家"
 },
 {
  "id": "L23_580_par_mois_charges_c",
  "lesson": 23,
  "fr": "580 € par mois charges comprises.",
  "zh": "每月 580 歐，含水電網等雜費。",
  "note": "comprendre 除了「理解」還有「包含」"
 },
 {
  "id": "L23_le_la_propriétaire",
  "lesson": 23,
  "fr": "le / la propriétaire",
  "zh": "房東（產權人）",
  "note": "propriété＝財產"
 },
 {
  "id": "L23_le_la_locataire",
  "lesson": 23,
  "fr": "le / la locataire",
  "zh": "房客",
  "note": "⚠️ location 是「租的那個房子」，locataire 是「租的那個人」"
 },
 {
  "id": "L23_la_colocation",
  "lesson": 23,
  "fr": "la colocation",
  "zh": "合租",
  "note": "大家一起租同一戶，每個人付自己那份，地位平等"
 },
 {
  "id": "L23_le_la_colocataire",
  "lesson": 23,
  "fr": "le / la colocataire",
  "zh": "室友",
  "note": "課文：可能是朋友，也可能是完全不認識的人"
 },
 {
  "id": "L23_la_cohabitation_intergén",
  "lesson": 23,
  "fr": "la cohabitation intergénérationnelle",
  "zh": "（跨世代）同住",
  "note": "⚠️ 你住進別人的家；inter＝之間、génération＝世代"
 },
 {
  "id": "L23_vivre_seul_e_en_coupl",
  "lesson": 23,
  "fr": "vivre seul(e) / en couple / en colocation",
  "zh": "獨居／跟伴侶住／合租",
  "note": "課文開頭的三種統計分類"
 },
 {
  "id": "L23_une_chambre_gratuite_ou_",
  "lesson": 23,
  "fr": "une chambre gratuite ou à faible loyer",
  "zh": "免費或低租金的房間",
  "note": "⚠️ faible 本義是「虛弱」，這裡是「低」"
 },
 {
  "id": "L23_J_habite_dans_une_maison",
  "lesson": 23,
  "fr": "J'habite dans une maison qui est grande.",
  "zh": "我住在一間很大的房子。",
  "note": "qui 代替主詞，後面直接接動詞（= La maison est grande.）"
 },
 {
  "id": "L23_Je_vis_dans_une_maison_q",
  "lesson": 23,
  "fr": "Je vis dans une maison que j'aime beaucoup.",
  "zh": "我住在一間我很喜歡的房子。",
  "note": "que 代替直接受詞，後面先出現新主詞（= J'aime beaucoup la maison.）"
 },
 {
  "id": "L23_Je_loue_la_maison_où_j_h",
  "lesson": 23,
  "fr": "Je loue la maison où j'habite.",
  "zh": "我租我住的那間房子。",
  "note": "où 代替地點補語"
 },
 {
  "id": "L23_qu_il_qu_elle_qu_on",
  "lesson": 23,
  "fr": "qu'il / qu'elle / qu'on",
  "zh": "que 在母音前的縮寫",
  "note": "⚠️ qui 永遠不縮寫；唸起來 qu'il [kil] vs qui [ki]"
 },
 {
  "id": "L23_le_jour_où_nous_nous_som",
  "lesson": 23,
  "fr": "le jour où nous nous sommes rencontrés",
  "zh": "我們相遇的那一天",
  "note": "où 也可以接時間；⚠️ quand 不是關係代名詞"
 },
 {
  "id": "L23_des_offres_qui_mettent_e",
  "lesson": 23,
  "fr": "des offres qui mettent en contact propriétaires et futurs locataires",
  "zh": "把房東和未來房客牽上線的訊息",
  "note": "qui 後面直接是動詞 mettent"
 },
 {
  "id": "L23_des_personnes_que_vous_n",
  "lesson": 23,
  "fr": "des personnes que vous ne connaissez pas",
  "zh": "你不認識的那些人",
  "note": "que 後面先出現主詞 vous"
 },
 {
  "id": "L23_Je_loue_un_studio_qui_es",
  "lesson": 23,
  "fr": "Je loue un studio qui est dans une ferme.",
  "zh": "我租一間在農場裡的套房。",
  "note": "後面是動詞 est → qui"
 },
 {
  "id": "L23_Le_salon_est_la_pièce_qu",
  "lesson": 23,
  "fr": "Le salon est la pièce que je préfère.",
  "zh": "客廳是我最喜歡的房間。",
  "note": "⚠️ 是 que 不是 où：英文是 which I prefer，不是 where I prefer"
 },
 {
  "id": "L23_Les_résidences_universit",
  "lesson": 23,
  "fr": "Les résidences universitaires sont des lieux où on trouve beaucoup d'étudiants.",
  "zh": "大學宿舍是能找到很多學生的地方。",
  "note": "lieux＝地點 → où"
 },
 {
  "id": "L23_Les_colocataires_sont_de",
  "lesson": 23,
  "fr": "Les colocataires sont des personnes qui partagent un appartement.",
  "zh": "室友是分租同一間公寓的人。",
  "note": "後面是動詞 partagent → qui"
 },
 {
  "id": "L23_Voici_la_chambre_où_je_d",
  "lesson": 23,
  "fr": "Voici la chambre où je dors.",
  "zh": "這就是我睡的房間。",
  "note": "拆回兩句：Je dors dans la chambre → 介詞＋地點 → où"
 },
 {
  "id": "L23_Il_vit_dans_un_foyer_qu_",
  "lesson": 23,
  "fr": "Il vit dans un foyer qu'il aime beaucoup.",
  "zh": "他住在一間他很喜歡的青年公寓。",
  "note": "que + il → qu'il（縮寫）"
 },
 {
  "id": "L23_Mon_propriétaire_est_un_",
  "lesson": 23,
  "fr": "Mon propriétaire est un homme que j'aime beaucoup.",
  "zh": "我房東是個我很喜歡的人。",
  "note": "J'aime beaucoup mon propriétaire → 受詞 → que"
 },
 {
  "id": "L23_Ma_s_ur_vit_dans_un_stud",
  "lesson": 23,
  "fr": "Ma sœur vit dans un studio que mes parents ont acheté l'année dernière.",
  "zh": "我姊住在一間我爸媽去年買的套房。",
  "note": "⚠️ 買的是那間房（受詞）→ que，不是 où"
 },
 {
  "id": "L23_un_bel_immeuble_ancien",
  "lesson": 23,
  "fr": "un bel immeuble ancien",
  "zh": "一棟漂亮的老大樓",
  "note": "母音前 beau → bel；發音跟 belle 一樣，拼字是陽性"
 },
 {
  "id": "L23_le_nouvel_iPhone",
  "lesson": 23,
  "fr": "le nouvel iPhone",
  "zh": "新款 iPhone",
  "note": "母音前 nouveau → nouvel"
 },
 {
  "id": "L23_un_vieil_appartement",
  "lesson": 23,
  "fr": "un vieil appartement",
  "zh": "一間老公寓",
  "note": "母音前 vieux → vieil"
 },
 {
  "id": "L23_des_bons_plans",
  "lesson": 23,
  "fr": "des bons plans",
  "zh": "好門路、優惠情報",
  "note": "課文：找便宜租屋的門路"
 },
 {
  "id": "L23_mettre_en_contact",
  "lesson": 23,
  "fr": "mettre en contact",
  "zh": "牽線、讓雙方接上頭",
  "note": "des offres qui mettent en contact propriétaires et locataires"
 },
 {
  "id": "L23_à_l_extérieur_de_la_vill",
  "lesson": 23,
  "fr": "à l'extérieur de la ville",
  "zh": "在市區外面",
  "note": "課文：往市區外面找比較便宜"
 },
 {
  "id": "L23_en_échange_de",
  "lesson": 23,
  "fr": "en échange de",
  "zh": "作為交換",
  "note": "en échange de votre présence＝交換條件是你人在那裡"
 },
 {
  "id": "L23_le_courrier",
  "lesson": 23,
  "fr": "le courrier",
  "zh": "信件（實體的）",
  "note": "s'occuper du courrier＝處理信件"
 },
 {
  "id": "L23_s_occuper_de",
  "lesson": 23,
  "fr": "s'occuper de",
  "zh": "處理、照顧",
  "note": "s'occuper des plantes＝照顧植物"
 },
 {
  "id": "L23_Studio_de_33_m_à_louer_",
  "lesson": 23,
  "fr": "Studio de 33 m² à louer dans un quartier calme.",
  "zh": "33 平方公尺套房出租，位於安靜的社區。",
  "note": "廣告 ⓐ"
 },
 {
  "id": "L23_Aménagé_dans_un_ancien_g",
  "lesson": 23,
  "fr": "Aménagé dans un ancien grenier, au quatrième étage sans ascenseur.",
  "zh": "由舊閣樓改建，位於（法式）四樓、沒有電梯。",
  "note": "廣告 ⓐ；quatrième étage＝台灣五樓"
 },
 {
  "id": "L23_Il_comprend_une_chambre_",
  "lesson": 23,
  "fr": "Il comprend une chambre avec un coin bureau, un séjour et un balcon.",
  "zh": "它包含一間附書桌角的臥室、一個客廳和一個陽台。",
  "note": "⚠️ comprendre 這裡是「包含」不是「理解」"
 },
 {
  "id": "L23_Située_à_proximité_du_po",
  "lesson": 23,
  "fr": "Située à proximité du port, cette maison neuve propose 18 chambres meublées.",
  "zh": "位於港口附近，這棟全新的房子提供 18 間附家具的房間。",
  "note": "à proximité de＝在…附近"
 },
 {
  "id": "L23_les_espaces_communs",
  "lesson": 23,
  "fr": "les espaces communs",
  "zh": "公共空間",
  "note": "coliving 的公共廚房、客廳、花園"
 },
 {
  "id": "L23_Ça_se_passe_bien_Ça_s",
  "lesson": 23,
  "fr": "Ça se passe bien. / Ça se passe mal.",
  "zh": "（事情）進行得順利／很糟。",
  "note": "🎙課文也用了 une colocation qui se passe bien"
 },
 {
  "id": "L23_Aujourd_hui_ça_va_mieux",
  "lesson": 23,
  "fr": "Aujourd'hui, ça va mieux.",
  "zh": "今天好一點了。",
  "note": "🎙mieux＝比較好（bien 的比較級）"
 },
 {
  "id": "L23_Est_ce_que_tu_trouves_qu",
  "lesson": 23,
  "fr": "Est-ce que tu trouves que ta maison est confortable ?",
  "zh": "你覺得你家舒適嗎？",
  "note": "🎙trouver que＝覺得（比 penser que 更口語）"
 },
 {
  "id": "L23_Je_viens_de_lire_cette_a",
  "lesson": 23,
  "fr": "Je viens de lire cette annonce.",
  "zh": "我剛讀了這則廣告。",
  "note": "🎙venir de＋原形＝剛剛做完（第20課 passé récent）"
 },
 {
  "id": "L23_Je_ne_les_connaissais_pa",
  "lesson": 23,
  "fr": "Je ne les connaissais pas, mais ils sont devenus des amis.",
  "zh": "我本來不認識他們，但後來變成朋友了。",
  "note": "🎙devenir 用 être 當助動詞（跟 venir 同家族），分詞跟主詞一致：ils sont devenu<b>s</b>。⚠️ 老師課堂原話是「c'est devenu des amis」——口語裡 c'est 接複數極常見，但那是口語中和，寫出來會被改。依來源優先序（標準法文＞課本＞逐字稿）採標準式。"
 },
 {
  "id": "L23_C_est_le_seul_problème_",
  "lesson": 23,
  "fr": "C'est le seul problème.",
  "zh": "那是唯一的問題。",
  "note": "🎙seul＝唯一的（放名詞前）"
 },
 {
  "id": "L23_Tu_es_l_étudiant_que_je_",
  "lesson": 23,
  "fr": "Tu es l'étudiant que je préfère.",
  "zh": "你是我最喜歡的學生。",
  "note": "🎙老師示範 que 的日常用法，說法國人一天講很多次"
 },
 {
  "id": "L23_Ça_c_est_l_endroit_où_j",
  "lesson": 23,
  "fr": "Ça, c'est l'endroit où j'habite.",
  "zh": "這就是我住的地方。",
  "note": "🎙endroit＝地方（跟 lieu 同義，更口語）"
 },
 {
  "id": "L23_On_n_a_pas_besoin_d_appr",
  "lesson": 23,
  "fr": "On n'a pas besoin d'apprendre ça, on va juste lire.",
  "zh": "這個不用背，我們只要讀過去就好。",
  "note": "🎙老師篩選重點時的固定說法"
 },
 {
  "id": "L24_une_épreuve",
  "lesson": 24,
  "fr": "une épreuve",
  "zh": "一場考試、一個測驗項目",
  "note": "⚠️ 不是「經驗」（那是 expérience）。DELF 有四場 épreuves"
 },
 {
  "id": "L24_la_compréhension_écrite",
  "lesson": 24,
  "fr": "la compréhension écrite",
  "zh": "閱讀理解",
  "note": "compréhension＝理解／production＝產出；écrite＝書面／orale＝口語"
 },
 {
  "id": "L24_la_production_orale",
  "lesson": 24,
  "fr": "la production orale",
  "zh": "口說產出",
  "note": "四場考試之一"
 },
 {
  "id": "L24_Lisez_d_abord_les_questi",
  "lesson": 24,
  "fr": "Lisez d'abord les questions.",
  "zh": "先讀題目。",
  "note": "⭐⭐⭐ 老師的第一鐵律：先看題目才知道要去文件哪裡找"
 },
 {
  "id": "L24_Entourez_tous_les_chiffr",
  "lesson": 24,
  "fr": "Entourez tous les chiffres.",
  "zh": "把所有數字圈起來。",
  "note": "找資訊題全靠數字：heure／âge／tarif／date"
 },
 {
  "id": "L24_Repérez_les_mots_clés_",
  "lesson": 24,
  "fr": "Repérez les mots-clés.",
  "zh": "找出關鍵字。",
  "note": "每份文件只抓三個：什麼活動／什麼時候／叫什麼名字"
 },
 {
  "id": "L24_Essayez_de_comprendre_gr",
  "lesson": 24,
  "fr": "Essayez de comprendre grâce aux autres mots.",
  "zh": "試著靠其他字去理解。",
  "note": "課本原句前半：Si vous ne connaissez pas un mot, ne vous inquiétez pas"
 },
 {
  "id": "L24_grâce_à",
  "lesson": 24,
  "fr": "grâce à",
  "zh": "多虧了、靠著",
  "note": "grâce aux autres mots＝靠旁邊的字"
 },
 {
  "id": "L24_Éliminez_ce_qui_est_sûre",
  "lesson": 24,
  "fr": "Éliminez ce qui est sûrement faux.",
  "zh": "先把確定不是的刪掉。",
  "note": "配對題文件數跟人數不一樣，一定有用不到的 → 刪去法"
 },
 {
  "id": "L24_Faire_des_associations_e",
  "lesson": 24,
  "fr": "Faire des associations entre les documents.",
  "zh": "在不同文件之間建立連結。",
  "note": "課本 PRÊT POUR L'EXAMEN：配對是比較出來的，不是一份一份獨立判斷"
 },
 {
  "id": "L24_entourer",
  "lesson": 24,
  "fr": "entourer",
  "zh": "圈起來",
  "note": "⚠️ 來自 tour（圈、繞一圈）→ 畫一圈把它圍住"
 },
 {
  "id": "L24_repérer",
  "lesson": 24,
  "fr": "repérer",
  "zh": "找出、定位",
  "note": "⚠️ 不是 réparer（修理）。在一堆東西裡把它認出來"
 },
 {
  "id": "L24_associer_A_à_B",
  "lesson": 24,
  "fr": "associer A à B",
  "zh": "把 A 跟 B 配對",
  "note": "配對題的固定指令：Associez chaque document à la personne correspondante"
 },
 {
  "id": "L24_cocher",
  "lesson": 24,
  "fr": "cocher",
  "zh": "打勾",
  "note": "新版 DELF A2 閱讀全部是打勾的選擇題"
 },
 {
  "id": "L24_Complétez_le_tableau_",
  "lesson": 24,
  "fr": "Complétez le tableau.",
  "zh": "請填表。",
  "note": "le tableau＝表格（也是「畫作」「黑板」）"
 },
 {
  "id": "L24_Observez_les_documents_",
  "lesson": 24,
  "fr": "Observez les documents.",
  "zh": "請看這些文件。",
  "note": "用在圖表、時刻表這種要用看的文件"
 },
 {
  "id": "L24_s_entraîner",
  "lesson": 24,
  "fr": "s'entraîner",
  "zh": "訓練、操練",
  "note": "課本章名。同字根 un entraîneur＝教練"
 },
 {
  "id": "L24_se_préparer",
  "lesson": 24,
  "fr": "se préparer",
  "zh": "準備",
  "note": "⚠️ 跟 s'entraîner 分工：préparer 是學方法，entraîner 是實際下去練"
 },
 {
  "id": "L24_treize_heures_quarante_c",
  "lesson": 24,
  "fr": "treize heures quarante-cinq",
  "zh": "13:45（官方說法）",
  "note": "考卷、電視表、車票用這套：24 小時制直接唸數字"
 },
 {
  "id": "L24_deux_heures_moins_le_qua",
  "lesson": 24,
  "fr": "deux heures moins le quart",
  "zh": "差一刻兩點（＝13:45）",
  "note": "⚠️ le quart＝15分鐘。口語版說法"
 },
 {
  "id": "L24_une_heure_et_demie",
  "lesson": 24,
  "fr": "une heure et demie",
  "zh": "一點半",
  "note": "⚠️⚠️ 老師：到半點就不能用 moins，一律 et demie"
 },
 {
  "id": "L24_deux_heures_et_quart",
  "lesson": 24,
  "fr": "deux heures et quart",
  "zh": "兩點十五分",
  "note": "過半之前用 et（et quart／et demie），過半之後才改 moins"
 },
 {
  "id": "L24_à_partir_de",
  "lesson": 24,
  "fr": "à partir de",
  "zh": "從…起（起跳）",
  "note": "⚠️ à partir de 8 ans＝8 歲以上；à partir de 899 €＝899 歐起"
 },
 {
  "id": "L24_par_an_par_mois_par_",
  "lesson": 24,
  "fr": "par an / par mois / par trimestre",
  "zh": "每年／每月／每季",
  "note": "⭐ 比價前一定要換成同一個單位"
 },
 {
  "id": "L24_un_trimestre",
  "lesson": 24,
  "fr": "un trimestre",
  "zh": "一季（三個月）",
  "note": "tri-＝三 → 一年四個。⚠️ 但法國的學校一年只跑三個 trimestre"
 },
 {
  "id": "L24_un_semestre",
  "lesson": 24,
  "fr": "un semestre",
  "zh": "一學期（半年）",
  "note": "semi-＝半 → 一年兩個。台灣的學校是這種"
 },
 {
  "id": "L24_le_moins_cher",
  "lesson": 24,
  "fr": "le moins cher",
  "zh": "最便宜的",
  "note": "⭐ 廣告題必考：Quel est le séjour le moins cher ?"
 },
 {
  "id": "L24_tout_compris",
  "lesson": 24,
  "fr": "tout compris",
  "zh": "全部包含",
  "note": "跟第23課的 charges comprises 同一個 comprendre＝包含"
 },
 {
  "id": "L24_hors_transport",
  "lesson": 24,
  "fr": "hors transport",
  "zh": "不含交通",
  "note": "⚠️ hors＝在…之外。跟 tout compris 相反"
 },
 {
  "id": "L24_cent_quatre_vingts",
  "lesson": 24,
  "fr": "cent quatre-vingts",
  "zh": "180",
  "note": "⚠️ 100 是 cent，<b>不說 un cent</b>（mille 也一樣不加 un）"
 },
 {
  "id": "L24_la_chaîne",
  "lesson": 24,
  "fr": "la chaîne",
  "zh": "頻道",
  "note": "⚠️ 也是「鏈子」。Quelle chaîne propose… ?＝哪一台有…"
 },
 {
  "id": "L24_un_téléfilm",
  "lesson": 24,
  "fr": "un téléfilm",
  "zh": "電視電影",
  "note": "為電視拍的單集電影，跟 série（影集）不同"
 },
 {
  "id": "L24_un_magazine_littéraire",
  "lesson": 24,
  "fr": "un magazine littéraire",
  "zh": "文學節目",
  "note": "⚠️ magazine 在節目表裡是「專題節目」不是雜誌"
 },
 {
  "id": "L24_proposer",
  "lesson": 24,
  "fr": "proposer",
  "zh": "提供（讓人選）",
  "note": "⭐ 把選項擺出來讓對方挑，跟英文 propose 一樣"
 },
 {
  "id": "L24_la_patinoire",
  "lesson": 24,
  "fr": "la patinoire",
  "zh": "溜冰場",
  "note": "⚠️ 今天答錯的那題。patin（冰刀）→ patiner → patinoire"
 },
 {
  "id": "L24_chausser_ses_patins",
  "lesson": 24,
  "fr": "chausser ses patins",
  "zh": "穿上冰刀鞋",
  "note": "chausser＝穿（鞋）；la chaussure＝鞋子"
 },
 {
  "id": "L24_glisser",
  "lesson": 24,
  "fr": "glisser",
  "zh": "滑",
  "note": "⭐ 判斷「冬季運動 les sports d'hiver」的關鍵字"
 },
 {
  "id": "L24_les_sports_d_hiver",
  "lesson": 24,
  "fr": "les sports d'hiver",
  "zh": "冬季運動",
  "note": "⭐ 配對題的分類詞"
 },
 {
  "id": "L24_l_escalade",
  "lesson": 24,
  "fr": "l'escalade",
  "zh": "攀岩",
  "note": "⭐ 對應「grimper（爬）」——配對題就是找對得上的那個字"
 },
 {
  "id": "L24_grimper",
  "lesson": 24,
  "fr": "grimper",
  "zh": "攀爬",
  "note": "Peter adore la montagne et grimper → 對上 escalade"
 },
 {
  "id": "L24_sans_corde_une_paroi_",
  "lesson": 24,
  "fr": "sans corde / une paroi / un tapis",
  "zh": "不用繩子／岩壁／墊子",
  "note": "三個字湊起來就知道是室內抱石攀岩"
 },
 {
  "id": "L24_la_randonnée",
  "lesson": 24,
  "fr": "la randonnée",
  "zh": "健行",
  "note": "可以在山上也可以在鄉間：randonnée dans la campagne"
 },
 {
  "id": "L24_le_vélodrome",
  "lesson": 24,
  "fr": "le vélodrome",
  "zh": "自行車場",
  "note": "-drome＝場地（跟 aérodrome 同構）"
 },
 {
  "id": "L24_se_déplacer_à_vélo",
  "lesson": 24,
  "fr": "se déplacer à vélo",
  "zh": "騎腳踏車移動",
  "note": "Manuel se déplace toujours à vélo＝他到哪都騎車"
 },
 {
  "id": "L24_foncer",
  "lesson": 24,
  "fr": "foncer",
  "zh": "衝、飆",
  "note": "Foncez au vélodrome !＝衝去自行車場吧！"
 },
 {
  "id": "L24_les_sensations_fortes",
  "lesson": 24,
  "fr": "les sensations fortes",
  "zh": "強烈刺激",
  "note": "⭐ 廣告在講刺激型運動的固定說法"
 },
 {
  "id": "L24_nager_en_extérieur",
  "lesson": 24,
  "fr": "nager en extérieur",
  "zh": "在戶外游泳",
  "note": "⭐ 對應 rivières et lacs（野泳），不是泳池"
 },
 {
  "id": "L24_les_sports_automobiles",
  "lesson": 24,
  "fr": "les sports automobiles",
  "zh": "賽車運動",
  "note": "automobile＝汽車（moto 才是機車）"
 },
 {
  "id": "L24_accueillir",
  "lesson": 24,
  "fr": "accueillir",
  "zh": "容納、接待",
  "note": "⭐ peut accueillir plus de 20 personnes＝人數多的關鍵字。同字根 l'accueil＝櫃台"
 },
 {
  "id": "L24_une_cuisine_régionale",
  "lesson": 24,
  "fr": "une cuisine régionale",
  "zh": "地方菜",
  "note": "對照 des plats étrangers（外國菜）"
 },
 {
  "id": "L24_des_plats_étrangers",
  "lesson": 24,
  "fr": "des plats étrangers",
  "zh": "外國菜",
  "note": "跟 du monde entier（全世界的）指同一件事"
 },
 {
  "id": "L24_le_monde_entier",
  "lesson": 24,
  "fr": "le monde entier",
  "zh": "全世界",
  "note": "⚠️ 別跟 tout le monde（大家、每個人）搞混"
 },
 {
  "id": "L24_à_base_de_viande",
  "lesson": 24,
  "fr": "à base de viande",
  "zh": "以肉為基底的",
  "note": "⭐ 素食者那題的排除線索：看到 viande 直接刪掉"
 },
 {
  "id": "L24_végétarien_ne_",
  "lesson": 24,
  "fr": "végétarien(ne)",
  "zh": "素食的（人）"
 },
 {
  "id": "L24_la_cuisine_méditerranéen",
  "lesson": 24,
  "fr": "la cuisine méditerranéenne",
  "zh": "地中海料理",
  "note": "la Méditerranée＝地中海"
 },
 {
  "id": "L24_assister_à_un_spectacle",
  "lesson": 24,
  "fr": "assister à un spectacle",
  "zh": "觀賞表演",
  "note": "un spectacle de danse＝舞蹈表演"
 },
 {
  "id": "L24_chaleureux_chaleureuse",
  "lesson": 24,
  "fr": "chaleureux / chaleureuse",
  "zh": "熱情的、溫馨的",
  "note": "來自 chaleur（熱，第22課）→ 形容氣氛"
 },
 {
  "id": "L24_en_plein_centre_ville",
  "lesson": 24,
  "fr": "en plein centre-ville",
  "zh": "就在市中心",
  "note": "en plein＝正在…的正中央（en pleine nature＝在大自然裡）"
 },
 {
  "id": "L24_un_lieu_pour_goûter_avec",
  "lesson": 24,
  "fr": "un lieu pour goûter avec ses enfants",
  "zh": "可以帶小孩吃下午茶的地方",
  "note": "⚠️ 這裡的 goûter 是下午茶不是品嘗——判斷靠 avec ses enfants"
 },
 {
  "id": "L24_un_séjour",
  "lesson": 24,
  "fr": "un séjour",
  "zh": "行程、一段停留",
  "note": "⚠️ 同字兩義：第23課的 le séjour 是「客廳」"
 },
 {
  "id": "L24_Départ_possible_du_21_02",
  "lesson": 24,
  "fr": "Départ possible du 21/02 au 13/03.",
  "zh": "可出發日期：2/21～3/13。",
  "note": "⭐ 「你某段時間有空能選哪個」就是在考這一行"
 },
 {
  "id": "L24_les_raquettes_à_neige",
  "lesson": 24,
  "fr": "les raquettes à neige",
  "zh": "雪鞋",
  "note": "raquette 也是球拍——形狀像所以共用一個字"
 },
 {
  "id": "L24_le_ski_de_randonnée_nord",
  "lesson": 24,
  "fr": "le ski de randonnée nordique",
  "zh": "北歐式越野滑雪",
  "note": "⭐ 「想滑雪」那題的唯一線索"
 },
 {
  "id": "L24_les_chiens_de_traîneau",
  "lesson": 24,
  "fr": "les chiens de traîneau",
  "zh": "狗拉雪橇"
 },
 {
  "id": "L24_l_intensité_physique",
  "lesson": 24,
  "fr": "l'intensité physique",
  "zh": "體力強度",
  "note": "廣告用方格數表示"
 },
 {
  "id": "L24_un_film_historique",
  "lesson": 24,
  "fr": "un film historique",
  "zh": "歷史片",
  "note": "其他類型：une comédie（喜劇）、un drame（劇情片）"
 },
 {
  "id": "L24_réalisé_par_",
  "lesson": 24,
  "fr": "réalisé par…",
  "zh": "由…執導",
  "note": "le réalisateur＝導演；Avec… 後面接演員"
 },
 {
  "id": "L24_une_visite_guidée",
  "lesson": 24,
  "fr": "une visite guidée",
  "zh": "導覽參觀",
  "note": "visite guidée en français＝法語導覽"
 },
 {
  "id": "L24_l_inscription_obligatoir",
  "lesson": 24,
  "fr": "l'inscription obligatoire",
  "zh": "必須報名",
  "note": "s'inscrire＝報名；obligatoire＝強制的。à l'accueil＝在櫃台"
 },
 {
  "id": "L24_la_guerre",
  "lesson": 24,
  "fr": "la guerre",
  "zh": "戰爭",
  "note": "⚠️ 今天問過。C'est la guerre.＝那是戰爭時期"
 },
 {
  "id": "L24_un_général_l_armée",
  "lesson": 24,
  "fr": "un général / l'armée",
  "zh": "將軍／軍隊",
  "note": "De Gaulle 是 jeune général"
 },
 {
  "id": "L24_les_coulisses",
  "lesson": 24,
  "fr": "les coulisses",
  "zh": "幕後",
  "note": "vivre les coulisses＝體驗幕後"
 },
 {
  "id": "L24_les_artisans",
  "lesson": 24,
  "fr": "les artisans",
  "zh": "職人、手工業者",
  "note": "Parcours gourmand 那份文件的關鍵字"
 },
 {
  "id": "L24_un_stage_professionnel",
  "lesson": 24,
  "fr": "un stage professionnel",
  "zh": "實習",
  "note": "faire un stage＝去實習；un(e) stagiaire＝實習生"
 },
 {
  "id": "L24_une_exposition",
  "lesson": 24,
  "fr": "une exposition",
  "zh": "展覽",
  "note": "⭐ 選項會寫成 musée（博物館）"
 },
 {
  "id": "L24_Comment_vas_tu_",
  "lesson": 24,
  "fr": "Comment vas-tu ?",
  "zh": "你好嗎？",
  "note": "⭐ 私人信件的開場固定句，另一句是 J'espère que tu vas bien"
 },
 {
  "id": "L24_Bises_Je_t_embrasse",
  "lesson": 24,
  "fr": "Bises / Je t'embrasse",
  "zh": "親親（信末問候）",
  "note": "⭐ 熟人之間的結尾固定句，正式信不能用"
 },
 {
  "id": "L24_Vous_ne_devez_pas_faire_",
  "lesson": 24,
  "fr": "Vous ne devez pas faire d'erreurs.",
  "zh": "你不能出錯。",
  "note": "🎙老師講這場考試的標準：資訊都在紙上，要全對"
 },
 {
  "id": "L24_On_peut_sauter_et_reveni",
  "lesson": 24,
  "fr": "On peut sauter et revenir après.",
  "zh": "可以先跳過，等一下再回來。",
  "note": "🎙卡住時的正確動作——不要停在同一題"
 },
 {
  "id": "L24_Il_faut_continuer_c_est",
  "lesson": 24,
  "fr": "Il faut continuer, c'est normal d'oublier.",
  "zh": "要繼續下去，會忘記是正常的。",
  "note": "🎙學得快就一直有新字進來，忘記不是退步"
 },
 {
  "id": "L24_Je_peux_t_envoyer_ce_liv",
  "lesson": 24,
  "fr": "Je peux t'envoyer ce livre aussi.",
  "zh": "我也可以把這本書寄給你。",
  "note": "🎙envoyer＝寄送"
 },
 {
  "id": "L25_moins_que_aussi_",
  "lesson": 25,
  "fr": "moins ... que / aussi ... que / plus ... que",
  "zh": "比較級三式（配副詞與形容詞）",
  "note": "⭐ 形容詞副詞夾在中間：moins grande que"
 },
 {
  "id": "L25_autant_que",
  "lesson": 25,
  "fr": "autant que",
  "zh": "一樣多（配動詞）",
  "note": "⚠️ 動詞的同等用 autant，不能用 aussi"
 },
 {
  "id": "L25_autant_de_que",
  "lesson": 25,
  "fr": "autant de ... que",
  "zh": "一樣多的…（配名詞）",
  "note": "⚠️ 名詞前一定要加 de。Il y a autant de chambres que…"
 },
 {
  "id": "L25_plus_de_moins_de",
  "lesson": 25,
  "fr": "plus de / moins de",
  "zh": "更多的／更少的（配名詞）",
  "note": "⚠️ 名詞比較都要 de，跟 beaucoup de 同一條規則"
 },
 {
  "id": "L25_meilleur_e_",
  "lesson": 25,
  "fr": "meilleur(e)",
  "zh": "更好的（bon 的優等）",
  "note": "⛔ 不是 plus bon。形容詞，要配合性數"
 },
 {
  "id": "L25_mieux",
  "lesson": 25,
  "fr": "mieux",
  "zh": "更好地（bien 的優等）",
  "note": "⛔ 不是 plus bien。副詞，不變。J'aime mieux ce quartier"
 },
 {
  "id": "L25_pire",
  "lesson": 25,
  "fr": "pire",
  "zh": "更糟的（mauvais / mal 的優等）",
  "note": "也可以說 plus mauvais／plus mal，兩個都通"
 },
 {
  "id": "L25_Tant_pis_",
  "lesson": 25,
  "fr": "Tant pis !",
  "zh": "算了！",
  "note": "⭐ 古比較級 pis 唯一活下來的地方"
 },
 {
  "id": "L25_Je_me_sens_bien_",
  "lesson": 25,
  "fr": "Je me sens bien.",
  "zh": "我感覺很好。",
  "note": "⛔ 不能說 je me sens bon。講感覺一律 bien"
 },
 {
  "id": "L25_J_aime_bien_le_foot_",
  "lesson": 25,
  "fr": "J'aime bien le foot.",
  "zh": "我還蠻喜歡足球的。",
  "note": "⚠️ 加 bien 反而變弱：j'aime bien ＜ j'aime ＜ j'aime beaucoup"
 },
 {
  "id": "L25_Si_je_veux_lire_je_vais",
  "lesson": 25,
  "fr": "Si je veux lire, je vais à la bibliothèque.",
  "zh": "如果我想看書，我就去圖書館。",
  "note": "⭐ si ＋ 現在式 ＋ 現在式（陳述常態）"
 },
 {
  "id": "L25_Si_tu_es_malade_va_à_la",
  "lesson": 25,
  "fr": "Si tu es malade, va à la pharmacie !",
  "zh": "如果你不舒服，就去藥局！",
  "note": "⭐ si ＋ 現在式 ＋ 命令式（語氣更強）"
 },
 {
  "id": "L25_S_il_pleut_on_peut_alle",
  "lesson": 25,
  "fr": "S'il pleut, on peut aller au Centre de la BD.",
  "zh": "如果下雨，我們可以去漫畫中心。",
  "note": "⚠️ si ＋ il → s'il。BD＝bande dessinée＝漫畫"
 },
 {
  "id": "L25_Si_on_part_vivre_sur_une",
  "lesson": 25,
  "fr": "Si on part vivre sur une île déserte…",
  "zh": "如果我們去荒島生活…",
  "note": "⚠️⚠️ si on 不縮寫——只有 il／ils 前面縮"
 },
 {
  "id": "L25_le_canapé_le_sofa_le",
  "lesson": 25,
  "fr": "le canapé = le sofa = le divan",
  "zh": "沙發",
  "note": "⭐ 三個同義，canapé 最常用"
 },
 {
  "id": "L25_le_canapé_lit",
  "lesson": 25,
  "fr": "le canapé-lit",
  "zh": "沙發床",
  "note": "小房子很實用"
 },
 {
  "id": "L25_la_chaise",
  "lesson": 25,
  "fr": "la chaise",
  "zh": "椅子"
 },
 {
  "id": "L25_l_étagère",
  "lesson": 25,
  "fr": "l'étagère",
  "zh": "層架、書架",
  "note": "⚠️ 來自 étage（樓層）——架子有很多層"
 },
 {
  "id": "L25_le_lit_une_place_deux",
  "lesson": 25,
  "fr": "le lit (une place / deux places)",
  "zh": "床（單人／雙人）",
  "note": "⚠️ 用 place 算，不是 personne"
 },
 {
  "id": "L25_le_placard",
  "lesson": 25,
  "fr": "le placard",
  "zh": "櫥櫃、壁櫃"
 },
 {
  "id": "L25_les_rangements",
  "lesson": 25,
  "fr": "les rangements",
  "zh": "收納空間（統稱）",
  "note": "來自 ranger（收拾）"
 },
 {
  "id": "L25_la_table_basse",
  "lesson": 25,
  "fr": "la table basse",
  "zh": "茶几",
  "note": "basse＝矮的"
 },
 {
  "id": "L25_la_table_de_chevet",
  "lesson": 25,
  "fr": "la table de chevet",
  "zh": "床頭櫃",
  "note": "le chevet＝床頭"
 },
 {
  "id": "L25_être_au_chevet_de_quelqu",
  "lesson": 25,
  "fr": "être au chevet de quelqu'un",
  "zh": "守在某人（病）床邊照顧",
  "note": "⚠️ 帶沉重語氣，用在陪伴重病者"
 },
 {
  "id": "L25_le_tabouret",
  "lesson": 25,
  "fr": "le tabouret",
  "zh": "凳子（無靠背）"
 },
 {
  "id": "L25_Asseyez_vous_",
  "lesson": 25,
  "fr": "Asseyez-vous.",
  "zh": "請坐。",
  "note": "⭐ s'asseoir 的命令式 vous 形"
 },
 {
  "id": "L25_le_cadre_photo_",
  "lesson": 25,
  "fr": "le cadre (photo)",
  "zh": "相框",
  "note": "⚠️ cadre 另一義是「幹部、主管」"
 },
 {
  "id": "L25_le_coussin",
  "lesson": 25,
  "fr": "le coussin",
  "zh": "抱枕、靠墊",
  "note": "⚠️ 別跟 le cousin（表堂兄弟）搞混：coussin [s]／cousin [z]"
 },
 {
  "id": "L25_l_horloge",
  "lesson": 25,
  "fr": "l'horloge",
  "zh": "時鐘（掛鐘）",
  "note": "⚠️ 陰性。L'horloge donne l'heure"
 },
 {
  "id": "L25_le_rideau",
  "lesson": 25,
  "fr": "le rideau",
  "zh": "窗簾",
  "note": "⭐ le rideau de douche＝浴簾"
 },
 {
  "id": "L25_les_appareils_électromén",
  "lesson": 25,
  "fr": "les appareils électroménagers",
  "zh": "家電（統稱）",
  "note": "⚠️ électro＋ménager。ménage 又出現（第23課 faire le ménage）"
 },
 {
  "id": "L25_le_réfrigérateur_le_fr",
  "lesson": 25,
  "fr": "le réfrigérateur = le frigo",
  "zh": "冰箱",
  "note": "口語一律 frigo"
 },
 {
  "id": "L25_le_lave_linge_la_machi",
  "lesson": 25,
  "fr": "le lave-linge = la machine à laver",
  "zh": "洗衣機",
  "note": "le linge＝衣物布品"
 },
 {
  "id": "L25_la_couette",
  "lesson": 25,
  "fr": "la couette",
  "zh": "羽絨被",
  "note": "⭐ On dort avec pour ne pas avoir froid la nuit"
 },
 {
  "id": "L25_l_évier_le_lavabo",
  "lesson": 25,
  "fr": "l'évier / le lavabo",
  "zh": "廚房水槽／洗手台",
  "note": "⚠️ évier 在廚房，lavabo 在浴室"
 },
 {
  "id": "L25_le_chauffage_la_clim",
  "lesson": 25,
  "fr": "le chauffage / la clim",
  "zh": "暖氣／冷氣",
  "note": "clim 是 climatisation 的簡稱，口語都講 clim"
 },
 {
  "id": "L25_l_avenue",
  "lesson": 25,
  "fr": "l'avenue",
  "zh": "大道",
  "note": "比 la rue 寬"
 },
 {
  "id": "L25_les_bureaux",
  "lesson": 25,
  "fr": "les bureaux",
  "zh": "辦公大樓、辦公區",
  "note": "⚠️ 單數 le bureau 是辦公室／書桌"
 },
 {
  "id": "L25_les_espaces_verts",
  "lesson": 25,
  "fr": "les espaces verts",
  "zh": "綠地",
  "note": "⚠️ 不一定是公園，一小塊草地也算"
 },
 {
  "id": "L25_animé_e_vivant_e_",
  "lesson": 25,
  "fr": "animé(e) = vivant(e)",
  "zh": "熱鬧的、有活力的",
  "note": "⭐ 課本當同義詞考"
 },
 {
  "id": "L25_mourant_e_",
  "lesson": 25,
  "fr": "mourant(e)",
  "zh": "正在沒落的",
  "note": "⚠️ 老師補充：Les centres-villes sont de plus en plus mourants"
 },
 {
  "id": "L25_tranquille",
  "lesson": 25,
  "fr": "tranquille",
  "zh": "安靜的、悠閒的",
  "note": "⭐ 別人問 Ça va ? 可以回 Tranquille（還行）"
 },
 {
  "id": "L25_commerçant_e_",
  "lesson": 25,
  "fr": "commerçant(e)",
  "zh": "商店多的／店主",
  "note": "un quartier commerçant 的反面是 un quartier calme"
 },
 {
  "id": "L25_chic",
  "lesson": 25,
  "fr": "chic",
  "zh": "高級的、時髦的",
  "note": "un quartier chic＝高級住宅區（也就是貴）"
 },
 {
  "id": "L25_Zut_",
  "lesson": 25,
  "fr": "Zut !",
  "zh": "可惡！糟了！",
  "note": "⚠️ merde 的委婉版"
 },
 {
  "id": "L25_Mince_",
  "lesson": 25,
  "fr": "Mince !",
  "zh": "糟糕！可惜！",
  "note": "⚠️ 一字兩義：mince 當形容詞是「瘦的」"
 },
 {
  "id": "L25_C_est_dommage_",
  "lesson": 25,
  "fr": "C'est dommage.",
  "zh": "真可惜。",
  "note": "最中性常用的失望語"
 },
 {
  "id": "L25_C_est_pas_grave_",
  "lesson": 25,
  "fr": "C'est pas grave.",
  "zh": "沒關係。",
  "note": "完整是 Ce n'est pas grave，口語省略 ne"
 },
 {
  "id": "L25_Ça_va_aller_",
  "lesson": 25,
  "fr": "Ça va aller.",
  "zh": "會沒事的。",
  "note": "⭐ 安慰人最好用的一句"
 },
 {
  "id": "L25_Courage_",
  "lesson": 25,
  "fr": "Courage !",
  "zh": "加油！撐住！",
  "note": "不是「勇氣」，是打氣用語"
 },
 {
  "id": "L25_T_inquiète_",
  "lesson": 25,
  "fr": "T'inquiète.",
  "zh": "別擔心。",
  "note": "⚠️ ne 跟 pas 都省略了，字面像肯定但意思是否定。寫作不能這樣寫"
 },
 {
  "id": "L25_Ça_m_arrange_Ça_ne_m_",
  "lesson": 25,
  "fr": "Ça m'arrange. / Ça ne m'arrange pas.",
  "zh": "這樣對我方便／不方便。",
  "note": "⭐ 約時間必備。si ça t'arrange＝如果你方便"
 },
 {
  "id": "L25_passer_voir_quelqu_un_",
  "lesson": 25,
  "fr": "passer (voir quelqu'un)",
  "zh": "順道過去（看某人）",
  "note": "⚠️ 不是久留，是「過去一下」"
 },
 {
  "id": "L25_pareil_le_",
  "lesson": 25,
  "fr": "pareil(le)",
  "zh": "一樣的",
  "note": "Tu es pareil que ton père＝你跟你爸一個樣"
 },
 {
  "id": "L25_C_est_clair_",
  "lesson": 25,
  "fr": "C'est clair !",
  "zh": "那還用說！",
  "note": "⭐ 很口語的強烈同意"
 },
 {
  "id": "L25_Je_pense_la_même_chose_",
  "lesson": 25,
  "fr": "Je pense la même chose.",
  "zh": "我也這麼想。",
  "note": "la même chose＝同一件事"
 },
 {
  "id": "L25_rendre_",
  "lesson": 25,
  "fr": "rendre + 形容詞",
  "zh": "使…變成…",
  "note": "⭐ C'est ça qui le rend beau。rendre 另一義是「歸還」"
 },
 {
  "id": "L25_défiler",
  "lesson": 25,
  "fr": "défiler",
  "zh": "走秀",
  "note": "le défilé＝時裝秀、遊行"
 },
 {
  "id": "L25_un_corps_parfait",
  "lesson": 25,
  "fr": "un corps parfait",
  "zh": "完美的身體",
  "note": "課文主題：誰定義完美"
 },
 {
  "id": "L25_Chaque_corps_est_unique_",
  "lesson": 25,
  "fr": "Chaque corps est unique.",
  "zh": "每個身體都是獨一無二的。",
  "note": "課文金句"
 },
 {
  "id": "L26_Ils_ne_se_sentent_pas_bi",
  "lesson": 26,
  "fr": "Ils ne se sentent pas bien dans leur peau.",
  "zh": "他們對自己不自在。",
  "note": "⭐ se sentir bien dans sa peau＝字面「在自己的皮膚裡感覺舒服」＝自我接納。整塊記"
 },
 {
  "id": "L26_déclare_t_il",
  "lesson": 26,
  "fr": "déclare-t-il",
  "zh": "他表示。",
  "note": "⚠️ 這個 -t- 沒有任何意思，純粹為了好唸（déclare il 唸起來卡）。只出現在 il／elle／on 前面：déclare-t-elle、déclare-t-on"
 },
 {
  "id": "L26_Mais_c_est_nous_qui_port",
  "lesson": 26,
  "fr": "Mais c'est nous qui portons les vêtements.",
  "zh": "但穿衣服的是我們。",
  "note": "⭐ 全文結論句。c'est … qui 是強調句型；這裡的 nous ＝一般人，不是模特兒"
 },
 {
  "id": "L26_un_sosie",
  "lesson": 26,
  "fr": "un sosie",
  "zh": "長得一模一樣的人（替身）",
  "note": "⭐ 英文的 look-alike／doppelgänger。老師：Michael Jackson 有很多 sosies"
 },
 {
  "id": "L26_Il_ne_ressemble_plus_aut",
  "lesson": 26,
  "fr": "Il ne ressemble plus autant qu'avant à l'empereur.",
  "zh": "他不再像以前那麼像皇帝了。",
  "note": "⭐⭐ 三個東西疊在一起：ne … plus（不再）＋ autant que（一樣多）＋ avant（以前）＝「不再像以前那麼…」"
 },
 {
  "id": "L26_l_empereur",
  "lesson": 26,
  "fr": "l'empereur",
  "zh": "皇帝",
  "note": "拿破崙的頭銜。文章用它代稱本尊，避免一直重複名字"
 },
 {
  "id": "L26_Je_n_ai_plus_du_tout_la",
  "lesson": 26,
  "fr": "Je n'ai plus du tout la tête de l'emploi.",
  "zh": "我完全沒有那個樣子了。",
  "note": "⭐ avoir la tête de l'emploi＝長得就是那個工作的樣子。⚠️ 老師警告：這句拿來說別人可能很失禮（暗指他「活該做這種工作」）"
 },
 {
  "id": "L26_Il_avait_le_bon_physique",
  "lesson": 26,
  "fr": "Il avait le bon physique.",
  "zh": "他有適合的外型。",
  "note": "⭐ 課本第6題答案：「avoir le physique idéal pour un travail」就是這句"
 },
 {
  "id": "L26_le_même_visage_rond_que",
  "lesson": 26,
  "fr": "le même visage rond que Bonaparte",
  "zh": "跟波拿巴一樣的圓臉",
  "note": "⭐⭐ le même ＋ 名詞 ＋ que——本課主文法的課文出處"
 },
 {
  "id": "L26_Mais_il_ne_suffit_pas_d",
  "lesson": 26,
  "fr": "Mais il ne suffit pas d'être petit pour être Napoléon.",
  "zh": "但光是矮並不足以成為拿破崙。",
  "note": "⭐ il ne suffit pas de ＋ 原形＝光是…還不夠"
 },
 {
  "id": "L26_Il_est_musclé_et_sec",
  "lesson": 26,
  "fr": "Il est musclé et sec.",
  "zh": "他有肌肉而且精瘦。",
  "note": "⭐ 這組能並存，就證明 sec ≠ mince——sec 講的是沒有多餘脂肪"
 },
 {
  "id": "L26_avoir_bonne_mine",
  "lesson": 26,
  "fr": "avoir bonne mine",
  "zh": "氣色好",
  "note": "⭐ la mine 指的是臉色——看起來精神好、狀態好"
 },
 {
  "id": "L26_avoir_mauvaise_mine",
  "lesson": 26,
  "fr": "avoir mauvaise mine",
  "zh": "氣色差",
  "note": "⚠️ 看得出來人有狀況。可以接著問 ça va ?"
 },
 {
  "id": "L26_avoir_un_corps_parfait",
  "lesson": 26,
  "fr": "avoir un corps parfait",
  "zh": "有完美的身材",
  "note": "le corps＝身體"
 },
 {
  "id": "L26_les_canons_de_beauté",
  "lesson": 26,
  "fr": "les canons de beauté",
  "zh": "審美標準",
  "note": "＝les critères de beauté。老師：兩個說法一樣"
 },
 {
  "id": "L26_être_bien_dans_sa_peau",
  "lesson": 26,
  "fr": "être bien dans sa peau",
  "zh": "自在、接納自己",
  "note": "⭐ 也可以說 se sentir bien dans sa peau。整塊記，不要拆"
 },
 {
  "id": "L26_Le_vêtement_te_rend_beau",
  "lesson": 26,
  "fr": "Le vêtement te rend beau.",
  "zh": "這件衣服讓你變好看。",
  "note": "⭐⭐ rendre ＋ 形容詞＝使…變得…。主詞是衣服"
 },
 {
  "id": "L26_Il_a_le_même_nez_que_son",
  "lesson": 26,
  "fr": "Il a le même nez que son père.",
  "zh": "他的鼻子跟他爸一樣。",
  "note": "⭐ 相似：même 前面要有冠詞，而且跟名詞配合（le même / la même / les mêmes）"
 },
 {
  "id": "L26_Il_achète_autant_de_vête",
  "lesson": 26,
  "fr": "Il achète autant de vêtements que moi.",
  "zh": "他買的衣服跟我一樣多。",
  "note": "⭐ 數量：autant de ＋ 名詞。跟第25課同一條規則——講數量就有 de"
 },
 {
  "id": "L26_Il_a_le_même_visage_rond",
  "lesson": 26,
  "fr": "Il a le même visage rond que Bonaparte.",
  "zh": "他跟波拿巴一樣有圓臉。",
  "note": "⭐ 課文B的句子——這就是為什麼課本把兩篇排在一起"
 },
 {
  "id": "L26_Ces_deux_robes_sont_pare",
  "lesson": 26,
  "fr": "Ces deux robes sont pareilles.",
  "zh": "這兩件洋裝一樣。",
  "note": "⭐ pareil＝égal、identique。要跟名詞配合性數：pareil／pareille／pareils／pareilles"
 },
 {
  "id": "L26_Ils_parlent_autant_l_un",
  "lesson": 26,
  "fr": "Ils parlent autant l'un que l'autre.",
  "zh": "他們兩個一樣多話。",
  "note": "⭐ 兩個人在你面前，不用講名字，直接「一個跟另一個一樣」。老師示範：兩個很吵的小孩就這樣講"
 },
 {
  "id": "L26_Tout_va_bien",
  "lesson": 26,
  "fr": "Tout va bien.",
  "zh": "一切都好。",
  "note": "⭐ 這裡的 tout ＝ toutes les choses，永遠寫 t-o-u-t，不配合任何東西"
 },
 {
  "id": "L26_J_achète_des_vêtements_t",
  "lesson": 26,
  "fr": "J'achète des vêtements tous les trois mois.",
  "zh": "我每三個月買一次衣服。",
  "note": "⭐ tous les ＋ 數字 ＋ 時間＝每隔多久一次。⚠️ 這裡不能換成 chaque"
 },
 {
  "id": "L26_J_ai_passé_toute_l_année",
  "lesson": 26,
  "fr": "J'ai passé toute l'année à jouer au golf.",
  "zh": "我整年都在打高爾夫。",
  "note": "⭐ passer ＋ 時間 ＋ à ＋ 原形＝花時間做某事"
 },
 {
  "id": "L26_Chaque_défaut_peut_être",
  "lesson": 26,
  "fr": "Chaque « défaut » peut être vu comme une « qualité ».",
  "zh": "每個「缺點」都可以被看成一個「優點」。",
  "note": "⭐ 全文主旨句。être vu comme＝被視為"
 },
 {
  "id": "L26_Vous_êtes_doué_e_pour_la",
  "lesson": 26,
  "fr": "Vous êtes doué(e) pour la communication.",
  "zh": "你有溝通的天分。",
  "note": "⭐ être doué pour＝有…的天分。老師岔題講法國球員 Doué 就是這個字"
 },
 {
  "id": "L26_On_peut_compter_sur_votr",
  "lesson": 26,
  "fr": "On peut compter sur votre prudence et votre tact.",
  "zh": "大家可以信賴你的謹慎和分寸。",
  "note": "⭐ compter sur qqn＝依靠某人（tu peux compter sur moi＝你可以靠我）；le tact＝分寸、體貼（課本註解：respect, délicatesse）"
 },
 {
  "id": "L26_Vous_ne_supportez_pas_le",
  "lesson": 26,
  "fr": "Vous ne supportez pas le bazar ?",
  "zh": "你受不了一團亂？",
  "note": "⭐ supporter＝忍受；le bazar＝亂七八糟（老師：來自中東那種很雜亂的市集）"
 },
 {
  "id": "L26_Ça_vous_fait_gagner_un_t",
  "lesson": 26,
  "fr": "Ça vous fait gagner un temps fou.",
  "zh": "這替你省下超多時間。",
  "note": "⭐⭐ 兩個要點：法文說「贏時間」（gagner du temps）不說「省」；un temps fou＝超多時間（fou 字面是瘋狂）"
 },
 {
  "id": "L26_Chaque_faiblesse_est_aus",
  "lesson": 26,
  "fr": "Chaque faiblesse est aussi une force.",
  "zh": "每個弱點同時也是一種力量。",
  "note": "⭐ 結論句。⚠️ 這裡的 aussi ＝「也」，不是比較級的 aussi"
 },
 {
  "id": "L26_Le_savoir_rend_plus_tolé",
  "lesson": 26,
  "fr": "Le savoir rend plus tolérant avec les autres et soi-même.",
  "zh": "知道這件事，會讓人對別人和自己更寬容。",
  "note": "⭐ le savoir＝知識（動詞當名詞用）；rendre ＋ 形容詞 又出現一次；soi-même＝自己（泛指，不指定人稱）"
 },
 {
  "id": "L26_Il_ne_semble_pas_croire",
  "lesson": 26,
  "fr": "Il ne semble pas croire en la bonté humaine.",
  "zh": "他似乎不相信人性本善。",
  "note": "⭐ 老師：所以他的故事結局常常很慘。la bonté＝善良"
 },
 {
  "id": "L26_Pendant_l_été_la_cigale",
  "lesson": 26,
  "fr": "Pendant l'été, la cigale chante tous les jours.",
  "zh": "夏天，蟬每天唱歌。",
  "note": "⭐ tous les jours ＝本課文法"
 },
 {
  "id": "L26_Qu_est_ce_que_tu_as_fait",
  "lesson": 26,
  "fr": "Qu'est-ce que tu as fait pendant l'été ?",
  "zh": "你夏天做了什麼？",
  "note": "⭐ passé composé 問句"
 },
 {
  "id": "L26_La_fourmi_n_est_pas_prêt",
  "lesson": 26,
  "fr": "La fourmi n'est pas prêteuse : c'est là son moindre défaut.",
  "zh": "螞蟻不愛借東西給人，這是牠最小的缺點。",
  "note": "⭐ un défaut 又出現了——課本把課文C跟這篇排在一起不是巧合"
 },
 {
  "id": "L26_On_peut_voir_la_suite",
  "lesson": 26,
  "fr": "On peut voir la suite.",
  "zh": "我們可以看接下來的部分。",
  "note": "🎙 la suite＝後續。開始上課接續上次進度時說的"
 },
 {
  "id": "L26_Tu_te_rappelles",
  "lesson": 26,
  "fr": "Tu te rappelles ?",
  "zh": "你記得嗎？",
  "note": "🎙 ＝ tu te souviens ?（第20課學過的那組）"
 },
 {
  "id": "L26_Ça_veut_dire_quoi",
  "lesson": 26,
  "fr": "Ça veut dire quoi ?",
  "zh": "這是什麼意思？",
  "note": "🎙 口語問法（正式是 qu'est-ce que ça veut dire ?）。Owen 自己要會主動用這句"
 },
 {
  "id": "L26_Ce_n_est_pas_grave",
  "lesson": 26,
  "fr": "Ce n'est pas grave.",
  "zh": "沒關係。",
  "note": "🎙 課本印錯字時老師說的"
 },
 {
  "id": "L26_On_peut_s_en_sortir",
  "lesson": 26,
  "fr": "On peut s'en sortir.",
  "zh": "我們應付得來。",
  "note": "🎙 s'en sortir＝脫困、搞定，很常用"
 },
 {
  "id": "L26_Tu_n_as_pas_de_problème",
  "lesson": 26,
  "fr": "Tu n'as pas de problème avec le mot « gros » ?",
  "zh": "你對「胖」這個字沒有意見吧？",
  "note": "🎙 老師確認學生會不會不舒服時說的"
 },
 {
  "id": "L26_Normalement_tu_ne_dis_pa",
  "lesson": 26,
  "fr": "Normalement, tu ne dis pas à quelqu'un qu'il est gros.",
  "zh": "一般來說，你不會對別人說他胖。",
  "note": "🎙 社會語用的提醒"
 },
 {
  "id": "L26_Je_pense_que_ce_texte_es",
  "lesson": 26,
  "fr": "Je pense que ce texte est un peu difficile.",
  "zh": "我覺得這篇文章有點難。",
  "note": "🎙 老師自己承認課文難度時說的"
 },
 {
  "id": "L26_On_peut_regarder_rapidem",
  "lesson": 26,
  "fr": "On peut regarder rapidement.",
  "zh": "我們可以快速看一下。",
  "note": "🎙 rapidement＝快速地"
 },
 {
  "id": "L26_C_est_quoi_ça_veut_dire",
  "lesson": 26,
  "fr": "C'est quoi, ça veut dire quoi ?",
  "zh": "這是什麼、什麼意思？",
  "note": "🎙 完全口語的追問方式"
 },
 {
  "id": "L26_Tu_peux_compter_sur_moi",
  "lesson": 26,
  "fr": "Tu peux compter sur moi.",
  "zh": "你可以信賴我。",
  "note": "🎙 老師解釋 compter sur 時給的例句"
 },
 {
  "id": "L26_chaque_famille",
  "lesson": 26,
  "fr": "chaque famille",
  "zh": "想說「我對家裡每個人都稱讚」",
  "note": "⚠️ 那是「每個家庭」。要說 chaque membre de ma famille——chaque 是一個一個看"
 },
 {
  "id": "L26_costaud_e",
  "lesson": 26,
  "fr": "costaud(e)",
  "zh": "壯",
  "note": "⚠️ 跟胖不一樣——是 big & strong。「il est costaud」是稱讚"
 },
 {
  "id": "L26_corpulent_e",
  "lesson": 26,
  "fr": "corpulent(e)",
  "zh": "壯碩、體型大",
  "note": "比較文雅，重點在「佔空間」而不是脂肪"
 },
 {
  "id": "L26_taille_plus",
  "lesson": 26,
  "fr": "taille plus",
  "zh": "大尺碼",
  "note": "從服裝尺碼來的說法（plus size），最中性"
 },
 {
  "id": "L26_rond_e",
  "lesson": 26,
  "fr": "rond(e)",
  "zh": "圓潤",
  "note": "臉（un visage rond）跟身材（elle est ronde）都能用，比 gros 溫和"
 },
 {
  "id": "L26_barbu_e",
  "lesson": 26,
  "fr": "barbu(e)",
  "zh": "有鬍子的",
  "note": "adj｜la barbe＝鬍子"
 },
 {
  "id": "L26_chauve",
  "lesson": 26,
  "fr": "chauve",
  "zh": "禿頭的",
  "note": "adj｜⚠️ 全禿或剃光。課本註解 1 就是這個字"
 },
 {
  "id": "L26_dégarni_e",
  "lesson": 26,
  "fr": "dégarni(e)",
  "zh": "頭髮稀疏的",
  "note": "adj｜⚠️ 兩側還有、頂上沒了。跟 chauve 不一樣"
 },
 {
  "id": "L26_les_cheveux",
  "lesson": 26,
  "fr": "les cheveux",
  "zh": "頭髮",
  "note": "m.pl｜永遠複數。gris／blancs／blonds／bruns／châtains／courts／longs"
 },
 {
  "id": "L26_châtain",
  "lesson": 26,
  "fr": "châtain",
  "zh": "栗色的",
  "note": "adj｜老師：brun 跟 châtain 很接近，都是深髮色"
 },
 {
  "id": "L26_la_fossette",
  "lesson": 26,
  "fr": "la fossette",
  "zh": "酒窩",
  "note": "f｜臉頰或下巴上都可能有"
 },
 {
  "id": "L26_le_menton",
  "lesson": 26,
  "fr": "le menton",
  "zh": "下巴",
  "note": "m｜la fossette au menton＝下巴的酒窩"
 },
 {
  "id": "L26_le_sourire",
  "lesson": 26,
  "fr": "le sourire",
  "zh": "微笑",
  "note": "m｜sourire 也是動詞"
 },
 {
  "id": "L26_le_visage",
  "lesson": 26,
  "fr": "le visage",
  "zh": "臉",
  "note": "m｜⚠️ 跟 la tête（頭）不同。un visage rond＝圓臉"
 },
 {
  "id": "L26_âgé_e",
  "lesson": 26,
  "fr": "âgé(e)",
  "zh": "年長的",
  "note": "adj｜＝vieux／vieille（口語）≠ jeune。⚠️ âgé 比 vieux 客氣"
 },
 {
  "id": "L26_fort_e",
  "lesson": 26,
  "fr": "fort(e)",
  "zh": "強壯的",
  "note": "adj｜⚠️ 也可以形容心理：c'est une personne forte＝她內心很強大"
 },
 {
  "id": "L26_mesurer_1_60_m",
  "lesson": 26,
  "fr": "mesurer 1,60 m",
  "zh": "身高160公分",
  "note": "v｜唸 un mètre soixante"
 },
 {
  "id": "L26_musclé_e",
  "lesson": 26,
  "fr": "musclé(e)",
  "zh": "有肌肉的",
  "note": "adj｜le muscle＝肌肉"
 },
 {
  "id": "L26_mince",
  "lesson": 26,
  "fr": "mince",
  "zh": "纖細的",
  "note": "adj｜⚠️ ＝skinny，強調細。老師：課本把 sec 跟 mince 畫等號，但其實不完全一樣"
 },
 {
  "id": "L26_ressembler_à",
  "lesson": 26,
  "fr": "ressembler à",
  "zh": "像…",
  "note": "Tu ressembles à ton père. ／ 用代名詞：Tu me ressembles."
 },
 {
  "id": "L26_être_le_sosie_de",
  "lesson": 26,
  "fr": "être le sosie de",
  "zh": "是…的分身",
  "note": "Il est le sosie de Napoléon.（長得一模一樣的人）"
 },
 {
  "id": "L26_avoir_la_tête_de_l_emplo",
  "lesson": 26,
  "fr": "avoir la tête de l'emploi",
  "zh": "長得就是那個樣子",
  "note": "⚠️ 稱讚或侮辱都可以，看語境。老師說拿來說別人很失禮"
 },
 {
  "id": "L26_une_qualité",
  "lesson": 26,
  "fr": "une qualité",
  "zh": "優點",
  "note": "f｜↔ un défaut"
 },
 {
  "id": "L26_un_défaut",
  "lesson": 26,
  "fr": "un défaut",
  "zh": "缺點",
  "note": "m｜課本標題：les qualités de vos défauts"
 },
 {
  "id": "L26_bavard_e",
  "lesson": 26,
  "fr": "bavard(e)",
  "zh": "多話的",
  "note": "adj｜bavarder＝閒聊"
 },
 {
  "id": "L26_bruyant_e",
  "lesson": 26,
  "fr": "bruyant(e)",
  "zh": "吵的",
  "note": "adj｜le bruit＝噪音"
 },
 {
  "id": "L26_sans_gêne",
  "lesson": 26,
  "fr": "sans gêne",
  "zh": "沒分寸的",
  "note": "adj｜⚠️ gêner＝打擾 → sans gêne＝不介意打擾別人"
 },
 {
  "id": "L26_sociable",
  "lesson": 26,
  "fr": "sociable",
  "zh": "好相處的",
  "note": "adj｜不等於「社交強」，是「跟人相處沒問題」"
 },
 {
  "id": "L26_spontané_e",
  "lesson": 26,
  "fr": "spontané(e)",
  "zh": "直接的、不假思索的",
  "note": "adj｜↔ réfléchi"
 },
 {
  "id": "L26_doué_e_pour",
  "lesson": 26,
  "fr": "doué(e) pour",
  "zh": "有…天分的",
  "note": "adj｜être doué pour la communication"
 },
 {
  "id": "L26_timide",
  "lesson": 26,
  "fr": "timide",
  "zh": "害羞的",
  "note": "adj｜課本：être d'un naturel timide"
 },
 {
  "id": "L26_réfléchi_e",
  "lesson": 26,
  "fr": "réfléchi(e)",
  "zh": "深思熟慮的",
  "note": "adj｜réfléchir＝思考"
 },
 {
  "id": "L26_déranger",
  "lesson": 26,
  "fr": "déranger",
  "zh": "打擾",
  "note": "v｜＝gêner"
 },
 {
  "id": "L26_compter_sur",
  "lesson": 26,
  "fr": "compter sur",
  "zh": "信賴、依靠",
  "note": "v｜Tu peux compter sur moi."
 },
 {
  "id": "L26_la_prudence",
  "lesson": 26,
  "fr": "la prudence",
  "zh": "謹慎",
  "note": "f｜prudent(e)＝謹慎的"
 },
 {
  "id": "L26_le_tact",
  "lesson": 26,
  "fr": "le tact",
  "zh": "分寸、體貼",
  "note": "m｜課本註解：respect, délicatesse"
 },
 {
  "id": "L26_maniaque",
  "lesson": 26,
  "fr": "maniaque",
  "zh": "有潔癖的、龜毛的",
  "note": "adj｜⚠️ 是負面的「過頭」，不是英文的 maniac（瘋子）"
 },
 {
  "id": "L26_le_désordre",
  "lesson": 26,
  "fr": "le désordre",
  "zh": "亂",
  "note": "m｜↔ l'ordre"
 },
 {
  "id": "L26_énerver",
  "lesson": 26,
  "fr": "énerver",
  "zh": "使煩躁",
  "note": "v｜être énervé＝很煩"
 },
 {
  "id": "L26_supporter",
  "lesson": 26,
  "fr": "supporter",
  "zh": "忍受",
  "note": "v｜⚠️ 不是英文的 support（支持）"
 },
 {
  "id": "L26_le_bazar",
  "lesson": 26,
  "fr": "le bazar",
  "zh": "一團亂",
  "note": "m｜老師：來自那種很雜亂的市集"
 },
 {
  "id": "L26_ordonné_e",
  "lesson": 26,
  "fr": "ordonné(e)",
  "zh": "有條理的",
  "note": "adj｜l'ordre＝秩序"
 },
 {
  "id": "L26_tolérant_e",
  "lesson": 26,
  "fr": "tolérant(e)",
  "zh": "寬容的",
  "note": "adj｜結論句：rend plus tolérant"
 },
 {
  "id": "L26_soi_même",
  "lesson": 26,
  "fr": "soi-même",
  "zh": "自己",
  "note": "pron｜⚠️ 泛指用 soi-même（不指定人稱時一律用這個）"
 },
 {
  "id": "L26_le_renard",
  "lesson": 26,
  "fr": "le renard",
  "zh": "狐狸",
  "note": "intelligent et menteur（聰明但愛說謊）"
 },
 {
  "id": "L26_le_loup",
  "lesson": 26,
  "fr": "le loup",
  "zh": "狼",
  "note": "indépendant mais souvent un peu stupide（獨立但常常有點笨）"
 },
 {
  "id": "L26_l_agneau",
  "lesson": 26,
  "fr": "l'agneau",
  "zh": "羔羊",
  "note": "doux et honnête（溫和誠實）"
 },
 {
  "id": "L26_le_lion",
  "lesson": 26,
  "fr": "le lion",
  "zh": "獅子",
  "note": "autoritaire et cruel（專斷殘忍）"
 },
 {
  "id": "L26_le_rat",
  "lesson": 26,
  "fr": "le rat",
  "zh": "老鼠",
  "note": "superficiel en groupe, curieux et réfléchi seul（在群體裡膚淺，單獨時好奇又深思）"
 },
 {
  "id": "L26_la_grenouille",
  "lesson": 26,
  "fr": "la grenouille",
  "zh": "青蛙",
  "note": "envieuse et prétentieuse（愛嫉妒又自命不凡）"
 },
 {
  "id": "L26_la_fourmi",
  "lesson": 26,
  "fr": "la fourmi",
  "zh": "螞蟻",
  "note": "inquiète et travailleuse（焦慮又勤勞）"
 },
 {
  "id": "L26_la_cigale",
  "lesson": 26,
  "fr": "la cigale",
  "zh": "蟬",
  "note": "optimiste et paresseuse（樂觀又懶惰）"
 },
 {
  "id": "L26_gagner_un_temps_fou",
  "lesson": 26,
  "fr": "gagner un temps fou",
  "zh": "逐字翻成 win time 覺得怪",
  "note": "法文說「贏時間」不說「省時間」：gagner du temps"
 },
 {
  "id": "L27_Nous_mentons_vous_mentez",
  "lesson": 27,
  "fr": "Nous mentons, vous mentez, ils mentent.",
  "zh": "我們／你們／他們說謊。",
  "note": "⭐ 複數才把 t 唸出來。跟 partir／sortir 同一類（-tir 動詞）"
 },
 {
  "id": "L27_À_propos_de_la_photo_de",
  "lesson": 27,
  "fr": "À propos de la photo de profil…",
  "zh": "關於大頭照…",
  "note": "⭐ à propos de＝關於（＝about）。開場句型，寫作可以直接用"
 },
 {
  "id": "L27__est_si_la_vôtre_est_ada",
  "lesson": 27,
  "fr": "…est si la vôtre est adaptée au public visé.",
  "zh": "…就是你的那張照片適不適合你想給的對象。",
  "note": "⭐⭐ la vôtre ＝ votre photo de profil（第一個所有格代名詞）。être adapté à＝適合"
 },
 {
  "id": "L27_le_public_visé",
  "lesson": 27,
  "fr": "le public visé",
  "zh": "目標對象、想觸及的人",
  "note": "⭐ viser＝瞄準（target）→ le public visé＝你瞄準的那群人"
 },
 {
  "id": "L27_Une_photo_réussie_peut_ê",
  "lesson": 27,
  "fr": "Une photo réussie peut être originale mais pas trop bizarre.",
  "zh": "一張成功的照片可以有個性，但不要太怪。",
  "note": "⭐ réussi(e)＝成功的（動詞 réussir：je réussis, tu réussis）；original＝有個性、特別 ≠ bizarre＝怪"
 },
 {
  "id": "L27_C_est_votre_tête_que_l_e",
  "lesson": 27,
  "fr": "C'est votre tête que l'employeur veut voir, pas les leurs.",
  "zh": "老闆想看的是你的臉，不是他們的。",
  "note": "⭐⭐ les leurs＝leurs têtes（他們的臉）。⚠️ 老師特別點：是 les leurs 不是 les leur——所有格代名詞跟著被代替的名詞變複數"
 },
 {
  "id": "L27_Il_faut_paraître_sûr_de",
  "lesson": 27,
  "fr": "Il faut paraître sûr de soi et professionnel.",
  "zh": "要看起來有自信、專業。",
  "note": "⭐⭐ paraître＝顯得、看起來（＝appear）；être sûr de soi＝有自信。⚠️ 泛指用 soi，講自己時換人稱：je suis sûr de moi"
 },
 {
  "id": "L27_Il_a_changé_la_sienne_po",
  "lesson": 27,
  "fr": "Il a changé la sienne pour avoir l'air plus sérieux.",
  "zh": "他把自己那張換掉，好讓自己看起來更正經。",
  "note": "⭐⭐ la sienne＝sa photo；avoir l'air ＋ 形容詞＝看起來…（跟 paraître 同義）"
 },
 {
  "id": "L27_un_site_de_rencontres",
  "lesson": 27,
  "fr": "un site de rencontres",
  "zh": "交友網站",
  "note": "⭐ rencontrer＝遇見、認識 → site de rencontres＝dating site"
 },
 {
  "id": "L27_Là_il_s_agit_d_attirer_l",
  "lesson": 27,
  "fr": "Là, il s'agit d'attirer la sympathie.",
  "zh": "在那邊，重點是要讓人有好感。",
  "note": "⭐⭐ il s'agit de＝重點在於、講的是（無人稱句，只有 il 這個形式）；attirer＝吸引（門上的 tirez＝拉、poussez＝推同一個字根）"
 },
 {
  "id": "L27__de_capter_l_attention_e",
  "lesson": 27,
  "fr": "…de capter l'attention et de sortir du lot.",
  "zh": "…抓住注意力、跳出人群。",
  "note": "⭐ un lot＝一批、一群 → sortir du lot＝脫穎而出（outstand）"
 },
 {
  "id": "L27_La_photo_permet_d_en_dir",
  "lesson": 27,
  "fr": "La photo permet d'en dire plus sur votre personnalité.",
  "zh": "照片能多透露一些你的個性。",
  "note": "⭐ permettre de ＋ 原形＝讓…得以…；en dire plus＝多說一點（en 是第21課的代名詞）"
 },
 {
  "id": "L27_N_hésitez_pas_à_vous_met",
  "lesson": 27,
  "fr": "N'hésitez pas à vous mettre en scène.",
  "zh": "別客氣，儘管把自己「演」出來。",
  "note": "⭐ n'hésitez pas à＝儘管去…（超高頻客氣說法）；se mettre en scène＝把自己放進場景裡（第26課拉封丹那段的 mettre en scène 同一個字）"
 },
 {
  "id": "L27__pour_renseigner_les_aut",
  "lesson": 27,
  "fr": "…pour renseigner les autres sur vos passions.",
  "zh": "…好讓別人知道你熱愛什麼。",
  "note": "⭐ renseigner＝提供資訊；反過來自己問人是 se renseigner sur（打聽）"
 },
 {
  "id": "L27_Voici_les_miennes",
  "lesson": 27,
  "fr": "Voici les miennes !",
  "zh": "這些是我的！",
  "note": "⭐⭐ les miennes＝mes photos（陰性複數）。課本用這句直接帶出整張文法表"
 },
 {
  "id": "L27_sa_photo_f_sg_la_sienne",
  "lesson": 27,
  "fr": "sa photo (f. sg) → la sienne",
  "zh": "他的照片 → 他的（那張）",
  "note": "⭐⭐ ② 跟著「東西」變，不是跟著「人」變。photo 是陰性，所以就算擁有者是男的也用 la sienne"
 },
 {
  "id": "L27_écrire_j_écrirai",
  "lesson": 27,
  "fr": "écrire → j'écrirai",
  "zh": "我會寫",
  "note": "⚠️⚠️ 上一課 imparfait 要看現在式 nous écriv-ons → j'écrivais；未來式看原形 écrire → j'écrirai。看到 v 是過去、看到 r 是未來"
 },
 {
  "id": "L27_prendre_je_prendrai",
  "lesson": 27,
  "fr": "prendre → je prendrai",
  "zh": "我會拿／我會搭",
  "note": "-re 動詞去掉最後那個 e，剩下的 r 留著"
 },
 {
  "id": "L27_manger_je_mangerai",
  "lesson": 27,
  "fr": "manger → je mangerai",
  "zh": "我會吃",
  "note": "⭐ -er 動詞整個原形都不動，直接加字尾"
 },
 {
  "id": "L27_Comment_seront_nos_vies",
  "lesson": 27,
  "fr": "Comment seront nos vies en 2050 ?",
  "zh": "2050 年我們的生活會是什麼樣子？",
  "note": "⭐⭐ seront＝être 的未來式（ser- ＋ -ont）。標題就是本課文法"
 },
 {
  "id": "L27_Comme_ça_paraît_loin_la",
  "lesson": 27,
  "fr": "Comme ça paraît loin, la vie dans trente ans !",
  "zh": "三十年後的生活，感覺好遙遠！",
  "note": "⭐ paraître＝顯得（課文A也出現過）；loin＝遠。整句是很好用的口語感嘆"
 },
 {
  "id": "L27__un_qui_fera_apparaître",
  "lesson": 27,
  "fr": "…un qui fera apparaître des burgers, des frites, des jouets.",
  "zh": "…還有一個能變出漢堡、薯條、玩具。",
  "note": "⭐ faire ＋ 原形＝讓…發生（faire apparaître＝使出現）；un jouet＝玩具"
 },
 {
  "id": "L27_Comme_de_petites_soucoup",
  "lesson": 27,
  "fr": "Comme de petites soucoupes volantes.",
  "zh": "像小型的飛碟。",
  "note": "⭐ une soucoupe＝碟子 → soucoupe volante＝飛碟（UFO）。⚠️ 形容詞在後面要配合：soucoupes volantes"
 },
 {
  "id": "L27_Elles_sauront_leur_chemi",
  "lesson": 27,
  "fr": "Elles sauront leur chemin.",
  "zh": "它們自己認得路。",
  "note": "⭐⭐ sauront＝savoir 的未來式（saur- ＋ -ont）；le chemin＝路徑"
 },
 {
  "id": "L27_Nous_n_aurons_pas_besoin",
  "lesson": 27,
  "fr": "Nous n'aurons pas besoin d'avoir un volant.",
  "zh": "我們不需要有方向盤。",
  "note": "⭐⭐ avoir besoin de 的未來式否定；⚠️ le volant＝方向盤（跟上面的 volant＝會飛的同字不同義，同一篇文章裡兩個都出現）"
 },
 {
  "id": "L27_Le_GPS_pourra_conduire_t",
  "lesson": 27,
  "fr": "Le GPS pourra conduire tout seul.",
  "zh": "GPS 可以自己開。",
  "note": "⭐ conduire＝開車；tout seul＝完全自己來。⚠️ 開車的人叫 le conducteur；le chauffeur 本義來自 chauffer（加熱）——蒸汽車時代要先把車燒熱才能開"
 },
 {
  "id": "L27_Dans_le_futur_on_mangera",
  "lesson": 27,
  "fr": "Dans le futur, on mangera un comprimé, quatre fois par jour.",
  "zh": "未來我們會一天吃四次藥錠。",
  "note": "⭐ un comprimé＝藥錠（課本註解：une pilule，像藥一樣的東西）；quatre fois par jour＝一天四次"
 },
 {
  "id": "L27_Mais_on_aura_le_choix",
  "lesson": 27,
  "fr": "Mais on aura le choix.",
  "zh": "但我們可以選。",
  "note": "⭐ avoir le choix＝有選擇（choisir 的名詞）"
 },
 {
  "id": "L27_Dans_un_avenir_proche_de",
  "lesson": 27,
  "fr": "Dans un avenir proche, des robots nous serviront.",
  "zh": "在不久的將來，機器人會為我們服務。",
  "note": "⭐ dans un avenir proche＝在不久的將來（寫作超好用）；servir＝服務、上菜"
 },
 {
  "id": "L27_Selon_moi_l_IA_est_révol",
  "lesson": 27,
  "fr": "Selon moi, l'IA est révolutionnaire.",
  "zh": "我認為 AI 是革命性的。",
  "note": "⭐ selon moi / selon vous＝依我／你看（表達意見的固定開場）"
 },
 {
  "id": "L27_Moi_aussi_je_l_utilise_t",
  "lesson": 27,
  "fr": "Moi aussi, je l'utilise tout le temps.",
  "zh": "我也是，我一直在用。",
  "note": "🎙 老師自己的回答"
 },
 {
  "id": "L27_Dans_vingt_ans_ma_vie_à",
  "lesson": 27,
  "fr": "Dans vingt ans, ma vie à Taipei ne sera pas la même.",
  "zh": "二十年後，我在台北的生活不會一樣了。",
  "note": "⭐ sera＝être 未來式；la même＝第26課的文法"
 },
 {
  "id": "L27_Elle_saura_mon_chemin_do",
  "lesson": 27,
  "fr": "Elle saura mon chemin, donc je n'aurai pas besoin de volant.",
  "zh": "它認得我的路，所以我不需要方向盤。",
  "note": "⭐⭐ 兩個不規則字根：savoir→saur-、avoir→aur-"
 },
 {
  "id": "L27_Le_mien_fera_le_café_et",
  "lesson": 27,
  "fr": "Le mien fera le café et rangera mes dossiers.",
  "zh": "我的那台會煮咖啡、整理我的檔案。",
  "note": "⭐⭐ le mien＝mon robot（陽性單數）；faire→fer-；ranger＝收好"
 },
 {
  "id": "L27_Elle_dit_toujours_que_le",
  "lesson": 27,
  "fr": "Elle dit toujours que le sien travaille plus que le mien.",
  "zh": "她老說她的那台比我的更會做事。",
  "note": "⭐ 同一句裡 le sien 跟 le mien 對打，加上第25課的比較級 plus … que"
 },
 {
  "id": "L27_Je_continuerai_à_manger",
  "lesson": 27,
  "fr": "Je continuerai à manger les siennes tous les dimanches.",
  "zh": "我每個星期天都會繼續吃她做的那些。",
  "note": "⭐⭐ les siennes＝les nouilles de ma mère（陰性複數）；continuer à ＋ 原形"
 },
 {
  "id": "L27_Est_ce_que_leur_futur_se",
  "lesson": 27,
  "fr": "Est-ce que leur futur sera meilleur que le nôtre ?",
  "zh": "他們的未來會比我們的更好嗎？",
  "note": "⭐⭐ le nôtre（有帽子）＝notre futur；meilleur que＝比較級不規則（第25課）"
 },
 {
  "id": "L27_Je_ne_sais_pas_mais_il_f",
  "lesson": 27,
  "fr": "Je ne sais pas, mais il faudra apprendre vite.",
  "zh": "我不知道，但我們得學得快。",
  "note": "⭐ il faudra＝falloir 的未來式，只有 il 這一格"
 },
 {
  "id": "L27_Les_machines_elles_appre",
  "lesson": 27,
  "fr": "Les machines, elles, apprendront plus vite que nous.",
  "zh": "機器嘛，它們會學得比我們快。",
  "note": "⭐ les machines, elles,＝口語的強調結構（重讀代名詞回指主詞）"
 },
 {
  "id": "L27_Est_ce_que_toi_tu_as_cet",
  "lesson": 27,
  "fr": "Est-ce que toi, tu as cette qualité ou pas ?",
  "zh": "你有這個優點嗎？",
  "note": "🎙 老師逐字問過整張詞彙表的問法——⭐ 把詞彙套進自己身上就是他的教法"
 },
 {
  "id": "L27_Tu_te_souviens",
  "lesson": 27,
  "fr": "Tu te souviens ?",
  "zh": "你記得嗎？",
  "note": "🎙 帶出舊字時用（第20課學過 se souvenir）"
 },
 {
  "id": "L27_Et_l_opposé_c_est",
  "lesson": 27,
  "fr": "Et l'opposé, c'est…",
  "zh": "那反過來是…",
  "note": "🎙 l'opposé＝相反的那個。老師成對給字時一直用"
 },
 {
  "id": "L27_On_peut_regarder_les_exe",
  "lesson": 27,
  "fr": "On peut regarder les exercices.",
  "zh": "我們來看練習。",
  "note": "🎙 進練習題時的固定句"
 },
 {
  "id": "L27_C_est_ça",
  "lesson": 27,
  "fr": "C'est ça.",
  "zh": "對，就是這樣。",
  "note": "🎙 答對時的回應"
 },
 {
  "id": "L27_Très_bien_on_peut_s_arrê",
  "lesson": 27,
  "fr": "Très bien, on peut s'arrêter ici aujourd'hui.",
  "zh": "很好，今天就到這裡。",
  "note": "🎙 s'arrêter＝停下來。下課固定句"
 },
 {
  "id": "L27_Je_te_le_recommande",
  "lesson": 27,
  "fr": "Je te le recommande.",
  "zh": "我推薦你看／試。",
  "note": "🎙 老師推薦電影時說的。recommander＋雙代名詞"
 },
 {
  "id": "L27__elle_peut_tout_faire",
  "lesson": 27,
  "fr": "「elle peut tout faire」",
  "zh": "想說「AI 用途很多」",
  "note": "⚠️ 老師改成 Elle a beaucoup d'utilisations.——「什麼都能做」在法文聽起來太滿，用「用途很多」比較準"
 },
 {
  "id": "L27__arranger_mon_voyage",
  "lesson": 27,
  "fr": "「arranger mon voyage」",
  "zh": "想說「安排我的旅行」",
  "note": "⚠️ 老師改兩處：動詞用 préparer，而且用複數 mes voyages → préparer mes voyages"
 },
 {
  "id": "L27_chaleureux",
  "lesson": 27,
  "fr": "chaleureux",
  "zh": "熱情的、待人溫暖",
  "note": "chaleureuse｜⭐ 來自 la chaleur（熱度）——待人「有溫度」"
 },
 {
  "id": "L27_curieux",
  "lesson": 27,
  "fr": "curieux",
  "zh": "好奇的",
  "note": "curieuse｜⚠️ 老師強調拼字：字根是 curi-，陽性 -eux／陰性 -euse，沒有 x-e 這種寫法"
 },
 {
  "id": "L27_discret",
  "lesson": 27,
  "fr": "discret",
  "zh": "低調的、不多話",
  "note": "discrète｜不代表不友善，是「不張揚、不搶話」"
 },
 {
  "id": "L27_doux",
  "lesson": 27,
  "fr": "doux",
  "zh": "溫和的",
  "note": "douce｜⚠️ 本義是柔軟（un pull doux＝毛很軟的毛衣），用在人身上＝性情溫和"
 },
 {
  "id": "L27_extraverti_e",
  "lesson": 27,
  "fr": "extraverti(e)",
  "zh": "外向的",
  "note": "extravertie｜⭐ 反義 introverti(e)（內向）——老師特地成對給"
 },
 {
  "id": "L27_fidèle",
  "lesson": 27,
  "fr": "fidèle",
  "zh": "忠誠的、專一的",
  "note": "fidèle｜⭐ 兩種場合都用：對朋友忠誠、感情上不劈腿。第26課的 le chien est fidèle 就是這個字"
 },
 {
  "id": "L27_honnête",
  "lesson": 27,
  "fr": "honnête",
  "zh": "誠實的",
  "note": "honnête｜↔ menteur(-se)。⚠️ 開頭 h 不發音，唸 [ɔnɛt]"
 },
 {
  "id": "L27_optimiste",
  "lesson": 27,
  "fr": "optimiste",
  "zh": "樂觀的",
  "note": "optimiste｜⚠️ 陰陽同形（-iste 結尾都是）。↔ pessimiste"
 },
 {
  "id": "L27_prudent_e",
  "lesson": 27,
  "fr": "prudent(e)",
  "zh": "謹慎的、小心的",
  "note": "prudente｜＝careful。名詞 la prudence"
 },
 {
  "id": "L27_travailleur",
  "lesson": 27,
  "fr": "travailleur",
  "zh": "勤勞的",
  "note": "travailleuse｜⚠️ 老師特地唸清楚：tra-vail-leur，不是「Taiwanese」"
 },
 {
  "id": "L27_autoritaire",
  "lesson": 27,
  "fr": "autoritaire",
  "zh": "專斷的、愛下命令",
  "note": "autoritaire｜⭐ 老師的定義：quelqu'un qui aime donner des ordres"
 },
 {
  "id": "L27_cruel_le",
  "lesson": 27,
  "fr": "cruel(le)",
  "zh": "殘忍的",
  "note": "cruelle｜⚠️ 陰性雙 l：cruel → cruelle"
 },
 {
  "id": "L27_envieux",
  "lesson": 27,
  "fr": "envieux",
  "zh": "愛嫉妒的",
  "note": "envieuse｜avoir envie de（想要）同源——「想要別人有的東西」"
 },
 {
  "id": "L27_inquiet",
  "lesson": 27,
  "fr": "inquiet",
  "zh": "焦慮的、老是擔心",
  "note": "inquiète｜⚠️ 陰性是 inquiète（有 accent grave）"
 },
 {
  "id": "L27_menteur",
  "lesson": 27,
  "fr": "menteur",
  "zh": "愛說謊的",
  "note": "menteuse｜⭐ 動詞是 mentir（見下方變位）"
 },
 {
  "id": "L27_paresseux",
  "lesson": 27,
  "fr": "paresseux",
  "zh": "懶惰的",
  "note": "paresseuse｜la paresse＝懶惰"
 },
 {
  "id": "L27_pessimiste",
  "lesson": 27,
  "fr": "pessimiste",
  "zh": "悲觀的",
  "note": "pessimiste｜↔ optimiste。⚠️ 陰陽同形"
 },
 {
  "id": "L27_peureux",
  "lesson": 27,
  "fr": "peureux",
  "zh": "膽小的",
  "note": "peureuse｜⭐ la peur（恐懼）→ 老師的定義：quelqu'un qui a peur facilement"
 },
 {
  "id": "L27_prétentieux",
  "lesson": 27,
  "fr": "prétentieux",
  "zh": "自命不凡的",
  "note": "prétentieuse｜≒ arrogant。老師直接用英文 arrogant 解釋"
 },
 {
  "id": "L27_stupide",
  "lesson": 27,
  "fr": "stupide",
  "zh": "愚蠢的",
  "note": "stupide｜陰陽同形"
 },
 {
  "id": "L27_superficiel_le",
  "lesson": 27,
  "fr": "superficiel(le)",
  "zh": "膚淺的",
  "note": "superficielle｜la surface＝表面"
 },
 {
  "id": "L27_têtu_e",
  "lesson": 27,
  "fr": "têtu(e)",
  "zh": "固執的",
  "note": "têtue｜⭐ la tête（頭）→「頭很硬」。老師自承：Moi, je suis très têtu."
 },
 {
  "id": "L27_avoir_des_yeux_de_lynx",
  "lesson": 27,
  "fr": "avoir des yeux de lynx",
  "zh": "有山貓的眼睛",
  "note": "⭐ 眼力很好、什麼都看得到。老師的用法：東西你找半天找不到，別人一眼就看到——Tu as des yeux de lynx !"
 },
 {
  "id": "L27_avoir_une_mémoire_d_élép",
  "lesson": 27,
  "fr": "avoir une mémoire d'éléphant",
  "zh": "有大象的記憶",
  "note": "記性超好、什麼都記得（也可以帶點「連小事都記仇」的意味）"
 },
 {
  "id": "L27_avoir_une_tête_de_cochon",
  "lesson": 27,
  "fr": "avoir une tête de cochon",
  "zh": "有一顆豬頭",
  "note": "⚠️⚠️ ＝很固執（不是罵人笨）。這是魁北克的說法——老師說加拿大用這個"
 },
 {
  "id": "L27_C_est_ma_photo_de_classe",
  "lesson": 27,
  "fr": "C'est ma photo de classe.",
  "zh": "photo 陰性單數",
  "note": "C'est la mienne."
 },
 {
  "id": "L27_C_est_sa_personnalité",
  "lesson": 27,
  "fr": "C'est sa personnalité.",
  "zh": "personnalité 陰性單數",
  "note": "C'est la sienne."
 },
 {
  "id": "L27_C_est_votre_texte_de_pré",
  "lesson": 27,
  "fr": "C'est votre texte de présentation.",
  "zh": "texte 陽性單數 → 帽子別忘了",
  "note": "C'est le vôtre."
 },
 {
  "id": "L27__parti_avec_les_siens",
  "lesson": 27,
  "fr": "…parti avec les siens",
  "zh": "標準法語",
  "note": "⭐ 帶走了他自己的那些（＝ses meubles）——本課文法"
 },
 {
  "id": "L27__parti_avec_les_chiens",
  "lesson": 27,
  "fr": "…parti avec les chiens",
  "zh": "ch'ti 口音聽起來的樣子",
  "note": "帶著狗走了——所以主角滿頭問號"
 },
 {
  "id": "L27_bientôt",
  "lesson": 27,
  "fr": "bientôt",
  "zh": "很快、不久之後",
  "note": "⭐ 最近的一個，但老師提醒「也沒有那麼快」——不是明天"
 },
 {
  "id": "L27_dans_un_avenir_proche",
  "lesson": 27,
  "fr": "dans un avenir proche",
  "zh": "在不久的將來",
  "note": "比 bientôt 正式，寫作首選。l'avenir＝未來（＝le futur）"
 },
 {
  "id": "L27_dans_le_futur",
  "lesson": 27,
  "fr": "dans le futur",
  "zh": "在未來",
  "note": "沒有指定多遠，最中性"
 },
 {
  "id": "L27_Ça_paraît_loin",
  "lesson": 27,
  "fr": "Ça paraît loin !",
  "zh": "感覺好遠！",
  "note": "⭐ 口語感嘆，課文開頭那句"
 },
 {
  "id": "L27_la_découverte",
  "lesson": 27,
  "fr": "la découverte",
  "zh": "發現",
  "note": "f｜découvrir＝發現（本來就存在的東西）"
 },
 {
  "id": "L27_l_invention",
  "lesson": 27,
  "fr": "l'invention",
  "zh": "發明",
  "note": "f｜⚠️ 跟 découverte 分清楚：發明是做出來的，發現是原本就在"
 },
 {
  "id": "L27_inventer",
  "lesson": 27,
  "fr": "inventer",
  "zh": "發明",
  "note": "v｜l'inventeur / l'inventrice＝發明家"
 },
 {
  "id": "L27_fabriquer",
  "lesson": 27,
  "fr": "fabriquer",
  "zh": "製造",
  "note": "v｜⭐ 課本題：機器人是 fabriquer 不是 découvrir——因為要做出來"
 },
 {
  "id": "L27_l_innovation",
  "lesson": 27,
  "fr": "l'innovation",
  "zh": "創新",
  "note": "f｜課本題：Cette machine est une innovation（不是 inventrice——那是「發明家」，指人）"
 },
 {
  "id": "L27_la_nouveauté",
  "lesson": 27,
  "fr": "la nouveauté",
  "zh": "新東西、新功能",
  "note": "f｜⭐ 老師的例子：la nouveauté de l'iPhone 18, c'est…"
 },
 {
  "id": "L27_l_évolution",
  "lesson": 27,
  "fr": "l'évolution",
  "zh": "演進",
  "note": "f｜évoluer＝演變"
 },
 {
  "id": "L27_l_énergie_solaire",
  "lesson": 27,
  "fr": "l'énergie solaire",
  "zh": "太陽能",
  "note": "f｜課本題：L'énergie solaire permet à ce bateau de fonctionner"
 },
 {
  "id": "L27_la_technologie",
  "lesson": 27,
  "fr": "la technologie",
  "zh": "科技",
  "note": "f｜複數 les technologies＝各種科技"
 },
 {
  "id": "L27_révolutionner",
  "lesson": 27,
  "fr": "révolutionner",
  "zh": "徹底改變",
  "note": "v｜⭐ 老師的例句：L'IA révolutionne le monde du travail.（AI 徹底改變了職場）"
 },
 {
  "id": "L27_le_monde_du_travail",
  "lesson": 27,
  "fr": "le monde du travail",
  "zh": "職場、工作的世界",
  "note": "m｜⚠️ le monde de la mode（時尚圈，第26課）同一個結構"
 },
 {
  "id": "L27_l_ingénieur_e",
  "lesson": 27,
  "fr": "l'ingénieur(e)",
  "zh": "工程師",
  "note": "m / f｜課本題：les ingénieurs de cette start-up"
 },
 {
  "id": "L27_une_start_up",
  "lesson": 27,
  "fr": "une start-up",
  "zh": "新創公司",
  "note": "f｜⚠️ 英文字但用法文唸：老師特地示範"
 },
 {
  "id": "L27_l_appareil",
  "lesson": 27,
  "fr": "l'appareil",
  "zh": "裝置、機器",
  "note": "m｜⭐⭐ 泛指「幫你做事的東西」，不必是電子的：un appareil photo＝相機、les appareils de musculation＝健身器材"
 },
 {
  "id": "L27_le_moteur",
  "lesson": 27,
  "fr": "le moteur",
  "zh": "馬達、引擎",
  "note": "m｜課本題：Cet avion fonctionne avec un moteur électrique"
 },
 {
  "id": "L27_la_navette",
  "lesson": 27,
  "fr": "la navette",
  "zh": "接駁車／太空梭",
  "note": "f｜課本題：une navette spatiale＝太空梭"
 },
 {
  "id": "L27_le_robot",
  "lesson": 27,
  "fr": "le robot",
  "zh": "機器人",
  "note": "m｜形容詞 robotisé(e)＝機器人化的"
 },
 {
  "id": "L27_fonctionner_marcher",
  "lesson": 27,
  "fr": "fonctionner ＝ marcher",
  "zh": "運作",
  "note": "v｜⭐ 課本題：fonctionner 的同義字是 marcher（不是 aller／travailler）。ça ne marche pas＝壞了"
 },
 {
  "id": "L27_réparer",
  "lesson": 27,
  "fr": "réparer",
  "zh": "修理",
  "note": "v｜課本題：J'ai réparé mon ordinateur, j'espère qu'il va bien fonctionner"
 },
 {
  "id": "L27_indispensable",
  "lesson": 27,
  "fr": "indispensable",
  "zh": "不可或缺的",
  "note": "Bientôt, les robots deviendront indispensables."
 },
 {
  "id": "L27_autonome",
  "lesson": 27,
  "fr": "autonome",
  "zh": "自動駕駛的、自主的",
  "note": "Un jour, les voitures seront autonomes."
 },
 {
  "id": "L27_futuriste",
  "lesson": 27,
  "fr": "futuriste",
  "zh": "未來感的",
  "note": "Les films de science-fiction sont très futuristes."
 },
 {
  "id": "L27_pratique",
  "lesson": 27,
  "fr": "pratique",
  "zh": "方便好用的",
  "note": "J'ai acheté une imprimante 3D, c'est très pratique."
 },
 {
  "id": "L27_inutile",
  "lesson": 27,
  "fr": "inutile",
  "zh": "沒用的",
  "note": "Cet appareil ne sert à rien, il est vraiment inutile."
 },
 {
  "id": "L27_robotisé_e",
  "lesson": 27,
  "fr": "robotisé(e)",
  "zh": "機器人化的",
  "note": "Dans ce restaurant, le service est entièrement robotisé."
 },
 {
  "id": "L27_le_GPS",
  "lesson": 27,
  "fr": "le GPS",
  "zh": "衛星導航",
  "note": "唸法文字母"
 },
 {
  "id": "L27_l_hologramme",
  "lesson": 27,
  "fr": "l'hologramme",
  "zh": "全像投影",
  "note": "⭐ 課文用它上遠距課：把人投影成 3D"
 },
 {
  "id": "L27_l_imprimante_3D",
  "lesson": 27,
  "fr": "l'imprimante 3D",
  "zh": "3D 列印機",
  "note": "imprimer＝列印"
 },
 {
  "id": "L27_l_intelligence_artificie",
  "lesson": 27,
  "fr": "l'intelligence artificielle (l'IA)",
  "zh": "人工智慧",
  "note": "⚠️⚠️ 法文不說 AI，說 IA——因為法文的形容詞放後面。陰性：une intelligence → l'IA est…"
 },
 {
  "id": "L27_le_logiciel",
  "lesson": 27,
  "fr": "le logiciel",
  "zh": "軟體",
  "note": "＝software"
 },
 {
  "id": "L27_la_reconnaissance_facial",
  "lesson": 27,
  "fr": "la reconnaissance faciale",
  "zh": "臉部辨識",
  "note": "⭐ reconnaître（認出）→ la reconnaissance。Face ID 就是這個"
 },
 {
  "id": "L27_la_tablette",
  "lesson": 27,
  "fr": "la tablette",
  "zh": "平板",
  "note": "une tablette numérique＝數位平板"
 },
 {
  "id": "L27_la_soucoupe_volante",
  "lesson": 27,
  "fr": "la soucoupe volante",
  "zh": "飛碟",
  "note": "⚠️ 想像類"
 },
 {
  "id": "L27_la_téléportation",
  "lesson": 27,
  "fr": "la téléportation",
  "zh": "瞬間移動",
  "note": "⚠️ 想像類。動詞 se téléporter"
 },
 {
  "id": "L27_poser",
  "lesson": 27,
  "fr": "poser",
  "zh": "以為是「擺姿勢 pose」",
  "note": "⚠️ poser une question＝提問。這個字幾乎都跟 question 一起出現"
 },
 {
  "id": "L27_start_up",
  "lesson": 27,
  "fr": "start-up",
  "zh": "用英文唸",
  "note": "法文裡照法文的節奏唸——老師特地示範了一次"
 },
 {
  "id": "L28_Quand_tu_auras_18_ans_je",
  "lesson": 28,
  "fr": "Quand tu auras 18 ans, je t'achèterai un ordinateur.",
  "zh": "你18歲的時候，我會買一台電腦給你。",
  "note": "⭐⭐ 兩邊都是未來式。⚠️ 中文的「…的時候」很容易讓人寫成現在式，法文這裡不行"
 },
 {
  "id": "L28_Quand_tu_seras_disponibl",
  "lesson": 28,
  "fr": "Quand tu seras disponible, on s'appellera en visio ?",
  "zh": "你有空的時候，我們視訊通話好嗎？",
  "note": "⭐ quand ＋ 未來 ＋ 未來。disponible＝有空的（＝libre）；en visio＝視訊（就是 FaceTime 那種）"
 },
 {
  "id": "L28_Si_l_ordinateur_tombe_en",
  "lesson": 28,
  "fr": "Si l'ordinateur tombe en panne, appelle le réparateur.",
  "zh": "如果電腦壞了，就打給維修的人。",
  "note": "⭐ 第二式（現在＋命令）。tomber en panne＝故障（第27課的 être en panne＝壞掉的狀態）；le réparateur＝修理師傅（réparer＝修）"
 },
 {
  "id": "L28_Nous_vous_téléphonerons",
  "lesson": 28,
  "fr": "Nous vous téléphonerons quand nous rentrerons à la maison.",
  "zh": "我們回到家會打給你們。",
  "note": "⭐ quand ＋ 未來 ＋ 未來"
 },
 {
  "id": "L28_Si_tu_achètes_ce_smartph",
  "lesson": 28,
  "fr": "Si tu achètes ce smartphone, tu pourras utiliser le GPS.",
  "zh": "如果你買這支手機，你就可以用 GPS。",
  "note": "⭐ 老師的修改：原本寫 tu utiliseras le GPS 也對，但「你可以用」比「你會用」更合語意 → 用 pourras 更自然"
 },
 {
  "id": "L28_Si_vous_sortez_sans_votr",
  "lesson": 28,
  "fr": "Si vous sortez sans votre téléphone, prenez une carte.",
  "zh": "如果你們不帶手機出門，就帶張地圖。",
  "note": "⭐ 第二式（命令）。une carte 這裡是地圖"
 },
 {
  "id": "L28_Quand_mes_enfants_seront",
  "lesson": 28,
  "fr": "Quand mes enfants seront grands, ils habiteront à Paris.",
  "zh": "等我的小孩長大，他們會住在巴黎。",
  "note": "⭐ quand ＋ 未來 ＋ 未來"
 },
 {
  "id": "L28_Faites_des_recherches_à",
  "lesson": 28,
  "fr": "Faites des recherches à l'avance sur les itinéraires.",
  "zh": "事先查好路線。",
  "note": "⭐ à l'avance＝事先；un itinéraire＝路線；faire des recherches＝做查詢（recherche 是查資料，不是「研究」那麼重）"
 },
 {
  "id": "L28_Vos_proches_ne_seront_do",
  "lesson": 28,
  "fr": "Vos proches ne seront donc pas énervés.",
  "zh": "所以你的親友就不會生氣。",
  "note": "⭐ 副詞 donc 貼著動詞 seront，pas 被推到後面"
 },
 {
  "id": "L28_Donc_vos_proches_ne_sero",
  "lesson": 28,
  "fr": "Donc, vos proches ne seront pas énervés.",
  "zh": "（同義）所以，你的親友不會生氣。",
  "note": "⭐ 也可以整個丟到句首——這樣就不用擠了。⚠️ 兩種都對，插在中間比較書面、比較法國人"
 },
 {
  "id": "L28_Je_suis_Mbappé_sur_Insta",
  "lesson": 28,
  "fr": "Je suis Mbappé sur Instagram.",
  "zh": "我在 Instagram 上追蹤姆巴佩。",
  "note": "⭐⭐ 老師寫在白板上的那句。⚠️ 字面也可以讀成「我是姆巴佩」——只有 je／tu 這兩格會撞，其餘全部不一樣（il suit ≠ il est）"
 },
 {
  "id": "L28_Je_te_suis",
  "lesson": 28,
  "fr": "Je te suis.",
  "zh": "我追蹤你。／我跟著你。",
  "note": "⭐ 社群語境就是 follow。⚠️ 跟 s'abonner à 的差別見下方詞彙表"
 },
 {
  "id": "L28_C_est_vrai_ce_qu_on_raco",
  "lesson": 28,
  "fr": "C'est vrai ce qu'on raconte ?",
  "zh": "大家在傳的是真的嗎？",
  "note": "⭐ ＝ les gens（也可以是 quelqu'un）。⚠️ raconter＝講述、傳（故事、傳聞）"
 },
 {
  "id": "L28_Est_ce_qu_on_vous_a_déjà",
  "lesson": 28,
  "fr": "Est-ce qu'on vous a déjà parlé de la RoboCup ?",
  "zh": "有人跟你們講過 RoboCup 嗎？",
  "note": "⭐ ＝ quelqu'un——「有沒有人曾經…」"
 },
 {
  "id": "L28_On_a_gagné_quatre_compét",
  "lesson": 28,
  "fr": "On a gagné quatre compétitions.",
  "zh": "我們贏了四場比賽。",
  "note": "⭐ ＝ nous（說話者是隊上的人）"
 },
 {
  "id": "L28_On_est_entré_chez_moi_po",
  "lesson": 28,
  "fr": "On est entré chez moi pour voler mon ordinateur.",
  "zh": "有人闖進我家偷走我的電腦。",
  "note": "⭐ ＝ quelqu'un。⚠️ chez moi 已經標明是「我家」，所以 on 不可能是「我們」"
 },
 {
  "id": "L28_L_année_dernière_on_est",
  "lesson": 28,
  "fr": "L'année dernière, on est allés à la RoboCup.",
  "zh": "去年我們去了 RoboCup。",
  "note": "⭐⭐ ＝ nous。⚠️ 看得出來的線索是 allés 加了 s——on 當「我們」用時，分詞可以跟著複數配合"
 },
 {
  "id": "L28_Mon_téléphone_n_a_plus_d",
  "lesson": 28,
  "fr": "Mon téléphone n'a plus de batterie, il va s'éteindre.",
  "zh": "我手機沒電了，它要關機了。",
  "note": "⭐ ne … plus de＝不再有（否定的 de）；s'éteindre＝（自己）熄掉、關機"
 },
 {
  "id": "L28_Je_n_ai_pas_de_photo_de",
  "lesson": 28,
  "fr": "Je n'ai pas de photo de toi et moi, on fait un selfie ?",
  "zh": "我沒有我們兩個的照片，我們拍張自拍？",
  "note": "⭐ 這個 on ＝ nous（本課主文法②）"
 },
 {
  "id": "L28_Je_t_ai_appelé_trois_foi",
  "lesson": 28,
  "fr": "Je t'ai appelé trois fois mais tu n'as pas décroché.",
  "zh": "我打給你三次但你都沒接。",
  "note": "⭐ décrocher＝把話筒拿起來＝接電話"
 },
 {
  "id": "L28_Je_ne_suis_pas_joignable",
  "lesson": 28,
  "fr": "Je ne suis pas joignable du 7 au 27 août.",
  "zh": "我8月7日到27日聯絡不上。",
  "note": "🎙 老師說法國人放假時常這樣講（自動回覆／留言）。⭐ du … au …＝從…到…"
 },
 {
  "id": "L28_Je_te_suis_sur_Instagram",
  "lesson": 28,
  "fr": "Je te suis sur Instagram.",
  "zh": "我在 IG 上追蹤你。",
  "note": "⭐ suivre 講的是動作：我去按了追蹤"
 },
 {
  "id": "L28_Je_suis_abonné_à_sa_chaî",
  "lesson": 28,
  "fr": "Je suis abonné à sa chaîne.",
  "zh": "我訂閱了他的頻道。",
  "note": "⭐ être abonné à 講的是狀態：我現在是訂閱者。⚠️ 這個字也用在付費的：Je suis abonné à la salle de sport.（我辦了健身房會員）"
 },
 {
  "id": "L28_Internet_marche_mal_je_n",
  "lesson": 28,
  "fr": "Internet marche mal, je n'arrive pas à me connecter.",
  "zh": "網路很差，我連不上。",
  "note": "⭐⭐ ne pas arriver à ＋ 原形＝做不到、沒辦法（超高頻）；marcher＝運作（機器）"
 },
 {
  "id": "L28_Cette_application_semble",
  "lesson": 28,
  "fr": "Cette application semble géniale, je vais la télécharger.",
  "zh": "這個 app 看起來超讚，我要下載它。",
  "note": "⭐ sembler ＋ 形容詞＝看起來…（＝avoir l'air，第27課）"
 },
 {
  "id": "L28_On_l_utilise_pour_trouve",
  "lesson": 28,
  "fr": "On l'utilise pour trouver son chemin.",
  "zh": "我們用它來找路。",
  "note": "⭐ utiliser qqch pour ＋ 原形"
 },
 {
  "id": "L28_Ça_permet_d_identifier_l",
  "lesson": 28,
  "fr": "Ça permet d'identifier le visage des personnes.",
  "zh": "這能夠辨識人臉。",
  "note": "⭐ permettre de ＋ 原形＝讓…得以…（第27課出現過）"
 },
 {
  "id": "L28_On_s_en_sert_pour_fabriq",
  "lesson": 28,
  "fr": "On s'en sert pour fabriquer de petits objets.",
  "zh": "我們用它來做小東西。",
  "note": "⭐⭐ s'en servir＝用它（en 是第21課的代名詞）。⚠️ de petits objets——形容詞在前面，des 縮成 de（第22課）"
 },
 {
  "id": "L28_Il_a_fait_sensation_avec",
  "lesson": 28,
  "fr": "Il a fait sensation avec ses messages depuis les étoiles.",
  "zh": "他從星星那邊發的訊息造成了轟動。",
  "note": "⭐ faire sensation＝造成轟動（整塊記）；depuis 這裡是「從…（地點）」，不是時間"
 },
 {
  "id": "L28_Il_n_a_pas_déçu_son_mill",
  "lesson": 28,
  "fr": "Il n'a pas déçu son million d'abonnés.",
  "zh": "他沒有讓他的一百萬名追蹤者失望。",
  "note": "⭐⭐ un abonné＝訂閱者／追蹤者（就是上面詞彙表的 s'abonner）；décevoir→過去分詞 déçu（失望）"
 },
 {
  "id": "L28_avec_déjà_une_vingtaine",
  "lesson": 28,
  "fr": "avec déjà une vingtaine de tweets, en français et en anglais",
  "zh": "已經發了二十來則推特，法文跟英文都有",
  "note": "⭐ une vingtaine de＝二十來個。同型：une dizaine（十來個）、une centaine（一百來個）"
 },
 {
  "id": "L28_On_rêve_de_battre_l_équi",
  "lesson": 28,
  "fr": "On rêve de battre l'équipe humaine championne du monde.",
  "zh": "我們夢想打敗人類的世界冠軍隊。",
  "note": "⭐⭐ rêver de ＋ 原形＝夢想做…；battre＝打敗。這個 on ＝ nous"
 },
 {
  "id": "L28_J_espère_que_la_France_g",
  "lesson": 28,
  "fr": "J'espère que la France gagnera.",
  "zh": "我希望法國會贏。",
  "note": "⭐⭐ espérer que ＋ 未來式——⚠️ 期望的是還沒發生的事，所以後面接未來式，這是本課文法的實際用途"
 },
 {
  "id": "L28_En_2050_on_espère_qu_ils",
  "lesson": 28,
  "fr": "En 2050, on espère qu'ils seront très performants.",
  "zh": "2050年，希望它們會非常強。",
  "note": "⭐ performant＝性能好的、表現強的（機器、公司都能用）"
 },
 {
  "id": "L28_Demain_je_vais_essayer_d",
  "lesson": 28,
  "fr": "Demain, je vais essayer de passer une journée sans portable.",
  "zh": "明天我要試著過一天不帶手機的日子。",
  "note": "⭐ essayer de ＋ 原形（課文用過）"
 },
 {
  "id": "L28_On_dit_que_c_est_diffici",
  "lesson": 28,
  "fr": "On dit que c'est difficile, mais on ne sait jamais.",
  "zh": "大家都說很難，但誰知道呢。",
  "note": "⭐⭐ 第一個 on＝les gens（大家），第二個 on 也是泛指。on ne sait jamais＝很難說（固定說法）"
 },
 {
  "id": "L28_Si_je_me_perds_demain_je",
  "lesson": 28,
  "fr": "Si je me perds demain, je demanderai mon chemin à quelqu'un.",
  "zh": "如果我明天迷路，我會跟人問路。",
  "note": "⭐⭐ 第三式（現在＋未來）。⚠️ 主詞是 je，所以是 mon chemin"
 },
 {
  "id": "L28_Si_vous_faites_la_même_c",
  "lesson": 28,
  "fr": "Si vous faites la même chose, ne prenez pas votre chargeur !",
  "zh": "如果你們也要這樣做，別帶充電器！",
  "note": "⭐ 第二式（現在＋命令，而且是否定命令）。un chargeur＝充電器（charger＝充電）"
 },
 {
  "id": "L28_Comme_ça_si_quelqu_un_m",
  "lesson": 28,
  "fr": "Comme ça, si quelqu'un m'appelle, je réponds quand même.",
  "zh": "這樣一來，如果有人打給我，我還是接得到。",
  "note": "⭐ comme ça＝這樣一來；quand même＝還是、仍然（口語超高頻）"
 },
 {
  "id": "L28_Le_matin_je_ne_me_connec",
  "lesson": 28,
  "fr": "Le matin, je ne me connecterai pas aux réseaux sociaux.",
  "zh": "早上我不會登入社群網站。",
  "note": "⭐⭐ 反身動詞的未來式＋否定：ne me connecterai pas；se connecter à 要接 à"
 },
 {
  "id": "L28_Si_tout_se_passe_bien_je",
  "lesson": 28,
  "fr": "Si tout se passe bien, je recommencerai le mois prochain.",
  "zh": "如果一切順利，我下個月會再來一次。",
  "note": "⭐⭐ 第三式。se passer＝（事情）發生、進行；recommencer＝重新開始"
 },
 {
  "id": "L28_Et_si_c_est_trop_dur_on",
  "lesson": 28,
  "fr": "Et si c'est trop dur, on verra bien.",
  "zh": "如果太難的話，再說吧。",
  "note": "⭐⭐ on verra＝到時候再說（口語固定句，這個 on ＝ nous／泛指都通）"
 },
 {
  "id": "L28_On_en_était_au_futur",
  "lesson": 28,
  "fr": "On en était au futur.",
  "zh": "我們上次講到未來式。",
  "note": "🎙 開場第一句。⭐ en être à＝進行到…（回到上次進度的固定說法）"
 },
 {
  "id": "L28_On_avait_vu_le_vocabulai",
  "lesson": 28,
  "fr": "On avait vu le vocabulaire.",
  "zh": "我們（那時）已經看過詞彙了。",
  "note": "🎙 ⚠️ avait vu 是 plus-que-parfait（B1 才正式學），現在只要聽得懂：比過去更早的過去"
 },
 {
  "id": "L28_Ça_veut_dire_quoi_suivre",
  "lesson": 28,
  "fr": "Ça veut dire quoi, suivre ?",
  "zh": "suivre 是什麼意思？",
  "note": "🎙 老師問生詞的固定問法。⭐ Owen 自己也要主動用這句"
 },
 {
  "id": "L28_Tu_sais_ce_que_c_est",
  "lesson": 28,
  "fr": "Tu sais ce que c'est ?",
  "zh": "你知道那是什麼嗎？",
  "note": "🎙 ce que＝間接問句裡的「什麼」"
 },
 {
  "id": "L28_Tu_peux_redire_la_phrase",
  "lesson": 28,
  "fr": "Tu peux redire la phrase ?",
  "zh": "你可以再說一次這句嗎？",
  "note": "🎙 redire＝再說一次（re- ＋ dire）。⭐ 也可以拿來請對方重講"
 },
 {
  "id": "L28_On_va_voir",
  "lesson": 28,
  "fr": "On va voir.",
  "zh": "我們來看看。",
  "note": "🎙 換到下一題時的固定句"
 },
 {
  "id": "L28_Très_très_bien",
  "lesson": 28,
  "fr": "Très très bien.",
  "zh": "非常好。",
  "note": "🎙 答對時的回應（老師習慣連講兩個 très）"
 },
 {
  "id": "L28_l_appel",
  "lesson": 28,
  "fr": "l'appel",
  "zh": "一通電話（名詞）",
  "note": "m.｜⚠️⚠️ 只有一個 l。跟動詞 j'appelle（兩個 l）不同——見下方拼字那一格"
 },
 {
  "id": "L28_le_selfie",
  "lesson": 28,
  "fr": "le selfie",
  "zh": "自拍",
  "note": "m.｜直接用英文字，法文照收"
 },
 {
  "id": "L28_le_smartphone",
  "lesson": 28,
  "fr": "le smartphone",
  "zh": "智慧型手機",
  "note": "m.｜也直接用英文字"
 },
 {
  "id": "L28_le_SMS_le_texto",
  "lesson": 28,
  "fr": "le SMS = le texto",
  "zh": "簡訊",
  "note": "m.｜⚠️ 走電信不走網路——沒有網路時還能用。法文兩個字通用"
 },
 {
  "id": "L28_le_téléphone_fixe",
  "lesson": 28,
  "fr": "le téléphone fixe",
  "zh": "市內電話、家用電話",
  "note": "m.｜fixe＝固定的（不會動的那支）"
 },
 {
  "id": "L28_le_téléphone_portable_le",
  "lesson": 28,
  "fr": "le téléphone portable = le portable",
  "zh": "手機",
  "note": "m.｜⭐ 法國人日常就只說 portable。⚠️ portable 也可以指筆電，靠上下文分"
 },
 {
  "id": "L28_contacter_quelqu_un",
  "lesson": 28,
  "fr": "contacter quelqu'un",
  "zh": "聯絡某人",
  "note": "⭐ 直接接人，不加介系詞（COD）"
 },
 {
  "id": "L28_appeler_quelqu_un",
  "lesson": 28,
  "fr": "appeler quelqu'un",
  "zh": "打電話給某人",
  "note": "⭐ 也是直接接人（COD）。⛔ 不說 appeler à quelqu'un"
 },
 {
  "id": "L28_téléphoner_à_quelqu_un",
  "lesson": 28,
  "fr": "téléphoner à quelqu'un",
  "zh": "打電話給某人",
  "note": "⚠️⚠️ 這個要加 à（COI）→ 代名詞用 lui / leur"
 },
 {
  "id": "L28_répondre_au_téléphone",
  "lesson": 28,
  "fr": "répondre au téléphone",
  "zh": "接電話",
  "note": "⚠️ répondre à（COI）→ Je vais lui répondre"
 },
 {
  "id": "L28_décrocher_raccrocher",
  "lesson": 28,
  "fr": "décrocher ≠ raccrocher",
  "zh": "接起 ≠ 掛斷",
  "note": "⭐ 字根 crochet＝掛鉤（老式電話掛在鉤子上）：dé-＝拿下來、r(a)-＝掛回去"
 },
 {
  "id": "L28_allumer_éteindre",
  "lesson": 28,
  "fr": "allumer ≠ éteindre",
  "zh": "開機 ≠ 關機",
  "note": "⚠️⚠️ 這一組只用在電、燈、機器；門窗是 ouvrir / fermer，不能混用"
 },
 {
  "id": "L28_être_joignable",
  "lesson": 28,
  "fr": "être joignable",
  "zh": "聯絡得上",
  "note": "⭐ 來自 joindre qqn（聯絡到某人）。⚠️ 跟 rejoindre（去跟某人會合）同字根"
 },
 {
  "id": "L28_le_PC_l_ordinateur",
  "lesson": 28,
  "fr": "le PC = l'ordinateur",
  "zh": "電腦",
  "note": "m.｜⭐ 口語常說 l'ordi（縮寫）"
 },
 {
  "id": "L28_l_écran",
  "lesson": 28,
  "fr": "l'écran",
  "zh": "螢幕",
  "note": "m.｜⭐ le grand écran＝電影（大銀幕）、le petit écran＝電視。老師特地補的"
 },
 {
  "id": "L28_le_clavier",
  "lesson": 28,
  "fr": "le clavier",
  "zh": "鍵盤",
  "note": "m.｜字根 la clé（鍵）"
 },
 {
  "id": "L28_la_souris",
  "lesson": 28,
  "fr": "la souris",
  "zh": "滑鼠",
  "note": "f.｜⚠️⚠️ 跟英文一樣是「老鼠」。而且 Souris ! 也是 sourire（微笑）的命令式——同形不同字"
 },
 {
  "id": "L28_l_imprimante",
  "lesson": 28,
  "fr": "l'imprimante",
  "zh": "印表機",
  "note": "f.｜動詞是 imprimer（列印）"
 },
 {
  "id": "L28_la_clé_USB",
  "lesson": 28,
  "fr": "la clé USB",
  "zh": "隨身碟",
  "note": "f.｜⚠️ 台灣人講「USB」，法文是 clé USB（USB 鑰匙）。英文是 flash drive"
 },
 {
  "id": "L28_l_appli_cation",
  "lesson": 28,
  "fr": "l'appli(cation)",
  "zh": "app、應用程式",
  "note": "f.。⭐ 口語就說 appli"
 },
 {
  "id": "L28_le_site_Internet",
  "lesson": 28,
  "fr": "le site Internet",
  "zh": "網站",
  "note": ""
 },
 {
  "id": "L28_se_connecter_se_déconnec",
  "lesson": 28,
  "fr": "se connecter ≠ se déconnecter",
  "zh": "登入 ≠ 登出",
  "note": "⭐ 反身動詞：je me connecte"
 },
 {
  "id": "L28_s_abonner_se_désabonner",
  "lesson": 28,
  "fr": "s'abonner ≠ se désabonner",
  "zh": "訂閱／追蹤 ≠ 取消訂閱",
  "note": "⭐ 名詞 un abonnement＝訂閱、會員資格（健身房、電信、電子報都用）"
 },
 {
  "id": "L28_en_ligne",
  "lesson": 28,
  "fr": "en ligne",
  "zh": "線上（online）",
  "note": "⚠️⚠️ 不是「排隊」——排隊是 faire la queue（la queue＝尾巴，人排成一條尾巴）"
 },
 {
  "id": "L28_envoyer_un_courriel",
  "lesson": 28,
  "fr": "envoyer un courriel",
  "zh": "寄一封電子郵件",
  "note": "⭐ le courriel ＝ courrier électronique（法文自己造的字）；le mail / l'e-mail 也通用"
 },
 {
  "id": "L28_télécharger_un_document",
  "lesson": 28,
  "fr": "télécharger un document, une vidéo, une photo",
  "zh": "下載檔案／影片／照片",
  "note": "⚠️ un document 這裡是檔案（file）"
 },
 {
  "id": "L28_faire_une_visio_conféren",
  "lesson": 28,
  "fr": "faire une visio(conférence)",
  "zh": "視訊通話／視訊會議",
  "note": "⭐ 口語 on s'appelle en visio＝我們視訊"
 },
 {
  "id": "L28_réseaux_sociaux",
  "lesson": 28,
  "fr": "réseaux sociaux",
  "zh": "複數兩個字都要變",
  "note": "⚠️ réseau→réseaux（-eau 加 x，不是 s）、social→sociaux（-al→-aux）。老師拿 cheval→chevaux 做對照"
 },
 {
  "id": "L29_J_ai_aussi_une_grande_qu",
  "lesson": 29,
  "fr": "J'ai aussi une grande quantité d'herbes aromatiques.",
  "zh": "我也有很大量的香草。",
  "note": "⭐ les herbes aromatiques＝香草（herbe＝草、aromatique＝有香氣的）"
 },
 {
  "id": "L29_Je_cuisine_mes_légumes_a",
  "lesson": 29,
  "fr": "Je cuisine mes légumes avec les œufs de mon poulailler.",
  "zh": "我用自家雞舍的蛋來煮我的菜。",
  "note": "⭐ le poulailler＝雞舍（le poulet＝雞 → 雞住的地方）"
 },
 {
  "id": "L29_Mon_propre_mug",
  "lesson": 29,
  "fr": "Mon propre mug.",
  "zh": "我自己的杯子。",
  "note": "⭐ 形容詞在前 → 「自己的」"
 },
 {
  "id": "L29_Mon_mug_est_propre",
  "lesson": 29,
  "fr": "Mon mug est propre.",
  "zh": "我的杯子是乾淨的。",
  "note": "⭐ 形容詞在後 → 「乾淨的」。⚠️ 同一個字、位置決定意思，跟第22課完全同一條規則"
 },
 {
  "id": "L29_J_en_ai_pas",
  "lesson": 29,
  "fr": "J'en ai pas.",
  "zh": "我沒有。（口語）",
  "note": "⚠️⚠️ 課本 Attention：口語常把 ne 吃掉，變成 j'en ai pas。⭐ 老師強調：ne 才是真正的否定（pas 可以換成 rien／personne／jamais），但講話時反而是 ne 消失"
 },
 {
  "id": "L29_Se_laver_les_mains_Lavez",
  "lesson": 29,
  "fr": "Se laver les mains → Lavez-vous les mains !",
  "zh": "洗手 → 請洗手！",
  "note": "⭐⭐ 代名詞跑到動詞後面並用連字號接住"
 },
 {
  "id": "L29_Brossez_vous_les_dents_m",
  "lesson": 29,
  "fr": "Brossez-vous les dents, matin et soir !",
  "zh": "早晚刷牙！",
  "note": "⭐ 老師當堂補的（給客人的提醒）。se brosser les dents＝刷牙"
 },
 {
  "id": "L29_Dans_ce_restaurant_il_fa",
  "lesson": 29,
  "fr": "Dans ce restaurant, il faut réserver la table à l'avance.",
  "zh": "在這家餐廳，必須事先訂位。",
  "note": "⭐ il faut 直接接原形（⛔ 不加 de）；à l'avance＝事先（第28課的字）"
 },
 {
  "id": "L29_Il_est_défendu_de_boire",
  "lesson": 29,
  "fr": "Il est défendu de boire l'eau de ce robinet.",
  "zh": "禁止喝這個水龍頭的水。",
  "note": "⭐ le robinet＝水龍頭。⚠️ 老師的語感差別：défendu 比 interdit 軟一點——喝了會生病，但不會有人來抓你"
 },
 {
  "id": "L29_Sinon_vous_pouvez_prendr",
  "lesson": 29,
  "fr": "Sinon, vous pouvez prendre une amende.",
  "zh": "否則你可能會被罰款。",
  "note": "⭐⭐ sinon＝否則；une amende＝罰款。⚠️ 見下方發音警報：amende（罰款）跟 amande（杏仁）同音"
 },
 {
  "id": "L29_Chez_les_Pondu_il_est_né",
  "lesson": 29,
  "fr": "Chez les Pondu, il est nécessaire d'attendre les autres.",
  "zh": "在 Pondu 家，必須等別人。",
  "note": "⭐ 反過來就是把否定拿掉"
 },
 {
  "id": "L29_Il_ne_faut_pas_mettre_le",
  "lesson": 29,
  "fr": "Il ne faut pas mettre les coudes sur la table.",
  "zh": "不可以把手肘放在桌上。",
  "note": "⭐ le coude＝手肘。原文是 il faut mettre…（Dupon 家），反過來加 ne…pas"
 },
 {
  "id": "L29_Vous_ne_pouvez_pas_sorti",
  "lesson": 29,
  "fr": "Vous ne pouvez pas sortir de table quand vous voulez.",
  "zh": "不可以想離席就離席。",
  "note": "⭐ sortir de table＝離開餐桌（⚠️ 沒有冠詞，是固定說法）"
 },
 {
  "id": "L29_Je_fais_cuire_le_gâteau",
  "lesson": 29,
  "fr": "Je fais cuire le gâteau.",
  "zh": "我把蛋糕烤熟。",
  "note": "⭐⭐ 煮東西要用 faire cuire（讓它熟）。⛔ 不能說 je cuis le gâteau"
 },
 {
  "id": "L29_20_cl_de_lait",
  "lesson": 29,
  "fr": "20 cl de lait",
  "zh": "200 毫升的牛奶",
  "note": "⚠️⚠️ 法國用 cl（centilitre），台灣用 ml。換算：cl 後面加一個 0 就是 ml（20 cl＝200 ml）。還有 dl（décilitre）但少用"
 },
 {
  "id": "L29_la_crème_chantilly",
  "lesson": 29,
  "fr": "la crème chantilly",
  "zh": "打發鮮奶油",
  "note": "⚠️ Owen 問「chantilly 是什麼意思」→ 老師：沒有別的意思，法國人就這樣叫打發鮮奶油（可能來自一個舊品牌名）"
 },
 {
  "id": "L29_Le_dimanche_je_cuisine_p",
  "lesson": 29,
  "fr": "Le dimanche, je cuisine pour toute la famille.",
  "zh": "星期天我為全家人下廚。",
  "note": "⭐ le dimanche（加定冠詞）＝每個星期天"
 },
 {
  "id": "L29_Des_oignons_J_en_achète",
  "lesson": 29,
  "fr": "Des oignons ? J'en achète toujours une botte.",
  "zh": "洋蔥嗎？我總是買一把。",
  "note": "⭐⭐ en ＋ 量詞留在後面（une botte）"
 },
 {
  "id": "L29_De_la_farine_Il_m_en_fau",
  "lesson": 29,
  "fr": "De la farine ? Il m'en faut 500 grammes.",
  "zh": "麵粉嗎？我需要500公克。",
  "note": "⭐⭐ 精確數量：en ＋ 數字留下來。il me faut＝我需要"
 },
 {
  "id": "L29_À_la_maison_il_faut_lave",
  "lesson": 29,
  "fr": "À la maison, il faut laver les légumes avant de les couper.",
  "zh": "在家裡，切菜之前一定要先洗。",
  "note": "⭐ il faut ＋ 原形（不加 de）；avant de ＋ 原形＝在…之前"
 },
 {
  "id": "L29_Lavez_vous_les_mains_ava",
  "lesson": 29,
  "fr": "Lavez-vous les mains avant de commencer !",
  "zh": "開始之前先洗手！",
  "note": "⭐⭐ 反身動詞的肯定命令式：代名詞放後面並用連字號"
 },
 {
  "id": "L29_Il_est_interdit_de_touch",
  "lesson": 29,
  "fr": "Il est interdit de toucher au four quand il est chaud.",
  "zh": "烤箱燙的時候禁止碰它。",
  "note": "⭐ il est interdit de ＋ 原形；toucher à＝碰"
 },
 {
  "id": "L29_Mes_enfants_en_mangent_t",
  "lesson": 29,
  "fr": "Mes enfants en mangent toujours deux parts.",
  "zh": "我的小孩總是吃兩塊。",
  "note": "⭐⭐ en ＋ 數字：deux parts 留在後面。une part＝一塊（切開的）"
 },
 {
  "id": "L29_Ils_ne_doivent_pas_mange",
  "lesson": 29,
  "fr": "Ils ne doivent pas manger avant les autres.",
  "zh": "他們不可以比別人先吃。",
  "note": "⭐ 禁止：ne devoir pas ＋ 原形"
 },
 {
  "id": "L29_De_la_crème_chantilly_No",
  "lesson": 29,
  "fr": "De la crème chantilly ? Non merci, je n'en veux pas.",
  "zh": "鮮奶油嗎？不用了，謝謝，我不要。",
  "note": "⭐⭐ ⛔ 不能只說 je ne veux pas——vouloir 後面要有東西，所以用 en 收住"
 },
 {
  "id": "L29_Mais_le_café_lui_je_le_v",
  "lesson": 29,
  "fr": "Mais le café, lui, je le veux bien.",
  "zh": "但咖啡嘛，我倒是想要。",
  "note": "⭐⭐ 特定的那一樣東西 → 用 le 不是 en。跟上一句剛好成對比"
 },
 {
  "id": "L29_C_est_la_spécialité_de_l",
  "lesson": 29,
  "fr": "C'est la spécialité de la maison.",
  "zh": "這是本店的招牌菜。",
  "note": "🇫🇷 課本 Unité 6 的標語。⭐ 老師的用法更廣：去外婆家永遠想吃同一道，因為那是 sa spécialité"
 },
 {
  "id": "L29_Tu_comprends",
  "lesson": 29,
  "fr": "Tu comprends ?",
  "zh": "你懂嗎？",
  "note": "🎙 講完一個概念後的確認"
 },
 {
  "id": "L29_Je_vous_verse_un_verre_d",
  "lesson": 29,
  "fr": "Je vous verse un verre d'eau ?",
  "zh": "我幫你倒杯水好嗎？",
  "note": "🎙 老師用來示範 verser 的日常用法——不只用在食譜"
 },
 {
  "id": "L29_Préchauffez_le_four_à_20",
  "lesson": 29,
  "fr": "Préchauffez le four à 200°C.",
  "zh": "把烤箱預熱到200度。",
  "note": "⭐ pré-（預先）＋ chauffer（加熱）；le four＝烤箱"
 },
 {
  "id": "L29_Lavez_et_séchez_les_frui",
  "lesson": 29,
  "fr": "Lavez et séchez les fruits rouges.",
  "zh": "把紅色莓果洗淨擦乾。",
  "note": "laver＝洗、sécher＝弄乾（形容詞 sec＝乾的）"
 },
 {
  "id": "L29_Versez_la_pâte_sur_les_f",
  "lesson": 29,
  "fr": "Versez la pâte sur les fruits.",
  "zh": "把麵糊倒在水果上。",
  "note": "⭐⭐ verser＝倒；la pâte＝麵糊／麵團（見下方）"
 },
 {
  "id": "L29_Coupez_le_beurre_en_peti",
  "lesson": 29,
  "fr": "Coupez le beurre en petits morceaux et posez-les dessus.",
  "zh": "把奶油切成小塊放在上面。",
  "note": "⭐ couper en morceaux＝切成塊；dessus＝在上面。⚠️ posez-les＝命令式後接代名詞"
 },
 {
  "id": "L29_l_aubergine_f",
  "lesson": 29,
  "fr": "l'aubergine (f.)",
  "zh": "茄子",
  "note": ""
 },
 {
  "id": "L29_l_avocat_m",
  "lesson": 29,
  "fr": "l'avocat (m.)",
  "zh": "酪梨",
  "note": "⚠️ 同一個字也是律師——靠上下文分"
 },
 {
  "id": "L29_la_betterave",
  "lesson": 29,
  "fr": "la betterave",
  "zh": "甜菜根",
  "note": "⚠️ 台灣少見。紫紅色，甜的"
 },
 {
  "id": "L29_la_carotte",
  "lesson": 29,
  "fr": "la carotte",
  "zh": "胡蘿蔔",
  "note": ""
 },
 {
  "id": "L29_le_céleri",
  "lesson": 29,
  "fr": "le céleri",
  "zh": "芹菜",
  "note": ""
 },
 {
  "id": "L29_la_courge",
  "lesson": 29,
  "fr": "la courge",
  "zh": "瓜類（總稱）",
  "note": "⭐ 老師：courge 是一整個家族，la courgette（櫛瓜）只是其中一種"
 },
 {
  "id": "L29_l_endive_f",
  "lesson": 29,
  "fr": "l'endive (f.)",
  "zh": "苦苣",
  "note": "⚠️⚠️ 老師強調很苦，台灣沒吃過。法國人常在裡面夾東西吃"
 },
 {
  "id": "L29_le_navet",
  "lesson": 29,
  "fr": "le navet",
  "zh": "蕪菁（白蘿蔔那類）",
  "note": "⚠️ 台灣少見"
 },
 {
  "id": "L29_l_oignon_m",
  "lesson": 29,
  "fr": "l'oignon (m.)",
  "zh": "洋蔥",
  "note": ""
 },
 {
  "id": "L29_le_poireau",
  "lesson": 29,
  "fr": "le poireau",
  "zh": "韭蔥",
  "note": "⚠️⚠️ 台灣沒有。長得像超長超粗的蔥"
 },
 {
  "id": "L29_le_radis",
  "lesson": 29,
  "fr": "le radis",
  "zh": "小蘿蔔",
  "note": "⭐ 台灣叫櫻桃蘿蔔。老師：法國人不煮它，洗一洗沾奶油生吃"
 },
 {
  "id": "L29_la_farine",
  "lesson": 29,
  "fr": "la farine",
  "zh": "麵粉",
  "note": ""
 },
 {
  "id": "L29_les_lentilles_f",
  "lesson": 29,
  "fr": "les lentilles (f.)",
  "zh": "扁豆",
  "note": "⚠️ 台灣少見。légume sec＝乾豆類"
 },
 {
  "id": "L29_les_pois_chiches_m",
  "lesson": 29,
  "fr": "les pois chiches (m.)",
  "zh": "鷹嘴豆",
  "note": "⭐ 中東餐廳的 falafel、鷹嘴豆泥就是它"
 },
 {
  "id": "L29_le_riz",
  "lesson": 29,
  "fr": "le riz",
  "zh": "米、飯",
  "note": "⭐ 老師：le riz 是 céréale（穀類），跟麵粉同一組"
 },
 {
  "id": "L29_la_semoule",
  "lesson": 29,
  "fr": "la semoule",
  "zh": "粗麥（庫斯庫斯的原料）",
  "note": "🇫🇷 le couscous＝北非小米飯，UNESCO 非物質文化遺產，也是法國人最愛的菜之一"
 },
 {
  "id": "L29_l_amande_f",
  "lesson": 29,
  "fr": "l'amande (f.)",
  "zh": "杏仁",
  "note": "⚠️⚠️ 跟 une amende（罰款）同音——見下方發音警報"
 },
 {
  "id": "L29_la_banane",
  "lesson": 29,
  "fr": "la banane",
  "zh": "香蕉",
  "note": ""
 },
 {
  "id": "L29_la_framboise",
  "lesson": 29,
  "fr": "la framboise",
  "zh": "覆盆子",
  "note": ""
 },
 {
  "id": "L29_la_groseille",
  "lesson": 29,
  "fr": "la groseille",
  "zh": "紅醋栗",
  "note": "⚠️ 台灣少見。食譜裡拿來裝飾"
 },
 {
  "id": "L29_le_kiwi",
  "lesson": 29,
  "fr": "le kiwi",
  "zh": "奇異果",
  "note": ""
 },
 {
  "id": "L29_la_mûre",
  "lesson": 29,
  "fr": "la mûre",
  "zh": "黑莓",
  "note": "⚠️⚠️ 跟 la myrtille（藍莓）最容易混。老師：這些莓果多半是在森林裡找到的"
 },
 {
  "id": "L29_la_myrtille",
  "lesson": 29,
  "fr": "la myrtille",
  "zh": "藍莓",
  "note": ""
 },
 {
  "id": "L29_la_poire",
  "lesson": 29,
  "fr": "la poire",
  "zh": "西洋梨",
  "note": ""
 },
 {
  "id": "L29_la_prune",
  "lesson": 29,
  "fr": "la prune",
  "zh": "李子",
  "note": ""
 },
 {
  "id": "L29_les_crevettes_f",
  "lesson": 29,
  "fr": "les crevettes (f.)",
  "zh": "蝦",
  "note": "⭐ les fruits de mer＝海鮮（第22課出現過）"
 },
 {
  "id": "L29_la_cannelle",
  "lesson": 29,
  "fr": "la cannelle",
  "zh": "肉桂",
  "note": ""
 },
 {
  "id": "L29_la_coriandre",
  "lesson": 29,
  "fr": "la coriandre",
  "zh": "香菜",
  "note": "⭐ 老師跟 Owen 都不愛。⚠️ 拼字：coriandre"
 },
 {
  "id": "L29_le_cumin",
  "lesson": 29,
  "fr": "le cumin",
  "zh": "孜然",
  "note": ""
 },
 {
  "id": "L29_le_curcuma",
  "lesson": 29,
  "fr": "le curcuma",
  "zh": "薑黃",
  "note": ""
 },
 {
  "id": "L29_le_gingembre",
  "lesson": 29,
  "fr": "le gingembre",
  "zh": "薑",
  "note": ""
 },
 {
  "id": "L29_la_menthe",
  "lesson": 29,
  "fr": "la menthe",
  "zh": "薄荷",
  "note": ""
 },
 {
  "id": "L29_la_muscade",
  "lesson": 29,
  "fr": "la muscade",
  "zh": "肉豆蔻",
  "note": ""
 },
 {
  "id": "L29_le_safran",
  "lesson": 29,
  "fr": "le safran",
  "zh": "番紅花",
  "note": "🇫🇷 最貴的香料。老師提到台北101旁邊有間印度餐廳就叫這個名字"
 },
 {
  "id": "L29_une_barquette_de",
  "lesson": 29,
  "fr": "une barquette de",
  "zh": "一小盒（塑膠盒）",
  "note": "framboises、fraises（軟的莓果）"
 },
 {
  "id": "L29_une_botte_de",
  "lesson": 29,
  "fr": "une botte de",
  "zh": "一把（綁起來的）",
  "note": "oignons、carottes、radis"
 },
 {
  "id": "L29_un_bouquet_de",
  "lesson": 29,
  "fr": "un bouquet de",
  "zh": "一束",
  "note": "menthe、coriandre（香草）"
 },
 {
  "id": "L29_une_boule_de",
  "lesson": 29,
  "fr": "une boule de",
  "zh": "一球",
  "note": "glace（冰淇淋）"
 },
 {
  "id": "L29_une_feuille_de",
  "lesson": 29,
  "fr": "une feuille de",
  "zh": "一片葉子",
  "note": "menthe"
 },
 {
  "id": "L29_une_pincée_de",
  "lesson": 29,
  "fr": "une pincée de",
  "zh": "一撮",
  "note": "sel、poivre"
 },
 {
  "id": "L29_une_tablette_de",
  "lesson": 29,
  "fr": "une tablette de",
  "zh": "一片（板狀）",
  "note": "chocolat。⭐ 老師：法國人也用 tablette 講腹肌"
 },
 {
  "id": "L29_un_pot_de",
  "lesson": 29,
  "fr": "un pot de",
  "zh": "一罐／一盒",
  "note": "crème、yaourt"
 },
 {
  "id": "L29_ajouter",
  "lesson": 29,
  "fr": "ajouter",
  "zh": "加",
  "note": ""
 },
 {
  "id": "L29_couper_en_morceaux",
  "lesson": 29,
  "fr": "couper (en morceaux)",
  "zh": "切（成塊）",
  "note": ""
 },
 {
  "id": "L29__faire_cuire",
  "lesson": 29,
  "fr": "(faire) cuire",
  "zh": "烹煮",
  "note": "⚠️⚠️ 一定要 faire cuire，不然煮的是你自己"
 },
 {
  "id": "L29_laver",
  "lesson": 29,
  "fr": "laver",
  "zh": "洗",
  "note": ""
 },
 {
  "id": "L29_mélanger",
  "lesson": 29,
  "fr": "mélanger",
  "zh": "混合",
  "note": ""
 },
 {
  "id": "L29_mettre_au_four_enfourner",
  "lesson": 29,
  "fr": "mettre au four = enfourner",
  "zh": "送進烤箱",
  "note": "⭐ 兩種說法都要認得"
 },
 {
  "id": "L29_préchauffer_le_four",
  "lesson": 29,
  "fr": "préchauffer le four",
  "zh": "預熱烤箱",
  "note": ""
 },
 {
  "id": "L29_préparer",
  "lesson": 29,
  "fr": "préparer",
  "zh": "準備",
  "note": ""
 },
 {
  "id": "L29__laisser_refroidir",
  "lesson": 29,
  "fr": "(laisser) refroidir",
  "zh": "（讓它）冷卻",
  "note": ""
 },
 {
  "id": "L29_servir",
  "lesson": 29,
  "fr": "servir",
  "zh": "上桌、端出",
  "note": ""
 },
 {
  "id": "L29_sortir_du_four",
  "lesson": 29,
  "fr": "sortir du four",
  "zh": "從烤箱拿出來",
  "note": ""
 },
 {
  "id": "L29_verser",
  "lesson": 29,
  "fr": "verser",
  "zh": "倒",
  "note": "⭐ 也用在倒飲料：Je vous verse un verre d'eau ?"
 },
 {
  "id": "L30_Vous_ne_devez_pas_être_c",
  "lesson": 30,
  "fr": "Vous ne devez pas être cuisinier ou cuisinière de métier.",
  "zh": "你不可以是職業廚師。",
  "note": "⭐⭐ de métier＝以…為職業的（＝professionnel，第29課的字）。⚠️ 這是整份規範的第一條：Locmiam 只給業餘的人用"
 },
 {
  "id": "L30_Utilisez_toujours_de_l_e",
  "lesson": 30,
  "fr": "Utilisez toujours de l'eau potable.",
  "zh": "請永遠使用可飲用水。",
  "note": "⭐ potable＝可飲用的（drinkable）。命令式肯定句"
 },
 {
  "id": "L30_Oui_je_m_engage_à_respec",
  "lesson": 30,
  "fr": "Oui, je m'engage à respecter la charte Locmiam.",
  "zh": "是的，我承諾遵守 Locmiam 規範。",
  "note": "⭐ 表單最後的勾選句；s'engager à ＋ 原形＝承諾做…"
 },
 {
  "id": "L30_poils",
  "lesson": 30,
  "fr": "poils",
  "zh": "（動物的）毛",
  "note": "⚠️⚠️ 人的頭髮是 cheveux，但動物的毛（包括貓狗）一律叫 poils，不能說 cheveux de chat。⛔ 這是老師當堂糾正的：poils 也用在人的體毛，但頭髮永遠是 cheveux"
 },
 {
  "id": "L30_horaire_d_ouverture_de_8",
  "lesson": 30,
  "fr": "horaire d'ouverture de 8h à 12h",
  "zh": "營業時間 8點到12點",
  "note": "⭐ l'horaire＝時間、時刻表（和 l'heure 不同，horaire 講的是一個時段安排）"
 },
 {
  "id": "L30_le_tartare_de_bœuf_d_alg",
  "lesson": 30,
  "fr": "le tartare (de bœuf, d'algues, etc.)",
  "zh": "韃靼（生牛肉、生海藻等）",
  "note": "⭐⭐ 生食料理，跟法式食物「生食」文化有關；⚠️ 不是台灣說的「塔塔醬」（tartare sauce 是另一種東西，老師確認兩者不同）"
 },
 {
  "id": "L30_la_moutarde_de_Dijon",
  "lesson": 30,
  "fr": "la moutarde de Dijon",
  "zh": "第戎芥末醬",
  "note": "🇫🇷 老師補充：Dijon 是法國一座以芥末聞名的城市"
 },
 {
  "id": "L30_le_vinaigre",
  "lesson": 30,
  "fr": "le vinaigre",
  "zh": "醋",
  "note": "⭐ vinaigrette＝油醋醬（vinaigre＝醋 ＋ -ette）。老師示範了一款薯片沾醬：橄欖油＋鹽＋薑＋balsamique（巴薩米克醋）"
 },
 {
  "id": "L30_C_est_plus_cher_en_Franc",
  "lesson": 30,
  "fr": "C'est plus cher en France, mais c'est plus healthy.",
  "zh": "在法國比較貴，但比較健康。",
  "note": "🎙 老師的個人觀察對照：台灣的麥當勞是全世界最便宜的之一；法國一個人吃麥當勞可能要台幣五、六百元"
 },
 {
  "id": "L30_Le_colombo_c_est_la_spéc",
  "lesson": 30,
  "fr": "Le colombo, c'est la spécialité de la maison.",
  "zh": "colombo 是本店招牌菜。",
  "note": "⭐ la spécialité de la maison＝本店招牌（也可以說 spécialité du restaurant）。老師的延伸用法：去外婆家永遠想吃同一道菜，因為那是 sa spécialité（她的拿手菜）——不限於餐廳"
 },
 {
  "id": "L30_Ce_chef_n_a_eu_que_de_bo",
  "lesson": 30,
  "fr": "Ce chef n'a eu que de bonnes critiques.",
  "zh": "這位主廚只得到好評。",
  "note": "課本第3b題答案。⭐ une critique 在法文可以是正面的，不像英文 criticism 偏負面——老師特別點出這個假朋友；n'a eu 是 avoir 的 passé composé"
 },
 {
  "id": "L30_Vous_avez_déjà_fait_un_r",
  "lesson": 30,
  "fr": "Vous avez déjà fait un régime ? — Je n'en ai jamais fait.",
  "zh": "你曾經節食過嗎？——我從來沒節食過。",
  "note": "⭐ un régime＝節食計畫（不是「政權」，這裡是飲食語境）；ne...jamais＝從來不"
 },
 {
  "id": "L30_gastronomique",
  "lesson": 30,
  "fr": "gastronomique",
  "zh": "美食的、頂級料理的",
  "note": "⭐⭐ 拆成兩半：gastro-＝胃、腹部相關（跟英文 gastric 同源）＋ -nomique＝知識、規律（跟 loi／connaissance 同源，如同 économique 裡的 -nomique）。老師的講法：「胃的知識」——很懂吃的學問"
 },
 {
  "id": "L30_Près_de_chez_moi_il_y_a",
  "lesson": 30,
  "fr": "Près de chez moi, il y a un petit bistrot que j'adore.",
  "zh": "我家附近有一間我很喜歡的小酒館。",
  "note": "⭐ près de chez moi＝在我家附近（Locmiam charte 的字）"
 },
 {
  "id": "L30_On_était_là_la_dernière",
  "lesson": 30,
  "fr": "On était là la dernière fois.",
  "zh": "我們上次講到這裡。",
  "note": "🎙 課堂開場、接續上次進度的固定句"
 },
 {
  "id": "L30_C_est_bon",
  "lesson": 30,
  "fr": "C'est bon ?",
  "zh": "可以嗎？／懂了嗎？",
  "note": "🎙 確認理解的口頭禪，跟第28、29課記過的 On est bon? 同一組"
 },
 {
  "id": "L30_le_bistrot_la_brasserie",
  "lesson": 30,
  "fr": "le bistrot = la brasserie",
  "zh": "小酒館＝啤酒館餐廳",
  "note": "⭐ 兩個字互為同義詞"
 },
 {
  "id": "L30_le_fast_food_la_restaura",
  "lesson": 30,
  "fr": "le fast-food = la restauration rapide",
  "zh": "速食",
  "note": "⭐ 老師補的正式說法：la restauration rapide"
 },
 {
  "id": "L30_le_restaurant_végan",
  "lesson": 30,
  "fr": "le restaurant végan",
  "zh": "全素餐廳",
  "note": "不含任何動物性成分"
 },
 {
  "id": "L30_le_restaurant_végétarien",
  "lesson": 30,
  "fr": "le restaurant végétarien",
  "zh": "素食餐廳",
  "note": ""
 },
 {
  "id": "L30_le_traiteur",
  "lesson": 30,
  "fr": "le traiteur",
  "zh": "外燴、私廚",
  "note": "⭐⭐ 老師解釋：不是在餐廳吃，是婚禮、活動這種在外面（例如城堡）辦桌時請人來做菜，中文最接近「私廚／外燴」"
 },
 {
  "id": "L30_à_emporter_sur_place",
  "lesson": 30,
  "fr": "à emporter ≠ sur place",
  "zh": "外帶 ≠ 內用",
  "note": "⭐⭐ 打電話訂餐或到店裡都可以用這組回答，對應台灣的「內用外帶」"
 },
 {
  "id": "L30_l_ambiance_f",
  "lesson": 30,
  "fr": "l'ambiance (f.)",
  "zh": "氣氛",
  "note": ""
 },
 {
  "id": "L30_commander_des_plats",
  "lesson": 30,
  "fr": "commander des plats",
  "zh": "點餐、訂餐",
  "note": ""
 },
 {
  "id": "L30_fait_maison",
  "lesson": 30,
  "fr": "fait maison",
  "zh": "自家製、手工做的",
  "note": "Locmiam charte 的核心詞"
 },
 {
  "id": "L30_la_nappe",
  "lesson": 30,
  "fr": "la nappe",
  "zh": "桌布",
  "note": "老師：bistrot 的招牌是紅白格子桌布（nappe à carreaux）"
 },
 {
  "id": "L30_le_pourboire",
  "lesson": 30,
  "fr": "le pourboire",
  "zh": "小費",
  "note": ""
 },
 {
  "id": "L30_le_serveur_la_serveuse",
  "lesson": 30,
  "fr": "le serveur, la serveuse",
  "zh": "服務生（男／女）",
  "note": ""
 },
 {
  "id": "L30_le_service",
  "lesson": 30,
  "fr": "le service",
  "zh": "服務",
  "note": ""
 },
 {
  "id": "L30_le_tablier",
  "lesson": 30,
  "fr": "le tablier",
  "zh": "圍裙",
  "note": "回鍋 Locmiam charte 的字"
 },
 {
  "id": "L30_acide",
  "lesson": 30,
  "fr": "acide",
  "zh": "酸",
  "note": ""
 },
 {
  "id": "L30_amer_amère",
  "lesson": 30,
  "fr": "amer, amère",
  "zh": "苦",
  "note": "陰陽性字尾不同（-er → -ère）"
 },
 {
  "id": "L30_épicé_e_pimenté_e",
  "lesson": 30,
  "fr": "épicé(e) = pimenté(e)",
  "zh": "辣、辛香",
  "note": "兩個同義字都要認得"
 },
 {
  "id": "L30_fade",
  "lesson": 30,
  "fr": "fade",
  "zh": "淡而無味",
  "note": "⭐ 老師：加鹽 (sel) 會讓食物從 fade 變 goûteux——fade 的反義字就是 goûteux，不是 salé"
 },
 {
  "id": "L30_goûteux_goûteuse",
  "lesson": 30,
  "fr": "goûteux, goûteuse",
  "zh": "有味道的、鮮美的",
  "note": ""
 },
 {
  "id": "L30_gras_grasse",
  "lesson": 30,
  "fr": "gras, grasse",
  "zh": "油、肥（食物）",
  "note": "⚠️ gros（人胖）跟 gras（食物油）是不同字，發音也不同，容易混——見下方發音警報"
 },
 {
  "id": "L30_déguster",
  "lesson": 30,
  "fr": "déguster",
  "zh": "細細品嚐",
  "note": "⭐⭐ 帶著享受、專注的心情小口吃／喝，課本定義：manger ou boire de petites quantités。老師：這個字英文沒有剛好對應的詞，最接近 savor"
 },
 {
  "id": "L30_grignoter",
  "lesson": 30,
  "fr": "grignoter",
  "zh": "正餐之間吃零食",
  "note": "⭐⭐ 課本原文（Au bistrot 課文註1）：manger un peu entre les repas——在早餐跟午餐、午餐跟晚餐之間吃一點"
 },
 {
  "id": "L30_se_régaler",
  "lesson": 30,
  "fr": "se régaler",
  "zh": "大快朵頤、吃得很滿足",
  "note": "⭐ un régal（名詞：一種享受）也是這課評論裡最常見的稱讚語"
 },
 {
  "id": "L30_gourmand_e",
  "lesson": 30,
  "fr": "gourmand(e)",
  "zh": "貪吃、愛吃（什麼都愛吃）",
  "note": "Une personne qui aime manger."
 },
 {
  "id": "L30_difficile",
  "lesson": 30,
  "fr": "difficile",
  "zh": "挑食、難搞",
  "note": "Une personne qui n'aime que très peu d'aliments.（⭐ 這句本身就是本課主文法 ne…que 的例句）"
 },
 {
  "id": "L30_végan_e",
  "lesson": 30,
  "fr": "végan(e)",
  "zh": "純素",
  "note": "Une personne qui ne mange pas de produits d'origine animale.（⚠️ 老師逐條確認：奶、蛋、起司全部不吃）"
 },
 {
  "id": "L30_allergique_à",
  "lesson": 30,
  "fr": "allergique (à…)",
  "zh": "對…過敏",
  "note": "Une personne intolérante à certains aliments."
 },
 {
  "id": "L30_gourmet",
  "lesson": 30,
  "fr": "gourmet",
  "zh": "美食家（講究吃）",
  "note": "Une personne qui aime surtout les plats très fins, la grande cuisine.（⚠️⚠️ 跟 gourmand 不一樣——gourmand 是「愛吃、吃很多」，gourmet 是「懂吃、挑精緻」）"
 },
 {
  "id": "L30_bleu",
  "lesson": 30,
  "fr": "bleu",
  "zh": "極生（幾乎不烤）",
  "note": "⭐ 老師補充：台灣餐廳習慣問「三分五分七分熟」，法式只分四級，bleu 比三分還生"
 },
 {
  "id": "L30_saignant_e",
  "lesson": 30,
  "fr": "saignant(e)",
  "zh": "三分熟（帶血）",
  "note": "字根 saigner＝流血"
 },
 {
  "id": "L30_à_point",
  "lesson": 30,
  "fr": "à point",
  "zh": "五分熟",
  "note": "法式牛排最常見的預設熟度"
 },
 {
  "id": "L30_bien_cuit_e",
  "lesson": 30,
  "fr": "bien cuit(e)",
  "zh": "全熟",
  "note": ""
 },
 {
  "id": "L30_le_bœuf_bourguignon",
  "lesson": 30,
  "fr": "le bœuf bourguignon",
  "zh": "紅酒燉牛肉",
  "note": "勃艮第名菜"
 },
 {
  "id": "L30_le_bouillon",
  "lesson": 30,
  "fr": "le bouillon",
  "zh": "高湯",
  "note": ""
 },
 {
  "id": "L30_la_choucroute",
  "lesson": 30,
  "fr": "la choucroute",
  "zh": "酸菜香腸鍋",
  "note": "見下方文化補充（阿爾薩斯）"
 },
 {
  "id": "L30_le_clafoutis",
  "lesson": 30,
  "fr": "le clafoutis",
  "zh": "水果烤蛋糕",
  "note": "第29課已學過完整食譜"
 },
 {
  "id": "L30_le_confit_de_canard",
  "lesson": 30,
  "fr": "le confit (de canard)",
  "zh": "油封（鴨腿）",
  "note": "第29課學過：用油慢煮再泡在油裡保存"
 },
 {
  "id": "L30_le_couscous",
  "lesson": 30,
  "fr": "le couscous",
  "zh": "庫斯庫斯（北非小米飯）",
  "note": "第29課提過：UNESCO 非物質文化遺產，法國人最愛的菜之一"
 },
 {
  "id": "L30_les_crêpes_f",
  "lesson": 30,
  "fr": "les crêpes (f.)",
  "zh": "可麗餅",
  "note": "布列塔尼特產"
 },
 {
  "id": "L30_le_flan",
  "lesson": 30,
  "fr": "le flan",
  "zh": "布丁",
  "note": ""
 },
 {
  "id": "L30_le_fondant_au_chocolat",
  "lesson": 30,
  "fr": "le fondant au chocolat",
  "zh": "熔岩巧克力蛋糕",
  "note": ""
 },
 {
  "id": "L30_le_gratin",
  "lesson": 30,
  "fr": "le gratin",
  "zh": "焗烤",
  "note": "⭐ 老師：只要上面加起司烤過的都算 gratin"
 },
 {
  "id": "L30_le_pâté",
  "lesson": 30,
  "fr": "le pâté",
  "zh": "肉醬、抹醬",
  "note": "bistrot 招牌前菜之一"
 },
 {
  "id": "L30_les_poireaux_vinaigrette",
  "lesson": 30,
  "fr": "les poireaux-vinaigrette",
  "zh": "油醋韭蔥",
  "note": "bistrot 經典冷盤，見文法補充「vinaigre／vinaigrette」"
 },
 {
  "id": "L30_le_pot_au_feu",
  "lesson": 30,
  "fr": "le pot-au-feu",
  "zh": "蔬菜燉牛肉湯",
  "note": "⚠️⚠️ 老師特別澄清：不是台灣的火鍋！湯裡有肉有菜，但吃法是撈出來放到盤子上吃，不是邊煮邊涮"
 },
 {
  "id": "L30_la_purée",
  "lesson": 30,
  "fr": "la purée",
  "zh": "馬鈴薯泥",
  "note": "常配 poulet rôti"
 },
 {
  "id": "L30_la_ratatouille",
  "lesson": 30,
  "fr": "la ratatouille",
  "zh": "普羅旺斯燉菜",
  "note": ""
 },
 {
  "id": "L30_les_saucisses_f",
  "lesson": 30,
  "fr": "les saucisses (f.)",
  "zh": "香腸",
  "note": "阿爾薩斯特產"
 },
 {
  "id": "L30_la_tartiflette",
  "lesson": 30,
  "fr": "la tartiflette",
  "zh": "馬鈴薯培根焗烤",
  "note": "山區菜，第29課例句出現過（tartiflette 裡的 crème fraîche）"
 },
 {
  "id": "L30_engagement",
  "lesson": 30,
  "fr": "engagement",
  "zh": "以為只有「訂婚」的意思",
  "note": "⚠️ un engagement 泛指任何「承諾、答應要做的事」（合約、菜單承諾都算），只有搭配婚姻語境時才特指訂婚／結婚承諾，今天 Locmiam charte 用的是廣義那個"
 },
 {
  "id": "L31_Néo_végétarien_c_est_pas",
  "lesson": 31,
  "fr": "Néo-végétarien c'est pas juste végétarien.",
  "zh": "新素食者不只是單純的素食者。",
  "note": "🎙 老師口語糾正：végétarien＝合法／正式定義的素食者（完全不吃肉），但圖表統計的 néo-végétarien 是更大的傘概念，包含下面這個字"
 },
 {
  "id": "L31_Plus_on_est_jeune_plus_o",
  "lesson": 31,
  "fr": "Plus on est jeune, plus on partage les photos.",
  "zh": "越年輕，越會分享照片。",
  "note": "⭐⭐ plus... plus...＝越…越…句型，老師帶著讀圖表趨勢時說的口語總結，可以直接套用在任何「兩個變數同向變化」的情境"
 },
 {
  "id": "L31_Il_est_conseillé_de_ne_p",
  "lesson": 31,
  "fr": "Il est conseillé de ne pas manger lourd au dîner.",
  "zh": "建議晚餐不要吃得太重。",
  "note": "⭐ 同一個句型再操作一次；léger ≠ lourd＝清淡 ≠ 重（油膩）"
 },
 {
  "id": "L31_Quand_tu_fais_ta_valise",
  "lesson": 31,
  "fr": "Quand tu fais ta valise, tu cales certaines choses fragiles.",
  "zh": "你打包行李箱時，會把一些易碎的東西卡好固定。",
  "note": "🎙 老師用「打包行李箱」解釋 caler：把東西卡緊、固定住讓它不會晃動。課文裡「le cou sera bien calé」＝脖子會被卡得很穩（枕頭把脖子固定住）"
 },
 {
  "id": "L31_Le_cerveau_est_réceptif",
  "lesson": 31,
  "fr": "Le cerveau est réceptif, mais ne comprend plus rien.",
  "zh": "大腦是有反應的，但已經聽不懂內容了。",
  "note": "⭐⭐ 淺睡階段特色：如果這時你跟他說話，他可能會醒，但不理解你在說什麼"
 },
 {
  "id": "L31_Bailler_engourdir",
  "lesson": 31,
  "fr": "Bailler, engourdir.",
  "zh": "打哈欠、發麻。",
  "note": "⭐ engourdi(e)形容詞：例如手臂壓久了沒感覺——「Il est engourdi」（它麻了）"
 },
 {
  "id": "L31_Redescendre_sur_terre",
  "lesson": 31,
  "fr": "Redescendre sur terre.",
  "zh": "回到現實。",
  "note": "⭐⭐ 課本第6題慣用語：字面「重新降落到地面」，指午睡醒來後從恍神狀態回到現實（＝revenir à la réalité）"
 },
 {
  "id": "L31_Faire_le_vide_dans_sa_tê",
  "lesson": 31,
  "fr": "Faire le vide dans sa tête.",
  "zh": "腦袋放空。",
  "note": "⭐⭐ 課本第7題慣用語：字面「在腦袋裡製造空無」＝什麼都不想（＝ne penser à rien）"
 },
 {
  "id": "L31_Tu_as_acheté_l_oreiller",
  "lesson": 31,
  "fr": "Tu as acheté l'oreiller parfait. — Oui, je l'ai acheté.",
  "zh": "你買了完美的枕頭。——對，我買了它。",
  "note": "⭐⭐ COD 範例：l'oreiller parfait 不接 à，直接是動詞 acheter 的受詞 → COD l'"
 },
 {
  "id": "L31_On_ne_la_retrouve_jamais",
  "lesson": 31,
  "fr": "On ne la retrouve jamais. → la montre",
  "zh": "我們永遠找不到（陰性單數的東西）。",
  "note": "老師範例：手錶。⭐ retrouver＝找回本來就有、會弄丟的東西（跟單純的 trouver 不同，retrouver 帶「原本擁有」的語感）"
 },
 {
  "id": "L31_Manquer_de_sommeil",
  "lesson": 31,
  "fr": "Manquer de sommeil.",
  "zh": "睡眠不足。",
  "note": "⭐ manquer de + 名詞＝缺乏某樣東西"
 },
 {
  "id": "L31_J_ai_manqué_le_film",
  "lesson": 31,
  "fr": "J'ai manqué le film.",
  "zh": "我錯過了這部電影。",
  "note": "⭐ manquer + 名詞（無de）＝錯過"
 },
 {
  "id": "L31_C_est_le_romarin_qui_sou",
  "lesson": 31,
  "fr": "C'est le romarin qui soulage le mieux les migraines.",
  "zh": "迷迭香最能緩解偏頭痛。",
  "note": "⭐ 最高級句型（le mieux），文法第103頁還沒正式教，先聽過"
 },
 {
  "id": "L31_Je_suis_un_peu_patraque",
  "lesson": 31,
  "fr": "Je suis un peu patraque en ce moment.",
  "zh": "我最近有點不舒服／沒精神。",
  "note": "⭐⭐ patraque＝（口語）不舒服、狀態不好，但不到生病的程度；老師區分：patraque 是身體感覺差（不是因為累），fatigué 純粹是累"
 },
 {
  "id": "L31_J_ai_le_nez_bouché",
  "lesson": 31,
  "fr": "J'ai le nez bouché.",
  "zh": "我鼻塞。",
  "note": "⭐ bouché(e)＝堵住的，見下方 bouchon 延伸"
 },
 {
  "id": "L31_le_rhume",
  "lesson": 31,
  "fr": "le rhume",
  "zh": "感冒",
  "note": ""
 },
 {
  "id": "L31_la_toux",
  "lesson": 31,
  "fr": "la toux",
  "zh": "咳嗽",
  "note": ""
 },
 {
  "id": "L31_les_maux_de_gorge",
  "lesson": 31,
  "fr": "les maux de gorge",
  "zh": "喉嚨痛",
  "note": ""
 },
 {
  "id": "L31_On_peut_lire_ça_et_après",
  "lesson": 31,
  "fr": "On peut lire ça et après on est bon.",
  "zh": "我們讀一下這個，之後就可以了。",
  "note": "🎙 收尾一個段落、準備往下走的過渡語"
 },
 {
  "id": "L31_Majoritairement_des_plat",
  "lesson": 31,
  "fr": "Majoritairement des plats industriels tout prêts",
  "zh": "12%（18–24歲拉高到 19%）",
  "note": "⭐ tout prêt(e)＝現成、已經做好的；老師：年輕人吃更多現成餐點，因為更快、更便宜"
 },
 {
  "id": "L31_Partagent_des_photos_de",
  "lesson": 31,
  "fr": "Partagent des photos de plats de restaurant sur les réseaux",
  "zh": "45%（2018年37%）",
  "note": "18–24歲拉高到 70%"
 },
 {
  "id": "L31_Partagent_leurs_recettes",
  "lesson": 31,
  "fr": "Partagent leurs recettes sur les réseaux",
  "zh": "22%（2018年18%）",
  "note": "25–34歲41%／18–24歲40%"
 },
 {
  "id": "L31_Support_de_suivi_de_rece",
  "lesson": 31,
  "fr": "Support de suivi de recettes・Smartphone",
  "zh": "29%（2018年21%）",
  "note": "18–24歲拉高到 48%"
 },
 {
  "id": "L31_Support_de_suivi_de_rece_2",
  "lesson": 31,
  "fr": "Support de suivi de recettes・Livre de recette",
  "zh": "23%（2018年25%）",
  "note": ""
 },
 {
  "id": "L31_Support_de_suivi_de_rece_3",
  "lesson": 31,
  "fr": "Support de suivi de recettes・Imprimé sur papier",
  "zh": "20%（2018年24%）",
  "note": "⭐ 老師：這個常常是「阿嬤手寫、你自己印出來」的那種"
 },
 {
  "id": "L31_Il_est_important_d_être",
  "lesson": 31,
  "fr": "Il est important d'être attentif(ve) à…",
  "zh": "要留意…是重要的",
  "note": ""
 },
 {
  "id": "L31_l_épaule_f",
  "lesson": 31,
  "fr": "l'épaule (f.)",
  "zh": "肩膀",
  "note": ""
 },
 {
  "id": "L31_le_cerveau",
  "lesson": 31,
  "fr": "le cerveau",
  "zh": "大腦",
  "note": ""
 },
 {
  "id": "L31_la_cheville",
  "lesson": 31,
  "fr": "la cheville",
  "zh": "腳踝",
  "note": ""
 },
 {
  "id": "L31_la_colonne_vertébrale",
  "lesson": 31,
  "fr": "la colonne vertébrale",
  "zh": "脊椎",
  "note": "回鍋課文A"
 },
 {
  "id": "L31_le_cou",
  "lesson": 31,
  "fr": "le cou",
  "zh": "脖子",
  "note": "⚠️ 跟 le cœur（心）、la cour（庭院）發音相近，容易混——見下方發音警報"
 },
 {
  "id": "L31_la_cuisse",
  "lesson": 31,
  "fr": "la cuisse",
  "zh": "大腿",
  "note": "⚠️ 跟 la jambe（整條腿）不同，cuisse 專指大腿那一段"
 },
 {
  "id": "L31_le_poignet",
  "lesson": 31,
  "fr": "le poignet",
  "zh": "手腕",
  "note": "🎙 課本詞彙表沒列，老師補充；例句「Il a une montre au poignet」（他手腕上戴著一支錶）"
 },
 {
  "id": "L31_le_bâillement",
  "lesson": 31,
  "fr": "le bâillement",
  "zh": "打哈欠（名詞）",
  "note": "動詞 bâiller"
 },
 {
  "id": "L31_manquer_de_sommeil",
  "lesson": 31,
  "fr": "manquer de sommeil",
  "zh": "睡眠不足",
  "note": "見下方「manquer」專屬整理"
 },
 {
  "id": "L31_le_repos",
  "lesson": 31,
  "fr": "le repos",
  "zh": "休息（名詞）",
  "note": "動詞 se reposer"
 },
 {
  "id": "L31_la_respiration",
  "lesson": 31,
  "fr": "la respiration",
  "zh": "呼吸",
  "note": "動詞 respirer"
 },
 {
  "id": "L31_le_rêve",
  "lesson": 31,
  "fr": "le rêve",
  "zh": "夢",
  "note": "動詞 rêver"
 },
 {
  "id": "L31_le_réveil",
  "lesson": 31,
  "fr": "le réveil",
  "zh": "起床時刻／鬧鐘",
  "note": "⭐ 一字兩義：可以指「醒來的那個時間點」，也可以指「鬧鐘」這個物品（老師的例句：Ma fille, c'est mon réveil.＝我女兒就是我的鬧鐘）"
 },
 {
  "id": "L31_le_rythme_cardiaque",
  "lesson": 31,
  "fr": "le rythme cardiaque",
  "zh": "心跳頻率",
  "note": "回鍋課文C"
 },
 {
  "id": "L31_la_sieste",
  "lesson": 31,
  "fr": "la sieste",
  "zh": "午睡",
  "note": "回鍋課文B"
 },
 {
  "id": "L31_avoir_mal_à",
  "lesson": 31,
  "fr": "avoir mal (à…)",
  "zh": "（某處）痛",
  "note": ""
 },
 {
  "id": "L31_la_courbature",
  "lesson": 31,
  "fr": "la courbature",
  "zh": "（運動後）肌肉痠痛",
  "note": "回鍋課文A"
 },
 {
  "id": "L31_souffrir",
  "lesson": 31,
  "fr": "souffrir",
  "zh": "受苦、疼痛",
  "note": "跟英文 suffer 同源，好記"
 },
 {
  "id": "L31_soulager",
  "lesson": 31,
  "fr": "soulager",
  "zh": "緩解（疼痛）",
  "note": "⭐ 回鍋課文D 的字（植物緩解症狀）"
 },
 {
  "id": "L31_la_tension",
  "lesson": 31,
  "fr": "la tension",
  "zh": "緊繃",
  "note": "回鍋課文A"
 },
 {
  "id": "L31_adopter_de_bonnes_habitu",
  "lesson": 31,
  "fr": "adopter de bonnes habitudes",
  "zh": "養成好習慣",
  "note": ""
 },
 {
  "id": "L31_relâcher_ses_muscles",
  "lesson": 31,
  "fr": "relâcher ses muscles",
  "zh": "放鬆肌肉",
  "note": "回鍋課文A"
 },
 {
  "id": "L31_apaisé_e",
  "lesson": 31,
  "fr": "apaisé(e)",
  "zh": "平靜的",
  "note": "⭐ 老師：apaiser 比較偏「安撫大腦、情緒」，soulager 比較偏「緩解肌肉、身體症狀」"
 },
 {
  "id": "L31_relaxé_e",
  "lesson": 31,
  "fr": "relaxé(e)",
  "zh": "放鬆的",
  "note": ""
 },
 {
  "id": "L31_être_en_pleine_forme",
  "lesson": 31,
  "fr": "être en pleine forme",
  "zh": "狀態絕佳",
  "note": "⭐ en forme＝有精神；en pleine forme 的 pleine 加強語氣＝滿滿的精神"
 },
 {
  "id": "L31_reposé_e",
  "lesson": 31,
  "fr": "reposé(e)",
  "zh": "休息夠的",
  "note": ""
 },
 {
  "id": "L31_masser",
  "lesson": 31,
  "fr": "masser",
  "zh": "按摩",
  "note": ""
 },
 {
  "id": "L31_se_sentir_léger_légère",
  "lesson": 31,
  "fr": "se sentir léger, légère",
  "zh": "感覺輕盈",
  "note": "反義 se sentir lourd(e)"
 },
 {
  "id": "L31_récupérer_se_remettre",
  "lesson": 31,
  "fr": "récupérer（= se remettre）",
  "zh": "恢復",
  "note": "回鍋課文C「étape de récupération」"
 },
 {
  "id": "L31_la_sérénité_être_serein",
  "lesson": 31,
  "fr": "la sérénité（être serein(e)）",
  "zh": "平靜、安詳",
  "note": "⭐ 跟 apaiser 意思相近"
 },
 {
  "id": "L31_s_étirer",
  "lesson": 31,
  "fr": "s'étirer",
  "zh": "伸展",
  "note": "回鍋課文A"
 },
 {
  "id": "L31_manquer",
  "lesson": 31,
  "fr": "manquer",
  "zh": "「想念」句型主詞受詞方向想反了",
  "note": "⚠️⚠️⚠️ 見上方 manquer 專屬整理——Tu me manques＝我想你（不是你想我），法文邏輯是「你讓我感覺缺少」，跟英文 I miss you 主受詞方向相反"
 },
 {
  "id": "L32_Bien_c_est_un_adverbe_et",
  "lesson": 32,
  "fr": "Bien, c'est un adverbe et bon, c'est un adjectif.",
  "zh": "bien 是副詞，bon 是形容詞。",
  "note": "🎙 老師開場就講這句。le meilleur 取代 bon，le mieux 取代 bien"
 },
 {
  "id": "L32_Ça_fonctionne_bien_ça_fo",
  "lesson": 32,
  "fr": "Ça fonctionne bien, ça fonctionne le mieux.",
  "zh": "它效果很好，它效果最好。",
  "note": "🎙 老師示範：先把原句的 bien 找出來，最高級就是把 bien 換成 le mieux"
 },
 {
  "id": "L32_C_est_le_plus_sympathiqu",
  "lesson": 32,
  "fr": "C'est le plus sympathique de la classe.",
  "zh": "他是班上最親切的。",
  "note": "⭐ 老師：可以只說 Lui, c'est le plus sympathique（在所有人裡面），也可以用 de 把範圍講出來：de la classe、du bureau"
 },
 {
  "id": "L32_C_est_le_sirop_pour_la_t",
  "lesson": 32,
  "fr": "C'est le sirop pour la toux le moins bon.",
  "zh": "這是最不好的咳嗽糖漿。",
  "note": "🎙 老師：bon 比較是講味道，bien 比較是講效果。所以一款糖漿可以「最難喝（le moins bon），但效果很好（il fonctionne très bien）」＝難喝但有用的好藥；le moins bien 才是效果不好"
 },
 {
  "id": "L32_C_est_le_moins_mauvais_d",
  "lesson": 32,
  "fr": "C'est le moins mauvais des desserts.",
  "zh": "這是這些甜點裡最不難吃的。",
  "note": "🎙 老師：五道甜點你都不喜歡，但覺得有一道還可以——不能說 le meilleur（那表示真的很好吃），要說 le moins mauvais（最不壞的）。L'essentiel 的範例 la position de sommeil la moins mauvaise 是同一個邏輯"
 },
 {
  "id": "L32_Un_bon_lit_ce_n_est_pas",
  "lesson": 32,
  "fr": "Un bon lit, ce n'est pas le plus important pour bien dormir.",
  "zh": "好床不是睡好覺最重要的事。",
  "note": "important 是一般形容詞 → plus。🎙 老師接著問：Le plus important, c'est quoi ? 答案是第31課學的睡姿（la position）"
 },
 {
  "id": "L32_C_est_dans_mon_canapé_qu",
  "lesson": 32,
  "fr": "C'est dans mon canapé que je dors le mieux.",
  "zh": "我在沙發上睡得最好。",
  "note": "je dors bien → je dors le mieux（修飾動詞 dormir）。🎙 老師順勢問：Tu dors mieux dans ton canapé ou dans ton lit ?"
 },
 {
  "id": "L32_Le_yoga_c_est_le_meilleu",
  "lesson": 32,
  "fr": "Le yoga, c'est le meilleur pour les abdos.",
  "zh": "瑜伽對腹肌最好。",
  "note": "🎙 課堂對話。⭐ les abdos（m.）＝腹肌，abdominaux 的口語縮寫（Owen 截圖手寫）；老師也提到 le ventre（肚子，第31課）"
 },
 {
  "id": "L32_Les_boxeurs_ils_ont_un_t",
  "lesson": 32,
  "fr": "Les boxeurs, ils ont un très gros cou.",
  "zh": "拳擊手的脖子都很粗。",
  "note": "🎙 老師解釋為什麼拳擊對脖子最好"
 },
 {
  "id": "L32_Les_tennismen_ont_de_trè",
  "lesson": 32,
  "fr": "Les tennismen ont de très gros bras en général.",
  "zh": "網球選手的手臂通常都很粗。",
  "note": "🎙 老師口語說的是 Les tennismans ont des très gros bras。依標準法文：tennisman 的複數是英文式的 tennismen；複數形容詞放在名詞前時，寫作用 de 不用 des（de très gros bras），口語兩個都聽得到"
 },
 {
  "id": "L32_le_tonus",
  "lesson": 32,
  "fr": "le tonus",
  "zh": "活力；（肌肉）結實有力",
  "note": "🎙 老師：tonus 本來是「活力、能量」（詞彙頁 donner du tonus），講肌肉時是指很有力但不是很大塊的肌肉。回鍋第26課的 sec（精瘦結實）"
 },
 {
  "id": "L32_Au_secours",
  "lesson": 32,
  "fr": "Au secours !",
  "zh": "救命！",
  "note": "⭐ 求救時大喊的固定說法。les secours（複數）＝緊急救援的人員與單位（Owen 截圖手寫）"
 },
 {
  "id": "L32_les_sapeurs_pompiers",
  "lesson": 32,
  "fr": "les sapeurs-pompiers",
  "zh": "消防員（正式全稱）",
  "note": "⭐ pompier＝消防員（pompe 是抽水幫浦）；sapeur 來自 saper（挖牆腳、破壞地基），原本是軍隊裡的工兵——所以是軍事傳統的名稱"
 },
 {
  "id": "L32_Ils_se_trouvent_au_trois",
  "lesson": 32,
  "fr": "Ils se trouvent au troisième rang européen.",
  "zh": "他們在歐洲排第三名。",
  "note": "⭐ le rang＝名次、排名（rank）；au premier rang＝排第一"
 },
 {
  "id": "L32_Trois_morts_vingt_blessé",
  "lesson": 32,
  "fr": "Trois morts, vingt blessés.",
  "zh": "三死二十傷。",
  "note": "🎙 老師：新聞標題最常這樣寫"
 },
 {
  "id": "L32_Je_me_suis_blessé_au_bra",
  "lesson": 32,
  "fr": "Je me suis blessé au bras.",
  "zh": "我手臂受傷了。",
  "note": "⭐ se blesser à ＋ 身體部位。女生寫 blessée"
 },
 {
  "id": "L32_Je_dois_me_calmer",
  "lesson": 32,
  "fr": "Je dois me calmer.",
  "zh": "我得冷靜下來。",
  "note": "🎙 老師：se calmer（反身）＝人生氣或激動時讓自己冷靜。Owen 一開始以為 calmer 是「chill」，老師分開講"
 },
 {
  "id": "L32_Pour_me_soigner_je_n_uti",
  "lesson": 32,
  "fr": "Pour me soigner, je n'utilise que des remèdes naturels.",
  "zh": "我生病只用天然療法。",
  "note": "練習2b。⭐ 回鍋第30課 ne...que（只）"
 },
 {
  "id": "L32_Faites_la_sieste_cela_va",
  "lesson": 32,
  "fr": "Faites la sieste, cela va vous faire le plus grand bien.",
  "zh": "睡個午覺吧，對您大有好處。",
  "note": "練習3b。⭐ cela＝ça 的書面寫法"
 },
 {
  "id": "L32_Prenez_ces_vitamines_ell",
  "lesson": 32,
  "fr": "Prenez ces vitamines, elles vont vous donner du tonus.",
  "zh": "吃這些維他命，會讓您有活力。",
  "note": "練習3c。🎙 老師問 Est-ce que tu prends des vitamines ? 見下方老師的課堂法語"
 },
 {
  "id": "L32_Des_policiers_sont_venus",
  "lesson": 32,
  "fr": "Des policiers sont venus pour faciliter la circulation.",
  "zh": "幾位警察來疏導交通。",
  "note": "🎙 Owen 問台灣的義交算不算警察 → 見下方 bénévole vs volontaire"
 },
 {
  "id": "L32_Elle_tousse_elle_a_de_la",
  "lesson": 32,
  "fr": "Elle tousse, elle a de la fièvre : c'est un gros rhume.",
  "zh": "她咳嗽、發燒：是重感冒。",
  "note": "🎙 老師看圖說的（Owen 補了 une grippe 也可以）"
 },
 {
  "id": "L32_Prendre_le_traitement_ré",
  "lesson": 32,
  "fr": "Prendre le traitement régulièrement.",
  "zh": "按時吃藥。",
  "note": "🎙 Owen 問「按時吃藥」怎麼說，老師給的。régulièrement＝規律地"
 },
 {
  "id": "L32_Toutes_les_quatre_heures",
  "lesson": 32,
  "fr": "Toutes les quatre heures environ.",
  "zh": "大約每四小時一次。",
  "note": "⭐ toutes les ＋ 時間＝每隔多久（toutes 配合陰性複數 heures）"
 },
 {
  "id": "L32_C_est_ce_gamin_qui_va_me",
  "lesson": 32,
  "fr": "C'est ce gamin qui va me soigner ?",
  "zh": "是這個小鬼要幫我看病？",
  "note": "⭐ c'est ... qui 強調句（codex 7-4）"
 },
 {
  "id": "L32_Que_puis_je_pour_vous",
  "lesson": 32,
  "fr": "Que puis-je pour vous ?",
  "zh": "我能為您做什麼？",
  "note": "⭐ 正式的倒裝問句；pouvoir 的 je 倒裝固定寫 puis-je"
 },
 {
  "id": "L32_Je_me_sens_déjà_mieux_do",
  "lesson": 32,
  "fr": "Je me sens déjà mieux, docteur.",
  "zh": "我已經覺得好多了，醫生。",
  "note": "⭐ mieux（bien 的比較級，修飾 se sentir）——病人什麼治療都還沒做就「好多了」，這就是安慰劑效應的笑點"
 },
 {
  "id": "L32_Tu_préfères_quel_café",
  "lesson": 32,
  "fr": "Tu préfères quel café ?",
  "zh": "你比較喜歡哪一種咖啡？",
  "note": "🎙 老師：quel 後面一定要接名詞（這裡要說出 café）。quel 是形容詞，自己站不住（codex 7-1-3）"
 },
 {
  "id": "L32_Lequel_tu_préfères",
  "lesson": 32,
  "fr": "Lequel tu préfères ?",
  "zh": "你比較喜歡哪一個？",
  "note": "🎙 老師：我已經跟你說過是什麼東西（咖啡），就不用再說 café，直接用 lequel。⚠️ 老師這句是口語語序；寫作用倒裝 Lequel préfères-tu ?"
 },
 {
  "id": "L32_Voici_trois_numéros_d_ur",
  "lesson": 32,
  "fr": "Voici trois numéros d'urgence, lequel composez-vous ?",
  "zh": "這裡有三個緊急電話，您撥哪一個？",
  "note": "課本暖身b。composer un numéro＝撥號。🎙 老師的例子：15、17、18，要叫警察，tu appelles lequel ? → le 17（Owen 截圖手寫 15 17 18）"
 },
 {
  "id": "L32_Quels_conseils_peux_tu_m",
  "lesson": 32,
  "fr": "Quels conseils peux-tu me donner pour ne pas tomber malade ?",
  "zh": "你可以給我什麼建議，讓我不要生病？",
  "note": "後面有名詞 → 形容詞 quel；🎙 老師提醒 un conseil 是陽性 → quels。tomber malade＝生病"
 },
 {
  "id": "L32_Tu_as_vu_ces_tisanes_Laq",
  "lesson": 32,
  "fr": "Tu as vu ces tisanes ? Laquelle choisis-tu ?",
  "zh": "你看到這些花草茶了嗎？你選哪一種？",
  "note": "🎙 老師：laquelle（選一種）和 lesquelles（選好幾種）都可以"
 },
 {
  "id": "L32_Un_de_tes_enfants_est_ma",
  "lesson": 32,
  "fr": "Un de tes enfants est malade ? Lequel ?",
  "zh": "你有一個孩子生病了？哪一個？",
  "note": "⭐ un de ＋ 複數名詞＝其中一個"
 },
 {
  "id": "L32_D_après_toi_quelles_étud",
  "lesson": 32,
  "fr": "D'après toi, quelles études médicales sont intéressantes ?",
  "zh": "依你看，哪些醫學科系比較有意思？",
  "note": "études 陰性複數 → quelles，médicales 也要配合（Owen 截圖手寫 médical(e)(s)）。⭐ d'après toi＝依你看（＝à ton avis），⚠️ ≠ après toi（在你之後）"
 },
 {
  "id": "L32_Tu_emportes_ton_réveil_O",
  "lesson": 32,
  "fr": "Tu emportes ton réveil ? — Oui, je l'emporte.",
  "zh": "你帶你的鬧鐘嗎？——對，我帶走。",
  "note": "⭐ 這裡的 réveil＝鬧鐘（第31課：一字兩義）。emporter＝帶走"
 },
 {
  "id": "L32_Non_je_ne_leur_en_donne",
  "lesson": 32,
  "fr": "Non, je ne leur en donne pas.",
  "zh": "不，我不給他們。",
  "note": "🎙 老師：只用 leur 已經很好，但加上 en 會更好——考試時能用 en 取代一長串，評分者會欣賞。法國人喜歡短句：寫很多短句比寫一個長句好，更清楚（老師說自己以前也愛寫長句，現在改寫短句）"
 },
 {
  "id": "L32_C_est_la_position_de_som",
  "lesson": 32,
  "fr": "C'est la position de sommeil la moins mauvaise.",
  "zh": "這是最不糟的睡姿。",
  "note": "課本範例。🎙 老師：不是最好，只是「最不壞」——見上方 le moins mauvais des desserts"
 },
 {
  "id": "L32_C_est_le_sirop_le_moins",
  "lesson": 32,
  "fr": "C'est le sirop le moins cher.",
  "zh": "這是最便宜的糖漿。",
  "note": "🎙 老師：le moins cher ＝ the cheapest"
 },
 {
  "id": "L32_Ils_sont_les_meilleurs_d",
  "lesson": 32,
  "fr": "Ils sont les meilleurs du marché.",
  "zh": "它們是市面上最好的。",
  "note": "🎙 老師補充：le marché 在這裡不是菜市場，是「市面上所有買得到的」——du marché＝在所有現有產品裡"
 },
 {
  "id": "L32_De_plus_en_plus_d_enfant",
  "lesson": 32,
  "fr": "De plus en plus d'enfants souffrent d'asthme.",
  "zh": "越來越多小孩有氣喘。",
  "note": "⭐ de plus en plus de ＋ 名詞＝越來越多的…；souffrir de＝患有、受…之苦"
 },
 {
  "id": "L32_Tu_as_pris_ta_températur",
  "lesson": 32,
  "fr": "Tu as pris ta température ? Tu as de la fièvre ?",
  "zh": "你量體溫了嗎？你有發燒嗎？",
  "note": "⭐ prendre la température 兩個意思：① 量體溫 ② 🎙 老師：探探現場氣氛——例如上台簡報先開個玩笑，沒人笑就知道不要再開玩笑了（prendre la température de la salle）"
 },
 {
  "id": "L32_Les_pompiers_sont_arrivé",
  "lesson": 32,
  "fr": "Les pompiers sont arrivés vite sur le lieu de l'accident.",
  "zh": "消防員很快就抵達事故現場。",
  "note": "⭐ le lieu de l'accident＝事故現場"
 },
 {
  "id": "L32_Je_lui_ai_demandé_Laquel",
  "lesson": 32,
  "fr": "Je lui ai demandé : « Laquelle est la plus efficace ? »",
  "zh": "我問他：「哪一種最有效？」",
  "note": "⭐⭐ laquelle＝une des deux tisanes（陰性單數）＋ la plus efficace"
 },
 {
  "id": "L32_On_va_voir_ici",
  "lesson": 32,
  "fr": "On va voir ici.",
  "zh": "我們來看這裡。",
  "note": "🎙 帶進下一段的固定開場（第31課也有 On va voir.）"
 },
 {
  "id": "L32_Voyons_ça",
  "lesson": 32,
  "fr": "Voyons ça.",
  "zh": "我們來看看。",
  "note": "🎙 voir 的命令式 nous 形（我們來…），跟 On va voir 同義"
 },
 {
  "id": "L32_On_peut_passer_pour_main",
  "lesson": 32,
  "fr": "On peut passer pour maintenant.",
  "zh": "我們先跳過這個。",
  "note": "🎙 暫時略過某段內容"
 },
 {
  "id": "L32_On_a_vu_la_dernière_fois",
  "lesson": 32,
  "fr": "On a vu la dernière fois.",
  "zh": "我們上次看過了。",
  "note": "🎙 提醒這是回鍋內容（這次是睡姿 la position）"
 },
 {
  "id": "L32_Pas_mal_pas_mal",
  "lesson": 32,
  "fr": "Pas mal, pas mal.",
  "zh": "不錯，不錯。",
  "note": "🎙 答對時的稱讚"
 },
 {
  "id": "L32_Je_ne_sais_pas_si_c_est",
  "lesson": 32,
  "fr": "Je ne sais pas si c'est le meilleur ou le pire.",
  "zh": "我不知道這是最好還是最糟的。",
  "note": "🎙 老師討論跑步對膝蓋好不好時說的——本課最高級的兩頭一次到齊"
 },
 {
  "id": "L32_Est_ce_que_tu_prends_des",
  "lesson": 32,
  "fr": "Est-ce que tu prends des vitamines ?",
  "zh": "你有在吃維他命嗎？",
  "note": "🎙 Owen：Oui, des vitamines C."
 },
 {
  "id": "L32_C_est_tout",
  "lesson": 32,
  "fr": "C'est tout.",
  "zh": "就這樣。",
  "note": "🎙 一段講完的收尾"
 },
 {
  "id": "L32_C_est_le_meilleur_remède",
  "lesson": 32,
  "fr": "C'est le meilleur remède.",
  "zh": "這是最好的藥方。",
  "note": "❓ 當堂問「le plus meilleur 可以嗎？」⭐ 當堂就問清楚了：meilleur 本身＝plus bon，不能再加 plus。概念缺口，已補上"
 },
 {
  "id": "L32_un_nombre",
  "lesson": 32,
  "fr": "un nombre",
  "zh": "一個數量值",
  "note": "⚠️ 標準法文：345 當作「數量」時是 un nombre（由三個 chiffres 組成）"
 },
 {
  "id": "L32_un_numéro",
  "lesson": 32,
  "fr": "un numéro",
  "zh": "編號（電話、房號、門牌）",
  "note": "🎙 老師說「很多 chiffres 組起來就是 un numéro，例如 345」——這是在講當編號用的情況（電話號碼、房號）。考試要分清楚：講數量用 nombre，講編號用 numéro"
 },
 {
  "id": "L32_l_allergie_f",
  "lesson": 32,
  "fr": "l'allergie (f.)",
  "zh": "過敏",
  "note": ""
 },
 {
  "id": "L32_l_anxiété_f",
  "lesson": 32,
  "fr": "l'anxiété (f.)",
  "zh": "焦慮",
  "note": "回鍋第31課 millepertuis"
 },
 {
  "id": "L32_l_asthme_m",
  "lesson": 32,
  "fr": "l'asthme (m.)",
  "zh": "氣喘",
  "note": "⚠️ th 不發音"
 },
 {
  "id": "L32_l_indigestion_f",
  "lesson": 32,
  "fr": "l'indigestion (f.)",
  "zh": "消化不良",
  "note": "🎙 老師：digérer 有困難的時候"
 },
 {
  "id": "L32_l_infection_f",
  "lesson": 32,
  "fr": "l'infection (f.)",
  "zh": "感染",
  "note": ""
 },
 {
  "id": "L32_l_insomnie_f",
  "lesson": 32,
  "fr": "l'insomnie (f.)",
  "zh": "失眠",
  "note": ""
 },
 {
  "id": "L32_le_mal_de_gorge",
  "lesson": 32,
  "fr": "le mal de gorge",
  "zh": "喉嚨痛",
  "note": "複數 les maux de gorge（第31課）"
 },
 {
  "id": "L32_la_migraine",
  "lesson": 32,
  "fr": "la migraine",
  "zh": "偏頭痛",
  "note": ""
 },
 {
  "id": "L32_le_nez_bouché",
  "lesson": 32,
  "fr": "le nez bouché",
  "zh": "鼻塞",
  "note": "回鍋第31課"
 },
 {
  "id": "L32_le_stress",
  "lesson": 32,
  "fr": "le stress",
  "zh": "壓力",
  "note": ""
 },
 {
  "id": "L32_l_antibiotique_m",
  "lesson": 32,
  "fr": "l'antibiotique (m.)",
  "zh": "抗生素",
  "note": ""
 },
 {
  "id": "L32_l_antiseptique_m",
  "lesson": 32,
  "fr": "l'antiseptique (m.)",
  "zh": "消毒劑",
  "note": "回鍋第31課 lavande"
 },
 {
  "id": "L32_calmer_une_douleur",
  "lesson": 32,
  "fr": "calmer (une douleur)",
  "zh": "緩解（疼痛）",
  "note": "⚠️ 見下方 calmer vs se calmer"
 },
 {
  "id": "L32_les_gouttes_f",
  "lesson": 32,
  "fr": "les gouttes (f.)",
  "zh": "滴劑（眼藥水、滴鼻劑…）",
  "note": "🎙 des gouttes pour les yeux／pour le nez／pour les oreilles；une goutte d'eau＝一滴水"
 },
 {
  "id": "L32_le_remède",
  "lesson": 32,
  "fr": "le remède",
  "zh": "藥方、偏方",
  "note": "回鍋第31課：un remède de grand-mère"
 },
 {
  "id": "L32_le_traitement",
  "lesson": 32,
  "fr": "le traitement",
  "zh": "療程、治療",
  "note": "🎙 老師：醫生開三個月的療程給你，每天都要吃 → prendre son traitement"
 },
 {
  "id": "L32_donner_du_tonus",
  "lesson": 32,
  "fr": "donner du tonus",
  "zh": "給人活力",
  "note": "回鍋第31課：le romarin donne du tonus"
 },
 {
  "id": "L32_être_patraque",
  "lesson": 32,
  "fr": "être patraque",
  "zh": "（口語）身體不太舒服、沒精神",
  "note": "回鍋第31課。🎙 老師：沒有生病，但覺得虛虛的；英文 under the weather。＝ ne pas se sentir très bien"
 },
 {
  "id": "L32_faire_le_plus_grand_bien",
  "lesson": 32,
  "fr": "faire le plus grand bien",
  "zh": "對人大有好處",
  "note": "⭐ 裡面就藏著本課的最高級 le plus grand"
 },
 {
  "id": "L32_l_accident_m",
  "lesson": 32,
  "fr": "l'accident (m.)",
  "zh": "事故",
  "note": "🎙 un accident de voiture／un accident de travail"
 },
 {
  "id": "L32_l_ambulance_f",
  "lesson": 32,
  "fr": "l'ambulance (f.)",
  "zh": "救護車",
  "note": ""
 },
 {
  "id": "L32_l_ambulancier_l_ambulanc",
  "lesson": 32,
  "fr": "l'ambulancier, l'ambulancière",
  "zh": "救護車人員",
  "note": "🎙 老師：救護車上的那個人"
 },
 {
  "id": "L32_l_appel_m",
  "lesson": 32,
  "fr": "l'appel (m.)",
  "zh": "電話、呼叫",
  "note": "⭐ un appel d'urgence＝緊急電話（Owen 截圖手寫）"
 },
 {
  "id": "L32_le_numéro_d_urgence",
  "lesson": 32,
  "fr": "le numéro d'urgence",
  "zh": "緊急電話號碼",
  "note": ""
 },
 {
  "id": "L32_le_policier_la_policière",
  "lesson": 32,
  "fr": "le policier, la policière",
  "zh": "警察",
  "note": ""
 },
 {
  "id": "L32_le_pompier_la_pompière",
  "lesson": 32,
  "fr": "le pompier, la pompière",
  "zh": "消防員",
  "note": "⭐ -ier → -ière，跟 boulanger → boulangère 同一種變法"
 },
 {
  "id": "L32_le_SAMU",
  "lesson": 32,
  "fr": "le SAMU",
  "zh": "緊急醫療救護",
  "note": "🎙 老師：有點像急診"
 },
 {
  "id": "L32_la_victime",
  "lesson": 32,
  "fr": "la victime",
  "zh": "受害者",
  "note": "🎙 老師：手機被偷，你就是 la victime。⚠️ 不管男女永遠是陰性（la victime）。可以同時是 blessé 又是 victime"
 },
 {
  "id": "L32_la_circulation",
  "lesson": 32,
  "fr": "la circulation",
  "zh": "交通",
  "note": "🎙 老師：un accident de la circulation 包含所有道路上的事故（汽車、卡車、機車）"
 },
 {
  "id": "L32_bénévole",
  "lesson": 32,
  "fr": "bénévole",
  "zh": "義工（完全無給）",
  "note": "🎙 老師：bénévole 沒有錢"
 },
 {
  "id": "L32_volontaire",
  "lesson": 32,
  "fr": "volontaire",
  "zh": "志願的（可能有少量津貼）",
  "note": "🎙 老師：法國的消防員大多是 pompiers volontaires——有自己的本業，另外兼差當消防員，有一點點錢。也有全職的"
 },
 {
  "id": "L32_à_temps_plein",
  "lesson": 32,
  "fr": "à temps plein",
  "zh": "全職",
  "note": "Owen 截圖手寫"
 },
 {
  "id": "L32_à_temps_partiel",
  "lesson": 32,
  "fr": "à temps partiel",
  "zh": "兼職",
  "note": "⚠️ 逐字稿把老師的話記成「full time 叫 temps partiel」——標準法文 temps partiel 是兼職，全職是 temps plein"
 },
 {
  "id": "L32_à_mi_temps",
  "lesson": 32,
  "fr": "à mi-temps",
  "zh": "半職（一半工時）",
  "note": "Owen 截圖手寫"
 },
 {
  "id": "L32_la_guérison",
  "lesson": 32,
  "fr": "la guérison",
  "zh": "痊癒",
  "note": "🎙 老師：healing。動詞 guérir"
 },
 {
  "id": "L32_un_gamin_une_gamine",
  "lesson": 32,
  "fr": "un gamin, une gamine",
  "zh": "（口語）小鬼、小孩",
  "note": "🎙 老師：病人覺得醫生看起來太年輕才這樣叫他"
 },
 {
  "id": "L32_des_lunettes_à_monture_n",
  "lesson": 32,
  "fr": "des lunettes à monture noire",
  "zh": "黑框眼鏡",
  "note": "la monture＝鏡框"
 },
 {
  "id": "L32_une_barbe_naissante",
  "lesson": 32,
  "fr": "une barbe naissante",
  "zh": "剛冒出來的鬍子",
  "note": "🎙 老師：naissant 來自 naître（出生）＝鬍子剛「出生」，一點點就好，太長反而難看"
 },
 {
  "id": "L32_une_voix_Uncle_Ben_s",
  "lesson": 32,
  "fr": "une voix « Uncle Ben's »",
  "zh": "低沉渾厚的聲音",
  "note": "🎙 老師：Uncle Ben's 是米的品牌，包裝上的老先生給人聲音很沉穩的印象——不要小孩的聲音，要成熟的聲音。la voix＝聲音"
 },
 {
  "id": "L32_une_chemise_de_grand_pèr",
  "lesson": 32,
  "fr": "une chemise de grand-père",
  "zh": "阿公襯衫",
  "note": ""
 },
 {
  "id": "L32_le_stétho_scope",
  "lesson": 32,
  "fr": "le stétho(scope)",
  "zh": "聽診器",
  "note": "même parfois le stétho dans la poche＝有時連聽診器都插在口袋"
 },
 {
  "id": "L32_être_un_peu_renard",
  "lesson": 32,
  "fr": "être un peu renard",
  "zh": "有點狡猾、機靈",
  "note": "課本註2：être malin。🎙 老師：renard（狐狸）給人聰明狡猾的形象"
 },
 {
  "id": "L32_douter_de",
  "lesson": 32,
  "fr": "douter de",
  "zh": "懷疑",
  "note": "doutant encore de ma technique＝對自己的技術還沒信心"
 },
 {
  "id": "L32_placéboliser",
  "lesson": 32,
  "fr": "placéboliser",
  "zh": "「安慰劑化」（作者自創的字）",
  "note": "作者在字上加了引號，就是在玩文字遊戲：用 placebo 自己造了一個動詞"
 },
 {
  "id": "L32_l_allure_f",
  "lesson": 32,
  "fr": "l'allure (f.)",
  "zh": "外表、樣子",
  "note": "課本題7答案：a. Apparence"
 },
 {
  "id": "L32_un_e_interne",
  "lesson": 32,
  "fr": "un(e) interne",
  "zh": "實習醫生",
  "note": "課本註3：醫學系最後階段的學生"
 },
 {
  "id": "L32_le_coude",
  "lesson": 32,
  "fr": "le coude",
  "zh": "手肘",
  "note": ""
 },
 {
  "id": "L32_l_avant_bras_m",
  "lesson": 32,
  "fr": "l'avant-bras (m.)",
  "zh": "前臂",
  "note": "avant（前）＋ bras（手臂）"
 },
 {
  "id": "L32_la_hanche",
  "lesson": 32,
  "fr": "la hanche",
  "zh": "臀部兩側、髖部",
  "note": "hips"
 },
 {
  "id": "L32_l_orteil_m",
  "lesson": 32,
  "fr": "l'orteil (m.)",
  "zh": "腳趾",
  "note": "Owen 截圖手寫 orteils"
 },
 {
  "id": "L32_la_langue",
  "lesson": 32,
  "fr": "la langue",
  "zh": "舌頭",
  "note": "🎙 老師：跟「語言」同一個字"
 },
 {
  "id": "L32_le_foie",
  "lesson": 32,
  "fr": "le foie",
  "zh": "肝",
  "note": "（身體內部）"
 },
 {
  "id": "L32_l_estomac_m",
  "lesson": 32,
  "fr": "l'estomac (m.)",
  "zh": "胃",
  "note": "（身體內部）⚠️ 結尾 c 不發音"
 },
 {
  "id": "L33_C_est_passionnant",
  "lesson": 33,
  "fr": "C'est passionnant !",
  "zh": "太精彩了！",
  "note": "Unité 8 目標句。🎙 老師：la passion＝熱情、最喜歡做的事；passionnant＝非常有意思（比 intéressant 更強）"
 },
 {
  "id": "L33_Tous_les_trois_mois_en_l",
  "lesson": 33,
  "fr": "Tous les trois mois, en librairie ou sur abonnement.",
  "zh": "每三個月出一本，可以在書店買或訂閱。",
  "note": "課本網頁上的圖示文字。🎙 老師：訂閱就是每三個月寄到家、錢自動扣，不用每次付"
 },
 {
  "id": "L33_Elle_propose_une_informa",
  "lesson": 33,
  "fr": "Elle propose une information critique et engagée.",
  "zh": "它提供有批判性、有立場的資訊。",
  "note": "課本原句。⚠️⚠️ 課本題6 的答案是 a. exprimer son opinion, prendre parti（表達意見、選邊站）。🎙 老師課堂上解釋成「會真的去把資訊挖出來」——那比較接近 mener des enquêtes。標準法文 engagé＝對議題有立場、投入其中，照課本答案記"
 },
 {
  "id": "L33_Toi_tu_utilises_quoi_pou",
  "lesson": 33,
  "fr": "Toi, tu utilises quoi pour t'informer ?",
  "zh": "你用什麼看新聞？",
  "note": "🎙 老師問。s'informer＝獲取資訊（反身）。Owen：smartphone"
 },
 {
  "id": "L33_Tu_ne_regardes_jamais_l",
  "lesson": 33,
  "fr": "Tu ne regardes jamais l'actualité à la télé ?",
  "zh": "你從來不看電視新聞嗎？",
  "note": "🎙 Owen：只看運動 → 老師：那就不算看時事"
 },
 {
  "id": "L33_Ah_oui_je_suis_déjà_au_c",
  "lesson": 33,
  "fr": "Ah oui, je suis déjà au courant, je lui ai téléphoné hier.",
  "zh": "對啊，我已經知道了，我昨天打給她了。",
  "note": "🎙 老師的情境：我告訴你「我朋友剛生小孩」，你回「我已經知道了」。回鍋第31課 COI lui"
 },
 {
  "id": "L33_J_aime_mieux_lire_la_pre",
  "lesson": 33,
  "fr": "J'aime mieux lire la presse en ligne.",
  "zh": "我比較喜歡看網路新聞。",
  "note": "🎙 老師：j'aime bien、j'aime beaucoup 學過了，j'aime mieux ＝ je préfère。⭐ 回鍋第25、32課：aimer 是動詞 → 配 mieux，不配 meilleur"
 },
 {
  "id": "L33_Je_préfère_les_réseaux_s",
  "lesson": 33,
  "fr": "Je préfère les réseaux sociaux aux médias traditionnels.",
  "zh": "比起傳統媒體，我比較喜歡社群網路。",
  "note": "⭐⭐ préférer A à B：à ＋ les → aux。🎙 老師：médias traditionnels＝電視、報紙、廣播"
 },
 {
  "id": "L33_C_est_mieux_que_les_médi",
  "lesson": 33,
  "fr": "C'est mieux que les médias traditionnels.",
  "zh": "比傳統媒體好。",
  "note": "課本框框 C'est mieux (que…)，🎙 老師示範接上的完整句"
 },
 {
  "id": "L33_Tu_préfères_lire_en_lign",
  "lesson": 33,
  "fr": "Tu préfères lire en ligne plutôt que d'acheter le journal.",
  "zh": "你比較喜歡在網路上看，而不是買報紙。",
  "note": "🎙 老師口語說 tu préfères regarder en ligne que acheter le journal。⚠️ 標準法文比較兩個動作要用 plutôt que de ＋ 原形"
 },
 {
  "id": "L33_Très_peu_de_monde_achète",
  "lesson": 33,
  "fr": "Très peu de monde achète les journaux.",
  "zh": "很少人買報紙。",
  "note": "🎙 老師（Owen 截圖手寫）。⭐ le monde 在這裡＝人（跟 tout le monde 一樣），所以動詞用單數 achète"
 },
 {
  "id": "L33_Le_succès_de_Twitch_n_a",
  "lesson": 33,
  "fr": "Le succès de Twitch n'a donc rien d'étonnant.",
  "zh": "所以 Twitch 會成功一點也不奇怪。",
  "note": "⭐⭐ n'avoir rien de ＋ 形容詞＝一點也不…；donc 放在句子中間（見主文法）"
 },
 {
  "id": "L33_Tout_le_monde_peut_créer",
  "lesson": 33,
  "fr": "Tout le monde peut créer sa chaîne.",
  "zh": "每個人都可以開自己的頻道。",
  "note": "課本原句。🎙 老師：chaîne 是「看節目」的地方——une chaîne télé（Chaîne 1、Chaîne 2）、une chaîne Twitch、une chaîne YouTube"
 },
 {
  "id": "L33_un_compte_Instagram",
  "lesson": 33,
  "fr": "un compte Instagram",
  "zh": "一個 Instagram 帳號",
  "note": "🎙 老師：⛔ 不說 chaîne Instagram，要說 un compte（帳號）。英文一樣分 channel／account"
 },
 {
  "id": "L33_Comment_est_le_gâteau_Il",
  "lesson": 33,
  "fr": "Comment est le gâteau ? — Il n'a rien de spécial.",
  "zh": "蛋糕怎麼樣？——沒什麼特別的。",
  "note": "🎙 老師的例子：還不錯，但沒什麼特別。⚠️ 老師口語說 Oh, n'a rien de spécial（省掉主詞），寫的時候要有 il。後面的形容詞固定用陽性單數：rien d'étonnant、rien de spécial"
 },
 {
  "id": "L33_Tu_apprends_le_français",
  "lesson": 33,
  "fr": "Tu apprends le français grâce à moi.",
  "zh": "你是靠我才學法文的。",
  "note": "🎙 老師開玩笑的例句。grâce à＝thanks to（正面）；à cause de＝because of（偏負面）。後面接人要用重讀代名詞 moi"
 },
 {
  "id": "L33_Pourquoi_Parce_qu_ils_so",
  "lesson": 33,
  "fr": "Pourquoi ? — Parce qu'ils sont trop longs.",
  "zh": "為什麼？——因為它們太長了。",
  "note": "課本音檔 Floriane 講為什麼只看標題。⚠️ car 只能夾在兩個句子中間，⛔ 不能用 Car… 單獨回答問題（codex 8-4-1）。🎙 老師：car 是寫作用的，說話說 parce que，就跟 alors 一樣分口說書面"
 },
 {
  "id": "L33_Donc_le_succès_de_Twitch",
  "lesson": 33,
  "fr": "Donc, le succès de Twitch n'a rien d'étonnant.",
  "zh": "所以，Twitch 會成功一點也不奇怪。",
  "note": "🎙 老師：donc 可以放句首……（跟課文原句比較）"
 },
 {
  "id": "L33_Alors",
  "lesson": 33,
  "fr": "Alors ?",
  "zh": "所以呢？（後來怎樣？）",
  "note": "🎙 老師：打電話給你，雙方都知道在聊哪件事，一開口就說 Alors ?＝結果怎麼樣了？（alors 在口說非常高頻）"
 },
 {
  "id": "L33_Mais_où_est_donc_Ornicar",
  "lesson": 33,
  "fr": "Mais où est donc Ornicar ?",
  "zh": "可是 Ornicar 到底在哪裡？",
  "note": "⭐⭐ 法國學生背七個對等連接詞的口訣：mais／ou／et／donc／or／ni／car（Ornicar 是一個名字）。🎙 老師：B2 口說考試能把這幾個放進句子裡，會很加分"
 },
 {
  "id": "L33_Ce_n_est_ni_bon_ni_mauva",
  "lesson": 33,
  "fr": "Ce n'est ni bon ni mauvais.",
  "zh": "不好吃也不難吃。",
  "note": "🎙 老師：「你喜歡這個蛋糕嗎？」用兩個相反詞說「兩邊都不是」。⚠️ 老師口語說 C'est ni bon ni mauvais；標準法文要有 ne：Ce n'est ni … ni …"
 },
 {
  "id": "L33_Il_n_est_ni_beau_ni_moch",
  "lesson": 33,
  "fr": "Il n'est ni beau ni moche.",
  "zh": "他不帥也不醜。",
  "note": "🎙 老師的例子（口語省掉 ne）。moche＝（口語）醜"
 },
 {
  "id": "L33_Il_n_est_ni_méchant_ni_g",
  "lesson": 33,
  "fr": "Il n'est ni méchant ni gentil.",
  "zh": "他不壞也不親切。",
  "note": "🎙 老師的例子。⚠️ Owen 截圖手寫 il est ni mechant ni gentil——少了 ne，méchant 也少了重音 é"
 },
 {
  "id": "L33_Il_adore_ce_magazine_don",
  "lesson": 33,
  "fr": "Il adore ce magazine, donc il est abonné.",
  "zh": "他超愛這本雜誌，所以有訂閱。",
  "note": "練習3c。⭐ être abonné(e) à＝有訂閱（subscribed）"
 },
 {
  "id": "L33_Je_suis_sur_toutes_les_p",
  "lesson": 33,
  "fr": "Je suis sur toutes les plateformes.",
  "zh": "我在所有平台上都有（帳號）。",
  "note": "🎙 老師：YouTuber 常這樣說——YouTube、Twitch、Instagram 都有"
 },
 {
  "id": "L33_Tu_es_abonné_à_quelle_pl",
  "lesson": 33,
  "fr": "Tu es abonné à quelle plateforme ?",
  "zh": "你訂了哪個平台？",
  "note": "🎙 老師問。回鍋第32課 quel ＋ 名詞。Owen 答 Spotify、YouTube、Duolingo"
 },
 {
  "id": "L33_Je_suis_l_actualité",
  "lesson": 33,
  "fr": "Je suis l'actualité.",
  "zh": "我有在關注時事。",
  "note": "🎙 老師提醒上次講過：je suis 同時是 être（我是）和 suivre（我跟隨）的變位，只能看上下文判斷"
 },
 {
  "id": "L33_Ils_chantent_en_direct_d",
  "lesson": 33,
  "fr": "Ils chantent en direct dans cette émission ?",
  "zh": "他們在這個節目裡現場唱歌嗎？",
  "note": "練習2c。🎙 老師：一個有人唱歌的節目，你想知道是不是直播"
 },
 {
  "id": "L33_Grâce_à_Netflix_les_jeun",
  "lesson": 33,
  "fr": "Grâce à Netflix, les jeunes se sont intéressés à la F1.",
  "zh": "多虧了 Netflix，年輕人開始對 F1 有興趣。",
  "note": "🎙 老師：以前 F1 只有老人看（老師的爺爺每天午睡前看 F1），Netflix 把年輕人拉進來——「他們做的正是我們今天講的：用數位平台接觸年輕觀眾」。⚠️ 老師口語說 les jeunes ont été intéressés par la F1；更自然是 s'intéresser à（反身，助動詞 être）"
 },
 {
  "id": "L33_Ça_m_intéresse",
  "lesson": 33,
  "fr": "Ça m'intéresse !",
  "zh": "我有興趣！",
  "note": "⭐ 東西當主詞、人當受詞（me／nous）——跟英文 It interests me 同結構。Ça nous intéresse !＝我們有興趣"
 },
 {
  "id": "L33_Je_m_intéresse_à_leur_vi",
  "lesson": 33,
  "fr": "Je m'intéresse à leur vie !",
  "zh": "我對他們的生活很感興趣！",
  "note": "⭐ 換成人當主詞就要用反身 s'intéresser à。🎙 老師用追星舉例：想知道明星生活的一切"
 },
 {
  "id": "L33_J_ai_envie_de_savoir_par",
  "lesson": 33,
  "fr": "J'ai envie de savoir parler français.",
  "zh": "我很想學會說法文。",
  "note": "🎙 Owen 試著用這個框框造句，把 curieux 和 envie 混在一起 → 老師：envie 要搭 j'ai envie de（想要）。curieux de savoir 是「好奇想知道某件事」（逐字稿這段很糊，照老師最後說出口的句子記）"
 },
 {
  "id": "L33_Donc_là_on_a_un_petit_gr",
  "lesson": 33,
  "fr": "Donc là, on a un petit graphique.",
  "zh": "所以這裡有一張小圖表。",
  "note": "🎙 帶進圖表。老師說的是 un petit graphe（口語）；課本用 graphique"
 },
 {
  "id": "L33_Qu_est_ce_que_tu_en_pens",
  "lesson": 33,
  "fr": "Qu'est-ce que tu en penses ?",
  "zh": "你覺得呢？",
  "note": "🎙 老師口語說 Qu'est-ce que tu penses ?；問「對這件事的看法」標準要加 en（penser de quelque chose，回鍋第32課 en）"
 },
 {
  "id": "L33_BD_tu_connais",
  "lesson": 33,
  "fr": "BD, tu connais ?",
  "zh": "BD，你知道嗎？",
  "note": "🎙 確認學生認不認識一個字"
 },
 {
  "id": "L33_Avant_il_était_connu_à_l",
  "lesson": 33,
  "fr": "Avant, il était connu à la télé pour être présentateur.",
  "zh": "他以前是以電視主持人出名的。",
  "note": "🎙 imparfait 描述過去的狀態。être connu pour ＋ 原形＝因為…而出名"
 },
 {
  "id": "L33_Maintenant_il_a_ouvert_s",
  "lesson": 33,
  "fr": "Maintenant, il a ouvert sa chaîne Twitch.",
  "zh": "現在他開了自己的 Twitch 頻道。",
  "note": "🎙 ouvrir → ouvert（不規則過去分詞）"
 },
 {
  "id": "L33_Moi_j_ai_tout_regardé_po",
  "lesson": 33,
  "fr": "Moi, j'ai tout regardé, pour voir de quoi ils parlent.",
  "zh": "我全部都看了，想看看他們在講什麼。",
  "note": "🎙 講總統候選人訪談。parler de quoi → de quoi ils parlent"
 },
 {
  "id": "L33_Tu_n_as_pas_besoin_de_li",
  "lesson": 33,
  "fr": "Tu n'as pas besoin de lire tout l'article.",
  "zh": "你不用把整篇文章讀完。",
  "note": "🎙 講只看標題。avoir besoin de ＋ 原形（逐字稿記成 tu n'es pas besoin，是辨識錯）"
 },
 {
  "id": "L33_Il_y_en_a_beaucoup",
  "lesson": 33,
  "fr": "Il y en a beaucoup.",
  "zh": "有很多。",
  "note": "🎙 Owen 列了一堆訂閱時老師說的。⭐ en＝des abonnements"
 },
 {
  "id": "L33_Je_vais_regarder",
  "lesson": 33,
  "fr": "Je vais regarder.",
  "zh": "我會去看看。",
  "note": "🎙 聽 Owen 推薦 Hami Video 之後說的"
 },
 {
  "id": "L33_le_mauvais_temps",
  "lesson": 33,
  "fr": "le mauvais temps",
  "zh": "壞天氣",
  "note": "❓ 以為 le temps 只有「時間」。生詞：le temps 一字兩義——時間／天氣（Quel temps fait-il ?＝天氣怎樣？）"
 },
 {
  "id": "L33_la_nouvelle",
  "lesson": 33,
  "fr": "la nouvelle",
  "zh": "一則新聞、消息",
  "note": "🎙 老師：nouveau／nouvelle 是形容詞「新的」，但名詞 la nouvelle＝a news"
 },
 {
  "id": "L33_les_nouvelles_f",
  "lesson": 33,
  "fr": "les nouvelles (f.)",
  "zh": "新聞（統稱）",
  "note": "regarder les nouvelles（詞彙頁）"
 },
 {
  "id": "L33_l_information_f_l_info",
  "lesson": 33,
  "fr": "l'information (f.), l'info",
  "zh": "資訊、新聞",
  "note": "🎙 口語縮寫 l'info；les infos＝新聞"
 },
 {
  "id": "L33_l_actualité_f_l_actu",
  "lesson": 33,
  "fr": "l'actualité (f.), l'actu",
  "zh": "時事（所有新聞的整體）",
  "note": "🎙 老師：la nouvelle 是一則，l'actualité 是全部。⚠️ 假朋友：不是英文的 actually"
 },
 {
  "id": "L33_quotidien_quotidienne",
  "lesson": 33,
  "fr": "quotidien, quotidienne",
  "zh": "每天的；日報",
  "note": "🎙 老師先問你記不記得這個字。une revue de presse quotidienne（課文C）"
 },
 {
  "id": "L33_hebdomadaire",
  "lesson": 33,
  "fr": "hebdomadaire",
  "zh": "每週的；週刊",
  "note": ""
 },
 {
  "id": "L33_mensuel_mensuelle",
  "lesson": 33,
  "fr": "mensuel, mensuelle",
  "zh": "每月的；月刊",
  "note": "🎙 老師：revue 常常是一個月一本"
 },
 {
  "id": "L33_trimestriel_trimestriell",
  "lesson": 33,
  "fr": "trimestriel, trimestrielle",
  "zh": "每三個月的；季刊",
  "note": "Owen 截圖手寫 trimestrielle。來自 le trimestre＝三個月（一季）"
 },
 {
  "id": "L33_la_bande_dessinée_la_BD",
  "lesson": 33,
  "fr": "la bande dessinée, la BD",
  "zh": "漫畫",
  "note": "🎙 dessiner＝畫"
 },
 {
  "id": "L33_la_revue",
  "lesson": 33,
  "fr": "la revue",
  "zh": "雜誌、期刊",
  "note": "＝ le magazine（詞彙頁）"
 },
 {
  "id": "L33_en_librairie",
  "lesson": 33,
  "fr": "en librairie",
  "zh": "在書店",
  "note": "⚠️ la librairie＝書店，不是圖書館（la bibliothèque）"
 },
 {
  "id": "L33_sur_abonnement",
  "lesson": 33,
  "fr": "sur abonnement",
  "zh": "用訂閱的方式",
  "note": "見下方 abonnement"
 },
 {
  "id": "L33_l_enquête_f",
  "lesson": 33,
  "fr": "l'enquête (f.)",
  "zh": "調查（報導）",
  "note": "🎙 investigation"
 },
 {
  "id": "L33_le_reportage",
  "lesson": 33,
  "fr": "le reportage",
  "zh": "報導",
  "note": ""
 },
 {
  "id": "L33_réalisé_en_équipe",
  "lesson": 33,
  "fr": "réalisé en équipe",
  "zh": "團隊製作的",
  "note": "🎙 en équipe＝en groupe；une équipe de foot＝足球隊"
 },
 {
  "id": "L33_le_dessinateur_la_dessin",
  "lesson": 33,
  "fr": "le dessinateur, la dessinatrice",
  "zh": "插畫家、漫畫家",
  "note": "dessiner → dessinateur"
 },
 {
  "id": "L33_critique",
  "lesson": 33,
  "fr": "critique",
  "zh": "批判性的",
  "note": ""
 },
 {
  "id": "L33_engagé_engagée",
  "lesson": 33,
  "fr": "engagé, engagée",
  "zh": "有立場的、表態的",
  "note": "⚠️ 見下方課本答案"
 },
 {
  "id": "L33_mener_une_enquête",
  "lesson": 33,
  "fr": "mener une enquête",
  "zh": "進行調查",
  "note": "🎙 老師：mener＝帶領（to lead）；un meneur＝領頭的人（Owen 截圖手寫 meneur）"
 },
 {
  "id": "L33_un_autre_regard_sur",
  "lesson": 33,
  "fr": "un autre regard sur",
  "zh": "看…的另一個角度",
  "note": "🎙 le regard＝目光、觀點（Owen：「角度」）"
 },
 {
  "id": "L33_la_diversité_des_points",
  "lesson": 33,
  "fr": "la diversité des points de vue",
  "zh": "觀點的多元",
  "note": ""
 },
 {
  "id": "L33_la_forme",
  "lesson": 33,
  "fr": "la forme",
  "zh": "形式",
  "note": "🎙 老師：不同形式＝音檔、畫圖……這本雜誌用漫畫講新聞，就是一種跟一般媒體不一樣的形式"
 },
 {
  "id": "L33_sans_oublier",
  "lesson": 33,
  "fr": "sans oublier",
  "zh": "還有、也不忘了",
  "note": "🎙 without forgetting"
 },
 {
  "id": "L33_l_utopie_f",
  "lesson": 33,
  "fr": "l'utopie (f.)",
  "zh": "烏托邦、理想世界",
  "note": "🎙 老師：只是一個夢。動畫《動物方城市》的法文片名 Zootopie＝zoo＋utopie（動物的理想生活）"
 },
 {
  "id": "L33_le_support",
  "lesson": 33,
  "fr": "le support",
  "zh": "載體、媒介",
  "note": "圖表標題的 supports consultés"
 },
 {
  "id": "L33_consulter",
  "lesson": 33,
  "fr": "consulter",
  "zh": "查看、翻閱",
  "note": "⭐ 回鍋第32課 consulter un médecin（看醫生）——同一個字，對象不同"
 },
 {
  "id": "L33_tous_les_jours_ou_presqu",
  "lesson": 33,
  "fr": "tous les jours ou presque",
  "zh": "幾乎每天",
  "note": "🎙 老師：＝ presque tous les jours"
 },
 {
  "id": "L33_le_téléviseur",
  "lesson": 33,
  "fr": "le téléviseur",
  "zh": "電視機",
  "note": "61 %"
 },
 {
  "id": "L33_l_ordinateur_m",
  "lesson": 33,
  "fr": "l'ordinateur (m.)",
  "zh": "電腦",
  "note": "51 %"
 },
 {
  "id": "L33_la_tablette_tactile",
  "lesson": 33,
  "fr": "la tablette tactile",
  "zh": "平板電腦",
  "note": "19 %"
 },
 {
  "id": "L33_la_plupart_des_jeunes",
  "lesson": 33,
  "fr": "la plupart des jeunes",
  "zh": "大部分的年輕人",
  "note": "⭐ la plupart des ＋ 複數名詞，動詞用複數"
 },
 {
  "id": "L33_être_au_courant_de",
  "lesson": 33,
  "fr": "être au courant (de)",
  "zh": "知道（某事）、掌握消息",
  "note": "課本：＝ savoir, être informé(e)"
 },
 {
  "id": "L33_être_au_jus",
  "lesson": 33,
  "fr": "être au jus",
  "zh": "（很口語）知道、掌握消息",
  "note": "🎙 老師補充，意思一樣，比 au courant 更隨便（le jus＝果汁；Owen 截圖手寫）"
 },
 {
  "id": "L33_le_courant",
  "lesson": 33,
  "fr": "le courant",
  "zh": "電流",
  "note": "🎙 老師：Je n'ai pas de courant.＝沒電了。老師也不知道為什麼「在電流裡」會變成「知道消息」"
 },
 {
  "id": "L33_la_presse",
  "lesson": 33,
  "fr": "la presse",
  "zh": "報刊、新聞界",
  "note": "🎙 老師：加拿大有一家媒體就叫 La Presse"
 },
 {
  "id": "L33_un_journal_des_journaux",
  "lesson": 33,
  "fr": "un journal, des journaux",
  "zh": "報紙",
  "note": "⚠️ -al → -aux（un animal / des animaux 同一種變法）"
 },
 {
  "id": "L33_le_domaine",
  "lesson": 33,
  "fr": "le domaine",
  "zh": "領域",
  "note": "🎙 field：dans le domaine du journalisme"
 },
 {
  "id": "L33_numérique",
  "lesson": 33,
  "fr": "numérique",
  "zh": "數位的",
  "note": "🎙 老師：跟電腦、手機有關、不是紙本的，都叫 numérique（digital）"
 },
 {
  "id": "L33_la_tendance",
  "lesson": 33,
  "fr": "la tendance",
  "zh": "潮流、趨勢",
  "note": ""
 },
 {
  "id": "L33_la_plateforme_de_diffusi",
  "lesson": 33,
  "fr": "la plateforme de diffusion",
  "zh": "播放平台",
  "note": "la diffusion＝播送"
 },
 {
  "id": "L33_en_direct",
  "lesson": 33,
  "fr": "en direct",
  "zh": "現場直播",
  "note": "🎙 live。看 Elta TV 的球賽，有時是直播"
 },
 {
  "id": "L33_la_rediffusion",
  "lesson": 33,
  "fr": "la rediffusion",
  "zh": "重播",
  "note": "🎙 老師：不是 en direct 的就是 rediffusion（Owen 截圖手寫）"
 },
 {
  "id": "L33_au_début",
  "lesson": 33,
  "fr": "au début",
  "zh": "一開始",
  "note": ""
 },
 {
  "id": "L33_les_joueurs_de_jeux_vidé",
  "lesson": 33,
  "fr": "les joueurs de jeux vidéo",
  "zh": "電玩玩家",
  "note": "課文括號寫 gamers——⚠️ 法文照借英文，但 s 不唸"
 },
 {
  "id": "L33_commenter",
  "lesson": 33,
  "fr": "commenter",
  "zh": "評論、講解",
  "note": "🎙 老師：一邊玩一邊跟看直播的人講話"
 },
 {
  "id": "L33_la_partie",
  "lesson": 33,
  "fr": "la partie",
  "zh": "（遊戲的）一局",
  "note": "leurs parties＝他們打的每一局"
 },
 {
  "id": "L33_à_travers",
  "lesson": 33,
  "fr": "à travers",
  "zh": "透過",
  "note": "🎙 through"
 },
 {
  "id": "L33_le_tchat",
  "lesson": 33,
  "fr": "le tchat",
  "zh": "聊天室",
  "note": "⚠️ 見發音警報：chat 在法文是「貓」"
 },
 {
  "id": "L33_les_médias_classiques",
  "lesson": 33,
  "fr": "les médias classiques",
  "zh": "傳統媒體",
  "note": "🎙 老師：classique 跟 traditionnel 一樣"
 },
 {
  "id": "L33_toucher_un_public",
  "lesson": 33,
  "fr": "toucher un public",
  "zh": "接觸到（某群）觀眾",
  "note": "toucher＝觸及"
 },
 {
  "id": "L33_connecté_connectée",
  "lesson": 33,
  "fr": "connecté, connectée",
  "zh": "常上網的",
  "note": "🎙 plus connecté＝更 online"
 },
 {
  "id": "L33_proposer_une_émission",
  "lesson": 33,
  "fr": "proposer une émission",
  "zh": "推出一個節目",
  "note": "chacun＝各自"
 },
 {
  "id": "L33_indépendant_indépendante",
  "lesson": 33,
  "fr": "indépendant, indépendante",
  "zh": "獨立的",
  "note": "un journaliste indépendant"
 },
 {
  "id": "L33_la_revue_de_presse",
  "lesson": 33,
  "fr": "la revue de presse",
  "zh": "新聞整理、新聞摘要",
  "note": "課本註1：Résumés d'articles et points de vue publiés dans la presse。🎙 老師：大約十分鐘，把正在發生的事全部講一遍"
 },
 {
  "id": "L33_interactif_interactive",
  "lesson": 33,
  "fr": "interactif, interactive",
  "zh": "互動的",
  "note": "🎙 你可以直接 interagir（互動）"
 },
 {
  "id": "L33_séduire",
  "lesson": 33,
  "fr": "séduire",
  "zh": "吸引、讓人喜歡",
  "note": "🎙 老師：年輕人喜歡傳訊息、直接影響主播講什麼"
 },
 {
  "id": "L33_actuel_actuelle",
  "lesson": 33,
  "fr": "actuel, actuelle",
  "zh": "現在的、當前的",
  "note": "⚠️⚠️ 假朋友：le public actuel＝現在的觀眾，不是 actual。actuellement＝目前（currently）"
 },
 {
  "id": "L33_étonnant_étonnante",
  "lesson": 33,
  "fr": "étonnant, étonnante",
  "zh": "令人驚訝的",
  "note": "étonner＝使驚訝"
 },
 {
  "id": "L33_ou",
  "lesson": 33,
  "fr": "ou",
  "zh": "或",
  "note": "⚠️ 口訣裡寫成 où（哪裡），真正的連接詞是沒有重音的 ou（或）——🎙 老師特別強調不是同一個"
 },
 {
  "id": "L33_et",
  "lesson": 33,
  "fr": "et",
  "zh": "和",
  "note": "口訣裡寫成 est（是），代表的是 et"
 },
 {
  "id": "L33_donc",
  "lesson": 33,
  "fr": "donc",
  "zh": "所以",
  "note": ""
 },
 {
  "id": "L33_or",
  "lesson": 33,
  "fr": "or",
  "zh": "然而、可是",
  "note": "書面，用來帶出轉折。🎙 老師：很快就會學到。⚠️ 不是英文的 or"
 },
 {
  "id": "L33_ni",
  "lesson": 33,
  "fr": "ni",
  "zh": "既不…也不",
  "note": "見下方"
 },
 {
  "id": "L33_car",
  "lesson": 33,
  "fr": "car",
  "zh": "因為（書面）",
  "note": ""
 },
 {
  "id": "L33_la_diffusion_en_direct_e",
  "lesson": 33,
  "fr": "la diffusion en direct, en streaming",
  "zh": "直播、串流播放",
  "note": "⚠️ 課本用斜線並列。🎙 老師：streaming 不一定是直播。標準法文 streaming＝串流，可以是直播也可以是隨選——兩個重疊但不相等"
 },
 {
  "id": "L33_le_documentaire",
  "lesson": 33,
  "fr": "le documentaire",
  "zh": "紀錄片",
  "note": ""
 },
 {
  "id": "L33_l_enquête_f_le_reportage",
  "lesson": 33,
  "fr": "l'enquête (f.), le reportage",
  "zh": "調查、報導",
  "note": "課本畫等號。🎙 老師：兩個都對；細分的話 enquête 是挖資料的過程，reportage 常常是調查做完的成品"
 },
 {
  "id": "L33_le_journalisme_numérique",
  "lesson": 33,
  "fr": "le journalisme numérique",
  "zh": "數位新聞",
  "note": ""
 },
 {
  "id": "L33_les_médias",
  "lesson": 33,
  "fr": "les médias",
  "zh": "媒體",
  "note": ""
 },
 {
  "id": "L33_la_plateforme",
  "lesson": 33,
  "fr": "la plateforme",
  "zh": "平台",
  "note": "🎙 YouTube、Netflix、社群網站都是 plateformes"
 },
 {
  "id": "L33_le_point_de_vue_les_poin",
  "lesson": 33,
  "fr": "le point de vue, les points de vue",
  "zh": "觀點",
  "note": "🎙 point of view（POV）"
 },
 {
  "id": "L33_publier_un_article",
  "lesson": 33,
  "fr": "publier un article",
  "zh": "發表一篇文章",
  "note": "🎙 publier une vidéo 也可以"
 },
 {
  "id": "L33_l_abonnement_m",
  "lesson": 33,
  "fr": "l'abonnement (m.)",
  "zh": "訂閱",
  "note": "un abonnement à"
 },
 {
  "id": "L33_regarder_les_nouvelles_l",
  "lesson": 33,
  "fr": "regarder les nouvelles, les informations",
  "zh": "看新聞",
  "note": "🎙 老師：口語最常說 regarder les infos"
 },
 {
  "id": "L33_s_abonner_à",
  "lesson": 33,
  "fr": "s'abonner à",
  "zh": "訂閱（某媒體、平台）",
  "note": "過去式 je me suis abonné(e)"
 },
 {
  "id": "L33_suivre_l_actualité",
  "lesson": 33,
  "fr": "suivre l'actualité",
  "zh": "關注時事",
  "note": "⚠️ 見下方 je suis"
 },
 {
  "id": "L33_l_article_m",
  "lesson": 33,
  "fr": "l'article (m.)",
  "zh": "文章",
  "note": ""
 },
 {
  "id": "L33_le_journal",
  "lesson": 33,
  "fr": "le journal",
  "zh": "報紙",
  "note": "複數 les journaux"
 },
 {
  "id": "L33_le_magazine_la_revue",
  "lesson": 33,
  "fr": "le magazine, la revue",
  "zh": "雜誌",
  "note": "⚠️ 假朋友：le magasin＝商店（Owen 截圖手寫 magasin）；le magazine＝雜誌"
 },
 {
  "id": "L33_le_numéro",
  "lesson": 33,
  "fr": "le numéro",
  "zh": "（雜誌的）一期、期號",
  "note": "🎙 老師：這本是第 32 期 → le numéro 32。回鍋第32課 chiffre／nombre／numéro"
 },
 {
  "id": "L33_la_presse_en_ligne",
  "lesson": 33,
  "fr": "la presse en ligne",
  "zh": "網路新聞",
  "note": "≠ la presse papier"
 },
 {
  "id": "L33_la_presse_papier",
  "lesson": 33,
  "fr": "la presse papier",
  "zh": "紙本報刊",
  "note": ""
 },
 {
  "id": "L33_le_titre",
  "lesson": 33,
  "fr": "le titre",
  "zh": "標題",
  "note": "🎙 老師：看體育網站只掃標題，點進去才是 l'article（前一天剛好有 US Open）"
 },
 {
  "id": "L33_le_direct",
  "lesson": 33,
  "fr": "le direct",
  "zh": "直播",
  "note": "en direct"
 },
 {
  "id": "L33_l_émission_f",
  "lesson": 33,
  "fr": "l'émission (f.)",
  "zh": "節目",
  "note": "⚠️ 陰性"
 },
 {
  "id": "L33_le_journal_télévisé_le_J",
  "lesson": 33,
  "fr": "le journal télévisé, le JT",
  "zh": "電視新聞",
  "note": "🎙 老師：法國的 JT de 20 h 在 TF1 和 France 2，兩台同一個時間播；這兩台不是新聞台，晚上八點才播新聞，也有整天播新聞的台"
 },
 {
  "id": "L33_le_téléviseur_la_télévis",
  "lesson": 33,
  "fr": "le téléviseur, la télévision, la télé",
  "zh": "電視機、電視",
  "note": ""
 },
 {
  "id": "L33_l_actualité_internationa",
  "lesson": 33,
  "fr": "l'actualité internationale, nationale, régionale",
  "zh": "國際／國內／地方新聞",
  "note": ""
 },
 {
  "id": "L33_la_culture",
  "lesson": 33,
  "fr": "la culture",
  "zh": "文化",
  "note": ""
 },
 {
  "id": "L33_l_écologie_f",
  "lesson": 33,
  "fr": "l'écologie (f.)",
  "zh": "生態、環保",
  "note": ""
 },
 {
  "id": "L33_l_économie_f",
  "lesson": 33,
  "fr": "l'économie (f.)",
  "zh": "經濟",
  "note": ""
 },
 {
  "id": "L33_la_politique",
  "lesson": 33,
  "fr": "la politique",
  "zh": "政治",
  "note": ""
 },
 {
  "id": "L33_la_société",
  "lesson": 33,
  "fr": "la société",
  "zh": "社會",
  "note": ""
 },
 {
  "id": "L33_le_contrôle_parental",
  "lesson": 33,
  "fr": "le contrôle parental",
  "zh": "家長監護設定",
  "note": "🎙 老師：手機上限制孩子能用哪些網站、app、多少時間"
 },
 {
  "id": "L33_le_premier_tour",
  "lesson": 33,
  "fr": "le premier tour",
  "zh": "第一輪（投票）",
  "note": "🎙 老師：法國總統選舉一定有兩輪"
 },
 {
  "id": "L33_les_élections_présidenti",
  "lesson": 33,
  "fr": "les élections présidentielles",
  "zh": "總統選舉",
  "note": ""
 },
 {
  "id": "L33_l_essence_f",
  "lesson": 33,
  "fr": "l'essence (f.)",
  "zh": "汽油",
  "note": "🎙 le prix de l'essence＝油價。老師：法國現在油價漲很多，台灣很便宜"
 },
 {
  "id": "L33_augmenter",
  "lesson": 33,
  "fr": "augmenter",
  "zh": "上漲、增加",
  "note": ""
 },
 {
  "id": "L33_remporter",
  "lesson": 33,
  "fr": "remporter",
  "zh": "贏得（獎盃、比賽）",
  "note": "🎙 老師：emporter＝帶走（外帶 à emporter）；remporter＝把獎盃帶回來＝贏"
 },
 {
  "id": "L33_la_finale",
  "lesson": 33,
  "fr": "la finale",
  "zh": "決賽",
  "note": ""
 },
 {
  "id": "L33_la_ligue",
  "lesson": 33,
  "fr": "la ligue",
  "zh": "聯賽",
  "note": ""
 },
 {
  "id": "L34_Il_est_important_qu_ils",
  "lesson": 34,
  "fr": "Il est important qu'ils s'adaptent aux différents publics.",
  "zh": "它們要適應不同的受眾，這很重要。",
  "note": "⭐⭐ 本課主文法：il est important que ＋ 虛擬式"
 },
 {
  "id": "L34_Il_faut_que_tu_regardes",
  "lesson": 34,
  "fr": "Il faut que tu regardes cette vidéo !",
  "zh": "你一定要看這支影片！",
  "note": "課本例句。🎙 老師：-er 動詞 je／tu／il／ils 跟現在式一模一樣（e／es／e／ent），會變的主要是不規則動詞"
 },
 {
  "id": "L34_Il_faut_que_nous_mangion",
  "lesson": 34,
  "fr": "Il faut que nous mangions vite.",
  "zh": "我們得快點吃。",
  "note": "🎙 老師的例句。⚠️⚠️ 不是 mangeons——nous／vous 借 imparfait，聽得出多一個 i 音。老師：很多法國人口語也會講成 il faut que nous mangeons"
 },
 {
  "id": "L34_que_je_finisse",
  "lesson": 34,
  "fr": "que je finisse",
  "zh": "（虛擬式）我完成",
  "note": "🎙 老師：-ir 動詞跟現在式不一樣——現在式 je finis，但字根要看 ils finissent → finiss- ＋ e"
 },
 {
  "id": "L34_que_je_dorme",
  "lesson": 34,
  "fr": "que je dorme",
  "zh": "（虛擬式）我睡",
  "note": "🎙 老師：ils dorment → dorm- ＋ e（現在式是 je dors）"
 },
 {
  "id": "L34_Il_faut_que_tu_fasses_à",
  "lesson": 34,
  "fr": "Il faut que tu fasses à manger.",
  "zh": "你得去做飯。",
  "note": "指定「你」去做。🎙 老師的語感：il faut que 比直接命令聽起來舒服，主管會這樣講——想要你做但不想下命令。⚠️ 標準文法書的差別是泛指 vs 指定對象；「比較委婉」是老師的語感，跟 Tu dois… 比才成立，本身還是很明確的要求"
 },
 {
  "id": "L34_Il_est_important_que_j_a",
  "lesson": 34,
  "fr": "Il est important que j'aie le diplôme pour aller au Canada.",
  "zh": "要去加拿大，拿到文憑很重要。",
  "note": "🎙 老師口說成 que j'ai——⚠️ 寫的時候是虛擬式 aie（唸起來一樣）"
 },
 {
  "id": "L34_Il_faut_que_tu_demandes",
  "lesson": 34,
  "fr": "Il faut que tu demandes à ta petite-fille comment ça marche.",
  "zh": "你得問問你孫女那個怎麼用。",
  "note": "練習3a ✅ Owen 截圖寫 demandes。🎙 petite-fille＝孫女；comment ça marche＝怎麼運作、怎麼用"
 },
 {
  "id": "L34_Il_faut_qu_il_passe_moin",
  "lesson": 34,
  "fr": "Il faut qu'il passe moins de temps sur Internet.",
  "zh": "他得少花一點時間在網路上。",
  "note": "練習4b。🎙 老師口說 il faut que il passe——⚠️ 寫要縮成 qu'il"
 },
 {
  "id": "L34_C_est_grâce_à_elle_qu_on",
  "lesson": 34,
  "fr": "C'est grâce à elle qu'on reconnaît une personne à la radio.",
  "zh": "在廣播裡，我們就是靠它認出一個人的。",
  "note": "練習1c（答案 la voix）。🎙 Owen 看不懂這句：c'est grâce à elle que…＝「就是多虧了它（elle＝la voix），我們才…」——回鍋第33課 grâce à ＋ 強調句 c'est…que。老師：聽廣播看不到人，只能靠聲音分辨"
 },
 {
  "id": "L34_Le_rôle_de_Gustave_Eiffe",
  "lesson": 34,
  "fr": "Le rôle de Gustave Eiffel lui va très bien !",
  "zh": "Gustave Eiffel 這個角色很適合他！",
  "note": "課本 Seb_32。⭐ aller bien à qn＝很適合某人（衣服、角色），lui＝à Romain Duris"
 },
 {
  "id": "L34_C_est_très_bien_filmé",
  "lesson": 34,
  "fr": "C'est très bien filmé !",
  "zh": "拍得非常好！",
  "note": "正面。🎙 老師：看的人覺得畫面很美"
 },
 {
  "id": "L34_Je_trouve_ce_film_intére",
  "lesson": 34,
  "fr": "Je trouve ce film intéressant.",
  "zh": "我覺得這部片很有意思。",
  "note": "正面。🎙 Owen 問是不是邊看邊說的——老師：現在式是講「我覺得」；剛看完通常說 J'ai trouvé ce film…"
 },
 {
  "id": "L34_Ça_me_plaît",
  "lesson": 34,
  "fr": "Ça me plaît.",
  "zh": "我喜歡。",
  "note": "🎙 老師：plaire＝讓人喜歡（to please）。ça＝那個東西，me＝我——順序跟中文相反。s'il vous plaît 就是這個字"
 },
 {
  "id": "L34_Ça_m_a_plu",
  "lesson": 34,
  "fr": "Ça m'a plu.",
  "zh": "我很喜歡（那時候）。",
  "note": "🎙 過去分詞 plu（passé composé）。Owen 問「這也是看完才會講的吧」——對，看完電影最常這樣說"
 },
 {
  "id": "L34_Ce_film_t_a_plu",
  "lesson": 34,
  "fr": "Ce film t'a plu ?",
  "zh": "你喜歡這部電影嗎？",
  "note": "🎙 老師：換成 te，就是「你」喜歡"
 },
 {
  "id": "L34_Tu_me_plais",
  "lesson": 34,
  "fr": "Tu me plais.",
  "zh": "我覺得你很有魅力。",
  "note": "🎙 老師：plaire 用在人身上偏外表的吸引（我喜歡你的樣子）。⚠️ Je me plais＝我喜歡我自己"
 },
 {
  "id": "L34_Je_t_aime_bien",
  "lesson": 34,
  "fr": "Je t'aime bien.",
  "zh": "我滿喜歡你的（朋友式的）。",
  "note": "🎙 老師：對人差很多——Je t'aime＝我愛你，很強烈；加了 bien 反而變輕"
 },
 {
  "id": "L34_Je_vais_le_regarder",
  "lesson": 34,
  "fr": "Je vais le regarder.",
  "zh": "我會去看它。",
  "note": "🎙 老師：最重要的是看 vais（going to）——後面還有原形，代名詞就貼原形。回鍋第31課：代名詞貼著「真正支配它」的動詞"
 },
 {
  "id": "L34_Tu_peux_lui_dire",
  "lesson": 34,
  "fr": "Tu peux lui dire.",
  "zh": "你可以跟他說。",
  "note": "🎙 老師：pouvoir ＋ 原形跟 futur proche 同一個道理，lui 貼 dire"
 },
 {
  "id": "L34_Les_journaux_elle_préfèr",
  "lesson": 34,
  "fr": "Les journaux, elle préfère les lire en ligne.",
  "zh": "報紙她比較喜歡在網路上看。",
  "note": "練習2c。🎙 老師：lire quoi → COD les，兩個動詞 → 貼 lire"
 },
 {
  "id": "L34_Cette_chaîne_ne_va_pas_l",
  "lesson": 34,
  "fr": "Cette chaîne ne va pas la diffuser.",
  "zh": "這個頻道不會播它。",
  "note": "練習3b（notre série préférée）。🎙 老師：⛔ 不是 ne la va pas diffuser，也不是 ne va la pas diffuser"
 },
 {
  "id": "L34_C_est_moi_qui_lui_ai_mon",
  "lesson": 34,
  "fr": "C'est moi qui lui ai montré comment ouvrir un compte.",
  "zh": "是我教他怎麼開帳號的。",
  "note": "⭐ lui 放在助動詞 ai 前（montrer qch à qn）"
 },
 {
  "id": "L34_Ses_amis_le_suivent_et_l",
  "lesson": 34,
  "fr": "Ses amis le suivent et lui écrivent de petits messages.",
  "zh": "他的朋友追蹤他，還寫小訊息給他。",
  "note": "⭐ le（suivre qn，COD）／lui（écrire à qn，COI）"
 },
 {
  "id": "L34_Mais_il_faut_qu_il_fasse",
  "lesson": 34,
  "fr": "Mais il faut qu'il fasse attention aux fausses nouvelles.",
  "zh": "但他得小心假新聞。",
  "note": "⭐⭐ il faut que ＋ fasse；faire attention à ＋ les → aux"
 },
 {
  "id": "L34_Aujourd_hui_je_devais_av",
  "lesson": 34,
  "fr": "Aujourd'hui, je devais avoir un nouvel étudiant.",
  "zh": "今天我本來應該有一個新學生的。",
  "note": "🎙 上課前閒聊。⭐ je devais＝本來應該（devoir 的 imparfait，老師：I should have）。⚠️ 老師口說 un nouveau étudiant——標準法文母音開頭的陽性名詞前要用 nouvel"
 },
 {
  "id": "L34_On_va_regarder_ça_en_pre",
  "lesson": 34,
  "fr": "On va regarder ça en premier.",
  "zh": "我們先看這個。",
  "note": "🎙 en premier＝先"
 },
 {
  "id": "L34_Alors_on_peut_lire_les_p",
  "lesson": 34,
  "fr": "Alors, on peut lire les phrases.",
  "zh": "那我們來讀句子。",
  "note": "🎙 帶進課本練習"
 },
 {
  "id": "L34_C_est_un_site_très_utile",
  "lesson": 34,
  "fr": "C'est un site très utile.",
  "zh": "這是一個很好用的網站。",
  "note": "🎙 秀動詞變位網站時說的"
 },
 {
  "id": "L34_Moi_j_écoute_beaucoup_la",
  "lesson": 34,
  "fr": "Moi, j'écoute beaucoup la radio, parce que j'aime le foot.",
  "zh": "我很常聽廣播，因為我喜歡足球。",
  "note": "🎙 老師講自己"
 },
 {
  "id": "L34_Toi_tu_ne_postes_pas_de",
  "lesson": 34,
  "fr": "Toi, tu ne postes pas de photos de tes enfants ?",
  "zh": "你不貼你小孩的照片嗎？",
  "note": "🎙 老師口說 des photos——⚠️ 否定句標準要 de photos"
 },
 {
  "id": "L34_Est_ce_que_toi_tu_commen",
  "lesson": 34,
  "fr": "Est-ce que toi, tu commentes beaucoup ?",
  "zh": "你會常常留言嗎？",
  "note": "🎙 詞彙頁 commenter"
 },
 {
  "id": "L34_Je_suis_en_train_de_mang",
  "lesson": 34,
  "fr": "Je suis en train de manger.",
  "zh": "我正在吃飯。",
  "note": "🎙 解釋 en train de 時的例句"
 },
 {
  "id": "L34_Mon_passe_temps_c_est_de",
  "lesson": 34,
  "fr": "Mon passe-temps, c'est de jouer au tennis.",
  "zh": "我的休閒嗜好是打網球。",
  "note": "🎙 解釋 passe-temps。⭐ c'est de ＋ 原形"
 },
 {
  "id": "L34_un_passe_temps",
  "lesson": 34,
  "fr": "un passe-temps",
  "zh": "消遣、休閒嗜好",
  "note": "⚠️ 🎙 Owen 當堂以為是「很花時間」。老師：是拿來打發時間的事，Mon passe-temps, c'est de jouer au tennis."
 },
 {
  "id": "L34_un_dispositif",
  "lesson": 34,
  "fr": "un dispositif",
  "zh": "裝置、機制、手段",
  "note": "🎙 老師：像之前看過的 moyen，「溝通的方式」"
 },
 {
  "id": "L34_lutter_contre",
  "lesson": 34,
  "fr": "lutter contre",
  "zh": "對抗",
  "note": "標題 Lutter contre les « infox »"
 },
 {
  "id": "L34_les_infox_f",
  "lesson": 34,
  "fr": "les infox (f.)",
  "zh": "假新聞",
  "note": "🎙 老師：info ＋ intox（intoxication，灌輸錯誤訊息）＝ les fausses nouvelles，英文 fake news。Owen 截圖手寫 intox/info"
 },
 {
  "id": "L34_passer_par",
  "lesson": 34,
  "fr": "passer par",
  "zh": "透過、經由",
  "note": "passer par les réseaux sociaux"
 },
 {
  "id": "L34_faire_barrage_à",
  "lesson": 34,
  "fr": "faire barrage à",
  "zh": "阻擋",
  "note": "課本註1：arrêter, contrer, s'opposer à"
 },
 {
  "id": "L34_les_codes_m",
  "lesson": 34,
  "fr": "les codes (m.)",
  "zh": "（某群人的）習慣、語言",
  "note": "🎙 老師：年輕人現在喜歡看短影片——那就是他們的 code，要用他們喜歡看、喜歡用的方式"
 },
 {
  "id": "L34_les_outils_m",
  "lesson": 34,
  "fr": "les outils (m.)",
  "zh": "工具",
  "note": "🎙 tools。詞彙頁 un outil de communication"
 },
 {
  "id": "L34_sensibiliser",
  "lesson": 34,
  "fr": "sensibiliser",
  "zh": "讓…意識到",
  "note": "詞彙頁 sensibiliser un public"
 },
 {
  "id": "L34_se_méfier_de",
  "lesson": 34,
  "fr": "se méfier (de)",
  "zh": "提防、不輕易相信",
  "note": "課本註2：faire attention, ne pas faire confiance"
 },
 {
  "id": "L34_véritable",
  "lesson": 34,
  "fr": "véritable",
  "zh": "真正的",
  "note": "un véritable intérêt"
 },
 {
  "id": "L34_le_congrès",
  "lesson": 34,
  "fr": "le congrès",
  "zh": "（學術）研討會",
  "note": "課本註3：rencontres scientifiques, colloques"
 },
 {
  "id": "L34_faciliter",
  "lesson": 34,
  "fr": "faciliter",
  "zh": "讓…變容易",
  "note": "🎙 老師：原本要開大會，現在可以先在網路上貼很多小資訊"
 },
 {
  "id": "L34_à_distance",
  "lesson": 34,
  "fr": "à distance",
  "zh": "遠端",
  "note": "compléter une présentation à distance"
 },
 {
  "id": "L34_en_train_de_se_faire",
  "lesson": 34,
  "fr": "en train de se faire",
  "zh": "正在進行中",
  "note": "🎙 老師：en train de＝正在做，Je suis en train de manger.；「科學正在被做出來的樣子」，不是做完的成果"
 },
 {
  "id": "L34_les_travaux_m",
  "lesson": 34,
  "fr": "les travaux (m.)",
  "zh": "研究成果、工作",
  "note": "un travail → des travaux"
 },
 {
  "id": "L34_puissant_puissante",
  "lesson": 34,
  "fr": "puissant, puissante",
  "zh": "強大的",
  "note": "🎙 powerful"
 },
 {
  "id": "L34_s_adapter_à",
  "lesson": 34,
  "fr": "s'adapter à",
  "zh": "適應",
  "note": "主文法暖身句"
 },
 {
  "id": "L34_accompagner",
  "lesson": 34,
  "fr": "accompagner",
  "zh": "陪伴、帶著",
  "note": "🎙 老師：to be with someone；這裡是受眾可能不會用，要帶著他們、教他們怎麼用"
 },
 {
  "id": "L34_un_esprit_critique",
  "lesson": 34,
  "fr": "un esprit critique",
  "zh": "批判精神",
  "note": "🎙 critical mind：能分辨資訊是真是假"
 },
 {
  "id": "L34_l_auditeur_l_auditrice",
  "lesson": 34,
  "fr": "l'auditeur, l'auditrice",
  "zh": "聽眾",
  "note": "🎙 老師：audition＝聽；auditeur 是在旁邊聽、不參與的人——聽廣播的人都是 auditeurs。⚠️ Owen 問是不是「試鏡」的 audition：同字根，但這裡只是「聽的人」"
 },
 {
  "id": "L34_les_contenus_sonores_m",
  "lesson": 34,
  "fr": "les contenus sonores (m.)",
  "zh": "有聲內容",
  "note": "🎙 老師：sonore＝有聲音的，不重要（Owen 截圖劃掉）"
 },
 {
  "id": "L34_l_écoute_f",
  "lesson": 34,
  "fr": "l'écoute (f.)",
  "zh": "收聽（名詞）",
  "note": "🎙 écouter 是動詞，l'écoute 是名詞"
 },
 {
  "id": "L34_écouter_des_podcasts",
  "lesson": 34,
  "fr": "écouter des podcasts",
  "zh": "聽 podcast",
  "note": ""
 },
 {
  "id": "L34_l_émission_de_radio_f",
  "lesson": 34,
  "fr": "l'émission de radio (f.)",
  "zh": "廣播節目",
  "note": "回鍋第33課 une émission"
 },
 {
  "id": "L34_l_épisode_m",
  "lesson": 34,
  "fr": "l'épisode (m.)",
  "zh": "（一）集",
  "note": "🎙 跟英文一樣；la saison＝季，épisode 1, saison 3"
 },
 {
  "id": "L34_le_programme_de_radio",
  "lesson": 34,
  "fr": "le programme de radio",
  "zh": "廣播節目表",
  "note": "🎙 老師：programme 是「幾點播什麼」的表"
 },
 {
  "id": "L34_la_voix",
  "lesson": 34,
  "fr": "la voix",
  "zh": "聲音、嗓音",
  "note": "🎙 老師：就是一個人講話的聲音，ma voix、ta voix"
 },
 {
  "id": "L34_être_connecté_e",
  "lesson": 34,
  "fr": "être connecté(e)",
  "zh": "在線上、掛在網上",
  "note": "🎙 online"
 },
 {
  "id": "L34_être_en_contact_avec",
  "lesson": 34,
  "fr": "être en contact (avec)",
  "zh": "跟…保持聯絡",
  "note": "🎙 to be in contact with someone"
 },
 {
  "id": "L34_être_sur_un_réseau_socia",
  "lesson": 34,
  "fr": "être sur un réseau social",
  "zh": "在某個社群網路上",
  "note": ""
 },
 {
  "id": "L34_les_fausses_nouvelles_le",
  "lesson": 34,
  "fr": "les fausses nouvelles, les infox",
  "zh": "假新聞",
  "note": "見課文E"
 },
 {
  "id": "L34_ouvrir_un_compte_sur",
  "lesson": 34,
  "fr": "ouvrir un compte sur",
  "zh": "在…開帳號",
  "note": "🎙 compte＝account（回鍋第33課 chaîne vs compte）"
 },
 {
  "id": "L34_s_inscrire_sur_un_réseau",
  "lesson": 34,
  "fr": "s'inscrire sur un réseau social",
  "zh": "註冊社群網路",
  "note": "🎙 register／subscribe"
 },
 {
  "id": "L34_fermer_son_compte_sur",
  "lesson": 34,
  "fr": "fermer son compte sur",
  "zh": "關掉帳號",
  "note": "≠ ouvrir un compte"
 },
 {
  "id": "L34_quitter_un_réseau_social",
  "lesson": 34,
  "fr": "quitter un réseau social",
  "zh": "離開某個社群網路",
  "note": "≠ s'inscrire"
 },
 {
  "id": "L34_poster_des_photos",
  "lesson": 34,
  "fr": "poster des photos",
  "zh": "貼照片",
  "note": ""
 },
 {
  "id": "L34_regarder_une_vidéo",
  "lesson": 34,
  "fr": "regarder une vidéo",
  "zh": "看影片",
  "note": ""
 },
 {
  "id": "L34_suivre_quelqu_un_sur_un",
  "lesson": 34,
  "fr": "suivre quelqu'un sur un réseau",
  "zh": "在網路上追蹤某人",
  "note": "🎙 老師：Je suis Mbappé.＝我追蹤 Mbappé（suivre 的 je suis，跟 être 同形）"
 },
 {
  "id": "L34_diffuser_une_information",
  "lesson": 34,
  "fr": "diffuser une information",
  "zh": "散播資訊",
  "note": "🎙 diffuser＝to spread（上一課學過 la diffusion）"
 },
 {
  "id": "L34_un_outil_un_moyen_de_com",
  "lesson": 34,
  "fr": "un outil, un moyen de communication",
  "zh": "溝通的工具、方式",
  "note": "🎙 a tool, a way"
 },
 {
  "id": "L34_sensibiliser_un_public",
  "lesson": 34,
  "fr": "sensibiliser un public",
  "zh": "讓大眾意識到（某個問題）",
  "note": "sensibiliser qn à qch"
 },
 {
  "id": "L34_transmettre_des_connaiss",
  "lesson": 34,
  "fr": "transmettre des connaissances",
  "zh": "傳遞知識",
  "note": "🎙 老師：transmettre＝把資訊、知識分享出去"
 },
 {
  "id": "L34_la_radio_en_direct_ou_en",
  "lesson": 34,
  "fr": "la radio (en direct ou en podcast)",
  "zh": "廣播（直播或 podcast）",
  "note": "91 %"
 },
 {
  "id": "L34_la_musique_personnelle",
  "lesson": 34,
  "fr": "la musique personnelle",
  "zh": "自己的音樂",
  "note": "58 %"
 },
 {
  "id": "L34_la_musique_en_vidéo",
  "lesson": 34,
  "fr": "la musique en vidéo",
  "zh": "影片裡的音樂",
  "note": "46 %"
 },
 {
  "id": "L34_la_musique_en_streaming",
  "lesson": 34,
  "fr": "la musique en streaming",
  "zh": "串流音樂",
  "note": "41 %"
 },
 {
  "id": "L34_les_podcasts_natifs",
  "lesson": 34,
  "fr": "les podcasts natifs",
  "zh": "原生 podcast",
  "note": "10 %。🎙 老師：natif＝只做成 podcast、沒在廣播播過的；另一種是先在廣播播、再放上網"
 },
 {
  "id": "L34_les_livres_audios",
  "lesson": 34,
  "fr": "les livres audios",
  "zh": "有聲書",
  "note": "4 %"
 },
 {
  "id": "L34_un_support",
  "lesson": 34,
  "fr": "un support",
  "zh": "載體、平台",
  "note": "🎙 老師：une plateforme；廣播、podcast、書都是 supports"
 },
 {
  "id": "L34_la_structure_métallique",
  "lesson": 34,
  "fr": "la structure métallique",
  "zh": "金屬結構",
  "note": "🎙 老師：他很會用金屬蓋東西，艾菲爾鐵塔的交叉設計也是"
 },
 {
  "id": "L34_un_amour_de_jeunesse",
  "lesson": 34,
  "fr": "un amour de jeunesse",
  "zh": "年輕時的戀人",
  "note": "🎙 la jeunesse＝青春（youth）"
 },
 {
  "id": "L34_l_exposition_universelle",
  "lesson": 34,
  "fr": "l'exposition universelle (f.)",
  "zh": "萬國博覽會",
  "note": "🎙 很多國家集中在一起展示自己能做什麼，現在還有（Owen：萬博）"
 },
 {
  "id": "L34_à_l_époque",
  "lesson": 34,
  "fr": "à l'époque",
  "zh": "在當時",
  "note": "🎙 老師：l'époque 單說是「那個時代」；à l'époque＝在那時候（我小時候那時…）"
 },
 {
  "id": "L34_le_projet",
  "lesson": 34,
  "fr": "le projet",
  "zh": "計畫、構想",
  "note": "le projet de la tour Eiffel est né"
 },
 {
  "id": "L34_se_concrétiser",
  "lesson": 34,
  "fr": "se concrétiser",
  "zh": "實現、成形",
  "note": "🎙 老師：從構想到完成（finaliser）"
 },
 {
  "id": "L34_le_scénario",
  "lesson": 34,
  "fr": "le scénario",
  "zh": "劇本、情節",
  "note": "le scénario est mauvais"
 },
 {
  "id": "L34_prendre_trop_de_place",
  "lesson": 34,
  "fr": "prendre trop de place",
  "zh": "佔太多份量",
  "note": "🎙 老師：原本是空間（書佔太多位置），也能用在電影、生活：J'ai arrêté de travailler parce que ça prenait trop de place dans ma vie."
 },
 {
  "id": "L34_pas_du_tout",
  "lesson": 34,
  "fr": "pas du tout",
  "zh": "一點也不",
  "note": "Je n'ai pas du tout aimé."
 },
 {
  "id": "L34_ennuyeux_ennuyeuse",
  "lesson": 34,
  "fr": "ennuyeux, ennuyeuse",
  "zh": "無聊的",
  "note": "見發音警報"
 },
 {
  "id": "L34_un_film_grand_public",
  "lesson": 34,
  "fr": "un film grand public",
  "zh": "大眾電影",
  "note": "老少咸宜、給一般觀眾看的"
 },
 {
  "id": "L34_pour_une_fois",
  "lesson": 34,
  "fr": "pour une fois",
  "zh": "難得一次",
  "note": "🎙 老師：電影主角很少是工程師"
 },
 {
  "id": "L34_un_écrivain",
  "lesson": 34,
  "fr": "un écrivain",
  "zh": "作家",
  "note": "🎙 writer"
 },
 {
  "id": "L34_un_ingénieur",
  "lesson": 34,
  "fr": "un ingénieur",
  "zh": "工程師",
  "note": ""
 },
 {
  "id": "L34_nul_nulle",
  "lesson": 34,
  "fr": "nul, nulle",
  "zh": "很爛的、零分的",
  "note": "🎙 老師：un match nul＝平手（沒有贏家）"
 },
 {
  "id": "L35_Je_voudrais_emprunter_pl",
  "lesson": 35,
  "fr": "Je voudrais emprunter plus de livres à la bibliothèque.",
  "zh": "我想去圖書館借更多書。",
  "note": "課本原句。⭐ 本課主文法 conditionnel（je voudrais＝委婉的「我想要」）"
 },
 {
  "id": "L35_J_aimerais_arrêter_d_ach",
  "lesson": 35,
  "fr": "J'aimerais arrêter d'acheter du matériel de sport.",
  "zh": "我想（希望能）不要再買運動器材了。",
  "note": "課本原句。⭐ arrêter de ＋ 原形"
 },
 {
  "id": "L35_J_espère_que_je_vais_app",
  "lesson": 35,
  "fr": "J'espère que je vais apprendre à résister !",
  "zh": "希望我能學會忍住！",
  "note": "課本原句。⭐ apprendre à ＋ 原形"
 },
 {
  "id": "L35_J_ai_envie_d_essayer_ce",
  "lesson": 35,
  "fr": "J'ai envie d'essayer ce défi.",
  "zh": "我想試試這個挑戰。",
  "note": "留言（Renato）。⭐ avoir envie de ＋ 原形＝想要"
 },
 {
  "id": "L35_Tu_pourrais_me_donner_pl",
  "lesson": 35,
  "fr": "Tu pourrais me donner plus d'informations s'il te plaît ?",
  "zh": "你可以給我多一點資訊嗎？",
  "note": "留言（Renato）。⭐⭐ 課本指定：這句是 conditionnel 的「禮貌請求」"
 },
 {
  "id": "L35_Tu_as_pensé_à_la_locatio",
  "lesson": 35,
  "fr": "Tu as pensé à la location ?",
  "zh": "你想過用租的嗎？",
  "note": "留言（Jo）。⭐ penser à qch"
 },
 {
  "id": "L35_C_est_un_bon_moyen_d_éco",
  "lesson": 35,
  "fr": "C'est un bon moyen d'économiser.",
  "zh": "這是省錢的好方法。",
  "note": "留言（Jo）。⭐ un bon moyen de ＋ 原形"
 },
 {
  "id": "L35_Ça_te_dirait_d_en_discut",
  "lesson": 35,
  "fr": "Ça te dirait d'en discuter ?",
  "zh": "你想聊聊這件事嗎？",
  "note": "留言（Sam）。⭐⭐ 課本指定：這句是 conditionnel 的「提議」。en＝de ça"
 },
 {
  "id": "L35_Est_ce_que_vous_auriez_d",
  "lesson": 35,
  "fr": "Est-ce que vous auriez des conseils à me donner ?",
  "zh": "您們有沒有什麼建議可以給我？",
  "note": "課本原句。⭐⭐ 🎙 老師：正式一點會寫成 Auriez-vous des conseils à me donner ?（倒裝，不用 est-ce que），她覺得比較好聽；est-ce que 是口語，也可以用"
 },
 {
  "id": "L35_C_est_mieux_de_porter_le",
  "lesson": 35,
  "fr": "C'est mieux de porter les vêtements pour les photographier.",
  "zh": "把衣服穿在身上拍比較好。",
  "note": "課本原句。⭐ 建議句型②"
 },
 {
  "id": "L35_Tu_devrais_les_refaire",
  "lesson": 35,
  "fr": "Tu devrais les refaire !",
  "zh": "你應該重拍！",
  "note": "課本原句。⭐⭐ 課本指定：這句是 conditionnel 的「建議」"
 },
 {
  "id": "L35_Je_te_conseille_de_les_p",
  "lesson": 35,
  "fr": "Je te conseille de les prendre vers midi.",
  "zh": "我建議你中午前後拍。",
  "note": "課本原句。⭐ 建議句型④"
 },
 {
  "id": "L35_Tu_pourrais_lire_ce_livr",
  "lesson": 35,
  "fr": "Tu pourrais lire ce livre.",
  "zh": "你可以讀讀這本書。",
  "note": "課本原句。⭐ 建議句型⑤（conditionnel）"
 },
 {
  "id": "L35_Je_voudrais_un_café",
  "lesson": 35,
  "fr": "Je voudrais un café.",
  "zh": "我想要一杯咖啡。",
  "note": "課本 Remarques。⭐⭐ 老師：最該整塊背起來的一句"
 },
 {
  "id": "L35_On_pourrait_aller_au_cin",
  "lesson": 35,
  "fr": "On pourrait aller au cinéma ce week-end !",
  "zh": "我們這週末可以去看電影啊！",
  "note": "課本 Remarques。⭐ pouvoir 的 conditionnel 也能提議，不只是「可以嗎」"
 },
 {
  "id": "L35_Tu_devrais_dépenser_moin",
  "lesson": 35,
  "fr": "Tu devrais dépenser moins d'argent.",
  "zh": "你應該少花點錢。",
  "note": "課本 Production orale 例句（回以建議）。⭐ 這組「願望→建議」就是 p.128 練習5 的模型"
 },
 {
  "id": "L35_Tu_devrais_te_coucher_pl",
  "lesson": 35,
  "fr": "Tu devrais te coucher plus tôt.",
  "zh": "你應該早點睡。",
  "note": "🎙 老師回他的建議。se coucher＝上床睡覺"
 },
 {
  "id": "L35_On_pourrait_louer_une_vo",
  "lesson": 35,
  "fr": "On pourrait louer une voiture ce week-end !",
  "zh": "我們這週末可以租一台車！",
  "note": "Entraînement 1c ✅ 答對（⭐ 又是 on pourrait 的提議）"
 },
 {
  "id": "L35_Vends_vélo_d_occasion_ac",
  "lesson": 35,
  "fr": "Vends vélo d'occasion, acheté neuf il y a six mois.",
  "zh": "出售二手腳踏車，六個月前買的新車。",
  "note": "Entraînement 2 ✅ 答對。⭐ 廣告體：動詞直接開頭、不寫主詞"
 },
 {
  "id": "L35_Une_utilisatrice_va_plus",
  "lesson": 35,
  "fr": "Une utilisatrice va plusieurs fois sur un site Internet.",
  "zh": "使用者會一再造訪同一個網站。",
  "note": "Entraînement 4。🎙 老師：像「我是 Netflix 的 utilisateur」＝我常用它"
 },
 {
  "id": "L35_Elles_cuisinent_en_écout",
  "lesson": 35,
  "fr": "Elles cuisinent en écoutant de la musique.",
  "zh": "她們一邊聽音樂一邊做菜。",
  "note": "課本原句。⭐⭐ 本課主文法 gérondif 的課本暖身句 a"
 },
 {
  "id": "L35_Je_fais_du_jardinage_en",
  "lesson": 35,
  "fr": "Je fais du jardinage en lui parlant.",
  "zh": "我一邊跟他講話一邊做園藝。",
  "note": "課本 Remarques。⭐ 代名詞夾在 en 和動詞中間"
 },
 {
  "id": "L35_Je_regarde_des_blogs_cré",
  "lesson": 35,
  "fr": "Je regarde des blogs créatifs en buvant un café.",
  "zh": "我一邊喝咖啡一邊看手作部落格。",
  "note": "Entraînement 3e ✅ 答對。⭐ boire → nous buvons → en buvant"
 },
 {
  "id": "L35_Elle_achète_des_vêtement",
  "lesson": 35,
  "fr": "Elle achète des vêtements toutes les semaines.",
  "zh": "她每個禮拜都買衣服。",
  "note": "🎙 老師的例子（她朋友每週去 Zara，買了卻不穿又丟掉）"
 },
 {
  "id": "L35_J_ai_beaucoup_de_travail",
  "lesson": 35,
  "fr": "J'ai beaucoup de travail toute la semaine.",
  "zh": "我整個星期都很多工作。",
  "note": "🎙 老師的對照例句"
 },
 {
  "id": "L35_C_est_fait",
  "lesson": 35,
  "fr": "C'est fait.",
  "zh": "做好了。",
  "note": "🎙 老師：可以直接這樣回答「那件事做了嗎？」"
 },
 {
  "id": "L35_C_est_à_faire",
  "lesson": 35,
  "fr": "C'est à faire.",
  "zh": "還沒做，要做。",
  "note": "🎙 老師：à ＋ 原形＝待辦"
 },
 {
  "id": "L35_Toi_tu_sors_les_poubelle",
  "lesson": 35,
  "fr": "Toi, tu sors les poubelles.",
  "zh": "你負責倒垃圾。",
  "note": "⭐ sortir les poubelles＝倒垃圾（也可以說 jeter les poubelles）"
 },
 {
  "id": "L35_Tu_fais_quoi_Je_bouquine",
  "lesson": 35,
  "fr": "Tu fais quoi ? — Je bouquine.",
  "zh": "你在幹嘛？——我在看書。",
  "note": "⭐ 口語。bouquiner 來自英文 book"
 },
 {
  "id": "L35_Consommer_ce_n_est_pas_s",
  "lesson": 35,
  "fr": "Consommer, ce n'est pas seulement manger.",
  "zh": "消費不只是「吃」。",
  "note": "❓ 當堂以為 consommer＝eating。🎙 老師：吃的、用的、買的都算，連 consommer l'air 都說得通"
 },
 {
  "id": "L35_un_mouchoir_en_tissu",
  "lesson": 35,
  "fr": "un mouchoir en tissu",
  "zh": "布做的手帕",
  "note": "⚠️ 假朋友：tissu＝布料 fabric，⛔ 不是英文的 tissue（面紙）"
 },
 {
  "id": "L35_C_est_un_défi_écologique",
  "lesson": 35,
  "fr": "C'est un défi écologique, économique et stimulant !",
  "zh": "這是個對環境好、對荷包好、又很有意思的挑戰！",
  "note": "❓ 當堂不確定 stimulant。🎙 老師：這裡就是「有趣、會讓你動腦」（stimuler le cerveau），不是中文的「刺激」"
 },
 {
  "id": "L35_Auriez_vous_des_conseils",
  "lesson": 35,
  "fr": "Auriez-vous des conseils à me donner ?",
  "zh": "您有什麼建議可以給我嗎？",
  "note": "🎉 亮點：Owen 主動問「沒有 est-ce que 也可以嗎？」——語感正確。🎙 老師確認可以，而且倒裝這樣更正式也更好聽，est-ce que 是口語"
 },
 {
  "id": "L35_un_emprunt_immobilier",
  "lesson": 35,
  "fr": "un emprunt immobilier",
  "zh": "房屋貸款",
  "note": "🎉 亮點：聽懂老師的字源解釋並接上——immobilier ← immobile（不能移動的）→ 房地產"
 },
 {
  "id": "L35_consommer",
  "lesson": 35,
  "fr": "consommer",
  "zh": "消費、消耗",
  "note": "⚠️ 🎙 Owen 當堂以為是「吃」。老師：consommer c'est pas que « eating »——吃的、用的、買的都算，連空氣都可以說 consommer l'air"
 },
 {
  "id": "L35_un_souhait",
  "lesson": 35,
  "fr": "un souhait",
  "zh": "願望",
  "note": "動詞是 souhaiter。🎙 老師另一個高頻用法：Je te souhaite un joyeux anniversaire.（祝你生日快樂）"
 },
 {
  "id": "L35_un_défi",
  "lesson": 35,
  "fr": "un défi",
  "zh": "挑戰",
  "note": "le défi « Rien de neuf »"
 },
 {
  "id": "L35_neuf_neuve",
  "lesson": 35,
  "fr": "neuf, neuve",
  "zh": "全新的",
  "note": "⭐ 回鍋：Quoi de neuf ?＝有什麼新鮮事（第1課寒暄）→ Rien de neuf＝沒什麼新的。⚠️ 跟數字 neuf（9）同形"
 },
 {
  "id": "L35_une_occasion",
  "lesson": 35,
  "fr": "une occasion",
  "zh": "① 二手品 ② 機會",
  "note": "⚠️ 一詞兩義。🎙 老師：une occasion 也可以是 an opportunity → 後面 p.127 的書名 Je saute sur l'occasion（我抓住機會）"
 },
 {
  "id": "L35_emprunter",
  "lesson": 35,
  "fr": "emprunter",
  "zh": "借（借進來）",
  "note": "emprunter un livre à la bibliothèque。🎙 老師延伸：跟銀行借錢買房＝faire un emprunt immobilier（immobilier＝不動產，因為房子 immobile 不能移動）"
 },
 {
  "id": "L35_relire",
  "lesson": 35,
  "fr": "relire",
  "zh": "重讀、再讀一次",
  "note": "re-＋lire。課本：je ne les relis pas（我不會再讀第二次）"
 },
 {
  "id": "L35_une_étagère",
  "lesson": 35,
  "fr": "une étagère",
  "zh": "層架、書架",
  "note": "ils restent sur une étagère（書就一直擺在架上）"
 },
 {
  "id": "L35_le_matériel_de_sport",
  "lesson": 35,
  "fr": "le matériel de sport",
  "zh": "運動器材",
  "note": "🎙 老師的例子：想打網球就買球拍，結果後來沒在打"
 },
 {
  "id": "L35_dépenser",
  "lesson": 35,
  "fr": "dépenser",
  "zh": "花（錢）",
  "note": "🎙 spend。je dépense trop d'argent pour mes loisirs"
 },
 {
  "id": "L35_les_loisirs_m",
  "lesson": 35,
  "fr": "les loisirs (m.)",
  "zh": "休閒、興趣",
  "note": "回鍋。後面 p.129 有 les loisirs créatifs（手作類休閒）"
 },
 {
  "id": "L35_être_attiré_e_par",
  "lesson": 35,
  "fr": "être attiré(e) par",
  "zh": "被…吸引",
  "note": "je suis toujours attirée par les soldes"
 },
 {
  "id": "L35_les_soldes_m",
  "lesson": 35,
  "fr": "les soldes (m.)",
  "zh": "折扣季、特價品",
  "note": "法國一年兩次的官方打折期"
 },
 {
  "id": "L35_en_promotion",
  "lesson": 35,
  "fr": "en promotion",
  "zh": "特價中",
  "note": "🎙 老師：en promotion 的東西還是 neuf，只是比較便宜——跟 d'occasion 不一樣"
 },
 {
  "id": "L35_résister",
  "lesson": 35,
  "fr": "résister",
  "zh": "抵抗、忍住",
  "note": "J'espère que je vais apprendre à résister !"
 },
 {
  "id": "L35_réduire",
  "lesson": 35,
  "fr": "réduire",
  "zh": "減少",
  "note": "réduire au maximum ses achats"
 },
 {
  "id": "L35_au_maximum",
  "lesson": 35,
  "fr": "au maximum",
  "zh": "盡最大可能",
  "note": "⚠️ 🎙 Owen 問「為什麼不是說完全不買？」老師：réduire au maximum ＝盡量減少，還是可以買一點，不是 zéro"
 },
 {
  "id": "L35_concerner",
  "lesson": 35,
  "fr": "concerner",
  "zh": "涉及、跟…有關",
  "note": "Ça ne concerne pas l'alimentation.（不包含食品）"
 },
 {
  "id": "L35_une_alternative_à",
  "lesson": 35,
  "fr": "une alternative (à)",
  "zh": "替代方案",
  "note": "des alternatives au neuf（新品以外的選擇）"
 },
 {
  "id": "L35_un_don",
  "lesson": 35,
  "fr": "un don",
  "zh": "捐贈",
  "note": "🎙 來自 donner。faire un don＝捐款（常用於慈善 pour une association / une charité）"
 },
 {
  "id": "L35_le_partage",
  "lesson": 35,
  "fr": "le partage",
  "zh": "分享、共享",
  "note": "動詞 partager。⚠️ 🎙 Owen 當堂問「分享也是丟掉的意思嗎？」老師：不是，partager 是兩個人一起用（例如一起買、你用完他用）"
 },
 {
  "id": "L35_stimulant_stimulante",
  "lesson": 35,
  "fr": "stimulant, stimulante",
  "zh": "有意思的、能激發人的",
  "note": "🎙 老師：這裡不是「刺激」，就是「很有趣、會讓你動腦」——stimuler le cerveau（刺激大腦）"
 },
 {
  "id": "L35_une_tente",
  "lesson": 35,
  "fr": "une tente",
  "zh": "帳篷",
  "note": "露營用。vélos, tentes, kayaks"
 },
 {
  "id": "L35_gratuit_gratuite",
  "lesson": 35,
  "fr": "gratuit, gratuite",
  "zh": "免費的",
  "note": "un produit acheté = un produit gratuit（買一送一）"
 },
 {
  "id": "L35_bouquiner",
  "lesson": 35,
  "fr": "bouquiner",
  "zh": "看書（口語）",
  "note": "🎙 老師：來自英文 book，改成法文的樣子。Tu fais quoi ? — Je bouquine.（留言者的帳號就叫 Pat_bouquine）"
 },
 {
  "id": "L35_sans_succès",
  "lesson": 35,
  "fr": "sans succès",
  "zh": "沒有成功、徒勞",
  "note": "J'essaie de vendre... mais sans succès"
 },
 {
  "id": "L35_préciser",
  "lesson": 35,
  "fr": "préciser",
  "zh": "說清楚、註明",
  "note": "Il faut préciser la marque."
 },
 {
  "id": "L35_la_taille",
  "lesson": 35,
  "fr": "la taille",
  "zh": "尺寸",
  "note": "回鍋（原本是「身高」）。taille adulte＝成人尺寸"
 },
 {
  "id": "L35_des_trucs_m",
  "lesson": 35,
  "fr": "des trucs (m.)",
  "zh": "訣竅、小撇步（口語）",
  "note": "il y a quelques trucs pour..."
 },
 {
  "id": "L35_mettre_en_valeur",
  "lesson": 35,
  "fr": "mettre en valeur",
  "zh": "突顯、讓它看起來更好",
  "note": "🎙 老師：to make it stand out。也可以說 je me mets en valeur（把自己打扮得更好看）"
 },
 {
  "id": "L35_photographier",
  "lesson": 35,
  "fr": "photographier",
  "zh": "拍照",
  "note": "c'est mieux de porter les vêtements pour les photographier"
 },
 {
  "id": "L35_génial_géniale",
  "lesson": 35,
  "fr": "génial, géniale",
  "zh": "很棒的",
  "note": "mes photos ne sont pas géniales＝我的照片不怎麼樣（委婉的「很爛」）"
 },
 {
  "id": "L35_refaire",
  "lesson": 35,
  "fr": "refaire",
  "zh": "重做",
  "note": "re-＋faire。Tu devrais les refaire !"
 },
 {
  "id": "L35_la_lumière",
  "lesson": 35,
  "fr": "la lumière",
  "zh": "光線",
  "note": "pour avoir une belle lumière"
 },
 {
  "id": "L35_vers_midi",
  "lesson": 35,
  "fr": "vers midi",
  "zh": "中午前後",
  "note": "vers＝大約（時間）"
 },
 {
  "id": "L35_sauter_sur_l_occasion",
  "lesson": 35,
  "fr": "sauter sur l'occasion",
  "zh": "抓住機會",
  "note": "🎙 老師：sauter＝跳，「跳上這個機會」＝grab the opportunity。書名 Je saute sur l'occasion"
 },
 {
  "id": "L35_négocier",
  "lesson": 35,
  "fr": "négocier",
  "zh": "議價、談判",
  "note": "詞彙頁也有。Le prix n'est pas fixe, tu peux le négocier."
 },
 {
  "id": "L35_un_article",
  "lesson": 35,
  "fr": "un article",
  "zh": "① 商品 ② 文章",
  "note": "pour le même article（同一件商品）"
 },
 {
  "id": "L35_un_acheteur_une_acheteus",
  "lesson": 35,
  "fr": "un acheteur, une acheteuse",
  "zh": "買家",
  "note": "les acheteurs paieront toujours le minimum"
 },
 {
  "id": "L35_modifier",
  "lesson": 35,
  "fr": "modifier",
  "zh": "修改",
  "note": "J'ai modifié mon annonce."
 },
 {
  "id": "L35_acheter",
  "lesson": 35,
  "fr": "acheter",
  "zh": "買",
  "note": "回鍋"
 },
 {
  "id": "L35_l_argent_m",
  "lesson": 35,
  "fr": "l'argent (m.)",
  "zh": "錢",
  "note": "⚠️ 也是「銀」"
 },
 {
  "id": "L35_donner",
  "lesson": 35,
  "fr": "donner",
  "zh": "給、送出",
  "note": "→ un don（捐贈）"
 },
 {
  "id": "L35_économiser",
  "lesson": 35,
  "fr": "économiser",
  "zh": "存錢、省錢",
  "note": "Nous devons économiser pour partir en voyage."
 },
 {
  "id": "L35_jeter",
  "lesson": 35,
  "fr": "jeter",
  "zh": "丟掉",
  "note": "🎙 老師：jeter＝throw，arrêter de jeter＝不要再亂丟。jeter／sortir les poubelles＝倒垃圾"
 },
 {
  "id": "L35_louer",
  "lesson": 35,
  "fr": "louer",
  "zh": "租（借或出租都用它）",
  "note": "→ la location。⚠️ 假朋友，⛔ 不是「地點」"
 },
 {
  "id": "L35_partager",
  "lesson": 35,
  "fr": "partager",
  "zh": "分享、共用",
  "note": "⚠️ 不是「丟掉」（Owen 當堂問過）"
 },
 {
  "id": "L35_payer",
  "lesson": 35,
  "fr": "payer",
  "zh": "付錢",
  "note": "payer par carte bancaire／en espèces"
 },
 {
  "id": "L35_vendre",
  "lesson": 35,
  "fr": "vendre",
  "zh": "賣",
  "note": "→ un vendeur"
 },
 {
  "id": "L35_cher_chère",
  "lesson": 35,
  "fr": "cher, chère",
  "zh": "貴的",
  "note": "回鍋（也是「親愛的」）"
 },
 {
  "id": "L35_la_couleur",
  "lesson": 35,
  "fr": "la couleur",
  "zh": "顏色",
  "note": "couleur noire"
 },
 {
  "id": "L35_neuf_d_occasion",
  "lesson": 35,
  "fr": "neuf ≠ d'occasion",
  "zh": "全新 ≠ 二手",
  "note": "⭐ 本課核心對比"
 },
 {
  "id": "L35_l_acheteur",
  "lesson": 35,
  "fr": "l'acheteur",
  "zh": "買家（-eur → -euse）",
  "note": "l'acheteuse"
 },
 {
  "id": "L35_l_alimentation_f",
  "lesson": 35,
  "fr": "l'alimentation (f.)",
  "zh": "食品",
  "note": "⚠️ 「Rien de neuf」挑戰不包含它"
 },
 {
  "id": "L35_l_électroménager_m",
  "lesson": 35,
  "fr": "l'électroménager (m.)",
  "zh": "家電",
  "note": "🎙 老師：家裡所有用電的東西（洗衣機、冰箱）——偏清潔與烹飪"
 },
 {
  "id": "L35_le_meuble",
  "lesson": 35,
  "fr": "le meuble",
  "zh": "家具",
  "note": "椅子、桌子"
 },
 {
  "id": "L35_le_multimédia",
  "lesson": 35,
  "fr": "le multimédia",
  "zh": "3C、影音",
  "note": "🎙 老師：電視、電腦這種偏娛樂的，跟 électroménager 分開"
 },
 {
  "id": "L35_le_produit_de_beauté",
  "lesson": 35,
  "fr": "le produit de beauté",
  "zh": "美妝品",
  "note": "⚠️ 挑戰也不包含它"
 },
 {
  "id": "L35_le_vêtement",
  "lesson": 35,
  "fr": "le vêtement",
  "zh": "衣服",
  "note": ""
 },
 {
  "id": "L35_une_souris",
  "lesson": 35,
  "fr": "une souris",
  "zh": "滑鼠",
  "note": "本義是「老鼠」，跟英文一樣的比喻"
 },
 {
  "id": "L35_un_clavier",
  "lesson": 35,
  "fr": "un clavier",
  "zh": "鍵盤",
  "note": ""
 },
 {
  "id": "L35_un_écran",
  "lesson": 35,
  "fr": "un écran",
  "zh": "螢幕",
  "note": "回鍋"
 },
 {
  "id": "L35_une_tour",
  "lesson": 35,
  "fr": "une tour",
  "zh": "主機（直立式）",
  "note": "🎙 老師：就像「塔」一樣"
 },
 {
  "id": "L35_le_fait_maison",
  "lesson": 35,
  "fr": "le fait maison",
  "zh": "自己動手做",
  "note": "⭐ 🎙 老師＝英文 DIY。Owen 在課本上就寫了 DIY"
 },
 {
  "id": "L35_une_tendance",
  "lesson": 35,
  "fr": "une tendance",
  "zh": "趨勢、流行",
  "note": "標題 c'est tendance＝這很流行"
 },
 {
  "id": "L35_les_activités_créatives",
  "lesson": 35,
  "fr": "les activités créatives",
  "zh": "手作／創作活動",
  "note": "也說 les loisirs créatifs"
 },
 {
  "id": "L35_le_jardinage",
  "lesson": 35,
  "fr": "le jardinage",
  "zh": "園藝",
  "note": "← jardin"
 },
 {
  "id": "L35_le_bricolage",
  "lesson": 35,
  "fr": "le bricolage",
  "zh": "修修補補、DIY 木工",
  "note": "🎙 老師：家裡修東西、做東西那種；動詞 bricoler"
 },
 {
  "id": "L35_la_décoration_d_intérieu",
  "lesson": 35,
  "fr": "la décoration d'intérieur",
  "zh": "室內裝潢",
  "note": ""
 },
 {
  "id": "L35_la_mécanique",
  "lesson": 35,
  "fr": "la mécanique",
  "zh": "機械（修車）",
  "note": "faire de la mécanique"
 },
 {
  "id": "L35_par_plaisir",
  "lesson": 35,
  "fr": "par plaisir",
  "zh": "出於興趣、因為喜歡",
  "note": "⚠️ 🎙 Owen 問「為什麼用 par？」老師：par ＋ 原因（par plaisir＝因為快樂而做），跟 par semaine（每週）的 par 不同用法"
 },
 {
  "id": "L35_tricoter",
  "lesson": 35,
  "fr": "tricoter",
  "zh": "織毛線",
  "note": "名詞 le tricot。⚠️ 跟 la couture（縫紉）不同"
 },
 {
  "id": "L35_se_détendre",
  "lesson": 35,
  "fr": "se détendre",
  "zh": "放鬆",
  "note": "elles se détendent"
 },
 {
  "id": "L35_cassé_cassée",
  "lesson": 35,
  "fr": "cassé, cassée",
  "zh": "壞掉的",
  "note": "← casser"
 },
 {
  "id": "L35_la_planète",
  "lesson": 35,
  "fr": "la planète",
  "zh": "地球",
  "note": "meilleure pour la planète"
 },
 {
  "id": "L35_s_échanger",
  "lesson": 35,
  "fr": "s'échanger",
  "zh": "互相交換",
  "note": "s'échanger des idées"
 },
 {
  "id": "L35_un_tutoriel",
  "lesson": 35,
  "fr": "un tutoriel",
  "zh": "教學（影片／文章）",
  "note": "🎙 老師：跟 tutor 同源＝帶著你學的人"
 },
 {
  "id": "L35_une_mercerie",
  "lesson": 35,
  "fr": "une mercerie",
  "zh": "手工藝材料店",
  "note": "🎙 老師：店是 mercerie、人是 mercier——跟 boulangerie／boulanger 同一個規律。可以買材料自己修，也可以請老闆幫你改（衣服太大改小）"
 },
 {
  "id": "L35_la_couture",
  "lesson": 35,
  "fr": "la couture",
  "zh": "縫紉",
  "note": "faire de la couture"
 },
 {
  "id": "L35_un_atelier",
  "lesson": 35,
  "fr": "un atelier",
  "zh": "工作坊、工作室",
  "note": "🎙 老師：付錢去學做某樣東西的課；也指「做東西的工作間」"
 },
 {
  "id": "L35_un_mouchoir",
  "lesson": 35,
  "fr": "un mouchoir",
  "zh": "手帕",
  "note": "🎙 ← moucher（擤鼻涕）"
 },
 {
  "id": "L35_en_tissu",
  "lesson": 35,
  "fr": "en tissu",
  "zh": "布做的",
  "note": "⚠️⚠️ tissu＝布料 fabric，⛔ 不是英文的 tissue（面紙）。en ＋ 材質＝用…做的"
 },
 {
  "id": "L35_une_écharpe_en_laine",
  "lesson": 35,
  "fr": "une écharpe en laine",
  "zh": "羊毛圍巾",
  "note": "laine＝羊毛"
 },
 {
  "id": "L35_un_kit",
  "lesson": 35,
  "fr": "un kit",
  "zh": "材料包",
  "note": "vendre des kits pour fabriquer ses repas"
 },
 {
  "id": "L35_les_produits_ménagers",
  "lesson": 35,
  "fr": "les produits ménagers",
  "zh": "家用清潔用品",
  "note": "← ménage（家務）"
 },
 {
  "id": "L35_être",
  "lesson": 35,
  "fr": "être",
  "zh": "⚠️ 不規則",
  "note": "en étant"
 },
 {
  "id": "L35_avoir",
  "lesson": 35,
  "fr": "avoir",
  "zh": "⚠️ 不規則",
  "note": "en ayant"
 },
 {
  "id": "L35_savoir",
  "lesson": 35,
  "fr": "savoir",
  "zh": "⚠️ 不規則",
  "note": "en sachant"
 },
 {
  "id": "L36_Pourriez_vous_m_explique",
  "lesson": 36,
  "fr": "Pourriez-vous m'expliquer comment faire ?",
  "zh": "您能告訴我要怎麼做嗎？",
  "note": "⭐ 課本「demander un service」框。倒裝＋conditionnel＝寫信最正式的請求"
 },
 {
  "id": "L36_J_ai_besoin_d_aide_en_al",
  "lesson": 36,
  "fr": "J'ai besoin d'aide en allemand.",
  "zh": "我需要德文方面的幫忙。",
  "note": "⭐ 課本「demander un service」框"
 },
 {
  "id": "L36_Je_cherche_donc_quelqu_u",
  "lesson": 36,
  "fr": "Je cherche donc quelqu'un avec qui pratiquer cette langue.",
  "zh": "所以我在找人跟我練這個語言。",
  "note": "⭐ 課本「demander un service」框。avec qui＋原形"
 },
 {
  "id": "L36_Je_souhaiterais_échanger",
  "lesson": 36,
  "fr": "Je souhaiterais échanger des services.",
  "zh": "我想交換服務。",
  "note": "⭐ 課本「proposer un service」框"
 },
 {
  "id": "L36_J_attends_votre_réponse",
  "lesson": 36,
  "fr": "J'attends votre réponse avec impatience.",
  "zh": "期待您的回覆。",
  "note": "⭐ 課本原句。🎙 老師：email 永遠要很客氣"
 },
 {
  "id": "L36_On_échangerait_nos_vêtem",
  "lesson": 36,
  "fr": "On échangerait nos vêtements.",
  "zh": "我們會交換衣服。",
  "note": "課本練習2b。🎙 老師：字尾想成 imparfait"
 },
 {
  "id": "L36_Vous_devriez_essayer_le",
  "lesson": 36,
  "fr": "Vous devriez essayer le troc, c'est très bien !",
  "zh": "你們應該試試以物易物，很不錯！",
  "note": "課本練習1a。devoir → devr-。🎙 老師：給人建議時很好用"
 },
 {
  "id": "L36_On_pourrait_proposer_nos",
  "lesson": 36,
  "fr": "On pourrait proposer nos services dans une accorderie !",
  "zh": "我們可以去 accorderie 提供服務啊！",
  "note": "課本練習1c。⭐ 產出型三個之一：on pourrait＝提議"
 },
 {
  "id": "L36_Tu_m_aiderais_à_réparer",
  "lesson": 36,
  "fr": "Tu m'aiderais à réparer ma voiture, s'il te plaît ?",
  "zh": "你可以幫我修車嗎？",
  "note": "課本練習1e。⭐ 🎙 老師：tu m'aideras（futur）聽起來像在逼對方；tu m'aiderais 比較客氣，對方比較會答應"
 },
 {
  "id": "L36_Elle_a_décoré_sa_maison",
  "lesson": 36,
  "fr": "Elle a décoré sa maison en chantant.",
  "zh": "她一邊唱歌一邊佈置家裡。",
  "note": "課本練習2a（自由作答），🎙 老師示範"
 },
 {
  "id": "L36_Il_a_amélioré_son_frança",
  "lesson": 36,
  "fr": "Il a amélioré son français en regardant Netflix.",
  "zh": "他靠看 Netflix 讓法文進步。",
  "note": "課本練習2b，🎙 老師示範（方式）"
 },
 {
  "id": "L36_Nous_avons_appris_à_coud",
  "lesson": 36,
  "fr": "Nous avons appris à coudre en prenant un cours.",
  "zh": "我們是去上課學會縫紉的。",
  "note": "課本練習2c，🎙 老師示範"
 },
 {
  "id": "L36_Vous_pouvez_gagner_de_l",
  "lesson": 36,
  "fr": "Vous pouvez gagner de l'argent en travaillant.",
  "zh": "你們可以靠工作賺錢。",
  "note": "課本練習2d，🎙 老師示範。gagner de l'argent＝賺錢"
 },
 {
  "id": "L36_Gagner_de_l_argent_en_do",
  "lesson": 36,
  "fr": "Gagner de l'argent en dormant.",
  "zh": "睡覺也能賺錢。",
  "note": "🎙 老師：YouTube 上很多人這樣講（買我的 ETF，睡覺就能賺錢）——聽到這句通常是詐騙"
 },
 {
  "id": "L36_J_ai_réparé_mon_frigo_en",
  "lesson": 36,
  "fr": "J'ai réparé mon frigo en regardant des tutoriels.",
  "zh": "我看教學影片把冰箱修好了。",
  "note": "課本練習2e，🎙 老師示範（她說也可以用 en voyant，但 regarder 比較自然）"
 },
 {
  "id": "L36_Je_donne",
  "lesson": 36,
  "fr": "Je donne…",
  "zh": "免費送出…",
  "note": "⭐ 課本「Pour écrire une annonce」框"
 },
 {
  "id": "L36_Je_cherche",
  "lesson": 36,
  "fr": "Je cherche…",
  "zh": "徵求…",
  "note": "⭐ 同上"
 },
 {
  "id": "L36_J_aimerais_avoir_des_inf",
  "lesson": 36,
  "fr": "J'aimerais avoir des informations sur…",
  "zh": "我想了解一下…",
  "note": "⭐ 課本「Pour demander des renseignements」框"
 },
 {
  "id": "L36_De_quelle_couleur_elle_e",
  "lesson": 36,
  "fr": "De quelle couleur elle est ?",
  "zh": "它是什麼顏色？",
  "note": "⭐ 同上"
 },
 {
  "id": "L36_Elle_est_lourde_ou_légèr",
  "lesson": 36,
  "fr": "Elle est lourde ou légère ?",
  "zh": "它重還是輕？",
  "note": "⭐ 同上。⚠️ Owen 當堂不認得 lourd／léger"
 },
 {
  "id": "L36_En_quelle_matière_il_est",
  "lesson": 36,
  "fr": "En quelle matière il est ?",
  "zh": "它是什麼材質？",
  "note": "⭐ 同上。🎙 老師指著瓶子：Elle est en verre."
 },
 {
  "id": "L36_Tu_pourrais_m_aider_à_s",
  "lesson": 36,
  "fr": "Tu pourrais m'aider à…, s'il te plaît ?",
  "zh": "你可以幫我…嗎？",
  "note": "⭐ 同上"
 },
 {
  "id": "L36_Ça_te_dirait_de",
  "lesson": 36,
  "fr": "Ça te dirait de… ?",
  "zh": "你想不想…？",
  "note": "⭐ 同上（第35課錯過的那一格：提議）"
 },
 {
  "id": "L36_Quand_est_ce_que_tu_es_l",
  "lesson": 36,
  "fr": "Quand est-ce que tu es libre ?",
  "zh": "你什麼時候有空？",
  "note": "⭐ 同上"
 },
 {
  "id": "L36_Vous_pourrez_d_abord_déc",
  "lesson": 36,
  "fr": "Vous pourrez d'abord découvrir la capitale, Hanoï.",
  "zh": "您可以先認識首都河內。",
  "note": "課本原句。⭐ d'abord＝首先"
 },
 {
  "id": "L36_D_abord_Après_Ensuite_En",
  "lesson": 36,
  "fr": "D'abord… Après… Ensuite… Enfin…",
  "zh": "首先…然後…接著…最後…",
  "note": "⭐ 課本「Pour structurer son propos」框——寫行程信、講經驗都用這組"
 },
 {
  "id": "L36_Elle_marchait_en_montagn",
  "lesson": 36,
  "fr": "Elle marchait en montagne quand elle a entendu un animal.",
  "zh": "她在山裡走著，突然聽到一隻動物的聲音。",
  "note": "課本練習3b。🎙 老師：這題沒寫 soudain，但意思就是突然"
 },
 {
  "id": "L36_L_avion_décolle_à_8_heur",
  "lesson": 36,
  "fr": "L'avion décolle à 8 heures ?",
  "zh": "飛機八點起飛？",
  "note": "⭐ décoller／atterrir"
 },
 {
  "id": "L36_Tu_te_rappelles_la_laine",
  "lesson": 36,
  "fr": "Tu te rappelles la laine ?",
  "zh": "你記得 laine 嗎？",
  "note": "⭐ se rappeler＝記得（上一課學過）"
 },
 {
  "id": "L36_Mon_père_était_menuisier",
  "lesson": 36,
  "fr": "Mon père était menuisier, donc je l'aidais à poncer.",
  "zh": "我爸是木匠，所以我以前會幫他磨木頭。",
  "note": "⭐ 本課主文法的活例子：過去的身分與習慣 → imparfait"
 },
 {
  "id": "L36_Ah_je_te_rejoins",
  "lesson": 36,
  "fr": "Ah, je te rejoins.",
  "zh": "啊，我去找你。",
  "note": "⭐ 約見面超常用：對方說在哪裡，你就回這句"
 },
 {
  "id": "L36_On_est_bons_pour_aujourd",
  "lesson": 36,
  "fr": "On est bons pour aujourd'hui ?",
  "zh": "今天這樣可以嗎？",
  "note": "⭐ 老師收尾的固定問法"
 },
 {
  "id": "L36_Nous_n_achèterions_pas_d",
  "lesson": 36,
  "fr": "Nous n'achèterions pas de choses inutiles.",
  "zh": "我們不會買沒用的東西。",
  "note": "❓ 當堂問 -ons 還是 -ions。⭐ 想像的事→條件式 -ions；-ons（achèterons）是未來式，意思變成「宣布我們不會再買」"
 },
 {
  "id": "L36_le_travail_manuel",
  "lesson": 36,
  "fr": "le travail manuel",
  "zh": "手作、動手做的工作",
  "note": "複數 les travaux manuels"
 },
 {
  "id": "L36_monter_un_meuble",
  "lesson": 36,
  "fr": "monter un meuble",
  "zh": "組裝家具",
  "note": "⚠️ 🎙 Owen 以為是「把家具搬上去」。老師：這裡的 monter＝組起來（像 IKEA）；fabriquer 才是從零開始、自己裁木頭做出來"
 },
 {
  "id": "L36_un_meuble",
  "lesson": 36,
  "fr": "un meuble",
  "zh": "一件家具",
  "note": "🎙 furniture"
 },
 {
  "id": "L36_coudre",
  "lesson": 36,
  "fr": "coudre",
  "zh": "縫",
  "note": "名詞 la couture。⚠️ 不規則變位見下面的說明框"
 },
 {
  "id": "L36_créer",
  "lesson": 36,
  "fr": "créer",
  "zh": "創作",
  "note": ""
 },
 {
  "id": "L36_un_cadre",
  "lesson": 36,
  "fr": "un cadre",
  "zh": "相框、畫框",
  "note": "🎙 老師：框本身才是 cadre，不是裡面的照片；裡面可以放照片或畫"
 },
 {
  "id": "L36_une_pelote_de_laine",
  "lesson": 36,
  "fr": "une pelote de laine",
  "zh": "一球毛線",
  "note": "🎙 老師看圖說的（所以 a 題是 le tricot）"
 },
 {
  "id": "L36_avoir_l_embarras_du_choi",
  "lesson": 36,
  "fr": "avoir l'embarras du choix",
  "zh": "選擇多到挑不完",
  "note": "課本註＝beaucoup de choix。🎙 embarras 本來是「尷尬」，但這個片語是好事"
 },
 {
  "id": "L36_verser_une_caution",
  "lesson": 36,
  "fr": "verser une caution",
  "zh": "付押金",
  "note": "課本註＝une garantie。⚠️⚠️ 假朋友：不是英文的 caution（小心）。🎙 租房子先付兩個月，還東西時拿回來"
 },
 {
  "id": "L36_en_bois",
  "lesson": 36,
  "fr": "en bois",
  "zh": "木頭做的",
  "note": "第35課回鍋（le bois≠je bois）"
 },
 {
  "id": "L36_en_carton",
  "lesson": 36,
  "fr": "en carton",
  "zh": "紙板做的",
  "note": ""
 },
 {
  "id": "L36_en_coton",
  "lesson": 36,
  "fr": "en coton",
  "zh": "棉做的",
  "note": "🎙 跟英文 cotton 一樣"
 },
 {
  "id": "L36_en_cuir",
  "lesson": 36,
  "fr": "en cuir",
  "zh": "皮革做的",
  "note": "🎙 leather（皮）。⚠️ 跟 cuire（煮）同音"
 },
 {
  "id": "L36_en_fer",
  "lesson": 36,
  "fr": "en fer",
  "zh": "鐵做的",
  "note": "🎙 英文 ferric 同源。⚠️ 跟 faire 同音"
 },
 {
  "id": "L36_en_jean",
  "lesson": 36,
  "fr": "en jean",
  "zh": "牛仔布做的",
  "note": "un sac en jean"
 },
 {
  "id": "L36_en_papier",
  "lesson": 36,
  "fr": "en papier",
  "zh": "紙做的",
  "note": "🎙 un origami en papier"
 },
 {
  "id": "L36_en_plastique",
  "lesson": 36,
  "fr": "en plastique",
  "zh": "塑膠做的",
  "note": ""
 },
 {
  "id": "L36_en_verre",
  "lesson": 36,
  "fr": "en verre",
  "zh": "玻璃做的",
  "note": "🎙 un verre en verre＝玻璃杯（兩個 verre 同一個字）"
 },
 {
  "id": "L36_une_matière",
  "lesson": 36,
  "fr": "une matière",
  "zh": "材質",
  "note": "⚠️ 🎙 Owen 在 p.137 卡住。En quelle matière il est ?＝它是什麼做的？"
 },
 {
  "id": "L36_abîmé_abîmée",
  "lesson": 36,
  "fr": "abîmé, abîmée",
  "zh": "有損傷的、舊了",
  "note": "🎙 老師：刮到、摔到，還能用，只是不像新的"
 },
 {
  "id": "L36_en_panne",
  "lesson": 36,
  "fr": "en panne",
  "zh": "故障、不動了",
  "note": "⭐ 🎙 老師：電器自己停掉用 en panne（Mon frigo est en panne.）"
 },
 {
  "id": "L36_la_panne",
  "lesson": 36,
  "fr": "la panne",
  "zh": "故障的地方",
  "note": "🎙 je n'ai pas trouvé la panne＝找不到是哪裡壞"
 },
 {
  "id": "L36_une_pièce",
  "lesson": 36,
  "fr": "une pièce",
  "zh": "零件",
  "note": "⚠️ 一詞多義：零件（changer une pièce）／硬幣（une pièce d'un euro）／房間（第9課）"
 },
 {
  "id": "L36_changer_une_pièce",
  "lesson": 36,
  "fr": "changer une pièce",
  "zh": "換零件",
  "note": "🎙 修車最常用；手機換電池也是"
 },
 {
  "id": "L36_poncer",
  "lesson": 36,
  "fr": "poncer",
  "zh": "用砂紙磨",
  "note": "🎙 老師的爸爸是木匠，她小時候幫忙磨木頭賺零用錢。⚠️ 跟 penser 只差一個鼻音"
 },
 {
  "id": "L36_un_technicien_une_techni",
  "lesson": 36,
  "fr": "un technicien, une technicienne",
  "zh": "技術人員、師傅",
  "note": "🎙 修電、修水都叫 technicien"
 },
 {
  "id": "L36_une_réparation",
  "lesson": 36,
  "fr": "une réparation",
  "zh": "修理（名詞）",
  "note": "← réparer"
 },
 {
  "id": "L36_un_outil",
  "lesson": 36,
  "fr": "un outil",
  "zh": "工具",
  "note": "🎙 tools。plein d'outils"
 },
 {
  "id": "L36_une_échelle",
  "lesson": 36,
  "fr": "une échelle",
  "zh": "梯子",
  "note": "peindre le haut d'un mur"
 },
 {
  "id": "L36_une_scie",
  "lesson": 36,
  "fr": "une scie",
  "zh": "鋸子",
  "note": "couper du bois。⚠️ 跟 si／ci 同音"
 },
 {
  "id": "L36_une_ponceuse",
  "lesson": 36,
  "fr": "une ponceuse",
  "zh": "砂磨機",
  "note": "← poncer（-euse＝做這件事的機器）"
 },
 {
  "id": "L36_une_tondeuse_à_gazon",
  "lesson": 36,
  "fr": "une tondeuse à gazon",
  "zh": "割草機",
  "note": "couper l'herbe du jardin"
 },
 {
  "id": "L36_une_tondeuse_à_cheveux",
  "lesson": 36,
  "fr": "une tondeuse à cheveux",
  "zh": "電動理髮器",
  "note": "🎙 同一個字：貼著東西一路剪過去。也有 tondeuse à barbe"
 },
 {
  "id": "L36_un_rasoir",
  "lesson": 36,
  "fr": "un rasoir",
  "zh": "刮鬍刀",
  "note": "🎙 像英文 razor"
 },
 {
  "id": "L36_l_herbe_f",
  "lesson": 36,
  "fr": "l'herbe (f.)",
  "zh": "草",
  "note": "le gazon＝草坪"
 },
 {
  "id": "L36_une_accorderie",
  "lesson": 36,
  "fr": "une accorderie",
  "zh": "鄰里服務交換社",
  "note": "魁北克用語。成員叫 un accordeur, une accordeuse"
 },
 {
  "id": "L36_échanger_des_services",
  "lesson": 36,
  "fr": "échanger des services",
  "zh": "交換服務",
  "note": "échanger et coopérer"
 },
 {
  "id": "L36_l_entraide_f",
  "lesson": 36,
  "fr": "l'entraide (f.)",
  "zh": "互助",
  "note": "🎙 entre＋aide＝互相幫忙"
 },
 {
  "id": "L36_la_solidarité",
  "lesson": 36,
  "fr": "la solidarité",
  "zh": "團結、互相扶持",
  "note": "🎙 能信任、幫忙鄰居"
 },
 {
  "id": "L36_le_repassage",
  "lesson": 36,
  "fr": "le repassage",
  "zh": "燙衣服",
  "note": "動詞 repasser。🎙 老師在法國會燙，在台灣不燙"
 },
 {
  "id": "L36_le_déménagement",
  "lesson": 36,
  "fr": "le déménagement",
  "zh": "搬家",
  "note": "動詞 déménager"
 },
 {
  "id": "L36_la_garde_d_enfants",
  "lesson": 36,
  "fr": "la garde d'enfants",
  "zh": "顧小孩",
  "note": "garder les enfants de quelqu'un"
 },
 {
  "id": "L36_rejoindre",
  "lesson": 36,
  "fr": "rejoindre",
  "zh": "加入、去跟…會合",
  "note": "🎙 Je suis au métro de Banqiao. — Ah, je te rejoins !"
 },
 {
  "id": "L36_le_fonctionnement",
  "lesson": 36,
  "fr": "le fonctionnement",
  "zh": "運作方式",
  "note": "🎙 the way it works ← fonctionner"
 },
 {
  "id": "L36_avoir_la_main_verte",
  "lesson": 36,
  "fr": "avoir la main verte",
  "zh": "很會種植物",
  "note": "🎙 綠手指。中文說「手指」，法文說「手」"
 },
 {
  "id": "L36_améliorer",
  "lesson": 36,
  "fr": "améliorer",
  "zh": "改進（某樣東西）",
  "note": "🎙 Apple a amélioré le téléphone."
 },
 {
  "id": "L36_s_améliorer",
  "lesson": 36,
  "fr": "s'améliorer",
  "zh": "（自己）進步",
  "note": "🎙 Je m'améliore vite en français."
 },
 {
  "id": "L36_Bien_cordialement",
  "lesson": 36,
  "fr": "Bien cordialement",
  "zh": "（信尾）敬祝，順頌",
  "note": "🎙 老師：法國跟不熟的人寫信一律 Cordialement；加 Bien 稍微親切一點。⚠️ 不是 sincèrement"
 },
 {
  "id": "L36_le_troc",
  "lesson": 36,
  "fr": "le troc",
  "zh": "以物易物",
  "note": "🎙 帶想換的東西去，別人跟你開條件：「你的電腦換我的手機」"
 },
 {
  "id": "L36_faire_du_troc",
  "lesson": 36,
  "fr": "faire du troc",
  "zh": "以物換物",
  "note": "🎙 老師：有錢以前大家都這樣；發明錢就是為了不用直接換"
 },
 {
  "id": "L36_amener",
  "lesson": 36,
  "fr": "amener",
  "zh": "帶（人或物）來",
  "note": "🎙 bring。規則 -er 動詞：Amenez un objet !"
 },
 {
  "id": "L36_un_consommateur_responsa",
  "lesson": 36,
  "fr": "un consommateur responsable",
  "zh": "負責任的消費者",
  "note": "🎙 不亂買東西的人"
 },
 {
  "id": "L36_se_porter_bien",
  "lesson": 36,
  "fr": "se porter bien",
  "zh": "狀況良好",
  "note": "🎙 porter＝帶；se porter＝自己的狀態。Je me porte bien.＝Je me sens bien."
 },
 {
  "id": "L36_une_vêtothèque",
  "lesson": 36,
  "fr": "une vêtothèque",
  "zh": "衣服出借處",
  "note": "🎙 跟 bibliothèque 同一個 -thèque：可以借東西的地方"
 },
 {
  "id": "L36_ailleurs",
  "lesson": 36,
  "fr": "ailleurs",
  "zh": "別的地方",
  "note": "🎙 somewhere else。Envies d'ailleurs？＝想去別處嗎"
 },
 {
  "id": "L36_par_là",
  "lesson": 36,
  "fr": "par là",
  "zh": "那一帶、往那邊",
  "note": "⭐ 🎙 là＝就在那；par là／par ici＝大概在那附近（不確定確切位置）"
 },
 {
  "id": "L36_sur_mesure",
  "lesson": 36,
  "fr": "sur mesure",
  "zh": "量身訂做的",
  "note": "🎙 un vêtement sur mesure＝照你身材做的衣服；un voyage sur mesure＝客製行程"
 },
 {
  "id": "L36_un_circuit",
  "lesson": 36,
  "fr": "un circuit",
  "zh": "環狀行程",
  "note": "🎙 從一個地方出發，最後回到同一個地方"
 },
 {
  "id": "L36_un_devis",
  "lesson": 36,
  "fr": "un devis",
  "zh": "報價單",
  "note": "課本練習6：給行程細節和價格（不是付款確認）"
 },
 {
  "id": "L36_la_capitale",
  "lesson": 36,
  "fr": "la capitale",
  "zh": "首都",
  "note": "découvrir la capitale, Hanoï"
 },
 {
  "id": "L36_une_croisière",
  "lesson": 36,
  "fr": "une croisière",
  "zh": "遊船行程",
  "note": "🎙 cruise"
 },
 {
  "id": "L36_une_rizière",
  "lesson": 36,
  "fr": "une rizière",
  "zh": "稻田",
  "note": "← le riz。🎙 老師：台灣東部很多"
 },
 {
  "id": "L36_les_locaux_m",
  "lesson": 36,
  "fr": "les locaux (m.)",
  "zh": "當地人",
  "note": "單數 un local。🎙 住在那裡的人"
 },
 {
  "id": "L36_les_incontournables_m",
  "lesson": 36,
  "fr": "les incontournables (m.)",
  "zh": "必去景點",
  "note": "🎙 contourner＝繞過 → 繞不過的。台北就是 101、中正紀念堂"
 },
 {
  "id": "L36_francophone",
  "lesson": 36,
  "fr": "francophone",
  "zh": "講法語的",
  "note": ""
 },
 {
  "id": "L36_sous_l_angle_du_quotidie",
  "lesson": 36,
  "fr": "sous l'angle du quotidien",
  "zh": "從日常生活的角度",
  "note": "🎙 l'angle＝角度；le quotidien＝日常"
 },
 {
  "id": "L36_autrement",
  "lesson": 36,
  "fr": "autrement",
  "zh": "用不同的方式",
  "note": "découvrir une ville autrement"
 },
 {
  "id": "L36_décoller",
  "lesson": 36,
  "fr": "décoller",
  "zh": "起飛",
  "note": "🎙 開場閒聊。名詞 le décollage"
 },
 {
  "id": "L36_atterrir",
  "lesson": 36,
  "fr": "atterrir",
  "zh": "降落",
  "note": "🎙 名詞 l'atterrissage"
 },
 {
  "id": "L36_un_récit",
  "lesson": 36,
  "fr": "un récit",
  "zh": "敘述、故事",
  "note": "dans un récit au passé"
 },
 {
  "id": "L36_trouver_le_temps_long",
  "lesson": 36,
  "fr": "trouver le temps long",
  "zh": "覺得很無聊",
  "note": "🎙 覺得時間太長、沒事做"
 },
 {
  "id": "L36_profiter_de_l_occasion",
  "lesson": 36,
  "fr": "profiter de l'occasion",
  "zh": "趁這個機會",
  "note": "🎙 利用這件事去做別的事"
 },
 {
  "id": "L36_soudain",
  "lesson": 36,
  "fr": "soudain",
  "zh": "突然",
  "note": "⭐ passé composé 的路標"
 },
 {
  "id": "L36_tout_à_coup",
  "lesson": 36,
  "fr": "tout à coup",
  "zh": "突然間",
  "note": "🎙 all of a sudden，跟 soudain 差不多"
 },
 {
  "id": "L36_éclater",
  "lesson": 36,
  "fr": "éclater",
  "zh": "爆開、突然爆發",
  "note": "🎙 本來是「啪一聲破掉」；un orage éclate＝雷雨突然下來"
 },
 {
  "id": "L36_un_orage",
  "lesson": 36,
  "fr": "un orage",
  "zh": "雷雨",
  "note": "🎙 台灣很常見"
 },
 {
  "id": "L36_se_mettre_à_l_abri",
  "lesson": 36,
  "fr": "se mettre à l'abri",
  "zh": "躲起來、找地方避",
  "note": "l'abri＝遮蔽處"
 },
 {
  "id": "L36_apercevoir",
  "lesson": 36,
  "fr": "apercevoir",
  "zh": "遠遠看到、瞥見",
  "note": "🎙 to perceive from far away，看得不太清楚。過去分詞 aperçu"
 },
 {
  "id": "L36_perdre_l_équilibre",
  "lesson": 36,
  "fr": "perdre l'équilibre",
  "zh": "失去平衡",
  "note": "🎙 lose your balance → 然後就跌倒"
 },
 {
  "id": "L36_se_blesser_au_genou",
  "lesson": 36,
  "fr": "se blesser au genou",
  "zh": "傷到膝蓋",
  "note": ""
 },
 {
  "id": "L36_une_randonnée",
  "lesson": 36,
  "fr": "une randonnée",
  "zh": "健行",
  "note": "回鍋"
 },
 {
  "id": "L37_Qu_est_ce_que_tu_penses",
  "lesson": 37,
  "fr": "Qu'est-ce que tu penses de la Tunisie ou du Maroc ?",
  "zh": "你覺得突尼西亞或摩洛哥怎麼樣？",
  "note": "課本練習2f。⭐ penser de＝對…的看法（de＋la／du）"
 },
 {
  "id": "L37_J_ai_un_vol_dans_5_heure",
  "lesson": 37,
  "fr": "J'ai un vol dans 5 heures.",
  "zh": "我五小時後有一班飛機。",
  "note": "🎙 老師的例子"
 },
 {
  "id": "L37_Il_vous_reste_une_chambr",
  "lesson": 37,
  "fr": "Il vous reste une chambre simple ?",
  "zh": "你們還有單人房嗎？",
  "note": "課本練習4-5（← c. Je voyage seul.）⭐ 🎙 il reste＝還剩；vous＝對方（飯店）。只說 Il reste une chambre simple ? 也可以"
 },
 {
  "id": "L37_Tu_as_de_l_eau_plate_Non",
  "lesson": 37,
  "fr": "Tu as de l'eau plate ? — Non, je n'ai que de l'eau gazeuse.",
  "zh": "你有無氣泡的水嗎？——沒有，我只有氣泡水。",
  "note": "🎙 老師示範 ne…que 的例子。⭐ eau plate＝不含氣泡的水"
 },
 {
  "id": "L37_C_est_une_visite_de_Pari",
  "lesson": 37,
  "fr": "C'est une visite de Paris que nous avons adorée !",
  "zh": "這是一趟我們超愛的巴黎導覽！",
  "note": "課本原句。⭐⭐ 本課主文法：adorée 的 e 來自前面的 une visite"
 },
 {
  "id": "L37_Merci_à_la_guide_pour_ce",
  "lesson": 37,
  "fr": "Merci à la guide pour cette visite originale et ludique !",
  "zh": "謝謝導遊帶來這趟特別又好玩的導覽！",
  "note": "課本原句。⭐ la guide＝女導遊"
 },
 {
  "id": "L37_Les_anecdotes_que_la_gui",
  "lesson": 37,
  "fr": "Les anecdotes que la guide a racontées étaient très drôles !",
  "zh": "導遊講的趣聞很好笑！",
  "note": "課本原句。⭐ racontées（que＝les anecdotes）"
 },
 {
  "id": "L37_Mais_quelle_déception_Ce",
  "lesson": 37,
  "fr": "Mais quelle déception ! Cette visite ne m'a pas plu.",
  "zh": "但太失望了！我不喜歡這趟導覽。",
  "note": "課本原句。⭐ plu＝plaire 的過去分詞（ça me plaît → ça m'a plu）"
 },
 {
  "id": "L37_Et_puis_j_ai_eu_froid_c",
  "lesson": 37,
  "fr": "Et puis j'ai eu froid, c'était horrible !",
  "zh": "而且我很冷，太可怕了！",
  "note": "課本原句。⭐ avoir froid → j'ai eu froid"
 },
 {
  "id": "L37_Eva_est_allée_à_Paris_po",
  "lesson": 37,
  "fr": "Eva est allée à Paris pour finir son tour de France.",
  "zh": "Eva 去巴黎結束她的法國之旅。",
  "note": "⭐ 課本 Fonctionnement：être → 配合主詞"
 },
 {
  "id": "L37_La_visite_on_l_a_faite_e",
  "lesson": 37,
  "fr": "La visite, on l'a faite en bus amphibie !",
  "zh": "這趟參觀，我們是坐水陸巴士去的！",
  "note": "⭐ 課本 Fonctionnement：l'＝la visite 在前"
 },
 {
  "id": "L37_Ces_fleurs_nous_les_avon",
  "lesson": 37,
  "fr": "Ces fleurs, nous les avons offertes à nos hôtes.",
  "zh": "這些花我們送給了接待我們的主人。",
  "note": "⭐ 課本 Remarque（offertes 聽得出 t）。🎙 hôte＝接待你住家裡的人（host）"
 },
 {
  "id": "L37_Regarde_la_jolie_photo_q",
  "lesson": 37,
  "fr": "Regarde la jolie photo que j'ai prise !",
  "zh": "看我拍的這張漂亮照片！",
  "note": "⭐ 課本 Remarque（prise 聽得出 s 音）"
 },
 {
  "id": "L37_Ces_îles_nous_les_avons",
  "lesson": 37,
  "fr": "Ces îles, nous les avons découvertes avec des locaux.",
  "zh": "這些島，我們是跟當地人一起去發現的。",
  "note": "課本練習2e。🎙 老師：這個聽得出來（découvertes）"
 },
 {
  "id": "L37_Les_explications_Nous_le",
  "lesson": 37,
  "fr": "Les explications ? Nous les avons eues grâce à la guide !",
  "zh": "那些解說？我們是靠導遊才聽懂的！",
  "note": "課本練習3b。🎙 老師：不同句子也可以——問「on a eu quoi ?」→ les explications"
 },
 {
  "id": "L37_On_a_pris_les_brochures",
  "lesson": 37,
  "fr": "On a pris les brochures ? — Non, on ne les a pas prises.",
  "zh": "我們拿傳單了嗎？——沒有，我們沒拿。",
  "note": "課本練習4b。⭐ 🎙 老師：les 永遠在 a 前面，ne…pas 包住「les a」"
 },
 {
  "id": "L37_On_verra_après",
  "lesson": 37,
  "fr": "On verra après.",
  "zh": "等一下再看。",
  "note": "⭐ voir 的未來式，老師很常用"
 },
 {
  "id": "L37_Si_tu_passes_dans_le_coi",
  "lesson": 37,
  "fr": "Si tu passes dans le coin, viens boire un café.",
  "zh": "你經過這一帶的話，來喝杯咖啡吧。",
  "note": "⭐ 🎙 朋友從台南上來台北就可以這樣說"
 },
 {
  "id": "L37_Ça_vaut_le_coup",
  "lesson": 37,
  "fr": "Ça vaut le coup ?",
  "zh": "值得嗎？",
  "note": "⭐ valoir le coup"
 },
 {
  "id": "L37_Je_te_remercie",
  "lesson": 37,
  "fr": "Je te remercie.",
  "zh": "謝謝你。",
  "note": "🎙 remercier＝感謝某人，比 merci 正式一點"
 },
 {
  "id": "L37_C_est_bon_pour_aujourd_h",
  "lesson": 37,
  "fr": "C'est bon pour aujourd'hui.",
  "zh": "今天就到這裡。",
  "note": "⭐ 老師收尾"
 },
 {
  "id": "L37_Ce_sont_des_spécialités",
  "lesson": 37,
  "fr": "Ce sont des spécialités que la guide nous a conseillées.",
  "zh": "這些是導遊推薦給我們的特產。",
  "note": "❓ 當堂卡在要配合 la guide 還是 des spécialités。⭐ 問「conseillé quoi ?」→ des spécialités（que 代的就是它）。la guide 是主詞，avoir 不看主詞"
 },
 {
  "id": "L37_C_est_une_ville_qu_il_a",
  "lesson": 37,
  "fr": "C'est une ville qu'il a adorée.",
  "zh": "這是一座他很愛的城市。",
  "note": "❓ 當堂想用主詞 il 決定要不要加。🎙 老師：être 看主詞（Elle est tombée），avoir 看 COD"
 },
 {
  "id": "L37_l_hébergement_m",
  "lesson": 37,
  "fr": "l'hébergement (m.)",
  "zh": "住宿",
  "note": "課本標題"
 },
 {
  "id": "L37_chez_l_habitant",
  "lesson": 37,
  "fr": "chez l'habitant",
  "zh": "住當地人家裡",
  "note": "🎙 Airbnb 也算。老師提法國節目 J'irai dormir chez vous：主持人環遊世界、從不花錢，一直住在當地人家"
 },
 {
  "id": "L37_être_logé_e",
  "lesson": 37,
  "fr": "être logé(e)",
  "zh": "被安排住在…",
  "note": "Je vais être logé chez l'habitant."
 },
 {
  "id": "L37_passer_la_nuit_chez_quel",
  "lesson": 37,
  "fr": "passer la nuit (chez quelqu'un)",
  "zh": "（在某人家）過夜",
  "note": "🎙 spend the night"
 },
 {
  "id": "L37_le_départ_l_arrivée",
  "lesson": 37,
  "fr": "le départ ≠ l'arrivée",
  "zh": "出發 ≠ 抵達",
  "note": "🎙 常看到：Départ de Taipei, arrivée à New York"
 },
 {
  "id": "L37_la_destination",
  "lesson": 37,
  "fr": "la destination",
  "zh": "目的地",
  "note": ""
 },
 {
  "id": "L37_la_direction",
  "lesson": 37,
  "fr": "la direction",
  "zh": "方向",
  "note": ""
 },
 {
  "id": "L37_faire_le_tour_du_monde",
  "lesson": 37,
  "fr": "faire le tour du monde",
  "zh": "環遊世界",
  "note": "也有 faire le tour de France"
 },
 {
  "id": "L37_le_Tour_de_France",
  "lesson": 37,
  "fr": "le Tour de France",
  "zh": "環法自行車賽",
  "note": "🎙 老師超愛看（Owen：沒看過）"
 },
 {
  "id": "L37_l_aéroport_m",
  "lesson": 37,
  "fr": "l'aéroport (m.)",
  "zh": "機場",
  "note": "C'est le lieu où les gens prennent l'avion."
 },
 {
  "id": "L37_les_bagages_m",
  "lesson": 37,
  "fr": "les bagages (m.)",
  "zh": "行李",
  "note": "Ce sont mes sacs, mes valises."
 },
 {
  "id": "L37_le_billet",
  "lesson": 37,
  "fr": "le billet",
  "zh": "票",
  "note": "課本：C'est mon titre de transport."
 },
 {
  "id": "L37_un_titre_de_transport",
  "lesson": 37,
  "fr": "un titre de transport",
  "zh": "乘車票證",
  "note": "⚠️ 🎙 Owen 以為 titre 是 title。老師：車票、悠遊卡、巴黎的 pass Navigo、日本的 Suica 都叫 titre de transport"
 },
 {
  "id": "L37_la_compagnie_aérienne",
  "lesson": 37,
  "fr": "la compagnie aérienne",
  "zh": "航空公司",
  "note": "🎙 aérien＝在空中的；compagnie＝公司"
 },
 {
  "id": "L37_le_vol",
  "lesson": 37,
  "fr": "le vol",
  "zh": "班機、航程",
  "note": "🎙 J'ai un vol dans 5 heures."
 },
 {
  "id": "L37_un_vol_direct",
  "lesson": 37,
  "fr": "un vol direct",
  "zh": "直飛",
  "note": "🎙 ＝sans escale"
 },
 {
  "id": "L37_une_escale",
  "lesson": 37,
  "fr": "une escale",
  "zh": "中途停靠、轉機",
  "note": "🎙 layover"
 },
 {
  "id": "L37_se_poser_au_sol",
  "lesson": 37,
  "fr": "se poser au sol",
  "zh": "降落（著地）",
  "note": "課本練習3d ＝ atterrir"
 },
 {
  "id": "L37_quitter_le_sol",
  "lesson": 37,
  "fr": "quitter le sol",
  "zh": "離地",
  "note": "課本練習3e ＝ décoller"
 },
 {
  "id": "L37_la_chambre_double",
  "lesson": 37,
  "fr": "la chambre double",
  "zh": "雙人房",
  "note": ""
 },
 {
  "id": "L37_la_chambre_simple",
  "lesson": 37,
  "fr": "la chambre simple",
  "zh": "單人房",
  "note": ""
 },
 {
  "id": "L37_compris_comprise",
  "lesson": 37,
  "fr": "compris, comprise",
  "zh": "包含在內",
  "note": "＝inclus。🎙 Le petit déjeuner est compris ?"
 },
 {
  "id": "L37_inclus_incluse",
  "lesson": 37,
  "fr": "inclus, incluse",
  "zh": "包含在內",
  "note": "🎙 included"
 },
 {
  "id": "L37_la_demi_pension",
  "lesson": 37,
  "fr": "la demi-pension",
  "zh": "半膳（含一餐正餐）",
  "note": "⚠️ 見下面說明框"
 },
 {
  "id": "L37_la_pension_complète",
  "lesson": 37,
  "fr": "la pension complète",
  "zh": "全膳",
  "note": "早餐、午餐、晚餐都有"
 },
 {
  "id": "L37_un_repas_sur_deux",
  "lesson": 37,
  "fr": "un repas sur deux",
  "zh": "兩餐中的一餐",
  "note": "🎙 un sur deux＝二分之一"
 },
 {
  "id": "L37_amphibie",
  "lesson": 37,
  "fr": "amphibie",
  "zh": "水陸兩用的",
  "note": "🎙 amphibian（兩棲動物）同一個字"
 },
 {
  "id": "L37_rouler",
  "lesson": 37,
  "fr": "rouler",
  "zh": "（車）行駛",
  "note": "🎙 車可以在路上 rouler"
 },
 {
  "id": "L37_flotter",
  "lesson": 37,
  "fr": "flotter",
  "zh": "浮在水上",
  "note": "課本練習4：rester au-dessus de l'eau"
 },
 {
  "id": "L37_passer_dans_le_coin",
  "lesson": 37,
  "fr": "passer dans le coin",
  "zh": "經過這一帶",
  "note": "⭐ 🎙 Si tu passes dans le coin, viens boire un café."
 },
 {
  "id": "L37_un_avis",
  "lesson": 37,
  "fr": "un avis",
  "zh": "評論",
  "note": "🎙 英文 review。回鍋：à mon avis＝我認為"
 },
 {
  "id": "L37_le_patrimoine",
  "lesson": 37,
  "fr": "le patrimoine",
  "zh": "文化遺產",
  "note": "🎙 一座城市歷史上重要的地方"
 },
 {
  "id": "L37_ludique",
  "lesson": 37,
  "fr": "ludique",
  "zh": "好玩又學得到東西的",
  "note": "🎙 在學習、同時很好玩"
 },
 {
  "id": "L37_une_excursion",
  "lesson": 37,
  "fr": "une excursion",
  "zh": "短途遊覽",
  "note": "Quelle excursion !"
 },
 {
  "id": "L37_une_anecdote",
  "lesson": 37,
  "fr": "une anecdote",
  "zh": "趣聞、小故事",
  "note": "🎙 不一定是老故事：今天你講了好笑的事，我也可以說 j'ai une anecdote avec Owen"
 },
 {
  "id": "L37_drôle",
  "lesson": 37,
  "fr": "drôle",
  "zh": "好笑的",
  "note": ""
 },
 {
  "id": "L37_un_audioguide",
  "lesson": 37,
  "fr": "un audioguide",
  "zh": "語音導覽",
  "note": ""
 },
 {
  "id": "L37_pour_ce_que_c_est",
  "lesson": 37,
  "fr": "pour ce que c'est",
  "zh": "以它的內容來說",
  "note": "🎙 c'est cher pour ce que c'est＝不值這個價"
 },
 {
  "id": "L37_les_ruines_romaines_f",
  "lesson": 37,
  "fr": "les ruines romaines (f.)",
  "zh": "羅馬遺跡",
  "note": "🎙 ruine＝毀掉後還剩下的部分；羅馬帝國留下的"
 },
 {
  "id": "L37_le_Quartier_latin",
  "lesson": 37,
  "fr": "le Quartier latin",
  "zh": "拉丁區",
  "note": "巴黎的一區"
 },
 {
  "id": "L37_à_éviter",
  "lesson": 37,
  "fr": "à éviter",
  "zh": "避開、別去",
  "note": "🎙 éviter＝to avoid。à＋原形＝「該…的」（第35課 à faire 同一個結構）"
 },
 {
  "id": "L37_une_brochure",
  "lesson": 37,
  "fr": "une brochure",
  "zh": "小冊子、傳單",
  "note": "🎙 flyer"
 },
 {
  "id": "L37_l_office_de_tourisme_m",
  "lesson": 37,
  "fr": "l'office de tourisme (m.)",
  "zh": "遊客中心",
  "note": ""
 },
 {
  "id": "L37_une_déception",
  "lesson": 37,
  "fr": "une déception",
  "zh": "失望",
  "note": "⚠️⚠️ 假朋友：不是英文的 deception（欺騙）。Quelle déception !＝太失望了"
 },
 {
  "id": "L37_sans_intérêt",
  "lesson": 37,
  "fr": "sans intérêt",
  "zh": "沒意思的",
  "note": ""
 },
 {
  "id": "L37_profiter_de",
  "lesson": 37,
  "fr": "profiter de",
  "zh": "好好享受、利用",
  "note": "je n'ai pas pu profiter des monuments"
 },
 {
  "id": "L37_valoir_le_coup",
  "lesson": 37,
  "fr": "valoir le coup",
  "zh": "值得",
  "note": "🎙 老師另外教的：ça vaut le coup ?＝值得嗎？"
 },
 {
  "id": "L37_avoir_envie_de_nature",
  "lesson": 37,
  "fr": "avoir envie de nature",
  "zh": "想親近大自然",
  "note": "🎙 老師：我週末就 envie de nature"
 },
 {
  "id": "L37_les_grands_espaces_m",
  "lesson": 37,
  "fr": "les grands espaces (m.)",
  "zh": "遼闊的地方",
  "note": "🎙 在山上可以看很遠"
 },
 {
  "id": "L37_être_sensible_à",
  "lesson": 37,
  "fr": "être sensible à",
  "zh": "對…很在意",
  "note": "⚠️ 假朋友：sensible＝敏感、在意，不是英文的 sensible（明智）"
 },
 {
  "id": "L37_le_tourisme_local",
  "lesson": 37,
  "fr": "le tourisme local",
  "zh": "在地旅遊",
  "note": ""
 },
 {
  "id": "L37_parmi",
  "lesson": 37,
  "fr": "parmi",
  "zh": "在…之中",
  "note": "上一課回鍋"
 },
 {
  "id": "L37_un_adepte_de",
  "lesson": 37,
  "fr": "un adepte de",
  "zh": "…的愛好者",
  "note": ""
 },
 {
  "id": "L37_le_slow_tourisme",
  "lesson": 37,
  "fr": "le slow tourisme",
  "zh": "慢旅行",
  "note": "＝le tourisme lent"
 },
 {
  "id": "L37_sur_place",
  "lesson": 37,
  "fr": "sur place",
  "zh": "在當地",
  "note": "vivre des expériences culturelles sur place"
 },
 {
  "id": "L37_authentique",
  "lesson": 37,
  "fr": "authentique",
  "zh": "道地的",
  "note": "🎙 更真實的"
 },
 {
  "id": "L37_la_brochure_touristique",
  "lesson": 37,
  "fr": "la brochure touristique",
  "zh": "觀光手冊",
  "note": ""
 },
 {
  "id": "L37_le_bus_touristique",
  "lesson": 37,
  "fr": "le bus touristique",
  "zh": "觀光巴士",
  "note": "練習1b：繞城市一圈、經過主要古蹟的車"
 },
 {
  "id": "L37_le_guide_la_guide",
  "lesson": 37,
  "fr": "le guide, la guide",
  "zh": "導遊",
  "note": "練習1a：給觀光客、博物館參觀者解說的人"
 },
 {
  "id": "L37_l_histoire_f",
  "lesson": 37,
  "fr": "l'histoire (f.)",
  "zh": "歷史",
  "note": "練習1c：le récit des événements du passé"
 },
 {
  "id": "L37_les_informations_pratiqu",
  "lesson": 37,
  "fr": "les informations pratiques (f.)",
  "zh": "實用資訊",
  "note": ""
 },
 {
  "id": "L37_la_visite_guidée",
  "lesson": 37,
  "fr": "la visite guidée",
  "zh": "導覽",
  "note": "🎙 老師每天去散步的地方導覽團很多"
 },
 {
  "id": "L37_la_cascade",
  "lesson": 37,
  "fr": "la cascade",
  "zh": "瀑布",
  "note": "🎙 天然的，多在山裡"
 },
 {
  "id": "L37_la_falaise",
  "lesson": 37,
  "fr": "la falaise",
  "zh": "懸崖、海崖",
  "note": "🎙 山直直往下到海邊那種。課本：les falaises d'Étretat（諾曼第）"
 },
 {
  "id": "L37_la_grotte",
  "lesson": 37,
  "fr": "la grotte",
  "zh": "洞穴",
  "note": "🎙 les grottes de Lascaux：裡面有史前人畫的壁畫，離老師家不遠"
 },
 {
  "id": "L37_les_ruines_f",
  "lesson": 37,
  "fr": "les ruines (f.)",
  "zh": "遺跡、廢墟",
  "note": "ruines romaines"
 },
 {
  "id": "L37_le_volcan",
  "lesson": 37,
  "fr": "le volcan",
  "zh": "火山",
  "note": "🎙 les volcans d'Auvergne（法國中部）——Volvic 礦泉水就是那裡來的"
 },
 {
  "id": "L37_sombre",
  "lesson": 37,
  "fr": "sombre",
  "zh": "陰暗的",
  "note": "🎙 裡面有 ombre（影子）→ 全部都在暗處"
 },
 {
  "id": "L37_le_tourisme_de_proximité",
  "lesson": 37,
  "fr": "le tourisme de proximité",
  "zh": "近距離旅遊",
  "note": "＝le tourisme local。🎙 就在你家附近"
 },
 {
  "id": "L37_le_tourisme_lent",
  "lesson": 37,
  "fr": "le tourisme lent",
  "zh": "慢旅行",
  "note": "＝le slow tourisme"
 },
 {
  "id": "L37_le_tourisme_durable",
  "lesson": 37,
  "fr": "le tourisme durable",
  "zh": "永續旅遊",
  "note": "＝le tourisme responsable。🎙 比較環保"
 },
 {
  "id": "L38_Ceux_qui_ne_font_pas_ass",
  "lesson": 38,
  "fr": "Ceux qui ne font pas assez attention au soleil.",
  "zh": "給不夠注意太陽的人。",
  "note": "課本原句。⭐ ceux qui＝「…的那些人」（本課主文法）"
 },
 {
  "id": "L38_À_quoi_ça_sert",
  "lesson": 38,
  "fr": "À quoi ça sert ?",
  "zh": "這是用來做什麼的？",
  "note": "⭐ 課本每個 App 的固定問法"
 },
 {
  "id": "L38_À_trouver_des_plages_sur",
  "lesson": 38,
  "fr": "À trouver des plages surveillées.",
  "zh": "用來找有救生員的海灘。",
  "note": "課本原句。⭐ 回答 À quoi ça sert ? 用 À＋原形"
 },
 {
  "id": "L38_Oui_celle_qui_est_au_coi",
  "lesson": 38,
  "fr": "Oui, celle qui est au coin de la rue me semble sympa.",
  "zh": "對，街角那間我覺得不錯。",
  "note": "課本暖身 d。🎙 au coin de la rue＝街角"
 },
 {
  "id": "L38_Celui_ci_est_joli_mais_c",
  "lesson": 38,
  "fr": "Celui-ci est joli mais celui-là est encore plus beau !",
  "zh": "這個很好看，但那個更漂亮！",
  "note": "⭐ 課本 Remarques：-ci／-là 拿來對比"
 },
 {
  "id": "L38_Tu_préfères_celui_ci_ou",
  "lesson": 38,
  "fr": "Tu préfères celui-ci ou celui-là ?",
  "zh": "你比較喜歡這個還是那個？",
  "note": "🎙 老師：太太在挑衣服時就會這樣問你"
 },
 {
  "id": "L38_C_est_pas_moi_c_est_eux",
  "lesson": 38,
  "fr": "C'est pas moi, c'est eux.",
  "zh": "不是我，是他們。",
  "note": "🎙 老師用來對比 eux（不是指示代名詞）"
 },
 {
  "id": "L38_On_a_rencontré_des_gens",
  "lesson": 38,
  "fr": "On a rencontré des gens très accueillants.",
  "zh": "我們遇到了很熱情好客的人。",
  "note": "課本練習1c。🎙 accueillant＝welcoming；飯店、公司的接待處叫 l'accueil"
 },
 {
  "id": "L38_J_ai_passé_mon_bac_scien",
  "lesson": 38,
  "fr": "J'ai passé mon bac scientifique.",
  "zh": "我考了理組的高中會考。",
  "note": "⭐ 課本「Pour parler de sa formation」框"
 },
 {
  "id": "L38_Je_me_suis_inscrit_en_mé",
  "lesson": 38,
  "fr": "Je me suis inscrit en médecine dentaire.",
  "zh": "我念的是牙醫系。",
  "note": "⭐ 課本框，Owen 自己填的"
 },
 {
  "id": "L38_J_ai_raté_ma_première_an",
  "lesson": 38,
  "fr": "J'ai raté ma première année d'informatique.",
  "zh": "我資訊系大一沒過。",
  "note": "⭐ 課本框"
 },
 {
  "id": "L38_J_ai_fait_une_année_de_c",
  "lesson": 38,
  "fr": "J'ai fait une année de césure.",
  "zh": "我休學了一年。",
  "note": "⭐ 課本框"
 },
 {
  "id": "L38_J_ai_réussi_mes_examens",
  "lesson": 38,
  "fr": "J'ai réussi mes examens.",
  "zh": "我考試都過了。",
  "note": "⭐ 課本框"
 },
 {
  "id": "L38_Je_suis_étudiant_en_méde",
  "lesson": 38,
  "fr": "Je suis étudiant en médecine dentaire.",
  "zh": "我是牙醫系的學生。",
  "note": "⭐ 課本框，Owen 自己填的"
 },
 {
  "id": "L38_J_ai_passé_mon_bac_mais",
  "lesson": 38,
  "fr": "J'ai passé mon bac, mais je l'ai raté.",
  "zh": "我考了會考，但沒過。",
  "note": "🎙 老師用來分清楚 passer 和 réussir"
 },
 {
  "id": "L38_J_ai_réussi_mon_permis_l",
  "lesson": 38,
  "fr": "J'ai réussi mon permis la deuxième fois.",
  "zh": "我第二次才考到駕照。",
  "note": "🎙 老師自己的經驗"
 },
 {
  "id": "L38_J_ai_eu_mon_permis_dès_l",
  "lesson": 38,
  "fr": "J'ai eu mon permis dès la première fois.",
  "zh": "我第一次就考到駕照了。",
  "note": "🎙 dès 只配 la première fois；第二次以後不用 dès"
 },
 {
  "id": "L38_C_est_ce_qui_nous_plaît",
  "lesson": 38,
  "fr": "C'est ce qui nous plaît beaucoup dans ce métier.",
  "zh": "這就是我們很喜歡這份工作的地方。",
  "note": "課本扉頁。⭐ 本課主文法2 的 c'est ce qui"
 },
 {
  "id": "L38_C_est_vous_qui_m_avez_fa",
  "lesson": 38,
  "fr": "C'est vous qui m'avez fait découvrir le théâtre !",
  "zh": "是您讓我發現了戲劇！",
  "note": "課本原句。⭐ 本課主文法2：C'est vous qui…"
 },
 {
  "id": "L38_Je_vous_remercie_pour_to",
  "lesson": 38,
  "fr": "Je vous remercie pour tout ce que vous m'avez apporté.",
  "zh": "謝謝您給我的一切。",
  "note": "⭐ 課本原句。寫感謝信直接用"
 },
 {
  "id": "L38_Chère_Madame_Lévy_je_ne",
  "lesson": 38,
  "fr": "Chère Madame Lévy, je ne vous oublierai jamais.",
  "zh": "親愛的 Lévy 老師，我永遠不會忘記您。",
  "note": "課本原句。⭐ Chère（陰性）／Cher（陽性）"
 },
 {
  "id": "L38_Ce_sont_des_matières_que",
  "lesson": 38,
  "fr": "Ce sont des matières que j'ai toujours aimées.",
  "zh": "這些是我一直很喜歡的科目。",
  "note": "課本暖身 a。⭐ que＋aimées（第37課：que＝des matières 在前要配合）"
 },
 {
  "id": "L38_Ce_sont_eux_qui_m_ont_pe",
  "lesson": 38,
  "fr": "Ce sont eux qui m'ont permis d'avancer.",
  "zh": "是他們讓我能往前走。",
  "note": "課本暖身 f。🎙 permis＝permettre 的過去分詞"
 },
 {
  "id": "L38_C_est_elles_qui_ont_eu_l",
  "lesson": 38,
  "fr": "C'est elles qui ont eu les meilleures notes.",
  "zh": "是她們拿到最好的成績。",
  "note": "⭐ 課本 Remarques：口語用 c'est"
 },
 {
  "id": "L38_Ce_qu_il_faut_faire_c_es",
  "lesson": 38,
  "fr": "Ce qu'il faut faire, c'est un CV original.",
  "zh": "要做的是一份有特色的履歷。",
  "note": "課本練習3c。🎙 original＝特別的、少見的，不是英文的「原版」"
 },
 {
  "id": "L38_Je_m_invite_à_ton_annive",
  "lesson": 38,
  "fr": "Je m'invite à ton anniversaire.",
  "zh": "我自己跑去你的生日會。",
  "note": "⭐ s'inviter"
 },
 {
  "id": "L38_Vos_papiers",
  "lesson": 38,
  "fr": "Vos papiers !",
  "zh": "證件拿出來！",
  "note": "🎙 法國警察的固定說法"
 },
 {
  "id": "L38_Qu_est_ce_qui_te_plaît_b",
  "lesson": 38,
  "fr": "Qu'est-ce qui te plaît beaucoup dans ton métier ?",
  "zh": "你很喜歡你工作的哪一點？",
  "note": "⭐ 回答用 Ce qui me plaît dans mon métier, c'est…"
 },
 {
  "id": "L38_Je_vais_commencer_dès_lu",
  "lesson": 38,
  "fr": "Je vais commencer dès lundi.",
  "zh": "我從星期一就開始。",
  "note": "⭐ dès"
 },
 {
  "id": "L38_s_inviter",
  "lesson": 38,
  "fr": "s'inviter",
  "zh": "自己找上門、擠進來",
  "note": "🎙 Je m'invite à ton anniversaire."
 },
 {
  "id": "L38_nombreux_nombreuse",
  "lesson": 38,
  "fr": "nombreux, nombreuse",
  "zh": "很多的",
  "note": "🎙 ← nombre（數字）；英文 numerous"
 },
 {
  "id": "L38_la_protection_solaire",
  "lesson": 38,
  "fr": "la protection solaire",
  "zh": "防曬",
  "note": "contre le soleil"
 },
 {
  "id": "L38_l_indice_UV_m",
  "lesson": 38,
  "fr": "l'indice UV (m.)",
  "zh": "紫外線指數",
  "note": ""
 },
 {
  "id": "L38_un_critère",
  "lesson": 38,
  "fr": "un critère",
  "zh": "條件、標準",
  "note": "des critères précis"
 },
 {
  "id": "L38_un_galet",
  "lesson": 38,
  "fr": "un galet",
  "zh": "（海邊）圓石頭",
  "note": "🎙 磨圓的那種；尖的叫 un caillou。台灣花蓮、宜蘭的海灘就是 galets"
 },
 {
  "id": "L38_un_caillou",
  "lesson": 38,
  "fr": "un caillou",
  "zh": "小石頭",
  "note": "🎙 rock，邊比較尖"
 },
 {
  "id": "L38_surveillé_surveillée",
  "lesson": 38,
  "fr": "surveillé, surveillée",
  "zh": "有人看守的",
  "note": "une plage surveillée＝有救生員的海灘"
 },
 {
  "id": "L38_veiller_sur",
  "lesson": 38,
  "fr": "veiller sur",
  "zh": "照看、守護",
  "note": "🎙 Tu veilles sur ta fille."
 },
 {
  "id": "L38_un_maître_nageur",
  "lesson": 38,
  "fr": "un maître nageur",
  "zh": "救生員",
  "note": "🎙 maître＝老師、師傅；nageur＝游泳的人"
 },
 {
  "id": "L38_autorisé_autorisée",
  "lesson": 38,
  "fr": "autorisé, autorisée",
  "zh": "允許的",
  "note": "les chiens sont autorisés"
 },
 {
  "id": "L38_interdit_interdite",
  "lesson": 38,
  "fr": "interdit, interdite",
  "zh": "禁止的",
  "note": "🎙 有人比較喜歡禁狗的海灘，因為比較乾淨"
 },
 {
  "id": "L38_les_papiers_m",
  "lesson": 38,
  "fr": "les papiers (m.)",
  "zh": "證件",
  "note": "🎙 法國警察會說 Vos papiers !＝出示證件"
 },
 {
  "id": "L38_un_parcours",
  "lesson": 38,
  "fr": "un parcours",
  "zh": "經歷、路線",
  "note": "mon parcours scolaire／professionnel"
 },
 {
  "id": "L38_le_bac",
  "lesson": 38,
  "fr": "le bac",
  "zh": "高中畢業會考",
  "note": "＝le baccalauréat"
 },
 {
  "id": "L38_passer_un_examen",
  "lesson": 38,
  "fr": "passer un examen",
  "zh": "參加考試",
  "note": "⚠️⚠️ 🎙 passer ≠ 考過，只是去考。J'ai passé mon bac, mais je l'ai raté."
 },
 {
  "id": "L38_réussir_un_examen",
  "lesson": 38,
  "fr": "réussir un examen",
  "zh": "考過",
  "note": ""
 },
 {
  "id": "L38_rater_un_examen",
  "lesson": 38,
  "fr": "rater un examen",
  "zh": "考砸、沒過",
  "note": "🎙 fail"
 },
 {
  "id": "L38_s_inscrire_en",
  "lesson": 38,
  "fr": "s'inscrire en",
  "zh": "註冊、報名（某科系）",
  "note": "Je me suis inscrit en médecine dentaire."
 },
 {
  "id": "L38_une_année_de_césure",
  "lesson": 38,
  "fr": "une année de césure",
  "zh": "休學年、空檔年",
  "note": "🎙 gap year"
 },
 {
  "id": "L38_le_permis_de_conduire",
  "lesson": 38,
  "fr": "le permis de conduire",
  "zh": "駕照",
  "note": "🎙 permis 也是 permettre 的過去分詞：允許你開車的那張紙"
 },
 {
  "id": "L38_dès",
  "lesson": 38,
  "fr": "dès",
  "zh": "從…起就",
  "note": "🎙 dès lundi（從星期一就開始）、dès le début、dès la première fois（第一次就…）"
 },
 {
  "id": "L38_intégrer",
  "lesson": 38,
  "fr": "intégrer",
  "zh": "進入（某學校、團體）",
  "note": "intégrer le collège"
 },
 {
  "id": "L38_une_révélation",
  "lesson": 38,
  "fr": "une révélation",
  "zh": "啟發、讓人大開眼界的事",
  "note": ""
 },
 {
  "id": "L38_motivant_motivante",
  "lesson": 38,
  "fr": "motivant, motivante",
  "zh": "激勵人的",
  "note": ""
 },
 {
  "id": "L38_captivant_captivante",
  "lesson": 38,
  "fr": "captivant, captivante",
  "zh": "吸引人的",
  "note": ""
 },
 {
  "id": "L38_bienveillant_bienveillan",
  "lesson": 38,
  "fr": "bienveillant, bienveillante",
  "zh": "善意的、為人著想的",
  "note": "🎙 bien＝好；鼓勵你、希望你好的人"
 },
 {
  "id": "L38_malveillant_malveillante",
  "lesson": 38,
  "fr": "malveillant, malveillante",
  "zh": "惡意的",
  "note": "🎙 mal＝壞；希望你失敗的人"
 },
 {
  "id": "L38_la_rigueur",
  "lesson": 38,
  "fr": "la rigueur",
  "zh": "嚴謹、嚴格",
  "note": ""
 },
 {
  "id": "L38_sévère",
  "lesson": 38,
  "fr": "sévère",
  "zh": "嚴厲的",
  "note": "une façon trop sévère de me noter"
 },
 {
  "id": "L38_une_appréciation",
  "lesson": 38,
  "fr": "une appréciation",
  "zh": "（老師的）評語",
  "note": ""
 },
 {
  "id": "L38_une_piste_de_lecture",
  "lesson": 38,
  "fr": "une piste de lecture",
  "zh": "閱讀方向、推薦書單",
  "note": ""
 },
 {
  "id": "L38_le_dévouement",
  "lesson": 38,
  "fr": "le dévouement",
  "zh": "奉獻、全心投入",
  "note": ""
 },
 {
  "id": "L38_un_une_élève",
  "lesson": 38,
  "fr": "un, une élève",
  "zh": "學生（幼稚園到高中）",
  "note": "🎙 大學才叫 étudiant"
 },
 {
  "id": "L38_un_étudiant_une_étudiant",
  "lesson": 38,
  "fr": "un étudiant, une étudiante",
  "zh": "大學生",
  "note": "être étudiant en informatique"
 },
 {
  "id": "L38_un_enseignant_une_enseig",
  "lesson": 38,
  "fr": "un enseignant, une enseignante",
  "zh": "老師",
  "note": "＝un professeur；🎙 最常說 le prof"
 },
 {
  "id": "L38_enseigner",
  "lesson": 38,
  "fr": "enseigner",
  "zh": "教",
  "note": "🎙 to teach"
 },
 {
  "id": "L38_la_salle_de_classe",
  "lesson": 38,
  "fr": "la salle de classe",
  "zh": "教室",
  "note": "être en classe＝在上課"
 },
 {
  "id": "L38_avoir_bac_4",
  "lesson": 38,
  "fr": "avoir bac +4",
  "zh": "大學念了四年",
  "note": "🎙 bac 之後念幾年就加幾；醫生到 +10"
 },
 {
  "id": "L38_arrêter_ses_études",
  "lesson": 38,
  "fr": "arrêter ses études",
  "zh": "不念了、輟學",
  "note": "≠ commencer ses études"
 },
 {
  "id": "L38_être_en_première_année",
  "lesson": 38,
  "fr": "être en première année",
  "zh": "大一",
  "note": "première année de master＝碩一"
 },
 {
  "id": "L38_la_fac_de_droit",
  "lesson": 38,
  "fr": "la fac de droit",
  "zh": "法學院",
  "note": "🎙 la fac＝大學（口語）"
 },
 {
  "id": "L38_la_formation_en_alternan",
  "lesson": 38,
  "fr": "la formation en alternance",
  "zh": "建教合作、邊工作邊念",
  "note": "🎙 公司幫你付學費，碩士畢業時已經有兩年經驗"
 },
 {
  "id": "L38_avoir_une_bonne_note",
  "lesson": 38,
  "fr": "avoir une bonne note",
  "zh": "拿到好成績",
  "note": "≠ une mauvaise note"
 },
 {
  "id": "L38_noter",
  "lesson": 38,
  "fr": "noter",
  "zh": "打分數",
  "note": "＝mettre une note"
 },
 {
  "id": "L38_la_mention",
  "lesson": 38,
  "fr": "la mention",
  "zh": "（成績）等第",
  "note": "assez bien ≥12／bien ≥14／très bien ≥16（滿分 20）"
 },
 {
  "id": "L38_redoubler",
  "lesson": 38,
  "fr": "redoubler",
  "zh": "留級、重讀一年",
  "note": "redoubler une classe／une année"
 },
 {
  "id": "L38_la_licence",
  "lesson": 38,
  "fr": "la licence",
  "zh": "學士（國立，bac +3）",
  "note": "un bachelor 是私立的，也算 +3"
 },
 {
  "id": "L38_le_master",
  "lesson": 38,
  "fr": "le master",
  "zh": "碩士（bac +5）",
  "note": "M1＝bac +4、M2＝bac +5"
 },
 {
  "id": "L39_Acceptez_vous_de_m_ajout",
  "lesson": 39,
  "fr": "Acceptez-vous de m'ajouter à vos contacts ?",
  "zh": "您願意把我加為聯絡人嗎？",
  "note": "課本範本①。⭐ accepter de＋原形"
 },
 {
  "id": "L39_Pouvez_vous_m_accepter_d",
  "lesson": 39,
  "fr": "Pouvez-vous m'accepter dans votre réseau ?",
  "zh": "您可以接受我加入您的人脈嗎？",
  "note": "課本範本②。⭐ pouvoir＋原形，不加 de"
 },
 {
  "id": "L39_Elle_se_demande_si_le_CV",
  "lesson": 39,
  "fr": "Elle se demande si le CV est utile.",
  "zh": "她在想履歷有沒有用。",
  "note": "課本原句。⭐ si＝是否"
 },
 {
  "id": "L39_Je_me_demande_si_c_est_b",
  "lesson": 39,
  "fr": "Je me demande si c'est bien de boire du café.",
  "zh": "我在想喝咖啡好不好。",
  "note": "🎙 老師的例子：Est-ce que c'est bien de boire du café ? → Je me demande si…"
 },
 {
  "id": "L39_J_explique_ce_qui_m_inté",
  "lesson": 39,
  "fr": "J'explique ce qui m'intéresse dans ce poste.",
  "zh": "我說明這個職位哪裡吸引我。",
  "note": "課本練習3。🎙 老師：這句很好用"
 },
 {
  "id": "L39_J_aime_beaucoup_l_ambian",
  "lesson": 39,
  "fr": "J'aime beaucoup l'ambiance de ta maison.",
  "zh": "我很喜歡你家的氣氛。",
  "note": "🎙 ambiance 的用法"
 },
 {
  "id": "L39_Après_deux_ans_de_format",
  "lesson": 39,
  "fr": "Après deux ans de formation, je vais devenir pâtissier.",
  "zh": "受訓兩年之後，我要當甜點師傅。",
  "note": "課本框＋🎙 老師的例子"
 },
 {
  "id": "L39_Moi_aussi_j_ai_besoin_de",
  "lesson": 39,
  "fr": "Moi aussi, j'ai besoin de changement, c'est certain.",
  "zh": "我也需要改變，這是肯定的。",
  "note": "課本測驗。⭐ c'est certain＝表達「很明顯」（p.163 框）"
 },
 {
  "id": "L39_Ça_fait_longtemps_que_je",
  "lesson": 39,
  "fr": "Ça fait longtemps que je n'ai pas fait de CV en français.",
  "zh": "我很久沒有寫法文履歷了。",
  "note": "⭐ ça fait longtemps que＋ne…pas"
 },
 {
  "id": "L39_Désolée_pour_le_petit_re",
  "lesson": 39,
  "fr": "Désolée pour le petit retard aujourd'hui.",
  "zh": "今天晚了一點，抱歉。",
  "note": "⭐ 道歉的固定說法"
 },
 {
  "id": "L39_Elle_aimerait_savoir",
  "lesson": 39,
  "fr": "Elle aimerait savoir…",
  "zh": "她想知道…",
  "note": "🎙 老師：aimer savoir 實際上用條件式 aimerait，⛔ 不說 elle aime savoir"
 },
 {
  "id": "L39_Vous_y_pensez_vraiment_F",
  "lesson": 39,
  "fr": "Vous y pensez vraiment ? Faites le point.",
  "zh": "你真的這麼想嗎？先盤點一下自己。",
  "note": "❓ 不認得 faire le point → 看看自己現在在哪裡（🎙 faire le point sur les finances）；＝faire un bilan"
 },
 {
  "id": "L39_Je_me_demande_comment",
  "lesson": 39,
  "fr": "Je me demande comment…",
  "zh": "我在想該怎麼…",
  "note": "間接地問（本課主文法）"
 },
 {
  "id": "L39_Merci_d_avance",
  "lesson": 39,
  "fr": "Merci d'avance.",
  "zh": "先謝謝您了。",
  "note": "結尾"
 },
 {
  "id": "L39_Merci_pour_votre_réponse",
  "lesson": 39,
  "fr": "Merci pour votre réponse.",
  "zh": "謝謝您的回覆。",
  "note": "回覆別人之後"
 },
 {
  "id": "L39_un_réseau_professionnel",
  "lesson": 39,
  "fr": "un réseau professionnel",
  "zh": "職場人脈網站",
  "note": "🎙 例：LinkedIn"
 },
 {
  "id": "L39_neutre",
  "lesson": 39,
  "fr": "neutre",
  "zh": "中性的、素的",
  "note": "🎙 照片沒有背景，只有你的臉"
 },
 {
  "id": "L39_un_employeur_une_employe",
  "lesson": 39,
  "fr": "un employeur, une employeuse",
  "zh": "雇主",
  "note": ""
 },
 {
  "id": "L39_ajouter_à_ses_contacts",
  "lesson": 39,
  "fr": "ajouter à ses contacts",
  "zh": "加為聯絡人",
  "note": ""
 },
 {
  "id": "L39_être_bien_placé_bien_pla",
  "lesson": 39,
  "fr": "être bien placé, bien placée",
  "zh": "排名很前面、位置好",
  "note": "🎙 in a good place"
 },
 {
  "id": "L39_le_classement_mondial",
  "lesson": 39,
  "fr": "le classement mondial",
  "zh": "世界排名",
  "note": ""
 },
 {
  "id": "L39_un_jour_férié",
  "lesson": 39,
  "fr": "un jour férié",
  "zh": "國定假日",
  "note": "🎙 你不能選的假"
 },
 {
  "id": "L39_les_jours_de_repos_m",
  "lesson": 39,
  "fr": "les jours de repos (m.)",
  "zh": "休息日",
  "note": "repos＝休息"
 },
 {
  "id": "L39_un_salarié_une_salariée",
  "lesson": 39,
  "fr": "un salarié, une salariée",
  "zh": "受薪員工",
  "note": "＝un employé"
 },
 {
  "id": "L39_en_principe",
  "lesson": 39,
  "fr": "en principe",
  "zh": "原則上",
  "note": ""
 },
 {
  "id": "L39_la_beauté",
  "lesson": 39,
  "fr": "la beauté",
  "zh": "美容業",
  "note": "🎙 化妝品牌、整形…"
 },
 {
  "id": "L39_le_bien_être",
  "lesson": 39,
  "fr": "le bien-être",
  "zh": "身心健康產業",
  "note": "🎙 運動、瑜伽都算"
 },
 {
  "id": "L39_la_communication",
  "lesson": 39,
  "fr": "la communication",
  "zh": "公關、溝通",
  "note": "🎙 PR"
 },
 {
  "id": "L39_l_informatique_f",
  "lesson": 39,
  "fr": "l'informatique (f.)",
  "zh": "資訊業",
  "note": "🎙 跟電腦有關的一切"
 },
 {
  "id": "L39_le_management",
  "lesson": 39,
  "fr": "le management",
  "zh": "管理",
  "note": "🎙 管人"
 },
 {
  "id": "L39_le_marketing",
  "lesson": 39,
  "fr": "le marketing",
  "zh": "行銷",
  "note": ""
 },
 {
  "id": "L39_le_nettoyage",
  "lesson": 39,
  "fr": "le nettoyage",
  "zh": "清潔業",
  "note": ""
 },
 {
  "id": "L39_le_numérique",
  "lesson": 39,
  "fr": "le numérique",
  "zh": "數位產業",
  "note": "跟 informatique 很像"
 },
 {
  "id": "L39_la_restauration",
  "lesson": 39,
  "fr": "la restauration",
  "zh": "餐飲業",
  "note": ""
 },
 {
  "id": "L39_le_secteur_médical",
  "lesson": 39,
  "fr": "le secteur médical",
  "zh": "醫療業",
  "note": "🎙 Owen 的行業"
 },
 {
  "id": "L39_l_agent_d_entretien_l_ag",
  "lesson": 39,
  "fr": "l'agent d'entretien, l'agente d'entretien",
  "zh": "清潔人員",
  "note": "🎙 比 nettoyage 好聽的說法"
 },
 {
  "id": "L39_le_chef_d_entreprise_la",
  "lesson": 39,
  "fr": "le chef d'entreprise, la cheffe d'entreprise",
  "zh": "企業主、老闆",
  "note": "＝l'entrepreneur(e)＝🎙 le patron"
 },
 {
  "id": "L39_le_coiffeur_la_coiffeuse",
  "lesson": 39,
  "fr": "le coiffeur, la coiffeuse",
  "zh": "美髮師",
  "note": ""
 },
 {
  "id": "L39_l_esthéticien_l_esthétic",
  "lesson": 39,
  "fr": "l'esthéticien, l'esthéticienne",
  "zh": "美容師",
  "note": "🎙 做臉、除毛、修眉"
 },
 {
  "id": "L39_le_formateur_la_formatri",
  "lesson": 39,
  "fr": "le formateur, la formatrice",
  "zh": "培訓講師",
  "note": "🎙 做一整套課程讓人買的人"
 },
 {
  "id": "L39_l_ingénieur_l_ingénieure",
  "lesson": 39,
  "fr": "l'ingénieur, l'ingénieure",
  "zh": "工程師",
  "note": ""
 },
 {
  "id": "L39_le_manucure_la_manucure",
  "lesson": 39,
  "fr": "le manucure, la manucure",
  "zh": "美甲師",
  "note": ""
 },
 {
  "id": "L39_le_masseur_la_masseuse",
  "lesson": 39,
  "fr": "le masseur, la masseuse",
  "zh": "按摩師",
  "note": ""
 },
 {
  "id": "L39_le_secrétaire_la_secréta",
  "lesson": 39,
  "fr": "le secrétaire, la secrétaire",
  "zh": "秘書",
  "note": ""
 },
 {
  "id": "L39_le_tatoueur_la_tatoueuse",
  "lesson": 39,
  "fr": "le tatoueur, la tatoueuse",
  "zh": "刺青師",
  "note": "🎙 un tatouage＝刺青"
 },
 {
  "id": "L39_le_boulanger_la_boulangè",
  "lesson": 39,
  "fr": "le boulanger, la boulangère",
  "zh": "麵包師傅",
  "note": "🎙 法國很多店是 boulangerie-pâtisserie 一起"
 },
 {
  "id": "L39_le_pâtissier_la_pâtissiè",
  "lesson": 39,
  "fr": "le pâtissier, la pâtissière",
  "zh": "甜點師傅",
  "note": "🎙 做蛋糕的；同一家店裡可能各有一個人"
 },
 {
  "id": "L39_l_ambiance_de_travail_f",
  "lesson": 39,
  "fr": "l'ambiance de travail (f.)",
  "zh": "工作氣氛",
  "note": "🎙 同事友不友善；J'aime beaucoup l'ambiance de ta maison."
 },
 {
  "id": "L39_le_coworking",
  "lesson": 39,
  "fr": "le coworking",
  "zh": "共同工作空間",
  "note": "同一個地方、不同公司"
 },
 {
  "id": "L39_l_emploi_m",
  "lesson": 39,
  "fr": "l'emploi (m.)",
  "zh": "工作、職位",
  "note": "＝le job (fam.)＝le poste＝le travail"
 },
 {
  "id": "L39_l_employé_l_employée",
  "lesson": 39,
  "fr": "l'employé, l'employée",
  "zh": "員工",
  "note": "＝le/la salarié(e)"
 },
 {
  "id": "L39_l_entreprise_f",
  "lesson": 39,
  "fr": "l'entreprise (f.)",
  "zh": "公司",
  "note": "＝la société"
 },
 {
  "id": "L39_les_horaires_m",
  "lesson": 39,
  "fr": "les horaires (m.)",
  "zh": "上班時間",
  "note": ""
 },
 {
  "id": "L39_le_local",
  "lesson": 39,
  "fr": "le local",
  "zh": "工作場地",
  "note": "🎙 可以租一個 local"
 },
 {
  "id": "L39_le_matériel",
  "lesson": 39,
  "fr": "le matériel",
  "zh": "工作器材",
  "note": "🎙 老師的是電腦和書"
 },
 {
  "id": "L39_le_tarif",
  "lesson": 39,
  "fr": "le tarif",
  "zh": "（服務的）價格",
  "note": "⛔ 不是薪水"
 },
 {
  "id": "L39_le_travail_à_distance",
  "lesson": 39,
  "fr": "le travail à distance",
  "zh": "遠端工作",
  "note": "≠ en présentiel（到場）"
 },
 {
  "id": "L39_le_travail_en_équipe",
  "lesson": 39,
  "fr": "le travail en équipe",
  "zh": "團隊合作",
  "note": "＝collaboratif"
 },
 {
  "id": "L39_le_travailleur_indépenda",
  "lesson": 39,
  "fr": "le travailleur indépendant, la travailleuse indépendante",
  "zh": "自由工作者",
  "note": ""
 },
 {
  "id": "L39_les_activités_extra_prof",
  "lesson": 39,
  "fr": "les activités extra-professionnelles (f.)",
  "zh": "工作以外的活動",
  "note": "＝les centres d'intérêt (m.)"
 },
 {
  "id": "L39_les_centres_d_intérêt_m",
  "lesson": 39,
  "fr": "les centres d'intérêt (m.)",
  "zh": "興趣（履歷欄位）",
  "note": ""
 },
 {
  "id": "L39_l_annonce_f",
  "lesson": 39,
  "fr": "l'annonce (f.)",
  "zh": "公告、徵才廣告",
  "note": "＝l'offre d'emploi (f.)"
 },
 {
  "id": "L39_l_offre_d_emploi_f",
  "lesson": 39,
  "fr": "l'offre d'emploi (f.)",
  "zh": "職缺",
  "note": "🎙 像 104 上的"
 },
 {
  "id": "L39_le_candidat_la_candidate",
  "lesson": 39,
  "fr": "le candidat, la candidate",
  "zh": "應徵者",
  "note": ""
 },
 {
  "id": "L39_la_compétence",
  "lesson": 39,
  "fr": "la compétence",
  "zh": "能力、技能",
  "note": "🎙 履歷寫語言和會用的軟體"
 },
 {
  "id": "L39_le_curriculum_vitae",
  "lesson": 39,
  "fr": "le curriculum vitae",
  "zh": "履歷",
  "note": "＝le CV"
 },
 {
  "id": "L39_l_entretien_d_embauche_m",
  "lesson": 39,
  "fr": "l'entretien d'embauche (m.)",
  "zh": "工作面試",
  "note": "🎙 entretien＝談話"
 },
 {
  "id": "L39_l_expérience_professionn",
  "lesson": 39,
  "fr": "l'expérience professionnelle (f.)",
  "zh": "工作經歷",
  "note": ""
 },
 {
  "id": "L39_le_parcours",
  "lesson": 39,
  "fr": "le parcours",
  "zh": "經歷、歷程",
  "note": "第38課回鍋"
 },
 {
  "id": "L39_la_recherche_d_emploi",
  "lesson": 39,
  "fr": "la recherche d'emploi",
  "zh": "求職",
  "note": ""
 },
 {
  "id": "L39_le_recrutement",
  "lesson": 39,
  "fr": "le recrutement",
  "zh": "招募",
  "note": "recruter；🎙 RH 的工作"
 },
 {
  "id": "L39_actualiser_son_CV",
  "lesson": 39,
  "fr": "actualiser son CV",
  "zh": "更新履歷",
  "note": "🎙 actualiser＝refresh；調整是 ajuster"
 },
 {
  "id": "L40_Je_ne_m_y_intéresse_pas",
  "lesson": 40,
  "fr": "Je ne m'y intéresse pas.",
  "zh": "我對這個沒興趣。",
  "note": "課本原句。⭐ 反身代名詞 m' 在前、y 在後"
 },
 {
  "id": "L40_Il_demande_à_son_amie_si",
  "lesson": 40,
  "fr": "Il demande à son amie si elle veut changer de métier.",
  "zh": "他問他的朋友想不想換工作。",
  "note": "課本練習2a：Est-ce que tu veux… → si elle veut…（🎙 son amie 是女的 → elle）"
 },
 {
  "id": "L40_Karima_a_12_ans_Elle_est",
  "lesson": 40,
  "fr": "Karima a 12 ans. Elle est au collège.",
  "zh": "卡莉瑪十二歲，在念國中。",
  "note": "課本練習3a。⭐ collège＝國中"
 },
 {
  "id": "L40_avoir_soif_de_connaissan",
  "lesson": 40,
  "fr": "avoir soif de connaissances",
  "zh": "求知若渴",
  "note": "🎙 老師說的。avoir soif de ＋ 名詞＝渴望…"
 },
 {
  "id": "L40_Cela_nous_fait_peur",
  "lesson": 40,
  "fr": "Cela nous fait peur.",
  "zh": "這讓我們害怕。",
  "note": "課本原句。⭐ 表達害怕"
 },
 {
  "id": "L40_Nous_sommes_inquiets",
  "lesson": 40,
  "fr": "Nous sommes inquiets.",
  "zh": "我們很擔心。",
  "note": "課本原句。⭐ 表達擔心"
 },
 {
  "id": "L40_Nous_avons_peur_pour_not",
  "lesson": 40,
  "fr": "Nous avons peur pour notre faune et notre flore.",
  "zh": "我們為我們的動物和植物擔心。",
  "note": "課本原句。avoir peur pour＝替…擔心；🎙 老師：nous avons peur pour nos enfants 也很常說"
 },
 {
  "id": "L40_Le_Groupement_Astre_a_dé",
  "lesson": 40,
  "fr": "Le Groupement Astre a décidé d'agir à son échelle.",
  "zh": "Astre 團體決定在自己能做到的範圍行動。",
  "note": "課本原句。🎙 沒辦法解決整個問題，但能在自己的規模上幫一點"
 },
 {
  "id": "L40_Ce_sont_les_petits_geste",
  "lesson": 40,
  "fr": "Ce sont les petits gestes qui comptent.",
  "zh": "重要的是那些小小的舉動。",
  "note": "課本原句。⭐ ce sont … qui＝強調句（第38課）"
 },
 {
  "id": "L40_Chacun_peut_aider_à_prés",
  "lesson": 40,
  "fr": "Chacun peut aider à préserver la biodiversité.",
  "zh": "每個人都可以幫忙保護生物多樣性。",
  "note": "課本原句。⭐ 表達能力"
 },
 {
  "id": "L40_Fabriques_en_toi_même",
  "lesson": 40,
  "fr": "Fabriques-en toi-même.",
  "zh": "自己做一些。",
  "note": "課本原句。⭐ tu 形 ＋ en → 加 -s，連音唸 [z]"
 },
 {
  "id": "L40_Respecte_les_Ne_leur_don",
  "lesson": 40,
  "fr": "Respecte-les ! Ne leur donne pas à manger !",
  "zh": "尊重牠們！不要餵牠們！",
  "note": "課本練習5a。⭐ 動物是「對誰」→ leur，⛔ 不用 y"
 },
 {
  "id": "L40_J_ai_la_trentaine",
  "lesson": 40,
  "fr": "J'ai la trentaine.",
  "zh": "我三十幾歲。",
  "note": "🎙 老師的例子"
 },
 {
  "id": "L40_Moi_aussi_j_y_pense_depu",
  "lesson": 40,
  "fr": "Moi aussi, j'y pense depuis toujours.",
  "zh": "我也是，我一直都想做這件事。",
  "note": "🎙 她的例子：有人說想去跳傘（sauter en parachute）時這樣回"
 },
 {
  "id": "L40_C_est_très_important_il",
  "lesson": 40,
  "fr": "C'est très important, il faut en acheter. Achetez-en !",
  "zh": "這很重要，一定要買。去買吧！",
  "note": "🎙 示範 vous 的命令式 ＋ en"
 },
 {
  "id": "L40_Laisse_moi",
  "lesson": 40,
  "fr": "Laisse-moi.",
  "zh": "別管我。",
  "note": "🎙 laisser ＋ 命令式 ＋ moi"
 },
 {
  "id": "L40_Ne_la_laisse_pas_sans_su",
  "lesson": 40,
  "fr": "Ne la laisse pas sans surveillance.",
  "zh": "別讓她沒人看著。",
  "note": "🎙 她順口舉的例子（sans surveillance＝沒人照看）"
 },
 {
  "id": "L40_l_Irak",
  "lesson": 40,
  "fr": "l'Irak",
  "zh": "伊拉克（陽性）",
  "note": "🎉 亮點：很快答出來，老師說很多法國人都不知道"
 },
 {
  "id": "L40_les_déchets",
  "lesson": 40,
  "fr": "les déchets",
  "zh": "垃圾、廢棄物",
  "note": "m.pl.｜🎙 地上的垃圾；垃圾桶是 la poubelle"
 },
 {
  "id": "L40_la_poubelle",
  "lesson": 40,
  "fr": "la poubelle",
  "zh": "垃圾桶",
  "note": "f.｜"
 },
 {
  "id": "L40_quotidiennement",
  "lesson": 40,
  "fr": "quotidiennement",
  "zh": "每天",
  "note": "adv.｜quotidien 每天的"
 },
 {
  "id": "L40_constater",
  "lesson": 40,
  "fr": "constater",
  "zh": "注意到、確認",
  "note": "v.｜🎙 to notice"
 },
 {
  "id": "L40_un_espace_protégé",
  "lesson": 40,
  "fr": "un espace protégé",
  "zh": "保護區",
  "note": "m.｜protégé＝受保護的"
 },
 {
  "id": "L40_polluer",
  "lesson": 40,
  "fr": "polluer",
  "zh": "污染",
  "note": "v.｜la pollution plastique 塑膠污染"
 },
 {
  "id": "L40_même",
  "lesson": 40,
  "fr": "même",
  "zh": "甚至",
  "note": "adv.｜On les retrouve même dans les déserts."
 },
 {
  "id": "L40_une_centaine",
  "lesson": 40,
  "fr": "une centaine",
  "zh": "一百左右",
  "note": "f.｜🎙 des centaines de milliers＝幾十萬"
 },
 {
  "id": "L40_la_faune",
  "lesson": 40,
  "fr": "la faune",
  "zh": "（一個地區的）動物",
  "note": "f.｜🎙 所有動物的總稱"
 },
 {
  "id": "L40_la_flore",
  "lesson": 40,
  "fr": "la flore",
  "zh": "（一個地區的）植物",
  "note": "f.｜🎙 所有植物的總稱"
 },
 {
  "id": "L40_l_avenir",
  "lesson": 40,
  "fr": "l'avenir",
  "zh": "未來",
  "note": "m.｜🎙 à venir＝將要來的；也可以說 le futur"
 },
 {
  "id": "L40_se_mobiliser",
  "lesson": 40,
  "fr": "se mobiliser",
  "zh": "動起來、一起行動",
  "note": "v.｜"
 },
 {
  "id": "L40_à_son_échelle",
  "lesson": 40,
  "fr": "à son échelle",
  "zh": "在自己能做到的範圍",
  "note": "loc.｜🎙 une échelle＝梯子，也是「規模」"
 },
 {
  "id": "L40_un_geste",
  "lesson": 40,
  "fr": "un geste",
  "zh": "動作、舉動",
  "note": "m.｜les petits gestes 小小的舉動"
 },
 {
  "id": "L40_multiplier",
  "lesson": 40,
  "fr": "multiplier",
  "zh": "增加、倍增",
  "note": "v.｜"
 },
 {
  "id": "L40_sans_doute",
  "lesson": 40,
  "fr": "sans doute",
  "zh": "大概、想必",
  "note": "loc.｜🎙 字面是「沒有懷疑」"
 },
 {
  "id": "L40_consister_à",
  "lesson": 40,
  "fr": "consister à",
  "zh": "就是（做某事）",
  "note": "v.｜Cela consiste à nettoyer…"
 },
 {
  "id": "L40_individuellement",
  "lesson": 40,
  "fr": "individuellement",
  "zh": "個人地",
  "note": "adv.｜↔ collectivement 集體地"
 },
 {
  "id": "L40_un_jury",
  "lesson": 40,
  "fr": "un jury",
  "zh": "評審團",
  "note": "m.｜la délibération du jury 評審討論"
 },
 {
  "id": "L40_une_étape",
  "lesson": 40,
  "fr": "une étape",
  "zh": "步驟、階段",
  "note": "f.｜🎙 環法自行車賽每天一個 étape；⚠️ 不是 un étage（樓層）"
 },
 {
  "id": "L40_la_biodiversité",
  "lesson": 40,
  "fr": "la biodiversité",
  "zh": "生物多樣性",
  "note": "f.｜"
 },
 {
  "id": "L40_respirer",
  "lesson": 40,
  "fr": "respirer",
  "zh": "呼吸",
  "note": "v.｜"
 },
 {
  "id": "L40_réguler",
  "lesson": 40,
  "fr": "réguler",
  "zh": "調節",
  "note": "v.｜🎙 ＝contrôler"
 },
 {
  "id": "L40_la_disparition",
  "lesson": 40,
  "fr": "la disparition",
  "zh": "消失",
  "note": "f.｜disparaître 消失"
 },
 {
  "id": "L40_une_espèce",
  "lesson": 40,
  "fr": "une espèce",
  "zh": "物種",
  "note": "f.｜"
 },
 {
  "id": "L40_la_destruction",
  "lesson": 40,
  "fr": "la destruction",
  "zh": "破壞",
  "note": "f.｜"
 },
 {
  "id": "L40_le_milieu_naturel",
  "lesson": 40,
  "fr": "le milieu naturel",
  "zh": "自然棲地",
  "note": "m.｜🎙 動物原本住的地方"
 },
 {
  "id": "L40_la_surexploitation",
  "lesson": 40,
  "fr": "la surexploitation",
  "zh": "過度開發",
  "note": "f.｜sur-＝過度"
 },
 {
  "id": "L40_les_ressources",
  "lesson": 40,
  "fr": "les ressources",
  "zh": "資源",
  "note": "f.pl.｜"
 },
 {
  "id": "L40_le_changement_climatique",
  "lesson": 40,
  "fr": "le changement climatique",
  "zh": "氣候變遷",
  "note": "m.｜"
 },
 {
  "id": "L40_préserver",
  "lesson": 40,
  "fr": "préserver",
  "zh": "保護、保存",
  "note": "v.｜"
 },
 {
  "id": "L40_un_appareil_cassé",
  "lesson": 40,
  "fr": "un appareil cassé",
  "zh": "壞掉的電器",
  "note": "m.｜"
 },
 {
  "id": "L40_trier",
  "lesson": 40,
  "fr": "trier",
  "zh": "（垃圾）分類",
  "note": "v.｜🎙 faire le tri 做分類"
 },
 {
  "id": "L40_laisser",
  "lesson": 40,
  "fr": "laisser",
  "zh": "讓、留下",
  "note": "v.｜🎙 Laisse-moi.＝別管我"
 },
 {
  "id": "L40_gaspiller",
  "lesson": 40,
  "fr": "gaspiller",
  "zh": "浪費",
  "note": "v.｜le gaspillage 浪費"
 },
 {
  "id": "L40_se_dégrader",
  "lesson": 40,
  "fr": "se dégrader",
  "zh": "變糟、惡化",
  "note": "v.｜"
 },
 {
  "id": "L41_C_est_du_gaspillage",
  "lesson": 41,
  "fr": "C'est du gaspillage !",
  "zh": "這是浪費！",
  "note": "🎙 老師的例子：食物沒吃完"
 },
 {
  "id": "L41_un_produit_polluant",
  "lesson": 41,
  "fr": "un produit polluant",
  "zh": "會造成污染的產品",
  "note": "課本手寫補充"
 },
 {
  "id": "L41_sauver_la_planète",
  "lesson": 41,
  "fr": "sauver la planète",
  "zh": "拯救地球",
  "note": "課本詞彙表"
 },
 {
  "id": "L41_Pour_que_tu_sois_en_form",
  "lesson": 41,
  "fr": "Pour que tu sois en forme, je te conseille de faire du yoga.",
  "zh": "為了讓你保持健康，我建議你做瑜伽。",
  "note": "🎙 老師：給建議很常用 pour que"
 },
 {
  "id": "L41_Pour_qu_il_comprenne_pou",
  "lesson": 41,
  "fr": "Pour qu'il comprenne, pour que nous comprenions.",
  "zh": "為了讓他懂、為了讓我們懂。",
  "note": "🎙 老師示範：nous 形才不一樣"
 },
 {
  "id": "L41_Je_suis_matinal",
  "lesson": 41,
  "fr": "Je suis matinal.",
  "zh": "我是早起的人。",
  "note": "🎙 老師的例子（女生說 matinale）"
 },
 {
  "id": "L41_Si_tu_en_veux_tu_peux_en",
  "lesson": 41,
  "fr": "Si tu en veux, tu peux en prendre.",
  "zh": "你想要的話，可以拿一些。",
  "note": "🎙 請你吃 financiers 時說的。⭐ en 放在 prendre 前（拿的是蛋糕），⛔ 不是 en peux prendre"
 },
 {
  "id": "L41_Ne_m_embête_pas",
  "lesson": 41,
  "fr": "Ne m'embête pas.",
  "zh": "別煩我。",
  "note": "🎙 embêter＝打擾、煩"
 },
 {
  "id": "L41_Plus_maintenant_mais_ava",
  "lesson": 41,
  "fr": "Plus maintenant, mais avant, elle en avait.",
  "zh": "現在沒有了，但以前她有。",
  "note": "🎙 幫你改句子：plus maintenant＝現在不再"
 },
 {
  "id": "L41_On_dit_souvent_réviser_p",
  "lesson": 41,
  "fr": "On dit souvent « réviser pour un examen ».",
  "zh": "我們常說「為考試準備」。",
  "note": "🎙 réviser＝主動讀書準備，不只是看一遍"
 },
 {
  "id": "L41_l_archipel",
  "lesson": 41,
  "fr": "l'archipel",
  "zh": "群島",
  "note": "m.｜🎙 例如沖繩"
 },
 {
  "id": "L41_le_désert",
  "lesson": 41,
  "fr": "le désert",
  "zh": "沙漠",
  "note": "m.｜"
 },
 {
  "id": "L41_la_forêt_tropicale",
  "lesson": 41,
  "fr": "la forêt tropicale",
  "zh": "熱帶森林",
  "note": "f.｜🎙 台灣的森林"
 },
 {
  "id": "L41_le_lagon",
  "lesson": 41,
  "fr": "le lagon",
  "zh": "潟湖",
  "note": "m.｜"
 },
 {
  "id": "L41_la_nature",
  "lesson": 41,
  "fr": "la nature",
  "zh": "大自然",
  "note": "f.｜"
 },
 {
  "id": "L41_l_océan",
  "lesson": 41,
  "fr": "l'océan",
  "zh": "海洋",
  "note": "m.｜"
 },
 {
  "id": "L41_le_parc_naturel",
  "lesson": 41,
  "fr": "le parc naturel",
  "zh": "自然公園、保護區",
  "note": "m.｜🎙 受保護的"
 },
 {
  "id": "L41_la_planète_Terre",
  "lesson": 41,
  "fr": "la planète Terre",
  "zh": "地球",
  "note": "f.｜la Terre（大寫）＝地球"
 },
 {
  "id": "L41_le_site_naturel",
  "lesson": 41,
  "fr": "le site naturel",
  "zh": "自然景點",
  "note": "m.｜"
 },
 {
  "id": "L41_l_écologie",
  "lesson": 41,
  "fr": "l'écologie",
  "zh": "生態學、環保",
  "note": "f.｜"
 },
 {
  "id": "L41_l_espèce_protégée",
  "lesson": 41,
  "fr": "l'espèce protégée",
  "zh": "保育物種",
  "note": "f.｜"
 },
 {
  "id": "L41_protéger",
  "lesson": 41,
  "fr": "protéger",
  "zh": "保護",
  "note": "v.｜🎙 問題發生前"
 },
 {
  "id": "L41_sauver",
  "lesson": 41,
  "fr": "sauver",
  "zh": "拯救",
  "note": "v.｜🎙 已經有問題了；sauver la planète"
 },
 {
  "id": "L41_recycler",
  "lesson": 41,
  "fr": "recycler",
  "zh": "回收",
  "note": "v.｜le recyclage 回收（名詞）"
 },
 {
  "id": "L41_valoriser",
  "lesson": 41,
  "fr": "valoriser",
  "zh": "推廣、讓人看見價值",
  "note": "v.｜valoriser la biodiversité"
 },
 {
  "id": "L41_le_gaspillage",
  "lesson": 41,
  "fr": "le gaspillage",
  "zh": "浪費",
  "note": "m.｜🎙 C'est du gaspillage !"
 },
 {
  "id": "L41_les_pesticides",
  "lesson": 41,
  "fr": "les pesticides",
  "zh": "農藥",
  "note": "m.pl.｜"
 },
 {
  "id": "L41_le_plastique",
  "lesson": 41,
  "fr": "le plastique",
  "zh": "塑膠",
  "note": "m.｜"
 },
 {
  "id": "L41_polluant_e",
  "lesson": 41,
  "fr": "polluant(e)",
  "zh": "造成污染的",
  "note": "adj.｜un produit polluant"
 },
 {
  "id": "L41_disparaître",
  "lesson": 41,
  "fr": "disparaître",
  "zh": "消失",
  "note": "v.｜"
 },
 {
  "id": "L41_être_en_danger",
  "lesson": 41,
  "fr": "être en danger",
  "zh": "處於危險中",
  "note": "v.｜"
 },
 {
  "id": "L41_le_comportement",
  "lesson": 41,
  "fr": "le comportement",
  "zh": "行為",
  "note": "m.｜"
 },
 {
  "id": "L41_surprenant_e",
  "lesson": 41,
  "fr": "surprenant(e)",
  "zh": "令人驚訝的",
  "note": "adj.｜"
 },
 {
  "id": "L41_l_instinct",
  "lesson": 41,
  "fr": "l'instinct",
  "zh": "本能",
  "note": "m.｜🎙 結尾 ct 不唸"
 },
 {
  "id": "L41_le_robinet",
  "lesson": 41,
  "fr": "le robinet",
  "zh": "水龍頭",
  "note": "m.｜"
 },
 {
  "id": "L41_l_ancêtre",
  "lesson": 41,
  "fr": "l'ancêtre",
  "zh": "祖先",
  "note": "m.｜"
 },
 {
  "id": "L41_le_félin",
  "lesson": 41,
  "fr": "le félin",
  "zh": "貓科動物",
  "note": "m.｜🎙 老虎、貓都是"
 },
 {
  "id": "L41_stagnant_e",
  "lesson": 41,
  "fr": "stagnant(e)",
  "zh": "不流動的（水）",
  "note": "adj.｜課本註：qui ne circule pas"
 },
 {
  "id": "L41_s_empoisonner",
  "lesson": 41,
  "fr": "s'empoisonner",
  "zh": "中毒",
  "note": "v.｜le poison 毒"
 },
 {
  "id": "L41_la_proie",
  "lesson": 41,
  "fr": "la proie",
  "zh": "獵物",
  "note": "f.｜🎙 貓是獵人，牠殺的是 proie"
 },
 {
  "id": "L41_la_gamelle",
  "lesson": 41,
  "fr": "la gamelle",
  "zh": "（動物的）食物碗",
  "note": "f.｜🎙 裝水的是 le bol d'eau"
 },
 {
  "id": "L41_éloigner",
  "lesson": 41,
  "fr": "éloigner",
  "zh": "拉開距離",
  "note": "v.｜loin 遠"
 },
 {
  "id": "L41_le_poulailler",
  "lesson": 41,
  "fr": "le poulailler",
  "zh": "雞舍",
  "note": "m.｜"
 },
 {
  "id": "L41_le_coq",
  "lesson": 41,
  "fr": "le coq",
  "zh": "公雞",
  "note": "m.｜"
 },
 {
  "id": "L41_le_camarade",
  "lesson": 41,
  "fr": "le camarade",
  "zh": "同伴",
  "note": "m.｜🎙 跟你在一起的人"
 },
 {
  "id": "L41_matinal_e",
  "lesson": 41,
  "fr": "matinal(e)",
  "zh": "早上的",
  "note": "adj.｜🎙 Je suis matinal＝我是早起的人"
 },
 {
  "id": "L41_en_fonction_de",
  "lesson": 41,
  "fr": "en fonction de",
  "zh": "依照、看…而定",
  "note": "loc.｜"
 },
 {
  "id": "L41_en_cas_de",
  "lesson": 41,
  "fr": "en cas de",
  "zh": "在…的情況下",
  "note": "loc.｜en cas d'urgence 緊急時"
 },
 {
  "id": "L41_la_terre_ferme",
  "lesson": 41,
  "fr": "la terre ferme",
  "zh": "陸地",
  "note": "f.｜🎙 ferme＝硬的、穩的"
 },
 {
  "id": "L41_reprendre_son_souffle",
  "lesson": 41,
  "fr": "reprendre son souffle",
  "zh": "換口氣",
  "note": "v.｜課本註：sa respiration"
 },
 {
  "id": "L41_en_pleine_sieste",
  "lesson": 41,
  "fr": "en pleine sieste",
  "zh": "正在午睡中",
  "note": "loc.｜🎙 睡得正熟"
 },
 {
  "id": "L41_le_rongeur",
  "lesson": 41,
  "fr": "le rongeur",
  "zh": "囓齒動物",
  "note": "m.｜🎙 老鼠那一類"
 },
 {
  "id": "L41_détester",
  "lesson": 41,
  "fr": "détester",
  "zh": "討厭",
  "note": "v.｜détesté et chassé 被討厭被獵捕"
 },
 {
  "id": "L41_l_abeille",
  "lesson": 41,
  "fr": "l'abeille",
  "zh": "蜜蜂",
  "note": "f.｜la ruche 蜂窩"
 },
 {
  "id": "L41_menacé_e",
  "lesson": 41,
  "fr": "menacé(e)",
  "zh": "瀕危的、受威脅的",
  "note": "adj.｜une espèce menacée"
 },
 {
  "id": "L41_la_menace",
  "lesson": 41,
  "fr": "la menace",
  "zh": "威脅",
  "note": "f.｜🎙 menacer 威脅：Je te menace."
 },
 {
  "id": "L41_l_Outre_mer",
  "lesson": 41,
  "fr": "l'Outre-mer",
  "zh": "法國海外領地",
  "note": "m.｜outre＝越過，mer＝海"
 },
 {
  "id": "L41_préservé_e",
  "lesson": 41,
  "fr": "préservé(e)",
  "zh": "受保護的",
  "note": "adj.｜"
 },
 {
  "id": "L41_le_reptile",
  "lesson": 41,
  "fr": "le reptile",
  "zh": "爬蟲類",
  "note": "m.｜🎙 變色龍、鱷魚、烏龜、蛇"
 },
 {
  "id": "L41_le_caméléon",
  "lesson": 41,
  "fr": "le caméléon",
  "zh": "變色龍",
  "note": "m.｜"
 },
 {
  "id": "L41_la_tortue",
  "lesson": 41,
  "fr": "la tortue",
  "zh": "烏龜",
  "note": "f.｜"
 },
 {
  "id": "L41_le_serpent",
  "lesson": 41,
  "fr": "le serpent",
  "zh": "蛇",
  "note": "m.｜"
 },
 {
  "id": "L41_le_bout_du_doigt",
  "lesson": 41,
  "fr": "le bout du doigt",
  "zh": "指尖",
  "note": "m.｜le doigt 手指"
 },
 {
  "id": "L41_la_déforestation",
  "lesson": 41,
  "fr": "la déforestation",
  "zh": "森林砍伐",
  "note": "f.｜"
 },
 {
  "id": "L41_s_engager_à",
  "lesson": 41,
  "fr": "s'engager à",
  "zh": "承諾（做某事）",
  "note": "v.｜"
 },
 {
  "id": "L41_se_mettre_d_accord",
  "lesson": 41,
  "fr": "se mettre d'accord",
  "zh": "達成共識",
  "note": "v.｜"
 },
 {
  "id": "L41_la_pêche",
  "lesson": 41,
  "fr": "la pêche",
  "zh": "捕魚",
  "note": "f.｜"
 },
 {
  "id": "L41_le_renouvellement",
  "lesson": 41,
  "fr": "le renouvellement",
  "zh": "更新、恢復",
  "note": "m.｜le renouvellement des poissons"
 },
 {
  "id": "L41_approuver",
  "lesson": 41,
  "fr": "approuver",
  "zh": "贊成",
  "note": "v.｜"
 },
 {
  "id": "L42_Le_canard_il_a_des_plume",
  "lesson": 42,
  "fr": "Le canard, il a des plumes.",
  "zh": "鴨子有羽毛。",
  "note": "🎙 老師。其他動物是 des poils"
 },
 {
  "id": "L42_Le_lait_de_vache",
  "lesson": 42,
  "fr": "Le lait de vache.",
  "zh": "牛奶。",
  "note": "🎙 但吃的是 le bœuf，不是 la vache"
 },
 {
  "id": "L42_Se_coucher_avec_les_poul",
  "lesson": 42,
  "fr": "Se coucher avec les poules.",
  "zh": "很早就睡（跟雞一起睡）。",
  "note": "課本練習4a → 1. Dormir tôt。🎙 因為雞很早就睡"
 },
 {
  "id": "L42_La_voiture_elle_avance_c",
  "lesson": 42,
  "fr": "La voiture, elle avance comme une tortue.",
  "zh": "車子慢得像烏龜。",
  "note": "🎙 老師：開車的時候可以這樣說"
 },
 {
  "id": "L42_Être_un_pigeon_ça_veut_d",
  "lesson": 42,
  "fr": "Être un pigeon, ça veut dire se faire arnaquer facilement.",
  "zh": "「當鴿子」的意思是很容易被騙。",
  "note": "🎙 老師。⚠️ 中文的「放鴿子」跟法文的 pigeon 無關"
 },
 {
  "id": "L42_C_est_chouette",
  "lesson": 42,
  "fr": "C'est chouette !",
  "zh": "好棒！",
  "note": "🎙 想說某件事很好、很不錯"
 },
 {
  "id": "L42_Une_boisson_a_été_acheté",
  "lesson": 42,
  "fr": "Une boisson a été achetée par Owen.",
  "zh": "Owen 買了一杯飲料。（飲料被 Owen 買了）",
  "note": "🎙 老師的例子：une boisson 陰性 → achetée"
 },
 {
  "id": "L42_Ma_fille_est_partie_avec",
  "lesson": 42,
  "fr": "Ma fille est partie avec ma femme.",
  "zh": "我女兒跟我太太一起出門了。",
  "note": "🎙 你造的句子、老師寫下來的：⚠️ 這是複合過去式，不是被動；partir 不能變被動"
 },
 {
  "id": "L42_En_France_on_adore_le_fr",
  "lesson": 42,
  "fr": "En France, on adore le fromage de chèvre.",
  "zh": "在法國，大家超愛羊奶起司。",
  "note": "🎙 老師"
 },
 {
  "id": "L42_Le_chien_c_est_le_meille",
  "lesson": 42,
  "fr": "Le chien, c'est le meilleur ami de l'homme.",
  "zh": "狗是人類最好的朋友。",
  "note": "🎙 老師"
 },
 {
  "id": "L42_On_va_prendre_la_questio",
  "lesson": 42,
  "fr": "On va prendre la question d'abord.",
  "zh": "我們先看題目。",
  "note": "⭐ 解題第一步"
 },
 {
  "id": "L42_le_cheval_les_chevaux",
  "lesson": 42,
  "fr": "le cheval, les chevaux",
  "zh": "馬",
  "note": "m.｜-al → -aux"
 },
 {
  "id": "L42_la_chèvre",
  "lesson": 42,
  "fr": "la chèvre",
  "zh": "山羊",
  "note": "f.｜🎙 le fromage de chèvre"
 },
 {
  "id": "L42_le_poney",
  "lesson": 42,
  "fr": "le poney",
  "zh": "小型馬",
  "note": "m.｜🎙 課本圖"
 },
 {
  "id": "L42_l_âne",
  "lesson": 42,
  "fr": "l'âne",
  "zh": "驢子",
  "note": "m.｜🎙 donkey"
 },
 {
  "id": "L42_le_hamster",
  "lesson": 42,
  "fr": "le hamster",
  "zh": "倉鼠",
  "note": "m.｜🎙 囓齒動物"
 },
 {
  "id": "L42_l_araignée",
  "lesson": 42,
  "fr": "l'araignée",
  "zh": "蜘蛛",
  "note": "f.｜八隻腳"
 },
 {
  "id": "L42_le_cafard",
  "lesson": 42,
  "fr": "le cafard",
  "zh": "蟑螂",
  "note": "m.｜你手寫補的"
 },
 {
  "id": "L42_l_escargot",
  "lesson": 42,
  "fr": "l'escargot",
  "zh": "蝸牛",
  "note": "m.｜沒有腳"
 },
 {
  "id": "L42_la_libellule",
  "lesson": 42,
  "fr": "la libellule",
  "zh": "蜻蜓",
  "note": "f.｜🎙 dragonfly"
 },
 {
  "id": "L42_le_dauphin",
  "lesson": 42,
  "fr": "le dauphin",
  "zh": "海豚",
  "note": "m.｜"
 },
 {
  "id": "L42_l_hippopotame",
  "lesson": 42,
  "fr": "l'hippopotame",
  "zh": "河馬",
  "note": "m.｜水裡陸上都能活"
 },
 {
  "id": "L42_la_panthère",
  "lesson": 42,
  "fr": "la panthère",
  "zh": "豹",
  "note": "f.｜🎙 la Panthère rose 粉紅豹"
 },
 {
  "id": "L42_le_singe",
  "lesson": 42,
  "fr": "le singe",
  "zh": "猴子",
  "note": "m.｜🎙 高雄有很多"
 },
 {
  "id": "L42_le_tigre",
  "lesson": 42,
  "fr": "le tigre",
  "zh": "老虎",
  "note": "m.｜"
 },
 {
  "id": "L42_le_mammifère",
  "lesson": 42,
  "fr": "le mammifère",
  "zh": "哺乳類",
  "note": "m.｜🎙 人也是"
 },
 {
  "id": "L42_l_aigle",
  "lesson": 42,
  "fr": "l'aigle",
  "zh": "老鷹",
  "note": "m.｜une vue d'aigle 好眼力"
 },
 {
  "id": "L42_le_canari",
  "lesson": 42,
  "fr": "le canari",
  "zh": "金絲雀",
  "note": "m.｜≠ canard"
 },
 {
  "id": "L42_la_chouette",
  "lesson": 42,
  "fr": "la chouette",
  "zh": "貓頭鷹",
  "note": "f.｜🎙 C'est chouette ! 很棒"
 },
 {
  "id": "L42_le_hibou",
  "lesson": 42,
  "fr": "le hibou",
  "zh": "（有耳羽的）貓頭鷹",
  "note": "m.｜⚠️ 不是公的 chouette"
 },
 {
  "id": "L42_l_oie",
  "lesson": 42,
  "fr": "l'oie",
  "zh": "鵝",
  "note": "f.｜🎙 法國湖裡很多"
 },
 {
  "id": "L42_le_cygne",
  "lesson": 42,
  "fr": "le cygne",
  "zh": "天鵝",
  "note": "m.｜跟 le signe 同音"
 },
 {
  "id": "L42_le_pigeon",
  "lesson": 42,
  "fr": "le pigeon",
  "zh": "鴿子",
  "note": "m.｜🎙 être un pigeon 好騙的人"
 },
 {
  "id": "L42_la_patte",
  "lesson": 42,
  "fr": "la patte",
  "zh": "（動物的）腳",
  "note": "f.｜huit pattes 八隻腳"
 },
 {
  "id": "L42_l_aile",
  "lesson": 42,
  "fr": "l'aile",
  "zh": "翅膀",
  "note": "f.｜🎙 wings"
 },
 {
  "id": "L42_la_plume",
  "lesson": 42,
  "fr": "la plume",
  "zh": "羽毛",
  "note": "f.｜鳥類"
 },
 {
  "id": "L42_le_poil",
  "lesson": 42,
  "fr": "le poil",
  "zh": "（動物的）毛",
  "note": "m.｜🎙 其他動物"
 },
 {
  "id": "L42_la_laine",
  "lesson": 42,
  "fr": "la laine",
  "zh": "羊毛",
  "note": "f.｜Il perd sa laine."
 },
 {
  "id": "L42_la_basse_cour",
  "lesson": 42,
  "fr": "la basse-cour",
  "zh": "養家禽的院子",
  "note": "f.｜⚠️ 拼 cour 不是 court"
 },
 {
  "id": "L42_le_terrarium",
  "lesson": 42,
  "fr": "le terrarium",
  "zh": "（沒有水的）飼養箱",
  "note": "m.｜🎙 aquarium 有水"
 },
 {
  "id": "L42_le_chiot",
  "lesson": 42,
  "fr": "le chiot",
  "zh": "小狗",
  "note": "m.｜le chien 的小孩"
 },
 {
  "id": "L42_le_chaton",
  "lesson": 42,
  "fr": "le chaton",
  "zh": "小貓",
  "note": "m.｜le chat 的小孩"
 },
 {
  "id": "L42_se_coucher_avec_les_poul",
  "lesson": 42,
  "fr": "se coucher avec les poules",
  "zh": "很早睡",
  "note": "loc.｜課本：dormir tôt"
 },
 {
  "id": "L42_poser_un_lapin",
  "lesson": 42,
  "fr": "poser un lapin",
  "zh": "放鴿子",
  "note": "loc.｜課本：ne pas aller à un rendez-vous"
 },
 {
  "id": "L42_avancer_comme_une_tortue",
  "lesson": 42,
  "fr": "avancer comme une tortue",
  "zh": "慢吞吞",
  "note": "loc.｜課本：être très lent(e)"
 },
 {
  "id": "L42_être_un_pigeon",
  "lesson": 42,
  "fr": "être un pigeon",
  "zh": "當冤大頭",
  "note": "loc.｜🎙 se faire arnaquer facilement"
 },
 {
  "id": "L42_avoir_une_vue_d_aigle",
  "lesson": 42,
  "fr": "avoir une vue d'aigle",
  "zh": "眼力很好",
  "note": "loc.｜🎙 也說 un œil de lynx"
 },
 {
  "id": "L42_c_est_chouette",
  "lesson": 42,
  "fr": "c'est chouette",
  "zh": "很棒、很讚",
  "note": "loc.｜🎙 口語"
 },
 {
  "id": "L42_un_panier_de_crabes",
  "lesson": 42,
  "fr": "un panier de crabes",
  "zh": "一群互鬥的人",
  "note": "loc.｜🎙 各為自己的利益"
 },
 {
  "id": "L42_raffiné_e",
  "lesson": 42,
  "fr": "raffiné(e)",
  "zh": "精緻的",
  "note": "adj.｜des plats raffinés"
 },
 {
  "id": "L42_les_crustacés",
  "lesson": 42,
  "fr": "les crustacés",
  "zh": "甲殼類海鮮",
  "note": "m.pl.｜🎙 蝦、蟹，有殼的"
 },
 {
  "id": "L42_les_fruits_de_mer",
  "lesson": 42,
  "fr": "les fruits de mer",
  "zh": "海鮮",
  "note": "m.pl.｜🎙 不一定有殼"
 },
 {
  "id": "L42_les_produits_de_la_mer",
  "lesson": 42,
  "fr": "les produits de la mer",
  "zh": "海產",
  "note": "m.pl.｜"
 },
 {
  "id": "L42_les_gamins",
  "lesson": 42,
  "fr": "les gamins",
  "zh": "小孩（口語）",
  "note": "m.pl.｜🎙 les enfants 的俗稱"
 },
 {
  "id": "L42_le_potager",
  "lesson": 42,
  "fr": "le potager",
  "zh": "菜園",
  "note": "m.｜🎙 種菜的花園"
 },
 {
  "id": "L42_l_obscurité",
  "lesson": 42,
  "fr": "l'obscurité",
  "zh": "黑暗",
  "note": "f.｜🎙 obscur＝暗"
 },
 {
  "id": "L42_insolite",
  "lesson": 42,
  "fr": "insolite",
  "zh": "不尋常的、新奇的",
  "note": "adj.｜des expériences insolites"
 },
 {
  "id": "L42_le_courriel",
  "lesson": 42,
  "fr": "le courriel",
  "zh": "電子郵件",
  "note": "m.｜🎙 ≠ le courrier 信"
 },
 {
  "id": "L42_l_expéditeur",
  "lesson": 42,
  "fr": "l'expéditeur",
  "zh": "寄件人",
  "note": "m.｜"
 },
 {
  "id": "L42_le_collier",
  "lesson": 42,
  "fr": "le collier",
  "zh": "項鍊",
  "note": "m.｜"
 },
 {
  "id": "L42_les_réseaux_sociaux",
  "lesson": 42,
  "fr": "les réseaux sociaux",
  "zh": "社群網路",
  "note": "m.pl.｜"
 },
 {
  "id": "L42_enregistrer",
  "lesson": 42,
  "fr": "enregistrer",
  "zh": "錄（影音）",
  "note": "v.｜enregistrer une vidéo"
 },
 {
  "id": "L42_l_inscription",
  "lesson": 42,
  "fr": "l'inscription",
  "zh": "註冊、報名",
  "note": "f.｜finaliser son inscription"
 },
 {
  "id": "L42_l_exposant",
  "lesson": 42,
  "fr": "l'exposant",
  "zh": "參展攤商",
  "note": "m.｜🎙 賣東西的人"
 },
 {
  "id": "L42_le_chiffre",
  "lesson": 42,
  "fr": "le chiffre",
  "zh": "數字",
  "note": "m.｜un chiffre important＝數字大"
 },
 {
  "id": "L42_l_animation",
  "lesson": 42,
  "fr": "l'animation",
  "zh": "活動、表演",
  "note": "f.｜⚠️ 不是卡通"
 },
 {
  "id": "L43_Mesdames_messieurs_bonjo",
  "lesson": 43,
  "fr": "Mesdames, messieurs, bonjour !",
  "zh": "各位先生女士，大家好！",
  "note": "Grammaire en dialogues ch.1。🎙 Madame → Mesdames、Monsieur → Messieurs"
 },
 {
  "id": "L43_bouger",
  "lesson": 43,
  "fr": "bouger",
  "zh": "動、移動",
  "note": "v.｜ne pas bouger de votre place"
 },
 {
  "id": "L43_le_prêt_à_porter",
  "lesson": 43,
  "fr": "le prêt-à-porter",
  "zh": "成衣",
  "note": "m.｜字面：準備好可以穿"
 },
 {
  "id": "L43_le_rayon",
  "lesson": 43,
  "fr": "le rayon",
  "zh": "（賣場的）區",
  "note": "m.｜le rayon prêt-à-porter"
 },
 {
  "id": "L43_la_collection_printemps",
  "lesson": 43,
  "fr": "la collection printemps-été",
  "zh": "春夏新品",
  "note": "f.｜"
 },
 {
  "id": "L43_le_dernier_appel",
  "lesson": 43,
  "fr": "le dernier appel",
  "zh": "最後一次廣播",
  "note": "m.｜機場、車站"
 },
 {
  "id": "L43_à_destination_de",
  "lesson": 43,
  "fr": "à destination de",
  "zh": "開往…",
  "note": "loc.｜le bus à destination de Marseille"
 },
 {
  "id": "L43_le_bonnet",
  "lesson": 43,
  "fr": "le bonnet",
  "zh": "（毛線／泳）帽",
  "note": "m.｜泳池裡＝泳帽"
 },
 {
  "id": "L43_obligatoire",
  "lesson": 43,
  "fr": "obligatoire",
  "zh": "強制的、必須的",
  "note": "adj.｜dès l'entrée"
 },
 {
  "id": "L43_le_bassin",
  "lesson": 43,
  "fr": "le bassin",
  "zh": "（游泳）池",
  "note": "m.｜les bassins de la piscine"
 },
 {
  "id": "L43_le_café_théâtre",
  "lesson": 43,
  "fr": "le café-théâtre",
  "zh": "咖啡劇場",
  "note": "m.｜邊喝東西邊看小型表演"
 },
 {
  "id": "L43_la_foire",
  "lesson": 43,
  "fr": "la foire",
  "zh": "市集、博覽會",
  "note": "f.｜la foire du printemps"
 },
 {
  "id": "L43_artisanal_e_artisanaux",
  "lesson": 43,
  "fr": "artisanal(e), artisanaux",
  "zh": "手工的",
  "note": "adj.｜des biscuits artisanaux"
 },
 {
  "id": "L43_en_hausse",
  "lesson": 43,
  "fr": "en hausse",
  "zh": "上升中",
  "note": "loc.｜≠ en baisse"
 },
 {
  "id": "L43_l_habitat",
  "lesson": 43,
  "fr": "l'habitat",
  "zh": "居住、住宅",
  "note": "m.｜le salon de l'habitat"
 },
 {
  "id": "L43_se_tenir",
  "lesson": 43,
  "fr": "se tenir",
  "zh": "舉行",
  "note": "v.｜se tiendra（futur）"
 },
 {
  "id": "L43_rénover",
  "lesson": 43,
  "fr": "rénover",
  "zh": "翻修",
  "note": "v.｜rénover une maison"
 },
 {
  "id": "L43_assister_à",
  "lesson": 43,
  "fr": "assister à",
  "zh": "參加、出席",
  "note": "v.｜⚠️ ＝attend，不是 assist"
 },
 {
  "id": "L43_le_matériel_informatique",
  "lesson": 43,
  "fr": "le matériel informatique",
  "zh": "電腦設備",
  "note": "m.｜→ 圖上是筆電"
 },
 {
  "id": "L43_rappeler",
  "lesson": 43,
  "fr": "rappeler",
  "zh": "回電",
  "note": "v.｜Rappelez-moi !"
 },
 {
  "id": "L43_Inviter",
  "lesson": 43,
  "fr": "Inviter",
  "zh": "邀請",
  "note": "v.｜je t'invite à…（請對方一起做某事）"
 },
 {
  "id": "L43_Se_renseigner",
  "lesson": 43,
  "fr": "Se renseigner",
  "zh": "打聽、問資訊",
  "note": "v.｜où se trouve… ?（自己要一個資訊）"
 },
 {
  "id": "L43_Proposer_de_l_aide",
  "lesson": 43,
  "fr": "Proposer de l'aide",
  "zh": "主動提議幫忙",
  "note": "loc.｜tu veux que je… ?（我來幫你）"
 },
 {
  "id": "L43_S_excuser",
  "lesson": 43,
  "fr": "S'excuser",
  "zh": "道歉",
  "note": "v.｜excusez-moi, je suis désolé"
 },
 {
  "id": "L43_Demander_un_service",
  "lesson": 43,
  "fr": "Demander un service",
  "zh": "請別人幫忙",
  "note": "loc.｜（這次沒對應）跟 Proposer de l'aide 方向相反：是我要對方幫我做事"
 },
 {
  "id": "L43_Conseiller_quelque_chose",
  "lesson": 43,
  "fr": "Conseiller quelque chose",
  "zh": "給建議",
  "note": "loc.｜（這次沒對應）告訴對方該怎麼做比較好"
 },
 {
  "id": "L43_toc_toc",
  "lesson": 43,
  "fr": "toc toc",
  "zh": "叩叩（敲門）",
  "note": "onom.｜英文 knock knock"
 },
 {
  "id": "L43_plouf",
  "lesson": 43,
  "fr": "plouf",
  "zh": "撲通（掉進水裡）",
  "note": "onom.｜"
 },
 {
  "id": "L43_dring",
  "lesson": 43,
  "fr": "dring",
  "zh": "鈴（電話、門鈴）",
  "note": "onom.｜"
 },
 {
  "id": "L43_tic_tac",
  "lesson": 43,
  "fr": "tic-tac",
  "zh": "滴答（時鐘）",
  "note": "onom.｜"
 },
 {
  "id": "L43_paf",
  "lesson": 43,
  "fr": "paf",
  "zh": "啪、碰（打到、撞到）",
  "note": "onom.｜🎙 漫畫打架常見"
 },
 {
  "id": "L43_les_uns_les_autres",
  "lesson": 43,
  "fr": "les uns… les autres",
  "zh": "有些人…另一些人",
  "note": "pron.｜numérique pour les uns, papier pour les autres"
 },
 {
  "id": "L43_la_gazette",
  "lesson": 43,
  "fr": "la gazette",
  "zh": "小報、刊物",
  "note": "f.｜une gazette familiale"
 },
 {
  "id": "L43_réconcilier",
  "lesson": 43,
  "fr": "réconcilier",
  "zh": "使和好、拉近",
  "note": "v.｜réconcilier les générations"
 },
 {
  "id": "L43_chacun_e",
  "lesson": 43,
  "fr": "chacun(e)",
  "zh": "每個人",
  "note": "pron.｜後面動詞用單數"
 },
 {
  "id": "L43_destiné_e_à",
  "lesson": 43,
  "fr": "destiné(e) à",
  "zh": "給…的、專為…",
  "note": "adj.｜destiné aux anciens"
 },
 {
  "id": "L43_les_anciens",
  "lesson": 43,
  "fr": "les anciens",
  "zh": "長輩、老人家",
  "note": "m.pl.｜＝ les aînés（p.16）"
 },
 {
  "id": "L43_disposer_de",
  "lesson": 43,
  "fr": "disposer de",
  "zh": "擁有、可使用",
  "note": "v.｜disposer de l'application"
 },
 {
  "id": "L43_se_rendre_sur",
  "lesson": 43,
  "fr": "se rendre sur",
  "zh": "上（網站）",
  "note": "v.｜se rendre sur le site web"
 },
 {
  "id": "L43_mettre_en_page",
  "lesson": 43,
  "fr": "mettre en page",
  "zh": "排版",
  "note": "v.｜être mis en page"
 },
 {
  "id": "L43_imprimer",
  "lesson": 43,
  "fr": "imprimer",
  "zh": "印刷、列印",
  "note": "v.｜une gazette imprimée"
 },
 {
  "id": "L43_la_maison_de_retraite",
  "lesson": 43,
  "fr": "la maison de retraite",
  "zh": "養老院",
  "note": "f.｜la retraite＝退休"
 },
 {
  "id": "L43_la_tribu",
  "lesson": 43,
  "fr": "la tribu",
  "zh": "大家族、部落",
  "note": "f.｜課文加引號：一大家子"
 },
 {
  "id": "L43_mensuel_le",
  "lesson": 43,
  "fr": "mensuel(le)",
  "zh": "每月的",
  "note": "adj.｜la gazette mensuelle"
 },
 {
  "id": "L43_bimensuel_le",
  "lesson": 43,
  "fr": "bimensuel(le)",
  "zh": "一個月兩次的",
  "note": "adj.｜⚠️ 兩個月一次是 bimestriel"
 },
 {
  "id": "L43_la_cagnotte",
  "lesson": 43,
  "fr": "la cagnotte",
  "zh": "集資、共同基金",
  "note": "f.｜une cagnotte en ligne"
 },
 {
  "id": "L43_rechigner_à",
  "lesson": 43,
  "fr": "rechigner à",
  "zh": "不情願做",
  "note": "v.｜課本注：n'ont pas envie"
 },
 {
  "id": "L43_ne_jurer_que_par",
  "lesson": 43,
  "fr": "ne jurer que par",
  "zh": "只認、只愛",
  "note": "v.｜ne jurer que par leur téléphone"
 },
 {
  "id": "L43_s_adresser_à",
  "lesson": 43,
  "fr": "s'adresser à",
  "zh": "針對、以…為對象",
  "note": "v.｜Famileo s'adresse à vous"
 },
 {
  "id": "L43_souffler_ses_bougies",
  "lesson": 43,
  "fr": "souffler ses bougies",
  "zh": "吹蠟燭",
  "note": "v.｜生日"
 },
 {
  "id": "L43_prendre_l_air",
  "lesson": 43,
  "fr": "prendre l'air",
  "zh": "出去透透氣",
  "note": "v.｜🎙 老師補充"
 },
 {
  "id": "L43_sacré_e",
  "lesson": 43,
  "fr": "sacré(e)",
  "zh": "（放名詞前）好大的、了不起的",
  "note": "adj.｜🎙 老師補充；B1 p.217 un sacré moral"
 },
 {
  "id": "L44_Vendredi_dernier_mes_par",
  "lesson": 44,
  "fr": "Vendredi dernier, mes parents sont venus dîner chez moi.",
  "zh": "上週五，我爸媽來我家吃晚餐。",
  "note": "練習 3b → 發生一次。🎙 parents 有爸爸也有媽媽 → 過去分詞加 s"
 },
 {
  "id": "L44_Ma_sœur_adorait_jouer_de",
  "lesson": 44,
  "fr": "Ma sœur adorait jouer de la guitare quand elle avait 10 ans.",
  "zh": "我姊姊十歲的時候很愛彈吉他。",
  "note": "練習 3c → 習慣。🎙 quand elle avait dix ans 也可以放句首"
 },
 {
  "id": "L44_Pendant_les_vacances_tu",
  "lesson": 44,
  "fr": "Pendant les vacances, tu allais toujours au même endroit ?",
  "zh": "你放假的時候都去同一個地方嗎？",
  "note": "🎙 老師的暖身問題（截圖上方）"
 },
 {
  "id": "L44_J_y_suis_allé_avec_ma_fa",
  "lesson": 44,
  "fr": "J'y suis allé avec ma famille.",
  "zh": "我是跟家人一起去的。",
  "note": "練習 5a 🗣 事件 → passé composé。🎙 用 y 代替 au cinéma，不用一直重複"
 },
 {
  "id": "L44_Je_n_aime_pas_ma_belle_m",
  "lesson": 44,
  "fr": "Je n'aime pas ma belle-mère.",
  "zh": "我不喜歡我婆婆（岳母）。",
  "note": "🎙 老師說很常聽到法國人這樣說"
 },
 {
  "id": "L44_J_aimerais_trouver_l_âme",
  "lesson": 44,
  "fr": "J'aimerais trouver l'âme sœur.",
  "zh": "我希望能找到靈魂伴侶。",
  "note": "🎙 老師的例句"
 },
 {
  "id": "L44_J_ai_trouvé_l_âme_sœur",
  "lesson": 44,
  "fr": "J'ai trouvé l'âme sœur.",
  "zh": "我找到靈魂伴侶了。",
  "note": "🎙 老師的例句"
 },
 {
  "id": "L44_Mon_mariage_était_un_éch",
  "lesson": 44,
  "fr": "Mon mariage était un échec.",
  "zh": "我的婚姻是失敗的。",
  "note": "🎙 老師的例句"
 },
 {
  "id": "L44_une_action_délimitée_dan",
  "lesson": 44,
  "fr": "une action délimitée dans le temps",
  "zh": "有明確起訖的一段時間",
  "note": "le passé composé｜d（pendant les vacances）"
 },
 {
  "id": "L44_une_succession_d_actions",
  "lesson": 44,
  "fr": "une succession d'actions",
  "zh": "一連串接著發生的動作",
  "note": "le passé composé｜e"
 },
 {
  "id": "L44_un_changement",
  "lesson": 44,
  "fr": "un changement",
  "zh": "引出一個改變",
  "note": "le passé composé｜g（puis un jour）"
 },
 {
  "id": "L44_une_description",
  "lesson": 44,
  "fr": "une description",
  "zh": "描述人、地方",
  "note": "l'imparfait｜a"
 },
 {
  "id": "L44_une_habitude",
  "lesson": 44,
  "fr": "une habitude",
  "zh": "習慣",
  "note": "l'imparfait｜f（souvent）"
 },
 {
  "id": "L44_le_contexte_d_une_histoi",
  "lesson": 44,
  "fr": "le contexte d'une histoire",
  "zh": "故事的背景",
  "note": "l'imparfait｜h"
 },
 {
  "id": "L44_une_situation_passée",
  "lesson": 44,
  "fr": "une situation passée",
  "zh": "過去的狀況",
  "note": "l'imparfait｜c（avant）"
 },
 {
  "id": "L44_grandir",
  "lesson": 44,
  "fr": "grandir",
  "zh": "長大",
  "note": "v.｜J'ai grandi à Taipei."
 },
 {
  "id": "L44_naître",
  "lesson": 44,
  "fr": "naître",
  "zh": "出生",
  "note": "v.｜je suis né(e)（être）"
 },
 {
  "id": "L44_la_génération",
  "lesson": 44,
  "fr": "la génération",
  "zh": "世代",
  "note": "f.｜🎙 你是 millennial"
 },
 {
  "id": "L44_l_aîné_e",
  "lesson": 44,
  "fr": "l'aîné(e)",
  "zh": "老大、最年長的孩子",
  "note": "n.｜mon fils aîné。⚠️ 複數 les aînés 也可以指長輩、老人家"
 },
 {
  "id": "L44_le_gendre",
  "lesson": 44,
  "fr": "le gendre",
  "zh": "女婿",
  "note": "m.｜＝ le beau-fils"
 },
 {
  "id": "L44_la_belle_fille",
  "lesson": 44,
  "fr": "la belle-fille",
  "zh": "媳婦；繼女",
  "note": "f.｜口語媳婦幾乎都說 belle-fille（另有舊式的 la bru，課本沒列）"
 },
 {
  "id": "L44_le_beau_fils",
  "lesson": 44,
  "fr": "le beau-fils",
  "zh": "女婿；繼子",
  "note": "m.｜兩個意思"
 },
 {
  "id": "L44_le_beau_père",
  "lesson": 44,
  "fr": "le beau-père",
  "zh": "岳父／公公；繼父",
  "note": "m.｜"
 },
 {
  "id": "L44_la_belle_mère",
  "lesson": 44,
  "fr": "la belle-mère",
  "zh": "岳母／婆婆；繼母",
  "note": "f.｜"
 },
 {
  "id": "L44_la_belle_famille",
  "lesson": 44,
  "fr": "la belle-famille",
  "zh": "配偶的家人",
  "note": "f.｜＝ beau-père＋belle-mère…"
 },
 {
  "id": "L44_le_beau_frère",
  "lesson": 44,
  "fr": "le beau-frère",
  "zh": "姊夫、妹夫、大伯、小叔…",
  "note": "m.｜"
 },
 {
  "id": "L44_la_belle_sœur",
  "lesson": 44,
  "fr": "la belle-sœur",
  "zh": "嫂嫂、弟媳、大姑、小姑…",
  "note": "f.｜"
 },
 {
  "id": "L44_la_fratrie",
  "lesson": 44,
  "fr": "la fratrie",
  "zh": "兄弟姊妹（全部）",
  "note": "f.｜＝ le frère＋la sœur"
 },
 {
  "id": "L44_le_cousin_la_cousine",
  "lesson": 44,
  "fr": "le cousin, la cousine",
  "zh": "堂表兄弟姊妹",
  "note": "n.｜"
 },
 {
  "id": "L44_le_neveu_la_nièce",
  "lesson": 44,
  "fr": "le neveu, la nièce",
  "zh": "姪子、外甥；姪女、外甥女",
  "note": "n.｜"
 },
 {
  "id": "L44_le_grand_oncle",
  "lesson": 44,
  "fr": "le grand-oncle",
  "zh": "叔公、伯公、舅公",
  "note": "m.｜爸媽的叔伯舅舅"
 },
 {
  "id": "L44_la_mamie",
  "lesson": 44,
  "fr": "la mamie",
  "zh": "奶奶、外婆",
  "note": "f.｜＝ la grand-mère（比較常用）"
 },
 {
  "id": "L44_le_papi",
  "lesson": 44,
  "fr": "le papi",
  "zh": "爺爺、外公",
  "note": "m.｜＝ le grand-père"
 },
 {
  "id": "L44_les_arrière_petits_enfan",
  "lesson": 44,
  "fr": "les arrière-petits-enfants",
  "zh": "曾孫",
  "note": "m.pl.｜英文 great-grandchildren"
 },
 {
  "id": "L44_la_famille_nombreuse",
  "lesson": 44,
  "fr": "la famille nombreuse",
  "zh": "大家庭（小孩很多）",
  "note": "f.｜"
 },
 {
  "id": "L44_être_seul_e",
  "lesson": 44,
  "fr": "être seul(e)",
  "zh": "單身、一個人",
  "note": "v.｜≠ être en couple"
 },
 {
  "id": "L44_être_en_couple",
  "lesson": 44,
  "fr": "être en couple",
  "zh": "有伴侶",
  "note": "v.｜"
 },
 {
  "id": "L44_se_fiancer",
  "lesson": 44,
  "fr": "se fiancer",
  "zh": "訂婚",
  "note": "v.｜se marier 之前"
 },
 {
  "id": "L44_la_séparation",
  "lesson": 44,
  "fr": "la séparation",
  "zh": "分開、分居",
  "note": "f.｜"
 },
 {
  "id": "L44_le_divorce",
  "lesson": 44,
  "fr": "le divorce",
  "zh": "離婚",
  "note": "m.｜la fin d'un mariage"
 },
 {
  "id": "L44_tomber_enceinte",
  "lesson": 44,
  "fr": "tomber enceinte",
  "zh": "懷孕（變化）",
  "note": "v.｜être enceinte＝懷孕中"
 },
 {
  "id": "L44_l_âme_sœur",
  "lesson": 44,
  "fr": "l'âme sœur",
  "zh": "靈魂伴侶、對的人",
  "note": "f.｜男生也用"
 },
 {
  "id": "L44_tomber_amoureux",
  "lesson": 44,
  "fr": "tomber amoureux",
  "zh": "墜入愛河",
  "note": "v.｜amoureuse（陰性）"
 },
 {
  "id": "L44_l_être_aimé",
  "lesson": 44,
  "fr": "l'être aimé",
  "zh": "心愛的人",
  "note": "m.｜the loved one"
 },
 {
  "id": "L44_être_fleur_bleue",
  "lesson": 44,
  "fr": "être fleur bleue",
  "zh": "很浪漫、多愁善感",
  "note": "loc.｜＝ être romantique"
 },
 {
  "id": "L44_les_histoires_de_cœur",
  "lesson": 44,
  "fr": "les histoires de cœur",
  "zh": "感情事、戀愛史",
  "note": "f.pl.｜cœur＝心"
 },
 {
  "id": "L44_s_amouracher_de",
  "lesson": 44,
  "fr": "s'amouracher de",
  "zh": "一下子迷上（某人）",
  "note": "v.｜帶一點「一頭熱」"
 },
 {
  "id": "L44_trouver_l_amour",
  "lesson": 44,
  "fr": "trouver l'amour",
  "zh": "找到真愛",
  "note": "v.｜"
 },
 {
  "id": "L44_attachant_e",
  "lesson": 44,
  "fr": "attachant(e)",
  "zh": "讓人很喜歡、討人喜歡",
  "note": "adj.｜🎙 很容易讓人親近，是優點"
 },
 {
  "id": "L44_débattre",
  "lesson": 44,
  "fr": "débattre",
  "zh": "討論、辯論",
  "note": "v.｜en débattre"
 },
 {
  "id": "L44_l_échec",
  "lesson": 44,
  "fr": "l'échec",
  "zh": "失敗",
  "note": "m.｜Mon mariage était un échec."
 },
 {
  "id": "L44_jaloux_jalouse",
  "lesson": 44,
  "fr": "jaloux, jalouse",
  "zh": "嫉妒的、吃醋的",
  "note": "adj.｜"
 },
 {
  "id": "L44_juger",
  "lesson": 44,
  "fr": "juger",
  "zh": "評斷",
  "note": "v.｜"
 },
 {
  "id": "L44_la_passion",
  "lesson": 44,
  "fr": "la passion",
  "zh": "熱情、激情",
  "note": "f.｜"
 },
 {
  "id": "L44_ravi_e",
  "lesson": 44,
  "fr": "ravi(e)",
  "zh": "非常高興",
  "note": "adj.｜Je suis ravi de te rencontrer."
 },
 {
  "id": "L44_remonter_le_moral",
  "lesson": 44,
  "fr": "remonter le moral",
  "zh": "讓人振作、打氣",
  "note": "v.｜remonter le moral à qqn"
 },
 {
  "id": "L44_se_remettre_de",
  "lesson": 44,
  "fr": "se remettre de",
  "zh": "（從病、打擊中）恢復",
  "note": "v.｜Tu t'en es remis ?"
 },
 {
  "id": "L44_trahir",
  "lesson": 44,
  "fr": "trahir",
  "zh": "背叛",
  "note": "v.｜＝ tromper la confiance"
 },
 {
  "id": "L44_le_voyeur_la_voyeuse",
  "lesson": 44,
  "fr": "le voyeur, la voyeuse",
  "zh": "偷窺的人",
  "note": "n.｜🎙 看實境秀也有點像"
 },
 {
  "id": "L44_la_téléréalité",
  "lesson": 44,
  "fr": "la téléréalité",
  "zh": "實境秀",
  "note": "f.｜"
 },
 {
  "id": "L44_le_petit_écran",
  "lesson": 44,
  "fr": "le petit écran",
  "zh": "電視",
  "note": "m.｜le grand écran＝電影院"
 },
 {
  "id": "L44_carburer_à",
  "lesson": 44,
  "fr": "carburer à",
  "zh": "靠（燃料）運轉",
  "note": "v.｜Ma voiture carbure à l'essence."
 },
 {
  "id": "L44_l_émission",
  "lesson": 44,
  "fr": "l'émission",
  "zh": "（電視）節目",
  "note": "f.｜une émission de téléréalité"
 },
 {
  "id": "L44_se_passionner_pour",
  "lesson": 44,
  "fr": "se passionner pour",
  "zh": "對…很著迷",
  "note": "v.｜"
 },
 {
  "id": "L44_l_inconnu_e",
  "lesson": 44,
  "fr": "l'inconnu(e)",
  "zh": "陌生人",
  "note": "n.｜"
 },
 {
  "id": "L44_le_décryptage",
  "lesson": 44,
  "fr": "le décryptage",
  "zh": "解讀、分析",
  "note": "m.｜HugoDécrypte"
 },
 {
  "id": "L44_combler_un_besoin",
  "lesson": 44,
  "fr": "combler un besoin",
  "zh": "滿足一個需求",
  "note": "v.｜combler＝填滿"
 },
 {
  "id": "L44_par_procuration",
  "lesson": 44,
  "fr": "par procuration",
  "zh": "間接地、委託別人",
  "note": "loc.｜英文 by proxy"
 },
 {
  "id": "L44_scénarisé_e",
  "lesson": 44,
  "fr": "scénarisé(e)",
  "zh": "有劇本的",
  "note": "adj.｜≠ téléréalité"
 },
 {
  "id": "L44_les_gens_ordinaires",
  "lesson": 44,
  "fr": "les gens ordinaires",
  "zh": "普通人",
  "note": "m.pl.｜不是名人"
 },
 {
  "id": "L44_rassurer",
  "lesson": 44,
  "fr": "rassurer",
  "zh": "讓人安心",
  "note": "v.｜se faire rassurer（魁北克）"
 },
 {
  "id": "L44_se_former",
  "lesson": 44,
  "fr": "se former",
  "zh": "形成",
  "note": "v.｜des couples qui se forment"
 },
 {
  "id": "L44_se_chicaner",
  "lesson": 44,
  "fr": "se chicaner",
  "zh": "吵架",
  "note": "v.｜魁北克，＝ se disputer"
 },
 {
  "id": "L44_sous_le_même_toit",
  "lesson": 44,
  "fr": "sous le même toit",
  "zh": "住在一起",
  "note": "loc.｜toit＝屋頂"
 },
 {
  "id": "L45_Je_ne_sais_pas_encore",
  "lesson": 45,
  "fr": "Je ne sais pas encore.",
  "zh": "我還不知道。",
  "note": "🎙 老師"
 },
 {
  "id": "L45_Pour_moi_il_n_y_a_pas_de",
  "lesson": 45,
  "fr": "Pour moi, il n'y a pas de problème.",
  "zh": "對我來說沒問題。",
  "note": "🎙 老師：繼續線上上課"
 },
 {
  "id": "L45_J_ai_du_mal_à_me_faire_d",
  "lesson": 45,
  "fr": "J'ai du mal à me faire des amis à Taïwan.",
  "zh": "我在台灣很難交到朋友。",
  "note": "🎙 老師說自己。⚠️ 逐字稿裡老師說成 « à Taïwan de me faire »；avoir du mal 後面接 à＋原形"
 },
 {
  "id": "L45_Mon_ami_a_appris_le_fran",
  "lesson": 45,
  "fr": "Mon ami a appris le français en trois mois.",
  "zh": "我朋友三個月就學會了法文。",
  "note": "練習 2d：花了三個月學會（🎙 老師：我不信）"
 },
 {
  "id": "L45_Tu_vis_à_Taipei_depuis_c",
  "lesson": 45,
  "fr": "Tu vis à Taipei depuis combien de temps ?",
  "zh": "你住在台北多久了？",
  "note": "🎙 老師問"
 },
 {
  "id": "L45_Ça_fait_dix_ans_que_j_ai",
  "lesson": 45,
  "fr": "Ça fait dix ans que j'ai rencontré ma femme.",
  "zh": "我認識我太太十年了。",
  "note": "🎙 老師的例句"
 },
 {
  "id": "L45_Vous_n_êtes_jamais_venus",
  "lesson": 45,
  "fr": "Vous n'êtes jamais venus avant ?",
  "zh": "你們以前沒來過嗎？",
  "note": "🎙 截圖上老師寫的：沒有「比某個過去更早」的話，passé composé 就好"
 },
 {
  "id": "L45_J_étais_parti_pour_couri",
  "lesson": 45,
  "fr": "J'étais parti pour courir 5 km, mais j'ai couru 10 km.",
  "zh": "我本來打算跑 5 公里，結果跑了 10 公里。",
  "note": "🎙 截圖上老師寫的例句"
 },
 {
  "id": "L45_le_père_au_foyer",
  "lesson": 45,
  "fr": "le père au foyer",
  "zh": "家庭主夫",
  "note": "m.｜la mère au foyer"
 },
 {
  "id": "L45_le_congé_paternité",
  "lesson": 45,
  "fr": "le congé paternité",
  "zh": "陪產假",
  "note": "m.｜le congé maternité 產假"
 },
 {
  "id": "L45_embarquer",
  "lesson": 45,
  "fr": "embarquer",
  "zh": "（讓人）上船；帶進",
  "note": "v.｜on vous embarque dans…"
 },
 {
  "id": "L45_la_chronique",
  "lesson": 45,
  "fr": "la chronique",
  "zh": "記事、故事",
  "note": "f.｜une maladie chronique 慢性病"
 },
 {
  "id": "L45_tendre",
  "lesson": 45,
  "fr": "tendre",
  "zh": "溫柔的",
  "note": "adj.｜英文 tender"
 },
 {
  "id": "L45_le_quotidien",
  "lesson": 45,
  "fr": "le quotidien",
  "zh": "日常生活",
  "note": "m.｜du quotidien"
 },
 {
  "id": "L45_le_comédien_la_comédienn",
  "lesson": 45,
  "fr": "le comédien, la comédienne",
  "zh": "演員",
  "note": "n.｜"
 },
 {
  "id": "L45_chéri_e",
  "lesson": 45,
  "fr": "chéri(e)",
  "zh": "心愛的",
  "note": "adj.｜ma fille chérie"
 },
 {
  "id": "L45_la_bouche_pleine",
  "lesson": 45,
  "fr": "la bouche pleine",
  "zh": "滿嘴食物",
  "note": "loc.｜plein＝滿的"
 },
 {
  "id": "L45_mais_enfin",
  "lesson": 45,
  "fr": "mais enfin",
  "zh": "拜託喔、哎呀",
  "note": "interj.｜對方不懂簡單的事時"
 },
 {
  "id": "L45_le_manque_de_crédibilité",
  "lesson": 45,
  "fr": "le manque de crédibilité",
  "zh": "不夠可信",
  "note": "m.｜manquer de"
 },
 {
  "id": "L45_se_faire_des_amis",
  "lesson": 45,
  "fr": "se faire des amis",
  "zh": "交朋友",
  "note": "v.｜"
 },
 {
  "id": "L45_avoir_du_mal_à",
  "lesson": 45,
  "fr": "avoir du mal à",
  "zh": "很難做到…",
  "note": "loc.｜＋原形"
 },
 {
  "id": "L45_les_affaires",
  "lesson": 45,
  "fr": "les affaires",
  "zh": "（個人的）東西",
  "note": "f.pl.｜mes affaires"
 },
 {
  "id": "L45_le_moyen",
  "lesson": 45,
  "fr": "le moyen",
  "zh": "方法",
  "note": "m.｜un bon moyen de…"
 },
 {
  "id": "L45_une_bande_de_potes",
  "lesson": 45,
  "fr": "une bande de potes",
  "zh": "一群朋友",
  "note": "f.｜une bande＝一群"
 },
 {
  "id": "L45_le_pote",
  "lesson": 45,
  "fr": "le pote",
  "zh": "朋友（口語）",
  "note": "m.｜c'est un bon pote"
 },
 {
  "id": "L45_l_astuce",
  "lesson": 45,
  "fr": "l'astuce",
  "zh": "訣竅、小撇步",
  "note": "f.｜≈ le conseil"
 },
 {
  "id": "L45_le_réseau",
  "lesson": 45,
  "fr": "le réseau",
  "zh": "人脈、網絡",
  "note": "m.｜activer son réseau"
 },
 {
  "id": "L45_l_entourage",
  "lesson": 45,
  "fr": "l'entourage",
  "zh": "身邊的人",
  "note": "m.｜entourer 圍繞"
 },
 {
  "id": "L45_les_proches",
  "lesson": 45,
  "fr": "les proches",
  "zh": "親友",
  "note": "m.pl.｜"
 },
 {
  "id": "L45_le_bénévolat",
  "lesson": 45,
  "fr": "le bénévolat",
  "zh": "志工服務",
  "note": "m.｜faire du bénévolat"
 },
 {
  "id": "L45_la_rencontre_amicale",
  "lesson": 45,
  "fr": "la rencontre amicale",
  "zh": "交朋友的聚會",
  "note": "f.｜amical＝友誼的"
 },
 {
  "id": "L45_l_animal_de_compagnie",
  "lesson": 45,
  "fr": "l'animal de compagnie",
  "zh": "寵物",
  "note": "m.｜＝ un compagnon à quatre pattes"
 },
 {
  "id": "L45_briser_la_glace",
  "lesson": 45,
  "fr": "briser la glace",
  "zh": "破冰",
  "note": "v.｜la glace＝冰"
 },
 {
  "id": "L45_l_engagement",
  "lesson": 45,
  "fr": "l'engagement",
  "zh": "承諾、責任",
  "note": "m.｜pour plusieurs années"
 },
 {
  "id": "L45_le_refuge_pour_animaux",
  "lesson": 45,
  "fr": "le refuge pour animaux",
  "zh": "動物收容所",
  "note": "m.｜"
 },
 {
  "id": "L45_bref",
  "lesson": 45,
  "fr": "bref",
  "zh": "總之",
  "note": "adv.｜口語的結論"
 },
 {
  "id": "L45_embêtant_e",
  "lesson": 45,
  "fr": "embêtant(e)",
  "zh": "麻煩的、煩人的",
  "note": "adj.｜🗣 你說養貓會很麻煩"
 },
 {
  "id": "L45_chercher_à",
  "lesson": 45,
  "fr": "chercher à",
  "zh": "想辦法、試著",
  "note": "v.｜＋原形"
 },
 {
  "id": "L45_il_y_a",
  "lesson": 45,
  "fr": "il y a",
  "zh": "…之前（過去的時間點）",
  "note": "le moment｜Il est parti il y a dix minutes."
 },
 {
  "id": "L45_dans",
  "lesson": 45,
  "fr": "dans",
  "zh": "…之後（未來的時間點）",
  "note": "le moment｜Il reviendra dans deux jours."
 },
 {
  "id": "L45_pendant",
  "lesson": 45,
  "fr": "pendant",
  "zh": "持續了多久",
  "note": "la durée｜Nous avons joué pendant trois heures."
 },
 {
  "id": "L45_pour",
  "lesson": 45,
  "fr": "pour",
  "zh": "預定多久",
  "note": "la durée｜Je pars pour deux semaines."
 },
 {
  "id": "L45_en",
  "lesson": 45,
  "fr": "en",
  "zh": "花了多久完成",
  "note": "la durée｜Elle a couru cinq kilomètres en 34 minutes."
 },
 {
  "id": "L45_depuis",
  "lesson": 45,
  "fr": "depuis",
  "zh": "從…起（到現在還在）",
  "note": "la continuité｜J'habite à Toulouse depuis deux ans."
 },
 {
  "id": "L45_ça_fait_que",
  "lesson": 45,
  "fr": "ça fait… que",
  "zh": "…已經多久了",
  "note": "la continuité｜Ça fait deux ans que j'habite à Toulouse."
 },
 {
  "id": "L45_j_avais_dit",
  "lesson": 45,
  "fr": "j'avais dit",
  "zh": "我（之前）說過",
  "note": "j'ai dit｜avoir → avais"
 },
 {
  "id": "L45_elle_était_allée",
  "lesson": 45,
  "fr": "elle était allée",
  "zh": "她（之前）去過",
  "note": "elle est allée｜être → était，配合 -e"
 },
 {
  "id": "L45_nous_avions_fait",
  "lesson": 45,
  "fr": "nous avions fait",
  "zh": "我們（之前）做過",
  "note": "nous avons fait｜avoir → avions"
 },
 {
  "id": "L45_ils_étaient_partis",
  "lesson": 45,
  "fr": "ils étaient partis",
  "zh": "他們（之前）出發了",
  "note": "ils sont partis｜être → étaient，配合 -s"
 },
 {
  "id": "L45_ils_s_étaient_parlé",
  "lesson": 45,
  "fr": "ils s'étaient parlé",
  "zh": "他們（之前）談過話",
  "note": "ils se sont parlé｜parler à → 不配合"
 },
 {
  "id": "L45_la_cité_ouvrière",
  "lesson": 45,
  "fr": "la cité ouvrière",
  "zh": "工人住宅區",
  "note": "f.｜l'ouvrier 工人"
 },
 {
  "id": "L45_la_brique",
  "lesson": 45,
  "fr": "la brique",
  "zh": "磚",
  "note": "f.｜des maisons en brique"
 },
 {
  "id": "L45_le_jardin_potager",
  "lesson": 45,
  "fr": "le jardin potager",
  "zh": "菜園",
  "note": "m.｜🎙 有種菜才叫 potager"
 },
 {
  "id": "L45_à_l_arrière",
  "lesson": 45,
  "fr": "à l'arrière",
  "zh": "在後面",
  "note": "loc.｜"
 },
 {
  "id": "L45_résider",
  "lesson": 45,
  "fr": "résider",
  "zh": "居住",
  "note": "v.｜＝ habiter, loger"
 },
 {
  "id": "L45_un_F3",
  "lesson": 45,
  "fr": "un F3",
  "zh": "兩房一廳的公寓",
  "note": "m.｜F＋房間數（含客廳）"
 },
 {
  "id": "L45_centenaire",
  "lesson": 45,
  "fr": "centenaire",
  "zh": "百年的",
  "note": "adj.｜des arbres centenaires"
 },
 {
  "id": "L45_à_égale_distance",
  "lesson": 45,
  "fr": "à égale distance",
  "zh": "一樣遠",
  "note": "loc.｜à 200 mètres près 差不到 200 公尺"
 },
 {
  "id": "L45_la_récréation",
  "lesson": 45,
  "fr": "la récréation",
  "zh": "下課時間",
  "note": "f.｜la cantine 學校餐廳"
 },
 {
  "id": "L45_l_annuaire",
  "lesson": 45,
  "fr": "l'annuaire",
  "zh": "電話簿",
  "note": "m.｜"
 },
 {
  "id": "L45_au_hasard",
  "lesson": 45,
  "fr": "au hasard",
  "zh": "隨便、隨機",
  "note": "loc.｜"
 },
 {
  "id": "L45_composer_un_numéro",
  "lesson": 45,
  "fr": "composer un numéro",
  "zh": "撥號",
  "note": "v.｜"
 },
 {
  "id": "L45_travestir",
  "lesson": 45,
  "fr": "travestir",
  "zh": "改變、偽裝",
  "note": "v.｜travestir sa voix"
 },
 {
  "id": "L45_la_bataille_navale",
  "lesson": 45,
  "fr": "la bataille navale",
  "zh": "海戰棋",
  "note": "f.｜touché, coulé"
 },
 {
  "id": "L45_à_l_unisson",
  "lesson": 45,
  "fr": "à l'unisson",
  "zh": "異口同聲",
  "note": "loc.｜"
 },
 {
  "id": "L45_la_boule_puante",
  "lesson": 45,
  "fr": "la boule puante",
  "zh": "臭彈",
  "note": "f.｜puer＝發臭"
 },
 {
  "id": "L45_pouffer",
  "lesson": 45,
  "fr": "pouffer",
  "zh": "噗哧笑出來",
  "note": "v.｜en pouffant bêtement"
 },
 {
  "id": "L45_le_trait_d_union",
  "lesson": 45,
  "fr": "le trait d'union",
  "zh": "連字號；橋樑",
  "note": "m.｜C'est Nina qui était leur trait d'union."
 },
 {
  "id": "L46_C_était_la_première_fois",
  "lesson": 46,
  "fr": "C'était la première fois que je le prenais.",
  "zh": "那是我第一次搭它。",
  "note": "🎙 老師改：la première fois que＋句子（前面 c'était → imparfait）；le＝le train"
 },
 {
  "id": "L46_Je_lui_ai_expliqué_ce_qu",
  "lesson": 46,
  "fr": "Je lui ai expliqué ce que j'avais.",
  "zh": "我跟他說明我的狀況。",
  "note": "🎙 老師幫你講"
 },
 {
  "id": "L46_Combien_tu_mets_de_côté",
  "lesson": 46,
  "fr": "Combien tu mets de côté tous les mois ?",
  "zh": "你每個月存多少錢？",
  "note": "🎙 老師：mettre de côté＝存錢"
 },
 {
  "id": "L46_Il_se_moque_de_toi",
  "lesson": 46,
  "fr": "Il se moque de toi.",
  "zh": "他在笑你。",
  "note": "🎙 老師"
 },
 {
  "id": "L46_Je_me_suis_fait_peur_Je",
  "lesson": 46,
  "fr": "Je me suis fait peur. Je pensais avoir perdu mon téléphone.",
  "zh": "我自己嚇自己，以為手機掉了。",
  "note": "🎙 老師。penser＋原形完成式（avoir perdu）"
 },
 {
  "id": "L46_Il_te_raconte_des_histoi",
  "lesson": 46,
  "fr": "Il te raconte des histoires.",
  "zh": "他在唬你。",
  "note": "🎙 老師"
 },
 {
  "id": "L46_Parler_de_politique_c_es",
  "lesson": 46,
  "fr": "Parler de politique, c'est tabou.",
  "zh": "談政治是禁忌。",
  "note": "🎙 老師"
 },
 {
  "id": "L46_Prends_ton_temps",
  "lesson": 46,
  "fr": "Prends ton temps.",
  "zh": "慢慢來。",
  "note": "🎙 老師：比 Pas de hâte 常用"
 },
 {
  "id": "L46_Pourquoi_Owen_a_t_il_fai",
  "lesson": 46,
  "fr": "Pourquoi Owen a-t-il faim ?",
  "zh": "Owen 為什麼餓了？",
  "note": "🎙 老師的例子"
 },
 {
  "id": "L46_Pourquoi_a_t_on_faim_le",
  "lesson": 46,
  "fr": "Pourquoi a-t-on faim le matin ?",
  "zh": "為什麼人早上會餓？",
  "note": "🎙 老師：on＝泛指"
 },
 {
  "id": "L46_La_racontez_vous_souvent",
  "lesson": 46,
  "fr": "La racontez-vous souvent ?",
  "zh": "您常把它說出來嗎？",
  "note": "🎙 練習 2a 延伸：la 跟著動詞放前面"
 },
 {
  "id": "L46_Lui_as_tu_donné_un_cadea",
  "lesson": 46,
  "fr": "Lui as-tu donné un cadeau ?",
  "zh": "你送他禮物了嗎？",
  "note": "🎙 老師的例子（⚠️ 逐字稿是 « lui a-tu »；tu → as）"
 },
 {
  "id": "L46_Il_faut_que_j_apprenne_l",
  "lesson": 46,
  "fr": "Il faut que j'apprenne le français.",
  "zh": "我得學法文。",
  "note": "🎙 老師：講自己就是指定的人"
 },
 {
  "id": "L46_J_ai_passé_l_examen",
  "lesson": 46,
  "fr": "J'ai passé l'examen.",
  "zh": "我參加了考試。",
  "note": "❌ 一開始寫 j'ai rejoint l'examen → 🎙 老師說用 prendre；⚠️ 標準說法是 passer un examen"
 },
 {
  "id": "L46_l_ami_e",
  "lesson": 46,
  "fr": "l'ami(e)",
  "zh": "朋友",
  "note": "n.｜"
 },
 {
  "id": "L46_la_bande_de_potes",
  "lesson": 46,
  "fr": "la bande de potes",
  "zh": "一群朋友",
  "note": "f.｜la bande＝一群"
 },
 {
  "id": "L46_le_compagnon_la_compagne",
  "lesson": 46,
  "fr": "le compagnon, la compagne",
  "zh": "伴侶；夥伴",
  "note": "n.｜mon chien, c'est mon compagnon"
 },
 {
  "id": "L46_le_meilleur_ami_la_meill",
  "lesson": 46,
  "fr": "le meilleur ami, la meilleure amie",
  "zh": "最好的朋友",
  "note": "n.｜meilleur＝最好的"
 },
 {
  "id": "L46_le_proche_la_proche",
  "lesson": 46,
  "fr": "le proche, la proche",
  "zh": "親近的人",
  "note": "n.｜mes proches＝親友"
 },
 {
  "id": "L46_amical_e",
  "lesson": 46,
  "fr": "amical(e)",
  "zh": "友好的、朋友間的",
  "note": "adj.｜une relation amicale；⛔ 不用在家人"
 },
 {
  "id": "L46_l_attraction_pour_quelqu",
  "lesson": 46,
  "fr": "l'attraction pour quelqu'un",
  "zh": "被某人吸引",
  "note": "f.｜"
 },
 {
  "id": "L46_le_chagrin",
  "lesson": 46,
  "fr": "le chagrin",
  "zh": "悲痛、心碎",
  "note": "m.｜un chagrin d'amour 失戀"
 },
 {
  "id": "L46_l_espoir",
  "lesson": 46,
  "fr": "l'espoir",
  "zh": "希望",
  "note": "m.｜動詞 espérer"
 },
 {
  "id": "L46_être_intégré_e_dans_un_g",
  "lesson": 46,
  "fr": "être intégré(e) dans un groupe",
  "zh": "融入團體",
  "note": "v.｜"
 },
 {
  "id": "L46_être_isolé_e",
  "lesson": 46,
  "fr": "être isolé(e)",
  "zh": "被孤立",
  "note": "v.｜l'isolement 孤立"
 },
 {
  "id": "L46_être_mis_e_de_côté",
  "lesson": 46,
  "fr": "être mis(e) de côté",
  "zh": "被冷落",
  "note": "v.｜mettre de côté 也是「存錢」"
 },
 {
  "id": "L46_être_moqué_e",
  "lesson": 46,
  "fr": "être moqué(e)",
  "zh": "被嘲笑",
  "note": "v.｜"
 },
 {
  "id": "L46_l_isolement",
  "lesson": 46,
  "fr": "l'isolement",
  "zh": "孤立、孤單",
  "note": "m.｜"
 },
 {
  "id": "L46_la_joie",
  "lesson": 46,
  "fr": "la joie",
  "zh": "喜悅",
  "note": "f.｜英文 joy"
 },
 {
  "id": "L46_la_peine",
  "lesson": 46,
  "fr": "la peine",
  "zh": "悲傷",
  "note": "f.｜⚠️ 不是身體的痛"
 },
 {
  "id": "L46_se_moquer_de",
  "lesson": 46,
  "fr": "se moquer de",
  "zh": "嘲笑",
  "note": "v.｜il se moque de toi"
 },
 {
  "id": "L46_se_sentir_seul_e",
  "lesson": 46,
  "fr": "se sentir seul(e)",
  "zh": "覺得寂寞",
  "note": "v.｜lonely"
 },
 {
  "id": "L46_le_souci",
  "lesson": 46,
  "fr": "le souci",
  "zh": "擔心",
  "note": "m.｜pas de souci 沒問題"
 },
 {
  "id": "L46_avoir_besoin_de_quelqu_u",
  "lesson": 46,
  "fr": "avoir besoin de quelqu'un",
  "zh": "需要某人",
  "note": "v.｜"
 },
 {
  "id": "L46_l_écoute",
  "lesson": 46,
  "fr": "l'écoute",
  "zh": "傾聽",
  "note": "f.｜動詞 écouter"
 },
 {
  "id": "L46_l_empathie",
  "lesson": 46,
  "fr": "l'empathie",
  "zh": "同理心",
  "note": "f.｜se mettre à la place de"
 },
 {
  "id": "L46_épauler",
  "lesson": 46,
  "fr": "épauler",
  "zh": "支持、扶持",
  "note": "v.｜l'épaule 肩膀"
 },
 {
  "id": "L46_ouvrir_ses_bras",
  "lesson": 46,
  "fr": "ouvrir ses bras",
  "zh": "敞開雙臂",
  "note": "v.｜願意聽、接納"
 },
 {
  "id": "L46_réconforter",
  "lesson": 46,
  "fr": "réconforter",
  "zh": "安慰",
  "note": "v.｜le réconfort"
 },
 {
  "id": "L46_s_occuper_de_quelqu_un",
  "lesson": 46,
  "fr": "s'occuper de quelqu'un",
  "zh": "照顧某人",
  "note": "v.｜"
 },
 {
  "id": "L46_tendre_la_main",
  "lesson": 46,
  "fr": "tendre la main",
  "zh": "伸出援手",
  "note": "v.｜tendre＝伸直 ↔ plier"
 },
 {
  "id": "L46_le_soutien",
  "lesson": 46,
  "fr": "le soutien",
  "zh": "支持",
  "note": "m.｜動詞 soutenir"
 },
 {
  "id": "L46_l_amitié",
  "lesson": 46,
  "fr": "l'amitié",
  "zh": "友誼",
  "note": "f.｜"
 },
 {
  "id": "L46_décrocher_son_téléphone",
  "lesson": 46,
  "fr": "décrocher son téléphone",
  "zh": "接起電話；打電話",
  "note": "v.｜"
 },
 {
  "id": "L46_la_différence_de_caractè",
  "lesson": 46,
  "fr": "la différence de caractère",
  "zh": "個性差異",
  "note": "f.｜"
 },
 {
  "id": "L46_être_complémentaire",
  "lesson": 46,
  "fr": "être complémentaire",
  "zh": "互補",
  "note": "v.｜compléter"
 },
 {
  "id": "L46_partager_le_quotidien",
  "lesson": 46,
  "fr": "partager le quotidien",
  "zh": "分享日常",
  "note": "v.｜"
 },
 {
  "id": "L46_partager_des_bons_moment",
  "lesson": 46,
  "fr": "partager des bons moments",
  "zh": "共度美好時光",
  "note": "v.｜⚠️ 課本這頁寫 des；標準書面是 de bons moments（形容詞在複數名詞前 des 變 de）"
 },
 {
  "id": "L46_passer_du_temps_ensemble",
  "lesson": 46,
  "fr": "passer du temps ensemble",
  "zh": "一起度過時間",
  "note": "v.｜"
 },
 {
  "id": "L46_le_rapprochement",
  "lesson": 46,
  "fr": "le rapprochement",
  "zh": "變親近",
  "note": "m.｜"
 },
 {
  "id": "L46_rire_des_mêmes_choses",
  "lesson": 46,
  "fr": "rire des mêmes choses",
  "zh": "笑點一樣",
  "note": "v.｜rire → j'ai ri"
 },
 {
  "id": "L46_se_faire_peur",
  "lesson": 46,
  "fr": "se faire peur",
  "zh": "自己嚇自己",
  "note": "v.｜"
 },
 {
  "id": "L46_se_raconter_des_histoire",
  "lesson": 46,
  "fr": "se raconter des histoires",
  "zh": "互相講故事；騙自己",
  "note": "v.｜raconter des histoires à qqn＝唬人"
 },
 {
  "id": "L46_sceller_l_amitié",
  "lesson": 46,
  "fr": "sceller l'amitié",
  "zh": "讓友誼更牢固",
  "note": "v.｜sceller＝封印"
 },
 {
  "id": "L46_la_sincérité",
  "lesson": 46,
  "fr": "la sincérité",
  "zh": "真誠",
  "note": "f.｜"
 },
 {
  "id": "L46_le_tabou",
  "lesson": 46,
  "fr": "le tabou",
  "zh": "禁忌",
  "note": "m.｜"
 },
 {
  "id": "L46_les_bonnes_manières",
  "lesson": 46,
  "fr": "les bonnes manières",
  "zh": "禮貌、禮儀",
  "note": "f.pl.｜manière 也是「方式」"
 },
 {
  "id": "L46_le_monde_réel",
  "lesson": 46,
  "fr": "le monde réel",
  "zh": "真實世界",
  "note": "m.｜↔ le monde numérique"
 },
 {
  "id": "L46_les_règles_de_conduite",
  "lesson": 46,
  "fr": "les règles de conduite",
  "zh": "行為規範",
  "note": "f.pl.｜"
 },
 {
  "id": "L46_céder_sa_place",
  "lesson": 46,
  "fr": "céder sa place",
  "zh": "讓位",
  "note": "v.｜aux personnes âgées"
 },
 {
  "id": "L46_le_savoir_vivre",
  "lesson": 46,
  "fr": "le savoir-vivre",
  "zh": "禮貌、處世之道",
  "note": "m.｜"
 },
 {
  "id": "L46_taguer",
  "lesson": 46,
  "fr": "taguer",
  "zh": "標記（人）",
  "note": "v.｜英文 tag"
 },
 {
  "id": "L46_la_publication",
  "lesson": 46,
  "fr": "la publication",
  "zh": "貼文",
  "note": "f.｜publier 發布"
 },
 {
  "id": "L46_l_autorisation",
  "lesson": 46,
  "fr": "l'autorisation",
  "zh": "同意、許可",
  "note": "f.｜"
 },
 {
  "id": "L46_diffuser",
  "lesson": 46,
  "fr": "diffuser",
  "zh": "散布、分享",
  "note": "v.｜"
 },
 {
  "id": "L46_inonder",
  "lesson": 46,
  "fr": "inonder",
  "zh": "淹沒",
  "note": "v.｜une inondation 水災"
 },
 {
  "id": "L46_une_avalanche_de",
  "lesson": 46,
  "fr": "une avalanche de",
  "zh": "一大堆（雪崩）",
  "note": "f.｜"
 },
 {
  "id": "L46_suffire",
  "lesson": 46,
  "fr": "suffire",
  "zh": "足夠",
  "note": "v.｜quelques-uns suffisent"
 },
 {
  "id": "L46_regrouper",
  "lesson": 46,
  "fr": "regrouper",
  "zh": "合在一起",
  "note": "v.｜"
 },
 {
  "id": "L46_divulgâcher",
  "lesson": 46,
  "fr": "divulgâcher",
  "zh": "爆雷",
  "note": "v.｜＝ spoiler"
 },
 {
  "id": "L46_l_époque",
  "lesson": 46,
  "fr": "l'époque",
  "zh": "時代",
  "note": "f.｜"
 },
 {
  "id": "L46_révolu_e",
  "lesson": 46,
  "fr": "révolu(e)",
  "zh": "已經過去的",
  "note": "adj.｜"
 },
 {
  "id": "L46_le_dénouement",
  "lesson": 46,
  "fr": "le dénouement",
  "zh": "結局",
  "note": "m.｜"
 },
 {
  "id": "L46_coupable",
  "lesson": 46,
  "fr": "coupable",
  "zh": "有罪的；兇手",
  "note": "adj.｜"
 },
 {
  "id": "L46_convenir_à",
  "lesson": 46,
  "fr": "convenir à",
  "zh": "適合",
  "note": "v.｜"
 },
 {
  "id": "L46_avertir_d_un_retard",
  "lesson": 46,
  "fr": "avertir d'un retard",
  "zh": "通知會遲到",
  "note": "v.｜"
 },
 {
  "id": "L46_tout_au_plus",
  "lesson": 46,
  "fr": "tout au plus",
  "zh": "頂多",
  "note": "adv.｜"
 },
 {
  "id": "L46_la_hâte",
  "lesson": 46,
  "fr": "la hâte",
  "zh": "匆忙",
  "note": "f.｜pas de hâte＝不急"
 },
 {
  "id": "L46_obsolète",
  "lesson": 46,
  "fr": "obsolète",
  "zh": "過時的",
  "note": "adj.｜＝ dépassé"
 },
 {
  "id": "L46_urgent_e",
  "lesson": 46,
  "fr": "urgent(e)",
  "zh": "緊急的",
  "note": "adj.｜les affaires non urgentes"
 },
 {
  "id": "L46_On_peut_annuler_par_SMS",
  "lesson": 46,
  "fr": "On peut annuler par SMS ?",
  "zh": "語調上揚",
  "note": "familier／standard｜最常用"
 },
 {
  "id": "L46_On_peut_faire_quoi",
  "lesson": 46,
  "fr": "On peut faire quoi ?",
  "zh": "疑問詞放最後",
  "note": "familier／standard｜quoi"
 },
 {
  "id": "L46_Est_ce_qu_on_peut_annule",
  "lesson": 46,
  "fr": "Est-ce qu'on peut annuler par SMS ?",
  "zh": "est-ce que＋主詞＋動詞",
  "note": "familier／standard｜不比較正式"
 },
 {
  "id": "L46_Qu_est_ce_qu_on_peut_fai",
  "lesson": 46,
  "fr": "Qu'est-ce qu'on peut faire ?",
  "zh": "疑問詞＋est-ce que",
  "note": "familier／standard｜"
 },
 {
  "id": "L46_Peut_on_annuler_par_SMS",
  "lesson": 46,
  "fr": "Peut-on annuler par SMS ?",
  "zh": "動詞-主詞",
  "note": "soutenu｜正式"
 },
 {
  "id": "L46_Que_peut_on_faire",
  "lesson": 46,
  "fr": "Que peut-on faire ?",
  "zh": "疑問詞＋動詞-主詞",
  "note": "soutenu｜quoi → que 放前面"
 },
 {
  "id": "L46_Pourquoi_les_bonnes_mani",
  "lesson": 46,
  "fr": "Pourquoi les bonnes manières sont-elles importantes ?",
  "zh": "名詞＋動詞-代名詞",
  "note": "soutenu｜pourquoi＋名詞一定這樣做"
 },
 {
  "id": "L46_Quand_va_t_il_répondre",
  "lesson": 46,
  "fr": "Quand va-t-il répondre ?",
  "zh": "母音＋-t-＋母音",
  "note": "soutenu｜il／elle／on"
 },
 {
  "id": "L46_que_je_comprenne",
  "lesson": 46,
  "fr": "que je comprenne",
  "zh": "（要）我懂",
  "note": "je｜ils comprenn-ent"
 },
 {
  "id": "L46_que_tu_comprennes",
  "lesson": 46,
  "fr": "que tu comprennes",
  "zh": "（要）你懂",
  "note": "tu｜＋es"
 },
 {
  "id": "L46_qu_il_comprenne",
  "lesson": 46,
  "fr": "qu'il comprenne",
  "zh": "（要）他懂",
  "note": "il／elle／on｜＋e"
 },
 {
  "id": "L46_que_nous_comprenions",
  "lesson": 46,
  "fr": "que nous comprenions",
  "zh": "（要）我們懂",
  "note": "nous｜＝ imparfait"
 },
 {
  "id": "L46_que_vous_compreniez",
  "lesson": 46,
  "fr": "que vous compreniez",
  "zh": "（要）你們懂",
  "note": "vous｜＝ imparfait"
 },
 {
  "id": "L46_qu_ils_comprennent",
  "lesson": 46,
  "fr": "qu'ils comprennent",
  "zh": "（要）他們懂",
  "note": "ils／elles｜＋ent"
 },
 {
  "id": "L46_que_je_sois",
  "lesson": 46,
  "fr": "que je sois",
  "zh": "aie 唸 [ɛ]",
  "note": "que j'aie｜je"
 },
 {
  "id": "L46_que_nous_soyons",
  "lesson": 46,
  "fr": "que nous soyons",
  "zh": "沒有 i",
  "note": "que nous ayons｜nous"
 },
 {
  "id": "L46_que_vous_soyez",
  "lesson": 46,
  "fr": "que vous soyez",
  "zh": "沒有 i",
  "note": "que vous ayez｜vous"
 },
 {
  "id": "L47_Il_faut_avertir_d_un_ret",
  "lesson": 47,
  "fr": "Il faut avertir d'un retard par SMS.",
  "zh": "會遲到要先傳簡訊說。",
  "note": "🎙 老師"
 },
 {
  "id": "L47_Pour_sortir_il_faut_une",
  "lesson": 47,
  "fr": "Pour sortir, il faut une autorisation.",
  "zh": "要出門得有許可。",
  "note": "🎙 老師：疫情時的法國"
 },
 {
  "id": "L47_Ils_prennent_toute_la_ro",
  "lesson": 47,
  "fr": "Ils prennent toute la route.",
  "zh": "他們把整條路都佔了。",
  "note": "🎙 老師的大稻埕故事"
 },
 {
  "id": "L47_Ils_ne_me_demandent_pas",
  "lesson": 47,
  "fr": "Ils ne me demandent pas : « Tu vas bien ? »",
  "zh": "他們沒問我：「你還好嗎？」",
  "note": "🎙 老師的大稻埕故事＝se montrer indifférent"
 },
 {
  "id": "L47_J_ai_appris_l_anglais_dè",
  "lesson": 47,
  "fr": "J'ai appris l'anglais dès le plus jeune âge.",
  "zh": "我從很小就開始學英文。",
  "note": "🎙 老師"
 },
 {
  "id": "L47_Je_fais_partie_de_ce_gro",
  "lesson": 47,
  "fr": "Je fais partie de ce groupe.",
  "zh": "我是這個團體的一員。",
  "note": "🎙 老師"
 },
 {
  "id": "L47_L_humain_fait_partie_du",
  "lesson": 47,
  "fr": "L'humain fait partie du monde animal.",
  "zh": "人類也是動物界的一份子。",
  "note": "🎙 老師：faire partie de＋le → du"
 },
 {
  "id": "L47_L_humain_détruit_souvent",
  "lesson": 47,
  "fr": "L'humain détruit souvent l'écosystème.",
  "zh": "人類常常破壞生態系。",
  "note": "🎙 老師"
 },
 {
  "id": "L47_Je_suis_citoyen_de_Taïwa",
  "lesson": 47,
  "fr": "Je suis citoyen de Taïwan.",
  "zh": "我是台灣公民。",
  "note": "🎙 老師"
 },
 {
  "id": "L47_Il_est_galant",
  "lesson": 47,
  "fr": "Il est galant.",
  "zh": "他很有紳士風度。",
  "note": "🎙 老師"
 },
 {
  "id": "L47_Allez_dépêche_toi_on_y_v",
  "lesson": 47,
  "fr": "Allez, dépêche-toi, on y va !",
  "zh": "快點，我們走了！",
  "note": "🎙 老師：se dépêcher 的命令式"
 },
 {
  "id": "L47_le_ventilateur",
  "lesson": 47,
  "fr": "le ventilateur",
  "zh": "電風扇",
  "note": "m.｜le vent＝風"
 },
 {
  "id": "L47_le_ventilo",
  "lesson": 47,
  "fr": "le ventilo",
  "zh": "電風扇（口語）",
  "note": "m.｜ventilateur 剪短"
 },
 {
  "id": "L47_appliquer",
  "lesson": 47,
  "fr": "appliquer",
  "zh": "執行、套用",
  "note": "v.｜appliquer des règles"
 },
 {
  "id": "L47_la_familiarité",
  "lesson": 47,
  "fr": "la familiarité",
  "zh": "熟稔；太隨便",
  "note": "f.｜familier（形容詞）"
 },
 {
  "id": "L47_gentiment",
  "lesson": 47,
  "fr": "gentiment",
  "zh": "溫和地、客氣地",
  "note": "adv.｜gentil 拿掉 l＋ment"
 },
 {
  "id": "L47_la_marque_de_respect",
  "lesson": 47,
  "fr": "la marque de respect",
  "zh": "尊重的表現",
  "note": "f.｜une marque de politesse"
 },
 {
  "id": "L47_poli_e",
  "lesson": 47,
  "fr": "poli(e)",
  "zh": "有禮貌的",
  "note": "adj.｜la politesse 禮貌"
 },
 {
  "id": "L47_la_règle_de_conduite",
  "lesson": 47,
  "fr": "la règle de conduite",
  "zh": "行為準則",
  "note": "f.｜交通規則＝le code de la route"
 },
 {
  "id": "L47_bafouer",
  "lesson": 47,
  "fr": "bafouer",
  "zh": "踐踏、無視",
  "note": "v.｜≠ respecter"
 },
 {
  "id": "L47_refuser_de_donner_sa_pla",
  "lesson": 47,
  "fr": "refuser de donner sa place",
  "zh": "拒絕讓位",
  "note": "v.｜別人開口了還不讓"
 },
 {
  "id": "L47_jeter_des_déchets_sur_la",
  "lesson": 47,
  "fr": "jeter des déchets sur la place publique",
  "zh": "在公共場所亂丟垃圾",
  "note": "v.｜les déchets 垃圾"
 },
 {
  "id": "L47_se_montrer_indifférent_e",
  "lesson": 47,
  "fr": "se montrer indifférent(e)",
  "zh": "表現得漠不關心",
  "note": "v.｜"
 },
 {
  "id": "L47_l_incivilité",
  "lesson": 47,
  "fr": "l'incivilité",
  "zh": "不文明的行為",
  "note": "f.｜"
 },
 {
  "id": "L47_le_fumeur_la_fumeuse",
  "lesson": 47,
  "fr": "le fumeur, la fumeuse",
  "zh": "抽菸的人",
  "note": "n.｜fumer 抽菸"
 },
 {
  "id": "L47_le_mégot",
  "lesson": 47,
  "fr": "le mégot",
  "zh": "菸蒂",
  "note": "m.｜"
 },
 {
  "id": "L47_les_aînés",
  "lesson": 47,
  "fr": "les aînés",
  "zh": "長輩、老人家",
  "note": "m. pl.｜l'aîné＝老大"
 },
 {
  "id": "L47_diverger",
  "lesson": 47,
  "fr": "diverger",
  "zh": "意見分歧",
  "note": "v.｜on diverge"
 },
 {
  "id": "L47_l_interlocuteur_l_interl",
  "lesson": 47,
  "fr": "l'interlocuteur, l'interlocutrice",
  "zh": "談話的對象",
  "note": "n.｜"
 },
 {
  "id": "L47_lancer_une_conversation",
  "lesson": 47,
  "fr": "lancer une conversation",
  "zh": "開啟對話",
  "note": "v.｜傳訊息也算"
 },
 {
  "id": "L47_rentrer_en_interaction",
  "lesson": 47,
  "fr": "rentrer en interaction",
  "zh": "開始互動",
  "note": "v.｜＝ entrer en interaction"
 },
 {
  "id": "L47_répondre",
  "lesson": 47,
  "fr": "répondre",
  "zh": "回答、回覆",
  "note": "v.｜"
 },
 {
  "id": "L47_se_dire_des_choses",
  "lesson": 47,
  "fr": "se dire des choses",
  "zh": "彼此說些話",
  "note": "v.｜J'ai des choses à te dire."
 },
 {
  "id": "L47_l_acte",
  "lesson": 47,
  "fr": "l'acte",
  "zh": "行為",
  "note": "m.｜l'acte de manger"
 },
 {
  "id": "L47_comprendre_dès_le_plus_j",
  "lesson": 47,
  "fr": "comprendre dès le plus jeune âge",
  "zh": "從小就懂",
  "note": "v.｜dès＝從……起"
 },
 {
  "id": "L47_construire",
  "lesson": 47,
  "fr": "construire",
  "zh": "建立、建造",
  "note": "v.｜建築或社會都可以"
 },
 {
  "id": "L47_éduquer",
  "lesson": 47,
  "fr": "éduquer",
  "zh": "教養、教育",
  "note": "v.｜教做人"
 },
 {
  "id": "L47_faire_partie_de",
  "lesson": 47,
  "fr": "faire partie de",
  "zh": "是……的一部分",
  "note": "v.｜"
 },
 {
  "id": "L47_la_valeur",
  "lesson": 47,
  "fr": "la valeur",
  "zh": "價值（觀）",
  "note": "f.｜les valeurs citoyennes"
 },
 {
  "id": "L47_le_citoyen_la_citoyenne",
  "lesson": 47,
  "fr": "le citoyen, la citoyenne",
  "zh": "公民",
  "note": "n.｜citoyen(ne)（形容詞）"
 },
 {
  "id": "L47_l_école_maternelle",
  "lesson": 47,
  "fr": "l'école maternelle",
  "zh": "幼兒園",
  "note": "f.｜"
 },
 {
  "id": "L47_l_ADN",
  "lesson": 47,
  "fr": "l'ADN",
  "zh": "字母順序跟英文相反",
  "note": "m.｜DNA"
 },
 {
  "id": "L47_la_biologie",
  "lesson": 47,
  "fr": "la biologie",
  "zh": "生物學",
  "note": "f.｜"
 },
 {
  "id": "L47_détruire",
  "lesson": 47,
  "fr": "détruire",
  "zh": "破壞、摧毀",
  "note": "v.｜"
 },
 {
  "id": "L47_l_écosystème",
  "lesson": 47,
  "fr": "l'écosystème",
  "zh": "生態系",
  "note": "m.｜"
 },
 {
  "id": "L47_l_environnement",
  "lesson": 47,
  "fr": "l'environnement",
  "zh": "環境",
  "note": "m.｜"
 },
 {
  "id": "L47_l_espace_naturel",
  "lesson": 47,
  "fr": "l'espace naturel",
  "zh": "自然區域",
  "note": "m.｜"
 },
 {
  "id": "L47_explorer",
  "lesson": 47,
  "fr": "explorer",
  "zh": "探索",
  "note": "v.｜"
 },
 {
  "id": "L47_les_fossiles",
  "lesson": 47,
  "fr": "les fossiles",
  "zh": "化石",
  "note": "m. pl.｜les énergies fossiles 化石燃料"
 },
 {
  "id": "L47_la_géographie",
  "lesson": 47,
  "fr": "la géographie",
  "zh": "地理",
  "note": "f.｜"
 },
 {
  "id": "L47_le_monde_animal",
  "lesson": 47,
  "fr": "le monde animal",
  "zh": "動物界",
  "note": "m.｜le monde du cinéma 電影圈"
 },
 {
  "id": "L47_l_observation",
  "lesson": 47,
  "fr": "l'observation",
  "zh": "觀察",
  "note": "f.｜"
 },
 {
  "id": "L47_les_plantes",
  "lesson": 47,
  "fr": "les plantes",
  "zh": "植物",
  "note": "f. pl.｜"
 },
 {
  "id": "L47_les_sciences_de_la_vie",
  "lesson": 47,
  "fr": "les sciences de la vie",
  "zh": "生命科學",
  "note": "f. pl.｜"
 },
 {
  "id": "L47_l_être_humain",
  "lesson": 47,
  "fr": "l'être humain",
  "zh": "人類",
  "note": "m.｜un être 一個生命"
 },
 {
  "id": "L47_la_galanterie",
  "lesson": 47,
  "fr": "la galanterie",
  "zh": "紳士風度",
  "note": "f.｜galant（形容詞）"
 },
 {
  "id": "L47_perpétuer",
  "lesson": 47,
  "fr": "perpétuer",
  "zh": "延續",
  "note": "v.｜perpétuer la tradition"
 },
 {
  "id": "L47_une_fausse_bonne_idée",
  "lesson": 47,
  "fr": "une fausse bonne idée",
  "zh": "看似好其實不好的主意",
  "note": "f.｜≠ une mauvaise idée"
 },
 {
  "id": "L47_le_prince_charmant",
  "lesson": 47,
  "fr": "le prince charmant",
  "zh": "白馬王子",
  "note": "m.｜"
 },
 {
  "id": "L47_le_sexisme_bienveillant",
  "lesson": 47,
  "fr": "le sexisme bienveillant",
  "zh": "善意的性別歧視",
  "note": "m.｜"
 },
 {
  "id": "L47_bienveillant_e",
  "lesson": 47,
  "fr": "bienveillant(e)",
  "zh": "出於好意的",
  "note": "adj.｜≠ malveillant"
 },
 {
  "id": "L47_traiter",
  "lesson": 47,
  "fr": "traiter",
  "zh": "對待",
  "note": "v.｜英文 treat"
 },
 {
  "id": "L47_bavarder",
  "lesson": 47,
  "fr": "bavarder",
  "zh": "聊天",
  "note": "v.｜bavard(e) 愛講話的"
 },
 {
  "id": "L47_papoter",
  "lesson": 47,
  "fr": "papoter",
  "zh": "閒聊",
  "note": "v.｜"
 },
 {
  "id": "L47_la_caisse",
  "lesson": 47,
  "fr": "la caisse",
  "zh": "結帳櫃台",
  "note": "f.｜le caissier, la caissière"
 },
 {
  "id": "L47_les_commerces_de_quartie",
  "lesson": 47,
  "fr": "les commerces de quartier",
  "zh": "社區小店",
  "note": "m. pl.｜"
 },
 {
  "id": "L47_recréer_des_liens",
  "lesson": 47,
  "fr": "recréer des liens",
  "zh": "重建人際連結",
  "note": "v.｜"
 },
 {
  "id": "L47_le_lien_social",
  "lesson": 47,
  "fr": "le lien social",
  "zh": "社交連結",
  "note": "m.｜"
 },
 {
  "id": "L47_déshumanisé_e",
  "lesson": 47,
  "fr": "déshumanisé(e)",
  "zh": "沒有人味的",
  "note": "adj.｜"
 },
 {
  "id": "L47_les_rayons",
  "lesson": 47,
  "fr": "les rayons",
  "zh": "超市貨架區",
  "note": "m. pl.｜"
 },
 {
  "id": "L47_les_heures_de_pointe",
  "lesson": 47,
  "fr": "les heures de pointe",
  "zh": "尖峰時段",
  "note": "f. pl.｜la pointe 尖端"
 },
 {
  "id": "L47_le_personnel_d_accueil",
  "lesson": 47,
  "fr": "le personnel d'accueil",
  "zh": "櫃台接待人員",
  "note": "m.｜le personnel 全體員工"
 },
 {
  "id": "L47_individualiste",
  "lesson": 47,
  "fr": "individualiste",
  "zh": "個人主義的",
  "note": "adj.｜"
 },
 {
  "id": "L47_chouette",
  "lesson": 47,
  "fr": "chouette",
  "zh": "很棒（口語）",
  "note": "adj.｜la chouette＝貓頭鷹"
 },
 {
  "id": "L47_Je_suis_ravi_d_avoir_des",
  "lesson": 47,
  "fr": "Je suis ravi d'avoir des blablabla caisses ouvertes.",
  "zh": "正面",
  "note": "de＋原形｜自己的動作"
 },
 {
  "id": "L47_Je_suis_ravi_de_pouvoir",
  "lesson": 47,
  "fr": "Je suis ravi de pouvoir papoter.",
  "zh": "正面",
  "note": "de＋原形｜自己的動作"
 },
 {
  "id": "L47_Je_suis_ravi_que_les_gen",
  "lesson": 47,
  "fr": "Je suis ravi que les gens puissent papoter entre eux.",
  "zh": "正面",
  "note": "que＋subjonctif｜別人的動作"
 },
 {
  "id": "L47_C_est_dommage_d_aller_da",
  "lesson": 47,
  "fr": "C'est dommage d'aller dans un magasin différent.",
  "zh": "負面",
  "note": "de＋原形｜自己的動作"
 },
 {
  "id": "L47_C_est_dommage_de_devoir",
  "lesson": 47,
  "fr": "C'est dommage de devoir attendre.",
  "zh": "負面",
  "note": "de＋原形｜自己的動作"
 },
 {
  "id": "L47_C_est_dommage_que_ma_mèr",
  "lesson": 47,
  "fr": "C'est dommage que ma mère doive attendre.",
  "zh": "負面",
  "note": "que＋subjonctif｜別人的動作"
 },
 {
  "id": "L48_Tu_as_fait_quoi_ce_week",
  "lesson": 48,
  "fr": "Tu as fait quoi ce week-end ?",
  "zh": "你這個週末做了什麼？",
  "note": "🎙 老師"
 },
 {
  "id": "L48_Et_tu_as_fait_quoi_le_we",
  "lesson": 48,
  "fr": "Et tu as fait quoi le week-end dernier ?",
  "zh": "那你上個週末做了什麼？",
  "note": "🎙 老師"
 },
 {
  "id": "L48_Elle_a_pu_rencontrer_du",
  "lesson": 48,
  "fr": "Elle a pu rencontrer du monde ?",
  "zh": "她有認識到人嗎？",
  "note": "🎙 老師問你女兒"
 },
 {
  "id": "L48_Est_ce_qu_ils_ont_des_en",
  "lesson": 48,
  "fr": "Est-ce qu'ils ont des enfants ?",
  "zh": "他們有小孩嗎？",
  "note": "🎙 老師"
 },
 {
  "id": "L48_Il_a_aussi_une_fille_mai",
  "lesson": 48,
  "fr": "Il a aussi une fille, mais il ne l'a pas emmenée.",
  "zh": "他也有一個女兒，但他沒有帶她去。",
  "note": "⭐ l'＝女兒，在前面 → 加 e"
 },
 {
  "id": "L48_Dimanche_dernier_le_mati",
  "lesson": 48,
  "fr": "Dimanche dernier, le matin, on a fait du yoga.",
  "zh": "上週日早上，我們做了瑜伽。",
  "note": "⭐ 先講時間"
 },
 {
  "id": "L48_On_a_déjeuné",
  "lesson": 48,
  "fr": "On a déjeuné.",
  "zh": "我們吃了午餐。",
  "note": "🎙 老師：比較簡單的說法"
 },
 {
  "id": "L48_Aujourd_hui_j_étais_enco",
  "lesson": 48,
  "fr": "Aujourd'hui, j'étais encore malade.",
  "zh": "今天我還是不舒服。",
  "note": "🎙 老師"
 },
 {
  "id": "L48_J_ai_dormi_jusqu_à_10_he",
  "lesson": 48,
  "fr": "J'ai dormi jusqu'à 10 heures.",
  "zh": "我睡到十點。",
  "note": "🎙 老師"
 },
 {
  "id": "L48_Je_regrette",
  "lesson": 48,
  "fr": "Je regrette.",
  "zh": "我後悔了。",
  "note": "🎙 老師：不該去運動"
 },
 {
  "id": "L48_J_avais_la_tête_qui_tour",
  "lesson": 48,
  "fr": "J'avais la tête qui tourne.",
  "zh": "我那時候頭很暈。",
  "note": "🎙 老師：運動完之後"
 },
 {
  "id": "L48_J_ai_déjeuné_j_ai_fait_l",
  "lesson": 48,
  "fr": "J'ai déjeuné, j'ai fait la sieste.",
  "zh": "我吃了午餐，睡了午覺。",
  "note": "🎙 老師"
 },
 {
  "id": "L48_J_ai_annulé_des_cours",
  "lesson": 48,
  "fr": "J'ai annulé des cours.",
  "zh": "我取消了一些課。",
  "note": "🎙 老師"
 },
 {
  "id": "L48_Dimanche_dernier_on_n_a",
  "lesson": 48,
  "fr": "Dimanche dernier, on n'a pas fait cours.",
  "zh": "上週日我們沒有上課。",
  "note": "🎙 老師"
 },
 {
  "id": "L48_J_ai_totalement_oublié",
  "lesson": 48,
  "fr": "J'ai totalement oublié.",
  "zh": "我完全忘了。",
  "note": "🎙 老師"
 },
 {
  "id": "L48_J_étais_KO",
  "lesson": 48,
  "fr": "J'étais KO.",
  "zh": "我那時候累垮了。",
  "note": "🎙 老師：口語、很常用"
 },
 {
  "id": "L48_Prends_soin_de_toi",
  "lesson": 48,
  "fr": "Prends soin de toi.",
  "zh": "你要照顧好自己。",
  "note": "🎙 下課時你想講 take care，老師教的"
 },
 {
  "id": "L48_Je_vais_prendre_soin_de",
  "lesson": 48,
  "fr": "Je vais prendre soin de moi.",
  "zh": "我會照顧好自己。",
  "note": "🎙 老師的回答"
 },
 {
  "id": "L48_C_est_comment_là_bas",
  "lesson": 48,
  "fr": "C'est comment là-bas ?",
  "zh": "那邊怎麼樣？",
  "note": "🎙 老師：請你介紹一個地方"
 },
 {
  "id": "L48_Ce_n_est_pas_très_loin_d",
  "lesson": 48,
  "fr": "Ce n'est pas très loin d'ici, à environ deux heures d'avion.",
  "zh": "離這裡不太遠，搭飛機大概兩小時。",
  "note": "🎙 老師修你的 l'avion, deux heures"
 },
 {
  "id": "L48_Elle_n_est_pas_fan",
  "lesson": 48,
  "fr": "Elle n'est pas fan.",
  "zh": "她不太喜歡。",
  "note": "🎙 老師：講你岳母"
 },
 {
  "id": "L48_Il_y_en_avait_partout",
  "lesson": 48,
  "fr": "Il y en avait partout.",
  "zh": "到處都有。",
  "note": "🎙 老師：y 和 en 同時出現"
 },
 {
  "id": "L48_La_ville_ressemble_beauc",
  "lesson": 48,
  "fr": "La ville ressemble beaucoup à New Taipei.",
  "zh": "那座城市很像新北市。",
  "note": "⭐ 現在還是這樣 → 現在式"
 },
 {
  "id": "L48_On_a_passé_beaucoup_de_t",
  "lesson": 48,
  "fr": "On a passé beaucoup de temps à faire du shopping.",
  "zh": "我們花了很多時間購物。",
  "note": "⭐ passer du temps à＋原形"
 },
 {
  "id": "L48_Je_prends_mon_temps",
  "lesson": 48,
  "fr": "Je prends mon temps.",
  "zh": "我慢慢來。",
  "note": "🎙 老師：刻意的"
 },
 {
  "id": "L48_Il_y_a_une_rivière_et_on",
  "lesson": 48,
  "fr": "Il y a une rivière et on s'y est promenés.",
  "zh": "那裡有一條河，我們在河邊散了步。",
  "note": "⭐ se＋y＋être＋過去分詞"
 },
 {
  "id": "L48_La_vie_n_a_pas_de_sens",
  "lesson": 48,
  "fr": "La vie n'a pas de sens.",
  "zh": "人生沒有意義。",
  "note": "🎙 老師舉例"
 },
 {
  "id": "L48_Je_prends_soin_de_toi",
  "lesson": 48,
  "fr": "Je prends soin de toi.",
  "zh": "我照顧你。",
  "note": "🎙 老師"
 },
 {
  "id": "L48_C_est_un_lieu_pour_tout",
  "lesson": 48,
  "fr": "C'est un lieu pour tout le monde.",
  "zh": "這是給所有人的地方。",
  "note": "🎙 第 3 題當堂的回答"
 },
 {
  "id": "L48_emmener",
  "lesson": 48,
  "fr": "emmener",
  "zh": "帶（人）去",
  "note": "v.｜j'ai emmené"
 },
 {
  "id": "L48_rencontrer_du_monde",
  "lesson": 48,
  "fr": "rencontrer du monde",
  "zh": "認識人",
  "note": "v.｜rencontrer 不加 avec"
 },
 {
  "id": "L48_le_camarade_de_classe",
  "lesson": 48,
  "fr": "le camarade de classe",
  "zh": "同班同學",
  "note": "m.｜女生 la camarade"
 },
 {
  "id": "L48_le_camarade_d_université",
  "lesson": 48,
  "fr": "le camarade d'université",
  "zh": "大學同學",
  "note": "m.｜女生 la camarade"
 },
 {
  "id": "L48_la_réunion",
  "lesson": 48,
  "fr": "la réunion",
  "zh": "聚會、會議",
  "note": "f.｜une réunion d'une organisation"
 },
 {
  "id": "L48_environ",
  "lesson": 48,
  "fr": "environ",
  "zh": "大概",
  "note": "adv.｜à environ deux heures d'avion"
 },
 {
  "id": "L48_partout",
  "lesson": 48,
  "fr": "partout",
  "zh": "到處",
  "note": "adv.｜il y en avait partout"
 },
 {
  "id": "L48_les_intestins_de_bœuf",
  "lesson": 48,
  "fr": "les intestins de bœuf",
  "zh": "牛腸",
  "note": "m. pl.｜l'intestin"
 },
 {
  "id": "L48_la_commande",
  "lesson": 48,
  "fr": "la commande",
  "zh": "點餐、訂單",
  "note": "f.｜不是 l'ordre"
 },
 {
  "id": "L48_la_fondue",
  "lesson": 48,
  "fr": "la fondue",
  "zh": "起司鍋",
  "note": "f.｜法國講的 fondue"
 },
 {
  "id": "L48_la_fondue_chinoise",
  "lesson": 48,
  "fr": "la fondue chinoise",
  "zh": "火鍋",
  "note": "f.｜"
 },
 {
  "id": "L48_le_centre_commercial",
  "lesson": 48,
  "fr": "le centre commercial",
  "zh": "購物中心",
  "note": "m.｜複數 les centres commerciaux"
 },
 {
  "id": "L48_le_long_de",
  "lesson": 48,
  "fr": "le long de",
  "zh": "沿著",
  "note": "prép.｜le long de la rivière"
 },
 {
  "id": "L48_passer_du_temps",
  "lesson": 48,
  "fr": "passer du temps",
  "zh": "花時間",
  "note": "v.｜≠ prendre du temps"
 },
 {
  "id": "L48_C_est_vraiment_super_d_a",
  "lesson": 48,
  "fr": "C'est vraiment super d'avoir le TGV à côté de chez moi.",
  "zh": "高鐵就在我家旁邊，真棒",
  "note": "de＋原形｜正面、自己的看法"
 },
 {
  "id": "L48_C_est_vraiment_super_de",
  "lesson": 48,
  "fr": "C'est vraiment super de prendre le TGV facilement.",
  "zh": "能輕鬆搭高鐵，真棒",
  "note": "de＋原形｜正面、自己的看法"
 },
 {
  "id": "L48_Ça_m_énerve_que_le_march",
  "lesson": 48,
  "fr": "Ça m'énerve que le marché de Noël soit trop bruyant.",
  "zh": "聖誕市集太吵，讓我很煩",
  "note": "que＋subjonctif｜負面。être → soit"
 },
 {
  "id": "L48_facilement",
  "lesson": 48,
  "fr": "facilement",
  "zh": "容易地",
  "note": "adv.｜facile＋ment"
 },
 {
  "id": "L48_à_côté_de_chez_moi",
  "lesson": 48,
  "fr": "à côté de chez moi",
  "zh": "就在我家旁邊",
  "note": "loc.｜"
 },
 {
  "id": "L48_bruyant",
  "lesson": 48,
  "fr": "bruyant",
  "zh": "吵的",
  "note": "adj.｜陰性 bruyante"
 },
 {
  "id": "L48_bavard",
  "lesson": 48,
  "fr": "bavard",
  "zh": "愛講話的",
  "note": "adj.｜第47課學過"
 },
 {
  "id": "L48_le_marché_de_Noël",
  "lesson": 48,
  "fr": "le marché de Noël",
  "zh": "聖誕市集",
  "note": "m.｜"
 },
 {
  "id": "L48_à_cause_de",
  "lesson": 48,
  "fr": "à cause de",
  "zh": "因為（負面）",
  "note": "prép.｜à cause du marché"
 },
 {
  "id": "L48_le_tiers_lieu",
  "lesson": 48,
  "fr": "le tiers-lieu",
  "zh": "第三空間",
  "note": "m.｜tiers＝第三"
 },
 {
  "id": "L48_dédié_à",
  "lesson": 48,
  "fr": "dédié à",
  "zh": "專為……而設",
  "note": "adj.｜陰性 dédiée"
 },
 {
  "id": "L48_solidaire",
  "lesson": 48,
  "fr": "solidaire",
  "zh": "互助的、團結的",
  "note": "adj.｜la solidarité"
 },
 {
  "id": "L48_tout_au_long_de_la_semai",
  "lesson": 48,
  "fr": "tout au long de la semaine",
  "zh": "整整一週",
  "note": "loc.｜le long de 沿著"
 },
 {
  "id": "L48_réservé_à",
  "lesson": 48,
  "fr": "réservé à",
  "zh": "保留給……的",
  "note": "adj.｜réservé aux entrepreneurs"
 },
 {
  "id": "L48_la_ruche",
  "lesson": 48,
  "fr": "la ruche",
  "zh": "蜂巢",
  "note": "f.｜"
 },
 {
  "id": "L48_entreprendre",
  "lesson": 48,
  "fr": "entreprendre",
  "zh": "創業、著手做",
  "note": "v.｜l'entrepreneur"
 },
 {
  "id": "L48_pérenne",
  "lesson": 48,
  "fr": "pérenne",
  "zh": "長久的、可持續的",
  "note": "adj.｜de manière pérenne"
 },
 {
  "id": "L48_le_déclic",
  "lesson": 48,
  "fr": "le déclic",
  "zh": "靈光一閃",
  "note": "m.｜light bulb moment"
 },
 {
  "id": "L48_la_soirée_dédicace",
  "lesson": 48,
  "fr": "la soirée dédicace",
  "zh": "簽書會",
  "note": "f.｜"
 },
 {
  "id": "L48_relier",
  "lesson": 48,
  "fr": "relier",
  "zh": "連起來",
  "note": "v.｜≠ relire 重讀"
 },
 {
  "id": "L48_la_fracture_numérique",
  "lesson": 48,
  "fr": "la fracture numérique",
  "zh": "數位落差",
  "note": "f.｜"
 },
 {
  "id": "L48_le_thème_clé",
  "lesson": 48,
  "fr": "le thème clé",
  "zh": "關鍵主題",
  "note": "m.｜複數 thèmes clés"
 },
 {
  "id": "L48_Ça_me_plaît_que_le_centr",
  "lesson": 48,
  "fr": "Ça me plaît que le centre commercial soit proche.",
  "zh": "購物中心很近，我很喜歡",
  "note": "que＋subjonctif｜正面。être → soit（老師截圖）"
 },
 {
  "id": "L48_empêcher_quelqu_un_de",
  "lesson": 48,
  "fr": "empêcher quelqu'un de",
  "zh": "讓某人無法……",
  "note": "v.｜empêcher ma fille de dormir"
 },
 {
  "id": "L49_Il_y_a_les_espèces_la_ca",
  "lesson": 49,
  "fr": "Il y a les espèces, la carte bancaire ou les applications.",
  "zh": "可以付現金、刷卡或用手機支付。",
  "note": "🎙 老師示範的回答；⚠️ 逐字稿是 l'espèce，現金要用複數"
 },
 {
  "id": "L49_En_général_je_ne_fais_pa",
  "lesson": 49,
  "fr": "En général, je ne fais pas de réduction.",
  "zh": "一般來說我不打折。",
  "note": "🎙 老師。否定後 une → de"
 },
 {
  "id": "L49_Le_prix_ne_change_pas",
  "lesson": 49,
  "fr": "Le prix ne change pas.",
  "zh": "價錢不會變。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_Si_tu_veux_entrée_plat_d",
  "lesson": 49,
  "fr": "Si tu veux entrée-plat-dessert, c'est un peu plus cher.",
  "zh": "如果你要前菜、主菜加甜點，就會貴一點。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_Le_cours_commence_à_huit",
  "lesson": 49,
  "fr": "Le cours commence à huit heures et demie.",
  "zh": "課八點半開始。",
  "note": "🎙 老師的回答（原話是 8h30）"
 },
 {
  "id": "L49_La_campagne_c_est_plus_c",
  "lesson": 49,
  "fr": "La campagne, c'est plus convivial que Taipei.",
  "zh": "鄉下比台北更容易跟人打成一片。",
  "note": "🎙 老師舉例"
 },
 {
  "id": "L49_Taipei_ce_n_est_pas_très",
  "lesson": 49,
  "fr": "Taipei, ce n'est pas très convivial.",
  "zh": "台北不太容易跟人聊起來。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_Je_te_mets_en_relation_a",
  "lesson": 49,
  "fr": "Je te mets en relation avec quelqu'un d'autre.",
  "zh": "我介紹你認識另一個人。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_On_va_faire_connaissance",
  "lesson": 49,
  "fr": "On va faire connaissance.",
  "zh": "我們來認識一下。",
  "note": "🎙 老師（練習 1a）"
 },
 {
  "id": "L49_Je_t_aide_tu_m_aides_c_e",
  "lesson": 49,
  "fr": "Je t'aide, tu m'aides, c'est de l'entraide.",
  "zh": "我幫你、你幫我，這就是互助。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_J_ai_pris_un_chien_parce",
  "lesson": 49,
  "fr": "J'ai pris un chien parce que j'avais besoin de compagnie.",
  "zh": "我養了一隻狗，因為我需要有人陪。",
  "note": "🎙 老師舉例"
 },
 {
  "id": "L49_Le_chien_te_tient_compag",
  "lesson": 49,
  "fr": "Le chien te tient compagnie.",
  "zh": "狗陪著你。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_Je_te_tiens_compagnie",
  "lesson": 49,
  "fr": "Je te tiens compagnie.",
  "zh": "我陪你。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_J_ai_quelque_chose_qui_m",
  "lesson": 49,
  "fr": "J'ai quelque chose qui me pèse sur le moral.",
  "zh": "有件事一直壓在我心上。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_J_ai_de_la_peine_pour_to",
  "lesson": 49,
  "fr": "J'ai de la peine pour toi.",
  "zh": "我替你難過。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_J_ai_des_choses_à_régler",
  "lesson": 49,
  "fr": "J'ai des choses à régler.",
  "zh": "我有些事要處理。",
  "note": "🎙 老師：例如今天沒辦法上課時"
 },
 {
  "id": "L49_Est_ce_que_toi_tu_as_déj",
  "lesson": 49,
  "fr": "Est-ce que toi, tu as déjà été déprimé ?",
  "zh": "你自己有沒有憂鬱過？",
  "note": "🎙 老師問你"
 },
 {
  "id": "L49_J_ai_dédié_ma_vie_à_ma_f",
  "lesson": 49,
  "fr": "J'ai dédié ma vie à ma famille.",
  "zh": "我把一生獻給了家人。",
  "note": "🎙 老師"
 },
 {
  "id": "L49_Les_musées_ne_sont_pas_c",
  "lesson": 49,
  "fr": "Les musées ne sont pas chers, les concerts sont chers.",
  "zh": "博物館不貴，音樂會很貴。",
  "note": "🎙 老師（口說省了 ne）"
 },
 {
  "id": "L49_un_échange",
  "lesson": 49,
  "fr": "un échange",
  "zh": "交流、你來我往",
  "note": "m.｜第二部分的形式"
 },
 {
  "id": "L49_les_moyens_de_paiement",
  "lesson": 49,
  "fr": "les moyens de paiement",
  "zh": "付款方式",
  "note": "m. pl.｜"
 },
 {
  "id": "L49_les_espèces",
  "lesson": 49,
  "fr": "les espèces",
  "zh": "現金",
  "note": "f. pl.｜payer en espèces；⚠️ 不說 l'espèce"
 },
 {
  "id": "L49_la_carte_bancaire",
  "lesson": 49,
  "fr": "la carte bancaire",
  "zh": "銀行卡、信用卡",
  "note": "f.｜"
 },
 {
  "id": "L49_une_réduction",
  "lesson": 49,
  "fr": "une réduction",
  "zh": "折扣",
  "note": "f.｜faire une réduction"
 },
 {
  "id": "L49_la_formule",
  "lesson": 49,
  "fr": "la formule",
  "zh": "套餐組合",
  "note": "f.｜entrée-plat／plat-dessert"
 },
 {
  "id": "L49_au_même_prix",
  "lesson": 49,
  "fr": "au même prix",
  "zh": "同樣價錢",
  "note": "loc.｜à＋le → au"
 },
 {
  "id": "L49_durer",
  "lesson": 49,
  "fr": "durer",
  "zh": "持續、歷時",
  "note": "v.｜la durée"
 },
 {
  "id": "L49_ce_mois_ci",
  "lesson": 49,
  "fr": "ce mois-ci",
  "zh": "這個月（現在）",
  "note": "loc.｜🎙 永遠指現在這個月"
 },
 {
  "id": "L49_ce_mois_là",
  "lesson": 49,
  "fr": "ce mois-là",
  "zh": "那個月（說過的）",
  "note": "loc.｜📐 標準補充"
 },
 {
  "id": "L49_ces_jours_ci",
  "lesson": 49,
  "fr": "ces jours-ci",
  "zh": "最近這幾天",
  "note": "loc.｜🔗 第46課"
 },
 {
  "id": "L49_un_voyage_d_affaires",
  "lesson": 49,
  "fr": "un voyage d'affaires",
  "zh": "出差",
  "note": "m.｜🧾 截圖；⚠️ affaires 有 s"
 },
 {
  "id": "L49_la_classe_affaires",
  "lesson": 49,
  "fr": "la classe affaires",
  "zh": "商務艙",
  "note": "f.｜🧾 截圖"
 },
 {
  "id": "L49_faire_des_affaires",
  "lesson": 49,
  "fr": "faire des affaires",
  "zh": "做生意",
  "note": "v.｜🧾 截圖"
 },
 {
  "id": "L49_un_homme_d_affaires",
  "lesson": 49,
  "fr": "un homme d'affaires",
  "zh": "商人",
  "note": "m.｜🎙 老師"
 },
 {
  "id": "L49_convivial",
  "lesson": 49,
  "fr": "convivial",
  "zh": "容易跟人打成一片的",
  "note": "adj.｜複數 conviviaux"
 },
 {
  "id": "L49_déshumanisé",
  "lesson": 49,
  "fr": "déshumanisé",
  "zh": "沒有人味的",
  "note": "adj.｜練習 1e"
 },
 {
  "id": "L49_mettre_en_relation",
  "lesson": 49,
  "fr": "mettre en relation",
  "zh": "介紹兩人認識",
  "note": "v.｜je les mets en relation"
 },
 {
  "id": "L49_sympathiser",
  "lesson": 49,
  "fr": "sympathiser",
  "zh": "變成朋友",
  "note": "v.｜練習 1b"
 },
 {
  "id": "L49_blablater",
  "lesson": 49,
  "fr": "blablater",
  "zh": "瞎聊",
  "note": "v.｜口語"
 },
 {
  "id": "L49_créer_du_lien",
  "lesson": 49,
  "fr": "créer du lien",
  "zh": "建立連結",
  "note": "v.｜練習 1d"
 },
 {
  "id": "L49_échanger_des_nouvelles",
  "lesson": 49,
  "fr": "échanger des nouvelles",
  "zh": "互通近況",
  "note": "v.｜"
 },
 {
  "id": "L49_se_retrouver",
  "lesson": 49,
  "fr": "se retrouver",
  "zh": "碰面、聚在一起",
  "note": "v.｜"
 },
 {
  "id": "L49_l_ami_d_un_ami",
  "lesson": 49,
  "fr": "l'ami d'un ami",
  "zh": "朋友的朋友",
  "note": "m.｜🗣 你的萬聖節故事"
 },
 {
  "id": "L49_l_entraide",
  "lesson": 49,
  "fr": "l'entraide",
  "zh": "互助",
  "note": "f.｜entre＋aide"
 },
 {
  "id": "L49_l_aidant_l_aidante",
  "lesson": 49,
  "fr": "l'aidant, l'aidante",
  "zh": "照顧者",
  "note": "n.｜"
 },
 {
  "id": "L49_avoir_du_temps_à_donner",
  "lesson": 49,
  "fr": "avoir du temps à donner",
  "zh": "有時間可以付出",
  "note": "v.｜練習 4e"
 },
 {
  "id": "L49_prendre_soin_de",
  "lesson": 49,
  "fr": "prendre soin de",
  "zh": "照顧",
  "note": "v.｜🔗 第48課"
 },
 {
  "id": "L49_répondre_à_un_besoin",
  "lesson": 49,
  "fr": "répondre à un besoin",
  "zh": "回應需求",
  "note": "v.｜練習 4g"
 },
 {
  "id": "L49_répondre_présent",
  "lesson": 49,
  "fr": "répondre présent",
  "zh": "需要時挺身而出",
  "note": "v.｜練習 4c"
 },
 {
  "id": "L49_soulagé",
  "lesson": 49,
  "fr": "soulagé",
  "zh": "鬆一口氣的",
  "note": "adj.｜陰性 soulagée"
 },
 {
  "id": "L49_le_volontaire",
  "lesson": 49,
  "fr": "le volontaire",
  "zh": "志工",
  "note": "m.｜la volontaire；練習 4a"
 },
 {
  "id": "L49_le_volontariat",
  "lesson": 49,
  "fr": "le volontariat",
  "zh": "志工服務",
  "note": "m.｜la volonté 意願"
 },
 {
  "id": "L49_ne_plus_pouvoir",
  "lesson": 49,
  "fr": "ne plus pouvoir",
  "zh": "已經做不到了",
  "note": "v.｜≠ je n'ai pas le temps"
 },
 {
  "id": "L49_une_femme_de_ménage",
  "lesson": 49,
  "fr": "une femme de ménage",
  "zh": "打掃阿姨",
  "note": "f.｜"
 },
 {
  "id": "L49_les_tâches_ménagères",
  "lesson": 49,
  "fr": "les tâches ménagères",
  "zh": "家事",
  "note": "f. pl.｜"
 },
 {
  "id": "L49_le_réconfort",
  "lesson": 49,
  "fr": "le réconfort",
  "zh": "安慰",
  "note": "m.｜練習 4g"
 },
 {
  "id": "L49_avoir_besoin_de_compagni",
  "lesson": 49,
  "fr": "avoir besoin de compagnie",
  "zh": "需要有人陪",
  "note": "v.｜練習 5b"
 },
 {
  "id": "L49_tenir_compagnie_à",
  "lesson": 49,
  "fr": "tenir compagnie à",
  "zh": "陪伴某人",
  "note": "v.｜練習 5e"
 },
 {
  "id": "L49_avoir_le_moral_au_plus_b",
  "lesson": 49,
  "fr": "avoir le moral au plus bas",
  "zh": "心情跌到谷底",
  "note": "v.｜練習 5c"
 },
 {
  "id": "L49_n_avoir_personne_à_qui_p",
  "lesson": 49,
  "fr": "n'avoir personne à qui parler",
  "zh": "沒有人可以說話",
  "note": "v.｜練習 5f"
 },
 {
  "id": "L49_peser_sur_le_moral",
  "lesson": 49,
  "fr": "peser sur le moral",
  "zh": "壓在心上",
  "note": "v.｜peser 秤重"
 },
 {
  "id": "L49_se_trouver_dans_l_embarr",
  "lesson": 49,
  "fr": "se trouver dans l'embarras",
  "zh": "左右為難",
  "note": "v.｜練習 5d（老師）"
 },
 {
  "id": "L49_avoir_de_la_peine",
  "lesson": 49,
  "fr": "avoir de la peine",
  "zh": "難過",
  "note": "v.｜j'ai de la peine pour toi"
 },
 {
  "id": "L49_régler",
  "lesson": 49,
  "fr": "régler",
  "zh": "解決；調整；付錢",
  "note": "v.｜le réglage 設定"
 },
 {
  "id": "L49_déprimé",
  "lesson": 49,
  "fr": "déprimé",
  "zh": "憂鬱的",
  "note": "adj.｜陰性 déprimée"
 },
 {
  "id": "L49_l_humeur",
  "lesson": 49,
  "fr": "l'humeur",
  "zh": "心情、情緒",
  "note": "f.｜練習 5a"
 },
 {
  "id": "L49_dédier_à",
  "lesson": 49,
  "fr": "dédier à",
  "zh": "獻給",
  "note": "v.｜dédié(e) à 專為……"
 },
 {
  "id": "L49_le_trophée",
  "lesson": 49,
  "fr": "le trophée",
  "zh": "獎盃",
  "note": "m.｜⚠️ 陽性：ce trophée"
 },
 {
  "id": "L49_lutter_pour",
  "lesson": 49,
  "fr": "lutter pour",
  "zh": "為……奮鬥",
  "note": "v.｜la lutte 摔角"
 },
 {
  "id": "L49_remettre_du_sens",
  "lesson": 49,
  "fr": "remettre du sens",
  "zh": "讓……重新有意義",
  "note": "v.｜dans son quotidien"
 },
 {
  "id": "L49_la_mise_en_action",
  "lesson": 49,
  "fr": "la mise en action",
  "zh": "開始行動",
  "note": "f.｜練習 6e 一類"
 },
 {
  "id": "L49_la_réflexion",
  "lesson": 49,
  "fr": "la réflexion",
  "zh": "思考",
  "note": "f.｜"
 },
 {
  "id": "L49_le_féminisme",
  "lesson": 49,
  "fr": "le féminisme",
  "zh": "女權主義",
  "note": "m.｜練習 6g"
 },
 {
  "id": "L49_l_inspiration",
  "lesson": 49,
  "fr": "l'inspiration",
  "zh": "靈感",
  "note": "f.｜"
 },
 {
  "id": "L49_le_grimpeur",
  "lesson": 49,
  "fr": "le grimpeur",
  "zh": "攀岩的人",
  "note": "m.｜grimper 爬"
 },
 {
  "id": "L49_la_voie",
  "lesson": 49,
  "fr": "la voie",
  "zh": "（攀岩）路線",
  "note": "f.｜"
 },
 {
  "id": "L49_s_y_mettre",
  "lesson": 49,
  "fr": "s'y mettre",
  "zh": "開始投入",
  "note": "v.｜je viens de m'y mettre"
 },
 {
  "id": "L49_croiser_quelqu_un",
  "lesson": 49,
  "fr": "croiser quelqu'un",
  "zh": "碰到某人",
  "note": "v.｜on ne s'est pas croisés"
 },
 {
  "id": "L49_le_côté_social",
  "lesson": 49,
  "fr": "le côté social",
  "zh": "社交的那一面",
  "note": "m.｜"
 },
 {
  "id": "L49_un_défi_collectif",
  "lesson": 49,
  "fr": "un défi collectif",
  "zh": "團體挑戰",
  "note": "m.｜défi personnel 個人挑戰"
 },
 {
  "id": "L49_souple",
  "lesson": 49,
  "fr": "souple",
  "zh": "柔軟的",
  "note": "adj.｜"
 },
 {
  "id": "L49_ça_donne_envie",
  "lesson": 49,
  "fr": "ça donne envie",
  "zh": "讓人想試",
  "note": "loc.｜"
 },
 {
  "id": "L49_reprendre",
  "lesson": 49,
  "fr": "reprendre",
  "zh": "重新開始",
  "note": "v.｜reprendre le sport"
 },
 {
  "id": "L49_tentant",
  "lesson": 49,
  "fr": "tentant",
  "zh": "誘人的",
  "note": "adj.｜陰性 tentante"
 },
 {
  "id": "L49_prévenir",
  "lesson": 49,
  "fr": "prévenir",
  "zh": "事先告知",
  "note": "v.｜je vais la prévenir"
 },
 {
  "id": "L49_les_événements_culturels",
  "lesson": 49,
  "fr": "les événements culturels",
  "zh": "文化活動",
  "note": "m. pl.｜"
 },
 {
  "id": "L49_gratuit",
  "lesson": 49,
  "fr": "gratuit",
  "zh": "免費的",
  "note": "adj.｜陰性 gratuite"
 },
 {
  "id": "L49_souffler_le_chaud_et_le",
  "lesson": 49,
  "fr": "souffler le chaud et le froid",
  "zh": "時好時壞、反覆",
  "note": "loc.｜souffler 吹"
 },
 {
  "id": "L49_déverser",
  "lesson": 49,
  "fr": "déverser",
  "zh": "大量倒出、灑",
  "note": "v.｜des litres d'eau déversés"
 },
 {
  "id": "L49_rafraîchir",
  "lesson": 49,
  "fr": "rafraîchir",
  "zh": "使涼快",
  "note": "v.｜"
 },
 {
  "id": "L49_le_spectateur",
  "lesson": 49,
  "fr": "le spectateur",
  "zh": "觀眾",
  "note": "m.｜"
 },
 {
  "id": "L49_l_agriculteur",
  "lesson": 49,
  "fr": "l'agriculteur",
  "zh": "農民",
  "note": "m.｜"
 },
 {
  "id": "L49_rationné",
  "lesson": 49,
  "fr": "rationné",
  "zh": "被限量的",
  "note": "adj.｜課本註：limités"
 },
 {
  "id": "L49_choquer",
  "lesson": 49,
  "fr": "choquer",
  "zh": "使震驚、引起反感",
  "note": "v.｜"
 },
 {
  "id": "L49_une_manifestation",
  "lesson": 49,
  "fr": "une manifestation",
  "zh": "活動；遊行",
  "note": "f.｜"
 },
 {
  "id": "L49_la_vigne",
  "lesson": 49,
  "fr": "la vigne",
  "zh": "葡萄園",
  "note": "f.｜"
 },
 {
  "id": "L49_arracher",
  "lesson": 49,
  "fr": "arracher",
  "zh": "拔除",
  "note": "v.｜"
 },
 {
  "id": "L49_accueillir_le_public",
  "lesson": 49,
  "fr": "accueillir le public",
  "zh": "容納觀眾",
  "note": "v.｜🔗 第48課 accueillir"
 },
 {
  "id": "L49_dénoncer",
  "lesson": 49,
  "fr": "dénoncer",
  "zh": "揭發、譴責",
  "note": "v.｜"
 },
 {
  "id": "L49_le_fondateur",
  "lesson": 49,
  "fr": "le fondateur",
  "zh": "創辦人",
  "note": "m.｜"
 },
 {
  "id": "L49_le_refus",
  "lesson": 49,
  "fr": "le refus",
  "zh": "拒絕",
  "note": "m.｜refuser"
 },
 {
  "id": "L49_le_déplacement",
  "lesson": 49,
  "fr": "le déplacement",
  "zh": "移動、出行",
  "note": "m.｜déplacer"
 },
 {
  "id": "L49_étroitement_liées",
  "lesson": 49,
  "fr": "étroitement liées",
  "zh": "密切相關的",
  "note": "adj.｜étroit 窄"
 },
 {
  "id": "L49_privilégier",
  "lesson": 49,
  "fr": "privilégier",
  "zh": "優先選擇",
  "note": "v.｜⚠️ 不是特權"
 },
 {
  "id": "L49_faire_l_impasse_sur",
  "lesson": 49,
  "fr": "faire l'impasse sur",
  "zh": "略過、放棄",
  "note": "v.｜"
 },
 {
  "id": "L49_quitte_à",
  "lesson": 49,
  "fr": "quitte à",
  "zh": "就算要……也",
  "note": "loc.｜quitte à＋原形"
 },
 {
  "id": "L50_Tu_as_fermé_la_porte_à_c",
  "lesson": 50,
  "fr": "Tu as fermé la porte à clé ? — Sans doute.",
  "zh": "你門鎖了嗎？——應該有吧。",
  "note": "⭐ sans doute＝大概，不是「毫無疑問」；確定要說 sans aucun doute"
 },
 {
  "id": "L50_Je_me_méfie_des_chiens",
  "lesson": 50,
  "fr": "Je me méfie des chiens.",
  "zh": "我對狗很提防。",
  "note": "🎙 老師；se méfier de"
 },
 {
  "id": "L50_Je_suis_un_geek_de_l_IA",
  "lesson": 50,
  "fr": "Je suis un geek de l'IA.",
  "zh": "我是 AI 宅。",
  "note": "🎙 老師"
 },
 {
  "id": "L50_J_ai_quelque_chose_dans",
  "lesson": 50,
  "fr": "J'ai quelque chose dans la gorge.",
  "zh": "我喉嚨卡卡的。",
  "note": "🎙 老師說 dans ma gorge，身體部位通常用 la"
 },
 {
  "id": "L50_Je_n_en_ai_que_deux",
  "lesson": 50,
  "fr": "Je n'en ai que deux.",
  "zh": "我只有兩個。",
  "note": "🎙 老師口語說 j'en ai que deux"
 },
 {
  "id": "L50_un_rappeur",
  "lesson": 50,
  "fr": "un rappeur",
  "zh": "饒舌歌手",
  "note": "m.｜兩個 p；陰性 une rappeuse（截圖上有寫）"
 },
 {
  "id": "L50_un_conservatoire",
  "lesson": 50,
  "fr": "un conservatoire",
  "zh": "音樂學院",
  "note": "m.｜老師：學音樂的學校"
 },
 {
  "id": "L50_engagé",
  "lesson": 50,
  "fr": "engagé",
  "zh": "有社會訴求的",
  "note": "adj.｜des textes engagés"
 },
 {
  "id": "L50_un_mannequin",
  "lesson": 50,
  "fr": "un mannequin",
  "zh": "模特兒",
  "note": "m.｜男女都用 un"
 },
 {
  "id": "L50_malgache",
  "lesson": 50,
  "fr": "malgache",
  "zh": "馬達加斯加的",
  "note": "adj.｜franco-malgache"
 },
 {
  "id": "L50_un_caleçon",
  "lesson": 50,
  "fr": "un caleçon",
  "zh": "男生四角內褲",
  "note": "m.｜老師閒聊"
 },
 {
  "id": "L50_les_applaudissements",
  "lesson": 50,
  "fr": "les applaudissements",
  "zh": "掌聲",
  "note": "m. pl.｜動詞 applaudir"
 },
 {
  "id": "L50_la_compagnie",
  "lesson": 50,
  "fr": "la compagnie",
  "zh": "劇團",
  "note": "f.｜🔎 當堂糊掉"
 },
 {
  "id": "L50_l_éclairage",
  "lesson": 50,
  "fr": "l'éclairage",
  "zh": "燈光",
  "note": "m.｜"
 },
 {
  "id": "L50_la_mise_en_scène",
  "lesson": 50,
  "fr": "la mise en scène",
  "zh": "舞台或電影的調度",
  "note": "f.｜mettre en scène"
 },
 {
  "id": "L50_le_premier_rang",
  "lesson": 50,
  "fr": "le premier rang",
  "zh": "第一排",
  "note": "m.｜rang 也是排名"
 },
 {
  "id": "L50_le_dernier_rang",
  "lesson": 50,
  "fr": "le dernier rang",
  "zh": "最後一排",
  "note": "m.｜"
 },
 {
  "id": "L50_le_public",
  "lesson": 50,
  "fr": "le public",
  "zh": "觀眾",
  "note": "m.｜"
 },
 {
  "id": "L50_la_scène",
  "lesson": 50,
  "fr": "la scène",
  "zh": "舞台",
  "note": "f.｜L'artiste est sur la scène."
 },
 {
  "id": "L50_les_sifflets",
  "lesson": 50,
  "fr": "les sifflets",
  "zh": "噓聲、口哨聲",
  "note": "m. pl.｜🔎 當堂糊掉；在法國吹口哨常表示不滿"
 },
 {
  "id": "L50_la_troupe",
  "lesson": 50,
  "fr": "la troupe",
  "zh": "表演團隊",
  "note": "f.｜"
 },
 {
  "id": "L50_un_acrobate",
  "lesson": 50,
  "fr": "un acrobate",
  "zh": "特技演員",
  "note": "m.｜"
 },
 {
  "id": "L50_le_chapiteau",
  "lesson": 50,
  "fr": "le chapiteau",
  "zh": "馬戲帳篷",
  "note": "m.｜老師：馬戲在帳篷裡"
 },
 {
  "id": "L50_le_clown",
  "lesson": 50,
  "fr": "le clown",
  "zh": "小丑",
  "note": "m.｜[klun]"
 },
 {
  "id": "L50_le_jongleur",
  "lesson": 50,
  "fr": "le jongleur",
  "zh": "雜耍藝人",
  "note": "m.｜陰性 la jongleuse"
 },
 {
  "id": "L50_En_piste",
  "lesson": 50,
  "fr": "En piste !",
  "zh": "上場！",
  "note": "expr.｜"
 },
 {
  "id": "L50_faire_rire_petits_et_gra",
  "lesson": 50,
  "fr": "faire rire petits et grands",
  "zh": "逗得老少都笑",
  "note": "expr.｜"
 },
 {
  "id": "L50_mener_une_vie_de_bohème",
  "lesson": 50,
  "fr": "mener une vie de bohème",
  "zh": "過著放浪不羈的生活",
  "note": "expr.｜當堂沒講"
 },
 {
  "id": "L50_le_freestyle",
  "lesson": 50,
  "fr": "le freestyle",
  "zh": "即興饒舌",
  "note": "m.｜"
 },
 {
  "id": "L50_la_musique_classique",
  "lesson": 50,
  "fr": "la musique classique",
  "zh": "古典音樂",
  "note": "f.｜"
 },
 {
  "id": "L50_la_musique_électronique",
  "lesson": 50,
  "fr": "la musique électronique",
  "zh": "電子音樂",
  "note": "f.｜老師舉 David Guetta"
 },
 {
  "id": "L50_la_variété",
  "lesson": 50,
  "fr": "la variété",
  "zh": "通俗流行歌",
  "note": "f.｜"
 },
 {
  "id": "L50_un_album",
  "lesson": 50,
  "fr": "un album",
  "zh": "專輯",
  "note": "m.｜"
 },
 {
  "id": "L50_la_compositrice",
  "lesson": 50,
  "fr": "la compositrice",
  "zh": "女作曲家",
  "note": "f.｜陽性 le compositeur"
 },
 {
  "id": "L50_le_disque_d_or",
  "lesson": 50,
  "fr": "le disque d'or",
  "zh": "金唱片",
  "note": "m.｜"
 },
 {
  "id": "L50_le_duo",
  "lesson": 50,
  "fr": "le duo",
  "zh": "二重唱",
  "note": "m.｜"
 },
 {
  "id": "L50_la_mélodie",
  "lesson": 50,
  "fr": "la mélodie",
  "zh": "旋律",
  "note": "f.｜"
 },
 {
  "id": "L50_le_rythme",
  "lesson": 50,
  "fr": "le rythme",
  "zh": "節奏",
  "note": "m.｜"
 },
 {
  "id": "L50_les_paroles",
  "lesson": 50,
  "fr": "les paroles",
  "zh": "歌詞",
  "note": "f. pl.｜也可以說 le texte"
 },
 {
  "id": "L50_être_au_sommet",
  "lesson": 50,
  "fr": "être au sommet",
  "zh": "處於巔峰",
  "note": "expr.｜"
 },
 {
  "id": "L50_être_une_star",
  "lesson": 50,
  "fr": "être une star",
  "zh": "是明星",
  "note": "expr.｜"
 },
 {
  "id": "L50_À_mon_avis",
  "lesson": 50,
  "fr": "À mon avis",
  "zh": "我認為",
  "note": ""
 },
 {
  "id": "L50_D_après_moi",
  "lesson": 50,
  "fr": "D'après moi",
  "zh": "依我看",
  "note": ""
 },
 {
  "id": "L50_Selon_moi",
  "lesson": 50,
  "fr": "Selon moi",
  "zh": "依我看",
  "note": ""
 },
 {
  "id": "L50_Personnellement",
  "lesson": 50,
  "fr": "Personnellement",
  "zh": "就我個人而言",
  "note": ""
 },
 {
  "id": "L50_En_ce_qui_me_concerne",
  "lesson": 50,
  "fr": "En ce qui me concerne",
  "zh": "就我而言",
  "note": ""
 },
 {
  "id": "L50_une_superproduction",
  "lesson": 50,
  "fr": "une superproduction",
  "zh": "大製作",
  "note": "f.｜＝blockbuster，也說 une grosse machine"
 },
 {
  "id": "L50_le_film_d_auteur",
  "lesson": 50,
  "fr": "le film d'auteur",
  "zh": "作者電影",
  "note": "m.｜blockbuster 的反義"
 },
 {
  "id": "L50_élitiste",
  "lesson": 50,
  "fr": "élitiste",
  "zh": "只給少數人的",
  "note": "adj.｜"
 },
 {
  "id": "L50_la_médiatisation",
  "lesson": 50,
  "fr": "la médiatisation",
  "zh": "媒體曝光",
  "note": "f.｜"
 },
 {
  "id": "L50_la_pub",
  "lesson": 50,
  "fr": "la pub",
  "zh": "廣告",
  "note": "f.｜publicité 的簡稱"
 },
 {
  "id": "L50_une_accroche",
  "lesson": 50,
  "fr": "une accroche",
  "zh": "吸引人的開頭",
  "note": "f.｜teaser 的法文"
 },
 {
  "id": "L50_la_bande_annonce",
  "lesson": 50,
  "fr": "la bande-annonce",
  "zh": "電影預告片",
  "note": "f.｜trailer"
 },
 {
  "id": "L50_un_mot_valise",
  "lesson": 50,
  "fr": "un mot-valise",
  "zh": "混成詞",
  "note": "m.｜兩個字併成一個"
 },
 {
  "id": "L50_un_retour_en_arrière",
  "lesson": 50,
  "fr": "un retour en arrière",
  "zh": "倒敘",
  "note": "m.｜flashback"
 },
 {
  "id": "L50_s_essouffler",
  "lesson": 50,
  "fr": "s'essouffler",
  "zh": "喘不過氣、後繼無力",
  "note": "v.｜une saga qui s'essouffle"
 },
 {
  "id": "L50_un_film_culte",
  "lesson": 50,
  "fr": "un film culte",
  "zh": "經典電影",
  "note": "m.｜老師：大家都該知道的"
 },
 {
  "id": "L50_un_œuf_au_plat",
  "lesson": 50,
  "fr": "un œuf au plat",
  "zh": "荷包蛋",
  "note": "老師最喜歡"
 },
 {
  "id": "L50_des_œufs_brouillés",
  "lesson": 50,
  "fr": "des œufs brouillés",
  "zh": "炒蛋",
  "note": "你最喜歡"
 },
 {
  "id": "L50_un_œuf_à_la_coque",
  "lesson": 50,
  "fr": "un œuf à la coque",
  "zh": "帶殼半熟蛋",
  "note": "蛋黃是流動的"
 },
 {
  "id": "L50_un_œuf_mollet",
  "lesson": 50,
  "fr": "un œuf mollet",
  "zh": "溏心蛋",
  "note": "剝殼吃，最接近拉麵上那種"
 },
 {
  "id": "L50_un_œuf_dur",
  "lesson": 50,
  "fr": "un œuf dur",
  "zh": "全熟水煮蛋",
  "note": ""
 },
 {
  "id": "L50_un_œuf_poché",
  "lesson": 50,
  "fr": "un œuf poché",
  "zh": "水波蛋",
  "note": "打進滾水煮幾分鐘"
 },
 {
  "id": "L50_un_œuf_parfait",
  "lesson": 50,
  "fr": "un œuf parfait",
  "zh": "低溫慢煮蛋",
  "note": "老師：大約一小時"
 },
 {
  "id": "L50_une_omelette",
  "lesson": 50,
  "fr": "une omelette",
  "zh": "歐姆蛋",
  "note": ""
 },
 {
  "id": "L51_Je_ne_vais_au_cinéma_qu",
  "lesson": 51,
  "fr": "Je ne vais au cinéma qu'une fois par mois.",
  "zh": "我一個月只去一次電影院。",
  "note": "⭐ p.49；地點 au cinéma 先講，que 放在 une fois 前面"
 },
 {
  "id": "L51_Je_n_en_ai_vu_qu_un_ce_m",
  "lesson": 51,
  "fr": "Je n'en ai vu qu'un ce mois-ci.",
  "zh": "這個月我只看了一部。",
  "note": "⭐ ne 在 en 前面；que 在過去分詞 vu 後面"
 },
 {
  "id": "L51_Je_n_en_ai_pas_vu_qu_une",
  "lesson": 51,
  "fr": "Je n'en ai pas vu qu'une.",
  "zh": "我看的不只一個。",
  "note": "🎙 老師打在截圖上：加了 pas 意思就反過來"
 },
 {
  "id": "L51_Nous_n_avons_vu_qu_un_fi",
  "lesson": 51,
  "fr": "Nous n'avons vu qu'un film.",
  "zh": "我們只看了一部電影。",
  "note": "⭐ Remarques：複合時態，que 在過去分詞後面"
 },
 {
  "id": "L51_Tu_n_as_qu_à_demander_au",
  "lesson": 51,
  "fr": "Tu n'as qu'à demander au metteur en scène.",
  "zh": "你去問導演就好了。",
  "note": "⭐ ＝Tu devrais demander au metteur en scène.（建議）"
 },
 {
  "id": "L51_Tu_n_as_qu_à_pratiquer",
  "lesson": 51,
  "fr": "Tu n'as qu'à pratiquer.",
  "zh": "你只要練習就好。",
  "note": "🎙 老師舉例：你說 Je veux réussir le B2，他就這樣回"
 },
 {
  "id": "L51_Je_ne_lui_ai_dit_que_la",
  "lesson": 51,
  "fr": "Je ne lui ai dit que la vérité.",
  "zh": "我只跟他說了實話。",
  "note": "⭐ c"
 },
 {
  "id": "L51_Nous_n_y_reviendrons_que",
  "lesson": 51,
  "fr": "Nous n'y reviendrons que dans un an.",
  "zh": "我們一年後才會再回去那裡。",
  "note": "⭐ d（老師打在截圖上）"
 },
 {
  "id": "L51_Il_n_y_avait_que_deux_mu",
  "lesson": 51,
  "fr": "Il n'y avait que deux musiciens sur scène.",
  "zh": "台上只有兩個樂手。",
  "note": "⭐ e"
 },
 {
  "id": "L51_Étant_donné_qu_il_pleuva",
  "lesson": 51,
  "fr": "Étant donné qu'il pleuvait, nous sommes allés au musée.",
  "zh": "因為在下雨，我們就去了博物館。",
  "note": "⭐ ＋句子"
 },
 {
  "id": "L51_Puisque_tu_es_là_viens_m",
  "lesson": 51,
  "fr": "Puisque tu es là, viens m'aider.",
  "zh": "既然你在，來幫我。",
  "note": "⭐ 雙方都知道你在這裡"
 },
 {
  "id": "L51_Il_a_tellement_aimé_le_f",
  "lesson": 51,
  "fr": "Il a tellement aimé le film qu'il est retourné le voir.",
  "zh": "他太喜歡那部電影了，又回去看了一次。",
  "note": "⭐ tellement…que"
 },
 {
  "id": "L51_Comme_ils_étaient_fatigu",
  "lesson": 51,
  "fr": "Comme ils étaient fatigués, ils ne sont pas allés au cinéma.",
  "zh": "由於他們很累，就沒去看電影。",
  "note": "⭐ Remarques；老師：comme 也有「像」的意思（Je suis comme toi）"
 },
 {
  "id": "L51_Je_suis_à_l_origine_de_c",
  "lesson": 51,
  "fr": "Je suis à l'origine de ce problème.",
  "zh": "這個問題是我造成的。",
  "note": "🎙 老師的例子；主詞不一定是 je"
 },
 {
  "id": "L51_Je_reste_interdite_muett",
  "lesson": 51,
  "fr": "Je reste interdite, muette, pétrifiée.",
  "zh": "我愣住了，說不出話，動彈不得。",
  "note": "⭐ 老師：她就是很震撼"
 },
 {
  "id": "L51_Je_préfère_voir_les_film",
  "lesson": 51,
  "fr": "Je préfère voir les films d'action sur grand écran.",
  "zh": "動作片我比較喜歡在大銀幕看。",
  "note": "⭐ 1f；當堂答出來"
 },
 {
  "id": "L51_Cette_peinture_symbolise",
  "lesson": 51,
  "fr": "Cette peinture symbolise la vie de Van Gogh.",
  "zh": "這幅畫象徵梵谷的一生。",
  "note": "🎙 老師的例子"
 },
 {
  "id": "L51_Aucune_langue_n_est_diff",
  "lesson": 51,
  "fr": "Aucune langue n'est difficile.",
  "zh": "沒有一種語言是難的。",
  "note": "⭐ Remarques；有 ne、沒有 pas"
 },
 {
  "id": "L51_Tous_les_candidats_sont",
  "lesson": 51,
  "fr": "Tous les candidats sont francophiles.",
  "zh": "所有參賽者都喜愛法語文化。",
  "note": "⭐ 形容詞：tous 的 s 不唸"
 },
 {
  "id": "L51_Tous_sont_francophiles",
  "lesson": 51,
  "fr": "Tous sont francophiles.",
  "zh": "大家都喜愛法語文化。",
  "note": "⭐ 代名詞：tous 的 s 要唸"
 },
 {
  "id": "L51_Certaines_sont_très_surp",
  "lesson": 51,
  "fr": "Certaines sont très surprenantes.",
  "zh": "有些非常令人驚訝。",
  "note": "⭐ 1c"
 },
 {
  "id": "L51_Et_quand_un_Français_fai",
  "lesson": 51,
  "fr": "Et quand un Français fait une blague, je panique.",
  "zh": "法國人一開玩笑，我就慌了。",
  "note": "⭐"
 },
 {
  "id": "L51_J_admire_la_France_et_sa",
  "lesson": 51,
  "fr": "J'admire la France et sa langue.",
  "zh": "我欣賞法國和它的語言。",
  "note": "⭐"
 },
 {
  "id": "L51_Ça_on_a_déjà_un_peu_vu",
  "lesson": 51,
  "fr": "Ça, on a déjà un peu vu.",
  "zh": "這個我們之前稍微看過了。",
  "note": "🎙 開場講 ne…que"
 },
 {
  "id": "L51_Vous_devez_savoir_ce_typ",
  "lesson": 51,
  "fr": "Vous devez savoir ce type de mot.",
  "zh": "你們一定要會這類詞。",
  "note": "🎙 講因果連接詞"
 },
 {
  "id": "L51_Il_m_en_reste_trois",
  "lesson": 51,
  "fr": "Il m'en reste trois.",
  "zh": "我還剩三個。",
  "note": "🎙 解釋 rester＝剩下"
 },
 {
  "id": "L51_Le_film_sort_le_25_novem",
  "lesson": 51,
  "fr": "Le film sort le 25 novembre.",
  "zh": "電影 11 月 25 日上映。",
  "note": "🎙 解釋 la sortie"
 },
 {
  "id": "L51_Est_ce_que_tu_as_déjà_eu",
  "lesson": 51,
  "fr": "Est-ce que tu as déjà eu un choc devant un chef-d'œuvre ?",
  "zh": "你有沒有在一件傑作前面受到震撼過？",
  "note": "🎙 p.52 口說題"
 },
 {
  "id": "L51_On_commence_par_regarder",
  "lesson": 51,
  "fr": "On commence par regarder ça, après on reviendra au texte.",
  "zh": "我們先看這個，之後再回到課文。",
  "note": "🎙 先看文法再看閱讀"
 },
 {
  "id": "L51_Aucune_langue_n_est_diff_2",
  "lesson": 51,
  "fr": "Aucune langue n'est difficile. Tu es d'accord ?",
  "zh": "沒有一種語言是難的。你同意嗎？",
  "note": "🎙 接著是 Non, le français c'est difficile."
 },
 {
  "id": "L51_Viens_m_aider",
  "lesson": 51,
  "fr": "Viens m'aider.",
  "zh": "來幫我。",
  "note": "⭐ ❓ 課堂上出現 viens aider moi（逐字稿分不出是誰說的）→ 受詞代名詞放在原形動詞前面"
 },
 {
  "id": "L51_Tu_as_eu_un_choc_en_Isla",
  "lesson": 51,
  "fr": "Tu as eu un choc en Islande.",
  "zh": "你在冰島受到很大的震撼。",
  "note": "🎙 老師說 à l'Islande → 陰性國名前用 en"
 },
 {
  "id": "L51_parce_que",
  "lesson": 51,
  "fr": "parce que",
  "zh": "因為",
  "note": "句子｜最一般"
 },
 {
  "id": "L51_puisque",
  "lesson": 51,
  "fr": "puisque",
  "zh": "既然",
  "note": "句子｜原因雙方都知道"
 },
 {
  "id": "L51_comme",
  "lesson": 51,
  "fr": "comme",
  "zh": "由於",
  "note": "句子｜一定放句首"
 },
 {
  "id": "L51_étant_donné_que",
  "lesson": 51,
  "fr": "étant donné que",
  "zh": "鑑於",
  "note": "句子｜正式"
 },
 {
  "id": "L51_étant_donné",
  "lesson": 51,
  "fr": "étant donné",
  "zh": "鑑於",
  "note": "名詞｜不變化"
 },
 {
  "id": "L51_en_raison_de",
  "lesson": 51,
  "fr": "en raison de",
  "zh": "由於",
  "note": "名詞｜正式"
 },
 {
  "id": "L51_être_à_l_origine_de",
  "lesson": 51,
  "fr": "être à l'origine de",
  "zh": "是…的起因",
  "note": "名詞｜動詞片語"
 },
 {
  "id": "L51_s_expliquer_par",
  "lesson": 51,
  "fr": "s'expliquer par",
  "zh": "原因在於",
  "note": "名詞｜動詞片語"
 },
 {
  "id": "L51_par_conséquent",
  "lesson": 51,
  "fr": "par conséquent",
  "zh": "因此",
  "note": "正式，老師推薦寫作用"
 },
 {
  "id": "L51_du_coup",
  "lesson": 51,
  "fr": "du coup",
  "zh": "結果、所以",
  "note": "口語"
 },
 {
  "id": "L51_alors",
  "lesson": 51,
  "fr": "alors",
  "zh": "所以",
  "note": "口語，老師：跟 donc 差不多"
 },
 {
  "id": "L51_tellement_que",
  "lesson": 51,
  "fr": "tellement…que",
  "zh": "太…所以",
  "note": "si…que 也一樣"
 },
 {
  "id": "L51_ce_qui_fait_que",
  "lesson": 51,
  "fr": "ce qui fait que",
  "zh": "這使得",
  "note": "口語"
 },
 {
  "id": "L51_c_est_pour_cela_que",
  "lesson": 51,
  "fr": "c'est pour cela que",
  "zh": "就是因為這樣",
  "note": ""
 },
 {
  "id": "L51_c_est_pourquoi",
  "lesson": 51,
  "fr": "c'est pourquoi",
  "zh": "這就是為什麼",
  "note": ""
 },
 {
  "id": "L51_entraîner",
  "lesson": 51,
  "fr": "entraîner",
  "zh": "導致",
  "note": "動詞"
 },
 {
  "id": "L51_provoquer",
  "lesson": 51,
  "fr": "provoquer",
  "zh": "引起",
  "note": "動詞"
 },
 {
  "id": "L51_causer",
  "lesson": 51,
  "fr": "causer",
  "zh": "造成",
  "note": "動詞"
 },
 {
  "id": "L51_avoir_pour_conséquence",
  "lesson": 51,
  "fr": "avoir pour conséquence",
  "zh": "造成…後果",
  "note": "動詞片語"
 },
 {
  "id": "L51_l_effet",
  "lesson": 51,
  "fr": "l'effet",
  "zh": "效果、影響",
  "note": "名詞"
 },
 {
  "id": "L51_le_résultat",
  "lesson": 51,
  "fr": "le résultat",
  "zh": "結果",
  "note": "名詞；老師打 donc le résultat …"
 },
 {
  "id": "L51_une_œuvre",
  "lesson": 51,
  "fr": "une œuvre",
  "zh": "作品",
  "note": "n.f.｜chef-d'œuvre 傑作"
 },
 {
  "id": "L51_un_peintre_paysagiste",
  "lesson": 51,
  "fr": "un peintre paysagiste",
  "zh": "風景畫家",
  "note": "n.m.｜"
 },
 {
  "id": "L51_la_narratrice",
  "lesson": 51,
  "fr": "la narratrice",
  "zh": "敘事者",
  "note": "n.f.｜講故事的人；le narrateur"
 },
 {
  "id": "L51_à_la_demande_de",
  "lesson": 51,
  "fr": "à la demande de",
  "zh": "應…的要求",
  "note": "loc.｜Théo 要他看醫生"
 },
 {
  "id": "L51_cheminer",
  "lesson": 51,
  "fr": "cheminer",
  "zh": "慢慢走",
  "note": "v.｜從 le chemin 來"
 },
 {
  "id": "L51_sans_se_presser",
  "lesson": 51,
  "fr": "sans se presser",
  "zh": "不慌不忙",
  "note": "loc.｜se presser＝趕（A1 學過）"
 },
 {
  "id": "L51_la_morsure",
  "lesson": 51,
  "fr": "la morsure",
  "zh": "咬",
  "note": "n.f.｜la morsure du soleil 烈日"
 },
 {
  "id": "L51_vêtu_de",
  "lesson": 51,
  "fr": "vêtu de",
  "zh": "穿著",
  "note": "adj.｜描述的另一種說法"
 },
 {
  "id": "L51_le_feutre",
  "lesson": 51,
  "fr": "le feutre",
  "zh": "毛氈",
  "note": "n.m.｜chapeau en feutre"
 },
 {
  "id": "L51_un_sac_en_tissu",
  "lesson": 51,
  "fr": "un sac en tissu",
  "zh": "布袋",
  "note": "n.m.｜en＝材質"
 },
 {
  "id": "L51_le_chevalet",
  "lesson": 51,
  "fr": "le chevalet",
  "zh": "畫架",
  "note": "n.m.｜"
 },
 {
  "id": "L51_une_toile_vierge",
  "lesson": 51,
  "fr": "une toile vierge",
  "zh": "空白畫布",
  "note": "n.f.｜老師：vierge＝還沒畫過"
 },
 {
  "id": "L51_une_butte",
  "lesson": 51,
  "fr": "une butte",
  "zh": "小丘",
  "note": "n.f.｜比 colline 小"
 },
 {
  "id": "L51_contempler",
  "lesson": 51,
  "fr": "contempler",
  "zh": "凝視欣賞",
  "note": "v.｜老師：因為很美才看"
 },
 {
  "id": "L51_déplier",
  "lesson": 51,
  "fr": "déplier",
  "zh": "打開、攤開",
  "note": "v.｜plier 摺"
 },
 {
  "id": "L51_deviner",
  "lesson": 51,
  "fr": "deviner",
  "zh": "猜",
  "note": "v.｜"
 },
 {
  "id": "L51_s_essuyer_le_front",
  "lesson": 51,
  "fr": "s'essuyer le front",
  "zh": "擦額頭",
  "note": "v.｜essuyer＝擦乾"
 },
 {
  "id": "L51_un_oiseau_de_proie",
  "lesson": 51,
  "fr": "un oiseau de proie",
  "zh": "猛禽",
  "note": "n.m.｜la proie 獵物"
 },
 {
  "id": "L51_se_remettre_à",
  "lesson": 51,
  "fr": "se remettre à",
  "zh": "又開始",
  "note": "v.｜＋原形動詞"
 },
 {
  "id": "L51_absorbé_par",
  "lesson": 51,
  "fr": "absorbé par",
  "zh": "專注於",
  "note": "adj.｜老師：很專心"
 },
 {
  "id": "L51_la_foudre",
  "lesson": 51,
  "fr": "la foudre",
  "zh": "雷擊",
  "note": "n.f.｜"
 },
 {
  "id": "L51_une_gifle",
  "lesson": 51,
  "fr": "une gifle",
  "zh": "耳光",
  "note": "n.f.｜monumentale 很大的"
 },
 {
  "id": "L51_un_tremblement_de_terre",
  "lesson": 51,
  "fr": "un tremblement de terre",
  "zh": "地震",
  "note": "n.m.｜"
 },
 {
  "id": "L51_engloutir",
  "lesson": 51,
  "fr": "engloutir",
  "zh": "吞沒",
  "note": "v.｜老師：像掉進洞裡"
 },
 {
  "id": "L51_rester_interdit_e",
  "lesson": 51,
  "fr": "rester interdit(e)",
  "zh": "愣住",
  "note": "v.｜不是「被禁止」"
 },
 {
  "id": "L51_muet_muette",
  "lesson": 51,
  "fr": "muet, muette",
  "zh": "說不出話",
  "note": "adj.｜"
 },
 {
  "id": "L51_pétrifié_e",
  "lesson": 51,
  "fr": "pétrifié(e)",
  "zh": "嚇呆",
  "note": "adj.｜"
 },
 {
  "id": "L51_sans_cesse",
  "lesson": 51,
  "fr": "sans cesse",
  "zh": "不斷地",
  "note": "adv.｜老師：sans stop"
 },
 {
  "id": "L51_le_casting",
  "lesson": 51,
  "fr": "le casting",
  "zh": "卡司",
  "note": "n.m.｜所有演員"
 },
 {
  "id": "L51_sur_grand_écran",
  "lesson": 51,
  "fr": "sur grand écran",
  "zh": "在大銀幕",
  "note": "loc.｜"
 },
 {
  "id": "L51_monter_un_film",
  "lesson": 51,
  "fr": "monter un film",
  "zh": "剪輯電影",
  "note": "v.｜"
 },
 {
  "id": "L51_le_réalisateur_la_réalis",
  "lesson": 51,
  "fr": "le réalisateur, la réalisatrice",
  "zh": "導演",
  "note": "n.｜"
 },
 {
  "id": "L51_le_rôle_principal",
  "lesson": 51,
  "fr": "le rôle principal",
  "zh": "主角",
  "note": "n.m.｜le second rôle 配角"
 },
 {
  "id": "L51_la_sortie",
  "lesson": 51,
  "fr": "la sortie",
  "zh": "上映",
  "note": "n.f.｜sortir 上映"
 },
 {
  "id": "L51_l_adaptation",
  "lesson": 51,
  "fr": "l'adaptation",
  "zh": "改編作品",
  "note": "n.f.｜老師：漫畫變成電影"
 },
 {
  "id": "L51_le_film_grand_public",
  "lesson": 51,
  "fr": "le film grand public",
  "zh": "大眾電影",
  "note": "n.m.｜老師：Astérix"
 },
 {
  "id": "L51_le_film_à_gros_budget",
  "lesson": 51,
  "fr": "le film à gros budget",
  "zh": "大製作",
  "note": "n.m.｜"
 },
 {
  "id": "L51_la_suite",
  "lesson": 51,
  "fr": "la suite",
  "zh": "續集",
  "note": "n.f.｜"
 },
 {
  "id": "L51_la_superproduction",
  "lesson": 51,
  "fr": "la superproduction",
  "zh": "大片",
  "note": "n.f.｜＝blockbuster"
 },
 {
  "id": "L51_le_personnage",
  "lesson": 51,
  "fr": "le personnage",
  "zh": "角色",
  "note": "n.m.｜"
 },
 {
  "id": "L51_traiter_de",
  "lesson": 51,
  "fr": "traiter de",
  "zh": "探討",
  "note": "v.｜老師：to speak about"
 },
 {
  "id": "L51_se_dérouler",
  "lesson": 51,
  "fr": "se dérouler",
  "zh": "（情節）進行",
  "note": "v.｜"
 },
 {
  "id": "L51_la_récompense",
  "lesson": 51,
  "fr": "la récompense",
  "zh": "獎項",
  "note": "n.f.｜"
 },
 {
  "id": "L51_la_sélection_officielle",
  "lesson": 51,
  "fr": "la sélection officielle",
  "zh": "正式入選",
  "note": "n.f.｜"
 },
 {
  "id": "L51_la_représentation",
  "lesson": 51,
  "fr": "la représentation",
  "zh": "演出場次",
  "note": "n.f.｜"
 },
 {
  "id": "L51_le_décor",
  "lesson": 51,
  "fr": "le décor",
  "zh": "布景",
  "note": "n.m.｜"
 },
 {
  "id": "L51_avoir_un_choc",
  "lesson": 51,
  "fr": "avoir un choc",
  "zh": "受到震撼",
  "note": "v.｜"
 },
 {
  "id": "L51_étincelant_e",
  "lesson": 51,
  "fr": "étincelant(e)",
  "zh": "閃耀的",
  "note": "adj.｜étincelle 火花"
 },
 {
  "id": "L51_féerique",
  "lesson": 51,
  "fr": "féerique",
  "zh": "夢幻的",
  "note": "adj.｜fée 仙女"
 },
 {
  "id": "L51_lumineux_lumineuse",
  "lesson": 51,
  "fr": "lumineux, lumineuse",
  "zh": "明亮的",
  "note": "adj.｜"
 },
 {
  "id": "L51_saisissant_e",
  "lesson": 51,
  "fr": "saisissant(e)",
  "zh": "震撼人心的",
  "note": "adj.｜breathtaking"
 },
 {
  "id": "L51_faire_marcher_l_imaginat",
  "lesson": 51,
  "fr": "faire marcher l'imagination",
  "zh": "激發想像",
  "note": "v.｜"
 },
 {
  "id": "L51_symboliser",
  "lesson": 51,
  "fr": "symboliser",
  "zh": "象徵",
  "note": "v.｜"
 },
 {
  "id": "L51_aucun_étudiant",
  "lesson": 51,
  "fr": "aucun étudiant",
  "zh": "沒有一個",
  "note": "aucun n'est inutile"
 },
 {
  "id": "L51_chaque_étudiant",
  "lesson": 51,
  "fr": "chaque étudiant",
  "zh": "每一個",
  "note": "chacun fera une vidéo"
 },
 {
  "id": "L51_certains_étudiants",
  "lesson": 51,
  "fr": "certains étudiants",
  "zh": "某些",
  "note": "certains parlent peu"
 },
 {
  "id": "L51_quelques_étudiants",
  "lesson": 51,
  "fr": "quelques étudiants",
  "zh": "幾個",
  "note": "quelques-uns ont des difficultés"
 },
 {
  "id": "L51_tout_le_monde",
  "lesson": 51,
  "fr": "tout le monde",
  "zh": "全部（單數）",
  "note": "tout est possible"
 },
 {
  "id": "L51_tous_les_étudiants",
  "lesson": 51,
  "fr": "tous les étudiants",
  "zh": "全部（複數）",
  "note": "tous sont francophones"
 },
 {
  "id": "L51_le_cauchemar",
  "lesson": 51,
  "fr": "le cauchemar",
  "zh": "惡夢",
  "note": "n.m.｜"
 },
 {
  "id": "L51_le_chroniqueur",
  "lesson": 51,
  "fr": "le chroniqueur",
  "zh": "評論員、專欄作家",
  "note": "n.m.｜老師：節目上發表意見的人"
 },
 {
  "id": "L51_c_est_à_dire",
  "lesson": 51,
  "fr": "c'est-à-dire",
  "zh": "也就是說",
  "note": "loc.｜"
 },
 {
  "id": "L51_vanter_les_mérites_de",
  "lesson": 51,
  "fr": "vanter les mérites de",
  "zh": "大力推薦",
  "note": "expr.｜老師：to promote"
 },
 {
  "id": "L51_glaner",
  "lesson": 51,
  "fr": "glaner",
  "zh": "一點一點撿",
  "note": "v.｜çà et là 到處"
 },
 {
  "id": "L51_se_débrouiller",
  "lesson": 51,
  "fr": "se débrouiller",
  "zh": "應付得來",
  "note": "v.｜au quotidien 日常"
 },
 {
  "id": "L51_malgré",
  "lesson": 51,
  "fr": "malgré",
  "zh": "儘管",
  "note": "prép.｜＋名詞"
 },
 {
  "id": "L51_paraître",
  "lesson": 51,
  "fr": "paraître",
  "zh": "顯得",
  "note": "v.｜"
 },
 {
  "id": "L51_priver_de",
  "lesson": 51,
  "fr": "priver de",
  "zh": "使失去",
  "note": "v.｜"
 },
 {
  "id": "L51_la_spontanéité",
  "lesson": 51,
  "fr": "la spontanéité",
  "zh": "自然反應",
  "note": "n.f.｜"
 },
 {
  "id": "L51_une_blague",
  "lesson": 51,
  "fr": "une blague",
  "zh": "笑話",
  "note": "n.f.｜faire une blague"
 },
 {
  "id": "L51_rigoler",
  "lesson": 51,
  "fr": "rigoler",
  "zh": "笑",
  "note": "v.｜口語"
 },
 {
  "id": "L51_l_arrogance",
  "lesson": 51,
  "fr": "l'arrogance",
  "zh": "傲慢",
  "note": "n.f.｜"
 },
 {
  "id": "L51_à_l_heure_de",
  "lesson": 51,
  "fr": "à l'heure de",
  "zh": "在…的時代",
  "note": "loc.｜"
 },
 {
  "id": "L51_prédire",
  "lesson": 51,
  "fr": "prédire",
  "zh": "預言",
  "note": "v.｜je prédis"
 },
 {
  "id": "L51_le_rayonnement",
  "lesson": 51,
  "fr": "le rayonnement",
  "zh": "影響力",
  "note": "n.m.｜"
 },
 {
  "id": "L51_à_l_échelle_de_la_planèt",
  "lesson": 51,
  "fr": "à l'échelle de la planète",
  "zh": "在全球規模",
  "note": "loc.｜"
 },
 {
  "id": "L51_la_langue_maternelle",
  "lesson": 51,
  "fr": "la langue maternelle",
  "zh": "母語",
  "note": "n.f.｜"
 },
 {
  "id": "L51_se_disputer",
  "lesson": 51,
  "fr": "se disputer",
  "zh": "爭奪",
  "note": "v.｜也可以是吵架"
 },
 {
  "id": "L52_Les_enfants_n_ont_pas_be",
  "lesson": 52,
  "fr": "Les enfants n'ont pas besoin de visa.",
  "zh": "小孩不需要簽證。",
  "note": "⭐ 老師打在截圖上；你一開始說 Le enfant ne doit pas le visa"
 },
 {
  "id": "L52_J_ai_découvert_que_son_n",
  "lesson": 52,
  "fr": "J'ai découvert que son nom n'est pas écrit.",
  "zh": "我發現她的名字沒有寫上去。",
  "note": "⭐ 老師打在截圖上"
 },
 {
  "id": "L52_Tu_n_as_pas_le_droit_aux",
  "lesson": 52,
  "fr": "Tu n'as pas le droit aux lunettes.",
  "zh": "（照片）不可以戴眼鏡。",
  "note": "🎙 老師口語；avoir le droit à＝可以有"
 },
 {
  "id": "L52_Je_n_étais_pas_allé_au_V",
  "lesson": 52,
  "fr": "Je n'étais pas allé au Vietnam depuis deux ans.",
  "zh": "（這次之前）我已經兩年沒去越南了。",
  "note": "⭐ 愈過去式：過去某時間點之前的狀態"
 },
 {
  "id": "L52_Je_n_ai_visité_que_Hanoï",
  "lesson": 52,
  "fr": "Je n'ai visité que Hanoï, et j'aime beaucoup.",
  "zh": "我只去過河內，我很喜歡。",
  "note": "🎙 老師說的；ne…que 第51課"
 },
 {
  "id": "L52_Ce_n_est_pas_si_spécial",
  "lesson": 52,
  "fr": "Ce n'est pas si spécial parce qu'on trouve ça à Taïwan.",
  "zh": "沒那麼特別，因為台灣也有。",
  "note": "⭐ 你自己說的，老師沒改"
 },
 {
  "id": "L52_Certains_étudient_le_fra",
  "lesson": 52,
  "fr": "Certains étudient le français à Québec, d'autres à Montréal.",
  "zh": "有些人在魁北克市學法文，其他人在蒙特婁。",
  "note": "⭐ 練習 4a；certains…, d'autres…"
 },
 {
  "id": "L52_Je_n_ai_visité_aucune_ré",
  "lesson": 52,
  "fr": "Je n'ai visité aucune région francophone.",
  "zh": "我沒去過任何一個法語地區。",
  "note": "⭐ 4d；形容詞 aucune 跟在動詞後"
 },
 {
  "id": "L52_Je_prends_des_cours_de_f",
  "lesson": 52,
  "fr": "Je prends des cours de français toutes les semaines.",
  "zh": "我每個星期都上法文課。",
  "note": "⭐ 練習 5a；你說 Je prends de français → 要 des cours de français"
 },
 {
  "id": "L52_Non_certains_sont_franco",
  "lesson": 52,
  "fr": "Non, certains sont francophones, d'autres anglophones.",
  "zh": "不是，有些人說法語，其他人說英語。",
  "note": "⭐ 5b"
 },
 {
  "id": "L52_Oui_j_aurais_besoin_de_q",
  "lesson": 52,
  "fr": "Oui, j'aurais besoin de quelques conseils.",
  "zh": "要，我想要一些建議。",
  "note": "⭐ 5d；條件式讓語氣客氣（第50課）。老師：餐廳點餐也能用 j'aurais besoin de quelques recommandations"
 },
 {
  "id": "L52_Je_donne_ma_langue_au_ch",
  "lesson": 52,
  "fr": "Je donne ma langue au chat.",
  "zh": "我猜不到，放棄。",
  "note": "⭐ 🎙 老師：問小孩 5×5，答不出來就這樣說"
 },
 {
  "id": "L52_C_est_un_petit_bout_de_F",
  "lesson": 52,
  "fr": "C'est un petit bout de France à 27 heures d'avion.",
  "zh": "那是一小塊法國，飛機要坐 27 個小時。",
  "note": "⭐ Pour présenter un pays"
 },
 {
  "id": "L52_Ici_les_gens_se_fréquent",
  "lesson": 52,
  "fr": "Ici les gens se fréquentent surtout au sein des familles.",
  "zh": "這裡的人主要是跟家人往來。",
  "note": "⭐ 老師：surtout＝特別是，不是「只有」"
 },
 {
  "id": "L52_C_est_un_peu_comme_si_on",
  "lesson": 52,
  "fr": "C'est un peu comme si on redémarrait une nouvelle vie.",
  "zh": "有點像重新開始一段新的人生。",
  "note": "⭐ p.59 引言；comme si＋未完成過去式"
 },
 {
  "id": "L52_Dire_à_voix_haute_tout_c",
  "lesson": 52,
  "fr": "Dire à voix haute tout ce qui nous passe par la tête.",
  "zh": "把腦中閃過的每件事都大聲說出來。",
  "note": "⭐ E 第四格；passer par la tête＝閃過腦中"
 },
 {
  "id": "L52_Ma_langue_maternelle_c_e",
  "lesson": 52,
  "fr": "Ma langue maternelle, c'est le français.",
  "zh": "我的母語是法文。",
  "note": "🎙 老師的例子"
 },
 {
  "id": "L52_La_langue_officielle_de",
  "lesson": 52,
  "fr": "La langue officielle de Taïwan, c'est le chinois.",
  "zh": "台灣的官方語言是中文。",
  "note": "🎙 老師"
 },
 {
  "id": "L52_À_Taïwan_on_parle_le_chi",
  "lesson": 52,
  "fr": "À Taïwan, on parle le chinois et le taïwanais.",
  "zh": "在台灣大家說中文和台語。",
  "note": "⭐ 口說題 1"
 },
 {
  "id": "L52_Ne_t_inquiète_pas_je_me",
  "lesson": 52,
  "fr": "Ne t'inquiète pas, je me débrouille.",
  "zh": "別擔心，我自己會想辦法。",
  "note": "⭐ 🎙 老師"
 },
 {
  "id": "L52_On_a_emprunté_week_end_à",
  "lesson": 52,
  "fr": "On a emprunté week-end à l'anglais.",
  "zh": "week-end 是從英文借來的。",
  "note": "🎙 老師"
 },
 {
  "id": "L52_Parler_de_mieux_en_mieux",
  "lesson": 52,
  "fr": "Parler de mieux en mieux.",
  "zh": "說得越來越好。",
  "note": "⭐ p.60 練習 2c；老師說你就是這樣"
 },
 {
  "id": "L52_La_culture_c_est_la_rich",
  "lesson": 52,
  "fr": "La culture, c'est la richesse de la France.",
  "zh": "文化是法國的財富。",
  "note": "🎙 老師：richesse 不只是錢"
 },
 {
  "id": "L52_Comment_a_été_le_voyage",
  "lesson": 52,
  "fr": "Comment a été le voyage ? Ça s'est bien passé ?",
  "zh": "旅行怎麼樣？順利嗎？",
  "note": "🎙 開場"
 },
 {
  "id": "L52_Qu_est_ce_qu_il_y_a_avec",
  "lesson": 52,
  "fr": "Qu'est-ce qu'il y a avec son nom ?",
  "zh": "她的名字怎麼了？",
  "note": "🎙 追問簽證"
 },
 {
  "id": "L52_Au_Vietnam_à_l_aéroport",
  "lesson": 52,
  "fr": "Au Vietnam, à l'aéroport, ils adorent te faire payer plus.",
  "zh": "越南的機場很愛讓你多付錢。",
  "note": "🎙 faire payer＝讓人付錢"
 },
 {
  "id": "L52_Elle_est_restée_deux_jou",
  "lesson": 52,
  "fr": "Elle est restée deux jours seulement au Vietnam.",
  "zh": "她只在越南待了兩天。",
  "note": "🎙 講女友"
 },
 {
  "id": "L52_Elle_est_partie_dimanche",
  "lesson": 52,
  "fr": "Elle est partie dimanche et elle rentre vendredi.",
  "zh": "她星期天出發，星期五回來。",
  "note": "🎙 老師說 le dimanche；指特定一天不用 le"
 },
 {
  "id": "L52_Vendredi_soir_on_va_à_un",
  "lesson": 52,
  "fr": "Vendredi soir, on va à un mariage.",
  "zh": "星期五晚上我們要去參加婚禮。",
  "note": "🎙"
 },
 {
  "id": "L52_On_peut_gagner_de_l_arge",
  "lesson": 52,
  "fr": "On peut gagner de l'argent grâce au concours.",
  "zh": "參加比賽可以贏錢。",
  "note": "🎙"
 },
 {
  "id": "L52_Donc_c_est_quoi_le_but_d",
  "lesson": 52,
  "fr": "Donc c'est quoi le but de ce concours ?",
  "zh": "那這個比賽的目的是什麼？",
  "note": "🎙 口語問句"
 },
 {
  "id": "L52_Au_Vietnam_tu_as_beaucou",
  "lesson": 52,
  "fr": "Au Vietnam, tu as beaucoup mangé de spécialités locales ?",
  "zh": "你在越南吃了很多在地特產嗎？",
  "note": "🎙"
 },
 {
  "id": "L52_À_Taïwan_il_y_a_de_la_té",
  "lesson": 52,
  "fr": "À Taïwan, il y a de la télé-réalité ?",
  "zh": "台灣有實境節目嗎？",
  "note": "🎙"
 },
 {
  "id": "L52_Il_y_a_de_plus_en_plus_d",
  "lesson": 52,
  "fr": "Il y a de plus en plus de Taïwanais qui parlent anglais.",
  "zh": "越來越多台灣人會說英文。",
  "note": "🎙 de plus en plus"
 },
 {
  "id": "L52_un_concours",
  "lesson": 52,
  "fr": "un concours",
  "zh": "比賽",
  "note": "n.m.｜老師：compétition"
 },
 {
  "id": "L52_francophile",
  "lesson": 52,
  "fr": "francophile",
  "zh": "喜愛法語文化的（人）",
  "note": "adj./n.｜-phile 喜歡、-phone 說"
 },
 {
  "id": "L52_sans_critère_d_âge",
  "lesson": 52,
  "fr": "sans critère d'âge",
  "zh": "不限年齡",
  "note": "loc.｜老師：五歲小孩也能參加"
 },
 {
  "id": "L52_d_une_durée_minimale_de",
  "lesson": 52,
  "fr": "d'une durée minimale de",
  "zh": "最短長度",
  "note": "loc.｜"
 },
 {
  "id": "L52_proclamer",
  "lesson": 52,
  "fr": "proclamer",
  "zh": "宣布（結果）",
  "note": "v.｜"
 },
 {
  "id": "L52_faire_preuve_de",
  "lesson": 52,
  "fr": "faire preuve de",
  "zh": "展現",
  "note": "v.｜"
 },
 {
  "id": "L52_puiser_dans",
  "lesson": 52,
  "fr": "puiser dans",
  "zh": "從…汲取",
  "note": "v.｜un puits 水井"
 },
 {
  "id": "L52_évolutif",
  "lesson": 52,
  "fr": "évolutif",
  "zh": "會持續更新的",
  "note": "adj.｜"
 },
 {
  "id": "L52_participatif",
  "lesson": 52,
  "fr": "participatif",
  "zh": "大家可參與的",
  "note": "adj.｜"
 },
 {
  "id": "L52_au_regard_de",
  "lesson": 52,
  "fr": "au regard de",
  "zh": "考量到",
  "note": "loc.｜課本註：＝par rapport à"
 },
 {
  "id": "L52_illustrer",
  "lesson": 52,
  "fr": "illustrer",
  "zh": "配圖說明",
  "note": "v.｜"
 },
 {
  "id": "L52_viser_à",
  "lesson": 52,
  "fr": "viser à",
  "zh": "旨在",
  "note": "v.｜"
 },
 {
  "id": "L52_l_appartenance",
  "lesson": 52,
  "fr": "l'appartenance",
  "zh": "歸屬感",
  "note": "n.f.｜"
 },
 {
  "id": "L52_une_liseuse_numérique",
  "lesson": 52,
  "fr": "une liseuse numérique",
  "zh": "電子書閱讀器",
  "note": "n.f.｜老師：Kindle 是品牌名"
 },
 {
  "id": "L52_tomber_dans_les_pommes",
  "lesson": 52,
  "fr": "tomber dans les pommes",
  "zh": "昏倒",
  "note": "expr.｜掉進蘋果裡"
 },
 {
  "id": "L52_se_tenir_à_carreaux",
  "lesson": 52,
  "fr": "se tenir à carreaux",
  "zh": "小心不出錯",
  "note": "expr.｜格子一格一格很整齊；老師：軍中常說"
 },
 {
  "id": "L52_se_faire_rouler_dans_la",
  "lesson": 52,
  "fr": "se faire rouler dans la farine",
  "zh": "被騙",
  "note": "expr.｜被丟進麵粉裡滾"
 },
 {
  "id": "L52_rentrer_dans_sa_coquille",
  "lesson": 52,
  "fr": "rentrer dans sa coquille",
  "zh": "縮回自己的殼",
  "note": "expr.｜＝se replier sur soi，不想跟人說話"
 },
 {
  "id": "L52_raconter_des_salades",
  "lesson": 52,
  "fr": "raconter des salades",
  "zh": "說謊",
  "note": "expr.｜講沙拉"
 },
 {
  "id": "L52_jeter_l_argent_par_les_f",
  "lesson": 52,
  "fr": "jeter l'argent par les fenêtres",
  "zh": "亂花錢",
  "note": "expr.｜把錢丟出窗外"
 },
 {
  "id": "L52_fumer_comme_un_pompier",
  "lesson": 52,
  "fr": "fumer comme un pompier",
  "zh": "菸抽很兇",
  "note": "expr.｜像消防員一樣冒煙"
 },
 {
  "id": "L52_donner_sa_langue_au_chat",
  "lesson": 52,
  "fr": "donner sa langue au chat",
  "zh": "猜不到、放棄",
  "note": "expr.｜把舌頭給貓"
 },
 {
  "id": "L52_à_l_autre_bout_du_monde",
  "lesson": 52,
  "fr": "à l'autre bout du monde",
  "zh": "在地球另一端",
  "note": "loc.｜老師打在截圖上"
 },
 {
  "id": "L52_un_petit_bout_de_France",
  "lesson": 52,
  "fr": "un petit bout de France",
  "zh": "法國的一小塊",
  "note": "n.m.｜"
 },
 {
  "id": "L52_pour_de_bon",
  "lesson": 52,
  "fr": "pour de bon",
  "zh": "真正地、長久地",
  "note": "loc.｜"
 },
 {
  "id": "L52_chamboulé",
  "lesson": 52,
  "fr": "chamboulé",
  "zh": "被打亂的",
  "note": "adj.｜口語"
 },
 {
  "id": "L52_se_fréquenter",
  "lesson": 52,
  "fr": "se fréquenter",
  "zh": "彼此往來",
  "note": "v.｜老師：跟人互動"
 },
 {
  "id": "L52_au_sein_de",
  "lesson": 52,
  "fr": "au sein de",
  "zh": "在…之內",
  "note": "loc.｜"
 },
 {
  "id": "L52_bosser",
  "lesson": 52,
  "fr": "bosser",
  "zh": "工作",
  "note": "v.｜口語；3b"
 },
 {
  "id": "L52_bien_pourri",
  "lesson": 52,
  "fr": "bien pourri",
  "zh": "很爛",
  "note": "adj.｜3c"
 },
 {
  "id": "L52_à_fond",
  "lesson": 52,
  "fr": "à fond",
  "zh": "開到最大",
  "note": "loc.｜3d"
 },
 {
  "id": "L52_la_télé_réalité",
  "lesson": 52,
  "fr": "la télé-réalité",
  "zh": "實境節目",
  "note": "n.f.｜"
 },
 {
  "id": "L52_une_spécialité_locale",
  "lesson": 52,
  "fr": "une spécialité locale",
  "zh": "在地特產",
  "note": "n.f.｜"
 },
 {
  "id": "L52_la_diversité_linguistiqu",
  "lesson": 52,
  "fr": "la diversité linguistique",
  "zh": "語言多樣性",
  "note": "n.f.｜"
 },
 {
  "id": "L52_la_langue_officielle",
  "lesson": 52,
  "fr": "la langue officielle",
  "zh": "官方語言",
  "note": "n.f.｜"
 },
 {
  "id": "L52_la_langue_seconde",
  "lesson": 52,
  "fr": "la langue seconde",
  "zh": "第二語言",
  "note": "n.f.｜"
 },
 {
  "id": "L52_la_langue_régionale",
  "lesson": 52,
  "fr": "la langue régionale",
  "zh": "地方語言",
  "note": "n.f.｜老師：像台語"
 },
 {
  "id": "L52_le_locuteur_la_locutrice",
  "lesson": 52,
  "fr": "le locuteur, la locutrice",
  "zh": "說話的人",
  "note": "n.｜"
 },
 {
  "id": "L52_faire_un_effort_linguist",
  "lesson": 52,
  "fr": "faire un effort linguistique",
  "zh": "努力學語言",
  "note": "v.｜"
 },
 {
  "id": "L52_un_investissement_utile",
  "lesson": 52,
  "fr": "un investissement utile",
  "zh": "值得的投資",
  "note": "n.m.｜老師：學法文對你就是"
 },
 {
  "id": "L52_progresser",
  "lesson": 52,
  "fr": "progresser",
  "zh": "進步",
  "note": "v.｜"
 },
 {
  "id": "L52_se_débrouiller_au_quotid",
  "lesson": 52,
  "fr": "se débrouiller au quotidien",
  "zh": "日常應付得來",
  "note": "v.｜"
 },
 {
  "id": "L52_la_traduction_assistée_p",
  "lesson": 52,
  "fr": "la traduction assistée par ordinateur",
  "zh": "電腦輔助翻譯",
  "note": "n.f.｜"
 },
 {
  "id": "L52_de_mieux_en_mieux",
  "lesson": 52,
  "fr": "de mieux en mieux",
  "zh": "越來越好",
  "note": "loc.｜老師：越來越…"
 },
 {
  "id": "L52_un_emprunt",
  "lesson": 52,
  "fr": "un emprunt",
  "zh": "外來詞",
  "note": "n.m.｜emprunter 借"
 },
 {
  "id": "L52_une_équivalence",
  "lesson": 52,
  "fr": "une équivalence",
  "zh": "對應說法",
  "note": "n.f.｜"
 },
 {
  "id": "L52_une_expression_idiomatiq",
  "lesson": 52,
  "fr": "une expression idiomatique",
  "zh": "慣用語",
  "note": "n.f.｜"
 },
 {
  "id": "L52_un_faux_ami",
  "lesson": 52,
  "fr": "un faux ami",
  "zh": "假朋友（形近義異的字）",
  "note": "n.m.｜"
 },
 {
  "id": "L52_la_richesse_de_la_langue",
  "lesson": 52,
  "fr": "la richesse de la langue",
  "zh": "語言的豐富",
  "note": "n.f.｜"
 },
 {
  "id": "L52_la_communauté_francophon",
  "lesson": 52,
  "fr": "la communauté francophone",
  "zh": "法語社群",
  "note": "n.f.｜"
 },
 {
  "id": "L52_le_pays_membre",
  "lesson": 52,
  "fr": "le pays membre",
  "zh": "會員國",
  "note": "n.m.｜"
 },
 {
  "id": "L52_promouvoir_la_langue_fra",
  "lesson": 52,
  "fr": "promouvoir la langue française",
  "zh": "推廣法語",
  "note": "v.｜"
 },
 {
  "id": "L53_On_va_s_arrêter_à_Shangh",
  "lesson": 53,
  "fr": "On va s'arrêter à Shanghai pour une nuit.",
  "zh": "我們會在上海停一晚。",
  "note": "🎙 s'arrêter＝中途停下"
 },
 {
  "id": "L53_Les_avions_chinois_c_est",
  "lesson": 53,
  "fr": "Les avions chinois, c'est vraiment pas cher maintenant.",
  "zh": "中國的飛機現在真的很便宜。",
  "note": "🎙 口語省了 ne；寫作要 ce n'est vraiment pas cher"
 },
 {
  "id": "L53_Vendredi_je_suis_allé_à",
  "lesson": 53,
  "fr": "Vendredi, je suis allé à un mariage.",
  "zh": "星期五我去參加了一場婚禮。",
  "note": "🎙"
 },
 {
  "id": "L53_En_France_quand_on_mange",
  "lesson": 53,
  "fr": "En France, quand on mange beaucoup le soir, on boit un café.",
  "zh": "在法國，晚上吃很多的時候會喝杯咖啡。",
  "note": "🎙 🇫🇷 飯後咖啡"
 },
 {
  "id": "L53_Si_je_te_raconte_la_fin",
  "lesson": 53,
  "fr": "Si je te raconte la fin du film, j'ai gâché le film.",
  "zh": "如果我把電影結局講給你聽，我就把這部電影毀了。",
  "note": "🎙 老師解釋 divulgâcher"
 },
 {
  "id": "L53_Tu_penses_que_c_est_diff",
  "lesson": 53,
  "fr": "Tu penses que c'est difficile de changer de vie ?",
  "zh": "你覺得改變生活很難嗎？",
  "note": "🎙 老師問你"
 },
 {
  "id": "L53_Je_suis_originaire_de_Ta",
  "lesson": 53,
  "fr": "Je suis originaire de Taïwan.",
  "zh": "我是從台灣來的。",
  "note": "⭐ 🎙＝Je viens de Taïwan."
 },
 {
  "id": "L53_Je_suis_d_origine_taïwan",
  "lesson": 53,
  "fr": "Je suis d'origine taïwanaise.",
  "zh": "我有台灣血統。",
  "note": "⭐ 🎙 父母或祖父母是台灣人"
 },
 {
  "id": "L53_J_ai_laissé_ma_famille_d",
  "lesson": 53,
  "fr": "J'ai laissé ma famille derrière moi.",
  "zh": "我把家人留在了家鄉。",
  "note": "⭐ 🎙 soi 跟著人稱變 moi"
 },
 {
  "id": "L53_Au_Canada_tu_vas_refaire",
  "lesson": 53,
  "fr": "Au Canada, tu vas refaire ton cercle d'amis.",
  "zh": "在加拿大你會重新交一群朋友。",
  "note": "🎙＝trouver de nouveaux amis"
 },
 {
  "id": "L53_Moi_je_suis_immigré_à_Ta",
  "lesson": 53,
  "fr": "Moi, je suis immigré à Taïwan.",
  "zh": "我是移民到台灣的。",
  "note": "🎙 老師說自己不是 expatrié"
 },
 {
  "id": "L53_Ils_travaillent_moins_qu",
  "lesson": 53,
  "fr": "Ils travaillent moins que les Taïwanais.",
  "zh": "他們工作得比台灣人少。",
  "note": "⭐ 你自己說的，老師複述"
 },
 {
  "id": "L53_Je_ferais_bien_un_tour_a",
  "lesson": 53,
  "fr": "Je ferais bien un tour au festival le week-end prochain.",
  "zh": "下個週末我很想去美食節逛一下。",
  "note": "⭐ p.62 Adam；je ferais bien＝我很想（條件式）"
 },
 {
  "id": "L53_En_plus_des_chefs_vous_d",
  "lesson": 53,
  "fr": "En plus, des chefs vous donneront des conseils avisés.",
  "zh": "而且主廚們會給你們內行的建議。",
  "note": "⭐ p.62 Liam"
 },
 {
  "id": "L53_Je_ferais_bien_un_tour_a_2",
  "lesson": 53,
  "fr": "Je ferais bien un tour au marché de Noël.",
  "zh": "我很想去聖誕市集逛一下。",
  "note": "⭐ 🎙 老師"
 },
 {
  "id": "L53_Ce_film_il_a_l_air_bien",
  "lesson": 53,
  "fr": "Ce film, il a l'air bien.",
  "zh": "這部電影看起來不錯。",
  "note": "⭐ 🎙 老師"
 },
 {
  "id": "L53_Tu_veux_boire_une_petite",
  "lesson": 53,
  "fr": "Tu veux boire une petite bière ?",
  "zh": "要不要去喝杯小啤酒？",
  "note": "⭐ 🎙 老師打在截圖上；加 petite 聽起來比較好約"
 },
 {
  "id": "L53_J_espère_que_tu_viendras",
  "lesson": 53,
  "fr": "J'espère que tu viendras au festival.",
  "zh": "我希望你會來美食節。",
  "note": "⭐ p.63 規則表；espérer → 直陳式（未來式）"
 },
 {
  "id": "L53_J_ai_toujours_voulu_que",
  "lesson": 53,
  "fr": "J'ai toujours voulu que mon fils devienne un grand chef.",
  "zh": "我一直希望我兒子成為大廚。",
  "note": "⭐ p.63；devenir → devienne"
 },
 {
  "id": "L53_Que_souhaites_tu_que_je",
  "lesson": 53,
  "fr": "Que souhaites-tu que je te prépare pour le déjeuner ?",
  "zh": "你希望我午餐做什麼給你吃？",
  "note": "⭐ p.63"
 },
 {
  "id": "L53_Pourvu_qu_il_prenne_des",
  "lesson": 53,
  "fr": "Pourvu qu'il prenne des leçons de cuisine !",
  "zh": "但願他去上烹飪課！",
  "note": "⭐ p.63；prendre → prenne"
 },
 {
  "id": "L53_Je_souhaiterais_que_vous",
  "lesson": 53,
  "fr": "Je souhaiterais que vous me donniez la recette de ce plat.",
  "zh": "希望您能給我這道菜的食譜。",
  "note": "⭐ p.63 Remarques：條件式比較客氣"
 },
 {
  "id": "L53_J_aimerais_qu_elle_me_fa",
  "lesson": 53,
  "fr": "J'aimerais qu'elle me fasse des compliments sur ma cuisine.",
  "zh": "真希望她稱讚一下我做的菜。",
  "note": "⭐ 練習 4a（老師打 fasse）"
 },
 {
  "id": "L53_J_espère_que_tu_n_oublie",
  "lesson": 53,
  "fr": "J'espère que tu n'oublieras pas de saler la préparation.",
  "zh": "希望你不會忘記給料理加鹽。",
  "note": "⭐ 4b（老師打 n'oublieras pas）；espérer → 未來式"
 },
 {
  "id": "L53_Pourvu_qu_elle_vienne_sa",
  "lesson": 53,
  "fr": "Pourvu qu'elle vienne samedi pour le pique-nique !",
  "zh": "但願她星期六會來野餐！",
  "note": "⭐ 4c（老師打 vienne）"
 },
 {
  "id": "L53_J_espère_que_vous_viendr",
  "lesson": 53,
  "fr": "J'espère que vous viendrez nous rendre visite au Québec.",
  "zh": "希望你們會來魁北克看我們。",
  "note": "⭐ 4e（老師打 viendrez）"
 },
 {
  "id": "L53_Ce_serait_bien_qu_ils_vi",
  "lesson": 53,
  "fr": "Ce serait bien qu'ils viennent nombreux au festival.",
  "zh": "要是很多人來美食節就好了。",
  "note": "⭐ 練習 5b；老師說 Il serait bien qu'il vienne，nombreux 是複數，要 qu'ils viennent"
 },
 {
  "id": "L53_Je_n_ai_jamais_goûté_la",
  "lesson": 53,
  "fr": "Je n'ai jamais goûté la cuisine créole.",
  "zh": "我從來沒吃過克里奧爾料理。",
  "note": "⭐ p.65 規則表；老師：你可以這樣說"
 },
 {
  "id": "L53_Rien_ne_me_plaît_dans_ce",
  "lesson": 53,
  "fr": "Rien ne me plaît dans ce menu.",
  "zh": "這份菜單上沒有一樣我喜歡的。",
  "note": "⭐ p.65 規則表"
 },
 {
  "id": "L53_Il_n_a_pas_encore_dîné",
  "lesson": 53,
  "fr": "Il n'a pas encore dîné.",
  "zh": "他還沒吃晚餐。",
  "note": "⭐ p.65 規則表"
 },
 {
  "id": "L53_Il_n_y_a_plus_rien_dans",
  "lesson": 53,
  "fr": "Il n'y a plus rien dans le frigo.",
  "zh": "冰箱裡什麼都沒了。",
  "note": "⭐ p.65 規則表"
 },
 {
  "id": "L53_Je_ne_mangerai_plus_jama",
  "lesson": 53,
  "fr": "Je ne mangerai plus jamais ce plat épicé.",
  "zh": "我再也不會吃這道辣菜了。",
  "note": "⭐ p.65 規則表"
 },
 {
  "id": "L53_Je_ne_veux_ni_fromage_ni",
  "lesson": 53,
  "fr": "Je ne veux ni fromage, ni dessert.",
  "zh": "我不要起司，也不要甜點。",
  "note": "⭐ p.65 規則表；老師：吃飽了"
 },
 {
  "id": "L53_Je_n_ai_rien_acheté_au_m",
  "lesson": 53,
  "fr": "Je n'ai rien acheté au marché.",
  "zh": "我在市場什麼都沒買。",
  "note": "⭐ 練習 2a（J'ai tout acheté 的反面）"
 },
 {
  "id": "L53_Elle_n_est_jamais_allée",
  "lesson": 53,
  "fr": "Elle n'est jamais allée à ce festival.",
  "zh": "她從來沒去過這個美食節。",
  "note": "⭐ 2b（déjà 的反面是 jamais）"
 },
 {
  "id": "L53_Il_ne_voudrait_plus_goût",
  "lesson": 53,
  "fr": "Il ne voudrait plus goûter à ce plat.",
  "zh": "他不想再吃這道菜了。",
  "note": "⭐ 2c（encore 的反面是 ne… plus）"
 },
 {
  "id": "L53_Je_n_achète_jamais_de_pr",
  "lesson": 53,
  "fr": "Je n'achète jamais de produits locaux.",
  "zh": "我從來不買在地產品。",
  "note": "⭐ 2e（toujours 的反面是 jamais）；老師說 des produits，否定後標準是 de"
 },
 {
  "id": "L53_Personne_n_a_pris_ton_as",
  "lesson": 53,
  "fr": "Personne n'a pris ton assiette.",
  "zh": "沒有人拿你的盤子。",
  "note": "⭐ 2f；你自己答對"
 },
 {
  "id": "L53_Je_n_ai_pas_encore_rangé",
  "lesson": 53,
  "fr": "Je n'ai pas encore rangé les valises.",
  "zh": "我還沒整理行李。",
  "note": "⭐ 你自己說的；老師問你從台中回來整理了沒"
 },
 {
  "id": "L53_Je_n_ai_pas_encore_eu_le",
  "lesson": 53,
  "fr": "Je n'ai pas encore eu le temps de ranger.",
  "zh": "我還沒有時間整理。",
  "note": "⭐ 🎙 老師打在截圖上；eu 後面的 ranger 用原形"
 },
 {
  "id": "L53_Je_n_aime_ni_la_nourritu",
  "lesson": 53,
  "fr": "Je n'aime ni la nourriture épicée ni le tofu puant.",
  "zh": "我既不喜歡辣的食物，也不喜歡臭豆腐。",
  "note": "⭐ 🎙 老師的答案"
 },
 {
  "id": "L53_Je_ne_veux_pas_de_café_n",
  "lesson": 53,
  "fr": "Je ne veux pas de café ni de dessert, merci.",
  "zh": "我不要咖啡也不要甜點，謝謝。",
  "note": "⭐ 🎙 在餐廳；老師說 pas du café ni du dessert，否定後標準是 de"
 },
 {
  "id": "L53_Évitez_le_gaspillage_ali",
  "lesson": 53,
  "fr": "Évitez le gaspillage alimentaire.",
  "zh": "避免浪費食物。",
  "note": "⭐ p.65 第 6 招"
 },
 {
  "id": "L53_Je_préfère_commander_en",
  "lesson": 53,
  "fr": "Je préfère commander en ligne.",
  "zh": "我比較喜歡網購。",
  "note": "⭐ 你說 acheter sur Internet，老師換成 commander en ligne"
 },
 {
  "id": "L53_Avec_le_Canada_il_y_a_co",
  "lesson": 53,
  "fr": "Avec le Canada, il y a combien d'heures de décalage ?",
  "zh": "跟加拿大差幾個小時？",
  "note": "🎙"
 },
 {
  "id": "L53_Tu_as_déjà_vu_Ma_copine",
  "lesson": 53,
  "fr": "Tu as déjà vu ? Ma copine adore.",
  "zh": "你看過嗎？我女友超愛。",
  "note": "🎙 講 Emily in Paris"
 },
 {
  "id": "L53_On_n_est_pas_obligé_de_d",
  "lesson": 53,
  "fr": "On n'est pas obligé de dire ça.",
  "zh": "這個不一定要講。",
  "note": "🎙 跳過一段時"
 },
 {
  "id": "L53_Ça_ce_n_est_pas_importan",
  "lesson": 53,
  "fr": "Ça, ce n'est pas important non plus.",
  "zh": "這個也不重要。",
  "note": "🎙 non plus＝也不"
 },
 {
  "id": "L53_Ce_jeu_il_a_l_air_cool",
  "lesson": 53,
  "fr": "Ce jeu, il a l'air cool.",
  "zh": "這個遊戲看起來很酷。",
  "note": "🎙 avoir l'air"
 },
 {
  "id": "L53_Faire_un_don_c_est_donne",
  "lesson": 53,
  "fr": "Faire un don, c'est donner de l'argent sans rien en retour.",
  "zh": "捐款就是給錢，不求回報。",
  "note": "🎙"
 },
 {
  "id": "L53_Tu_ne_vas_pas_souvent_au",
  "lesson": 53,
  "fr": "Tu ne vas pas souvent au supermarché ?",
  "zh": "你不常去超市嗎？",
  "note": "🎙"
 },
 {
  "id": "L53_Est_ce_que_tu_as_rangé_l",
  "lesson": 53,
  "fr": "Est-ce que tu as rangé les valises ?",
  "zh": "你行李整理好了嗎？",
  "note": "🎙"
 },
 {
  "id": "L53_J_ai_un_peu_peur",
  "lesson": 53,
  "fr": "J'ai un peu peur.",
  "zh": "我有點怕。",
  "note": "🎙 第一次滑雪"
 },
 {
  "id": "L53_s_ambiancer",
  "lesson": 53,
  "fr": "s'ambiancer",
  "zh": "跳舞玩樂、享受氣氛",
  "note": "v.｜象牙海岸"
 },
 {
  "id": "L53_l_ambiance",
  "lesson": 53,
  "fr": "l'ambiance",
  "zh": "氣氛",
  "note": "n.f.｜老師：mood、vibe"
 },
 {
  "id": "L53_divulguer",
  "lesson": 53,
  "fr": "divulguer",
  "zh": "說出去、洩露",
  "note": "v.｜"
 },
 {
  "id": "L53_gâcher",
  "lesson": 53,
  "fr": "gâcher",
  "zh": "搞砸、破壞",
  "note": "v.｜gâcher un film"
 },
 {
  "id": "L53_le_pourriel",
  "lesson": 53,
  "fr": "le pourriel",
  "zh": "垃圾郵件",
  "note": "n.m.｜魁北克；pourri＋courriel"
 },
 {
  "id": "L53_pourri",
  "lesson": 53,
  "fr": "pourri",
  "zh": "爛掉的、壞掉的",
  "note": "adj.｜食物壞了也用"
 },
 {
  "id": "L53_le_changement_de_vie",
  "lesson": 53,
  "fr": "le changement de vie",
  "zh": "生活大轉變",
  "note": "n.m.｜"
 },
 {
  "id": "L53_redémarrer_une_nouvelle",
  "lesson": 53,
  "fr": "redémarrer une nouvelle vie",
  "zh": "重新開始新生活",
  "note": "v.｜"
 },
 {
  "id": "L53_le_décalage_horaire",
  "lesson": 53,
  "fr": "le décalage horaire",
  "zh": "時差",
  "note": "n.m.｜也指時差反應"
 },
 {
  "id": "L53_décaler",
  "lesson": 53,
  "fr": "décaler",
  "zh": "往後挪",
  "note": "v.｜"
 },
 {
  "id": "L53_être_chamboulé_e",
  "lesson": 53,
  "fr": "être chamboulé(e)",
  "zh": "被打亂、還沒習慣",
  "note": "v.｜口語"
 },
 {
  "id": "L53_être_originaire_de",
  "lesson": 53,
  "fr": "être originaire de",
  "zh": "出身於、從…來",
  "note": "v.｜＝venir de"
 },
 {
  "id": "L53_être_d_origine_taïwanais",
  "lesson": 53,
  "fr": "être d'origine taïwanaise",
  "zh": "有台灣血統",
  "note": "v.｜父母或祖父母是台灣人"
 },
 {
  "id": "L53_laisser_sa_famille_derri",
  "lesson": 53,
  "fr": "laisser sa famille derrière soi",
  "zh": "丟下家人出國",
  "note": "v.｜"
 },
 {
  "id": "L53_refaire_son_cercle_d_ami",
  "lesson": 53,
  "fr": "refaire son cercle d'amis",
  "zh": "重新交朋友",
  "note": "v.｜"
 },
 {
  "id": "L53_s_expatrier",
  "lesson": 53,
  "fr": "s'expatrier",
  "zh": "（被派）到國外工作生活",
  "note": "v.｜"
 },
 {
  "id": "L53_un_immigré",
  "lesson": 53,
  "fr": "un immigré",
  "zh": "移民",
  "note": "n.m.｜"
 },
 {
  "id": "L53_s_imprégner_de_la_cultur",
  "lesson": 53,
  "fr": "s'imprégner de la culture",
  "zh": "浸潤在文化裡",
  "note": "v.｜"
 },
 {
  "id": "L53_les_spécificités_d_un_te",
  "lesson": 53,
  "fr": "les spécificités d'un territoire",
  "zh": "一個地方的特色",
  "note": "n.f.pl.｜"
 },
 {
  "id": "L53_faire_un_tour",
  "lesson": 53,
  "fr": "faire un tour",
  "zh": "去逛一下",
  "note": "v.｜老師：逛一下"
 },
 {
  "id": "L53_célébrer",
  "lesson": 53,
  "fr": "célébrer",
  "zh": "慶祝、推崇",
  "note": "v.｜"
 },
 {
  "id": "L53_la_gastronomie",
  "lesson": 53,
  "fr": "la gastronomie",
  "zh": "美食（文化）",
  "note": "n.f.｜"
 },
 {
  "id": "L53_avoir_l_air",
  "lesson": 53,
  "fr": "avoir l'air",
  "zh": "看起來",
  "note": "v.｜il a l'air bien"
 },
 {
  "id": "L53_haut_en_saveurs",
  "lesson": 53,
  "fr": "haut en saveurs",
  "zh": "味道豐富的",
  "note": "adj.｜la saveur 味道"
 },
 {
  "id": "L53_un_atelier_culinaire",
  "lesson": 53,
  "fr": "un atelier culinaire",
  "zh": "料理工作坊",
  "note": "n.m.｜culinaire＝跟料理有關的"
 },
 {
  "id": "L53_chaleureux_chaleureuse",
  "lesson": 53,
  "fr": "chaleureux, chaleureuse",
  "zh": "熱情溫暖的",
  "note": "adj.｜une ambiance chaleureuse"
 },
 {
  "id": "L53_faire_un_don",
  "lesson": 53,
  "fr": "faire un don",
  "zh": "捐款",
  "note": "v.｜"
 },
 {
  "id": "L53_au_profit_de",
  "lesson": 53,
  "fr": "au profit de",
  "zh": "為了…的利益",
  "note": "loc.｜"
 },
 {
  "id": "L53_apporter_son_soutien_à",
  "lesson": 53,
  "fr": "apporter son soutien à",
  "zh": "給予支持",
  "note": "v.｜"
 },
 {
  "id": "L53_je_vous_assure_que",
  "lesson": 53,
  "fr": "je vous assure que",
  "zh": "我向你們保證",
  "note": "loc.｜"
 },
 {
  "id": "L53_typique",
  "lesson": 53,
  "fr": "typique",
  "zh": "道地的",
  "note": "adj.｜真的當地的"
 },
 {
  "id": "L53_atypique",
  "lesson": 53,
  "fr": "atypique",
  "zh": "不一般的、特別的",
  "note": "adj.｜說人可能是怪"
 },
 {
  "id": "L53_un_conseil_avisé",
  "lesson": 53,
  "fr": "un conseil avisé",
  "zh": "內行的建議",
  "note": "n.m.｜＝éclairé、réfléchi"
 },
 {
  "id": "L53_créole",
  "lesson": 53,
  "fr": "créole",
  "zh": "克里奧爾的",
  "note": "adj.｜安地列斯群島的料理與文化"
 },
 {
  "id": "L53_J_espère_que",
  "lesson": 53,
  "fr": "J'espère que",
  "zh": "我希望",
  "note": "直陳式｜⭐ 唯一接直陳式的"
 },
 {
  "id": "L53_J_aimerais_bien_que",
  "lesson": 53,
  "fr": "J'aimerais (bien) que",
  "zh": "我很希望",
  "note": "虛擬式｜⭐ 最常用"
 },
 {
  "id": "L53_J_apprécierais_que",
  "lesson": 53,
  "fr": "J'apprécierais que",
  "zh": "我會很感激",
  "note": "虛擬式｜"
 },
 {
  "id": "L53_Je_désirerais_que",
  "lesson": 53,
  "fr": "Je désirerais que",
  "zh": "我渴望",
  "note": "虛擬式｜je désire que 也可以"
 },
 {
  "id": "L53_Je_préférerais_que",
  "lesson": 53,
  "fr": "Je préférerais que",
  "zh": "我比較希望",
  "note": "虛擬式｜je préfère que 也可以"
 },
 {
  "id": "L53_Je_rêverais_que",
  "lesson": 53,
  "fr": "Je rêverais que",
  "zh": "我夢想",
  "note": "虛擬式｜老師：記住中間的 r"
 },
 {
  "id": "L53_Je_souhaiterais_que",
  "lesson": 53,
  "fr": "Je souhaiterais que",
  "zh": "我希望（客氣）",
  "note": "虛擬式｜je souhaite que 較直接"
 },
 {
  "id": "L53_Je_suggérerais_que",
  "lesson": 53,
  "fr": "Je suggérerais que",
  "zh": "我建議",
  "note": "虛擬式｜"
 },
 {
  "id": "L53_Je_tiens_à_ce_que",
  "lesson": 53,
  "fr": "Je tiens à ce que",
  "zh": "我堅持要",
  "note": "虛擬式｜比 je veux que 強"
 },
 {
  "id": "L53_Je_voudrais_que",
  "lesson": 53,
  "fr": "Je voudrais que",
  "zh": "我想要",
  "note": "虛擬式｜je veux que 較直接"
 },
 {
  "id": "L53_Ça_me_ferait_plaisir_que",
  "lesson": 53,
  "fr": "Ça me ferait plaisir que",
  "zh": "…我會很開心",
  "note": "虛擬式｜"
 },
 {
  "id": "L53_Ce_serait_bien_que",
  "lesson": 53,
  "fr": "Ce serait bien que",
  "zh": "要是…就好了",
  "note": "虛擬式｜⭐"
 },
 {
  "id": "L53_Il_serait_bon_que",
  "lesson": 53,
  "fr": "Il serait bon que",
  "zh": "最好…",
  "note": "虛擬式｜"
 },
 {
  "id": "L53_Pourvu_que",
  "lesson": 53,
  "fr": "Pourvu que",
  "zh": "但願",
  "note": "虛擬式｜多用在書面、歌詞"
 },
 {
  "id": "L53_ne_pas_encore",
  "lesson": 53,
  "fr": "ne… pas encore",
  "zh": "還沒",
  "note": "三段式"
 },
 {
  "id": "L53_ne_plus_rien",
  "lesson": 53,
  "fr": "ne… plus rien",
  "zh": "什麼都不剩",
  "note": "三段式"
 },
 {
  "id": "L53_ne_plus_jamais",
  "lesson": 53,
  "fr": "ne… plus jamais",
  "zh": "再也不會",
  "note": "三段式"
 },
 {
  "id": "L53_ne_ni_ni",
  "lesson": 53,
  "fr": "ne… ni…, ni…",
  "zh": "既不…也不",
  "note": "三段式"
 },
 {
  "id": "L53_personne_ne",
  "lesson": 53,
  "fr": "personne ne…",
  "zh": "沒有人",
  "note": "放句首當主詞"
 },
 {
  "id": "L53_rien_ne",
  "lesson": 53,
  "fr": "rien ne…",
  "zh": "沒有東西",
  "note": "放句首當主詞"
 },
 {
  "id": "L53_se_ruiner",
  "lesson": 53,
  "fr": "se ruiner",
  "zh": "把錢花光",
  "note": "v.｜老師：bankrupt"
 },
 {
  "id": "L53_d_avance",
  "lesson": 53,
  "fr": "d'avance",
  "zh": "事先",
  "note": "loc.｜"
 },
 {
  "id": "L53_déroger_de",
  "lesson": 53,
  "fr": "déroger de",
  "zh": "偏離",
  "note": "v.｜字典常見 déroger à"
 },
 {
  "id": "L53_les_fruits_secs",
  "lesson": 53,
  "fr": "les fruits secs",
  "zh": "果乾、堅果",
  "note": "n.m.pl.｜sec＝乾的"
 },
 {
  "id": "L53_les_légumes_congelés",
  "lesson": 53,
  "fr": "les légumes congelés",
  "zh": "冷凍蔬菜",
  "note": "n.m.pl.｜congelé＝frozen"
 },
 {
  "id": "L53_valoir_la_peine",
  "lesson": 53,
  "fr": "valoir la peine",
  "zh": "值得",
  "note": "v.｜"
 },
 {
  "id": "L53_surveiller_les_promotion",
  "lesson": 53,
  "fr": "surveiller les promotions",
  "zh": "留意特價",
  "note": "v.｜"
 },
 {
  "id": "L53_de_saison",
  "lesson": 53,
  "fr": "de saison",
  "zh": "當季的",
  "note": "loc.｜"
 },
 {
  "id": "L53_revenir_moins_cher",
  "lesson": 53,
  "fr": "revenir moins cher",
  "zh": "算下來比較便宜",
  "note": "v.｜"
 },
 {
  "id": "L53_importé",
  "lesson": 53,
  "fr": "importé",
  "zh": "進口的",
  "note": "adj.｜"
 },
 {
  "id": "L53_le_souper",
  "lesson": 53,
  "fr": "le souper",
  "zh": "晚餐（魁北克）",
  "note": "n.m.｜老師：舊的說法"
 },
 {
  "id": "L53_les_légumineuses",
  "lesson": 53,
  "fr": "les légumineuses",
  "zh": "豆類",
  "note": "n.f.pl.｜老師：beans"
 },
 {
  "id": "L53_se_substituer_à",
  "lesson": 53,
  "fr": "se substituer à",
  "zh": "代替",
  "note": "v.｜"
 },
 {
  "id": "L53_le_gaspillage_alimentair",
  "lesson": 53,
  "fr": "le gaspillage alimentaire",
  "zh": "浪費食物",
  "note": "n.m.｜gaspiller 浪費"
 },
 {
  "id": "L53_commander_en_ligne",
  "lesson": 53,
  "fr": "commander en ligne",
  "zh": "網購",
  "note": "v.｜"
 },
 {
  "id": "L54_Il_y_a_beaucoup_de_gens",
  "lesson": 54,
  "fr": "Il y a beaucoup de gens qui se font livrer.",
  "zh": "很多人叫外送。",
  "note": "⭐ 🎙 老師"
 },
 {
  "id": "L54_Le_plat_préféré_des_Fran",
  "lesson": 54,
  "fr": "Le plat préféré des Français, c'est le couscous.",
  "zh": "法國人最喜歡的菜是北非小米飯。",
  "note": "🎙 老師"
 },
 {
  "id": "L54_À_la_boulangerie_il_y_a",
  "lesson": 54,
  "fr": "À la boulangerie, il y a du pain, du sucré et du salé.",
  "zh": "麵包店裡有麵包、甜的和鹹的。",
  "note": "🎙 老師"
 },
 {
  "id": "L54_Donner_un_coup_de_main_c",
  "lesson": 54,
  "fr": "Donner un coup de main, c'est aider quelqu'un.",
  "zh": "出手幫一把，就是幫別人的忙。",
  "note": "🎙 老師"
 },
 {
  "id": "L54_Je_me_glisse_dans_leurs",
  "lesson": 54,
  "fr": "Je me glisse dans leurs ruelles.",
  "zh": "我鑽進城市的小巷。",
  "note": "⭐ p.72 第 4 行"
 },
 {
  "id": "L54_Tu_préfères_vivre_en_vil",
  "lesson": 54,
  "fr": "Tu préfères vivre en ville ?",
  "zh": "你比較喜歡住在城市嗎？",
  "note": "🎙 老師"
 },
 {
  "id": "L54_Moi_je_préfère_les_petit",
  "lesson": 54,
  "fr": "Moi, je préfère les petits villages.",
  "zh": "我比較喜歡小村子。",
  "note": "🎙 老師"
 },
 {
  "id": "L54_La_police_a_été_alertée",
  "lesson": 54,
  "fr": "La police a été alertée par une habitante.",
  "zh": "一位居民通報了警察。",
  "note": "⭐ p.73；Pour raconter un fait divers"
 },
 {
  "id": "L54_La_descente_s_est_déroul",
  "lesson": 54,
  "fr": "La descente s'est déroulée sans incident supplémentaire.",
  "zh": "下來的過程很順利，沒再出事。",
  "note": "⭐ p.73；Pour raconter un fait divers"
 },
 {
  "id": "L54_Personne_n_a_été_blessé",
  "lesson": 54,
  "fr": "Personne n'a été blessé et l'édifice n'a pas été endommagé.",
  "zh": "沒有人受傷，建築也沒有損壞。",
  "note": "⭐ p.73；blessé 用在人、endommagé 用在東西"
 },
 {
  "id": "L54_Nous_aurions_pu_frôler_l",
  "lesson": 54,
  "fr": "Nous aurions pu frôler le drame.",
  "zh": "差一點就出人命了。",
  "note": "⭐ p.73；條件式過去「本來可能」"
 },
 {
  "id": "L54_Une_plainte_à_l_encontre",
  "lesson": 54,
  "fr": "Une plainte à l'encontre des grimpeurs a été déposée.",
  "zh": "有人對這些攀爬者提告了。",
  "note": "⭐ p.73；Pour raconter un fait divers"
 },
 {
  "id": "L54_Le_château_a_été_vendu_p",
  "lesson": 54,
  "fr": "Le château a été vendu par le propriétaire.",
  "zh": "城堡被屋主賣掉了。",
  "note": "⭐ p.74 規則表；主動 Le propriétaire a vendu le château."
 },
 {
  "id": "L54_Le_prix_d_architecture_a",
  "lesson": 54,
  "fr": "Le prix d'architecture a été gagné par ma tante.",
  "zh": "建築獎是我阿姨得的。",
  "note": "⭐ p.74 練習 3a（當堂做的）"
 },
 {
  "id": "L54_Une_solution_doit_être_t",
  "lesson": 54,
  "fr": "Une solution doit être trouvée pour protéger ce monument.",
  "zh": "必須找到保護這座古蹟的辦法。",
  "note": "⭐ p.74 練習 3f；⚠️ 老師說 doit être trouvé，要配合 une solution → trouvée"
 },
 {
  "id": "L54_Les_grimpeurs_ont_été_ar",
  "lesson": 54,
  "fr": "Les grimpeurs ont été arrêtés par la police.",
  "zh": "攀爬者被警察逮捕了。",
  "note": "⭐ p.74 練習 4 例句（被動句）"
 },
 {
  "id": "L54_Ma_voiture_a_été_volée",
  "lesson": 54,
  "fr": "Ma voiture a été volée.",
  "zh": "我的車被偷了。",
  "note": "⭐ p.74 Remarques"
 },
 {
  "id": "L54_On_a_volé_ma_voiture",
  "lesson": 54,
  "fr": "On a volé ma voiture.",
  "zh": "有人偷了我的車。",
  "note": "⭐ p.74 Remarques；不知道是誰 → on"
 },
 {
  "id": "L54_Elles_sont_évincées_de_m",
  "lesson": 54,
  "fr": "Elles sont évincées, de manière directe ou indirecte.",
  "zh": "她們被直接或間接地趕走。",
  "note": "⭐ p.75 第 4–5 行（課本句中間省略）；被動"
 },
 {
  "id": "L54_Paris_se_gentrifie",
  "lesson": 54,
  "fr": "Paris se gentrifie.",
  "zh": "巴黎正在士紳化。",
  "note": "🎙 老師"
 },
 {
  "id": "L54_On_parlait_de_nourriture",
  "lesson": 54,
  "fr": "On parlait de nourriture ici.",
  "zh": "我們上次在這裡講到食物。",
  "note": "🎙 開場接上次的進度"
 },
 {
  "id": "L54_Tu_peux_utiliser_ça_pour",
  "lesson": 54,
  "fr": "Tu peux utiliser ça pour dire « faire soi-même ».",
  "zh": "你可以用這個字來說「自己動手做」。",
  "note": "🎙 講 confectionner"
 },
 {
  "id": "L54_Ici_tu_te_fais_souvent_l",
  "lesson": 54,
  "fr": "Ici, tu te fais souvent livrer ?",
  "zh": "你在這裡常叫外送嗎？",
  "note": "🎙"
 },
 {
  "id": "L54_Ils_se_prennent_une_amen",
  "lesson": 54,
  "fr": "Ils se prennent une amende tous les jours.",
  "zh": "他們每天都被罰錢。",
  "note": "🎙 口語；講路邊攤販。se prendre une amende＝收到罰單"
 },
 {
  "id": "L54_C_est_dur_de_dire_non",
  "lesson": 54,
  "fr": "C'est dur de dire non.",
  "zh": "很難說不。",
  "note": "🎙 超市門口請你捐東西"
 },
 {
  "id": "L54_Tu_bois_un_café_mais_tu",
  "lesson": 54,
  "fr": "Tu bois un café, mais tu en payes deux.",
  "zh": "你喝一杯咖啡，但付兩杯的錢。",
  "note": "🎙 en＝un café；payes、paies 兩種寫法都對"
 },
 {
  "id": "L54_Tu_aimes_voir_beaucoup_d",
  "lesson": 54,
  "fr": "Tu aimes voir beaucoup de monde ?",
  "zh": "你喜歡看到很多人嗎？",
  "note": "🎙 beaucoup de monde＝很多人"
 },
 {
  "id": "L54_Un_édifice_c_est_un_bâti",
  "lesson": 54,
  "fr": "Un édifice, c'est un bâtiment.",
  "zh": "這個字就是「建築物」。",
  "note": "🎙"
 },
 {
  "id": "L54_Est_ce_qu_à_Taipei_il_y",
  "lesson": 54,
  "fr": "Est-ce qu'à Taipei, il y a des quartiers comme ça ?",
  "zh": "台北有這樣的街區嗎？",
  "note": "🎙"
 },
 {
  "id": "L54_On_en_entend_beaucoup_pa",
  "lesson": 54,
  "fr": "On en entend beaucoup parler en ce moment en France.",
  "zh": "現在在法國很常聽到人在講這件事。",
  "note": "🎙 en entendre parler＝聽人說起這件事"
 },
 {
  "id": "L54_Chez_moi_on_n_a_pas_ce_p",
  "lesson": 54,
  "fr": "Chez moi, on n'a pas ce problème.",
  "zh": "我家鄉沒有這個問題。",
  "note": "🎙 法國西南部"
 },
 {
  "id": "L54_On_peut_vérifier_ceci_et",
  "lesson": 54,
  "fr": "On peut vérifier ceci et on est bien pour aujourd'hui.",
  "zh": "我們確認一下這個，今天就差不多了。",
  "note": "🎙 下課前"
 },
 {
  "id": "L54_Je_peux_me_faire_livrer",
  "lesson": 54,
  "fr": "Je peux me faire livrer.",
  "zh": "我可以叫外送。",
  "note": "⭐ ❌ 說成 je peux se faire livrer → 反身代名詞要跟主詞：je → me"
 },
 {
  "id": "L54_les_haricots",
  "lesson": 54,
  "fr": "les haricots",
  "zh": "四季豆、菜豆",
  "note": "n.m.pl.｜h 不連音：les ‖ haricots"
 },
 {
  "id": "L54_les_lentilles",
  "lesson": 54,
  "fr": "les lentilles",
  "zh": "扁豆",
  "note": "n.f.pl.｜"
 },
 {
  "id": "L54_les_pois_chiches",
  "lesson": 54,
  "fr": "les pois chiches",
  "zh": "鷹嘴豆",
  "note": "n.m.pl.｜le houmous 的材料"
 },
 {
  "id": "L54_les_restes",
  "lesson": 54,
  "fr": "les restes",
  "zh": "剩菜",
  "note": "n.m.pl.｜老師：leftovers"
 },
 {
  "id": "L54_accommoder_les_restes",
  "lesson": 54,
  "fr": "accommoder les restes",
  "zh": "把剩菜重新料理",
  "note": "v.｜老師：不重要"
 },
 {
  "id": "L54_confectionner_un_plat",
  "lesson": 54,
  "fr": "confectionner un plat",
  "zh": "親手做一道菜",
  "note": "v.｜老師打 soi-même"
 },
 {
  "id": "L54_congeler",
  "lesson": 54,
  "fr": "congeler",
  "zh": "冷凍",
  "note": "v.｜≠ décongeler 解凍"
 },
 {
  "id": "L54_découvrir_de_nouvelles_s",
  "lesson": 54,
  "fr": "découvrir de nouvelles saveurs",
  "zh": "發現新味道",
  "note": "v.｜la saveur＝flavor"
 },
 {
  "id": "L54_emporter",
  "lesson": 54,
  "fr": "emporter",
  "zh": "帶走",
  "note": "v.｜des plats à emporter 外帶"
 },
 {
  "id": "L54_préparer_d_avance",
  "lesson": 54,
  "fr": "préparer d'avance",
  "zh": "事先準備",
  "note": "v.｜"
 },
 {
  "id": "L54_se_faire_livrer_un_repas",
  "lesson": 54,
  "fr": "se faire livrer un repas",
  "zh": "叫外送",
  "note": "v.｜livrer＝deliver"
 },
 {
  "id": "L54_la_livraison",
  "lesson": 54,
  "fr": "la livraison",
  "zh": "外送、送貨",
  "note": "n.f.｜un livreur 外送員"
 },
 {
  "id": "L54_le_repas_équilibré",
  "lesson": 54,
  "fr": "le repas équilibré",
  "zh": "均衡的一餐",
  "note": "n.m.｜≠ déséquilibré"
 },
 {
  "id": "L54_manger_sain",
  "lesson": 54,
  "fr": "manger sain",
  "zh": "吃得健康",
  "note": "v.｜老師打在截圖上"
 },
 {
  "id": "L54_lutter_contre_le_gaspill",
  "lesson": 54,
  "fr": "lutter contre le gaspillage",
  "zh": "對抗浪費",
  "note": "v.｜＝éviter le gaspillage"
 },
 {
  "id": "L54_diversifier_son_alimenta",
  "lesson": 54,
  "fr": "diversifier son alimentation",
  "zh": "吃得多樣化",
  "note": "v.｜"
 },
 {
  "id": "L54_les_produits_locaux",
  "lesson": 54,
  "fr": "les produits locaux",
  "zh": "在地產品",
  "note": "n.m.pl.｜"
 },
 {
  "id": "L54_la_banque_alimentaire",
  "lesson": 54,
  "fr": "la banque alimentaire",
  "zh": "食物銀行",
  "note": "n.f.｜"
 },
 {
  "id": "L54_donner_un_coup_de_main",
  "lesson": 54,
  "fr": "donner un coup de main",
  "zh": "幫忙",
  "note": "v.｜un coup＝打一下"
 },
 {
  "id": "L54_être_en_difficulté_finan",
  "lesson": 54,
  "fr": "être en difficulté financière",
  "zh": "經濟有困難",
  "note": "v.｜alimentaire＝吃不飽"
 },
 {
  "id": "L54_le_restaurant_à_but_non",
  "lesson": 54,
  "fr": "le restaurant à but non lucratif",
  "zh": "非營利餐廳",
  "note": "n.m.｜"
 },
 {
  "id": "L54_une_amende",
  "lesson": 54,
  "fr": "une amende",
  "zh": "罰款",
  "note": "n.f.｜老師：fine"
 },
 {
  "id": "L54_urbain_urbaine",
  "lesson": 54,
  "fr": "urbain, urbaine",
  "zh": "城市的",
  "note": "adj.｜le monde urbain"
 },
 {
  "id": "L54_le_béton",
  "lesson": 54,
  "fr": "le béton",
  "zh": "混凝土、水泥",
  "note": "n.m.｜老師：concrete"
 },
 {
  "id": "L54_bétonner",
  "lesson": 54,
  "fr": "bétonner",
  "zh": "鋪上水泥",
  "note": "v.｜把綠地變城市"
 },
 {
  "id": "L54_végétaliser",
  "lesson": 54,
  "fr": "végétaliser",
  "zh": "綠化",
  "note": "v.｜加樹、植物、公園"
 },
 {
  "id": "L54_le_végétal",
  "lesson": 54,
  "fr": "le végétal",
  "zh": "植物、綠地",
  "note": "n.m.｜"
 },
 {
  "id": "L54_par_ci_par_là",
  "lesson": 54,
  "fr": "par-ci par-là",
  "zh": "這裡那裡、到處",
  "note": "loc.｜＝ici et là"
 },
 {
  "id": "L54_les_pulsations",
  "lesson": 54,
  "fr": "les pulsations",
  "zh": "脈動",
  "note": "n.f.pl.｜像心跳"
 },
 {
  "id": "L54_mouvementé_mouvementée",
  "lesson": 54,
  "fr": "mouvementé, mouvementée",
  "zh": "熱鬧的、多變動的",
  "note": "adj.｜"
 },
 {
  "id": "L54_se_glisser_dans",
  "lesson": 54,
  "fr": "se glisser dans",
  "zh": "鑽進、溜進",
  "note": "v.｜glisser＝滑"
 },
 {
  "id": "L54_la_ruelle",
  "lesson": 54,
  "fr": "la ruelle",
  "zh": "小巷",
  "note": "n.f.｜la rue 大街"
 },
 {
  "id": "L54_de_partout",
  "lesson": 54,
  "fr": "de partout",
  "zh": "來自各地",
  "note": "loc.｜"
 },
 {
  "id": "L54_la_cité",
  "lesson": 54,
  "fr": "la cité",
  "zh": "城市",
  "note": "n.f.｜文雅的說法"
 },
 {
  "id": "L54_ou_bien",
  "lesson": 54,
  "fr": "ou bien",
  "zh": "或者",
  "note": "conj.｜⚠️ 不是「很好」"
 },
 {
  "id": "L54_retentir",
  "lesson": 54,
  "fr": "retentir",
  "zh": "迴響",
  "note": "v.｜＝résonner"
 },
 {
  "id": "L54_coller_à_la_peau",
  "lesson": 54,
  "fr": "coller à la peau",
  "zh": "甩不掉",
  "note": "v.｜黏在皮膚上"
 },
 {
  "id": "L54_se_passer_de",
  "lesson": 54,
  "fr": "se passer de",
  "zh": "沒有…也行",
  "note": "v.｜"
 },
 {
  "id": "L54_foncièrement",
  "lesson": 54,
  "fr": "foncièrement",
  "zh": "徹底地",
  "note": "adv.｜＝totalement"
 },
 {
  "id": "L54_un_fait_divers",
  "lesson": 54,
  "fr": "un fait divers",
  "zh": "社會新聞",
  "note": "n.m.｜"
 },
 {
  "id": "L54_déguisé_en",
  "lesson": 54,
  "fr": "déguisé en",
  "zh": "打扮成",
  "note": "adj.｜déguisés en Spider-Man"
 },
 {
  "id": "L54_escalader",
  "lesson": 54,
  "fr": "escalader",
  "zh": "攀爬",
  "note": "v.｜un grimpeur 攀爬的人"
 },
 {
  "id": "L54_intervenir",
  "lesson": 54,
  "fr": "intervenir",
  "zh": "出動處理、介入",
  "note": "v.｜ils sont intervenus（être）"
 },
 {
  "id": "L54_alerter",
  "lesson": 54,
  "fr": "alerter",
  "zh": "通報",
  "note": "v.｜la police a été alertée"
 },
 {
  "id": "L54_une_lampe_torche",
  "lesson": 54,
  "fr": "une lampe torche",
  "zh": "手電筒",
  "note": "n.f.｜"
 },
 {
  "id": "L54_majeur_mineur",
  "lesson": 54,
  "fr": "majeur ≠ mineur",
  "zh": "成年 ≠ 未成年",
  "note": "adj.｜老師打在截圖上"
 },
 {
  "id": "L54_à_mains_nues",
  "lesson": 54,
  "fr": "à mains nues",
  "zh": "徒手",
  "note": "loc.｜pieds nus 光腳"
 },
 {
  "id": "L54_l_édifice",
  "lesson": 54,
  "fr": "l'édifice",
  "zh": "建築物",
  "note": "n.m.｜＝le bâtiment"
 },
 {
  "id": "L54_selon",
  "lesson": 54,
  "fr": "selon",
  "zh": "根據",
  "note": "prép.｜＝d'après"
 },
 {
  "id": "L54_avec_l_appui_de",
  "lesson": 54,
  "fr": "avec l'appui de",
  "zh": "在…支援下",
  "note": "loc.｜＝avec l'aide de"
 },
 {
  "id": "L54_prétexter",
  "lesson": 54,
  "fr": "prétexter",
  "zh": "藉口說",
  "note": "v.｜"
 },
 {
  "id": "L54_blessé",
  "lesson": 54,
  "fr": "blessé",
  "zh": "（人）受傷的",
  "note": "adj.｜⭐ 用在人"
 },
 {
  "id": "L54_endommagé",
  "lesson": 54,
  "fr": "endommagé",
  "zh": "（東西）損壞的",
  "note": "adj.｜⭐ 用在東西"
 },
 {
  "id": "L54_condamner_un_passage",
  "lesson": 54,
  "fr": "condamner un passage",
  "zh": "封住通道",
  "note": "v.｜也有「判刑」的意思"
 },
 {
  "id": "L54_frôler_le_drame",
  "lesson": 54,
  "fr": "frôler le drame",
  "zh": "差一點出人命",
  "note": "v.｜frôler 擦過"
 },
 {
  "id": "L54_l_entretien",
  "lesson": 54,
  "fr": "l'entretien",
  "zh": "維護保養",
  "note": "n.m.｜"
 },
 {
  "id": "L54_aux_environs_de",
  "lesson": 54,
  "fr": "aux environs de",
  "zh": "大約在",
  "note": "loc.｜課本漏了 s"
 },
 {
  "id": "L54_déposer_une_plainte",
  "lesson": 54,
  "fr": "déposer une plainte",
  "zh": "提告",
  "note": "v.｜＝porter plainte"
 },
 {
  "id": "L54_à_l_encontre_de",
  "lesson": 54,
  "fr": "à l'encontre de",
  "zh": "針對、對…不利",
  "note": "loc.｜"
 },
 {
  "id": "L54_Elles_sont_évincées",
  "lesson": 54,
  "fr": "Elles sont évincées.",
  "zh": "她們被趕走。",
  "note": "présent → sont"
 },
 {
  "id": "L54_Un_salon_sera_bientôt_or",
  "lesson": 54,
  "fr": "Un salon sera bientôt organisé par la bibliothèque.",
  "zh": "圖書館很快會辦一場展覽。",
  "note": "futur → sera"
 },
 {
  "id": "L54_Les_activités_seront_ann",
  "lesson": 54,
  "fr": "Les activités seront annulées par la mairie.",
  "zh": "市政府會取消活動。",
  "note": "futur → seront"
 },
 {
  "id": "L54_Il_faut_que_la_rue_soit",
  "lesson": 54,
  "fr": "Il faut que la rue soit libérée par ce camion.",
  "zh": "這輛卡車得把路讓出來。",
  "note": "subjonctif → soit"
 },
 {
  "id": "L54_Une_solution_doit_être_t_2",
  "lesson": 54,
  "fr": "Une solution doit être trouvée.",
  "zh": "必須找到解決辦法。",
  "note": "devoir + infinitif → être"
 },
 {
  "id": "L54_inabordable",
  "lesson": 54,
  "fr": "inabordable",
  "zh": "貴到負擔不起",
  "note": "adj.｜"
 },
 {
  "id": "L54_héberger",
  "lesson": 54,
  "fr": "héberger",
  "zh": "收容、讓人住",
  "note": "v.｜"
 },
 {
  "id": "L54_ouvrier_ouvrière",
  "lesson": 54,
  "fr": "ouvrier, ouvrière",
  "zh": "工人",
  "note": "n.｜l'usine 工廠"
 },
 {
  "id": "L54_se_mettre_à",
  "lesson": 54,
  "fr": "se mettre à",
  "zh": "開始（做）",
  "note": "v.｜＋原形"
 },
 {
  "id": "L54_un_ménage_aisé",
  "lesson": 54,
  "fr": "un ménage aisé",
  "zh": "富裕的家庭",
  "note": "n.m.｜aisé＝有錢的"
 },
 {
  "id": "L54_évincer",
  "lesson": 54,
  "fr": "évincer",
  "zh": "趕走",
  "note": "v.｜老師：evict"
 },
 {
  "id": "L54_se_permettre_de",
  "lesson": 54,
  "fr": "se permettre de",
  "zh": "負擔得起",
  "note": "v.｜＋原形"
 },
 {
  "id": "L54_fréquenter",
  "lesson": 54,
  "fr": "fréquenter",
  "zh": "常去",
  "note": "v.｜"
 },
 {
  "id": "L54_les_commerces",
  "lesson": 54,
  "fr": "les commerces",
  "zh": "商店",
  "note": "n.m.pl.｜"
 },
 {
  "id": "L54_les_uns_après_les_autres",
  "lesson": 54,
  "fr": "les uns après les autres",
  "zh": "一個接一個",
  "note": "loc.｜"
 },
 {
  "id": "L54_la_gentrification",
  "lesson": 54,
  "fr": "la gentrification",
  "zh": "士紳化",
  "note": "n.f.｜se gentrifier"
 },
 {
  "id": "L54_fulgurant_fulgurante",
  "lesson": 54,
  "fr": "fulgurant, fulgurante",
  "zh": "非常快的",
  "note": "adj.｜"
 },
 {
  "id": "L54_la_spéculation",
  "lesson": 54,
  "fr": "la spéculation",
  "zh": "炒作",
  "note": "n.f.｜"
 },
 {
  "id": "L54_les_promoteurs",
  "lesson": 54,
  "fr": "les promoteurs",
  "zh": "建商",
  "note": "n.m.pl.｜constructeurs immobiliers"
 },
 {
  "id": "L54_un_bien_essentiel",
  "lesson": 54,
  "fr": "un bien essentiel",
  "zh": "必需品",
  "note": "n.m.｜"
 },
 {
  "id": "L54_quelconque",
  "lesson": 54,
  "fr": "quelconque",
  "zh": "隨便一個、普通的",
  "note": "adj.｜老師：any、random"
 },
 {
  "id": "L54_chose_certaine",
  "lesson": 54,
  "fr": "chose certaine",
  "zh": "可以確定的是",
  "note": "loc.｜⚠️ ≠ certaines choses"
 },
 {
  "id": "L54_renverser_la_tendance",
  "lesson": 54,
  "fr": "renverser la tendance",
  "zh": "扭轉趨勢",
  "note": "v.｜"
 },
 {
  "id": "L54_donner_la_parole_à",
  "lesson": 54,
  "fr": "donner la parole à",
  "zh": "讓…發聲",
  "note": "v.｜"
 },
 {
  "id": "L54_subir",
  "lesson": 54,
  "fr": "subir",
  "zh": "承受（壞事）",
  "note": "v.｜ils subissent"
 },
 {
  "id": "L55_Tu_connais_l_heure_du_pr",
  "lesson": 55,
  "fr": "Tu connais l'heure du prochain film ?",
  "zh": "你知道下一場電影幾點嗎？",
  "note": "🎙 老師拿來比較法國腔和魁北克腔的那一句"
 },
 {
  "id": "L55_Cette_rue_étroite_est_ch",
  "lesson": 55,
  "fr": "Cette rue étroite est charmante.",
  "zh": "這條窄街很迷人。",
  "note": "⭐ p.79 規則表；大部分形容詞放後面"
 },
 {
  "id": "L55_La_rue_sera_fermée_la_se",
  "lesson": 55,
  "fr": "La rue sera fermée la semaine prochaine.",
  "zh": "這條街下週會封起來。",
  "note": "⭐ p.79；時間 → prochaine 放後面"
 },
 {
  "id": "L55_La_prochaine_visite_a_li",
  "lesson": 55,
  "fr": "La prochaine visite a lieu dans une heure.",
  "zh": "下一場導覽一小時後開始。",
  "note": "⭐ p.79；不是時間 → 放前面"
 },
 {
  "id": "L55_Le_prochain_cours_sera_l",
  "lesson": 55,
  "fr": "Le prochain cours sera la semaine prochaine.",
  "zh": "下一堂課在下週。",
  "note": "🎙 老師把兩種放在同一句"
 },
 {
  "id": "L55_J_irai_avec_ma_propre_vo",
  "lesson": 55,
  "fr": "J'irai avec ma propre voiture.",
  "zh": "我會開我自己的車去。",
  "note": "⭐ p.79 規則表"
 },
 {
  "id": "L55_J_ai_une_seule_maison",
  "lesson": 55,
  "fr": "J'ai une seule maison.",
  "zh": "我只有一棟房子。",
  "note": "🎙 seul 放前面＝唯一"
 },
 {
  "id": "L55_Je_me_sens_seul",
  "lesson": 55,
  "fr": "Je me sens seul.",
  "zh": "我覺得孤單。",
  "note": "⭐ 🎙 老師說很常用"
 },
 {
  "id": "L55_J_ai_un_nouveau_téléphon",
  "lesson": 55,
  "fr": "J'ai un nouveau téléphone portable.",
  "zh": "我換了一支新手機。",
  "note": "⭐ p.79 練習 4 例句；對我來說是新的"
 },
 {
  "id": "L55_J_ai_un_téléphone_portab",
  "lesson": 55,
  "fr": "J'ai un téléphone portable neuf.",
  "zh": "我有一支全新的手機。",
  "note": "⭐ 老師打在截圖上；neuf＝剛出廠"
 },
 {
  "id": "L55_J_ai_vu_de_beaux_monumen",
  "lesson": 55,
  "fr": "J'ai vu de beaux monuments.",
  "zh": "我看到一些漂亮的古蹟。",
  "note": "⭐ p.79 Remarque；形容詞在前，des → de"
 },
 {
  "id": "L55_Il_y_a_des_solutions_eff",
  "lesson": 55,
  "fr": "Il y a des solutions efficaces.",
  "zh": "有一些有效的解決辦法。",
  "note": "⭐ p.79 練習 2（當堂做的）；efficaces 配合複數"
 },
 {
  "id": "L55_60_se_plaignent_du_manqu",
  "lesson": 55,
  "fr": "60 % se plaignent du manque de respect des piétons.",
  "zh": "60% 的人抱怨行人不被尊重。",
  "note": "⭐ p.80 第 29 行"
 },
 {
  "id": "L55_En_France_au_passage_pié",
  "lesson": 55,
  "fr": "En France, au passage piéton, tout le monde s'arrête.",
  "zh": "在法國，斑馬線前大家都會停。",
  "note": "🎙 老師"
 },
 {
  "id": "L55_Hugo_aime_les_gens_genti",
  "lesson": 55,
  "fr": "Hugo aime les gens gentils. Il apprécie la gentillesse.",
  "zh": "Hugo 喜歡親切的人，他欣賞親切。",
  "note": "⭐ p.81 練習 3 例句"
 },
 {
  "id": "L55_Nicolas_veut_être_seul_I",
  "lesson": 55,
  "fr": "Nicolas veut être seul. Il aime la solitude.",
  "zh": "Nicolas 想一個人，他喜歡獨處。",
  "note": "⭐ p.81 練習 3a（當堂做的）"
 },
 {
  "id": "L55_Sa_souplesse_impressionn",
  "lesson": 55,
  "fr": "Sa souplesse impressionne tout le monde.",
  "zh": "他的柔軟度讓大家都很驚訝。",
  "note": "⭐ p.81 練習 3g（當堂做的）"
 },
 {
  "id": "L55_Elle_répond_avec_rapidit",
  "lesson": 55,
  "fr": "Elle répond avec rapidité à tous ses clients.",
  "zh": "她回覆所有客戶都很快。",
  "note": "⭐ p.81 練習 3i（當堂做的）"
 },
 {
  "id": "L55_J_ai_envie_de_manger_du",
  "lesson": 55,
  "fr": "J'ai envie de manger du chocolat.",
  "zh": "我想吃巧克力。",
  "note": "⭐ 老師打在截圖上；envie＝想要"
 },
 {
  "id": "L55_Il_est_très_humain",
  "lesson": 55,
  "fr": "Il est très humain.",
  "zh": "他很有人情味。",
  "note": "⭐ 老師打在截圖上；≠ Je suis un humain（我是人類）"
 },
 {
  "id": "L55_Je_te_dis_quelque_chose",
  "lesson": 55,
  "fr": "Je te dis quelque chose avec beaucoup de franchise.",
  "zh": "我很坦白地跟你說一件事。",
  "note": "🎙 老師"
 },
 {
  "id": "L55_Elle_a_peur_du_noir",
  "lesson": 55,
  "fr": "Elle a peur du noir.",
  "zh": "她怕黑。",
  "note": "⭐ 🎙 老師幫你改的說法"
 },
 {
  "id": "L55_Je_ne_peux_pas_dormir_à",
  "lesson": 55,
  "fr": "Je ne peux pas dormir à cause de l'éclairage dans ma rue.",
  "zh": "我家那條街的路燈讓我睡不著。",
  "note": "⭐ p.82 練習 3a（當堂做的）＝光害"
 },
 {
  "id": "L55_Il_n_y_a_pas_foule",
  "lesson": 55,
  "fr": "Il n'y a pas foule.",
  "zh": "沒什麼人。",
  "note": "⭐ 老師打在截圖上；固定說法不加冠詞（Il n'y a pas de foule 也對）"
 },
 {
  "id": "L55_En_France_à_la_station_s",
  "lesson": 55,
  "fr": "En France, à la station-service, on se sert soi-même.",
  "zh": "在法國的加油站要自己加油。",
  "note": "🎙 老師"
 },
 {
  "id": "L55_On_était_où",
  "lesson": 55,
  "fr": "On était où ?",
  "zh": "我們上次講到哪裡？",
  "note": "🎙 開場找進度"
 },
 {
  "id": "L55_Tu_te_rappelles_ce_que_ç",
  "lesson": 55,
  "fr": "Tu te rappelles ce que ça veut dire ?",
  "zh": "你記得這是什麼意思嗎？",
  "note": "🎙 問 étroite"
 },
 {
  "id": "L55_Moi_je_fais_tout_à_pied",
  "lesson": 55,
  "fr": "Moi, je fais tout à pied.",
  "zh": "我什麼都用走的。",
  "note": "⭐ 🎙 老師講自己在台北"
 },
 {
  "id": "L55_Toi_tu_fais_tout_en_voit",
  "lesson": 55,
  "fr": "Toi, tu fais tout en voiture ?",
  "zh": "你都開車嗎？",
  "note": "🎙"
 },
 {
  "id": "L55_Il_n_y_a_pas_longtemps_j",
  "lesson": 55,
  "fr": "Il n'y a pas longtemps, je parlais à une Taïwanaise.",
  "zh": "不久前我跟一個台灣人聊天。",
  "note": "🎙 il n'y a pas longtemps＝不久前"
 },
 {
  "id": "L55_C_est_marrant",
  "lesson": 55,
  "fr": "C'est marrant.",
  "zh": "好好笑。",
  "note": "🎙 口語"
 },
 {
  "id": "L55_Est_ce_que_tu_trouves_ça",
  "lesson": 55,
  "fr": "Est-ce que tu trouves ça agréable ?",
  "zh": "你覺得舒服嗎？",
  "note": "🎙 問在台北走路"
 },
 {
  "id": "L55_Les_Français_aiment_beau",
  "lesson": 55,
  "fr": "Les Français aiment beaucoup critiquer.",
  "zh": "法國人很愛批評。",
  "note": "🎙 講 9,2/20"
 },
 {
  "id": "L55_Tu_dirais_que_ta_fille_e",
  "lesson": 55,
  "fr": "Tu dirais que ta fille est peureuse ou pas ?",
  "zh": "你會說你女兒膽小嗎？",
  "note": "🎙 tu dirais＝條件式，語氣委婉"
 },
 {
  "id": "L55_Moi_je_ne_suis_pas_soupl",
  "lesson": 55,
  "fr": "Moi, je ne suis pas souple du tout.",
  "zh": "我一點都不柔軟。",
  "note": "🎙 pas … du tout＝一點都不"
 },
 {
  "id": "L55_Ah_oui_donc_tu_as_vu_ça",
  "lesson": 55,
  "fr": "Ah oui, donc tu as vu ça ?",
  "zh": "喔對，所以你看過？",
  "note": "🎙 你說去過荷蘭"
 },
 {
  "id": "L55_un_grand_homme",
  "lesson": 55,
  "fr": "un grand homme",
  "zh": "偉人",
  "note": "前：抽象"
 },
 {
  "id": "L55_un_homme_grand",
  "lesson": 55,
  "fr": "un homme grand",
  "zh": "高個子的男人",
  "note": "後：字面"
 },
 {
  "id": "L55_un_curieux_bâtiment",
  "lesson": 55,
  "fr": "un curieux bâtiment",
  "zh": "一棟奇怪的建築",
  "note": "前"
 },
 {
  "id": "L55_une_personne_curieuse",
  "lesson": 55,
  "fr": "une personne curieuse",
  "zh": "好奇的人",
  "note": "後"
 },
 {
  "id": "L55_différentes_idées",
  "lesson": 55,
  "fr": "différentes idées",
  "zh": "各種想法",
  "note": "前，不加 des"
 },
 {
  "id": "L55_des_idées_différentes",
  "lesson": 55,
  "fr": "des idées différentes",
  "zh": "不一樣的想法",
  "note": "後"
 },
 {
  "id": "L55_un_drôle_d_homme",
  "lesson": 55,
  "fr": "un drôle d'homme",
  "zh": "怪怪的人",
  "note": "前，加 d'"
 },
 {
  "id": "L55_un_homme_drôle",
  "lesson": 55,
  "fr": "un homme drôle",
  "zh": "好笑的人",
  "note": "後"
 },
 {
  "id": "L55_ma_propre_voiture",
  "lesson": 55,
  "fr": "ma propre voiture",
  "zh": "我自己的車",
  "note": "前"
 },
 {
  "id": "L55_une_chemise_propre",
  "lesson": 55,
  "fr": "une chemise propre",
  "zh": "乾淨的襯衫",
  "note": "後"
 },
 {
  "id": "L55_un_ancien_président",
  "lesson": 55,
  "fr": "un ancien président",
  "zh": "前任總統",
  "note": "前"
 },
 {
  "id": "L55_un_meuble_ancien",
  "lesson": 55,
  "fr": "un meuble ancien",
  "zh": "老家具、古董家具",
  "note": "後"
 },
 {
  "id": "L55_un_pauvre_homme",
  "lesson": 55,
  "fr": "un pauvre homme",
  "zh": "可憐的人",
  "note": "前"
 },
 {
  "id": "L55_un_homme_pauvre",
  "lesson": 55,
  "fr": "un homme pauvre",
  "zh": "窮人",
  "note": "後"
 },
 {
  "id": "L55_ma_chère_mamie",
  "lesson": 55,
  "fr": "ma chère mamie",
  "zh": "我親愛的奶奶",
  "note": "前"
 },
 {
  "id": "L55_une_voiture_chère",
  "lesson": 55,
  "fr": "une voiture chère",
  "zh": "很貴的車",
  "note": "後"
 },
 {
  "id": "L55_un_seul_chien",
  "lesson": 55,
  "fr": "un seul chien",
  "zh": "只有一隻狗",
  "note": "前"
 },
 {
  "id": "L55_un_chien_seul",
  "lesson": 55,
  "fr": "un chien seul",
  "zh": "孤單的狗",
  "note": "後"
 },
 {
  "id": "L55_la_prochaine_visite",
  "lesson": 55,
  "fr": "la prochaine visite",
  "zh": "下一次參觀",
  "note": "前：不是時間"
 },
 {
  "id": "L55_la_semaine_prochaine",
  "lesson": 55,
  "fr": "la semaine prochaine",
  "zh": "下週",
  "note": "後：時間"
 },
 {
  "id": "L55_la_marchabilité",
  "lesson": 55,
  "fr": "la marchabilité",
  "zh": "適合走路的程度",
  "note": "n.f.｜marchable 好走的"
 },
 {
  "id": "L55_le_baromètre",
  "lesson": 55,
  "fr": "le baromètre",
  "zh": "民調指數",
  "note": "n.m.｜老師：DELF 常見"
 },
 {
  "id": "L55_le_trottoir",
  "lesson": 55,
  "fr": "le trottoir",
  "zh": "人行道",
  "note": "n.m.｜sidewalk"
 },
 {
  "id": "L55_bien_entretenu",
  "lesson": 55,
  "fr": "bien entretenu",
  "zh": "維護得好的",
  "note": "adj.｜entretenir 保養"
 },
 {
  "id": "L55_sans_obstacles",
  "lesson": 55,
  "fr": "sans obstacles",
  "zh": "沒有障礙物",
  "note": "loc.｜"
 },
 {
  "id": "L55_verbaliser",
  "lesson": 55,
  "fr": "verbaliser",
  "zh": "開罰單；也有「用言語說出來」",
  "note": "v.｜⭐ 你猜的「講出來」是另一個意思，這篇是開罰單"
 },
 {
  "id": "L55_davantage",
  "lesson": 55,
  "fr": "davantage",
  "zh": "更多",
  "note": "adv.｜≠ un avantage 優點"
 },
 {
  "id": "L55_le_piéton",
  "lesson": 55,
  "fr": "le piéton",
  "zh": "行人",
  "note": "n.m.｜la piétonne"
 },
 {
  "id": "L55_le_passage_piéton",
  "lesson": 55,
  "fr": "le passage piéton",
  "zh": "斑馬線",
  "note": "n.m.｜crosswalk"
 },
 {
  "id": "L55_modérer_la_vitesse",
  "lesson": 55,
  "fr": "modérer la vitesse",
  "zh": "降低車速",
  "note": "v.｜"
 },
 {
  "id": "L55_les_points_noirs",
  "lesson": 55,
  "fr": "les points noirs",
  "zh": "危險路段",
  "note": "n.m.pl.｜black spots"
 },
 {
  "id": "L55_le_ressenti",
  "lesson": 55,
  "fr": "le ressenti",
  "zh": "感受",
  "note": "n.m.｜ressentir 深刻感受到"
 },
 {
  "id": "L55_promouvoir_la_marche",
  "lesson": 55,
  "fr": "promouvoir la marche",
  "zh": "推廣走路",
  "note": "v.｜⚠️ 不說 promoter"
 },
 {
  "id": "L55_se_plaindre_de",
  "lesson": 55,
  "fr": "se plaindre de",
  "zh": "抱怨",
  "note": "v.｜ils se plaignent"
 },
 {
  "id": "L55_les_engins_motorisés",
  "lesson": 55,
  "fr": "les engins motorisés",
  "zh": "機動車輛",
  "note": "n.m.pl.｜≈ les véhicules"
 },
 {
  "id": "L55_la_mobilité_réduite",
  "lesson": 55,
  "fr": "la mobilité réduite",
  "zh": "行動不便",
  "note": "n.f.｜les personnes à mobilité réduite"
 },
 {
  "id": "L55_l_essence",
  "lesson": 55,
  "fr": "l'essence",
  "zh": "汽油",
  "note": "n.f.｜le diesel 柴油"
 },
 {
  "id": "L55_le_passage_interdit",
  "lesson": 55,
  "fr": "le passage interdit",
  "zh": "禁止通行",
  "note": "n.m.｜"
 },
 {
  "id": "L55_la_bonté",
  "lesson": 55,
  "fr": "la bonté",
  "zh": "善良",
  "note": "bon → -té"
 },
 {
  "id": "L55_l_activité",
  "lesson": 55,
  "fr": "l'activité",
  "zh": "活動",
  "note": "actif → -ité"
 },
 {
  "id": "L55_la_rapidité",
  "lesson": 55,
  "fr": "la rapidité",
  "zh": "迅速",
  "note": "rapide → -ité"
 },
 {
  "id": "L55_la_lenteur",
  "lesson": 55,
  "fr": "la lenteur",
  "zh": "緩慢",
  "note": "lent → -eur"
 },
 {
  "id": "L55_la_franchise",
  "lesson": 55,
  "fr": "la franchise",
  "zh": "坦白",
  "note": "franc → -ise"
 },
 {
  "id": "L55_l_humanisme",
  "lesson": 55,
  "fr": "l'humanisme",
  "zh": "人文主義",
  "note": "n.m.｜humain → -isme（-isme 是陽性，例外）"
 },
 {
  "id": "L55_la_tolérance",
  "lesson": 55,
  "fr": "la tolérance",
  "zh": "包容",
  "note": "tolérant → -ance"
 },
 {
  "id": "L55_l_intelligence",
  "lesson": 55,
  "fr": "l'intelligence",
  "zh": "聰明才智",
  "note": "intelligent → -ence"
 },
 {
  "id": "L55_la_gentillesse",
  "lesson": 55,
  "fr": "la gentillesse",
  "zh": "親切",
  "note": "gentil → -esse"
 },
 {
  "id": "L55_la_souplesse",
  "lesson": 55,
  "fr": "la souplesse",
  "zh": "柔軟度",
  "note": "souple → -esse"
 },
 {
  "id": "L55_l_exactitude",
  "lesson": 55,
  "fr": "l'exactitude",
  "zh": "準確",
  "note": "exact → -itude"
 },
 {
  "id": "L55_la_solitude",
  "lesson": 55,
  "fr": "la solitude",
  "zh": "獨處、孤獨",
  "note": "seul → -itude"
 },
 {
  "id": "L55_la_concentration",
  "lesson": 55,
  "fr": "la concentration",
  "zh": "專注",
  "note": "concentré → -tion"
 },
 {
  "id": "L55_la_diplomatie",
  "lesson": 55,
  "fr": "la diplomatie",
  "zh": "外交",
  "note": "diplomate → -ie"
 },
 {
  "id": "L55_la_drôlerie",
  "lesson": 55,
  "fr": "la drôlerie",
  "zh": "好笑的怪事",
  "note": "drôle → -erie"
 },
 {
  "id": "L55_la_finesse",
  "lesson": 55,
  "fr": "la finesse",
  "zh": "細緻",
  "note": "fin → -esse"
 },
 {
  "id": "L55_dangereux",
  "lesson": 55,
  "fr": "dangereux",
  "zh": "危險的",
  "note": "le danger → -eux"
 },
 {
  "id": "L55_l_agglomération",
  "lesson": 55,
  "fr": "l'agglomération",
  "zh": "都會區",
  "note": "n.f.｜市區＋郊區"
 },
 {
  "id": "L55_l_aménagement_urbain",
  "lesson": 55,
  "fr": "l'aménagement urbain",
  "zh": "都市規劃",
  "note": "n.m.｜課本同一組詞：la disposition 配置（不是同義）"
 },
 {
  "id": "L55_l_espace_public",
  "lesson": 55,
  "fr": "l'espace public",
  "zh": "公共空間",
  "note": "n.m.｜≠ l'espace privé"
 },
 {
  "id": "L55_faire_construire",
  "lesson": 55,
  "fr": "faire construire",
  "zh": "請人蓋",
  "note": "v.｜"
 },
 {
  "id": "L55_le_terrain",
  "lesson": 55,
  "fr": "le terrain",
  "zh": "土地、建地",
  "note": "n.m.｜"
 },
 {
  "id": "L55_le_sens_de_l_orientation",
  "lesson": 55,
  "fr": "le sens de l'orientation",
  "zh": "方向感",
  "note": "n.m.｜老師打在截圖上"
 },
 {
  "id": "L55_une_orientation_plein_su",
  "lesson": 55,
  "fr": "une orientation plein sud",
  "zh": "朝南",
  "note": "n.f.｜房子座向"
 },
 {
  "id": "L55_en_moyenne",
  "lesson": 55,
  "fr": "en moyenne",
  "zh": "平均來說",
  "note": "loc.｜老師打在截圖上"
 },
 {
  "id": "L55_la_foule",
  "lesson": 55,
  "fr": "la foule",
  "zh": "人群",
  "note": "n.f.｜課本：＝le monde；老師：foule 人更多"
 },
 {
  "id": "L55_le_bouchon",
  "lesson": 55,
  "fr": "le bouchon",
  "zh": "塞車",
  "note": "n.m.｜＝l'embouteillage"
 },
 {
  "id": "L55_la_pollution_lumineuse",
  "lesson": 55,
  "fr": "la pollution lumineuse",
  "zh": "光害",
  "note": "n.f.｜sonore 噪音"
 },
 {
  "id": "L55_la_saleté",
  "lesson": 55,
  "fr": "la saleté",
  "zh": "髒亂",
  "note": "n.f.｜sale 髒"
 },
 {
  "id": "L55_le_tapage_nocturne",
  "lesson": 55,
  "fr": "le tapage nocturne",
  "zh": "夜間喧鬧",
  "note": "n.m.｜nocturne 夜間的"
 },
 {
  "id": "L55_le_marché_de_nuit",
  "lesson": 55,
  "fr": "le marché de nuit",
  "zh": "夜市",
  "note": "n.m.｜＝le marché nocturne"
 },
 {
  "id": "L55_la_crèche",
  "lesson": 55,
  "fr": "la crèche",
  "zh": "托嬰中心",
  "note": "n.f.｜"
 },
 {
  "id": "L55_le_cabinet_médical",
  "lesson": 55,
  "fr": "le cabinet médical",
  "zh": "診所",
  "note": "n.m.｜一位醫生的也叫 cabinet；牙醫診所＝le cabinet dentaire"
 },
 {
  "id": "L55_le_petit_commerce",
  "lesson": 55,
  "fr": "le petit commerce",
  "zh": "小商店",
  "note": "n.m.｜"
 },
 {
  "id": "L55_la_station_service",
  "lesson": 55,
  "fr": "la station-service",
  "zh": "加油站",
  "note": "n.f.｜"
 },
 {
  "id": "L55_l_aller_retour",
  "lesson": 55,
  "fr": "l'aller-retour",
  "zh": "來回票",
  "note": "n.m.｜l'aller simple 單程"
 },
 {
  "id": "L55_le_deux_roues",
  "lesson": 55,
  "fr": "le deux-roues",
  "zh": "兩輪車",
  "note": "n.m.｜機車、腳踏車"
 },
 {
  "id": "L55_le_transport_en_commun",
  "lesson": 55,
  "fr": "le transport en commun",
  "zh": "大眾運輸",
  "note": "n.m.｜"
 },
 {
  "id": "L55_le_conducteur",
  "lesson": 55,
  "fr": "le conducteur",
  "zh": "駕駛",
  "note": "n.m.｜la conductrice"
 },
 {
  "id": "L55_le_passager",
  "lesson": 55,
  "fr": "le passager",
  "zh": "乘客",
  "note": "n.m.｜la passagère"
 },
 {
  "id": "L55_le_cycliste",
  "lesson": 55,
  "fr": "le cycliste",
  "zh": "騎腳踏車的人",
  "note": "n.m.｜la cycliste"
 },
 {
  "id": "L55_l_autoroute",
  "lesson": 55,
  "fr": "l'autoroute",
  "zh": "高速公路",
  "note": "n.f.｜法國限速 130"
 },
 {
  "id": "L55_le_stationnement",
  "lesson": 55,
  "fr": "le stationnement",
  "zh": "停車",
  "note": "n.m.｜"
 },
 {
  "id": "L55_se_garer",
  "lesson": 55,
  "fr": "se garer",
  "zh": "停車",
  "note": "v.｜"
 },
 {
  "id": "L55_la_place_de_parking",
  "lesson": 55,
  "fr": "la place de parking",
  "zh": "停車位",
  "note": "n.f.｜"
 },
 {
  "id": "L55_la_rue_piétonne",
  "lesson": 55,
  "fr": "la rue piétonne",
  "zh": "行人徒步街",
  "note": "n.f.｜西門町"
 },
 {
  "id": "L55_la_piste_cyclable",
  "lesson": 55,
  "fr": "la piste cyclable",
  "zh": "自行車道",
  "note": "n.f.｜"
 },
 {
  "id": "L55_souterrain",
  "lesson": 55,
  "fr": "souterrain",
  "zh": "地下的",
  "note": "adj.｜課本寫 sous-terrain"
 },
 {
  "id": "L56_Grâce_à_nos_soins_en_six",
  "lesson": 56,
  "fr": "Grâce à nos soins, en six mois, elle allait déjà mieux.",
  "zh": "多虧我們的照顧，六個月內她就已經好多了。",
  "note": "⭐ p.86 第 19–20 行；grâce à＋好結果"
 },
 {
  "id": "L56_Nous_avons_dû_nous_arrêt",
  "lesson": 56,
  "fr": "Nous avons dû nous arrêter avant à cause d'une chute.",
  "zh": "因為一次跌倒，我們只好提早停下來。",
  "note": "⭐ p.86 第 26–28 行；à cause de＋壞結果"
 },
 {
  "id": "L56_On_part_où_tu_veux_du_mo",
  "lesson": 56,
  "fr": "On part où tu veux du moment qu'on est ensemble.",
  "zh": "只要我們在一起，你想去哪我們就去哪。",
  "note": "⭐ p.86 第 38–39 行；du moment que＝只要"
 },
 {
  "id": "L56_Demain_on_se_retrouve_au",
  "lesson": 56,
  "fr": "Demain, on se retrouve au marché de Noël.",
  "zh": "明天我們在聖誕市集碰面。",
  "note": "⭐ 🎙 老師打在截圖上；retrouver ≠ trouver"
 },
 {
  "id": "L56_Il_est_allé_à_l_ambassad",
  "lesson": 56,
  "fr": "Il est allé à l'ambassade mais, ce jour-là, c'était fermé.",
  "zh": "他去了大使館，但那天沒開。",
  "note": "⭐ p.89 練習 2e"
 },
 {
  "id": "L56_La_veille_du_1er_décembr",
  "lesson": 56,
  "fr": "La veille du 1er décembre, c'est le 30 novembre.",
  "zh": "12 月 1 日的前一天是 11 月 30 日。",
  "note": "🎙 老師解釋 la veille"
 },
 {
  "id": "L56_Le_lendemain_de_Noël_je",
  "lesson": 56,
  "fr": "Le lendemain de Noël, je vais à Paris.",
  "zh": "聖誕節隔天我要去巴黎。",
  "note": "🎙 老師：le lendemain 也能講未來"
 },
 {
  "id": "L56_Il_a_fallu_établir_notre",
  "lesson": 56,
  "fr": "Il a fallu établir notre itinéraire et se remettre en forme.",
  "zh": "我們得規劃路線，也得把體能練回來。",
  "note": "⭐ p.89 第 9–11 行（課本中間還有買裝備）"
 },
 {
  "id": "L56_Pour_faire_ce_voyage_nou",
  "lesson": 56,
  "fr": "Pour faire ce voyage, nous avons mis 15 000 euros de côté.",
  "zh": "為了這趟旅行，我們存了一萬五千歐。",
  "note": "⭐ p.89 第 12 行"
 },
 {
  "id": "L56_Il_nous_arrive_aussi_de",
  "lesson": 56,
  "fr": "Il nous arrive aussi de demander l'hospitalité.",
  "zh": "我們有時也會請人讓我們借住。",
  "note": "⭐ p.89 第 17–18 行"
 },
 {
  "id": "L56_Tous_les_cinq_du_mois_je",
  "lesson": 56,
  "fr": "Tous les cinq du mois, je reçois mon salaire.",
  "zh": "我每個月五號領薪水。",
  "note": "🎙 老師解釋 tous les … du mois"
 },
 {
  "id": "L56_On_passe_à_un_nouveau_ch",
  "lesson": 56,
  "fr": "On passe à un nouveau chapitre.",
  "zh": "我們進到新的一章。",
  "note": "🎙 開場"
 },
 {
  "id": "L56_Si_tu_penses_que_j_aime",
  "lesson": 56,
  "fr": "Si tu penses que j'aime faire du sport, tu as tort.",
  "zh": "如果你以為我喜歡運動，那你就錯了。",
  "note": "⭐ 🎙 老師解釋 avoir tort"
 },
 {
  "id": "L56_Tu_racontes_n_importe_qu",
  "lesson": 56,
  "fr": "Tu racontes n'importe quoi, tu as tort.",
  "zh": "你在胡說，你錯了。",
  "note": "🎙 raconter n'importe quoi＝胡說八道"
 },
 {
  "id": "L56_Tous_les_étés_je_partais",
  "lesson": 56,
  "fr": "Tous les étés, je partais avec mes grands-parents.",
  "zh": "每年夏天我都跟祖父母出去玩。",
  "note": "⭐ 🎙 每年的習慣 → imparfait"
 },
 {
  "id": "L56_Mes_grands_parents_adore",
  "lesson": 56,
  "fr": "Mes grands-parents adorent le camping-car.",
  "zh": "我祖父母超愛開露營車旅行。",
  "note": "🎙"
 },
 {
  "id": "L56_Est_ce_que_tu_trouves_ça",
  "lesson": 56,
  "fr": "Est-ce que tu trouves ça bien, ce qu'elle a fait pour mémé ?",
  "zh": "你覺得她為奶奶做的這件事好嗎？",
  "note": "🎙 ce que＝……的事"
 },
 {
  "id": "L56_Ta_fille_elle_est_à_la_c",
  "lesson": 56,
  "fr": "Ta fille, elle est à la crèche aujourd'hui ?",
  "zh": "你女兒今天在托嬰中心嗎？",
  "note": "🎙 la crèche＝托嬰，比幼兒園（l'école maternelle）更早"
 },
 {
  "id": "L56_Quand_j_étais_petit_à_la",
  "lesson": 56,
  "fr": "Quand j'étais petit, à la crèche, je mordais les gens.",
  "zh": "我小時候在托嬰中心會咬人。",
  "note": "🎙 mordre＝咬；小時候的習慣 → imparfait"
 },
 {
  "id": "L56_Est_ce_que_tu_as_déjà_do",
  "lesson": 56,
  "fr": "Est-ce que tu as déjà dormi sous une tente ?",
  "zh": "你睡過帳篷嗎？",
  "note": "🎙"
 },
 {
  "id": "L56_Oh_c_est_déjà_une_heure",
  "lesson": 56,
  "fr": "Oh, c'est déjà une heure ?",
  "zh": "喔，已經一點了？",
  "note": "🎙 下課前"
 },
 {
  "id": "L56_Quand_j_avais_10_ans_je",
  "lesson": 56,
  "fr": "Quand j'avais 10 ans, je voyageais avec mes parents.",
  "zh": "我 10 歲的時候會跟爸媽去旅行。",
  "note": "⭐ ❌ 一開始說 je voyage … quand je suis／j'ai 10 ans → 講過去的年紀和習慣都用 imparfait：j'avais、je voyageais（老師拼給你 A-V-A-I-S）"
 },
 {
  "id": "L56_en_route",
  "lesson": 56,
  "fr": "en route",
  "zh": "在路上、出發",
  "note": "loc.｜Je suis en route."
 },
 {
  "id": "L56_la_crème_de_la_crème",
  "lesson": 56,
  "fr": "la crème de la crème",
  "zh": "精英中的精英",
  "note": "loc.｜the best of the best"
 },
 {
  "id": "L56_une_drôle_d_histoire",
  "lesson": 56,
  "fr": "une drôle d'histoire",
  "zh": "一段特別的故事",
  "note": "n.f.｜老師：不是負面的怪"
 },
 {
  "id": "L56_un_Ehpad",
  "lesson": 56,
  "fr": "un Ehpad",
  "zh": "有醫療照護的養老院",
  "note": "n.m.｜⚠️ 逐字稿一處聽成 une，不確定"
 },
 {
  "id": "L56_enlever_quelqu_un",
  "lesson": 56,
  "fr": "enlever quelqu'un",
  "zh": "把人帶走、綁走",
  "note": "v.｜平常是綁架"
 },
 {
  "id": "L56_emmener_quelqu_un",
  "lesson": 56,
  "fr": "emmener quelqu'un",
  "zh": "帶某人去",
  "note": "v.｜Viens, je t'emmène !"
 },
 {
  "id": "L56_ramener_quelqu_un",
  "lesson": 56,
  "fr": "ramener quelqu'un",
  "zh": "把人帶回來",
  "note": "v.｜bring back"
 },
 {
  "id": "L56_voir_du_pays",
  "lesson": 56,
  "fr": "voir du pays",
  "zh": "到處走走看看",
  "note": "loc.｜"
 },
 {
  "id": "L56_parcourir",
  "lesson": 56,
  "fr": "parcourir",
  "zh": "走完一段路程",
  "note": "v.｜＝effectuer un trajet"
 },
 {
  "id": "L56_avoir_tort",
  "lesson": 56,
  "fr": "avoir tort",
  "zh": "錯了",
  "note": "loc.v.｜↔ avoir raison"
 },
 {
  "id": "L56_avoir_raison",
  "lesson": 56,
  "fr": "avoir raison",
  "zh": "對了",
  "note": "loc.v.｜用 avoir 不用 être"
 },
 {
  "id": "L56_complice",
  "lesson": 56,
  "fr": "complice",
  "zh": "很有默契、很要好",
  "note": "adj.｜比 proche 更多"
 },
 {
  "id": "L56_s_apprivoiser",
  "lesson": 56,
  "fr": "s'apprivoiser",
  "zh": "慢慢熟起來",
  "note": "v.｜本來是馴服動物"
 },
 {
  "id": "L56_s_entendre_avec_quelqu_u",
  "lesson": 56,
  "fr": "s'entendre avec quelqu'un",
  "zh": "跟某人處得來",
  "note": "v.｜entendre 聽到"
 },
 {
  "id": "L56_le_style_de_vie",
  "lesson": 56,
  "fr": "le style de vie",
  "zh": "生活方式",
  "note": "n.m.｜lifestyle"
 },
 {
  "id": "L56_les_soins",
  "lesson": 56,
  "fr": "les soins",
  "zh": "照顧",
  "note": "n.m.pl.｜這篇是家人的照顧；也可以是醫療護理（les soins dentaires）"
 },
 {
  "id": "L56_une_chute",
  "lesson": 56,
  "fr": "une chute",
  "zh": "跌倒",
  "note": "n.f.｜tomber 的名詞"
 },
 {
  "id": "L56_attraper_le_virus_du_voy",
  "lesson": 56,
  "fr": "attraper le virus du voyage",
  "zh": "愛上旅行",
  "note": "loc.｜attraper un virus 染上病毒"
 },
 {
  "id": "L56_du_moment_que",
  "lesson": 56,
  "fr": "du moment que",
  "zh": "只要",
  "note": "loc.conj.｜as long as"
 },
 {
  "id": "L56_tant_pis",
  "lesson": 56,
  "fr": "tant pis",
  "zh": "算了、沒辦法",
  "note": "loc.｜⚠️ 不是 tant pire"
 },
 {
  "id": "L56_tant_mieux",
  "lesson": 56,
  "fr": "tant mieux",
  "zh": "太好了",
  "note": "loc.｜"
 },
 {
  "id": "L56_émouvant",
  "lesson": 56,
  "fr": "émouvant",
  "zh": "感人的",
  "note": "adj.｜＝touchant"
 },
 {
  "id": "L56_réjouissant",
  "lesson": 56,
  "fr": "réjouissant",
  "zh": "令人開心的",
  "note": "adj.｜"
 },
 {
  "id": "L56_à_couper_le_souffle",
  "lesson": 56,
  "fr": "à couper le souffle",
  "zh": "美得令人屏息",
  "note": "loc.｜課本註：incroyables"
 },
 {
  "id": "L56_un_chemin_de_traverse",
  "lesson": 56,
  "fr": "un chemin de traverse",
  "zh": "捷徑、小路",
  "note": "n.m.｜課本註：plus courts"
 },
 {
  "id": "L56_une_mine_d_or",
  "lesson": 56,
  "fr": "une mine d'or",
  "zh": "金礦",
  "note": "n.f.｜像金瓜石"
 },
 {
  "id": "L56_revivre",
  "lesson": 56,
  "fr": "revivre",
  "zh": "重新活過來",
  "note": "v.｜Mémé revit."
 },
 {
  "id": "L56_un_périple",
  "lesson": 56,
  "fr": "un périple",
  "zh": "長途旅程",
  "note": "n.m.｜"
 },
 {
  "id": "L56_réserver_des_surprises",
  "lesson": 56,
  "fr": "réserver des surprises",
  "zh": "會帶來驚喜",
  "note": "loc.｜réserver 本來是訂位"
 },
 {
  "id": "L56_ravi_de",
  "lesson": 56,
  "fr": "ravi de",
  "zh": "很高興",
  "note": "adj.｜La mamie est ravie."
 },
 {
  "id": "L56_Elle_n_avait_jamais_beau",
  "lesson": 56,
  "fr": "Elle n'avait jamais beaucoup voyagé.",
  "zh": "她以前沒怎麼旅行過。",
  "note": "plus-que-parfait：更早"
 },
 {
  "id": "L56_Elle_a_compris_pourquoi",
  "lesson": 56,
  "fr": "Elle a compris pourquoi.",
  "zh": "她懂了為什麼。",
  "note": "passé composé：發生的事"
 },
 {
  "id": "L56_J_aimais_tant_cela",
  "lesson": 56,
  "fr": "J'aimais tant cela.",
  "zh": "我那麼喜歡這件事。",
  "note": "imparfait：狀態、背景"
 },
 {
  "id": "L56_j_avais_voyagé",
  "lesson": 56,
  "fr": "j'avais voyagé",
  "zh": "我（之前）旅行過",
  "note": "avoir 動詞"
 },
 {
  "id": "L56_j_étais_allé",
  "lesson": 56,
  "fr": "j'étais allé",
  "zh": "我（之前）去過",
  "note": "être 動詞，要配合"
 },
 {
  "id": "L56_je_m_étais_préparé",
  "lesson": 56,
  "fr": "je m'étais préparé",
  "zh": "我（之前）準備好了",
  "note": "反身動詞用 être"
 },
 {
  "id": "L56_la_veille",
  "lesson": 56,
  "fr": "la veille",
  "zh": "前一天",
  "note": "以現在為準＝hier"
 },
 {
  "id": "L56_ce_jour_là",
  "lesson": 56,
  "fr": "ce jour-là",
  "zh": "那一天",
  "note": "以現在為準＝aujourd'hui"
 },
 {
  "id": "L56_le_lendemain",
  "lesson": 56,
  "fr": "le lendemain",
  "zh": "隔天",
  "note": "以現在為準＝demain"
 },
 {
  "id": "L56_le_surlendemain",
  "lesson": 56,
  "fr": "le surlendemain",
  "zh": "再隔一天",
  "note": "以現在為準＝après-demain（老師補的）"
 },
 {
  "id": "L56_la_semaine_précédente",
  "lesson": 56,
  "fr": "la semaine précédente",
  "zh": "前一週",
  "note": "以現在為準＝la semaine dernière"
 },
 {
  "id": "L56_la_semaine_d_avant",
  "lesson": 56,
  "fr": "la semaine d'avant",
  "zh": "前一週",
  "note": "以現在為準＝la semaine dernière"
 },
 {
  "id": "L56_cette_semaine_là",
  "lesson": 56,
  "fr": "cette semaine-là",
  "zh": "那一週",
  "note": "以現在為準＝cette semaine"
 },
 {
  "id": "L56_la_semaine_suivante",
  "lesson": 56,
  "fr": "la semaine suivante",
  "zh": "下一週",
  "note": "以現在為準＝la semaine prochaine"
 },
 {
  "id": "L56_la_semaine_d_après",
  "lesson": 56,
  "fr": "la semaine d'après",
  "zh": "下一週",
  "note": "以現在為準＝la semaine prochaine"
 },
 {
  "id": "L56_le_mois_précédent",
  "lesson": 56,
  "fr": "le mois précédent",
  "zh": "前一個月",
  "note": "以現在為準＝le mois dernier"
 },
 {
  "id": "L56_le_mois_suivant",
  "lesson": 56,
  "fr": "le mois suivant",
  "zh": "下一個月",
  "note": "以現在為準＝le mois prochain"
 },
 {
  "id": "L56_l_année_précédente",
  "lesson": 56,
  "fr": "l'année précédente",
  "zh": "前一年",
  "note": "以現在為準＝l'année dernière"
 },
 {
  "id": "L56_le_boulot",
  "lesson": 56,
  "fr": "le boulot",
  "zh": "工作（口語）",
  "note": "n.m.｜＝le travail"
 },
 {
  "id": "L56_tomber_amoureux_de",
  "lesson": 56,
  "fr": "tomber amoureux de",
  "zh": "愛上",
  "note": "v.｜de la marche"
 },
 {
  "id": "L56_arrêter_son_choix_sur",
  "lesson": 56,
  "fr": "arrêter son choix sur",
  "zh": "選定",
  "note": "v.｜"
 },
 {
  "id": "L56_la_destination_finale",
  "lesson": 56,
  "fr": "la destination finale",
  "zh": "最終目的地",
  "note": "n.f.｜"
 },
 {
  "id": "L56_le_grand_départ",
  "lesson": 56,
  "fr": "le grand départ",
  "zh": "正式出發那天",
  "note": "n.m.｜老師：像 D-day"
 },
 {
  "id": "L56_établir_un_itinéraire",
  "lesson": 56,
  "fr": "établir un itinéraire",
  "zh": "規劃路線",
  "note": "v.｜"
 },
 {
  "id": "L56_le_duvet",
  "lesson": 56,
  "fr": "le duvet",
  "zh": "睡袋",
  "note": "n.m.｜tente, duvet, matelas"
 },
 {
  "id": "L56_le_matelas",
  "lesson": 56,
  "fr": "le matelas",
  "zh": "床墊",
  "note": "n.m.｜"
 },
 {
  "id": "L56_se_remettre_en_forme",
  "lesson": 56,
  "fr": "se remettre en forme",
  "zh": "把體能練回來",
  "note": "v.｜être en forme"
 },
 {
  "id": "L56_prévenir_le_risque_de_bl",
  "lesson": 56,
  "fr": "prévenir le risque de blessures",
  "zh": "預防受傷",
  "note": "v.｜une blessure 傷"
 },
 {
  "id": "L56_mettre_de_côté",
  "lesson": 56,
  "fr": "mettre de côté",
  "zh": "存（錢）",
  "note": "v.｜15 000 euros"
 },
 {
  "id": "L56_un_tiers",
  "lesson": 56,
  "fr": "un tiers",
  "zh": "三分之一",
  "note": "n.m.｜un quart 四分之一"
 },
 {
  "id": "L56_voyager_en_bivouac",
  "lesson": 56,
  "fr": "voyager en bivouac",
  "zh": "野外露營過夜",
  "note": "v.｜不住旅館"
 },
 {
  "id": "L56_au_jour_le_jour",
  "lesson": 56,
  "fr": "au jour le jour",
  "zh": "每天日常",
  "note": "loc.｜day to day"
 },
 {
  "id": "L56_tous_les_36_du_mois",
  "lesson": 56,
  "fr": "tous les 36 du mois",
  "zh": "極少、幾乎不會",
  "note": "loc.｜très rarement"
 },
 {
  "id": "L56_tous_les_cinq_du_mois",
  "lesson": 56,
  "fr": "tous les cinq du mois",
  "zh": "每月五號",
  "note": "loc.｜真的日期"
 },
 {
  "id": "L56_une_pension",
  "lesson": 56,
  "fr": "une pension",
  "zh": "民宿、家庭式小旅館",
  "note": "n.f.｜比 hôtel 小、常含餐；老師講成住別人家"
 },
 {
  "id": "L56_demander_l_hospitalité",
  "lesson": 56,
  "fr": "demander l'hospitalité",
  "zh": "請人讓你借住",
  "note": "v.｜免費"
 },
 {
  "id": "L56_il_nous_arrive_de",
  "lesson": 56,
  "fr": "il nous arrive de",
  "zh": "我們有時候會",
  "note": "loc.｜arriver＝發生"
 },
 {
  "id": "L56_les_inondations",
  "lesson": 56,
  "fr": "les inondations",
  "zh": "水災",
  "note": "n.f.pl.｜"
 },
 {
  "id": "L56_jusqu_ici",
  "lesson": 56,
  "fr": "jusqu'ici",
  "zh": "到目前為止",
  "note": "adv.｜"
 },
 {
  "id": "L56_rejoindre_Istanbul",
  "lesson": 56,
  "fr": "rejoindre Istanbul",
  "zh": "到達伊斯坦堡",
  "note": "v.｜"
 },
 {
  "id": "L56_le_mois_d_avant",
  "lesson": 56,
  "fr": "le mois d'avant",
  "zh": "前一個月",
  "note": "以現在為準＝le mois dernier"
 },
 {
  "id": "L56_le_mois_d_après",
  "lesson": 56,
  "fr": "le mois d'après",
  "zh": "下一個月",
  "note": "以現在為準＝le mois prochain"
 },
 {
  "id": "L57_Alors_j_ai_dû_réserver_l",
  "lesson": 57,
  "fr": "Alors, j'ai dû réserver les billets d'avion.",
  "zh": "所以我只好重新訂機票。",
  "note": "⭐ 老師：les billets du vol → les billets d'avion（機票）或 les vols（班機）；⛔ 法文不說「班機票」"
 },
 {
  "id": "L57_Ça_m_a_pris_deux_heures",
  "lesson": 57,
  "fr": "Ça m'a pris deux heures pour les acheter.",
  "zh": "我花了兩個小時才買到。",
  "note": "⭐ 老師：ce a pris → ça a pris，更好是 ça m'a pris（是你在訂票：花了「我」的時間）；acheter ça → les acheter"
 },
 {
  "id": "L57_C_est_une_expérience_que",
  "lesson": 57,
  "fr": "C'est une expérience que je n'oublierai pas !",
  "zh": "這是一段我不會忘記的經歷！",
  "note": "⭐ 老師：mémorable 通常是正面的（美好的回憶），這次是很慘的經驗；用 que je n'oublierai pas（futur simple 否定）"
 },
 {
  "id": "L57_Alors_pourquoi_partir_lo",
  "lesson": 57,
  "fr": "Alors pourquoi partir loin quand l'aventure est partout ?",
  "zh": "冒險到處都有，那何必跑那麼遠？",
  "note": "⭐ p.92 第 3–4 行；loin、partout 都是副詞"
 },
 {
  "id": "L57_Prenons_le_temps_de_rega",
  "lesson": 57,
  "fr": "Prenons le temps de regarder autour de nous.",
  "zh": "花點時間看看我們周圍吧。",
  "note": "⭐ p.92 第 31–32 行"
 },
 {
  "id": "L57_On_passe_à_travers_le_dé",
  "lesson": 57,
  "fr": "On passe à travers le désert.",
  "zh": "我們穿越沙漠。",
  "note": "⭐ p.94 暖身 b"
 },
 {
  "id": "L57_Le_matin_je_me_baladais",
  "lesson": 57,
  "fr": "Le matin, je me baladais souvent le long du fleuve.",
  "zh": "以前早上我常沿著河邊散步。",
  "note": "⭐ p.94 練習 3d；le fleuve 陽性 → du"
 },
 {
  "id": "L57_Il_suffit_d_aller_ailleu",
  "lesson": 57,
  "fr": "Il suffit d'aller ailleurs pour se sentir dépaysé.",
  "zh": "只要去別的地方，就會有身在異地的感覺。",
  "note": "⭐ p.94 練習 3e"
 },
 {
  "id": "L57_Au_quotidien_on_devrait",
  "lesson": 57,
  "fr": "Au quotidien, on devrait regarder davantage autour de nous.",
  "zh": "日常生活中，我們應該多看看周圍。",
  "note": "⭐ p.94 練習 3f"
 },
 {
  "id": "L57_Comme_chacun_sait_s_envo",
  "lesson": 57,
  "fr": "Comme chacun sait, s'envoler dans l'espace coûte cher.",
  "zh": "大家都知道，上太空很貴。",
  "note": "⭐ p.95；Comme chacun sait＝眾所皆知"
 },
 {
  "id": "L57_Nous_avons_exploré_ce_qu",
  "lesson": 57,
  "fr": "Nous avons exploré ce quartier de long en large.",
  "zh": "我們把這一區從頭到尾都走遍了。",
  "note": "⭐ p.96 練習 5b（答案我補的）"
 },
 {
  "id": "L57_J_ai_vu_ce_que_tu_as_écr",
  "lesson": 57,
  "fr": "J'ai vu ce que tu as écrit, c'est très très bien.",
  "zh": "我看了你寫的，非常好。",
  "note": "🎙 開場；ce que＝……的東西"
 },
 {
  "id": "L57_Il_faut_arrêter_son_choi",
  "lesson": 57,
  "fr": "Il faut arrêter son choix sur une chose.",
  "zh": "要把選擇定在一個上面。",
  "note": "🎙"
 },
 {
  "id": "L57_Je_n_ai_toujours_pas_éta",
  "lesson": 57,
  "fr": "Je n'ai toujours pas établi l'itinéraire pour Paris.",
  "zh": "我到現在還沒排好巴黎的行程。",
  "note": "⭐ 🎙 ne … toujours pas＝到現在還沒"
 },
 {
  "id": "L57_Il_faut_que_j_établisse",
  "lesson": 57,
  "fr": "Il faut que j'établisse l'itinéraire.",
  "zh": "我得排好行程。",
  "note": "🎙 il faut que＋虛擬式（établir → que j'établisse）"
 },
 {
  "id": "L57_Pour_mon_voyage_je_privi",
  "lesson": 57,
  "fr": "Pour mon voyage, je privilégie le confort.",
  "zh": "旅行時我最重視舒適。",
  "note": "⭐ 🎙 le confort"
 },
 {
  "id": "L57_Quand_je_voyage_je_privi",
  "lesson": 57,
  "fr": "Quand je voyage, je privilégie la nourriture.",
  "zh": "我旅行時最重視吃的。",
  "note": "🎙 老師示範你可以怎麼說"
 },
 {
  "id": "L57_On_est_privilégiés_d_êtr",
  "lesson": 57,
  "fr": "On est privilégiés d'être nés à Taïwan.",
  "zh": "我們生在台灣是很幸運的。",
  "note": "🎙 être privilégié de＋原形"
 },
 {
  "id": "L57_J_ai_parcouru_100_kilomè",
  "lesson": 57,
  "fr": "J'ai parcouru 100 kilomètres pour venir te voir.",
  "zh": "我跑了一百公里來看你。",
  "note": "⭐ 🎙 parcourir 不一定是跑步"
 },
 {
  "id": "L57_On_a_traversé_toute_l_It",
  "lesson": 57,
  "fr": "On a traversé toute l'Italie en voiture.",
  "zh": "我們開車穿過整個義大利。",
  "note": "⭐ 🎙 小時候從法國開車去希臘（逐字稿聽成 Croissy）"
 },
 {
  "id": "L57_Mon_premier_voyage_au_Ja",
  "lesson": 57,
  "fr": "Mon premier voyage au Japon m'a donné le goût de ce pays.",
  "zh": "我第一次去日本，就愛上了這個國家。",
  "note": "⭐ 🎙 ⚠️ 逐字稿是 en Japon；le Japon 陽性 → au Japon"
 },
 {
  "id": "L57_Je_serai_marqué_à_jamais",
  "lesson": 57,
  "fr": "Je serai marqué à jamais par cette expérience.",
  "zh": "這次經驗會永遠留在我心裡。",
  "note": "⭐ 🎙 老師：你的作文也可以這樣結尾"
 },
 {
  "id": "L57_Oui_mais_c_est_un_moment",
  "lesson": 57,
  "fr": "Oui, mais c'est un moment d'exception.",
  "zh": "對啊，但這是很特別的時刻。",
  "note": "🎙 老師女友傳來一人八千台幣的巴黎早午餐"
 },
 {
  "id": "L57_Est_ce_que_tu_es_déjà_to",
  "lesson": 57,
  "fr": "Est-ce que tu es déjà tombé amoureux d'un lieu ?",
  "zh": "你有沒有愛上過一個地方？",
  "note": "🎙"
 },
 {
  "id": "L57_Le_train_pollue_beaucoup",
  "lesson": 57,
  "fr": "Le train pollue beaucoup moins.",
  "zh": "火車的污染少很多。",
  "note": "🎙 老師先說 plus 又改成 moins"
 },
 {
  "id": "L57_Au_lieu_d_aller_en_Grèce",
  "lesson": 57,
  "fr": "Au lieu d'aller en Grèce, ils vont à Paris.",
  "zh": "他們不去希臘，改去巴黎。",
  "note": "⭐ 🎙 au lieu de＋原形＝不…而改…"
 },
 {
  "id": "L57_Qu_est_ce_que_tu_as_réal",
  "lesson": 57,
  "fr": "Qu'est-ce que tu as réalisé en 2026 ?",
  "zh": "你 2026 年完成了哪些事？",
  "note": "🎙 réaliser＝完成"
 },
 {
  "id": "L57_Au_bout_de_la_rue_il_y_a",
  "lesson": 57,
  "fr": "Au bout de la rue, il y a la boulangerie.",
  "zh": "街的盡頭有一家麵包店。",
  "note": "🎙"
 },
 {
  "id": "L57_Ailleurs_ce_n_est_pas_me",
  "lesson": 57,
  "fr": "Ailleurs, ce n'est pas meilleur.",
  "zh": "別的地方也沒有比較好。",
  "note": "🎙 法國觀光宣傳的說法"
 },
 {
  "id": "L57_Ils_sont_déjà_venus_ici",
  "lesson": 57,
  "fr": "Ils sont déjà venus ici.",
  "zh": "他們已經來過這裡了。",
  "note": "⭐ 🎙 在這裡說「來」：venir ici，⛔ 不說 aller ici"
 },
 {
  "id": "L57_J_arrive_tout_de_suite",
  "lesson": 57,
  "fr": "J'arrive tout de suite.",
  "zh": "我馬上到。",
  "note": "🎙"
 },
 {
  "id": "L57_Le_plus_long_fleuve_au_m",
  "lesson": 57,
  "fr": "Le plus long fleuve au monde, c'est le Nil.",
  "zh": "世界上最長的河是尼羅河。",
  "note": "🎙 le plus long … au monde／du monde 都可以"
 },
 {
  "id": "L57_C_est_au_coin_de_la_rue",
  "lesson": 57,
  "fr": "C'est au coin de la rue, ce n'est pas très loin.",
  "zh": "就在附近，不遠。",
  "note": "⭐ 🎙 口語常說 c'est pas très loin"
 },
 {
  "id": "L57_Je_connais_cet_endroit_d",
  "lesson": 57,
  "fr": "Je connais cet endroit de long en large.",
  "zh": "這個地方我熟透了。",
  "note": "⭐ 🎙"
 },
 {
  "id": "L57_En_général_les_maisons_s",
  "lesson": 57,
  "fr": "En général, les maisons sur les hauteurs sont très chères.",
  "zh": "一般來說，高處的房子都很貴。",
  "note": "🎙"
 },
 {
  "id": "L57_Est_ce_que_tu_as_le_vert",
  "lesson": 57,
  "fr": "Est-ce que tu as le vertige ?",
  "zh": "你懼高嗎？",
  "note": "🎙"
 },
 {
  "id": "L57_C_était_le_premier_voyag",
  "lesson": 57,
  "fr": "C'était le premier voyage de ma fille.",
  "zh": "那是我女兒第一次旅行。",
  "note": "⭐ ❌ 作文寫 le première voyage → un voyage 是陽性：le premier"
 },
 {
  "id": "L57_L_odyssée_c_est_un_long",
  "lesson": 57,
  "fr": "L'odyssée, c'est un long voyage.",
  "zh": "odyssée 就是一趟很長的旅程。",
  "note": "⭐ ❌ 當堂說 une longue voyage → 一樣是 un voyage 陽性：un long voyage"
 },
 {
  "id": "L57_Cinq_minutes_après_elle",
  "lesson": 57,
  "fr": "Cinq minutes après, elle a encore vomi.",
  "zh": "五分鐘後她又吐了。",
  "note": "⭐ ❌ 作文寫 après 5 min → 講過去的「幾分鐘後」說 cinq minutes après；dans cinq minutes 是從現在算的「五分鐘後」（未來）"
 },
 {
  "id": "L57_On_est_allés_voir_le_méd",
  "lesson": 57,
  "fr": "On est allés voir le médecin.",
  "zh": "我們去看了醫生。",
  "note": "⭐ ❌ 作文寫 on a visité le médecin → 看醫生是 aller voir le médecin；visiter 是參觀景點"
 },
 {
  "id": "L57_Elle_nous_a_dit_qu_on_po",
  "lesson": 57,
  "fr": "Elle nous a dit qu'on pourrait voyager le lendemain.",
  "zh": "醫生說我們隔天就可以飛了。",
  "note": "⭐ ❌ 作文寫 qu'on a pu voyager → 醫生說的是之後的事，⛔ 不能用 a pu；老師給 on pourra／on va pouvoir，前面是過去的 elle nous a dit，書面寫 on pourrait"
 },
 {
  "id": "L57_acheter_le_matériel",
  "lesson": 57,
  "fr": "acheter le matériel",
  "zh": "買裝備",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_choisir_la_destination",
  "lesson": 57,
  "fr": "choisir la destination",
  "zh": "選目的地",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_établir_l_itinéraire",
  "lesson": 57,
  "fr": "établir l'itinéraire",
  "zh": "排好行程",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_mettre_de_l_argent_de_cô",
  "lesson": 57,
  "fr": "mettre de l'argent de côté",
  "zh": "存錢",
  "note": "loc.v.｜⛔ 不是 sauver de l'argent"
 },
 {
  "id": "L57_être_privilégié",
  "lesson": 57,
  "fr": "être privilégié",
  "zh": "出身好、很幸運",
  "note": "loc.｜"
 },
 {
  "id": "L57_être_en_chemin",
  "lesson": 57,
  "fr": "être en chemin",
  "zh": "在路上了",
  "note": "loc.｜遲到時的說法"
 },
 {
  "id": "L57_faire_le_tour_d_une_vill",
  "lesson": 57,
  "fr": "faire le tour d'une ville",
  "zh": "把城市繞一圈",
  "note": "loc.v.｜回到起點"
 },
 {
  "id": "L57_traverser_un_pays",
  "lesson": 57,
  "fr": "traverser un pays",
  "zh": "穿越一個國家",
  "note": "v.｜這邊到那邊"
 },
 {
  "id": "L57_faire_un_bivouac",
  "lesson": 57,
  "fr": "faire un bivouac",
  "zh": "野外露宿",
  "note": "loc.v.｜＝bivouaquer"
 },
 {
  "id": "L57_faire_un_circuit",
  "lesson": 57,
  "fr": "faire un circuit",
  "zh": "走一條旅遊路線",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_faire_un_périple",
  "lesson": 57,
  "fr": "faire un périple",
  "zh": "長途旅行",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_être_sur_les_routes",
  "lesson": 57,
  "fr": "être sur les routes",
  "zh": "在旅途上",
  "note": "loc.｜＝être sur les chemins"
 },
 {
  "id": "L57_prendre_un_raccourci",
  "lesson": 57,
  "fr": "prendre un raccourci",
  "zh": "走捷徑",
  "note": "loc.v.｜老師打在截圖上"
 },
 {
  "id": "L57_le_dépaysement",
  "lesson": 57,
  "fr": "le dépaysement",
  "zh": "身在異地的新鮮感",
  "note": "n.m.｜⛔ 不是想家"
 },
 {
  "id": "L57_se_comporter",
  "lesson": 57,
  "fr": "se comporter",
  "zh": "舉止、表現",
  "note": "v.｜to behave"
 },
 {
  "id": "L57_être_marqué_par",
  "lesson": 57,
  "fr": "être marqué par",
  "zh": "被深深影響",
  "note": "loc.｜忘不了"
 },
 {
  "id": "L57_le_moment_d_exception",
  "lesson": 57,
  "fr": "le moment d'exception",
  "zh": "非常特別的時刻",
  "note": "n.m.｜exceptionnel"
 },
 {
  "id": "L57_le_souvenir_de_voyage",
  "lesson": 57,
  "fr": "le souvenir de voyage",
  "zh": "旅行回憶、紀念品",
  "note": "n.m.｜se souvenir 記得"
 },
 {
  "id": "L57_vivre_une_aventure",
  "lesson": 57,
  "fr": "vivre une aventure",
  "zh": "經歷一場冒險",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_donner_le_goût_de",
  "lesson": 57,
  "fr": "donner le goût de",
  "zh": "讓人愛上",
  "note": "loc.v.｜donner le goût de voyager"
 },
 {
  "id": "L57_tomber_amoureux_d_un_lie",
  "lesson": 57,
  "fr": "tomber amoureux d'un lieu",
  "zh": "愛上一個地方",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_l_odyssée",
  "lesson": 57,
  "fr": "l'odyssée",
  "zh": "長途冒險旅程",
  "note": "n.f.｜荷馬史詩"
 },
 {
  "id": "L57_le_tourisme_de_masse",
  "lesson": 57,
  "fr": "le tourisme de masse",
  "zh": "大眾觀光",
  "note": "n.m.｜人擠人"
 },
 {
  "id": "L57_une_alternative",
  "lesson": 57,
  "fr": "une alternative",
  "zh": "另一種選擇",
  "note": "n.f.｜"
 },
 {
  "id": "L57_à_deux_pas_de_chez_soi",
  "lesson": 57,
  "fr": "à deux pas de chez soi",
  "zh": "離家很近",
  "note": "loc.｜"
 },
 {
  "id": "L57_être_dépaysé",
  "lesson": 57,
  "fr": "être dépaysé",
  "zh": "覺得身在異地",
  "note": "loc.｜le dépaysement"
 },
 {
  "id": "L57_s_émerveiller_de",
  "lesson": 57,
  "fr": "s'émerveiller de",
  "zh": "對…驚嘆",
  "note": "v.｜"
 },
 {
  "id": "L57_une_merveille",
  "lesson": 57,
  "fr": "une merveille",
  "zh": "奇景、很美的東西",
  "note": "n.f.｜"
 },
 {
  "id": "L57_franchir_des_barrières",
  "lesson": 57,
  "fr": "franchir des barrières",
  "zh": "跨越障礙",
  "note": "loc.v.｜＝dépasser"
 },
 {
  "id": "L57_hors_des_sentiers_battus",
  "lesson": 57,
  "fr": "hors des sentiers battus",
  "zh": "不走老路",
  "note": "loc.｜sentier 小徑"
 },
 {
  "id": "L57_la_terre_battue",
  "lesson": 57,
  "fr": "la terre battue",
  "zh": "紅土（網球場）",
  "note": "n.f.｜battu 被踩實"
 },
 {
  "id": "L57_au_bout_du_monde",
  "lesson": 57,
  "fr": "au bout du monde",
  "zh": "天涯海角",
  "note": "loc.｜很遠的地方"
 },
 {
  "id": "L57_saturé_de_touristes",
  "lesson": 57,
  "fr": "saturé de touristes",
  "zh": "擠滿觀光客",
  "note": "adj.｜"
 },
 {
  "id": "L57_méconnu",
  "lesson": 57,
  "fr": "méconnu",
  "zh": "鮮為人知的",
  "note": "adj.｜un acteur méconnu"
 },
 {
  "id": "L57_la_carte_routière",
  "lesson": 57,
  "fr": "la carte routière",
  "zh": "公路地圖",
  "note": "n.f.｜"
 },
 {
  "id": "L57_des_frissons",
  "lesson": 57,
  "fr": "des frissons",
  "zh": "雞皮疙瘩般的刺激感",
  "note": "n.m.pl.｜avoir des frissons"
 },
 {
  "id": "L57_en_quête_de",
  "lesson": 57,
  "fr": "en quête de",
  "zh": "在尋找",
  "note": "loc.｜"
 },
 {
  "id": "L57_à_leur_porte",
  "lesson": 57,
  "fr": "à leur porte",
  "zh": "就在家門口",
  "note": "loc.｜"
 },
 {
  "id": "L57_se_rendre_quelque_part",
  "lesson": 57,
  "fr": "se rendre quelque part",
  "zh": "前往某地",
  "note": "v.｜老師打在截圖上"
 },
 {
  "id": "L57_se_rendre",
  "lesson": 57,
  "fr": "se rendre",
  "zh": "投降、自首",
  "note": "v.｜Je me rends."
 },
 {
  "id": "L57_réaliser",
  "lesson": 57,
  "fr": "réaliser",
  "zh": "完成、做到",
  "note": "v.｜⚠️ 不是英文 realize"
 },
 {
  "id": "L57_un_panneau_solaire",
  "lesson": 57,
  "fr": "un panneau solaire",
  "zh": "太陽能板",
  "note": "n.m.｜"
 },
 {
  "id": "L57_à_l_arrière_de",
  "lesson": 57,
  "fr": "à l'arrière de",
  "zh": "在…的後面",
  "note": "loc.prép.｜↔ à l'avant de"
 },
 {
  "id": "L57_Bébé_à_bord",
  "lesson": 57,
  "fr": "Bébé à bord",
  "zh": "車內有嬰兒",
  "note": "loc.｜à bord 在車上"
 },
 {
  "id": "L57_Ils_ont_très_envie_d_all",
  "lesson": 57,
  "fr": "Ils ont très envie d'aller à la mer.",
  "zh": "他們很想去海邊。",
  "note": "介系詞＋名詞"
 },
 {
  "id": "L57_Il_est_interdit_de_prend",
  "lesson": 57,
  "fr": "Il est interdit de prendre des photos dans le musée.",
  "zh": "博物館裡禁止拍照。",
  "note": "介系詞＋名詞"
 },
 {
  "id": "L57_Nous_avons_fait_du_vélo",
  "lesson": 57,
  "fr": "Nous avons fait du vélo le long de la Loire.",
  "zh": "我們沿著羅亞爾河騎腳踏車。",
  "note": "介系詞＋名詞"
 },
 {
  "id": "L57_Pars_devant_je_te_rejoin",
  "lesson": 57,
  "fr": "Pars devant, je te rejoins !",
  "zh": "你先走，我等等跟上！",
  "note": "副詞跟著動詞"
 },
 {
  "id": "L57_Je_vais_dehors_il_fait_t",
  "lesson": 57,
  "fr": "Je vais dehors, il fait trop chaud.",
  "zh": "我去外面，太熱了。",
  "note": "副詞跟著動詞"
 },
 {
  "id": "L57_Vous_ne_pourrez_pas_alle",
  "lesson": 57,
  "fr": "Vous ne pourrez pas aller loin.",
  "zh": "您走不遠的。",
  "note": "副詞跟著動詞"
 },
 {
  "id": "L57_loin_de",
  "lesson": 57,
  "fr": "loin de",
  "zh": "離…很遠",
  "note": "loin"
 },
 {
  "id": "L57_hors_de",
  "lesson": 57,
  "fr": "hors de",
  "zh": "在…外面",
  "note": "dehors"
 },
 {
  "id": "L57_au_bout_de",
  "lesson": 57,
  "fr": "au bout de",
  "zh": "在…的盡頭",
  "note": "au bout"
 },
 {
  "id": "L57_autour_de",
  "lesson": 57,
  "fr": "autour de",
  "zh": "在…周圍",
  "note": "autour"
 },
 {
  "id": "L57_à_côté_de",
  "lesson": 57,
  "fr": "à côté de",
  "zh": "在…旁邊",
  "note": "à côté"
 },
 {
  "id": "L57_au_coin_de",
  "lesson": 57,
  "fr": "au coin de",
  "zh": "在…的轉角",
  "note": "—"
 },
 {
  "id": "L57_sur_l_avant_de",
  "lesson": 57,
  "fr": "sur l'avant de",
  "zh": "在…的前面那一面",
  "note": "—"
 },
 {
  "id": "L57_nulle_part",
  "lesson": 57,
  "fr": "nulle part",
  "zh": "哪裡都沒有",
  "note": "（副詞，配 ne）"
 },
 {
  "id": "L57_là_haut",
  "lesson": 57,
  "fr": "là-haut",
  "zh": "在上面那裡",
  "note": "（副詞）"
 },
 {
  "id": "L57_le_ferroviaire",
  "lesson": 57,
  "fr": "le ferroviaire",
  "zh": "鐵路運輸",
  "note": "n.m.｜le fer 鐵"
 },
 {
  "id": "L57_pédaler",
  "lesson": 57,
  "fr": "pédaler",
  "zh": "踩腳踏車",
  "note": "v.｜les pédales"
 },
 {
  "id": "L57_rouler_toute_la_nuit",
  "lesson": 57,
  "fr": "rouler toute la nuit",
  "zh": "開一整夜的車",
  "note": "loc.v.｜les roues 輪子"
 },
 {
  "id": "L57_le_train_de_nuit",
  "lesson": 57,
  "fr": "le train de nuit",
  "zh": "夜車",
  "note": "n.m.｜"
 },
 {
  "id": "L57_la_correspondance",
  "lesson": 57,
  "fr": "la correspondance",
  "zh": "轉乘、轉機",
  "note": "n.f.｜↔ un vol direct"
 },
 {
  "id": "L57_le_trajet",
  "lesson": 57,
  "fr": "le trajet",
  "zh": "路程、路線",
  "note": "n.m.｜A 到 B"
 },
 {
  "id": "L57_la_voiture_couchette",
  "lesson": 57,
  "fr": "la voiture couchette",
  "zh": "臥鋪車廂",
  "note": "n.f.｜在火車上"
 },
 {
  "id": "L57_le_vélo_solaire",
  "lesson": 57,
  "fr": "le vélo solaire",
  "zh": "太陽能腳踏車",
  "note": "n.m.｜"
 },
 {
  "id": "L57_le_TGV",
  "lesson": 57,
  "fr": "le TGV",
  "zh": "法國高鐵",
  "note": "n.m.｜"
 },
 {
  "id": "L57_une_fusée",
  "lesson": 57,
  "fr": "une fusée",
  "zh": "火箭",
  "note": "n.f.｜"
 },
 {
  "id": "L57_s_envoler",
  "lesson": 57,
  "fr": "s'envoler",
  "zh": "飛走、飛上天",
  "note": "v.｜也可比喻"
 },
 {
  "id": "L57_la_ligne_aérienne",
  "lesson": 57,
  "fr": "la ligne aérienne",
  "zh": "航線",
  "note": "n.f.｜"
 },
 {
  "id": "L57_la_nacelle",
  "lesson": 57,
  "fr": "la nacelle",
  "zh": "吊籃、吊掛平台",
  "note": "n.f.｜熱氣球下面那個"
 },
 {
  "id": "L57_naviguer",
  "lesson": 57,
  "fr": "naviguer",
  "zh": "航行",
  "note": "v.｜"
 },
 {
  "id": "L57_le_tourisme_spatial",
  "lesson": 57,
  "fr": "le tourisme spatial",
  "zh": "太空旅遊",
  "note": "n.m.｜"
 },
 {
  "id": "L57_le_voilier",
  "lesson": 57,
  "fr": "le voilier",
  "zh": "帆船",
  "note": "n.m.｜la voile 帆"
 },
 {
  "id": "L57_le_vol_intérieur",
  "lesson": 57,
  "fr": "le vol intérieur",
  "zh": "國內線",
  "note": "n.m.｜"
 },
 {
  "id": "L57_la_montgolfière",
  "lesson": 57,
  "fr": "la montgolfière",
  "zh": "熱氣球",
  "note": "n.f.｜＝le vol en ballon"
 },
 {
  "id": "L57_avoir_le_vertige",
  "lesson": 57,
  "fr": "avoir le vertige",
  "zh": "懼高",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_l_infrastructure_tourist",
  "lesson": 57,
  "fr": "l'infrastructure touristique",
  "zh": "觀光設施",
  "note": "n.f.｜不只是古蹟"
 },
 {
  "id": "L57_planifier",
  "lesson": 57,
  "fr": "planifier",
  "zh": "規劃",
  "note": "v.｜"
 },
 {
  "id": "L57_le_prestataire",
  "lesson": 57,
  "fr": "le prestataire",
  "zh": "服務業者",
  "note": "n.m.｜例如導遊"
 },
 {
  "id": "L57_réserver_à_l_avance",
  "lesson": 57,
  "fr": "réserver à l'avance",
  "zh": "提前預訂",
  "note": "loc.v.｜"
 },
 {
  "id": "L57_sur_réservation",
  "lesson": 57,
  "fr": "sur réservation",
  "zh": "需預約",
  "note": "loc.｜"
 },
 {
  "id": "L57_se_lancer_dans",
  "lesson": 57,
  "fr": "se lancer dans",
  "zh": "投入、放手去做",
  "note": "v.｜"
 },
 {
  "id": "L57_à_deux_pas_de",
  "lesson": 57,
  "fr": "à deux pas de",
  "zh": "離…很近",
  "note": "loc.prép.｜"
 },
 {
  "id": "L57_au_coin_de_la_rue",
  "lesson": 57,
  "fr": "au coin de la rue",
  "zh": "在街角、很近",
  "note": "loc.｜"
 },
 {
  "id": "L57_au_sommet",
  "lesson": 57,
  "fr": "au sommet",
  "zh": "在山頂",
  "note": "loc.｜"
 },
 {
  "id": "L57_de_long_en_large",
  "lesson": 57,
  "fr": "de long en large",
  "zh": "走遍每個角落",
  "note": "loc.adv.｜"
 },
 {
  "id": "L57_d_en_haut",
  "lesson": 57,
  "fr": "d'en haut",
  "zh": "從上面",
  "note": "loc.adv.｜≠ en haut"
 },
 {
  "id": "L57_le_lointain",
  "lesson": 57,
  "fr": "le lointain",
  "zh": "遠方",
  "note": "n.m.｜"
 },
 {
  "id": "L57_sur_les_hauteurs_de",
  "lesson": 57,
  "fr": "sur les hauteurs de",
  "zh": "在…的高處",
  "note": "loc.prép.｜不一定是山頂"
 },
 {
  "id": "L57_une_dizaine_de",
  "lesson": 57,
  "fr": "une dizaine de",
  "zh": "十個左右",
  "note": "n.f.｜une dizaine de minutes"
 },
 {
  "id": "L57_le_réchauffement_climati",
  "lesson": 57,
  "fr": "le réchauffement climatique",
  "zh": "全球暖化",
  "note": "n.m.｜"
 },
 {
  "id": "L58_Quant_au_mot_flâner_il_a",
  "lesson": 58,
  "fr": "Quant au mot « flâner », il a disparu du langage.",
  "zh": "至於「閒逛」這個字，已經從語言裡消失了。",
  "note": "⭐ p.95 第 25 行；quant à＝至於"
 },
 {
  "id": "L58_Je_reste_à_votre_disposi",
  "lesson": 58,
  "fr": "Je reste à votre disposition pour un éventuel entretien.",
  "zh": "如需面試，我隨時可以配合。",
  "note": "⭐ p.103；正式信固定句"
 },
 {
  "id": "L58_C_est_un_étudiant_sérieu",
  "lesson": 58,
  "fr": "C'est un étudiant sérieux dont le travail est remarquable.",
  "zh": "他是個認真的學生，作品非常出色。",
  "note": "⭐ p.104 練習 3c；le travail de cet étudiant → dont le travail（⛔ dont son travail）"
 },
 {
  "id": "L58_C_est_une_université_don",
  "lesson": 58,
  "fr": "C'est une université dont la réputation est bonne.",
  "zh": "這是一所名聲很好的大學。",
  "note": "⭐ p.104 練習 4c；la réputation de l'université"
 },
 {
  "id": "L58_Il_a_raté_le_concours_de",
  "lesson": 58,
  "fr": "Il a raté le concours de médecine.",
  "zh": "他沒考上醫學系。",
  "note": "⭐ p.106 練習 4c"
 },
 {
  "id": "L58_Je_vais_me_renseigner_po",
  "lesson": 58,
  "fr": "Je vais me renseigner pour savoir comment ça fonctionne.",
  "zh": "我去打聽一下這是怎麼運作的。",
  "note": "⭐ p.109 練習 3d；je veux 拿掉"
 },
 {
  "id": "L58_Vous_avez_toujours_rêvé",
  "lesson": 58,
  "fr": "Vous avez toujours rêvé de devenir pilote d'avion de ligne ?",
  "zh": "您一直夢想當民航機師嗎？",
  "note": "⭐ p.109 J 第 1 行；rêver de＋原形"
 },
 {
  "id": "L58_C_est_un_ami_que_je_n_ai",
  "lesson": 58,
  "fr": "C'est un ami que je n'ai pas vu depuis le lycée.",
  "zh": "這個朋友我高中之後就沒見過了。",
  "note": "⭐ 🎙 開場閒聊當堂打的；que＋depuis"
 },
 {
  "id": "L58_Je_suis_content_de_l_avo",
  "lesson": 58,
  "fr": "Je suis content de l'avoir vu.",
  "zh": "我很高興見到了他。",
  "note": "🎙 être content de＋avoir＋過去分詞"
 },
 {
  "id": "L58_C_était_mieux_avant",
  "lesson": 58,
  "fr": "C'était mieux avant.",
  "zh": "還是以前好。",
  "note": "⭐ 🎙 老師：每個年代的人都這樣說"
 },
 {
  "id": "L58_Ma_copine_elle_veut_que",
  "lesson": 58,
  "fr": "Ma copine, elle veut que tout soit planifié.",
  "zh": "我女友什麼都要先排好。",
  "note": "⭐ 🎙 vouloir que＋虛擬式（soit）"
 },
 {
  "id": "L58_Quand_il_y_a_trop_de_tou",
  "lesson": 58,
  "fr": "Quand il y a trop de touristes, ça dégrade l'endroit.",
  "zh": "觀光客太多會把那個地方弄壞。",
  "note": "⭐ 🎙 講環境和觀光很好用"
 },
 {
  "id": "L58_Depuis_que_j_ai_fini_l_u",
  "lesson": 58,
  "fr": "Depuis que j'ai fini l'université, j'apprends un peu moins.",
  "zh": "大學畢業以後，我學得比較少了。",
  "note": "⭐ 🎙 depuis que＋一句話"
 },
 {
  "id": "L58_Il_faut_que_je_me_force",
  "lesson": 58,
  "fr": "Il faut que je me force à apprendre.",
  "zh": "我得逼自己學。",
  "note": "⭐ 🎙 se forcer à＋原形"
 },
 {
  "id": "L58_Maintenant_l_IA_le_fait",
  "lesson": 58,
  "fr": "Maintenant, l'IA le fait pour toi.",
  "zh": "現在 AI 會幫你做。",
  "note": "🎙 l'IA＝l'intelligence artificielle"
 },
 {
  "id": "L58_Si_tu_mets_une_photo_tu",
  "lesson": 58,
  "fr": "Si tu mets une photo, tu ne seras pas pris.",
  "zh": "你放照片就不會被錄取。",
  "note": "⭐ 🎙 英文履歷；si＋現在式 → futur；être pris＝被錄取"
 },
 {
  "id": "L58_À_la_fin_de_ton_alternan",
  "lesson": 58,
  "fr": "À la fin de ton alternance, ils vont te donner un travail.",
  "zh": "你的建教合作結束時，他們會給你一份工作。",
  "note": "🎙"
 },
 {
  "id": "L58_Comme_ça_tu_travailles_d",
  "lesson": 58,
  "fr": "Comme ça, tu travailles directement après.",
  "zh": "這樣你之後就直接上班。",
  "note": "🎙 Comme ça＝這樣一來"
 },
 {
  "id": "L58_Le_master_que_j_ai_fait",
  "lesson": 58,
  "fr": "Le master que j'ai fait, je ne le connaissais pas.",
  "zh": "我念的那個碩士班，我本來根本不知道。",
  "note": "⭐ 🎙 後來才聽說很多人夢想念那個"
 },
 {
  "id": "L58_L_année_dernière_elle_ét",
  "lesson": 58,
  "fr": "L'année dernière, elle était à trois questions de réussir.",
  "zh": "去年她差三題就過了。",
  "note": "⭐ 🎙 être à … de＋原形＝差…就"
 },
 {
  "id": "L58_Est_ce_que_tu_as_déjà_ra",
  "lesson": 58,
  "fr": "Est-ce que tu as déjà raté un examen ?",
  "zh": "你有沒有考試沒過的經驗？",
  "note": "🎙"
 },
 {
  "id": "L58_C_est_dommage_je_ne_l_ai",
  "lesson": 58,
  "fr": "C'est dommage, je ne l'ai pas eu.",
  "zh": "真可惜，我沒考過。",
  "note": "⭐ 🎙 avoir un examen＝考過（口語）"
 },
 {
  "id": "L58_Il_faut_vite_se_mettre_s",
  "lesson": 58,
  "fr": "Il faut vite se mettre sur le côté.",
  "zh": "要趕快靠到旁邊。",
  "note": "🎙 消防車（les pompiers）來的時候"
 },
 {
  "id": "L58_Je_pensais_qu_on_avait_d",
  "lesson": 58,
  "fr": "Je pensais qu'on avait déjà vu ça.",
  "zh": "我以為我們已經看過這個了。",
  "note": "⭐ 🎙 pensais → avait vu（plus-que-parfait，第56課）"
 },
 {
  "id": "L58_Ce_n_est_pas_que_faire_d",
  "lesson": 58,
  "fr": "Ce n'est pas que faire de jolis bouquets.",
  "zh": "不是只有包漂亮的花束而已。",
  "note": "⭐ 🎙 ce n'est pas que＝不只是"
 },
 {
  "id": "L58_Je_vais_pouvoir_me_repos",
  "lesson": 58,
  "fr": "Je vais pouvoir me reposer.",
  "zh": "我可以休息一下了。",
  "note": "🎙"
 },
 {
  "id": "L58_Il_faut_que_j_appelle_ma",
  "lesson": 58,
  "fr": "Il faut que j'appelle ma mamie.",
  "zh": "我得打電話給我奶奶。",
  "note": "⭐ 🎙 la mamie＝奶奶、外婆（口語）"
 },
 {
  "id": "L58_C_est_un_master_que_beau",
  "lesson": 58,
  "fr": "C'est un master que beaucoup d'étudiants rêvent de faire.",
  "zh": "這是很多學生夢想要念的碩士班。",
  "note": "⭐ ❌ 練習 3b 先想 qui → 後面是新的主詞 beaucoup d'étudiants，不是動詞 → que"
 },
 {
  "id": "L58_C_est_un_auteur_dont_je",
  "lesson": 58,
  "fr": "C'est un auteur dont je n'ai jamais entendu parler.",
  "zh": "這位作者我從來沒聽過。",
  "note": "⭐ ❓ 練習 3f 你問 parler 能不能省 → 不行：entendre parler de＝聽人提起；省掉變成「沒親耳聽過他的聲音」（老師：他可能兩百年前就過世了）"
 },
 {
  "id": "L58_C_est_l_année_où_il_a_ré",
  "lesson": 58,
  "fr": "C'est l'année où il a réussi ses examens.",
  "zh": "那是他考試通過的那一年。",
  "note": "⭐ ❓ 練習 4f 你問為什麼是 où → où 也接時間（le jour où、l'année où），⛔ 不用 quand"
 },
 {
  "id": "L58_Je_me_renseigne_pour_sav",
  "lesson": 58,
  "fr": "Je me renseigne pour savoir comment ça marche.",
  "zh": "我去打聽這是怎麼運作的。",
  "note": "⭐ ❌ 練習 3d 想保留 je veux → 目的直接說 pour savoir，⛔ 不說 pour vouloir savoir"
 },
 {
  "id": "L58_Elle_a_passé_l_examen_ma",
  "lesson": 58,
  "fr": "Elle a passé l'examen, mais elle ne l'a pas réussi.",
  "zh": "她去考了，但沒考過。",
  "note": "⭐ ❓ passer＝去考，⛔ 不是英文的 pass；考過是 réussir（我補的例句，整理老師講的）"
 },
 {
  "id": "L58_une_utopie",
  "lesson": 58,
  "fr": "une utopie",
  "zh": "烏托邦、理想世界",
  "note": "n.f.｜↔ une dystopie"
 },
 {
  "id": "L58_une_dystopie",
  "lesson": 58,
  "fr": "une dystopie",
  "zh": "黑暗的想像社會",
  "note": "n.f.｜"
 },
 {
  "id": "L58_l_intégralité_de",
  "lesson": 58,
  "fr": "l'intégralité de",
  "zh": "…的全部",
  "note": "n.f.｜l'intégralité de vos vacances"
 },
 {
  "id": "L58_un_envoyé_spécial",
  "lesson": 58,
  "fr": "un envoyé spécial",
  "zh": "特派記者",
  "note": "n.m.｜"
 },
 {
  "id": "L58_l_épouse",
  "lesson": 58,
  "fr": "l'épouse",
  "zh": "太太（正式）",
  "note": "n.f.｜l'époux 先生"
 },
 {
  "id": "L58_le_coucher_de_soleil",
  "lesson": 58,
  "fr": "le coucher de soleil",
  "zh": "夕陽、日落",
  "note": "n.m.｜↔ le lever de soleil"
 },
 {
  "id": "L58_le_marché_noir",
  "lesson": 58,
  "fr": "le marché noir",
  "zh": "黑市",
  "note": "n.m.｜au marché noir"
 },
 {
  "id": "L58_être_complet",
  "lesson": 58,
  "fr": "être complet",
  "zh": "客滿",
  "note": "loc.｜complète／complets"
 },
 {
  "id": "L58_un_voyage_planifié",
  "lesson": 58,
  "fr": "un voyage planifié",
  "zh": "全部排好的旅行",
  "note": "n.m.｜"
 },
 {
  "id": "L58_les_gorges",
  "lesson": 58,
  "fr": "les gorges",
  "zh": "峽谷",
  "note": "n.f.pl.｜les gorges de Taroko"
 },
 {
  "id": "L58_flâner",
  "lesson": 58,
  "fr": "flâner",
  "zh": "隨意閒逛",
  "note": "v.｜沒有目的地"
 },
 {
  "id": "L58_arpenter",
  "lesson": 58,
  "fr": "arpenter",
  "zh": "到處走、來回走",
  "note": "v.｜arpenter les rues"
 },
 {
  "id": "L58_le_tirage_au_sort",
  "lesson": 58,
  "fr": "le tirage au sort",
  "zh": "抽籤",
  "note": "n.m.｜tirer au sort"
 },
 {
  "id": "L58_un_gagnant",
  "lesson": 58,
  "fr": "un gagnant",
  "zh": "得主、贏家",
  "note": "n.m.｜une gagnante"
 },
 {
  "id": "L58_quant_à",
  "lesson": 58,
  "fr": "quant à",
  "zh": "至於…",
  "note": "loc.prép.｜quant au mot"
 },
 {
  "id": "L58_dégrader",
  "lesson": 58,
  "fr": "dégrader",
  "zh": "破壞、使變差",
  "note": "v.｜老師說的"
 },
 {
  "id": "L58_une_lettre_de_motivation",
  "lesson": 58,
  "fr": "une lettre de motivation",
  "zh": "動機信、求職信",
  "note": "n.f.｜cover letter"
 },
 {
  "id": "L58_les_coordonnées",
  "lesson": 58,
  "fr": "les coordonnées",
  "zh": "聯絡資料",
  "note": "n.f.pl.｜地址電話信箱"
 },
 {
  "id": "L58_le_destinataire",
  "lesson": 58,
  "fr": "le destinataire",
  "zh": "收件人",
  "note": "n.m.｜"
 },
 {
  "id": "L58_l_objet",
  "lesson": 58,
  "fr": "l'objet",
  "zh": "主旨",
  "note": "n.m.｜信件上的 Objet :"
 },
 {
  "id": "L58_intégrer_un_master",
  "lesson": 58,
  "fr": "intégrer un master",
  "zh": "進入碩士班",
  "note": "loc.v.｜to join"
 },
 {
  "id": "L58_la_rentrée",
  "lesson": 58,
  "fr": "la rentrée",
  "zh": "開學",
  "note": "n.f.｜法國是九月"
 },
 {
  "id": "L58_jusqu_à_présent",
  "lesson": 58,
  "fr": "jusqu'à présent",
  "zh": "到目前為止",
  "note": "loc.adv.｜"
 },
 {
  "id": "L58_se_diriger_vers",
  "lesson": 58,
  "fr": "se diriger vers",
  "zh": "往…方向走",
  "note": "v.｜"
 },
 {
  "id": "L58_se_rendre_compte_que",
  "lesson": 58,
  "fr": "se rendre compte que",
  "zh": "發現、意識到",
  "note": "loc.v.｜to realize"
 },
 {
  "id": "L58_mettre_en_application",
  "lesson": 58,
  "fr": "mettre en application",
  "zh": "實際運用",
  "note": "loc.v.｜la théorie"
 },
 {
  "id": "L58_se_confronter_à",
  "lesson": 58,
  "fr": "se confronter à",
  "zh": "親身面對",
  "note": "v.｜à la réalité du terrain"
 },
 {
  "id": "L58_poursuivre_ses_études",
  "lesson": 58,
  "fr": "poursuivre ses études",
  "zh": "繼續念書",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_un_professionnel_en_acti",
  "lesson": 58,
  "fr": "un professionnel en activité",
  "zh": "還在業界工作的人",
  "note": "n.m.｜"
 },
 {
  "id": "L58_acquérir_de_l_expérience",
  "lesson": 58,
  "fr": "acquérir de l'expérience",
  "zh": "累積經驗",
  "note": "loc.v.｜p.p. acquis"
 },
 {
  "id": "L58_avoir_l_occasion_de",
  "lesson": 58,
  "fr": "avoir l'occasion de",
  "zh": "有機會…",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_être_ravi_de",
  "lesson": 58,
  "fr": "être ravi de",
  "zh": "對…很滿意、很高興",
  "note": "loc.｜"
 },
 {
  "id": "L58_l_enseignement",
  "lesson": 58,
  "fr": "l'enseignement",
  "zh": "教學、教育",
  "note": "n.m.｜enseigner 教"
 },
 {
  "id": "L58_un_séjour_linguistique",
  "lesson": 58,
  "fr": "un séjour linguistique",
  "zh": "語言遊學",
  "note": "n.m.｜"
 },
 {
  "id": "L58_un_pays_anglophone",
  "lesson": 58,
  "fr": "un pays anglophone",
  "zh": "英語系國家",
  "note": "n.m.｜francophone 法語系"
 },
 {
  "id": "L58_perfectionner_son_anglai",
  "lesson": 58,
  "fr": "perfectionner son anglais",
  "zh": "加強英文",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_j_envisage_de",
  "lesson": 58,
  "fr": "j'envisage de",
  "zh": "我在考慮要…",
  "note": "loc.｜＋原形"
 },
 {
  "id": "L58_j_ai_l_intention_de",
  "lesson": 58,
  "fr": "j'ai l'intention de",
  "zh": "我有意要…",
  "note": "loc.｜＋原形"
 },
 {
  "id": "L58_un_éventuel_entretien",
  "lesson": 58,
  "fr": "un éventuel entretien",
  "zh": "可能的面試",
  "note": "n.m.｜éventuel 可能有的"
 },
 {
  "id": "L58_C_est_une_entreprise_don",
  "lesson": 58,
  "fr": "C'est une entreprise dont ils m'ont parlé.",
  "zh": "他們跟我提過這家公司。",
  "note": "ils m'ont parlé de cette entreprise（動詞＋de）｜dont"
 },
 {
  "id": "L58_avoir_besoin_de",
  "lesson": 58,
  "fr": "avoir besoin de",
  "zh": "需要",
  "note": "le dossier dont elle a besoin"
 },
 {
  "id": "L58_avoir_envie_de",
  "lesson": 58,
  "fr": "avoir envie de",
  "zh": "想要",
  "note": "le travail dont elle avait envie"
 },
 {
  "id": "L58_avoir_peur_de",
  "lesson": 58,
  "fr": "avoir peur de",
  "zh": "害怕",
  "note": "la chose dont j'ai le plus peur"
 },
 {
  "id": "L58_rêver_de",
  "lesson": 58,
  "fr": "rêver de",
  "zh": "夢想",
  "note": "la vie dont je rêvais"
 },
 {
  "id": "L58_être_responsable_de",
  "lesson": 58,
  "fr": "être responsable de",
  "zh": "負責（某件事）",
  "note": "le projet dont j'étais responsable"
 },
 {
  "id": "L58_entendre_parler_de",
  "lesson": 58,
  "fr": "entendre parler de",
  "zh": "聽說過",
  "note": "un auteur dont je n'avais jamais entendu parler"
 },
 {
  "id": "L58_un_candidat",
  "lesson": 58,
  "fr": "un candidat",
  "zh": "應考者、申請人",
  "note": "n.m.｜une candidate"
 },
 {
  "id": "L58_un_doctorant",
  "lesson": 58,
  "fr": "un doctorant",
  "zh": "博士生",
  "note": "n.m.｜une doctorante"
 },
 {
  "id": "L58_un_enseignant_chercheur",
  "lesson": 58,
  "fr": "un enseignant-chercheur",
  "zh": "教書兼研究的大學老師",
  "note": "n.m.｜⛔ 沒有 rechercheur"
 },
 {
  "id": "L58_un_tuteur",
  "lesson": 58,
  "fr": "un tuteur",
  "zh": "輔導老師；支撐木棍",
  "note": "n.m.｜une tutrice"
 },
 {
  "id": "L58_un_universitaire",
  "lesson": 58,
  "fr": "un universitaire",
  "zh": "大學學者",
  "note": "n.m.｜"
 },
 {
  "id": "L58_le_CAP",
  "lesson": 58,
  "fr": "le CAP",
  "zh": "職業證照（國中後）",
  "note": "n.m.｜學一門手藝"
 },
 {
  "id": "L58_le_BTS",
  "lesson": 58,
  "fr": "le BTS",
  "zh": "高中後兩年的技術文憑",
  "note": "n.m.｜bac +2"
 },
 {
  "id": "L58_une_école_de_commerce",
  "lesson": 58,
  "fr": "une école de commerce",
  "zh": "商學院",
  "note": "n.f.｜"
 },
 {
  "id": "L58_une_école_d_ingénieurs",
  "lesson": 58,
  "fr": "une école d'ingénieurs",
  "zh": "工程師學院",
  "note": "n.f.｜"
 },
 {
  "id": "L58_le_semestre",
  "lesson": 58,
  "fr": "le semestre",
  "zh": "學期",
  "note": "n.m.｜"
 },
 {
  "id": "L58_la_thèse",
  "lesson": 58,
  "fr": "la thèse",
  "zh": "博士論文",
  "note": "n.f.｜faire une thèse"
 },
 {
  "id": "L58_acquérir_des_connaissanc",
  "lesson": 58,
  "fr": "acquérir des connaissances",
  "zh": "學到知識",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_acquérir_des_compétences",
  "lesson": 58,
  "fr": "acquérir des compétences",
  "zh": "學到能力",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_la_formation_initiale",
  "lesson": 58,
  "fr": "la formation initiale",
  "zh": "全時在校的學制",
  "note": "n.f.｜↔ en alternance"
 },
 {
  "id": "L58_une_formation_diplômante",
  "lesson": 58,
  "fr": "une formation diplômante",
  "zh": "有文憑的課程",
  "note": "n.f.｜"
 },
 {
  "id": "L58_la_formation_théorique",
  "lesson": 58,
  "fr": "la formation théorique",
  "zh": "理論課程",
  "note": "n.f.｜↔ pratique"
 },
 {
  "id": "L58_l_insertion_professionne",
  "lesson": 58,
  "fr": "l'insertion professionnelle",
  "zh": "進入職場",
  "note": "n.f.｜"
 },
 {
  "id": "L58_suivre_une_formation",
  "lesson": 58,
  "fr": "suivre une formation",
  "zh": "上課程、受訓",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_se_professionnaliser",
  "lesson": 58,
  "fr": "se professionnaliser",
  "zh": "讓自己更專業",
  "note": "v.｜"
 },
 {
  "id": "L58_le_tutorat_individuel",
  "lesson": 58,
  "fr": "le tutorat individuel",
  "zh": "一對一輔導",
  "note": "n.m.｜≠ collectif"
 },
 {
  "id": "L58_la_gestion",
  "lesson": 58,
  "fr": "la gestion",
  "zh": "管理（科系）",
  "note": "n.f.｜"
 },
 {
  "id": "L58_candidater",
  "lesson": 58,
  "fr": "candidater",
  "zh": "申請、應徵",
  "note": "v.｜la candidature"
 },
 {
  "id": "L58_passer_une_épreuve",
  "lesson": 58,
  "fr": "passer une épreuve",
  "zh": "去考試",
  "note": "loc.v.｜⚠️ 不是考過"
 },
 {
  "id": "L58_réussir_un_concours",
  "lesson": 58,
  "fr": "réussir un concours",
  "zh": "考上、通過競試",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_rater_un_concours",
  "lesson": 58,
  "fr": "rater un concours",
  "zh": "沒考上",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_les_frais_de_scolarité",
  "lesson": 58,
  "fr": "les frais de scolarité",
  "zh": "學費",
  "note": "n.m.pl.｜payer"
 },
 {
  "id": "L58_s_inscrire_en_licence",
  "lesson": 58,
  "fr": "s'inscrire en licence",
  "zh": "註冊念大學",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_du_premier_coup",
  "lesson": 58,
  "fr": "du premier coup",
  "zh": "第一次就（成功）",
  "note": "loc.adv.｜"
 },
 {
  "id": "L58_J_ai_quitté_mon_job_pour",
  "lesson": 58,
  "fr": "J'ai quitté mon job pour devenir humoriste.",
  "zh": "我辭職去當諧星。",
  "note": "我 → 我｜pour＋原形"
 },
 {
  "id": "L58_Elle_s_est_reconvertie_a",
  "lesson": 58,
  "fr": "Elle s'est reconvertie afin d'être actrice.",
  "zh": "她轉行當演員。",
  "note": "她 → 她｜afin de＋原形"
 },
 {
  "id": "L58_Mon_objectif_c_est_d_avo",
  "lesson": 58,
  "fr": "Mon objectif, c'est d'avoir une heure de spectacle.",
  "zh": "我的目標是做出一小時的表演。",
  "note": "我 → 我｜c'est de＋原形"
 },
 {
  "id": "L58_Elle_s_est_reconvertie_a_2",
  "lesson": 58,
  "fr": "Elle s'est reconvertie afin que sa famille vive mieux.",
  "zh": "她轉行讓家人過更好。",
  "note": "她 → 家人｜afin que＋虛擬式"
 },
 {
  "id": "L58_un_pilote_d_avion_de_lig",
  "lesson": 58,
  "fr": "un pilote d'avion de ligne",
  "zh": "民航機師",
  "note": "n.m.｜"
 },
 {
  "id": "L58_un_développeur_web",
  "lesson": 58,
  "fr": "un développeur web",
  "zh": "網頁工程師",
  "note": "n.m.｜"
 },
 {
  "id": "L58_un_graphiste",
  "lesson": 58,
  "fr": "un graphiste",
  "zh": "平面設計師",
  "note": "n.m.｜une graphiste"
 },
 {
  "id": "L58_la_fondatrice",
  "lesson": 58,
  "fr": "la fondatrice",
  "zh": "女創辦人",
  "note": "n.f.｜le fondateur"
 },
 {
  "id": "L58_une_immersion",
  "lesson": 58,
  "fr": "une immersion",
  "zh": "沉浸體驗",
  "note": "n.f.｜"
 },
 {
  "id": "L58_cerner_la_demande",
  "lesson": 58,
  "fr": "cerner la demande",
  "zh": "弄清楚對方要什麼",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_un_stagiaire",
  "lesson": 58,
  "fr": "un stagiaire",
  "zh": "實習生",
  "note": "n.m.｜une stagiaire"
 },
 {
  "id": "L58_faire_un_bilan",
  "lesson": 58,
  "fr": "faire un bilan",
  "zh": "做總檢討",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_se_reconvertir",
  "lesson": 58,
  "fr": "se reconvertir",
  "zh": "轉行",
  "note": "v.｜la reconversion"
 },
 {
  "id": "L58_concilier",
  "lesson": 58,
  "fr": "concilier",
  "zh": "兼顧",
  "note": "v.｜兩件事並存"
 },
 {
  "id": "L58_se_réconcilier",
  "lesson": 58,
  "fr": "se réconcilier",
  "zh": "和好",
  "note": "v.｜"
 },
 {
  "id": "L58_se_renseigner",
  "lesson": 58,
  "fr": "se renseigner",
  "zh": "打聽、查詢",
  "note": "v.｜"
 },
 {
  "id": "L58_à_l_issue_de",
  "lesson": 58,
  "fr": "à l'issue de",
  "zh": "在…結束後",
  "note": "loc.prép.｜"
 },
 {
  "id": "L58_aller_plus_loin",
  "lesson": 58,
  "fr": "aller plus loin",
  "zh": "更進一步",
  "note": "loc.v.｜"
 },
 {
  "id": "L58_idem",
  "lesson": 58,
  "fr": "idem",
  "zh": "也一樣、同上",
  "note": "adv.｜"
 },
 {
  "id": "L59_Ils_ont_commencé_à_se_re",
  "lesson": 59,
  "fr": "Ils ont commencé à se renseigner.",
  "zh": "他們開始打聽了。",
  "note": "⭐ p.108 圖表（12 %）；commencer à＋原形"
 },
 {
  "id": "L59_Les_Français_espèrent_en",
  "lesson": 59,
  "fr": "Les Français espèrent en priorité gagner en liberté.",
  "zh": "法國人最希望的是更自由。",
  "note": "⭐ p.108 第 12–14 行（截短）；en priorité＝優先、首先"
 },
 {
  "id": "L59_En_travaillant_tous_les",
  "lesson": 59,
  "fr": "En travaillant tous les jours, on y arrive.",
  "zh": "每天努力就做得到。",
  "note": "⭐ p.111 暖身 d；條件；y arriver＝辦到"
 },
 {
  "id": "L59_Il_a_appris_une_langue_e",
  "lesson": 59,
  "fr": "Il a appris une langue en prenant des cours en ligne.",
  "zh": "他靠上線上課學會了一種語言。",
  "note": "⭐ p.111 練習 5a；方式"
 },
 {
  "id": "L59_Je_conduis_en_discutant",
  "lesson": 59,
  "fr": "Je conduis en discutant avec ChatGPT.",
  "zh": "我一邊開車一邊跟 ChatGPT 聊天。",
  "note": "⭐ 你自己的句子；同時"
 },
 {
  "id": "L59_Savoir_s_adapter_aux_cha",
  "lesson": 59,
  "fr": "Savoir s'adapter aux changements est indispensable.",
  "zh": "懂得適應變化是不可少的。",
  "note": "⭐ p.112 圖 4；原形可以直接當主詞"
 },
 {
  "id": "L59_Reconnaître_les_émotions",
  "lesson": 59,
  "fr": "Reconnaître les émotions permet de mieux les maîtriser.",
  "zh": "認得出情緒，就更能控制情緒。",
  "note": "⭐ p.112 圖 5；permettre de＋原形"
 },
 {
  "id": "L59_Je_veux_changer_de_secte",
  "lesson": 59,
  "fr": "Je veux changer de secteur d'activité.",
  "zh": "我想換產業。",
  "note": "⭐ p.112 練習 3a 前半"
 },
 {
  "id": "L59_Je_veux_me_reconvertir_p",
  "lesson": 59,
  "fr": "Je veux me reconvertir pour devenir humoriste.",
  "zh": "我想轉行當諧星。",
  "note": "⭐ p.112 練習 3 的選項 4；職業前面不放 un"
 },
 {
  "id": "L59_Elle_a_décidé_de_reprend",
  "lesson": 59,
  "fr": "Elle a décidé de reprendre des études.",
  "zh": "她決定回去念書。",
  "note": "⭐ p.112 練習 6a（截短，答案我補的）"
 },
 {
  "id": "L59_Il_est_expert_dans_son_d",
  "lesson": 59,
  "fr": "Il est expert dans son domaine.",
  "zh": "他是自己領域的專家。",
  "note": "⭐ p.112 練習 6d（答案我補的）"
 },
 {
  "id": "L59_Je_changerai_de_métier_l",
  "lesson": 59,
  "fr": "Je changerai de métier le jour où je m'ennuierai.",
  "zh": "哪天我覺得無聊了，就會換工作。",
  "note": "⭐ p.113 1e；où＝時間；s'ennuyer 的 futur 是 ennui-"
 },
 {
  "id": "L59_Heureusement_qu_il_y_a_d",
  "lesson": 59,
  "fr": "Heureusement qu'il y a des écoles qui sont gratuites !",
  "zh": "幸好有免費的學校！",
  "note": "⭐ p.113 1f（截短）；Heureusement que＝幸好"
 },
 {
  "id": "L59_Le_prix_a_doublé",
  "lesson": 59,
  "fr": "Le prix a doublé.",
  "zh": "價錢翻倍了。",
  "note": "⭐ 🎙 講物價很好用"
 },
 {
  "id": "L59_Le_matcha_est_deux_fois",
  "lesson": 59,
  "fr": "Le matcha est deux fois plus cher que l'an dernier.",
  "zh": "抹茶比去年貴一倍。",
  "note": "⭐ 🎙 deux fois plus … que"
 },
 {
  "id": "L59_Il_boit_du_matcha_comme",
  "lesson": 59,
  "fr": "Il boit du matcha comme si c'était du café.",
  "zh": "他把抹茶當咖啡在喝。",
  "note": "⭐ 🎙 comme si＋imparfait"
 },
 {
  "id": "L59_Elle_ne_m_a_rien_demandé",
  "lesson": 59,
  "fr": "Elle ne m'a rien demandé, donc je n'ai rien acheté.",
  "zh": "她什麼都沒跟我要，所以我什麼都沒買。",
  "note": "⭐ 🎙 rien 放在 avoir 和過去分詞中間"
 },
 {
  "id": "L59_J_en_mange_de_moins_en_m",
  "lesson": 59,
  "fr": "J'en mange de moins en moins.",
  "zh": "我越吃越少了。",
  "note": "⭐ 🎙 en＝這種餅乾"
 },
 {
  "id": "L59_Si_tu_le_mets_dans_le_la",
  "lesson": 59,
  "fr": "Si tu le mets dans le lait, c'est délicieux.",
  "zh": "泡在牛奶裡就很好吃。",
  "note": "🎙 si＋現在式"
 },
 {
  "id": "L59_Ça_ressemble_aux_Oreo",
  "lesson": 59,
  "fr": "Ça ressemble aux Oreo.",
  "zh": "跟 Oreo 很像。",
  "note": "🎙 ressembler à"
 },
 {
  "id": "L59_Tu_as_toujours_été_denti",
  "lesson": 59,
  "fr": "Tu as toujours été dentiste ?",
  "zh": "你一直都是牙醫嗎？",
  "note": "⭐ 🎙 toujours 放中間"
 },
 {
  "id": "L59_Tu_m_as_dit_que_tu_n_as",
  "lesson": 59,
  "fr": "Tu m'as dit que tu n'as jamais voulu changer de travail.",
  "zh": "你跟我說過你從來沒想換工作。",
  "note": "🎙 changer de travail"
 },
 {
  "id": "L59_Pourquoi_tu_ne_l_as_pas",
  "lesson": 59,
  "fr": "Pourquoi tu ne l'as pas fait ?",
  "zh": "你為什麼沒去做？",
  "note": "⭐ 🎙 l'＝那件事"
 },
 {
  "id": "L59_Je_m_ennuie_très_vite_au",
  "lesson": 59,
  "fr": "Je m'ennuie très vite au travail.",
  "zh": "我上班很快就覺得無聊。",
  "note": "⭐ 🎙 s'ennuyer＝人覺得無聊；ennuyeux＝事情很無聊"
 },
 {
  "id": "L59_Les_cours_de_français_ça",
  "lesson": 59,
  "fr": "Les cours de français, ça ne m'ennuie pas.",
  "zh": "法文課不會讓我覺得無聊。",
  "note": "⭐ 🎙 ennuyer qqn＝讓某人無聊"
 },
 {
  "id": "L59_Je_n_y_suis_jamais_allé",
  "lesson": 59,
  "fr": "Je n'y suis jamais allé.",
  "zh": "我從來沒去過。",
  "note": "⭐ 🎙 公司早上七點的瑜伽課；y＝那裡"
 },
 {
  "id": "L59_Elle_s_est_fait_virer",
  "lesson": 59,
  "fr": "Elle s'est fait virer.",
  "zh": "她被開除了。",
  "note": "⭐ 🎙 se faire virer（口語）；fait 不加 e"
 },
 {
  "id": "L59_Elle_est_devenue_humoris",
  "lesson": 59,
  "fr": "Elle est devenue humoriste.",
  "zh": "她後來當了諧星。",
  "note": "⭐ 🎙 devenir＋職業，不加 une"
 },
 {
  "id": "L59_Tu_peux_discuter_de_tout",
  "lesson": 59,
  "fr": "Tu peux discuter de tout, comme si tu parlais à un ami.",
  "zh": "什麼都可以聊，好像在跟朋友說話一樣。",
  "note": "⭐ 🎙 講 ChatGPT 的語音功能；comme si＋imparfait"
 },
 {
  "id": "L59_Moi_je_n_y_crois_pas",
  "lesson": 59,
  "fr": "Moi, je n'y crois pas.",
  "zh": "我是不信啦。",
  "note": "⭐ 🎙 講邊睡邊學；croire à／en → y"
 },
 {
  "id": "L59_Si_tu_y_crois_ça_peut_ma",
  "lesson": 59,
  "fr": "Si tu y crois, ça peut marcher.",
  "zh": "你相信的話，可能就有效。",
  "note": "⭐ 🎙 marcher＝行得通"
 },
 {
  "id": "L59_Tu_préfères_les_formats",
  "lesson": 59,
  "fr": "Tu préfères les formats courts ou les formats longs ?",
  "zh": "你喜歡短影音還是長影片？",
  "note": "🎙"
 },
 {
  "id": "L59_Est_ce_que_tu_arrives_à",
  "lesson": 59,
  "fr": "Est-ce que tu arrives à te concentrer ?",
  "zh": "你有辦法專心嗎？",
  "note": "⭐ 🎙 arriver à＋原形＝做得到；跟 on y arrive 同一個字"
 },
 {
  "id": "L59_Moi_non_plus",
  "lesson": 59,
  "fr": "Moi non plus.",
  "zh": "我也沒辦法。／我也不。",
  "note": "⭐ 🎙 對方說否定句時的「我也是」；⛔ 不用 moi aussi"
 },
 {
  "id": "L59_Tu_me_diras_quel_jour_tu",
  "lesson": 59,
  "fr": "Tu me diras quel jour tu es disponible.",
  "zh": "你再跟我說你哪天有空。",
  "note": "⭐ 🎙 約時間"
 },
 {
  "id": "L59_Je_suis_en_France_pendan",
  "lesson": 59,
  "fr": "Je suis en France pendant quinze jours.",
  "zh": "我會在法國待兩週。",
  "note": "🎙 quinze jours＝兩週"
 },
 {
  "id": "L59_Tu_peux_réussir_l_examen",
  "lesson": 59,
  "fr": "Tu peux réussir l'examen en révisant tous les jours.",
  "zh": "你每天複習就能考過。",
  "note": "⭐ ❌ 你說 passer l'examen en apprenant tous les jours → 老師把 apprenant 改成 révisant（複習）；我再把 passer 改成 réussir：passer 只是「去考」（第58課）"
 },
 {
  "id": "L59_Maintenant_c_est_beaucou",
  "lesson": 59,
  "fr": "Maintenant, c'est beaucoup mieux.",
  "zh": "現在好多了。",
  "note": "⭐ ❌ plus mieux → mieux 本身就是「更好」，要加強用 beaucoup mieux（老師沒改，我補的）"
 },
 {
  "id": "L59_Il_y_a_trois_mois_ce_n_é",
  "lesson": 59,
  "fr": "Il y a trois mois, ce n'était pas bon.",
  "zh": "三個月前還不好用。",
  "note": "⭐ ❌ ce n'est pas bon → 講以前的狀況用 imparfait（老師沒改，我補的）"
 },
 {
  "id": "L59_Il_en_boit_très_peu",
  "lesson": 59,
  "fr": "Il en boit très peu.",
  "zh": "他喝得很少。",
  "note": "⭐ ❌ beaucoup peu → très peu；beaucoup 不能加在 peu 前面（例句我補的）"
 },
 {
  "id": "L59_Tu_leur_as_demandé",
  "lesson": 59,
  "fr": "Tu leur as demandé ?",
  "zh": "你有問她們嗎？",
  "note": "⭐ ❌ demandé à elles → demander à＋人 → lui／leur 放動詞前面（這句我補的，老師當堂沒改）"
 },
 {
  "id": "L59_J_ai_emmené_ma_famille_a",
  "lesson": 59,
  "fr": "J'ai emmené ma famille au cours de yoga.",
  "zh": "我帶家人去上瑜伽課。",
  "note": "⭐ ❌ amener ma famille pour le yoga cours → le cours de yoga：主要的字放前面（動詞的部分我照上下文補的）"
 },
 {
  "id": "L59_On_apprend_en_étant_allo",
  "lesson": 59,
  "fr": "On apprend en étant allongé.",
  "zh": "躺著就能學。",
  "note": "⭐ ❓ 你問為什麼不說 on est allongé → 重點是「學」，躺著只是附帶的狀態，所以降級成 en étant"
 },
 {
  "id": "L59_C_est_l_école_que_je_rêv",
  "lesson": 59,
  "fr": "C'est l'école que je rêve d'intégrer.",
  "zh": "這是我夢想要進的學校。",
  "note": "⭐ ❓ 練習 1 卡在 a 和 g → 缺的是 intégrer 的受詞 → que，不是 dont"
 },
 {
  "id": "L59_une_tasse",
  "lesson": 59,
  "fr": "une tasse",
  "zh": "杯子（有把手）",
  "note": "n.f.｜une tasse pour boire le thé"
 },
 {
  "id": "L59_un_vase",
  "lesson": 59,
  "fr": "un vase",
  "zh": "花瓶",
  "note": "n.m.｜pour les fleurs"
 },
 {
  "id": "L59_doubler",
  "lesson": 59,
  "fr": "doubler",
  "zh": "變兩倍",
  "note": "v.｜le prix a doublé"
 },
 {
  "id": "L59_deux_fois_plus_cher",
  "lesson": 59,
  "fr": "deux fois plus cher",
  "zh": "貴一倍、兩倍價",
  "note": "loc.｜que l'an dernier"
 },
 {
  "id": "L59_un_produit_de_beauté",
  "lesson": 59,
  "fr": "un produit de beauté",
  "zh": "保養品、美妝品",
  "note": "n.m.｜"
 },
 {
  "id": "L59_une_marque",
  "lesson": 59,
  "fr": "une marque",
  "zh": "品牌",
  "note": "n.f.｜"
 },
 {
  "id": "L59_un_paquet",
  "lesson": 59,
  "fr": "un paquet",
  "zh": "一包",
  "note": "n.m.｜un paquet de gâteaux"
 },
 {
  "id": "L59_les_glucides",
  "lesson": 59,
  "fr": "les glucides",
  "zh": "碳水化合物",
  "note": "n.m.pl.｜英文 carbs"
 },
 {
  "id": "L59_de_moins_en_moins",
  "lesson": 59,
  "fr": "de moins en moins",
  "zh": "越來越少",
  "note": "loc.adv.｜↔ de plus en plus"
 },
 {
  "id": "L59_beaucoup_trop",
  "lesson": 59,
  "fr": "beaucoup trop",
  "zh": "多太多了",
  "note": "loc.adv.｜"
 },
 {
  "id": "L59_très_peu",
  "lesson": 59,
  "fr": "très peu",
  "zh": "非常少",
  "note": "loc.adv.｜⛔ beaucoup peu"
 },
 {
  "id": "L59_la_reconversion_professi",
  "lesson": 59,
  "fr": "la reconversion professionnelle",
  "zh": "轉職、轉行",
  "note": "n.f.｜se reconvertir"
 },
 {
  "id": "L59_envisager_une_reconversi",
  "lesson": 59,
  "fr": "envisager une reconversion",
  "zh": "考慮轉行",
  "note": "loc.v.｜只是在想"
 },
 {
  "id": "L59_être_en_cours",
  "lesson": 59,
  "fr": "être en cours",
  "zh": "正在進行",
  "note": "loc.｜人當主詞＝在上課"
 },
 {
  "id": "L59_un_actif",
  "lesson": 59,
  "fr": "un actif",
  "zh": "工作人口的一員",
  "note": "n.m.｜含正在找工作的人"
 },
 {
  "id": "L59_un_demandeur_d_emploi",
  "lesson": 59,
  "fr": "un demandeur d'emploi",
  "zh": "求職者",
  "note": "n.m.｜une demandeuse d'emploi"
 },
 {
  "id": "L59_un_chômeur",
  "lesson": 59,
  "fr": "un chômeur",
  "zh": "失業者",
  "note": "n.m.｜une chômeuse"
 },
 {
  "id": "L59_être_au_chômage",
  "lesson": 59,
  "fr": "être au chômage",
  "zh": "失業中",
  "note": "loc.｜"
 },
 {
  "id": "L59_être_à_la_retraite",
  "lesson": 59,
  "fr": "être à la retraite",
  "zh": "退休了",
  "note": "loc.｜"
 },
 {
  "id": "L59_près_de_la_moitié",
  "lesson": 59,
  "fr": "près de la moitié",
  "zh": "將近一半",
  "note": "loc.｜près de＋數量"
 },
 {
  "id": "L59_un_actif_sur_deux",
  "lesson": 59,
  "fr": "un actif sur deux",
  "zh": "每兩個工作人口就有一個",
  "note": "loc.｜A sur B"
 },
 {
  "id": "L59_pour_cent",
  "lesson": 59,
  "fr": "pour cent",
  "zh": "百分之…",
  "note": "loc.｜⛔ pourcent；le pourcentage"
 },
 {
  "id": "L59_un_secteur_d_activité",
  "lesson": 59,
  "fr": "un secteur d'activité",
  "zh": "產業、行業",
  "note": "n.m.｜"
 },
 {
  "id": "L59_devenir_indépendant",
  "lesson": 59,
  "fr": "devenir indépendant",
  "zh": "自己接案、當老闆",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_au_delà_de",
  "lesson": 59,
  "fr": "au-delà de",
  "zh": "除了…之外",
  "note": "loc.prép.｜更進一步"
 },
 {
  "id": "L59_gagner_en_liberté",
  "lesson": 59,
  "fr": "gagner en liberté",
  "zh": "變得更自由",
  "note": "loc.v.｜gagner en＋名詞"
 },
 {
  "id": "L59_la_rémunération",
  "lesson": 59,
  "fr": "la rémunération",
  "zh": "薪酬、報酬",
  "note": "n.f.｜比 salaire 正式"
 },
 {
  "id": "L59_se_sentir_utile",
  "lesson": 59,
  "fr": "se sentir utile",
  "zh": "覺得自己有用",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_redonner_du_sens_à_son_t",
  "lesson": 59,
  "fr": "redonner du sens à son travail",
  "zh": "讓工作重新有意義",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_J_ai_appris_l_italien_en",
  "lesson": 59,
  "fr": "J'ai appris l'italien en étudiant seul.",
  "zh": "我靠自學學會了義大利文。",
  "note": "方式｜Comment ? 怎麼學會的"
 },
 {
  "id": "L59_Il_étudie_toujours_en_éc",
  "lesson": 59,
  "fr": "Il étudie toujours en écoutant de la musique.",
  "zh": "他總是一邊聽音樂一邊念書。",
  "note": "同時｜兩件事一起做"
 },
 {
  "id": "L59_l_auto_formation",
  "lesson": 59,
  "fr": "l'auto-formation",
  "zh": "自學",
  "note": "n.f.｜也寫 autoformation"
 },
 {
  "id": "L59_un_cours_en_groupe",
  "lesson": 59,
  "fr": "un cours en groupe",
  "zh": "團體課",
  "note": "n.m.｜"
 },
 {
  "id": "L59_un_cours_particulier",
  "lesson": 59,
  "fr": "un cours particulier",
  "zh": "一對一的課",
  "note": "n.m.｜"
 },
 {
  "id": "L59_passer_par_une_école",
  "lesson": 59,
  "fr": "passer par une école",
  "zh": "透過學校（來學）",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_intégrer_une_école",
  "lesson": 59,
  "fr": "intégrer une école",
  "zh": "進一所學校",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_le_format_court",
  "lesson": 59,
  "fr": "le format court",
  "zh": "短影音、短篇",
  "note": "n.m.｜≠ le format long"
 },
 {
  "id": "L59_le_dispositif_d_accompag",
  "lesson": 59,
  "fr": "le dispositif d'accompagnement",
  "zh": "輔導機制",
  "note": "n.m.｜"
 },
 {
  "id": "L59_changer_de_secteur_d_act",
  "lesson": 59,
  "fr": "changer de secteur d'activité",
  "zh": "換產業",
  "note": "loc.v.｜changer de＋名詞"
 },
 {
  "id": "L59_tester_un_nouveau_métier",
  "lesson": 59,
  "fr": "tester un nouveau métier",
  "zh": "試做新工作",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_s_intéresser_à",
  "lesson": 59,
  "fr": "s'intéresser à",
  "zh": "對…感興趣",
  "note": "v.｜à un nouveau métier"
 },
 {
  "id": "L59_un_humoriste",
  "lesson": 59,
  "fr": "un humoriste",
  "zh": "諧星、搞笑藝人",
  "note": "n.m.｜une humoriste"
 },
 {
  "id": "L59_avoir_confiance_en_soi",
  "lesson": 59,
  "fr": "avoir confiance en soi",
  "zh": "有自信",
  "note": "loc.v.｜我：en moi"
 },
 {
  "id": "L59_se_concentrer_sur",
  "lesson": 59,
  "fr": "se concentrer sur",
  "zh": "專心在…",
  "note": "v.｜"
 },
 {
  "id": "L59_être_motivé",
  "lesson": 59,
  "fr": "être motivé",
  "zh": "有動力、有熱忱",
  "note": "loc.｜motivée"
 },
 {
  "id": "L59_mémoriser",
  "lesson": 59,
  "fr": "mémoriser",
  "zh": "記住、背下來",
  "note": "v.｜"
 },
 {
  "id": "L59_avoir_honte_de",
  "lesson": 59,
  "fr": "avoir honte de",
  "zh": "對…感到丟臉",
  "note": "loc.v.｜honte＝shame"
 },
 {
  "id": "L59_savoir_synthétiser",
  "lesson": 59,
  "fr": "savoir synthétiser",
  "zh": "會抓重點",
  "note": "loc.v.｜résumer 摘要"
 },
 {
  "id": "L59_le_savoir_être",
  "lesson": 59,
  "fr": "le savoir-être",
  "zh": "待人處事的態度",
  "note": "n.m.｜＝soft skills"
 },
 {
  "id": "L59_la_résolution_de_problèm",
  "lesson": 59,
  "fr": "la résolution de problème",
  "zh": "解決問題的能力",
  "note": "n.f.｜"
 },
 {
  "id": "L59_gérer_un_projet",
  "lesson": 59,
  "fr": "gérer un projet",
  "zh": "管理專案",
  "note": "loc.v.｜gérer＝處理、管"
 },
 {
  "id": "L59_l_adaptabilité",
  "lesson": 59,
  "fr": "l'adaptabilité",
  "zh": "適應力",
  "note": "n.f.｜s'adapter à"
 },
 {
  "id": "L59_maîtriser_ses_émotions",
  "lesson": 59,
  "fr": "maîtriser ses émotions",
  "zh": "控制情緒",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_ancrer_les_connaissances",
  "lesson": 59,
  "fr": "ancrer les connaissances",
  "zh": "把知識記牢",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_booster_l_apprentissage",
  "lesson": 59,
  "fr": "booster l'apprentissage",
  "zh": "讓學習更快更好",
  "note": "loc.v.｜來自英文 boost"
 },
 {
  "id": "L59_être_expert_en",
  "lesson": 59,
  "fr": "être expert en",
  "zh": "是…的專家",
  "note": "loc.｜experte；dans son domaine"
 },
 {
  "id": "L59_reprendre_des_études",
  "lesson": 59,
  "fr": "reprendre des études",
  "zh": "重新回去念書",
  "note": "loc.v.｜"
 },
 {
  "id": "L59_l_université_inter_âges",
  "lesson": 59,
  "fr": "l'université inter-âges",
  "zh": "各年齡都能念的大學",
  "note": "n.f.｜"
 },
 {
  "id": "L59_l_effet_placebo",
  "lesson": 59,
  "fr": "l'effet placebo",
  "zh": "安慰劑效應",
  "note": "n.m.｜"
 }
];
