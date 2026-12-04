# 12-04 TCF 聽力四段：時態／句型的正則粗算（每 1000 字）＋各段最常見沒見過的字。唯讀。
import json,re,unicodedata,collections
R='/Users/owen/Documents/Claude/Project/CLB test/France CLB7/';E=R+'assets/tcf/exam/'
fold=lambda s: unicodedata.normalize('NFD',s.lower().replace('’',"'")).encode('ascii','ignore').decode()
known=set()
for f in ['french_notes.html','chunks.js','sentences.js']:
    t=re.sub(r'<[^>]+>',' ',open(R+f,encoding='utf8').read()); known.update(re.findall(r"[a-z]+",fold(t)))
L=json.load(open(E+'listening.json'))
band=lambda q:'1-10' if q<=10 else '11-19' if q<=19 else '20-29' if q<=29 else '30-39'
RX={'愈過去 avait+分詞':r"\b(j'|n')?(avais|avait|avions|aviez|avaient|etais|etait|etions|etiez|etaient) (\w+ )?\w+(e|es|ee|ees|i|is|ie|u|us|ue|it|ert|ort)\b",
'虛擬式（常見不規則形）':r"\b(soit|soient|sois|ait|aient|aies|puisse|puissent|fasse|fassent|aille|aillent|sache|sachent|veuille|vienne|prenne|doive)\b",
'條件式 -rais/-rait/-raient':r"\b\w{2,}(rais|rait|raient|rions|riez)\b",
'未完成過去 -ais/-ait/-aient':r"\b\w{2,}(ais|ait|aient)\b",
'簡單未來 -rai/-ra/-ront':r"\b\w{2,}(rai|ras|ra|rons|rez|ront)\b",
'複合過去 ai/as/a/avons/ont+分詞':r"\b(ai|as|a|avons|avez|ont|suis|es|est|sommes|sont) (\w+ )?\w+(e|ee|es|ees|i|is|u|us|it|ert)\b",
'被動/結果 est/sont+分詞':r"\b(est|sont|etait|etaient|ete) \w+(ee|ees|es|e)\b",
'si 假設句':r"\bsi (je|tu|il|elle|on|nous|vous|ils|elles|j')",
'il faut/il faudrait':r"\bil (faut|faudrait|fallait)\b",
'ne…que/plus/jamais/rien':r"\b(ne|n') ?\w+ (que|plus|jamais|rien|personne|guere)\b",
'口語（ben/bah/genre/quoi/hein/c\'est-a-dire）':r"\b(ben|bah|euh|genre|hein|quoi\b|tu vois|bon)\b",
}
W=collections.Counter();C={b:collections.Counter() for b in['1-10','11-19','20-29','30-39']};U={b:collections.Counter() for b in C};seen=set()
for t in L['tests']:
  for q in t['questions']:
    s=q.get('script_fr') or '';k=re.sub(r'\W','',s.lower())[:200]
    if len(s)<20 or k in seen: continue
    seen.add(k);b=band(q['q']);f=fold(s);ws=re.findall(r"[a-z]+",f);W[b]+=len(ws)
    for n,r in RX.items(): C[b][n]+=len(re.findall(r,f))
    for w in ws:
      if w not in known and len(w)>3: U[b][w]+=1
bs=list(C)
print('每 1000 字'.ljust(30),*[x.rjust(7) for x in bs])
for n in RX: print(n.ljust(30),*[f'{1000*C[b][n]/W[b]:7.1f}' for b in bs])
for b in ['20-29','30-39']: print(b,'最常見的沒見過的字：',', '.join(w for w,_ in U[b].most_common(40)))
