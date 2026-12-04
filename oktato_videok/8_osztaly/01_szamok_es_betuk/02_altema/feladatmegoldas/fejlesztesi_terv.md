# Fejlesztési terv – 8. osztály · I. Számok és betűk · 2. Mit tudunk a halmazokról? · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/mit-tudunk-a-halmazokrol` (SetBasicsQuiz.tsx)
Párja: a tananyagvideó (`../tananyag`). Sablon: `01_altema/feladatmegoldas/fejlesztesi_terv.md` (feladatkártya → ⏸ 5 mp → megoldás → bekeretezett válasz → tipikus hiba).

**Nem ismétli** a tananyagvideó példáit (10-nél kisebb prímek, MATEMATIKA, ∅ és {∅}, dobókocka, {1, 2, 3} részhalmazai, pizza).

## A videó szerkezete (kb. 10–11 perc + bevezető + intro)
1. **Kamerás bevezető (01.mp4, kb. 30 mp):** köszönés → „most gyakorolunk” → ⏸ jel bemutatása → témalista → „kezdjük”.
2. **Intro 3** – kicker: „8. osztály · I. Számok és betűk · 2. lecke”, cím: „Mit tudunk a halmazokról? – feladatmegoldás”.
3. **8 feladat** (13 dia), 4. **zárás + házi kihívás**.

## A feladatok (8 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz | Ábra |
|---|-------|---------|-------------------|------|
| 1 | ⭐ | Halmaz-e? 13 évesnél idősebb tanulók · szép virágok · 20-nál kisebb páros term. számok · nagy számok | igen · nem · igen (a 0 is!) · nem | badge-ek |
| 2 | ⭐ | Sorold fel: B = {x ∈ ℕ \| x ≤ 3}, K = {x ∈ ℤ \| −3 ≤ x < 4} | {0, 1, 2, 3}, \|B\| = 4 · {−3 … 3}, \|K\| = 7 (✗ a 4 is) | kihúzás |
| 3 | ⭐ | \|{3, 5, 5, 7, 7, 7}\| = ? · KORONGOK betűi | 3 · {K, O, R, N, G} = 5 (✗ 8) | kihúzás |
| 4 | ⭐⭐ | I/H: −4 ∈ ℕ · {2, 4} ⊆ {1…5} · 2 ⊆ {2, 4, 6} · ∅ ⊆ {7} | H · I · H (∈ kell) · I | I/H ikonok |
| 5 | ⭐⭐ | C = {2, 5, 8}, D = {2, 4, 6, 8}: C ⊆ D? | nem, mert 5 ∉ D | **venn** (C utólag, az 5 kilóg) |
| 6 | ⭐⭐ | {a, b, c, d}: összes / 2 elemű / nem üres részhalmaz | 16 · 6 (rendszerezett felsorolás) · 15 | – |
| 7 | ⭐⭐⭐ | 64 részhalmaz ⟹ hány elem? · +1 elemtől 32-vel több részhalmaz ⟹ eredetileg hány elem? | 6 · 5 (duplázódás; ✗ 6) | – |
| 8 | ⭐⭐⭐ | A ⊆ B és B ⊆ C ⟹ ? (kutyák ⊆ emlősök ⊆ gerincesek) | A ⊆ C | **venn** (egymásba rajzolt halmazok) |
| 🏠 | kihívás | {1, 2, 3, 4, 5} részhalmazai közül hányban van benne az 1? | (16 – a videóban nincs megoldás) | – |

## Motor
Új elem nem kell: feladat, szunet, valasz, line/badge, venn (later + outline, ring, tag).

## Lépések
1. ✅ `content.js` (14 dia) és `forgatokonyv.md` kész.
2. ☐ Hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/02_altema/feladatmegoldas preview` vagy `… csuszka`.
3. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
