// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.1 Vektorok, műveletek, skaláris szorzat · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű részfeladat: 2020. máj. 7. b) (2 p), a pontozás a javítási-értékelési útmutatóból; hat saját, emelt szintű
// gyakorló feladat (egységvektorok szöge, szakaszarány háromszögben, kocka térbeli pontokból, pont és testátló távolsága, merőleges átlójú négyszög,
// Euler-egyenes) és házi kihívás. Az emelt tananyag példáit nem ismétli.
// Már más videóban szerepel (csak visszautalás): 2020. máj. 7. c) – 8.4 E, 7. a) – 12.3 E. A 2024. máj. 8. b) a 13.3-ban.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak131.js és ../../koordgeo.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const G = require('../../koordgeo');
const { sik, ter, kocka, kockaP, testElek, AV, V, kk, pt } = require('../abrak131');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const H = (x) => `|${V(x)}|`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const GR = (id, svg, leiras, w = 560) => G.GR(id, svg, leiras, w);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

// 1. feladat: P(−2; 0), Q(6; 0), R(0; 5), H(−1,8; 0)
const F1 = G.koord({ x: [-3, 7], y: [-1, 6], W: 600, kihagyX: [-2, -1, 6], P: { P: [-2, 0], Q: [6, 0], R: [0, 5], H: [-1.8, 0] } }, [
  { t: 'szak', a: 'P', b: 'Q', szin: 'szurke', w: 7 }, { t: 'vektor', k: 'rh', r: true, a: 'R', b: 'H', szin: 'purple' }, { t: 'szak', k: 'ph', r: true, a: 'P', b: 'H', szin: 'red', w: 11 },
  { t: 'pont', p: 'P', nev: 'P', d: 'lb', dd: 32, pr: 6 }, { t: 'pont', p: 'Q', nev: 'Q', d: 'l' }, { t: 'pont', p: 'R', nev: 'R', d: 'j' }, { t: 'pont', p: 'H', nev: 'H', d: 'lj', dd: 34, pr: 6, szin: 'red' }]);
// 2. feladat: egységvektorok, 60°
const e60 = G.polar([0, 0], 1, 60), P2 = { O: [0, 0], A: [1, 0], U: [1 + 2 * e60[0], 2 * e60[1]], W: [5 - 4 * e60[0], -4 * e60[1]] };
const F2 = sik({ x: [-0.9, 3.9], y: [-3.9, 2.2], W: 400, P: P2 }, [
  { t: 'vektor', k: 'u', r: true, a: 'O', b: 'U', nev: 'a + 2b', szin: 'purple', w: 8, m: 36, nd: [-12, 0] }, { t: 'vektor', k: 'u', r: true, a: 'O', b: 'W', nev: '5a − 4b', szin: 'green', w: 8, masik: true, m: 36 },
  { t: 'derek', k: 'd', r: true, c: 'O', a: 'U', b: 'W', m: 30 },
  { t: 'vektor', a: 'O', b: 'A', nev: 'a', nd: [34, 8] }, { t: 'vektor', a: 'O', b: e60, nev: 'b', szin: 'red' }]);
// 3. feladat: háromszög, AD : DB = 1 : 2, E az AC felezőpontja
const P3 = { A: [0, 0], B: [6, 0], C: [2.6, 4.4], D: [2, 0], E: [1.3, 2.2], P: [6 / 5 + 2 * 2.6 / 5, 2 * 4.4 / 5] };
const F3 = sik({ x: [-0.8, 6.8], y: [-0.9, 5.2], W: 580, P: P3 }, [
  { t: 'szak', a: 'B', b: 'C', szin: 'ink', w: 4 }, { t: 'szak', a: 'B', b: 'E', szin: 'green' }, { t: 'szak', a: 'C', b: 'D', szin: 'purple' },
  { t: 'vektor', a: 'A', b: 'B', nev: 'a', masik: true, nd: [40, 0] }, { t: 'vektor', a: 'A', b: 'C', nev: 'b', szin: 'red', nd: [16, -44] },
  { t: 'vektor', k: 'bp', r: true, a: 'B', b: 'P', szin: 'green', w: 10 }, { t: 'vektor', k: 'cp', r: true, a: 'C', b: 'P', szin: 'purple', w: 10 }, { t: 'vektor', k: 'ap', r: true, a: 'A', b: 'P', szin: 'amber', w: 9 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'D', nev: 'D', d: 'l' }, { t: 'pont', p: 'E', nev: 'E', d: 'b' }, { t: 'pont', p: 'P', nev: 'P', d: 35, dd: 52 }]);
// a fejtörő: szabályos ötszög
const V5 = [0, 1, 2, 3, 4].map((i) => G.polar([0, 0], 2, 90 + 72 * i));
const F5G = sik({ x: [-2.5, 2.5], y: [-2.2, 2.5], W: 520 }, [
  { t: 'sokszog', p: V5, fill: 'kek', op: 0.2, szin: 'szurke' }, ...V5.map((p, i) => ({ t: 'vektor', a: [0, 0], b: p, szin: ['blue', 'red', 'green', 'amber', 'cyan'][i] })),
  { t: 'iv', k: 'f', r: 0.7, c: [0, 0], t1: 90, t2: 162, szin: 'purple', w: 7 }, { t: 'tx', k: 'f', r: true, p: G.polar([0, 0], 1.12, 126), s: '72°', szin: 'purple', m: 38 }, { t: 'pont', p: [0, 0], nev: 'O', d: 270, dd: 36 }]);
// 4. feladat: kocka, három él az A-ból (vázlat)
const F4 = ter({ x: [-0.9, 6.7], y: [-0.9, 6.2], W: 520, P: kockaP(4) }, [...testElek,
  { t: 'vektor', a: 'A', b: 'B' }, { t: 'vektor', a: 'A', b: 'D', szin: 'red' }, { t: 'vektor', k: 'e', r: true, a: 'A', b: 'E', szin: 'green', w: 9 },
  { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'l' }, { t: 'pont', p: 'D', nev: 'C', d: 'fj' }, { t: 'pont', k: 'e', r: true, p: 'E', nev: 'E', d: 'f' }]);
// 5. feladat: az A pont és a BH testátló távolsága
const P5 = [4 * 2 / 3 + 0.5 * 4 / 3, 4 / 3 + 0.36 * 4 / 3];
const F5 = kocka([{ t: 'vektor', a: 'B', b: 'H', szin: 'purple', w: 8 }, { t: 'vektor', k: 'p', r: true, a: 'A', b: P5, szin: 'red', w: 8 }, { t: 'derek', k: 'd', r: true, c: P5, a: 'A', b: 'H', m: 24 }, { t: 'pont', k: 'p', r: true, p: P5, nev: 'P', d: 20, dd: 36 }], 4, 520, { D: 140 });
// 6. feladat: merőleges átlójú négyszög (AB = 9, BC = 6, CD = 2, DA = 7)
const P6 = { A: [-Math.sqrt(47), 0], B: [0, -Math.sqrt(34)], C: [Math.SQRT2, 0], D: [0, Math.SQRT2], O: [0, 0] };
const F6 = sik({ x: [-7.8, 2.5], y: [-6.9, 2.5], W: 560, P: P6 }, [
  { t: 'szak', a: 'B', b: 'C', szin: 'ink', w: 4 }, { t: 'szak', a: 'C', b: 'D', szin: 'ink', w: 4 }, { t: 'szak', k: 'bd', r: true, a: 'B', b: 'D', szin: 'green' }, { t: 'derek', k: 'm', r: true, c: 'O', a: 'A', b: 'B' },
  { t: 'vektor', a: 'A', b: 'B', nev: 'b', masik: true }, { t: 'vektor', a: 'A', b: 'C', nev: 'c', szin: 'purple', masik: true }, { t: 'vektor', a: 'A', b: 'D', nev: 'd', szin: 'red' },
  { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'B', nev: 'B', d: 'l' }, { t: 'pont', p: 'C', nev: 'C', d: 'j' }, { t: 'pont', p: 'D', nev: 'D', d: 'f' }]);
// 7. feladat: Euler-egyenes
const P7 = { O: [0, 0], A: G.polar([0, 0], 3, 95), B: G.polar([0, 0], 3, 205), C: G.polar([0, 0], 3, 305) };
P7.M = [0, 1].map((i) => P7.A[i] + P7.B[i] + P7.C[i]); P7.S = P7.M.map((v) => v / 3); P7.X = [0, 1].map((i) => P7.B[i] + P7.C[i]);
const F7 = sik({ x: [-3.7, 3.7], y: [-3.4, 3.7], W: 490, P: P7 }, [
  { t: 'kor', c: 'O', r: 3, szin: 'szurke', w: 3 }, { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.18, szin: 'ink' },
  { t: 'vektor', k: 'v', r: true, a: 'O', b: 'A', nev: 'a', nd: [0, 20] }, { t: 'vektor', k: 'v', r: true, a: 'O', b: 'B', nev: 'b', szin: 'red', nd: [-20, -40] }, { t: 'vektor', k: 'v', r: true, a: 'O', b: 'C', nev: 'c', szin: 'green', masik: true },
  { t: 'vektor', k: 'am', r: true, a: 'A', b: 'M', szin: 'amber' }, { t: 'szak', k: 'eu', r: true, a: 'M', b: 'O', szin: 'purple', w: 9, ki: [0.9, 0.9] },
  { t: 'pont', p: 'O', nev: 'O', d: 352, dd: 34 }, { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'B', nev: 'B', d: 'b' }, { t: 'pont', p: 'C', nev: 'C', d: 'lj' }, { t: 'pont', k: 'am', r: true, p: 'M', nev: 'M', d: 'l' }, { t: 'pont', k: 's', r: true, p: 'S', nev: 'S', d: 'l', szin: 'purple' }]);

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban

module.exports = {
  id: 'erettsegi_13_1_emelt_vektorok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'Vektorok, skaláris szorzat – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most emelt szintű vektoros feladatok jönnek: egy érettségi feladat bemelegítésnek, és hat gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy szabályos ötszög középpontjából minden csúcsba nyilat rajzolsz. Összeadod az öt vektort. Mi az eredmény? Számolni nem kell, csak egy jó ötlet!',
      show: [{ t: 'iras', text: '5 nyíl a szabályos ötszögben', at: 0.2 }, { t: 'iras', text: 'az összegük = ?', at: 0.55 }] },
    { say: 'A választ a harmadik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz skaláris szorzat, szakaszok aránya, kocka a térben, és a végén két szép bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Skaláris szorzat, szög', szo: 'skaláris' }, { html: 'Szakaszok aránya', szo: 'aránya' },
        { html: 'Kocka a térben', szo: 'kocka' }, { html: 'Két bizonyítás', szo: 'bizonyítás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.1', title: 'Vektorok, skaláris szorzat – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Bemelegítés: skaláris szorzat', steps: [
      KARTYA('Az első 2020 májusából való, 2 pontért. Adott a P mínusz 2; 0, a Q 6; 0 és az R 0; 5 pont, a H a PQ szakasz pontja. Számítsd ki a PH és az RH vektor skaláris szorzatát, ha H a mínusz 1,8; 0 pont!',
        1, 1, '2020. május · emelt, II. rész, 7. b)', 2, `A derékszögű koordináta-rendszerben adottak a ${pt('P', -2, 0)}, ${pt('Q', 6, 0)} és ${pt('R', 0, 5)} pontok, a H pedig a PQ szakasz tetszőleges pontja.\nb) Számítsa ki a ${AV('PH')} és az ${AV('RH')} vektorok skaláris szorzatát, ha ${pt('H', -1.8, 0)}.`),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: végpont mínusz kezdőpont', steps: [
      { say: 'PH: mínusz 1,8 mínusz mínusz 2, az 0,2. A második koordináta nulla.', show: [GR('f', F1, 'a P, Q, R és H pont', 600), cs('f', { mutat: ['ph'] }), sor('red', '1', `${AV('PH')} = ${kk('−1,8 − (−2)', 0)} = ${kk(0.2, 0)}`)] },
      { say: 'RH: mínusz 1,8 mínusz 0, és 0 mínusz 5, tehát mínusz 1,8; mínusz 5.', show: [cs('f', { mutat: ['rh'] }), sor('purple', '2', `${AV('RH')} = ${kk('−1,8 − 0', '0 − 5')} = ${kk(-1.8, -5)}`)] },
      { say: 'A szorzat 0,2-szer mínusz 1,8 plusz 0-szor mínusz 5, az mínusz 0,36.', show: valasz('0,2 · (−1,8) + 0 · (−5) = <b>−0,36</b>') },
      { say: 'Ellenőrzés az ábrán: a két vektor szöge nagyobb 90 foknál, tehát a negatív előjel rendben van.', show: ELL('tompaszög   ⟶   negatív szorzat') },
      { say: 'A két vektor 1 pont, a szorzat 1 pont. A tipikus hiba: HR-rel számolnak RH helyett, és rossz lesz az előjel.', show: [telj(pontok('a két vektor: 1 + skaláris szorzat: 1')), telj(jegyzet(`${AV('HR')} ≠ ${AV('RH')}: fordított iránynál az előjel is megváltozik!`))] },
      { say: 'A feladat c) részét, hogy hol a legnagyobb és hol a legkisebb a szorzat, a 8.4-es emelt feladatvideóban oldottuk meg.', show: telj(sor('indigo', '↺', 'c) rész, a szélsőérték: a 8.4-es emelt feladatvideóban')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Egységvektorok szöge', steps: [
      KARTYA('A második gyakorló feladat. Az a és a b egységvektor, vagyis a hosszuk 1. Tudjuk, hogy az a plusz 2b vektor merőleges az 5a mínusz 4b vektorra. a) Mekkora az a és a b szöge? b) Milyen hosszú az a plusz 2b vektor?',
        2, 2, GY, undefined, `Az ${V('a')} és a ${V('b')} egységvektor (a hosszuk 1). Az ${V('a')} + 2${V('b')} vektor merőleges az 5${V('a')} − 4${V('b')} vektorra.\na) Mekkora szöget zár be ${V('a')} és ${V('b')}?\nb) Milyen hosszú az ${V('a')} + 2${V('b')} vektor?`),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: bontsd fel a zárójelet!', steps: [
      { say: 'Merőleges, tehát a skaláris szorzat nulla. Koordináták nincsenek, de a zárójelet felbonthatod.',
        show: [GR('e', F2, 'az a és a b egységvektor', 400), OTLET(`(${V('a')} + 2${V('b')}) · (5${V('a')} − 4${V('b')}) = 0`)] },
      { say: '5-ször a négyzet, mínusz 4ab, plusz 10ab, mínusz 8-szor b négyzet egyenlő nulla. Az a négyzet és a b négyzet is 1, mert a hosszuk 1.',
        show: [lev(bh(`<span style="font-size:.84em">5${N(V('a'))} − 4${V('a')}${V('b')} + 10${V('a')}${V('b')} − 8${N(V('b'))}</span>`), '0', `${N(V('a'))} = ${N(V('b'))} = 1`), lev(`5 + 6${V('a')}${V('b')} − 8`, '0', '+ 3')] },
      { say: 'Marad 6ab mínusz 3 egyenlő nulla. Hozzáadok 3-at: 6ab egyenlő 3. Osztok 6-tal: ab egyenlő egy ketted.',
        show: [lev(`6${V('a')}${V('b')}`, '3', ': 6'), lev(`${V('a')}${V('b')}`, tort(1, 2))] },
      { say: 'Egységvektoroknál a skaláris szorzat maga a koszinusz. A koszinusz egy ketted, a szög 60 fok.',
        show: [cs('e', { mutat: ['u', 'd'] }), valasz('a) cos γ = 0,5,   γ = <b>60°</b>')] },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: b) a vektor hossza', steps: [
      { say: 'b) A hossz négyzete: a négyzet plusz 4ab plusz 4 b négyzet.',
        show: [GR('e', F2, 'az a és a b egységvektor', 400), cs('e', { mutat: ['u', 'd'] }), lev(`(${V('a')} + 2${V('b')})<sup>2</sup>`, `${N(V('a'))} + 4${V('a')}${V('b')} + 4${N(V('b'))}`)] },
      { say: 'Vagyis 1 plusz 4-szer egy ketted plusz 4, az 7.',
        show: [lev('', `1 + 4 · ${tort(1, 2)} + 4`), lev('', '7', '√')] },
      { say: 'A hossz gyök 7, körülbelül 2,65.',
        show: valasz(`b) |${V('a')} + 2${V('b')}| = √7 ≈ <b>2,65</b>`) },
      { say: 'A tipikus hiba: az a-szor a helyére a-t írnak. Az a négyzet szám: a hossz négyzete.', show: telj(jegyzet(`${V('a')} · ${V('a')} nem vektor, hanem szám: ${N(H('a'))} = 1`)) },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Szakaszok aránya a háromszögben', steps: [
      KARTYA('A harmadik feladat. Az ABC háromszög AB oldalán a D pontra AD és DB aránya 1 a 2-höz. Az E az AC oldal felezőpontja. A BE és a CD szakasz metszéspontja P. Milyen arányban osztja a P a két szakaszt?',
        3, 2, GY, undefined, 'Az ABC háromszög AB oldalán a D pont úgy helyezkedik el, hogy AD : DB = 1 : 2. Az AC oldal felezőpontja E. A BE és a CD szakasz metszéspontja P.\nMilyen arányban osztja a P pont a BE, illetve a CD szakaszt?'),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: két út az A-ból a P-be', steps: [
      { say: 'Két alapvektor: AB legyen a, AC legyen b. Ekkor AD az a harmada, AE a b fele.',
        show: [GR('h', F3, 'az ABC háromszög, D az AB harmadolópontja, E az AC felezőpontja', 580), sor('blue', '1', `${AV('AD')} = ${tort(1, 3)}${V('a')},   ${AV('AE')} = ${tort(1, 2)}${V('b')}`)] },
      { say: 'Az első út B-n át: a, aztán a BE vektorból s-nyi. A BE vektor egy ketted b mínusz a.',
        show: [cs('h', { mutat: ['bp'] }), sor('green', '2', `${AV('AP')} = ${V('a')} + s(${tort(1, 2)}${V('b')} − ${V('a')})\n= (1 − s)${V('a')} + ${tort('s', 2)}${V('b')}`)] },
      { say: 'A második út C-n át: b, aztán a CD vektorból t-nyi. A CD vektor egyharmad a mínusz b.',
        show: [cs('h', { mutat: ['cp'] }), sor('purple', '3', `${AV('AP')} = ${V('b')} + t(${tort(1, 3)}${V('a')} − ${V('b')})\n= ${tort('t', 3)}${V('a')} + (1 − t)${V('b')}`)] },
      { say: 'Az a és a b nem párhuzamos, ezért az együtthatók egyenlők: 1 mínusz s egyenlő t per 3, és s per 2 egyenlő 1 mínusz t.',
        show: [telj(lev('1 − s', tort('t', 3), `az ${V('a')} együtthatói`)), telj(lev(tort('s', 2), '1 − t', `a ${V('b')} együtthatói`))] },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: az egyenletrendszer', steps: [
      { say: 'Oldjuk meg az egyenletrendszert! A másodikat megszorzom 2-vel: s egyenlő 2 mínusz 2t.',
        show: [GR('h', F3, 'az ABC háromszög a P metszésponttal', 580), cs('h', { mutat: ['bp', 'cp'] }), lev(tort('s', 2), '1 − t', '· 2'), lev('s', '2 − 2t')] },
      { say: 'Beírom az elsőbe, zárójelben: 1 mínusz, zárójel, 2 mínusz 2t, egyenlő t per 3. A bal oldal 2t mínusz 1. Szorzok 3-mal: 6t mínusz 3 egyenlő t.',
        show: [lev('1 − (2 − 2t)', tort('t', 3), 'zárójelbontás', { uj: true, tone: 'purple' }), lev('2t − 1', tort('t', 3), '· 3', { tone: 'purple' }), lev('6t − 3', 't', '− t,  + 3', { tone: 'purple' })] },
      { say: 'Kivonok t-t, hozzáadok 3-at: 5t egyenlő 3, t egyenlő háromötöd. Az s pedig 2 mínusz hatötöd, az négyötöd.',
        show: [lev('5t', '3', ': 5', { tone: 'purple' }), lev('t', tort(3, 5), null, { tone: 'purple' }), lev('s', `2 − 2 · ${tort(3, 5)} = ${tort(4, 5)}`, null, { uj: true })] },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: az arányok és az ellenőrzés', steps: [
      { say: 'A BP a BE négyötöde, tehát BP és PE aránya 4 az 1-hez. A CP a CD háromötöde, tehát CP és PD aránya 3 a 2-höz.',
        show: [GR('h', F3, 'az ABC háromszög a P metszésponttal', 580), cs('h', { mutat: ['bp', 'cp'] }), sor('blue', '•', `s = ${tort(4, 5)},   t = ${tort(3, 5)}`), valasz('BP : PE = <b>4 : 1</b>'), valasz('CP : PD = <b>3 : 2</b>')] },
      { say: 'Ellenőrzés: mindkét útból ugyanaz az AP jön ki, egyötöd a plusz kétötöd b.', show: [cs('h', { mutat: ['ap'] }), telj(ELL(`(1 − ${tort(4, 5)})${V('a')} + ${tort(2, 5)}${V('b')} = ${tort(1, 5)}${V('a')} + ${tort(2, 5)}${V('b')},   másik út:  ${tort(1, 5)}${V('a')} + (1 − ${tort(3, 5)})${V('b')}`))] },
      { say: 'A tipikus hiba: s-et és t-t ugyanazzal a betűvel jelölik. Két külön szakasz, két külön arányszám!', show: telj(jegyzet('Két szakasz = két <b>különböző</b> ismeretlen (s és t)!')) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: öt nyíl', steps: [
      { say: 'És itt a videó eleji kérdés! Jelöld az öt vektor összegét v-vel. Most forgasd el az egész ábrát 72 fokkal a középpont körül!',
        show: [GR('o', F5G, 'szabályos ötszög, a középpontból a csúcsokba mutató öt vektorral', 520), cs('o', { mutat: ['f'] }), sor('purple', '1', 'forgatás O körül 72°-kal')] },
      { say: 'Az ötszög önmagába megy át, az öt nyíl csak helyet cserél. Az összegük tehát ugyanaz a v marad.', show: sor('blue', '2', `ugyanaz az 5 nyíl   ⟶   az összeg marad ${V('v')}`) },
      { say: 'Viszont a forgatás a v vektort is elforgatta 72 fokkal. Melyik vektor nem változik meg, ha elforgatod 72 fokkal? Csak a nullvektor!', show: sor('red', '3', `${V('v')} elforgatva 72°-kal = ${V('v')}`) },
      { say: 'Az összeg tehát nullvektor, és ez minden szabályos sokszögre így van.', show: valasz(`az összeg a <b>nullvektor</b>`) },
      { say: 'Páros csúcsszámnál szemközti párokkal is látszik, az ötszögnél viszont ez a forgatás az elegáns út.', show: telj(eredmeny('Minden szabályos sokszögre igaz!')) },
    ] },
    // 12
    { kicker: '4. feladat', title: 'Kocka a térbeli koordináta-rendszerben', steps: [
      KARTYA('A negyedik feladat a térben játszódik. Adott az A 2; mínusz 1; 1, a B 4; 1; 2 és a C 3; mínusz 3; 3 pont. a) Igazold, hogy az AB és az AC szakasz egy kocka két éle lehet! b) Add meg a kocka harmadik, A-ból induló élének E végpontját!',
        4, 3, GY, undefined, `Adott a térben az ${pt('A', 2, -1, 1)}, a ${pt('B', 4, 1, 2)} és a ${pt('C', 3, -3, 3)} pont.\na) Igazold, hogy az AB és az AC szakasz egy kocka két éle lehet!\nb) Add meg a kocka harmadik, A-ból induló élének E végpontját!`),
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: egyenlő hosszú és merőleges', steps: [
      { say: 'a) Két dolgot kell igazolni: a két szakasz egyenlő hosszú, és merőleges egymásra.', show: [GR('k', F4, 'vázlat: kocka az A csúcsból induló élekkel', 520), OTLET('egyenlő hossz + merőlegesség')] },
      { say: 'AB egyenlő 2; 2; 1, a hossza gyök 4 plusz 4 plusz 1, az 3.', show: sor('blue', '1', `${AV('AB')} = ${kk(2, 2, 1)},   |${AV('AB')}| = √9 = 3`) },
      { say: 'AC egyenlő 1; mínusz 2; 2, a hossza szintén 3.', show: sor('red', '2', `${AV('AC')} = ${kk(1, -2, 2)},   |${AV('AC')}| = √9 = 3`) },
      { say: 'A skaláris szorzat 2 mínusz 4 plusz 2, az nulla. Egyenlők és merőlegesek, tehát valóban egy kocka élei lehetnek.',
        show: [sor('purple', '3', `${AV('AB')} · ${AV('AC')} = 2 − 4 + 2 = 0`), valasz('a) mindkettő <b>3</b>, és <b>merőlegesek</b> ✓')] },
      { say: 'Az ábra csak vázlat, a kocka valójában ferdén áll a térben. Ezért kell számolni!', show: telj(jegyzet('Az ábra csak vázlat: a kocka élei nem párhuzamosak a tengelyekkel!')) },
    ] },
    // 14
    { kicker: '4. feladat', title: '4. megoldás: a harmadik él', steps: [
      { say: 'b) Legyen AE egyenlő x; y; z. Merőleges az AB-re és az AC-re is: a két skaláris szorzat nulla. Ez két egyenlet.',
        show: [GR('k', F4, 'vázlat: a kocka harmadik éle, AE', 520), cs('k', { mutat: ['e'] }), lev('2x + 2y + z', '0', `${AV('AB')} · ${AV('AE')}`), lev('x − 2y + 2z', '0', 'összeadás')] },
      { say: 'Összeadom a kettőt, az y kiesik: 3x plusz 3z egyenlő nulla. Osztok 3-mal, és kivonok x-et: z egyenlő mínusz x.',
        show: [lev('3x + 3z', '0', ': 3,  − x', { uj: true, tone: 'purple' }), lev('z', '−x', null, { tone: 'purple' })] },
      { say: 'Visszaírom az elsőbe: 2x plusz 2y mínusz x egyenlő nulla. Kivonok x-et: 2y egyenlő mínusz x, tehát y egyenlő mínusz x per 2.',
        show: [lev('2x + 2y − x', '0', '− x', { uj: true }), lev('2y', '−x', ': 2'), lev('y', `−${tort('x', 2)}`)] },
    ] },
    // 15
    { kicker: '4. feladat', title: '4. megoldás: az él hossza és az E pont', steps: [
      { say: 'Az él hossza 3, tehát a három koordináta négyzetének összege 9: x négyzet, plusz x négyzet per 4, plusz x négyzet egyenlő 9.',
        show: [GR('k', F4, 'vázlat: a kocka harmadik éle, AE', 520), cs('k', { mutat: ['e'] }), sor('blue', '•', `${AV('AE')} = ${kk('x', `−${tort('x', 2)}`, '−x')}`), lev(`${N('x')} + ${tort(N('x'), 4)} + ${N('x')}`, '9', '· 4')] },
      { say: 'Szorzok 4-gyel: 4 x négyzet plusz x négyzet plusz 4 x négyzet, az 9 x négyzet, egyenlő 36. Osztok 9-cel: x négyzet egyenlő 4, tehát x plusz vagy mínusz 2.',
        show: [lev(`9${N('x')}`, '36', ': 9'), lev(N('x'), '4', '√'), lev('x', '±2')] },
      { say: 'Az AE vagy 2; mínusz 1; mínusz 2, vagy az ellentettje. Az A-hoz hozzáadva E 4; mínusz 2; mínusz 1, vagy 0; 0; 3. Két megoldás van!',
        show: telj(valasz(`${pt('E₁', 4, -2, -1)}      vagy      ${pt('E₂', 0, 0, 3)}`)) },
      { say: 'Ellenőrzés: a mínusz 2; 1; 2 vektor szorzata az AB-vel mínusz 4 plusz 2 plusz 2, az nulla, az AC-vel mínusz 2 mínusz 2 plusz 4, az is nulla. A tipikus hiba: csak az egyik megoldást adják meg.',
        show: [telj(ELL(`−4 + 2 + 2 = 0,   −2 − 2 + 4 = 0`)), telj(jegyzet('Az ABC sík <b>mindkét</b> oldalára állhat a kocka: két megoldás!'))] },
    ] },
    // 16
    { kicker: '5. feladat', title: 'Csúcs és testátló távolsága', steps: [
      KARTYA('Az ötödik feladat. Az ABCDEFGH kocka éle 6 egység. Az A csúcsból merőlegest állítunk a BH testátlóra, a merőleges talppontja P. a) Milyen arányban osztja a P a testátlót? b) Milyen messze van az A csúcs a testátlótól?',
        5, 3, GY, undefined, 'Az ABCDEFGH kocka éle 6 egység. Az A csúcsból merőlegest állítunk a BH testátlóra, a talppontja P.\na) Milyen arányban osztja a P pont a BH testátlót?\nb) Milyen messze van az A csúcs a BH testátlótól?'),
    ] },
    // 17
    { kicker: '5. feladat', title: '5. megoldás: egy mozgó pont a testátlón', steps: [
      { say: 'Legyen A az origó, B 6; 0; 0, H 0; 6; 6. A BH vektor mínusz 6; 6; 6.', show: [GR('t', F5, 'az ABCDEFGH kocka a BH testátlóval', 520), sor('blue', '1', `${pt('B', 6, 0, 0)},  ${pt('H', 0, 6, 6)}\n${AV('BH')} = ${kk(-6, 6, 6)}`)] },
      { say: 'A P a testátlón van: B-ből a BH vektor t-szeresét kell megtenni. AP egyenlő 6 mínusz 6t; 6t; 6t.', show: [cs('t', { mutat: ['p'] }), sor('red', '2', `${AV('AP')} = ${AV('AB')} + t · ${AV('BH')}\n= ${kk('6 − 6t', '6t', '6t')}`)] },
      { say: 'AP merőleges a BH-ra, a skaláris szorzat nulla: mínusz 6-szor, zárójel, 6 mínusz 6t, plusz 6-szor 6t, plusz 6-szor 6t egyenlő nulla.',
        show: [cs('t', { mutat: ['d'] }), lev('−6(6 − 6t) + 36t + 36t', '0', 'összevonás')] },
      { say: 'Összevonva mínusz 36 plusz 108t egyenlő nulla. Hozzáadok 36-ot: 108t egyenlő 36, tehát t egyharmad.',
        show: [lev('−36 + 108t', '0', '+ 36'), lev('108t', '36', ': 108'), lev('t', tort(1, 3))] },
      { say: 'A P tehát harmadolópont: BP és PH aránya 1 a 2-höz. AP egyenlő 4; 2; 2, a hossza gyök 24, körülbelül 4,90.',
        show: [telj(valasz('a) BP : PH = <b>1 : 2</b>      b) |' + AV('AP') + '| = √(16 + 4 + 4) = √24 ≈ <b>4,90</b>'))] },
      { say: 'Ellenőrzés az ABH derékszögű háromszögből: a befogók 6 és 6 gyök 2, az átfogó 6 gyök 3. Az átfogóhoz tartozó magasság a két befogó szorzata osztva az átfogóval, ez is 4,90.',
        show: telj(ELL(`${tort('6 · 6√2', '6√3')} ≈ 4,90   (az ABH derékszögű háromszög magassága)`)) },
    ] },
    // 18
    { kicker: '6. feladat', title: 'Bizonyítás: merőleges átlók', steps: [
      KARTYA('A hatodik egy bizonyítás. a) Igazold, hogy az ABCD négyszög átlói pontosan akkor merőlegesek egymásra, ha AB négyzet plusz CD négyzet egyenlő BC négyzet plusz DA négyzet! b) Egy ilyen négyszögben AB 9, BC 6, CD 2 egység. Mekkora a DA oldal?',
        6, 3, GY, undefined, `a) Igazold, hogy az ABCD négyszög átlói pontosan akkor merőlegesek egymásra, ha   ${N('AB')} + ${N('CD')} = ${N('BC')} + ${N('DA')}.\nb) Egy merőleges átlójú négyszögben AB = 9, BC = 6 és CD = 2. Mekkora a DA oldal?`),
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: minden vektor az A-ból', steps: [
      { say: 'Induljon minden vektor az A csúcsból: AB a b, AC a c, AD a d vektor. Az oldalak: BC egyenlő c mínusz b, CD egyenlő d mínusz c.',
        show: [GR('n', F6, 'az ABCD négyszög az A-ból induló b, c és d vektorral', 540), sor('blue', '•', `${AV('BC')} = ${V('c')} − ${V('b')},   ${AV('CD')} = ${V('d')} − ${V('c')}`)] },
      { say: 'Írd be a feltételbe! A hossz négyzete a vektor négyzete: b négyzet plusz d mínusz c a négyzeten egyenlő c mínusz b a négyzeten plusz d négyzet.',
        show: [telj(lev(`${N(V('b'))} + (${V('d')} − ${V('c')})<sup>2</sup>`, `(${V('c')} − ${V('b')})<sup>2</sup> + ${N(V('d'))}`, 'zárójelbontás'))] },
      { say: 'Bontsd fel a zárójeleket! A b négyzet, a c négyzet és a d négyzet mindkét oldalon ott van, kivonjuk őket.',
        show: telj(lev(`${N(V('b'))} + ${N(V('d'))} − 2${V('c')}${V('d')} + ${N(V('c'))}`, `${N(V('c'))} − 2${V('b')}${V('c')} + ${N(V('b'))} + ${N(V('d'))}`, `− ${N(V('b'))} − ${N(V('c'))} − ${N(V('d'))}`)) },
      { say: 'Marad mínusz 2cd egyenlő mínusz 2bc. Osztok mínusz 2-vel, és kivonok bc-t: cd mínusz bc egyenlő nulla.',
        show: [telj(lev(`−2${V('c')}${V('d')}`, `−2${V('b')}${V('c')}`, `: (−2),  − ${V('b')}${V('c')}`)), telj(lev(`${V('c')}${V('d')} − ${V('b')}${V('c')}`, '0', 'kiemelés'))] },
      { say: 'Kiemelek c-t: c-szer d mínusz b egyenlő nulla. A c az egyik átló, a d mínusz b pedig a BD, a másik átló. Tehát merőlegesek.',
        show: [cs('n', { mutat: ['bd', 'm'] }), telj(lev(`${V('c')} · (${V('d')} − ${V('b')})`, '0', `${AV('AC')} ⊥ ${AV('BD')}`))] },
      { say: 'Minden lépés megfordítható volt, ezért az állítás mindkét irányban igaz. Ezt a „pontosan akkor” miatt ki kell mondani!', show: telj(jegyzet('„Pontosan akkor”: írd oda, hogy a lépések <b>megfordíthatók</b> (ekvivalensek)!')) },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: b) rész', steps: [
      { say: 'b) Az a) feladat egyenletébe helyettesítek: 9 a négyzeten plusz 2 a négyzeten egyenlő 6 a négyzeten plusz DA négyzet.',
        show: [lev(`${N('9')} + ${N('2')}`, `${N('6')} + ${N('DA')}`)] },
      { say: 'Vagyis 85 egyenlő 36 plusz DA négyzet. Kivonok 36-ot: 49 egyenlő DA négyzet, a DA oldal 7 egység.',
        show: [lev('85', `36 + ${N('DA')}`, '− 36'), lev('49', N('DA'), '√   (DA &gt; 0)'), valasz('b) DA = <b>7</b>')] },
    ] },
    // 21
    { kicker: '7. feladat', title: 'Bizonyítás: egy híres egyenes', steps: [
      KARTYA('A hetedik a legszebb. Az ABC háromszög köré írt körének középpontja O. Az O-ból a csúcsokba mutató vektorok a, b és c. Az M pontra OM egyenlő a plusz b plusz c. a) Igazold, hogy M a háromszög magasságpontja! b) Igazold, hogy az O, az S súlypont és az M egy egyenesen van!',
        7, 3, GY, undefined, `Az ABC háromszög köré írt körének középpontja O, továbbá ${AV('OA')} = ${V('a')}, ${AV('OB')} = ${V('b')}, ${AV('OC')} = ${V('c')}. Az M pontra ${AV('OM')} = ${V('a')} + ${V('b')} + ${V('c')}.\na) Igazold, hogy M a háromszög magasságpontja!\nb) Igazold, hogy O, M és az S súlypont egy egyenesen van!`),
    ] },
    // 22
    { kicker: '7. feladat', title: '7. megoldás: az Euler-egyenes', steps: [
      { say: 'Mit tudunk? Az O egyenlő messze van a csúcsoktól, ezért a, b és c hossza egyaránt a sugár.',
        show: [GR('u', F7, 'az ABC háromszög a köré írt körével, O a középpont', 490), cs('u', { mutat: ['v'] }), OTLET(`${H('a')} = ${H('b')} = ${H('c')} = r`)] },
      { say: 'a) Az AM vektor: OM mínusz OA, vagyis b plusz c. A BC oldal pedig c mínusz b.', show: [cs('u', { mutat: ['am'] }), sor('amber', '1', `${AV('AM')} = ${V('b')} + ${V('c')},   ${AV('BC')} = ${V('c')} − ${V('b')}`)] },
      { say: 'A szorzatuk c négyzet mínusz b négyzet, vagyis r négyzet mínusz r négyzet, az nulla. Az AM merőleges a BC-re, tehát az M rajta van az A-hoz tartozó magasságvonalon.',
        show: sor('blue', '2', `${AV('AM')} · ${AV('BC')} = ${N(V('c'))} − ${N(V('b'))} = 0`) },
      { say: 'Ugyanígy a másik két csúcsra is, mert a, b és c szerepe egyforma. Az M tehát a magasságpont.', show: valasz('a) M a <b>magasságpont</b> ✓') },
      { say: 'b) A súlypont az AF súlyvonal csúcstól távolabbi harmadolópontja, ahol F a BC felezőpontja. OS egyenlő a plusz kétharmadszor b plusz c per 2 mínusz a, ez a plusz b plusz c harmada.',
        show: [cs('u', { rejt: ['v'], mutat: ['s'] }), telj(sor('purple', '3', `${AV('OS')} = ${V('a')} + ${tort(2, 3)}(${tort(`${V('b')} + ${V('c')}`, 2)} − ${V('a')}) = ${tort(1, 3)}(${V('a')} + ${V('b')} + ${V('c')})`))] },
      { say: 'Vagyis OM az OS háromszorosa: a két vektor párhuzamos, és közös a kezdőpontjuk. Az O, az S és az M egy egyenesen van. Ez az Euler-egyenes!',
        show: [cs('u', { mutat: ['eu'] }), telj(valasz(`b) ${AV('OM')} = <b>3 · ${AV('OS')}</b>   ⟶   egy egyenesen: Euler-egyenes`))] },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Mit vigyél magaddal? Merőleges: a skaláris szorzat nulla. Hossz: emeld négyzetre. Arány: két út, együtthatók. Térben ugyanez három koordinátával.',
        show: kiemelt('purple', 'A négy fő eszköz', '⊥: skaláris szorzat 0   ·   hossz: négyzetre emelés\narány: két út, egyenlő együtthatók   ·   tér: három koordináta') },
      { say: 'Jöjjön a házi kihívás! Az a, a b és a c vektor összege nullvektor, a hosszuk sorban 3, 5 és 7. Mekkora szöget zár be az a és a b vektor?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: `${V('a')} + ${V('b')} + ${V('c')} = ${V('0')},   ${H('a')} = 3,   ${H('b')} = 5,   ${H('c')} = 7.\nMekkora szöget zár be az ${V('a')} és a ${V('b')} vektor?` } },
      { say: 'Segítség: a plusz b egyenlő mínusz c. Emeld négyzetre mindkét oldalt!', show: jegyzet(`Tipp: (${V('a')} + ${V('b')})<sup>2</sup> = ${N(V('c'))}`) },
      { say: 'Ezek már komoly bizonyítások voltak, ügyes voltál! A következő altémában a pontok távolsága és az osztópontok jönnek. Szia!', show: eredmeny('Megvan az emelt szint is! 💪') },
    ] },
  ],
};
