# 2. Sorozatok és epizódok

Jelölések:
- **Ki?** C = Claude készíti teljesen (animáció, képernyőfelvétel, kártya); T = kell a tanár (kamera vagy hang); C+h = Claude készíti, a tanár hangja opcionális.
- **Forrás:** honnan jön az anyag (meglévő content.js, a DiákZóna oldal, új).

Minden sorozatnak saját, állandó kinézete van (keret, szín, felirat a kép tetején), hogy a hírfolyamban első ránézésre felismerhető legyen.

---

## A) Érettségi 2027 (jan. 11 – máj. eleje) – kék
Az élő órarendhez igazodik (`skillup-academy/src/components/math/graduation/live/schedule.ts`). **A posztok szövegét és dátumát a script az órarendből állítja elő**, így ha egy óra átkerül, a poszt is vele megy.

Hetente:
| Nap | Poszt | Formátum | Ki? |
|---|---|---|---|
| hétfő 18:00 | „E heti téma: …” – mi lesz kedden és csütörtökön, jelentkezés | kártya | C |
| kedd 8:00 | „Ma 17:00 élő óra: …” | kártya (rövidebb) | C |
| csütörtök 8:00 | „Ma 17:00 feladatmegoldás: …” | kártya | C |
| hétvége | **Érettségi tipp** (a heti témából: tipikus hiba vagy gyors módszer) | Reel 30–45 mp | C+h |

A 16 hét és az érettségi tippek (a hivatalos feladatsorokból és a már kész érettségi content.js-ekből):
| Hét | Hétfő | Téma | Érettségi tipp (Reel) |
|---|---|---|---|
| 1 | jan. 11 | Halmazok és logika | „A logikai szita 30 mp alatt: |A∪B| = |A|+|B|−|A∩B|” |
| 2 | jan. 18 | Számok és számelmélet | „LNKO és LKKT egy létrán: soha többé nem kevered” |
| 3 | jan. 25 | Hatvány, gyök, logaritmus | „A 3 logaritmus-azonosság, amivel minden 2 pontos feladat megvan” |
| 4 | febr. 1 | Algebrai kifejezések | „(a+b)² ≠ a²+b²: a leggyakoribb hiba” |
| 5 | febr. 8 | Egyenletek, egyenlőtlenségek | „Másodfokú egyenlőtlenség: rajzolj parabolát!” |
| 6 | febr. 15 | Arány, százalék, pénzügyek | „+20% majd −20% ≠ az eredeti ár” |
| 7 | febr. 22 | Függvények | „Függvénytranszformáció: merre tolódik az f(x−3)?” |
| 8 | márc. 1 | Sorozatok | „Számtani vagy mértani? 5 mp alatt eldöntöd” |
| 9 | márc. 8 | Síkgeometria | „Thalész-tétel: ahol derékszög, ott kör” |
| 10 | márc. 15 | Trigonometria | „Szinusz- vagy koszinusztétel? Egy kérdés dönti el” |
| 11 | márc. 22 | Vektorok, koordináta-geometria | „Egyenes egyenlete normálvektorral, lépésről lépésre” |
| 12 | márc. 29 | Térgeometria | „Gúla térfogata: miért kell az 1/3?” |
| 13 | ápr. 5 | Kombinatorika és gráfok | „Számít a sorrend vagy nem? A kombinatorika egyetlen kérdése” |
| 14 | ápr. 12 | Statisztika | „Medián vagy átlag? A dobozdiagram leolvasása” |
| 15 | ápr. 19 | Valószínűség | „Klasszikus valószínűség: kedvező / összes, és a csapda” |
| 16 | ápr. 26 | Próbaérettségi és ismétlés | „Időbeosztás a vizsgán: 45 + 135 perc” |

A heteken kívül még:
- **Visszaszámlálás** havonta: „Még 100 / 60 / 30 / 7 nap az érettségiig”, mellette a próbaérettségi linkje (kártya, C).
- **Próbaérettségi** (febr. eleje, márc. eleje, ápr. vége): „Írd meg itthon, a gép kijavítja, és megmutatja, melyik témakör gyenge” (képernyőfelvétel, C).
- **Emelt szóbeli** (márc.–ápr.): „Bizonyítás-kirakó: a tétel lépései összekeverve” (képernyőfelvétel a ProofPuzzle-ről, C).

## B) Tanároknak – lila
Cél: a tanár regisztráljon, kérjen tanári jogot, és használja az osztályával. Ritmus: **heti 1.**
| # | Cím | Formátum | Ki? |
|---|---|---|---|
| B1 | **Miért érdemes matektanárként a DiákZónát használni?** (áttekintő, 60 mp) | kamerás + képernyő-bevágások | T |
| B2 | Osztály létrehozása és a diákok meghívása egyedi kóddal | képernyőfelvétel 30 mp | C |
| B3 | Feladat kiosztása 1 perc alatt (sablon, ismétlődés, üzenet a diákoknak) | képernyőfelvétel | C |
| B4 | Látod, ki hol tart: a kvíz- és játékmátrix | képernyőfelvétel | C |
| B5 | **Tanári licenc: 100 diákodnak ingyen megnyitod az évfolyam teljes anyagát** | kártya + képernyő | C |
| B6 | Eszköztár: 30 interaktív eszköz a táblára (gyors körkép) | képernyőfelvétel, gyors vágás | C |
| B7 | AI interaktív okostábla | képernyőfelvétel | C+h |
| B8 | Nyomtatható feladatlapok: időkitöltő, párosító, 13+1 totó | képernyő + kész PDF | C |
| B9 | Keresztrejtvény-, szókereső- és sudokukészítő | képernyő + kész PDF | C |
| B10 | Szerkesztés körzővel és szimmetria a táblán | képernyőfelvétel | C |
| B11 | Térfogat és felszín 3D-ben: forgasd a testet | képernyőfelvétel | C |
| B12 | Mérlegelv-egyenletmegoldó és algebrai felhők | képernyőfelvétel | C |
| B13 | Törtek vizuális műhelye, százalék vizuálisan | képernyőfelvétel | C |
| B14 | Diák visszajelző rendszer: 10 mp alatt látod, ki értette | képernyőfelvétel | C |
| B15 | „Egy órám a DiákZónával”: hogyan épül fel egy óra (tanári tapasztalat) | kamerás | T |
A B1 és a B5 a két legfontosabb: ezeket kéthavonta újra ki lehet tenni.

## C) KvízMester (quiz.diakzona.hu) – sárga
Cél: **minden tantárgy tanára.** Ritmus: kéthetente 1 (januárban kettő).
| # | Cím | Ki? |
|---|---|---|
| C1 | Kvíz az órán 1 perc alatt: létrehozod, kivetíted, a diákok telefonról csatlakoznak | C |
| C2 | AI készíti el a kvízt: beírod a témát, kész a 10 kérdés | C |
| C3 | Kivetítő nézet: így látja az osztály | C |
| C4 | Eredmények az óra végén: ki mit rontott el | C |
| C5 | Nem csak matekhoz: történelem-, angol-, biológiakvíz példák | C |
| C6 | Közös kvíztár: kész kvízek más tanároktól | C |
| C7 | „Kvízverseny az osztályban”: élő játékrészlet, rövid, pörgős (demo-osztállyal) | C |

## D) Matek játékok – zöld
Cél: diákok és szülők (alsó–felső tagozat), plusz a tanárok mint „jutalomjáték az óra végén”. Ritmus: **heti 1, „A hét játéka”**, 20–30 mp játékrészlet + egy kihívás („Megcsinálod 7 lépésből?”).
Sorrend: villámszámolás, torpedó (koordináták!), Hanoi tornya, sudoku, kincsvadászat, sakk, számkirakó, számegyenes, memória, toronyépítés, logikai készlet, Venn-játék, színsor, kígyó, színező.
Mind C (automatikus képernyőfelvétel).

## E) Okos matek (követőgyűjtő) – vegyes színek, saját keret
Cél: megosztás és követés. Nincs benne reklám, csak a végén egy kis felirat: diakzona.hu. Ritmus: **heti 1 Reel.**
Formátum: a motor animációja (kézírás, ceruza, mozgó ábra), álló 9:16-ban. A tanár hangja jól állna neki, de felirattal és zenével hang nélkül is működik (a Reeleket sokan hang nélkül nézik).
| # | Cím (horog az első 2 mp-ben) | Kapcsolódás |
|---|---|---|
| E1 | „Hány zoknit kell kihúznod a sötétben, hogy biztosan legyen egy pár?” | skatulyaelv, zokni.js, 8_01 |
| E2 | „0,999… = 1. Igen, pontosan.” | 8. o. racionális számok |
| E3 | „Gauss 9 évesen 10 mp alatt összeadta 1-től 100-ig. Így.” | sorozatok |
| E4 | „23 ember egy teremben: több mint 50% az esély, hogy kettőnek ugyanaz a születésnapja.” | valószínűség |
| E5 | „100 szekrényajtó: melyik marad nyitva?” | `ajtok` ábra az abrak.js-ben |
| E6 | „Szorozz 11-gyel fejben 3 mp alatt” | fejszámolás |
| E7 | „Ki hazudik? Lovagok és lókötők” | 8_01 logikai feladatok |
| E8 | „Miért nem lehet 0-val osztani?” | |
| E9 | „Hanoi tornya: 64 korong és a világ vége” | + a Hanoi-játék linkje |
| E10 | „Búzaszemek a sakktáblán: 2⁶⁴” | hatványok |
| E11 | „Monty Hall: cserélj ajtót!” | valószínűség |
| E12 | „Hajtsd félbe a papírt 42-szer, és elér a Holdig” | hatványok |
| E13 | **π-nap (márc. 14.): hogyan közelítette Arkhimédész a π-t?** | dátumhoz kötött |
| E14 | „Osztható 3-mal? A számjegyek összege megmondja. De miért?” | oszthatóság |
| E15 | „Melyik nagyobb: 2³⁰⁰ vagy 3²⁰⁰?” | hatványok |
| E16 | „Miért 360° a kör?” | |
| E17 | „Hány kézfogás van egy 30 fős osztályban?” | kombinatorika, gráfok |
| E18 | „Négy szín elég minden térképhez” | gráfok, `abra` színezés |
A meglévő érettségi és 8. osztályos content.js-ekben sok ilyen ábra már kész: ezeket álló formátumba kell vágni (lásd 04).

## F) Heti fejtörő – sárga keret
- **Szombat 10:00:** feladvány képen („Írd meg kommentben!”). Kommentekből jön a legtöbb elérés.
- **Vasárnap 18:00:** megoldás: rövid animáció vagy kártya, és ugyanabban a posztban egy link a hozzá tartozó DiákZóna-témakörhöz.
- Forrás: a 8. osztályos és az érettségi content.js-ek fejtörői (a kamerás bevezetők „videó eleji kérdései”!), a tananyagok kvízei. Mind C.
- Nehézség váltakozik: egyik héten felső tagozatos, a másikon érettségis, hogy mindkét korosztály kapjon.

## G) Évfolyamok és előfizetés (2027 nyarától)
Akkor indul erősen, amikor egy évfolyamnál már vannak videók. Addig csak havonta 1 poszt:
- „Minden évfolyam I. témaköre ingyenes: próbáld ki!” (képernyőfelvétel, C)
- „Mit tud a DiákZóna szülőként?” – haladás, XP, eredmények (képernyő, C)
- A 8. osztályos videók megjelenésekor: „Kész: 8. osztály, Számok és betűk, 12 videó” + 30 mp részlet a videóból (C).
- **Tanévkezdési kampány (aug. 15 – szept. 15.):** napi 1 poszt, évfolyamonként egy-egy bemutató, 7 nap próbaidő, 990 Ft/hó; tanároknak újra a B1, B5.

## H) Alkalmi posztok
- **Bemutatkozás** (az induló héten): ki vagyok, mi a DiákZóna, miért csinálom (kamerás, T, 45–60 mp). **Ez lesz kitűzve az oldal tetejére.**
- **Felvételi** (várhatóan jan. 16., a központi írásbeli előtti héten): „Utolsó hét: próbafelvételi a DiákZónán” (kártya, C). Ha a felvételi rész még nem elég kész, kimarad.
- **Kompetenciamérés** (tavasszal, a mérés előtt 2 héttel): próbamérések (képernyő, C).
- **Korrepetálás:** havonta legfeljebb 1 poszt.
- **Ünnepek, jeles napok:** π-nap (márc. 14.), félévzárás, tanévzáró, ballagás. Ezekre rövid, könnyed kártya.
