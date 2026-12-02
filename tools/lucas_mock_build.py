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


def build_t3(wb, nlp):
    items, cat = [], ''
    for r in wb['T3练习'].iter_rows(values_only=True):
        r = tuple(r) + (None,) * 8
        if not r[4] or r[4] == '题目':
            continue
        cat = zh(r[2]) if r[2] else cat
        qf, qorig = fr(str(r[4]))
        note, intro, sides = parse_sides(r[6] or '')
        it = {'id': sid('l', str(r[4])), 'cat': cat, 'fr': qf, 'zh': zh(str(r[5] or '')).rstrip('？?') + '？', 'note': note, 'les': zh(str(r[3] or '')), 'sides': sides}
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
    for r in wb['口语T2'].iter_rows(values_only=True):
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
        if porig:
            it['orig'] = porig
        items.append(it)
    refs = [it for it in items] + [q for it in items for b in it['sides'] for q in b['pts']]
    for x, tk in zip(refs, tag(nlp, [x['fr'] for x in refs])):
        x['tok'] = tk
    return items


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
    print('口說二情境', len(t2), '個；問句', sum(len(b['pts']) for it in t2 for b in it['sides']), '句；改過法文',
          sum(1 for it in t2 for b in it['sides'] for q in b['pts'] if q.get('orig')) + sum(1 for it in t2 if it.get('orig')))
    print('口說三', len(t3), '題；論點', sum(len(p['pts']) for it in t3 for p in it['sides']), '條；改過法文',
          sum(1 for it in t3 for s in it['sides'] for p in s['pts'] if p.get('orig')) + sum(1 for it in t3 if it.get('orig')))


if __name__ == '__main__':
    main()
