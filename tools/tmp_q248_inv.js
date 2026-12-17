// Q248 唯讀：看 q235 腳本重跑的輸出，數還有幾處時態標錯。參數：json 路徑
const A = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8')).all;
const show = (n, X) => { console.log(`${n}：${X.length}`); X.slice(0, 12).forEach(x => console.log('   ', x.test, x.q, x.field, x.sf, x.f, x.fZh)); };
const imp = A.filter(x => x.typ === 'IMP');
show('命令句總數', imp.slice(0, 0)); console.log(imp.length);
show('命令句沒標成命令式', imp.filter(x => !/^Imp\.Pres/.test(x.f)));
show('命令句標成 nous', imp.filter(x => /1\.P/.test(x.f)));
const Q = A.filter(x => /^(Q-|INC|ADV|OTH)/.test(x.typ));
show('問句／插入句標成非變位', Q.filter(x => /^(Inf|Part)/.test(x.f)));
show('問句標成命令或虛擬', Q.filter(x => /^(Imp|Sub)\./.test(x.f)));
show('條件式字尾卻標現在式', Q.filter(x => /(rais|rait|rions|riez|raient)$/i.test(x.sf.split('-')[0]) && /^Ind\.Pres/.test(x.f)));
show('未完成字尾卻標現在式', Q.filter(x => /(ais|ait|ions|iez|aient)$/i.test(x.sf.split('-')[0]) && !/(rais|rait|rions|riez|raient|fait|plaît|plait|sais|vais|connais|connait)$/i.test(x.sf.split('-')[0]) && /^Ind\.Pres/.test(x.f)));
show("n'est-ce pas", A.filter(x => x.typ === 'Q-nestcepas'));
['co_3#27', 'co_22#29', 'co_11#24', 'ce_20#17', 'co_21#13', 'co_11#33', 'ce_18#39', 'ce_24#38', 'ce_27#26', 'ce_24#35', 'co_14#22', 'co_12#27'].forEach(k => A.filter(x => x.test + '#' + x.q === k && !/^Q-est/.test(x.typ)).forEach(x => console.log(k, x.sf, x.typ, 'N=' + x.N, x.f, x.fZh)));
