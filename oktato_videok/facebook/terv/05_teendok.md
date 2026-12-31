# 5. Teendők és nyitott kérdések

## Nyitott kérdések (a tanár dönt)
1. ✅ **Az élő órák kezdete (2026-12-23):** 2027. jan. 12., kedd 17:00, ahogy a `schedule.ts`-ben van.
2. ✅ **Jelentkezés (2026-12-23):** a tanár megnyitja a jan. 5-i bejelentő poszt előtt.
3. ✅ **KvízMester (2026-12-23):** ingyenes. Az AI-kvízgenerálás a tanár API-kulcsát használja, ezért arra majd egy minimális keret kerül. A posztban: „ingyenes”, az AI-generálásnál nem ígérünk korlátlan használatot.
4. **Felvételi rész:** elég kész ahhoz, hogy jan. 14-én reklámozzuk?
5. ✅ **Hang (2026-12-23):** a hangot a tanár veszi fel. Témát bemutató, oktató jellegű videóknál (E okos matek, érettségi tipp, eszköz- és játékbemutató) **csak a hang** kell, arc nem. **Módosítva (2026-12-31):** a matekos rövid videókban az arc és az animáció váltakozik, lásd [06_rovid_videok.md](06_rovid_videok.md).
6. ✅ **Arc (2026-12-23):** a reklámjellegű videókban (élő érettségi órák, bemutatkozás, „miért érdemes tanárként”) a tanár kamerával szerepel.
7. ✅ **Demo-adatok (2026-12-23):** demo tanári fiók lesz a diakzona.hu-n, kitalált nevű demo osztállyal. Valódi diák nem szerepelhet a felvételeken.
8. **Fizetett hirdetés:** legyen-e kis havi keret, főleg az élő órákra (pl. 10–20 ezer Ft/hó)? A Meta a 18 év alattiaknál korlátozza a célzást, ezért a 18+ végzősöket és a szülőket érdemes célozni.
9. **Kommentek:** ki válaszol? Javaslat: a tanár. Claude hetente összefoglalót készít a kérdésekről, és válaszvázlatot ír.
10. ✅ **Más csatornák (2026-12-23):** lesz **Instagram és TikTok** is, a Facebookkal egy időben. A tartalom ugyanaz, de mindig az adott felülethez igazítva: képarány, szöveghossz, hashtagek, a link helye (Instagramon és TikTokon a posztban nem kattintható, ott „link a profilban”). Technikai teendők:
    - **Instagram:** szakmai (Creator/Business) fiók, az oldalhoz kötve; Graph API, `instagram_content_publish` engedély. Képet, körhintát és Reelt is lehet API-n kitenni.
    - **TikTok:** Content Posting API, saját TikTok-fejlesztői alkalmazással. **Figyelem:** amíg a TikTok nem hagyja jóvá (audit) az alkalmazást, az API-n feltöltött videók csak privátként jelennek meg. Az auditot időben kérni kell; addig a TikTok-videók kézi feltöltéssel mennek (a kész fájl és a szöveg előkészítve).
    - A saját ütemező (04) mindhárom felületre egyszerre posztol; a `poszt.md` platformonként külön szöveget kaphat (`szoveg_fb`, `szoveg_ig`, `szoveg_tt`).

## Január 3-ig

### A tanár
- [ ] `@diakzona` felhasználónév; a régi borítókép törlése a „Borítóképek” albumból
- [ ] új token a `publish_video` és a `read_insights` engedéllyel (a Graph API Explorerben, mint eddig)
- [ ] az alkalmazás élő módja: App settings → Basic → Privacy policy URL: `https://diakzona.hu/adatkezeles`, utána Közzététel
- [ ] az élő órákra jelentkezés megnyitása a DiákZóna admin felületén
- [ ] felvétel: Bemutatkozás (45–60 mp), B1 (60 mp), élő óra meghívó (20–30 mp); a forgatókönyvet Claude írja
- [ ] a válaszok a fenti kérdésekre
- [ ] induláskor: meghívni az ismerősöket az oldal kedvelésére, megosztani a saját profilon, és a matektanár-csoportokban bemutatni (kézzel)

### Claude
- [ ] próbaposzt: látják-e mások (élő mód), és meddig lehet előre ütemezni; utána törlés
- [ ] Reel-ütemezés kipróbálása az API-n
- [ ] kártyasablonok: A (heti téma, emlékeztető, visszaszámlálás), F (fejtörő, megoldás), H (bejelentés)
- [ ] `poszt.md` formátum, `kartyak.js`, `attekintes.js`, `utemez.js`, `allapot.js`
- [ ] a felvételi motor (`felvesz.js`), az első három bemutató: C1, B5, D1
- [ ] a motor álló módja (`formatum: 'allo'`), az első két okos matek: E1 zokni, E2 0,999…
- [ ] a három kamerás videó forgatókönyve
- [ ] **a január 4–31. csomag** → jóváhagyás → ütemezés (a jan. 4–10. hét legkésőbb jan. 2-ig fent legyen)

## Fejlesztési sorrend (ha kevés az idő)
1. Kártyák + ütemező: ezzel már az A sorozat és a fejtörők teljesen automatikusan mennek. Januárra a Facebook saját ütemezése, utána a saját Firebase-ütemező (lásd 04, „Ütemezés”), ha a tanár jóváhagyja.
2. Képernyőfelvétel-motor: ezzel jön a B, C, D és később a G.
3. A motor álló módja: ezzel jön az E és az érettségi tippek.
4. Statisztika és áttekintő oldal.
