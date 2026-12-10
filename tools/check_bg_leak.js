// tools/check_bg_leak.js — 查「生活背景頁／出題老師的世界故事」裡的情節字，在題庫原文出現在哪幾題（只讀）
// 目的：核對「不含題目內容」的說法；出現 ≠ 洩題，要人工看情節是否照搬
// 用法：node tools/check_bg_leak.js
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const W = ['pot de départ', 'portes ouvertes', 'fête des voisins', 'stage de photo', 'Restos du', 'médiathèque', '1er juillet', 'colonie', 'chalet',
  'carte Vitale', 'deux pièces', 'Navigo', 'Nutri', 'état des lieux', 'soldes', "période d'essai", 'dossier complet', 'francisation', 'Fête de la musique',
  "taxe d'habitation", 'travaux', 'ascenseur', 'Montréal', 'cabane à sucre', 'Bises', 'pêche blanche', 'grève', 'mutuelle', 'covoiturage', 'circuit court',
  'clavardage', 'courriel', 'cégep', 'Radio-Canada', 'radio associative', 'Je t\'embrasse', 'carte postale', 'Coucou'];
const hits = {}; W.forEach(w => hits[w] = []);
for (const f of ['reading.json', 'listening.json'])
  for (const t of JSON.parse(fs.readFileSync(path.join(R, 'assets/tcf/exam', f), 'utf8')).tests)
    for (const q of t.questions) {
      const s = [q.text_fr, q.script_fr, q.stem, ...(q.opts || [])].join(' ').toLowerCase();
      for (const w of W) if (s.includes(w.toLowerCase())) hits[w].push(`${t.id}#${q.q}`);
    }
for (const w of W) console.log(`${w}：${hits[w].length}　${hits[w].slice(0, 12).join(' ')}`);
