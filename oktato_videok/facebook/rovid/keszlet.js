// A napi rövid videók témakészlete és naptára a kész leckék bevezető fejtörőiből.
//   node facebook/rovid/keszlet.js   -> facebook/rovid/keszlet.md
const fs = require('fs'), path = require('path');
const GY = path.join(__dirname, '..', '..');
console.warn = console.log; const ki = console.log; console.log = () => {};      // a leckék ábrafájljai írnak a képernyőre
// kész videók (a mappájuk száma) -> a forrás leckéje; ezek nem kerülnek újra sorra
const KESZ = ['06_egyenletek_egyenlotlensegek/02_egyenletrendszerek/feladatmegoldas', '01_halmazok_logika/01_halmazmuveletek/tananyag', '01_halmazok_logika/03_logika/tananyag',
  '03_szamok_szamelmelet/02_szamrendszerek/tananyag', '04_hatvany_gyok_logaritmus/01_hatvanyozas/tananyag', '04_hatvany_gyok_logaritmus/02_gyokok/feladatmegoldas', '05_algebrai_kifejezesek/02_nevezetes_azonossagok/tananyag',
  '05_algebrai_kifejezesek/03_algebrai_tortek/tananyag', '06_egyenletek_egyenlotlensegek/01_elsofoku_egyenletek/feladatmegoldas', '07_arany_szazalek_penzugy/02_szazalekszamitas/tananyag',
  '03_szamok_szamelmelet/01_oszthatosag/tananyag', '03_szamok_szamelmelet/01_oszthatosag/emelt_tananyag', '07_arany_szazalek_penzugy/01_aranyossag/tananyag', '03_szamok_szamelmelet/03_valos_szamok/feladatmegoldas', '06_egyenletek_egyenlotlensegek/02_egyenletrendszerek/tananyag',
  '07_arany_szazalek_penzugy/02_szazalekszamitas/emelt_tananyag', '03_szamok_szamelmelet/03_valos_szamok/tananyag', '03_szamok_szamelmelet/04_normalalak_kerekites/tananyag', '06_egyenletek_egyenlotlensegek/06_exponencialis_egyenletek/tananyag', '11_sikgeometria/01_alapfogalmak/tananyag'];
// ismétlődő fejtörők (két leckében is szerepel ugyanaz), és ami önmagában nem fejtörő
const KIHAGY = ['01_szamok_es_betuk/03_altema/tananyag', '01_szamok_es_betuk/04_altema', '01_szamok_es_betuk/06_altema', '01_szamok_es_betuk/12_altema/feladatmegoldas', '01_halmazok_logika/04_bizonyitas/emelt_feladatmegoldas', '13_koordinatageometria/01_vektorok/emelt_feladatmegoldas'];
const lista = [];
(function jar(d) { fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  if (['.build', 'node_modules'].includes(e.name)) return; const f = path.join(d, e.name);
  if (e.isDirectory()) return jar(f); if (e.name !== 'content.js') return;
  const rel = path.relative(GY, d).split(path.sep).join('/'); if ([...KESZ, ...KIHAGY].some((x) => rel.includes(x))) return;
  const b = (require(f).bevezeto || []).map((x) => x.say);
  // a fejtörő: a „fejtörő / kérdés” szótól a témalistáig
  let i = b.findIndex((s) => /fejtörő|kérdéssel|fejszámolással|Képzelj/.test(s)); if (i < 0) i = b.findIndex((s, n) => n > 0 && /\?/.test(s)); if (i < 0) return;
  let s = b[i]; if (b[i + 1] && !/\?/.test(s) && !/^(Ma |Lesz |Ebben|Kezdjük)/.test(b[i + 1])) s += ' ' + b[i + 1];
  s = s.replace(/^.*?(fejtörő|fejtörővel|kérdéssel|fejszámolással|kezdéshez|indulásnak)[^.!:?]{0,25}[!:.] ?/, '').replace(/ ?(A választ [^.!?]*|Gondolkozz rajta[^.!?]*|Tippelj, a videó[^.!?]*|Gondold végig, a videó[^.!?]*)[.!]/g, '').replace(/ ?[^.!?]*(feladat(ban|nál| után)|a? ?videó(ban| közben)|állítsd meg)[^.!?]*[.!]/gi, '').trim();
  if (/^Megvan/.test(s) && i) s = b[i - 1] + ' ' + s;
  if (!/\?/.test(s) && s.length < 60) return;
  const t = rel.split('/'); lista.push({ rel, tema: t[0] === 'erettsegi' ? +t[1].slice(0, 2) : 0, al: t[2], emelt: /emelt/.test(rel), s: s[0].toUpperCase() + s.slice(1) });
}); })(path.join(GY, 'erettsegi'));
(function jar8() { const g = path.join(GY, '8_osztaly', '01_szamok_es_betuk'); fs.readdirSync(g).forEach((a) => { const d = path.join(g, a, 'tananyag'), f = path.join(d, 'content.js'); if (!fs.existsSync(f)) return;
  const rel = path.relative(GY, d).split(path.sep).join('/'); if (KIHAGY.some((x) => rel.includes(x))) return;
  const b = (require(f).bevezeto || []).map((x) => x.say), i = b.findIndex((s, n) => n > 0 && /\?/.test(s)); if (i < 0) return;
  lista.push({ rel, tema: 0, al: a, emelt: false, s: (i && /Gondolj/.test(b[i - 1]) ? b[i - 1] + ' ' : '') + b[i].replace(/^(Kezdjük[^!]*!|Ma átismételjük[^.]*\.) ?/, '') }); }); })();

const HO = ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.'], NAP = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];
const elso = [['bemutatkozás (kitűzve)', '12_bemutatkozas'], ['élő óra meghívó', '11_elo_ora_meghivo'], ['toll', '01_toll'], ['20% fel, 20% le', '10_husz_szazalek'], ['49 · 51 fejben', '07_fejszamolas'], ['tégla', '09_tegla'], ['kávé vagy tea', '02_kave_tea'],
  ['élő óra meghívó újra: „holnap kezdünk”', '11_elo_ora_meghivo'], ['mozi (az első élő óra napja)', '03_mozi'], ['tíz ujj', '04_tiz_ujj'], ['16/64', '08_hatosok'], ['oldalbemutató', '13_oldalbemutato'], ['kerítés', '06_kerites'], ['2 a századikon', '05_ketto_a_szazon'],
  ['kabócák', '14_kabocak'], ['100 szekrény', '15_szekrenyek'], ['3 ember, 3 kerítés', '16_harom_ember'], ['a századik jegy', '17_szazadik_jegy'], ['fácánok és nyulak', '18_facan_nyul'], ['100 kiló uborka', '19_uborka'], ['0,999… = 1', '20_vegtelen_kilences'],
  ['papírhajtás a Holdig', '21_papirhajtas'], ['baktériumok', '22_bakteriumok'], ['óramutatók', '23_oramutatok']];
// az élő órák hetei: témakör-mappa száma (a 16. héttől vegyesen)
const HETEK = [1, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 2, 15, 16];
const vissza = [...lista], sorok = []; const kezd = Date.UTC(2027, 0, 4), het1 = Date.UTC(2027, 0, 11);
const vegy = (szuro) => { let i = vissza.findIndex(szuro); if (i < 0) i = 0; return vissza.splice(i, 1)[0]; };
// a hét témájából közép és emelt felváltva; a többi napra a legtöbb maradékkal bíró témából jön
const NAPOK = 181; let utolso = null;
for (let n = 0; n < NAPOK && (n < elso.length || vissza.length); n++) {
  const t = kezd + n * 864e5, d = new Date(t), nap = `${HO[d.getUTCMonth()]} ${d.getUTCDate()}. ${NAP[d.getUTCDay()]}`;
  if (n < elso.length) { sorok.push(`| ${nap} | **${elso[n][0]}** | [${elso[n][1]}](${fs.existsSync(path.join(__dirname, elso[n][1])) ? '' : '../rovid_bemutato/'}${elso[n][1]}/forgatokonyv.md) | forgatókönyv kész |`); continue; }
  const het = Math.floor((t - het1) / (7 * 864e5)), tema = HETEK[het], w = d.getUTCDay();
  let x; if (tema && [1, 2, 4, 6].includes(w) && vissza.some((q) => q.tema === tema)) x = vegy((q) => q.tema === tema && (q.emelt === (w === 6) )) ;
  else { const db = {}; vissza.forEach((q) => { if (q.tema !== tema && q.tema !== utolso) db[q.tema] = (db[q.tema] || 0) + 1 - (q.tema === 10 ? 0.5 : 0); }); const m = Object.entries(db).sort((a, b) => b[1] - a[1])[0];
    const c = m ? +m[0] : vissza[0].tema; x = vissza.some((q) => q.tema === c && !q.emelt) ? vegy((q) => q.tema === c && !q.emelt) : vegy((q) => q.tema === c); }
  utolso = x.tema;
  sorok.push(`| ${nap} | ${x.s.replace(/\|/g, '\\|')} | [${x.tema ? x.rel.split('/').slice(1, 3).map((y) => +y.slice(0, 2)).join('.') + (x.emelt ? ' emelt' : '') : '8. oszt.'}](../../${x.rel}/content.js) | |`);
}
const md = ['# Napi rövid videók: témakészlet és naptár', '', '*Ezt a fájlt a `keszlet.js` készíti; kézzel ne írd át.*', '',
  `2027. jan. 4-től naponta egy videó, összesen **${sorok.length} nap** (júl. 3-ig). A fejtörők a kész leckék bevezetőiből jönnek, a megoldásuk a hivatkozott leckében van. Tartalékban még **${vissza.length}** fejtörő maradt.`, '',
  'A hétfői, keddi, csütörtöki és szombati videó az élő órák heti témájához igazodik, a többi vegyes. A sorrend szabadon cserélhető. Az emelt szintűek közül csak azt érdemes megcsinálni, amelyik 1 percben elmondható; a többi helyére a tartalékból jön másik.', '',
  '| Nap | Fejtörő | Forrás | Állapot |', '|---|---|---|---|', ...sorok, '', '## Tartalék', '', ...vissza.map((x) => `- ${x.s} ([${x.rel.split('/').slice(1, 3).map((y) => parseInt(y, 10)).join('.')}](../../${x.rel}/content.js))`), ''];
fs.writeFileSync(path.join(__dirname, 'keszlet.md'), md.join('\n'), 'utf8');
ki('napok:', sorok.length, '· tartalék:', vissza.length);
