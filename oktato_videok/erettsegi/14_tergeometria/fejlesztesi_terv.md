# Érettségi felkészítő – 14. Térgeometria: fejlesztési terv

Állapot: **a terv jóváhagyva** (a tanár, 2026-12-24). A videók még nem készültek el.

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
1. ☑ A terv jóváhagyása (2026-12-24). 2. ☐ A közös ábrafájl (`ter.js`) elkészítése és képi próbája, hogy az altémák ne külön-külön rajzolják újra. 3. ☐ 14.1–14.4 videói. 4. ☐ Hangfelvétel.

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
- 2025. máj. 7. a) 4 p – Nyitott doboz anyagköltsége: magasság, maximális térfogat; lapok kétszínű festése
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
A videók elkészültekor kerül ide a diasor és a feladattáblázat, mint a korábbi témaköröknél.
