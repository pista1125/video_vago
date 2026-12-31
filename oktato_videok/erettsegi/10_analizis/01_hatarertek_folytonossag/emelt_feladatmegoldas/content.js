// Érettségi · Emelt szint · 10. Analízis · 10.1 Függvény határértéke, folytonosság (CSAK EMELT) · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladat ehhez az altémához 2020–2026 között nem volt (a feladattérkép szerint 0/13; a 2020. máj. 5.
// „folytonos kiterjesztés” csak megjegyzés, a 2021. okt. 5. b), 2022. okt. 4. c), 2023. okt. 7. c), 2024. máj. 5. a), 2026. okt. 7. c)
// sorozat határértéke: 9.1 E, 9.5 E). Ezért nyolc saját, érettségi szintű gyakorló feladat és egy házi kihívás.
// Az emelt tananyag példáit nem ismétli. Visszautalás: sorozat határértéke – 9.5 E (09_sorozatok/05_vegtelen_mertani_sor).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25. Ábrák: ../../../08_fuggvenyek/grafikon.js.
const { lev, sor, jegyzet, eredmeny, valasz, feladat, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');

const telj = (e) => ({ ...e, teljes: true });
const K = (x, k) => `${x}<sup>${k}</sup>`;
const N = (x) => K(x, 2);
const LIM = (a, e) => `lim<sub>x→${a}</sub> ${e}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HIBA = (html) => jegyzet('Tipikus hiba: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, GY, null, html)), telj({ ...SZUNET().show, eltunik: true })] });

// ---- 5. feladat: (x² − x − 6)/(x² − 9) ----
const O5 = { from: -9, to: 6, lo: -5, hi: 6, lepesX: 3, lepesY: 2, sz: 600 };
const SZAK = G.koord({ ...O5,
  gorbek: [{ k: 'f', f: (x) => (x * x - x - 6) / (x * x - 9), szin: 'lila', nev: 'f', nevX: 5 }],
  pontok: [{ k: 'ly', x: 3, y: 5 / 6, szin: 'lila', ures: true, cimke: '(3; 5/6)', fent: false }],
  vonalak: [{ k: 'fu', x1: -3, y1: -5, x2: -3, y2: 6, szin: 'piros' }, { k: 'vi', x1: -9, y1: 1, x2: 6, y2: 1, szin: 'zold' }] });

// ---- 6. feladat: három darab ----
const O6 = { from: -2, to: 9, lo: -1, hi: 12, lepesY: 2, sz: 600 };
const HAROM = G.koord({ ...O6,
  gorbek: [{ k: 'b', f: (x) => x + 4, to: 1, szin: 'kek' }, { k: 'k', f: (x) => x + 4, from: 1, to: 4, szin: 'lila', nev: 'x + 4', nevX: 1.6 },
    { k: 'j', f: (x) => 2 * (Math.sqrt(x) + 2), from: 4, szin: 'zold', nev: '2(√x + 2)', nevX: 6.2 }],
  pontok: [{ k: 'p1', x: 1, y: 5, szin: 'kek', cimke: '(1; 5)' }, { k: 'p4', x: 4, y: 8, szin: 'zold', cimke: '(4; 8)', bal: true }] });

// ---- 8. feladat: cos x = x ----
const O8 = { from: -0.3, to: 2, lo: -0.6, hi: 1.8, lepesX: 0.5, lepesY: 0.5, racs: false, sz: 600 };
const COS = G.koord({ ...O8,
  gorbek: [{ k: 'c', f: (x) => Math.cos(x), szin: 'kek', nev: 'cos x', nevX: 1.4 }, { k: 'e', f: (x) => x, szin: 'lila', nev: 'y = x', nevX: 1.45 }],
  pontok: [{ k: 'm', x: 0.739, y: 0.739, szin: 'piros', cimke: 'x ≈ 0,739', bal: true }],
  sav: [{ k: 'iv', x1: 0, x2: Math.PI / 2, szin: '#cfe0ff' }] });

// ---- a fejtörő: a hegymászó két napja ----
const fel = (t) => (t <= 15 ? 10 * Math.pow((t - 6) / 9, 0.8) : 10);
const le = (t) => (t <= 13 ? 10 - 10 * Math.pow((t - 6) / 7, 1.3) : 0);
const OF = { from: 5, to: 18, lo: -1, hi: 12, lepesX: 2, lepesY: 2, racs: false, xnev: 'óra', ynev: 'km', sz: 600 };
const HEGY = G.koord({ ...OF,
  gorbek: [{ k: 'f', f: fel, from: 6, szin: 'zold', nev: '1. nap: fel', nevX: 13.2 }, { k: 'l', f: le, from: 6, szin: 'piros', nev: '2. nap: le', nevX: 12.3 }],
  pontok: [{ k: 'm', x: 9.978, y: 5.204, szin: 'lila', cimke: 'ugyanott, ugyanakkor', bal: false, fent: true }] });

module.exports = {
  id: 'erettsegi_10_1_emelt_hatarertek_folytonossag_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 10. Analízis',
  lesson: 'Határérték, folytonosság – emelt szintű gyakorló feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most nyolc emelt szintű gyakorló feladat jön a határértékre és a folytonosságra, könnyűtől a nehézig.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy hegymászó reggel 6-kor elindul a csúcsra, és este fent alszik. Másnap reggel 6-kor ugyanazon az úton indul lefelé. Van-e az úton olyan pont, ahol mindkét nap ugyanabban az időpontban járt?',
      show: [{ t: 'emoji', e: '🏔️', at: 0.1 }, { t: 'iras', text: 'ugyanott, ugyanakkor?', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a Bolzano-tételes feladatok után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz szorzattá alakítás, határérték a végtelenben, gyöktelenítés, egyoldali határérték, szakadási helyek, paraméter, és a Bolzano-tétel.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: '0/0 és ∞/∞', szo: 'szorzattá' }, { html: 'Gyöktelenítés, egyoldali', szo: 'gyöktelenítés' },
        { html: 'Szakadás, paraméter', szo: 'szakadási' }, { html: 'Bolzano-tétel', szo: 'Bolzano-tétel' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 10.1', title: 'Határérték, folytonosság – emelt szintű gyakorló feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Szorzattá alakítás', steps: [
      KARTYA('Ehhez a témához az utóbbi években nem volt hivatalos érettségi feladat, ezért érettségi szintű gyakorló feladatokat hoztam. Az első: számítsd ki a két határértéket! a) x négyzet plusz x mínusz 6, per x négyzet plusz 3x, ha x tart a mínusz 3-hoz. b) x köb mínusz 1, per x négyzet mínusz 1, ha x tart az 1-hez.',
        1, 1, `Számítsd ki a határértékeket!\na)  ${LIM('−3', tort(`${N('x')} + x − 6`, `${N('x')} + 3x`))}            b)  ${LIM(1, tort(`${K('x', 3)} − 1`, `${N('x')} − 1`))}`),
      { say: 'Az ötlet: először helyettesíts be! Mindkettőnél 0 per 0 jön ki. Akkor a mínusz 3-nál az x plusz 3, az 1-nél az x mínusz 1 tényező ott van a számlálóban és a nevezőben is.',
        show: sor('blue', '💡', `a) x = −3:  ${tort('9 − 3 − 6', '9 − 9')} = ${tort(0, 0)};      b) x = 1:  ${tort('1 − 1', '1 − 1')} = ${tort(0, 0)}   ⟶   szorzattá alakítás`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: az a) rész', steps: [
      { say: 'a) A számláló gyökei mínusz 3 és 2, tehát x plusz 3, szorozva x mínusz 2-vel. A nevezőből x-et emelünk ki. Egyszerűsítünk az x plusz 3-mal. Behelyettesítve mínusz 5 per mínusz 3, vagyis öt harmad.',
        show: [lev(`a)   ${tort(`${N('x')} + x − 6`, `${N('x')} + 3x`)}`, tort('(x + 3)(x − 2)', 'x(x + 3)'), 'szorzattá alakítás'), lev('', tort('x − 2', 'x'), 'egyszerűsítés (x ≠ −3)'),
          lev('', `${tort('−3 − 2', '−3')} = ${tort(5, 3)}`, 'x → −3', { jel: '→' })] },
      { say: 'Ellenőrzés: a mínusz 2,999-ben a tört 1,6669. Ez közel van az öt harmadhoz.', show: [valasz(`a)  <b>${tort(5, 3)}</b>`), ELL(`x = −2,999:   ≈ 1,6669 ≈ ${tort(5, 3)} ✓`)] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: a b) rész', steps: [
      { say: 'b) A számláló két köb különbsége: x mínusz 1, szorozva x négyzet plusz x plusz 1-gyel. A nevező két négyzet különbsége. Egyszerűsítünk az x mínusz 1-gyel. Behelyettesítve 3 per 2.',
        show: [lev(`b)   ${tort(`${K('x', 3)} − 1`, `${N('x')} − 1`)}`, tort(`(x − 1)(${N('x')} + x + 1)`, '(x − 1)(x + 1)'), 'szorzattá alakítás', { tone: 'purple' }), lev('', tort(`${N('x')} + x + 1`, 'x + 1'), 'egyszerűsítés (x ≠ 1)', { tone: 'purple' }),
          lev('', `${tort('1 + 1 + 1', '1 + 1')} = ${tort(3, 2)}`, 'x → 1', { jel: '→', tone: 'purple' })] },
      { say: 'A b) eredménye tehát három ketted. Ellenőrzés: az 1,001-ben a tört 1,5008.', show: [valasz(`b)  <b>${tort(3, 2)}</b>`), ELL(`x = 1,001:   ≈ 1,5008 ≈ ${tort(3, 2)} ✓`)] },
      { say: 'A tipikus hiba: az x köb mínusz 1-et x mínusz 1 a köbönnek írják. A helyes azonosság: a köb mínusz b köb egyenlő a mínusz b, szorozva a négyzet plusz ab plusz b négyzettel.',
        show: HIBA(`${K('x', 3)} − 1 ≠ ${K('(x − 1)', 3)};   helyesen: (x − 1)(${N('x')} + x + 1)`) },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Határérték a végtelenben', steps: [
      KARTYA('A második: határérték a végtelenben. a) 3x négyzet mínusz 5x plusz 1, per 2x négyzet plusz 7, ha x tart a plusz végtelenbe. b) 5x plusz 2, per x négyzet plusz 1, ha x tart a mínusz végtelenbe. c) x köb mínusz 2x, per x négyzet plusz 1, ha x tart a plusz végtelenbe. Van-e vízszintes aszimptota?',
        2, 1, `Számítsd ki a határértékeket! Melyik függvénynek van vízszintes aszimptotája?\na)  ${LIM('+∞', tort(`3${N('x')} − 5x + 1`, `2${N('x')} + 7`))}       b)  ${LIM('−∞', tort('5x + 2', `${N('x')} + 1`))}       c)  ${LIM('+∞', tort(`${K('x', 3)} − 2x`, `${N('x')} + 1`))}`),
      { say: 'Az ötlet: mindegyik végtelen per végtelen. Osszuk el a számlálót és a nevezőt is a nevező legnagyobb hatványával, az x négyzettel!', show: sor('blue', '💡', `${tort('∞', '∞')}   ⟶   osztás ${N('x')}-tel;   ${tort('c', K('x', 'k'))} → 0`) },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: az a) és a b) rész', steps: [
      { say: 'a) Az osztás után 3 mínusz 5 per x plusz 1 per x négyzet, per 2 plusz 7 per x négyzet. A törtek nullához tartanak: három ketted.',
        show: [lev(`a)   ${tort(`3${N('x')} − 5x + 1`, `2${N('x')} + 7`)}`, tort(`3 − ${tort(5, 'x')} + ${tort(1, N('x'))}`, `2 + ${tort(7, N('x'))}`), `osztás ${N('x')}-tel`), lev('', tort(3, 2), 'x → +∞', { jel: '→' })] },
      { say: 'b) Itt a nevező foka nagyobb. Osztás után 5 per x plusz 2 per x négyzet, per 1 plusz 1 per x négyzet. Ez 0 per 1, vagyis 0. A mínusz végtelenben is 0, mert az 5 per x is nullához tart.',
        show: [lev(`b)   ${tort('5x + 2', `${N('x')} + 1`)}`, tort(`${tort(5, 'x')} + ${tort(2, N('x'))}`, `1 + ${tort(1, N('x'))}`), `osztás ${N('x')}-tel`, { uj: true, tone: 'purple' }), lev('', `${tort(0, 1)} = 0`, 'x → −∞', { jel: '→', tone: 'purple' })] },
      { say: 'A véges határérték vízszintes aszimptotát ad: az a)-nál y egyenlő három ketted, a b)-nél y egyenlő 0.', show: valasz(`a)  <b>${tort(3, 2)}</b>,  aszimptota: y = ${tort(3, 2)}         b)  <b>0</b>,  aszimptota: y = 0`) },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: a c) rész', steps: [
      { say: 'c) A számláló foka nagyobb. Osztás után x mínusz 2 per x, per 1 plusz 1 per x négyzet. A számláló végtelenbe tart, a nevező 1-hez: plusz végtelen.',
        show: [lev(`c)   ${tort(`${K('x', 3)} − 2x`, `${N('x')} + 1`)}`, tort(`x − ${tort(2, 'x')}`, `1 + ${tort(1, N('x'))}`), `osztás ${N('x')}-tel`, { tone: 'red' }), lev('', '+∞', 'x → +∞', { jel: '→', tone: 'red' })] },
      { say: 'Itt a határérték nem véges, ezért a c)-nél nincs vízszintes aszimptota.', show: valasz('c)  <b>+∞</b>,  nincs vízszintes aszimptota') },
      { say: 'Ellenőrzés: az 1000-ben az első tört 1,4975, a mínusz 1000-ben a második mínusz 0,005, a harmadik 1000-ben körülbelül 1000.', show: ELL('a) 1,4975;   b) −0,005;   c) ≈ 999,997 ✓') },
      { say: 'A tipikus hiba: a b)-nél a mínusz végtelen miatt mínusz végtelent mondanak. De ha a nevező foka nagyobb, az eredmény mindig 0.', show: HIBA('nagyobb fokú nevező ⟶ 0, akár +∞-ben, akár −∞-ben.') },
    ] },
    // 8
    { kicker: '3. feladat', title: 'Gyöktelenítés', steps: [
      KARTYA('A harmadik: két gyökös határérték. a) Gyök alatt x plusz 9, mínusz 3, per x, ha x tart a 0-hoz. b) Gyök alatt x négyzet mínusz 6x plusz 2, mínusz x, ha x tart a plusz végtelenbe.',
        3, 2, `Számítsd ki a határértékeket!\na)  ${LIM(0, tort('√(x + 9) − 3', 'x'))}            b)  ${LIM('+∞', `(√(${N('x')} − 6x + 2) − x)`)}`),
      { say: 'Az ötlet: az a) 0 per 0, a b) végtelen mínusz végtelen. Mindkettőnél bővítsünk a konjugálttal!', show: sor('blue', '💡', `a) ${tort(0, 0)};   b) ∞ − ∞   ⟶   bővítés a konjugálttal:  (a − b)(a + b) = a² − b²`) },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: az a) rész', steps: [
      { say: 'a) Bővítünk a gyök x plusz 9, plusz 3-mal. A számláló x plusz 9 mínusz 9, vagyis x. Egyszerűsítünk x-szel, és marad 1 per gyök x plusz 9, plusz 3. A 0-ban ez egy hatod.',
        show: [lev(`a)   ${tort('√(x + 9) − 3', 'x')}`, tort('(x + 9) − 9', 'x(√(x + 9) + 3)'), 'bővítés a konjugálttal'), lev('', tort(1, '√(x + 9) + 3'), 'egyszerűsítés x-szel'), lev('', `${tort(1, '3 + 3')} = ${tort(1, 6)}`, 'x → 0', { jel: '→' })] },
      { say: 'Ellenőrzés: a 0,01-ben a tört 0,16662. Ez közel van az egy hatodhoz.', show: [valasz(`a)  <b>${tort(1, 6)}</b>`), ELL(`${tort('√9,01 − 3', '0,01')} ≈ 0,1666 ≈ ${tort(1, 6)} ✓`)] },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: a b) rész', steps: [
      { say: 'b) A konjugált gyök alatt x négyzet mínusz 6x plusz 2, plusz x. A számlálóban az x négyzetek kiesnek, marad mínusz 6x plusz 2.',
        show: [lev(`b)   √(${N('x')} − 6x + 2) − x`, tort(`(${N('x')} − 6x + 2) − ${N('x')}`, `√(${N('x')} − 6x + 2) + x`), 'bővítés a konjugálttal', { tone: 'purple' }), lev('', tort('−6x + 2', `√(${N('x')} − 6x + 2) + x`), 'összevonás', { tone: 'purple' })] },
      { say: 'Osszunk x-szel! Pozitív x-nél a gyök x négyzet az x. A számláló mínusz 6-hoz, a nevező 1 plusz 1-hez tart. Az eredmény mínusz 3.',
        show: [lev('', tort(`−6 + ${tort(2, 'x')}`, `√(1 − ${tort(6, 'x')} + ${tort(2, N('x'))}) + 1`), 'osztás x-szel (x &gt; 0)', { tone: 'purple' }), lev('', `${tort('−6', '1 + 1')} = −3`, 'x → +∞', { jel: '→', tone: 'purple' })] },
      { say: 'A b) eredménye tehát mínusz 3. Ellenőrzés: az egymillióban a különbség mínusz 3,0000035.', show: [valasz('b)  <b>−3</b>'), ELL('x = 10⁶:   ≈ −3,0000 ✓')] },
      { say: 'A tipikus hiba: a b)-nél a konjugált nélkül azt mondják, a gyök alatt x négyzet mínusz 6x körülbelül x, tehát 0. A különbség nem 0, hanem mínusz 3!', show: HIBA('∞ − ∞ = 0?   Nem: itt −3.') },
    ] },
    // 11
    { kicker: '4. feladat', title: 'Egyoldali határérték', steps: [
      KARTYA('A negyedik: egyoldali határértékek. a) Létezik-e az x mínusz 2 abszolút értéke, per x négyzet mínusz 4 határértéke a 2-ben? b) Mi történik az x plusz 1 per x mínusz 1 törttel, ha x balról, illetve jobbról tart az 1-hez?',
        4, 2, `a)  Létezik-e a   ${LIM(2, tort('|x − 2|', `${N('x')} − 4`))}   határérték?\nb)  Határozd meg:   ${LIM('1⁻', tort('x + 1', 'x − 1'))}   és   ${LIM('1⁺', tort('x + 1', 'x − 1'))}.   Létezik-e a határérték az 1-ben?`),
      { say: 'Az ötlet: abszolút értéknél és c per 0-nál mindig két oldalt kell vizsgálni. Az a)-nál az x mínusz 2 előjele dönt: jobbról pozitív, balról negatív.',
        show: sor('blue', '💡', 'x &gt; 2:  |x − 2| = x − 2;      x &lt; 2:  |x − 2| = −(x − 2)') },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: az a) rész', steps: [
      { say: 'a) Jobbról: x mínusz 2, per x mínusz 2, szorozva x plusz 2-vel. Egyszerűsítve 1 per x plusz 2, ez egy negyedhez tart.',
        show: [lev(`a)  jobbról:   ${tort('|x − 2|', `${N('x')} − 4`)}`, tort('x − 2', '(x − 2)(x + 2)'), 'x &gt; 2:  |x − 2| = x − 2'), lev('', tort(1, 'x + 2'), 'egyszerűsítés'), lev('', tort(1, 4), 'x → 2⁺', { jel: '→' })] },
      { say: 'Balról: mínusz x mínusz 2, per ugyanez. Egyszerűsítve mínusz 1 per x plusz 2, ez mínusz egy negyedhez tart.',
        show: [lev(`balról:   ${tort('|x − 2|', `${N('x')} − 4`)}`, tort('−(x − 2)', '(x − 2)(x + 2)'), 'x &lt; 2:  |x − 2| = −(x − 2)', { uj: true, tone: 'purple' }), lev('', tort('−1', 'x + 2'), 'egyszerűsítés', { tone: 'purple' }), lev('', `−${tort(1, 4)}`, 'x → 2⁻', { jel: '→', tone: 'purple' })] },
      { say: 'A két oldal különbözik, ezért a határérték a 2-ben nem létezik.', show: valasz(`a)  balról −${tort(1, 4)}, jobbról ${tort(1, 4)}   ⟶   <b>nem létezik</b>`) },
      { say: 'Ellenőrzés: a 2,01-ben a tört 0,2494, az 1,99-ben mínusz 0,2506.', show: ELL('x = 2,01:  0,2494;     x = 1,99:  −0,2506 ✓') },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: a b) rész', steps: [
      { say: 'b) Az 1-ben a számláló 2, a nevező 0. Jobbról, például 1,001-ben, a nevező kicsi pozitív: a tört plusz végtelenbe tart.', show: sor('blue', '→', `${LIM('1⁺', tort('x + 1', 'x − 1'))}:     ${tort(2, '+0')}   ⟶   +∞`) },
      { say: 'Balról, 0,999-ben, a nevező kicsi negatív: a tört mínusz végtelenbe tart.', show: sor('purple', '←', `${LIM('1⁻', tort('x + 1', 'x − 1'))}:     ${tort(2, '−0')}   ⟶   −∞`) },
      { say: 'A határérték tehát nem létezik, az x egyenlő 1 függőleges aszimptota.', show: valasz('b)  <b>nem létezik</b>;   x = 1 függőleges aszimptota') },
      { say: 'Ellenőrzés: a tört az 1,001-ben 2001, a 0,999-ben mínusz 1999.', show: ELL('x = 1,001:  2001;     x = 0,999:  −1999 ✓') },
      { say: 'A tipikus hiba: a b)-nél 2 per 0-t írnak, és azt mondják, plusz végtelen. Előjelvizsgálat nélkül ez nem igaz!', show: HIBA(`${tort(2, 0)} = +∞?   Előjelvizsgálat nélkül ez hiba!`) },
    ] },
    // 14
    { kicker: '5. feladat', title: 'Szakadási helyek és aszimptoták', steps: [
      KARTYA('Az ötödik: legyen f x egyenlő x négyzet mínusz x mínusz 6, per x négyzet mínusz 9. a) Add meg az értelmezési tartományt! b) Milyen szakadása van a függvénynek a kimaradó helyeken? c) Add meg az aszimptotákat!',
        5, 2, `f(x) = ${tort(`${N('x')} − x − 6`, `${N('x')} − 9`)}\na)  Add meg az f értelmezési tartományát!\nb)  Számítsd ki a határértékeket (vagy egyoldali határértékeket) a kimaradó helyeken, és nevezd meg a szakadás típusát!\nc)  Add meg a grafikon függőleges és vízszintes aszimptotáját!`),
      { say: 'a) A nevező nem lehet 0: x nem lehet 3 és mínusz 3. Az ötlet a többihez: alakítsuk szorzattá, és nézzük meg, melyik tényező esik ki!',
        show: sor('blue', 'a', `${N('x')} − 9 ≠ 0   ⟶   D<sub>f</sub> = ℝ \\ {−3; 3}`) },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: a 3 és a mínusz 3', steps: [
      { say: 'A számláló gyökei 3 és mínusz 2, a nevező két négyzet különbsége. Az x mínusz 3 kiesik, marad x plusz 2 per x plusz 3.',
        show: [GR('s', SZAK, 'törtfüggvény a 3-nál lyukkal, a mínusz 3-nál aszimptotával'), lev('f(x)', tort('(x − 3)(x + 2)', '(x − 3)(x + 3)'), 'szorzattá alakítás'), lev('', tort('x + 2', 'x + 3'), 'egyszerűsítés (x ≠ 3)')] },
      { say: 'A 3-ban a határérték 5 per 6. Véges, tehát itt megszüntethető szakadás, egy lyuk van.',
        show: [cs('s', { mutat: ['f', 'ly'] }), sor('blue', '3', `${LIM(3, 'f(x)')} = ${tort(5, 6)}   ⟶   <b>lyuk</b> (megszüntethető)`)] },
      { say: 'A mínusz 3-ban a számláló mínusz 1, a nevező 0. Jobbról a nevező pozitív, a tört mínusz végtelen. Balról a nevező negatív, a tört plusz végtelen. Itt végtelen szakadás van.',
        show: [cs('s', { mutat: ['fu'] }), sor('red', '−3', `${LIM('−3⁺', 'f')} = ${tort(-1, '+0')} = −∞;    ${LIM('−3⁻', 'f')} = ${tort(-1, '−0')} = +∞`)] },
      { say: 'c) A függőleges aszimptota csak az x egyenlő mínusz 3. A végtelenben a fokszámok egyenlők, a főegyütthatók hányadosa 1: a vízszintes aszimptota y egyenlő 1.',
        show: [cs('s', { mutat: ['vi'] }), valasz('b) x = 3: lyuk (5/6);  x = −3: végtelen szakadás     c) <b>x = −3</b>,  <b>y = 1</b>')] },
      { say: 'Ellenőrzés: a mínusz 2,99-ben a függvény mínusz 99, a mínusz 3,01-ben 101. Az 1000-ben 0,999.', show: ELL('f(−2,99) = −99;   f(−3,01) = 101;   f(1000) ≈ 0,999 ✓') },
      { say: 'A tipikus hiba: az x egyenlő 3-at is függőleges aszimptotának mondják. Ott lyuk van, mert a számláló is 0!', show: HIBA('Nevező = 0 nem mindig aszimptota! 0/0 egyszerűsítés után: lyuk.') },
    ] },
    // 16
    { kicker: '6. feladat', title: 'Folytonossá tétel két paraméterrel', steps: [
      KARTYA('A hatodik, nehezebb feladat. A függvény 1-nél kisebb x-re x négyzet plusz 3x mínusz 4, per x mínusz 1. Az 1 és a 4 között, a végpontokat is beleértve, ax plusz b. A 4-nél nagyobb x-re 2x mínusz 8, per gyök x mínusz 2. Milyen a-ra és b-re folytonos a függvény mindenhol?',
        6, 3, `Mely a és b valós számok esetén folytonos a teljes ℝ-en az alábbi függvény?\nf(x) = ${tort(`${N('x')} + 3x − 4`, 'x − 1')},  ha x &lt; 1;         f(x) = ax + b,  ha 1 ≤ x ≤ 4;         f(x) = ${tort('2x − 8', '√x − 2')},  ha x &gt; 4`),
      { say: 'Az ötlet: a darabok belül elemi függvények, ott folytonosak, hiszen az 1-nél kisebb x-re és a 4-nél nagyobb x-re a nevező nem 0. Csak a két csatlakozási pontot kell vizsgálni: az 1-et és a 4-et.',
        show: sor('blue', '💡', 'csak x = 1 és x = 4 gyanús   ⟶   bal = f(x₀) = jobb, mindkét helyen') },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Az 1-ben balról: a számláló x mínusz 1, szorozva x plusz 4-gyel. Egyszerűsítve x plusz 4, ez 5-höz tart.',
        show: [GR('h', HAROM, 'három darabból összerakott folytonos függvény'), cs('h', { mutat: ['b', 'p1'] }),
          lev(tort(`${N('x')} + 3x − 4`, 'x − 1'), tort('(x − 1)(x + 4)', 'x − 1'), 'szorzattá'), lev('', 'x + 4', 'egyszerűsítés'), lev('', '5', 'x → 1⁻', { jel: '→' })] },
      { say: 'A középső darab az 1-ben a plusz b. A kettőnek egyenlőnek kell lennie, tehát a plusz b egyenlő 5.', show: lev('a · 1 + b', '5', 'folytonos az 1-ben') },
      { say: 'A 4-ben jobbról: a számláló 2-szer x mínusz 4. Az x mínusz 4 két négyzet különbsége: gyök x mínusz 2, szorozva gyök x plusz 2-vel. Egyszerűsítve 2-szer gyök x plusz 2, ez a 4-ben 8.',
        show: [cs('h', { mutat: ['j', 'p4'] }), lev(tort('2x − 8', '√x − 2'), tort('2(√x − 2)(√x + 2)', '√x − 2'), 'szorzattá', { uj: true, tone: 'purple' }), lev('', '2(√x + 2)', 'egyszerűsítés', { tone: 'purple' }), lev('', '8', 'x → 4⁺', { jel: '→', tone: 'purple' })] },
      { say: 'A középső darab a 4-ben 4a plusz b. Ennek is egyenlőnek kell lennie a jobb oldali határértékkel: 4a plusz b egyenlő 8.', show: lev('a · 4 + b', '8', 'folytonos a 4-ben', { tone: 'purple' }) },
      { say: 'A tipikus hiba: a jobb darabba egyszerűen behelyettesítik a 4-et, és 0 per 0 miatt feladják. Itt a gyök x mínusz 2-vel kell egyszerűsíteni.', show: HIBA('x − 4 = (√x − 2)(√x + 2): ez a kulcs a 0/0-hoz.') },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: az egyenletrendszer', steps: [
      { say: 'Van tehát két egyenletünk: a plusz b egyenlő 5, és 4a plusz b egyenlő 8.',
        show: [GR('h2', HAROM, 'három darabból összerakott folytonos függvény'), cs('h2', { mutat: ['b', 'p1', 'j', 'p4'] }), lev('I.   a + b', '5'), lev('II.   4a + b', '8')] },
      { say: 'A másodikból kivonjuk az elsőt: a b kiesik, 3a egyenlő 3. Osztunk 3-mal: a egyenlő 1.', show: [lev('3a', '3', ': 3     (II. − I.)', { uj: true }), lev('a', '<b>1</b>')] },
      { say: 'Ezt beírjuk az első egyenletbe: 1 plusz b egyenlő 5. Kivonunk 1-et: b egyenlő 4.', show: [lev('1 + b', '5', '− 1     (I.-be írva)', { uj: true }), lev('b', '<b>4</b>')] },
      { say: 'A középső darab az x plusz 4: éppen a bal darab folytatása.', show: [cs('h2', { mutat: ['k'] }), valasz('a = <b>1</b>,   b = <b>4</b>')] },
      { say: 'Ellenőrzés: a középső darab az 1-ben 5, a 4-ben 8. A 4,01-ben a jobb darab 8,005, a 0,99-ben a bal darab 4,99.', show: ELL('f(1) = 5,  f(4) = 8;    f(4,01) ≈ 8,005;    f(0,99) = 4,99 ✓') },
    ] },
    // 19
    { kicker: '7. feladat', title: 'Gyök a Bolzano-tétellel', steps: [
      KARTYA('A hetedik: igazold, hogy az x köb plusz x mínusz 5 egyenlő 0 egyenletnek pontosan egy valós gyöke van, és ez 1 és 2 közé esik! Add meg a gyököt egy tizedesjegyre, felezéssel!',
        7, 2, `Igazold, hogy az   ${K('x', 3)} + x − 5 = 0   egyenletnek pontosan egy valós megoldása van, és ez az ]1; 2[ intervallumba esik!\nAdd meg a megoldást egy tizedesjegyre kerekítve (az intervallum felezésével)!`),
      { say: 'Az ötlet: a létezéshez a Bolzano-tétel kell, folytonosság és előjelváltás. Az egyértelműséghez a szigorú monotonitás.', show: sor('blue', '💡', 'létezés: Bolzano;   egyértelműség: szigorúan monoton') },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás', steps: [
      { say: 'Legyen f x egyenlő x köb plusz x mínusz 5. Ez polinom, tehát folytonos. Az 1-ben mínusz 3, a 2-ben 5. Az előjel vált, tehát a Bolzano-tétel szerint van gyök az 1 és a 2 között.',
        show: sor('blue', '1', 'f folytonos;   f(1) = −3 &lt; 0,   f(2) = 5 &gt; 0   ⟶   van gyök ]1; 2[-ben') },
      { say: 'Az x köb és az x is szigorúan növekvő az egész számegyenesen, így az összegük is. Egy szigorúan növekvő függvény legfeljebb egyszer veszi fel a 0-t. Tehát pontosan egy valós gyök van.',
        show: sor('purple', '2', 'x³ és x szigorúan nő   ⟶   f szigorúan nő   ⟶   pontosan egy gyök (az egész ℝ-en)') },
      { say: 'Felezzük az intervallumot! Az 1,5-ben a függvény mínusz 0,125, negatív. Tehát a gyök az 1,5 és a 2 között van. Az 1,55-ben 0,274, pozitív. A gyök az 1,5 és az 1,55 között van.',
        show: sor('green', '3', 'f(1,5) = −0,125 &lt; 0;    f(1,55) ≈ 0,274 &gt; 0   ⟶   1,5 &lt; x &lt; 1,55') },
      { say: 'Ezért egy tizedesjegyre kerekítve a gyök 1,5.', show: valasz('pontosan egy gyök,   x ≈ <b>1,5</b>') },
      { say: 'Ellenőrzés: géppel a gyök 1,516, ez tényleg 1,5-re kerekedik.', show: ELL('x ≈ 1,516 ⟶ 1,5 ✓') },
      { say: 'A tipikus hiba: a Bolzano-tétellel akarják igazolni, hogy pontosan egy gyök van. A tétel csak azt mondja, hogy legalább egy!', show: HIBA('Bolzano: <b>legalább</b> egy gyök. A „pontosan egy”-hez monotonitás is kell!') },
    ] },
    // 21
    { kicker: '8. feladat', title: 'A koszinusz és az egyenes', steps: [
      KARTYA('A nyolcadik, a legnehezebb. Igazold, hogy a koszinusz x egyenlő x egyenletnek pontosan egy megoldása van a 0 és a pi per 2 között!',
        8, 3, 'Igazold, hogy a   cos x = x   egyenletnek pontosan egy megoldása van a   ]0; π/2[   intervallumon!'),
      { say: 'Az ötlet: rendezzünk 0-ra! Legyen g x egyenlő koszinusz x mínusz x. Erre már alkalmazható a Bolzano-tétel.', show: sor('blue', '💡', 'g(x) = cos x − x;   cos x = x   ⟺   g(x) = 0') },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás', steps: [
      { say: 'A g két folytonos függvény különbsége, tehát folytonos. A 0-ban 1, a pi per 2-ben mínusz pi per 2. Az előjel vált, tehát van gyök.',
        show: [GR('c', COS, 'a koszinuszgörbe és az y egyenlő x egyenes egyszer metszik egymást'), cs('c', { mutat: ['iv', 'c', 'e'] }),
          sor('blue', '1', `g(0) = 1 &gt; 0,    g(${tort('π', 2)}) = −${tort('π', 2)} &lt; 0   ⟶   van gyök`)] },
      { say: 'Az egyértelműség: a 0 és a pi per 2 között a koszinusz szigorúan csökken, és a mínusz x is. Így a g szigorúan csökkenő, legfeljebb egyszer 0.',
        show: sor('purple', '2', 'cos x és −x szigorúan csökken [0; π/2]-n   ⟶   g szigorúan csökken   ⟶   pontosan egy gyök') },
      { say: 'A grafikonon is látszik: a koszinuszgörbe és az egyenes egyszer metszik egymást, körülbelül a 0,739-nél.', show: [cs('c', { mutat: ['m'] }), valasz('pontosan egy megoldás,   x ≈ <b>0,739</b>')] },
      { say: 'Ellenőrzés radiánban: a 0,7-ben a g pozitív, 0,065. A 0,8-ban negatív, mínusz 0,103. A gyök tényleg közöttük van.', show: ELL('g(0,7) ≈ 0,065 &gt; 0;    g(0,8) ≈ −0,103 &lt; 0 ✓') },
      { say: 'A tipikus hiba: fokban számolják a koszinuszt. Az x itt szám, radiánban kell számolni!', show: HIBA('cos 0,7 radiánban! (fokban más jönne ki)') },
    ] },
    // 23
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a hegymászó', steps: [
      { say: 'És itt a videó eleji kérdés! Rajzoljuk fel, hol jár a hegymászó az idő függvényében! Az első nap felfelé megy, a második nap lefelé.',
        show: [GR('m', HEGY, 'két görbe: a felfelé és a lefelé út, egy közös ponttal'), cs('m', { mutat: ['f', 'l'] }), sor('blue', '❓', 'ugyanott, ugyanabban az órában?')] },
      { say: 'Legyen d t a két nap helyzetének különbsége, a t órában. Reggel 6-kor az első nap az alján van, a második nap a csúcson: a különbség negatív. Este, amikor már mindkét út véget ért, pozitív.',
        show: sor('purple', '1', 'd(t) = hely₁(t) − hely₂(t):   d(6) &lt; 0,   este d &gt; 0') },
      { say: 'A d folytonos, mert a hegymászó nem ugrál, tehát a Bolzano-tétel szerint valahol 0. Abban az időpontban mindkét nap ugyanott járt.',
        show: [cs('m', { mutat: ['m'] }), valasz('<b>Igen</b>, van ilyen pont: d folytonos és előjelet vált')] },
      { say: 'Szemléletesen: képzeld el, hogy ugyanazon a napon ketten mennek, egyikük fel, másikuk le. Biztosan találkoznak!', show: jegyzet('Két ember ugyanazon a napon: az egyik fel, a másik le – biztosan találkoznak.') },
    ] },
    // 24
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig helyettesíts be először. 0 per 0-nál keresd a közös tényezőt, gyöknél a konjugáltat.', show: sor('blue', '1', 'behelyettesítés ⟶ 0/0: szorzattá alakítás vagy konjugált') },
      { say: 'A végtelenben a nevező legnagyobb hatványával oszd el a számlálót és a nevezőt.', show: sor('purple', '2', '∞/∞: osztás a legnagyobb hatvánnyal; ∞ − ∞: konjugált') },
      { say: 'c per 0-nál és abszolút értéknél vizsgáld külön a két oldalt. Ha a számláló is 0, nem aszimptota, hanem lyuk lehet.', show: sor('red', '3', 'c/0: két oldal, előjel;   0/0: lyuk, nem aszimptota') },
      { say: 'Folytonosságnál mindkét csatlakozási pontban a bal, a függvényérték és a jobb egyenlő. Bolzano: folytonosság, előjelváltás; a pontosan egyhez monotonitás.', show: sor('green', '4', 'bal = f(x₀) = jobb;   Bolzano + monotonitás = pontosan egy gyök') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc emelt szintű gyakorló feladat! Jöjjön a házi kihívás. A függvény a 0-n kívül szinusz ax per x, a 0-ban pedig 3. Milyen a-ra folytonos? És mennyi az 1 plusz 2 per x, az x-ediken határértéke a végtelenben?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `a)  Mely a valós számra folytonos a 0-ban:   f(x) = ${tort('sin ax', 'x')},  ha x ≠ 0;    f(0) = 3?\nb)  ${LIM('+∞', K(`(1 + ${tort(2, 'x')})`, 'x'))} = ?` } },
      { say: 'Segítség: a szinusznál hozd létre a nevezőben az ax-et. Az e-snél használd az x per 2 helyettesítést.', show: jegyzet(`Tipp: ${tort('sin ax', 'x')} = a · ${tort('sin ax', 'ax')};    ${K(`(1 + ${tort(2, 'x')})`, 'x')} = ${K(`(${K(`(1 + ${tort(1, 'x/2')})`, 'x/2')})`, 2)}`) },
      { say: 'A következő videóban jön a derivált. Ügyes voltál, szia!', show: eredmeny('Jöhet a derivált! 🎉') },
    ] },
  ],
};
