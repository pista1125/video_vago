# Érettségi felkészítő – 15. Statisztika: fejlesztési terv

Állapot: **a terv jóváhagyva** (a tanár, 2026-12-24). A videók még nem készültek el.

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
1. ☑ A terv jóváhagyása (2026-12-24). 2. ☐ A közös ábrafájl (`diagram.js`) elkészítése és képi próbája, hogy az altémák ne külön-külön rajzolják újra. 3. ☐ 15.1–15.3 videói. 4. ☐ Hangfelvétel.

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
A videók elkészültekor kerül ide a diasor és a feladattáblázat, mint a korábbi témaköröknél.
