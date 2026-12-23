# Érettségi felkészítő – 6. Egyenletek és egyenlőtlenségek: fejlesztési terv

Állapot: **mind a 30 videó content.js-e, forgatókönyve és csúszkás előnézete kész** (2026-12-23). Hang még nincs. Az altémák diáit és feladatait a 9. pont tartalmazza (az agentek összefoglalói).

## 1. Milyen videók készülnek?

13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (2020–2026, a 2025. októberi sor nincs meg):

| Altéma | Közép | Emelt | Videók |
|---|---|---|---|
| 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok | 10 / 13 | 7 / 13 | tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás |
| 6.2 Egyenletrendszerek | 11 / 13 | 10 / 13 | ugyanígy, 4 videó |
| 6.3 Másodfokú egyenlet, Viète-formulák | 11 / 13 | 12 / 13 | 4 videó |
| 6.4 Másodfokú egyenlőtlenségek | 1 / 13 | 4 / 13 | 4 videó |
| 6.5 Négyzetgyökös és abszolútértékes egyenletek | 2 / 13 | 4 / 13 | 4 videó |
| 6.6 Exponenciális egyenletek | 11 / 13 | 11 / 13 | 4 videó |
| 6.7 Logaritmusos egyenletek | 1 / 13 | 4 / 13 | 4 videó |
| 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok (csak emelt) | – | 8 / 13 | emelt tananyag, emelt feladatmegoldás |

**Összesen: 14 középszintű + 16 emelt szintű videó.**

- A tanár döntése szerint (2026-12-22) minden altéma külön tananyag-, feladatmegoldó, emelt tananyag- és emelt feladatmegoldó videót kap; a tananyag végére nem kerül érettségi feladatsor. Ahol kevés a hivatalos feladat (6.4, 6.5, 6.7 középszinten), saját, érettségi szintű „Gyakorló feladat” egészíti ki (forrás és pont nélkül).
- A 6. témakör a legtöbb pontot érő témakörök egyike: az egyenletmegoldás szinte minden II. részes feladatban előkerül. Ezért a feladatmegoldó videók 7–9 feladatosak, ⭐→⭐⭐⭐.

## 2. Közös felépítés
- **Kamerás bevezető** (Szia! → fejtörő → témalista → kezdjük), a fejtörő válasza a lecke egyik diáján, visszautalással.
- **Visszatérő elem: „Ellenőrzés”** – minden kidolgozott megoldás végén behelyettesítés az EREDETI egyenletbe (egységes zöld sor: `sor('green', '✓', 'Ellenőrzés: x = 3 → bal oldal: 7, jobb oldal: 7 ✓')`). Az érettségin az ellenőrzés pontot ér; a hamis gyököt piros ✗ jelzi.
- **Megoldáshalmaz / válasz** mindig bekeretezve; intervallumnál számegyenes (a `szamegyenes` elem több sávval, lásd CLAUDE.md).
- **Visszautalások:** 5.2 (szorzattá alakítás, teljes négyzet), 5.3 (törtes kifejezés, kikötés), 4.1–4.3 (hatvány- és logaritmus-azonosságok, képletes feladatok: népesség, baktérium – a 4.3 feladatmegoldó már feldolgozta őket), 3.3 (abszolútérték), 1.2 (intervallumok).

## 3. Altémák: tananyag és fejtörő

### 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok
- Fejtörő: Diophantosz sírfelirata (élete 1/6-a gyermekkor, 1/12-e ifjúság, 1/7-e házasság, 5 év múlva fia, aki apja élete felét élte, utána még 4 év) → 84 év.
- Tananyag: mérlegelv (mérleg-ábra), ekvivalens átalakítások, zárójel és mínusz, törtek eltüntetése, azonosság és ellentmondás (0 · x = c), egyenlőtlenség és az irányváltás, megoldáshalmaz számegyenesen, szöveges feladat lefordítása (keverés, munka, mozgás, életkor – táblázatos módszer).
- Emelt tananyag: paraméteres elsőfokú egyenlet (ax = b esetei), törtes elsőfokúra vezető egyenlet kikötéssel, egyenlőtlenség törtes alakban (előjelvizsgálat), összetett szöveges feladatok (közös munka, mozgás egymással szemben/utolérés).

### 6.2 Egyenletrendszerek
- Fejtörő: egy ketrecben fácánok és nyulak vannak, 35 fej és 94 láb → 23 fácán, 12 nyúl.
- Tananyag: a megoldás számpár, grafikus jelentés (két egyenes metszéspontja – saját svg koordináta-rendszer), behelyettesítő módszer, egyenlő együtthatók módszere, különleges esetek (párhuzamos: nincs megoldás; egybeeső: végtelen sok), szöveges feladatok.
- Emelt tananyag: háromismeretlenes lineáris rendszer, nemlineáris (másodfokú) rendszer (egyenes és parabola/kör metszése), szimmetrikus rendszer (x + y, xy), paraméteres rendszer (mikor nincs megoldás).

### 6.3 Másodfokú egyenlet, Viète-formulák
- Fejtörő: egy téglalap kerülete 34 m, átlója 13 m – mekkorák az oldalai? (5 és 12)
- Tananyag: nullára rendezés, a, b, c leolvasása, hiányos egyenletek (kiemelés, gyökvonás – „soha ne ossz x-szel”), megoldóképlet, diszkrimináns és a megoldások száma, gyöktényezős alak, Viète-formulák, szöveges feladatok.
- Emelt tananyag: a megoldóképlet levezetése (teljes négyzet – szóbeli tétel!), másodfokúra visszavezethető egyenletek (x⁴ − 5x² + 4 = 0, új ismeretlen), paraméteres egyenletek (mikor van egy / két / nincs megoldás), Viète-formulákkal gyökök kifejezése (x₁² + x₂², 1/x₁ + 1/x₂).

### 6.4 Másodfokú egyenlőtlenségek
- Fejtörő: egy labdát feldobunk, magassága h(t) = 20t − 5t² méter. Mikor van 15 méternél magasabban? (1 < t < 3)
- Tananyag: a parabolamódszer 4 lépése (nullára rendezés, gyökök, nyílásirány, leolvasás – parabolavázlat saját svg-vel), negatív főegyüttható, D = 0 és D < 0 esetek, megoldáshalmaz intervallummal és számegyenesen, próba egy számmal.
- Emelt tananyag: törtes (hányados alakú) egyenlőtlenség előjeltáblázattal, egyenlőtlenségrendszer (metszet számegyenesen), paraméteres egyenlőtlenség (mikor teljesül minden x-re), értelmezési tartomány gyök alatt másodfokú kifejezéssel.

### 6.5 Négyzetgyökös és abszolútértékes egyenletek
- Fejtörő: x = √(x + 2) – mennyi x? (a négyzetre emelés után −1 és 2 jön ki, de csak a 2 jó: hamis gyök)
- Tananyag: értelmezési tartomány, izolálás, négyzetre emelés (nem ekvivalens!), kötelező ellenőrzés, hamis gyök; |x − a| = b mint távolság a számegyenesen, esetszétválasztás.
- Emelt tananyag: két gyökös tag (kétszeri négyzetre emelés), új ismeretlen gyökös egyenletben, abszolútértékes egyenlet több abszolútértékkel (intervallumokra bontás), abszolútértékes egyenlőtlenség, grafikus megoldás.

### 6.6 Exponenciális egyenletek
- Fejtörő: egy üvegben a baktériumok száma percenként duplázódik, és 60 perc alatt telik meg az üveg. Mikor volt félig? (az 59. percben)
- Tananyag: közös alapra hozás, kitevők egyenlősége, kiemeléses módszer (2ˣ⁺¹ + 2ˣ = 24), megoldás logaritmussal (aˣ = b, számológép, kerekítés), mikor nincs megoldás (2ˣ = −4), szöveges feladatok röviden (a 4.3 feladatmegoldóra visszautalva).
- Emelt tananyag: új ismeretlen (4ˣ − 3 · 2ˣ − 4 = 0), különböző alapok (2ˣ = 3ˣ⁻¹ logaritmussal), exponenciális egyenlőtlenség (az alap 1-nél kisebb: irányváltás), paraméteres.

### 6.7 Logaritmusos egyenletek
- Fejtörő: a citromlé pH-ja 2, a tiszta vízé 7. Hányszor nagyobb a citromlé hidrogénion-koncentrációja? (10⁵ = 100 000-szer)
- Tananyag: kikötés az eredeti egyenletből, definíció szerinti átírás (log₂ x = 5), azonos alapú logaritmusok egyenlősége, azonosságok használata (lg x + lg(x − 3) = 1), hamis gyök kiszűrése.
- Emelt tananyag: új ismeretlen (lg² x − 3 lg x + 2 = 0), alapcsere, különböző alapú logaritmusok, logaritmusos egyenlőtlenség (alap < 1: irányváltás), logaritmus a kitevőben.

### 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok (csak emelt)
- Fejtörő: 40 méter kerítéssel mekkora a legnagyobb téglalap alakú terület? (10 × 10 m, 100 m²)
- Emelt tananyag: a négy nevezetes közép és sorrendjük (H ≤ G ≤ A ≤ Q), a számtani–mértani egyenlőtlenség algebrai és geometriai (Thalész-kör, magasságtétel – saját svg) bizonyítása – szóbeli tétel; az egyenlőség feltétele; szélsőérték-keresés (x + 1/x ≥ 2) és a klasszikus csapda; paraméteres egyenletek vizsgálata.

## 4. Mappák és nevek
```
oktato_videok/erettsegi/06_egyenletek_egyenlotlensegek/
  01_elsofoku_egyenletek/       tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/
  02_egyenletrendszerek/        (ugyanígy)
  03_masodfoku_egyenlet/
  04_masodfoku_egyenlotlenseg/
  05_gyokos_abszolut_egyenletek/
  06_exponencialis_egyenletek/
  07_logaritmusos_egyenletek/
  08_kozepek_parameter/         emelt_tananyag/ emelt_feladatmegoldas/
```
Azonosítók: `erettsegi_6_N_<nev>`, `erettsegi_6_N_<nev>_feladatmegoldas`, `erettsegi_6_N_emelt_<nev>`, `erettsegi_6_N_emelt_<nev>_feladatmegoldas`. Kurzus: `'Érettségi · 6. Egyenletek és egyenlőtlenségek'`, emelt: `'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek'`.
Weboldal-kulcsok: `e-elsofoku-egyenletek`, `e-egyenletrendszerek`, `e-masodfoku-egyenlet`, `e-masodfoku-egyenlotlenseg`, `e-gyokos-abszolut-egyenletek`, `e-exponencialis-egyenletek`, `e-logaritmusos-egyenletek`, `e-kozepertekek-parameter`.

## 5. Feladatválasztás
- A hivatalos feladatok a feladattérkép szerint (`ohTaskMap.json`, az altéma kulcsa a `p[].st` listában). A sok feladatú altémáknál (6.1, 6.2, 6.3, 6.6) a feladatmegoldó videóba a legjellemzőbb 7–9 kerül (különböző típusok, I. és II. rész vegyesen), a többi a tervbe „további gyakorlásra” listaként.
- Ami más témakör videójában már szerepelt (pl. 2021. máj. 13. a), 2022. okt. 13. b), 2020. máj. 13. a) az 5.2 és 5.3 videókban; a 4.3 képletes feladatai), arra csak visszautalás.
- Az egyenletes feladat sokszor egy nagyobb feladat része (pl. függvény, sorozat, geometria): ilyenkor a kártyán csak az egyenletes rész, a szövegkörnyezet egy mondatban.

## 6. Motor
Új motorelem nem kell. Parabolavázlat, koordináta-rendszer, mérleg, előjeltáblázat: saját svg a content.js-ben (`A.svg`, `A.huz`, `A.tx`, `A.resz`, `{ t: 'abra' }`). Számegyenes: a meglévő `szamegyenes` elem.

## 7. Sorrend
1. ☑ Terv (2026-12-22).
2. ☑ 6.1–6.8: 30 videó (2026-12-23).
3. ☐ Hangfelvétel, végleges videók.

## 9. Feladattáblázatok (az agentek töltik ki)

### 6.1 Elsőfokú egyenletek, egyenlőtlenségek, szöveges feladatok

**Tananyag** (`tananyag/`, 17 dia, kb. 13 perc; fejtörő: Diophantosz sírfelirata → 84 év)
1. kamerás bevezető · 2. Hol jön elő az érettségin? (az „Ellenőrzés” sor bemutatása) · 3. Egyenlet, gyök, alaphalmaz, megoldáshalmaz (2x = 5 ℝ-en és ℤ-n) · 4. Mérlegelv: saját svg mérleg (2x + 3 = 11, a golyók lépésenként tűnnek el) · 5. Ekvivalens átalakítások, a biztos sorrend, melyik oldalra gyűjtsd az x-et · 6. Zárójel és mínuszjel: 4(x − 3) − 2(3 − x) = 3x + 3 → 7 · 7. Törtek eltüntetése: (2x − 1)/3 − (x + 2)/2 = 1 → 14; tizedes törtek · 8. Azonosság (M = ℝ) és ellentmondás (M = ∅) · 9. Most te jössz! (6; 5; ∅) · 10. Egyenlőtlenség, irányváltás: 3(2 − x) ≥ x + 14 → x ≤ −2, próbaszámmal · 11. Megoldáshalmaz számegyenesen (két sáv), intervallum, kettős egyenlőtlenség −5 < 3x + 1 ≤ 10 → ]−2; 3] · 12. A szöveges feladat receptje + életkor táblázattal (k = 3) · 13. Mozgás: út–sebesség–idő táblázat, utolérés (11 órakor, 54 km) · 14. Keverés táblázattal (450 g), közös munka (2 óra) · 15. A fejtörő (84) · 16. Tipikus hibák · 17. Összefoglalás, utalás a feladatmegoldóra.

**Feladatmegoldás** (`feladatmegoldas/`, 23 dia, kb. 11 perc; fejtörő: egy tégla 1 kg meg fél tégla → 2 kg, a 6. feladat után). Feladatonként kártya-dia + megoldás-dia.

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2024. május, II. rész 13. a) | 4 | 18(7x + 96) + 19(5x − 56) = 1990 | x = 6 |
| 2 ⭐ | 2026. október, II. rész 13. a) | 5 | (3x + 4)/5 − (x + 5)/6 = 3 | x = 7 |
| 3 ⭐⭐ | 2024. október, II. rész 13. a) | 5 | (x + 3)/4 + (x + 1)/5 = −x/2 | x = −1 |
| 4 ⭐ | 2021. október, II. rész 13. b) | 2 | taxi: 700 + 300x = 2275 | 5,25 km |
| 5 ⭐ | 2023. október, I. rész 7. | 2 | 10 piros golyó, P(piros) = 2/3 | 5 zöld |
| 6 ⭐⭐ | 2020. október, II. rész 13. a) | 5 | gondolt szám | 12 |
| 7 ⭐⭐ | 2023. október, II. rész 16. a) | 4 | jegyek 3, 3, 4 + ötösök, átlag 4,5 | 7 ötös |
| 8 ⭐⭐ | 2020. május, II. rész 18. c) | 4 | közös munka, 20 és 30 óra | 12 óra |
| 9 ⭐⭐⭐ | 2023. október, II. rész 17. c) | 4 | bérlet (2140 Ft) vagy jegy (266 Ft): egyenlőtlenség | 9-szer |
| 🏠 | Gyakorló feladat | – | 400 g 25%-os sóoldat + víz → 20% | 100 g (a videóban csak tipp) |

Összesen 35 pont. A videó 21. diája „további gyakorlásként” felsorolja (eredménnyel) a két fel nem használt törtes egyenletet.

Fel nem használt hivatalos feladatok, további gyakorlásra:
- 2022. október, II. rész 13. a) (4 pont): x/2 + (x − 1)/3 = 8 → x = 10 (a videó 21. diáján eredménnyel)
- 2025. május, II. rész 13. a) (5 pont): (x + 8)/20 + (x − 5)/25 = 2 → x = 20 (a videó 21. diáján eredménnyel)
- Más videóban már szerepel: 2020. május 13. a) (5.3), 2022. október 13. b) (5.2), 2022. május I. rész 3. (3.3), 2021. október 18. a) és 2025. május 16. c) (1.1), 2024. május 13. b) (3.1), 2024. október 13. b), c) (4.3).

**Emelt tananyag** (`emelt_tananyag/`, 15 dia, kb. 10 perc; fejtörő: kerékpáros a hegyre fel 12, le 36 km/h → az átlagsebesség 18 km/h, nem 24; az 5.1 E tananyag 60/40-es példáját nem ismétli)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Paraméteres egyenlet: p(x − 1) = 2x + 3 → (p − 2)x = p + 3, esetszétválasztás, az A · x = B három esete · 4. Mikor egész a megoldás? (k − 2)x = 6 → k ∈ {3; 4; 5; 8} · 5. Paraméteres egyenlőtlenség három esete: (a − 1)x < 2(a − 1) · 6. x a nevezőben: kikötés; (x + 1)/(x − 2) = 3 → 3,5; hamis gyök: 2x/(x − 3) = 6/(x − 3) + 1 → M = ∅ (piros ✗) · 7. Törtes egyenlőtlenség: (2x + 1)/(x − 1) > 1 → (x + 2)/(x − 1) > 0, előjeltáblázat · 8. A megoldás számegyenesen: ]−∞; −2[ ∪ ]1; +∞[, miért rossz a szorzás · 9. Szakaszos munka táblázattal (A 10 óra, B 15 óra, előbb A 2 órát → 6 óra 48 perc) · 10. Átlagsebesség = a fejtörő (18 km/h; a képletet az 5.1 E már levezette, itt az egyenlet felírása a hangsúly; harmonikus közép, utalás a 6.8-ra) · 11. Egyenlőtlenség a szövegben: túrázó, s/3 + s/6 ≤ 5 → 0 < s ≤ 10 km · 12. Kerekítés iránya: könyvkiadás, n > 346,15 → 347 · 13. Most te jössz! (3 − x)/(x + 4) ≥ 0 → ]−4; 3] · 14. Tipikus hibák · 15. Összefoglalás.

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 19 dia, kb. 11 perc; fejtörő: a csiga a 10 m-es kútban, nappal +3, éjjel −2 m → a 8. napon ér ki, egyenlőtlenséggel, a 2. feladat után)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2022. május, emelt 7. a) | 3 | lisztkeverés 5 : 4 arányban | 300 g búzaliszt |
| 2 ⭐ | 2023. október, emelt 3. c) | 3 | átlag 6,3 → a 11. értékelés tizedével csökken | 3-as |
| 3 ⭐⭐ | 2025. május, emelt 7. a) | 4 | doboz anyagköltsége: 144 + 72m ≤ 300 | m ≤ 13/6 dm ≈ 2,17 dm |
| 4 ⭐⭐ | 2024. október, emelt 2. c) | 4 | Newton-féle lehűlés, a szoba hőmérséklete (H-ra elsőfokú) | H ≈ 26,2 °C |
| 5 ⭐⭐⭐ | 2021. október, emelt 2. b) | 6 | fedélzeti számítógép, (20 + x)/3 = (25 − x)/2 | 7 l/100 km |
| 6 ⭐⭐⭐ | 2024. május, emelt 6. b) | 9 | két kör futás, átlagsebesség 12 km/h (másodfokúra vezet) | 14 km/h és 10,5 km/h |
| 7 ⭐⭐⭐ | Gyakorló feladat | – | a²x − 2 = 4x + a: mikor van pontosan egy pozitív megoldás? | a > 2 |
| 🏠 | Gyakorló feladat | – | (m − 1)x > m + 1 minden x > 2-re | m ≥ 3 (a videóban csak tipp) |

Összesen 29 pont (hivatalos).

Fel nem használt hivatalos feladatok, további gyakorlásra:
- 2020. október, emelt 3. a) (6 pont): érmék és dobozok – a feladattérképben elsősorban másodfokú egyenlet (6.3), ezért ott a helye.
- 2024. október, emelt 1. c) (4 pont): közepek – elsősorban 6.8.

### 6.2 Egyenletrendszerek

**Tananyag** (`tananyag/`, `erettsegi_6_2_egyenletrendszerek`, 17 dia, kb. 14 perc) – fejtörő: 35 fej, 94 láb → 23 fácán, 12 nyúl (14. dia)
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. A megoldás számpár (próba: (6; 3) ✓, (7; 2) ✗, (3; 6) ✗) · 4. Két egyenes metszéspontja (saját koordináta-rendszer, az egyenesek egymás után rajzolódnak, M(2; 3)) · 5. Hány megoldás lehet? (metsző / párhuzamos / egybeeső, három kis koordináta-rendszer) · 6. Behelyettesítő módszer (4x + y = 11, 3x − 2y = 0 → (2; 3)) · 7. Ahol elcsúszik a behelyettesítés (ugyanabba visszaírás, zárójel) · 8. Egyenlő együtthatók (a két egyenlet egymás alatt, a kieső tagok pirosak és áthúzva, 3x + 4y = 18, 5x − 2y = 4 → (2; 3)) · 9. Ha mindkét egyenletet szorozni kell (2x + 3y = 12, 5x − 4y = 7 → (3; 2)), melyik módszer mikor · 10. Ha mindkét ismeretlen kiesik (0 = 2: nincs megoldás; 0 = 0: végtelen sok, (x; 4 − x)) · 11. Most te jössz! – 1. ((2; 4), (5; −4)) · 12. Törtes és zárójeles rendszer (→ (6; 3)), tizedes tört · 13. Szöveges feladat (mozijegyek: 18 diákjegy) · 14. A videó eleji fejtörő · 15. Tipikus hibák · 16. Most te jössz! – 2. (kétjegyű szám: 47) · 17. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, `erettsegi_6_2_egyenletrendszerek_feladatmegoldas`, 18 dia, kb. 13–14 perc) – fejtörő: tolltartó + toll = 1100 Ft, a tolltartó 1000 Ft-tal drágább → a toll 50 Ft (az 5. dián)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. május · II. rész, 13. b) | 6 | 2x + y = 7, 3x − 7y = 36 | (5; −3) |
| 2 | 2022. május · II. rész, 13. b) | 6 | x + y = 1, 0,7x + 0,2y = x | (0,4; 0,6) |
| 3 | 2024. május · II. rész, 15. a) | 6 | almalé és baracklé (3a + 5b = 1010, 5a + 3b = 990; összeadás és kivonás) | 120 Ft, 130 Ft |
| 4 | 2021. október · II. rész, 13. d) | 5 | taxi: alapdíj és kilométerdíj | 550 Ft, 350 Ft/km |
| 5 | 2026. május · II. rész, 13. b) | 6 | két pozitív szám, összegük 15 | 2,5 és 12,5 |
| 6 | 2022. október · II. rész, 17. b) | 6 | nők és férfiak aránya 3 : 2 → 4 : 3 | 27 nő, 18 férfi |
| 7 | 2023. május · II. rész, 18. d) | 7 | két telek kerítése (saját ábra a két elrendezésről) | a = 14 m, b = 50 m, 700 m² |
| 8 | 2023. október · II. rész, 17. d) | 8 | mérsékelt menetjegyek és pótjegy | 2200 Ft, 175 Ft |
| 🏠 | 2024. október · II. rész, 16. a) | 6 | kristálycukor és barna cukor (házi kihívás) | 385 Ft/kg, 1060 Ft/kg |

További gyakorlásra (középszint, fel nem használt): 2020. május 15. c) (5 p, dolgozók létszáma: idén 208 nő, 52 férfi), 2020. október 13. b) (5 p, számtani sorozat két tagjából: a₁ = 4,5, d = 1,5 – a sorozatos témakörhöz is jó), 2020. október 17. d) (9 p, paralelogramma koordinátákkal), 2021. május 17. a) (5 p, lineáris függvény két értékből: m = 250, b = −50).

**Emelt tananyag** (`emelt_tananyag/`, `erettsegi_6_2_emelt_egyenletrendszerek`, 14 dia, kb. 12 perc) – fejtörő: Cardano feladata, x + y = 10, xy = 40 → nincs valós megoldás (D = −60), a 7. dián
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Egyenes és parabola (ábra: y = x², y = x + 2 → (2; 4), (−1; 1)) · 4. Hány közös pont? A diszkrimináns dönt (ábra: y = x² és y = 2x + 3 / 2x − 1 / 2x − 4) · 5. Egyenes és kör – és a hamis pár (ábra: x² + y² = 25, x − y = 1 → (4; 3), (−3; −4); a (4; −3) hamis pár ✗) · 6. Szimmetrikus rendszer, Viète (x + y = 7, xy = 12) · 7. A videó eleji fejtörő · 8. Ha x² + y² szerepel (x² + y² = 20, xy = 8 → 4 megoldás) · 9. Háromismeretlenes rendszer (→ (1; 2; 3)) · 10. Parabola három pontból (f(x) = x² − 2x + 3) · 11. Paraméteres rendszer, determináns (px + 4y = 3, 3x + 2y = 1: p = 6 → nincs megoldás; ellenpélda végtelen sokra) · 12. Most te jössz! ((3; 6), (−1; −2); (5; 3), (−3; −5)) · 13. Tipikus hibák · 14. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, `erettsegi_6_2_emelt_egyenletrendszerek_feladatmegoldas`, 19 dia, kb. 13–14 perc) – fejtörő: a teli hordó 35 kg, a félig teli 20 kg → az üres hordó 5 kg (a 6. dián)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2022. október · 9. a) | 5 | kék és zöld sorsjegyek | 800 Ft, 900 Ft |
| 2 | 2021. május · 3. a) | 6 | részvénycsere | 9 db 6600 Ft-os, 15 db 4800 Ft-os |
| 3 | 2020. október · 2. a) | 7 | átlagéletkor, létszám, 1,5-szer annyi nő | 30 fő: 12 férfi, 18 nő |
| 4 | 2020. május · 8. a) | 7 | felcserélt áfakulcsok (nettó árakkal, összeadás–kivonás) | ételek 5720 Ft, italok 1950 Ft |
| 5 | 2023. október · 4. b) | 6 | g(x) = px² + qx + r, g(1) = 1, g′(1) = 2, g″(1) = 4 | p = 2, q = −2, r = 1 |
| 6 | 2025. május · 1. a) | 7 | három pár cipő (3 ismeretlen) | 10 000, 15 000, 20 000 Ft |
| 7 | 2022. május · 5. a) | 8 | három palacsinta (3 ismeretlen) | 270, 210, 240 Ft |
| 8 | Gyakorló feladat | – | y = x² + 1, y = mx: mikor 2, 1, 0 megoldás? | \|m\| > 2: 2; m = ±2: 1 ((1; 2), (−1; 2)); \|m\| < 2: 0 |
| 🏠 | Gyakorló feladat | – | mely b-re érinti az y = x + b egyenes az x² + y² = 8 kört? | b = ±4; (−2; 2), (2; −2) |

További gyakorlásra (emelt, fel nem használt): 2021. május 7. b) (8 p, parabola két pontból és érintőből – deriválás), 2022. október 5. b) (9 p, közepek – a 6.8-hoz), 2026. május 1. b) (8 p, piaci vásárlás – a 6.3-hoz), 2026. május 5. c) (7 p, közepekből két szám), 2026. május 7. c) (8 p, harmadfokú függvény paraméterei), 2026. május 8. d) (5 p, szerencsekerék valószínűségei), 2026. október 6. d) (6 p, két szám a közepekből – a 6.8-hoz). A 2023. május 7. c) (szitaformula) már az 1.1 emelt feladatmegoldóban szerepel.

### 6.3 Másodfokú egyenlet, Viète-formulák

**Tananyag** (`tananyag/`, 17 dia, kb. 13 perc) – fejtörő: téglalap, K = 34 m, átló 13 m → 5 m és 12 m (13. dia).
2. Hol jön elő az érettségin? · 3. Általános alak, nullára rendezés, a, b, c előjellel, egyszerűsítés · 4. Hiányos: c = 0, kiemelés (x² = 5x, „soha ne ossz x-szel”) · 5. Hiányos: b = 0, gyökvonás ±, x² = −4 nincs megoldás · 6. Megoldóképlet (2x² − 5x = 3 → 3; −0,5) · 7. Előjelcsapdák (−b, b², −4ac; −x² + 2x + 8 = 0) · 8. Diszkrimináns három esete parabolavázlattal (saját svg) · 9. Pontosan egy megoldás (x² − 6x + c = 0 → c = 9) · 10. Gyöktényezős alak, tört egyszerűsítése · 11. Viète-formulák, ellenőrzés konkrét egyenleten, fejben (x² − 7x + 12) · 12. Egyenlet a gyökökből · 13. Most te jössz! (3 rövid egyenlet) · 14. Fejtörő: téglalap · 15. Szöveges: kisbusz (x² + 2x − 80 = 0 → 8 fő, 12 000 Ft; −10 kizárva) · 16. Tipikus hibák · 17. Összefoglalás.

**Feladatmegoldás** (`feladatmegoldas/`, 20 dia, kb. 11 perc) – fejtörő: x² = x + 6 → 3 vagy −2 (a 3. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2022. május, II. 13. a) | 5 | (x − 5)² + 7 = 2x | 8; 4 |
| 2 ⭐ | 2023. október, II. 13. b) | 4 | f(x) = (x − 3)² + 2, mely számokhoz rendeli a 6-ot? | 1; 5 |
| 3 ⭐⭐ | 2026. május, II. 13. a) | 5 | (x + 3)² + 2(x + 3) = 80 (új ismeretlen) | 5; −13 |
| 4 ⭐⭐ | Gyakorló feladat | – | x² + bx − 12 = 0, egyik gyök 4 (Viète) | b = −1, másik gyök −3 |
| 5 ⭐⭐ | 2024. május, II. 14. c) | 5 | sokszög, 2015 átló | 65 oldalú (−62 nem) |
| 6 ⭐⭐ | 2025. május, II. 13. b) | 6 | téglalap, egyik oldal 48 cm-rel hosszabb, T = 2025 cm² | K = 204 cm (27 és 75 cm) |
| 7 ⭐⭐⭐ | 2020. október, II. 15. b) | 5 | klímamodell, 15,42 °C | 1988 (x = 88; −25 nem) |
| 8 ⭐⭐⭐ | 2026. október, II. 17. c) | 6 | számtani sorozat összege eléri az 500 ezret | a 13. hónapban (n ≈ 12,7) |
| 🏠 | 2026. május, II. 15. b) | 4 | f(x) = (x − 1)² − 4 zérushelyei | −1; 3 |

**Emelt tananyag** (`emelt_tananyag/`, 15 dia, kb. 11 perc) – fejtörő: x² − 10x + 1 = 0, x₁² + x₂² = ? → 98 (7. dia).
2. Mit kérnek emelt szinten? · 3–4. A megoldóképlet levezetése teljes négyzettel (szóbeli tétel; √(4a²) = 2|a| és a ±), példa: 2x² + 8x − 10 = 0 → 1; −5 · 5. Viète-formulák bizonyítása két módszerrel + megfordítás · 6. Szimmetrikus kifejezések (S² − 2P, S/P, S² − 4P, S³ − 3PS) · 7. Fejtörő · 8. Bikvadratikus: x⁴ − 5x² + 4 = 0 → ±1, ±2; x⁴ − 3x² − 4 = 0 → ±2 · 9. Ismétlődő kifejezés: (x² − 2x)² − 2(x² − 2x) − 3 = 0 → −1; 1; 3 · 10. Reciprok: (x + 1/x)² − 5(x + 1/x) + 6 = 0 → 1; (3 ± √5)/2 · 11. Paraméter, a(p) = 0 eset: (p − 1)x² + 2px + p + 2 = 0 → p = 1 vagy 2 · 12. Gyökök előjele: feltételrendszerek · 13. Példa: x² − 2(m − 1)x + m² − 3 = 0 két különböző pozitív gyök → √3 < m < 2 (számegyenes, saját svg) · 14. Tipikus hibák · 15. Összefoglalás.

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 18 dia, kb. 11 perc) – fejtörő: két valós szám összege 10, szorzata 26 → nincs ilyen (D = −4).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐⭐ | 2020. május, emelt I. 4. a) | 3 | x² − (4p + 1)x + 2p = 0: mindig két különböző valós gyök | D = 16p² + 1 > 0 |
| 2 ⭐⭐ | 2020. május, emelt I. 4. b) | 4 | egyik gyök 3, a másik? | p = 0,6; a másik gyök 0,4 |
| 3 ⭐⭐⭐ | 2020. május, emelt I. 4. c) | 6 | a gyökök négyzetösszege 7 | p = 0,5 vagy −0,75 |
| 4 ⭐⭐ | 2020. október, emelt I. 1. a) | 4 | f(x) = 900 − 0,25(x − 60)² zérushelye ]0; 130[-on | 120 (a 0 nem) |
| 5 ⭐⭐⭐ | 2020. október, emelt I. 3. a) | 6 | érmék és dobozok, 6 doboz | 8 vagy 9 érme |
| 6 ⭐⭐⭐ | 2026. május, emelt I. 1. b) | 8 | alma és mandarin (törtes) | 3,5 kg alma, 6 peták/kg (3/7 nem) |
| 7 ⭐⭐⭐ | 2024. október, emelt I. 4. a) | 6 | b = a + 4, c = a + 8, legnagyobb szög 120° | 6, 10, 14 cm |
| 8 ⭐⭐⭐ | 2025. május, emelt II. 5. a) | 9 | 510 tanuló, p% és (p + 3)% kitűnő | 260 fiú, 250 lány (p = 5) |
| 🏠 | 2026. október, emelt II. 9. d) | 5 | h(x) = ax² + 6x + c, két zérushely, minimum −3/2-ben | a = 2, c ∈ {1; 2; 3; 4} |

**Már más videóban (csak visszautalás):** közép 2021. máj. 13. a), 2022. okt. 13. b) (5.2 FM), 2020. máj. 13. a) (5.3 FM); emelt 2023. máj. 4. b) (4.1 E FM), 2024. máj. 5. c) (2.2 E FM), 2024. máj. 9. a) (2.4 E FM), 2024. máj. 6. b) (6.1 E FM).

**További gyakorlásra (fel nem használt hivatalos feladatok):**
- Közép: 2023. máj. 13. b) ((x + 3)² − 2,25 zérushelyei), 2024. okt. 14. b) ((x − 3)² − 4 zérushelyei), 2026. okt. 13. b) (gyökös egyenlet, a 6.5-höz is tartozik).
- Emelt: 2021. máj. 5. a) (6.8), 2021. okt. 1. a) (exponenciális), 2021. okt. 5. c) (sorozat), 2022. máj. 1. a) (exponenciális), 2022. máj. 2. a) (sorozat), 2022. okt. 2. b) (logaritmusos), 2024. máj. 3. c) (valószínűség), 2024. okt. 3. a) (trigonometrikus, gyökös), 2025. máj. 1. b) (sorozat), 2026. máj. 5. b) (sorozat, gyökös).

### 6.4 Másodfokú egyenlőtlenségek

Saját ábrák: `04_masodfoku_egyenlotlenseg/abrak64.js` – `parabola()` (parabolavázlat: a görbe rajzolódik, a gyökök, a tengely fölötti rész zölden, az alatti pirosan, + / − jelek, szaggatott szintvonal) és `elojel()` (előjeltáblázat: a jelek oszloponként jelennek meg, az eredménysor cellái kiemelhetők). Az engine nem változott.

**Tananyag** (`tananyag/`, 16 dia, kb. 14 perc) – fejtörő: a labda h(t) = 20t − 5t² > 15 → 1 < t < 3 (13. dia)
2. Hol jön elő az érettségin? · 3. Miért nem elég „kifejezni” x-et? (x² < 9 csapda, definíció) · 4. A parabola megmutatja az előjelet (x² − x − 6) · 5. A parabolamódszer 4 lépése + próba egy számmal · 6. 1. példa: x² − 2x − 8 ≤ 0 → [−2; 4] · 7. Intervallummal és számegyenesen (≤ 0 / > 0, unió, „vagy”) · 8. Negatív főegyüttható: −x² + x + 6 ≥ 0 (A: ·(−1), B: lefelé nyíló parabola) · 9. Ne ossz x-szel! x² ≥ 5x → x ≤ 0 vagy x ≥ 5; hiányos alakok · 10. Most te jössz! – 1. (x² + x − 12 < 0; −x² + 4x ≥ 0; 3x² − 27 > 0) · 11. Kettős gyök (x − 3)²: a négy reláció · 12. D < 0: ℝ vagy ∅ · 13. A fejtörő: a labda (grafikon a 15 m-es szinttel) · 14. Értelmezési tartomány: √(x² − 3x − 10), lg-nél szigorú jel · 15. Tipikus hibák · 16. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 14 dia, kb. 14–15 perc) – fejtörő: x² < 3x → 0 < x < 3 (9. dia)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | Gyakorló feladat | – | x² − 7x + 10 ≤ 0 | [2; 5] |
| 2 ⭐ | Gyakorló feladat | – | −x² − 2x + 15 > 0, intervallummal | ]−5; 3[ |
| 3 ⭐⭐ | 2023. október · II. rész, 13. d) | 4 | x² − 6x + 11 ≤ 3 az egész számok halmazán (két megoldási út: parabola, teljes négyzet) | 2; 3; 4 |
| 4 ⭐⭐ | Gyakorló feladat | – | 2x² − 5x − 12 < 0: hány egész megoldás? | ]−1,5; 4[ → 5 egész |
| 5 ⭐⭐ | Gyakorló feladat | – | √(12 + x − x²) értelmezési tartománya | [−3; 4] |
| 6 ⭐⭐ | Gyakorló feladat | – | x² + 10x + 25 > 0; 2x² − 4x + 5 ≤ 0; −x² + 6x − 9 ≥ 0 | ℝ \ {−5}; ∅; {3} |
| 7 ⭐⭐⭐ | Gyakorló feladat | – | téglalap: egyik oldal 3 cm-rel hosszabb, T ≥ 28 cm², K ≤ 30 cm | 4 cm ≤ x ≤ 6 cm |
| 8 ⭐⭐⭐ | Gyakorló feladat | – | cukrászda: N(x) = −x² + 14x − 40 (ezer Ft); a) N > 0, b) N ≥ 8 | a) 5–9 torta, b) 6, 7, 8 torta |
| 🏠 | Gyakorló feladat | – | (x − 1)(x + 2) ≤ 4, egész megoldások | [−3; 2]; −3, −2, −1, 0, 1, 2 |

**Emelt tananyag** (`emelt_tananyag/`, 15 dia, kb. 13–14 perc) – fejtörő: mely számok nagyobbak a reciprokuknál? → −1 < x < 0 vagy x > 1 (9. dia)
2. Hol jön elő emelt szinten? · 3. Miért tilos beszorozni a nevezővel? (3/x > 1 → 0 < x < 3) · 4. A módszer 4 lépése (kikötés, közös nevező, tényezők, előjeltáblázat) · 5. 1. példa: (2x − 1)/(x + 2) ≥ 1 → (x − 3)/(x + 2) ≥ 0 · 6. Előjeltáblázat → ]−∞; −2[ ∪ [3; +∞[ · 7. 2. példa: (x² − x − 6)/(x − 1) < 0, háromsoros táblázat → x < −2 vagy 1 < x < 3 · 8. Páros kitevő: (x − 2)²(x + 1) ≤ 0 → ]−∞; −1] ∪ {2} · 9. A fejtörő (előjeltáblázat) · 10. Egyenlőtlenségrendszer: x² − x − 12 ≤ 0 és x² − 4 > 0 → [−3; −2[ ∪ ]2; 4] (metszet számegyenesen) · 11. Most te jössz! ((x + 1)/(3 − x) ≥ 0 → [−1; 3[; 2 < x² − x ≤ 6 → [−2; −1[ ∪ ]2; 3]) · 12. Minden x-re pozitív: x² − 2mx + m + 6 > 0 → −2 < m < 3 · 13. A csapda, a = 0: mx² + 4x + m − 3 < 0 minden x-re → m < −1 · 14. Tipikus hibák · 15. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 16 dia, kb. 14–15 perc) – fejtörő: x⁴ < x² → ]−1; 0[ ∪ ]0; 1[ (8. dia)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | Gyakorló feladat | – | (3x + 2)/(x − 1) < 2 | ]−4; 1[ |
| 2 ⭐⭐ | 2026. május · 1. a) | 6 | x² − 2x − 15 ≤ (x − 2)² és 2x² − 9x − 18 ≥ 0 | ]−∞; −1,5] ∪ [6; 9,5] |
| 3 ⭐⭐ | 2022. május · 7. b) | 4 | n(x) = 0,8x²(x − 3)(1,5 − x), 0 < x < 5: csak 1,5 < x < 3 esetén nyereséges | bizonyítás (előjelvizsgálat) |
| 4 ⭐⭐ | 2023. október · 8. b) | 3 | P(E₀) = 1 − 2p + p² ≤ 0,01 | 0,9 ≤ p < 1 |
| 5 ⭐⭐⭐ | Gyakorló feladat | – | (x² − 6x + 9)/(x² − x − 2) ≤ 0 | ]−1; 2[ ∪ {3} |
| 6 ⭐⭐⭐ | Gyakorló feladat | – | (p − 3)x² + 2(p − 3)x + 2 > 0 minden x-re (a p = 3 eset is jó) | [3; 5[ |
| 7 ⭐⭐⭐ | 2021. október · 6. a) | 9 | egyiptomi területképlet: alap 18 cm, a hiba 25%-nál kisebb | a szár > 15 cm |
| 🏠 | Gyakorló feladat | – | mx² − 4x + m = 0-nak két különböző valós gyöke van | −2 < m < 2, m ≠ 0 |

Fel nem használt hivatalos feladat, további gyakorlásra: 2021. október (emelt) 1. b), c) – f(x) = x² − 9x + 14, „ha x > 7, akkor f(x) > 0” és a megfordítása (már szerepel az 1.3 emelt feladatmegoldó videóban; a 6.4 emelt feladatmegoldó záró diája visszautal rá). Középszinten a feladattérkép csak egy feladatot rendel az altémához (2023. október 13. d)), ez benne van.

### 6.5 Négyzetgyökös és abszolútértékes egyenletek

Közös saját ábra: `05_gyokos_abszolut_egyenletek/abrak65.js` (`koord`: koordináta-rendszer függvénygrafikonokkal, szaggatott „hamis” ággal és pontokkal).

**Tananyag** (`tananyag/`, 17 dia, kb. 11 perc) – fejtörő: x = √(x + 2) → 2 (a −1 hamis gyök)
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Mit tud a négyzetgyök? (√(x + 4) = −2 → ∅) · 4. A 4 lépés: √(3x + 1) = 5 → 8 · 5. Először izolálj: 2√(x − 3) + 1 = 9 → 19 · 6. A fejtörő: x = √(x + 2) → 2 (−1 ✗) · 7. Honnan jön a hamis gyök? (grafikon: y = √(x + 2), y = x, a szaggatott alsó ág) · 8. A második kikötés, A² = B² ⟺ A = ±B · 9. √(x + 5) = x − 1 → 4 (−1 ✗) · 10. Nem mindig van hamis gyök: √(6x − 8) = x → 2; 4 · 11. Most te jössz! (√(2x − 1) = 3 → 5; √(x + 4) = −2 → ∅; √(x + 1) = x − 5 → 8) · 12. Abszolútérték = távolság (számegyenes, |x − 1| = 4 → −3; 5) · 13. Az |x − a| = b három esete, |x + 5| = 2 → −7; −3 · 14. Izolálás: 2|3x − 1| + 4 = 14 → 2; −4/3 · 15. A híd: √(x² + 8x + 16) = 5 → 1; −9 · 16. Tipikus hibák · 17. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 21 dia, kb. 9 perc + megállások) – fejtörő: x − √x = 6 → 9 (az 5. feladatban)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2021. május, I. rész 10. | 2 | \|x − 4\| = 1 | 3; 5 |
| 2 ⭐ | Gyakorló feladat | – | √(3x − 5) + 2 = 6 | 7 |
| 3 ⭐ | Gyakorló feladat | – | a) \|3x − 6\| = 9; b) \|x + 7\| + 4 = 1 | a) 5; −1; b) nincs megoldás |
| 4 ⭐⭐ | 2026. október, II. A rész 13. b) | 7 | √(2x + 7) = x − 4 | 9 (az 1 hamis gyök) |
| 5 ⭐⭐ | Gyakorló feladat | – | melyik pozitív szám 6-tal nagyobb a gyökénél? x − √x = 6 | 9 (a 4 hamis) |
| 6 ⭐⭐ | Gyakorló feladat | – | √(x² + 6x + 9) + 2 = 7 | 2; −8 |
| 7 ⭐⭐ | Gyakorló feladat | – | f(x) = √(x + 3) és g(x) = x + 1 metszéspontja (grafikonnal) | (1; 2) (az x = −2 hamis) |
| 8 ⭐⭐⭐ | Gyakorló feladat | – | √(x + 5) · √(x − 3) = 3 (értelmezési tartomány csapda) | 4 (a −6 nem értelmezhető) |
| 🏠 | Gyakorló feladat | – | √(x + 1) + x = 11 | 8 (a 15 hamis) |

**Emelt tananyag** (`emelt_tananyag/`, 14 dia, kb. 11 perc) – fejtörő: √(3x + 1) − √(x + 4) = 1 → 5 (a 0 hamis gyök)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Ekvivalens átalakítás egy intervallumon: √(10 − x) = x − 4 → 6 · 4–5. Két gyökös tag, kétszeri négyzetre emelés: a fejtörő · 6. Új ismeretlen: x² + x + √(x² + x + 3) = 9 → 2; −3 · 7. Esetszétválasztás: |x + 1| = 3x − 5 → 3 · 8. Gyorsabb út (jobb oldal ≥ 0) és a grafikus kép (V és egyenes, a bal szár szaggatott meghosszabbítása) · 9. |A| = |B|: |2x − 3| = |x + 6| → 9; −1 · 10. Intervallumokra bontás táblázattal: |2x − 4| − |x + 1| = 2 → 1/3; 7 · 11. Abszolútértékes egyenlőtlenség: |x − 2| < 2x + 1 → x > 1/3 (számegyenes) · 12. Most te jössz! (x − 3√x − 4 = 0 → 16; |x − 5| = 2x + 1 → 4/3) · 13. Tipikus hibák · 14. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 20 dia, kb. 11 perc + megállások) – fejtörő: hány megoldása van |x² − 5x| = 6-nak? → 4 (a 4. feladatban)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2021. május, I. rész 1. a) | 5 | √(−2x + 6) = x + 1 | 1 (a −5 nem megoldás) |
| 2 ⭐⭐ | Gyakorló feladat | – | √(2x + 1) − √(x − 3) = 2 | 4; 12 |
| 3 ⭐⭐ | 2026. május, II. rész 5. b) | 6 | számtani sorozat: a₁ = 2, d = −0,2, \|Sₙ\| = n | n = 11 vagy 31 |
| 4 ⭐⭐ | Gyakorló feladat | – | \|x² − 5x\| = 6 | −1; 2; 3; 6 |
| 5 ⭐⭐⭐ | 2023. május, II. rész 8. a) | 7 | f(x) = 2x − 1, g(x) = √x ([1; ∞[): f(g(x)) = g(f(x)) | 1 |
| 6 ⭐⭐⭐ | 2024. október, I. rész 3. a) | 8 | \|2 sin² x + 7 sin x + 1\| = 5 | π/6 + 2kπ; 5π/6 + 2kπ |
| 7 ⭐⭐⭐ | Gyakorló feladat | – | \|x − 2\| + \|x − 6\| = x (táblázat + grafikon) | 4; 8 (a 8/3 kiesik) |
| 🏠 | Gyakorló feladat | – | √(x + 5) + √(x − 3) = 4 | 4 |

További gyakorlásra: a feladattérkép mind a 6 ide tartozó hivatalos feladata (közép 2, emelt 4) bekerült a videókba, fel nem használt nincs.

### 6.6 Exponenciális egyenletek

Saját ábra: `abrak66.js` (`grafikon`: függvénygrafikon koordináta-rendszerben, rajzolódó görbékkel, vízszintes egyenesekkel, metszésponttal) – az engine-t nem módosítja.

**Tananyag** (`tananyag/`, 17 dia, kb. 14 perc; fejtörő: a baktériumos üveg 60 perc alatt telik meg, percenként duplázódás → az 59. percben volt félig)
1. kamerás bevezető · 2. Hol jön elő az érettségin? (13-ból 11 sorban; utalás a 4.1-re és a 4.3-ra) · 3. Mi az exponenciális egyenlet? (alap–kitevő–eredmény ábra: 2^? = 32; x² = 9 vs. 2ˣ = 9) · 4. Két tulajdonság a 2ˣ grafikonján: aˣ > 0, szigorú monotonitás → aᵘ = aᵛ ⇔ u = v (y = 8 egy metszés, y = −4 nincs) · 5. Mikor nincs megoldás? (2ˣ = −4; 5ˣ + 7 = 2; de −2ˣ = −8 → 3; miért nem lehet az alap 1) · 6. Közös alap: 9^(x+1) = 27ˣ → 2 · 7. Tört, gyök, 1: (1/4)ˣ = 32 → −2,5; 2^(3x−1) = √2 → 1/2; 7^(x²−4) = 1 → ±2 · 8. Most te jössz! (5^(2x−1) = 125 → 2; 3ˣ = 1/27 → −3; 4ˣ = 2^(x+3) → 3) · 9. Kiemelés: 3^(x+1) + 3ˣ = 36 → 2, a recept · 10. A legkisebb kitevőt emeld ki: 2^(x+1) − 2^(x−2) = 28 → 4 · 11. A fejtörő (2ᵗ = 2⁵⁹) · 12. Logaritmussal: 5ˣ = 40 → lg 40/lg 5 ≈ 2,29; lg b/lg a ≠ lg(b/a) · 13. Kiemelés, aztán logaritmus: 4 · 3ˣ − 3^(x−1) = 22 → 1 + lg 2/lg 3 ≈ 1,63 · 14. Ha az időt kérdezik: N₀ · qᵗ; jód-131, felezési idő 8 nap, 1/16 → 32 nap; kerekítés; a képletes modellekre visszautalás (4.3 feladatmegoldó) · 15. Tipikus hibák (5) · 16. Most te jössz! (2^(x+3) − 2ˣ = 56 → 3; 7ˣ = 30 → ≈ 1,75; 4ˣ + 16 = 0 → nincs) · 17. Összefoglalás, utalás a feladatmegoldóra.

**Feladatmegoldás** (`feladatmegoldas/`, 22 dia, kb. 13–14 perc; fejtörő: a pletyka terjedése, óránként háromszoros, 3ⁿ ≥ 10 000 → 9 óra, az 5. feladat után). 2. dia: „Melyik módszer kell?” (b ≤ 0 / közös alap / kiemelés / logaritmus).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | Gyakorló feladat | – | a) 25ˣ = 125  b) 0,2ˣ = 25  c) 8^(x−1) = 2^(x+5) | 1,5; −2; 4 |
| 2 ⭐ | 2020. október, I. rész 6. | 3 | f(x) = 10^(x/4): f(12) = ?, f(x) = 100 | 1000; x = 8 |
| 3 ⭐ | 2025. május, II. rész 15. b) | 3 | h(x) = 2ˣ + 1 = 1,25 | x = −2 |
| 4 ⭐⭐ | Gyakorló feladat | – | 2 · 3^(x+1) − 3ˣ = 135 | x = 3 |
| 5 ⭐⭐ | Gyakorló feladat | – | 2^(x+1) + 2ˣ = 15 (pontos és kerekített) | lg 5/lg 2 ≈ 2,32 |
| 6 ⭐⭐ | 2020. május, II. rész 17. c) | 6 | faállomány 10 000 m³, évi 3% → 16 000 m³ | kb. 16 év (15,9) |
| 7 ⭐⭐⭐ | 2020. október, II. rész 15. c) | 5 | g(t) = 15,92 · 1,002ᵗ = 16,7 | t ≈ 23,94 → 2042 |
| 8 ⭐⭐⭐ | 2024. május, II. rész 18. c) | 7 | hatótávolság 95 km (2011) → 425 km (2023), mértani modell, 1000 km | q ≈ 1,133; m ≈ 6,85 → 2030 |
| 🏠 | 2026. október, II. rész 17. b) | 6 | követők 1,51 → 2,05 millió 6 hónap alatt, mikor 4 millió? | 2027. január (q ≈ 1,052) |

Összesen 24 pont a videóban (+ a házi 6 pont).

Fel nem használt hivatalos feladatok, további gyakorlásra:
- 2021. október, II. rész 17. b) (9 pont): mértani sorozat a₂ = 24, a₅ = 81 – hány tag kisebb 10 000 000-nál (inkább a sorozatok témakörébe illik).
- 2026. május, II. rész 17. c) (5 pont): futballcsapatok 2025 után évi 2%-os növekedéssel, mikor lesz ismét 1800 (1554 · 1,02ⁿ ≥ 1800).
- Más videóban már szerepel: 2021. október I. 8., 2025. május I. 3., 2026. május I. 7. (4.1 feladatmegoldó); 2022. október I. 7. (4.3 tananyag); 2022. május 16. c), 2023. május 15. b), 2024. október 13. c), 2025. május 18. b) (4.3 feladatmegoldó).

7.3-nak hagyva (tisztán pénzügyi, kamatos kamat): középszinten nincs ilyen a 6.6 feladatai között.

**Emelt tananyag** (`emelt_tananyag/`, 16 dia, kb. 13 perc; fejtörő: két baktériumtenyészet, 1 millió · 2ᵗ és 3 millió · 1,5ᵗ → (4/3)ᵗ = 3, t ≈ 3,82 óra ≈ 3 óra 49 perc)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Új ismeretlen: 4ˣ − 3 · 2ˣ − 4 = 0 → u = 4 (u = −1 elvetve, piros ✗) → x = 2 · 4. Eltolt kitevő: 4^(x+1) − 9 · 2ˣ + 2 = 0 → 4u² − 9u + 2 = 0 → x = 1, −2 · 5. Reciprokos alak: 2ˣ + 2^(3−x) = 9 → x = 0, 3 · 6. Homogén alak: 4ˣ + 6ˣ = 2 · 9ˣ → u = (2/3)ˣ → x = 0 · 7. Különböző alapok: 2ˣ = 3^(x−1) → lg 3/(lg 3 − lg 2) ≈ 2,71 (más úton: (3/2)ˣ = 3) · 8. A fejtörő · 9. Merre áll a relációjel? (2ˣ és 0,5ˣ grafikonja) · 10. Két példa: 3^(x²−4x) < 1/27 → 1 < x < 3; (1/2)^(3x−1) > 1/16 → x < 5/3 (2-es alapra írva is) · 11. Egyenlőtlenség új ismeretlennel: 4ˣ − 10 · 2ˣ + 16 ≤ 0 → [1; 3], számegyenes · 12. Ha az egyik ág kiesik: 9ˣ − 2 · 3ˣ − 3 > 0 → x > 1 · 13. Paraméter: 9ˣ − 4 · 3ˣ + p = 0 megoldásszáma az u² − 4u grafikonjával (0 < p < 4: kettő; p = 4 vagy p ≤ 0: egy; p > 4: nincs) · 14. Tipikus hibák (5) · 15. Most te jössz! (25ˣ − 6 · 5ˣ + 5 = 0 → 0, 1; 0,2^(x−2) ≥ 25 → x ≤ 0) · 16. Összefoglalás.

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 19 dia, kb. 12–13 perc; fejtörő: mikor hűl le a kávé pontosan a szoba hőmérsékletére? → soha, mert 2^(ct) > 0; az 5. feladat megoldásában)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2024. május, emelt I. 1. b) | 5 | f(x) = 2^(x−3), g(x) = 2ˣ − 7 metszéspontja | M(3; 1) |
| 2 ⭐⭐ | 2022. május, emelt I. 1. a) | 6 | 9^(x+1) + 15 · 3ˣ = 6 | x = −1 (3ˣ = −2 elvetve) |
| 3 ⭐⭐ | 2021. október, emelt I. 1. a) | 7 | (2ˣ − 3)² = 2^(x+1) + 9 | x = 3 (2ˣ = 0 elvetve) |
| 4 ⭐⭐ | Gyakorló feladat | – | 4ˣ − 3 · 2^(x+1) + 8 < 0 | 1 < x < 2 |
| 5 ⭐⭐ | 2024. október, emelt I. 2. b) | 4 | kávé 75 °C → 25,5 °C, T(t) = 25 + 50 · 2^(−0,209t) | t ≈ 31,8 → kb. 32 perc |
| 6 ⭐⭐⭐ | 2026. május, emelt I. 2. c) | 5 | stroncium-90: 50 g → 33,3 g (2026), felezési idő 29 év | t ≈ 17 → 2009 |
| 7 ⭐⭐⭐ | 2025. május, emelt I. 2. b) | 7 | P(t) = 1500/(1 + k · 2^(−ct)), P(0) = 200, P(5) = 350 | k = 6,5; c ≈ 0,197 |
| 8 ⭐⭐⭐ | 2025. május, emelt II. 9. c) | 7 | n jegyű szám, P(van 7-es) > 0,99 | n ≥ 44 (43,59) |
| 🏠 | Gyakorló feladat | – | 4ˣ − 2^(x+3) + p = 0 két különböző megoldása | 0 < p < 16 (a videóban csak tipp) |

Összesen 41 pont.

Fel nem használt hivatalos feladatok, további gyakorlásra:
- 2026. október, emelt I. 1. a) (6 pont): 4ˣ − 10 · 2^(x−1) = 24 → a² − 5a − 24 = 0, a = 8 (a = −3 elvetve) → x = 3.
- 2023. október, emelt I. 1. b) (7 pont): 3 · 9ˣ + 9 = 3^(x+3) + 3ˣ → 3a² − 28a + 9 = 0 → x = 2 vagy x = −1.
- 2023. október, emelt II. 7. b) (5 pont): fenyő h(t) = 30/(1 + 59 · 0,905ᵗ) = 10 → 0,905ᵗ = 2/59, t ≈ 33,8 év.
- 2022. október, emelt II. 7. c) (8 pont): g(x) = 3⁻ˣ, g(n) − g(n + 1) > 10⁻⁶, téglalapok területösszege (mértani sor).
- 2024. október, emelt II. 9. a) (6 pont): mértani sorozat tagjára egyenlőtlenség (sorozatok témakör).
- Más videóban már szerepel: 2020. október emelt 6. a) (4.1 E) és 6. b) (4.3 E); 2024. október emelt 2. c) (6.1 E); 2025. május emelt 9. b) (2.1 E).

7.3-nak hagyva (tisztán pénzügyi, kamatos kamat):
- 2021. május, emelt I. 3. b) (7 pont): 500 000 Ft havi 1% és 450 000 Ft havi 1,3% kamatos kamattal – hányadik hónap végén lesz több a másodikban (500 000 · 1,01ⁿ < 450 000 · 1,013ⁿ, különböző alapú exponenciális egyenlőtlenség).

### 6.7 Logaritmusos egyenletek

Saját ábra: `abrak67.js` (a 6.5 `koord` függvényének másolata: log₂ x, log₀,₅ x grafikonja). Az engine nem változott.

**Tananyag** (`tananyag/`, 15 dia, kb. 10 perc; fejtörő: a citromlé pH-ja 2, a vízé 7 → a koncentráció 10⁵ = 100 000-szer nagyobb, a 13. dián)
1. kamerás bevezető · 2. Hol jön elő az érettségin? (a 2021. máj. kutyaéves feladat a 4.3 feladatmegoldóban) · 3. Mikor értelmezett? A kék „Kikötés:” sor: log₂(x − 3) → x > 3, lg(5 − x) → x < 5; az érték lehet 0 vagy negatív · 4. A négy biztos lépés (kikötés → átalakítás → szűrés → ellenőrzés) · 5. Definíció: log₂ x = 5 → 32; log₅(2x + 5) = 2 → 10 · 6. Negatív / nulla jobb oldal: lg(x + 2) = −1 → −1,9; log₂(3x − 2) = 0 → 1 · 7. Előbb rendezd: 2 · log₃(x + 4) + 1 = 5 → 5; log₂(x − 1) = 2,5 → ≈ 6,66 · 8. Azonos alap (log₂ x grafikonja, szigorú monotonitás): log₃(2x − 4) = log₃(x + 1) → 5 · 9. Kikötések közös része számegyenesen (x > −1 és x > 2), ]−3; 5[, üres metszet: lg(x − 5) = lg(2 − x) → nincs megoldás · 10. Hamis gyök: log₃(x² − 5) = log₃(2x − 2) → 3 (a −1-nél mindkét oldalon −4, piros ✗) · 11. Összevonás azonossággal: log₂ x + log₂(x − 2) = 3 → 4 (−2 ✗); „tilos: x + (x − 2) = 8” · 12. Most te jössz! (log₄(x − 1) = 2 → 17; lg 2x = lg(x + 5) → 5; log₃(x² − 7) = log₃ 6x → 7) · 13. A fejtörő: pH = −lg[H⁺] · 14. Tipikus hibák (5) · 15. Összefoglalás, utalás a feladatmegoldóra.

**Feladatmegoldás** (`feladatmegoldas/`, 21 dia, kb. 10 perc; fejtörő: log₂(log₃ x) = 1 → 9, a 2. feladat után). Feladatonként kártya-dia + megoldás-dia.

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | Gyakorló feladat | – | log₃(x − 2) = 4 | x = 83 |
| 2 ⭐ | Gyakorló feladat | – | log₂(5 − x) = −1 | x = 4,5 |
| 3 ⭐⭐ | Gyakorló feladat | – | log₅(x² − 11) = 1 | x = ±4 (mindkettő jó) |
| 4 ⭐⭐ | Gyakorló feladat | – | log₄(2x + 3) = log₄(x² − 5) | x = 4 (−2 hamis gyök) |
| 5 ⭐⭐ | Gyakorló feladat | – | log₂(x + 3) + log₂(x − 1) = 5 | x = 5 (−7 hamis gyök) |
| 6 ⭐⭐ | Gyakorló feladat | – | lg(x + 6) − lg(x − 3) = 1 | x = 4 |
| 7 ⭐⭐⭐ | Gyakorló feladat | – | pH = −lg[H⁺]: pH 3,4 → [H⁺]? pH 5-höz hányad részére csökken? | ≈ 4,0 · 10⁻⁴ mol/dm³; kb. a 40-ed részére (10¹·⁶ ≈ 39,8) |
| 8 ⭐⭐⭐ | Gyakorló feladat | – | M = lg(A/A₀): 6,3-es rengés, 50-szeres kilengés → M? 7,5 vs 5,5? | M ≈ 8,0; 100-szoros |
| 🏠 | Gyakorló feladat | – | log₂(x + 2) + log₂(x − 2) = 5 | x = 6 (a videóban csak tipp) |

A középszintű sorokban egyetlen feladat tartozik ide (2021. május, II. rész 15. a), kutyaévek, 6 pont): a 4.3 feladatmegoldóban már szerepel, itt csak visszautalás. Ezért mind a nyolc feladat saját, érettségi szintű gyakorló feladat.

**Emelt tananyag** (`emelt_tananyag/`, 15 dia, kb. 9 perc; fejtörő: x^(lg x) = 10 000 → x = 100 vagy 0,01, a 12. dián)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? (visszautalás a 4.3 E-re: azonosságok, alapváltás, páros kitevő) · 3. Az összevonás bővíti a tartományt: log₂(x − 1) + log₂(x − 3) = 3 → 5 (−1: (−2)(−4) = 8, mégis ✗), következményegyenlet · 4. Szorzó a log előtt: 2 lg x = lg(x + 6) → 3 (−2 ✗) · 5. Új ismeretlen: lg²x − 3 lg x + 2 = 0 → 10, 100; lg²x ≠ lg x² · 6. A negatív u is jó: log₂²x + log₂ x − 2 = 0 → 2, 0,25 (szemben az exponenciális u = 2ˣ > 0-val) · 7. Különböző alapok: log₃ x + log₉ x = 3 → 9 · 8. Alap és argumentum csere: log₂ x − 2 logₓ 2 = 1 → 4, 0,5 (x ≠ 1) · 9. x az alapban, hármas kikötés: logₓ(6 − x) = 2 → 2 (−3 ✗) · 10. Egyenlőtlenség, a > 1 (log₂ x és log₀,₅ x grafikonja): log₂(x + 1) < 3 → ]−1; 7[ · 11. 0 < a < 1, számegyenes három sávval: log₀,₅(x + 3) > −2 → ]−3; 1[ · 12. A fejtörő (mindkét oldal logaritmálása) · 13. Most te jössz! (log₂(x + 2) + log₂(x − 5) = 3 → 6; log⅓(x − 2) ≥ −1 → ]2; 5]) · 14. Tipikus hibák (5) · 15. Összefoglalás.

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 19 dia, kb. 10 perc; fejtörő: 2^(log₃ 5) vagy 5^(log₃ 2) a nagyobb? → egyenlők, a 7. feladat után)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2024. május, emelt 1. a) | 6 | 3 + log₂(x − 2) = log₂(2x + 8) | x = 4 |
| 2 ⭐⭐ | 2023. május, emelt 1. a) | 7 | log₃ x + log₃(x + 2) = 1 | x = 1 (−3 nem eleme az ÉT-nek) |
| 3 ⭐⭐ | 2022. október, emelt 2. b) | 8 | log₃(x + 8) + log₃(x − 2) − log₃(x + 4) = 1 | x = 4 (−7 kiesik) |
| 4 ⭐⭐ | Gyakorló feladat | – | log₂(x/2) · log₂(4x) = 4 | x = 4 vagy 1/8 |
| 5 ⭐⭐⭐ | Gyakorló feladat | – | log₄(x + 12) · logₓ 2 = 1 | x = 4 (−3 ✗) |
| 6 ⭐⭐⭐ | Gyakorló feladat | – | log₀,₅(x² − 3x) ≥ −2 | [−1; 0[ ∪ ]3; 4] |
| 7 ⭐⭐⭐ | Gyakorló feladat | – | x^(log₂ x) = 16x³ | x = 16 vagy 1/2 |
| 🏠 | Gyakorló feladat | – | lg²x − 2 lg x + p = 0: mikor van két különböző megoldás? | p < 1 (a videóban csak tipp) |

Összesen 21 pont (hivatalos). Az 5. dia visszautal a 2021. május, emelt 1. b)-re (x = 8), amely a 4.3 E feladatmegoldóban szerepel.

Fel nem használt hivatalos feladatok: nincs. (A feladattérkép 5 sora: 2021. máj. közép 15. a) és 2021. máj. emelt 1. b) – mindkettő a 4.3 videókban; a másik három ebben a videóban.)

### 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok (csak emelt)

#### Emelt tananyag (`emelt_tananyag/`, 17 dia, kb. 15–16 perc)
Fejtörő: 40 m kerítéssel mekkora a legnagyobb téglalap alakú terület? → 10 m × 10 m, 100 m² (a 9. dián).
1. Kamerás bevezető.
2. Mit kérnek emelt szinten? (szóbeli tétel, szélsőérték, közepekből egyenletrendszer, paraméter; a két pontvesztő)
3. A négy nevezetes közép (A, G, H, Q képlete; a 2 és a 8 közepei)
4. A közepek sorrendje: saját svg-számegyenes (H = 3,2 < G = 4 < A = 5 < Q ≈ 5,83), min ≤ H ≤ G ≤ A ≤ Q ≤ max, egyenlőség a = b, n számra; hol fordulnak elő
5. Szóbeli tétel, algebrai bizonyítás: (√a − √b)² ≥ 0; egyenlőség; a feltétel szerepe (−2 és −8)
6. Geometriai bizonyítás 1. – a szerkesztés (saját svg: AT = a, TB = b, félkör, merőleges T-ben, Thalész)
7. Geometriai bizonyítás 2. – magasságtétel m = √(ab), OTC derékszögű háromszög: befogó ≤ átfogó, egyenlőség T = O
8. H ≤ G (reciprokokra) és A ≤ Q ((a − b)² ≥ 0) bizonyítása
9. Adott összeg → legnagyobb szorzat, adott szorzat → legkisebb összeg; a fejtörő megoldása
10. A három kötelező lépés: 4x + 25/x ≥ 20 (x = 2,5); visszautalás: x + 1/x ≥ 2 (4.1 E FM)
11. A klasszikus csapda: (x² + 4) + 1/(x² + 4) minimuma 4,25 (nem 2), igazolás: (t − 4)(t − 0,25)/t ≥ 0
12. Súlyozás: fal melletti kert, a + 2b = 60 → 30 m × 15 m, 450 m²
13. Három tag, szétbontás: x² + 16/x = x² + 8/x + 8/x ≥ 12 (x = 2)
14. Paraméteres egyenlet: (p² − 9)x = p − 3 → p = 3: M = ℝ; p = −3: M = ∅; különben x = 1/(p + 3); visszautalás a 6.3 E-re
15. Grafikus paramétervizsgálat: x + 9/x = p (saját svg-grafikon, vízszintes egyenesek): |p| > 6: 2, |p| = 6: 1, |p| < 6: 0 megoldás; ellenőrzés D = p² − 36-tal
16. Most te jössz! a) a 4 és a 16 közepei (6,4; 8; 10; √136 ≈ 11,66), b) 9x + 1/x minimuma 6 (x = 1/3), c) (p + 1)x = p² − 1: nincs olyan p, amelyre ne volna megoldás
17. Összefoglalás és tipikus hibák

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 17 dia, kb. 15 perc)
Fejtörő: két áremelés, +10% és +30%, vagy kétszer +20%? → a második drágább (1,44 > 1,43), a szorzók mértani közepe (a 4. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2024. május, emelt 6. c) | 2 | a közepek sorrendje (mondat kiegészítése) | mértani > harmonikus, < számtani |
| 2 ⭐ | 2024. október, emelt 1. c) | 4 | a 7 és az x harmonikus közepe 10 | x = 17,5 |
| 3 ⭐⭐ | 2021. május, emelt 5. a) | 6 | x² − 2x + 4 = mx: pontosan két különböző valós gyök | m < −6 vagy m > 2 (másik út: x + 4/x = m + 2) |
| 4 ⭐⭐ | 2026. május, emelt 5. c) | 7 | A = 5, H = 4,8 → négyzetes közép | a két szám 4 és 6, Q = √26 ≈ 5,1 |
| 5 ⭐⭐ | 2026. október, emelt 6. d) | 6 | A = 9, H = 6,75 → a két szám | 4,5 és 13,5 (A · H = G² = 60,75) |
| 6 ⭐⭐ | 2021. október, emelt 9. a) | 5 | összeolvasztott gyertyák: a sugár legalább √(2rR) | √(r² + R²) ≥ √(2rR) (Q ≥ G), egyenlőség r = R |
| 7 ⭐⭐⭐ | Gyakorló feladat | – | felül nyitott, négyzet alapú doboz, V = 500 cm³, legkisebb felszín | 10 × 10 × 5 cm, 300 cm² |
| 8 ⭐⭐⭐ | 2022. október, emelt 5. b) | 9 | A…F: számtani és mértani közép feltételekkel | C = 0: B = 3, E = 2, F = 4; C = 16: B = 11, E = 18, F = 12 |
| 🏠 | Gyakorló feladat | – | mely a > 0-ra igaz minden x > 0-ra: x + a/x ≥ 6? | a ≥ 9 |

Hivatalos feladatok összesen: 7 feladat, 39 pont.

További gyakorlásra (a 6.8-hoz tartozó, más videóban már feldolgozott hivatalos feladatok, csak visszautalás):
- 2020. május, emelt 4. c) – paraméteres másodfokú egyenlet (6.3 E FM)
- 2024. október, emelt 1. a), b) – állítás és megfordítása a számtani középről (1.3 E FM)
- 2026. október, emelt 6. a) – mértani és számtani közép, állítás (1.3 E FM); 6. b), c) – egész számok mértani közepe (3.1 E FM)
- 2024. május, emelt 6. b) – átlagsebesség, harmonikus közép (6.1 E FM)
