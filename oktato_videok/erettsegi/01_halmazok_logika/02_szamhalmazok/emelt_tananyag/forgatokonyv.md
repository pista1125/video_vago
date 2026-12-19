# Részhalmazok, végtelen halmazok – emelt szint – forgatókönyv

*Érettségi · Emelt szint · 1. Halmazok és logika*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 45 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–15. dia)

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

Szia! István vagyok, matematikatanár. Ez a videó az emelt szintű érettségire készülőknek szól. Ma a végtelennel fogunk játszani!
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár · 🎓 Emelt szint</sub>

▸ Képzelj el egy szállodát, amelynek végtelen sok szobája van: 1-es, 2-es, 3-as, és így tovább. Minden szoba foglalt. Ekkor megérkezik egy új vendég. Tudsz neki szobát adni?
<sub>🖥️ melletted: 🏨 🧳 · a ceruza felírja: 1, 2, 3, 4, …  mind foglalt · nagy ?</sub>

▸ Gondolkozz rajta, a videó közben megkapod a választ!
<sub>🖥️ melletted: 🤔</sub>

▸ Ma bebizonyítjuk, hány részhalmaza van egy halmaznak. Megtanuljuk, hogyan lehet végtelen halmazokat párba állítani, és kiderül, hogy a végtelenek sem egyformák. Közben két érettségi feladatot is megoldunk.
<sub>🖥️ melletted: témalista „📋 Mai témák”: 1. A 2ⁿ bizonyítása · 2. Párba állítás · 3. Kétféle végtelen · 4. Érettségi feladatok (egyenként jelennek meg, ahogy mondod)</sub>

▸ Füzetet, tollat elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Mire kell ez az emelt érettségin?

🎙️ Hangfájl: **02**

Az írásbelin ez a téma ritkábban jön elő, de akkor szép, rövid pontokat ér. Kettőt meg is oldunk belőlük.
<sub>🖥️ képernyőn: Írásbeli: részhalmazok száma, számhalmazok – ritkább, de rövid</sub>

▸ A szóbelin viszont a halmazok számosságáról is lehet beszélni, és ott a bizonyítás a lényeg.
<sub>🖥️ képernyőn: Szóbeli: számosság, végtelen halmazok – itt a gondolatmenet számít</sub>

▸ Ezért ebben a videóban a magyarázatokra figyelj! Próbáld meg a végén a saját szavaiddal elmondani őket!
<sub>🖥️ képernyőn: Mondd el hangosan, a saját szavaiddal!</sub>

---

## 03. dia – Miért pont 2ⁿ? – Kódolás

🎙️ Hangfájl: **03**

Középszinten láttuk: n elemű halmaznak 2 az n-ediken részhalmaza van. Most bizonyítsuk is be! Minden elem mellé írjunk 1-est, ha beválasztjuk, és 0-t, ha nem.
<sub>🖥️ képernyőn: részhalmaz · a · b · c · d</sub>

▸ Például az a, c halmaz kódja 1, 0, 1, 0.
<sub>🖥️ képernyőn: {a; c} · 1 · 0 · 1 · 0</sub>

▸ Az üres halmaz kódja csupa 0, a teljes halmazé csupa 1.
<sub>🖥️ képernyőn: ∅ · 0 · 0 · 0 · 0 | {a; b; c; d} · 1 · 1 · 1 · 1</sub>

▸ Minden részhalmazhoz pontosan egy kód tartozik, és minden kódhoz pontosan egy részhalmaz. Elég tehát a kódokat megszámolni!
<sub>🖥️ képernyőn: részhalmaz   ⟷   0–1 kód      (pontosan párba állnak)</sub>

▸ Minden helyre kétféle jegy írható, és n hely van. Ez 2-szer 2-szer 2, n-szer.
<sub>🖥️ képernyőn: ✓ 2 · 2 · … · 2 = 2n      ✓</sub>

---

## 04. dia – Másik bizonyítás: egy új elem dupláz

🎙️ Hangfájl: **04**

Van egy másik, nagyon szép gondolat is. Nézzük az a, b halmazt! Négy részhalmaza van.
<sub>🖥️ képernyőn: ∅      {a}      {b}      {a; b}</sub>

▸ Most vegyünk hozzá egy új elemet, a c-t! A régi négy részhalmaz mind megmarad. És mindegyikbe bele is tehetem a c-t, így kapok még négyet.
<sub>🖥️ képernyőn: {c}      {a; c}      {b; c}      {a; b; c}</sub>

▸ Négyből nyolc lett. Egy új elem mindig megduplázza a részhalmazok számát.
<sub>🖥️ képernyőn: Új elem = duplázás: 2n + 2n = 2 · 2n = 2n+1</sub>

▸ Az üres halmaznál indulunk: annak egyetlen részhalmaza van, saját maga. Innen minden új elem dupláz. Ez valójában teljes indukció, arról külön videó is lesz!
<sub>🖥️ képernyőn: 0 elem:   20 = 1 részhalmaz, maga az ∅</sub>

---

## 05. dia – Legalább két elemű részhalmazok

🎙️ Hangfájl: **05**

Egy tipikus kérdés: egy 8 elemű halmaznak hány legalább 2 elemű részhalmaza van?
<sub>🖥️ képernyőn: Kérdés: Hány legalább 2 elemű részhalmaza van egy 8 elemű halmaznak?</sub>

▸ Összeadhatnánk a 2 eleműeket, a 3 eleműeket, és így tovább. De sokkal gyorsabb az összesből kivonni azt, ami nem kell!
<sub>🖥️ képernyőn: Ne add össze mindet! Összes − ami nem kell</sub>

▸ Összesen 2 a nyolcadikon, vagyis 256 részhalmaz van. Nem kell az üres halmaz, az 1 darab, és nem kellenek az 1 eleműek, azokból 8 van.
<sub>🖥️ képernyőn: összes: 28 = 256      0 elemű: 1      1 elemű: 8</sub>

▸ 256 mínusz 1 mínusz 8, az 247.
<sub>🖥️ képernyőn: ✓ 256 − 1 − 8 = 247</sub>

---

## 06. dia – 1. feladat: Belépőkártyák

🎙️ Hangfájl: **06**

Nézzük, hogyan kérdezték ezt az érettségin! Egy konferencián minden belépőkártyán egy ötszög látható az átlóival. Az oldalak és átlók közül valahányat megvastagítanak, akár egyet sem, akár mindet. 400 résztvevő van. Jut mindenkinek különböző kártya?
<sub>🖥️ képernyőn: 1. feladat ★ (2021. október · I. rész, 4. a), 3 pont): A belépőkártyán egy konvex ötszög és az átlói láthatók. A szakaszok közül valahányat (akár egyet sem, akár az összeset) megvastagítanak, így különböző kártyák készülnek.
A konferenciának 400 résztvevője lesz. Jut-e mindenkinek különböző belépőkártya?</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az ötszögnek 5 oldala és 5 átlója van, ez 10 szakasz.
<sub>🖥️ képernyőn: 5 oldal + 5 átló = 10 szakasz</sub>

▸ Mindegyik vagy vastag, vagy nem: két lehetőség. Ez pontosan a 0–1 kód! Összesen 2 a tizediken, vagyis 1024 kártya.
<sub>🖥️ képernyőn: 210 = 1024 különböző kártya</sub>

▸ 1024 több, mint 400, tehát igen, mindenkinek jut.
<sub>🖥️ képernyőn: ✓ 1024 &gt; 400   ⟹   igen, jut</sub>

---

## 07. dia – A végtelen szálloda

🎙️ Hangfájl: **07**

És most a videó eleji kérdés! Végtelen sok szoba, mind foglalt, és jön egy új vendég. Van megoldás?
<sub>🖥️ képernyőn: 🏨 A fejtörő: Végtelen sok szoba, mind foglalt. Tudsz szobát adni egy új vendégnek?</sub>

▸ Van! Kérj meg mindenkit, hogy költözzön eggyel nagyobb számú szobába! Az 1-esből a 2-esbe, a 2-esből a 3-asba, és így tovább.
<sub>🖥️ képernyőn: régi szoba · 1 · 2 · 3 · 4 · 5 · … | új szoba · 2 · 3 · 4 · 5 · 6 · …</sub>

▸ Mindenkinek jut szoba, mert minden számnál van eggyel nagyobb. Az 1-es szoba pedig felszabadul.
<sub>🖥️ képernyőn: ✓ Igen!   n ⟶ n + 1,   és az 1-es szoba üres lesz</sub>

▸ Véges szállodában ez nem menne, mert az utolsó szobából nincs hová költözni. A végtelen halmazok másképp viselkednek, mint a végesek!
<sub>🖥️ képernyőn: Ez a Hilbert-szálloda. Véges szállodában az utolsó vendég kint maradna.</sub>

---

## 08. dia – Mikor van „ugyanannyi” elem?

🎙️ Hangfájl: **08**

Honnan tudod, hogy egy teremben ugyanannyi szék van, mint ember? Nem kell megszámolni: ha mindenki ül, és nincs üres szék, akkor ugyanannyi. Ez a párba állítás.
<sub>🖥️ képernyőn: Egyenlő számosság: Két halmaz elemei párba állíthatók: mindenkinek pontosan egy párja van, és senki sem marad ki.</sub>

▸ Ez végtelen halmazokra is működik. Állítsuk párba a természetes számokat a páros természetes számokkal! Minden számhoz a kétszeresét rendeljük.
<sub>🖥️ képernyőn: ℕ · 0 · 1 · 2 · 3 · 4 · … | páros · 0 · 2 · 4 · 6 · 8 · …</sub>

▸ Mindenkinek van párja, és senki sem maradt ki. Tehát ugyanannyi páros szám van, mint ahány természetes szám, pedig a párosak csak a felét alkotják!
<sub>🖥️ képernyőn: n ⟷ 2n      ugyanolyan számosságú, pedig valódi részhalmaz!</sub>

▸ Véges halmazzal ilyet nem lehet csinálni. Végtelennel mindig!
<sub>🖥️ képernyőn: Egy végtelen halmaz párba állítható egy valódi részhalmazával.</sub>

---

## 09. dia – Egész számból is ugyanannyi van

🎙️ Hangfájl: **09**

És az egész számokkal mi a helyzet? Azok mindkét irányban végtelenek. Ha először az összes pozitívat sorolnánk fel, sosem jutnánk el a negatívokig.
<sub>🖥️ képernyőn: 0, 1, 2, 3, 4, …, −1, −2, …      a negatívokig sosem érünk el</sub>

▸ Ugráljunk inkább felváltva! 0, 1, mínusz 1, 2, mínusz 2, és így tovább.
<sub>🖥️ képernyőn: sorszám · 0 · 1 · 2 · 3 · 4 · … | ℤ · 0 · 1 · −1 · 2 · −2 · …</sub>

▸ Így minden egész szám sorra kerül, mindegyik pontosan egyszer. Az egész számok is sorba rendezhetők.
<sub>🖥️ képernyőn: Minden egész szám pontosan egyszer kerül sorra.</sub>

▸ Az olyan végtelen halmazt, amelynek az elemei így megsorszámozhatók, megszámlálhatóan végtelennek nevezzük.
<sub>🖥️ képernyőn: Megszámlálhatóan végtelen: Az elemei sorszámozhatók: párba állítható a természetes számokkal.</sub>

---

## 10. dia – A racionális számok is sorba rendezhetők

🎙️ Hangfájl: **10**

Most valami igazán meglepő! Két tört között mindig végtelen sok másik tört van. Mégis sorba lehet rendezni az összeset! Írjuk a pozitív törteket táblázatba: a sor a számláló, az oszlop a nevező.
<sub>🖥️ képernyőn: 1/1 · 1/2 · 1/3 · 1/4 · … | 2/1 · 2/2 · 2/3 · 2/4 · … | 3/1 · 3/2 · 3/3 · 3/4 · …</sub>

▸ Ha soronként haladnánk, az első sor végére sosem érnénk el. Haladjunk ezért átlósan! Előbb azok, ahol a számláló és a nevező összege 2, aztán ahol 3, aztán ahol 4.
<sub>🖥️ képernyőn: átlósan:   1/1  |  1/2,  2/1  |  1/3,  2/2,  3/1  |  …</sub>

▸ Ami egyszerűsíthető, azt kihagyjuk, mert már szerepelt. A 2 ketted például ugyanaz, mint az 1.
<sub>🖥️ képernyőn: az ismétlődőket átugorjuk:   2/2 = 1/1</sub>

▸ Minden átló véges, ezért minden tört sorra kerül. A 0-val és a negatívokkal ugyanúgy felváltva bánunk el, mint az egész számoknál.
<sub>🖥️ képernyőn: ✓ A racionális számok halmaza megszámlálható.</sub>

---

## 11. dia – A valós számok viszont nem!

🎙️ Hangfájl: **11**

Akkor minden végtelen egyforma? Nem! Tegyük fel, hogy a 0 és 1 közötti összes valós számot sikerült listába írni. Mondjuk így kezdődik a lista.
<sub>🖥️ képernyőn: 0,51728… | 0,30915… | 0,88426…</sub>

▸ Készítünk egy új számot. Az első jegye legyen más, mint az első szám első jegye. A második más, mint a második szám második jegye. És így tovább! Ha 5-öst látok, 6-ost írok, különben 5-öst.
<sub>🖥️ képernyőn: 0,655…      minden jegyét átlósan megváltoztatjuk</sub>

▸ Rajta van ez a szám a listán? Az elsővel nem egyezik, mert más az első jegye. A másodikkal sem, mert más a második jegye. Egyikkel sem egyezik!
<sub>🖥️ képernyőn: Az új szám az n. számtól az n. jegyében eltér   ⟹   nincs a listán!</sub>

▸ Pedig azt állítottuk, hogy mindegyik rajta van. Ez ellentmondás, tehát ilyen lista nem létezhet.
<sub>🖥️ képernyőn: ✓ A valós számok halmaza nem megszámlálható.</sub>

---

## 12. dia – A nagy kép

🎙️ Hangfájl: **12**

Rakjuk össze! Megszámlálhatóan végtelen a természetes, az egész és a racionális számok halmaza.
<sub>🖥️ képernyőn: Megszámlálható: ℕ,   ℤ,   ℚ      (a páros számok, a prímszámok is)</sub>

▸ Nem megszámlálható a valós számok halmaza, és bármelyik intervallum, akármilyen rövid is.
<sub>🖥️ képernyőn: Nem megszámlálható: ℝ,   bármely ]a; b[ intervallum,   az irracionális számok</sub>

▸ Az irracionálisok miért? Ha azok is megszámlálhatók lennének, akkor a racionálisokkal együtt, felváltva sorolva, az összes valós számot listába tudnánk írni. Azt pedig most cáfoltuk!
<sub>🖥️ képernyőn: ℝ = ℚ ∪ (irracionálisok):   ha mindkettő listázható lenne, ℝ is az volna ⚡</sub>

▸ És ne keverd össze a hosszt a számossággal! A 0 és 1 közötti számok párba állíthatók a 0 és 5 közöttiekkel: mindenkihez az ötszörösét rendeled.
<sub>🖥️ képernyőn: ]0; 1[ ⟷ ]0; 5[      x ⟷ 5x      (a hossz más, a számosság ugyanaz)</sub>

---

## 13. dia – 2. feladat: Hová tartozik?

🎙️ Hangfájl: **13**

Jöjjön a második érettségi feladat! Az f függvény x-hez a 3 mínusz x-edik hatványát rendeli. Helyezd el a halmazábrán az f mínusz 2, az f 0,5 és az f 5 értékét!
<sub>🖥️ képernyőn: 2. feladat ★★ (2022. október · II. rész, 7. a), 3 pont): f(x) = 3−x   (x ∈ ℝ).   Helyezze el a halmazábra (ℕ, ℤ, ℚ, ℝ \ ℚ) megfelelő részeibe az f(−2), f(0,5) és f(5) függvényértékeket!</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az f mínusz 2: a 3 négyzete, az 9. Ez természetes szám.
<sub>🖥️ képernyőn: f(−2) = 32 = 9      ∈ ℕ</sub>

▸ Az f 0,5: 3 a mínusz egyketted-iken, vagyis 1 per gyök 3. Ez irracionális.
<sub>🖥️ képernyőn: f(0,5) = 3−0,5 = (1)/(√3)      ∈ ℝ \ ℚ</sub>

▸ Az f 5: 1 per 3 az ötödiken, vagyis 1 per 243. Racionális, de nem egész.
<sub>🖥️ képernyőn: f(5) = 3−5 = (1)/(243)      ∈ ℚ \ ℤ</sub>

▸ Írd oda a kiszámolt értékeket is! Indoklás nélkül a 3 pontból legfeljebb 2 jár.
<sub>🖥️ képernyőn: Pontozás: értékenként 1 pont; számolás nélkül legfeljebb 2</sub>

---

## 14. dia – Ugyanennek a feladatnak a b) része

🎙️ Hangfájl: **14**

A b) rész is ide tartozik. Egy ötpontú gráf pontjaihoz öt számot írtak. Két pontot akkor kötünk össze, ha a két szám összege racionális. Hány él van?
<sub>🖥️ képernyőn: 2. feladat ★★★ (2022. október · II. rész, 7. b), 5 pont): Egy ötpontú egyszerű gráf A, B, C, D, E pontjaihoz rendre a 3−2, 3−7, 3−12, 1 − √2 és (1)/(√2 − 1) számokat írtuk. Két pont akkor és csak akkor van összekötve, ha a számok összege racionális. Hány éle van a gráfnak?</sub>

▸ Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

▸ Az első három szám racionális. Két racionális szám összege is racionális, tehát A, B és C között megvan mind a 3 él.
<sub>🖥️ képernyőn: A, B, C racionális   ⟹   3 él</sub>

▸ D és E irracionális. Gyöktelenítsük E-t! Gyök 2 plusz 1 lesz belőle. D és E összege 1 mínusz gyök 2 plusz gyök 2 plusz 1, az 2. Racionális! Ez még egy él.
<sub>🖥️ képernyőn: E = √2 + 1   ⟹   D + E = (1 − √2) + (√2 + 1) = 2   ⟹   1 él</sub>

▸ Racionális és irracionális összege mindig irracionális, tehát több él nincs. Összesen 4.
<sub>🖥️ képernyőn: ✓ rac. + irrac. = irrac.   ⟹   összesen 4 él</sub>

---

## 15. dia – Mit vigyél magaddal?

🎙️ Hangfájl: **15**

Foglaljuk össze! A 2 az n-ediken bizonyítása: 0–1 kód, vagy az új elem dupláz.
<sub>🖥️ képernyőn: 2n részhalmaz:   0–1 kód,   vagy „az új elem dupláz”</sub>

▸ Legalább típusú kérdésnél az összesből vond ki, ami nem kell!
<sub>🖥️ képernyőn: „legalább”:   összes − ami nem kell</sub>

▸ Két halmaz számossága egyenlő, ha az elemeik párba állíthatók.
<sub>🖥️ képernyőn: egyenlő számosság = párba állítás</sub>

▸ A racionális számok sorba rendezhetők, a valós számok nem.
<sub>🖥️ képernyőn: ℕ, ℤ, ℚ megszámlálható      ℝ nem</sub>

▸ A következő emelt szintű videóban a logikával folytatjuk. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Folytatjuk a logikával! 💪</sub>

---

*Becsült hossz: kb. 9 perc.*
