# Érettségi felkészítő – 10. Analízis: fejlesztési terv

Állapot: **előkészítve** (2026-12-23), a tanár kérésére külön jóváhagyás nélkül. Az analízis **csak emelt szintű** témakör: altémánként emelt tananyag + emelt feladatmegoldás.

## 1. Videók
13 emelt szintű feladatsorból ennyiben szerepelt az altéma (2020–2026):

| Altéma | Emelt | Videók |
|---|---|---|
| 10.1 Függvény határértéke, folytonosság | 0 / 13 | emelt tananyag, emelt feladatmegoldás (gyakorló feladatokkal) |
| 10.2 A derivált és a deriválási szabályok | 5 / 13 | emelt tananyag, emelt feladatmegoldás |
| 10.3 Függvényvizsgálat és szélsőérték-feladatok | 11 / 13 | emelt tananyag, emelt feladatmegoldás |
| 10.4 Integrálszámítás | 13 / 13 | emelt tananyag, emelt feladatmegoldás |

**Összesen: 8 emelt szintű videó.** A kurzus: `'Érettségi · Emelt szint · 10. Analízis'`.

- A 10.3 és a 10.4 a II. rész egyik leggyakoribb 16 pontos feladata: a feladatmegoldókba 6–8 hivatalos feladat kerüljön (a többi „további gyakorlásra”).
- Ismétlés: a 2020. máj. emelt 9. b) (deriválással, 7.2 E FM), a 2020. okt. emelt 1. a) (6.3 E FM) és 1. c) (5.2 E FM, teljes négyzettel), a 2023. okt. emelt 4. b) (6.2 E FM), a 2023. máj. emelt 8. a) (6.5 E FM) már szerepelt – deriválással megoldható részeikre visszautalás („most nézzük meg deriválással is” csak röviden, új feladatrész nélkül).
- Grafikonokhoz a közös `08_fuggvenyek/grafikon.js` (érintő: `vonalak`, terület: saját kiegészítő svg-path a content.js-ben; integrálnál a görbe alatti tartomány színezve).

## 2. Közös felépítés
Kamerás bevezető fejtörővel; minden számolás után ellenőrzés; a függvényvizsgálatnál egységes **táblázat** (x intervallumai | f′ előjele | f menete ↗ ↘ | szélsőérték), mint az előjeltáblázat a 6.4 E-ben (`06_egyenletek_egyenlotlensegek/04_masodfoku_egyenlotlenseg/abrak64.js` `elojel` – másold át az altéma mappájába, ha kell).

## 3. Altémák
### 10.1 Függvény határértéke, folytonosság
- Fejtörő: mennyi (x² − 1)/(x − 1), ha x = 1? Nincs értelmezve – de mihez közelít, ha x egyre közelebb van 1-hez? (2; a grafikon egy „lyukas” egyenes)
- Tananyag: határérték szemléletesen (táblázat, grafikon), véges helyen és a végtelenben, egyoldali határérték, nevezetes határértékek (sin x / x → 1 említés), folytonosság definíciója és szakadási helyek, Bolzano-tétel szemléletesen. Feladatmegoldó: saját gyakorló feladatok (határérték kiszámítása szorzattá alakítással, gyöktelenítéssel, folytonossá tétel paraméterrel).

### 10.2 A derivált és a deriválási szabályok
- Fejtörő: egy leejtett kő s(t) = 5t² métert tesz meg t másodperc alatt. Milyen gyors pontosan a 2. másodpercben? (20 m/s – a pillanatnyi sebesség a derivált; az átlagsebességek 0,1 s, 0,01 s alatt egyre közelebb)
- Tananyag: differenciahányados, a derivált mint határérték és mint érintő meredeksége (szelőkből érintő – animált `grafikon.js`-szel), deriválási szabályok (összeg, konstansszoros, szorzat, hányados, összetett), nevezetes deriváltak, az érintő egyenlete.

### 10.3 Függvényvizsgálat és szélsőérték-feladatok
- Fejtörő: egy 30 cm × 30 cm-es kartonlap sarkaiból egyforma négyzeteket vágunk ki, és dobozt hajtunk. Mekkora négyzetnél lesz a legnagyobb a doboz térfogata? (5 cm-es, V = 2000 cm³)
- Tananyag: monotonitás a derivált előjeléből, lokális és abszolút szélsőérték, a második derivált (konvexitás, inflexió), teljes függvényvizsgálat menete (táblázat), szélsőérték-feladatok modellezése (változó, értelmezési tartomány, függvény, derivált, ellenőrzés a végpontokon).

### 10.4 Integrálszámítás
- Fejtörő: mekkora az y = x² parabola, az x tengely és az x = 1 egyenes által közrezárt terület? (1/3 – Arkhimédész már tudta; téglalapokkal közelítve: 10 téglalappal 0,385, 100-zal 0,338 …)
- Tananyag: primitív függvény, határozatlan integrál, alapintegrálok és szabályok, határozott integrál mint előjeles terület (alsó és felső közelítő összegek – animált téglalapokkal), Newton–Leibniz-tétel, két görbe közötti terület, a terület és az előjel csapdája.

## 4. Mappák és nevek
```
oktato_videok/erettsegi/10_analizis/
  01_hatarertek_folytonossag/  02_derivalas/  03_fuggvenyvizsgalat/  04_integralas/   (mindegyikben: emelt_tananyag/ emelt_feladatmegoldas/)
```
Azonosítók: `erettsegi_10_N_emelt_<nev>`, `erettsegi_10_N_emelt_<nev>_feladatmegoldas`. Weboldal-kulcsok: `e-hatarertek-folytonossag`, `e-derivalas`, `e-fuggvenyvizsgalat`, `e-integralas`.

## 7. Sorrend
1. ☑ Terv (2026-12-23). 2. ☐ 10.1–10.4 agentekkel. 3. ☐ Hangfelvétel.

## 9. Feladattáblázatok (az agentek töltik ki)
