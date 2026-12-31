// Érettségi · 1. Halmazok és logika · 1.3 Matematikai logika · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok, a pontozás a javítási-értékelési útmutatókból (7 feladat, 27 pont; a 4., 5. és 7. korábban az emelt tananyag végén volt),
// egy saját gyakorló feladat (6.) és egy gyakorló házi kihívás. Párja: ../emelt_tananyag. Hangfájlok: 02 … 15.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, fej, tabla, tort, SZUNET, lev } = require('../../../../engine/elemek');
const K = (x) => `<span class="kom">${x}</span>`;
const GY = 'Gyakorló feladat';
const O5 = '.8fr .8fr .8fr 1.3fr 1.6fr';

module.exports = {
  id: 'erettsegi_1_3_emelt_logika_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 1. Halmazok és logika',
  lesson: 'Matematikai logika – emelt szintű feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az emelt szintű logikai videóban átvettük a „ha, akkor” tagadását, a megfordítást és a kontrapozíciót. Most jöjjenek az érettségi feladatok!',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Egy fejtörő a kezdéshez: ha mindkét szám mértani közepe egész szám, akkor a számtani közepük is egész? Gondolkozz rajta, a videóban kiderül!',
      show: [{ t: 'iras', text: '√(ab) egész  ⟹  (a + b) : 2 egész?', at: 0.3 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Nyolc feladat vár rád, ebből hét igazi emelt szintű érettségi feladat, összesen 27 pontért. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.55 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesz tagadás, megfordítás és ellenpélda, logikai jelekkel felírt kijelentés, kontrapozíciós bizonyítás, és a végén egy valószínűséges logikai feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Tagadás', szo: 'tagadás' },
        { html: 'Megfordítás, ellenpélda', szo: 'megfordítás' },
        { html: 'Kontrapozíció', szo: 'kontrapozíciós' },
        { html: 'Logika és valószínűség', szo: 'valószínűséges' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 1.3', title: 'Matematikai logika – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: 'I. rész', title: '1. feladat: Bármely két rendszám', steps: [
      { say: 'Bemelegítésnek egy tagadás 2023 májusából. Melyik állítás a tagadása ennek: bármely két magyar rendszám különböző?',
        show: feladat(1, 1, '2023. május · I. rész, 2. c)', 2, 'Jelölje meg annak az állításnak a betűjelét, amely tagadása a következő állításnak:\n<b>„Bármely két magyar rendszám különböző.”</b>\nA)  Minden magyar rendszám egyforma.\nB)  Van pontosan két egyforma magyar rendszám.\nC)  Van legalább két egyforma magyar rendszám.\nD)  Nincs két egyforma magyar rendszám.') },
      SZUNET(),
      { say: 'A „bármely” egy „minden” állítás. A tagadása: van olyan két rendszám, amelyek nem különbözők, vagyis egyformák.', show: sor('indigo', '1', '„bármely kettő különböző”   ⟶   „van kettő, amelyek egyformák”') },
      { say: 'Ez a C: van legalább két egyforma rendszám.', show: valasz('<b>C)</b>   Van legalább két egyforma magyar rendszám.') },
      { say: 'Az A túl erős, a B túl szűk, mert lehet három egyforma is. A D pedig ugyanazt mondja, mint az eredeti! A válasz nem bontható, 2 pont.', show: pontok('2 pont, nem bontható.   „pontosan kettő” ≠ „legalább kettő”!') },
    ] },
    // 3
    { kicker: 'II. rész', title: '2. feladat: Mértani és számtani közép', steps: [
      { say: 'A második feladat 2026 októberéből való, és ez a videó eleji fejtörő. Legyenek a és b pozitív valós számok. Ha a és b mértani közepe egész szám, akkor a számtani közepük is egész? Indokold!',
        show: feladat(2, 1, '2026. október · II. rész, 6. a)', 2, 'Legyenek a és b pozitív valós számok. Határozza meg az alábbi állítás logikai értékét (igaz vagy hamis)! Válaszát indokolja!\n<b>„Ha a és b mértani közepe egész szám, akkor a két szám számtani közepe is egész szám.”</b>') },
      SZUNET(),
      { say: 'Próbáljunk ellenpéldát keresni! Az 1 és a 4 mértani közepe gyök 4, vagyis 2. Ez egész.', show: sor('blue', '1', 'a = 1,  b = 4:   √(1 · 4) = 2   egész') },
      { say: 'A számtani közepük viszont 5 per 2, vagyis 2,5. Ez nem egész. Az állítás tehát hamis.', show: hamis(`(1 + 4) : 2 = ${tort('5', '2')} = 2,5   nem egész`) },
      { say: 'A döntés 1 pont, a jó ellenpélda 1 pont. Egy ellenpélda elég, nem kell általános bizonyítás!', show: pontok('hamis 1 + megfelelő ellenpélda 1') },
    ] },
    // 4
    { kicker: 'I. rész', title: '3. feladat: Állítás és megfordítása', steps: [
      { say: 'A harmadik feladat 2024 októberéből való. a és b pozitív valós számok. Az állítás: ha a nagyobb, mint 6, és b nagyobb, mint 8, akkor a számtani közepük nagyobb 7-nél. Igaz-e? Mi a megfordítása, és az igaz-e?',
        show: feladat(3, 2, '2024. október · I. rész, 1. a), b)', 5, 'Legyen a és b két pozitív valós szám.   <b>„Ha a &gt; 6 és b &gt; 8, akkor a és b számtani közepe nagyobb 7-nél.”</b>\na)  Határozza meg az állítás logikai értékét! Válaszát indokolja!\nb)  Fogalmazza meg az állítás megfordítását, és határozza meg a logikai értékét is! Válaszát indokolja!') },
      SZUNET(),
      { say: 'Az a): ha a nagyobb 6-nál és b nagyobb 8-nál, akkor az összegük nagyobb 14-nél, a felük nagyobb 7-nél. Az állítás igaz.', show: igaz(`a)   ${tort('a + b', '2')} &gt; ${tort('6 + 8', '2')} = 7`) },
      { say: 'A b): a megfordítás: ha a és b számtani közepe nagyobb 7-nél, akkor a nagyobb 6-nál és b nagyobb 8-nál.', show: sor('purple', '⇄', 'Ha (a + b) : 2 &gt; 7,   akkor   a &gt; 6   és   b &gt; 8.') },
      { say: 'Ez hamis! Legyen a 5, b 11. A számtani közepük 8, ez nagyobb 7-nél, de az a nem nagyobb 6-nál.', show: hamis('b)   Ellenpélda: a = 5, b = 11:   (5 + 11) : 2 = 8 &gt; 7,   de 5 &lt; 6') },
      { say: 'Az a) 2 pont: a döntés 1, az indoklás 1. A b) 3 pont: a megfordítás, a döntés és az ellenpélda 1–1 pont.', show: pontok('a) igaz 1 + indoklás 1      b) megfordítás 1 + hamis 1 + ellenpélda 1') },
    ] },
    // 5
    { kicker: 'I. rész', title: '4. feladat: Halmazos megfordítás', steps: [
      { say: 'A negyedik feladat 2024 májusából való. H az egyjegyű pozitív egész számok halmaza, A és B ennek két részhalmaza. Az állítás: ha A egyenlő B komplementerével, akkor a metszetük üres. Ez igaz. Add meg a megfordítását, és döntsd el, igaz-e!',
        show: feladat(4, 2, '2024. május · I. rész, 2. c)', 3, `H az egyjegyű pozitív egész számok halmaza, A és B a H alaphalmaz két részhalmaza. Adja meg az alábbi (igaz) állítás megfordítását, és a megfordítás logikai értékét! Válaszát indokolja!\n<b>„Ha A = ${K('B')}, akkor A ∩ B = ∅.”</b>`) },
      SZUNET(),
      { say: 'A megfordítás: ha A metszet B üres, akkor A egyenlő B komplementerével.', show: sor('purple', '⇄', `Ha A ∩ B = ∅, akkor A = ${K('B')}.`) },
      { say: 'Attól, hogy nincs közös elemük, még nem biztos, hogy együtt kiadják az egész H-t! Legyen A egyetlen eleme az 1, B egyetlen eleme a 2. A metszet üres, de B komplementere nyolcelemű. A megfordítás hamis.',
        show: hamis(`Ellenpélda: A = {1}, B = {2}.   A ∩ B = ∅, de ${K('B')} = {1; 3; 4; …; 9} ≠ A`) },
      { say: 'Megint ugyanaz a három pont: megfordítás, döntés, ellenpélda.', show: pontok('megfordítás 1 + döntés 1 + ellenpélda 1') },
    ] },
    // 6
    { kicker: 'I. rész', title: '5. feladat: Mit lehet tudni?', steps: [
      { say: 'Az ötödik feladat ugyanabból a 2024. októberi sorból való, és itt csak jelekkel van felírva minden. Tudjuk, hogy ez a kijelentés igaz: A és nem B, és közben A vagy nem C. Mit lehet tudni A-ról, B-ről és C-ről?',
        show: feladat(5, 2, '2024. október · I. rész, 1. d)', 3, 'Tudjuk, hogy az  <b>(A ∧ ¬B) ∧ (A ∨ ¬C)</b>  kijelentés logikai értéke igaz.\nMit lehet tudni az A, B és C kijelentések logikai értékéről?\n(biztosan igaz  /  biztosan hamis  /  nem lehet eldönteni)') },
      { say: 'Segítségül: a két zárójel között „és” áll. Mikor igaz egy „és”?', show: jegyzet('Kezdd a középső ∧ jellel!') },
      SZUNET(),
    ] },
    // 7
    { kicker: 'I. rész', title: '5. megoldás', steps: [
      { say: 'Az „és” csak akkor igaz, ha mindkét zárójel igaz.', show: sor('blue', '1', '(A ∧ ¬B) igaz   <b>és</b>   (A ∨ ¬C) igaz') },
      { say: 'Az első zárójelben is „és” van. Tehát A igaz, és „nem B” is igaz, vagyis B hamis.', show: sor('indigo', '2', 'A ∧ ¬B igaz   ⟹   A igaz,   B hamis') },
      { say: 'A második zárójel: A vagy nem C. Mivel A igaz, ez már magától teljesül, akármi is C!', show: sor('indigo', '3', 'A igaz   ⟹   A ∨ ¬C mindenképp igaz, <b>C bármi lehet</b>') },
      { say: 'Tehát A biztosan igaz, B biztosan hamis, C-ről nem lehet eldönteni.', show: valasz('A: <b>biztosan igaz</b>    B: <b>biztosan hamis</b>    C: <b>nem lehet eldönteni</b>') },
      { say: 'Soronként egy pont. A „nem lehet eldönteni” is teljes értékű válasz, ne ijedj meg tőle!', show: pontok('1–1–1 pont') },
    ] },
    // 8
    { kicker: 'Kontrapozíció', title: '6. feladat: Páros négyzet', steps: [
      { say: 'A hatodik egy gyakorló feladat, a kontrapozíciót gyakoroljuk vele. Bizonyítsd be, hogy ha egy egész szám négyzete páros, akkor maga a szám is páros! Utána fogalmazd meg az állítás tagadását!',
        show: feladat(6, 2, GY, null, 'n egész szám.\na)  Bizonyítsd be: ha n<sup>2</sup> páros, akkor n páros.\nb)  Fogalmazd meg az a) állítás tagadását!\nc)  Szükséges, elégséges, vagy mindkettő az „n páros” feltétel ahhoz, hogy n<sup>2</sup> páros legyen?') },
      { say: 'Segítségül: n négyzetből n-re nehéz következtetni. Fordítsd meg a nyilat, és tagadd mindkét oldalt!', show: jegyzet('Ötlet: kontrapozíció:   n páratlan ⟹ n<sup>2</sup> páratlan') },
      SZUNET(),
    ] },
    // 9
    { kicker: 'Kontrapozíció', title: '6. megoldás', steps: [
      { say: 'Az a) részben a kontrapozíciót bizonyítjuk: ha n páratlan, akkor n négyzet is páratlan. Ez egyenértékű az eredetivel.', show: sor('blue', '1', 'kontrapozíció:   n páratlan   ⟹   n<sup>2</sup> páratlan') },
      { say: 'Ha n páratlan, akkor n egyenlő 2k plusz 1. A négyzete 4k négyzet plusz 4k plusz 1, vagyis 2-szer valami, plusz 1. Ez páratlan, kész!',
        show: [sor('indigo', '2', 'n = 2k + 1   ⟹   n<sup>2</sup> = 4k<sup>2</sup> + 4k + 1 = 2(2k<sup>2</sup> + 2k) + 1   páratlan'), valasz('a kontrapozíció igaz   ⟹   az eredeti állítás is <b>igaz</b> ✓')] },
      { say: 'A b) rész: a „ha, akkor” tagadásában „és” áll. Van olyan egész szám, amelynek a négyzete páros, de ő maga páratlan.', show: sor('red', 'b', '¬(A ⟹ B) = A ∧ ¬B:   <b>van olyan</b> n, amelyre n<sup>2</sup> páros, <b>és</b> n páratlan') },
      { say: 'A c) rész: az a) szerint szükséges. És elégséges is, hiszen páros szám négyzete páros. Tehát szükséges és elégséges feltétel.', show: sor('purple', 'c', 'n páros   ⟺   n<sup>2</sup> páros:   <b>szükséges és elégséges</b>') },
    ] },
    // 10
    { kicker: 'I. rész', title: '7. feladat: Másodfokú állítás', steps: [
      { say: 'A hetedik feladat 2021 októberéből való, 7 pontért. Legyen f x egyenlő x négyzet mínusz 9x plusz 14. Az állítás: ha x nagyobb, mint 7, akkor f x pozitív. Igaz-e? Mi a megfordítása, és az igaz-e?',
        show: feladat(7, 3, '2021. október · I. rész, 1. b), c)', 7, 'f(x) = x<sup>2</sup> − 9x + 14.   „Ha x &gt; 7, akkor f(x) &gt; 0.”\nb)  Igaz vagy hamis? Válaszát indokolja!\nc)  Fogalmazza meg az állítás megfordítását! Igaz-e? Válaszát indokolja!') },
      SZUNET(),
    ] },
    // 11
    { kicker: 'I. rész', title: '7. megoldás: hol pozitív a függvény?', steps: [
      { say: 'A b) részhez keressük meg a zérushelyeket! Megoldjuk az x négyzet mínusz 9x plusz 14 egyenlő 0 egyenletet. A megoldóképletbe írva: 9 plusz-mínusz gyök alatt 81 mínusz 56, osztva 2-vel.',
        show: [lev('x<sup>2</sup> − 9x + 14', '0', 'megoldóképlet'), lev('x', tort('9 ± √(81 − 56)', '2'))] },
      { say: 'A gyök alatt 25 van, a gyöke 5. Az egyik zérushely 9 mínusz 5 per 2, vagyis 2, a másik 9 plusz 5 per 2, vagyis 7.',
        show: [lev('', tort('9 ± 5', '2')), lev('x<sub>1</sub>', '2'), lev('x<sub>2</sub>', '7')] },
      { say: 'A parabola felfelé nyitott, tehát a két gyökön kívül pozitív. Ha x nagyobb, mint 7, akkor f x tényleg pozitív. Az állítás igaz.',
        show: igaz('<b>b)</b> zérushelyek: 2 és 7, felfelé nyitott parabola') },
      { say: 'A megfordítás: ha f x pozitív, akkor x nagyobb, mint 7. Ez hamis! Mert 2-től balra is pozitív a függvény. Például f 0 egyenlő 14.',
        show: hamis('<b>c)</b> Ha f(x) &gt; 0, akkor x &gt; 7.      Ellenpélda: x = 0, f(0) = 14 &gt; 0') },
      { say: 'A b) rész 4 pontot ér, abból 3 az indoklás! A c) részben 1 pont jár a megfordításért, 1 a döntésért és 1 az ellenpéldáért.',
        show: pontok('b) 1 + indoklás 3      c) megfordítás 1 + döntés 1 + ellenpélda 1') },
    ] },
    // 12
    { kicker: 'II. rész', title: '8. feladat: Logika és valószínűség', steps: [
      { say: 'Az utolsó feladat 2021 májusából való, és két témát köt össze. Az A, B, C kijelentések mindegyike 0,6 valószínűséggel igaz és 0,4 valószínűséggel hamis. Mennyi a valószínűsége, hogy az A és B, vagy C kijelentés igaz?',
        show: feladat(8, 3, '2021. május · II. rész, 5. c)', 5, 'Tudjuk, hogy az A, B, C kijelentések mindegyike 0,6 valószínűséggel igaz és 0,4 valószínűséggel hamis. Ebben az esetben mennyi annak a valószínűsége, hogy az <b>(A ∧ B) ∨ C</b> kijelentés igaz?') },
      { say: 'Segítségül: a „vagy” igaz eseteiből sok van. Mikor hamis?', show: jegyzet('Ötlet: számold ki, mikor <b>hamis</b> a kijelentés!') },
      SZUNET(),
    ] },
    // 13
    { kicker: 'II. rész', title: '8. megoldás: a komplementer', steps: [
      { say: 'A „vagy” csak akkor hamis, ha mindkét oldala hamis: A és B hamis, és C is hamis.', show: sor('blue', '1', '(A ∧ B) ∨ C hamis   ⟺   A ∧ B hamis   <b>és</b>   C hamis') },
      { say: 'Az A és B akkor igaz, ha mindkettő igaz: 0,6-szor 0,6, az 0,36. Tehát 0,64 valószínűséggel hamis.', show: sor('indigo', '2', 'P(A ∧ B igaz) = 0,6 · 0,6 = 0,36   ⟹   P(A ∧ B hamis) = 0,64') },
      { say: 'C 0,4 valószínűséggel hamis. A kettő együtt: 0,64-szer 0,4, az 0,256.', show: sor('indigo', '3', 'P(hamis) = 0,64 · 0,4 = 0,256') },
      { say: 'Tehát a kijelentés 1 mínusz 0,256, vagyis 0,744 valószínűséggel igaz.', show: valasz('P(igaz) = 1 − 0,256 = <b>0,744</b>') },
      { say: 'Az útmutató szerint a gondolat, hogy mikor hamis, 1 pont, a 0,64 két pont, a 0,256 és a végeredmény 1–1 pont. Szita is jó: 0,36 meg 0,6 mínusz 0,216. A feladat hallgatólagosan feltételezi, hogy a kijelentések függetlenek, ezt nyugodtan írd le!',
        show: pontok('mikor hamis 1 + 0,64: 2 + 0,256: 1 + 0,744: 1.   Másképp: 0,36 + 0,6 − 0,216 = 0,744') },
    ] },
    // 14
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! A „minden” vagy „bármely” tagadása: „van olyan”, és nem „egyik sem”.', show: sor('blue', '1', '„bármely, minden” ⟶ „van olyan …, amely nem”') },
      { say: 'Megfordításnál három pont jár: a megfogalmazás, a döntés és az ellenpélda vagy az indoklás.', show: sor('purple', '2', 'megfordítás: megfogalmazás + döntés + ellenpélda') },
      { say: 'A „ha, akkor” tagadása „és”: A igaz, és mégsem B.', show: sor('red', '3', '¬(A ⟹ B) = A ∧ ¬B') },
      { say: 'Ha nehéz egy „ha, akkor” bizonyítása, próbáld a kontrapozícióval!', show: sor('green', '4', 'nehéz bizonyítás ⟶ kontrapozíció:   ¬B ⟹ ¬A') },
    ] },
    // 15
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét emelt szintű érettségi feladat, 27 pont! Jöjjön a házi kihívás: mikor hamis az a kijelentés, hogy ha A, akkor B, vagy ha B, akkor A?',
        show: { ...feladat(0, 3, GY, null, 'Készíts igazságtáblázatot! Mikor <b>hamis</b> az   <b>(A ⟹ B) ∨ (B ⟹ A)</b>   kijelentés?'), cim: '🏠 Házi kihívás' } },
      { say: 'Segítségül: az egyik „ha, akkor” csak akkor hamis, ha A igaz és B hamis. Mi van ilyenkor a másikkal? A válasz meglepő: soha nem hamis!', show: jegyzet('Ötlet: ha A ⟹ B hamis, akkor A igaz, B hamis. És B ⟹ A?   Végeredmény: mindig igaz') },
      { say: 'A következő emelt szintű videóban bizonyítunk: indirekt módon, skatulyaelvvel és teljes indukcióval. Szia!', show: eredmeny('Folytatjuk a bizonyításokkal! 💪') },
    ] },
  ],
};
