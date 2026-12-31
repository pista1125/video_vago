// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.2 Pontok, felezőpont, osztópont, távolság · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/02-pontok-tavolsag (theory.tsx, examples.tsx, EMELT részek); weboldal-kulcs: e-pontok-tavolsag.
// A pont–egyenes távolsághoz az egyenes normálvektoros egyenlete kell: ezt a 13.3 tanítja, itt csak rövid emlékeztető van.
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16. Ábrák: ../abrak132.js, ../../koordgeo.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const { telj, ELL, GR, AV, V, kk, pt, sik, kocka, G } = require('../abrak132');
const { vet } = require('../../01_vektorok/abrak131');

const szak = (a, b, o) => ({ t: 'szak', a, b, ...o });
const pont = (p, d, o) => ({ t: 'pont', p, nev: p, koord: true, d, ...o });
const nev = (p, d, o) => ({ t: 'pont', p, nev: p, d, ...o });

// 3. osztópont helyvektorokkal (AH : HB = 2 : 3)
const F3 = sik({ x: [-0.9, 7.2], y: [-0.8, 5.4], W: 600, P: { O: [0, 0], A: [1, 4.5], B: [6, 2], H: [3, 3.5] } }, [
  { t: 'vektor', a: 'O', b: 'A', nev: 'a' }, { t: 'vektor', a: 'O', b: 'B', nev: 'b', szin: 'red', masik: true }, szak('A', 'B', { szin: 'szurke', w: 5 }),
  { t: 'vektor', k: 'ah', r: true, a: 'A', b: 'H', szin: 'green' }, { t: 'tx', k: 'ar', r: true, p: [2, 4], s: 'm', d: [10, -28], szin: 'green', m: 40 }, { t: 'tx', k: 'ar', r: true, p: [4.5, 2.75], s: 'n', d: [10, -28], szin: 'szurke', m: 40 },
  { t: 'vektor', k: 'h', r: true, a: 'O', b: 'H', nev: 'h', szin: 'purple' }, nev('O', 'lb'), nev('A', 'f'), nev('B', 'j'), nev('H', 'f', { k: 'h', r: true, szin: 'purple' })]);
// 4. 2 : 3
const F4 = G.koord({ x: [-5, 7], y: [-5, 7], W: 500, szam: 2, kihagyY: [2, 6], P: { A: [-4, 6], B: [6, -4], H: [0, 2] } }, [
  szak('A', 'B', { szin: 'szurke', w: 6 }), ...[1, 2, 3, 4].map((i) => ({ t: 'pont', k: 'o', r: true, p: [-4 + 2 * i, 6 - 2 * i], nev: '', szin: 'szurke', pr: 7 })),
  { t: 'vektor', k: 'h', r: true, a: 'A', b: 'H', szin: 'green' }, { t: 'vektor', k: 'b', r: true, a: 'H', b: 'B' }, pont('H', 'j', { k: 'h', r: true, szin: 'purple', pr: 11 }), pont('A', 'j'), pont('B', 'l')]);
// 5. külső osztópont
const F5 = G.koord({ x: [-5, 6], y: [-2, 4], W: 600, P: { A: [-3, -1], B: [1, 1], H: [3, 2] } }, [
  { t: 'egyenes', a: 'A', b: 'B', szin: 'szurke', w: 3 }, szak('A', 'B', { w: 7 }), { t: 'vektor', k: 'h', r: true, a: 'A', b: 'H', szin: 'green' },
  { t: 'vonas', k: 'h', r: true, a: 'B', b: 'H' }, pont('H', 310, { k: 'h', r: true, szin: 'purple' }), pont('A', 300), pont('B', 130)]);
// 6. súlypont
const F6 = sik({ x: [-0.8, 7.8], y: [-0.8, 5.6], W: 600, P: { A: [1, 4.8], B: [0, 0], C: [7, 0.6], F: [3.5, 0.3], S: [2.667, 1.8] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue', op: 0.3 }, szak('A', 'F', { k: 'f', r: true, szin: 'red', w: 6 }), { t: 'vonas', k: 'f', r: true, a: 'B', b: 'F' }, { t: 'vonas', k: 'f', r: true, a: 'F', b: 'C' }, nev('F', 'l', { k: 'f', r: true, szin: 'red' }),
  szak('B', [4, 2.7], { k: 'm', r: true, szin: 'szurke', w: 4 }), szak('C', [0.5, 2.4], { k: 'm', r: true, szin: 'szurke', w: 4 }),
  nev('S', 75, { k: 's', r: true, szin: 'purple', pr: 11, dd: 42 }), { t: 'tx', k: 's', r: true, p: [1.83, 3.3], s: '2', d: [24, 0], szin: 'red', m: 38 }, { t: 'tx', k: 's', r: true, p: [3.08, 1.05], s: '1', d: [24, 0], szin: 'red', m: 38 },
  nev('A', 'f'), nev('B', 'lb'), nev('C', 'lj')]);
// 7. a távolságképlet: vetítés a normálvektorra
const T7 = [5, 2.25], P7 = [5 - 0.65, 2.25 + 2.6], Q7 = [1, 1.25];
const F7 = sik({ x: [-0.6, 7.6], y: [0, 5.6], W: 600, P: { Q: Q7, T: T7, P: P7 } }, [
  szak([-0.4, 0.9], [7.4, 2.85], { w: 6 }), { t: 'tx', p: [7, 2.75], s: 'e', szin: 'blue', d: [0, -30], m: 42 }, { t: 'vektor', k: 'n', r: true, a: 'Q', v: [-0.5, 2], nev: 'n', szin: 'green' },
  { t: 'vektor', k: 'qp', r: true, a: 'Q', b: 'P', szin: 'purple' }, szak('P', 'T', { k: 'd', r: true, szin: 'red', w: 7 }), { t: 'derek', k: 'd', r: true, c: 'T', a: 'P', b: 'Q', m: 26 }, { t: 'tx', k: 'd', r: true, p: G.kozep(P7, T7), s: 'd', szin: 'red', d: [26, 0], m: 42 },
  nev('T', 'l', { k: 'd', r: true, szin: 'red' }), nev('Q', 'l', { k: 'q', r: true }), nev('P', 'f')]);
// 8. példa: 3x − 4y + 15 = 0 és P(6; 2)
const F8 = G.koord({ x: [-6, 9], y: [-1, 8], W: 620, szam: 2, P: { P: [6, 2], T: [3, 6] } }, [
  { t: 'egyenes', n: [3, -4, -15], nev: 'e', nx: -2, nd: [-10, -30], w: 6 }, { t: 'vektor', k: 'n', r: true, a: [-1, 3], v: [3, -4], nev: 'n', szin: 'green' },
  szak('P', 'T', { k: 'd', r: true, szin: 'red', w: 7 }), { t: 'derek', k: 'd', r: true, c: 'T', a: 'P', b: [-1, 3], m: 24 }, { t: 'tx', k: 'd', r: true, p: [4.5, 4], s: '5', szin: 'red', d: [24, -12], m: 40 }, nev('T', 'fb', { k: 'd', r: true, szin: 'red' }), pont('P', 'l')]);
// 9. fejtörő: távvezeték
const F9 = G.koord({ x: [-1, 10], y: [-1, 7], W: 600, kihagyY: [6], kihagyX: [8], P: { A: [0, 6], B: [8, 0], H: [8, 5], T: [5.6, 1.8] } }, [
  szak('A', 'B', { szin: 'ink', w: 7 }), szak('H', 'B', { k: 'o', r: true, szin: 'szurke', szagg: '10 9', w: 4 }), { t: 'tx', k: 'o', r: true, p: [8, 2.5], s: '5', szin: 'szurke', d: [20, 0], m: 36 },
  szak('H', 'T', { k: 'd', r: true, szin: 'red', w: 7 }), { t: 'derek', k: 'd', r: true, c: 'T', a: 'H', b: 'A', m: 22 }, { t: 'tx', k: 'd', r: true, p: [6.8, 3.4], s: '4', szin: 'red', d: [-20, -16], m: 40 },
  pont('A', 25), nev('B', 'lj'), pont('H', 'f')]);
// 10. párhuzamos egyenesek
const F10 = G.koord({ x: [-5, 6], y: [-4, 5], W: 560, szam: 2, P: { P: [3, 0], T: [0.6, -1.8] } }, [
  { t: 'egyenes', n: [4, 3, 12], nev: 'e₁', ny: 4, nd: [34, 0], w: 6 }, { t: 'egyenes', n: [4, 3, -3], nev: 'e₂', ny: 4, nd: [-36, 4], w: 6, szin: 'purple' },
  szak('P', 'T', { k: 'd', r: true, szin: 'red', w: 7 }), { t: 'derek', k: 'd', r: true, c: 'T', a: 'P', b: [-3, 3], m: 22 }, { t: 'tx', k: 'd', r: true, p: [1.8, -0.9], s: '3', szin: 'red', d: [14, 26], m: 40 }, { t: 'pont', k: 'd', r: true, p: 'P', nev: 'P', d: 'fj' }]);
// 11. a háromszög magassága
const F11 = G.koord({ x: [-6, 7], y: [-2, 7], W: 600, szam: 2, P: { A: [-2, -1], B: [6, 5], C: [-4, 5], T: [-0.4, 0.2] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue', op: 0.3 }, szak('A', 'B', { k: 'ab', r: true, w: 8 }), { t: 'tx', k: 'ab', r: true, p: [2, 2], s: '10', szin: 'blue', d: [26, 20], m: 38 },
  szak('C', 'T', { k: 'm', r: true, szin: 'red', w: 7 }), { t: 'derek', k: 'm', r: true, c: 'T', a: 'C', b: 'B', m: 22 }, { t: 'tx', k: 'm', r: true, p: [-2.2, 2.6], s: '6', szin: 'red', d: [22, -10], m: 40 }, pont('A', 250), pont('B', 'f'), pont('C', 'f')]);
// 12. területképlet elforgatással
const F12 = G.koord({ x: [-3, 7], y: [-1, 7], W: 580, szam: 2, P: { O: [0, 0], U: [5, 1], V: [2, 4], W: [-1, 5] } }, [
  { t: 'sokszog', p: ['O', 'U', 'V'], fill: 'sarga', szin: 'szurke', op: 0.5 }, { t: 'vektor', a: 'O', b: 'U' }, { t: 'vektor', a: 'O', b: 'V', szin: 'red' },
  { t: 'vektor', k: 'w', r: true, a: 'O', b: 'W', szin: 'green' }, { t: 'derek', k: 'w', r: true, c: 'O', a: 'U', b: 'W', m: 24 }, { t: 'tx', k: 'w', r: true, p: 'W', s: 'u’(−1; 5)', szin: 'green', d: [-44, -26], m: 34 },
  { t: 'tx', p: 'U', s: 'u(5; 1)', szin: 'blue', d: [30, 28], m: 34 }, { t: 'tx', p: 'V', s: 'v(2; 4)', szin: 'red', d: [42, -26], m: 34 }]);
// 13. kocka
const M13 = vet([2, 0, 0]);
const F13 = kocka([szak(M13, 'G', { k: 'd', r: true, szin: 'red', w: 7 }), { t: 'pont', p: M13, nev: 'M', d: 'l', szin: 'red', m: 36 }], 4, 520);
// 15. most te jössz
const F15 = G.koord({ x: [-5, 7], y: [-3, 6], W: 600, szam: 2, kihagyY: [4], P: { A: [-3, -2], B: [5, 4], C: [-2, 5], H: [3, 2.5], T: [1, 1] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue', op: 0.3 }, pont('H', 'lj', { k: 'h', r: true, szin: 'purple' }),
  szak('C', 'T', { k: 'm', r: true, szin: 'red', w: 7 }), { t: 'derek', k: 'm', r: true, c: 'T', a: 'C', b: 'B', m: 22 }, { t: 'tx', k: 'm', r: true, p: [-0.5, 3], s: '5', szin: 'red', d: [24, -8], m: 40 }, nev('A', 'b'), nev('B', 'f'), nev('C', 'f')]);

const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

module.exports = {
  id: 'erettsegi_13_2_emelt_pontok_tavolsag',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'Osztópont, pont és egyenes távolsága, terület',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az emelt szinten nemcsak két pont, hanem egy pont és egy egyenes távolsága is kell. Ma ezt tanuljuk meg.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy távvezeték a 0; 6 és a 8; 0 pontban álló oszlop között halad. A házadat a 8; 5 pontba terveznéd. Egy egység 10 méter.',
      show: [{ t: 'emojik', e: ['🏠', '⚡'], at: 0.1 }, { t: 'iras', text: 'A(0; 6),  B(8; 0),  ház: (8; 5)', at: 0.55 }] },
    { say: 'A szabály szerint a háznak legalább 45 méterre kell lennie a vezetéktől. A közelebbi oszlop 50 méterre van. Akkor építkezhetsz?',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Ma ezekről lesz szó: osztópont tetszőleges arányban, pont és egyenes távolsága, a háromszög területe koordinátákkal, és egy kis térgeometria.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Osztópont m : n arányban', szo: 'osztópont' },
        { html: 'Pont és egyenes távolsága', szo: 'egyenes' },
        { html: 'Terület koordinátákkal', szo: 'területe' },
        { html: 'Pontok a térben', szo: 'térgeometria' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.2', title: 'Osztópont, pont és egyenes távolsága, terület', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Önálló kérdésként ritkán jön: a 13 emelt szintű feladatsorból 2-ben volt ilyen részfeladat. Eszközként viszont a koordinátageometria szinte minden feladatában ott lehet.', show: kiemelt('purple', 'Inkább eszköz, mint önálló feladat', 'A 2020–2026-os 13 emelt szintű feladatsorból 2-ben volt közvetlen kérdés.') },
      { say: 'A pont és egyenes távolsága kell a magassághoz, a területhez, és ahhoz is, hogy egy egyenes érinti-e a kört.', show: sor('blue', '1', 'pont–egyenes távolság: magasság, terület, kör érintője') },
      { say: 'Az osztópont segít, ha egy szakaszt nem felezni, hanem adott arányban osztani kell.', show: sor('green', '2', 'osztópont: szakasz adott arányú felosztása') },
      { say: 'Térben ugyanezek a képletek működnek, csak eggyel több koordinátával.', show: sor('amber', '3', 'térben: három koordináta, ugyanazok a képletek') },
      { say: 'Ha a középszintű videót még nem láttad, azzal kezdd! A távolságot és a felezőpontot itt már ismertnek veszem.', show: jegyzet('Előzmény: a 13.2-es középszintű tananyagvideó') },
    ] },
    // 3
    { kicker: 'Osztópont', title: 'Osztópont tetszőleges arányban', steps: [
      { say: 'A H pont az AB szakaszt m az n-hez arányban osztja: az AH m rész, a HB n rész. Hol van a H?',
        show: [GR('o', F3, 'az A és a B pont helyvektora az O origóból'), cs('o', { mutat: ['ar'] }), sor('blue', '1', 'AH : HB = m : n')] },
      { say: 'A teljes szakasz m plusz n rész, ebből A-tól m részt kell megtenned.', show: [cs('o', { mutat: ['ah'] }), sor('green', '2', `${AV('AH')} = ${tort('m', 'm + n')} · ${AV('AB')} = ${tort('m', 'm + n')}(${V('b')} − ${V('a')})`)] },
      { say: 'A H helyvektora tehát a plusz ennyi. Közös nevezőre hozva a-ból n rész marad, b-ből m rész.', show: [cs('o', { mutat: ['h'] }), sor('purple', '3', `${V('h')} = ${V('a')} + ${tort('m', 'm + n')}(${V('b')} − ${V('a')}) = ${tort(`n${V('a')} + m${V('b')}`, 'm + n')}`)] },
      { say: 'Figyeld meg, hogy a szorzók keresztben állnak: az A az n-et kapja, a B az m-et. Amelyik végponthoz közelebb vagy, az számít többet.',
        show: telj(kiemelt('purple', 'Osztópont: keresztbe súlyozott átlag', `AH : HB = m : n     ⟶     H = ${tort('n · A + m · B', 'm + n')}`)) },
    ] },
    // 4
    { kicker: 'Osztópont', title: 'Példa: kettő a háromhoz arány', steps: [
      { say: 'Legyen A mínusz 4; 6, B 6; mínusz 4, és az AH a HB-hez úgy aránylik, mint 2 a 3-hoz. Ez összesen 5 rész.',
        show: [GR('p', F4, 'az A(−4; 6) és a B(6; −4) végpontú szakasz', 500), cs('p', { mutat: ['o'] }), sor('blue', '1', 'AH : HB = 2 : 3   ⟶   5 rész')] },
      { say: 'Keresztbe súlyozva az A 3-as, a B 2-es szorzót kap. Az x: mínusz 12 plusz 12, az nulla. Az y: 18 mínusz 8 az 10, osztva 5-tel 2.',
        show: [cs('p', { mutat: ['h'] }), sor('purple', '2', `H = ${kk(tort('3 · (−4) + 2 · 6', 5), tort('3 · 6 + 2 · (−4)', 5))}`)] },
      { say: 'A H a 0; 2 pont.', show: valasz(`<b>${pt('H', 0, 2)}</b>`) },
      { say: 'Ellenőrzés: az AH vektor 4; mínusz 4, a HB vektor 6; mínusz 6. Az arányuk 4 a 6-hoz, vagyis 2 a 3-hoz.', show: [cs('p', { mutat: ['b'] }), ELL(`${AV('AH')} = ${kk(4, -4)},   ${AV('HB')} = ${kk(6, -6)}`)] },
      { say: 'Ha felcseréled a szorzókat, a másik osztópontot kapod, a 2; 0-t. Az a B-hez van közelebb! Mindig nézd meg az ábrán, jó oldalon vagy-e.',
        show: telj(jegyzet(`Felcserélt szorzókkal ${kk(2, 0)} jönne ki: az a 3 : 2 arányú pont!`)) },
    ] },
    // 5
    { kicker: 'Osztópont', title: 'Osztópont a szakaszon kívül', steps: [
      { say: 'Előfordul, hogy a keresett pont az egyenesen van, de a szakaszon kívül. Az A mínusz 3; mínusz 1, a B 1; 1. Keresd a H-t a B-n túl úgy, hogy az AH háromszorosa legyen a BH-nak!',
        show: [GR('k', F5, 'az A(−3; −1) és a B(1; 1) pont egyenese'), sor('blue', '1', 'AH : BH = 3 : 1,   a H a B-n túl van')] },
      { say: 'Ne képletet keress, hanem gondolkodj részekben! Ha a BH 1 rész, az AH 3 rész, akkor az AB 2 rész.', show: sor('blue', '2', 'BH: 1 rész,   AH: 3 rész   ⟶   AB: 2 rész') },
      { say: 'Az AB vektor 4; 2, ennek a fele egy rész: 2; 1. A B-ből ennyit lépj tovább: 3; 2.', show: [cs('k', { mutat: ['h'] }), sor('purple', '3', `H = B + ${tort(1, 2)}${AV('AB')} = ${kk('1 + 2', '1 + 1')} = <b>${kk(3, 2)}</b>`)] },
      { say: 'Ellenőrzés: az AH vektor 6; 3, a BH vektor 2; 1. Tényleg háromszoros.', show: ELL(`${AV('AH')} = ${kk(6, 3)} = 3 · ${kk(2, 1)} = 3 · ${AV('BH')}`) },
      { say: 'Ezért figyelj a szövegre: a szakasz pontját kérik, vagy az egyenesét? Az egyenesen két ilyen pont is lehet!', show: telj(jegyzet('„a <b>szakasz</b> pontja”: 1 megoldás       „az <b>egyenes</b> pontja”: 2 megoldás')) },
    ] },
    // 6
    { kicker: 'Bizonyítás', title: 'Miért a csúcsok átlaga a súlypont?', steps: [
      { say: 'Középszinten elhittük, hogy a súlypont a három csúcs átlaga. Most bizonyítsuk is be! A BC oldal felezőpontja F, a helyvektora b plusz c per 2.',
        show: [GR('s', F6, 'az ABC háromszög'), cs('s', { mutat: ['f'] }), sor('red', '1', `${V('f')} = ${tort(`${V('b')} + ${V('c')}`, 2)}`)] },
      { say: 'Legyen S az AF súlyvonal azon pontja, amelyik a csúcstól mérve 2 az 1-hez arányban osztja. Az osztópont képletével az A 1-es, az F 2-es szorzót kap.',
        show: [cs('s', { mutat: ['s'] }), sor('purple', '2', `${V('s')} = ${tort(`${V('a')} + 2${V('f')}`, 3)}`)] },
      { say: 'Írd be az f-et: a 2-vel való osztás kiesik, és marad a plusz b plusz c per 3.', show: sor('purple', '3', `${V('s')} = ${tort(`${V('a')} + ${V('b')} + ${V('c')}`, 3)}`) },
      { say: 'És most jön a lényeg: ebben a kifejezésben a három csúcs egyforma szerepet játszik. Ha a B vagy a C csúcsból indulsz, ugyanezt a pontot kapod. Tehát mindhárom súlyvonal átmegy az S ponton.',
        show: [cs('s', { mutat: ['m'] }), telj(eredmeny('A három súlyvonal egy pontban metszi egymást. ∎'))] },
    ] },
    // 7
    { kicker: 'Pont és egyenes', title: 'Honnan jön a távolságképlet?', steps: [
      { say: 'Milyen messze van a P pont az e egyenestől? A távolság mindig a merőleges szakasz hossza. Kell hozzá az egyenes normálvektora, vagyis egy rá merőleges vektor.',
        show: [GR('d', F7, 'az e egyenes és a rajta kívül lévő P pont'), cs('d', { mutat: ['d'] }), sor('red', '1', 'd = a merőleges szakasz hossza')] },
      { say: 'Ha az egyenes egyenlete A x plusz B y plusz C egyenlő nulla, akkor a normálvektor egyszerűen A; B. Ezt az egyenes egyenletéről szóló, 13.3-as videóban részletesen megtanulod.',
        show: [cs('d', { mutat: ['n', 'q'] }), sor('green', '2', `e: Ax + By + C = 0   ⟶   ${V('n')}${kk('A', 'B')}`)] },
      { say: 'Vegyél fel egy tetszőleges Q pontot az egyenesen! A QP vektornak az n irányába eső része éppen d hosszú. Ezt a skaláris szorzat adja meg, az n hosszával osztva.',
        show: [cs('d', { mutat: ['qp'] }), sor('purple', '3', `d = ${tort(`|${AV('QP')} · ${V('n')}|`, `|${V('n')}|`)}`)] },
      { say: 'Bontsd ki koordinátákkal! A számlálóban A szer x0 plusz B szer y0 marad, mínusz a Q pontból jövő tag. Mivel a Q rajta van az egyenesen, az utóbbi éppen plusz C.',
        show: telj(sor('blue', '4', `${AV('QP')} · ${V('n')} = Ax₀ + By₀ − (Ax₁ + By₁) = Ax₀ + By₀ + C,      mert   Ax₁ + By₁ = −C`)) },
      { say: 'És készen is van a képlet.', show: telj(kiemelt('purple', 'Pont és egyenes távolsága', `d = ${tort('|Ax₀ + By₀ + C|', '√(A² + B²)')}`)) },
    ] },
    // 8
    { kicker: 'Pont és egyenes', title: 'Recept: nullára rendez, beír, eloszt', steps: [
      { say: 'Példa: a P 6; 2 pont, az egyenes 3x mínusz 4y egyenlő mínusz 15. Az első lépés: rendezd nullára! Hozzáadok 15-öt: 3x mínusz 4y plusz 15 egyenlő nulla.',
        show: [GR('r', F8, 'az e egyenes és a P(6; 2) pont', 600), lev('3x − 4y', '−15', '+ 15'), lev('3x − 4y + 15', '0')] },
      { say: 'A normálvektor 3; mínusz 4, a hossza 5. Ez kerül a nevezőbe.', show: [cs('r', { mutat: ['n'] }), sor('green', '1', `${V('n')}${kk(3, -4)},   |${V('n')}| = √(9 + 16) = 5`)] },
      { say: 'Írd be a pont koordinátáit! 18 mínusz 8 plusz 15 az 25, osztva 5-tel 5.', show: [cs('r', { mutat: ['d'] }), sor('purple', '2', `d = ${tort('|3 · 6 − 4 · 2 + 15|', 5)} = ${tort(25, 5)} = <b>5</b>`)] },
      { say: 'Ellenőrzés az ábrán: a merőleges talppontja 3; 6. Innen a P-ig 3; mínusz 4 a vektor, és ennek a hossza tényleg 5.', show: ELL(`T${kk(3, 6)},   ${AV('TP')} = ${kk(3, -4)}`) },
      { say: 'Két csapda van. Az egyenletet előbb nullára kell rendezni, mert a C előjele számít. És a nevezőben az egyenes együtthatói állnak, nem a pont koordinátái!',
        show: telj(jegyzet('3x − 4y = −15 ⟶ C = <b>+15</b>!       Nevező: √(A² + B²), nem √(x₀² + y₀²)!')) },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a távvezeték', steps: [
      { say: 'És itt a videó eleji kérdés! A közelebbi oszlop 5 egységre, vagyis 50 méterre van a háztól. De a vezeték közelebb is mehet!',
        show: [GR('v', F9, 'a távvezeték a két oszlop között, és a ház a (8; 5) pontban'), cs('v', { mutat: ['o'] }), sor('amber', '1', 'ház – oszlop: 5 egység = 50 m')] },
      { say: 'Írd fel a vezeték egyenesét! A két oszlopon átmenő egyenes 3x plusz 4y egyenlő 24. Az A-ra 24, a B-re is 24, tehát jó.', show: sor('blue', '2', '3x + 4y − 24 = 0') },
      { say: 'A ház távolsága: 24 plusz 20 mínusz 24, az 20, osztva 5-tel 4. Ez csak 40 méter!', show: [cs('v', { mutat: ['d'] }), sor('red', '3', `d = ${tort('|3 · 8 + 4 · 5 − 24|', 5)} = ${tort(20, 5)} = 4`)] },
      { say: 'Tehát ide nem építkezhetsz: a vezeték 40 méterre van, és 45 kellene.', show: valasz('40 m &lt; 45 m   ⟶   <b>nem</b>') },
      { say: 'Egy dolgot még ellenőrizni kell: a merőleges talppontja az 5,6; 1,8 pont, ez a két oszlop közé esik. Ha kívül esne, akkor a közelebbi végpont távolsága számítana.',
        show: telj(jegyzet(`A talppont ${kk(5.6, 1.8)} a szakaszon van. Ha nem ott lenne, a közelebbi végpont számítana!`)) },
    ] },
    // 10
    { kicker: 'Párhuzamosok', title: 'Két párhuzamos egyenes távolsága', steps: [
      { say: 'Az első egyenes 4x plusz 3y egyenlő 12, a második 8x plusz 6y egyenlő mínusz 6. Párhuzamosak, mert a normálvektoraik egymás számszorosai.',
        show: [GR('p', F10, 'két párhuzamos egyenes', 560), sor('blue', '1', '4x + 3y − 12 = 0,\n8x + 6y + 6 = 0')] },
      { say: 'Oszd el a másodikat 2-vel, hogy az x és az y együtthatója megegyezzen! 4x plusz 3y plusz 3 egyenlő nulla.', show: [lev('8x + 6y + 6', '0', ': 2'), lev('4x + 3y + 3', '0')] },
      { say: 'Most válassz egy kényelmes pontot az elsőn: a 3; 0-t. Ennek a távolsága a másodiktól 12 plusz 3, osztva 5-tel, vagyis 3.', show: [cs('p', { mutat: ['d'] }), sor('red', '2', `d = ${tort('|4 · 3 + 3 · 0 + 3|', 5)} = ${tort(15, 5)} = <b>3</b>`)] },
      { say: 'Vagy rögtön: a két konstans különbsége osztva a normálvektor hosszával. Mínusz 12 és 3 különbsége 15, osztva 5-tel 3.',
        show: telj(kiemelt('blue', 'Párhuzamos egyenesek távolsága', `d = ${tort('|C₁ − C₂|', '√(A² + B²)')}     csak azonos A-val és B-vel!`)) },
      { say: 'Ha elfelejted a 2-vel való osztást, a mínusz 12 és a plusz 6 különbségével rossz eredményt kapsz!', show: telj(jegyzet('Előbb hozd azonos együtthatókra a két egyenletet!')) },
    ] },
    // 11
    { kicker: 'Terület', title: 'A háromszög magassága és területe', steps: [
      { say: 'Az A mínusz 2; mínusz 1, B 6; 5, C mínusz 4; 5 háromszög területe a kérdés. Az AB oldal vektora 8; 6, a hossza 10.',
        show: [GR('t', F11, 'az A(−2; −1), B(6; 5), C(−4; 5) háromszög'), cs('t', { mutat: ['ab'] }), sor('blue', '1', `${AV('AB')} = ${kk(8, 6)},   AB = 10`)] },
      { say: 'Az AB egyenes irányvektora egyszerűsítve 4; 3, a normálvektora 3; mínusz 4. Az egyenlet jobb oldalára az A pont koordinátáit írom: 3-szor mínusz 2, mínusz 4-szer mínusz 1, az mínusz 2.',
        show: [sor('green', '2', `${V('n')}${kk(3, -4)},   az ${pt('A', -2, -1)} rajta van`), lev('3x − 4y', jh('3 · (−2) − 4 · (−1)')), lev('3x − 4y', '−2', '+ 2')] },
      { say: 'Nullára rendezem: hozzáadok 2-t. 3x mínusz 4y plusz 2 egyenlő nulla.',
        show: lev('3x − 4y + 2', '0') },
      { say: 'A C távolsága ettől az egyenestől a magasság: mínusz 12 mínusz 20 plusz 2, az mínusz 30, abszolút értékben 30, osztva 5-tel 6.',
        show: [cs('t', { mutat: ['m'] }), sor('red', '3', `m = ${tort('|3 · (−4) − 4 · 5 + 2|', 5)} = ${tort(30, 5)} = 6`)] },
      { say: 'A terület 10-szer 6 fele, vagyis 30.', show: valasz(`T = ${tort('10 · 6', 2)} = <b>30</b>`) },
      { say: 'Ellenőrzés a legegyszerűbb úton: a BC oldal vízszintes, 10 hosszú, és az A pont 6-tal van alatta. Ez is 30. Mindig nézd meg, van-e ilyen könnyű oldal!',
        show: telj(ELL(`a BC vízszintes, hossza 10, a hozzá tartozó magasság 5 − (−1) = 6;   ${tort('10 · 6', 2)} = 30`)) },
    ] },
    // 12
    { kicker: 'Terület', title: 'Terület egyetlen sorban', steps: [
      { say: 'Van gyorsabb út is. Induljon ki egy csúcsból két vektor, az u és a v. A háromszög területe a két oldal és a közbezárt szög szinuszának szorzata, osztva 2-vel.',
        show: [GR('d', F12, 'az u(5; 1) és a v(2; 4) vektor által kifeszített háromszög', 580), sor('blue', '1', `2T = |${V('u')}| · |${V('v')}| · sin γ`)] },
      { say: 'Forgasd el az u-t 90 fokkal! Csere és előjelváltás: mínusz u2; u1. Itt mínusz 1; 5. A v-vel bezárt szögének a koszinusza éppen a szinusz gamma.',
        show: [cs('d', { mutat: ['w'] }), sor('green', '2', `${V('u')}’ = ${kk('−u₂', 'u₁')},   cos(90° − γ) = sin γ`)] },
      { say: 'Ezért a 2T az elforgatott u és a v skaláris szorzata: u1 v2 mínusz u2 v1. Itt 5-ször 4 mínusz 1-szer 2, az 18, a terület 9.',
        show: sor('purple', '3', `T = ${tort('|5 · 4 − 1 · 2|', 2)} = ${tort(18, 2)} = <b>9</b>`) },
      { say: 'Ez a képlet a legjobb ellenőrzés. Ha pedig a számláló nulla, akkor a három pont egy egyenesen van.',
        show: telj(kiemelt('purple', 'A háromszög területe', `T = ${tort('|u₁v₂ − u₂v₁|', 2)}          T = 0   ⟺   a három pont egy egyenesen van`)) },
    ] },
    // 13
    { kicker: 'Térben', title: 'Három koordinátával is működik', steps: [
      { say: 'Egy kocka éle 4 egység. Az M az AB él felezőpontja. Milyen messze van a G csúcstól? Tedd az A csúcsot az origóba, a tengelyek menjenek az élek mentén!',
        show: [GR('k', F13, 'a 4 egység élű ABCDEFGH kocka, az AB él M felezőpontjával', 520), sor('blue', '1', `${pt('A', 0, 0, 0)},   ${pt('B', 4, 0, 0)}`)] },
      { say: 'Az M a 2; 0; 0 pont, a G a 4; 4; 4.', show: sor('blue', '2', `${pt('M', 2, 0, 0)},   ${pt('G', 4, 4, 4)}`) },
      { say: 'A különbségek 2, 4 és 4. Gyök 4 plusz 16 plusz 16, vagyis gyök 36, az 6.', show: [cs('k', { mutat: ['d'] }), sor('red', '3', 'MG = √(2² + 4² + 4²) = √36 = <b>6</b>')] },
      { say: 'Az MG felezőpontja is átlag, koordinátánként: 3; 2; 2.', show: sor('purple', '4', `MG felezőpontja: ${kk(3, 2, 2)}`) },
      { say: 'Így egy térgeometriai feladatból egyszerű számolás lesz, térlátás nélkül.', show: telj(kiemelt('blue', 'Távolság a térben', 'd = √((b₁ − a₁)² + (b₂ − a₂)² + (b₃ − a₃)²)')) },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az ABC háromszög csúcsai A mínusz 3; mínusz 2, B 5; 4, C mínusz 2; 5. a) Hol van az AB oldalon az a H pont, amelyre AH a HB-hez úgy aránylik, mint 3 az 1-hez? b) Mekkora a C-hez tartozó magasság? c) Mekkora a háromszög területe? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `${pt('A', -3, -2)},   ${pt('B', 5, 4)},   ${pt('C', -2, 5)}\na)  H az AB oldalon van, AH : HB = 3 : 1.   H = ?\nb)  A C csúcshoz tartozó magasság:   m = ?\nc)  T = ?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Megoldás: osztópont, magasság, terület', steps: [
      { say: 'Négy rész van, a H a B-hez van közelebb, tehát a B kap 3-as szorzót. Mínusz 3 plusz 15 az 12, osztva 4-gyel 3. Mínusz 2 plusz 12 az 10, osztva 4-gyel 2,5.',
        show: [GR('m', F15, 'az A(−3; −2), B(5; 4), C(−2; 5) háromszög'), cs('m', { mutat: ['h'] }), sor('purple', 'a', `H = ${kk(tort('−3 + 3 · 5', 4), tort('−2 + 3 · 4', 4))} = <b>${kk(3, 2.5)}</b>`)] },
      { say: 'Az AB vektor 8; 6, a normálvektor 3; mínusz 4. Az A pontot beírva: 3-szor mínusz 3, mínusz 4-szer mínusz 2, az mínusz 1. Nullára rendezve: 3x mínusz 4y plusz 1 egyenlő nulla.',
        show: [lev('3x − 4y', jh('3 · (−3) − 4 · (−2)')), lev('3x − 4y', '−1', '+ 1'), lev('3x − 4y + 1', '0')] },
      { say: 'A C távolsága: mínusz 6 mínusz 20 plusz 1, az mínusz 25, abszolút értékben 25, osztva 5-tel 5.', show: [cs('m', { mutat: ['m'] }), sor('red', 'b', `m = ${tort('|3 · (−2) − 4 · 5 + 1|', 5)} = <b>5</b>`)] },
      { say: 'Az AB hossza 10, így a terület 25.', show: sor('blue', 'c', `T = ${tort('10 · 5', 2)} = <b>25</b>`) },
      { say: 'Ellenőrzés az egysoros képlettel: 8-szor 7 mínusz 6-szor 1, az 50, a fele 25.', show: telj(ELL(`${AV('AB')} = ${kk(8, 6)},   ${AV('AC')} = ${kk(1, 7)}:      ${tort('|8 · 7 − 6 · 1|', 2)} = 25`)) },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az osztópont keresztbe súlyozott átlag: a közelebbi végpont kapja a nagyobb szorzót.', show: sor('purple', '1', `AH : HB = m : n   ⟶   H = ${tort('nA + mB', 'm + n')}`) },
      { say: 'A pont és egyenes távolságánál rendezz nullára, írd be a pontot, és ossz a normálvektor hosszával.', show: sor('red', '2', `d = ${tort('|Ax₀ + By₀ + C|', '√(A² + B²)')}`) },
      { say: 'Párhuzamos egyeneseknél előbb azonos együtthatók kellenek.', show: sor('blue', '3', `párhuzamosok: ${tort('|C₁ − C₂|', '√(A² + B²)')},   azonos A és B mellett`) },
      { say: 'A háromszög területe egy sorban is megvan, ez a leggyorsabb ellenőrzés.', show: sor('green', '4', `T = ${tort('|u₁v₂ − u₂v₁|', 2)}`) },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Rendezz nullára, írd be, oszd el! 💪') },
    ] },
  ],
};
