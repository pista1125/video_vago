# Integrálszámítás – emelt szintű feladatok – forgatókönyv

*Érettségi · Emelt szint · 10. Analízis*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 45 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–25. dia)

---

## 01. dia – Személyes bevezető (kamerába)

🎥 Videófájl: **01** (pl. `01.mp4`)  ·  ⏱️ kb. 45 másodperc

**Felvételi tippek:**
- **Fekvő** telefonnal vegyél fel (16:9), szemmagasságban, és nézz a kamerába, ne a kijelzőre.
- **Ülj vagy állj a kép bal oldalára** (kb. a bal kétharmadába). A jobb oldalon jelennek meg a feliratok és az emojik, így nem takarnak ki.
- A fény elölről vagy oldalról jöjjön (pl. ablak felől), ne a hátad mögül.
- Mosolyogj, és beszélj lazán, mintha a tanítványaidhoz szólnál az óra elején. Nem kell szó szerint felmondani.
- A **▸** jelnél itt is tarts egy kb. 1 másodperces szünetet: ilyenkor vált a felirat melletted.
- Az elején és a végén tarts 1–2 másodperc csendet, ott lesz a vágás.

**Szöveg:**

Szia! István vagyok, matematikatanár. Most hét emelt szintű érettségi feladat jön az integrálra, összesen 48 pontért.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! A szinuszgörbe egyetlen púpja, 0 és pí között, belefér egy pí széles, 1 magas téglalapba. A téglalap hányad részét tölti ki? A felét, a kétharmadát, vagy a háromnegyedét?
<sub>🖥️ melletted: 🌊 · a ceruza felírja: ½?  ⅔?  ¾?</sub>

▸ A választ az első feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!
<sub>🖥️ melletted: ⏸️ · a ceruza felírja: Állítsd meg, és oldd meg!</sub>

▸ Lesz szinuszgörbe alatti terület, paraméteres integrál, két görbe közötti terület, területfelező egyenes és valószínűség területtel.
<sub>🖥️ melletted: témalista „✏️ Mai feladatok”: 1. Görbe alatti terület · 2. Paraméteres integrál · 3. Két görbe között · 4. Területfelezés, valószínűség (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Terület a szinuszgörbe alatt

🎙️ Hangfájl: **02**

Az első 2024 októberéből, 4 pontért. Határozd meg a szinusz x grafikonja, az x egyenlő pí per 6 és az x egyenlő 5 pí per 6 egyenesek, valamint az x tengely által közrezárt síkidom területét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 1. feladat ★ (2024. október · emelt, I. rész, 3. b), 4 pont): b) Határozza meg az f: R → R, x ↦ sin x függvény grafikonja, az x = (π)/(6) és az x = (5π)/(6) egyenletű egyenesek, valamint az x tengely által közrezárt korlátos síkidom területét! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az a) rész trigonometrikus egyenlet, az a trigonometria videóiba tartozik. Az ötlet: előbb nézd meg, hogy a két határ között a szinusz pozitív-e. Ha igen, a terület egyetlen integrál.
<sub>🖥️ képernyőn: Ötlet: előjel a határok között?   ha f(x) ≥ 0, akkor   T = ∫baf(x) dx</sub>

---

## 03. dia – 1. megoldás

🎙️ Hangfájl: **03**

A pí per 6 és az 5 pí per 6 között a szinusz pozitív: a görbe végig az x tengely fölött van. A terület tehát a szinusz integrálja a két határ között.
<sub>🖥️ képernyőn: [ábra: a szinuszgörbe, a π/6 és 5π/6 közötti rész alatt zölddel színezve] | [ábra: új rész megjelenik] | T = ∫(5π)/(6)(π)/(6)sin x dx   | sin x &gt; 0</sub>

▸ A szinusz primitív függvénye mínusz koszinusz. Az 5 pí per 6 koszinusza mínusz gyök 3 per 2, a pí per 6-é gyök 3 per 2.
<sub>🖥️ képernyőn: = [−cos x](5π)/(6)(π)/(6)   | primitív függvény | = (√3)/(2) − (−(√3)/(2))   | felső − alsó</sub>

▸ Gyök 3 per 2 plusz gyök 3 per 2: a terület gyök 3, körülbelül 1,73.
<sub>🖥️ képernyőn: = √3 | ✓ T = √3 ≈ 1,73</sub>

▸ A pontozás: az integrál felírása 1, a primitív függvény 1, a behelyettesítés 1, a végeredmény 1 pont.
<sub>🖥️ képernyőn: Pontozás: felírás: 1 + primitív függvény: 1 + behelyettesítés: 1 + √3: 1</sub>

▸ Ellenőrzés: a terület nagyobb, mint egy 2 pí per 3 széles, 0,5 magas téglalapé, ami 1,05, és kisebb, mint egy 1 magasé, ami 2,09.
<sub>🖥️ képernyőn: Ellenőrzés: (2π)/(3) · 0,5 ≈ 1,05 &lt; 1,73 &lt; (2π)/(3) · 1 ≈ 2,09 ✓</sub>

▸ A tipikus hiba: a szinusz integráljának koszinuszt írnak, és mínusz gyök 3 jön ki. Negatív terület nincs!
<sub>🖥️ képernyőn: ∫ sin x dx = −cos x + C, nem cos x: különben −√3 jön ki.</sub>

---

## 04. dia – A videó eleji fejtörő: a szinuszpúp

🎙️ Hangfájl: **04**

És itt a videó eleji kérdés! A szinuszpúp 0 és pí között: a primitív függvény itt is mínusz koszinusz. Pínél ez 1, 0-nál mínusz 1.
<sub>🖥️ képernyőn: [ábra: a szinuszgörbe 0 és π közötti púpja sárgával, körülötte a π × 1-es téglalap] | [ábra: új rész megjelenik] | ∫π0sin x dx = [−cos x]π0   | primitív függvény | = 1 − (−1) = 2   | felső − alsó</sub>

▸ A púp területe pontosan 2. A téglalapé pí, körülbelül 3,14. A hányados 2 per pí, ez 0,64.
<sub>🖥️ képernyőn: (púp)/(téglalap) = (2)/(π) ≈ 0,64</sub>

▸ Tehát a púp a téglalapnak majdnem a kétharmadát tölti ki, egy kicsit kevesebbet.
<sub>🖥️ képernyőn: ✓ a téglalap (2)/(π) ≈ 64%-a: majdnem kétharmad</sub>

▸ Ellenőrzés: az előbbi feladat középső darabja 1,73 volt, ez kisebb a teljes púp 2-es területénél.
<sub>🖥️ képernyőn: Ellenőrzés: 1,73 &lt; 2 ✓</sub>

---

## 05. dia – Integrál paraméteres határokkal

🎙️ Hangfájl: **05**

A második 2023 májusából, 4 plusz 5 pontért. b) Igazold, hogy tetszőleges a kisebb b esetén a 2x mínusz 1 integrálja a-tól b-ig egyenlő b mínusz a, szorozva b plusz a mínusz 1-gyel! c) Határozd meg az a és b egész paramétereket, ha ez az integrál 8! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 2. feladat ★★ (2023. május · emelt, II. rész, 8. b), c), 4 + 5 pont): b) Igazolja, hogy tetszőleges a &lt; b paraméterek esetén   ∫ba(2x − 1) dx = (b − a)(b + a − 1).
c) Határozza meg az a és b egész paraméterek lehetséges értékeit, ha tudjuk, hogy   ∫ba(2x − 1) dx = 8   (a &lt; b). | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az a) részt, a gyökös egyenletet, a 6.5-ös emelt videóban már megoldottuk. Az ötlet: a határok most betűk, de a Newton–Leibniz-tétel ugyanúgy működik.
<sub>🖥️ képernyőn: Ötlet: betűs határok: F(b) − F(a), utána szorzattá alakítás</sub>

---

## 06. dia – 2. megoldás: a b) rész

🎙️ Hangfájl: **06**

A 2x mínusz 1 primitív függvénye x négyzet mínusz x. Behelyettesítve: b négyzet mínusz b, mínusz a négyzet mínusz a. Felbontjuk a zárójelet.
<sub>🖥️ képernyőn: ∫ba(2x − 1) dx = [x² − x]ba   | primitív függvény | = (b² − b) − (a² − a)   | F(b) − F(a) | = b² − b − a² + a   | zárójelbontás</sub>

▸ Csoportosítsunk! A b négyzet mínusz a négyzet nevezetes azonosság: b mínusz a, szorozva b plusz a-val. A maradék mínusz b plusz a, vagyis mínusz b mínusz a.
<sub>🖥️ képernyőn: = (b² − a²) − (b − a)   | csoportosítás | = (b − a)(b + a) − (b − a)   | nevezetes azonosság</sub>

▸ A b mínusz a kiemelhető, és megkapjuk az állítást.
<sub>🖥️ képernyőn: = (b − a)(b + a − 1)   | b − a kiemelése</sub>

▸ Ellenőrzés: a egyenlő 1, b egyenlő 4 esetén az integrál 16 mínusz 4 mínusz 0, az 12. A képlet 3-szor 4, az is 12.
<sub>🖥️ képernyőn: Ellenőrzés: [x² − x]41 = 12 − 0 = 12;    (4 − 1)(4 + 1 − 1) = 12 ✓</sub>

▸ A pontozás: a primitív függvény 1, a behelyettesítés 1, a szorzattá alakítás 2 pont.
<sub>🖥️ képernyőn: Pontozás: [x² − x]: 1 + b² − b − a² + a: 1 + szorzattá alakítás: 2</sub>

---

## 07. dia – 2. megoldás: a c) rész

🎙️ Hangfájl: **07**

Most a szorzat 8. Mivel b nagyobb a-nál, a b mínusz a pozitív, így a b plusz a mínusz 1 is pozitív. És mindkettő egész szám.
<sub>🖥️ képernyőn: (b − a)(b + a − 1) = 8,    b − a &gt; 0   ⟶   b + a − 1 &gt; 0, mindkettő egész</sub>

▸ A 8 négyféleképpen bontható két pozitív egész szorzatára: 8-szor 1, 4-szer 2, 2-szer 4, 1-szer 8. Mindegyikből egy egyenletrendszer jön.
<sub>🖥️ képernyőn: 8 = 8 · 1 = 4 · 2 = 2 · 4 = 1 · 8</sub>

▸ Oldjuk meg az elsőt! b mínusz a egyenlő 8, és b plusz a mínusz 1 egyenlő 1. A másodikhoz hozzáadunk 1-et: b plusz a egyenlő 2.
<sub>🖥️ képernyőn: I.   b − a = 8 | II.   b + a − 1 = 1   | + 1 | b + a = 2</sub>

▸ Összeadjuk a két egyenletet, az a kiesik: 2b egyenlő 10, b egyenlő 5.
<sub>🖥️ képernyőn: 2b = 10   | : 2     (I. + II.) | b = 5</sub>

▸ Visszaírva az elsőbe: 5 mínusz a egyenlő 8, tehát a egyenlő mínusz 3.
<sub>🖥️ képernyőn: 5 − a = 8   | − 5,  · (−1)     (I.-be írva) | a = −3</sub>

---

## 08. dia – 2. megoldás: a négy eset

🎙️ Hangfájl: **08**

Foglaljuk táblázatba a négy esetet! Az első sor az előbbi: b 5, a mínusz 3.
<sub>🖥️ képernyőn: b − a · b + a − 1 · b · a | 8 · 1 · 5 · −3</sub>

▸ A többit ugyanígy számoljuk. A 4-szer 2 és a 2-szer 4 esetén 2b egyenlő 7, b 3,5 lesz, ez nem egész, nem jó. Az 1-szer 8 esetén 2b egyenlő 10, b 5, a 4.
<sub>🖥️ képernyőn: 4 · 2 · 3,5 · −0,5 | 2 · 4 · 3,5 · 1,5 | 1 · 8 · 5 · 4</sub>

▸ Két megoldás van: a egyenlő mínusz 3 és b egyenlő 5, vagy a egyenlő 4 és b egyenlő 5.
<sub>🖥️ képernyőn: ✓ a = −3, b = 5   vagy   a = 4, b = 5</sub>

▸ Ellenőrzés: x négyzet mínusz x 5-nél 20, mínusz 3-nál 12, 4-nél is 12. Mindkét esetben a különbség 8.
<sub>🖥️ képernyőn: Ellenőrzés: F(5) = 20,   F(−3) = 12,   F(4) = 12:   20 − 12 = 8 ✓</sub>

▸ A pontozás: a pozitív tényező 1, a négy szorzat 1, a táblázat 2, a két megoldás 1 pont. A tipikus hiba: csak az egyik megoldást adják meg.
<sub>🖥️ képernyőn: Pontozás: előjel: 1 + 8 négy felbontása: 1 + táblázat: 2 + két megoldás: 1</sub>

---

## 09. dia – Parabola és egyenes közötti terület

🎙️ Hangfájl: **09**

A harmadik 2020 októberéből, 7 pontért. Adott az f x egyenlő x plusz 4-szer 2 mínusz x, és a g x egyenlő x plusz 4 függvény. Határozd meg a két grafikon által közrezárt síkidom területét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 3. feladat ★★ (2020. október · emelt, II. rész, 5. a), 7 pont): Adott négy, a valós számok halmazán értelmezett függvény:
f(x) = (x + 4)(2 − x)      g(x) = x + 4      h(x) = x2 − 4      i(x) = |x| − 4
a) Határozza meg az f és g függvények grafikonja által közrezárt korlátos síkidom területét! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ A b) részt, a zérushelyek gráfját, a 8.2-es emelt videóban oldottuk meg. Itt a recept: metszéspontok, melyik van felül, felső mínusz alsó.
<sub>🖥️ képernyőn: Ötlet: metszéspontok ⟶ melyik van felül? ⟶ T = ∫ (felső − alsó) dx</sub>

---

## 10. dia – 3. megoldás

🎙️ Hangfájl: **10**

A metszéspontok: x plusz 4-szer 2 mínusz x egyenlő x plusz 4. Felbontjuk a zárójelet: mínusz x négyzet mínusz 2x plusz 8 egyenlő x plusz 4.
<sub>🖥️ képernyőn: [ábra: az f parabola és a g egyenes, metszéspontjaik (−4; 0) és (1; 5)] | [ábra: új rész megjelenik] | (x + 4)(2 − x) = x + 4   | zárójelbontás | −x² − 2x + 8 = x + 4   | + x² + 2x − 8</sub>

▸ Jobbra rendezünk: 0 egyenlő x négyzet plusz 3x mínusz 4. A megoldóképlettel mínusz 3 plusz-mínusz gyök alatt 9 plusz 16, per 2. A gyökök mínusz 4 és 1.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | 0 = x² + 3x − 4   | megoldóképlet | x = (−3 ± √(9 + 16))/(2) | x = −4  vagy  1</sub>

▸ Melyik van felül? x egyenlő 0-nál a parabola 8, az egyenes 4: a parabola van felül.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | f(0) = 8 &gt; g(0) = 4   ⟶   a parabola van felül</sub>

---

## 11. dia – 3. megoldás: a terület

🎙️ Hangfájl: **11**

A felső mínusz alsó: mínusz x négyzet mínusz 2x plusz 8, mínusz x plusz 4. Összevonva mínusz x négyzet mínusz 3x plusz 4. Ezt integráljuk mínusz 4-től 1-ig.
<sub>🖥️ képernyőn: f(x) − g(x) = −x² − 2x + 8 − (x + 4)   | zárójelbontás, összevonás | = −x² − 3x + 4 | T = ∫1−4(−x² − 3x + 4) dx   | felső − alsó</sub>

▸ A primitív függvény mínusz x köb per 3, mínusz 3x négyzet per 2, plusz 4x.
<sub>🖥️ képernyőn: = [−(x³)/(3) − (3x²)/(2) + 4x]1−4   | primitív függvény</sub>

▸ 1-nél 13 hatod, mínusz 4-nél mínusz 56 harmad. A különbségük 13 hatod plusz 112 hatod.
<sub>🖥️ képernyőn: = (13)/(6) − (−(56)/(3))   | F(1) − F(−4) | = (13)/(6) + (112)/(6)   | közös nevező: 6</sub>

▸ A terület 125 hatod, körülbelül 20,83.
<sub>🖥️ képernyőn: ✓ T = (125)/(6) ≈ 20,83</sub>

▸ Ellenőrzés a gyorsképlettel: a különbség főegyütthatója mínusz 1, a metszéspontok távolsága 5. 1 per 6-szor 125, az 125 hatod.
<sub>🖥️ képernyőn: Ellenőrzés: (1)/(6) · 53 = (125)/(6) ✓</sub>

▸ A pontozás: a metszéspontok egyenlete 2, a gyökök 1, az integrál felírása 1, a primitív függvény és a behelyettesítés 2, az eredmény 1 pont. A tipikus hiba: alsó mínusz felső, és mínusz 125 hatod jön ki. Terület nem lehet negatív!
<sub>🖥️ képernyőn: Pontozás: egyenlet: 2 + gyökök: 1 + felírás: 1 + számolás: 2 + 125/6: 1</sub>

---

## 12. dia – Szinusz és parabola között

🎙️ Hangfájl: **12**

A negyedik 2022 októberéből, 5 pontért. f x egyenlő szinusz x, g x egyenlő 2x per pí a négyzeten. Határozd meg a két grafikon által közbezárt síkidom területét, ha x 0 és pí per 2 között van! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 4. feladat ★★ (2022. október · emelt, I. rész, 4. b), 5 pont): Adott az  f(x) = sin x  és a  g(x) = ((2x)/(π))2  függvény (x ∈ R).
b) Határozza meg a két függvény grafikonja által közbezárt síkidom területét, ha x ∈ [0; (π)/(2)]! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az a) részben, a 8.1-es emelt videóban, már beláttuk: mindkét grafikon átmegy az origón és a pí per 2; 1 ponton. Ezek a metszéspontok, köztük a szinusz van felül.
<sub>🖥️ képernyőn: Ötlet: metszéspontok: (0; 0) és ((π)/(2); 1)   ⟶   T = ∫(π)/(2)0(f(x) − g(x)) dx</sub>

---

## 13. dia – 4. megoldás

🎙️ Hangfájl: **13**

A g x-et írjuk át: 4 per pí négyzet, szorozva x négyzettel. Így már hatványfüggvény, konstans szorzóval. A terület a felső mínusz alsó integrálja.
<sub>🖥️ képernyőn: [ábra: a szinusz fent, a parabola lent, a köztük lévő rész sárgával] | [ábra: új rész megjelenik] | g(x) = (4)/(π²) x²   | négyzetre emelés | T = ∫(π)/(2)0(sin x − (4)/(π²) x²) dx</sub>

▸ A primitív függvény mínusz koszinusz x, mínusz 4 per pí négyzet szorozva x köb per 3-mal.
<sub>🖥️ képernyőn: = [−cos x − (4)/(π²) · (x³)/(3)](π)/(2)0</sub>

▸ Pí per 2-nél: a koszinusz 0, a második tag pí per 6. 0-nál mínusz 1 mínusz 0.
<sub>🖥️ képernyőn: = (0 − (π)/(6)) − (−1)   | felső − alsó</sub>

▸ A terület 1 mínusz pí per 6, körülbelül 0,476.
<sub>🖥️ képernyőn: = 1 − (π)/(6)   | összevonás | ✓ T = 1 − (π)/(6) ≈ 0,476</sub>

▸ Ellenőrzés: a szinusz alatti terület itt 1, a parabola alatti pí per 6, körülbelül 0,524. A különbség 0,476.
<sub>🖥️ képernyőn: Ellenőrzés: ∫(π)/(2)0sin x dx = 1,   ∫(π)/(2)0g(x) dx = (π)/(6) ≈ 0,524:   1 − 0,524 = 0,476 ✓</sub>

▸ A pontozás: a felírás 1, a primitív függvény 2, a behelyettesítés 1, az eredmény 1 pont. A tipikus hiba: a g-t nem bontják fel, és a zárójel négyzetét próbálják egyben integrálni.
<sub>🖥️ képernyőn: Pontozás: felírás: 1 + primitív függvény: 2 + behelyettesítés: 1 + eredmény: 1</sub>

---

## 14. dia – A medence alapterülete

🎙️ Hangfájl: **14**

Az ötödik 2023 májusából, 8 pontért. Egy medencét az y egyenlő x és az y egyenlő mínusz 2x plusz 2 egyenes, valamint az y egyenlő x köb mínusz x görbe fog közre. Mekkora a medence alapterülete, ha a 0; 0 és az 1; 0 pont távolsága a valóságban 12 méter? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 5. feladat ★★★ (2023. május · emelt, II. rész, 9. a), 8 pont): Az ábrán egy medence méretarányos (kicsinyített) felülnézeti tervrajza látható. A medencét az y = x és az y = –2x + 2 egyenletű egyenes, valamint az y = x³ − x (0 ≤ x ≤ 1) egyenletű görbe fogja közre.
a) Számítsa ki, hogy mekkora a tervezett medence alapterülete, ha a tervrajzon látható (0; 0) és (1; 0) pontok távolsága a valóságban 12 méter lesz! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az ötlet: az x tengely két részre vágja a medencét. Fölötte egy háromszög, alatta a görbe és a tengely közötti rész. És a végén ne felejtsd el a méretarányt!
<sub>🖥️ képernyőn: Ötlet: x tengely fölött: háromszög · alatta: integrál · a végén: méretarány a területre</sub>

---

## 15. dia – 5. megoldás

🎙️ Hangfájl: **15**

A felső rész háromszög, a harmadik csúcsa a két egyenes metszéspontja: x egyenlő mínusz 2x plusz 2. Hozzáadunk 2x-et, és osztunk 3-mal: x kétharmad. Mivel y egyenlő x, az y is kétharmad.
<sub>🖥️ képernyőn: [ábra: a medence: fent egy háromszög, lent a görbe és az x tengely közötti rész] | [ábra: új rész megjelenik] | x = −2x + 2   | + 2x | 3x = 2   | : 3 | x = (2)/(3)   | y = x = (2)/(3)</sub>

▸ A háromszög alapja 1, magassága kétharmad. A területe egyharmad.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | Tháromszög = (1)/(2) · 1 · (2)/(3) = (1)/(3)   | alap · magasság / 2</sub>

▸ Az alsó rész: a görbe az x tengely alatt van, ezért mínusz előjellel integrálunk. A primitív függvény x a negyediken per 4 mínusz x négyzet per 2.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | Talsó = −∫10(x³ − x) dx | = −[(x⁴)/(4) − (x²)/(2)]10   | primitív függvény</sub>

▸ 1-nél egynegyed mínusz egyketted, 0-nál 0. A mínusz jellel az eredmény egynegyed.
<sub>🖥️ képernyőn: = −((1)/(4) − (1)/(2)) = (1)/(4)   | felső − alsó</sub>

---

## 16. dia – 5. megoldás: a méretarány

🎙️ Hangfájl: **16**

A tervrajzon a terület egyharmad plusz egynegyed, közös nevezőn 4 tizenketted plusz 3 tizenketted, az 7 tizenketted.
<sub>🖥️ képernyőn: Trajz = (1)/(3) + (1)/(4)   | közös nevező: 12 | = (4)/(12) + (3)/(12) = (7)/(12)</sub>

▸ Egy egység a valóságban 12 méter, ezért egy területegység 12-szer 12, vagyis 144 négyzetméter.
<sub>🖥️ képernyőn: 1 egység = 12 m   ⟶   1 területegység = 12² = 144 m²</sub>

▸ A medence alapterülete 7 tizenketted szorozva 144-gyel, az 84 négyzetméter.
<sub>🖥️ képernyőn: T = (7)/(12) · 144 = 84   | m² | ✓ T = 84 m²</sub>

▸ A pontozás: a háromszög felismerése, a metszéspont és a háromszög területe 1-1, az integrál felírása és az egynegyed 1-1, a hét tizenketted, a 144 és a 84 is 1-1 pont. A tipikus hiba: 12-vel szoroznak, nem 144-gyel.
<sub>🖥️ képernyőn: Pontozás: háromszög: 3 + integrál: 2 + 7/12: 1 + 144 m²: 1 + 84 m²: 1</sub>

---

## 17. dia – A területfelező egyenes

🎙️ Hangfájl: **17**

A hatodik 2026 májusából, 5 pontért. Egy síkidomot az y egyenlő x négyzet parabola, az x tengely, valamint az x egyenlő 1 és az x egyenlő 7 egyenesek határolnak. Melyik y tengellyel párhuzamos egyenes felezi a területét? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 6. feladat ★★★ (2026. május · emelt, II. rész, 7. b), 5 pont): Egy síkidomot az y = x² egyenletű parabola, az x tengely, valamint az x = 1 és az x = 7 egyenletű egyenesek határolnak.
b) Határozza meg annak az y tengellyel párhuzamos egyenesnek az egyenletét, amelyik a síkidom területét felezi! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az a) részt, a konkáv függvényeket, a 8.4-es emelt videóban láttad, a c) rész a függvényvizsgálathoz tartozik. Az ötlet: először a teljes terület, aztán az x egyenlő p egyenesig vett terület legyen a fele.
<sub>🖥️ képernyőn: Ötlet: x = p:   ∫p1x² dx = (T)/(2)</sub>

---

## 18. dia – 6. megoldás

🎙️ Hangfájl: **18**

Az 1 és 7 között a parabola az x tengely fölött van. A teljes terület: x köb per 3, 343 harmad mínusz egyharmad, az 114.
<sub>🖥️ képernyőn: [ábra: az x² parabola alatti terület 1 és 7 között, a felező egyenes két 57-es részre vágja] | [ábra: új rész megjelenik] | T = ∫71x² dx | = [(x³)/(3)]71   | primitív függvény | = (343)/(3) − (1)/(3) = 114   | F(7) − F(1)</sub>

▸ A felező egyenes x egyenlő p. Az 1-től p-ig vett terület ugyanígy p köb per 3 mínusz egyharmad. Ez legyen a 114 fele, 57.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | ∫p1x² dx = (p³ − 1)/(3)   | F(p) − F(1) | (p³ − 1)/(3) = 57   | · 3</sub>

▸ Szorzunk 3-mal: p köb mínusz 1 egyenlő 171. Hozzáadunk 1-et: p köb egyenlő 172. Köbgyököt vonunk: p a köbgyök 172, körülbelül 5,56.
<sub>🖥️ képernyőn: p³ − 1 = 171   | + 1 | p³ = 172   | ∛ | p = ∛172 ≈ 5,56</sub>

---

## 19. dia – 6. válasz és pontozás

🎙️ Hangfájl: **19**

A területfelező egyenes egyenlete: x egyenlő köbgyök 172.
<sub>🖥️ képernyőn: ✓ x = ∛172 ≈ 5,56</sub>

▸ Ellenőrzés: a jobb oldali rész 343 mínusz 172 per 3, az 171 per 3, vagyis 57. A két fél egyenlő.
<sub>🖥️ képernyőn: Ellenőrzés: ∫7∛172x² dx = (343 − 172)/(3) = 57 ✓</sub>

▸ A pontozás: a teljes terület 2, a p-s integrál 1, az egyenlet 1, a megoldás 1 pont. A tipikus hiba: a felezőt a 4-nél, az intervallum közepén húzzák meg. De a parabola jobbra meredekebb, így ott több a terület!
<sub>🖥️ képernyőn: Pontozás: 114: 2 + felírás: 1 + (p³ − 1)/3 = 57: 1 + p = ∛172: 1 | x = 4 nem jó: a parabola jobbra gyorsabban nő, a felező jobbra tolódik.</sub>

---

## 20. dia – Valószínűség területtel

🎙️ Hangfájl: **20**

A hetedik, a legtöbb pontos, 2021 májusából, 10 pontért. Az y egyenlő 0,25 x szorozva x mínusz 5 a négyzeten görbe és az x tengely egy síkidomot fog közre. Az ABCD derékszögű trapéz egyik szára az A 1; 0 és a B 3; 0 pont, a másik két csúcsa a görbén van. Mennyi a valószínűsége, hogy a síkidom egy véletlen pontja a trapézban van? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 7. feladat ★★★ (2021. május · emelt, I. rész, 4. b), 10 pont): Adott az  y = 0,25x(x − 5)2  (0 ≤ x ≤ 5) egyenletű görbe.
Az ABCD derékszögű trapéz egyik szárának két végpontja az A(1; 0), illetve a B(3; 0) pont, a másik két csúcsa pedig a megadott görbén van, az ábra szerint. A megadott görbe és az x tengely [0; 5] szakasza egy korlátos síkidomot fog közre.
b) Ha véletlenszerűen kiválasztjuk ennek a korlátos síkidomnak egy pontját, akkor mennyi a valószínűsége, hogy a kiválasztott pont a trapéznak is pontja lesz? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az a) részt a 8.1-es emelt videóban oldottuk meg. Ez geometriai valószínűség: a kedvező terület osztva a teljes területtel. A teljes területhez integrál kell, a trapézhoz nem.
<sub>🖥️ képernyőn: Ötlet: P = (Ttrapéz)/(Tsíkidom)</sub>

---

## 21. dia – 7. megoldás: a síkidom területe

🎙️ Hangfájl: **21**

Először a görbe alatti terület 0-tól 5-ig. Integrálás előtt bontsuk ki a zárójelet: x szorozva x mínusz 5 a négyzeten, az x köb mínusz 10 x négyzet plusz 25x.
<sub>🖥️ képernyőn: [ábra: a görbe alatti síkidom kékkel, benne a sárga ABCD trapéz] | [ábra: új rész megjelenik] | x(x − 5)² = x(x² − 10x + 25) | = x³ − 10x² + 25x</sub>

▸ A 0,25 konstans szorzó, kiemeljük. A többit tagonként integráljuk: x a negyediken per 4, mínusz 10-szer x köb per 3, plusz 25-ször x négyzet per 2.
<sub>🖥️ képernyőn: Tsíkidom = 0,25 · ∫50(x³ − 10x² + 25x) dx | = 0,25 · [(x⁴)/(4) − (10x³)/(3) + (25x²)/(2)]50</sub>

---

## 22. dia – 7. megoldás: a behelyettesítés

🎙️ Hangfájl: **22**

Az 5-öt írjuk be a szögletes zárójelbe, a 0-nál minden tag 0. 625 per 4, mínusz 1250 per 3, plusz 625 per 2.
<sub>🖥️ képernyőn: F(5) − F(0) = (625)/(4) − (1250)/(3) + (625)/(2)   | közös nevező: 12</sub>

▸ Közös nevezőn 1875 mínusz 5000 plusz 3750 tizenketted, vagyis 625 per 12.
<sub>🖥️ képernyőn: = (1875 − 5000 + 3750)/(12) = (625)/(12)</sub>

▸ Ennek a negyede a terület: 625 per 48, körülbelül 13,02.
<sub>🖥️ képernyőn: Tsíkidom = 0,25 · (625)/(12) = (625)/(48) | ✓ Tsíkidom = (625)/(48) ≈ 13,02</sub>

▸ Ellenőrzés: a görbe a legmagasabb pontján is 4,63 alatt marad, és egy 5 széles, 4,63 magas téglalap területe 23,1. A 13,02 ennél kisebb, rendben.
<sub>🖥️ képernyőn: Ellenőrzés: 13,02 &lt; 5 · 4,63 ≈ 23,1 ✓</sub>

---

## 23. dia – 7. megoldás: a trapéz és a valószínűség

🎙️ Hangfájl: **23**

A D pont első koordinátája 1: a második 0,25-ször 1-szer 16, az 4. A C első koordinátája 3: 0,25-ször 3-szor 4, az 3.
<sub>🖥️ képernyőn: [ábra: a görbe alatti síkidom, benne az ABCD trapéz] | [ábra: új rész megjelenik] | yD = 0,25 · 1 · (−4)² = 4   | x = 1 | yC = 0,25 · 3 · (−2)² = 3   | x = 3</sub>

▸ A trapéz alapjai 4 és 3, a magassága az AB szakasz, 2. A területe 4 plusz 3 per 2, szorozva 2-vel: 7.
<sub>🖥️ képernyőn: Ttrapéz = (4 + 3)/(2) · 2 = 7   | m = AB = 2</sub>

▸ A valószínűség 7 osztva 625 per 48-cal. A tört reciprokával szorzunk: 7-szer 48 per 625, az 336 per 625, körülbelül 0,538.
<sub>🖥️ képernyőn: P = 7 : (625)/(48)   | szorzás a reciprokkal | = (7 · 48)/(625) = (336)/(625) | ✓ P = (336)/(625) ≈ 0,538</sub>

▸ Ellenőrzés: a valószínűség 0 és 1 között van, és a trapéz tényleg a síkidom kicsivel több mint felét fedi le.
<sub>🖥️ képernyőn: Ellenőrzés: 0 &lt; 0,538 &lt; 1, a trapéz a síkidom fele körül ✓</sub>

▸ A pontozás: a hányados gondolata 1, a síkidom területe 5, a két csúcs 1-1, a trapéz területe 1, a valószínűség 1 pont. A tipikus hiba: a szorzatot kibontás nélkül, tényezőnként integrálják. Szorzatra nincs ilyen szabály!
<sub>🖥️ képernyőn: Pontozás: hányados: 1 + 625/48: 5 + D: 1 + C: 1 + trapéz: 1 + valószínűség: 1</sub>

---

## 24. dia – Mire figyelj?

🎙️ Hangfájl: **24**

Nézzük, mit tanultunk! Terület előtt mindig nézd meg az előjelet: ha a görbe az x tengely alatt van, mínusz előjellel integrálj.
<sub>🖥️ képernyőn: előjel! az x tengely alatt: −∫ (medence)</sub>

▸ Két görbénél először a metszéspontok, aztán felső mínusz alsó.
<sub>🖥️ képernyőn: metszéspontok ⟶ felső − alsó</sub>

▸ Paraméteres feladatnál a Newton–Leibniz-tétel betűkkel is működik, utána egyenletet oldasz meg. Egész megoldásoknál gondolj a szorzattá alakításra.
<sub>🖥️ képernyőn: betűs határ ⟶ egyenlet;  egész megoldás ⟶ szorzatra bontás</sub>

▸ Szöveges feladatnál a végén ne felejtsd el a mértékegységet és a méretarányt: a területnél négyzetesen kell szorozni.
<sub>🖥️ képernyőn: méretarány a területre: λ² (12 m ⟶ 144 m²)</sub>

---

## 25. dia – Összegzés és házi kihívás

🎙️ Hangfájl: **25**

Ügyes voltál: hét emelt szintű érettségi feladat, 48 pont! Jöjjön a házi kihívás. Az f x egyenlő p x mínusz x négyzet parabola és az x tengely egy tartományt zár közre. Mekkora a pozitív p, ha a terület 32 harmad?
<sub>🖥️ képernyőn: Feladat ★★★ (Gyakorló feladat): Mekkora a p &gt; 0 paraméter értéke, ha az f(x) = px − x² parabola és az x tengely által közrezárt tartomány területe (32)/(3) területegység?</sub>

▸ Segítség: a zérushelyek 0 és p. A terület p köb per 6 lesz.
<sub>🖥️ képernyőn: Tipp: px − x² = x(p − x) = 0  ⟶  x = 0, x = p;   ∫p0(px − x²) dx = ?</sub>

▸ Ezzel az integrálszámítás végére értünk. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Kész: integrálszámítás! 🎉</sub>

---

*Becsült hossz: kb. 16 perc.*
