# A sorozat fogalma – érettségi feladatok – forgatókönyv

*Érettségi · 9. Sorozatok*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 40 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–19. dia)

---

## 01. dia – Személyes bevezető (kamerába)

🎥 Videófájl: **01** (pl. `01.mp4`)  ·  ⏱️ kb. 40 másodperc

**Felvételi tippek:**
- **Fekvő** telefonnal vegyél fel (16:9), szemmagasságban, és nézz a kamerába, ne a kijelzőre.
- **Ülj vagy állj a kép bal oldalára** (kb. a bal kétharmadába). A jobb oldalon jelennek meg a feliratok és az emojik, így nem takarnak ki.
- A fény elölről vagy oldalról jöjjön (pl. ablak felől), ne a hátad mögül.
- Mosolyogj, és beszélj lazán, mintha a tanítványaidhoz szólnál az óra elején. Nem kell szó szerint felmondani.
- A **▸** jelnél itt is tarts egy kb. 1 másodperces szünetet: ilyenkor vált a felirat melletted.
- Az elején és a végén tarts 1–2 másodperc csendet, ott lesz a vágás.

**Szöveg:**

Szia! István vagyok, matematikatanár. Az előző videóban megismerted a sorozat fogalmát és a megadási módjait. Most feladatokon gyakorolunk: egy igazi érettségi feladat és hét gyakorló feladat jön.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! 1, 11, 21, 1211, 111221. Mi a következő tag? Segítség: olvasd fel hangosan az előző tagot!
<sub>🖥️ melletted: a ceruza felírja: 1, 11, 21, 1211, 111221, … · nagy ?</sub>

▸ A választ az ötödik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!
<sub>🖥️ melletted: ⏸️ · a ceruza felírja: Állítsd meg, és oldd meg!</sub>

▸ Lesz rekurzió, tagja-e kérdés, képletkeresés, szöveges modell, monotonitás és összegsorozat.
<sub>🖥️ melletted: témalista „✏️ Mai feladatok”: 1. Tagok kiszámítása · 2. Tagja-e? · 3. Képletkeresés · 4. Szöveges modell · 5. Monotonitás · 6. Összegsorozat (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Rekurzív sorozat tagjai

🎙️ Hangfájl: **02**

Az első igazi érettségi feladat, 2021 októberéből. Egy sorozat első tagja 5. A második tagtól kezdve minden tag az előző tag mínusz 2-szeresénél 1-gyel nagyobb szám. Add meg a sorozat második és harmadik tagját! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 1. feladat ★ (2021. október · I. rész, 10. feladat, 2 pont): Egy sorozat első tagja 5.
A második tagtól kezdve minden tag az előző tag (–2)-szeresénél 1-gyel nagyobb szám.
Adja meg a sorozat második és harmadik tagját! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Ez egy rekurzió szövegben. Képlettel: a egy egyenlő 5, és a következő tag az előző mínusz 2-szerese, plusz 1.
<sub>🖥️ képernyőn: a1 = 5,      an+1 = (−2) · an + 1</sub>

---

## 03. dia – 1. megoldás: lépésenként

🎙️ Hangfájl: **03**

A második tag: 5-ször mínusz 2, az mínusz 10, plusz 1, az mínusz 9.
<sub>🖥️ képernyőn: a2 = 5 · (−2) + 1 = −10 + 1 = −9</sub>

▸ A harmadik tag: mínusz 9-szer mínusz 2, az plusz 18, plusz 1, az 19.
<sub>🖥️ képernyőn: a3 = (−9) · (−2) + 1 = 18 + 1 = 19</sub>

▸ A második tag mínusz 9, a harmadik 19. Mindkettő 1-1 pont.
<sub>🖥️ képernyőn: ✓ a2 = −9,      a3 = 19 | Pontozás: második tag 1 pont + harmadik tag 1 pont</sub>

▸ A tipikus hiba: a harmadik tagnál elveszik az előjel. Mínusz 9-szer mínusz 2 plusz 18, nem mínusz 18! Tedd zárójelbe a negatív számot!
<sub>🖥️ képernyőn: (−9) · (−2) = +18: a negatív számot tedd zárójelbe!</sub>

---

## 04. dia – Tagok explicit képletből

🎙️ Hangfájl: **04**

A második egy gyors gyakorló feladat. Egy sorozat n-edik tagja 3n négyzet mínusz 2n. Számítsd ki az első három tagot és a tizedik tagot! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 2. feladat ★ (Gyakorló feladat): Egy sorozat n-edik tagja   an = 3n2 − 2n   (n ∈ ℕ⁺).
Számítsd ki a sorozat első három tagját és a 10. tagját! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ n helyére 1-et írok: 3 mínusz 2, az 1. A második: 3-szor 4, az 12, mínusz 4, az 8.
<sub>🖥️ képernyőn: a1 = 3 · 1 − 2 = 1,      a2 = 3 · 4 − 4 = 8</sub>

▸ A harmadik: 3-szor 9, az 27, mínusz 6, az 21.
<sub>🖥️ képernyőn: a3 = 3 · 9 − 6 = 21</sub>

▸ A tizedik: 3-szor 100, az 300, mínusz 20, az 280. Nem kell kiszámolni a közbülső tagokat.
<sub>🖥️ képernyőn: a10 = 3 · 102 − 2 · 10 = 300 − 20 = 280</sub>

▸ Az eredmények: 1, 8, 21 és 280.
<sub>🖥️ képernyőn: ✓ a1 = 1,   a2 = 8,   a3 = 21,   a10 = 280</sub>

▸ A tipikus hiba: 3n négyzetnél előbb szoroznak, és 3n-et emelik négyzetre. A hatványozás az első: 3-szor n négyzet!
<sub>🖥️ képernyőn: 3n2 = 3 · n2,   nem (3n)2:   n = 2-nél 12, nem 36!</sub>

---

## 05. dia – Tagja-e a sorozatnak?

🎙️ Hangfájl: **05**

A harmadik: tagja-e az 5n plusz 3 sorozatnak a 2026? És a 2028? Ha igen, hányadik tagja? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 3. feladat ★ (Gyakorló feladat): Egy sorozat n-edik tagja   an = 5n + 3.
Tagja-e a sorozatnak a 2026, illetve a 2028? Ha igen, hányadik tagja? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Megoldjuk az 5n plusz 3 egyenlő 2026 egyenletet. Kivonok 3-at: 5n egyenlő 2023.
<sub>🖥️ képernyőn: 5n + 3 = 2026   | − 3 | 5n = 2023   | : 5</sub>

▸ Osztok 5-tel: n egyenlő 404,6. Ez nem egész, tehát a 2026 nem tagja a sorozatnak.
<sub>🖥️ képernyőn: n = 404,6   | nem egész: nem tag</sub>

---

## 06. dia – 3. megoldás: a 2028

🎙️ Hangfájl: **06**

Most a 2028-cal: 5n plusz 3 egyenlő 2028. Megint kivonok 3-at: 5n egyenlő 2025.
<sub>🖥️ képernyőn: 5n + 3 = 2028   | − 3 | 5n = 2025   | : 5</sub>

▸ Osztok 5-tel: n egyenlő 405. Ez pozitív egész: a 2028 a 405. tag.
<sub>🖥️ képernyőn: n = 405   | pozitív egész ✓</sub>

▸ Ellenőrzés: 5-ször 405 az 2025, plusz 3, az 2028.
<sub>🖥️ képernyőn: Ellenőrzés: a405 = 5 · 405 + 3 = 2028 ✓</sub>

▸ A 2026 nem tag, a 2028 a 405. tag.
<sub>🖥️ képernyőn: ✓ 2026: nem tag;      2028: a 405. tag</sub>

▸ Ugyanezt oszthatósággal is láthatod: a tagok 5-tel osztva mindig 3 maradékot adnak. A 2026 maradéka 1, a 2028-é 3.
<sub>🖥️ képernyőn: Gyors ellenőrzés: minden tag 5-tel osztva 3 maradékot ad (2028 igen, 2026 nem).</sub>

---

## 07. dia – Képlet az első tagokból

🎙️ Hangfájl: **07**

A negyedik: add meg a sorozatok egy lehetséges képletét az első tagokból, és számítsd ki a tizedik tagot! Az a sorozat: 3, 6, 11, 18, 27. A b sorozat: egy harmad, mínusz kettő ötöd, három heted, mínusz négy kilenced. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 4. feladat ★★ (Gyakorló feladat): Adj meg egy-egy explicit képletet, és számítsd ki a 10. tagot!
a)  3, 6, 11, 18, 27, …          b)  (1)/(3), (−2)/(5), (3)/(7), (−4)/(9), … | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az a sorozatban írjuk a sorszámot a tagok fölé! 3 az 1 plusz 2, 6 a 4 plusz 2, 11 a 9 plusz 2. Minden tag egy négyzetszám plusz 2.
<sub>🖥️ képernyőn: 3 = 1 + 2,   6 = 4 + 2,   11 = 9 + 2,   18 = 16 + 2   ⟶   an = n2 + 2</sub>

▸ A tizedik tag: 100 plusz 2, az 102.
<sub>🖥️ képernyőn: a10 = 102 + 2 = 102 | Ellenőrzés: a5 = 25 + 2 = 27 ✓</sub>

---

## 08. dia – 4. b) sorozat: előjel, számláló, nevező

🎙️ Hangfájl: **08**

A b sorozatban külön nézem az előjelet, a számlálót és a nevezőt. Az előjel plusszal indul és váltakozik: mínusz 1 az n plusz egyediken. A számláló n, a nevező a páratlan számok 3-tól: 2n plusz 1.
<sub>🖥️ képernyőn: előjel: (−1)n+1,   számláló: n,   nevező: 2n + 1   ⟶   bn = (−1)n+1 · (n)/(2n + 1)</sub>

▸ A tizedik tag: a 10 páros, ezért mínusz előjel. Mínusz tíz huszonegyed.
<sub>🖥️ képernyőn: b10 = (−1)11 · (10)/(21) = −(10)/(21) | Ellenőrzés: b2 = (−1)3 · (2)/(5) = −(2)/(5) ✓</sub>

▸ Az eredmények: n négyzet plusz 2, a tizedik tag 102; és a b sorozat tizedik tagja mínusz tíz huszonegyed.
<sub>🖥️ képernyőn: ✓ an = n2 + 2,  a10 = 102;      b10 = −(10)/(21)</sub>

▸ Ha mínusz 1 az n-ediket írtad, az első tag negatív lenne. Mindig ellenőrizd az első tagot!
<sub>🖥️ képernyőn: (−1)n mínusszal indul, (−1)n+1 plusszal: ellenőrizd n = 1-re!</sub>

---

## 09. dia – Halak a tóban

🎙️ Hangfájl: **09**

Az ötödik egy szöveges modell. Egy tóban az első év elején 200 hal él. Minden évben a halak száma másfélszeresére nő, majd az év végén 60 halat kifognak. a) Hány hal lesz a második, a harmadik és a negyedik év elején? b) Hányadik év elején lesz először 500-nál több hal a tóban? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 5. feladat ★★ (Gyakorló feladat): Egy tóban az 1. év elején 200 hal él. Minden évben a halak száma az év során 1,5-szeresére nő, majd az év végén 60 halat kifognak.
a) Hány hal lesz a tóban a 2., a 3. és a 4. év elején?
b) Hányadik év elején lesz a tóban először 500-nál több hal? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Legyen h n a halak száma az n-edik év elején. Az első év elején 200. Egy év alatt másfélszeres lesz, aztán elvesz 60-at: ez egy rekurzió.
<sub>🖥️ képernyőn: h1 = 200,      hn+1 = 1,5 · hn − 60</sub>

---

## 10. dia – 5. megoldás: lépésről lépésre

🎙️ Hangfájl: **10**

A második év elején: 300 mínusz 60, az 240. A harmadik: 360 mínusz 60, az 300. A negyedik: 450 mínusz 60, az 390.
<sub>🖥️ képernyőn: [ábra: a halak száma évről évre, dobozokban, közöttük nyilak: másfélszeres mínusz 60] | [ábra: új rész megjelenik] | h2 = 300 − 60 = 240,   h3 = 360 − 60 = 300,   h4 = 450 − 60 = 390</sub>

▸ A b részben lépünk tovább: az ötödik év elején 585 mínusz 60, az 525. Ez már több, mint 500, a 390 még nem volt.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | h5 = 1,5 · 390 − 60 = 585 − 60 = 525 &gt; 500,      h4 = 390 &lt; 500</sub>

▸ Tehát a második, harmadik, negyedik év elején 240, 300 és 390 hal lesz, és az ötödik év elején lesz először 500-nál több.
<sub>🖥️ képernyőn: ✓ a) 240, 300, 390      b) az 5. év elején (525 hal)</sub>

▸ A tipikus hiba: a 60-at a szorzás előtt vonják le. A sorrend a szövegből jön: előbb szaporodnak, aztán halásznak.
<sub>🖥️ képernyőn: A szöveg sorrendje számít: 1,5 · 200 − 60, nem 1,5 · (200 − 60)!</sub>

---

## 11. dia – A videó eleji fejtörő

🎙️ Hangfájl: **11**

És itt a videó eleji kérdés! 1, 11, 21, 1211, 111221. Mi a következő?
<sub>🖥️ képernyőn: 1,   11,   21,   1211,   111221,   … ?</sub>

▸ Olvasd fel az előző tagot! Az 1: egy darab egyes, vagyis 11. A 11: két darab egyes, vagyis 21. A 21: egy kettes, egy egyes, vagyis 1211.
<sub>🖥️ képernyőn: 1 ⟶ „egy egyes” = 11 ⟶ „két egyes” = 21 ⟶ „egy kettes, egy egyes” = 1211</sub>

▸ A 111221: három egyes, két kettes, egy egyes. Ebből lesz a 312211.
<sub>🖥️ képernyőn: 111221 ⟶ „három egyes, két kettes, egy egyes” = 312211</sub>

▸ A következő tag tehát 312211.
<sub>🖥️ képernyőn: ✓ A következő tag: 312211</sub>

▸ Ez is rekurzív megadás, csak a szabály szöveg, nem képlet. Ezt a sorozatot nevezik „mondd, amit látsz” sorozatnak.
<sub>🖥️ képernyőn: Rekurzió szöveges szabállyal: a következő tag az előző „felolvasása”.</sub>

---

## 12. dia – Monoton vagy nem?

🎙️ Hangfájl: **12**

A hatodik: döntsd el a négy sorozatról, hogy monoton-e, és ha igen, növekvő vagy csökkenő! a n egyenlő 7 mínusz 2n; b n egyenlő mínusz 1 az n-ediken per n; c n egyenlő n négyzet mínusz 4n; d n egyenlő n per n plusz 1. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 6. feladat ★★ (Gyakorló feladat): Döntsd el, hogy monoton-e a sorozat! Ha igen, növekvő vagy csökkenő?
an = 7 − 2n          bn = ((−1)n)/(n)          cn = n2 − 4n          dn = (n)/(n + 1) | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az a sorozatban a következő tag mínusz az előző: mindig mínusz 2. Negatív, tehát szigorúan monoton csökkenő: 5, 3, 1, és így tovább.
<sub>🖥️ képernyőn: an+1 − an = (5 − 2n) − (7 − 2n) = −2 &lt; 0   ⟶   szigorúan csökkenő</sub>

---

## 13. dia – 6. megoldás: b), c), d)

🎙️ Hangfájl: **13**

A b sorozat: mínusz 1, egy ketted, mínusz egy harmad, egy negyed. Váltakozik az előjel, hol nő, hol csökken: nem monoton.
<sub>🖥️ képernyőn: −1,   (1)/(2),   −(1)/(3),   (1)/(4), …   ⟶   nem monoton</sub>

▸ A c sorozat: mínusz 3, mínusz 4, mínusz 3, 0, 5. Először csökken, aztán nő: nem monoton. Ehhez elég az ellenpélda: a második kisebb az elsőnél, a harmadik nagyobb a másodiknál.
<sub>🖥️ képernyőn: [ábra: a c sorozat pontjai: lefelé, majd felfelé] | [ábra: új rész megjelenik] | c2 &lt; c1,   de   c3 &gt; c2   ⟶   nem monoton</sub>

▸ A d sorozat: egy ketted, kettő harmad, három negyed. Írjuk át: 1 mínusz 1 per n plusz 1. Ahogy n nő, a levont tört csökken, tehát a sorozat szigorúan monoton növekvő.
<sub>🖥️ képernyőn: dn = 1 − (1)/(n + 1)   ⟶   szigorúan növekvő</sub>

▸ Az a csökkenő, a d növekvő, a b és a c nem monoton.
<sub>🖥️ képernyőn: ✓ a) csökkenő    b), c) nem monoton    d) növekvő</sub>

---

## 14. dia – Tag az összegből

🎙️ Hangfájl: **14**

A hetedik: egy sorozat első n tagjának összege 3n négyzet mínusz n. Mennyi az első, a második és a tizedik tag? Add meg az általános tagot is! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 7. feladat ★★★ (Gyakorló feladat): Egy sorozat első n tagjának összege   Sn = 3n2 − n.
Számítsd ki az a1, a2 és a10 tagot, és add meg az an képletét! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az első tag maga az első összeg: S egy egyenlő 3 mínusz 1, az 2.
<sub>🖥️ képernyőn: a1 = S1 = 3 − 1 = 2</sub>

▸ A második tag: S kettő mínusz S egy. S kettő az 12 mínusz 2, az 10. 10 mínusz 2, az 8.
<sub>🖥️ képernyőn: a2 = S2 − S1 = 10 − 2 = 8</sub>

---

## 15. dia – 7. megoldás: az általános tag

🎙️ Hangfájl: **15**

A tizedik: S tíz mínusz S kilenc. S tíz az 300 mínusz 10, az 290. S kilenc az 243 mínusz 9, az 234. A különbség 56.
<sub>🖥️ képernyőn: a10 = S10 − S9 = 290 − 234 = 56</sub>

▸ Általában: a n egyenlő S n mínusz S n mínusz egy. Beírom a két összeget: 3n négyzet mínusz n, mínusz zárójelben 3-szor n mínusz 1 a négyzeten, mínusz n mínusz 1.
<sub>🖥️ képernyőn: an = Sn − Sn−1   | n ≥ 2 | = 3n² − n − [3(n − 1)² − (n − 1)]</sub>

▸ A szögletes zárójelben kibontva 3n négyzet mínusz 7n plusz 4 áll. Ezt kivonom: a 3n négyzet kiesik, és 6n mínusz 4 marad.
<sub>🖥️ képernyőn: = 3n² − n − (3n² − 7n + 4) | an = 6n − 4</sub>

▸ Ez n egyenlő 1-re is jó: 6 mínusz 4, az 2. Ellenőrzés: a tizedik tag 60 mínusz 4, az 56.
<sub>🖥️ képernyőn: Ellenőrzés: 6 · 1 − 4 = 2 = a1 ✓,      6 · 10 − 4 = 56 = a10 ✓ | ✓ a1 = 2,   a2 = 8,   a10 = 56,   an = 6n − 4</sub>

▸ A tipikus hiba: a tizedik tagot S tízzel azonosítják. Az S tíz az első tíz tag összege, nem a tizedik tag!
<sub>🖥️ képernyőn: S10 = 290 az első 10 tag összege; a10 = S10 − S9</sub>

---

## 16. dia – Ismétlődő sorozat

🎙️ Hangfájl: **16**

A nyolcadik a legnehezebb. Egy sorozat első tagja 2, a második 5, és minden további tag az előző tag és az azt megelőző tag különbsége. Mennyi a századik tag? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 8. feladat ★★★ (Gyakorló feladat): Egy sorozatban a1 = 2, a2 = 5, és minden n ≥ 1 esetén   an+2 = an+1 − an.
Mennyi a sorozat 100. tagja? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Ki kell számolni 100 tagot? Nem! Írjunk fel néhányat: 5 mínusz 2, az 3. 3 mínusz 5, az mínusz 2. Mínusz 2 mínusz 3, az mínusz 5. Mínusz 5 mínusz mínusz 2, az mínusz 3.
<sub>🖥️ képernyőn: a3 = 3,   a4 = −2,   a5 = −5,   a6 = −3</sub>

---

## 17. dia – 8. megoldás: 6 tagonként

🎙️ Hangfájl: **17**

A következő: mínusz 3 mínusz mínusz 5, az 2. Utána 2 mínusz mínusz 3, az 5. Visszajött a 2 és az 5! Innentől minden ismétlődik, 6 tagonként.
<sub>🖥️ képernyőn: [ábra: a sorozat tagjai dobozokban] | [ábra: új rész megjelenik] | a7 = 2,   a8 = 5   ⟶   6 tagonként ismétlődik</sub>

▸ A 100-at 6-tal osztva 4 a maradék. Tehát a századik tag ugyanaz, mint a negyedik: mínusz 2.
<sub>🖥️ képernyőn: 100 = 16 · 6 + 4   ⟶   a100 = a4 = −2</sub>

▸ Ellenőrzés: a tizedik tag is a negyedikkel egyezik, mert 10-nél is 4 a maradék. Számold ki: tényleg mínusz 2.
<sub>🖥️ képernyőn: Ellenőrzés: a10 = a4 = −2 (10 = 6 + 4) ✓ | ✓ a100 = −2</sub>

▸ Ugyanez a gondolat volt a 2021. októberi biztonsági őr feladatában is: azt a 3.1-es videóban oldottuk meg.
<sub>🖥️ képernyőn: Ismétlődés ⟶ maradékos osztás (lásd a 3.1 videóban: 2021. okt. 9., a biztonsági őr)</sub>

---

## 18. dia – Mire figyelj?

🎙️ Hangfájl: **18**

Nézzük, mit tanultunk! Rekurziónál a negatív számot tedd zárójelbe, és figyelj a műveleti sorrendre.
<sub>🖥️ képernyőn: rekurzió: (−9) · (−2) = +18;   a szöveg sorrendje = a műveletek sorrendje</sub>

▸ Tagja-e: a sorszám csak pozitív egész lehet. Ha tört jön ki, a szám nem tag.
<sub>🖥️ képernyőn: tagja-e: an = c,   n pozitív egész?</sub>

▸ Képletkeresésnél mindig ellenőrizd az első tagokat.
<sub>🖥️ képernyőn: képletkeresés: ellenőrzés n = 1, 2, 3-ra</sub>

▸ Az összegből: a n egyenlő S n mínusz S n mínusz egy, és az első tag külön.
<sub>🖥️ képernyőn: an = Sn − Sn−1,   a1 = S1</sub>

---

## 19. dia – Összegzés és házi kihívás

🎙️ Hangfájl: **19**

Ügyes voltál: egy érettségi feladat és hét gyakorló feladat! Jöjjön a házi kihívás: az n négyzet mínusz 10n plusz 30 sorozatnak melyik a legkisebb tagja? És hányszor szerepel benne a 14?
<sub>🖥️ képernyőn: Feladat ★★ (Gyakorló feladat): an = n2 − 10n + 30.
a) Melyik a sorozat legkisebb tagja?
b) Tagja-e a 14 a sorozatnak? Ha igen, hányadik tagja?</sub>

▸ Segítség: írd fel az első 8 tagot, vagy alakítsd teljes négyzetté! A b részben két pozitív egész gyök is lehet.
<sub>🖥️ képernyőn: Tipp: n2 − 10n + 30 = (n − 5)2 + 5</sub>

▸ A következő videóban jön a számtani sorozat. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Jöhet a számtani sorozat! 💪</sub>

---

*Becsült hossz: kb. 11 perc.*
