// Érettségi · 9. Sorozatok · 9.4 Számtani és mértani sorozat együtt · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/09-sorozatok/04-vegyes-sorozatok (theory.tsx, examples.tsx – emelt rész)
// Párja: ../emelt_feladatmegoldas. A középszintű videó (../tananyag) példáit nem ismétli.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak94.js.
const { sor, kiemelt, jegyzet, eredmeny, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const S = require('../abrak94');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const b = (i) => `b<sub>${i}</sub>`;

const KIEM7 = S.kiemelt(7, [1, 3, 7], { dlab: ['2d', '4d'], sz: 660 });
const KIEM9 = S.kiemelt(9, [1, 3, 9], { dlab: ['2d', '6d'], qlab: ['·3', '·3'], sz: 700 });
const HID = S.kettos(['1', '2', '4', '8', '16'], ['0', '1', '2', '3', '4'], { s: 110, g: 50, fiv: '·2', liv: '+1', mod: 'log₂', fnev: 'mértani', lnev: 'számtani' });

module.exports = {
  id: 'erettsegi_9_4_emelt_vegyes_sorozatok',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'Számtani és mértani sorozat együtt – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű folytatás: kiemelt tagok, két sorozat egyszerre, paraméter és logaritmus.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy nem állandó számtani sorozat első, harmadik és hetedik tagja mértani sorozatot alkot. Mennyi a mértani sorozat hányadosa? Fejben is kijön!',
      show: [{ t: 'iras', text: 'a₁, a₃, a₇  mértani', at: 0.25 }, { t: 'iras', text: 'q = ?', at: 0.6 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A videó első felében megmutatom, hogyan látod rá két másodperc alatt.',
      show: [{ t: 'emoji', e: '⚡', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'A témák: kiemelt tagok és a villámképlet, két sorozat egyszerre, paraméteres feladat, és a logaritmus mint híd a két sorozat között.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Kiemelt tagok, villámképlet', szo: 'kiemelt' },
        { html: 'Két sorozat egyszerre', szo: 'egyszerre' },
        { html: 'Paraméter, Viète-formulák', szo: 'paraméteres' },
        { html: 'Logaritmus híd', szo: 'logaritmus' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.4', title: 'Számtani és mértani sorozat együtt – emelt szint', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a vegyes sorozatfeladat az első rész egyik feladata, vagy egy második részes feladat egyik kérdése, 7-8 pontért. 2025-ben és 2026-ban is volt ilyen, ezeket a feladatmegoldó videóban megoldjuk.',
        show: kiemelt('purple', 'Emelt szint', 'I. vagy II. rész, <b>7–8 pont</b>   –   2025. május, 2026. október') },
      { say: 'A középszintű alaptípusokra építünk: három szám, módosítás, négy szám lánca. Ha ezek még nem mennek, nézd meg előbb a középszintű videót!',
        show: sor('blue', '1', 'alap: három szám, módosított tagok, négy szám lánca (középszintű videó)') },
      { say: 'Emelt szinten új: egy számtani sorozat távoli tagjai alkotnak mértani sorozatot, két külön sorozat paraméterei függnek össze, paraméter van a feladatban, és jön a logaritmus.',
        show: sor('purple', '2', 'új: kiemelt tagok, két sorozat egyszerre, paraméter, logaritmus') },
      { say: 'És szigorúbb az indoklás: nem oszthatsz ismeretlennel, a q egyenlő 1-et külön kell vizsgálni, a logaritmushoz pozitív számok kellenek.',
        show: jegyzet('Indoklás: nincs osztás ismeretlennel, q = 1 külön, log csak pozitív számra!') },
    ] },
    // 3
    { kicker: 'Ismétlés', title: 'A két alapeszköz', steps: [
      { say: 'Gyors ismétlés. Három szám ebben a sorrendben számtani, ha 2b egyenlő a plusz c. Mértani, ha b négyzet egyenlő ac, és egyik sem 0.',
        show: sor('blue', '1', `számtani: 2b = a + c          mértani: ${N('b')} = ac,   a, b, c ≠ 0`) },
      { say: 'Ha távoli tagok vagy összegek is szerepelnek, akkor az általános képlet kell: a n egyenlő a 1 plusz n mínusz 1-szer d, illetve b n egyenlő b 1 szorozva q az n mínusz egyediken.',
        show: sor('purple', '2', `${a('n')} = ${a(1)} + (n − 1)d          ${b('n')} = ${b(1)} · q<sup>n−1</sup>`) },
      { say: 'És egy hasznos tény: ha x, y, z mértani sorozat, és q nem 1, akkor a hányados a két különbség hányadosa: z mínusz y, per y mínusz x.',
        show: sor('green', '3', 'x, y, z mértani (q ≠ 1):   q = (z − y) / (y − x)') },
      { say: 'Miért? Mert y mínusz x egyenlő x-szer q mínusz 1, és z mínusz y egyenlő xq-szor q mínusz 1. A hányadosuk éppen q.',
        show: sor('green', '', 'y − x = x(q − 1),    z − y = xq(q − 1)   ⟶   hányadosuk: q') },
    ] },
    // 4
    { kicker: 'Kiemelt tagok', title: 'Kiemelt tagok egy számtani sorozatból', steps: [
      { say: 'A klasszikus emelt feladat: egy számtani sorozat néhány kiemelt tagja, például az első, a harmadik és a hetedik, mértani sorozatot alkot.',
        show: [{ ...A.abra('k', KIEM7, 'a számtani sorozat 1., 3. és 7. tagja'), bal: true, w: 640 }, sor('blue', '?', `${a(1)}, ${a(3)}, ${a(7)}   mértani`)] },
      { say: 'Az első és a harmadik tag között 2 lépés van, a harmadik és a hetedik között 4. A különbségek tehát 2d és 4d.',
        show: [cs('k', { szin: [['b1+b3+b7', 'sarga']], mutat: ['d0+d1'] }), sor('blue', '1', `${a(3)} − ${a(1)} = 2d,      ${a(7)} − ${a(3)} = 4d`)] },
    ] },
    // 5
    { kicker: 'Kiemelt tagok', title: 'Kiemelt tagok: a mértani feltétel', steps: [
      { say: 'A mértani feltétel: a 3 a négyzeten egyenlő a 1-szer a 7. Kibontom mindkét oldalt. Kivonok a 1 négyzetet: kiesik. Kivonok 6a 1 d-t is: 4d négyzet mínusz 2a 1 d egyenlő 0.',
        show: [lev(N(`(${a(1)} + 2d)`), `${a(1)}(${a(1)} + 6d)`, 'zárójelbontás', { tone: 'purple' }), lev(`${N(a(1))} + 4${a(1)}d + 4${N('d')}`, `${N(a(1))} + 6${a(1)}d`, `− ${N(a(1))} − 6${a(1)}d`, { tone: 'purple' }), lev(`4${N('d')} − 2${a(1)}d`, '0', '2d kiemelése', { tone: 'purple' })] },
      { say: 'Kiemelek: 2d-szer 2d mínusz a 1 egyenlő 0. Ne ossz d-vel! Egy szorzat akkor 0, ha valamelyik tényezője 0: két eset van.',
        show: [lev(`2d(2d − ${a(1)})`, '0', 'szorzat = 0', { tone: 'purple' }), sor('purple', '•', `d = 0   vagy   ${a(1)} = 2d`)] },
      { say: 'd egyenlő 0 az állandó sorozat. Ha a sorozat nem állandó, akkor a 1 egyenlő 2d. Például d egyenlő 1-nél a sorozat 2, 3, 4, 5, 6, 7, 8, és a kiemelt tagok 2, 4, 8.',
        show: sor('green', '✓', `d = 1, ${a(1)} = 2:   2, 3, 4, 5, 6, 7, 8   ⟶   2, 4, 8   (q = 2)`) },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A villámképlet', steps: [
      { say: 'És itt a videó eleji kérdés! Az első, a harmadik és a hetedik tag mértani. Mennyi a hányados? Használd a különbségek hányadosát!',
        show: sor('blue', '❓', `${a(1)}, ${a(3)}, ${a(7)}  mértani,  d ≠ 0:   q = ?`) },
      { say: 'q egyenlő a 7 mínusz a 3, per a 3 mínusz a 1. Ez 4d per 2d, vagyis 2. A d-től és az a 1-től független!',
        show: [lev('q', tort(`${a(7)} − ${a(3)}`, `${a(3)} − ${a(1)}`), 'a különbségek hányadosa', { tone: 'purple' }), lev('', `${tort('4d', '2d')} = 2`, 'd ≠ 0', { tone: 'purple' })] },
      { say: 'Általában is: ha az r-edik, k-adik és m-edik tag mértani, és d nem 0, akkor q a lépésszámok hányadosa: m mínusz k, per k mínusz r.',
        show: telj(kiemelt('purple', 'Villámképlet', `${a('r')}, ${a('k')}, ${a('m')} mértani, d ≠ 0   ⟹   <b>q = (m − k) / (k − r)</b>`)) },
      { say: 'A válasz tehát 2. Fejben: a hetedik és a harmadik között 4 lépés, a harmadik és az első között 2. Négy per kettő!',
        show: eredmeny('q = 4 : 2 = 2') },
      { say: 'Vigyázz: a villámképlet ellenőrzésre és gyors irányjelzésre jó. Az érettségin írd fel az egyenletet is, és zárd ki indokolva a d egyenlő 0-t!',
        show: jegyzet('Dolgozatban: egyenlet + kiemelés + d = 0 indokolt kizárása. A villámképlet a gyors ellenőrzés.') },
    ] },
    // 7
    { kicker: 'Kiemelt tagok', title: 'Kidolgozott példa', steps: [
      { say: 'Egy nem állandó számtani sorozat első öt tagjának összege 45. Az első, a harmadik és a kilencedik tag ebben a sorrendben mértani sorozatot alkot. Mennyi az első tag és a különbség?',
        show: [{ ...A.abra('p', KIEM9, 'a számtani sorozat 1., 3. és 9. tagja'), bal: true, w: 700 }, sor('blue', '?', `${a(1)} + … + ${a(5)} = 45;     ${a(1)}, ${a(3)}, ${a(9)}  mértani`), cs('p', { szin: [['b1+b3+b9', 'sarga']] })] },
      { say: 'Az öt tag összege a középső tag ötszöröse. Osztok 5-tel: a 3 egyenlő 9, vagyis a 1 plusz 2d egyenlő 9.', show: [lev(`5 · ${a(3)}`, '45', ': 5'), lev(a(3), '9', `${a(3)} = ${a(1)} + 2d`), lev(`${a(1)} + 2d`, '9', 'I.')] },
    ] },
    // 8
    { kicker: 'Kiemelt tagok', title: 'Kidolgozott példa: a mértani feltétel', steps: [
      { say: 'A mértani feltétel: a 1 plusz 2d a négyzeten egyenlő a 1-szer a 1 plusz 8d. Kibontom, és kivonok a 1 négyzetet meg 8a 1 d-t: 4d négyzet mínusz 4a 1 d egyenlő 0. Kiemelek 4d-t.',
        show: [lev(N(`(${a(1)} + 2d)`), `${a(1)}(${a(1)} + 8d)`, 'zárójelbontás', { tone: 'purple' }), lev(`${N(a(1))} + 4${a(1)}d + 4${N('d')}`, `${N(a(1))} + 8${a(1)}d`, `− ${N(a(1))} − 8${a(1)}d`, { tone: 'purple' }), lev(`4${N('d')} − 4${a(1)}d`, '0', '4d kiemelése', { tone: 'purple' }), lev(`4d(d − ${a(1)})`, '0', 'd ≠ 0', { tone: 'purple' })] },
      { say: 'A sorozat nem állandó, d nem 0, tehát d egyenlő a 1. A villámképlet is ezt adja: q egyenlő 6 per 2, 3.',
        show: lev('d', a(1), 'villámképlet: q = 6 : 2 = 3', { tone: 'purple' }) },
      { say: 'Beírom az első egyenletbe d helyére a 1-et: 3a 1 egyenlő 9, tehát a 1 egyenlő 3, és d egyenlő 3. Ellenőrzés: a kiemelt tagok 3, 9, 27, és az öt tag összege 45.',
        show: [lev(`${a(1)} + 2${a(1)}`, '9', 'I.-be írva,   : 3', { uj: true, tone: 'green' }), lev(a(1), '3', 'd = 3', { tone: 'green' }), sor('green', '✓', `3, 9, 27 (q = 3);    3 + 6 + 9 + 12 + 15 = 45`)] },
    ] },
    // 9
    { kicker: 'Kiemelt tagok', title: 'Mikor nincs valódi megoldás?', steps: [
      { say: 'Lehet-e egy nem állandó számtani sorozat első, harmadik és ötödik tagja mértani sorozat?', show: sor('blue', '?', `${a(1)}, ${a(3)}, ${a(5)}  mértani,  d ≠ 0 ?`) },
      { say: 'A villámképlet szerint q egyenlő 5 mínusz 3, per 3 mínusz 1, az 1. De q egyenlő 1 azt jelenti, hogy a három tag egyenlő, vagyis d egyenlő 0.',
        show: sor('purple', '1', 'q = (5 − 3)/(3 − 1) = 1   ⟶   a három tag egyenlő   ⟶   d = 0') },
      { say: 'Ez nem meglepő: az első, harmadik és ötödik tag maga is számtani sorozat. A középszintű videóban láttuk: ami egyszerre számtani és mértani, az csak állandó lehet.',
        show: sor('green', '2', `${a(1)}, ${a(3)}, ${a(5)} maga is számtani (2d)   ⟶   csak az állandó sorozat jó`) },
      { say: 'A szabály: egyenlő közű tagok csak az állandó sorozatban lehetnek mértaniak. Ha a lépésszámok különböznek, van valódi megoldás.',
        show: eredmeny('Egyenlő lépésközű kiemelt tagok ⟶ csak d = 0') },
    ] },
    // 10
    { kicker: 'Két sorozat', title: 'Egy számtani és egy mértani sorozat', steps: [
      { say: 'Most két külön sorozat. Egy számtani és egy mértani sorozat első tagja 2, és a második tagjuk is egyenlő. A mértani sorozat első három tagjának összege 2-vel nagyobb, mint a számtanié. Melyik ez a két sorozat?',
        show: sor('blue', '?', `${a(1)} = ${b(1)} = 2,    ${a(2)} = ${b(2)},    ${b(1)} + ${b(2)} + ${b(3)} = ${a(1)} + ${a(2)} + ${a(3)} + 2`) },
      { say: 'Négy ismeretlen helyett kettő marad: d és q. A második tagok egyenlők: 2 plusz d egyenlő 2q. Kivonok 2-t: d egyenlő 2q mínusz 2.',
        show: [lev('2 + d', '2q', '− 2'), lev('d', '2q − 2')] },
      { say: 'A számtani sorozat első három tagjának összege 6 plusz 3d. Beírom a d-t: 6 plusz 6q mínusz 6, ez 6q. A mértanié 2 plusz 2q plusz 2q négyzet.',
        show: [lev(`${a(1)} + ${a(2)} + ${a(3)}`, '6 + 3(2q − 2) = 6q', null, { uj: true }), lev(`${b(1)} + ${b(2)} + ${b(3)}`, `2 + 2q + 2${N('q')}`)] },
    ] },
    // 11
    { kicker: 'Két sorozat', title: 'Két sorozat: az egyenlet', steps: [
      { say: 'A feltétel: 2 plusz 2q plusz 2q négyzet egyenlő 6q plusz 2. Kivonok 6q-t és 2-t: 2q négyzet mínusz 4q egyenlő 0. Kiemelek 2q-t. A q egyenlő 0 nem lehet mértani sorozat hányadosa, így q egyenlő 2, és d egyenlő 2-ször 2 mínusz 2, az 2.',
        show: [lev(`2 + 2q + 2${N('q')}`, '6q + 2', '− 6q − 2', { tone: 'purple' }), lev(`2${N('q')} − 4q`, '0', '2q kiemelése', { tone: 'purple' }), lev('2q(q − 2)', '0', 'q ≠ 0', { tone: 'purple' }), lev('q', '2', null, { tone: 'purple' }), lev('d', '2 · 2 − 2 = 2', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: a számtani 2, 4, 6, összege 12. A mértani 2, 4, 8, összege 14, ez valóban 2-vel több.',
        show: sor('green', '✓', 'számtani: 2, 4, 6 (12)          mértani: 2, 4, 8 (14 = 12 + 2)') },
      { say: 'Ha az összegképletet használod, és q ismeretlen, a q egyenlő 1-et mindig külön vizsgáld: ott a képlet nevezője 0!',
        show: jegyzet('Sₙ = b₁(qⁿ − 1)/(q − 1) csak q ≠ 1 esetén – a q = 1-et külön nézd meg!') },
    ] },
    // 12
    { kicker: 'Paraméter', title: 'Másodfokú egyenlet gyökei sorozatban', steps: [
      { say: 'Az x négyzet mínusz 10x plusz c egyenletnek két különböző valós gyöke van, x 1 kisebb, mint x 2. Az x 1, x 2 és 32 ebben a sorrendben mértani sorozatot alkot. Mennyi c?',
        show: sor('blue', '?', `${N('x')} − 10x + c = 0,   x₁ < x₂;     x₁,  x₂,  32   mértani`) },
      { say: 'A Viète-formulák szerint x 1 plusz x 2 egyenlő 10, és x 1-szer x 2 egyenlő c. A mértani feltétel: x 2 négyzet egyenlő 32-szer x 1.',
        show: [lev('x₁ + x₂', '10', 'I.   (x₁x₂ = c)'), lev(N('x₂'), '32x₁', 'II.   (mértani)')] },
      { say: 'Az elsőből x 1 egyenlő 10 mínusz x 2. Ezt írom a másodikba: x 2 négyzet egyenlő 32-szer 10 mínusz x 2. Kibontva 320 mínusz 32 x 2, nullára rendezve x 2 négyzet plusz 32 x 2 mínusz 320 egyenlő 0.',
        show: [lev(N('x₂'), '32(10 − x₂)', 'x₁ = 10 − x₂', { uj: true, tone: 'purple' }), lev(N('x₂'), '320 − 32x₂', '+ 32x₂ − 320', { tone: 'purple' }), lev(`${N('x₂')} + 32x₂ − 320`, '0', 'megoldóképlet', { tone: 'purple' })] },
      { say: 'A gyökjel alatt 1024 plusz 1280, az 2304, a gyöke 48. A gyökök 8 és mínusz 40.',
        show: [lev('x₂', `${tort('−32 ± √(1024 + 1280)', '2')} = ${tort('−32 ± 48', '2')}`, null, { tone: 'purple' }), lev('x₂', '8   vagy   x₂ = −40', null, { tone: 'purple' })] },
    ] },
    // 13
    { kicker: 'Paraméter', title: 'Másodfokú egyenlet gyökei: a kikötések', steps: [
      { say: 'x 2 egyenlő mínusz 40-nél x 1 egyenlő 50, de akkor x 1 nem kisebb x 2-nél. Ez kiesik. x 2 egyenlő 8-nál x 1 egyenlő 2, és c egyenlő 16.',
        show: [sor('red', '✗', 'x₂ = −40 ⟶ x₁ = 50 > x₂: nem jó'), sor('green', '✓', 'x₂ = 8 ⟶ x₁ = 2,   c = 16;    2, 8, 32 (q = 4)')] },
      { say: 'Ellenőrzés: a diszkrimináns 100 mínusz 64, az 36, pozitív, tehát valóban két valós gyök van. A paraméteres feladatban ezt sose hagyd ki!',
        show: jegyzet('Paraméternél ellenőrizd: D > 0, nincs 0 tag, és minden további kikötés.') },
    ] },
    // 14
    { kicker: 'Logaritmus híd', title: 'Mértaniból számtani a logaritmussal', steps: [
      { say: 'Az emelt anyag egyik legszebb kapcsolata: a logaritmus a szorzást összeadássá alakítja. Ezért egy pozitív mértani sorozatból számtani sorozatot csinál.',
        show: [{ ...A.abra('h', HID, '1, 2, 4, 8, 16 és kettes alapú logaritmusuk: 0, 1, 2, 3, 4'), bal: true, w: 640 }, kiemelt('purple', 'A híd', 'log: szorzás ⟶ összeadás')] },
      { say: 'Nézd: 1, 2, 4, 8, 16 mértani, a hányados 2. A kettes alapú logaritmusuk 0, 1, 2, 3, 4. Ez számtani, a különbség 1, vagyis log 2 a 2-ből.',
        show: [cs('h', { mutat: ['fi0+fi1+fi2+fi3', 'fn', 'm0+m1+m2+m3+m4', 'l0+l1+l2+l3+l4', 'li0+li1+li2+li3', 'ln'] }), sor('blue', '1', 'q = 2   ⟶   d = log₂ 2 = 1')] },
      { say: 'Általában: ha a n pozitív tagú mértani sorozat, akkor log a n számtani, és a különbsége a q logaritmusa. Bizonyítás: két szomszédos tag logaritmusának különbsége a hányadosuk logaritmusa, az pedig állandó.',
        show: sor('purple', '2', `log ${a('n+1')} − log ${a('n')} = log (${a('n+1')} / ${a('n')}) = log q   – állandó`) },
      { say: 'Visszafelé is működik: ha a n számtani, akkor 3 az a n-ediken mértani, a hányadosa 3 a d-ediken.',
        show: sor('purple', '3', `${a('n')} számtani (d)   ⟶   3<sup>${a('n')}</sup> mértani,   q = 3<sup>d</sup>`) },
      { say: 'A feltétel: a tagok pozitívak legyenek, különben a logaritmus nincs értelmezve!',
        show: jegyzet('Csak <b>pozitív</b> tagú mértani sorozatra! (q > 0)') },
    ] },
    // 15
    { kicker: 'Logaritmus híd', title: 'Összeg helyett a középső tag', steps: [
      { say: 'Egy pozitív tagú mértani sorozatban a tagok kettes alapú logaritmusainak összege az első hét tagra 21, és a 6 egyenlő 32-szer a 1. Mennyi a 1 és q?',
        show: sor('blue', '?', `log₂ ${a(1)} + log₂ ${a(2)} + … + log₂ ${a(7)} = 21;      ${a(6)} = 32 ${a(1)}`) },
      { say: 'A logaritmusok számtani sorozatot alkotnak. Páratlan sok tag összege a középső tag és a tagszám szorzata: hétszer log 2 a 4 egyenlő 21. Osztok 7-tel: log 2 a 4 egyenlő 3, tehát a 4 egyenlő 2 a harmadikon, 8.',
        show: [lev(`7 · log₂ ${a(4)}`, '21', ': 7'), lev(`log₂ ${a(4)}`, '3', 'a logaritmus definíciója'), lev(a(4), '2<sup>3</sup> = 8')] },
      { say: 'A második feltételből a 1-szer q az ötödiken egyenlő 32-szer a 1. Az a 1 pozitív, oszthatunk vele: q az ötödiken 32. Ötödik gyököt vonok: q egyenlő 2.',
        show: [lev(`${a(1)}q<sup>5</sup>`, `32${a(1)}`, `: ${a(1)}   (${a(1)} &gt; 0)`, { uj: true, tone: 'purple' }), lev('q<sup>5</sup>', '32', '5. gyök', { tone: 'purple' }), lev('q', '2', null, { tone: 'purple' })] },
    ] },
    // 16
    { kicker: 'Logaritmus híd', title: 'Az első tag és a tanulság', steps: [
      { say: 'Végül az első tag: a 4 egyenlő a 1-szer 2 a köbön, tehát a 1-szer 8 egyenlő 8, a 1 egyenlő 1. Ellenőrzés: a sorozat 1, 2, 4, 8, 16, 32, 64, a logaritmusok összege 0-tól 6-ig 21.',
        show: [lev(`${a(1)} · 2<sup>3</sup>`, '8', ': 8', { tone: 'green' }), lev(a(1), '1', null, { tone: 'green' }), sor('green', '✓', `1, 2, 4, …, 64;    0 + 1 + … + 6 = 21;    ${a(6)} = 32 ✓`)] },
      { say: 'Itt szabad volt a 1-gyel osztani, mert pozitív. Az indoklást írd le!', show: jegyzet('Osztás ismeretlennel csak akkor, ha <b>biztosan nem 0</b> – és írd le, miért!') },
      { say: 'A páratlan sok tag szimmetriája a mértani sorozatban is működik, csak szorzattal: öt tag szorzata a középső tag ötödik hatványa.',
        show: sor('purple', '💡', `számtani: ${a(1)} + … + ${a('2k−1')} = (2k − 1) · ${a('k')}          mértani: ${b(1)} · … · ${b('2k−1')} = ${b('k')}<sup>2k−1</sup>`) },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy nem állandó számtani sorozat második, negyedik és nyolcadik tagja mértani sorozatot alkot, és az első három tag összege 24. Mennyi az első tag és a különbség? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Egy nem állandó számtani sorozat 2., 4. és 8. tagja ebben a sorrendben mértani sorozatot alkot, és ${a(1)} + ${a(2)} + ${a(3)} = 24. Határozd meg a sorozat első tagját és különbségét!` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'A villámképlet: q egyenlő 8 mínusz 4, per 4 mínusz 2, az 2. Tehát a 4 egyenlő 2-szer a 2.', show: sor('blue', '•', `q = (8 − 4)/(4 − 2) = 2   ⟶   ${a(4)} = 2${a(2)}`) },
      { say: 'Egyenlettel: a 1 plusz 3d egyenlő 2-szer a 1 plusz d. Kibontom, és kivonok a 1-et meg 2d-t: d egyenlő a 1.',
        show: [lev(`${a(1)} + 3d`, `2(${a(1)} + d)`, 'zárójelbontás', { tone: 'purple' }), lev(`${a(1)} + 3d`, `2${a(1)} + 2d`, `− ${a(1)} − 2d`, { tone: 'purple' }), lev('d', a(1), null, { tone: 'purple' })] },
      { say: 'Az első három tag összege 3a 1 plusz 3d. A d helyére a 1-et írok: 6a 1 egyenlő 24. Osztok 6-tal: a 1 egyenlő 4.',
        show: [lev(`3${a(1)} + 3d`, '24', `d = ${a(1)}`, { uj: true, tone: 'purple' }), lev(`6${a(1)}`, '24', ': 6', { tone: 'purple' }), lev(a(1), '4', null, { tone: 'purple' })] },
      { say: 'Tehát a 1 egyenlő 4, d egyenlő 4. Ellenőrzés: a 2, a 4, a 8 a 8, 16, 32, ez mértani, a hányados 2.',
        show: [sor('green', '✓', `${a(2)} = 8,  ${a(4)} = 16,  ${a(8)} = 32   (q = 2);     4 + 8 + 12 = 24`), eredmeny(`${a(1)} = 4,    d = 4`)] },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: osztás d-vel vagy a 1-gyel indoklás nélkül. Emelj ki, és a 0 esetet külön vizsgáld!',
        show: sor('red', '1', `4d(d − ${a(1)}) = 0:   d = 0 külön eset – kizárni csak indokolva!`) },
      { say: 'A második: a mértani összegképletet q egyenlő 1-nél is használod. Ott a nevező 0, ezt az esetet külön kell nézni.', show: sor('red', '2', 'Sₙ képlete: q ≠ 1   –   a q = 1 külön!') },
      { say: 'A harmadik: logaritmust veszel, pedig a tagok nem biztosan pozitívak.', show: sor('red', '3', 'log aₙ csak aₙ > 0 esetén') },
      { say: 'A negyedik: paraméteres feladatban kimarad a diszkrimináns, vagy egy kikötés, például x 1 kisebb x 2-nél.', show: sor('red', '4', 'paraméter: D > 0? x₁ < x₂? nincs 0 tag?') },
      { say: 'Az ötödik: a villámképlettel kapott q-t indoklás nélkül írod le. Ellenőrzésre kiváló, de a dolgozatban az egyenlet is kell.', show: sor('red', '5', 'villámképlet: ellenőrzés – a levezetés is kell') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Kiemelt tagok: írd fel az általános taggal, emelj ki, a d egyenlő 0 külön eset.', show: sor('blue', '1', `kiemelt tagok: ${a(1)} + (n − 1)d, kiemelés, d = 0 külön`) },
      { say: 'A villámképlet: q egyenlő m mínusz k, per k mínusz r.', show: sor('purple', '2', 'q = (m − k) / (k − r)') },
      { say: 'Két sorozat egyszerre: a közös tagokból fejezd ki az egyik paramétert a másikkal.', show: sor('green', '3', 'két sorozat: közös tag ⟶ d kifejezése q-val') },
      { say: 'Logaritmus híd: pozitív mértani sorozat logaritmusa számtani, a különbsége log q.', show: sor('amber', '4', 'log(mértani) = számtani,   d = log q') },
      { say: 'A következő videóban emelt szintű feladatokat oldunk meg, köztük két igazi érettségi feladatot. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt feladatok! 💪') },
    ] },
  ],
};
