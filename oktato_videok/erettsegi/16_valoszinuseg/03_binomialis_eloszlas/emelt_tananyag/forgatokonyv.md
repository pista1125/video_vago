# Binomiális eloszlás – emelt szint – forgatókönyv

*Érettségi · Emelt szint · 16. Valószínűség*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 45 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–21. dia)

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

Szia! István vagyok, matematikatanár. Ma a binomiális eloszlásról lesz szó: ugyanazt a kísérletet sokszor megismételjük, és a sikereket számoljuk.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! Egy teszt 10 kérdésből áll, és minden kérdésnél 4 válasz közül pontosan egy jó. Te semmit sem tanultál, mindent tippelsz.
<sub>🖥️ melletted: 📝 🎲 · a ceruza felírja: 10 kérdés, 4 válasz</sub>

▸ Mekkora az esélye, hogy legalább 5 válaszod jó lesz? Tippelj most, a választ a videóban kiszámoljuk!
<sub>🖥️ melletted: 🤔 · 🔍 A válasz a videóban!</sub>

▸ Megnézzük a binomiális képletet, a legalább és legfeljebb típusú kérdéseket, a várható értéket, és azt, mikor nem szabad ezt a modellt használni.
<sub>🖥️ melletted: témalista „📋 Mai témák”: 1. A binomiális képlet · 2. Legalább, legfeljebb · 3. Várható érték és szórás · 4. Melyik modell? (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát, számológépet elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ 🧮 · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Mit kérnek emelt szinten?

🎙️ Hangfájl: **02**

A binomiális eloszlás az egyik legkiszámíthatóbb emelt szintű feladat. 2020 és 2026 között legalább hat feladatsorban ott volt.
<sub>🖥️ képernyőn: Visszatérő feladat: 2020–2026: legalább hat emelt feladatsorban szerepelt</sub>

▸ A szöveg mindig hasonló: hibás érmék, szúrágta fák, rossz töltők, megrepedt tojások. A kérdés: mennyi az esélye, hogy legfeljebb kettő, vagy legalább kettő ilyen lesz?
<sub>🖥️ képernyőn: hibás érmék, töltők, tojások: legfeljebb 2? legalább 2?</sub>

▸ Általában 4 vagy 5 pontot ér, és szinte minden pont egy-egy tag kiszámításáért jár.
<sub>🖥️ képernyőn: 4–5 pont: tagonként jár a pont</sub>

▸ A legnagyobb csapda a modell. Visszatevéssel vagy visszatevés nélkül? Rossz modellel a pontok nagy része elvész.
<sub>🖥️ képernyőn: visszatevéssel vagy visszatevés nélkül?</sub>

▸ Ezért ma nemcsak számolni tanulunk, hanem modellt választani is.
<sub>🖥️ képernyőn: Előbb a modell, utána a számológép!</sub>

---

## 03. dia – Visszatevéses mintavétel

🎙️ Hangfájl: **03**

Egy urnában 2 piros és 3 kék golyó van. Húzunk egyet, megnézzük, és visszatesszük. Ezt háromszor ismételjük.
<sub>🖥️ képernyőn: [ábra: urna 2 piros és 3 kék golyóval] | 2 piros, 3 kék, három húzás visszatevéssel</sub>

▸ Mivel mindig visszatesszük, minden húzás előtt ugyanaz van az urnában. A piros esélye mindig kétötöd, azaz 0,4.
<sub>🖥️ képernyőn: P(piros) = (2)/(5) = 0,4</sub>

▸ A kéké pedig mindig 0,6. A húzások függetlenek: az egyik nem befolyásolja a másikat.
<sub>🖥️ képernyőn: P(kék) = 1 − 0,4 = 0,6</sub>

▸ Nevezzük a pirosat sikernek! Ugyanez a modell az ismételt kockadobás, a büntetőrúgás vagy a gyártósor is, ha minden próbálkozásnál ugyanakkora a siker esélye.
<sub>🖥️ képernyőn: Binomiális modell: n független próba, mindegyikben ugyanakkora a siker esélye: p</sub>

---

## 04. dia – Pontosan két piros

🎙️ Hangfájl: **04**

Mennyi az esélye, hogy a három húzásból pontosan kettő piros? Rajzoljuk fel a fát!
<sub>🖥️ képernyőn: [ábra: háromszintű valószínűségi fa, az ágakon 0,4 és 0,6] | pontosan 2 piros a 3-ból</sub>

▸ Az első jó ág: piros, piros, kék. Az ágon szorzunk: 0,4-szer 0,4-szer 0,6, az 0,096.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | PPK:  0,4 · 0,4 · 0,6 = 0,096</sub>

▸ A második: piros, kék, piros. A harmadik: kék, piros, piros. Ugyanaz a három szám, csak más sorrendben, tehát a szorzat is ugyanaz.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | PKP és KPP:  szintén 0,096</sub>

▸ Három egyforma ág van, ezért 3-szor 0,096, az 0,288.
<sub>🖥️ képernyőn: ✓ 3 · 0,4² · 0,6 = 0,288</sub>

▸ Figyeld meg a szerkezetet: hányféle sorrend, szorozva egy sorrend valószínűségével. Ez lesz a képlet!
<sub>🖥️ képernyőn: sorrendek száma · egy sorrend valószínűsége</sub>

---

## 05. dia – A binomiális képlet

🎙️ Hangfájl: **05**

Most általánosan! n-szer próbálkozunk, minden próbálkozás p valószínűséggel sikerül. Mennyi az esélye, hogy pontosan k siker lesz?
<sub>🖥️ képernyőn: A kérdés: n próba, a siker esélye p, pontosan k siker</sub>

▸ Kell k darab siker: ez p a k-adikon. A többi, n mínusz k próba kudarc: ez 1 mínusz p az n mínusz k-adikon.
<sub>🖥️ képernyőn: egy sorrend: pk · (1 − p)n − k</sub>

▸ A sorrendek száma: az n helyből kiválasztjuk azt a k-t, ahol siker lesz. Ez n alatt a k.
<sub>🖥️ képernyőn: sorrendek száma: (n alatt a k)</sub>

▸ A kettő szorzata a binomiális képlet. Ez a függvénytáblázatban is benne van.
<sub>🖥️ képernyőn: ✓ P(X = k) = (n alatt a k) · pk · (1 − p)n − k</sub>

▸ Gyors ellenőrzés: a két kitevő összege mindig n. Ha nem annyi, elírtál valamit.
<sub>🖥️ képernyőn: k + (n − k) = n: a kitevők összege mindig n!</sub>

---

## 06. dia – Miért kell az együttható?

🎙️ Hangfájl: **06**

A leggyakoribb hiba, hogy az n alatt a k lemarad. Nézzük meg, mit veszítesz vele! 4 próba, 2 siker.
<sub>🖥️ képernyőn: [ábra: a négy próba két sikerének hat sorrendje] | 4 próbából pontosan 2 siker</sub>

▸ A két siker lehet az elején, vagy az első és a harmadik helyen, vagy az első és a negyediken.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | az első próba siker: 3 sorrend</sub>

▸ Ha az első kudarc, akkor még három lehetőség van. Összesen tehát 6.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | az első próba kudarc: 3 sorrend</sub>

▸ 4 alatt a 2 valóban 6. Ha az együttható lemarad, csak az egyik sorrendet számoltad ki, és a valódi érték hatodát kapod.
<sub>🖥️ képernyőn: ✓ (4 alatt a 2) = 6 sorrend</sub>

▸ Számológépen az nCr gombot keresd: 4, nCr, 2.
<sub>🖥️ képernyőn: Számológép: 4 nCr 2 = 6. Az együttható nélkül hatodannyi jönne ki!</sub>

---

## 07. dia – Mind a hat lehetőség együtt

🎙️ Hangfájl: **07**

Vissza az urnához, most öt húzással! A pirosak száma 0-tól 5-ig bármi lehet. Mindegyiknek kiszámoltam a valószínűségét.
<sub>🖥️ képernyőn: [ábra: binomiális eloszlás: n = 5, p = 0,4; értékek: 0,08; 0,26; 0,35; 0,23; 0,08; 0,01] | n = 5,   p = 0,4,   k = 0, 1, …, 5</sub>

▸ Például a két piros: 5 alatt a 2, az 10. Szorozva 0,4 a négyzetennel és 0,6 a köbönnel: körülbelül 0,346.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | P(X = 2) = (5 alatt a 2) · 0,4² · 0,6³ ≈ 0,346</sub>

▸ Ezt a táblázatot vagy diagramot hívjuk eloszlásnak. Az oszlopok összege 1, hiszen valamelyik érték biztosan bekövetkezik.
<sub>🖥️ képernyőn: a valószínűségek összege: 1</sub>

▸ A legmagasabb oszlop a 2-nél van. Nem véletlen: az 5 húzás 40 százaléka éppen 2.
<sub>🖥️ képernyőn: a legvalószínűbb érték n · p körül van:  5 · 0,4 = 2</sub>

---

## 08. dia – Az íjász hat lövése

🎙️ Hangfájl: **08**

Nézzünk egy tiszta példát! Egy íjász minden lövésnél 0,8 valószínűséggel talál. Hatszor lő. Mennyi az esélye, hogy pontosan ötször talál?
<sub>🖥️ képernyőn: Példa: találat esélye 0,8;   6 lövés;   pontosan 5 találat</sub>

▸ Írjuk ki a három adatot: n egyenlő 6, p egyenlő 0,8, k egyenlő 5. A mellélövés esélye 0,2.
<sub>🖥️ képernyőn: n = 6,   p = 0,8,   k = 5,   1 − p = 0,2</sub>

▸ Behelyettesítünk: 6 alatt az 5, szorozva 0,8 az ötödiken, szorozva 0,2 az elsőn.
<sub>🖥️ képernyőn: (6 alatt a 5) · 0,85 · 0,21</sub>

▸ 6-szor 0,32768-szor 0,2: körülbelül 0,393.
<sub>🖥️ képernyőn: ✓ 6 · 0,32768 · 0,2 ≈ 0,393</sub>

▸ Hihető? Hat lövésből átlagosan 4,8 találat várható, tehát az 5 tényleg gyakori eredmény. Rendben van.
<sub>🖥️ képernyőn: Hihető? 6 · 0,8 = 4,8, tehát az 5 találat gyakori. ✓</sub>

---

## 09. dia – Legfeljebb egy hibás

🎙️ Hangfájl: **09**

Egy izzó 2 százalék eséllyel hibás. 30 izzót veszünk. Mennyi a valószínűsége, hogy legfeljebb egy hibás?
<sub>🖥️ képernyőn: Példa: hibás: 2%;   30 izzó;   legfeljebb 1 hibás</sub>

▸ Legfeljebb egy, az azt jelenti: nulla vagy egy. Két esetet kell összeadni.
<sub>🖥️ képernyőn: legfeljebb 1:   k = 0 vagy k = 1</sub>

▸ Nulla hibás: mind a 30 jó, 0,98 a harmincadikon. Ez körülbelül 0,545.
<sub>🖥️ képernyőn: P(0) = 0,9830 ≈ 0,545</sub>

▸ Egy hibás: 30-szor 0,02-szer 0,98 a huszonkilencediken, körülbelül 0,334.
<sub>🖥️ képernyőn: P(1) = 30 · 0,02 · 0,9829 ≈ 0,334</sub>

▸ Az összegük 0,879. Figyelj: itt a hibás a siker! A siker csak annyit jelent, hogy azt számoljuk.
<sub>🖥️ képernyőn: ✓ 0,545 + 0,334 = 0,879</sub>

▸ Tipikus hiba, hogy a nulla kimarad az összegből. A nulla hibás is legfeljebb egy hibás!
<sub>🖥️ képernyőn: A k = 0 eset is beletartozik!</sub>

---

## 10. dia – Legalább: rövidebb úton

🎙️ Hangfájl: **10**

A legalább típusnál mindig kérdezd meg: melyik oldalon van kevesebb tag?
<sub>🖥️ képernyőn: Döntés: a kérdezett eset vagy a komplementere a rövidebb?</sub>

▸ Első példa: egy mag 0,9 valószínűséggel csírázik ki. 10 magból legalább 9? Itt csak két tag van, a 9 és a 10, tehát közvetlenül számolunk.
<sub>🖥️ képernyőn: 10 mag, p = 0,9, legalább 9:   k = 9, 10</sub>

▸ 0,387 meg 0,349, az körülbelül 0,736.
<sub>🖥️ képernyőn: 10 · 0,99 · 0,1 + 0,910 ≈ 0,387 + 0,349 = 0,736</sub>

▸ Második példa: a 30 izzóból legalább 2 hibás. Ez 2-től 30-ig 29 tag lenne! A komplementer viszont csak kettő: a 0 és az 1.
<sub>🖥️ képernyőn: 30 izzó, p = 0,02, legalább 2:   k = 2, 3, …, 30</sub>

▸ Azt már tudjuk: 0,879. Tehát 1 mínusz 0,879, az 0,121.
<sub>🖥️ képernyőn: 1 − [P(0) + P(1)] ≈ 1 − 0,879 = 0,121</sub>

▸ A legalább 2 ellentéte a legfeljebb 1, nem a legfeljebb 2. Ezen sokan elcsúsznak.
<sub>🖥️ képernyőn: „legalább 2” ellentéte: „legfeljebb 1”!</sub>

---

## 11. dia – Fordítsd le a szöveget!

🎙️ Hangfájl: **11**

Gyakoroljuk a fordítást! Négy állítás jön, 10 próbára. Döntsd el, igaz vagy hamis!
<sub>🖥️ képernyőn: 10 próba: X a sikerek száma</sub>

▸ Az első: a legalább 3 siker ellentéte a legfeljebb 2 siker. Ez igaz.
<sub>🖥️ képernyőn: „legalább 3” ellentéte: „legfeljebb 2” [Igaz]</sub>

▸ A második: a kevesebb mint 4 siker azt jelenti, hogy k 0-tól 4-ig megy. Ez hamis, mert a 4 már nem kevesebb 4-nél. Csak 3-ig megy.
<sub>🖥️ képernyőn: „kevesebb mint 4”: k = 0, 1, 2, 3, 4 [Hamis]</sub>

▸ A harmadik: pontosan 3 siker ugyanaz, mint pontosan 7 kudarc. Ez igaz, a 10 próba így oszlik meg.
<sub>🖥️ képernyőn: pontosan 3 siker = pontosan 7 kudarc [Igaz]</sub>

▸ A negyedik: ha a siker esélye egyketted, akkor a pontosan 5 siker valószínűsége is egyketted. Ez hamis! Valójában csak körülbelül 0,246.
<sub>🖥️ képernyőn: p = 0,5 esetén P(X = 5) = 0,5 [Hamis]</sub>

▸ Az 5 a legvalószínűbb érték, mégis csak minden negyedik esetben jön ki.
<sub>🖥️ képernyőn: A legvalószínűbb érték sem biztos: P(X = 5) ≈ 0,246</sub>

---

## 12. dia – A videó eleji fejtörő: a tippelt teszt

🎙️ Hangfájl: **12**

Itt a videó eleji kérdés! 10 kérdés, mindegyiknél egynegyed eséllyel találsz jót. Legalább 5 jó kell.
<sub>🖥️ képernyőn: [ábra: binomiális eloszlás: n = 10, p = 0,25; 0,06; 0,19; 0,28; 0,25; 0,15; 0,06; 0,02] | n = 10,   p = 0,25,   k ≥ 5</sub>

▸ A jó esetek: 5, 6, 7, 8, 9, 10. Ez hat tag. A komplementer 0-tól 4-ig öt tag. Majdnem mindegy, én a komplementert választom.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | komplementer:   k = 0, 1, 2, 3, 4</sub>

▸ Az öt tag: 0,056, 0,188, 0,282, 0,250 és 0,146. Az összegük 0,922.
<sub>🖥️ képernyőn: 0,056 + 0,188 + 0,282 + 0,250 + 0,146 = 0,922</sub>

▸ Marad 1 mínusz 0,922, azaz körülbelül 0,078. Nem egészen 8 százalék!
<sub>🖥️ képernyőn: ✓ 1 − 0,922 = 0,078 ≈ 7,8%</sub>

▸ Tehát 100 tippelőből csak 8 éri el a felét. Tanulni jobban megéri!
<sub>🖥️ képernyőn: 100 tippelőből kb. 8-nak sikerül. Tanulni jobban megéri! 😉</sub>

---

## 13. dia – Várható érték és szórás

🎙️ Hangfájl: **13**

Hány jó válaszra számíthat a tippelő? 10 kérdés, mindegyik negyed eséllyel jó: átlagosan 2,5.
<sub>🖥️ képernyőn: [ábra: a tippelt teszt eloszlása, a várható érték 2,5] | [ábra: új rész megjelenik] | 10 · 0,25 = 2,5</sub>

▸ Ez a binomiális eloszlás várható értéke: n-szer p. Ennyi lenne a sikerek átlagos száma, ha nagyon sokszor megismételnéd az egészet.
<sub>🖥️ képernyőn: Várható érték: E(X) = n · p</sub>

▸ A szórás azt méri, mennyire ingadozik az eredmény a várható érték körül. A képlete: gyök alatt n-szer p-szer 1 mínusz p.
<sub>🖥️ képernyőn: Szórás: D(X) = √n · p · (1 − p)</sub>

▸ A tesztnél gyök alatt 10-szer 0,25-ször 0,75, vagyis gyök 1,875. Ez körülbelül 1,37.
<sub>🖥️ képernyőn: √10 · 0,25 · 0,75 = √1,875 ≈ 1,37</sub>

▸ A várható értéknek nem kell egésznek lennie. 2,5 jó válasz persze nem lehet, de átlagnak tökéletes.
<sub>🖥️ képernyőn: A 2,5 átlag, nem kerekítjük!</sub>

---

## 14. dia – Visszatevés nélkül

🎙️ Hangfájl: **14**

Most figyelj, mert itt vész el a legtöbb pont! 20 termék között 4 hibás van. Egyszerre kiveszünk ötöt. Mennyi az esélye, hogy pontosan 1 hibás?
<sub>🖥️ képernyőn: [ábra: 20 termék, 4 hibás] | 20 termék, 4 hibás, 5-öt kiveszünk</sub>

▸ Itt nincs visszatevés. Ha egyet kivettél, megváltozik az arány, a húzások nem függetlenek. A binomiális képlet nem jó!
<sub>🖥️ képernyőn: Melyik modell?: nincs visszatevés ⟶ kombinációk hányadosa</sub>

▸ Összes eset: 20 alatt az 5, az 15 504.
<sub>🖥️ képernyőn: összes eset: (20 alatt a 5) = 15 504</sub>

▸ Kedvező: a 4 hibásból 1, és a 16 jóból 4. Ez 4-szer 1820, vagyis 7280.
<sub>🖥️ képernyőn: kedvező: (4 alatt a 1) · (16 alatt a 4) = 4 · 1820 = 7280</sub>

▸ A hányados körülbelül 0,470. Binomiálisan 0,410 jött volna ki: ez már jelentős eltérés.
<sub>🖥️ képernyőn: ✓ (7280)/(15 504) ≈ 0,470      (binomiálisan 0,410 lenne: hibás!)</sub>

---

## 15. dia – Melyik modell?

🎙️ Hangfájl: **15**

Hogyan döntsd el? Három jelet keress a szövegben!
<sub>🖥️ képernyőn: A kérdés: változik-e a siker esélye két próba között?</sub>

▸ Első: ha azt írják, visszatevéssel, vagy valaminek adott a valószínűsége, például minden dobás 0,3 eséllyel sikerül, az binomiális.
<sub>🖥️ képernyőn: „visszatevéssel” vagy „0,3 valószínűséggel” ⟶ binomiális</sub>

▸ Második: ha adott a darabszám, például 20 termékből 4 hibás, és kiveszünk néhányat, az visszatevés nélküli. Kombinációk hányadosa.
<sub>🖥️ képernyőn: „20-ból 4 hibás, kiveszünk 5-öt” ⟶ kombinációk</sub>

▸ Harmadik: ha nagyon nagy tételből veszünk keveset, és csak a százalékot ismerjük, akkor is a binomiális a jó közelítés.
<sub>🖥️ képernyőn: „több ezer darab 3%-a hibás” ⟶ binomiális közelítés</sub>

▸ Nézd meg! 2000 termékből 400 hibás, ez is 20 százalék. Ötöt kivéve a pontos érték 0,4101, a binomiális 0,4096. Szinte ugyanaz.
<sub>🖥️ képernyőn: 2000-ből 400 hibás:   pontos 0,4101,   binomiális 0,4096</sub>

▸ Nagy tételnél néhány darab kivétele alig változtat az arányon. Ezért szabad közelíteni.
<sub>🖥️ képernyőn: Nagy tétel, kis minta: a két modell majdnem egybeesik.</sub>

---

## 16. dia – Hányszor kell próbálkozni?

🎙️ Hangfájl: **16**

Hányszor dobjunk egy kockával, hogy legalább 95 százalék eséllyel legyen köztük hatos? Most az n az ismeretlen.
<sub>🖥️ képernyőn: Hány próba kell?: legalább egy hatos, legalább 0,95 valószínűséggel</sub>

▸ Legalább egy: ez a komplementer iskolapéldája. 1 mínusz öthatod az n-ediken legyen legalább 0,95. Kivonunk 1-et mindkét oldalból: mínusz öthatod az n-ediken legalább mínusz 0,05.
<sub>🖥️ képernyőn: 1 − ((5)/(6))ⁿ ≥ 0,95   | − 1 | −((5)/(6))ⁿ ≥ −0,05   | · (−1),   a jel megfordul</sub>

▸ Szorzunk mínusz 1-gyel, ezért a jel megfordul: öthatod az n-ediken legfeljebb 0,05. Vesszük mindkét oldal tízes alapú logaritmusát. Ez a függvény szigorúan növő, a jel marad. A kitevő szorzóként előre kerül.
<sub>🖥️ képernyőn: ((5)/(6))ⁿ ≤ 0,05   | lg | n · lg (5)/(6) ≤ lg 0,05   | : lg (5)/(6) &lt; 0,   a jel megfordul</sub>

▸ Vigyázz: az öthatod logaritmusa negatív, ezért az osztásnál újra megfordul a jel! n legalább 16,43.
<sub>🖥️ képernyőn: n ≥ 16,43…</sub>

▸ Mivel n egész, legalább 17 dobás kell. Ellenőrzés: 17 dobásnál 0,955, 16-nál még csak 0,946.
<sub>🖥️ képernyőn: ✓ n = 17 dobás      (16: 0,946;   17: 0,955)</sub>

▸ Itt mindig fölfelé kerekítünk, még akkor is, ha 16,1 jött volna ki.
<sub>🖥️ képernyőn: Negatív számmal osztasz: fordul a jel!   Kerekítés: fölfelé.</sub>

---

## 17. dia – Ismeretlen p

🎙️ Hangfájl: **17**

Az is előfordul, hogy a p az ismeretlen. Egy játékos 3 dobásból 0,784 valószínűséggel talál legalább egyszer. Mennyi az esélye egyetlen dobásnál?
<sub>🖥️ képernyőn: Mekkora a siker esélye?: 3 dobás, legalább 1 találat: 0,784</sub>

▸ Egy dobás egy mínusz p eséllyel megy mellé, mindhárom egy mínusz p a köbön eséllyel. Ezt levonjuk 1-ből, és ez 0,784. Hozzáadjuk mindkét oldalhoz az egy mínusz p köbét, aztán kivonunk 0,784-et.
<sub>🖥️ képernyőn: 1 − (1 − p)³ = 0,784   | + (1 − p)³ | 1 = 0,784 + (1 − p)³   | − 0,784</sub>

▸ Marad: 0,216 egyenlő egy mínusz p a köbön. Köbgyököt vonunk: 0,6 egyenlő egy mínusz p.
<sub>🖥️ képernyőn: 0,216 = (1 − p)³   | ³√ | 0,6 = 1 − p   | + p</sub>

▸ Hozzáadunk p-t, kivonunk 0,6-ot: p egyenlő 0,4.
<sub>🖥️ képernyőn: 0,6 + p = 1   | − 0,6 | p = 0,4</sub>

▸ Ellenőrzés: 1 mínusz 0,6 a köbön, az 1 mínusz 0,216, tényleg 0,784.
<sub>🖥️ képernyőn: Ellenőrzés: 1 − 0,63 = 0,784</sub>

---

## 18. dia – Két ismeretlen: n és p

🎙️ Hangfájl: **18**

Másik változat: egy binomiális eloszlás várható értéke 12, a szórásnégyzete 4,8. Mennyi n és p?
<sub>🖥️ képernyőn: Két ismeretlen: várható érték: n · p = 12      szórásnégyzet: n · p · (1 − p) = 4,8</sub>

▸ A második egyenletben ott van az n-szer p, a helyére 12-t írhatunk. 12-szer egy mínusz p egyenlő 4,8.
<sub>🖥️ képernyőn: n · p · (1 − p) = 4,8   | n · p = 12 | 12 · (1 − p) = 4,8   | : 12</sub>

▸ Osztunk 12-vel: egy mínusz p egyenlő 0,4. Hozzáadunk p-t, kivonunk 0,4-et: p egyenlő 0,6.
<sub>🖥️ képernyőn: 1 − p = 0,4   | + p,   − 0,4 | 0,6 = p</sub>

▸ Ezt visszaírjuk az elsőbe: n-szer 0,6 egyenlő 12. Osztunk 0,6-del: n egyenlő 20.
<sub>🖥️ képernyőn: n · 0,6 = 12   | : 0,6 | n = 20</sub>

▸ Ellenőrzés: 20-szor 0,6 az 12, és 12-szer 0,4 az 4,8. Mindkettő stimmel.
<sub>🖥️ képernyőn: ✓ p = 0,6,   n = 20 | Ellenőrzés: 20 · 0,6 = 12,      12 · 0,4 = 4,8</sub>

---

## 19. dia – Most te jössz!

🎙️ Hangfájl: **19**

Most te jössz! Egy gép a termékeket 0,05 valószínűséggel gyártja hibásra. 20 terméket vizsgálunk. a) Mennyi az esélye, hogy pontosan 2 hibás? b) Mennyi az esélye, hogy legalább 2 hibás? c) Mennyi a hibásak számának várható értéke és szórása? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: Feladat ★★: Egy gép minden terméket 0,05 valószínűséggel gyárt hibásra. 20 terméket vizsgálunk meg.
a)  Mennyi a valószínűsége, hogy pontosan 2 hibás?
b)  Mennyi a valószínűsége, hogy legalább 2 hibás?
c)  Mennyi a hibásak számának várható értéke és szórása? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 20. dia – A megoldás

🎙️ Hangfájl: **20**

Lássuk! Pontosan kettő: 20 alatt a 2, az 190. Szorozva 0,05 négyzetével és 0,95 a tizennyolcadikonnal: 0,189.
<sub>🖥️ képernyőn: (20 alatt a 2) · 0,05² · 0,9518 ≈ 0,189</sub>

▸ Legalább kettő: 1-ből levonjuk a nulla és az egy hibás esélyét. Nulla hibás: 0,95 a huszadikon, ez 0,3585. Egy hibás: 20-szor 0,05-ször 0,95 a tizenkilencediken, ez 0,3774. Marad körülbelül 0,264.
<sub>🖥️ képernyőn: b)   P(X ≥ 2) = 1 − P(0) − P(1) | = 1 − 0,95²⁰ − 20 · 0,05 · 0,95¹⁹ | ≈ 1 − 0,3585 − 0,3774 ≈ 0,264</sub>

▸ A várható érték 20-szor 0,05, az 1. A szórás gyök 0,95, körülbelül 0,97.
<sub>🖥️ képernyőn: E(X) = 20 · 0,05 = 1,      D(X) = √0,95 ≈ 0,97</sub>

▸ Ha a b résznél 0,075 jött ki, akkor a legalább 2 ellentétének a legfeljebb 2-t vetted. Ha minden stimmel, ügyes voltál!
<sub>🖥️ képernyőn: 0,075? Akkor a k = 2 esetet is levontad!</sub>

---

## 21. dia – Mit vigyél magaddal?

🎙️ Hangfájl: **21**

Foglaljuk össze! Először a modell: ha a siker esélye minden próbánál ugyanaz, akkor binomiális. Ha visszatevés nélkül húzunk, kombinációk hányadosa.
<sub>🖥️ képernyőn: visszatevéssel: binomiális;   nélküle: kombinációk</sub>

▸ A képletben három rész van: a sorrendek száma, a sikerek és a kudarcok.
<sub>🖥️ képernyőn: P(X = k) = (n alatt a k) · pk · (1 − p)n − k</sub>

▸ Legalább és legfeljebb: írd ki a k értékeit, és válaszd a rövidebb oldalt!
<sub>🖥️ képernyőn: legalább, legfeljebb: írd ki k értékeit!</sub>

▸ A várható érték n-szer p, a szórás a gyök alatt n-szer p-szer 1 mínusz p.
<sub>🖥️ képernyőn: E(X) = n · p,      D(X) = √n · p · (1 − p)</sub>

▸ A feladatmegoldó videóban hivatalos érettségi feladatokon próbáljuk ki. Ügyes voltál, ott találkozunk!
<sub>🖥️ képernyőn: Modell – képlet – számolás – hihető-e? 💪</sub>

---

*Becsült hossz: kb. 13 perc.*
