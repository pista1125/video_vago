# Gráfok emelt szinten – forgatókönyv

*Érettségi · Emelt szint · 2. Kombinatorika és gráfok*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 35 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–18. dia)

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

Szia! István vagyok, matematikatanár. Ez a gráfok emelt szintű kiegészítője.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! Le tudod rajzolni ezt az ábrát úgy, hogy nem emeled fel a ceruzát, és egy vonalon sem mész végig kétszer? És ha igen, hányféleképpen?

▸ Próbáld ki most egy papíron! A videó közben megkapod a választ, méghozzá egy érettségi feladatban.
<sub>🖥️ melletted: ✏️ · 🔍 A válasz a videóban!</sub>

▸ Ma ezekről lesz szó: séta, út és kör, a komplementer gráf, az izomorf gráfok, és a végén négy érettségi feladat.
<sub>🖥️ melletted: témalista „📋 Mai témák”: 1. Séta, út, kör · 2. Komplementer gráf · 3. Izomorf gráfok · 4. Négy érettségi feladat (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Mit kérnek emelten?

🎙️ Hangfájl: **02**

Az alapok ugyanazok: pont, él, fokszám, és hogy a fokszámok összege az élek számának kétszerese.
<sub>🖥️ képernyőn: Amire építünk: fokszámok összege = 2 · élek száma,      n pontú fa: n − 1 él</sub>

▸ Emelten pontosabban kell beszélni: meg kell különböztetned a sétát, az utat és a kört.
<sub>🖥️ képernyőn: séta, út, körséta, kör</sub>

▸ Új fogalom a komplementer gráf és az izomorf gráfok.
<sub>🖥️ képernyőn: komplementer gráf,   izomorf gráfok</sub>

▸ A feladatok pedig szinte mindig indoklást kérnek: miért lehetséges, vagy miért nem. A tételek bizonyítása a következő videóban jön.
<sub>🖥️ képernyőn: „Lehetséges-e?”  ⟶  indoklás vagy ellenpélda</sub>

---

## 03. dia – Séta és út

🎙️ Hangfájl: **03**

Itt egy gráf, öt ponttal. Induljunk el az A pontból, és lépkedjünk az éleken!
<sub>🖥️ képernyőn: [gráf: 5 pont, 6 él]</sub>

▸ A, B, C, A, B, D. Ez séta: mehetsz, amerre akarsz, pont is, él is ismétlődhet. Az AB élen itt kétszer mentünk végig.
<sub>🖥️ képernyőn: [ábra: séta: A–B–C–A–B–D] | séta:   A–B–C–A–B–D   (bármi ismétlődhet)</sub>

▸ A, C, D, E. Ez út: minden pontot legfeljebb egyszer érintünk.
<sub>🖥️ képernyőn: [ábra: a séta élei visszakékülnek] | [ábra: út: A–C–D–E] | út:   A–C–D–E   (egyik pont sem ismétlődik)</sub>

▸ Ha két pont között van séta, akkor út is van: a fölösleges kanyarokat egyszerűen kihagyod.
<sub>🖥️ képernyőn: Ha van séta két pont között, akkor út is van: a kanyarokat kihagyod</sub>

---

## 04. dia – Körséta és kör

🎙️ Hangfájl: **04**

Ha a végén visszaérsz a kezdőpontba, körsétát tettél. Közben itt is ismétlődhet pont és él.
<sub>🖥️ képernyőn: [gráf: 5 pont, 6 él] | körséta:   visszaér a kezdőpontba</sub>

▸ Például A, C, D, E, C, B, A. Visszaértünk, de a C ponton kétszer is átmentünk. Tehát körséta, de nem kör.
<sub>🖥️ képernyőn: [ábra: körséta: A–C–D–E–C–B–A] | A–C–D–E–C–B–A:   C kétszer   ⟶   nem kör</sub>

▸ A kör ennél szigorúbb: a kezdőponton kívül semmi sem ismétlődik, és legalább három éle van. Ilyen az A, B, C, A.
<sub>🖥️ képernyőn: [ábra: a jobb oldali háromszög visszakékül] | [ábra: kör: A–B–C–A] | kör:   A–B–C–A   (semmi más nem ismétlődik)</sub>

▸ Minden kör körséta, de nem minden körséta kör.
<sub>🖥️ képernyőn: Minden kör körséta, de fordítva nem igaz!</sub>

---

## 05. dia – A komplementer gráf

🎙️ Hangfájl: **05**

Öt pont, négy él. Ez a G gráf.
<sub>🖥️ képernyőn: [gráf: 5 pont, 4 él]</sub>

▸ A komplementer gráfban ugyanezek a pontok vannak, de pontosan azok vannak összekötve, akik eddig nem voltak. Rajzoljuk be pirossal!
<sub>🖥️ képernyőn: [ábra: a hiányzó hat él pirossal] | komplementer:   ami eddig nem volt összekötve</sub>

▸ A kettő együtt a teljes gráf. Ötpontú teljes gráfnak 10 éle van: 4 meg 6, az 10.
<sub>🖥️ képernyőn: együtt a teljes gráf:   4 + 6 = 10 = (5 alatt a 2)</sub>

▸ Ezért a komplementer éleinek száma: n-szer n mínusz 1 per 2, mínusz az eredeti élek száma.
<sub>🖥️ képernyőn: ✓ a komplementer éleinek száma:   (n(n − 1))/(2) − e</sub>

---

## 06. dia – Mire jó a komplementer?

🎙️ Hangfájl: **06**

A fokszámok is kiegészítik egymást. Egy pontból összesen n mínusz 1 él indulhat. Ha d már megvan, a komplementerben n mínusz 1 mínusz d marad.
<sub>🖥️ képernyőn: fokszám a komplementerben:   (n − 1) − d</sub>

▸ Bajnokságnál ez nagyon hasznos: ha a gráf a lejátszott meccseket mutatja, a komplementere a hátralévőket.
<sub>🖥️ képernyőn: Bajnokság: G: lejátszott mérkőzések      ⟷      komplementer: hátralévő mérkőzések</sub>

▸ És akkor is, ha nagyok a fokszámok. Hat pont, és a fokszámok 5, 4, 4, 4, 4, 3? A komplementerben 0, 1, 1, 1, 1, 2. Ezt sokkal könnyebb lerajzolni!
<sub>🖥️ képernyőn: 5, 4, 4, 4, 4, 3      ⟶      0, 1, 1, 1, 1, 2</sub>

▸ Nagy fokszámok esetén tehát rajzold le előbb a komplementert!
<sub>🖥️ képernyőn: Nagy fokszámok ⟶ rajzold le a komplementert!</sub>

---

## 07. dia – Ugyanaz a gráf, másképp rajzolva

🎙️ Hangfájl: **07**

Ez egy négyzet: A, B, C, D, négy éllel.
<sub>🖥️ képernyőn: [gráf: 4 pont, 4 él]</sub>

▸ Most kicserélem B és C helyét. Egész másképp néz ki, két él keresztezi egymást. De ugyanazok vannak összekötve!
<sub>🖥️ képernyőn: [ábra: B és C helyet cserél, az élek velük mozognak] | ugyanazok a kapcsolatok, más rajz</sub>

▸ Két gráf izomorf, ha a pontjaik úgy párosíthatók, hogy az összekötött pontokból összekötött pontok lesznek.
<sub>🖥️ képernyőn: Izomorf gráfok: A pontjaik párosíthatók úgy, hogy az élek élekbe mennek át. Ugyanaz a szerkezet, legfeljebb a rajz és a nevek mások.</sub>

---

## 08. dia – Egyforma fokszámok, mégsem izomorfak

🎙️ Hangfájl: **08**

Ha két gráf izomorf, akkor ugyanannyi a pontjuk, az élük, és ugyanazok a fokszámaik. De visszafelé ez nem igaz!
<sub>🖥️ képernyőn: [gráf: 6 pont, 6 él] | hatszög:   minden fokszám 2</sub>

▸ Itt a hatszög. Átalakítom két háromszöggé: A, B, C és D, E, F. Minden fokszám megint 2, és 6 él van.
<sub>🖥️ képernyőn: [ábra: CD és FA törlése, CA és FD berajzolása: két háromszög] | két háromszög:   minden fokszám 2</sub>

▸ A hatszög összefüggő, a két háromszög nem. Tehát nem izomorfak.
<sub>🖥️ képernyőn: ✓ az egyik összefüggő, a másik nem  ⟶  nem izomorfak</sub>

▸ Ha tehát azt kell megmutatnod, hogy két gráf nem izomorf, keress olyan tulajdonságot, amiben különböznek!
<sub>🖥️ képernyőn: Nem izomorf? Keress eltérést: élszám, fokszámok, kör hossza, összefüggőség</sub>

---

## 09. dia – Van ilyen gráf? 3, 3, 3, 1

🎙️ Hangfájl: **09**

Van-e olyan négypontú egyszerű gráf, amelyben a fokszámok 3, 3, 3 és 1? Az összeg 10, páros. Eddig tehát semmi baj.
<sub>🖥️ képernyőn: [gráf: 4 pont] | 3 + 3 + 3 + 1 = 10, páros</sub>

▸ De négy pontnál a 3-as azt jelenti: mindenkivel össze van kötve. A, B és C is ilyen. Rajzoljuk be!
<sub>🖥️ képernyőn: [ábra: 6 él berajzolása] | A, B, C mindenkivel össze van kötve</sub>

▸ Ekkor viszont D is mind a hárommal össze van kötve, tehát a fokszáma 3, nem pedig 1. Ellentmondás, ilyen gráf nincs!
<sub>🖥️ képernyőn: [ábra: pontok kiemelése] | D foka is 3, nem 1   ⟶   ellentmondás</sub>

▸ A páros összeg tehát szükséges, de nem elég.
<sub>🖥️ képernyőn: A páros összeg szükséges, de nem elég!</sub>

---

## 10. dia – A videó eleji fejtörő: bejárás

🎙️ Hangfájl: **10**

És itt a videó eleji ábra, ahogy az érettségin szerepelt! Hányféleképpen járható be ez a gráf, ha minden élén pontosan egyszer kell végigmenni?
<sub>🖥️ képernyőn: [gráf: 5 pont, 6 él] | 1. feladat ★★ (2023. október · 5. c), 4 pont): Hányféleképpen járható be az ábrán látható ABCDE ötpontú gráf, ha mindegyik élén pontosan egyszer kell végighaladnunk? (A bejárás kezdőpontja a gráf egyik csúcsa.) | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Nézd a fokszámokat! A, C és D foka 2, de B és E foka 3. Egy páratlan fokú pontból nem tudsz mindig ki-be járni, ezért ott kell kezdeni vagy befejezni.
<sub>🖥️ képernyőn: [ábra: fokszámok; a két páratlan fokú pont, B és E piros]</sub>

▸ Tehát aki B-ből indul, E-be érkezik, és fordítva.
<sub>🖥️ képernyőn: B és E foka páratlan (3)   ⟶   az egyikből indulok, a másikba érkezem</sub>

---

## 11. dia – 1. megoldás: számoljuk meg!

🎙️ Hangfájl: **11**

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

## 12. dia – Két teljes gráf

🎙️ Hangfájl: **12**

Egy k pontú és egy 2k pontú teljes gráfnak összesen 697 éle van. Mennyi a k?
<sub>🖥️ képernyőn: 2. feladat ★★ (2024. május · 9. a), 5 pont): Egy k és egy 2k pontú teljes gráfnak összesen 697 éle van. Határozza meg k értékét!</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Felírjuk a két élszámot, és összeadjuk.
<sub>🖥️ képernyőn: (k(k − 1))/(2) + (2k(2k − 1))/(2) = 697</sub>

▸ Kettővel szorzunk és rendezünk: 5k négyzet mínusz 3k mínusz 1394 egyenlő nulla.
<sub>🖥️ képernyőn: 5k2 − 3k − 1394 = 0      ⟶      k = 17   vagy   k = −16,4</sub>

▸ A k pozitív egész, tehát 17. Ellenőrzés: 136 meg 561, az 697.
<sub>🖥️ képernyőn: ✓ k = 17      (136 + 561 = 697 ✓)</sub>

---

## 13. dia – Függvények fagráfja

🎙️ Hangfájl: **13**

Négy függvény egy gráf négy pontja. Kettőt akkor kötünk össze, ha van közös zérushelyük. A p elsőfokú, x meg c. Hányféleképpen választható a c úgy, hogy a gráf fa legyen?
<sub>🖥️ képernyőn: 3. feladat ★★★ (2020. október · 5. c), 5 pont): Egy négypontú gráf csúcsai a k, m, n, p függvények; két csúcsot akkor kötünk össze, ha a két függvénynek van közös zérushelye. k zérushelyei −5 és 3, m zérushelyei 3 és −3, n zérushelyei 5 és −5, és p(x) = x + c. Hányféleképpen választható meg c értéke úgy, hogy a gráf fagráf legyen?</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Segítség: előbb rajzold le a k, m, n pontokat!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 14. dia – 3. megoldás: hová kapcsolódhat a p?

🎙️ Hangfájl: **14**

K és m közös zérushelye a 3, k és n közös zérushelye a mínusz 5. M és n között nincs közös.
<sub>🖥️ képernyőn: [gráf: 4 pont] | [ábra: 2 él berajzolása] | k–m: a 3 miatt,      k–n: a −5 miatt</sub>

▸ Egy négypontú fának 3 éle van, kettő már megvan. A p-nek tehát pontosan egy éle kell, hogy legyen.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | a fához p-nek pontosan egy éle kell</sub>

▸ P egyetlen zérushelye mínusz c. Ha ez 3 volna, k-val és m-mel is össze lenne kötve, és kör keletkezne. Ha mínusz 5, akkor k-val és n-nel, az is kör.
<sub>🖥️ képernyőn: p zérushelye 3 vagy −5:   két él, kör keletkezik</sub>

▸ Ha mínusz 3, akkor csak m-mel van összekötve. Ha 5, akkor csak n-nel. Mindkettő jó!
<sub>🖥️ képernyőn: [ábra: 1 él berajzolása] | [ábra: 1 él berajzolása] | p zérushelye −3 (csak m),   vagy 5 (csak n)</sub>

▸ Tehát c kétféle lehet: 3 vagy mínusz 5.
<sub>🖥️ képernyőn: ✓ kétféleképpen:   c = 3   vagy   c = −5</sub>

---

## 15. dia – Lehetséges-e 23 mérkőzés után?

🎙️ Hangfájl: **15**

Kilenc versenyző körmérkőzést játszik. Eddig 23 mérkőzés volt. Lehetséges-e, hogy Balázs és Attila még csak egymás ellen játszott?
<sub>🖥️ képernyőn: 4. feladat ★★ (2026. május · 6. c), 4 pont): Egy tollaslabda-bajnokságban 9 versenyző indult, köztük Balázs és Attila. Bármely két versenyző pontosan egyszer játszik egymás ellen. Január végéig 23 mérkőzésre került sor. Lehetséges-e, hogy Balázs és Attila január végéig még csak az egymás elleni mérkőzésüket játszották le?</sub>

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

## 16. dia – Ugyanez a komplementerrel

🎙️ Hangfájl: **16**

Nézzük a hátralévő mérkőzések gráfját, vagyis a komplementert!
<sub>🖥️ képernyőn: Másik megoldás: nézzük a hátralévő mérkőzéseket</sub>

▸ Összesen 9 alatt a 2, azaz 36 mérkőzés lesz. 23 után még 13 van hátra.
<sub>🖥️ képernyőn: hátravan:   (9 alatt a 2) − 23 = 36 − 23 = 13</sub>

▸ De ha Balázs és Attila csak egymással játszott, akkor mindkettőjüknek 7-7 meccse hiányzik. Ez legalább 14.
<sub>🖥️ képernyőn: Balázs 7 + Attila 7 = 14 hátralévő mérkőzés kellene</sub>

▸ 14 nagyobb, mint 13, tehát nem lehetséges. Mindkét megoldás 4 pontot ér.
<sub>🖥️ képernyőn: ✓ 14 &gt; 13   ⟶   nem lehetséges</sub>

---

## 17. dia – Hogyan indokolj?

🎙️ Hangfájl: **17**

Ha a válasz igen, elég egyetlen példa: rajzold le a gráfot!
<sub>🖥️ képernyőn: „lehetséges”  ⟶  egy jó példa elég</sub>

▸ Ha a válasz nem, akkor minden esetet ki kell zárnod. Kezdd így: tegyük fel, hogy létezik ilyen. Aztán juss ellentmondásra!
<sub>🖥️ képernyőn: „nem lehetséges”  ⟶  tegyük fel, hogy igen… ellentmondás</sub>

▸ Néhány elrontott próbálkozás nem bizonyítás! Attól még lehetne egy hetedik rajz, ami jó.
<sub>🖥️ képernyőn: néhány rossz próba nem bizonyítás</sub>

▸ És mindig írd oda, melyik tételt használtad, például hogy az n pontú fának n mínusz 1 éle van.
<sub>🖥️ képernyőn: Nevezd meg a felhasznált tételt!</sub>

---

## 18. dia – Mit vigyél magaddal?

🎙️ Hangfájl: **18**

Foglaljuk össze! Sétában bármi ismétlődhet, útban egyik pont sem. A kör visszaér, és közben semmit sem ismétel.
<sub>🖥️ képernyőn: séta: bármi ismétlődhet;   út: semmi;   kör: zárt út</sub>

▸ A komplementerben az van összekötve, ami eddig nem. Bajnokságnál ezek a hátralévő meccsek.
<sub>🖥️ képernyőn: komplementer:   (n(n − 1))/(2) − e él,   fokszám (n − 1) − d</sub>

▸ Izomorf gráfoknál ugyanazok a fokszámok, de ez önmagában nem elég.
<sub>🖥️ képernyőn: izomorf ⟶ egyforma fokszámok,   de fordítva nem igaz</sub>

▸ Ma 18 pontnyi emelt feladatot oldottunk meg. A következő videóban bizonyítunk. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Ez 18 pont volt! Jöhetnek a bizonyítások! 💪</sub>

---

*Becsült hossz: kb. 9 perc.*
