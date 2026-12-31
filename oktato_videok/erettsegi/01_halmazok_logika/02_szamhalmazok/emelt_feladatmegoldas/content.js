// Érettségi · 1. Halmazok és logika · 1.2 Számhalmazok · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok (3 feladat, 11 pont; korábban az emelt tananyag végén voltak), a pontozás a javítási-értékelési útmutatókból,
// és négy saját, emelt szintű gyakorló feladat + gyakorló házi kihívás (a feladattérképben nincs több ide tartozó emelt feladat).
// Párja: ../emelt_tananyag. Hangfájlok: 02 … 12.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');
const GY = 'Gyakorló feladat';

module.exports = {
  id: 'erettsegi_1_2_emelt_szamhalmazok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 1. Halmazok és logika',
  lesson: 'Részhalmazok, számhalmazok – emelt szintű feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az emelt szintű számhalmazos videóban bebizonyítottuk a 2 az n-ediket, és a végtelennel is játszottunk. Most feladatokon gyakorlunk!',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Egy fejtörő a kezdéshez: igaz-e, hogy két irracionális szám összege mindig irracionális?',
      show: [{ t: 'iras', text: 'irracionális + irracionális = ?', at: 0.3 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.75 }] },
    { say: 'Hét feladat vár rád: három igazi emelt szintű érettségi feladat 11 pontért, és négy gyakorló feladat. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.55 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesz részhalmazok száma, racionális és irracionális számok, párba állítás, és a végén egy szép bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Részhalmazok száma', szo: 'részhalmazok' },
        { html: 'Racionális vagy irracionális?', szo: 'racionális' },
        { html: 'Párba állítás', szo: 'párba' },
        { html: 'Bizonyítás', szo: 'bizonyítás' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 1.2', title: 'Részhalmazok, számhalmazok – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: 'I. rész', title: '1. feladat: Belépőkártyák', steps: [
      { say: 'Az első feladat 2021 októberéből való. Egy konferencián minden belépőkártyán egy ötszög látható az átlóival. Az oldalak és átlók közül valahányat megvastagítanak, akár egyet sem, akár mindet. 400 résztvevő van. Jut mindenkinek különböző kártya?',
        show: feladat(1, 1, '2021. október · I. rész, 4. a)', 3, 'A belépőkártyán egy konvex ötszög és az átlói láthatók. A szakaszok közül valahányat (akár egyet sem, akár az összeset) megvastagítanak, így különböző kártyák készülnek.\nA konferenciának 400 résztvevője lesz. <b>Jut-e mindenkinek különböző belépőkártya?</b>') },
      SZUNET(),
      { say: 'Az ötszögnek 5 oldala és 5 átlója van, ez 10 szakasz.', show: sor('blue', '1', '5 oldal + 5 átló = 10 szakasz') },
      { say: 'Mindegyik vagy vastag, vagy nem: két lehetőség. Ez pontosan a 0–1 kód! Összesen 2 a tizediken, vagyis 1024 kártya.', show: sor('indigo', '2', '2<sup>10</sup> = 1024 különböző kártya') },
      { say: '1024 több, mint 400, tehát igen, mindenkinek jut.', show: valasz('1024 &gt; 400   ⟹   <b>igen, jut</b>') },
      { say: 'A pontok: a 10 szakasz, a kétféle lehetőség miatti 2 a tizediken, és a válasz. Ne felejtsd el: az üres kártya is számít, ezért nem 1023!', show: pontok('10 szakasz · 2<sup>10</sup> = 1024 · a válasz.   Az üres kártya is számít!') },
    ] },
    // 3
    { kicker: 'Részhalmazok', title: '2. feladat: Feltételes részhalmazok', steps: [
      { say: 'A második gyakorló feladat. Vegyük az 1-től 10-ig terjedő egész számok halmazát. Hány olyan részhalmaza van, amelyben benne van az 1, de nincs benne a 2? És hány legalább háromelemű részhalmaza van?',
        show: feladat(2, 2, GY, null, 'H = {1; 2; 3; …; 10}.\na)  Hány olyan részhalmaza van H-nak, amelyben <b>benne van az 1, de nincs benne a 2</b>?\nb)  Hány <b>legalább háromelemű</b> részhalmaza van H-nak?') },
      SZUNET(),
      { say: 'Az a) részben az 1-ről és a 2-ről már döntöttünk. A maradék 8 elem mindegyikéről szabadon döntünk: 2 a nyolcadikon, vagyis 256.', show: sor('blue', 'a', 'az 1 és a 2 sorsa eldőlt, a többi 8 elem szabad:   2<sup>8</sup> = <b>256</b>') },
      { say: 'A b) részben ne add össze a 3, 4, egészen 10 eleműeket! Az összesből vond ki, ami nem kell: az üres halmazt, a 10 egyeleműt és a 45 kételeműt.', show: sor('indigo', 'b', '0 elemű: 1      1 elemű: 10      2 elemű: 10 · 9 : 2 = 45') },
      { say: '1024 mínusz 1 mínusz 10 mínusz 45, az 968.', show: valasz('a)  <b>256</b>      b)  1024 − 1 − 10 − 45 = <b>968</b>') },
      { say: 'A tipikus hiba a b) részben, hogy valaki a kételeműeket 10-szer 9-nek veszi. Csakhogy az 1, 2 és a 2, 1 ugyanaz a halmaz, ezért osztani kell 2-vel!', show: jegyzet('A halmazban nincs sorrend: {1; 2} = {2; 1}, ezért 10 · 9 : 2.') },
    ] },
    // 4
    { kicker: 'II. rész', title: '3. feladat: Hová tartozik?', steps: [
      { say: 'A harmadik feladat 2022 októberéből való. Az f függvény x-hez a 3 mínusz x-edik hatványát rendeli. Helyezd el a halmazábrán az f mínusz 2, az f 0,5 és az f 5 értékét!',
        show: feladat(3, 2, '2022. október · II. rész, 7. a)', 3, 'f(x) = 3<sup>−x</sup>   (x ∈ ℝ).   Helyezze el a halmazábra (ℕ, ℤ, ℚ, ℝ \\ ℚ) megfelelő részeibe az f(−2), f(0,5) és f(5) függvényértékeket!') },
      SZUNET(),
      { say: 'Az f mínusz 2: a 3 négyzete, az 9. Ez természetes szám.', show: sor('blue', '1', 'f(−2) = 3<sup>2</sup> = 9      ∈ ℕ') },
      { say: 'Az f 0,5: 3 a mínusz egyketted-iken, vagyis 1 per gyök 3. Ez irracionális.', show: sor('purple', '2', `f(0,5) = 3<sup>−0,5</sup> = ${tort('1', '√3')}      ∈ ℝ \\ ℚ`) },
      { say: 'Az f 5: 1 per 3 az ötödiken, vagyis 1 per 243. Racionális, de nem egész.', show: sor('green', '3', `f(5) = 3<sup>−5</sup> = ${tort('1', '243')}      ∈ ℚ \\ ℤ`) },
      { say: 'Írd oda a kiszámolt értékeket is! Indoklás nélkül a 3 pontból legfeljebb 2 jár.', show: pontok('értékenként 1 pont; számolás nélkül legfeljebb 2') },
    ] },
    // 5
    { kicker: 'II. rész', title: '4. feladat: A racionális összegek gráfja', steps: [
      { say: 'A negyedik ugyanennek a feladatnak a b) része. Egy ötpontú gráf pontjaihoz öt számot írtak. Két pontot akkor kötünk össze, ha a két szám összege racionális. Hány éle van a gráfnak?',
        show: feladat(4, 3, '2022. október · II. rész, 7. b)', 5, `Egy ötpontú egyszerű gráf A, B, C, D, E pontjaihoz rendre a 3<sup>−2</sup>, 3<sup>−7</sup>, 3<sup>−12</sup>, 1 − √2 és ${tort('1', '√2 − 1')} számokat írtuk. Két pont akkor és csak akkor van összekötve, ha a számok <b>összege racionális</b>. Hány éle van a gráfnak?`) },
      SZUNET(),
    ] },
    // 6
    { kicker: 'II. rész', title: '4. megoldás: racionális vagy sem?', steps: [
      { say: 'Az első három szám racionális. Két racionális szám összege is racionális, tehát A, B és C között megvan mind a 3 él.', show: sor('green', '•', 'A, B, C racionális   ⟹   3 él') },
      { say: 'D és E irracionális. Gyöktelenítsük E-t! Bővítünk gyök 2 plusz 1-gyel. A nevező 2 mínusz 1, vagyis 1 lesz, tehát E egyenlő gyök 2 plusz 1.',
        show: [lev('E', tort('√2 + 1', '(√2 − 1)(√2 + 1)'), 'a nevező: 2 − 1 = 1'), lev('', '√2 + 1')] },
      { say: 'D és E összege 1 mínusz gyök 2 plusz gyök 2 plusz 1, az 2. Racionális! Ez még egy él.',
        show: [lev('D + E', '(1 − √2) + (√2 + 1)', null, { uj: true }), lev('', '2', 'racionális: 1 él')] },
      { say: 'Racionális és irracionális összege mindig irracionális, tehát több él nincs. Összesen 4.', show: valasz('rac. + irrac. = irrac.   ⟹   összesen <b>4 él</b>') },
      { say: 'Indoklás nélkül, csak a helyes gráfért 2 pont jár az 5-ből. Mindhárom esetet indokold: racionális plusz racionális, a D, E pár, és a vegyes párok!', show: pontok('A–B–C élek 1 + a DE él 2 + több él nincs 1 + válasz 1;   indoklás nélkül 2 pont') },
    ] },
    // 7
    { kicker: 'Racionális, irracionális', title: '5. feladat: Igaz vagy hamis?', steps: [
      { say: 'Az ötödik gyakorló feladat, és itt jön a videó eleji fejtörő is. Döntsd el mindhárom állításról, hogy igaz vagy hamis, és indokold!',
        show: feladat(5, 2, GY, null, 'Igaz vagy hamis? Válaszodat indokold!\na)  Két irracionális szám összege mindig irracionális.\nb)  Egy racionális és egy irracionális szám összege mindig irracionális.\nc)  Két irracionális szám szorzata lehet racionális.') },
      SZUNET(),
      { say: 'Az a): az előző feladatban láttuk, hogy 1 mínusz gyök 2, plusz gyök 2 plusz 1 az 2. Még egyszerűbb: gyök 2 plusz mínusz gyök 2 az 0. Az állítás tehát hamis, és ez a válasz a fejtörőre is.',
        show: hamis('a)  Ellenpélda:   √2 + (−√2) = 0,   ez racionális') },
      { say: 'A b) igaz, és indirekt módon bizonyítjuk. Ha r racionális, i irracionális, és az összegük, q racionális lenne, akkor i egyenlő q mínusz r. Két racionális szám különbsége racionális. Ellentmondás!',
        show: igaz('b)  Ha r + i = q racionális lenne, akkor i = q − r is racionális lenne ⚡') },
      { say: 'A c) is igaz: elég egy példa. Gyök 2-ször gyök 8 az gyök 16, vagyis 4.', show: igaz('c)  Példa:   √2 · √8 = √16 = 4') },
      { say: 'Figyeld meg: a „mindig” állítást egy ellenpélda megdönti, a „lehet” állítást egy példa igazolja. A b)-hez viszont bizonyítás kellett!', show: jegyzet('„mindig” ⟶ cáfolat egy ellenpéldával vagy bizonyítás;   „lehet” ⟶ elég egy példa') },
    ] },
    // 8
    { kicker: 'Számosság', title: '6. feladat: Párba állítás', steps: [
      { say: 'A hatodik gyakorló feladat a számosságról szól. Mutasd meg, hogy az egész számok és a 3-mal osztható egész számok halmaza ugyanolyan számosságú! És azt is, hogy a 0, 1 nyílt intervallum és a 2, 7 nyílt intervallum is!',
        show: feladat(6, 2, GY, null, 'Mutasd meg párba állítással, hogy egyenlő számosságúak!\na)  ℤ   és   a 3-mal osztható egész számok halmaza\nb)  ]0; 1[   és   ]2; 7[') },
      SZUNET(),
      { say: 'Az a) részben minden n egészhez a 3n-et rendeljük. Különböző számokhoz különböző többszörös tartozik, és minden 3-mal osztható szám, a 3k, megkapja a párját, a k-t.',
        show: sor('blue', 'a', 'n ⟷ 3n      …, −2 ⟷ −6,   −1 ⟷ −3,   0 ⟷ 0,   1 ⟷ 3,   2 ⟷ 6, …') },
      { say: 'A b) részben a 0, 1 intervallumot ötszörösére nyújtjuk, és eltoljuk 2-vel. Az x-hez az 5x plusz 2-t rendeljük. A 0-hoz a 2, az 1-hez a 7 tartozna, közte minden pontosan egyszer.',
        show: sor('purple', 'b', 'x ⟷ 5x + 2      0 ⟶ 2,   1 ⟶ 7,   0,5 ⟶ 4,5') },
      { say: 'Visszafelé is megy: az y-hoz az y mínusz 2, osztva 5-tel tartozik. Ezért ez valóban kölcsönösen egyértelmű párba állítás.', show: valasz(`visszafelé:   y ⟷ ${tort('y − 2', '5')}   ⟹   <b>egyenlő számosság</b> ✓`) },
      { say: 'A tipikus hiba, hogy csak az egyik irányt nézik. Két dolgot kell megmutatni: senki sem kap két párt, és senki sem marad pár nélkül.', show: jegyzet('Párba állítás: <b>senki sem kap két párt</b>, és <b>senki sem marad ki</b>.') },
    ] },
    // 9
    { kicker: 'Bizonyítás', title: '7. feladat: Két racionális szám között', steps: [
      { say: 'Az utolsó gyakorló feladat a legnehezebb. Bizonyítsd be, hogy bármely két különböző racionális szám között van irracionális szám!',
        show: feladat(7, 3, GY, null, 'Bizonyítsd be, hogy bármely két különböző racionális szám, a &lt; b között <b>van irracionális szám</b>!') },
      { say: 'Segítségül: indulj el a-tól, és lépj előre a b mínusz a távolság egy irracionális töredékével! Gyök 2 per 2 kisebb 1-nél.', show: jegyzet(`Ötlet:   a + (b − a) · ${tort('√2', '2')}`) },
      SZUNET(),
    ] },
    // 10
    { kicker: 'Bizonyítás', title: '7. megoldás', steps: [
      { say: 'Legyen c egyenlő a plusz b mínusz a, szorozva gyök 2 per 2-vel. Ez a és b között van, mert gyök 2 per 2 nagyjából 0,707, tehát 0 és 1 közé esik.',
        show: sor('blue', '1', `c = a + (b − a) · ${tort('√2', '2')}      0 &lt; ${tort('√2', '2')} &lt; 1   ⟹   a &lt; c &lt; b`) },
      { say: 'Miért irracionális? Tegyük fel, hogy c racionális, és fejezzük ki belőle a gyök 2-t!',
        show: sor('indigo', '2', 'indirekt feltevés:   c racionális') },
      { say: 'Mindkét oldalból elveszünk a-t: c mínusz a egyenlő b mínusz a, szorozva gyök 2 per 2-vel.',
        show: [lev('c', `a + (b − a) · ${tort('√2', '2')}`, '− a'), lev('c − a', `(b − a) · ${tort('√2', '2')}`, '· 2,   : (b − a)')] },
      { say: 'Szorzunk 2-vel, és osztunk b mínusz a-val: 2-szer c mínusz a, osztva b mínusz a-val, egyenlő gyök 2.',
        show: lev(tort('2(c − a)', 'b − a'), '√2') },
      { say: 'A bal oldalon racionális számok különbsége, szorzata és hányadosa áll, és b mínusz a nem nulla. Ez racionális, a gyök 2 pedig nem az. Ellentmondás!',
        show: sor('red', '⚡', 'a bal oldal racionális, a √2 irracionális   ⟹   ellentmondás') },
      { say: 'Tehát c irracionális, és a és b között van. Kész a bizonyítás!', show: valasz('c irracionális, és a &lt; c &lt; b   ✓') },
      { say: 'A gondolatmenet a b mínusz a nem nulla feltételre épül: ezért kell, hogy a két szám különböző legyen. Mindig mondd ki, miért szabad osztani!', show: jegyzet('Osztás előtt: b − a ≠ 0, mert a ≠ b.') },
    ] },
    // 11
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Részhalmazoknál minden elemről külön döntesz: ami eldőlt, az kiesik a számolásból.', show: sor('blue', '1', 'részhalmazok: elemenként döntés;   ami eldőlt, kiesik') },
      { say: 'Legalább típusú kérdésnél az összesből vond ki, ami nem kell.', show: sor('indigo', '2', '„legalább” ⟶ összes − ami nem kell') },
      { say: 'Racionális plusz irracionális mindig irracionális, két irracionális összege bármi lehet.', show: sor('purple', '3', 'rac. + irrac. = irrac.      irrac. + irrac. = <b>bármi</b>') },
      { say: 'És írd le a számolást is, mert indoklás nélkül csak a pontok egy része jár.', show: sor('green', '4', 'indoklás nélkül csak részpontszám jár') },
    ] },
    // 12
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, három érettségi feladat, 11 pont, és négy gyakorló feladat! Jöjjön a házi kihívás: az 1-től 10-ig terjedő számok halmazának hány olyan részhalmaza van, amelyben az elemek összege páros?',
        show: { ...feladat(0, 3, GY, null, 'H = {1; 2; 3; …; 10}.   Hány olyan részhalmaza van H-nak, amelyben az elemek <b>összege páros</b>? (Az üres halmaz elemeinek összege 0.)'), cim: '🏠 Házi kihívás' } },
      { say: 'Segítségül: állítsd párba a részhalmazokat aszerint, hogy benne van-e az 1! A végeredmény 512, vagyis pont a fele.', show: jegyzet('Ötlet: az 1 betétele vagy kivétele megfordítja az összeg paritását.   Végeredmény: 512') },
      { say: 'A következő emelt szintű feladatmegoldó videóban a logikával folytatjuk. Szia!', show: eredmeny('Folytatjuk a logikával! 💪') },
    ] },
  ],
};
