# Fejlesztési terv – Érettségi felkészítő · 2. Kombinatorika és gráfok

Forrás: `skillup-academy/src/components/math/graduation/topics/02-kombinatorika-grafok/` (theory, examples, quiz).
Érettségi feladatok: a 2020–2026-os hivatalos (OH) feladatlapok és javítási útmutatók, a weboldal feladattérképe alapján. A szövegek és a pontszámok a feladatlapokkal egyeztetve, a végeredmények számítógéppel is ellenőrizve.
Állapot: **mind a 15 videó content.js-e, forgatókönyve és csúszkás előnézete kész** (2026-12-19). Hang még nincs. Ahol a terv és a content.js eltér (pl. két diára bontott feladat), a content.js az érvényes.

## 1. Milyen videók készülnek?

13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (a 2025. októberi sor nincs meg):

| Altéma | Közép | Emelt | Középszintű videók | Emelt kiegészítő videók |
|---|---|---|---|---|
| 2.1 Összeszámlálás, szorzási szabály | 8 / 13 | **13 / 13** | tananyag + feladatmegoldás | tananyag + feladatmegoldás |
| 2.2 Permutáció és variáció | 9 / 13 | 5 / 13 | tananyag + feladatmegoldás | 1 videó |
| 2.3 Kombináció, binomiális együtthatók | **11 / 13** | **12 / 13** | tananyag + feladatmegoldás | 1 videó |
| 2.4 Gráfok alapjai | **12 / 13** | 9 / 13 | tananyag + feladatmegoldás | 1 videó |
| 2.5 Gráfelméleti bizonyítások (csak emelt) | – | 4 / 13 | – | tananyag + feladatmegoldás |

**Összesen: 8 középszintű + 7 emelt szintű videó.**

- **Ebben a témakörben minden középszintű altémához kell gyakorló videó.** A négy altéma együtt mind a 13 középszintű sorban előfordult, soronként 7–22 ponttal.
- **A 2.1 emelten két videót kap**, mert minden sorban ott volt, és ezek a feladatok (színezés, rendszám, forgatás) sokfélék.
- **A 2.5 a szóbeli miatt is fontos**, ezért kap külön tananyagvideót. A feladatmegoldó videója a 2.4 nehezebb feladatait is tartalmazza.
- **Valószínűség:** a 2.3 középszintű feladataiból 18-ból 14 valójában valószínűségi kérdés. Ezekből itt csak néhány szerepel, a kiválasztás megszámolása miatt. A többi a 16. témakörbe való.

## 2. Közös felépítés
Ugyanaz, mint az 1. témakörnél: kamerás bevezető → 3. intro → lecke a 02. diától; egyes szám; forrás és pontszám a feladatkártyán; „Mire jár a pont?” sor; ⏸ megállás; házi kihívás.

**Végigvonuló gondolat mind a négy altémában, ugyanazzal a kis ábrával:**
1. Számít a sorrend?
2. Ismétlődhet?
3. ÉS → szorzás, VAGY → összeadás.

Így a néző nem képletet keres, hanem kérdez. A „permutáció” és a „variáció” szó elhangzik, de a rekeszes gondolkodás a fő módszer.

## 3. Középszintű videók

### 2.1 Tananyag – Összeszámlálás, szorzási szabály (kb. 13 perc)
Fejtörő: „Három dobókockával dobsz. Egy kockán 1/6 az esély a hatosra, háromszor 1/6 az egy fél. Akkor az esetek felében lesz hatos?” (válasz a 11. dián: nem, 216-ból csak 91)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | köszönés, fejtörő, témalista | – |
| 2 | Hol jön elő az érettségin? | I. rész 2–4 pont, II. rész 3–7 pont; a valószínűséghez is ez kell | – |
| 3 | Rendszerezett felsorolás | 6 felbontása pozitív egészek összegére: 11 eset, csökkenő sorrendben | – |
| 4 | Fadiagram | 2 leves, 3 főétel: 6 menü | döntési fa |
| 5 | Szorzási szabály | a fa ágai helyett szorzás; a rekeszek | rekesz |
| 6 | Most te jössz! 1. | sárkányos kártyajáték: 5 · 3 · 2 = 30 (2026. okt. 3., 2 pont) | rekesz |
| 7 | Számképzés: két kérdés | állhat elöl 0? ismétlődhet? | rekesz |
| 8 | Ismétléssel és anélkül | 0, 1, 2, 3, 4-ből háromjegyű: 4 · 5 · 5 = 100, illetve 4 · 4 · 3 = 48 | rekesz |
| 9 | ÉS vagy VAGY? | leves és főétel: szorzás; busz vagy vonat: összeadás | – |
| 10 | Összes mínusz rossz | „legalább egy” ellentettje az „egyik sem” | sáv |
| 11 | A videó eleji fejtörő | 216 − 125 = 91; a 3 · 36 = 108 azért rossz, mert a (6; 6; 2) kétszer szerepel benne | kockák |
| 12 | Mikor kell esetekre bontani? | háromjegyű páros számok különböző jegyekkel | rekesz |
| 13 | A két eset | 0-ra végződik: 72; nem 0-ra: 256; összesen 328 | rekesz |
| 14 | Tipikus hibák | 0 az elején; 0 kihagyása a második helyről; kétszer számolt eset | – |
| 15 | Most te jössz! 2. | hány háromjegyű számban van 0? 900 − 729 = 171 | – |
| 16 | Összefoglalás | a három kérdés | – |

### 2.1 Feladatmegoldás (kb. 16 perc, 35 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. okt. 8. | 3 | 4-gyel osztható négyjegyű számok a 2, 3, 4, 5 jegyekből | 6 |
| 2 | 2023. okt. 14. d) | 4 | paralelogramma négy tartományának színezése, mindhárom szín kell | 12 |
| 3 | 2024. okt. 18. b) | 5 | viharjelzés a Balaton három medencéjében | 17 |
| 4 | 2022. okt. 15. b) | 5 | öt fiatal egy autóban, két lehetséges sofőr | 14 |
| 5 | 2026. okt. 18. b) | 5 | 15 csokigolyó négy fajtából, mindegyikből legalább 3 | 20 |
| 6 | 2020. máj. 16. d) | 6 | három pont színezése, nem használható mindhárom szín | 21 (két úton: 3 + 18 és 27 − 6) |
| 7 | 2022. máj. 18. d) | 7 | 4-gyel osztható ötjegyűek a 0, 1, 2, 4, 9 jegyekből | 30 |
| 🏠 | 2024. okt. 17. b) | 4 | hány döntetlen volt a csoportkörben? | 2 |

### 2.2 Tananyag – Permutáció és variáció (kb. 13 perc)
Fejtörő: „Keverj meg jól egy 52 lapos kártyacsomagot! Volt már a világon valaha ugyanez a sorrend?” (válasz a 4. dián: szinte biztosan nem, mert 52! egy 68 jegyű szám)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | I. rész 2–3 pont, II. rész 3–6 pont | – |
| 3 | Mindenkit sorba rendezünk | 5 könyv: 5 · 4 · 3 · 2 · 1 = 120; a faktoriális | rekesz |
| 4 | A videó eleji fejtörő | 52! nagysága; és miért 0! = 1 | – |
| 5 | Valakinek fix helye van | 7 lány, Dorka a szélen: 6! = 720 (2021. okt. 2., 2 pont) | rekesz |
| 6 | Akik egymás mellett állnak | 6 könyvből 3 matek egymás mellett: 4! · 3! = 144 | blokk |
| 7 | Egyforma elemek | MAMA: 24 sorrend, de minden szó négyszer szerepel → 6 | betűkártyák |
| 8 | A képlet | ALMAFA: 6! / 3! = 120 | betűkártyák |
| 9 | Csak néhányat választunk | 8 futó, 3 dobogós hely: 8 · 7 · 6 = 336 | rekesz |
| 10 | Ismétlődhet is | PIN-kód: 10⁴ = 10 000 | rekesz |
| 11 | Alap vagy kitevő? | 5 levél 3 postaládába: 3⁵ = 243, nem 5³ | – |
| 12 | Döntési térkép | mindenkit vagy néhányat? ismétlődhet? van egyforma? | döntési fa |
| 13 | Most te jössz! | 6 tanuló sorban: 720 · KAKAS: 30 · elnök és titkár 12 főből: 132 | – |
| 14 | Tipikus hibák | egyformáknál összeadás a nevezőben; a blokk belső sorrendjének kihagyása | – |
| 15 | Összefoglalás | – | – |

### 2.2 Feladatmegoldás (kb. 13 perc, 24 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2022. okt. 2. | 2 | háromjegyű számok, minden jegy nagyobb 5-nél | 4³ = 64 |
| 2 | 2023. máj. 8. | 2 | háromjegyű számok különböző páratlan jegyekből | 5 · 4 · 3 = 60 |
| 3 | 2022. máj. 6. | 2 | 5 kérdéses teszt, kérdésenként 4 válasz | 4⁵ = 1024 |
| 4 | 2026. máj. 11. | 3 | páratlan háromjegyű számok az 1, 2, 3, 4 jegyekből | 12 |
| 5 | 2020. okt. 9. | 2 | hatjegyű számok két 2-esből és négy 4-esből | 15 |
| 6 | 2023. okt. 17. a) | 3 | vonat: öt egyforma kocsi, egy kerékpáros, egy étkező | 42 |
| 7 | 2025. máj. 18. d) | 4 | öt hegymászó, Ágnes és László egymás után | 48 |
| 8 | 2025. máj. 17. a) | 6 | 300 Ft bedobása 100-asokból és 50-esekből, a sorrend számít | 1 + 6 + 5 + 1 = 13 |
| 🏠 | 2024. máj. 15. b) | 4 | három ital véletlen kiosztása: senki nem a sajátját kapja | 2/6 = 1/3 |

### 2.3 Tananyag – Kombináció (kb. 14 perc)
Fejtörő: „Tizenketten vagytok egy buliban, és mindenki mindenkivel koccint. Hányszor csendül meg a pohár?” (válasz a 8. dián: 66-szor, nem 132-szer)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | 11 sorban a 13-ból; legtöbbször valószínűségi feladatban | – |
| 3 | Elnök és titkár vagy két egyforma tag? | 3 diák: 6 sorrend, de csak 3 pár | párok egymásra csúsznak |
| 4 | A csere-próba | cserélj fel kettőt: ugyanaz maradt? akkor kombináció | – |
| 5 | Az „n alatt a k” | 10 alatt a 3 = (10 · 9 · 8) / (3 · 2 · 1) = 120; nincs törtvonal | alatta-jel |
| 6 | Számológéppel | nCr gomb; 90 alatt az 5 = 43 949 268 | – |
| 7 | Amit fejből is tudsz | n alatt a 0 = 1; 12 alatt a 10 = 12 alatt a 2 = 66 | – |
| 8 | A videó eleji fejtörő | 12 · 11 / 2 = 66 | gráf |
| 9 | Átlók | nyolcszög: 28 − 8 = 20 (2024. okt. 6., 2 pont) | gráf |
| 10 | Pascal-háromszög | két felső szám összege; a sor összege 2ⁿ | Pascal |
| 11 | Két csoportból választunk | ötös lottó, 3 találat: 10 · 3570 = 35 700 | – |
| 12 | Legalább egy | 8 fiú, 6 lány, 3 fő, legalább 1 lány: 364 − 56 = 308; a 6 · 78 = 468 miért rossz? | – |
| 13 | Rácsutak | 4 jobbra, 3 fel: 7 alatt a 3 = 35 | rács |
| 14 | A teljes döntési fa | sorrend? ismétlés? | döntési fa |
| 15 | Most te jössz! | 6 piros, 4 kék golyó, hármat húzunk, legalább 1 kék: 120 − 20 = 100 | – |
| 16 | Összefoglalás | – | – |

### 2.3 Feladatmegoldás (kb. 16 perc, 35 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2021. máj. 18. a) | 3 | egyenesek két párhuzamos egyenes 5 + 2 pontján át | 12 |
| 2 | 2021. máj. 18. b) | 5 | háromszögek ugyanezekből a pontokból | 35 − 10 = 25 |
| 3 | 2024. máj. 16. a) | 5 | négy függvényből legalább kettő | 11 |
| 4 | 2023. máj. 16. e) | 4 | nyolc dolgozat, minden jegyből kettő | 1 · 36 · 15 · 21 = 11 340 |
| 5 | 2026. máj. 17. e) | 5 | legfeljebb 5 csere 11 játékosból | 1024 (a Pascal-sor fele) |
| 6 | 2021. okt. 15. c) | 4 | két szám az 1–5-ből: egész-e az átlaguk? | 4/10 = 0,4 |
| 7 | 2025. máj. 17. b) | 4 | 2 tej- és 4 étcsokisból három: 1 tej + 2 ét | 12/20 = 0,6 |
| 8 | 2026. máj. 18. e) | 5 | három ülőhely 70-ből, legfeljebb egy ablak melletti | ≈ 0,478 |
| 🏠 | 2024. okt. 16. d) | 4 | 5 sütemény 25-ből, pontosan 2 lekváros | ≈ 0,385 |

### 2.4 Tananyag – Gráfok alapjai (kb. 14 perc)
Fejtörő: „Öt ember. Mindenki pontosan három másikkal fog kezet. Meg lehet csinálni? Próbáld ki!” (válasz a 7. dián: nem lehet. Ugyanez a kérdés 2020-ban és 2026-ban is szerepelt az érettségin.)

| # | Dia | Tartalom | Ábra |
|---|---|---|---|
| 1 | Kamerás bevezető | – | – |
| 2 | Hol jön elő az érettségin? | 12 sorban a 13-ból; legtöbbször 2–4 pont | – |
| 3 | Pont, él, fokszám | az emberek a pontok, az ismeretségek az élek | gráf |
| 4 | Nem a rajz számít | ugyanaz a gráf kétféleképpen; a kereszteződés nem pont | gráf átrendeződik |
| 5 | Egyszerű gráf | nincs hurok és többszörös él; a fokszám legfeljebb n − 1 | gráf |
| 6 | A fokszámok összege | minden élnek két vége van: összeg = 2 · élek száma | gráf, számláló |
| 7 | A videó eleji fejtörő | 5 · 3 = 15 páratlan → nincs ilyen gráf (2026. okt. 11., 3 pont) | gráf |
| 8 | Teljes gráf | 10 pont: 10 · 9 / 2 = 45 él (2022. máj. 2., 2 pont) | gráf |
| 9 | Összefüggő gráf, kör | – | gráf |
| 10 | Fa | összefüggő és nincs benne kör; n pont, n − 1 él | gráf |
| 11 | Rajzolás fokszámokból | 5, 4, 3, 2, 2, 2: a legnagyobbal kezdj! (2025. máj. 6., 2 pont) | gráf |
| 12 | Mi a pont, mi az él? | ismeretség, bajnokság, úthálózat | – |
| 13 | Most te jössz! 1. | 1, 2, 2, 3, 4, 4 fokszámok: 8 él | gráf |
| 14 | Most te jössz! 2. | 8 csapat, 19 meccs volt: 28 − 19 = 9 van hátra | gráf |
| 15 | Tipikus hibák | lemarad a felezés; a kereszteződés pontnak látszik | gráf |
| 16 | Összefoglalás | – | – |

### 2.4 Feladatmegoldás (kb. 14 perc, 27 pontnyi érettségi feladat)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. okt. 2. | 2 | ötpontú gráf, fokszámok: 1, 2, 2, 3, 4 | rajz |
| 2 | 2026. máj. 2. | 2 | ötpontú gráf, fokszámösszeg 10, az egyik 4 | rajz, pl. 4, 2, 2, 1, 1 |
| 3 | 2022. okt. 9. | 2 | hatpontú gráf, csak két egyenlő fokszám | rajz, pl. 1, 2, 3, 3, 4, 5 |
| 4 | 2020. máj. 4. | 3 | öt résztvevő ismeretségei | E ismerősei: A és D |
| 5 | 2023. máj. 18. a) | 2 | szántóföld szomszédsági gráfja | rajz, 7 él |
| 6 | 2021. okt. 14. c) | 2 | 7 pont, mindegyik foka 3? | nincs, 21 páratlan |
| 7 | 2024. máj. 18. a) | 4 | hatpontú, hat élű gráf hiányzó fokszáma | 1 |
| 8 | 2021. máj. 16. a), b) | 6 | nyolccsapatos bajnokság, elmaradt meccsek | pl. A, B, E; 20 − 15 = 5 |
| 9 | 2026. okt. 14. d) | 4 | relatív prímek gráfja a 2, 3, 4, 5, 6 számokon | 12 |
| 🏠 | 2020. okt. 17. a) | 2 | öt pont, minden fokszám 2 vagy 3 | rajz |

## 4. Emelt szintű kiegészítő videók

### 2.1 E Tananyag (kb. 13 perc)
Fejtörő: „Húszjegyű számok. Melyikből van több: amiben van 7-es, vagy amiben nincs?” (válasz: amiben van, kb. 7,9 · 10¹⁹ az 1,1 · 10¹⁹ ellen)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, miben több az emelt szint? | egymásra ható feltételek, indoklás |
| 3–4 | Melyik hely szerint bontsak? | 500-nál nagyobb, páros, különböző jegyű: 120 + 64 = 184 |
| 5 | Pontosan egy 7-es | a 7-es helye szerint: 81 + 72 + 72 = 225 |
| 6 | A videó eleji fejtörő | 2025. máj. 9. b), 5 pont |
| 7–8 | Szita tiltott helyekkel | 4 könyv, az 1-es nem első, a 2-es nem második: 24 − 10 = 14 |
| 9–10 | Térképszínezés | melyik tartománnyal kezdj? kör alakban elég-e végigszorozni? |
| 11–12 | Ami forgatással ugyanaz | a kocka lapjai; hogyan sorold fel az eseteket |
| 13 | Érettségi feladat | 2020. máj. 2. b), 5 pont: „hatos” rendszámok → 28 |
| 14 | Összefoglalás | – |

### 2.1 E Feladatmegoldás (kb. 17 perc, 35 pont)
| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. máj. 3. c) | 3 | 299 elemű részhalmazok páros összeggel | 150 |
| 2 | 2024. okt. 6. c) | 4 | négy tartomány három színnel | 18 |
| 3 | 2025. máj. 7. c) | 4 | nyitott doboz festése két színnel, forgatás nélkül számolva | 12 |
| 4 | 2022. máj. 5. b) | 5 | 210 Ft pontosan 6 érmével | 3 mód |
| 5 | 2023. máj. 2. b) | 6 | új magyar rendszámok | 459 · 675 324 = 309 973 716 |
| 6 | 2021. okt. 8. a) | 6 | kétszínű kockák | 8 |
| 7 | 2022. okt. 5. a) | 7 | hat tartomány négy színnel, A és C különböző | 144 |
| 🏠 | 2021. máj. 2. b) | 6 | négyszög négy háromszöge, pontosan 3 szín | 48 |

### 2.2 E Tananyag + feladatok (kb. 14 perc, 18 pont)
Fejtörő: „Hat barát leül egy kerek asztalhoz. Hányféleképpen? Nem 720.” (válasz: 120, ha csak az számít, kinek ki ül mellette jobbról és balról)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | képlet mellé indoklás |
| 3–4 | Honnan jönnek a képletek? | n! / (n − k)!, és miért osztunk az egyformák faktoriálisával |
| 5 | Több blokk | 3 matek- és 4 fizikakönyv tantárgyanként: 2! · 3! · 4! = 288 |
| 6–7 | Nem ülhetnek egymás mellett | 4 fiú, 3 lány: 4! · 5 · 4 · 3 = 1440; a 7! − 5! · 3! miért rossz? |
| 8–9 | Kerek asztal | a fejtörő; Anna és Béla egymás mellett: 4! · 2 = 48; számozott székeknél 720 |
| 10 | Érettségi feladat | 2024. okt. 5. b), 3 pont: dobássorozatok → 60 |
| 11 | Érettségi feladat | 2022. máj. 5. c), 3 pont: érmék sorrendje → 180 + 15 + 20 = 215 |
| 12 | Érettségi feladat | 2024. máj. 5. c), 5 pont: faktoriálisos egyenlet → n = 2 |
| 13 | Érettségi feladat | 2024. okt. 7. c), 7 pont: legalább ketten a saját kulcsukat kapják → 7/24 |
| 14 | Összefoglalás | – |

### 2.3 E Tananyag + feladatok (kb. 16 perc, 25 pont)
Fejtörő: „Öt gombóc fagyit kérsz tálkába, háromféle ízből. Hányféleképpen?” (válasz: 21)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, mit kérnek emelten? | – |
| 3–4 | Golyók és pálcikák | a fejtörő: 7 alatt a 2 = 21; a képlet |
| 5 | Mindegyikből legalább egy | előre kiosztunk egyet-egyet |
| 6–7 | A Pascal-szabály bizonyítása | Annával vagy Anna nélkül; közös nevezővel is |
| 8–9 | A binomiális tétel | (a + b)⁴, miért a Pascal-sor jön ki |
| 10 | Egy tag megkeresése | (2x − 1/x)⁶ állandó tagja: −160 |
| 11 | Sorösszegek | a = b = 1 → 2ⁿ; b = −1 → 0 |
| 12 | Érettségi feladat | 2024. máj. 2. a), b), 8 pont → 22 és 91 |
| 13 | Érettségi feladat | 2020. okt. 2. b), 6 pont: fűszerek → 35 − 10 = 25 |
| 14 | Érettségi feladat | 2023. okt. 6. a), 5 pont: három pár hat emberből → 15 |
| 15 | Érettségi feladat | 2026. okt. 2. c), 6 pont: 218 pontos pontozólap → 400 520 |
| 16 | Összefoglalás + 🏠 | 2022. máj. 8. a), 3 pont: ölelések → 45 |

### 2.4 E Tananyag + feladatok (kb. 14 perc, 18 pont)
Fejtörő: „Le tudod rajzolni ezt az ábrát úgy, hogy nem emeled fel a ceruzát, és egy vonalon sem mész végig kétszer? És hányféleképpen?” (az ábra a 2023. októberi feladat gráfja; a válasz: igen, 12-féleképpen)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, új fogalmak | – |
| 3–4 | Séta, út, körséta, kör | ugyanazon a gráfon, színezett élekkel |
| 5–6 | Komplementer gráf | fokszám: (n − 1) − d; élek: 4 + 6 = 10; a még hátralévő meccsek |
| 7–8 | Izomorf gráfok | ugyanaz másképp rajzolva; a hatszög és a két háromszög nem izomorf |
| 9 | Van ilyen fokszámsorozat? | 3, 3, 3, 1: páros összeg, mégsincs |
| 10 | Érettségi feladat, a fejtörő | 2023. okt. 5. c), 4 pont → 12 bejárás |
| 11 | Érettségi feladat | 2024. máj. 9. a), 5 pont: két teljes gráf, 697 él → k = 17 |
| 12 | Érettségi feladat | 2020. okt. 5. c), 5 pont: függvények fagráfja → 2 (c = 3 vagy c = −5) |
| 13 | Érettségi feladat | 2026. máj. 6. c), 4 pont: 23 mérkőzés → nem lehetséges |
| 14 | Összefoglalás | – |

### 2.5 E Tananyag – Gráfelméleti bizonyítások (kb. 15 perc)
Fejtörő: „Hívj meg hat embert! Mindig lesz köztük három, akik mind ismerik egymást, vagy három, akik közül senki sem ismeri a másikat. Elhiszed?” (bizonyítás a 12. dián)

| # | Dia | Tartalom |
|---|---|---|
| 1–2 | Bevezető, négy eszköz | kétszeres számolás, skatulyaelv, leghosszabb út, indukció |
| 3 | Fokszámösszeg = 2e | bizonyítás |
| 4 | A páratlan fokú pontok száma páros | bizonyítás |
| 5–6 | Mindig van két egyforma fokszám | miért nem lehet egyszerre 0 és n − 1? |
| 7 | Minden fában van levél | leghosszabb út |
| 8–9 | A fának n − 1 éle van | indukció levél elhagyásával; miért marad összefüggő? |
| 10 | Érettségi feladat | 2025. máj. 8. a), 4 pont: lehet-e egy ötpontú fa komplementere is fa? → nem |
| 11 | G vagy a komplementere összefüggő | bizonyítás két esettel |
| 12–13 | A videó eleji fejtörő | hat pont, két szín; öt ponttal már nem igaz |
| 14 | Így mondd el a szóbelin | feltételek, módszer neve, lépések, saját példa |
| 15 | Összefoglalás | – |

### 2.4–2.5 E Feladatmegoldás (kb. 16 perc, 29 pont)
A mappája: `05_graf_bizonyitasok/emelt_feladatmegoldas/`.

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2020. máj. 3. c) | 3 | 9 kék és 3 zöld él: mindig van egyszínű kör | bizonyítás |
| 2 | 2026. máj. 6. a), b) | 6 | minden fokszám legalább 2 ⟹ van kör; a megfordítása | igaz; hamis |
| 3 | 2024. máj. 9. c) | 6 | hat ember, öt különböző válasz: hány kézfogás? | 6 vagy 9 |
| 4 | 2022. máj. 8. b) | 7 | pingpongbajnokság: játszott Dóra Fannival? | nem |
| 5 | 2023. okt. 6. c) | 7 | öt különböző meccsszám: hányat játszott Boróka? | 2 |
| 🏠 | 2021. máj. 6. b) | 9 | hattagú társaság lehetséges ismeretségi hálói | 12 |

## 5. Mappák és nevek
```
oktato_videok/erettsegi/02_kombinatorika_grafok/
  fejlesztesi_terv.md                     (ez a fájl)
  01_osszeszamlalas/        tananyag/  feladatmegoldas/  emelt_tananyag/  emelt_feladatmegoldas/
  02_permutacio_variacio/   tananyag/  feladatmegoldas/  emelt_tananyag/
  03_kombinacio/            tananyag/  feladatmegoldas/  emelt_tananyag/
  04_grafok/                tananyag/  feladatmegoldas/  emelt_tananyag/
  05_graf_bizonyitasok/                                  emelt_tananyag/  emelt_feladatmegoldas/
```
Fájlnév pl. `erettsegi_2_4_grafok`, `erettsegi_2_4_grafok_feladatmegoldas`, `erettsegi_2_4_emelt_grafok`.
Weboldal-kulcsok: `e-osszeszamlalas`, `e-permutacio-variacio`, `e-kombinacio`, `e-grafok`, `e-graf-bizonyitasok`.

## 6. Amit a motorba be kellett építeni (mind kész: `engine/render.html`, `engine/elemek.js`, `engine/abrak.js`)

| Mit | Mihez | Mikor |
|---|---|---|
| **Gráf** (`graf`): pontok, élek egyenként berajzolva, fokszám a pont mellett, él és pont színezése, él törlése, átrendeződés | 2.3, 2.4, 2.5 – ez a legnagyobb munka | 2.4 előtt |
| **Rekesz** (`rekesz`): üres helyek, amelyekbe sorban bekerül a lehetőségek száma | 2.1, 2.2 | elsőként |
| „n alatt a k” jel (`alatt(n, k)`) | 2.3 és minden későbbi valószínűségi videó | 2.3 előtt |
| Pascal-háromszög és rácsút | 2.3 | 2.3 előtt |
| Színezhető tartományok | 2.1 feladatok, 2.1 E | a 2.1 feladatok előtt |
| Golyók és pálcikák, kerek asztal, forgatható kocka | emelt videók | második ütem |

Megvan már: döntési fa, tört, skatulya, dominó, satírozás, feladatkártya forrással.

## 7. A weboldalon talált eltérések
1. **Egymás mellett állók (2.2):** a tananyag csak emelten tanítja az „összekötözést”, de a 2025. májusi középszintű vizsgán 4 pontért kérték (18. d). A középszintű videóban benne lesz.
2. **4-gyel osztható számok képzése (2.1):** a tananyagban csak emelten szerepel, középszinten viszont kétszer is volt (2022. máj. 18. d, 7 pont; 2024. okt. 8., 3 pont).
3. **Feladattérkép, 2026. okt. 14.:** a hivatalos pontozás a) 3, b) 2, c) 2, d) 4; a térképen 2, 2, 4, 3 áll.
4. **Feladattérkép, 2024. okt. 6.** (nyolcszög átlói): nincs a kombinációhoz is besorolva.
5. **2.5 bevezetője:** a bizonyítási feladatokat a II. rész 12–16 pontos feladatainak írja; a vizsgált sorokban 3–6 pontos részfeladatok voltak.
6. **2.5, „Mitől bukik el a tétel…” doboz:** az egyik mondat értelmetlen, át kell írni.

## 8. Sorrend
1. ☑ A terv jóváhagyása.
2. ☑ Motor: rekesz, tartományok → 2.1 és 2.2 (4 videó): `content.js`, forgatókönyv.
3. ☑ Motor: gráf → 2.4 (2 videó).
4. ☑ Motor: alatta-jel, Pascal, rács → 2.3 (2 videó).
5. ☑ Emelt kiegészítők (7 videó).
6. ☐ Hangfelvétel, végleges videók, feltöltés (altémánként is mehet).

A 2.4 azért jön a 2.3 előtt, mert a gráfábra a kézfogásos és az átlós diákhoz is kell.
