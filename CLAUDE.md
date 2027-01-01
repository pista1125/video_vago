# video_vago – útmutató Claude-nak

## Kivel dolgozol
- A felhasználó magyar matematikatanár (keresztneve: István), a **Skill Up Academy / DiákZóna** oktatóoldal szerzője. Mindig **magyarul** kommunikálj.
- Ha azt mondja, hogy „csak kérdezek”, akkor választ vár, ne cselekedj.
- A tárolóhoz két projekt tartozik: `oktato_videok/` (a fő munka) és `karacsonyi_manok/` (egyszeri karácsonyi videó).
- **A GitHub-tároló NYILVÁNOS.** Személyes fotó, hang, videó vagy kulcs nem kerülhet bele (lásd `.gitignore`).

## Oktató videók (oktato_videok/)
Cél: a 8. osztály minden témakörének minden altémájához animált oktatóvideó készül. A szöveg „íródik” (kézírás + ceruza), az ábrák mozognak, a hangot a tanár mondja fel.
**Nincs AI-hang**: az ElevenLabs-t túl drágának találta, ne javasolj fizetős TTS-t vagy hangklónt.

Forrás tananyag: a `skillup-academy` tároló (React/Vite + Firebase), `src/components/math/grade-8/<témakör>/<altéma>/` (README.md + *Theory.tsx + kvíz).
Témakörök: I. szamok-es-betuk (12 altéma), II. geometria (7), III. egyenletek (8), IV. pitagorasz-tetel (7), V. hozzarendelesek-valoszinuseg-sorozatok (12), VI. testek (6).

### Mappaszerkezet
```
oktato_videok/
  engine/                  közös motor (render.html, build.js, intro.js, bevezeto.js, kozos.js, zokni.js, cipo.js, fonts/, intro_assets/)
  tanar.json               a tanár neve a bevezetőhöz
  8_osztaly/01_szamok_es_betuk/NN_altema/
      tananyag/            tananyagvideó: content.js, forgatokonyv.md, fejlesztesi_terv.md, (hangok, mp4-ek, .build/, feltoltes/)
      feladatmegoldas/     feladatmegoldó videó: ugyanígy
```
- A témakör-mappa neve megegyezik a DiákZóna témakörének nevével (pl. `01_szamok_es_betuk`).
- A content.js-ből az engine így érhető el: `require('../../../../engine/zokni')`.
- Új altéma előtt a felhasználó **fejlesztési tervet** kér (`fejlesztesi_terv.md`), utána jön a content.js és a forgatókönyv.

### Munkafolyamat és parancsok (az oktato_videok/ mappából)
```
node engine/build.js <lecke> script        -> forgatokonyv.md (amit fel kell mondani)
node engine/build.js <lecke> preview       -> elonezet.mp4 (hang nélkül, becsült időzítéssel)
node engine/build.js <lecke> preview 4,7   -> proba.mp4 (csak a megadott diák)
node engine/build.js <lecke> csuszka       -> csuszka.html (böngészős, csúszkás előnézet renderelés nélkül)
node engine/build.js <lecke> kockak [4,7]  -> .build/kockak/NN.png (diánként egy állókép, gyors ellenőrzés)
node engine/build.js <lecke>               -> <id>.mp4 (a hangfájlokkal)
node engine/bevezeto.js <lecke> [--elonezet | --osszefuz]   -> kamerás bevezető feliratokkal; --osszefuz: <id>_teljes.mp4
node engine/intro.js <lecke> 3 [--osszefuz]                 -> intro
```
1. Claude megírja a content.js-t (diák + `say` szöveg), és legenerálja a forgatókönyvet.
2. A tanár diánként felveszi a hangot: `02.mp3 … NN.mp3` közvetlenül a lecke mappájába (a `hang/` almappa is jó). Videófelvétel is jó (`02.mp4 … NN.mp4`, mov): a motor a hangsávját használja. A ▸ jelnél kb. 1 mp szünetet tart. A felvételek elején lévő 2–7 mp csendet a motor levágja. Ha a dia címét külön vette fel: `hang/cim/02.wav …` (egy közös felvételből szünetek mentén vágva) – a motor a dia hangja elé fűzi, és a lépések ennyivel később jönnek.
3. Claude renderel. Az időzítés a beszédszünetekből jön, kézzel a `timings.json` fájllal javítható.
4. **Whisper-időzítés** (2027-01-01 óta, render előtt): `%LOCALAPPDATA%\video_vago_whisper\w312\Scripts\python.exe engine/atiras.py <lecke>` (helyi átírás), majd `node engine/idozit.js <lecke>` → `timings.json` és eltéréslista. Nyelvbotlás kivágása: `vagas.json`. Kamerás bevezető nélkül: `engine/intro.js <lecke> 3 --osszefuz` → `<id>_intro.mp4`; a bevezető később is elé fűzhető.
5. A felvételek hibái az `erettsegi/ujra_felvenni.md` listába kerülnek; a videó addig a mostani hanggal készül. Első így készült videó: az érettségi 1.1 tananyag.
- A preview-kat **ne futtasd párhuzamosan**, mert a Chrome összeakad. Egy teljes render kb. 12 perc.
- Követelmények: Node, `npm install` (puppeteer-core), helyi Chrome (`CHROME` környezeti változó), ffmpeg (winget `Gyan.FFmpeg`; más helyen az `FFMPEG_DIR` környezeti változó).

### Videó felépítése (sablon)
**01. dia = kamerás bevezető** (`{ kamera: true, kicker, title, steps: [] }`, a videó a `01.mp4`, a feliratok a content.js `bevezeto` listájában). Utána a **3. intro (képletzápor)**, majd a lecke a 02. diától (02.mp3…).
- A bevezető tartalma: köszönés → hétköznapi fejtörő (a válasz a lecke egyik diáján jön, visszautalással: „a videó eleji kérdés”) → témalista (`temak` elem) → „kezdjük”. Hossza 30–45 mp.
- `kihagy: true`: a dia kimarad a videóból, de a számozás (és a hangfájlok neve) nem változik.
- Kamerás nyersanyag: DroidCam, 1920×1080, 60 fps. 2026-12-14 óta előfizetéses a DroidCam, ezért a felvételeken **nincs vízjel**: delogo nem kell, és a vízjel miatt crop sem. A feliratok a jobb oldalra kerülnek, ezért az arc a bal oldalon legyen; ha nem ott van, kivágással kell odatenni. Bevált minta: `-vf "crop=1280:720:620:160,scale=1920:1080:flags=lanczos,setsar=1" -crf 18 -c:a copy` (új kameraállásnál egy kivett képkockán ellenőrizd). A régebbi, vízjeles felvételeknél a vízjel a kép tetején volt („using droidcam.app”).
- Az intro zenéje még nincs véglegesítve: a saját szintetizált dallam nem tetszett. Jelöltek: `intro_hangok/` (CC0, `FORRASOK.md`).

### Stílus és motor, tanulságok
- **Megszólítás egyes számban** (egy nézőhöz beszél): „Szia!”, „próbáld ki”, „Most te jössz!”, „Ügyes voltál!” – soha nem „Sziasztok”, „próbáljátok”, „nektek”. A „kezdjük”, „nézzük meg együtt” (mi) maradhat.
- A címek Segoe UI betűvel, a definíciók és levezetések kézírással (Caveat), világos háttéren, emojis ábrákkal. A ceruza ✏️ nagy, és a hegye az íródó betűnél van.
- DiákZóna-színek: kék #2b5ce6, sárga #f7b500, lila #7c4dff.
- Ábrák: skatulya, huzas (golyóhúzás), venn, szamegyenes, esetek, feladat, szunet (+ lépésen `pause`), valasz, note, temak. A zoknihoz a `zokni.js`, a cipőhöz a `cipo.js` kell; a 🧦 emoji helyett mindig ezeket használd (a 🧦 egy párat mutat).
- Venn-satírozás: `do: { id, shade: '(A∩B)\\C', tone }` (∩, ∪, \\, ', zárójel, 3 halmaz is); az új a régit lecseréli. Kész két- és háromkörös elrendezés: `engine/halmazabra.js` (`ket`, `harom`); rövid írásmód a diákhoz: `engine/elemek.js`.
- Számegyenes több sávval: `padL: 230, koz: 80`, a szakaszon `nev`, a `do`-ban `seged: [1, 4]`. Döntési fa: `fa`. Dominósor (teljes indukció): `domino`. Tört: `tort(a, b)` az `elemek.js`-ből. Kész SVG: `{ t: 'svg', html, leiras }`. Komplementer felülvonással: `<span class="kom">A</span>`.
- Kombinatorika és gráfok elemei (részletes leírás a render.html és az abrak.js megjegyzéseiben): `rekesz` + `ir` (üres helyek, sorban beíródó számok), `alatt(n, k)` (n alatt a k), `graf` (pontok, élek; `do`: `el`, `torol`, `mozog`, `pont`, `fok`, `mutat`), `abra` (kész SVG mozgatható részekkel: `engine/abrak.js` – Pascal-háromszög, rács, kártyák, golyók-pálcikák, kerek asztal, színezhető tartományok, kocka, fa). A műveletek rövid alakja: `cs(id, { … })`.
- Számelmélet, számrendszer, normálalak (`engine/abrak.js` vége): `letra` (prímtényezős felbontás, maradékos osztás `fej`-jel és `nyil`-lal), `ketLetra` (LNKO/LKKT, kulcsok `a_d0`, `b_d0`), `helyiertek` (helyiérték-táblázat), `vesszo` + `vesszoDx` (ugráló tizedesvessző), `ajtok` + `ajtoKor` (100 szekrényajtó), `fel` (kitevő svg-szövegben), `aker` (alap–kitevő–eredmény doboz a 4. témakörhöz). Az `abra` `szin` műveletében a magyar színnevek is jók (sarga, zold, piros, kek, lila, szurke).
- Két hasáb: az ábrán `bal: true` és `w`; a `teljes: true` elem végigér a dián. Gráfnál a fokszám a pont mellé kerül, ezért alul hagyj kb. 60 px helyet (`h`), különben a következő doboz takarja.
- Érettségi feladatkártya: `forras` és `pont` mező; a feladat szövege és a pontozás a hivatalos OH-lapról való.
- Ítéletes sorok (I/H/✓/✗, badge): a válasz **nem derülhet ki előre**. A motor szürkén írja ki a sort, és az ikon csak akkor ugrik be, amikor a `say` szövegben elhangzik a címke szava (kézi beállítás: `badgeAt`).
- **Egyenletmegoldás mindig soronkénti levezetéssel** (a tanár döntése, 2026-12-28), nem nyilakkal egy sorban: `lev(bal, jobb, muvelet)` és `indok(ALAPOK)` az `elemek.js`-ből. Egymás alatti egyenlőségjelek, a sor végén a művelet, **sorszámozás nélkül**; a `say` is lépésenként magyaráz. Hatványegyenletnél mindig elhangzik és kiírva is ott van: „A hatványalapok megegyeznek, ezért a kitevők is megegyeznek.” Új rész (pl. b) előtt `uj: true`; a megállító doboznál `eltunik: true`, hogy több hely maradjon. Javítási terv: `erettsegi/levezetesek_javitasi_terv.md`. Kifejezés átalakítása: `lev('', …)` folytatósorok. A `lev` a hosszú bal vagy jobb oldalt két sorba töri: ilyenkor a leckébe helyi segéd kell (minta: `szl` a 13.4, `NW` a 10.3 emelt tananyagban), vagy bontsd a sort. A diák kicsinyítése (a `kockak` kiírja) ne legyen 0,72 alatt, különben bontsd két diára.
- **Megállító mondat mindenhol pontosan ez** (a tanár kérése, 2026-12-28): „Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!” Segítség csak elé kerülhet, a szünet 5 mp. Ne rövidítsd.
- Szakaszos tizedestört: `<span class="szak">3</span>` (a U+0307 kombináló jelet NE használd). Kitevő: `<sup>`.
- A zászló-emoji Windows-Chrome-ban betűként jelenik meg, ne használd. A Venn `u` téglalapjánál hosszú címke esetén ne `x: 10`-ről indulj.
- Feladatmegoldó videó: feladatonként kártya → ⏸ „állítsd meg” + visszaszámláló → ötlet → megoldás → bekeretezett válasz → tipikus hiba. Nehézség szerint ⭐→⭐⭐⭐, a végén házi kihívás. A tananyagvideó példáit nem ismétli.

### Állapot (2026-12-10)
- I. témakör: mind a 12 altémának kész a tananyag- és a feladatmegoldó forgatókönyve.
- Az 1. altéma tananyagvideója **teljesen kész, hanggal** (`8_01_logikai_feladatok_teljes.mp4`). A feladatmegoldó videó is **kész, hanggal** (`8_01_logikai_feladatok_feladatmegoldas_teljes.mp4`, kb. 15 perc; a hang a `hang/02–22.mp4` felvételekből jön).
- A 2. altéma tananyagvideója **kész, hanggal** (`8_02_mit_tudunk_a_halmazokrol_teljes.mp4`, kb. 14 perc; a diacímek a `hang/cim/` mappából). Ennél a kameraállásnál a 01.mp4: `-vf "delogo=x=600:y=278:w=720:h=66,crop=1216:684:704:230,scale=1920:1080:flags=lanczos,setsar=1"`.
- A 2. altéma feladatmegoldó videója is **kész, hanggal** (2026-12-12, `8_02_mit_tudunk_a_halmazokrol_feladatmegoldas_teljes.mp4`, kb. 11 perc; a hang a `hang/02–14.mp4` felvételekből). Ennél a kameraállásnál nem volt vízjel, a 01.mp4: `-vf "crop=1216:684:620:280,scale=1920:1080:flags=lanczos,setsar=1"`.
- Az 1. altéma tananyagvideójához 2026-12-12-én új bevezető készült (01.mp4 = `crop=1216:684:640:330,…`; a régi: `01_regi.mp4`), a `_teljes.mp4` újra összefűzve.
- 2026-12-14: a 3–12. altéma kamerás bevezetői elkészültek, vízjel nélkül. Mindegyik a tananyag és a feladatmegoldó videóhoz is `01.mp4` néven került a mappájába (forrás: `Videos/NN_01.mp4` és `NN_02.mp4`, vágatlanul).
- 2026-12-19: **érettségi felkészítő, 1. Halmazok és logika** (`oktato_videok/erettsegi/01_halmazok_logika/`, terv: `fejlesztesi_terv.md`): a 6 középszintű videó content.js-e és forgatókönyve kész (1.1 és 1.3: tananyag + feladatmegoldás; 1.2 és 1.4: csak tananyag). Az 5 emelt szintű kiegészítőé is kész (`emelt_tananyag/`, az 1.4-nél `emelt_feladatmegoldas/` is). Hang még nincs.
- 2026-12-19: **érettségi felkészítő, 2. Kombinatorika és gráfok** (`oktato_videok/erettsegi/02_kombinatorika_grafok/fejlesztesi_terv.md`): mind a 15 videó (8 középszintű + 7 emelt) content.js-e, forgatókönyve és csúszkás előnézete kész. A 2.5 csak emelt; a 2.4–2.5 közös emelt feladatmegoldója az `05_graf_bizonyitasok/emelt_feladatmegoldas/` mappában van. Hang még nincs.
- 2026-12-22: **érettségi felkészítő, 3. Számok és számelmélet** (`oktato_videok/erettsegi/03_szamok_szamelmelet/fejlesztesi_terv.md`): mind a 11 videó (6 középszintű + 5 emelt) content.js-e, forgatókönyve és csúszkás előnézete kész. A 3.2 és a 3.3 középszinten csak tananyag. Hang még nincs.
- 2026-12-22: **érettségi felkészítő, 4. Hatvány, gyök, logaritmus** (`oktato_videok/erettsegi/04_hatvany_gyok_logaritmus/fejlesztesi_terv.md`): content.js-ek, forgatókönyvek és csúszkás előnézetek kész (az emelt hatvány és gyök 2026-12-22-én két külön videóra bontva). Hang még nincs.
- 2026-12-22: **érettségi felkészítő, 5. Algebrai kifejezések** (`oktato_videok/erettsegi/05_algebrai_kifejezesek/fejlesztesi_terv.md`): mind a 12 videó (3 altéma × tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás) content.js-e, forgatókönyve és csúszkás előnézete kész. Hang még nincs.
- **Érettségi videók felosztása (a tanár döntése, 2026-12-22):** minden altéma négy külön videót kap: tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás (a „csak emelt” altémánál csak a kettő emelt). Nincs összevonás altémák között, és a tananyag végére sem kerül érettségi feladatsor. Ahol kevés a hivatalos feladat, saját, érettségi szintű „Gyakorló feladat” (forrás és pont nélkül). Az 1–4. témakört 2026-12-22-én eszerint pótoltuk (új feladatmegoldó videók, a tananyagokból áthelyezett feladatok; a 2.4–2.5 és a 4.1–4.2 közös videó szétbontva); a részletek a témakörök tervének „Kiegészítő videók” szakaszában.
- 2026-12-22: **érettségi felkészítő, 6. Egyenletek és egyenlőtlenségek** (`oktato_videok/erettsegi/06_egyenletek_egyenlotlensegek/fejlesztesi_terv.md`, a tanár külön jóváhagyás nélkül kérte): mind a 30 videó (6.1–6.7 négy-négy, a csak emelt 6.8 kettő) content.js-e, forgatókönyve és csúszkás előnézete kész (2026-12-23). Hang még nincs. Témakör-saját ábrák: `abrak64.js` (parabola, előjeltáblázat), `abrak65.js`–`abrak67.js` (grafikon) az altéma-mappákban.
- 2026-12-23: **érettségi felkészítő, 7. Arány, százalék, pénzügyek** (`oktato_videok/erettsegi/07_arany_szazalek_penzugy/fejlesztesi_terv.md`): mind a 16 videó content.js-e, forgatókönyve és csúszkás előnézete kész. Hang még nincs. A 8–10. témakör terve kész (`08_fuggvenyek/grafikon.js`: közös koordináta-rendszer és függvénygörbe).
- 2026-12-23: **érettségi felkészítő, 8. Függvények** (`oktato_videok/erettsegi/08_fuggvenyek/fejlesztesi_terv.md`): mind a 18 videó (8.1–8.4 négy-négy, a csak emelt 8.5 kettő) content.js-e, forgatókönyve és csúszkás előnézete kész. Hang még nincs. Közös grafikon: `08_fuggvenyek/grafikon.js` (`G.koord`; két hasábos diánál `w: 640`), altémánként kiegészítő ábrák: `abrak81.js`–`abrak85.js`. A 11. és 12. témakör terve kész.
- 2026-12-23: **érettségi felkészítő, 9. Sorozatok** (`oktato_videok/erettsegi/09_sorozatok/fejlesztesi_terv.md`): mind a 18 videó (9.1–9.4 négy-négy, a csak emelt 9.5 kettő) content.js-e, forgatókönyve és csúszkás előnézete kész. Hang még nincs. Altémánkénti ábrák: `abrak91.js`–`abrak95.js`. A 13–16. témakörnek még nincs terve.
- 2026-12-23: **érettségi felkészítő, 10. Analízis** (csak emelt, `oktato_videok/erettsegi/10_analizis/fejlesztesi_terv.md`): mind a 8 videó (10.1–10.4 emelt tananyag + emelt feladatmegoldás) content.js-e, forgatókönyve és csúszkás előnézete kész. Hang még nincs. Altémánkénti ábrák: `abrak101.js`–`abrak104.js` (a 10.3-ban függvényvizsgálati táblázat: `vizsgalat`; a 10.4-ben színezett terület és közelítő téglalapok). Az integráljelet a 10.4 content.js-e saját segédfüggvénnyel (`INT`) írja. Következik a 11. (Síkgeometria) és a 12. (Trigonometria), ezeknek a terve kész.
- 2026-12-24: **érettségi felkészítő, 11. Síkgeometria** (`oktato_videok/erettsegi/11_sikgeometria/fejlesztesi_terv.md`): mind a 28 videó (11.1–11.7 négy-négy) content.js-e, forgatókönyve és csúszkás előnézete kész, a diák állóképen átnézve. Hang még nincs. Altémánkénti ábrák: `abrak111.js`–`abrak117.js`; a 11.5–11.7 a `04_kor/abrak114.js` `rajz` függvényére épül. Szaggatott vonal ne kapjon `huz` osztályt (`A.huz`), mert folytonosnak látszik. A `kiemelt` címe és a `kicker` nagybetűs lesz, ezért képlet ne kerüljön bele (vagy `text-transform:none`).
- 2026-12-24: **érettségi felkészítő, 12. Trigonometria** (`oktato_videok/erettsegi/12_trigonometria/fejlesztesi_terv.md`): mind a 18 videó (12.1–12.4 négy-négy, a csak emelt 12.5 kettő) content.js-e, forgatókönyve és csúszkás előnézete kész, a diák állóképen átnézve. Hang még nincs. Altémánkénti ábrák: `abrak121.js`–`abrak125.js`.
- 2026-12-24: elkészült a **13. Koordinátageometria, 14. Térgeometria, 15. Statisztika és 16. Valószínűség** terve (`13_koordinatageometria/`, `14_tergeometria/`, `15_statisztika/`, `16_valoszinuseg/`, mindegyikben `fejlesztesi_terv.md`, feladatleltárral): 18 + 16 + 12 + 12 = 58 videó, **a tanár jóváhagyta**. Kidolgozáskor előbb a témakör közös ábrafájlja készül el (`koordgeo.js`, `ter.js`, `diagram.js`, `valszin.js`).
- 2026-12-25: **érettségi felkészítő, 13. Koordinátageometria** (`oktato_videok/erettsegi/13_koordinatageometria/fejlesztesi_terv.md`): mind a 18 videó (13.1–13.4 négy-négy, a csak emelt 13.5 kettő) content.js-e, forgatókönyve és csúszkás előnézete kész, a diák állóképen átnézve. Hang még nincs. Közös rajzoló: `koordgeo.js`, altémánként `abrak131.js`–`abrak135.js`. Tanulság: svg-feliratba ne kerüljön `<sub>`/`<sup>` (kilép az svg-ből, és a videó nem renderelhető), helyette `<tspan>`; a `koordgeo.js` `szog` elemén az `r` a sugár is, ezért rejtettnél számot írj (`r: 60`). A 14. témakör közös térbeli rajzolója kész: `14_tergeometria/ter.js`.
- 2026-12-25: **érettségi felkészítő, 14. Térgeometria** (`oktato_videok/erettsegi/14_tergeometria/fejlesztesi_terv.md`): mind a 16 videó (14.1–14.4 négy-négy) content.js-e, forgatókönyve és csúszkás előnézete kész, a diák állóképen átnézve. Hang még nincs. Közös térbeli rajzoló: `ter.js` (`T.ter`, `T.sik`, `T.TR`; a takart élek maguktól szaggatottak, a sugár neve `sug`), altémánként `abrak141.js`–`abrak144.js`. Tanulság: egy dián csak egy `bal: true` ábra lehet, a második a sorok közé kerül és összenyomja a diát; két ábrához `egyben` (`abrak142.js`) vagy a leckét becsomagoló `alatta` (`abrak143.js`) kell. A kitevő és a görög betű közé (r²π, sin²α) a motor magától tesz keskeny szóközt.
- 2026-12-25: **érettségi felkészítő, 15. Statisztika** (`oktato_videok/erettsegi/15_statisztika/fejlesztesi_terv.md`): mind a 12 videó (15.1–15.3 négy-négy) content.js-e, forgatókönyve és csúszkás előnézete kész, a diák állóképen átnézve. Hang még nincs. Közös fájlok: `diagram.js` (diagramok), `kozos15.js` (rövid írásmód: `S`, `KARTYA`, `TR`, `SZ`, `M`), altémánként `abrak151.js`–`abrak153.js`.
- 2026-12-25: **érettségi felkészítő, 16. Valószínűség** (`oktato_videok/erettsegi/16_valoszinuseg/fejlesztesi_terv.md`): mind a 12 videó (16.1–16.2 négy-négy, a csak emelt 16.3–16.4 kettő-kettő) content.js-e, forgatókönyve és csúszkás előnézete kész, a diák állóképen átnézve. Hang még nincs. **Ezzel mind a 16 érettségi témakör forgatókönyve elkészült.** Közös fájlok: `valszin.js` (kockák, fa, urna, kerék, eloszlás), `kozos16.js`, altémánként `abrak161e.js`–`abrak164.js`. Tanulság: a bal hasábos ábra (`TR`) szélessége legyen legalább 40 px-lel nagyobb az svg-nél, különben hozzáér a jobb hasábhoz (kétkockás táblázat: 580). A motorban (`render.html`, `.ch`) ki van kapcsolva a betűösszevonás, mert sor elején eltűnt az „i” a „fi”-ből.
- 2026-12-28: **soronkénti egyenletlevezetések:** a középszint mind a 16 témakörben kész (2026-12-28), és 2027-01-01 óta az emelt szint is. Sok videó diaszáma nőtt: a fenti felsorolás és a tervek diaszámai helyett mindig a mostani `forgatokonyv.md` érvényes. Amelyik leckének van `hang/` mappája, azt ne módosítsd (2027-01-01-jén az 1., 2., 3., 4., 9., 11., 15. és 16. témakör középszintű videói; emelt szintű felvétel még nincs).
- Nyitott: az intro zenéje még nincs kiválasztva. A II–VI. témakörnek még nincs mappája.

## DiákZóna Facebook-oldal (oktato_videok/facebook/)
- 2026-12-23: kész az oldal (profilkép, borító: `boritokep.html` → `node facebook/render.js`, bemutatkozás). Claude a Graph API-n kezeli; a tokenek a tárolón KÍVÜL vannak (`C:\Users\István\Documents\facebook_diakzona.txt`), soha ne kerüljenek gitbe, és ne írd ki őket.
- Promóciós terv: `oktato_videok/facebook/terv/` (stratégia, sorozatok A–H, 2027. jan–máj. naptár, gyártás és automatizálás, teendők). Indulás 2027. jan. 4-én, az élő érettségi órák jan. 12-én kezdődnek.
- A DiákZóna nem csak 8. osztály és érettségi: 1–12. osztály, felvételi, kompetencia, játékok, tanári eszközök, tanári felület, KvízMester (quiz.diakzona.hu, minden tantárgyhoz), korrepetálás. Posztba diák neve, arca, eredménye nem kerülhet; a bemutatókhoz demo-adatok kellenek.
- **Rövid álló videók** (Facebook, TikTok, Instagram; 2026-12-31): `facebook/rovid/NN_nev/`, naponta egy, a tanár arca és az animáció váltakozik. `node engine/rovid.js <mappa> [script | kockak [2,8.5] | preview]`, mód nélkül a `felvetel.mp4`-ből (egy kamerás felvétel, végigmondva) kész videó. Rövid írásmód: `engine/rovid_elemek.js`; a szöveg magától a dobozához méreteződik. Témakészlet és naptár fél évre: `node facebook/rovid/keszlet.js` → `keszlet.md`; terv: `facebook/terv/06_rovid_videok.md`. Az első 23 videó (20 fejtörő, meghívó, bemutatkozás, oldalbemutató) forgatókönyve és előnézete kész, felvétel még nincs. Élő óra árai az éles oldalon: 2990 Ft/óra, 4990 Ft/heti két óra (nem 3000/5000).
- **„100 nap, 100 érettségi feladat”** (2027. jan. 24. – máj. 3., naponta egy, a fejtörők mellett; a tanár jóváhagyta): terv `facebook/terv/07_erettsegi_100.md`, naptár `facebook/rovid_erettsegi/naptar.js` → `naptar.md`, videók `facebook/rovid_erettsegi/NNN_nev/`. Ugyanaz a motor (`rovid.js`); `sorozat: { n, pont }` adja a számláló sávot, a `kerdes(…)` a feladatkártyát a rövid megállító mondattal („Állítsd meg, és próbáld meg!”, csak ebben a sorozatban) és **3 mp** visszaszámlálással, a `lev(…)` a levezetés sorait. A végén ajánlás (`ELO` kedden és csütörtökön, máskor `VIDEO[0–2]`; `sorozat.ajanlo: 'elo' | 'video'`) és automatikus DiákZóna-zárókép. Felvételi lap: `node facebook/rovid/felvetel_lap.js 001,002 facebook/rovid_erettsegi erettsegi_`. Kész az 1–15. és a 25. A tanár előre, nagy adagokban veszi fel.
- Bármit kitenni vagy ütemezni csak a tanár jóváhagyása után szabad.

## Karácsonyi manók (karacsonyi_manok/)
`node prep.js kepek build` (egyszer), utána `node build.js <ffmpeg_bin_mappa>`. A sorrendet a `sorrend.txt` adja. A `kepek/` (fotók) és a `zene/` nincs a gitben: kézzel kell átvinni.

## Ami nincs a gitben (kézzel kell átvinni)
Kész videók és hangfelvételek (mp4/mp3/m4a/wav), `.build/` és `build/` mappák, `feltoltes/`, `node_modules/`, `karacsonyi_manok/kepek/`, `intro_hangok/*.mp3`.
