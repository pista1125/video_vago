// Érettségi · Emelt szint · 11. Síkgeometria · 11.3 Négyszögek és sokszögek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2023. máj. 3. a) (4 p), 2023. okt. 5. a) (4 p), 2026. okt. 3. b) (7 p), 2026. máj. 4. c), d) (7 p) –
// összesen 22 pont, a pontozás a javítási-értékelési útmutatókból. Saját gyakorló feladatok: húrnégyszög szögei, derékszögű deltoid, érintő húrtrapéz köré írt köre; házi kihívás.
// Csak visszautalás: 2025. máj. 3. a) (rekurzív sorozattal megadott négyszögszögek) – 9.1 E FM.
// Más témakörnek (12. Trigonometria): 2020. máj. 7. a), 2021. máj. 2. a), 2026. máj. 4. a), b) (szinusz- és koszinusztétel);
// a 2023. máj. 3. c) (párhuzamos szelők) és a 2023. okt. 5. b) (terület) a 11.6-é / 11.7-é.
// Párja: ../emelt_tananyag (annak példáit nem ismétli). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../abrak113.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak113');
// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const GY = (x) => (/^([\d ]+|[a-z])$/i.test(`${x}`) ? `√${x}` : `√(${x})`);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5, show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const AB = (id, svg, leiras, w = 600, h = 560) => ({ ...A.abra(id, G.illeszt(svg, w - 10, h), leiras), bal: true, w });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GYF = 'Gyakorló feladat';
const S3 = Math.sqrt(3);

// ---- ábrák ----
// 1. feladat: AB = 36, CD = 8, AC = 11 merőleges az alapokra – A(0; 0), B(36; 0), C(0; 11), D(−8; 11)
const KERT = G.rajz({ s: 15, pont: { A: [0, 0], B: [36, 0], C: [0, 11], D: [-8, 11] }, nevek: 'ABCD', e: [
  { k: 'h1', sokszog: 'ABC', fill: 'kek', r: true }, { k: 'h2', sokszog: 'ACD', fill: 'sarga', r: true },
  { sokszog: 'ABCD', fill: 'none', tone: 'green' },
  { sz: 'AC', tone: 'blue' }, { derek: 'CAB' }, { derek: 'DCA' },
  { tx: '36', kozep: 'AB', d: [0, 30] }, { tx: '8', kozep: 'CD', d: [0, -28] }, { tx: '11', kozep: 'AC', d: [22, 0], tone: 'blue' },
  { k: 'q', tx: '?', kozep: 'BC', d: [16, -26], tone: 'red', m: 40 }, { k: 'q', tx: '?', kozep: 'AD', d: [-24, 0], tone: 'red', m: 40 },
], elol: ['q'] });

// 2. feladat: ötszög – EB vízszintes, F a felezőpontja; AF = 10, AB = AE = 20 ⟶ BF = 10√3; BC = CD = DE = x ≈ 13,68, B-nél 40°
const BF = 10 * S3, X5 = (2 * BF) / (1 + 2 * Math.cos(Math.PI * 40 / 180));
const C5 = G.polar([BF, 0], X5, 220), D5 = [-C5[0], C5[1]];
const OTSZOG = G.rajz({ s: 13, pont: { A: [0, 10], B: [BF, 0], C: C5, D: D5, E: [-BF, 0], F: [0, 0] }, nevek: 'ABCDE', e: [
  { k: 'h', sokszog: 'AFB', fill: 'sarga', r: true },
  { sokszog: 'ABCDE', fill: 'none', tone: 'purple' },
  { sz: 'EB', szagg: true },
  { vonas: 'AB', n: 1 }, { vonas: 'AE', n: 1 }, { vonas: 'BC', n: 2 }, { vonas: 'CD', n: 2 }, { vonas: 'DE', n: 2 },
  { tx: '20', kozep: 'AB' }, { tx: '20', kozep: 'AE' },
  { szog: 'EBC', rr: 48, cimke: '40°', cd: 80, tone: 'green' },
  { k: 'af', sz: 'AF', szagg: true, tone: 'red' }, { k: 'af', derek: 'AFB' }, { k: 'af', pont: 'F', tone: 'red' }, { k: 'af', tx: '10', kozep: 'AF', d: [-20, 0], tone: 'red' },
  { k: 'a60', szog: 'FAB', rr: 36, cimke: '60°', cd: 60, tone: 'red' }, { k: 'b30', szog: 'ABF', rr: 70, cimke: '30°', cd: 100, tone: 'amber' },
  { k: 'cd', szog: 'BCD', rr: 34, cimke: '140°', cd: 62, tone: 'blue' }, { k: 'cd', szog: 'CDE', rr: 34, cimke: '140°', cd: 62, tone: 'blue' },
].map((e) => (e.k ? { ...e, r: true } : e)), nevHely: { F: [0, 28] } });

// 3. feladat: húrnégyszög a körön – A 225°, B 315°, C 25°, D 95° (R = 5)  ⟶  α = 70°, β = 100°, γ = 110°, δ = 80°
const KP = (d) => G.polar([0, 0], 5, d);
const HQ = { A: KP(225), B: KP(315), C: KP(25), D: KP(95), O: [0, 0] };
const MQ = G.metsz(HQ.A, HQ.C, HQ.B, HQ.D);
const HURNEGY = G.rajz({ s: 46, pont: { ...HQ, M: MQ }, nevek: 'ABCD', e: [
  { kor: 'O', sug: 5, tone: '#a9b6d8', w: 3 },
  { sokszog: 'ABCD', fill: 'none', tone: 'purple' },
  { sz: 'AC', tone: 'blue' },
  { szog: 'BAC', rr: 62, cimke: '35°', cd: 88, tone: 'red' }, { szog: 'CAD', rr: 62, cimke: '35°', cd: 88, tone: 'red', n: 2 },
  { szog: 'ABC', rr: 40, cimke: '100°', cd: 70, tone: 'blue' },
  { k: 'gd', szog: 'BCD', rr: 36, cimke: '110°', cd: 64, tone: 'green' }, { k: 'gd', szog: 'CDA', rr: 26, cimke: '80°', cd: 44, tone: 'green' },
  { k: 'bd', sz: 'BD', tone: 'amber' }, { k: 'bd', pont: 'M', tone: 'amber', nev: false },
  { k: 'k1', szog: 'BDC', rr: 66, cimke: '35°', cd: 112, tone: 'red' }, { k: 'k1', szog: 'DBC', rr: 52, cimke: '35°', cd: 80, tone: 'red' },
  { k: 'k2', szog: 'AMB', rr: 30, cimke: '80°', cd: 54, tone: 'amber', fill: 'sarga' },
].map((e) => (e.k ? { ...e, r: true } : e)) });

// 4. feladat: derékszögű deltoid – A(0; 0), C(25; 0), B(9; −12), D(9; 12), E(9; 0); köré írt kör: (12,5; 0), R = 12,5; beírt kör: (75/7; 0), r = 60/7
const RI = 60 / 7;
const DELT = G.rajz({ s: 17, pont: { A: [0, 0], B: [9, -12], C: [25, 0], D: [9, 12], E: [9, 0], O: [12.5, 0], I: [75 / 7, 0] }, nevek: 'ABCD', e: [
  { k: 'kor', kor: 'O', sug: 12.5, tone: 'blue', szagg: true },
  { k: 'bk', kor: 'I', sug: RI, tone: 'green' },
  { sokszog: 'ABCD', fill: 'none', tone: 'purple' },
  { vonas: 'AB', n: 1 }, { vonas: 'AD', n: 1 }, { vonas: 'BC', n: 2 }, { vonas: 'CD', n: 2 },
  { tx: '15', kozep: 'AB', d: [-24, 6] }, { tx: '20', kozep: 'BC', d: [22, 14] },
  { derek: 'ABC' }, { k: 'd90', derek: 'CDA' },
  { k: 'ac', sz: 'AC', tone: 'red' }, { k: 'ac', pont: 'O', tone: 'blue' },
  { k: 'bd', sz: 'BD', tone: 'amber' }, { k: 'bd', pont: 'E', tone: 'amber' },
  { k: 'bk', pont: 'I', tone: 'green', nev: false },
].map((e) => (e.k ? { ...e, r: true } : e)), nevHely: { O: [16, 24], E: [-20, 24] } });

// 5. feladat: szimmetrikus trapéz, alapjai 3 és 2,5, az átlók 120°-ot zárnak be – E az átlók metszéspontja
const EF5 = 1.5 / S3, EG5 = 1.25 / S3, M5 = EF5 + EG5;
const TRAP120 = G.rajz({ s: 150, pont: { A: [-1.5, 0], B: [1.5, 0], C: [1.25, M5], D: [-1.25, M5], E: [0, EF5], F: [0, 0], G: [0, M5] }, nevek: 'ABCDE', e: [
  { k: 'h1', sokszog: 'EFB', fill: 'sarga' }, { k: 'h2', sokszog: 'ECG', fill: 'kek' },
  { sokszog: 'ABCD', fill: 'none', tone: 'green' },
  { sz: 'AC', tone: 'blue' }, { sz: 'BD', tone: 'blue' },
  { tx: '3', kozep: 'AB', d: [-110, 30] }, { tx: '2,5', kozep: 'CD', d: [-90, -28] },
  { szog: 'AEB', rr: 30, cimke: '120°', cd: 56, tone: 'red' },
  { k: 'fg', sz: 'FG', szagg: true }, { k: 'fg', pont: 'F' }, { k: 'fg', pont: 'G' }, { k: 'fg', derek: 'EFB' }, { k: 'fg', derek: 'EGC' },
  { k: 'h1', szog: 'EBF', rr: 70, cimke: '30°', cd: 98, tone: 'amber' }, { k: 'h1', tx: '1,5', kozep: 'FB', d: [0, 28], tone: 'amber' },
  { k: 'h2', szog: 'ECG', rr: 64, cimke: '30°', cd: 92, tone: 'blue' }, { k: 'h2', tx: '1,25', kozep: 'GC', d: [0, -26], tone: 'blue' },
].map((e) => (e.k ? { ...e, r: true } : e)), nevHely: { E: [-26, 10], F: [-20, 26], G: [-20, -26] } });

// 6. feladat: bicentrikus négyszög EF = 21, FG = 56, GH = 42, HE = 7 (cos F = 0,6) – köré írt és beírt kör
const QE = [12.6, 16.8], QF = [0, 0], QG = [56, 0];
const QH = (() => { const d = Math.hypot(QE[0] - QG[0], QE[1] - QG[1]), a = (42 * 42 - 7 * 7 + d * d) / (2 * d), h = Math.sqrt(42 * 42 - a * a);
  const u = [(QE[0] - QG[0]) / d, (QE[1] - QG[1]) / d], P = [QG[0] + a * u[0], QG[1] + a * u[1]]; return [P[0] + h * u[1], P[1] - h * u[0]]; })();
const OY = (12.6 ** 2 + 16.8 ** 2 - 2 * 28 * 12.6) / (2 * 16.8);   // a köré írt kör középpontja: (28; OY)
const RB = 588 / 63;                                               // a beírt kör sugara: T / s
const BIC = G.rajz({ s: 8.4, pont: { E: QE, F: QF, G: QG, H: QH, O: [28, OY], I: [2 * RB, RB] }, nevek: 'EFGH', e: [
  { kor: 'O', sug: Math.hypot(28, OY), tone: 'blue', szagg: true },
  { kor: 'I', sug: RB, tone: 'green' },
  { sokszog: 'EFGH', fill: 'none', tone: 'purple' },
  { tx: '21', kozep: 'EF' }, { tx: '56', kozep: 'FG', d: [0, 24] }, { tx: '42', kozep: 'GH' },
  { k: 'he', tx: 'HE = ?', kozep: 'HE', d: [-70, -40], tone: 'red' },
].map((e) => (e.k ? { ...e, r: true } : e)), nevHely: { E: [-24, -14], H: [10, -26] } });

// 7. feladat: érintő húrtrapéz 32 és 18 – A(0; 0), B(32; 0), C(25; 24), D(7; 24); beírt kör (16; 12), r = 12; köré írt kör (16; 401/48)
const OK7 = 401 / 48, R7 = Math.hypot(16, OK7);
const ETRAP = G.rajz({ s: 11, pont: { A: [0, 0], B: [32, 0], C: [25, 24], D: [7, 24], T: [7, 0], I: [16, 12], O: [16, OK7], K: [16, 0] }, nevek: 'ABCD', e: [
  { k: 'h', sokszog: 'ATD', fill: 'sarga' },
  { k: 'kk', kor: 'O', sug: R7, tone: 'red', szagg: true },
  { sokszog: 'ABCD', fill: 'none', tone: 'purple' },
  { k: 'bk', kor: 'I', sug: 12, tone: 'green' },
  { tx: '32', kozep: 'AB', d: [0, 28] }, { tx: '18', kozep: 'CD', d: [0, -26] },
  { k: 'm', sz: 'DT', szagg: true }, { k: 'm', derek: 'DTA' }, { k: 'm', tx: '7', kozep: 'AT', d: [0, -20], tone: 'red' },
  { k: 'm', tx: '25', kozep: 'AD', d: [-26, 0], tone: 'red' },
  { k: 'ax', sz: 'OK', szagg: true, tone: '#8a94b0' }, { k: 'ax', tx: 'y', kozep: 'OK', d: [-18, 0], tone: '#5a6788' },
  { k: 'kk', sz: 'OA', tone: 'red' }, { k: 'kk', sz: 'OD', tone: 'red' }, { k: 'kk', pont: 'O', tone: 'red' },
  { k: 'kk', tx: 'R', kozep: 'OA', d: [10, -22], tone: 'red' },
].map((e) => (e.k ? { ...e, r: true } : e)), nevHely: { O: [24, 0] }, elol: ['m'] });

// fejtörő: tetszőleges négyszög oldalfelező pontjai (Varignon)
const VQ = { A: [0, 0], B: [10, -1], C: [12, 7], D: [3, 9] };
const fp = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const VAR = G.rajz({ s: 40, pont: { ...VQ, K: fp(VQ.A, VQ.B), L: fp(VQ.B, VQ.C), M: fp(VQ.C, VQ.D), P: fp(VQ.D, VQ.A) }, nevek: 'ABCDKLMP', e: [
  { sokszog: 'ABCD', fill: 'none', tone: 'blue' },
  { k: 'q', sokszog: 'KLMP', fill: 'sarga', tone: 'amber' },
  { k: 'ac', sz: 'AC', szagg: true, tone: 'red' },
  { k: 'kl', sz: 'KL', tone: 'red', w: 7 }, { k: 'pm', sz: 'PM', tone: 'red', w: 7 },
  { vonas: 'AK', n: 1 }, { vonas: 'KB', n: 1 }, { vonas: 'BL', n: 2 }, { vonas: 'LC', n: 2 }, { vonas: 'CM', n: 3 }, { vonas: 'MD', n: 3 },
].map((e) => (e.k ? { ...e, r: true } : e)), nevHely: { P: [-28, 0] } });

module.exports = {
  id: 'erettsegi_11_3_emelt_negyszogek_sokszogek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Húrnégyszög, érintőnégyszög, sokszögek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a húrnégyszöget és az érintőnégyszöget. Most emelt szintű érettségi feladatokon gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Rajzolj egy teljesen tetszőleges négyszöget, és kösd össze a szomszédos oldalak felezőpontjait. Milyen négyszöget kapsz? Próbáld ki többször is!',
      show: [{ t: 'emoji', e: '✏️', at: 0.15 }, { t: 'iras', text: 'Az oldalfelező pontok négyszöge?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A videó végén kiderül, és be is bizonyítjuk. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz egy trapéz alakú kert, egy ötszög, húrnégyszög és deltoid, egy kilátó merevítése és egy bicentrikus négyszög.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Kert, ötszög', szo: 'kert' }, { html: 'Húrnégyszög, deltoid', szo: 'húrnégyszög' },
        { html: 'Kilátó merevítése', szo: 'kilátó' }, { html: 'Bicentrikus négyszög', szo: 'bicentrikus' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.3', title: 'Húrnégyszög, érintőnégyszög, sokszögek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A trapéz alakú kert', steps: [
      KARTYA('Az első 2023 májusából, 4 pontért. Egy trapéz alakú kert alapjai: AB 36 méter, CD 8 méter. A 11 méter hosszú AC átló merőleges a trapéz alapjaira. Mekkora a kert kerülete és területe?',
        1, 1, '2023. május · emelt, I. rész, 3. a)', 4, 'Az ábrán látható trapéz alakú kert alapjainak hossza: AB = 36 m, CD = 8 m. A 11 méter hosszú AC átló merőleges a trapéz alapjaira.\na) Mekkora a kert kerülete és területe?'),
      { say: 'Az ábra a kulcs: az AC átló merőleges mindkét alapra, tehát az AC egyben a trapéz magassága! A trapéz két derékszögű háromszögre esik szét.',
        show: [AB('k', KERT, 'trapéz: AB = 36, CD = 8, az AC átló merőleges az alapokra', 640, 330), cs('k', { mutat: ['h1', 'h2'] }), sor('blue', '💡', 'AC ⊥ AB és AC ⊥ CD:  m = AC = 11 m')] },
      { say: 'Hiányzik a két szár. A BC a kék ABC háromszög átfogója, az AD a sárga ACD háromszögé.', show: [cs('k', { mutat: ['q'] }), sor('purple', '1', 'BC: az ABC derékszögű háromszögből · AD: az ACD derékszögű háromszögből')] },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a két szár', steps: [
      { say: 'Az ABC háromszögben a BC az átfogó. BC négyzet egyenlő 36 négyzet plusz 11 négyzet, az 1417. Gyököt vonok: BC körülbelül 37,6 méter.',
        show: [AB('k', KERT, 'trapéz: AB = 36, CD = 8, az AC átló merőleges az alapokra', 640), cs('k', { mutat: ['h1', 'h2', 'q'] }), lev(N('BC'), `${N(36)} + ${N(11)}`, 'ABC △'), lev(N('BC'), '1417', '√'), lev('BC', GY(1417), '≈ 37,6 m')] },
      { say: 'Az ACD háromszögben az AD az átfogó. AD négyzet egyenlő 8 négyzet plusz 11 négyzet, vagyis 64 plusz 121, az 185. Gyököt vonok: AD körülbelül 13,6 méter.',
        show: [lev(N('AD'), `${N(8)} + ${N(11)}`, 'ACD △', { uj: true }), lev(N('AD'), '185', '√'), lev('AD', GY(185), '≈ 13,6 m')] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: kerület és terület', steps: [
      { say: 'A kerület: 36 plusz 37,6 plusz 8 plusz 13,6, az 95,2 méter.', show: sor('purple', '2', 'K = 36 + 37,6 + 8 + 13,6 ≈ 95,2 m') },
      { say: 'A terület: az alapok átlaga 22, szorozva a 11 méteres magassággal, az 242 négyzetméter. Ellenőrzés: a két háromszög területe 198 és 44, összesen szintén 242.',
        show: [sor('purple', '3', `T = ${tort('36 + 8', '2')} · 11 = 242 m²`), ELL(`${tort('36 · 11', '2')} + ${tort('8 · 11', '2')} = 198 + 44 = 242 m² ✓`)] },
      { say: 'A kerület körülbelül 95,2 méter, a terület 242 négyzetméter. A pontozás: a két szár 1-1 pont, a kerület 1, a terület 1 pont.',
        show: [valasz('K ≈ <b>95,2 m</b>,   T = <b>242 m²</b>'), pontok('BC: 1 + AD: 1 + kerület: 1 + terület: 1')] },
      { say: 'A tipikus hiba: a magasságot külön keresed, pedig az AC maga a magasság. Az emelt feladatokban gyakran az ábrán van a fél megoldás!',
        show: jegyzet('Az alapokra merőleges átló = a magasság. Nézd meg jól az ábrát!') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Ötszög húrtrapézzal', steps: [
      KARTYA('A második 2023 októberéből, 4 pontért. Az ABCDE konvex ötszögben AB egyenlő AE egyenlő 20 centi, és BC egyenlő CD egyenlő DE. A BCDE négyszög egy húrtrapéz, amelynek a B-nél fekvő belső szöge 40 fokos. Az A csúcs és az EB átló távolsága 10 centi. Mekkorák az ötszög belső szögei?',
        2, 2, '2023. október · emelt, II. rész, 5. a)', 4, 'Az ABCDE konvex ötszögben AB = AE = 20 cm és BC = CD = DE. A BCDE négyszög egy húrtrapéz, amelynek a B-nél fekvő belső szöge 40°-os. Az A csúcs és az EB átló távolsága 10 cm.\na) Mekkorák az ötszög (belső) szögei?'),
      { say: 'Rajzold le! Az EB átló az ötszöget egy egyenlő szárú háromszögre és egy húrtrapézra bontja. Húzd be az A-ból a merőlegest az EB-re, a talppontja F.',
        show: [AB('o', OTSZOG, 'ötszög: AB = AE = 20, a BCDE húrtrapéz, a B-nél 40 fok', 600, 330), cs('o', { mutat: ['af'] }), sor('blue', '1', 'ABE egyenlő szárú  ⟶  az A-ból húzott merőleges felezi EB-t:  AF = 10 cm')] },
      { say: 'Az AFB derékszögű háromszögben az AF befogó 10, az AB átfogó 20. A befogó az átfogó fele: ez egy szabályos háromszög fele!',
        show: [cs('o', { mutat: ['h'] }), sor('purple', '2', 'AF = 10 = AB : 2   ⟶   az AFB egy szabályos háromszög fele')] },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: az öt szög', steps: [
      { say: 'Ezért az A-nál a szög fele 60 fok, a B-nél pedig 30 fok. Az ötszög A-nál lévő szöge 120 fok, az ABE és az AEB szög 30-30 fok.',
        show: [AB('o', OTSZOG, 'ötszög a szögekkel', 600), cs('o', { mutat: ['af', 'h', 'a60', 'b30'] }), sor('blue', '3', 'BAF∢ = 60°  ⟶  BAE∢ = 120°;   ABE∢ = AEB∢ = 30°')] },
      { say: 'A húrtrapéz szögei: a B-nél és az E-nél 40 fok, a C-nél és a D-nél 180 mínusz 40, az 140 fok.', show: [cs('o', { mutat: ['cd'] }), sor('purple', '4', 'húrtrapéz:  EBC∢ = BED∢ = 40°,   BCD∢ = CDE∢ = 140°')] },
      { say: 'Az ötszög B-nél lévő szöge két részből áll: 30 plusz 40, az 70 fok. Az E-nél ugyanígy 70 fok.',
        show: [sor('green', '5', 'ABC∢ = 30° + 40° = 70°,   DEA∢ = 70°'), ELL('120° + 70° + 140° + 140° + 70° = 540° = 3 · 180° ✓')] },
      { say: 'Az ötszög szögei: 120, 70, 140, 140 és 70 fok. A pontozás: a merőleges felezi az átlót 1, a 60 fokos félszög 1, a 120 és 30 fok 1, és az öt szög 1 pont.',
        show: [valasz('<b>120°, 70°, 140°, 140°, 70°</b>'), pontok('AF ⊥ EB, F felezőpont: 1 + 60°: 1 + 120°, 30°: 1 + az öt szög: 1')] },
      { say: 'A tipikus hiba: a B-nél csak a trapéz 40 fokos szögét írod. Az ötszög szöge a két darab összege!', show: jegyzet('Az ötszög B-nél lévő szöge = 30° (háromszög) + 40° (trapéz)') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Húrnégyszög szögfelező átlóval', steps: [
      KARTYA('A harmadik egy gyakorló feladat. Az ABCD húrnégyszögben a BAD szög 70 fok, az ABC szög 100 fok, és az AC átló felezi a BAD szöget. Az a) részben számítsd ki a másik két szöget! A b) részben igazold, hogy BC egyenlő CD! A c) részben: mekkora szöget zárnak be az átlók?',
        3, 2, GYF, null, 'Az ABCD húrnégyszögben BAD∢ = 70°, ABC∢ = 100°, és az AC átló felezi a BAD szöget.\na) Számítsd ki a négyszög másik két szögét!\nb) Igazold, hogy BC = CD!\nc) Mekkora szöget zár be a két átló?'),
      { say: 'Az a) rész a húrnégyszög tételéből jön: a gamma 180 mínusz 70, az 110 fok, a delta 180 mínusz 100, az 80 fok.',
        show: [AB('q', HURNEGY, 'húrnégyszög a köré írt körrel és az AC átlóval', 560, 330), cs('q', { mutat: ['gd'] }), sor('blue', 'a', 'γ = 180° − 70° = 110°,   δ = 180° − 100° = 80°')] },
      { say: 'A b) részhez: az AC felezi a 70 fokot, így a BAC és a CAD szög is 35 fok. A kerületi szögek tétele szerint az azonos íven nyugvó kerületi szögek egyenlők.',
        show: sor('purple', '💡', 'BAC∢ = CAD∢ = 35°;   azonos íven nyugvó kerületi szögek egyenlők') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: kerületi szögekkel', steps: [
      { say: 'A BDC szög ugyanazon a BC íven nyugszik, mint a BAC: 35 fok. A DBC szög a CD íven nyugszik, mint a CAD: szintén 35 fok.',
        show: [AB('q', HURNEGY, 'húrnégyszög mindkét átlóval', 560), cs('q', { mutat: ['gd', 'bd', 'k1'] }), sor('purple', 'b', 'BDC∢ = BAC∢ = 35°,   DBC∢ = CAD∢ = 35°')] },
      { say: 'A BCD háromszögben tehát két szög egyenlő, így a háromszög egyenlő szárú: BC egyenlő CD. Ezt kellett igazolni.',
        show: eredmeny('a BCD háromszög két szöge 35°  ⟹  BC = CD ∎') },
      { say: 'A c) részben az ABC háromszögből az ACB szög 180 mínusz 35 mínusz 100, az 45 fok. Az ACD szög 110 mínusz 45, az 65 fok, és ugyanekkora az ABD kerületi szög is.',
        show: sor('blue', 'c', 'ACB∢ = 180° − 35° − 100° = 45°,   ABD∢ = ACD∢ = 110° − 45° = 65°') },
      { say: 'Az átlók M metszéspontjánál az ABM háromszögben: 180 mínusz 35 mínusz 65, az 80 fok. Az átlók hajlásszöge 80 fok.',
        show: [cs('q', { mutat: ['k2'] }), sor('green', '→', 'AMB∢ = 180° − 35° − 65° = 80°'), valasz('γ = 110°, δ = 80°;   BC = CD;   az átlók szöge <b>80°</b>')] },
      { say: 'Ellenőrzés: az ABD és a DBC szög együtt 65 plusz 35, az 100 fok, ez éppen a béta. A tipikus hiba: a 100 fokos szöget szemközti szögnek veszed a 70 fokkal, pedig szomszédosak.',
        show: [ELL('ABD∢ + DBC∢ = 65° + 35° = 100° = β ✓'), jegyzet('α és β szomszédosak: nem α + β = 180°, hanem α + γ = 180°!')] },
    ] },
    // 9
    { kicker: '4. feladat', title: 'A derékszögű deltoid', steps: [
      KARTYA('A negyedik is gyakorló feladat. Az ABCD deltoidban AB és AD 15 centi, CB és CD 20 centi, és az ABC szög derékszög. Az a) részben igazold, hogy a deltoid húrnégyszög, és számítsd ki a köré írt kör sugarát! A b) részben a BD átló hosszát, a c) részben a beírt kör sugarát!',
        4, 2, GYF, null, 'Az ABCD deltoidban AB = AD = 15 cm, CB = CD = 20 cm, és az ABC szög derékszög.\na) Igazold, hogy a deltoid húrnégyszög, és számítsd ki a köré írt körének sugarát!\nb) Számítsd ki a BD átló hosszát!\nc) Számítsd ki a deltoid beírt körének sugarát!'),
      { say: 'A deltoid az AC átlóra szimmetrikus, ezért az ADC szög is derékszög. A két szemközti szög összege 180 fok, tehát húrnégyszög.',
        show: [AB('d', DELT, 'derékszögű deltoid: AB = AD = 15, CB = CD = 20', 560, 330), cs('d', { mutat: ['d90'] }), sor('blue', 'a', 'ADC∢ = ABC∢ = 90°  ⟶  90° + 90° = 180°:  húrnégyszög ✓')] },
      { say: 'A köré írt kör a B-n és D-n át megy, ahol derékszög van: Thalész-tétel szerint az AC az átmérő! AC négyzet egyenlő 15 négyzet plusz 20 négyzet, vagyis 225 plusz 400, az 625. Gyököt vonok: AC egyenlő 25. A sugár ennek a fele, 12,5 centi.',
        show: [cs('d', { mutat: ['ac', 'kor'] }), lev(N('AC'), `${N(15)} + ${N(20)}`, 'AC az átmérő'), lev(N('AC'), '625', '√'), lev('AC', '25', 'R = 25 : 2 = 12,5 cm')] },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: b) a BD átló', steps: [
      { say: 'A b) részben az ABC derékszögű háromszög területét kétféleképpen írjuk fel: a befogókkal 15-ször 20 per 2, az AC-hez tartozó BE magassággal 25-ször BE per 2. Szorzok 2-vel: 300 egyenlő 25-ször BE.',
        show: [AB('d', DELT, 'derékszögű deltoid a köré írt körrel és a BD átlóval', 560), cs('d', { mutat: ['d90', 'ac', 'kor', 'bd'] }), lev(tort('15 · 20', '2'), tort('25 · BE', '2'), '· 2'), lev('300', '25 · BE', ': 25')] },
      { say: 'Osztok 25-tel: BE egyenlő 12. Mivel az AC felezi a BD-t, a BD ennek a kétszerese, 24 centi.', show: [lev('12', 'BE'), sor('blue', 'b', 'BD = 2 · BE = 2 · 12 = <b>24 cm</b>')] },
      { say: 'Ellenőrzés: Pitagorasz-tétellel AE 9, EC 16, az összegük 25, ez éppen az AC. Stimmel!', show: ELL(`AE = ${GY(`${N(15)} − ${N(12)}`)} = 9,   EC = ${GY(`${N(20)} − ${N(12)}`)} = 16,   9 + 16 = 25 ✓`) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: c) a beírt kör', steps: [
      { say: 'A c) részben: minden deltoid érintőnégyszög, így T egyenlő r-szer s. A terület kétszer 150, az 300, a félkerület 15 plusz 20, az 35.',
        show: [AB('d', DELT, 'derékszögű deltoid a beírt körrel', 560), cs('d', { mutat: ['d90', 'ac', 'bd', 'bk'] }), sor('green', 'c', 'T = 2 · 150 = 300 cm²,   s = 15 + 20 = 35 cm')] },
      { say: 'Beírom: 300 egyenlő r-szer 35. Osztok 35-tel: r egyenlő 300 per 35, egyszerűsítve 60 heted, körülbelül 8,57 centi.',
        show: [lev('T', 'r · s', 'T = 300,  s = 35'), lev('300', 'r · 35', ': 35'), lev(tort(300, 35), 'r'), lev(tort(60, 7), 'r', '≈ 8,57 cm')] },
      { say: 'A válaszok: a köré írt kör sugara 12,5, a BD átló 24, a beírt kör sugara körülbelül 8,57 centi. Ez a deltoid bicentrikus: húr- és érintőnégyszög is.',
        show: [valasz('R = <b>12,5 cm</b>,   BD = <b>24 cm</b>,   r = 60/7 ≈ <b>8,57 cm</b>'), jegyzet('Tipikus hiba: a félkerület helyett a teljes kerülettel osztasz – akkor r fele akkora lenne.')] },
    ] },
    // 12
    { kicker: '5. feladat', title: 'A kilátó merevítése', steps: [
      KARTYA('Az ötödik 2026 októberéből, 7 pontért. Egy kilátó merevítő elemeinek végpontjai szimmetrikus trapézt alkotnak. A trapéz alapjai 3 és 2,5 méter hosszúak, az átlók 120 fokos szöget zárnak be egymással. Határozd meg a trapéz átlóinak hosszát és a trapéz területét!',
        5, 3, '2026. október · emelt, I. rész, 3. b)', 7, 'Kilátók építésekor gyakran alkalmaznak olyan átlós áthidaló elemeket a szerkezet megerősítésére, amelyeknek végpontjai trapézt alkotnak. Az ábrán látható szimmetrikus trapéz alapjai 3 és 2,5 méter hosszúak, az átlók pedig 120°-os szöget zárnak be egymással.\nb) Határozza meg a trapéz átlóinak hosszát és a trapéz területét!'),
      { say: 'Rajzold le! Az átlók az E pontban metszik egymást, és a szimmetria miatt az ABE és a CDE háromszög egyenlő szárú. Az AEB szög 120 fok, így az alapon fekvő szögek 30-30 fokosak.',
        show: [AB('t', TRAP120, 'szimmetrikus trapéz: alapjai 3 és 2,5, az átlók szöge 120 fok', 600, 330), sor('blue', '1', 'ABE egyenlő szárú, AEB∢ = 120°  ⟶  EAB∢ = EBA∢ = 30°')] },
      { say: 'Húzd be a szimmetriatengelyt, az FG magasságot, ahol F és G az alapok felezőpontja! Két derékszögű háromszöget kapsz, mindkettő 30 és 60 fokos.',
        show: [cs('t', { mutat: ['fg', 'h1', 'h2'] }), sor('purple', '2', 'EFB és ECG: 30°–60°–90°-os háromszögek,  FB = 1,5 m,  GC = 1,25 m')] },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: az átlók', steps: [
      { say: 'Szögfüggvény nélkül is megy! A 30 fokkal szemközti befogó az átfogó fele: EF egyenlő EB per 2. Pitagorasz-tétellel: EB négyzet egyenlő 1,5 négyzet plusz EB per 2 a négyzeten, vagyis 2,25 plusz 0,25 EB négyzet.',
        show: [AB('t', TRAP120, 'a két derékszögű háromszög a magassággal', 600), cs('t', { mutat: ['fg', 'h1', 'h2'] }), lev(N('EB'), `${N('1,5')} + ${N('(EB/2)')}`, 'EFB △'), lev(N('EB'), `2,25 + 0,25 · ${N('EB')}`, `− 0,25 · ${N('EB')}`)] },
      { say: 'Kivonok 0,25 EB négyzetet: 0,75 EB négyzet egyenlő 2,25. Osztok 0,75-dal: EB négyzet egyenlő 3. Gyököt vonok: EB egyenlő gyök 3, körülbelül 1,73 méter.',
        show: [lev(`0,75 · ${N('EB')}`, '2,25', ': 0,75'), lev(N('EB'), '3', '√'), lev('EB', GY(3), '≈ 1,73 m')] },
      { say: 'Ugyanígy a felső háromszögben: 0,75 EC négyzet egyenlő 1,25 négyzet. Osztok 0,75-dal: EC négyzet körülbelül 2,083. Gyököt vonok: EC körülbelül 1,44 méter.',
        show: [lev(`0,75 · ${N('EC')}`, N('1,25'), ': 0,75', { uj: true }), lev(N('EC'), '2,083', '√', { jel: '≈' }), lev('EC', '1,44', 'méter', { jel: '≈' })] },
      { say: 'Az átló a két darab összege, a kerekítés nélküli értékekkel körülbelül 3,18 méter. Pontosan 5,5 per gyök 3.',
        show: [sor('purple', '•', `AC = BD = EB + EC = ${tort('5,5', GY(3))} ≈ <b>3,18 m</b>`), ELL('az átló hosszabb a hosszabb alapnál (3 m) ✓')] },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: a terület', steps: [
      { say: 'A magasság: EF az EB fele, 0,87 méter, EG az EC fele, 0,72 méter. Együtt körülbelül 1,59 méter.',
        show: [AB('t', TRAP120, 'a trapéz magassága: FG = EF + EG', 600), cs('t', { mutat: ['fg', 'h1', 'h2'] }), sor('blue', '•', 'm = EF + EG = 0,87 + 0,72 ≈ 1,59 m')] },
      { say: 'A terület: az alapok átlaga 2,75, szorozva 1,59-cel, körülbelül 4,37 négyzetméter.',
        show: [sor('purple', '•', `T = ${tort('3 + 2,5', '2')} · 1,59 ≈ 4,37 m²`), ELL(`az átlókkal: T = ${tort('e · f · sin 120°', '2')} ≈ 4,37 m² ✓`)] },
      { say: 'A válasz: az átlók körülbelül 3,18 méteresek, a terület körülbelül 4,37 négyzetméter. Ez 7 pont, lépésenként 1-1 pont: a derékszögű háromszögek, a két átlódarab, az átló, a magasság és a terület.',
        show: [valasz('átló ≈ <b>3,18 m</b>,   T ≈ <b>4,37 m²</b>'), pontok('FG magasság: 1 + 30°–60° háromszögek: 1 + EB: 1 + EC: 1 + átló: 1 + EF, EG: 1 + terület: 1')] },
      { say: 'A tipikus hiba: azt hiszed, a 120 fok a felső háromszögben van, és fordítva számolsz. Itt mindkét háromszögben 120 fok van az E-nél, csúcsszögek!',
        show: jegyzet('Az átlók szöge E-nél: AEB∢ = CED∢ = 120° (csúcsszögek) – mindkét egyenlő szárú háromszögben 30° az alapon.') },
    ] },
    // 15
    { kicker: '6. feladat', title: 'A bicentrikus négyszög', steps: [
      KARTYA('A hatodik 2026 májusából, 7 pontért. A húrnégyszögek területe kiszámítható a gyök alatt s mínusz a, szorozva s mínusz b, s mínusz c, s mínusz d képlettel, ahol s a félkerület. A bicentrikus négyszög húr- és érintőnégyszög is. A c) részben igazold, hogy a bicentrikus négyszög területe gyök alatt a-szor b-szer c-szer d! A d) részben az EFGH bicentrikus négyszög három oldala 21, 56 és 42 centi. Határozd meg a területét!',
        6, 3, '2026. május · emelt, I. rész, 4. c), d)', 7, 'A húrnégyszögek területe kiszámítható a T = √((s − a)(s − b)(s − c)(s − d)) képlettel, ahol a, b, c és d a négyszög oldalainak a hosszát jelöli, s pedig a négyszög kerületének a fele. Vannak olyan négyszögek, amelyek érintőnégyszögek és húrnégyszögek is egyben. Ezeket bicentrikus négyszögnek nevezzük.\nc) Igazolja (a húrnégyszögek területképletének felhasználásával), hogy a bicentrikus négyszögek területe kiszámítható a T = √(abcd) képlettel!   (5 pont)\nAz EFGH bicentrikus négyszög három ismert oldalának hossza EF = 21 cm, FG = 56 cm és GH = 42 cm.\nd) Határozza meg a négyszög területét!   (2 pont)'),
      { say: 'A c) részben a kulcs: a bicentrikus négyszög érintőnégyszög is, ezért a szemközti oldalak összege egyenlő.',
        show: sor('blue', '💡', 'bicentrikus ⟹ érintőnégyszög is:  a + c = b + d') },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: a c) rész bizonyítása', steps: [
      { say: 'Ezért a félkerület a plusz c, és b plusz d is.',
        show: sor('blue', '1', 'a + c = b + d   ⟶   s = (a + b + c + d) : 2 = a + c = b + d') },
      { say: 'Az s egyenlő a plusz c egyenletből kivonok a-t: s mínusz a egyenlő c.', show: [SZ(60, 650)('s', 'a + c', '− a'), SZ(60, 650)('s − a', 'c')] },
      { say: 'Ugyanígy s mínusz b egyenlő d, s mínusz c egyenlő a, és s mínusz d egyenlő b.', show: sor('purple', '2', 's − b = d,   s − c = a,   s − d = b') },
      { say: 'Ezt beírjuk a húrnégyszög képletébe: T egyenlő gyök alatt c-szer d-szer a-szor b, vagyis gyök alatt a-szor b-szer c-szer d. Ezt kellett igazolni.',
        show: [SZ(60, 650)('T', GY('(s − a)(s − b)(s − c)(s − d)'), 'behelyettesítés'), SZ(60, 650)('T', GY('c · d · a · b')), SZ(60, 650)('T', GY('abcd'))] },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: a d) rész', steps: [
      { say: 'A d) részben hiányzik a negyedik oldal. Érintőnégyszög, ezért EF plusz GH egyenlő FG plusz HE. Beírom a számokat: 21 plusz 42 egyenlő 56 plusz HE.',
        show: [AB('b', BIC, 'az EFGH bicentrikus négyszög a köré írt és a beírt körrel', 560), lev('EF + GH', 'FG + HE'), lev('21 + 42', '56 + HE', 'összevonás')] },
      { say: 'A bal oldal 63. Kivonok 56-ot: HE egyenlő 7 centi.', show: [cs('b', { mutat: ['he'] }), lev('63', '56 + HE', '− 56'), lev('7', 'HE')] },
      { say: 'A terület: gyök alatt 21-szer 56-szor 42-szer 7, az gyök 345 744, vagyis 588 négyzetcenti.', show: sor('purple', '•', `T = ${GY('21 · 56 · 42 · 7')} = ${GY('345 744')} = 588 cm²`) },
      { say: 'Ellenőrzés a beírt körrel: a félkerület 63, így r egyenlő 588 per 63, körülbelül 9,33 centi. Ez az ábrán is stimmel.', show: ELL('s = 21 + 42 = 63 cm,   r = T : s = 588 : 63 ≈ 9,33 cm') },
      { say: 'A d) rész válasza 588 négyzetcenti. A c) rész 5 pont: a tétel 1, s mínusz a egyenlő c levezetése 2, a többi tag 1, a behelyettesítés 1. A d) rész 2 pont. Mértékegység nélkül 1 pontot veszítesz!',
        show: [valasz('HE = 7 cm,   T = <b>588 cm²</b>'), pontok('c): a + c = b + d: 1 + s − a = c: 2 + s − b = d …: 1 + behelyettesítés: 1 · d): HE = 7: 1 + 588 cm²: 1')] },
    ] },
    // 18
    { kicker: '7. feladat', title: 'Az érintő húrtrapéz két köre', steps: [
      KARTYA('A hetedik, az utolsó egy gyakorló feladat. Egy ABCD érintő húrtrapéz alapjai AB 32 és CD 18 centi. Az a) részben számítsd ki a szárát, a magasságát, a beírt kör sugarát és a területét! A b) részben: mekkora a köré írt kör sugara?',
        7, 3, GYF, null, 'Egy ABCD érintő húrtrapéz alapjai AB = 32 cm és CD = 18 cm.\na) Számítsd ki a trapéz szárát, magasságát, beírt körének sugarát és területét!\nb) Mekkora a trapéz köré írt körének sugara?'),
      { say: 'Az ötlet: az érintő húrtrapézban a két alap összege egyenlő a két szár összegével. A magassághoz a levágott derékszögű háromszög kell, a köré írt körhöz pedig a szimmetriatengely.',
        show: sor('blue', '💡', 'a + c = 2b;   levágott derékszögű háromszög;   O a szimmetriatengelyen') },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: a) szár, magasság, terület', steps: [
      { say: 'Az a) részben a két szár összege az alapok összege: 2b egyenlő 32 plusz 18, az 50. Osztok 2-vel: b egyenlő 25 centi.',
        show: [AB('e', ETRAP, 'érintő húrtrapéz: alapjai 32 és 18, a beírt körrel', 560), cs('e', { mutat: ['h'] }), lev('2b', '32 + 18 = 50', ': 2'), lev('b', '25')] },
      { say: 'A levágott darab 32 mínusz 18 fele, az 7. Pitagorasz-tétel: m négyzet plusz 7 négyzet egyenlő 25 négyzet. Kivonok 49-et: m négyzet egyenlő 576. Gyököt vonok: m egyenlő 24 centi.',
        show: [cs('e', { mutat: ['m'] }), lev(`${N('m')} + ${N(7)}`, N(25), '− 49', { uj: true }), lev(N('m'), '576', '√'), lev('m', '24')] },
      { say: 'Ellenőrzés: ez megegyezik a gyök alatt 32-szer 18-cal, az alapok mértani közepével.', show: ELL(`${GY('32 · 18')} = ${GY(576)} = 24 ✓`) },
      { say: 'A beírt kör sugara a magasság fele, 12 centi. A terület 25-ször 24, az 600 négyzetcenti.', show: [cs('e', { mutat: ['bk'] }), sor('blue', 'a', 'r = 24 : 2 = <b>12 cm</b>,   T = 25 · 24 = <b>600 cm²</b>')] },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: b) a köré írt kör középpontja', steps: [
      { say: 'A b) rész: a húrtrapéz húrnégyszög, a köré írt kör középpontja a szimmetriatengelyen van. Legyen a hosszabb alaptól y távolságra.',
        show: [AB('e', ETRAP, 'érintő húrtrapéz a beírt és a köré írt körrel', 560), cs('e', { mutat: ['h', 'm', 'bk', 'ax', 'kk'] }), sor('blue', '1', 'O a szimmetriatengelyen, AB-től y távolságra:  OA = OD = R')] },
      { say: 'Az O az A-tól és a D-től is R távolságra van. Pitagorasz-tétellel: 16 négyzet plusz y négyzet egyenlő 9 négyzet plusz 24 mínusz y a négyzeten. Kibontom: 256 plusz y négyzet egyenlő 81 plusz 576 mínusz 48y plusz y négyzet.',
        show: [SZ(200, 400)(`${N(16)} + ${N('y')}`, `${N(9)} + ${N('(24 − y)')}`, 'zárójelbontás'), SZ(200, 400)(`256 + ${N('y')}`, `81 + 576 − 48y + ${N('y')}`, `− ${N('y')}`)] },
      { say: 'Kivonok y négyzetet, a négyzetes tag kiesik: 256 egyenlő 657 mínusz 48y. Hozzáadok 48y-t, és kivonok 256-ot: 48y egyenlő 401. Osztok 48-cal: y körülbelül 8,35.',
        show: [SZ(200, 400)('256', '657 − 48y', '+ 48y − 256'), SZ(200, 400)('48y', '401', ': 48'), SZ(200, 400)('y', '8,35', null, { jel: '≈' })] },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: b) a köré írt kör sugara', steps: [
      { say: 'Megvan az y, jöhet a sugár. R négyzet egyenlő 16 négyzet plusz y négyzet, ez körülbelül 325,8. Gyököt vonok: R körülbelül 18,05 centi.',
        show: [AB('e', ETRAP, 'érintő húrtrapéz a beírt és a köré írt körrel', 560), cs('e', { mutat: ['h', 'm', 'bk', 'ax', 'kk'] }), lev(N('R'), `${N(16)} + ${N('y')}`, 'y ≈ 8,35'), lev(N('R'), '325,8', '√', { jel: '≈' }), lev('R', '18,05', 'cm', { jel: '≈' })] },
      { say: 'Ellenőrzés: a sugár nagyobb, mint a hosszabb alap fele, 16, és a középpont a trapéz belsejében van, mert y kisebb a 24-nél.',
        show: [ELL('16 &lt; 18,05;  0 &lt; y ≈ 8,35 &lt; 24 ✓'), valasz('b = 25 cm, m = 24 cm, r = 12 cm, T = 600 cm²;   R ≈ <b>18,05 cm</b>')] },
      { say: 'A tipikus hiba: a két kör középpontját azonosnak veszed. Az érintő húrtrapéznak két különböző középpontú köre van!', show: jegyzet('A beírt kör középpontja (m/2 magasságban) ≠ a köré írt kör középpontja!') },
    ] },
    // 22
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: az oldalfelező pontok', steps: [
      { say: 'És itt a videó eleji kérdés! Egy tetszőleges négyszög oldalfelező pontjait összekötve mindig paralelogrammát kapsz. Miért?',
        show: [AB('v', VAR, 'tetszőleges négyszög az oldalfelező pontokkal', 560), cs('v', { mutat: ['q'] }), sor('blue', '❓', 'KLMP mindig paralelogramma?')] },
      { say: 'Húzd be az AC átlót! Az ABC háromszögben a KL középvonal: párhuzamos az AC-vel, és fele olyan hosszú.',
        show: [cs('v', { mutat: ['ac', 'kl'] }), sor('purple', '1', 'ABC háromszög: KL ∥ AC,  KL = AC : 2')] },
      { say: 'Az ACD háromszögben a PM is középvonal: szintén párhuzamos az AC-vel, és fele akkora.', show: [cs('v', { mutat: ['pm'] }), sor('purple', '2', 'ACD háromszög: PM ∥ AC,  PM = AC : 2')] },
      { say: 'A KL és a PM tehát párhuzamos és egyenlő. Ha egy négyszög két szemközti oldala párhuzamos és egyenlő, az paralelogramma.',
        show: valasz('KL ∥ PM és KL = PM  ⟹  KLMP <b>paralelogramma</b> (Varignon-tétel)') },
    ] },
    // 23
    { kicker: 'Gyakorlás', title: 'További gyakorlásra és visszautalások', steps: [
      { say: 'A 2025. májusi emelt 3. a) feladatban egy négyszög szögei rekurzív sorozatot alkotnak. Ezt a 9.1-es emelt videóban már megoldottuk.',
        show: sor('purple', '↺', '2025. máj. emelt 3. a) (négyszög szögei sorozattal) – a 9.1-es emelt feladatvideóban') },
      { say: 'Ezeknek a feladatoknak a másik részei más videókba kerülnek: a kert c) része a hasonlóságnál, az ötszög területe a területszámításnál.',
        show: sor('purple', '→', '2023. máj. 3. c) – 11.6 · 2023. okt. 5. b) – 11.7') },
      { say: 'A szinusz- és koszinusztételes négyszögfeladatokat a trigonometria témakörben oldjuk meg: a 2020. májusi 7. a), a 2021. májusi 2. a) és a 2026. májusi 4. a), b).',
        show: sor('amber', '→', '12. Trigonometria: 2020. máj. 7. a) (húrnégyszög), 2021. máj. 2. a), 2026. máj. 4. a), b)') },
    ] },
    // 24
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Nagy, pontos ábra kell, rajta az egyenlő szakaszok, a derékszögek és a köré írt vagy beírt kör.', show: sor('blue', '1', 'ábra – adatok – összefüggés – számolás – válasz') },
      { say: 'Keresd a húrnégyszöget! Két szemközti derékszög, egy szabályos sokszög csúcsai vagy egy húrtrapéz: ott jöhetnek a kerületi szögek.', show: sor('purple', '2', 'húrnégyszög ⟶ kerületi szögek; szemközti szögek összege 180°') },
      { say: 'Érintőnégyszögnél a szemközti oldalak összege egyenlő, és a terület r-szer s.', show: sor('green', '3', 'érintőnégyszög ⟶ a + c = b + d, T = r · s') },
      { say: 'A 30, 60 és 90 fokos háromszöget ismerd fel szögfüggvény nélkül is: a 30 fokkal szemközti befogó az átfogó fele.', show: sor('amber', '4', 'fél szabályos háromszög: a rövidebb befogó = átfogó : 2') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: négy emelt szintű érettségi feladat, 22 pont, és három gyakorló feladat! Jöjjön a házi kihívás: egy szabályos nyolcszög csúcsai közül kiválasztjuk az A1, A4 és A6 pontokat. Mekkorák a háromszög szögei?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GYF, html: 'Az A₁A₂…A₈ szabályos nyolcszög csúcsai közül kiválasztjuk az A₁, A₄ és A₆ pontokat.\nMekkorák az A₁A₄A₆ háromszög szögei?' } },
      { say: 'Segítség: egy ív 45 fokos, és a kerületi szög a szemközti ív fele.', show: jegyzet('Tipp: 360° : 8 = 45° egy ív; a kerületi szög a szemközti ív fele.') },
      { say: 'A következő videóban a körrel folytatjuk. Ügyes voltál, szia!', show: eredmeny('Húr- és érintőnégyszög a gyakorlatban: megvan! 💪') },
    ] },
  ],
};
