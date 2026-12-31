# Feltételes valószínűség és Bayes-tétel – forgatókönyv

*Érettségi · Emelt szint · 16. Valószínűség*

## Felvételi útmutató

- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).
- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.
- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.
- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.

### A videó felépítése

1. **01. dia – személyes bevezető** (kb. 45 mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)
2. **DiákZóna intro** (képletzápor, kb. 9 mp)
3. **A lecke** (02–21. dia)

---

## 01. dia – Személyes bevezető (kamerába)

🎥 Videófájl: **01** (pl. `01.mp4`)  ·  ⏱️ kb. 45 másodperc

**Felvételi tippek:**
- **Fekvő** telefonnal vegyél fel (16:9), szemmagasságban, és nézz a kamerába, ne a kijelzőre.
- **Ülj vagy állj a kép bal oldalára** (kb. a bal kétharmadába). A jobb oldalon jelennek meg a feliratok és az emojik, így nem takarnak ki.
- A fény elölről vagy oldalról jöjjön (pl. ablak felől), ne a hátad mögül.
- Mosolyogj, és beszélj lazán, mintha a tanítványaidhoz szólnál az óra elején. Nem kell szó szerint felmondani.
- A **▸** jelnél itt is tarts egy kb. 1 másodperces szünetet: ilyenkor vált a felirat melletted.
- Az elején és a végén tarts 1–2 másodperc csendet, ott lesz a vágás.

**Szöveg:**

Szia! István vagyok, matematikatanár. Ma arról lesz szó, hogyan változik egy esély, ha közben megtudsz valamit.
<sub>🖥️ melletted: névkártya alul: 👋 [neved] · matematikatanár</sub>

▸ Itt a fejtörő! Egy betegség az emberek 2 százalékát érinti. A szűrőteszt a betegek 95 százalékánál pozitív, de az egészségesek 5 százalékánál is, tévesen.
<sub>🖥️ melletted: 🧪 🩺 · a ceruza felírja: 2% beteg, 95%-os teszt</sub>

▸ Valakinek pozitív lett a tesztje. Mekkora eséllyel beteg? 95 százalék? Tippelj, a válasz a videóban lesz!
<sub>🖥️ melletted: 🤔 · 🔍 A válasz a videóban!</sub>

▸ Ma jön az eseményalgebra, a feltételes valószínűség, a függetlenség vizsgálata, és végül a Bayes-tétel, ezer emberrel elmesélve.
<sub>🖥️ melletted: témalista „📋 Mai témák”: 1. Eseményalgebra · 2. Feltételes valószínűség · 3. Függetlenség · 4. Bayes-tétel (egyenként jelennek meg, ahogy mondod)</sub>

▸ Papírt, ceruzát, számológépet elő, és kezdjük!
<sub>🖥️ melletted: 📓 ✏️ 🧮 · csillogás: Kezdjük! 🚀</sub>

<sub>✂️ Utána: DiákZóna intro → 02. dia</sub>

---

## 02. dia – Hol jön elő az érettségin?

🎙️ Hangfájl: **02**

Az elmúlt évek 13 emelt szintű feladatsorából 12-ben volt ilyen kérdés. Szinte biztosan találkozol vele!
<sub>🖥️ képernyőn: 13 feladatsorból 12-ben: Összetett események, függetlenség vagy feltétel (2020–2026).</sub>

▸ Az egyik típus: független lépések, legalább egy, sokszor ismeretlen p-vel.
<sub>🖥️ képernyőn: független lépések, ismeretlen p</sub>

▸ A másik: több úton is létrejöhet az esemény, és az utakat összegezni kell.
<sub>🖥️ képernyőn: több út összege: teljes valószínűség</sub>

▸ A harmadik: feltéve, hogy. Ez a feltételes valószínűség, külön jelölést is használnak rá.
<sub>🖥️ képernyőn: „feltéve, hogy…”   ⟶   P(A | B)</sub>

▸ A negyedik: függetlenek-e az események? Erre nem elég megérzés, számolni kell.
<sub>🖥️ képernyőn: „függetlenek-e?”   ⟶   számolással döntjük el</sub>

---

## 03. dia – Az események halmazok

🎙️ Hangfájl: **03**

Dobsz egy kockával. A: párosat dobsz. B: legalább négyest. Mindkét esemény a hat kimenetel egy részhalmaza.
<sub>🖥️ képernyőn: [ábra: A = {2, 4, 6}, B = {4, 5, 6}] | A = {2; 4; 6},      B = {4; 5; 6}</sub>

▸ A és B: a metszet. Mindkettő bekövetkezik: 4 vagy 6.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | A ∩ B:   mindkettő   =   {4; 6}</sub>

▸ A vagy B: az unió. Legalább az egyik bekövetkezik: 2, 4, 5 vagy 6.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | A ∪ B:   legalább az egyik   =   {2; 4; 5; 6}</sub>

▸ A, de B nem: a különbség. Itt ez csak a 2.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | A \ B:   A igen, B nem   =   {2}</sub>

▸ Fontos: a matematikai vagy megengedi, hogy mindkettő bekövetkezzen!
<sub>🖥️ képernyőn: „A vagy B” = legalább az egyik (akár mindkettő)</sub>

---

## 04. dia – De Morgan a valószínűségben

🎙️ Hangfájl: **04**

Hogyan írod le azt, hogy egyik sem következik be? A Venn-ábrán ez a körökön kívüli rész.
<sub>🖥️ képernyőn: [ábra: a körökön kívül: 1 és 3] | [ábra: kiszíneződik] | egyik sem   =   {1; 3}</sub>

▸ Kétféleképpen is. Vagy azt mondod: nem A és nem B. Vagy azt: nem igaz, hogy A vagy B.
<sub>🖥️ képernyőn: De Morgan: A̅ ∩ B̅ = A̅∪̅B̅</sub>

▸ Ez pont a legalább egy receptje: a legalább egy ellentettje az egyik sem.
<sub>🖥️ képernyőn: P(A ∪ B) = 1 − P(A̅ ∩ B̅)</sub>

▸ A másik azonosság: ha nem igaz, hogy mindkettő bekövetkezik, akkor legalább az egyik elmarad.
<sub>🖥️ képernyőn: A másik: A̅ ∪ B̅ = A̅∩̅B̅</sub>

▸ Tagadásnál tehát az és vagyra, a vagy ésre fordul.
<sub>🖥️ képernyőn: Tagadáskor ∩ és ∪ helyet cserél.</sub>

---

## 05. dia – Az általános összeadási tétel

🎙️ Hangfájl: **05**

Egy cégnél a dolgozók 60 százaléka beszél angolul, 45 százaléka németül, és 80 százalékuk legalább az egyiken. Mekkora eséllyel beszéli valaki mindkettőt?
<sub>🖥️ képernyőn: [ábra: angol 0,6, német 0,45, unió 0,8] | P(A) = 0,6;   P(N) = 0,45;   P(A ∪ N) = 0,8</sub>

▸ Ha összeadod a két esélyt, a metszetet kétszer veszed. Ezért egyszer le kell vonni.
<sub>🖥️ képernyőn: Összeadási tétel: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</sub>

▸ Írd be a számokat: 0,8 egyenlő 0,6 meg 0,45 mínusz a metszet esélye, jelölje ezt m. Hozzáadunk m-et, és összevonunk: 0,8 meg m egyenlő 1,05.
<sub>🖥️ képernyőn: 0,8 = 0,6 + 0,45 − m   | + m | 0,8 + m = 1,05   | − 0,8</sub>

▸ Kivonunk 0,8-et: a metszet esélye 0,25.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | [ábra: kiszíneződik] | m = 0,25</sub>

▸ Innen minden rész megvan: csak angolul 0,35, csak németül 0,2, egyiken sem 0,2.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | Ellenőrzés: 0,35 + 0,25 + 0,2 + 0,2 = 1</sub>

▸ És pontosan az egyiken? 0,35 meg 0,2, az 0,55.
<sub>🖥️ képernyőn: ✓ mindkettő: 0,25      pontosan az egyik: 0,55</sub>

---

## 06. dia – Ha közben megtudsz valamit

🎙️ Hangfájl: **06**

Valaki dobott egy kockával, de nem látod az eredményt. Mekkora eséllyel páros? Egy ketted.
<sub>🖥️ képernyőn: [ábra: páros és legalább négy] | P(páros) = (3)/(6) = 0,5</sub>

▸ Most elárulja: legalább négyest dobott. Ekkor csak a 4, az 5 és a 6 jöhet szóba. Szűkült a világ!
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | feltétel: ≥ 4   ⟶   már csak {4; 5; 6} lehet</sub>

▸ Ebből a háromból kettő páros: a 4 és a 6. Az új esély kétharmad.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | ✓ P(páros | ≥ 4) = (2)/(3)</sub>

▸ A függőleges vonalat úgy olvasd: feltéve, hogy. Ami a vonal mögött áll, azt már tudod.
<sub>🖥️ képernyőn: P(A | B):   „A valószínűsége, feltéve, hogy B bekövetkezett”</sub>

▸ A feltétel tehát a nevezőt változtatja meg: az összes esetből csak a feltételnek megfelelők maradnak.
<sub>🖥️ képernyőn: A feltétel az új „összes eset”.</sub>

---

## 07. dia – A képlet

🎙️ Hangfájl: **07**

Írjuk fel általánosan! A számlálóban az áll, hogy mindkettő bekövetkezik, a nevezőben a feltétel esélye.
<sub>🖥️ képernyőn: Feltételes valószínűség: P(A | B) = (P(A ∩ B))/(P(B))      (P(B) ≠ 0)</sub>

▸ A kockás példában: két hatod osztva három hatoddal. Ugyanúgy kétharmad.
<sub>🖥️ képernyőn: Ellenőrzés: (2)/(6) : (3)/(6) = (2)/(3)</sub>

▸ Ha átszorzol a nevezővel, megkapod a szorzási szabályt. Ezt eddig is használtad: ez a fa-diagram egy útja!
<sub>🖥️ képernyőn: P(A ∩ B) = P(B) · P(A | B)      ⟵   út a fán</sub>

▸ A fa második szintjén tehát mindig feltételes valószínűségek állnak. Húzásnál például: a második piros, feltéve, hogy az első is az volt.
<sub>🖥️ képernyőn: a fa 2. szintje: feltételes valószínűségek</sub>

▸ Számolhatsz darabszámmal, aránnyal vagy képlettel, mindhárom jó.
<sub>🖥️ képernyőn: Darabszám, arány, képlet: ugyanaz az eredmény.</sub>

---

## 08. dia – P(A | B) nem ugyanaz, mint P(B | A)

🎙️ Hangfájl: **08**

Száz diákot kérdeztek meg, sportol-e. Hatvan lányból 24 sportol, negyven fiúból 21.
<sub>🖥️ képernyőn: [ábra: 100 diák: 60 lány, ebből 24 sportol; 40 fiú, ebből 21] | 100 diák, véletlenül választunk egyet</sub>

▸ Mekkora eséllyel sportol, feltéve, hogy lány? A feltétel a lány, tehát a lányok sorában maradsz: 24 a 60-ból, 0,4.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | P(sportol | lány) = (24)/(60) = 0,4</sub>

▸ És mekkora eséllyel lány, feltéve, hogy sportol? Most az oszlop számít: 24 a 45-ből, körülbelül 0,533.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | P(lány | sportol) = (24)/(45) ≈ 0,533</sub>

▸ A számláló ugyanaz, a nevező más. A két kérdés nem felcserélhető!
<sub>🖥️ képernyőn: Ugyanaz a 24, más nevező</sub>

▸ Az érettségin aláhúzással keresd meg a feltételt: a feltéve, hogy, a sportolók közül, vagy az, hogy tudjuk róla, mind ezt jelzi.
<sub>🖥️ képernyőn: „feltéve, hogy…”, „a sportolók közül…”, „tudjuk, hogy…”   ⟶   ez a nevező</sub>

---

## 09. dia – Mikor független két esemény?

🎙️ Hangfájl: **09**

Akkor független a két esemény, ha a feltétel nem változtat az esélyen. Ez ugyanaz, mint hogy a metszet esélye a szorzat.
<sub>🖥️ képernyőn: Független események: P(A ∩ B) = P(A) · P(B)</sub>

▸ Nézzük a diákokat! Független-e a lány és a sportol? A metszet esélye 0,24.
<sub>🖥️ képernyőn: P(lány ∩ sportol) = 0,24</sub>

▸ A szorzat: 0,6-szer 0,45, az 0,27.
<sub>🖥️ képernyőn: P(lány) · P(sportol) = 0,6 · 0,45 = 0,27</sub>

▸ Nem egyenlő, tehát a két esemény nem független. A lányok ebben a csoportban ritkábban sportolnak.
<sub>🖥️ képernyőn: ✓ 0,24 ≠ 0,27   ⟶   nem függetlenek</sub>

▸ Másképp is eldöntheted: P sportol, feltéve, hogy lány, az 0,4, feltétel nélkül 0,45. A feltétel változtatott!
<sub>🖥️ képernyőn: Ellenőrzés: P(sportol | lány) = 0,4 ≠ 0,45 = P(sportol)</sub>

---

## 10. dia – Megérzés helyett számolj!

🎙️ Hangfájl: **10**

Két dobás. A: az első dobás négyes. B: az összeg 7. Független? Elsőre azt mondanád, hogy nem, hiszen az összegben benne van az első dobás.
<sub>🖥️ képernyőn: [ábra: két dobás összege] | [ábra: kiszíneződik] | az első dobás 4:   (6)/(36)</sub>

▸ Az összeg hatféleképpen lehet 7, a metszet pedig egyetlen mező: négyes, hármas.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | az összeg 7:   (6)/(36)</sub>

▸ Egy hatodszor egy hatod, az egy harminchatod. Pont ennyi a metszet esélye. Függetlenek!
<sub>🖥️ képernyőn: (1)/(6) · (1)/(6) = (1)/(36)   ⟶   függetlenek</sub>

▸ És ha az összeg 8? Az már csak öt mező. Öt harminchatodszor egy hatod nem egy harminchatod, tehát nem függetlenek.
<sub>🖥️ képernyőn: összeg 8:   (5)/(36) · (1)/(6) ≠ (1)/(36)</sub>

▸ Látod: a megérzés becsap. A függetlenséget mindig a szorzattal döntsd el!
<sub>🖥️ képernyőn: A 7-hez minden első dobás mellé pontosan 1 második jó; a 8-hoz az 1-es mellé nincs.</sub>

---

## 11. dia – Kizáró vagy független?

🎙️ Hangfájl: **11**

Ezt a kettőt sokan összekeverik. Kizáró: nem lehet egyszerre a kettő, a metszet esélye nulla.
<sub>🖥️ képernyőn: Egymást kizárók: P(A ∩ B) = 0</sub>

▸ Független: egyik sem befolyásolja a másik esélyét, a metszet esélye a szorzat.
<sub>🖥️ képernyőn: Függetlenek: P(A ∩ B) = P(A) · P(B)</sub>

▸ Lehet valami egyszerre mindkettő? Ha mindkét esély pozitív, a szorzat is pozitív, tehát nem lehet nulla.
<sub>🖥️ képernyőn: ha P(A), P(B) > 0:   a kettő egyszerre nem lehet</sub>

▸ Gondolj bele: ha kizárják egymást, akkor az egyik bekövetkezése elárulja, hogy a másik nem következett be. Ez nagyon is befolyásolás!
<sub>🖥️ képernyőn: kizáró   ⟶   az egyik elárulja a másikat</sub>

▸ Összeadásnál a kizárást, szorzásnál a függetlenséget kell ellenőrizned.
<sub>🖥️ képernyőn: összeadás ⟵ kizárás;      szorzás ⟵ függetlenség</sub>

---

## 12. dia – Sorosan és párhuzamosan

🎙️ Hangfájl: **12**

Két alkatrész van, egymástól függetlenül 0,95 és 0,9 eséllyel működnek. Sorba kötve mindkettőnek működnie kell.
<sub>🖥️ képernyőn: [ábra: soros és párhuzamos kapcsolás] | soros: mindkettő kell</sub>

▸ Mindkettő, tehát szorzunk: 0,95-ször 0,9, az 0,855.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | 0,95 · 0,9 = 0,855</sub>

▸ Párhuzamosan elég, ha legalább az egyik működik. Tehát ellentett!
<sub>🖥️ képernyőn: párhuzamos: legalább az egyik kell</sub>

▸ Egy mínusz 0,05-ször 0,1, az 0,995.
<sub>🖥️ képernyőn: [ábra: kiszíneződik] | 1 − 0,05 · 0,1 = 0,995</sub>

▸ Bonyolultabb kapcsolásnál a blokkokat egyenként számold ki, és helyettesítsd őket egyetlen alkatrésszel!
<sub>🖥️ képernyőn: ✓ soros: 0,855      párhuzamos: 0,995 | Összetett kapcsolás: blokkról blokkra.</sub>

---

## 13. dia – A teljes valószínűség tétele

🎙️ Hangfájl: **13**

Egy üzemben három gép dolgozik. Az A adja a termékek felét, a B 30, a C 20 százalékát. A selejtarány 2, 3 és 5 százalék. Mekkora eséllyel selejtes egy véletlenül választott termék?
<sub>🖥️ képernyőn: [ábra: három gép: 0,5, 0,3, 0,2; selejt: 0,02, 0,03, 0,05] | P(selejt) = ?</sub>

▸ Minden terméket pontosan egy gép gyárt. Ez a teljes eseményrendszer: kizárják egymást, és együtt mindent lefednek.
<sub>🖥️ képernyőn: a gépek: teljes eseményrendszer (0,5 + 0,3 + 0,2 = 1)</sub>

▸ Számold végig az utakat! 0,5-ször 0,02, az 0,01. 0,3-szor 0,03, az 0,009. 0,2-szer 0,05, az megint 0,01.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik] | út mentén szorzás: 0,010;   0,009;   0,010</sub>

▸ Add össze az utakat! 0,029, tehát a termékek 2,9 százaléka selejtes.
<sub>🖥️ képernyőn: ✓ 0,010 + 0,009 + 0,010 = 0,029</sub>

▸ Tipikus hiba: a 2, 3 és 5 százalék sima átlaga 3,33. Csakhogy a gépek nem egyforma súllyal szerepelnek!
<sub>🖥️ képernyőn: Súlyozott átlag kell, nem sima: (2 + 3 + 5) : 3 rossz!</sub>

---

## 14. dia – A Bayes-tétel

🎙️ Hangfájl: **14**

Most fordítsuk meg! Találtál egy selejtes terméket. Mekkora eséllyel gyártotta a C gép?
<sub>🖥️ képernyőn: [ábra: a C gép útja kiemelve] | P(C | selejt) = ?</sub>

▸ A feltétel a selejt. Ez a nevező: 0,029, mindhárom út együtt.
<sub>🖥️ képernyőn: nevező: az összes selejtes út   =   0,029</sub>

▸ A számláló a C és selejt: az ő útja, 0,010.
<sub>🖥️ képernyőn: számláló: a C útja   =   0,010</sub>

▸ A hányados körülbelül 0,345.
<sub>🖥️ képernyőn: ✓ P(C | selejt) = (0,010)/(0,029) ≈ 0,345</sub>

▸ A C gép csak a termékek ötödét adja, a selejtnek viszont több mint a harmadát. Ez a Bayes-tétel: az okozatból következtetünk vissza az okra.
<sub>🖥️ képernyőn: Bayes-tétel: a kérdezett út   :   az összes jó út összege</sub>

---

## 15. dia – A videó eleji fejtörő: ezer ember

🎙️ Hangfájl: **15**

És itt a videó eleji kérdés! 2 százalék beteg, a teszt 95 százalékos, 5 százalék a téves riasztás. Képzelj el 1000 embert!
<sub>🖥️ képernyőn: [ábra: 1000 fős minta: 20 beteg, 980 egészséges]</sub>

▸ Közülük 20 beteg, 980 egészséges.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik]</sub>

▸ A 20 beteg 95 százaléka 19: nekik pozitív a teszt.
<sub>🖥️ képernyőn: [ábra: új rész megjelenik]</sub>

▸ A 980 egészségesnek viszont az 5 százaléka 49: ők is pozitív eredményt kapnak!
<sub>🖥️ képernyőn: [ábra: új rész megjelenik]</sub>

▸ Összesen 68 pozitív teszt van, és ebből csak 19 a beteg. Ez körülbelül 0,279.
<sub>🖥️ képernyőn: ✓ P(beteg | pozitív) = (19)/(19 + 49) ≈ 0,279</sub>

---

## 16. dia – Miért csak 28 százalék?

🎙️ Hangfájl: **16**

Itt a 68 pozitív ember. A pirosak betegek, a sárgák egészségesek. Mindenki pozitív tesztet kapott!
<sub>🖥️ képernyőn: [ábra: 68 pozitív: 19 beteg, 49 egészséges] | beteg és pozitív | egészséges, de pozitív</sub>

▸ Az egészségesek sokkal többen vannak, ezért a kis hibaszázalék is sok embert jelent.
<sub>🖥️ képernyőn: 980-nak az 5%-a több, mint 20-nak a 95%-a</sub>

▸ A 95 százalék egy másik kérdésre válaszol: pozitív, feltéve, hogy beteg. Mi pedig azt kérdeztük: beteg, feltéve, hogy pozitív.
<sub>🖥️ képernyőn: P(pozitív | beteg) = 0,95      P(beteg | pozitív) ≈ 0,279</sub>

▸ Ezért ismétlik meg a pozitív tesztet! Ha a második, független teszt is pozitív, az esély már 88 százalék.
<sub>🖥️ képernyőn: (0,02 · 0,95²)/(0,02 · 0,95² + 0,98 · 0,05²) ≈ 0,88</sub>

▸ A képlet és az 1000 fős minta ugyanaz. Ha elakadsz, képzelj el 1000 embert!
<sub>🖥️ képernyőn: A valódi teszteknél az orvos más adatokat is figyelembe vesz.</sub>

---

## 17. dia – Hogyan írd le a vizsgán?

🎙️ Hangfájl: **17**

Emelten a leírásért is pont jár. Először nevezd el az eseményeket!
<sub>🖥️ képernyőn: A: „…”,   B: „…”   –   szövegesen, pontosan</sub>

▸ Utána írd le, mit adott meg a szöveg! Vigyázz, melyik szám feltételes!
<sub>🖥️ képernyőn: P(B) = …,      P(A | B) = …</sub>

▸ Harmadik: írd fel, mit keresel, és melyik összefüggéssel.
<sub>🖥️ képernyőn: P(B | A) = (P(A ∩ B))/(P(A))</sub>

▸ Ha az 1000 fős mintával dolgozol, írd oda, hogy az eredmény nem függ a létszámtól! Az útmutató szerint enélkül pontot veszíthetsz.
<sub>🖥️ képernyőn: „Az eredmény független a választott létszámtól.”</sub>

▸ Számolj n emberrel, vagy arányokkal, és akkor ez a mondat sem kell.
<sub>🖥️ képernyőn: 1000 fő helyett n fő: az n kiesik.</sub>

---

## 18. dia – Négy állítás

🎙️ Hangfájl: **18**

Négy állítás! Az első: ha A és B független, és az esélyük 0,5 és 0,4, akkor az unió esélye 0,7. 0,5 meg 0,4 mínusz 0,2, az tényleg 0,7. Ez igaz.
<sub>🖥️ képernyőn: A, B független, P(A) = 0,5, P(B) = 0,4   ⟶   P(A ∪ B) = 0,7 [Igaz]</sub>

▸ A második: ha két pozitív esélyű esemény kizárja egymást, akkor függetlenek. Éppen ellenkezőleg! Ez hamis.
<sub>🖥️ képernyőn: egymást kizárók, P(A), P(B) > 0   ⟶   függetlenek [Hamis]</sub>

▸ A harmadik: P A, feltéve B, mindig ugyanannyi, mint P B, feltéve A. A nevezők különbözhetnek. Ez hamis.
<sub>🖥️ képernyőn: P(A | B) = P(B | A) mindig [Hamis]</sub>

▸ A negyedik: ha A és B független, akkor A és a B ellentettje is független. P A mínusz P A-szor P B, az P A-szor egy mínusz P B. Ez igaz.
<sub>🖥️ képernyőn: A, B független   ⟶   A és B̅ is független [Igaz]</sub>

▸ Ez utóbbi hasznos: ezért szorozhattuk eddig is a nem működik esélyeket.
<sub>🖥️ képernyőn: P(A) − P(A)·P(B) = P(A)·P(B̅)</sub>

---

## 19. dia – Most te jössz!

🎙️ Hangfájl: **19**

Most te jössz! Egy webáruház csomagjainak 70 százalékát az A, 30 százalékát a B futárcég szállítja. Az A csomagjainak 4, a B csomagjainak 10 százaléka késik. Mekkora eséllyel késik egy csomag? Egy késő csomagot mekkora eséllyel szállított a B? És független-e a késés attól, hogy B szállítja? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!
<sub>🖥️ képernyőn: Feladat ★★★: Egy webáruház csomagjainak 70%-át az A, 30%-át a B futárcég szállítja. Az A csomagjainak 4%-a, a B csomagjainak 10%-a késik.
a) Mekkora valószínűséggel késik egy véletlenül választott csomag?
b) Egy csomag késett. Mekkora valószínűséggel szállította a B cég?
c) Független-e a „késik” és a „B szállítja” esemény? | [⏸ Állítsd meg a videót! – 5 mp-es visszaszámláló]</sub>
<sub>⏸ Itt 5 mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>

---

## 20. dia – Megoldás: a késő csomag

🎙️ Hangfájl: **20**

Két út vezet a késéshez. Az A felől 0,028, a B felől 0,030.
<sub>🖥️ képernyőn: [ábra: két futárcég: 0,7 és 0,3; késés: 0,04 és 0,10] | [ábra: új rész megjelenik] | 0,7 · 0,04 = 0,028      0,3 · 0,1 = 0,030</sub>

▸ a) Összeadjuk őket: 0,058.
<sub>🖥️ képernyőn: P(késik) = 0,028 + 0,030 = 0,058</sub>

▸ b) A feltétel a késés. 0,030 osztva 0,058-cal, körülbelül 0,517. Pedig a B csak a csomagok 30 százalékát viszi!
<sub>🖥️ képernyőn: P(B | késik) = (0,030)/(0,058) ≈ 0,517</sub>

▸ c) A B csomagjainál a késés esélye 0,1, általában viszont 0,058. A feltétel változtat rajta, tehát nem függetlenek.
<sub>🖥️ képernyőn: P(késik | B) = 0,1 ≠ 0,058 = P(késik)</sub>

▸ Ha mindhárom megvan, a Bayes-tételt is érted!
<sub>🖥️ képernyőn: ✓ a) 0,058      b) ≈ 0,517      c) nem függetlenek</sub>

---

## 21. dia – Mit vigyél magaddal?

🎙️ Hangfájl: **21**

Foglaljuk össze! Uniónál a metszetet le kell vonni.
<sub>🖥️ képernyőn: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</sub>

▸ A feltétel az új nevező.
<sub>🖥️ képernyőn: P(A | B) = (P(A ∩ B))/(P(B))</sub>

▸ A függetlenséget szorzattal döntjük el, nem megérzéssel.
<sub>🖥️ képernyőn: független   ⟷   P(A ∩ B) = P(A) · P(B)</sub>

▸ Teljes valószínűség: az utak összege. Bayes: a kérdezett út osztva az összes jó úttal.
<sub>🖥️ képernyőn: Bayes: a kérdezett út   :   az összes jó út</sub>

▸ A következő videóban emelt szintű érettségi feladatokat oldunk meg. Ügyes voltál, szia!
<sub>🖥️ képernyőn: Elakadtál? Képzelj el 1000 embert! 💪</sub>

---

*Becsült hossz: kb. 11 perc.*
