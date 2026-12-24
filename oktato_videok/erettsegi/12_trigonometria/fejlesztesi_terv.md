# Érettségi felkészítő – 12. Trigonometria: fejlesztési terv

Állapot: **mind a 18 videó forgatókönyve és csúszkás előnézete kész** (2026-12-24, a diák állóképen átnézve; hang még nincs). Előkészítve 2026-12-23, a tanár kérésére külön jóváhagyás nélkül. Altémánként egy agent; a feladattáblázatokat az agentek töltik ki (`terv_resz.md`, befűzve a 9. pontba).

## 1. Videók
13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (2020–2026):

| Altéma | Közép | Emelt | Videók |
|---|---|---|---|
| 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög | 11 / 13 | 3 / 13 | tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás |
| 12.2 Egységkör, ívmérték | 1 / 13 | 4 / 13 | 4 videó |
| 12.3 Szinusztétel, koszinusztétel, terület | 8 / 13 | 9 / 13 | 4 videó |
| 12.4 Trigonometrikus függvények és egyenletek | 1 / 13 | 7 / 13 | 4 videó |
| 12.5 Addíciós tételek (csak emelt) | – | 1 / 13 | emelt tananyag, emelt feladatmegoldás |

**Összesen: 8 középszintű + 10 emelt szintű videó.** Kevés hivatalos feladatnál saját, érettségi szintű „Gyakorló feladat”.

## 2. Közös felépítés és ábrák
- **Háromszög-ábra minden feladatnál**: a szokásos jelölés (A, B, C csúcs; a, b, c szemközti oldal; α, β, γ), az ismert adatok kékkel, a keresett piros kérdőjellel; a derékszög jele; magasság szaggatottan.
- **Egységkör** (12.2, 12.4): forgó sugár (`mozgat` vagy több állapot), a vetületek (cos a vízszintes, sin a függőleges) színesen; a grafikonokhoz a 8. témakör `../../08_fuggvenyek/grafikon.js` (G.koord) – a trigonometrikus egyenleteknél a vízszintes y = a egyenes és a metszéspontok.
- **Visszatérő elem: „melyik tétel kell?” döntési kártya** (derékszögű → szögfüggvény; két oldal + közbezárt szög vagy három oldal → koszinusztétel; oldal + szemközti szög → szinusztétel), és figyelmeztetés: a szinusztételnél két megoldás lehet (tompaszög), a számológép fok/radián módja.
- Kerekítés és mértékegység a válaszban (szög tized fokra, ahogy a feladat kéri).
- A síkgeometriai (11. témakör) feladatokkal ne ütközz: grep, és ami Pitagorasszal/hasonlósággal megoldható, az a 11-é; ami szögfüggvényt kíván, az ide tartozik.

## 3. Altémák
### 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög
- Fejtörő: egy 12%-os emelkedőt jelző tábla hány fokos lejtőt jelent? (tg α = 0,12 → α ≈ 6,8°; nem 12°, és nem 0,12·90°)
- Tananyag: szinusz, koszinusz, tangens definíciója (a „szemközti/melletti/átfogó” animáltan kiemelve), oldal és szög kiszámítása, szög számológéppel, emelkedési és lejtési szög, nevezetes szögek (30°, 45°, 60° – a négyzet átlójából és a szabályos háromszög feléből).
- Emelt: összetett feladatok több derékszögű háromszöggel (két helyről mért magasság, „toronyfeladat”), térbeli alkalmazás előkészítése.

### 12.2 Egységkör, ívmérték
- Fejtörő: egy kerék 1 radiánnyit fordul. Mekkora ívet tesz meg egy pont a kerületén, ha a kerék sugara 30 cm? (30 cm – az ív éppen egy sugárnyi; ez az ívmérték lényege)
- Tananyag: szögfüggvények tetszőleges szögre az egységkörön, ívmérték és átváltás, sin²α + cos²α = 1, egyszerű összefüggések (sin(180° − α), cos(−α), tg = sin/cos), előjelek a negyedekben.
- Emelt: előjel és periodicitás alapján összetett átalakítások, egyik szögfüggvényből a többi (negyed szerinti előjellel).

### 12.3 Szinusztétel, koszinusztétel, terület
- Fejtörő: egy tó két partján lévő A és B fa távolságát nem tudod közvetlenül megmérni. C pontból CA = 120 m, CB = 150 m, a látószög 60°. Milyen messze van egymástól a két fa? (koszinusztétel: √(120² + 150² − 120·150) = √18 900 ≈ 137,5 m)
- Tananyag: háromszög területe T = (ab·sin γ)/2, szinusztétel, koszinusztétel (Pitagorasz általánosítása – animáltan: 90°-nál a korrekciós tag eltűnik), a „melyik tétel kell?” döntés, a két megoldás esete.
- Emelt: tételek bizonyítása (szóbeli: szinusztétel a köré írt körrel, koszinusztétel vektorokkal vagy magassággal), összetett sokszögek, Hérón-képlet.

### 12.4 Trigonometrikus függvények és egyenletek
- Fejtörő: egy óriáskerék 60 m magas, 10 perc alatt fordul egyet. Mennyi ideig vagy 45 m fölött egy fordulat alatt? (h(t) = 30 − 30·cos(2πt/10) + … → a kerék tetejének egyharmadán: 10/3 ≈ 3,3 perc; a fejtörő számait az agent gépen ellenőrzi és szükség esetén igazítja)
- Tananyag: sin x és cos x grafikonja (az egységkörről „letekerve”), sin x = a, cos x = a megoldása adott intervallumon (egységkör + grafikon együtt), periódus.
- Emelt: tg x, transzformált trigonometrikus függvények (a·sin(bx + c) + d), összetett egyenletek (másodfokúra visszavezethető, sin²x + cos²x = 1 felhasználása), egyenlőtlenségek, az általános megoldás + k·2π / k·π jelöléssel.

### 12.5 Addíciós tételek (csak emelt)
- Fejtörő: számológép nélkül mennyi a sin 75°? ((√6 + √2)/4 – a 45° + 30° felbontással)
- Emelt tananyag: sin(α ± β), cos(α ± β), tg(α ± β), a kétszeres szögek képletei, levezetés (egységkör, szóbeli tétel), alkalmazás kifejezések átalakításában és egyenletekben.
- Emelt feladatmegoldás: a hivatalos feladat(ok) és gyakorló feladatok (egyenletek, azonosságok bizonyítása).

## 4. Mappák és nevek
```
oktato_videok/erettsegi/12_trigonometria/
  01_derekszogu_haromszog/  02_egysegkor/  03_szinusz_koszinusztetel/  04_trig_egyenletek/   (tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/)
  05_addicios_tetelek/      (emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_12_N_<nev>`, `…_feladatmegoldas`, `erettsegi_12_N_emelt_<nev>`, `…_feladatmegoldas`. Kurzus: `'Érettségi · 12. Trigonometria'`, emelt: `'Érettségi · Emelt szint · 12. Trigonometria'`. Weboldal-kulcsok: `e-derekszogu-haromszog`, `e-egysegkor`, `e-szinusz-koszinusztetel`, `e-trig-fuggvenyek-egyenletek`, `e-addicios-tetelek` (a pontos kulcsot az `ohTaskMap.json`-ban ellenőrizd).

## 7. Sorrend
1. ☑ Terv (2026-12-23). 2. ☑ 12.1–12.5 agentekkel (2026-12-24). 3. ☐ Hangfelvétel.

## 9. Feladattáblázatok (az agentek töltik ki)

### 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög

Saját ábrák: `01_derekszogu_haromszog/abrak121.js` (a rajzoló a 11.2 `abrak112.js` `rajz` függvénye, módosítás nélkül). `AB` (bal hasábos ábra), `harom` (feliratozott derékszögű háromszög), `oldalak`, `hasonlok`, `negyzetFele`, `szabalyosFele`, `letra`, `emelkedesi`, `lejtesi`, `emelkedo`, `hur`, `teto`, `arnyek`, `korlat`, `negyszog25`, `paralelogramma23`, `rombusz`, `trapez21`, `koord21`, `torony` (két mérőpontból), `folyo`, `tizenot`, `huszonketto`, `fold`, `sokszog`, `latoszog`, `teglatest`, `gula`, `geza`, `haz`, `kilato`, `hajo`, `szij`, `terbeli`. A kulcsok a függvények fölötti megjegyzésben.

**Tananyag** (`tananyag/`, 21 dia; a szöveg hossza a 17 diás mintákénál rövidebb, a „Most te jössz!” feladat és megoldása külön dián van)
Fejtörő: a 12%-os emelkedő hány fokos? → 6,8° (a 16. dián).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Átfogó, szemközti, melletti befogó · 4. sin, cos, tg definíciója · 5. Csak a szög számít (hasonló háromszögek) · 6–7. Most te jössz! – 1. (9, 12, 15) és pótszögek · 8. 45° (négyzet fele) · 9. 30°, 60° (szabályos háromszög fele) · 10. Táblázat · 11. Oldal kiszámítása, háromlépéses recept · 12. Ha a keresett oldal a nevezőben van · 13. Szög két oldalból, fok mód · 14. Emelkedési szög (32,1 m) · 15. Lejtési szög (89,8 m) · 16. A fejtörő · 17. Kör húrja, segédvonalak · 18–19. Most te jössz! – 2. (tető) · 20. Tipikus hibák · 21. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 22 dia, 33 pont)
Fejtörő: a létra 4 : 1 szabálya hány fok? → kb. 76° (a 10. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2022. máj. I. 5. | 3 | befogó: 5 cm, a szemközti szög 32° | 8 cm |
| 2 | 2023. okt. I. 3. | 4-ből 2 | befogók 10 és 24: a szög | 22,6° |
| 3 | 2022. okt. II. 14. a) | 3 | lépcsőkorlát hajlásszöge | cos φ = 0,92, 23° |
| 4 | 2026. máj. II. 16. c) | 3 | világítótorony árnyéka 19 m, 70° | 52,2 m |
| 5 | 2025. máj. II. 14. a) | 3 | négyszög B-nél lévő szöge | 116,1° |
| 6 | 2023. okt. II. 14. c) | 3 | paralelogramma: a T pont az AB-n | 4,66 cm és 3,34 cm |
| 7 | 2023. máj. II. 14. b) | 4 | téglalapba írt rombusz szögei | 53,1° és 126,9° |
| 8 | 2021. máj. II. 14. a) | 6 | derékszögű trapéz oldalai | 5,64 cm és 14,05 cm |
| 9 | 2021. okt. II. 16. a) | 6 | háromszög szöge koordinátákkal | 50,9° |

Házi kihívás: 10 oldalú rombusz 16-os átlóval (73,7° és 106,3°).

**Emelt tananyag** (`emelt_tananyag/`, 18 dia)
Fejtörő: hogyan mérte meg al-Bírúni a Föld sugarát egy hegyről, egy szöggel? → R = h·cos θ/(1 − cos θ); 320 m, 0,57° → kb. 6470 km (a 12. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Egy szögfüggvényből a többi · 4. tg 15° = 2 − √3 · 5–6. Most te jössz! – 1. (tg 22,5° = √2 − 1) · 7–8. Toronyfeladat két pontból (66,7 m) · 9. Ha a talppont középen van (folyó, 66,3 m) · 10–11. Most te jössz! – 2. (10(√3 + 1) m) · 12. A fejtörő · 13. Szabályos sokszög, π közelítése · 14. Kör külső pontból (28,4 cm) · 15. Egyenes és sík szöge (50,2°) · 16. Oldalél és oldallap szöge (49,7°, 59,0°) · 17. Tipikus hibák · 18. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 20 dia, 12 hivatalos pont)
Fejtörő: van-e szabályos háromszög rácspontokon? → nincs (területtel bizonyítva, a 4. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2022. máj. emelt 6. a)–b) | 5 + 3 | A(0; 0), B(82; 0), C(41; 71) szögei, AC : AB | 59,995°, 59,995°, 60,010°; 0,9999 |
| 2 | 2023. okt. emelt 2. a) | 4 | tetőfelület 42°-os hajlásszöggel | 92 m² |
| 3 | Gyakorló | – | csónak a világítótoronyból (12°, 20°, 1,5 perc) | 4,7 km/h |
| 4 | Gyakorló | – | kilátó két pontból, antenna látószöge | 51,0 m; 3,3° |
| 5 | Gyakorló | – | 1 < sin α + cos α ≤ √2 | egyenlőség 45°-nál |
| 6 | Gyakorló | – | szíjhajtás (8, 3, 13 cm) | 62,5 cm |
| 7 | Gyakorló | – | torony délről 45°, keletről 30°, AB = 100 m | 50 m |

Házi kihívás: két ház 24 m széles utcában (20,1 m és 36,9 m).

Csak visszautalás: 2023. okt. 3. átfogója, 2023. máj. 14. a) – 11.2; 2025. máj. 14. b) – 12.3. A 11. témakörben már szerepel: 2020. máj. 18. b), 2024. máj. 14. b), 2022. máj. emelt 3. b), 2023. okt. emelt 5. b) – 11.7; 2023. máj. 17. a) – 11.3; 2026. máj. 16. d) – 11.4; 2023. okt. emelt 2. c) – 11.6.

Más témakörnek hagyva (14. Térgeometria): 2020. okt. emelt 7. b) (nyeregtető, 11 p), 2022. máj. emelt 6. c), 2023. okt. emelt 2. b), 2026. okt. emelt 3. a).

Fel nem használt hivatalos feladat további gyakorlásra (a feladatmegoldó 21. diáján, eredménnyel): 2020. okt. 14. b) (3 p; 77,3°, 12,7°), 2026. okt. 16. a) (2 p; 53,1°).

Megjegyzések:
- A 2021. okt. 16. a) nem volt a 12.1 feladatlistájában, de a 11.6 terve a 12. témakörnek hagyta; az útmutató második (két derékszögű háromszöges) megoldását követi. A 12.3 és a 13. témakör ezt már ne dolgozza fel.
- A 2023. okt. 3. kártyáján a teljes 4 pontos szöveg áll, de csak a szög 2 pontja a miénk.
- A 2023. okt. emelt 2. a) és a 2023. máj. 14. b) kártyáján szögletes zárójelben szerepel, ami az OH-lapon az ábráról, illetve az a) részből derül ki.
- A 2023. okt. emelt 2. a) kerekítetlen értéke 91,5 m²; az útmutató s ≈ 5,4-gyel is 92-t kap.
- Az al-Bírúni-fejtörő adatai (320 m, 0,57°) szemléltető, kerekített számok, nem a történelmi mérési adatok.
- Két gúlás dia (16.) csak előkészítés a 14. témakörhöz; ugyanezeket a számokat (12, 10) ott ne ismételjük.
- Az ábrákat a rast.js-szel néztem meg, böngészőben nem.
- Rokon, de más módszerű részek a párhuzamosan készült videókban: a 12.2 feladatmegoldójában Eratoszthenész módszerével (ívhossz) jön ki a Föld sugara, az emelt tananyag 12. diáján al-Bírúniéval (koszinusz); a tg 22,5° a 12.5 emelt feladatmegoldójában képlettel, itt (5–6. dia) geometriával; a sin α + cos α legfeljebb √2 a 12.4 feladatmegoldójában említés, itt bizonyítás.

### 12.2 Egységkör, ívmérték

Feladattérkép-kulcs: `e-egysegkor`. Saját ábrák: `02_egysegkor/abrak122.js` – `ek` (egységkör: `forgas` = a sugár „képkockákból” ténylegesen körbefordul, a cos a vízszintes kék, a sin a függőleges piros vetület; `felirat`, `allas`, `pont`, `ivresz`, `szogiv`, `szak`, `derek`, `tolt`, `tx`), `elojel` (három kis kör: sin, cos, tg előjelei), `nevezetes` (nevezetes szögek fokban vagy radiánban, negyedenként), `tekeres` (a sugár ráhajlik a kerékre: 1 radián), `radianok` (sugárnyi ívek a félkörön). A hinta, a Föld és a körcikk a 11.4 `abrak114.js` `rajz` segédjével. A 12.4 az `ek`-et használhatja.

#### Tananyag (`tananyag/`, `erettsegi_12_2_egysegkor`, 17 dia, kb. 12 perc)
Fejtörő: 30 cm sugarú kerék 1 radiánt fordul → 30 cm ív (a 11. dián, animálva).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. A hegyesszögtől az egységkörig · 4. Szinusz és koszinusz bármilyen szögre (forgó sugár 360°-ig) · 5. Tengelyszögek (táblázat, tg 90° nincs) · 6. Előjelek a negyedekben · 7. Kiegészítő szögek (30° és 150°) · 8. Nevezetes tompaszögek táblázata · 9. III. és IV. negyed (210°, 315°; cos(−α), sin(−α)) · 10. Most te jössz! (−1/2; √2/2; −√3/3; −√3/2) · 11. A fejtörő: 1 radián · 12. Fok–radián átváltás (150° = 5π/6, 3π/4 = 135°, 1 rad ≈ 57,3°) · 13. Nevezetes szögek radiánban, i = rα, T = r²α/2 (r = 12, α = 0,8: 9,6 cm; 57,6 cm²) · 14. sin²α + cos²α = 1 · 15. Egyik szögfüggvényből a többi (tompaszög, sin α = 20/29 → −21/29, −20/21, ≈ 136,4°) · 16. Most te jössz! (cos α = −0,6, III. negyed → −0,8, 4/3; 5π/12; 315°) · 17. Tipikus hibák és összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 21 dia, kb. 12 perc)
Fejtörő: Eratoszthenész és a Föld mérete (a 6. feladat).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ 240°, 22,5° radiánban; 5π/9, 11π/6 fokban | 4π/3, π/8; 100°, 330° |
| 2 | Gyakorló | – | ⭐ P(−0,8; 0,6): cos, sin, tg, α | −0,8; 0,6; −0,75; ≈ 143,1° |
| 3 | Gyakorló | – | ⭐ öt állítás: igaz vagy hamis | I, H, I, H, I |
| 4 | Gyakorló | – | ⭐⭐ 2 sin 150° − cos 120° + tg 225°; 4 sin(4π/3) cos(11π/6) | 2,5; −3 |
| 5 | Gyakorló | – | ⭐⭐ hinta: 2,5 m-es kötél, 2 m-es ív | 0,8 rad ≈ 45,8°; 2,5 m² |
| 6 | Gyakorló | – | ⭐⭐ a Föld sugara: 7,2°, 800 km | 20 000/π ≈ 6366 km; 40 000 km |
| 7 | Gyakorló | – | ⭐⭐ tompaszög, sin α = 7/25 | −24/25; −7/24; ≈ 163,7° |
| 8 | Gyakorló | – | ⭐⭐ 50 cm-es robotkar, 130°, majd még 90° | (−32,1; 38,3); (−38,3; −32,1) |
| 9 | Gyakorló | – | ⭐⭐⭐ sorrend: sin 100°, cos 160°, sin 200°, sin 1°, sin 1 | cos 160° < sin 200° < sin 1° < sin 1 < sin 100° |
| 🏠 | Gyakorló | – | sin² 25° + sin² 65° | 1 |

#### Emelt tananyag (`emelt_tananyag/`, `erettsegi_12_2_emelt_egysegkor`, 17 dia, kb. 11 perc)
Fejtörő: cos 1° + cos 2° + … + cos 179° = 0 (a 14. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Periodicitás (sin 765°, spirálisan forgó sugár) · 4. Nagy és negatív szögek (cos(−1200°) = −1/2, tg(23π/6) = −√3/3) · 5. Páros és páratlan · 6. Négy pont, egy téglalap (180° ± α, 360° − α; tg periódusa π) · 7. Negyedfordulat (90° ± α) · 8. Egy szabály mindenre (táblázat) · 9. A tangens az érintőn, ctg, értelmezési tartomány · 10. 1 + tg²α = 1/cos²α, 1 + ctg²α = 1/sin²α · 11. tg α = −3, II. negyed → −√10/10, 3√10/10 · 12. Homogén kifejezés (tg α = 2: −3,5; 1,2) · 13. Összegből szorzat (1,2 → 0,22; köbök összege 0,936) · 14. A fejtörő · 15. Egyszerűsítés kikötéssel (E = −1, α ≠ kπ) · 16. Most te jössz! (−1/2; −√5/3, √5/2; 1) · 17. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 21 dia, kb. 12 perc)
Fejtörő: sin 1, sin 2, sin 3 (radián) közül melyik a legnagyobb? → sin 2 (a 6. dián, a 2. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. máj. emelt 5. a) | 2 | ⭐ nappalhossz: 9/58 radián fokban | ≈ 8,89° |
| 2 | Gyakorló | – | ⭐⭐ sin(17π/6) · cos(−11π/3) · tg(−9π/4) | −1/4 |
| 3 | Gyakorló | – | ⭐⭐ egyszerűsítés 270° − α, 180° + α, 360° − α, 90° + α, −α szögekkel | 2, ha α ≠ k · 90° |
| 4 | Gyakorló | – | ⭐⭐ tg α = −12/5, IV. negyed | 5/13; −12/13; ≈ 5,107 rad |
| 5 | Gyakorló | – | ⭐⭐ tg α + ctg α = 1/(sin α cos α) (képletekkel és ábrán is); ha 4: sin⁴α + cos⁴α | 7/8 |
| 6 | Gyakorló | – | ⭐⭐⭐ 20 cm-es drótból legnagyobb területű körcikk | α = 2 rad, 25 cm² |
| 7 | Gyakorló | – | ⭐⭐⭐ sin² 1° + sin² 2° + … + sin² 90° | 45,5 |
| 8 | Gyakorló | – | ⭐⭐⭐ sin α = p/5, cos α = (p + 1)/5: mely p-re van ilyen α? | p = 3 (≈ 36,9°), p = −4 (≈ 233,1°) |
| 🏠 | Gyakorló | – | tg 1° · tg 2° · … · tg 89° | 1 |

Hivatalos feladat összesen: 2 pont.

Csak visszautalás: 2021. máj. emelt 5. b) – a 8.4, 2022. okt. emelt 4. a) – a 8.1 emelt feladatmegoldójában már szerepel.

Más altémának hagyva (12.4): 2021. máj. közép 11.; 2020. máj. emelt 5. b)–d); 2022. okt. emelt 2. a); 2023. máj. emelt 1. b).

Fel nem használt hivatalos feladat további gyakorlásra: nincs.

#### Megjegyzések
- Középszinten nem volt olyan hivatalos feladat, amelynek ez a fő témája; ezt a videó a 2. dián ki is mondja.
- A 2020. máj. emelt 5. a) kártyáján a törtek egy sorban állnak ((n + 8)/58), hogy a hosszú szöveg elférjen; a bevezető szövegből a g függvény ábrájára vonatkozó mondatok kimaradtak.
- Az emelt 6. feladat (legnagyobb körcikk) másodfokú kifejezéssel megy, derivált nem kell hozzá.
- Az emelt tananyag 13. diáján a |sin α + cos α| ≤ √2 bizonyítása a 12.5-re van hagyva.
- A forgás a mutat-lista sok kis kockájából áll, a lépés idejének kb. háromnegyedében játszódik le; érdemes a csúszkás előnézetben ránézni (tananyag 4. dia, emelt tananyag 3. dia).
- A legsűrűbb diák becsült magassága a határ közelében van: tananyag 9., feladatmegoldás 10. és 14., emelt feladatmegoldás 20.

### 12.3 Szinusztétel, koszinusztétel, terület

Saját ábrák: `03_szinusz_koszinusztetel/abrak123.js` (a 11.2 `abrak112.js` `rajz` függvényére épül): `jeloles`, `terulet`, `ketMegoldas` (SSA: két háromszög), `haromCos` (60°, 90°, 120° egymás mellett), `dontes` (melyik tétel kell), `korulirt`, `magassag`, `vektor`, `ora` (óramutatók), segédek: `sas`, `aas`, `sss` (háromszög az adataiból), `metsz`, `talp`, `koreirt`. Az ábrák a megadott adatokból számolt koordinátákkal készülnek.

#### Tananyag (`tananyag/`, 17 dia, kb. 13–14 perc)
Fejtörő: milyen hosszú a tó, ha a két végét egy pontból 120 m-re, 150 m-re, 60°-os szögben látjuk? (kb. 137,5 m; a 11. dián)
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Ki kivel van szemben? · 4. Terület két oldalból és a közbezárt szögből (12, 9, 40° → 34,7) · 5. Tompaszöggel (10, 7, 130° → 26,8) · 6. A szinusztétel · 7. Oldal szinusztétellel (14 cm, 50°, 75° → 17,7 és 15,0) · 8. Szög szinusztétellel: két megoldás (10, 7, 40° → 66,7° vagy 113,3°) · 9. Most te jössz! – 1. (13,5 cm²; 11,6 cm) · 10. A koszinusztétel (10, 6; 60°, 90°, 120° → √76, √136, 14) · 11. A fejtörő · 12. Szög három oldalból (7, 9, 12 → 96,4°) · 13. Melyik tétel kell? · 14. Négyszög átlóval (49,4 cm²) · 15. Most te jössz! – 2. (7,7 km; 44,4°) · 16. Tipikus hibák · 17. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 23 dia, kb. 14–15 perc)
Fejtörő: az óra mutatói 8 és 12 cm-esek; hányszor messzebb van a két hegyük 4 órakor, mint 2 órakor? (√304 ≈ 17,4 és √112 ≈ 10,6 cm; kb. 1,65-szor; a 20. dián)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. okt. I. 7. | 3 | háromszög harmadik oldala koszinusztétellel | 7 cm |
| 2 | 2026. máj. I. 9. | 3 | oldal egy oldalból és két szögből | 4,68 cm |
| 3 | 2025. máj. I. 5. | 3 | szög szinusztétellel | 46,2° |
| 4 | 2023. okt. II. 14. a), b) | 6 | paralelogramma oldala és területe | BC ≈ 6 cm; 46,6 cm² |
| 5 | 2022. okt. II. 14. b) | 4 | lépcsőkorlát átlója | 119 cm |
| 6 | 2024. okt. II. 15. a), b) | 8 | paralelogramma területe, átlója, szögei | 28,2 cm²; 6,36 cm; 47,6° és 62,4° |
| 7 | 2021. máj. II. 14. b) | 6 | derékszögű trapéz átlója és szögei | 15,14 cm; 21,9° és 48,1° |
| 8 | 2025. máj. II. 14. b) | 8 | négyszög oldalai és területe | 16 cm; 18,8 cm; 230 cm² |
| 🏠 | Gyakorló | – | 5 m, 16 m, 120° | 19 m; 40 m; 34,6 m² |

Összesen 41 pont.

#### Emelt tananyag (`emelt_tananyag/`, 17 dia, kb. 13–14 perc)
Fejtörő: mekkora volt a törött tányér, ha a peremén három pont távolsága 7, 8 és 13 cm? (120°, 2R ≈ 15 cm; a 7. dián)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. A területképlet bizonyítása minden szögre · 4. A szinusztétel bizonyítása · 5. a/sin α = 2R, hegyesszög · 6. Derékszög és tompaszög · 7. A fejtörő · 8. A koszinusztétel vektorokkal · 9. A koszinusztétel Pitagorasszal (tompaszögre is) · 10. Hérón-képlet és T = abc/(4R) (7, 8, 9 → √720 ≈ 26,83; R ≈ 4,70) · 11. Hány háromszög van? (b = 10, 30°) · 12. Két megoldás koszinusztétellel (10, 9, 60° → 5 ± √6) · 13. Húrnégyszög (8, 5, 3, 3 → 60°, átló 7, T ≈ 16,9) · 14. Elérhetetlen pontok távolsága (198 m) · 15. Most te jössz! (R ≈ 4,04; 59,4° vagy 120,6°) · 16. Tipikus hibák · 17. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 20 dia, kb. 13–14 perc)
Fejtörő: a paralelogramma oldalai 7 és 9 cm, az egyik átlója 8 cm; mekkora a másik? (14 cm; e² + f² = 2(a² + b²); a 18. dián)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. máj. emelt 4. a), b) | 7 | ⭐⭐ átfogó 120°-os látószögből, konkáv négyszög területe | 65 cm (igazolás); 407,8 cm² |
| 2 | 2021. okt. emelt 4. b) | 7 | ⭐⭐ háromszög alakú telket kettéosztó kerítés | BD = 130/3 m, CD ≈ 92,4 m |
| 3 | 2020. máj. emelt 7. a) | 7 | ⭐⭐ húrnégyszög oldala és területe | 17,82; 235,7 |
| 4 | 2025. máj. emelt 3. b) | 7 | ⭐⭐ négyszög két oldala | BC ≈ 16,83 cm, CD ≈ 12,27 cm |
| 5 | 2021. máj. emelt 2. a) | 9 | ⭐⭐⭐ konvex négyszög területe | 3987 m² |
| 6 | Gyakorló | – | ⭐⭐⭐ szögfelező hossza területtel (10, 15, 120°) | 6 cm |
| 7 | Gyakorló | – | ⭐⭐⭐ ha a · cos α = b · cos β, akkor a háromszög egyenlő szárú vagy derékszögű | bizonyítás |
| 🏠 | Gyakorló | – | paralelogramma (6, 10, 60°) átlói és szögük | √76 ≈ 8,72 cm, 14 cm; ≈ 58,4° |

Összesen 37 pont.

Csak visszautalás: 2024. okt. emelt 4. a) – 6.3 E; 2022. okt. emelt 6. a) – 7.2 E; 2026. okt. emelt 3. b) és 2026. máj. emelt 4. c), d) – 11.3 E; 2020. okt. emelt 9. b) – 11.6 E; 2024. okt. emelt 4. b), 6. a) – 11.7 E; 2025. máj. emelt 3. a) – 9.1 E.

Más altémának hagyva: 2025. máj. 14. a), 2021. máj. 14. a), 2022. okt. 14. a), 2023. okt. 14. c) – 12.1.

Fel nem használt hivatalos feladat további gyakorlásra (a középszintű feladatvideó 22. diáján): 2020. máj. I. 10. (13,2 cm), 2022. okt. I. 10. (3,92 cm).

#### Megjegyzések
- 2021. máj. emelt 2. a): kerekített részeredményekkel 3987 m², kerekítés nélkül 3988 m².
- 2020. máj. emelt 7. a): az útmutató más kerekítéssel a 236,1-et is említi; a videóban 235,7 szerepel.
- 2023. okt. 14. a): BC pontosabban 5,98 cm, az útmutató 6 cm-rel számol tovább.
- 2025. máj. emelt 3. b): a tompaszög kizárása (18 < 20) a megoldásban külön indoklást kap.
- A Hérón-képlet bizonyítása itt koszinusztétellel megy (a 11.7 E Pitagorasszal bizonyítja).
- A tompaszög szinuszát és koszinuszát a 12.2 tanítja, itt csak rövid emlékeztető van.
- A végeredmények számítógéppel ellenőrizve. Az ábrák végállapotát képként is megnéztem (Chrome nélkül; a tó ellipszise ezen nem látszott), a csúszkás előnézetet böngészőben nem. Néhány sűrű diát a motor kicsinyít (becslés szerint a legkisebb 0,85-ös: emelt feladatmegoldás 3., emelt tananyag 15. dia).

### 12.4 Trigonometrikus függvények és egyenletek (`04_trig_egyenletek/`)
Saját ábrák: `abrak124.js` – `graf` (a közös `G.koord` π-s vagy fokos tengelyosztással, gyökök vetítéssel, kiemelt görbedarab és köz, vízszintes egyenes), `egyutt` (egységkör és grafikon egy magasságban, az y = a egyenessel, a két gyökkel, egyenlőtlenségnél a jó ívvel), `tekeres` (a szinuszgörbe letekerése 30°-onként), `kerek` (óriáskerék és a magasság grafikonja), `tgkor` (tangens az egységkör érintőjén). A 12.2 ábráira nem épül. Minden eredmény géppel ellenőrizve (node).

#### Tananyag (`tananyag/`, 17 dia, kb. 11–12 perc)
Fejtörő: 60 m magas, 10 perc alatt körbeforduló óriáskerék – mennyi ideig vagy 45 m fölött? (10/3 perc = 3 perc 20 mp; 15–16. dia. A terv számai jók: h(t) = 30 − 30 cos(2πt/10), 120°-os ív, a kör harmada.)
1. kamerás bevezető · 2. Mit kell tudnod középszinten? · 3. A szinuszgörbe letekerése, periódus · 4. sin x tulajdonságai · 5. cos x · 6. Értékkészlet: 3 cos x − 1 → [−4; 2] · 7. Most te jössz! (2 sin x + 3) · 8. sin x = 1/2 · 9. Recept, sin x = 0,6 → 36,87°; 143,13° · 10. sin x = −√2/2 → 5π/4; 7π/4 · 11. cos x = −1/2 → 2π/3; 4π/3 · 12. Két, egy vagy nulla megoldás · 13. Most te jössz! (2 cos x = √3; sin x = −0,3) · 14. Valós számok halmazán: + k · 2π · 15–16. A fejtörő · 17. Tipikus hibák és összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 21 dia, kb. 10–11 perc)
Fejtörő: van-e olyan szög, amelyre sin x + cos x = 2? (nincs; a legnagyobb összeg √2 ≈ 1,41 – 8. dia)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2021. máj. I. rész, 11. | 2 | f(x) = 2 sin(x + π), f(π/2) = ? | −2 |
| 2 ⭐ | Gyakorló | – | cos x a [−2π; π]-n: zérushely, szélsőérték, növekedés | −3π/2, −π/2, π/2; max: −2π, 0; min: ±π; [−π; 0] |
| 3 ⭐ | Gyakorló | – | négy állítás: igaz vagy hamis? | H, I, H, I |
| 4 ⭐⭐ | Gyakorló | – | 2 sin x = √3; √2 cos x + 1 = 0, [0; 2π] | π/3, 2π/3; 3π/4, 5π/4 |
| 5 ⭐⭐ | Gyakorló | – | f(x) = 3 − 2 cos x: ÉK, f(x) = 4, f(x) = 6 | [1; 5]; 120°, 240°; nincs |
| 6 ⭐⭐ | Gyakorló | – | a sin x + b a grafikonjáról (max. 3, min. −1), zérushelyek | a = 2, b = 1; 210°, 330° |
| 7 ⭐⭐⭐ | Gyakorló | – | árapály: m(t) = 5 + 2 sin(30° · t) | 7 m, 3 m; 1 és 5 óra; naponta 8 óra |
| 8 ⭐⭐⭐ | Gyakorló | – | 2 sin² x = sin x, [0°; 360°] | 0°, 30°, 150°, 180°, 360° |
| 🏠 | Gyakorló | – | T(t) = 18 + 6 sin(15°(t − 9)) | 3 órakor 12 °C, 15 órakor 24 °C; 21 °C: 11 és 19 órakor |

Hivatalos: 2 pont (középszinten 2020–2026 között csak ez az egy feladat van).

#### Emelt tananyag (`emelt_tananyag/`, 17 dia, kb. 11 perc)
Fejtörő: hogyan lesz két hangból csend a zajszűrős fejhallgatóban? (sin x + sin(x + π) = 0 – 8. dia)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? (7/13) · 3. Alapegyenletek ℝ-en (±α + 2kπ; α, π − α + 2kπ) · 4. A tg x függvény · 5. tg x = −√3/3 → −π/6 + kπ · 6. 3 sin 2x + 1 lépésenként · 7. Az eltolás csapdája (2x − π/3 → π/6) · 8. A fejtörő · 9. Most te jössz! (5 − 3 cos 4x; tg 2x = 1) · 10. sin(2x + π/6) = √3/2 → π/12 + kπ, π/4 + kπ · 11. 2 cos² x + 5 sin x − 4 = 0 → π/6, 5π/6 + 2kπ · 12. sin x · tg x = sin x (kikötés, kiemelés) → kπ, π/4 + kπ · 13. Homogén egyenletek · 14. sin x ≥ −√2/2 · 15. cos x > √3/2 (kettévágott intervallum) · 16. Most te jössz! (2 sin² x + 3 cos x = 0; sin x < 1/2) · 17. Tipikus hibák és összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 21 dia, kb. 12–13 perc)
Fejtörő: hány megoldása van a sin x = x/10 egyenletnek? (7 – 10. dia)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 ⭐ | 2022. máj. emelt 1. b) | 5 | ¼ sin(2x − π/3) − ⅛ = 0 | π/4 + kπ; 7π/12 + kπ |
| 2 ⭐ | 2022. okt. emelt 2. a) | 6 | sin² x = 3 cos² x | ±π/3 + kπ |
| 3 ⭐⭐ | 2023. máj. emelt 1. b) | 7 | 4 sin² x − 16 cos² x = −1 | ±π/3 + 2kπ; ±2π/3 + 2kπ |
| 4 ⭐⭐ | Gyakorló | – | sin⁴ x − cos⁴ x = 1/2 | ±π/3 + kπ |
| 5 ⭐⭐ | 2025. máj. emelt 6. d) | 5 | ∫₀ᵖ sin x dx = 1/2, p ∈ [0; 2π] | π/3; 5π/3 |
| 6 ⭐⭐–⭐⭐⭐ | 2020. máj. emelt 5. b), c) | 3 + 7 | nappalok hossza: −5,2 cos((n + 8)/58) + 11,2 | 8:23; 93 ≤ n ≤ 256, 164 nap |
| 7 ⭐⭐⭐ | Gyakorló | – | 2 cos² x + cos x − 1 ≤ 0 | [π/3 + 2kπ; 5π/3 + 2kπ] |
| 🏠 | Gyakorló | – | \|2 cos x − 1\| = 1; sin x = lg x megoldásainak száma | 2kπ, π/2 + kπ; 3 megoldás (≈ 2,70; 7,33; 8,26) |

Hivatalos: 33 pont.

Csak visszautalás: 2024. okt. emelt 3. a) (abszolút értékes, sin x-ben másodfokú) – 6.5 E; 2026. okt. emelt 1. b) – 12.5; a felhasznált feladatok más részei: 2022. máj. 1. a) – 6.6 E, 2022. okt. 2. b) és 2023. máj. 1. a) – 6.7 E.

Más témakörnek hagyva: 2020. máj. emelt 5. a) – 12.2 E; 2020. máj. emelt 5. d) (terület, integrál) – 10.4 („további gyakorlásra” listán).

Fel nem használt hivatalos feladat további gyakorlásra: nincs (az altéma minden feladata szerepel valamelyik videóban).

#### Megjegyzések
- Középszinten csak egy hivatalos feladat van, ezért a feladatmegoldóban hét saját gyakorló feladat szerepel. A 2 sin² x = sin x kiemeléssel oldható meg; ha a tanár középszinten soknak tartja, a 19–20. dia kihagyható.
- A 2025. máj. emelt 6. d) a 10.4 tervében a „további gyakorlásra” listán áll; onnan most kivehető, mert itt feldolgoztuk.
- A 2022. és a 2023. évi emelt egyenletnek ugyanaz a négy pontja van az egységkörön; a videó ezt ki is mondja.
- A 2020. máj. emelt 5. feladat két kártyán szerepel (b, majd c), mert a teljes szöveg a visszaszámlálóval nem fér el egy dián.
- Hibás pdf-szöveg: a 2025. máj. 6. d) integrálja és a 2020. máj. 5. képlete a txt-ben szétesett, a javítási útmutató pdf-jéből ellenőriztem.
- Az ábrákat Chrome nélkül, képpé alakítva néztem meg; a diák magassága becsült érték. A csúszkás előnézetben érdemes ránézni a legtelítettebbekre: tananyag 3., feladatmegoldás 18., emelt tananyag 16., emelt feladatmegoldás 3. és 19. dia.

### 12.5 Addíciós tételek (csak emelt)

Feladattérkép-kulcs: `e-addicios-tetelek`. Saját ábrák: `05_addicios_tetelek/abrak125.js` – `par` (a cos(α − β) bizonyítása: az OPQ háromszög elfordul), `pigraf` (függvénygrafikon π-s tengelyosztással), `oszlop` (sin 30° + sin 60° és sin 90°), `szelt` (egyenlő szárú háromszög: sin 2α), `seged` (segédszög), `haromszog`, `felkor` (kerületi és középponti szög: tg x), `torony`, `negyzetek`. Az egységkörök a 12.2 `abrak122.js` `ek` rajzolójából, a síkidomok a 11.4 `abrak114.js` `rajz` függvényéből valók.

#### Emelt tananyag (`emelt_tananyag/`, `erettsegi_12_5_emelt_addicios_tetelek`, 18 dia, kb. 12 perc)
Fejtörő: mennyi pontosan sin 75°? → (√6 + √2)/4 (a 6. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. A szinusz nem bontható szét · 4. A kulcstétel: cos(α − β) (szóbeli bizonyítás, forgatással) · 5. A többi három képlet (−β, pótszög) · 6. A fejtörő · 7. Olvasd visszafelé is! (√2/2; 1/2) · 8. Két adott szög összege (−33/65; −56/65) · 9. A tangens képlete, kikötés (tg 75° = 2 + √3) · 10. sin 2α (területtel is), tg 2α · 11. A cos 2α három alakja, négyzetes képletek · 12. Kifejezés egyszerűsítése kikötéssel (cos x − sin x) · 13. sin 2x = cos x: ne veszíts gyököt! (π/6; π/2; 5π/6; 3π/2) · 14. cos 2x + 3 sin x = 2 · 15. sin x + cos x = √2 sin(x + π/4) (a 12.2-ben ígért bizonyítás) · 16. Segédszög általában · 17. Most te jössz! (√3/2; 120/169, −119/169; 0, π/3, π, 5π/3, 2π) · 18. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, `erettsegi_12_5_emelt_addicios_tetelek_feladatmegoldas`, 20 dia, kb. 11 perc)
Fejtörő: 80 m-ről α, 30 m-ről 2α szögben látszik a torony teteje. Milyen magas? (a 6. feladat)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. okt. emelt 1. b) | 7 | ⭐ (1/2 − cos x) · sin 2x = 0 a [0; π] intervallumon | 0; π/3; π/2; π |
| 2 | Gyakorló | – | ⭐ cos 105°; cos 80° cos 35° + sin 80° sin 35°; sin 15° cos 15° | (√2 − √6)/4; √2/2; 1/4 |
| 3 | Gyakorló | – | ⭐⭐ háromszög: tg α = 2, tg β = 3, m = 6 cm | γ = 45°; 15 cm² |
| 4 | Gyakorló | – | ⭐⭐ cos 2x + cos x = 0; sin 3x cos x − cos 3x sin x = 1/2 | π/3, π, 5π/3; π/12 + kπ, 5π/12 + kπ |
| 5 | Gyakorló | – | ⭐⭐ (1 − cos 2x)/sin 2x = tg x igazolása; tg 22,5° | x ≠ kπ/2; √2 − 1 |
| 6 | Gyakorló | – | ⭐⭐ a torony magassága (α és 2α) | 40 m; ≈ 26,6° |
| 7 | Gyakorló | – | ⭐⭐⭐ f(x) = 2cos²x + √3 sin 2x értékkészlete, maximumhelyei | [−1; 3]; π/6, 7π/6 |
| 8 | Gyakorló | – | ⭐⭐⭐ cos 20° · cos 40° · cos 80° | 1/8 |
| 🏠 | Gyakorló | – | három négyzet: α + β + γ = 90° | bizonyítás (tg(α + β) = 1) |

Hivatalos feladat összesen: 7 pont.

Csak visszautalás: nincs.

Más témakörnek hagyva: 2026. okt. emelt 1. a) (6 pont, exponenciális egyenlet) – a 6.6-hoz tartozik, ott „további gyakorlásra” szerepel.

Fel nem használt hivatalos feladat további gyakorlásra: nincs.

#### Megjegyzések
- 2020 és 2026 között ez az egyetlen hivatalos feladat, amelynek a feladattérkép szerint köze van a témához, ezért hét saját gyakorló feladat egészíti ki. Az 1. feladat addíciós képlet nélkül is megoldható (2x = kπ); a videó mindkét utat mutatja.
- A 2026. okt. 1. b) szövege a pdf-ből ellenőrizve (a txt-ben a képlet szétesett).
- Az emelt tananyag 17. diája a becslés szerint kicsit magasabb a keretnél (a motor kb. 92%-ra kicsinyíti).
- A tananyag 4. diáján a háromszög elfordul (tíz „képkocka”); a csúszkás előnézetben érdemes ránézni.
