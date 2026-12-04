# Fejlesztési terv – 8. osztály · I. Számok és betűk · 4. A racionális számok halmaza

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/a-racionalis-szamok-halmaza` (README.md + RationalSetTheory.tsx)

## Szerkezet
- **01. dia – személyes bevezető (kamera, 01.mp4, kb. 45 mp):** köszönés → kérdés: „Melyik a nagyobb: 0,999… vagy 1?” → a mai témák → „kezdjük!”
- **DiákZóna intro**, utána a **lecke a 2. diától** (02.mp3 …).
- A kérdés megoldása a 10. dián (0,999… = 1), ugyanazzal a trükkel, mint a szakaszos tizedestörtek átírása.

## Újdonság a motorban
- Szakaszos tizedestört jelölése: `<span class="szak">3</span>` → pont a számjegy fölött, és a számjeggyel együtt íródik (`engine/render.html`). A forgatókönyvben 0,3̇ alakban jelenik meg. ✅ kész, kipróbálva (6. és 8. dia).

## A diák (1 kamerás + 14 animált, kb. 10 perc)
| # | Cím | Tartalom |
|---|-----|----------|
| 1 | Személyes bevezető (kamera) | köszönés, a 0,999… kérdés, a mai témák |
| 2 | Miért kellettek új számok? | ℕ: 3 − 5 = ?, ℤ: 3 : 4 = ?, ℚ definíciója, b ≠ 0 |
| 3 | Hová tartozik? | Venn: ℕ ⊂ ℤ ⊂ ℚ, 8 szám a helyére |
| 4 | Írjuk fel törtként! | 5 = 5/1, −2,5 = −5/2, 0,8 = 4/5 |
| 5 | Véges tizedestörtek | 3/4, 7/8, 9/20; szabály: csak 2 és 5 a nevezőben |
| 6 | Végtelen szakaszos tizedestörtek | 1/3, 5/6, 4/7; a szakasz jelölése |
| 7 | Véges vagy szakaszos? | táblázat, megállítással; csapda: 3/12 = 1/4 |
| 8 | Szakaszos tizedestörtből tört | x = 0,777… ⟹ 7/9; szabály: a/9, ab/99 |
| 9 | Vegyes szakaszos tizedestört | y = 0,2555… ⟹ 23/90; a 9-esek és 0-k szabálya |
| 10 | A videó eleji kérdés: 0,999… = 1? | 10x − x ⟹ x = 1; nincs köztük más szám |
| 11 | Ellentett és abszolútérték | −a, \|a\| a 0-tól mért távolság, \|a\| ≥ 0 |
| 12 | A reciprok | 1/a, 4 → 1/4, −5/7 → −7/5, a 0-nak nincs |
| 13 | Csapda: az abszolútérték és a mínusz | \|−5\| = 5, de −\|−5\| = −5 (kihúzással) |
| 14 | Próbáld ki! | 0,6̇ = ? (A–D válasz, megállítással) ⟹ 2/3 |
| 15 | Mit tanultunk ma? | összefoglalás |

## Lépések
1. ✅ `content.js` és `forgatokonyv.md`
2. ⬜ A tanár átnézi a forgatókönyvet.
3. ⬜ Hang nélküli előnézet (ha kéri).
4. ⬜ A kamerás 01.mp4 és a hang (02–15), majd a végleges videó.
