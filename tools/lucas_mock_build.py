#!/usr/bin/env python3
"""lucas_mock_build.py — Lucas 學習資料 xlsx → mock.html 新分頁的資料（2026-12-02，規格 PRD_mock_lucas.md）
Owen：「我應該會很懶得點開那個 google sheet，所以想把全部東西整合進我的 mock 分頁」
現在做：💬 口說三（「T3练习」20 題 × 正反論點）→ assets/tcf/exam/lucas/t3.js（window.LT3，⛔ 在 assets/tcf/ 底下，不進 git）
- 中文轉繁體台灣用法；法文錯字照標準法文改，原文留在 orig 欄（頁面上標出來）
- 法文論點用 spaCy 斷詞（跟模考原文同一套 tok 格式，點兩下能查字）
Lucas 每堂課會加題：新 xlsx 放進 assets/tcf/lucas/学习资料_Owen_*.xlsx（取檔名排序最後一份）→ 重跑本程式
用法：/opt/homebrew/bin/python3.11 tools/lucas_mock_build.py"""
import glob, json, os, re, sys, unicodedata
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
          ('其它', '其他'), ('遠程', '遠距'), ('戲院和電影院更喜歡哪個', '劇場和電影院，比較喜歡哪個'),
          ('透過書就能了解一個國家', '只靠讀書就能了解一個國家嗎'), ('長期學習是職業成功的必要條件', '要讀很久的書，職業才會成功嗎'),
          ('孩子成績好，用金錢獎勵', '孩子成績好就給錢當獎勵，好嗎'), ('邊學習邊工作很難', '邊讀書邊工作很難嗎'), ('如何看待獨自旅行', '你怎麼看一個人旅行'),
          ('選擇素食', '越來越多人吃素，你怎麼看'), ('最重要的世界性問題', '現在世界上最重要的問題是什麼'), ('住鄉村比城市更愜意', '住鄉下比住城市愜意嗎'),
          ('網路讓人感覺到孤獨', '用網路會讓人覺得孤單嗎'), ('社群媒體讓人們更容易結交新朋友', '社群媒體讓人比較容易交到新朋友嗎'),
          ('遠程醫療值得信賴', '遠距看診可以信任嗎'), ('遠距醫療值得信賴', '遠距看診可以信任嗎'), ('不懂當地語言，也可以在當地生活', '不會當地語言也能在那裡生活嗎')]
# 單一觀點題的總論點 Lucas 沒給中文 → Claude 翻
INTRO_ZH = {'La protection de l’environnement est le problème mondial le plus important aujourd’hui.': '保護環境是今天世界上最重要的問題。'}
SIDE = {'正面': '正方', '正方': '正方', '反面': '反方', '反方': '反方'}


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
        it = {'id': 'l%d' % (len(items) + 1), 'cat': cat, 'fr': qf, 'zh': zh(str(r[5] or '')).rstrip('？?') + '？', 'note': note, 'sides': sides}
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


def main():
    f = sorted(glob.glob(os.path.join(ROOT, 'assets/tcf/lucas/学习资料_Owen_*.xlsx')))[-1]
    wb = openpyxl.load_workbook(f, read_only=True)
    nlp = spacy.load('fr_core_news_md')
    os.makedirs(OUT_DIR, exist_ok=True)
    t3 = build_t3(wb, nlp)
    js = '/* 自動產生：tools/lucas_mock_build.py（來源 %s；⛔ 不要手改、不進 git） */\nwindow.LT3=' % os.path.basename(f) + \
         json.dumps({'items': t3}, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(OUT_DIR, 't3.js'), 'w', encoding='utf-8').write(js)
    print('口說三', len(t3), '題；論點', sum(len(p['pts']) for it in t3 for p in it['sides']), '條；改過法文',
          sum(1 for it in t3 for s in it['sides'] for p in s['pts'] if p.get('orig')) + sum(1 for it in t3 if it.get('orig')))


if __name__ == '__main__':
    main()
