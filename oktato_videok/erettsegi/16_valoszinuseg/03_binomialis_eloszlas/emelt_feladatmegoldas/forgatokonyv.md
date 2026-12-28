# Binomiális eloszlás – emelt szintű feladatok – forgatókönyv

*Érettségi · Emelt szint · 16. Valószínűség*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 40 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–20. dia)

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

Szia! István vagyok, matematikatanár. Most nyolc hivatalos érettségi feladatot oldunk meg a binomiális eloszlásról.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! Dobj fel egy érmét 4-szer, vagy dobd fel 10-szer. Melyik esetben nagyobb az esélye, hogy a dobásoknak pontosan a fele fej?
<sub>🖥️ melletted: 🪙 🪙 · a ceruza felírja: 4-ből 2 vagy 10-ből 5?</sub>

▸ Vagy talán a kettő egyforma? Tippelj, a választ a harmadik feladat után megmutatom!
<sub>🖥️ melletted: 🤔 · 🔍 A válasz a videóban!</sub>

▸ Lesznek büntetők és matricák bemelegítésnek, utána hibás érmék és megrepedt tojások, a végén pedig feltételes valószínűség és minőségellenőrzés.
<sub>🖥️ melletted: témalista „✏️ Mai feladatok”: 1. Bemelegítés: büntetők · 2. Legfeljebb, legalább · 3. Feltételes valószínűség · 4. Minőségellenőrzés (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát, számológépet elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ 🧮 · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Büntetőlövések

🎙️ Hangfájl: **02**

Bemelegítésnek egy középszintű feladat. Egy jégkorongozó 0,3 valószínűséggel szerez gólt egy büntetőlövésből. Mekkora a valószínűsége, hogy 10 büntetőlövésből pontosan 4 gólt szerez? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 1. feladat ★ (2021. május · II. rész, 16. c), 4 pont): Az egyik játékos 0,3 valószínűséggel szerez gólt egy büntetőlövésből.
Mekkora a valószínűsége, hogy 10 büntetőlövésből pontosan 4 gólt szerez? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 03. dia – 1. megoldás: pontosan 4 gól

🎙️ Hangfájl: **03**

Minden lövésnél ugyanaz az esély, 0,3. Ez binomiális modell, n egyenlő 10, k egyenlő 4.
<sub>🖥️ képernyőn: [ábra: binomiális eloszlás: n = 10, p = 0,3; 0,03; 0,12; 0,23; 0,27; 0,20; 0,10; 0,04; 0,01] | n = 10,   p = 0,3,   k = 4</sub>

▸ A kihagyott büntető esélye 0,7. Ha 4 gól van, akkor 6 kimarad.
<sub>🖥️ képernyőn: 1 − 0,3 = 0,7;      10 − 4 = 6 kimarad</sub>

▸ 10 alatt a 4 az 210. Szorozva 0,3 a negyediken és 0,7 a hatodikon.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | (10 alatt a 4) · 0,34 · 0,76</sub>

▸ Ez körülbelül 0,200.
<sub>🖥️ képernyőn: ✓ 210 · 0,0081 · 0,1176 ≈ 0,200</sub>

▸ A pontozás: 1 pont a 0,7-ért, 2 pont a képletért, 1 pont az eredményért. Aki kifelejti a 210-et, 0,001 körüli számot kap, ez gyanúsan kicsi!
<sub>🖥️ képernyőn: Pontozás: 0,7: 1 p   +   képlet: 2 p   +   eredmény: 1 p</sub>

---

## 04. dia – Hibás matricák

🎙️ Hangfájl: **04**

Még egy középszintű. Kövek dobozain matrica jelzi a színt, de a matrica 0,01 valószínűséggel rossz: szürke helyett sárga, vagy fordítva. Péter kiválaszt 21 szürke jelzésű dobozt. Mennyi a valószínűsége, hogy legalább 20 dobozban valóban szürke kő van? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 2. feladat ★ (2020. május · II. rész, 18. d), 5 pont): Dobozokon matrica jelzi a bennük lévő kövek színét. 0,01 annak a valószínűsége, hogy rossz matrica került a dobozra (szürke helyett sárga vagy fordítva). Péter kiválaszt 21 szürke jelzésű dobozt, és ellenőrzi a kövek színét.
Mennyi a valószínűsége annak, hogy a 21 kiválasztott doboz közül legalább 20 dobozban valóban szürke kő van? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 05. dia – 2. megoldás: legalább 20 a 21-ből

🎙️ Hangfájl: **05**

A jó matrica esélye 0,99. A legalább 20 csak két esetet jelent: 20 vagy 21.
<sub>🖥️ képernyőn: p = 1 − 0,01 = 0,99;      k = 20 vagy k = 21</sub>

▸ Mind a 21 jó: 0,99 a huszonegyediken, 0,8097.
<sub>🖥️ képernyőn: P(21) = 0,9921 ≈ 0,8097</sub>

▸ Pontosan 20 jó: 21-féle helyen lehet az egy rossz. 21-szer 0,99 a huszadikon, szorozva 0,01-gyel: 0,1718.
<sub>🖥️ képernyőn: P(20) = (21 alatt a 20) · 0,9920 · 0,01 ≈ 0,1718</sub>

▸ A két esetet összeadjuk.
<sub>🖥️ képernyőn: ✓ 0,8097 + 0,1718 ≈ 0,9815</sub>

▸ A pontozás: 1 pont a 0,99, 1 pont az első tag, 2 pont a második, 1 pont az összeg.
<sub>🖥️ képernyőn: Pontozás: 0,99: 1 p   +   P(21): 1 p   +   P(20): 2 p   +   összeg: 1 p</sub>

▸ Tipikus hiba, hogy a 21-es szorzó lemarad. Pedig a hibás matrica bármelyik dobozon lehet!
<sub>🖥️ képernyőn: A rossz matrica 21 helyen lehet: ne felejtsd a 21-et!</sub>

---

## 06. dia – Szúrágta farönkök

🎙️ Hangfájl: **06**

Jöhet az emelt szint! Bármelyik fát kiválasztva 4 százalék annak a valószínűsége, hogy van benne szú. Az egyik vásárló cég 50 fát vett. Mennyi a valószínűsége, hogy legfeljebb egy szúrágta fa kerül a rakományába? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 3. feladat ★★ (2021. május · emelt, II. rész, 9. c), 4 pont): Kiderült, hogy a fák egy részében megtelepedtek a szúbogarak. Bármelyik fát kiválasztva 4% annak a valószínűsége, hogy van benne szú. Az egyik vásárló cég 50 fát vett.
Mennyi a valószínűsége, hogy legfeljebb egy szúrágta fa kerül a rakományába? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 07. dia – 3. megoldás: 0 vagy 1 szúrágta fa

🎙️ Hangfájl: **07**

A százalék adott, a darabszám nem: binomiális modell. Most a szúrágta fa a siker, p egyenlő 0,04.
<sub>🖥️ képernyőn: Melyik modell?: „bármelyik fánál 4%” ⟶ binomiális:   n = 50,   p = 0,04</sub>

▸ Egyetlen szúrágta sincs: 0,96 az ötvenediken, 0,130.
<sub>🖥️ képernyőn: P(0) = 0,9650 ≈ 0,130</sub>

▸ Pontosan egy: 50-szer 0,96 a negyvenkilencediken, szorozva 0,04-gyel. Ez 0,271.
<sub>🖥️ képernyőn: P(1) = 50 · 0,9649 · 0,04 ≈ 0,271</sub>

▸ Az összeg körülbelül 0,401.
<sub>🖥️ képernyőn: ✓ 0,130 + 0,271 = 0,401</sub>

▸ A pontozás: 1 pont a nulla, 2 pont az egy, 1 pont az összeg.
<sub>🖥️ képernyőn: Pontozás: P(0): 1 p   +   P(1): 2 p   +   összeg: 1 p</sub>

▸ Ne lepődj meg a kis számon! 50 fánál átlagosan 2 szúrágta várható, ezért a legfeljebb 1 nem is olyan gyakori.
<sub>🖥️ képernyőn: Hihető? Átlagosan 50 · 0,04 = 2 szúrágta fa várható.</sub>

---

## 08. dia – A videó eleji fejtörő: a dobások fele fej

🎙️ Hangfájl: **08**

Itt a videó eleji kérdés! 4 dobásból pontosan 2 fej, vagy 10 dobásból pontosan 5?
<sub>🖥️ képernyőn: [ábra: fent 4 érmedobás, lent 10 érmedobás eloszlása] | 4-ből 2 fej   vagy   10-ből 5 fej?</sub>

▸ 4 dobásnál 6 jó sorrend van a 16-ból: 0,375.
<sub>🖥️ képernyőn: (4 alatt a 2) · 0,54 = (6)/(16) = 0,375</sub>

▸ 10 dobásnál 252 jó sorrend van az 1024-ből: 0,246.
<sub>🖥️ képernyőn: (10 alatt a 5) · 0,510 = (252)/(1024) ≈ 0,246</sub>

▸ A 4 dobás a jobb! Több dobásnál több lehetséges érték van, és mindegyikre kevesebb jut.
<sub>🖥️ képernyőn: ✓ a 4 dobás esélyesebb</sub>

▸ Az arány egyre közelebb kerül a feléhez, de pontosan a felét eltalálni egyre nehezebb. 100 dobásnál a pontosan 50 fej esélye már csak 0,08.
<sub>🖥️ képernyőn: 100 dobásból pontosan 50 fej: csak kb. 0,08!</sub>

---

## 09. dia – Hibás érmék

🎙️ Hangfájl: **09**

A negyedik. Egy dobozban több ezer érme van, 3 százalékuk hibás. Véletlenszerűen kiválasztunk 80-at. A kiválasztás visszatevéses mintavétellel is modellezhető. Mennyi a valószínűsége, hogy legfeljebb 2 hibás érme lesz köztük? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 4. feladat ★★ (2020. október · emelt, I. rész, 3. b), 5 pont): Egy dobozban több ezer érme van, amelyek 3%-a hibás. Az érmék közül véletlenszerűen kiválasztunk 80-at. (Az érmék nagy száma és az alacsony hibaszázalék miatt a kiválasztás visszatevéses mintavétellel is modellezhető.)
Mennyi annak a valószínűsége, hogy legfeljebb 2 hibás érme lesz a kiválasztott érmék között? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 10. dia – 4. megoldás: 0, 1 vagy 2 hibás

🎙️ Hangfájl: **10**

A szöveg ki is mondja a modellt: visszatevéses. n egyenlő 80, p egyenlő 0,03, és három tag kell.
<sub>🖥️ képernyőn: [ábra: binomiális eloszlás: n = 80, p = 0,03; az első három oszlop: 0,09; 0,22; 0,26] | n = 80,   p = 0,03,   k = 0, 1, 2</sub>

▸ Nulla hibás: 0,97 a nyolcvanadikon, 0,087.
<sub>🖥️ képernyőn: 0,9780 ≈ 0,087</sub>

▸ Egy hibás: 80-szor 0,03-szor 0,97 a hetvenkilencediken, 0,216.
<sub>🖥️ képernyőn: 80 · 0,03 · 0,9779 ≈ 0,216</sub>

▸ Kettő: 80 alatt a 2, az 3160. Szorozva 0,03 négyzetével és 0,97 a hetvennyolcadikonnal: 0,264.
<sub>🖥️ képernyőn: (80 alatt a 2) · 0,03² · 0,9778 ≈ 0,264</sub>

▸ Az összeg 0,567. Ha nem kerekítesz közben, 0,568 jön ki, ez csak a kerekítés miatt tér el.
<sub>🖥️ képernyőn: ✓ 0,087 + 0,216 + 0,264 = 0,567</sub>

▸ A pontozás: modell 1 pont, a három tag 1-1 pont, az összeg 1 pont. Hibaforrás: legfeljebb 2, tehát a 2 is benne van!
<sub>🖥️ képernyőn: Pontozás: modell: 1 p   +   három tag: 3 p   +   összeg: 1 p</sub>

---

## 11. dia – Megrepedt tojások

🎙️ Hangfájl: **11**

Az ötödik egy friss, 2026-os feladat. 0,3 annak a valószínűsége, hogy egy tojás oldalirányban, 9 milliméter magasról leejtve megreped. Mennyi a valószínűsége, hogy 10 véletlenszerűen választott tojás közül legalább 2 megreped? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 5. feladat ★★ (2026. október · emelt, I. rész, 4. c), 5 pont): Az eredmények alapján tekintsük 0,3-nek annak a valószínűségét, hogy egy véletlenszerűen választott tojás oldalirányban, 9 mm magasságból leejtve megreped.
Határozza meg annak a valószínűségét, hogy 10 véletlenszerűen választott tojást oldalirányban, 9 mm-es magasságból leejtve, legalább 2 tojás meg fog repedni közülük! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 12. dia – 5. megoldás: legalább 2 reped meg

🎙️ Hangfájl: **12**

Legalább 2: ez kilenc tag lenne, 2-től 10-ig. A komplementer csak kettő: 0 vagy 1 megrepedt tojás.
<sub>🖥️ képernyőn: [ábra: binomiális eloszlás: n = 10, p = 0,3] | [ábra: kiszíneződik] | komplementer: k = 0 vagy k = 1</sub>

▸ Egy tojás 0,7 valószínűséggel marad ép. Mind a 10 ép: 0,7 a tizediken, 0,028.
<sub>🖥️ képernyőn: 0,710 ≈ 0,028</sub>

▸ Pontosan egy reped meg: 10-szer 0,3-szor 0,7 a kilencediken, 0,121.
<sub>🖥️ képernyőn: 10 · 0,3 · 0,79 ≈ 0,121</sub>

▸ 1-ből levonjuk mindkettőt: 0,851.
<sub>🖥️ képernyőn: ✓ 1 − 0,028 − 0,121 = 0,851</sub>

▸ A pontozás: 1 pont a 0,7, 1 pont a nulla, 2 pont az egy, 1 pont a végeredmény. Tipikus hiba: csak a nullát vonják le. Az a legalább egy lenne!
<sub>🖥️ képernyőn: Pontozás: 0,7: 1 p   +   P(0): 1 p   +   P(1): 2 p   +   eredmény: 1 p | 1 − P(0) a „legalább 1” esélye, nem a „legalább 2”-é!</sub>

---

## 13. dia – Piros golyók, feltétellel

🎙️ Hangfájl: **13**

A hatodikban feltétel is van. Egy dobozban 3 piros és 7 kék golyó van. Visszatevéssel húzunk hármat. Az A esemény: pontosan kettő piros. A B esemény: van köztük piros. Mennyi A valószínűsége, feltéve, hogy B bekövetkezett? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: [ábra: doboz 3 piros és 7 kék golyóval] | 6. feladat ★★★ (2022. május · emelt, I. rész, 4. c), 5 pont): Egy dobozban 3 piros és 7 kék golyó van. Egymás után három golyót húzunk úgy, hogy a kihúzott golyót a következő húzás előtt mindig visszatesszük. Az A esemény: a három golyó közül pontosan kettő piros. A B esemény: a kihúzott golyók között van piros.
Határozza meg a P(A | B) valószínűséget! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 14. dia – 6. megoldás: feltételes valószínűség

🎙️ Hangfájl: **14**

A feltételes valószínűség: a közös rész valószínűsége osztva a feltétel valószínűségével.
<sub>🖥️ képernyőn: [ábra: a pirosak számának eloszlása: 0,343; 0,441; 0,189; 0,027] | P(A | B) = (P(A ∩ B))/(P(B))</sub>

▸ Ha pontosan két piros van, akkor biztosan van köztük piros. Tehát A és B metszete maga az A.
<sub>🖥️ képernyőn: A ⊂ B,   ezért A ∩ B = A</sub>

▸ A valószínűsége: 3-szor 0,3 négyzete, szorozva 0,7-tel, az 0,189.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | P(A) = (3 alatt a 2) · 0,3² · 0,7 = 0,189</sub>

▸ B valószínűsége a komplementerrel: 1 mínusz 0,7 a köbön, az 0,657.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | P(B) = 1 − 0,7³ = 0,657</sub>

▸ A hányados körülbelül 0,288.
<sub>🖥️ képernyőn: ✓ (0,189)/(0,657) ≈ 0,288</sub>

▸ A pontozás: 2 pont a számláló, 2 pont a nevező, 1 pont a hányados. A válasz nagyobb, mint a 0,189, mert a feltétel kizárta a három kéket.
<sub>🖥️ képernyőn: Pontozás: P(A ∩ B): 2 p   +   P(B): 2 p   +   hányados: 1 p</sub>

---

## 15. dia – Átveszi-e a gyár?

🎙️ Hangfájl: **15**

A hetedik minőségellenőrzés. Egy gyár 600 terméket rendelt. Csak akkor veszi át, ha egy visszatevés nélküli, 15 elemű mintában egyetlen hibás sincs. Ha a 600 termék között 6 hibás van, mennyi a valószínűsége, hogy a gyár átveszi a termékeket? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 7. feladat ★★ (2023. május · emelt, II. rész, 7. a), 3 pont): Egy gyár a beszállítójától 600 darab terméket rendelt. A gyár csak akkor veszi át a 600 darabot, ha egy visszatevés nélküli mintavétellel adódó 15 elemű mintában egyetlen hibás termék sincs.
Ha a 600 termék között 6 hibás van, akkor mennyi annak a valószínűsége, hogy a mintavétel után a gyár átveszi a termékeket? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 16. dia – 7. megoldás: visszatevés nélkül

🎙️ Hangfájl: **16**

Figyelj a kulcsszóra: visszatevés nélküli! Ez most nem binomiális.
<sub>🖥️ képernyőn: Melyik modell?: visszatevés nélkül ⟶ kombinációk hányadosa</sub>

▸ Összesen 600 alatt a 15-féle minta van.
<sub>🖥️ képernyőn: összes eset: (600 alatt a 15)</sub>

▸ Az 594 jó termékből kell mind a 15-öt választani.
<sub>🖥️ képernyőn: kedvező: (594 alatt a 15)</sub>

▸ Ezek hatalmas, 30 jegyű számok. Ha a számológéped nem bírja, szorozz törteket: 594 per 600, szorozva 593 per 599-cel, és így tovább, 15 tényezőn át.
<sub>🖥️ képernyőn: (594)/(600) · (593)/(599) · … · (580)/(586)</sub>

▸ Mindkét út eredménye körülbelül 0,859.
<sub>🖥️ képernyőn: ✓ ≈ 0,859</sub>

▸ Az összes, a kedvező és a hányados 1-1 pont. Binomiálisan 0,860 jönne ki. Közel van, mégis rossz modell!
<sub>🖥️ képernyőn: Pontozás: összes: 1 p   +   kedvező: 1 p   +   hányados: 1 p</sub>

---

## 17. dia – Hihető-e a reklám?

🎙️ Hangfájl: **17**

A nyolcadik ugyanennek a folytatása. Egy cég szerint a termékeinek legfeljebb fél százaléka hibás. Egy visszatevéses, 15 elemű mintában mégis 2 hibás volt. Tegyük fel, hogy pontosan 0,5 százalék a hibás! Igazold, hogy ekkor 1 százaléknál kisebb a valószínűsége, hogy a mintában legalább 2 hibás van! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: 8. feladat ★★★ (2023. május · emelt, II. rész, 7. b), 6 pont): Egy cég reklámja szerint a termékeik legfeljebb 0,5%-a lehet hibás. A minőséget visszatevéssel előállított 15 elemű minta alapján ellenőrizték, amelyben 2-szer fordult elő hibás termék.
Tegyük fel, hogy a cég termékeinek pontosan 0,5%-a hibás! Igazolja, hogy ekkor 1%-nál kisebb annak a valószínűsége, hogy a cég termékei közül visszatevéssel előállított 15 elemű mintában legalább 2-szer fordul elő hibás termék! | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 18. dia – 8. megoldás: legalább 2 hibás

🎙️ Hangfájl: **18**

Itt már visszatevéses a minta, tehát binomiális. n egyenlő 15, p pedig 0,005. Vigyázz: fél százalék, nem 0,05!
<sub>🖥️ képernyőn: n = 15,   p = 0,5% = 0,005,   1 − p = 0,995</sub>

▸ A komplementer: 0 vagy 1 hibás. Nulla hibás: 0,995 a tizenötödiken, 0,9276.
<sub>🖥️ képernyőn: P(0) = 0,99515 ≈ 0,9276</sub>

▸ Egy hibás: 15-ször 0,005-ször 0,995 a tizennegyediken, 0,0699.
<sub>🖥️ képernyőn: P(1) = 15 · 0,005 · 0,99514 ≈ 0,0699</sub>

▸ 1-ből levonva körülbelül 0,0025 marad, ez negyed százalék. Valóban kisebb 1 százaléknál!
<sub>🖥️ képernyőn: ✓ 1 − 0,9276 − 0,0699 = 0,0025 < 0,01</sub>

▸ A pontozás: modell 1 pont, komplementer és P nulla 1 pont, P egy 2 pont, különbség 1 pont, összehasonlítás az 1 százalékkal 1 pont.
<sub>🖥️ képernyőn: Pontozás: p: 1 p + P(0): 1 p + P(1): 2 p + eredmény: 1 p + összevetés: 1 p</sub>

▸ Mit jelent ez? Ha a reklám igaz lenne, ilyen minta 400-ból csak egyszer fordulna elő. Jó okunk van kételkedni benne. És ilyen kis eredménynél legalább 4 tizedesjeggyel számolj!
<sub>🖥️ képernyőn: 0,0025: 400 mintából egy. A reklám gyanús!</sub>

---

## 19. dia – Házi kihívás 🏠

🎙️ Hangfájl: **19**

A házi kihívás! Egy vetőmag 0,85 valószínűséggel csírázik ki. a) Mennyi az esélye, hogy 12 magból legalább 11 kikel? b) Legalább hány magot kell elvetni, hogy legalább 99 százalék eséllyel kikeljen valamelyik? c) 40 magnál mennyi a kikelő magok számának várható értéke és szórása?
<sub>🖥️ képernyőn: Feladat ★★★: Egy vetőmag 0,85 valószínűséggel csírázik ki.
a)  Mennyi a valószínűsége, hogy 12 magból legalább 11 kikel?
b)  Legalább hány magot kell elvetni, hogy legalább 0,99 valószínűséggel legalább egy kikeljen?
c)  40 magot vetünk. Mennyi a kikelő magok számának várható értéke és szórása?</sub>

▸ Az eredményt itt látod, hogy ellenőrizni tudd magad. A megoldást írd le lépésről lépésre!
<sub>🖥️ képernyőn: Eredmény: a) ≈ 0,443     b) 3 mag     c) 34 és ≈ 2,26</sub>

▸ Ha még gyakorolnál, oldd meg a 2022. októberi emelt feladatsorból a 3. feladat b részét, és a középszintűből a 17. feladat c részét!
<sub>🖥️ képernyőn: További gyakorlásra: 2022. október, emelt 3. b) és közép 17. c)</sub>

---

## 20. dia – Mit vigyél magaddal?

🎙️ Hangfájl: **20**

Foglaljuk össze! Először keresd a kulcsszót: visszatevéssel vagy visszatevés nélkül.
<sub>🖥️ képernyőn: a modell neve sokszor ott van a szövegben</sub>

▸ Írd ki az n, p és k értékét, mielőtt számolsz!
<sub>🖥️ képernyőn: n = ?   p = ?   k = ?</sub>

▸ Legfeljebb és legalább esetén számold meg a tagokat, és a rövidebb utat válaszd!
<sub>🖥️ képernyőn: legfeljebb 2: három tag;   legalább 2: 1 − két tag</sub>

▸ Az eredményt hasonlítsd a várható értékhez, n-szer p-hez. Így a legtöbb elírás kiderül.
<sub>🖥️ képernyőn: hihető-e? Hasonlítsd n · p-hez!</sub>

▸ Nyolc hivatalos feladat megvan! Ügyes voltál, a következő videóban találkozunk!
<sub>🖥️ képernyőn: 8 feladat, 37 pont – szép munka! 💪</sub>

---

*Becsült hossz: kb. 11 perc.*
