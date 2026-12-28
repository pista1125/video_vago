// Érettségi · 11. Síkgeometria · 11.6 Hasonlóság, magasság- és befogótétel · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/06-hasonlosag (theory.tsx, examples.tsx); weboldal-kulcs: e-hasonlosag.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladat a párjában van: ../feladatmegoldas.
// Visszautalás: méretarány – 7.1 (és 7.1 E), Pitagorasz-tétel – 11.2, középpontos tükrözés – 11.5.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak116.js (magassag, aAlak, trapez, rajz).
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const H = require('../abrak116');

// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>';
const AB = (id, svg, leiras, w = 560) => ({ ...A.abra(id, svg, leiras), bal: true, w });
const GR = (id, o, L, leiras, w = 560) => AB(id, H.rajz({ ...o, W: w }, L), leiras, w);
const O = [0, 0], sk = (p, l) => [p[0] * l, p[1] * l];

// ---- 3. dia: középpontos hasonlóság (λ = 2 és λ = −1) ----
const HA = [[2, 0.4], [3.3, 0.4], [2.4, 1.5]];
const kep = (k, l, szin, fill, j) => [
  ...HA.map((q) => ({ k, r: true, t: 'szak', a: O, b: sk(q, l), szin: 'szurke', w: 3, szagg: '8 8' })),
  { k, r: true, t: 'sokszog', p: HA.map((q) => sk(q, l)), fill, op: 0.6, szin },
  ...HA.map((q, i) => ({ k, r: true, t: 'pont', p: sk(q, l), nev: 'ABC'[i] + j, d: l > 0 ? ['l', 'l', 'f'][i] : ['f', 'f', 'l'][i], m: 32, pr: 6, szin }))];
const NAGYIT = GR('k', { bb: [-4, 7.4, -2.2, 3.7] }, [
  { t: 'sokszog', p: HA, fill: 'kek', op: 0.6, szin: 'blue' },
  ...kep('k2', 2, 'red', 'piros', '′'), ...kep('km', -1, 'green', 'zold', '″'),
  ...HA.map((q, i) => ({ t: 'pont', p: q, nev: 'ABC'[i], d: ['l', 'l', 'f'][i], m: 32, pr: 6, szin: 'blue' })),
  { t: 'pont', p: O, nev: 'O', d: 'fb', szin: 'purple', pr: 10 },
], 'egy háromszög és a képei: kétszeres nagyítás az O pontból, illetve λ = −1-szeres kép az O túloldalán', 620);

// ---- 4. dia: λ = −2,5, OA = 4, AB = 6 ----
const A4 = [3.2, 2.4], B4 = H.harmadik(O, A4, 6, 6, -1), A5 = sk(A4, -2.5), B5 = sk(B4, -2.5);
const NEGATIV = GR('n', { bb: [-17.4, 8.2, -8.6, 10.6] }, [
  { t: 'szak', a: A4, b: B4, szin: 'blue', w: 7 }, { t: 'szak', a: O, b: A4, szin: 'szurke', w: 4 }, { t: 'szak', a: O, b: B4, szin: 'szurke', w: 4 },
  { k: 'kep', r: true, t: 'szak', a: O, b: A5, szin: 'szurke', w: 4, szagg: true }, { k: 'kep', r: true, t: 'szak', a: O, b: B5, szin: 'szurke', w: 4, szagg: true }, { k: 'kep', r: true, t: 'szak', a: A5, b: B5, szin: 'red', w: 7 },
  { k: 'kep', r: true, t: 'pont', p: A5, nev: 'A′', d: 'l', szin: 'red' }, { k: 'kep', r: true, t: 'pont', p: B5, nev: 'B′', d: 'f', szin: 'red' },
  { t: 'pont', p: O, nev: 'O', d: 'f', szin: 'purple', pr: 10 }, { t: 'pont', p: A4, nev: 'A', d: 'f', szin: 'blue' }, { t: 'pont', p: B4, nev: 'B', d: 'j', szin: 'blue' },
  { ...H.cim(O, A4, '4', 22) }, { ...H.cim(A4, B4, '6', 24), szin: 'blue' },
  { k: 'oa', r: true, ...H.cim(O, A5, '10', 28) }, { k: 'ab', r: true, ...H.cim(A5, B5, '15', -36), szin: 'red' },
], 'az AB szakasz és a λ = −2,5 arányú képe az O pont túloldalán', 620);

// ---- 5. dia: az alapesetek (4, 5, 6 és 6; 7,5; 9) ----
const h1 = [[0, 0], [6, 0]], c1 = H.harmadik(h1[0], h1[1], 4, 5), h2 = [[7.6, 0], [16.6, 0]], c2 = H.harmadik(h2[0], h2[1], 6, 7.5);
const szogek = (k, melyik) => [[h1[0], h1[1], c1], [h2[0], h2[1], c2]].flatMap(([a, b, c]) => [
  { k, r: true, t: 'szog', c: a, a: b, b: c, r: 40, nev: 'α', szin: 'red', fill: 'piros', ld: 24 }, melyik > 1 && { k, r: true, t: 'szog', c: b, a: c, b: a, r: 46, nev: 'β', szin: 'purple', ld: 24 }]);
const ESETEK = GR('e', { bb: [-0.8, 17.4, -1.7, 6.3] }, [
  { t: 'sokszog', p: [...h1, c1], fill: 'kek', op: 0.4, szin: 'blue' }, { t: 'sokszog', p: [...h2, c2], fill: 'zold', op: 0.4, szin: 'green' },
  ...szogek('szsz', 2), ...szogek('sz1', 1),
  { k: 'ket', r: true, ...H.cim(h1[0], c1, '4', 22) }, { k: 'ket', r: true, ...H.cim(h1[0], h1[1], '6', -26) },
  { k: 'ket', r: true, ...H.cim(h2[0], c2, '6', 22) }, { k: 'ket', r: true, ...H.cim(h2[0], h2[1], '9', -26) },
  { k: 'har', r: true, ...H.cim(c1, h1[1], '5', 22) }, { k: 'har', r: true, ...H.cim(c2, h2[1], '7,5', 34) },
], 'két hasonló háromszög: 4, 5, 6 és 6; 7,5; 9 egység oldalakkal', 620);

// ---- 7. dia: a fejtörő – Thalész és a piramis (alap fele 115 m, magasság 147 m) ----
const PIR = GR('p', { bb: [-128, 262, -40, 168] }, [
  { t: 'sokszog', p: [[-115, 0], [115, 0], [0, 147]], fill: 'sarga', op: 0.85, szin: 'amber' }, { t: 'szak', a: [-126, 0], b: [258, 0], szin: 'ink', w: 4 },
  { k: 'bot', r: true, t: 'szak', a: [200, 0], b: [200, 40], szin: 'green', w: 9 }, { k: 'bot', r: true, t: 'szak', a: [200, 0], b: [240, 0], szin: 'green', w: 9 },
  { k: 'bot', r: true, t: 'szak', a: [186, 54], b: [240, 0], szin: 'amber', w: 4, szagg: true }, { k: 'bot', r: true, t: 'tx', p: [200, 62], s: 'bot', d: [12, -8], szin: 'green', m: 32 },
  { k: 'bot', r: true, t: 'szog', c: [240, 0], a: [200, 0], b: [200, 40], r: 26, szin: 'red', fill: 'piros' },
  { k: 'arny', r: true, t: 'szak', a: [115, 0], b: [147, 0], szin: '#5a6478', w: 12 }, { k: 'arny', r: true, t: 'szak', a: [0, 147], b: [147, 0], szin: 'amber', w: 4, szagg: true },
  { k: 'arny', r: true, t: 'tx', p: [135, 0], s: '32 m', d: [6, 30], m: 32 },
  { k: 'fel', r: true, t: 'szak', a: [0, 0], b: [115, 0], szin: 'blue', w: 9 }, { k: 'fel', r: true, t: 'tx', p: [57, 0], s: '115 m', d: [0, 30], m: 32, szin: 'blue' },
  { k: 'mag', r: true, t: 'szak', a: [0, 0], b: [0, 147], szin: 'red', w: 6, szagg: true }, { k: 'mag', r: true, t: 'derek', c: [0, 0], a: [115, 0], b: [0, 147], m: 22 },
  { k: 'mag', r: true, t: 'tx', p: [0, 60], s: 'm = ?', d: [-50, 0], szin: 'red' }, { k: 'mag', r: true, t: 'szog', c: [147, 0], a: [0, 0], b: [0, 147], r: 34, szin: 'red', fill: 'piros' },
], 'a piramis oldalnézetben, az árnyéka és egy függőleges bot az árnyékával', 640);

// ---- 8–9. dia: A-alak és X-alak ----
const AAL = AB('a', H.aAlak({ A: [6.75, 9.9216], B: [0, 0], C: [18, 0], t: 8 / 12, W: 580, nev: { ad: '8', db: '4', ae: '10', ec: '?', de: 'DE = ?', bc: 'BC = 18' }, lat: ['de', 'ad', 'db', 'ae', 'bc'] }),
  'háromszög, benne a BC-vel párhuzamos DE szakasz', 580);
const XAL = AB('x', H.trapez({ a: 15, c: 10, m: 10, x: 2, W: 580, nev: { ab: '15', cd: '10', m1: '6', m2: '4' }, lat: ['atl', 'ab', 'cd'] }), 'trapéz a két átlójával, a metszéspont M', 580);

// ---- 10. dia: karó és fa árnyéka ----
const FA = GR('f', { bb: [-1.5, 15.2, -2, 13] }, [
  { t: 'szak', a: [-1, 0], b: [14.8, 0], szin: 'ink', w: 4 },
  { t: 'html', s: '' }, { t: 'szak', a: [0, 0], b: [0, 12], szin: 'green', w: 10 }, { t: 'szak', a: [0, 12], b: [9, 0], szin: 'amber', szagg: true, w: 4 }, { t: 'szak', a: [0, 0], b: [9, 0], szin: '#5a6478', w: 10 },
  { t: 'szak', a: [12, 0], b: [12, 2], szin: 'red', w: 10 }, { t: 'szak', a: [12, 2], b: [13.5, 0], szin: 'amber', szagg: '8 6', w: 4 }, { t: 'szak', a: [12, 0], b: [13.5, 0], szin: '#5a6478', w: 10 },
  { t: 'tx', p: [4.5, 0], s: '9 m', d: [0, 32] }, { t: 'tx', p: [12.75, 0], s: '1,5 m', d: [0, 32] }, { t: 'tx', p: [12, 1.5], s: '2 m', d: [-46, 0], szin: 'red' }, { t: 'tx', p: [0, 6], s: 'h = ?', d: [58, 0], szin: 'green' },
], 'a fa és az árnyéka, mellette a karó és az árnyéka', 480);

// ---- 11. dia: λ és λ² ----
const n0 = [[0, 0], [3, 0], [1, 2.4]], n9 = n0.map((q) => [q[0] * 2 + 4.4, q[1] * 2]), fz = (i, j) => H.kozep(n9[i], n9[j]);
const NEGY = GR('t', { bb: [-0.7, 11.1, -1, 5.4] }, [
  { t: 'sokszog', p: n0, fill: 'kek', op: 0.7, szin: 'blue' }, { t: 'sokszog', p: n9, fill: 'szurke', op: 0.4, szin: 'blue' },
  { ...H.cim(n0[0], n0[1], 'a', -26) }, { ...H.cim(n9[0], n9[1], '2a', -26) },
  { k: 'negy', r: true, t: 'sokszog', p: [n9[0], fz(0, 1), fz(0, 2)], fill: 'kek', op: 0.7, szin: 'blue' }, { k: 'negy', r: true, t: 'sokszog', p: [fz(0, 1), n9[1], fz(1, 2)], fill: 'sarga', op: 0.7, szin: 'blue' },
  { k: 'negy', r: true, t: 'sokszog', p: [fz(0, 2), fz(1, 2), n9[2]], fill: 'zold', op: 0.7, szin: 'blue' }, { k: 'negy', r: true, t: 'sokszog', p: [fz(0, 1), fz(1, 2), fz(0, 2)], fill: 'piros', op: 0.7, szin: 'blue' },
], 'egy háromszög és a kétszeres nagyítása, amely négy eredeti háromszögből áll', 600);

// ---- 12–15. dia: derékszögű háromszög a magassággal ----
const HAROM = AB('m', H.magassag({ p: 4, q: 9, W: 620, nev: { q: 'q', p: 'p', a: 'a', b: 'b', m: 'm', mt: 24 } }), 'derékszögű háromszög az átfogóhoz tartozó magassággal, két kis háromszögre bontva', 620);
const TETEL = AB('g', H.magassag({ p: 4, q: 9, W: 600, nev: { q: 'q = 9', p: 'p = 4', a: 'a', b: 'b', m: 'm', mt: 24 }, lat: ['m', 'q', 'p'] }), 'derékszögű háromszög, a magasság az átfogót 9 és 4 centis részre osztja', 600);
const VISSZA = AB('v', H.magassag({ p: 5, q: 15, W: 600, nev: { q: 'q = ?', p: 'p = 5', a: 'a = 10', b: 'b = ?', m: 'm = ?', mt: -54 }, lat: ['m', 'q', 'p', 'a', 'b', 'mn'] }), 'derékszögű háromszög: a = 10 és a vetülete p = 5', 600);

module.exports = {
  id: 'erettsegi_11_6_hasonlosag',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Hasonlóság, magasság- és befogótétel',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a hasonlóságról lesz szó, és két híres tételről: a magasságtételről és a befogótételről.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Thalész több mint kétezer-ötszáz éve megmérte az egyiptomi nagy piramis magasságát. Nem mászott fel rá, csak egy botja volt. Hogyan csinálta?',
      show: [{ t: 'emoji', e: '🏜️', at: 0.15 }, { t: 'iras', text: 'Piramis magassága egy bottal?', at: 0.55 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Egy kis segítség: sütött a nap. A választ a videó közepén mutatom meg!',
      show: [{ t: 'emoji', e: '☀️', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: középpontos hasonlóság, hasonló háromszögek, párhuzamos szelők, a kerület és a terület aránya, végül a magasságtétel és a befogótétel.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Középpontos hasonlóság', szo: 'középpontos' },
        { html: 'Hasonló háromszögek, szelők', szo: 'szelők' },
        { html: 'Kerület és terület aránya', szo: 'terület' },
        { html: 'Magasságtétel, befogótétel', szo: 'magasságtétel' }] } },
    { say: 'Füzetet, tollat, vonalzót elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.6', title: 'Hasonlóság, magasság- és befogótétel', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A hasonlóság önálló kérdésként az elmúlt évek középszintű feladatsorai közül egyben szerepelt: 2021 októberében egy háromszöget kellett középpontosan a kétszeresére nagyítani.',
        show: kiemelt('blue', 'Hasonlóság a feladatban', 'Középszinten 1, emelt szinten 5 feladatsorban (2020–2026). Legtöbbször <b>eszköz</b> egy nagyobb feladatban.') },
      { say: 'Akkor miért fontos? Mert eszköz: árnyékból magasságot, térképből területet, egy párhuzamos szakaszból hosszt számolsz vele.',
        show: sor('green', '1', 'árnyék, térkép, makett, párhuzamos szakaszok: <b>aránypár</b>') },
      { say: 'A magasságtétel és a befogótétel pedig a derékszögű háromszögben ad gyors utat, ahol Pitagorasz-tétellel hosszabb lenne.',
        show: sor('purple', '2', 'derékszögű háromszög: <b>magasságtétel</b> és <b>befogótétel</b>') },
      { say: 'A menet most is ugyanaz: ábra, adatok, összefüggés, számolás, válasz. Az ábrán jelöld az egyenlő szögeket, ebből látszik a hasonlóság!',
        show: jegyzet('Ábra – adatok – összefüggés – számolás – válasz. Jelöld az egyenlő szögeket!') },
    ] },
    // 3
    { kicker: 'Középpontos hasonlóság', title: 'Nagyítás és kicsinyítés egy pontból', steps: [
      { say: 'Van egy O pontunk és egy ABC háromszögünk. Nagyítsuk az O pontból a kétszeresére! Minden csúcsot kösd össze O-val, és mérd fel a távolságot kétszer.',
        show: [NAGYIT, cs('k', { mutat: ['k2'] }), sor('blue', '1', 'λ = 2:   OA′ = 2 · OA,   ugyanazon a félegyenesen')] },
      { say: 'Ez a középpontos hasonlóság. O a középpont, a lambda szám pedig az arány: minden pont O-tól mért távolsága lambdaszorosára változik.',
        show: kiemelt('purple', 'Középpontos hasonlóság', 'O: középpont,   λ ≠ 0: arány.   OP′ = |λ| · OP') },
      { say: 'Ha a lambda negatív, a kép az O pont túloldalára kerül. A mínusz 1-szeres kép éppen a középpontos tükrözés.',
        show: [cs('k', { mutat: ['km'] }), sor('green', '2', 'λ &lt; 0: a kép az O <b>túloldalán</b>;   λ = −1: középpontos tükrözés')] },
      { say: 'Mi marad meg? A szögek nem változnak, és minden szakasz képe párhuzamos az eredetivel. Csak a hosszak változnak, mindegyik ugyanannyiszorosára.',
        show: sor('amber', '3', 'szögek: <b>ugyanakkorák</b>;   A′B′ ∥ AB;   A′B′ = |λ| · AB') },
    ] },
    // 4
    { kicker: 'Középpontos hasonlóság', title: 'Példa: negatív arány és koordináták', steps: [
      { say: 'Az O középpontú hasonlóság aránya mínusz 2,5. OA 4 centi, AB 6 centi. Mekkora OA vessző, AA vessző és A vessző B vessző?',
        show: [NEGATIV, sor('blue', '❓', 'λ = −2,5,   OA = 4 cm,   AB = 6 cm')] },
      { say: 'A távolság az O-tól 2,5-szeres: 4-szer 2,5 az 10 centi. A hossz sosem negatív, a mínusz csak a túloldalt jelenti!',
        show: [cs('n', { mutat: ['kep', 'oa'] }), sor('purple', '1', 'OA′ = |−2,5| · 4 = <b>10 cm</b>')] },
      { say: 'Az O pont az A és az A vessző között van, ezért AA vessző 4 plusz 10, vagyis 14 centi. Az A vessző B vessző pedig 2,5-ször 6, az 15 centi.',
        show: [cs('n', { mutat: ['ab'] }), sor('green', '2', 'AA′ = 4 + 10 = <b>14 cm</b>;   A′B′ = 2,5 · 6 = <b>15 cm</b>')] },
      { say: 'És koordinátákkal? Nagyítsd a P 3; 2 pontot a K 1; 1 pontból a háromszorosára! K-ból P-be 2-t lépünk jobbra és 1-et fel. Ennek a háromszorosa: 6 jobbra, 3 fel.',
        show: sor('amber', '3', 'K(1; 1), P(3; 2), λ = 3:   KP lépés (2; 1)   ⟶   (6; 3)') },
      { say: 'Ezt a K-tól mérjük fel: 1 plusz 6 az 7, 1 plusz 3 az 4. A kép a 7; 4 pont. Vigyázz, a koordinátákat csak akkor szorozhatod közvetlenül, ha a középpont az origó!',
        show: [valasz('P′ = (1 + 6; 1 + 3) = <b>(7; 4)</b>'), telj(jegyzet('Nem (9; 6)! A koordinátákat közvetlenül csak <b>origó</b> középpontnál szorozhatod.'))] },
    ] },
    // 5
    { kicker: 'Hasonló háromszögek', title: 'Mikor hasonló két háromszög?', steps: [
      { say: 'Két háromszög hasonló, ha a szögeik páronként egyenlők, és a megfelelő oldalaik aránya mindig ugyanannyi. Ez a lambda, a hasonlóság aránya.',
        show: [ESETEK, eredmeny(`ABC ~ A′B′C′:   ${tort('a′', 'a')} = ${tort('b′', 'b')} = ${tort('c′', 'c')} = λ`)] },
      { say: 'De nem kell mindent ellenőrizni! Elég, ha két szögük páronként egyenlő. A harmadik ekkor magától egyenlő. Ezt használjuk a legtöbbször.',
        show: [cs('e', { mutat: ['szsz'] }), sor('red', '1', '<b>két szög</b> egyenlő   (a leggyakoribb!)')] },
      { say: 'Elég két oldal aránya és a közbezárt szög. Az ábrán 6 a 4-hez és 9 a 6-hoz is másfél, és a közbezárt alfa egyenlő.',
        show: [cs('e', { rejt: ['szsz'], mutat: ['sz1', 'ket'] }), sor('purple', '2', `<b>két oldal aránya</b> és a <b>közbezárt</b> szög:   ${tort(6, 4)} = ${tort(9, 6)} = 1,5`)] },
      { say: 'Elég a három oldal aránya is: a 7,5 az 5-höz szintén másfél.',
        show: [cs('e', { rejt: ['sz1'], mutat: ['har'] }), sor('green', '3', `<b>három oldal aránya</b>:   ${tort(6, 4)} = ${tort('7,5', 5)} = ${tort(9, 6)} = 1,5`)] },
      { say: 'A negyedik eset: két oldal aránya és a nagyobbikkal szemközti szög. Érettségin ritka, de tudj róla!',
        show: telj(jegyzet('4. eset: két oldal aránya és a <b>nagyobbikkal</b> szemközti szög.   Tipp: az egyenlő szögekkel szemközti oldalakat párosítsd!')) },
    ] },
    // 6
    { kicker: 'Gyakorlás', title: 'Döntsd el! Biztosan hasonlók?', steps: [
      { say: 'Négy állítás, dönts mindegyikről, mielőtt kimondom a választ! Az első: bármely két négyzet hasonló. Minden szögük 90 fok, és az oldalak aránya mindenhol ugyanaz. Igaz.',
        show: igaz('Bármely két négyzet hasonló.') },
      { say: 'A második: bármely két téglalap hasonló. A szögek stimmelnek, de egy hosszúkás és egy majdnem négyzet alakú téglalapnál az oldalak aránya más. Hamis.',
        show: hamis('Bármely két téglalap hasonló.      ellenpélda: 1 × 2 és 1 × 5') },
      { say: 'A harmadik: ha két derékszögű háromszögnek van egy-egy 35 fokos szöge, akkor hasonlók. Két szög egyenlő: a 90 és a 35 fok. Igaz.',
        show: igaz('Két derékszögű háromszög, mindkettőben van 35°-os szög: hasonlók.') },
      { say: 'A negyedik: ha két egyenlő szárú háromszögben van 40 fokos szög, akkor hasonlók. Gondold végig: a 40 fok lehet a szárszög vagy az alapon fekvő szög is! 40, 70, 70, illetve 40, 40, 100. Ez hamis.',
        show: hamis('Két egyenlő szárú háromszög, mindkettőben van 40°-os szög: hasonlók.') },
      { say: 'A tanulság: háromszögnél két szög elég, de más sokszögnél a szögek egyenlősége még kevés, ott az oldalak arányát is nézni kell.',
        show: jegyzet('Sokszögnél az egyenlő szögek nem elegek: az <b>oldalak aránya</b> is kell! (40°, 70°, 70° ≁ 40°, 40°, 100°)') },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: Thalész és a piramis', steps: [
      { say: 'És itt a videó eleji kérdés! Thalész leszúrt egy botot a homokba, és megvárta azt a pillanatot, amikor a bot árnyéka pontosan olyan hosszú, mint maga a bot.',
        show: [PIR, cs('p', { mutat: ['bot'] }), sor('green', '1', 'a bot árnyéka = a bot hossza')] },
      { say: 'A napsugarak párhuzamosak, ezért a piramis magassága és az árnyéka ugyanolyan háromszöget alkot, mint a bot és az árnyéka. Mindkettőben van egy derékszög és egy egyenlő szög: hasonlók.',
        show: [cs('p', { mutat: ['arny', 'mag'] }), sor('purple', '2', 'párhuzamos sugarak: két egyenlő szög ⟶ <b>hasonló</b> háromszögek')] },
      { say: 'Tehát ekkor a piramis magassága is egyenlő az árnyéka hosszával. De honnan mérjük az árnyékot? A piramis közepétől!',
        show: [cs('p', { mutat: ['fel'] }), sor('blue', '3', 'magasság = árnyék, a piramis <b>közepétől</b> mérve')] },
      { say: 'Az alap éle 230 méter, a fele 115. Ha az árnyék a piramis szélétől még 32 méterre ér el, a magasság 115 plusz 32, vagyis 147 méter. Ennyi volt eredetileg a nagy piramis!',
        show: valasz('m = 115 + 32 = <b>147 m</b>') },
      { say: 'És ha a bot árnyéka nem ugyanakkora, mint a bot? Semmi baj, akkor aránypárt írunk. Mindjárt ki is próbálod.',
        show: telj(jegyzet('Az ábrán a botot felnagyítottuk. Más napszakban: magasság : árnyék ugyanaz az arány mindkettőnél.')) },
    ] },
    // 8
    { kicker: 'Párhuzamos szelők', title: 'Párhuzamos szelők: az A-alak', steps: [
      { say: 'Az ABC háromszögben a DE szakasz párhuzamos a BC-vel. Ez az A-alak. AD 8, DB 4, AE 10, BC 18 centi. Mekkora EC és DE?',
        show: [AAL, cs('a', { mutat: ['ec'] }), sor('blue', '❓', 'DE ∥ BC;   EC = ?   DE = ?')] },
      { say: 'A párhuzamos szelők tétele: a két száron a szakaszok aránya egyenlő. AD úgy aránylik a DB-hez, mint AE az EC-hez. Beírjuk a számokat: 8 per 4 egyenlő 10 per EC.',
        show: [lev(tort('AD', 'DB'), tort('AE', 'EC')), lev(tort(8, 4), tort(10, 'EC'), '· EC')] },
      { say: '8 per 4 az 2, tehát kétszer EC egyenlő 10. Osztunk 2-vel: EC egyenlő 5 centi.',
        show: [lev('2 · EC', '10', ': 2'), lev('EC', '5'), valasz('EC = <b>5 cm</b>')] },
    ] },
    // 9
    { kicker: 'Párhuzamos szelők', title: 'Az A-alak: a párhuzamos szakasz', steps: [
      { say: 'A párhuzamos szakaszokhoz viszont a két hasonló háromszög kell: a kis ADE és a nagy ABC. A nagy háromszög oldala nem a DB, hanem az egész AB: 8 meg 4, az 12 centi.',
        show: [AAL, cs('a', { mutat: ['ec', 'kis', 'den'] }), sor('purple', '1', 'ADE ~ ABC,   AB = 8 + 4 = 12 cm')] },
      { say: 'DE úgy aránylik a BC-hez, mint AD az AB-hez. A számokkal: DE per 18 egyenlő 8 per 12.',
        show: [lev(tort('DE', 'BC'), tort('AD', 'AB')), lev(tort('DE', 18), tort(8, 12), '· 18')] },
      { say: 'Szorzunk 18-cal: DE egyenlő 18-szor 8 per 12, vagyis 12 centi.', show: [lev('DE', tort('18 · 8', 12)), lev('DE', '12'), valasz('DE = <b>12 cm</b>')] },
      { say: 'Ez a téma legnagyobb csapdája! Ha a párhuzamos szakaszok is szerepelnek, mindig kis háromszög per nagy háromszög az arány, sosem rész per rész.',
        show: telj(jegyzet('Párhuzamos szakaszoknál: <b>kis / nagy</b> háromszög (8 : 12), nem rész / rész (8 : 4)!')) },
    ] },
    // 10
    { kicker: 'Párhuzamos szelők', title: 'Az X-alak: a trapéz átlói', steps: [
      { say: 'Egy trapéz alapjai 15 és 10 centi, a magassága 10 centi. Az átlók az M pontban metszik egymást. Mekkora az ABM és a CDM háromszög területe?',
        show: [XAL, sor('blue', '❓', 'T(ABM) = ?   T(CDM) = ?')] },
      { say: 'Az M-nél csúcsszögek vannak, a párhuzamos alapoknál pedig váltószögek. Két szög egyenlő, tehát a két háromszög hasonló. Az arány 15 a 10-hez, vagyis 3 a 2-höz.',
        show: [cs('x', { mutat: ['t1', 't2'] }), sor('purple', '1', `csúcsszög + váltószög:   ABM ~ CDM,   λ = ${tort(15, 10)} = ${tort(3, 2)}`)] },
      { say: 'A magasságok aránya is 3 a 2-höz, legyenek 3x és 2x. Az összegük a trapéz magassága: 3x plusz 2x egyenlő 10, vagyis 5x egyenlő 10. Osztunk 5-tel: x egyenlő 2, tehát a magasságok 6 és 4 centi.',
        show: [lev('3x + 2x', '10'), lev('5x', '10', ': 5'), lev('x', '2', 'magasságok: 6 és 4'), cs('x', { mutat: ['mag'] })] },
      { say: 'A területek: 15-ször 6 per 2, az 45. 10-szer 4 per 2, az 20 négyzetcenti.',
        show: [SZ(150, 330)('T(ABM)', `${tort('15 · 6', 2)} = <b>45 ${CM2}</b>`, null, { uj: true }), SZ(150, 330)('T(CDM)', `${tort('10 · 4', 2)} = <b>20 ${CM2}</b>`)] },
      { say: 'Figyeld meg: az oldalak aránya 3 a 2-höz, a területeké viszont 45 a 20-hoz, vagyis 9 a 4-hez. Ez a 3 ketted négyzete! Nem véletlen, mindjárt meglátod.',
        show: telj(sor('amber', '👀', `${tort(45, 20)} = ${tort(9, 4)} = (${tort(3, 2)})<sup>2</sup>`)) },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben az ABC háromszögben DE párhuzamos BC-vel, AD 6, DB 3, BC 12 centi. Mekkora DE? A b) részben egy 2 méteres karó árnyéka 1,5 méter, ugyanekkor egy fa árnyéka 9 méter. Milyen magas a fa? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'a)  ABC háromszög, DE ∥ BC,  AD = 6 cm,  DB = 3 cm,  BC = 12 cm.   DE = ?\nb)  Egy 2 m-es karó árnyéka 1,5 m, egy fáé ugyanekkor 9 m.   Milyen magas a fa?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben az egész AB oldal 6 plusz 3, az 9. DE úgy aránylik a 12-höz, mint 6 a 9-hez.',
        show: [FA, sor('blue', 'a', 'AB = 6 + 3 = 9'), lev(tort('DE', 12), tort(6, 9), '· 12')] },
      { say: 'Szorzunk 12-vel: DE egyenlő 8 centi.', show: lev('DE', '<b>8 cm</b>') },
      { say: 'A b) részben a magasság és az árnyék aránya mindkettőnél ugyanaz: h per 9 egyenlő 2 per 1,5. Szorzunk 9-cel: h egyenlő 18 per 1,5, vagyis 12 méter.',
        show: [lev(tort('h', 9), tort(2, '1,5'), '· 9', { uj: true }), lev('h', `${tort(18, '1,5')} = <b>12 m</b>`)] },
      { say: 'Ha az a) részben 24 jött ki, rész per részt számoltál. Józan ésszel is látszik: a DE nem lehet hosszabb a BC-nél!',
        show: jegyzet('DE = 24? Az a 6 : 3 arány. A DE rövidebb, mint a BC!') },
    ] },
    // 12
    { kicker: 'Kerület és terület', title: 'Hogyan változik a kerület és a terület?', steps: [
      { say: 'Nagyítsunk egy háromszöget a kétszeresére! Minden oldala kétszeres, így a kerülete is kétszeres. És a területe? Nézd: négy eredeti háromszög fér bele!',
        show: [NEGY, cs('t', { mutat: ['negy'] }), sor('blue', '1', 'λ = 2:   kerület · 2,   terület · <b>4</b>')] },
      { say: 'Általánosan: a kerület és minden hossz lambdaszoros, a terület viszont lambda négyzetszeres.',
        show: eredmeny(`${tort('K′', 'K')} = λ        ${tort('T′', 'T')} = ${N('λ')}`) },
      { say: 'Példa: két hasonló háromszög kerülete 18 és 30 centi, a kisebb területe 18 négyzetcenti. A lambda 30 per 18, vagyis 5 harmad.',
        show: sor('green', '2', `K = 18, K′ = 30, T = 18:   λ = ${tort(30, 18)} = ${tort(5, 3)}`) },
      { say: 'A területek aránya ennek a négyzete: T vessző per 18 egyenlő 25 kilenced. Szorzunk 18-cal: T vessző egyenlő 50 négyzetcenti.',
        show: [lev(tort('T′', 18), `(${tort(5, 3)})<sup>2</sup> = ${tort(25, 9)}`, '· 18'), lev('T′', `50 ${CM2}`)] },
      { say: 'Visszafelé gyököt vonunk: ha a területek aránya 9, az oldalaké gyök 9, vagyis 3.',
        show: sor('purple', '3', `λ = √(T′ : T)      pl. T′ : T = 9 ⟶ λ = 3`) },
      { say: 'A méretarányt a 7.1-es videóból már ismered. Egy 1 a 20 ezerhez térképen 1 centi 200 méter. De 1 négyzetcenti az 200-szor 200, vagyis 40 ezer négyzetméter, az 4 hektár! Egy 5 négyzetcentis park tehát 20 hektáros.',
        show: telj(sor('amber', '🗺️', `1 : 20 000:   1 cm ⟶ 200 m,   1 ${CM2} ⟶ (200 m)<sup>2</sup> = 40 000 m<sup>2</sup> = 4 ha;      5 ${CM2} ⟶ <b>20 ha</b>`)) },
    ] },
    // 13
    { kicker: 'Derékszögű háromszög', title: 'Egy magasság, három hasonló háromszög', steps: [
      { say: 'Vegyél egy derékszögű háromszöget, és húzd meg az átfogóhoz tartozó magasságát! A D talppont az átfogót két szeletre osztja: q és p.',
        show: [HAROM, cs('m', { mutat: ['m', 'q', 'p', 'a', 'b'] }), sor('blue', '1', 'm: magasság;   p + q = c   (az átfogó)')] },
      { say: 'A p szelet az a befogó alatt van: ez az a befogó merőleges vetülete az átfogón. A q pedig a b befogóé.',
        show: sor('amber', '2', 'p: az <b>a</b> befogó vetülete;   q: a <b>b</b> befogó vetülete') },
      { say: 'Most jönnek a szögek. A-nál alfa, B-nél béta, és alfa plusz béta 90 fok. Ezért a C-nél a magasság két oldalán is béta és alfa van, csak fordítva.',
        show: [cs('m', { mutat: ['sz', 'sz2'] }), sor('purple', '3', 'α + β = 90°   ⟶   C-nél is β és α')] },
      { say: 'Így mindhárom háromszögnek ugyanazok a szögei: alfa, béta és 90 fok. A nagy és a két kicsi mind hasonló egymáshoz!',
        show: [cs('m', { mutat: ['kis'] }), eredmeny('ABC ~ ACD ~ CBD')] },
      { say: 'A két tétel, ami most jön, ebből a hasonlóságból következik. A teljes bizonyítást az emelt szintű videóban látod.',
        show: telj(jegyzet('Ebből jön a magasságtétel és a befogótétel (bizonyítás: emelt szintű videó).')) },
    ] },
    // 14
    { kicker: 'A két tétel', title: 'Magasságtétel és befogótétel', steps: [
      { say: 'A magasságtétel: a magasság négyzete egyenlő a két szelet szorzatával. Más szóval a magasság a két szelet mértani közepe.',
        show: [TETEL, eredmeny(`Magasságtétel:   ${N('m')} = p · q`)] },
      { say: 'A befogótétel: a befogó négyzete egyenlő az átfogó és a befogó saját vetületének szorzatával.',
        show: eredmeny(`Befogótétel:  ${N('a')} = c · p,   ${N('b')} = c · q`) },
    ] },
    // 15
    { kicker: 'A két tétel', title: 'A két tétel számokkal', steps: [
      { say: 'Nézzük számokkal! A szeletek 9 és 4 centi. A magasságtétel: m négyzet egyenlő 4-szer 9, az 36. Gyököt vonunk: a magasság 6 centi.',
        show: [TETEL, cs('g', { mutat: ['mn'] }), lev(N('m'), '4 · 9 = 36', '√'), lev('m', '6')] },
      { say: 'Az átfogó 4 meg 9, az 13. Az a befogó vetülete a 4-es szelet: a négyzet egyenlő 13-szor 4, az 52. Gyököt vonunk: a körülbelül 7,21 centi.',
        show: [cs('g', { mutat: ['a'] }), lev(N('a'), '13 · 4 = 52', '√', { uj: true }), lev('a', '7,21', null, { jel: '≈' })] },
      { say: 'A b befogó vetülete a 9-es szelet: b négyzet egyenlő 13-szor 9, az 117. Gyököt vonunk: b körülbelül 10,82 centi.',
        show: [cs('g', { mutat: ['b'] }), lev(N('b'), '13 · 9 = 117', '√', { uj: true }), lev('b', '10,82', null, { jel: '≈' })] },
      { say: 'A terület az átfogóval és a magassággal: 13-szor 6 per 2, az 39 négyzetcenti. Ellenőrzés a két befogóval: gyök 52-ször gyök 117 per 2, az is 39.',
        show: telj(sor('green', '✓', `T = ${tort('13 · 6', 2)} = <b>39 ${CM2}</b>      Ellenőrzés: ${tort('√52 · √117', 2)} = ${tort(78, 2)} = 39 ✓`)) },
    ] },
    // 16
    { kicker: 'A két tétel', title: 'Visszafelé: egy befogóból és a vetületéből', steps: [
      { say: 'Az egyik befogó 10 centi, a vetülete az átfogón 5 centi. Mekkora az átfogó, a másik befogó és a magasság?',
        show: [VISSZA, sor('blue', '❓', 'a = 10 cm,   p = 5 cm;   c, b, m = ?')] },
      { say: 'A befogótétel: 10 négyzet egyenlő c-szer 5, vagyis 100 egyenlő 5c. Osztunk 5-tel: az átfogó 20 centi.',
        show: [lev(N(10), 'c · 5'), lev('100', '5c', ': 5'), lev('20', 'c', 'q = 20 − 5 = 15')] },
      { say: 'A másik szelet 20 mínusz 5, az 15. Újra a befogótétel: b négyzet egyenlő 20-szor 15, az 300. Gyököt vonunk: b körülbelül 17,32 centi.',
        show: [lev(N('b'), '20 · 15 = 300', '√', { uj: true }), lev('b', '17,32', null, { jel: '≈' })] },
      { say: 'A magasságtétel: m négyzet egyenlő 5-ször 15, az 75. Gyököt vonunk: m körülbelül 8,66 centi.',
        show: [lev(N('m'), '5 · 15 = 75', '√', { uj: true }), lev('m', '8,66', null, { jel: '≈' }), valasz('c = <b>20</b>,   b ≈ <b>17,32</b>,   m ≈ <b>8,66 cm</b>')] },
      { say: 'Ellenőrizz Pitagorasz-tétellel: 100 plusz 300 az 400, ez 20 négyzete. Stimmel!', show: sor('green', '✓', `Ellenőrzés: ${N(10)} + 300 = 400 = ${N(20)} ✓`) },
      { say: 'Melyik vetület tartozik melyik befogóhoz? Amelyikkel közös csúcsa van az átfogón. A betűket ne magold, mert a feladatok felcserélhetik őket!',
        show: telj(jegyzet('befogó² = teljes átfogó · a befogó <b>alatti</b> vetület   (közös csúcs az átfogón)')) },
    ] },
    // 17
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a területet is lambdával szorzod. Ha az oldal háromszoros, a terület kilencszeres.',
        show: sor('red', '1', `terület: · ${N('λ')}      (λ = 3 ⟶ T · 9, nem T · 3)`) },
      { say: 'A második: A-alakban rész per részt írsz a párhuzamos szakaszokhoz. Mindig kis háromszög per nagy háromszög!',
        show: sor('red', '2', `${tort('DE', 'BC')} = ${tort('AD', 'AB')},   nem ${tort('AD', 'DB')}`) },
      { say: 'A harmadik: elmarad a gyökvonás. A magasság nem p-szer q, hanem annak a gyöke.',
        show: sor('red', '3', 'm = √(p · q),   nem p · q') },
      { say: 'A negyedik: a befogótételben a másik befogó vetületével szorzol. A saját vetülete kell, amelyik alatta van.',
        show: sor('red', '4', `${N('a')} = c · p: a <b>saját</b> vetület, és a <b>teljes</b> átfogó`) },
      { say: 'Az ötödik: rossz oldalakat párosítasz. Az egyenlő szögekkel szemközti oldalak tartoznak össze, vagy tedd nagyság szerint sorba az oldalakat!',
        show: sor('red', '5', 'egyenlő szögekkel <b>szemközti</b> oldalak tartoznak össze') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Az a) részben egy derékszögű háromszög befogói 6 és 8 centisek. Mekkora az átfogó, a két vetület és az átfogóhoz tartozó magasság? A b) részben két hasonló sokszög kerületének aránya 3 a 4-hez, a kisebb területe 27 négyzetcenti. Mekkora a nagyobbé? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Derékszögű háromszög, a = 6 cm,  b = 8 cm.   c = ?   p = ?   q = ?   m = ?\nb)  Két hasonló sokszög: K₁ : K₂ = 3 : 4,  T₁ = 27 cm².   T₂ = ?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben az átfogó Pitagorasz-tétellel: 6 négyzet plusz 8 négyzet egyenlő c négyzet, vagyis 100 egyenlő c négyzet. Gyököt vonunk: c egyenlő 10.',
        show: [lev(`${N(6)} + ${N(8)}`, N('c')), lev('100', N('c'), '√'), lev('10', 'c')] },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.: vetületek, magasság', steps: [
      { say: 'Jöhet a befogótétel! 6 négyzet egyenlő 10-szer p. Osztunk 10-zel: p egyenlő 3,6 centi.', show: [lev(N(6), '10p', ': 10'), lev('3,6', 'p')] },
      { say: 'A másik befogóval: 8 négyzet egyenlő 10-szer q. Osztunk 10-zel: q egyenlő 6,4 centi. Az összegük tényleg 10.',
        show: [lev(N(8), '10q', ': 10', { uj: true }), lev('6,4', 'q', '3,6 + 6,4 = 10 ✓')] },
      { say: 'A magasságtétel: m négyzet egyenlő 3,6-szer 6,4, az 23,04. Gyököt vonunk: m egyenlő 4,8 centi. Kétféle területből is ez jön ki: 6-szor 8 per 10.',
        show: [lev(N('m'), '3,6 · 6,4 = 23,04', '√', { uj: true }), lev('m', '4,8', `${tort('6 · 8', 10)} = 4,8 ✓`), valasz('c = <b>10</b>,   p = <b>3,6</b>,   q = <b>6,4</b>,   m = <b>4,8 cm</b>')] },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.: a b) rész', steps: [
      { say: 'A b) részben a lambda 4 harmad, a területek aránya ennek a négyzete, 16 kilenced.',
        show: [sor('green', 'b', `λ = ${tort(4, 3)},   T₁ = 27 ${CM2}`), lev(tort('T₂', 27), `(${tort(4, 3)})<sup>2</sup>`), lev(tort('T₂', 27), tort(16, 9), '· 27')] },
      { say: 'Szorzunk 27-tel: a nagyobb terület 48 négyzetcenti.', show: [lev('T₂', '48'), valasz(`T₂ = <b>48 ${CM2}</b>`)] },
      { say: 'Ha 36 jött ki, a 4 harmadot elfelejtetted négyzetre emelni.', show: jegyzet('36? Ez 27 · 4/3: a területhez a λ² kell!') },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A középpontos hasonlóság a szögeket megtartja, a hosszakat lambda abszolútértékszeresére változtatja.',
        show: sor('blue', '1', 'középpontos hasonlóság: szögek maradnak, A′B′ = |λ| · AB') },
      { say: 'Két háromszög hasonló, ha két szögük egyenlő. Ha párhuzamos szakaszt látsz, keresd az A-alakot vagy az X-alakot, és írj kis per nagy arányt!',
        show: sor('green', '2', `két egyenlő szög ⟶ hasonló;   A-alak: ${tort('DE', 'BC')} = ${tort('AD', 'AB')};   X-alak: váltószögek`) },
      { say: 'A kerület lambdaszoros, a terület lambda négyzetszeres.', show: sor('amber', '3', `${tort('K′', 'K')} = λ,   ${tort('T′', 'T')} = ${N('λ')}`) },
      { say: 'Derékszögű háromszögben: m négyzet egyenlő p-szer q, a négyzet egyenlő c-szer p, b négyzet egyenlő c-szer q.',
        show: sor('purple', '4', `${N('m')} = p · q,      ${N('a')} = c · p,      ${N('b')} = c · q`) },
      { say: 'A következő videóban feladatokon gyakorolunk, köztük egy hivatalos érettségi feladaton. Ügyes voltál, szia!', show: eredmeny('Megvan a hasonlóság! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
