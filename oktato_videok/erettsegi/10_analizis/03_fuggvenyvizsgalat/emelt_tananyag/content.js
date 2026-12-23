// Érettségi · Emelt szint · 10. Analízis · 10.3 Függvényvizsgálat és szélsőérték-feladatok (CSAK EMELT) · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/10-analizis/03-fuggvenyvizsgalat (theory.tsx, examples.tsx); weboldal-kulcs: e-fuggvenyvizsgalat.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: a deriválási szabályok – 10.2; a 2020. máj. emelt 9. b) (jegyár, maximális bevétel) – 7.2 E FM;
// a függvényjellemzés deriválás nélkül (paritás, korlátosság, konvexitás) – 8.4 E.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak103.js (vizsgalat, karton), ../../../08_fuggvenyek/grafikon.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');
const F = require('../abrak103');

const telj = (e) => ({ ...e, teljes: true });
const K = (x, k) => `${x}<sup>${k}</sup>`;
const N = (x) => K(x, 2);
const D1 = 'f′(x)', D2 = 'f″(x)';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const TABLA = (id, o, leiras, sz) => telj(A.abra(id, F.vizsgalat({ sz: sz || 1100, ...o }), leiras));
const ZOLD = '#c9f0dc', PIROS = '#fbd0d6';

// ---- 3. dia: f(x) = x³ − 3x + 1 és a deriváltja ----
const MON = G.koord({ from: -2.5, to: 2.5, lo: -3, hi: 5, sz: 620,
  gorbek: [{ k: 'f', f: (x) => x ** 3 - 3 * x + 1, szin: 'lila', nev: 'f', nevX: 2.05 }, { k: 'd', f: (x) => 3 * x * x - 3, szin: 'kek', szag: true, nev: 'f′', nevX: 1.55 }],
  pontok: [{ k: 'mx', x: -1, y: 3, szin: 'piros', cimke: '(−1; 3)', bal: true }, { k: 'mn', x: 1, y: -1, szin: 'kek', cimke: '(1; −1)', fent: false }],
  sav: [{ k: 'n1', x1: -2.5, x2: -1, szin: ZOLD }, { k: 'cs', x1: -1, x2: 1, szin: PIROS }, { k: 'n2', x1: 1, x2: 2.5, szin: ZOLD }] });

// ---- 4. dia: x³ – vízszintes érintő, mégsincs szélsőérték ----
const NYEREG = G.koord({ from: -2, to: 2, lo: -3, hi: 3, sz: 560,
  gorbek: [{ k: 'f', f: (x) => x ** 3, szin: 'lila', nev: 'x³', nevX: 1.25 }],
  pontok: [{ k: 'o', x: 0, y: 0, szin: 'piros', cimke: 'nyeregpont', fent: false }],
  vonalak: [{ k: 'e', x1: -1.6, y1: 0, x2: 1.6, y2: 0, szin: 'sarga', szag: false }] });

// ---- 6–7. dia: f(x) = x³ − 6x² + 9x + 2 ----
const fM = (x) => x ** 3 - 6 * x * x + 9 * x + 2;
const MINTA = G.koord({ from: -0.5, to: 4.5, lo: -1, hi: 8, sz: 600,
  gorbek: [{ k: 'f', f: fM, szin: 'lila', nev: 'f', nevX: 3.9 }],
  pontok: [{ k: 'mx', x: 1, y: 6, szin: 'piros', cimke: 'max (1; 6)' }, { k: 'mn', x: 3, y: 2, szin: 'kek', cimke: 'min (3; 2)', fent: false },
    { k: 'in', x: 2, y: 4, szin: 'sarga', cimke: '(2; 4)' }],
  vonalak: [{ k: 'e', x1: 0.8, y1: 7.6, x2: 3.2, y2: 0.4, szin: 'sarga', szag: false }],
  sav: [{ k: 'kk', x1: -0.5, x2: 2, szin: '#e6dcff' }, { k: 'kv', x1: 2, x2: 4.5, szin: '#dbe6ff' }] });

// ---- 6. dia: x + 4/x, második derivált teszt ----
const HIP = G.koord({ from: -6, to: 6, lo: -8, hi: 8, lepes: 2, sz: 600,
  gorbek: [{ k: 'f', f: (x) => (Math.abs(x) < 1e-9 ? NaN : x + 4 / x), szin: 'lila', nev: 'f', nevX: 4.6 }],
  pontok: [{ k: 'mn', x: 2, y: 4, szin: 'kek', cimke: 'min (2; 4)', fent: false }, { k: 'mx', x: -2, y: -4, szin: 'piros', cimke: 'max (−2; −4)', bal: true }] });

// ---- 9. dia: zárt intervallum ----
const fZ = (x) => x ** 3 - 3 * x * x - 9 * x + 5;
const ZART = G.koord({ from: -2.5, to: 4.5, lo: -25, hi: 13, lepesX: 1, lepesY: 5, sz: 600,
  gorbek: [{ k: 'f', f: fZ, from: -2, to: 4, szin: 'lila', nev: 'f', nevX: 4.05 }],
  pontok: [{ k: 'a', x: -2, y: 3, szin: 'sarga', cimke: '(−2; 3)', bal: true, fent: false }, { k: 'mx', x: -1, y: 10, szin: 'piros', cimke: '(−1; 10)' },
    { k: 'mn', x: 3, y: -22, szin: 'kek', cimke: '(3; −22)', bal: true }, { k: 'b', x: 4, y: -15, szin: 'sarga', cimke: '(4; −15)', bal: true }],
  sav: [{ k: 'iv', x1: -2, x2: 4, szin: '#fff1c7' }] });

// ---- 11–12. dia: a fejtörő ----
const KARTON = F.karton({ a: 30, x: 5, sz: 640 });


module.exports = {
  id: 'erettsegi_10_3_emelt_fuggvenyvizsgalat',
  course: 'Érettségi · Emelt szint · 10. Analízis',
  lesson: 'Függvényvizsgálat és szélsőérték-feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a derivált legfontosabb alkalmazása jön: a függvényvizsgálat és a szélsőérték-feladatok.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy 30-szor 30 centiméteres kartonlap sarkaiból egyforma négyzeteket vágunk ki, és a széleket felhajtva nyitott dobozt készítünk. Mekkora négyzeteket vágj ki, hogy a doboz a lehető legtöbbet fogadja be?',
      show: [{ t: 'emoji', e: '📦', at: 0.1 }, { t: 'iras', text: '30 × 30 cm  →  V = max?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a videó második felében kiszámoljuk, deriválással.',
      show: [{ t: 'emoji', e: '✂️', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'A témák: monotonitás és szélsőérték a deriváltból, konvexitás, a teljes függvényvizsgálat, és a szöveges szélsőérték-feladatok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Monotonitás, szélsőérték', szo: 'monotonitás' }, { html: 'Konvexitás', szo: 'konvexitás' },
        { html: 'Teljes függvényvizsgálat', szo: 'teljes' }, { html: 'Szélsőérték-feladatok', szo: 'szöveges' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 10.3', title: 'Függvényvizsgálat és szélsőérték-feladatok', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Ez a téma csak az emelt szintű érettségin szerepel, de ott szinte minden évben. Az utolsó hét év tizenhárom feladatsorából tizenegyben volt deriválásos szélsőérték.',
        show: kiemelt('purple', 'Csak emelt szint – de szinte mindig', '13 emelt feladatsorból 11-ben (2020–2026), többnyire egy II. részes feladat 5–12 pontos része') },
      { say: 'Kétféle feladat jön. Az egyik egy adott függvény vizsgálata: hol nő, hol csökken, hol van szélsőértéke, merre görbül.', show: sor('blue', '1', 'függvényvizsgálat: monotonitás, szélsőérték, konvexitás, inflexió') },
      { say: 'A másik egy szöveges feladat: doboz, kerítés, henger, bevétel, költség. Ezt neked kell függvénnyé alakítanod, és a maximumát vagy a minimumát megkeresned.', show: sor('green', '2', 'szöveges szélsőérték-feladat: doboz, kerítés, henger, bevétel, idő') },
      { say: 'A legtöbb pont egy mondaton múlik: az f vessző egyenlő nulla még nem elég! Mindig igazolnod kell, hogy ott tényleg maximum vagy minimum van.',
        show: jegyzet('f′(x) = 0 egyedül <b>nem</b> elég: a max / min jelleget mindig igazold!') },
    ] },
    // 3
    { kicker: 'Monotonitás', title: 'A derivált előjele és a monotonitás', steps: [
      { say: 'A derivált az érintő meredeksége. Ha az érintő felfelé mutat, a függvény nő. Nézzük az x a köbön mínusz 3x plusz 1 függvényt!',
        show: [GR('m', MON, 'az f függvény és a deriváltja egy koordináta-rendszerben, a növő és csökkenő szakaszok színezve'), cs('m', { mutat: ['f'] }), sor('blue', '1', `f(x) = ${K('x', 3)} − 3x + 1`)] },
      { say: 'A deriváltja 3x négyzet mínusz 3. Ez egy parabola, a gyökei mínusz 1 és 1.',
        show: [cs('m', { mutat: ['d'] }), sor('purple', '2', `${D1} = 3${N('x')} − 3 = 3(x + 1)(x − 1)`)] },
      { say: 'Ahol a derivált pozitív, ott a függvény szigorúan nő: mínusz 1 előtt és 1 után. Ahol negatív, ott szigorúan csökken: mínusz 1 és 1 között.',
        show: [cs('m', { mutat: ['n1', 'cs', 'n2'] }), kiemelt('green', 'A szabály', `${D1} &gt; 0  ⟶  f szigorúan <b>nő</b>;      ${D1} &lt; 0  ⟶  f szigorúan <b>csökken</b>`)] },
      { say: 'Ahol a derivált nulla, ott vízszintes az érintő. Itt a mínusz 1-nél hegycsúcs van, az 1-nél völgy.', show: cs('m', { mutat: ['mx', 'mn'] }) },
      { say: 'Egy apró csapda: a két növekvő szakasz közé ne írj uniójelet! Külön-külön nő mindkettőn, de együtt nem, hiszen f mínusz 1 nagyobb, mint f 1.',
        show: jegyzet('nő: ]−∞; −1] és [1; ∞[ – <b>külön-külön</b>, uniójel nélkül!') },
    ] },
    // 4
    { kicker: 'Szélsőérték', title: 'Szükséges és elégséges feltétel', steps: [
      { say: 'Ha egy deriválható függvénynek egy belső pontban szélsőértéke van, ott a derivált nulla. Ez a szükséges feltétel.',
        show: [GR('n', NYEREG, 'az x köb grafikonja, az origóban vízszintes érintővel', 560), kiemelt('blue', 'Szükséges feltétel', `szélsőérték x₀-ban  ⟶  f′(x₀) = 0`)] },
      { say: 'De fordítva nem igaz! Az x a köbön deriváltja 3x négyzet, ez a nullában nulla. Az érintő vízszintes, mégsincs szélsőérték: a függvény végig nő. Ez nyeregpont.',
        show: [cs('n', { mutat: ['f', 'e', 'o'] }), sor('red', '!', `${K('x', 3)}:  f′(0) = 0, de f′(x) = 3${N('x')} ≥ 0  ⟶  nincs szélsőérték`)] },
      { say: 'Az elégséges feltétel az előjelváltás. Ha a derivált pluszból mínuszba vált, ott maximum van. Ha mínuszból pluszba, ott minimum.',
        show: kiemelt('purple', 'Elégséges feltétel: előjelváltás', 'f′ : + → −   ⟶   <b>maximum</b>;      f′ : − → +   ⟶   <b>minimum</b>;      nincs váltás  ⟶  nincs szélsőérték') },
      { say: 'Szorzatalakból gyorsan látszik: páratlan kitevős tényezőnél vált előjelet, párosnál nem. Az x mínusz 1 a négyzeten szor x mínusz 5 deriváltnál csak az 5-ben van szélsőérték, ott minimum.',
        show: sor('green', '1', `f′(x) = ${N('(x − 1)')}(x − 5):   x = 1-nél nincs váltás;   x = 5-nél − → +  ⟶  minimum`) },
      { say: 'És ne keverd: a szélsőérték helye egy x érték, a szélsőérték maga pedig az f x, a függvényérték.', show: jegyzet('hely: x₀   ·   érték: f(x₀)   –   a kérdés dönti el, melyiket kell megadni!') },
    ] },
    // 5
    { kicker: 'Kidolgozott példa', title: 'Monotonitás és szélsőérték táblázattal', steps: [
      { say: 'Vizsgáljuk meg az f x egyenlő x a köbön mínusz 6x négyzet plusz 9x plusz 2 függvényt! Először deriválunk.',
        show: sor('blue', '1', `f(x) = ${K('x', 3)} − 6${N('x')} + 9x + 2   ⟶   ${D1} = 3${N('x')} − 12x + 9`) },
      { say: 'A derivált nulla, ha x négyzet mínusz 4x plusz 3 nulla. A gyökök 1 és 3, a szorzatalak 3-szor x mínusz 1, szor x mínusz 3.',
        show: sor('purple', '2', `3${N('x')} − 12x + 9 = 0   ⟺   ${N('x')} − 4x + 3 = 0   ⟺   x = 1  vagy  x = 3;      ${D1} = 3(x − 1)(x − 3)`) },
      { say: 'Most jön a táblázat. A két gyök öt oszlopra bontja a számegyenest. A derivált egy felfelé nyíló parabola: a gyökök előtt pozitív, közöttük negatív, utánuk pozitív.',
        show: [TABLA('t', { pontok: ['1', '3'], sorok: [{ nev: D1, j: ['+', '0', '−', '0', '+'] }, { nev: 'f(x)', j: ['↗', '6', '↘', '2', '↗'] }, { nev: 'szélsőérték', j: ['', 'max', '', 'min', ''] }] },
          'függvényvizsgálati táblázat: a derivált előjele, a függvény menete és a szélsőértékek'), cs('t', { mutat: F.sorK(0, 5) })] },
      { say: 'A második sor a függvény menete: ahol plusz, ott nő, ahol mínusz, ott csökken. A pontokban kiszámoljuk a függvényértéket: f 1 egyenlő 6, f 3 egyenlő 2.',
        show: cs('t', { mutat: F.sorK(1, 5) }) },
      { say: 'Az 1-ben a derivált pluszból mínuszba vált: ez lokális maximum. A 3-ban mínuszból pluszba: lokális minimum.',
        show: cs('t', { mutat: [F.egyben(2, 5)], szin: [['c2_1', 'piros'], ['c2_3', 'kek']] }) },
    ] },
    // 6
    { kicker: 'Kidolgozott példa', title: 'A válasz és a grafikon', steps: [
      { say: 'A válasz: a függvény szigorúan nő a mínusz végtelentől 1-ig és 3-tól végtelenig, és szigorúan csökken 1 és 3 között.',
        show: [GR('g', MINTA, 'az f függvény grafikonja a maximummal és a minimummal'), cs('g', { mutat: ['f'] }), sor('blue', '1', 'nő: ]−∞; 1] és [3; ∞[,   csökken: [1; 3]')] },
      { say: 'Lokális maximum az 1-ben, értéke 6. Lokális minimum a 3-ban, értéke 2.',
        show: [cs('g', { mutat: ['mx', 'mn'] }), valasz('lok. max: x = 1, f(1) = <b>6</b>;   lok. min: x = 3, f(3) = <b>2</b>')] },
      { say: 'Ellenőrzés: f 0 egyenlő 2, és f 4 egyenlő 6. A grafikon tényleg 2-ről indul, felmegy 6-ig, lemegy 2-ig, és újra emelkedik.',
        show: ELL('f(0) = 2,   f(1) = 6,   f(3) = 2,   f(4) = 6 ✓') },
      { say: 'Figyeld meg: ez a minimum csak lokális. A függvény mínusz végtelenben a mínusz végtelenbe tart, így abszolút minimuma nincs.',
        show: jegyzet('lokális ≠ abszolút: a teljes ℝ-en ennek a függvénynek nincs abszolút szélsőértéke.') },
    ] },
    // 7
    { kicker: 'Második derivált', title: 'Gyors döntés a második deriválttal', steps: [
      { say: 'A szélsőérték jellegét a második deriválttal is eldöntheted, táblázat nélkül. Ha f vessző x nulla egyenlő nulla, és f kétvessző pozitív, ott minimum van. Ha negatív, maximum.',
        show: kiemelt('purple', 'Második derivált teszt', `f′(x₀) = 0   és   f″(x₀) &gt; 0  ⟶  <b>minimum</b>;      f″(x₀) &lt; 0  ⟶  <b>maximum</b>;      f″(x₀) = 0  ⟶  nem dönt`) },
      { say: 'Hogy ne keverd: az x négyzet mosolyog, alul van a minimuma, és a második deriváltja 2, pozitív. Pozitív, mosolygós, minimum.',
        show: sor('blue', '1', `${N('x')}: f″ = 2 &gt; 0  ⟶  ∪  ⟶  minimum      (−${N('x')}: f″ = −2 &lt; 0  ⟶  ∩  ⟶  maximum)`) },
      { say: 'Példa: f x egyenlő x plusz 4 per x. A derivált 1 mínusz 4 per x négyzet. Ez nulla, ha x négyzet egyenlő 4, vagyis x egyenlő 2 vagy mínusz 2.',
        show: [GR('h', HIP, 'az x plusz 4 per x grafikonja két ággal', 600), cs('h', { mutat: ['f'] }), sor('purple', '2', `f(x) = x + ${tort(4, 'x')}:   ${D1} = 1 − ${tort(4, N('x'))} = 0   ⟺   x = ±2`)] },
      { say: 'A második derivált 8 per x a köbön. A 2-ben pozitív: minimum, értéke 4. A mínusz 2-ben negatív: maximum, értéke mínusz 4.',
        show: [cs('h', { mutat: ['mn', 'mx'] }), sor('green', '3', `${D2} = ${tort(8, K('x', 3))}:   f″(2) = 1 &gt; 0 → min, f(2) = 4;   f″(−2) = −1 &lt; 0 → max, f(−2) = −4`)] },
      { say: 'Meglepő: a maximum értéke kisebb, mint a minimumé! Ez nem hiba, mindkettő lokális, a két különböző ágon. Ellenőrzés: f 1 egyenlő 5, f 3 körülbelül 4,33, mindkettő több 4-nél.',
        show: ELL('f(1) = 5 &gt; 4,   f(3) ≈ 4,33 &gt; 4 ✓   (a lokális max a másik ágon van)') },
    ] },
    // 8
    { kicker: 'Konvexitás', title: 'Konvex, konkáv, inflexiós pont', steps: [
      { say: 'A második derivált a görbületet is megmutatja. Ahol pozitív, ott a függvény alulról konvex, mosolygós. Ahol negatív, ott konkáv.',
        show: [GR('k', MINTA, 'az f függvény grafikonja a konkáv és a konvex szakasszal, az inflexiós érintővel'), cs('k', { mutat: ['f'] }), kiemelt('purple', 'Görbület', `${D2} &gt; 0  ⟶  konvex ∪;      ${D2} &lt; 0  ⟶  konkáv ∩`)] },
      { say: 'Az előző példában f kétvessző egyenlő 6x mínusz 12. Ez 2 előtt negatív, ott konkáv a függvény; 2 után pozitív, ott konvex.',
        show: [cs('k', { mutat: ['kk', 'kv'] }), sor('blue', '1', `${D2} = 6x − 12:   x &lt; 2 → konkáv ∩;   x &gt; 2 → konvex ∪`)] },
      { say: 'Ahol a görbület megfordul, az az inflexiós pont. Itt a 2-ben, az értéke f 2 egyenlő 4. Az érintő ebben a pontban átmetszi a görbét.',
        show: [cs('k', { mutat: ['in', 'e'] }), valasz('inflexiós pont: <b>(2; 4)</b>')] },
      { say: 'Ellenőrzés: harmadfokú függvénynél az inflexiós pont pontosan a két szélsőérték-pont közepén van. Az 1 és a 3 közepe 2, a 6 és a 2 közepe 4. Stimmel!',
        show: ELL(`${tort('1 + 3', 2)} = 2,   ${tort('6 + 2', 2)} = 4 ✓`) },
      { say: 'Itt is csapda van: az f kétvessző egyenlő nulla még nem elég. Az x a negyediken második deriváltja a nullában nulla, de nem vált előjelet, ezért ott nincs inflexió.',
        show: jegyzet(`inflexió: f″(x₀) = 0 <b>és</b> előjelváltás.   ${K('x', 4)}: f″(0) = 0, de nincs váltás.`) },
    ] },
    // 9
    { kicker: 'Teljes vizsgálat', title: 'A teljes függvényvizsgálat menete', steps: [
      { say: 'Ha teljes függvényvizsgálatot kérnek, ezt a sorrendet kövesd. Értelmezési tartomány, zérushelyek, paritás, és a viselkedés a végtelenben.',
        show: sor('blue', '1', 'értelmezési tartomány → zérushelyek, y-metszet → paritás → határérték ±∞-ben') },
      { say: 'Aztán az első derivált: monotonitás és szélsőérték. Végül a második derivált: konvexitás és inflexió. Mindet egy közös táblázatba írjuk.',
        show: [TABLA('v', { pontok: ['1', '2', '3'], sorok: [{ nev: D1, j: ['+', '0', '−', '−', '−', '0', '+'] }, { nev: D2, j: ['−', '−', '−', '0', '+', '+', '+'] },
          { nev: 'f(x)', j: ['↗ ∩', '6', '↘ ∩', '4', '↘ ∪', '2', '↗ ∪'] }, { nev: 'jellemző', j: ['', 'max', '', 'infl.', '', 'min', ''] }] },
          'közös táblázat: első és második derivált, a függvény menete és görbülete', 1150), cs('v', { mutat: [F.egyben(0, 7), F.egyben(1, 7)] })] },
      { say: 'A függvénysorban a két jelből jön az alak. Plusz és mínusz: nő, de egyre laposabban. Mínusz és plusz: csökken, de egyre laposabban.',
        show: cs('v', { mutat: [F.egyben(2, 7), F.egyben(3, 7)] }) },
      { say: 'A táblázatból már gyorsan felrajzolható a grafikon vázlata. És minden pontnál két számot adj meg: a helyet és a függvényértéket!',
        show: jegyzet('Minden kitüntetett pontnál: <b>x₀ és f(x₀)</b> – a pont két koordinátája.') },
    ] },
    // 10
    { kicker: 'Zárt intervallum', title: 'Abszolút szélsőérték zárt intervallumon', steps: [
      { say: 'Most egy zárt intervallum jön. Mennyi az f x egyenlő x a köbön mínusz 3x négyzet mínusz 9x plusz 5 legnagyobb és legkisebb értéke a mínusz 2-től 4-ig tartó intervallumon?',
        show: [GR('z', ZART, 'a harmadfokú függvény grafikonja a mínusz 2-től 4-ig tartó intervallumon'), cs('z', { mutat: ['iv', 'f'] }), sor('blue', '1', `f(x) = ${K('x', 3)} − 3${N('x')} − 9x + 5,    x ∈ [−2; 4]`)] },
      { say: 'A derivált 3x négyzet mínusz 6x mínusz 9, vagyis 3-szor x plusz 1, szor x mínusz 3. A gyökök mínusz 1 és 3, mindkettő az intervallumon belül van.',
        show: sor('purple', '2', `${D1} = 3${N('x')} − 6x − 9 = 3(x + 1)(x − 3) = 0   ⟺   x = −1  vagy  x = 3`) },
      { say: 'A trükk: kiszámoljuk a függvényértéket a belső pontokban és a két végpontban is. f mínusz 2 egyenlő 3, f mínusz 1 egyenlő 10, f 3 egyenlő mínusz 22, f 4 egyenlő mínusz 15.',
        show: [cs('z', { mutat: ['a', 'mx', 'mn', 'b'] }), sor('green', '3', 'f(−2) = 3,   f(−1) = 10,   f(3) = −22,   f(4) = −15')] },
      { say: 'Ezek közül a legnagyobb a 10, a legkisebb a mínusz 22. Az abszolút maximum 10, a mínusz 1-ben, az abszolút minimum mínusz 22, a 3-ban.',
        show: valasz('abszolút max: <b>10</b> (x = −1);   abszolút min: <b>−22</b> (x = 3)') },
      { say: 'A végpontot soha ne hagyd ki! Ha az intervallum 6-ig tartana, f 6 egyenlő 59 lenne, és a maximum a végpontba kerülne.',
        show: jegyzet('Ha x ∈ [−2; 6] lenne: f(6) = 59 &gt; 10, a maximum a <b>végpontban</b> lenne!') },
    ] },
    // 11
    { kicker: 'Szélsőérték-feladat', title: 'A szöveges feladat receptje', steps: [
      { say: 'Szöveges szélsőérték-feladatnál hat lépés van. Első: rajzolj vázlatot, és nevezd el a változót.', show: sor('blue', '1', 'vázlat, jelölés: mi legyen x?') },
      { say: 'Második: írd fel a célfüggvényt, amit maximalizálni vagy minimalizálni kell. Ha két változó van, a mellékfeltételből fejezd ki az egyiket!', show: sor('blue', '2', 'célfüggvény + mellékfeltétel  ⟶  egyváltozós függvény') },
      { say: 'Harmadik: az értelmezési tartomány. Minden hosszúság pozitív, ebből jön, hogy x milyen határok között mozoghat.', show: sor('purple', '3', 'értelmezési tartomány: pl. 0 &lt; x &lt; 15') },
      { say: 'Negyedik: derivált, és a derivált nulla egyenlet. Csak a tartományba eső gyököt tartsd meg!', show: sor('purple', '4', 'f′(x) = 0, csak a tartományba eső gyök marad') },
      { say: 'Ötödik, és ezt kötelező leírni: igazold, hogy maximum vagy minimum. Előjelváltással vagy második deriválttal. Hatodik: válaszolj arra, amit kérdeztek, mértékegységgel.',
        show: sor('green', '5', 'max / min igazolása (előjelváltás vagy f″)  →  6. válasz a kérdésre, mértékegységgel') },
      { say: 'Hasznos mondat a dolgozatba: ha a nyílt intervallumon csak egyetlen szélsőérték-hely van, és ott maximum van, akkor az az abszolút maximum is.',
        show: jegyzet('Egyetlen belső szélsőérték-hely nyílt intervallumon  ⟶  lokális max = <b>abszolút max</b>.') },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kartondoboz', steps: [
      { say: 'És itt a videó eleji kérdés! A 30-szor 30-as lapból x centiméteres négyzeteket vágunk ki a sarkokból.',
        show: [GR('d', KARTON, 'kartonlap kivágott sarkokkal, mellette a felhajtott nyitott doboz'), cs('d', { mutat: ['sarok', 'hajt'] }), sor('blue', '1', 'a kivágott négyzet oldala: x cm')] },
      { say: 'Felhajtás után a doboz alaplapja egy 30 mínusz 2x oldalú négyzet, a magassága x. A térfogat x-szer 30 mínusz 2x a négyzeten.',
        show: [cs('d', { mutat: ['mer', 'doboz'] }), sor('purple', '2', `V(x) = x · ${N('(30 − 2x)')} = 4${K('x', 3)} − 120${N('x')} + 900x`)] },
      { say: 'Az értelmezési tartomány: x pozitív, és 30 mínusz 2x is pozitív. Tehát x 0 és 15 között van.',
        show: sor('purple', '3', 'x &gt; 0  és  30 − 2x &gt; 0   ⟶   0 &lt; x &lt; 15') },
      { say: 'Deriválunk: 12x négyzet mínusz 240x plusz 900. Kiemelve 12-szer x négyzet mínusz 20x plusz 75. Ennek a gyökei 5 és 15.',
        show: sor('green', '4', `V′(x) = 12${N('x')} − 240x + 900 = 12(x − 5)(x − 15) = 0   ⟺   x = 5  vagy  x = 15`) },
      { say: 'A 15 nincs benne az intervallumban, hiszen akkor nem maradna alaplap. Marad az x egyenlő 5.', show: sor('red', '!', 'x = 15 ∉ ]0; 15[   ⟶   csak x = 5 marad') },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A kartondoboz: maximum vagy minimum?', steps: [
      { say: 'Most igazoljuk, hogy ez maximum. 5 előtt mindkét tényező negatív, a szorzat pozitív. 5 és 15 között az x mínusz 5 pozitív, az x mínusz 15 negatív: a szorzat negatív.',
        show: [TABLA('f', { pontok: ['5'], fej: ['0 &lt; x &lt; 5', '5', '5 &lt; x &lt; 15'], sorok: [{ nev: 'V′(x)', j: ['+', '0', '−'] }, { nev: 'V(x)', j: ['↗', '2000', '↘'] }, { nev: 'szélsőérték', j: ['', 'max', ''] }] },
          'táblázat: a térfogatfüggvény deriváltjának előjele a 0 és 15 közötti intervallumon', 760), cs('f', { mutat: [F.egyben(0, 3)] })] },
      { say: 'A derivált pluszból mínuszba vált: az 5-ben maximum van. Az értéke 5-ször 20 a négyzeten, vagyis 5-ször 400, az 2000.',
        show: cs('f', { mutat: [F.egyben(1, 3), F.egyben(2, 3)], szin: [['c2_1', 'piros']] }) },
      { say: 'A válasz: 5 centiméteres négyzeteket kell kivágni. A doboz 20-szor 20-szor 5 centiméteres, a térfogata 2000 köbcentiméter, vagyis 2 liter.',
        show: valasz('x = <b>5 cm</b>,   V<sub>max</sub> = 5 · 20² = <b>2000 cm³</b> = 2 liter') },
      { say: 'Ellenőrzés: 4 centiméternél 1936, 6 centiméternél 1944 köbcentiméter jön ki. Mindkettő kevesebb 2000-nél.',
        show: ELL('V(4) = 1936 &lt; 2000,   V(6) = 1944 &lt; 2000 ✓') },
    ] },
    // 14
    { kicker: 'Geometria', title: 'A legkisebb felszínű konzervdoboz', steps: [
      { say: 'Egy klasszikus: 1 literes, zárt, henger alakú konzervdobozt készítünk. Milyen méreteknél lesz a legkevesebb a felhasznált lemez, vagyis a felszín?',
        show: sor('blue', '1', 'V = r²π · m = 1000 cm³,   A = 2r²π + 2rπm = min?') },
      { say: 'A mellékfeltételből kifejezzük m-et: 1000 per r négyzet pi. Behelyettesítve a felszín 2r négyzet pi plusz 2000 per r.',
        show: sor('purple', '2', `m = ${tort(1000, `${N('r')}π`)}   ⟶   A(r) = 2${N('r')}π + ${tort(2000, 'r')},   r &gt; 0`) },
      { say: 'A derivált 4r pi mínusz 2000 per r négyzet. Nulla, ha r a köbön egyenlő 500 per pi, vagyis r körülbelül 5,42 centiméter.',
        show: sor('purple', '3', `A′(r) = 4rπ − ${tort(2000, N('r'))} = 0   ⟺   ${K('r', 3)} = ${tort(500, 'π')}   ⟺   r ≈ 5,42 cm`) },
      { say: 'A második derivált 4 pi plusz 4000 per r a köbön, ez mindig pozitív: tényleg minimum. A magasság 10,84 centiméter, éppen az átmérő!',
        show: [sor('green', '4', `A″(r) = 4π + ${tort(4000, K('r', 3))} &gt; 0  ⟶  minimum`), valasz('r ≈ <b>5,42 cm</b>,   m ≈ <b>10,84 cm</b> = 2r   (A ≈ 553,6 cm²)')] },
      { say: 'Ellenőrzés: r köb egyenlő 500 per pi-ből m egyenlő 1000 per r négyzet pi, ami 2r. Bármilyen térfogatnál így van: a legjobb zárt henger magassága az átmérője.',
        show: ELL(`m = ${tort(1000, `${N('r')}π`)} = ${tort(`2 · ${K('r', 3)}`, N('r'))} = 2r ✓`) },
    ] },
    // 15
    { kicker: 'Gazdaság', title: 'Bevétel, költség, profit', steps: [
      { say: 'Gazdasági feladat: egy üzem x darab terméket gyárt naponta. A költség 0,5x négyzet plusz 20x plusz 800 ezer forint, az eladási ár darabonként 140 mínusz x ezer forint.',
        show: sor('blue', '1', `C(x) = 0,5${N('x')} + 20x + 800,      p(x) = 140 − x   (ezer Ft)`) },
      { say: 'A bevétel a darabszám szorozva az árral. A profit a bevétel mínusz a költség: mínusz 1,5x négyzet plusz 120x mínusz 800.',
        show: sor('purple', '2', `R(x) = x(140 − x),      P(x) = R(x) − C(x) = −1,5${N('x')} + 120x − 800`) },
      { say: 'A derivált mínusz 3x plusz 120, ez nulla, ha x egyenlő 40. A második derivált mínusz 3, negatív: maximum. A profit 1600 ezer forint.',
        show: [sor('green', '3', 'P′(x) = −3x + 120 = 0  ⟺  x = 40;   P″ = −3 &lt; 0  ⟶  max'), valasz('x = <b>40 db</b>,   P(40) = <b>1 600 000 Ft</b>')] },
      { say: 'Ellenőrzés: 39 és 41 darabnál is 1598,5 ezer forint, kevesebb. Ha a derivált nem egészet ad, például 12,4-et, nézd meg a két szomszédos egészet, és a jobbikat válaszd!',
        show: [ELL('P(39) = P(41) = 1598,5 &lt; 1600 ✓'), jegyzet('Csak egész darabszám lehet? Nem egész x* esetén vesd össze a két szomszédos egészet!')] },
      { say: 'Egy ilyen jegyáras feladatot, a 2020-as májusi emelt 9. b) részt, a 7.2-es emelt feladatmegoldó videóban már deriválással oldottunk meg.',
        show: sor('amber', '↩', 'jegyár és maximális bevétel: 2020. május, emelt 9. b) – a 7.2 emelt feladatmegoldóban') },
    ] },
    // 16
    { kicker: 'Vizsgatipp', title: 'Az öt leggyakoribb hiba', steps: [
      { say: 'Az öt leggyakoribb hiba. Első: az f vessző egyenlő nullából előjelvizsgálat nélkül kijelented, hogy szélsőérték van.', show: sor('red', '1', 'f′(x₀) = 0 ⟶ „itt maximum van” – indoklás nélkül') },
      { say: 'Második: zárt intervallumon kimarad a végpontok vizsgálata.', show: sor('red', '2', 'zárt intervallum: a végpontok kimaradnak') },
      { say: 'Harmadik: a szélsőérték helyét és értékét összekevered. Az x egyenlő 5 a hely, a 2000 az érték.', show: sor('red', '3', 'hely (x = 5) ⟷ érték (V = 2000) felcserélése') },
      { say: 'Negyedik: szöveges feladatban nem igazolod, hogy maximum, és nem adod meg az értelmezési tartományt.', show: sor('red', '4', 'nincs értelmezési tartomány, nincs max / min igazolás') },
      { say: 'Ötödik: a második derivált előjelét fordítva használod. Pozitív f kétvessző minimumot jelent, nem maximumot!', show: sor('red', '5', 'f″ &gt; 0 ⟶ <b>minimum</b> (mosolygós ∪), nem maximum!') },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Vizsgáld meg az x a köbön mínusz 3x négyzet függvényt: monotonitás, szélsőérték, inflexiós pont! b) Két pozitív szám összege 12. Mikor a legnagyobb az egyik négyzetének és a másiknak a szorzata? Állítsd meg a videót, és próbáld meg!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  Vizsgáld meg az   f(x) = ${K('x', 3)} − 3${N('x')}   függvényt: monotonitás, szélsőértékek, inflexiós pont!\nb)  Két pozitív szám összege 12. Mekkora lehet legfeljebb az egyik szám négyzetének és a másik számnak a szorzata?` }), telj(SZUNET().show)], pause: 5 },
      { say: 'Az a) részben a derivált 3x négyzet mínusz 6x, vagyis 3x-szer x mínusz 2. Nulla a 0-ban és a 2-ben. Előtte plusz, közöttük mínusz, utána plusz.',
        show: sor('blue', 'a', `${D1} = 3x(x − 2):   nő ]−∞; 0]-n és [2; ∞[-en,   csökken [0; 2]-n`) },
      { say: 'Maximum a 0-ban, értéke 0. Minimum a 2-ben, értéke mínusz 4. A második derivált 6x mínusz 6, az inflexiós pont az 1-ben van, értéke mínusz 2.',
        show: valasz('max: (0; 0),   min: (2; −4),   inflexió: (1; −2)') },
      { say: 'A b) részben legyen az egyik szám x, a másik 12 mínusz x. A szorzat x négyzet szor 12 mínusz x, a deriváltja 24x mínusz 3x négyzet. Nulla, ha x egyenlő 8, és ott pluszból mínuszba vált.',
        show: sor('purple', 'b', `f(x) = ${N('x')}(12 − x),  0 &lt; x &lt; 12:   f′(x) = 24x − 3${N('x')} = 3x(8 − x) = 0  ⟺  x = 8`) },
      { say: 'A két szám 8 és 4, a legnagyobb szorzat 64-szer 4, vagyis 256. Ellenőrzés: 7-nél 245, 9-nél 243.',
        show: [valasz('x = 8, y = 4:   <b>256</b>'), ELL('f(7) = 245,   f(9) = 243   &lt; 256 ✓')] },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A derivált előjele adja a monotonitást: pozitív, nő; negatív, csökken.', show: sor('blue', '1', `${D1} &gt; 0 → ↗,   ${D1} &lt; 0 → ↘`) },
      { say: 'Szélsőérték ott van, ahol a derivált nulla és előjelet vált, vagy ahol a második derivált nem nulla. Pozitív második derivált: minimum.', show: sor('purple', '2', 'f′ = 0 + előjelváltás  ·  vagy  f″ &gt; 0 → min,  f″ &lt; 0 → max') },
      { say: 'A második derivált előjele a görbület, és ahol előjelet vált, ott inflexiós pont van.', show: sor('purple', '3', `${D2} &gt; 0 → ∪,   ${D2} &lt; 0 → ∩,   váltás → inflexió`) },
      { say: 'Zárt intervallumon a végpontokat is számold ki. Szöveges feladatban: változó, célfüggvény, tartomány, derivált, igazolás, válasz.', show: sor('green', '4', 'zárt intervallum: végpontok is!   szöveges: 6 lépés, max / min igazolással') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokat oldunk meg. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
