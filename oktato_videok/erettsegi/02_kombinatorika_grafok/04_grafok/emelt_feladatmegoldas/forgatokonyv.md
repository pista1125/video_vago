# Gráfok – emelt szintű feladatok – forgatókönyv

*Érettségi · Emelt szint · 2. Kombinatorika és gráfok*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 35 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–19. dia)

---

## 01. dia – Személyes bevezető (kamerába)

🎥 Videófájl: **01** (pl. `01.mp4`)  ·  ⏱️ kb. 35 másodperc

**Felvételi tippek:**
- **Fekvő** telefonnal vegyél fel (16:9), szemmagasságban, és nézz a kamerába, ne a kijelzőre.
- **Ülj vagy állj a kép bal oldalára** (kb. a bal kétharmadába). A jobb oldalon jelennek meg a feliratok és az emojik, így nem takarnak ki.
- A fény elölről vagy oldalról jöjjön (pl. ablak felől), ne a hátad mögül.
- Mosolyogj, és beszélj lazán, mintha a tanítványaidhoz szólnál az óra elején. Nem kell szó szerint felmondani.
- A **▸** jelnél itt is tarts egy kb. 1 másodperces szünetet: ilyenkor vált a felirat melletted.
- Az elején és a végén tarts 1–2 másodperc csendet, ott lesz a vágás.

**Szöveg:**

Szia! István vagyok. Nyolc emelt szintű gráfos érettségi feladatot oldunk meg együtt, összesen 41 pontért.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Kezdjük egy fejtörővel! Le tudod rajzolni ezt az ábrát úgy, hogy nem emeled fel a ceruzát, és egy vonalon sem mész végig kétszer? És ha igen, hányféleképpen?

▸ Próbáld ki most egy papíron! A választ egy érettségi feladatban kapod meg.
<sub>🖥️ melletted: ✏️ · 🔍 A válasz a videóban!</sub>

▸ Lesz élszám és valószínűség, bejárás, fagráf, és két bajnokságos feladat is.
<sub>🖥️ melletted: témalista „✏️ Mai feladatok”: 1. Élszám, valószínűség · 2. Bejárás · 3. Fagráf · 4. Bajnokságok (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Két teljes gráf

🎙️ Hangfájl: **02**

Egy k pontú és egy 2k pontú teljes gráfnak összesen 697 éle van. Mennyi a k?
<sub>🖥️ képernyőn: 1. feladat ★ (2024. május · 9. a), 5 pont): Egy k és egy 2k pontú teljes gráfnak összesen 697 éle van. Határozza meg k értékét!</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 03. dia – 1. megoldás: másodfokú egyenlet

🎙️ Hangfájl: **03**

Az n pontú teljes gráfnak n-szer n mínusz 1 per 2 éle van. Felírjuk a két élszámot, az összegük 697.
<sub>🖥️ képernyőn: (k(k − 1))/(2) + (2k(2k − 1))/(2) = 697   | · 2</sub>

▸ Kettővel szorzunk, aztán kibontjuk a zárójeleket: k négyzet mínusz k, plusz 4k négyzet mínusz 2k egyenlő 1394.
<sub>🖥️ képernyőn: k(k − 1) + 2k(2k − 1) = 1394   | zárójelbontás | k² − k + 4k² − 2k = 1394   | összevonás,   − 1394</sub>

▸ Összevonunk, és elveszünk 1394-et: 5k négyzet mínusz 3k mínusz 1394 egyenlő nulla.
<sub>🖥️ képernyőn: 5k² − 3k − 1394 = 0   | megoldóképlet</sub>

▸ A megoldóképletbe írva a gyök alatt 9 meg 27 880, vagyis 27 889 áll. Ennek a gyöke 167.
<sub>🖥️ képernyőn: k = (3 ± √(9 + 27 880))/(10) | = (3 ± 167)/(10)</sub>

▸ Az egyik gyök 170 per 10, vagyis 17, a másik mínusz 164 per 10, vagyis mínusz 16,4.
<sub>🖥️ képernyőn: k1 = 17 | k2 = −16,4   | nem pozitív egész</sub>

▸ A k pozitív egész, tehát 17. Ellenőrzés: 136 meg 561, az 697.
<sub>🖥️ képernyőn: ✓ k = 17      (136 + 561 = 697 ✓)</sub>

▸ A két élszám 1-1 pont, az egyenlet 1, a rendezett alak 1, és a jó gyök kiválasztása 1.
<sub>🖥️ képernyőn: Pontozás: két élszám 2 + egyenlet 1 + rendezés 1 + k = 17 1</sub>

---

## 04. dia – Él köti össze a két csúcsot?

🎙️ Hangfájl: **04**

Ebben a nyolcpontú gráfban véletlenszerűen kiválasztunk két csúcsot. Mennyi a valószínűsége, hogy a két csúcsot él köti össze? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [gráf: 8 pont, 12 él] | 2. feladat ★ (2020. május · 3. b), 4 pont): Tekintsük az ábrán látható nyolcpontú gráfot. A gráfban véletlenszerűen kiválasztunk két csúcsot. Mennyi a valószínűsége annak, hogy a két csúcsot él köti össze a gráfban? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Két csúcsot 8 alatt a 2, vagyis 28-féleképpen választhatunk. Ez az összes eset.
<sub>🖥️ képernyőn: összes eset:   (8 alatt a 2) = 28</sub>

▸ Kedvező az, ha a két csúcs egy él két vége. Ahány él, annyi kedvező eset: számoljuk meg! 4 a négyzeté, és 8 a háromszögeké, összesen 12.
<sub>🖥️ képernyőn: [ábra: mind a 12 él zöld] | kedvező:   annyi, ahány él van   ⟶   4 + 8 = 12</sub>

▸ A valószínűség 12 per 28, vagyis 3 heted.
<sub>🖥️ képernyőn: ✓ (12)/(28) = (3)/(7) ≈ 0,429</sub>

▸ Az összes eset 1 pont, a kedvező esetek 2, a valószínűség 1.
<sub>🖥️ képernyőn: Pontozás: összes eset 1 + kedvező esetek 2 + valószínűség 1</sub>

---

## 05. dia – Racionális összegek gráfja

🎙️ Hangfájl: **05**

Egy ötpontú gráf pontjaihoz öt számot írtunk. Két pont akkor van összekötve, ha a két szám összege racionális. Hány éle van a gráfnak?
<sub>🖥️ képernyőn: 3. feladat ★★ (2022. október · 7. b), 5 pont): Egy ötpontú egyszerű gráf A, B, C, D, E pontjaihoz rendre a 3−2, 3−7, 3−12, 1 − √2 és (1)/(√2 − 1) számokat írtuk. A gráfban két pont akkor és csak akkor van éllel összekötve, ha a két ponthoz írt számok összege racionális szám. Hány éle van ennek az ötpontú gráfnak?</sub>

▸ Segítség: melyik szám racionális, és melyik nem? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 06. dia – 3. megoldás: racionális vagy sem?

🎙️ Hangfájl: **06**

Az A, B és C számok racionálisak: 1 per 3 a négyzeten, és így tovább. Két racionális szám összege racionális, tehát az A, B, C háromszög mindhárom éle megvan.
<sub>🖥️ képernyőn: [gráf: 5 pont] | [ábra: az ABC háromszög élei] | A, B, C:   (1)/(32),  (1)/(37),  (1)/(312)   racionális   ⟶   3 él</sub>

▸ D és E irracionális. Gyöktelenítsük E-t! Bővítünk gyök 2 plusz 1-gyel. A nevező 2 mínusz 1, vagyis 1 lesz, tehát E egyenlő gyök 2 plusz 1.
<sub>🖥️ képernyőn: E = (√2 + 1)/((√2 − 1)(√2 + 1))   | nevező: 2 − 1 = 1 | = √2 + 1</sub>

▸ D plusz E: 1 mínusz gyök 2, plusz gyök 2 plusz 1, az 2. Racionális! Tehát a DE él is megvan.
<sub>🖥️ képernyőn: [ábra: a DE él] | D + E = 1 − √2 + √2 + 1 | = 2   | racionális: DE él</sub>

▸ Egy racionális és egy irracionális szám összege mindig irracionális, ezért több él nincs.
<sub>🖥️ képernyőn: racionális + irracionális = irracionális   ⟶   több él nincs</sub>

▸ A gráfnak 4 éle van. Indoklás nélkül csak 2 pont járna az 5-ből!
<sub>🖥️ képernyőn: ✓ 4 éle van | Pontozás: ABC 1 + DE 2 + nincs több 1 + válasz 1</sub>

---

## 07. dia – A videó eleji fejtörő: bejárás

🎙️ Hangfájl: **07**

És itt a videó eleji ábra, ahogy az érettségin szerepelt! Hányféleképpen járható be ez a gráf, ha minden élén pontosan egyszer kell végigmenni? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [gráf: 5 pont, 6 él] | 4. feladat ★★ (2023. október · 5. c), 4 pont): Hányféleképpen járható be az ábrán látható ABCDE ötpontú gráf, ha mindegyik élén pontosan egyszer kell végighaladnunk? (A bejárás kezdőpontja a gráf egyik csúcsa.) | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Nézd a fokszámokat! A, C és D foka 2, de B és E foka 3. Egy páratlan fokú pontba többször be kell lépni, mint ahányszor ki lehet lépni belőle, vagy fordítva. Ezért ott kell kezdeni vagy befejezni.
<sub>🖥️ képernyőn: [ábra: fokszámok; a két páratlan fokú pont, B és E piros]</sub>

▸ Tehát aki B-ből indul, E-be érkezik, és fordítva.
<sub>🖥️ képernyőn: B és E foka páratlan (3)   ⟶   az egyikből indulok, a másikba érkezem</sub>

---

## 08. dia – 4. megoldás: számoljuk meg!

🎙️ Hangfájl: **08**

Induljunk B-ből! Háromféleképpen juthatok E-be: a C és D felé, az átlón, vagy az A ponton át.
<sub>🖥️ képernyőn: [gráf: 5 pont, 6 él] | B-ből E-be 3 ág:   C–D,   átló,   A</sub>

▸ Mondjuk a C, D felé mentem. E-ből vissza kell mennem B-be, ez a maradék két ágból 2 lehetőség. Az utolsó ág pedig visszavisz E-be.
<sub>🖥️ képernyőn: [ábra: egy bejárás: B–C–D–E–B–A–E] | E-ből vissza 2 ág, aztán már csak 1</sub>

▸ B-ből indulva 3-szor 2-szer 1, az 6. E-ből indulva ugyanennyi.
<sub>🖥️ képernyőn: B-ből:   3 · 2 · 1 = 6,      E-ből:   6</sub>

▸ Összesen 12 bejárás van. Sikerült legalább egyet megtalálnod?
<sub>🖥️ képernyőn: ✓ 6 + 6 = 12 bejárás</sub>

▸ Pont jár azért is, ha leírod, miért nem lehet A-ból, C-ből vagy D-ből indulni.
<sub>🖥️ képernyőn: Pontozás: indulópontok 1 + az ágak 1 + a B-ből induló bejárások 1 + végeredmény 1</sub>

---

## 09. dia – Függvények fagráfja

🎙️ Hangfájl: **09**

Négy függvény egy gráf négy pontja. Kettőt akkor kötünk össze, ha van közös zérushelyük. A p elsőfokú, x meg c. Hányféleképpen választható a c úgy, hogy a gráf fa legyen?
<sub>🖥️ képernyőn: 5. feladat ★★ (2020. október · 5. c), 5 pont): Egy négypontú gráf csúcsai a k, m, n, p függvények; két csúcsot pontosan akkor kötünk össze, ha a két függvénynek van közös zérushelye. k zérushelyei −5 és 3, m zérushelyei 3 és −3, n zérushelyei 5 és −5, a p elsőfokú függvény hozzárendelési szabálya p(x) = x + c. Hányféleképpen választható meg c értéke úgy, hogy a gráf fagráf legyen?</sub>

▸ Segítség: előbb rajzold le a k, m, n pontokat! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 10. dia – 5. megoldás: hová kapcsolódhat a p?

🎙️ Hangfájl: **10**

K és m közös zérushelye a 3, k és n közös zérushelye a mínusz 5. M és n között nincs közös.
<sub>🖥️ képernyőn: [gráf: 4 pont] | [ábra: 2 él berajzolása] | k–m: a 3 miatt,      k–n: a −5 miatt</sub>

▸ A fában nincs izolált pont, tehát p-nek kell éle. P egyetlen zérushelye mínusz c, és ez csak a 3, mínusz 3, 5 vagy mínusz 5 lehet.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | p zérushelye:   3,  −3,  5  vagy  −5</sub>

▸ Ha ez 3 volna, k-val és m-mel is össze lenne kötve, és kör keletkezne. Ha mínusz 5, akkor k-val és n-nel, az is kör.
<sub>🖥️ képernyőn: p zérushelye 3 vagy −5:   két él, kör keletkezik</sub>

▸ Ha mínusz 3, akkor csak m-mel van összekötve. Ha 5, akkor csak n-nel. Mindkettő jó!
<sub>🖥️ képernyőn: [ábra: 1 él berajzolása] | [ábra: 1 él berajzolása] | p zérushelye −3 (c = 3),   vagy 5 (c = −5)</sub>

▸ Tehát c kétféle lehet: 3 vagy mínusz 5. Minden gondolat 1 pont, az is, hogy p-nek csak egy zérushelye van.
<sub>🖥️ képernyőn: ✓ kétféleképpen:   c = 3   vagy   c = −5 | Pontozás: egy zérushely 1 + nincs izolált pont 1 + 3 és −5 kizárása 1 + c = 3 és c = −5 1 + válasz 1</sub>

---

## 11. dia – Lehetséges-e 23 mérkőzés után?

🎙️ Hangfájl: **11**

Kilenc versenyző körmérkőzést játszik. Eddig 23 mérkőzés volt. Lehetséges-e, hogy Balázs és Attila még csak egymás ellen játszott?
<sub>🖥️ képernyőn: 6. feladat ★★ (2026. május · 6. c), 4 pont): Egy tollaslabda-bajnokságban 9 versenyző indult, köztük Balázs és Attila. Bármely két versenyző pontosan egyszer játszik egymás ellen. Január végéig 23 mérkőzésre került sor. Lehetséges-e, hogy Balázs és Attila január végéig még csak az egymás elleni mérkőzésüket játszották le?</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Tegyük fel, hogy igen! Akkor a többi 22 mérkőzést a másik hét ember játszotta egymás között.
<sub>🖥️ képernyőn: tegyük fel, hogy igen   ⟶   a többi 22 mérkőzés 7 ember között volt</sub>

▸ Hét ember között legfeljebb 7 alatt a 2, vagyis 21 mérkőzés lehet.
<sub>🖥️ képernyőn: 7 ember között legfeljebb (7 alatt a 2) = 21 mérkőzés   &lt;   22</sub>

▸ Ez ellentmondás, tehát nem lehetséges.
<sub>🖥️ képernyőn: ✓ nem lehetséges</sub>

---

## 12. dia – Ugyanez a komplementerrel

🎙️ Hangfájl: **12**

Nézzük a hátralévő mérkőzések gráfját, vagyis a komplementert!
<sub>🖥️ képernyőn: Másik megoldás: nézzük a hátralévő mérkőzéseket</sub>

▸ Összesen 9 alatt a 2, azaz 36 mérkőzés lesz. 23 után még 13 van hátra.
<sub>🖥️ képernyőn: hátravan:   (9 alatt a 2) − 23 = 36 − 23 = 13</sub>

▸ De ha Balázs és Attila csak egymással játszott, akkor mindkettőjüknek 7-7 meccse hiányzik. Ez legalább 14.
<sub>🖥️ képernyőn: Balázs 7 + Attila 7 = 14 hátralévő mérkőzés kellene</sub>

▸ 14 nagyobb, mint 13, tehát nem lehetséges. Mindkét megoldás 4 pontot ér.
<sub>🖥️ képernyőn: ✓ 14 &gt; 13   ⟶   nem lehetséges | Pontozás: mindkét úton 4 pont</sub>

---

## 13. dia – Játszott-e Dóra Fanni ellen?

🎙️ Hangfájl: **13**

Hat barát pingpongbajnokságot játszik, mindenki mindenkivel egyszer. 9 mérkőzés után mindenki páratlan számú mérkőzésen van túl. András csak Bori ellen játszott, Csaba még nem játszott Ervin ellen. Játszott-e már Dóra Fanni ellen?
<sub>🖥️ képernyőn: 7. feladat ★★★ (2022. május · 8. b), 7 pont): András, Bori, Csaba, Dóra, Ervin és Fanni bajnokságán mindenki mindenki ellen egy mérkőzést játszik. 9 mérkőzés után mindegyikük páratlan számú mérkőzésen van túl. András az eddigi egyetlen meccsét Bori ellen játszotta, Csaba még nem játszott Ervin ellen. Játszott-e már Dóra Fanni ellen?</sub>

▸ Kezdd a fokszámok összegével! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 14. dia – 7. megoldás: a fokszámok

🎙️ Hangfájl: **14**

9 él van, tehát a fokszámok összege 18. Andrásé 1, a másik ötnek összesen 17 jut.
<sub>🖥️ képernyőn: [gráf: 6 pont] | [ábra: 1 él berajzolása] | 2 · 9 = 18,      B + C + D + E + F = 17</sub>

▸ Mind az öt páratlan: 1, 3 vagy 5. Ha nem lenne köztük 5-ös, legfeljebb 5-ször 3, vagyis 15 jönne ki. Tehát van 5-ös.
<sub>🖥️ képernyőn: mind páratlan; 5-ös nélkül legfeljebb 15   ⟶   van 5-ös</sub>

▸ 5-ös csak az lehet, aki Andrással is játszott, vagyis Bori.
<sub>🖥️ képernyőn: [ábra: 4 él berajzolása, pontok kiemelése] | az 5-ös András ellen is játszott   ⟶   Bori</sub>

▸ Csabára, Dórára, Ervinre és Fannira 12 marad. Egyikük sem 5-ös, tehát mindegyikük foka pontosan 3.
<sub>🖥️ képernyőn: C + D + E + F = 12,   mindegyik legfeljebb 3   ⟶   mindegyik 3</sub>

---

## 15. dia – 7. megoldás: a hiányzó él

🎙️ Hangfájl: **15**

Itt tartunk. Csaba nem játszott Ervinnel és Andrással. A 3 mérkőzése tehát Bori, Dóra és Fanni ellen volt.
<sub>🖥️ képernyőn: [gráf: 6 pont, 5 él] | [ábra: 2 él berajzolása] | Csaba:   B, D, F</sub>

▸ Ervin ugyanígy: Bori, Dóra és Fanni.
<sub>🖥️ képernyőn: [ábra: 2 él berajzolása] | Ervin:   B, D, F</sub>

▸ Most nézd Dórát! Bori, Csaba, Ervin: megvan a három mérkőzése. Több nem lehet.
<sub>🖥️ képernyőn: [ábra: pontok kiemelése] | Dóra:   B, C, E   ⟶   megvan a 3</sub>

▸ Tehát Dóra még nem játszott Fanni ellen.
<sub>🖥️ képernyőn: ✓ Dóra még nem játszott Fanni ellen</sub>

▸ Ha csak a kész gráfot rajzolod le, indoklás nélkül, 7 helyett 4 pontot kapsz.
<sub>🖥️ képernyőn: Csak a kész gráf, indoklás nélkül: 7 helyett 4 pont</sub>

---

## 16. dia – Hányat játszott Boróka?

🎙️ Hangfájl: **16**

Három kétfős csapat van: Attila és Boróka, Csaba és Dóra, Emil és Fanni. Mindenki a másik két csapat mindkét tagjával játszik egyszer. Egy adott pillanatban a többi öt játékos mind különböző számú mérkőzést játszott. Hányat játszott Boróka?
<sub>🖥️ képernyőn: 8. feladat ★★★ (2023. október · 6. c), 7 pont): A csapatok: Attila–Boróka, Csaba–Dóra, Emil–Fanni. Mindhárom csapat mindkét tagja egyszer játszik a másik két csapat mindkét tagjával (az egy csapatba tartozók nem játszanak egymás ellen). Az egyik mérkőzés után Attila megfigyelte, hogy a többi öt játékos mind különböző számú mérkőzést játszott eddig. Hány mérkőzést játszott eddig Boróka?</sub>

▸ Segítség: legfeljebb hány mérkőzése lehet valakinek? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 17. dia – 8. megoldás: ki a 4-es és ki a 0-s?

🎙️ Hangfájl: **17**

Mindenkinek legfeljebb 4 ellenfele van. Öt ember, öt különböző szám: 0, 1, 2, 3 és 4, mindegyik pontosan egyszer.
<sub>🖥️ képernyőn: [gráf: A–B, C–D, E–F csapattársak egymás alatt] | legfeljebb 4 meccs   ⟶   0, 1, 2, 3, 4 mind egyszer</sub>

▸ Aki 4-et játszott, az mindenkivel játszott, csak a csapattársával nem. A 0-s tehát csak a 4-es csapattársa lehet!
<sub>🖥️ képernyőn: a 0-s a 4-es csapattársa</sub>

▸ Boróka nem lehet a 4-es, mert az ő csapattársa Attila, és a 0-nak a többi öt között kell lennie. A 0-s sem lehet, ugyanezért. Legyen mondjuk Csaba a 4-es, akkor Dóra a 0-s.
<sub>🖥️ képernyőn: [ábra: 4 él berajzolása, pontok kiemelése] | legyen Csaba 4-es, Dóra 0-s</sub>

▸ Boróka, Emil és Fanni foka így valamilyen sorrendben 1, 2, 3.
<sub>🖥️ képernyőn: Boróka, Emil, Fanni:   1, 2, 3 valamilyen sorrendben</sub>

---

## 18. dia – 8. megoldás: 1, 2 vagy 3?

🎙️ Hangfájl: **18**

Mindhármuk játszott már Csabával, tehát egy mérkőzésük van. Ha Borókának 3 lenne, akkor Emillel és Fannival is játszott volna. Így mindkettőnek legalább 2 lenne, és senkié sem lenne 1.
<sub>🖥️ képernyőn: [gráf: 6 pont, 4 él] | Boróka 3:   Emil és Fanni is legalább 2   ⟶   nincs 1-es</sub>

▸ Ha Borókának 1 lenne, akkor sem Emillel, sem Fannival nem játszott. Így Emil és Fanni csak Csabával és Attilával játszhatott, legfeljebb kettőt, és senkié sem lenne 3.
<sub>🖥️ képernyőn: Boróka 1:   Emil és Fanni legfeljebb 2   ⟶   nincs 3-as</sub>

▸ Marad a 2. És ez lehetséges is: Emil játszott Attilával és Borókával is, Fanni csak Csabával.
<sub>🖥️ képernyőn: [ábra: 2 él berajzolása] | [ábra: pontok kiemelése] | Emil 3, Boróka 2, Fanni 1</sub>

▸ Boróka tehát 2 mérkőzést játszott. Egyetlen jó rajzért indoklás nélkül csak 2 pont járna a 7-ből!
<sub>🖥️ képernyőn: ✓ Boróka 2 mérkőzést játszott      (csak egy rajz: 7 helyett 2 pont)</sub>

---

## 19. dia – Összegzés és házi kihívás

🎙️ Hangfájl: **19**

Ügyes voltál, ez 41 pontnyi emelt szintű gráfos feladat volt! A közös recept: fokszámösszeg, a legnagyobb fokszám, és ha kell, a komplementer.
<sub>🖥️ képernyőn: recept:   fokszámösszeg ⟶ legnagyobb fokszám ⟶ komplementer</sub>

▸ És a házi kihívás, 12 pontért! Egy hattagú társaságban A-nak 5, B-nek 4, C-nek 3 ismerőse van. Hányféle lehet a D, E, F hármas ismeretségi hálója? És ha D, E, F mind ismerik egymást, hányféle lehet az egész társaság hálója?
<sub>🖥️ képernyőn: Feladat ★★★ (2021. május · 6. a), b), 12 pont): Az A, B, C, D, E, F hattagú társaságban A-nak 5, B-nek 4, C-nek 3 ismerőse van (az ismeretség kölcsönös). a) Hányféle lehet a D, E, F csoport ismeretségi hálója? b) A D, E, F csoportban mindenki ismeri a másik két személyt. Hányféle lehet a társaság ismeretségi hálója?</sub>

▸ Segítségül a b részhez: rajzold be, ami biztos, aztán bontsd két esetre: ismeri-e egymást B és C?
<sub>🖥️ képernyőn: b) Két eset: ismeri-e egymást B és C?</sub>

▸ Ellenőrzésnek elárulom: az a részben 8, a b részben 12 jön ki. A bizonyítós gráffeladatok a 2.5 feladatmegoldó videójában várnak. Ügyes voltál, szia!
<sub>🖥️ képernyőn: ✓ a) 8   b) 12      Ügyes voltál! 💪</sub>

---

*Becsült hossz: kb. 11 perc.*
