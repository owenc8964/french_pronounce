"""exam_prof_build.py — 給老師的 TCF 聽力／閱讀練習包（2026-11-24）
Owen：「老師也想要那個聽力及閱讀的檔案；mock.html 比較適合我自己練習；依照 mock.html 的做法做一個可以讓他單機打開的東東」
→ 選「題目＋音檔＋答案＋法文原文」（⛔ 不放給 Owen 看的中文解析）、「做成資料夾 Owen 自己傳」
輸出：assets/tcf/_pour_le_prof/TCF_entrainement/（⛔ 在 gitignore 的 assets/tcf 裡；考題不進公開 repo）
  index.html＋data/<id>.js（用 <script> 載入，雙擊 index.html 從 file:// 開也能用）＋img/（webp）＋audio/（另由 ffmpeg 壓成單聲道 48k）
用法：python3 tools/exam_prof_build.py"""
import json, os, shutil
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E=R+'/assets/tcf/exam'; O=R+'/assets/tcf/_pour_le_prof/TCF_entrainement'
os.makedirs(O+'/data',exist_ok=True); os.makedirs(O+'/img',exist_ok=True)
cues=json.loads(open(E+'/cues.js',encoding='utf-8').read().split('=',1)[1].strip().rstrip(';'))
man=json.load(open(E+'/cues_manual.json',encoding='utf-8'))
def img(src):
    b=os.path.splitext(os.path.basename(src))[0]; dst=O+'/img/'+b+'.webp'
    if not os.path.exists(dst):
        w=E+'/webp/'+b+'.webp'
        if os.path.exists(w): shutil.copy(w,dst)
        else: Image.open(E+'/'+src).convert('RGB').save(dst,'WEBP',quality=80)
    return 'img/'+b+'.webp'
# 11-30 老師是法語母語者：題庫原文的小地方在產生時修（⛔ 不改源資料）
def lab(x): return x.replace('(Sample)', '(exemple)')
import re
FW = {'？': '?', '，': ',', '。': '.', '：': ':', '；': ';', '！': '!', '（': '(', '）': ')', '《': '«', '》': '»', '「': '«', '」': '»', '　': ' '}
def fr(x):
    """11-30 排錯（Owen：「盡可能排錯」）：只清練習包，⛔ 不改源資料（源資料的字位置給查字用）
    ① 題庫把正解標記「Correctanswer」黏在前一個選項或題幹尾巴（17 處，正解本身是對的）→ 拿掉
    ② 掃描把 Il 認成羅馬數字 II → Il   ③ 句號／問號後面沒空格（Juliette.Demain）→ 補空格（網址、email 不動）
    ④ 全形標點 → 法文標點"""
    x = re.sub(r'\s*:?\s*Correct ?answer\b', '', str(x), flags=re.I)
    x = re.sub(r'\bII\b(?= [a-zéèàâêîôûç])', 'Il', x)
    x = re.sub(r'(?<![\w.@/])([^\s@/]*?[a-zéèàùâêîôûç])([.?!])([A-ZÉÈÀ][a-zéèàùâêîôûç]{2,})', lambda m: m.group(0) if ('@' in m.group(0) or 'www' in m.group(0)) else m.group(1) + m.group(2) + ' ' + m.group(3), x)
    for a, b in FW.items(): x = x.replace(a, b)
    x = re.sub(r'[ \t]+–[ \t]*$', '', x, flags=re.M)          # ⑤ 舊分隔線留在行尾的「 –」
    x = re.sub(r'(?<=\w) \.(?=\s|$)', '.', x)
    x = re.sub(r'(?<=[?!])(?=[A-ZÉÈÀ][a-zéèàù])', ' ', x)       # 「révu ?Salut」問號後補空格                # 全形句號換掉後留下的「Salut .」
    return x
def fix(x): return fr(x).replace('Ecoutez', 'Écoutez')
idx={'co':[],'ce':[]}
for skill,key,txt in [('listening','co','script_fr'),('reading','ce','text_fr')]:
    for t in json.load(open(E+'/'+skill+'.json',encoding='utf-8'))['tests']:
        c=list(cues.get(t['id'],[]))
        for q,v in (man.get(t['id']) or {}).items():
            i=int(q)-1
            while len(c)<=i: c.append(None)
            if v.get('t') is not None: c[i]=v['t']   # 手標是 null＝「復原」，照自動的（跟 mock.html 一樣）
        Q=[{'n':int(q['q']),'img':img(q['img']) if q.get('img') else '','stem':fix(q.get('stem','')),'opts':[fr(o) for o in q['opts']],'a':q['answer'],'t':fr(q[txt])} for q in t['questions']]
        d={'id':t['id'],'skill':key,'label':lab(t['label']),'audio':('audio/'+os.path.basename(t['audio'])) if key=='co' else '','cues':c,'q':Q}
        open(O+'/data/'+t['id']+'.js','w',encoding='utf-8').write('TCF_LOAD('+json.dumps(d,ensure_ascii=False)+');\n')
        idx[key].append({'id':t['id'],'label':lab(t['label']),'n':len(Q)})
open(O+'/data/index.js','w',encoding='utf-8').write('TCF_INDEX('+json.dumps(idx,ensure_ascii=False)+');\n')
# 11-30：模板裡的中文註解不帶進練習包（老師看原始碼也不會看到中文）
_h = open(R+'/tools/exam_prof_index.html', encoding='utf-8').read()
_h = re.sub(r'<!--.*?-->', '', _h, flags=re.S)
_h = re.sub(r'/\*[^*]*[\u3400-\u9fff][^*]*\*/', '', _h)
_h = '\n'.join(l.split('//')[0].rstrip() if re.search(r'//[^\n]*[\u3400-\u9fff]', l) else l for l in _h.split('\n'))
open(O+'/index.html', 'w', encoding='utf-8').write(_h)
print('ok', len(idx['co']), len(idx['ce']), 'img', len(os.listdir(O+'/img')))
