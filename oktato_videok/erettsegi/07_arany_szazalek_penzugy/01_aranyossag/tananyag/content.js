// Érettségi · 7. Arány, százalék, pénzügyek · 7.1 Egyenes és fordított arányosság, arányos osztás · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/07-arany-szazalek-penzugy/01-aranyossag (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20.
const { sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const K = (s) => `<span style="background:#ffdf80;border-radius:12px;padding:0 12px">${s}</span>`;   // az állandó kiemelve
const VON = A.VON;

// ---- aránypár: a külső és a belső tagok íve; kulcsok: t (a szöveg, látszik), k (külső ív), b (belső ív), e (a szorzatok egyenlősége) ----
const ARANYPAR = A.svg(900, 420,
  A.resz('t', [['4', 150], [':', 255], ['7', 360], ['=', 450], ['x', 540], [':', 645], ['21', 750]].map(([s, x]) => A.tx(x, 170, s, 84)).join(''))
  + A.resz('k', A.huz('M150 112 Q450 0 750 112', A.TON.blue, 6) + A.tx(450, 28, 'külső tagok: 4 és 21', 32, { c: A.TON.blue, halo: true }), true)
  + A.resz('b', A.huz('M360 228 Q450 310 540 228', A.TON.amber, 6) + A.tx(450, 312, 'belső tagok: 7 és x', 32, { c: A.TON.amber, halo: true }), true)
  + A.resz('e', A.tx(450, 385, '4 · 21 = 7 · x', 50, { c: A.TON.green }), true), 640);

// ---- arányos osztás szalaggal: reszek = [{ n, nev, szin, ertek }]; kulcsok: keret, r0 … (a rész színe és neve), v0 … (az összeg), e (1 rész) ----
function SZALAG(reszek, egys, o = {}) {
  const N = reszek.reduce((s, r) => s + r.n, 0), U = o.u || Math.floor(840 / N), X0 = 30, Y = 90, H = 100, W = X0 * 2 + N * U;
  let x = X0, body = '';
  reszek.forEach((r, i) => {
    body += A.resz('r' + i, `<rect data-sz="" x="${x}" y="${Y}" width="${r.n * U}" height="${H}" fill="${A.C[r.szin]}"/>` + A.tx(x + r.n * U / 2, Y + H / 2, r.nev, 34), true);
    body += A.resz('v' + i, A.tx(x + r.n * U / 2, Y + H + 44, r.ertek, 36, { c: A.TON.green }), true);
    x += r.n * U;
  });
  let vonal = `<rect x="${X0}" y="${Y}" width="${N * U}" height="${H}" fill="none" stroke="${VON}" stroke-width="5"/>`;
  for (let i = 1; i < N; i++) vonal += `<path d="M${X0 + i * U} ${Y}V${Y + H}" stroke="${VON}" stroke-width="2" stroke-dasharray="8 7"/>`;
  x = X0; reszek.slice(0, -1).forEach((r) => { x += r.n * U; vonal += `<path d="M${x} ${Y - 8}V${Y + H + 8}" stroke="${VON}" stroke-width="6"/>`; });
  body += A.resz('keret', vonal);
  body += A.resz('e', `<path d="M${X0} ${Y - 12}V${Y - 24}H${X0 + U}V${Y - 12}" fill="none" stroke="${A.TON.purple}" stroke-width="4"/>` + A.tx(X0, Y - 52, egys, 34, { c: A.TON.purple, a: 'start' }), true);
  return A.svg(W, Y + H + 80, body, o.sz || 900);
}
const OSZTAS = SZALAG([{ n: 2, nev: 'Anna', szin: 'kek', ertek: '12 000' }, { n: 5, nev: 'Bence', szin: 'sarga', ertek: '30 000' }, { n: 7, nev: 'Csilla', szin: 'zold', ertek: '42 000' }], '1 rész = 84 000 : 14 = 6000 Ft');

// ---- grafikonok a közös függvény-segéddel ----
const EGYENES = G.koord({ from: -0.6, to: 9, lo: -700, hi: 6800, lepesX: 1, lepesY: 1000, sz: 620,
  gorbek: [{ k: 'f', f: (x) => 700 * x, from: 0, szin: 'kek' },
    { k: 'g', f: (x) => 1000 + 500 * x, from: 0, szin: 'piros', szag: true }],
  pontok: [{ k: 'p', x: 2, y: 1400 }, { k: 'q', x: 3, y: 2100 }, { k: 'r', x: 5, y: 3500 }, { k: 's', x: 8, y: 5600 },
    { k: 'o', x: 0, y: 0, szin: 'zold', cimke: 'origó', fent: false }] });
const HIPERBOLA = G.koord({ from: -0.6, to: 20, lo: -0.6, hi: 20, lepes: 2, racs: false, sz: 600,
  gorbek: [{ k: 'f', f: (x) => 36 / x, from: 1.7, szin: 'lila', nev: 'x · y = 36', nevX: 14 }],
  pontok: [[2, 18], [3, 12], [4, 9], [6, 6], [9, 4], [12, 3], [18, 2]].map(([x, y], i) => ({ k: 'p' + i, x, y })),
  vonalak: [{ k: 'v1', x1: 3, y1: 0, x2: 3, y2: 12 }, { k: 'v1b', x1: 0, y1: 12, x2: 3, y2: 12 },
    { k: 'v2', x1: 9, y1: 0, x2: 9, y2: 4, szin: 'zold' }, { k: 'v2b', x1: 0, y1: 4, x2: 9, y2: 4, szin: 'zold' }] });
const O5 = '1.3fr 1fr 1fr 1fr 1fr';

module.exports = {
  id: 'erettsegi_7_1_aranyossag',
  course: 'Érettségi · 7. Arány, százalék, pénzügyek',
  lesson: 'Egyenes és fordított arányosság, arányos osztás',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az arányosságról lesz szó: ez az a téma, amit a boltban, a konyhában és a térképen is használsz.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! 3 ember 3 nap alatt 3 kerítést fest le. Hány kerítést fest le 6 ember 6 nap alatt? Gondold végig, mielőtt rávágod, hogy 6!',
      show: [{ t: 'emojik', e: ['👷', '🎨'], at: 0.1 }, { t: 'iras', text: '3 ember · 3 nap → 3 kerítés', at: 0.3 }, { t: 'iras', text: '6 ember · 6 nap → ?', at: 0.6 }] },
    { say: 'A megoldást a videóban megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: arány és aránypár, egyenes és fordított arányosság a grafikonjukkal, hogyan ismered fel, melyik melyik, arányos osztás, és méretarány.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Arány, aránypár', szo: 'aránypár' },
        { html: 'Egyenes és fordított arányosság', szo: 'egyenes' },
        { html: 'Felismerés', szo: 'felismered' },
        { html: 'Arányos osztás, méretarány', szo: 'osztás' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 7. Arány, százalék, pénzügyek · 7.1', title: 'Egyenes és fordított arányosság, arányos osztás', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az arányosság szinte minden középszintű feladatsorban előjön, legtöbbször gyors, 2-4 pontos feladatként.', show: kiemelt('blue', 'Szinte minden feladatsorban', 'Gyors pontok, ha tudod, melyik arányosságról van szó.') },
      { say: 'Az első részben: térkép, recept, munkások és napok, egy háromszög szögei adott arányban.', show: sor('green', '1', 'I. rész: térkép, recept, munkások és napok, szögek aránya – 2–4 pont') },
      { say: 'A második részben egy nagyobb feladat egyik lépése: nyereség felosztása, alaprajz, telek, fogyasztás.', show: sor('purple', '2', 'II. rész: felosztás, alaprajz, telek, fogyasztás') },
      { say: 'Három dolgon múlik a pont: egyenes vagy fordított, azonos mértékegység, és felismered-e, ha egyik sem.', show: jegyzet('A kulcs: egyenes vagy fordított? · azonos mértékegység · vigyázz, ha egyik sem!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Arány és egyszerűsítés', steps: [
      { say: 'Két szám aránya, a az b-hez, nem más, mint a hányadosuk: a per b. Két arány akkor egyenlő, ha a hányadosuk egyenlő.', show: kiemelt('blue', 'Arány', `a : b = ${T('a', 'b')}   (b ≠ 0)          például   6 : 9 = 2 : 3`) },
      { say: 'Egy arány nem változik, ha mindkét tagját ugyanazzal a számmal szorzod vagy osztod. 24 az 36-hoz: osztok 12-vel, 2 a 3-hoz.', show: sor('blue', '1', '24 : 36 = 2 : 3      (mindkettőt osztom 12-vel)') },
      { say: 'Tizedes törtnél szorozz tízzel: 0,6 az 1,5-höz egyenlő 6 a 15-höz, az pedig 2 az 5-höz.', show: sor('blue', '2', '0,6 : 1,5 = 6 : 15 = 2 : 5') },
      { say: 'Törteknél a közös nevezővel szorzunk: egyketted az kétötödhöz, szorozva tízzel, 5 a 4-hez.', show: sor('purple', '3', `${T('1', '2')} : ${T('2', '5')} = 5 : 4      (mindkettőt szorzom 10-zel)`) },
      { say: 'Fontos: két hosszúság arányát csak azonos mértékegységben írhatod fel! 75 centi a 3 méterhez nem 25 az 1-hez. Előbb váltsd át: 75 a 300-hoz, vagyis 1 a 4-hez.', show: sor('red', '!', '75 cm : 3 m = 75 cm : 300 cm = 1 : 4      (nem 25 : 1!)') },
      { say: 'És a sorrend is számít. Ha a lányok és a fiúk arányát kérdezik, a lányok jönnek előre. Fordítva a reciprokát kapod.', show: jegyzet('A sorrend számít: „lányok és fiúk aránya” = lányok : fiúk') },
    ] },
    // 4
    { kicker: 'Aránypár', title: 'Aránypár és keresztbeszorzás', steps: [
      { say: 'Két egyenlő arány együtt az aránypár. Például 4 a 7-hez úgy, mint x a 21-hez.', show: [{ ...A.abra('ap', ARANYPAR, 'a 4 : 7 = x : 21 aránypár'), bal: true, w: 640 }, sor('blue', '1', 'a : b = c : d')] },
      { say: 'A szélén álló két szám a két külső tag: 4 és 21.', show: [cs('ap', { mutat: ['k'] }), sor('blue', '2', 'külső tagok: a és d')] },
      { say: 'A középen álló kettő a két belső tag: 7 és x.', show: [cs('ap', { mutat: ['b'] }), sor('amber', '3', 'belső tagok: b és c')] },
      { say: 'Az aránypár alaptulajdonsága: a külső tagok szorzata egyenlő a belső tagok szorzatával. Ez a keresztbeszorzás.', show: [cs('ap', { mutat: ['e'] }), eredmeny('a · d = b · c')] },
      { say: 'Itt a külső tagok szorzata 4-szer 21, a belsőké 7-szer x. Tehát 84 egyenlő 7x. Mindkét oldalt elosztjuk 7-tel: x egyenlő 12.', show: [lev('4 · 21', '7 · x'), lev('84', '7x', ': 7'), lev('12', 'x')] },
    ] },
    // 5
    { kicker: 'Aránypár', title: 'Egyszerűsíts szorzás előtt!', steps: [
      { say: 'Egy jó tipp: egyszerűsíts szorzás előtt! 15 a 25-höz úgy, mint x a 40-hez. A 15 a 25-höz az 3 az 5-höz.', show: [lev('15 : 25', 'x : 40', 'egyszerűsítés 5-tel'), lev('3 : 5', 'x : 40', 'keresztbeszorzás')] },
      { say: 'Most jön a keresztbeszorzás: 3-szor 40 egyenlő 5-ször x, vagyis 120 egyenlő 5x.', show: [lev('3 · 40', '5 · x'), lev('120', '5x', ': 5')] },
      { say: 'Osztunk 5-tel: x egyenlő 24.', show: lev('24', 'x') },
      { say: 'Ellenőrzés: 24 a 40-hez, osztva 8-cal, az 3 az 5-höz. Stimmel.', show: ELL('24 : 40 = 3 : 5 = 15 : 25 ✓') },
    ] },
    // 6
    { kicker: 'Egyenes arányosság', title: 'Egyenes arányosság: a hányados állandó', steps: [
      { say: 'A piacon a szőlő ára egyenesen arányos a tömegével. Nézzük a táblázatot: 2 kiló 1400 forint, 3 kiló 2100, 5 kiló 3500, 8 kiló 5600.',
        show: [fej(['tömeg (kg)', '2', '3', '5', '8'], O5), tabla(['ár (Ft)', '1400', '2100', '3500', '5600'], O5)] },
      { say: 'Osszuk el minden oszlopban az árat a tömeggel! Mindenhol 700 jön ki: ennyi egy kiló ára. A hányados állandó.', show: tabla(['ár : tömeg', K('700'), K('700'), K('700'), K('700')], O5) },
      { say: 'Ez az egyenes arányosság: két mennyiség hányadosa állandó. Képlettel y egyenlő c-szer x, a c az arányossági tényező.', show: kiemelt('blue', 'Egyenes arányosság', `${T('y', 'x')} = c   (állandó)      ⟺      y = c · x`) },
      { say: 'Ha az egyik a kétszeresére, háromszorosára nő, a másik is a kétszeresére, háromszorosára nő.', show: sor('blue', '1', 'x kétszeres ⟶ y is kétszeres;      x feleakkora ⟶ y is feleakkora') },
      { say: 'Hány kiló szőlőt kapsz 4900 forintért? 4900 osztva 700-zal, az 7 kiló.', show: sor('green', '2', '4900 : 700 = 7 kg') },
      { say: 'Ellenőrzés: 7-szer 700 az 4900. Stimmel.', show: ELL('7 · 700 = 4900 ✓') },
    ] },
    // 7
    { kicker: 'Egyenes arányosság', title: 'Grafikonja: origón átmenő egyenes', steps: [
      { say: 'Ábrázoljuk a táblázat pontjait! A vízszintes tengelyen a tömeg, a függőlegesen az ár.', show: [{ ...A.abra('eg', EGYENES, 'koordináta-rendszer, a tömeg és az ár'), bal: true, w: 620 }, sor('blue', '1', 'pontok: (2; 1400), (3; 2100), (5; 3500), (8; 5600)')] },
      { say: 'A pontok egy egyenesen vannak.', show: cs('eg', { mutat: ['p', 'q', 'r', 's'] }) },
      { say: 'Ez az egyenes az y egyenlő 700x grafikonja, és átmegy az origón: nulla kiló szőlő nulla forint.', show: [cs('eg', { mutat: ['f', 'o'] }), sor('blue', '2', 'y = 700x:   origón átmenő egyenes')] },
      { say: 'Az egyenes arányosság grafikonja mindig origón átmenő egyenes. A meredeksége éppen az arányossági tényező.', show: eredmeny('egyenes arányosság ⟶ origón átmenő egyenes') },
      { say: 'Figyeld a piros vonalat! Egy szállítás 1000 forint alapdíjból és kilónként 500 forintból áll. Ez is egyenes, és együtt nő, de nem megy át az origón.', show: [cs('eg', { mutat: ['g'] }), sor('red', '3', 'y = 500x + 1000:   alapdíj van, nem megy át az origón')] },
      { say: 'Ezért nem egyenes arányosság: 2 kiló 2000 forint, 4 kiló 3000, nem a duplája. Az alapdíj elrontja.', show: jegyzet('Alapdíj esetén nincs egyenes arányosság: 2 kg → 2000 Ft, 4 kg → 3000 Ft, nem a dupla!') },
    ] },
    // 8
    { kicker: 'Fordított arányosság', title: 'Fordított arányosság: a szorzat állandó', steps: [
      { say: 'Egy házat 4 festő 9 nap alatt fest ki. Ha több festő dolgozik, kevesebb nap kell. Nézzük a táblázatot!',
        show: [fej(['festők', '2', '3', '4', '6', '9'], '1.3fr 1fr 1fr 1fr 1fr 1fr'), tabla(['napok', '18', '12', '9', '6', '4'], '1.3fr 1fr 1fr 1fr 1fr 1fr')] },
      { say: 'Most ne osszunk, hanem szorozzunk! A festők száma szorozva a napokkal: mindenhol 36. Ez a munka 36 festőnap.', show: tabla(['festők · napok', K('36'), K('36'), K('36'), K('36'), K('36')], '1.3fr 1fr 1fr 1fr 1fr 1fr') },
      { say: 'Ez a fordított arányosság: két mennyiség szorzata állandó. Képlettel x-szer y egyenlő c, vagyis y egyenlő c per x.', show: kiemelt('purple', 'Fordított arányosság', `x · y = c   (állandó)      ⟺      y = ${T('c', 'x')}`) },
      { say: 'Ha az egyik a kétszeresére nő, a másik a felére csökken. Ha az egyik a harmadára csökken, a másik a háromszorosára nő.', show: sor('purple', '1', 'x kétszeres ⟶ y fele;      x harmada ⟶ y háromszoros') },
      { say: 'Hány nap alatt végez 12 festő? Mindig az állandó szorzattal kezdd: 36 osztva 12-vel, az 3 nap.', show: sor('green', '2', '36 festőnap : 12 festő = 3 nap') },
      { say: 'Ellenőrzés: 12-szer 3 az 36. A szorzat állandó, jó.', show: ELL('12 · 3 = 36 ✓') },
    ] },
    // 9
    { kicker: 'Fordított arányosság', title: 'Grafikonja: hiperbola', steps: [
      { say: 'Ábrázoljuk ezt is! A pontok most nem egy egyenesen vannak.', show: [{ ...A.abra('hi', HIPERBOLA, 'koordináta-rendszer, a festők száma és a napok száma'), bal: true, w: 600 }, cs('hi', { mutat: ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'] })] },
      { say: 'A pontokat egy görbe köti össze: ez a hiperbola, az y egyenlő 36 per x grafikonja.', show: [cs('hi', { mutat: ['f'] }), sor('purple', '1', `y = ${T('36', 'x')}:   hiperbola`)] },
      { say: 'Nézd meg a 3; 12 pontot! A pont és a két tengely egy 3-szor 12-es téglalapot fog közre. A területe 36.', show: [cs('hi', { mutat: ['v1', 'v1b'] }), sor('amber', '2', '(3; 12):   3 · 12 = 36')] },
      { say: 'A 9; 4 pont téglalapja egészen más alakú, de a területe ugyanúgy 36. A hiperbola minden pontjánál ugyanakkora ez a terület.', show: [cs('hi', { mutat: ['v2', 'v2b'] }), sor('green', '3', '(9; 4):   9 · 4 = 36')] },
      { say: 'A hiperbola egyre közelebb simul a tengelyekhez, de soha nem éri el őket: sem x, sem y nem lehet nulla.', show: eredmeny('fordított arányosság ⟶ hiperbola, nem metszi a tengelyeket') },
    ] },
    // 10
    { kicker: 'Felismerés', title: 'Egyenes, fordított, vagy egyik sem?', steps: [
      { say: 'A legbiztosabb próba a duplázás: ha x a kétszeresére nő, mi lesz y-nal? Ha kétszeres, egyenes. Ha a fele, fordított. Ha egyik sem, nem arányosság.', show: kiemelt('blue', 'Duplázási próba', 'x kétszeres ⟶ y kétszeres: <b>egyenes</b>;   y fele: <b>fordított</b>;   máskülönben: <b>egyik sem</b>') },
      { say: 'Egy 60 kilométeres úton a sebesség és a menetidő. Kétszer gyorsabban fele annyi idő alatt érsz oda: ez fordított arányosság.', show: sor('purple', '1', '60 km-es úton a sebesség és a menetidő', 'Fordított') },
      { say: 'Egy négyzet oldala és a kerülete. Kétszeres oldal, kétszeres kerület: ez egyenes arányosság.', show: sor('blue', '2', 'a négyzet oldala és a kerülete', 'Egyenes') },
      { say: 'Egy négyzet oldala és a területe. Együtt nőnek, de kétszeres oldalnál a terület a négyszeresére nő. Ez egyik sem!', show: sor('red', '3', 'a négyzet oldala és a területe', 'Egyik sem') },
      { say: 'Egy 100 kilométeres úton a megtett és a hátralévő út. Az egyik nő, a másik csökken, de a szorzatuk nem állandó, csak az összegük. Ez is egyik sem.', show: sor('red', '4', '100 km-es úton a megtett és a hátralévő út', 'Egyik sem') },
      { say: 'Jegyezd meg: az, hogy együtt nőnek, még nem egyenes arányosság. Az, hogy az egyik nő, a másik csökken, még nem fordított.', show: jegyzet('„Több → több” még nem egyenes, „több → kevesebb” még nem fordított arányosság!') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Három táblázat, mindegyikben x és y. Melyikben egyenes, melyikben fordított az arányosság, és melyikben egyik sem? Számolj hányadost és szorzatot! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [fej(['x', '2', '4', '5', '10'], O5), tabla(['A: y', '30', '15', '12', '6'], O5), tabla(['B: y', '5', '10', '12,5', '25'], O5), tabla(['C: y', '7', '11', '13', '23'], O5), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az A táblázatban a szorzat mindenhol 60. Ez fordított arányosság.', show: sor('purple', 'A', 'x · y = 60, 60, 60, 60', 'Fordított') },
      { say: 'A B táblázatban a hányados mindenhol 2,5. Ez egyenes arányosság.', show: sor('blue', 'B', 'y : x = 2,5;  2,5;  2,5;  2,5', 'Egyenes') },
      { say: 'A C táblázatban sem a hányados, sem a szorzat nem állandó. Ez egyik sem: itt y egyenlő 2x plusz 3, van egy „alapdíj”.', show: sor('red', 'C', 'y : x = 3,5;  2,75; …      x · y = 14;  44; …', 'Egyik sem') },
    ] },
    // 12
    { kicker: 'Arányos osztás', title: 'Arányos osztás: a részek módszere', steps: [
      { say: 'Három testvér, Anna, Bence és Csilla 84 ezer forintot oszt el 2 a 5-höz a 7-hez arányban. Mennyit kap egyenként?', show: [telj(A.abra('sz', OSZTAS, 'egy szalag 14 egyenlő részre osztva')), sor('blue', '❓', '84 000 Ft,   2 : 5 : 7   arányban')] },
      { say: 'Rajzoljunk szalagot! Anna 2 részt kap, Bence 5-öt, Csilla 7-et. Összesen 2 plusz 5 plusz 7, az 14 egyenlő rész.', show: [cs('sz', { mutat: ['r0', 'r1', 'r2'] }), sor('blue', '1', '2 + 5 + 7 = 14 rész')] },
      { say: 'Egy rész: 84 ezer osztva 14-gyel, az 6000 forint.', show: [cs('sz', { mutat: ['e'] }), sor('purple', '2', '1 rész = 84 000 : 14 = 6000 Ft')] },
      { say: 'Anna 2 részt kap, 12 ezret. Bence 5-öt, 30 ezret. Csilla 7-et, 42 ezret.', show: [cs('sz', { mutat: ['v0', 'v1', 'v2'] }), sor('green', '3', '2 · 6000 = 12 000,   5 · 6000 = 30 000,   7 · 6000 = 42 000')] },
      { say: 'Ellenőrzés: a három rész összege 84 ezer. Mindig add össze a végén!', show: ELL('12 000 + 30 000 + 42 000 = 84 000 ✓') },
    ] },
    // 13
    { kicker: 'Arányos osztás', title: 'Ha a különbség adott', steps: [
      { say: 'Ha nem az összeget, hanem a különbséget adják meg, ugyanígy megy. Az arány most is 2 az 5-höz a 7-hez, de azt tudjuk, hogy Csilla 25 ezer forinttal kap többet Annánál. Egy rész legyen x: 7x mínusz 2x egyenlő 25 ezer.', show: [sor('blue', '❓', '2 : 5 : 7 arányban,   Csilla 25 000 Ft-tal kap többet Annánál'), lev('7x − 2x', '25 000', 'összevonás')] },
      { say: 'Vagyis 5x egyenlő 25 ezer. Osztunk 5-tel: egy rész 5000 forint.', show: [lev('5x', '25 000', ': 5'), lev('x', '5000')] },
      { say: 'Anna így 10 ezer, Bence 25 ezer, Csilla 35 ezer forintot kap. Ellenőrzés: 35 ezer mínusz 10 ezer valóban 25 ezer.', show: [sor('green', '•', '2x = 10 000 Ft,   5x = 25 000 Ft,   7x = 35 000 Ft'), ELL('35 000 − 10 000 = 25 000 ✓')] },
    ] },
    // 14
    { kicker: 'Arányos osztás', title: 'Rejtett összeg: a háromszög szögei', steps: [
      { say: 'A geometriai feladatokban az összeget nem mondják ki, neked kell tudnod. Egy háromszög szögeinek aránya 1 a 3-hoz az 5-höz. Mekkorák a szögek?', show: sor('blue', '❓', 'háromszög szögei:   1 : 3 : 5') },
      { say: 'A háromszög szögeinek összege 180 fok. Egy rész legyen x: x plusz 3x plusz 5x egyenlő 180 fok. Ez 9x, osztunk 9-cel: x egyenlő 20 fok.', show: [lev('x + 3x + 5x', '180°', 'összevonás'), lev('9x', '180°', ': 9'), lev('x', '20°')] },
      { say: 'A szögek: 20, 60 és 100 fok. Ellenőrzés: összesen 180.', show: [sor('green', '•', 'a szögek:   20°,   60°,   100°'), ELL('20° + 60° + 100° = 180° ✓')] },
    ] },
    // 15
    { kicker: 'Arányos osztás', title: 'Rejtett összeg: a téglalap kerülete', steps: [
      { say: 'Egy téglalap kerülete 72 centi, a szomszédos oldalak aránya 4 az 5-höz. Vigyázz: két szomszédos oldal együtt csak a fél kerület, 36 centi!', show: sor('purple', '1', 'K = 72 cm,   a : b = 4 : 5   ⟶   a + b = 36 cm') },
      { say: 'A két oldal 4x és 5x: 9x egyenlő 36. Osztunk 9-cel, x egyenlő 4 centi.', show: [lev('4x + 5x', '36', 'összevonás'), lev('9x', '36', ': 9'), lev('x', '4')] },
      { say: 'Az oldalak 4-szer 4, vagyis 16, és 5-ször 4, vagyis 20 centi. Ellenőrzés: 2-szer 36 az 72.', show: [sor('green', '2', 'a = 16 cm,   b = 20 cm'), ELL('2 · (16 + 20) = 72 cm ✓')] },
      { say: 'A tipikus hiba: a teljes kerületet osztják 9 részre, és 32 meg 40 centi jön ki. Azok kerülete 144 lenne!', show: jegyzet('Téglalapnál a szomszédos oldalak összege a <b>fél kerület</b>!') },
    ] },
    // 16
    { kicker: 'Méretarány', title: 'Méretarány: térkép és alaprajz', steps: [
      { say: 'A térkép méretaránya 1 az M-hez: a térképen 1 centi a valóságban M centi. Térképről valóságra szorzunk M-mel, visszafelé osztunk.', show: kiemelt('blue', 'Méretarány 1 : M', 'térkép ⟶ valóság: <b>· M</b>          valóság ⟶ térkép: <b>: M</b>      (mindkettő ugyanabban a mértékegységben!)') },
      { say: 'Az átváltás: 1 méter 100 centi, 1 kilométer 100 ezer centi. Kilométerre váltáskor öt nullát kell levágni!', show: sor('purple', '1', '1 m = 100 cm,      1 km = 100 000 cm   (5 nulla!)') },
      { say: 'Egy 1 a 20 ezerhez méretarányú térképen két falu távolsága 7,5 centi. A valóságban 7,5-ször 20 ezer, az 150 ezer centi, vagyis 1,5 kilométer.', show: sor('blue', '2', '1 : 20 000,   7,5 cm   ⟶   7,5 · 20 000 = 150 000 cm = 1,5 km') },
      { say: 'Visszafelé: 2,4 kilométer egy 1 a 40 ezerhez térképen. Először centire váltok: 240 ezer centi. Osztva 40 ezerrel: 6 centi.', show: sor('green', '3', '2,4 km = 240 000 cm   ⟶   240 000 : 40 000 = 6 cm') },
      { say: 'Alaprajzon ugyanígy: 1 a 50-hez méretarányban egy 9 centis fal a valóságban 450 centi, azaz 4,5 méter.', show: sor('amber', '4', 'alaprajz 1 : 50,   9 cm   ⟶   450 cm = 4,5 m') },
      { say: 'Tipp: írd fel rögtön a margóra, mennyi 1 centi a valóságban. 1 a 20 ezerhez esetén 1 centi az 200 méter. Innen minden csak egy szorzás.', show: jegyzet('Írd a margóra: 1 : 20 000 ⟶ 1 cm = 200 m') },
    ] },
    // 17
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kerítések', steps: [
      { say: 'És itt a videó eleji kérdés! 3 ember 3 nap alatt 3 kerítést fest le. Hány kerítést fest le 6 ember 6 nap alatt?', show: sor('blue', '❓', '3 ember · 3 nap → 3 kerítés;      6 ember · 6 nap → ?') },
      { say: 'Lépésenként! Ha kétszer annyi ember dolgozik ugyanannyi ideig, kétszer annyit festenek: 6 ember 3 nap alatt 6 kerítést.', show: sor('blue', '1', '6 ember · 3 nap → 6 kerítés      (emberek ×2 ⟶ kerítés ×2)') },
      { say: 'Ha ugyanez a 6 ember kétszer annyi ideig dolgozik, megint kétszer annyit festenek: 6 nap alatt 12 kerítést.', show: sor('purple', '2', '6 ember · 6 nap → 12 kerítés      (napok ×2 ⟶ kerítés ×2)') },
      { say: 'Másképp: 3 ember 3 nap az 9 embernap, ez 3 kerítés, tehát egy kerítés 3 embernap. 6 ember 6 nap az 36 embernap, az 12 kerítés.', show: sor('green', '3', '9 embernap → 3 kerítés ⟶ 1 kerítés = 3 embernap;      36 embernap → 12 kerítés') },
      { say: 'A válasz 12! Aki 6-ot mondott, csak az egyik duplázást vette észre.', show: valasz('6 ember 6 nap alatt <b>12 kerítést</b> fest le') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Három rövid feladat. Hozd a legegyszerűbb alakra: 1,2 méter a 80 centihez. 9 kombájn 8 óra alatt arat le egy földet: hány óra alatt végez 12? És ossz el 36 ezer forintot 2 a 3-hoz a 4-hez arányban! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'a)  Hozd a legegyszerűbb alakra:   1,2 m : 80 cm\nb)  9 kombájn 8 óra alatt arat le egy földet. Hány óra alatt végez vele 12 ilyen kombájn?\nc)  Ossz el 36 000 Ft-ot 2 : 3 : 4 arányban!' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben először centire váltok: 120 a 80-hoz. Osztok 40-nel: 3 a 2-höz.', show: sor('blue', 'a', '1,2 m : 80 cm = 120 : 80 = 3 : 2') },
      { say: 'A b) rész fordított arányosság: 9-szer 8, az 72 kombájnóra. Osztva 12-vel: 6 óra.', show: sor('purple', 'b', '9 · 8 = 72 kombájnóra   ⟶   72 : 12 = 6 óra') },
      { say: 'A c) részben 9 rész van, egy rész 4000 forint. A részek: 8000, 12 ezer és 16 ezer. Összesen 36 ezer.', show: [sor('green', 'c', '1 rész = 36 000 : 9 = 4000 Ft   ⟶   8000,   12 000,   16 000 Ft'), ELL('8000 + 12 000 + 16 000 = 36 000 ✓')] },
      { say: 'Ha a b) részre 10 lett, egyenes arányossággal számoltál. Több kombájn kevesebb idő alatt végez!', show: jegyzet('Több kombájn ⟶ kevesebb idő: ez fordított arányosság!') },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Hat hiba, amit kerülj el! Az első: fordított arányosságot egyenessel számolni. Mindig kérdezd meg: több festő több vagy kevesebb nap?', show: sor('red', '1', 'fordított arányosság egyenessel számolva') },
      { say: 'A második: különböző mértékegységek egy arányban.', show: sor('red', '2', '75 cm : 3 m ≠ 75 : 3   –   előbb átváltás!') },
      { say: 'A harmadik: alapdíjas árat egyenesen arányosnak venni.', show: sor('red', '3', 'alapdíj van ⟶ nem egyenes arányosság') },
      { say: 'A negyedik: téglalapnál a teljes kerületet osztani, a fél kerület helyett.', show: sor('red', '4', 'szomszédos oldalak összege = fél kerület') },
      { say: 'Az ötödik: kilométerre váltásnál rossz számú nullát levágni. Kilométer és centi között öt nulla van.', show: sor('red', '5', '1 km = 100 000 cm') },
      { say: 'És a hatodik: a sorrend. Ha a fiúk és a lányok arányát kérdezik, a fiúk jönnek előre.', show: sor('red', '6', 'az arány sorrendje a kérdés sorrendje') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Arány: azonos mértékegységben, egyszerűsíthető. Aránypárnál keresztbe szorzunk.', show: sor('blue', '1', 'a : b = c : d   ⟺   a · d = b · c') },
      { say: 'Egyenes arányosság: a hányados állandó, a grafikonja origón átmenő egyenes.', show: sor('blue', '2', `egyenes:   ${T('y', 'x')} = c,   y = c · x,   origón átmenő egyenes`) },
      { say: 'Fordított arányosság: a szorzat állandó, a grafikonja hiperbola.', show: sor('purple', '3', `fordított:   x · y = c,   y = ${T('c', 'x')},   hiperbola`) },
      { say: 'Arányos osztás: összeadod a részeket, kiszámolod az egy részt, és a végén ellenőrzöl. Méretaránynál szorzol vagy osztasz M-mel.', show: sor('green', '4', 'arányos osztás: 1 rész = összeg : részek száma;      méretarány: · M, illetve : M') },
      { say: 'A következő videóban igazi érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
