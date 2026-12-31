# 1. Stratégia

## Kiindulás (2026-12-23)
A diakzona.hu sokkal több, mint egy videós oldal. Ez az, ami ma már működik:

| Terület | Mi van benne | Kinek | Fizetős? |
|---|---|---|---|
| Tananyag 1–12. osztály | elmélet + kvíz témakörönként; videó csak a 8. osztálynál, 1–2 db | diák, szülő | minden évfolyam I. témaköre ingyenes (belépve), a többi 990 Ft/hó/évfolyam, 7 nap próbaidő |
| Érettségi felkészítő | 16 témakör, közép + emelt, feladatsorok, próbaérettségi, szóbeli tételek, eszköztár | 11–12. o. | nyitott |
| Élő érettségi órák | 2027. jan. 12-től 16 héten át, kedd (elmélet) + csütörtök (feladatok), 17:00, 60 perc | 12. o. | 2990 Ft/alkalom, 4990 Ft/hét (éles oldal, 2026-12-31); a teljes kurzus ára a `schedule.ts`-ben 69 000 Ft, az élesben ellenőrizendő |
| Felvételi felkészítő | központi írásbelire | 8. o. | nyitott |
| Kompetencia felkészítés | próbamérések | 6–10. o. | nyitott |
| Matek játékok | 15 játék: sakk, sudoku, torpedó, kincsvadászat, Hanoi tornya, villámszámolás, számegyenes, számkirakó, toronyépítés, memória, színsor, kígyó, logikai készlet, Venn, színező | alsó–felső tagozat | nyitott |
| Tanári eszköztár | kb. 30 eszköz: okostábla (AI), szerkesztés körzővel, 3D testek, mérlegelv, törtek, Casio-számológép, nyomtatható feladatlap-készítők (időkitöltő, párosító, totó, keresztrejtvény, szókereső, sudoku), diák visszajelző | tanár | nyitott |
| Tanári felület | osztályok, diákok (egyedi kód), feladat kiosztása (sablon, ismétlődés, üzenet), eredmények (kvíz- és játékmátrix), **tanári licenc: 100 diáknak ingyen megnyitható egy évfolyam teljes anyaga** | tanár | ingyenes a jóváhagyott tanárnak |
| KvízMester (quiz.diakzona.hu) | élő osztálytermi kvíz: szoba, csatlakozás telefonról, kivetítő nézet, eredmények, AI-kvízgenerálás, közös kvíztár | **minden tanár, nem csak matek** | ? (lásd 05_teendok) |
| Korrepetálás | online, időpontfoglalással | diák, szülő | igen |

**A Facebook-oldal célja:** az, hogy ebből minél több mindenkihez eljusson, a megfelelő sorrendben. Az első három hónapban az élő érettségi órák a legfontosabbak: ezeknél van dátum, ár és sürgősség.

## Célok és sorrend
1. **2027. jan–máj.: érettségi.** Diákok jöjjenek az élő órákra és a próbaérettségire. Ez hozza az első bevételt, és ebből lesznek az első követők a célkorosztályból.
2. **Folyamatosan: tanárok.** A tanár a legjobb „szorzó”: egy tanár = egy osztály = 25–30 diák. A tanári licenc és az eszköztár ingyenes, ezért könnyű ajánlani. Ide tartozik a KvízMester is, ez minden tantárgy tanárát megszólítja.
3. **Folyamatosan: követőgyűjtés.** Rövid, okos, látványos matekvideók („Okos matek”) és heti fejtörő. Nem reklámoznak semmit, de ezektől nő az oldal.
4. **Később: előfizetés (évfolyamok).** Akkor érdemes erősen hirdetni, amikor egy évfolyamnál már vannak videók. Nagy kampány: **2027. aug. 15 – szept. 15.** (tanévkezdés; a tanári licencek aug. 31-én lejárnak, újra kell kérni).
5. **Alkalmanként:** felvételi (jan. eleje és ősz), kompetenciamérés (tavasz), korrepetálás.

## Célcsoportok és hangnem
| Kinek | Mit akar | Hangnem a posztban |
|---|---|---|
| 12. osztályos diák | átmenni / jobb jegy, kevés idő | „te”, rövid, konkrét: „Ma 17:00: halmazok, 60 perc alatt rendbe tesszük.” |
| 8. o. / felső tagozatos diák | játszani, gyorsan túl lenni a házin | játékos, kihívás: „Megoldod 10 mp alatt?” |
| Szülő | hogy a gyereke haladjon, megbízható tanár | nyugodt, tényszerű, ár és próbaidő egyértelműen |
| Matektanár | időt spórolni, jó eszköz a táblára | kolléga a kollégának: „Ezt használom az órán, nálam így működik.” |
| Bármely tanár | a KvízMester | „Kvíz az órán 1 perc alatt, bármilyen tantárgyból.” |

Általános szabályok (a videókhoz is):
- Egyes számban szólítunk meg („próbáld ki”), mint a videókban.
- 80% érték (tudás, tipp, fejtörő, eszköz), 20% közvetlen ajánlat (ár, jelentkezés).
- Minden poszt végén EGY felszólítás és EGY link (ne hármat).
- A KvízMestert a saját erősségeivel mutatjuk be, más márkát (Kahoot) nem nevezünk meg.
- **Diák neve, arca, eredménye soha nem kerül posztba.** A bemutatókhoz demo-osztály kell kitalált nevekkel (lásd 04).
- Kevés hashtag (#matek #érettségi #matektanár), inkább semmi, mint tíz.

## Formátumok
| Formátum | Hossz | Mire | Ki készíti |
|---|---|---|---|
| Reel (álló videó 9:16) | 20–60 mp | okos matek, eszköz- és játékbemutató, érettségi tipp | Claude (animáció / képernyőfelvétel), a hang opcionális |
| Kamerás videó | 30–60 mp | bemutatkozás, „miért érdemes tanárként”, élő óra meghívó | a tanár (DroidCam), Claude vág + feliratoz |
| Képes poszt (kártya) | – | fejtörő, élő óra emlékeztető, „tudtad?” | Claude (HTML → PNG, mint a borító) |
| Hosszú videó (fekvő) | 5–15 perc | a kész oktatóvideók részletei, érettségi videó | a meglévő motor |
| Élő (Facebook Live) | – | később, ha lesz közönség | a tanár |

## Mérés (havonta, Claude készíti az API-ból)
- követők száma, elérés, a Reelek megtekintése (3 mp és 15 mp felett);
- linkkattintás a diakzona.hu-ra; ehhez minden linkbe UTM-paraméter kerül: `?utm_source=facebook&utm_campaign=<sorozat>`;
- élő órára jelentkezők és próbaidős előfizetők száma a DiákZóna admin felületéről (a tanár olvassa le).
A havi összesítő alapján döntünk: amelyik sorozat jól megy, abból több jön, amelyik nem, azt cseréljük.
