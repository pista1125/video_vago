// Érettségi · 11. Síkgeometria · 11.3 Négyszögek és sokszögek · FELADATMEGOLDÁS (középszint)
// Öt hivatalos (OH) középszintű feladat: 2026. okt. 2., 2021. máj. 9., 2024. máj. 14. a), 2023. máj. 17. a), 2023. okt. 15. a)
// (összesen 17 pont, a pontozás a javítási-értékelési útmutatókból), és három saját gyakorló feladat (deltoid, húrtrapéz, szabályos hatszög); házi kihívás.
// Csak visszautalás (már más videóban szerepel): 2024. okt. 6. (2.3), 2024. máj. 14. c) (6.3 FM), 2026. okt. 9. és 2025. máj. 14. c) (1.3 FM),
// 2021. máj. 4. (7.1 FM); a 11.2-é: 2020. máj. 18. a), 2023. máj. 14. a), 2023. máj. 17. b); a 11.7-é: 2022. okt. 14. c).
// Más témakörnek (12. Trigonometria): 2021. máj. 14. a), 2023. máj. 14. b), 2023. okt. 14. b). További gyakorlásra: 2022. okt. 6., 2026. máj. 4.
// Párja: ../tananyag (annak példáit nem ismétli). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak113.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const { harom } = require('../../../../engine/halmazabra');
const G = require('../abrak113');

// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const GY = (x) => (/^([\d ]+|[a-z])$/i.test(`${x}`) ? `√${x}` : `√(${x})`);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say, pause: 5, show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const AB = (id, svg, leiras, w = 600, h = 560) => ({ ...A.abra(id, G.illeszt(svg, w - 10, h), leiras), bal: true, w });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GYF = 'Gyakorló feladat';
const S3 = Math.sqrt(3);

// ---- ábrák ----
// 1. feladat: szabályos 13-szög, egy csúcsból 10 átló
const P13 = G.nevez('ABCDEFGHIJKLM', G.szabalyos(13, 5, 90));
const TIZENHAROM = G.rajz({ s: 46, pont: P13, nevek: 'A', e: [
  { sokszog: 'ABCDEFGHIJKLM', fill: '#ffffff', tone: 'blue' },
  ...'CDEFGHIJKL'.split('').map((p) => ({ k: 'a1', sz: 'A' + p, tone: 'red', w: 3.5, r: true })),
  { k: 'szom', sz: 'AB', tone: 'green', w: 8, r: true }, { k: 'szom', sz: 'AM', tone: 'green', w: 8, r: true },
] });

// fejtörő: 10 barát egy kerek asztalnál
const P10 = G.nevez('ABCDEFGHIJ', G.szabalyos(10, 5, 90));
const ASZTAL = G.rajz({ s: 44, pont: P10, nevek: '', e: [
  { kor: [0, 0, 3.6], fill: '#f3dfb8', tone: '#b98a3a', w: 6 },
  ...'ABCDEFGHIJ'.split('').map((p, i, L) => ({ k: 'szom', sz: p + L[(i + 1) % 10], tone: '#c3cbe0', szagg: true, r: true })),
  ...'CDEFGHI'.split('').map((p) => ({ k: 'a1', sz: 'A' + p, tone: 'green', w: 4, r: true })),
  ...'ABCDEFGHIJ'.split('').map((p) => ({ tx: '🙂', at: P10[p], m: 46 })),
] });

// 2. feladat: nyolcszög két átlóval (háromszög, négyszög, ötszög)
const P8 = G.nevez('ABCDEFGH', G.szabalyos(8, 5, 112.5));
const NYOLC = G.rajz({ s: 44, pont: P8, nevek: 'A', e: [
  { k: 'h3', sokszog: 'ABC', fill: 'sarga', r: true }, { k: 'h4', sokszog: 'ACDE', fill: 'kek', r: true }, { k: 'h5', sokszog: 'AEFGH', fill: 'zold', r: true },
  { sokszog: 'ABCDEFGH', fill: 'none', tone: 'blue' },
  { k: 'at', sz: 'AC', tone: 'red' }, { k: 'at', sz: 'AE', tone: 'red' },
  { k: 'h3', tx: '3', at: [(P8.A[0] + P8.B[0] + P8.C[0]) / 3, (P8.A[1] + P8.B[1] + P8.C[1]) / 3], m: 40, r: true },
  { k: 'h4', tx: '4', at: [(P8.A[0] + P8.C[0] + P8.D[0] + P8.E[0]) / 4, (P8.A[1] + P8.C[1] + P8.D[1] + P8.E[1]) / 4], m: 40, r: true },
  { k: 'h5', tx: '5', at: [(P8.A[0] + P8.E[0] + P8.F[0] + P8.G[0] + P8.H[0]) / 5, (P8.A[1] + P8.E[1] + P8.F[1] + P8.G[1] + P8.H[1]) / 5], m: 40, r: true },
] });

// 3. feladat: szabályos tízszög, belső és külső szög
const P10b = G.nevez('ABCDEFGHIJ', G.szabalyos(10, 5, 252));
const kiter = (p, q, t) => [q[0] + (q[0] - p[0]) * t, q[1] + (q[1] - p[1]) * t];
const TIZ = G.rajz({ s: 44, pont: { ...P10b, O: [0, 0], X: kiter(P10b.A, P10b.B, 0.9) }, nevek: 'ABO', e: [
  { sokszog: 'ABCDEFGHIJ', fill: '#ffffff', tone: 'blue' },
  { k: 'bel', szog: 'ABC', rr: 42, cimke: '144°', cd: 76, tone: 'red', r: true },
  { k: 'kul', sz: 'BX', szagg: true, r: true }, { k: 'kul', szog: 'XBC', rr: 58, cimke: '36°', cd: 92, tone: 'green', fill: 'zold', r: true },
  { k: 'har', sz: 'OA', tone: 'purple', r: true }, { k: 'har', sz: 'OB', tone: 'purple', r: true }, { k: 'har', sokszog: 'OAB', fill: 'lila', r: true },
  { k: 'har', szog: 'AOB', rr: 40, cimke: '36°', tone: 'purple', r: true },
], nevHely: { O: [0, -30] } });

// 4. feladat: AB = 24, a többi oldal 12 – C(18; 6√3), D(6; 6√3), T(6; 0), E(12; 0)
const H = 6 * S3;
const TRAP = G.rajz({ s: 26, pont: { A: [0, 0], B: [24, 0], C: [18, H], D: [6, H], T: [6, 0], E: [12, 0] }, nevek: 'ABCD', e: [
  { k: 'h', sokszog: 'ATD', fill: 'sarga', r: true }, { k: 'sz', sokszog: 'AED', fill: 'zold', r: true },
  { sokszog: 'ABCD', fill: 'none', tone: 'blue' },
  { tx: '24', kozep: 'AB', d: [0, 34] }, { tx: '12', kozep: 'CD' }, { tx: '12', kozep: 'AD', d: [-34, -4] }, { tx: '12', kozep: 'BC', d: [34, -4] },
  { vonas: 'AD', n: 1 }, { vonas: 'CD', n: 1 }, { vonas: 'BC', n: 1 },
  { k: 'm', sz: 'DT', szagg: true, r: true }, { k: 'm', derek: 'DTA', r: true }, { k: 'm', pont: 'T', r: true },
  { k: 'mt', tx: '6', kozep: 'AT', d: [0, 30], tone: 'red', r: true }, { k: 'mt', tx: '18', kozep: 'TB', d: [0, 30], tone: 'red', r: true },
  { k: 'al', szog: 'TAD', rr: 46, cimke: '60°', tone: 'red', r: true },
  { k: 'pa', sz: 'DE', tone: 'green', r: true }, { k: 'pa', pont: 'E', tone: 'green', r: true },
], elol: ['mt', 'al'], nevHely: { E: [18, -26], T: [-16, 26] } });

// 5. feladat: Venn-diagram (az OH-lap ábrája szerint)
const VENN = (id) => harom({ id, u: 'H: négyszögek', nevek: ['E', 'M', 'F'], cimkek: ['átlói egyenlők', 'átlói merőlegesek', 'átlói felezik egymást'],
  ertek: { abc: 'N', ac: 'T', bc: 'R', c: 'P' }, size: 70 });

// 6. feladat: deltoid AB = AD = 13, CB = CD = 20, BD = 24 – A(0; 0), E(5; 0), C(21; 0), B(5; −12), D(5; 12)
const DELT = G.rajz({ s: 18, pont: { A: [0, 0], B: [5, -12], C: [21, 0], D: [5, 12], E: [5, 0] }, nevek: 'ABCD', e: [
  { k: 'h1', sokszog: 'AEB', fill: 'sarga', r: true }, { k: 'h2', sokszog: 'EBC', fill: 'kek', r: true },
  { sokszog: 'ABCD', fill: 'none', tone: 'purple' },
  { vonas: 'AB', n: 1, tone: 'purple' }, { vonas: 'AD', n: 1, tone: 'purple' }, { vonas: 'BC', n: 2, tone: 'purple' }, { vonas: 'CD', n: 2, tone: 'purple' },
  { tx: '13', kozep: 'AB', d: [-26, 10] }, { tx: '20', kozep: 'BC', d: [24, 16] },
  { k: 'bd', sz: 'BD', tone: 'blue' }, { k: 'bd', tx: '12', kozep: 'BE', d: [-24, 0], tone: 'blue' }, { k: 'bd', tx: '12', kozep: 'ED', d: [-24, 0], tone: 'blue' },
  { k: 'ac', sz: 'AC', tone: 'red', r: true }, { k: 'ac', derek: 'CEB', r: true },
  { k: 'r1', tx: '5', kozep: 'AE', d: [0, -24], tone: 'red', r: true }, { k: 'r2', tx: '16', kozep: 'EC', d: [0, -24], tone: 'red', r: true },
], elol: ['r1', 'r2'] });

// 7. feladat: húrtrapéz 26, 10, 17 – C(18; 15), D(8; 15), T(8; 0)
const VIRAG = G.rajz({ s: 22, pont: { A: [0, 0], B: [26, 0], C: [18, 15], D: [8, 15], T: [8, 0], U: [18, 0] }, nevek: 'ABCD', e: [
  { k: 'h', sokszog: 'ATD', fill: 'sarga', r: true },
  { sokszog: 'ABCD', fill: 'none', tone: 'green' },
  { tx: '26', kozep: 'AB', d: [0, 32] }, { tx: '10', kozep: 'CD' }, { tx: '17', kozep: 'AD', d: [-30, -4] }, { tx: '17', kozep: 'BC', d: [30, -4] },
  { vonas: 'AD', n: 1, tone: 'green' }, { vonas: 'BC', n: 1, tone: 'green' },
  { k: 'm', sz: 'DT', szagg: true, r: true }, { k: 'm', derek: 'DTA', r: true }, { k: 'm', pont: 'T', r: true },
  { k: 'mt', tx: '8', kozep: 'AT', d: [0, 30], tone: 'red', r: true }, { k: 'mm', tx: 'm = 15', kozep: 'DT', d: [48, 0], tone: 'red', r: true },
  { k: 'cu', sz: 'CU', szagg: true, r: true }, { k: 'cu', derek: 'CUB', r: true }, { k: 'cu', pont: 'U', r: true }, { k: 'cu', tx: '15', kozep: 'CU', d: [26, 0], tone: 'red', r: true },
  { k: 'at', sz: 'AC', tone: 'purple', r: true }, { k: 'at2', tx: '18', kozep: 'AU', d: [0, -26], tone: 'purple', r: true },
], elol: ['mt', 'mm', 'at2'] });

// 8. feladat: szabályos hatszög, a = 8; ACDF téglalap; M az AC felezőpontja
const P6 = G.nevez('ABCDEF', G.szabalyos(6, 8, 180));
const M = [(P6.A[0] + P6.C[0]) / 2, (P6.A[1] + P6.C[1]) / 2];
const HAT = G.rajz({ s: 30, pont: { ...P6, M }, nevek: 'ABCDEF', e: [
  { k: 't', sokszog: 'ACDF', fill: 'sarga', r: true }, { k: 'abc', sokszog: 'ABC', fill: 'kek', r: true },
  { sokszog: 'ABCDEF', fill: 'none', tone: 'blue' },
  { tx: '8', kozep: 'AB' }, { tx: '8', kozep: 'BC' },
  { k: 'bel', szog: 'ABC', rr: 36, cimke: '120°', cd: 64, tone: 'red', r: true },
  { k: 'ac', sz: 'AC', tone: 'red', r: true }, { k: 'bm', sz: 'BM', szagg: true, r: true }, { k: 'bm', derek: 'BMC', r: true }, { k: 'bm', pont: 'M', r: true },
  { k: 'bm', tx: '4', kozep: 'BM', d: [-22, 0], tone: 'red', r: true },
  { k: 'te', sz: 'CD', tone: 'amber', r: true }, { k: 'te', sz: 'DF', tone: 'amber', r: true }, { k: 'te', sz: 'FA', tone: 'amber', r: true },
], nevHely: { M: [26, -18] }, elol: ['bm'] });

module.exports = {
  id: 'erettsegi_11_3_negyszogek_sokszogek_feladatmegoldas',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Négyszögek és sokszögek – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a négyszögeket és a sokszögeket. Most érettségi feladatokon gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Tíz barát ül egy kerek asztalnál. Mindenki mindenkivel koccint, kivéve a két szomszédját, mert velük már az elején koccintott. Hány koccintás lesz még?',
      show: [{ t: 'emoji', e: '🥂', at: 0.15 }, { t: 'iras', text: '10 barát, a szomszédokat kihagyva?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ az első feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesznek rövid kérdések átlókról és szögekről, egy trapéz, egy Venn-diagram négyszögekkel, egy deltoid, egy virágágyás és egy szabályos hatszög.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Átlók, szögek', szo: 'rövid' }, { html: 'Trapéz, Venn-diagram', szo: 'trapéz' },
        { html: 'Deltoid, virágágyás', szo: 'deltoid' }, { html: 'Szabályos hatszög', szo: 'hatszög' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.3', title: 'Négyszögek és sokszögek – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A 13 oldalú szabályos sokszög átlói', steps: [
      KARTYA('Az első feladat 2026 októberéből, 2 pontért. Hány átlója van egy 13 oldalú szabályos sokszögnek? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        1, 1, '2026. október · I. rész, 2. feladat', 2, 'Hány átlója van egy 13 oldalú szabályos sokszögnek?'),
      { say: 'Egy csúcsból indulj ki! Önmagával és a két szomszédjával nem kötjük össze, mert azok oldalak. Marad 13 mínusz 3, vagyis 10 átló.',
        show: [AB('t', TIZENHAROM, 'szabályos 13-szög, az A csúcsból tíz átló', 520, 330), cs('t', { mutat: ['szom', 'a1'] }), sor('blue', '1', 'egy csúcsból: 13 − 3 = 10 átló')] },
      { say: 'Mind a 13 csúcsból 10 átló indul, de így minden átlót kétszer számoltunk. 13-szor 10 osztva 2-vel: 65.', show: sor('purple', '2', `${tort('13 · (13 − 3)', '2')} = ${tort('130', '2')} = 65`) },
      { say: 'A sokszögnek 65 átlója van. Ez 2 pont. Az, hogy szabályos, itt nem számít: minden konvex 13-szögnek ennyi átlója van.',
        show: [valasz('<b>65</b> átlója van.          (2 pont)'), jegyzet('130? Lemaradt a 2-vel osztás: minden átlónak két vége van!')] },
    ] },
    // 3
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: koccintás', steps: [
      { say: 'És itt a videó eleji kérdés! Tíz barát ül körben, és mindenki koccint mindenkivel, kivéve a két szomszédját. Hány koccintás lesz?',
        show: [AB('a', ASZTAL, 'tíz barát egy kerek asztal körül', 520), sor('blue', '❓', '10 barát, a szomszédok kimaradnak')] },
      { say: 'Rajzold le! A barátok egy tízszög csúcsai. A szomszédok közti szakaszok a tízszög oldalai, ezek kimaradnak.',
        show: [cs('a', { mutat: ['szom'] }), sor('purple', '1', 'szomszéd = oldal: kimarad')] },
      { say: 'A többi koccintás egy-egy átló! Egy ember 7 másikkal koccint, mint egy csúcsból a 7 átló.',
        show: [cs('a', { mutat: ['a1'] }), sor('green', '2', 'egy ember: 10 − 3 = 7 koccintás = 7 átló')] },
      { say: 'A koccintások száma tehát a tízszög átlóinak száma: 10-szer 7 osztva 2-vel, az 35.', show: valasz(`${tort('10 · 7', '2')} = <b>35</b> koccintás`) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Három darabra vágott sokszög', steps: [
      KARTYA('A második feladat 2021 májusából, 2 pontért. Egy szabályos sokszög egyik csúcsából behúztunk két átlót, így a sokszöget egy háromszögre, egy négyszögre és egy ötszögre bontottuk. Hány oldalú a szabályos sokszög? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        2, 1, '2021. május · I. rész, 9. feladat', 2, 'Egy szabályos sokszög egyik csúcsából behúztunk két átlót, így a sokszöget egy háromszögre, egy négyszögre és egy ötszögre bontottuk.\nHány oldalú a szabályos sokszög?'),
      { say: 'Rajzold le! A két átló az A csúcsból indul, és a három darab egymás mellett fekszik.',
        show: [AB('n', NYOLC, 'nyolcszög, az A csúcsból két átló: háromszög, négyszög, ötszög', 520, 330), cs('n', { mutat: ['h3', 'h4', 'h5'] }), sor('blue', '💡', 'a darabok szögei együtt kiadják a sokszög szögeit')] },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a szögek összegéből', steps: [
      { say: 'A darabok szögösszegei: 180, 360 és 540 fok, együtt 1080 fok. Ez a sokszög belső szögeinek összege: 1080 egyenlő n mínusz 2-szer 180.',
        show: [AB('n', NYOLC, 'nyolcszög, az A csúcsból két átló: háromszög, négyszög, ötszög', 520), cs('n', { mutat: ['h3', 'h4', 'h5'] }), sor('purple', '•', '180° + 360° + 540° = 1080°'), lev('1080°', '(n − 2) · 180°', ': 180°')] },
      { say: 'Osztok 180-nal: 6 egyenlő n mínusz 2. Hozzáadok 2-t: n egyenlő 8.', show: [lev('6', 'n − 2', '+ 2'), lev('8', 'n')] },
      { say: 'Ellenőrzés oldalszámlálással: a darabok oldalai együtt 3 plusz 4 plusz 5, az 12. Ebben a két átló kétszer szerepel, ez 4. Marad 8 oldal.',
        show: [ELL('3 + 4 + 5 − 2 · 2 = 8 oldal ✓'), valasz('A sokszög <b>nyolcszög</b>.          (2 pont)')] },
      { say: 'A tipikus hiba: összeadod az oldalszámokat, és 12-t mondasz. Az átlók nem oldalai az eredeti sokszögnek!', show: jegyzet('12? Az átlókat is oldalnak számoltad – azok belül vannak!') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'A szabályos tízszög belső szöge', steps: [
      KARTYA('A harmadik feladat 2024 májusából, 3 pontért. Egy szabályos tízszög egy oldalának hossza 10 centi. Igazold, hogy a tízszög egy belső szöge 144 fokos! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        3, 1, '2024. május · II. rész, 14. a)', 3, 'Egy szabályos tízszög egy oldalának hossza 10 cm.\na) Igazolja, hogy a tízszög egy belső szöge 144°-os!'),
      { say: 'Igazolni kell, tehát nem elég leírni a 144-et, le kell vezetni! Az első út: a tízszög belső szögeinek összege 8-szor 180, az 1440 fok.',
        show: [AB('z', TIZ, 'szabályos tízszög a középpontjával', 520, 330), cs('z', { mutat: ['bel'] }), sor('blue', '1', '(10 − 2) · 180° = 1440°')] },
      { say: 'A szabályos tízszögnek tíz egyenlő szöge van. Ha egy szög x, akkor 10x egyenlő 1440 fok. Osztok 10-zel: x egyenlő 144 fok, valóban.', show: [lev('10x', '1440°', ': 10'), lev('x', '144° ✓')] },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: még két út', steps: [
      { say: 'A második út a külső szöggel megy. A tíz egyenlő külső szög összege 360 fok, tehát egy külső szög 360 osztva 10-zel, az 36 fok.',
        show: [AB('z', TIZ, 'szabályos tízszög a külső szöggel', 520), cs('z', { mutat: ['kul'] }), sor('green', '2', 'külső szög: 360° : 10 = 36°')] },
      { say: 'A belső és a külső szög együtt 180 fok: x plusz 36 egyenlő 180. Kivonok 36-ot: x egyenlő 144 fok.', show: [lev('x + 36°', '180°', '− 36°', { tone: 'green' }), lev('x', '144° ✓', null, { tone: 'green' })] },
      { say: 'A harmadik út: a középpontból tíz egyenlő szárú háromszögre bontjuk. A szárszög 36 fok, az alapon fekvő két szög legyen y. Ekkor 2y plusz 36 egyenlő 180. Kivonok 36-ot: 2y egyenlő 144.',
        show: [cs('z', { mutat: ['har'] }), sor('purple', '3', 'egyenlő szárú háromszög: a szárszög 36°'), lev('2y + 36°', '180°', '− 36°', { tone: 'purple' }), lev('2y', '144° ✓', null, { tone: 'purple' })] },
      { say: 'A tízszög egy belső szöge éppen két ilyen alapon fekvő szögből áll, tehát 144 fok. Ez 3 pont: 1 az összegért, 1 az egyenlő szögekért, 1 a 144 fokért.',
        show: [valasz('a belső szög valóban <b>144°</b>'), pontok('összeg 1440°: 1 + egyenlő szögek: 1 + 144°: 1')] },
    ] },
    // 8
    { kicker: '4. feladat', title: 'A három egyenlő oldalú trapéz', steps: [
      KARTYA('A negyedik feladat 2023 májusából, 3 pontért. Az ABCD trapéz AB alapja 24 centi, a többi oldala 12 centi hosszú. Igazold, hogy a trapéz A csúcsánál lévő belső szög 60 fokos! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        4, 2, '2023. május · II. rész, 17. a)', 3, 'Az ABCD trapéz AB alapja 24 cm, a többi oldala 12 cm hosszú.\na) Igazolja, hogy a trapéz A csúcsánál lévő belső szög 60°-os!'),
      { say: 'Az ábra: a két szár egyenlő, tehát húrtrapéz. Húzd be a D-ből a magasságot, a talppontja legyen T!',
        show: [AB('t', TRAP, 'trapéz: AB = 24, a többi oldal 12', 700, 330), cs('t', { mutat: ['m'] }), sor('blue', '1', 'húrtrapéz: a magasság levág egy derékszögű háromszöget')] },
      { say: 'A T az alapot két részre osztja: 24 mínusz 12, osztva 2-vel, az 6, a másik rész 18 centi.', show: [cs('t', { mutat: ['h', 'mt'] }), sor('blue', '2', `AT = ${tort('24 − 12', '2')} = 6 cm,   TB = 18 cm`)] },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: a fél szabályos háromszög', steps: [
      { say: 'Az ATD derékszögű háromszögben az AT befogó 6, az AD átfogó 12: a befogó éppen az átfogó fele. Ez egy szabályos háromszög fele!',
        show: [AB('t', TRAP, 'trapéz a D-ből húzott magassággal', 700), cs('t', { mutat: ['m', 'h', 'mt'] }), sor('purple', '3', 'AT = 6 = AD : 2   ⟶   az ATD egy 12 cm oldalú szabályos háromszög fele')] },
      { say: 'A szabályos háromszög minden szöge 60 fok, így az A-nál lévő szög valóban 60 fokos.', show: [cs('t', { mutat: ['al'] }), eredmeny('DAT∢ = <b>60°</b> ✓')] },
      { say: 'Egy másik út: húzz D-n át párhuzamost a BC szárral! Az E pontig paralelogramma keletkezik, az EB is 12. Az AED háromszög minden oldala 12, tehát szabályos.',
        show: [cs('t', { mutat: ['pa', 'sz'] }), sor('green', '4', 'DE ∥ CB:  EBCD paralelogramma, EB = 12   ⟶   AE = ED = DA = 12: szabályos háromszög ✓')] },
      { say: 'Ez 3 pont: a 6 és 18 centis darab 1 pont, a fél szabályos háromszög felismerése 2 pont. A koszinusszal is jó: 6 per 12 az egy fél. A tipikus hiba: nem indokolod, csak ráírod a 60 fokot az ábrára. Az nem igazolás!',
        show: [pontok('6 és 18 cm: 1 + fél szabályos háromszög ⟹ 60°: 2'), jegyzet('„Igazolja” ⟶ le kell vezetni; az ábráról leolvasás nem ér pontot!')] },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Négyszögek a Venn-diagramon', steps: [
      KARTYA('Az ötödik feladat 2023 októberéből, 7 pontért. A H alaphalmaz a négyszögek halmaza. A Venn-diagram három részhalmaza: az átlói egyenlők, az átlói merőlegesek, és az átlói felezik egymást. Írd be a megfelelő részbe: N, egy négyzet. T, egy 3-szor 5 centis téglalap. R, egy 60 fokos szögű rombusz. P, egy 3 és 5 centis oldalú, 60 fokos szögű paralelogramma. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        5, 2, '2023. október · II. rész, 15. a)', 7, 'A H alaphalmaz a négyszögek halmaza. Az alábbi Venn-diagramon a H három részhalmaza látható (átlói egyenlő hosszúak; átlói merőlegesek; átlói felezik egymást). Írja be az alábbi négyszögek betűjelét a diagram megfelelő részébe!\nN: Egy négyzet.   T: Egy téglalap, melynek oldalai 3, illetve 5 cm hosszúak.\nR: Egy rombusz, melynek egyik szöge 60 fokos.\nP: Egy paralelogramma, melynek oldalai 3, illetve 5 cm hosszúak, és egyik szöge 60 fokos.'),
      { say: 'Az ötlet: minden négyszögnél tedd fel a három kérdést! Egyenlők az átlók? Merőlegesek? Felezik egymást? Fontos: mind a négy négyszög paralelogramma, ezért mindegyiknek felezik egymást az átlói. Mind a négy betű az alsó körbe kerül!',
        show: sor('blue', '💡', '3 kérdés: egyenlők? · merőlegesek? · felezik egymást?   –   N, T, R, P mind paralelogramma ⟹ mind az alsó körben') },
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás: a betűk helye', steps: [
      { say: 'A négyzet átlói egyenlők, merőlegesek és felezik egymást: N a közepére kerül.',
        show: [VENN('v'), { t: 'do', id: 'v', put: [0], shade: 'E∩M∩F', tone: 'amber', delay: 5.2 }] },
      { say: 'A 3-szor 5-ös téglalap átlói egyenlők és felezik egymást, de nem merőlegesek, mert nem négyzet. T a bal alsó metszetbe kerül.',
        show: { t: 'do', id: 'v', put: [1], shade: '(E∩F)\\M', tone: 'blue' } },
      { say: 'A 60 fokos rombusz átlói merőlegesek és felezik egymást, de nem egyenlők, mert nem négyzet. R a jobb alsó metszetbe.',
        show: { t: 'do', id: 'v', put: [2], shade: '(M∩F)\\E', tone: 'purple' } },
      { say: 'A paralelogramma átlói csak felezik egymást. P az alsó kör azon részébe kerül, amely a másik kettőből kilóg.',
        show: { t: 'do', id: 'v', put: [3], shade: 'F\\(E∪M)', tone: 'green' } },
      { say: 'Ez 7 pont: az N helye 1, a T, R és P helye 2-2 pont. Ha egy szempontot elrontasz, az a betű 1 pontot ér. Tipikus hiba: a P-t a körökön kívülre teszik, pedig a paralelogramma átlói felezik egymást.',
        show: pontok('N: 1 + T: 2 + R: 2 + P: 2 (egy szempont hibájáért −1)   ·   P nincs kívül: az átlói felezik egymást!') },
    ] },
    // 12
    { kicker: '6. feladat', title: 'A deltoid átlói', steps: [
      KARTYA('A hatodik egy gyakorló feladat. Az ABCD deltoidban AB és AD 13 centi, CB és CD 20 centi, a BD átló 24 centi. Az a) részben számítsd ki az AC átló hosszát! A b) részben a deltoid kerületét és területét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        6, 2, GYF, null, 'Az ABCD deltoidban AB = AD = 13 cm, CB = CD = 20 cm, a BD átló 24 cm hosszú.\na) Számítsd ki az AC átló hosszát!\nb) Számítsd ki a deltoid kerületét és területét!'),
      { say: 'Az ábra: az AC a szimmetriatengely. Merőleges a BD átlóra, és felezi azt. Az E metszéspontnál a BD két 12 centis darabra esik.',
        show: [AB('d', DELT, 'deltoid: AB = AD = 13, CB = CD = 20, BD = 24', 520, 330), cs('d', { mutat: ['ac'] }), sor('blue', '1', 'AC ⊥ BD, és E felezi BD-t:  BE = ED = 12 cm')] },
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás: az AC átló', steps: [
      { say: 'Az AC két darabból áll: AE és EC. A sárga háromszög derékszögű: AE négyzet plusz 12 négyzet egyenlő 13 négyzet. Kivonok 144-et: AE négyzet egyenlő 25. Gyököt vonok: 5.',
        show: [AB('d', DELT, 'deltoid a két derékszögű háromszöggel', 520), cs('d', { mutat: ['ac', 'h1'] }), lev(`${N('AE')} + ${N(12)}`, N(13), '− 144'), lev(N('AE'), '25', '√'), lev('AE', '5'), cs('d', { mutat: ['r1'] })] },
      { say: 'A kék háromszögben EC négyzet plusz 12 négyzet egyenlő 20 négyzet. Kivonok 144-et: EC négyzet egyenlő 256. Gyököt vonok: 16.',
        show: [cs('d', { mutat: ['h2'] }), lev(`${N('EC')} + ${N(12)}`, N(20), '− 144', { uj: true }), lev(N('EC'), '256', '√'), lev('EC', '16'), cs('d', { mutat: ['r2'] })] },
      { say: 'Az AC átló 5 plusz 16, vagyis 21 centi.', show: valasz('AC = 5 + 16 = <b>21 cm</b>') },
      { say: 'A tipikus hiba: az AC-t egyetlen Pitagorasz-tétellel akarod kiszámolni. Az AC nem oldal: két derékszögű háromszögből jön össze!', show: jegyzet('A szimmetriaátló két darabból áll: két Pitagorasz-tétel kell!') },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: kerület és terület', steps: [
      { say: 'A kerület: kétszer 13 plusz kétszer 20, az 66 centi.',
        show: [AB('d', DELT, 'deltoid a két átlójával', 520), cs('d', { mutat: ['ac', 'r1', 'r2'] }), lev('K', '2 · 13 + 2 · 20'), lev('K', '66 cm')] },
      { say: 'A terület az átlók szorzatának a fele: 21-szer 24 per 2, az 252 négyzetcenti.', show: [lev('T', tort('21 · 24', '2'), null, { uj: true }), lev('T', '252 cm²')] },
      { say: 'Ellenőrzés: a deltoid két egybevágó háromszögből áll, ABC és ADC. Egy ilyen 21-szer 12 per 2, az 126, kétszer 252. Stimmel!',
        show: [ELL(`2 · ${tort('21 · 12', '2')} = 2 · 126 = 252 cm² ✓`), valasz('AC = <b>21 cm</b>,   K = <b>66 cm</b>,   T = <b>252 cm²</b>')] },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Húrtrapéz alakú virágágyás', steps: [
      KARTYA('A hetedik is gyakorló feladat. Egy húrtrapéz alakú virágágyás párhuzamos oldalai 26 és 10 méter, a szárai 17 méter hosszúak. Az a) részben: hány méter szegélykő kell körbe? A b) részben: mekkora a területe? A c) részben: milyen hosszú az átlója? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        7, 3, GYF, null, 'Egy húrtrapéz alakú virágágyás párhuzamos oldalai 26 m és 10 m, szárai 17 m hosszúak.\na) Hány méter szegélykő kell az ágyás körbekerítéséhez?\nb) Mekkora az ágyás területe?\nc) Milyen hosszú az ágyás átlója?'),
      { say: 'Az a) rész egyszerű: a kerület 26 plusz 10 plusz kétszer 17, az 70 méter.', show: [AB('v', VIRAG, 'húrtrapéz: alapjai 26 és 10, szárai 17', 680, 330), sor('blue', 'a', 'K = 26 + 10 + 2 · 17 = 70 m')] },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: magasság és terület', steps: [
      { say: 'A b) részhez kell a magasság. Húzd be a D-ből! A levágott darab 26 mínusz 10, osztva 2-vel, az 8 méter.',
        show: [AB('v', VIRAG, 'húrtrapéz a D-ből húzott magassággal', 680), cs('v', { mutat: ['m', 'h', 'mt'] }), sor('purple', 'b', `AT = ${tort('26 − 10', '2')} = 8 m`)] },
      { say: 'Az ATD háromszögben Pitagorasz-tétel: m négyzet plusz 8 négyzet egyenlő 17 négyzet. Kivonok 64-et: 289 mínusz 64 az 225. Gyököt vonok: a magasság 15 méter.',
        show: [lev(`${N('m')} + ${N(8)}`, N(17), '− 64'), lev(N('m'), '225', '√'), lev('m', '15'), cs('v', { mutat: ['mm'] })] },
      { say: 'A terület: az alapok átlaga 18, szorozva 15-tel, az 270 négyzetméter.', show: [lev('T', `${tort('26 + 10', '2')} · 15`, null, { uj: true }), lev('T', '18 · 15 = 270')] },
      { say: 'A tipikus hiba: a levágott darabnak a teljes különbséget, 16-ot veszed. Akkor a magasság gyök 33, körülbelül 5,7 méter lenne, és minden további eredmény rossz. Mindig a különbség fele kell!',
        show: jegyzet(`levágott darab: ${tort('a − c', '2')} = 8, nem 16!`) },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: az átló', steps: [
      { say: 'A c) részben az AC átló egy újabb derékszögű háromszög átfogója. A C-ből húzott magasság talppontja az A-tól 8 plusz 10, vagyis 18 méterre van, és a befogó itt is 15.',
        show: [AB('v', VIRAG, 'húrtrapéz az AC átlóval', 680), cs('v', { mutat: ['cu', 'at', 'at2'] }), sor('green', 'c', 'befogók: 8 + 10 = 18 és 15,   átfogó: AC')] },
      { say: 'Pitagorasz-tétel: 18 négyzet plusz 15 négyzet egyenlő AC négyzet. 324 plusz 225 az 549. Gyököt vonok: AC körülbelül 23,4 méter.',
        show: [lev(`${N(18)} + ${N(15)}`, N('AC')), lev('549', N('AC'), '√'), lev('23,4', 'AC', null, { jel: '≈' })] },
      { say: 'Ellenőrzés: az átló hosszabb a szárnál, 17-nél, és rövidebb az alapnál, 26-nál. Ez rendben van.', show: ELL('17 &lt; 23,4 &lt; 26 ✓') },
      { say: 'A válaszok: 70 méter szegélykő, 270 négyzetméter terület, és körülbelül 23,4 méteres átló.', show: valasz('a) <b>70 m</b>      b) <b>270 m²</b>      c) ≈ <b>23,4 m</b>') },
    ] },
    // 18
    { kicker: '8. feladat', title: 'A szabályos hatszögbe írt téglalap', steps: [
      KARTYA('A nyolcadik, a legnehezebb, szintén gyakorló feladat. Az ABCDEF szabályos hatszög oldala 8 centi. Az a) részben: mekkora egy belső szöge? A b) részben: milyen hosszú az AC átló? A c) részben: az ACDF négyszög téglalap. Hány százaléka a területe a hatszög területének? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        8, 3, GYF, null, 'Az ABCDEF szabályos hatszög oldala 8 cm.\na) Mekkora a hatszög egy belső szöge?\nb) Milyen hosszú az AC átló?\nc) Az ACDF négyszög téglalap. Hány százaléka a területe a hatszög területének?'),
      { say: 'Az a) részben a külső szög 360 per 6, az 60 fok, a belső szög 120 fok.', show: [AB('h', HAT, 'szabályos hatszög, oldala 8', 560, 330), cs('h', { mutat: ['bel'] }), sor('blue', 'a', 'külső szög: 360° : 6 = 60°   ⟶   belső szög: 120°')] },
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: az AC átló', steps: [
      { say: 'A b) részben az ABC háromszög egyenlő szárú, a szárszöge 120 fok. Húzd be B-ből a magasságot az AC-re, a talppontja M. A szárszög felét, 60 fokot kapunk, az A-nál pedig 30 fok van.',
        show: [AB('h', HAT, 'szabályos hatszög, az AC átló és a B-ből húzott magasság', 560), cs('h', { mutat: ['abc', 'ac', 'bm'] }), sor('purple', 'b', 'ABM∢ = 60°,   BAM∢ = 30°')] },
      { say: 'Az ABM egy szabályos háromszög fele, ezért BM a 8 fele, 4 centi.', show: sor('purple', '•', 'ABM: szabályos háromszög fele ⟶ BM = 4 cm') },
      { say: 'Pitagorasz-tétel: AM négyzet plusz 4 négyzet egyenlő 8 négyzet. Kivonok 16-ot: AM négyzet egyenlő 48. Gyököt vonok: AM gyök 48, vagyis 4 gyök 3.',
        show: [lev(`${N('AM')} + ${N(4)}`, N(8), '− 16'), lev(N('AM'), '48', '√'), lev('AM', `${GY(48)} = 4${GY(3)}`)] },
      { say: 'Az AC ennek a kétszerese: 8 gyök 3, körülbelül 13,9 centi.', show: [lev('AC', `2 · 4${GY(3)}`, null, { uj: true }), lev('AC', `8${GY(3)} ≈ 13,9`)] },
      { say: 'A tipikus hiba: az AC-t 16-nak veszik, mintha az a hosszabb átló volna. A hosszabb átló az AD!', show: jegyzet('Hosszabb átló: AD = 2a = 16;   rövidebb átló: AC = a√3') },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: területarány számolás nélkül', steps: [
      { say: 'A c) részben a téglalap oldalai AC és CD: 8 gyök 3-szor 8, az 64 gyök 3 négyzetcenti.',
        show: [AB('h', HAT, 'szabályos hatszög, benne az ACDF téglalap', 560), cs('h', { mutat: ['t', 'te', 'abc', 'bm'] }), SZ(200, 440)('T<sub>ACDF</sub>', `8${GY(3)} · 8 = 64${GY(3)}`)] },
      { say: 'A hatszögből a téglalapon kívül két egybevágó háromszög marad, ABC és DEF. Egy ilyen alapja 8 gyök 3, magassága 4: a területe 16 gyök 3.',
        show: SZ(200, 440)('T<sub>ABC</sub>', `${tort(`8${GY(3)} · 4`, '2')} = 16${GY(3)}`) },
      { say: 'A hatszög területe tehát 64 gyök 3 meg kétszer 16 gyök 3, az 96 gyök 3 négyzetcenti.', show: [SZ(200, 440)('T<sub>hatszög</sub>', `64${GY(3)} + 2 · 16${GY(3)}`, null, { uj: true }), SZ(200, 440)('T<sub>hatszög</sub>', `96${GY(3)}`)] },
      { say: 'Az arány: 64 gyök 3 per 96 gyök 3. A gyök 3 kiesik, 64 per 96 az kétharmad, ez körülbelül 66,7 százalék.',
        show: [SZ(200, 440)(tort('T<sub>ACDF</sub>', 'T<sub>hatszög</sub>'), `${tort(`64${GY(3)}`, `96${GY(3)}`)} = ${tort(2, 3)} ≈ 0,667`, null, { uj: true }), telj(valasz('a) <b>120°</b>      b) AC = 8√3 ≈ <b>13,9 cm</b>      c) ≈ <b>66,7%</b>'))] },
      { say: 'Ellenőrzés a hatszög képletével: hat szabályos háromszög, mindegyik 16 gyök 3. Hatszor 16 gyök 3, az valóban 96 gyök 3.',
        show: telj(ELL(`6 · ${tort(`${N(8)}${GY(3)}`, '4')} = 6 · 16${GY(3)} = 96${GY(3)} ✓`)) },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'További gyakorlásra és visszautalások', steps: [
      { say: 'Ha még gyakorolnál, itt van két hasonló rövid kérdés: a 2022. októberi 6. feladat, egy konvex nyolcszög átlói, és a 2026. májusi 4. feladat, egy konvex 11-szög átlói.',
        show: sor('blue', '📝', 'További gyakorlásra: 2022. okt. 6. (nyolcszög átlói: 20) · 2026. máj. 4. (11-szög átlói: 44)') },
      { say: 'Ezek a feladatok más videókban szerepelnek. A négyszögekről szóló igaz-hamis állítások, a 2026. októberi 9. és a 2025. májusi 14. c), az 1.3-as logika videóban vannak.',
        show: sor('purple', '↺', 'Igaz-hamis négyszögekről: 2026. okt. 9., 2025. máj. 14. c) – az 1.3-as feladatvideóban') },
      { say: 'A 2015 átlós sokszög a 6.3-as, a nyolcszög átlói a 2.3-as, az arányos szögű négyszög a 7.1-es videóban van.',
        show: sor('purple', '↺', '2024. máj. 14. c) (2015 átló) – 6.3-as feladatvideó · 2024. okt. 6. (nyolcszög) – 2.3 · 2021. máj. 4. (szögek aránya) – 7.1-es feladatvideó') },
      { say: 'A rombusz és a trapéz más részfeladatai a háromszögekről és a területről szóló videókban jönnek, a szögfüggvényeseket pedig a trigonometria témakörben oldjuk meg.',
        show: sor('amber', '→', '11.2: 2023. máj. 14. a), 17. b), 2020. máj. 18. a) · 11.7: 2022. okt. 14. c) · 12.: 2021. máj. 14. a), 2023. máj. 14. b), 2023. okt. 14. b)') },
    ] },
    // 22
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig rajzolj ábrát, és jelöld rajta az egyenlő oldalakat, a derékszöget, a keresett szakaszt. Az ábra pontot ér.',
        show: sor('blue', '1', 'ábra – adatok – összefüggés – számolás – válasz') },
      { say: 'Trapéznál, rombusznál, deltoidnál keresd a derékszögű háromszöget! Húrtrapézban a magasság, rombuszban és deltoidban az átlók adják.',
        show: sor('purple', '2', 'derékszögű háromszög: húrtrapéz ⟶ magasság, rombusz és deltoid ⟶ átlók') },
      { say: 'Sokszögeknél a három képlet: a belső szögek összege, a külső szög, és az átlók száma, a 2-vel osztással.',
        show: sor('amber', '3', `(n − 2) · 180°   ·   ${tort('360°', 'n')}   ·   ${tort('n(n − 3)', '2')}`) },
      { say: 'Ha igazolni kell egy értéket, vezesd le, és a végén mondd ki: valóban annyi.', show: sor('green', '4', '„Igazolja” ⟶ levezetés, a végén: „… valóban 60°.”') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: öt érettségi feladat és három gyakorló feladat! Jöjjön a házi kihívás: egy konvex sokszögnek háromszor annyi átlója van, mint ahány oldala. Hány oldalú a sokszög?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GYF, html: 'Egy konvex sokszögnek háromszor annyi átlója van, mint ahány oldala.\nHány oldalú a sokszög?' } },
      { say: 'Segítség: írd fel az egyenletet, és oszd el mindkét oldalt n-nel!', show: jegyzet(`Tipp: ${tort('n(n − 3)', '2')} = 3n`) },
      { say: 'A következő videóban a körrel folytatjuk. Ügyes voltál, szia!', show: eredmeny('Megvannak a négyszögek és a sokszögek! 💪') },
    ] },
  ],
};
