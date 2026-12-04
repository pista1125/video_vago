# Fejlesztési terv – 8. osztály · I. Számok és betűk · 7. A négyzetgyök fogalma · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/a-negyzetgyok-fogalma` (SqrtConceptQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit (√25, √9, √100, √0,25, √(4/9), 49 m²-es ágyás, x² = 25, √(−4), (√7)², √((−5)²), a négyzetszámok táblázata, „√16 = ±4” kvíz).

## A videó szerkezete (kb. 11 perc + bevezető + intro)
Kamerás bevezető (01.mp4) → intro 3 („… · 7. lecke”, „A négyzetgyök fogalma – feladatmegoldás”) → 8 feladat (10 dia) → zárás + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz | Ábra |
|---|-------|---------|-------------------|------|
| 1 | ⭐ | √121 − √36 · √(100 − 64) | 5 · 6 (✗ 10 − 8 = 2) | – |
| 2 | ⭐ | √0,09 · √0,0004 · √1,44 | 0,3 · 0,02 (✗ 0,2) · 1,2; „feleannyi tizedesjegy” | – |
| 3 | ⭐⭐ | √((−9)²) · (√17)² · √((−12)²) + √(12²) · √((−5)²) − (√5)² | 9 · 17 · 24 · 0 | – |
| 4 | ⭐⭐ | Értelmezés: √(x − 5) · √(8 − 2x) · √(−x) · √(x² + 9) | x ≥ 5 · x ≤ 4 · x ≤ 0 · minden x | **számegyenes** (két sugár) |
| 5 | ⭐⭐ | x² = 36 és √36 · √(36 + 64) = √36 + √64 ? | ±6, de √36 = 6 · hamis: 10 ≠ 14 | badge |
| 6 | ⭐⭐ | Négyzet: T = 169 cm², K = ? | a = 13, K = 52 cm (✗ 4 · 169) | – |
| 7 | ⭐⭐⭐ | √54 és −√30 helye · a √83-hoz legközelebbi egész | 7–8 · −6 és −5 között · 9 | **számegyenes** |
| 8 | ⭐⭐⭐ | √(2x + 1) = 5 · √x = −3 | x = 12 (ellenőrzés) · nincs megoldás (✗ 9) | – |
| 🏠 | kihívás | Sorrend: √20, 4,5, √25 | (√20 < 4,5 < √25 – a videóban nincs megoldás) | – |

## Motor
Új elem nem kell (szamegyenes, line, valasz, note).

## Lépések
1. ✅ `content.js` (12 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/07_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
