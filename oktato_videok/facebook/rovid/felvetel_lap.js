// Másik sorozathoz a 2. paraméter a mappa, a 3. a fájlnév eleje:  … 001,002 facebook/rovid_erettsegi erettsegi_   ·   a három bemutatóhoz:  12,11,13 facebook/rovid_bemutato
// Felvételi lap: a videók szövege egy fájlban, a felvétel sorrendjében.   node facebook/rovid/felvetel_lap.js 01,10,07   -> FELVETEL.md
const fs = require('fs'), path = require('path');
const sorrend = (process.argv[2] || '01,10,07,09,02,03,04,08,06,05,14,15,16,17,18,19,20,21,22,23').split(',');
const DIR = path.resolve(process.argv[3] || __dirname), NEV = process.argv[4] || 'rovid_', mappak = fs.readdirSync(DIR);
const L = ['# Felvételi lap', '', 'Telefon állítva, szemmagasságban, a fény elölről. Egy videó = egy fájl, végig a kamerába mondva.', '',
  '- **Új sor = kb. 1 mp szünet.** Ebből tudja a program, mikor váltson.', '- **⏸ = ennyi másodpercig maradj csendben**, ilyenkor megy a visszaszámláló.',
  '- 🧑 = te látszol, 🎬 = az animáció látszik (ilyenkor nézheted a papírt).', '- Ha elrontod, kezdd elölről, és csak a jót tartsd meg. Az elején és a végén maradj 1–2 mp-ig csendben.',
  '- A saját szavaiddal is mondhatod, de a sorok sorrendje maradjon. A felirat az itteni szöveg lesz, ezért ha nagyon eltérsz tőle, szólj.', '- A fájl neve: `' + NEV + '` és a videó száma, például `' + NEV + sorrend[0] + '.mp4`.', ''];
sorrend.forEach((n, i) => { const m = mappak.find((x) => x.startsWith(n + '_')), d = require(path.join(DIR, m, 'content.js'));
  L.push(`## ${i + 1}. ${d.cim} → \`${NEV}${n}\``, ''); d.reszek.forEach((r) => { r.lepesek.forEach((l, j) => L.push(`${j ? '' : r.tipus === 'tanar' ? '🧑 ' : '🎬 '}${l.say}${l.pause ? ` **⏸ ${l.pause} mp**` : ''}`, '')); }); });
fs.writeFileSync(path.join(DIR, 'FELVETEL.md'), L.join('\n'), 'utf8'); console.log('Kész: FELVETEL.md');
