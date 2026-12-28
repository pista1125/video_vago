// Érettségi · 4. Hatvány, gyök, logaritmus · 4.3 A logaritmus · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok, a pontozás a javítási-értékelési útmutatókból (3 feladat, 18 pont):
//   2021. május 1. b) (6 pont) és 2020. május 2. c) (LOG-abc rendszám, 6 pont) – mindkettő korábban az emelt tananyagban volt;
//   2020. október 6. b) (influenza-modell, 6 pont; ugyanennek az a) része a 4.1 E feladatmegoldásban van).
//   A 2021. máj. 1. b) utolsó tagja log₄ 8⁹ (a feladatlap pdf-szövegében „89”); a megoldás x = 8.
// Négy saját gyakorló feladat (értékszámítás, paraméteres kifejezés, decibel, összehasonlítás) és egy gyakorló házi kihívás.
// A logaritmusos és exponenciális egyenletek a 6. témakörben (6.6, 6.7) jönnek. Párja: ../emelt_tananyag. Hangfájlok: 02 … 13.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev, indok } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const LOG = (a, x) => `log<sub>${a}</sub> ${x}`;
const GYF = 'Gyakorló feladat';
// Alap – kitevő – eredmény ábra (a témakör közös ábrája, engine/abrak.js); itt a kitevő hiányzik
const aker = (alap, kitevo, eredmeny, hianyzik, o = {}) => A.abra(o.id || 'ak', A.aker(alap, kitevo, eredmeny, hianyzik, { cimke: true, sz: o.sz }), `${alap} a kérdőjeladikon = ${eredmeny}`);
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

// 2020. október 6.: az influenza-modell képlete
const BKEPLET = `B(t) = ${tort('L', `1 + (${tort('L', 'B<sub>0</sub>')} − 1) · 0,75<sup>t</sup>`)}`;

module.exports = {
  id: 'erettsegi_4_3_emelt_logaritmus_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 4. Hatvány, gyök, logaritmus',
  lesson: 'A logaritmus – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az emelt szintű logaritmusos videóban megismerted a bizonyításokat és az alapváltást. Most jöjjenek a feladatok: hét feladat, ebből három igazi emelt szintű érettségi feladat, 18 pontért.',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Egy kis fejtörő a kezdéshez: egy porszívó 70 decibeles. Mennyi lesz két porszívó együtt? 140 decibel, mint egy repülőgép? Biztosan nem!',
      show: [{ t: 'emojik', e: ['🔊', '🔊'], at: 0.2 }, { t: 'iras', text: '70 dB + 70 dB = ?', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a videóban kiszámoljuk. Ha megjelenik a megállás jele, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Lesz értékszámítás alapváltással, paraméteres kifejezés, egy rendszámos feladat, képletes feladatok, és egy összehasonlítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Értékszámítás, alapváltás', szo: 'alapváltással' },
        { html: 'Paraméteres kifejezés', szo: 'paraméteres' },
        { html: 'Rendszámok', szo: 'rendszámos' },
        { html: 'Képletes feladatok', szo: 'képletes' }] } },
    { say: 'Papírt, ceruzát, számológépet elő! Kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 4.3', title: 'A logaritmus – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Számold ki számológép nélkül!', steps: [
      KARTYA('Bemelegítés: számold ki számológép nélkül! Hármas alapú logaritmus 7 szor hetes alapú logaritmus 81. És 2 a kettes alapú logaritmus 5 plusz négyes alapú logaritmus 9-ediken.', 1, 1, GYF, null,
        `Számold ki számológép nélkül!\na)   ${LOG('3', '7')} · ${LOG('7', '81')}        b)   2<sup>${LOG('2', '5')} + ${LOG('4', '9')}</sup>`),
      { say: 'Az a) részben a láncszabály: a hetes alap kiesik, marad a hármas alapú logaritmus 81. 3 a negyediken 81, tehát 4.', show: sor('blue', 'a', `${LOG('3', '7')} · ${LOG('7', '81')} = ${LOG('3', '81')} = <b>4</b>`) },
      { say: 'A b) részben előbb a négyes alapot írjuk át kettesre: négyes alapú logaritmus 9 az egyketted szer kettes alapú logaritmus 9, vagyis kettes alapú logaritmus 3.', show: sor('purple', 'b', `${LOG('4', '9')} = ${tort('1', '2')} · ${LOG('2', '9')} = ${LOG('2', '3')}`) },
      { say: 'Az összeg a kitevőben szorzat lesz: 2 a kettes alapú logaritmus 5-ödiken az 5, 2 a kettes alapú logaritmus 3-adikon a 3. Az eredmény 15.', show: sor('purple', 'b', `2<sup>${LOG('2', '5')} + ${LOG('2', '3')}</sup> = 2<sup>${LOG('2', '5')}</sup> · 2<sup>${LOG('2', '3')}</sup> = 5 · 3 = <b>15</b>`) },
      { say: 'A kulcs: a az a alapú logaritmus b-ediken maga a b. Ez a definíció, csak másképp leírva.', show: jegyzet(`a<sup>${LOG('a', 'b')}</sup> = b      (a definícióból: ${LOG('a', 'b')} az a kitevő, amelyre a-t emelve b-t kapunk)`) },
    ] },
    // 3–4
    ...ket({ kicker: '2. feladat', title: 'Logaritmusok, egy egyenletben', steps: [
      KARTYA('Az első érettségi feladat a 2021. májusi emelt érettségi 1. b) része, 6 pontért. Oldd meg az egyenletet! Kezdd az értelmezési tartománnyal!', 2, 2, '2021. május · 1. b)', 6,
        'Oldja meg a valós számok halmazán az alábbi egyenletet!\n<b>2 log<sub>4</sub> x<sup>2</sup> + 3 log<sub>4</sub> x<sup>3</sup> = log<sub>4</sub> x<sup>4</sup> + log<sub>4</sub> 8<sup>9</sup></b>'),
      { say: 'Értelmezési tartomány: a log x a köbön miatt x pozitív. Ezért a páros kitevőnél most nem kell abszolútérték.',
        show: [sor('blue', '•', 'ÉT:  <b>x &gt; 0</b>,   így log x<sup>2</sup> = 2 log x szabad'), lev(`2 ${LOG('4', 'x<sup>2</sup>')} + 3 ${LOG('4', 'x<sup>3</sup>')}`, `${LOG('4', 'x<sup>4</sup>')} + ${LOG('4', '8<sup>9</sup>')}`, 'hatvány logaritmusa')] },
      { say: 'A hatvány logaritmusa szabállyal minden kitevő szorzó lesz: 4 log x, plusz 9 log x, egyenlő 4 log x plusz 9 log 8.',
        show: lev(`4 ${LOG('4', 'x')} + 9 ${LOG('4', 'x')}`, `4 ${LOG('4', 'x')} + 9 ${LOG('4', '8')}`, `− 4 ${LOG('4', 'x')}`) },
      { say: 'A 4 log x mindkét oldalon ott van, kivonjuk. Marad 9 log x egyenlő 9 log 8, osztunk 9-cel.',
        show: [lev(`9 ${LOG('4', 'x')}`, `9 ${LOG('4', '8')}`, ': 9'), lev(LOG('4', 'x'), LOG('4', '8'))] },
      { say: 'A logaritmusok alapja megegyezik, és a logaritmusfüggvény kölcsönösen egyértelmű, ezért a számoknak is meg kell egyezniük: x egyenlő 8.',
        show: [indok('A logaritmusok alapja megegyezik, ezért a számok is megegyeznek:'), lev('x', '8')] },
      { say: 'A 8 pozitív, benne van az értelmezési tartományban. Ellenőrzés: mindkét oldal 19,5.', show: valasz('<b>x = 8</b>      ellenőrzés:   6 + 13,5 = 6 + 13,5 ✓') },
      { say: 'Mire jár a pont? 1 pont az értelmezési tartomány, 2 pont az azonosságok alkalmazása, 2 pont az x egyenlő 8 a kölcsönös egyértelműségre hivatkozva, és 1 pont az ellenőrzés.',
        show: pontok('értelmezési tartomány 1;  azonosságok 2;  x = 8 (kölcsönös egyértelműség) 2;  ellenőrzés 1') },
      { say: 'A tipikus hiba: a log x négyzetből rögtön 2 log x-et írni úgy, hogy nem nézed meg az értelmezési tartományt. Itt szerencsére szabad, mert x pozitív.',
        show: jegyzet('Az emelt tananyag „páros kitevő” diája: log x<sup>2</sup> = 2 log |x|. Itt az ÉT miatt x &gt; 0.') },
    ] }),
    // 5
    { kicker: '3. feladat', title: 'Fejezd ki p-vel!', steps: [
      KARTYA('Paraméteres feladat: legyen a kettes alapú logaritmus 3 egyenlő p. Fejezd ki p-vel a 12-es alapú logaritmus 18-at!', 3, 2, GYF, null,
        `Legyen ${LOG('2', '3')} = p.   Fejezd ki p segítségével:   <b>${LOG('12', '18')}</b>`),
      { say: 'Az ötlet: alapváltás a megadott alapra, itt kettesre. 12-es alapú logaritmus 18 egyenlő kettes alapú logaritmus 18 per kettes alapú logaritmus 12.', show: sor('blue', '1', `${LOG('12', '18')} = ${tort(LOG('2', '18'), LOG('2', '12'))}`) },
      { say: 'Prímtényezők: 18 az 2-szer 3 a négyzeten, ezért a kettes alapú logaritmusa 1 plusz 2p.', show: sor('purple', '2', `${LOG('2', '18')} = ${LOG('2', '(2 · 3<sup>2</sup>)')} = 1 + 2p`) },
      { say: '12 az 2 a négyzeten szor 3, ezért a kettes alapú logaritmusa 2 plusz p.', show: sor('purple', '3', `${LOG('2', '12')} = ${LOG('2', '(2<sup>2</sup> · 3)')} = 2 + p`) },
      { say: 'Az eredmény: 1 plusz 2p, per 2 plusz p. Számológéppel ellenőrizve mindkettő kb. 1,163.', show: valasz(`${LOG('12', '18')} = <b>${tort('1 + 2p', '2 + p')}</b>      (≈ 1,163)`) },
      { say: 'A tipikus hiba: a kettes alapú logaritmus 2-t elfelejteni. Az 1, nem nulla!', show: jegyzet(`${LOG('2', '2')} = 1:   ${LOG('2', '18')} = 1 + 2p,   és nem 2p`) },
    ] },
    // 6
    { kicker: '4. feladat', title: 'A logaritmusos rendszám', steps: [
      KARTYA('Most egy érettségi feladat a 2020. májusi emelt érettségiről, 6 pontért. A rendszám LOG, utána három számjegy, a, b és c, és a alapú logaritmus b egyenlő c. Például a LOG 2 8 3 jó. Hány ilyen rendszám van?', 4, 2, '2020. május · 2. c)', 6,
        '(A rendszámok Magyarországon három betűből és az azokat követő három számjegyből állnak.) Egy harmadik típus a „logaritmusos”. Ezek általános alakja: LOG-abc, ahol az a, b és c számjegyekre (ebben a sorrendben) teljesül, hogy <b>log<sub>a</sub> b = c</b>. Hány különböző „logaritmusos” rendszám készíthető?'),
      { say: 'Írjuk át hatványra: a az c-ediken b. Feltételek: az alap 2-től 9-ig, a b 1-től 9-ig lehet. Bontsuk esetekre c szerint!', show: sor('blue', '1', `${LOG('a', 'b')} = c ⟺ a<sup>c</sup> = b:      a = 2, …, 9;   b = 1, …, 9`) },
      { say: 'Ha c nulla, b egyenlő 1: 8 eset. Ha c egy, b egyenlő a: megint 8. Ha c kettő: 4 és 9, az 2 eset. Ha c három: csak a 8, 1 eset. A negyediktől már 16 vagy több jönne.',
        show: sor('purple', '2', 'c = 0: <b>8</b>      c = 1: <b>8</b>      c = 2: 4, 9 ⟶ <b>2</b>      c = 3: 8 ⟶ <b>1</b>      c ≥ 4: 2<sup>4</sup> = 16 &gt; 9') },
      { say: 'Összesen 8 plusz 8 plusz 2 plusz 1, vagyis 19 rendszám.', show: valasz('8 + 8 + 2 + 1 = <b>19</b> rendszám') },
      { say: 'Mire jár a pont? 1 pont a definícióért a feltételekkel, 1-1 pont a négy esetért, és 1 pont a c legalább 4 kizárásáért és az összegzésért. Ha valaki megengedi az a egyenlő 1-et vagy 0-t, 1 pontot veszít.',
        show: pontok('definíció + feltételek 1;  c = 0, 1, 2, 3 esetek 1–1;  c ≥ 4 kizárása és összegzés 1;   a = 1 vagy a = 0 megengedése: −1') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'A videó eleji fejtörő: decibel', steps: [
      KARTYA('És itt a videó eleji kérdés, képletes feladatként!', 5, 2, GYF, null,
        `A hang erősségét decibelben mérjük:   <b>L = 10 · lg ${tort('I', 'I<sub>0</sub>')}</b>   (dB),   ahol I a hang intenzitása, I<sub>0</sub> egy rögzített viszonyítási érték.\nEgy porszívó zaja 70 dB.   a) Hány dB két egyforma porszívó együtt? (Az intenzitások összeadódnak.)\nb) Hány egyforma porszívó együtt ad 80 dB-t?`),
      { say: 'Az a) részben két porszívónál az intenzitás kétszeres. A szorzat logaritmusa összeg: 10-szer lg 2 jön hozzá, az kb. 3. Együtt 73 decibel.', show: [lev(`10 · lg ${tort('2I', 'I<sub>0</sub>')}`, `10 · lg 2 + 10 · lg ${tort('I', 'I<sub>0</sub>')}`, 'szorzat logaritmusa'), lev('', '3,0 + 70 = 73,0', 'dB', { jel: '≈' })] },
      { say: 'Tehát két porszívó csak 73 decibel, nem 140!', show: valasz('a) <b>≈ 73 dB</b>') },
      { say: 'A tipikus hiba: a decibeleket összeadni. A decibel logaritmus, és a logaritmusok összege a szorzat logaritmusa, nem az összegé!', show: jegyzet('70 dB + 70 dB ≠ 140 dB:   lg (I + I) = lg 2I = lg 2 + lg I') },
    ] },
    // 8
    { kicker: '5. feladat', title: 'Hány porszívó ad 80 dB-t?', steps: [
      { say: 'A b) részben n porszívónk van. Ugyanúgy, mint az előbb, 10-szer lg n jön hozzá a 70-hez, és 80 decibelt akarunk. Kivonunk 70-et, aztán osztunk 10-zel.', show: [lev('70 + 10 · lg n', '80', '− 70'), lev('10 · lg n', '10', ': 10')] },
      { say: 'Lg n egyenlő 1, vagyis n egyenlő 10 az elsőn, az 10.', show: [lev('lg n', '1', 'a logaritmus definíciója'), lev('n', '10<sup>1</sup> = 10')] },
      { say: 'Tehát 10 porszívó együtt 80 decibel. Minden 10 decibel tízszeres intenzitást jelent.', show: [valasz('b) <b>10</b> porszívó'), jegyzet('+10 dB: tízszeres intenzitás')] },
    ] },
    // 9–10
    ...ket({ kicker: '6. feladat', title: 'Az influenzajárvány', steps: [
      KARTYA('A második érettségi feladat a 2020. októberi emelt érettségiről, a 6. feladat b) része, 6 pontért. Egy városban a fertőzöttek számát egy képlet írja le. Hány nap múlva lesz a lakosok 10 százaléka fertőzött?', 6, 3, '2020. október · 6. b)', 6,
        `Egyes kutatók szerint a városokban az influenzával fertőzött betegek száma a   ${BKEPLET}   formula szerint alakul. A képletben t az influenzajárvány kezdetétől eltelt idő napokban kifejezve (0 ≤ t &lt; 30), L a város lakosainak száma, B<sub>0</sub> pedig a járvány kezdetekor a fertőzött betegek száma a városban (0 &lt; B<sub>0</sub> &lt; L).\nEgy nagyvárosban <b>L = 1,5 millió, B<sub>0</sub> = 1000</b>.\nb) Hány nap múlva lesz a város lakosainak <b>10%-a</b> fertőzött beteg a modell szerint?`),
      { say: 'A lakosság 10 százaléka 150 ezer fő. L per B nulla az 1500, a zárójelben 1499 áll. Felírjuk az egyenletet, és szorzunk a nevezővel.',
        show: lev(tort('1 500 000', '1 + 1499 · 0,75<sup>t</sup>'), '150 000', '· a nevező,   : 150 000') },
      { say: 'Osztunk 150 ezerrel is: 10 egyenlő 1 plusz 1499-szer 0,75 a t-ediken. Kivonunk 1-et, aztán osztunk 1499-cel.',
        show: [lev('10', '1 + 1499 · 0,75<sup>t</sup>', '− 1'), lev('9', '1499 · 0,75<sup>t</sup>', ': 1499')] },
      { say: 'Az ismeretlen a kitevőben van: vesszük mindkét oldal lg-ját, és a kitevő lejön szorzónak.',
        show: [lev(tort('9', '1499'), '0,75<sup>t</sup>', 'mindkét oldal lg-ja'), lev(`lg ${tort('9', '1499')}`, 't · lg 0,75', ': lg 0,75')] },
      { say: 'Osztunk lg 0,75-tel: t kb. 17,78. Ez ugyanaz, mint a 0,75-ös alapú logaritmus 9 per 1499.', show: lev('17,78', 't', `t = ${LOG('0,75', '(9/1499)')}`, { jel: '≈' }) },
      { say: 'Tehát kb. 18 nap múlva lesz a lakosság 10 százaléka beteg. Ez kisebb, mint 30, a modell érvényes.', show: valasz('kb. <b>18 nap</b> múlva   (17,78 &lt; 30)') },
      { say: 'Mire jár a pont? 1 pont a 150 ezer, 1 pont az egyenlet, 1 pont a 0,75 a t-ediken kifejezése, 1 pont a logaritmus, 1 pont a 17,78, és 1 pont a válasz.',
        show: pontok('150 ezer fő 1;  egyenlet 1;  0,75<sup>t</sup> = 9/1499 1;  t = log<sub>0,75</sub> (9/1499) 1;  ≈ 17,78 1;  kb. 18 nap 1') },
      { say: 'A tipikus hiba: a negatív logaritmusoktól megijedni. Lg 0,75 és lg 9 per 1499 is negatív, a hányadosuk pozitív. A feladat a) részét a hatványozás emelt feladatmegoldó videójában oldjuk meg.',
        show: jegyzet('lg (9/1499) &lt; 0 és lg 0,75 &lt; 0 ⟹ t &gt; 0.   Az a) rész (B(5) ≈ 4200): a 4.1 emelt feladatmegoldó videóban.') },
    ] }),
    // 11
    { kicker: '7. feladat', title: 'Melyik a nagyobb?', steps: [
      KARTYA('Az utolsó feladat a legnehezebb: melyik a nagyobb, a kettes alapú logaritmus 3, vagy a hármas alapú logaritmus 5? Számológép nélkül!', 7, 3, GYF, null,
        `Melyik a nagyobb?   <b>${LOG('2', '3')}</b>   vagy   <b>${LOG('3', '5')}</b>   (Számológép nélkül döntsd el!)`),
      { say: 'Mindkettő 1 és 2 között van. Az ötlet: hasonlítsuk össze mindkettőt egy köztes számmal, a háromketteddel!', show: sor('blue', '1', `1 &lt; ${LOG('2', '3')} &lt; 2,   1 &lt; ${LOG('3', '5')} &lt; 2:   köztes szám:   ${tort('3', '2')}`) },
      { say: '2 a háromkettediken gyök 8, az kisebb, mint gyök 9, vagyis 3. Mivel a kettes alapú logaritmus szigorúan nő, a kettes alapú logaritmus 3 nagyobb, mint háromketted.', show: sor('purple', '2', `2<sup>3/2</sup> = √8 &lt; 3   ⟹   ${LOG('2', '3')} &gt; ${tort('3', '2')}`) },
      { say: '3 a háromkettediken gyök 27, az nagyobb, mint gyök 25, vagyis 5. Ezért a hármas alapú logaritmus 5 kisebb, mint háromketted.', show: sor('purple', '3', `3<sup>3/2</sup> = √27 &gt; 5   ⟹   ${LOG('3', '5')} &lt; ${tort('3', '2')}`) },
      { say: 'Tehát a kettes alapú logaritmus 3 a nagyobb. Számológéppel: 1,585 és 1,465.', show: valasz(`${LOG('3', '5')} &lt; ${tort('3', '2')} &lt; ${LOG('2', '3')}   ⟹   <b>${LOG('2', '3')} a nagyobb</b>`) },
      { say: 'A szóbelin és az írásbelin is hivatkozz a monotonitásra: az 1-nél nagyobb alapú logaritmusfüggvény szigorúan növekvő.', show: jegyzet('Indoklás: a &gt; 1 esetén a log<sub>a</sub> függvény szigorúan növekvő, ezért a nagyobb számhoz nagyobb logaritmus tartozik.') },
    ] },
    // 12
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Különböző alapoknál először közös alapra váltunk.', show: sor('blue', '1', `${LOG('4', '9')} = ${LOG('2', '3')}      ${LOG('12', '18')} = ${tort(LOG('2', '18'), LOG('2', '12'))}`) },
      { say: 'Egyenletnél az értelmezési tartomány az első lépés, és ellenőrizz!', show: sor('purple', '2', 'ÉT ⟶ azonosságok ⟶ kölcsönös egyértelműség ⟶ ellenőrzés') },
      { say: 'A logaritmusos alapnál az 1 és a 0 nem lehet alap: a rendszámos feladatban ez pontot ér.', show: sor('red', '3', `${LOG('a', 'b')}:   a &gt; 0,   a ≠ 1,   b &gt; 0`) },
      { say: 'Képletes feladatnál, ha az ismeretlen a kitevőben van, vedd mindkét oldal logaritmusát, és csak a végén kerekíts.', show: sor('green', '4', `0,75<sup>t</sup> = ${tort('9', '1499')}   ⟹   t = ${tort(`lg ${tort('9', '1499')}`, 'lg 0,75')} ≈ 17,78`) },
    ] },
    // 13
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét feladat, ebből három érettségi feladat, 18 pont! Jöjjön a házi kihívás: bizonyítsd be, hogy ha a és b 1-nél nagyobb számok, akkor az a alapú logaritmus b, plusz a b alapú logaritmus a, legalább 2.',
        show: { ...feladat(0, 3, GYF, null, `Bizonyítsd be, hogy ha <b>a &gt; 1</b> és <b>b &gt; 1</b>, akkor\n<b>${LOG('a', 'b')} + ${LOG('b', 'a')} ≥ 2</b>.   Mikor áll fenn egyenlőség?`), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: a két tag egymás reciproka. Legyen t az a alapú logaritmus b. Milyen előjelű a t? És mennyi t plusz egy per t legalább?', show: jegyzet(`${LOG('b', 'a')} = ${tort('1', LOG('a', 'b'))}:   t + ${tort('1', 't')} ≥ ?   (t &gt; 0)`) },
      { say: 'A logaritmusos és exponenciális egyenletek a 6. témakörben jönnek. Ügyes voltál, szia!', show: eredmeny('Megvan a logaritmus emelt szinten! 💪') },
    ] },
  ],
};
