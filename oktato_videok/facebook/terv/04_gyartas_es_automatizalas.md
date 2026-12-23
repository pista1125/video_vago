# 4. Gyártás és automatizálás

**Alapelv:** a tanár havonta egyszer jóváhagy és egyszer felvesz, minden mást Claude készít elő. A kész posztokat a **Facebook maga tárolja és teszi ki a megadott időpontban**. Ehhez nem kell bekapcsolt gép, és nem kell saját szerver.

## Havi munkamenet
| Mikor | Ki | Mit |
|---|---|---|
| a hónap ~15-éig | Claude | elkészíti a következő hónap csomagját: `posztok/2027-MM/` (minden poszt szövege, képe, videója), mellé egy **áttekintő oldalt** (`attekintes.html`): naptár nézet, minden poszt előnézettel, ahogy a Facebookon fog kinézni |
| | Claude | **felvételi lista**: mit kell a tanárnak felvennie (kamerás videó, hang), forgatókönyvvel, egy ülésben felvehető sorrendben |
| ~15–20. | tanár | átnézi az áttekintőt (kb. 1 óra), javításokat kér; egy ülésben felveszi a listát (kb. 1–2 óra) |
| ~20–25. | Claude | beépíti a felvételeket és a javításokat, majd **egy paranccsal beütemezi a teljes hónapot** a Facebookra; utána lekérdezi, hogy minden poszt fent van-e a megfelelő időponttal |
| hónap eleje | Claude | havi statisztika (elérés, követők, kattintások), és ez alapján javaslat a következő hónapra |
| folyamatosan | tanár | kommentek, üzenetek (ezt nem érdemes automatizálni: kiskorúak, személyes kérdések) |

Az élő órák posztjai (A) az órarendből készülnek. Ha egy óra időpontja változik, Claude újragenerálja és újraütemezi az érintett posztokat.

## Egy poszt = egy mappa
```
posztok/2027-01/2027-01-12_0800_A_emlekezteto/
  poszt.md
  kep.png            (vagy video.mp4 – a videó nem kerül gitbe)
```
A `poszt.md` formátuma:
```
---
ido: 2027-01-12 08:00
sorozat: A
tipus: kep            # szoveg | kep | video | reel
media: kep.png
link: https://diakzona.hu/erettsegi?utm_source=facebook&utm_campaign=elo_orak
allapot: vazlat       # vazlat -> jovahagyva -> utemezve -> kint
fb_id:                # az ütemezés után a script tölti ki
---
Ma 17:00-kor élő óra: Halmazok és logika ✏️
60 perc alatt rendbe tesszük a logikai szitát és a halmazműveleteket.
Jelentkezés: (link)
```

## Hogyan készülnek a posztok

### a) Kártyák: képes posztok (A, F, H) – teljesen automatikus
- HTML-sablonok a `sablonok/` mappában, ugyanazzal a stílussal, mint a borító: kockás füzetlap, kézírás, DiákZóna-színek. Sorozatonként saját keret.
- Méret: **1080×1350** (4:5, ez foglalja el a legnagyobb helyet a hírfolyamban), a fejtörőnél 1080×1080.
- A `render.js` kap egy méret- és adatparamétert, így egy sablonból a hónap összes kártyája egy paranccsal előáll.
- Az A sorozat kártyáinak adatai (dátum, téma, óra típusa) a skillup-academy `schedule.ts` fájljából jönnek.

### b) Képernyőfelvételek (B, C, D, G) – automatikus, a tanár nélkül
- Puppeteer vezérli a diakzona.hu-t (és a quiz.diakzona.hu-t), és közben felvételt készít róla. A Chrome és a puppeteer már megvan a motorhoz.
- Minden bemutató egy rövid forgatókönyv-fájl a `felvetel/` mappában: lépések (megnyit, kattint, begépel, vár, ráközelít) és lépésenként egy felirat.
- Az ffmpeg álló Reellé teszi: **felül a cím** (a sorozat színével), **középen a képernyő** (a fontos részre ráközelítve), **alul a felirat**, a végén 2 mp „diakzona.hu” zárókép. Halk háttérzene az `intro_hangok/` CC0 dallamaiból (vagy zene nélkül).
- **Játékok (D):** a lépéseket a script adja ki: a Hanoi tornyát algoritmus rakja ki, a sudokut a megoldás tölti ki, a torpedónál előre megírt lövések mennek. Így a felvétel mindig „szép menet”.
- **KvízMester (C):** a script egyszerre több böngészőt nyit. Az egyik a tanár (kivetítő nézet), 5–6 pedig kitalált nevű „diák” telefonméretben, akik csatlakoznak és válaszolnak. Így egy valódi kvízjáték látszik osztály nélkül.
- **Tanári felület (B):** demo tanári fiók és demo osztály kell **kitalált nevekkel és generált eredményekkel**. Valódi diák neve és eredménye soha nem kerülhet felvételre. (Kérdés a 05-ben: éles oldalon vagy helyi tesztkörnyezetben.)

### c) Animált Reelek (E, F megoldás, A tipp) – a meglévő motorral
- A motor most 1920×1080-as, fekvő formátumú. **Fejlesztés: álló (1080×1920) mód.** Egy hasáb, nagyobb betű, az ábra felül, a szöveg alatta; a content.js-ben `formatum: 'allo'`.
- Egy Reel 3–5 dia, 20–60 mp. Sok ábra már kész: zokni, 100 ajtó, Venn, gráfok, Pascal-háromszög, létrák, számegyenes.
- **Hang (a tanár döntése, 2026-12-23):** a tanár hangja szól, arc nélkül. A forgatókönyvet Claude írja, az időzítés a beszédszünetekből jön, ahogy a mostani videóknál. Felirat mindig kerül rá, mert a Reeleket sokan hang nélkül nézik.

### d) Kamerás videók (H bemutatkozás, B1, B15, élő óra meghívó)
- DroidCam, a mostani beállítással. Reelhez álló kép kell: vagy a telefonnal **állítva** veszi fel a tanár (ez a jobb), vagy a fekvő képből Claude kivág egy 9:16-os sávot az arc körül.
- A szöveget előre megírjuk, így a felirat a forgatókönyvből és a beszédszünetekből készül, mint a bevezetőknél. Fizetős AI-hang és hangklón nincs.

### e) Hosszú videók (a kész oktatóvideók)
- Rendes videóként mennek fel, a leírásban fejezetekkel és a DiákZóna-témakör linkjével.
- Minden hosszú videóhoz Claude kivág egy 30–60 mp-es Reelt (a legérdekesebb dia), és az visz a teljes videóra.

## Ütemezés: saját ütemező vagy a Facebooké?
A tanár ötlete (2026-12-23): nem kell a Facebook ütemezésére hagyatkozni, írhatunk sajátot is. Három lehetőség:

| | Facebook saját ütemezése | **Firebase ütemezett függvény** (javaslat) | GitHub Actions cron (külön tároló) |
|---|---|---|---|
| Hogyan | a posztot előre feltöltjük, időponttal | a posztok egy Firestore-gyűjteményben (`social_posts`), a média a Firebase Storage-ban; egy függvény 5–15 percenként kiteszi, ami esedékes | egy privát tárolóban a posztsor; óránkénti futás teszi ki az esedékeset |
| Reelek | bizonytalan, ki kell próbálni | ✅ a kitétel pillanatában tölti fel, így bármi mehet | ✅ |
| Meddig előre | korlátozott (néhány hét) | korlátlan | korlátlan |
| Időzítés pontossága | pontos | pár perc | a GitHub cron akár 15–60 percet is késhet |
| Átütemezés (ha egy élő óra áthelyeződik) | törölni és újra feltölteni | egy mező átírása; a függvény akár a `live_sessions`-ből is olvashat | commit |
| Jóváhagyás | – | **a DiákZóna admin felületén** lehetne egy „Közösségi posztok” fül: lista, előnézet, jóváhagyás gomb | a tárolóban |
| Instagram később | külön | ugyanaz a függvény, még egy hívás | ugyanaz |
| Titkos token | – | Firebase Secret Manager | GitHub Secrets |
| Költség | ingyenes | a skillup-academy már használ Cloud Functionst; egy ütemezett függvény elhanyagolható költség | ingyenes |

**Javaslat:** Firebase ütemezett függvény a skillup-academy projektben. Ott már megvan a Firestore, a Storage és a Functions, és az élő órák adatai (`live_sessions`) is ott vannak, így az A sorozat posztjai maguktól követik az órarendet. A jóváhagyó felület az admin panel része lehet. Ezt a gyártás (kártyák, videók) itt, a video_vago tárolóban készíti el, egy `feltolt.js` pedig beteszi a Firestore-ba és a Storage-ba `vazlat` állapottal.

**Első lépésnek, a januári indulásig:** ha a saját ütemező addig nem készül el, a jan. 4–31. posztjai a Facebook saját ütemezésével mennek (a Reelek pedig a Meta Business Suite-ban, kézzel ütemezve). Így az indulás nem függ a fejlesztéstől.

## A Facebook-oldal technikai oldala
- **A Facebook saját ütemezése** (átmenetileg): a Graph API-ban a poszt, a kép és a videó is feltölthető `published=false` + `scheduled_publish_time` beállítással. Hogy meddig előre, azt az első próbánál kimérjük.
- **Reelek:** a Reel-feltöltés (`/video_reels`) külön végpont. A saját ütemező a kitétel pillanatában tölti fel, ezért ott nem kérdés, hogy ütemezhető-e.
- **Kell még:** a `publish_video` engedély (videó), a `read_insights` (statisztika) és az alkalmazás **élő módja**, hogy a posztokat mindenki lássa. Az élő módhoz az adatvédelmi oldal: https://diakzona.hu/adatkezeles.
- **Tervezett scriptek** (`facebook/`):
  - `kartyak.js <hónap>`: a hónap kártyáinak legyártása;
  - `felvesz.js <forgatókönyv>`: képernyőfelvétel → Reel;
  - `attekintes.js <hónap>`: áttekintő oldal a jóváhagyáshoz;
  - `utemez.js <hónap>`: a jóváhagyott posztok feltöltése, az `fb_id` visszaírása;
  - `allapot.js`: mi van beütemezve a Facebookon, és egyezik-e a mappával;
  - `statisztika.js <hónap>`: havi összesítő.
- A token a tárolón kívül van (`Documents\facebook_diakzona.txt`), a scriptek onnan olvassák.
- **Csoportokba** (matektanár-csoportok, szülői csoportok) az API nem tud posztolni. Ezt a tanár csinálja kézzel, a legjobb posztok megosztásával; ez a legerősebb ingyenes terjesztés.
- **Később:** Instagram (ugyanazok a Reelek API-n, ha az oldalhoz Instagram-fiókot kötünk), YouTube Shorts, TikTok.

## Mennyi munka?
| | Claude | Tanár |
|---|---|---|
| induló fejlesztés (sablonok, scriptek, álló mód, felvételmotor) | kb. 3–5 munkamenet | engedélyek, demo fiók, jóváhagyás |
| havonta | kb. 40 poszt elkészítése, ütemezés, statisztika | 1 óra jóváhagyás + 1–2 óra felvétel + kommentek |
