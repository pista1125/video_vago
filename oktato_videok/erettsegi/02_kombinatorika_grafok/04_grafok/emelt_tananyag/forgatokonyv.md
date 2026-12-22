# Gráfok emelt szinten – forgatókönyv

*Érettségi · Emelt szint · 2. Kombinatorika és gráfok*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 40 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–13. dia)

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

Szia! István vagyok, matematikatanár. Ez a gráfok emelt szintű kiegészítője.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! Hat ember van egy társaságban, és mindenki pontosan négy másikat ismer. Hány ismeretség van köztük? És le tudod rajzolni az ismeretségi hálót?
<sub>🖥️ melletted: 👩 👨 👧 👦 👵 👴 · a ceruza felírja: mindenki 4-et ismer</sub>

▸ Próbáld ki most egy papíron! Ha belegabalyodsz, ne aggódj: a videó közben megmutatom, hogyan lesz könnyű.
<sub>🖥️ melletted: ✏️ · 🔍 A válasz a videóban!</sub>

▸ Ma ezekről lesz szó: séta, út és kör, a komplementer gráf, az izomorf gráfok, és hogy hogyan indokolj.
<sub>🖥️ melletted: témalista „📋 Mai témák”: 1. Séta, út, kör · 2. Komplementer gráf · 3. Izomorf gráfok · 4. Hogyan indokolj? (egyenként jelennek meg, ahogy mondod)</sub>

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

▸ A feladatok pedig szinte mindig indoklást kérnek: miért lehetséges, vagy miért nem. Az érettségi feladatokat a feladatmegoldó videóban oldjuk meg, a tételek bizonyítása pedig a 2.5-ös videóban jön.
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

## 07. dia – A videó eleji fejtörő: mindenki négyet ismer

🎙️ Hangfájl: **07**

És itt a videó eleji kérdés! Hat ember, mindenki négy másikat ismer. Az ismeretségek száma a fokszámok összegének fele: 6-szor 4 per 2, az 12.
<sub>🖥️ képernyőn: [gráf: 6 pont] | ismeretségek:   (6 · 4)/(2) = 12</sub>

▸ Lerajzolni már nehezebb. Nézzük inkább a komplementert, vagyis azt, hogy ki kit nem ismer! Mindenki 5 mínusz 4, vagyis egyetlen embert nem ismer.
<sub>🖥️ képernyőn: komplementer:   mindenki (6 − 1) − 4 = 1 embert nem ismer</sub>

▸ Ez három pár! Például A nem ismeri D-t, B nem ismeri E-t, C nem ismeri F-et.
<sub>🖥️ képernyőn: [ábra: a három szaggatott piros él: AD, BE, CF – ők nem ismerik egymást]</sub>

▸ Minden más pár ismeri egymást. Ez a 12 kék él, és kész a rajz!
<sub>🖥️ képernyőn: [ábra: a többi 12 él kék] | ✓ 12 ismeretség;   a komplementer: három pár</sub>

▸ És akárhogy választod a párokat, mindig ugyanilyen szerkezetű hálót kapsz. Ezt hívjuk majd izomorfnak.
<sub>🖥️ képernyőn: Akármelyik három párt választod, ugyanaz a szerkezet jön ki</sub>

---

## 08. dia – Ugyanaz a gráf, másképp rajzolva

🎙️ Hangfájl: **08**

Ez egy négyzet: A, B, C, D, négy éllel.
<sub>🖥️ képernyőn: [gráf: 4 pont, 4 él]</sub>

▸ Most kicserélem B és C helyét. Egész másképp néz ki, két él keresztezi egymást. De ugyanazok vannak összekötve!
<sub>🖥️ képernyőn: [ábra: B és C helyet cserél, az élek velük mozognak] | ugyanazok a kapcsolatok, más rajz</sub>

▸ Két gráf izomorf, ha a pontjaik úgy párosíthatók, hogy az összekötött pontokból összekötött pontok lesznek.
<sub>🖥️ képernyőn: Izomorf gráfok: A pontjaik párosíthatók úgy, hogy az élek élekbe mennek át. Ugyanaz a szerkezet, legfeljebb a rajz és a nevek mások.</sub>

---

## 09. dia – Egyforma fokszámok, mégsem izomorfak

🎙️ Hangfájl: **09**

Ha két gráf izomorf, akkor ugyanannyi a pontjuk, az élük, és ugyanazok a fokszámaik. De visszafelé ez nem igaz!
<sub>🖥️ képernyőn: [gráf: 6 pont, 6 él] | hatszög:   minden fokszám 2</sub>

▸ Itt a hatszög. Átalakítom két háromszöggé: A, B, C és D, E, F. Minden fokszám megint 2, és 6 él van.
<sub>🖥️ képernyőn: [ábra: CD és FA törlése, CA és FD berajzolása: két háromszög] | két háromszög:   minden fokszám 2</sub>

▸ A hatszög összefüggő, a két háromszög nem. Tehát nem izomorfak.
<sub>🖥️ képernyőn: ✓ az egyik összefüggő, a másik nem  ⟶  nem izomorfak</sub>

▸ Ha tehát azt kell megmutatnod, hogy két gráf nem izomorf, keress olyan tulajdonságot, amiben különböznek!
<sub>🖥️ képernyőn: Nem izomorf? Keress eltérést: élszám, fokszámok, kör hossza, összefüggőség</sub>

---

## 10. dia – Van ilyen gráf? 3, 3, 3, 1

🎙️ Hangfájl: **10**

Van-e olyan négypontú egyszerű gráf, amelyben a fokszámok 3, 3, 3 és 1? Az összeg 10, páros. Eddig tehát semmi baj.
<sub>🖥️ képernyőn: [gráf: 4 pont] | 3 + 3 + 3 + 1 = 10, páros</sub>

▸ De négy pontnál a 3-as azt jelenti: mindenkivel össze van kötve. A, B és C is ilyen. Rajzoljuk be!
<sub>🖥️ képernyőn: [ábra: 6 él berajzolása] | A, B, C mindenkivel össze van kötve</sub>

▸ Ekkor viszont D is mind a hárommal össze van kötve, tehát a fokszáma 3, nem pedig 1. Ellentmondás, ilyen gráf nincs!
<sub>🖥️ képernyőn: [ábra: pontok kiemelése] | D foka is 3, nem 1   ⟶   ellentmondás</sub>

▸ A páros összeg tehát szükséges, de nem elég.
<sub>🖥️ képernyőn: A páros összeg szükséges, de nem elég!</sub>

---

## 11. dia – Most te jössz!

🎙️ Hangfájl: **11**

Most te jössz! Két rövid kérdés. Az első: egy 8 pontú egyszerű gráfnak 20 éle van. Hány éle van a komplementerének?
<sub>🖥️ képernyőn: 8 pontú gráf, 20 él:   hány éle van a komplementernek?</sub>

▸ A második: hét ember, mindenki pontosan öt másikat ismer. Lehetséges ez?
<sub>🖥️ képernyőn: 7 ember, mindenki pontosan 5 másikat ismer:   lehetséges?</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az első: a 8 pontú teljes gráfnak 28 éle van, tehát a komplementernek 28 mínusz 20, vagyis 8.
<sub>🖥️ képernyőn: ✓ 1.   (8 alatt a 2) − 20 = 28 − 20 = 8 él</sub>

▸ A második: a komplementerben mindenki pontosan egy embert nem ismer, vagyis a hét ember párokba állna. De hét embert nem lehet párokba állítani! Nem lehetséges. A fokszámösszeg is ezt mondja: 7-szer 5, az 35, páratlan.
<sub>🖥️ képernyőn: ✓ 2.   7 embert nem lehet párokba állítani (35 is páratlan)   ⟶   nem lehetséges</sub>

---

## 12. dia – Hogyan indokolj?

🎙️ Hangfájl: **12**

Ha a válasz igen, elég egyetlen példa: rajzold le a gráfot!
<sub>🖥️ képernyőn: „lehetséges”  ⟶  egy jó példa elég</sub>

▸ Ha a válasz nem, akkor minden esetet ki kell zárnod. Kezdd így: tegyük fel, hogy létezik ilyen. Aztán juss ellentmondásra!
<sub>🖥️ képernyőn: „nem lehetséges”  ⟶  tegyük fel, hogy igen… ellentmondás</sub>

▸ Néhány elrontott próbálkozás nem bizonyítás! Attól még lehetne egy hetedik rajz, ami jó.
<sub>🖥️ képernyőn: néhány rossz próba nem bizonyítás</sub>

▸ És mindig írd oda, melyik tételt használtad, például hogy az n pontú fának n mínusz 1 éle van.
<sub>🖥️ képernyőn: Nevezd meg a felhasznált tételt!</sub>

---

## 13. dia – Mit vigyél magaddal?

🎙️ Hangfájl: **13**

Foglaljuk össze! Sétában bármi ismétlődhet, útban egyik pont sem. A kör visszaér, és közben semmit sem ismétel.
<sub>🖥️ képernyőn: séta: bármi ismétlődhet;   út: semmi;   kör: zárt út</sub>

▸ A komplementerben az van összekötve, ami eddig nem. Bajnokságnál ezek a hátralévő meccsek.
<sub>🖥️ képernyőn: komplementer:   (n(n − 1))/(2) − e él,   fokszám (n − 1) − d</sub>

▸ Izomorf gráfoknál ugyanazok a fokszámok, de ez önmagában nem elég.
<sub>🖥️ képernyőn: izomorf ⟶ egyforma fokszámok,   de fordítva nem igaz</sub>

▸ A feladatmegoldó videóban mindezt nyolc érettségi feladaton gyakoroljuk, a bizonyítások pedig a 2.5-ös videóban jönnek. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Jöhetnek az érettségi feladatok! 💪</sub>

---

*Becsült hossz: kb. 6 perc.*
