# Fejlesztési terv – Érettségi felkészítő · 3. Számok és számelmélet

Forrás: `skillup-academy/src/components/math/graduation/topics/03-szamok-szamelmelet/` (theory, examples, quiz).
Érettségi feladatok: a 2020–2026-os hivatalos (OH) feladatlapok és javítási útmutatók, a weboldal feladattérképe (`taskMap/ohTaskMap.json`) alapján. A szövegek és a pontszámok a feladatlapokkal egyeztetve, a végeredmények számítógéppel is ellenőrizve.
Állapot: **mind a 11 videó content.js-e, forgatókönyve és csúszkás előnézete kész** (2026-12-22). Hang még nincs. Ahol a terv és a content.js eltér (pl. két diára bontott feladat), a content.js az érvényes.

## 1. Milyen videók készülnek?

13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (a 2025. októberi sor nincs meg):

| Altéma | Közép | Emelt | Középszintű videók | Emelt kiegészítő videók |
|---|---|---|---|---|
| 3.1 Oszthatóság, prímek, LNKO, LKKT | **13 / 13** | **10 / 13** | tananyag + feladatmegoldás | tananyag + feladatmegoldás |
| 3.2 Számrendszerek | 0 / 13 | 2 / 13 | **csak tananyag** (a végén 3 rövid feladattal) | 1 videó |
| 3.3 Racionális és irracionális számok, abszolútérték | 3 / 13 | 1 / 13 | **csak tananyag** (a végén 4 érettségi feladattal) | 1 videó |
| 3.4 Normálalak, kerekítés, becslés | **8 / 13** | 4 / 13 | tananyag + feladatmegoldás | 1 videó |

**Összesen: 6 középszintű + 5 emelt szintű videó** (ugyanannyi, mint az 1. témakörnél).

- **A 3.1 a témakör gerince.** Középszinten minden sorban ott volt: az I. részben 2–3 pontos LNKO-, LKKT- és prímtényezős feladatként, a II. részben halmazokkal és számképzéssel együtt. Emelten 10 sorban volt, ezért itt is két videót kap (szita, maradékok, osztók száma, bizonyítás).
- **A 3.4 önálló feladatként szinte sosem jön elő, mégis 8 sorban volt.** Egy hosszabb II. részbeli feladat 2–4 pontos része: mértékegység-átváltás, „adja meg tíz grammra kerekítve”, normálalak. Ezért kap gyakorló videót: ezeket a pontokat olcsón el lehet veszíteni.
- **A 3.2-höz nem kell középszintű gyakorló videó.** Középszinten egyszer sem volt, de a követelményben benne van, és az emelt szinthez kell.
- **A 3.3 középszinten négy rövid I. részbeli feladat volt** (2–3 pont). Ezek a tananyagvideó végére kerülnek. Az emelt videó főleg a szóbelire készít fel (a √2 irracionalitása).
- **Átfedés az 1.2 videóval:** a számhalmazokat (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ) és a „racionális vagy irracionális?” kérdést az 1.2 már tanítja. A 3.3 csak visszautal rá, és a tizedes törtekre meg az abszolútértékre koncentrál.

## 2. Közös felépítés
Ugyanaz, mint az 1. és 2. témakörnél: kamerás bevezető → 3. intro → lecke a 02. diától; egyes szám; forrás és pontszám a feladatkártyán; „Mire jár a pont?” sor; ⏸ megállás; házi kihívás.

**Végigvonuló gondolat a 3.1-ben: a prímtényezős alak.** Minden kérdésre ebből jön a válasz, ugyanazzal a „létrás” ábrával:
1. Osztója-e? → benne van-e a prímtényezői között.
2. LNKO → a közös prímek, a **kisebb** kitevővel; LKKT → minden prím, a **nagyobb** kitevővel.
3. Négyzetszám-e? → minden kitevő páros. Hány osztója van? → (α + 1)(β + 1)… (emelt).

**A 3.4-ben:** „Mekkora ez kb.?” – minden számolás előtt egy gyors becslés, a végén pedig: mire kerekítsek, és merre?

## 3. Középszintű videók

### 3.1 Tananyag – Oszthatóság, prímek, LNKO és LKKT (kb. 14 perc)
Fejtörő: „Az amerikai kabócák egy része 13 évente, más része 17 évente bújik elő tömegesen a földből. Miért éppen prímszám?” (válasz a 10. dián: egy 6 évente elszaporodó ragadozóval 13 évente 78 évenként, egy 12 évente előbújó kabóca viszont minden alkalommal találkozna: LKKT)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | köszönés, fejtörő, témalista | – |
| 2 | Hol jön elő az érettségin? | mind a 13 sorban; I. rész 2–3 pont, II. részben halmazokkal, számképzéssel | – |
| 3 | Osztó és többszörös | a 36 osztói párokban: 1·36, 2·18, 3·12, 4·9, 6·6 | osztópárok |
| 4 | Oszthatósági szabályok | végződés: 2, 4, 8, 5, 25, 10, 100; számjegyösszeg: 3, 9 | – |
| 5 | Összetett szabály | 12-vel: 3-mal **és** 4-gyel; miért nem jó a 2 és a 6? (a 18 mindkettővel osztható, 12-vel mégsem) | – |
| 6 | Prímszám, összetett szám | az 1 nem prím; prímteszt a négyzetgyökig; álprímek: 51, 57, 91 | – |
| 7 | Prímtényezős felbontás | 360 = 2³ · 3² · 5, létrával | létra |
| 8 | LNKO | 72 és 120: közös prímek, kisebb kitevő → 24 | két létra egymás mellett |
| 9 | LKKT | ugyanígy: minden prím, nagyobb kitevő → 360; LNKO · LKKT = a · b | két létra |
| 10 | A videó eleji fejtörő | LKKT(13; 6) = 78, LKKT(12; 6) = 12 | számegyenes, két sáv |
| 11 | LNKO vagy LKKT? | „legfeljebb hány egyforma csomag”, „legnagyobb négyzet” → LNKO; „mikor legközelebb újra együtt” → LKKT | – |
| 12 | Szöveges feladat LNKO-val | 48 cm × 60 cm-es lap a lehető legnagyobb négyzetekre: 12 cm, 20 darab | rács |
| 13 | Ami ismétlődik: a maradék | ma kedd van, milyen nap lesz 100 nap múlva? 100 = 14 · 7 + 2 → csütörtök | – |
| 14 | Tipikus hibák | az 1 prímnek számolva; 2 · 6-os szabály; LNKO és LKKT felcserélése; a kitevők kisebb/nagyobb szabálya fordítva | – |
| 15 | Most te jössz! | 202x osztható 12-vel → x = 8 (2020. okt. 3., 2 pont); lottószámok 16, 24, 36, 54, 81: mind osztható 3-mal? három négyzetszám? (2020. okt. 5. A, B) | – |
| 16 | Összefoglalás | a prímtényezős alak három kérdése | – |

### 3.1 Feladatmegoldás (kb. 14 perc, 30 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2025. máj. 2. | 2 | a 12 és a 20 legkisebb közös többszöröse | 60 |
| 2 | 2023. okt. 1. | 2 | az 1848 prímtényezős felbontása | 2³ · 3 · 7 · 11 |
| 3 | 2023. máj. 5. | 3 | a 420 és az 504 legnagyobb közös osztója, részletezve | 84 |
| 4 | 2021. máj. 3. | 2 | kétjegyű páros számok ∩ 40-nél kisebb, 3-mal osztható számok | {12; 18; 24; 30; 36} |
| 5 | 2022. okt. 1. | 4 | 12-nél kisebb prímek, 3-mal nem osztható egyjegyűek: A, B, A ∩ B, B \ A | A ∩ B = {2; 5; 7}, B \ A = {1; 4; 8} |
| 6 | 2021. okt. 9. | 3 | biztonsági őr: 4 nap munka, 2 nap pihenő; mit csinál a 100. napon? | dolgozik (100 = 16 · 6 + 4) |
| 7 | 2024. máj. 13. b) | 5 | 1896 és 1956 felbontása, összes közös osztójuk | 1, 2, 3, 4, 6, 12 |
| 8 | 2024. okt. 16. c) | 4 | 72 lekváros és 96 csokis linzer egyforma csomagokba | 24 csomag |
| 9 | 2026. okt. 14. a), c) | 5 | 2-vel, 3-mal, 4-gyel osztható számok halmazábrája: 1001, 1848, 2026 helye; melyik rész üres? | 1001 kívül, 1848 a közös részben, 2026 csak A-ban; a C-nek az A-n kívüli része üres |
| 🏠 | 2021. okt. 18. d) | 3 | mutasd meg, hogy 24! osztható 10 000-rel | négy 5-ös tényező (5, 10, 15, 20) és elég 2-es |

Már szerepelt, ezért kimarad: 2020. máj. 5. (1.3), 2022. máj. 18. d) és 2024. okt. 8. (2.1), 2026. máj. 14. a) és d) (1.1, 1.4), 2026. okt. 14. d) (2.4). A videóban egy mondattal visszautalok rájuk.

### 3.2 Tananyag – Számrendszerek (kb. 10 perc)
Fejtörő: „Két kezeden tíz ujj van. Meddig tudsz rajtuk elszámolni? Nem tízig!” (válasz a 8. dián: 1023-ig, ha minden ujj egy kettes számrendszerbeli jegy)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | középszinten önálló feladatként még nem volt, de benne van a követelményben; emelten igen | – |
| 3 | A helyiérték | 3407 = 3 · 10³ + 4 · 10² + 0 · 10 + 7; jobbról 0-tól számozunk | helyiérték-táblázat |
| 4 | A kettes számrendszer | 1011₂ = 8 + 2 + 1 = 11 | helyiérték-táblázat |
| 5 | Más alapról 10-esre | 1201₃ = 46; 243₅ = 73 | helyiérték-táblázat |
| 6 | 10-esről más alapra | ismételt maradékos osztás: 45 = 101101₂; a maradékokat **alulról felfelé** olvasd | létra |
| 7 | Ellenőrzés visszaszámolással | 101101₂ = 32 + 8 + 4 + 1 = 45 | – |
| 8 | A videó eleji fejtörő | 1111111111₂ = 1023 | tíz ujj, kapcsolók |
| 9 | 16-os számrendszer | A–F jegyek; 2F₁₆ = 47 | – |
| 10 | Tipikus hibák | balról kezdett számozás; fordított maradéksor; 5-ös számrendszerben 5-ös jegy | – |
| 11 | Most te jössz! | 2026 kettesben; 212₃ tízesben; melyik nagyobb: 100₇ vagy 1000₃? | – |
| 12 | Összefoglalás | – | – |

### 3.3 Tananyag – Tizedes törtek, irracionális számok, abszolútérték (kb. 13 perc)
Fejtörő: „0,999… – a kilencesek sosem érnek véget. Kisebb ez, mint 1?” (válasz a 7. dián: nem, egyenlő vele, mert 1/3 = 0,333…, és ennek háromszorosa 0,999… = 1)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | I. rész 2–3 pont; abszolútérték az egyenleteknél és a függvényeknél is | – |
| 3 | Emlékszel még? | ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ (visszautalás az 1.2 videóra) | halmazok egymásban |
| 4 | Véges vagy végtelen? | osztással: 3/8 = 0,375; 5/12 = 0,41<span class="szak">6</span> | – |
| 5 | Mikor lesz véges? | egyszerűsítés után a nevezőben csak 2 és 5 lehet | – |
| 6 | Szakaszos tizedes tört | a szakasz ismétlődik: 1/7 = 0,<span class="szak">142857</span> | – |
| 7 | A videó eleji fejtörő | 3 · 0,333… = 0,999… = 1 | – |
| 8 | Irracionális számok | √2, √3, π; de √9 = 3 és 22/7 racionális; a 3,14 csak közelítés | – |
| 9 | Hol van a számegyenesen? | √50 a 7 és a 8 között, mert 49 < 50 < 64 | számegyenes |
| 10 | Abszolútérték = távolság | \|−4\| = 4; \|a − b\| a két szám távolsága | számegyenes |
| 11 | Egyenlet és egyenlőtlenség | \|x − 3\| = 5 → x = 8 vagy x = −2; \|x\| < 4 → −4 < x < 4 | számegyenes |
| 12 | Tipikus hibák | az \|x\| = −2 egyenletnek is megoldást keres; azt hiszi, hogy a −x mindig negatív | – |
| 13 | Érettségi feladatok 1. | 6-nál kisebb abszolútértékű egészek száma → 11 (2020. máj. 8., 2 pont); 10-zel kisebb az ellentettjénél → −5 (2022. máj. 3., 2 pont) | számegyenes |
| 14 | Érettségi feladatok 2. | különbségük 6, abszolútértékük egyenlő → 3 és −3 (2026. máj. 10., 2 pont); 5/7 századik jegye → 2 (2020. máj. 9., 3 pont) | – |
| 15 | Összefoglalás | – | – |

### 3.4 Tananyag – Normálalak, kerekítés, becslés (kb. 14 perc)
Fejtörő: „Egy 0,1 mm vastag papírlapot 42-szer félbehajtasz. Milyen vastag lesz a köteg?” (válasz a 7. dián: 0,1 · 2⁴² mm ≈ 4,4 · 10⁵ km, messzebb ér, mint a Hold)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | 8 sorban; szinte mindig egy II. részbeli feladat 2–4 pontos része | – |
| 3 | Mi a normálalak? | a · 10ᵏ, ahol 1 ≤ a < 10; nem normálalak: 12 · 10³, 0,5 · 10⁻² | – |
| 4 | Oda és vissza | 384 000 = 3,84 · 10⁵; 0,00072 = 7,2 · 10⁻⁴: ahány helyet ugrik a vessző | vessző ugrál |
| 5 | Számológéppel | a ×10ˣ (EXP) gomb; 10^5 helyett ne írj 10 · 5-öt | – |
| 6 | Szorzás, osztás normálalakban | (3 · 10⁵) · (4 · 10⁷) = 12 · 10¹² = 1,2 · 10¹³ | – |
| 7 | A videó eleji fejtörő | 2⁴² ≈ 4,4 · 10¹²; mm → km | – |
| 8 | Előtagok | kilo, mega, giga; milli, mikro, nano | – |
| 9 | Terület és térfogat | 1 m² = 10 000 cm²; 1 dm³ = 1 liter; 1 m³ = 1000 liter; 1 hektár = 10 000 m² | négyzet felosztva |
| 10 | Merre mozdul a szám? | kisebb egységre váltva nagyobb szám lesz: gyors ellenőrzés | – |
| 11 | A kerekítés szabálya | tíz grammra, századra, millióra; ne kerekíts kétszer (2,447 → 2,4, nem 2,5) | számegyenes |
| 12 | Felfelé vagy lefelé? | „hány teli tasak” → lefelé; „hány busz kell” → felfelé | – |
| 13 | Kerekíts a legvégén! | a részeredményt hagyd a számológépben | – |
| 14 | Tipikus hibák | rossz irányú átváltás; túl korai kerekítés; 8 tizedesjegy a válaszban | – |
| 15 | Most te jössz! | kézipoggyász 55 × 40 × 23 cm, tíz literre kerekítve → 50 liter (2026. máj. 18. a), 2 pont) | – |
| 16 | Összefoglalás | – | – |

### 3.4 Feladatmegoldás (kb. 14 perc, 31 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2023. okt. 9. | 3 | tartálykocsi tömege tele tartállyal | 74,8 t |
| 2 | 2024. okt. 16. b) | 3 | 5 uncia cukor grammban, tíz grammra kerekítve | 140 g |
| 3 | 2020. máj. 15. a) | 3 | 10 000 törölköző a felmérés arányában, százasokra kerekítve | 3500, 3100, 2500, 900 |
| 4 | 2022. máj. 15. a), b) | 7 | hány teli tasak szőlőlé 4,7 tonna szőlőből; hány literes a doboz | 723 tasak; 6 liter |
| 5 | 2020. okt. 16. a), b) | 6 | a Föld átlagsebessége; a Neptunusz távolsága normálalakban | ≈ 107 000 km/h; ≈ 4,5 · 10⁹ km |
| 6 | 2023. máj. 18. b) | 3 | hány méter egy öl (1 ha ≈ 2780 négyszögöl) | ≈ 1,9 m |
| 7 | 2026. máj. 16. b) | 3 | egy másodfokú viharjelzés átlagos hossza óra:perc alakban | 5:49 |
| 8 | 2025. máj. 16. a) | 3 | mobilhívás-táblázat három hiányzó adata | 2,24 perc; ≈ 7907 millió; ≈ 28 390 millió perc |
| 🏠 | 2026. máj. 16. a) | 4 | a viharjelzési időszak hány százalékában volt érvényben jelzés? | ≈ 38,7 % |

## 4. Emelt szintű kiegészítő videók

### 3.1 E Tananyag (kb. 15 perc)
Fejtörő: „Egy iskolában 100 zárt szekrény van és 100 diák. Az 1. diák minden szekrényt kinyit, a 2. minden másodikat becsukja, a 3. minden harmadikon vált, és így tovább. Melyek maradnak nyitva?” (válasz a 9. dián: a négyzetszámú szekrények, mert csak ezeknek van páratlan sok osztója: 10 darab)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | 10 sorban a 13-ból; szita, maradék, osztók száma, bizonyítás |
| 3 | Az oszthatóság tulajdonságai | a \| b és a \| c ⟹ a \| b ± c; tranzitivitás |
| 4 | Szorzattá alakítás | n³ − n = (n − 1)n(n + 1) osztható 6-tal |
| 5 | Maradékos osztás | a = q · b + r, 0 ≤ r < b; maradékosztályok |
| 6 | Számolás maradékokkal | 2¹⁰⁰ maradéka 7-tel osztva: 2³ = 8 → 1 maradék, ezért 2 |
| 7 | Négyzetszámok maradékai | 3-mal osztva 0 vagy 1, 4-gyel osztva 0 vagy 1 → a 4k + 3 alakú szám nem négyzetszám |
| 8 | Osztók száma | 360 = 2³ · 3² · 5 → 4 · 3 · 2 = 24 osztó |
| 9 | A videó eleji fejtörő | páratlan sok osztó ⟺ négyzetszám |
| 10 | Mikor lesz négyzetszám? | 2³ · 3² · 5 legkisebb négyzetszám-többszöröse: minden kitevő páros legyen |
| 11 | Végtelen sok prím van | Euklidesz bizonyítása (szóbeli tétel); csapda: 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30 031 = 59 · 509 nem prím |
| 12 | Szita három feltétellel | 90-ig a 2, 3, 5 közül pontosan eggyel osztható számok → 42 (2020. máj. 6. a), 6 pont) |
| 13 | Így mondd el a szóbelin | feltételek, módszer, lépések, saját példa |
| 14 | Összefoglalás | – |

### 3.1 E Feladatmegoldás (kb. 16 perc, 36 pont)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2023. okt. 1. a) | 4 | x/8 = 1,5/y pozitív egész megoldásai | 6 számpár (xy = 12) |
| 2 | 2020. okt. 4. b) | 3 | 6-tal osztva 2, 15-tel osztva 1 maradék: mutasd meg, hogy lehetetlen | a 3-as maradék egyszer 2, egyszer 1 lenne |
| 3 | 2026. okt. 2. a) | 4 | falmászás, 0, 10 vagy 12 pont utanként: lehet-e 38, illetve 68 az összpontszám? | 38 nem; 68 igen (2 · 10 + 4 · 12) |
| 4 | 2024. máj. 8. c) | 5 | rácspontok az x² + y² = 53 körön | 8 |
| 5 | 2026. máj. 3. a) | 5 | 300-ig a sem 2-vel, sem 3-mal, sem 5-tel nem osztható számok (az 1.1 E szitával már megoldotta; itt a 30-as periódussal) | 80 |
| 6 | 2021. okt. 3. a) | 7 | háromjegyű számok, amelyek 8-cal vagy 9-cel oszthatók | 112 + 100 − 12 = 200 |
| 7 | 2026. okt. 6. b), c) | 8 | c és d mértani közepe √392, c ≤ d; a 12-vel vett mértani közép egész | 6 számpár; 5 szám |
| 🏠 | 2021. okt. 6. b) | 7 | 1000-nél kisebb szorzók, amelyekkel 6! négyzetszám lesz | 14 |

### 3.2 E Tananyag + feladatok (kb. 12 perc, 7 pont)
Fejtörő: „Írd fel a 121-et bármilyen 2-nél nagyobb alapú számrendszerben, és számold ki tízesben! Mindig négyzetszám jön ki. Miért?” (válasz: 121ₐ = a² + 2a + 1 = (a + 1)²)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | műveletek, oszthatóság, ismeretlen alap |
| 3 | Hány jegyű? | n jegyű a-as alapú szám: aⁿ⁻¹ ≤ x < aⁿ |
| 4 | Átváltás két nem 10-es alap között | 2-es ↔ 8-as, 2-es ↔ 16-os bitcsoportokkal |
| 5 | Írásbeli összeadás és kivonás | 5-ös számrendszerben, átvitellel |
| 6 | Oszthatóság más alapban | a-val: utolsó jegy; (a − 1)-gyel: jegyösszeg; (a + 1)-gyel: váltakozó összeg |
| 7 | A videó eleji fejtörő | (a + 1)² |
| 8 | Ismeretlen alap | 23ₐ + 45ₐ = 101ₐ → a² − 6a − 7 = 0 → a = 7 (a jegyek miatt a > 5) |
| 9 | Érettségi feladat | 2021. okt. 3. b), 7 pont: 8-as alapú háromjegyű szám 9-esben is háromjegyű → 431/448 ≈ 0,962 |
| 10 | Visszautalás | 2024. máj. 2. a): hétjegyű kettes számrendszerbeli számok (a 2.3 E videóban már szerepelt) |
| 11 | Összefoglalás | – |

### 3.3 E Tananyag (kb. 13 perc)
Fejtörő: „Van-e olyan kis egység, amely a négyzet oldalába és átlójába is pontosan egész számszor fér bele?” (válasz a 8. dián: nincs, mert √2 irracionális; ez volt a püthagoreusok nagy meglepetése)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | átírás tört alakba, bizonyítás, műveletek; a szóbelin tétel |
| 3 | Tiszta szakaszos tört | x = 0,<span class="szak">36</span> → 100x − x = 36 → 4/11 |
| 4 | Vegyes szakaszos tört | 0,1<span class="szak">6</span> = 1/6 |
| 5 | 0,999… = 1 most már pontosan | 10x − x = 9 |
| 6–7 | √2 irracionális | indirekt bizonyítás: p² = 2q² → p páros → q is páros, ellentmondás |
| 8 | A videó eleji fejtörő | – |
| 9 | Általánosítás | √n irracionális, ha n nem négyzetszám; miért nem működik a bizonyítás √4-re? |
| 10 | Racionális és irracionális együtt | racionális + irracionális = irracionális; két irracionális összege lehet racionális: √2 + (2 − √2) |
| 11 | Több abszolútérték | \|x − 1\| + \|x − 5\| = 6: távolságokkal → x = 0 vagy x = 6 |
| 12 | Így mondd el a szóbelin | – |
| 13 | Összefoglalás | – |

Az egyetlen emelt szintű érettségi feladatot (2022. okt. 7. a), b)) az 1.2 E videó már feldolgozta, ezért ide csak visszautalás kerül.

### 3.4 E Tananyag + feladatok (kb. 14 perc, 15 pont)
Fejtörő: „Hány homokszem van egy 2 dl-es pohár homokban?” (válasz a 11. dián: kb. 29 millió; 2024. máj. 7. a))

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | átváltás összetett egységekkel, becslés, hiba |
| 3 | Kerekítési intervallum | 4,7 cm → [4,65; 4,75[; a legnagyobb hiba 0,05 cm |
| 4 | Abszolút és relatív hiba | melyik mérés pontosabb: 100 m ± 1 m vagy 5 cm ± 1 mm? |
| 5 | Összeadás, kivonás | az abszolút hibák összeadódnak; különbségnél a relatív hiba nagyon megnőhet |
| 6 | Szorzás, osztás | intervallum-módszer: 12,3 cm × 4,6 cm területe legalább és legfeljebb mennyi? |
| 7 | Kerekíts a legvégén! | kamatos kamatnál egy tizedesjegy sokat számít |
| 8 | Érettségi feladat | 2023. máj. 2. a), 4 pont: 25,4 mérföld/gallon → ≈ 9,3 l/100 km |
| 9 | Érettségi feladat | 2024. okt. 8. a), 3 pont: egy tonna zabmag → ≈ 2,86 · 10⁷ mag |
| 10 | Érettségi feladat | 2026. okt. 2. b), 3 pont: 3²⁰ pontozólap, millióra kerekítve → 3487 millió |
| 11 | Érettségi feladat, a fejtörő | 2024. máj. 7. a), 5 pont: homokszemek → ≈ 29 millió |
| 12 | Összefoglalás | – |

## 5. Mappák és nevek
```
oktato_videok/erettsegi/03_szamok_szamelmelet/
  fejlesztesi_terv.md                     (ez a fájl)
  01_oszthatosag/           tananyag/  feladatmegoldas/  emelt_tananyag/  emelt_feladatmegoldas/
  02_szamrendszerek/        tananyag/                    emelt_tananyag/
  03_valos_szamok/          tananyag/                    emelt_tananyag/
  04_normalalak_kerekites/  tananyag/  feladatmegoldas/  emelt_tananyag/
```
Fájlnév pl. `erettsegi_3_1_oszthatosag`, `erettsegi_3_1_oszthatosag_feladatmegoldas`, `erettsegi_3_1_emelt_oszthatosag`.
Weboldal-kulcsok: `e-oszthatosag`, `e-szamrendszerek`, `e-valos-szamok`, `e-normalalak-kerekites`.

## 6. Amit a motorba be kellett építeni (kész: `engine/abrak.js` – `letra`, `ketLetra`, `helyiertek`, `vesszo` + `vesszoDx`, `ajtok` + `ajtoKor`, `fel`; a `render.html` az `abra` színezésénél a magyar színneveket is ismeri)

| Mit | Mihez | Mikor |
|---|---|---|
| **Létra** (`letra`): az osztó és a hányados soronként íródik be. Két létra egymás mellett a közös prímek kiemelésével (LNKO, LKKT). Ugyanez a maradékos osztás a számrendszer-átváltáshoz: a maradékok oszlopa alulról felfelé kigyullad | 3.1, 3.2 – ez a legnagyobb munka | elsőként |
| **Helyiérték-táblázat** (`helyiertek`): oszlopok a hatványokkal (2⁴, 2³ …), alattuk a jegyek, a szorzatok összeadódnak | 3.2, 3.2 E | a 3.2 előtt |
| **Vessző ugrál** (`vesszo`): a tizedesvessző helyről helyre lép, közben a kitevő számolódik | 3.4 | a 3.4 előtt |
| Szekrényajtók (`abra`, `engine/abrak.js`): 100 ajtó, körönként nyílnak és csukódnak | 3.1 E fejtörő | második ütem |
| Kerekítési intervallum a számegyenesen (zárt és nyitott végpont) | 3.4, 3.4 E | – a meglévő számegyenesbe |

Megvan már: számegyenes több sávval (kabócák, abszolútérték), Venn és satírozás, szakaszos tizedes tört (`szak`), kitevő, feladatkártya forrással, rács, tört.

## 7. A weboldalon talált eltérések
1. **3.2 Számrendszerek:** a középszintű követelményben szerepel, de 2020 óta egyetlen középszintű feladatsorban sem volt. Nem hiba, de érdemes lehet a weboldalon jelezni, hogy a gyakorlás itt főleg emelt szintű.
2. **3.3 emelt:** az egyetlen emelt feladat (2022. okt. 7.) valójában számhalmazos kérdés, és az 1.2-höz is be van sorolva.
3. **Feladattérkép, 2023. okt. 18. b)** (8 pont) normálalakhoz van sorolva, pedig a feladat lényege a henger felszíne; az átváltás csak egy pont belőle.
4. **Feladattérkép, 2026. okt. 14.:** a hivatalos pontozás a) 3, b) 2, c) 2, d) 4 (már a 2. témakör tervében is jeleztem).
5. **Feladattérkép, 2025. máj. emelt 9. a):** oszthatósághoz van sorolva, de a feladat számjegyek összeszámlálása (a 2.1 E videó fejtörője lett belőle).

## 8. Sorrend
1. ☑ A terv jóváhagyása.
2. ☑ Motor: létra → 3.1 (4 videó): `content.js`, forgatókönyv, csúszkás előnézet.
3. ☑ Motor: vessző → 3.4 (3 videó).
4. ☑ 3.3 (2 videó) – új motorelem nem kell.
5. ☑ Motor: helyiérték-táblázat → 3.2 (2 videó).
6. ☐ Hangfelvétel, végleges videók, feltöltés (altémánként is mehet).

A 3.4 azért jön a 3.3 és a 3.2 előtt, mert érettségin sokkal gyakoribb.

## 9. Döntések
1. **3.2:** két külön videó marad (rövid középszintű + emelt).
2. **3.3 E:** külön videó marad, érettségi feladat nélkül is (a √2 bizonyítása szóbeli tétel).
