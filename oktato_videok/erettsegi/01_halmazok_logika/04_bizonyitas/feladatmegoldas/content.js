// Érettségi · 1. Halmazok és logika · 1.4 Tételek és bizonyítások · FELADATMEGOLDÁS (középszint)
// A feladattérkép szerint középszinten egyetlen ide tartozó érettségi feladat volt: 2026. május 14. d) (3 pont, OH, pontozás az útmutatóból).
// A többi saját, érettségi szintű GYAKORLÓ feladat. Az 1., 4., 6. és 8. feladat korábban a tananyagvideó végén volt.
// Párja: ../tananyag. Hangfájlok: 02 … 10.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, SZUNET, lev } = require('../../../../engine/elemek');
const GY = 'Gyakorló feladat';

module.exports = {
  id: 'erettsegi_1_4_bizonyitas_feladatmegoldas',
  course: 'Érettségi · 1. Halmazok és logika',
  lesson: 'Tételek és bizonyítások – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megtanultad, mi az ellenpélda, és hogyan bizonyítunk betűkkel. Most feladatokon gyakorlunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Egy fejtörő a kezdéshez: van-e két egymást követő pozitív egész szám, amelyek összege pontosan 100? Gondolkozz rajta, a videóban kiderül!',
      show: [{ t: 'iras', text: 'n + (n + 1) = 100 ?', at: 0.3 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'Nyolc feladat vár rád, a végén egy igazi érettségi feladattal. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.5 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesz ellenpélda, tagadás, megfordítás, bizonyítás betűkkel, teljes négyzet, és egy „van-e olyan” kérdés.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Ellenpélda', szo: 'ellenpélda' },
        { html: 'Tagadás, megfordítás', szo: 'tagadás' },
        { html: 'Bizonyítás betűkkel', szo: 'betűkkel' },
        { html: '„Van-e olyan?”', szo: 'van-e olyan' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 1. Halmazok és logika · 1.4', title: 'Tételek és bizonyítások – feladatok', steps: [] },
    // 2
    { kicker: 'Ellenpélda', title: '1. feladat: 2-vel és 6-tal', steps: [
      { say: 'Az első feladat: igaz-e, hogy ha egy szám osztható 2-vel és 6-tal, akkor osztható 12-vel is? Ha hamis, adj ellenpéldát! Utána fogalmazd meg a megfordítását, és döntsd el, az igaz-e!',
        show: feladat(1, 1, GY, null, '„Ha egy egész szám osztható 2-vel és 6-tal, akkor osztható 12-vel is.”\na)  Igaz vagy hamis? Ha hamis, adj ellenpéldát!\nb)  Fogalmazd meg a megfordítását! Igaz-e?') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Az a): az állítás hamis. Ellenpélda a 6: osztható 2-vel és 6-tal, de 12-vel nem. Egyetlen szám elég!', show: hamis('a)   Ellenpélda: 6') },
      { say: 'Miért nem működik? Mert minden 6-tal osztható szám páros is. A 2-vel oszthatóság nem ad hozzá semmit.', show: jegyzet('2 · 6 = 12, de a 6 már tartalmazza a 2-t: a két feltétel együtt is csak 6-tal oszthatóságot jelent.') },
      { say: 'A b): a megfordítás: ha egy szám osztható 12-vel, akkor osztható 2-vel és 6-tal. Ez igaz, mert a 12k felírható 2-szer 6k-ként és 6-szor 2k-ként is.',
        show: igaz('b)   Ha osztható 12-vel, akkor 2-vel és 6-tal is.      12k = 2 · 6k = 6 · 2k') },
    ] },
    // 3
    { kicker: 'Tagadás', title: '2. feladat: Tagadd!', steps: [
      { say: 'A második feladat: tagadd a két állítást! Melyik igaz: az eredeti vagy a tagadás?',
        show: feladat(2, 1, GY, null, 'Fogalmazd meg az állítás tagadását! Melyik igaz: az állítás vagy a tagadása?\na)  Minden prímszám páratlan.\nb)  Van olyan négyzetszám, amely 3-ra végződik.') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Az a): a „minden” tagadása „van olyan”. Van olyan prímszám, amely páros. Ez a tagadás igaz, mert a 2 páros prím. Az eredeti tehát hamis.',
        show: sor('green', 'a', 'Tagadás: <b>van olyan</b> prímszám, amely páros.   Ez igaz: a 2.') },
      { say: 'Vigyázz, a tagadás nem az, hogy minden prímszám páros! Az is hamis lenne.', show: sor('red', '✗', '<s>Minden prímszám páros.</s>      ez nem tagadás!') },
      { say: 'A b): a „van olyan” tagadása: egyik négyzetszám sem végződik 3-ra. Ez igaz: egy négyzetszám csak 0-ra, 1-re, 4-re, 5-re, 6-ra vagy 9-re végződhet.',
        show: sor('green', 'b', 'Tagadás: <b>egyik</b> négyzetszám <b>sem</b> végződik 3-ra.   Ez igaz: végződés 0, 1, 4, 5, 6, 9.') },
      { say: 'Miért ennyi? Elég az utolsó jegyet négyzetre emelni: 0, 1, 4, 9, 16, 25, 36, 49, 64, 81. Ezek végződései közt nincs 3-as.', show: jegyzet('0² … 9² végződései: 0, 1, 4, 9, 6, 5, 6, 9, 4, 1') },
    ] },
    // 4
    { kicker: 'Példa ≠ bizonyítás', title: '3. feladat: Peti bizonyítása', steps: [
      { say: 'A harmadik feladat: Peti azt írta, hogy két páratlan szám összege mindig osztható 4-gyel, mert 3 meg 5 az 8, 7 meg 9 az 16, 11 meg 13 az 24. Jó a bizonyítása? Igaz az állítás?',
        show: feladat(3, 2, GY, null, 'Peti „bizonyítása”: két páratlan szám összege mindig osztható 4-gyel, mert\n3 + 5 = 8,      7 + 9 = 16,      11 + 13 = 24.\nJó a bizonyítás? Igaz az állítás?') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Először: példák sorozata nem bizonyítás, akárhány is van belőlük.', show: sor('amber', '1', 'Akárhány példa <b>nem</b> bizonyítás.') },
      { say: 'És az állítás hamis is! Peti véletlenül csak egymást követő páratlan számokat próbált. Az 1 meg 5 az 6, ez nem osztható 4-gyel.', show: hamis('Ellenpélda:   1 + 5 = 6,   nem osztható 4-gyel') },
      { say: 'Ami igaz: két páratlan szám összege páros. És két egymást követő páratlan szám összege osztható 4-gyel, ezt a tananyagban be is bizonyítottuk.', show: jegyzet('Igaz:  két páratlan összege <b>páros</b>;  két <b>egymást követő</b> páratlan összege 4-gyel osztható.') },
    ] },
    // 5
    { kicker: 'Bizonyítás betűkkel', title: '4. feladat: Három egymást követő egész', steps: [
      { say: 'A negyedik feladat: bizonyítsd be, hogy három egymást követő egész szám összege mindig osztható 3-mal!',
        show: feladat(4, 2, GY, null, 'Bizonyítsd be: három egymást követő egész szám összege osztható 3-mal!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Betűk kellenek, és a középső legyen n. A három szám: n mínusz 1, n, n plusz 1.', show: sor('indigo', '1', 'a három szám:   n − 1,   n,   n + 1') },
      { say: 'Az összegük: a mínusz 1 és a plusz 1 kiesik, marad 3n.', show: sor('indigo', '2', '(n − 1) + n + (n + 1) = 3n') },
      { say: 'Ez 3-nak többszöröse, tehát osztható 3-mal. Mivel n bármilyen egész lehet, ezzel minden esetet elintéztünk.', show: valasz('3n osztható 3-mal, bármilyen egész az n. ✓') },
    ] },
    // 6
    { kicker: 'Bizonyítás betűkkel', title: '5. feladat: Páratlan szám négyzete', steps: [
      { say: 'Az ötödik feladat: bizonyítsd be, hogy egy páratlan szám négyzete mindig páratlan!',
        show: feladat(5, 2, GY, null, 'Bizonyítsd be: páratlan szám négyzete páratlan!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'A páratlan szám: 2k plusz 1.', show: sor('indigo', '1', 'páratlan szám:   2k + 1      (k egész)') },
      { say: 'Négyzetre emeljük: 4k négyzet plusz 4k plusz 1.', show: sor('indigo', '2', '(2k + 1)<sup>2</sup> = 4k<sup>2</sup> + 4k + 1') },
      { say: 'Az első két tagból kiemeljük a 2-t: 2-szer 2k négyzet plusz 2k, plusz 1. Ez egy páros szám plusz 1, tehát páratlan.', show: valasz('= 2 · (2k<sup>2</sup> + 2k) + 1   páratlan ✓') },
      { say: 'A tipikus hiba: 2k plusz 1 a négyzeten egyenlő 4k négyzet plusz 1. A kétszeres szorzatot nem szabad kihagyni!', show: sor('red', '✗', '<s>(2k + 1)<sup>2</sup> = 4k<sup>2</sup> + 1</s>      kimaradt a 2 · 2k · 1 = 4k') },
    ] },
    // 7
    { kicker: 'Egyenlőtlenség', title: '6. feladat: Mindig pozitív', steps: [
      { say: 'A hatodik feladat: bizonyítsd be, hogy x a négyzeten, mínusz 10x, plusz 27 minden valós x-re pozitív!',
        show: feladat(6, 2, GY, null, 'Bizonyítsd be, hogy minden valós x-re:   x<sup>2</sup> − 10x + 27 &gt; 0') },
      { say: 'Egy segítség: a 10 fele 5.', show: jegyzet('Ötlet: teljes négyzet,   10 : 2 = 5') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'x mínusz 5 a négyzeten az x a négyzeten mínusz 10x plusz 25. A 27-ből még 2 marad.', show: sor('indigo', '1', 'x<sup>2</sup> − 10x + 27 = (x − 5)<sup>2</sup> + 2') },
      { say: 'A négyzet legalább 0, ezért az összeg legalább 2, tehát mindig pozitív.', show: valasz('(x − 5)<sup>2</sup> + 2 ≥ 2 &gt; 0 ✓') },
      { say: 'Ha csak néhány x-et helyettesítesz be, az nem bizonyítás. A teljes négyzet minden x-re egyszerre elintézi.', show: jegyzet('Behelyettesítés néhány számra ≠ bizonyítás') },
    ] },
    // 8
    { kicker: 'Van-e olyan?', title: '7. feladat: A videó eleji fejtörő', steps: [
      { say: 'A hetedik feladat a videó eleji fejtörő. Van-e két egymást követő pozitív egész szám, amelyek összege 100?',
        show: feladat(7, 2, GY, null, 'Van-e két egymást követő pozitív egész szám, amelyek összege <b>100</b>? Ha van, add meg, ha nincs, bizonyítsd be!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'A két szám: n és n plusz 1. Az összegük 2n plusz 1.', show: sor('indigo', '1', 'n + (n + 1) = 2n + 1') },
      { say: 'A 2n plusz 1 mindig páratlan, a 100 pedig páros. Tehát sosem lehet 100.', show: sor('indigo', '2', '2n + 1 páratlan,   a 100 páros') },
      { say: 'Ha egyenletet írsz fel, ugyanez jön ki. 2n plusz 1 egyenlő 100, kivonunk 1-et: 2n egyenlő 99. Osztunk 2-vel: n egyenlő 49,5, ami nem egész.', show: [lev('2n + 1', '100', '− 1'), lev('2n', '99', ': 2'), lev('n', '49,5', 'nem egész')] },
      { say: 'Tehát nincs ilyen két szám.', show: valasz('<b>Nincs ilyen két szám.</b>') },
      { say: 'Figyeld meg: a „nincs” válaszhoz indoklás kell, a „van” válaszhoz elég egy példa.', show: jegyzet('„Van-e?”   igen ⟶ egy példa;   nem ⟶ bizonyítás') },
    ] },
    // 9
    { kicker: 'Érettségi feladat', title: '8. feladat: Csupa azonos számjegy', steps: [
      { say: 'És végül egy igazi érettségi feladat 2026 májusából, 3 pontért! Van-e olyan háromjegyű szám, amelyik csupa azonos számjegyből áll, és 2-vel, 3-mal és 5-tel is osztható?',
        show: feladat(8, 2, '2026. május · II. rész, 14. d)', 3, 'Van-e olyan háromjegyű pozitív egész szám, amelyik csupa azonos számjegyből áll, és 2-vel, 3-mal és 5-tel is osztható? Ha van ilyen szám, akkor adjon meg egyet, ha nincs ilyen, akkor pedig bizonyítsa be, hogy nincs!') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Ha egy szám osztható 2-vel és 5-tel is, akkor osztható 10-zel, tehát 0-ra végződik.', show: sor('indigo', '1', 'osztható 2-vel és 5-tel   ⟹   0-ra végződik') },
      { say: 'De minden számjegye azonos, tehát csak a 000 lehetne. Ez viszont nem háromjegyű szám!', show: sor('indigo', '2', 'azonos számjegyek   ⟹   000,   ez nem háromjegyű') },
      { say: 'Tehát nincs ilyen szám, és be is bizonyítottuk.', show: valasz('<b>Nincs ilyen szám.</b>') },
      { say: 'A „nincs ilyen” 1 pont, az indoklás 2. Az is teljes pontot ért, ha valaki végignézte mind a kilenc számot 111-től 999-ig. Ha kevés eset van, ez is bizonyítás! De ha csak néhányat próbálsz ki, az nem elég.',
        show: pontok('„nincs” 1 + indoklás 2;   mind a 9 eset (111, …, 999) végignézése is teljes értékű') },
    ] },
    // 10
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál! Jegyezd meg: cáfolni egy ellenpélda elég, bizonyítani viszont betűkkel kell, minden esetre egyszerre.',
        show: sor('green', '✓', 'cáfolat: egy ellenpélda   ·   bizonyítás: betűkkel, minden esetre') },
      { say: 'És egy házi kihívás: bizonyítsd be, hogy négy egymást követő egész szám összege soha nem osztható 4-gyel!',
        show: { ...feladat(0, 3, GY, null, 'Bizonyítsd be, hogy négy egymást követő egész szám összege <b>soha nem osztható 4-gyel</b>!'), cim: '🏠 Házi kihívás' } },
      { say: 'Segítségül: írd fel a négy számot n-nel, és nézd meg, mennyi a maradék 4-gyel osztva! 2 lesz.', show: jegyzet('Ötlet: n + (n + 1) + (n + 2) + (n + 3) = 4n + 6 = 4(n + 1) + 2') },
      { say: 'Ezzel a halmazok és a logika témakör középszintű része a végére ért. Ügyes voltál, szia!', show: eredmeny('Kész az első témakör! 🎉') },
    ] },
  ],
};
