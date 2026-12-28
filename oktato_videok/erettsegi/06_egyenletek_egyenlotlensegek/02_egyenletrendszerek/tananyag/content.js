// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.2 Egyenletrendszerek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/06-egyenletek-egyenlotlensegek/02-egyenletrendszerek (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták; az érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
// levezetés: új rész (elválasztó), második szín; MEGALL: a megállító doboz a megoldásnál eltűnik
const UJ = { uj: true }, LI = { tone: 'purple' }, UL = { uj: true, tone: 'purple' };
const MEGALL = { ...SZUNET().show, teljes: true, eltunik: true };
// egyenletrendszer kapcsos zárójellel (két vagy három sor)
const R = (...L) => `<span style="display:inline-flex;align-items:center;vertical-align:middle"><span style="font-size:1.9em;line-height:1;margin-right:.1em">{</span><span style="display:inline-flex;flex-direction:column;line-height:1.15">${L.map((l) => `<span>${l}</span>`).join('')}</span></span>`;
const SZURKE = '#5a6788', RACS = '#dfe5f3';

// ---- koordináta-rendszer (saját svg): rács, tengelyek, egész számok a tengelyeken ----
function KR({ x0, x1, y0, y1, s, p = 50, ox = 0, felirat = true }) {
  const X = (x) => Math.round(ox + p + (x - x0) * s), Y = (y) => Math.round(p + (y1 - y) * s);
  let b = '';
  for (let x = x0; x <= x1; x++) b += `<path d="M${X(x)} ${Y(y0)}V${Y(y1)}" stroke="${RACS}" stroke-width="2"/>`;
  for (let y = y0; y <= y1; y++) b += `<path d="M${X(x0)} ${Y(y)}H${X(x1)}" stroke="${RACS}" stroke-width="2"/>`;
  b += `<path d="M${X(x0) - 10} ${Y(0)}H${X(x1) + 22}M${X(x1) + 10} ${Y(0) - 10}L${X(x1) + 22} ${Y(0)}L${X(x1) + 10} ${Y(0) + 10}" stroke="${A.VON}" stroke-width="4" fill="none"/>`;
  b += `<path d="M${X(0)} ${Y(y0) + 10}V${Y(y1) - 22}M${X(0) - 10} ${Y(y1) - 10}L${X(0)} ${Y(y1) - 22}L${X(0) + 10} ${Y(y1) - 10}" stroke="${A.VON}" stroke-width="4" fill="none"/>`;
  if (felirat) {
    for (let x = x0; x <= x1; x++) if (x) b += A.tx(X(x), Y(0) + 24, String(x).replace('-', '−'), 26, { c: SZURKE });
    for (let y = y0; y <= y1; y++) if (y) b += A.tx(X(0) - 18, Y(y), String(y).replace('-', '−'), 26, { c: SZURKE });
    b += A.tx(X(0) - 16, Y(0) + 22, '0', 26, { c: SZURKE });
  }
  b += A.tx(X(x1) + 12, Y(0) - 26, 'x', 36, { c: A.VON }) + A.tx(X(0) + 24, Y(y1) - 16, 'y', 36, { c: A.VON });
  return { X, Y, w: X(x1) + p, h: Y(y0) + p, b };
}
const vonal = (k, xa, xb, f, szin, w = 6) => `M${k.X(xa)} ${k.Y(f(xa))}L${k.X(xb)} ${k.Y(f(xb))}`;
const pont = (k, x, y, szin = A.TON.red) => `<circle cx="${k.X(x)}" cy="${k.Y(y)}" r="12" fill="${szin}" stroke="#fff" stroke-width="4"/>`;

// ---- 4. dia: két egyenes metszéspontja; kulcsok: e1, e2 (egyenesek + felirat), M (metszéspont, vetítővonalak, felirat) ----
const K1 = KR({ x0: -1, x1: 6, y0: -1, y1: 6, s: 72 });
const GRAF = A.svg(K1.w, K1.h, K1.b
  + A.resz('e1', A.huz(vonal(K1, -1, 5, (x) => x + 1), A.TON.blue, 7) + A.tx(K1.X(3.9), K1.Y(5.6), 'y = x + 1', 40, { c: A.TON.blue, a: 'end', halo: true }), true)
  + A.resz('e2', A.huz(vonal(K1, 0, 6, (x) => 5 - x), A.TON.green, 7) + A.tx(K1.X(4.4), K1.Y(2.2), 'x + y = 5', 40, { c: A.TON.green, a: 'start', halo: true }), true)
  + A.resz('M', `<path d="M${K1.X(2)} ${K1.Y(3)}V${K1.Y(0)}M${K1.X(2)} ${K1.Y(3)}H${K1.X(0)}" stroke="${A.TON.red}" stroke-width="4" stroke-dasharray="10 8"/>`
    + pont(K1, 2, 3) + A.tx(K1.X(2.75), K1.Y(3.55), 'M(2; 3)', 42, { c: A.TON.red, a: 'start', halo: true }), true), 600);

// ---- 5. dia: a három eset egymás mellett; kulcsok: m (metsző), p (párhuzamos), e (egybeeső) – egyenesek + felirat ----
const PAN = (i) => KR({ x0: -1, x1: 5, y0: -1, y1: 5, s: 58, p: 40, ox: i * 470, felirat: false });
const P0 = PAN(0), P1 = PAN(1), P2 = PAN(2);
const cim = (k, t, szin) => A.tx(k.X(2), k.h + 30, t, 42, { c: szin });
const ESETEK = A.svg(P2.w, P2.h + 70, P0.b + P1.b + P2.b
  + A.resz('m', A.huz(vonal(P0, -1, 4, (x) => x + 1), A.TON.blue, 6) + A.huz(vonal(P0, 0, 5, (x) => 5 - x), A.TON.green, 6) + pont(P0, 2, 3)
    + cim(P0, 'metsző: 1 megoldás', A.TON.blue), true)
  + A.resz('p', A.huz(vonal(P1, -1, 4, (x) => x + 1), A.TON.blue, 6) + A.huz(vonal(P1, 1, 5, (x) => x - 2), A.TON.green, 6)
    + cim(P1, 'párhuzamos: 0 megoldás', A.TON.red), true)
  + A.resz('e', A.huz(vonal(P2, -1, 5, (x) => 4 - x), A.TON.blue, 14) + A.huz(vonal(P2, -1, 5, (x) => 4 - x), A.TON.purple, 5)
    + cim(P2, 'egybeeső: végtelen sok', A.TON.purple), true), 1320);

// ---- 8. dia: egyenlő együtthatók, a két egyenlet egymás alatt; kulcsok:
//   s1x, s1y, s1r (az 1. sor tagjai), s2 (az eredeti 2. sor), szor (| · 2), s2x, s2y, s2r (a megszorzott 2. sor), ki (áthúzás), ossz (vonal + 13x = 26)
const tsz = (x, y, s, m, o) => A.tx(x, y, s, m, o).replace('<text ', '<text data-sz="" ');
const EX = 300, EY = 540, EE = 590, ER = 640, SM = 66;
const ELIM = A.svg(1000, 360,
  A.tx(50, 70, '(1)', 40, { c: SZURKE }) + A.resz('s1x', tsz(EX, 70, '3x', SM, { a: 'end' })) + A.resz('s1y', tsz(EY, 70, '+ 4y', SM, { a: 'end' }))
  + A.resz('s1r', tsz(EE, 70, '=', SM) + A.tx(ER, 70, '18', SM, { a: 'start' }))
  + A.tx(50, 170, '(2)', 40, { c: SZURKE })
  + A.resz('s2', A.tx(EX, 170, '5x', SM, { a: 'end' }) + A.tx(EY, 170, '− 2y', SM, { a: 'end' }) + A.tx(EE, 170, '=', SM) + A.tx(ER, 170, '4', SM, { a: 'start' }))
  + A.resz('szor', A.tx(780, 170, '| · 2', 56, { c: A.TON.purple, a: 'start' }), true)
  + A.resz('s2x', tsz(EX, 170, '10x', SM, { a: 'end' }), true) + A.resz('s2y', tsz(EY, 170, '− 4y', SM, { a: 'end' }), true)
  + A.resz('s2r', A.tx(EE, 170, '=', SM) + A.tx(ER, 170, '8', SM, { a: 'start' }), true)
  + A.resz('ki', A.huz(`M${EY - 125} 78L${EY + 8} 52`, A.TON.red, 6) + A.huz(`M${EY - 125} 178L${EY + 8} 152`, A.TON.red, 6), true)
  + A.resz('ossz', A.huz('M110 230H760', A.VON, 5) + A.tx(50, 300, '+', 56, { c: SZURKE }) + A.tx(EX, 300, '13x', SM, { a: 'end', c: A.TON.green })
    + A.tx(EE, 300, '=', SM, { c: A.TON.green }) + A.tx(ER, 300, '26', SM, { a: 'start', c: A.TON.green }), true), 900);

module.exports = {
  id: 'erettsegi_6_2_egyenletrendszerek',
  course: 'Érettségi · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Egyenletrendszerek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az egyenletrendszerekről lesz szó: mit csinálsz, ha egyszerre két ismeretlent keresel.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy ketrecben fácánok és nyulak vannak. Összesen 35 fejet és 94 lábat számolok. Hány fácán és hány nyúl van a ketrecben?',
      show: [{ t: 'iras', text: '35 fej, 94 láb', at: 0.3 }, { t: 'emojik', e: ['🐦', '🐇'], at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Próbálgatással sokáig tart. A videóban megmutatom, hogyan kapod meg egy perc alatt.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mi a megoldása egy egyenletrendszernek, mit jelent a koordináta-rendszerben, a két módszer, a behelyettesítés és az egyenlő együtthatók, és a szöveges feladatok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A megoldás: számpár', szo: 'megoldása' },
        { html: 'Két egyenes metszéspontja', szo: 'koordináta' },
        { html: 'Behelyettesítő módszer', szo: 'behelyettesítés' },
        { html: 'Egyenlő együtthatók módszere', szo: 'együtthatók' },
        { html: 'Szöveges feladatok', szo: 'szöveges' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.2', title: 'Egyenletrendszerek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az egyenletrendszer szinte minden érettségi feladatsorban előkerül. Ritkán áll egyedül: általában egy nagyobb feladat egyik része.', show: kiemelt('blue', 'Szinte minden feladatsorban', 'Két ismeretlen, két feltétel: <b>egyenletrendszer</b>.') },
      { say: 'Néha tisztán kérik: oldd meg a valós számpárok halmazán. Ez a második rész egyik a) vagy b) része, 5-6 pont.', show: sor('green', '1', '„Oldja meg a valós számpárok halmazán!” – 5–6 pont') },
      { say: 'Még gyakrabban szöveges feladat: árak, jegyek, darabszámok, arányok. Ilyenkor neked kell felírni a két egyenletet.', show: sor('purple', '2', 'szöveges feladat: árak, jegyek, arányok – 5–8 pont') },
      { say: 'És eszköz más témákban is: lineáris függvény két pontból, vagy egy számtani sorozat két tagjából az első tag és a különbség.', show: sor('indigo', '3', 'eszköz: lineáris függvény, számtani sorozat, geometria') },
      { say: 'Középszinten csak elsőfokú, kétismeretlenes rendszer kell. A másodfokú és a háromismeretlenes rendszer az emelt szint anyaga.', show: jegyzet('Középszint: elsőfokú, két ismeretlen. Másodfokú, három ismeretlen: emelt szint.') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi a megoldás? Egy számpár!', steps: [
      { say: 'Az egyenletrendszer két vagy több egyenlet, amelyeknek a közös megoldását keressük. Kapcsos zárójellel jelöljük.',
        show: kiemelt('blue', 'Egyenletrendszer', `Egyenletek, amelyek <b>egyszerre</b> teljesülnek:    ${R('x + y = 9', 'x − y = 3')}`) },
      { say: 'A megoldás egy rendezett számpár: egy x és egy y, amely mindkét egyenletet igazzá teszi. Próbáljuk ki a 6, 3 párt! 6 meg 3 az 9, 6 mínusz 3 az 3. Mindkettő igaz!',
        show: sor('green', '✓', '(6; 3):    6 + 3 = 9 ✓      6 − 3 = 3 ✓') },
      { say: 'És a 7, 2? 7 meg 2 az 9, ez jó. De 7 mínusz 2 az 5, nem 3. Egy egyenlet nem elég, mindkettőnek teljesülnie kell!',
        show: sor('red', '✗', '(7; 2):    7 + 2 = 9 ✓      7 − 2 = 5 ≠ 3 ✗') },
      { say: 'A sorrend is számít! A 3, 6 pár, vagyis x egyenlő 3 és y egyenlő 6, nem megoldás: 3 mínusz 6 az mínusz 3.',
        show: sor('red', '✗', '(3; 6):    3 − 6 = −3 ≠ 3 ✗      a sorrend számít!') },
      { say: 'Ezért a válaszban mindig add meg mindkét számot, párként. Ha csak az x-et írod le, a feladat félkész.',
        show: eredmeny('A megoldás: <b>(x; y) = (6; 3)</b> – mindig párként!') },
    ] },
    // 4
    { kicker: 'Grafikus jelentés', title: 'Két egyenes metszéspontja', steps: [
      { say: 'Nézzük meg a koordináta-rendszerben! Egy kétismeretlenes elsőfokú egyenlet megoldásai egy egyenes pontjai.',
        show: [{ ...A.abra('g', GRAF, 'koordináta-rendszer'), bal: true, w: 600 }, sor('blue', '❓', `${R('y − x = 1', 'x + y = 5')}`)] },
      { say: 'Az első egyenletet rendezd y-ra: y egyenlő x plusz 1. Ez egy egyenes, minden pontja megoldása az első egyenletnek.',
        show: [cs('g', { mutat: ['e1'] }), lev('y − x', '1', '+ x'), lev('y', 'x + 1')] },
      { say: 'A második egyenlet, x plusz y egyenlő 5. Kivonok x-et: y egyenlő 5 mínusz x. Ez egy másik egyenes.', show: [cs('g', { mutat: ['e2'] }), lev('x + y', '5', '− x', { uj: true, tone: 'green' }), lev('y', '5 − x', null, { tone: 'green' })] },
      { say: 'A rendszer megoldása az a pont, amely mindkét egyenesen rajta van: a metszéspont. Itt x egyenlő 2, y egyenlő 3.',
        show: [cs('g', { mutat: ['M'] }), eredmeny('metszéspont: M(2; 3)')] },
      { say: 'Ellenőrzés: 3 mínusz 2 az 1, és 2 meg 3 az 5. Mindkettő stimmel.', show: sor('green', '✓', 'Ellenőrzés: (2; 3) → 3 − 2 = 1 ✓   2 + 3 = 5 ✓') },
      { say: 'De vigyázz: a rajz csak vázlat. Ha a metszéspont tört, például hét harmad, nem lehet pontosan leolvasni. Az érettségin mindig számolással add meg!',
        show: jegyzet('A rajz ellenőrzés, a választ <b>számolással</b> add meg!') },
    ] },
    // 5
    { kicker: 'Grafikus jelentés', title: 'Hány megoldás lehet?', steps: [
      { say: 'Két egyenes a síkon háromféle helyzetben lehet. Ha metszik egymást, pontosan egy közös pontjuk van: a rendszernek egy megoldása van.',
        show: [telj({ ...A.abra('e', ESETEK, 'három koordináta-rendszer'), w: 1320 }), cs('e', { mutat: ['m'] })] },
      { say: 'Ha párhuzamosak, nincs közös pontjuk: a rendszernek nincs megoldása. Ilyen az y egyenlő x plusz 1 és az y egyenlő x mínusz 2.',
        show: cs('e', { mutat: ['p'] }) },
      { say: 'Ha egybeesnek, végtelen sok közös pontjuk van. Ilyen az x plusz y egyenlő 4 és a 2x plusz 2y egyenlő 8: a második csak az első kétszerese.',
        show: cs('e', { mutat: ['e'] }) },
      { say: 'Ebből a meredekség dönt: különböző meredekség, egy megoldás. Azonos meredekség, nulla vagy végtelen sok.',
        show: telj(kiemelt('purple', 'A meredekség dönt', 'különböző meredekség ⟶ <b>1</b> megoldás      azonos meredekség ⟶ <b>0</b> vagy <b>végtelen sok</b>')) },
    ] },
    // 6
    { kicker: '1. módszer', title: 'Behelyettesítő módszer', steps: [
      { say: 'Az első módszer a behelyettesítés. Akkor a leggyorsabb, ha valamelyik ismeretlen együtthatója 1 vagy mínusz 1. Itt az első egyenletben az y ilyen.',
        show: sor('blue', '❓', `${R('4x + y = 11', '3x − 2y = 0')}`) },
      { say: 'Első lépés: fejezd ki az y-t az első egyenletből! Mindkét oldalból kivonok 4x-et: y egyenlő 11 mínusz 4x.', show: [lev('4x + y', '11', '− 4x'), lev('y', '11 − 4x')] },
      { say: 'Második lépés: írd be a második egyenletbe, zárójelben! 3x mínusz 2-szer, zárójel, 11 mínusz 4x, egyenlő 0.', show: lev('3x − 2(11 − 4x)', '0', 'zárójelbontás', UL) },
      { say: 'Bontsd fel a zárójelet: a mínusz 2-szer mínusz 4x az plusz 8x. Összevonva 11x mínusz 22 egyenlő 0.', show: [lev('3x − 22 + 8x', '0', 'összevonás', LI), lev('11x − 22', '0', '+ 22', LI)] },
      { say: '11x egyenlő 22. Osztok 11-gyel: x egyenlő 2.', show: [lev('11x', '22', ': 11', LI), lev('x', '2', null, LI)] },
      { say: 'Harmadik lépés: a kifejezett alakba írd vissza az x-et: y egyenlő 11 mínusz 4-szer 2, az 3.', show: lev('y', '11 − 4 · 2 = 3', null, UJ) },
      { say: 'Negyedik lépés: ellenőrzés az eredeti egyenletekben. 8 meg 3 az 11, és 6 mínusz 6 az 0.', show: sor('green', '✓', 'Ellenőrzés: (2; 3) → 4 · 2 + 3 = 11 ✓   3 · 2 − 2 · 3 = 0 ✓') },
      { say: 'A megoldás tehát a 2, 3 számpár.', show: valasz('(x; y) = <b>(2; 3)</b>') },
    ] },
    // 7
    { kicker: '1. módszer', title: 'Ahol elcsúszik a behelyettesítés', steps: [
      { say: 'A behelyettesítésnek két csapdája van. Az első: ha a kifejezett y-t ugyanabba az egyenletbe írod vissza, ahonnan kifejezted.',
        show: sor('red', '1', '(1)-ből kifejezve, és (1)-be visszaírva:   4x + (11 − 4x) = 11') },
      { say: 'Ilyenkor mindig 11 egyenlő 11 jön ki. Ez nem azt jelenti, hogy végtelen sok megoldás van, hanem hogy a második egyenletet nem használtad!',
        show: sor('red', '2', '11 = 11 ⟶ nem végtelen sok megoldás: a (2)-t elfelejtetted!') },
      { say: 'A második: a zárójel elhagyása. Mínusz 2-szer 11 mínusz 4x nem mínusz 22 mínusz 4x, hanem mínusz 22 plusz 8x.',
        show: sor('red', '3', '−2 · (11 − 4x) = −22 <b>+ 8x</b>,   nem −22 − 4x') },
      { say: 'Szabály: mindig a másik egyenletbe helyettesíts, és mindig zárójelben.', show: kiemelt('amber', 'Szabály', 'A kifejezett ismeretlent a <b>másik</b> egyenletbe írd, <b>zárójelben</b>!') },
    ] },
    // 8
    { kicker: '2. módszer', title: 'Egyenlő együtthatók módszere', steps: [
      { say: 'Ha egyik együttható sem 1 vagy mínusz 1, a behelyettesítés törtekhez vezet. Ilyenkor jobb az egyenlő együtthatók módszere. Írd egymás alá a két egyenletet!',
        show: telj({ ...A.abra('m', ELIM, 'két egyenlet egymás alatt'), w: 900 }) },
      { say: 'Az a cél, hogy az egyik ismeretlen együtthatói egymás ellentettjei legyenek. Fent plusz 4y van, lent mínusz 2y. Ha a második egyenletet 2-vel szorzom, lent mínusz 4y lesz.',
        show: cs('m', { mutat: ['szor'] }) },
      { say: 'Minden tagot szorzok, a jobb oldalt is! 10x mínusz 4y egyenlő 8.', show: cs('m', { rejt: ['s2'], mutat: ['s2x+s2y+s2r'] }) },
      { say: 'Most add össze a két egyenletet! A plusz 4y és a mínusz 4y kiesik.', show: cs('m', { szin: [['s1y+s2y', 'piros']], mutat: ['ki'] }) },
      { say: 'Marad 13x egyenlő 26. Osztok 13-mal: x egyenlő 2.', show: [cs('m', { mutat: ['ossz'] }), lev('13x', '26', ': 13'), lev('x', '2')] },
      { say: 'Visszaírom az első egyenletbe: 3-szor 2, vagyis 6, meg 4y egyenlő 18. Kivonok 6-ot: 4y egyenlő 12, y egyenlő 3.', show: [lev('3 · 2 + 4y', '18', '− 6', UL), lev('4y', '12', ': 4', LI), lev('y', '3', null, LI)] },
      { say: 'Ellenőrzés a másodikban: 10 mínusz 6 az 4. Stimmel, a megoldás a 2, 3.',
        show: sor('green', '✓', 'Ellenőrzés: (2; 3) → 5 · 2 − 2 · 3 = 4 ✓') },
    ] },
    // 9
    { kicker: '2. módszer', title: 'Ha mindkét egyenletet szorozni kell', steps: [
      { say: 'Néha mindkét egyenletet szorozni kell. Itt fent 3y, lent mínusz 4y áll.', show: sor('blue', '❓', `${R('2x + 3y = 12', '5x − 4y = 7')}`) },
      { say: 'A 3 és a 4 legkisebb közös többszöröse 12. Az első egyenletet 4-gyel, a másodikat 3-mal szorzom.',
        show: [lev('2x + 3y', '12', '· 4'), lev('5x − 4y', '7', '· 3')] },
      { say: '8x plusz 12y egyenlő 48, és 15x mínusz 12y egyenlő 21. Összeadom a kettőt, a 12y-ok kiesnek.', show: [lev('8x + 12y', '48', null, UL), lev('15x − 12y', '21', 'összeadás', LI)] },
      { say: '23x egyenlő 69. Osztok 23-mal: x egyenlő 3.', show: [lev('23x', '69', ': 23', UJ), lev('x', '3')] },
      { say: 'Az első egyenletből: 6 meg 3y egyenlő 12, vagyis 3y egyenlő 6, y egyenlő 2.', show: [lev('2 · 3 + 3y', '12', '− 6', UL), lev('3y', '6', ': 3', LI), lev('y', '2', null, LI)] },
      { say: 'Ellenőrzés a másodikban: 15 mínusz 8 az 7. A megoldás a 3, 2 számpár.', show: sor('green', '✓', 'Ellenőrzés: (3; 2) → 5 · 3 − 4 · 2 = 7 ✓') },
    ] },
    // 10
    { kicker: 'Két módszer', title: 'Melyik módszert válaszd?', steps: [
      { say: 'Miért összeadás, és nem kivonás? Kivonásnál nagyon könnyű elrontani az előjeleket. Ha ellentett együtthatókat csinálsz, mindig összeadhatsz.',
        show: jegyzet('Ellentett együtthatók + <b>összeadás</b>: így nem csúsznak el az előjelek.') },
      { say: 'Melyiket válaszd? Ha van 1-es vagy mínusz 1-es együttható, behelyettesítés. Ha nincs, egyenlő együtthatók.',
        show: kiemelt('blue', 'Melyik módszer?', 'van ±1 együttható ⟶ <b>behelyettesítés</b>      nincs ⟶ <b>egyenlő együtthatók</b>') },
    ] },
    // 11
    { kicker: 'Különleges esetek', title: 'Ha mindkét ismeretlen kiesik', steps: [
      { say: 'Mi van, ha számolás közben mindkét ismeretlen eltűnik? Nem rontottál el semmit! Nézzük ezt a rendszert.', show: sor('blue', '❓', `${R('2x − 6y = 10', 'x − 3y = 4')}`) },
      { say: 'A második egyenletet 2-vel szorzom: 2x mínusz 6y egyenlő 8.', show: [lev('x − 3y', '4', '· 2'), lev('2x − 6y', '8')] },
      { say: 'De az első szerint ugyanez 10! Az elsőből kivonom ezt: 0 egyenlő 2.', show: [lev('2x − 6y', '10', 'az első egyenlet;  kivonás', UL), lev('0', '2', 'hamis!', { tone: 'red' })] },
      { say: 'Ez ellentmondás. A két egyenes párhuzamos, a rendszernek nincs megoldása. Az üres halmaz a válasz.', show: eredmeny('ellentmondás (0 = 2) ⟶ <b>nincs megoldás</b>, M = ∅') },
    ] },
    // 12
    { kicker: 'Különleges esetek', title: 'Azonosság: végtelen sok megoldás', steps: [
      { say: 'Most ez: x plusz y egyenlő 4, és 2x plusz 2y egyenlő 8.', show: sor('blue', '❓', `${R('x + y = 4', '2x + 2y = 8')}`) },
      { say: 'Az elsőt 2-vel szorozva pontosan a második jön ki. Kivonva: 0 egyenlő 0.', show: [lev('x + y', '4', '· 2'), lev('2x + 2y', '8'), lev('2x + 2y', '8', 'a második egyenlet;  kivonás', UL), lev('0', '0', 'mindig igaz', { tone: 'green' })] },
      { say: 'Ez azonosság: a két egyenes egybeesik, végtelen sok megoldás van. De nem minden számpár! Csak az x, 4 mínusz x alakú párok, például a 1, 3. Az 1, 1 nem megoldás.',
        show: sor('green', '✓', 'végtelen sok:   (x; 4 − x),   pl. (1; 3), (2,5; 1,5)      de (1; 1) nem!') },
      { say: 'Összefoglalva: ha hamis állítás marad, nincs megoldás. Ha igaz, végtelen sok.', show: jegyzet('Hamis (0 = 2): nincs megoldás.   Igaz (0 = 0): végtelen sok.') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Oldd meg a két egyenletrendszert. Az elsőben y egyenlő 3x mínusz 2, és 2x plusz y egyenlő 8. A másodikban 3x plusz 2y egyenlő 7, és 5x mínusz 3y egyenlő 37. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `Oldd meg a valós számpárok halmazán!\na)  ${R('y = 3x − 2', '2x + y = 8')}          b)  ${R('3x + 2y = 7', '5x − 3y = 37')}` }), MEGALL], pause: 5 },
      { say: 'Az a) részben az y már ki van fejezve. Beírom a második egyenletbe: 2x plusz, zárójelben, 3x mínusz 2, egyenlő 8.', show: lev('2x + (3x − 2)', '8', 'összevonás') },
      { say: '5x mínusz 2 egyenlő 8. Hozzáadok 2-t: 5x egyenlő 10, vagyis x egyenlő 2.', show: [lev('5x − 2', '8', '+ 2'), lev('5x', '10', ': 5'), lev('x', '2')] },
      { say: 'Ebből y egyenlő 3-szor 2 mínusz 2, az 4.', show: [lev('y', '3 · 2 − 2', null, UL), lev('y', '4', null, LI)] },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.: a b) rész', steps: [
      { say: 'A b) részben nincs 1-es együttható: egyenlő együtthatók. Az elsőt 3-mal, a másodikat 2-vel szorzom.', show: [lev('3x + 2y', '7', '· 3'), lev('5x − 3y', '37', '· 2')] },
      { say: '9x plusz 6y egyenlő 21, és 10x mínusz 6y egyenlő 74. Összeadom őket, a 6y kiesik.', show: [lev('9x + 6y', '21', null, UL), lev('10x − 6y', '74', 'összeadás', LI)] },
      { say: '19x egyenlő 95. Osztok 19-cel: x egyenlő 5.', show: [lev('19x', '95', ': 19', UJ), lev('x', '5')] },
      { say: 'Visszaírom az első egyenletbe: 15 meg 2y egyenlő 7. Kivonok 15-öt: 2y egyenlő mínusz 8, y egyenlő mínusz 4.', show: [lev('3 · 5 + 2y', '7', '− 15', UL), lev('2y', '−8', ': 2', LI), lev('y', '−4', null, LI)] },
      { say: 'Ellenőrzés a b) részben: 15 mínusz 8 az 7, és 25 plusz 12 az 37.', show: sor('green', '✓', 'Ellenőrzés: (5; −4) → 15 − 8 = 7 ✓   25 + 12 = 37 ✓') },
      { say: 'A megoldások: a 2, 4 és az 5, mínusz 4 számpár.', show: valasz('a)  <b>(2; 4)</b>          b)  <b>(5; −4)</b>') },
    ] },
    // 15
    { kicker: 'Rendezés', title: 'Törtes és zárójeles rendszer', steps: [
      { say: 'Az érettségin a rendszer ritkán konyhakész. Törtek, zárójelek vannak benne. Ilyenkor először mindkét egyenletet rendezd ax plusz by egyenlő c alakra.',
        show: sor('blue', '❓', `${R(`${tort('x', '2')} + ${tort('y', '3')} = 4`, '2(x − 1) − (y − 3) = 10')}`) },
      { say: 'Az első egyenletben a nevezők 2 és 3. Szorozd meg az egész egyenletet 6-tal, a jobb oldalt is: 3x plusz 2y egyenlő 24.',
        show: [lev(`${tort('x', '2')} + ${tort('y', '3')}`, '4', '· 6'), lev('3x + 2y', '24')] },
      { say: 'A másodikban bontsd fel a zárójeleket. Figyelj a mínuszra a második zárójel előtt: mínusz y plusz 3!',
        show: [lev('2(x − 1) − (y − 3)', '10', 'zárójelbontás', UL), lev('2x − 2 − y + 3', '10', 'összevonás', LI)] },
      { say: '2x mínusz y plusz 1 egyenlő 10. Kivonok 1-et: 2x mínusz y egyenlő 9. Kész a két rendezett egyenlet.', show: [lev('2x − y + 1', '10', '− 1', LI), lev('2x − y', '9', null, LI)] },
    ] },
    // 16
    { kicker: 'Rendezés', title: 'A rendezett rendszer megoldása', steps: [
      { say: 'Most már egyszerű. A másodikból kifejezem az y-t: hozzáadok y-t, és kivonok 9-et. 2x mínusz 9 egyenlő y.', show: [lev('2x − y', '9', '+ y,   − 9'), lev('2x − 9', 'y')] },
      { say: 'Beírom az elsőbe: 3x plusz 2-szer, zárójelben, 2x mínusz 9, egyenlő 24.', show: lev('3x + 2(2x − 9)', '24', 'zárójelbontás', UL) },
      { say: '3x plusz 4x mínusz 18 egyenlő 24. Összevonok, és hozzáadok 18-at.', show: [lev('3x + 4x − 18', '24', 'összevonás', LI), lev('7x − 18', '24', '+ 18', LI)] },
      { say: '7x egyenlő 42, x egyenlő 6.', show: [lev('7x', '42', ': 7', LI), lev('x', '6', null, LI)] },
      { say: 'Ebből y egyenlő 2-szer 6 mínusz 9, az 3.', show: [lev('y', '2 · 6 − 9', null, UJ), lev('y', '3')] },
      { say: 'Ellenőrzés az eredeti alakban: 3 meg 1 az 4, és 2-szer 5 mínusz 0 az 10. Stimmel.', show: sor('green', '✓', 'Ellenőrzés: (6; 3) → 6/2 + 3/3 = 4 ✓   2 · 5 − 0 = 10 ✓') },
      { say: 'Tizedes törtnél ugyanez: szorozd meg 10-zel, és máris egész együtthatóid vannak.', show: jegyzet('Tizedes törtnél szorozd meg az egyenletet 10-zel vagy 100-zal!') },
    ] },
    // 17
    { kicker: 'Szöveges feladat', title: 'Szöveges feladat két ismeretlennel', steps: [
      { say: 'Egy osztály 30 mozijegyet vett, összesen 57 ezer forintért. A diákjegy 1500, a felnőttjegy 2500 forint. Hány diákjegyet vettek?',
        show: sor('blue', '❓', '30 jegy, 57 000 Ft;   diákjegy 1500 Ft, felnőttjegy 2500 Ft') },
      { say: 'Első lépés: írd le, mit jelöl a két ismeretlen. x a diákjegyek, y a felnőttjegyek száma.', show: sor('blue', '1', 'x: diákjegyek száma,   y: felnőttjegyek száma (db)') },
      { say: 'Második lépés: két összefüggés a szövegből. A darabszám: x plusz y egyenlő 30. Az ár: 1500x plusz 2500y egyenlő 57 ezer.',
        show: sor('purple', '2', `${R('x + y = 30', '1500x + 2500y = 57 000')}`) },
    ] },
    // 18
    { kicker: 'Szöveges feladat', title: 'Mozijegyek: a rendszer megoldása', steps: [
      { say: 'Az első egyenletet 1500-zal szorzom: 1500x plusz 1500y egyenlő 45 ezer.', show: [lev('x + y', '30', '· 1500'), lev('1500x + 1500y', '45 000')] },
      { say: 'A második egyenletből ezt kivonom. Az x kiesik: 1000y egyenlő 12 ezer, y egyenlő 12.', show: [lev('1500x + 2500y', '57 000', 'kivonom belőle az előzőt', UL), lev('1000y', '12 000', ': 1000', LI), lev('y', '12', null, LI)] },
      { say: 'Visszaírom az első egyenletbe: x plusz 12 egyenlő 30, tehát x egyenlő 18.', show: [lev('x + 12', '30', '− 12', UJ), lev('x', '18')] },
      { say: 'Ellenőrzés a szövegben: 18 meg 12 az 30 jegy, és 27 ezer meg 30 ezer az 57 ezer forint. A darabszám egész és pozitív, ez is rendben.',
        show: sor('green', '✓', 'Ellenőrzés: 18 + 12 = 30 db ✓   18 · 1500 + 12 · 2500 = 57 000 Ft ✓') },
      { say: 'A válasz: 18 diákjegyet vettek. Szöveges feladatnál mindig szövegesen válaszolj, és arra, amit kérdeztek!', show: valasz('<b>18 diákjegyet</b> vettek (és 12 felnőttjegyet).') },
    ] },
    // 19
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: fácánok és nyulak', steps: [
      { say: 'És itt a videó eleji kérdés! 35 fej és 94 láb. Hány fácán és hány nyúl van a ketrecben? Legyen x a fácánok, y a nyulak száma.', show: sor('blue', '•', '🐦 x fácán,   🐇 y nyúl:      35 fej,   94 láb') },
      { say: 'Minden állatnak egy feje van: x plusz y egyenlő 35. Ezt mindjárt megszorzom 2-vel. A fácánnak 2, a nyúlnak 4 lába van: 2x plusz 4y egyenlő 94.', show: [lev('x + y', '35', '· 2'), lev('2x + 4y', '94')] },
      { say: 'Az első egyenlet kétszerese: 2x plusz 2y egyenlő 70. Ezt kivonom a másodikból.', show: lev('2x + 2y', '70', 'kivonom a másodikból', UL) },
      { say: 'Marad 2y egyenlő 24, tehát y egyenlő 12.', show: [lev('2y', '24', ': 2', LI), lev('y', '12', null, LI)] },
      { say: 'A fejek számából: x plusz 12 egyenlő 35, x egyenlő 23.', show: [lev('x + 12', '35', '− 12', UJ), lev('x', '23')] },
      { say: 'Ellenőrzés: 23 meg 12 az 35 fej, és 46 meg 48 az 94 láb.', show: sor('green', '✓', 'Ellenőrzés: 23 + 12 = 35 ✓   2 · 23 + 4 · 12 = 46 + 48 = 94 ✓') },
      { say: 'A ketrecben 23 fácán és 12 nyúl van.', show: valasz('<b>23 fácán</b> és <b>12 nyúl</b>') },
      { say: 'Fejben is megy: ha mind fácán lenne, 70 láb lenne. A 24 plusz láb a nyulaké, nyulanként 2 plusz láb, tehát 12 nyúl. Pontosan ezt csinálta az egyenlő együtthatók módszere!',
        show: jegyzet('Fejben: 35 · 2 = 70 láb; a 24 többlet nyulanként 2 ⟶ 12 nyúl.') },
    ] },
    // 20
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: csak az x-et adod meg. A megoldás mindig számpár.', show: sor('red', '1', 'csak x = 2 a válasz   –   a megoldás <b>számpár</b>: (2; 3)') },
      { say: 'A második: szorzásnál a jobb oldal kimarad. Ha egy egyenletet 2-vel szorzol, minden tagját szorozd!', show: sor('red', '2', '(5x − 2y = 4) · 2 = 10x − 4y = <b>8</b>,   nem 4') },
      { say: 'A harmadik: visszahelyettesítés ugyanabba az egyenletbe. A 0 egyenlő 0 ilyenkor nem jelent végtelen sok megoldást.', show: sor('red', '3', 'ugyanabba visszaírva mindig 0 = 0 jön ki') },
      { say: 'A negyedik: kivonásnál elcsúszó előjel. Mínusz 3y mínusz mínusz 3y az nulla, 5 mínusz mínusz 7 az 12.', show: sor('red', '4', 'kivonás: 5 − (−7) = 12   ⟶   inkább ellentett együttható és összeadás') },
      { say: 'Az ötödik: elmarad az ellenőrzés. Szöveges feladatnál a szövegbe ellenőrizz vissza, mert a felírásban is lehet hiba!', show: sor('red', '5', 'ellenőrzés: az <b>eredeti</b> egyenletekbe, szövegesnél a <b>szövegbe</b>') },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Egy kétjegyű szám számjegyeinek összege 11. Ha felcseréled a két számjegyet, 27-tel nagyobb számot kapsz. Melyik ez a szám? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy kétjegyű szám számjegyeinek összege <b>11</b>. Ha felcseréled a két számjegyet, <b>27-tel nagyobb</b> számot kapsz.\nMelyik ez a szám?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.: a megoldás', steps: [
      { say: 'A kulcs: ha a tízesek helyén x, az egyesek helyén y áll, a szám értéke 10x plusz y. A felcserélt szám 10y plusz x.', show: sor('blue', '•', 'a szám: 10x + y      a felcserélt: 10y + x      x + y = 11') },
      { say: 'A számjegyek összege 11. A felcserélt szám 27-tel nagyobb: 10y plusz x egyenlő 10x plusz y plusz 27. Kivonok y-t és x-et.', show: lev('10y + x', '10x + y + 27', '− y,   − x') },
      { say: '9y egyenlő 9x plusz 27. Osztok 9-cel: y egyenlő x plusz 3.', show: [lev('9y', '9x + 27', ': 9'), lev('y', 'x + 3')] },
      { say: 'Ezt beírom az x plusz y egyenlő 11-be: x plusz x plusz 3 egyenlő 11, vagyis 2x plusz 3 egyenlő 11.', show: [lev('x + (x + 3)', '11', 'összevonás', UL), lev('2x + 3', '11', '− 3', LI)] },
      { say: '2x egyenlő 8, x egyenlő 4. Az y ennél 3-mal több, 7.', show: [lev('2x', '8', ': 2', LI), lev('x', '4', null, LI), lev('y', '4 + 3 = 7', null, UJ)] },
      { say: 'A szám 47. Ellenőrzés: 4 meg 7 az 11, és 74 mínusz 47 az 27.', show: sor('green', '✓', 'Ellenőrzés: 4 + 7 = 11 ✓   74 − 47 = 27 ✓') },
      { say: 'A szám a 47. Ha 7-et és 4-et kaptál, de 74-et írtál, a válasz nem jó: a tízesek helyén az x áll!', show: valasz('A szám: <b>47</b>') },
    ] },
    // 23
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az egyenletrendszer megoldása egy számpár, amely mindkét egyenletet kielégíti.', show: sor('blue', '1', 'megoldás: <b>(x; y)</b> számpár, mindkét egyenletre') },
      { say: 'Grafikusan két egyenes metszéspontja. Egy, nulla vagy végtelen sok megoldás lehet.', show: sor('purple', '2', 'metsző: 1   ·   párhuzamos: 0 (0 = 2)   ·   egybeeső: végtelen sok (0 = 0)') },
      { say: 'Ha van 1-es együttható, behelyettesítés a másik egyenletbe, zárójelben. Ha nincs, egyenlő együtthatók: szorzás ellentettre, a jobb oldalt is, és összeadás.',
        show: sor('green', '3', 'behelyettesítés: a <b>másik</b> egyenletbe   ·   egyenlő együtthatók: ellentett + összeadás') },
      { say: 'Szöveges feladatnál írd le az ismeretleneket, és a végén ellenőrizz a szövegben.', show: sor('amber', '4', 'szöveges: jelölés, két összefüggés, ellenőrzés a szövegben') },
      { say: 'A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
