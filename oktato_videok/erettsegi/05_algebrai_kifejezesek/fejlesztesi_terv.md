# Fejlesztési terv – Érettségi felkészítő · 5. Algebrai kifejezések

Forrás: `skillup-academy/src/components/math/graduation/topics/05-algebrai-kifejezesek/` (theory, examples, quiz).
Érettségi feladatok: a 2020–2026-os hivatalos (OH) feladatlapok és javítási útmutatók, a weboldal feladattérképe (`taskMap/ohTaskMap.json`) alapján. A szövegek és a pontszámok a feladatlapokkal egyeztetve, a végeredmények számítógéppel is ellenőrizve.
Állapot: **mind a 12 videó content.js-e, forgatókönyve és csúszkás előnézete kész** (2026-12-22): altémánként tananyag, feladatmegoldás, emelt tananyag és emelt feladatmegoldás. Hang még nincs. A diák száma és a sorrend kis mértékben eltérhet az alábbi táblázatoktól (zsúfolt diák kettébontva).

## 1. Milyen videók készülnek?

13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (a 2025. októberi sor nincs meg):

| Altéma | Közép | Emelt | Középszintű videók | Emelt videók |
|---|---|---|---|---|
| 5.1 Műveletek betűkifejezésekkel | 0 / 13 | 2 / 13 | tananyag + feladatmegoldás | tananyag + feladatmegoldás |
| 5.2 Nevezetes azonosságok, szorzattá alakítás | 4 / 13 | 1 / 13 | tananyag + feladatmegoldás | tananyag + feladatmegoldás |
| 5.3 Algebrai törtek | 1 / 13 | 0 / 13 | tananyag + feladatmegoldás | tananyag + feladatmegoldás |

**Összesen: 6 középszintű + 6 emelt szintű videó.**

- **Nincs összevonás.** Minden altéma megkapja a saját tananyag- és feladatmegoldó videóját, középszinten és emelt szinten is. A középszintű néző nem néz emelt videót, és fordítva; egy közös videóban mindkettő fölösleges részbe futna.
- **Ez a témakör eszköz:** önálló érettségi feladat alig volt belőle (közép: 5, emelt: 3), de minden egyenlet, függvény- és geometriai feladat ezzel kezdődik. Ahol kevés a hivatalos feladat, **saját, érettségi szintű feladatok** egészítik ki. Ezek kártyáján „gyakorló feladat” áll, forrás és pontszám nélkül; a hivatalos feladatok forrással és ponttal szerepelnek.
- **Az egyenletes feladatok határa:** a 2021. máj. 13. a), a 2022. okt. 13. b) és a 2020. máj. 13. a) a 6. témakörhöz is be van sorolva. Itt a hangsúly az algebrai átalakításon van; a 6. témakör videói visszautalnak rájuk.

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

### 5.1 Feladatmegoldás (kb. 12 perc, gyakorló feladatok)
Középszinten nem volt önálló érettségi feladat, ezért ezek saját, érettségi szintű feladatok (az I. rész 2–3 pontos és a II. rész rövidebb részeinek stílusában).

| # | Forrás | Feladat | Eredmény |
|---|---|---|---|
| 1 | gyakorló | 2x² − 3x + 1 helyettesítési értéke x = −2 esetén | 15 |
| 2 | gyakorló | 3(2a − b) − 2(a − 4b) összevont alakja | 4a + 5b |
| 3 | gyakorló | (2x − 1)(x² + 3x − 2) szorzat | 2x³ + 5x² − 7x + 2 |
| 4 | gyakorló | a trapéz T = (a + c) · m / 2 képletéből c; a henger V = r²πm képletéből r | c = 2T/m − a; r = √(V / (πm)) |
| 5 | gyakorló | párhuzamos kapcsolás: 1/R = 1/R₁ + 1/R₂ → R₂ | R₂ = R · R₁ / (R₁ − R) |
| 6 | gyakorló | téglalap: egyik oldala x, a másik 3-mal hosszabb; kerülete 26 → oldalak, terület | 5 és 8; 40 |
| 7 | gyakorló | ax + b = cx + d → x (kiemeléssel), kikötéssel | x = (d − b)/(a − c), ha a ≠ c |
| 🏠 | gyakorló | F = 1,8C + 32 → C; melyik hőmérséklet ugyanannyi °C-ban és °F-ben? | C = (F − 32)/1,8; −40 |

### 5.2 Feladatmegoldás (kb. 13 perc, 19 pontnyi érettségi feladat + gyakorló feladatok)
Fejtörő a bevezetőben: „Két egymást követő egész szám négyzetének különbsége: 4² − 3² = 7, 10² − 9² = 19. Mindig a két szám összege?” (válasz a 6. feladatnál: (n + 1)² − n² = 2n + 1)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. okt. 6. | 2 | (a + b)(a − b) + (3b)² egyszerűbb alakban | a² + 8b² |
| 2 | 2023. okt. 8. | 3 | (a + 1)(a − 1) + (a + 4)², részletezve | 2a² + 8a + 15 |
| 3 | gyakorló | – | 98 · 102 és 997² fejben, azonossággal | 9996; 994 009 |
| 4 | gyakorló | – | szorzattá alakítás: 3x³ − 12x; 4x² − 12x + 9 | 3x(x − 2)(x + 2); (2x − 3)² |
| 5 | 2021. máj. 13. a) | 6 | (x + 4)² + (x + 1)(x + 2) = 9 | x = −1 vagy x = −4,5 |
| 6 | 2022. okt. 13. b) | 8 | két egymást követő egész szám négyzetösszege 10 513 | 72 és 73, vagy −73 és −72 |
| 🏠 | gyakorló | – | igazold: (x + 3)² − (x − 3)² = 12x | – |

A másodfokú egyenlet megoldóképletét itt csak használjuk; a 6.3 videó részletesen tanítja.

### 5.3 Feladatmegoldás (kb. 12 perc, 6 pontnyi érettségi feladat + gyakorló feladatok)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | gyakorló | – | értelmezési tartomány: (x + 2)/(x² − 5x) | x ≠ 0, x ≠ 5 |
| 2 | gyakorló | – | (x² − 6x + 9)/(x² − 9) egyszerűsítése, értéke x = 5-nél | (x − 3)/(x + 3); 1/4 |
| 3 | gyakorló | – | (x² − 4)/(x + 1) · (x² + x)/(x − 2) | x(x + 2), ha x ≠ −1 és x ≠ 2 |
| 4 | gyakorló | – | 3/x − 2/(x + 2) | (x + 6)/(x(x + 2)) |
| 5 | 2020. máj. 13. a) | 6 | (x² − 4x + 4)/(x² − 4) = 2 | x = −6 (kikötés: x ≠ ±2) |
| 6 | gyakorló | – | (1 − 1/x) / (x − 1/x) emeletes tört | 1/(x + 1), x ≠ 0, ±1 |
| 🏠 | gyakorló | – | 1/(x − 2) − 4/(x² − 4) | 1/(x + 2), x ≠ ±2 |

## 4. Emelt szintű videók (altémánként külön tananyag és feladatmegoldás)

Az emelt tananyag csak elmélet és kidolgozott minta (rövid „Most te jössz!”-szel); a hivatalos érettségi feladatok és a saját emelt gyakorló feladatok az emelt feladatmegoldó videóba kerültek (4.4 alpont).

### 5.1 E Tananyag (kb. 6 perc)
Fejtörő: „Gondolj egy háromjegyű számra, és írd le kétszer egymás után (pl. 123123). Ez mindig osztható 7-tel, 11-gyel és 13-mal. Miért?” (válasz: abcabc = abc · 1001 = abc · 7 · 11 · 13)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | bizonyítás, paraméter, képlet több helyen szereplő változóval |
| 3 | A fejtörő | a „kétszer leírt” szám mint betűkifejezés |
| 4 | Polinomok azonossága | együtthatók összehasonlítása: (x + a)(x + b) = x² + 5x + 6 → a, b |
| 5 | Fokszám paraméterrel | (a − 2)x³ + 4x − 1: hányadfokú? |
| 6 | Függetlenség bizonyítása | (a + 1)² − (a − 1)² − 4a értéke nem függ a-tól |
| 7 | Képlet, amelyben a keresett betű többször szerepel | lencsetörvény 1/f = 1/t + 1/k → t; v = (s₁ + s₂)/(s₁/v₁ + s₂/v₂) |
| 8 | Rendezés egy változó szerint | ax − 2a + 3x − 6 = (a + 3)(x − 2) |
| 9 | ~~Érettségi feladat~~ → az emelt feladatmegoldóba került | 2021. máj. 8. a), 3 pont: sorsjegy, 300 Ft-os ár → 9000 db, 2 700 000 Ft; a bevétel képlete (500 − 10n)(5000 + 10n²) (a b) rész a 10. témakörbe tartozik) |
| 10 | Most te jössz! | gyakorló: igazold, hogy n(n + 1)(n + 2) + (n + 1) = (n + 1)³ |
| 11 | Összefoglalás | – |

A 2023. okt. emelt 9. b) az 1.4 E videóban már szerepelt, itt csak visszautalás.

### 5.2 E Tananyag (kb. 10 perc)
Fejtörő: „Lehet-e prímszám az n⁴ + 4, ha n 1-nél nagyobb egész? Próbáld ki: 2⁴ + 4 = 20, 3⁴ + 4 = 85…” (válasz a 9. dián: nem, mert n⁴ + 4 = (n² + 2n + 2)(n² − 2n + 2))

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | bizonyítás, szélsőérték, oszthatóság azonossággal |
| 3 | (a ± b)³ | a³ ± 3a²b + 3ab² ± b³; az előjelek mintája |
| 4 | a³ ± b³ | (a ± b)(a² ∓ ab + b²); x³ − 8 felbontása |
| 5 | aⁿ − bⁿ és az oszthatóság | 7ⁿ − 1 mindig osztható 6-tal |
| 6 | Teljes négyzetté alakítás | x² − 6x + 11 = (x − 3)² + 2 ≥ 2: minimum |
| 7 | ~~Érettségi feladat~~ → az emelt feladatmegoldóba került | 2020. okt. 1. c), 6 pont: h(x) = 900 − 0,25(x − 60)² − 6,4x → maximum x = 47,2-nél, értéke 556,96 |
| 8 | Csoportosítás | x³ − 2x² − 9x + 18 = (x − 2)(x − 3)(x + 3) |
| 9 | A videó eleji fejtörő | n⁴ + 4 = (n² + 2)² − (2n)² |
| 10 | a + b, ab és a² + b² | ha a + b = 5 és ab = 3, akkor a² + b² = 19 |
| 11 | Összefoglalás | – |

### 5.3 E Tananyag (kb. 7 perc)
Emelt érettségi feladat ehhez az altémához nem volt; a videó a II. rész bizonyítós és paraméteres részeihez ad eszközt, gyakorló feladatokkal.
Fejtörő: „Mely n egészekre egész szám az (n² + 5)/(n + 1)?” (válasz a 7. dián: n² + 5 = (n + 1)(n − 1) + 6, ezért n + 1 osztója a 6-nak: n ∈ {−7; −4; −3; −2; 0; 1; 2; 5})

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | egész rész leválasztása, emeletes tört, paraméter |
| 3 | Emeletes törtek | két módszer: bővítés a közös nevezővel, illetve számláló és nevező külön |
| 4 | Kikötés emeletes törtnél | a „belső” nevezők is |
| 5 | Egész rész leválasztása | (2n + 7)/(n + 1) = 2 + 5/(n + 1) → n ∈ {−6; −2; 0; 4} |
| 6 | Negatív osztók | a tipikus hiba: csak a pozitív osztókat keresni |
| 7 | A videó eleji fejtörő | – |
| 8 | Az x + 1/x trükk | x + 1/x = 3 → x² + 1/x² = 7 |
| 9 | Paraméteres tört | mikor értelmezhető és mikor 0 a (x − a)/(x² − 4) |
| 10 | Most te jössz! | gyakorló: egyszerűsítsd (x³ − 1)/(x² − 1) |
| 11 | Összefoglalás | – |

### Emelt feladatmegoldó videók

**5.1 E feladatmegoldás** (10 dia, kb. 7 perc). Fejtörő: 1·2·3·4 + 1 = 25, 2·3·4·5 + 1 = 121 – mindig négyzetszám?
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | gyakorló | – | (2a − 3b)(a + 2b) − 2(a − b)(a + b) | ab − 4b² |
| 2 | 2021. máj. 8. a) | 3 | sorsjegy, 300 Ft-os ár | n = 20; 9000 db; 2 700 000 Ft |
| 3 | gyakorló | – | (x − 2)(ax² + bx + c) = 3x³ − 5x² − 4x + 4 | a = 3, b = 1, c = −2 |
| 4 | gyakorló | – | (x + 3)(x − 1) − (x + 5)(x − 3) nem függ x-től | 12 |
| 5 | gyakorló | – | A = 2(ab + bc + ca) → c | c = (A − 2ab)/(2(a + b)) |
| 6 | gyakorló | – | n(n + 1)(n + 2)(n + 3) + 1 (a fejtörő) | (n² + 3n + 1)² |
| 🏠 | gyakorló | – | (x + a)(x² + bx + 4) = x³ − x² − 2x + 8 | a = 2, b = −3 |

**5.2 E feladatmegoldás** (11 dia, kb. 10 perc). Fejtörő: melyik nagyobb, 2026 · 2024 vagy 2025²? (2025², pontosan 1-gyel)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | gyakorló | – | 27x³ − 8; 2x³ − 2x² − 18x + 18 szorzattá | (3x − 2)(9x² + 6x + 4); 2(x − 1)(x − 3)(x + 3) |
| 2 | gyakorló | – | x + y = 4, xy = 1 → x² + y², x³ + y³, \|x − y\| | 14; 52; 2√3 |
| 3 | gyakorló | – | n³ − n mindig osztható 6-tal | (n − 1)n(n + 1) |
| 4 | gyakorló | – | 2³⁰ − 1 osztható 7-tel és 31-gyel | 8¹⁰ − 1, 32⁶ − 1 |
| 5 | 2020. okt. 1. c) | 6 | h(x) = 900 − 0,25(x − 60)² − 6,4x szélsőértéke | max. x = 47,2-nél, 556,96; minimum nincs (a pontozás az útmutató 2. megoldásáé, teljes négyzetre alkalmazva) |
| 6 | gyakorló | – | x² + y² + 5 ≥ 4x + 2y | (x − 2)² + (y − 1)² ≥ 0; egyenlőség: x = 2, y = 1 |
| 🏠 | gyakorló | – | x² − 4x + y² + 6y + 13 = 0 | x = 2, y = −3 |

**5.3 E feladatmegoldás** (15 dia, kb. 7 perc). Fejtörő: 1/(1·2) + 1/(2·3) + … + 1/(99·100) = ? (99/100)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | gyakorló | – | mely n egészekre egész (3n + 1)/(n − 2)? | n ∈ {−5; 1; 3; 9} |
| 2 | gyakorló | – | (x² − 9)/(x² − 4x + 4) : (x + 3)/(x − 2) | (x − 3)/(x − 2); x ≠ 2, x ≠ −3 |
| 3 | gyakorló | – | 1/(n(n + 1)) = 1/n − 1/(n + 1) (a fejtörő) | 99/100 |
| 4 | gyakorló | – | x − 1/x = 2 → x² + 1/x², x⁴ + 1/x⁴ | 6; 34 |
| 5 | gyakorló | – | mely p-re egyszerűsíthető (x² + px + 6)/(x² − 9)? | p = −5: (x − 2)/(x + 3); p = 5: (x + 2)/(x − 3) |
| 6 | gyakorló | – | x/(x − 2) + 2/x = 4/(x² − 2x) | x = −4 (x = 2 hamis gyök) |
| 🏠 | gyakorló | – | (a/b − b/a)/(1/b − 1/a) = a + b | – |

## 5. Mappák és nevek
```
oktato_videok/erettsegi/05_algebrai_kifejezesek/
  fejlesztesi_terv.md                     (ez a fájl)
  01_betukifejezesek/        tananyag/  feladatmegoldas/  emelt_tananyag/  emelt_feladatmegoldas/
  02_nevezetes_azonossagok/  tananyag/  feladatmegoldas/  emelt_tananyag/  emelt_feladatmegoldas/
  03_algebrai_tortek/        tananyag/  feladatmegoldas/  emelt_tananyag/  emelt_feladatmegoldas/
```
Fájlnév pl. `erettsegi_5_1_betukifejezesek`, `erettsegi_5_1_betukifejezesek_feladatmegoldas`, `erettsegi_5_1_emelt_betukifejezesek`, `erettsegi_5_1_emelt_betukifejezesek_feladatmegoldas` (ugyanígy 5_2_nevezetes_azonossagok, 5_3_algebrai_tortek).
Weboldal-kulcsok: `e-betukifejezesek`, `e-nevezetes-azonossagok`, `e-algebrai-tortek`.

## 6. Motor
Új motorelem nem kell. A téglalap-modell ((a + b)², (a + b)(a − b), polinomszorzás) és a „próba” doboz saját svg vagy sor; ha mindhárom tananyagvideó használja, utólag átkerülhet az `abrak.js`-be.

## 7. A weboldalon talált eltérések
1. **5.1:** a feladattérképen egyetlen középszintű feladat sincs hozzá sorolva, pedig a képletátrendezés minden fizikai/geometriai szöveges feladatban kell.
2. **5.3:** csak egy feladat (2020. máj. 13. a)) van hozzá sorolva, pedig a törtes egyenletek mind algebrai törtekkel kezdődnek.
3. **Emelt szint:** a „requirementsEmelt” mező az 5.1-nél és az 5.3-nál hiányzik az `index.ts`-ből (csak az 5.2-nél van).

## 8. Sorrend
1. ☑ A terv jóváhagyása (2026-12-22, a közös feladatmegoldó és a közös emelt videó helyett altémánként külön videók).
2. ☑ 5.1, 5.2, 5.3: tananyag + feladatmegoldás + emelt tananyag + emelt feladatmegoldás (12 videó): content.js, forgatókönyv, csúszkás előnézet (2026-12-22).
3. ☐ Hangfelvétel, végleges videók, feltöltés.
