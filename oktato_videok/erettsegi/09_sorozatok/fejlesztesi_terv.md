# Érettségi felkészítő – 9. Sorozatok: fejlesztési terv

Állapot: **mind a 18 videó content.js-e, forgatókönyve és csúszkás előnézete kész** (2026-12-23). Hang még nincs. Az altémák diáit és feladatait a 9. pont tartalmazza (az agentek összefoglalói).

## 1. Videók
13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (2020–2026):

| Altéma | Közép | Emelt | Videók |
|---|---|---|---|
| 9.1 A sorozat fogalma és megadása | 1 / 13 | 6 / 13 | tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás |
| 9.2 Számtani sorozat | 13 / 13 | 7 / 13 | 4 videó |
| 9.3 Mértani sorozat | 12 / 13 | 6 / 13 | 4 videó |
| 9.4 Számtani és mértani sorozat együtt | 0 / 13 | 2 / 13 | 4 videó (sok gyakorló feladattal) |
| 9.5 Sorozat határértéke, végtelen mértani sor (csak emelt) | – | 6 / 13 | emelt tananyag, emelt feladatmegoldás |

**Összesen: 8 középszintű + 10 emelt szintű videó.** Kevés hivatalos feladatnál saját, érettségi szintű „Gyakorló feladat”.

- Határ a 7.4-gyel (megtakarítás, hitel): a pénzügyi szövegkörnyezetű mértani feladatokat a 7.4 dolgozta fel – grep a `07_arany_szazalek_penzugy` mappában, ott szereplőkre csak visszautalás. A 9.3 a sorozat oldaláról tanít (aₙ, Sₙ, q), a pénzügy egy-két mondatos visszautalás.
- A 2026. okt. emelt 7. (sorozatok határérték szerint) az 1. témakör agentje szerint ide való (9.5).

## 2. Közös felépítés
- Kamerás bevezető fejtörővel; a válasz a lecke egyik diáján.
- **Visszatérő elem: a sorozat „szalagja”** – a tagok dobozokban egymás mellett (saját svg vagy html), a különbség (+d) vagy a hányados (·q) ívelt nyilakkal a dobozok között; a keresett tag kiemelve.
- Képletek kiemelt keretben (aₙ = a₁ + (n − 1)d, Sₙ = n(a₁ + aₙ)/2, aₙ = a₁qⁿ⁻¹, Sₙ = a₁(qⁿ − 1)/(q − 1)), ellenőrzés-sor a számolások végén.

## 3. Altémák
### 9.1 A sorozat fogalma és megadása
- Fejtörő: 1, 1, 2, 3, 5, 8, … mi a következő tag, és hogyan képződik? (13; minden tag az előző kettő összege – rekurzív megadás)
- Tananyag: a sorozat mint függvény (ℕ⁺ → ℝ), megadás képlettel, rekurzióval, szöveggel; tagok kiszámítása; grafikon (pontok, nem görbe – a közös `grafikon.js`-szel pontokként); monoton, korlátos (szemléletesen).
- Emelt tananyag: monotonitás és korlátosság bizonyítása (aₙ₊₁ − aₙ előjele, hányados), rekurzív sorozat explicit alakja, teljes indukció sorozatra (visszautalás az 1.4 E-re), sorozat mint egyenlőtlenség-feladat (hányadik tagtól nagyobb?).

### 9.2 Számtani sorozat
- Fejtörő: mennyi 1 + 2 + 3 + … + 100? (5050 – a kis Gauss párosítása; a válasz az összegképlet diáján)
- Tananyag: definíció, d, n-edik tag képlete, két tagból a₁ és d, összegképlet (levezetés párosítással), hányadik tag adott értékű, szöveges feladatok (ülések sorai, edzésterv), tipikus hiba (n − 1).
- Emelt tananyag: a számtani közép tulajdonság, összeg n-re megoldva (másodfokú egyenlet), számtani sorozat és oszthatóság, paraméteres feladat, Sₙ mint n másodfokú függvénye.

### 9.3 Mértani sorozat
- Fejtörő: a sakktábla első mezőjére 1 búzaszem, minden következőre kétszer annyi. Hány szem van összesen? (2⁶⁴ − 1 ≈ 1,8 · 10¹⁹ – több, mint a Föld évszázadok alatti termése)
- Tananyag: definíció, q, n-edik tag, két tagból a₁ és q (két eset q-ra!), összegképlet, hányadik tag (logaritmussal – visszautalás a 4.3-ra), szöveges feladatok (felére csökkenő, növekvő), negatív q.
- Emelt tananyag: a mértani közép tulajdonság, összegképlet levezetése, összeg n-re megoldva logaritmussal, mértani sorozat egyenletrendszerrel, exponenciális folyamat mint mértani sorozat.

### 9.4 Számtani és mértani sorozat együtt
- Fejtörő: három szám számtani sorozatot alkot, az összegük 15. Ha az elsőhöz 1-et, a másodikhoz 1-et, a harmadikhoz 4-et adunk, mértani sorozatot kapunk. Melyik ez a három szám? (2, 5, 8 → 3, 6, 12; vagy 11, 5, −1 → 12, 6, 3)
- Tananyag: a két sorozat összevetése (táblázat: definíció, n-edik tag, összeg, közép), felismerés szövegből, egyszerű vegyes feladatok, „melyik nő gyorsabban” (lineáris vs. exponenciális növekedés).
- Emelt tananyag: a klasszikus vegyes feladattípusok (három szám, közös tagok, a sorozatok tagjai mint egy másik sorozat tagjai), egyenletrendszerrel.

### 9.5 Sorozat határértéke, végtelen mértani sor (csak emelt)
- Fejtörő: Zénón paradoxona: ha előbb az út felét teszed meg, aztán a maradék felét, és így tovább, odaérsz-e? (1/2 + 1/4 + 1/8 + … = 1)
- Emelt tananyag: határérték szemléletesen és definícióval (küszöbindex), nevezetes határértékek (1/n, qⁿ), műveletek határértékekkel, végtelen mértani sor összege (|q| < 1), szakaszos tizedestört törtté (visszautalás a 3.3-ra), geometriai alkalmazás (egymásba írt négyzetek területösszege).

## 4. Mappák és nevek
```
oktato_videok/erettsegi/09_sorozatok/
  01_sorozat_fogalma/  02_szamtani_sorozat/  03_mertani_sorozat/  04_vegyes_sorozatok/   (tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/)
  05_vegtelen_mertani_sor/   (emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_9_N_<nev>`, `…_feladatmegoldas`, `erettsegi_9_N_emelt_<nev>`, `…_feladatmegoldas` (nevek a mappanév szám nélkül). Kurzus: `'Érettségi · 9. Sorozatok'`, emelt: `'Érettségi · Emelt szint · 9. Sorozatok'`. Weboldal-kulcsok: `e-sorozat-fogalma`, `e-szamtani-sorozat`, `e-mertani-sorozat`, `e-vegyes-sorozatok`, `e-vegtelen-mertani-sor`.

## 5. Feladatválasztás
A feladattérkép szerint; a sok feladatú 9.2 és 9.3 feladatmegoldójába a legjellemzőbb 7–9, a többi „további gyakorlásra”. Ami más videóban már szerepel (grep: pl. a 6.3 2026. okt. 17. c), a 4.1 E 2023. máj. 4. b), a 7.4 pénzügyi feladatai), arra csak visszautalás.

## 7. Sorrend
1. ☑ Terv (2026-12-23). 2. ☑ 9.1–9.5: 18 videó (2026-12-23). 3. ☐ Hangfelvétel.

## 9. Feladattáblázatok (az agentek töltik ki)

### 9.1 A sorozat fogalma, megadási módjai

Saját ábrák: `01_sorozat_fogalma/abrak91.js` – `szalag` (a tagok dobozokban, sorszámmal, ívelt nyilakkal a képzési szabály), `pontsor` (a sorozat grafikonja pontokként a közös `08_fuggvenyek/grafikon.js`-szel; vízszintes korlát-vonal és sáv), `harom` (három kis pontgrafikon egymás mellett).

**Tananyag** (`tananyag/`, 17 dia, kb. 13–14 perc)
Fejtörő: 1, 1, 2, 3, 5, 8, … → 13 (Fibonacci, a 10. dián).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Mi a sorozat? (négyzetszámok szalagja, függvény ℕ⁺ → ℝ) · 4. Sorszám és tag ((−1)ⁿ, értékkészlet {−1; 1}) · 5. Grafikon: különálló pontok (aₙ = 3n − 1, összekötni tilos) · 6. Explicit képlet (2n² − 5: a₁, a₄, a₁₀₀ = 19 995) · 7. Tagja-e? (4n − 7: 125 a 33. tag, 100 nem; n² − 7n + 10 = −2 kétszer) · 8. Rekurzió (a₁ = 3, aₙ₊₁ = 2aₙ − 1) · 9. Figyelj az indexre (aₙ₊₁ = aₙ + 2n) · 10. A fejtörő: Fibonacci, két kezdőtag · 11. Képlet az első tagokból (táblázat, n/(3n − 1)) · 12. Növekvő, csökkenő, nem monoton (három kis grafikon, aₙ₊₁ − aₙ = 3) · 13. Nem elég az első három tag (n² − 6n + 10), állandó sorozat · 14. Korlátos sorozat (6/n, sáv) · 15. Tag az összegből (Sₙ = n² + 2n) · 16. Most te jössz! (n² − 3n: a₅ = 10, a 40 a 8. tag; bₙ₊₁ = bₙ² − 1: b₄ = 63) · 17. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 18 dia, kb. 13 perc)
Fejtörő: 1, 11, 21, 1211, 111221, … → 312211 („mondd, amit látsz”, az 5. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. okt. I. rész 10. | 2 | a₁ = 5, minden tag az előző (−2)-szeresénél 1-gyel nagyobb; a₂, a₃ | −9; 19 |
| 2 | Gyakorló | – | aₙ = 3n² − 2n: első három tag és a₁₀ | 1, 8, 21; 280 |
| 3 | Gyakorló | – | aₙ = 5n + 3: tagja-e a 2026, a 2028? | 2026 nem; 2028 a 405. tag |
| 4 | Gyakorló | – | képlet az első tagokból: 3, 6, 11, 18, 27; 1/3, −2/5, 3/7, −4/9 | n² + 2, a₁₀ = 102; (−1)ⁿ⁺¹·n/(2n + 1), b₁₀ = −10/21 |
| 5 | Gyakorló | – | halak a tóban: h₁ = 200, hₙ₊₁ = 1,5hₙ − 60 | 240, 300, 390; az 5. év elején (525) |
| 6 | Gyakorló | – | monotonitás: 7 − 2n, (−1)ⁿ/n, n² − 4n, n/(n + 1) | csökkenő; nem; nem; növekvő |
| 7 | Gyakorló | – | Sₙ = 3n² − n: a₁, a₂, a₁₀, aₙ | 2, 8, 56; 6n − 4 |
| 8 | Gyakorló | – | a₁ = 2, a₂ = 5, aₙ₊₂ = aₙ₊₁ − aₙ: a₁₀₀ | −2 (6 tagonként ismétlődik) |
| 🏠 | Gyakorló | – | aₙ = n² − 10n + 30: legkisebb tag; tagja-e a 14 | a₅ = 5; a 2. és a 8. tag |

Csak visszautalás: 2021. okt. 9. (periodikus munkarend) – a 3.1 feladatmegoldóban már szerepel.

**Emelt tananyag** (`emelt_tananyag/`, 16 dia, kb. 13–14 perc)
Fejtörő: Hanoi tornyai, 10 korong → Tₙ₊₁ = 2Tₙ + 1, Tₙ = 2ⁿ − 1, T₁₀ = 1023 (a 11. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Különbségpróba ((3n − 2)/(n + 2): különbség 8/((n + 2)(n + 3))) · 4. Hányadospróba (2ⁿ/n!, csapda: −2ⁿ) · 5. Korlátos sorozat (definíció, |aₙ| ≤ M, monoton → egyik korlát az első tag) · 6. Tört szétbontása (3 − 8/(n + 2): 1/3 ≤ aₙ < 3) · 7. Monoton és korlátos: két külön dolog (tétel → 9.5) · 8. Rekurzív sorozat: a fixpont (a₁ = 1, aₙ₊₁ = aₙ/2 + 2, L = 4) · 9. Bizonyítás teljes indukcióval (dominó, aₙ < 4, majd monotonitás) · 10. Zárt alak segédsorozattal (aₙ = 4 − 3·(1/2)ⁿ⁻¹) · 11. A fejtörő: Hanoi tornyai · 12. Most te jössz! (a₁ = 1, aₙ₊₁ = 3aₙ + 2 → 2·3ⁿ⁻¹ − 1) · 13. Legnagyobb tag (n·0,8ⁿ: a₄ = a₅ = 1,6384) · 14. Hányadik tagtól? ((5n − 2)/(n + 3) > 4,9 a 168. tagtól) · 15. Vigyázz az első tagra! (Sₙ = n² + 1: a₁ = 2, aₙ = 2n − 1, n ≥ 2) · 16. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 18 dia, kb. 13 perc)
Fejtörő: legfeljebb hány részre osztja a síkot 10 egyenes? Rₙ₊₁ = Rₙ + (n + 1) → 56 (az 1. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2025. máj. emelt 3. a) | 5 | aₙ = aₙ₋₁ + n; a négyszög szögei a₁ … a₄ | 86°, 88°, 91°, 95° |
| 2 | 2026. okt. emelt 7. b) | 2 | dₙ ∈ (K ∩ M) \ H | pl. dₙ = 1 + 1/n |
| 3 | 2024. máj. emelt 5. b) | 3 | (n + 4)/n szigorúan monoton csökkenő | 1 + 4/n (és különbséggel: −4/(n(n + 1)) < 0) |
| 4 | 2022. okt. emelt 4. c) | 5 | (2 + 2πn)/n: monoton, korlátos, határérték | szig. csökkenő, 2π < aₙ ≤ 2 + 2π, határérték 2π |
| 5 | Gyakorló | – | n/(n² + 20) legnagyobb tagja | a₄ = a₅ = 1/9 |
| 6 | Gyakorló | – | a₁ = 0, aₙ₊₁ = √(aₙ + 6): 0 ≤ aₙ < 3 indukcióval, szig. növekvő | fixpont 3; (3 − aₙ)(2 + aₙ) > 0 |
| 7 | Gyakorló | – | gyógyszer: a₁ = 100, aₙ₊₁ = 0,6aₙ + 100; mikor > 240 mg? | aₙ = 250 − 150·0,6ⁿ⁻¹; a 7. bevétel után (243,0 mg) |
| 🏠 | Gyakorló | – | a₁ = 1, aₙ₊₁ = aₙ/(1 + aₙ): sejtés és indukció | aₙ = 1/n |

Más altémának hagyva (9.5, határérték): 2020. okt. emelt 6. c) (7 p, logisztikus modell: korlátos, monoton, határérték L), 2026. okt. emelt 7. a) (6 p, sorozatok elhelyezése a H, K, M halmazábrán).
Már más videóban: 2020. okt. emelt 6. a), b) (4.1 E, 4.3 E), 2024. okt. emelt 9. c) (4.1 E).
Fel nem használt hivatalos feladat „további gyakorlásra”: nincs (a feladattérkép 9 találatából 5 itt, 2 a 9.5-nek, 2 már máshol).

### 9.2 Számtani sorozat

Közös saját ábrák: `abrak92.js` (a sorozat „szalagja” ívelt +d nyilakkal, Gauss kétsoros párosítása, oszlopok + fejjel lefelé fordított másolat). Az emelt tananyag grafikonjai a közös `08_fuggvenyek/grafikon.js`-szel.

#### Tananyag (`tananyag/`, 17 dia, kb. 12 perc)
Fejtörő: 1 + 2 + … + 100 = 5050 (a válasz a 9. dián, animált párosítással).
2. Hol jön elő az érettségin? · 3. Mi a számtani sorozat? (szalag 3, 7, 11, 15, 19; d előjele) · 4. Számtani sorozat-e? (ellenpéldák, aₙ₊₁ − aₙ általánosan) · 5. Az n-edik tag képlete (kerítésoszlop, a₁₀ = 39) · 6. Két tagból az egész sorozat (a₄ = 10, a₉ = 25 → d = 3, a₁ = 1; aₙ = aₖ + (n − k)d) · 7. Számtani közép (7, ?, 19 → 13; a − d, a, a + d) · 8. Most te jössz! 1. (a₁₅ = 102; d = 4, a₁ = 7) · 9. A fejtörő: Gauss (5050) · 10. Az összegképlet (oszlopok, S₅ = 40, a két alak) · 11. Melyik képlet, és hány tag? (S₁₀ = 155 kétféleképpen, átlag-ellenőrzés, 16 tag) · 12. Ha az n az ismeretlen (99 a 25. tag, a 100 nem tag; S = 192 → n = 12) · 13. Székek a nézőtéren (a₂₄ = 64, S₂₄ = 984) · 14. Edzésterv (15. nap; 16. nap, S₁₅ = 97,5, S₁₆ = 108) · 15. Tipikus hibák · 16. Most te jössz! 2. (a₁ = 7, d = 4: a 99 a 24. tag; S = 525 → n = 15) · 17. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 20 dia, kb. 11 perc)
Fejtörő: a toronyóra egy nap alatt 2 · (1 + … + 12) = 156-ot üt (a 18. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. okt. I. 4. | 2 | a₁ = 6, a₇ = 36, a₄ = ? | 21 |
| 2 | 2024. máj. I. 6. | 4 | a₈ − a₄ = 6, a₆ = 6, S₆ = ? | d = 1,5, a₁ = −1,5, S₆ = 13,5 |
| 3 | 2022. okt. II. 16. c) | 5 | színház, a₆ = 26, a₁₀ = 34, 15 sor | 450 szék |
| 4 | 2025. máj. II. 16. b) | 6 | játék, a₄ = 630, a₇ = 990, S₁₂ | 11 160 pont |
| 5 | 2020. máj. II. 17. a) | 5 | faültetés, S₃₀ = 3000, d = 2 | a₁ = 71, a₃₀ = 129 |
| 6 | 2022. máj. II. 16. d) | 5 | autóeladás, a₁ = 65, S₁₂ = 1110 | d = 5 |
| 7 | 2023. máj. II. 17. d) | 7 | szőlő, a₁ = 120, aₙ = 240, Sₙ = 7380, S₂₀ | n = 41, d = 3, S₂₀ = 2970 |
| 8 | 2026. máj. II. 18. c), d) | 4 + 3 | repülőtér, 19,6 + 0,9n ≥ 30; S₁₆ | a 12. évben (2037); 421,6 millió |
| 🏠 | Gyakorló feladat | – | S₁₀ = 145, a₁₀ = 28 | a₁ = 1, d = 3 |

Összesen 41 pont.

#### Emelt tananyag (`emelt_tananyag/`, 15 dia, kb. 11 perc)
Fejtörő: egy derékszögű háromszög oldalai számtani sorozatot alkotnak → 3 : 4 : 5 (a 7. dián).
2. Mit kérnek emelt szinten? · 3. A számtani sorozat egy lineáris függvény (aₙ = pn + q, pontok egy egyenesen) · 4. Az n-edik tag képlete teljes indukcióval · 5. Az összegképlet kétszeri felírással · 6. Számtani közép: akkor és csak akkor (x + 1, x², 3x + 5 → x = 3 vagy −1) · 7. Háromszögek (a középső szög 60°; 3 : 4 : 5 – a fejtörő) · 8. Sₙ = An² + Bn, megfordítás, aₙ = Sₙ − Sₙ₋₁ · 9. Tag az összegekből (Sₙ = 2n² − 7n → aₙ = 4n − 9; konstans taggal nem számtani) · 10. A legnagyobb összeg (a₁ = 29, d = −4: S₈ = 120, parabolagrafikon; ha egy tag 0, két maximumhely) · 11. Ha az összegből kell az n (a₁ = −10, d = 3, Sₙ = 78 → n = 12; a₁ = 20, d = −2, Sₙ = 110 → n = 10 vagy 11) · 12. Adott tulajdonságú számok összege (3-mal osztható kétjegyűek: 1665; nem oszthatók: 3240; 5k + 2: 990) · 13. Egyenlet gyökei számtani sorozatban (x² − 12x + c, x₁, x₂, 15 → c = 27) · 14. Most te jössz! (Sₙ = 5n − n²: a₁ = 4, d = −2; max: n = 2 és 3, Sₙ = 6) · 15. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 15 dia, kb. 10 perc)
Fejtörő: a 2026 egymást követő pozitív egészek összegeként: 505 + 506 + 507 + 508 (és csak így; a 14. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. máj. emelt 5. a) | 3 | d = 6, három szomszédos tag szórása | 2√6 (bizonyítás) |
| 2 | 2020. máj. emelt 1. a) | 5 | a₁ + a₃ = 26, a₂ + a₄ = 130, a₅ = ? | 169 |
| 3 | 2023. máj. emelt 4. a) | 5 | a₂₀ = 108, S₂₀ = 1115 | a₁ = 3,5, d = 5,5 |
| 4 | 2024. máj. emelt 6. a) | 5 | felülések, d = 5, S₁₄ = 1001 | 39 és 104 |
| 5 | 2022. máj. emelt 2. a) | 5 | a₁ = 5, d = 3, Sₙ = 4900 | n = 56 |
| 6 | 2021. okt. emelt 5. c) | 8 | d = 0,25, Sₙ = 100, S₂ₙ = 300 | n = 20 (c₁ = 2,625) |
| 7 | 2026. okt. emelt 8. b) | 8 | szabályos háromszög m, r, R, T számtani sorozatban | a = 8/3 cm |
| 🏠 | Gyakorló feladat | – | S₇ = 98, S₁₄ = 392 | a₁ = 2, d = 4 |

Összesen 39 pont.

#### Már más videóban szerepel (csak visszautalás)
- 2026. okt. közép 17. c) (videóblog, 500 ezer megtekintés) – 6.3 FM
- 2021. okt. közép 17. a) – 7.2 FM
- 2026. máj. emelt 5. b) (|Sₙ| = n) – 6.5 E FM

#### Más altémának hagyva
- 2021. máj. közép 17. b) (Balaton-átúszás: számtani és mértani edzésterv) – 9.4
- 2026. okt. emelt 8. a) (számtani → mértani, három tag) – 9.4
- 2020. máj. emelt 1. b), 2022. máj. emelt 2. b), 2023. máj. emelt 4. b) (a mértani párok) – 9.3

#### További gyakorlásra (fel nem használt hivatalos feladatok)
- 2020. okt. közép I. 2. (Anna futókörei, 2 pont) – 5 + 6 + 7 + 8 + 9 = 35 kör, 7000 m
- 2020. okt. közép II. 13. b) (5 pont) – a₁₀ = 18, a₃₀ = 48 → d = 1,5, a₁ = 4,5
- 2021. máj. közép I. 1. (2 pont) – a₂ = 8, a₄ = 18 → a₁ = 3
- 2023. okt. közép II. 16. b) (zsebpénz, 4 pont) – 12 · 1000 · (1 + … + 12) = 936 000 Ft
- 2024. máj. közép II. 18. b) (hatótáv, lineáris modell, 6 pont) – d = 27,5 km/év, a 2044. évben
- 2026. okt. közép II. 17. a) (követők, lineáris modell, 5 pont) – 0,09 millió/hó, 2027 szeptemberében

### 9.3 Mértani sorozat

Feladattérkép-kulcs: `e-mertani-sorozat`. Közös ábrák: `abrak93.js` (szalag, sakktábla, pattogó labda, téglalapok a 3⁻ˣ alatt).
Pénzügyi szövegkörnyezet: a 7.3 és a 7.4 videói dolgozzák fel (kamatos kamat, gyűjtőjáradék, törlesztés), itt csak visszautalás.
A végtelen mértani sor a 9.5-é: itt csak egy-egy mondatos előremutatás (tananyag 15., emelt FM 5. és 3. feladat).

#### Tananyag – `tananyag/` (`erettsegi_9_3_mertani_sorozat`, 15 dia, kb. 13 perc)
Bevezető (kb. 40 mp): köszönés → fejtörő: a sakktábla és a búzaszemek (1 + 2 + 4 + … 64 mezőn) → témalista → kezdjük.
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Mi a mértani sorozat? (szalag: 3, 6, 12, 24, 48) · 4. A hányados és a sorozat viselkedése (q = 2, 1/2, −2 grafikonon) · 5. Az n-edik tag képlete (a₁₀ = 3·2⁹ = 1536) · 6. Két tagból az első tag és a hányados (a₃ = 12, a₆ = 96 → q = 2, a₁ = 3) · 7. Vigyázz: két hányados is lehet! (a₂ = 5, a₄ = 45 → q = ±3, a₁ = ±5/3) · 8. Az első n tag összege (S₈ = 765) · 9. A fejtörő: a sakktábla (2⁶⁴ − 1 ≈ 1,8·10¹⁹ szem) · 10. Felére csökkenő sorozat: a teniszverseny (64 játékos, 63 mérkőzés) · 11. Százalékos növekedés: a könyvtár (200 könyv, +5%: a₁₂ ≈ 342, S₁₂ ≈ 3183) · 12. Hányadik tag? – logaritmussal (5·3ⁿ⁻¹ > 10⁶ → n = 13) · 13. Most te jössz! (a₆ = −128, S₆ = −84; q = ±2, a₁ = 5) · 14. Tipikus hibák · 15. Mit vigyél magaddal? (előremutatás a 9.5-re)

#### Feladatmegoldás – `feladatmegoldas/` (`erettsegi_9_3_mertani_sorozat_feladatmegoldas`, 18 dia, kb. 11 perc)
Fejtörő: a felmenőid (2 + 4 + … 30 nemzedéken: S₃₀ = 2 147 483 646 – több, mint ahány ember akkor élt).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. május, 11. | 2 | a₁ = 1/2, a₂ = 3 – a harmadik tag | q = 6, a₃ = 18 |
| 2 | 2020. október, 5. (C állítás) | – | „van olyan mértani sorozat…” igaz/hamis (az A, B állítás a 3.1-ben) | igaz, pl. q = 1,5 |
| 3 | 2026. október, 4. | 3 | a₁ = 8, q = 0,5: a₇ és S₇ | a₇ = 0,125; S₇ = 15,875 |
| 4 | 2022. május, 7. | 4 | a₂ = 1,5, q = 3: a₆ és S₁₀ | a₆ = 121,5; a₁ = 0,5; S₁₀ = 14 762 |
| 5 | 2023. május, 7. | 4 | a₂ = 6, a₃ = 9: S₆ | S₆ = 83,125 |
| 6 | 2023. október, 16. c) | 4 | q = 3, S₉ = 59 046: a₁ és a₉ | a₁ = 6, a₉ = 39 366 |
| 7 | 2024. október, 18. d) | 5 | borászat: összegből az első tag, a₁₀ | a₁ ≈ 79,5; a₁₀ ≈ 123,3 |
| 8 | 2021. október, 17. b) | 9 | a₂ = 24, a₅ = 81: hány tag kisebb 10 000 000-nál (logaritmus) | q = 1,5; a₁ = 16; 33 tag |
| H | 2025. május, 11. (házi kihívás) | 3 | összeg | S₆ = 332,5 |

#### Emelt tananyag – `emelt_tananyag/` (`erettsegi_9_3_emelt_mertani_sorozat`, 15 dia, kb. 11 perc)
Fejtörő: három szám mértani sorozatban, szorzatuk 1000, összegük 35 (szimmetrikus felírás b/q, b, bq → 5, 10, 20).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Az n-edik tag képlete teljes indukcióval · 4. Az összegképlet levezetése (q = 1 külön) · 5. A mértani közép tulajdonság · 6. Mikor alkot három kifejezés mértani sorozatot? (x − 4, x + 2, 3x + 6 → x = 7; x = −2 hamis gyök) · 7. A fejtörő: szimmetrikus felírás · 8. Két feltétel osztással (a₂ − a₁ = 6, a₄ − a₃ = 54 → q = 3, a₁ = 3 vagy q = −3, a₁ = −1,5) · 9. Hány tagot kell összeadni? (5, 10, 20, … összeg > 10⁷ → n = 21) · 10. Mikor nő, mikor csökken? (monotonitás táblázat) · 11. Exponenciális folyamat mint mértani sorozat (napelem 1200, +15% → 2036) · 12. Mértani sorozat paraméterrel (2 + 2q + 2q² < 14 → −3 < q < 2, q ≠ 0) · 13. Most te jössz! (a₂a₆ = 36, a₃ + a₅ = 20 → a₄ = 6; q = 3, a₁ = 2/9 vagy q = 1/3, a₁ = 162) · 14. Tipikus hibák emelt szinten · 15. Mit vigyél magaddal?

#### Emelt feladatmegoldás – `emelt_feladatmegoldas/` (`erettsegi_9_3_emelt_mertani_sorozat_feladatmegoldas`, 21 dia, kb. 13 perc)
Fejtörő: lehet-e egy derékszögű háromszög három oldala egy mértani sorozat három egymást követő tagja? (Igen: q² = (1 + √5)/2, q ≈ 1,272.)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. május, emelt 1. b) | 6 | b₁ + b₃ = 26, b₂ + b₄ = 130 → b₅ | q = 5, b₁ = 1, b₅ = 625 |
| 2 | 2022. május, emelt 2. b) | 8 | a + aq = 6, aq² + aq³ = 96 → a, q | a = 6/5, q = 4 vagy a = −2, q = −4 |
| 3 | 2020. október, emelt 4. a) | 4 | pingponglabda, 84%: út az 1. és a 15. érkezés között | S₁₄ ≈ 9,59 m |
| 4 | 2024. október, emelt 9. a), b) | 6 + 4 | aₙ = 2·(−1/2)ⁿ: legkisebb n, amelyre \|aₙ\| < 10⁻⁷; S₁₀ | n = 25; S₁₀ = −341/512 |
| 5 | Gyakorló feladat | – | a₁ = 2, q = 0,8: hány tag összege > 9,9 | 21 tag (S₂₀ ≈ 9,885; S₂₁ ≈ 9,908) |
| 6 | 2022. október, emelt 7. c) | 8 | téglalapok a 3⁻ˣ alatt: n = 12, az első n terület összege | S₁₂ = ½(1 − 3⁻¹²) ≈ 0,5 |
| 7 | Gyakorló feladat | – | bizonyítás: a, b, c mértani → (a + b + c)(a − b + c) = a² + b² + c² | b² = ac felhasználásával |
| H | Gyakorló feladat (házi kihívás) | – | Sₙ, S₂ₙ − Sₙ, S₃ₙ − S₂ₙ mértani sorozat (q ≠ 1) | hányados qⁿ |

#### További gyakorlásra (a feladattérkép `e-mertani-sorozat` feladatai, más videóban már szerepelnek – a videók csak visszautalnak rájuk)
- 2024. október, 11. (3 p) – 4.1 feladatmegoldó
- 2024. május, 18. c) (7 p) és 2026. október, 17. b) (6 p) – 6.6 feladatmegoldó
- 2022. október, 15. a) (9 p, kamatos kamat) – 7.4 feladatmegoldó; 2023. október, 16. d) – 7.3 feladatmegoldó
- 2023. május, emelt 4. b) (7 p) és 2024. október, emelt 9. c) – 4.1 emelt feladatmegoldó
- 2020. október, emelt 4. b) – 3.1 emelt feladatmegoldó; 2020. október, 5. A, B állítás – 3.1

#### Más altémának hagyva
- 2021. május, 17. b) (8 p, számtani és mértani egyszerre) – 9.4
- A feladattérképen `e-vegtelen-mertani-sor` címkéjű feladatok (2020. okt. e 6. c), 2021. okt. e 5. b), 2022. okt. e 4. c), 2023. okt. e 7. c), 2024. máj. e 5. a), 2026. okt. e 7.) – 9.5
- A 2020. máj. e 1. a) és a 2022. máj. e 2. a) számtani része – 9.2 E

### 9.4 Számtani és mértani sorozat együtt

Saját ábrák: `04_vegyes_sorozatok/abrak94.js` (`kettos`: két sor szalag – eredeti és módosított tagok, ívekkel és módosító nyilakkal; `lanc`: négy szám, kapcsokkal; `kiemelt`: egy számtani sorozat kiemelt tagjai lépésszámokkal és ·q ívekkel). A tananyag 13. diája a `08_fuggvenyek/grafikon.js` pontjaival dolgozik.

**Tananyag** (`tananyag/`, 16 dia, kb. 11 perc). Fejtörő: három szám (összeg 15, +1, +1, +4) → 2, 5, 8 vagy 11, 5, −1 (9. dia).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. A két sorozat egymás mellett (táblázat) · 4. A közép-tulajdonság (2b = a + c, b² = ac, nincs 0) · 5. Melyik sorozat? (ítéletes sorok) · 6. Egyszerre számtani és mértani: csak az állandó · 7. Ügyes jelölés (a − d, a, a + d; a, aq, aq²; b/q, b, bq) · 8. Számtaniból mértani (összeg 18, harmadik + 8 → 2, 6, 10 / 18, 6, −6) · 9. A fejtörő · 10. Mértaniból számtani („+aq mindkét oldalhoz”, összeg 21 → 3, 6, 12 / 12, 6, 3) · 11. Ne ossz d-vel! (a₁ = 4; a₁, a₂, a₅ → d = 0 vagy 8) · 12. Négy szám lánca (0, 6, 12, 24; jelölés b(2 − q), b, bq, bq²) · 13. Melyik nő gyorsabban? (két videócsatorna: 200 + 100/hét vs. 20 · 2ⁿ⁻¹; 7. héten előzi) · 14. Most te jössz! (összeg 30, harmadik + 5 → 5, 10, 15 / 20, 10, 0) · 15. Tipikus hibák · 16. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 19 dia, kb. 12 perc). Fejtörő: egy háromszög szögei számtani sorozatban – melyik szög biztos? (60°, a 4. feladatnál)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló feladat | – | 5, x, 20 a) számtani, b) mértani | a) 12,5; b) 10 vagy −10 |
| 2 | Gyakorló feladat | – | számtani, összeg 75, középső − 5 → mértani | 10, 25, 40 vagy 40, 25, 10 |
| 3 | Gyakorló feladat | – | mértani, szorzat 512, középső + 2 → számtani | 4, 8, 16 vagy 16, 8, 4 |
| 4 | Gyakorló feladat | – | háromszög szögei növekvő számtani, legkisebb + 10° → mértani | 30°, 60°, 90° |
| 5 | Gyakorló feladat | – | téglatest élei mértani, V = 64 cm³, leghosszabb − 2 → számtani | 2, 4, 8 cm; A = 112 cm² |
| 6 | Gyakorló feladat | – | négy szám: első három számtani, utolsó három mértani; szélsők 14, középsők 12 | 12, 8, 4, 2 vagy 1,5; 4,5; 7,5; 12,5 |
| 7 | 2021. május, II. B rész, 17. b) | 8 | úszóedzés 21 nap, 200 m → 5200 m, számtani vs. mértani összeg | 56 700 m; ≈ 33 500 m (q ≈ 1,177) |
| 8 | Gyakorló feladat | – | Dóra 10 km + 2 km/hét, Bence 6 km · 1,2/hét: a) melyik héten több, b) összesen mikor több | a) 10. hét; b) 13. hét végére |
| 🏠 | Gyakorló feladat | – | négy szám: első három mértani, utolsó három számtani; szélsők 21, középsők 18 | 3, 6, 12, 18 vagy 18,75; 11,25; 6,75; 2,25 |

**Emelt tananyag** (`emelt_tananyag/`, 14 dia, kb. 10 perc). Fejtörő: nem állandó számtani sorozat a₁, a₃, a₇ tagja mértani – q = ? (2, a villámképlettel, 5. dia)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. A két alapeszköz + q = (z − y)/(y − x) · 4. Kiemelt tagok (a₁, a₃, a₇: 2d(2d − a₁) = 0) · 5. A villámképlet q = (m − k)/(k − r), a fejtörő · 6. Kidolgozott példa (S₅ = 45; a₁, a₃, a₉ → a₁ = 3, d = 3) · 7. a₁, a₃, a₅: csak az állandó · 8. Egy számtani és egy mértani sorozat (a₁ = b₁ = 2, a₂ = b₂, S₃ különbség 2 → d = 2, q = 2; q = 1 külön) · 9. Paraméter, Viète (x² − 10x + c; x₁, x₂, 32 mértani → c = 16) · 10. Logaritmus híd (tétel, visszafelé is) · 11. Összeg helyett a középső tag (Σlog₂ aᵢ = 21, a₆ = 32a₁ → a₁ = 1, q = 2; páratlan sok tag szimmetriája) · 12. Most te jössz! (a₂, a₄, a₈ mértani, a₁ + a₂ + a₃ = 24 → a₁ = 4, d = 4) · 13. Tipikus hibák emelt szinten · 14. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 16 dia, kb. 10 perc). Fejtörő: 3, ?, ?, 25 (= 1. feladat)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2025. május, emelt I. rész, 1. b) | 7 | négy szám: 3, ?, ?, 25; első három számtani, utolsó három mértani | 9 és 15, vagy 0,25 és −2,5 |
| 2 | 2026. október, emelt II. rész, 8. a) | 8 | számtani, összeg 39; −1, −1, +1 → mértani | 9, 13, 17 vagy 19, 13, 7 |
| 3 | Gyakorló feladat | – | nem állandó számtani: a₁, a₂, a₅ mértani, összegük 26; S₂₀; 2 · 3ⁿ⁻¹ > Sₙ | a₁ = 2, d = 4; 800; n = 4 |
| 4 | Gyakorló feladat | – | bₙ = log₃ aₙ számtani; Σb₁…b₉ = 27, a₃ + a₄ = 12; a₁ · … · a₉ | a₁ = 1/3, q = 3 (q = −3/4 kiesik); 3²⁷ |
| 5 | Gyakorló feladat | – | a₁ = b₁ = 3, a₂ = b₂, b₃ − a₃ = 12 | d = 6, q = 3 vagy d = −6, q = −1 |
| 6 | Gyakorló feladat | – | p − 2, p + 1, 3p + 3 a) mértani, b) számtani | a) p = 3,5 (p = −1 hamis gyök); b) p = 0,5 |
| 🏠 | Gyakorló feladat | – | nem állandó számtani: a₂, a₅, a₁₄ mértani, S₁₀ = 100 | a₁ = 1, d = 2 (3, 9, 27) |

Visszautalások: 2021. máj. 17. a), c) (más témakör); 2025. máj. e1. a) → 6.2 E FM; 2026. okt. e8. b) → 9.2 E FM; kamatos kamat (lineáris vs. exponenciális) → 7.3.

**További gyakorlásra:** a feladattérkép szerint a 9.4-hez csak ez a három hivatalos feladat tartozik, mind felhasználva.

**Más altémának hagyva:** – (a tisztán számtani / mértani feladatok a 9.2-nél és a 9.3-nál).

### 9.5 Sorozat határértéke, végtelen mértani sor (csak emelt)

Saját ábrák: `abrak95.js` (Zénón-szakaszfelezés, egymásba írt négyzetek és szabályos háromszögek, pattogó labda); a pontgrafikonok a 9.1 `abrak91.js`-éből (`pontsor`, `harom`), a Venn-ábra az `engine/halmazabra.js`-ből (kicsinyítve, két hasábban).

#### Emelt tananyag (`emelt_tananyag/`, 16 dia, kb. 13 perc)
Fejtörő: Zénón – Akhilleusz az út felét, aztán a maradék felét… futja: 1/2 + 1/4 + … = 1 (a 8. dián, animált szakaszfelezéssel; mellette a teknős-változat: 1 + 1/2 + … = 2 km).
2. Mit kérnek emelt szinten? · 3. Hová tart a sorozat? (1/n → 0, (−1)ⁿ nincs, n² → ∞; konvergens, divergens) · 4. A pontos definíció: ε és a küszöbindex ((2n + 1)/n → 2; ε-sáv a grafikonon; ε = 0,01 → n₀ = 100) · 5. Nevezetes határértékek (c, 1/nᵏ, qⁿ öt esete három kis grafikonnal; műveletek; ∞/∞ határozatlan) · 6. Törtes sorozat ((3n² − 5n)/(2n² + 7) → 3/2; fokszám-szabály) · 7. Hatványos és gyökös sorozat ((4ⁿ − 3ⁿ)/(4ⁿ⁺¹ + 2ⁿ) → 1/4; √(n² + 4n) − n → 2) · 8. A fejtörő: Akhilleusz (Sₙ = 1 − 1/2ⁿ → 1) · 9. Az összegképlet (S = a₁/(1 − q), csak |q| < 1; 1 + 2 + 4 + … ≠ −1) · 10. Konvergens-e? (18 + 6 + … = 27; 8 − 12 + … divergens; 10 − 4 + … = 50/7) · 11. Szakaszos tizedes tört (0,(81) = 9/11; 0,3(6) = 11/30; 0,(9) = 1 visszautalás a 3.3-ra) · 12. Egymásba írt négyzetek (a = 6: K = 24(2 + √2) ≈ 81,94 cm, T = 72 cm²; λ és λ²) · 13. A pattogó labda (5 m, 60%: 20 m) · 14. Egyenlet végtelen mértani sorral (1 + 2x + 4x² + … = 2,5 → x = 0,3) · 15. Most te jössz! (0,(54) = 6/11; 20 − 10 + … = 40/3; −5 < x < 1) · 16. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 21 dia, kb. 13 perc)
Fejtörő: végtelen torta három testvérnek: 1/4 + 1/16 + … = 1/3 (a 6. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. máj. emelt 5. a) | 3 | aₙ = (n + 4)/n határértéke | 1 (két úton: szétbontás, ε-definíció) |
| 2 | 2023. okt. emelt 7. c) | 3 | aₙ = 30/(1 + 59 · 0,905ⁿ) határértéke | 30 |
| 3 | 2021. okt. emelt 5. b) | 4 | aₙ = (n+1 alatt 2), bₙ = aₙ₊₁/aₙ határértéke | bₙ = 1 + 2/n → 1 |
| 4 | 2026. okt. emelt 7. a), c) | 6 + 2 | −1/n, 0,4ⁿ, n³ a H, K, M Venn-ábrán; (an + b)/(cn + d) → a/c | aₙ: H ∩ K \ M; bₙ: H ∩ K ∩ M; cₙ: kívül; a/c (c ≠ 0) |
| 5 | 2020. okt. emelt 6. c) | 7 | bₙ = L/(1 + K · 0,75ⁿ) korlátos, szig. növekvő, lim = L | 0 < bₙ < L; nevező csökken → bₙ nő; lim = L |
| 6 | Gyakorló feladat | – | 2,3(18) törtként, végtelen mértani sorral | 51/22 |
| 7 | Gyakorló feladat | – | egymásba írt szabályos háromszögek, a = 10 cm | K = 60 cm, T = 100√3/3 ≈ 57,7 cm², a 4. háromszög < 1 cm² |
| 8 | Gyakorló feladat | – | 2 + 2(x − 1) + 2(x − 1)² + … = x + 2 | x = √2 (x = −√2 hamis gyök, \|q\| > 1) |
| 🏠 | Gyakorló feladat | – | Koch-hópehely területe és kerülete | 8T/5; a kerület végtelen |

Összesen 25 pont.

Már más videóban szerepel (csak visszautalás): 2024. máj. emelt 5. b), 2026. okt. emelt 7. b) – 9.1 E FM; 2023. okt. emelt 7. a) – 8.1 E FM; 2020. okt. emelt 6. a) – 4.1 E FM, 6. b) – 4.3 E FM.

Más altémának hagyva: 2026. okt. emelt 7. d) (valószínűség, a/c < 0,35: 12/81).

További gyakorlásra: a feladattérkép szerinti összes 9.5-ös emelt feladat bekerült; hivatalos végtelen mértani soros feladat a 2020–2026-os lapokon nincs, ezért azok gyakorló feladatok.
