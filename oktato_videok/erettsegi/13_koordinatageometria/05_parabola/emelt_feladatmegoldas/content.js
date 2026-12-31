// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.5 A parabola · EMELT SZINTŰ FELADATMEGOLDÁS (csak emelt altéma)
// Hivatalos (OH) emelt szintű részfeladatok, a pontozás a javítási-értékelési útmutatóból (15 pont):
// 2025. máj. 4. b) (4 p), 2022. máj. 9. a) (4 p), 9. b) (7 p); négy saját gyakorló feladat (alagút, golyó a tálban, érintők a vezéregyenesről,
// érintőkörök középpontjai) és házi kihívás. Az emelt tananyag példáit nem ismétli.
// Csak visszautalás: 2025. máj. 4. a) (a kör egyenlete) – 13.4 E; a 2022. máj. 9. c) (terület integrállal) a 10.4 E továbbgyakorló feladata.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 29. Ábrák: ../abrak135.js és ../../koordgeo.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const { koord, GR, parab, vez, pont, pontN, tav, korL, korR, hajtas, E, N, PE, kk, pt, AV, V } = require('../abrak135');

const telj = (e) => ({ ...e, teljes: true });
const GY = 'Gyakorló feladat';
const P2 = tort('p', 2);
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const OTLET = (html) => sor('amber', '💡', html);
const KARTYA = (say, n, szint, forras, pont_, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont_, html)), telj(SZUNET().show)] });
const Q = [2 * Math.SQRT2, 4];

// 1. feladat: B(7; 6) tengelypont, A(5; 14)
const F1 = koord({ x: [-1, 11], y: [-1, 15], W: 400, kihagyX: [5, 7], kihagyY: [14, 6] }, [
  parab(7, 6, 0.5, { k: 'g' }), pont([7, 6], 'B', 'l'), pont([5, 14], 'A', 'b', { d: 200 })]);
// 2–3. feladat: x² + 2y = 16, x² + (y − 3)² = 9, Q(2√2; 4)
const KP = [parab(0, 8, -2), korL([0, 3], 3)];
const F2 = koord({ x: [-5, 5], y: [-1, 10], W: 500, kihagyY: [3, 7, 8, 9] }, [...KP,
  pont([0, 8], 'T', 'fj', { k: 't' }), pontN([0, 7.5], 'F', 'b', { k: 'f', szin: 'green', dd: 30, d: 200 }), pontN([0, 3], 'C', 'j', { k: 'c', szin: 'blue' })]);
const F3 = koord({ x: [-5, 5], y: [-1, 10], W: 460, kihagyX: [4], kihagyY: [3, 4] }, [...KP,
  { t: 'egyenes', k: 'e', r: true, n: [2 * Math.SQRT2, 1, 12], szin: 'red', nev: 'e', ny: 9.2, nd: [30, 0] }, { t: 'vektor', k: 'n', r: true, a: [0, 3], b: Q, nev: 'n', szin: 'green' }, { t: 'derek', k: 'e', r: true, c: Q, a: [0, 3], b: [Q[0] - 1, Q[1] + 2 * Math.SQRT2], m: 22 },
  pontN([0, 3], 'C', 'b', { szin: 'blue' }), pontN(Q, 'Q', 'j', { d: 10, dd: 38 })]);
// 4. feladat: alagút, y = 5 − x²/5; teherautó: 2,4 m széles, 3,8 m magas
const auto = (k, x, fill) => [{ t: 'sokszog', k, r: true, p: [[x, 0], [x + 2.4, 0], [x + 2.4, 3.8], [x, 3.8]], fill, op: 0.55, szin: 'ink' }];
const F4 = koord({ x: [-6, 6], y: [-1, 6], W: 640, kihagyY: [5, 4, 1, 2, 3, -1] }, [
  parab(0, 5, -5, { tol: -5, ig: 5, w: 9 }), pont([0, 5], 'T', 'fj'), pontN([5, 0], '', 'f'), pontN([-5, 0], '', 'f'),
  pontN([0, 3.75], 'F', 'b', { k: 'f', szin: 'amber' })]);
const F4B = koord({ x: [-6, 6], y: [-1, 6], W: 640, kihagyY: [5, 4, 1, 2, 3, -1] }, [
  auto('s', 0.2, 'piros'), auto('m', -1.2, 'zold'), parab(0, 5, -5, { tol: -5, ig: 5, w: 9 }),
  pontN([1.2, 4.712], '', 'f', { k: 'm', szin: 'green' }), pontN([2.6, 3.648], '', 'f', { k: 's', szin: 'red' })]);
// 5. feladat: golyó a tálban, x² = 12y
const TAL = (L) => koord({ x: [-18, 18], y: [-2, 28], lepes: 2, szam: 6, W: 540, kihagyY: [6, 12, 18] }, [parab(0, 0, 12, { w: 8 }), ...L]);
const F5A = TAL([korR('k', [0, 6], 6), pontN([0, 6], 'K', 'j', { k: 'k', szin: 'blue' }), tav([0, 0], [0, 6], '6', { k: 'k', szin: 'amber', nd: [0, 6] })]);
const F5B = TAL([korR('k', [0, 15], 12), pontN([0, 15], 'K', 'j', { k: 'k', szin: 'blue' }), tav([-Math.sqrt(108), 9], [0, 15], '12', { k: 'p', szin: 'green' }),
  pontN([Math.sqrt(108), 9], '', 'f', { k: 'p', szin: 'red' }), pontN([-Math.sqrt(108), 9], '', 'f', { k: 'p', szin: 'red' }), tav([0, 0], [0, 3], '', { k: 'h', szin: 'red', w: 13 })]);
// 6. feladat: x² = 8y, Q(−3; −2)
const F6 = koord({ x: [-10, 6], y: [-4, 10], W: 560, kihagyX: [-2, 2, -4], kihagyY: [2, 1, -2, -3] }, [
  parab(0, 0, 8), vez(-2, { nx: 5.2, nd: [0, 28] }), { t: 'egyenes', k: 'e', r: true, m: -2, b0: -8, szin: 'blue' }, { t: 'egyenes', k: 'e', r: true, m: 0.5, b0: -0.5, szin: 'blue' },
  { t: 'derek', k: 'd', r: true, c: [-3, -2], a: [-8, 8], b: [2, 0.5], m: 24 }, { t: 'szak', k: 'h', r: true, a: [-8, 8], b: [2, 0.5], szin: 'green', w: 6 },
  pontN([-8, 8], 'E₁', 'j', { k: 'e', d: 20, dd: 44 }), pontN([2, 0.5], 'E₂', 'l', { k: 'e', d: 285, dd: 54 }), pontN([0, 2], 'F', 'fj', { szin: 'green' }), pontN([-3, -2], 'Q', 'l')]);
// a fejtörő: papírhajtogatás
const FH = hajtas(640);
// 7. feladat: K(0; 3), r = 1, az x tengelyt felülről érintő körök
const F7 = koord({ x: [-8, 8], y: [-2, 8], W: 640, kihagyX: [4], kihagyY: [3, 1, -1, 2] }, [
  korL([0, 3], 1, { szin: 'blue', fill: 'kek' }), pontN([0, 3], 'K', 'f', { szin: 'blue', d: 160, dd: 52 }), korR('a', [4, 3], 3, { szin: 'amber', w: 5 }), tav([4, 0], [4, 3], 'y', { k: 'a', szin: 'amber', masik: true }),
  tav([0, 3], [4, 3], 'y + 1', { k: 'b', szin: 'green', nd: [16, 0] }), pontN([4, 3], 'P', 'j', { k: 'a', d: 352, dd: 40 }), vez(-1, { k: 'd', nev: 'y = −1', nx: -6, nd: [0, 26] }), tav([4, -1], [4, 0], '', { k: 'd', szin: 'red' }), parab(0, 1, 8, { k: 'g' })]);

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban
const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

// levezetéssor rögzített (px) szélességű bal oldallal: a hosszú bal oldal is elfér, és az egyenlőségjelek egymás alatt maradnak
const szl = (w) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;text-align:right;white-space:nowrap">${b}</span>`, j, muv, o);

module.exports = {
  id: 'erettsegi_13_5_emelt_parabola_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'A parabola – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most parabolás feladatok jönnek emelt szinten: három érettségi részfeladat és négy gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Rajzolj egy pontot egy papírlap alsó széle fölé! Hajtsd rá a lap alsó szélének egy pontját, és simítsd le! Ismételd meg sokszor, mindig más ponttal!',
      show: [{ t: 'emojik', e: ['📄', '✏️'], at: 0.1 }, { t: 'iras', text: 'az alsó szél pontjai  →  a pontra', at: 0.45 }] },
    { say: 'A sok hajtásvonal egy szép görbét rajzol ki. Melyik görbe ez, és miért? Próbáld ki, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.2 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.75 }] },
    { say: 'Lesz paraméter és fókusz, közös érintő, egy alagút, egy golyó a tálban, és egy szép bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Paraméter, fókusz', szo: 'fókusz' }, { html: 'Közös érintő', szo: 'érintő' },
        { html: 'Alagút és golyó a tálban', szo: 'alagút' }, { html: 'Bizonyítás', szo: 'bizonyítás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.5', title: 'A parabola – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A paraméter egy pontból', steps: [
      KARTYA('Az első 2025 májusából való, 4 pontért. Adott az A 5; 14 és a B 7; 6 pont. Az y egyenlő 1 per 2p-szer x mínusz u a négyzeten, plusz v egyenletű parabola tengelypontja a B pont, és a parabola illeszkedik az A pontra. Határozd meg a p paraméter értékét!',
        1, 1, '2025. május · emelt, I. rész, 4. b)', 4, `Adott az ${pt('A', 5, 14)} és a ${pt('B', 7, 6)} pont a koordináta-rendszerben.\nb) Az y = ${tort(1, '2p')}${N('(x − u)')} + v egyenletű parabola tengelypontja a B pont, és a parabola illeszkedik az A pontra. Határozza meg a parabola p paraméterének értékét!`),
      { say: 'Az a) részt, a két ponton átmenő kör egyenletét, a 13.4-es emelt feladatvideóban oldottuk meg.', show: telj(sor('indigo', '↺', `a) rész:  ${E(`${N('x')} + ${N('(y − 8,5)')} = 55,25`)}   (a 13.4-es emelt feladatvideóban)`)) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: két behelyettesítés', steps: [
      { say: 'A tengelypont koordinátái az u és a v. Tehát u egyenlő 7, v egyenlő 6.', show: [GR('p', F1, 'az A(5; 14) és a B(7; 6) pont', 400), sor('blue', '•', `u = 7,   v = 6:     y = ${tort(1, '2p')}${N('(x − 7)')} + 6`)] },
      { say: 'Az A rajta van a parabolán, ezért beírhatod: 14 egyenlő 1 per 2p-szer 5 mínusz 7 a négyzeten, plusz 6. Az 5 mínusz 7 négyzete 4. Kivonok 6-ot: 8 egyenlő 4 per 2p.',
        show: [lev('14', `${tort(1, '2p')} · ${N('(5 − 7)')} + 6`, '− 6'), lev('8', tort(4, '2p'), 'egyszerűsítés')] },
      { say: 'Egyszerűsítek: 8 egyenlő 2 per p. Szorzok p-vel: 8p egyenlő 2. Osztok 8-cal: p egyenlő egynegyed.',
        show: [lev('8', tort(2, 'p'), '· p'), lev('8p', '2', ': 8'), cs('p', { mutat: ['g'] }), valasz(`p = <b>${tort(1, 4)}</b> = 0,25`)] },
      { say: 'Ellenőrzés: a parabola y egyenlő 2-szer x mínusz 7 a négyzeten plusz 6. Az 5 helyen 8 plusz 6, az 14.', show: ELL('2 · 4 + 6 = 14 ✓') },
      { say: 'A pontozás: a tengelypont, az egyenlet, a behelyettesítés és a p egy-egy pont. A tipikus hiba: a 2p értékét írják válasznak. A 2p egyketted, a p ennek a fele!',
        show: [telj(pontok('tengelypont: 1 + egyenlet: 1 + behelyettesítés: 1 + p értéke: 1')), telj(jegyzet(`2p = ${tort(1, 2)}, de a kérdés a <b>p</b> volt!`))] },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Fókusz és középpont', steps: [
      KARTYA('A második 2022 májusából való, 4 pontért. Adott az x négyzet plusz 2y egyenlő 16 egyenletű parabola és az x négyzet plusz y mínusz 3 a négyzeten egyenlő 9 egyenletű kör. Határozd meg a parabola fókuszpontjának és a kör középpontjának a koordinátáit!',
        2, 2, '2022. május · emelt, II. rész, 9. a)', 4, `Adott az ${E(`${N('x')} + 2y = 16`)} egyenletű parabola és az ${E(`${N('x')} + ${N('(y − 3)')} = 9`)} egyenletű kör.\na) Határozza meg a parabola fókuszpontjának és a kör középpontjának a koordinátáit!`),
      { say: 'Az ötlet: hozd a parabolát tengelyponti alakra, úgy, hogy a bal oldalon csak az x négyzet maradjon!', show: OTLET(`bal oldalon csak ${N('x')}   ⟶   tengelypont, p, irány`) },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: rendezés, tengelypont, p fele', steps: [
      { say: 'Rendezzük át! Kivonok 2y-t: x négyzet egyenlő mínusz 2y plusz 16. A jobb oldalon kiemelek mínusz 2-t: mínusz 2-szer, zárójel, y mínusz 8.',
        show: [GR('k', F2, 'a parabola és a kör', 500), lev(E(`${N('x')} + 2y`), '16', '− 2y'), lev(N('x'), '−2y + 16', 'kiemelés'), lev(N('x'), '−2(y − 8)')] },
      { say: 'A tengelypont 0; 8, és a mínusz jel miatt lefelé nyílik.', show: [cs('k', { mutat: ['t'] }), sor('purple', '1', `${pt('T', 0, 8)},   lefelé nyílik`)] },
      { say: '2p egyenlő 2, tehát p egyenlő 1, a fele 0,5. A fókusz fél egységgel a tengelypont alatt van: 0; 7,5.', show: [cs('k', { mutat: ['f'] }), sor('purple', '2', `p = 1,   ${P2} = 0,5`), valasz(`fókusz:  <b>${pt('F', 0, 7.5)}</b>`)] },
      { say: 'A kör középpontja leolvasható: C 0; 3.', show: [cs('k', { mutat: ['c'] }), valasz(`középpont:  <b>${pt('C', 0, 3)}</b>`)] },
      { say: 'A pontozás: átrendezés, a paraméter a tengelyponttal, a fókusz, és a kör középpontja, egy-egy pont.', show: telj(pontok('átrendezés: 1 + p és tengelypont: 1 + fókusz: 1 + kör középpontja: 1')) },
      { say: 'Két tipikus hiba van: a fókuszt a tengelypont fölé teszik, 8,5-re, vagy a teljes p-vel számolnak, és 7 jön ki.', show: telj(jegyzet('Hibás: 8,5 (ez a vezéregyenes!) és 7 (egész p a fele helyett)')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Közös érintő', steps: [
      KARTYA('A harmadik ugyanennek a feladatnak a b) része, 7 pontért. Igazold, hogy a Q 2 gyök 2; 4 pont a parabolának és a körnek is pontja, és a kör Q-ban húzott érintője érinti a parabolát is!',
        3, 2, '2022. május · emelt, II. rész, 9. b)', 7, `Adott az ${E(`${N('x')} + 2y = 16`)} egyenletű parabola és az ${E(`${N('x')} + ${N('(y − 3)')} = 9`)} egyenletű kör.\nb) Igazolja, hogy a ${kk('2√2', 4).replace('(', 'Q(')} pont a parabolának és a körnek is pontja, és a kör <span style="white-space:nowrap">Q-ban</span> húzott érintője érinti a parabolát is!`),
      { say: 'Két út van. Az elsőben a kör érintőjét metszed a parabolával. A másodikban a két meredekséget hasonlítod össze.', show: OTLET('kör érintője ∩ parabola: D = 0     vagy     egyenlő meredekségek') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: a kör érintője', steps: [
      { say: 'Először a két behelyettesítés. A 2 gyök 2 négyzete 8. A parabolánál 8 plusz 8, az 16. A körnél 8 plusz 1, az 9. Mindkettőn rajta van.',
        show: [GR('q', F3, 'a parabola, a kör és a Q pont', 460), sor('blue', '1', '8 + 2 · 4 = 16 ✓\n8 + (4 − 3)² = 9 ✓')] },
      { say: 'A kör érintője merőleges a sugárra, ezért a CQ vektor a normálvektora: 2 gyök 2; 1.', show: [cs('q', { mutat: ['n'] }), sor('green', '2', `${V('n')} = ${AV('CQ')} = ${kk('2√2', 1)}`)] },
      { say: 'Az érintő egyenletének a bal oldala 2 gyök 2 x plusz y. A jobb oldalra a Q koordinátáit írom: 2 gyök 2-ször 2 gyök 2, plusz 4.',
        show: lev(E('2√2 · x + y'), '2√2 · 2√2 + 4', 'a Q pont') },
      { say: 'A 2 gyök 2 négyzete 8, így a jobb oldal 8 plusz 4, vagyis 12.', show: [cs('q', { mutat: ['e'] }), lev(E('2√2 · x + y'), '12')] },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: hány közös pontja van a parabolával?', steps: [
      { say: 'Fejezd ki az érintő egyenletéből az y-t! Kivonok 2 gyök 2 x-et: y egyenlő 12 mínusz 2 gyök 2 x.',
        show: [GR('q', F3, 'a parabola, a kör és a Q-beli érintő', 460), cs('q', { mutat: ['n', 'e'] }), szl(420)(E('2√2 · x + y'), '12', E('− 2√2 · x')), szl(420)('y', E('12 − 2√2 · x'))] },
      { say: 'Beírom a parabola egyenletébe: x négyzet plusz 2-szer, zárójel, 12 mínusz 2 gyök 2 x, egyenlő 16. Felbontom a zárójelet: x négyzet plusz 24 mínusz 4 gyök 2 x egyenlő 16.',
        show: [szl(420)(E(`${N('x')} + 2(12 − 2√2 · x)`), '16', 'zárójelbontás', { uj: true, tone: 'purple' }), szl(420)(E(`${N('x')} + 24 − 4√2 · x`), '16', '− 16', { tone: 'purple' })] },
      { say: 'Kivonok 16-ot: x négyzet mínusz 4 gyök 2 x plusz 8 egyenlő 0. Ez teljes négyzet: x mínusz 2 gyök 2 a négyzeten egyenlő 0.',
        show: [szl(420)(E(`${N('x')} − 4√2 · x + 8`), '0', 'teljes négyzet', { tone: 'purple' }), szl(420)(E(N('(x − 2√2)')), '0', '√', { tone: 'purple' })] },
      { say: 'Egyetlen megoldás van, a 2 gyök 2, tehát az egyetlen közös pont a Q.', show: szl(420)('x', '2√2', null, { tone: 'purple' }) },
      { say: 'És ne feledd kiírni: az egyenes nem párhuzamos az y tengellyel, ezért ez valóban érintő. Ezzel kész a bizonyítás.', show: telj(valasz('egy közös pont, és <b>nem</b> párhuzamos az y tengellyel   ⟶   érinti ✓')) },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás, második út: egyenlő meredekségek', steps: [
      { say: 'A másik út a derivált. A Q illeszkedését itt is igazolni kell. Aztán a kör érintőjéből: y egyenlő mínusz 2 gyök 2 x plusz 12, a meredeksége mínusz 2 gyök 2.',
        show: [GR('q', F3, 'a parabola, a kör és a Q-beli érintő', 460), cs('q', { mutat: ['n', 'e'] }), sor('red', '1', `a körhöz:\n${E('y = −2√2 · x + 12')},   m = −2√2`)] },
      { say: 'A parabola: y egyenlő mínusz egyketted x négyzet plusz 8, a deriváltja mínusz x. A 2 gyök 2 helyen ez mínusz 2 gyök 2.', show: sor('purple', '2', `a parabolához:\ny = −${tort(1, 2)}${N('x')} + 8,   y′ = −x\nm = y′(2√2) = −2√2`) },
      { say: 'Ugyanaz a pont, ugyanaz a meredekség, tehát ugyanaz az egyenes: közös az érintő.', show: valasz('a Q-beli érintőjük <b>közös</b> ✓') },
      { say: 'A pontozás: a két illeszkedés 2 pont, az érintő egyenlete 2 pont, a behelyettesítés és a rendezés 2 pont, a következtetés 1 pont.', show: telj(pontok('illeszkedés: 2 + kör érintője: 2 + behelyettesítés, rendezés: 2 + indoklás: 1')) },
      { say: 'Tipikus hiba: gyök 2 helyett 1,41-gyel számolnak. Bizonyításnál közelítő értékkel pontot veszítesz! A feladat c) része a parabola és az x tengely közti terület: integrállal 128 harmad, gyakorold be a 10.4 után!',
        show: telj(jegyzet(`Bizonyításban csak <b>pontos</b> érték (√2, nem 1,41)!     c) rész, integrállal: T = ${tort(128, 3)}`)) },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Parabola alakú alagút', steps: [
      KARTYA('A negyedik gyakorló feladat. Egy alagút keresztmetszete parabolaív, a talajszinten 10 méter széles, középen 5 méter magas. a) Írd fel a parabola egyenletét alkalmas koordináta-rendszerben! b) A lámpákat a parabola fókuszába szerelik. Milyen magasan vannak? c) Egy teherautó 2,4 méter széles és 3,8 méter magas. Átfér-e a saját sávjában, ha a felezővonaltól 20 centire halad? És ha középen megy?',
        4, 2, GY, undefined, 'Egy alagút keresztmetszete parabolaív: a talajszinten 10 m széles, középen 5 m magas.\na)  Írd fel a parabola egyenletét alkalmas koordináta-rendszerben!\nb)  A lámpákat a parabola fókuszába szerelik. Milyen magasan vannak?\nc)  Egy teherautó 2,4 m széles és 3,8 m magas. Átfér-e a saját sávjában, ha a felezővonaltól 0,2 m-re halad? És ha az út közepén megy?'),
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: a parabola egyenlete', steps: [
      { say: 'Az origó legyen az út közepe. Ekkor a tengelypont 0; 5, a két szél pedig mínusz 5 és 5.', show: [GR('a', F4, 'az alagút keresztmetszete, az origó az út közepe', 600), sor('blue', '1', `${pt('T', 0, 5)},   szélek: ${kk(-5, 0)}, ${kk(5, 0)}`)] },
      { say: 'Lefelé nyílik: x négyzet egyenlő mínusz 2p-szer y mínusz 5.', show: sor('purple', '2', E(`${N('x')} = −2p(y − 5)`)) },
      { say: 'Írd be az 5; 0 pontot: 25 egyenlő mínusz 2p-szer mínusz 5, vagyis 25 egyenlő 10p. Osztok 10-zel: p egyenlő 2,5.',
        show: [lev(N('5'), '−2p · (0 − 5)', `az ${kk(5, 0)} pont`), lev('25', '10p', ': 10'), lev('2,5', 'p')] },
      { say: 'Az egyenlet tehát x négyzet egyenlő mínusz 5-ször y mínusz 5. Osztok mínusz 5-tel, és hozzáadok 5-öt: y egyenlő 5 mínusz x négyzet per 5.',
        show: [lev(N('x'), '−5(y − 5)', ': (−5),  + 5', { uj: true, tone: 'purple' }), lev(`5 − ${tort(N('x'), 5)}`, 'y', null, { tone: 'purple' }), valasz(`a)  y = <b>5 − ${tort(N('x'), 5)}</b>`)] },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: a lámpák magassága', steps: [
      { say: 'b) A p egyenlő 2,5, a fele 1,25. A parabola lefelé nyílik, ezért a fókusz ennyivel van a tengelypont, vagyis a tető alatt.',
        show: [GR('a', F4, 'az alagút keresztmetszete, az origó az út közepe', 640), cs('a', { mutat: ['f'] }), sor('blue', '•', `${pt('T', 0, 5)},   ${P2} = ${tort('2,5', 2)} = 1,25`)] },
      { say: '5 mínusz 1,25 az 3,75. A lámpák 3,75 méter magasan vannak.', show: valasz('b)  5 − 1,25 = <b>3,75 m</b>') },
      { say: 'Jól választott origóval csak egyetlen ismeretlen maradt, a p. Ezért érdemes a szimmetriatengelyre tenni az y tengelyt!', show: telj(jegyzet('Szimmetrikus ábra: az y tengely legyen a szimmetriatengely!')) },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: átfér-e a teherautó?', steps: [
      { say: 'A teherautó felső sarka a kritikus, amelyik a legtávolabb van az út közepétől. Ott kell az alagút magassága.', show: [GR('b', F4B, 'az alagút és a teherautó két helyzete', 640), OTLET('a legkülső felső sarok dönt')] },
      { say: 'A saját sávban a külső oldala 0,2 plusz 2,4, vagyis 2,6 méterre van a középtől. Ott az alagút 5 mínusz 6,76 per 5, az körülbelül 3,65 méter magas.',
        show: [cs('b', { mutat: ['s'] }), sor('red', '1', `x = 0,2 + 2,4 = 2,6\ny = 5 − ${tort('6,76', 5)} ≈ 3,65`)] },
      { say: 'Ez kevesebb 3,8-nál, tehát a saját sávjában nem fér át.', show: valasz('3,65 m &lt; 3,8 m:   <b>nem fér át</b>') },
      { say: 'Középen a széle csak 1,2 méterre van. Ott a magasság 5 mínusz 1,44 per 5, az körülbelül 4,71 méter. Ez elég, itt átfér.',
        show: [cs('b', { rejt: ['s'], mutat: ['m'] }), sor('green', '2', `x = 1,2:   y = 5 − ${tort('1,44', 5)} ≈ 4,71`), valasz('4,71 m &gt; 3,8 m:   <b>középen átfér</b>')] },
      { say: 'A tipikus hiba: a közepén mért 5 métert hasonlítják a 3,8-hoz, és rávágják, hogy átfér. Csak az oldalfal felé egyre alacsonyabb az alagút!', show: telj(jegyzet('Ne az 5 m-hez hasonlíts: a teherautó <b>sarkánál</b> kell a magasság!')) },
    ] },
    // 14
    { kicker: '5. feladat', title: 'Golyó a tálban', steps: [
      KARTYA('Az ötödik gyakorló feladat. Egy mély tál tengelymetszete az x négyzet egyenlő 12y parabola, az egység 1 centi. a) Legfeljebb mekkora sugarú golyó ér le a tál legmélyebb pontjáig? b) Egy 12 centi sugarú golyót teszünk a tálba. Milyen magasan van a golyó legalsó pontja a tál alja fölött?',
        5, 3, GY, undefined, `Egy mély tál tengelymetszete az ${E(`${N('x')} = 12y`)} egyenletű parabola (az egység 1 cm).\na)  Legfeljebb mekkora sugarú golyó ér le a tál legmélyebb pontjáig?\nb)  A tálba egy 12 cm sugarú golyót teszünk. Milyen magasan van a golyó legalsó pontja a tál legmélyebb pontja fölött?`),
      { say: 'Az ötlet: metszetben a golyó egy kör, a középpontja a tengelyen van. A kör nem nyúlhat ki a parabolából.', show: OTLET('a golyó metszete kör, a középpontja a tengelyen: K(0; k)') },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: mikor ér le az aljáig?', steps: [
      { say: 'Ha a golyó leér az origóig, a középpontja 0; r. A kör egyenlete x négyzet plusz y mínusz r a négyzeten egyenlő r négyzet.', show: [GR('g', F5A, 'a tál tengelymetszete, az x² = 12y parabola', 540), sor('blue', '1', E(`${N('x')} + ${N('(y − r)')} = ${N('r')}`))] },
      { say: 'Akkor fér el, ha a parabola minden pontja legalább r távolságra van a középponttól. Az x négyzet helyére 12y-t írunk: 12y plusz y mínusz r a négyzeten legalább r négyzet.',
        show: [sor('purple', '2', 'minden y ≥ 0-ra teljesüljön:'), szl(440)(E(`12y + ${N('(y − r)')}`), N('r'), 'zárójelbontás', { jel: '≥' })] },
      { say: 'Felbontom a zárójelet: 12y plusz y négyzet mínusz 2ry plusz r négyzet legalább r négyzet. Kivonok r négyzetet, az mindkét oldalról eltűnik.',
        show: [szl(440)(E(`12y + ${N('y')} − 2ry + ${N('r')}`), N('r'), E(`− ${N('r')}`), { jel: '≥' }), szl(440)(E(`${N('y')} + 12y − 2ry`), '0', 'kiemelés', { jel: '≥' })] },
      { say: 'Kiemelek y-t: y-szor, zárójel, y plusz 12 mínusz 2r, legalább 0.', show: szl(440)(E('y · (y + 12 − 2r)'), '0', null, { jel: '≥' }) },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: a legnagyobb leérő golyó', steps: [
      { say: 'Ez pontosan akkor igaz minden nemnegatív y-ra, ha 12 mínusz 2r nem negatív. Ha ugyanis negatív volna, akkor a kis pozitív y-okra a szorzat is negatív lenne.',
        show: [GR('g', F5A, 'a tál tengelymetszete, az x² = 12y parabola', 540), sor('purple', '•', E('y · (y + 12 − 2r) ≥ 0')), lev('12 − 2r', '0', '+ 2r', { jel: '≥' })] },
      { say: 'Hozzáadok 2r-et: 12 legalább 2r. Osztok 2-vel: 6 legalább r, vagyis r legfeljebb 6.',
        show: [lev('12', '2r', ': 2', { jel: '≥' }), lev('6', 'r', null, { jel: '≥' }), cs('g', { mutat: ['k'] }), valasz('a)  r ≤ 6:   legfeljebb <b>6 cm</b>')] },
      { say: 'Érdekes: a 2p itt 12, tehát a p éppen 6. A legnagyobb ilyen golyó sugara pontosan a parabola paramétere!', show: telj(eredmeny('A legnagyobb leérő golyó sugara: r = p')) },
      { say: 'Ha r nagyobb 6-nál, akkor az origó közelében a kör kilógna a tálból. Az ilyen golyó fennakad.', show: telj(jegyzet('r &gt; 6: a golyó az oldalfalon akad fenn, nem ér le')) },
    ] },
    // 17
    { kicker: '5. feladat', title: '5. megoldás: a 12 cm-es golyó egyenlete', steps: [
      { say: 'b) A 12 nagyobb 6-nál, ez a golyó fennakad. A középpontja legyen 0; k, a sugara 12.', show: [GR('g', F5B, 'a tál tengelymetszete', 540), sor('blue', '1', E(`${N('x')} + ${N('(y − k)')} = ${N('12')}`))] },
      { say: 'Az x négyzet helyére megint 12y kerül: 12y plusz y mínusz k a négyzeten egyenlő 144. Felbontom a zárójelet.',
        show: [szl(560)(E(`12y + ${N('(y − k)')}`), '144', 'zárójelbontás'), szl(560)(E(`12y + ${N('y')} − 2ky + ${N('k')}`), '144', '− 144')] },
      { say: 'Kivonok 144-et, és az y-os tagokból kiemelek y-t: y négyzet, plusz 12 mínusz 2k-szor y, plusz k négyzet mínusz 144 egyenlő 0.',
        show: szl(560)(E(`${N('y')} + (12 − 2k)y + ${N('k')} − 144`), '0') },
      { say: 'A golyó két oldalt, ugyanolyan magasan érinti a falat, ezért egyetlen y jó: a diszkrimináns nulla.', show: sor('purple', '2', 'egyetlen y   ⟶   D = 0') },
    ] },
    // 18
    { kicker: '5. feladat', title: '5. megoldás: a diszkrimináns nulla', steps: [
      { say: 'A diszkrimináns: 12 mínusz 2k a négyzeten, mínusz 4-szer k négyzet mínusz 144, egyenlő 0.',
        show: [GR('g', F5B, 'a tál tengelymetszete', 540), szl(540)(E(`${N('(12 − 2k)')} − 4(${N('k')} − 144)`), '0', 'zárójelbontás')] },
      { say: 'Felbontom a zárójeleket: 144 mínusz 48k plusz 4k négyzet, mínusz 4k négyzet plusz 576. A k négyzetes tagok kiesnek, marad 720 mínusz 48k egyenlő 0.',
        show: [szl(540)(E(`144 − 48k + 4${N('k')} − 4${N('k')} + 576`), '0', 'összevonás'), szl(540)('720 − 48k', '0', '+ 48k')] },
      { say: 'Hozzáadok 48k-t: 720 egyenlő 48k. Osztok 48-cal: k egyenlő 15.', show: [szl(540)('720', '48k', ': 48'), cs('g', { mutat: ['k'] }), szl(540)('15', 'k')] },
    ] },
    // 19
    { kicker: '5. feladat', title: '5. megoldás: az érintési pont és a magasság', steps: [
      { say: 'A k egyenlő 15-öt visszaírom a másodfokú egyenletbe: 12 mínusz 30 az mínusz 18, 225 mínusz 144 az 81. Tehát y négyzet mínusz 18y plusz 81 egyenlő 0.',
        show: [GR('g', F5B, 'a tál tengelymetszete', 540), cs('g', { mutat: ['k'] }), lev(bh(E(`${N('y')} − 18y + 81`)), '0', 'teljes négyzet')] },
      { say: 'Ez y mínusz 9 a négyzeten egyenlő 0, vagyis y egyenlő 9. Ez pozitív, tehát tényleg vannak érintési pontok.', show: [lev(N('(y − 9)'), '0', '√'), cs('g', { mutat: ['p'] }), lev('y', '9', '9 &gt; 0 ✓')] },
      { say: 'A golyó legalsó pontja 15 mínusz 12, vagyis 3 centire van a tál aljától.', show: [cs('g', { mutat: ['h'] }), valasz('b)  15 − 12 = <b>3 cm</b>')] },
      { say: 'Ellenőrzés: az érintési pontban x négyzet egyenlő 12-szer 9, vagyis 108. A távolsága a középponttól gyök 108 plusz 36, az 12. A tipikus hiba: nem nézik meg, hogy a kapott y pozitív-e.',
        show: [telj(ELL(`${E(`${N('x')} = 12 · 9 = 108,   √(108 + ${N('(15 − 9)')}) = √144 = 12`)} ✓`)), telj(jegyzet('D = 0 után nézd meg: a kapott y tényleg y ≥ 0?'))] },
    ] },
    // 20
    { kicker: '6. feladat', title: 'Érintők a vezéregyenes egy pontjából', steps: [
      KARTYA('A hatodik feladat bizonyítással végződik. Adott az x négyzet egyenlő 8y parabola és a Q mínusz 3; mínusz 2 pont. a) Igazold, hogy a Q a vezéregyenesen van, és írd fel a Q-n átmenő érintők egyenletét! b) Igazold, hogy a két érintési pontot összekötő szakasz átmegy a fókuszon! c) Bizonyítsd be, hogy bármelyik x négyzet egyenlő 2py parabolához a vezéregyenes bármely pontjából húzott két érintő merőleges egymásra!',
        6, 3, GY, undefined, `Adott az ${E(`${N('x')} = 8y`)} egyenletű parabola és a ${pt('Q', -3, -2)} pont.\na)  Igazold, hogy Q a vezéregyenesen van, és írd fel a Q-n átmenő érintők egyenletét!\nb)  Igazold, hogy az érintési pontokat összekötő szakasz átmegy a fókuszon!\nc)  Bizonyítsd be: az ${E(`${N('x')} = 2py`)} parabolához a vezéregyenes bármely pontjából húzott két érintő merőleges egymásra!`),
    ] },
    // 21
    { kicker: '6. feladat', title: '6. megoldás: egyenes a Q ponton át', steps: [
      { say: '2p egyenlő 8, p egyenlő 4, a fele 2. A fókusz 0; 2, a vezéregyenes y egyenlő mínusz 2, tehát a Q rajta van.', show: [GR('e', F6, 'az x² = 8y parabola, a vezéregyenes és a Q(−3; −2) pont', 560), sor('blue', '1', `p = 4:   ${pt('F', 0, 2)},   d: ${E('y = −2')} ✓`)] },
      { say: 'A Q-n átmenő egyenes: y egyenlő m-szer x plusz 3, mínusz 2. A függőleges nem érintő.', show: sor('purple', '2', E('y = m(x + 3) − 2')) },
      { say: 'Ezt az y helyére írom az x négyzet egyenlő 8y egyenletbe, és felbontom a zárójeleket: x négyzet egyenlő 8mx plusz 24m mínusz 16.',
        show: [szl(400)(N('x'), jh(E('8 · (m(x + 3) − 2)'))), szl(400)(N('x'), jh(E('8mx + 24m − 16')))] },
      { say: 'Mindent átviszek a bal oldalra: x négyzet mínusz 8mx mínusz 24m plusz 16 egyenlő 0. Érintőnél a diszkrimináns nulla.',
        show: szl(400)(E(`${N('x')} − 8mx − 24m + 16`), '0', 'D = 0') },
    ] },
    // 22
    { kicker: '6. feladat', title: '6. megoldás: a két érintő', steps: [
      { say: 'A diszkrimináns: 8m a négyzeten, mínusz 4-szer mínusz 24m plusz 16, egyenlő 0. Felbontva 64m négyzet plusz 96m mínusz 64 egyenlő 0.',
        show: [GR('e', F6, 'az x² = 8y parabola, a vezéregyenes és a Q(−3; −2) pont', 500), szl(430)(E(`${N('(8m)')} − 4(−24m + 16)`), '0', 'zárójelbontás'), szl(430)(E(`64${N('m')} + 96m − 64`), '0', ': 32')] },
      { say: 'Osztok 32-vel: 2m négyzet plusz 3m mínusz 2 egyenlő 0. A megoldóképletben a gyökjel alatt 9 plusz 16, vagyis 25 áll.',
        show: [szl(430)(E(`2${N('m')} + 3m − 2`), '0', 'megoldóképlet'), szl(430)('m<sub>1,2</sub>', jh(`${tort('−3 ± √(9 + 16)', 4)} = ${tort('−3 ± 5', 4)}`))] },
      { say: 'Az egyik gyök mínusz 8 negyed, vagyis mínusz 2, a másik 2 negyed, vagyis egyketted.',
        show: [szl(430)('m<sub>1</sub>', '−2', null, { uj: true, tone: 'purple' }), szl(430)('m<sub>2</sub>', tort(1, 2), null, { tone: 'purple' })] },
      { say: 'A két érintő: y egyenlő mínusz 2x mínusz 8, és y egyenlő egyketted x mínusz egyketted.', show: [cs('e', { mutat: ['e'] }), telj(valasz(`a)  ${E('<b>y = −2x − 8</b>')},      y = <b>${tort(1, 2)}x − ${tort(1, 2)}</b>`))] },
      { say: 'Ellenőrzés: mindkét egyenes átmegy a Q-n. 6 mínusz 8, az mínusz 2. Mínusz 1,5 mínusz 0,5, az is mínusz 2.', show: telj(ELL('−2 · (−3) − 8 = −2 ✓      0,5 · (−3) − 0,5 = −2 ✓')) },
    ] },
    // 23
    { kicker: '6. feladat', title: '6. megoldás: az összekötő szakasz és a fókusz', steps: [
      { say: 'b) Az érintési pontnál a másodfokú egyenlet kettős gyöke x egyenlő 4m. Ez mínusz 8 és 2. A két pont: mínusz 8; 8 és 2; 0,5.',
        show: [GR('e', F6, 'az x² = 8y parabola a két érintővel', 560), cs('e', { mutat: ['e'] }), sor('blue', '1', `x = 4m:\n${pt('E₁', -8, 8)},   ${pt('E₂', 2, 0.5)}`)] },
      { say: 'Az E 1 E 2 egyenes meredeksége: 0,5 mínusz 8, osztva 2 plusz 8-cal, az mínusz háromnegyed.', show: [cs('e', { mutat: ['h'] }), sor('green', '2', `m = ${tort('0,5 − 8', '2 + 8')} = −${tort(3, 4)}`)] },
      { say: 'Az egyenlete az E 1 pontból: y egyenlő mínusz háromnegyedszer x plusz 8, plusz 8. Felbontom a zárójelet: mínusz háromnegyed x mínusz 6 plusz 8, vagyis y egyenlő mínusz háromnegyed x plusz 2.',
        show: [lev('y', `−${tort(3, 4)}(x + 8) + 8`, 'zárójelbontás'), lev('y', `−${tort(3, 4)}x + 2`)] },
      { say: 'Az x egyenlő 0 helyen y egyenlő 2, és ez éppen a fókusz.', show: valasz(`b)  átmegy az <b>${pt('F', 0, 2)}</b> ponton ✓`) },
      { say: 'A tipikus hiba: az ábráról olvassák le, hogy átmegy a fókuszon. Az igazoláshoz számolni kell!', show: telj(jegyzet('„Igazold”: az ábra nem elég, be kell helyettesíteni az F koordinátáit!')) },
    ] },
    // 24
    { kicker: '6. feladat', title: '6. megoldás: bizonyítás betűkkel', steps: [
      { say: 'c) Az a) részben a két meredekség szorzata mínusz 2-ször egyketted, vagyis mínusz 1. Lássuk be általában is! Legyen Q q; mínusz p per 2.',
        show: [GR('e', F6, 'a két érintő merőleges a Q pontban', 540), cs('e', { mutat: ['e', 'd'] }), sor('blue', '•', `Q${E(`(q; −${P2})`)}:   y = m(x − q) − ${P2}`)] },
      { say: 'Írd be az x négyzet egyenlő 2py egyenletbe az y helyére! Felbontva: x négyzet egyenlő 2pmx mínusz 2pmq mínusz p négyzet.',
        show: [szl(480)(N('x'), jh(E(`2p · (m(x − q) − ${P2})`))), szl(480)(N('x'), jh(E(`2pmx − 2pmq − ${N('p')}`)))] },
      { say: 'Mindent a bal oldalra viszek: x négyzet mínusz 2pmx plusz 2pmq plusz p négyzet egyenlő 0.', show: szl(480)(E(`${N('x')} − 2pmx + 2pmq + ${N('p')}`), '0') },
    ] },
    // 25
    { kicker: '6. feladat', title: '6. megoldás: a meredekségek szorzata', steps: [
      { say: 'Érintő, ha a diszkrimináns nulla: 2pm a négyzeten, mínusz 4-szer 2pmq plusz p négyzet, egyenlő 0. Felbontom a zárójeleket.',
        show: [GR('e', F6, 'a két érintő merőleges a Q pontban', 540), cs('e', { mutat: ['e', 'd'] }), szl(480)(E(`${N('(2pm)')} − 4(2pmq + ${N('p')})`), '0', 'D = 0'), szl(480)(E(`4${N('p')}${N('m')} − 8pmq − 4${N('p')}`), '0', ': 4p')] },
      { say: 'Osztok 4p-vel, ez szabad, mert p pozitív: p-szer m négyzet mínusz 2qm mínusz p egyenlő 0.', show: szl(480)(E(`p${N('m')} − 2qm − p`), '0') },
      { say: 'Ez másodfokú egyenlet m-re. A diszkriminánsa pozitív, tehát mindig két érintő van.', show: sor('green', '•', `${E(`4${N('q')} + 4${N('p')} &gt; 0`)}   ⟶   két érintő`) },
      { say: 'Viète-formula: a gyökök szorzata mínusz p per p, vagyis mínusz 1. A két érintő tehát mindig merőleges. Ezt kellett bizonyítani!', show: telj(valasz(`c)  m₁ · m₂ = ${tort('−p', 'p')} = <b>−1</b>   ⟶   merőlegesek ✓`)) },
      { say: 'Nem kellett megoldani az egyenletet: a gyökök szorzata elég volt. Ez a Viète-formulák ereje. A tipikus hiba: egyetlen számpéldából általánosítanak. Az még nem bizonyítás!',
        show: telj(jegyzet('Egy példa nem bizonyítás: betűkkel, tetszőleges q-ra kell!')) },
    ] },
    // 26
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hajtogatott görbe', steps: [
      { say: 'És itt a videó eleji kérdés! Az F a pontod, és az alsó szél Q pontját hajtod rá. A hajtásvonal az FQ szakasz felezőmerőlegese.',
        show: [GR('h', FH, 'papírlap, az alsó széle fölött az F pont', 640), cs('h', { mutat: ['q'] }), sor('blue', '1', 'hajtásvonal: az FQ felezőmerőlegese')] },
      { say: 'A Q fölött, a hajtásvonalon van egy P pont. Mivel a felezőmerőlegesen van, PF egyenlő PQ. A PQ pedig merőleges az alsó szélre.', show: [cs('h', { mutat: ['p'] }), sor('green', '2', 'PF = PQ,   PQ ⊥ alsó szél')] },
      { say: 'Vagyis P egyenlő távol van az F-től és az alsó széltől. Ez a parabola definíciója!', show: sor('purple', '3', 'F: fókusz,   alsó szél: vezéregyenes') },
      { say: 'És a tananyagvideóban láttuk, hogy ez a felezőmerőleges éppen a P-beli érintő. Minden hajtás egy-egy érintő.', show: [cs('h', { mutat: ['h1', 'h2'] }), sor('blue', '4', 'minden hajtásvonal egy <b>érintő</b>')] },
      { say: 'A sok érintő kirajzolja a görbét: ez egy parabola. Próbáld ki egy sütőpapíron, nagyon látványos!', show: [cs('h', { mutat: ['g'] }), telj(valasz('a görbe egy <b>parabola</b>, a hajtásvonalak az érintői'))] },
    ] },
    // 27
    { kicker: '7. feladat', title: 'Hol lehet a kör középpontja?', steps: [
      KARTYA('A hetedik gyakorló feladat. A k kör középpontja K 0; 3, a sugara 1. Hol van azoknak a köröknek a középpontja, amelyek felülről érintik az x tengelyt, és kívülről érintik a k kört? Add meg a ponthalmaz egyenletét!',
        7, 3, GY, undefined, `A k kör középpontja ${pt('K', 0, 3)}, a sugara 1. Tekintsük azokat a köröket, amelyek felülről érintik az x tengelyt, és kívülről érintik a k kört.\nMilyen görbén vannak ezeknek a köröknek a középpontjai? Írd fel az egyenletét!`),
      { say: 'Az ötlet: legyen a középpont P x; y, és írd fel mindkét érintést a sugárral!', show: OTLET(`${kk('x', 'y').replace('(', 'P(')}:   mindkét érintést írd fel a sugárral!`) },
    ] },
    // 28
    { kicker: '7. feladat', title: '7. megoldás: rejtett vezéregyenes', steps: [
      { say: 'A kör felülről érinti az x tengelyt, ezért a sugara éppen y, és y pozitív.', show: [GR('m', F7, 'a K(0; 3) középpontú, egységnyi sugarú kör', 640), cs('m', { mutat: ['a'] }), sor('amber', '1', 'a sugár: r = y &gt; 0')] },
      { say: 'Kívülről érinti a k kört, ezért a középpontok távolsága a két sugár összege: y plusz 1.', show: [cs('m', { mutat: ['b'] }), sor('green', '2', 'PK = y + 1')] },
      { say: 'De mi az az y plusz 1? A P távolsága az y egyenlő mínusz 1 egyenestől! Vagyis P egyenlő távol van egy ponttól és egy egyenestől.', show: [cs('m', { mutat: ['d'] }), sor('red', '3', `P távolsága az ${E('y = −1')} egyenestől`)] },
      { say: 'Ez parabola: a fókusza K, a vezéregyenese y egyenlő mínusz 1. A paraméter 4, a tengelypont 0; 1.', show: [cs('m', { mutat: ['g'] }), sor('purple', '4', `fókusz: K,   p = 4,   ${pt('T', 0, 1)}`)] },
      { say: 'Az egyenlet: x négyzet egyenlő 8-szor y mínusz 1. Ennek minden pontjában y legalább 1, tehát pozitív, vagyis a teljes parabola jó.', show: telj(valasz(`parabola:   <b>${PE(0, 1, 8)}</b>   (minden pontja jó, mert y ≥ 1)`)) },
      { say: 'Ellenőrzés: a 4; 3 középpontú, 3 sugarú kör érinti a tengelyt, és a K-tól 4 egységre van, ami 3 plusz 1. A definíció felismerése nélkül is célba érsz: írd fel a távolságot, és emelj négyzetre!',
        show: telj(ELL(`${pt('P', 4, 3)}:   PK = 4 = 3 + 1 ✓,     ${E(`${N('4')} = 8 · (3 − 1)`)} ✓`)) },
    ] },
    // 29
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Mit vigyél magaddal? Hozd a parabolát tengelyponti alakra. Az érintőt diszkriminánssal vagy deriválttal igazold. És ha két távolság egyenlő, gondolj a definícióra!',
        show: kiemelt('purple', 'A három fő eszköz', 'tengelyponti alak: T, p fele, irány   ·   érintő: D = 0 vagy derivált\nkét egyenlő távolság: parabola-definíció') },
      { say: 'Jöjjön a házi kihívás! Egy parabola fókusza F 1; 3, a vezéregyenese y egyenlő mínusz 1. a) Írd fel az egyenletét! b) Mekkora területű háromszöget zár be a tengelyekkel az 5 abszcisszájú pontjában húzott érintő? Segítség: a tengelypont félúton van a fókusz és a vezéregyenes között.',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: `Egy parabola fókusza ${pt('F', 1, 3)}, a vezéregyenese ${E('y = −1')}.\na)  Írd fel a parabola egyenletét!\nb)  A parabola 5 abszcisszájú pontjában érintőt húzunk. Mekkora területű háromszöget zár be ez az érintő a két koordinátatengellyel?` } },
      { say: 'Megvan? Írd meg a hozzászólásokban! Ezzel a koordinátageometria végére értél. Ügyes voltál, szia!', show: eredmeny('Kész a 13. témakör! 🎉') },
    ] },
  ],
};
