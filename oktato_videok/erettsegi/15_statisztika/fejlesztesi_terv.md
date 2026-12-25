# Érettségi felkészítő – 15. Statisztika: fejlesztési terv

Állapot: **mind a 12 videó forgatókönyve és csúszkás előnézete kész** (2026-12-25, a diák állóképen átnézve; hang még nincs). A tervet a tanár 2026-12-24-én hagyta jóvá.

## 1. Videók
13 középszintű és 13 emelt szintű feladatsorból (2020–2026) ennyiben szerepelt az altéma. A „még feldolgozható” oszlop azokat a részfeladatokat számolja, amelyek egyik kész videóban (1–12. témakör) sem szerepelnek, és itt a helyük.

| Altéma | Közép | Emelt | Még feldolgozható, közép | Még feldolgozható, emelt | Videók |
|---|---|---|---|---|---|
| 15.1 Adatok rendezése és ábrázolása | 10 / 13 | 2 / 13 | 8 (29 p) | 0 (0 p) | 4 videó |
| 15.2 Középértékek és szóródás | 13 / 13 | 11 / 13 | 24 (87 p) | 12 (52 p) | 4 videó |
| 15.3 Statisztikai elemzés és manipuláció | 2 / 13 | 1 / 13 | 2 (4 p) | 0 (0 p) | 4 videó |

**Összesen: 6 középszintű + 6 emelt szintű videó.** Minden altéma külön kapja a négy videót (tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás), összevonás nincs. Ahol kevés a hivatalos feladat, saját, érettségi szintű „Gyakorló feladat” egészíti ki (forrás és pont nélkül).

## 2. Közös felépítés és ábrák
- **Közös ábra (`diagram.js`)**: oszlop- és sávdiagram (állítható, csonkítható tengellyel), kördiagram a középponti szögekkel, vonaldiagram, hisztogram, dobozdiagram; az oszlopok nőnek, a körcikkek sorban jelennek meg.
- **Visszatérő elem: „adatsor – rendezés – mutató – mit jelent?”**: a kiszámolt számot mindig egy mondatban értelmezzük is.
- **Kvartilisek:** az alsó és a felső fél mediánja, páratlan elemszámnál a középső adat kimarad (a weboldal tananyaga is így tanítja; a feladatoknál a javítási útmutatóval egyeztetjük).
- A szórást a képletből, táblázatban vezetjük le, utána megmutatjuk az ellenőrzést számológéppel.
- A valós adatnak látszó példák kitalált, kerek számok; létező cég vagy személy nem szerepel.
- Ismétlés elkerülése: a százalékszámítás a 7.2-ben, a közepek közti egyenlőtlenség a 6.8-ban szerepelt.

## 3. Altémák
A fejtörő a tananyagvideóé (a válasz a lecke egyik diáján jön); a másik három videó saját, ettől különböző fejtörőt kap.

### 15.1 Adatok rendezése és ábrázolása
- Fejtörő: egy iskolai kördiagramon a „busszal jár” cikk szöge 126°, és ez 14 diákot jelent. Hány diákot kérdeztek meg? (40-et: a 126° a teljes kör 35%-a)
- Tananyag: gyakoriság, relatív gyakoriság, oszlop-, kör- és vonaldiagram készítése és leolvasása, a középponti szög, osztályba sorolás.
- Emelt: hisztogram egyenlő és egyenlőtlen osztályokkal, kumulált gyakoriság, diagramválasztás indoklással, kétszempontos táblázat.
- Emelten nincs szabad hivatalos feladat: az emelt feladatmegoldó gyakorló feladatokból áll.

### 15.2 Középértékek és szóródás
- Fejtörő: egy cégnél 9 dolgozó 400 ezer, a főnök 3,4 millió forintot keres. Igaz-e a hirdetés, hogy „nálunk az átlagfizetés 700 ezer forint”? (igaz, mégsem keres senki ennyit: a medián 400 ezer)
- Tananyag: átlag, súlyozott átlag, medián, módusz, terjedelem, szórás; hiányzó adat visszakeresése; a dobozdiagram leolvasása.
- Emelt: dobozdiagram készítése, a mutatók változása eltoláskor és szorzáskor, a szórásnégyzet gyorsított képlete, összevont adatsorok, kiugró érték.
- A témakör legfontosabb altémája: mind a 13 középszintű lapon szerepelt. A sok feladat miatt a feladatmegoldóban a típusok képviselői kapnak helyet: táblázat, szórás, hiányzó adat, összevont átlag, dobozdiagram.

### 15.3 Statisztikai elemzés és manipuláció
- Fejtörő: két oszlop közül a második kétszer akkorának látszik, mégis csak 4%-kal nagyobb az értéke. Hogyan lehet? (a tengely 48-tól indul: az 50 oszlopa 2, az 52-é 4 egység magas)
- Tananyag: adatsorok összehasonlítása, átlag vagy medián, csonkított tengely, torz piktogram, százalék és százalékpont, együttjárás és ok-okozat.
- Emelt: mintavétel és reprezentativitás, a Simpson-paradoxon, nagy adathalmazok és a haranggörbe, összetett állítások bírálata.
- Új anyag, 2024 óta szerepel a vizsgán: középszinten két hivatalos feladat van (4 pont), emelten nincs szabad feladat, a többi gyakorló feladat.

## 4. Mappák és nevek
```
oktato_videok/erettsegi/15_statisztika/
  diagram.js   (közös diagramok)
  01_adatok_diagramok/  02_kozepertekek_szoras/  03_statisztikai_elemzes/   (mindegyikben: tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_15_N_<nev>`, `…_feladatmegoldas`, `erettsegi_15_N_emelt_<nev>`, `…_feladatmegoldas`. Kurzus: `'Érettségi · 15. Statisztika'`, emelt: `'Érettségi · Emelt szint · 15. Statisztika'`. Weboldal-kulcsok: `e-adatok-diagramok`, `e-kozepertekek-szoras`, `e-statisztikai-elemzes`. Forrás tananyag: `skillup-academy/src/components/math/graduation/topics/15-statisztika/`.

## 5. Ellenőrzés
- Minden végeredmény számítógéppel ellenőrizve; a feladatok szövege és pontozása a hivatalos lapról és a javítási útmutatóból.
- Minden dia állóképen átnézve, a mozgó ábrák közül altémánként legalább egy próbavideón is.
- Hivatalos feladat felhasználása előtt keresés a kész videókban: egy feladat csak egyszer szerepel.

## 6. Eldöntendő kérdések
Nincs.

## 7. Sorrend
1. ☑ A terv jóváhagyása (2026-12-24). 2. ☑ A közös ábrafájl (`diagram.js`) elkészítése és képi próbája, hogy az altémák ne külön-külön rajzolják újra. 3. ☑ 15.1–15.3 videói (2026-12-25). 4. ☐ Hangfelvétel.

## 8. Feladatleltár
A weboldal feladattérképéből, összevetve az 1–12. témakör kész videóival. A feladatmegoldókba a legjellemzőbbek kerülnek (középszinten 7–9, emelten 6–8), a többi „további gyakorlásra” egy dián. A leírás mindig az egész feladaté, nem csak a felsorolt részé.

### 15.1 Adatok rendezése és ábrázolása
**Középszint – feldolgozható (8 részfeladat, 29 pont):**
- 2020. máj. 14. a) 3 p – Súlylökés-táblázat: kitöltés, átlag és szórás, golyó átmérője tömegből
- 2020. okt. 18. c) 3 p – Acélszög mint összetett forgástest: hossz, darabszám tömegből; gyakorisági adatok
- 2021. okt. 7. 3 p – Osztályzatok gyakoriságának oszlopdiagramja
- 2022. máj. 11. 3 p – Szavazási arányok kördiagramja
- 2022. máj. 14. a) 3 p – Osztálylétszámok diagramról: százalék, terjedelem, átlag, szórás; súlyozott átlag
- 2022. okt. 16. a) 5 p – Osztályzatok pontszámból és kördiagram; háromhalmazos szita; széksorok számtani sorozattal
- 2023. máj. 16. d) 4 p – Érettségi csoport: feladatválasztás aránya, jegyek statisztikája, kördiagram, kiválasztás
- 2025. máj. 18. c) 5 p – Légnyomás exponenciális képlettel, magasság logaritmussal; kördiagram; sorbaállítás

*Középszint, másik altéma dolgozza fel:* 2020. máj. 7. (→ 15.2); 2022. máj. 14. b) (→ 15.2); 2024. máj. 4. (→ 15.3); 2024. okt. 17. d) (→ 15.2); 2025. máj. 8. (→ 15.2); 2026. máj. 17. a) (→ 15.3).


*Emelt szint, már szerepel (csak visszautalás):* 2026. okt. 4. a) (7.2 emelt_feladatmegoldas).

*Emelt szint, másik altéma dolgozza fel:* 2022. okt. 3. a) (→ 15.2).

### 15.2 Középértékek és szóródás
**Középszint – feldolgozható (24 részfeladat, 87 pont):**
- 2020. máj. 7. 3 p – Életkorok terjedelme, módusza, mediánja kördiagramról
- 2020. máj. 14. b) 3 p – Súlylökés-táblázat: kitöltés, átlag és szórás, golyó átmérője tömegből
- 2020. okt. 11. 3 p – Négy adat átlaga és szórása
- 2020. okt. 18. d) 4 p – Acélszög mint összetett forgástest: hossz, darabszám tömegből; gyakorisági adatok
- 2021. máj. 6. 4 p – Gyakorisági táblázat: terjedelem, módusz, medián, átlag
- 2021. máj. 17. c) 4 p – Lineáris függvény két értékből; edzésterv számtani és mértani sorozattal; súlyozott átlag
- 2021. okt. 15. a) 6 p, b) 3 p – Érdemjegyek mediánból és átlagból; összesített átlag; egész átlag valószínűsége
- 2022. máj. 14. b) 5 p, c) 4 p – Osztálylétszámok diagramról: százalék, terjedelem, átlag, szórás; súlyozott átlag
- 2022. okt. 11. 3 p – Hat adat átlaga és szórása
- 2023. máj. 16. b) 2 p, c) 3 p – Érettségi csoport: feladatválasztás aránya, jegyek statisztikája, kördiagram, kiválasztás
- 2023. okt. 6. 3 p – Hőmérsékleti adatsor átlaga, terjedelme és mediánja
- 2024. máj. 11. 3 p – Négy jegy átlaga és szórása
- 2024. máj. 15. c) 4 p – Üdítőárak egyenletrendszerrel, italkiosztás valószínűsége, dobozdiagram értelmezése
- 2024. okt. 10. 2 p – Jegyek szórása gyakorisággal megadott adatokból
- 2024. okt. 17. c) 2 p, d) 6 p – Labdák térfogatának aránya; csoportkör döntetlenjei; pontszámok átlaga és dobozdiagramja
- 2025. máj. 4. 2 p – Bolt napi bevételeinek átlaga táblázatból
- 2025. máj. 8. 4 p – Lakásárak sodrófadiagramja (kvartilisek, medián)
- 2026. máj. 6. 4 p – Dobozdiagram leolvasása: maximum, medián, alsó kvartilis, terjedelem
- 2026. okt. 15. a) 3 p, b) 7 p – Két osztály közös átlaga; hiányzó adatok, kvartilisek, dobozdiagram; kiválasztás valószínűsége

*Középszint, már szerepel (csak visszautalás):* 2023. okt. 16. a) (6.1 feladatmegoldas); 2026. máj. 16. b) (3.4 feladatmegoldas).

**Emelt szint – feldolgozható (12 részfeladat, 52 pont):**
- 2021. máj. 7. a) 4 p – Dobások átlaga, mediánja, szórása; parabolapálya érintővel; inverz függvény
- 2021. okt. 4. c) 4 p – Részhalmazok száma; egyenlő szárú háromszöget osztó szakasz; résztvevők átlagéletkora
- 2021. okt. 5. a) 4 p – Binomiális együtthatók sorozata: szórás, hányados-sorozat határértéke; számtani összegek
- 2022. máj. 4. a) 5 p – Golyók tömegének terjedelme, szórása; húzás visszatevés nélkül, feltételes valószínűség
- 2022. okt. 3. a) 5 p – Élettartamok átlaga, szórása kördiagramból; binomiális valószínűség; független események
- 2023. máj. 5. d) 5 p – Filmválasztás pontozással: esetek, valószínűség; értékelések szórása
- 2023. okt. 3. a) 3 p, b) 7 p, c) 3 p – Edzői értékelések átlaga, szórása; hiányzó adatok átlagból, terjedelemből, módusz
- 2024. okt. 5. a) 3 p – Kockadobások átlaga, szórása, sorrendjei; oszthatósági valószínűség; Venn-diagram
- 2025. máj. 5. c) 3 p – Kitűnők százalékából létszámok; sorsolás valószínűsége; sodrófadiagram
- 2026. okt. 4. b) 6 p – Tojásrepedési kísérlet: százalék diagramról, dobozdiagram, legalább kettő binomiálisan

*Emelt szint, már szerepel (csak visszautalás):* 2020. okt. 2. a) (6.2 emelt_feladatmegoldas); 2026. máj. 5. a) (9.2 emelt_feladatmegoldas).

### 15.3 Statisztikai elemzés és manipuláció
**Középszint – feldolgozható (2 részfeladat, 4 pont):**
- 2024. máj. 4. 2 p – Csonkított tengelyű oszlopdiagram félrevezető voltának felismerése
- 2026. máj. 17. a) 2 p – Futballcsapatok száma: diagramválasztás, csökkenés %, exponenciális növekedés; kapuháló; cserék


*Emelt szint, már szerepel (csak visszautalás):* 2021. okt. 7. b) (8.4 emelt_feladatmegoldas).

## 9. Feladattáblázatok
### 15.1 Adatok rendezése és ábrázolása

Saját ábrák: `01_adatok_diagramok/abrak151.js` – `strigula` (gyakorisági táblázat strigulákkal), `halmoz` (halmozott és 100%-os oszlopdiagram), `ikonok` (kis diagramképek). Rövid írásmód a témakör minden videójához: `kozos15.js` (`S`, `KARTYA`, `TR`, `SZ`, `M`, `ELL`, `OTLET`, `MIT`).

**Tananyag** (`tananyag/`, 19 dia)
Fejtörő: a 126°-os „busszal” cikk 14 diák → 40 diákot kérdeztek meg (a 12. dián).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Kusza adatokból táblázat · 4. Relatív gyakoriság · 5. Hiányos táblázat · 6. Így készül az oszlopdiagram · 7. Sávdiagram · 8. Két adatsor egy diagramon · 9. Százalékból szög · 10. Darabszámból szög · 11. A kördiagram rajzolása · 12. A fejtörő · 13. Vonaldiagram · 14. Osztályba sorolás · 15. Melyik diagramot válaszd? · 16. Négy állítás · 17–18. Most te jössz! (180°, 90°, 60°, 30°; 0,167; 180 diák) · 19. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 22 dia; hivatalos: 29 pont)
Fejtörő: három egyforma cikken 33–33–33%: hová tűnt 1%? → csak a kerekítés (a 7. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. okt. I. rész 7. | 3 | osztályzatok oszlopdiagramja | 5, 15, 50, 25, 10 |
| 2 | 2022. máj. I. rész 11. | 3 | mobiljegy-szavazás kördiagramja | 180°, 108°, 72° |
| 3 | 2020. máj. II. rész 14. a) | 3 | súlylökés-táblázat kitöltése | hiányzó dobás 19,39; helyezések 2., 1., 4., 3., 5. |
| 4 | 2022. máj. II. rész 14. a) | 3 | fiúk és lányok négy osztályban | 12.D; 125% |
| 5 | 2023. máj. II. rész 16. d) | 4 | 24 jegy kördiagramja | 30°, 135°, 90°, 105° |
| 6 | 2022. okt. II. rész 16. a) | 5 | osztályzat pontszámból, kördiagram | 4, 4, 2, 3; 40°, 40°, 120°, 160° |
| 7 | 2025. máj. II. rész 18. c) | 5 | a Mount Everest hegymászói | 168°, 94°, 67°, 31° |
| 8 | 2020. okt. II. rész 18. c) | 3 | acélszögek osztályokba sorolva | nyolc oszlop, összesen 50 |
| 9 | Gyakorló | – | két ismert szög és két ismert darabszám | 200 diák; 108° |
| Házi | Gyakorló | – | négy cikk egyenlettel | 140°, 70°, 110°, 40°; 72 ember |

**Emelt tananyag** (`emelt_tananyag/`, 19 dia)
Fejtörő: 20 fő (0–20 év) és 40 fő (20–60 év) oszlopa egyforma magas → a magasság sűrűség, 1–1 fő/év (a 6. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Oszlopdiagram vagy hisztogram? · 4. Egyenlő osztályok és a poligon · 5. Mi a baj ezzel az ábrával? · 6. A fejtörő: a sűrűség · 7–8. Hisztogram készítése · 9. Területből darabszám · 10. Kumulált gyakoriság · 11. A medián becslése (≈ 51,4) · 12. A legjobb negyed (68 pont) · 13. Kétszempontos táblázat · 14. Mi a 100 százalék? · 15. 100%-os halmozott oszlop · 16. Válassz diagramot, és indokold! · 17–18. Most te jössz! (4; 6; 2,5; 0,25; ≈ 8,3 perc; 37,5%) · 19. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 18 dia; nincs szabad hivatalos feladat)
Fejtörő: 60% és 40% lány két összevont iskolában → csak egyforma létszámnál 50% (példa: 44%; az 5. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | sebességmérés hisztogramról | 50 autó; 40% |
| 2 | Gyakorló | – | egy község korosztályai, sűrűség | 12, 15, 18, 8 fő/év; [30; 60[ |
| 3 | Gyakorló | – | hiányzó oszlop relatív gyakorisági hisztogramon | 0,02; 210 fő |
| 4 | Gyakorló | – | kumulált görbe: osztály, medián, 90% | 24; 10 perc; ≈ 18,3 perc |
| 5 | Gyakorló | – | kétszempontos táblázat (200 diák) | 60% > 40%; 44,9% |
| 6 | Gyakorló | – | kördiagram szögei számtani sorozatban | 45°, 75°, 105°, 135°; 6, 10, 14, 18 fő |
| 7 | Gyakorló | – | négy állítás indoklással | hamis, igaz, hamis, igaz |
| Házi | Gyakorló | – | ismeretlen osztályhatár | x = 30; 1,2 és 0,9; medián ≈ 22 |

Csak visszautalás: 2026. okt. emelt 4. a) (7.2 E).

### 15.2 Középértékek és szóródás

Saját ábrák: `02_kozepertekek_szoras/abrak152.js` (`szorT`: a szórás táblázata, `halmozott`, `atul`, `kartya`, `transzf`); a tananyag a 15.3 `abrak153.js` `atlagMedian` ábráját is használja.

**Tananyag** (`tananyag/`, 20 dia)
Fejtörő: kilenc dolgozó 400 ezret, a főnök 3,4 milliót keres; igaz-e, hogy az átlagfizetés 700 ezer? → igaz, de félrevezető, a medián 400 ezer (7. dia).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Az átlag (40 perc) · 4. Súlyozott átlag (3,65) · 5. Medián (9; 8,5) · 6. Módusz (39-es) · 7. A fejtörő · 8. Átlag, medián vagy módusz? · 9. Medián gyakorisági táblázatból (2) · 10. Két íjász (terjedelem 2 és 5) · 11. Mit mér a szórás? (≈ 1,9) · 12. Szórás négy lépésben (2) · 13. Szórás gyakorisági táblázatból (≈ 1,26) · 14. Számológép · 15. Hiányzó adat (83; 2, 4, 5, 7, 7) · 16. Dobozdiagram (10, 18, 24, 30, 44) · 17. Igaz vagy hamis? · 18–19. Most te jössz! (6; 5,5; 5; 6; szórás 2; 13 üzenet) · 20. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 24 dia; hivatalos: 46 pont)
Fejtörő: egy diák átmegy a 9.A-ból a 9.B-be, és mindkét átlag nő → lehetséges (4,5 → 5; 2 → 2,2; 14. dia).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. máj. I. rész 7. | 3 | életkorok kördiagramról | 6; 17; 16 |
| 2 | 2021. máj. I. rész 6. | 4 | órabérek táblázatból | 600; 1000; 1200; 1300 |
| 3 | 2020. okt. I. rész 11. | 3 | négy adat átlaga, szórása | 30; ≈ 4,9 |
| 4 | 2022. máj. II. rész 14. b), c) | 5 + 4 | osztálylétszámok | 11; 13; ≈ 4,18; 4 |
| 5 | 2021. okt. II. rész 15. a), b) | 6 + 3 | hiányzó jegyek, összesített átlag | 1, 1, 4, 4, 4; 3,6 |
| 6 | 2026. máj. I. rész 6. | 4 | dobozdiagram leolvasása | 96; 70; 58; 54 |
| 7 | 2024. máj. II. rész 15. c) | 4 | állítások dobozdiagramról | hamis; nem dönthető el; igaz; nem dönthető el |
| 8 | 2026. okt. II. rész 15. a), b) | 3 + 7 | közös átlag, hiányzó adatok | 71; 71, 81, 96; Q₁ = 56, Q₃ = 84 |
| 🏠 | Gyakorló | – | hiányzó adatok, szórás | 4, 6, 8, 9, 9, 12; ≈ 2,52 |

További gyakorlásra (22. dia): 2020. máj. 14. b); 2020. okt. 18. d); 2021. máj. 17. c); 2022. okt. 11.; 2023. máj. 16. b), c); 2023. okt. 6.; 2024. máj. 11.; 2024. okt. 10., 17. c), d); 2025. máj. 4., 8. Néhány kártya szövege rövidített.
Csak visszautalás: 2023. okt. 16. a) (6.1), 2026. máj. 16. b) (3.4).

**Emelt tananyag** (`emelt_tananyag/`, 19 dia)
Fejtörő: 10% vagy 40 ezer forint emelés: melyik növeli a fizetések szórását? → a 10% (176,8 → 194,5 ezer; 9. dia).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Négy egyenlő rész · 4. Dobozdiagram (4; 9; 13,5; 18; 24) · 5. Kiugró adat (1,5·(Q₃ − Q₁)) · 6. Melyik mutató érzékeny? · 7. Hozzáadás · 8. Szorzás · 9. A fejtörő · 10. Szórásnégyzet másképp · 11. Próbáljuk ki! (√6 ≈ 2,45) · 12. Közös átlag (64) · 13. Közös szórás (≈ 6,93) · 14. Osztályközepek (51; ≈ 22,3) · 15. Két ismeretlen (5 és 9) · 16. Négy állítás · 17–18. Most te jössz! (4; 4,5; 7; a 14 kiugró; 6; ≈ 3,87; 13; ≈ 7,75) · 19. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 22 dia; hivatalos: 45 pont)
Fejtörő: lehet-e a diákok 90%-a jobb az átlagnál? → igen (9 ötös, 1 egyes: 4,6; 12. dia).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. máj. emelt 7. a) | 4 | dobások átlaga, mediánja, szórása | 6; 6,5; ≈ 1,58 |
| 2 | 2022. máj. emelt 4. a) | 5 | golyók hitelesítése | ≈ 1,25 > 1, nem hitelesíthető |
| 3 | 2022. okt. emelt 3. a) | 5 | élettartamok kördiagramból | 2, 4, 7, 4, 5, 2; 51,5; √2 |
| 4 | 2021. okt. emelt 4. c) | 4 | résztvevők átlagéletkora | 44,8 |
| 5 | 2023. máj. emelt 5. d) | 5 | értékelések szórása | ≈ 4,46 |
| 6 | 2023. okt. emelt 3. a), b), c) | 3 + 7 + 3 | edzői értékelések, hiányzó adatok | ≈ 6,29, ≈ 1,98; 3, 6, 10; 3 |
| 7 | 2025. máj. emelt 5. c) | 3 | sodrófadiagram | 2,6; 3,3; 4,0; 4,6; 5,0 |
| 8 | 2026. okt. emelt 4. b) | 6 | tojások dobozdiagramja | 55,29; 59,26; 61,205; 64,14; 69,59 |
| 🏠 | Gyakorló | – | egyesített csoport átlaga, szórása | 9; ≈ 4,26 |

További gyakorlásra (21. dia): 2021. okt. 5. a), 2024. okt. 5. a).
Csak visszautalás: 2020. okt. 2. a) (6.2 E), 2026. máj. 5. a) (9.2 E), 2026. okt. 4. a) (7.2 E).

### 15.3 Statisztikai elemzés és manipuláció

Saját ábrák: `03_statisztikai_elemzes/abrak153.js`.

**Tananyag** (`tananyag/`, 20 dia)
Fejtörő: kétszer olyan magas az oszlop, az érték mégis csak 4%-kal nagyobb; hogyan lehet? → a tengely 48-tól indul (50 → 52; 5. dia).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Egyforma átlag, mégsem egyforma · 4. Átlag vagy medián? (60 és 35 perc) · 5. A fejtörő: a levágott tengely · 6. Mikor szabad nem nulláról indulni? · 7. Nyújtás és lapítás (+20%) · 8. A torz piktogram (2-szeres helyett 4-szeres) · 9. Így lenne becsületes · 10. A megdöntött kördiagram · 11. A kivágott időszak · 12. Százalék és százalékpont · 13. Nagy százalék, kis szám · 14. Ami együtt jár… · 15. …nem biztos, hogy oka egymásnak · 16. Öt kérdés minden statisztikához · 17. Négy állítás · 18–19. Most te jössz! (2,05-szoros; 5%; 6 százalékpont, 15%) · 20. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 20 dia; hivatalos: 4 pont, több szabad feladat nincs)
Fejtörő: a balesetek többsége otthon közelében történik; ott veszélyesebb? → nem következik, a megtett utat is nézni kell.

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. máj. I. rész 4. | 2 | háromszor annyi termék? | nem igaz: 1000 és 1200, 1,2-szeres |
| 2 | 2026. máj. II. rész 17. a) | 2 | diagramválasztás | B) oszlopdiagram |
| 3 | Gyakorló | – | részvétel 48% → 60% | 12 százalékpont; 25%; 23,1% |
| 4 | Gyakorló | – | háromszorosára nagyított láda | 9-szeres; √3 ≈ 1,73 |
| 5 | Gyakorló | – | két kosaras | átlag 15 és 16; szórás ≈ 0,63 és ≈ 6,93; A |
| 6 | Gyakorló | – | egy tábor jelentkezői | a −12% igaz; +32%; kiválogatott időszak |
| 7 | Gyakorló | – | cipőméret és olvasás | I, H, I (közös ok: életkor) |
| 8 | Gyakorló | – | „akár 50%” kedvezmény | 4,4%; módusz és medián 2%; igaz, de félrevezető |
| 🏠 | Gyakorló | – | hol kezdődik a tengely? | 55; 25% |

**Emelt tananyag** (`emelt_tananyag/`, 19 dia)
Fejtörő: melyik kezelés a jobb? → az A, bár összesítve a B látszik jobbnak (Simpson-paradoxon; 8–9. dia).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Sokaság és minta · 4. Három jó módszer · 5. Három rossz módszer · 6. Rétegzett minta számolása (12, 11, 9, 8) · 7. A visszatért repülőgépek · 8. A fejtörő · 9. Mi áll a háttérben? · 10. Nagy adathalmazok alakja · 11. A 68–95–99,7 szabály · 12. Félkilós kenyerek (50) · 13. Melyik teszt sikerült jobban? · 14. Nem minden adat harang alakú · 15. Találd meg a hibákat! · 16. Négy állítás · 17–18. Most te jössz! (500; 16%; 25, 15, 10) · 19. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 18 dia; szabad hivatalos feladat nincs, mind saját)
Fejtörő: 10 és 30 fős osztály: az átlagos osztálylétszám 20 vagy 25? → mindkettő, más a sokaság (a 4. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | rétegzett minta, 1200 dolgozó | 45, 35, 20; 1/12; kényelmi minta |
| 2 | Gyakorló | – | felvételi (Simpson-paradoxon) | 50% és 25%; karonként a lányok aránya nagyobb; nem következik |
| 3 | Gyakorló | – | tejesdobozok (haranggörbe) | 97,5%; 200 doboz; 1007,5 ml |
| 4 | Gyakorló | – | két vizsga, két skála | matematika; kb. 2,5%; 76 pont |
| 5 | Gyakorló | – | hiányos válaszadás | csak a válaszolók 80%-a; 6% és 98,5% között; nem helytálló |
| 6 | Gyakorló | – | lassul vagy nem lassul? | mindkettőjüknek igaza van; 2030 |
| 7 | Gyakorló | – | gólyák és születések | 1,2; 10 és 12; nem (közös ok: a falu mérete) |
| 🏠 | Gyakorló | – | osztálylétszámok átlaga | 20; 22,8; (a − b)² ≥ 0 |

Csak visszautalás (a videóban nem hangzik el): 2021. okt. emelt 7. b) (8.4 E).
