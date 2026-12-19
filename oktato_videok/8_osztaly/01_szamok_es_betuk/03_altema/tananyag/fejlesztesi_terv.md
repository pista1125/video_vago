# Fejlesztési terv – 8. osztály · I. Számok és betűk · 3. Műveletek halmazokkal

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/muveletek-halmazokkal` (README.md + SetOperationsTheory.tsx)

## Szerkezet (mint az 1–2. altémánál)
- **01. dia – személyes bevezető (kamera, 01.mp4, kb. 45 mp):** köszönés → fejtörő („28 fős osztály, 18-an focit, 16-an kosarat szeretnek, de 18 + 16 = 34!”) → a mai témák (témalista) → „kezdjük!”
- **DiákZóna intro** (3. változat, képletzápor)
- **Lecke a 2. diától** (02.mp3 …). Az 1. dia a content.js-ben `kamera: true` jelölésű: nincs képernyős dia, a kicker és a cím az intro címkártyájához kell.
- A fejtörő megoldása a 10–12. dián (szita-formula), visszautalással a videó elejére.

## Új funkció a motorban: tartomány besatírozása a Venn-ábrán (`shade`)
- `{ t:'do', id, shade: 'A∩B' | 'A∪B' | 'A\\B' | 'B\\A' | "A'", tone }`
- A ceruza ferde vonalakkal besatírozza a tartományt, és halvány színes kitöltés kerül alá. Egy új `shade` a korábbit lecseréli.
- Megvalósítás: SVG clipPath/mask az ellipszisekből és az alaphalmaz téglalapjából.
- **Még nincs kész.** A forgatókönyvhöz nem kell, csak a rendereléshez.

## A diák (1 kamerás + 14 animált, kb. 9–10 perc)
| # | Cím | Tartalom | Ábra |
|---|-----|----------|------|
| 1 | Személyes bevezető (kamera) | köszönés, fejtörő, a mai témák | feliratok a kamerakép mellett |
| 2 | Halmazokkal is lehet számolni | U = {1…8}, A = {1,2,3,4}, B = {3,4,5,6}; az elemek beugranak | venn |
| 3 | A metszet: a közös rész | definíció, A ∩ B = {3, 4} | venn + shade |
| 4 | Metszet és az „és” | ÉS kapcsolat, diszjunkt halmazok (páros ∩ páratlan = ∅) | – |
| 5 | Az unió: az egyesítés | definíció, A ∪ B = {1…6}, a közös elem csak egyszer; VAGY | venn + shade |
| 6 | A különbség | A \ B = {1, 2}, B \ A = {5, 6} | venn + shade |
| 7 | Vigyázat: itt a sorrend számít! | ∩, ∪ felcserélhető; A \ B ≠ B \ A (kihúzással); 5 − 3 ≠ 3 − 5 | – |
| 8 | A komplementer halmaz | A' = U \ A = {5, 6, 7, 8} | venn + shade |
| 9 | Hasznos összefüggések | táblázat: A ∪ A' = U, A ∩ A' = ∅, (A')' = A, A ∩ ∅, A ∪ ∅ | – |
| 10 | A videó eleji fejtörő | 18 + 16 = 34 > 28 ⟹ 6 diákot kétszer számoltunk | – |
| 11 | Rajzoljuk le! | Venn: 12 \| 6 \| 10, ellenőrzés: 28 | venn |
| 12 | A szita-formula | \|A ∪ B\| = \|A\| + \|B\| − \|A ∩ B\|; \|A \ B\| = \|A\| − \|A ∩ B\| | – |
| 13 | Felvételi feladat: nyelvtanulók | 30 fő, 20 angol, 15 német ⟹ 5 mindkettő, 15 csak angol | – |
| 14 | Próbáld ki! | A = {1,3,5,7,9}, B = {5,7,11}: \|A \ B\| = 3 (megállítással) | – |
| 15 | Mit tanultunk ma? | összefoglalás | – |

## Lépések
1. ✅ `content.js` és `forgatokonyv.md`
2. ⬜ A tanár átnézi a forgatókönyvet.
3. ✅ Motor: `shade` a Venn-ábrán (2026-12-19). ⬜ Utána a hang nélküli előnézet (`elonezet.mp4`, `bevezeto_elonezet.mp4`).
4. ⬜ A kamerás 01.mp4 és a hang (02–15), majd a végleges videó.
