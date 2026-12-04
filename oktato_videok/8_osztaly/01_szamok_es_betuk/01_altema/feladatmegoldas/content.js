// 8. osztály · I. Számok és betűk · 1. Logikai feladatok · FELADATMEGOLDÁS
// Forrás: skillup-academy/src/components/math/grade-8/szamok-es-betuk/logika-feladatok (LogicQuiz.tsx)
// Párja: ../tananyag (a tananyagvideó). Ennek a példáit itt nem ismételjük.
//
// Egy feladat menete: feladatkártya (feladat) → ⏸ szünet (szunet + a lépésen pause: 5 → a gép 5 mp csendet tesz a hangba)
//   → megoldás lépésenként → válasz (valasz) → tipikus hiba (áthúzva).
// A dia hangfájlja: NN.mp3 (NN = a dia sorszáma), az 1. dia a kamerás bevezető (01.mp4).

const cipo = require('../../../../engine/cipo');
const PAUSE = 5;
const SZUNET = (say) => ({ say: say || 'Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: PAUSE,
  show: { t: 'szunet', sec: PAUSE } });

module.exports = {
  id: '8_01_logikai_feladatok_feladatmegoldas',
  course: '8. osztály · I. Számok és betűk',
  lesson: 'Logikai feladatok – feladatmegoldás',
  theme: 'blue',
  // 01. dia – személyes bevezető (kamerába, 01.mp4); a feliratok a kép jobb oldalán jelennek meg
  bevezeto: [
    { say: 'Sziasztok! István vagyok. Az előző videóban megtanultuk, mi az a matematikai állítás, hogyan kell helyesen tagadni, és mi az a skatulya-elv. Most gyakorolunk!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kilenc feladatot oldunk meg, a könnyebbektől a nehezebbek felé. Minden feladatnál megjelenik egy ilyen jel: ilyenkor állítsd meg a videót, és próbáld meg először egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.7 }] },
    { say: 'Lesznek feladatok az állításokról és a tagadásról, az „és” meg a „vagy” használatáról, a skatulya-elvről, és a végén újra ellátogatunk a lovagok szigetére.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Állítások és tagadás', szo: 'állításokról' },
        { html: 'ÉS, VAGY, igazságtábla', szo: '„és”' },
        { html: 'Skatulya-elv, legrosszabb eset', szo: 'skatulya' },
        { html: 'Lovagok és lókötők', szo: 'lovagok' }] } },
    { say: 'A legvégén egy kihívás-feladat is vár rátok. Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.3 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1 ------------------------------------------------------------------ kamerás bevezető
    { kamera: true, kicker: '8. osztály · I. Számok és betűk · 1. lecke', title: 'Logikai feladatok – feladatmegoldás', steps: [] },

    // 2 ------------------------------------------------------------------ 1. feladat
    {
      kicker: 'Állítások',
      title: '1. feladat: Állítás vagy nem?',
      steps: [
        { say: 'Kezdjük egy bemelegítővel! Itt van négy mondat. Döntsd el mindegyikről, hogy állítás-e. És ha állítás, akkor igaz vagy hamis?',
          show: { t: 'feladat', n: 1, szint: 1, html: 'Állítás-e? Ha igen, igaz vagy hamis?\na)  „A 18 osztható 4-gyel.”\nb)  „Oldd meg a házi feladatot!”\nc)  „Egyetlen prímszám sem páros.”\nd)  x + 3 = 7' } },
        SZUNET(),
      ],
    },
    // 3 ------------------------------------------------------------------
    {
      kicker: 'Állítások',
      title: 'Megoldás: állítás vagy nem?',
      steps: [
        { say: 'Na, nézzük! Az a): a 18 osztható 4-gyel. Ez állítás, de hamis, mert 18 osztva 4-gyel 4, és marad 2.',
          show: { t: 'line', tone: 'red', icon: 'H', html: 'a)  „A 18 osztható 4-gyel.”   18 : 4 = 4, maradék 2', badge: 'Hamis' } },
        { say: 'A b) felszólítás. Ennek nincs igazságértéke, tehát nem állítás.',
          show: { t: 'line', tone: 'amber', icon: '!', html: 'b)  „Oldd meg a házi feladatot!”', badge: 'Nem állítás' } },
        { say: 'A c) a csapda! Egyetlen prímszám sem páros. Ez állítás, de hamis, mert a 2 páros, és prímszám is. Az egyetlen páros prím.',
          show: { t: 'line', tone: 'red', icon: 'H', html: 'c)  „Egyetlen prímszám sem páros.”   A <b>2</b> páros prím!', badge: 'Hamis' } },
        { say: 'A d) pedig: x plusz 3 egyenlő 7. Amíg nem tudjuk, mi az x, addig nem dönthető el, hogy igaz-e. Ha x 4, akkor igaz, ha x 5, akkor hamis. Ezért ez nem állítás.',
          show: { t: 'line', tone: 'amber', icon: '?', html: 'd)  x + 3 = 7   x = 4: igaz, x = 5: hamis', badge: 'Nem állítás' } },
        { say: 'Jegyezd meg: ha egy mondatban ismeretlen van, és nem tudjuk, mi az értéke, akkor még nem állítás.',
          show: { t: 'note', html: 'Ismeretlennel (x) a mondat még <b>nem állítás</b>.' } },
      ],
    },

    // 4 ------------------------------------------------------------------ 2. feladat
    {
      kicker: 'Tagadás',
      title: '2. feladat: Tagadd!',
      steps: [
        { say: 'Második feladat. Fogalmazd meg ennek a két állításnak a tagadását! Az első: Péter 14 évesnél idősebb. A második: minden nyolcadikos szereti a csokit.',
          show: { t: 'feladat', n: 2, szint: 1, html: 'Mondd ki a tagadásukat!\na)  „Péter 14 évesnél idősebb.”\nb)  „Minden 8.-os szereti a csokit.”' } },
        SZUNET(),
      ],
    },
    // 5 ------------------------------------------------------------------
    {
      kicker: 'Tagadás',
      title: 'Megoldás: tagadás',
      steps: [
        { say: 'Sokan azt mondják, hogy a tagadás: Péter 14 évesnél fiatalabb. De ez nem jó! Mi van, ha Péter éppen 14 éves? Akkor egyik mondat sem igaz.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'a)  <s>„Péter 14 évesnél fiatalabb.”</s>', badge: 'És ha pont 14?' } },
        { say: 'A helyes tagadás: Péter nem idősebb 14 évesnél, vagyis legfeljebb 14 éves.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'a)  „Péter <b>legfeljebb</b> 14 éves.”   (életkor ≤ 14)' } },
        { say: 'A b) is csapda. Nem az a tagadás, hogy egyetlen nyolcadikos sem szereti a csokit. Ahhoz, hogy a „minden” hamis legyen, elég egyetlen kivétel.',
          show: { t: 'line', tone: 'red', icon: '✗', html: 'b)  <s>„Egyetlen 8.-os sem szereti a csokit.”</s>' } },
        { say: 'Tehát a tagadás: van olyan nyolcadikos, aki nem szereti a csokit.',
          show: { t: 'line', tone: 'green', icon: '✓', html: 'b)  „<b>Van olyan</b> 8.-os, aki <b>nem</b> szereti a csokit.”' } },
        { say: 'Ne feledd: a tagadás nem az ellentét!',
          show: { t: 'note', html: 'A tagadás <b>nem az ellentét</b>!' } },
      ],
    },

    // 6 ------------------------------------------------------------------ 3. feladat
    {
      kicker: 'ÉS és VAGY',
      title: '3. feladat: Tagadd az ÉS-t!',
      steps: [
        { say: 'Harmadik feladat, ez már egy kicsit nehezebb. Tagadjuk ezt az állítást: x nagyobb, mint 5, és x kisebb, mint 12.',
          show: { t: 'feladat', n: 3, szint: 2, html: 'Tagadd: „<b>x > 5</b>  ÉS  <b>x < 12</b>”' } },
        SZUNET(),
        { say: 'Rajzoljuk fel egy számegyenesre!',
          show: { t: 'szamegyenes', id: 'n', from: 0, to: 16, big: [5, 12] } },
        { say: 'Az eredeti állítás azokra a számokra igaz, amelyek 5 és 12 között vannak. Az 5 és a 12 nincs benne, ezért üres karikát rajzolunk.',
          show: { t: 'do', id: 'n', szakasz: [{ a: 5, b: 12, za: false, zb: false, tone: 'blue', szint: 1 }], tags: [{ x: 8.5, szint: 1, text: '5 < x < 12', tone: 'blue' }] } },
        { say: 'A tagadása minden más szám: ami legfeljebb 5, vagy ami legalább 12. Most az 5 és a 12 is benne van, ezért teli a karika.',
          show: { t: 'do', id: 'n', szakasz: [{ a: null, b: 5, zb: true, tone: 'red' }, { a: 12, b: null, za: true, tone: 'red' }] } },
        { say: 'Tehát a tagadás: x kisebb vagy egyenlő, mint 5, vagy x nagyobb vagy egyenlő, mint 12. Figyeld meg: az „és”-ből „vagy” lett!',
          show: { t: 'valasz', html: 'x ≤ 5  <b>VAGY</b>  x ≥ 12' } },
      ],
    },

    // 7 ------------------------------------------------------------------ 4. feladat
    {
      kicker: 'ÉS és VAGY',
      title: '4. feladat: Melyik szám az?',
      steps: [
        { say: 'Negyedik feladat. Melyik kétjegyű számok oszthatók 5-tel, és a számjegyeik összege 6? Mind a kettőnek teljesülnie kell!',
          show: { t: 'feladat', n: 4, szint: 2, html: 'Melyik kétjegyű szám osztható <b>5-tel</b>  ÉS  a számjegyeinek összege <b>6</b>?' } },
        SZUNET(),
      ],
    },
    // 8 ------------------------------------------------------------------
    {
      kicker: 'ÉS és VAGY',
      title: 'Megoldás: melyik szám az?',
      steps: [
        { say: 'Nem kell mind a kilencven kétjegyű számot végignézni! Az 5-tel osztható számok 0-ra vagy 5-re végződnek.',
          show: { t: 'line', tone: 'blue', icon: '1', html: '5-tel osztható ⟹ az utolsó jegy <b>0</b> vagy <b>5</b>' } },
        { say: 'Ha 0 az utolsó jegy, akkor az első jegynek 6-nak kell lennie, hogy az összeg 6 legyen. Ez a 60.',
          show: { t: 'line', tone: 'indigo', icon: '2', html: '_0:   ? + 0 = 6  ⟹  <b>60</b>' } },
        { say: 'Ha 5 az utolsó jegy, akkor az első jegy 1, mert 1 meg 5 az 6. Ez a 15.',
          show: { t: 'line', tone: 'indigo', icon: '3', html: '_5:   ? + 5 = 6  ⟹  <b>15</b>' } },
        { say: 'Tehát két ilyen szám van: a 15 és a 60. Ellenőrizzük: mindkettő osztható 5-tel, és a számjegyek összege 6.',
          show: { t: 'valasz', html: '<b>15</b> és <b>60</b>' } },
        { say: 'Tipp: „és” esetén előbb a legszigorúbb feltétellel szűkítsünk, így sokkal kevesebb számot kell megnézni!',
          show: { t: 'note', html: 'Előbb az egyik feltétellel szűkíts, aztán ellenőrizd a másikat!' } },
      ],
    },

    // 9 ------------------------------------------------------------------ 5. feladat
    {
      kicker: 'ÉS és VAGY',
      title: '5. feladat: Igaz vagy hamis?',
      steps: [
        { say: 'Ötödik feladat. Az A állítás igaz, a B állítás hamis. Mi az igazságértéke ennek: A és B, vagy A?',
          show: { t: 'feladat', n: 5, szint: 2, html: '<b>A</b> igaz, <b>B</b> hamis.\nIgaz vagy hamis:  ( A  ÉS  B )  VAGY  A ?' } },
        SZUNET(),
      ],
    },
    // 10 -----------------------------------------------------------------
    {
      kicker: 'ÉS és VAGY',
      title: 'Megoldás: igaz vagy hamis?',
      steps: [
        { say: 'Mint a műveleti sorrendnél: először a zárójelet számoljuk ki. A és B: igaz és hamis. Az „és” csak akkor igaz, ha mindkettő igaz, tehát ez hamis.',
          show: { t: 'line', tone: 'indigo', icon: '1', html: 'A ÉS B  =  I ÉS H  =  <b>H</b>' } },
        { say: 'Most jön a „vagy”: hamis vagy A, azaz hamis vagy igaz. A „vagy” már akkor igaz, ha legalább az egyik igaz, tehát ez igaz.',
          show: { t: 'line', tone: 'cyan', icon: '2', html: 'H VAGY A  =  H VAGY I  =  <b>I</b>' } },
        { say: 'Az egész kifejezés tehát igaz.',
          show: { t: 'valasz', html: 'Igaz (I)' } },
      ],
    },
    // 11 -----------------------------------------------------------------
    {
      kicker: 'ÉS és VAGY',
      title: 'Bónusz: mindig A?',
      steps: [
        { say: 'Egy bónuszkérdés: mi lenne, ha A és B más értéket kapna? Töltsük ki az igazságtáblázatot mind a négy esetre!',
          show: { t: 'thead', cells: ['A', 'B', 'A ÉS B', '(A ÉS B) VAGY A'] } },
        { say: 'Ha mindkettő igaz: az „és” igaz, és az egész is igaz.',
          show: { t: 'trow', cells: ['I', 'I', 'I', 'I'] } },
        { say: 'Ha A igaz, B hamis, ezt az előbb számoltuk ki: igaz.',
          show: { t: 'trow', cells: ['I', 'H', 'H', 'I'] } },
        { say: 'Ha A hamis, akkor az „és” is hamis, és a „vagy” is hamis, mindegy, mi a B.',
          show: [{ t: 'trow', cells: ['H', 'I', 'H', 'H'] }, { t: 'trow', cells: ['H', 'H', 'H', 'H'] }] },
        { say: 'Nézd meg az első és az utolsó oszlopot: pontosan ugyanazok! Ez a hosszú kifejezés mindig ugyanannyit ér, mint az A.',
          show: { t: 'note', html: 'Az utolsó oszlop = az <b>A</b> oszlop!' } },
      ],
    },

    // 12 -----------------------------------------------------------------6. feladat
    {
      kicker: 'Skatulya-elv',
      title: '6. feladat: A hét napjai',
      steps: [
        { say: 'Jöjjön a skatulya-elv! Hatodik feladat: egy 15 fős csoportban legalább hányan születtek a hétnek ugyanazon a napján? Biztosan, akármilyen is a csoport.',
          show: { t: 'feladat', n: 6, szint: 2, html: '15 ember között <b>legalább</b> hányan születtek a hét <b>ugyanazon a napján</b>?' } },
        SZUNET(),
      ],
    },
    // 13 -----------------------------------------------------------------
    {
      kicker: 'Skatulya-elv',
      title: 'Megoldás: a hét napjai',
      steps: [
        { say: 'A skatulyák most a hét napjai, ebből hét van. Osszuk szét az embereket a lehető legegyenletesebben!',
          show: { t: 'skatulya', id: 'nap', h: 420, boxes: ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'],
            items: ['🧒', '👧', '🧑', '👦', '🧒', '👧', '🧑', '👦', '🧒', '👧', '🧑', '👦', '🧒', '👧', '🧑'] } },
        { say: 'Az első hét ember mind más napra kerül.',
          show: { t: 'do', id: 'nap', drop: [0, 1, 2, 3, 4, 5, 6] } },
        { say: 'A következő hét ember is egyenletesen: így minden napra pontosan két ember jut. Ez már tizennégy.',
          show: { t: 'do', id: 'nap', drop: [0, 1, 2, 3, 4, 5, 6] } },
        { say: 'A tizenötödik ember akárhová kerül, ott már hárman lesznek!',
          show: { t: 'do', id: 'nap', drop: [2], hl: [2], tone: 'red', tag: { box: 2, text: '3 fő!' } } },
        { say: 'Röviden: 15 egyenlő 2-szer 7 plusz 1. Így legalább hárman születtek ugyanazon a napon.',
          show: { t: 'valasz', html: '15 = 2 · 7 + 1  ⟹  legalább <b>3</b> ember' } },
      ],
    },

    // 14 ----------------------------------------------------------------- 7. feladat
    {
      kicker: 'Legrosszabb eset',
      title: '7. feladat: Golyók a dobozban',
      steps: [
        { say: 'Hetedik feladat, ebben három kérdés is van. Egy dobozban 7 piros, 5 kék és 3 zöld golyó van. Hányat kell vaktában kihúzni, hogy biztosan legyen köztük két azonos színű? Hogy biztosan legyen kék? És hogy mindhárom színből legyen legalább egy?',
          show: { t: 'feladat', n: 7, szint: 2, html: 'A dobozban <b class="c-red">7 piros</b>, <b class="c-blue">5 kék</b>, <b class="c-green">3 zöld</b> golyó van.\nHányat kell kihúzni, hogy <b>biztosan</b> legyen köztük\na)  2 azonos színű,   b)  kék,   c)  mindhárom szín?' } },
        SZUNET(),
      ],
    },
    // 15 -----------------------------------------------------------------
    {
      kicker: 'Legrosszabb eset',
      title: 'Megoldás: a) két azonos színű',
      steps: [
        { say: 'Az a) kérdés a skatulya-elv. Három szín van, ez három skatulya. A legrosszabb esetben az első három golyó mind különböző színű.',
          show: [{ t: 'line', tone: 'amber', icon: '💡', html: '3 szín = 3 skatulya' },
            { t: 'huzas', id: 'ga', h: 360, balls: { '🔴': 7, '🔵': 5, '🟢': 3 } }] },
        { say: 'Piros, kék, zöld. Még nincs két egyforma.',
          show: { t: 'do', id: 'ga', draw: [['🔴', 1], ['🔵', 1], ['🟢', 1]] } },
        { say: 'A negyedik golyó viszont akármilyen színű, valamelyikkel párt alkot.',
          show: { t: 'do', id: 'ga', draw: [['🔴', 1]], hl: true, tone: 'green', tag: 'pár!' } },
        { say: 'Tehát négy golyó elég.',
          show: { t: 'valasz', html: 'a)  3 + 1 = <b>4</b> golyó' } },
      ],
    },
    // 16 -----------------------------------------------------------------
    {
      kicker: 'Legrosszabb eset',
      title: 'Megoldás: b) biztosan kék',
      steps: [
        { say: 'A b) kérdés: biztosan legyen kék. A legrosszabb esetben, amíg lehet, nem kéket húzunk.',
          show: { t: 'huzas', id: 'gb', h: 380, balls: { '🔴': 7, '🔵': 5, '🟢': 3 } } },
        { say: 'Kihúzzuk mind a 7 pirosat, és mind a 3 zöldet. Ez 10 golyó, és még egy kék sincs!',
          show: { t: 'do', id: 'gb', draw: [['🔴', 7], ['🟢', 3]] } },
        { say: 'De most már csak kék maradt, a tizenegyedik golyó biztosan kék.',
          show: { t: 'do', id: 'gb', draw: [['🔵', 1]], hl: true, tone: 'green', tag: 'kék!' } },
        { say: 'Tehát 7 plusz 3 plusz 1, az 11 golyó.',
          show: { t: 'valasz', html: 'b)  7 + 3 + 1 = <b>11</b> golyó' } },
      ],
    },
    // 17 -----------------------------------------------------------------
    {
      kicker: 'Legrosszabb eset',
      title: 'Megoldás: c) mindhárom szín',
      steps: [
        { say: 'És a c): mindhárom színből legyen legalább egy. Mi a legrosszabb eset? Az, ha a két legnagyobb csoportot húzzuk ki először.',
          show: { t: 'huzas', id: 'gc', h: 380, balls: { '🔴': 7, '🔵': 5, '🟢': 3 } } },
        { say: 'Mind a 7 piros, és mind az 5 kék. Ez 12 golyó, és még egy zöld sincs köztük.',
          show: { t: 'do', id: 'gc', draw: [['🔴', 7], ['🔵', 5]] } },
        { say: 'A tizenharmadik golyó már csak zöld lehet, és ezzel mindhárom szín megvan.',
          show: { t: 'do', id: 'gc', draw: [['🟢', 1]], hl: true, tone: 'green', tag: 'mind a 3!' } },
        { say: 'Tehát 7 plusz 5 plusz 1, az 13 golyó. Figyelj: a két legnagyobb csoportot kell összeadni, nem a két legkisebbet!',
          show: [{ t: 'valasz', html: 'c)  7 + 5 + 1 = <b>13</b> golyó' }] },
      ],
    },

    // 18 ----------------------------------------------------------------- 8. feladat
    {
      kicker: 'Legrosszabb eset',
      title: '8. feladat: Cipők a sötétben',
      steps: [
        { say: 'Most jönnek a nehezebb feladatok! Nyolcadik feladat. A szekrényben 10 pár fekete és 10 pár barna cipő van összekeverve, és sötét van. Hány cipőt kell kivenni, hogy biztosan legyen köztük egy hordható pár? Vagyis egy bal és egy jobb cipő, ugyanabból a színből.',
          show: { t: 'feladat', n: 8, szint: 3, html: '<b>10 pár fekete</b> és <b>10 pár barna</b> cipő van összekeverve (40 db).\nHányat kell kivenni, hogy <b>biztosan</b> legyen egy <b>hordható pár</b>\n(egy bal és egy jobb, azonos színű)?' } },
        SZUNET(),
      ],
    },
    // 19 -----------------------------------------------------------------
    {
      kicker: 'Legrosszabb eset',
      title: 'Megoldás: cipők a sötétben',
      steps: [
        { say: 'Aki a zoknis feladatra gondolt, az most azt mondhatja: két szín, plusz egy, az három. De ez itt nem igaz! A zoknik egyformák, a cipőknél viszont a bal meg a jobb is számít. Két bal cipő nem pár.',
          show: { t: 'line', tone: 'red', icon: '✗', html: '<s>2 szín + 1 = 3</s>   Két bal cipő nem pár!' } },
        { say: 'Nézzük a legrosszabb esetet!',
          show: { t: 'huzas', id: 'ci', h: 540, size: 56, cols: 8, outCols: 7, label: 'a szekrény', countLabel: 'Kivéve',
            balls: { fb: 10, fj: 10, bb: 10, bj: 10 },
            look: { fb: cipo('black', 'bal'), fj: cipo('black', 'jobb'), bb: cipo('brown', 'bal'), bj: cipo('brown', 'jobb') },
            nevek: { fb: 'fekete bal', fj: 'fekete jobb', bb: 'barna bal', bj: 'barna jobb' } } },
        { say: 'Nagyon pechesek vagyunk: mindig csak bal cipőt veszünk ki. Mind a 10 fekete balt, és mind a 10 barna balt. Ez 20 cipő, és egyetlen pár sincs köztük!',
          show: { t: 'do', id: 'ci', draw: [['fb', 10], ['bb', 10]] } },
        { say: 'A szekrényben már csak jobb cipők maradtak. A huszonegyedik cipő tehát biztosan jobb, és bármilyen színű, van hozzá bal pár.',
          show: { t: 'do', id: 'ci', draw: [['fj', 1]], hl: true, tone: 'green', tag: 'pár!' } },
        { say: 'Tehát 21 cipőt kell kivenni.',
          show: { t: 'valasz', html: '20 + 1 = <b>21</b> cipő' } },
      ],
    },

    // 20 ----------------------------------------------------------------- 9. feladat
    {
      kicker: 'Lovagok és lókötők',
      title: '9. feladat: Ki kicsoda?',
      steps: [
        { say: 'És az utolsó feladat: visszatérünk a lovagok és lókötők szigetére. Emlékeztek: a lovagok mindig igazat mondanak, a lókötők mindig hazudnak.',
          show: { t: 'chips', items: [{ tone: 'green', html: '🛡️ <b>Lovag</b>: mindig igazat mond' }, { tone: 'red', html: '🎭 <b>Lókötő</b>: mindig hazudik' }] } },
        { say: 'A azt mondja: B lókötő. B pedig azt mondja: mindketten lovagok vagyunk. Ki kicsoda?',
          show: { t: 'feladat', n: 9, szint: 3, html: 'A:  „B lókötő.”\nB:  „Mindketten lovagok vagyunk.”\nKi lovag, és ki lókötő?' } },
        SZUNET(),
      ],
    },
    // 21 -----------------------------------------------------------------
    {
      kicker: 'Lovagok és lókötők',
      title: 'Megoldás: ki kicsoda?',
      steps: [
        { say: 'Válasszuk szét az eseteket! B vagy lovag, vagy lókötő. Nézzük meg mindkettőt.',
          show: [{ t: 'feladat', n: 9, szint: 3, html: 'A:  „B lókötő.”     B:  „Mindketten lovagok vagyunk.”' },
            { t: 'esetek', id: 'e', h: 330, cols: [{ cim: '1. eset: B lovag', tone: 'blue' }, { cim: '2. eset: B lókötő', tone: 'purple' }] }] },
        { say: 'Első eset: B lovag. Akkor igazat mond, tehát mindketten lovagok, vagyis A is lovag.',
          show: { t: 'do', id: 'e', col: 0, html: 'B igazat mond ⟹ A is lovag' } },
        { say: 'De ha A lovag, akkor ő is igazat mond, vagyis B lókötő. Pedig azt mondtuk, B lovag. Ez ellentmondás!',
          show: { t: 'do', id: 'e', col: 0, html: 'A igazat mond ⟹ B lókötő', jel: 'x' } },
        { say: 'Második eset: B lókötő. Akkor hazudik, és tényleg nem igaz, hogy mindketten lovagok. Eddig rendben.',
          show: { t: 'do', id: 'e', col: 1, html: 'B hazudik ⟹ nem mindketten lovagok ✓' } },
        { say: 'A azt mondta, hogy B lókötő. Ez igaz, tehát A igazat mondott, A lovag. Nincs ellentmondás.',
          show: { t: 'do', id: 'e', col: 1, html: 'A igazat mond ⟹ A lovag', jel: 'ok' } },
        { say: 'A megoldás: A lovag, B lókötő.',
          show: { t: 'valasz', html: 'A: <b>lovag</b> 🛡️    B: <b>lókötő</b> 🎭' } },
      ],
    },

    // 22 ----------------------------------------------------------------- összefoglalás + házi kihívás
    {
      kicker: 'Összefoglalás',
      title: 'Mit gyakoroltunk?',
      steps: [
        { say: 'Ügyesek voltatok! Nézzük, mit gyakoroltunk.' },
        { say: 'A tagadás nem az ellentét. Az „és” tagadásából „vagy” lesz.',
          show: { t: 'line', tone: 'amber', icon: '1', html: '<b>Tagadás:</b> nem az ellentét!  ÉS ⟶ VAGY' } },
        { say: 'A skatulya-elvnél és a „biztosan” kérdéseknél mindig a legrosszabb esetre gondolj.',
          show: { t: 'line', tone: 'green', icon: '2', html: '<b>„Biztosan”:</b> gondolj a legrosszabb esetre!' } },
        { say: 'A fejtörőknél pedig válaszd szét az eseteket, és keresd az ellentmondást.',
          show: { t: 'line', tone: 'purple', icon: '3', html: '<b>Fejtörők:</b> esetszétválasztás, ellentmondás' } },
        { say: 'És végül a beígért kihívás! Egy 5 feladatos versenyen minden feladat 1 pontot ér, tehát 0 és 5 pont között lehet a pontszám. Legalább hány versenyző kell ahhoz, hogy biztosan legyen három, akinek ugyanannyi a pontja? Oldd meg, és ellenőrizd a DiákZóna kvízében! Sziasztok!',
          show: { t: 'feladat', cim: '🏆 Házi kihívás', szint: 3, tone: 'purple', html: 'Egy 5 feladatos versenyen 0–5 pont lehet.\nHány versenyző kell, hogy <b>biztosan</b> legyen <b>3</b> azonos pontszámú?' } },
      ],
    },
  ],
};
