# Fejlesztési terv – 8. osztály · I. Számok és betűk · 12. Összefoglalás · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/osszefoglalas` (ChapterSummaryQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Vegyes feladatsor** (témazáró-felkészítés): az I. fejezet minden témaköréből 1–2 feladat, a végén két „témaköröket összekötő” feladat.
**Nem ismétli** a tananyagvideó példáit (10 elem részhalmazai, „Minden diák szereti a matekot”, a villámkérdések: A ∩ B = {2, 3}, 12 a nevezőben, 2⁻², √(9 + 16), (x + 1)²).

## A videó szerkezete (kb. 10–11 perc + bevezető + intro)
Kamerás bevezető (01.mp4; „olyan, mint egy témazáró”, „ha nem megy, nézd vissza a témakör videóját”) → intro 3 („… · 12. lecke”, „Összefoglalás – feladatmegoldás”) → 8 feladat (8 dia) → zárás („mire figyelj a témazáróban”) + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Témakör | Feladat | Megoldás / válasz | Ábra |
|---|-------|---------|---------|-------------------|------|
| 1 | ⭐ | Logika | Tagadd: „Minden hétvégén esik.” · 25 tanuló, ugyanaz a hónap? | „Van olyan hétvége, amikor nem esik” (✗ „egyik sem”) · 25 = 2 · 12 + 1 ⟹ 3 | – |
| 2 | ⭐ | Halmazok | A = 12 osztói, B = 8 osztói: ∩, ∪, A \ B | {1, 2, 4} · {1, 2, 3, 4, 6, 8, 12} · {3, 6, 12}; max(A ∩ B) = lnko | **venn** |
| 3 | ⭐⭐ | Racionális számok | 0,3̇ + 1/6 · (−2/3) · 9/4 − (−1/2) | 1/2 · −1 | – |
| 4 | ⭐⭐ | Hatványozás | 2⁻³ · 4² · (6 · 10⁻³)(5 · 10⁷) | 2 · 3 · 10⁵ (30 · 10⁴ nem normálalak) | – |
| 5 | ⭐⭐ | Négyzetgyök | (√50 − √18) : √2 · a √110-hez legközelebbi egész | 2 · 10 (10,5² = 110,25; ✗ 11) | – |
| 6 | ⭐⭐ | Betűs kifejezések | 9a² + 12ab + 4b² szorzattá · (3x − 2y)² − (3x + 2y)² | (3a + 2b)² · −24xy | – |
| 7 | ⭐⭐⭐ | Gyök + azonosság | (√3 + √2)² | 5 + 2√6 (✗ 5) | – |
| 8 | ⭐⭐⭐ | Logika + hatvány | Hány négyjegyű szám, minden jegye páratlan? | 5⁴ = 625 (mint a 2ⁿ részhalmaz) | – |
| 🏠 | kihívás | Azonosságok | (x² − 9)/(x + 3) + (x² + 6x + 9)/(x + 3) | (2x – a videóban nincs megoldás) | – |

## Motor
Új elem nem kell.

## Lépések
1. ✅ `content.js` (10 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/12_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
