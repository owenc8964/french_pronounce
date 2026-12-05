# 12-05 TCF 聽力／閱讀各級段：筆記會的字、Lucas 444 補多少、要到 95%／98% 還差幾字（題庫內排名，偏樂觀）。唯讀。
import json,re,unicodedata,collections
R='/Users/owen/Documents/Claude/Project/CLB test/France CLB7/';E=R+'assets/tcf/exam/'
fold=lambda s: unicodedata.normalize('NFD',s.lower().replace('’',"'")).encode('ascii','ignore').decode()
known=set()
for f in ['french_notes.html','chunks.js','sentences.js']:
    known.update(re.findall(r"[a-z]+",fold(re.sub(r'<[^>]+>',' ',open(R+f,encoding='utf8').read()))))
t=open(E+'vocab/lucas_page.js',encoding='utf8').read();LW=json.loads(t[t.index('{'):t.rindex('}')+1])['words']
def base(d):
    d=re.sub(r"^(le |la |les |l'|l’|un |une |se |s'|s’)",'',d.lower());return d.split(' ')[0].split('/')[0].strip()
LUC={fold(base(w['d'])) for w in LW}
CONTENT={'NOUN','VERB','ADJ','ADV'}
band=lambda q:'A1-A2 (1-10)' if q<=10 else 'B1 (11-19)' if q<=19 else 'B2 (20-29)' if q<=29 else 'C1 (30-35)' if q<=35 else 'C2 (36-39)'
def run(fn,field):
    D=json.load(open(E+fn,encoding='utf8'));seen=set()
    tok={b:collections.Counter() for b in ['A1-A2 (1-10)','B1 (11-19)','B2 (20-29)','C1 (30-35)','C2 (36-39)']}
    for T in D['tests']:
        for q in T['questions']:
            s=q.get(field) or '';k=re.sub(r'\W','',s.lower())[:200]
            if len(s)<20 or k in seen or not q.get('tok'): continue
            seen.add(k)
            for a,b,l,p,f in q['tok']:
                if p=='PROPN' or not re.search(r'[A-Za-zÀ-ÿ]',s[a:b]): continue
                lem=re.sub(r'[^a-z]','',fold(l or s[a:b]));
                if not lem: continue
                tok[band(q['q'])][(lem,p in CONTENT)]+=1
    return tok
for fn,fld in [('listening.json','script_fr'),('reading.json','text_fr')]:
    tok=run(fn,fld);print('==',fn)
    for b,C in tok.items():
        N=sum(C.values());cont=sum(v for (l,c),v in C.items() if c)
        kn=sum(v for (l,c),v in C.items() if l in known); lu=sum(v for (l,c),v in C.items() if l in LUC)
        both=sum(v for (l,c),v in C.items() if l in known or l in LUC)
        unk={l:v for (l,c),v in C.items() if c and l not in known}
        unkN=sum(unk.values()); unkL=sum(v for l,v in unk.items() if l in LUC)
        types=len(unk); typesL=sum(1 for l in unk if l in LUC)
        need={};cur=both;n=0
        for l,v in sorted(((l,v) for (l,c),v in C.items() if l not in known and l not in LUC),key=lambda x:-x[1]):
            for tgt in (95,98):
                if tgt not in need and 100*cur/N>=tgt: need[tgt]=n
            cur+=v;n+=1
        for tgt in (95,98):
            if tgt not in need and 100*cur/N>=tgt: need[tgt]=n
        print(f"{b:13} 要到95%再學{need.get(95,'-')}字、98%再學{need.get(98,'-')}字 |", end=' ')
        print(f"{b:13} 字數{N:6} 筆記會的{100*kn/N:5.1f}% +Lucas後{100*both/N:5.1f}% | Lucas單獨{100*lu/N:5.1f}% | 筆記沒有的實詞 {types}種，Lucas收了{typesL}種({100*typesL/max(types,1):.0f}%)、佔這類出現次數{100*unkL/max(unkN,1):.0f}%")
# Lucas words: how many appear in C1/C2 at all
allC=set()
for fn,fld in [('listening.json','script_fr'),('reading.json','text_fr')]:
    tk=run(fn,fld)
    for b in ['C1 (30-35)','C2 (36-39)']: allC|={l for (l,c) in tk[b]}
print('Lucas 444 有出現在 C1/C2 題目裡的：',sum(1 for l in LUC if l in allC),'/',len(LUC))
