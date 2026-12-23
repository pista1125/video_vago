# Érettségi felkészítő – 10. Analízis: fejlesztési terv

Állapot: **mind a 8 videó content.js-e, forgatókönyve és csúszkás előnézete kész** (2026-12-23). Hang még nincs. Az altémák diáit és feladatait a 9. pont tartalmazza (az agentek összefoglalói). Az analízis **csak emelt szintű** témakör: altémánként emelt tananyag + emelt feladatmegoldás.

## 1. Videók
13 emelt szintű feladatsorból ennyiben szerepelt az altéma (2020–2026):

| Altéma | Emelt | Videók |
|---|---|---|
| 10.1 Függvény határértéke, folytonosság | 0 / 13 | emelt tananyag, emelt feladatmegoldás (gyakorló feladatokkal) |
| 10.2 A derivált és a deriválási szabályok | 5 / 13 | emelt tananyag, emelt feladatmegoldás |
| 10.3 Függvényvizsgálat és szélsőérték-feladatok | 11 / 13 | emelt tananyag, emelt feladatmegoldás |
| 10.4 Integrálszámítás | 13 / 13 | emelt tananyag, emelt feladatmegoldás |

**Összesen: 8 emelt szintű videó.** A kurzus: `'Érettségi · Emelt szint · 10. Analízis'`.

- A 10.3 és a 10.4 a II. rész egyik leggyakoribb 16 pontos feladata: a feladatmegoldókba 6–8 hivatalos feladat kerüljön (a többi „további gyakorlásra”).
- Ismétlés: a 2020. máj. emelt 9. b) (deriválással, 7.2 E FM), a 2020. okt. emelt 1. a) (6.3 E FM) és 1. c) (5.2 E FM, teljes négyzettel), a 2023. okt. emelt 4. b) (6.2 E FM), a 2023. máj. emelt 8. a) (6.5 E FM) már szerepelt – deriválással megoldható részeikre visszautalás („most nézzük meg deriválással is” csak röviden, új feladatrész nélkül).
- Grafikonokhoz a közös `08_fuggvenyek/grafikon.js` (érintő: `vonalak`, terület: saját kiegészítő svg-path a content.js-ben; integrálnál a görbe alatti tartomány színezve).

## 2. Közös felépítés
Kamerás bevezető fejtörővel; minden számolás után ellenőrzés; a függvényvizsgálatnál egységes **táblázat** (x intervallumai | f′ előjele | f menete ↗ ↘ | szélsőérték), mint az előjeltáblázat a 6.4 E-ben (`06_egyenletek_egyenlotlensegek/04_masodfoku_egyenlotlenseg/abrak64.js` `elojel` – másold át az altéma mappájába, ha kell).

## 3. Altémák
### 10.1 Függvény határértéke, folytonosság
- Fejtörő: mennyi (x² − 1)/(x − 1), ha x = 1? Nincs értelmezve – de mihez közelít, ha x egyre közelebb van 1-hez? (2; a grafikon egy „lyukas” egyenes)
- Tananyag: határérték szemléletesen (táblázat, grafikon), véges helyen és a végtelenben, egyoldali határérték, nevezetes határértékek (sin x / x → 1 említés), folytonosság definíciója és szakadási helyek, Bolzano-tétel szemléletesen. Feladatmegoldó: saját gyakorló feladatok (határérték kiszámítása szorzattá alakítással, gyöktelenítéssel, folytonossá tétel paraméterrel).

### 10.2 A derivált és a deriválási szabályok
- Fejtörő: egy leejtett kő s(t) = 5t² métert tesz meg t másodperc alatt. Milyen gyors pontosan a 2. másodpercben? (20 m/s – a pillanatnyi sebesség a derivált; az átlagsebességek 0,1 s, 0,01 s alatt egyre közelebb)
- Tananyag: differenciahányados, a derivált mint határérték és mint érintő meredeksége (szelőkből érintő – animált `grafikon.js`-szel), deriválási szabályok (összeg, konstansszoros, szorzat, hányados, összetett), nevezetes deriváltak, az érintő egyenlete.

### 10.3 Függvényvizsgálat és szélsőérték-feladatok
- Fejtörő: egy 30 cm × 30 cm-es kartonlap sarkaiból egyforma négyzeteket vágunk ki, és dobozt hajtunk. Mekkora négyzetnél lesz a legnagyobb a doboz térfogata? (5 cm-es, V = 2000 cm³)
- Tananyag: monotonitás a derivált előjeléből, lokális és abszolút szélsőérték, a második derivált (konvexitás, inflexió), teljes függvényvizsgálat menete (táblázat), szélsőérték-feladatok modellezése (változó, értelmezési tartomány, függvény, derivált, ellenőrzés a végpontokon).

### 10.4 Integrálszámítás
- Fejtörő: mekkora az y = x² parabola, az x tengely és az x = 1 egyenes által közrezárt terület? (1/3 – Arkhimédész már tudta; téglalapokkal közelítve: 10 téglalappal 0,385, 100-zal 0,338 …)
- Tananyag: primitív függvény, határozatlan integrál, alapintegrálok és szabályok, határozott integrál mint előjeles terület (alsó és felső közelítő összegek – animált téglalapokkal), Newton–Leibniz-tétel, két görbe közötti terület, a terület és az előjel csapdája.

## 4. Mappák és nevek
```
oktato_videok/erettsegi/10_analizis/
  01_hatarertek_folytonossag/  02_derivalas/  03_fuggvenyvizsgalat/  04_integralas/   (mindegyikben: emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_10_N_emelt_<nev>`, `erettsegi_10_N_emelt_<nev>_feladatmegoldas`. Weboldal-kulcsok: `e-hatarertek-folytonossag`, `e-derivalas`, `e-fuggvenyvizsgalat`, `e-integralas`.

## 7. Sorrend
1. ☑ Terv (2026-12-23). 2. ☑ 10.1–10.4: 8 videó (2026-12-23). 3. ☐ Hangfelvétel.

## 9. Feladattáblázatok (az agentek töltik ki)

### 10.1 Függvény határértéke, folytonosság (csak emelt)

Saját ábrák: `01_hatarertek_folytonossag/abrak101.js`: `reteg` (vízszintes ε-sáv, felirat és nyíl a közös `08_fuggvenyek/grafikon.js` grafikonjain), `bovit`, `panelek` (kis grafikonok egymás mellett, előtagolt kulcsokkal; a négy szakadástípushoz). A lyukakat a `grafikon.js` `pontok` `ures: true` jelölése mutatja.

**Emelt tananyag** (`emelt_tananyag/`, 17 dia, kb. 13–14 perc)
Fejtörő: (x² − 1)/(x − 1), ha x → 1: 0/0, de a határérték 2 (lyukas egyenes, az 5. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? (nem volt önálló feladat, de erre épül a 10.2–10.3) · 3. Mihez közelít a függvény? (x²/2 + 1, f(2) = 1: lim = 3, táblázat balról és jobbról) · 4. A pontos definíció (sorozatos definíció, visszautalás a 9.5-re, ε-sáv) · 5. A fejtörő: 0 per 0? (x + 1, lyuk az (1; 2)-ben) · 6. Első lépés: behelyettesítés (szám / c/0 / határozatlan alakok) · 7. Szorzattá alakítás ((x² − 4)/(x² − x − 2) → 4/3) · 8. Konjugált ((√x − 2)/(x − 4) → 1/4) · 9. Balról és jobbról (ugrás: 1 és 4; |x|/x) · 10. Aszimptoták ((2x + 1)/(x − 1): x = 1, y = 2; fokszámszabály; 1/(x − 2)²) · 11. ∞ − ∞ (√(x² + 6x) − x → 3; √x² = |x|) · 12. sin x / x → 1 (sin 3x / x → 3; e említése) · 13. Folytonosság, szakadási helyek (három feltétel, négy kis grafikon) · 14. Folytonossá tétel paraméterrel (x² − a | 3x − 1: a = −1) · 15. Bolzano-tétel (x³ + 2x − 5 az ]1; 2[-ben, c ≈ 1,33; pontosan egy: monotonitás; ellenpélda 1/x) · 16. Most te jössz! ((x² − 9)/(x² − 5x + 6) → 6; (4x³ − 2x + 5)/(2x³ + 7x²) → 2; 2x + a | x² + 3: a = 2) · 17. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 20 dia, kb. 14 perc)
Fejtörő: a hegymászó egyik nap felmegy, másnap ugyanabban az órában indulva lejön. Van-e pont, ahol mindkét nap ugyanakkor járt? Igen (Bolzano, d(t) = hely₁ − hely₂), a 8. feladat után.

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ lim (x² + x − 6)/(x² + 3x), x → −3; lim (x³ − 1)/(x² − 1), x → 1 | 5/3; 3/2 |
| 2 | Gyakorló | – | ⭐ a végtelenben: (3x² − 5x + 1)/(2x² + 7); (5x + 2)/(x² + 1), x → −∞; (x³ − 2x)/(x² + 1); vízszintes aszimptota | 3/2; 0; +∞ (nincs) |
| 3 | Gyakorló | – | ⭐⭐ gyöktelenítés: (√(x + 9) − 3)/x, x → 0; √(x² − 6x + 2) − x, x → +∞ | 1/6; −3 |
| 4 | Gyakorló | – | ⭐⭐ egyoldali: \|x − 2\|/(x² − 4), x → 2; (x + 1)/(x − 1), x → 1± | −1/4 és 1/4, nem létezik; −∞ és +∞, nem létezik |
| 5 | Gyakorló | – | ⭐⭐ (x² − x − 6)/(x² − 9): értelmezési tartomány, szakadások, aszimptoták | ℝ \ {−3; 3}; x = 3 lyuk (5/6), x = −3 végtelen szakadás; x = −3, y = 1 |
| 6 | Gyakorló | – | ⭐⭐⭐ (x² + 3x − 4)/(x − 1) \| ax + b \| (2x − 8)/(√x − 2): folytonos ℝ-en | a = 1, b = 4 |
| 7 | Gyakorló | – | ⭐⭐ x³ + x − 5 = 0: pontosan egy gyök, ]1; 2[, felezéssel egy tizedesre | x ≈ 1,5 (1,516) |
| 8 | Gyakorló | – | ⭐⭐⭐ cos x = x pontosan egy megoldása ]0; π/2[-ben | g = cos x − x szig. csökkenő; x ≈ 0,739 |
| 🏠 | Gyakorló | – | sin(ax)/x, f(0) = 3: mely a-ra folytonos; lim (1 + 2/x)ˣ | a = 3; e² |

Csak visszautalás: sorozat határértéke, ε és küszöbindex, ∞/∞, konjugált – 9.5 E. A feladatlapok határértékes részfeladatai mind sorozatokról szólnak, és már szerepelnek: 2021. okt. 5. b), 2023. okt. 7. c), 2024. máj. 5. a), 2026. okt. 7. a), c), 2020. okt. 6. c) (9.5 E FM), 2022. okt. 4. c), 2024. máj. 5. b) (9.1 E FM).
Fel nem használt hivatalos feladat további gyakorlásra: nincs (függvény-határértékes vagy folytonossági feladat 2020–2026 között nem volt; a 2020. máj. 5. feladat csak megjegyzi, hogy „a g függvény az f-nek egy folytonos kiterjesztése”, a kérdései trigonometria és integrál).

#### Megjegyzések
- A 6. feladatban a középső darab (x + 4) éppen a bal darab egyszerűsített alakjának folytatása. Szándékos, a megoldás végén ki is mondjuk. Ha a tanár túl átlátszónak érzi, a bal darab cserélhető (pl. (x² + x − 2)/(x − 1) → 3, ekkor a = 5/3, b = 4/3).
- A tananyag 12. diája a sin x / x-et és az e-t csak megemlíti (a terv szerint), a házi kihívás épít rájuk.

### 10.2 A derivált és a deriválási szabályok (csak emelt)

Saját ábrák: `abrak102.js` (`egyenes`: az ablakra vágott szelő / érintő / normális a `G.koord` `vonalak` listájához; `fuggoleges`; `reteg` + `bovit`: kitöltött sokszög – az érintő és a tengelyek háromszöge –, felirat, nyíl). Minden grafikon a közös `08_fuggvenyek/grafikon.js`-szel (`G.koord`, két hasábban `w: 640`).

#### Emelt tananyag (`emelt_tananyag/`, 17 dia, kb. 14 perc)
Fejtörő: a leejtett kő s(t) = 5t² métert esik – milyen gyors pontosan a 2. másodperc végén? (20 m/s; az 5. dián: szelő [2; 3] → 25 m/s, Δt = 0,1 / 0,01 / 0,001 → 20,5 / 20,05 / 20,005, érintő; v = 10t, a = s″ = 10 m/s² ≈ g).
2. Mit kérnek emelt szinten? · 3. Szelőből érintő (animált: y = x², P(1; 1), Q(3; 9) → m = 4, Q(2; 4) → 3, Q(1,5; 2,25) → 2,5, egymás után `mutat`/`rejt`-tel, végül az érintő: m = 2) · 4. A definíció: a differenciahányados határértéke ((x²)′ = 2x levezetése, h-val egyszerűsítés) · 5. A fejtörő: pillanatnyi sebesség (grafikon szelővel és érintővel) · 6. A derivált előjele, hol nem deriválható (tg α; |x| töréspontja grafikonon; deriválható ⟹ folytonos, fordítva nem; ∛x) · 7. Az alapfüggvények deriváltjai (táblázat: c, xⁿ, √x, sin, eˣ, aˣ, ln x, cos; hatványalak, radián) · 8. Összeg és konstansszoros (4x³ − 6√x + 5/x² − 7 → 12x² − 3/√x − 10/x³) · 9. Szorzatszabály ((x²eˣ)′ = eˣ(x² + 2x); ellenőrzés: (x · x)′ = 2x) · 10. Hányadosszabály ((2x − 1)/(x² + 1) → (−2x² + 2x + 2)/(x² + 1)², f′(0) = 2) · 11. Láncszabály ((3x − 1)⁵, e^(x²), √(x² + 9), sin 2x) · 12. Az érintő egyenlete adott pontban (x³ − 4x + 1, x₀ = 2: y = 8x − 15; normális: y = −x/8 + 5/4; grafikon) · 13. Adott meredekségű érintő (x³ − 3x ∥ y = 9x: y = 9x − 16 és y = 9x + 16; grafikon) · 14. Érintő külső pontból (y = x², A(1; −3): y = 6x − 9 és y = −2x − 1; grafikon) · 15. Az öt leggyakoribb hiba · 16. Most te jössz! (definícióval (x² − 3x)′(2) = 1; (x² ln x)′ = 2x ln x + x; √(2x + 1) érintője x₀ = 4-ben: y = x/3 + 5/3) · 17. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 23 dia, kb. 15 perc)
Fejtörő: szakaszmérés – 10 km 4 perc alatt; a sofőr szerint sosem ment 130 fölött. (Nincs igaza: az átlag 150 km/h, és a Lagrange-tétel szerint volt pillanat, amikor pontosan 150-nel ment – a szelővel párhuzamos érintő; a 6. dián, grafikonnal.)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló feladat | – | öt függvény deriválása (összeg, szorzat, hányados, kétféle összetett) | 12x³ + 2/x² + 1/(2√x); ln x + 1; (1 − x²)/(x² + 1)²; −2x·e^(−x²); 3(x² − 4x)²(2x − 4) |
| 2 | Gyakorló feladat | – | feldobott labda, h(t) = 20t − 5t²: v(1), legmagasabb pont, becsapódás | 10 m/s; t = 2 s, 20 m; 20 m/s lefelé (a = −10 m/s²) |
| 3 | 2026. okt. emelt 9. c) | 4 | síugrósánc, g(x) = 0,01x³ − 0,8x + 3,5 érintője x = 6-ban | y = 0,28x − 0,82 |
| 4 | 2021. máj. emelt 7. b) | 8 | parabola P(0; 2), Q(4,6; 3) ponton, P-ben 45°-os érintővel | y = −0,17x² + x + 2 (a = −90/529) |
| 5 | Gyakorló feladat | – | f(x) = (x² + 3)/(x − 1): vízszintes érintők, érintő x₀ = 2-ben | (3; 6), (−1; −2); y = −3x + 13 |
| 6 | 2023. máj. emelt 9. b) | 8 | f(x) = −x³ + kx érintői x = 1-ben és 2-ben: a metszéspont első koordinátája k-tól független | x = 14/9 (ellenőrzés k = 6-tal, grafikonon) |
| 7 | 2026. máj. emelt 7. c) | 8 | g(x) = x³ + bx² + cx + d: szélsőérték 1-ben és 7-ben, a lokális maximum 6 | b = −12, c = 21, d = −4 |
| 8 | Gyakorló feladat | – | az 1/x bármely érintője a tengelyekkel 2 területű háromszöget zár be | T = ½ · 2a · 2/a = 2 |
| 🏠 | Gyakorló feladat | – | érintők az origóból az x² − 4x + 5 parabolához | (±√5; 10 ∓ 4√5); y = (−4 ± 2√5)x |

Összesen 28 pont.

Csak visszautalás: 2023. okt. emelt 4. b) – 6.2 E FM (g(1), g′(1), g″(1) → p, q, r), a 7. feladatnál a hasonló módszer miatt.

Más altémának hagyva: 2026. okt. emelt 9. a) (f(0) = 3,5 → 35 m, a 3. feladatnál csak említve) és 9. b) (terület, integrál), 2023. máj. emelt 9. a) (medence területe), 2026. máj. emelt 7. b) (területfelező egyenes) – 10.4; 2026. okt. emelt 9. d) (h(x) = ax² + 6x + c paraméterei).

Fel nem használt hivatalos feladat további gyakorlásra: a feladattérkép szerinti összes 10.2-es emelt feladat bekerült.

#### Megjegyzések
- A 2026. máj. emelt 7. c) a 8.4 E FM fejléc-megjegyzése szerint a 10.3-ba került volna; az eligazítás szerint a 10.2-be tettem (a max/min eldöntéséhez itt a második derivált is szerepel, ahogy a javítási útmutatóban). A 10.3-ban elég rá visszautalni.
- A 2026. okt. feladatlap txt-jéből a műveleti jelek hiányoznak; a pdf alapján f(x) = 0,01x³ − 0,8x + 3,5 (a javítási útmutató számaival is egyezik).
- Minden végeredményt node-szkripttel ellenőriztem (numerikus derivált, érintők, metszéspontok, paraméterek).

### 10.3 Függvényvizsgálat és szélsőérték-feladatok (csak emelt)

Saját ábrák: `abrak103.js` – `vizsgalat` (függvényvizsgálati táblázat: x intervallumai | f′ előjele | f menete ↗ ↘ | szélsőérték; a 6.4 E `abrak64.js` `elojel` ábrájából átalakítva, saját oszlopfejjel zárt / nyílt intervallumhoz, cellánként színezhető; `sorK`, `egyben`), `karton` (kartonlap kivágott sarkokkal és a felhajtott doboz), `felgomb` (félgömb alá írt henger tengelymetszete), `kerites` (két oldalon természetes határ), `negyParabola` (a 2023. okt. emelt 4. a) négy grafikonja, érintővel az a helyen). Grafikonok: a közös `08_fuggvenyek/grafikon.js` (`G.koord`, két hasábban `w: 640`).

#### Emelt tananyag (`emelt_tananyag/`, 18 dia, kb. 14–15 perc)
Fejtörő: 30 × 30 cm-es kartonlap sarkaiból kivágott négyzetek, nyitott doboz – x = 5 cm, V = 2000 cm³ (a 12–13. dián, táblázattal és ellenőrzéssel: V(4) = 1936, V(6) = 1944).
2. Mit kérnek emelt szinten? (13 feladatsorból 11-ben; f′ = 0 nem elég) · 3. A derivált előjele és a monotonitás (x³ − 3x + 1 és f′ = 3x² − 3 egy grafikonon, színezett szakaszok; nincs uniójel) · 4. Szükséges és elégséges feltétel (x³ nyeregpont; előjelváltás; (x − 1)²(x − 5): csak x = 5 min; hely ↔ érték) · 5. Monotonitás és szélsőérték táblázattal (x³ − 6x² + 9x + 2: f′ = 3(x − 1)(x − 3); max (1; 6), min (3; 2)) · 6. A válasz és a grafikon (lokális ≠ abszolút) · 7. Második derivált teszt (x + 4/x: min (2; 4), max (−2; −4) – a max kisebb a minnél) · 8. Konvex, konkáv, inflexió (f″ = 6x − 12, inflexió (2; 4), inflexiós érintő; ellenőrzés: a szélsőérték-pontok közepe; x⁴ ellenpélda) · 9. A teljes függvényvizsgálat menete (közös f′, f″, f táblázat: ↗∩, ↘∩, ↘∪, ↗∪) · 10. Abszolút szélsőérték zárt intervallumon (x³ − 3x² − 9x + 5 a [−2; 4]-en: max 10 (x = −1), min −22 (x = 3); [−2; 6]-on a végpont lenne a max: 59) · 11. A szöveges feladat receptje (6 lépés; egyetlen belső szélsőérték = abszolút) · 12. A fejtörő: a kartondoboz – modell (V = x(30 − 2x)², 0 < x < 15, V′ = 12(x − 5)(x − 15)) · 13. A kartondoboz: maximum vagy minimum? (táblázat, 2000 cm³) · 14. A legkisebb felszínű konzervdoboz (1 l, zárt: r ≈ 5,42 cm, m ≈ 10,84 cm = 2r, A ≈ 553,6 cm²) · 15. Bevétel, költség, profit (P = −1,5x² + 120x − 800: x = 40 db, 1 600 000 Ft; egész darabszám; visszautalás: 2020. máj. 9. b) – 7.2 E FM) · 16. Az öt leggyakoribb hiba · 17. Most te jössz! (x³ − 3x²: max (0; 0), min (2; −4), inflexió (1; −2); x + y = 12, x²y max: 8 és 4, 256) · 18. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 20 dia, kb. 16 perc)
Fejtörő: melyik számból kivonva a négyzetét kapjuk a legnagyobbat? x = 1/2, az eredmény 1/4 (a 6. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2023. okt. emelt 4. a) | 6 | f(a), f′(a), f″(a) > 0: igaz-hamis táblázat négy parabolára | I.: H H H; II.: I I H; III.: I I I; IV.: I H I → a III. grafikon |
| 2 | 2023. okt. emelt 7. d) | 6 | kerítés 5 és 10 ezer Ft/m-rel, 400 ezer Ft, max. terület | x = 40 m (5 ezres), y = 20 m (10 ezres), T = 800 m² |
| 3 | 2023. okt. emelt 8. d) | 5 | P(E₁) = 2p − 4p² + 2p³ maximuma (0 < p < 1) | p = 1/3, P = 8/27 ≈ 0,296 |
| 4 | 2025. máj. emelt 7. b) | 8 | felül nyitott négyzet alapú doboz 300 tallérból, max. térfogat | a = 5 dm, b = 10/3 dm (V = 250/3 dm³) |
| 5 | 2022. okt. emelt 8. b) | 8 | V = 72 dm³, egyik él a másik kétszerese, min. felszín | 3 dm, 6 dm, 4 dm (A = 108 dm²) |
| 6 | 2021. okt. emelt 9. c) | 7 | félgömb (R = 15) alá írt henger, V = 225πm − πm³ max. < 60% | m = 5√3, r² = 150, Vmax = 750√3π ≈ 4081 cm³; arány √3/3 ≈ 0,577 < 0,6 |
| 7 | 2021. máj. emelt 8. b) | 9 | sorsjegy: (500 − 10n)(5000 + 10n²) maximuma | x ≈ 27,21 → f(27) = 2 826 700 > f(28) → n = 27 (230 Ft) |
| 8 | 2024. okt. emelt 8. c) | 10 | zabhegyezés: 25 000/n + 90n perc minimuma, n egész | x = 50/3 → f(16) = 3002,5, f(17) ≈ 3000,6 → n = 17, kb. 50 óra |
| 🏠 | Gyakorló feladat | – | 1 literes, felül nyitott henger alakú bögre, min. anyag | r = m = ∛(1000/π) ≈ 6,83 cm (a zártnál m = 2r) |

Összesen 59 pont.

Csak visszautalás: 2020. máj. emelt 9. b) (jegyár, maximális bevétel) – 7.2 E FM (a tananyag 15. diáján). A felhasznált feladatok más részei (a kártyák utáni ötlet-sorban említve): 2023. okt. 4. b) – 6.2 E FM, 7. a) – 8.1 E FM, 7. c) – 9.5 E FM, 8. b) – 6.4 E FM; 2025. máj. 7. a) – 6.1 E FM, 7. c) – 2.1 E FM; 2022. okt. 8. c) – 2.3 E FM; 2021. okt. 9. a) – 6.8 E FM (a 9. b) a 6. feladat ötletében röviden); 2021. máj. 8. a) – 5.1 E FM; 2024. okt. 8. a) – 3.4 E FM, 8. b) – 8.1 E FM.

Fel nem használt hivatalos feladat további gyakorlásra (a vizsgatipp-dián felsorolva): 2022. máj. emelt 7. c) (9 p, n(x) = 0,8x²(x − 3)(1,5 − x) maximuma: x ≈ 2,46 t, ≈ 25 100 tallér) · 2023. máj. emelt 6. c) (8 p, 50 cm²-es belső rész 4–4 és 2–2 cm-es margóval: 9 cm × 18 cm) · 2024. máj. emelt 7. c) (8 p, 1,8 m alkotójú kúp max. térfogata: m ≈ 1,04 m, r ≈ 1,47 m, V ≈ 2,35 m³) · 2026. máj. emelt 9. b) (8 p, 35 cm magas, 126 000 cm³-es nyitott téglatest min. felszíne: 60 cm × 60 cm). (A 2026. máj. emelt 7. c) a 10.2-é.)

#### Megjegyzések
- A tananyag 18 dia (a kért 14–17 helyett), becsült hossza kb. 14–15 perc; ha rövidebb kell, a 6. dia (a válasz és a grafikon) összevonható az 5.-kel, vagy a 16. (öt hiba) kihagyható (`kihagy: true`).
- 2023. okt. emelt 4. a): a javítási útmutató txt-jében a táblázat összecsúszott; a megoldást a pdf ábráiról ellenőriztem (I.: hamis, hamis, hamis; II.: igaz, igaz, hamis; III.: igaz, igaz, igaz; IV.: igaz, hamis, igaz – a III. a válasz, egyezik az útmutatóval). A négy grafikont saját, hasonló alakú parabolákkal rajzoltam újra (`negyParabola`).
- 2023. okt. emelt 8. d): a kártyán a játék leírása az OH-lapról szó szerint, a c) rész eredményét zárójelben, „A c) rész szerint” bevezetéssel adtam meg (a d) önmagában erre épül).
- 2023. okt. emelt 7. d): az útmutató fő megoldása teljes négyzetté alakítás; a videó a deriválásos utat mutatja, amit az útmutató szintén teljes pontszámmal elfogad (ezt a dián elmondjuk).
- Minden eredmény (szélsőértékek, deriváltgyökök, ellenőrző értékek) node-szkripttel ellenőrizve.

### 10.4 Integrálszámítás (csak emelt)

Saját ábrák: `abrak104.js` – kiegészítő rétegek a közös `08_fuggvenyek/grafikon.js` grafikonjához: színezett tartomány görbe alatt vagy két görbe között (`f`, `g`, `a`, `b`), színezett sokszög (`poli`: háromszög, trapéz), közelítő téglalapok (`teglak`: alsó és felső összeg, téglalaponként külön kulccsal, egyenként rajzolva; `rejt` az egész sort eltünteti), felirat a grafikonon (`tx`) és π-s osztás az x tengelyen (`xjel`). Az `ala()` a rétegeket a görbék alá teszi.

#### Emelt tananyag (`emelt_tananyag/`, `erettsegi_10_4_emelt_integralas`, 15 dia, kb. 12 perc)
Fejtörő: mekkora az y = x² alatti terület [0; 1]-en? (1/3, a 9. dián; 4 téglalappal 0,219 / 0,469, 10-zel 0,285 / 0,385, 100-zal 0,328 / 0,338 – alsó / felső összeg, géppel újraszámolva.)
2. Mit kérnek emelt szinten? (13/13 feladatsor, 3–10 pont; primitív függvény, Newton–Leibniz, terület, paraméteres) · 3. Primitív függvény (F′ = f; x² − 2, x², x² + 2 grafikonja párhuzamos érintőkkel x = 1-nél; ∫ 2x dx = x² + C) · 4. Az alapintegrálok (táblázat: xⁿ, 1/x, eˣ, aˣ, sin x, cos x) · 5. Integrálási szabályok (∫(3x² − 4x + 1) dx = x³ − 2x² + x + C visszaderiválással; √x; (2x + 5)⁴ → (2x + 5)⁵/10; cos 2x → ½ sin 2x; szorzatra nincs szabály) · 6. Adott ponton átmenő primitív függvény (P(2; 5): C = 3) · 7. Terület téglalapokkal (animált alsó és felső összeg 4, majd 10 téglalappal; 100-zal; határozott integrál) · 8. A Newton–Leibniz-tétel (a C kiesik; ∫₁³(3x² − 2x) dx = 18; ∫₁ᵉ 1/x dx = 1) · 9. A fejtörő (∫₀¹ x² dx = 1/3, a téglalapos becslések közé esik; Arkhimédész) · 10. Hasznos tulajdonságok (azonos határ, csere, additivitás, páros/páratlan: ∫₋₁¹(x³ + 3x²) dx = 2) · 11. Az integrál előjeles (x² − 1 a [0; 2]-n: integrál 2/3, terület 2/3 + 4/3 = 2, színezett grafikonnal) · 12. Két görbe közötti terület (x² és x + 2: 9/2; ellenőrzés a |a|/6 · (x₂ − x₁)³ gyorsképlettel) · 13. Az integrálás hat csapdája (+C, 1/x, sin x, F(b) − F(a), előjelváltás, alsó − felső) · 14. Most te jössz! (∫(6x² − 2) dx = 2x³ − 2x + C; ∫₁²(4x³ − 2x) dx = 12; x² és 2x között: 4/3) · 15. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, `erettsegi_10_4_emelt_integralas_feladatmegoldas`, 20 dia, kb. 14 perc)
Fejtörő: a szinuszgörbe púpja (0 és π között) a π × 1-es téglalap hányad részét tölti ki? (∫₀^π sin x dx = 2, 2/π ≈ 64%, majdnem kétharmad; a 4. dián.)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. okt. emelt 3. b) | 4 | sin x alatti terület π/6 és 5π/6 között | √3 ≈ 1,73 |
| 2 | 2023. máj. emelt 8. b), c) | 4 + 5 | ∫ₐᵇ(2x − 1) dx = (b − a)(b + a − 1); egész a, b, ha az integrál 8 | a = −3, b = 5 vagy a = 4, b = 5 |
| 3 | 2020. okt. emelt 5. a) | 7 | (x + 4)(2 − x) és x + 4 közötti terület | 125/6 ≈ 20,83 |
| 4 | 2022. okt. emelt 4. b) | 5 | sin x és (2x/π)² közötti terület [0; π/2]-n | 1 − π/6 ≈ 0,476 |
| 5 | 2023. máj. emelt 9. a) | 8 | medence: y = x, y = −2x + 2, y = x³ − x; 1 egység = 12 m | 1/3 + 1/4 = 7/12 → 84 m² |
| 6 | 2026. máj. emelt 7. b) | 5 | az y = x² alatti terület [1; 7]-en (114) felezője | x = ∛172 ≈ 5,56 |
| 7 | 2021. máj. emelt 4. b) | 10 | geometriai valószínűség: trapéz a 0,25x(x − 5)² alatt | 625/48 ≈ 13,02; trapéz 7; P = 336/625 ≈ 0,538 |
| 🏠 | Gyakorló feladat | – | px − x² és az x tengely közötti terület 32/3, p > 0 | p = 4 (T = p³/6) |

Összesen 48 pont. Minden eredmény géppel ellenőrizve (numerikus integrálás, node).

Csak visszautalás (ugyanezen feladatok más részei más videókban): 2023. máj. 8. a) – 6.5 E FM; 2020. okt. 5. b) – 8.2 E FM (c) – 2.4 E FM); 2022. okt. 4. a) és 2021. máj. 4. a) – 8.1 E FM; 2026. máj. 7. a) – 8.4 E FM. Más altémának hagyva: 2024. okt. 3. a) (trigonometrikus egyenlet), 2026. máj. 7. c) (harmadfokú függvény paraméterei, függvényvizsgálat), 2023. máj. 9. b) (érintők, deriválás).

Fel nem használt hivatalos feladat további gyakorlásra:
- 2020. máj. emelt 5. d) (4 p): −5,2 cos x + 11,2 alatti terület [0; 2π]-n – 22,4π ≈ 70,37
- 2021. okt. emelt 7. c) (7 p): az y = (−2x² + 11x)/3 parabola és az y = x egyenes közötti terület – 64/9
- 2022. máj. emelt 9. c) (5 p): az x² + 2y = 16 parabola és az x tengely közötti terület – 128/3
- 2023. okt. emelt 4. c) (3 p): ∫₋₂³(½x² + 2x + 1) dx – 95/6
- 2024. máj. emelt 5. d) (5 p): a 24(x + 1)(x + 3) parabola és az x tengely közötti terület (az x tengely alatt) – 32
- 2025. máj. emelt 6. d) (5 p): ∫₀ᵖ sin x dx = 1/2, p ∈ [0; 2π] – p = π/3 vagy 5π/3
- 2026. okt. emelt 9. b) (5 p): síugrósánc oldalfala, ∫₀⁶(0,01x³ − 0,8x + 3,5) dx = 9,84 → 984 m²

#### Megjegyzések
- Az integráljelet és a határokat (∫ alul-felül határral, [F(x)] határokkal) a két content.js saját `INT` / `SZOGL` segédfüggvénye írja inline stílusú spanokkal (az engine-ben nincs ilyen elem); a csúszkás előnézetben érdemes megnézni, hogy a határok jól olvashatók-e. Ha bevált, átvehető az `engine/elemek.js`-be (a 10.1–10.3 is használhatná).
- A pdf-ből kinyert szövegben több képlet elveszett (pl. 2020. okt. 5.: i(x) = |x| − 4 abszolútérték-jele, 2022. okt. 4.: g(x) = (2x/π)², 2023. okt. 4. c) és 2024. máj. 5. d) integrandusa), ezeket a pdf-ből vagy a javítási útmutatóból pótoltam. A 2023. okt. 4. c) integrandusát és határait a „további gyakorlásra” listában a javítási útmutatóból rekonstruáltam (F(3) − F(−2) = 16,5 − 2/3 = 95/6), felhasználás előtt érdemes a feladatlapon ellenőrizni.
- A hét feladat miatt a feladatmegoldó kb. 14 perc lett (20 dia). Ha rövidebb kell, a 2. feladat (paraméteres integrál, 3 dia) kihagyható.
