# Érettségi felkészítő – 14. Térgeometria: fejlesztési terv

Állapot: **mind a 16 videó forgatókönyve és csúszkás előnézete kész** (2026-12-25, a diák állóképen átnézve; hang még nincs). A tervet a tanár 2026-12-24-én hagyta jóvá.

## 1. Videók
13 középszintű és 13 emelt szintű feladatsorból (2020–2026) ennyiben szerepelt az altéma. A „még feldolgozható” oszlop azokat a részfeladatokat számolja, amelyek egyik kész videóban (1–12. témakör) sem szerepelnek, és itt a helyük.

| Altéma | Közép | Emelt | Még feldolgozható, közép | Még feldolgozható, emelt | Videók |
|---|---|---|---|---|---|
| 14.1 Térelemek, szögek és távolságok a térben | 1 / 13 | 6 / 13 | 1 (3 p) | 3 (17 p) | 4 videó |
| 14.2 Hasáb és henger | 11 / 13 | 9 / 13 | 8 (38 p) | 5 (21 p) | 4 videó |
| 14.3 Gúla, kúp és csonka testek | 7 / 13 | 6 / 13 | 5 (23 p) | 6 (34 p) | 4 videó |
| 14.4 Gömb, összetett és hasonló testek | 9 / 13 | 4 / 13 | 12 (60 p) | 3 (15 p) | 4 videó |

**Összesen: 8 középszintű + 8 emelt szintű videó.** Minden altéma külön kapja a négy videót (tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás), összevonás nincs. Ahol kevés a hivatalos feladat, saját, érettségi szintű „Gyakorló feladat” egészíti ki (forrás és pont nélkül).

## 2. Közös felépítés és ábrák
- **Közös ábra (`ter.js`)**: térbeli rajz egységes nézetben (pontok térkoordinátákkal, egy vetítés minden testhez), a takart élek szaggatva; téglatest, hasáb, henger, gúla, kúp, csonka testek, gömb; testháló és kiterített palást; a testen belüli derékszögű háromszög kiemelése színnel.
- **Visszatérő menet: „test – síkmetszet – derékszögű háromszög – számolás – válasz”.** A testből mindig kiemeljük és síkban is lerajzoljuk azt a háromszöget, amelyben számolunk.
- **Visszatérő elem: „mértékegység-ellenőrzés”**: 1 dm³ = 1 liter, sugár vagy átmérő, nyitott vagy zárt test, tömeg = sűrűség · térfogat.
- Kerekítés csak a végén, a részeredményeket pontosan visszük tovább.
- Ismétlés elkerülése: a kartondoboz és a szélsőérték-feladatok a 10.3-ban, a hasonlóság területaránya a 11.6-ban szerepelt; a 12.1 emelt tananyag 16. diájának gúlája (12-es alapél, 10-es magasság) sem jöhet újra.

## 3. Altémák
A fejtörő a tananyagvideóé (a válasz a lecke egyik diáján jön); a másik három videó saját, ettől különböző fejtörőt kap.

### 14.1 Térelemek, szögek és távolságok a térben
- Fejtörő: befér-e egy 2,7 m-es léc egy 1,1 m × 1,4 m alapterületű, 2,2 m magas liftbe? (a legnagyobb lapátló csak 2,61 m, de a testátló 2,83 m: ferdén befér)
- Tananyag: egyenesek és síkok kölcsönös helyzete, kitérő egyenesek (a kocka élein), merőlegesség síkra, vetület, egyenes és sík hajlásszöge, lapátló, testátló.
- Emelt: két sík hajlásszöge, a három merőleges tétele, a gúla oldallapjainak szöge, kitérő egyenesek távolsága egyszerű esetben.
- Középszinten egyetlen hivatalos feladat van (3 pont), a többi gyakorló feladat.

### 14.2 Hasáb és henger
- Fejtörő: egy A4-es lapot (21 cm × 29,7 cm) kétféleképpen lehet hengerpalásttá tekerni. Melyik hengerbe fér több? (az alacsonyabb, vastagabb: kb. 1474 cm³, a másik kb. 1042 cm³; az arány 29,7 : 21 ≈ 1,41)
- Tananyag: hasáb, kocka, téglatest, henger felszíne és térfogata, háló, űrtartalom, tömeg és sűrűség, nyitott tartály, cső.
- Emelt: ferde hasáb és a Cavalieri-elv, síkmetszetek, folyadékszint, összetett testek; szélsőérték-feladat egy, a 10.3 módszerére visszautalva.

### 14.3 Gúla, kúp és csonka testek
- Fejtörő: egy kúp alakú poharat (csúcsával lefelé) félmagasságig töltesz. A pohár hányad részét töltötted meg? (csak az 1/8-át)
- Tananyag: a gúla és a kúp felszíne, térfogata és jellegzetes derékszögű háromszögei; a kúp palástjának kiterítése; csonka gúla, csonka kúp.
- Emelt: a csonka testek térfogatképletének levezetése, hajlásszögek, síkkal elmetszett testek, vízszint-feladatok, köré és beírt testek.

### 14.4 Gömb, összetett és hasonló testek
- Fejtörő: egy hengeres dobozba három teniszlabda éppen belefér egymás fölött. Melyik a hosszabb: a doboz magassága vagy a kerülete? (a kerülete: 2πr ≈ 6,28r, a magassága 6r)
- Tananyag: a gömb felszíne és térfogata, félgömb, összetett és kivájt testek, hasonló testek felszín- és térfogataránya (k² és k³), átöntés.
- Emelt: köré írt és beírt gömb, forgástestek, gömbszelet, gömbbe írt testek.

## 4. Mappák és nevek
```
oktato_videok/erettsegi/14_tergeometria/
  ter.js   (közös térbeli ábrák)
  01_terelemek/  02_hasab_henger/  03_gula_kup/  04_gomb_osszetett_testek/   (mindegyikben: tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_14_N_<nev>`, `…_feladatmegoldas`, `erettsegi_14_N_emelt_<nev>`, `…_feladatmegoldas`. Kurzus: `'Érettségi · 14. Térgeometria'`, emelt: `'Érettségi · Emelt szint · 14. Térgeometria'`. Weboldal-kulcsok: `e-terelemek`, `e-hasab-henger`, `e-gula-kup`, `e-gomb-osszetett-testek`. Forrás tananyag: `skillup-academy/src/components/math/graduation/topics/14-tergeometria/`.

## 5. Ellenőrzés
- Minden végeredmény számítógéppel ellenőrizve; a feladatok szövege és pontozása a hivatalos lapról és a javítási útmutatóból.
- Minden dia állóképen átnézve, a mozgó ábrák közül altémánként legalább egy próbavideón is.
- Hivatalos feladat felhasználása előtt keresés a kész videókban: egy feladat csak egyszer szerepel.

## 6. Eldöntendő kérdések
Nincs.

## 7. Sorrend
1. ☑ A terv jóváhagyása (2026-12-24). 2. ☑ A közös ábrafájl (`ter.js`) elkészítése és képi próbája, hogy az altémák ne külön-külön rajzolják újra. 3. ☑ 14.1–14.4 videói (2026-12-25). 4. ☐ Hangfelvétel.

## 8. Feladatleltár
A weboldal feladattérképéből, összevetve az 1–12. témakör kész videóival. A feladatmegoldókba a legjellemzőbbek kerülnek (középszinten 7–9, emelten 6–8), a többi „további gyakorlásra” egy dián. A leírás mindig az egész feladaté, nem csak a felsorolt részé.

### 14.1 Térelemek, szögek és távolságok a térben
**Középszint – feldolgozható (1 részfeladat, 3 pont):**
- 2026. máj. 18. b) 3 p – Bőrönd térfogata és testátlója; utasforgalom számtani sorozattal; ülőhely-sorsolás

**Emelt szint – feldolgozható (3 részfeladat, 17 pont):**
- 2020. okt. 7. b) 11 p – Csapadék hengeres hordókban; nyeregtető felülete és cserépszükséglete
- 2023. máj. 6. a) 3 p – Nyitott doboz testátlói, hálójának hulladéka; minimális területű kartonlap
- 2024. okt. 7. b) 3 p – Üres szekrények elhelyezkedésének valószínűsége; téglatest testátlója; kulcsok kiosztása

*Emelt szint, már szerepel (csak visszautalás):* 2021. okt. 8. c) (11.2 emelt_feladatmegoldas); 2022. okt. 8. c) (2.3 emelt_feladatmegoldas).

*Emelt szint, másik altéma dolgozza fel:* 2026. okt. 3. a) (→ 14.3).

### 14.2 Hasáb és henger
**Középszint – feldolgozható (8 részfeladat, 38 pont):**
- 2020. máj. 1. 2 p – Téglatest felszíne három élhosszból
- 2022. okt. 17. a) 6 p – Henger átformálása vékony hengerré; létszámarányok; törött hegyek valószínűsége
- 2023. okt. 18. a) 4 p, b) 8 p – Lyukas henger alakú párna térfogata, borítása; legfeljebb egy selejtes valószínűsége
- 2024. máj. 17. a) 3 p, b) 5 p – Henger alakú sütemény térfogata és átmérője; hibátlanság valószínűsége; háromhalmazos Venn
- 2025. máj. 17. c) 7 p – Érmék bedobási sorrendjei; desszertválasztás valószínűsége; csokibevonat térfogata
- 2026. máj. 17. d) 3 p – Futballcsapatok száma: diagramválasztás, csökkenés %, exponenciális növekedés; kapuháló; cserék

*Középszint, már szerepel (csak visszautalás):* 2021. okt. 6. (4.2 feladatmegoldas); 2022. máj. 15. b) (3.4 feladatmegoldas); 2026. máj. 18. a) (3.4 tananyag).

*Középszint, másik altéma dolgozza fel:* 2020. okt. 18. b) (→ 14.4); 2020. okt. 8. (→ 14.4); 2021. máj. 16. d) (→ 14.4); 2026. okt. 18. a) (→ 14.4).

**Emelt szint – feldolgozható (5 részfeladat, 21 pont):**
- 2022. okt. 8. a) 2 p – Téglatest felszíne; minimális felszín adott térfogatnál; csúcshármasok síkjai
- 2023. máj. 3. b) 3 p – Trapéz alakú kert kerülete, területe; hengeres kút mélysége; szelő párhuzamos az alapokkal
- 2023. okt. 2. b) 4 p – Családi ház tetőfelülete, térfogata és tetőtéri lakóterülete
- 2025. máj. 7. a) 4 p – Nyitott doboz anyagköltsége: magasság, maximális térfogat; lapok kétszínű festése (kész: a 6.1 emelt feladatvideójában szerepel)
- 2026. máj. 9. b) 8 p – Körszeletes alapú akvárium térfogata; minimális felszínű nyitott téglatest

*Emelt szint, már szerepel (csak visszautalás):* 2020. okt. 7. a) (7.2 emelt_feladatmegoldas); 2021. máj. 9. b) (7.2 emelt_feladatmegoldas); 2021. okt. 9. a) (6.8 emelt_feladatmegoldas); 2022. okt. 6. c) (11.6 emelt_feladatmegoldas); 2022. okt. 8. b) (10.3 emelt_feladatmegoldas); 2023. okt. 2. a) (12.1 emelt_feladatmegoldas); 2023. okt. 2. c) (11.6 emelt_feladatmegoldas); 2025. máj. 7. b) (10.3 emelt_feladatmegoldas); 2026. máj. 9. a) (11.4 emelt_feladatmegoldas).

*Emelt szint, másik altéma dolgozza fel:* 2021. okt. 9. b) (→ 14.4); 2022. máj. 6. c) (→ 14.3); 2022. okt. 6. b) (→ 14.3).

### 14.3 Gúla, kúp és csonka testek
**Középszint – feldolgozható (5 részfeladat, 23 pont):**
- 2021. okt. 14. a) 5 p – Négyzet alapú gúla felszíne, csonkagúla térfogata; 3-reguláris gráf létezése
- 2023. máj. 17. c) 4 p – Húrtrapéz szöge, átlója, forgástestének térfogata; szőlősorok számtani sorozata
- 2024. máj. 7. 3 p – Hatszög alapú gúla csúcsai, lapjai, élei
- 2024. okt. 18. c) 5 p – Viharjelzés villanásaiból, jelzéskombinációk száma, csonkakúp térfogata, mértani sorozat
- 2026. okt. 16. d) 6 p – Koordinátás háromszög szöge, oldalegyenese, köré írt köre; trapéz forgatásával kapott csonka kúp

*Középszint, másik altéma dolgozza fel:* 2020. okt. 18. b) (→ 14.4); 2021. okt. 14. b) (→ 14.4); 2022. máj. 17. a) (→ 14.4); 2022. máj. 17. b) (→ 14.4).

**Emelt szint – feldolgozható (6 részfeladat, 34 pont):**
- 2020. máj. 3. a) 6 p – Gúlaháló kivágásának hulladéka; gráf éleinek valószínűsége, egyszínű kör
- 2022. máj. 6. c) 8 p – Majdnem szabályos háromszög szögei, oldalaránya; csonkakúp térfogatának közelítése
- 2022. okt. 6. b) 5 p – Legelő valódi területe a hirdetetthez képest; megdöntött vályú vízmennyisége, vízszint
- 2024. máj. 7. b) 3 p, c) 8 p – Homokszemek száma gömbtérfogattal; homokkupac kúp térfogata és maximuma
- 2026. okt. 3. a) 4 p – Kilátó gúla oldalélének hajlásszöge; szimmetrikus trapéz átlói és területe

*Emelt szint, másik altéma dolgozza fel:* 2024. okt. 6. b) (→ 14.4).

### 14.4 Gömb, összetett és hasonló testek
**Középszint – feldolgozható (12 részfeladat, 60 pont):**
- 2020. máj. 14. c) 6 p – Súlylökés-táblázat: kitöltés, átlag és szórás, golyó átmérője tömegből
- 2020. okt. 8. 3 p – Kétszeres élű kocka felszíne az eredeti felszínből
- 2020. okt. 18. a) 2 p, b) 8 p – Acélszög mint összetett forgástest: hossz, darabszám tömegből; gyakorisági adatok
- 2021. máj. 16. d) 7 p – Bajnokság gráffal, büntetők valószínűsége, hasonló hengerek
- 2021. okt. 14. b) 4 p – Négyzet alapú gúla felszíne, csonkagúla térfogata; 3-reguláris gráf létezése
- 2022. máj. 17. a) 6 p, b) 6 p – Csonkakúp és henger alakú edény térfogata, belső felülete; kiválasztás valószínűsége
- 2023. máj. 11. 2 p – Gömb sugara adott térfogatból
- 2024. okt. 17. a) 5 p – Labdák térfogatának aránya; csoportkör döntetlenjei; pontszámok átlaga és dobozdiagramja
- 2025. máj. 7. 2 p – Félgömb térfogata
- 2026. okt. 18. a) 9 p – Bonbonok térfogataránya hatszög alapú hasábban; golyó-összeállítások; azonos fajta húzása

**Emelt szint – feldolgozható (3 részfeladat, 15 pont):**
- 2020. okt. 4. c) 7 p – Pattogó labda útja mértani sorozattal; maradékos állítás cáfolata; dobozkitöltés
- 2021. okt. 9. b) 4 p – Összeöntött gyertyák sugara közepekkel; félgömb alá írt henger maximális térfogata
- 2024. okt. 6. b) 4 p – Háromszög és körív által határolt tartomány; forgástest térfogata; tartományok színezése

*Emelt szint, már szerepel (csak visszautalás):* 2021. okt. 9. c) (10.3 emelt_feladatmegoldas); 2024. máj. 7. a) (3.4 emelt_feladatmegoldas).

## 9. Feladattáblázatok
### 14.1 Térelemek, szögek és távolságok a térben

Saját ábrák: `01_terelemek/abrak141.js` – rövid írásmód a közös `ter.js` fölött (`test`: kész test kiemelt háromszöggel és betűkkel; `SZ`, `LAP`, `SZOG`, `DER`, `OLD`, `PT`: rejtett szakasz, lap, szög, derékszögjel, felirat, pont; `siklap`: vízszintes sík).

**Tananyag** (`tananyag/`, 18 dia, kb. 12–13 perc)
Fejtörő: 2,7 m-es léc az 1,1 × 1,4 × 2,2 m-es liftben → igen, a testátló 2,83 m (a legnagyobb lapátló 2,61 m; a 11. dián).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Mi határoz meg egy síkot? · 4. Két egyenes a térben (a kocka AB éle: 4 metsző, 3 párhuzamos, 4 kitérő) · 5. Igaz vagy hamis? (AC–FH, AB–GH, AG–BH) · 6. Mikor merőleges egy egyenes egy síkra? · 7. Távolság: merőlegesen · 8. Egyenes és sík hajlásszöge · 9. Drótkötélpálya (650 m, 250 m: 22,6°, vetület 600 m) · 10. Lapátló és testátló (6 × 3 × 2: 7 cm) · 11. A fejtörő: léc a liftben · 12. A testátló szöge (16,6° és 25,4°) · 13. A kocka két átlója (a√2, a√3, 35,3°) · 14. Gúla oldaléle (alapél 8, magasság 7: 9 cm, 51,1°) · 15–16. Most te jössz! (10 × 5 × 10: AE, DH, EF, HG; 15 cm; 41,8°) · 17. Igaz vagy hamis? (csapdák) · 18. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 22 dia, kb. 11–12 perc)
Fejtörő: hangya a 10 cm-es kocka felületén az átellenes csúcsba → √500 ≈ 22,4 cm, kiterítéssel (10–11. dia).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | egyenespárok helyzete a kockában (AH–BG, AF–CD, AC–BD, AG–BF) | párhuzamos; kitérő; metsző; kitérő |
| 2 | 2026. máj. II. 18. b) | 3 | 75 cm-es esernyő az 55 × 40 × 23 cm-es kézipoggyászban | testátló ≈ 71,8 cm < 75 cm, nem fér el |
| 3 | Gyakorló | – | kocka 10 cm-es lapátlóval: él, testátló | 7,07 cm; 12,25 cm |
| 4 | Gyakorló | – | zsinór a 4 × 3 × 2,6 m-es szobában | 5,64 m; padlóval 27,5°; fallal 32,2° |
| 5 | Gyakorló | – | torony három 26 m-es kötéllel, 10 m-re a talpponttól | 24 m; 67,4°; 17,3 m |
| 6 | Gyakorló | – | négyzet alapú gúla, minden éle 10 cm | 7,07 cm; 45° |
| 7 | Gyakorló | – | négyzet alapú téglatest, testátló 12 cm, 60°-ban | 4,24; 4,24; 10,39 cm |
| 8 | Gyakorló | – | ACF háromszög a 4 × 3 × 4-es téglatestben | 5; 5; 5,66 cm; 55,6°, 55,6°, 68,9°; 11,7 cm² |
| 🏠 | Gyakorló | – | szabályos hatoldalú gúla, alapél 6, oldalél 10 | 8 cm; 53,1° |

Csak visszautalás: 2026. máj. 18. a) (3.4 tananyag), c), d) (9.2), e) (2.3).

**Emelt tananyag** (`emelt_tananyag/`, 17 dia, kb. 12–13 perc)
Fejtörő: hat gyufából négy szabályos háromszög; két össze nem érő gyufa távolsága → szabályos tetraéder, él/√2 (5 cm-nél 3,54 cm; a 13. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Kerülőút a síkon át (AG ⊥ BD) · 4. A három merőleges tétele · 5. Pont és egyenes távolsága (15 × 20 × 9: EQ = 15 cm) · 6. Két sík hajlásszöge · 7. Az EBD sík és az alaplap (36,9°) · 8. Gúla: oldallap és oldalél (alapél 10, magasság 12: 67,4° és 59,5°) · 9. Két szomszédos oldallap (98,5°) · 10. Igaz vagy hamis? · 11. Kitérő egyenesek hajlásszöge (AG és CD: 54,7°) · 12. Kitérő egyenesek távolsága (három módszer: a, a, a√2/2) · 13. A fejtörő · 14. A tetraéder lapszöge (70,5°) · 15–16. Most te jössz! (6 cm-es kocka, M a CG felezőpontja: 5,20 cm; 35,3°) · 17. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 20 dia, kb. 12–13 perc)
Fejtörő: egy csúcsból induló két lapátló szöge a kockán → 60° (a 2. feladat után; a 6. feladat erre épül).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. okt. emelt 7. b) | 3 | leghosszabb pálca a 20 × 35 × 30 cm-es szekrényben | √2525 ≈ 50 cm |
| 2 | 2023. máj. emelt 6. a) | 3 | két trapézzal határolt doboz testátlói | √104 ≈ 10,2 cm; √125 ≈ 11,2 cm |
| 3 | 2020. okt. emelt 7. b) | 11 | nyeregtető felülete, cserepek száma | 56/√3 ≈ 32,33 m²; 1055 darab |
| 4 | Gyakorló | – | a testátló három hajlásszöge: sin²α + sin²β + sin²γ = 1 | bizonyítás; 45° és 60° nem lehet; 30° |
| 5 | Gyakorló | – | szabályos háromoldalú gúla, alapél 12, oldalél 45° | 4√3 ≈ 6,93 cm; 63,4° |
| 6 | Gyakorló | – | az AF és a BG kitérő lapátló szöge, távolsága | 60°; a/√3 ≈ 0,58a |
| 7 | Gyakorló | – | tetraéder: AD ⊥ BC és BD ⊥ AC esetén CD ⊥ AB; a magasság talppontja | bizonyítás; az ABC magasságpontja |
| 🏠 | Gyakorló | – | egyenlő élű négyzetes gúla lapszögei | 54,7°; 109,5° |

Csak visszautalás: 2020. okt. emelt 7. a) (7.2 E), 2021. okt. emelt 8. c) (11.2 E), 2022. okt. emelt 8. c) (2.3 E).
Más altémának hagyva: 2026. okt. emelt 3. a) (14.3).
Fel nem használt hivatalos feladat további gyakorlásra: nincs.

Megjegyzések:
- 2023. máj. emelt 6.: a b) és a c) rész nem ennek az altémának a feladata, a videó nem említi őket.
- 2020. okt. emelt 7. b): az a) részhez tartozó mondatot (7 m × 4 m-es felülnézet) szögletes zárójelben idézzük.
- A 2020. okt. emelt 7. b) útmutatójának képletei a txt-ben szétestek, a pdf-ből ellenőrizve.
- Az ábrák Chrome nélküli rajzpróbával átnézve; a diák állóképes ellenőrzése még hátravan.

### 14.2 Hasáb és henger

Saját ábrák: `02_hasab_henger/abrak142.js` (a közös `ter.js` fölé) – `egyben` (több kész ábra egy svg-ben, közös kulcsokkal: test + síkmetszet vagy háló), `fekvo` (fekvő hasáb a keresztmetszetéből), `ferde` (ferde hasáb), `cso` (lyukas henger), `ivelt` (téglatest + félhenger tető), `ferdeHenger` (ferdén levágott henger és a megfordított párja), `retegek` (egységkockákból álló rétegek).

**Tananyag** (`tananyag/`, 19 dia, kb. 12–13 perc)
Fejtörő: az A4-es lapból tekert két henger közül melyikbe fér több? → az alacsony, vastagba (1474 cm³, a másik 1042 cm³), a 12. dián.
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Mi az a hasáb? · 4. Térfogat: rétegenként (5·4·3 = 60) · 5. Felszín: a téglatest hálója (94) · 6. Kocka: felszínből térfogat (150 → 125) · 7. Bármilyen hasáb (6-8-10-es háromszög, m = 12: 336 cm², 288 cm³) · 8. Fekvő hasáb: árok (60 m³) · 9. Hatszög alapú hasáb (415,7 cm³; 323,1 cm²) · 10. A henger és a hálója · 11. Konzervdoboz: sugár vagy átmérő? (603,2 cm³; 402,1 cm²) · 12. A fejtörő · 13. Hány liter? (akvárium, 63 liter) · 14. Rézcső tömege (4,53 kg) · 15. Medence: nyitott tartály (27,6 m²; 15 080 liter) · 16. Négy állítás (igaz–hamis) · 17. Most te jössz! (gyertya a dobozban) · 18. Megoldás (254 g; 312 cm²; 78,5%) · 19. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 22 dia, kb. 13–14 perc; hivatalos: 38 pont)
Fejtörő: 1 m³-es kocka 1 mm-es kockákra vágva, egymásra rakva → 1000 km magas torony (a 4. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. máj. I. rész 1. | 2 | téglatest felszíne (3; 2; 2,5 dm) | 37 dm² |
| 2 | 2026. máj. 17. d) | 3 | futballkapu hálója (4 lap) | ≈ 36,2 m² |
| 3 | 2024. máj. 17. a), b) | 3 + 5 | habos isler: tésztalapok térfogata, a hab átmérője | ≈ 28,3 cm³; ≈ 5,4 cm |
| 4 | 2022. okt. 17. a) | 6 | ceruzabélszál hossza egy hengerből | 2500 m |
| 5 | 2023. okt. 18. a), b) | 4 + 8 | lyukas párna térfogata; szövet 30 párnához | ≈ 7917 cm³; 11 m² |
| 6 | 2025. máj. 17. c) | 7 | csokoládé a túródesszerten | ≈ 11 cm³ |
| 7 | Gyakorló | – | 30 üvegkocka a vázában: vízszint; legfeljebb hány kocka | ≈ 22,1 cm; 70 |
| 8 | Gyakorló | – | sátor (háromszög alapú fekvő hasáb): légtér, anyag | ≈ 2,38 m³; 12,72 m² |
| Házi | Gyakorló | – | betoncső: hány darabot visz egy 5 tonnás autó | 2 (egy cső ≈ 1,885 t) |

**Emelt tananyag** (`emelt_tananyag/`, 17 dia, kb. 12–13 perc)
Fejtörő: hogyan döntöd el mérés nélkül, hogy egy hengeres pohár pontosan félig van-e? → döntsd meg: ha a víz a peremtől az alj széléig ér, félig van (9. dia).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Ferde hasáb (m = b · sin α) · 4. Cavalieri-elv · 5. Háromszög alapú ferde hasáb (135 cm³) · 6. A felszín lapról lapra (≈ 199,3 cm²) · 7. Henger tengellyel párhuzamos metszete (480 cm²) · 8. Hatszög a kockában (12√3 ≈ 20,8 cm²) · 9. A fejtörő · 10. Fekvő tartály, körszelet (≈ 1843 liter) · 11. Kiálló test a vízben (≈ 15,07 cm) · 12. Hengerből faragott hasáb (hulladék 36,3%, ill. 17,3%) · 13. Átfúrt kocka (717,3 cm³; 731,9 cm²) · 14. Átkötött doboz: szélsőérték a 10.3 módszerével (16 × 16 × 8, 2048 cm³) · 15. Most te jössz! · 16. Megoldás (480 cm³; 80 cm²) · 17. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 21 dia, kb. 13–14 perc; hivatalos: 17 pont)
Fejtörő: 20 láb magas, 3 láb kerületű fára hétszer tekeredő inda („Matematika kilenc fejezetben”) → 29 láb (a 4. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2022. okt. emelt 8. a) | 2 | téglatest felszíne két élből és a térfogatból | 124 dm² |
| 2 | 2023. máj. emelt 3. b) | 3 | hengeres kút mélysége | ≈ 12,7 m |
| 3 | 2023. okt. emelt 2. b) | 4 | családi ház térfogata | ≈ 340 m³ |
| 4 | 2026. máj. emelt 9. b) | 8 | felül nyitott téglatest minimális felszíne (deriválttal és közepekkel) | 60 cm × 60 cm (12 000 cm²) |
| 5 | Gyakorló | – | ferde hasáb, E vetülete az alap középpontja (6√2, 10) | 576 cm³; ≈ 53,1°; ≈ 451,3 cm² |
| 6 | Gyakorló | – | fóliasátor (téglatest + félhenger) | ≈ 402,7 m³; ≈ 268,8 m²; 4,8 m |
| 7 | Gyakorló | – | ferdén levágott henger (d = 10; 8 és 14) | ≈ 863,9 cm³; ≈ 345,6 cm²; ≈ 31° |
| Házi | Gyakorló | – | csavaranya tömege, darabszám 1 kg-ban | ≈ 11,3 g; kb. 88 db |

**Csak visszautalás:** közép: 2021. okt. 6. (4.2), 2022. máj. 15. b) (3.4), 2026. máj. 18. a) (3.4 tananyag). Emelt: 2020. okt. 7. a) és 2021. máj. 9. b) (7.2), 2021. okt. 9. a) (6.8), 2022. okt. 6. c) (11.6), 2022. okt. 8. b) (10.3), 2023. máj. 3. a) (11.3), 2023. okt. 2. a) (12.1), 2. c) (11.6), 2025. máj. 7. a) (6.1), 7. b) (10.3), 2026. máj. 9. a) (11.4).

**Más témakörnek hagyva:** a 14.3-ra és a 14.4-re jelölt részfeladatok (2020. okt. 8. és 18. b), 2021. máj. 16. d), 2026. okt. 18. a); emelt: 2021. okt. 9. b), 2022. máj. 6. c), 2022. okt. 6. b)).

**Fel nem használt hivatalos feladat további gyakorlásra:** nincs; a „További gyakorlásra” diák a máshol megoldott hivatalos feladatokra mutatnak.

**Megjegyzések**
- A leltárban a **2025. máj. emelt 7. a)** „feldolgozható”, de a 6.1 emelt feladatmegoldója már tartalmazza (3. feladat), ezért itt csak visszautalás. Így emelten 4 részfeladat (17 pont) maradt az 5 (21 pont) helyett.
- A 2026. máj. emelt 9. b) eddig a 10.3 és a 11.4 emelt videójában „további gyakorlásra” szerepelt; most itt van kidolgozva.
- A 2026. máj. emelt 9. b) útmutatójában „maximuma lehet, ahol a deriváltja nulla” áll a pdf-ből kinyert szövegben; a videó minimumot mond, előjelváltással igazolva.
- 2023. okt. 18. b): az útmutató kerekített részeredményekkel 3582 cm²-t ír, pontosan 3581,4 cm²; a végeredmény (11 m²) ugyanaz. A videó az útmutató számait használja.
- 2023. okt. emelt 2. b): az ábra adatai a kártyán zárójelben, szövegként szerepelnek; a 2025. máj. 17. c) kártyájáról az ábrára utaló mondat kimaradt.
- A tananyag 19 diás (a szokásos 14–17 helyett), mert a „Most te jössz!” és a megoldása külön dia, és van egy igaz–hamis dia is.
- A `ter.js` két felirat-ütközést jelez (közép 7. feladat, emelt tananyag 11. dia): ezek egymást váltó feliratok, egyszerre nem látszanak.
- A diákat Chrome-ban még nem néztük át; az ábrák képi próbája (rast.js) megtörtént.

### 14.3 Gúla, kúp és csonka testek

Saját ábrák: `03_gula_kup/abrak143.js` (a közös `ter.js`-re épül) – `gula4` (négyoldalú gúla az oldallap- és az oldalél-háromszöggel), `kupA`, `csonkaA`, `vodorA` (kúp, csonka kúp, nyitott vödör a derékszögű háromszögével), `dh` (derékszögű háromszög síkban, a keresett oldal előbb „?”, aztán az érték), `trap` (húrtrapéz tengelymetszet), `eltol` (robbantott ábra).

**Tananyag** (`tananyag/`, 19 dia, kb. 12 perc)
Fejtörő: félmagasságig töltött kúp alakú pohár → 1/8 (a 12. dián).
1. kamerás bevezető · 2. Hol jön elő? · 3. A gúla részei · 4. A két derékszögű háromszög (a = 10, m = 12: mₒ = 13, b = √194) · 5. Felszín, háló (360 cm²) · 6. Miért harmad? (kocka három egybevágó gúlája; 400 cm³) · 7. Hatszög alapú gúla (a = 6, m = 13: 345,5 cm²; 405,3 cm³) · 8. A kúp forgatással · 9. Kúp átmérőből (16; 15: 200π, 320π, 1 liter) · 10. Kiterített palást · 11. Körcikkből kúp (15 cm, 216°: 324π) · 12. A fejtörő · 13. Csonkagúla · 14. Példa (10; 4; 4: 208 cm³, 256 cm²) · 15. Csonka kúp · 16. Vödör (10; 17; 24: 14 liter, 2435 cm²) · 17–18. Most te jössz (a = 16, b = 17: 15; 736; 1082,8) · 19. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 21 dia, kb. 11 perc; 5 hivatalos feladat, 23 pont)
Fejtörő: félkörből ragasztott tölcsér nyílásszöge → 60° (a 4. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. máj. I. rész 7. | 3 | hatszög alapú gúla csúcsai, lapjai, élei | 7, 7, 12 |
| 2 | 2021. okt. 14. a) | 5 | gúla felszíne (a = 66, m = 56) | 12 936 cm² |
| 3 | Gyakorló | – | indiánsátor vászna és térfogata (6 m; 4 m) | 51,8 m²; 37,7 m³ |
| 4 | 2026. okt. 16. d) | 6 | trapéz forgatása az x tengely körül | 48π ≈ 151 |
| 5 | Gyakorló | – | papírtölcsér 12 cm-es, 240°-os körcikkből | 16 cm; 8,94 cm; 6 dl; 48,2° |
| 6 | 2023. máj. 17. c) | 4 | húrtrapéz forgatása a szimmetriatengelye körül | 2742 cm³ |
| 7 | Gyakorló | – | csonkagúla alakú virágláda (30; 50; 24) | 39,2 liter; 5060 cm² |
| 8 | 2024. okt. 18. c) | 5 | a Badacsony mint csonka kúp | 1,547 km³, igaz |
| 🏠 | Gyakorló | – | félmagasságban elvágott kúp (6; 8) | 84π cm³; 45π cm² |

Más altémának hagyva (14.4): 2021. okt. 14. b), 2022. máj. 17. a)–b), 2020. okt. 18. b).

**Emelt tananyag** (`emelt_tananyag/`, 19 dia, kb. 13–14 perc)
Fejtörő: kúp alakú torta három egyenlő magas szelete → 1 : 7 : 19 (a 11. dián).
1. kamerás bevezető · 2. Mit kérnek? · 3–4. A csonka kúp térfogatának levezetése · 5. Csonkagúla · 6. A csonka kúp palástjának levezetése · 7. Oldallap és oldalél szöge (a = 8, 60°: 50,8°) · 8. Két szomszédos oldallap szöge (104,5°) · 9. Szabályos tetraéder · 10. k, k², k³ · 11. A fejtörő · 12. Pohár csúcsával lefelé, félig (9,52 cm) · 13. Tartály csúcsával fölfelé, 60% (7,9 cm) · 14. Ferde metszet, élarányok szorzata · 15. Gúlába írt kocka (x = 4) · 16. Kúpba írt legnagyobb henger (r = 6, 144π) · 17–18. Most te jössz (háromoldalú gúla: 31,2; 73,9°; 27,3) · 19. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 23 dia, kb. 14 perc; 6 hivatalos részfeladat, 34 pont)
Fejtörő: megfordított, kúp alakú üveg (20 cm; 10 cm víz) → 0,87 cm (a 3. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. okt. emelt 3. a) | 4 | a Kinizsi-kilátó gerendáinak hajlásszöge | 74,2° |
| 2 | 2022. okt. emelt 6. b) | 5 | megdöntött vályú vize (gúla) | 15 006 cm³ ≈ 15 liter |
| 3 | 2022. máj. emelt 6. c) | 8 | csonka kúp közelítése hengerrel, relatív hiba | −2,4% |
| 4 | 2020. máj. emelt 3. a) | 6 | gúlaháló hulladéka | 200 ≤ H < 300 cm² |
| 5 | Gyakorló | – | félig töltött vödör (10; 15; 20) | 9,95 liter; 11,9 cm |
| 6 | Gyakorló | – | gúla ferde síkmetszete (a = 8, m = 6) | 18√5 ≈ 40,2 cm²; 48 és 80 cm³ |
| 7 | 2024. máj. emelt 7. b)–c) | 3 + 8 | homokkupac térfogata, a legnagyobb térfogatú kúp | 2,3 m³; r ≈ 1,47 m, m ≈ 1,04 m, V ≈ 2,35 m³ |
| 🏠 | Gyakorló | – | kúp alakú tartály (2 m; 1 m), +100 liter | 262 liter; 11,4 cm |

Csak visszautalás: 2022. okt. emelt 6. c) (11.6 E), 6. a) (7.2 E), 2024. máj. emelt 7. a) (3.4 E). Más altémának hagyva: 2024. okt. emelt 6. b) (14.4).

Fel nem használt hivatalos feladat további gyakorlásra: 2022. máj. 17. a)–b) (a 14.4 is csak gyakorlásra ajánlja); a leltár mind a 11 feldolgozható részfeladata bekerült.

Megjegyzések
- A 2020. máj. emelt 3. a) szövegében az „de kevesebb 300 cm²-nél” szóhasználat a hivatalos lapé (szó szerint átvéve).
- A hosszabb feladatszövegekből kihagyott részeket […] jelzi.
- A 2024. máj. emelt 7. c) a 10.3 emelt videóban ajánlott gyakorlófeladatként szerepel; a megoldása itt van. A 2020. máj. emelt 3. a)-ra a 11.7 emelt videó utal előre.
- A 14.4-es videókra való előreutalás (2021. okt. 14. b), 2020. okt. 18. b), 2024. okt. emelt 6. b)) a 14.4 jelenlegi fájljaiban megvan.
- Az ábrák Chrome nélküli rajzpróbával ellenőrizve; a diák állóképes (kockak) átnézése hátravan.

### 14.4 Gömb, összetett és hasonló testek

Saját ábrák: `04_gomb_osszetett_testek/abrak144.js` – `J` (pont a kép síkjában), `felgomb` (félgömb összetett testhez), `racsKocka` (egységkockákra osztott kocka), `eltol`, `ivPontok` (körív pontjai síkban), valamint közös rövidítések (`KARTYA`, `ELL`, `OTLET`, `N`, `K`, `KOB`). Minden ábra a közös `ter.js`-szel készült.

**Tananyag** (`tananyag/`, 19 dia, kb. 13 perc)
Fejtörő: három teniszlabda hengeres dobozban, magasság vagy kerület? → a kerület (2πr ≈ 6,28r > 6r; a 7. dián).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Gömb és síkmetszete (R = 10, d = 6, r = 8) · 4. Felszín és térfogat (r = 6: 144π, 288π) · 5. Sugár a térfogatból (500 cm³: 4,92 cm) · 6. Félgömb (r = 5: 261,8 cm³, 235,6 cm²) · 7. A fejtörő, a 2/3-os arány · 8. Összetett test térfogata (keljfeljancsi, 240π) · 9. Felszíne: „festékes szabály” (132π) · 10. Kivájt test (mozsár: 680,7 cm³, 195π) · 11. λ, λ², λ³ (kockák) · 12. Makett 1 : 20 · 13. Térfogatból magasság (3,375 → 1,5) · 14. Beolvasztás (8 golyó; gömbből henger, 18 cm) · 15. Golyó a vízben (1 cm, 882 g) · 16. Igaz vagy hamis? · 17–18. Most te jössz: kapszula (871,3 mm³, 160π) · 19. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 24 dia, kb. 12 perc + szünetek)
Fejtörő: egy 30 cm-es vagy két 22 cm-es dinnye? → az egy nagy, kb. 27%-kal több (a 4. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2025. máj. I. rész 7. | 2 | 3 cm sugarú félgömb térfogata | 18π ≈ 56,5 cm³ |
| 2 | 2023. máj. I. rész 11. | 2 | 1989 cm³-es gömb sugara | 7,8 cm |
| 3 | 2020. okt. I. rész 8. | 3 | b élű kocka felszíne 13,5 cm², a 2b élűé | 54 cm² |
| 4 | 2024. okt. II. rész 17. a) | 5 | 18 és 21,5 cm átmérőjű labda térfogata | kb. 70%-kal nagyobb |
| 5 | 2021. okt. II. rész 14. b) | 4 | félmagasságban elvágott gúla csonkagúlája | 71 148 cm³ |
| 6 | 2021. máj. II. rész 16. d) | 7 | 1 m³-es, hasonló jégkorong | 52 cm és 156 cm |
| 7 | 2020. okt. II. rész 18. a)–b) | 2 + 8 | acélszög hossza; darabszám 10 dkg-ban | 28,5 mm; kb. 140 db |
| 8 | 2026. okt. II. rész 18. a) | 9 | 15 csokigolyó a hatszög alapú dobozban | kb. 17% |
| 🏠 | 2020. máj. II. rész 14. c) | 6 | 4 kg-os sárgaréz golyó átmérője | kb. 9,6 cm |

Fel nem használt hivatalos feladat további gyakorlásra (a 23. dián, eredménnyel): 2022. máj. 17. a) (6 p) kb. 2293 cm³; b) (6 p) kb. 933 cm².
Csak visszautalás: 2021. okt. 14. a) (14.3).

**Emelt tananyag** (`emelt_tananyag/`, 18 dia, kb. 13 perc)
Fejtörő: középen átfúrt golyó, a gyűrű 6 cm magas; mekkora a térfogata? → 36π ≈ 113,1 cm³, a golyó méretétől függetlenül (a 14. dián, Cavalieri-elvvel).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Köré írt gömb: téglatest, kocka (2, 3, 6: R = 3,5) · 4. Henger a gömbben (R = 10) · 5. Kúp a gömbben (r = 12, m = 18 és m = 8: R = 13) · 6. Szabályos gúla (a = m = 8: R = 6) · 7. Beírt gömb: V = Aρ/3 · 8. Gömb a kúpban két úton (4,8) · 9. Szabályos tetraéder (R = 3ρ) · 10. Derékszögű háromszög az átfogó körül (7, 24, 25: 1182 cm³) · 11. Kivájást adó forgatás (7, 15, 20: 336π, 420π) · 12. A gömb térfogata Cavalieri-elvvel · 13. Gömbszelet, gömbsüveg (R = 10, m = 4) · 14. A fejtörő · 15. Legnagyobb kúp a gömbben (R = 6: m = 8, 268,1 cm³) · 16–17. Most te jössz: kocka két gömbje (3√3, 52,4%) · 18. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 20 dia, kb. 12 perc + szünetek)
Fejtörő: 1 m élű ládában 1 m átmérőjű gömb; befér-e a sarokba egy 22 cm-es focilabda? → igen, 26,8 cm átmérőig (a 4. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. okt. emelt 9. b) | 4 | torta félgömb alakú búra alatt | V = 225πm − πm³ |
| 2 | 2024. okt. emelt 6. b) | 4 | OAB háromszög az OA körül forgatva | kb. 1688 cm³ (az útmutatóban 1691) |
| 3 | 2020. okt. emelt 4. c) | 7 | három pingponglabda a dobozban | kb. 58% |
| 4 | Gyakorló | – | gúla (a = 12, mₒ = 10) beírt és köré írt gömbje | ρ = 3 cm; R = 8,5 cm; a középpont kívül |
| 5 | Gyakorló | – | húrtrapéz (14, 8, 5) a két alapja körül | 160π, 104π; 192π, 152π |
| 6 | Gyakorló | – | félgömb alakú tál (R = 15, 9 cm víz) | 3,05 liter; 23,6° |
| 7 | Gyakorló | – | gömbbe írt henger legnagyobb palástja (R = 10) | 200π ≈ 628,3 cm²; a gömbfelszín fele |
| 🏠 | Gyakorló | – | négy narancs (r = 4) kupaca | 8 + 8√6/3 ≈ 14,5 cm |

Csak visszautalás: 2021. okt. emelt 9. c) (10.3), 2024. máj. emelt 7. a) (3.4).
Más témakörnek hagyva: 2024. okt. emelt 6. a) (8 p, körcikk és háromszög), c) (4 p, színezés).

Megjegyzések:
- 2024. okt. emelt 6. b): az útmutató 11,6-ra kerekített sugárral 1691 cm³-t ad, a pontos érték 1688,3 cm³. A videó 1688-at ír, és kimondja az eltérés okát.
- 2021. okt. emelt 9. b): a képlet levezetése a 10.3-as emelt feladatvideóban egy mondatban már elhangzik (a c) rész kedvéért); itt teljes, pontozott megoldásként szerepel.
- 2024. okt. 17. a) a 7.2-es feladatvideó „további gyakorlásra” listáján is szerepel, megoldás nélkül.
- A kivonatolt txt-ben a 2020. okt. 18. b) és a 2022. máj. 17. képletei töredezettek; a számokat újraszámoltuk.
- A diákat képként még nem néztük meg (a render tilos volt), csak az ábrákat; a szövegek tördelése állóképen ellenőrizendő.
