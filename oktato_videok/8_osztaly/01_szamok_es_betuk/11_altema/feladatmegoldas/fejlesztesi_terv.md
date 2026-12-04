# Fejlesztési terv – 8. osztály · I. Számok és betűk · 11. Többtagú kifejezések szorzata · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/tobbtagu-kifejezesek-szorzata` (PolynomialMultQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit ((x + 3)(x + 5), (2x − 1)(3x + 4), (3 + 4)², (x + 4)², (2x + 3y)², (x − 5)², (3x − 1)², (x + 6)(x − 6), (2a + 5)(2a − 5), 42 · 38, 99², x² + 10x + 25, x² − 49, (x − 3)²).

## A videó szerkezete (kb. 11 perc + bevezető + intro)
Kamerás bevezető (01.mp4) → intro 3 („… · 11. lecke”, „Többtagú kifejezések szorzata – feladatmegoldás”) → 8 feladat (8 dia) → zárás + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz |
|---|-------|---------|-------------------|
| 1 | ⭐ | (x − 7)(x − 2) · (2x − 3)(3x + 2) | x² − 9x + 14 (✗ −14) · 6x² − 5x − 6 |
| 2 | ⭐ | (2x + 3)² · (3x − 4)² | 4x² + 12x + 9 · 9x² − 24x + 16 (✗ 9x² − 16, ✗ 3x²) |
| 3 | ⭐ | (4x + 5)(4x − 5) · (5x − 2y)(5x + 2y) | 16x² − 25 · 25x² − 4y² |
| 4 | ⭐⭐ | Hiányzó tag: 9x² + … + 25 = (3x + 5)² · x² − … + 49 = (x − 7)² · … − 12x + 4 = (3x − 2)² | 30x · 14x · 9x² |
| 5 | ⭐⭐ | Fejben: 52 · 48 · 103 · 97 · 65² − 35² | 2496 · 9991 · 3000 |
| 6 | ⭐⭐ | Szorzattá: x² − 81 · 4x² − 49 · x² − 14x + 49 | (x + 9)(x − 9) · (2x + 7)(2x − 7) · (x − 7)² (✗ x² + 81) |
| 7 | ⭐⭐⭐ | (x + 3)² − (x − 3)² · (2x − 1)(x + 4) − (x + 2)² | 12x · x² + 3x − 8 (✗ zárójel nélkül) |
| 8 | ⭐⭐⭐ | x oldalú négyzet +4 cm: mennyivel nő a terület? · bónusz: (x² − 25)/(x − 5) | 8x + 16 (✗ 16) · x + 5 |
| 🏠 | kihívás | (x² + 6x + 9)/(x + 3) | (x + 3 – a videóban nincs megoldás) |

## Motor
Új elem nem kell. (Ötlet későbbre: a 8. feladathoz egy négyzetes területábra – a négyzet + két csík + a kis négyzet – szemléletesebb lenne, ehhez új `terulet` ábra kellene a motorba.)

## Lépések
1. ✅ `content.js` (10 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/11_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
