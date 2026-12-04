#!/usr/bin/env python3
"""late_band_vocab.py — 聽力後段常見生字 → mock.html「📘 高頻單字」一起背（2026-12-04）
Owen：「做成單字練習」（接 research/2026-12-04_TCF聽力前後段難度分析.md：後段每 8 字 1 個沒見過，一半是串連字）
挑字：字的圖鑑（dex/*.js）裡，聽力第 20–39 題出現在最多「不同句子」的字（NOUN/VERB/ADJ/ADV）
  ⛔ 去掉：筆記／chunks／sentences 已經有的、Lucas 444 已經有的、gloss 沒中文的、太短的
例句：⛔ 只用考題原句（聽力 20–39 題優先），中文用已翻好的（dex 第 7 欄、_dexzh/*.json）；沒中文的列進 _dexzh/work_late.json 給人翻
輸出：assets/tcf/exam/vocab/late_band.js（window.LV_LATE，⛔ 在 assets/tcf/ 底下，不進 git）
用法：/opt/homebrew/bin/python3.11 tools/late_band_vocab.py [字數，預設 80]
"""
import json, os, re, sys, glob, unicodedata, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = os.path.join(ROOT, 'assets/tcf/exam')
OUT = os.path.join(E, 'vocab/late_band.js')
N = int(sys.argv[1]) if len(sys.argv) > 1 else 80
fold = lambda s: unicodedata.normalize('NFD', s.lower().replace('’', "'")).encode('ascii', 'ignore').decode()


def hsh(s):
    h = 0
    for c in s:
        h = (h * 31 + ord(c)) & 0xFFFFFFFF
    n, out = h, ''
    while True:
        n, r = divmod(n, 36); out = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + out
        if not n: return out


def js_obj(path, start):
    t = open(path, encoding='utf-8').read(); i = t.index(start) + len(start)
    return t, i


# ── 資料 ──
S, K = [], {}
for f in sorted(glob.glob(os.path.join(E, 'dex/*.js'))):
    t = open(f, encoding='utf-8').read()
    if 'TCF_DEX_LOAD(' not in t: continue
    o = json.loads(t[t.index('{', t.index('TCF_DEX_LOAD(')):t.rindex('}') + 1])
    base = len(S); S += o['S']
    for k, v in o['K'].items():
        K.setdefault(k, []).extend([[base + x[0]] + x[1:] for x in v])
t = open(os.path.join(E, 'gloss.js'), encoding='utf-8').read()
GLOSS = json.loads(t[t.index('{'):t.rindex('}') + 1])
t = open(os.path.join(E, 'vocab/lucas_page.js'), encoding='utf-8').read()
LUCAS = {w['k'].lower() for w in json.loads(t[t.index('{'):t.rindex('}') + 1])['words']}
ZH = {}
for f in glob.glob(os.path.join(E, '_dexzh/*.json')):
    b = os.path.basename(f)
    if b.startswith('work') or b == 'drop.json': continue
    ZH.update(json.load(open(f, encoding='utf-8')))
known = set()
for f in ['french_notes.html', 'chunks.js', 'sentences.js']:
    known.update(re.findall(r"[a-z]+", fold(re.sub(r'<[^>]+>', ' ', open(os.path.join(ROOT, f), encoding='utf-8').read()))))

# ── 挑字 ──
# 同一段錄音在好幾套重複出現 → 以「題目原文」去重算題數（不是算句數：一段錄音講 8 次 marcheur 不代表常考）
L = json.load(open(os.path.join(E, 'listening.json'), encoding='utf-8'))
QID = {(t['id'], q['q']): fold(q.get('script_fr') or '')[:150] for t in L['tests'] for q in t['questions']}
# 一眼就是 A1–A2 的字（人工看過；判斷依據：前段也常出現、或課本前幾課就有，只是筆記沒寫到）
BASIC = {'chanson', 'garçon', 'image', 'kilomètre', 'minute', 'fruit', 'moderne', 'parent', 'terminer', 'décider', 'coûter',
         'joueur', 'sportif', 'parisien', 'capable', 'québécois', 'patient', 'musical', 'national', 'peut-être', 'estime'}
late = lambda s: s[2] == 'l' and 20 <= s[1] <= 39
cand = []
for k, hits in K.items():
    lem, pos = k.split('|')
    if pos not in ('NOUN', 'VERB', 'ADJ', 'ADV') or len(lem) < 5 or lem in BASIC or not re.fullmatch(r"[a-zàâäçéèêëîïôöùûüÿœæ\-]+", lem): continue
    if fold(lem) in known or k.lower() in LUCAS: continue
    g = GLOSS.get(k) or ''
    if not g or '的變化' in g: continue
    qs = lambda f: {QID.get((S[h[0]][0], S[h[0]][1]), S[h[0]][0]) for h in hits if S[h[0]][2] == 'l' and f(S[h[0]][1])}
    nl, ne = len(qs(lambda q: 20 <= q <= 39)), len(qs(lambda q: q <= 19))
    if nl >= 3 and ne < 0.45 * nl: cand.append((nl, ne, k, g, ne))   # 前段也一樣常見的＝基本字，不收
cand.sort(key=lambda x: (-x[0], -x[1]))
pick = cand[:N]


def zh_of(s):
    return (s[6] if len(s) > 6 and s[6] else '') or ZH.get(hsh(s[3].strip()), '')


BAD = re.compile(r'聽錯|殘句|不完整|併在一起|不通')
# ── 例句：後段聽力優先、有中文優先、長度 8–25 字、不要被截斷的 ──
words, need = [], []
for n, na, k, g, ne in pick:
    lem, pos = k.split('|')
    rows, seen = [], set()
    for h in K[k]:
        s = S[h[0]]; fr = s[3].strip(); key = re.sub(r'[^a-z]', '', fold(fr))[:30]   # 同一句逐字稿兩種寫法（C'est à dire／C'était dire）只留一句
        if s[2] != 'l' or key in seen or re.search(r'\bQuestions?\b', fr) or BAD.search(zh_of(s)): continue   # 題幹、逐字稿聽錯的不當例句
        seen.add(key); nw = len(fr.split())
        rows.append((not late(s), not zh_of(s), fr.endswith('?') or fr.endswith('？'), '…' in fr, nw < 6, abs(nw - 14), s, h))
    rows.sort(key=lambda r: r[:6])
    ex = []
    for r in rows:
        s, h = r[6], r[7]
        if len(ex) >= 3: break
        if ex and not zh_of(s): continue   # 已經有翻好的例句，就不再拿沒中文的（後段錄音很多逐字稿糊掉）
        ex.append({'fr': s[3].strip(), 'zh': zh_of(s), 'a': s[3][h[1]:h[2]], 's': h[1] - (len(s[3]) - len(s[3].lstrip())),
                   'src': '聽力 %s 第 %d 題' % (s[0].replace('co_', 'Test '), s[1]), 't': [s[4], s[5]] if len(s) > 5 else None})
        if not ex[-1]['zh']: need.append({'h': hsh(s[3].strip()), 'k': k, 'src': s[0] + ':' + str(s[1]), 'fr': s[3].strip()})
    words.append({'k': k, 'd': lem, 'say': lem, 'pos': pos, 'zh': g, 'banks': ['late'], 'col': None, 'late': n, 'ex': ex})

json.dump(need, open(os.path.join(E, '_dexzh/work_late.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
if '--list' in sys.argv or need:
    for c in pick: print(c[0], c[4], c[2], c[3])
    print('挑了', len(words), '字；例句缺中文', len(need), '句 → _dexzh/work_late.json（翻好寫 _dexzh/late_*.json 再跑一次）')
    if need: sys.exit(0)

# ── 斷詞（跟模考原文同一套 tok，例句才能點兩下查字）──
import spacy
from exam_morph import tag
nlp = spacy.load('fr_core_news_md')
texts = [x['fr'] for w in words for x in w['ex']]
toks = iter(tag(nlp, texts))
for w in words:
    w['lex'], w['cz'] = [], []
    for x in w.pop('ex'):
        w['lex'].append({'fr': x['fr'], 'zh': x['zh'], 'tok': next(toks), 'src': x['src']})
        if x['a'] and x['fr'][x['s']:x['s'] + len(x['a'])] == x['a']:
            w['cz'].append({'fr': x['fr'], 'zh': x['zh'], 'a': x['a'], 's': x['s'], 'k': 'lex'})
js = '/* 自動產生：tools/late_band_vocab.py（⛔ 不要手改） */\nwindow.LV_LATE=' + \
     json.dumps({'n': len(words), 'words': words}, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(OUT, 'w', encoding='utf-8').write(js)
print(len(words), '字、', len(texts), '句例句 →', OUT)
