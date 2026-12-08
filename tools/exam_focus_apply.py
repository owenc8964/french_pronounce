#!/usr/bin/env python3
"""exam_focus_apply.py — 把「這題在考什麼」寫進模考資料（2026-12-08）
Owen 12-07：「解析可以說出這題其實在考什麼、只要看懂哪幾句就會，像這題就是很多衣服的單字」
Owen 12-08：「可以廣泛的做…放在解析的最後面」「不見得要全部聽懂看懂，但關鍵字或句、甚至整個氛圍抓到，就很有可能對」

草稿：assets/tcf/exam/_focus/<套 id>.json（ce_6、co_6…，⛔ 在 gitignore 的考題資料夾）
  {"題號": {"t": 題型, "k": 考點一兩句（中文）, "see": ["原文片段", …]}}
  - t 只能用 TYPES 裡的詞（之後要統計「閱讀聽力到底在考什麼」）
  - k：這題在考什麼＋怎麼一眼抓到；有陷阱就點出哪個選項、為什麼錯；⛔ 不重講整篇翻譯
  - see：答題只要看懂／聽懂的 1–2 段，⚠️ 必須是 text_fr／script_fr 裡一字不差的子字串（含掃描錯字），不然前端對不上
  - 只靠整體氛圍／語氣就能選的題，see 放最能代表那個氛圍的一句，k 寫明「抓語氣就夠」
用法：python3 tools/exam_focus_apply.py            ← 套用全部 _focus/*.json
      python3 tools/exam_focus_apply.py ce_6 co_6  ← 只套這幾套
      python3 tools/exam_focus_apply.py --check    ← 只驗證不寫
套完記得跑 python3 tools/exam_build_mock_data.py
"""
import json, os, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EX = os.path.join(ROOT, 'assets', 'tcf', 'exam')
TYPES = ['換句話說', '主旨', '目的', '細節', '身分對象', '因果', '轉折', '語氣態度', '推論', '單字', '數字時間']
FIELD = {'reading': 'text_fr', 'listening': 'script_fr'}

def main(args):
    check = '--check' in args; ids = [a for a in args if not a.startswith('--')]
    files = sorted(glob.glob(os.path.join(EX, '_focus', '*.json')))
    if ids: files = [f for f in files if os.path.basename(f)[:-5] in ids]
    by_skill = {}
    for f in files:
        tid = os.path.basename(f)[:-5]
        by_skill.setdefault('reading' if tid.startswith('ce_') else 'listening', []).append((tid, json.load(open(f, encoding='utf-8'))))
    bad = 0; n = 0
    for skill, items in by_skill.items():
        p = os.path.join(EX, skill + '.json'); D = json.load(open(p, encoding='utf-8'))
        tests = {t['id']: t for t in D['tests']}
        for tid, F in items:
            t = tests.get(tid)
            if not t: print('⚠️ 沒有這套', tid); bad += 1; continue
            for q in t['questions']:
                f = F.get(str(q['q']))
                if not f: continue
                txt = q.get(FIELD[skill]) or ''
                errs = []
                if f.get('t') and f['t'] not in TYPES: errs.append('題型不在清單：' + f['t'])
                if not f.get('k'): errs.append('沒有 k')
                for s in f.get('see') or []:
                    if s not in txt: errs.append('原文找不到：' + s[:50])
                if errs: print('⚠️', tid, q['q'], '；'.join(errs)); bad += 1; continue
                q['focus'] = {k: f[k] for k in ('t', 'k', 'see') if f.get(k)}; n += 1
        if not check: json.dump(D, open(p, 'w', encoding='utf-8'), ensure_ascii=False)
    print(('驗證' if check else '套用'), n, '題；有問題', bad, '題' + ('' if check else '（有問題的沒套）'))

if __name__ == '__main__':
    main(sys.argv[1:])
