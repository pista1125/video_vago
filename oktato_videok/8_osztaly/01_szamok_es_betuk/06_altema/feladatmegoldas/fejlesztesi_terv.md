# Fejlesztési terv – 8. osztály · I. Számok és betűk · 6. Hatványozás · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/hatvanyozas` (PowersQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit (2⁵, (−3)², −3², 2³ · 2⁴, 5⁶ : 5⁴, (2³)², (2 · 5)³, (2/3)², 2⁻³, (2/3)⁻², 350 000, 0,000 42, Föld–Hold, 42 · 10³, 2⁴², 2⁵ · 2⁻³).

## A videó szerkezete (kb. 11 perc + bevezető + intro)
Kamerás bevezető (01.mp4) → intro 3 („… · 6. lecke”, „Hatványozás – feladatmegoldás”) → 8 feladat (9 dia) → zárás + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz |
|---|-------|---------|-------------------|
| 1 | ⭐ | 0⁶ · 0,1³ · (−5)² · −5² · 7⁰ | 0 · 0,001 (✗ 0,3) · 25 · −25 · 1 |
| 2 | ⭐ | 3⁴ · 3³ : 3⁵ · (5²)³ : 5⁴ · 2⁸ : 2⁵ | 3² = 9 · 5² = 25 (✗ 5⁵) · 2³ = 8 |
| 3 | ⭐⭐ | 2⁵ · 5⁵ · 12³ : 4³ · 24⁴ : 6⁴ | 10⁵ · 3³ = 27 · 4⁴ = 256 (azonos kitevő) |
| 4 | ⭐⭐ | 3⁻² · (1/2)⁻³ · 10⁻² · 10⁵ | 1/9 · 8 · 1000 |
| 5 | ⭐⭐ | Normálalak: 450 000 000 · 0,000 007 2 · 0,35 · 10⁴ | 4,5 · 10⁸ · 7,2 · 10⁻⁶ · 3,5 · 10³ (✗ 10⁵) |
| 6 | ⭐⭐ | (3 · 10⁵)(4 · 10³) · (8,4 · 10⁸) : (2,1 · 10³) · 2 · 10⁴ + 3 · 10³ | 1,2 · 10⁹ · 4 · 10⁵ · 2,3 · 10⁴ (✗ 5 · 10⁷) |
| 7 | ⭐⭐⭐ | A fény 3 · 10⁸ m/s: hány m 1 perc alatt? | 18 · 10⁹ = 1,8 · 10¹⁰ m |
| 8 | ⭐⭐⭐ | (4³ · 2⁴) : 8² = 2^? · 2ˣ = 8 · 4³ | 2⁴ = 16 · x = 9 (minden 2-es alapon) |
| 🏠 | kihívás | (10⁷ · 6⁴) : (2⁴ · 3⁴ · 10⁵) | (100 – a videóban nincs megoldás) |

## Motor
Új elem nem kell. Kitevő: `<sup>`.

## Lépések
1. ✅ `content.js` (11 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/06_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
