# Fejlesztési terv – 8. osztály · I. Számok és betűk · 5. Mit tudunk a racionális számokról? · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/mit-tudunk-a-racionalis-szamokrol` (RationalOperationsQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit (17 + 38 + 3, 7 · 102, 69 : 3, 2,5 · 17 · 4, 14 · 3/7 + 21 · 3/7, (−2)⁴, 20 − 3 · (4 − 6)² : 6, 12 : 3 · 2, 2/3 + 1/4, 3/5 : 9/10, 1/2 + 1/3 · 3/4).

## A videó szerkezete (kb. 10 perc + bevezető + intro)
Kamerás bevezető (01.mp4; itt kérjük, hogy tegyék el a számológépet) → intro 3 („… · 5. lecke”, „Mit tudunk a racionális számokról? – feladatmegoldás”) → 8 feladat (9 dia) → zárás + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz |
|---|-------|---------|-------------------|
| 1 | ⭐ | (−4)(−3)(−2) · (−6) − (−14) · (−18) : (−3) · 0 : (−5) | −24 · 8 · 6 · 0 |
| 2 | ⭐ | 8 − 2 · 3 + 4 · 15 − 3 · (7 − 4) | 6 (✗ 22) · 6 (✗ 36) |
| 3 | ⭐⭐ | 125 · 7,8 · 0,8 · 7,4 · 13,8 − 7,4 · 3,8 | 780 (csoportosítás) · 74 (kiemelés) |
| 4 | ⭐⭐ | 3/4 + 2/5 · 5/6 − 7/9 · 5/12 : 15/16 | 23/20 · 1/18 · 4/9 (✗ 3/4 + 2/5 = 5/9) |
| 5 | ⭐⭐ | (−1)²⁰²⁶ + (−1)²⁰²⁷ · (−2)³ + (−3)² | 0 · 1 |
| 6 | ⭐⭐ | (2/3 − 1/2) : 5/6 · 12 − 4 · [3 − 2 · (5 − 8)] | 1/5 · −24 |
| 7 | ⭐⭐⭐ | (1 − 1/3)(1 − 1/4)(1 − 1/5); bónusz: 1 − 1/100-ig | 2/5 (kiesnek a tényezők) · 1/50 |
| 8 | ⭐⭐⭐ | 48 · (5/6 − 3/8 + 7/12) közös nevező nélkül | 40 − 18 + 28 = 50 (széttagolás) |
| 🏠 | kihívás | 1 : (1 + 1 : (1 + 1/2)) lánctört | (3/5 – a videóban nincs megoldás) |

## Motor
Új elem nem kell (feladat, szunet, line, valasz, note). A törtek „a/b” alakban, a kitevők `<sup>`-pal.

## Lépések
1. ✅ `content.js` (11 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/05_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
