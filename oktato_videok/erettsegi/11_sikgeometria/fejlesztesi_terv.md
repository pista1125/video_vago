# Érettségi felkészítő – 11. Síkgeometria: fejlesztési terv

Állapot: **előkészítve** (2026-12-23), a tanár kérésére külön jóváhagyás nélkül. Altémánként egy agent; a feladattáblázatokat az agentek töltik ki (`terv_resz.md`, befűzve a 9. pontba).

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
1. ☑ Terv (2026-12-23). 2. ☐ 11.1–11.7 agentekkel. 3. ☐ Hangfelvétel.

## 9. Feladattáblázatok (az agentek töltik ki)
