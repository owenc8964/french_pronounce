#!/usr/bin/env python3
"""lucas_page_build.py — mock.html「📘 高頻單字」分頁的資料（2026-12-01，規格 PRD_mock_vocab.md）
讀 assets/tcf/exam/vocab/lucas_words.json（tools/lucas_vocab.py 產的 444 字）
→ Lucas 搭配詞、Lucas 例句用 spaCy 斷詞（跟模考原文同一套 tok 格式，例句才能點兩下查字）
→ assets/tcf/exam/vocab/lucas_page.js（window.LV_DATA，⛔ 在 assets/tcf/ 底下，不進 git）
⛔ 只用 Lucas 自己的例句（lex）；真題自動撈的例句（ex）約 12% 撈到同形異義，這頁不用。
用法：/opt/homebrew/bin/python3.11 tools/lucas_page_build.py
"""
import json, os, sys
import spacy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from exam_morph import tag

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets/tcf/exam/vocab/lucas_words.json')
OUT = os.path.join(ROOT, 'assets/tcf/exam/vocab/lucas_page.js')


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
    js = '/* 自動產生：tools/lucas_page_build.py（⛔ 不要手改） */\nwindow.LV_DATA=' + \
         json.dumps({'n': len(out), 'words': out}, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(OUT, 'w', encoding='utf-8').write(js)
    print(len(out), '字；有 Lucas 例句', sum(1 for w in out if w['lex']), '字；斷詞句數', len(texts), '→', OUT)


if __name__ == '__main__':
    main()
