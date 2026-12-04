# Fejlesztési terv – 8. osztály · I. Számok és betűk · 4. A racionális számok halmaza · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/a-racionalis-szamok-halmaza` (RationalSetQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md`.

**Nem ismétli** a tananyagvideó példáit (3/4, 7/8, 9/20, 1/3, 5/6, 4/7, 0,777…, 0,2555…, 0,999…, 3/12, |−5|, 4 → 1/4, −5/7, 0,6̇).

## A videó szerkezete (kb. 11 perc + bevezető + intro)
Kamerás bevezető (01.mp4) → intro 3 („… · 4. lecke”, „A racionális számok halmaza – feladatmegoldás”) → 8 feladat (11 dia) → zárás + házi kihívás.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz | Ábra |
|---|-------|---------|-------------------|------|
| 1 | ⭐ | Legszűkebb halmaz: 0, −7, 3/4, 12, −1,5, 4/2 | ℕ: 0, 12, **4/2 = 2** (csapda) · ℤ: −7 · ℚ: 3/4, −1,5 | **venn** (ℕ ⊂ ℤ ⊂ ℚ) |
| 2 | ⭐ | Hány egész van −3,8 és 2,4 között? | −3 … 2 ⟹ 6 (✗ −4) | **számegyenes** |
| 3 | ⭐ | Ellentett, reciprok, \|a\|: −3/5, 0,25, −1 | 3/5, −5/3, 3/5 · −0,25, 4, 0,25 · 1, −1, 1 (✗ +5/3) | táblázat |
| 4 | ⭐⭐ | Véges vagy szakaszos? 3/8, 7/20, 1/9, 5/12, 21/28 | V, V, Sz, Sz, **21/28 = 3/4 V** (csapda) | badge-ek |
| 5 | ⭐⭐ | Törtként: 0,4̇5̇ · 0,16̇ | 45/99 = 5/11 · 15/90 = 1/6 | – |
| 6 | ⭐⭐ | \|−4,5\| + \|+3,2\| − \|−1,7\| · hány egész x: \|x\| ≤ 4 | 6 (✗ + 1,7) · 9 | **számegyenes** |
| 7 | ⭐⭐⭐ | 0,3̇ + 0,6̇ · 0,1̇2̇ törtként | 3/9 + 6/9 = 1 · 12/99 = 4/33 | – |
| 8 | ⭐⭐⭐ | Van-e szám, amelynek reciproka = ellentettje? | nincs (az előjelük mindig különbözik; a 0-nak nincs reciproka) | **esetek** (a > 0 / a < 0) |
| 🏠 | kihívás | a = −2/3, b = 3/4: \|a · b\| = ? | (1/2 – a videóban nincs megoldás) | – |

## Motor
Új elem nem kell: venn, szamegyenes (tört végpontokkal is), esetek, thead/trow, `szak` span.

## Lépések
1. ✅ `content.js` (13 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/04_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
