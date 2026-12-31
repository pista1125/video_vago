// Érettségi · 3. Számok és számelmélet · 3.2 Számrendszerek · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) érettségi feladat: 2021. október, emelt 3. b) (7 pont, az emelt tananyagból áthelyezve), a pontozás a javítási útmutatóból.
// A 2024. május, emelt 2. a) (2.3 E) és a 2021. október, emelt 3. a) (3.1 E) már szerepelt: csak visszautalás. A többi saját, emelt szintű gyakorló feladat.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const bal = (id, html, leiras, w) => ({ ...A.abra(id, html, leiras), w, bal: true });
const GY = 'Gyakorló feladat';
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

// Bitcsoportok: a 2-es jegyek dobozokban, alattuk jobbról hármas (8-as) és négyes (16-os) csoportok kapcsos vonallal.
//   kulcsok: o0, o1 … (a 8-as csoportok, balról), x0, x1 … (a 16-os csoportok, balról)
function bitek(bits, o8, o16) {
  const s = 96, x0 = 230, n = bits.length, W = x0 + n * s + 20, X = (i) => x0 + i * s;
  let b = A.tx(x0 - 30, 70, '2-es:', 50, { a: 'end', c: A.TON.blue });
  [...bits].forEach((c, i) => { b += `<rect x="${X(i) + 6}" y="20" width="${s - 12}" height="100" rx="14" fill="#fff" stroke="${A.TON.blue}" stroke-width="5"/>` + A.tx(X(i) + s / 2, 72, c, 60); });
  const csop = (L, y, pre, tone, cim) => {
    let h = A.tx(x0 - 30, y + 62, cim, 50, { a: 'end', c: tone });
    let jobb = n;
    const R = [];
    for (let q = L.length - 1; q >= 0; q--) { const [hossz, jegy] = L[q]; const bal = jobb - hossz; R.unshift([bal, jobb, jegy]); jobb = bal; }
    R.forEach(([i1, i2, jegy], q) => { const a = X(i1) + 12, c = X(i2) - 12, m = (a + c) / 2;
      h += A.resz(pre + q, A.huz(`M${a} ${y}V${y + 18}H${c}V${y}M${m} ${y + 18}V${y + 32}`, tone, 5) + A.tx(m, y + 70, jegy, 62, { c: tone }), true); });
    return h;
  };
  b += csop(o8, 140, 'o', A.TON.green, '8-as:') + csop(o16, 250, 'x', A.TON.purple, '16-os:');
  return A.svg(W, 360, b);
}

// Írásbeli művelet oszlopokban: felso, also (jegyek), op ('+' vagy '−'), ered (jegyek), jelek: az oszlopok fölé írt kis számok (jobbról: [egyesek, …]),
//   alap: a szám mögötti index. Kulcsok: e0, e1 … (az eredmény jegyei jobbról), k0, k1 … (a jelek jobbról)
function irasbeli(felso, also, op, ered, jelek, alap) {
  const n = Math.max(felso.length, also.length, ered.length), s = 92, x0 = 110, W = x0 + n * s + 90, X = (j) => x0 + (n - 1 - j) * s + s / 2;
  const sorJegyek = (str, y, pre, rejt, c) => [...str].reverse().map((d, j) => (pre ? A.resz(pre + j, A.tx(X(j), y, d, 70, { c }), rejt) : A.tx(X(j), y, d, 70, { c }))).join('');
  let b = sorJegyek(felso, 130, '', false) + sorJegyek(also, 220, '', false) + A.tx(x0 - 40, 220, op, 70);
  b += A.tx(X(0) + 62, 150, alap, 36, { c: '#43507a' }) + A.tx(X(0) + 62, 240, alap, 36, { c: '#43507a' });
  b += `<path d="M${x0 - 70} 268H${x0 + n * s + 20}" stroke="${A.INK}" stroke-width="6" stroke-linecap="round"/>`;
  b += sorJegyek(ered, 320, 'e', true, A.TON.green) + A.resz('ea', A.tx(X(0) + 62, 340, alap, 36, { c: A.TON.green }), true);
  jelek.forEach((t, j) => { if (t) b += A.resz('k' + j, A.tx(X(j), 50, t, 44, { c: A.TON.red }), true); });
  return A.svg(W, 370, b);
}
const BITEK = bitek('1110100111', [[1, '1'], [3, '6'], [3, '4'], [3, '7']], [[2, '3'], [4, 'A'], [4, '7']]);
const OSSZEAD = irasbeli('4562', '3655', '+', '11550', ['', '1', '1', '1', '1'], '7');
const KIVON = irasbeli('4562', '3655', '−', '604', ['2+7', '5', '5+7', '3'], '7');

module.exports = {
  id: 'erettsegi_3_2_emelt_szamrendszerek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 3. Számok és számelmélet',
  lesson: 'Számrendszerek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Ez a számrendszerek emelt szintű feladatmegoldó videója. Egy érettségi feladat és hat emelt szintű gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Tízesben az 1001 osztható 11-gyel: 11-szer 91. Igaz ez kettesben, hármasban, bármilyen számrendszerben? Az 1, 0, 0, 1 mindig osztható az 1, 1-gyel?',
      show: [{ t: 'iras', text: '1001ₐ : 11ₐ  mindig?', at: 0.35 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Próbáld ki egy-két alappal! A videó végén bebizonyítjuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Lesz bitcsoportos átváltás, írásbeli művelet hetes számrendszerben, jegyek száma, oszthatóság, ismeretlen alap, és egy valószínűség.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Bitcsoportok, írásbeli műveletek', szo: 'bitcsoportos' }, { html: 'Hány jegyű?', szo: 'jegyek' },
        { html: 'Oszthatóság, ismeretlen alap', szo: 'oszthatóság' }, { html: 'Valószínűség', szo: 'valószínűség' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 3.2', title: 'Számrendszerek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Tizenhatosból kettesbe és nyolcasba', steps: [
      KARTYA('Írd fel a 3A7 tizenhatos számrendszerbeli számot kettes és nyolcas számrendszerben, tízes számrendszer nélkül!', 1, 1, GY, null,
        'Írja fel a <b>3A7<sub>16</sub></b> számot kettes és nyolcas számrendszerben (a tízes számrendszer használata nélkül)!'),
      { say: 'Tizenhatosból kettesbe: minden jegyből négy bit lesz. A 3 az 0011, az A, vagyis 10, az 1010, a 7 az 0111. Az elejéről a nullákat elhagyjuk.',
        show: [A.abra('b', BITEK, '1110100111 kettesben: hármas és négyes csoportok jobbról'), cs('b', { mutat: ['x0', 'x1', 'x2'] })] },
      { say: 'Nyolcasba: jobbról hármas csoportok. 111 az 7, 100 az 4, 110 az 6, és a maradék 1 az 1.',
        show: [cs('b', { mutat: ['o0', 'o1', 'o2', 'o3'] }), sor('green', '8', '1 | 110 | 100 | 111   ⟶   <b>1647<sub>8</sub></b>')] },
      { say: 'Ellenőrzés tízesben: mindkettő 935.',
        show: valasz('3A7<sub>16</sub> = <b>1110100111<sub>2</sub></b> = <b>1647<sub>8</sub></b>   (= 935)') },
    ] },
    // 3–4
    ...ket({ kicker: '2. feladat', title: 'Írásban, hetes számrendszerben', steps: [
      KARTYA('Végezd el írásban, hetes számrendszerben: 4562 meg 3655, és 4562 mínusz 3655!', 2, 1, GY, null,
        'Végezze el a műveleteket <b>7-es számrendszerben</b>, írásban!\na) 4562<sub>7</sub> + 3655<sub>7</sub>      b) 4562<sub>7</sub> − 3655<sub>7</sub>'),
      { say: 'Összeadás: 2 meg 5 az 7, ez éppen egy hetes, maradék nélkül. Írok 0-t, viszek 1-et.',
        show: [bal('o', OSSZEAD, '4562₇ + 3655₇ írásbeli összeadás', 640), cs('o', { mutat: ['e0', 'k1'] }), sor('blue', '1', '2 + 5 = 7 = 1 · 7 + <b>0</b>')] },
      { say: '6 meg 5 meg 1 az 12, az 1 hetes és 5. 5 meg 6 meg 1 megint 12. Végül 4 meg 3 meg 1 az 8, vagyis 1, 1.',
        show: [cs('o', { mutat: ['e1', 'k2', 'e2', 'k3', 'e3', 'k4', 'e4', 'ea'] }), sor('blue', '2', '12 = 1 · 7 + <b>5</b>,   12 = 1 · 7 + <b>5</b>,   8 = 1 · 7 + <b>1</b>')] },
      { say: 'Kivonás: 2-ből nem vonható ki az 5, kölcsönkérek, ami itt 7-et ér: 9 mínusz 5 az 4. A 6-ból 5 lett, mínusz 5 az 0.',
        show: [bal('k', KIVON, '4562₇ − 3655₇ írásbeli kivonás', 640), cs('k', { mutat: ['k0', 'e0', 'k1', 'e1'] })] },
      { say: '5-ből nem vonható ki a 6: kölcsön, 12 mínusz 6 az 6. Végül a 4-ből 3 lett, mínusz 3 az 0, ezt nem írjuk ki.',
        show: [cs('k', { mutat: ['k2', 'e2', 'k3', 'ea'] }), valasz('a) <b>11550<sub>7</sub></b>      b) <b>604<sub>7</sub></b>')] },
      { say: 'Ellenőrzés tízesben: 1661 meg 1363 az 3024, és 1661 mínusz 1363 az 298. Pont ennyi a két eredmény is.',
        show: jegyzet('1661 + 1363 = 3024 = 11550<sub>7</sub>      1661 − 1363 = 298 = 604<sub>7</sub> ✓') },
    ] }),
    // 5
    { kicker: '3. feladat', title: 'Melyik alapban háromjegyű a 2026?', steps: [
      KARTYA('Mely számrendszerekben háromjegyű a 2026? Hány ilyen alap van?', 3, 2, GY, null,
        'Mely <b>a</b> alapú számrendszerekben háromjegyű a (tízes számrendszerbeli) <b>2026</b>? Hány ilyen számrendszer van?'),
      { say: 'Háromjegyű az a-as számrendszerben, ha a négyzet legfeljebb 2026, és a köb már nagyobb.',
        show: sor('blue', '1', 'a<sup>2</sup> ≤ 2026 &lt; a<sup>3</sup>') },
      { say: 'A felső feltétel: a köb nagyobb 2026-nál. A 12 köbe 1728, kevés. A 13 köbe 2197, ez már jó. Tehát a legalább 13.',
        show: sor('green', '2', '12<sup>3</sup> = 1728 &lt; 2026 &lt; 2197 = 13<sup>3</sup>   ⟶   a ≥ 13') },
      { say: 'Az alsó: a négyzet legfeljebb 2026. A 45 négyzete 2025, éppen jó! A 46 négyzete 2116, az már sok. Tehát a legfeljebb 45.',
        show: sor('green', '3', '45<sup>2</sup> = 2025 ≤ 2026 &lt; 2116 = 46<sup>2</sup>   ⟶   a ≤ 45') },
      { say: 'A 13-tól a 45-ig: 45 mínusz 13 meg 1, az 33 számrendszer.',
        show: valasz('13 ≤ a ≤ 45   ⟶   <b>33</b> számrendszer') },
      { say: 'Érdekesség: 45-ös számrendszerben a 2026 éppen 1, 0, 1, mert 45 négyzete meg 1.',
        show: jegyzet('2026 = 45<sup>2</sup> + 1 = 101<sub>45</sub>') },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Egy hiányzó jegy kilences számrendszerben', steps: [
      KARTYA('Az 5, x, 3, 1 kilences számrendszerbeli számban az x egy hiányzó jegy. Melyik x esetén osztható a szám 8-cal? És melyiknél 10-zel?', 4, 2, GY, null,
        'Az <b>5x31<sub>9</sub></b> kilences számrendszerbeli számban x egy számjegy.\na) Mely x esetén osztható a szám <b>8</b>-cal?\nb) Mely x esetén osztható <b>10</b>-zel?'),
      { say: 'A 8 az alap mínusz 1, tehát a jegyösszeg dönt. 5 meg x meg 3 meg 1, az 9 meg x. Az x 0 és 8 között van, így 9 meg x 16 lehet: x egyenlő 7.',
        show: sor('blue', 'a', '8 = 9 − 1:   jegyösszeg 9 + x osztható 8-cal   ⟶   x = <b>7</b>') },
      { say: 'A 10 az alap plusz 1, tehát a váltakozó összeg dönt, jobbról: 1 mínusz 3 plusz x mínusz 5, az x mínusz 7. Ez osztható 10-zel, ha x egyenlő 7.',
        show: sor('purple', 'b', '10 = 9 + 1:   1 − 3 + x − 5 = x − 7 osztható 10-zel   ⟶   x = <b>7</b>') },
      { say: 'Meglepő: mindkettőre ugyanaz a jegy! Ellenőrzés tízesben: az 5731 kilencesben 4240, ami 8-cal is és 10-zel is osztható.',
        show: valasz('x = <b>7</b>      5731<sub>9</sub> = 4240 = 8 · 530 = 10 · 424 ✓') },
    ] },
    // 7–8
    ...ket({ kicker: '5. feladat', title: 'Ismeretlen alap szorzással', steps: [
      KARTYA('Melyik számrendszerben igaz, hogy 3, 5 szorozva 4-gyel egyenlő 1, 5, 2?', 5, 2, GY, null,
        'Melyik <b>a</b> alapú számrendszerben igaz:   <b>35<sub>a</sub> · 4 = 152<sub>a</sub></b> ?'),
      { say: 'Először a kikötés: a legnagyobb jegy az 5, tehát az alap legalább 6, és egész.',
        show: sor('red', '!', 'kikötés:   a &gt; 5,   a egész') },
      { say: 'Tízesbe írva: 3a meg 5, szorozva 4-gyel, egyenlő a négyzet meg 5a meg 2.',
        show: lev('(3a + 5) · 4', 'a<sup>2</sup> + 5a + 2', 'zárójelbontás') },
      { say: 'Kibontjuk a zárójelet: 12a plusz 20. Aztán mindkét oldalból elveszünk 12a-t és 20-at.',
        show: lev('12a + 20', 'a<sup>2</sup> + 5a + 2', '− 12a,   − 20') },
      { say: 'Marad 0 egyenlő a négyzet mínusz 7a mínusz 18. A megoldóképletben a gyök alatt 49 plusz 72, vagyis 121 áll, a gyöke 11.',
        show: [lev('0', 'a<sup>2</sup> − 7a − 18', 'megoldóképlet'), lev('a', `${tort('7 ± √(49 + 72)', '2')} = ${tort('7 ± 11', '2')}`)] },
      { say: 'Az egyik gyök 18 per 2, vagyis 9, a másik mínusz 4 per 2, vagyis mínusz 2.',
        show: [lev('a<sub>1</sub>', '9'), lev('a<sub>2</sub>', '−2', 'a kikötés kizárja')] },
      { say: 'A mínusz 2-t a kikötés kizárja. Marad a 9. Ellenőrzés: 32-szer 4 az 128, és az 1, 5, 2 kilencesben 81 meg 45 meg 2, szintén 128.',
        show: valasz('a = <b>9</b>      35<sub>9</sub> · 4 = 32 · 4 = 128 = 81 + 45 + 2 = 152<sub>9</sub> ✓') },
    ] }),
    // 9–10
    ...ket({ kicker: '6. feladat', title: 'Nyolcasban és kilencesben is háromjegyű', steps: [
      KARTYA('Jöjjön egy érettségi feladat 7 pontért! A nyolcas számrendszerben háromjegyű számok közül választunk egyet. Mennyi a valószínűsége, hogy a kilences számrendszerben is háromjegyű? Tipp: írd fel a határokat tízesben.', 6, 3, '2021. október · emelt 3. b)', 7,
        'A 8-as számrendszerben háromjegyű pozitív egész számok közül véletlenszerűen kiválasztunk egyet. Mennyi a valószínűsége annak, hogy a kiválasztott szám a <b>9-es számrendszerben is háromjegyű</b>?'),
      { say: 'Nyolcasban a háromjegyűek az 1, 0, 0-tól, vagyis 64-től, a 7, 7, 7-ig, vagyis 511-ig tartanak. Ez 511 mínusz 63, vagyis 448 szám. Ez az összes eset.',
        show: sor('blue', '1', '8-asban háromjegyű:   100<sub>8</sub> = 64   …   777<sub>8</sub> = 511   ⟶   511 − 63 = <b>448</b>') },
      { say: 'Kilencesben a legkisebb háromjegyű az 1, 0, 0, vagyis 81. Felül nincs gond: az 511 kisebb, mint 729, tehát nem lesz négyjegyű.',
        show: sor('green', '2', '9-esben háromjegyű:   100<sub>9</sub> = 81 ≤ x,   és 511 &lt; 729 = 9<sup>3</sup>') },
      { say: 'A kedvező esetek 81-től 511-ig: 511 mínusz 80, az 431. A valószínűség 431 per 448, nagyjából 0,962.',
        show: valasz(`kedvező: 511 − 80 = 431      P = ${tort('431', '448')} ≈ <b>0,962</b>`) },
      { say: 'A pontozás lépésenként megy, mind a hét lépés 1 pontot ér. A legkisebb és a legnagyobb nyolcas háromjegyű, az összes eset, a kilences alsó és felső határ, a kedvező esetek, végül a valószínűség.',
        show: telj(pontok('64: 1 + 511: 1 + 448 összes eset: 1 + 81: 1 + felső határ (511): 1 + 431 kedvező: 1 + valószínűség: 1')) },
      { say: 'A tipikus hiba: a 9-es felső határt elfelejteni megnézni, vagy a darabszámnál a plusz 1-et lehagyni.',
        show: jegyzet('Darabszám: utolsó − első + 1. És mindkét határt ellenőrizd!') },
    ] }),
    // 11–12
    ...ket({ kicker: '7. feladat', title: 'A videó eleji fejtörő: 1001ₐ és 11ₐ', steps: [
      KARTYA('És itt a videó eleji kérdés! Bizonyítsd be, hogy bármely, legalább 2 alapú számrendszerben az 1, 0, 0, 1 osztható az 1, 1-gyel!', 7, 3, GY, null,
        'Igazolja, hogy bármely <b>a ≥ 2</b> alapú számrendszerben az <b>1001<sub>a</sub></b> szám osztható a <b>11<sub>a</sub></b> számmal!'),
      { say: 'Írjuk fel tízesben, a-val: az 1, 0, 0, 1 az a köb meg 1. Az 1, 1 az a meg 1.',
        show: sor('blue', '1', '1001<sub>a</sub> = a<sup>3</sup> + 1      11<sub>a</sub> = a + 1') },
      { say: 'Az a köb meg 1 szorzattá alakítható: a meg 1, szorozva a négyzet mínusz a meg 1-gyel.',
        show: eredmeny('a<sup>3</sup> + 1 = (a + 1)(a<sup>2</sup> − a + 1)') },
      { say: 'Mivel a második tényező egész szám, az a köb meg 1 tényleg osztható a meg 1-gyel. Bármilyen alapban!',
        show: valasz('1001<sub>a</sub> = 11<sub>a</sub> · (a<sup>2</sup> − a + 1)   ∎') },
      { say: 'Tízesben: 1001 egyenlő 11-szer 91, és a 91 éppen 100 mínusz 10 meg 1. Kettesben: 9 egyenlő 3-szor 3.',
        show: sor('green', '2', 'a = 10:   1001 = 11 · 91      a = 2:   1001<sub>2</sub> = 9 = 3 · 3') },
      { say: 'A szorzattá alakítás a kulcs. Ha nem jut eszedbe, próbáld ki a polinomosztást: a köb meg 1 osztva a meg 1-gyel.',
        show: jegyzet('a<sup>3</sup> + b<sup>3</sup> = (a + b)(a<sup>2</sup> − ab + b<sup>2</sup>)') },
    ] }),
    // 13
    { kicker: 'Visszautalás', title: 'Emlékszel még?', steps: [
      { say: 'Két emelt szintű érettségi feladat már szerepelt más videóban. Az egyik: hány hétjegyű kettes számrendszerbeli szám van, amelyben legfeljebb két 0 jegy áll?',
        show: kiemelt('blue', '2024. május · emelt 2. a)', 'Hány olyan hétjegyű szám van a kettes számrendszerben, amelyben legfeljebb két darab 0 számjegy található?') },
      { say: 'Az első jegy biztosan 1, a maradék hat helyre nulla, egy vagy két 0 kerülhet. Ez 1 meg 6 meg 15, vagyis 22. Részletesen a 2.3-as emelt videóban.',
        show: valasz('1 + 6 + 15 = <b>22</b>      (részletesen: a 2.3 emelt videóban)') },
      { say: 'A másik a 2021. októberi feladat a) része: a háromjegyű számok közül hány osztható 8-cal vagy 9-cel. Az az oszthatósági emelt feladatmegoldó videóban volt.',
        show: sor('purple', '↩', '2021. október · emelt 3. a): 8-cal vagy 9-cel osztható háromjegyűek: 200   (a 3.1 emelt feladatmegoldó videóban)') },
    ] },
    // 14
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét feladat! Jöjjön a házi kihívás: hány olyan pozitív egész szám van, amely kettes számrendszerben tízjegyű, hármasban pedig hatjegyű?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'Hány olyan pozitív egész szám van, amely a <b>kettes</b> számrendszerben <b>tízjegyű</b>, a <b>hármas</b> számrendszerben pedig <b>hatjegyű</b>?' } },
      { say: 'Segítség: írd fel mindkét feltételt egyenlőtlenséggel, a 2 és a 3 hatványaival, aztán nézd meg a két intervallum közös részét!',
        show: jegyzet('2<sup>9</sup> ≤ x &lt; 2<sup>10</sup>   és   3<sup>5</sup> ≤ x &lt; 3<sup>6</sup>   ⟶   közös rész?') },
      { say: 'Ezzel a számrendszerek emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a számrendszerek emelt szinten! 💪') },
    ] },
  ],
};
