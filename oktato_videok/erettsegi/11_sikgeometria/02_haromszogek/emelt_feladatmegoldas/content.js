// Érettségi · Emelt szint · 11. Síkgeometria · 11.2 Háromszögek, Pitagorasz-tétel · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2024. okt. 4. c) (4 p), 2024. máj. 4. b) (6 p), 2021. okt. 8. c) (6 p), 2021. máj. 9. a) (8 p) – összesen 24 pont,
// a pontozás a javítási-értékelési útmutatókból; két saját, emelt szintű gyakorló feladat (szögfelező derékszögű háromszögben,
// merőleges súlyvonalak: a² + b² = 5c²), fejtörő (szabályos háromszög, Viviani) és házi kihívás (5, 5, 6 oldalú háromszög köre).
// Már más videóban szerepel (csak visszautalás): 2024. okt. 4. a) – 6.3 E FM; 2026. okt. 8. b) – 9.2 E FM; 2021. máj. 9. b) a térgeometriáé.
// Más témakörnek hagyva: 2025. máj. 3. b) (koszinusztétel) és 2023. okt. 2. a) (tetőfelület, cos 42°) – 12. témakör. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak112.js (G.rajz, G.ronkok).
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
const GY = 'Gyakorló feladat';
const s2 = Math.SQRT2, s3 = Math.sqrt(3);

// 1. feladat: a, a + 4, a + 8 oldalú háromszög (a rajzon a = 7)
const H1 = { A: [0, 0], B: [15, 0], C: [9.9, Math.sqrt(121 - 9.9 ** 2)] };
const F1 = { pontok: { ...H1, A2: [19, 0], B2: [31, 0], P1: [19, 0.35], P2: [23, 0.35], P3: [31, 0.35] }, kozep: [8, 1.6], hmax: 300, e: [
  { t: 'sok', p: 'ABC', fill: 'kek' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'tx', at: 'B C', s: 'a', o: 26 }, { t: 'tx', at: 'A C', s: 'a + 4', d: [-40, -18] }, { t: 'tx', at: 'A B', s: 'a + 8', d: [0, 30], c: 'piros' },
  { k: 'lap', r: true, t: 'sz', p: 'A2 B2', c: 'szurke', w: 4 }, { k: 'lap', r: true, t: 'sz', p: 'P1 P2', c: 'piros', w: 8 }, { k: 'lap', r: true, t: 'sz', p: 'P2 P3', c: 'sarga', w: 8 },
  { k: 'lap', r: true, t: 'tx', at: 'P1 P2', s: '4', d: [0, -26], c: 'piros' }, { k: 'lap', r: true, t: 'tx', at: 'P2 P3', s: '8', d: [0, -26], c: 'sarga' },
  { k: 'lap', r: true, t: 'tx', at: 'A2 B2', s: '12   (a = 4: lelapul)', d: [0, 30] },
] };

// 2. feladat: 24 egység oldalú négyzet, AP : PQ : QC = 4 : 5 : 3
const NG = { A: [0, 0], B: [24, 0], C: [24, 24], D: [0, 24], P: [8, 8], Q: [18, 18], F: [12, 0], T: [8, 0], U: [18, 0] };
const F2 = { pontok: NG, kozep: [12, 12], hmax: 520, e: [
  { t: 'sok', p: 'ABCD', fill: 'none' }, { t: 'sz', p: 'A C', c: 'szurke', w: 4 },
  { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'pt', p: 'D' },
  { t: 'pt', p: 'P', d: [-26, -16] }, { t: 'pt', p: 'Q', d: [-26, -16] }, { t: 'pt', p: 'F', d: [0, 30] },
  { t: 'sz', p: 'F P', c: 'piros', w: 6 }, { t: 'sz', p: 'F Q', c: 'kek', w: 6 },
  { k: 'ptf', r: true, t: 'sok', p: 'P T F', fill: 'piros', c: 'piros', w: 3 }, { k: 'ptf', r: true, t: 'sz', p: 'P T', c: 'piros', szagg: true }, { k: 'ptf', r: true, t: 'der', p: 'P T F', c: 'piros', s: 16 },
  { k: 'ptf', r: true, t: 'pt', p: 'T', d: [0, 30] }, { k: 'ptf', r: true, t: 'tx', at: 'P T', s: '8', d: [-20, 0], c: 'piros', m: 30 },
  { k: 'quf', r: true, t: 'sok', p: 'Q U F', fill: 'kek', c: 'kek', w: 3 }, { k: 'quf', r: true, t: 'sz', p: 'Q U', c: 'kek', szagg: true }, { k: 'quf', r: true, t: 'der', p: 'Q U F', c: 'kek', s: 16 },
  { k: 'quf', r: true, t: 'pt', p: 'U', d: [0, 30] }, { k: 'quf', r: true, t: 'tx', at: 'Q U', s: '18', d: [24, 30], c: 'kek', m: 30 },
] };

// 3. feladat (gyakorló): derékszögű háromszög, az A-nál lévő szög felezője
const H3 = { C: [0, 0], B: [8, 0], A: [0, 6], D: [3, 0] };
const F3 = { pontok: H3, kozep: [2.7, 2], hmax: 460, e: [
  { k: 'acd', r: true, t: 'sok', p: 'A C D', fill: 'sarga', c: 'nincs' },
  { t: 'sok', p: 'ABC', fill: 'none' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'der', p: 'B C A' },
  { t: 'tx', at: 'C A', s: '6', d: [-26, 0] }, { t: 'tx', at: 'C B', s: '8', d: [0, 58] },
  { t: 'sz', p: 'A D', c: 'piros' }, { t: 'pt', p: 'D', d: [0, 30] }, { t: 'iv', p: 'C A D', ivr: 54, c: 'piros' }, { t: 'iv', p: 'D A B', ivr: 62, c: 'piros' },
  { k: 'ab', r: true, t: 'tx', at: 'A B', s: '10', o: 28, c: 'kek' },
  { k: 'cd', r: true, t: 'tx', at: 'C D', s: '3', d: [0, 28], c: 'piros' }, { k: 'cd', r: true, t: 'tx', at: 'D B', s: '5', d: [0, 28], c: 'piros' },
] };

// 4. feladat: a kocka és az ABG háromszög; utána a háromszög síkban, beírt körrel
const KO = { A: [0, 0], B: [10, 0], C: [14, 3.5], D: [4, 3.5], E: [0, 10], F: [10, 10], G: [14, 13.5], H: [4, 13.5] };
const F4a = { pontok: KO, kozep: [7, 6.7], hmax: 470, e: [
  { t: 'sz', p: 'A D', c: 'szurke', szagg: true, w: 3 }, { t: 'sz', p: 'D C', c: 'szurke', szagg: true, w: 3 }, { t: 'sz', p: 'D H', c: 'szurke', szagg: true, w: 3 },
  { t: 'sok', p: 'A B F E', fill: '#f4f6fc' }, { t: 'sok', p: 'B C G F', fill: '#e9eef9' }, { t: 'sok', p: 'E F G H', fill: '#eef1f8' },
  ...'ABCDEFGH'.split('').map((p) => ({ t: 'pt', p, rr: 5, ...(p === 'F' || p === 'D' ? { d: [-32, -18] } : {}) })),
  { k: 'abg', r: true, t: 'sok', p: 'A B G', fill: 'sarga', c: 'sarga', w: 6, op: 0.8 },
  { k: 'abg', r: true, t: 'tx', at: 'A B', s: '10', d: [0, 30] }, { k: 'abg', r: true, t: 'tx', at: 'B G', s: '10√2', d: [40, 10], c: 'sarga' },
  { k: 'ag', r: true, t: 'tx', at: 'A G', s: '10√3', d: [-36, -14], c: 'piros' },
] };
const r4 = 5 * (1 + s2 - s3);
const SK = { A: [0, 0], B: [10, 0], G: [10, 10 * s2], O: [10 - r4, r4], R: [10 - r4, 0], P: [10, r4] };
const F4b = { pontok: { ...SK, Qp: G.talp(SK.O, SK.A, SK.G) }, kozep: [7, 4.5], hmax: 470, e: [
  { k: 'kor', r: true, t: 'sok', p: 'O R B P', fill: 'zold', c: 'zold', w: 3 },
  { t: 'sok', p: 'A B G', fill: 'sarga', c: 'sarga' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'G' }, { t: 'der', p: 'A B G' },
  { t: 'tx', at: 'A B', s: '10', d: [0, 52] }, { t: 'tx', at: 'B G', s: '10√2', d: [42, 40] }, { t: 'tx', at: 'A G', s: '10√3', o: 34, c: 'piros' },
  { k: 'kor', r: true, t: 'kor', o: 'O', sug: r4, c: 'zold' }, { k: 'kor', r: true, t: 'pt', p: 'O', c: 'zold', rr: 5, d: [-20, -18] },
  { k: 'kor', r: true, t: 'tx', at: 'R B', s: 'r', d: [0, 26], c: 'zold' },
  { k: 'ers', r: true, t: 'tx', at: 'A R', s: '10 − r', d: [0, 26], c: 'lila', m: 32 }, { k: 'ers', r: true, t: 'tx', at: 'P G', s: '10√2 − r', d: [72, 0], c: 'lila', m: 32 },
] };

// 6. feladat (gyakorló): merőleges súlyvonalak (S az origó, AFa és BFb a tengelyeken)
const MS = { S: [0, 0], A: [-3, 0], Fa: [1.5, 0], B: [0, -2], Fb: [0, 1], C: [3, 2] };
const F6 = { pontok: MS, kozep: [0, 0], hmax: 460, e: [
  { k: 'h1', r: true, t: 'sok', p: 'A B S', fill: 'sarga', c: 'nincs' }, { k: 'h2', r: true, t: 'sok', p: 'A S Fb', fill: 'kek', c: 'nincs' }, { k: 'h3', r: true, t: 'sok', p: 'B S Fa', fill: 'zold', c: 'nincs' },
  { t: 'sok', p: 'A B C', fill: 'none' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' },
  { t: 'sz', p: 'A Fa', c: 'piros' }, { t: 'sz', p: 'B Fb', c: 'piros' }, { t: 'der', p: 'Fa S Fb', c: 'piros', s: 18 },
  { t: 'pt', p: 'S', d: [-18, 24] }, { t: 'pt', p: 'Fa', nev: ix('F', 'a'), d: [34, 10] }, { t: 'pt', p: 'Fb', nev: ix('F', 'b'), d: [-34, -14] },
  { t: 'tx', at: 'A S', s: '2x', d: [0, -22], c: 'piros', m: 32 }, { t: 'tx', at: 'S Fa', s: 'x', d: [0, -22], c: 'piros', m: 32 },
  { t: 'tx', at: 'B S', s: '2y', d: [24, 0], c: 'piros', m: 32 }, { t: 'tx', at: 'S Fb', s: 'y', d: [20, 0], c: 'piros', m: 32 },
  { k: 'h1', r: true, t: 'tx', at: 'A B', s: 'c', o: 24, c: 'sarga' }, { k: 'h2', r: true, t: 'tx', at: 'A Fb', s: 'b/2', o: 28, c: 'kek' }, { k: 'h3', r: true, t: 'tx', at: 'B Fa', s: 'a/2', o: 28, c: 'zold' },
] };

// fejtörő: Viviani – szabályos háromszög, belső pont, a három távolság
const VV = { A: [0, 0], B: [10, 0], C: [5, 5 * s3], P: [4, 3] };
const T1 = G.talp(VV.P, VV.A, VV.B), T2 = G.talp(VV.P, VV.B, VV.C), T3 = G.talp(VV.P, VV.A, VV.C);
const VIV = { pontok: { ...VV, T1, T2, T3, M: [5, 0] }, kozep: [5, 2.9], hmax: 460, e: [
  { k: 'h', r: true, t: 'sok', p: 'A B P', fill: 'kek', c: 'nincs' }, { k: 'h', r: true, t: 'sok', p: 'B C P', fill: 'zold', c: 'nincs' }, { k: 'h', r: true, t: 'sok', p: 'C A P', fill: 'sarga', c: 'nincs' },
  { t: 'sok', p: 'ABC', fill: 'none' }, { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'pt', p: 'P', c: 'piros', d: [-8, 28] },
  { t: 'sz', p: 'P T1', c: 'piros', w: 4 }, { t: 'sz', p: 'P T2', c: 'piros', w: 4 }, { t: 'sz', p: 'P T3', c: 'piros', w: 4 },
  { t: 'tx', at: 'P T1', s: ix('d', 1), d: [24, 0], c: 'piros', m: 32 }, { t: 'tx', at: 'P T2', s: ix('d', 2), d: [-6, 26], c: 'piros', m: 32 }, { t: 'tx', at: 'P T3', s: ix('d', 3), d: [8, -26], c: 'piros', m: 32 },
  { k: 'h', r: true, t: 'sz', p: 'P A', c: 'szurke', w: 3 }, { k: 'h', r: true, t: 'sz', p: 'P B', c: 'szurke', w: 3 }, { k: 'h', r: true, t: 'sz', p: 'P C', c: 'szurke', w: 3 },
  { k: 'm', r: true, t: 'sz', p: 'C M', c: 'lila', szagg: true }, { k: 'm', r: true, t: 'tx', at: 'C M', s: 'm', d: [22, -40], c: 'lila' },
] };

module.exports = {
  id: 'erettsegi_11_2_emelt_haromszogek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Háromszögek, Pitagorasz-tétel – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most négy emelt szintű érettségi feladat jön a háromszögekre, 24 pontért, és két gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy szabályos háromszög alakú teremben bárhol állsz meg, a három faltól mért távolságod összege mindig ugyanannyi. Miért? És mennyi?',
      show: [{ t: 'emoji', e: '🔺', at: 0.15 }, { t: 'iras', text: 'd₁ + d₂ + d₃ = mindig ugyanannyi?', at: 0.5 }] },
    { say: 'A választ a végén kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz háromszög-egyenlőtlenség, négyzet átlója, szögfelező, egy kocka háromszöge, farönkök a teherautón, és egy bizonyítás a súlyvonalakról.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Egyenlőtlenség, négyzet', szo: 'egyenlőtlenség' }, { html: 'Szögfelező, kocka', szo: 'szögfelező' },
        { html: 'Farönkök', szo: 'farönkök' }, { html: 'Bizonyítás', szo: 'bizonyítás' }] } },
    { say: 'Papírt, ceruzát, vonalzót elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '📐'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.2', title: 'Háromszögek, Pitagorasz-tétel – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A kerület nagyobb, mint 24', steps: [
      KARTYA('Az első feladat 2024 októberéből. Tekintsük azokat a háromszögeket, amelyeknek az oldalaira centiméterben b egyenlő a plusz 4 és c egyenlő a plusz 8. Igazold, hogy minden ilyen háromszög kerülete nagyobb, mint 24 centiméter!',
        1, 1, '2024. október · emelt, I. rész, 4. c)', 4, 'Tekintsük azokat a háromszögeket, amelyeknek a, b és c oldalaira teljesül, hogy (centiméterben mérve) b = a + 4 és c = a + 8.\nc) Igazolja, hogy minden ilyen tulajdonságú háromszög kerülete nagyobb, mint 24 cm!'),
      { say: 'Az ötlet: a kerület 3a plusz 12. Ez akkor nagyobb 24-nél, ha a nagyobb 4-nél. És ezt a háromszög-egyenlőtlenség adja!', show: sor('amber', '💡', 'K = 3a + 12 &gt; 24   ⟺   a &gt; 4   ⟵   háromszög-egyenlőtlenség') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'A leghosszabb oldal a c, az a plusz 8. A háromszög pontosan akkor létezik, ha a két rövidebb oldal összege nagyobb nála.',
        show: [GR('h', F1, 'az a, a + 4, a + 8 oldalú háromszög és a = 4 esetén a lelapuló szakaszok', 620), sor('blue', '1', 'c = a + 8 a leghosszabb   ⟶   kell: a + b &gt; c')] },
      { say: 'a plusz a plusz 4 nagyobb, mint a plusz 8. Összevonok: 2a plusz 4 nagyobb, mint a plusz 8.',
        show: [lev('a + (a + 4)', 'a + 8', 'összevonás', { jel: '&gt;' }), lev('2a + 4', 'a + 8', '− a', { jel: '&gt;' })] },
      { say: 'Kivonok a-t: a plusz 4 nagyobb, mint 8. Kivonok 4-et: a nagyobb, mint 4.', show: [lev('a + 4', '8', '− 4', { jel: '&gt;' }), lev('a', '4', null, { jel: '&gt;' })] },
      { say: 'Ha a pont 4 lenne, a 4 és a 8 centis oldal együtt éppen 12, a háromszög lelapulna.', show: [cs('h', { mutat: ['lap'] }), sor('red', '!', 'a = 4:   4 + 8 = 12 ⟶ nem háromszög')] },
      { say: 'A kerület a plusz a plusz 4 plusz a plusz 8, vagyis 3a plusz 12. Mivel a nagyobb 4-nél, ez nagyobb, mint 12 plusz 12, vagyis 24. Ezt kellett igazolni.', show: valasz('K = 3a + 12 &gt; 3 · 4 + 12 = <b>24 cm</b> ✓') },
      { say: 'Ez 4 pont: a feltétel kimondása, az egyenlőtlenség, az a nagyobb 4, és a következtetés 1-1 pont. A feladat a) részét, a 120 fokos háromszöget, a 6.3-as emelt videóban már megoldottuk.',
        show: [pontok('a + b &gt; c: 1 + egyenlőtlenség: 1 + a &gt; 4: 1 + K &gt; 24: 1'), sor('indigo', '↺', 'Az a) rész (120°-os háromszög) – a 6.3-as emelt videóban')] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Szakaszok a négyzet átlóján', steps: [
      KARTYA('A második feladat 2024 májusából. Az ABCD négyzet AC átlóját a P és a Q pont három szakaszra bontja úgy, hogy AP : PQ : QC egyenlő 4 : 5 : 3. F az AB oldal felezőpontja, a négyzet oldala 24 egység. Igazold, hogy az FPQ háromszögben FP egyenlő 4 gyök 5 és QF egyenlő 6 gyök 10!',
        2, 2, '2024. május · emelt, I. rész, 4. b)', 6, 'Az ábrán látható ABCD négyzet AC átlóját a P és a Q pont három szakaszra bontja, mégpedig úgy, hogy AP : PQ : QC = 4 : 5 : 3 teljesül. Jelölje F a négyzet AB oldalának felezőpontját.\nA négyzet oldala 24 egység hosszú.\nb) Igazolja, hogy az FPQ háromszögben FP = 4√5 és QF = 6√10.'),
      { say: 'Az ötlet: bocsáss merőlegest P-ből és Q-ból az AB oldalra! Az átló 45 fokos, így egyenlő szárú derékszögű háromszögek keletkeznek.', show: sor('amber', '💡', 'merőleges P-ből és Q-ból AB-re ⟶ 45°-os háromszögek') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Az átló 12 egyenlő részre oszlik: 4 rész az AP, 9 rész az AQ. Ezért P és Q vetülete az AB-n 24-nek a 4 tizenketted, illetve a 9 tizenketted része: AT egyenlő 8, AU egyenlő 18.',
        show: [GR('n', F2, 'a 24 oldalú négyzet az AC átlóval, a P, Q, F pontokkal és a merőlegesekkel', 560), sor('blue', '1', `AT = 24 · ${tort(4, 12)} = 8,   AU = 24 · ${tort(9, 12)} = 18`)] },
      { say: 'Az APT háromszög egyenlő szárú derékszögű, ezért TP is 8. A TF szakasz 12 mínusz 8, az 4. A Pitagorasz-tétel a PTF háromszögben: FP négyzet egyenlő 8 négyzet plusz 4 négyzet, az 80. Gyököt vonok: FP egyenlő gyök 80, ami 4 gyök 5.',
        show: [cs('n', { mutat: ['ptf'] }), lev(N('FP'), `${N(8)} + ${N(4)}`, 'TP = 8,  TF = 4'), lev(N('FP'), '80', '√'), lev('FP', '√80 = 4√5')] },
      { say: 'Ugyanígy az AQU háromszögben UQ egyenlő 18, az FU egyenlő 18 mínusz 12, vagyis 6. QF négyzet egyenlő 18 négyzet plusz 6 négyzet, vagyis 324 plusz 36, az 360. Gyököt vonok: QF egyenlő gyök 360, ami 6 gyök 10.',
        show: [cs('n', { mutat: ['quf'] }), lev(N('QF'), `${N(18)} + ${N(6)}`, 'UQ = 18,  FU = 6', { uj: true }), lev(N('QF'), '360', '√'), lev('QF', '√360 = 6√10')] },
      { say: 'Mindkét állítás igaz. Ez 6 pont: a merőlegesek és a 8, 18 kettő, FP kettő, QF kettő pont.', show: [valasz('FP = √80 = <b>4√5</b>,   QF = √360 = <b>6√10</b> ✓'), pontok('AT = TP = 8, AU = UQ = 18: 2 + FP: 2 + QF: 2')] },
      { say: 'Vigyázz: az útmutató szerint, ha közelítő értékekkel számolsz, legfeljebb 4 pontot kaphatsz. Igazolásnál pontos értékek kellenek! A feladat másik két része a hasonlóságról és a területről szól.', show: jegyzet('„Igazolja”: pontos értékekkel, √80 = 4√5 – nem 8,94!') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Gyakorló feladat: szögfelező a derékszögű háromszögben', steps: [
      KARTYA('A harmadik egy gyakorló feladat. Egy derékszögű háromszög befogói AC egyenlő 6 és BC egyenlő 8 centiméter. Az A csúcsnál lévő szög felezője a BC befogót a D pontban metszi. Mekkora a CD és az AD szakasz?',
        3, 2, GY, null, 'Egy derékszögű háromszög befogói AC = 6 cm és BC = 8 cm. Az A csúcsnál lévő szög felezője a BC befogót a D pontban metszi.\nSzámítsd ki a CD és az AD szakasz hosszát!'),
      { say: 'Az ötlet: a szögfelezőtételhez kell a harmadik oldal is, az AB átfogó. Utána a CD az ACD derékszögű háromszög befogója.', show: sor('amber', '💡', 'átfogó ⟶ szögfelezőtétel ⟶ Pitagorasz az ACD-ben') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Először az átfogó. AB négyzet egyenlő 6 négyzet plusz 8 négyzet, az 100, tehát AB egyenlő 10.',
        show: [GR('d', F3, 'derékszögű háromszög 6 és 8 befogóval, az A-ból húzott szögfelezővel', 560), cs('d', { mutat: ['ab'] }), lev(N('AB'), `${N(6)} + ${N(8)}`, 'Pitagorasz-tétel'), lev(N('AB'), '100', '√'), lev('AB', '10')] },
      { say: 'A szögfelező a BC oldalt a szomszédos oldalak, AC és AB arányában osztja: CD per DB egyenlő 6 per 10, vagyis 3 per 5.', show: sor('blue', '•', 'CD : DB = AC : AB = 6 : 10 = 3 : 5   (8 rész)') },
      { say: 'A 8 centis befogó 8 részre oszlik: CD ebből 3 rész, az 3 centi, DB pedig 5 rész, az 5 centi.', show: [cs('d', { mutat: ['cd'] }), lev('CD', `8 · ${tort(3, 8)} = 3`, 'DB = 5')] },
      { say: 'Az ACD háromszög derékszögű a C-nél, a befogói 6 és 3. AD négyzet egyenlő 6 négyzet plusz 3 négyzet, az 45. Gyököt vonok: AD egyenlő gyök 45, ami 3 gyök 5, körülbelül 6,71 centiméter.', show: [cs('d', { mutat: ['acd'] }), lev(N('AD'), `${N(6)} + ${N(3)}`, 'Pitagorasz-tétel', { uj: true }), lev(N('AD'), '45', '√'), lev('AD', '√45 = 3√5', '≈ 6,71')] },
      { say: 'A válasz: CD egyenlő 3 centi, AD egyenlő 3 gyök 5, körülbelül 6,71 centiméter.', show: valasz('CD = <b>3 cm</b>,   AD = 3√5 ≈ <b>6,71 cm</b>') },
      { say: 'A tipikus hiba: a 6 : 8 arányt használod, mert az a két befogó. De a szögfelező A-ból indul, a szomszédos oldalak az AC és az AB!', show: jegyzet('A-ból indul ⟶ az A-nál lévő oldalak: AC és AB (6 : 10), nem 6 : 8!') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'A kocka ABG háromszöge', steps: [
      KARTYA('A negyedik feladat 2021 októberéből. Az ábrán látható ABCDEFGH kocka élhossza 10 egység. Számítsd ki az ABG háromszög beírt körének sugarát!',
        4, 2, '2021. október · emelt, II. rész, 8. c)', 6, 'Az ábrán látható ABCDEFGH kocka élhosszúsága 10 egység.\nc) Számítsa ki az ABG háromszög beírt körének sugarát!'),
      { say: 'Az ötlet: az ABG háromszög derékszögű! Ha ezt megindokolod, a beírt kör sugara a középszintű képlettel jön.', show: sor('amber', '💡', 'ABG derékszögű ⟶ r = (a + b − c) / 2') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: az ABG háromszög oldalai', steps: [
      { say: 'Az ABG háromszög oldalai: AB egy él, 10. BG a jobb oldali lap átlója, 10 gyök 2. AG a test átlója.',
        show: [GR('k', F4a, 'az ABCDEFGH kocka a kiemelt ABG háromszöggel', 560), cs('k', { mutat: ['abg'] }), sor('blue', '1', 'AB = 10,   BG = 10√2   (lapátló)')] },
      { say: 'A testátló a térbeli Pitagorasz-tétellel: AG négyzet egyenlő 100 plusz 100 plusz 100, az 300. Gyököt vonok: AG egyenlő gyök 300, vagyis 10 gyök 3.', show: [cs('k', { mutat: ['ag'] }), SZ(120, 330)(N('AG'), `${N(10)} + ${N(10)} + ${N(10)}`, 'testátló'), SZ(120, 330)(N('AG'), '300', '√'), SZ(120, 330)('AG', '√300 = 10√3')] },
      { say: 'És a lényeg: az AB él merőleges a BCGF lapra, ezért annak minden egyenesére, így a BG-re is. Az ABG háromszög a B-nél derékszögű.', show: sor('green', '2', 'AB ⊥ BCGF lap   ⟶   AB ⊥ BG   ⟶   ABG∠ = 90°') },
      { say: 'Ellenőrzés a Pitagorasz-tétel megfordításával: 100 plusz 200 egyenlő 300. Stimmel!', show: ELL(`${N('AB')} + ${N('BG')} = 100 + 200 = 300 = ${N('AG')} ✓`) },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a beírt kör sugara', steps: [
      { say: 'Most rajzold le az ABG háromszöget síkban! A beírt kör az oldalakat érinti, és a derékszögnél egy r oldalú négyzetet vág ki.',
        show: [GR('b', F4b, 'az ABG derékszögű háromszög a beírt körrel', 520), cs('b', { mutat: ['kor'] }), sor('blue', '1', 'a derékszögnél: r oldalú négyzet')] },
      { say: 'A csúcsokból húzott érintőszakaszok egyenlők: A-ból 10 mínusz r, G-ből 10 gyök 2 mínusz r. Az átfogó a kettő összege. Összevonok: 10 gyök 3 egyenlő 10 plusz 10 gyök 2 mínusz 2r.',
        show: [cs('b', { mutat: ['ers'] }), lev('10√3', '(10 − r) + (10√2 − r)', 'összevonás'), lev('10√3', '10 + 10√2 − 2r', '+ 2r − 10√3')] },
      { say: 'Hozzáadok 2r-et, és kivonok 10 gyök 3-at: 2r egyenlő 10 plusz 10 gyök 2 mínusz 10 gyök 3. Osztok 2-vel: r egyenlő 5-ször 1 plusz gyök 2 mínusz gyök 3, körülbelül 3,41.',
        show: [lev('2r', '10 + 10√2 − 10√3', ': 2'), lev('r', '5(1 + √2 − √3)', '≈ 3,41')] },
      { say: 'A beírt kör sugara körülbelül 3,41 egység. Ellenőrzés a T per s képlettel: a terület 50 gyök 2, a félkerület 5 plusz 5 gyök 2 plusz 5 gyök 3, a hányados megint 3,41.', show: [valasz('r = 5(1 + √2 − √3) ≈ <b>3,41</b> egység'), ELL(`${tort('50√2', '5 + 5√2 + 5√3')} ≈ 3,41 ✓`)] },
      { say: 'Ez 6 pont: a két oldal 1, a derékszög indoklása 1, az érintőszakaszok és a négyzet 2, az egyenlet 1, az eredmény 1 pont. Ha a derékszöget nem indokolod, pontot veszítesz!', show: pontok('BG, AG: 1 + derékszög (indoklással): 1 + érintőszakaszok: 2 + egyenlet: 1 + r ≈ 3,41: 1') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Farönkök a teherautón', steps: [
      KARTYA('Az ötödik feladat 2021 májusából. Egy teherautó raktere 2,4 méter széles, 2 méter magas és 7 méter hosszú. 24 centi átmérőjű, 7 méter hosszú henger alakú farönköket szállít, az ábrán látható elrendezésben. A rakomány nem nyúlhat ki a raktérből. Mutasd meg, hogy legfeljebb 86 farönk fér el így a raktérben!',
        5, 3, '2021. május · emelt, II. rész, 9. a)', 8, 'Egy teherautó raktere 2,4 méter széles, 2 méter magas és 7 méter hosszú. Ezzel a teherautóval kell olyan, méretre vágott farönköket szállítani, amelyek forgáshenger alakúak, 24 centiméter az átmérőjük, és 7 méter hosszúak. A rakomány biztonsági okokból nem nyúlhat túl a raktéren egyik irányban sem. A szállítócég az ábrán látható stratégiával rendezi el a farönköket.\na) Mutassa meg, hogy legfeljebb 86 farönköt lehet így a raktérben elhelyezni!'),
      { say: 'Az ötlet: a rönkök hossza pont 7 méter, tehát elég a keresztmetszetet nézni. Egymásra rakott körök: a kérdés, hány sor fér el 2 méter magasan.', show: sor('amber', '💡', 'keresztmetszet: 24 cm-es körök egy 240 × 200 cm-es téglalapban') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: a sorok magassága', steps: [
      { say: 'Az alsó sorban 240 per 24, vagyis 10 kör fér el. A következő sor a körök közötti mélyedésekbe ül: ott csak 9 fér el. Így váltakoznak: 10, 9, 10, 9.',
        show: [{ ...A.abra('rk', G.ronkok({ sz: 600 }), 'a raktér keresztmetszete a farönkök soraival'), bal: true, w: 600 }, sor('blue', '1', 'páratlan sorokban 10, párosakban 9 kör')] },
      { say: 'Három szomszédos kör középpontja egy 24 centi oldalú szabályos háromszöget alkot. Ennek a magassága 12 gyök 3, körülbelül 20,78 centi: ennyivel van feljebb minden következő sor.', show: [cs('rk', { mutat: ['s2', 'hsz', 'm'] }), sor('purple', '2', 'középpontok: 24 oldalú szabályos háromszög,   m = 12√3 ≈ 20,78 cm')] },
      { say: 'Ha k sor van, a rakomány magassága k mínusz 1-szer 12 gyök 3, plusz alul és felül egy-egy sugár, vagyis 24 centi. Ez legfeljebb 200 lehet.', show: SZ(370)('(k − 1) · 12√3 + 24', '200', '− 24', { jel: '≤' }) },
      { say: 'Kivonok 24-et: k mínusz 1-szer 12 gyök 3 legfeljebb 176. Osztok 12 gyök 3-mal, ez pozitív, a jel nem fordul: k mínusz 1 legfeljebb körülbelül 8,47.',
        show: [SZ(370)('(k − 1) · 12√3', '176', ': 12√3', { jel: '≤' }), SZ(370)('k − 1', '8,47', '+ 1', { jel: '≤' })] },
      { say: 'Hozzáadok 1-et: k legfeljebb 9,47. A k egész szám, ezért legfeljebb 9 sor fér el.', show: [cs('rk', { mutat: ['s3+s4+s5+s6+s7+s8+s9', 'fel'] }), SZ(370)('k', '9,47', 'k egész', { jel: '≤' }), sor('green', '✓', 'legfeljebb <b>9 sor</b> fér el')] },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: hány farönk?', steps: [
      { say: 'A 9 sorból 5 páratlan sorszámú, mindegyikben 10 rönk, ez 50. A 4 páros sorban 9-9 rönk, ez 36. Összesen 86.', show: sor('blue', '•', '5 · 10 + 4 · 9 = 50 + 36 = 86') },
      { say: 'Ellenőrzés: 9 sor magassága 8-szor 12 gyök 3 plusz 24, körülbelül 190,3 centi, ez befér. 10 sor már körülbelül 211,1 centi lenne, ez nem fér be.', show: ELL('9 sor ≈ 190,3 cm ≤ 200 ✓      10 sor ≈ 211,1 cm &gt; 200 ✗') },
      { say: 'Legfeljebb 86 farönk fér el. Ezt kellett megmutatni.', show: valasz('legfeljebb <b>9 sor</b>, azaz <b>86</b> farönk ✓') },
      { say: 'Ez 8 pont: a 10 és 9 kör 1, a szabályos háromszög és a 12 gyök 3 kettő, a magasság képlete, az egyenlőtlenség, a 9,47, a 9 sor és a 86 egy-egy pont.', show: pontok('10 és 9: 1 + 12√3: 2 + magasság: 1 + ≤ 200: 1 + 9,47: 1 + 9 sor: 1 + 86: 1') },
      { say: 'A tipikus hiba: 200 per 24, vagyis 8 sorral számolsz. De a sorok egymásba csúsznak, a sortávolság csak 20,78, nem 24! A b) részben a térfogat a térgeometriáé.', show: jegyzet('Sortávolság: 12√3 ≈ 20,78 cm, nem 24 cm!') },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Gyakorló feladat: merőleges súlyvonalak', steps: [
      KARTYA('A hatodik, a legnehezebb egy gyakorló bizonyítás. Az ABC háromszögben az A-ból és a B-ből induló súlyvonal merőleges egymásra. Bizonyítsd be, hogy a négyzet plusz b négyzet egyenlő 5-ször c négyzet!',
        6, 3, GY, null, 'Az ABC háromszögben az A és a B csúcsból induló súlyvonal merőleges egymásra.\nBizonyítsd be, hogy a² + b² = 5c²!'),
      { say: 'Az ötlet: a súlypont 2 : 1 aránya miatt jelöld a súlyvonal-darabokat x-szel és y-nal, aztán írj fel három Pitagorasz-tételt az S-nél lévő derékszögekre!', show: sor('amber', '💡', 'S: 2 : 1   ⟶   2x, x, 2y, y   ⟶   három derékszögű háromszög az S-nél') },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: három Pitagorasz-tétel', steps: [
      { say: 'Legyen S F a egyenlő x, akkor AS egyenlő 2x. Legyen S F b egyenlő y, akkor BS egyenlő 2y. Az S-nél derékszög van.',
        show: [GR('m', F6, 'az ABC háromszög két merőleges súlyvonallal, a súlypontnál 2x, x, 2y, y darabokkal', 600), sor('blue', '1', 'AS = 2x,  SF<sub>a</sub> = x,  BS = 2y,  SF<sub>b</sub> = y,   S-nél 90°')] },
      { say: 'Az ABS háromszögben: c négyzet egyenlő 2x a négyzeten plusz 2y a négyzeten, vagyis 4x négyzet plusz 4y négyzet.', show: [cs('m', { mutat: ['h1'] }), lev(N('c'), `4${N('x')} + 4${N('y')}`, 'ABS háromszög')] },
      { say: 'Az AS F b háromszögben az átfogó a b oldal fele: b per 2 a négyzeten egyenlő 4x négyzet plusz y négyzet.', show: [cs('m', { mutat: ['h2'] }), lev(N('(b/2)'), `4${N('x')} + ${N('y')}`, 'ASF<sub>b</sub> háromszög')] },
      { say: 'A BS F a háromszögben: a per 2 a négyzeten egyenlő x négyzet plusz 4y négyzet.', show: [cs('m', { mutat: ['h3'] }), lev(N('(a/2)'), `${N('x')} + 4${N('y')}`, 'BSF<sub>a</sub> háromszög')] },
      { say: 'Add össze az utolsó kettőt! A bal oldal a négyzet plusz b négyzet, osztva 4-gyel, a jobb oldal 5x négyzet plusz 5y négyzet.',
        show: lev(tort(`${N('a')} + ${N('b')}`, 4), `5${N('x')} + 5${N('y')}`, '· 4', { uj: true }) },
      { say: 'Szorozz 4-gyel: a négyzet plusz b négyzet egyenlő 5-ször 4x négyzet plusz 4y négyzet. A zárójelben éppen c négyzet áll, tehát a négyzet plusz b négyzet egyenlő 5c négyzet. Kész!',
        show: [lev(`${N('a')} + ${N('b')}`, `5 · (4${N('x')} + 4${N('y')})`, `4${N('x')} + 4${N('y')} = ${N('c')}`), lev(`${N('a')} + ${N('b')}`, `5${N('c')}`, '■')] },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: ellenőrzés', steps: [
      { say: 'Próbáld ki egy konkrét háromszögön! A rajzon x egyenlő 1,5 és y egyenlő 1. Akkor c négyzet 9 plusz 4, vagyis 13.', show: sor('blue', '1', `x = 1,5,  y = 1:   ${N('c')} = 4 · 2,25 + 4 · 1 = 13`) },
      { say: 'a per 2 a négyzeten 2,25 plusz 4, az 6,25, tehát a négyzet 25. b per 2 a négyzeten 9 plusz 1, az 10, tehát b négyzet 40.', show: sor('purple', '2', `${N('a')} = 4 · 6,25 = 25,   ${N('b')} = 4 · 10 = 40`) },
      { say: 'Összesen 65, és 5-ször 13 is 65. Stimmel!', show: ELL(`${N('a')} + ${N('b')} = 65 = 5 · 13 = 5${N('c')} ✓`) },
      { say: 'A tipikus hiba: a súlyvonal darabjait egyformának veszed. A súlypont a csúcs felőli darabot kétszer akkorának adja!', show: jegyzet('AS = 2 · SF<sub>a</sub> – a csúcs felőli darab a hosszabb!') },
    ] },
    // 17
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a szabályos háromszög', steps: [
      { say: 'És itt a videó eleji kérdés! Egy szabályos háromszög belsejében állsz a P pontban. A három faltól mért távolságod d 1, d 2 és d 3.',
        show: [GR('v', VIV, 'szabályos háromszög egy belső P ponttal és a három oldaltól mért távolsággal', 560), sor('blue', '1', 'P belső pont,   távolságok: d<sub>1</sub>, d<sub>2</sub>, d<sub>3</sub>')] },
      { say: 'Kösd össze P-t a csúcsokkal! Három háromszög keletkezik, mindegyik alapja a, a magasságuk d 1, d 2 és d 3.', show: [cs('v', { mutat: ['h'] }), sor('purple', '2', `T = ${tort(`a · d<sub>1</sub>`, 2)} + ${tort(`a · d<sub>2</sub>`, 2)} + ${tort(`a · d<sub>3</sub>`, 2)}`)] },
      { say: 'A nagy háromszög területe másképp a-szor m per 2. A kettő egyenlő. Szorzok 2-vel, aztán osztok a-val: d 1 plusz d 2 plusz d 3 egyenlő m.', show: [cs('v', { mutat: ['m'] }), lev(`${tort('a · d<sub>1</sub>', 2)} + ${tort('a · d<sub>2</sub>', 2)} + ${tort('a · d<sub>3</sub>', 2)}`, tort('a · m', 2), '· 2'), lev('a · d<sub>1</sub> + a · d<sub>2</sub> + a · d<sub>3</sub>', 'a · m', ': a'), lev('d<sub>1</sub> + d<sub>2</sub> + d<sub>3</sub>', 'm')] },
      { say: 'Tehát a három távolság összege mindig a háromszög magassága, bárhol állsz. Egy 10 méteres oldalú teremben ez 5 gyök 3, körülbelül 8,66 méter.', show: valasz('d<sub>1</sub> + d<sub>2</sub> + d<sub>3</sub> = <b>m</b>   (a = 10 m: 5√3 ≈ 8,66 m)') },
      { say: 'A rajzon a távolságok 3, 3,70 és 1,96 méter, összesen 8,66. Ugyanaz a trükk, mint a beírt kör sugaránál: a területet felosztjuk.', show: ELL('3 + 3,70 + 1,96 ≈ 8,66 ✓') },
    ] },
    // 18
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Emelt szinten minden derékszöget indokolj meg: a térben a merőleges élt és lapot, a síkban Thalészt vagy a megfordítást.', show: sor('blue', '1', 'derékszög: <b>indoklással</b> (él ⊥ lap, Thalész, megfordítás)') },
      { say: 'Az „igazolja” feladatoknál pontos értékekkel dolgozz: gyökös alakkal, ne kerekített tizedestörttel.', show: sor('purple', '2', 'igazolás: √80 = 4√5, nem 8,94') },
      { say: 'Ha egy szakasz két derékszögű háromszögben is szerepel, írd fel mindkettőben a Pitagorasz-tételt: így tűnik el a négyzetes tag.', show: sor('green', '3', 'közös szakasz ⟶ két Pitagorasz-tétel ⟶ a négyzetes tag kiesik') },
      { say: 'A súlypont és a szögfelező aránya: mindig mondd ki, melyik darab melyik oldalhoz tartozik.', show: sor('amber', '4', 'súlypont 2 : 1 a csúcstól · szögfelező: a szomszédos oldalak aránya') },
    ] },
    // 19
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: négy emelt szintű érettségi feladat, 24 pont, és két gyakorló feladat! Jöjjön a házi kihívás: egy háromszög oldalai 5, 5 és 6 centiméter. Mekkora a beírt és a köré írt körének sugara?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Egy háromszög oldalai 5 cm, 5 cm és 6 cm.\nMekkora a beírt körének és a köré írt körének sugara?' } },
      { say: 'Segítség: a köré írt kör középpontja a szimmetriatengelyen van, a 4 centis magasságon. Írj fel egy Pitagorasz-tételt R-re!', show: jegyzet(`Tipp: m = 4,   ${N('R')} = ${N(3)} + ${N('(4 − R)')}`) },
      { say: 'A következő videóban a négyszögek és a sokszögek jönnek. Ügyes voltál, szia!', show: eredmeny('Megvannak az emelt szintű háromszögek! 💪') },
    ] },
  ],
};
