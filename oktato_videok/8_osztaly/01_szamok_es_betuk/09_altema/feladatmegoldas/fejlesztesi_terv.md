# Fejlesztési terv – 8. osztály · I. Számok és betűk · 9. Betűs kifejezések (ismétlés) · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/betus-kifejezesek-ismetles` (AlgebraIntroQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit (5x²y, 3x + 5x, 7a² − 10a² + 4a², 4x + 3y − 2x + 5y, 3x + 2y, 2x + 3x², x + x, „gondolj egy számra”, 3x² − 2x + 5 (x = −2), 2a − 3b + 4a + b).

## A videó szerkezete (kb. 11 perc + bevezető + intro)
Kamerás bevezető (01.mp4) → intro 3 („… · 9. lecke”, „Betűs kifejezések (ismétlés) – feladatmegoldás”) → 8 feladat (8 dia) → zárás + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz |
|---|-------|---------|-------------------|
| 1 | ⭐ | 2x² − 5x + 8 − x³: tagok, együtthatók, konstans | 4 tag; 2, −5, −1; konstans 8 (✗ az 5x együtthatója 5) |
| 2 | ⭐ | Egyneműek? 3x² és 2x · 4ab és −ba · 5x²y és 5xy² · 7 és −2 | nem · igen (3ab) · nem (csapda) · igen |
| 3 | ⭐ | −(4x − 7) · 5x − (3x − 4) + 2 | −4x + 7 · 2x + 6 (✗ 2x − 2) |
| 4 | ⭐⭐ | 2(x + 3) − 3(x − 2) · 4(2x − 1) − 3(3x − 2) + x | −x + 12 · 2 (az x kiesik!) |
| 5 | ⭐⭐ | x² − 4x (x = −3) · −x² + 2x (x = −4) | 21 · −24 (✗ −x² = +16) |
| 6 | ⭐⭐ | a² − 2ab + b² (a = 5, b = −3) | 25 + 30 + 9 = 64 = 8² (előzetes a nevezetes azonossághoz) |
| 7 | ⭐⭐⭐ | Három egymást követő egész összege mindig osztható 3-mal? | n + (n + 1) + (n + 2) = 3(n + 1) ✓; „néhány példa ≠ bizonyítás” |
| 8 | ⭐⭐⭐ | x/2 + x/3 · (2x − 4)/2 − (3x − 9)/3 | 5x/6 (✗ 2x/5) · 1 |
| 🏠 | kihívás | \|2x − 5\| − 3x, ha x = −2 | (15 – a videóban nincs megoldás) |

## Motor
Új elem nem kell.

## Lépések
1. ✅ `content.js` (10 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/09_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
