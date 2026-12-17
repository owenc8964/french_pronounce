// Q248 唯讀：逐條對現行檔查字串還在不在，印行號＋前後文。不寫任何檔。
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const cache = {};
const lines = f => cache[f] || (cache[f] = fs.readFileSync(path.join(root, f), 'utf8').split('\n'));
const list = fs.readFileSync(path.join(__dirname, process.argv[2]), 'utf8').split('\n');
for (const row of list) {
  if (!row.trim() || row.startsWith('//')) { if (row) console.log(row); continue; }
  const [id, f, needle, w] = row.split(' @@ ');
  const W = +(w || 90);
  let hits = [];
  try {
    const re = needle.startsWith('re:') ? new RegExp(needle.slice(3)) : null;
    lines(f).forEach((l, i) => {
      const p = re ? l.search(re) : l.indexOf(needle);
      if (p >= 0) hits.push((i + 1) + ': ' + l.slice(Math.max(0, p - 30), p + W).trim());
    });
  } catch (e) { hits = ['ERR ' + e.message]; }
  console.log(`[${id}] ${f} «${needle}» → ${hits.length}`);
  hits.slice(0, 6).forEach(h => console.log('    ' + h));
}
