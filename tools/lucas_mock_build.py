#!/usr/bin/env python3
"""lucas_mock_build.py — Lucas 學習資料 xlsx → mock.html 新分頁的資料（2026-12-02，規格 PRD_mock_lucas.md）
Owen：「我應該會很懶得點開那個 google sheet，所以想把全部東西整合進我的 mock 分頁」
現在做：💬 口說三（「T3练习」20 題 × 正反論點）→ assets/tcf/exam/lucas/t3.js（window.LT3，⛔ 在 assets/tcf/ 底下，不進 git）
       🛎 口說二情境（「口语T2」20 個情境 × 約 11 句問句）→ assets/tcf/exam/lucas/t2s.js（window.LT2S）
- 中文轉繁體台灣用法；法文錯字照標準法文改，原文留在 orig 欄（頁面上標出來）
- 法文論點用 spaCy 斷詞（跟模考原文同一套 tok 格式，點兩下能查字）
Lucas 每堂課會加題：新 xlsx 放進 assets/tcf/lucas/学习资料_Owen_*.xlsx（取檔名排序最後一份）→ 重跑本程式
用法：/opt/homebrew/bin/python3.11 tools/lucas_mock_build.py"""
import glob, hashlib, json, os, re, sys, unicodedata
import openpyxl, spacy
from opencc import OpenCC
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from exam_morph import tag

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'assets/tcf/exam/lucas')
cc = OpenCC('s2tw')   # ⛔ 不用 s2twp：它會把 支持→支援、類型→型別、社區→社群

# 法文：Lucas 原文 → 標準法文（只修錯字／標點，不改寫）
FR_FIX = [("l'histoire d'un pay.", "l'histoire d'un pays."), ('compétences spécialisée.', 'compétences spécialisées.'),
          ('Êtes-vous d,accord', 'Êtes-vous d’accord'), ('traditionnelles。', 'traditionnelles.')]
# 中文：簡轉繁之後還要人工修的（原文錯字、大陸用語）
ZH_FIX = [('瞭解', '了解'), ('倖福', '幸福'), ('屏幕', '螢幕'), ('聯繫', '聯絡'), ('讓孩子關於關注考試成績', '讓孩子過度關注考試成績'), ('互聯網', '網路'), ('網絡', '網路'), ('視頻', '視訊'), ('社交媒體', '社群媒體'),
          ('碎片時間', '零碎時間'), ('翻譯軟件', '翻譯 App'), ('信息', '資訊'), ('點贊', '按讚'), ('質量', '品質'), ('通過', '透過'),
          ('其它', '其他'), ('遠程', '遠距'), ('公交免費', '大眾運輸該免費嗎'), ('戲院和電影院更喜歡哪個', '劇場和電影院，比較喜歡哪個'),
          ('透過書就能了解一個國家', '只靠讀書就能了解一個國家嗎'), ('長期學習是職業成功的必要條件', '要讀很久的書，職業才會成功嗎'),
          ('孩子成績好，用金錢獎勵', '孩子成績好就給錢當獎勵，好嗎'), ('邊學習邊工作很難', '邊讀書邊工作很難嗎'), ('如何看待獨自旅行', '你怎麼看一個人旅行'),
          ('選擇素食', '越來越多人吃素，你怎麼看'), ('最重要的世界性問題', '現在世界上最重要的問題是什麼'), ('住鄉村比城市更愜意', '住鄉下比住城市愜意嗎'),
          ('網路讓人感覺到孤獨', '用網路會讓人覺得孤單嗎'), ('社群媒體讓人們更容易結交新朋友', '社群媒體讓人比較容易交到新朋友嗎'),
          ('遠程醫療值得信賴', '遠距看診可以信任嗎'), ('遠距醫療值得信賴', '遠距看診可以信任嗎'), ('不懂當地語言，也可以在當地生活', '不會當地語言也能在那裡生活嗎')]
# 單一觀點題的總論點 Lucas 沒給中文 → Claude 翻
INTRO_ZH = {'La protection de l’environnement est le problème mondial le plus important aujourd’hui.': '保護環境是今天世界上最重要的問題。'}
SIDE = {'正面': '正方', '正方': '正方', '反面': '反方', '反方': '反方'}


def sid(prefix, text):
    """穩定 id：Lucas 每堂課會在中間插新題，用位置編號的話舊進度會對到別題 → 用原文雜湊"""
    return prefix + hashlib.md5(re.sub(r'\W', '', text).encode()).hexdigest()[:6]


def zh(s):
    s = cc.convert(unicodedata.normalize('NFC', s).strip()).replace(',', '，')
    for a, b in ZH_FIX:
        s = s.replace(a, b)
    return s


def fr(s):
    s0 = re.sub(r'\s+', ' ', unicodedata.normalize('NFC', s).replace('\xa0', ' ')).strip()
    s1 = s0
    for a, b in FR_FIX:
        s1 = s1.replace(a, b)
    s1 = re.sub(r'\s*([?!])', r' \1', s1)                      # 法文問號前空一格
    if not re.search(r'[.?!»]$', s1):
        s1 += '.'
    bare = lambda x: re.sub(r'[\s.。?!,]', '', x)               # 只差標點不算改過（不標原文）
    return s1, (s0 if bare(s1) != bare(s0) else None)


def latin(s):
    return len(re.findall(r'[A-Za-zÀ-ÿ]', s)) > len(s) * .4


def parse_sides(txt):
    """Lucas 的格式不統一：正面/正方 標題、標題下一行常是一句中文主張、論點是「1.法文」下一行中文；
    有的題沒有正反（選一邊／單一觀點），有的用一句中文當第二邊的標題 → 一律轉成 sides。"""
    note, intro, sides, want_zh = [], None, [], None
    for raw in str(txt).split('\n'):
        ln = raw.strip()
        if not ln:
            continue
        if ln in SIDE:
            sides.append({'lab': SIDE[ln], 'claim': '', 'pts': []}); continue
        m = re.match(r'^(\d)\s*[.、]\s*(.+)$', ln)
        if m and latin(m.group(2)):
            if not sides:
                sides.append({'lab': '觀點', 'claim': '', 'pts': []})
            f, orig = fr(m.group(2))
            p = {'fr': f, 'zh': ''}
            if orig:
                p['orig'] = orig
            sides[-1]['pts'].append(p); want_zh = p; continue
        if latin(ln):                                           # 不帶編號的法文＝總論點（單一觀點題）
            intro = fr(ln)[0]; continue
        if want_zh is not None:
            want_zh['zh'] = zh(ln).rstrip('。') + '。'; want_zh = None; continue
        if '適合' in zh(ln) and not sides:
            note.append(zh(ln)); continue
        if sides and not sides[-1]['pts'] and not sides[-1]['claim']:
            sides[-1]['claim'] = zh(ln); continue
        lab = '反方' if sides else '觀點'
        sides.append({'lab': lab, 'claim': zh(ln), 'pts': []})
    return '；'.join(note), intro, sides


def rows_red(ws, i):
    """每列的值＋第 i 欄（課次）是不是紅字。Lucas 的習慣：紅字＝下堂課要練，上過就改回黑字（12-02、12-14 兩版對過）"""
    for cs in ws.iter_rows():
        c = cs[i] if len(cs) > i else None
        k = c.font.color if c is not None and c.value else None
        yield tuple(x.value for x in cs), bool(k is not None and k.type == 'rgb' and k.rgb == 'FFFF0000')


def build_t3(wb, nlp):
    items, cat = [], ''
    for r, red in rows_red(wb['T3练习'], 3):
        r = tuple(r) + (None,) * 8
        if not r[4] or r[4] == '题目':
            continue
        cat = zh(r[2]) if r[2] else cat
        qf, qorig = fr(str(r[4]))
        note, intro, sides = parse_sides(r[6] or '')
        it = {'id': sid('l', str(r[4])), 'cat': cat, 'fr': qf, 'zh': zh(str(r[5] or '')).rstrip('？?') + '？', 'note': note, 'les': zh(str(r[3] or '')), 'sides': sides}
        if red:
            it['nx'] = 1
        if qorig:
            it['orig'] = qorig
        if intro:
            it['intro'] = intro; it['introZh'] = INTRO_ZH.get(intro, '')
        items.append(it)
    # 斷詞：題目＋總論點＋每個論點
    refs = []
    for it in items:
        refs.append(it)
        if it.get('intro'):
            refs.append(('intro', it))
        refs += [p for s in it['sides'] for p in s['pts']]
    texts = [x[1]['intro'] if isinstance(x, tuple) else x['fr'] for x in refs]
    for x, tk in zip(refs, tag(nlp, texts)):
        if isinstance(x, tuple):
            x[1]['introTok'] = tk
        else:
            x['tok'] = tk
    return items


# ══ 🛎 口說二情境（口语T2）══
# Lucas 12-02 課堂：「一定是分區塊來問」「兩分鐘準備可以寫關鍵詞」「十到十二個問題」→ 每個情境的問句照他的順序分區塊
# ⚠️ 區塊名稱是 Claude 分的（Lucas 表上只有問句），數字＝連續幾句；句數對不上程式會停下來
T2_INFO = {   # Lucas 的短標題 → (區塊, 題目中文)；12-02 版多了 3 個情境，所以用標題對，不用位置
    'Ottawa旅游': ([('景點', 3), ('交通', 4), ('吃、活動、伴手禮', 3)], '我在旅行社工作。你對渥太華的旅遊行程有興趣，想問清楚（價格、條件、服務、包含哪些活動等）。'),
    '推荐一个城市去旅行': ([('城市和時間', 4), ('住宿', 2), ('餐廳', 2), ('景點', 1), ('交通', 2), ('收尾', 1)], '我們是同事。你在規劃一個週末，我推薦你一個我很熟的城市。你問我住宿、好餐廳、值得去的地方等等。'),
    '戏剧课': ([('地點和班級', 3), ('上課時間', 2), ('上課內容', 4), ('費用', 3)], '你的朋友每週上戲劇課，你也有興趣。報名之前，你問他課程怎麼安排、時間、費用和上課流程。'),
    '徒步俱乐部': ([('成員和頻率', 2), ('路線', 4), ('安全', 2), ('費用和集合', 3), ('其他活動', 1)], '我是你的朋友，參加了一個健行社。你對這個活動有興趣，問我怎麼運作（成員、去哪裡、難度等）。'),
    '照顾3岁孩子': ([('吃', 5), ('睡', 1), ('玩', 4), ('安全', 2)], '我是你的朋友，想請你週末幫我照顧 3 歲的女兒，你跟她有點熟。我會告訴你時間和要注意的事，你問我問題好好安排（吃飯、睡覺、活動等）。'),
    '附近商店': ([('買東西', 6), ('吃', 2), ('生活服務', 4)], '我是你的鄰居。你剛搬到溫哥華，想知道附近有哪些商店。問我吧。'),
    '公共交通': ([('交通方式和時間', 4), ('票和卡', 4), ('其他', 2)], '你剛到一個新城市，想了解大眾運輸，去問一位員工（交通方式、時刻、價格等）。'),
    '与中介沟通租房选择': ([('開場', 1), ('地點和環境', 5), ('規定和費用', 5)], '房屋仲介：你想租房子。問仲介有哪些選擇，像是價格、地點和租約條件。'),
    '通过地产中介出租自己的房子': ([('費用', 3), ('保險、維修、稅', 3), ('房客和房子', 3), ('仲介的服務', 3)], '我在房屋仲介公司工作。你想把公寓在假期租出去多賺一點，你問我問題（價格、出租期間、房客類型等）。'),
    '租车去度假': ([('車和手續', 4), ('費用', 4), ('取消和保險', 2)], '你去租車公司問度假要租車的事（價格、車型、保險）。'),
    '买车': ([('車的基本資料', 5), ('車況', 3), ('價格', 3)], '我是你的同事，我要賣車。你有興趣，問我車況、價格和配備。'),
    '远程工作': ([('時間安排', 4), ('設備、效率、聯絡', 4), ('困難和看法', 3)], '我是你的同事，每週有幾天在家上班。你想多了解，問我在家工作的事（時間安排、設備、怎麼安排等）。'),
    '公司情况': ([('公司組織', 3), ('我的工作', 4), ('培訓和福利', 2), ('員工餐廳和活動', 3)], '我是你的同事。你剛進公司，有些問題想問：公司組織、氣氛、員工餐廳等。'),
    '学业': ([('國家、多久、城市', 3), ('學校', 2), ('科系和目標', 4), ('其他', 3)], '你的朋友想到加拿大念書。你問他，好了解他的計畫：想念的科系、學業目標、想去的學校。'),
    '体育比赛经历分享': ([('比賽本身', 3), ('過程和感受', 5), ('平常訓練', 4)], '我是講法文的朋友，參加了一場運動比賽。你想多知道一點，問我比賽的經驗，還有怎麼為下一場比賽訓練。'),
    '推荐电影': ([('基本資料', 4), ('內容', 5), ('值不值得看', 2)], '我是你的朋友，剛在電影院看了一部電影。問我這部電影的細節，判斷值不值得去看（主題、主角、場次時間等）。'),
    '推荐书籍': ([('是哪一本', 3), ('內容', 6), ('整體評價', 2)], '你要替文學社的刊物寫一篇介紹書的文章。為了找點子，你跟一位講法文的朋友聊他最近讀的書。'),
    '推荐电视剧': ([('風格', 5), ('演員', 2), ('在哪裡看', 2), ('製作', 3)], '我是你的朋友。你想開始看一部影集，但拿不定主意，問我一些資訊好做決定（類型、演員、串流平台等）。'),
    '家庭私厨': ([], '我提供到府私廚服務。你要辦一場家庭晚餐，問我服務的細節（菜單、價格、設備等）。'),
    '加拿大工作节奏': ([], '你想了解加拿大的工作節奏。問我上班時間和休假的事。'),
    '魁北克生活经验': ([('適應', 4), ('習慣和人', 3), ('生活條件', 4), ('休閒', 1)], '我是你的朋友，兩年前搬到魁北克。你想去國外生活，問我的經驗（適應、困難、生活方式的改變等）。'),
    '挑选生日礼物': ([('興趣', 5), ('個性', 2), ('吃喝和居家', 3)], '我是你的朋友，邀你來參加我姊姊（或妹妹）的生日。你問我她的事，好挑一份合適的禮物（喜好、休閒、個性等）。'),
    '接机': ([('班機', 4), ('認人和聯絡', 2), ('行李和之後', 3)], '我是你的同事，這個週末沒辦法去機場接我爸媽。你說可以幫我，然後問我需要的資訊（日期、班機、長相穿著等）。'),
}
# 法文：只修錯字／文法／稱呼（旅行社那題問的是旅行社員工 → vous），原文留著
T2_FR_FIX = [('Vous vous intéressez à une touriste à Ottawa', 'Vous vous intéressez à un séjour touristique à Ottawa'),
             ('Lequel recommandes-tu le plus', 'Lequel recommandez-vous le plus'), ('restaurants locaux que tu recommandes', 'restaurants locaux que vous recommandez'),
             ('Vous cherchez à loue un', 'Vous cherchez à louer un'), ('(dates, vol. description', '(dates, vol, description'),
             ('ans quelle ville ou province', 'Dans quelle ville ou province'), ('Quel type de compétition as-tu participé', 'À quel type de compétition as-tu participé'),
             ('Combien est la caution', 'Quel est le montant de la caution'), ('Est-ce que le film est adapté pour voir en famille', 'Est-ce que c’est un film à voir en famille')]
T2_ZH_FIX = [('公交車', '公車'), ('夜班公交', '夜間公車'), ('公交卡', '交通卡'), ('公共交通', '大眾運輸'), ('公交', '公車'), ('便利店', '便利商店'),
             ('網課', '線上課'), ('線下課', '實體課'), ('軟件', '軟體'), ('團建', '團隊活動'), ('刷劇', '追劇'), ('航站樓', '航廈'), ('充值', '儲值'),
             ('手機應用', '手機 App'), ('食堂', '員工餐廳'), ('徒步旅行', '健行'), ('徒步', '健行'), ('出租自己的房子', '出租自己的房子'), ('Ottawa', '渥太華')]


def t2fr(s):
    s = re.sub(r'^[\s.。]+', '', str(s)).replace('？', '?')
    s = re.sub(r'\?(?=\S)', '? ', s)
    raw = fr(s)[0]
    for a, b in T2_FR_FIX:
        s = s.replace(a, b)
    f = fr(s)[0]
    return f, (raw if f != raw else None)


def t2zh(s):
    s = zh(re.sub(r'^[\s.。、]+', '', str(s)).replace('\n', ''))
    for a, b in T2_ZH_FIX:
        s = s.replace(a, b)
    return s


def build_t2(wb, nlp):
    items, cat = [], ''
    for r, red in rows_red(wb['口语T2'], 5):
        r = tuple(r) + (None,) * 8
        if not r[3] or r[3] == '题目':
            continue
        cat = t2zh(r[2]) if r[2] else cat
        n = len(items)
        key = re.sub(r'\s+', '', str(r[4]))
        if key not in T2_INFO:
            sys.exit('口语T2 有新情境「%s」→ 在 T2_INFO 加區塊和中文' % key)
        BL, ZHQ = T2_INFO[key]
        pf, porig = t2fr(r[3])
        lines = [x.strip() for x in str(r[6] or '').split('\n') if x.strip()]
        qs, seen, zq = [], set(), None
        for ln in lines:
            if latin(ln):
                f, orig = t2fr(ln)
                if zq is None or f in seen:          # Lucas 表上重複的句子（租房那題「價格可以商量嗎」兩次）只留一次
                    zq = None; continue
                q = {'fr': f, 'zh': t2zh(zq)}
                if orig:
                    q['orig'] = orig
                qs.append(q); seen.add(f); zq = None
            else:
                zq = ln
        blocks, i = [], 0
        for lab, k in BL:
            blocks.append({'lab': lab, 'pts': qs[i:i + k]}); i += k
        if i != len(qs):
            sys.exit('口语T2 第 %d 個情境（%s）有 %d 句，區塊表寫 %d 句 → 改 T2_INFO' % (n + 1, key, len(qs), i))
        frs = ' '.join(q['fr'] for q in qs)
        tu = len(re.findall(r'(?:-tu\b|\btu\b|\bt’|\bton\b|\bta\b|\btes\b|\btoi\b)', frs, re.I))
        vs = len(re.findall(r'(?:\bvous\b|\bvotre\b|\bvos\b)', frs, re.I))
        it = {'id': sid('s', key), 'cat': cat, 'title': t2zh(r[4]), 'fr': pf, 'zh': ZHQ, 'who': 'tu' if tu > vs else 'vous' if vs > tu else '', 'les': zh(str(r[5] or '')), 'sides': blocks}
        if red:
            it['nx'] = 1
        if porig:
            it['orig'] = porig
        items.append(it)
    refs = [it for it in items] + [q for it in items for b in it['sides'] for q in b['pts']]
    for x, tk in zip(refs, tag(nlp, [x['fr'] for x in refs])):
        x['tok'] = tk
    return items


# ══ 12-02 第二批：Owen「要能完全取代 Lucas 的網頁跟 sheet」══
# 🛎 口說二「T2 100问」→ t2q.js（照 Lucas 的大類／小類排）
# 💬 口說三「T3 句型结构参考」＋「表达法」＋萬用開頭結尾 → t3x.js
# 法文照標準法文修、原文留 orig；Lucas 沒給中文的例句 → Claude 翻（頁面標「Claude 翻」）
Q100_FR_FIX = [('Quel est le tariff', 'Quel est le tarif'), ('Est-ce queles', 'Est-ce que les'),
               ('Questions sur la situation des déplacements domicile-travail', 'Comment se passent les trajets domicile-travail ?')]
Q100_ZH_FIX = [('大廈', '大樓'), ('鐵站名稱', '地鐵站名稱'), ('價格式多少', '價格是多少'), ('菜市場', '傳統市場'), ('崗位', '職位'),
               ('物業費', '管理費'), ('公交方式', '大眾運輸方式'), ('公交運營時間', '大眾運輸營運時間'), ('乘坐需要辦卡與否', '要不要辦卡'),
               ('乘坐公交', '搭大眾運輸'), ('計劃', '計畫'), ('傢俱', '家具'), ('保質期', '保存期限'), ('著裝', '服裝'), ('工資', '薪水'), ('組織者', '主辦人'), ('週中', '平日'), ('工作日', '平日'), ('預定', '預約'), ('派送', '送貨'), ('退費', '退款')]


def q100zh(s):
    s = zh(str(s)).rstrip('？?').strip()
    for a, b in Q100_ZH_FIX:
        s = s.replace(a, b)
    return t2zh(s)


def build_q100(wb, nlp):
    secs, cat = [], None
    for r in wb['T2 100问'].iter_rows(values_only=True):
        r = tuple(r) + (None,) * 8
        if not r[4] or r[4] == '问题法语':
            continue
        if r[2]:
            cat = q100zh(r[2]); secs.append({'h': cat, 'rows': []})
        raw = re.sub(r'\s+', ' ', unicodedata.normalize('NFC', str(r[4])).replace('？', '?')).strip()
        f = raw
        for a, b in Q100_FR_FIX:
            f = f.replace(a, b)
        f = re.sub(r'\s*\?$', '', f).strip() + ' ?'
        row = {'lab': q100zh(r[3] or ''), 'fr': f, 'zh': q100zh(r[5] or '') + '？'}
        if re.sub(r'\s*\?\s*$', '', f) != re.sub(r'\s*\?\s*$', '', raw):
            row['orig'] = raw
        secs[-1]['rows'].append(row)
    rows = [x for s in secs for x in s['rows']]
    for x, tk in zip(rows, tag(nlp, [x['fr'] for x in rows])):
        x['tok'] = tk
    return secs


# 句型結構參考：Lucas 只給標題＋句型＋例句，例句中文 Claude 翻（用例句開頭對）
SX_FR_FIX = [('tandis que elle', 'tandis qu’elle'), ("l'une des meilleurs", "l'une des meilleures"), ('décider de farie', 'décider de faire')]
SX_ZH_FIX = [('喜歡做某事', '想做某事（j’aimerais＝我想要，不是「喜歡」）')]
SX_ZH = {
    'Le réchauffement climatique a des': '全球暖化對生物多樣性有嚴重的影響。所以必須趕快採取措施，減少溫室氣體排放。',
    'Il faut d\'abord sensibiliser': '首先要讓民眾意識到保護環境的必要，然後提供他們有效行動需要的工具。',
    'La première étape consiste': '第一步是找出問題的原因，接著才能思考可能的解決辦法。',
    'Comme les conditions de travail': '因為工作條件變差，很多員工離開了公司。',
    'La pollution de l\'air a des': '空氣污染對公共衛生影響很嚴重，因此採取更嚴格的環境政策非常重要。',
    'L\'augmentation des loyers': '大城市房租上漲，讓中產階級越來越住不起；結果很多居民被迫搬到更遠的郊區。',
    'Le télétravail offre de nombreux': '遠距工作有很多好處，像是少了通勤、比較能兼顧工作和生活。不過它也有缺點，例如跟人隔絕、很難把工作和休閒時間分開。',
    'La technologie améliore sans cesse': '科技不斷提升企業的效率，但也可能讓一些傳統工作消失，尤其是低技術的產業。',
    'Les récentes avancées dans le domaine': '醫學最近的進步讓一些原本治不好的病能治好了，但也引發人體實驗方面的倫理問題。',
    'La mondialisation permet': '全球化讓各國能交流想法和文化；此外，它讓企業更容易進入新市場，促進經濟發展。',
    'Le gouvernement a lancé': '政府推出一系列經濟改革，想在危機後振興經濟；另外，也應該推出社會政策保護最弱勢的人。',
    'Une alimentation équilibrée serait': '均衡飲食不只對預防疾病很重要，對長期維持身心健康也很重要。',
    'C’est l’innovation technologique': '正是科技創新會改變我們生活和工作的方式。',
    'C’est la créativité dans le travail': '我們該激發的，正是工作上的創造力，這樣才能找到創新的解決辦法。',
    'Le problème serait trop grave': '這個問題太嚴重了，不能忽視。',
    'La technologie joue un rôle': '科技在教育上扮演重要的角色。',
    'L’éducation écologique serait': '環境教育可能是讓年輕人有環保意識最好的方法之一。',
    'De nos jours, la société devient': '現在社會變得越來越現代、越來越有活力。',
    'D’un côté, vivre en ville': '一方面，住在城市機會比較多；另一方面，那裡的生活常常壓力很大。',
    'Les bénéfices de l\'intelligence': '人工智慧的好處大於壞處，因為它能改善工業流程、讓日常生活更方便，還在醫學和研究領域開啟新的可能。',
    'Je voudrais souligner': '我想強調教育的重要，因為教育是未來的關鍵，讓每個人都有發揮潛力、對社會做出正面貢獻的工具。',
    'Il faudrait faire quelque chose pour encourager': '應該做點什麼來鼓勵科技創新，像是投資研究、支持推動社會進步的新創公司。',
    'J\'aimerais faire quelque chose': '我想做點什麼，在學校推廣健康飲食，因為更好的營養教育可以預防很多飲食不良造成的疾病，也能提升年輕人的生活品質。',
    'Il est indispensable que les étudiants': '學生一定要能有效使用數位工具。',
    'Il est indispensable que les enfants': '孩子一定要受到保護，遠離危險。',
    'Bien que les nouvelles technologies': '雖然新科技有好處，但也可能讓人更孤立，減少真正的人際互動。',
    'Nous devons investir dans': '我們必須投資教育和職業訓練，讓年輕世代更能面對未來經濟和科技的挑戰。',
    'En faisant du sport': '規律運動就能保持健康。',
    'Le télétravail permet aux employés': '遠距工作讓員工能把時間安排得更好。',
    'Les méthodes d\'enseignement': '教學方法直接影響學生的學習動機。',
    'Le tourisme a un impact': '觀光對當地經濟有正面的影響。',
    'Les transports publics contribuent': '大眾運輸有助於減少空氣污染。',
    'Le manque de sommeil': '睡眠不足可能傷害健康。',
    'Les habitants peuvent profiter': '居民可以利用綠地放鬆。',
    'De nombreuses entreprises cherchent': '很多公司想辦法降低營運成本。',
    'Il est important d\'essayer': '試著理解別人的意見很重要。',
    'Certaines entreprises décident': '有些公司決定讓員工遠距工作。',
    'Les étudiants devraient participer': '學生應該參加學校活動。',
    'Les embouteillages empêchent': '塞車讓很多員工沒辦法準時上班。',
    'Les entreprises devraient offrir': '公司應該提供員工更多培訓機會。',
}


def sxzh(f):
    n = lambda x: x.replace('’', "'")
    for k, v in SX_ZH.items():
        if n(f).startswith(n(k)):
            return v
    sys.exit('句型結構參考有新例句沒有中文 → 在 SX_ZH 加：' + f[:60])


def fixfr(s, fixes):
    s0 = re.sub(r'\s+', ' ', unicodedata.normalize('NFC', s).replace('\xa0', ' ')).strip()
    s1 = s0
    for a, b in fixes:
        s1 = s1.replace(a, b)
    q = lambda x: x.replace('‘', "'").replace('’', "'")
    return s1, (s0 if q(s1) != q(s0) else None)


def build_sx(wb, nlp):
    secs = []
    for r in wb['T3 句型结构参考'].iter_rows(values_only=True):
        r = tuple(r) + (None,) * 6
        no = str(r[1] or '')
        if not r[2] or no in ('序号', '1.0'):      # 1.0 議論文樣本 → 放在「萬用開頭結尾」
            continue
        labs, rows = [], []
        for ln in str(r[2]).split('\n'):
            ln = ln.strip()
            if not ln:
                continue
            cjk = re.search(r'[一-鿿]', ln)
            is_ex = re.search(r'[^.]\.$', ln) and len(ln) > 25
            if is_ex:
                f, orig = fixfr(ln, SX_FR_FIX)
                row = {'k': 'ex', 'fr': f, 'zh': sxzh(f)}
                if orig:
                    row['orig'] = orig
                rows.append(row)
            elif cjk or re.match(r"^It's", ln):
                labs.append(zh(ln))
            else:
                f, orig = fixfr(ln, SX_FR_FIX)
                row = {'k': 'pat', 'fr': f}
                if orig:
                    row['orig'] = orig
                rows.append(row)
        h = '・'.join(labs)
        for a, b in SX_ZH_FIX:
            h = h.replace(a, b)
        secs.append({'h': h, 'no': int(float(no)) if re.match(r'^[\d.]+$', no) else 0, 'rows': rows})
    return secs


# 表达法：一行「法文 中文」；Lucas 只寫法文的那幾行 → Claude 補中文
EX_FR_FIX = [('jouer au échecs', 'jouer aux échecs'), ('jouer au cartes', 'jouer aux cartes'), ('faire la natation', 'faire de la natation'),
             ('jouer au piano', 'jouer du piano'), ('après faire', 'après avoir fait'), ('ll y a', 'Il y a'), ('l‘', "l'")]
EX_ZH_FIX = [('...', '…'), ('中文12點', '中午 12 點'), ('晚上12點', '半夜 12 點')]
EX_ZH = {'à pied': '走路', 'à vélo': '騎腳踏車', 'à bicyclette': '騎腳踏車', 'à moto': '騎機車', 'à cheval': '騎馬', 'en voiture': '開車／坐車',
         'en bus': '坐公車', 'en taxi': '坐計程車', 'en métro': '坐地鐵', 'en train': '坐火車', 'en avion': '坐飛機', 'en bateau': '坐船', 'en rollers': '溜直排輪',
         '15h00 (quinze heures)': '15 點（下午 3 點）', '15h30 (quinze heures et demie, quinze heures trente)': '15 點半',
         '15h15 (quinze heures et quart, quinze heures quinze)': '15 點 15 分', '15h45 (seize heures moins le quart, quinze heures quarante-cinq)': '15 點 45 分（差一刻 16 點）',
         '15h20(quinze heures vingt)': '15 點 20 分', '9h00 du matin': '早上 9 點', "3h00 de l'après-midi": '下午 3 點',
         "avant-hier / hier / aujourd'hui / demain/ après-demain": '前天／昨天／今天／明天／後天', 'avant de faire': '做…之前', 'après avoir fait': '做完…之後',
         'depuis 5 ans': '5 年了（從過去一直到現在）', "pendant 5 mois, l'année dernière": '去年那 5 個月（過去的一段時間）', 'dans 5 ans': '5 年後', 'Il y a 5 ans': '5 年前',
         'il fait beau/ mauvais': '天氣好／不好', 'il pleut': '下雨', 'il neige': '下雪', 'Il fait du vent': '颳風', 'Il fait du soleil': '出太陽', 'il fait chaud': '很熱',
         'il fait froid': '很冷', 'il fait 15 degrés': '15 度', 'il pleuvra': '會下雨（未來）', 'il fera du vent': '會颳風（未來）', 'Il pleuvait': '當時在下雨（過去）'}
EX_TITLE = {'au sud de': '方位', 'lundi': '星期', 'janvier': '月份', 'Bon voyage': '祝福', 'jouer au football': '運動和樂器', 'depuis': '一段時間：depuis／pendant／dans／il y a'}


def build_ex(wb, nlp):
    secs = []
    for r in wb['表达法'].iter_rows(values_only=True):
        r = tuple(r) + (None,) * 4
        if not r[2] or r[2] == '表达法':
            continue
        title, rows, seen = None, [], set()
        for i, ln in enumerate(str(r[2]).split('\n')):
            ln = re.sub(r'\s+', ' ', unicodedata.normalize('NFC', ln)).strip()
            if not ln:
                continue
            cjk = re.search(r'[一-鿿]', ln)
            lat = re.search(r'[A-Za-zÀ-ÿ]', ln)
            ln = re.sub(r'(\d)\(', r'\1 (', ln).replace('ll y a', 'Il y a')
            if cjk and lat and re.match(r'^[\u4e00-\u9fff]', ln) and re.search(r'[:：]\s*[A-Za-zÀ-ÿ]', ln):
                z, f = re.split(r'\s*[:：]\s*', ln, 1)
                rows.append({'k': 'ex', 'fr': fixfr(f, EX_FR_FIX)[0], 'zh': zh(z).replace(' ', '')}); continue
            if cjk and not lat or (cjk and re.search(r'\+\s*[一-鿿]', ln)) or re.match(r'^\d+小', ln):
                if i == 0 and not re.search(r'\+', ln):
                    title = zh(ln)
                else:
                    rows.append({'k': 'h', 'zh': zh(ln).replace('...', '…')})
                continue
            if cjk and re.match(r'^[一-鿿]', ln):          # 「只有月份: en septembre」
                z, f = re.split(r'\s*[:：]\s*', ln, 1)
                f0, orig = fixfr(f, EX_FR_FIX)
                rows.append({'k': 'ex', 'fr': f0, 'zh': zh(z)}); continue
            if cjk:                                                 # 「au sud de 在...的南边, dans le sud de 在...的南部地区」→ 拆兩組
                for m in re.finditer(r'([^,一-鿿]+?)\s*([一-鿿][^,]*)(?:,|$)', ln):
                    f0, orig = fixfr(m.group(1).strip(), EX_FR_FIX)
                    z = zh(m.group(2).strip())
                    for a, b in EX_ZH_FIX:
                        z = z.replace(a, b)
                    if f0.startswith("dans l'ouest"):
                        z = z.replace('東部', '西部')
                    if f0.lower() in seen:
                        continue
                    z = z.replace('騎自行車', '騎腳踏車').replace('國際象棋', '西洋棋').replace('玩撲克', '玩牌')
                    seen.add(f0.lower()); rows.append(dict({'k': 'ex', 'fr': f0, 'zh': z}, **({'orig': orig} if orig else {})))
                continue
            f0 = re.sub(r'\s*\((?:for|after|\s*\d+\s*ago|Have)[^)]*[)）]', '', ln)
            f0 = re.sub(r'\s*\(\s*5 ago\s*\)', '', f0)
            f0, orig = fixfr(f0, EX_FR_FIX)
            if f0.lower() in seen:
                continue
            seen.add(f0.lower())
            nz = lambda x: re.sub(r'\s', '', x)
            row = {'k': 'ex', 'fr': f0, 'zh': next((v for k, v in EX_ZH.items() if nz(k) == nz(f0)), '')}
            if 'Have a nice day' in ln:
                row['zh'] = '祝你有美好的一天'
            if orig:
                row['orig'] = orig
            if not row['zh']:
                sys.exit('表达法有一行沒有中文 → 在 EX_ZH 加：' + f0)
            rows.append(row)
        if not title:
            first = next((x['fr'] for x in rows if x['k'] == 'ex'), '')
            title = next((v for k, v in EX_TITLE.items() if first.startswith(k)), '')
            if not title:
                h = next((x for x in rows if x['k'] == 'h'), None)
                title = next((v for k, v in EX_TITLE.items() if h and h['zh'].startswith(k)), '表達法')
        secs.append({'h': title, 'rows': rows})
    return secs


# 萬用開頭結尾（Owen 12-02：「不到超頂，但是可以保底 B2」）
# ⛔ 每一塊都出自 Lucas 的表（議論文樣本＋句型結構參考第 N 條），Claude 只做組裝和修正；空格讓 Owen 填自己的內容
UNIV = [
    {'h': '開頭：點題', 'rows': [
        {'fr': 'Dans la société actuelle, ce phénomène a déclenché de vifs débats.', 'zh': '在現今社會，這個現象引發了熱烈的討論。', 'src': 'Lucas 議論文樣本', 'orig': 'Dans la société actuelle, un phénomène a déclenché de vifs débats.'},
        {'fr': 'De nos jours, … devient de plus en plus …', 'zh': '現在，……變得越來越……（另一種開場）', 'src': 'Lucas 句型 11'}]},
    {'h': '開頭：兩邊的人怎麼想', 'rows': [
        {'fr': 'Certains affirment que …, tandis que d’autres pensent au contraire que …', 'zh': '有些人認為……，另一些人則相反，覺得……', 'src': 'Lucas 議論文樣本', 'orig': 'Certains se soutiennent en affirmant que … tandis que d’autres réfutent en disant que …'}]},
    {'h': '開頭：我的立場', 'rows': [
        {'fr': 'De mon point de vue, …', 'zh': '在我看來，……', 'src': 'Lucas 議論文樣本'}]},
    {'h': '中間：選一邊（三點）', 'rows': [
        {'fr': 'Tout d’abord, … Ensuite, … Enfin, …', 'zh': '首先……接著……最後……（每點：論點＋說明＋例子）', 'src': 'Lucas 議論文樣本'}]},
    {'h': '中間：兩邊都講', 'rows': [
        {'fr': 'D’un côté, … Mais de l’autre côté, …', 'zh': '一方面……但另一方面……', 'src': 'Lucas 議論文樣本'},
        {'fr': 'De plus, … / Par ailleurs, …', 'zh': '此外……／另外……（同一點再補一句）', 'src': 'Lucas 句型 5'},
        {'fr': 'Néanmoins, … / Cependant, …', 'zh': '不過……（轉到另一邊）', 'src': 'Lucas 句型 4'}]},
    {'h': '結尾', 'rows': [
        {'fr': 'En conclusion, bien que … (subjonctif), de mon point de vue, …', 'zh': '總之，雖然……（虛擬式），但在我看來……', 'src': 'Lucas 議論文樣本＋句型 18'},
        {'fr': 'Il faudrait donc …', 'zh': '所以應該……（給一個建議收尾）', 'src': 'Lucas 句型 15'}]},
]


def build_t3x(wb, nlp):
    sx, ex = build_sx(wb, nlp), build_ex(wb, nlp)
    rows = [x for s in UNIV + sx + ex for x in s['rows'] if x.get('fr')]
    for x, tk in zip(rows, tag(nlp, [x['fr'] for x in rows])):
        x['tok'] = tk
    return {'univ': UNIV, 'sx': sx, 'ex': ex}


def main():
    f = sorted(glob.glob(os.path.join(ROOT, 'assets/tcf/lucas/学习资料_Owen_*.xlsx')))[-1]
    wb = openpyxl.load_workbook(f, read_only=True)
    nlp = spacy.load('fr_core_news_md')
    os.makedirs(OUT_DIR, exist_ok=True)
    t3 = build_t3(wb, nlp)
    js = '/* 自動產生：tools/lucas_mock_build.py（來源 %s；⛔ 不要手改、不進 git） */\nwindow.LT3=' % os.path.basename(f) + \
         json.dumps({'items': t3}, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(OUT_DIR, 't3.js'), 'w', encoding='utf-8').write(js)
    t2 = build_t2(wb, nlp)
    js = '/* 自動產生：tools/lucas_mock_build.py（來源 %s；⛔ 不要手改、不進 git） */\nwindow.LT2S=' % os.path.basename(f) + \
         json.dumps({'items': t2}, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(OUT_DIR, 't2s.js'), 'w', encoding='utf-8').write(js)
    q = build_q100(wb, nlp)
    open(os.path.join(OUT_DIR, 't2q.js'), 'w', encoding='utf-8').write(
        '/* 自動產生：tools/lucas_mock_build.py（來源 %s；⛔ 不要手改、不進 git） */\nwindow.LT2Q=' % os.path.basename(f) +
        json.dumps({'secs': q}, ensure_ascii=False, separators=(',', ':')) + ';\n')
    x = build_t3x(wb, nlp)
    open(os.path.join(OUT_DIR, 't3x.js'), 'w', encoding='utf-8').write(
        '/* 自動產生：tools/lucas_mock_build.py（來源 %s；⛔ 不要手改、不進 git） */\nwindow.LT3X=' % os.path.basename(f) +
        json.dumps(x, ensure_ascii=False, separators=(',', ':')) + ';\n')
    # 🎯 口說二選擇題：小鎮問句題庫（寶典＋Lucas 100 問，218 句；tools/t2_ask_build.py 產生）加斷詞 → 模考頁點兩下能查字
    src = os.path.join(ROOT, 'assets/tcf/exam_isle/t2_ask.js')
    t = open(src, encoding='utf-8').read()
    A = json.loads(t[t.index('=') + 1:].rstrip().rstrip(';'))
    for it, tk in zip(A['items'], tag(nlp, [it['fr'] for it in A['items']])):
        it['tok'] = tk
    open(os.path.join(OUT_DIR, 't2ask.js'), 'w', encoding='utf-8').write(
        '/* 自動產生：tools/lucas_mock_build.py（來源 exam_isle/t2_ask.js；⛔ 不要手改、不進 git） */\nwindow.LT2A=' +
        json.dumps(A, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('問句選擇題', len(A['items']), '句')
    print('100 問', sum(len(s['rows']) for s in q), '句／', len(q), '大類；改過法文', sum(1 for s in q for r in s['rows'] if r.get('orig')))
    print('句型', len(x['sx']), '條；表達法', len(x['ex']), '組', sum(len(s['rows']) for s in x['ex']), '行')
    print('口說二情境', len(t2), '個；問句', sum(len(b['pts']) for it in t2 for b in it['sides']), '句；改過法文',
          sum(1 for it in t2 for b in it['sides'] for q in b['pts'] if q.get('orig')) + sum(1 for it in t2 if it.get('orig')))
    print('口說三', len(t3), '題；論點', sum(len(p['pts']) for it in t3 for p in it['sides']), '條；改過法文',
          sum(1 for it in t3 for s in it['sides'] for p in s['pts'] if p.get('orig')) + sum(1 for it in t3 if it.get('orig')))


if __name__ == '__main__':
    main()
