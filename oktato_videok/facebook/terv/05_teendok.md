# 5. Teendők és nyitott kérdések

## Nyitott kérdések (a tanár dönt)
1. **Az élő órák kezdete:** a `schedule.ts`-ben az első óra **2027. jan. 12., kedd 17:00** (jan. 11. hétfő). Így marad?
2. **Jelentkezés:** a kódban `registrationOpen: false`. A jan. 5-i bejelentő poszthoz már nyitva kell lennie. Mikor nyílik?
3. **KvízMester:** ingyenes? Kell hozzá regisztráció? Van tanári jóváhagyás? (Ettől függ a C sorozat felszólítása.)
4. **Felvételi rész:** elég kész ahhoz, hogy jan. 14-én reklámozzuk?
5. **Hang a Reelekhez:** felmondod az okos matek videókat (heti 1, 30–60 mp), vagy minden felirattal és zenével megy?
6. **Kamerás videók:** a Bemutatkozás, a B1 („miért érdemes tanárként”), a B15 és az élő óra meghívója a te arcoddal. Rendben? Telefonnal állítva fel tudod venni?
7. **Demo-adatok a képernyőfelvételekhez:** demo tanári fiók és demo osztály kitalált nevekkel **az éles oldalon** (egyszerű, de a valódi adatbázisba kerül), vagy helyi tesztkörnyezetben (Firebase emulátor: tiszta, de előtte be kell állítani)?
8. **Fizetett hirdetés:** legyen-e kis havi keret, főleg az élő órákra (pl. 10–20 ezer Ft/hó)? A Meta a 18 év alattiaknál korlátozza a célzást, ezért a 18+ végzősöket és a szülőket érdemes célozni.
9. **Kommentek:** ki válaszol? Javaslat: a tanár. Claude hetente összefoglalót készít a kérdésekről, és válaszvázlatot ír.
10. **Más csatornák:** Instagram, YouTube Shorts, TikTok kell-e, és mikortól? Javaslat: az Instagram áprilistól, ugyanazokkal a Reelekkel.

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
1. Kártyák + ütemező: ezzel már az A sorozat és a fejtörők teljesen automatikusan mennek.
2. Képernyőfelvétel-motor: ezzel jön a B, C, D és később a G.
3. A motor álló módja: ezzel jön az E és az érettségi tippek.
4. Statisztika és áttekintő oldal.
