// Érettségi · 11. Síkgeometria · 11.3 Négyszögek és sokszögek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/03-negyszogek-sokszogek (theory.tsx, examples.tsx); weboldal-kulcs: e-negyszogek-sokszogek.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Visszautalás: Pitagorasz-tétel – 11.2; az átlók száma mint kombinatorika (n alatt a 2, mínusz n) – 2.3; a 2024. máj. 14. c) (2015 átló) – 6.3 FM.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak113.js (rajz, csaladfa, parketta).
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak113');

// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const GY = (x) => (/^([\d ]+|[a-z])$/i.test(`${x}`) ? `√${x}` : `√(${x})`);
const AB = (id, svg, leiras, w = 640, h = 560) => ({ ...A.abra(id, G.illeszt(svg, w - 10, h), leiras), bal: true, w });

// ---- ábrák (a koordináták a megadott adatokból) ----
// húrtrapéz: a = 20, c = 8, b = 10  ⟶  (20 − 8) : 2 = 6, m = 8
const HURTRAPEZ = G.rajz({ s: 30, pont: { A: [0, 0], B: [20, 0], C: [14, 8], D: [6, 8], T: [6, 0], U: [14, 0], K: [3, 4], L: [17, 4] }, nevek: 'ABCD',
  e: [
    { sokszog: 'ABCD', fill: '#ffffff' },
    { tx: '20', kozep: 'AB', d: [0, 34] }, { tx: '8', kozep: 'CD', d: [0, -32] },
    { k: 'szar', vonas: 'AD', n: 1, tone: 'blue' }, { k: 'szar', vonas: 'BC', n: 1, tone: 'blue' },
    { k: 'szar', tx: '10', kozep: 'AD', d: [-36, -6] }, { k: 'szar', tx: '10', kozep: 'BC', d: [36, -6] },
    { k: 'kv', sz: 'KL', tone: 'purple', w: 5, r: true }, { k: 'kv', pont: 'K', tone: 'purple', nev: false, r: true }, { k: 'kv', pont: 'L', tone: 'purple', nev: false, r: true },
    { k: 'kv', tx: 'k = 14', at: [10, 4], d: [0, -28], tone: 'purple', r: true },
    { k: 'h', sokszog: 'ATD', fill: 'sarga', r: true },
    { k: 'm', sz: 'DT', szagg: true, w: 4, r: true }, { k: 'm', derek: 'DTA', r: true }, { k: 'm', sz: 'CU', szagg: true, w: 4, r: true }, { k: 'm', derek: 'CUB', r: true },
    { k: 'mt', tx: '6', kozep: 'AT', d: [0, 30], tone: 'red', r: true }, { k: 'mt', tx: 'm = ?', kozep: 'DT', d: [44, 0], tone: 'red', r: true },
  ], elol: ['m', 'mt'] });

// paralelogramma: A(0; 0), B(9; 0), C(12; 5), D(3; 5), az átlók metszéspontja O(6; 2,5)
const PARALEL = G.rajz({ s: 40, pont: { A: [0, 0], B: [9, 0], C: [12, 5], D: [3, 5], O: [6, 2.5] }, nevek: 'ABCD',
  e: [
    { sokszog: 'ABCD', fill: '#ffffff' },
    { k: 'sz', szog: 'DAB', rr: 46, cimke: 'α', tone: 'blue' }, { k: 'sz', szog: 'ABC', rr: 40, cimke: 'β', tone: 'red' },
    { k: 'sz', szog: 'BCD', rr: 46, cimke: 'α', tone: 'blue' }, { k: 'sz', szog: 'CDA', rr: 40, cimke: 'β', tone: 'red' },
    { k: 'at', sz: 'AC', tone: 'purple', r: true }, { k: 'at', sz: 'BD', tone: 'purple', r: true }, { k: 'at', pont: 'O', tone: 'purple', r: true },
    { k: 'fel', vonas: 'AO', n: 1, tone: 'purple', r: true }, { k: 'fel', vonas: 'OC', n: 1, tone: 'purple', r: true },
    { k: 'fel', vonas: 'BO', n: 2, tone: 'purple', r: true }, { k: 'fel', vonas: 'OD', n: 2, tone: 'purple', r: true },
  ] });

// téglalap: 15 × 8, átlója 17
const TEGLA = G.rajz({ s: 32, pont: { A: [0, 0], B: [15, 0], C: [15, 8], D: [0, 8] }, nevek: 'ABCD',
  e: [
    { sokszog: 'ABCD', fill: '#ffffff' }, { derek: 'ABC' },
    { tx: '15', kozep: 'AB', d: [0, 34] }, { tx: '8', kozep: 'BC', d: [30, 0] },
    { k: 'at', sz: 'AC', tone: 'purple', r: true }, { k: 'at', tx: 'e', at: [5, 2.67], d: [-10, -26], tone: 'purple', r: true }, { k: 'at2', sz: 'BD', tone: 'purple', r: true },
  ], elol: ['at'] });

// deltoid (bal) és rombusz (jobb, e = 16, f = 12)
const DR = G.rajz({ s: 19, pont: {
  P: [-26, 0], Q: [-21, -6], R: [-10, 0], S: [-21, 6], Z: [-21, 0],
  A: [-8, 0], B: [0, -6], C: [8, 0], D: [0, 6], O: [0, 0] }, nevek: 'ABCD',
  e: [
    { sokszog: 'PQRS', fill: '#ffffff', tone: 'purple' }, { sokszog: 'ABCD', fill: '#ffffff', tone: 'blue' },
    { vonas: 'PQ', n: 1, tone: 'purple' }, { vonas: 'PS', n: 1, tone: 'purple' }, { vonas: 'QR', n: 2, tone: 'purple' }, { vonas: 'RS', n: 2, tone: 'purple' },
    { vonas: 'AB', n: 1, tone: 'blue' }, { vonas: 'BC', n: 1, tone: 'blue' }, { vonas: 'CD', n: 1, tone: 'blue' }, { vonas: 'DA', n: 1, tone: 'blue' },
    { tx: 'deltoid', at: [-18, 6], d: [0, -34], tone: 'purple' }, { tx: 'rombusz', at: [5, 6], d: [0, -20], tone: 'blue' },
    { k: 'da', sz: 'PR', tone: 'purple', r: true }, { k: 'da', sz: 'QS', tone: 'purple', r: true }, { k: 'da', derek: 'RZS', tone: 'purple', r: true },
    { k: 'ra', sz: 'AC', tone: 'blue', r: true }, { k: 'ra', sz: 'BD', tone: 'blue', r: true }, { k: 'ra', derek: 'COD', tone: 'blue', r: true },
    { k: 'h', sokszog: 'AOB', fill: 'sarga', r: true },
    { k: 'adat', tx: '8', kozep: 'AO', d: [0, -24], tone: 'red', r: true }, { k: 'adat', tx: '6', kozep: 'OB', d: [22, 0], tone: 'red', r: true },
    { k: 'a', tx: 'a = ?', kozep: 'AB', d: [-44, 18], tone: 'red', r: true },
  ], elol: ['adat', 'a'] });

// a rombusz nagyban (8. dia)
const ROMB = G.rajz({ s: 32, pont: { A: [-8, 0], B: [0, -6], C: [8, 0], D: [0, 6], O: [0, 0] }, nevek: 'ABCD',
  e: [
    { sokszog: 'AOB', fill: 'sarga' }, { sokszog: 'ABCD', fill: 'none', tone: 'blue' },
    { sz: 'AC', tone: 'blue' }, { sz: 'BD', tone: 'blue' }, { derek: 'COD', tone: 'blue' },
    { k: 'adat', tx: '8', kozep: 'AO', d: [0, -26], tone: 'red' }, { k: 'adat', tx: '6', kozep: 'OB', d: [24, 0], tone: 'red' },
    { k: 'a', tx: 'a = ?', kozep: 'AB', d: [-52, 22], tone: 'red' },
  ], elol: ['adat', 'a'] });

// konvex hatszög felbontása egy csúcsból húzott átlókkal
const HAT = { A: [0, 0], B: [6, -1], C: [9.5, 3], D: [7.5, 7.5], E: [2, 8.5], F: [-2, 4.5] };
const FELB = G.rajz({ s: 40, pont: HAT, e: [
  { k: 't1', sokszog: 'ABC', fill: 'sarga', r: true }, { k: 't2', sokszog: 'ACD', fill: 'kek', r: true },
  { k: 't3', sokszog: 'ADE', fill: 'zold', r: true }, { k: 't4', sokszog: 'AEF', fill: 'lila', r: true },
  { sokszog: 'ABCDEF', fill: 'none', tone: 'blue' },
  { k: 'at', sz: 'AC', tone: 'red', r: true }, { k: 'at', sz: 'AD', tone: 'red', r: true }, { k: 'at', sz: 'AE', tone: 'red', r: true },
  { k: 'sz1', tx: '1.', at: [5.17, 0.67], m: 38, r: true }, { k: 'sz2', tx: '2.', at: [5.67, 3.5], m: 38, r: true },
  { k: 'sz3', tx: '3.', at: [3.17, 5.33], m: 38, r: true }, { k: 'sz4', tx: '4.', at: [0, 4.33], m: 38, r: true },
] });

// ötszög a meghosszabbított oldalakkal: a külső szögek
const OT = { A: [0, 0], B: [7, 0], C: [9, 5], D: [4, 8.5], E: [-1.5, 5] };
const hossz = (p, q, t) => [q[0] + (q[0] - p[0]) * t, q[1] + (q[1] - p[1]) * t];
const KULSO = G.rajz({ s: 32, nevek: 'ABCDE', pont: { ...OT, P: hossz(OT.A, OT.B, 0.42), Q: hossz(OT.B, OT.C, 0.55), R: hossz(OT.C, OT.D, 0.5), S: hossz(OT.D, OT.E, 0.6), T: hossz(OT.E, OT.A, 0.6) },
  e: [
    { sokszog: 'ABCDE', fill: '#ffffff', tone: 'blue' },
    { sz: 'BP', szagg: true }, { sz: 'CQ', szagg: true }, { sz: 'DR', szagg: true }, { sz: 'ES', szagg: true }, { sz: 'AT', szagg: true },
    { k: 'k1', szog: 'PBC', rr: 44, fill: 'sarga', tone: 'amber' }, { k: 'k2', szog: 'QCD', rr: 44, fill: 'zold', tone: 'green' },
    { k: 'k3', szog: 'RDE', rr: 44, fill: 'kek', tone: 'blue' }, { k: 'k4', szog: 'SEA', rr: 44, fill: 'lila', tone: 'purple' }, { k: 'k5', szog: 'TAB', rr: 44, fill: 'piros', tone: 'red' },
  ].map((e) => (e.k ? { ...e, r: true } : e)) });

// szabályos hatszög: átlók egy csúcsból, majd mind (9 átló)
const H6 = G.nevez('ABCDEF', G.szabalyos(6, 4, 150));
const ATLOK = G.rajz({ s: 50, pont: H6, e: [
  { sokszog: 'ABCDEF', fill: '#ffffff', tone: 'blue' },
  { k: 'a1', sz: 'AC', tone: 'red', r: true }, { k: 'a1', sz: 'AD', tone: 'red', r: true }, { k: 'a1', sz: 'AE', tone: 'red', r: true },
  ...['BD', 'BE', 'BF', 'CE', 'CF', 'DF'].map((d) => ({ k: 'tob', sz: d, tone: 'purple', r: true })),
] });

// szabályos hatszög: 6 szabályos háromszög, R = a
const H6O = { ...G.nevez('ABCDEF', G.szabalyos(6, 4, 210)), O: [0, 0] };
const HATSZOG = G.rajz({ s: 50, pont: H6O, nevek: 'ABCDEFO', e: [
  { sokszog: 'ABCDEF', fill: '#ffffff', tone: 'blue' },
  ...['A', 'B', 'C', 'D', 'E', 'F'].map((p) => ({ k: 'sug', sz: 'O' + p, tone: 'green', r: true })),
  { k: 'kp', szog: 'AOB', rr: 34, cimke: '60°', tone: 'green', r: true },
  { k: 'h', sokszog: 'AOB', fill: 'zold', r: true },
  { k: 'bel', szog: 'FAB', rr: 40, cimke: '120°', cd: 72, tone: 'red', r: true },
], nevHely: { O: [0, -30] } });

const PARK = G.parketta({ sz: 1300 });
const CSF = G.csaladfa({ sz: 1000 });

module.exports = {
  id: 'erettsegi_11_3_negyszogek_sokszogek',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Négyszögek és sokszögek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a négyszögekről és a sokszögekről lesz szó: ezek szinte minden érettségin előjönnek.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Miért hatszögletűek a méhsejtek? És melyik szabályos sokszöggel lehet hézag nélkül kirakni egy padlót?',
      show: [{ t: 'emoji', e: '🐝', at: 0.15 }, { t: 'iras', text: 'Hatszög, ötszög, négyzet: melyik parkettáz?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Gondolkodj rajta! A videó végén kiderül, és egyetlen szögszámítás adja meg a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a speciális négyszögek családfája, a trapéz, a paralelogramma és a rombusz tulajdonságai, a sokszögek szögei és átlói, és végül a szabályos sokszögek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A négyszögek családfája', szo: 'családfája' },
        { html: 'Trapéz, paralelogramma, rombusz', szo: 'trapéz' },
        { html: 'Sokszögek szögei és átlói', szo: 'sokszögek' },
        { html: 'Szabályos sokszögek', szo: 'szabályos' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.3', title: 'Négyszögek és sokszögek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A négyszögek és a sokszögek az elmúlt hét év középszintű feladatsorainak többségében szerepeltek.', show: kiemelt('blue', 'Szinte minden évben ott van', 'Az I. részben rövid kérdés, a II. részben egy trapéz, rombusz vagy sokszög a hosszabb feladatban.') },
      { say: 'Az első részben 2 pontos rövid kérdés jön: hány átlója van egy sokszögnek, mekkora egy belső szöge, vagy igaz-e egy állítás a négyszögekről.',
        show: sor('green', '1', 'I. rész: átlók száma, belső szög, „Minden rombusz trapéz?” – 2 pont') },
      { say: 'A második részben egy trapéz, egy rombusz vagy egy szabályos sokszög kerül elő, és Pitagorasz-tétellel számolsz oldalt, magasságot, területet.',
        show: sor('purple', '2', 'II. rész: húrtrapéz, rombusz, szabályos tízszög – oldal, magasság, terület, szög') },
      { say: 'Ma mindent felépítünk, ami ehhez kell. A tulajdonságokat nem bemagoljuk, hanem egy családfából olvassuk le.',
        show: jegyzet('A tulajdonságokat ne magold: olvasd le a családfáról!') },
    ] },
    // 3
    { kicker: 'Négyszögek', title: 'A speciális négyszögek családfája', steps: [
      { say: 'Minden négyszög szögeinek összege 360 fok, mert egy átló két háromszögre bontja. Most nézzük a különleges négyszögeket!',
        show: telj(A.abra('f', CSF, 'a speciális négyszögek családfája: négyszög, trapéz, deltoid, húrtrapéz, paralelogramma, téglalap, rombusz, négyzet')) },
      { say: 'A trapéznak legalább egy pár párhuzamos oldala van. Ha két pár, az a paralelogramma. A szimmetrikus trapéz a húrtrapéz.',
        show: cs('f', { mutat: ['e_tr+tr', 'e_ht+ht', 'e_pa+pa'] }) },
      { say: 'A deltoid egy másik ág: két-két szomszédos oldala egyenlő.', show: cs('f', { mutat: ['e_de+de'] }) },
      { say: 'A téglalap egyszerre paralelogramma és húrtrapéz. A rombusz egyszerre paralelogramma és deltoid. A négyzet a csúcs: téglalap és rombusz is.',
        show: cs('f', { mutat: ['e_te1+e_te2+te', 'e_ro1+e_ro2+ro', 'e_nn1+e_nn2+nn'] }) },
      { say: 'A szabály: lefelé minden alakzat örökli a felette lévők összes tulajdonságát. Ezért felfelé az állítás mindig igaz: minden négyzet rombusz, minden rombusz trapéz. Lefelé nem: nem minden trapéz paralelogramma.',
        show: sor('green', '↑', 'felfelé mindig igaz: <b>minden négyzet rombusz</b>, minden rombusz trapéz      lefelé nem: nem minden trapéz paralelogramma') },
    ] },
    // 4
    { kicker: 'Négyszögek', title: 'Trapéz és húrtrapéz', steps: [
      { say: 'Nézzük a trapézt! A párhuzamos oldalak az alapok, a másik kettő a szár. Ez itt egy húrtrapéz: a két szára egyenlő, 10 centi.',
        show: [AB('t', HURTRAPEZ, 'húrtrapéz: alapjai 20 és 8, szárai 10', 700), cs('t', { mutat: ['szar'] }), sor('blue', '1', 'trapéz: <b>egy száron</b> fekvő szögek összege 180°')] },
      { say: 'Egy száron fekvő két szög összege mindig 180 fok, mert a párhuzamos alapok miatt társszögek. A középvonal a két szár felezőpontját köti össze, hossza az alapok átlaga: 20 meg 8, osztva 2-vel, 14.',
        show: [cs('t', { mutat: ['kv'] }), sor('purple', '2', `középvonal: k = ${tort('a + c', '2')} = ${tort('20 + 8', '2')} = 14 cm`)] },
      { say: 'A húrtrapéz a kedvenc! Húzd be a rövidebb alap végpontjaiból a magasságokat. A hosszabb alapból két egyforma darab marad: 20 mínusz 8, osztva 2-vel, az 6.',
        show: [cs('t', { mutat: ['m', 'h', 'mt'] }), sor('amber', '3', `levágott darab: ${tort('a − c', '2')} = ${tort('20 − 8', '2')} = 6 cm`)] },
      { say: 'A sárga háromszög derékszögű. Pitagorasz-tétellel: m négyzet plusz 6 négyzet egyenlő 10 négyzet. Kivonok 36-ot: m négyzet egyenlő 64. Gyököt vonok: a magasság 8 centi.',
        show: [lev(`${N('m')} + ${N(6)}`, N(10), '− 36'), lev(N('m'), '64', '√'), lev('m', '8')] },
      { say: 'A terület a középvonal szorozva a magassággal: 14-szer 8, az 112 négyzetcenti.', show: eredmeny(`T = ${tort('a + c', '2')} · m = 14 · 8 = <b>112 cm²</b>`) },
    ] },
    // 5
    { kicker: 'Négyszögek', title: 'Paralelogramma', steps: [
      { say: 'A paralelogrammában két-két szemközti oldal párhuzamos. A szemközti oldalak és a szemközti szögek egyenlők.',
        show: [AB('p', PARALEL, 'paralelogramma, a szögei alfa és béta', 620), sor('blue', '1', 'szemközti szögek egyenlők, <b>szomszédos</b> szögek összege 180°: α + β = 180°')] },
      { say: 'A legfontosabb: az átlói felezik egymást. De vigyázz, általában nem egyenlők, és nem merőlegesek!',
        show: [cs('p', { mutat: ['at', 'fel'] }), sor('purple', '2', 'az átlók <b>felezik</b> egymást – de nem egyenlők, és nem merőlegesek')] },
      { say: 'Példa: egy paralelogramma egyik szöge 36 fokkal nagyobb a szomszédjánál. A kettő együtt 180, tehát alfa plusz alfa plusz 36 egyenlő 180. Összevonok: 2 alfa plusz 36 egyenlő 180.',
        show: [SZ(330)('α + (α + 36°)', '180°', 'összevonás'), SZ(330)('2α + 36°', '180°', '− 36°')] },
      { say: 'Kivonok 36-ot: 2 alfa egyenlő 144. Osztok 2-vel: alfa egyenlő 72 fok. A béta 36 fokkal nagyobb: 108 fok.',
        show: [SZ(330)('2α', '144°', ': 2'), SZ(330)('α', '72°'), valasz('α = <b>72°</b>,   β = 72° + 36° = <b>108°</b>')] },
    ] },
    // 6
    { kicker: 'Négyszögek', title: 'Téglalap', steps: [
      { say: 'A téglalap olyan paralelogramma, amelynek minden szöge derékszög. Az átlói ráadásul egyenlők is.',
        show: [AB('g', TEGLA, 'téglalap: oldalai 15 és 8, az átlóival', 640), cs('g', { mutat: ['at', 'at2'] }), sor('blue', '•', 'téglalap: az átlók felezik egymást, és <b>egyenlők</b> is')] },
      { say: 'Milyen hosszú egy 8 és 15 centis téglalap átlója? Az átló egy derékszögű háromszög átfogója: 8 négyzet plusz 15 négyzet egyenlő e négyzet. 64 plusz 225, az 289.',
        show: [lev(`${N(8)} + ${N(15)}`, N('e')), lev('64 + 225', N('e'), 'összevonás')] },
      { say: 'Tehát 289 egyenlő e négyzet. Gyököt vonok: az átló 17 centi.', show: [lev('289', N('e'), '√'), lev('17', 'e')] },
      { say: 'A téglalap köré kör írható: a középpontja az átlók metszéspontja, a sugara az átló fele, itt 8,5 centi.',
        show: eredmeny('téglalap köré írt köre:  R = e : 2 = <b>8,5 cm</b>') },
    ] },
    // 7
    { kicker: 'Négyszögek', title: 'Deltoid, rombusz, négyzet', steps: [
      { say: 'A deltoid két-két szomszédos oldala egyenlő, a rombusznak mind a négy oldala egyenlő.',
        show: [telj(A.abra('d', DR, 'balra deltoid, jobbra rombusz, a jelölt egyenlő oldalakkal')), sor('purple', '1', 'deltoid: az átlók <b>merőlegesek</b>, a szimmetriaátló felezi a másikat')] },
      { say: 'Mindkettőben merőlegesek az átlók. A rombuszban ráadásul felezik is egymást. Ezért a terület mindkettőnél az átlók szorzatának a fele.',
        show: [cs('d', { mutat: ['da', 'ra'] }), sor('blue', '2', `rombusz: az átlók merőlegesen felezik egymást      T = ${tort('e · f', '2')}`)] },
      { say: 'A négyzet mindent tud: az átlói egyenlők, merőlegesek, felezik egymást, és az átlója a-szor gyök 2.',
        show: sor('green', '3', `négyzet: minden igaz      e = a${GY(2)}      T = ${N('a')}`) },
    ] },
    // 8
    { kicker: 'Négyszögek', title: 'A rombusz oldala, területe, magassága', steps: [
      { say: 'Példa: a rombusz átlói 16 és 12 centi. Az átlók négy egybevágó derékszögű háromszögre bontják. Egy ilyen háromszög befogói az átlók fele: 8 és 6. Pitagorasz-tétel: 8 négyzet plusz 6 négyzet egyenlő a négyzet.',
        show: [AB('d', ROMB, 'rombusz az átlóival, a sárga háromszög befogói 8 és 6', 620), lev(`${N(8)} + ${N(6)}`, N('a'), 'összevonás')] },
      { say: '64 plusz 36 az 100, tehát 100 egyenlő a négyzet. Gyököt vonok: az oldal 10 centi.', show: [lev('100', N('a'), '√'), lev('10', 'a')] },
      { say: 'A terület az átlók szorzatának a fele: 16-szor 12 per 2, az 96 négyzetcenti.', show: lev('T', `${tort('16 · 12', '2')} = 96`, null, { uj: true }) },
      { say: 'A magassághoz a területet az oldallal is felírom: 10-szer m egyenlő 96. Osztok 10-zel: a magasság 9,6 centi.',
        show: [lev('10 · m', '96', ': 10', { uj: true }), lev('m', '9,6'), valasz('a = <b>10 cm</b>,   T = <b>96 cm²</b>,   m = <b>9,6 cm</b>')] },
    ] },
    // 9
    { kicker: 'Négyszögek', title: 'Döntsd el! Az átlók elárulják', steps: [
      { say: 'Gyakoroljuk az eldöntendő állításokat, mert az első részben ilyen gyakran van! Első állítás: minden négyzet rombusz. A négyzetnek mind a négy oldala egyenlő, tehát ez igaz.',
        show: igaz('Minden négyzet rombusz.      4 egyenlő oldal') },
      { say: 'Második: minden trapéz paralelogramma. A trapéznak elég egy pár párhuzamos oldal, ezért ez hamis.', show: hamis('Minden trapéz paralelogramma.      ellenpélda: a húrtrapéz') },
      { say: 'Harmadik: ha egy négyszög átlói felezik egymást és merőlegesek, akkor rombusz. A felezés paralelogrammát ad, a merőlegesség rombuszt. Ez igaz.',
        show: igaz('Ha az átlók felezik egymást és merőlegesek ⟹ rombusz.') },
      { say: 'Negyedik: a téglalap átlói merőlegesek egymásra. Csak a négyzetnél! Ez hamis.', show: hamis('A téglalap átlói merőlegesek.      csak a négyzetnél') },
      { say: 'Az átlók szerint: ha felezik egymást, paralelogramma. Ha még egyenlők is, téglalap. Ha merőlegesek is, rombusz. Ha mindhárom, négyzet.',
        show: jegyzet('felezik ⟹ paralelogramma · + egyenlők ⟹ téglalap · + merőlegesek ⟹ rombusz · mindhárom ⟹ négyzet') },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben egy húrtrapéz alapjai 14 és 6 centi, a szárai 5 centi hosszúak. Mekkora a magassága és a területe? A b) részben egy rombusz oldala 13 centi, az egyik átlója 24 centi. Mekkora a másik átló és a terület? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'a)  Húrtrapéz: a = 14 cm, c = 6 cm, b = 5 cm.   m = ?   T = ?\nb)  Rombusz: a = 13 cm, e = 24 cm.   f = ?   T = ?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a levágott darab 14 mínusz 6, osztva 2-vel, az 4. Pitagorasz-tétel: m négyzet plusz 4 négyzet egyenlő 5 négyzet.',
        show: [sor('blue', 'a', `levágott darab: ${tort('14 − 6', '2')} = 4 cm`), lev(`${N('m')} + ${N(4)}`, N(5), '− 16')] },
      { say: 'Kivonok 16-ot: m négyzet egyenlő 9. Gyököt vonok: a magasság 3 centi.', show: [lev(N('m'), '9', '√'), lev('m', '3')] },
      { say: 'A terület: az alapok átlaga 10, szorozva 3-mal, 30 négyzetcenti.', show: valasz(`m = <b>3 cm</b>,   T = ${tort('14 + 6', '2')} · 3 = <b>30 cm²</b>`) },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.: a b) rész', steps: [
      { say: 'Jöjjön a b) rész, a rombusz! Az oldala 13, az egyik átlója 24 centi. Az átlók merőlegesen felezik egymást, ezért a fél átló 12. A másik fél átló legyen x.',
        show: sor('blue', 'b', 'derékszögű háromszög:   befogók 12 és x,   átfogó 13') },
      { say: 'Pitagorasz-tétel: x négyzet plusz 12 négyzet egyenlő 13 négyzet. Kivonok 144-et: x négyzet egyenlő 25. Gyököt vonok: x egyenlő 5.',
        show: [lev(`${N('x')} + ${N(12)}`, N(13), '− 144'), lev(N('x'), '25', '√'), lev('x', '5')] },
      { say: 'A teljes átló ennek a kétszerese, 10 centi. A terület 24-szer 10 per 2, az 120 négyzetcenti.',
        show: valasz(`f = 2 · 5 = <b>10 cm</b>,   T = ${tort('24 · 10', '2')} = <b>120 cm²</b>`) },
      { say: 'Ha 13 négyzet mínusz 24 négyzetet akartál számolni, a fél átlót felejtetted el. A derékszögű háromszögben a fél átlók szerepelnek!',
        show: jegyzet('A rombusz derékszögű háromszögében a <b>fél</b> átlók a befogók!') },
    ] },
    // 12
    { kicker: 'Sokszögek', title: 'A belső szögek összege', steps: [
      { say: 'Mennyi egy hatszög belső szögeinek összege? Válassz ki egy csúcsot, és húzd be belőle az összes átlót!',
        show: [AB('h', FELB, 'konvex hatszög, az A csúcsból három átló', 600), cs('h', { mutat: ['at'] }), sor('blue', '1', 'egy csúcsból n − 3 átló: itt 6 − 3 = 3')] },
      { say: 'A hatszög négy háromszögre esik szét. Mindegyikben 180 fok a szögek összege, és ezek együtt pont a hatszög szögei.',
        show: [cs('h', { mutat: ['t1+sz1', 't2+sz2', 't3+sz3', 't4+sz4'] }), sor('purple', '2', 'n − 2 háromszög:   4 · 180° = 720°')] },
      { say: 'Általánosan: egy konvex n-szög n mínusz 2 háromszögre bontható, ezért a belső szögeinek összege n mínusz 2-szer 180 fok.',
        show: eredmeny('belső szögek összege:  (n − 2) · 180°') },
      { say: 'Visszafelé is megy! A szögek összege 1620 fok: n mínusz 2-szer 180 egyenlő 1620. Osztok 180-nal: n mínusz 2 egyenlő 9. Hozzáadok 2-t: a sokszögnek 11 oldala van.',
        show: [lev('(n − 2) · 180°', '1620°', ': 180°'), lev('n − 2', '9', '+ 2'), lev('n', '11')] },
      { say: 'Ellenőrzés: a négyszögre 2-szer 180, az 360 fok. Ezt már tudtuk!', show: sor('green', '✓', 'Ellenőrzés: n = 4 ⟶ 2 · 180° = 360° ✓') },
    ] },
    // 13
    { kicker: 'Sokszögek', title: 'A külső szögek összege mindig 360°', steps: [
      { say: 'A külső szög a belső szög mellékszöge: a meghosszabbított oldal és a következő oldal szöge. Egy csúcsnál a belső és a külső szög együtt 180 fok.',
        show: [AB('k', KULSO, 'ötszög a meghosszabbított oldalakkal', 600), cs('k', { mutat: ['k1'] }), sor('blue', '1', 'belső szög + külső szög = 180°')] },
      { say: 'Képzeld el, hogy körbesétálsz a sokszög oldalain! Minden csúcsnál pont a külső szögnyit fordulsz el.',
        show: [cs('k', { mutat: ['k2', 'k3', 'k4', 'k5'] }), sor('purple', '2', 'minden csúcsnál a külső szögnyit fordulsz')] },
      { say: 'Mire visszaérsz, pontosan egyszer fordultál körbe. Ezért a külső szögek összege mindig 360 fok, akárhány oldalú a sokszög!',
        show: eredmeny('külső szögek összege:  <b>360°</b>   (minden konvex sokszögre)') },
      { say: 'Számolással is kijön: n csúcsnál n-szer 180 fok a belső és külső szögek együtt. Ebből levonjuk a belsőket, n mínusz 2-szer 180-at, és 2-szer 180 marad, az 360.',
        show: sor('green', '✓', 'n · 180° − (n − 2) · 180° = 2 · 180° = 360°') },
    ] },
    // 14
    { kicker: 'Sokszögek', title: 'Hány átlója van?', steps: [
      { say: 'Egy csúcsból hány átló indul? A csúcsot önmagával és a két szomszédjával nem kötjük össze, ezek oldalak. Marad n mínusz 3.',
        show: [AB('a', ATLOK, 'szabályos hatszög, az A csúcsból három átló, majd mind a kilenc', 520), cs('a', { mutat: ['a1'] }), sor('blue', '1', 'egy csúcsból:  n − 3   (hatszögnél 3)')] },
      { say: 'Minden csúcsból n mínusz 3 átló indul, ez n-szer n mínusz 3. De így minden átlót kétszer számoltunk, mindkét végéről. Ezért osztunk 2-vel.',
        show: [cs('a', { mutat: ['tob'] }), eredmeny(`átlók száma:  ${tort('n(n − 3)', '2')}`)] },
      { say: 'A hatszögnek 6-szor 3 per 2, vagyis 9 átlója van. Számold meg az ábrán!', show: sor('purple', '2', `hatszög: ${tort('6 · 3', '2')} = 9 átló ✓`) },
      { say: 'Ezt a képletet a kombinatorikában is láttad: n pontból n alatt a 2 szakasz húzható, ebből n oldal, a többi átló. Egy ilyen visszafelé kérdezős érettségi feladat, a 2015 átlós sokszög, a 6.3-as videóban van.',
        show: jegyzet('Kombinatorikával: (n alatt a 2) − n – 2.3-as videó · 2015 átló: 2024. május, 14. c) – 6.3-as videó') },
    ] },
    // 15
    { kicker: 'Sokszögek', title: 'Melyik sokszögnek van 54 átlója?', steps: [
      { say: 'Most visszafelé: melyik sokszögnek van 54 átlója? Beírom a képletbe: n-szer n mínusz 3, osztva 2-vel, egyenlő 54. Szorzok 2-vel, és felbontom a zárójelet.',
        show: [lev(tort('n(n − 3)', '2'), '54', '· 2'), lev(`${N('n')} − 3n`, '108', '− 108')] },
      { say: 'Kivonok 108-at: n négyzet mínusz 3n mínusz 108 egyenlő 0. Ez másodfokú egyenlet, jöhet a megoldóképlet.',
        show: [lev(`${N('n')} − 3n − 108`, '0', 'megoldóképlet'), lev('n<sub>1, 2</sub>', tort('3 ± √(9 + 4 · 108)', '2'))] },
      { say: 'A gyökjel alatt 9 meg 432, az 441, a gyöke 21.', show: lev('n<sub>1, 2</sub>', tort('3 ± 21', '2')) },
      { say: 'Az első gyök 24 per 2, az 12. A másik mínusz 18 per 2, az mínusz 9, ez nem lehet oldalszám. Tehát a sokszög tizenkétszög.',
        show: [lev('n<sub>1</sub>', '12'), lev('n<sub>2</sub>', '−9', 'nem lehet oldalszám'), valasz('54 átlója a <b>12-szögnek</b> van')] },
      { say: 'Ellenőrzés: 12-szer 9 az 108, a fele 54. Stimmel!', show: sor('green', '✓', `Ellenőrzés: ${tort('12 · 9', '2')} = 54 ✓`) },
    ] },
    // 16
    { kicker: 'Sokszögek', title: 'Szabályos sokszögek', steps: [
      { say: 'A szabályos sokszögnek minden oldala és minden szöge egyenlő. Mindkettő kell! A rombusz oldalai egyenlők, a téglalap szögei egyenlők, mégsem szabályosak.',
        show: [AB('s', HATSZOG, 'szabályos hatszög a középpontjával', 520), sor('blue', '1', 'minden oldal <b>és</b> minden szög egyenlő')] },
      { say: 'A külső szögek összege 360 fok, és mind egyenlő. Egy külső szög tehát 360 osztva n-nel. A belső szög ennek a kiegészítője 180 fokra.',
        show: sor('purple', '2', `külső szög: ${tort('360°', 'n')}      belső szög: 180° − ${tort('360°', 'n')}`) },
      { say: 'Ha a belső szög 140 fok, ne a bonyolult egyenlettel kezdd! A külső szög 180 mínusz 140, az 40 fok. Az n darab külső szög összege 360: n-szer 40 egyenlő 360. Osztok 40-nel: 9 oldal. Az átlói száma 9-szer 6 per 2, 27.',
        show: [sor('amber', '3', 'belső szög 140° ⟶ külső szög 40°'), lev('n · 40°', '360°', ': 40°'), lev('n', '9', `átlók: ${tort('9 · 6', '2')} = 27`)] },
      { say: 'A szabályos hatszög különleges: a középpontból hat szabályos háromszögre bomlik. Ezért a köré írt kör sugara egyenlő az oldallal, és egy belső szöge 2-szer 60, az 120 fok.',
        show: [cs('s', { mutat: ['sug', 'h', 'kp', 'bel'] }), sor('green', '4', 'hatszög = 6 szabályos háromszög:   R = a,   belső szög 120°')] },
    ] },
    // 17
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a méhsejt', steps: [
      { say: 'És itt a videó eleji kérdés! Melyik szabályos sokszöggel lehet hézag nélkül kirakni a síkot? Egy csúcs körül a szögeknek pontosan 360 fokot kell kitölteniük.',
        show: [telj(A.abra('p', PARK, 'szabályos háromszögek, négyzetek, hatszögek és ötszögek egy csúcs körül')), sor('blue', '❓', 'egy csúcs körül a szögek összege: 360°')] },
      { say: 'A szabályos háromszög szöge 60 fok: 6 darab pont kitölti. A négyzetnél 4-szer 90, a hatszögnél 3-szor 120 fok.',
        show: cs('p', { mutat: ['p3+t3', 'p4+t4', 'p6+t6'] }) },
      { say: 'Az ötszög belső szöge 108 fok. 3 darab 324 fok, marad egy 36 fokos hézag, és egy negyedik már nem fér be. Az ötszöggel nem megy!',
        show: cs('p', { mutat: ['p5+t5', 'res'] }) },
      { say: 'A belső szögnek a 360 osztójának kell lennie. Hatszögnél nagyobb szabályos sokszögnél a belső szög 120 és 180 fok közé esik, ott már kettő is kevés, három pedig sok.',
        show: valasz('Csak a szabályos <b>háromszög</b>, <b>négyzet</b> és <b>hatszög</b> parkettáz.') },
      { say: 'A méhek a hatszöget választották: a három közül ennek a legkisebb a kerülete adott terület mellett, így a legkevesebb viaszból építhetnek.',
        show: jegyzet('🐝 A hatszög adott területhez a legkisebb kerületű a három közül: kevesebb viasz kell.') },
    ] },
    // 18
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: azt hiszed, a paralelogramma átlói egyenlők vagy merőlegesek. Csak felezik egymást!', show: sor('red', '1', 'paralelogramma: az átlók <b>csak felezik</b> egymást') },
      { say: 'A második: elfelejtesz 2-vel osztani az átlók számánál. A nyolcszögnek 20 átlója van, nem 40.', show: sor('red', '2', `nyolcszög: ${tort('8 · 5', '2')} = 20,   nem 40`) },
      { say: 'A harmadik: azt hiszed, a külső szögek összege függ az oldalszámtól. Mindig 360 fok!', show: sor('red', '3', 'külső szögek összege: <b>mindig</b> 360°') },
      { say: 'A negyedik: a húrtrapézban a teljes alapkülönbséggel számolsz. A levágott darab a különbség fele!', show: sor('red', '4', `húrtrapéz: a levágott darab ${tort('a − c', '2')},   nem a − c`) },
      { say: 'Az ötödik: a „minden” kezdetű állításoknál rossz irányba olvasod a családfát. Minden négyzet téglalap, de nem minden téglalap négyzet.',
        show: sor('red', '5', 'minden négyzet téglalap ✓      minden téglalap négyzet ✗') },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Egy szabályos sokszög minden belső szöge 156 fok. Az a) részben: hány oldala van? A b) részben: hány átlója van? A c) részben: mennyi a belső szögeinek összege? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy szabályos sokszög minden belső szöge 156°.\na)  Hány oldala van?     b)  Hány átlója van?     c)  Mennyi a belső szögeinek összege?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a külső szög 180 mínusz 156, az 24 fok. A külső szögek összege 360: n-szer 24 egyenlő 360. Osztok 24-gyel: 15 oldal.', show: [sor('blue', 'a', 'külső szög: 180° − 156° = 24°'), lev('n · 24°', '360°', ': 24°'), lev('n', '15')] },
      { say: 'A b) részben 15-ször 12, osztva 2-vel: 90 átló.', show: sor('purple', 'b', `${tort('15 · 12', '2')} = 90 átló`) },
      { say: 'A c) részben 13-szor 180, az 2340 fok. Ellenőrzés: 15-ször 156 is 2340. Stimmel!',
        show: [sor('green', 'c', '(15 − 2) · 180° = 2340°'), sor('green', '✓', 'Ellenőrzés: 15 · 156° = 2340° ✓')] },
      { say: 'Ha a) részben törtes egyenletbe fogtál, az is jó, csak lassabb. A külső szögön át két lépés az egész.', show: jegyzet('Belső szögből oldalszám: menj a <b>külső szögön</b> át!') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A családfán lefelé minden alakzat örökli a felette lévők tulajdonságait.', show: sor('blue', '1', 'négyzet ⊂ téglalap, rombusz ⊂ paralelogramma ⊂ trapéz;   rombusz ⊂ deltoid') },
      { say: 'A trapéz középvonala az alapok átlaga. A húrtrapézban vágd le a derékszögű háromszöget, és jöhet a Pitagorasz-tétel.',
        show: sor('purple', '2', `k = ${tort('a + c', '2')}      húrtrapéz: ${N('m')} + (${tort('a − c', '2')})${'<sup>2</sup>'} = ${N('b')}`) },
      { say: 'A paralelogramma átlói felezik egymást, a téglalapé egyenlők is, a deltoidé és a rombuszé merőlegesek. Ott a terület e-szer f per 2.',
        show: sor('green', '3', `felezik · egyenlők · merőlegesek      deltoid, rombusz: T = ${tort('e · f', '2')}`) },
      { say: 'Az n-szög belső szögeinek összege n mínusz 2-szer 180, a külsőké mindig 360, az átlók száma n-szer n mínusz 3 per 2.',
        show: sor('amber', '4', `(n − 2) · 180°      külső: 360°      átlók: ${tort('n(n − 3)', '2')}`) },
      { say: 'A szabályos sokszögnél a külső szög 360 per n. A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny(`szabályos n-szög: külső szög = ${tort('360°', 'n')}   Jöhetnek a feladatok! 💪`) },
    ] },
  ],
};
