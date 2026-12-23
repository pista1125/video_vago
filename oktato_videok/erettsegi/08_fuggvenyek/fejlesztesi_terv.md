# Érettségi felkészítő – 8. Függvények: fejlesztési terv

Állapot: **mind a 18 videó content.js-e, forgatókönyve és csúszkás előnézete kész** (2026-12-23). Hang még nincs. Az altémák diáit és feladatait a 9. pont tartalmazza (az agentek összefoglalói).

## 1. Milyen videók készülnek?

13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (2020–2026, a 2025. októberi sor nincs meg):

| Altéma | Közép | Emelt | Videók |
|---|---|---|---|
| 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet | 10 / 13 | 6 / 13 | tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás |
| 8.2 Alapfüggvények és grafikonjuk | 12 / 13 | 2 / 13 | 4 videó |
| 8.3 Függvénytranszformációk | 7 / 13 | 1 / 13 | 4 videó |
| 8.4 Függvények jellemzése | 12 / 13 | 7 / 13 | 4 videó |
| 8.5 Összetett és inverz függvény (csak emelt, 2024 óta) | – | 3 / 13 | emelt tananyag, emelt feladatmegoldás |

**Összesen: 8 középszintű + 10 emelt szintű videó.**

- Minden altéma külön videókat kap (a tanár döntése, 2026-12-22); kevés hivatalos feladatnál saját, érettségi szintű „Gyakorló feladat”.
- A trigonometrikus függvények a trigonometria témakörébe tartoznak; itt legfeljebb egy mondatos utalás. A deriválással végzett függvényvizsgálat az analízis témakörébe tartozik: a 8.4 emelt része a grafikonról és algebrai úton (teljes négyzet, monotonitás definíció szerint) dolgozik.

## 2. Közös felépítés és ábra
- **Közös grafikon-segéd:** `08_fuggvenyek/grafikon.js` (`G.koord`): koordináta-rendszer ráccsal, függvénygörbék (rajzolódnak), pontok (teli / üres karika), segédvonalak (vetítés, aszimptota), sávok (értelmezési tartomány). Minden videó ezt használja, így a grafikonok egységesek. A content.js-ből: `const G = require('../../grafikon');` – a leírás a fájl elején.
- **Visszatérő elem: „leolvasás a grafikonról”** – szaggatott vetítővonal a tengelyre, és a leolvasott érték kiemelve. Értelmezési tartomány és értékkészlet mindig intervallummal, a végpontok teli / üres karikával.
- Kamerás bevezető fejtörővel; ellenőrzés-sor (behelyettesítés) a számolós megoldások végén.

## 3. Altémák: tananyag és fejtörő

### 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet
- Fejtörő: függvény-e, ha minden emberhez hozzárendeljük az édesanyját? És ha minden anyához a gyerekét? (Az első igen, a második nem: egy anyának több gyereke is lehet.)
- Tananyag: hozzárendelés, egyértelműség (függőleges egyenes próbája), értelmezési tartomány, képhalmaz, értékkészlet; helyettesítési érték és a fordított irány (melyik x-hez tartozik adott érték); megadás képlettel, táblázattal, grafikonnal; legbővebb értelmezési tartomány (nevező, gyök alatt, logaritmus).
- Emelt tananyag: összetett képletek legbővebb értelmezési tartománya (több feltétel metszete, másodfokú egyenlőtlenséggel), értékkészlet meghatározása algebrai úton (teljes négyzet, x + 1/x), függvény megadása szöveges feltételekből, szakaszonként megadott függvény.

### 8.2 Alapfüggvények és grafikonjuk
- Fejtörő: melyik nő gyorsabban hosszú távon: 100x, x² vagy 2ˣ? (A 2ˣ: kis x-re a 100x a legnagyobb, de x ≈ 10-nél a 2ˣ már lehagyja – 2¹⁰ = 1024 > 1000 –, és onnan mindkettőnél gyorsabban nő.)
- Tananyag: lineáris (meredekség, tengelymetszet), abszolútérték, másodfokú (csúcs, nyílásirány), négyzetgyök, fordított arányosság, exponenciális és logaritmus – mindegyik egy-egy közös rajzolású grafikonnal és 3–4 jellemző ponttal; grafikonról leolvasás; egyenlet grafikus megoldása (két grafikon metszéspontja).
- Emelt tananyag: alapfüggvények részletes vizsgálata (az exponenciális és a logaritmus mint egymás inverze, az alap szerepe), metszéspontok számának vizsgálata paraméterrel, egyenlőtlenség grafikus megoldása.

### 8.3 Függvénytranszformációk
- Fejtörő: ha a parabola csúcsát 3-mal jobbra toljuk, miért (x − 3)² lesz és nem (x + 3)²? (A belső változás fordítva hat: ott lesz 0 a zárójel, ahol x = 3.)
- Tananyag: f(x) + c, f(x + c), c · f(x) – mindegyiknél az eredeti grafikon szaggatottan, az új rajzolódik, egy kiemelt pont követi; aranyszabály: külső = függőleges, belső = vízszintes és fordított; több transzformáció egymás után (a(x − u)² + v); hozzárendelési szabály felírása grafikonról.
- Emelt tananyag: f(c · x), −f(x), f(−x), |f(x)|, f(|x|); a transzformációk sorrendje (nem mindig felcserélhető); transzformált függvény értelmezési tartománya és értékkészlete.

### 8.4 Függvények jellemzése
- Fejtörő: egy hullámvasút magasság–idő grafikonja – mikor van a kocsi a legmagasabban, és mikor emelkedik? (grafikonról leolvasás; saját grafikon)
- Tananyag: értelmezési tartomány és értékkészlet leolvasása, zérushely (szám, nem pont!), előjel, monotonitás (intervallumokkal), szélsőérték helye és értéke, a középszinten szokásos „jellemezd a függvényt” feladat felépítése.
- Emelt tananyag: paritás (páros, páratlan, egyik sem – definíció és grafikon szimmetriája), periodicitás, korlátosság, konvexitás (szemléletesen), jellemzés indoklással; szélsőérték algebrai úton.

### 8.5 Összetett és inverz függvény (csak emelt)
- Fejtörő: egy titkosírásban minden betű sorszámát megszorozzuk 3-mal és hozzáadunk 1-et. Hogyan fejted vissza a 22-t? (Fordított sorrendben, fordított műveletekkel: (22 − 1) : 3 = 7, a G betű.)
- Emelt tananyag: kompozíció és sorrendje (f ∘ g ≠ g ∘ f), összetett függvény értelmezési tartománya, kölcsönösen egyértelmű függvény (vízszintes egyenes próbája), az inverz kiszámítása (x és y csere), grafikonja tükrözés az y = x egyenesre, értelmezési tartomány és értékkészlet cseréje, szűkítés (x² inverze csak x ≥ 0-n).

## 4. Mappák és nevek
```
oktato_videok/erettsegi/08_fuggvenyek/
  grafikon.js                    közös grafikon-segéd
  01_fuggveny_fogalma/           tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/
  02_alapfuggvenyek/             (ugyanígy)
  03_fuggvenytranszformaciok/
  04_fuggvenyjellemzes/
  05_osszetett_inverz/           emelt_tananyag/ emelt_feladatmegoldas/
```
Azonosítók: `erettsegi_8_N_<nev>`, `…_feladatmegoldas`, `erettsegi_8_N_emelt_<nev>`, `…_feladatmegoldas` (nevek: fuggveny_fogalma, alapfuggvenyek, fuggvenytranszformaciok, fuggvenyjellemzes, osszetett_inverz). Kurzus: `'Érettségi · 8. Függvények'`, emelt: `'Érettségi · Emelt szint · 8. Függvények'`.
Weboldal-kulcsok: `e-fuggveny-fogalma`, `e-alapfuggvenyek`, `e-fuggvenytranszformaciok`, `e-fuggvenyjellemzes`, `e-osszetett-inverz`.

## 5. Feladatválasztás
- A feladattérkép szerint; a sok feladatú altémáknál (8.1, 8.2, 8.4) a legjellemzőbb 7–9 a feladatmegoldóba, a többi „további gyakorlásra”.
- Sok függvényes feladat egy feladatnak csak egy része, és a feladattérkép több altémához is besorolja: egy feladatrész csak egy videóba kerüljön (grep az `erettsegi` mappában, és a párhuzamosan dolgozó agentekkel a terv_resz.md-k alapján).
- Ami már szerepel más videóban (pl. a 2023. máj. emelt 8. a) – f(g(x)) = g(f(x)) – a 6.5 E feladatmegoldóban; az 1.2-ben értelmezési tartomány, a 6.4-ben √(12 + x − x²), az 5.2 E-ben a 2020. okt. emelt 1. c)), arra csak visszautalás.

## 6. Motor
A közös `grafikon.js` (lásd 2. pont); az engine nem változik.

## 7. Sorrend
1. ☑ Terv (2026-12-22).
2. ☑ 8.1–8.5: 18 videó (2026-12-23).
3. ☐ Hangfelvétel, végleges videók.

## 9. Feladattáblázatok (az agentek töltik ki)

### 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet

Témakör-saját ábrák: `abrak81.js` (nyíldiagram: `nyil`; tengelyre vetítés grafikonon: `vetulet`, `bovit`). Grafikonok: `../../grafikon` (G.koord).

**Tananyag** (`tananyag/`, erettsegi_8_1_fuggveny_fogalma, 18 dia, kb. 12 perc)
1. kamerás bevezető (fejtörő: „anyja” és „gyereke” hozzárendelés) – 2. Mit kér az érettségi – 3. Mi a függvény (nyíldiagram, x ↦ x²) – 4. Mikor nem függvény – 5. A fejtörő (anya → gyerek függvény, gyerek → anya nem) – 6. D<sub>f</sub>, képhalmaz, R<sub>f</sub> – 7. Intervallumok – 8. Helyettesítési érték két irányból (x² − 3x) – 9. A függvény négy arca – 10. Szakaszosan megadott függvény – 11. A függőleges egyenes próbája – 12. D és R grafikonról – 13. f(x) = c grafikonról – 14. A legbővebb értelmezési tartomány szabályai – 15. Példák (√(2x − 6), 1/√(x − 3), lg(8 − 2x), (x² − 4)/(x − 2)) – 16. Most te jössz – 17. Tipikus hibák – 18. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, …_feladatmegoldas, 02–19 hangfájl, kb. 11 perc, 22 pont)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. máj. II. 13. b) | 2 | melyik függvény értéke −1 a −2-ben | h |
| 2 | 2021. okt. II. 13. a) | 2 | helyettesítés szöveges modellbe | 4450 Ft |
| 3 | 2023. okt. II. 13. a), c) | 4 | helyettesítési érték; értékkészlet kiválasztása | 2,25; B: [2; ∞[ |
| 4 | 2020. okt. I. 10. | 4 | értékkészlet és f(x) = c grafikonról | [−1; 3]; −1 és 1 |
| 5 | 2026. máj. II. 15. c), d) | 6 | értékkészlet; pontok távolsága | C: [−4; ∞[; √80 ≈ 8,94 |
| 6 | Gyakorló feladat | – | négy legbővebb értelmezési tartomány | ℝ \ {−6; 6}; ]−∞; 5]; ]−4; ∞[; [−6; 4[ |
| 7 | 2020. okt. II. 15. a) | 4 | helyettesítési érték, különbség | ≈ 0,3 °C |
| 8 | Gyakorló feladat | – | szakaszos függvény grafikonja: D, R, f(−2), f(x) = 1 | [−5; 4]; [−2; 3]; 3; 0 és 2 |
| – | Fejtörő | – | parkolóház díja (lépcsős függvény) | R = {400; 800; 1200} |
| H | Házi kihívás | – | mobil díjcsomag | 2900 Ft; 200 perc |

További gyakorlásra: 2023. máj. II. 13. a) (2 p), 2024. okt. II. 14. a) (2 p), 2021. máj. I. 8. (2 p, a 8.2 is használhatja), 2022. máj. I. 10. (4 p, a 8.4 is használhatja).

**Emelt tananyag** (`emelt_tananyag/`, erettsegi_8_1_emelt_fuggveny_fogalma, 15 dia, kb. 10 perc)
1. kamerás bevezető (fejtörő: (2x + 1)/(x − 3) értékkészlete) – 2. Emelt szinten + recept – 3. Több kikötés egyszerre – 4. Logaritmus nevezőben, változó alap – 5. Példa: log<sub>x−1</sub>(6 − x) – 6. Másodfokú kikötés – 7. Paraméter: mikor értelmezett minden valós számra – 8. Trigonometrikus kikötések – 9. Mikor egyenlő két függvény – 10. Értékkészlet teljes négyzettel – 11. Értékkészlet láncbecsléssel – 12. A fejtörő – 13. Függvény szöveges feltételekből (téglalap) – 14. Most te jössz – 15. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, …_emelt_…_feladatmegoldas, 02–18 hangfájl, kb. 11 perc, 15 pont)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. okt. emelt II. 9. a) | 2 | helyettesítési érték modellben | 35 m |
| 2 | 2023. okt. emelt II. 7. a) | 2 | helyettesítési érték modellben | 0,5 m |
| 3 | 2021. máj. emelt I. 4. a) | 2 | grafikon pontjai | origó, (5; 0) |
| 4 | 2022. okt. emelt I. 4. a) | 3 | függvények és grafikonok párosítása | sin x, (2x/π)² … |
| 5 | 2020. okt. emelt I. 1. b) | 3 | helyettesítés | 372 |
| 6 | 2024. okt. emelt II. 8. b) | 3 | f(x) = c megoldása modellben | 3845 perc ≈ 64 óra |
| 7 | Gyakorló feladat | – | log<sub>x</sub>(6 − x − x²) értelmezési tartománya | ]0; 1[ ∪ ]1; 2[ |
| 8 | Gyakorló feladat | – | lg(ax² + 4x + a) minden x-re | a > 2 |
| 9 | Gyakorló feladat | – | 4x/(x² + 1) értékkészlete | [−2; 2] |
| – | Fejtörő | – | √(x − 2) + √(2 − x) | D = {2}, R = {0} |
| H | Házi kihívás | – | lg((x − 1)(x − 3)) és lg(x − 1) + lg(x − 3) | nem egyenlők |

### 8.2 Alapfüggvények és grafikonjuk

Témakör-saját ábrák: `abrak82.js` (`koord`: G.koord 640 px széles változata + kiegészítő rétegek; `felirat`: szöveg a koordináta-rendszerben; `sav`: megoldáshalmaz az x tengelyen, teli/üres végpontokkal; `negy`: négy kis grafikon A–D betűkkel, párosításhoz). Grafikonok: `../../grafikon` (G.koord). Minden alapfüggvénynél: a grafikon rajzolódik, 3–4 jellemző pont, „névjegy” (D, R, zérushely).

**Tananyag** (`tananyag/`, erettsegi_8_2_alapfuggvenyek, 18 dia, kb. 10 perc)
1. kamerás bevezető (fejtörő: 100x, x² vagy 2ˣ nő a leggyorsabban?) – 2. Hol jön elő az érettségin – 3. Lineáris függvény (2x − 4, −x + 3; meredekség, tengelymetszet) – 4. A képlet leolvasása a grafikonról ((0; 3), (3; 1) → −⅔x + 3, zérushely 4,5) – 5. |x| – 6. x² és −x² – 7. √x – 8. Hiperbola (6/x) – 9. 2ˣ és 0,5ˣ – 10. log₂ x – 11. Most te jössz (négy grafikon párosítása: 0,5ˣ, −x², √x, −2/x) – 12. megoldás – 13. A fejtörő (2ˣ már x ≈ 10-nél lehagyja a 100x-et) – 14. Leolvasás a grafikonról (x² − 6x + 5: f(2), f(x) = 5, zérushelyek, csúcs) – 15. Egyenlet grafikus megoldása (3/x = 4 − x → 1; 3) – 16. Ha nincs képlet: monotonitás (√x = 6 − x → 4) – 17. Tipikus hibák – 18. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, erettsegi_8_2_alapfuggvenyek_feladatmegoldas, 02–23 hangfájl, kb. 9 perc, 20 pont)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. máj. I. 5. | 2 | melyik grafikon a 2ˣ-é | A |
| 2 | 2024. okt. I. 5. | 2 | egyenes grafikonjához képlet | D: ½x − 3 |
| 3 | 2023. okt. I. 4. | 2 | melyik függvény nem vesz fel negatív értéket | C: \|x − 3\| |
| 4 | 2021. máj. I. 8. | 2 | pont a ⅖x + 8/5 grafikonján | pl. (1; 2) |
| 5 | 2024. máj. II. 16. b) | 4 | lineáris függvény két pontból | x ↦ 2x − 17 |
| 6 | 2021. máj. II. 17. a) | 5 | m és b két függvényértékből | m = 250, b = −50 |
| 7 | 2021. okt. II. 13. c) | 3 | taxi viteldíjának ábrázolása | szakasz (0; 700)–(5; 2200) |
| – | Fejtörő | – | 2000 + 10x vagy 30x Ft-os tarifa | 100 perc felett az első olcsóbb |
| 8 | Gyakorló feladat | – | c/x a (2; −5) ponton át | c = −10; f(5) = −2; x = −2,5; II. és IV. síknegyed |
| 9 | Gyakorló feladat | – | 2ˣ = 3 − x grafikusan | x = 1 (monotonitás: egyetlen) |
| H | Házi kihívás | – | √x = x − 2 | x = 4 (az 1 hamis gyök) |

További gyakorlásra: 2022. okt. I. 8. (2 p, 5x − 3 zérushelye), 2023. okt. I. 11. (2 p, √x − 3 zérushelye), 2026. okt. I. 10. (2 p, ½x + 3 zérushelye), 2024. máj. I. 10. (3 p), 2020. máj. II. 13. c) (5 p), 2025. máj. II. 15. a) (5 p) – az utóbbi hármat a 8.4 is használhatja.

**Emelt tananyag** (`emelt_tananyag/`, erettsegi_8_2_emelt_alapfuggvenyek, 14 dia, kb. 10 perc)
1. kamerás bevezető (fejtörő: hány megoldása van a 2ˣ = x² egyenletnek?) – 2. Mit kérnek emelt szinten – 3. 2ˣ és log₂ x: egymás tükörképei az y = x egyenesre – 4. Az alap szerepe (2ˣ, 3ˣ, (1/3)ˣ; log₂ és log₃) – 5. x³ – 6. Törtlineáris függvény: (2x − 1)/(x + 1) = 2 − 3/(x + 1), aszimptoták – 7. 4/x > x grafikusan → (−∞; −2) ∪ (0; 2) – 8. log₃ x ≥ 4 − x → [3; ∞) – 9. |x| = mx + 1: hány megoldás (|m| < 1: kettő, |m| ≥ 1: egy) – 10. A fejtörő (három megoldás: ≈ −0,77; 2; 4) – 11. Most te jössz (2/x ≤ x + 1) – 12. megoldás: [−2; 0) ∪ [1; ∞) – 13. Tipikus hibák – 14. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, erettsegi_8_2_emelt_alapfuggvenyek_feladatmegoldas, 02–17 hangfájl, kb. 11 perc, 4 pont)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. okt. emelt II. 5. b) | 4 | közös zérushelyek gráfja (f, g, h, i) | élek: fg, fh, fi, gi |
| 2 | Gyakorló feladat | – | log<sub>a</sub> x a (8; 1,5) ponton át | a = 4; f(1/16) = −2; x = 0,5; inverz 4ˣ |
| 3 | Gyakorló feladat | – | 2ˣ > x + 1 | (−∞; 0) ∪ (1; ∞) |
| 4 | Gyakorló feladat | – | x³ = 4x és x³ > 4x | −2; 0; 2 és (−2; 0) ∪ (2; ∞) |
| 5 | Gyakorló feladat | – | (3x − 1)/(x − 1): alak, D, R, f(x) < 1 | 3 + 2/(x − 1); ℝ \ {1}; ℝ \ {3}; (0; 1) |
| – | Fejtörő | – | 2¹⁰⁰ vagy 100¹⁰ | 2¹⁰⁰ (kb. 1,27 · 10¹⁰-szer nagyobb) |
| 6 | Gyakorló feladat | – | √x = x + p: mikor két megoldás | 0 ≤ p < ¼ |
| H | Házi kihívás | – | log₂ x = x − 1 | x = 1 és x = 2 |

A témakörhöz kevés a hivatalos emelt feladat, ezért a többi gyakorló feladat. Már máshol szerepel: 2024. máj. emelt I. 1. b) (6.6 emelt feladatmegoldás), 2020. okt. emelt II. 5. c) (2.4 emelt feladatmegoldás).

### 8.3 Függvénytranszformációk

Közös segédfájl: `abrak83.js` (a `../grafikon.js` G.koord-ja fölött: szaggatott elmozdulás-nyíl nyílheggyel, szövegcímkék, négy kis grafikon A)–D) a választós feladatokhoz). Minden transzformációnál az eredeti görbe szürkén, szaggatottan látszik, az új rajzolódik, a kiemelt pont mindkettőn ott van, köztük szaggatott nyíl.

**Tananyag** (`tananyag/`, `erettsegi_8_3_fuggvenytranszformaciok`, 17 dia, kb. 12 perc)
1. kamerás bevezető (fejtörő: merre tolódik az (x − 3)²?) · 2. Hol jön elő az érettségin? · 3. Külső és belső művelet · 4. f(x) + c (x² + 2, x² − 3) · 5. 2^x − 3: aszimptota y = −3, ÉK ]−3; ∞[ · 6. Vízszintes eltolás, a fejtörő válasza ((x − 3)² jobbra) · 7. Mitől nulla a zárójel? (√(x + 4)) · 8. c · f(x) (2|x|, 0,5|x|) · 9. −x²: tükrözés · 10. Aranyszabály (külső = y, ahogy látszik; belső = x, fordítva) · 11. 2(x − 2)² − 3: csúcs (2; −3), ÉK [−3; ∞[ · 12. x² − 6x + 5 = (x − 3)² − 4, zérushelyek 1 és 5 · 13. Képlet a grafikonról: 2|x − 1| − 2 · 14. Az alapfüggvények névjegypontjai · 15. Most te jössz: (x + 1)² − 4 (csúcs (−1; −4), ÉK [−4; ∞[, zérushelyek 1 és −3), √(x − 2) + 1 · 16. Tipikus hibák · 17. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, `erettsegi_8_3_fuggvenytranszformaciok_feladatmegoldas`, 22 dia, kb. 11 perc; 7 OH-feladat, 18 pont)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2022. május I/4. | 2 | Melyik grafikon az x ↦ (x − 2)²? | C |
| 2 | 2026. október I/8. | 2 | Melyik grafikon az x ↦ \|x − 1\|? | A |
| 3 | 2021. október I/5. | 2 | (x − 3)² − 1 minimumának helye és értéke | hely 3, érték −1 |
| – | Gyakorló (fejtörő) | – | labda: h(t) = −5(t − 2)² + 20 | t = 2 s-nál 20 m, földet ér t = 4 s |
| 4 | 2023. május I/4. | 2 | √x − 1 ábrázolása | √x lefelé 1-gyel |
| 5 | 2020. május I/6. | 3 | (x − 1)² ábrázolása [−1; 2]-n | csúcs (1; 0), végpontok (−1; 4), (2; 1) |
| 6 | 2025. május II/15. c) | 4 | (x − 1)² + 2 ábrázolása [−1; 4]-en, minimum | min. hely 1, érték 2; végpontok (−1; 6), (4; 11) |
| 7 | 2022. október I/5. | 3 | −(x + 1)² + 5 a [−3; 2]-n: értékkészlet, maximum | ÉK [−4; 5], max. hely −1 |
| 8 | Gyakorló feladat | – | grafikonról a szabály | −2\|x + 1\| + 3, zérushelyek 0,5 és −2,5 |
| 9 | Gyakorló feladat | – | h(x) = 2√(x + 3) − 4 lépései, ÉT, ÉK, zérushely | ÉT [−3; ∞[, ÉK [−4; ∞[, zérushely 1 |
| házi | Gyakorló | – | x² + 4x + 1 ábrázolása [−4; 0]-n | (x + 2)² − 3 |

**Emelt tananyag** (`emelt_tananyag/`, `erettsegi_8_3_emelt_fuggvenytranszformaciok`, 18 dia, kb. 13 perc)
1. kamerás bevezető (fejtörő: hány megoldása van az |x² − 2x − 3| = 4 egyenletnek?) · 2. Mit kérnek emelt szinten? · 3. Egy pont útja: a · f(b(x − u)) + v; (2; 1) → 3f(x − 1) + 2 → (3; 5) · 4. −2^x · 5. 2^(−x), −2^(−x), páros/páratlan · 6. f(cx): x² − 4 → f(2x) zérushelyei ±1, f(0,5x) ±4 · 7. √(2x + 4) = √(2(x + 2)), kezdőpont (−2; 0) · 8. |x² − 2x − 3| · 9. a fejtörő: 3 megoldás (1; 1 ± 2√2) · 10. f(|x|): x² − 4x · 11. A külső műveletek sorrendje · 12. A biztos recept · 13. −√(2x + 4) + 3: ÉT [−2; ∞[, ÉK ]−∞; 3], zérushely 2,5 · 14. ÉT/ÉK átvitele (f: ÉT [−2; 6], ÉK [−3; 5]) · 15. Most te jössz: x² − 2x tükörképei · 16. |2^x − 4| = k megoldásszáma · 17. Tipikus hibák · 18. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, `erettsegi_8_3_emelt_fuggvenytranszformaciok_feladatmegoldas`, 17 dia, kb. 10 perc)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló feladat | – | (4; −3) képe: −f(x) + 1, f(x + 2), f(0,5x), f(−x) | (4; 4), (2; −3), (8; −3), (−4; −3) |
| 2 | 2025. május (emelt) 6. c) | 4 | x² + bx + c, minimum helye 2, értéke −1 | b = −4, c = 3 |
| 3 | Gyakorló feladat (fejtörő) | – | transzformációk sorrendje, három lánc | a) = b) = −(x − 2)² + 3, c) = −(x − 2)² − 3 |
| 4 | Gyakorló feladat | – | g(x) = −2√(4 − 2x) + 3 | ÉT ]−∞; 2], ÉK ]−∞; 3], zérushely 0,875 |
| 5 | Gyakorló feladat | – | exponenciális grafikonról a szabály | 2^(x + 1) − 2, ÉK ]−2; ∞[, g(x) = 6 ⇔ x = 2 |
| 6 | Gyakorló feladat | – | \|x² − 2x − 8\| | zérushelyek −2, 4; (1; 9); k = 9-re 3 megoldás; = 5: x = 1 ± √14, −1, 3 |
| 7 | Gyakorló feladat | – | h(x) = x² − 6\|x\| + 8 | zérushelyek ±2, ±4; min. ±3-nál −1; ÉK [−1; ∞[; h(x) = 8: x = 0, ±6 |
| házi | Gyakorló | – | \|x² − 4\|x\|\| = 3 megoldásszáma | 6 |

**További gyakorlásra:** a feladattérkép `e-fuggvenytranszformaciok` kulcsának mind a 8 hivatalos feladata fel van használva. Közülük többet a térkép a 8.2 (alapfüggvények) vagy a 8.4 (függvényjellemzés) altémához is besorol: 2021. okt. I/5, 2022. okt. I/5, 2025. máj. emelt 6. c) (elsőként függvényjellemzés), illetve 2020. máj. I/6, 2022. máj. I/4, 2023. máj. I/4, 2025. máj. II/15. c), 2026. okt. I/8 (alapfüggvények is). A 2025. máj. II/15. b) a 6.6 feladatmegoldójában van, itt csak a c) rész szerepel.

### 8.4 Függvények jellemzése

Közös segédfájl: `abrak84.js` (a `../grafikon.js` G.koord-ja fölött): `csomo` (csomópontokon átmenő, köztük monoton görbe, a szélsőértékek a csomópontokban), `reteg` (vastag sáv a tengelyen az ÉT/ÉK vetületéhez, szövegcímke, húr, nyíl), `bovit`. Leolvasásnál szaggatott vetítővonal a tengelyre, a monoton szakaszok színezett görbedarabbal, a szélsőérték-pont kiemelve. A deriválásos függvényvizsgálat a 10.3-ban van; itt grafikonról és algebrai úton (teljes négyzet, definíció szerinti monotonitás, paritás f(−x)-szel) dolgozunk.

**Tananyag** (`tananyag/`, `erettsegi_8_4_fuggvenyjellemzes`, 17 dia, kb. 12 perc)
1. kamerás bevezető (fejtörő: hullámvasút grafikonja – mikor van a legmagasabban, mikor emelkedik?) · 2. Hol jön elő az érettségin? · 3. Mit jelent jellemezni? (6 lépés) · 4. ÉT és ÉK a grafikonról (ÉT [−4; 3[, ÉK [−1; 3], vetítés a tengelyre) · 5. Zérushely és y-tengelymetszet (zérushely = x-érték!) · 6. Előjel · 7. Monotonitás (x-intervallum, nem y) · 8. 1/x: két ág, soha ne unió · 9. Szélsőérték: hely és érték · 10. A fejtörő: max. 15 s-nál 40 m, emelkedik [0; 15] és [30; 40] · 11. Teljes négyzet: x² + 4x − 1 = (x + 2)² − 5 · 12. Az alapfüggvények jellemzése · 13–14. Teljes jellemzés: |x + 1| − 2 a [−4; 2]-n (ÉK [−2; 1], zérushelyek −3 és 1, ↘ [−4; −1], ↗ [−1; 2], min. −2, max. 1 a −4-nél és a 2-nél) · 15. Most te jössz: (x + 1)² − 9 (zérushelyek −4, 2; min. hely −1, érték −9; ÉK [−9; ∞[) · 16. Tipikus hibák · 17. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, `erettsegi_8_4_fuggvenyjellemzes_feladatmegoldas`, 20 dia, kb. 13 perc; 7 OH-feladat + 1 gyakorló, 31 pont)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. május I/10. | 3 | Melyik függvénynek van zérushelye? (x², 2^x, 2x + 3, \|x\|, 5) | f, h, i |
| – | Gyakorló (fejtörő) | – | lehet-e egy függvénynek két y-tengelymetszete? | nem |
| 2 | 2023. október I/11. | 2 | √x − 3 zérushelye | 9 |
| 3 | 2026. május II/15. a) | 2 | igaz-hamis állítások a grafikonról | igaz, hamis, hamis |
| 4 | 2022. május I/10. | 4 | ½x + 3 a [−8; 4]-en: zérushely, értékkészlet | −6; [−1; 5] |
| 5 | 2024. október II/14. a), b) | 6 | x² − 6x + 5: f(2,5), zérushelyek | −3,75; 1 és 5 |
| 6 | Gyakorló feladat | – | töröttvonal teljes jellemzése a grafikonról | ÉT [−5; 5[, ÉK [−3; 3], zérushelyek −4; −1,5; 3,5; ↘ [−5; −3] és [2; 5[, ↗ [−3; 0], állandó [0; 2]; min. −3 (x = −3), max. 3 a [0; 2]-n |
| 7 | 2025. május II/15. a) | 5 | táblázat: 2x − 3, −x², 2^x + 1 tulajdonságai | I H I; I I H; H H I |
| 8 | 2023. május II/13. a)–c) | 9 | x² + 6x + 6,75 érték, zérushelyek, minimum | 13,75; −1,5 és −4,5; min. hely −3, érték −2,25 |
| házi | Gyakorló | – | −2(x − 1)² + 8 a [−2; 3]-on | zérushelyek −1, 3; max. 8 (x = 1); ÉK [−10; 8] |

**Emelt tananyag** (`emelt_tananyag/`, `erettsegi_8_4_emelt_fuggvenyjellemzes`, 15 dia, kb. 11 perc)
1. kamerás bevezető (fejtörő: lehet-e egy függvény egyszerre páros és páratlan?) · 2. Mit kérnek emelt szinten? · 3. Páros és páratlan függvény (x² − 3, x³ − 3x) · 4. Paritásvizsgálat három lépésben (x⁴ − 3x² + 2 páros, x³ − 9x páratlan, x² + x ellenpéldával egyik sem, x² a [−2; 3]-on egyik sem) · 5. A fejtörő: csak az f ≡ 0 · 6. Periodikus függvény (törtrész, T/\|c\|) · 7. Alsó és felső korlát (6/(x² + 3) ≤ 2, 2^x) · 8. (2x² + 5)/(x² + 1) = 2 + 3/(x² + 1), ÉK ]2; 5] · 9. Konvex és konkáv – szemléletesen (húr) · 10. Monotonitás a definíció alapján (x³ + x) · 11–12. Indokolt jellemzés: 8/(x² + 4) (páros, nincs zérushely, ÉK ]0; 2], max. 2, ↗ ]−∞; 0], ↘ [0; ∞[) · 13. Most te jössz: x\|x\| páratlan, (x − 1)² egyik sem, 5 − 4/(x² + 1): 1 ≤ h(x) < 5, min. 1 · 14. Tipikus hibák · 15. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, `erettsegi_8_4_emelt_fuggvenyjellemzes_feladatmegoldas`, 23 dia, kb. 14 perc; 6 OH-feladat + 1 gyakorló, 32 pont)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. május (emelt) II/7. a) | 3 | melyik függvény konkáv? | A, D, E |
| 2 | 2025. május (emelt) II/6. a), b) | 7 | tulajdonságok (K, A, M) halmazábrán, (K ∩ A) \ M-be függvény | f: csak A; g: kívül; h: mindhárom; i: (M ∩ A) \ K; pl. x² vagy (1/2)^x |
| 3 | 2021. május (emelt) II/5. b) | 5 | értékkészlet igazolása | [1/2; 3/2] |
| 4 | 2025. május (emelt) I/2. c) | 4 | populációs modell korlátja | P(t) < E minden t-re |
| 5 | Gyakorló feladat | – | 4x/(x² + 4): paritás, korlát, szélsőérték | páratlan; −1 ≤ f(x) ≤ 1; max. 1 (x = 2), min. −1 (x = −2); ÉK [−1; 1] |
| – | Gyakorló (fejtörő) | – | korlátos, de nincs szélsőértéke | pl. x a ]0; 1[-en |
| 6 | 2020. május (emelt) II/7. c) | 7 | skaláris szorzat mint x(x + 2) a [−2; 6]-on | min. −1 (x = −1), max. 48 (x = 6) |
| 7 | 2021. október (emelt) II/7. b) | 6 | legjobban illeszkedő egyenes: S(m) = 26m² − 68m + 50 minimuma | m = 17/13, S = 72/13 ≈ 5,54 |
| házi | Gyakorló | – | x²/(x² + 1) jellemzése | páros, ÉK [0; 1[, min. 0 (x = 0), nincs max. |

**További gyakorlásra** (az `e-fuggvenyjellemzes` kulcs fel nem használt hivatalos feladatai): 2020. május II/13. c) (5 pont, igaz-hamis táblázat), 2022. október I/8. (5x − 3 zérushelye: 0,6), 2026. október I/10. (½x + 3 zérushelye: −6; ugyanaz a függvény, mint a 4. feladatban). A többi közös feladat más altéma videójában van: 2021. okt. I/5, 2022. okt. I/5, 2025. máj. emelt 6. c) (8.3), illetve a 8.1-hez sorolt feladatok.

**A 10.3-nak hagyva:** 2026. május (emelt) II/7. c) (8 pont, harmadfokú függvény paraméterei deriválással). Az indokolt jellemzésnél a konvexitás igazolása is a 10.3-ba kerül.

### 8.5 Összetett és inverz függvény (csak emelt)

Témakör-saját ábrák: `abrak85.js` (gépsor: két függvény-gép egymás után, a szám végiggurul; `tukor`: a pont eltolása az y = x egyenesre tükrözéshez; `inv`: szigorúan monoton függvény inverze a rajzhoz). Grafikonok: `../../grafikon` (G.koord), nyíldiagram: `../01_fuggveny_fogalma/abrak81.js`.

**Emelt tananyag** (`emelt_tananyag/`, erettsegi_8_5_emelt_osszetett_inverz, 17 dia, kb. 12 perc)
1. kamerás bevezető (fejtörő: titkosírás, kód = 3 · sorszám + 1, melyik betű a 22?) – 2. Mit kérnek az érettségin – 3. Két gép egymás után (gépsor: f(g(2)) = 25, g(f(2)) = 7) – 4. Az összetett függvény képlete (x² + 1 és 3x − 2; visszautalás: 2023. máj. E 8. a) a 6.5 E-ben) – 5. Értelmezési tartomány (√(4 − x²) és 4 − (√x)² csapdája) – 6. Példa: 1/(√(x + 1) − 2) számegyenessel – 7. Kölcsönösen egyértelmű függvény, vízszintes egyenes próbája – 8. Az inverz függvény (nyíldiagram oda-vissza, D és R cseréje, f⁻¹ ≠ 1/f) – 9. A fejtörő: visszafejtés (G), zokni–cipő szabály – 10. Az inverz képlete négy lépésben ((3x − 1)/(x + 2) → (2x + 1)/(3 − x)) – 11. Tükrözés az y = x egyenesre (2x + 1, három pont animáltan átmozog a tükörképébe; metszéspont (−1; −1)) – 12. Az x² inverze: szűkítés (√x és −√x) – 13. Szűkített parabola inverze ((x − 1)² + 2, x ≥ 1 → 1 + √(x − 2)) – 14. Az f(x) = f⁻¹(x) egyenlet (x² − 2, x ≥ 0 → (2; 2); 4/x önmaga inverze) – 15. Most te jössz (√(x − 1) és x² + 1 kompozíciói; (x + 5)/(x − 1) önmaga inverze) – 16. Tipikus hibák – 17. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, erettsegi_8_5_emelt_osszetett_inverz_feladatmegoldas, 20 dia, 02–20 hangfájl, kb. 12 perc, 7 pont)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. máj. emelt I. 1. c) | 3 | h(x) = 2<sup>x − 3</sup> az egyjegyű prímeken: az inverz értelmezési tartománya | {0,5; 1; 4; 16} |
| 2 | Gyakorló feladat | – | f(x) = 2x − 5, g(x) = x² + x: értékek, képletek, (f ∘ g)(x) = 7 | 7 és 0; 2x² + 2x − 5, 4x² − 18x + 20; x = 2 vagy −3 |
| 3 | 2021. máj. emelt II. 7. c) | 4 | inverz a grafikonról: D, R, zérushely, monotonitás | [−2; 5]; [−2; 3]; 1; szig. mon. növekvő |
| 4 | Gyakorló feladat | – | √(x + 3) és 1/(x − 1) kompozícióinak legbővebb értelmezési tartománya | ]−∞; 2/3] ∪ ]1; ∞[; [−3; −2[ ∪ ]−2; ∞[ |
| 5 | Gyakorló feladat | – | (4x − 6)/(x − 1): kölcsönösen egyértelmű, inverz, közös pontok | R = ℝ \ {4}; f⁻¹(x) = (x − 6)/(x − 4); (2; 2), (3; 3) |
| 6 | Gyakorló feladat | – | x² − 6x + 10 a [3; ∞[-en: R, inverz, f(x) = f⁻¹(x) | [1; ∞[; 3 + √(x − 1); x = 5 |
| 7 | Gyakorló feladat | – | h = f ∘ g, f(x) = 3x − 2, g(x) = x³: inverz kétféleképpen, h⁻¹(22) | ∛((x + 2)/3); 2 |
| – | Fejtörő | – | 5 − x és az inverze: hány közös pont? | végtelen sok (önmaga inverze) |
| H | Házi kihívás | – | x² + 4x a [−2; ∞[-en: inverz, f⁻¹(5), közös pontok | −2 + √(x + 4), D = [−4; ∞[; 1; (0; 0) |

Más videóban (csak visszautalás): 2023. máj. emelt II. 8. a) (7 p, f(g(x)) = g(f(x))) – 6.5 E feladatmegoldó.
További gyakorlásra: a feladattérképen az altémához nincs több hivatalos feladat.
