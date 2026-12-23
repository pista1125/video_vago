// Érettségi · 9. Sorozatok · 9.4 Számtani és mértani sorozat együtt · FELADATMEGOLDÁS (középszint)
// Egy hivatalos (OH) érettségi feladat (2021. május, 17. b), 8 pont; a pontozás a javítási-értékelési útmutatóból)
// és saját, érettségi szintű gyakorló feladatok (pont nélkül). A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, SZUNET } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

module.exports = {
  id: 'erettsegi_9_4_vegyes_sorozatok_feladatmegoldas',
  course: 'Érettségi · 9. Sorozatok',
  lesson: 'Számtani és mértani sorozat együtt – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban a számtani és a mértani sorozatot együtt használtuk. Most nyolc feladaton gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy háromszög szögei számtani sorozatot alkotnak. Mekkora biztosan az egyik szöge? A negyedik feladatnál kiderül.',
      show: [{ t: 'iras', text: 'α, β, γ   számtani sorozat', at: 0.25 }, { t: 'iras', text: 'Melyik szög biztos?', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz három szám, háromszög, téglatest, négy szám lánca, egy érettségi feladat egy úszóedzésről, és egy futóverseny.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Három szám', szo: 'három szám' }, { html: 'Háromszög, téglatest', szo: 'háromszög' },
        { html: 'Négy szám lánca', szo: 'négy' }, { html: 'Érettségi: úszóedzés', szo: 'érettségi' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 9. Sorozatok · 9.4', title: 'Számtani és mértani sorozat együtt – feladatok', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'A recept', steps: [
      { say: 'Mielőtt belevágunk: a vegyes feladatok ugyanazzal a recepttel mennek.', show: kiemelt('blue', 'A recept', 'Ügyes jelölés ⟶ a módosított számok ⟶ a másik feltétel ⟶ ellenőrzés') },
      { say: 'Az egyik sorozatot beépítjük a jelölésbe. Számtaninál a mínusz d, a, a plusz d, mértaninál a, aq, aq négyzet, vagy b per q, b, bq.',
        show: sor('blue', '1', `a − d,  a,  a + d          a,  aq,  a${N('q')}          b/q,  b,  bq`) },
      { say: 'Leírjuk a módosított számokat, pontosan sorrendben, és rájuk alkalmazzuk a másik feltételt: 2b egyenlő a plusz c, vagy b négyzet egyenlő ac.',
        show: sor('green', '2', `számtani: 2b = a + c          mértani: ${N('b')} = ac`) },
      { say: 'Végül minden gyököt ellenőrzünk: nincs-e 0 a mértani sorozatban, és teljesül-e a feladat minden feltétele.', show: sor('purple', '3', 'ellenőrzés: 0 tag, kikötések (növekvő, pozitív, különböző)') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Hiányzó középső tag', steps: [
      KARTYA('Az első feladat bemelegítés. Az 5, x, 20 számok ebben a sorrendben a) számtani, b) mértani sorozatot alkotnak. Mennyi lehet x?', 1, 1, GY, null,
        'Az 5, x, 20 számok ebben a sorrendben\na) számtani sorozatot alkotnak;      b) mértani sorozatot alkotnak.\nAdd meg x lehetséges értékeit!'),
      { say: 'Az a) részben x a két szélső számtani közepe: 25 per 2, vagyis 12,5.', show: sor('blue', 'a', '2x = 5 + 20   ⟶   x = 12,5') },
      { say: 'A b) részben x négyzet egyenlő 5-ször 20, az 100. Ebből x egyenlő 10, vagy x egyenlő mínusz 10!', show: sor('purple', 'b', `${N('x')} = 5 · 20 = 100   ⟶   x = 10   vagy   x = −10`) },
      { say: 'A mínusz 10 is jó: 5, mínusz 10, 20 mértani sorozat, a hányados mínusz 2.', show: ELL('5, 10, 20 (q = 2)  ✓      5, −10, 20 (q = −2)  ✓') },
      { say: 'A válasz: a) 12,5; b) 10 vagy mínusz 10. Aki a mínusz 10-et elhagyja, pontot veszít.', show: valasz('a) x = <b>12,5</b>          b) x = <b>10</b>  vagy  x = <b>−10</b>') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Számtaniból mértani', steps: [
      KARTYA('Három szám ebben a sorrendben számtani sorozatot alkot, az összegük 75. Ha a középsőből 5-öt kivonunk, mértani sorozatot kapunk. Melyik ez a három szám?', 2, 1, GY, null,
        'Három szám ebben a sorrendben számtani sorozatot alkot, összegük 75. Ha a középső számból 5-öt kivonunk, a kapott számok ebben a sorrendben mértani sorozatot alkotnak. Melyik ez a három szám? (Minden megoldást adj meg!)'),
      { say: 'Az összegből 3a egyenlő 75, a középső tag 25. A számok: 25 mínusz d, 25, 25 plusz d. A középsőből 5-öt kivonva: 25 mínusz d, 20, 25 plusz d.',
        show: sor('blue', '1', '3a = 75 ⟶ a = 25:      módosítva:   25 − d,   20,   25 + d') },
      { say: 'A mértani feltétel: 400 egyenlő 25 mínusz d szorozva 25 plusz d-vel. A jobb oldal 625 mínusz d négyzet, így d négyzet 225, d plusz-mínusz 15.',
        show: sor('blue', '2', `${N('20')} = (25 − d)(25 + d) = 625 − ${N('d')}   ⟶   ${N('d')} = 225   ⟶   d = ±15`) },
      { say: 'd egyenlő 15-nél a számok 10, 25, 40, módosítva 10, 20, 40, a hányados 2. d egyenlő mínusz 15-nél 40, 25, 10, módosítva 40, 20, 10, a hányados egy fél.',
        show: ELL('10, 25, 40 ⟶ 10, 20, 40 (q = 2) ✓      40, 25, 10 ⟶ 40, 20, 10 (q = 1/2) ✓') },
      { say: 'Két megoldás van. Itt a d négyzetből gyököt vontunk: a mínusz 15 se maradjon le!', show: valasz('<b>10, 25, 40</b>     vagy     <b>40, 25, 10</b>') },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Mértaniból számtani, szorzattal', steps: [
      KARTYA('Három szám ebben a sorrendben mértani sorozatot alkot, a szorzatuk 512. Ha a középsőhöz 2-t adunk, számtani sorozatot kapunk. Melyik ez a három szám?', 3, 2, GY, null,
        'Három szám ebben a sorrendben mértani sorozatot alkot, szorzatuk 512. Ha a középső számhoz 2-t adunk, a kapott számok ebben a sorrendben számtani sorozatot alkotnak. Melyik ez a három szám?'),
      { say: 'Az ötlet: a szorzat adott, ezért a jelölés b per q, b, bq. A szorzat b a köbön.', show: kiemelt('amber', 'Ötlet', 'Szorzat adott ⟶ <b>b/q,  b,  bq</b>, mert a szorzatuk b<sup>3</sup>.') },
    ] },
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'b a köbön egyenlő 512, tehát b egyenlő 8. A középsőhöz 2-t adva: 8 per q, 10, 8q.', show: sor('blue', '1', 'b<sup>3</sup> = 512 ⟶ b = 8:      módosítva:   8/q,   10,   8q') },
      { say: 'Ez számtani sorozat: 2-szer 10 egyenlő 8 per q plusz 8q. Szorzunk q-val, ami nem lehet 0, és osztunk 4-gyel.',
        show: sor('blue', '2', `20 = 8/q + 8q   | · q   ⟶   8${N('q')} − 20q + 8 = 0   ⟶   2${N('q')} − 5q + 2 = 0`) },
      { say: 'A gyökök: q egyenlő 2, és q egyenlő egy fél.', show: sor('purple', '3', 'q = 2   vagy   q = 1/2') },
      { say: 'q egyenlő 2-nél a számok 4, 8, 16, módosítva 4, 10, 16, a különbség 6. q egyenlő egy félnél 16, 8, 4, módosítva 16, 10, 4.',
        show: ELL('4 · 8 · 16 = 512;   4, 10, 16 (d = 6) ✓      16, 10, 4 (d = −6) ✓') },
      { say: 'A válasz: 4, 8, 16, vagy fordított sorrendben 16, 8, 4.', show: valasz('<b>4, 8, 16</b>     vagy     <b>16, 8, 4</b>') },
      { say: 'Tipikus hiba: valaki a, aq, aq négyzet jelöléssel indul. Az is jó, de három ismeretlen helyett két nehéz egyenlet jön. A szorzathoz a szimmetrikus jelölés a gyors út.',
        show: jegyzet('Szorzat adott: b/q, b, bq – a középső tag azonnal megvan.') },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Háromszög szögei', steps: [
      KARTYA('Egy háromszög belső szögei nagyság szerint növekvő számtani sorozatot alkotnak. Ha a legkisebb szöghöz 10 fokot adunk, a kapott három érték ebben a sorrendben mértani sorozatot alkot. Mekkorák a szögek?', 4, 2, GY, null,
        'Egy háromszög belső szögei nagyság szerint növekvő számtani sorozatot alkotnak. Ha a legkisebb szöghöz 10°-ot adunk, a kapott három érték ebben a sorrendben mértani sorozatot alkot. Mekkorák a háromszög szögei?'),
      { say: 'És itt a videó eleji kérdés! A szögek összege 180 fok. A mínusz d, a, a plusz d jelöléssel 3a egyenlő 180, tehát a középső szög biztosan 60 fok!',
        show: sor('purple', '💡', '(60° − d) + 60° + (60° + d) = 180°   ⟶   a középső szög mindig <b>60°</b>') },
    ] },
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'A szögek: 60 mínusz d, 60, 60 plusz d, fokban. A legkisebbhez 10-et adva: 70 mínusz d, 60, 60 plusz d.', show: sor('blue', '1', 'módosítva:   70 − d,   60,   60 + d') },
      { say: 'A mértani feltétel: 3600 egyenlő 70 mínusz d szorozva 60 plusz d-vel. Rendezve d négyzet mínusz 10d mínusz 600 egyenlő 0.',
        show: sor('blue', '2', `${N('60')} = (70 − d)(60 + d)   ⟶   ${N('d')} − 10d − 600 = 0`) },
      { say: 'A gyökök: d egyenlő 30 és d egyenlő mínusz 20. A sorozat növekvő, ezért a mínusz 20 kiesik.',
        show: [sor('purple', '3', '(d − 30)(d + 20) = 0   ⟶   d = 30   vagy   d = −20'), sor('red', '✗', 'd = −20: a sorozat nem lenne növekvő')] },
      { say: 'A szögek 30, 60 és 90 fok, ez egy derékszögű háromszög. Ellenőrzés: az összeg 180, és 40, 60, 90 mértani, a hányados 1,5.',
        show: [valasz('<b>30°,  60°,  90°</b>'), ELL('30 + 60 + 90 = 180;   40, 60, 90 (q = 1,5) ✓')] },
      { say: 'Ha a „növekvő” szó nem lenne a feladatban, a d egyenlő mínusz 20 is jó lenne: 80, 60, 40 fok. Ezért kell figyelmesen olvasni!',
        show: jegyzet('A „növekvő” zárja ki a d = −20-at. Mindig hivatkozz a feladat szövegére!') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Téglatest élei', steps: [
      KARTYA('Egy téglatest egy csúcsból induló három különböző éle mértani sorozatot alkot, a térfogata 64 köbcentiméter. Ha a leghosszabb élből 2 centimétert levágunk, a három hossz számtani sorozatot alkot. Mekkorák az élek, és mennyi a felszín?', 5, 2, GY, null,
        'Egy téglatest egy csúcsból induló, páronként különböző hosszúságú három éle (cm-ben mérve) növekvő sorrendben mértani sorozatot alkot, a téglatest térfogata 64 cm³. Ha a leghosszabb élből 2 cm-t levágunk, a három hosszúság ebben a sorrendben számtani sorozatot alkot. Mekkorák a téglatest élei, és mekkora a felszíne?'),
      { say: 'Az ötlet: a térfogat a három él szorzata. Ez a mértani sorozat szorzata, tehát megint a b per q, b, bq jelölés!', show: kiemelt('amber', 'Ötlet', 'V = abc = szorzat ⟶ <b>b/q,  b,  bq</b>,   V = b<sup>3</sup>') },
    ] },
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'b a köbön 64, így a középső él 4 centiméter. Az élek növekvő sorrendben 4 per q, 4, 4q, és q nagyobb 1-nél, mert az élek különbözők.',
        show: sor('blue', '1', 'b<sup>3</sup> = 64 ⟶ b = 4:      élek:  4/q,  4,  4q      (q > 1)') },
      { say: 'A leghosszabbat 2-vel rövidítjük: 4 per q, 4, 4q mínusz 2 számtani. 8 egyenlő 4 per q plusz 4q mínusz 2.',
        show: sor('blue', '2', `8 = 4/q + 4q − 2   ⟶   4${N('q')} − 10q + 4 = 0   ⟶   q = 2   vagy   q = 1/2`) },
      { say: 'q nagyobb 1-nél, ezért q egyenlő 2. Az élek 2, 4 és 8 centiméter.', show: sor('purple', '3', 'q = 2 ⟶ élek:  2 cm,  4 cm,  8 cm') },
      { say: 'A felszín 2-szer 8 plusz 32 plusz 16, vagyis 112 négyzetcentiméter. Ellenőrzés: a térfogat 64, és 2, 4, 6 számtani.',
        show: [valasz('élek: <b>2, 4, 8 cm</b>      A = 2(8 + 32 + 16) = <b>112 cm²</b>'), ELL('2 · 4 · 8 = 64 ✓      2, 4, 6 (d = 2) ✓')] },
      { say: 'A q egyenlő egy fél ugyanezt a három élt adná, csak fordított sorrendben. Ezért elég a q nagyobb 1-nél eset.', show: jegyzet('q = 1/2: ugyanaz a három él fordítva – nem új megoldás.') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Négy szám', steps: [
      KARTYA('Négy szám közül az első három számtani, az utolsó három mértani sorozatot alkot. A két szélső szám összege 14, a két középsőé 12. Melyik ez a négy szám?', 6, 3, GY, null,
        'Négy szám közül az első három ebben a sorrendben számtani, az utolsó három ebben a sorrendben mértani sorozatot alkot. A két szélső szám összege 14, a két középső szám összege 12. Melyik ez a négy szám? (Minden megoldást adj meg!)'),
      { say: 'Az ötlet: az utolsó három mértani, legyen b, bq, bq négyzet. Az első három számtani, így a különbség bq mínusz b, és az első szám b-szer 2 mínusz q.',
        show: kiemelt('amber', 'Ötlet', `négy szám:   <b>b(2 − q),   b,   bq,   b${N('q')}</b>`) },
    ] },
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A két feltétel: a középsők összege b-szer 1 plusz q egyenlő 12. A szélsőké b-szer 2 mínusz q plusz q négyzet egyenlő 14.',
        show: sor('blue', '1', `b(1 + q) = 12          b(2 − q + ${N('q')}) = 14`) },
      { say: 'Osszuk el a második egyenletet az elsővel! Ezt szabad, mert b-szer 1 plusz q 12, nem 0. A b kiesik.',
        show: sor('blue', '2', `(2 − q + ${N('q')}) / (1 + q) = 14/12 = 7/6   ⟶   6${N('q')} − 13q + 5 = 0`) },
      { say: 'A gyökök: q egyenlő 13 plusz-mínusz 7, per 12, vagyis öt harmad vagy egy fél.', show: sor('purple', '3', 'q = (13 ± 7)/12   ⟶   q = 5/3   vagy   q = 1/2') },
      { say: 'q egyenlő egy félnél b-szer 1,5 egyenlő 12, b egyenlő 8. A számok 12, 8, 4, 2. q egyenlő öt harmadnál b egyenlő 4,5, a számok 1,5; 4,5; 7,5; 12,5.',
        show: sor('purple', '4', 'q = 1/2, b = 8:   12, 8, 4, 2          q = 5/3, b = 4,5:   1,5;  4,5;  7,5;  12,5') },
      { say: 'Ellenőrzés: 12, 8, 4 számtani, 8, 4, 2 mértani, és az összegek 14 és 12. A másiknál 1,5, 4,5, 7,5 számtani, 4,5, 7,5, 12,5 mértani, a hányados öt harmad.',
        show: [valasz('<b>12, 8, 4, 2</b>     vagy     <b>1,5;  4,5;  7,5;  12,5</b>'), ELL('mindkét négyesnél: számtani + mértani, összegek 14 és 12 ✓')] },
    ] },
    // 9
    { kicker: '7. feladat', title: 'Érettségi feladat: úszóedzés', steps: [
      KARTYA('És most egy igazi érettségi feladat 2021 májusából, 8 pontért. Anna 21 napos edzéstervet készít. Az első napon 200 métert, a 21. napon 5200 métert úszik. Az egyik tervben a napi adagok számtani, a másikban jó közelítéssel mértani sorozatot alkotnak. Összesen hány métert úszna az egyik, illetve a másik változatban?', 7, 2, '2021. május · II. B rész, 17. b)', 8,
        'Anna szeretne részt venni a Balaton-átúszáson, amelyhez két különböző 21 napos edzéstervet készít. Azt már elhatározta, hogy az első napon 200 métert, az utolsó, 21. napon pedig az átúszás teljes távját, 5200 métert úszik. Az egyik edzéstervben a napi úszásmennyiségek egy számtani sorozat egymást követő tagjai, a másik változatban pedig (jó közelítéssel) egy mértani sorozaté.\nb) A teljes felkészülés alatt összesen hány métert úszna Anna az egyik, illetve a másik változatban?'),
      { say: 'Az ötlet: mindkét sorozatnál ismert az első és a 21. tag. A számtaninál ebből rögtön jön az összeg, a mértaninál előbb a q kell.',
        show: kiemelt('amber', 'Ötlet', `számtani: ${a(1)} és ${a(21)} ⟶ rögtön az összeg;      mértani: előbb q, aztán az összeg`) },
    ] },
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'A számtani változatban az összeg az első és az utolsó tag átlaga, szorozva 21-gyel: 200 plusz 5200, per 2, szorozva 21-gyel. Ez 56 700 méter.',
        show: sor('blue', '1', `számtani:   S<sub>21</sub> = (200 + 5200)/2 · 21 = <b>56 700</b> m`) },
      { say: 'A mértani változatban az első tag 200, a 21. tag 5200. Tehát 200-szor q a huszadikon egyenlő 5200, q a huszadikon 26.',
        show: sor('purple', '2', `mértani:   200 · q<sup>20</sup> = 5200   ⟶   q<sup>20</sup> = 26   ⟶   q ≈ 1,177`) },
      { say: 'q a 26 huszadik gyöke, kerekítve 1,177. Az összegképlet: 200-szor 1,177 a 21-ediken mínusz 1, per 0,177. Ez körülbelül 33 500 méter.',
        show: sor('purple', '3', `S<sub>21</sub> = 200 · (1,177<sup>21</sup> − 1) / (1,177 − 1) ≈ <b>33 500</b> m`) },
      { say: 'Meglepő? A mértani változat sokkal kevesebb! A két sorozat ugyanonnan indul, és ugyanoda érkezik, de a mértani eleinte nagyon lassan nő: a 11. napon még csak kb. 1000 méter, a számtaniban 2700.',
        show: sor('green', '💡', '11. nap:   számtani 2700 m,   mértani ≈ 1020 m   –   a mértani csak a végén gyorsul') },
    ] },
    { kicker: '7. feladat', title: '7. válasz és pontozás', steps: [
      { say: 'A válasz: a számtani változatban 56 700 métert, a mértaniban körülbelül 33 500 métert úszna Anna.', show: valasz('számtani: <b>56 700 m</b>          mértani: <b>≈ 33 500 m</b>') },
      { say: 'A pontozás: a számtani összeg képlete 2 pont, az 56 700 1 pont. A mértani részben a 200-szor q a huszadikon egyenlő 5200 1 pont, a q a huszadikon 26 1 pont, a q kb. 1,177 1 pont, az összegképlet 1 pont, a 33 500 1 pont.',
        show: pontok('számtani: képlet 2 + 56 700: 1;   mértani: 200q<sup>20</sup> = 5200: 1 + q<sup>20</sup> = 26: 1 + q ≈ 1,177: 1 + képlet 1 + ≈ 33 500: 1  = 8 pont') },
      { say: 'Tipikus hiba: q-t túl durván kerekítik. q egyenlő 1,18-cal már kb. 34 800 jönne ki. Számolj a számológép pontos értékével, és csak a végén kerekíts!',
        show: jegyzet('q-t ne kerekítsd durván: a 21-edik hatvány felnagyítja a hibát. Csak a végén kerekíts!') },
      { say: 'A feladat a) része egy lineáris függvényről szólt, a c) része átlagról. Ezeket a függvények és a statisztika témakörében találod.', show: sor('blue', '↗', 'a) lineáris függvény, c) átlag – másik témakör') },
    ] },
    // 10
    { kicker: '8. feladat', title: 'Ki fut többet?', steps: [
      KARTYA('Az utolsó feladat egy összehasonlítás. Dóra az első héten 10 kilométert fut, és minden héten 2 kilométerrel többet. Bence az első héten 6 kilométert fut, és minden héten 20 százalékkal többet, mint az előzőn. a) Hányadik héten fut Bence először többet, mint Dóra? b) Hányadik hét végére fut Bence összesen többet?', 8, 3, GY, null,
        'Dóra az első héten 10 km-t fut, és minden héten 2 km-rel többet, mint az előző héten. Bence az első héten 6 km-t fut, és minden héten 20%-kal többet, mint az előző héten.\na) Hányadik héten fut Bence először többet, mint Dóra azon a héten?\nb) Hányadik hét végére lesz először Bence összesen lefutott távja nagyobb, mint Dóráé?'),
      { say: 'Az ötlet: Dóra heti távja számtani, Bencéé mértani sorozat. Az a) rész egy hét értékét kérdezi, ott az n-edik tag kell. A b) rész az összeset, ott az összeg.',
        show: kiemelt('amber', 'Ötlet', 'a) <b>egy hét</b> ⟶ n-edik tag          b) <b>összesen</b> ⟶ összeg') },
    ] },
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'Dóra az n-edik héten 10 plusz 2-szer n mínusz 1 kilométert fut, Bence 6-szor 1,2 az n mínusz egyediken.',
        show: sor('blue', '1', `Dóra: ${a('n')} = 10 + 2(n − 1)          Bence: b<sub>n</sub> = 6 · 1,2<sup>n−1</sup>`) },
      { say: 'Az a) részhez táblázatot készítünk. A 9. héten Dóra 26, Bence kb. 25,8 kilométert fut. A 10. héten Dóra 28, Bence kb. 31.',
        show: sor('blue', '2', '9. hét: 26 > 25,8          10. hét: 28 < 30,96') },
      { say: 'Tehát a 10. héten fut Bence először többet.', show: valasz('a) a <b>10.</b> héten') },
      { say: 'A b) részhez az összegek kellenek. A 12. hét végén Dóra összesen 252, Bence kb. 237,5 kilométert futott. A 13. hét végén Dóra 286, Bence kb. 291.',
        show: sor('purple', '3', `12. hét: 252 > 237,5          13. hét: 286 < 291,0          (S<sub>n</sub> = 6 · (1,2<sup>n</sup> − 1)/0,2)`) },
      { say: 'Tehát a 13. hét végére fut Bence összesen többet. Ez három héttel később van, mint az a) rész: az eleji hátrányát le kell dolgoznia.',
        show: valasz('b) a <b>13.</b> hét végére') },
      { say: 'Tipikus hiba: a két kérdést összekeverik, és az a) részre is az összeggel számolnak. Olvasd el figyelmesen: azon a héten, vagy összesen?',
        show: jegyzet('„azon a héten” ⟶ tag;   „összesen” ⟶ összeg') },
    ] },
    // 11
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Összeg adott: számtaninál a mínusz d, a, a plusz d. Szorzat adott, vagy térfogat: b per q, b, bq.', show: sor('blue', '1', 'összeg ⟶ a − d, a, a + d          szorzat, térfogat ⟶ b/q, b, bq') },
      { say: 'Négyzetgyökvonásnál és másodfokú egyenletnél mindkét gyököt vidd végig.', show: sor('green', '2', 'két gyök ⟶ két megoldás, hacsak a szöveg ki nem zár egyet') },
      { say: 'A kizárást mindig a szövegre hivatkozva indokold: növekvő, különböző, pozitív.', show: sor('purple', '3', 'kizárás indoklással: „növekvő”, „különböző”, „pozitív”') },
      { say: 'Szöveges feladatnál döntsd el: egy adott tag, vagy összeg kell?', show: sor('amber', '4', 'szöveges feladat: tag vagy összeg?') },
    ] },
    // 12
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás. Négy szám közül az első három mértani, az utolsó három számtani sorozatot alkot. A két szélső összege 21, a két középsőé 18. Melyik ez a négy szám?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Négy szám közül az első három ebben a sorrendben mértani, az utolsó három ebben a sorrendben számtani sorozatot alkot. A két szélső szám összege 21, a két középső szám összege 18. Melyik ez a négy szám? (Minden megoldást adj meg!)' } },
      { say: 'Segítség: most az első három mértani. Legyen b per q, b, bq, és a negyedik bq plusz a különbség, vagyis b-szer 2q mínusz 1.', show: jegyzet('jelölés:   b/q,   b,   bq,   b(2q − 1)') },
      { say: 'Két megoldást kell kapnod, és az egyikben tizedes törtek vannak. Ellenőrizd mindkettőt! Ezzel a vegyes sorozatfeladatok a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a vegyes sorozatok! 💪') },
    ] },
  ],
};
