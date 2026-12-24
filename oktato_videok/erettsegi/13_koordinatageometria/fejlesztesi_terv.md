# Érettségi felkészítő – 13. Vektorok és koordinátageometria: fejlesztési terv

Állapot: **a terv jóváhagyva** (a tanár, 2026-12-24). A videók még nem készültek el.

## 1. Videók
13 középszintű és 13 emelt szintű feladatsorból (2020–2026) ennyiben szerepelt az altéma. A „még feldolgozható” oszlop azokat a részfeladatokat számolja, amelyek egyik kész videóban (1–12. témakör) sem szerepelnek, és itt a helyük.

| Altéma | Közép | Emelt | Még feldolgozható, közép | Még feldolgozható, emelt | Videók |
|---|---|---|---|---|---|
| 13.1 Vektorok, műveletek, skaláris szorzat | 7 / 13 | 2 / 13 | 6 (18 p) | 1 (2 p) | 4 videó |
| 13.2 Pontok, felezőpont, osztópont, távolság | 6 / 13 | 2 / 13 | 4 (10 p) | 0 (0 p) | 4 videó |
| 13.3 Az egyenes egyenlete | 8 / 13 | 5 / 13 | 7 (31 p) | 2 (11 p) | 4 videó |
| 13.4 A kör egyenlete, kör és egyenes | 6 / 13 | 4 / 13 | 4 (16 p) | 4 (15 p) | 4 videó |
| 13.5 A parabola (csak emelt) | – | 2 / 13 | – | 3 (15 p) | 2 videó (csak emelt) |

**Összesen: 8 középszintű + 10 emelt szintű videó.** Minden altéma külön kapja a négy videót (tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás), összevonás nincs. Ahol kevés a hivatalos feladat, saját, érettségi szintű „Gyakorló feladat” egészíti ki (forrás és pont nélkül).

## 2. Közös felépítés és ábrák
- **Közös ábra (`koordgeo.js`)**: koordináta-rendszer rácson, **a két tengelyen azonos egységgel** (a kör kör maradjon, a merőleges merőlegesnek látsszon); vektornyíl, a látható részre vágott egyenes, kör, pont koordinátákkal, derékszögjel. A 8. témakör `grafikon.js` rajzolójából indul ki, de azt nem módosítja.
- **Visszatérő menet: „vázlat – mit ismerek – képlet – behelyettesítés – ellenőrzés az ábrán”.** Minden feladathoz pontos ábra; a leolvasott érték csak ellenőrzés, az érettségin számolni kell.
- **Visszatérő elem: „mi kell az egyeneshez?” kártya** (egy pont + egy irány: normálvektor, irányvektor vagy meredekség).
- Magyar jelölés: a koordináták között pontosvessző, a vektor félkövér vagy nyilas betű; az egyenes egyenlete elsősorban normálvektoros alakban, mellette az y = mx + b.
- Ismétlés elkerülése: a lineáris függvény a 8.2-ben, az érintő deriválással a 10.2-ben, a parabola mint függvény a 6.4-ben és a 8.3-ban, a háromszög köré írt köre a 11.4-ben, a koszinusztétel vektoros bizonyítása a 12.3 emelt tananyagában már szerepelt: csak visszautalás.

## 3. Altémák
A fejtörő a tananyagvideóé (a válasz a lecke egyik diáján jön); a másik három videó saját, ettől különböző fejtörőt kap.

### 13.1 Vektorok, műveletek, skaláris szorzat
- Fejtörő: egy csónak a partra merőlegesen 4 m/s-mal halad, a folyó sodrása 3 m/s, a meder 80 m széles. Milyen gyors a parthoz képest, és mennyivel lejjebb ér partot? (5 m/s; 20 s alatt átér, 60 m-rel lejjebb)
- Tananyag: a vektor fogalma, összeadás (háromszög- és paralelogramma-szabály), kivonás, számmal szorzás, koordináták („végpont mínusz kezdőpont”), hossz, skaláris szorzat, merőlegesség, két vektor szöge, 90°-os elforgatás.
- Emelt: vektorfelbontás két irányra, szakaszarányok bizonyítása kétféle úttal, térvektorok, a skaláris szorzat tulajdonságai, geometriai bizonyítás skaláris szorzattal (pl. a magasságvonalak egy pontban metszik egymást).

### 13.2 Pontok, felezőpont, osztópont, távolság
- Fejtörő: a kincs a T(2; 1) tölgyfa és a K(14; 10) kút közti szakaszon van, a kúttól kétszer olyan messze, mint a tölgytől. Hol kell ásni, és hány egységre a tölgytől? (a (6; 4) pontban, 5 egységre; TK = 15)
- Tananyag: két pont távolsága (Pitagorasz-tételből), felezőpont, középpontos tükörkép, harmadolópont, súlypont, a paralelogramma negyedik csúcsa, síkidom típusának igazolása távolságokkal.
- Emelt: adott arányú osztópont, pont és egyenes távolsága, párhuzamos egyenesek távolsága, háromszög területe koordinátákkal.
- Emelten nincs szabad hivatalos feladat: az emelt feladatmegoldó végig gyakorló feladatokból áll.

### 13.3 Az egyenes egyenlete
- Fejtörő: egy hajó egyenes vonalban halad az A(1; 2) ponton át a B(4; 4) pont felé. A (13; 10) pontban zátony van. Nekimegy, ha nem fordul el? (igen: 2x − 3y = −4, és 2 · 13 − 3 · 10 = −4)
- Tananyag: irányvektor, normálvektor, meredekség és átváltásuk; egyenlet pontból és irányból, két pontból; párhuzamos és merőleges egyenes; metszéspont; magasságvonal, oldalfelező merőleges, súlyvonal; tengelymetszetek.
- Emelt: két egyenes hajlásszöge, szögfelezők, ponthalmazok egyenlete, két megoldásos feladatok.

### 13.4 A kör egyenlete, kör és egyenes
- Fejtörő: egy adótorony a K(4; 3) pontban áll, a hatósugara 5 km, az út az x tengely. Hány kilométeren van térerő az úton? (8 km: x = 0-tól x = 8-ig)
- Tananyag: középponti egyenlet, középpont és sugár leolvasása, teljes négyzetté alakítás, pont helyzete a körhöz képest, kör és egyenes metszéspontjai, a tengelymetszetek.
- Emelt: érintő adott pontban, külső pontból és adott irányban; két kör kölcsönös helyzete, közös húr; paraméteres feladatok.

### 13.5 A parabola (csak emelt)
- Fejtörő: egy parabolaantenna átmérője 120 cm, a mélysége 20 cm. Hová kell tenni a vevőfejet? (a fókuszba: a tengelyponttól 45 cm-re; 60² = 4f · 20)
- Emelt tananyag: fókusz, vezéregyenes, paraméter (a pont mozog, a két távolság egyenlő marad); origó és eltolt tengelypontú egyenlet; teljes négyzetté alakítás; parabola és egyenes, érintő (diszkriminánssal és deriválással); parabola és kör.
- Emelt feladatmegoldás: a három hivatalos részfeladat és gyakorló feladatok.

## 4. Mappák és nevek
```
oktato_videok/erettsegi/13_koordinatageometria/
  koordgeo.js   (közös ábrák)
  01_vektorok/  02_pontok_tavolsag/  03_egyenes_egyenlete/  04_kor_egyenlete/   (tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/)
  05_parabola/  (emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_13_N_<nev>`, `…_feladatmegoldas`, `erettsegi_13_N_emelt_<nev>`, `…_feladatmegoldas`. Kurzus: `'Érettségi · 13. Vektorok és koordinátageometria'`, emelt: `'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria'`. Weboldal-kulcsok: `e-vektorok`, `e-pontok-tavolsag`, `e-egyenes-egyenlete`, `e-kor-egyenlete`, `e-parabola`. Forrás tananyag: `skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/`.

## 5. Ellenőrzés
- Minden végeredmény számítógéppel ellenőrizve; a feladatok szövege és pontozása a hivatalos lapról és a javítási útmutatóból.
- Minden dia állóképen átnézve, a mozgó ábrák közül altémánként legalább egy próbavideón is.
- Hivatalos feladat felhasználása előtt keresés a kész videókban: egy feladat csak egyszer szerepel.

## 6. Eldöntendő kérdések
Nincs.

## 7. Sorrend
1. ☑ A terv jóváhagyása (2026-12-24). 2. ☐ A közös ábrafájl (`koordgeo.js`) elkészítése és képi próbája, hogy az altémák ne külön-külön rajzolják újra. 3. ☐ 13.1–13.5 videói. 4. ☐ Hangfelvétel.

## 8. Feladatleltár
A weboldal feladattérképéből, összevetve az 1–12. témakör kész videóival. A feladatmegoldókba a legjellemzőbbek kerülnek (középszinten 7–9, emelten 6–8), a többi „további gyakorlásra” egy dián. A leírás mindig az egész feladaté, nem csak a felsorolt részé.

### 13.1 Vektorok, műveletek, skaláris szorzat
**Középszint – feldolgozható (6 részfeladat, 18 pont):**
- 2020. máj. 16. c) 4 p – Háromszög a koordináta-rendszerben: tükörkép, magasságvonal, derékszög; színezések
- 2020. okt. 17. c) 3 p – Gráf adott fokszámokkal; paralelogramma vektorokkal és koordinátákkal
- 2021. máj. 18. c) 4 p – Pontokra illeszkedő egyenesek és háromszögek száma; derékszög, köré írt kör egyenlete
- 2022. máj. 9. 2 p – Kocka testátló-vektora az élvektorokkal kifejezve
- 2023. máj. 6. 2 p – Két pontot összekötő vektor koordinátái
- 2025. máj. 9. 3 p – Szabályos hatszög vektorainak kifejezése két adott vektorral

*Középszint, már szerepel (csak visszautalás):* 2021. okt. 16. a) (12.1 feladatmegoldas); 2021. okt. 16. c) (11.6 feladatmegoldas).

**Emelt szint – feldolgozható (1 részfeladat, 2 pont):**
- 2020. máj. 7. b) 2 p – Húrnégyszög oldala és területe; skaláris szorzat és szélsőértéke

*Emelt szint, már szerepel (csak visszautalás):* 2020. máj. 7. c) (8.4 emelt_feladatmegoldas).

*Emelt szint, másik altéma dolgozza fel:* 2024. máj. 8. b) (→ 13.3).

### 13.2 Pontok, felezőpont, osztópont, távolság
**Középszint – feldolgozható (4 részfeladat, 10 pont):**
- 2020. máj. 16. a) 3 p – Háromszög a koordináta-rendszerben: tükörkép, magasságvonal, derékszög; színezések
- 2022. máj. 8. 2 p – Két pont távolsága koordinátákból
- 2022. okt. 18. c) 3 p – Színes sokszögek kétféle szempont szerint; húzás valószínűsége; háromszög koordinátákkal
- 2024. okt. 14. c) 2 p – Másodfokú függvény értéke, zérushelyei; két pont távolsága és egyenesük egyenlete

*Középszint, már szerepel (csak visszautalás):* 2021. okt. 16. a) (12.1 feladatmegoldas); 2022. okt. 18. d) (11.7 feladatmegoldas); 2026. máj. 15. d) (8.1 feladatmegoldas).

*Középszint, másik altéma dolgozza fel:* 2021. okt. 11. (→ 13.4).


*Emelt szint, már szerepel (csak visszautalás):* 2022. máj. 6. b) (12.1 emelt_feladatmegoldas).

*Emelt szint, másik altéma dolgozza fel:* 2024. máj. 8. b) (→ 13.3).

### 13.3 Az egyenes egyenlete
**Középszint – feldolgozható (7 részfeladat, 31 pont):**
- 2020. máj. 16. b) 4 p – Háromszög a koordináta-rendszerben: tükörkép, magasságvonal, derékszög; színezések
- 2020. okt. 17. d) 9 p – Gráf adott fokszámokkal; paralelogramma vektorokkal és koordinátákkal
- 2021. okt. 16. b) 7 p – Háromszög a koordináta-rendszerben: szög, magasságpont, középpontos nagyítás
- 2023. máj. 10. 2 p – Egyenes és vízszintes egyenes metszéspontja
- 2024. okt. 14. d) 4 p – Másodfokú függvény értéke, zérushelyei; két pont távolsága és egyenesük egyenlete
- 2025. máj. 10. 2 p – Adott ponton átmenő, adott egyenessel párhuzamos egyenes egyenlete
- 2026. okt. 16. b) 3 p – Koordinátás háromszög szöge, oldalegyenese, köré írt köre; trapéz forgatásával kapott csonka kúp

*Középszint, már szerepel (csak visszautalás):* 2024. máj. 16. b) (8.2 feladatmegoldas).

**Emelt szint – feldolgozható (2 részfeladat, 11 pont):**
- 2021. okt. 7. a) 3 p – Függőleges távolság egyenestől; legkisebb négyzetes illesztés; parabola és egyenes közti terület
- 2024. máj. 8. b) 8 p – Kör középpontja, sugara; körbe írt húrtrapéz magassága, szögei; rácspontok a körön

*Emelt szint, már szerepel (csak visszautalás):* 2022. okt. 1. c) (11.4 emelt_feladatmegoldas); 2023. máj. 9. b) (10.2 emelt_feladatmegoldas); 2026. okt. 9. c) (10.2 emelt_feladatmegoldas).

*Emelt szint, másik altéma dolgozza fel:* 2022. okt. 1. b) (→ 13.4).

### 13.4 A kör egyenlete, kör és egyenes
**Középszint – feldolgozható (4 részfeladat, 16 pont):**
- 2021. okt. 11. 4 p – Kör sugara és egyenlete középpontból és kerületi pontból
- 2023. okt. 10. 2 p – Kör középpontja és sugara az egyenletből
- 2024. máj. 16. c) 8 p – Legalább két elem kiválasztása; lineáris függvény két pontból; kör egyenlete és tengelymetszetei
- 2026. máj. 8. 2 p – Kör egyenlete adott középponttal és sugárral

*Középszint, már szerepel (csak visszautalás):* 2021. máj. 18. d) (11.4 feladatmegoldas); 2026. okt. 16. c) (11.4 feladatmegoldas).

**Emelt szint – feldolgozható (4 részfeladat, 15 pont):**
- 2022. okt. 1. a) 2 p, b) 3 p – Kör egyenlete, érintője; tengelyekkel alkotott háromszög köré írt köre
- 2024. máj. 8. a) 3 p – Kör középpontja, sugara; körbe írt húrtrapéz magassága, szögei; rácspontok a körön
- 2025. máj. 4. a) 7 p – Két ponton átmenő, y tengelyen középpontú kör; parabola paramétere

*Emelt szint, már szerepel (csak visszautalás):* 2024. máj. 8. c) (3.1 emelt_feladatmegoldas).

*Emelt szint, másik altéma dolgozza fel:* 2022. máj. 9. a) (→ 13.5); 2022. máj. 9. b) (→ 13.5).

### 13.5 A parabola
**Emelt szint – feldolgozható (3 részfeladat, 15 pont):**
- 2022. máj. 9. a) 4 p, b) 7 p – Parabola fókusza, kör középpontja; közös érintő; parabola alatti terület
- 2025. máj. 4. b) 4 p – Két ponton átmenő, y tengelyen középpontú kör; parabola paramétere

## 9. Feladattáblázatok
A videók elkészültekor kerül ide a diasor és a feladattáblázat, mint a korábbi témaköröknél.
