// 讀 Lucas 的「学习资料」Excel，列出有底色或紅字的列（只讀不寫）
// 2026-12-22 起：黃底＝下次要練、藍底＝已經學過／寫過
// 用法：node tools/lucas_xlsx_marks.js "<檔案.xlsx>" [黃|藍|紅|sheets|all] [表名片段]
const fs = require('fs'), zlib = require('zlib');
const [file, mode = 'sheets', only = ''] = process.argv.slice(2);
const buf = fs.readFileSync(file);

function unzip(b) {
  let e = b.length - 22;
  while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error('不是 xlsx');
  const n = b.readUInt16LE(e + 10); let p = b.readUInt32LE(e + 16); const out = {};
  for (let i = 0; i < n; i++) {
    const m = b.readUInt16LE(p + 10), cs = b.readUInt32LE(p + 20), nl = b.readUInt16LE(p + 28);
    const xl = b.readUInt16LE(p + 30), cl = b.readUInt16LE(p + 32), lo = b.readUInt32LE(p + 42);
    const name = b.toString('utf8', p + 46, p + 46 + nl);
    const s = lo + 30 + b.readUInt16LE(lo + 26) + b.readUInt16LE(lo + 28);
    const raw = b.subarray(s, s + cs);
    out[name] = () => (m === 8 ? zlib.inflateRawSync(raw) : raw).toString('utf8');
    p += 46 + nl + xl + cl;
  }
  return out;
}
const z = unzip(buf);
const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, '&');
const attr = (s, k) => (s.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')) || [])[1];
const texts = s => [...s.replace(/<rPh[\s\S]*?<\/rPh>/g, '').matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(m => dec(m[1])).join('');
const col = s => { const c = (s || '').match(/<(?:color|fgColor)\b([^>]*)/); return c ? (attr(c[1], 'rgb') || (attr(c[1], 'theme') ? 'theme' + attr(c[1], 'theme') : '')) : ''; };
const block = (x, t) => (x.match(new RegExp('<' + t + '\\b[^>]*>([\\s\\S]*?)</' + t + '>')) || [, ''])[1];
const items = (x, t) => [...x.matchAll(new RegExp('<' + t + '\\b[^>]*?(?:/>|>[\\s\\S]*?</' + t + '>)', 'g'))].map(m => m[0]);

const st = z['xl/styles.xml']();
const fonts = items(block(st, 'fonts'), 'font').map(col), fills = items(block(st, 'fills'), 'fill').map(col);
const xfs = [...block(st, 'cellXfs').matchAll(/<xf\b([^>]*)/g)].map(m => ({ font: fonts[+attr(m[1], 'fontId')] || '', fill: fills[+attr(m[1], 'fillId')] || '' }));
const ss = z['xl/sharedStrings.xml'] ? items(z['xl/sharedStrings.xml'](), 'si').map(s => ({ t: texts(s), c: [...new Set([...s.matchAll(/<rPr>([\s\S]*?)<\/rPr>/g)].map(m => col(m[1])).filter(Boolean))] })) : [];
const rel = {};
for (const m of z['xl/_rels/workbook.xml.rels']().matchAll(/<Relationship\b([^>]*)/g)) rel[attr(m[1], 'Id')] = attr(m[1], 'Target').replace(/^\/?(xl\/)?/, 'xl/');
const sheets = [...z['xl/workbook.xml']().matchAll(/<sheet\b([^>]*)/g)].map(m => ({ name: dec(attr(m[1], 'name')), f: rel[attr(m[1], 'r:id')] }));

const rgb = c => /^[0-9A-F]{8}$/i.test(c) ? [2, 4, 6].map(i => parseInt(c.slice(i, i + 2), 16)) : null;
const kind = c => { const v = rgb(c); if (!v) return ''; const [r, g, b] = v; if (r > 200 && g > 180 && b < 190 && r - b > 50) return '黃'; if (b > 180 && b - r > 30) return '藍'; if (r > 180 && g < 90 && b < 90) return '紅'; return ''; };

for (const sh of sheets) {
  if (only && !sh.name.includes(only)) continue;
  const x = z[sh.f](), tally = {}, rows = [];
  for (const r of x.matchAll(/<row\b([^>]*)>([\s\S]*?)<\/row>/g)) {
    const cells = [];
    for (const c of r[2].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const s = xfs[+(attr(c[1], 's') || 0)] || { font: '', fill: '' }, body = c[2] || '', t = attr(c[1], 't');
      const v = (body.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
      const o = t === 's' ? ss[+v] : { t: t === 'inlineStr' ? texts(body) : dec(v || ''), c: [] };
      const fcs = [s.font, ...o.c];
      if (o.t || kind(s.fill)) { const k = '底' + (s.fill || '無') + '/字' + fcs.join(','); tally[k] = (tally[k] || 0) + 1; }
      cells.push({ ref: attr(c[1], 'r'), t: o.t, bg: kind(s.fill), fg: fcs.map(kind).includes('紅') ? '紅' : '' });
    }
    rows.push({ n: attr(r[1], 'r'), cells });
  }
  if (mode === 'sheets') { console.log('## ' + sh.name + '（' + rows.length + ' 列）', JSON.stringify(tally)); continue; }
  const hit = rows.filter(r => mode === 'all' || r.cells.some(c => c.t && (c.bg === mode || c.fg === mode)));
  if (!hit.length) continue;
  console.log('\n## ' + sh.name);
  for (const r of hit) {
    console.log('--- 第 ' + r.n + ' 列');
    for (const c of r.cells) if (c.t) console.log(`[${c.ref}${c.bg ? ' ' + c.bg + '底' : ''}${c.fg ? ' 紅字' : ''}] ${c.t}`);
  }
}
