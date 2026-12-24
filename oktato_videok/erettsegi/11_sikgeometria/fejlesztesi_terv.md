# Érettségi felkészítő – 11. Síkgeometria: fejlesztési terv

Állapot: **mind a 28 videó forgatókönyve és csúszkás előnézete kész** (2026-12-24, a diák állóképen átnézve; hang még nincs). Előkészítve 2026-12-23, a tanár kérésére külön jóváhagyás nélkül. Altémánként egy agent; a feladattáblázatokat az agentek töltik ki (`terv_resz.md`, befűzve a 9. pontba).

## 1. Videók
13 középszintű és 13 emelt szintű feladatsorból ennyiben szerepelt az altéma (2020–2026):

| Altéma | Közép | Emelt | Videók |
|---|---|---|---|
| 11.1 Alapfogalmak, szögek, ponthalmazok | 0 / 13 | 0 / 13 | tananyag, feladatmegoldás, emelt tananyag, emelt feladatmegoldás (gyakorló feladatokkal) |
| 11.2 Háromszögek, Pitagorasz-tétel | 8 / 13 | 9 / 13 | 4 videó |
| 11.3 Négyszögek és sokszögek | 10 / 13 | 7 / 13 | 4 videó |
| 11.4 Kör: Thalész-tétel, kerületi szög, körcikk | 4 / 13 | 6 / 13 | 4 videó |
| 11.5 Egybevágósági transzformációk, szimmetria | 1 / 13 | 0 / 13 | 4 videó (gyakorló feladatokkal) |
| 11.6 Hasonlóság, magasság- és befogótétel | 1 / 13 | 5 / 13 | 4 videó |
| 11.7 Síkidomok kerülete és területe | 8 / 13 | 10 / 13 | 4 videó |

**Összesen: 14 középszintű + 14 emelt szintű videó.** Kevés hivatalos feladatnál saját, érettségi szintű „Gyakorló feladat”. A trigonometriás (szinusz-, koszinusztétel) megoldások a 12. témakörbe tartoznak: ahol egy feladat ezt igényli, azt hagyd a 12-nek; itt Pitagorasz, hasonlóság, szögtételek, terület.

## 2. Közös felépítés és ábrák
- **Geometriai ábra minden feladatnál**, lépésenként épülve (saját svg az altéma mappájában `abrak11N.js`-ben vagy a content.js-ben: `A.svg`, `A.huz`, `A.tx`, `A.resz`): előbb az adott alakzat, aztán a segédvonal (szaggatott), a keresett mennyiség kiemelve (sárga/piros). A derékszög jele, az egyenlő szakaszok jelölése (kis vonások), a szögív.
- **Visszatérő elem: „ábra – adatok – összefüggés – számolás – válasz”**: minden geometriai megoldás így épül fel; az érettségin az ábra és a jelölés pontot ér.
- Kamerás bevezető fejtörővel; a válasz a lecke egyik diáján; mértékegység és kerekítés a válaszban.
- Ismétlés: a 2021. okt. 6. a) (egyiptomi területképlet, 6.4 E FM), a 2025. máj. 13. b) (téglalap, 6.3 FM), a 2024. máj. 14. c) (2015 átló, 6.3 FM), a 2021. okt. 6. (kőtömb, 4.2 FM), a 2024. okt. emelt 4. a) (120°-os háromszög, 6.3 E FM), a 2023. máj. 18. d) (telek, 6.2 FM), a 2022. máj. 15. c) (7.1 FM), a 2021. okt. 18. b) (képernyő, 7.1 FM), a 2022. okt. emelt 6. a) (legelő, 7.2 E FM), a 2021. okt. emelt 9. a) (gyertyák, 6.8 E FM) már szerepelt – grep, csak visszautalás.

## 3. Altémák
### 11.1 Alapfogalmak, szögek, ponthalmazok
- Fejtörő: hány fokos szöget zár be az óra két mutatója 3 óra 15 perckor? (7,5° – a kismutató is elmozdul negyed órányit)
- Tananyag: szögfajták, csúcsszögek, mellékszögek, egyállású és váltószögek (párhuzamos egyenesek és szelő – animált ábra), távolság (pont–egyenes), nevezetes ponthalmazok (kör, szakaszfelező merőleges, szögfelező, párhuzamos egyenespár) – mindegyik szerkesztés-szerű animációval.
- Emelt: ponthalmazok összetett feltételekkel (két ponttól egyenlő távolságra ÉS egyenestől adott távolságra), szerkesztési feladat elemzése, a megoldások száma.

### 11.2 Háromszögek, Pitagorasz-tétel
- Fejtörő: az egyiptomi kötélvetők 12 egyenlő részre osztott kötéllel derékszöget raktak ki. Hogyan? (3–4–5 oldalú háromszög; a Pitagorasz-tétel megfordítása)
- Tananyag: belső és külső szögek, háromszög-egyenlőtlenség, nevezetes vonalak és pontok (magasság, súlyvonal, oldalfelező merőleges, szögfelező), beírt és köré írt kör, Pitagorasz-tétel és megfordítása, egyenlő szárú és szabályos háromszög magassága.
- Emelt: nevezetes pontokra vonatkozó tételek bizonyítása, szögfelezőtétel, Pitagorasz-tétel bizonyítása (átdarabolással – szóbeli tétel), súlypont harmadoló tulajdonsága.

### 11.3 Négyszögek és sokszögek
- Fejtörő: miért hatszögletűek a méhsejtek? Melyik szabályos sokszöggel lehet hézag nélkül kirakni a síkot? (háromszög, négyzet, hatszög – a belső szög osztója a 360°-nak)
- Tananyag: speciális négyszögek (családfa-ábra: trapéz → paralelogramma → rombusz/téglalap → négyzet; deltoid), tulajdonságaik (átlók, szögek, szimmetria), sokszög belső szögeinek összege (háromszögekre bontással), átlók száma, szabályos sokszögek.
- Emelt: húrnégyszög és érintőnégyszög tétele, sokszögek bizonyítási feladatai, összetett szögszámítás.

### 11.4 Kör: Thalész-tétel, kerületi szög, körcikk
- Fejtörő: hogyan találod meg egy kör alakú asztallap középpontját, ha csak egy derékszögű vonalzód van? (a derékszög csúcsát a kerületre téve a két szár egy átmérő végpontjait metszi ki – Thalész; két átmérő metszéspontja a középpont)
- Tananyag: kör részei, érintő merőleges a sugárra, Thalész-tétel, középponti és kerületi szög, körív hossza, körcikk és körgyűrű területe (fokban és ívmértékben is).
- Emelt: kerületi és középponti szögek tétele bizonyítással (szóbeli), látószögkörív, érintőszakaszok, húr és érintő szöge.

### 11.5 Egybevágósági transzformációk, szimmetria
- Fejtörő: A falu és B tanya ugyanazon a folyóparton van. Hol vegyél vizet a folyóból, hogy A-ból a folyóhoz, onnan B-be a legrövidebb úton juss? (B tükörképét kell A-val összekötni – tengelyes tükrözés)
- Tananyag: tengelyes és középpontos tükrözés, eltolás, elforgatás (animált: az alakzat ténylegesen mozog – `mozgat`) és tulajdonságaik, szimmetrikus alakzatok, háromszögek egybevágóságának alapesetei.
- Emelt: transzformációk egymás után (két tükrözés = eltolás vagy forgatás), egybevágóság bizonyításokban.

### 11.6 Hasonlóság, magasság- és befogótétel
- Fejtörő: hogyan mérte meg Thalész a piramis magasságát csak egy bottal? (abban a pillanatban, amikor a bot árnyéka egyenlő a bot hosszával – hasonló háromszögek)
- Tananyag: középpontos hasonlóság, hasonló háromszögek alapesetei, párhuzamos szelők tétele, hasonló alakzatok kerületének és területének aránya (λ, λ² – a 7.1 E méretarányára visszautalva), magasságtétel, befogótétel.
- Emelt: hasonlósági transzformáció, szakasz adott arányú felosztása, a tételek bizonyítása, hasonlóság bizonyítási feladatokban.

### 11.7 Síkidomok kerülete és területe
- Fejtörő: ha egy kör alakú tó körül 1 méterrel kijjebb sétálsz, mennyivel hosszabb az utad? És ha az Egyenlítő körül feszítünk ki egy kötelet 1 méterrel a föld felett? (mindkettőnél 2π ≈ 6,28 m – nem függ a kör méretétől)
- Tananyag: háromszög (több képlettel: alap·magasság, Hérón csak említés), négyszögek, szabályos sokszögek, kör, körcikk, körgyűrű területe és kerülete; összetett síkidomok felbontással és kiegészítéssel (animáltan).
- Emelt: terület szélsőértéke, beírt/körülírt kör sugara és a terület (T = r·s), összetett feladatok több lépésben.

## 4. Mappák és nevek
```
oktato_videok/erettsegi/11_sikgeometria/
  01_alapfogalmak/  02_haromszogek/  03_negyszogek_sokszogek/  04_kor/  05_egybevagosag/  06_hasonlosag/  07_kerulet_terulet/
     (mindegyikben: tananyag/ feladatmegoldas/ emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_11_N_<nev>`, `…_feladatmegoldas`, `erettsegi_11_N_emelt_<nev>`, `…_feladatmegoldas` (nevek a mappanév szám nélkül). Kurzus: `'Érettségi · 11. Síkgeometria'`, emelt: `'Érettségi · Emelt szint · 11. Síkgeometria'`. Weboldal-kulcsok: `e-geometriai-alapfogalmak`, `e-haromszogek`, `e-negyszogek-sokszogek`, `e-kor`, `e-egybevagosag`, `e-hasonlosag`, `e-kerulet-terulet`.

## 7. Sorrend
1. ☑ Terv (2026-12-23). 2. ☑ 11.1–11.7 agentekkel (2026-12-24). 3. ☐ Hangfelvétel.

## 9. Feladattáblázatok (az agentek töltik ki)

### 11.1 Alapfogalmak, szögek, ponthalmazok

Saját ábrák: `01_alapfogalmak/abrak111.js`. Az elején egy általános geometriai eszközkészlet (`vaszon`: matematikai koordináták, y felfelé, az arányok az adatokból számolódnak; `sz` szakasz, `egy` egyenes a vászon széléig, `fel` félegyenes, `pont`, `iv`/`ivSzog` kitöltött szögív felirattal, `derek` magyar derékszögjel (negyedív + pont), `kor`, `korIv` körző-ív, `vonas` egyenlő szakaszok jele, `t` felirat, `lap` kitöltött sokszög, `kesz` kulcsolt részekkel) – a többi 11.x altéma is használhatja. Kész ábrák: `alapok`, `szogfajtak`, `metszo`, `ora` (óralap, kismutató egész órakor szaggatottan), `szelo` (e ∥ f, 8 szög, F-, Z-, C-alak), `tavolsag`, `korPar`, `felezo` és `szogfelezo` (szerkesztés körző-ívekkel), `oszlop`, `cikk`, `haromPar`, `merSzar`, `parTav`, `kut`, `csatorna`, `faluk`, `felezoBiz`, `szogfelezoBiz`, `szogPar`, `korTav`, `kincs`, `panelek` + `kincsDisz`, `egyenesKor`, `ketEgyenes`, `szerk`, `erintoKorok`, `felezoKor`, `pontEgyenes`, `szerkSc`, `szogParKor`, `negyzetTeglalap` (a kulcsok a függvények fölötti megjegyzésben).

**Tananyag** (`tananyag/`, 16 dia, kb. 13–14 perc)
Fejtörő: hány fokos a mutatók szöge 3 óra 15 perckor? → 7,5° (a kismutató 15 · 0,5°-ot továbbmegy; a 6. dián).
1. kamerás bevezető · 2. Hol jön elő az érettségin? (ábra – adatok – összefüggés – számolás – válasz; a szakszó leírása pontot ér) · 3. Pont, egyenes, félegyenes, szakasz (két egyenes helyzete, a síkban nincs kitérő) · 4. Szögfajták, pótszög és kiegészítő szög (x + (x − 24°) = 90° → 57°, 123°; 180° − 52°35′ = 127°25′) · 5. Mellékszögek és csúcsszögek ((3x + 15) + (2x − 10) = 180 → 120°, 60°; hajlásszög 60°) · 6. A fejtörő: 3 óra 15 perc (6°/perc, 0,5°/perc) · 7. Egyállású, váltó- és társszögek (F, Z, C alak animálva; 64° → 64° és 116°) · 8. Megfordítva: mikor párhuzamos? („csak két érték”, 68° + 114° = 182° → nem párhuzamos; párhuzamos és merőleges szárú szögek) · 9. Most te jössz! ((4x + 10) + (2x + 20) = 180 → 110°, 70°; 180 − x = 4(90 − x) → 60°) · 10. Pont és egyenes távolsága (merőleges a legrövidebb; e ∥ f, 12 cm, P 4 cm-re e-től → 8 vagy 16 cm) · 11. Kör és párhuzamos egyenespár (ponthalmaz két iránya, körlap, sáv, középvonal; „két párhuzamos, nem egy!”) · 12. A felezőmerőleges (szerkesztés; AB = 12, PA = PB = 10 → 8 cm) · 13. A szögfelező (szerkesztés; 68° → AOP∠ = 34°, OPT₁∠ = 56°) · 14. Most te jössz! (jelzőoszlop: O-tól 5 m, úttól 3 m → 4 pont, vetület 4 m) · 15. Tipikus hibák · 16. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 21 dia, kb. 13–14 perc)
Fejtörő: három falu, egy kút, mindhárom falutól egyenlő messze → pontosan egy hely, a köré írt kör középpontja (két felezőmerőleges metszéspontja); ha a falvak egy egyenesen vannak, nincs (a 7. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ két metsző egyenes két szögének összege 250°: a négy szög, a hajlásszög | 125°, 55°, 125°, 55°; hajlásszög 55° |
| 2 | Gyakorló | – | ⭐ a nagymutató elfordulása 1 óra 10 perc alatt; a mutatók szöge 8 óra 30 perckor | 420°; 75° |
| 3 | Gyakorló | – | ⭐⭐ cikk-cakk e ∥ f között: 35° és 50°, APB∠ (segédegyenes, váltószögek) | 85° |
| 4 | Gyakorló | – | ⭐⭐ háromszög két párhuzamos között: 52°, 67°; ACB∠ és a külső szög | 61°; 119° |
| 5 | Gyakorló | – | ⭐⭐ merőleges szárú szögek, a tompaszög = 3 · hegyes − 36° | 54° és 126° |
| 6 | Gyakorló | – | ⭐⭐ e ∥ f, 10 cm: e-től 3 és f-től 7; 2 és 5; 2 és 12 | egy egyenes a sávban; nincs; egy egyenes kívül, e-től 2 cm |
| 7 | Gyakorló | – | ⭐⭐ két falu 8 km-re, kút mindkettőtől 5 km-re | 2 hely, AB-től 3 km, egymástól 6 km |
| 8 | Gyakorló | – | ⭐⭐⭐ két csatorna 100 m, út 62°-ban; állomás mindkét csatornától egyenlő messze, A-tól 130 m | 62° és 118°; középvonal ∩ k(A; 130): 2 hely, 240 m |
| 🏠 | Gyakorló | – | egy szög 36°-kal kisebb a kiegészítő szögénél; a szög és a pótszöge | 72°; 18° |

**Emelt tananyag** (`emelt_tananyag/`, 16 dia, kb. 13 perc)
Fejtörő: a kincs a tölgytől és a fenyőtől egyenlő messze, az ösvénytől 3 lépésre → általában 2 hely (felezőmerőleges ∩ párhuzamos egyenespár), de AB ⊥ ösvény esetén 0 vagy végtelen sok (a 8–9. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? (bizonyítás, metszet, diszkusszió, szerkesztés) · 3. „Pontosan azok a pontok”: a két irány (ellenpéldák mindkét hiányra, kontrapozíció) · 4. A felezőmerőleges tétele két irányban (egybevágó háromszögek; félsík) · 5. A szögfelező tétele két irányban · 6. Két metsző egyenestől egyenlő távolságra: s₁ ∪ s₂, s₁ ⊥ s₂ (α = 50°: 25° + 65°) · 7. A ponthalmazok tára (+ körtől d-re: két koncentrikus kör) · 8. A fejtörő: a kincs (2 hely) · 9. A különleges esetek (2 / 0 / ∞) · 10. Egyenes és kör: 0, 1, 2 (AB = 10, d(O; f) = 6 = r → 1); két kör · 11. Most te jössz! (két egyenestől 3 cm: metszők → 4 pont a szögfelezőkön; párhuzamosak 6 cm → végtelen sok; 8 cm → nincs) · 12. A szerkesztési feladat négy lépése · 13. Háromszög c = 6, m_c = 4, a = 5 adatokból (párhuzamos egyenespár ∩ k(B; 5): 4 pont) · 14. Bizonyítás és diszkusszió (2 nem egybevágó: AC = √97 ≈ 9,85 cm vagy 5 cm; a = m_c: 1; a < m_c: 0) · 15. Tipikus hibák · 16. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 19 dia, kb. 14 perc)
Fejtörő: van-e pont, amely egy négyzet mind a négy oldalegyenesétől egyenlő messze van? És egy nem négyzet téglalapnál? → négyzet: 1 (a középpont), téglalap: nincs (a 3. feladat után).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ merőleges szárú szögek, az egyik a másik háromszorosa (mindkét eset) | 45° és 135° (az egyenlő eset kizárva) |
| 2 | Gyakorló | – | ⭐⭐ 2 óra után mikor merőlegesek először a mutatók? | t = 300/11 perc: 2 óra 27 perc 16 mp |
| 3 | Gyakorló | – | ⭐⭐ 60°-ban metsző egyenesek, mindkettőt érintő 3 cm sugarú körök | 4 kör; középpont O-tól 6 cm (2) és 2√3 ≈ 3,46 cm (2) |
| 4 | Gyakorló | – | ⭐⭐ AB = 12, d(O; f) = 5: PA = PB és OP = r, r függvényében; r = 13 | 0 / 1 / 2 (határ: 5); P₁P₂ = 24 cm |
| 5 | Gyakorló | – | ⭐⭐⭐ A 4 cm-re e-től: PA = d(P; e) = r, r függvényében; r = 5 | r < 2: 0, r = 2: 1, r > 2: 2; 4√6 ≈ 9,80 cm |
| 6 | Gyakorló | – | ⭐⭐⭐ szerkesztés: c = 8, s_c = 5, m_c = 4 (ponthalmazok, megoldásszám, oldalak, diszkusszió) | k(F; 5) ∩ egyenespár: 4 pont, 1 háromszög; √17 ≈ 4,12 cm, √65 ≈ 8,06 cm; s_c ≥ m_c: 1, különben 0 |
| 7 | Gyakorló | – | ⭐⭐⭐ 60°, OA = 12: H = s₁ ∪ s₂; d(A; s₁), d(A; s₂); P ∈ H, AP = r, r függvényében | 6 cm, 6√3 ≈ 10,39 cm; 0, 1, 2, 3, 4, 3 (r = 12: O közös), 4 |
| 🏠 | Gyakorló | – | két párhuzamos 6 cm-re, A az egyiktől 2 cm-re: mindkettőt érintő, A-n átmenő körök | 2 kör, a középpontok távolsága 4√2 ≈ 5,66 cm |

Csak visszautalás: nincs (az altémához tartozó hivatalos feladat nem volt). A 4. feladatban (közép) a háromszög szögösszeg-tételére a 11.2-re, a merőleges szárú szögeknél a négyszög szögösszegére (11.3), a szögfelező tétel bizonyításánál az egybevágósági alapesetre (11.5) utalunk.
Más témakörnek hagyva: nincs.
Fel nem használt hivatalos feladat további gyakorlásra: nincs. A 2020–2026-os feladatlapokon (közép és emelt) nincs önálló szög-, óramutató- vagy ponthalmaz-feladat; a „ponthalmaz”, „szögfelező”, „felezőmerőleges”, „párhuzamos egyenes”, „mutató” szavakra keresve csak a 2021. okt. közép 3. (a háromszög oldalfelező ponton átmenő nevezetes vonalai) jött elő, az a 11.2-é.

#### Megjegyzések
- Mind a négy videó feladatai saját gyakorló feladatok (forrás és pont nélkül). Néhány a skillup-academy kidolgozott példáiból való (a közép 4., 5., 8. és az emelt 4., 7.; ott „Érettségi I./II. rész” címmel szerepelnek, de nem hivatalos OH-feladatok, ezért itt sincs pontszámuk).
- Az emelt 7. feladat (a forrásban 16 pontos példa) trigonometria nélkül, a 30°–60°–90°-os háromszöggel (szabályos háromszög fele) és Pitagorasz-tétellel számol; ugyanígy az emelt 3. feladat.
- Az ábrák kirajzolását nem tudtam képként ellenőrizni (preview/kockák tilos), ezért egy szkripttel néztem meg, hogy a feliratok a vásznon belül vannak-e és nem fedik-e egymást, és hogy minden `cs(…)` kulcs létezik-e. Az első preview-nál érdemes ránézni a sűrűbb ábrákra: `szelo` (8 szögív), `szogfelezo` (szerkesztés + félszögek), `csatorna` (a kör csak a csatornák sávjában látszik), `szogParKor`.
- A tananyag beszédszövege a 120 szó/perc becsléssel kb. 14,6 perc – ha hosszú, a 8. dia (megfordítás, párhuzamos/merőleges szárú szögek) rövidíthető.

### 11.2 Háromszögek, Pitagorasz-tétel

Saját ábrák: `02_haromszogek/abrak112.js`: `rajz` (arányhelyes síkgeometriai ábra koordinátákból), `atdarabolas` (a Pitagorasz-tétel mozgó átdarabolásos bizonyítása), `ronkok` (farönkök a raktérben), segédek: `talp`, `metsz`, `sulypont`, `koreirt`, `beirt`, `magassagpont`.

#### Tananyag (`tananyag/`, 17 dia, kb. 14–15 perc)
Fejtörő: az egyiptomi kötélvetők derékszöge 12 részre osztott kötéllel → 3–4–5 (a 11. dián).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Jelölések, belső szögek összege · 4. Külső szögek · 5. Háromszög-egyenlőtlenség · 6. Magasság, magasságpont · 7. Súlyvonal, súlypont, középvonal · 8. Oldalfelező merőlegesek, köré írt kör · 9. Szögfelezők, beírt kör · 10. Most te jössz! 1. · 11. A fejtörő: a kötélvetők · 12. Átfogó vagy befogó? (megfordítás) · 13. Egyenlő szárú és szabályos háromszög magassága · 14. A két nevezetes derékszögű háromszög · 15. Most te jössz! 2. · 16. Tipikus hibák · 17. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 22 dia, kb. 13 perc)
Fejtörő: 10 láb magas bambusz eltörik, a csúcsa 3 lábra ér földet → 4,55 láb magasan (a 21. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. máj. I. 2. | 2 | befogó 24, átfogó 25 | 7 cm |
| 2 | 2026. máj. I. 3. | 2 | átfogó 50, befogó 14 | 48 cm |
| 3 | 2023. okt. I. 3. | 4-ből 2 | befogók 10 és 24: az átfogó (a szög a 12.1-ben) | 26 cm |
| 4 | 2021. okt. I. 3. | 3 | mely nevezetes vonalak mennek át mindig oldalfelező ponton? | B, C, E |
| 5 | 2024. okt. I. 7. | 3 | befogók 5 és 6: az 5-höz tartozó súlyvonal | 6,5 cm |
| 6 | 2020. okt. II. 14. a) | 5 | BC = 40, AB = 41: terület dm²-ben | 1,8 dm² |
| 7 | 2020. máj. II. 18. a) | 2 | ötszög alapú burkolókő: derékszög igazolása | 90° |
| 8 | 2023. máj. II. 14. a) | 5 | rombusz a 12 × 6-os téglalapban | 7,5 cm |
| 9 | 2023. máj. II. 17. b) | 3 | húrtrapéz (24, 12, 12, 12) átlója | √432 ≈ 20,8 cm |
| 🏠 | Gyakorló | – | 5 m-es létra, 1,4 m, majd 3 m a faltól | 4,8 m; 0,8 m-rel csúszik lejjebb |

#### Emelt tananyag (`emelt_tananyag/`, 18 dia, kb. 15 perc)
Fejtörő: hova tedd a ceruzát a kartonháromszög alá? → a súlypontba (a 9. dián).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3–4. A Pitagorasz-tétel bizonyítása átdarabolással (két elrendezés) · 5. A megfordítása · 6. Oldalfelező merőlegesek · 7. Belső szögfelezők, T = r·s · 8. Súlyvonalak, 2 : 1 · 9. A fejtörő · 10. Magasságvonalak · 11. Szögfelezőtétel és bizonyítása · 12. Alkalmazás (10, 14, 12 → 5 és 7) · 13. Magasság az oldalakból (13, 14, 15) · 14. A súlyvonal hossza · 15. 2R + 2r = a + b · 16. Most te jössz! · 17. Tipikus hibák a bizonyításokban · 18. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 19 dia, kb. 13–14 perc)
Fejtörő: szabályos háromszög alakú teremben a faltávolságok összege állandó (Viviani) → a magasság, 10 m-es oldalnál 5√3 ≈ 8,66 m (a 17. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. okt. emelt 4. c) | 4 | a, a + 4, a + 8 oldalú háromszög: K > 24 | a > 4 |
| 2 | 2024. máj. emelt 4. b) | 6 | négyzet átlója 4 : 5 : 3 arányban | FP = 4√5, QF = 6√10 |
| 3 | Gyakorló | – | befogók 6 és 8, szögfelező az A-ból | CD = 3, AD = 3√5 ≈ 6,71 cm |
| 4 | 2021. okt. emelt 8. c) | 6 | a 10 élű kocka ABG háromszögének beírt köre | r = 5(1 + √2 − √3) ≈ 3,41 |
| 5 | 2021. máj. emelt 9. a) | 8 | farönkök a raktérben | 9 sor, 86 rönk |
| 6 | Gyakorló | – | merőleges súlyvonalak | a² + b² = 5c² |
| 🏠 | Gyakorló | – | 5, 5, 6 oldalú háromszög beírt és köré írt köre | r = 1,5 cm; R = 3,125 cm |

Összesen 24 pont.

Csak visszautalás: 2024. okt. emelt 4. a) – 6.3 E; 2026. okt. emelt 8. b) – 9.2 E.
Más témakörnek hagyva: 2023. okt. I. 3. szög része, 2025. máj. emelt 3. b) (koszinusztétel), 2023. okt. emelt 2. a) (cos 42°) – 12.; 2021. máj. emelt 9. b) – 14.

### 11.3 Négyszögek és sokszögek

Saját ábrák: `03_negyszogek_sokszogek/abrak113.js` – `rajz` (általános síkgeometriai ábra a megadott koordinátákból, helyes arányokkal: kitöltött sokszög, szakasz – rejtve a ceruza húzza –, szögív felirattal (`rr`, `cd`, `nagy`: homorú oldal), derékszögjel negyedkörívvel és ponttal, egyenlő szakaszok vonásai, felirat a szakasz közepén, kör (`sug`), pont névvel; minden elem kulcsolható és rejthető), `csaladfa` (a speciális négyszögek családfája ikonokkal, élenként felfedhető), `parketta` (szabályos 3-, 4-, 6- és 5-szögek egy csúcs körül, a 36°-os hézaggal), `illeszt` (két hasábnál a megjelenített méret a dobozba), koordináta-segédek: `polar`, `szabalyos`, `nevez`, `erintoNegyszog` (beírt körből), `metsz`, `oszt`. A Venn-diagram a közös `engine/halmazabra.js` `harom`-jával.

**Tananyag** (`tananyag/`, 16 dia, kb. 12–13 perc)
Fejtörő: miért hatszögletű a méhsejt, melyik szabályos sokszög parkettáz? (háromszög, négyzet, hatszög – a belső szög a 360° osztója; ötszögnél 3 · 108° = 324°, 36° hézag; a 13. dián, animált ábrával).
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. A speciális négyszögek családfája (animált: négyszög → trapéz, deltoid → húrtrapéz, paralelogramma → téglalap, rombusz → négyzet; „felfelé mindig igaz”) · 4. Trapéz és húrtrapéz (20, 8, 10: k = 14, levágott darab 6, m = 8, T = 112 cm²) · 5. Paralelogramma és téglalap (feleződő átlók; 72° és 108°; 8 × 15-ös téglalap átlója 17, R = 8,5) · 6. Deltoid, rombusz, négyzet (merőleges átlók, T = ef/2; e = 16, f = 12: a = 10, T = 96, m = 9,6) · 7. Döntsd el! Az átlók elárulják (2 igaz, 2 hamis ítéletes sor; felezik/egyenlők/merőlegesek) · 8. Most te jössz! (húrtrapéz 14, 6, 5: m = 3, T = 30; rombusz a = 13, e = 24: f = 10, T = 120) · 9. A belső szögek összege (hatszög felbontása 4 háromszögre; 1620° → n = 11) · 10. A külső szögek összege mindig 360° (ötszög meghosszabbított oldalakkal, „körbesétálás”) · 11. Hány átlója van? (n − 3, n(n − 3)/2; 54 átló → n = 12; visszautalás a 2.3-ra és a 6.3 FM 2015 átlós feladatára) · 12. Szabályos sokszögek (külső szög 360°/n; 140° → 9 oldal, 27 átló; hatszög = 6 szabályos háromszög, R = a) · 13. A fejtörő: a méhsejt · 14. Tipikus hibák (5) · 15. Most te jössz! (156° → 15 oldal, 90 átló, 2340°) · 16. Összefoglalás

**Feladatmegoldás** (`feladatmegoldas/`, 18 dia, kb. 13 perc)
Fejtörő: 10 barát egy kerek asztalnál, mindenki koccint mindenkivel a két szomszédját kivéve – hány koccintás? (35 = a tízszög átlóinak száma; a 3. dián, az 1. feladat után, ábrával).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. okt. I. 2. | 2 | ⭐ 13 oldalú szabályos sokszög átlói | 65 |
| 2 | 2021. máj. I. 9. | 2 | ⭐ szabályos sokszög egy csúcsból húzott két átlóval háromszögre, négyszögre, ötszögre bontva | nyolcszög |
| 3 | 2024. máj. II. 14. a) | 3 | ⭐ szabályos tízszög belső szöge 144° (három úton) | 1440° : 10 = 144° |
| 4 | 2023. máj. II. 17. a) | 3 | ⭐⭐ trapéz AB = 24, a többi oldal 12: az A-nál 60° | fél szabályos háromszög (6 és 18 cm); 2. út: paralelogramma + szabályos háromszög |
| 5 | 2023. okt. II. 15. a) | 7 | ⭐⭐ négyszögek (N, T, R, P) a Venn-diagramon (átlói egyenlők / merőlegesek / felezik egymást) | N: mindhárom; T: egyenlő ∩ felezik; R: merőleges ∩ felezik; P: csak felezik |
| 6 | Gyakorló | – | ⭐⭐ deltoid AB = AD = 13, CB = CD = 20, BD = 24: AC, K, T | AC = 21 cm, K = 66 cm, T = 252 cm² |
| 7 | Gyakorló | – | ⭐⭐⭐ húrtrapéz alakú virágágyás 26, 10, 17: kerület, terület, átló | 70 m, 270 m², ≈ 23,4 m |
| 8 | Gyakorló | – | ⭐⭐⭐ szabályos hatszög a = 8: belső szög, AC átló, az ACDF téglalap területaránya | 120°; 8√3 ≈ 13,9 cm; 2/3 ≈ 66,7% |
| 🏠 | Gyakorló | – | konvex sokszög, háromszor annyi átlóval, mint oldallal | 9 oldal |

Összesen 17 pont.

Csak visszautalás (a 16. dián): 2024. okt. 6. (nyolcszög átlói – 2.3), 2024. máj. 14. c) (2015 átló – 6.3 FM), 2026. okt. 9. és 2025. máj. 14. c) (négyszögekről szóló állítások – 1.3 FM), 2021. máj. 4. (négyszög szögei adott arányban – 7.1 FM); a 11.2-é: 2020. máj. 18. a), 2023. máj. 14. a), 2023. máj. 17. b); a 11.7-é: 2022. okt. 14. c).

**Emelt tananyag** (`emelt_tananyag/`, 17 dia, kb. 12–13 perc)
Fejtörő: mennyi egy (akármilyen ferde) ötágú csillag öt csúcsszögének összege? (180°; a 14. dián: a CEX és a DBY háromszög külső szöge, majd az AXY háromszög; szabályosnál 5 · 36°).
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. A húrnégyszögek tétele (ábra a köré írt körrel; 74°, 105°, 106° → 75°) · 4. Bizonyítás: középponti szögek 2α + 2γ = 360° (homorú középponti szög is) · 5. A megfordítás indirekt (C a körön belül: C′, külső szög, ellentmondás; kívül: ugyanígy) · 6. Számolás: α : β : γ = 2 : 5 : 7 → 40°, 100°, 140°, 80° (csapda: a 360° szétosztása) · 7. Az érintőnégyszögek tétele (érintőszakaszok x, y, z, w színezve; a megfordítás vázlata) · 8. T = r · s (9, 12, 15, r = 4: d = 12, T = 96 cm²; kettős területszámítás) · 9. Melyik mindig húr- vagy érintőnégyszög? (4 ítéletes sor; bicentrikus) · 10. Az érintő húrtrapéz (18, 8: b = 13, m = 12, r = 6, T = 156 cm²; b = (a + c)/2, m = √(ac)) · 11. Most te jössz! (5, 8, 11 → 8; 64°, 117° → 116°, 63°; érintő húrtrapéz 25, 4: b = 14,5, m = 10, T = 145) · 12. Négyszög a szabályos 12-szög csúcsaiból (A₁A₃A₇A₁₀: 105°, 90°, 75°, 90° kerületi szögekkel) · 13. Bizonyítás: konvex sokszögnek legfeljebb 3 hegyesszöge van (külső szögek) · 14. A fejtörő: az ötágú csillag · 15. Tipikus hibák (5) · 16. Most te jössz! (szabályos tízszög A₁A₄A₈: 72°, 54°, 54°; konvex hatszögnek nem lehet 4 hegyesszöge) · 17. Összefoglalás

**Emelt feladatmegoldás** (`emelt_feladatmegoldas/`, 21 dia, kb. 14 perc)
Fejtörő: egy tetszőleges négyszög oldalfelező pontjai milyen négyszöget alkotnak? (mindig paralelogrammát – Varignon; a 18. dián, középvonalakkal bizonyítva).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2023. máj. emelt I. 3. a) | 4 | ⭐ trapéz alakú kert, AB = 36, CD = 8, az alapokra merőleges AC = 11: kerület, terület | K ≈ 95,2 m, T = 242 m² |
| 2 | 2023. okt. emelt II. 5. a) | 4 | ⭐⭐ ötszög: AB = AE = 20, BCDE húrtrapéz 40°-kal, A és EB távolsága 10: a szögek | 120°, 70°, 140°, 140°, 70° |
| 3 | Gyakorló | – | ⭐⭐ húrnégyszög, α = 70°, β = 100°, az AC felezi α-t: γ, δ; BC = CD; az átlók szöge | 110°, 80°; kerületi szögekkel; 80° |
| 4 | Gyakorló | – | ⭐⭐ derékszögű deltoid 15, 20: húrnégyszög, R, BD, r | R = 12,5 cm (Thalész), BD = 24 cm, r = 60/7 ≈ 8,57 cm |
| 5 | 2026. okt. emelt I. 3. b) | 7 | ⭐⭐⭐ szimmetrikus trapéz (kilátó), alapjai 3 és 2,5 m, az átlók szöge 120°: átló, terület | átló = 5,5/√3 ≈ 3,18 m, T ≈ 4,37 m² (fél szabályos háromszöggel, szögfüggvény nélkül) |
| 6 | 2026. máj. emelt I. 4. c), d) | 7 | ⭐⭐⭐ bicentrikus négyszög: T = √(abcd) igazolása; EF = 21, FG = 56, GH = 42 | HE = 7 cm, T = 588 cm² |
| 7 | Gyakorló | – | ⭐⭐⭐ érintő húrtrapéz 32 és 18: szár, magasság, r, T; a köré írt kör sugara | 25; 24; 12; 600 cm²; R ≈ 18,05 cm (y = 401/48) |
| 🏠 | Gyakorló | – | szabályos nyolcszög A₁A₄A₆ háromszögének szögei | 45°, 67,5°, 67,5° |

Összesen 22 pont.

Csak visszautalás: 2025. máj. emelt 3. a) (négyszög szögei rekurzív sorozattal) – 9.1 E FM. A felhasznált feladatok más részei: 2023. máj. emelt 3. c) (párhuzamos szelők) – 11.6, 2023. okt. emelt 5. b) (az ötszög területe) – 11.7.

Más témakörnek hagyva (12. Trigonometria – a lényegük szinusz-, koszinusztétel vagy szögfüggvény): 2021. máj. 14. a) (derékszögű trapéz 110°-kal), 2023. máj. 14. b) (a rombusz szögei: sin α = 6/7,5), 2023. okt. 14. b) (paralelogramma koszinusz- és szinusztétellel), 2020. máj. emelt 7. a) (húrnégyszög oldala és területe – a húrnégyszög-szögszámítás része a tananyag 3–6. diájához kapcsolódik), 2021. máj. emelt 2. a), 2026. máj. emelt 4. a), b) (koszinusztétel, a konkáv négyszög területe 120°-os szög szinuszával).

Fel nem használt hivatalos feladat további gyakorlásra (a feladatmegoldó 16. diáján): 2022. okt. 6. (konvex nyolcszög átlói: 20), 2026. máj. 4. (konvex 11-szög átlói: 44).

#### Megjegyzések
- A 2026. máj. emelt 4. feladat txt-jéből hiányzik a gyökjel: a képlet a pdf szerint T = √((s − a)(s − b)(s − c)(s − d)), illetve T = √(abcd); a kártyán így szerepel.
- A 2023. okt. 15. a) kártyán a Venn-diagram három halmazának nevét (az OH-lap ábrájáról) zárójelben a szövegbe írtam, mert az ábra a megoldó diákon jelenik meg.
- A 2026. okt. emelt 3. b) megoldása a javítási útmutató „fél szabályos háromszög” változata (szögfüggvény nélkül), ezért maradhatott itt; az ellenőrző sor említi az átlós területképletet (e · f · sin 120° / 2).
- A 2023. máj. 14. feladat a) része a 11.2-é, a b) trigonometria, a c) (területarány) a 11.7-nek való – ezért ebből a feladatból semmi nem került ide.
- A kártyás diákon az ábra kisebb (legfeljebb 330 px magas), hogy a kártya és a szünetjel mellett elférjen; a megoldó diákon ugyanez az ábra nagyban.
- Az ábrák helyességét koordinátákból számoltam (pl. az ötszögnél x = 20√3 / (1 + 2 cos 40°) ≈ 13,68; a bicentrikus négyszögnél cos F = 0,6), a feliratok átfedését szkripttel ellenőriztem; böngészőben nem néztem meg őket.

### 11.4 Kör: Thalész-tétel, kerületi szög, körcikk

Saját ábrák: `04_kor/abrak114.js`: `rajz` (általános, arányhelyes síkgeometriai svg matematikai koordinátákból: kör, szakasz/egyenes meghosszabbítással, pont névvel, szögív, derékszögjel, körív, körcikk, körszelet, körgyűrű(cikk), sokszög, felirat, egyenlő szakaszok vonásai, nyíl; kulcsonként lépésenként megjeleníthető), `racs` (koordináta-rendszer halvány ráccsal a koordinátás feladatokhoz), segédek: `polar`, `ang`, `kozep`, `tav`. Minden ábra a content.js-ben, a megadott adatokból számolt koordinátákkal.

#### Tananyag (`tananyag/`, 17 dia, kb. 13–14 perc)
Fejtörő: kör alakú asztallap középpontja derékszögű vonalzóval (a derékszög csúcsa a kerületen → a szárak egy átmérő végpontjait metszik ki, Thalész megfordítása; két átmérő metszéspontja a középpont – a 7. dián, animált ábrával).
1. kamerás bevezető · 2. Hol jön elő az érettségin? (4/13 közép, 6/13 emelt; köré írt kör – 2020. okt., 2021. máj., 2026. okt.; körszelet – 2026. máj.; a szelő- és érintőszakaszok tétele 2024 óta nem követelmény) · 3. A kör részei (sugár, húr, átmérő, szelő, érintő ⊥ sugár; egyenes és kör helyzete) · 4. Érintőszakasz külső pontból (r = 5, OP = 13 → 12; PT₁ = PT₂; ∠T₁PT₂ + ∠T₁OT₂ = 180°) · 5. Húr távolsága (r = 13, húr 24 → 5; m² + (h/2)² = r²) · 6. Thalész-tétel (több C pont, bizonyítás két egyenlő szárú háromszöggel) · 7. A fejtörő · 8. Derékszögű háromszög köré írt köre (6, 8 → R = 5, s_c = c/2; koordinátás előkészítés) · 9. Középponti és kerületi szög (116° → 58°, egyenlő kerületi szögek, Thalész mint speciális eset) · 10. A húr két oldalán (112° → 56° és 124°, húrnégyszög) · 11. Most te jössz! – 1. (∠CAB = 34° → 56°; r = 8,5, AC = 8 → BC = 15, T = 60 cm²) · 12. Körív, körcikk (r = 8, 72°: i = 3,2π ≈ 10,05 cm, T = 12,8π ≈ 40,21 cm², T = r·i/2, K = i + 2r ≈ 26,05 cm) · 13. Visszafelé és radián (r = 9, T = 27π → 120°, i = 6π ≈ 18,85, K ≈ 36,85; i = rα, T = r²α/2) · 14. Körgyűrű és körszelet (5, 3 → 16π ≈ 50,27, a π(R − r)² csapda; negyedkör r = 6: 9π − 18 ≈ 10,27) · 15. Tipikus hibák (5) · 16. Most te jössz! – 2. (gyűrű 10, 6 → 64π ≈ 201,06 cm²; r = 12, 60°: 4π ≈ 12,57 cm, 24π ≈ 75,40 cm², K ≈ 36,57 cm) · 17. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 22 dia, kb. 15 perc)
Fejtörő: egy 70 cm átmérőjű kerék hányat fordul 1 km-en? (100 000 / 70π ≈ 454,7 → kb. 455; a 6. dián, a 2. feladat után.)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ ∠ACB = 38°, O a háromszögben: ∠AOB, az OAB szögei | 76°; 76°, 52°, 52° |
| 2 | Gyakorló | – | ⭐ 32 cm átmérőjű pizza 8 szeletre: egy szelet területe, kerülete | 32π ≈ 100,53 cm²; 4π + 32 ≈ 44,57 cm |
| 3 | 2020. okt. 14. c) | 4 | ⭐ derékszögű háromszög (BC = 40, AB = 41) köré írt körének kerülete | 41π ≈ 129 cm |
| 4 | Gyakorló | – | ⭐⭐ ablaktörlő: 60 cm-es kar, a külső 45 cm a lapát, 120° | 1125π ≈ 3534 cm² (≈ 0,35 m²) |
| 5 | 2021. máj. 18. d) | 5 | ⭐⭐ K(−1; 5), L(1; 1), M(5; 3): a körülírt kör egyenlete (a c) derékszöge Pitagorasz megfordításával ellenőrizve) | (x − 2)² + (y − 4)² = 10 |
| 6 | 2026. okt. 16. c) | 6 | ⭐⭐ A(8; 0), B(0; 6), O: a köré írt kör egyenlete | (x − 4)² + (y − 3)² = 25 |
| 7 | Gyakorló | – | ⭐⭐ r = 10, OP = 26: érintőszakasz, a T₁T₂ húr (terület kétféleképpen) | 24 cm; 240/13 · 2 ≈ 18,46 cm |
| 8 | 2026. máj. 16. d) | 7 | ⭐⭐⭐ világítótorony 3 km-re a parttól, 30 km-es fény: a tengeri terület (körszelet) | cos α = 0,1, 2α ≈ 168,5°, 1323,4 − 89,5 ≈ 1234 km² (útmutató: 1233,7) |
| 🏠 | Gyakorló | – | befogók 5 és 12: köré írt kör területe, az átfogóhoz tartozó súlyvonal | 42,25π ≈ 132,73 cm²; 6,5 cm |

Összesen 22 pont.

Csak visszautalás: 2020. okt. 14. a) – 11.2 (AC = 9 cm, a 3. feladatnál csak említve).

#### Emelt tananyag (`emelt_tananyag/`, 17 dia, kb. 13–14 perc)
Fejtörő: a kapitány két világítótornyot 60°-os szögben lát – hol lehet a hajó? (egy körív mentén: a 60°-os látószögköríven; két méréssel két ív, a metszéspont a hely – a 11. dián.)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? (a középszint képletei; 6/13 feladatsor; szóbeli tétel; a szelő- és érintőszakaszok tétele nem követelmény) · 3. Bizonyítás, 1. eset (O a száron, külső szög) · 4. 2. eset (O belül, CD átmérő, összeg) · 5. 3. eset (O kívül, különbség; homorú középponti szög) · 6. A húrnégyszög szemközti szögei (2α + 2γ = 360°; visszautalás 11.3 E) · 7. Érintőszárú kerületi szög (tétel, bizonyítás 90° − 48° = 42° → 96°) · 8. Példa: ∠(e, AB) = 48°, ∠(e, AC) = 67° → 65°, 67°, 48° · 9. Látószögkörív (két ív A és B nélkül; belül nagyobb, kívül kisebb szög) · 10. Szerkesztés 4 lépésben (animált) · 11. A fejtörő · 12. A sugár (AB = 12, 60°: R = 4√3 ≈ 6,93, távolság 2√3 ≈ 3,46; 90°: Thalész, 30°: R = AB; R = AB/(2 sin α) csak említve) · 13. Két kör helyzete, közös külső érintő (R = 9, r = 4 → 12; t = 2√(Rr)) · 14. Körszelet radiánban (r = 10, húr 10√2 → 90°: 25π − 50 ≈ 28,54 és 75π + 50 ≈ 285,62 cm²) · 15. Most te jössz! (65° → 130°; AB = 8, 30° → R = 8; R = 8, r = 2 → 8) · 16. Tipikus hibák (5) · 17. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 19 dia, kb. 15 perc)
Fejtörő: a focista a gólvonalra merőleges egyenesen fut, amely a kapufáktól 9 és 16 m-re metszi a gólvonalat – hol látja a kaput a legnagyobb szögben? (A kapufákon átmenő, a futás vonalát érintő kör érintési pontjában: √(12,5² − 3,5²) = 12 m = √(9 · 16), ≈ 16,3°; 21 m-nél csak 14,1° – a 12. dián, az 5. feladat után.)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2026. máj. emelt 8. a) | 3 | ⭐ szerencsekerék: 1 m külső átmérő, 20 cm széles gyűrű, 36°-os körgyűrűcikk | 160π ≈ 503 cm² |
| 2 | Gyakorló | – | ⭐⭐ α = 50°, β = 70°: ∠AOB, ∠BOC, ∠COA; az A-beli érintő és AB szöge | 120°, 100°, 140°; 60° |
| 3 | 2022. okt. emelt 1. c) | 6 | ⭐⭐ a CP egyenes (C(−6; −2), P(−3; 2)) és a tengelyek derékszögű háromszögének köré írt köre | 4x − 3y = −18, (−4,5; 0), (0; 6), R = 3,75 |
| 4 | Gyakorló | – | ⭐⭐ bizonyítás: AB átmérő, a C-beli érintőre bocsátott merőlegesek: AP + BQ = AB | OC a trapéz középvonala (ellenőrzés: 7,5 + 2,5 = 10) |
| 5 | Gyakorló | – | ⭐⭐ háromszög szerkesztése: c = 6, γ = 60°, m_c = 4; hány megoldás, max. m_c | 4 metszéspont, egybevágók → 1 megoldás; m_c ≤ 3√3 ≈ 5,2 cm |
| 6 | 2026. máj. emelt 9. a) | 8 | ⭐⭐⭐ akvárium: 80 × 30-as téglalap + körszelet (középpont az AB felezőpontja), 35 cm magas | r = 50, α ≈ 106,3°, 2319 − 1200 = 1119, alap 3519 cm², ≈ 123 l |
| 7 | Gyakorló | – | ⭐⭐⭐ R = 6, r = 2, kívülről érintkeznek: a közös külső érintőszakasz és a „hézag” területe | 4√3 ≈ 6,93 cm; 16√3 − 22π/3 ≈ 4,67 cm² |
| 🏠 | Gyakorló | – | r = 10, húr 10√3: a két körszelet | 100π/3 − 25√3 ≈ 61,42 cm²; ≈ 252,74 cm² |

Összesen 17 pont.

Csak visszautalás (a vizsgatipp-dián): 2021. máj. emelt 9. a) (farönkök – 11.2 E), 2022. máj. emelt 3. b) (öntözött körcikk), 2024. okt. emelt 6. a) (háromszög és körív), 2026. okt. emelt 5. a) (téglalap és körszelet) – 11.7 E.

Más témakörnek hagyva: 2020. okt. 14. b), 2026. máj. 16. c), 2026. okt. 16. a) – 12 (szögfüggvény); 2021. máj. 18. c), 2026. okt. 16. b), 2022. okt. emelt 1. a), b) – 13 (koordinátageometria: derékszög igazolása, egyenes, kör és érintő egyenlete); 2026. okt. 16. d) – 14 (forgástest); 2026. máj. emelt 8. b)–d) – valószínűség, várható érték.

Fel nem használt hivatalos feladat további gyakorlásra: 2026. máj. emelt 9. b) (8 p, minimális felszínű nyitott téglatest – a 10.3 E már felsorolja; az emelt vizsgatipp-dián is említve). Körös középszintű feladat ezen kívül nem volt 2020–2026 között (a többi „átmérő” a térgeometriai feladatokban szerepel – 14).

#### Megjegyzések
- 2026. máj. 16. d): a háromszöget ½ · alap · magasság-gal (59,7 · 3 / 2 ≈ 89,5 km²) számoljuk, így a végeredmény ≈ 1234 km²; az útmutató szinusszal és a 168,5°-ra kerekített szöggel 1233,7-et kap. A dián mindkettő szerepel. A cos α = 0,1 lépés szögfüggvényt kíván (12. témakör) – egy mondatban magyarázva, mert a feladat lényege a körszelet.
- 2021. máj. 18.: csak a d) a miénk, de a c) derékszögét (Pitagorasz megfordítása: 20 + 20 = 40) egy sorban ellenőrizzük, mert a d) erre épül; a kártyán a c) szövege is szerepel.
- 2026. máj. emelt 9. a): a feladat térfogatot kér, de a lényege tisztán síkidom (az alaplap területe), ezért itt maradt. A tg(α/2) = 40/30 lépés szögfüggvény.
- Az emelt FM 5. feladatában (szerkesztés) a „hány megoldás” kérdésnél az egybevágóság erejéig 1 megoldást mondunk (4 metszéspont, tükrös háromszögek). Ha a tanár a négy elhelyezést külön számolná, a dián javítható.
- A középszintű tananyagban a sugár/átmérő csapda, a π(R − r)² hiba és a körcikk kerületéből lehagyott 2r a weboldal „tipikus hibák” listájából való.
- Az ábrákat nem néztem meg böngészőben (a brief szerint), csak számítással ellenőriztem a koordinátákat és a feliratok helyét; a csúszkás előnézetben érdemes ránézni a sűrűbb ábrákra (tananyag 3. és 4. dia, emelt FM 12. dia).

A tanár döntése (2026-12-23): a két köregyenletes feladat (2021. máj. 18. d), 2026. okt. 16. c)) marad a 11.4 feladatmegoldójában.

---

### 11.5 Egybevágósági transzformációk, szimmetria

Saját ábrák: `05_egybevagosag/abrak115.js` (a `04_kor/abrak114.js` `rajz` függvényére épül): `mozgas` + `mozdul` (az alakzat ténylegesen végigmegy a mozgáson: átfordul a tengelyen, elfordul a középpont körül vagy elcsúszik, kb. 3 mp alatt, utána jelenik meg a kép), `U` (a négy mozgás pályája: tükrözés, forgatás, középpontos tükrözés, eltolás), `csucsok` (csúcsok nevekkel), `forgonyil` (körüljárás nyila), szaggatott szakasz, segédek: `tukor`, `forgat`, `kozepre`, `eltol`, `metsz`, `kepek`. Minden ábra a megadott adatokból számolt koordinátákkal készült.

#### Tananyag (`tananyag/`, 17 dia, kb. 11 perc)
Fejtörő: vödörrel a folyóhoz – A 3 km-re, B 5 km-re van a folyótól, a merőlegesek talppontjai között 6 km; melyik ponton át a legrövidebb az út? (B tükörképe a folyóra, AB′ = 10 km – a 10. dián.)
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Mi az egybevágósági transzformáció? (egy F alakzat átfordul, elfordul, elcsúszik; távolságtartó) · 4. Tengelyes tükrözés (felezőmerőleges, fixpontok, körüljárás) · 5. Tükrözés koordinátákkal · 6. Középpontos tükrözés · 7. Eltolás vektorral · 8. Elforgatás (±90° az origó körül) · 9. Most te jössz! – 1. (P(−1; 4) → (−1; −4), (1; −4), (2; 2), (−4; −1)) · 10. A fejtörő · 11. Szimmetrikus alakzatok · 12. Melyiknek hány tengelye van? · 13. Mikor egybevágó két háromszög? (a négy alapeset) · 14. Amikor három adat sem elég (10, 6, 30° → két háromszög) · 15. Most te jössz! – 2. (szabályos nyolcszög: 8 tengely, középpontosan is szimmetrikus; két háromszög egybevágósága) · 16. Tipikus hibák · 17. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 21 dia, kb. 13 perc)
Fejtörő: a tükörben az óra 8:20-at mutat – mennyi az idő? (3:40, a 6. dián.)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ P(−4; 1) képe: tükrözés az x tengelyre, az origóra; eltolás; −90°-os forgatás | (−4; −1), (4; −1), (2; 3), (1; 4) |
| 2 | Gyakorló | – | ⭐ szabályos kilencszög: legkisebb forgatási szög, tengelyek, középpontos szimmetria | 40°; 9; nem |
| 3 | Gyakorló | – | ⭐⭐ a tó szélessége két meghosszabbított szakasszal (CD = 68 m) | AB = 68 m, AB ∥ CD |
| 4 | Gyakorló | – | ⭐⭐ A(1; 1), B(5; 1), C(2; 4): tükrözés a BC felezőpontjára | A′(6; 4), paralelogramma, T = 12 |
| 5 | Gyakorló | – | ⭐⭐ biliárd: A(1; 4) → a fal (x tengely) → B(10; 2) | P(7; 0), √117 ≈ 10,82 |
| 6 | Gyakorló | – | ⭐⭐⭐ egyenlő szárú háromszög (AC = BC), CD = CE: AD = BE igazolása; ∠AMB, ha ∠ACB = 40°, ∠CAD = 25° | AD = BE, ∠AMB = 90° |
| 7 | Gyakorló | – | ⭐⭐ igaz–hamis állítások | I, H, I, H |
| 8 | Gyakorló | – | ⭐⭐⭐ papírhajtás (10 × 8-as lap): a hajtás mint tükrözés | BD′ = 6, DE = 5, AE = √125 ≈ 11,18 |
| 🏠 | Gyakorló | – | A(2; 5) → tükrözés K(3; 1)-re → eltolás (−4; 2)-vel | (0; −1), távolság √40 ≈ 6,32 |

Hivatalos pont: 0 (minden feladat saját).

Csak visszautalás: 2024. okt. 15. c), d) (2 + 3 pont) – a megoldása az 1.3 feladatmegoldójában van (8. feladat), itt rövid emlékeztető ábrával a 17. dián. 2026. okt. 9. (II. állítás, paralelogramma) – szintén 1.3.

#### Emelt tananyag (`emelt_tananyag/`, 17 dia, kb. 11 perc)
Fejtörő: két, derékszögben álló tükör a sarokban – miért nem fordítva látod az írást? (Két merőleges tengelyre tükrözés = 180°-os forgatás; a 8. dián.)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Megmarad vagy megfordul az irány? · 4. Két párhuzamos tengely (eltolás 2d-vel) · 5. Miért éppen 2d? · 6. Két metsző tengely (forgatás 2φ-vel) · 7. Miért éppen 2φ? · 8. A fejtörő · 9. Számoljunk koordinátákkal! ((−1; 2) → (3; 2) → (5; 2); (3; 1) → (3; −1) → (−1; 3)) · 10. Két középpontos tükrözés egymás után (eltolás 2·O₁O₂-vel) · 11. Hány tükrözés, mi lesz belőle? (legfeljebb 3) · 12. Bizonyítás egybevágó háromszögekkel (paralelogramma, AT = CS) · 13. 90°-os forgatás: két négyzet (EC = BG, EC ⊥ BG) · 14. 60°-os forgatás: két szabályos háromszög (AE = DC, 60°) · 15. Most te jössz! · 16. Tipikus hibák · 17. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 20 dia, kb. 12 perc)
Fejtörő: nagyapa ládája – a fát, ahonnan a lépéseket mérni kellene, kivágták; megtalálható-e a láda? (Igen, a helye nem függ a fától: két 90°-os forgatás; a 8. dián.)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ P(1; 2) két egymás utáni tengelyes tükrözése; a hiányzó tengely | (−7; 2), eltolás (−8; 0); (5; −4), középpontos M(3; −1); x = 8 |
| 2 | Gyakorló | – | ⭐⭐ 6 cm-es szabályos háromszög, AF = BD = CE = 2 | DEF szabályos, 2√3 ≈ 3,46 cm, területarány 1/3 |
| 3 | Gyakorló | – | ⭐⭐ hol épüljön a híd? (a folyóra merőleges híd, legrövidebb út) | 26 km, ≈ 13,7 km-re |
| 4 | Gyakorló | – | ⭐⭐ háromszög az oldalfelező pontokból: K(2; 1), L(5; 2), M(3; 4) | A(0; 3), B(4; −1), C(6; 5) |
| 5 | Gyakorló | – | ⭐⭐⭐ 30°-os szög, OP = 10: a PXY háromszög legkisebb kerülete | 10 cm |
| 6 | Gyakorló | – | ⭐⭐⭐ négyzet, ∠EAF = 45°: BE + DF = EF; a = 6, BE = 2 | DF = 3 cm, EF = 5 cm |
| 7 | Gyakorló | – | ⭐⭐⭐ szabályos háromszög, PA, PB, PC = 3, 4, 5 | ∠APB = 150°, √(25 + 12√3) ≈ 6,77 cm |
| 🏠 | Gyakorló | – | két kifelé rajzolt szabályos háromszög | CD = BE (60°-os forgatás A körül) |

Hivatalos pont: 0 (emelt szinten 2020–2026 között 0/13 feladatsorban volt ide tartozó feladat).

Más témakörnek hagyva: a 7. b) koszinusztételes megoldása – 12 (a videó Pitagorasz-tétellel számol, a 12.-re csak utal); eltolás és forgatás mélyebben vektorokkal – 13.

Fel nem használt hivatalos feladat további gyakorlásra: nincs.

#### Megjegyzések
- A számszerű eredményeket gép ellenőrizte; az ábrák végállapotát képként is megnéztük, de a szövegek betűképe és maga a mozgás böngészőben még nem volt megnézve. Érdemes a csúszkás előnézetben egy-egy mozgó ábrát kipróbálni (tananyag 3., 4., 8. dia).
- A 2024. okt. 15. c), d) az 1.3-ban már szerepel, ezért ebben az altémában nincs újonnan kidolgozott hivatalos feladat.

---

### 11.6 Hasonlóság, magasság- és befogótétel

Saját ábrák: `06_hasonlosag/abrak116.js` (a `04_kor/abrak114.js` `rajz` függvényére épül): `aAlak` (háromszög az egyik oldalával párhuzamos szakasszal), `trapez` (átlókkal, hasonló háromszögekkel), `magassag` (derékszögű háromszög az átfogóhoz tartozó magassággal), `harom` (a három hasonló háromszög egymás mellett), segédek: `metsz`, `talp`, `harmadik`, `cim`, `lathato`. Az ábrák a megadott adatokból számolt koordinátákkal készülnek (a piramis és a Hold ábrája nem méretarányos).

#### Tananyag (`tananyag/`, 17 dia, kb. 13–14 perc)
Fejtörő: hogyan mérte meg Thalész a piramis magasságát egy bottal és az árnyékokkal? (az árnyék a fél alaplappal együtt 115 + 32 = 147 m → 147 m; a 7. dián)
1. kamerás bevezető · 2. Hol jön elő az érettségin? · 3. Középpontos hasonlóság (λ = 2 és λ = −1) · 4. Negatív arány és koordináták (λ = −2,5 → 10, 14, 15 cm; K(1; 1), P(3; 2), λ = 3 → (7; 4)) · 5. A háromszögek hasonlóságának alapesetei · 6. Döntsd el! (négyzetek I, téglalapok H, 35°-os derékszögűek I, 40°-os egyenlő szárúak H) · 7. A fejtörő · 8. Párhuzamos egyenes a háromszögben (8, 4, 10, 18 → 5 és 12) · 9. Trapéz átlói (15, 10, m = 10 → 45 és 20 cm²) · 10. Most te jössz! – 1. (DE = 8; fa: 12 m) · 11. λ és λ² (18 → 50 cm²; 1 : 20 000, 5 cm² → 20 ha) · 12. Három hasonló háromszög · 13. Magasság- és befogótétel (4 és 9 → m = 6, a ≈ 7,21, b ≈ 10,82, T = 39) · 14. Visszafelé (a = 10, p = 5 → c = 20, b ≈ 17,32, m ≈ 8,66) · 15. Tipikus hibák (5) · 16. Most te jössz! – 2. (6, 8 → 10; 3,6; 6,4; 4,8; 27 → 48 cm²) · 17. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 20 dia, kb. 13 perc)
Fejtörő: milyen messze tartsunk egy 1 cm-es korongot, hogy épp eltakarja a Holdat? (kb. 110 cm; a 10. dián)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ oldalak 6, 8, 12; a hasonló háromszög kerülete 39 | 9, 12, 18 |
| 2 | 2021. okt. 16. c) | 4 | ⭐ középpontos hasonlóság a koordináta-rendszerben | A′(6; 10), B′(4; 2), C′(12; 2) |
| 3 | Gyakorló | – | ⭐ 1 : 50 000-es térkép: távolság és terület | 1,2 km; 0,8 km² |
| 4 | Gyakorló | – | ⭐⭐ lámpa 4,5 m, ember 1,8 m, 6 m-re áll: az árnyék hossza | 4 m |
| 5 | Gyakorló | – | ⭐⭐ AB = 15, CA = 12, CB = 18, CD = 4, DE ∥ AB | CE = 6, DE = 5; a terület 1/9 és 8/9 része |
| 6 | Gyakorló | – | ⭐⭐ az átfogó szeletei 4 és 6 | m ≈ 4,90; befogók ≈ 6,32 és 7,75; T ≈ 24,49 |
| 7 | Gyakorló | – | ⭐⭐ trapéz: alapok 12, 8, m = 7,5, AC = 15 | 9 és 6; 27 és 12; 18 |
| 8 | Gyakorló | – | ⭐⭐⭐ m = 12, a szeletek különbsége 7 | 15, 20, 25; K = 60, T = 150 |
| 🏠 | Gyakorló | – | befogó 12, a vetülete 7,2 | c = 20, másik befogó 16, m = 9,6, T = 96 |

Összesen 4 pont (középszinten ez az egy önálló hivatalos részfeladat volt).

#### Emelt tananyag (`emelt_tananyag/`, 17 dia, kb. 13–14 perc)
Fejtörő: háromszög alakú torta felezése az egyik oldallal párhuzamos vágással – hol vágjunk? (a csúcstól a magasság 1/√2 ≈ 0,707 részénél; a 13. dián)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. A hasonlósági transzformáció · 4. A párhuzamos szelők tétele: bizonyítás területekkel, megfordítás · 5. Szakasz felosztása 3 : 5 arányban (9 és 15) · 6. Külső osztópont (KA = 36) · 7. A magasságtétel bizonyítása · 8. A befogótétel bizonyítása · 9. Pitagorasz-tétel a befogótételből · 10. Mértani közép (√10 szerkesztése, mértani ≤ számtani közép) · 11. A trapéz négy háromszöge (18, 12, m = 10 → 54, 24, 36, 36; h = 20) · 12. Háromszögbe írt négyzet (c = 12, m = 8 → 4,8; x = cm/(c + m)) · 13. A fejtörő · 14. Térfogat: λ³ (kúp, 540 → 160 és 380) · 15. Most te jössz! (trapéz 15, 6, T = 98 → 50, 8, 20, 20; bizonyítás: 1/m² = 1/a² + 1/b²) · 16. Tipikus hibák · 17. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 20 dia, kb. 15 perc)
Fejtörő: kétszer egymás után 70%-ra kicsinyítünk egy ábrát – mekkora lesz a területe, és hány százalékos nagyítás állítja vissza? (≈ 24%; ≈ 204%; a 10. dián)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. máj. emelt 4. c) | 4 | ⭐ bizonyítás: az AFQ és az FPQ háromszög hasonló | a hasonlóság aránya 3/√5 |
| 2 | 2023. okt. emelt 2. c) | 4 | ⭐ tetőtér: a legalább 1,9 m magas rész és az összterület | x ≈ 2,1 m; 32 + 68 = 100 m² |
| 3 | Gyakorló | – | ⭐⭐ m = 12-es háromszög három egyenlő területű részre, az alappal párhuzamosan | 6,93 és 9,80 a csúcstól |
| 4 | 2022. okt. emelt 6. c) | 5 | ⭐⭐ itatóvályú (háromszög alapú hasáb): a harmadáig maradt víz magassága | λ = 1/√3, 19 cm |
| 5 | 2023. máj. emelt 3. c) | 6 | ⭐⭐ trapéz alakú kert: az alapokkal párhuzamos egyenes, amelynek a szárak közti szakaszát az átló felezi | y = 9 m |
| 6 | Gyakorló | – | ⭐⭐⭐ két magasság talppontja: A₁B₁C ~ ABC (bizonyítás), A₁B₁ | 6 |
| 7 | 2020. okt. emelt 9. b) | 11 | ⭐⭐⭐ három szakasz által határolt XYZ háromszög | 16√3/13 ≈ 2,13 |
| 🏠 | Gyakorló | – | paralelogramma: az oldalfelező pont és az átló metszéspontja | AM : MC = 1 : 2; a háromszög területe T/12 |

Összesen 30 pont.

Csak visszautalás: 2024. máj. emelt 4. b) – 11.2 E, 4. a) – 11.7 E; 2023. máj. emelt 3. a) – 11.3 E; 2022. okt. emelt 6. a) – 7.2 E.

Más témakörnek hagyva: 2021. okt. 16. a) – 12, b) – 13; 2023. okt. emelt 2. a) – 12, b) – 14; 2022. okt. emelt 6. b) – 14; 2023. máj. emelt 3. b) – 14; 2020. okt. emelt 9. a) – 2.

Fel nem használt hivatalos feladat: nincs (a listán szereplő összes hasonlósági részfeladat bekerült).

#### Megjegyzések
- 2023. okt. emelt 2. c): egyetlen szögfüggvényes lépés van benne (a tető magassága 4 · tg 42° ≈ 3,6 m, a b) részből), a többi hasonlóság.
- 2022. okt. emelt 6. c): a b) részre épül; az onnan szükséges adat a kártyán zárójelben szerepel.
- 2020. okt. emelt 9. b): az útmutató harmadik, hasonlóságos megoldását követi, szögfüggvény nélkül.
- Ahol a hivatalos szöveg ábrára hivatkozik, az ábra adatai zárójelben a kártyára kerültek. A gyököket és törteket az eredeti pdf-ben ellenőriztem.
- A végeredmények számítógéppel ellenőrizve. Az ábrák végállapotát képként is megnéztem (Chrome nélkül), a csúszkás előnézetet böngészőben nem.

---

### 11.7 Síkidomok kerülete és területe

Saját ábrák: `07_kerulet_terulet/abrak117.js`: a 11.4 `rajz`, `racs`, `ang`, `polar`, `kozep`, `tav` segédei továbbadva, mellettük `ivp` (körív pontjai), `keret` (sokszög oldalai kitöltés nélkül), `szabalyos` (szabályos n-szög), `tukor`, `lep` (képpont/egység a mozgatáshoz), `oszt` (osztópont), `gr` (kész bal hasábos ábra). Minden ábra a content.js-ben, a megadott adatokból számolt koordinátákkal.

#### Tananyag (`tananyag/`, 17 dia)
Fejtörő: egy kerek tó, illetve az Egyenlítő körül 1 méterrel kijjebb haladva mennyivel hosszabb az út? (Mindkétszer 2π ≈ 6,28 m – a 11. dián.)
1. kamerás bevezető · 2. Hol jön elő az érettségin? (8/13 közép, 10/13 emelt) · 3. Kerület, terület, mértékegységek (240 × 125 m: 730 m, 30 000 m² = 3 ha) · 4. Paralelogramma átdarabolással (12, 8, m = 6: T = 72, m_b = 9, K = 40; animált eltolás) · 5. Háromszög (15, 20, 25: T = 150, m = 12; Hérón-képlet említve) · 6. Trapéz (16, 10, m = 8: T = 104, K = 44) · 7. Deltoid, rombusz (14, 10: 70) · 8. Most te jössz! – 1. (trapéz magassága 6; rombusz 18, 24: T = 216, K = 60) · 9. Szabályos háromszög, hatszög (a = 6: 15,59; 93,53) · 10. Bármelyik szabályos sokszög (nyolcszög, a = 10, ϱ ≈ 12,07: 482,8; T = Kϱ/2) · 11. A fejtörő · 12. Körcikk, körszelet (r = 10, 60°: 52,36; 43,30; 9,06) · 13. Felbontás (10 × 6 + félkör: 74,14; 35,42) · 14. Kiegészítés (12-es négyzet, 4 negyedkör: 30,90; 37,70) · 15. Tipikus hibák · 16. Most te jössz! – 2. (sétány 129π ≈ 405,27; levél 57,08 és 31,42) · 17. Összefoglalás

#### Feladatmegoldás (`feladatmegoldas/`, 22 dia)
Fejtörő: A-ból B-be egy nagy vagy két kisebb félkör mentén rövidebb? (Egyenlő hosszúak – a 8. dián.)

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | Gyakorló | – | ⭐ 10 cm-es négyzetből kivágjuk a beírt kört | 21,46 cm²; 71,42 cm |
| 2 | 2022. okt. 14. c) | 3 | ⭐ paralelogramma alakú lépcsőkorlát területe | 9200 cm² = 0,92 m², igaz |
| 3 | 2023. máj. 14. c) | 4 | ⭐ téglalapba írt rombusz a téglalap hány százaléka | 62,5% |
| 4 | 2022. okt. 18. d) | 6 | ⭐⭐ háromszög területe koordinátákból | 15 |
| 5 | 2020. máj. 18. b) | 6 | ⭐⭐ ötszög alakú burkolókő: derékszög, terület | 150 cm² |
| 6 | 2024. máj. 14. b) | 5 | ⭐⭐ szabályos tízszög (a = 10) területe | ≈ 770 cm² (pontosabban 769,4) |
| 7 | Gyakorló | – | ⭐⭐ házfal festése | ≈ 46 m², 4 vödör |
| 8 | Gyakorló | – | ⭐⭐⭐ sportpálya futósávval | ≈ 9617 m², ≈ 401,1 m; sáv ≈ 2084 m², 31,4 m |
| 🏠 | Gyakorló | – | 8 cm-es szabályos háromszögből kivágjuk a beírt kört | 16√3 − 16π/3 ≈ 10,96 cm² |

Összesen 24 pont.

Csak visszautalás: 2020. okt. 14. a) – 11.2; 2025. máj. 13. b) – 6.3; 2022. máj. 15. c) – 7.1; 2023. máj. 18. d) – 6.2. (A 2020. okt. 14. c) és a 2026. máj. 16. d) a 11.4-ben van.)

Más témakörnek hagyva: 2025. máj. 14. b) – 12 (szögfüggvények).

#### Emelt tananyag (`emelt_tananyag/`, 18 dia)
Fejtörő: Didó telke – 120 m szíjjal melyik síkidom keríti be a legnagyobb területet? (A kör: háromszög 693, négyzet 900, hatszög 1039, kör 1146 m² – a 15. dián.)
1. kamerás bevezető · 2. Mit kérnek emelt szinten? · 3. Paralelogramma, ha a magasság kívülre esik · 4. Háromszög, trapéz, merőleges átlójú négyszög · 5. Hérón-képlet (17, 25, 28: T = 210, m = 15, r = 6) · 6. A Hérón-képlet bizonyítása két Pitagorasz-tétellel · 7. R = abc/4T, bizonyítás hasonlósággal (≈ 14,17) · 8. Közös magasság (2 : 3 → 24, 36) · 9. A súlyvonalak hat egyenlő területre osztanak · 10. Közös szög (2/5 · 3/4 = 3/10 → 18) · 11. Párhuzamosok: 1 : 3 : 5 · 12. A trapéz átlói (20, 12, 8: 50, 18, 30, 30; T = (√T₁ + √T₂)²) · 13. Két adott oldal, a legnagyobb terület (40) · 14. Háromszögbe írt téglalap (12, 8 → 24) · 15. A fejtörő · 16. Most te jössz! (10, 17, 21: T = 84, r = 3,5, R ≈ 10,63; trapéz 36, 16 → 100) · 17. Tipikus hibák · 18. Összefoglalás

#### Emelt feladatmegoldás (`emelt_feladatmegoldas/`, 22 dia)
Fejtörő: háromszög alakú telek felezése az AB oldalon lévő kúttól (AP : PB = 1 : 3) induló egyenes kerítéssel (Q a BC oldal C-hez közelebbi harmadolópontja – a 11. dián).

| # | Forrás | Pont | Feladat | Eredmény |
|---|---|---|---|---|
| 1 | 2024. máj. emelt 4. a) | 4 | ⭐ négyzet átlójának osztópontjai: területarány | 3/16 |
| 2 | 2023. máj. emelt 6. b) | 5 | ⭐ nyitott doboz hálója: a hulladék aránya | 39,2% |
| 3 | 2024. okt. emelt 4. b) | 5 | ⭐ 16, 20, 24 oldalú háromszög területe | 60√7 ≈ 158,7 cm² |
| 4 | 2023. okt. emelt 5. b) | 8 | ⭐⭐ ötszög: egyenlő szárú háromszög + húrtrapéz | ≈ 385,6 cm² |
| 5 | 2022. máj. emelt 3. b) | 8 | ⭐⭐⭐ a kert öntözetlen része | 9,1 m² |
| 6 | 2024. okt. emelt 6. a) | 8 | ⭐⭐⭐ háromszög és körív közti tartomány | ≈ 27,7 cm² (útmutató: 27,6), ≈ 33,1 cm |
| 7 | 2026. okt. emelt 5. a) | 10 | ⭐⭐⭐ tér: téglalap + körszelet | ≈ 12 589 m² |
| 🏠 | Gyakorló | – | 26, 28, 30 oldalú háromszög: T, r, R | 336 cm², 8, 16,25 cm |

Összesen 48 pont.

Csak visszautalás: 2021. okt. emelt 6. a) – 6.4 E; 2023. máj. emelt 3. a), 2026. okt. emelt 3. b) – 11.3 E; 2026. máj. emelt 8. a), 9. a) – 11.4 E; 2020. okt. emelt 9. b) – 11.6 E; 2026. okt. emelt 8. b) – 11.2 E.

Más témakörnek hagyva: 2021. okt. emelt 4. b), 2026. máj. emelt 4. b) – 12 (szinusz-, koszinusztétel); 2020. okt. emelt 4. c), 7. b) – 14 (térgeometria).

Fel nem használt hivatalos feladat további gyakorlásra: 2020. máj. emelt 3. a) (6 p, gúlaháló kivágásának hulladéka).

#### Megjegyzések
- Kerekítési eltérések az útmutatótól (a dián jelölve): 2024. máj. 14. b) 770, pontosabban 769,4; 2024. okt. emelt 6. a) 27,7, az útmutatóban 27,6; 2026. okt. emelt 5. a) 12 589, illetve 12 588.
- Néhány lépés szögfüggvényt kíván (12. témakör), de a feladat lényege a terület, ezért itt maradt: tízszög (tg 72°), ötszög (40°), öntöző (tg α), 2024. okt. emelt 6. a) (a koszinusztétel helyett a derékszögű háromszögből, 37,5°-kal).
- Az emelt tananyag 18 dia, eggyel több a tervezett 14–17-nél.
- 2020. máj. 18. b) és 2024. okt. emelt 6. a): az eredeti ábra csak a megoldás dián látszik, ezért a feladatkártya szóban (zárójelben) írja le a 120°-os csúcsokat, illetve a szürke tartományt.
- Az eredményeket külön szkript újraszámolta. Az ábrák végállapotát képként megnéztem; a diák elrendezését (tördelés, kilógás) böngészőben nem ellenőriztem, a brief szerint.
- Észrevétel, nem nyúltam hozzá: a 11.4 emelt tananyag egy helyen „rögbis fejtörőt” említ, a feladatmegoldóban viszont focista szerepel.
