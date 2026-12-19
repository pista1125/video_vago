// Érettségi · 2. Kombinatorika és gráfok · 2.1 Összeszámlálás, szorzási szabály · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/02-kombinatorika-grafok/01-… (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, rekesz, ir, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const MENU = A.fa(1500, 330, [
  { k: 'gy', x: 750, y: 36, html: 'Ebéd' },
  { k: 'l1', x: 390, y: 160, szulo: 'gy', html: 'húsleves' }, { k: 'l2', x: 1110, y: 160, szulo: 'gy', html: 'gulyás', tone: 'purple' },
  { k: 'a1', x: 130, y: 290, szulo: 'l1', html: 'rántott hús' }, { k: 'a2', x: 390, y: 290, szulo: 'l1', html: 'hal' }, { k: 'a3', x: 610, y: 290, szulo: 'l1', html: 'tészta' },
  { k: 'b1', x: 870, y: 290, szulo: 'l2', html: 'rántott hús', tone: 'purple' }, { k: 'b2', x: 1110, y: 290, szulo: 'l2', html: 'hal', tone: 'purple' }, { k: 'b3', x: 1340, y: 290, szulo: 'l2', html: 'tészta', tone: 'purple' },
]);
// összes = jó + rossz
const SAV = A.svg(1400, 190, `${A.resz('jo', `<rect x="10" y="60" width="880" height="110" rx="18" fill="${A.C.zold}" stroke="${A.VON}" stroke-width="5"/>${A.tx(450, 117, 'ami kell', 56)}`)}
  ${A.resz('rossz', `<rect x="890" y="60" width="500" height="110" rx="18" fill="${A.C.piros}" stroke="${A.VON}" stroke-width="5"/>${A.tx(1140, 117, 'ami nem kell', 56)}`)}
  ${A.resz('mind', A.huz('M14 44V18H1386V44', A.VON, 6) + A.tx(700, 20, 'összes', 48, { halo: true }), true)}`);
// három kocka: 6, 6, 2
const KOCKAK = A.svg(520, 130, A.resz('k1', A.kockaLap(20, 12, 6, 106)) + A.resz('k2', A.kockaLap(206, 12, 6, 106)) + A.resz('k3', A.kockaLap(392, 12, 2, 106)));

module.exports = {
  id: 'erettsegi_2_1_osszeszamlalas',
  course: 'Érettségi · 2. Kombinatorika és gráfok',
  lesson: 'Összeszámlálás, szorzási szabály',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a kombinatorika alapjait nézzük meg: hogyan számoljuk össze a lehetőségeket úgy, hogy egy se maradjon ki.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Három dobókockával dobsz. Egy kockán egyhatod az esély a hatosra. Háromszor egyhatod az egy fél. Akkor az esetek felében lesz köztük hatos?',
      show: [{ t: 'emojik', e: ['🎲', '🎲', '🎲'], at: 0.15 }, { t: 'iras', text: '3 · 1/6 = 1/2', at: 0.6 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj, a videó közben megkapod a választ!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a rendszerezett felsorolásról, a szorzási szabályról, a számképzésről, és arról, mikor jobb az összesből kivonni a rosszakat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Rendszerezett felsorolás', szo: 'felsorolásról' },
        { html: 'Szorzási szabály', szo: 'szorzási' },
        { html: 'Számképzés', szo: 'számképzésről' },
        { html: 'Összes mínusz rossz', szo: 'kivonni' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 2. Kombinatorika és gráfok · 2.1', title: 'Összeszámlálás, szorzási szabály', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek középszintű feladatsorainak több mint felében volt ilyen összeszámlálós feladat.', show: kiemelt('blue', 'Hányféleképpen?', 'Ha ezt a szót látod, kombinatorika következik.') },
      { say: 'Az első részben általában 2-4 pontot ér.', show: sor('green', 'I.', 'I. rész: 2–4 pont, rövid számolás') },
      { say: 'A második részben egy hosszabb feladat egyik kérdése, 3-7 pontért.', show: sor('purple', 'II.', 'II. rész: 3–7 pont, egy nagyobb feladat része') },
      { say: 'És a valószínűségszámításhoz is ez kell, mert ott is eseteket számolunk össze. Szóval ez a téma kétszer is visszatérül!', show: jegyzet('A valószínűséghez is ez az alap.') },
    ] },
    // 3
    { kicker: 'Felsorolás', title: 'Rendszerezett felsorolás', steps: [
      { say: 'A legegyszerűbb módszer, ha felsorolod az eseteket. De rendszerben! Példa: hányféleképpen írható fel a 6 pozitív egészek összegeként, ha a sorrend nem számít?',
        show: sor('blue', '❓', 'Hányféleképpen írható fel a 6 pozitív egészek összegeként?   (1 + 5 = 5 + 1)') },
      { say: 'A rendszer: mindig a legnagyobb tagot írom előre, és onnan megyek lefelé. Kezdem a 6-tal, aztán az 5-tel kezdődők, majd a 4-gyel kezdődők.',
        show: sor('indigo', '1', '6      5 + 1      4 + 2      4 + 1 + 1') },
      { say: 'Jönnek a 3-mal kezdődők.', show: sor('indigo', '2', '3 + 3      3 + 2 + 1      3 + 1 + 1 + 1') },
      { say: 'Végül a 2-vel kezdődők, és az, ahol csupa 1-es van.', show: sor('indigo', '3', '2 + 2 + 2      2 + 2 + 1 + 1      2 + 1 + 1 + 1 + 1      1 + 1 + 1 + 1 + 1 + 1') },
      { say: 'Ez összesen 11 eset. Az érettségin a rendezett, teljes felsorolás is teljes pontot ér!', show: valasz('<b>11</b> eset   – a rendezett felsorolás is teljes értékű megoldás') },
    ] },
    // 4
    { kicker: 'Fadiagram', title: 'Fadiagram: minden ág egy lehetőség', steps: [
      { say: 'Egy étteremben két leves és három főétel közül választhatsz. Hányféle ebéd állítható össze?', show: A.abra('m', MENU, 'fadiagram: 2 leves, mindegyik alatt 3 főétel') },
      { say: 'Először a levest választod: húsleves vagy gulyás. Ez két ág.', show: cs('m', { mutat: ['l1', 'l2'], leir: 'a két leves ága' }) },
      { say: 'Mindkét leves után három főétel jöhet: rántott hús, hal vagy tészta.', show: cs('m', { mutat: ['a1', 'a2', 'a3', 'b1', 'b2', 'b3'], leir: 'mindkét leves alatt a három főétel' }) },
      { say: 'Alul hat végpont van, tehát hatféle ebéd lehet. Kétszer három.', show: valasz('2 · 3 = <b>6</b> féle ebéd') },
    ] },
    // 5
    { kicker: 'Szorzási szabály', title: 'A szorzási szabály', steps: [
      { say: 'Nagy fát rajzolni fárasztó. Szerencsére nem is kell! Minden döntésnek rajzolj egy rekeszt!', show: rekesz('r', ['leves', 'főétel', 'desszert']) },
      { say: 'A rekeszbe azt írd, hány lehetőség van: 2 leves, 3 főétel, és mondjuk 4 desszert. A számokat összeszorzod: 24.', show: ir('r', [[0, 2], [1, 3], [2, 4]], '= 24') },
      { say: 'Ez a szorzási szabály: ha egymás után döntesz, és minden döntésnél tudod, hány lehetőség van, akkor a számokat összeszorzod.',
        show: kiemelt('blue', 'Szorzási szabály', 'Egymás utáni döntéseknél a lehetőségek számát <b>összeszorozzuk</b>.') },
      { say: 'Egy feltétel van: a második döntésnél mindig ugyanannyi lehetőségnek kell lennie, akárhogy döntöttél az elsőnél.', show: jegyzet('Minden ágon ugyanannyi folytatás legyen!') },
    ] },
    // 6
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz, egy igazi érettségi feladattal! Egy kártyajáték minden lapján egy sárkány van. A szín ötféle, a fejek száma 1, 3 vagy 7, a méret kicsi vagy nagy. Minden lehetséges sárkány egyszer szerepel. Hány lap van a játékban?',
        show: feladat(0, 1, '2026. október · I. rész, 3. feladat', 2, 'Egy kártyajáték lapjain sárkányok vannak. <b>Színük</b> piros, kék, sárga, lila vagy zöld; <b>fejük száma</b> 1, 3 vagy 7; <b>méretük</b> kicsi vagy nagy. Az összes lehetséges sárkány egyszer fordul elő. Hány lap van a kártyajátékban?') },
      SZUNET(),
      { say: 'Három döntés, három rekesz. 5 szín, 3 fejszám, 2 méret.', show: [rekesz('s', ['szín', 'fej', 'méret'], { h: 220 }), ir('s', [[0, 5], [1, 3], [2, 2]], '= 30')] },
      { say: 'Ötször három az 15, szorozva kettővel az 30. A játékban 30 lap van.', show: valasz('<b>30</b> lap van a kártyajátékban.') },
    ] },
    // 7
    { kicker: 'Számképzés', title: 'Számképzés: két kérdés', steps: [
      { say: 'Az érettségi kedvence: hány ilyen meg olyan szám van? Mielőtt számolni kezdesz, tegyél fel két kérdést!', show: kiemelt('purple', 'Két kérdés', 'Mielőtt bármit szoroznál, válaszolj ezekre!') },
      { say: 'Első: állhat elöl nulla? Nem! A nullával kezdődő 0 4 2 nem háromjegyű szám.', show: sor('red', '1', 'Állhat elöl 0?   Nem!   042 nem háromjegyű szám.') },
      { say: 'Második: ismétlődhet a számjegy? Ezt mindig a feladat szövege mondja meg.', show: sor('indigo', '2', 'Ismétlődhet a számjegy?   A szöveg dönti el.') },
      { say: 'Figyeld a „különböző” szót! Ha különböző számjegyekből áll, akkor nincs ismétlés.', show: sor('green', '🔎', '„<b>különböző</b> számjegyekből” ⟶ nincs ismétlés') },
      { say: 'De vigyázz! „Hány különböző szám képezhető?” Itt a számok különböznek, nem a számjegyek!', show: jegyzet('„Hány <b>különböző szám</b>…” – ez nem tiltja az ismétlést!') },
    ] },
    // 8
    { kicker: 'Számképzés', title: 'Ismétléssel és anélkül', steps: [
      { say: 'Hány háromjegyű szám képezhető a 0, 1, 2, 3, 4 számjegyekből, ha egy számjegy többször is szerepelhet?', show: [sor('blue', '📋', 'Számjegyek:   0   1   2   3   4'), rekesz('a', ['százas', 'tízes', 'egyes'], { s: 120, h: 246 })] },
      { say: 'Az első helyre a 0 nem kerülhet, ezért 4 lehetőség van. A másik két helyre bármelyik jöhet, 5 meg 5. Összesen 100.', show: ir('a', [[0, 4, 'a 0 nem', 'red'], [1, 5, 'bármelyik'], [2, 5, 'bármelyik']], '= 100') },
      { say: 'És ha a számjegyek különbözők? Megint az első hellyel kezdem, mert ott van a szigorúbb feltétel.', show: rekesz('b', 3, { s: 120, h: 190 }) },
      { say: 'Az elsőre 4 lehetőség. A másodikra is 4, mert egy számjegyet már elhasználtam, de a 0 itt már szabad! A harmadikra 3 marad. Összesen 48.', show: ir('b', [[0, 4, 'a 0 nem', 'red'], [1, 4, 'a 0 már igen'], [2, 3, 'ami maradt']], '= 48') },
    ] },
    // 9
    { kicker: 'Két szabály', title: 'ÉS vagy VAGY?', steps: [
      { say: 'Mikor kell szorozni, és mikor összeadni? Figyeld a kötőszót!', show: kiemelt('blue', 'A kötőszó dönt', 'ÉS ⟶ szorzás            VAGY ⟶ összeadás') },
      { say: 'Levest és főételt is választasz: 2-szer 3, az 6.', show: sor('green', '·', 'leves <b>ÉS</b> főétel:   2 · 3 = 6') },
      { say: 'De ha Egerbe 4 busz vagy 3 vonat visz, és csak az egyikkel mész, akkor 4 meg 3, vagyis 7 lehetőséged van.', show: sor('purple', '+', 'busz <b>VAGY</b> vonat:   4 + 3 = 7') },
      { say: 'Ha oda-vissza utazol, oda is, vissza is választasz egyet. Ez már és: 7-szer 7, az 49.', show: sor('indigo', '🔁', 'oda <b>ÉS</b> vissza:   7 · 7 = 49') },
      { say: 'Összeadni csak akkor szabad, ha a két csoportnak nincs közös esete.', show: jegyzet('Összeadni csak akkor szabad, ha nincs közös eset!') },
    ] },
    // 10
    { kicker: 'Trükk', title: 'Összes mínusz rossz', steps: [
      { say: 'Most jön a kedvenc trükköm! Néha könnyebb azt megszámolni, ami nem kell.', show: A.abra('s', SAV, 'egy sáv két részre osztva: ami kell, és ami nem kell') },
      { say: 'Ha ismered az összes esetet, és ebből kivonod a rosszakat, akkor pont a jók maradnak.', show: [cs('s', { mutat: ['mind'], leir: 'kapocs a teljes sáv fölött: összes' }), eredmeny('ami kell = összes − ami nem kell')] },
      { say: 'Mikor gondolj erre? Ha a szövegben azt látod: legalább egy. Ennek az ellentettje az, hogy egy sem. Azt pedig sokkal könnyebb megszámolni.',
        show: kiemelt('amber', 'Jelszó: legalább egy', '„legalább egy” ellentettje: „<b>egy sem</b>”') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: három kocka', steps: [
      { say: 'És itt a videó eleji kérdés! Három kockával dobsz. Hány esetben van köztük hatos? Legalább egy hatos, tehát jöhet a trükk!', show: A.abra('k', KOCKAK, 'három dobókocka: 6, 6, 2') },
      { say: 'Az összes eset: 6-szor 6-szor 6, az 216. Hatos nélkül kockánként 5 lehetőség marad: 5-ször 5-ször 5, az 125.', show: sor('indigo', '1', 'összes:   6 · 6 · 6 = 216            nincs hatos:   5 · 5 · 5 = 125') },
      { say: 'A különbség 91. Ez a 216-nak nem a fele, csak nagyjából 42 százaléka.', show: valasz('216 − 125 = <b>91</b> eset      ⟹      nem a fele, csak kb. 42%') },
      { say: 'Mi volt a hiba a háromszor egyhatodban? Nézd a 6, 6, 2 dobást! Ezt az első kockánál is megszámoltuk, meg a másodiknál is.', show: [cs('k', { szin: [['k1', A.C.sarga], ['k2', A.C.sarga]], leir: 'a két hatos kiemelése' }), jegyzet('3 · 36 = 108 rossz: a (6; 6; 2) kétszer szerepel benne.')] },
    ] },
    // 12
    { kicker: 'Esetek', title: 'Mikor kell esetekre bontani?', steps: [
      { say: 'Hány olyan háromjegyű páros szám van, amelynek a számjegyei különbözők?', show: [sor('blue', '❓', 'Hány háromjegyű <b>páros</b> szám van <b>különböző</b> számjegyekkel?'), rekesz('p', ['százas', 'tízes', 'egyes'], { h: 290 })] },
      { say: 'Az utolsó helyre páros számjegy kell: 0, 2, 4, 6 vagy 8. Ez 5 lehetőség.', show: ir('p', [[2, 5, '0, 2, 4, 6, 8', 'purple']]) },
      { say: 'És az első helyre? Ha a végére a 0 került, akkor 9 számjegy maradt. Ha a végére a 2, akkor csak 8, mert a 0 sem lehet elöl.', show: ir('p', [[0, '?', '8 vagy 9?', 'red']]) },
      { say: 'A folytatások száma függ attól, mit írtunk a végére. Ilyenkor nem lehet egyben szorozni. Bontsd esetekre!', show: kiemelt('red', 'Itt megáll a szorzás', 'Ha nem minden ágon ugyanannyi a folytatás, <b>bontsd esetekre!</b>') },
    ] },
    // 13
    { kicker: 'Esetek', title: 'A két eset', steps: [
      { say: 'Első eset: a szám 0-ra végződik. Az utolsó hely kész, ez 1 lehetőség. Az elsőre 9, a másodikra 8 marad. Ez 72.',
        show: [rekesz('e', ['százas', 'tízes', 'egyes'], { s: 120, h: 246 }), ir('e', [[2, 1, 'csak a 0', 'purple'], [0, 9], [1, 8]], '= 72')] },
      { say: 'Második eset: nem 0-ra végződik. A végére 2, 4, 6 vagy 8 jöhet, ez 4. Elöl nem lehet 0, és az sem, ami a végén van: 8. Középre megint 8, mert ott a 0 már lehet.',
        show: [rekesz('m', 3, { s: 120, h: 190 }), ir('m', [[2, 4, '2, 4, 6, 8', 'purple'], [0, 8, 'a 0 nem', 'red'], [1, 8, 'a 0 már igen']], '= 256')] },
      { say: 'A két eset közül vagy az egyik, vagy a másik teljesül, tehát összeadunk: 72 meg 256, az 328.', show: valasz('72 + 256 = <b>328</b>') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Három hiba, amivel a legtöbben pontot veszítenek. Az első: a nulla az első helyen. Mindig nézd meg, szerepel-e a számjegyek között!', show: sor('red', '1', 'Elöl 0 áll   ⟶   előbb az első helyet számold!') },
      { say: 'A második: a nullát a második helyről is kihagyják. Ott viszont már szabad!', show: sor('red', '2', 'A 0 a 2. helyről is lemarad   ⟶   ott már lehet!') },
      { say: 'A harmadik: ugyanazt az esetet kétszer számolják meg, mint a kockáknál.', show: sor('red', '3', 'Egy eset kétszer szerepel   ⟶   összes mínusz rossz!') },
      { say: 'Segít, ha kis számokkal kipróbálod, és felsorolod az eseteket.', show: jegyzet('Bizonytalan vagy? Próbáld ki kisebb számokkal!') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Még egy feladat neked! Hány olyan háromjegyű szám van, amelyben szerepel a 0 számjegy?', show: { t: 'feladat', n: 0, szint: 2, html: 'Hány olyan háromjegyű szám van, amelyben szerepel a <b>0</b> számjegy?' } },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Gondolj a trükkre!'),
      { say: 'Szerepel benne 0, vagyis legalább egy nulla van. Összes mínusz rossz! Az összes háromjegyű szám: 9-szer 10-szer 10, az 900.', show: sor('indigo', '1', 'összes háromjegyű:   9 · 10 · 10 = 900') },
      { say: 'Amelyikben nincs 0: minden helyre 9-féle számjegy jöhet, ez 9-szer 9-szer 9, az 729.', show: sor('indigo', '2', 'nincs benne 0:   9 · 9 · 9 = 729') },
      { say: 'A különbség 171.', show: valasz('900 − 729 = <b>171</b>') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Minden összeszámlálásnál ezt a három kérdést tedd fel. Első: számít a sorrend?', show: sor('blue', '1', 'Számít a <b>sorrend</b>?') },
      { say: 'Második: ismétlődhet valami?', show: sor('purple', '2', '<b>Ismétlődhet</b> valami?') },
      { say: 'Harmadik: és vagy vagy? Ha és, akkor szorzol, ha vagy, akkor összeadsz.', show: sor('green', '3', '<b>ÉS</b> ⟶ szorzás      <b>VAGY</b> ⟶ összeadás') },
      { say: 'Ha legalább egyet kérnek, jöhet az összes mínusz rossz.', show: sor('amber', '4', '„legalább egy” ⟶ összes − egy sem') },
      { say: 'A következő videóban érettségi feladatokon gyakoroljuk mindezt. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
