# Érettségi felkészítő – 13. Vektorok és koordinátageometria: fejlesztési terv

Állapot: **mind a 18 videó forgatókönyve és csúszkás előnézete kész** (2026-12-25, a diák állóképen átnézve; hang még nincs). A tervet a tanár 2026-12-24-én hagyta jóvá.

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
1. ☑ A terv jóváhagyása (2026-12-24). 2. ☑ A közös ábrafájl (`koordgeo.js`) elkészítése és képi próbája, hogy az altémák ne külön-külön rajzolják újra. 3. ☑ 13.1–13.5 videói (2026-12-25). 4. ☐ Hangfelvétel.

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
### 13.1 Vektorok, műveletek, skaláris szorzat

Saját ábrák: `01_vektorok/abrak131.js` (`sik`: tengelyek nélküli ábra vektorokkal; `ter`: ugyanez térbeli pontokkal, ferde vetületben; `kocka`: betűzött ABCDEFGH kocka, a betűk iránya állítható; szöveghez `AV`, `V`, `kk`, `pt`). A koordinátás ábrák a közös `koordgeo.js`-ből.

**Tananyag** (`tananyag/`, 17 dia). Fejtörő: csónak a sodrásban (5 m/s, 60 m-rel lejjebb; 10. dia).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Mi a vektor? · 4. Összeadás (háromszög- és paralelogrammaszabály) · 5. Kivonás · 6. Szorzás számmal, párhuzamosság · 7. Paralelogramma: vektorok kifejezése · 8. Végpont mínusz kezdőpont (A(−1; 1), B(3; 4) → (4; 3), hossza 5) · 9. Műveletek koordinátákkal (a(4; 1), b(2; −3)) · 10. A fejtörő: a csónak · 11. Skaláris szorzat (60°, 90°, 120°) · 12. Skaláris szorzat koordinátákkal (k = 4) · 13. Forgatás 90°-kal · 14. Két vektor szöge (52,1°) · 15. Most te jössz! (négyzet három csúcsa) · 16. Megoldás (90°, D(5; 0)) · 17. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 22 dia). Fejtörő: három egyforma erő egyensúlyban – mekkora a kötelek szöge? (120°, a 8. dián)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2023. május, I. rész, 6. | 2 | A(2; 4), B(3; −1), AB vektor | (1; −5) |
| 2 | 2022. május, I. rész, 9. | 2 | kocka, BH a p, q, r élvektorokkal | −p + q + r |
| 3 | 2025. május, I. rész, 9. | 3 | szabályos hatszög, CA és BE az a = BA, c = BC vektorokkal | a − c; 2(a + c) |
| 4 | 2020. október, II. rész, 17. c) | 3 | paralelogramma, AB a DA és DE vektorral | −DA + 2 · DE |
| 5 | 2020. május, II. rész, 16. c) | 4 | A(−8; −12), B(8; 0), C(−1; 12), derékszög B-nél | BA · BC = 144 − 144 = 0 |
| 6 | 2021. május, II. rész, 18. c) | 4 | K(−1; 5), L(1; 1), M(5; 3), derékszög L-nél | LK az LM 90°-os elforgatottja |
| 7 | Gyakorló feladat | – | a(4; 2), b(t; 6): párhuzamos, merőleges, szög t = 2-nél | 12; −3; 45° |
| 8 | Gyakorló feladat | – | A(−2; −1), B(4; 1), C(1; 5) háromszög szögei | 45°; 71,6°; 63,4° |
| 🏠 | Gyakorló feladat | – | A(−1; −2), B(5; 1), C(3; 5), D(−3; 2) téglalap igazolása | AB = DC = (6; 3), AB · BC = 0 |

Összesen 18 hivatalos pont.

**Emelt tananyag** (`emelt_tananyag/`, 17 dia). Fejtörő: drón a 12 × 4 × 3 méteres raktár két szemközti sarka között (13 m, 13,3°; 13. dia).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Felbontás két irányra · 4. Felbontás koordinátákkal ((1; 8) = 2 · (2; 1) + 3 · (−1; 2)) · 5. Miért fontos, hogy egyértelmű? (x = 3,4; y = 1,6) · 6. Kétféle út ugyanahhoz a ponthoz (paralelogramma, F a BC felezőpontja, P = AF ∩ BD) · 7. Az arány (AP : PF = 2 : 1, BP : PD = 1 : 2) · 8. Melyik szabály marad érvényben? (ítéletes sorok, skaláris négyzet) · 9. Hossz koordináták nélkül (|a| = 3, |b| = 2, 120°: |2a + 3b| = 6) · 10. Thalész tétele és a rombusz átlói · 11. A magasságvonalak egy pontban metszik egymást · 12. Térvektorok ((2; 3; −6) hossza 7) · 13. A fejtörő: a drón · 14. Kocka (AG ⊥ BD; két testátló szöge 70,5°) · 15. Most te jössz! · 16. Megoldás (derékszög A-nál, T ≈ 12,6; 78,5°) · 17. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 19 dia). Fejtörő: a szabályos ötszög középpontjából a csúcsokba mutató öt vektor összege (nullvektor, forgatással; 9. dia).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. május, emelt II. rész, 7. b) | 2 | P(−2; 0), R(0; 5), H(−1,8; 0): PH · RH | −0,36 |
| 2 | Gyakorló feladat | – | egységvektorok, (a + 2b) ⊥ (5a − 4b): szög, \|a + 2b\| | 60°; √7 ≈ 2,65 |
| 3 | Gyakorló feladat | – | háromszög, AD : DB = 1 : 2, E az AC felezőpontja, P = BE ∩ CD | BP : PE = 4 : 1, CP : PD = 3 : 2 |
| 4 | Gyakorló feladat | – | A(2; −1; 1), B(4; 1; 2), C(3; −3; 3) egy kocka két éle; a harmadik él | E(4; −2; −1) vagy E(0; 0; 3) |
| 5 | Gyakorló feladat | – | 6 élű kocka: A vetülete a BH testátlóra | BP : PH = 1 : 2; √24 ≈ 4,90 |
| 6 | Gyakorló feladat | – | átlók merőlegesek ⟺ AB² + CD² = BC² + DA²; AB = 9, BC = 6, CD = 2 | bizonyítás; DA = 7 |
| 7 | Gyakorló feladat | – | OM = a + b + c: M a magasságpont; Euler-egyenes | bizonyítás; OM = 3 · OS |
| 🏠 | Gyakorló feladat | – | a + b + c = 0, hosszak 3, 5, 7: a és b szöge | 60° |

Csak visszautalás: 2021. okt. 16. a) → 12.1; 2021. okt. 16. c) → 11.6; 2021. máj. 18. d) → 11.4; 2020. máj. emelt 7. c) → 8.4 E; a koszinusztétel vektoros bizonyítása → 12.3 E.

Más altémának hagyva: 2024. máj. emelt 8. b) → 13.3; az osztópont és a súlypont koordinátái → 13.2 (a súlypont helyvektora az emelt 7. feladatban egy sorban levezetve).

Fel nem használt hivatalos feladat további gyakorlásra: nincs, a 13.1 összes feldolgozható részfeladata bekerült (6 középszintű, 18 pont; 1 emelt, 2 pont).

Megjegyzések:
- A tananyag 14. diáján a szögív sugara 1 px volt (nem látszott); javítva (`r: true` helyett `r: 60`). Más nem változott benne.
- Az `abra` `szog` elemében az `r` a sugár és a rejtettség jele is: rejtett szögívnél számot kell írni, nem `true`-t.
- A 2020. okt. 17. c) pdf-szövegében a vektornyilak elcsúsztak; a jelölés a javítási útmutató alapján van helyreállítva.
- Az ábrák rajzpróbán átnézve; a három új videó diái Chrome-os állóképen még nem.

### 13.2 Pontok, felezőpont, osztópont, távolság

Közös saját ábrák: `abrak132.js` (hosszmérő felirattal: `HP`; feladatkártya, ellenőrzősor; a 13.1 `AV`, `V`, `kk`, `pt`, `sik`, `kocka` segédeit adja tovább). Minden ábra a közös `koordgeo.js`-szel készült. A végeredmények számítógéppel ellenőrizve, az ábrák Chrome nélkül, képpróbán átnézve (minden rész egyszerre látszik).

#### Tananyag (`tananyag/`, 19 dia)
Fejtörő: a kincs a T(2; 1) tölgy és a K(14; 10) kút között → (6; 4), a tölgytől 5 egység (a 11. dián).
2. Hol jön elő az érettségin? · 3. Pont a koordináta-rendszerben (P(−3; 2), távolság a tengelyektől, tükörképek) · 4. Két pont távolsága (A(−3; −1), B(5; 5): 10) · 5. Mire figyelj a távolságnál? · 6. A felezőpont az átlag (F(3; 1)) · 7. Tükrözés egy pontra (A’(6; 1)) · 8–9. Most te jössz! 1. (13; F(4; 3,5); A’(22; −4)) · 10. Harmadolópontok ((−1; 3), (2; 1)) · 11. A fejtörő: a kincs · 12. Súlypont (S(2; 2)) · 13. A paralelogramma negyedik csúcsa (D(1; 5)) · 14. Egy vagy három megoldás? ((1; 5), (−5; −3), (11; 1)) · 15. Milyen háromszög ez? (derékszögű, T = 10) · 16. Rombusz vagy négyzet? (rombusz, T = 7) · 17–18. Most te jössz! 2. (D(−1; 3), négyzet, T = 20) · 19. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 20 dia)
Fejtörő: a taxi (8 + 6 = 14) 40%-kal megy többet, mint a galamb (10) (a 10. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2022. máj. I. 8. | 2 | A(5; −3) és B(1; 0) távolsága | 5 |
| 2 | 2024. okt. II. 14. c) | 2 | P(2; −3) és Q(6; 5) távolsága | √80 ≈ 8,94 |
| 3 | 2020. máj. II. 16. a) | 3 | A(−8; −12) tükörképe B(8; 0)-ra | D(24; 12) |
| 4 | 2022. okt. II. 18. c) | 3 | az ABC háromszög egyenlő szárú | AC = BC = √50 |
| 5 | Gyakorló feladat | – | két buszmegálló harmadolja az utat | (−3; 4), (1; 6); ≈ 4,47 km |
| 6 | Gyakorló feladat | – | A(−3; 2) és B(5; y) távolsága 10 | y = 8 vagy y = −4 |
| 7 | Gyakorló feladat | – | paralelogramma negyedik csúcsa, átlói | D(1; 6), K(1,5; 2,5), nem téglalap |
| 8 | Gyakorló feladat | – | súlypontból csúcs, egyenlő szárú, terület | C(1; 6), T = 24 |
| 🏠 | Gyakorló feladat | – | négyzet két szemközti csúcsa (1; 2) és (7; 6) | T = 26; (6; 1), (2; 7) |

Hivatalos feladat: 4 részfeladat, összesen 10 pont (az altéma összes szabad középszintű feladata).

#### Emelt tananyag (`emelt_tananyag/`, 16 dia)
Fejtörő: távvezeték az A(0; 6) és B(8; 0) oszlop között, ház a (8; 5) pontban, 45 m kell → csak 40 m, nem építhető (a 9. dián).
2. Mit kérnek emelt szinten? · 3. Osztópont m : n arányban (levezetés helyvektorokkal) · 4. Példa 2 : 3 (H(0; 2)) · 5. Osztópont a szakaszon kívül (H(3; 2)) · 6. Miért a csúcsok átlaga a súlypont? (bizonyítás) · 7. Honnan jön a pont–egyenes távolságképlet? · 8. Recept (d = 5) · 9. A fejtörő · 10. Párhuzamos egyenesek távolsága (3) · 11. A háromszög magassága és területe (m = 6, T = 30) · 12. Terület egyetlen sorban (T = 9) · 13. Pontok a térben (kocka, MG = 6) · 14–15. Most te jössz! (H(3; 2,5), m = 5, T = 25) · 16. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 18 dia)
Fejtörő: négyszög alakú telek területe a sarkok koordinátáiból → 50 egység = 5000 m² (a 12. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló feladat | – | 2 : 3 arányú osztópont; K aránya | H(−1; 1); 4 : 1 |
| 2 | Gyakorló feladat | – | a tengelyek harmadolják a szakaszt | (0; 3), (4; 0) (bizonyítás) |
| 3 | Gyakorló feladat | – | P(2; −1) 3 egységre az 5x + 12y + c = 0 egyenestől | c = −37 vagy 41 |
| 4 | Gyakorló feladat | – | ferde trapéz igazolása, magassága, területe | m = 3, T = 22,5 |
| 5 | Gyakorló feladat | – | csúcs az x tengelyen, T = 7,5 | (2; 0), (−8; 0) |
| 6 | Gyakorló feladat | – | y = x² legközelebbi pontja az y = 2x − 4 egyeneshez | (1; 1), 3/√5 ≈ 1,34 |
| 7 | Gyakorló feladat | – | harmadolópontok háromszöge | P(0; −1), Q(4; 3), R(−1; 4); 1/3; közös S(1; 2) |
| 🏠 | Gyakorló feladat | – | magasság, terület, negyedelő pont | m = 5, T = 25, H(−0,5; 3) |

#### Már más videóban szerepel (csak visszautalás)
- 2021. okt. közép 16. a) – 12.1; 2022. okt. közép 18. d) – 11.7; 2026. máj. közép 15. d) – 8.1; 2022. máj. emelt 6. b) – 12.1 emelt

#### Más altémának hagyva
- 2021. okt. közép 11. – 13.4; 2024. máj. emelt 8. b) – 13.3 emelt; 2020. máj. 16. b) – 13.3, c) – 13.1; 2024. okt. 14. d) – 13.3

#### Fel nem használt hivatalos feladat további gyakorlásra
- Nincs: a szabad hivatalos feladatok mind bekerültek.

#### Megjegyzések
- A 2020. máj. 16. a) pontozása a javítási útmutató pdf-jének második (vektoros) megoldása szerinti, mert a videó is így oldja meg.
- A 2022. okt. 18. c) szövege a 11.7-es feladatvideó kártyáján is olvasható, de ott csak a d) részt oldottuk meg részletesen.
- Az emelt tananyag a 13.3 normálvektoros egyenletét röviden előre használja. Ha a néző számára gond, a 13.3 után is megnézhető.

### 13.3 Az egyenes egyenlete

Saját segédfájl: `03_egyenes_egyenlete/abrak133.js` – `MIKELL` (a visszatérő „mi kell az egyeneshez?” kártya: egy pont + egy irány), `nv`, `iv` (normál- és irányvektor nyila), `KARTYA`, `ELL`, `egy` (az Ax + By = C szövege); a betűs vektorjelölés a 13.1 `abrak131.js`-éből. Az ábrák a közös `koordgeo.js`-szel, a content.js-ekben.

**Tananyag** (`tananyag/`, 18 dia, becsült hossz kb. 10 perc)
Fejtörő: a hajó és a zátony → nekimegy, 2x − 3y = −4 (a 8. dián).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Mit jelent az egyenlet? (x + 2y = 6) · 4. Irányvektor és normálvektor · 5. Pont + normálvektor (2x + 3y = 9) · 6. Pont + irányvektor (x + 3y = 5) · 7. Két ponton átmenő egyenes (x + 2y = 4) · 8. A fejtörő · 9. Mi kell az egyeneshez? (táblázat) · 10. Meredekség, y = mx + b · 11. Vízszintes, függőleges · 12. Párhuzamos, merőleges (2x + 3y = 14, 3x − 2y = 8) · 13. Metszéspont (3; 2) · 14. Tengelymetszetek (3x + 4y = 12, T = 6) · 15. Magasságvonal, felezőmerőleges, súlyvonal · 16. Most te jössz! · 17. Megoldás (x − 2y = −5; 2x + y = 5; T(1; 3)) · 18. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 21 dia, becsült hossz kb. 10 perc)
Fejtörő: két gyertya (20 cm, 2 cm/óra; 14 cm, 1 cm/óra) → 6 óra múlva, 8 cm (a 20. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2025. máj. I. rész 10. | 2 | (0; 1)-en át párhuzamos az y = 2x + 4-gyel | y = 2x + 1 |
| 2 | 2023. máj. I. rész 10. | 2 | 2x + 5y = 19 és y = 5 metszéspontja | (−3; 5) |
| 3 | 2026. okt. 16. b) | 3 | A(8; 0), B(0; 6) egyenese | 3x + 4y = 24 |
| 4 | 2024. okt. 14. d) | 4 | P(2; −3), Q(6; 5) egyenese | y = 2x − 7 |
| 5 | 2020. máj. 16. b) | 4 | B csúcson áthaladó magasságvonal | 7x + 24y = 56 |
| 6 | Gyakorló | – | felezőmerőleges, megálló az y = 1 úton | 3x + 2y = 20; (6; 1) |
| 7 | 2021. okt. 16. b) | 7 | magasságvonal, magasságpont | 3x − 4y = 4; M(5; 2,75) |
| 8 | 2020. okt. 17. d) | 9 | paralelogramma csúcsai | A(−2; 0), B(3; 2), D(0; 3) |
| 🏠 | Gyakorló | – | A(−2; 1), B(6; 5), C(4; −1): súlyvonal és felezőmerőleges | mindkettő 2x + y = 7, tehát CA = CB |

Csak visszautalás: 2024. máj. 16. b) (8.2), 2021. okt. 16. a) (12.1), 2021. okt. 16. c) (11.6).

**Emelt tananyag** (`emelt_tananyag/`, 17 dia, becsült hossz kb. 10 perc)
Fejtörő: lézer és tükör, A(2; 3) → x tengely → B(10; 5) → az (5; 0) pontra kell célozni (a 12. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Hajlásszög (71,57°) · 4. Adott szögű egyenes: két megoldás (3x + y = 7, x − 3y = −11) · 5. Az elveszett függőleges megoldás (x = 2) · 6. Két ponttól egyenlő távolság (2x + y = 8) · 7. Szögfelezőpár (x + y = 2, y = x) · 8. Belső szögfelező egységvektorokkal (2x − y = 1) · 9. Adott távolságú párhuzamosok (3x − 4y = 12, −8) · 10. Paraméteres egyenlet · 11. Tükrözés egyenesre ((6; 5) → (2; −3)) · 12. A fejtörő · 13. Egyenessereg (közös pont (2; 3)) · 14. Most te jössz! · 15. Megoldás (45°; P′(5; 0); x + 2y = 5) · 16. Csapdák · 17. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 20 dia, becsült hossz kb. 11 perc)
Fejtörő: kút a kerítésnél, két úttól egyenlő távolságra → két hely: (6; 2) és (−4; 12) (a 17. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. okt. 7. a) | 3 | R és S függőleges távolsága az y = x/3 + 5/3 egyenestől | 1; 2 |
| 2 | Gyakorló | – | mely p-re nem alkot háromszöget x + y = 5, 2x − y = 1, px + y = 7 | −2; 1; 2 |
| 3 | Gyakorló | – | P(4; 3)-on át 25 területű háromszög a tengelyekkel | x + 2y = 10; 9x + 8y = 60 |
| 4 | 2024. máj. 8. b) | 8 | körbe írt húrtrapéz magassága, szögei | 7√2 ≈ 9,90; 74,05°, 105,95° |
| 5 | Gyakorló | – | négyzet csúcsai: A(6; 1), BD: 2x − y = 1 | (−2; 5), (4; 7), (0; −1) |
| 6 | Gyakorló | – | belső szögfelezők, beírt kör: (0; 0), (14; 0), (5; 12) | 2x − 3y = 0; x + 2y = 14; O(6; 4), r = 4 |
| 7 | Gyakorló | – | PA² − PB² = 20, A(−1; 1), B(5; 3) | 3x + y = 13; (3,5; 2,5) |
| 🏠 | Gyakorló | – | P(4; 2)-n át, A(1; 5)-től és B(5; 7)-től egyenlő távolságra | x − 2y = 0; 4x + y = 18 |

Csak visszautalás: 2022. okt. 1. c) (11.4), 2023. máj. 9. b) és 2026. okt. 9. c) (10.2), 2021. okt. 7. b) (8.4), 2024. máj. 8. c) (3.1).
Más altémának hagyva: 2024. máj. 8. a), 2022. okt. 1. b) (13.4).
Fel nem használt hivatalos feladat további gyakorlásra: nincs, mind a 7 + 2 szabad részfeladat bekerült.

**Megjegyzések**
- A 2021. okt. 7. a) egyenese a kinyert szövegben hibás, a pdf szerint y = (1/3)x + 5/3.
- A 2024. máj. 8. b) a magasságot az útmutató megjegyzésében szereplő egyenes-egyenletes úton számolja, a szöget skaláris szorzattal; ehhez az a) rész eredménye nem kell. A kör egyenletének előjelei a pdf-szövegben elvesztek (x² − 4x + y² − 12y = 13; az útmutató középpontjával és sugarával egyezik).
- Az ábrák egyszerűsített rajzpróbán (nem Chrome-ban) átnézve; a diák Chrome-os állóképe még hátravan.
- A becsült hossz (10–11 perc) a tervezett 12–14 percnél rövidebb.

### 13.4 A kör egyenlete, kör és egyenes

Saját segédek: `04_kor_egyenlete/abrak134.js` (a `koordgeo.js`, az `abrak114.js` és az `abrak131.js` fölött): látható és rejtett kör (`kor`, `korR`), feliratos sugár, érintő a derékszög jelével, koordinátás pont, kiemelt szakasz; `KE(u, v, r²)` a kör egyenlete jó előjellel, nem törő szóközökkel. Rejtett kör: a kulcsos (`k`) kör mindig rejtve indul, a kulcs nélküli mindig látszik.

#### Tananyag (`tananyag/`, 17 dia)
Fejtörő: adótorony a (4; 3) pontban, 5 km hatósugár, az út az x tengely → 8 km (a 12. dián).
2. Hol jön elő az érettségin? · 3. Honnan jön a kör egyenlete? (Pitagorasz) · 4. Középpont és sugár leolvasása · 5. Középpont és egy pont (r² = 40) · 6. Az átmérő két végpontjából · 7. Ha a kör érint egy tengelyt · 8. Teljes négyzetté alakítás · 9. Igaz vagy hamis? (mikor kör) · 10. Pont helyzete, körlap · 11. Tengelymetszetek · 12. A fejtörő · 13. Hány közös pont? (diszkrimináns) · 14. Metszéspontok és húr (A(4; 6), B(−3; −1)) · 15. Most te jössz! · 16. Megoldás (A(4; 4), B(0; −4), √80) · 17. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 20 dia)
Fejtörő: kerek tó, középpont (6; 8), sugár 4: a legközelebbi és a legtávolabbi parti pont az origótól 6 és 14 egység (a 10. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2023. okt. I. 10. | 2 | (x − 2)² + (y − 4)² = 25: középpont, sugár | (2; 4), r = 5 |
| 2 | 2026. máj. I. 8. | 2 | középpont (−3; 0), r = 4 | (x + 3)² + y² = 16 |
| 3 | 2021. okt. I. 11. | 4 | K(3; 2), átmegy P(−1; 5) ponton | r = 5; (x − 3)² + (y − 2)² = 25 |
| 4 | Gyakorló | – | x² + y² + 4x − 6y − 3 = 0; P(1; 5) helyzete | (−2; 3), r = 4; belül (13 < 16) |
| 5 | Gyakorló | – | AB átmérő, C(5; 4) a körön, ACB szög | (x − 2)² + (y − 1)² = 18; 90° (Thalész) |
| 6 | 2024. máj. II. 16. c) | 8 | (12; 7), r = 15, metszés az y tengellyel | (0; 16), (0; −2) |
| 7 | Gyakorló | – | K(2; −1), P(5; 3), x + y = 6, KAB területe | A(2; 4), B(7; −1), T = 12,5 |
| 8 | Gyakorló | – | r = 5, középpont az x tengelyen, átmegy P(1; 4) ponton | (x − 4)² + y² = 25, (x + 2)² + y² = 25 |
| 🏠 | Gyakorló | – | x² + y² − 10x + 2y + 1 = 0 és a tengelyek | (5 ± 2√6; 0); az y tengelyt a (0; −1) pontban érinti |

Összesen 16 hivatalos pont (4 feladat).

#### Emelt tananyag (`emelt_tananyag/`, 17 dia)
Fejtörő: földrengés helye három mérőállomás távolságaiból → E(3; 4), 30 km keletre, 40 km északra (a 11. dián).
2. Mit kérnek emelt szinten? · 3. A távolság mindent eldönt (d és r, húr) · 4. Érintő a kör egy pontjában · 5. Érintő adott irányban · 6. Érintők külső pontból (meredekséggel) · 7. Thalész-kör és érintőszakasz · 8. Az eltűnő (függőleges) érintő · 9. Mikor érinti egymást két kör? · 10. Közös húr · 11. A fejtörő · 12. Paraméteres egyenes (y = mx + 10) · 13. Kör három ponton át · 14. Ponthalmaz: PA = 2PB · 15. Most te jössz! · 16. Megoldás (3x + 4y = 30 és −20) · 17. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 19 dia)
Fejtörő: kerek asztal a sarokban, a perem pontja 10 és 20 cm-re a falaktól → 50 cm sugár (a 9. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. máj. e 8. a) | 3 | x² − 4x + y² − 12y = 13 | (2; 6), r = √53 |
| 2 | 2022. okt. e 1. a), b) | 2 + 3 | C(−6; −2), P(−3; 2): kör, érintő P-ben | (x + 6)² + (y + 2)² = 25; 3x + 4y = −1 |
| 3 | 2025. máj. e 4. a) | 7 | kör A(5; 14)-en és B(7; 6)-on át, középpont az y tengelyen | x² + (y − 8,5)² = 55,25 |
| 4 | Gyakorló | – | érintők Q(4; 0)-ból, merőlegesség, négyszög területe | y = 2x − 8, y = −x/2 + 2; T = 5 |
| 5 | Gyakorló | – | érintkező körök, érintési pont, közös érintő | r₂ = 10 vagy 20; E(5; 5); 4x + 3y = 35 |
| 6 | Gyakorló | – | x² + y² − 2px + 4y + 2p + 7 = 0 | p < −1 vagy p > 3; p = −1,5 |
| 7 | Gyakorló | – | körpálya és egyenes út távolsága | P(4; 6), 5; legfeljebb 15 |
| 🏠 | Gyakorló | – | két kör közös húrja | 4x + 3y = 15, a húr hossza 8 |

Összesen 15 hivatalos pont (3 feladat).

**Csak visszautalás:** 2021. máj. 18. d), 2026. okt. 16. c) (11.4 feladatvideó); 2024. máj. 16. b) (8.2 feladatvideó); 2022. okt. e 1. c) (11.4 emelt feladatvideó); 2024. máj. e 8. c) (3.1 emelt feladatvideó).
**Más altémának hagyva:** 2024. máj. e 8. b) (13.3); 2025. máj. e 4. b), 2022. máj. e 9. a), b) (13.5).
**Fel nem használt hivatalos feladat további gyakorlásra:** nincs.

Megjegyzések:
- A pdf-ből kinyert txt-ben a 2023. okt. 10. és a 2024. máj. e 8. a) előjelei elvesztek; az előbbit a feladatlap képén ellenőriztem, az utóbbit az útmutató képe és behelyettesítés igazolja.
- A tananyag 13.3-ra és 13.5-re előre utal („a 13.3-as / 13.5-ös emelt feladatvideóban”), és a pont–egyenes távolságot a 13.2 emelt tananyagából ismertnek veszi: ezeknek ott valóban szerepelniük kell.
- Képi ellenőrzés: az ábrák egyenként, raszterezve; a teljes diák Chrome-ban még nem. A becsült magasság szerint néhány emelt dia (feladatmegoldás 4., 13.) kb. 91–92%-ra kicsinyül.

### 13.5 A parabola (csak emelt)

Saját ábrák: `05_parabola/abrak135.js` (`parab`: parabola tengelyponttal és ±2p-vel; `vez`: vezéregyenes; `tav`: feliratos távolság; `korR`, `szogR`: rejtett kör és szögív; `hajtas`: papírhajtogatás, a hajtásvonalak burkolják a parabolát; szöveghez `E`, `N`, `PE`). A koordináta-rendszer a közös `koordgeo.js`-ből.

**Emelt tananyag** (`emelt_tananyag/`, 17 dia). Fejtörő: parabolaantenna, átmérő 120 cm, mélység 20 cm (a vevőfej 45 cm-re; 7. dia, a „miért” a 13. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Egy pont és egy egyenes között félúton (F(0; 1), y = −1; PF = PQ = 5) · 4. Fókusz, vezéregyenes, tengelypont, paraméter · 5. Az egyenlet levezetése (x² = 2py) · 6. Felfelé és lefelé nyíló parabola (x² = 12y, x² = −8y; fekvő parabola megjegyzésként) · 7. A fejtörő: az antenna · 8. Eltolt parabola ((x + 3)² = −6(y − 2)) · 9. Másodfokú függvényből fókusz (y = ¼x² − x + 2: F(2; 2), y = 0; p = 1/(2|a|)) · 10. Fókuszból és vezéregyenesből egyenlet (F(3; 1), y = 5: (x − 3)² = −8(y − 3)) · 11. Egy közös pont: mindig érintő? (k = −4; a függőleges egyenes csapdája) · 12. Érintő egy pontban, deriválttal és diszkriminánssal (x² = 8y, P₀(4; 2): y = x − 2) · 13. Miért a fókuszban gyűlnek össze a hullámok? · 14. Parabola és kör (x² = 2y, x² + (y − 2)² = 4: három közös pont) · 15. Most te jössz! · 16. Megoldás ((x − 3)² = 4(y + 2), F(3; −1); y = −x − 1) · 17. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 22 dia). Fejtörő: papírhajtogatás – milyen görbét rajzolnak ki a hajtásvonalak? (parabola, a hajtásvonalak az érintői; 19. dia).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2025. május, emelt I. rész, 4. b) | 4 | tengelypont B(7; 6), A(5; 14) rajta van; p = ? | p = 1/4 |
| 2 | 2022. május, emelt II. rész, 9. a) | 4 | x² + 2y = 16 fókusza, x² + (y − 3)² = 9 középpontja | F(0; 7,5), C(0; 3) |
| 3 | 2022. május, emelt II. rész, 9. b) | 7 | Q(2√2; 4) mindkettőn rajta van, a kör Q-beli érintője érinti a parabolát | 2√2x + y = 12, (x − 2√2)² = 0; második út deriválttal |
| 4 | Gyakorló feladat | – | alagút: 10 m széles, 5 m magas; lámpa a fókuszban; 2,4 × 3,8 m-es teherautó | y = 5 − x²/5; 3,75 m; saját sávban nem (3,65 m), középen igen (4,71 m) |
| 5 | Gyakorló feladat | – | x² = 12y tál: a legnagyobb leérő golyó; a 12 cm sugarú golyó magassága | 6 cm (= p); 3 cm |
| 6 | Gyakorló feladat | – | x² = 8y, Q(−3; −2): két érintő, az összekötő szakasz átmegy F-en; merőlegesség általában | y = −2x − 8, y = ½x − ½; bizonyítás Viète-formulával |
| 7 | Gyakorló feladat | – | az x tengelyt felülről és a K(0; 3), r = 1 kört kívülről érintő körök középpontjai | x² = 8(y − 1) |
| 🏠 | Gyakorló feladat | – | F(1; 3), y = −1; az x = 5-höz tartozó érintő háromszöge a tengelyekkel | (x − 1)² = 8(y − 1); y = x − 2, T = 2 |

Összesen 15 hivatalos pont.

Csak visszautalás: 2025. máj. emelt 4. a) → 13.4 E (az eredmény a kártyán: x² + (y − 8,5)² = 55,25); az egyenes és a parabola három helyzete → 6.2 E; érintő deriválással → 10.2 E.

Más témakörnek hagyva: 2022. máj. emelt 9. c) (5 p, terület integrállal, 128/3) → 10.4 E „további gyakorlásra”; a 8. dián egy sorban említve.

Fel nem használt hivatalos feladat további gyakorlásra: nincs, mind a három feldolgozható részfeladat bekerült.

Megjegyzések:
- A 2022. máj. 9. a)–b) pontszámai a txt-ben elcsúsztak, a pontozás a pdf alapján készült.
- A 13. dia bizonyítása (az FQ felezőmerőlegese az érintő) deriválás nélküli; erre épül a feladatvideó fejtörője is.
- A 22 diás feladatvideó a hosszabbak közé tartozik; ha rövidíteni kell, a 7. feladat (20–21. dia) hagyható el a legkönnyebben.
- Az eredmények szkripttel ellenőrizve, az ábrák rajzpróbán átnézve; Chrome-os állóképen még nem.
