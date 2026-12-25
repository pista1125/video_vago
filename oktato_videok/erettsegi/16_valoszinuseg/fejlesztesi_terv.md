# Érettségi felkészítő – 16. Valószínűség-számítás: fejlesztési terv

Állapot: **mind a 12 videó forgatókönyve és csúszkás előnézete kész** (2026-12-25, a diák állóképen átnézve; hang még nincs). A tervet a tanár 2026-12-24-én hagyta jóvá.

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
1. ☑ A terv jóváhagyása (2026-12-24). 2. ☑ A közös ábrafájl (`valszin.js`) elkészítése és képi próbája, hogy az altémák ne külön-külön rajzolják újra. 3. ☑ 16.1–16.4 videói (2026-12-25). 4. ☐ Hangfelvétel.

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
Közös fájlok: `valszin.js` (`kockak`, `mezok`, `fa`, `urna`, `ermek`, `eloszlas`, `terulet`, `talal`, `kerek`, `racs`, `tabla` és társaik), `kozos16.js` (rövid írásmód a témakör minden videójához).

### 16.1 Klasszikus valószínűség

**Tananyag** (`tananyag/`, 19 dia)
Fejtörő: két érmével mennyi a vegyes eredmény esélye? → 1/2, nem 1/3.
Diasor: kamerás bevezető · az érettségin · relatív gyakoriság · kísérlet, eseménytér · kedvező / összes · a fejtörő · két kocka · a 11-es összeg csapdája · páratlan szorzat · számkártyák · visszatevéssel · visszatevés nélkül · kombináció · számít-e a sorrend? · választás táblázatból · igaz–hamis · Most te jössz! · megoldás (≈ 0,222; ≈ 0,133; 0,16) · összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 23 dia; hivatalos: 34 pont)
Fejtörő: melyik lottószelvény az esélyesebb? → mindkettő egyformán.

| # | Forrás | Pont | Eredmény |
|---|---|---|---|
| 1 | 2022. máj. I. rész 12. | 2 | 1/4 |
| 2 | 2026. okt. I. rész 12. | 4 | 0,375 |
| 3 | 2022. okt. I. rész 12. | 3 | 4/36 ≈ 0,111 |
| 4 | 2023. máj. I. rész 12. | 4 | 15/36 ≈ 0,417 |
| 5 | 2026. máj. I. rész 12. | 4 | 6/36 ≈ 0,167 |
| 6 | 2021. máj. I. rész 12. | 4 | 0,72 |
| 7 | 2026. máj. II. rész 14. c) | 4 | 16/49 ≈ 0,327 |
| 8 | 2022. okt. II. rész 18. b) | 4 | 351/630 ≈ 0,557 |
| 9 | 2023. máj. II. rész 18. c) | 5 | 66/91 ≈ 0,725 |
| 🏠 | Gyakorló | – | 15/36; 40/84 |

További gyakorlásra: I. rész 12.: 2020. máj., 2020. okt., 2021. okt., 2023. okt., 2024. máj., 2024. okt., 2025. máj.; II. rész: 2021. okt. 18. c), 2026. okt. 15. c), 18. c).
Kimaradt: 2020. máj. 15. b), 2020. okt. 16. c), 2022. máj. 17. c).

**Emelt tananyag** (`emelt_tananyag/`, 20 dia; saját ábrák: `01_klasszikus_valoszinuseg/abrak161e.js`)
Fejtörő: 30 cédula, 3 nyer, 30-an húznak sorban; hányadiknak érdemes beállni? → mindegy, mindenkinek 1/10 (12. dia).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Az esemény: halmaz · 4. A valószínűség három szabálya (axiómák) · 5. Ami ebből következik · 6. A cinkelt kocka (P(6) = 2/7) · 7. Húzás: a sorrend nem számít (60/120) · 8. Ugyanaz sorrenddel (360/720) · 9. Visszatevéssel vigyázz! · 10. Bizottság (14/33) · 11. Egymás mellett ülnek? (1/3) · 12. A fejtörő · 13. Két kocka: melyik a nagyobb? (5/12) · 14. Két átfedő esemény (30/60) · 15. Három átfedő esemény (22/30) · 16. Összekevert levelek (2/3) · 17. Négy állítás (I, I, H, H) · 18–19. Most te jössz! (3/28; 3/7; 1/2) · 20. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 21 dia; hivatalos: 39 pont)
Fejtörő: három kockával a 9-es vagy a 10-es összeg a gyakoribb? → a 10-es (25/216 < 27/216; 10. dia).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2025. máj. emelt 5. b) | 4 | 13 fiú és 20 lány közül 3 sorsolt: 1 fiú, 2 lány | 2470/5456 ≈ 0,453 |
| 2 | 2024. máj. emelt 3. b) | 3 | kockapóker: Full House vagy Royal | 6/36 = 1/6 |
| 3 | 2023. okt. emelt 6. b) | 4 | három vegyes, kétfős csapat | 6/15 = 0,4 |
| 4 | 2024. okt. emelt 5. c) | 5 | a szorzat 2-vel osztható, 4-gyel nem | 12/36 = 1/3 |
| 5 | 2023. máj. emelt 5. c) | 6 | filmválasztás pontozással | 4/6 = 2/3 |
| 6 | 2024. okt. emelt 7. a) | 6 | három üres szekrény: egy sorban vagy három különbözőben | 0,092 < 0,242; a B a nagyobb |
| 7 | 2024. máj. emelt 9. b) | 5 | egy csapat mindhárom sorsolt mérkőzésen | 60/455 ≈ 0,132 |
| 8 | 2026. okt. emelt 7. d) | 6 | véletlen paraméterű sorozat határértéke < 0,35 | 12/81 ≈ 0,148 |
| 🏠 | Gyakorló | – | 4 mező egy 4 × 4-es táblán | 4/1820; 256/1820; 24/1820 |

További gyakorlásra (19. dia): 2020. máj. 6. b), 2022. máj. 8. c), 2025. máj. 8. b), 2026. máj. 6. d).
Csak visszautalás (a videóban nem szerepel): 2020. máj. 3. b) (2.4 E), 2021. okt. 3. b) (3.2 E), 2024. máj. 3. a) és 2024. okt. 7. c) (2.2 E).

### 16.2 Események, „legalább egy”, függetlenség

Saját ábrák: `02_esemenyek/abrak162.js` (Venn-ábra, soros és párhuzamos kapcsolás, átjárók).

**Tananyag** (`tananyag/`, 21 dia)
Fejtörő: négy dobásból legalább egy hatos: fogadnál rá? → igen, ≈ 0,518 (de Méré lovag; 14. dia).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Az ellentett esemény · 4. Mi az ellentettje? · 5. Két dobás, legalább egy hatos (11/36) · 6. A recept · 7. Egymást kizáró események (0,3) · 8. És ha van közös rész? (0,6) · 9. Független események · 10. Mikor független? · 11. Két büntető (0,96) · 12. Húzás visszatevés nélkül (0,4) · 13. Tíz izzó egy füzérben (≈ 0,183) · 14. A fejtörő · 15. Ha többször dobsz (13 dobás) · 16. Pontosan egy (≈ 0,386) · 17. Melyik modell? · 18. Négy állítás · 19–20. Most te jössz! (0,63; 0,97; 0,34) · 21. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 22 dia; hivatalos: 15 pont, több szabad feladat nincs)
Fejtörő: szombaton és vasárnap is 50% az eső esélye; biztosan esik a hétvégén? → nem, csak 75%.

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | két könyvesbolt (0,6 és 0,5) | 0,3; 0,2; 0,8 |
| 2 | Gyakorló | – | három kocka szorzata páros | 7/8 = 0,875 |
| 3 | 2024. máj. II. rész 17. c) | 3 | 30 isler, egyik máza sem reped meg | 0,97³⁰ ≈ 0,401 |
| 4 | Gyakorló | – | 30 bingógolyó, 4-gyel vagy 6-tal osztható | 1/3 ≈ 0,333 |
| 5 | 2020. okt. II. rész 16. d) | 7 | bolygók egy kalapban, legalább egy Föld | 0,25 > 15/64 ≈ 0,234; visszatevés nélkül nagyobb |
| 6 | Gyakorló | – | 5 fekete és 3 fehér sapka, különböző színű | 15/28 ≈ 0,536 |
| 7 | 2023. okt. II. rész 18. c) | 5 | 30 párnából legfeljebb egy selejtes | ≈ 0,773 |
| 8 | Gyakorló | – | hány sorsjegy kell 0,5 fölötti esélyhez? | 14 |
| 🏠 | Gyakorló | – | öt igaz–hamis kérdés tippelve | 1/32; 31/32; 5/32 |

További gyakorlásra (binomiális, 16.3): 2020. máj. 18. d), 2021. máj. 16. c), 2022. okt. 17. c).

**Emelt tananyag** (`emelt_tananyag/`, 21 dia)
Fejtörő: pozitív lett az orvosi teszt; mekkora eséllyel beteg valaki? → csak ≈ 0,279 (1000 fős mintával; 15–16. dia).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Az események halmazok · 4. De Morgan a valószínűségben · 5. Az általános összeadási tétel (0,25) · 6. Ha közben megtudsz valamit (2/3) · 7. A képlet · 8. P(A | B) nem ugyanaz, mint P(B | A) · 9. Mikor független két esemény? · 10. Megérzés helyett számolj! · 11. Kizáró vagy független? · 12. Sorosan és párhuzamosan (0,855; 0,995) · 13. A teljes valószínűség tétele (0,029) · 14. A Bayes-tétel (≈ 0,345) · 15–16. A fejtörő · 17. Hogyan írd le a vizsgán? · 18. Négy állítás · 19–20. Most te jössz! (0,058; ≈ 0,517; nem függetlenek) · 21. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 22 dia; hivatalos: 40 pont)
Fejtörő: három ajtó; érdemes cserélni? → igen, cserével 2/3 (az 5. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2022. máj. emelt 4. b) | 4 | 3 piros és 7 kék golyó, lesz köztük piros | 8/15 ≈ 0,533 |
| 2 | 2024. máj. emelt 3. c) | 4 | cinkelt kocka, legalább egy hatos: 0,64 | p = 0,4 |
| 3 | 2022. okt. emelt 3. c) | 3 | öt töltő, ismeretlen valószínűség | ≈ 0,056 |
| 4 | 2021. okt. emelt 8. b) | 4 | a hiányzó fémkocka három csokiból | ≈ 0,330 |
| 5 | 2020. okt. emelt 8. b) | 5 | különleges kockák, az összeg 4 | 5/18 ≈ 0,278 |
| 6 | 2022. okt. emelt 9. b) | 8 | sorsjegyek: feltételes valószínűség, függetlenség | 0,38; 7/19 ≈ 0,368; nem függetlenek |
| 7 | 2026. okt. emelt 5. c) | 4 | fürdő, feltéve, hogy nem diákjegy | ≈ 0,584 |
| 8 | 2023. okt. emelt 8. a), c) | 3 + 5 | átjárók: E₀, E₁, E₂ valószínűsége | igazolás |
| 🏠 | Gyakorló | – | három íjász (0,9; 0,8; 0,5) | 0,99; 0,14; 9/14 ≈ 0,643 |

További gyakorlásra: 2020. máj. 8. c). A 4., 6. és 8. feladat kártyaszövege rövidített.
Csak visszautalás: 2023. okt. 8. b) (6.4 E) és d) (10.3 E). A videóban nem szerepel: 2021. máj. 5. c) (1.3 E), 2025. máj. 9. c) (6.6 E), 2026. okt. 5. b) (7.2 E).

### 16.3 Binomiális eloszlás és mintavétel (csak emelt)

Saját ábrák: `03_binomialis_eloszlas/abrak163.js` (`binom`, `oszlopok`: binomiális oszlopdiagram, `sorrendek`, `sorok`: siker–kudarc sorrendek).

**Emelt tananyag** (`emelt_tananyag/`, 20 dia)
Fejtörő: 10 kérdéses, négyválaszos teszt tippelve; mekkora eséllyel lesz legalább 5 jó? → ≈ 7,8% (12. dia).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Visszatevéses mintavétel · 4. Pontosan két piros (0,288) · 5. A binomiális képlet · 6. Miért kell az együttható? · 7. Mind a hat lehetőség együtt · 8. Az íjász hat lövése (≈ 0,393) · 9. Legfeljebb egy hibás (≈ 0,879) · 10. Legalább: rövidebb úton (≈ 0,736; ≈ 0,121) · 11. Fordítsd le a szöveget! (I, H, I, H) · 12. A fejtörő · 13. Várható érték és szórás (2,5; ≈ 1,37) · 14. Visszatevés nélkül (≈ 0,470) · 15. Melyik modell? · 16. Hányszor kell próbálkozni? (17) · 17. Ismeretlen p (0,4; p = 0,6, n = 20) · 18–19. Most te jössz! (≈ 0,189; ≈ 0,264; 1 és ≈ 0,97) · 20. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 20 dia; hivatalos: 37 pont)
Fejtörő: 4 dobásból 2 fej vagy 10 dobásból 5 fej az esélyesebb? → a 4 dobás (0,375 > 0,246; 8. dia).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. máj. közép II. rész 16. c) | 4 | 10 büntetőből pontosan 4 gól | ≈ 0,200 |
| 2 | 2020. máj. közép II. rész 18. d) | 5 | hibás matricák, legalább 20 jó a 21-ből | ≈ 0,9815 |
| 3 | 2021. máj. emelt 9. c) | 4 | legfeljebb 1 szúrágta fa az 50-ből | ≈ 0,401 |
| 4 | 2020. okt. emelt 3. b) | 5 | legfeljebb 2 hibás érme a 80-ból | ≈ 0,567 |
| 5 | 2026. okt. emelt 4. c) | 5 | legalább 2 megrepedt tojás a 10-ből | ≈ 0,851 |
| 6 | 2022. máj. emelt 4. c) | 5 | P(pontosan 2 piros, ha van piros) | ≈ 0,288 |
| 7 | 2023. máj. emelt 7. a) | 3 | átveszi-e a gyár? (visszatevés nélkül) | ≈ 0,859 |
| 8 | 2023. máj. emelt 7. b) | 6 | legalább 2 hibás a 15-ből, p = 0,005 | ≈ 0,0025 < 1% |
| 🏠 | Gyakorló | – | csírázó magok, p = 0,85 | ≈ 0,443; 3 mag; 34 és ≈ 2,26 |

További gyakorlásra (19. dia): 2022. okt. emelt 3. b), 2022. okt. közép 17. c).
Megjegyzés: a 4. feladat útmutatója kerekített tagokkal 0,567-et ad, a pontosabb érték 0,568 (a videóban is elhangzik).

### 16.4 Várható érték, geometriai valószínűség (csak emelt)

Saját ábrák: `04_varhato_ertek_geometriai/abrak164.js` (`celtabla`, `negyzet`).

**Emelt tananyag** (`emelt_tananyag/`, 20 dia)
Fejtörő: kávéházi találkozás 12 és 13 óra között, 15 perc várakozással → 7/16 ≈ 43,8% (15–16. dia).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Valószínűségi változó · 4. Az eloszlás · 5. Mi a várható érték? (≈ 4,47) · 6. Mit jelent valójában? (3,5) · 7. Megéri játszani? (−25 Ft) · 8. Az igazságos játék (600 Ft) · 9. Két játék, ugyanaz a várható érték · 10. A szerencsekerék szórása (≈ 415 Ft) · 11. Hányadik kulcs nyit? (2,5) · 12. Amikor nem lehet megszámolni (0,25) · 13. Szakasz, terület (1/9; ≈ 3,33 pont) · 14. Két számból egy pont (0,18) · 15–16. A fejtörő · 17. Jól gondolod? (H, I, H, I) · 18–19. Most te jössz! (−100 Ft; 0,25) · 20. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 23 dia; hivatalos: 37 pont)
Fejtörő: hatosra +500 Ft, másra −100 Ft; belemennél? → E = 0, a játék igazságos (10. dia).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. máj. emelt 8. c) | 4 | sorsjegy várható nyereménye | 0,048; 0,002; 220 Ft |
| 2 | 2020. máj. emelt 6. c) | 4 | lottó, átlagos veszteség | ≈ 177,7 Ft |
| 3 | 2020. máj. emelt 8. b) | 3 | étterem várható haszna 1000 vendégnél | 940 000 Ft |
| 4 | 2020. okt. emelt 8. c) | 6 | igazságos játék | n = 200; Béla 120 Ft-ot fizet |
| 5 | 2026. máj. emelt 8. b), c) | 2 + 6 | szerencsekerék, három forgatás | 2300 Ft; 0,169 |
| 6 | 2026. máj. emelt 8. d) | 5 | igazságossá tett kerék | 0,2 és 0,3 |
| 7 | 2025. máj. emelt 8. c) | 7 | húzások várható száma | 4,5 |
| 8 | Gyakorló | – | érme a négyzetrácson | 0,36 |
| 9 | Gyakorló | – | eltört pálca, háromszög | 1/4 |
| 🏠 | Gyakorló | – | igazságos érmejáték; találkozás 10 és 20 perc várakozással | 1200 Ft; 31/72 ≈ 0,431 |

További gyakorlásra (22. dia): 2022. okt. emelt 9. c).
Csak visszautalás (a videóban nem hangzik el): 2021. máj. emelt 4. b) (10.4 E).
