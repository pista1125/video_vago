// Érettségi · 11. Síkgeometria · 11.2 Háromszögek, Pitagorasz-tétel · FELADATMEGOLDÁS (középszint)
// Kilenc hivatalos (OH) középszintű feladat: 2024. máj. I. 2., 2026. máj. I. 3., 2023. okt. I. 3. (az átfogó; a szög a 12. témakörbe),
// 2021. okt. I. 3., 2024. okt. I. 7., 2020. okt. II. 14. a), 2020. máj. II. 18. a), 2023. máj. II. 14. a), 2023. máj. II. 17. b) – összesen 27 pont;
// a pontozás a javítási-értékelési útmutatókból. Fejtörő (a kínai bambusz) és házi kihívás (a létra): saját.
// Már más videóban szerepel (csak visszautalás): 2020. máj. 18. c) – 6.1 FM; 2023. máj. 17. d) – 9.2 FM. A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. Ábrák: ../abrak112.js (G.rajz).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak112');

// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const ix = (s, i) => `${s}<tspan dy="8" font-size="26">${i}</tspan>`;
const GR = (id, o, leiras, w = 600) => ({ ...A.abra(id, G.rajz({ sz: w, ...o }), leiras), bal: true, w });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

// derékszögű háromszög: vízszintes befogó (C → B), függőleges befogó (C → A); a kérdéses oldal pirosan, rejtve kiemelhető
const derek = (bx, ay, f, kerd) => ({ pontok: { C: [0, 0], B: [bx, 0], A: [0, ay] }, kozep: [bx / 3, ay / 3], hmax: 420, e: [
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'der', p: 'B C A' },
  { t: 'tx', at: 'C B', s: f.a, d: [0, 30], c: kerd === 'a' ? 'piros' : undefined }, { t: 'tx', at: 'C A', s: f.b, d: [-30, 0], c: kerd === 'b' ? 'piros' : undefined },
  { t: 'tx', at: 'A B', s: f.c, o: 30, c: kerd === 'c' ? 'piros' : undefined },
  { k: 'kerd', r: true, t: 'sz', p: kerd === 'a' ? 'C B' : kerd === 'b' ? 'C A' : 'A B', c: 'piros', w: 9 },
] });
const F1 = derek(24, 7, { a: '24', b: '?', c: '25' }, 'b');
const F2 = derek(48, 14, { a: '?', b: '14', c: '50' }, 'a');
const F3 = derek(24, 10, { a: '24', b: '10', c: '?' }, 'c');

// 4. feladat: nevezetes vonalak és az AB oldal felezőpontja
const P0 = { A: [0, 0], B: [8, 0], C: [2.6, 4.6] };
const Fc = G.felezo(P0.A, P0.B), Fa = G.felezo(P0.B, P0.C), Tc = G.talp(P0.C, P0.A, P0.B);
const aH = G.tav(P0.B, P0.C), bH = G.tav(P0.A, P0.C), D = G.oszt(P0.A, P0.B, bH / (aH + bH));
const F4 = { pontok: { ...P0, Fc, Fa, Tc, D, f1: [4, -0.9], f2: [4, 5.6] }, kozep: [3.5, 1.5], hmax: 470, e: [
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'vonas', p: 'A Fc' }, { t: 'vonas', p: 'Fc B' }, { t: 'pt', p: 'Fc', nev: 'F', c: 'sarga', rr: 9, d: [20, 30] },
  { k: 'ma', r: true, t: 'sz', p: 'C Tc', c: 'piros' }, { k: 'ma', r: true, t: 'der', p: 'C Tc A', c: 'piros', s: 20 }, { k: 'ma', r: true, t: 'tx', at: 'Tc', s: 'A', d: [-22, 28], c: 'piros', m: 32 },
  { k: 'kv', r: true, t: 'sz', p: 'Fc Fa', c: 'kek', w: 6 }, { k: 'kv', r: true, t: 'tx', at: 'Fc Fa', s: 'B', d: [24, 14], c: 'kek', m: 32 },
  { k: 'sv', r: true, t: 'sz', p: 'C Fc', c: 'zold' }, { k: 'sv', r: true, t: 'tx', at: 'C Fc', s: 'C', d: [-10, -34], c: 'zold', m: 32 },
  { k: 'sf', r: true, t: 'sz', p: 'C D', c: 'sarga', szagg: true }, { k: 'sf', r: true, t: 'tx', at: 'C D', s: 'D', d: [-30, 30], c: 'sarga', m: 32 },
  { k: 'om', r: true, t: 'sz', p: 'f1 f2', c: 'lila', szagg: true }, { k: 'om', r: true, t: 'der', p: 'B Fc f2', c: 'lila', s: 18 }, { k: 'om', r: true, t: 'tx', at: 'f2', s: 'E', d: [24, 6], c: 'lila', m: 32 },
] };

// 5. feladat: az 5 cm-es befogóhoz tartozó súlyvonal
const F5 = { pontok: { C: [0, 0], B: [6, 0], A: [0, 5], F: [0, 2.5] }, kozep: [2, 1.6], hmax: 440, e: [
  { k: 'bcf', r: true, t: 'sok', p: 'B C F', fill: 'sarga', c: 'nincs' },
  { t: 'sok', p: 'ABC', fill: 'none' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'der', p: 'B C A' },
  { t: 'tx', at: 'C B', s: '6', d: [0, 30] }, { t: 'tx', at: 'C A', s: '5', d: [-40, 0] },
  { t: 'pt', p: 'F', d: [26, -22] }, { t: 'vonas', p: 'C F' }, { t: 'vonas', p: 'F A' },
  { t: 'sz', p: 'B F', c: 'piros', w: 6 }, { t: 'tx', at: 'B F', s: 's', o: 26, c: 'piros' },
  { k: 'bcf', r: true, t: 'tx', at: 'C F', s: '2,5', d: [30, 0], c: 'sarga', m: 32 },
] };

// 6. feladat: BC = 40, AB = 41
const F6 = derek(40, 9, { a: '40', b: '?', c: '41' }, 'b');

// 7. feladat: az ötszög (D a csúcs, a szimmetriatengelyen)
const s3 = Math.sqrt(3);
const OT = { D: [0, 0], E: [-5 * s3, -5], C: [5 * s3, -5], A: [-5 * s3 + 5, -5 - 5 * s3], B: [5 * s3 - 5, -5 - 5 * s3] };
const F7 = { pontok: OT, kozep: [0, -7], hmax: 470, e: [
  { t: 'sok', p: 'ABCDE', fill: 'szurke' },
  { k: 'hsz', r: true, t: 'sok', p: 'A E D', fill: 'kek', c: 'kek', w: 4 }, { k: 'hsz', r: true, t: 'sok', p: 'B C D', fill: 'kek', c: 'kek', w: 4 },
  { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'pt', p: 'D' }, { t: 'pt', p: 'E' },
  { t: 'tx', at: 'D E', s: '10', o: 26 }, { t: 'tx', at: 'D C', s: '10', o: 26 }, { t: 'tx', at: 'E A', s: '10', o: 26 }, { t: 'tx', at: 'C B', s: '10', o: 26 },
  { t: 'iv', p: 'E D C', nev: '120°', ivr: 40, m: 28, c: 'szurke' }, { t: 'iv', p: 'B A E', nev: '120°', ivr: 40, m: 28, c: 'szurke' }, { t: 'iv', p: 'C B A', nev: '120°', ivr: 40, m: 28, c: 'szurke' },
  { k: 'der', r: true, t: 'iv', p: 'A E D', nev: '?', ivr: 36, c: 'piros', fill: 'piros' }, { k: 'der', r: true, t: 'iv', p: 'D C B', nev: '?', ivr: 36, c: 'piros', fill: 'piros' },
  { k: 'sz', r: true, t: 'sz', p: 'A D', c: 'kek', szagg: true }, { k: 'sz', r: true, t: 'sz', p: 'B D', c: 'kek', szagg: true },
] };

// 8. feladat: rombusz a téglalapban
const RO = { A: [0, 0], B: [12, 0], C: [12, 6], D: [0, 6], E: [7.5, 0], F: [4.5, 6] };
const F8 = { pontok: RO, kozep: [6, 3], hmax: 420, e: [
  { t: 'sok', p: 'ABCD', fill: 'none' },
  { t: 'sok', p: 'AECF', fill: 'lila', c: 'lila' },
  { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'pt', p: 'D' }, { t: 'pt', p: 'E', d: [0, 30] }, { t: 'pt', p: 'F', d: [0, -30] },
  { t: 'tx', at: 'B C', s: '6', d: [30, 0] }, { t: 'tx', at: 'C D', s: '12', d: [0, -64], c: 'szurke' },
  { k: 'x', r: true, t: 'tx', at: 'A E', s: 'x', d: [0, 30], c: 'lila' }, { k: 'x', r: true, t: 'tx', at: 'E C', s: 'x', d: [-34, 16], c: 'lila' },
  { k: 'x', r: true, t: 'vonas', p: 'A E', c: 'lila' }, { k: 'x', r: true, t: 'vonas', p: 'E C', c: 'lila' }, { k: 'x', r: true, t: 'vonas', p: 'C F', c: 'lila' }, { k: 'x', r: true, t: 'vonas', p: 'F A', c: 'lila' },
  { k: 'ebc', r: true, t: 'sok', p: 'E B C', fill: 'sarga', c: 'sarga', w: 6 }, { k: 'ebc', r: true, t: 'der', p: 'E B C', c: 'sarga' },
  { k: 'ebc', r: true, t: 'tx', at: 'E B', s: '12 − x', d: [0, 30], c: 'sarga' },
] };

// 9. feladat: húrtrapéz (AB = 24, a többi oldal 12)
const h9 = Math.sqrt(108);
const TR = { A: [0, 0], B: [24, 0], C: [18, h9], D: [6, h9], T: [6, 0] };
const F9 = { pontok: TR, kozep: [12, 4], hmax: 420, e: [
  { t: 'sok', p: 'ABCD', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'pt', p: 'D' },
  { t: 'tx', at: 'A D', s: '12', o: 26 }, { t: 'tx', at: 'D C', s: '12', o: 26 }, { t: 'tx', at: 'C B', s: '12', o: 26 },
  { k: 'm', r: true, t: 'sz', p: 'D T', c: 'piros', szagg: true }, { k: 'm', r: true, t: 'der', p: 'D T B', c: 'piros', s: 20 }, { k: 'm', r: true, t: 'pt', p: 'T', d: [0, 30] },
  { k: 'm', r: true, t: 'tx', at: 'A T', s: '6', d: [0, 30] }, { k: 'm', r: true, t: 'tx', at: 'D T', s: 'm', d: [-22, 0], c: 'piros' },
  { k: 'tb', r: true, t: 'tx', at: 'T B', s: '18', d: [0, 30], c: 'sarga' }, { k: 'bd', r: true, t: 'sz', p: 'B D', c: 'sarga', w: 7 }, { k: 'bd', r: true, t: 'tx', at: 'B D', s: '?', d: [0, -30], c: 'sarga' },
] };

// fejtörő: a bambusz (10 láb, a csúcsa 3 lábra ér le)
const xb = 91 / 20;
const BAM = { pontok: { T: [0, 0], K: [0, xb], H: [3, 0], F: [0, 10] }, kozep: [1, 2], hmax: 470, e: [
  { t: 'sz', p: 'T F', c: 'szurke', szagg: true },
  { t: 'sok', p: 'T K H', fill: 'zold', c: 'zold', w: 7 }, { t: 'der', p: 'H T K', c: 'zold' },
  { t: 'pt', p: 'K', nev: '' }, { t: 'tx', at: 'T K', s: 'x', d: [-28, 0], c: 'zold' }, { t: 'tx', at: 'T H', s: '3', d: [0, 30] },
  { t: 'tx', at: 'K H', s: '10 − x', d: [70, -10], c: 'piros' }, { t: 'tx', at: 'F', s: '(eredetileg 10 láb)', d: [0, -24], c: 'szurke', m: 28 },
] };

module.exports = {
  id: 'erettsegi_11_2_haromszogek_feladatmegoldas',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Háromszögek, Pitagorasz-tétel – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban átnéztük a háromszögeket és a Pitagorasz-tételt. Most kilenc igazi érettségi feladat jön, összesen 27 pontért.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő, egy kétezer éves kínai feladat! Egy 10 láb magas bambusz a szélben megtörik, és a csúcsa a tövétől 3 lábra ér le a földre. Milyen magasan tört el?',
      show: [{ t: 'emoji', e: '🎋', at: 0.15 }, { t: 'iras', text: '10 láb, a csúcs 3 lábra ér le: hol tört el?', at: 0.5 }] },
    { say: 'A végén megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz rövid kérdés hiányzó oldalra, nevezetes vonalak, súlyvonal, egy burkolókő, egy rombusz és egy trapéz.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Hiányzó oldal', szo: 'hiányzó' }, { html: 'Nevezetes vonalak, súlyvonal', szo: 'nevezetes' },
        { html: 'Burkolókő', szo: 'burkolókő' }, { html: 'Rombusz, trapéz', szo: 'rombusz' }] } },
    { say: 'Papírt, ceruzát, vonalzót elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '📐'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.2', title: 'Háromszögek, Pitagorasz-tétel – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A másik befogó', steps: [
      KARTYA('Az első feladat 2024 májusából. Egy derékszögű háromszög egyik befogója 24 centiméter, az átfogója 25 centiméter. Hány centiméter a másik befogó?',
        1, 1, '2024. május · I. rész, 2. feladat', 2, 'Egy derékszögű háromszög egyik befogója 24 cm, átfogója 25 cm hosszú.\nHány cm hosszú a másik befogó?'),
      { say: 'Az ötlet: az átfogó adott, és egy befogó a kérdés. Ilyenkor kivonás kell!', show: sor('amber', '💡', 'átfogó adott, befogó a kérdés ⟶ <b>kivonás</b>') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Rajzold le! A derékszög a C-nél van, az átfogó a vele szemközti, 25 centis oldal. A kérdés a függőleges befogó.',
        show: [GR('f', F1, 'derékszögű háromszög 24 cm-es befogóval és 25 cm-es átfogóval', 600), cs('f', { mutat: ['kerd'] }), sor('blue', '1', 'átfogó: 25 (a derékszöggel szemben),   befogó: 24')] },
      { say: 'Pitagorasz-tétel: b négyzet plusz 24 négyzet egyenlő 25 négyzet. A 24 négyzete 576, a 25 négyzete 625.', show: [lev(`${N('b')} + ${N(24)}`, N(25)), lev(`${N('b')} + 576`, '625', '− 576')] },
      { say: 'Kivonok 576-ot: b négyzet egyenlő 49. Gyököt vonok: b egyenlő 7.', show: [lev(N('b'), '49', '√'), lev('b', '7')] },
      { say: 'A másik befogó 7 centiméter.', show: valasz('a másik befogó <b>7 cm</b>') },
      { say: 'Ellenőrzés: 7 négyzet plusz 24 négyzet az 49 plusz 576, vagyis 625, ez pont 25 négyzet. Ez 2 pont.', show: [ELL(`${N(7)} + ${N(24)} = 625 = ${N(25)} ✓`), pontok('7 cm: 2 pont')] },
      { say: 'Ha 34,7 jött ki, összeadtál. A befogó mindig rövidebb az átfogónál!', show: jegyzet('√(24² + 25²) ≈ 34,7? A befogó nem lehet hosszabb az átfogónál!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Még egy befogó', steps: [
      KARTYA('A második feladat 2026 májusából. Egy derékszögű háromszög átfogója 50 centiméter, az egyik befogója 14 centiméter. Határozd meg a másik befogó hosszát!',
        2, 1, '2026. május · I. rész, 3. feladat', 2, 'Egy derékszögű háromszög átfogója 50 cm, az egyik befogója 14 cm hosszú.\nHatározza meg a másik befogó hosszát!'),
      { say: 'Ugyanaz a helyzet: az átfogó és egy befogó adott, a másik befogó a kérdés.', show: sor('amber', '💡', 'megint befogó a kérdés ⟶ kivonás') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Az ábrán a 14-es befogó függőleges, az 50-es átfogó a derékszöggel szemben van. A kérdés a vízszintes befogó.',
        show: [GR('f', F2, 'derékszögű háromszög 14 cm-es befogóval és 50 cm-es átfogóval', 600), cs('f', { mutat: ['kerd'] }), sor('blue', '1', 'átfogó 50,   befogó 14,   a másik befogó: ?')] },
      { say: 'Pitagorasz-tétel: a négyzet plusz 14 négyzet egyenlő 50 négyzet. A 14 négyzete 196, az 50 négyzete 2500.', show: [lev(`${N('a')} + ${N(14)}`, N(50)), lev(`${N('a')} + 196`, '2500', '− 196')] },
      { say: 'Kivonok 196-ot: a négyzet egyenlő 2304. Gyököt vonok: a egyenlő 48.', show: [lev(N('a'), '2304', '√'), lev('a', '48')] },
      { say: 'A másik befogó 48 centiméter. Ez 2 pont.', show: [valasz('a másik befogó <b>48 cm</b>'), pontok('48 cm: 2 pont')] },
      { say: 'Ügyes trükk: a 14, 48, 50 a 7, 24, 25-ös pitagoraszi számhármas kétszerese. Ha ezt észreveszed, fejben is megvan.', show: ELL('7 – 24 – 25 kétszerese: 14 – 48 – 50 ✓') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Az átfogó a két befogóból', steps: [
      KARTYA('A harmadik feladat 2023 októberéből. Egy derékszögű háromszög két befogója 10 és 24 centiméter. Számítsd ki az átfogó hosszát! A feladat a 10 centis befogóval szemközti szöget is kérdezi.',
        3, 1, '2023. október · I. rész, 3. feladat', 4, 'Egy derékszögű háromszög két befogója 10 és 24 cm hosszú. Számítsa ki az átfogó hosszát, és a 10 cm-es befogóval szemközti szög nagyságát! Válaszát indokolja!'),
      { say: 'Itt most csak az átfogót számoljuk, ez 2 pont. A szöghöz szögfüggvény kell, azt a 12. témakörben, a trigonometriánál oldjuk meg.', show: sor('amber', '💡', 'most: az átfogó (2 pont) · a szög: 12. témakör, trigonometria') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Most a két befogó adott, és az átfogó a kérdés. Ilyenkor összeadunk.',
        show: [GR('f', F3, 'derékszögű háromszög 10 és 24 cm-es befogóval', 600), cs('f', { mutat: ['kerd'] }), sor('blue', '1', 'két befogó: 10 és 24 ⟶ az átfogó: <b>összeadás</b>')] },
      { say: 'Pitagorasz-tétel: 10 négyzet plusz 24 négyzet egyenlő c négyzet. 100 plusz 576 az 676.', show: [lev(`${N(10)} + ${N(24)}`, N('c')), lev('100 + 576', N('c'), 'összevonás')] },
      { say: 'Tehát 676 egyenlő c négyzet. Gyököt vonok: c egyenlő 26.', show: [lev('676', N('c'), '√'), lev('26', 'c')] },
      { say: 'Az átfogó 26 centiméter. A Pitagorasz-tétel felírása 1 pont, az eredmény 1 pont.', show: [valasz('az átfogó <b>26 cm</b>'), pontok('Pitagorasz-tétel: 1 + 26 cm: 1')] },
      { say: 'Ez is egy ismerős hármas: az 5, 12, 13 kétszerese.', show: ELL('5 – 12 – 13 kétszerese: 10 – 24 – 26 ✓') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Nevezetes vonalak', steps: [
      KARTYA('A negyedik feladat 2021 októberéből. A háromszög alábbi nevezetes vonalai közül melyek azok, amelyek mindig illeszkednek a háromszög valamelyik oldalfelező pontjára? A: magasságvonal, B: középvonal, C: súlyvonal, D: szögfelező, E: oldalfelező merőleges.',
        4, 1, '2021. október · I. rész, 3. feladat', 3, 'A háromszög alábbi nevezetes vonalai közül melyek azok, amelyek mindig illeszkednek a háromszög valamelyik oldalfelező pontjára? (Adja meg a megfelelő betűjeleket!)\nA: magasságvonal     B: középvonal     C: súlyvonal\nD: szögfelező     E: oldalfelező merőleges'),
      { say: 'A kulcsszó: mindig. Elég egyetlen háromszög, ahol nem megy át a felezőponton, és máris kiesik. Egy jó ábra mindent eldönt!', show: sor('amber', '💡', '„mindig” ⟶ rajzolj egy <b>általános</b> (nem egyenlő szárú) háromszöget!') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: mi megy át az F ponton?', steps: [
      { say: 'Rajzolj egy általános háromszöget, és jelöld meg az AB oldal F felezőpontját! A C-ből húzott magasság az oldalt máshol metszi, tehát az A betű nem jó.',
        show: [GR('n', F4, 'általános háromszög az AB oldal F felezőpontjával és a nevezetes vonalakkal', 600), cs('n', { mutat: ['ma'] }), sor('red', 'A', 'magasságvonal', 'Nem')] },
      { say: 'A középvonal két oldalfelező pontot köt össze, így mindig átmegy egy felezőponton. A B betű igen.', show: [cs('n', { mutat: ['kv'] }), sor('green', 'B', 'középvonal', 'Igen')] },
      { say: 'A súlyvonal a csúcsot a szemközti oldal felezőpontjával köti össze. A C betű igen.', show: [cs('n', { mutat: ['sv'] }), sor('green', 'C', 'súlyvonal', 'Igen')] },
      { say: 'A szögfelező a szomszédos oldalak arányában osztja az oldalt, ez csak egyenlő szárú háromszögnél a felezőpont. A D betű nem.', show: [cs('n', { mutat: ['sf'] }), sor('red', 'D', 'szögfelező', 'Nem')] },
      { say: 'Az oldalfelező merőleges a nevében hordja: az oldal felezőpontjában merőleges. Az E betű igen.', show: [cs('n', { mutat: ['om'] }), sor('green', 'E', 'oldalfelező merőleges', 'Igen')] },
      { say: 'A helyes válasz: B, C és E. Minden jó betű 1 pont, de minden rossz betű mínusz 1 pont! Tippelni nem érdemes.', show: telj(valasz('<b>B, C, E</b>     (3 pont; minden hibás betű −1 pont)')) },
    ] },
    // 10
    { kicker: '5. feladat', title: 'A befogóhoz tartozó súlyvonal', steps: [
      KARTYA('Az ötödik feladat 2024 októberéből. Egy derékszögű háromszögben az egyik befogó 5, a másik 6 centiméter. Számítsd ki az 5 centis befogóhoz tartozó súlyvonal hosszát! Megoldásodat részletezd!',
        5, 2, '2024. október · I. rész, 7. feladat', 3, 'Egy derékszögű háromszögben az egyik befogó 5 cm, a másik befogó 6 cm hosszú. Számítsa ki az 5 cm-es befogóhoz tartozó súlyvonal hosszát! Megoldását részletezze!'),
      { say: 'Az ötlet: a súlyvonal az 5 centis befogó felezőpontjába fut. Keress egy derékszögű háromszöget, aminek a súlyvonal az átfogója!', show: sor('amber', '💡', 'a súlyvonal egy kisebb derékszögű háromszög <b>átfogója</b>') },
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Az ábrán a derékszög a C-nél van, a CA befogó 5, a CB befogó 6 centi. Az 5 centis befogó F felezőpontját a B csúccsal köti össze a súlyvonal.',
        show: [GR('s', F5, 'derékszögű háromszög 5 és 6 cm-es befogóval, az 5 cm-es befogóhoz tartozó súlyvonallal', 560), sor('blue', '1', 'a súlyvonal felezi az 5 cm-es befogót:   CF = 2,5 cm')] },
      { say: 'A BCF háromszög derékszögű, a derékszög a C-nél van. A befogói 2,5 és 6, az átfogója a súlyvonal.', show: [cs('s', { mutat: ['bcf'] }), sor('purple', '2', 'BCF derékszögű:   befogók 2,5 és 6,   átfogó: s')] },
      { say: 'Pitagorasz-tétel: 2,5 négyzet plusz 6 négyzet egyenlő s négyzet. 6,25 plusz 36 az 42,25.', show: [lev(`${N('2,5')} + ${N(6)}`, N('s')), lev('6,25 + 36', N('s'), 'összevonás')] },
      { say: 'Tehát 42,25 egyenlő s négyzet. Gyököt vonok: s egyenlő 6,5.', show: [lev('42,25', N('s'), '√'), lev('6,5', 's')] },
      { say: 'A súlyvonal 6,5 centiméter. 1 pont jár a felezésért, 1 a Pitagorasz-tételért, 1 az eredményért.', show: [valasz('a súlyvonal <b>6,5 cm</b>'), pontok('felezés: 1 + Pitagorasz-tétel: 1 + 6,5 cm: 1')] },
      { say: 'A tipikus hiba: rossz befogót felezel, és a 3-at meg az 5-öt teszed a tételbe. Az ábrán rögtön látszik, melyik oldal feleződik!', show: jegyzet('Az <b>5 cm-es</b> befogót felezi: 2,5 és 6, nem 3 és 5!') },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Terület dm²-ben', steps: [
      KARTYA('A hatodik feladat 2020 októberéből. Az ABC derékszögű háromszög BC befogója 40 centiméter, AB átfogója 41 centiméter. Mekkora a háromszög területe? Válaszodat négyzetdeciméterben add meg!',
        6, 2, '2020. október · II. rész, 14. a)', 5, 'Az ABC derékszögű háromszög BC befogójának hossza 40 cm, AB átfogójának hossza 41 cm.\na) Mekkora a háromszög területe? Válaszát dm²-ben adja meg!'),
      { say: 'Az ötlet: derékszögű háromszög területe a két befogó szorzatának a fele. Az egyik befogó hiányzik, azt kell előbb kiszámolni.', show: sor('amber', '💡', 'T = befogó · befogó / 2   ⟶   előbb a hiányzó befogó') },
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Az AB az átfogó, ezért a derékszög a C-nél van. A hiányzó oldal az AC befogó.',
        show: [GR('t', F6, 'derékszögű háromszög 40 cm-es befogóval és 41 cm-es átfogóval', 600), cs('t', { mutat: ['kerd'] }), sor('blue', '1', 'AB = 41 átfogó ⟶ a derékszög C-nél,   AC = ?')] },
      { say: 'A Pitagorasz-tétel: AC négyzet plusz 40 négyzet egyenlő 41 négyzet. A négyzetek: 1600 és 1681.', show: [lev(`${N('AC')} + ${N(40)}`, N(41)), lev(`${N('AC')} + 1600`, '1681', '− 1600')] },
      { say: 'Kivonok 1600-at: AC négyzet egyenlő 81. Gyököt vonok: AC egyenlő 9 centiméter.', show: [lev(N('AC'), '81', '√'), lev('AC', '9')] },
      { say: 'A terület a két befogó szorzatának a fele: 9-szer 40 per 2, az 180 négyzetcentiméter.', show: lev('T', `${tort('9 · 40', 2)} = 180`, null, { uj: true }) },
      { say: 'És a mértékegység! 1 négyzetdeciméter 100 négyzetcentiméter, ezért 180 négyzetcentiméter 1,8 négyzetdeciméter.', show: valasz('T = 180 cm² = <b>1,8 dm²</b>') },
      { say: 'Ez 5 pont: a Pitagorasz-tétel 1, AC 1, a terület képlete 1, a 180 négyzetcentiméter 1, az átváltás 1 pont. A tipikus hiba: 18 négyzetdeciméter, mert valaki 10-zel oszt 100 helyett.',
        show: [pontok('Pitagorasz: 1 + AC = 9: 1 + képlet: 1 + 180 cm²: 1 + 1,8 dm²: 1'), jegyzet('cm² ⟶ dm²: osztás <b>100</b>-zal, nem 10-zel!')] },
    ] },
    // 14
    { kicker: '7. feladat', title: 'A burkolókő', steps: [
      KARTYA('A hetedik feladat 2020 májusából. Egy sétálóutca díszburkolatát ötszög alapú hasáb alakú kövekkel készítik. A kő alapját képező ABCDE ötszög tengelyesen szimmetrikus a D csúcson átmenő egyenesre, négy oldala 10 centiméter, három szöge 120 fokos, az ábra szerint. Számítással igazold, hogy az AED és a BCD háromszög derékszögű!',
        7, 2, '2020. május · II. rész, 18. a)', 2, 'Egy sétálóutca díszburkolatát ötszög alapú egyenes hasáb alakú kövekkel készítik el. A kő alapját képező ABCDE ötszög tengelyesen szimmetrikus (egy, a D csúcson átmenő egyenesre), négy oldala 10 cm hosszú, három szöge 120°-os, az ábrának megfelelően.\na) Számítással igazolja, hogy az AED és a BCD háromszög derékszögű!'),
      { say: 'Az ötlet: az AED háromszögnek az E csúcsnál lévő szöge az ötszög E-nél lévő szöge. Elég kiszámolni az ötszög hiányzó két szögét!', show: sor('amber', '💡', 'az ötszög belső szögeinek összege ⟶ a hiányzó szögek') },
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Itt az ábra. A D, az A és a B csúcsnál 120 fokos szög van. Az E-nél és a C-nél lévő szög a kérdés.',
        show: [GR('o', F7, 'a szimmetrikus ABCDE ötszög három 120°-os szöggel', 560), cs('o', { mutat: ['der'] }), sor('blue', '1', 'D, A, B: 120°;   E és C: ?')] },
      { say: 'Az ötszöget két átlóval három háromszögre bonthatod, ezért a belső szögeinek összege 3-szor 180, vagyis 540 fok.', show: [cs('o', { mutat: ['sz'] }), sor('purple', '2', 'belső szögek összege: (5 − 2) · 180° = 540°')] },
      { say: 'A szimmetria miatt az E-nél és a C-nél ugyanakkora szög van, legyen ez x. A három 120 fokos szög meg 2x egyenlő 540 fok. 3-szor 120 az 360.', show: [lev('3 · 120° + 2x', '540°'), lev('360° + 2x', '540°', '− 360°')] },
      { say: 'Kivonok 360-at: 2x egyenlő 180 fok. Osztok 2-vel: x egyenlő 90 fok.', show: [lev('2x', '180°', ': 2'), lev('x', '90°')] },
      { say: 'Tehát az AED háromszögben az E-nél, a BCD háromszögben a C-nél derékszög van. Ezt kellett igazolni.', show: [cs('o', { mutat: ['hsz'] }), valasz('E-nél és C-nél <b>90°</b>: az AED és a BCD háromszög derékszögű')] },
      { say: 'Ez 2 pont: a szögösszeg 1, a 90 fok 1 pont. A feladat c) részét, a közös munkát, a 6.1-es videóban már megoldottuk.', show: [pontok('540°: 1 + (540° − 360°) : 2 = 90°: 1'), sor('indigo', '↺', 'A c) rész (közös munka) – a 6.1-es videóban')] },
    ] },
    // 16
    { kicker: '8. feladat', title: 'Rombusz a téglalapban', steps: [
      KARTYA('A nyolcadik feladat 2023 májusából. Az ABCD téglalap AB oldala 12, BC oldala 6 centiméter. A téglalapba az AECF rombuszt írjuk úgy, hogy E az AB, F a CD oldal egy pontja. Igazold, hogy a rombusz oldalainak hossza 7,5 centiméter!',
        8, 3, '2023. május · II. rész, 14. a)', 5, 'Az ABCD téglalap AB oldalának hossza 12 cm, a BC oldal hossza 6 cm. A téglalapba az AECF rombuszt írjuk az ábrán látható módon (E az AB oldal, F a CD oldal egy pontja).\na) Igazolja, hogy a rombusz oldalainak hossza 7,5 cm!'),
      { say: 'Az ötlet: legyen a rombusz oldala x. Akkor EB egyenlő 12 mínusz x, és az EBC háromszög derékszögű!', show: sor('amber', '💡', 'AE = EC = x,   EB = 12 − x,   EBC derékszögű') },
    ] },
    // 17
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Az ábrán a rombusz minden oldala x, mert a rombusz oldalai egyenlők. Az AE is x, az EC is x.',
        show: [GR('r', F8, 'a 12 × 6-os téglalap a beleírt AECF rombusszal', 600), cs('r', { mutat: ['x'] }), sor('blue', '1', 'AE = EC = x   (a rombusz oldalai egyenlők)')] },
      { say: 'Az EB szakasz 12 mínusz x. Az EBC háromszögben a B-nél derékszög van, a befogók 12 mínusz x és 6, az átfogó x.', show: [cs('r', { mutat: ['ebc'] }), sor('purple', '2', 'EBC: befogók 12 − x és 6, átfogó x')] },
      { say: 'A Pitagorasz-tétel: 12 mínusz x a négyzeten, plusz 6 négyzet egyenlő x négyzet. Felbontom a zárójelet: 144 mínusz 24x plusz x négyzet, plusz 36.',
        show: [SZ(420)(`${N('(12 − x)')} + ${N(6)}`, N('x'), 'zárójelbontás'), SZ(420)(`144 − 24x + ${N('x')} + 36`, N('x'), `− ${N('x')}`)] },
      { say: 'Kivonok x négyzetet mindkét oldalból, így az x négyzetek kiesnek: 180 mínusz 24x egyenlő 0. Hozzáadok 24x-et: 180 egyenlő 24x.', show: [SZ(420)('180 − 24x', '0', '+ 24x'), SZ(420)('180', '24x', ': 24')] },
      { say: 'Osztok 24-gyel: x egyenlő 7,5. A rombusz oldala valóban 7,5 centiméter.', show: [SZ(420)('7,5', 'x'), valasz('a rombusz oldala <b>7,5 cm</b> ✓')] },
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: EB egyenlő 4,5. 4,5 négyzet plusz 6 négyzet az 20,25 plusz 36, vagyis 56,25, és ez pont 7,5 négyzet.', show: ELL(`EB = 4,5:   ${N('4,5')} + ${N(6)} = 56,25 = ${N('7,5')} ✓`) },
      { say: 'Ez 5 pont: a jelölés 2, a Pitagorasz-tétel 1, az egyenlet rendezése 1, az eredmény 1 pont.', show: pontok('AE = EC = x, EB = 12 − x: 2 + Pitagorasz: 1 + 180 = 24x: 1 + x = 7,5: 1') },
      { say: 'Az útmutató visszafelé is elfogadja: ha AE 7,5, akkor EB 4,5, és EC-re épp 7,5 jön ki. De akkor azt is meg kell indokolnod, hogy más hossz nem lehet: ha AE rövidebb, EC hosszabb lesz, és fordítva.',
        show: sor('purple', '↔', 'visszafelé: AE = 7,5 ⟹ EC = 7,5 ✓ + indoklás: más x-re EC ≠ AE') },
      { say: 'A tipikus hiba az „igazolja” feladatnál: csak beírod a 7,5-et, és az indoklás elmarad. Itt pont a gondolatmenetért jár a pont!', show: jegyzet('„Igazolja”: a gondolatmenet ér pontot, nem a 7,5!') },
    ] },
    // 19
    { kicker: '9. feladat', title: 'A húrtrapéz átlója', steps: [
      KARTYA('A kilencedik feladat 2023 májusából. Az ABCD trapéz AB alapja 24 centiméter, a többi oldala 12 centiméter hosszú. Számítsd ki a BD átló hosszát!',
        9, 3, '2023. május · II. rész, 17. b)', 3, 'Az ABCD trapéz AB alapja 24 cm, a többi oldala 12 cm hosszú.\nb) Számítsa ki a BD átló hosszát!'),
      { say: 'Az ötlet: húzd be a D-ből a magasságot! Két derékszögű háromszöget kapsz: az egyikből a magasság, a másikból az átló jön ki.', show: sor('amber', '💡', 'D-ből magasság ⟶ két derékszögű háromszög') },
    ] },
    // 20
    { kicker: '9. feladat', title: '9. megoldás', steps: [
      { say: 'A trapéz szimmetrikus, mert a két szára egyenlő. A D-ből húzott magasság talppontja T. Az AT szakasz 24 mínusz 12, osztva 2-vel, vagyis 6.',
        show: [GR('t', F9, 'a 24, 12, 12, 12 oldalú húrtrapéz a D-ből húzott magassággal és a BD átlóval', 620), cs('t', { mutat: ['m'] }), sor('blue', '1', 'AT = (24 − 12) : 2 = 6')] },
      { say: 'Az ATD háromszögben Pitagorasz-tétel: m négyzet plusz 6 négyzet egyenlő 12 négyzet. Kivonok 36-ot: m négyzet egyenlő 108.', show: [lev(`${N('m')} + ${N(6)}`, N(12), '− 36'), lev(N('m'), '108')] },
      { say: 'A TBD háromszögben a TB 24 mínusz 6, az 18. Az átfogó a BD átló: 18 négyzet plusz m négyzet egyenlő BD négyzet. Az m négyzet helyére 108-at írok.',
        show: [cs('t', { mutat: ['tb', 'bd'] }), lev(`${N(18)} + ${N('m')}`, N('BD'), `${N('m')} = 108`, { uj: true }), lev('324 + 108', N('BD'), 'összevonás')] },
      { say: 'Tehát 432 egyenlő BD négyzet. Gyököt vonok: az átló gyök 432, körülbelül 20,8 centiméter.', show: [lev('432', N('BD'), '√'), lev('√432', 'BD'), valasz('BD = √432 ≈ <b>20,8 cm</b>')] },
      { say: 'Ez 3 pont: a magasság 1, a Pitagorasz-tétel a TBD háromszögben 1, az eredmény 1. A gyök 108-at nem kell kiszámolni, a négyzete kell! Az útmutató a koszinusztételt is elfogadja, arról a 12. témakörben lesz szó.',
        show: [pontok('m = √108: 1 + BD² = 18² + 108: 1 + 20,8 cm: 1'), jegyzet('Ne kerekíts közben: az m²-tel számolj tovább!')] },
    ] },
    // 21
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a bambusz', steps: [
      { say: 'És itt a videó eleji kérdés! A 10 láb magas bambusz eltörik, a csúcsa a tövétől 3 lábra ér le. Legyen a megmaradt rész x láb. A letört rész 10 mínusz x.',
        show: [GR('b', BAM, 'a megtört bambusz: x magas tő, 3 láb a földön, 10 − x a letört rész', 520), sor('blue', '1', 'tő: x,   letört rész: 10 − x,   a földön: 3')] },
      { say: 'A tő, a föld és a letört rész egy derékszögű háromszöget alkot, és az átfogó a letört rész. Pitagorasz-tétel: x négyzet plusz 3 négyzet egyenlő 10 mínusz x a négyzeten. Felbontom a zárójelet: 100 mínusz 20x plusz x négyzet.',
        show: [SZ(200, 330)(`${N('x')} + ${N(3)}`, N('(10 − x)'), 'zárójelbontás'), SZ(200, 330)(`${N('x')} + 9`, `100 − 20x + ${N('x')}`, `− ${N('x')}`)] },
      { say: 'Kivonok x négyzetet, és az x négyzetek kiesnek: 9 egyenlő 100 mínusz 20x. Hozzáadok 20x-et, és kivonok 9-et: 20x egyenlő 91. Osztok 20-szal: x egyenlő 4,55.',
        show: [SZ(200, 330)('9', '100 − 20x', '+ 20x − 9'), SZ(200, 330)('20x', '91', ': 20'), SZ(200, 330)('x', '4,55')] },
      { say: 'A bambusz 4,55 láb magasan tört el. Ugyanaz a trükk, mint a rombusznál: az ismeretlen négyzete kiesik!', show: valasz('<b>4,55 láb</b> magasan tört el') },
      { say: 'Ellenőrzés: a letört rész 5,45 láb. 4,55 négyzet plusz 9 az 29,7, és 5,45 négyzete is 29,7. Stimmel!', show: ELL(`${N('4,55')} + 9 = 29,7025 = ${N('5,45')} ✓`) },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: kilenc érettségi feladat, 27 pont! A lényeg: rajzolj ábrát, keresd meg a derékszögű háromszöget, és döntsd el, hogy átfogó vagy befogó a kérdés.', show: sor('blue', '✓', 'ábra ⟶ derékszögű háromszög ⟶ átfogó (összeadás) vagy befogó (kivonás)?') },
      { say: 'A házi kihívás: egy 5 méteres létra a falnak támaszkodik, az alja 1,4 méterre van a faltól. Milyen magasan ér a falhoz? És ha az alját még 1,6 méterrel kijjebb húzzuk, mennyivel csúszik lejjebb a teteje?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: 'Egy 5 m hosszú létra a függőleges falnak támaszkodik, az alja 1,4 m-re van a faltól.\nMilyen magasan ér a falhoz? Ha az alját még 1,6 m-rel kijjebb húzzuk, mennyivel csúszik lejjebb a teteje?' } },
      { say: 'Segítség: mindkét helyzetben a létra az átfogó. Két pitagoraszi hármas lapul benne!', show: jegyzet('Tipp: a létra az átfogó: 5² − 1,4² és 5² − 3²') },
      { say: 'A következő videó a négyszögekről és a sokszögekről szól. Ügyes voltál, szia!', show: eredmeny('Megvan a Pitagorasz-tétel! 💪') },
    ] },
  ],
};
