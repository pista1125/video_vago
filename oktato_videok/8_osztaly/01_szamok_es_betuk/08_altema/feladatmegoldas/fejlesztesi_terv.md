# Fejlesztési terv – 8. osztály · I. Számok és betűk · 8. Számok négyzetgyöke · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/szamok-negyzetgyoke` (SquareRootsQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit (√3600, √2 · √18, √(25/81), √0,09, √(9 + 16), √50, √72, √48, 3√5 = √45, 3√5 vs 2√11, √20, a szoba, √75).

## A videó szerkezete (kb. 11 perc + bevezető + intro)
Kamerás bevezető (01.mp4) → intro 3 („… · 8. lecke”, „Számok négyzetgyöke – feladatmegoldás”) → 8 feladat (9 dia) → zárás + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz |
|---|-------|---------|-------------------|
| 1 | ⭐ | √289 · √(64/121) · √12 · √3 · √80 : √5 | 17 · 8/11 · 6 · 4 |
| 2 | ⭐ | Kiemelés: √108 · √300 · √98 | 6√3 (✗ 2√27) · 10√3 · 7√2 |
| 3 | ⭐⭐ | 2√3 + 5√3 − √3 · √20 + √45 · √50 + √18 − √8 | 6√3 · 5√5 (✗ √65) · 6√2 |
| 4 | ⭐⭐ | 4√2 vs 3√3 · a legnagyobb: 5√3, 6√2, 3√7, 2√15 | √32 > √27 · 5√3 = √75 (bevitel a gyökjel alá) |
| 5 | ⭐⭐ | (2√5)² · (3√2)² − (2√3)² | 20 (✗ 10) · 6 |
| 6 | ⭐⭐ | Irracionális? √16, √(25/9), √8, √0,04 | csak √8 (badge-ek) |
| 7 | ⭐⭐⭐ | (√7 + √2)(√7 − √2) · √2 · (√8 + √18) | 5 (a √14-ek kiesnek) · 4 + 6 = 10 |
| 8 | ⭐⭐⭐ | 2√10 helye · √2,5 · √10 | √40 ⟹ 6 és 7 között (✗ 3 és 4) · √25 = 5 |
| 🏠 | kihívás | √200 − √32 | (6√2 – a videóban nincs megoldás) |

## Motor
Új elem nem kell.

## Lépések
1. ✅ `content.js` (11 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/08_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
