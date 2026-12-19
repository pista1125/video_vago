# Fejlesztési terv – 8. osztály · I. Számok és betűk · 3. Műveletek halmazokkal · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/muveletek-halmazokkal` (SetOperationsQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit (A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, U = {1…8}, páros ∩ páratlan, 28 fő foci/kosár, 30 fő angol/német, {1, 3, 5, 7, 9} \ {5, 7, 11}).

## A videó szerkezete (kb. 10–11 perc + bevezető + intro)
Kamerás bevezető (01.mp4) → intro 3 („… · 3. lecke”, „Műveletek halmazokkal – feladatmegoldás”) → 7 feladat (12 dia) → zárás + házi kihívás.

## A feladatok (7 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz | Ábra |
|---|-------|---------|-------------------|------|
| 1 | ⭐ | A = {1…5}, B = {3…7}: ∩, ∪, A \ B, B \ A | {3, 4, 5} · {1…7} · {1, 2} · {6, 7} | **venn** (bekarikázott metszet) |
| 2 | ⭐ | U = {1…10}, A = prímek: A' | {1, 4, 6, 8, 9, 10} (az 1 nem prím!) | **venn** alaphalmazzal |
| 3 | ⭐⭐ | Mindig igaz? A ∩ ∅ = ∅ · A ∪ A = A · A \ B = B \ A · A ⊆ B ⟹ A ∩ B = A | I · I · H (ellenpélda) · I | I/H ikonok |
| 4 | ⭐⭐ | \|A\| = 12, \|B\| = 8, diszjunkt: \|A ∪ B\| · \|A\| = 25, \|B\| = 20, \|A ∪ B\| = 35: \|A ∩ B\|, \|B \ A\| | 20 · 10, 10 | – |
| 5 | ⭐⭐ | 32 fő, 20 angol, 15 német, 5 egyik sem: mindkettő? | 27 = 35 − x ⟹ 8 (ellenőrzés: 12 + 8 + 7 + 5) | **venn** számokkal |
| 6 | ⭐⭐⭐ | Tábor: 40 gyerek, 22 úszik, 25 biciklizik: mindkettőt legalább / legfeljebb? | 7 · 22 (✗ 25) | – |
| 7 | ⭐⭐⭐ | 1…100: 3-mal VAGY 5-tel osztható · SEM 3-mal, SEM 5-tel | 33 + 20 − 6 = 47 · 53 | – |
| 🏠 | kihívás | 50 diák, 30 matek-, 25 fizika-dicséret, 5 egyik sem: csak fizika? | (15 – a videóban nincs megoldás) | – |

## Motor
Új elem nem kell. **A Venn-satírozás (`shade`) a forgatókönyv írásakor még nem volt kész** (2026-12-19 óta használható), ezért itt bekarikázással (`ring`) és címkével (`tags`) jelöljük a tartományt. Ha a `shade` elkészül, az 1. és a 2. feladat ábrája szebb lehet vele.

## Lépések
1. ✅ `content.js` (14 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/03_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
