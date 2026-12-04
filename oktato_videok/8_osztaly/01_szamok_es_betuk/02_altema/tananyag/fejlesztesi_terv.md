# Fejlesztési terv – 8. osztály · I. Számok és betűk · 2. Mit tudunk a halmazokról?

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/mit-tudunk-a-halmazokrol` (README.md + SetBasicsTheory.tsx)

## Stílus (ugyanaz, mint az 1. altémánál)
- Világos háttér, a címek Segoe UI betűvel, a definíciók és a levezetések kézírással (Caveat).
- A szöveg betűnként íródik, és a ✏️ ceruza hegye követi az írást.
- Emojis, mozgó ábrák. A tévedéseket kihúzzuk.
- Hang nélküli előnézet készül (`elonezet.mp4`), a hangot a tanár veszi fel a `forgatokonyv.md` alapján.

## Új ábra a motorban: Venn-diagram (`venn`)
- Az alaphalmaz (U) téglalapját és a halmazok ellipszisét **a ceruza rajzolja meg** (a vonal a toll hegyét követi).
- Az elemek (számok, betűk) egy sorból **„beugranak”** a helyükre: a halmazba vagy azon kívülre.
- Egy halmaz kiemelhető (színes kitöltéssel), egy elem bekarikázható, és kézírásos felirat kerülhet mellé (pl. „5 ∈ A”).
- Egymásba ágyazott halmazok is rajzolhatók (ℕ ⊂ ℤ ⊂ ℚ, illetve B ⊆ A).

## A diák (16 db, kb. 10 perc)
| # | Cím | Tartalom | Ábra |
|---|-----|----------|------|
| 1 | Mit tudunk a halmazokról? | címdia + 5 pontos tartalomjegyzék | – |
| 2 | Mi az a halmaz? | definíció; mi halmaz és mi nem („magas tanulók” ✗) | – |
| 3 | Hogyan adhatunk meg egy halmazt? | felsorolás, közös tulajdonság, Venn-diagram | – |
| 4 | Rajzoljuk le! | U = {0…9}, A = 10-nél kisebb prímek; az elemek beugranak | **venn** |
| 5 | Eleme, nem eleme, elemszám | 5 ∈ A, 6 ∉ A, \|A\| = 4 (bekarikázással) | **venn** |
| 6 | Mikor egyenlő két halmaz? | a sorrend és az ismétlődés nem számít (kihúzással) | – |
| 7 | A MATEMATIKA szó betűi | 10 betű, 6 különböző; az ismétlődők kimaradnak | **venn** |
| 8 | Véges, végtelen, üres | A, B, C példák | – |
| 9 | Az üres halmaz | ∅ = { }; csapda: {∅} nem üres (📦 a 📦-ban) | – |
| 10 | Nevezetes számhalmazok | ℕ ⊂ ℤ ⊂ ℚ, egymás köré rajzolva | **venn** |
| 11 | Mi az a részhalmaz? | dobókocka: B = {2, 4, 6} ⊆ A | **venn** (B-t utólag rajzoljuk A-ba) |
| 12 | A részhalmaz szabályai | definíció, A ⊆ A, ∅ ⊆ A, valódi részhalmaz (⊂) | – |
| 13 | Elem vagy részhalmaz? | 3 ∈ {1,2,3} ✓, 3 ⊆ … ✗, {3} ⊆ … ✓ | – |
| 14 | Hány részhalmaza van? | {1, 2, 3} mind a 8 részhalmaza | – |
| 15 | Miért éppen 2ⁿ? | benne van / nincs benne ⟹ 2·2·2; képlet | – |
| 16 | Mit tanultunk ma? | összefoglalás | – |

## Lépések
1. ✅ Mappák: `01_szamok_es_betuk/01_altema/tananyag` (az eddigi videó) és `01_szamok_es_betuk/02_altema/tananyag` (ez).
2. ✅ Motor: a `venn` ábra és a ceruzás vonalrajzolás beépítése (`engine/render.html`).
3. ✅ `content.js` megírása (diák + a felmondandó szöveg).
4. ✅ `forgatokonyv.md` legenerálása: `node engine/build.js 8_osztaly/01_szamok_es_betuk/02_altema/tananyag script`
5. ✅ Próba a Venn-diákkal (`preview 4,7,10,11`), a képkockák átnézése.
6. A teljes, hang nélküli előnézet: `node engine/build.js 8_osztaly/01_szamok_es_betuk/02_altema/tananyag preview` → `elonezet.mp4`
7. (Később, a hangfájlok után) végleges render a hanghoz igazítva: `hang/01.m4a … 16.m4a`.
