# A sorozat fogalma – emelt szintű feladatok – forgatókönyv

*Érettségi · Emelt szint · 9. Sorozatok*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 50 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–20. dia)

---

## 01. dia – Személyes bevezető (kamerába)

🎥 Videófájl: **01** (pl. `01.mp4`)  ·  ⏱️ kb. 50 másodperc

**Felvételi tippek:**
- **Fekvő** telefonnal vegyél fel (16:9), szemmagasságban, és nézz a kamerába, ne a kijelzőre.
- **Ülj vagy állj a kép bal oldalára** (kb. a bal kétharmadába). A jobb oldalon jelennek meg a feliratok és az emojik, így nem takarnak ki.
- A fény elölről vagy oldalról jöjjön (pl. ablak felől), ne a hátad mögül.
- Mosolyogj, és beszélj lazán, mintha a tanítványaidhoz szólnál az óra elején. Nem kell szó szerint felmondani.
- A **▸** jelnél itt is tarts egy kb. 1 másodperces szünetet: ilyenkor vált a felirat melletted.
- Az elején és a végén tarts 1–2 másodperc csendet, ott lesz a vágás.

**Szöveg:**

Szia! István vagyok, matematikatanár. Az előző videóban megtanultad, hogyan bizonyítod a monotonitást és a korlátosságot. Most négy igazi emelt szintű érettségi feladat jön, ez 15 pont, és három gyakorló feladat.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! Egy egyenes a síkot 2 részre osztja, két metsző egyenes 4 részre, három egyenes legfeljebb 7 részre. Legfeljebb hány részre osztja a síkot 10 egyenes?
<sub>🖥️ melletted: a ceruza felírja: 1 egyenes: 2, 2 egyenes: 4, 3 egyenes: 7 · a ceruza felírja: 10 egyenes: ?</sub>

▸ A választ az első feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!
<sub>🖥️ melletted: ⏸️ · a ceruza felírja: Állítsd meg, és oldd meg!</sub>

▸ Lesz rekurzió egy négyszögben, monotonitás és korlátosság bizonyítása, legnagyobb tag, indukció, és egy gyógyszeres modell.
<sub>🖥️ melletted: témalista „✏️ Mai feladatok”: 1. Rekurzió · 2. Monotonitás, korlátosság · 3. Legnagyobb tag · 4. Indukció · 5. Szöveges modell (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Rekurzió egy négyszögben

🎙️ Hangfájl: **02**

Az első 2025 májusából, 5 pontért. Egy sorozat tagjaira n legalább 2 esetén a n egyenlő a n mínusz egy plusz n. Egy négyszög belső szögei fokban a egy, a kettő, a három és a négy. Határozd meg a négyszög belső szögeit! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 1. feladat ★ (2025. május · emelt, I. rész, 3. a), 5 pont): Az {an} sorozat tagjaira n ≥ 2 esetén az   an = an−1 + n   összefüggés teljesül.
Egy négyszög belső szögei (fokban mérve) a1, a2, a3 és a4.
Határozza meg a négyszög belső szögeinek nagyságát! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az első tagot nem ismerjük, de mindent kifejezhetünk vele. A szabály: a következő tag az előző, plusz a saját sorszáma.
<sub>🖥️ képernyőn: an = an−1 + n:   a tag sorszámát adjuk hozzá az előzőhöz</sub>

---

## 03. dia – 1. megoldás: minden az első tagból

🎙️ Hangfájl: **03**

A második tag: a egy plusz 2. A harmadik: ehhez jön 3, vagyis a egy plusz 5. A negyedik: még 4, vagyis a egy plusz 9.
<sub>🖥️ képernyőn: [ábra: a négy szög dobozokban: a egy, a egy plusz 2, plusz 5, plusz 9] | [ábra: új rész megjelenik] | a2 = a1 + 2,   a3 = a1 + 5,   a4 = a1 + 9</sub>

---

## 04. dia – 1. megoldás: az egyenlet

🎙️ Hangfájl: **04**

A négyszög belső szögeinek összege 360 fok. Összeadom a négy szöget: 4a egy plusz 16 egyenlő 360.
<sub>🖥️ képernyőn: a1 + a2 + a3 + a4 = 360   | beírás, összevonás | 4a1 + 16 = 360   | − 16</sub>

▸ Kivonok 16-ot: 4a egy egyenlő 344. Osztok 4-gyel: a egy egyenlő 86.
<sub>🖥️ képernyőn: 4a1 = 344   | : 4 | a1 = 86</sub>

▸ A szögek: 86, 88, 91 és 95 fok. Ellenőrzés: az összegük 360.
<sub>🖥️ képernyőn: ✓ 86°, 88°, 91° és 95° | Ellenőrzés: 86 + 88 + 91 + 95 = 360 ✓</sub>

▸ A pontozás: a második tag 1 pont, a harmadik és a negyedik 1 pont, az egyenlet 1, az első tag 1, a négy szög 1 pont.
<sub>🖥️ képernyőn: Pontozás: a2: 1 + a3, a4: 1 + 4a1 + 16 = 360: 1 + a1 = 86: 1 + a négy szög: 1</sub>

▸ A tipikus hiba: a harmadik taghoz a egy plusz 3-at írnak. A 3-at a második taghoz kell adni, nem az elsőhöz!
<sub>🖥️ képernyőn: a3 = a2 + 3 = a1 + 2 + 3,   nem a1 + 3!</sub>

---

## 05. dia – A videó eleji fejtörő: egyenesek a síkon

🎙️ Hangfájl: **05**

És itt a videó eleji kérdés! Legfeljebb hány részre osztja a síkot 10 egyenes? Legyen R n a részek száma n egyenesnél.
<sub>🖥️ képernyőn: R1 = 2,   R2 = 4,   R3 = 7,   …,   R10 = ?</sub>

▸ Ha behúzzuk az n plusz egyedik egyenest, az a régi n egyenest n pontban metszi. Ezek a pontok n plusz 1 darabra vágják, és minden darab egy régi részt kettévág.
<sub>🖥️ képernyőn: az új egyenes n metszéspont ⟶ n + 1 darab ⟶ n + 1 új rész:      Rn+1 = Rn + (n + 1)</sub>

▸ Ez ugyanaz a típus, mint az előző feladat! Lépkedjünk: 2, 4, 7, 11, 16, 22, 29, 37, 46, 56.
<sub>🖥️ képernyőn: 2,   4,   7,   11,   16,   22,   29,   37,   46,   56</sub>

▸ Tíz egyenes legfeljebb 56 részre osztja a síkot.
<sub>🖥️ képernyőn: ✓ R10 = 56</sub>

▸ Zárt alakban: R n egyenlő 1 plusz n-szer n plusz 1 per 2. Ehhez az 1-től n-ig terjedő összeg kell, amit az 1.4-es emelt videóban indukcióval bizonyítottunk.
<sub>🖥️ képernyőn: Ellenőrzés: Rn = 1 + (n(n + 1))/(2):   R10 = 1 + 55 = 56 ✓</sub>

---

## 06. dia – Korlátos, csökkenő, de nem nullához tart

🎙️ Hangfájl: **06**

A második 2026 októberéből, 2 pontért. H a nullához tartó sorozatok halmaza, K a korlátos, M a szigorúan monoton csökkenő sorozatoké. Adj meg egy sorozatot, amely benne van K és M metszetében, de nincs benne H-ban! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 2. feladat ★★ (2026. október · emelt, II. rész, 7. b), 2 pont): Legyen az U alaphalmaz a valós számsorozatok halmaza, és
H = {sorozatok, amelyeknek a határértéke 0},   K = {korlátos sorozatok},   M = {szigorúan monoton csökkenő sorozatok}.
Hozzárendelési szabályával adjon meg egy olyan dn sorozatot, amely a (K ∩ M) \ H halmazba tartozik! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Három dolog kell: legyen korlátos, szigorúan csökkenő, és ne a nullához tartson. Az 1 per n majdnem jó: csökkenő és korlátos, de a nullához tart. Toljuk el 1-gyel!
<sub>🖥️ képernyőn: (1)/(n): csökkenő, korlátos, de 0-hoz tart   ⟶   toljuk el:   dn = 1 + (1)/(n)</sub>

---

## 07. dia – 2. megoldás: egy jó példa

🎙️ Hangfájl: **07**

Az 1 plusz 1 per n szigorúan csökken, 1 és 2 között van, tehát korlátos, és az 1-hez tart, nem a nullához.
<sub>🖥️ képernyőn: 2,   1,5,   1,33, …:   szig. csökkenő;   1 &lt; dn ≤ 2;   határértéke 1 ≠ 0</sub>

▸ Ez egy jó válasz, de sok más is jó, például 5 plusz 1 per n is.
<sub>🖥️ képernyőn: ✓ pl.   dn = 1 + (1)/(n) | Pontozás: megfelelő sorozat 2 pont (ha a három tulajdonságból kettő teljesül: 1 pont)</sub>

▸ Gyakori hiba: a mínusz 1 per n. Ez a nullához tart, ráadásul nő!
<sub>🖥️ képernyőn: −(1)/(n): növekvő, és 0-hoz tart – kétszeresen rossz!</sub>

---

## 08. dia – Szigorúan monoton csökkenő

🎙️ Hangfájl: **08**

A harmadik 2024 májusából, 3 pontért. Igazold, hogy az n plusz 4 per n sorozat szigorúan monoton csökkenő! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 3. feladat ★★ (2024. május · emelt, II. rész, 5. b), 3 pont): Adott az   an = (n + 4)/(n)   sorozat.
Igazolja, hogy az {an} sorozat szigorúan monoton csökkenő! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Bontsuk szét a törtet: n per n az 1, marad 4 per n. Tehát a n egyenlő 1 plusz 4 per n.
<sub>🖥️ képernyőn: an = (n + 4)/(n) = 1 + (4)/(n)</sub>

---

## 09. dia – 3. megoldás: két úton

🎙️ Hangfájl: **09**

Az n szigorúan nő, ezért az 1 per n szigorúan csökken. Akkor a 4 per n is, és az 1 plusz 4 per n is szigorúan csökken.
<sub>🖥️ képernyőn: n nő ⟶ (1)/(n) szigorúan csökken ⟶ (4)/(n) és 1 + (4)/(n) is</sub>

▸ Ugyanez különbséggel: a n plusz egy mínusz a n egyenlő 4 per n plusz 1 mínusz 4 per n, vagyis mínusz 4 per n-szer n plusz 1. Ez negatív.
<sub>🖥️ képernyőn: an+1 − an = (4)/(n + 1) − (4)/(n) = (-4)/(n(n + 1)) &lt; 0 ✓</sub>

▸ Mindkét út 3 pont. Az első úton: szétbontás 1 pont, az 1 per n csökken 1 pont, a következtetés 1 pont.
<sub>🖥️ képernyőn: ✓ Az {aₙ} sorozat szigorúan monoton csökkenő. | Pontozás: 1 + (4)/(n): 1 + (1)/(n) csökken: 1 + következtetés: 1</sub>

---

## 10. dia – Monoton, korlátos, határérték

🎙️ Hangfájl: **10**

A negyedik 2022 októberéből, 5 pontért. Adott a 2 plusz 2 pi n per n sorozat. Igazold, hogy szigorúan monoton csökkenő és korlátos, és add meg a határértékét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 4. feladat ★★ (2022. október · emelt, I. rész, 4. c), 5 pont): Adott az   an = (2 + 2πn)/(n)   sorozat (n ∈ N+).
Igazolja, hogy ez a sorozat szigorúan monoton csökkenő és korlátos, és adja meg a sorozat határértékét! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Ugyanaz a trükk: bontsuk szét! 2 per n, plusz 2 pi n per n, ami 2 pi.
<sub>🖥️ képernyőn: an = (2)/(n) + 2π</sub>

▸ A 2 per n szigorúan csökken, a 2 pi állandó. Így az összeg is szigorúan monoton csökkenő.
<sub>🖥️ képernyőn: (2)/(n) szigorúan csökken, 2π állandó ⟶ an szigorúan csökkenő</sub>

---

## 11. dia – 4. megoldás: korlát és határérték

🎙️ Hangfájl: **11**

Korlátosság: a sorozat csökken, ezért az első tag felső korlát, 2 plusz 2 pi. Alulról is korlátos, mert minden tag pozitív, a 0 alsó korlát.
<sub>🖥️ képernyőn: felső korlát: a1 = 2 + 2π;      alsó korlát: 0 (minden tag pozitív)</sub>

▸ Pontosabban: minden tag nagyobb 2 pi-nél, hiszen a 2 per n pozitív. A 2 pi is alsó korlát.
<sub>🖥️ képernyőn: 2π &lt; an ≤ 2 + 2π</sub>

▸ Határérték: a 2 per n a nullához tart, így a sorozat a 2 pi-hez. A határértékről a 9.5-ös videóban tanulsz részletesen.
<sub>🖥️ képernyőn: (2)/(n) ⟶ 0,   ezért   an ⟶ 0 + 2π = 2π</sub>

▸ A sorozat szigorúan csökkenő, korlátos, és a határértéke 2 pi.
<sub>🖥️ képernyőn: ✓ szigorúan csökkenő, korlátos (2π &lt; aₙ ≤ 2 + 2π),   határérték: 2π</sub>

▸ A pontozás: szétbontás 1, monotonitás 1, korlátosság 1, a 2 per n határértéke 1, a végeredmény 1 pont.
<sub>🖥️ képernyőn: Pontozás: (2)/(n) + 2π: 1 + szig. csökkenő: 1 + korlátos: 1 + (2)/(n) ⟶ 0: 1 + határérték 2π: 1</sub>

---

## 12. dia – A legnagyobb tag

🎙️ Hangfájl: **12**

Az ötödik egy gyakorló feladat. Melyik a legnagyobb tagja az n per n négyzet plusz 20 sorozatnak? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 5. feladat ★★ (Gyakorló feladat): Határozd meg az   an = (n)/(n2 + 20)   sorozat legnagyobb tagját! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az ötlet: osszuk el a számlálót és a nevezőt n-nel! Így a n egyenlő 1 per n plusz 20 per n. A tört akkor a legnagyobb, ha a nevező a legkisebb.
<sub>🖥️ képernyőn: an = (1)/(n + 20—n)   ⟶   a nevező, n + (20)/(n), legyen a lehető legkisebb</sub>

---

## 13. dia – 5. megoldás: két egész között

🎙️ Hangfájl: **13**

A számtani és mértani közép közötti egyenlőtlenség szerint n plusz 20 per n legalább 2-szer gyök 20. Egyenlőség akkor lenne, ha n egyenlő gyök 20, ez körülbelül 4,47.
<sub>🖥️ képernyőn: n + (20)/(n) ≥ 2√20,   egyenlőség: n = √20 ≈ 4,47   (nem egész)</sub>

▸ n csak egész lehet. Nézzük a két szomszédot! n egyenlő 4: 4 plusz 5, az 9. n egyenlő 5: 5 plusz 4, az is 9.
<sub>🖥️ képernyőn: n = 4:   4 + 5 = 9;      n = 5:   5 + 4 = 9</sub>

▸ De miért nem lehet más n jobb? Mert az n plusz 20 per n függvény a gyök 20-ig csökken, utána nő. Így a két szomszédos egész között van a minimum.
<sub>🖥️ képernyőn: x + (20)/(x): csökken √20-ig, utána nő ⟶ csak n = 4 és n = 5 jöhet szóba</sub>

▸ A legnagyobb tag tehát a negyedik és az ötödik, mindkettő egy kilenced.
<sub>🖥️ képernyőn: ✓ legnagyobb tag:   a4 = a5 = (1)/(9)</sub>

▸ Ellenőrzés a szomszédokkal: a harmadik tag 3 per 29, a hatodik 6 per 56. Mindkettő kisebb egy kilencednél.
<sub>🖥️ képernyőn: Ellenőrzés: a3 = (3)/(29) ≈ 0,103,   a6 = (6)/(56) ≈ 0,107 &lt; (1)/(9) ≈ 0,111 ✓</sub>

---

## 14. dia – Gyökös rekurzió

🎙️ Hangfájl: **14**

A hatodik gyakorló feladat: a egy egyenlő 0, és a n plusz egy egyenlő gyök alatt a n plusz 6. Igazold, hogy minden tag kisebb 3-nál, és a sorozat szigorúan nő! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 6. feladat ★★★ (Gyakorló feladat): a1 = 0,      an+1 = √(an + 6)   (n ≥ 1).
Igazold teljes indukcióval, hogy 0 ≤ an &lt; 3 minden n-re, és hogy a sorozat szigorúan monoton növekvő! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az első tagok: 0, gyök 6, ami 2,45, aztán 2,91, 2,98. Közelednek a 3-hoz.
<sub>🖥️ képernyőn: [ábra: a sorozat pontjai a 3-as vonal alatt közelednek] | [ábra: új rész megjelenik] | 0;   √6 ≈ 2,45;   2,91;   2,98; …</sub>

▸ Nézzük meg a fixpontot is: L egyenlő gyök alatt L plusz 6, ahol L nemnegatív. Négyzetre emelek, aztán nullára rendezek: L négyzet mínusz L mínusz 6 egyenlő 0.
<sub>🖥️ képernyőn: L = √(L + 6)   | ( )²,  L ≥ 0 | L² = L + 6   | − L − 6 | L² − L − 6 = 0</sub>

▸ A gyökök a 3 és a mínusz 2. A mínusz 2 nem jó, mert L nemnegatív. A fixpont tehát a 3.
<sub>🖥️ képernyőn: L1 = 3 | L2 = −2   | nem jó: L ≥ 0</sub>

---

## 15. dia – 6. megoldás: indukció, majd monotonitás

🎙️ Hangfájl: **15**

Kezdőlépés: a egy egyenlő 0, ez legalább 0 és kisebb 3-nál.
<sub>🖥️ képernyőn: n = 1:   0 ≤ a1 = 0 &lt; 3 ✓</sub>

▸ Indukciós lépés: ha a k legalább 0 és kisebb 3-nál, akkor a k plusz 6 legalább 6 és kisebb 9-nél. A gyöke legalább gyök 6, ami pozitív, és kisebb 3-nál.
<sub>🖥️ képernyőn: 0 ≤ ak &lt; 3 ⟶ 6 ≤ ak + 6 &lt; 9 ⟶ 0 &lt; √6 ≤ ak+1 &lt; 3 ✓</sub>

▸ Tehát minden tag 0 és 3 között van. Most a monotonitás. A tagok nemnegatívak, ezért elég a négyzeteket összehasonlítani. A különbségük a n plusz 6 mínusz a n négyzet, szorzattá alakítva 3 mínusz a n-szer 2 plusz a n.
<sub>🖥️ képernyőn: an+1² − an² = an + 6 − an²   | szorzattá alakítás | = (3 − an)(2 + an)</sub>

▸ A 3 mínusz a n pozitív, mert a n kisebb 3-nál. A 2 plusz a n is pozitív. A szorzat pozitív, tehát a n plusz egy nagyobb, mint a n.
<sub>🖥️ képernyőn: (3 − an) &gt; 0,   (2 + an) &gt; 0   ⟶   an+1 &gt; an</sub>

▸ A sorozat tehát korlátos, 0 és 3 között van, és szigorúan monoton növekvő.
<sub>🖥️ képernyőn: ✓ 0 ≤ an &lt; 3   és   szigorúan növekvő</sub>

▸ Vigyázz: a négyzetekből csak azért következtethetünk, mert a tagok nemnegatívak. Ezt is írd le!
<sub>🖥️ képernyőn: an+12 &gt; an2 ⟶ an+1 &gt; an   csak nemnegatív tagoknál!</sub>

---

## 16. dia – Gyógyszer a szervezetben

🎙️ Hangfájl: **16**

A hetedik, a legnehezebb gyakorló feladat. Egy beteg minden reggel 100 milligramm gyógyszert vesz be. A szervezete egy nap alatt a gyógyszer 40 százalékát lebontja. Legyen a n a gyógyszer mennyisége közvetlenül az n-edik bevétel után. a) Add meg a rekurziót és a zárt alakot! b) Hányadik bevétel után lesz először több 240 milligrammnál? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 7. feladat ★★★ (Gyakorló feladat): Egy beteg minden reggel 100 mg gyógyszert vesz be. A szervezete egy nap alatt a benne lévő gyógyszer 40%-át lebontja.
Legyen an a gyógyszer mennyisége (mg) közvetlenül az n-edik bevétel után.
a) Add meg a sorozatot rekurzióval és zárt alakban!      b) Hányadik bevétel után lesz először több 240 mg-nál? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az első bevétel után 100 milligramm van. Egy nap alatt 60 százaléka marad, aztán jön az új 100. Tehát a n plusz egy egyenlő 0,6-szor a n plusz 100.
<sub>🖥️ képernyőn: a1 = 100,      an+1 = 0,6 · an + 100</sub>

---

## 17. dia – 7. a): rekurzióból zárt alak

🎙️ Hangfájl: **17**

A fixpont: c egyenlő 0,6c plusz 100. Kivonok 0,6c-t: 0,4c egyenlő 100. Osztok 0,4-del: c egyenlő 250.
<sub>🖥️ képernyőn: [ábra: a gyógyszer mennyiségének pontjai, a 250-es vonal alatt közelednek] | [ábra: új rész megjelenik] | c = 0,6c + 100   | − 0,6c | 0,4c = 100   | : 0,4 | c = 250</sub>

▸ A b n egyenlő a n mínusz 250 mértani sorozat, a hányadosa 0,6, az első tagja 100 mínusz 250, az mínusz 150.
<sub>🖥️ képernyőn: bn = an − 250:   b1 = −150,   bn = −150 · 0,6n−1</sub>

▸ Zárt alakban: a n egyenlő 250 mínusz 150-szer 0,6 az n mínusz egyediken. Ellenőrzés: a kettő 250 mínusz 90, az 160, és a rekurzióból is 60 plusz 100.
<sub>🖥️ képernyőn: an = 250 − 150 · 0,6n−1 | Ellenőrzés: a2 = 250 − 90 = 160 = 0,6 · 100 + 100 ✓</sub>

---

## 18. dia – 7. b): mikor lesz több 240 mg-nál?

🎙️ Hangfájl: **18**

A b rész: 250 mínusz 150-szer 0,6 az n mínusz egyediken nagyobb 240-nél. Kivonok 250-et: a jobb oldalon mínusz 10 lesz.
<sub>🖥️ képernyőn: 250 − 150 · 0,6ⁿ⁻¹ &gt; 240   | − 250 | −150 · 0,6ⁿ⁻¹ &gt; −10   | : (−150),  a jel megfordul</sub>

▸ Osztok mínusz 150-nel, ezért a jel megfordul: 0,6 az n mínusz egyediken kisebb egy tizenötödnél. Veszem mindkét oldal tízes alapú logaritmusát. Az lg szigorúan nő, a jel marad.
<sub>🖥️ képernyőn: 0,6ⁿ⁻¹ &lt; (1)/(15)   | mindkét oldal lg-ja | (n − 1) · lg 0,6 &lt; lg (1)/(15)   | : lg 0,6 &lt; 0,  a jel megfordul</sub>

▸ A kitevő lejött szorzónak. Osztok lg 0,6-del. Vigyázz, ez negatív, ezért fordul a jel! n mínusz 1 nagyobb, mint kb. 5,3. Hozzáadok 1-et: n nagyobb, mint kb. 6,3. Az n egész, tehát legalább 7.
<sub>🖥️ képernyőn: n − 1 &gt; 5,3   | + 1   (kerekítve) | n &gt; 6,3   | n egész, tehát n ≥ 7</sub>

▸ A hetedik bevétel után lesz először több 240 milligrammnál. Ellenőrzés: a hatodik után 238,3, a hetedik után 243 milligramm.
<sub>🖥️ képernyőn: ✓ b) a 7. bevétel után | Ellenőrzés: a6 ≈ 238,3 &lt; 240,   a7 ≈ 243,0 &gt; 240 ✓</sub>

---

## 19. dia – Mire figyelj?

🎙️ Hangfájl: **19**

Nézzük, mit tanultunk! Tört alakú sorozatnál bontsd szét a törtet: a monotonitás, a korlát és a határérték is leolvasható.
<sub>🖥️ képernyőn: (n + 4)/(n) = 1 + (4)/(n),      (2 + 2πn)/(n) = (2)/(n) + 2π</sub>

▸ Rekurzív sorozatnál: fixpont, indukció a korlátra, és abból a monotonitás.
<sub>🖥️ képernyőn: rekurzió: fixpont ⟶ indukció (korlát) ⟶ monotonitás</sub>

▸ Ha ismeretlen az első tag, fejezz ki mindent vele, és keress egy egyenletet.
<sub>🖥️ képernyőn: ismeretlen a1: minden tag a1-gyel, aztán egyenlet</sub>

▸ És mindig nézd meg, milyen előjelű a tag, mielőtt hányadossal vagy négyzettel dolgozol.
<sub>🖥️ képernyőn: hányados, négyzetre emelés: csak pozitív (nemnegatív) tagoknál!</sub>

---

## 20. dia – Összegzés és házi kihívás

🎙️ Hangfájl: **20**

Ügyes voltál: négy emelt szintű érettségi feladat, 15 pont, és három gyakorló feladat! Jöjjön a házi kihívás: a egy egyenlő 1, és a n plusz egy egyenlő a n per 1 plusz a n. Számold ki az első tagokat, sejtsd meg a képletet, és igazold teljes indukcióval!
<sub>🖥️ képernyőn: Feladat ★★★ (Gyakorló feladat): a1 = 1,      an+1 = (an)/(1 + an).
Számítsd ki az első négy tagot, sejtsd meg az an képletét, és igazold teljes indukcióval!</sub>

▸ Segítség: az első tagok 1, egy ketted, egy harmad. Látod már?
<sub>🖥️ képernyőn: Tipp: 1,   (1)/(2),   (1)/(3),   … ⟶   an = ?</sub>

▸ A következő videóban jön a számtani sorozat. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Jöhet a számtani sorozat! 💪</sub>

---

*Becsült hossz: kb. 11 perc.*
