# Érettségi felkészítő – 12. Trigonometria: fejlesztési terv

Állapot: **előkészítve** (2026-12-23), a tanár kérésére külön jóváhagyás nélkül. Altémánként egy agent; a feladattáblázatokat az agentek töltik ki (`terv_resz.md`, befűzve a 9. pontba).

## 1. Videók
13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (2020–2026):

| Altéma | Közép | Emelt | Videók |
|---|---|---|---|
| 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög | 11 / 13 | 3 / 13 | tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás |
| 12.2 Egységkör, ívmérték | 1 / 13 | 4 / 13 | 4 videó |
| 12.3 Szinusztétel, koszinusztétel, terület | 8 / 13 | 9 / 13 | 4 videó |
| 12.4 Trigonometrikus függvények és egyenletek | 1 / 13 | 7 / 13 | 4 videó |
| 12.5 Addíciós tételek (csak emelt) | – | 1 / 13 | emelt tananyag, emelt feladatmegoldás |

**Összesen: 8 középszintű + 10 emelt szintű videó.** Kevés hivatalos feladatnál saját, érettségi szintű „Gyakorló feladat”.

## 2. Közös felépítés és ábrák
- **Háromszög-ábra minden feladatnál**: a szokásos jelölés (A, B, C csúcs; a, b, c szemközti oldal; α, β, γ), az ismert adatok kékkel, a keresett piros kérdőjellel; a derékszög jele; magasság szaggatottan.
- **Egységkör** (12.2, 12.4): forgó sugár (`mozgat` vagy több állapot), a vetületek (cos a vízszintes, sin a függőleges) színesen; a grafikonokhoz a 8. témakör `../../08_fuggvenyek/grafikon.js` (G.koord) – a trigonometrikus egyenleteknél a vízszintes y = a egyenes és a metszéspontok.
- **Visszatérő elem: „melyik tétel kell?” döntési kártya** (derékszögű → szögfüggvény; két oldal + közbezárt szög vagy három oldal → koszinusztétel; oldal + szemközti szög → szinusztétel), és figyelmeztetés: a szinusztételnél két megoldás lehet (tompaszög), a számológép fok/radián módja.
- Kerekítés és mértékegység a válaszban (szög tized fokra, ahogy a feladat kéri).
- A síkgeometriai (11. témakör) feladatokkal ne ütközz: grep, és ami Pitagorasszal/hasonlósággal megoldható, az a 11-é; ami szögfüggvényt kíván, az ide tartozik.

## 3. Altémák
### 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög
- Fejtörő: egy 12%-os emelkedőt jelző tábla hány fokos lejtőt jelent? (tg α = 0,12 → α ≈ 6,8°; nem 12°, és nem 0,12·90°)
- Tananyag: szinusz, koszinusz, tangens definíciója (a „szemközti/melletti/átfogó” animáltan kiemelve), oldal és szög kiszámítása, szög számológéppel, emelkedési és lejtési szög, nevezetes szögek (30°, 45°, 60° – a négyzet átlójából és a szabályos háromszög feléből).
- Emelt: összetett feladatok több derékszögű háromszöggel (két helyről mért magasság, „toronyfeladat”), térbeli alkalmazás előkészítése.

### 12.2 Egységkör, ívmérték
- Fejtörő: egy kerék 1 radiánnyit fordul. Mekkora ívet tesz meg egy pont a kerületén, ha a kerék sugara 30 cm? (30 cm – az ív éppen egy sugárnyi; ez az ívmérték lényege)
- Tananyag: szögfüggvények tetszőleges szögre az egységkörön, ívmérték és átváltás, sin²α + cos²α = 1, egyszerű összefüggések (sin(180° − α), cos(−α), tg = sin/cos), előjelek a negyedekben.
- Emelt: előjel és periodicitás alapján összetett átalakítások, egyik szögfüggvényből a többi (negyed szerinti előjellel).

### 12.3 Szinusztétel, koszinusztétel, terület
- Fejtörő: egy tó két partján lévő A és B fa távolságát nem tudod közvetlenül megmérni. C pontból CA = 120 m, CB = 150 m, a látószög 60°. Milyen messze van egymástól a két fa? (koszinusztétel: √(120² + 150² − 120·150) = √18 900 ≈ 137,5 m)
- Tananyag: háromszög területe T = (ab·sin γ)/2, szinusztétel, koszinusztétel (Pitagorasz általánosítása – animáltan: 90°-nál a korrekciós tag eltűnik), a „melyik tétel kell?” döntés, a két megoldás esete.
- Emelt: tételek bizonyítása (szóbeli: szinusztétel a köré írt körrel, koszinusztétel vektorokkal vagy magassággal), összetett sokszögek, Hérón-képlet.

### 12.4 Trigonometrikus függvények és egyenletek
- Fejtörő: egy óriáskerék 60 m magas, 10 perc alatt fordul egyet. Mennyi ideig vagy 45 m fölött egy fordulat alatt? (h(t) = 30 − 30·cos(2πt/10) + … → a kerék tetejének egyharmadán: 10/3 ≈ 3,3 perc; a fejtörő számait az agent gépen ellenőrzi és szükség esetén igazítja)
- Tananyag: sin x és cos x grafikonja (az egységkörről „letekerve”), sin x = a, cos x = a megoldása adott intervallumon (egységkör + grafikon együtt), periódus.
- Emelt: tg x, transzformált trigonometrikus függvények (a·sin(bx + c) + d), összetett egyenletek (másodfokúra visszavezethető, sin²x + cos²x = 1 felhasználása), egyenlőtlenségek, az általános megoldás + k·2π / k·π jelöléssel.

### 12.5 Addíciós tételek (csak emelt)
- Fejtörő: számológép nélkül mennyi a sin 75°? ((√6 + √2)/4 – a 45° + 30° felbontással)
- Emelt tananyag: sin(α ± β), cos(α ± β), tg(α ± β), a kétszeres szögek képletei, levezetés (egységkör, szóbeli tétel), alkalmazás kifejezések átalakításában és egyenletekben.
- Emelt feladatmegoldás: a hivatalos feladat(ok) és gyakorló feladatok (egyenletek, azonosságok bizonyítása).

## 4. Mappák és nevek
```
oktato_videok/erettsegi/12_trigonometria/
  01_derekszogu_haromszog/  02_egysegkor/  03_szinusz_koszinusztetel/  04_trig_egyenletek/   (tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/)
  05_addicios_tetelek/      (emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_12_N_<nev>`, `…_feladatmegoldas`, `erettsegi_12_N_emelt_<nev>`, `…_feladatmegoldas`. Kurzus: `'Érettségi · 12. Trigonometria'`, emelt: `'Érettségi · Emelt szint · 12. Trigonometria'`. Weboldal-kulcsok: `e-derekszogu-haromszog`, `e-egysegkor`, `e-szinusz-koszinusztetel`, `e-trig-fuggvenyek-egyenletek`, `e-addicios-tetelek` (a pontos kulcsot az `ohTaskMap.json`-ban ellenőrizd).

## 7. Sorrend
1. ☑ Terv (2026-12-23). 2. ☐ 12.1–12.5 agentekkel. 3. ☐ Hangfelvétel.

## 9. Feladattáblázatok (az agentek töltik ki)
