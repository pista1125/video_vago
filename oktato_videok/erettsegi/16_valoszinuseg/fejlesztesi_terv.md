# Érettségi felkészítő – 16. Valószínűség-számítás: fejlesztési terv

Állapot: **a terv jóváhagyva** (a tanár, 2026-12-24). A videók még nem készültek el.

## 1. Videók
13 középszintű és 13 emelt szintű feladatsorból (2020–2026) ennyiben szerepelt az altéma. A „még feldolgozható” oszlop azokat a részfeladatokat számolja, amelyek egyik kész videóban (1–12. témakör) sem szerepelnek, és itt a helyük.

| Altéma | Közép | Emelt | Még feldolgozható, közép | Még feldolgozható, emelt | Videók |
|---|---|---|---|---|---|
| 16.1 Klasszikus valószínűség | 13 / 13 | 10 / 13 | 22 (78 p) | 12 (62 p) | 4 videó |
| 16.2 Események, „legalább egy”, függetlenség | 6 / 13 | 12 / 13 | 3 (15 p) | 10 (46 p) | 4 videó |
| 16.3 Binomiális eloszlás és mintavétel (csak emelt) | – | 6 / 13 | – | 10 (47 p) | 2 videó (csak emelt) |
| 16.4 Várható érték, geometriai valószínűség (csak emelt) | – | 6 / 13 | – | 9 (40 p) | 2 videó (csak emelt) |

**Összesen: 4 középszintű + 8 emelt szintű videó.** Minden altéma külön kapja a négy videót (tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás), összevonás nincs. Ahol kevés a hivatalos feladat, saját, érettségi szintű „Gyakorló feladat” egészíti ki (forrás és pont nélkül).

## 2. Közös felépítés és ábrák
- **Közös ábra (`valszin.js`)**: két kocka 6 × 6-os táblázata, amelyben a kedvező mezők sorban kiszíneződnek; valószínűségi fa az ágakon a valószínűségekkel; urna; eloszlás oszlopdiagramja; terület-négyzet a geometriai valószínűséghez. A motor meglévő elemeit (`fa`, `huzas`, `golyok`, `kockaLap`, `venn`) használjuk, ahol lehet.
- **Visszatérő menet: „mi a kísérlet – mi az összes eset – mi a kedvező – hányados – hihető-e?”** Előbb mindig tisztázzuk, hogy az esetek egyenlő esélyűek-e.
- **Visszatérő elem: „melyik modell?” döntési kártya** (egyenlő esélyű esetek → kedvező / összes; „legalább egy” → ellentett; egymás utáni független lépések → szorzás; emelten: visszatevéssel → binomiális, visszatevés nélkül → kombinációk hányadosa).
- A válasz tört, tizedes tört és százalék is lehet; a kerekítés a feladat szerint.
- Ismétlés elkerülése: a kombinatorikai összeszámlálás a 2. témakörben szerepelt (több ottani feladat már valószínűségi kérdés volt), itt a modellválasztás a hangsúlyos.

## 3. Altémák
A fejtörő a tananyagvideóé (a válasz a lecke egyik diáján jön); a másik három videó saját, ettől különböző fejtörőt kap.

### 16.1 Klasszikus valószínűség
- Fejtörő: két érmét feldobsz. Lehet két fej, két írás vagy egy fej és egy írás: ez három eset. Akkor mindegyik esélye 1/3? (nem: az egy fej, egy írás esélye 1/2, mert kétféleképpen jöhet létre)
- Tananyag: kísérlet, eseménytér, relatív gyakoriság, kedvező / összes, táblázat és fa, húzás visszatevéssel és anélkül, az egyenlő esélyűség csapdája.
- Emelt: a valószínűség axiómái, összetett kombinatorikai modellek, szimmetria-érvelés, szitaformula.
- Mind a 13 középszintű lapon szerepelt, jellemzően az I. rész utolsó feladataként: ez a típus kapja a feladatmegoldó vázát.

### 16.2 Események, „legalább egy”, függetlenség
- Fejtörő: négyszer dobsz egy kockával. Fogadnál rá, hogy lesz köztük legalább egy hatos? (igen, 1 − (5/6)⁴ ≈ 0,518: ez de Méré lovag híres fogadása)
- Tananyag: ellentett esemény, „legalább egy”, egymást kizáró események, független események szorzása, fa-diagram.
- Emelt: eseményalgebra, általános összeadási tétel, feltételes valószínűség, függetlenség vizsgálata, teljes valószínűség, Bayes-tétel „1000 fős mintával”.

### 16.3 Binomiális eloszlás és mintavétel (csak emelt)
- Fejtörő: egy 10 kérdéses tesztben kérdésenként 4 válasz közül egy jó. Mekkora eséllyel lesz legalább 5 jó válaszod, ha végig tippelsz? (kb. 7,8%)
- Emelt tananyag: a visszatevéses mintavétel modellje, a binomiális képlet és az együttható szerepe, „legalább k” és „legfeljebb k”, várható érték (np) és szórás, visszatevés nélküli mintavétel, ismeretlen n vagy p.
- Emelt feladatmegoldás: a hivatalos emelt feladatok; a régi középszintű binomiális feladatok bemelegítésnek vagy további gyakorlásra.

### 16.4 Várható érték, geometriai valószínűség (csak emelt)
- Fejtörő: ketten 12 és 13 óra között véletlen időpontban érkeztek egy kávézóba, és mindketten 15 percet vártok. Mekkora eséllyel találkoztok? (7/16 ≈ 43,8%)
- Emelt tananyag: valószínűségi változó, eloszlás, várható érték, igazságos játék és „megéri-e”, szórás, geometriai valószínűség szakaszon és területen, a találkozási feladat.
- Emelt feladatmegoldás: nyereményjáték, várható haszon, szerencsekerék, várható darabszám. Geometriai valószínűségre szabad hivatalos feladat nincs (a 2021. májusi 4. b) a 10.4-ben szerepel), ide gyakorló feladat kell.

## 4. Mappák és nevek
```
oktato_videok/erettsegi/16_valoszinuseg/
  valszin.js   (közös ábrák)
  01_klasszikus_valoszinuseg/  02_esemenyek/   (tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/)
  03_binomialis_eloszlas/  04_varhato_ertek_geometriai/   (emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_16_N_<nev>`, `…_feladatmegoldas`, `erettsegi_16_N_emelt_<nev>`, `…_feladatmegoldas`. Kurzus: `'Érettségi · 16. Valószínűség'`, emelt: `'Érettségi · Emelt szint · 16. Valószínűség'`. Weboldal-kulcsok: `e-klasszikus-valoszinuseg`, `e-esemenyek`, `e-binomialis-eloszlas`, `e-varhato-ertek-geometriai`. Forrás tananyag: `skillup-academy/src/components/math/graduation/topics/16-valoszinuseg/`.

## 5. Ellenőrzés
- Minden végeredmény számítógéppel ellenőrizve; a feladatok szövege és pontozása a hivatalos lapról és a javítási útmutatóból.
- Minden dia állóképen átnézve, a mozgó ábrák közül altémánként legalább egy próbavideón is.
- Hivatalos feladat felhasználása előtt keresés a kész videókban: egy feladat csak egyszer szerepel.

## 6. Eldöntött kérdések
A tanár döntése (2026-12-24): a javaslat szerint.

1. **Régi középszintű binomiális feladatok** (2020. máj. 18. d), 2021. máj. 16. c), 2022. okt. 17. c), 2023. okt. 18. c)): 2024 óta ez csak emelt anyag. Javaslat: a középszintű 16.2-ben csak a 2023. okt. 18. c) (legfeljebb egy selejtes) szerepeljen, három csillaggal, képlet nélkül, összeszámlálással; a másik három az emelt 16.3-ba kerüljön.

## 7. Sorrend
1. ☑ A terv jóváhagyása (2026-12-24). 2. ☐ A közös ábrafájl (`valszin.js`) elkészítése és képi próbája, hogy az altémák ne külön-külön rajzolják újra. 3. ☐ 16.1–16.4 videói. 4. ☐ Hangfelvétel.

## 8. Feladatleltár
A weboldal feladattérképéből, összevetve az 1–12. témakör kész videóival. A feladatmegoldókba a legjellemzőbbek kerülnek (középszinten 7–9, emelten 6–8), a többi „további gyakorlásra” egy dián. A leírás mindig az egész feladaté, nem csak a felsorolt részé.

### 16.1 Klasszikus valószínűség
**Középszint – feldolgozható (22 részfeladat, 78 pont):**
- 2020. máj. 12. 3 p – Három kockadobásból kapott szám 500-nál nagyobb: valószínűség
- 2020. máj. 15. b) 3 p – Arányos gyártás felmérés alapján, valószínűség, dolgozók létszáma
- 2020. okt. 12. 2 p – Két kockával különböző számot dobunk: valószínűség
- 2020. okt. 16. c) 4 p – Csillagászati adatok: sebesség, normálalak; bolygósorrend és húzások valószínűsége
- 2021. máj. 12. 4 p – Háromjegyű szám különböző jegyekkel: valószínűség
- 2021. okt. 12. 3 p – Két kocka összege legalább 11: valószínűség
- 2021. okt. 18. c) 5 p – Fakultációk halmazokkal; képernyő-téglalapok aránya; elhelyezés valószínűsége; 24! oszthatósága
- 2022. máj. 12. 2 p – Három érmével azonos dobás valószínűsége
- 2022. máj. 17. c) 5 p – Csonkakúp és henger alakú edény térfogata, belső felülete; kiválasztás valószínűsége
- 2022. okt. 12. 3 p – Két dobás szorzata 6: valószínűség
- 2022. okt. 18. b) 4 p – Színes sokszögek kétféle szempont szerint; húzás valószínűsége; háromszög koordinátákkal
- 2023. máj. 12. 4 p – Két kockával dobva a kék nagyobb, mint a piros: valószínűség
- 2023. máj. 18. c) 5 p – Szomszédsági gráf, négyszögöl átváltása, sorsolás valószínűsége, telekméret egyenletrendszerrel
- 2023. okt. 12. 3 p – Három pénzfeldobásból pontosan egy fej valószínűsége
- 2024. máj. 12. 3 p – Három kockával három különböző szám dobásának valószínűsége
- 2024. okt. 12. 4 p – Két kockával dobott számok összege négyzetszám: valószínűség
- 2025. máj. 12. 3 p – Két kockával egy hatos és egy páratlan szám dobásának valószínűsége
- 2026. máj. 12. 4 p – Két kockával legalább 4 különbség valószínűsége
- 2026. máj. 14. c) 4 p – Oszthatósági halmazok Venn-diagramon, valószínűség; azonos jegyű szám oszthatósága
- 2026. okt. 12. 4 p – Négy érme feldobásakor két fej és két írás valószínűsége
- 2026. okt. 15. c) 3 p – Két osztály közös átlaga; hiányzó adatok, kvartilisek, dobozdiagram; kiválasztás valószínűsége
- 2026. okt. 18. c) 3 p – Bonbonok térfogataránya hatszög alapú hasábban; golyó-összeállítások; azonos fajta húzása

*Középszint, már szerepel (csak visszautalás):* 2021. okt. 15. c) (2.3 feladatmegoldas); 2023. okt. 7. (6.1 feladatmegoldas); 2024. máj. 15. b) (2.2 feladatmegoldas); 2024. okt. 16. d) (2.3 feladatmegoldas); 2025. máj. 17. b) (2.3 feladatmegoldas); 2026. máj. 18. e) (2.3 feladatmegoldas).

*Középszint, másik altéma dolgozza fel:* 2020. okt. 16. d) (→ 16.2).

**Emelt szint – feldolgozható (12 részfeladat, 62 pont):**
- 2020. máj. 6. b) 6 p – Oszthatóság szitával; lottó-valószínűség; átlagos veszteség szelvényenként
- 2022. máj. 8. c) 6 p – Üdvözlések száma; bajnoki gráf páratlan fokszámokkal; dobókockás játék esélye
- 2023. máj. 5. c) 6 p – Filmválasztás pontozással: esetek, valószínűség; értékelések szórása
- 2023. okt. 6. b) 4 p – Párokba osztás: esetszám, valószínűség; mérkőzésszámok gráffal
- 2024. máj. 3. b) 3 p – Kockapóker valószínűségei; cinkelt kocka „legalább egy” eseményből
- 2024. máj. 9. b) 5 p – Teljes gráfok élszáma; sorsolt mérkőzések valószínűsége; kézfogások fokszámokból
- 2024. okt. 5. c) 5 p – Kockadobások átlaga, szórása, sorrendjei; oszthatósági valószínűség; Venn-diagram
- 2024. okt. 7. a) 6 p – Üres szekrények elhelyezkedésének valószínűsége; téglatest testátlója; kulcsok kiosztása
- 2025. máj. 5. b) 4 p – Kitűnők százalékából létszámok; sorsolás valószínűsége; sodrófadiagram
- 2025. máj. 8. b) 5 p – Fagráf komplementere; oszthatósági gráf egyszínű háromszögei; húzások várható száma
- 2026. máj. 6. d) 6 p – Gráfbeli kör létezése és megfordítás; bajnokság mérkőzései; balkezesek valószínűsége
- 2026. okt. 7. d) 6 p – Sorozatok tulajdonságok szerinti besorolása; törtes sorozat határértéke, valószínűség

*Emelt szint, már szerepel (csak visszautalás):* 2020. máj. 3. b) (2.4 emelt_feladatmegoldas); 2021. okt. 3. b) (3.2 emelt_feladatmegoldas); 2024. máj. 3. a) (2.2 emelt_feladatmegoldas); 2024. okt. 7. c) (2.2 emelt_feladatmegoldas).

### 16.2 Események, „legalább egy”, függetlenség
**Középszint – feldolgozható (3 részfeladat, 15 pont):**
- 2020. okt. 16. d) 7 p – Csillagászati adatok: sebesség, normálalak; bolygósorrend és húzások valószínűsége
- 2023. okt. 18. c) 5 p – Lyukas henger alakú párna térfogata, borítása; legfeljebb egy selejtes valószínűsége
- 2024. máj. 17. c) 3 p – Henger alakú sütemény térfogata és átmérője; hibátlanság valószínűsége; háromhalmazos Venn

*Középszint, másik altéma dolgozza fel:* 2020. máj. 18. d) (→ 16.3); 2021. máj. 16. c) (→ 16.3); 2022. okt. 17. c) (→ 16.3).

**Emelt szint – feldolgozható (10 részfeladat, 46 pont):**
- 2020. máj. 8. c) 6 p – Áfa-kulcsok felcserélése egyenletrendszerrel; várható haszon, veszteség esélye
- 2020. okt. 8. b) 5 p – Számjegyes halmazok elemszáma; nem szabályos kocka; igazságos játék
- 2021. okt. 8. b) 4 p – Kockaszínezések száma; hiányzó kocka megszerzésének esélye; beírt kör sugara a kockában
- 2022. máj. 4. b) 4 p – Golyók tömegének terjedelme, szórása; húzás visszatevés nélkül, feltételes valószínűség
- 2022. okt. 3. c) 3 p – Élettartamok átlaga, szórása kördiagramból; binomiális valószínűség; független események
- 2022. okt. 9. b) 8 p – Sorsjegyárak egyenletrendszerrel; feltételes valószínűség, függetlenség; várható nyeremény
- 2023. okt. 8. a) 3 p, c) 5 p – Átjárók független nyitva tartása: események valószínűsége, maximum p-ben
- 2024. máj. 3. c) 4 p – Kockapóker valószínűségei; cinkelt kocka „legalább egy” eseményből
- 2026. okt. 5. c) 4 p – Téglalap és körszelet területe; látogatók arányából együttes és feltételes valószínűség

*Emelt szint, már szerepel (csak visszautalás):* 2021. máj. 5. c) (1.3 emelt_feladatmegoldas); 2023. okt. 8. b) (6.4 emelt_feladatmegoldas); 2023. okt. 8. d) (10.3 emelt_feladatmegoldas); 2025. máj. 9. c) (6.6 emelt_feladatmegoldas); 2026. okt. 5. b) (7.2 emelt_feladatmegoldas).

*Emelt szint, másik altéma dolgozza fel:* 2022. máj. 4. c) (→ 16.3); 2023. máj. 7. b) (→ 16.3); 2026. máj. 8. c) (→ 16.4).

### 16.3 Binomiális eloszlás és mintavétel
**Emelt szint – feldolgozható (10 részfeladat, 47 pont):**
- 2020. máj. 18. d) 5 p – Ötszög alapú burkolókő: derékszög, terület; közös munka; hibás matricák valószínűsége *(régi középszintű feladat)*
- 2020. okt. 3. b) 5 p – Érmék dobozokba osztása egyenlettel; hibás érmék binomiális valószínűsége
- 2021. máj. 9. c) 4 p – Farönkök elhelyezése a raktérben, kihasználtság; szúrágta fák valószínűsége
- 2021. máj. 16. c) 4 p – Bajnokság gráffal, büntetők valószínűsége, hasonló hengerek *(régi középszintű feladat)*
- 2022. máj. 4. c) 5 p – Golyók tömegének terjedelme, szórása; húzás visszatevés nélkül, feltételes valószínűség
- 2022. okt. 3. b) 5 p – Élettartamok átlaga, szórása kördiagramból; binomiális valószínűség; független események
- 2022. okt. 17. c) 5 p – Henger átformálása vékony hengerré; létszámarányok; törött hegyek valószínűsége *(régi középszintű feladat)*
- 2023. máj. 7. a) 3 p, b) 6 p – Minőségellenőrzés mintavétellel; háromféle hibakód szitaformulával
- 2026. okt. 4. c) 5 p – Tojásrepedési kísérlet: százalék diagramról, dobozdiagram, legalább kettő binomiálisan

### 16.4 Várható érték, geometriai valószínűség
**Emelt szint – feldolgozható (9 részfeladat, 40 pont):**
- 2020. máj. 6. c) 4 p – Oszthatóság szitával; lottó-valószínűség; átlagos veszteség szelvényenként
- 2020. máj. 8. b) 3 p – Áfa-kulcsok felcserélése egyenletrendszerrel; várható haszon, veszteség esélye
- 2020. okt. 8. c) 6 p – Számjegyes halmazok elemszáma; nem szabályos kocka; igazságos játék
- 2021. máj. 8. c) 4 p – Sorsjegy-árcsökkentés: bevétel és maximuma; nyeremény várható értéke
- 2022. okt. 9. c) 3 p – Sorsjegyárak egyenletrendszerrel; feltételes valószínűség, függetlenség; várható nyeremény
- 2025. máj. 8. c) 7 p – Fagráf komplementere; oszthatósági gráf egyszínű háromszögei; húzások várható száma
- 2026. máj. 8. b) 2 p, c) 6 p, d) 5 p – Szerencsekerék: körgyűrűcikk területe, várható érték, valószínűség, igazságos játék

*Emelt szint, már szerepel (csak visszautalás):* 2021. máj. 4. b) (10.4 emelt_feladatmegoldas).

## 9. Feladattáblázatok
A videók elkészültekor kerül ide a diasor és a feladattáblázat, mint a korábbi témaköröknél.
