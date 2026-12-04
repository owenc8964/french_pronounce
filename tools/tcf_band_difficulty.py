# 12-04 TCF 聽力四段難度分析（Owen：「你也做一下後面跟前面難度分析 單字文法及語速」）：認得的字（筆記＋chunks＋sentences，同 11-07 方法）、spaCy 文法、ASR 語速。唯讀。結果見 research/2026-12-04_TCF聽力前後段難度分析.md
import json, re, os, unicodedata, statistics as st, collections
R='/Users/owen/Documents/Claude/Project/CLB test/France CLB7/'
E=R+'assets/tcf/exam/'
fold=lambda s: unicodedata.normalize('NFD',s.lower().replace('’',"'")).encode('ascii','ignore').decode()
def toks(s): return re.findall(r"[a-zà-ÿœæç]+", s.lower().replace('’',"'"))
# 認得的字：筆記＋chunks＋sentences（同 11-07 方法）
known=set()
for f in ['french_notes.html','chunks.js','sentences.js']:
    t=open(R+f,encoding='utf8').read(); t=re.sub(r'<[^>]+>',' ',t)
    known.update(fold(w) for w in toks(t))
cues=json.loads(open(E+'cues.js').read().split('=',1)[1].rstrip().rstrip(';'))
L=json.load(open(E+'listening.json'))
import spacy; nlp=spacy.load('fr_core_news_md')
band=lambda q:'1-10' if q<=10 else '11-19' if q<=19 else '20-29' if q<=29 else '30-39'
B=collections.defaultdict(lambda: collections.defaultdict(list)); seen=set()
CONN=re.compile(r"\b(cependant|pourtant|toutefois|en revanche|neanmoins|d'ailleurs|or,|par consequent|en effet|certes|alors que|tandis que|bien que|quoique|afin que|a condition que|meme si|au contraire|en outre|de plus)\b")
for t in L['tests']:
    au=os.path.basename(t.get('audio','')).replace('.mp3','.json'); words=[]
    if os.path.exists(E+'_asr/'+au):
        for sg in json.load(open(E+'_asr/'+au))['segments']:
            for w in sg.get('words',[]):
                if w.get('start') is not None and w.get('end') is not None: words.append((w['start'],w['end']))
    C=[c for c in (cues.get(t["id"]) or []) if c is not None] or None
    for q in t['questions']:
        s=q.get('script_fr') or ''
        s='\n'.join(l for l in s.split('\n') if not re.match(r'^\s*(question|exercice|[a-dA-D][.)])',l,re.I) and not re.search(r'\?\s*[–-]?\s*$',l) or l is s.split('\n')[0])
        key=re.sub(r'\W','',s.lower())[:200]
        if len(s)<20 or key in seen: continue
        seen.add(key); b=B[band(q['q'])]; qi=q['q']-1
        doc=nlp(s)
        ws=[x for x in doc if x.is_alpha and x.pos_!='PROPN']
        if not ws: continue
        b['cov'].append(sum(fold(x.text) in known for x in ws)/len(ws))
        b['n'].append(len(ws))
        n=len(ws); m=collections.Counter()
        for x in doc:
            mo=x.morph
            if x.pos_ in('VERB','AUX'):
                if 'Sub' in mo.get('Mood'): m['subj']+=1
                if 'Cnd' in mo.get('Mood'): m['cond']+=1
                if 'Imp' in mo.get('Tense') and 'Ind' in mo.get('Mood'): m['imp']+=1
                if 'Fut' in mo.get('Tense'): m['fut']+=1
            if x.dep_=='aux:pass': m['pass']+=1
            if x.dep_ in('aux:tense',) and x.head.morph.get('VerbForm')==['Part']:
                if 'Imp' in x.morph.get('Tense'): m['pqp']+=1
                else: m['pc']+=1
            if x.lower_ in('dont','lequel','laquelle','lesquels','lesquelles','auquel','duquel','auxquels'): m['rel']+=1
            if x.lower_=='en' and x.head.morph.get('VerbForm')==['Part'] and 'Pres' in x.head.morph.get('Tense'): m['ger']+=1
            if x.dep_ in('advcl','ccomp','acl:relcl','csubj'): m['sub']+=1
            if x.pos_=='NOUN' and re.search(r'(tion|ment|ite|isme|ance|ence|age)$',fold(x.text)): m['abs']+=1
        sents=[se for se in doc.sents if any(y.is_alpha for y in se)]
        b['slen'].append(n/max(1,len(sents)))
        for k in ['subj','cond','imp','fut','pass','pqp','pc','rel','ger','sub','abs']: b[k].append(100*m[k]/n)
        b['conn'].append(100*len(CONN.findall(fold(s)))/n)
        # 語速：這題時間窗裡的辨識字，只算講話時間（字間停頓 >1 秒不算）
        if C and qi<len(C):
            t0=C[qi]; t1=C[qi+1] if qi+1<len(C) else t0+90
            w=[x for x in words if x[0]>=t0 and x[1]<=t1]
            if len(w)>8:
                sp=sum(x[1]-x[0] for x in w)+sum(min(w[i+1][0]-w[i][1],1.0) if w[i+1][0]-w[i][1]<=1 else 0 for i in range(len(w)-1))
                b['wpm'].append(60*len(w)/sp); b['dur'].append(t1-t0)
lab={'cov':'認得的字%','n':'每題字數','dur':'每題錄音秒數','wpm':'語速 字/分','slen':'平均句長(字)','sub':'子句/100字','conn':'書面連接詞/100字','abs':'抽象名詞(-tion…)/100字','pc':'複合過去/100字','imp':'未完成過去/100字','pqp':'愈過去/100字','fut':'簡單未來/100字','cond':'條件式/100字','subj':'虛擬式/100字','pass':'被動/100字','ger':'副動詞/100字','rel':'dont/lequel/100字'}
ks=sorted(B)
print('項目'.ljust(22),*[k.rjust(8) for k in ks])
print('題數'.ljust(22),*[str(len(B[k]['n'])).rjust(8) for k in ks])
for k,v in lab.items():
    vals=[st.median(B[b][k]) if k in('wpm','dur','n') else st.mean(B[b][k]) for b in ks]
    if k=='cov': vals=[100*x for x in vals]
    print(v.ljust(22),*[f'{x:8.1f}' for x in vals])
# 認得的字 <90% 的題比例
print('認得<90%的題比例'.ljust(22),*[f"{100*sum(x<.9 for x in B[b]['cov'])/len(B[b]['cov']):8.0f}" for b in ks])
