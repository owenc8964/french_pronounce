#!/usr/bin/env python3
"""pocket_dict.py — 口袋點兩下查字用的小字典（2026-12-20）

Owen：「點兩下可以查字加發音的這個功能可以用」。模考頁的字義表有 1.8 萬字、670 KB，手機不用全載，
這裡只挑口袋內容裡出現的字：spaCy 找原形 → 對 assets/tcf/exam/gloss.js 的中文。
順序：node tools/pocket_build.js → python3 tools/pocket_dict.py → node tools/pocket_build.js（第二次把字典包進去）
輸出：assets/tcf/pocket/src/pocket_dict.js（不進 git）。⛔ 沒有中文的字不自己編"""
import json, os, re, collections
import spacy
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
js = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()
G = json.loads(re.search(r'=(\{.*\})', js('assets/tcf/exam/gloss.js'), re.S).group(1))
D = json.loads(re.search(r'window\.POCKET=(\{.*\});', js('assets/tcf/pocket/data.js'), re.S).group(1))
D.pop('gloss', None); D.pop('dict', None)
texts = set()
def walk(v):
    if isinstance(v, dict): [walk(x) for x in v.values()]
    elif isinstance(v, list): [walk(x) for x in v]
    elif isinstance(v, str) and re.search(r'[a-zà-ÿ]{2}', v):
        for s in re.split(r'[\u3000-\u9fff\uff00-\uffef〔〕|/\n]+', re.sub(r'[<>‹›⟦⟧{}§]', '', v).replace('’', "'")):
            if re.search(r'[a-zà-ÿ]{2}', s): texts.add(s.strip())
walk(D)
C = collections.defaultdict(collections.Counter)
for doc in spacy.load('fr_core_news_md', disable=['ner', 'parser']).pipe(sorted(texts), batch_size=200):
    for t in doc:
        if re.match(r"[A-Za-zÀ-ÿœŒ]", t.text): C[t.text.lower()][(t.lemma_.lower(), t.pos_)] += 1
def look(w):
    for (l, p), _ in C[w].most_common():
        for k in (f'{l}|{p}', f'{l}|' + {'AUX': 'VERB', 'VERB': 'AUX'}.get(p, p), l, f'{w}|{p}'):
            if G.get(k): return [l, G[k]]
    for p in ('NOUN', 'VERB', 'ADJ', 'ADV', 'ADP', 'PRON', 'DET'):
        if G.get(f'{w}|{p}'): return [w, G[f'{w}|{p}']]
    if G.get(w): return [w, G[w]]
out, miss = {}, []
for w in sorted(C):
    r = look(w)
    if r: out[w] = r if r[0] != w else ['', r[1]]
    else: miss.append(w)
open(os.path.join(ROOT, 'assets/tcf/pocket/src/pocket_dict.js'), 'w', encoding='utf-8').write(
    '/* tools/pocket_dict.py 產生，⛔ 不要手改。字形：[原形, 中文] */\nmodule.exports = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(f'{len(out)} 個字有中文，{len(miss)} 個沒有：', ' '.join(miss[:90]))
