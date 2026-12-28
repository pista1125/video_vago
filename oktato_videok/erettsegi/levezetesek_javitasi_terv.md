# Érettségi videók: szép, soronkénti egyenletmegoldások – javítási terv

Állapot (2026-12-28, délután): a **4., 6. és 9. témakör kész** (emelt szint is), az **1., 5., 7. és 15. témakör középszintje kész**. A tanár kérésére most **csak a középszintű videók** (tananyag, feladatmegoldás) készülnek: folyamatban 3., 8., 11., 12., 13., 14., 16. Az emelt videók átírása szünetel. A kész témakörökben több videó diaszáma nőtt, ezért a 7. pont listája ott a régi számozást mutatja.

## 1. Mi a gond?
Sok egyenlet lépései egy sorban, nyilakkal állnak egymás mellett, például `2x + 7 = 5x − 8 ⟶ 15 = 3x ⟶ x = 5`. Máshol az egyenlet el is tűnik, és csak részszámítások látszanak. A 4.1 feladatmegoldó 3. feladatában csak `2⁸ : 2³ = 2⁵` áll, aztán rögtön `n = 5`.

## 2. Az új szabály
1. **Minden lépés új sor**, és minden sor teljes egyenlet: bal oldal, egyenlőségjel, jobb oldal.
2. **Az egyenlőségjelek egymás alatt állnak.**
3. **A sor végén ott a művelet**, mint a füzetben: `| − 3`, `| : 2`, `| · 6`. Ha nem művelet a lépés, rövid indoklás áll ott (összevonás, zárójelbontás).
4. **A felmondott szöveg is ezt követi:** kimondja, mit csinálunk mindkét oldallal, és mi lesz belőle.
5. **Hatványoknál mindig elhangzik és ki is van írva:** „A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük.” Logaritmusnál ugyanez a logaritmus alapjával és a számokkal.
6. Két megoldásnál (x₁, x₂) a két ág egymás alatt vagy két oszlopban fut végig.
7. **A levezetés sorait nem számozzuk.** Az elején nincs se szám, se ikon.
8. A végén ellenőrzés és bekeretezett válasz, ahogy eddig.

**Marad a nyíl**, ahol nem egyenletet oldunk meg: következtetés, bizonyítás, vektor, határérték, szabály („a > 0 ⟶ felfelé nyílik”). Az összegző diák egysoros emlékeztetői is maradnak, ha a levezetés korábban már szerepelt.

## 3. Minták

### Hatvány (4.1 feladatmegoldás, 3. feladat)
```
  (2²)⁴ / 8  =  2ⁿ      | 8 = 2³,  (2²)⁴ = 2⁸
   2⁸ / 2³   =  2ⁿ      | osztásnál a kitevőket kivonjuk
      2⁵     =  2ⁿ
  A hatványalapok megegyeznek, ezért a kitevők is megegyeznek:
       5     =  n
```
Felmondva: „A bal oldalt számoljuk ki, a jobb oldal marad 2 az n-ediken. A számlálóban hatvány hatványa van, a kitevőket összeszorzom: 2 a nyolcadikon. A 8 az 2 a harmadikon. Osztásnál a kitevőket kivonom: 8 mínusz 3, az 5. A bal oldal tehát 2 az ötödiken, a jobb oldal 2 az n-ediken. A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: n egyenlő 5.”

### Elsőfokú egyenlet (6.1 tananyag, 5. dia)
```
  2x + 7  =  5x − 8     | − 2x
       7  =  3x − 8     | + 8
      15  =  3x         | : 3
       5  =  x
```

### Exponenciális egyenlet (6.6 tananyag, 6. dia)
```
    9ˣ⁺¹    =  27ˣ      | 9 = 3²,  27 = 3³
  (3²)ˣ⁺¹   =  (3³)ˣ    | hatvány hatványa: a kitevőket szorozzuk
   3²ˣ⁺²    =  3³ˣ
  A hatványalapok megegyeznek, ezért a kitevők is megegyeznek:
   2x + 2   =  3x       | − 2x
        2   =  x
```

## 4. Hol fordul elő?
Összesen kb. **740 dia 194 videóban** (a 268-ból). A 6. témakör adja a 41%-át.

| Témakör | Dia | Videó | Jellemzően mi |
|---|---|---|---|
| 1. Halmazok és logika | 7 | 5 | részhalmazok száma (2ⁿ = 32), ismeretlen a Venn-ábrán |
| 2. Kombinatorika és gráfok | 5 | 5 | faktoriálisos és (n alatt a k)-s egyenletek |
| 3. Számok és számelmélet | 14 | 7 | ismeretlen alapú számrendszer, szakaszos tört, abszolút érték |
| 4. Hatvány, gyök, logaritmus | 27 | 11 | „mennyi n?”, gyökös és logaritmusos egyenletek, képletbe helyettesítés |
| 5. Algebrai kifejezések | 21 | 11 | képletátrendezés, betűs egyenlet, egyenlet algebrai törttel |
| 6. Egyenletek és egyenlőtlenségek | 300 | 30 | minden egyenlet, egyenletrendszer és egyenlőtlenség |
| 7. Arány, százalék, pénzügyek | 36 | 15 | aránypár, kamatos kamat (mennyi q? mennyi n?), törlesztés |
| 8. Függvények | 63 | 17 | kikötések, zérushely, f(x) = c, inverz függvény |
| 9. Sorozatok | 83 | 18 | a₁, d, q, n kiszámítása, vegyes sorozatos feladatok |
| 10. Analízis | 22 | 8 | paraméterek, f′(x) = 0, metszéspontok |
| 11. Síkgeometria | 54 | 23 | ismeretlen szög és oldal, Pitagorasz-tétel, hasonlósági arány |
| 12. Trigonometria | 33 | 13 | szögfüggvényes és trigonometrikus egyenletek |
| 13. Koordinátageometria | 57 | 16 | egyenes, kör, parabola: metszéspont, érintő, paraméter |
| 14. Térgeometria | 12 | 9 | él, sugár, magasság kiszámítása |
| 15. Statisztika | 2 | 2 | ismeretlen adat |
| 16. Valószínűség | 4 | 4 | ismeretlen valószínűség, 1 − 0,95ⁿ > 0,5 |

A szám becslés: a nyilas sorokat programmal kerestem ki. A 6. témakörben minden ilyen dia szerepel (néhány közülük összegzés vagy szabály lesz), a többi témakörben kézzel válogattam le a valódi egyenleteket. A nyíl nélküli hiányos levezetéseket (mint a 4.1-ben) az egyes videók átírásakor, diánként keresem meg, ezért a lista még bővülhet.

## 5. Már felvett hangok
Hang a 2.1–2.4 tananyag- és feladatmegoldó videójához, valamint a 4.1 tananyaghoz van.
- **2.1–2.4:** a középszintű videókban nincs javítandó egyenlet, a felvételek maradnak.
- **4.1 tananyag:** egyetlen dia érintett, a 14. (`2⁷ · 2⁶ / 2³ = 2ⁿ`). A képernyőt úgy írom át, hogy a mostani hang illjen hozzá, a hatványalapos mondat pedig kiírva jelenik meg. Ha el is szeretnéd mondani, csak a `14.mp4`-et kell újra felvenni.

**A 4.1 feladatmegoldást és a többi listázott videót a javítás után érdemes felvenni**, mert a szövegük változik.

## 6. A munka menete
1. **Új „levezetés” elem a motorban** (`engine/render.html`, `engine/elemek.js`): egymás alatti egyenlőségjelek, jobb oldalt a művelet, soronként íródik.
2. **Próba:** a teljes 4.1 feladatmegoldás átírása. Ezt megnézed, és csak a jóváhagyásod után megyek tovább.
3. **4. témakör** többi videója, mert most ezt veszed fel.
4. **6. témakör**, altémánként (6.1 → 6.8).
5. **5., 7., 8., 9. témakör**, ahol a legtöbb a számolós egyenlet.
6. **10–13. témakör**, majd a kisebbek: **1., 2., 3., 14., 15., 16.**
7. Minden videónál: új forgatókönyv és csúszkás előnézet, a diák átnézése állóképen, a számolások ellenőrzése.
8. A szabály bekerül a CLAUDE.md-be, hogy az új leckék már így készüljenek.

**Hosszú levezetések:** ha egy dián nem fér el olvasható méretben, két diára bontom. Ilyenkor a későbbi diák sorszáma (és a hangfájlok neve) eltolódik. Felvett videóban ezért nem bontok diát.

## 7. Diánkénti lista
A számok a diák sorszámai, ugyanazok, mint a forgatókönyvben.

### 1. Halmazok és logika
- **1.1** – feladatmegoldás: 6; emelt tananyag: 11; emelt feladatmegoldás: 14
- **1.2** – feladatmegoldás: 3, 8, 9
- **1.4** – feladatmegoldás: 8

### 2. Kombinatorika és gráfok
- **2.2** – emelt tananyag: 10; emelt feladatmegoldás: 9
- **2.3** – emelt tananyag: 10
- **2.4** – emelt feladatmegoldás: 2
- **2.5** – emelt feladatmegoldás: 10

### 3. Számok és számelmélet
- **3.2** – feladatmegoldás: 10; emelt tananyag: 10; emelt feladatmegoldás: 7
- **3.3** – tananyag: 15; feladatmegoldás: 3, 7; emelt tananyag: 3, 4, 5, 11; emelt feladatmegoldás: 2, 6, 8, 10

### 4. Hatvány, gyök, logaritmus
- **4.1** – tananyag: 14; feladatmegoldás: 2, 3, 5, 6, 7, 9, 11; emelt feladatmegoldás: 7
- **4.2** – tananyag: 4, 5, 10; feladatmegoldás: 5, 12, 14; emelt tananyag: 10; emelt feladatmegoldás: 5, 10
- **4.3** – tananyag: 3; feladatmegoldás: 9; emelt tananyag: 5, 7, 9; emelt feladatmegoldás: 4, 7, 9, 11

### 5. Algebrai kifejezések
- **5.1** – tananyag: 9, 10, 11, 13; feladatmegoldás: 5, 7, 8, 10; emelt tananyag: 7; emelt feladatmegoldás: 4, 5
- **5.2** – tananyag: 3; feladatmegoldás: 7; emelt feladatmegoldás: 3
- **5.3** – tananyag: 3; feladatmegoldás: 4, 13; emelt tananyag: 8; emelt feladatmegoldás: 9, 11, 13

### 6. Egyenletek és egyenlőtlenségek
- **6.1** – tananyag: 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17; feladatmegoldás: 3, 5, 7, 9, 11, 13, 16, 18; emelt tananyag: 3, 5, 6, 7, 9, 11, 12, 13; emelt feladatmegoldás: 3, 5, 6, 8, 10, 12, 14, 15, 17
- **6.2** – tananyag: 4, 6, 8, 9, 10, 11, 12, 13, 14, 16; feladatmegoldás: 2, 3, 5, 6, 8, 10, 12, 14, 15, 16; emelt tananyag: 3, 4, 5, 6, 8, 9, 10, 11, 12, 14; emelt feladatmegoldás: 2, 4, 5, 6, 7, 9, 11, 13, 15, 17
- **6.3** – tananyag: 3, 4, 5, 7, 8, 9, 12, 13, 14, 15, 16, 17; feladatmegoldás: 2, 4, 6, 8, 9, 10, 11, 13, 15, 17, 19, 20; emelt tananyag: 4, 5, 7, 8, 9, 10, 11, 13, 14, 15; emelt feladatmegoldás: 2, 3, 4, 5, 7, 8, 10, 11, 12, 14, 16
- **6.4** – tananyag: 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15; feladatmegoldás: 2, 3, 5, 6, 7, 8, 9, 10, 12; emelt tananyag: 3, 9, 11, 12, 13; emelt feladatmegoldás: 2, 3, 5, 7, 8, 11, 12, 13, 14
- **6.5** – tananyag: 4, 5, 6, 8, 9, 10, 11, 13, 14, 15, 17; feladatmegoldás: 2, 4, 6, 8, 10, 13, 15, 17, 19; emelt tananyag: 3, 4, 5, 6, 7, 8, 9, 11, 12; emelt feladatmegoldás: 2, 4, 6, 8, 10, 12, 15, 19
- **6.6** – tananyag: 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17; feladatmegoldás: 2, 4, 6, 10, 12, 16, 18, 19, 20, 22; emelt tananyag: 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16; emelt feladatmegoldás: 3, 5, 7, 9, 11, 13, 15, 17
- **6.7** – tananyag: 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15; feladatmegoldás: 2, 4, 6, 7, 9, 11, 13, 15, 17, 19, 20; emelt tananyag: 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13; emelt feladatmegoldás: 3, 5, 7, 8, 10, 12, 14, 16
- **6.8** – emelt tananyag: 5, 7, 8, 9, 10, 11, 12, 13, 14, 16; emelt feladatmegoldás: 3, 6, 7, 8, 11, 13, 14, 16, 17

### 7. Arány, százalék, pénzügyek
- **7.1** – tananyag: 4, 11; feladatmegoldás: 8, 14; emelt tananyag: 5, 12; emelt feladatmegoldás: 5, 15
- **7.2** – tananyag: 4; feladatmegoldás: 19; emelt tananyag: 10; emelt feladatmegoldás: 12
- **7.3** – tananyag: 11, 12, 13, 14; feladatmegoldás: 7, 10, 12, 14, 15, 16, 17; emelt tananyag: 7, 8, 9
- **7.4** – tananyag: 10, 11, 13; feladatmegoldás: 13; emelt tananyag: 4, 7, 11; emelt feladatmegoldás: 7, 8, 14

### 8. Függvények
- **8.1** – tananyag: 8, 15, 16; feladatmegoldás: 9, 14, 18; emelt tananyag: 3, 5, 6, 7, 12; emelt feladatmegoldás: 15, 16, 18, 20
- **8.2** – tananyag: 4; feladatmegoldás: 12, 17, 19; emelt tananyag: 7, 12; emelt feladatmegoldás: 3, 5, 9, 11, 15
- **8.3** – tananyag: 7, 12, 13, 15; feladatmegoldás: 8, 18, 20; emelt tananyag: 6, 7, 13; emelt feladatmegoldás: 3, 9, 11, 13, 15
- **8.4** – tananyag: 13, 15; feladatmegoldás: 2, 3, 5, 9, 10, 17, 18; emelt tananyag: 5
- **8.5** – emelt tananyag: 6, 10, 11, 13, 14, 15; emelt feladatmegoldás: 5, 12, 13, 15, 16, 18

### 9. Sorozatok
- **9.1** – tananyag: 7, 16; feladatmegoldás: 5; emelt tananyag: 8, 11, 12; emelt feladatmegoldás: 3, 13, 16
- **9.2** – tananyag: 10, 12, 14, 16; feladatmegoldás: 3, 5, 7, 9, 11, 13, 15; emelt tananyag: 6, 7, 11, 13; emelt feladatmegoldás: 5, 6, 8, 10, 11, 12, 14
- **9.3** – tananyag: 6, 7, 13, 14, 15; feladatmegoldás: 11, 15, 16; emelt tananyag: 4, 6, 7, 8, 9, 11, 13, 14; emelt feladatmegoldás: 2, 3, 4, 5, 9, 10, 13, 17
- **9.4** – tananyag: 6, 7, 8, 9, 11, 14, 15; feladatmegoldás: 3, 4, 6, 8, 10, 12, 14; emelt tananyag: 4, 6, 8, 9, 11, 12; emelt feladatmegoldás: 3, 6, 9, 11, 12, 14
- **9.5** – emelt tananyag: 14; emelt feladatmegoldás: 19

### 10. Analízis
- **10.1** – emelt tananyag: 14, 16; emelt feladatmegoldás: 13
- **10.2** – emelt tananyag: 13, 14; emelt feladatmegoldás: 5, 8, 10, 13, 15, 18, 19
- **10.3** – emelt tananyag: 15; emelt feladatmegoldás: 5, 6, 10
- **10.4** – emelt tananyag: 6, 12, 14; emelt feladatmegoldás: 9, 13, 15

### 11. Síkgeometria
- **11.1** – tananyag: 4, 5, 9; feladatmegoldás: 3, 11; emelt feladatmegoldás: 3, 5, 7, 12
- **11.2** – tananyag: 9; feladatmegoldás: 5, 7, 11, 13, 17, 20, 21; emelt tananyag: 13, 14, 15; emelt feladatmegoldás: 3
- **11.3** – tananyag: 4, 5, 9, 11; feladatmegoldás: 4; emelt tananyag: 6, 10, 11; emelt feladatmegoldás: 9, 11, 17
- **11.4** – feladatmegoldás: 17; emelt tananyag: 12
- **11.5** – feladatmegoldás: 20; emelt feladatmegoldás: 3, 15
- **11.6** – tananyag: 8, 10, 14; feladatmegoldás: 9, 18; emelt tananyag: 6, 11, 12; emelt feladatmegoldás: 12
- **11.7** – tananyag: 4, 5, 8; feladatmegoldás: 15; emelt tananyag: 9, 14; emelt feladatmegoldás: 7, 19

### 12. Trigonometria
- **12.1** – tananyag: 12, 15, 20; feladatmegoldás: 9; emelt feladatmegoldás: 6, 18
- **12.2** – emelt feladatmegoldás: 11, 14, 16, 20
- **12.3** – tananyag: 4, 9, 12; emelt tananyag: 12, 13; emelt feladatmegoldás: 13
- **12.4** – tananyag: 13, 15; feladatmegoldás: 17; emelt tananyag: 9, 12, 13, 16, 17; emelt feladatmegoldás: 5, 7, 9, 20
- **12.5** – emelt tananyag: 17; emelt feladatmegoldás: 3, 7, 15, 17

### 13. Koordinátageometria
- **13.1** – tananyag: 12; feladatmegoldás: 16; emelt tananyag: 5, 16; emelt feladatmegoldás: 7, 8, 12, 14, 16
- **13.2** – feladatmegoldás: 14; emelt feladatmegoldás: 7, 11
- **13.3** – tananyag: 10, 13, 14; feladatmegoldás: 5, 9, 13, 15, 18, 20; emelt tananyag: 4, 11, 13, 15; emelt feladatmegoldás: 5, 7, 12, 14, 17
- **13.4** – tananyag: 12, 13, 14, 16; feladatmegoldás: 14, 15, 17, 19; emelt tananyag: 5, 6, 9, 12, 13; emelt feladatmegoldás: 7, 8, 9, 11, 15
- **13.5** – emelt tananyag: 7, 12, 14, 16; emelt feladatmegoldás: 3, 7, 10, 14, 16

### 14. Térgeometria
- **14.1** – feladatmegoldás: 7; emelt tananyag: 8
- **14.2** – tananyag: 6; emelt tananyag: 14; emelt feladatmegoldás: 10
- **14.3** – emelt tananyag: 6, 8, 15, 16; emelt feladatmegoldás: 20
- **14.4** – feladatmegoldás: 5; emelt tananyag: 5

### 15. Statisztika
- **15.2** – emelt tananyag: 15
- **15.3** – feladatmegoldás: 9

### 16. Valószínűség
- **16.1** – emelt tananyag: 6
- **16.2** – feladatmegoldás: 19; emelt feladatmegoldás: 5
- **16.4** – emelt feladatmegoldás: 3
