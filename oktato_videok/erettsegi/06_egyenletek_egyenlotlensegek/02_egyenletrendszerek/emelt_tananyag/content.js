// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.2 Egyenletrendszerek · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/06-egyenletek-egyenlotlensegek/02-egyenletrendszerek (theory.tsx, emelt rész)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
// levezetés: új rész (elválasztó), második szín
const UJ = { uj: true }, LI = { tone: 'purple' }, UL = { uj: true, tone: 'purple' };
// levezetés a keskeny jobb hasábban: minden sorban ugyanakkora, nem törő bal oldal
const SK = (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:330px;white-space:nowrap">${b}</span>`, j, muv, o);
const N = (x) => `${x}<sup>2</sup>`;
const R = (...L) => `<span style="display:inline-flex;align-items:center;vertical-align:middle"><span style="font-size:${L.length > 2 ? 2.7 : 1.9}em;line-height:1;margin-right:.1em">{</span><span style="display:inline-flex;flex-direction:column;line-height:1.15">${L.map((l) => `<span>${l}</span>`).join('')}</span></span>`;
const SZURKE = '#5a6788', RACS = '#dfe5f3';
const f2 = (m) => A.fel(2, m);

// ---- koordináta-rendszer (saját svg) ----
function KR({ x0, x1, y0, y1, s, p = 50, lepes = 1 }) {
  const X = (x) => Math.round(p + (x - x0) * s), Y = (y) => Math.round(p + (y1 - y) * s);
  let b = '';
  for (let x = x0; x <= x1; x++) b += `<path d="M${X(x)} ${Y(y0)}V${Y(y1)}" stroke="${RACS}" stroke-width="2"/>`;
  for (let y = y0; y <= y1; y++) b += `<path d="M${X(x0)} ${Y(y)}H${X(x1)}" stroke="${RACS}" stroke-width="2"/>`;
  b += `<path d="M${X(x0) - 10} ${Y(0)}H${X(x1) + 22}M${X(x1) + 10} ${Y(0) - 10}L${X(x1) + 22} ${Y(0)}L${X(x1) + 10} ${Y(0) + 10}" stroke="${A.VON}" stroke-width="4" fill="none"/>`;
  b += `<path d="M${X(0)} ${Y(y0) + 10}V${Y(y1) - 22}M${X(0) - 10} ${Y(y1) - 10}L${X(0)} ${Y(y1) - 22}L${X(0) + 10} ${Y(y1) - 10}" stroke="${A.VON}" stroke-width="4" fill="none"/>`;
  for (let x = x0; x <= x1; x += lepes) if (x) b += A.tx(X(x), Y(0) + 24, String(x).replace('-', '−'), 26, { c: SZURKE });
  for (let y = y0; y <= y1; y += lepes) if (y) b += A.tx(X(0) - 18, Y(y), String(y).replace('-', '−'), 26, { c: SZURKE });
  b += A.tx(X(x1) + 12, Y(0) - 26, 'x', 36, { c: A.VON }) + A.tx(X(0) + 24, Y(y1) - 16, 'y', 36, { c: A.VON });
  return { X, Y, w: X(x1) + p, h: Y(y0) + p, b };
}
const gorbe = (k, f, xa, xb, n = 60) => 'M' + Array.from({ length: n + 1 }, (_, i) => { const x = xa + (xb - xa) * i / n; return `${k.X(x)} ${k.Y(f(x))}`; }).join('L');
const pont = (k, x, y, szin = A.TON.red) => `<circle cx="${k.X(x)}" cy="${k.Y(y)}" r="12" fill="${szin}" stroke="#fff" stroke-width="4"/>`;

// ---- 3. dia: y = x² és y = x + 2; kulcsok: par, egy, P1, P2 ----
const K3 = KR({ x0: -3, x1: 4, y0: -1, y1: 9, s: 56 });
const PARAB = A.svg(K3.w, K3.h, K3.b
  + A.resz('par', A.huz(gorbe(K3, (x) => x * x, -3, 3), A.TON.blue, 7) + A.tx(K3.X(-2.6), K3.Y(8.2), 'y = x' + f2(40), 40, { c: A.TON.blue, a: 'start', halo: true }), true)
  + A.resz('egy', A.huz(gorbe(K3, (x) => x + 2, -3, 4, 1), A.TON.green, 7) + A.tx(K3.X(2.6), K3.Y(6.6), 'y = x + 2', 40, { c: A.TON.green, a: 'end', halo: true }), true)
  + A.resz('P1', pont(K3, -1, 1) + A.tx(K3.X(-1.35), K3.Y(1.55), '(−1; 1)', 36, { c: A.TON.red, a: 'end', halo: true }), true)
  + A.resz('P2', pont(K3, 2, 4) + A.tx(K3.X(2) + 18, K3.Y(4) + 30, '(2; 4)', 36, { c: A.TON.red, a: 'start', halo: true }), true), 500);

// ---- 4. dia: y = x² és három párhuzamos egyenes; kulcsok: par, e2 (2 pont), e1 (érintő), e0 (nincs közös pont) ----
const K4 = KR({ x0: -2, x1: 4, y0: -2, y1: 9, s: 50 });
const ESETEK = A.svg(K4.w, K4.h, K4.b
  + A.resz('par', A.huz(gorbe(K4, (x) => x * x, -2, 3), A.TON.blue, 7) + A.tx(K4.X(2.5), K4.Y(8.6), 'y = x' + f2(38), 38, { c: A.TON.blue, a: 'end', halo: true }))
  + A.resz('e2', A.huz(gorbe(K4, (x) => 2 * x + 3, -2, 3, 1), A.TON.green, 6) + pont(K4, -1, 1, A.TON.green) + pont(K4, 3, 9, A.TON.green), true)
  + A.resz('e1', A.huz(gorbe(K4, (x) => 2 * x - 1, -0.5, 4, 1), A.TON.amber, 6) + pont(K4, 1, 1, A.TON.amber), true)
  + A.resz('e0', A.huz(gorbe(K4, (x) => 2 * x - 4, 1, 4, 1), A.TON.red, 6), true), 440);

// ---- 5. dia: x² + y² = 25 és x − y = 1; kulcsok: kor, egy, P1, P2, hamis ----
const K5 = KR({ x0: -6, x1: 6, y0: -6, y1: 6, s: 44, lepes: 2 });
const KOR = A.svg(K5.w, K5.h, K5.b
  + A.resz('kor', A.huz(`M${K5.X(5)} ${K5.Y(0)}A${5 * 44} ${5 * 44} 0 1 0 ${K5.X(-5)} ${K5.Y(0)}A${5 * 44} ${5 * 44} 0 1 0 ${K5.X(5)} ${K5.Y(0)}`, A.TON.blue, 7)
    + A.tx(K5.X(-3.2), K5.Y(4.6), 'x' + f2(36) + ' + y' + f2(36) + ' = 25', 36, { c: A.TON.blue, a: 'end', halo: true }), true)
  + A.resz('egy', A.huz(gorbe(K5, (x) => x - 1, -5, 6, 1), A.TON.green, 6) + A.tx(K5.X(5.6), K5.Y(5.6), 'x − y = 1', 36, { c: A.TON.green, a: 'end', halo: true }), true)
  + A.resz('P1', pont(K5, 4, 3) + A.tx(K5.X(4) + 16, K5.Y(3) - 28, '(4; 3)', 34, { c: A.TON.red, a: 'start', halo: true }), true)
  + A.resz('P2', pont(K5, -3, -4) + A.tx(K5.X(-3) - 16, K5.Y(-4) + 30, '(−3; −4)', 34, { c: A.TON.red, a: 'end', halo: true }), true)
  + A.resz('hamis', `<circle cx="${K5.X(4)}" cy="${K5.Y(-3)}" r="12" fill="#fff" stroke="${A.TON.red}" stroke-width="5"/>`
    + A.tx(K5.X(4) + 18, K5.Y(-3) + 4, '(4; −3) ✗', 34, { c: A.TON.red, a: 'start', halo: true }), true), 560);

module.exports = {
  id: 'erettsegi_6_2_emelt_egyenletrendszerek',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Egyenletrendszerek emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az egyenletrendszerek emelt szintű videója. A középszintű két módszerre építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Keress két számot, amelyek összege 10, a szorzatuk pedig 40! Ezt a feladatot egy olasz matematikus, Cardano tűzte ki majdnem ötszáz éve.',
      show: [{ t: 'iras', text: 'x + y = 10', at: 0.2 }, { t: 'iras', text: 'x · y = 40', at: 0.4 }, { t: 'jel', text: '?', at: 0.75 }] },
    { say: 'Próbálgass egy kicsit! A videó közepén kiderül, miért nem találsz ilyet.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: egyenes és parabola, egyenes és kör metszése, szimmetrikus rendszerek, három ismeretlen, és a paraméteres rendszer.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Egyenes és parabola', szo: 'parabola' }, { html: 'Egyenes és kör', szo: 'kör' },
        { html: 'Szimmetrikus rendszerek', szo: 'szimmetrikus' }, { html: 'Három ismeretlen', szo: 'három' },
        { html: 'Paraméteres rendszer', szo: 'paraméteres' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.2', title: 'Egyenletrendszerek emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Középszinten csak elsőfokú, kétismeretlenes rendszer volt. Emelt szinten ez rutin, és új típusok jönnek.', show: kiemelt('purple', 'Emelt szinten', 'A lineáris rendszer csak eszköz: <b>árak, darabszámok, függvények</b> együtthatói.') },
      { say: 'Az első: másodfokú rendszer. Egy egyenes és egy parabola vagy egy kör közös pontjai.', show: sor('blue', '1', `másodfokú rendszer:   egyenes ∩ parabola,   egyenes ∩ kör`) },
      { say: 'A második: szimmetrikus rendszer, ahol x és y szerepe felcserélhető.', show: sor('green', '2', `szimmetrikus:   x + y,   xy,   ${N('x')} + ${N('y')}`) },
      { say: 'A harmadik: három ismeretlen, például egy parabola három pontból, vagy három termék ára.', show: sor('amber', '3', 'háromismeretlenes lineáris rendszer') },
      { say: 'És a negyedik: paraméteres rendszer. Melyik paraméterre van egy, nulla vagy végtelen sok megoldás?', show: sor('red', '4', 'paraméteres: mikor 1, 0, végtelen sok megoldás?') },
      { say: 'Emelt szinten a pontok nagy része azon múlik, hogy a megoldásokat helyesen párba rendezed-e.', show: jegyzet('Megoldás: összetartozó párok!   (x<sub>1</sub>; y<sub>1</sub>), (x<sub>2</sub>; y<sub>2</sub>)') },
    ] },
    // 3
    { kicker: 'Másodfokú rendszer', title: 'Egyenes és parabola', steps: [
      { say: 'Kezdjük egy egyenessel és egy parabolával: y egyenlő x négyzet, és y egyenlő x plusz 2. A parabola az első.',
        show: [{ ...A.abra('p', PARAB, 'parabola és egyenes'), bal: true, w: 500 }, cs('p', { mutat: ['par'] }), sor('blue', '❓', `${R(`y = ${N('x')}`, 'y = x + 2')}`)] },
      { say: 'Az egyenes a második. Ahol metszik egymást, ott mindkét egyenlet teljesül.', show: cs('p', { mutat: ['egy'] }) },
      { say: 'Az aranyszabály: mindig az elsőfokú egyenletből fejezz ki. Itt már kész: y egyenlő x plusz 2. Ezt beírom a másodfokúba, és nullára rendezek.', show: [SK(N('x'), 'x + 2', '− x,   − 2'), SK(`${N('x')} − x − 2`, '0')] },
      { say: 'Ez egy másodfokú egyenlet. Jön a megoldóképlet: 1 plusz-mínusz gyök alatt 1 plusz 8, per 2.', show: SK('x<sub>1,2</sub>', tort('1 ± √(1 + 8)', '2'), '√9 = 3') },
      { say: '1 plusz 3 per 2, az 2. 1 mínusz 3 per 2, az mínusz 1.', show: [SK('x<sub>1</sub>', '2'), SK('x<sub>2</sub>', '−1')] },
      { say: 'A párokat az elsőfokúból számold! x egyenlő 2-nél y egyenlő 4, x egyenlő mínusz 1-nél y egyenlő 1.',
        show: [cs('p', { mutat: ['P2', 'P1'] }), SK('y<sub>1</sub>', '2 + 2 = 4', 'y = x + 2', UL), SK('y<sub>2</sub>', '−1 + 2 = 1', null, LI)] },
      { say: 'Ellenőrzés mindkét párral: 4 egyenlő 2 négyzete, és 4 egyenlő 2 plusz 2. 1 egyenlő mínusz 1 négyzete, és 1 egyenlő mínusz 1 plusz 2. Két megoldás: a 2, 4 és a mínusz 1, 1.',
        show: [sor('green', '✓', 'Ellenőrzés: (2; 4) ✓   (−1; 1) ✓'), valasz('(2; 4)   és   (−1; 1)')] },
    ] },
    // 4
    { kicker: 'Másodfokú rendszer', title: 'Hány közös pont? A diszkrimináns dönt', steps: [
      { say: 'Behelyettesítés után mindig egy másodfokú egyenletet kapsz. A diszkriminánsa megmondja, hány közös pontja van az egyenesnek és a parabolának.',
        show: [{ ...A.abra('d', ESETEK, 'parabola és három párhuzamos egyenes'), bal: true, w: 440 }, kiemelt('purple', 'A diszkrimináns dönt', 'D &gt; 0: <b>2</b> pont    D = 0: <b>1</b> pont (érintő)    D &lt; 0: <b>0</b> pont')] },
      { say: 'Az y egyenlő 2x plusz 3 egyenes. A behelyettesítés: x négyzet egyenlő 2x plusz 3.',
        show: [cs('d', { mutat: ['e2'] }), lev(N('x'), '2x + 3', '− 2x,   − 3', { tone: 'green' })] },
      { say: 'x négyzet mínusz 2x mínusz 3 egyenlő 0. A diszkrimináns 4 plusz 12, az 16, pozitív. Két metszéspont.', show: lev(`${N('x')} − 2x − 3`, '0', 'D = 16 &gt; 0:   2 pont', { tone: 'green' }) },
      { say: 'Lejjebb toljuk: y egyenlő 2x mínusz 1. x négyzet mínusz 2x plusz 1 egyenlő 0, ez x mínusz 1 a négyzeten. A diszkrimináns 0: az egyenes érinti a parabolát az 1, 1 pontban.',
        show: [cs('d', { mutat: ['e1'] }), lev(N('x'), '2x − 1', '− 2x,   + 1', { uj: true, tone: 'amber' }), lev(`${N('x')} − 2x + 1`, '0', 'D = 0:   érintő, (1; 1)', { tone: 'amber' })] },
      { say: 'Még lejjebb: y egyenlő 2x mínusz 4. x négyzet mínusz 2x plusz 4 egyenlő 0, a diszkrimináns mínusz 12. Nincs közös pont, a rendszernek nincs megoldása.',
        show: [cs('d', { mutat: ['e0'] }), lev(N('x'), '2x − 4', '− 2x,   + 4', { uj: true, tone: 'red' }), lev(`${N('x')} − 2x + 4`, '0', 'D = −12 &lt; 0:   0 pont', { tone: 'red' })] },
      { say: 'Paraméteres feladatban pont ezt kérdezik: mikor érinti az egyenes a görbét? Akkor, ha a diszkrimináns nulla.', show: jegyzet('Érintő egyenes: a behelyettesítés után D = 0.') },
    ] },
    // 5
    { kicker: 'Másodfokú rendszer', title: 'Egyenes és kör', steps: [
      { say: 'Most egy kör és egy egyenes: x négyzet plusz y négyzet egyenlő 25, ez az origó középpontú, 5 sugarú kör. És x mínusz y egyenlő 1.',
        show: [{ ...A.abra('k', KOR, 'kör és egyenes'), bal: true, w: 560 }, cs('k', { mutat: ['kor', 'egy'] }), sor('blue', '❓', `${N('x')} + ${N('y')} = 25   és   x − y = 1`)] },
      { say: 'Az elsőfokúból: y egyenlő x mínusz 1. Beírom a kör egyenletébe, zárójelben.', show: SK(`${N('x')} + ${N('(x − 1)')}`, '25', 'zárójelbontás') },
      { say: 'A négyzetet kibontva x négyzet plusz x négyzet mínusz 2x plusz 1 egyenlő 25. Összevonok, és kivonok 25-öt: 2x négyzet mínusz 2x mínusz 24 egyenlő 0.', show: [SK(`${N('x')} + ${N('x')} − 2x + 1`, '25', 'összevonás,   − 25'), SK(`2${N('x')} − 2x − 24`, '0', ': 2')] },
      { say: 'Osztok 2-vel: x négyzet mínusz x mínusz 12 egyenlő 0. A megoldóképlet: 1 plusz-mínusz gyök alatt 1 plusz 48, per 2.', show: [SK(`${N('x')} − x − 12`, '0'), SK('x<sub>1,2</sub>', tort('1 ± √(1 + 48)', '2'), '√49 = 7')] },
      { say: '1 plusz 7 per 2, az 4. 1 mínusz 7 per 2, az mínusz 3.', show: [SK('x<sub>1</sub>', '4'), SK('x<sub>2</sub>', '−3')] },
      { say: 'A párok az elsőfokúból: y egyenlő x mínusz 1. A 4-hez 3, a mínusz 3-hoz mínusz 4 tartozik.', show: [cs('k', { mutat: ['P1', 'P2'] }), SK('y<sub>1</sub>', '4 − 1 = 3', 'y = x − 1', UL), SK('y<sub>2</sub>', '−3 − 1 = −4', null, LI), telj(valasz('(4; 3)   és   (−3; −4)'))] },
    ] },
    // 6
    { kicker: 'Másodfokú rendszer', title: 'Egyenes és kör: a hamis pár', steps: [
      { say: 'És a csapda! Mi történik, ha az x egyenlő 4-et nem az egyenes, hanem a kör egyenletébe írod vissza?',
        show: [{ ...A.abra('k', KOR, 'kör és egyenes'), bal: true, w: 560 }, cs('k', { mutat: ['kor', 'egy', 'P1', 'P2'] }), lev(`${N('4')} + ${N('y')}`, '25', '− 16')] },
      { say: 'y négyzet egyenlő 9, és y lehet 3 vagy mínusz 3.', show: [lev(N('y'), '9', '√,   két előjel!'), lev('y', '3  vagy  −3')] },
      { say: 'De a 4, mínusz 3 nincs rajta az egyenesen! 4 mínusz mínusz 3 az 7, nem 1. Ez hamis pár.',
        show: [cs('k', { mutat: ['hamis'] }), sor('red', '✗', '(4; −3):   4 − (−3) = 7 ≠ 1      hamis pár!')] },
      { say: 'Ezért: mindig az elsőfokú egyenletbe helyettesíts vissza. Ott minden x-hez pontosan egy y tartozik.', show: jegyzet('Visszahelyettesítés mindig az <b>elsőfokú</b> egyenletbe!') },
    ] },
    // 7
    { kicker: 'Szimmetrikus rendszer', title: 'Szimmetrikus rendszer és a Viète-formulák', steps: [
      { say: 'Szimmetrikus a rendszer, ha x-et és y-t felcserélve ugyanazt kapod. Például: x plusz y egyenlő 7, és x-szer y egyenlő 12.', show: sor('blue', '❓', 'x + y = 7   és   xy = 12') },
      { say: 'Ismerős? Ez két szám összege és szorzata. A Viète-formulák szerint az ilyen két szám a t négyzet mínusz 7t plusz 12 egyenlő 0 egyenlet két gyöke.',
        show: kiemelt('purple', 'A Viète-formulák megfordítva', `Ha x + y = s és xy = p, akkor x és y a   ${N('t')} − s · t + p = 0   egyenlet gyökei.`) },
      { say: 'Itt t négyzet mínusz 7t plusz 12 egyenlő 0. A megoldóképlet: 7 plusz-mínusz gyök alatt 49 mínusz 48, per 2.', show: [lev(`${N('t')} − 7t + 12`, '0'), lev('t<sub>1,2</sub>', tort('7 ± √(49 − 48)', '2'), '√1 = 1')] },
      { say: '7 mínusz 1 per 2, az 3. 7 plusz 1 per 2, az 4.', show: [lev('t<sub>1</sub>', '3'), lev('t<sub>2</sub>', '4')] },
      { say: 'És mivel a rendszer szimmetrikus, mindkét sorrend megoldás: x egyenlő 3, y egyenlő 4, és x egyenlő 4, y egyenlő 3.',
        show: [sor('green', '✓', 'Ellenőrzés: 3 + 4 = 7 ✓   3 · 4 = 12 ✓'), valasz('(3; 4)   és   (4; 3)')] },
      { say: 'A leggyakoribb hiba: csak az egyik sorrendet írják le. Ez emelt szinten pontlevonás!', show: jegyzet('Szimmetrikus rendszer: (a; b) mellett (b; a) is megoldás!') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: Cardano két száma', steps: [
      { say: 'És itt a videó eleji kérdés! Két szám összege 10, szorzata 40.', show: sor('blue', '❓', `${R('x + y = 10', 'xy = 40')}`) },
      { say: 'Ez szimmetrikus rendszer. A két szám a t négyzet mínusz 10t plusz 40 egyenlő 0 gyökei lennének.', show: lev(`${N('t')} − 10t + 40`, '0') },
      { say: 'A diszkrimináns: 10 a négyzeten mínusz 4-szer 40, vagyis 100 mínusz 160.', show: [lev('D', `${N('10')} − 4 · 40`, 'diszkrimináns', UL), lev('D', '100 − 160', null, LI)] },
      { say: 'Ez mínusz 60. Negatív! Nincs valós gyök.', show: lev('D', '−60', 'negatív:  nincs valós gyök', { tone: 'red' }) },
      { say: 'Tehát nincs két ilyen valós szám. Ezért nem találtad meg próbálgatással.', show: valasz('Nincs ilyen két <b>valós</b> szám.') },
      { say: 'Gyorsan látszik így is: ha az összeg 10, a szorzat legfeljebb 25 lehet, 5-ször 5. A 40 túl sok. Cardano egyébként „kitalált” számokkal oldotta meg: így születtek a komplex számok.',
        show: jegyzet('Összeg 10 ⟶ a szorzat legfeljebb 5 · 5 = 25 &lt; 40.') },
    ] },
    // 9
    { kicker: 'Szimmetrikus rendszer', title: 'Ha x² + y² szerepel', steps: [
      { say: 'Most nehezebb: x négyzet plusz y négyzet egyenlő 20, és xy egyenlő 8.', show: sor('blue', '❓', `${R(`${N('x')} + ${N('y')} = 20`, 'xy = 8')}`) },
      { say: 'A kulcs az azonosság: x plusz y a négyzeten egyenlő x négyzet plusz y négyzet plusz 2xy.', show: lev(N('(x + y)'), `${N('x')} + ${N('y')} + 2xy`, 'behelyettesítés') },
      { say: 'x négyzet plusz y négyzet az 20, 2-szer 8 az 16. Együtt 36.', show: [lev(N('(x + y)'), '20 + 2 · 8', 'összevonás'), lev(N('(x + y)'), '36', '√,   két előjel!')] },
      { say: 'Ebből x plusz y egyenlő 6, vagy mínusz 6! Ne felejtsd el a negatív esetet.', show: [lev('x + y', '6   <b>vagy</b>   −6'), jegyzet('Két eset lesz: az összeg 6, vagy az összeg −6. A szorzat mindkétszer 8.')] },
    ] },
    // 10
    { kicker: 'Szimmetrikus rendszer', title: 'A két eset: négy megoldás', steps: [
      { say: 'Az első eset: az összeg 6, a szorzat 8. t négyzet mínusz 6t plusz 8 egyenlő 0.', show: [lev(`${N('t')} − 6t + 8`, '0', 'x + y = 6'), lev('t<sub>1,2</sub>', tort('6 ± √(36 − 32)', '2'), '√4 = 2')] },
      { say: '6 mínusz 2 per 2, az 2. 6 plusz 2 per 2, az 4.', show: [lev('t<sub>1</sub>', '2'), lev('t<sub>2</sub>', '4')] },
      { say: 'A második eset: az összeg mínusz 6. t négyzet plusz 6t plusz 8 egyenlő 0.', show: [lev(`${N('t')} + 6t + 8`, '0', 'x + y = −6', UL), lev('t<sub>1,2</sub>', tort('−6 ± √(36 − 32)', '2'), '√4 = 2', LI)] },
      { say: 'A gyökök: mínusz 2 és mínusz 4.', show: [lev('t<sub>1</sub>', '−2', null, LI), lev('t<sub>2</sub>', '−4', null, LI)] },
      { say: 'Mindkét esetben két sorrend: összesen négy megoldás! Ellenőrzés: 4 plusz 16 az 20, és 2-szer 4 az 8.',
        show: [sor('green', '✓', 'Ellenőrzés: 4 + 16 = 20 ✓   2 · 4 = 8 ✓   (a negatív pároknál ugyanígy)'), valasz('(2; 4),  (4; 2),  (−2; −4),  (−4; −2)')] },
    ] },
    // 11
    { kicker: 'Három ismeretlen', title: 'Háromismeretlenes rendszer', steps: [
      { say: 'Három ismeretlenhez három egyenlet kell. A stratégia: csökkentsd az ismeretlenek számát hármóról kettőre, aztán egyre.',
        show: sor('blue', '❓', `${R('x + y + z = 6', '2x − y + z = 3', 'x + 2y − z = 2')}      (1)  (2)  (3)`) },
      { say: 'Válassz egy ismeretlent, amelyet kiejtesz. A z együtthatója mindenhol 1 vagy mínusz 1. Írjuk egymás alá az első és a harmadik egyenletet, és adjuk össze: a z kiesik.',
        show: [lev('x + y + z', '6', '(1)'), lev('x + 2y − z', '2', '(3),   összeadás')] },
      { say: '2x plusz 3y egyenlő 8.', show: lev('2x + 3y', '8') },
      { say: 'Most a második és a harmadik egyenlet. Ezeket is összeadom.', show: [lev('2x − y + z', '3', '(2)', UL), lev('x + 2y − z', '2', '(3),   összeadás', LI)] },
      { say: '3x plusz y egyenlő 5. Fontos: mindkét párból ugyanazt, a z-t ejtettem ki!', show: lev('3x + y', '5', null, LI) },
      { say: 'A tipikus hiba: az egyik párból a z-t, a másikból az y-t ejted ki. Így megint három ismeretlen marad.', show: jegyzet('Mindkét egyenletpárból <b>ugyanazt</b> az ismeretlent ejtsd ki!') },
    ] },
    // 12
    { kicker: 'Három ismeretlen', title: 'A kétismeretlenes rendszer', steps: [
      { say: 'Ez már kétismeretlenes rendszer. A 3x plusz y egyenlő 5-ből kivonok 3x-et: y egyenlő 5 mínusz 3x.', show: [lev('3x + y', '5', '− 3x'), lev('y', '5 − 3x')] },
      { say: 'Beírom a másikba, zárójelben: 2x plusz 3-szor 5 mínusz 3x, egyenlő 8. Felbontva 2x plusz 15 mínusz 9x.', show: [lev('2x + 3(5 − 3x)', '8', 'zárójelbontás', UL), lev('2x + 15 − 9x', '8', 'összevonás', LI)] },
      { say: '15 mínusz 7x egyenlő 8. Hozzáadok 7x-et, és kivonok 8-at: 7 egyenlő 7x, vagyis x egyenlő 1.', show: [lev('15 − 7x', '8', '+ 7x,   − 8', LI), lev('7', '7x', ': 7', LI), lev('1', 'x', null, LI)] },
      { say: 'Ebből y egyenlő 5 mínusz 3-szor 1, az 2.', show: lev('y', '5 − 3 · 1 = 2', null, UJ) },
      { say: 'Végül az első egyenletből: 1 meg 2 meg z egyenlő 6, tehát z egyenlő 3.', show: [lev('1 + 2 + z', '6', '− 3', UL), lev('z', '3', null, LI)] },
      { say: 'Ellenőrzés mindhárom egyenletben: 6, 3 és 2. Stimmel.',
        show: [sor('green', '✓', 'Ellenőrzés: 1 + 2 + 3 = 6 ✓   2 − 2 + 3 = 3 ✓   1 + 4 − 3 = 2 ✓'), valasz('(x; y; z) = <b>(1; 2; 3)</b>')] },
    ] },
    // 13
    { kicker: 'Három ismeretlen', title: 'Parabola három pontból', steps: [
      { say: 'Egy tipikus alkalmazás: határozd meg az f x egyenlő ax négyzet plusz bx plusz c függvényt, ha a grafikonja átmegy a mínusz 1, 6, az 1, 2 és a 2, 3 pontokon.',
        show: sor('blue', '❓', `f(x) = a${N('x')} + bx + c   átmegy:   (−1; 6),  (1; 2),  (2; 3)`) },
      { say: 'Minden pont egy egyenletet ad: beírod az x-et és az y-t. Az ismeretlenek most a, b és c!',
        show: sor('purple', '1', `${R('a − b + c = 6', 'a + b + c = 2', '4a + 2b + c = 3')}`) },
      { say: 'Az elsőből kivonom a másodikat: az a és a c kiesik. Mínusz 2b egyenlő 4, tehát b egyenlő mínusz 2.', show: [lev('−2b', '4', '(1) − (2);   : (−2)'), lev('b', '−2')] },
      { say: 'Ha az első kettőt összeadom, a b esik ki: 2a plusz 2c egyenlő 8, vagyis a plusz c egyenlő 4.', show: [lev('2a + 2c', '8', '(1) + (2);   : 2', UL), lev('a + c', '4', null, LI)] },
    ] },
    // 14
    { kicker: 'Három ismeretlen', title: 'Parabola három pontból: az együtthatók', steps: [
      { say: 'A harmadik egyenletbe beírom a b egyenlő mínusz 2-t: 4a mínusz 4 plusz c egyenlő 3. Hozzáadok 4-et: 4a plusz c egyenlő 7.', show: [lev('4a + 2 · (−2) + c', '3', '+ 4'), lev('4a + c', '7')] },
      { say: 'Ebből kivonom az a plusz c egyenlő 4-et. 3a egyenlő 3, a egyenlő 1.', show: [lev('a + c', '4', 'kivonom az előzőből', UL), lev('3a', '3', ': 3', LI), lev('a', '1', null, LI)] },
      { say: 'És 1 plusz c egyenlő 4, tehát c egyenlő 3.', show: [lev('1 + c', '4', '− 1', UJ), lev('c', '3')] },
      { say: 'A függvény: x négyzet mínusz 2x plusz 3. Ellenőrzés: mínusz 1-nél 6, 1-nél 2, 2-nél 3.',
        show: [sor('green', '✓', 'Ellenőrzés: f(−1) = 6 ✓   f(1) = 2 ✓   f(2) = 3 ✓'), valasz(`f(x) = <b>${N('x')} − 2x + 3</b>`)] },
    ] },
    // 15
    { kicker: 'Paraméter', title: 'Paraméteres rendszer: mikor hány megoldás?', steps: [
      { say: 'Végül a paraméteres rendszer. Mely p értékre nincs megoldása ennek: px plusz 4y egyenlő 3, és 3x plusz 2y egyenlő 1?', show: sor('blue', '❓', `${R('px + 4y = 3', '3x + 2y = 1')}`) },
      { say: 'A gyors teszt: szorozd keresztbe az együtthatókat, és vond ki. Ez a determináns.',
        show: kiemelt('purple', 'Determináns', `${R('a<sub>1</sub>x + b<sub>1</sub>y = c<sub>1</sub>', 'a<sub>2</sub>x + b<sub>2</sub>y = c<sub>2</sub>')}     D = a<sub>1</sub>b<sub>2</sub> − a<sub>2</sub>b<sub>1</sub>`) },
      { say: 'Itt a determináns p-szer 2 mínusz 3-szor 4, vagyis 2p mínusz 12.', show: [lev('D', 'p · 2 − 3 · 4'), lev('D', '2p − 12')] },
      { say: 'Ha a determináns nem nulla, a két egyenes metszi egymást: pontosan egy megoldás van. Mikor nem nulla? Hozzáadok 12-t, osztok 2-vel: p nem egyenlő 6.', show: [lev('2p − 12', '0', '+ 12', { jel: '≠', ...UL }), lev('2p', '12', ': 2', { jel: '≠', ...LI }), lev('p', '6', '1 megoldás', { jel: '≠', ...LI })] },
    ] },
    // 16
    { kicker: 'Paraméter', title: 'Ha a determináns nulla: visszahelyettesítés', steps: [
      { say: 'Ha p egyenlő 6, a két egyenes párhuzamos vagy egybeesik. Ezt csak visszahelyettesítéssel döntheted el! A második egyenletet 2-vel szorzom: 6x plusz 4y egyenlő 2.', show: [lev('3x + 2y', '1', '· 2'), lev('6x + 4y', '2')] },
      { say: 'Az első szerint viszont p egyenlő 6-nál ugyanez 3. Kivonva 0 egyenlő 1. Ellentmondás, nincs megoldás.', show: [lev('6x + 4y', '3', 'az első egyenlet;   kivonás', UL), lev('0', '1', 'hamis:  nincs megoldás', { tone: 'red' })] },
      { say: 'Ha az első egyenlet jobb oldalán 3 helyett 2 állna, p egyenlő 6-nál a két egyenlet ugyanaz lenne: végtelen sok megoldás. Ugyanaz a p, egészen más válasz!',
        show: sor('amber', '!', 'ha 6x + 4y = 2 állna az első helyén ⟶ 0 = 0 ⟶ végtelen sok megoldás') },
      { say: 'A szabály: a determináns nullhelyeit mindig helyettesítsd vissza, és nézd meg, ellentmondás vagy azonosság jön-e ki.', show: valasz('p = <b>6</b> esetén nincs megoldás') },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Oldd meg a két rendszert. Az elsőben y egyenlő x négyzet mínusz 3, és y egyenlő 2x. A másodikban x mínusz y egyenlő 2, és xy egyenlő 15. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Oldd meg a valós számpárok halmazán!\na)  ${R(`y = ${N('x')} − 3`, 'y = 2x')}          b)  ${R('x − y = 2', 'xy = 15')}` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – az a) rész', steps: [
      { say: 'Az a) részben a két y egyenlő: x négyzet mínusz 3 egyenlő 2x. Kivonok 2x-et, hogy nullára rendezzek.', show: [lev(`${N('x')} − 3`, '2x', '− 2x'), lev(`${N('x')} − 2x − 3`, '0')] },
      { say: 'A megoldóképlet: 2 plusz-mínusz gyök alatt 4 plusz 12, per 2.', show: lev('x<sub>1,2</sub>', tort('2 ± √(4 + 12)', '2'), '√16 = 4') },
      { say: '2 plusz 4 per 2, az 3. 2 mínusz 4 per 2, az mínusz 1.', show: [lev('x<sub>1</sub>', '3'), lev('x<sub>2</sub>', '−1')] },
      { say: 'Az y-t az egyenesből számolom, y egyenlő 2x: 6 és mínusz 2.', show: [lev('y<sub>1</sub>', '2 · 3 = 6', 'y = 2x', UL), lev('y<sub>2</sub>', '2 · (−1) = −2', null, LI)] },
      { say: 'Az a) rész megoldásai: a 3, 6 és a mínusz 1, mínusz 2 számpár.', show: valasz('a)  (3; 6)   és   (−1; −2)') },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a b) rész', steps: [
      { say: 'A b) rész nem szimmetrikus, mert mínusz van benne! Az elsőből kifejezem az x-et: hozzáadok y-t.', show: [lev('x − y', '2', '+ y'), lev('x', 'y + 2')] },
      { say: 'Beírom a szorzatba: y plusz 2, szorozva y-nal, egyenlő 15. Felbontom a zárójelet, és kivonok 15-öt.', show: [lev('(y + 2) · y', '15', 'zárójelbontás,   − 15', UL), lev(`${N('y')} + 2y − 15`, '0', null, LI)] },
      { say: 'A megoldóképlet: mínusz 2 plusz-mínusz gyök alatt 4 plusz 60, per 2. A gyökök: 3 és mínusz 5.', show: [lev('y<sub>1,2</sub>', tort('−2 ± √(4 + 60)', '2'), '√64 = 8', LI), lev('y<sub>1</sub>', '3', null, LI), lev('y<sub>2</sub>', '−5', null, LI)] },
      { say: 'Az x mindig 2-vel több: 5 és mínusz 3.', show: [lev('x<sub>1</sub>', '3 + 2 = 5', 'x = y + 2', UJ), lev('x<sub>2</sub>', '−5 + 2 = −3')] },
      { say: 'Ellenőrzés: 5 mínusz 3 az 2, 5-ször 3 az 15. Mínusz 3 mínusz mínusz 5 az 2, és a szorzatuk 15.', show: sor('green', '✓', 'Ellenőrzés: 5 − 3 = 2, 5 · 3 = 15 ✓   −3 − (−5) = 2, (−3) · (−5) = 15 ✓') },
      { say: 'A b) rész megoldásai: az 5, 3 és a mínusz 3, mínusz 5 számpár.', show: valasz('b)  (5; 3)   és   (−3; −5)') },

    ] },
    // 20
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a másodfokúba helyettesítesz vissza, és hamis párt kapsz.', show: sor('red', '1', 'visszahelyettesítés a másodfokúba ⟶ hamis pár, pl. (4; −3)') },
      { say: 'A második: rossz párba rendezés. Az x egyeshez az y egyes tartozik, nem mindegy, melyik y melyik x-hez kerül.', show: sor('red', '2', 'rossz párosítás: (x<sub>1</sub>; y<sub>2</sub>)') },
      { say: 'A harmadik: szimmetrikus rendszernél csak az egyik sorrend, vagy x plusz y négyzeténél csak a pozitív gyök.', show: sor('red', '3', `szimmetrikus: (b; a) is!    ${N('(x + y)')} = 36 ⟶ ±6`) },
      { say: 'A negyedik: háromismeretlenes rendszernél két különböző ismeretlent ejtesz ki.', show: sor('red', '4', '3 ismeretlen: mindkét párból ugyanazt ejtsd ki') },
      { say: 'Az ötödik: paraméteres rendszernél a determináns nullhelyét nem helyettesíted vissza.', show: sor('red', '5', 'D = 0 után: visszahelyettesítés! 0 vagy végtelen sok?') },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Másodfokú rendszernél az elsőfokúból fejezz ki, és oda is helyettesíts vissza. A diszkrimináns adja a közös pontok számát.', show: sor('blue', '1', 'egyenes + parabola / kör: az <b>elsőfokúból</b> ki és vissza; D ⟶ hány pont') },
      { say: 'Szimmetrikus rendszernél összeg és szorzat, Viète, és mindkét sorrend.', show: sor('green', '2', `x + y = s, xy = p ⟶ ${N('t')} − st + p = 0;   (a; b) és (b; a)`) },
      { say: 'Három ismeretlennél ugyanazt az ismeretlent ejtsd ki két párból.', show: sor('amber', '3', '3 ⟶ 2 ⟶ 1 ismeretlen, ellenőrzés mindhárom egyenletben') },
      { say: 'Paraméteresnél a determináns, és a nullhelyein visszahelyettesítés.', show: sor('purple', '4', 'D = a<sub>1</sub>b<sub>2</sub> − a<sub>2</sub>b<sub>1</sub> ≠ 0 ⟶ 1 megoldás;   D = 0 ⟶ vizsgáld!') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
