// Érettségi · 3. Számok és számelmélet · 3.3 Tizedes törtek, irracionális számok, abszolútérték · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/03-szamok-szamelmelet/03-valos-szamok (theory.tsx)
// A számhalmazokat és a „racionális vagy irracionális?” kérdést az 1.2 videó tanítja (erettsegi/01_halmazok_logika/02_szamhalmazok), itt csak visszautalás.
// Az érettségi feladatok (2020. máj. 8. és 9., 2022. máj. 3., 2026. máj. 10.) a ../feladatmegoldas videóba kerültek. Emelt párja: ../emelt_tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const SZ = (s) => `<span class="szak">${s}</span>`;
// számegyenes több sávval
const VONAL = (id, from, to, big, o) => ({ t: 'szamegyenes', id, from, to, h: 330, axisY: 240, koz: 80, big, ...o });

module.exports = {
  id: 'erettsegi_3_3_valos_szamok',
  course: 'Érettségi · 3. Számok és számelmélet',
  lesson: 'Tizedes törtek, irracionális számok, abszolútérték',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a tizedes törtekről, az irracionális számokról és az abszolútértékről lesz szó.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Nulla egész, és utána kilences, kilences, kilences, és sosem érnek véget. Ez a szám kisebb, mint 1? Mennyivel?',
      show: [{ t: 'iras', text: '0,999999… < 1 ?', at: 0.35 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Döntsd el most, a videó közben megtudod, igazad volt-e!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mikor véges egy tizedes tört, mi az a szakaszos tört, hol vannak az irracionális számok a számegyenesen, és mit jelent az abszolútérték.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Véges tizedes tört', szo: 'véges' },
        { html: 'Szakaszos tizedes tört', szo: 'szakaszos' },
        { html: 'Irracionális számok', szo: 'irracionális' },
        { html: 'Abszolútérték', szo: 'abszolútérték' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 3. Számok és számelmélet · 3.3', title: 'Tizedes törtek, irracionális számok, abszolútérték', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Ez a téma középszinten az első részben jön elő, rövid, 2-3 pontos feladatként. 13 feladatsorból háromban volt, összesen négy feladat.',
        show: kiemelt('blue', 'Rövid, gyors pontok', 'I. rész, 2–3 pont   ·   13 feladatsorból 3-ban, összesen 4 feladat') },
      { say: 'Kérdezték egy tört tizedesjegyét, és az abszolútértéket is, többször.', show: sor('green', '1', 'tizedes tört: hányadik jegy? véges vagy végtelen?') },
      { say: 'Az abszolútérték ráadásul később is előkerül: az egyenleteknél és a függvényeknél.', show: sor('purple', '2', 'abszolútérték: itt, és később az egyenleteknél, függvényeknél') },
      { say: 'Mind a négy érettségi feladatot a feladatmegoldó videóban oldjuk meg. Most jöjjön az elmélet!', show: jegyzet('A 4 érettségi feladat: a feladatmegoldó videóban!') },
    ] },
    // 3
    { kicker: 'Ismétlés', title: 'Emlékszel még?', steps: [
      { say: 'Egy gyors visszatekintés! A számhalmazokról már volt egy külön videó, az 1.2-es. Ott láttuk, hogy a négy számhalmaz egymásban van.',
        show: { t: 'venn', id: 'sz', h: 380, pool: false, u: { label: 'ℝ', x: 10, y: 10, w: 1660, h: 360, lx: 1590, ly: 70 },
          sets: [{ name: 'Q', label: 'ℚ', cx: 740, cy: 190, rx: 660, ry: 165, tone: 'purple', lx: 1230, ly: 120 },
            { name: 'Z', label: 'ℤ', cx: 590, cy: 195, rx: 440, ry: 125, tone: 'green', lx: 890, ly: 140 },
            { name: 'N', label: 'ℕ', cx: 440, cy: 200, rx: 230, ry: 82, tone: 'blue', lx: 440, ly: 150 }],
          items: [{ v: '3', x: 440, y: 215, size: 56 }, { v: '−5', x: 800, y: 240, size: 56 }, { v: '0,75', x: 1150, y: 230, size: 56 }, { v: '√2', x: 1520, y: 200, size: 56 }] } },
      { say: 'Természetes, egész, racionális és valós számok. Mindegyik benne van a következőben.',
        show: [{ t: 'do', id: 'sz', put: [0, 1, 2, 3] }, sor('blue', '1', 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ')] },
      { say: 'És azt is láttuk, hogy a racionális számok tizedes alakja véges vagy szakaszos. Most ezt nézzük meg közelebbről: honnan tudjuk ezt előre?',
        show: sor('purple', '2', 'racionális ⟺ a tizedes alak <b>véges</b> vagy <b>szakaszos</b>') },
    ] },
    // 4
    { kicker: 'Tizedes törtek', title: 'Véges vagy végtelen?', steps: [
      { say: 'Írjuk fel a háromnyolcadot tizedes törtként! 3 osztva 8-cal: 0,375, és a maradék 0. Az osztás véget ért.',
        show: sor('green', '1', `${tort('3', '8')} = 3 : 8 = 0,375      a maradék 0 lett ⟶ vége`) },
      { say: 'Most az öttizenketted: 5 osztva 12-vel. 50-ben a 12 megvan 4-szer, a maradék 2.',
        show: sor('blue', '2', '50 : 12 = <b>4</b>,  maradék 2') },
      { say: '20-ban egyszer, a maradék 8. 80-ban 6-szor, a maradék megint 8.',
        show: sor('blue', '3', '20 : 12 = <b>1</b>,  maradék 8      80 : 12 = <b>6</b>,  maradék <b>8</b>') },
      { say: 'Ha egy maradék ismétlődik, onnan minden ismétlődik. A 8-as maradékból mindig 6-os jegy lesz, a végtelenségig.',
        show: sor('purple', '4', '80 : 12 = 6,  maradék 8   ⟶   80 : 12 = 6 …   ismétlődik!') },
      { say: 'A 6-os fölé pontot vagy vonalat teszünk: ez jelzi, hogy ez a jegy ismétlődik.',
        show: valasz(`${tort('5', '12')} = 0,41${SZ('6')} = 0,416666…`) },
    ] },
    // 5
    { kicker: 'Tizedes törtek', title: 'Mikor lesz véges?', steps: [
      { say: 'Előre is megmondható, hogy véges lesz-e. A szabály: egyszerűsítsd a törtet, és nézd meg a nevező prímtényezőit!',
        show: kiemelt('blue', 'A szabály', 'Egyszerűsítés után a nevezőben <b>csak 2 és 5</b> lehet prímtényező ⟶ véges tizedes tört.') },
      { say: 'Miért éppen 2 és 5? Mert a 10 az 2-szer 5. Ilyenkor a tört bővíthető 10, 100 vagy 1000 nevezőre. A háromnyolcadnál a 8 az 2 a köbön, tehát véges.',
        show: sor('green', '1', `${tort('3', '8')}:   8 = 2<sup>3</sup>   ⟶   ${tort('375', '1000')} = 0,375`, 'Véges') },
      { say: 'Az öttizenkettedben a 12 az 4-szer 3. Ott van a 3-as, ezért végtelen.',
        show: sor('red', '2', `${tort('5', '12')}:   12 = 2<sup>2</sup> · 3   ⟶   van benne 3`, 'Végtelen') },
      { say: 'Csapda: a kilenctizenketted. A nevezőben ott a 3, de előbb egyszerűsíts! Háromnegyed lesz belőle, és az bizony véges: 0,75.',
        show: sor('green', '3', `${tort('9', '12')} = ${tort('3', '4')}:   4 = 2<sup>2</sup>   ⟶   0,75`, 'Véges') },
      { say: 'Tehát mindig az egyszerűsítés az első lépés!', show: jegyzet('Előbb egyszerűsíts, utána nézd a nevezőt!') },
    ] },
    // 6
    { kicker: 'Tizedes törtek', title: 'Szakaszos tizedes tört', steps: [
      { say: 'Ha nem véges, akkor mindig szakaszos. Nézzük az egyhetedet! 1 osztva 7-tel: 0,142857, és utána újra 142857.',
        show: eredmeny(`${tort('1', '7')} = 0,${SZ('142857')} = 0,142857 142857 …`) },
      { say: 'Az ismétlődő rész a szakasz. Itt hat jegy hosszú, és a fölé húzott vonal jelzi.',
        show: sor('purple', '1', 'szakasz: <b>142857</b>, 6 jegy hosszú') },
      { say: 'Miért kell ismétlődnie? 7-tel osztva a maradék csak 1, 2, 3, 4, 5 vagy 6 lehet. Hat lépésen belül valamelyik maradék biztosan újra előjön, és onnan minden ismétlődik.',
        show: sor('blue', '2', '7-tel osztva a maradék: 1, 2, 3, 4, 5, 6   ⟶   legfeljebb 6 lépés után ismétlődik') },
      { say: 'A szakasz nem mindig a vessző után kezdődik. Az egyhatodnál az 1 nem ismétlődik, csak a 6-os.',
        show: sor('green', '3', `${tort('2', '3')} = 0,${SZ('6')}      ${tort('1', '6')} = 0,1${SZ('6')}      ${tort('3', '11')} = 0,${SZ('27')}`) },
      { say: 'Tehát egy tört tizedes alakja vagy véges, vagy végtelen szakaszos. Más lehetőség nincs.',
        show: jegyzet('Tört ⟶ véges vagy szakaszos. Más nincs!') },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 0,999…', steps: [
      { say: 'És itt a videó eleji kérdés! Kisebb-e 1-nél a 0,999 és így tovább? Induljunk az egyharmadból: az 0,333 és így tovább.',
        show: lev(tort('1', '3'), `0,${SZ('3')} = 0,333…`, '· 3') },
      { say: 'Szorozzuk meg mindkét oldalt 3-mal! Bal oldalon háromharmad, az 1. Jobb oldalon 0,999 és így tovább.',
        show: [lev(tort('3', '3'), '3 · 0,333…', 'szorzás'), lev('1', '0,999…')] },
      { say: 'Tehát nem kisebb 1-nél. Pontosan egyenlő vele! Csak két különböző írásmód ugyanarra a számra.',
        show: valasz(`0,${SZ('9')} = 0,999… = <b>1</b>`) },
      { say: 'Ha még nem hiszed: ha kisebb lenne, kellene lennie egy számnak köztük. De melyik lenne az? Nincs ilyen.',
        show: jegyzet('Két különböző szám között mindig van egy harmadik. Itt nincs!') },
      { say: 'Az emelt szintű videóban azt is megmutatom, hogyan írható át bármelyik szakaszos tizedes tört törtté.',
        show: sor('purple', '★', 'emelt szint: szakaszos tört ⟶ közönséges tört') },
    ] },
    // 8
    { kicker: 'Irracionális számok', title: 'Irracionális számok', steps: [
      { say: 'Ha a tizedes alak végtelen, de nem szakaszos, akkor a szám irracionális. Nem írható fel két egész szám hányadosaként.',
        show: kiemelt('purple', 'Irracionális szám', 'végtelen, <b>nem szakaszos</b> tizedes tört   ⟶   nem írható fel törtként') },
      { say: 'A legismertebbek: a gyök 2, a gyök 3 és a pí. Ezeket az 1.2-es videóban már láttad.',
        show: sor('purple', '1', '√2 = 1,41421…      √3 = 1,73205…      π = 3,14159…') },
      { say: 'Itt egy furcsa példa: 0,1, aztán 01, aztán 001, és mindig eggyel több nulla jön. Van benne szabály, de nincs ismétlődő szakasz. Ez is irracionális!',
        show: sor('indigo', '2', '0,1 01 001 0001 00001 …   szabályos, de <b>nem szakaszos</b>') },
      { say: 'Ne dőlj be a látszatnak! A gyök 9 az 3, ez racionális. A huszonkettő heted is racionális, hiszen tört. A pínek csak a közelítése, ahogy a 3,14 is.',
        show: sor('green', '3', `√9 = 3      ${tort('22', '7')} ≈ 3,1429 ≠ π      3,14 ≠ π`) },
    ] },
    // 9
    { kicker: 'Irracionális számok', title: 'Hol van a számegyenesen?', steps: [
      { say: 'Az irracionális számok is ott vannak a számegyenesen. Hol van a gyök 50? Keressük meg a két szomszédos négyzetszámot!',
        show: VONAL('g', 4, 9, [7, 8], { h: 300, axisY: 210 }) },
      { say: 'A 49 kisebb az 50-nél, a 64 nagyobb. Gyök 49 az 7, gyök 64 az 8.',
        show: sor('blue', '1', '49 &lt; 50 &lt; 64      √49 = 7,   √64 = 8') },
      { say: 'Tehát a gyök 50 a 7 és a 8 között van.',
        show: [{ t: 'do', id: 'g', szakasz: [{ a: 7, b: 8, za: false, zb: false, tone: 'purple', szint: 1 }] }, sor('purple', '2', '√49 &lt; √50 &lt; √64   ⟶   7 &lt; √50 &lt; 8')] },
      { say: 'Sőt, mivel az 50 nagyon közel van a 49-hez, a gyök 50 alig nagyobb 7-nél. Körülbelül 7,07.',
        show: [{ t: 'do', id: 'g', seged: [7.07], tags: [{ x: 7.07, text: '√50 ≈ 7,07', szint: 1, tone: 'purple' }] }, valasz('7 &lt; √50 &lt; 8      √50 ≈ <b>7,07</b>')] },
    ] },
    // 10
    { kicker: 'Abszolútérték', title: 'Abszolútérték = távolság', steps: [
      { say: 'Most jön az abszolútérték! Egy szám abszolútértéke a 0-tól mért távolsága a számegyenesen.',
        show: VONAL('t', -6, 6, [-4, 0, 4]) },
      { say: 'A mínusz 4 négy egységre van a nullától. Tehát a mínusz 4 abszolútértéke 4. A 4-é is 4.',
        show: [{ t: 'do', id: 't', szakasz: [{ a: -4, b: 0, za: true, zb: true, tone: 'purple', szint: 1 }, { a: 0, b: 4, za: true, zb: true, tone: 'green', szint: 1 }],
          tags: [{ x: -2, text: '|−4| = 4', szint: 1, tone: 'purple' }, { x: 2, text: '|4| = 4', szint: 1, tone: 'green' }] }, sor('blue', '1', '|−4| = 4      |4| = 4      |0| = 0')] },
      { say: 'A távolság sosem negatív, ezért az abszolútérték sem lehet negatív.',
        show: sor('red', '2', '|x| ≥ 0   mindig') },
      { say: 'Képlettel: ha x nemnegatív, az abszolútértéke önmaga. Ha negatív, akkor az ellentettje, mínusz x. És vigyázz: ez a mínusz x pozitív szám, mert x negatív!',
        show: { ...kiemelt('purple', 'Definíció', '|x| = x,  ha x ≥ 0          |x| = −x,  ha x &lt; 0      (pl. |−4| = −(−4) = 4)'), teljes: true } },
    ] },
    // 11
    { kicker: 'Abszolútérték', title: 'Két szám távolsága', steps: [
      { say: 'A legjobb trükk: az a mínusz b abszolútértéke a két szám távolsága a számegyenesen.',
        show: [kiemelt('blue', 'Távolság', '|a − b| = az a és a b távolsága'), VONAL('d', -5, 5, [-3, 2])] },
      { say: 'Milyen messze van egymástól a mínusz 3 és a 2? Leszámolhatod a számegyenesen: 5 egység.',
        show: { t: 'do', id: 'd', szakasz: [{ a: -3, b: 2, za: true, zb: true, tone: 'purple', szint: 1 }], tags: [{ x: -0.5, text: '5 egység', szint: 1, tone: 'purple' }] } },
      { say: 'Képlettel: 2 mínusz mínusz 3, az 5. Fordítva is ugyanaz: mínusz 3 mínusz 2 az mínusz 5, de az abszolútértéke megint 5.',
        show: valasz('|2 − (−3)| = |5| = 5      |−3 − 2| = |−5| = 5') },
      { say: 'Így az abszolútértékes egyenleteket ránézésre is meg lehet oldani. Mutatom!',
        show: jegyzet('A távolság mindegy, melyik irányból méred.') },
    ] },
    // 12
    { kicker: 'Abszolútérték', title: 'Abszolútértékes egyenlet', steps: [
      { say: 'Oldjuk meg: az x mínusz 3 abszolútértéke 5. Mondjuk ki szavakkal: az x pontosan 5 egységre van a 3-tól.',
        show: [sor('blue', '•', '|x − 3| = 5   ⟺   x távolsága a 3-tól: 5'), VONAL('e', -4, 10, [-2, 3, 8], { h: 260, axisY: 170 })] },
      { say: 'A 3-tól indulok. Jobbra 5 lépés: 8.',
        show: { t: 'do', id: 'e', szakasz: [{ a: 3, b: 8, za: true, zb: true, tone: 'green', szint: 1 }], tags: [{ x: 5.5, text: '+5', szint: 1, tone: 'green' }] } },
      { say: 'Balra 5 lépés: mínusz 2.',
        show: { t: 'do', id: 'e', szakasz: [{ a: -2, b: 3, za: true, zb: true, tone: 'purple', szint: 1 }], tags: [{ x: 0.5, text: '−5', szint: 1, tone: 'purple' }] } },
      { say: 'Algebrával ugyanez két egyenlet, mert az x mínusz 3 vagy 5, vagy mínusz 5. Az első eset: x mínusz 3 egyenlő 5. Hozzáadok 3-at: x egyenlő 8.',
        show: [lev('x − 3', '5', '+ 3          (1. eset)'), lev('x<sub>1</sub>', '8')] },
      { say: 'A második eset: x mínusz 3 egyenlő mínusz 5. Itt is hozzáadok 3-at: x egyenlő mínusz 2.',
        show: [lev('x − 3', '−5', '+ 3          (2. eset)', { uj: true }), lev('x<sub>2</sub>', '−2')] },
      { say: 'Két megoldás van: 8 és mínusz 2. Ellenőrzés: 8 mínusz 3 az 5, mínusz 2 mínusz 3 az mínusz 5, és ennek is 5 az abszolútértéke.',
        show: valasz('x = <b>8</b>   vagy   x = <b>−2</b>') },
    ] },
    // 13
    { kicker: 'Abszolútérték', title: 'Abszolútértékes egyenlőtlenség', steps: [
      { say: 'És ha egyenlőtlenség van? Az x abszolútértéke kisebb, mint 4. Szavakkal: az x a 0-tól 4-nél kisebb távolságra van.',
        show: [sor('blue', '1', '|x| &lt; 4   ⟺   x távolsága a 0-tól kisebb, mint 4'), VONAL('k', -6, 6, [-4, 0, 4])] },
      { say: 'Ez a mínusz 4 és a 4 közötti rész. A végpontok nincsenek benne, mert ott a távolság pontosan 4.',
        show: [{ t: 'do', id: 'k', szakasz: [{ a: -4, b: 4, za: false, zb: false, tone: 'green', szint: 1 }] }, valasz('|x| &lt; 4   ⟺   −4 &lt; x &lt; 4')] },
      { say: 'Ha nagyobb, mint 4, akkor éppen a két szélső rész kell: a mínusz 4-nél kisebb, és a 4-nél nagyobb számok.',
        show: [{ t: 'do', id: 'k', szakasz: [{ a: null, b: -4, zb: false, tone: 'red', szint: 2 }, { a: 4, b: null, za: false, tone: 'red', szint: 2 }] }, sor('red', '2', '|x| &gt; 4   ⟺   x &lt; −4   vagy   x &gt; 4')] },
      { say: 'Kisebb: közte. Nagyobb: kívül.', show: jegyzet('|x| &lt; r: <b>közte</b>      |x| &gt; r: <b>kívül</b>') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Három hiba, amit kerülj el! Az első: megoldást keres az x abszolútértéke egyenlő mínusz 2 egyenletre. Ennek nincs megoldása, mert a távolság nem lehet negatív!',
        show: sor('red', '1', '|x| = −2   ⟶   <b>nincs megoldás</b>, a távolság nem negatív') },
      { say: 'A második: azt hiszi, hogy a mínusz x mindig negatív. Ha x mínusz 5, akkor a mínusz x éppen 5!',
        show: sor('red', '2', '−x nem mindig negatív:   x = −5   ⟶   −x = 5') },
      { say: 'A harmadik: elfelejti egyszerűsíteni a törtet, mielőtt a nevezőből dönt. A kilenctizenketted véges!',
        show: sor('red', '3', `előbb egyszerűsíts:   ${tort('9', '12')} = ${tort('3', '4')} = 0,75`) },
      { say: 'És egy bónusz: a 3,14 nem a pí, csak a közelítése.', show: jegyzet('π ≠ 3,14  –  csak közelítés!') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg: az x plusz 1 abszolútértéke egyenlő 4. Gondolj a távolságra!',
        show: { t: 'feladat', n: 0, szint: 1, html: 'Oldja meg az egyenletet:   |x + 1| = 4' } },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Az x plusz 1 az x mínusz mínusz 1. Tehát az x a mínusz 1-től 4 egységre van, jobbra vagy balra. Ez két eset.',
        show: sor('blue', '•', '|x − (−1)| = 4   ⟺   x távolsága a −1-től: 4') },
      { say: 'Az első eset: x plusz 1 egyenlő 4. Kivonok 1-et: x egyenlő 3.',
        show: [lev('x + 1', '4', '− 1          (1. eset)'), lev('x<sub>1</sub>', '3')] },
      { say: 'A második eset: x plusz 1 egyenlő mínusz 4. Kivonok 1-et: x egyenlő mínusz 5.',
        show: [lev('x + 1', '−4', '− 1          (2. eset)', { uj: true }), lev('x<sub>2</sub>', '−5')] },
      { say: 'Ellenőrzés: 3 plusz 1 az 4, mínusz 5 plusz 1 az mínusz 4, és mindkettő abszolútértéke 4.',
        show: valasz('x = <b>3</b>   vagy   x = <b>−5</b>      |3 + 1| = |−5 + 1| = 4 ✓') },
      { say: 'Az érettségi feladatokat a következő, feladatmegoldó videóban oldjuk meg, további gyakorló feladatokkal együtt.',
        show: jegyzet('Érettségi feladatok: a feladatmegoldó videóban!') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Egy tört tizedes alakja véges, ha egyszerűsítés után a nevezőben csak 2 és 5 van. Különben szakaszos.',
        show: sor('blue', '1', 'egyszerűsítés után csak 2 és 5 a nevezőben ⟶ véges, különben szakaszos') },
      { say: 'A 0,999 és így tovább pontosan 1.', show: sor('purple', '2', `0,${SZ('9')} = 1`) },
      { say: 'Az irracionális szám tizedes alakja végtelen és nem szakaszos. A helyét a szomszédos négyzetszámokkal zárod közre.', show: sor('indigo', '3', 'irracionális: végtelen, nem szakaszos      49 &lt; 50 &lt; 64 ⟶ 7 &lt; √50 &lt; 8') },
      { say: 'Az abszolútérték távolság, ezért sosem negatív. Az x mínusz a abszolútértéke az x távolsága az a-tól.', show: sor('green', '4', '|x − a| = x távolsága az a-tól   ·   |x| ≥ 0') },
      { say: 'A következő videóban érettségi feladatokon gyakorolsz, utána pedig a normálalakkal folytatjuk. Ügyes voltál, szia!', show: eredmeny('Jöhet a normálalak! 💪') },
    ] },
  ],
};
