# Fejlesztési terv – Érettségi felkészítő · 5. Algebrai kifejezések

Forrás: `skillup-academy/src/components/math/graduation/topics/05-algebrai-kifejezesek/` (theory, examples, quiz).
Érettségi feladatok: a 2020–2026-os hivatalos (OH) feladatlapok és javítási útmutatók, a weboldal feladattérképe (`taskMap/ohTaskMap.json`) alapján. A szövegek és a pontszámok a feladatlapokkal egyeztetve, a végeredmények számítógéppel is ellenőrizve.
Állapot: **terv, jóváhagyásra vár** (2026-12-22).

## 1. Milyen videók készülnek?

13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (a 2025. októberi sor nincs meg):

| Altéma | Közép | Emelt | Középszintű videó | Emelt |
|---|---|---|---|---|
| 5.1 Műveletek betűkifejezésekkel | 0 / 13 | 2 / 13 | tananyag | **egy közös emelt videó** |
| 5.2 Nevezetes azonosságok, szorzattá alakítás | 4 / 13 | 1 / 13 | tananyag | (közös) |
| 5.3 Algebrai törtek | 1 / 13 | 0 / 13 | tananyag | (közös) |
| **5.1–5.3 együtt** | 5 feladat, 25 pont | | **egy közös feladatmegoldás** | |

**Összesen: 4 középszintű (3 tananyag + 1 közös feladatmegoldás) + 1 emelt szintű videó.**

- **Ez a témakör eszköz, nem önálló vizsgatéma.** Önálló feladatként csak kétszer volt (2023. okt. 8. és 2026. okt. 6., 2–3 pont), a többi három feladatban egy egyenlet megoldásának első lépése. Viszont nélküle egyetlen egyenlet, függvény- vagy geometriai feladat sem megy. Ezért mindhárom altéma kap tananyagvideót, de gyakorló videó csak egy, közös készül.
- **A közös feladatmegoldás** az öt érettségi feladatot (25 pont) és két saját feladatot tartalmaz (képletátrendezés, mert az érettségin minden fizikai/geometriai képletnél kell, de önálló feladat nem volt belőle).
- **Az egyenletes feladatok határa:** a 2021. máj. 13. a), a 2022. okt. 13. b) és a 2020. máj. 13. a) a feladattérképen a 6. témakörhöz (másodfokú, törtes egyenlet) is be vannak sorolva. Itt a hangsúly az algebrai átalakításon van, a 6. témakör videói majd visszautalnak rájuk.
- **Emelt: egy közös videó.** Az emelt sorokban mindössze 3 rész volt (egy a 1.4 E-ben már szerepelt). A videó az emelt anyagra épít (köbös azonosságok, aⁿ − bⁿ, teljes négyzet, csoportosítás, reciprokos trükk), két érettségi feladattal.

## 2. Közös felépítés
Ugyanaz, mint az előző témaköröknél: kamerás bevezető → 3. intro → lecke a 02. diától; egyes szám; forrás és pontszám a feladatkártyán; „Mire jár a pont?” sor; ⏸ megállás; házi kihívás.

**Végigvonuló gondolat: ellenőrizz behelyettesítéssel!** Minden átalakítás után egy próbaszám (pl. a = 2): ha a régi és az új alak értéke egyezik, valószínűleg jó. Mindhárom videóban ugyanaz a kis „próba” doboz jelenik meg (régi alak = … ✓ új alak = …).

## 3. Középszintű videók

### 5.1 Tananyag – Műveletek betűkifejezésekkel (kb. 11 perc)
Fejtörő: „Gondolj egy számra! Adj hozzá 3-at, szorozd meg 2-vel, vonj le 4-et, oszd el 2-vel, végül vond le a gondolt számot. 1 jött ki? Mindenkinek 1 jön ki. Miért?” (válasz a 7. dián: ((x + 3) · 2 − 4) / 2 − x = 1)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | köszönés, fejtörő, témalista | – |
| 2 | Hol jön elő az érettségin? | önállóan alig, de minden egyenlet és képlet ezzel kezdődik | – |
| 3 | Egytag, polinom, egynemű tagok | 3a²b és −5a²b egynemű; 3a²b és 3ab² nem | – |
| 4 | Összevonás | az előjel a taghoz tartozik: 5x − 3y − 2x + 7y = 3x + 4y | színezett tagok |
| 5 | Zárójelfelbontás | −(2a − 3) = −2a + 3; többszörös zárójel belülről kifelé | – |
| 6 | Polinom szorzása polinommal | (2x + 3)(x − 4) = 2x² − 5x − 12: minden tagot mindegyikkel; a tagok száma 2 · 2 = 4 | téglalap-modell |
| 7 | A videó eleji fejtörő | a kifejezés egyszerűsítése → 1 | – |
| 8 | Helyettesítési érték | x = −3: x² = 9, −x² = −9; mindig zárójellel helyettesíts | – |
| 9 | Képletátrendezés | 4 lépés: amit keresel, egyedül maradjon; V = a · b · c → c = V / (a · b) | – |
| 10 | Fizikai és geometriai képletek | s = v · t; T = (a + c) · m / 2 → c = 2T / m − a | – |
| 11 | Ha a keresett betű többször szerepel | kiemelés: ax + b = cx → x = b / (c − a) | – |
| 12 | Tipikus hibák | −x² helyettesítése; (a + b)² = a² + b²; átrendezésnél csak az egyik tagot osztod | – |
| 13 | Most te jössz! | 3(x − 2) − 2(x + 1); (x − 1)(x² + x + 1); P = 2(a + b) → b = ? | – |
| 14 | Összefoglalás | – | – |

### 5.2 Tananyag – Nevezetes azonosságok, szorzattá alakítás (kb. 12 perc)
Fejtörő: „Számold ki fejben: 49 · 51! És 103²? Tíz másodperc.” (válasz a 8. dián: 50² − 1 = 2499; 100² + 2 · 100 · 3 + 9 = 10 609)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | I. részben 2–3 pont; egyenletek első lépése a II. részben | – |
| 3 | Mi az azonosság? | minden számra igaz; ellenőrzés behelyettesítéssel | próba-doboz |
| 4 | (a + b)² | a² + 2ab + b²; miért nem a² + b²? | négyzet 4 részre bontva |
| 5 | (a − b)² | a² − 2ab + b²; (3x − 2)² = 9x² − 12x + 4 | – |
| 6 | (a + b)(a − b) | a² − b²; (2x + 5)(2x − 5) = 4x² − 25 | négyzetből levágott sáv |
| 7 | Most te jössz! 1. | (x + 4)²; (5 − a)(5 + a); (2a − 3b)² | – |
| 8 | A videó eleji fejtörő | 49 · 51 = (50 − 1)(50 + 1); 103² | – |
| 9 | Szorzattá alakítás: kiemelés | 6x² − 9x = 3x(2x − 3); mindig ez az első lépés | – |
| 10 | Szorzattá alakítás: azonosság visszafelé | x² − 9 = (x − 3)(x + 3); x² − 6x + 9 = (x − 3)² | – |
| 11 | Ne állj meg félúton! | 2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3) | – |
| 12 | Tipikus hibák | (a + b)² = a² + b²; a középső tag előjele; −(x − 3)² kibontása | – |
| 13 | Most te jössz! 2. | 5x² − 20; 4a² + 4a + 1; x³ − x | – |
| 14 | Összefoglalás | a három azonosság egy kártyán, mindkét irányban | – |

### 5.3 Tananyag – Algebrai törtek (kb. 12 perc)
Fejtörő: „Egy diák így egyszerűsített: a 16/64 törtből kihúzta a két 6-ost, és 1/4 lett. Az eredmény jó! Akkor jó a módszer is?” (válasz a 6. dián: nem; a 26/65-nél ugyanez 2/5, az is jó, de a 12/24-nél 1/4 jönne ki, ami rossz: csak szorzótényezővel szabad egyszerűsíteni)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | törtes egyenletek első lépése; kikötés nélkül elvész a pont | – |
| 3 | Mi az algebrai tört? | értelmezési tartomány: a nevező nem 0; (x + 1)/(x² − 4) → x ≠ ±2 | – |
| 4 | Kikötés mindig a kiinduló alakból | (x² − 4)/(x − 2) = x + 2, de x ≠ 2 marad | – |
| 5 | Csak szorzattal egyszerűsíts! | (x + 3)/3 ≠ x; „húzd ki a fejedben” teszt | – |
| 6 | A videó eleji fejtörő | 16/64, 26/65, 12/24 | – |
| 7 | Az egyszerűsítés receptje | 1. kikötés 2. szorzattá alakítás 3. egyszerűsítés: (x² − 9)/(x² + 3x) = (x − 3)/x | – |
| 8 | Ellentett tényezők | (2 − x)/(x − 2) = −1 | – |
| 9 | Szorzás és osztás | előbb bonts tényezőkre, aztán szorozz; osztásnál a reciprok nevezője is kikötést ad | – |
| 10 | Közös nevező | 1/x + 2/(x + 1) = (3x + 1)/(x(x + 1)); a nevezőt hagyd szorzat alakban | – |
| 11 | Kivonás | a mínusz az egész számlálóra vonatkozik: zárójel! | – |
| 12 | Gyors ellenőrzés | próbabehelyettesítés x = 1-gyel | próba-doboz |
| 13 | Tipikus hibák | kikötés a végső alakból; összegből egyszerűsítés; elveszett zárójel kivonásnál | – |
| 14 | Most te jössz! | (x² − 1)/(x² + x); 2/(x − 1) − 1/x | – |
| 15 | Összefoglalás | – | – |

### 5.1–5.3 Közös feladatmegoldás (kb. 14 perc, 25 pontnyi érettségi feladat)
Fejtörő a bevezetőben: „Két egymást követő egész szám négyzetének különbsége: 4² − 3² = 7, 10² − 9² = 19. Mindig páratlan? Mindig a két szám összege?” (válasz a 4. feladatnál: (n + 1)² − n² = 2n + 1 = n + (n + 1))

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. okt. 6. | 2 | (a + b)(a − b) + (3b)² egyszerűbb alakban | a² + 8b² |
| 2 | 2023. okt. 8. | 3 | (a + 1)(a − 1) + (a + 4)², részletezve | 2a² + 8a + 15 |
| 3 | saját | – | képletátrendezés: a trapéz területképletéből c, a henger térfogatából r | c = 2T/m − a; r = √(V / (πm)) |
| 4 | 2022. okt. 13. b) | 8 | két egymást követő egész szám négyzetösszege 10 513 | 72 és 73, vagy −73 és −72 |
| 5 | 2021. máj. 13. a) | 6 | (x + 4)² + (x + 1)(x + 2) = 9 | x = −1 vagy x = −4,5 |
| 6 | 2020. máj. 13. a) | 6 | (x² − 4x + 4) / (x² − 4) = 2 | x = −6 (kikötés: x ≠ ±2) |
| 7 | saját | – | (x² − 6x + 9) / (x² − 9) egyszerűsítése és értéke x = 5-nél | (x − 3)/(x + 3); 1/4 |
| 🏠 | saját | – | 1/(x − 2) − 4/(x² − 4) egyszerűsítése | 1/(x + 2), x ≠ ±2 |

A 4–6. feladat egyenlet, de a pontok nagy része az átalakításra jár. A másodfokú egyenlet megoldóképletét itt csak használjuk; a 6.3 videó részletesen tanítja.

## 4. Emelt szintű kiegészítő videó

### 5 E Tananyag + feladatok – Algebrai kifejezések emelt szinten (kb. 14 perc, 9 pont)
Fejtörő: „Lehet-e prímszám az n⁴ + 4, ha n 1-nél nagyobb egész? Próbáld ki: 2⁴ + 4 = 20, 3⁴ + 4 = 85…” (válasz a 9. dián: nem, mert n⁴ + 4 = (n² + 2n + 2)(n² − 2n + 2), és mindkét tényező nagyobb 1-nél)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | bizonyítás, szélsőérték, oszthatóság azonossággal |
| 3 | (a ± b)³ | a³ ± 3a²b + 3ab² ± b³; az előjelek mintája |
| 4 | a³ ± b³ | (a ± b)(a² ∓ ab + b²); x³ − 8 felbontása |
| 5 | aⁿ − bⁿ és az oszthatóság | aⁿ − bⁿ osztható (a − b)-vel: 7ⁿ − 1 mindig osztható 6-tal |
| 6 | Teljes négyzetté alakítás | x² − 6x + 11 = (x − 3)² + 2 ≥ 2: minimum |
| 7 | Érettségi feladat | 2020. okt. 1. c), 6 pont: h(x) = 900 − 0,25(x − 60)² − 6,4x szélsőértéke → maximum x = 47,2-nél, értéke 556,96 |
| 8 | Csoportosítás | x³ − 2x² − 9x + 18 = (x − 2)(x − 3)(x + 3) |
| 9 | A videó eleji fejtörő | n⁴ + 4 = (n² + 2)² − (2n)² (Sophie Germain) |
| 10 | Az x + 1/x trükk | ha x + 1/x = 3, akkor x² + 1/x² = 7 |
| 11 | Függetlenség bizonyítása | (a + 1)² − (a − 1)² − 4a = 0 minden a-ra |
| 12 | Érettségi feladat | 2021. máj. 8. a), 3 pont: sorsjegy, 300 Ft-os ár → n = 20, 9000 db, 2 700 000 Ft; a bevétel képlete (500 − 10n)(5000 + 10n²) (a b) rész az analízishez, 10. témakör) |
| 13 | Összefoglalás | – |

A 2023. okt. emelt 9. b) a 1.4 E videóban már szerepelt.

## 5. Mappák és nevek
```
oktato_videok/erettsegi/05_algebrai_kifejezesek/
  fejlesztesi_terv.md                     (ez a fájl)
  01_betukifejezesek/        tananyag/  feladatmegoldas/  emelt_tananyag/   (a feladatmegoldás és az emelt videó az egész témakör közös videója)
  02_nevezetes_azonossagok/  tananyag/
  03_algebrai_tortek/        tananyag/
```
Fájlnév pl. `erettsegi_5_1_betukifejezesek`, `erettsegi_5_2_nevezetes_azonossagok`, `erettsegi_5_3_algebrai_tortek`, `erettsegi_5_feladatmegoldas`, `erettsegi_5_emelt_algebrai_kifejezesek`.
Weboldal-kulcsok: `e-betukifejezesek`, `e-nevezetes-azonossagok`, `e-algebrai-tortek`.

## 6. Motor
Új motorelem nem kell. A téglalap-modell ((a + b)², (a + b)(a − b), polinomszorzás) és a „próba” doboz saját svg vagy sor; ha mindhárom tananyagvideó használja, utólag átkerülhet az `abrak.js`-be.

## 7. A weboldalon talált eltérések
1. **5.1:** a feladattérképen egyetlen középszintű feladat sincs hozzá sorolva, pedig a képletátrendezés minden fizikai/geometriai szöveges feladatban kell.
2. **5.3:** csak egy feladat (2020. máj. 13. a)) van hozzá sorolva, pedig a törtes egyenletek mind algebrai törtekkel kezdődnek.
3. **Emelt szint:** a „requirementsEmelt” mező az 5.1-nél és az 5.3-nál hiányzik az `index.ts`-ből (csak az 5.2-nél van).

## 8. Sorrend
1. ☐ A terv jóváhagyása.
2. ☐ 5.1, 5.2, 5.3 tananyag (3 videó).
3. ☐ Közös feladatmegoldás és emelt videó (2 videó).
4. ☐ Hangfelvétel, végleges videók, feltöltés.

Agentekkel három szálon is mehet: 5.1 + közös feladatmegoldás, 5.2 + emelt, 5.3.

## 9. Kérdések a jóváhagyáshoz
1. **Egy közös feladatmegoldás** a három altémához (és nem altémánként egy) – rendben?
2. **Egy közös emelt videó** – rendben?
