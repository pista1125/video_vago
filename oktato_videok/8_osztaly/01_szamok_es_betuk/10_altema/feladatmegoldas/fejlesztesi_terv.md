# Fejlesztési terv – 8. osztály · I. Számok és betűk · 10. Betűs kifejezések szorzása és a kiemelés · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/betus-kifejezesek-szorzasa-es-kiemeles` (FactoringQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit (3x · 4y, 2a² · 5a³, (−4x²y)(3xy³), 3(2x + 5), −2x(3x − 4), 4a²(2a³ − 3a + 1), 6x + 9, 8x² − 12x, 15a³b² + 10a²b³, −4x − 8, 5a + 5, 37 · 13 + 37 · 87, 12x² + 18x).

## A videó szerkezete (kb. 11–12 perc + bevezető + intro)
Kamerás bevezető (01.mp4) → intro 3 („… · 10. lecke”, „Betűs kifejezések szorzása és a kiemelés – feladatmegoldás”) → 8 feladat (9 dia) → zárás + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz |
|---|-------|---------|-------------------|
| 1 | ⭐ | 5x³ · (−2x) · (3xy)² · (−2a²b)(3ab³)(−4a) | −10x⁴ · 9x²y² (✗ 3x²y²) · 24a⁴b⁴ |
| 2 | ⭐ | 2x(3x² − 4x + 1) · −5a(2a − 3b) | 6x³ − 8x² + 2x · −10a² + 15ab (✗ −15ab) |
| 3 | ⭐⭐ | 4x²(2x − 3) − 3x(x² − 4x) · 7x(x − 2) − x(7x − 14) | 5x³ · 0 |
| 4 | ⭐⭐ | Kiemelés: 15a²b + 10ab² · 18x⁴ − 24x³ + 12x² · −6x − 18 | 5ab(3a + 2b) · 6x²(3x² − 4x + 2) · −6(x + 3) (✗ x − 3) |
| 5 | ⭐⭐ | Melyik NEM egyenlő 12x² − 18x-szel? A–D | D: 6x(2x + 3) (visszaszorzással) |
| 6 | ⭐⭐ | Téglalap: 3x és 2x − 5: T, K | 6x² − 15x · 10x − 10 (ellenőrzés x = 4-gyel) |
| 7 | ⭐⭐⭐ | 4(2x − 3) − 3(2x − 4), x = 199 | 2x = 398 („előbb egyszerűsíts”) |
| 8 | ⭐⭐⭐ | a(x − y) + b(y − x) · (6x² − 9x)/(3x) | (x − y)(a − b) · 2x − 3 (✗ 2x − 9x) |
| 🏠 | kihívás | 20x³y² − 15x²y³ = 5x²y² · (…) | (4x − 3y – a videóban nincs megoldás) |

## Motor
Új elem nem kell.

## Lépések
1. ✅ `content.js` (11 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/10_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
