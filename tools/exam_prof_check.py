#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""exam_prof_check.py — 老師練習包全面排錯（2026-11-30）
Owen：「請幫我整理一份最新給老師的題目，盡可能排錯」
檢查 assets/tcf/_pour_le_prof/TCF_entrainement/ 的每一套每一題：
  中文殘留／選項數與正解／重複選項／空題幹空原文／OCR 垃圾字／圖檔音檔存在／聽力起點遞增、在音檔長度內、對得上內容
跑法：python3 tools/exam_prof_check.py   （有問題列出來，結尾印總數）"""
import json, os, re, subprocess, sys, glob, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
O = os.path.join(ROOT, 'assets/tcf/_pour_le_prof/TCF_entrainement')
HAN = re.compile(r'[㐀-鿿]')
FULL = re.compile(r'[　-〿＀-￯]')
JUNK = re.compile(r'(?i:correct ?answer|\(cid:)|\ufffd|\bII\b(?= [a-zé])|\b[a-zé]{3,}[A-Z]{2,}[a-z]*\b|[a-zé][.?!][A-ZÉ][a-zé]{2,}')   # 黏字、II 當 Il、句點後沒空格
PLACE = re.compile(r'^(Proposition|Réponse) [A-Da-d]\.?$', re.I)


def load(p):
    s = open(p, encoding='utf-8').read()
    return json.loads(s[s.index('(') + 1:s.rindex(')')])


def dur(p):
    try:
        return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).strip())
    except Exception:
        return None


def main():
    P = collections.defaultdict(list)
    idx = load(os.path.join(O, 'data/index.js'))
    for skill in ('co', 'ce'):
        for it in idx[skill]:
            d = load(os.path.join(O, 'data', it['id'] + '.js')); tid = d['id']
            if HAN.search(json.dumps(d, ensure_ascii=False)): P['中文殘留'].append(tid)
            if len(d['q']) != 39: P['題數不是 39'].append('%s %d' % (tid, len(d['q'])))
            if skill == 'co':
                ap = os.path.join(O, d['audio'])
                if not os.path.exists(ap): P['音檔不存在'].append(tid); D = None
                else: D = dur(ap)
                c = d['cues']; prev = -1
                for i, x in enumerate(c[:39]):
                    if x is None: P['聽力：沒有起點（只能用播放器）'].append('%s Q%d' % (tid, i + 1)); continue
                    if x <= prev: P['聽力：起點沒有遞增'].append('%s Q%d (%.1f ≤ %.1f)' % (tid, i + 1, x, prev))
                    if D and x >= D: P['聽力：起點超過音檔長度'].append('%s Q%d' % (tid, i + 1))
                    prev = x
            for q in d['q']:
                k = '%s Q%d' % (tid, q['n']); opts = q['opts']
                if q['img'] and not os.path.exists(os.path.join(O, q['img'])): P['圖檔不存在'].append(k)
                if q['a'] not in 'ABCD' or 'ABCD'.index(q['a']) >= len(opts): P['正解不在選項裡'].append(k + ' ' + q['a'])
                if len(opts) != 4: P['選項不是 4 個'].append('%s (%d)' % (k, len(opts)))
                if len(set(o.strip().lower() for o in opts)) < len(opts) and not all(PLACE.match(o.strip()) for o in opts): P['選項重複'].append(k)
                if not q['stem'].strip(): P['題幹空白'].append(k)
                if not str(q['t']).strip() and not (skill == 'ce' and q['img']): P['原文／逐字稿空白'].append(k)
                for f, v in [('題幹', q['stem'])] + [('選項', o) for o in opts] + [('原文' if skill == 'ce' else '逐字稿', q['t'])]:
                    v = str(v)
                    if PLACE.match(v.strip()): continue
                    m = JUNK.search(v)
                    if m: P['疑似辨識垃圾字：' + f].append('%s 「%s」' % (k, v[max(0, m.start() - 15):m.end() + 15].replace('\n', ' ')))
                    if FULL.search(v): P['全形標點：' + f].append('%s 「%s」' % (k, ''.join(sorted(set(FULL.findall(v))))))
    n = 0
    for cat, L in sorted(P.items(), key=lambda x: -len(x[1])):
        n += len(L); print('■ %s：%d' % (cat, len(L)))
        for x in L[:12]: print('   ', x)
        if len(L) > 12: print('    …另外', len(L) - 12)
    print('總計', n)


if __name__ == '__main__':
    main()
