# Sorba rendezés emelt szinten – forgatókönyv

*Érettségi · Emelt szint · 2. Kombinatorika és gráfok*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 40 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–12. dia)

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

Szia! István vagyok, matematikatanár. Ez a permutáció és a variáció emelt szintű kiegészítője.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! Hat barát leül egy kerek asztalhoz. Csak az számít, kinek ki ül a jobb és a bal oldalán. Hányféleképpen ülhetnek le? Elárulom: nem 720.
<sub>🖥️ melletted: 🍽️ · a ceruza felírja: 6 ember · a ceruza felírja: 6! = 720 ?</sub>

▸ Gondolkodj rajta, a videó közben megkapod a választ!
<sub>🖥️ melletted: 🤔 · 🔍 A válasz a videóban!</sub>

▸ Ma ezekről lesz szó: honnan jönnek a képletek, mi van, ha valakik nem ülhetnek egymás mellett, hogyan számolunk kerek asztalnál, és hogyan egyszerűsítünk faktoriálisos törteket.
<sub>🖥️ melletted: témalista „📋 Mai témák”: 1. Honnan jönnek a képletek? · 2. Nem ülhetnek egymás mellett · 3. Kerek asztal · 4. Faktoriálisos törtek (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Mit kérnek emelten?

🎙️ Hangfájl: **02**

Miben más az emelt szint? Nem elég tudni a képletet, meg is kell indokolnod, miért azt használod.
<sub>🖥️ képernyőn: Emelten: A képlet mellé indoklás is kell.</sub>

▸ Itt már előfordul, hogy a blokkok és a tiltások együtt szerepelnek.
<sub>🖥️ képernyőn: blokkok, tiltott szomszédok, kerek asztal</sub>

▸ És a faktoriális algebrai kifejezésekben is megjelenik, egyenletet oldasz meg vele.
<sub>🖥️ képernyőn: faktoriálisos egyenlet:   (n + 2)! : n! = …</sub>

▸ A szóbelin pedig el kell tudnod mondani, honnan jönnek a képletek. Kezdjük ezzel!
<sub>🖥️ képernyőn: szóbelin:   honnan jönnek a képletek?</sub>

---

## 03. dia – Variáció: n! osztva (n − k)!-sal

🎙️ Hangfájl: **03**

N különböző elemből k darabot sorba rakok. Az első helyre n, a másodikra n mínusz 1 lehetőség van, és így tovább, k tényezőn át.
<sub>🖥️ képernyőn: k darab fogyó tényező:   n · (n − 1) · … · (n − k + 1)</sub>

▸ Miért egyenlő ez n faktoriális per n mínusz k faktoriálissal? Nézzük számokkal: 8-szor 7-szer 6.
<sub>🖥️ képernyőn: 8 · 7 · 6 = (8 · 7 · 6 · 5 · 4 · 3 · 2 · 1)/(5 · 4 · 3 · 2 · 1) = (8!)/(5!)</sub>

▸ Bővítettem a kimaradó tényezőkkel, 5 faktoriálissal. Ezért az osztó a kimaradók faktoriálisa.
<sub>🖥️ képernyőn: Ismétlés nélküli variáció: (n!)/((n − k)!)      (osztunk a kimaradók sorrendjével)</sub>

▸ Ha k egyenlő n, akkor a nevezőben 0 faktoriális áll. Ezért állapodtunk meg abban, hogy 0 faktoriális egyenlő 1-gyel.
<sub>🖥️ képernyőn: k = n esetén a nevező 0!, ezért kell, hogy 0! = 1 legyen</sub>

---

## 04. dia – Miért osztunk az egyformákkal?

🎙️ Hangfájl: **04**

Az ANNA szó betűi: két A és két N. Számozzuk meg őket, mintha különbözők lennének!
<sub>🖥️ képernyőn: [ábra: ANNA betűi, megszámozva]</sub>

▸ Így 4 faktoriális, vagyis 24 sorrend van. Ha most a két A-t felcserélem, ugyanazt a szót olvasod.
<sub>🖥️ képernyőn: [ábra: a két A helyet cserél: a szó ugyanaz] | számozva:   4! = 24</sub>

▸ Minden szó annyiszor szerepel, ahányféleképpen az egyformák egymás közt cserélhetők: 2 faktoriálisszor 2 faktoriális, az 4.
<sub>🖥️ képernyőn: minden szó 2! · 2! = 4-szer szerepel</sub>

▸ Tehát osztunk: 24 per 4, az 6.
<sub>🖥️ képernyőn: ✓ (4!)/(2! · 2!) = 6</sub>

▸ Így indokold a dolgozatban is: megszámozom az egyformákat, aztán osztok a cserék számával.
<sub>🖥️ képernyőn: Indoklás: megszámozom, aztán osztok a cserék számával</sub>

---

## 05. dia – Több blokk egyszerre

🎙️ Hangfájl: **05**

Három matek- és négy fizikakönyvet teszünk a polcra úgy, hogy az egy tantárgyhoz tartozók egymás mellett legyenek. Mind különböző.
<sub>🖥️ képernyőn: [ábra: három matek- és négy fizikakönyv]</sub>

▸ Két blokk van. A blokkok sorrendje 2 faktoriális.
<sub>🖥️ képernyőn: a két blokk sorrendje:   2! = 2</sub>

▸ A matekkönyvek egymás közt 3 faktoriális, a fizikakönyvek 4 faktoriális módon állhatnak.
<sub>🖥️ képernyőn: a blokkokon belül:   3! · 4! = 6 · 24</sub>

▸ Mindhárom döntés kell, szorzunk: 288.
<sub>🖥️ képernyőn: ✓ 2! · 3! · 4! = 2 · 6 · 24 = 288</sub>

---

## 06. dia – Nem ülhetnek egymás mellett

🎙️ Hangfájl: **06**

Négy fiú és három lány ül le egy sorba úgy, hogy semelyik két lány nem ül egymás mellett. Hányféleképpen?
<sub>🖥️ képernyőn: Feladat: 4 fiú, 3 lány egy sorban, semelyik két lány nem szomszédos</sub>

▸ Az ötlet: először leültetjük azokat, akikre nincs feltétel. A fiúk 4 faktoriális módon ülhetnek le.
<sub>🖥️ képernyőn: [ábra: négy fiú, köztük és a két szélen öt rés] | a fiúk sorrendje:   4! = 24</sub>

▸ Közöttük és a két szélen öt rés van. Minden résbe legfeljebb egy lány ülhet.
<sub>🖥️ képernyőn: [ábra: az öt rés kiemelése]</sub>

▸ Az első lány 5, a második 4, a harmadik 3 rés közül választhat.
<sub>🖥️ képernyőn: a lányok az 5 résbe:   5 · 4 · 3 = 60</sub>

▸ Összesen 24-szer 60, az 1440.
<sub>🖥️ képernyőn: ✓ 4! · 5 · 4 · 3 = 24 · 60 = 1440</sub>

---

## 07. dia – Egy csábító, de rossz út

🎙️ Hangfájl: **07**

Sokan így próbálják: az összesből kivonom azt, amikor a három lány egymás mellett van.
<sub>🖥️ képernyőn: 7! − 5! · 3! = 5040 − 720 = 4320</sub>

▸ Miért nem jó? Mert a semelyik kettő ellentéte nem az, hogy mind a három együtt ül, hanem az, hogy van kettő, aki egymás mellett ül.
<sub>🖥️ képernyőn: Mi az ellentéte?: „semelyik kettő nem szomszédos”  ⟷  „van két szomszédos”</sub>

▸ Így benne maradtak azok a sorok, ahol két lány egymás mellett ül, a harmadik meg külön.
<sub>🖥️ képernyőn: benne maradt:   L L F L F F F</sub>

▸ Jegyezd meg: ha semelyik kettő nem lehet szomszéd, használd a rések módszerét.
<sub>🖥️ képernyőn: Semelyik kettő nem szomszédos ⟶ rések módszere</sub>

---

## 08. dia – A videó eleji fejtörő: kerek asztal

🎙️ Hangfájl: **08**

És itt a videó eleji kérdés! Hat ember ül egy kerek asztal körül. Ha sorban ülnének, 6 faktoriális, 720 lenne.
<sub>🖥️ képernyőn: [ábra: kerek asztal hat emberrel: A, B, C, D, E, F] | sorban:   6! = 720</sub>

▸ De most csak az számít, kinek ki a szomszédja. Ha mindenki eggyel arrébb ül, minden szomszédság ugyanaz marad.
<sub>🖥️ képernyőn: [ábra: A és a két szomszédja kiemelve] | elforgatva minden szomszédság ugyanaz</sub>

▸ Hatszor fordulhatunk el így, tehát minden ülésrendet hatszor számoltunk. 720 osztva 6-tal, az 120.
<sub>🖥️ képernyőn: 720 : 6 = 120</sub>

▸ Másképp: ültess le valakit bárhová! Hozzá képest a többi öt ember 5 faktoriális módon ülhet le. Ez is 120.
<sub>🖥️ képernyőn: ✓ n ember kerek asztalnál:   (n − 1)!            5! = 120</sub>

---

## 09. dia – Kerek asztal feltétellel

🎙️ Hangfájl: **09**

Most Anna és Béla mindenképpen egymás mellett akar ülni. Kössük össze őket egy blokkba!
<sub>🖥️ képernyőn: [ábra: kerek asztal hat emberrel: A, B, C, D, E, F] | [ábra: A és B egy blokk]</sub>

▸ Így öt ülő van: a blokk és négy ember. Kerek asztalnál ez 4 faktoriális, 24.
<sub>🖥️ képernyőn: 5 „ülő” kerek asztalnál:   4! = 24</sub>

▸ A blokkon belül Anna ülhet Béla jobbján vagy balján, az kétszeres. 48.
<sub>🖥️ képernyőn: a blokkon belül 2!:   24 · 2 = 48</sub>

▸ Vigyázz, ha a székek számozottak, vagy számít, ki ül az ablaknál, akkor a forgatás már más ülésrend! Akkor a fejtörő válasza tényleg 720.
<sub>🖥️ képernyőn: Olvasd el figyelmesen!: Számozott székek ⟶ a forgatás más eset ⟶ 6! = 720</sub>

---

## 10. dia – Faktoriálisos törtek

🎙️ Hangfájl: **10**

Emelten a faktoriális algebrai kifejezésekben is megjelenik. A kulcs: a nagyobbik faktoriálist addig írd ki, amíg a kisebbik meg nem jelenik benne.
<sub>🖥️ képernyőn: (10!)/(8!) = (10 · 9 · 8!)/(8!) = 10 · 9 = 90</sub>

▸ Betűkkel ugyanígy. N plusz 1 faktoriális per n mínusz 1 faktoriális: kiírom az n plusz 1-et és az n-et, utána jön az n mínusz 1 faktoriális, azzal egyszerűsítek.
<sub>🖥️ képernyőn: ((n + 1)!)/((n − 1)!) = ((n + 1) · n · (n − 1)!)/((n − 1)!) = (n + 1) · n</sub>

▸ Most már egyenletet is meg tudsz oldani. Mennyi n, ha ez a tört 30? Az előbb láttuk, hogy a tört n plusz 1-szer n.
<sub>🖥️ képernyőn: ((n + 1)!)/((n − 1)!) = 30   | egyszerűsítés | (n + 1) · n = 30   | 30 = 6 · 5</sub>

▸ Két szomszédos egész szám szorzata 30: 6-szor 5. Tehát n egyenlő 5.
<sub>🖥️ képernyőn: n = 5</sub>

▸ A másodfokú egyenletnek van egy negatív gyöke is, a mínusz 6. De a faktoriális csak nemnegatív egészre értelmes, ezért kiesik.
<sub>🖥️ képernyőn: ✓ n = 5      (a −6 kiesik: n nemnegatív egész)</sub>

▸ Mindig ellenőrizd a végén, hogy a gyök természetes szám-e!
<sub>🖥️ képernyőn: A faktoriális csak nemnegatív egészre értelmes: ellenőrizd a gyököt!</sub>

---

## 11. dia – Most te jössz!

🎙️ Hangfájl: **11**

Most te jössz! Hét barát leül egy kerek asztalhoz, és csak az számít, kinek ki a szomszédja. Hányféleképpen ülhetnek le? És mennyi 12 faktoriális per 10 faktoriális?
<sub>🖥️ képernyőn: 7 ember kerek asztalnál:   hányféleképpen? | (12!)/(10!) = ?</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Kerek asztalnál n mínusz 1 faktoriális: 6 faktoriális, az 720. A törtben 12-szer 11 marad, az 132.
<sub>🖥️ képernyőn: ✓ 1.   6! = 720            2.   12 · 11 = 132</sub>

---

## 12. dia – Mit vigyél magaddal?

🎙️ Hangfájl: **12**

Foglaljuk össze! Minden képletben azzal osztunk, ahányszor ugyanazt számoltuk: a kimaradók, az egyformák vagy a forgatások számával.
<sub>🖥️ képernyőn: osztok azzal, ahányszor ugyanazt számoltam</sub>

▸ Egymás mellett: blokk. Semelyik kettő egymás mellett: rések.
<sub>🖥️ képernyőn: egymás mellett ⟶ blokk,      semelyik kettő ⟶ rések</sub>

▸ Kerek asztalnál n mínusz 1 faktoriális, ha csak a szomszédok számítanak.
<sub>🖥️ képernyőn: kerek asztal:   (n − 1)!   (ha csak a szomszédok számítanak)</sub>

▸ Faktoriálisos törtnél írd ki a nagyobbik első néhány tényezőjét, és egyszerűsíts.
<sub>🖥️ képernyőn: faktoriálisos tört:   írd ki, és egyszerűsíts</sub>

▸ A feladatmegoldó videóban mindezt érettségi feladatokon gyakoroljuk. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Jöhetnek az érettségi feladatok! 💪</sub>

---

*Becsült hossz: kb. 6 perc.*
