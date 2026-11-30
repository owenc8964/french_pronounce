#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""tcf_cue_align.py — 用「整套對齊＋靜音」補聽力起點、修標錯的起點（2026-11-30）

Owen：「剩下 73 題起點也試著補補看」。舊方法（tcf_cue_fix.py --fill）只找「逐字稿第一句」，
語音辨識常把對話開頭整段漏掉（變成「Sous-titrage Société Radio-Canada」這種雜訊），所以找不到。
新方法：
  ① 整套 39 題一起對齊：每一句語音辨識依時間順序分給某一題（題號只能往前走），用逐字稿用字比對＋「Question N」報題號加分
  ② 每題的起點＝第一句分到這題的話之前，「上一句話結束後最長的那段靜音」結束前 1 秒（就是考生作答的空檔，約 14 秒）
  ③ 獨立再驗一次：起點後面三句話，跟這題逐字稿最像（不是前後題）才採用
採用規則：
  - 原本沒有起點 → 通過③就補
  - 原本有起點、差 5 秒以上 → 原本的過不了③（落在別題）就換；兩個都過：新的比較早而原本那格開頭聽不到逐字稿第一句（漏開頭）→ 換；
    新的比較晚、中間只有靜音或上一題的問句 → 換（不用等 15 秒空白）；其他保留原本的
  - ⛔ 第 1 題不動（題目是看圖選項，對齊不準）；⛔ Owen 手標的（cues_manual.json）不動
  - HAND＝逐題聽語音辨識＋靜音位置人工決定的（語音辨識整段漏掉、或對齊不準的題）
需要：assets/tcf/exam/_sil/co_testN.txt（ffmpeg silencedetect=noise=-35dB:d=1.5 的輸出；沒有會自動產生）
跑法：python3 tools/tcf_cue_align.py   → 更新 cues_fix.json 並套進 cues.js（之後照常重建 mock／老師練習包）
"""
import json, math, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tcf_listening_cues import ASR, EX, MARK, WORDS, seg_text, seg_start, toks
from tcf_cue_fix import FIX, hit, load_cues, apply

SIL = os.path.join(EX, '_sil')
NOISE = re.compile(r'^\W*$|sous-titrage|sous-titres|^merci\W*$|\*', re.I)
HAND = {
    'co_11': {'25': 1135.3}, 'co_16': {'13': 459.9, '28': 1223.2, '38': 1826.4, '39': 1908.43},
    'co_27': {'20': 786.9}, 'co_15': {'1': 9.1, '39': 1959.2}, 'co_37': {'3': 48.9}, 'co_8': {'5': 164.77},
    'co_39': {'1': 0.0}, 'co_26': {'33': 1595.1, '34': 1653.4, '36': 1795.1, '37': 1857.4}, 'co_35': {'39': 2127.92},
}
KEEP = {('co_19', 2), ('co_34', 28), ('co_6', 32)}   # 原本的起點才對（新算法跳過了這題自己的第一句）


def sil(tid):
    f = os.path.join(SIL, 'co_test' + tid[3:] + '.txt')
    if not os.path.exists(f):
        os.makedirs(SIL, exist_ok=True)
        r = subprocess.run(['ffmpeg', '-nostats', '-i', os.path.join(EX, 'audio', 'co_test' + tid[3:] + '.mp3'),
                            '-af', 'silencedetect=noise=-35dB:d=1.5', '-f', 'null', '-'], capture_output=True, text=True)
        open(f, 'w').write('\n'.join(l for l in r.stderr.split('\n') if 'silence_' in l))
    out, st = [], None
    for l in open(f):
        m = re.search(r'silence_start: ([\d.]+)', l)
        if m: st = float(m.group(1))
        m = re.search(r'silence_end: ([\d.]+)', l)
        if m and st is not None: out.append((st, float(m.group(1)))); st = None
    return out


def num(g):
    return [WORDS.get(x.group(1).lower()) or (int(x.group(1)) if x.group(1).isdigit() else 0) for x in MARK.finditer(seg_text(g))]


def align(tid, scripts):
    sets = [set(toks(s)) for s in scripts]
    df = {}
    for s in sets:
        for w in s: df[w] = df.get(w, 0) + 1
    idf = lambda w: math.log(40 / (1 + df.get(w, 0))) + .2
    segs = sorted([g for g in json.load(open(os.path.join(ASR, 'co_test' + tid[3:] + '.json'), encoding='utf-8'))['segments']
                   if seg_text(g) and not NOISE.search(seg_text(g).strip())], key=seg_start)
    K, Q = len(segs), 39
    sc = []
    for g in segs:
        w = toks(seg_text(g)); tot = sum(idf(x) for x in w) or 1
        row = [sum(idf(x) for x in w if x in sets[q]) / tot for q in range(Q)]
        mid = sorted(row)[Q // 2]
        row = [r - mid for r in row]
        for n in num(g):
            if 1 <= n <= Q: row[n - 1] += 1.5
        sc.append(row)
    NEG = -1e9
    dp = [[NEG] * Q for _ in range(K)]; bk = [[0] * Q for _ in range(K)]
    dp[0] = sc[0][:]
    for k in range(1, K):
        best, arg = NEG, 0
        for q in range(Q):
            if dp[k - 1][q] > best: best, arg = dp[k - 1][q], q
            dp[k][q] = best + sc[k][q]; bk[k][q] = arg
    q = max(range(Q), key=lambda q: dp[K - 1][q]); lab = [0] * K
    for k in range(K - 1, -1, -1):
        lab[k] = q; q = bk[k][q]
    sl = sil(tid); start = [None] * Q
    for q in range(Q):
        ks = [k for k in range(K) if lab[k] == q]
        if not ks: continue
        k0 = ks[0]; f = seg_start(segs[k0])
        pe = float(segs[k0 - 1].get('end', seg_start(segs[k0 - 1]))) if k0 > 0 else 0
        cand = [(e - s, s, e) for s, e in sl if e > pe - .5 and e <= f + .5 and e - s >= 2]
        start[q] = round(max(0, (max(cand)[2] - 1.0) if cand else f - 1.5), 2)
    return start, segs, sets


def verdict(t, q, segs, sets):
    near = [g for g in segs if t - .5 <= seg_start(g) < t + 60][:3]
    if not near: return 'empty'
    if q in num(near[0]): return 'ok'
    w = [x for g in near if not num(g) for x in toks(seg_text(g))]
    if len(w) < 4: return 'thin'
    sc = {j: sum(x in sets[j] for x in w) / len(w) for j in range(max(0, q - 3), min(39, q + 2))}
    return 'ok' if max(sc, key=sc.get) == q - 1 else 'other'


def main():
    cues = load_cues()
    man = json.load(open(os.path.join(EX, 'cues_manual.json'), encoding='utf-8'))
    tests = {t['id']: t for t in json.load(open(os.path.join(EX, 'listening.json'), encoding='utf-8'))['tests']}
    fix = json.load(open(FIX, encoding='utf-8')) if os.path.exists(FIX) else {}
    tally = {'補上': 0, '換掉': 0}
    for tid, c in cues.items():
        m = man.get(tid, {})
        scripts = [q.get('script_fr') or '' for q in tests[tid]['questions']][:39]
        st, segs, sets = align(tid, scripts)
        for i in range(1, 39):
            q = i + 1
            if str(q) in m or (tid, q) in KEEP or str(q) in HAND.get(tid, {}): continue
            old, new = c[i], st[i]
            if new is None or verdict(new, q, segs, sets) != 'ok': continue
            if old is None:
                fix.setdefault(tid, {})[str(q)] = new; tally['補上'] += 1; continue
            if abs(new - old) <= 5: continue
            take = verdict(old, q, segs, sets) != 'ok'
            if not take:
                lines = [l for l in scripts[i].split('\n') if l.strip()]
                head = set(toks(' '.join(lines[:2]))); sset = set(toks(scripts[i]))
                if new < old:
                    g0 = next((g for g in segs if seg_start(g) >= old - .5), None)
                    take = not (g0 is not None and (q in num(g0) or hit(g0, head, .6)))
                else:
                    take = not any(hit(g, sset, .5) and not re.search(r'\?|question', seg_text(g), re.I)
                                   for g in segs if old + .5 < seg_start(g) < new)
            if take:
                fix.setdefault(tid, {})[str(q)] = new; tally['換掉'] += 1
    for tid, d in HAND.items():
        fix.setdefault(tid, {}).update(d)
    json.dump(fix, open(FIX, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    apply(cues, fix)
    left = [(t, i + 1) for t, c in load_cues().items() for i in range(39)
            if c[i] is None and not (str(i + 1) in man.get(t, {}) and man[t][str(i + 1)].get('t') is not None)]
    print(tally, 'HAND', sum(len(v) for v in HAND.values()), '仍然沒有起點', left)


if __name__ == '__main__':
    main()
