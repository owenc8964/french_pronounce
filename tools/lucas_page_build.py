#!/usr/bin/env python3
"""lucas_page_build.py — mock.html「📘 高頻單字」分頁的資料（2026-12-01，規格 PRD_mock_vocab.md）
讀 assets/tcf/exam/vocab/lucas_words.json（tools/lucas_vocab.py 產的 444 字）
→ Lucas 搭配詞、Lucas 例句用 spaCy 斷詞（跟模考原文同一套 tok 格式，例句才能點兩下查字）
→ assets/tcf/exam/vocab/lucas_page.js（window.LV_DATA，⛔ 在 assets/tcf/ 底下，不進 git）
⛔ 只用 Lucas 自己的例句（lex）；真題自動撈的例句（ex）約 12% 撈到同形異義，這頁不用。
12-02：Lucas 沒給例句的字（只出自高階詞彙表）→ 從 Lucas **自己的其他句子**借（別的字的例句、口說三論點、口說二問句、100 問、句型結構參考），
  最多 3 句、標 src；Lucas 資料裡一句都沒有的字維持空著（Owen：「補，剩下的先空著」）。要先跑 tools/lucas_mock_build.py 產生 lucas/*.js。
用法：/opt/homebrew/bin/python3.11 tools/lucas_page_build.py
"""
import json, os, re, sys
import spacy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from exam_morph import tag

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets/tcf/exam/vocab/lucas_words.json')
OUT = os.path.join(ROOT, 'assets/tcf/exam/vocab/lucas_page.js')


LUCAS_JS = [('t3', 'LT3', '口說三論點'), ('t2s', 'LT2S', '口說二問句'), ('t2q', 'LT2Q', 'Lucas 100 問'), ('t3x', 'LT3X', '句型結構參考（中文 Claude 翻）')]


def lucas_pool(out):
    """Lucas 自己寫的句子（都已經有 tok 和中文）"""
    pool = []
    for w in out:
        for x in w['lex']:
            pool.append((x, 'Lucas「%s」的例句' % w['d']))
    for f, var, lab in LUCAS_JS:
        fp = os.path.join(ROOT, 'assets/tcf/exam/lucas/%s.js' % f)
        if not os.path.exists(fp):
            sys.exit('缺 %s → 先跑 tools/lucas_mock_build.py' % fp)
        t = open(fp, encoding='utf-8').read()
        d = json.loads(t[t.index('=') + 1:].rstrip().rstrip(';'))
        rows = []
        if var in ('LT3', 'LT2S'):
            for it in d['items']:
                for sd in it['sides']:
                    rows += sd['pts']
        elif var == 'LT2Q':
            rows = [r for sc in d['secs'] for r in sc['rows']]
        else:
            rows = [r for sc in d['sx'] for r in sc['rows'] if r.get('k') == 'ex']
        pool += [(r, lab) for r in rows if r.get('fr') and r.get('zh') and r.get('tok') and '…' not in r['fr']]
    return pool


def base(w):
    return re.sub(r"^(le |la |les |l'|l’|un |une |se |s'|s’)", '', w['d'].lower()).split(' ')[0].split('/')[0].strip()


# 對到字但意思不對（人工看過）：dommage＝「可惜」不是「損失」、compte 只出現在 prendre/tenir compte，不是「帳戶」
BORROW_SKIP = {'le dommage', 'le compte'}
REFL = {'se', "s'", 's’', 'me', "m'", 'm’', 'te', "t'", 't’', 'nous', 'vous'}


def borrow(out):
    pool = lucas_pool(out)
    n = 0
    for w in out:
        if w['lex'] or w['pos'] == 'PHR' or w['d'] in BORROW_SKIP:
            continue
        b, got, refl = base(w), [], bool(re.match(r"^(se |s'|s’)", w['d']))
        pos = {'VERB': ('VERB', 'AUX'), 'NOUN': ('NOUN',), 'ADJ': ('ADJ',), 'ADV': ('ADV',)}.get(w['pos'], (w['pos'],))

        def ok(x, i, t):
            if (t[2] or x['fr'][t[0]:t[1]]).lower() != b or t[3] not in pos:
                return False
            if refl:      # s'occuper／s'adapter：前面要有 se／me／nous…（不然 occuper un poste、compétences adaptées 也會對到）
                return any(x['fr'][p[0]:p[1]].lower() in REFL for p in x['tok'][max(0, i - 2):i])
            return True
        for x, lab in pool:
            hit = next((t for i, t in enumerate(x['tok']) if ok(x, i, t)), None)
            if hit and all(g[0]['fr'] != x['fr'] for g in got):
                got.append((x, lab, hit))
        # 短一點、好讀的先；同來源不要三句都一樣
        got.sort(key=lambda g: (abs(len(g[0]['fr'].split()) - 12), g[1]))
        pick, labs = [], {}
        for g in got:
            if labs.get(g[1], 0) < 2 and len(pick) < 3:
                pick.append(g); labs[g[1]] = labs.get(g[1], 0) + 1
        for x, lab, t in pick:
            w['lex'].append({'fr': x['fr'], 'zh': x['zh'], 'tok': x['tok'], 'src': lab})
            w['cz'].append({'fr': x['fr'], 'zh': x['zh'], 'a': x['fr'][t[0]:t[1]], 's': t[0], 'k': 'lex'})
        n += bool(pick)
    print('借 Lucas 其他句子補例句：', n, '字；還是沒有例句：', sum(1 for w in out if not w['lex'] and w['pos'] != 'PHR'), '字')


def main():
    W = json.load(open(SRC, encoding='utf-8'))['words']
    nlp = spacy.load('fr_core_news_md')
    texts, slots = [], []
    for i, w in enumerate(W):
        if w.get('col') and w['col'].get('fr'):
            texts.append(w['col']['fr']); slots.append((i, 'col', 0))
        for j, s in enumerate(w.get('lex') or []):
            texts.append(s['fr']); slots.append((i, 'lex', j))
    toks = tag(nlp, texts)
    out = []
    for w in W:
        out.append({'k': w['key'], 'd': w['disp'], 'say': w.get('say') or w['disp'], 'pos': w['pos'], 'zh': w['zh'],
                    'banks': w.get('banks', []), 'col': None,
                    'lex': [{'fr': s['fr'], 'zh': s.get('zh', '')} for s in (w.get('lex') or [])],
                    'cz': [c for c in (w.get('cz') or []) if c.get('k') in ('col', 'lex')]})
        if w.get('col') and w['col'].get('fr'):
            out[-1]['col'] = {'fr': w['col']['fr'], 'zh': w['col'].get('zh', '')}
    for (i, kind, j), tk in zip(slots, toks):
        if kind == 'col': out[i]['col']['tok'] = tk
        else: out[i]['lex'][j]['tok'] = tk
    borrow(out)
    js = '/* 自動產生：tools/lucas_page_build.py（⛔ 不要手改） */\nwindow.LV_DATA=' + \
         json.dumps({'n': len(out), 'words': out}, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(OUT, 'w', encoding='utf-8').write(js)
    print(len(out), '字；有 Lucas 例句', sum(1 for w in out if w['lex']), '字；斷詞句數', len(texts), '→', OUT)


if __name__ == '__main__':
    main()
