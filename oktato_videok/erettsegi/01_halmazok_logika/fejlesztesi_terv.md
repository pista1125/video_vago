# Fejlesztési terv – Érettségi felkészítő · 1. Halmazok és logika

Forrás: `skillup-academy/src/components/math/graduation/topics/01-halmazok-logika/` (theory, examples, quiz).
Érettségi feladatok: a 2020–2026-os hivatalos (OH) feladatlapok és javítási útmutatók, a weboldal feladattérképe alapján (`taskMap/ohTaskMap.json`).
Állapot: **terv, jóváhagyásra vár** (2026-12-19).

## 1. Milyen videók készülnek?

A döntés alapja: 13 középszintű és 13 emelt szintű feladatsorból hányban szerepelt az altéma (2020–2026; a 2025. októberi sor nincs meg).

| Altéma | Közép | Emelt | Középszintű videók | Emelt kiegészítő videók |
|---|---|---|---|---|
| 1.1 Halmazműveletek, Venn-diagram | **13 / 13** | 10 / 13 | tananyag + feladatmegoldás | 1 videó |
| 1.2 Számhalmazok, intervallumok | 0 / 13 | 2 / 13 | **csak tananyag** (a végén 3 rövid feladattal) | 1 videó |
| 1.3 Matematikai logika | **9 / 13** | 7 / 13 | tananyag + feladatmegoldás | 1 videó |
| 1.4 Tételek és bizonyítások | 1 / 13 | 2 / 13 | **csak tananyag** (a végén 4 feladattal) | tananyag + feladatmegoldás |

**Összesen: 6 középszintű + 5 emelt szintű videó.**

- **Az 1.2-höz nem kell külön gyakorló videó.** Középszinten önálló feladatként egyszer sem volt, csak más feladatok részeként (pl. függvény értelmezési tartománya). A tudás viszont kell a későbbi témakörökhöz.
- **Az 1.4-hez középszinten nem kell külön gyakorló videó.** Egyetlen 3 pontos részfeladat volt (2026. május, 14. d), ez bekerül a tananyagvideóba.
- **Az emelt anyag külön videó**, nem a középszintű vége. Így a középszintű diák nem fut bele számára fölösleges részbe, az emelt szintű pedig mindkettőt megnézi.

## 2. Közös felépítés

Ugyanaz a sablon, mint a 8. osztálynál: kamerás bevezető (01.mp4) → 3. intro → lecke a 02. diától (02.mp3…).
Egyes szám („próbáld ki”), kézírás + ceruza, nincs AI-hang.

**Tananyagvideó (10–13 perc):** fejtörő a bevezetőben → „Hol jön elő az érettségin?” → magyarázat → tipikus hibák → „Most te jössz!” → összefoglalás.

**Feladatmegoldó videó (12–16 perc):** feladatonként kártya → ⏸ „állítsd meg” → ötlet → megoldás → bekeretezett válasz → tipikus hiba.

Újdonság az érettségi videóknál:
- **Forrásjelzés a feladatkártyán**, pl. „2024. október · 3. feladat · 2 pont”. A szám és a szöveg pontosan a hivatalos feladatlapé.
- **„Mire jár a pont?” sor** a megoldás végén, a hivatalos javítási útmutató alapján.
- A feladatok a vizsga szerint haladnak: **I. rész → II. rész**.

## 3. Középszintű videók

### 1.1 Tananyag – Halmazok, halmazműveletek, Venn-diagram (kb. 13 perc)
Fejtörő: „100 embert megkérdeztek. 70-en szeretik a kávét, 60-an a teát, és mindenki szeret legalább egyet. De 70 + 60 = 130! Hogy lehet ez?” (válasz a 10. dián: 30-an szeretik mindkettőt)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | köszönés, fejtörő, témalista | – |
| 2 | Hol jön elő az érettségin? | minden vizsgált sorban volt; I. rész 2–4 pont, II. rész 4–8 pont | – |
| 3 | Halmaz, elem, részhalmaz | gyors ismétlés, ∈ és ⊆, üres halmaz | – |
| 4 | Metszet és unió | „és” / „vagy”; A = {1; 2; 4; 6}, B = {2; 3; 6; 9} | venn + satírozás |
| 5 | Különbség | A \ B ≠ B \ A | venn + satírozás |
| 6 | Komplementer | alaphalmaz, A komplementere = U \ A | venn + satírozás |
| 7 | Diszjunkt és egymásba ágyazott halmazok | A ∩ B = ∅; B ⊆ A esetén mi az unió és a metszet | venn |
| 8 | A Venn-diagram 4 tartománya | csak A, mindkettő, csak B, egyik sem | venn |
| 9 | Szita két halmazra | miért kell levonni a közös részt? | venn |
| 10 | A videó eleji fejtörő | 70 + 60 − 100 = 30 | venn |
| 11 | Három halmaz: belülről kifelé | 40 fős tábor: úszás 22, foci 18, tánc 15; párok 8, 7, 5; mindhárom 3 | 3 halmazos venn |
| 12 | A tábor végigszámolva | 5, 4, 2 → 10, 8, 6 → összesen 38, kívül 2 | 3 halmazos venn |
| 13 | Szita három halmazra | 55 − 20 + 3 = 38, ugyanaz jön ki | – |
| 14 | A „csak” szó csapdája | „angolt és németet” ≠ „csak angolt és németet” | venn |
| 15 | Oszthatóság: a legkisebb közös többszörös kell | 100-ig hány szám osztható 6-tal vagy 8-cal? 16 + 12 − 4 = 24 (nem 48-cal, hanem 24-gyel) | – |
| 16 | Most te jössz! | 30 vevő, 22 fehér, 17 rozskenyér → 9 (2024. okt. 3.) | – |
| 17 | Összefoglalás | képletek, kitöltési sorrend | – |

### 1.1 Feladatmegoldás (kb. 16 perc, 34 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. okt. 1. | 3 | {1; 2; 3; 4} és {1; 2; 4; 8}: ∩, ∪, \ | {1; 2; 4}, {1; 2; 3; 4; 8}, {3} |
| 2 | 2023. máj. 3. | 3 | egyjegyű prímek (A) és 3-mal oszthatók (B): B komplementere és A \ B | {1; 2; 4; 5; 7; 8}, {2; 5; 7} (csapda: az 1 nem prím) |
| 3 | 2022. máj. 1. | 2 | B visszakeresése A-ból, a metszetből és az unióból | {1; 2; 3; 4} |
| 4 | 2026. okt. 5. | 3 | 67 fő, 40 sportol, 24 zenél, 10 mindkettő: hányan egyiket sem? | 13 |
| 5 | 2021. okt. 18. a) | 4 | kétszer annyi matekos, mint fizikás; 15 diák, 6 közös | 8 |
| 6 | 2026. máj. 14. a), b) | 6 | 2-vel, 3-mal, 5-tel oszthatók 50 alatt; C \ (A ∪ B), és egy satírozott rész felírása | {5; 25; 35}; (A ∩ B) \ C |
| 7 | 2020. máj. 17. b) | 6 | 3000 fa, három jelölés, teljes halmazábra | 59 jelölt, 2941 jelöletlen |
| 8 | 2022. okt. 16. b) | 7 | 33 fő, három program, x a közepén: egyenlet | 3 |
| 🏠 | 2025. máj. 16. c) | 8 | Alfa, Béta, Gamma szolgáltató | 10 (a videóban csak a végeredmény) |

### 1.2 Tananyag – Számhalmazok, intervallumok (kb. 12 perc, külön gyakorló videó nélkül)
Fejtörő: „Melyik a legnagyobb szám, amelyik kisebb 5-nél? 4,9? 4,99? 4,999?” (válasz a 7. dián: nincs ilyen, ezért kell a nyílt intervallum)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Mire kell ez az érettségin? | ritkán önálló feladat, de ott van az egyenlőtlenségekben és a függvényeknél | – |
| 3 | ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ | a 0 természetes szám, de nem pozitív | venn |
| 4 | Racionális vagy irracionális? | véges / szakaszos / nem szakaszos tizedestört | – |
| 5 | Előbb egyszerűsíts! | √9 = 3, √2 · √8 = 4, √12 irracionális | – |
| 6 | Mi az intervallum? | zárt [a; b], nyílt ]a; b[, félig nyílt; a másik jelölés: (a; b) | számegyenes |
| 7 | Nyílt végpont, végtelen | a fejtörő válasza; a ∞ felől mindig nyílt | számegyenes |
| 8 | Metszet | A = [−3; 4[, B = ]1; 6] → ]1; 4[ | számegyenes, 3 sáv |
| 9 | Unió | [−3; 6] | számegyenes |
| 10 | Különbség: a legtöbb hiba helye | [−3; 1], mert az 1 nincs B-ben | számegyenes |
| 11 | Komplementer | minden végpont átfordul | számegyenes |
| 12 | Hány részhalmaz? | 2ⁿ, döntési fa; nem n²! | döntési fa |
| 13 | Most te jössz! 1. | A = ]−1; 4], B = [2; 7[ → metszet, unió, A \ B | számegyenes |
| 14 | Most te jössz! 2–3. | a metszet egész elemei: 2, 3, 4 · 32 részhalmaz → 5 elem | – |
| 15 | Összefoglalás | – | – |

### 1.3 Tananyag – Matematikai logika (kb. 12 perc)
Fejtörő: „Anyukád azt mondja: ha megírod a leckét, mehetsz moziba. Nem írtad meg, mégis mehettél. Hazudott?” (válasz a 8. dián: nem)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | igaz-hamis, tagadás, megfordítás: 2–5 pont | – |
| 3 | Állítás vagy nem? | kérdés, felszólítás, „x + 3 = 7” | I/H jelek |
| 4 | Tagadás | „x < 5” tagadása „x ≥ 5”; „legalább 3” → „legfeljebb 2” | számegyenes |
| 5 | „És” | csak I–I esetén igaz | igazságtáblázat |
| 6 | „Vagy” | a matematikában megengedő | igazságtáblázat |
| 7 | „Ha…, akkor…” | egyetlen esetben hamis | igazságtáblázat |
| 8 | A videó eleji fejtörő | hamis előtag → az ígéret nem sérült | – |
| 9 | Megfordítás | igaz állítás megfordítása lehet hamis (6-tal osztható → páros) | venn |
| 10 | „Akkor és csak akkor” | mindkét irány kell | – |
| 11 | „Minden” és „van olyan” | egy ellenpélda cáfol, egy jó példa igazol | – |
| 12 | A tagadásuk | „minden” ↔ „van olyan” + a tulajdonság tagadása | – |
| 13 | A leggyakoribb hiba | „minden” tagadása nem „egyik sem” | – |
| 14 | Most te jössz! | „Minden páros szám osztható 4-gyel.” Igaz? Tagadd! Fordítsd meg! | – |
| 15 | Összefoglalás | – | – |

### 1.3 Feladatmegoldás (kb. 13 perc, 24 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. máj. 5. | 2 | három oszthatósági „ha…, akkor…” | H (pl. 8), I, H (pl. 4) |
| 2 | 2021. máj. 5. | 2 | „Volt olyan nap, amikor esett” tagadásai | B és C |
| 3 | 2023. máj. 9. | 2 | „Minden út Rómába vezet” tagadásai | B és D |
| 4 | 2026. okt. 9. | 2 | rombusz, paralelogramma, deltoid | I, H, I |
| 5 | 2023. okt. 15. b) | 4 | kételemű halmazok uniója; kétjegyű négyzetszámok | H, I |
| 6 | 2025. máj. 14. c) | 2 | felező átlók ⟹ rombusz? | H (pl. téglalap, amely nem négyzet) |
| 7 | 2022. máj. 18. a), b) | 5 | három halmazos állítás + egy megfordítás | I, I, H; a megfordítás H |
| 8 | 2024. okt. 15. c), d) | 5 | tengelyes ⟹ középpontos szimmetria, és a megfordítása | H (húrtrapéz), H (paralelogramma) |
| 🏠 | 2023. máj. 13. d) | 2 | az (x + 3)² − 2,25 függvény értékkészlete az összes valós szám? | H |

### 1.4 Tananyag – Tételek és bizonyítások (kb. 12 perc, külön gyakorló videó nélkül)
Fejtörő: „n² + n + 41. Beírom az 1-et: 43, prím. A 2-t: 47, prím. 39-ig minden szám prímet ad. Akkor mindig prím lesz?” (válasz az 5. dián: n = 40-nél 41 · 41)

| # | Dia | Tartalom |
|---|---|---|
| 1 | Kamerás bevezető | – |
| 2 | Mit kérhetnek az érettségin? | „Bizonyítsa be!”, „Válaszát indokolja!”; az indoklás pontot ér |
| 3 | Axióma, definíció, tétel, sejtés | mindegyikre egy-egy példa |
| 4 | Feltétel és állítás | a „ha…, akkor…” két része |
| 5 | Példa és ellenpélda | a fejtörő válasza: 39 jó példa sem bizonyítás |
| 6 | Így írd fel betűkkel | páros: 2k, páratlan: 2k + 1, egymást követők: n − 1, n, n + 1 |
| 7 | Első bizonyítás | két egymást követő páratlan szám összege osztható 4-gyel |
| 8 | Két szám, két betű | 2a + 1 és 2b + 1, nem kétszer 2k + 1 |
| 9 | Egyenlőtlenség teljes négyzettel | x² − 6x + 11 = (x − 3)² + 2 > 0 |
| 10 | Hol a hiba? 2 = 1 | nullával osztottunk |
| 11 | Most te jössz! 1–2. | „2-vel és 6-tal osztható ⟹ 12-vel is”: hamis (6) · három egymást követő egész összege 3n |
| 12 | Most te jössz! 3. | x² − 10x + 27 = (x − 5)² + 2 > 0 |
| 13 | Érettségi feladat | 2026. máj. 14. d) (3 pont): nincs csupa azonos jegyű háromjegyű szám, amely 2-vel, 3-mal és 5-tel is osztható |
| 14 | Összefoglalás | – |

## 4. Emelt szintű kiegészítő videók (második ütem)

| Videó | Tartalom | Érettségi feladatok a végén |
|---|---|---|
| **1.1 E** (kb. 13 perc) | műveleti tulajdonságok; De Morgan és bizonyítása; legalább / legfeljebb feladatok; ismeretlen hármas metszet | 2022. máj. 3. a) → 15 és 31 · 2026. máj. 3. a) → 80 · 2023. máj. 7. c) → 90 |
| **1.2 E** (kb. 12 perc) | 2ⁿ bizonyítása; végtelen halmazok, párba állítás; ℚ megszámlálható, ℝ nem | 2021. okt. 4. a) → 2¹⁰ = 1024 · 2022. okt. 7. a) |
| **1.3 E** (kb. 13 perc) | kontrapozíció; szükséges és elégséges feltétel; kizáró „vagy”; a „ha…, akkor…” tagadása | 2021. okt. 1. b), c) · 2024. máj. 2. c) · 2024. okt. 1. d) → A igaz, B hamis, C nem dönthető el |
| **1.4 E tananyag** (kb. 15 perc) | indirekt bizonyítás: √2, végtelen sok prím; skatulyaelv; teljes indukció (dominó); hogyan mondd el a szóbelin | – |
| **1.4 E feladatmegoldás** (kb. 13 perc) | skatulyaelv maradékokkal és négyzetben (saját, érettségi szintű); indukció: 1 + 3 + … + (2n − 1), 3 osztja 4ⁿ − 1-et | 2023. okt. 9. b), c) (12 pont) |

A diák és a szövegek az `emelt_tananyag/` és az `emelt_feladatmegoldas/` mappák forgatókönyveiben vannak. Az 1.2 E-be a 2022. okt. 7. b) is bekerült (4 él).

## 5. Mappák és nevek
```
oktato_videok/erettsegi/01_halmazok_logika/
  fejlesztesi_terv.md                     (ez a fájl)
  01_halmazmuveletek/   tananyag/  feladatmegoldas/  emelt_tananyag/
  02_szamhalmazok/      tananyag/                    emelt_tananyag/
  03_logika/            tananyag/  feladatmegoldas/  emelt_tananyag/
  04_bizonyitas/        tananyag/                    emelt_tananyag/  emelt_feladatmegoldas/
```
- Minden mappában `content.js` + `forgatokonyv.md`; a hang és a videó ugyanúgy kerül ide, mint a 8. osztálynál.
- Fájlnév pl. `erettsegi_1_1_halmazmuveletek`, `erettsegi_1_1_halmazmuveletek_feladatmegoldas`.
- A felirat az intróban: „Érettségi · 1. Halmazok és logika · 1.1”; az emelt videóknál „Emelt szint” jelzéssel.

## 6. Amit a motorba be kell építeni
*Minden sor kész (2026-12-19).*

| Mit | Mihez | Mikor |
|---|---|---|
| Venn-satírozás (`shade`), három halmazra is | 1.1 tananyag és feladatok; a 8. osztály 3. altémája is erre vár | az első render előtt |
| Forrás és pontszám a feladatkártyán | minden feladatmegoldó videó | az első render előtt |
| Három sáv a számegyenesen (A, B, eredmény) | 1.2 | 1.2 előtt, ki kell próbálni |
| Döntési fa | 1.2, 12. dia | 1.2 előtt |
| Dominósor, tört alakú képletek | emelt videók | második ütem |

Az igazságtáblázathoz, a halmazábrához és a skatulyákhoz már megvan az elem.

## 7. Weboldal: bekötés a „Videótár” fülre
A fül minden érettségi altémánál megvan, jelenleg a „Hamarosan” kártyát mutatja. Kulcsok: `e-halmazmuveletek`, `e-szamhalmazok-intervallumok`, `e-logika`, `e-bizonyitas`.
- A `scripts/video/prepare-video.mjs` csak `N_osztaly` mappát fogad el, az `erettsegi` mappára is fel kell készíteni.
- A nyilvántartásban nincs szint, ezért az emelt videó középszinten is megjelenne. Kell egy `level` mező és szűrés (a második ütem előtt).

**A tananyagban talált hibák, amelyeket a videók előtt javítani kell:**
1. **Megfordítás:** az 1.3 szerint ez „már nem középszintű”. A 2024. októberi középszintű vizsgán viszont 3 pontért kérték (15. d), és 2022 májusában is szerepelt (18. b). A videóban benne lesz.
2. **Szóbeli pontszáma:** az 1.4 tananyag 25 pontot ír, a weboldal többi része 35-öt.
3. **Gyakoriság:** az 1.2 az intervallumokat az I. rész „állandó” feladatának nevezi, a feladattérkép szerint viszont 2020 óta nem volt ilyen önálló középszintű feladat.
4. **Jelölés:** az 1.1 `[1; 3)`, az 1.2 `[1; 3[` alakot használ. A videókban végig a szögletes lesz.

## 8. Sorrend
1. ✅ A terv jóváhagyása.
2. ✅ 1.1 tananyag + feladatmegoldás: `content.js`, forgatókönyv.
3. ✅ Motor: satírozás, forrásjelzés, három sáv, döntési fa. Minden dia állóképen ellenőrizve (`kockak`), az 1.1 4. és 12. diája mozgásban is. ☐ A teljes hang nélküli előnézet (`elonezet.mp4`) még nem készült el.
4. ✅ 1.3 tananyag + feladatmegoldás: `content.js`, forgatókönyv.
5. ✅ 1.2 és 1.4 tananyag: `content.js`, forgatókönyv.
6. ☐ Hangfelvétel, végleges videók, feltöltés a Videótárba (altémánként is mehet).
7. ✅ Emelt kiegészítők: mind az 5 videó `content.js`-e és forgatókönyve (2026-12-19). ☐ Hangfelvétel, végleges videók.

Az 1.3 azért jön az 1.2 előtt, mert jóval gyakoribb a vizsgán.
