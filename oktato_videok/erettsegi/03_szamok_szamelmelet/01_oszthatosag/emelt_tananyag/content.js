// Érettségi · 3. Számok és számelmélet · 3.1 Oszthatóság · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/03-szamok-szamelmelet/01-oszthatosag (emelt rész: tulajdonságok, maradékos osztás,
// alaptétel, osztók száma, Euklidesz). Érettségi feladat: 2020. május emelt 6. a) (OH feladatlap és útmutató).
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, rekesz, ir, cs, SZUNET, lev } = require('../../../../engine/elemek');
const { harom } = require('../../../../engine/halmazabra');
const A = require('../../../../engine/abrak');

const L360 = [[360, 2], [180, 2], [90, 2], [45, 3], [15, 3], [5, 5], [1]];

// Szekrényajtók: a (k1; k2] körök együtt – minden érintett ajtó a k2. kör utáni állapotot kapja (nyitva: zöld, zárva: szürke)
const allapot = (k1, k2) => {
  const nyit = [], csuk = [];
  for (let m = 1; m <= 100; m++) {
    let erint = false, d = 0;
    for (let j = 1; j <= k2; j++) if (m % j === 0) { d++; if (j > k1) erint = true; }
    if (erint) (d % 2 ? nyit : csuk).push('a' + m);
  }
  return [...(nyit.length ? [[nyit.join('+'), A.C.zold]] : []), ...(csuk.length ? [[csuk.join('+'), A.C.szurke]] : [])];
};
const tartomany = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const AJTOK = { ...A.abra('aj', A.ajtok(100, { s: 70, sz: 500 }), '100 szekrényajtó, 10 soronként'), w: 520, bal: true };
const NEGYZETEK = tartomany(1, 10).map((i) => 'a' + i * i).join('+');

// 2020. május 6. a): 1–90, a 2-vel, 3-mal, 5-tel oszthatók
const VENN = harom({ id: 'v', u: '1–90', cimkek: ['2-vel (45)', '3-mal (30)', '5-tel (18)'],
  ertek: { abc: 3, ab: 12, ac: 6, bc: 3, a: 24, b: 12, c: 6, ki: 24 } });

module.exports = {
  id: 'erettsegi_3_1_emelt_oszthatosag',
  course: 'Érettségi · Emelt szint · 3. Számok és számelmélet',
  lesson: 'Oszthatóság emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az oszthatóság emelt szintű kiegészítője. A középszintű videóra építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy iskolában 100 zárt szekrény van és 100 diák. Az első diák minden szekrényt kinyit, a második minden másodikat becsukja, a harmadik minden harmadikon vált, és így tovább.',
      show: [{ t: 'emojik', e: ['🚪', '🚪', '🚪'], at: 0.1 }, { t: 'iras', text: '100 szekrény, 100 diák', at: 0.45 }] },
    { say: 'Melyik szekrények maradnak nyitva a végén? Tippelj, a videóban kiderül!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: az oszthatóság tulajdonságai, a számolás maradékokkal, az osztók száma, és Euklidesz bizonyítása.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Az oszthatóság tulajdonságai', szo: 'tulajdonságai' }, { html: 'Számolás maradékokkal', szo: 'maradékokkal' },
        { html: 'Az osztók száma', szo: 'osztók' }, { html: 'Végtelen sok prím', szo: 'Euklidesz' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 3.1', title: 'Oszthatóság emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelten?', steps: [
      { say: 'Emelt szinten a 13 feladatsorból 10-ben volt oszthatósági feladat. Itt már nem elég kiszámolni egy LNKO-t.', show: sor('blue', '📊', '13 emelt szintű feladatsorból <b>10</b>-ben szerepelt') },
      { say: 'Négy dolog jön elő újra és újra: a szita, vagyis hány szám osztható ezzel vagy azzal; a maradékok; az osztók száma; és a bizonyítás.', show: sor('purple', '1', 'szita  ·  maradékok  ·  osztók száma  ·  bizonyítás') },
      { say: 'A szóbelin pedig tételként kérdezhetik: az oszthatóság tulajdonságait, a számelmélet alaptételét, és Euklidesz tételét arról, hogy végtelen sok prím van.', show: sor('green', '🎤', 'szóbeli tétel:   tulajdonságok,  alaptétel,  <b>végtelen sok prím</b>') },
      { say: 'Az alap most is a prímtényezős alak. Szinte minden kérdésre abból jön a válasz.', show: jegyzet('Szinte minden kérdés kulcsa: a <b>prímtényezős alak</b>.') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Az oszthatóság tulajdonságai', steps: [
      { say: 'Kezdjük a definícióval: a osztója b-nek, ha van olyan k egész szám, hogy b egyenlő a-szor k.', show: kiemelt('blue', 'Definíció', 'a | b,   ha van olyan k egész szám, hogy   <b>b = a · k</b>') },
      { say: 'Első tulajdonság: ha a osztja b-t is és c-t is, akkor osztja az összegüket és a különbségüket is.', show: sor('green', '1', 'a | b  és  a | c   ⟹   a | b + c   és   a | b − c') },
      { say: 'Miért? b egyenlő a-szor k1, c egyenlő a-szor k2. Az összegük a-szor k1 plusz k2, és ez a zárójel egész szám. A bizonyításban pontosan így írd le!', show: sor('blue', '✎', 'b + c = a · k<sub>1</sub> + a · k<sub>2</sub> = a · (k<sub>1</sub> + k<sub>2</sub>)') },
      { say: 'Második: ha a osztja b-t, és b osztja c-t, akkor a is osztja c-t. Például a 3 osztja a 12-t, a 12 osztja a 60-at, tehát a 3 is osztja a 60-at.', show: sor('purple', '2', 'a | b  és  b | c   ⟹   a | c          (3 | 12,  12 | 60  ⟹  3 | 60)') },
      { say: 'Harmadik: ha a osztja b-t, akkor b minden többszörösét is osztja.', show: sor('amber', '3', 'a | b   ⟹   a | b · c   bármely c egészre') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'Szorzattá alakítás', steps: [
      { say: 'Egy klasszikus bizonyítás: mutasd meg, hogy n a köbön mínusz n minden egész n-re osztható 6-tal!', show: kiemelt('purple', 'Állítás', 'Minden egész n-re   <b>6 | n<sup>3</sup> − n</b>') },
      { say: 'Próbáld ki: n egyenlő 2-nél 6 jön ki, 3-nál 24, 4-nél 60. Mindegyik osztható 6-tal. De néhány példa még nem bizonyítás!', show: sor('blue', '?', 'n = 2:  6       n = 3:  24       n = 4:  60        …de a példa nem bizonyítás!') },
      { say: 'Alakítsuk szorzattá! Először az n-t kiemeljük: marad n négyzet mínusz 1.', show: lev('n<sup>3</sup> − n', 'n(n<sup>2</sup> − 1)', 'nevezetes azonosság') },
      { say: 'Az n négyzet mínusz 1 nevezetes azonosság: n mínusz 1-szer n plusz 1. Növekvő sorrendben írjuk le a három tényezőt.', show: lev('', '<b>(n − 1) · n · (n + 1)</b>') },
      { say: 'Ez három egymást követő egész szám szorzata. Köztük mindig van páros, és mindig van 3-mal osztható.', show: sor('green', '•', 'három szomszédos egész:   van köztük <b>páros</b>, és van <b>3-mal osztható</b>') },
      { say: 'A 2 és a 3 relatív prímek, ezért a szorzat 6-tal is osztható. Kész!', show: valasz('2 | szorzat,   3 | szorzat,   LNKO(2; 3) = 1   ⟹   <b>6 | n<sup>3</sup> − n</b>  ∎') },
      { say: 'Vigyázz, ez csak relatív prímekre működik! A 12 osztható 4-gyel is és 6-tal is, 24-gyel mégsem.', show: jegyzet('Csak <b>relatív prímekre</b> igaz:  4 | 12  és  6 | 12, de a 24 nem osztója a 12-nek!') },
    ] },
    // 5
    { kicker: 'Maradékok', title: 'Maradékos osztás', steps: [
      { say: 'Ha valami nem osztható, a maradék segít. Bármely a egész számot és b pozitív egészt felírhatunk így: a egyenlő b-szer q plusz r, ahol a maradék legalább 0 és kisebb b-nél.', show: kiemelt('blue', 'A maradékos osztás tétele', 'a = b · q + r,       ahol   <b>0 ≤ r &lt; b</b>') },
      { say: 'Például a 100 osztva 7-tel: 100 egyenlő 7-szer 14 plusz 2. A maradék 2.', show: sor('green', '1', '100 = 7 · 14 + <b>2</b>') },
      { say: 'Negatív számnál is így van, a maradék sosem negatív! Mínusz 25 egyenlő 7-szer mínusz 4, plusz 3. A maradék tehát 3, és nem mínusz 4.', show: sor('red', '2', '−25 = 7 · (−4) + <b>3</b>          (nem 7 · (−3) − 4)') },
      { say: '3-mal osztva minden egész szám a 3k, a 3k plusz 1 vagy a 3k plusz 2 alakok egyikébe esik. Ezek a maradékosztályok.', show: sor('purple', '3', '3-as maradékosztályok:     3k,     3k + 1,     3k + 2') },
      { say: 'Ha egy állítást mindhárom osztályra belátsz, akkor minden egész számra beláttad. Ez az esetszétválasztás.', show: jegyzet('Bizonyítás maradékosztályonként: így <b>minden</b> egész szám sorra kerül.') },
    ] },
    // 6
    { kicker: 'Maradékok', title: 'Számolás maradékokkal', steps: [
      { say: 'Összeg és szorzat maradékához elég a maradékokkal számolni. Ez óriási könnyítés!', show: kiemelt('green', 'Szabály', 'Összeg, különbség és szorzat maradéka:   számolj a <b>maradékokkal</b>, és az eredményt oszd el újra.') },
      { say: 'Például 37-szer 45 maradéka 7-tel osztva: a 37 maradéka 2, a 45-é 3. 2-szer 3 az 6, tehát a maradék 6. Szorzás nélkül!', show: sor('blue', '1', '37 · 45   ⟶   2 · 3 = 6   ⟶   maradék <b>6</b>') },
      { say: 'És most a nagyobb falat: mennyi a 2 a századikon maradéka 7-tel osztva? Nézzük a hatványokat: 2, 4, aztán 8, aminek a maradéka 1!', show: sor('purple', '2', '2<sup>1</sup> ⟶ 2,      2<sup>2</sup> ⟶ 4,      2<sup>3</sup> = 8 ⟶ <b>1</b>') },
      { say: 'Ha a maradék 1, onnan minden ismétlődik. 2 a 99-ediken az 2 a harmadikon, a 33-adikon. Ennek maradéka 1 a 33-adikon, vagyis 1.', show: sor('purple', '3', '2<sup>99</sup> = (2<sup>3</sup>)<sup>33</sup>   ⟶   1<sup>33</sup> = 1') },
      { say: 'Így a 2 a századikon maradéka 1-szer 2, vagyis 2.', show: valasz('2<sup>100</sup> = 2<sup>99</sup> · 2   ⟶   maradék <b>2</b>') },
      { say: 'Tipp: keresd meg azt a hatványt, amelyiknek a maradéka 1. Onnan a maradékok körbe járnak.', show: jegyzet('Keresd az <b>1 maradékot</b> adó hatványt: utána minden ismétlődik!') },
    ] },
    // 7
    { kicker: 'Maradékok', title: 'Négyzetszámok maradékai', steps: [
      { say: 'Milyen maradékot adhat egy négyzetszám 4-gyel osztva? Elég a négy maradékosztályt megnézni.', show: fej(['n maradéka 4-gyel osztva', 'n<sup>2</sup> maradéka 4-gyel osztva'], '1fr 1fr') },
      { say: 'Ha n páros, vagyis a maradéka 0 vagy 2, akkor n négyzet osztható 4-gyel.', show: tabla(['0  vagy  2   (páros)', '0'], '1fr 1fr') },
      { say: 'Ha n páratlan, a maradéka 1 vagy 3, akkor n négyzet maradéka 1. Például a 3 négyzete 9, és az 4-gyel osztva 1 maradékot ad.', show: tabla(['1  vagy  3   (páratlan)', '1'], '1fr 1fr') },
      { say: 'Tehát egy négyzetszám 4-gyel osztva csak 0 vagy 1 maradékot adhat. 3-mal osztva ugyanígy: csak 0 vagy 1.', show: kiemelt('purple', 'Négyzetszám maradéka', '4-gyel osztva:  <b>0 vagy 1</b>          3-mal osztva:  <b>0 vagy 1</b>') },
      { say: 'Mire jó ez? A 2027 biztosan nem négyzetszám, mert 4-gyel osztva 3 a maradéka. Gyökvonás nélkül tudjuk!', show: valasz('2027 = 4 · 506 + 3   ⟶   <b>nem négyzetszám</b>') },
    ] },
    // 8
    { kicker: 'Alaptétel', title: 'A számelmélet alaptétele', steps: [
      { say: 'A számelmélet alaptétele: minden 1-nél nagyobb egész szám felírható prímszámok szorzataként, és ez a felbontás a sorrendtől eltekintve egyértelmű.',
        show: [{ ...A.abra('l', A.letra(L360), 'a 360 prímtényezős felbontása létrával'), w: 360, bal: true },
          kiemelt('blue', 'Alaptétel', 'Minden 1-nél nagyobb egész szám felírható prímek szorzataként, és ez a felbontás <b>egyértelmű</b> (a sorrendtől eltekintve).')] },
      { say: 'Nézzük a 360-at! A létrán mindig a legkisebb prímmel osztunk: 2, 2, 2, aztán 3, 3, és végül 5.', show: cs('l', { mutat: ['v', 'd0', 'n1+d1', 'n2+d2', 'n3+d3', 'n4+d4', 'n5+d5', 'n6'] }) },
      { say: 'Tehát 360 egyenlő 2 a harmadikon, szorozva 3 a négyzeten, szorozva 5-tel. Akárhogy bontod, mindig ez jön ki.', show: [cs('l', { szin: [['d0+d1+d2', 'sarga'], ['d3+d4', 'kek'], ['d5', 'zold']] }), sor('green', '=', '360 = 2<sup>3</sup> · 3<sup>2</sup> · 5')] },
      { say: 'Ezért nem prím az 1. Ha az lenne, a 6 egyenlő volna 2-szer 3-mal és 1-szer 2-szer 3-mal is, és oda lenne az egyértelműség.', show: jegyzet('Az 1 nem prím: különben 6 = 2 · 3 = 1 · 2 · 3, és oda az egyértelműség!') },
    ] },
    // 9
    { kicker: 'Osztók száma', title: 'Hány osztója van?', steps: [
      { say: 'Hány osztója van a 360-nak? Felsorolni hosszú lenne. De minden osztója 2 a valahányadikon, szorozva 3 a valahányadikon, szorozva 5 a valahányadikon.', show: kiemelt('blue', 'Az osztók alakja', '360 = 2<sup>3</sup> · 3<sup>2</sup> · 5        osztói:   2<sup>a</sup> · 3<sup>b</sup> · 5<sup>c</sup>') },
      { say: 'A 2 kitevője 0, 1, 2 vagy 3 lehet, ez 4 lehetőség. A nulladik hatványt ne felejtsd el! A 3 kitevője 3-féle, az 5-é 2-féle.',
        show: [rekesz('r', ['a', 'b', 'c'], { s: 130 }), ir('r', [[0, 4, '0, 1, 2, 3'], [1, 3, '0, 1, 2'], [2, 2, '0, 1']], '= 24')] },
      { say: 'Összesen 4-szer 3-szor 2, vagyis 24 osztója van.', show: valasz('d(360) = (3 + 1)(2 + 1)(1 + 1) = <b>24</b>') },
      { say: 'Általában: minden kitevőhöz adj egyet, és szorozd össze őket!', show: kiemelt('purple', 'Az osztók száma', 'n = p<sup>α</sup> · q<sup>β</sup> · r<sup>γ</sup>    ⟹    d(n) = (α + 1)(β + 1)(γ + 1)') },
    ] },
    // 10
    { kicker: 'Fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És most jöjjön a videó eleji kérdés! Itt a 100 zárt szekrény. A szürke zárva van, a zöld nyitva.', show: [AJTOK, sor('blue', '🚪', 'szürke: zárva       zöld: nyitva')] },
      { say: 'Az 1. diák mindet kinyitja.', show: [cs('aj', { szin: A.ajtoKor(1, 100) }), sor('green', '1.', 'mindet kinyitja')] },
      { say: 'A 2. diák minden másodikat becsukja.', show: [cs('aj', { szin: A.ajtoKor(2, 100) }), sor('blue', '2.', '2, 4, 6, … bezárva')] },
      { say: 'A 3. diák minden harmadikon vált. A 3-ast becsukja, de a 6-ost újra kinyitja.', show: [cs('aj', { szin: A.ajtoKor(3, 100) }), sor('purple', '3.', '3 bezár,  6 kinyit,  9 bezár, …')] },
      { say: 'És így tovább, a 4. diáktól a 10.-ig. Figyeld, hogyan villognak az ajtók!', show: [cs('aj', { szin: tartomany(4, 10).flatMap((k) => A.ajtoKor(k, 100)) }), sor('amber', '⏩', '4–10. diák')] },
      { say: 'A többi diák már egyre kevesebb ajtóhoz nyúl. Lássuk gyorsan a századikig!', show: [cs('aj', { szin: tartomany(1, 9).flatMap((t) => allapot(t * 10, t * 10 + 10)) }), sor('amber', '⏩', '11–100. diák')] },
      { say: 'Mi maradt nyitva? Az 1, a 4, a 9, a 16, és így tovább, egészen a 100-ig. A négyzetszámok! Összesen 10 szekrény.', show: [cs('aj', { szin: [[NEGYZETEK, 'sarga']] }), valasz('nyitva:  1, 4, 9, …, 100   ⟶   <b>10</b> szekrény')] },
    ] },
    // 11
    { kicker: 'Fejtörő', title: 'Miért éppen a négyzetszámok?', steps: [
      { say: 'Miért? Egy szekrényhez azok a diákok nyúlnak, akiknek a sorszáma osztója a szekrény számának. A 12-eshez az 1., a 2., a 3., a 4., a 6. és a 12. diák.', show: sor('blue', '1', 'a 12-es szekrény:   1, 2, 3, 4, 6, 12   ⟶   <b>6</b> váltás') },
      { say: 'Páros sok váltás után zárva, páratlan sok után nyitva marad. Tehát a páratlan sok osztójú számokat keressük.', show: sor('purple', '2', 'nyitva marad   ⟺   <b>páratlan</b> sok osztója van') },
      { say: 'Az osztók párokba állnak. A 12-nél 1-szer 12, 2-szer 6, 3-szor 4. A 36-nál viszont a 6-szor 6 párja önmaga, ezért a 36-nak 9, vagyis páratlan sok osztója van.', show: sor('green', '3', '36:   1·36,   2·18,   3·12,   4·9,   <b>6·6</b>     ⟶   9 osztó') },
      { say: 'A képlettel is kijön: a szorzat akkor páratlan, ha minden tényezője páratlan, vagyis minden kitevő páros. Ez pedig éppen a négyzetszám.', show: kiemelt('purple', 'Tétel', 'd(n) páratlan    ⟺    minden kitevő páros    ⟺    n <b>négyzetszám</b>') },
      { say: '100-ig 10 négyzetszám van, ezért marad nyitva 10 szekrény. Jól tippeltél?', show: valasz('1<sup>2</sup>, 2<sup>2</sup>, …, 10<sup>2</sup>   ⟶   <b>10</b> nyitott szekrény') },
    ] },
    // 12
    { kicker: 'Négyzetszám', title: 'Mikor lesz négyzetszám?', steps: [
      { say: 'Ebből jön egy gyakori érettségi kérdés: mivel kell a 360-at megszorozni, hogy négyzetszámot kapj?', show: kiemelt('blue', 'Kérdés', 'Melyik a legkisebb pozitív egész k, amelyre <b>360 · k</b> négyzetszám?') },
      { say: 'Négyzetszámban minden kitevő páros. A 360-ban a 2 kitevője 3, az 5-é 1. Ezek a páratlanok.', show: sor('purple', '1', '360 = 2<sup><b>3</b></sup> · 3<sup>2</sup> · 5<sup><b>1</b></sup>        páratlan kitevő: a 2-é és az 5-é') },
      { say: 'Kell még egy 2-es és egy 5-ös. Tehát k egyenlő 10.', show: sor('green', '2', 'k = 2 · 5 = <b>10</b>') },
      { say: '360-szor 10 az 3600, ami 60 a négyzeten. Stimmel!', show: valasz('360 · 10 = 3600 = 2<sup>4</sup> · 3<sup>2</sup> · 5<sup>2</sup> = <b>60<sup>2</sup></b>') },
      { say: 'És ha az összes ilyen k-t keresed? Az 10-szer egy tetszőleges négyzetszám. Ezt a feladatmegoldó videóban ki is használjuk.', show: jegyzet('Az összes jó szorzó:   k = 10 · m<sup>2</sup>') },
    ] },
    // 13
    { kicker: 'Szóbeli tétel', title: 'Végtelen sok prím van', steps: [
      { say: 'Most a szóbeli egyik kedvenc tétele, Euklidesztől: végtelen sok prímszám van.', show: kiemelt('purple', 'Euklidesz tétele', 'Végtelen sok prímszám van.') },
      { say: 'Indirekt bizonyítunk. Tegyük fel, hogy csak véges sok prím van: p1, p2, és így tovább, pn-ig.', show: sor('blue', '1', '<b>Tegyük fel</b>, hogy csak véges sok prím van:   p<sub>1</sub>, p<sub>2</sub>, …, p<sub>n</sub>') },
      { say: 'Szorozzuk össze mindet, és adjunk hozzá egyet! Ez az N szám nagyobb 1-nél.', show: sor('blue', '2', 'N = p<sub>1</sub> · p<sub>2</sub> · … · p<sub>n</sub> + 1   &gt;   1') },
      { say: 'Minden 1-nél nagyobb számnak van prímosztója. Legyen p az N egyik prímosztója. A feltevés szerint p ott van a listán, tehát a szorzatot is osztja.', show: sor('blue', '3', 'N-nek van <b>p</b> prímosztója;   p a listán van   ⟹   p | p<sub>1</sub> · … · p<sub>n</sub>') },
      { say: 'Ha p osztja N-et is és a szorzatot is, akkor a különbségüket is. Vagyis osztja az 1-et. Ez lehetetlen!', show: sor('red', '4', 'p | N − p<sub>1</sub> · … · p<sub>n</sub> = 1      <b>ellentmondás!</b>') },
      { say: 'Tehát a feltevés hamis volt: végtelen sok prím van.', show: valasz('a feltevés hamis   ⟹   <b>végtelen sok prím</b> van  ∎') },
    ] },
    // 14
    { kicker: 'Szóbeli tétel', title: 'Csapda: az N nem mindig prím', steps: [
      { say: 'Gyakori hiba a szóbelin: azt mondod, hogy az N biztosan prím. Ez nem igaz!', show: sor('red', '✗', '„Az N biztosan prím.”   ⟵   ezt <b>ne</b> mondd!') },
      { say: 'Szorozd össze az első hat prímet, és adj hozzá egyet: 2-szer 3-szor 5-ször 7-szer 11-szer 13, plusz 1. Ez 30 031.', show: sor('blue', '1', '2 · 3 · 5 · 7 · 11 · 13 + 1 = 30 031') },
      { say: 'És ez 59-szer 509. Összetett szám!', show: valasz('30 031 = 59 · 509   ⟶   <b>nem prím</b>') },
      { say: 'De nem is kell, hogy prím legyen. Elég, hogy van prímosztója, és az nincs a listán. Itt az 59 és az 509 is új prím.', show: sor('green', '2', 'elég:  N-nek van prímosztója, és az <b>nincs a listán</b>   (59, 509)') },
      { say: 'Ezt a mondatot a szóbelin is mondd ki. Ezen múlik, hogy teljes-e a bizonyítás.', show: jegyzet('Nem „az N prím”, hanem „az N-nek van prímosztója, és az nincs a listán”.') },
    ] },
    // 15
    { kicker: 'Érettségi feladat', title: 'Szita három feltétellel', steps: [
      { say: 'Jöjjön egy érettségi feladat 2020 májusából, 6 pontért! Hány olyan 90-nél nem nagyobb pozitív egész van, amely a 2, a 3 és az 5 közül pontosan az egyikkel osztható?',
        show: feladat(1, 2, '2020. május · 6. a)', 6, 'Hány olyan 90-nél nem nagyobb pozitív egész szám van, amely a 2, a 3 és az 5 közül <b>pontosan az egyikkel</b> osztható?') },
      SZUNET('Rajzolj három halmazt, és belülről töltsd ki! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 16
    { kicker: 'Érettségi feladat', title: 'Megoldás: belülről kifelé', steps: [
      { say: 'Három halmaz: a 2-vel, a 3-mal és az 5-tel oszthatók. Belülről kezdjük: mindhárommal, vagyis 30-cal osztható 3 szám van: a 30, a 60 és a 90.', show: [VENN, { t: 'do', id: 'v', put: [0], delay: 5.2 }] },
      { say: 'Pontosan kettővel: 6-tal osztható 15 szám, ebből 3 a közepén van, marad 12. 10-zel 9, marad 6. 15-tel 6, marad 3.', show: { t: 'do', id: 'v', shade: '(A∩B\\C)∪(A∩C\\B)∪(B∩C\\A)', tone: 'amber', put: [1, 2, 3] } },
      { say: 'Csak 2-vel: 45-ből levonjuk a 12-t, a 6-ot és a 3-at, marad 24. Csak 3-mal: 30-ból 12, 3 és 3, marad 12. Csak 5-tel: 18-ból 6, 3 és 3, marad 6.', show: { t: 'do', id: 'v', shade: '(A\\(B∪C))∪(B\\(A∪C))∪(C\\(A∪B))', tone: 'green', put: [4, 5, 6] } },
      { say: 'Pontosan az egyikkel: 24 meg 12 meg 6, vagyis 42. Kívül pedig 24 szám marad, ezzel a 90 meg is van.', show: [{ t: 'do', id: 'v', put: [7] }, valasz('pontosan egy:   24 + 12 + 6 = <b>42</b>')] },
    ] },
    // 17
    { kicker: 'Érettségi feladat', title: 'Mire jár a 6 pont?', steps: [
      { say: 'Az útmutató így pontoz: a csak 2-vel oszthatók száma, a 24, 2 pont. A csak 3-mal és a csak 5-tel oszthatók 3 pont. Az összeg 1 pont.', show: pontok('csak 2-vel (24)  2  +  csak 3-mal és csak 5-tel (12; 6)  3  +  összeg  1') },
      { say: 'A szitaformulával is lehet: 45 meg 30 meg 18, mínusz kétszer a páronkéntiek, plusz háromszor a közös rész. Ez is 42.', show: sor('purple', '🔁', '45 + 30 + 18 − 2 · (15 + 9 + 6) + 3 · 3 = <b>42</b>') },
      { say: 'Tipikus hiba: a szokásos szitát írod fel, és 66 jön ki. Csakhogy az azoknak a száma, amelyek legalább az egyikkel oszthatók. A kérdés pontosan egyet kért!', show: sor('red', '✗', '45 + 30 + 18 − (15 + 9 + 6) + 3 = 66   ⟵   ez a <b>legalább egy</b>') },
      { say: 'Ezért jó a Venn-ábra: rajta látod, melyik tartomány kell.', show: jegyzet('Rajzold le! Az ábrán látod, melyik tartományt kérdezik.') },
    ] },
    // 18
    { kicker: 'Szóbeli', title: 'Így mondd el a szóbelin', steps: [
      { say: 'Hogyan add elő Euklidesz tételét a szóbelin? Először mondd ki pontosan a tételt: végtelen sok prímszám van.', show: sor('blue', '1', 'a tétel pontosan:   „<b>végtelen sok</b> prímszám van”') },
      { say: 'Aztán nevezd meg a módszert: indirekt bizonyítás. Feltesszük az állítás ellenkezőjét.', show: sor('purple', '2', 'a módszer neve:   „<b>indirekt</b> bizonyítás”') },
      { say: 'Utána jöjjenek a lépések, és mindegyiknél mondd meg, miért. Miért van az N-nek prímosztója? Miért osztaná az 1-et?', show: sor('green', '3', 'lépések, mindegyiknél:   <b>miért?</b>      (N &gt; 1  ⟹  van prímosztója)') },
      { say: 'A végén mondj példát, például a 30 031-et, és kapcsold más tételhez, például az alaptételhez.', show: sor('amber', '4', 'saját példa:   30 031 = 59 · 509;      kapcsolat:   az alaptétel') },
      { say: 'Gyakorold hangosan! Ami fejben világos, kimondva néha meglepően nehéz.', show: jegyzet('Gyakorold hangosan!') },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Oszthatóságot szorzattá alakítással vagy maradékosztályokkal bizonyítunk.', show: sor('blue', '1', 'bizonyítás:   <b>szorzattá alakítás</b> vagy <b>maradékosztályok</b>') },
      { say: 'Nagy hatványnál keresd az 1 maradékot, onnan minden ismétlődik.', show: sor('purple', '2', 'nagy hatvány:   keresd az <b>1 maradékot</b>') },
      { say: 'Az osztók száma: minden kitevőhöz adj egyet, és szorozz. Páratlan sok osztója csak a négyzetszámnak van.', show: sor('green', '3', 'd(n) = (α + 1)(β + 1)…;      páratlan   ⟺   <b>négyzetszám</b>') },
      { say: 'Euklidesznél: az N-nek van prímosztója, és az nincs a listán. Nem az N a prím!', show: sor('red', '4', 'Euklidesz:   az N-nek van <b>új prímosztója</b>') },
      { say: 'Szitánál pedig belülről kifelé töltsd ki az ábrát.', show: sor('amber', '5', 'szita:   Venn-ábra <b>belülről kifelé</b>') },
      { say: 'A következő videóban hét emelt szintű feladat vár. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
