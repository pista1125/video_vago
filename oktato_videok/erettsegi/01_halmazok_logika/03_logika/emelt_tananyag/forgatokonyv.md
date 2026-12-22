# Matematikai logika – emelt szint – forgatókönyv

*Érettségi · Emelt szint · 1. Halmazok és logika*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 55 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–11. dia)

---

## 01. dia – Személyes bevezető (kamerába)

🎥 Videófájl: **01** (pl. `01.mp4`)  ·  ⏱️ kb. 55 másodperc

**Felvételi tippek:**
- **Fekvő** telefonnal vegyél fel (16:9), szemmagasságban, és nézz a kamerába, ne a kijelzőre.
- **Ülj vagy állj a kép bal oldalára** (kb. a bal kétharmadába). A jobb oldalon jelennek meg a feliratok és az emojik, így nem takarnak ki.
- A fény elölről vagy oldalról jöjjön (pl. ablak felől), ne a hátad mögül.
- Mosolyogj, és beszélj lazán, mintha a tanítványaidhoz szólnál az óra elején. Nem kell szó szerint felmondani.
- A **▸** jelnél itt is tarts egy kb. 1 másodperces szünetet: ilyenkor vált a felirat melletted.
- Az elején és a végén tarts 1–2 másodperc csendet, ott lesz a vágás.

**Szöveg:**

Szia! István vagyok, matematikatanár. Ez a videó az emelt szintű érettségire készülőknek szól, a témánk a matematikai logika.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár · 🎓 Emelt szint</sub>

▸ Egy híres fejtörővel kezdünk! Négy kártya fekszik az asztalon. Az egyik oldalukon betű van, a másikon szám. Ezt látod: A, K, 4, 7. Az állítás: ha az egyik oldalon magánhangzó van, akkor a másikon páros szám. Melyik kártyákat kell megfordítanod, hogy kiderüljön, igaz-e?
<sub>🖥️ melletted: a ceruza felírja: A     K     4     7 · Ha magánhangzó ⟹ páros szám</sub>

▸ Vigyázz, a legtöbben elrontják! Döntsd el most, és a videó közben kiderül, jól választottál-e.
<sub>🖥️ melletted: 🤔</sub>

▸ Ma átnézzük, hogyan kell tagadni a „ha, akkor” állítást, mi az a kontrapozíció, mit jelent a szükséges és az elégséges feltétel, és a végén a kizáró vagyot és a De Morgan-azonosságokat.
<sub>🖥️ melletted: témalista „📋 Mai témák”: 1. A „ha–akkor” tagadása · 2. Kontrapozíció · 3. Szükséges és elégséges · 4. Kizáró „vagy”, De Morgan (egyenként jelennek meg, ahogy mondod)</sub>

▸ Füzetet, tollat elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Miben több az emelt szint?

🎙️ Hangfájl: **02**

A logika emelt szinten is a biztos pontok közé tartozik. Többnyire az első feladatok egyikében bújik meg, 3–4 pontért.
<sub>🖥️ képernyőn: Biztos pontok: Gyakran az I. rész első feladataiban, 3–4 pontos kérdésként</sub>

▸ Kérhetik, hogy fogalmazd meg egy állítás megfordítását, és döntsd el, igaz-e.
<sub>🖥️ képernyőn: megfordítás + logikai érték + indoklás</sub>

▸ Itt már logikai jelekkel is találkozol. Ezeket ismerned kell!
<sub>🖥️ képernyőn: jelek:   ¬ nem      ∧ és      ∨ vagy      ⟹ ha–akkor      ⟺ pontosan akkor</sub>

▸ És a logika adja a bizonyítások nyelvét is, erre a következő videóban nagy szükségünk lesz.
<sub>🖥️ képernyőn: a bizonyítások nyelve</sub>

---

## 03. dia – A „ha A, akkor B” átírása

🎙️ Hangfájl: **03**

Emlékszel? A „ha A, akkor B” egyetlen esetben hamis: ha A igaz, de B hamis. Nézzük mellette a „nem A vagy B” állítást!
<sub>🖥️ képernyőn: A · B · A ⟹ B · ¬A ∨ B</sub>

▸ Ha mindkettő igaz, akkor mindkét oszlop igaz.
<sub>🖥️ képernyőn: I · I · I · I</sub>

▸ Ha A igaz és B hamis, akkor a „nem A” is hamis, a B is. Mindkét oszlop hamis.
<sub>🖥️ képernyőn: I · H · H · H</sub>

▸ Ha pedig A hamis, akkor a „nem A” igaz, tehát mindkét oszlop igaz.
<sub>🖥️ képernyőn: H · I · I · I | H · H · I · I</sub>

▸ A két oszlop teljesen egyezik. Tehát a „ha A, akkor B” ugyanazt jelenti, mint a „nem A vagy B”.
<sub>🖥️ képernyőn: A ⟹ B   ugyanaz, mint   ¬A ∨ B</sub>

---

## 04. dia – Hogyan tagadjuk a „ha–akkor”-t?

🎙️ Hangfájl: **04**

Az állítás: ha esik az eső, akkor viszek esernyőt. Mi a tagadása?
<sub>🖥️ képernyőn: Ha esik az eső, akkor viszek esernyőt.</sub>

▸ Sokan azt mondják: ha esik az eső, akkor nem viszek esernyőt. Ez hibás! Ha nem esik, ez is igaz, és az eredeti is igaz, a kettő tehát nem egymás tagadása.
<sub>🖥️ képernyőn: Ha esik az eső, akkor nem viszek esernyőt. [Hibás]</sub>

▸ Mikor szegem meg, amit mondtam? Ha esik az eső, és mégsem viszek esernyőt. Ez a helyes tagadás.
<sub>🖥️ képernyőn: Esik az eső, és nem viszek esernyőt. [Helyes]</sub>

▸ Figyeld meg: a „ha, akkor” tagadásában már nincs „ha”! „És” lesz belőle.
<sub>🖥️ képernyőn: A „ha–akkor” tagadása: ¬(A ⟹ B)   =   A ∧ ¬B      „A, és mégsem B”</sub>

---

## 05. dia – Megfordítás és kontrapozíció

🎙️ Hangfájl: **05**

Induljunk ki egy igaz állításból: ha egy szám osztható 10-zel, akkor páros.
<sub>🖥️ képernyőn: Ha egy szám osztható 10-zel, akkor páros.      A ⟹ B [Igaz]</sub>

▸ A megfordítása, vagyis amikor csak megcseréljük a két részt, hamis. A 4 páros, de 10-zel nem osztható.
<sub>🖥️ képernyőn: Megfordítás: ha páros, akkor osztható 10-zel.      B ⟹ A [Hamis]</sub>

▸ És ha megcseréljük, és mindkettőt tagadjuk is? Ha egy szám nem páros, akkor nem osztható 10-zel. Ez igaz! Ezt hívjuk kontrapozíciónak.
<sub>🖥️ képernyőn: Kontrapozíció: ha nem páros, akkor nem osztható 10-zel.      ¬B ⟹ ¬A [Igaz]</sub>

▸ És ez nem véletlen! Az állítás és a kontrapozíciója mindig egyszerre igaz vagy egyszerre hamis. Ugyanazt mondják, csak más szavakkal.
<sub>🖥️ képernyőn: Kontrapozíció: A ⟹ B   és   ¬B ⟹ ¬A   mindig egyenértékű.</sub>

▸ Bizonyításnál ez aranyat ér: ha az eredeti nehéz, bizonyítsd helyette a kontrapozícióját!
<sub>🖥️ képernyőn: A megfordítás nem egyenértékű az állítással, a kontrapozíció igen!</sub>

---

## 06. dia – A videó eleji fejtörő

🎙️ Hangfájl: **06**

Most már könnyű lesz a kártyás fejtörő! Az állítás: ha magánhangzó, akkor a másik oldalon páros szám van. Melyiket kell megfordítani: A, K, 4, 7?
<sub>🖥️ képernyőn: 🃏 A fejtörő: Ha az egyik oldalon magánhangzó van, akkor a másikon páros szám. | A · K · 4 · 7</sub>

▸ Az A-t meg kell fordítani: ha páratlan szám van mögötte, az állítás megdőlt.
<sub>🖥️ képernyőn: magánhangzó: mögötte páros kell ⟶ megfordítom</sub>

▸ A K mássalhangzó, arról az állítás nem mond semmit. Nem kell.
<sub>🖥️ képernyőn: mássalhangzó: az állítás nem szól róla ⟶ nem kell</sub>

▸ A 4-nél hibáznak a legtöbben! Ha mássalhangzó van mögötte, az sem baj. Nem mondtuk, hogy páros szám mögött csak magánhangzó állhat, az a megfordítás lenne!
<sub>🖥️ képernyőn: páros: mögötte bármi lehet ⟶ nem kell</sub>

▸ A 7-et viszont meg kell fordítani! A kontrapozíció szerint ha nem páros, akkor nem magánhangzó. Ha magánhangzó van mögötte, az állítás hamis.
<sub>🖥️ képernyőn: páratlan: mögötte nem lehet magánhangzó ⟶ megfordítom</sub>

▸ A helyes válasz tehát: az A és a 7.
<sub>🖥️ képernyőn: ✓ Az A és a 7</sub>

---

## 07. dia – Szükséges és elégséges feltétel

🎙️ Hangfájl: **07**

A „ha A, akkor B” állítást úgy is mondhatjuk, hogy A elégséges feltétele B-nek: ha A teljesül, az már elég.
<sub>🖥️ képernyőn: Elégséges feltétel:  A ⟹ B: „Osztható 10-zel” elég ahhoz, hogy páros legyen.</sub>

▸ Ugyanezt B felől nézve: B szükséges feltétele A-nak, mert B nélkül A nem teljesülhet.
<sub>🖥️ képernyőn: Szükséges feltétel:  nélküle nem megy: „Páros” kell ahhoz, hogy osztható legyen 10-zel – de nem elég.</sub>

▸ Ha mindkét irány igaz, akkor a feltétel szükséges és elégséges is. Ez a „pontosan akkor”.
<sub>🖥️ képernyőn: Szükséges és elégséges:  A ⟺ B: „0-ra végződik” pontosan akkor, ha osztható 10-zel.</sub>

▸ A módszer: mindig rajzold fel a két nyilat, és külön döntsd el mindkettőt!
<sub>🖥️ képernyőn: Mindig vizsgáld meg mindkét nyilat!</sub>

---

## 08. dia – Most te jössz! – Szükséges? Elégséges?

🎙️ Hangfájl: **08**

Most te jössz! Három feltételről döntsd el, hogy szükséges-e, illetve elégséges-e! Az első: 0-ra végződik, ahhoz, hogy osztható legyen 5-tel. A második: páros, ahhoz, hogy osztható legyen 4-gyel. A harmadik: a számjegyeinek összege osztható 3-mal, ahhoz, hogy a szám osztható legyen 3-mal.
<sub>🖥️ képernyőn: Feladat ★★: Szükséges? Elégséges?
1)  „0-ra végződik”    ahhoz, hogy osztható legyen 5-tel
2)  „páros”    ahhoz, hogy osztható legyen 4-gyel
3)  „a számjegyek összege osztható 3-mal”    ahhoz, hogy osztható legyen 3-mal</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az első: ha 0-ra végződik, biztosan osztható 5-tel, tehát elég. De nem szükséges, mert az 15 is osztható 5-tel.
<sub>🖥️ képernyőn: elégséges, de nem szükséges      (15)</sub>

▸ A második: 4-gyel osztható szám biztosan páros, tehát szükséges. De nem elég, mert a 6 páros, és nem osztható 4-gyel.
<sub>🖥️ képernyőn: szükséges, de nem elégséges      (6)</sub>

▸ A harmadik: ez az oszthatósági szabály, oda-vissza igaz. Szükséges és elégséges is.
<sub>🖥️ képernyőn: szükséges és elégséges</sub>

---

## 09. dia – A kizáró „vagy”

🎙️ Hangfájl: **09**

A matematikában a „vagy” megengedő: mindkettő is teljesülhet. Van viszont egy másik is, a kizáró vagy. Így mondjuk: vagy az egyik, vagy a másik, de nem mindkettő.
<sub>🖥️ képernyőn: A · B · vagy A, vagy B   (A ⊕ B)</sub>

▸ Ha mindkettő igaz, akkor ez most hamis! Ez az egyetlen eltérés a megengedő vagyhoz képest.
<sub>🖥️ képernyőn: I · I · H</sub>

▸ Ha pontosan az egyik igaz, akkor igaz.
<sub>🖥️ képernyőn: I · H · I | H · I · I</sub>

▸ Ha egyik sem, akkor hamis.
<sub>🖥️ képernyőn: H · H · H</sub>

▸ Ha a feladatban azt olvasod, hogy „pontosan az egyik”, akkor ezt kell használni.
<sub>🖥️ képernyőn: Jelzőszavak:  „pontosan az egyik”,  „vagy…, vagy…”,  „de nem mindkettő”</sub>

---

## 10. dia – De Morgan a logikában

🎙️ Hangfájl: **10**

A halmazos videóból ismerős lehet: ha a tagadást beviszed a zárójelbe, a jel megfordul.
<sub>🖥️ képernyőn: De Morgan-azonosságok: ¬(A ∨ B) = ¬A ∧ ¬B            ¬(A ∧ B) = ¬A ∨ ¬B</sub>

▸ Példa: nem igaz, hogy kávét vagy teát kérek. Vagyis nem kérek kávét, és nem kérek teát.
<sub>🖥️ képernyőn: nem (kávé vagy tea)   =   nem kávé és nem tea</sub>

▸ A másik: nem igaz, hogy x nagyobb, mint 2, és kisebb, mint 5. A tagadása: x legfeljebb 2, vagy legalább 5.
<sub>🖥️ képernyőn: nem (x &gt; 2 és x &lt; 5)   =   x ≤ 2 vagy x ≥ 5</sub>

▸ Tipikus hiba, hogy az „és” benne marad. De olyan szám nincs, amelyik egyszerre legfeljebb 2 és legalább 5!
<sub>🖥️ képernyőn: Tagadásnál az „és”-ből „vagy” lesz, és fordítva!</sub>

---

## 11. dia – Mit vigyél magaddal?

🎙️ Hangfájl: **11**

Foglaljuk össze! A „ha A, akkor B” tagadása: A, és mégsem B.
<sub>🖥️ képernyőn: ¬(A ⟹ B)   =   A ∧ ¬B</sub>

▸ A kontrapozíció egyenértékű az állítással, a megfordítás nem.
<sub>🖥️ képernyőn: A ⟹ B   egyenértékű:   ¬B ⟹ ¬A      (a megfordítás nem!)</sub>

▸ Elégséges: ha teljesül, az elég. Szükséges: nélküle nem megy. Mindig mindkét nyilat vizsgáld!
<sub>🖥️ képernyőn: elégséges: elég      szükséges: nélküle nem megy</sub>

▸ Tagadásnál az „és” és a „vagy” helyet cserél.
<sub>🖥️ képernyőn: De Morgan:   ¬(A ∧ B) = ¬A ∨ ¬B</sub>

▸ Az érettségi feladatokat a következő, feladatmegoldó videóban oldjuk meg együtt. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Jönnek az érettségi feladatok! 💪</sub>

---

*Becsült hossz: kb. 6 perc.*
