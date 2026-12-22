// Érettségi · 4. Hatvány, gyök, logaritmus · 4.3 A logaritmus · EMELT SZINTŰ TANANYAG + FELADATOK
// Forrás: skillup-academy/src/components/math/graduation/topics/04-hatvany-gyok-logaritmus/03-logaritmus (theory.tsx, emelt rész)
// Érettségi feladatok (12 pont): 2020. május emelt 2. c) (LOG-abc rendszám, 6 pont, a fejtörő) és 2021. május emelt 1. b) (6 pont).
//   A 2021. máj. 1. b) utolsó tagja log₄ 8⁹ (a feladatlap pdf-szövegében „89”); a megoldás x = 8. A logaritmusos egyenletek a 6.7 videóban jönnek.
// Szóbeli tétel: a logaritmus-azonosságok és az alapváltás bizonyítása. Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 12.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

// Alap – kitevő – eredmény ábra (a témakör visszatérő ábrája; később egységesítve lesz):
//   aker('2', '?', '32', 'kitevo') -> bal oldalt nagy alap, jobb felső sarokban a kitevő, „= eredmény”, a hiányzó helyen piros „?”, kék keretes doboz.
//   hianyzik: 'alap' | 'kitevo' | 'eredmeny';  o: { id, sz (megjelenített szélesség) }
const aker = (alap, kitevo, eredmeny, hianyzik, o = {}) => A.abra(o.id || 'ak', A.aker(alap, kitevo, eredmeny, hianyzik, { cimke: true, sz: o.sz }), `${alap} a(z) ${kitevo}. hatványon = ${eredmeny}`);  // engine/abrak.js

const LOG = (a, x) => `log<sub>${a}</sub> ${x}`;

module.exports = {
  id: 'erettsegi_4_3_emelt_logaritmus',
  course: 'Érettségi · Emelt szint · 4. Hatvány, gyök, logaritmus',
  lesson: 'A logaritmus emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a logaritmus emelt szintű kiegészítője: bizonyítások a szóbelire, és két érettségi feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A rendszám: LOG, utána három számjegy, a, b és c, és a alapú logaritmus b egyenlő c. Például a LOG 2 8 3 jó, mert 2 a harmadikon 8. Hány ilyen rendszám van?',
      show: [{ t: 'emoji', e: '🚗', at: 0.05 }, { t: 'cimke', html: 'LOG-283', at: 0.3 }, { t: 'iras', text: 'log a b = c   –   hány ilyen van?', at: 0.7 }] },
    { say: 'Gondold végig! Ez érettségi feladat volt, a videóban megoldjuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: hogyan bizonyítjuk az azonosságokat, hogyan váltunk alapot, hogyan fejezünk ki egy logaritmust betűkkel, és megoldunk két érettségi feladatot.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Bizonyítások', szo: 'bizonyítjuk' },
        { html: 'Alapváltás', szo: 'alapot' },
        { html: 'Paraméteres kifejezés', szo: 'betűkkel' },
        { html: 'Két érettségi feladat', szo: 'érettségi' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 4.3', title: 'A logaritmus emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emlékszel? A logaritmus egy hiányzó kitevő. 2 a hányadikon 32? Az ötödiken, tehát kettes alapú logaritmus 32 egyenlő 5.',
        show: { ...aker('2', '5', '32', 'kitevo', { sz: 420 }), w: 440, bal: true } },
      { say: 'Emelt szinten három dolgot kérnek. A szóbelin tétel: az azonosságok bizonyítása a definícióból.',
        show: sor('purple', '1', 'szóbeli: az azonosságok <b>bizonyítása</b>') },
      { say: 'Az írásbelin: alapváltás és átalakítás, például egy logaritmus kifejezése betűkkel.',
        show: sor('blue', '2', 'írásbeli: <b>alapváltás</b>, átalakítás, paraméteres kifejezés') },
      { say: 'És gyakran logaritmusos egyenlet. Ezekkel a 6.7-es videó foglalkozik részletesen, ma egyet nézünk meg.',
        show: sor('green', '3', 'egyenletek: a 6.7 videóban, ma egy érettségi példa') },
      { say: 'Ma két érettségi feladat jön, összesen 12 pont értékben.',
        show: jegyzet('Ma: 2020. május 2. c) és 2021. május 1. b) – 12 pont') },
    ] },
    // 3
    { kicker: 'Szóbeli tétel', title: 'A szorzat logaritmusa – bizonyítás', steps: [
      { say: 'A definíció: a alapú logaritmus x az a kitevő, amelyre a-t emelve x-et kapunk. Feltételek: a pozitív, nem 1, és x pozitív.',
        show: [{ ...aker('a', 'u', 'x', 'kitevo', { sz: 380 }), w: 400, bal: true },
          kiemelt('purple', 'Definíció', `${LOG('a', 'x')} = u   ⟺   a<sup>u</sup> = x      (a &gt; 0,  a ≠ 1,  x &gt; 0)`)] },
      { say: 'Állítás: a szorzat logaritmusa a logaritmusok összege. Az ötlet: a logaritmusokat nevezzük el, és írjuk át hatványra!',
        show: sor('blue', '?', `${LOG('a', '(xy)')} = ${LOG('a', 'x')} + ${LOG('a', 'y')}      (x, y &gt; 0)`) },
      { say: 'Legyen u az a alapú logaritmus x, és v az a alapú logaritmus y. A definíció szerint a az u-adikon x, a a v-ediken y.',
        show: sor('blue', '1', `u = ${LOG('a', 'x')},   v = ${LOG('a', 'y')}   ⟹   a<sup>u</sup> = x,   a<sup>v</sup> = y`) },
      { say: 'Szorozzuk össze! A hatványozás azonossága szerint x-szer y egyenlő a az u plusz v-ediken.',
        show: sor('purple', '2', 'xy = a<sup>u</sup> · a<sup>v</sup> = a<sup>u+v</sup>') },
      { say: 'Ez pont azt jelenti, hogy x-szer y logaritmusa u plusz v. Visszaírva: a logaritmusok összege. Kész!',
        show: valasz(`${LOG('a', '(xy)')} = u + v = ${LOG('a', 'x')} + ${LOG('a', 'y')}   ∎`) },
    ] },
    // 4
    { kicker: 'Szóbeli tétel', title: 'Hányados és hatvány logaritmusa', steps: [
      { say: 'Ugyanezzel a módszerrel megy a hányados is: x per y egyenlő a az u-adikon per a a v-ediken, vagyis a az u mínusz v-ediken.',
        show: sor('blue', '1', `${tort('x', 'y')} = ${tort('a<sup>u</sup>', 'a<sup>v</sup>')} = a<sup>u−v</sup>   ⟹   ${LOG('a', tort('x', 'y'))} = ${LOG('a', 'x')} − ${LOG('a', 'y')}`) },
      { say: 'És a hatvány: x a k-adikon egyenlő a az u-adikon, az egész a k-adikon, vagyis a a k-szor u-adikon. Ezért a logaritmusa k-szor u.',
        show: sor('purple', '2', `x<sup>k</sup> = (a<sup>u</sup>)<sup>k</sup> = a<sup>ku</sup>   ⟹   ${LOG('a', 'x<sup>k</sup>')} = k · ${LOG('a', 'x')}`) },
      { say: 'A recept mindhárom bizonyításnál ugyanaz: logaritmusból hatvány, hatványazonosság, aztán vissza logaritmusra.',
        show: eredmeny('Recept: log ⟶ hatvány ⟶ hatványazonosság ⟶ vissza log') },
      { say: 'A szóbelin két mondatot ne felejts el! Az elején mondd ki a feltételeket. A végén pedig azt, hogy az a az x-ediken függvény szigorúan monoton, ezért egy hatványnak csak egy kitevője lehet.',
        show: sor('red', '!', 'szóbelin: <b>feltételek</b> az elején,   <b>szigorú monotonitás</b>: a<sup>p</sup> = a<sup>q</sup> ⟹ p = q') },
    ] },
    // 5
    { kicker: 'Alapváltás', title: 'Áttérés más alapra', steps: [
      { say: 'A számológép csak tízes és e alapú logaritmust tud. Mi van, ha kettes alapú kell? Erre való az alapváltás.',
        show: kiemelt('purple', 'Alapváltás', `${LOG('a', 'b')} = ${tort(LOG('c', 'b'), LOG('c', 'a'))}      (a, b, c &gt; 0,   a ≠ 1,  c ≠ 1)`) },
      { say: 'Bizonyítás: legyen x az a alapú logaritmus b. Ekkor a az x-ediken b.',
        show: sor('blue', '1', `x = ${LOG('a', 'b')}   ⟹   a<sup>x</sup> = b`) },
      { say: 'Mindkét oldal pozitív, vegyük a c alapú logaritmusukat! A hatvány logaritmusa miatt a kitevő kijön szorzónak.',
        show: sor('blue', '2', `${LOG('c', 'a<sup>x</sup>')} = ${LOG('c', 'b')}   ⟹   x · ${LOG('c', 'a')} = ${LOG('c', 'b')}`) },
      { say: 'Mivel a nem 1, a c alapú logaritmusa nem 0, ezért oszthatunk vele. Kész!',
        show: valasz(`x = ${tort(LOG('c', 'b'), LOG('c', 'a'))}   ∎      (${LOG('c', 'a')} ≠ 0, mert a ≠ 1)`) },
      { say: 'Számológépen: kettes alapú logaritmus 10 egyenlő lg 10 per lg 2, ez körülbelül 3,32.',
        show: sor('green', '3', `${LOG('2', '10')} = ${tort('lg 10', 'lg 2')} ≈ 3,32`) },
    ] },
    // 6
    { kicker: 'Alapváltás', title: 'Három hasznos következmény', steps: [
      { say: 'Az alapváltásból három gyors szabály jön. Az első: ha c helyére b-t írunk, akkor a alapú logaritmus b szor b alapú logaritmus a egyenlő 1.',
        show: sor('blue', '1', `${LOG('a', 'b')} = ${tort('1', LOG('b', 'a'))}   ⟺   ${LOG('a', 'b')} · ${LOG('b', 'a')} = 1`) },
      { say: 'Például kettes alapú logaritmus 8 az 3, nyolcas alapú logaritmus 2 az egyharmad. A szorzatuk 1.',
        show: sor('blue', '→', `${LOG('2', '8')} · ${LOG('8', '2')} = 3 · ${tort('1', '3')} = 1`) },
      { say: 'A második: ha az alap egy hatvány, a kitevője a logaritmus elé kerül, reciprokként.',
        show: sor('purple', '2', `${LOG('a<sup>k</sup>', 'b')} = ${tort('1', 'k')} · ${LOG('a', 'b')}:      ${LOG('4', '8')} = ${tort('1', '2')} · ${LOG('2', '8')} = ${tort('3', '2')}`) },
      { say: 'A harmadik a láncszabály: kettes alapú logaritmus 5 szor ötös alapú logaritmus 8 egyenlő kettes alapú logaritmus 8, vagyis 3.',
        show: sor('green', '3', `${LOG('a', 'b')} · ${LOG('b', 'c')} = ${LOG('a', 'c')}:      ${LOG('2', '5')} · ${LOG('5', '8')} = ${LOG('2', '8')} = 3`) },
      { say: 'A tipp: ha a feladatban 2, 4 és 8 alapú logaritmusok vannak, írd át mindet kettes alapra! Ez kell majd a mai második érettségi feladatban is.',
        show: jegyzet('Tipp: 2, 4, 8 alap ⟶ minden kettes alapra; 3, 9, 27 ⟶ hármas alapra.') },
    ] },
    // 7
    { kicker: 'Csapda', title: 'Páros kitevő: abszolútérték!', steps: [
      { say: 'Most egy csapda. Lg x négyzet egyenlő 2 lg x? Csak akkor, ha x pozitív! Az x négyzet negatív x-re is pozitív.',
        show: kiemelt('red', 'Páros kitevő', `lg x<sup>2</sup> = 2 · lg |x|      (x ≠ 0),   és nem 2 · lg x`) },
      { say: 'Nézd x egyenlő mínusz 3-mal! Lg 9 létezik, de 2-szer lg mínusz 3 nem.',
        show: sor('red', '1', 'x = −3:   lg (−3)<sup>2</sup> = lg 9 létezik,   de 2 · lg (−3) nincs értelmezve') },
      { say: 'Egyenletben ez megoldást veszít. Lg x négyzet egyenlő 2: x négyzet 100, tehát x plusz vagy mínusz 10.',
        show: sor('blue', '2', 'lg x<sup>2</sup> = 2   ⟹   x<sup>2</sup> = 100   ⟹   x = 10  vagy  x = −10') },
      { say: 'Ha viszont rögtön 2 lg x-et írsz, akkor csak a 10 jön ki. A mínusz 10 elveszett!',
        show: sor('red', '3', '2 · lg x = 2   ⟹   x = 10   – a −10 <b>elveszett!</b>') },
      { say: 'Ha viszont az értelmezési tartományból úgyis x pozitív, mert például log x a köbön is szerepel, akkor nyugodtan írhatsz 2 log x-et. Ez lesz a második érettségi feladatban.',
        show: jegyzet('Ha az értelmezési tartomány miatt úgyis x &gt; 0, akkor szabad: log x<sup>2</sup> = 2 · log x.') },
    ] },
    // 8
    { kicker: 'Paraméteres kifejezés', title: 'Fejezd ki betűkkel!', steps: [
      { say: 'Gyakori emelt feladat: legyen lg 2 egyenlő a, lg 3 egyenlő b. Fejezzük ki más logaritmusokat a-val és b-vel!',
        show: kiemelt('purple', 'Adott', 'lg 2 = a,      lg 3 = b') },
      { say: 'Lg 12: bontsuk prímtényezőkre! 12 egyenlő 2 a négyzeten szor 3, tehát lg 12 egyenlő 2a plusz b.',
        show: sor('blue', '1', 'lg 12 = lg (2<sup>2</sup> · 3) = 2 · lg 2 + lg 3 = <b>2a + b</b>') },
      { say: 'Lg 5? Az 5 nem 2-ből és 3-ból áll. A trükk: 5 egyenlő 10 per 2, és lg 10 egyenlő 1. Tehát lg 5 egyenlő 1 mínusz a.',
        show: sor('green', '2', `lg 5 = lg ${tort('10', '2')} = 1 − lg 2 = <b>1 − a</b>`) },
      { say: 'És ha más az alap? Hatos alapú logaritmus 15: először tízes alapra váltunk, utána prímtényezők és az 5-ös trükk.',
        show: sor('purple', '3', `${LOG('6', '15')} = ${tort('lg 15', 'lg 6')} = ${tort('lg 3 + lg 5', 'lg 2 + lg 3')} = <b>${tort('b + 1 − a', 'a + b')}</b>`) },
      { say: 'A recept: alapváltás a megadott alapra, prímtényezős felbontás, és az lg 5 egyenlő 1 mínusz lg 2.',
        show: eredmeny('Recept: alapváltás ⟶ prímtényezők ⟶ lg 5 = 1 − lg 2') },
    ] },
    // 9
    { kicker: 'Érettségi feladat', title: 'A rendszámos feladat', steps: [
      { say: 'És most a videó eleji kérdés! Ez a 2020. májusi emelt érettségi 2. feladatának c) része, 6 pontért.',
        show: feladat(1, 2, '2020. május · 2. c)', 6, '(A rendszámok Magyarországon három betűből és az azokat követő három számjegyből állnak.) Egy harmadik típus a „logaritmusos”. Ezek általános alakja: LOG-abc, ahol az a, b és c számjegyekre (ebben a sorrendben) teljesül, hogy <b>log<sub>a</sub> b = c</b>. Hány különböző „logaritmusos” rendszám készíthető?') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Kezdd a feltételekkel: milyen számjegy lehet az a és a b?'),
      { say: 'Írjuk át hatványra: a alapú logaritmus b egyenlő c azt jelenti, hogy a a c-ediken b.',
        show: sor('blue', '1', `${LOG('a', 'b')} = c   ⟺   a<sup>c</sup> = b`) },
      { say: 'A feltételek: az alap pozitív és nem 1, tehát a 2-től 9-ig lehet. A b pozitív, tehát 1-től 9-ig.',
        show: sor('purple', '2', 'a &gt; 0, a ≠ 1   ⟹   a = 2, …, 9;      b &gt; 0   ⟹   b = 1, …, 9') },
      { say: 'Az esetszétválasztás c szerint a legjobb: c kicsi, mert a b legfeljebb 9.',
        show: eredmeny('Esetek a c értéke szerint: c = 0, 1, 2, 3, …') },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hány rendszám?', steps: [
      { say: 'Ha c egyenlő 0, akkor b egyenlő 1, mert minden szám nulladik hatványa 1. Az a bármelyik lehet 2-től 9-ig: ez 8 eset.',
        show: sor('blue', '0', 'c = 0:   a<sup>0</sup> = 1,   b = 1,  a = 2, …, 9   ⟶   <b>8</b>') },
      { say: 'Ha c egyenlő 1, akkor b egyenlő a. Ez is 8 eset.',
        show: sor('blue', '1', 'c = 1:   a<sup>1</sup> = a,   b = a = 2, …, 9   ⟶   <b>8</b>') },
      { say: 'Ha c egyenlő 2, akkor b egy négyzetszám, legfeljebb 9: 2 a négyzeten 4, 3 a négyzeten 9. Ez 2 eset.',
        show: sor('purple', '2', 'c = 2:   2<sup>2</sup> = 4,   3<sup>2</sup> = 9   ⟶   <b>2</b>') },
      { say: 'Ha c egyenlő 3, akkor csak 2 a harmadikon 8 jó. Ez 1 eset. A negyediktől már 2 a negyediken is 16, az nem számjegy.',
        show: sor('purple', '3', 'c = 3:   2<sup>3</sup> = 8   ⟶   <b>1</b>;      c ≥ 4:  a<sup>c</sup> ≥ 2<sup>4</sup> = 16 &gt; 9') },
      { say: 'Összesen 8 plusz 8 plusz 2 plusz 1, vagyis 19 logaritmusos rendszám van.',
        show: valasz('8 + 8 + 2 + 1 = <b>19</b> rendszám') },
      { say: 'Mire jár a pont? 1 pont a definícióért a feltételekkel, 1-1 pont a négy esetért, és 1 pont azért, hogy c legalább 4 nem lehet, és az összegzésért.',
        show: pontok('definíció + feltételek 1;  c = 0, 1, 2, 3 esetek 1–1;  c ≥ 4 kizárása és összegzés 1') },
      { say: 'A tipikus hiba: az a egyenlő 1 megengedése. Az 1 nem lehet alap, ezért az útmutató szerint 1 pont levonás jár.',
        show: sor('red', '!', 'tipikus hiba: <b>a = 1</b> megengedése  ⟶  −1 pont (az 1 nem lehet alap)') },
    ] },
    // 11
    { kicker: 'Érettségi feladat', title: 'Egy logaritmusos egyenlet', steps: [
      { say: 'A második feladat a 2021. májusi emelt érettségi 1. b) része, 6 pontért. Logaritmusos egyenlet: a 6.7-es videóban sok ilyen lesz, ezt most az azonosságok miatt nézzük meg.',
        show: feladat(2, 2, '2021. május · 1. b)', 6, 'Oldja meg a valós számok halmazán az alábbi egyenletet!<br><b>2 log<sub>4</sub> x<sup>2</sup> + 3 log<sub>4</sub> x<sup>3</sup> = log<sub>4</sub> x<sup>4</sup> + log<sub>4</sub> 8<sup>9</sup></b>') },
      SZUNET('Állítsd meg a videót, és próbáld meg egyedül! Kezdd az értelmezési tartománnyal!'),
      { say: 'Értelmezési tartomány: a log x a köbön miatt x pozitív. Ezért a páros kitevőnél most nem kell abszolútérték.',
        show: sor('blue', '1', 'ÉT:  x<sup>3</sup> &gt; 0   ⟹   <b>x &gt; 0</b>   (így log x<sup>2</sup> = 2 log x szabad)') },
      { say: 'A hatvány logaritmusa szabállyal minden kitevő szorzó lesz: 4 log x, plusz 9 log x, egyenlő 4 log x plusz 9 log 8.',
        show: sor('purple', '2', `4 ${LOG('4', 'x')} + 9 ${LOG('4', 'x')} = 4 ${LOG('4', 'x')} + 9 ${LOG('4', '8')}`) },
      { say: 'A 4 log x mindkét oldalon ott van, elvesszük. Marad 9 log x egyenlő 9 log 8, osztunk 9-cel.',
        show: sor('purple', '3', `9 ${LOG('4', 'x')} = 9 ${LOG('4', '8')}   ⟹   ${LOG('4', 'x')} = ${LOG('4', '8')}`) },
      { say: 'A logaritmusfüggvény kölcsönösen egyértelmű, tehát x egyenlő 8. Ez pozitív, benne van az értelmezési tartományban.',
        show: valasz('<b>x = 8</b>') },
      { say: 'Mire jár a pont? 1 pont az értelmezési tartomány, 2 pont az azonosságok alkalmazása, 2 pont az x egyenlő 8 a kölcsönös egyértelműségre hivatkozva, és 1 pont az ellenőrzés.',
        show: pontok('értelmezési tartomány 1;  azonosságok 2;  x = 8 (kölcsönös egyértelműség) 2;  ellenőrzés 1') },
    ] },
    // 12
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A bizonyítások receptje: logaritmusból hatvány, hatványazonosság, vissza logaritmusra. A szóbelin a feltételeket és a monotonitást is mondd ki!',
        show: sor('purple', '1', `${LOG('a', '(xy)')} = ${LOG('a', 'x')} + ${LOG('a', 'y')}:   a<sup>u</sup> · a<sup>v</sup> = a<sup>u+v</sup>`) },
      { say: 'Az alapváltás: a alapú logaritmus b egyenlő c alapú logaritmus b per c alapú logaritmus a. Ebből jön a reciprok-szabály és a láncszabály.',
        show: sor('blue', '2', `${LOG('a', 'b')} = ${tort(LOG('c', 'b'), LOG('c', 'a'))},      ${LOG('a', 'b')} · ${LOG('b', 'a')} = 1`) },
      { say: 'Páros kitevőnél abszolútérték kell, különben megoldást veszíthetsz.',
        show: sor('red', '3', 'lg x<sup>2</sup> = 2 · lg |x|') },
      { say: 'Paraméteres kifejezésnél prímtényezők, és az lg 5 egyenlő 1 mínusz lg 2.',
        show: sor('green', '4', 'lg 2 = a:   lg 5 = 1 − a') },
      { say: 'És a rendszámos feladatnál: az alap nem lehet 1! Ügyes voltál, szia!', show: eredmeny('Kész a logaritmus emelt szinten! 💪') },
    ] },
  ],
};
