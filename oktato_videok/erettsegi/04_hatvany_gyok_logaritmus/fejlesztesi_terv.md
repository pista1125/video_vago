# Fejlesztési terv – Érettségi felkészítő · 4. Hatvány, gyök, logaritmus

Forrás: `skillup-academy/src/components/math/graduation/topics/04-hatvany-gyok-logaritmus/` (theory, examples, quiz).
Érettségi feladatok: a 2020–2026-os hivatalos (OH) feladatlapok és javítási útmutatók, a weboldal feladattérképe (`taskMap/ohTaskMap.json`) alapján. A szövegek és a pontszámok a feladatlapokkal egyeztetve, a végeredmények számítógéppel is ellenőrizve.
Állapot: **mind a 12 videó content.js-e, forgatókönyve és csúszkás előnézete kész** (2026-12-22; a 4.1 E és a 4.2 E szétválasztva, és minden altémához külön feladatmegoldó videó is készült, lásd a fájl végén). Hang még nincs. Ahol a terv és a content.js eltér, a content.js az érvényes.

## 1. Milyen videók készülnek?

13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (a 2025. októberi sor nincs meg):

| Altéma | Közép | Emelt | Középszintű videók | Emelt kiegészítő videók |
|---|---|---|---|---|
| 4.1 Hatványozás és azonosságai | **8 / 13** | 4 / 13 | tananyag + feladatmegoldás | 4.1 E tananyag + 4.1 E feladatmegoldás |
| 4.2 Négyzetgyök és n-edik gyök | 2 / 13 | 0 / 13 | tananyag + feladatmegoldás | 4.2 E tananyag + 4.2 E feladatmegoldás |
| 4.3 A logaritmus és azonosságai | 4 / 13 | 2 / 13 | tananyag + feladatmegoldás | 4.3 E tananyag + 4.3 E feladatmegoldás |

**Összesen: 6 középszintű + 6 emelt szintű videó** (2026-12-22-i döntés: minden altémához külön tananyag és külön feladatmegoldás, középszinten és emelt szinten is).

- **A 4.1 az I. rész biztos 2 pontja.** 8 sorban volt, mindig ugyanúgy: „írd fel 2 hatványaként”, „mennyi n?”. Ezért a feladatmegoldó videója egy gyors villámkör: 8 rövid feladat, 17 pont.
- **A 4.2 önálló feladatként szinte sosem jön elő**, a gyökös kifejezések viszont minden geometriai és egyenletes feladatban ott vannak. Ezért a tananyagvideó mellé (2026-12-22-i döntés) külön feladatmegoldó videó is kerül: az egyetlen fel nem használt érettségi feladat (2021. okt. 6.) és saját gyakorló feladatok. A másik érettségi feladata (2023. máj. 18. b), öl) már a 3.4-ben szerepelt.
- **Emelt hatvány és gyök: két külön videó** (2026-12-22-i döntés; eredetileg egy közös volt). Az emelt sorokban a hatványozás 4-szer volt, de mindig sorozatos feladat részeként (9. témakör), a gyökök egyszer sem. Mindkét videó főleg a szóbelire és a II. rész átalakításaira készít fel.
- **A logaritmus és a 6. témakör határa.** Az exponenciális és a logaritmusos *egyenletek* a 6. témakörbe tartoznak (6.6, 6.7: 11 + 1 középszintű sor). Ide csak az kerül, amihez a logaritmus fogalma és a számológép kell: a „képletes” szöveges feladatok (kutyaév, légnyomás, népesség, baktériumok). A 6.6 videó ezekre majd visszautal, és a többi exponenciális feladatból válogat.

## 2. Közös felépítés
Ugyanaz, mint az előző témaköröknél: kamerás bevezető → 3. intro → lecke a 02. diától; egyes szám; forrás és pontszám a feladatkártyán; „Mire jár a pont?” sor; ⏸ megállás; házi kihívás.

**Végigvonuló gondolat: a kitevő kérdése.** Mindhárom altéma ugyanazt a három számot (alap, kitevő, eredmény) mutatja, és mindig más hiányzik:
- 2⁵ = ? → hatványozás (4.1)
- ?⁵ = 32 → gyökvonás (4.2)
- 2^? = 32 → logaritmus (4.3)

Ez egy kis, minden videóban visszatérő ábra (alap–kitevő–eredmény háromszög, a hiányzó helyen „?”).

## 3. Középszintű videók

### 4.1 Tananyag – Hatványozás és azonosságai (kb. 12 perc)
Fejtörő: „Melyik nagyobb: 2¹⁰⁰ vagy 10³⁰? Számológép nélkül!” (válasz a 10. dián: 2¹⁰ = 1024 > 1000, ezért 2¹⁰⁰ = (2¹⁰)¹⁰ > (10³)¹⁰ = 10³⁰)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | köszönés, fejtörő, témalista | – |
| 2 | Hol jön elő az érettségin? | 8 sorban az I. részben, 2 pont; „írd fel 2 hatványaként” | – |
| 3 | Mi a hatvány? | 2⁵ = 2 · 2 · 2 · 2 · 2; alap, kitevő | alap–kitevő–eredmény |
| 4 | Fejből tudd! | 2¹ … 2¹⁰ (1024), 3¹ … 3⁵, 5¹ … 5⁴ | táblázat |
| 5 | Előjel és zárójel | (−2)⁴ = 16, de −2⁴ = −16 | – |
| 6 | Azonos alap | aⁿ · aᵏ = aⁿ⁺ᵏ; aⁿ : aᵏ = aⁿ⁻ᵏ; (aⁿ)ᵏ = aⁿᵏ | kitevők összeadódnak |
| 7 | Azonos kitevő | (a · b)ⁿ = aⁿ · bⁿ; (a / b)ⁿ = aⁿ / bⁿ | – |
| 8 | Nulla és negatív kitevő | a⁰ = 1; a⁻ⁿ = 1 / aⁿ; a negatív kitevő nem negatív számot ad | 2³, 2², 2¹, 2⁰, 2⁻¹ … felezéssel |
| 9 | Tört kitevő | a^(1/2) = √a; a^(m/n) = ⁿ√aᵐ; 8^(2/3) = 4: előbb gyök, aztán hatvány | – |
| 10 | A videó eleji fejtörő | (2¹⁰)¹⁰ > (10³)¹⁰ | – |
| 11 | Közös alapra hozás | 4³ · 8 = 2⁶ · 2³ = 2⁹; 0,25 = 2⁻² | – |
| 12 | Tipikus hibák | 2³ · 2⁴ ≠ 4⁷; (a + b)² ≠ a² + b²; 2⁻³ ≠ −8 | – |
| 13 | Most te jössz! | 2¹⁰⁰ kétszerese → 2¹⁰¹ (2020. okt. 4., 2 pont); (2⁷ · 2⁶) / 2³ = 2ⁿ → n = 10 (2022. okt. 3., 2 pont) | – |
| 14 | Összefoglalás | az öt azonosság egy kártyán | – |

### 4.1 Feladatmegoldás – villámkör (kb. 7 perc, 13 pontnyi érettségi feladat + 2 pontos házi)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. máj. 2. | 2 | hányadik hatványra kell emelni a 2-t, hogy 512-t kapjunk? | 9 |
| 2 | 2020. máj. 3. | 2 | 2⁷ · (2³)⁴ / 2⁵ a 2 hányadik hatványa? | 14 |
| 3 | 2026. máj. 7. | 2 | (2²)⁴ / 8 = 2ⁿ | n = 5 |
| 4 | 2025. máj. 3. | 2 | 2 · (2²)³ / 2⁴ = 2ˣ | x = 3 |
| 5 | 2024. máj. 5. | 2 | a^(1/2) = 4 | a = 16 |
| 6 | 2024. okt. 11. | 3 | mértani sorozat: a₈ = 10²⁰, a₉ = 10²³; hányados és első tag | q = 1000; a₁ = 0,1 |
| 7 | saját | – | ugyanez a három lépés tört és negatív kitevővel: 0,125 · 4³ = 2ⁿ, 27^(2/3) | n = 3; 9 |
| 🏠 | 2021. okt. 8. | 2 | 2ˣ⁻¹ = 16 | x = 5 |

A 2020. okt. 4. és a 2022. okt. 3. a tananyagvideó „Most te jössz!” diáján van. A 7. feladat azért saját, mert az érettségin a tört és negatív kitevő csak egyszer volt, de a II. részben gyakran kell.

### 4.2 Tananyag – Négyzetgyök és n-edik gyök (kb. 12 perc)
Fejtörő: „Hajtsd félbe az A4-es lapot! A fele (A5) pontosan ugyanolyan alakú, mint az egész. Milyen arányú lehet egy ilyen lap oldala?” (válasz a 10. dián: √2 ≈ 1,414)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | önállóan ritkán, de minden geometriai és egyenletes feladatban | – |
| 3 | A négyzetgyök | √a az a nemnegatív szám, amelynek négyzete a; √9 = 3, nem ±3 | négyzet: terület → oldal |
| 4 | √(a²) = \|a\| | √((−5)²) = 5 (visszautalás a 3.3-ra) | – |
| 5 | Az n-edik gyök | ³√(−8) = −2, de ⁴√(−16) nincs; páros és páratlan gyökkitevő | – |
| 6 | Azonosságok | √a · √b = √(ab); √a / √b = √(a/b); a gyökvonás és a tört kitevő | – |
| 7 | Amit nem szabad | √(a + b) ≠ √a + √b (√(9 + 16) = 5, nem 7) | – |
| 8 | Kiemelés a gyökjel alól | √72 = √(36 · 2) = 6√2: a legnagyobb négyzetszám-osztó | – |
| 9 | Bevitel és összevonás | 3√2 = √18; 2√3 + 5√3 = 7√3, de 2√3 + 5√2 nem vonható össze | – |
| 10 | A videó eleji fejtörő | x : 1 = 2 : x → x = √2 | A4 és A5 egymásra |
| 11 | Gyöktelenítés | 6 / √3 = 2√3: bővítés √3-mal | – |
| 12 | Gyökös számok összehasonlítása | 3√2 vagy 2√3? Bevitellel: √18 > √12 | – |
| 13 | Tipikus hibák | √9 = ±3; √(a + b) szétbontása; √a² páros kitevőnél abszolútérték nélkül | – |
| 14 | Most te jössz! | √50 + √8 = 7√2; 10 / √5 = 2√5; ³√(−27) = −3 | – |
| 15 | Összefoglalás | utalás a feladatmegoldó videóra | – |

Az érettségi feladat (2021. okt. 6., kőtömb, régen a 14–15. dián) 2026-12-22-én átkerült a 4.2 feladatmegoldó videóba.

### 4.3 Tananyag – A logaritmus (kb. 13 perc)
Fejtörő: „Hány jegyű a 2¹⁰⁰? Felírni nem tudod, számológép sem írja ki. Mégis megmondható!” (válasz a 11. dián: lg 2¹⁰⁰ = 100 · lg 2 ≈ 30,1, ezért 31 jegyű; visszautalás a 4.1 fejtörőjére)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | I. részben 2 pont; II. részben képletes szöveges feladat, 4–8 pont | – |
| 3 | A hiányzó kitevő | 2^? = 32 → log₂ 32 = 5; a logaritmus egy kitevő | alap–kitevő–eredmény |
| 4 | Számold ki fejben! | log₃ 81 = 4; log₂ (1/8) = −3; lg 1000 = 3; log₅ 1 = 0 | – |
| 5 | Mikor létezik? | log_a b: a > 0, a ≠ 1, b > 0; log₂ (−4) nincs | – |
| 6 | lg és számológép | lg = 10-es alapú; 10ˣ = 30 → x = lg 30 ≈ 1,477 (2022. okt. 7., 2 pont); más alap: log₂ 10 = lg 10 / lg 2 | – |
| 7 | Szorzat és hányados | log (xy) = log x + log y; log (x/y) = log x − log y | – |
| 8 | Hatvány | log xⁿ = n · log x — ezzel lesz a kitevőből szorzó | – |
| 9 | Amit nem szabad | log (x + y) ≠ log x + log y; log x · log y ≠ log (xy) | – |
| 10 | Most te jössz! | log₂ a = 6 → log₂ (2a) = 7 (2024. máj. 8., 2 pont) | – |
| 11 | A videó eleji fejtörő | 100 · lg 2 ≈ 30,1 → 31 jegy | – |
| 12 | Ha az ismeretlen a kitevőben | 1,01ⁿ = 1,5 → n = lg 1,5 / lg 1,01 ≈ 40,7: mindkét oldal lg-ja | – |
| 13 | Logaritmus a valóságban | pH, Richter-skála, decibel: 1 egység = tízszeres | logaritmikus skála |
| 14 | Tipikus hibák | a kitevő elejére rakott lg; kerekítés túl korán; „40,7 év” helyett melyik év? | – |
| 15 | Összefoglalás | – | – |

### 4.3 Feladatmegoldás – képletes feladatok (kb. 11 perc, 28 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. máj. 15. a) | 6 | kutyaév: E = 37 · lg K + 31, E = 70; hány év, hány hónap? | 11 év 4 hónap |
| 2 | 2025. máj. 18. a), b) | 8 | légnyomás p(h) = p(0) · 10^(−0,054h): a Mount Everesten; hol lesz 60 000 Pa? | ≈ 33 700 Pa; ≈ 4200 m |
| 3 | 2023. máj. 15. a), b) | 8 | 8 milliárd fő, évi 1% növekedés: 2100 végén; mikor lesz 12 milliárd? | ≈ 17,4 milliárd; 2063-ban |
| 4 | 2024. okt. 13. b), c) | 6 | baktériumok b(p) = 6 · 1,015ᵖ: 60 perc múlva; hányadik órában éri el a 600 ezret? | ≈ 14 660; a 6. órában |
| 🏠 | 2022. máj. 16. c) | 5 | havonta 1%-ot veszít az autó: hány hónap alatt feleződik? | 69 hónap |

A 2025. máj. 18. d) a 2.2 feladatmegoldásban már szerepelt.

## 4. Emelt szintű kiegészítő videók

### 4.1 E Tananyag – Hatványozás emelt szinten (kb. 9 perc)
Fejtörő: „Mennyi 2^√2? Egyáltalán: mit jelent, ha a kitevő irracionális?” (válasz a 6. dián: közelítő racionális kitevőkkel, 2^1,4; 2^1,41; 2^1,414 … ≈ 2,665)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | a szóbeli tétel: a hatványozás fogalmának kiterjesztése; bizonyítás |
| 3 | Az azonosságok bizonyítása | pozitív egész kitevőre, a definícióból |
| 4 | Miért 1 a 2⁰ és ½ a 2⁻¹? | permanencia-elv; a 0⁰ nincs értelmezve |
| 5 | Tört kitevő | a^(1/n) = ⁿ√a; miért kell a > 0? ((−8)^(1/3) és (−8)^(2/6)) |
| 6 | A videó eleji fejtörő | irracionális kitevő szemléletesen, közelítő sorozattal |
| 7 | Így mondd el a szóbelin | fogalom, kiterjesztés lépései, egy indoklás, saját példa |
| 8 | Nagy hatványok összehasonlítása | 2³⁰⁰ < 3²⁰⁰; Most te jössz: 2⁷⁰ > 5³⁰ |
| 9 | Összefoglalás | – |

Érettségi feladat nincs benne: az emelt sorok hatványos feladatai sorozatos feladatok részei (9. témakör), a 2022. okt. 7. a) az 1.2 E-ben már szerepelt. A tisztán hatványozásos részek a 4.1 E feladatmegoldásban vannak (lásd a fájl végén).

### 4.2 E Tananyag – Gyökök emelt szinten (kb. 10 perc)
Fejtörő: „Számold ki számológép nélkül: √(7 + 4√3) − √3. Egész szám jön ki!” (válasz a 8. dián: √(7 + 4√3) = 2 + √3, ezért az eredmény 2)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | bizonyítás, konjugált, egymásba ágyazott gyök, paraméter |
| 3 | A gyökazonosságok bizonyítása | √a · √b = √(ab): mindkét oldal nemnegatív, és a négyzetük egyenlő; miért kötelező kimondani a nemnegativitást |
| 4 | √(a²) = \|a\| paraméterrel | √(x² − 6x + 9) = \|x − 3\|: esetszétválasztás |
| 5 | Gyöktelenítés konjugálttal | 1/(√3 − √2) = √3 + √2; 4/(3 + √5) = 3 − √5 |
| 6 | Köbgyökös nevező | 1/(∛2 − 1) = ∛4 + ∛2 + 1 (a³ − b³ azonossággal) |
| 7 | √(a ± 2√b) típus | keresünk két számot, amelyek összege a, szorzata b: √(5 ± 2√6) = √3 ± √2 |
| 8 | A videó eleji fejtörő | √(7 + 4√3) = 2 + √3 |
| 9 | Összehasonlítás négyzetre emeléssel | √3 + √5 vagy √2 + √6? 8 + 2√15 > 8 + 2√12 |
| 10 | Most te jössz! | √(11 − 6√2) = 3 − √2; 2/(√5 + √3) = √5 − √3 |
| 11 | Összefoglalás | – |

Emelt érettségi feladat ehhez az altémához nem volt; a 4.2 E feladatmegoldás saját gyakorló feladatokból áll (lásd a fájl végén).

### 4.3 E Tananyag – A logaritmus emelt szinten (kb. 11 perc)
Fejtörő (2026-12-22 óta): „log₂ 3 ≈ 1,58496… Felírható két egész szám hányadosaként?” (válasz a 9. dián: indirekt bizonyítás, 2ᵖ = 3^q lehetetlen, mert a bal oldal páros, a jobb páratlan). A régi fejtörő, a LOG-abc rendszám (2020. máj. 2. c)) érettségi feladat, ezért átkerült a 4.3 E feladatmegoldásba.

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | bizonyítás, alapváltás, átalakítás; az érettségi feladatok a feladatmegoldó videóban |
| 3–4 | Az azonosságok bizonyítása | log (xy) = log x + log y a definícióból (szóbeli tétel) |
| 5 | Alapváltás | log_a b = log_c b / log_c a; bizonyítás |
| 6 | Következmények | log_a b · log_b a = 1; log_(a^k) b = (1/k) · log_a b |
| 7 | Páros kitevő | log x² = 2 · log \|x\|, nem 2 · log x |
| 8 | Paraméteres kifejezés | lg 2 = a, lg 3 = b: lg 12 = 2a + b; lg 5 = 1 − a |
| 9 | A videó eleji fejtörő | log₂ 3 irracionális (indirekt bizonyítás) |
| 10 | Most te jössz! | lg 18 = a + 2b; lg 1,5 = b − a; log₃ 10 = 1/b |
| 11 | Összefoglalás | utalás a feladatmegoldó videóra |

## 5. Mappák és nevek
```
oktato_videok/erettsegi/04_hatvany_gyok_logaritmus/
  fejlesztesi_terv.md                     (ez a fájl)
  01_hatvanyozas/   tananyag/  feladatmegoldas/  emelt_tananyag/  emelt_feladatmegoldas/
  02_gyokok/        tananyag/  feladatmegoldas/  emelt_tananyag/  emelt_feladatmegoldas/
  03_logaritmus/    tananyag/  feladatmegoldas/  emelt_tananyag/  emelt_feladatmegoldas/
```
Fájlnév pl. `erettsegi_4_1_hatvanyozas`, `erettsegi_4_1_hatvanyozas_feladatmegoldas`, `erettsegi_4_1_emelt_hatvanyozas`, `erettsegi_4_1_emelt_hatvanyozas_feladatmegoldas`, `erettsegi_4_2_emelt_gyokok`.
Weboldal-kulcsok: `e-hatvanyozas`, `e-gyokok`, `e-logaritmus`.

## 6. Motor
Az alap–kitevő–eredmény ábra a motorba került: `A.aker` (`engine/abrak.js`). Más új motorelem nem kellett. Az alap–kitevő–eredmény ábra, az A4-es lap, a logaritmikus skála és a „felezős” 2ⁿ-sor saját svg (az `abrak.js` segítőivel), a kitevő `<sup>`, svg-ben `A.fel`. A kiegészítő videók saját svg-i (content.js-ben): a négyzet alakú kert (4.2 F), a kőtömb (a 4.2 tananyagból áthozva), az |x + 2| + |x − 1| grafikonja (4.2 E F).

## 7. A weboldalon talált eltérések
1. **4.2 Gyökök:** a feladattérképen csak 2 középszintű és 0 emelt feladat van hozzá sorolva, pedig gyökös átalakítás sok geometriai és egyenletes feladatban kell. Ez a besorolás logikája szerint rendben van, de a weboldalon a „mennyire fontos” jelzés félrevezető lehet.
2. **2021. máj. emelt 1. b):** a feladatlap szövegében a log₄ 8⁹ tag a pdf-ből kinyerve „log₄ 89”-nek látszik. Ha a weboldalon is így szerepel, javítani kell.
3. **2020. okt. emelt 6. a), 2023. máj. emelt 4. b), 2024. okt. emelt 9. c):** hatványozáshoz is be vannak sorolva, és sorozatos/képletes feladatok részei, de a megoldásuk tisztán hatványozás: ezért a 4.1 E feladatmegoldásba kerültek. A 2020. okt. emelt 6. b) a feladattérképen az exponenciális egyenletekhez (6. témakör) tartozik, képletes feladatként a 4.3 E feladatmegoldásban van; a 6.6 videó erre visszautalhat.

## 8. Sorrend
1. ☑ A terv jóváhagyása.
2. ☑ 4.1 (2 videó) és 4.2 (1 videó).
3. ☑ 4.3 (2 videó).
4. ☑ Emelt kiegészítők (2 videó).
5. ☑ Kiegészítő videók (2026-12-22): 4.2 feladatmegoldás, 4.1 E, 4.2 E és 4.3 E feladatmegoldás (4 videó).
6. ☐ Hangfelvétel, végleges videók, feltöltés.

## 9. Döntések
1. **Emelt hatvány és gyök:** először egy közös videó készült, 2026-12-22-én kettéválasztva: 4.1 E (`01_hatvanyozas/emelt_tananyag/`) és 4.2 E (`02_gyokok/emelt_tananyag/`).
2. **4.3 feladatmegoldás:** a népességes és a baktériumos feladat ide kerül; a 6.6 videó majd visszautal rájuk.
3. **Minden altémához külön feladatmegoldás** (2026-12-22): középszinten és emelt szinten is külön tananyag és külön feladatmegoldó videó. A tananyagok végéről a hivatalos érettségi feladatok átkerültek a feladatmegoldó videókba; ahol kevés a hivatalos feladat, saját, érettségi szintű gyakorló feladatok vannak (a kártyán „Gyakorló feladat”, pontszám nélkül).

## Kiegészítő videók (2026-12-22): minden altémához külön feladatmegoldás

### 4.2 Feladatmegoldás – Négyzetgyök és n-edik gyök (`02_gyokok/feladatmegoldas/`, 14 dia, becslés kb. 9 perc)
Fejtörő: „Egy négyzet alakú kert területe 200 m². Elég-e 56 m kerítés?” (válasz a 7. dián: K = 40√2 ≈ 56,57 m, nem elég)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló feladat | – | √1,44; ³√(−64); ⁴√(1/16); √((−7)²) | 1,2; −4; 1/2; 7 |
| 2 | 2021. okt. 6. | 2 | kőtömb: téglatesttel (45 × 120 × 135 cm) egyenlő térfogatú kocka éle | 90 cm |
| 3 | Gyakorló feladat | – | √98, √48 kihozás; 5√3 bevitel; 5, 3√3, 2√7 sorrendje | 7√2, 4√3; √75; 5 < 3√3 < 2√7 |
| 4 | Gyakorló feladat (fejtörő) | – | 200 m²-es négyzet alakú kert, 56 m kerítés | 40√2 ≈ 56,57 m, nem elég |
| 5 | Gyakorló feladat | – | √12 + √27 − √75; (√5 + √2)(√5 − √2); (√3 + 1)² | 0; 3; 4 + 2√3 |
| 6 | Gyakorló feladat | – | 12/√6; 9/(2√3); (√6 + 3)/√3 | 2√6; 3√3/2; √2 + √3 |
| 7 | Gyakorló feladat | – | ³√16 · ³√4; ⁴√(3⁸); ³√54 − ³√16 | 4; 9; ³√2 |
| 8 | Gyakorló feladat | – | x² − 4x + 1, ha x = 2 + √3 | 0 |
| 🏠 | Gyakorló feladat | – | négyzet átlója 6 cm: oldal, terület | 3√2 cm; 18 cm² |

Áthelyezve: a 2021. okt. 6. (kőtömb) a 4.2 tananyag 14–15. diájáról. A 2023. máj. 18. b) (öl) a 3.4-ben van, itt csak visszautalás.

### 4.1 E Feladatmegoldás – Hatványozás emelt szinten (`01_hatvanyozas/emelt_feladatmegoldas/`, 14 dia, becslés kb. 8 perc, 16 pont)
Fejtörő: „Mi a 3²⁰²⁶ + 7²⁰²⁶ utolsó számjegye?” (válasz az 5. dián: 8)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló feladat | – | (8^(2/3) · 4^(−1/2)) / 16^(3/4); (√a³ · ³√a²) / ⁶√a | 1/4; a² |
| 2 | 2020. okt. 6. a) | 3 | influenza-modell B(t) = L / (1 + (L/B₀ − 1) · 0,75ᵗ), L = 1,5 millió, B₀ = 1000: B(5) | ≈ 4204,98, kb. 4200 beteg |
| 3 | Gyakorló feladat (fejtörő) | – | 3²⁰²⁶ + 7²⁰²⁶ utolsó jegye | 8 |
| 4 | 2023. máj. 4. b) | 7 | mértani sorozat, a₁ = q = 3, az első n tag szorzata 3⁴³⁵ | n = 29 |
| 5 | Gyakorló feladat | – | 31¹¹ vagy 17¹⁴? | 17¹⁴ (31¹¹ < 2⁵⁵ < 2⁵⁶ < 17¹⁴) |
| 6 | 2024. okt. 9. c) | 6 | bₙ = 2 · (−1/2)ⁿ + 2: igazolja, hogy 2bₙ₊₂ − bₙ₊₁ − bₙ = 0 | bizonyítás (az útmutató 2. megoldása) |
| 7 | Gyakorló feladat | – | 2ˣ + 2⁻ˣ ≥ 2 bizonyítása | (t − 1)² ≥ 0; egyenlőség x = 0-nál |
| 🏠 | Gyakorló feladat | – | 3ⁿ⁺² − 2ⁿ⁺² + 3ⁿ − 2ⁿ osztható 10-zel | 10 · 3ⁿ − 5 · 2ⁿ = 10 · (3ⁿ − 2ⁿ⁻¹) |

Nem került bele: 2022. okt. emelt 7. a) (az 1.2 E-ben van). A 4.1 E tananyag példái (2³⁰⁰ vs 3²⁰⁰, 2⁷⁰ vs 5³⁰, 2^√2) nem ismétlődnek.

### 4.2 E Feladatmegoldás – Gyökök emelt szinten (`02_gyokok/emelt_feladatmegoldas/`, 12 dia, becslés kb. 8 perc)
Emelt szintű önálló gyökös érettségi feladat nem volt, ezért minden feladat saját. Fejtörő: „1/(1 + √2) + 1/(√2 + √3) + … + 1/(√99 + √100) = ?” (válasz a 7. dián: 9)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló feladat | – | (√7 + √3)/(√7 − √3) gyöktelenítése | (5 + √21)/2 |
| 2 | Gyakorló feladat | – | √(x² + 4x + 4) + √(x² − 2x + 1) esetekre bontva | −2x − 1 (x < −2); 3 (−2 ≤ x < 1); 2x + 1 (x ≥ 1) |
| 3 | Gyakorló feladat | – | √(6 + 2√5) − √(6 − 2√5) | 2 |
| 4 | Gyakorló feladat | – | √10 − 3 vagy 3 − √8? | 3 − √8 a nagyobb |
| 5 | Gyakorló feladat (fejtörő) | – | teleszkópos összeg 99 taggal | 9 |
| 6 | Gyakorló feladat | – | (a − b)/(√a − √b) − (a√a + b√b)/(a − √(ab) + b) | 0 |
| 7 | Gyakorló feladat | – | ³√(2 + √5) + ³√(2 − √5) = 1 bizonyítása | x³ + 3x − 4 = 0 ⟹ x = 1 |
| 🏠 | Gyakorló feladat | – | 1/(√2 + √3 + √5) gyöktelenítése | (2√3 + 3√2 − √30)/12 |

### 4.3 E Feladatmegoldás – A logaritmus emelt szinten (`03_logaritmus/emelt_feladatmegoldas/`, 12 dia, becslés kb. 8 perc, 18 pont)
Fejtörő: „Egy porszívó 70 dB. Két porszívó 140 dB?” (válasz a 7. dián: ≈ 73 dB). Logaritmusos és exponenciális egyenlet csak az azonosságok miatt (2021. máj. 1. b)), a többi a 6. témakörben.

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló feladat | – | log₃ 7 · log₇ 81; 2^(log₂ 5 + log₄ 9) | 4; 15 |
| 2 | 2021. máj. 1. b) | 6 | 2 log₄ x² + 3 log₄ x³ = log₄ x⁴ + log₄ 8⁹ | x = 8 |
| 3 | Gyakorló feladat | – | log₂ 3 = p: log₁₂ 18 = ? | (1 + 2p)/(2 + p) |
| 4 | 2020. máj. 2. c) | 6 | LOG-abc rendszám, logₐ b = c | 19 |
| 5 | Gyakorló feladat (fejtörő) | – | decibel L = 10 · lg (I/I₀): két 70 dB-es porszívó; hány ad 80 dB-t? | ≈ 73,0 dB; 10 |
| 6 | 2020. okt. 6. b) | 6 | influenza-modell: mikor lesz a lakosság 10%-a beteg? | 0,75ᵗ = 9/1499, t ≈ 17,78, kb. 18 nap |
| 7 | Gyakorló feladat | – | log₂ 3 vagy log₃ 5? | log₂ 3 > 3/2 > log₃ 5 |
| 🏠 | Gyakorló feladat | – | logₐ b + log_b a ≥ 2 (a, b > 1) | t + 1/t ≥ 2 |

Áthelyezve: a 2020. máj. 2. c) (rendszám, a régi fejtörő) és a 2021. máj. 1. b) a 4.3 E tananyag 9–11. diájáról; helyükre új fejtörő (log₂ 3 irracionális) és egy rövid „Most te jössz!” került.
