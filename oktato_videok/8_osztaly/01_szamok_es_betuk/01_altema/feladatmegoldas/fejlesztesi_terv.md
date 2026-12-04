# Fejlesztési terv – 8. osztály · I. Számok és betűk · 1. Logikai feladatok · FELADATMEGOLDÁS

Forrás: `skillup-academy/src/components/math/grade-8/szamok-es-betuk/logika-feladatok` (LogicQuiz.tsx, LogicTheory.tsx)
Párja: a tananyagvideó (`01_altema/8_01_logikai_feladatok_teljes.mp4`).

## Mi a különbség a tananyagvideóhoz képest?
A tananyagvideó **elmagyaráz**, a feladatmegoldó videó **gyakoroltat**:
- Minden feladatnál a diák **először maga próbálkozik**: a feladat megjelenik, utána egy ⏸ jelzés kéri, hogy állítsa meg a videót.
- A megoldás **lépésről lépésre**, kézírással íródik, mintha a táblán oldanánk meg. A gondolatmenet a fontos, nem csak a végeredmény.
- Minden feladat végén: **bekeretezett válasz ✓**, és ahol van, a **tipikus hiba** (kihúzva, piros ✗-szel).
- A feladatok **nehézség szerint nőnek**: ⭐ bemelegítő → ⭐⭐ gyakorló → ⭐⭐⭐ kihívás.
- **Nem ismétli** a tananyagvideó példáit (13 diák, kocka, fekete-fehér zoknik, 10/8/6 golyó, „Mindketten lókötők vagyunk”). Csak hasonló, de új feladatok kerülnek bele, főleg a DiákZóna kvízéből, így a videó után a kvíz is jobban megy.

## Egy feladat menete (sablon, a többi altémánál is ez lesz)
1. **Feladatkártya:** „3. feladat ⭐⭐” + a szöveg (callout).
2. **⏸ Állítsd meg a videót!** Ikon és egy kb. 5 mp-es körkörös visszaszámláló. A hangban itt csak ennyi hangzik el: „Állítsd meg a videót, és próbáld meg egyedül!”
3. **Ötlet / kulcslépés:** 1 sor, például „Gondoljunk a legrosszabb esetre!”
4. **Megoldás:** kézírásos levezetés, mozgó ábrával.
5. **Válasz:** zöld keret ✓.
6. **Tipikus hiba** (ha van): kihúzott rossz megoldás és egy mondat arról, hogy miért rossz.

Diák száma: egy feladat = 1 dia (rövid feladatnál) vagy 2 dia (feladat + megoldás, a hosszabbaknál).

## A videó szerkezete (kb. 13–14 perc)
1. **Kamerás bevezető (01.mp4, 20–30 mp):** köszönés → „Az előző videóban megtanultuk az állításokat, a tagadást és a skatulya-elvet. Most feladatokat oldunk meg, egyre nehezebbeket.” → „Minden feladatnál állítsd meg a videót, és próbáld meg előbb egyedül!” → „A végén egy kihívás-feladat vár.” → kezdjük. A témalista (`temak`) itt a feladattípusokat sorolja fel.
2. **Intro 3 (képletzápor).** A címkártya kickere: „8. osztály · I. Számok és betűk · 1. lecke”, a cím: „Logikai feladatok – feladatmegoldás”.
3. **A feladatok** (lásd lent).
4. **Zárás:** „Mit gyakoroltunk?” + egy **házi kihívás** megoldás nélkül („a megoldást a DiákZóna kvízében ellenőrizheted”).

## A feladatok (9 db + házi kihívás)
| # | Szint | Feladat | Megoldás / válasz | Ábra |
|---|-------|---------|-------------------|------|
| 1 | ⭐ | Állítás-e? Ha igen, igaz vagy hamis? „A 18 osztható 4-gyel.” · „Oldd meg a házit!” · „Egyetlen prímszám sem páros.” · „x + 3 = 7” | H · nem állítás · H (a 2 páros prím) · nem állítás, amíg nem tudjuk, mi az x | I/H/?/! ikonok (mint a tananyagvideó 3. diáján) |
| 2 | ⭐ | Tagadd! „Péter 14 évesnél idősebb.” · „Minden 8.-os szereti a csokit.” | „Péter legfeljebb 14 éves.” (✗ „fiatalabb 14-nél”) · „Van olyan 8.-os, aki nem szereti.” (✗ „Senki sem szereti”) | kihúzás |
| 3 | ⭐⭐ | Tagadd! „x > 5 ÉS x < 12” | x ≤ 5 VAGY x ≥ 12 (az ÉS-ből VAGY lesz) | **számegyenes** (új) |
| 4 | ⭐⭐ | Melyik kétjegyű szám osztható 5-tel ÉS a számjegyeinek összege 6? | jelöltek: 10, 15, …, 95 → szűrés kihúzással → **15 és 60** | kihúzás egy számsorban |
| 5 | ⭐⭐ | A igaz, B hamis. Mennyi az „(A ÉS B) VAGY A” értéke? Bónusz: mindig A-val egyenlő? | H VAGY I = **I**; a 4 soros igazságtábla szerint mindig A | igazságtábla |
| 6 | ⭐⭐ | 15 ember között legalább hányan születtek a hét ugyanazon napján? | 15 = 2 · 7 + 1 ⟹ **legalább 3** (az általános skatulya-elv) | skatulya (7 nap) |
| 7 | ⭐⭐ | Egy dobozban 7 piros, 5 kék és 3 zöld golyó van. Hányat kell kihúzni, hogy biztosan legyen a) 2 azonos színű, b) kék, c) mindhárom szín? | a) **4** b) 7 + 3 + 1 = **11** c) 7 + 5 + 1 = **13** | huzas |
| 8 | ⭐⭐⭐ | 10 pár fekete és 10 pár barna cipő van, összekeverve. Hányat kell kivenni, hogy biztosan legyen egy hordható pár? | a legrosszabb eset: mind a 20 bal cipő → **21** (✗ 3, a zoknis logika itt nem működik) | **cipő-rajz** (új, bal/jobb) |
| 9 | ⭐⭐⭐ | Lovagok és lókötők. A: „B lókötő.” B: „Mindketten lovagok vagyunk.” Ki kicsoda? | Ha B lovag → A is lovag → A hazudott volna → ellentmondás. Tehát B lókötő, A igazat mond → **A lovag, B lókötő** | **esetszétválasztás** (új, két oszlop) |
| 🏠 | kihívás | Egy 5 feladatos teszten 0–5 pontot lehet elérni. Hány versenyző kell, hogy biztosan legyen 3 azonos pontszámú? | (13: a megoldás nem kerül a videóba) | – |

## Új elemek a motorban (`engine/render.html`)
- **`szunet`:** ⏸ „Állítsd meg a videót!” felirat és egy körkörös visszaszámláló (a többi altéma feladatvideójában is kell).
- **`feladat`:** feladatkártya a sorszámmal és a ⭐ nehézséggel. Lehet a `callout` egyik változata is.
- **`szamegyenes`:** nyitott és zárt karika, a ceruza rajzolja a sugarakat. Később az egyenlőtlenségeknél és a racionális számoknál is jól jön.
- **`esetszetvalasztas`:** két oszlop („Ha B lovag…” / „Ha B lókötő…”). Az ellentmondásos ág piros ⚡-t kap és áthúzzuk, a jó ág zöld ✓-t.
- **cipő SVG** (`engine/cipo.js`, mint a `zokni.js`): bal/jobb, fekete/barna. A 👞 emojit nem használjuk, mert nem lehet vele bal és jobb cipőt megkülönböztetni.
- Ami már megvan: callout, kihúzás, I/H ikonok, igazságtábla, skatulya, huzas, a bevezető `temak` eleme.

## Fájlok, elnevezés
- Mappa: `8_osztaly/01_szamok_es_betuk/01_altema/feladatmegoldas/`. Ebben lesz a content.js, a forgatokonyv.md, az elonezet.mp4, a hangok (01.mp4 = kamera, 02.mp3 …) és ez a terv.
- Videó id: `8_01_logikai_feladatok_feladatmegoldas` → `…_teljes.mp4`.
- Build: `node engine/build.js 8_osztaly/01_szamok_es_betuk/01_altema/feladatmegoldas preview` (ellenőrizni kell, hogy a build.js és a bevezeto.js kezeli-e a mélyebb mappát).

## Lépések
1. ✅ A terv jóváhagyva: 9 feladat, ⏸ ikon + 5 mp-es visszaszámláló.
2. ✅ Motor kész és kipróbálva (2026-11-30): `feladat`, `szunet` (+ a lépés `pause: 5` mezője: a build.js csendet szúr a hangba), `valasz`, `szamegyenes`, `esetek`, `engine/cipo.js`, a `huzas` ábra `look/size/cols/outCols` mezői.
3. ☐ `content.js` (kamerás bevezető + kb. 16 dia, `say` szöveg, a ⏸ helyén a beszédszünet).
4. ☐ `forgatokonyv.md` legenerálása (`… script`).
5. ☐ Hang nélküli előnézet (`elonezet.mp4`) → visszajelzés.
6. ☐ A felhasználó felveszi a hangot (01.mp4 kamera, 02.mp3 …) → végleges render + `bevezeto.js --osszefuz`.
7. ☐ Ha bevált: ez lesz a sablon a többi 11 altéma feladatmegoldó videójához.

## Nyitott kérdések
- **Hossz:** 9 feladat kb. 13–14 perc. Ha rövidebb kell (kb. 10 perc), az 1. és a 3. feladat kimaradhat.
- **⏸ szünet:** csak szóban („állítsd meg”) + ikon, vagy legyen látható visszaszámláló is? (Javaslat: ikon + 5 mp-es visszaszámláló.)
- **Házi kihívás:** megoldás nélkül maradjon, vagy a következő feladatvideó elején oldjuk meg?
