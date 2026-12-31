// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.2 Pontok, felezőpont, osztópont, távolság · EMELT SZINTŰ FELADATMEGOLDÁS
// Emelten ebben az altémában nincs szabad hivatalos feladat, ezért mind a hét feladat (és a házi kihívás) saját, érettségi szintű gyakorló feladat.
// Már más videóban szerepel (csak visszautalás): 2022. máj. 6. b) (12.1 emelt feladatmegoldó); a 2024. máj. 8. b) a 13.3 emelt feladatmegoldójáé.
// Az egyenes normálvektoros egyenletét a 13.3 tanítja, itt csak használjuk. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../abrak132.js, ../../koordgeo.js.
const { sor, lev, jegyzet, eredmeny, valasz, tort, cs } = require('../../../../engine/elemek');
const { KARTYA, telj, ELL, GR, GY, AV, V, kk, pt, G } = require('../abrak132');

const szak = (a, b, o) => ({ t: 'szak', a, b, ...o });
const pont = (p, d, o) => ({ t: 'pont', p, nev: p, koord: true, d, ...o });
const nev = (p, d, o) => ({ t: 'pont', p, nev: p, d, ...o });

// 1. feladat
const F1 = G.koord({ x: [-9, 11], y: [-7, 7], W: 600, lepes: 1, szam: 2, kihagyY: [2, 4], P: { A: [-7, 5], B: [8, -5], H: [-1, 1], K: [5, -3] } }, [
  szak('A', 'B', { szin: 'szurke', w: 6 }), { t: 'vektor', k: 'h', r: true, a: 'A', b: 'H', szin: 'green' }, pont('H', 'fj', { k: 'h', r: true, szin: 'purple' }), { t: 'pont', p: 'K', nev: 'K', d: 'lb', szin: 'red' }, pont('A', 'f'), pont('B', 'l')]);
// 2. feladat
const F2 = G.koord({ x: [-6, 10], y: [-4, 7], W: 600, lepes: 1, szam: 2, kihagyX: [4], P: { A: [-4, 6], B: [8, -3], Y: [0, 3], X: [4, 0] } }, [
  szak('A', 'B', { szin: 'szurke', w: 6 }), { t: 'vektor', k: 'y', r: true, a: 'A', b: 'Y', szin: 'green' }, pont('Y', 25, { k: 'y', r: true, szin: 'green' }),
  { t: 'vektor', k: 'x', r: true, a: 'Y', b: 'X' }, pont('X', 40, { k: 'x', r: true, szin: 'blue' }), pont('A', 'f'), pont('B', 'l')]);
// 3. feladat
const F3 = G.koord({ x: [-4, 8], y: [-5, 4], W: 600, P: { P: [2, -1], S: [11 / 13, -49 / 13], T: [41 / 13, 23 / 13] } }, [
  { t: 'kor', c: 'P', r: 3, szin: 'szurke', szagg: '10 9', w: 4 },
  { t: 'egyenes', k: 'e', r: true, n: [5, 12, 37], w: 6 }, szak('P', 'T', { k: 'e', r: true, szin: 'red', w: 6 }), { t: 'derek', k: 'e', r: true, c: 'T', a: 'P', b: [-3, 13 / 3], m: 20 },
  { t: 'egyenes', k: 'f', r: true, n: [5, 12, -41], w: 6, szin: 'purple' }, szak('P', 'S', { k: 'f', r: true, szin: 'red', w: 6 }), { t: 'derek', k: 'f', r: true, c: 'S', a: 'P', b: [-3, -26 / 12], m: 20 }, pont('P', 'j')]);
// 4. feladat
const F4 = G.koord({ x: [-6, 7], y: [-2, 6], W: 600, szam: 2, P: { A: [-4, -1], B: [4, 5], C: [5, 2], D: [1, -1], T: [-0.8, 1.4] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', szin: 'blue', op: 0.3 }, szak('A', 'B', { k: 'p', r: true, szin: 'green', w: 8 }), szak('D', 'C', { k: 'p', r: true, szin: 'green', w: 8 }),
  { t: 'tx', k: 'h', r: true, p: [1.6, 3.2], s: '10', szin: 'green', d: [-22, -22], m: 38 }, { t: 'tx', k: 'h', r: true, p: [3, 0.5], s: '5', szin: 'green', d: [18, 20], m: 38 },
  szak('D', 'T', { k: 'm', r: true, szin: 'red', w: 6 }), { t: 'derek', k: 'm', r: true, c: 'T', a: 'D', b: 'B', m: 20 }, { t: 'tx', k: 'm', r: true, p: [0.1, 0.2], s: '3', szin: 'red', d: [24, -14], m: 38 },
  nev('A', 'b'), nev('B', 'f'), nev('C', 'j'), nev('D', 'l')]);
// 5. feladat
const F5 = G.koord({ x: [-10, 7], y: [-1, 7], W: 620, lepes: 1, szam: 2, kihagyX: [-8, 2], P: { A: [1, 3], B: [5, 6], C: [2, 0], D: [-8, 0] } }, [
  { t: 'egyenes', k: 'e', r: true, a: 'A', b: 'B', szin: 'szurke', w: 3 }, { t: 'sokszog', k: 'c2', r: true, p: ['A', 'B', 'D'], fill: 'lila', szin: 'purple', op: 0.35 }, { t: 'sokszog', k: 'c1', r: true, p: ['A', 'B', 'C'], fill: 'zold', szin: 'green', op: 0.45 },
  szak('A', 'B', { w: 8 }), { t: 'pont', k: 'c1', r: true, p: 'C', nev: 'C₁', d: 'l', szin: 'green' }, { t: 'pont', k: 'c2', r: true, p: 'D', nev: 'C₂', d: 'l', szin: 'purple' }, nev('A', 'j'), nev('B', 'f')]);
// fejtörő: telek (1 egység = 10 m)
const FT = G.koord({ x: [-1, 11], y: [-1, 9], W: 560, P: { A: [0, 0], B: [8, 1], C: [10, 6], D: [3, 8] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'zold', szin: 'green', op: 0.45, w: 6 }, szak('A', 'C', { k: 'a', r: true, szin: 'red', szagg: '12 9', w: 5 }),
  { t: 'tx', k: 'a', r: true, p: [6.4, 2.4], s: '19', szin: 'red', m: 42 }, { t: 'tx', k: 'a', r: true, p: [4.2, 5], s: '31', szin: 'red', m: 42 }, nev('A', 'lb'), nev('B', 'j'), nev('C', 'j'), nev('D', 'f')]);
// 6. feladat
const F6 = G.koord({ x: [-3, 6], y: [-2, 6], W: 540, kihagyX: [1], kihagyY: [1, 2, 5], P: { P: [1, 1], T: [2.2, 0.4] } }, [
  { t: 'gorbe', f: (x) => x * x, szin: 'purple', nev: 'y = x²', nx: -1, nd: [-6, -200], fm: 32 }, { t: 'egyenes', m: 2, b0: -4, w: 6, nev: 'y = 2x − 4', ny: 3, nd: [84, 12], fm: 32 },
  { t: 'egyenes', k: 'er', r: true, m: 2, b0: -1, szin: 'szurke', szagg: '10 9', w: 4 }, szak('P', 'T', { k: 'd', r: true, szin: 'red', w: 7 }), { t: 'derek', k: 'd', r: true, c: 'T', a: 'P', b: [3, 2], m: 18 }, { t: 'pont', k: 'd', r: true, p: 'P', nev: 'P', d: 'b', szin: 'red' }]);
// 7. feladat
const F7 = G.koord({ x: [-5, 8], y: [-3, 8], W: 560, szam: 2, kihagyY: [4], P: { A: [-3, -2], B: [6, 1], C: [0, 7], P: [0, -1], Q: [4, 3], R: [-1, 4], S: [1, 2] } }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', szin: 'blue', op: 0.3 }, { t: 'sokszog', k: 'pqr', r: true, p: ['P', 'Q', 'R'], fill: 'sarga', szin: 'amber', op: 0.7, w: 6 },
  { t: 'pont', k: 'pqr', r: true, p: 'P', nev: 'P', d: 'lj', szin: 'amber' }, { t: 'pont', k: 'pqr', r: true, p: 'Q', nev: 'Q', d: 'fj', szin: 'amber' }, { t: 'pont', k: 'pqr', r: true, p: 'R', nev: 'R', d: 'b', szin: 'amber' },
  { t: 'pont', k: 's', r: true, p: 'S', nev: 'S', d: 'j', szin: 'purple', pr: 11, dd: 38 }, nev('A', 'b'), nev('B', 'j'), nev('C', 'fj')]);

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban
const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

module.exports = {
  id: 'erettsegi_13_2_emelt_pontok_tavolsag_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'Osztópont, távolság, terület – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Hét emelt szintű gyakorló feladat jön: osztópont, pont és egyenes távolsága, és terület koordinátákkal.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy ferde, négyszög alakú telek négy sarkát GPS-szel bemérték. Derékszög sehol nincs, és nem mehetsz ki mérőszalaggal. Meg tudod mondani a területét csak a négy koordinátából?',
      show: [{ t: 'emojik', e: ['🏞️', '🛰️'], at: 0.1 }, { t: 'iras', text: '(0; 0), (8; 1), (10; 6), (3; 8)', at: 0.45 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'Az ötödik feladat után kiderül. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.4 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.6 }] },
    { say: 'Lesznek arányok, egy paraméteres egyenes, egy trapéz, egy hiányzó csúcs, és a parabola legközelebbi pontja is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Osztópontok, arányok', szo: 'arányok' }, { html: 'Paraméteres egyenes', szo: 'paraméteres' },
        { html: 'Trapéz, hiányzó csúcs', szo: 'trapéz' }, { html: 'A legközelebbi pont', szo: 'parabola' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.2', title: 'Osztópont, távolság, terület – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Arányból pont, pontból arány', steps: [
      KARTYA('Az első feladat. Adott az A mínusz 7; 5 és a B 8; mínusz 5 pont. a) Add meg az AB szakasznak azt a H pontját, amelyre AH a HB-hez úgy aránylik, mint 2 a 3-hoz! b) Igazold, hogy a K 5; mínusz 3 pont is a szakaszon van, és add meg, milyen arányban osztja!',
        1, 1, GY, null, 'Adott az A(−7; 5) és a B(8; −5) pont.\na)  Add meg az AB szakasznak azt a H pontját, amelyre AH : HB = 2 : 3!\nb)  Igazold, hogy a K(5; −3) pont az AB szakaszon van! Milyen arányban osztja a szakaszt?'),
      { say: 'Az ötlet: az a) részben keresztbe súlyozz, a b)-ben hasonlítsd össze az AK és a KB vektort!', show: sor('blue', '💡', `a) keresztbe súlyozás      b) ${AV('AK')} és ${AV('KB')} összehasonlítása`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a vektorok mindent elárulnak', steps: [
      { say: 'Öt rész van. A H az A-hoz van közelebb, ezért az A kap 3-as szorzót. Mínusz 21 plusz 16 az mínusz 5, osztva 5-tel mínusz 1. 15 mínusz 10 az 5, osztva 5-tel 1.',
        show: [GR('a', F1, 'az A(−7; 5) és B(8; −5) végpontú szakasz, rajta a K pont'), cs('a', { mutat: ['h'] }), sor('purple', 'a', `H = ${kk(tort('3 · (−7) + 2 · 8', 5), tort('3 · 5 + 2 · (−5)', 5))}`)] },
      { say: 'A H a mínusz 1; 1 pont.', show: sor('purple', 'a', `<b>${pt('H', -1, 1)}</b>`) },
      { say: 'Az AK vektor 12; mínusz 8, a KB vektor 3; mínusz 2.', show: sor('red', 'b', `${AV('AK')} = ${kk(12, -8)},   ${AV('KB')} = ${kk(3, -2)}`) },
      { say: 'Az első éppen a négyszerese a másodiknak. Egyirányúak, tehát a K tényleg a szakaszon van, és 4 az 1-hez arányban osztja.', show: sor('red', 'b', `${AV('AK')} = 4 · ${AV('KB')}   ⟶   AK : KB = <b>4 : 1</b>`) },
      { say: 'Ha a szorzó negatív lenne, akkor a K az egyenesen van ugyan, de a szakaszon kívül. Ezt a mondatot az indoklásban se hagyd ki!', show: telj(jegyzet('pozitív szorzó ⟶ a szakaszon belül van;      negatív szorzó ⟶ a szakaszon kívül')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A tengelyek és a szakasz', steps: [
      KARTYA('A második feladat. Az A mínusz 4; 6 és a B 8; mínusz 3 pontot szakasz köti össze. Bizonyítsd be, hogy a két koordinátatengely három egyenlő részre osztja a szakaszt!',
        2, 2, GY, null, 'Az A(−4; 6) és a B(8; −3) pontot szakasz köti össze.\nBizonyítsd be, hogy a két koordinátatengely három egyenlő részre osztja a szakaszt!'),
      { say: 'Két utad is van. Felírhatod az egyenest, de gyorsabb, ha kiszámolod a két harmadolópontot, és megnézed, hol vannak.', show: sor('blue', '💡', 'számold ki a harmadolópontokat: hol vannak?') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: harmadolópontok a tengelyeken', steps: [
      { say: 'Az AB vektor 12; mínusz 9, a harmada 4; mínusz 3.', show: [GR('a', F2, 'az A(−4; 6) és a B(8; −3) végpontú szakasz'), sor('blue', '1', `${AV('AB')} = ${kk(12, -9)},   harmada ${kk(4, -3)}`)] },
      { say: 'Az első harmadolópont a 0; 3. Az első koordinátája nulla, tehát az y tengelyen van!', show: [cs('a', { mutat: ['y'] }), sor('green', '2', `${kk('−4 + 4', '6 − 3')} = ${kk(0, 3)}:   az y tengelyen`)] },
      { say: 'A második a 4; 0. Ez az x tengelyen van.', show: [cs('a', { mutat: ['x'] }), sor('blue', '3', `${kk('0 + 4', '3 − 3')} = ${kk(4, 0)}:   az x tengelyen`)] },
      { say: 'Az AB egyenes nem esik egybe egyik tengellyel sem, ezért mindkettőt csak egyetlen pontban metszi. Tehát a két metszéspont éppen a két harmadolópont.',
        show: sor('purple', '4', 'mindkét tengelyt egy pontban metszi') },
      { say: 'Ezzel az állítást bebizonyítottuk.', show: telj(valasz('A tengelyek a szakaszt a két <b>harmadolópontjában</b> metszik. ∎')) },
      { say: 'Az utolsó előtti lépést könnyű kihagyni. Enélkül csak annyit tudnál, hogy a harmadolópontok a tengelyeken vannak, de nem azt, hogy más metszéspont nincs.', show: telj(jegyzet('Bizonyításnál azt is mondd ki, hogy <b>más metszéspont nincs</b>!')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Adott távolságra lévő egyenesek', steps: [
      KARTYA('A harmadik feladat paraméteres. A c valós szám milyen értékeire lesz a P 2; mínusz 1 pont 3 egységre az 5x plusz 12y plusz c egyenlő nulla egyenestől?',
        3, 2, GY, null, 'Határozd meg a c valós paraméter összes olyan értékét, amelyre a P(2; −1) pont távolsága az 5x + 12y + c = 0 egyenletű egyenestől 3 egység!'),
      { say: 'Az ötlet: írd be a távolságképletbe, és kapsz egy abszolút értékes egyenletet. Számíts két megoldásra!', show: sor('blue', '💡', 'távolságképlet ⟶ abszolút értékes egyenlet ⟶ két eset') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: két párhuzamos egyenes', steps: [
      { say: 'A normálvektor 5; 12, a hossza 13. Ez is pitagoraszi számhármas. A számlálóba 10 mínusz 12 plusz c kerül.',
        show: [GR('a', F3, 'a P(2; −1) pont és körülötte a 3 egység sugarú kör'), lev(tort('|10 − 12 + c|', 13), '3', '· 13')] },
      { say: 'Szorzok 13-mal, és összevonok: c mínusz 2 abszolút értéke 39. Ez két eset: a c mínusz 2 lehet mínusz 39 vagy plusz 39.',
        show: lev('|c − 2|', '39', '2 eset') },
      { say: 'Az első eset: c mínusz 2 egyenlő mínusz 39. Hozzáadok 2-t: c egyenlő mínusz 37.',
        show: [cs('a', { mutat: ['e'] }), lev('c − 2', '−39', '+ 2', { uj: true }), lev('c', '−37')] },
      { say: 'A második: c mínusz 2 egyenlő 39. Hozzáadok 2-t: c egyenlő 41.',
        show: [cs('a', { mutat: ['f'] }), lev('c − 2', '39', '+ 2', { uj: true, tone: 'purple' }), lev('c', '41', null, { tone: 'purple' })] },
      { say: 'Két ilyen egyenes van, a P két oldalán. Mindkettő érinti a P körüli 3 egység sugarú kört.', show: valasz('c = <b>−37</b>   vagy   c = <b>41</b>') },
      { say: 'A tipikus hiba: elhagyják az abszolút értéket, és csak a 41 jön ki.', show: telj(jegyzet('Az abszolút érték nélkül elveszíted az egyik egyenest!')) },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Egy ferde trapéz területe', steps: [
      KARTYA('A negyedik feladat. Az ABCD négyszög csúcsai A mínusz 4; mínusz 1, B 4; 5, C 5; 2 és D 1; mínusz 1. a) Igazold, hogy trapéz! b) Számítsd ki a magasságát és a területét!',
        4, 2, GY, null, 'Az ABCD négyszög csúcsai A(−4; −1), B(4; 5), C(5; 2) és D(1; −1).\na)  Igazold, hogy a négyszög trapéz!\nb)  Számítsd ki a trapéz magasságát és területét!'),
      { say: 'Az ötlet: a párhuzamosságot vektorokkal igazold, a magasság pedig a D pont távolsága az AB egyenestől.', show: sor('blue', '💡', 'párhuzamosság: vektorok      magasság: pont–egyenes távolság') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: párhuzamos oldalak és magasság', steps: [
      { say: 'Az AB vektor 8; 6, a DC vektor 4; 3. Az első a második kétszerese, tehát a két oldal párhuzamos: a négyszög trapéz.',
        show: [GR('a', F4, 'az ABCD négyszög'), cs('a', { mutat: ['p'] }), sor('green', 'a', `${AV('AB')} = ${kk(8, 6)} = 2 · ${kk(4, 3)} = 2 · ${AV('DC')}`)] },
      { say: 'Az alapok hossza 10 és 5.', show: [cs('a', { mutat: ['h'] }), sor('green', 'b', 'AB = √(64 + 36) = 10,   DC = 5')] },
      { say: 'Az AB egyenes normálvektora 3; mínusz 4. Az A pontot beírva a jobb oldal mínusz 12 plusz 4, az mínusz 8. Nullára rendezve: 3x mínusz 4y plusz 8 egyenlő nulla.',
        show: [lev('3x − 4y', jh('3 · (−4) − 4 · (−1)')), lev('3x − 4y', '−8', '+ 8'), lev('3x − 4y + 8', '0')] },
      { say: 'A D távolsága: 3 plusz 4 plusz 8, az 15, osztva 5-tel 3. Ez a magasság.', show: [cs('a', { mutat: ['m'] }), sor('red', 'b', `m = ${tort('|3 · 1 − 4 · (−1) + 8|', 5)} = 3`)] },
      { say: 'A terület: 10 plusz 5 fele, szorozva 3-mal, az 22,5.', show: telj(valasz(`m = <b>3</b>,      T = ${tort('10 + 5', 2)} · 3 = <b>22,5</b>`)) },
      { say: 'Ellenőrizd le a C pontot is: 15 mínusz 8 plusz 8, az 15. Ugyanakkora a távolsága, ahogy a párhuzamosnál lennie kell.', show: telj(ELL(`C távolsága: ${tort('|3 · 5 − 4 · 2 + 8|', 5)} = 3`)) },
    ] },
    // 10
    { kicker: '5. feladat', title: 'A területből a hiányzó csúcs', steps: [
      KARTYA('Az ötödik feladat. Az ABC háromszög két csúcsa A 1; 3 és B 5; 6. A C csúcs az x tengelyen van, a háromszög területe 7,5. Hol lehet a C?',
        5, 2, GY, null, 'Az ABC háromszög két csúcsa A(1; 3) és B(5; 6). A C csúcs az x tengelyre illeszkedik, a háromszög területe 7,5 területegység.\nHatározd meg a C csúcs lehetséges koordinátáit!'),
      { say: 'Az ötlet: az x tengelyen a második koordináta nulla, így egyetlen ismeretlen marad. A területből megvan a magasság is.', show: sor('blue', '💡', `${pt('C', 'c', 0)};      T-ből és AB-ből ⟶ magasság`) },
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás: magasság és egyenes', steps: [
      { say: 'Az AB vektor 4; 3, a hossza 5. A terület az alap és a magasság szorzatának a fele: 5m per 2 egyenlő 7,5.',
        show: [GR('a', F5, 'az A(1; 3) és a B(5; 6) pont', 620), sor('blue', '•', `${AV('AB')} = ${kk(4, 3)},   AB = 5`), lev(tort('5 · m', 2), '7,5', '· 2')] },
      { say: 'Szorzok 2-vel: 5m egyenlő 15. Osztok 5-tel: a magasság 3.',
        show: [lev('5m', '15', ': 5'), lev('m', '3')] },
      { say: 'Kell még az AB egyenes. A normálvektora 3; mínusz 4, az A pontot beírva a jobb oldal 3 mínusz 12, az mínusz 9.',
        show: [cs('a', { mutat: ['e'] }), lev('3x − 4y', '3 · 1 − 4 · 3', null, { uj: true, tone: 'purple' }), lev('3x − 4y', '−9', '+ 9', { tone: 'purple' })] },
      { say: 'Nullára rendezve: 3x mínusz 4y plusz 9 egyenlő nulla.',
        show: lev('3x − 4y + 9', '0', null, { tone: 'purple' }) },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: két lehetséges csúcs', steps: [
      { say: 'A C a c; 0 pont, és a távolsága az egyenestől 3. A képletbe írva 3c plusz 9 abszolút értéke osztva 5-tel egyenlő 3. Szorzok 5-tel: az abszolút érték 15.',
        show: [GR('a', F5, 'az A(1; 3) és a B(5; 6) pont, köztük az AB egyenes', 560), cs('a', { mutat: ['e'] }), lev(tort('|3c + 9|', 5), '3', '· 5'), lev('|3c + 9|', '15', '2 eset')] },
      { say: 'Az egyik eset: 3c plusz 9 egyenlő 15. Kivonok 9-et: 3c egyenlő 6, c egyenlő 2.',
        show: [cs('a', { mutat: ['c1'] }), lev('3c + 9', '15', '− 9', { uj: true }), lev('3c', '6', ': 3'), lev('c', '2')] },
      { say: 'A másik: 3c plusz 9 egyenlő mínusz 15. Kivonok 9-et: 3c egyenlő mínusz 24, c egyenlő mínusz 8.',
        show: [cs('a', { mutat: ['c2'] }), lev('3c + 9', '−15', '− 9', { uj: true, tone: 'purple' }), lev('3c', '−24', ': 3', { tone: 'purple' }), lev('c', '−8', null, { tone: 'purple' })] },
      { say: 'Két megoldás van: a 2; 0 és a mínusz 8; 0 pont.', show: telj(valasz(`<b>${pt('C₁', 2, 0)}</b>,      <b>${pt('C₂', -8, 0)}</b>`)) },
      { say: 'Ellenőrzés az egysoros területképlettel. Az első csúcsnál: 4-szer mínusz 3 mínusz 3-szor 1, az mínusz 15. Abszolút értékben a fele 7,5. A másiknál mínusz 12 plusz 27, az is 15.',
        show: telj(ELL(`${tort('|4 · (−3) − 3 · 1|', 2)} = 7,5;      ${tort('|4 · (−3) − 3 · (−9)|', 2)} = 7,5`)) },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a telek', steps: [
      { say: 'És itt a videó eleji kérdés! A telek sarkai 0; 0, 8; 1, 10; 6 és 3; 8, egy egység 10 méter. Vágd ketté az AC átlóval!',
        show: [GR('t', FT, 'négyszög alakú telek a koordináta-rendszerben', 560), cs('t', { mutat: ['a'] }), sor('blue', '1', `${AV('AB')}${kk(8, 1)},   ${AV('AC')}${kk(10, 6)},   ${AV('AD')}${kk(3, 8)}`)] },
      { say: 'Az ABC háromszög: 8-szor 6 mínusz 1-szer 10, az 38, a fele 19.', show: sor('red', '2', `T₁ = ${tort('|8 · 6 − 1 · 10|', 2)} = 19`) },
      { say: 'Az ACD háromszög: 10-szer 8 mínusz 6-szor 3, az 62, a fele 31.', show: sor('red', '3', `T₂ = ${tort('|10 · 8 − 6 · 3|', 2)} = 31`) },
      { say: 'Összesen 50 területegység. De vigyázz: egy területegység 10-szer 10, vagyis 100 négyzetméter! A telek 5000 négyzetméter, fél hektár.', show: valasz('50 · 100 m² = <b>5000 m²</b>') },
      { say: 'Így dolgoznak a térképprogramok is: a sokszöget háromszögekre bontják, és összeadják a területüket.', show: telj(jegyzet('1 egység = 10 m   ⟶   1 területegység = 100 m², nem 10 m²!')) },
    ] },
    // 14
    { kicker: '6. feladat', title: 'A parabola legközelebbi pontja', steps: [
      KARTYA('A hatodik feladat. Az y egyenlő x négyzet egyenletű parabolának melyik pontja van a legközelebb az y egyenlő 2x mínusz 4 egyeneshez, és mekkora ez a távolság?',
        6, 3, GY, null, 'Az y = x² egyenletű parabola melyik pontja van a legközelebb az y = 2x − 4 egyenletű egyeneshez? Mekkora ez a legkisebb távolság?'),
      { say: 'Az ötlet: a parabola egy pontja x; x négyzet. Írd fel ennek a távolságát az egyenestől, és keresd a legkisebb értéket!', show: sor('blue', '💡', `a pont: ${kk('x', 'x²')}   ⟶   d(x)   ⟶   minimum`) },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: teljes négyzet a számlálóban', steps: [
      { say: 'Rendezd nullára az egyenest! Kivonok y-t: 2x mínusz y mínusz 4 egyenlő nulla. A normálvektor 2; mínusz 1, a hossza gyök 5.',
        show: [GR('a', F6, 'az y = x² parabola és az y = 2x − 4 egyenes', 540), lev('y', '2x − 4', '− y'), lev('0', '2x − y − 4', `|${V('n')}| = √5`)] },
      { say: 'Az y helyére x négyzetet írva a számláló 2x mínusz x négyzet mínusz 4 abszolút értéke. Ez ugyanaz, mint x négyzet mínusz 2x plusz 4 abszolút értéke.',
        show: [lev('d(x)', tort('|2x − x² − 4|', '√5'), null, { uj: true, tone: 'purple' }), lev('', tort('|x² − 2x + 4|', '√5'), 'teljes négyzet', { tone: 'purple' })] },
      { say: 'Teljes négyzet: x mínusz 1 a négyzeten, plusz 3. Ez mindig pozitív, ezért az abszolút érték elhagyható.',
        show: lev('', tort('(x − 1)² + 3', '√5'), null, { tone: 'purple' }) },
      { say: 'Akkor a legkisebb, ha x egyenlő 1. A pont az 1; 1, a távolság 3 per gyök 5, körülbelül 1,34.', show: [cs('a', { mutat: ['d'] }), valasz(`<b>${pt('P', 1, 1)}</b>,   d = ${tort(3, '√5')} ≈ <b>1,34</b>`)] },
      { say: 'Ellenőrzés: a legközelebbi pontban az érintő párhuzamos az egyenessel. Az x négyzet deriváltja 2x, és ez x egyenlő 1-nél tényleg 2.', show: [cs('a', { mutat: ['er'] }), telj(ELL('az érintő meredeksége 2x = 2   ⟶   x = 1;   párhuzamos az egyenessel'))] },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Háromszög a háromszögben', steps: [
      KARTYA('A hetedik a legösszetettebb. Az ABC háromszög csúcsai A mínusz 3; mínusz 2, B 6; 1, C 0; 7. A P az AB oldal A-hoz, a Q a BC oldal B-hez, az R a CA oldal C-hez közelebbi harmadolópontja. a) Add meg a P, Q, R pontot! b) Hányad része a PQR háromszög területe az ABC-ének? c) Igazold, hogy a két háromszög súlypontja ugyanaz!',
        7, 3, GY, null, 'Az ABC háromszög csúcsai A(−3; −2), B(6; 1), C(0; 7). Az AB, BC, CA oldalnak rendre az A-hoz, B-hez, C-hez közelebbi harmadolópontja P, Q, R.\na)  Add meg a P, Q és R pont koordinátáit!\nb)  Hányad része a PQR háromszög területe az ABC háromszög területének?\nc)  Igazold, hogy a két háromszög súlypontja ugyanaz a pont!'),
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: harmadok körben', steps: [
      { say: 'Lépj minden oldalon egy harmadot! Az AB harmada 3; 1, így P 0; mínusz 1. A BC harmada mínusz 2; 2, így Q 4; 3. A CA harmada mínusz 1; mínusz 3, így R mínusz 1; 4.',
        show: [GR('a', F7, 'az A(−3; −2), B(6; 1), C(0; 7) háromszög', 560), cs('a', { mutat: ['pqr'] }), sor('amber', 'a', `<b>${pt('P', 0, -1)},   ${pt('Q', 4, 3)},   ${pt('R', -1, 4)}</b>`)] },
      { say: 'Az ABC területe: az AB 9; 3, az AC 3; 9. 81 mínusz 9 az 72, a fele 36.', show: sor('blue', 'b', `T(ABC) = ${tort('|9 · 9 − 3 · 3|', 2)} = 36`) },
      { say: 'A PQR területe: a PQ 4; 4, a PR mínusz 1; 5. 20 plusz 4 az 24, a fele 12.', show: sor('amber', 'b', `T(PQR) = ${tort('|4 · 5 − 4 · (−1)|', 2)} = 12`) },
      { say: 'Tehát a belső háromszög területe éppen a harmada a nagyénak.', show: valasz(`${tort(12, 36)} = <b>${tort(1, 3)}</b>`) },
      { say: 'A súlypontok: az ABC-é 3 harmad és 6 harmad, vagyis 1; 2. A PQR-é szintén 3 harmad és 6 harmad: ugyanaz a pont.',
        show: [cs('a', { mutat: ['s'] }), telj(sor('purple', 'c', `${kk(tort('−3 + 6 + 0', 3), tort('−2 + 1 + 7', 3))} = ${kk(tort('0 + 4 − 1', 3), tort('−1 + 3 + 4', 3))} = <b>${kk(1, 2)}</b>`))] },
      { say: 'És ez nem véletlen: minden háromszögnél egyharmad jön ki, és a súlypont is közös marad. Ezt helyvektorokkal általánosan is be tudod bizonyítani.', show: telj(jegyzet('Minden háromszögre igaz! Próbáld ki helyvektorokkal: p + q + r = a + b + c.')) },
    ] },
    // 18
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az osztópontnál keresztbe súlyozz, és nézd meg az ábrán, a jó végponthoz van-e közelebb.', show: sor('purple', '1', 'osztópont: a <b>közelebbi</b> végpont kapja a nagyobb szorzót') },
      { say: 'A távolságképlet előtt rendezz nullára, és az abszolút értékből mindig két esetet nézz meg!', show: sor('blue', '2', 'távolság: nullára rendezés, abszolút érték ⟶ <b>két eset</b>') },
      { say: 'A területet két úton is ki tudod számolni: alappal és magassággal, vagy az egysoros képlettel. Az egyikkel számolj, a másikkal ellenőrizz!', show: sor('green', '3', 'terület: alap · magasság / 2   és   |u₁v₂ − u₂v₁| / 2') },
      { say: 'Hivatalos feladatot is találsz hozzá: a 2022. májusi hatos b) részét a 12.1-es emelt feladatvideóban oldottuk meg, a 2024. májusi nyolcas b) része pedig a 13.3-as emelt videóban jön.',
        show: sor('amber', '📚', '2022. máj. 6. b) (12.1),      2024. máj. 8. b) (13.3)      (emelt)') },
    ] },
    // 19
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét feladat! Jöjjön a házi kihívás. Az ABC háromszög csúcsai A mínusz 2; 1, B 4; 9 és C 5; 2. a) Mekkora a C-hez tartozó magasság és a terület? b) Az AB oldal melyik H pontjára igaz, hogy a CH szakasz levágja a háromszög területének a negyedét, az A csúcs felől?',
        show: telj({ t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Az ABC háromszög csúcsai A(−2; 1), B(4; 9) és C(5; 2).\na)  Mekkora a C csúcshoz tartozó magasság és a háromszög területe?\nb)  Az AB oldal melyik H pontjára igaz, hogy az AHC háromszög területe az ABC háromszög területének a negyede?' }) },
      { say: 'Segítség a b) részhez: a két háromszögnek közös a C-ből húzott magassága, ezért a területek aránya az alapok aránya.', show: jegyzet('Tipp: közös magasság ⟶ a területek aránya AH : AB.') },
      { say: 'A következő videóban az egyenes egyenlete jön. Ügyes voltál, szia!', show: eredmeny('Megvan a távolság, az arány és a terület! 💪') },
    ] },
  ],
};
