// Érettségi · Emelt szint · 13. Vektorok és koordinátageometria · 13.5 A parabola · EMELT SZINTŰ TANANYAG (csak emelt altéma, középszintű párja nincs)
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/05-parabola (theory.tsx, examples.tsx); weboldal-kulcs: e-parabola.
// Csak elmélet és kidolgozott minták; a hivatalos feladatok (2022. máj. 9. a), b), 2025. máj. 4. b)) a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: a parabola mint függvény – 6.4, 8.3; a D három esete – 6.2 E; érintő deriválással – 10.2 E; kör – 13.4.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak135.js és a közös ../../koordgeo.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const { koord, GR, parab, vez, tengely, pont, pontN, tav, korL, szogR, E, N, PE, kk, pt } = require('../abrak135');

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const P2 = tort('p', 2);

// 3. ponthalmaz: F(0; 1), d: y = −1, x² = 4y
const par3 = (k, p, d) => [...tav([0, 1], p, '', { k }), ...tav(p, [p[0], -1], '', { k, szin: 'amber' }), { t: 'derek', k, r: true, c: [p[0], -1], a: p, b: [0, -1], m: 20 }, pontN(p, '', 'f', { k }), ...(d ? [{ t: 'tx', k, r: true, p, s: d, d: [-24, -28], m: 38 }] : [])];
const F3 = koord({ x: [-5, 5], y: [-2, 6], W: 620, kihagyY: [-1, 1], kihagyX: [-3, 2, 4] }, [
  parab(0, 0, 4, { k: 'g' }), vez(-1, { nx: -4.6, nd: [0, 28] }), par3('a', [4, 4], 'P'), par3('b', [-3, 2.25]), par3('c', [2, 1]),
  { t: 'tx', k: 'a', r: true, p: [2.2, 2.65], s: '5', szin: 'green', d: [-12, -22] }, { t: 'tx', k: 'a', r: true, p: [4, 2.2], s: '5', szin: 'amber', d: [22, 0] }, { t: 'tx', k: 'a', r: true, p: [4, -1], s: 'Q', d: [0, 28] },
  pontN([0, 1], 'F', 'b', { szin: 'green' })]);
// 4. a parabola részei: x² = 8y arányaival, számok nélkül
const F4 = koord({ x: [-6, 6], y: [-3, 6], W: 620, szamok: false }, [
  parab(0, 0, 8), vez(-2, { nx: -5, nd: [0, 28] }), tav([0, 0], [0, 2], 'p/2', { k: 'f', masik: true }), tav([0, -2], [0, 0], 'p/2', { k: 'd', szin: 'amber', masik: true }),
  { t: 'tx', k: 't', r: true, p: [0, 5], s: 'tengely', szin: 'szurke', d: [66, 0], m: 32 }, pontN([0, 2], 'F', 'b', { szin: 'green' }), pontN([0, 0], 'T', 'fb', { dd: 38 })]);
// 5. az egyenlet levezetése
const F5 = koord({ x: [-6, 6], y: [-3, 6], W: 620, szamok: false }, [
  parab(0, 0, 8, { k: 'g' }), vez(-2, { nx: -5, nd: [0, 28] }), tav([0, 2], [5, 3.125], 'PF', { k: 'p', nd: [-70, 18] }), tav([5, 3.125], [5, -2], 'PQ', { k: 'p', szin: 'amber', masik: true, nd: [6, 20] }),
  { t: 'derek', k: 'p', r: true, c: [5, -2], a: [5, 0], b: [0, -2], m: 20 }, { t: 'tx', k: 'p', r: true, p: [5, 3.125], s: 'P(x; y)', d: [-66, -30], m: 34 },
  { t: 'tx', k: 'p', r: true, p: [5, -2], s: 'Q', d: [0, 28], m: 36 }, pontN([5, 3.125], '', 'f', { k: 'p' }), pontN([0, 2], '', 'b', { szin: 'green' }), { t: 'tx', p: [0, 2], s: 'F(0; p/2)', szin: 'green', d: [-76, 0], m: 32 }]);
// 6. x² = 12y és x² = −8y
const F6 = koord({ x: [-6, 6], y: [-5, 5], W: 600, kihagyY: [3, 2, -2, -3, 1, -1] }, [
  parab(0, 0, 12), pont([0, 3], 'F', 'j', { k: 'a', szin: 'purple' }), vez(-3, { k: 'a', nev: 'y = −3', nx: -2.6, nd: [0, 26], szin: 'purple', w: 4 }),
  parab(0, 0, -8, { k: 'b', szin: 'green' }), pont([0, -2], 'F', 'b', { k: 'c', szin: 'green', d: 'j' }), vez(2, { k: 'c', nev: 'y = 2', nx: -2.6, nd: [0, -26], szin: 'green', w: 4 })]);
// 7. a fejtörő: antenna, x² = 180y
const F7 = koord({ x: [-70, 70], y: [-10, 60], lepes: 10, szam: 20, W: 740, kihagyY: [20, 40] }, [
  parab(0, 0, 180, { tol: -60, ig: 60, w: 9 }), { t: 'szak', k: 'm', r: true, a: [-60, 20], b: [60, 20], szin: 'szurke', szagg: '12 9', w: 4 }, tav([60, 0], [60, 20], '20', { k: 'm', szin: 'amber', masik: true, nd: [4, 0] }),
  pont([60, 20], '', 'f', { k: 'm', szin: 'blue' }), tav([0, 0], [0, 45], '45', { k: 'f', szin: 'green', masik: true, nd: [4, -24] }), pontN([0, 45], 'F', 'b', { k: 'f', szin: 'green' })]);
// 8. (x + 3)² = −6(y − 2)
const F8 = koord({ x: [-9, 3], y: [-4, 5], W: 600, kihagyX: [-3] }, [
  tengely(-3, -4, 5, { k: 't' }), parab(-3, 2, -6), pontN([-3, 2], 'T', 'fj', { k: 't' }), pontN([-3, 0.5], 'F', 'j', { k: 'f', szin: 'green' }), vez(3.5, { k: 'f', nev: 'y = 3,5', nx: -7.4, nd: [0, -26] })]);
// 9. y = x²/4 − x + 2
const F9 = koord({ x: [-3, 7], y: [-1, 7], W: 600, kihagyX: [2] }, [
  vez(0, { k: 'f', nev: 'd', nx: 6.4, nd: [0, -26], w: 7 }), parab(2, 1, 4), pont([2, 1], 'T', 'l', { k: 't' }), pont([2, 2], 'F', 'f', { k: 'f', szin: 'green' })]);
// 10. F(3; 1), d: y = 5
const F10 = koord({ x: [-3, 9], y: [-2, 6], W: 600, kihagyX: [3], kihagyY: [1, 5] }, [
  vez(5, { nev: 'd: y = 5', nx: 7.5, nd: [0, 28] }), pont([3, 1], 'F', 'l', { szin: 'green' }), tav([3, 1], [3, 5], 'p = 4', { k: 't', szin: 'amber', masik: true, nd: [4, -26] }), pont([3, 3], 'T', 150, { k: 't' }),
  parab(3, 3, -8, { k: 'g' }), pont([7, 1], 'P', 'b', { k: 'p' })]);
// 11. y = x² − 4x + 5 és egyenesek
const F11 = koord({ x: [-1, 6], y: [-4, 7], W: 440, kihagyX: [1, 2] }, [
  parab(2, 1, 1), { t: 'egyenes', k: 's', r: true, m: 2, b0: -1, nev: '', szin: 'green' }, { t: 'egyenes', k: 'e', r: true, m: 2, b0: -4, szin: 'red' }, pont([3, 2], '', 'j', { k: 'e', szin: 'red' }),
  { t: 'egyenes', k: 'k', r: true, m: 2, b0: -7, szin: 'blue' }, { t: 'egyenes', k: 'v', r: true, n: [1, 0, 1], szin: 'amber', w: 6 }, pontN([1, 2], '', 'j', { k: 'v', szin: 'amber' })]);
// 12. érintő: x² = 8y, P0(4; 2)
const F12 = koord({ x: [-5, 7], y: [-3, 6], W: 520, kihagyX: [4], kihagyY: [2, -2] }, [
  parab(0, 0, 8), { t: 'egyenes', k: 'e', r: true, m: 1, b0: -2, nev: 'y = x − 2', nx: 2, nd: [92, 50] }, { t: 'szak', k: 'v', r: true, a: [0, 2], b: [4, 2], szin: 'szurke', szagg: '10 8', w: 4 },
  tav([0, 0], [0, 2], '2', { k: 'v', szin: 'amber' }), tav([0, -2], [0, 0], '2', { k: 'v', szin: 'amber' }), pont([4, 2], 'P₀', 'lj', { d: 335 })]);
// 13. fókuszálás: x² = 4y, P(4; 4), Q(4; −1), érintő: y = 2x − 4
const F13 = koord({ x: [-5, 7], y: [-2, 8], W: 580, szamok: false }, [
  szogR('a', [4, 4], [0, 1], [1, -2], { r: 90 }), szogR('a', [4, 4], [1, -2], [4, -1], { r: 90 }), szogR('b', [4, 4], [6, 8], [4, 8], { r: 90 }),
  parab(0, 0, 4), vez(-1, { nx: -4.4, nd: [0, 26] }), tav([0, 1], [4, 4], '', {}), tav([4, 4], [4, -1], '', { szin: 'amber' }), { t: 'szak', k: 'a', r: true, a: [0, 1], b: [4, -1], szin: 'szurke', szagg: '10 8', w: 4 },
  { t: 'egyenes', k: 'a', r: true, m: 2, b0: -4, nev: 'e', nx: 5.8, nd: [26, 6] }, { t: 'nyil', k: 'b', r: true, a: [4, 8], b: [4, 4.2], szin: 'blue', w: 7 }, { t: 'nyil', k: 'b', r: true, a: [4, 4], b: [0.2, 1.15], szin: 'blue', w: 7 },
  pontN([4, 4], 'P', 'j', { d: 350, dd: 40 }), pontN([0, 1], 'F', 'b', { szin: 'green' }), pontN([4, -1], 'Q', 'l', { dd: 28 })]);
// 14. x² = 2y és x² + (y − 2)² = 4
const F14 = koord({ x: [-5, 5], y: [-1, 7], W: 600, kihagyX: [-1], kihagyY: [2, 4] }, [
  parab(0, 0, 2), korL([0, 2], 2), pontN([0, 2], '', 'b', { szin: 'blue', pr: 5 }), pont([0, 0], 'O', 'lb', { k: 'm', szin: 'red', d: 218, m: 28 }), pont([-2, 2], 'A', 'b', { k: 'm', szin: 'red' }), pont([2, 2], 'B', 'j', { k: 'm', szin: 'red' })]);
// 16. T(3; −2), A(7; 2);  x² = 4y és y = −x − 1
const F16 = koord({ x: [-2, 8], y: [-4, 6], W: 520, kihagyX: [3] }, [
  parab(3, -2, 4, { k: 'g' }), pontN([3, -1], 'F', 'j', { k: 'f', szin: 'green' }), vez(-3, { k: 'f', nev: 'y = −3', nx: 6.8, nd: [0, 26] }), pont([3, -2], 'T', 'l'), pont([7, 2], 'A', 'b')]);

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban
const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

// levezetéssor rögzített (px) szélességű bal oldallal: a hosszú bal oldal is elfér, és az egyenlőségjelek egymás alatt maradnak
const szl = (w) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;text-align:right;white-space:nowrap">${b}</span>`, j, muv, o);

module.exports = {
  id: 'erettsegi_13_5_emelt_parabola',
  course: 'Érettségi · Emelt szint · 13. Vektorok és koordinátageometria',
  lesson: 'A parabola',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. A parabolát függvényként már jól ismered. Ma kiderül, mit tud a geometriában!',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy parabolaantenna átmérője 120 centi, a mélysége középen 20 centi. A vevőfejet egy kar tartja a tál előtt.',
      show: [{ t: 'emoji', e: '📡', at: 0.1 }, { t: 'iras', text: 'átmérő: 120 cm', at: 0.35 }, { t: 'iras', text: 'mélység: 20 cm', at: 0.6 }] },
    { say: 'Milyen messze legyen a vevőfej a tál közepétől, hogy a legjobb legyen a vétel? Tippelj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'A témák: fókusz és vezéregyenes, a parabola egyenlete, az érintő, végül parabola és kör.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Fókusz és vezéregyenes', szo: 'fókusz' }, { html: 'A parabola egyenlete', szo: 'egyenlete' },
        { html: 'Az érintő', szo: 'érintő' }, { html: 'Parabola és kör', szo: 'kör' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 13.5', title: 'A parabola', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'A parabola fókusza és paramétere csak emelt szinten tananyag. Az elmúlt évek 13 emelt feladatsorából kettőben kérdezték.',
        show: kiemelt('purple', 'Csak emelt szinten', 'A 2020–2026-os 13 emelt szintű feladatsorból 2-ben volt ilyen kérdés, összesen 15 pontért.') },
      { say: '2025 májusában a tengelypontból és egy másik pontból kellett a paraméter.', show: sor('blue', '1', '2025. május: a paraméter a tengelypontból és egy pontból') },
      { say: '2022 májusában a fókusz kellett, és egy érintő, amely a kört és a parabolát is érinti.', show: sor('purple', '2', '2022. május: fókusz, kör és parabola közös érintője') },
      { say: 'A szóbelin pedig a definíciót és az egyenlet levezetését is kérhetik.', show: sor('green', '3', 'szóbeli: definíció, az egyenlet <b>levezetése</b>') },
      { say: 'Amire építünk: a teljes négyzet, a kör egyenlete és a derivált. Ezeket már ismered.', show: jegyzet('Építünk erre: teljes négyzet (6.3) · kör egyenlete (13.4) · érintő deriválással (10.2)') },
    ] },
    // 3
    { kicker: 'A parabola mint ponthalmaz', title: 'Egy pont és egy egyenes között félúton', steps: [
      { say: 'Adott egy F pont és egy d egyenes, amely nem megy át az F-en. Olyan pontokat keresünk, amelyek mindkettőtől egyenlő távolságra vannak.',
        show: [GR('h', F3, 'az F(0; 1) pont és az y = −1 egyenletű d egyenes', 620), sor('blue', '1', 'adott:   az F pont   és   a d egyenes')] },
      { say: 'Ez a P jó: az F-től 5 egységre van, és az egyenestől is 5 egységre. Az egyenestől mért távolság mindig merőleges, a talppont a Q.',
        show: [cs('h', { mutat: ['a'] }), sor('green', '2', `PF = √(${N('4')} + ${N('3')}) = 5\nPQ = 4 + 1 = 5`)] },
      { say: 'Itt van még egy, és még egy. A két távolság pontonként más, de egymással mindig egyenlő.', show: [cs('h', { mutat: ['b', 'c'] }), sor('amber', '3', 'P mozog,   de   <b>PF = PQ</b>   marad')] },
      { say: 'Ha az összes ilyen pontot megrajzolod, parabolát kapsz.', show: cs('h', { mutat: ['g'] }) },
      { say: 'Ez a definíció: a parabola azoknak a pontoknak a halmaza a síkban, amelyek egy adott ponttól és egy adott egyenestől egyenlő távolságra vannak.',
        show: telj(kiemelt('purple', 'A parabola definíciója', 'A sík azon P pontjainak halmaza, amelyek az F ponttól és a d egyenestől <b>egyenlő távolságra</b> vannak (F nincs rajta d-n).')) },
    ] },
    // 4
    { kicker: 'A parabola részei', title: 'Fókusz, vezéregyenes, tengelypont, paraméter', steps: [
      { say: 'Az F pont neve fókusz, a d egyenes a vezéregyenes.', show: [GR('r', F4, 'parabola az F fókusszal és a d vezéregyenessel', 620), sor('green', 'F', 'fókuszpont')], },
      { say: 'A kettő távolsága a paraméter, a jele p. Ez távolság, tehát mindig pozitív.', show: sor('red', 'p', 'paraméter: az F és a d távolsága,   p &gt; 0') },
      { say: 'A fókuszon át a vezéregyenesre merőleges a tengely, a parabola szimmetriatengelye.', show: [cs('r', { mutat: ['t'] }), sor('blue', 't', 'tengely: átmegy F-en, merőleges d-re')] },
      { say: 'A tengelypont, a T, éppen félúton van. A fókusztól p fele, a vezéregyenestől is p fele a távolsága.', show: [cs('r', { mutat: ['f', 'd'] }), sor('purple', 'T', `tengelypont:   TF = ${P2}`)] },
      { say: 'A leggyakoribb hiba: a tengelypont és a fókusz távolságát p-nek veszik. Az csak a p fele! A teljes p a fókusz és a vezéregyenes között van.',
        show: telj(jegyzet(`Fókusz – vezéregyenes: <b>p</b>.     Tengelypont – fókusz: csak a <b>fele</b>!`)) },
    ] },
    // 5
    { kicker: 'Levezetés', title: 'Honnan jön a parabola egyenlete?', steps: [
      { say: 'Legyen a tengelypont az origó, a tengely az y tengely, és a fókusz legyen fölül. Ekkor F nulla; p per 2, a vezéregyenes y egyenlő mínusz p per 2.',
        show: [GR('l', F5, 'az F(0; p/2) fókusz és a vezéregyenes', 620), sor('blue', '1', `F: ${E(`(0; ${P2})`)},     d: y = −${P2}`)] },
      { say: 'Legyen P x; y a parabola egy pontja. A PF a két pont távolsága.', show: [cs('l', { mutat: ['p'] }), sor('green', '2', `PF = ${E(`√(${N('x')} + ${N(`(y − ${P2})`)})`)}`)] },
      { say: 'A PQ pedig a P és a vezéregyenes távolsága: y plusz p per 2 abszolút értéke.', show: sor('green', '3', `PQ = ${E(`|y + ${P2}|`)}`) },
      { say: 'A definíció szerint ez a kettő egyenlő. Ebből lesz az egyenlet!', show: [cs('l', { mutat: ['g'] }), telj(eredmeny('PF = PQ'))] },
    ] },
    // 6
    { kicker: 'Levezetés', title: 'Az egyenlet rendezése', steps: [
      { say: 'A PF és a PQ egyenlő. Egyik oldal sem negatív, ezért szabad négyzetre emelni, és ez ekvivalens lépés.',
        show: [lev(bh(E(`√(${N('x')} + ${N(`(y − ${P2})`)})`)), E(`|y + ${P2}|`), '( )²'), lev(bh(E(`${N('x')} + ${N(`(y − ${P2})`)}`)), E(N(`(y + ${P2})`)), 'zárójelbontás')] },
      { say: 'Felbontom a zárójeleket. Az y négyzet és a p négyzet per 4 mindkét oldalon ott van, kivonom őket, és kiesnek.',
        show: lev(bh(E(`${N('x')} + ${N('y')} − py + ${tort(N('p'), 4)}`)), E(`${N('y')} + py + ${tort(N('p'), 4)}`), E(`− ${N('y')},  − ${tort(N('p'), 4)}`)) },
      { say: 'Marad x négyzet mínusz py egyenlő py. Hozzáadok py-t.', show: lev(E(`${N('x')} − py`), 'py', '+ py') },
      { say: 'Tehát x négyzet egyenlő 2py. Ez a parabola tengelyponti egyenlete.', show: [lev(N('x'), '2py'), valasz(`${E(`<b>${N('x')} = 2py</b>`)}      vagyis      y = ${tort(1, '2p')}${N('x')}`)] },
    ] },
    // 7
    { kicker: 'Origó tengelypont', title: 'Felfelé és lefelé nyíló parabola', steps: [
      { say: 'Példa: x négyzet egyenlő 12y. A 12 a 2p, tehát p egyenlő 6, a fele 3.', show: [GR('k', F6, 'az x² = 12y parabola', 600), sor('purple', '1', `${E(`${N('x')} = 12y`)}:   2p = 12,   p = 6,   ${P2} = 3`)] },
      { say: 'A fókusz a 0; 3 pont, a vezéregyenes y egyenlő mínusz 3.', show: [cs('k', { mutat: ['a'] }), sor('purple', '2', `${pt('F', 0, 3)},     d: ${E('y = −3')}`)] },
      { say: 'Ha mínusz jel van, a parabola lefelé nyílik. x négyzet egyenlő mínusz 8y: 2p egyenlő 8, p egyenlő 4. A paraméter itt is pozitív!',
        show: [cs('k', { mutat: ['b'] }), sor('green', '3', `${E(`${N('x')} = −8y`)}:   2p = 8,   p = 4,   ${P2} = 2`)] },
      { say: 'Lefelé nyíló parabolánál a fókusz alul van, a 0; mínusz 2 pontban, a vezéregyenes pedig fölül, y egyenlő 2.', show: [cs('k', { mutat: ['c'] }), sor('green', '4', `${pt('F', 0, -2)},     d: ${E('y = 2')}`)] },
      { say: 'Megjegyezni így érdemes: a fókusz mindig a parabola belsejében van, a vezéregyenes a háta mögött.', show: telj(eredmeny('F: belül,   vezéregyenes: a parabola háta mögött')) },
      { say: 'Ha x és y szerepet cserél, fekvő parabolát kapsz: y négyzet egyenlő 2px. Ennek az x tengely a tengelye.', show: telj(jegyzet(`Fekvő parabola: ${E(`${N('y')} = 2px`)}, a tengelye az x tengely. (Ez nem függvény grafikonja!)`)) },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a parabolaantenna', steps: [
      { say: 'És itt a videó eleji kérdés! Vágd ketté gondolatban a tálat, és tedd a legmélyebb pontját az origóba! Az egység legyen 1 centi.',
        show: [GR('a', F7, 'az antenna keresztmetszete, a legmélyebb pontja az origó', 700), sor('blue', '1', E(`${N('x')} = 2py`))] },
      { say: 'Az átmérő 120, tehát a perem 60-ra van a tengelytől, és 20 magasan. A 60; 20 pont rajta van a parabolán.', show: [cs('a', { mutat: ['m'] }), sor('amber', '2', `a perem: ${kk(60, 20)}`)] },
      { say: 'Írd be: 60 négyzet egyenlő 2p-szer 20. Vagyis 3600 egyenlő 40p. Osztok 40-nel: p egyenlő 90.', show: [lev(N('60'), '2p · 20'), lev('3600', '40p', ': 40'), lev('90', 'p')] },
      { say: 'A vevőfej a fókuszba kerül. A tengelyponttól a p fele, vagyis 45 centi a távolsága.', show: [cs('a', { mutat: ['f'] }), valasz(`TF = ${P2} = <b>45 cm</b>`)] },
      { say: 'Ellenőrzés a definícióval: a perem a fókusztól gyök 60 négyzet plusz 25 négyzet, az 65. A vezéregyenestől 20 plusz 45, az is 65.', show: telj(ELL(`${E(`√(${N('60')} + ${N('25')}) = 65`)}     és     20 + 45 = 65 ✓`)) },
      { say: 'A tipikus hiba: a perem első koordinátája nem 120, hanem a fele! Hogy miért pont a fókusz a jó hely, azt az érintőnél megmutatom.', show: telj(jegyzet('Átmérőből sugarat: 60, nem 120!     Miért a fókusz? Az érintőnél kiderül.')) },
    ] },
    // 9
    { kicker: 'Eltolt parabola', title: 'Ha a tengelypont nem az origó', steps: [
      { say: 'Told el a parabolát úgy, hogy a tengelypontja u; v legyen! Az egyenletben x helyére x mínusz u, y helyére y mínusz v kerül, ugyanúgy, mint a körnél.',
        show: [GR('e', F8, 'lefelé nyíló parabola', 600), kiemelt('purple', 'Eltolt parabola', `${E(`${N('(x − u)')} = ±2p(y − v)`)}<br>tengelypont: ${kk('u', 'v')}`)] },
      { say: 'Olvassuk le: x plusz 3 a négyzeten egyenlő mínusz 6-szor y mínusz 2. A tengelypont mínusz 3; 2, ellenkező előjellel, mint a kör középpontjánál.',
        show: [cs('e', { mutat: ['t'] }), sor('blue', '1', `${PE(-3, 2, -6)}\n⟶   ${pt('T', -3, 2)}`)] },
      { say: '2p egyenlő 6, p egyenlő 3, a fele 1,5. A mínusz jel miatt lefelé nyílik.', show: sor('purple', '2', `p = 3,   ${P2} = 1,5,   lefelé nyílik`) },
      { say: 'A fókusz tehát 1,5-del a tengelypont alatt van: mínusz 3; 0,5. A vezéregyenes 1,5-del fölötte: y egyenlő 3,5.', show: [cs('e', { mutat: ['f'] }), valasz(`${pt('F', -3, 0.5)},   d: ${E('y = 3,5')}`)] },
      { say: 'A sorrend mindig ez: tengelypont, p fele, irány. Csak utána jöhet a fókusz és a vezéregyenes.', show: telj(eredmeny('tengelypont  ⟶  p fele  ⟶  fel vagy le  ⟶  fókusz, vezéregyenes')) },
    ] },
    // 10
    { kicker: 'Általános alak', title: 'Másodfokú függvényből fókusz', steps: [
      { say: 'Az érettségin sokszor függvényként kapod. Hol van az y egyenlő egynegyed x négyzet mínusz x plusz 2 parabola fókusza? Alakítsuk teljes négyzetté! Első lépésként szorzok 4-gyel.',
        show: [GR('q', F9, 'az y = ¼x² − x + 2 parabola', 580), lev('y', E(`${tort(1, 4)}${N('x')} − x + 2`), '· 4')] },
      { say: '4y egyenlő x négyzet mínusz 4x plusz 8. A jobb oldal x mínusz 2 a négyzeten, plusz 4.', show: [lev('4y', E(`${N('x')} − 4x + 8`), 'teljes négyzet'), lev('4y', E(`${N('(x − 2)')} + 4`), '− 4')] },
      { say: 'Kivonok 4-et, és a bal oldalon kiemelek 4-et: 4-szer y mínusz 1 egyenlő x mínusz 2 a négyzeten.', show: [lev('4y − 4', N('(x − 2)'), 'kiemelés'), cs('q', { mutat: ['t'] }), lev('4(y − 1)', N('(x − 2)'))] },
      { say: 'A tengelypont 2; 1. 2p egyenlő 4, a p fele 1. A fókusz 2; 2, a vezéregyenes pedig maga az x tengely.', show: [cs('q', { mutat: ['f'] }), valasz(`${pt('F', 2, 2)},   d: ${E('y = 0')}`)] },
      { say: 'A paraméter csak az x négyzet együtthatójától függ. Ha a az együttható, akkor p egyenlő 1 per kétszer a abszolút értéke. Itt 1 per egyketted, az 2. Vagyis minél nagyobb az együttható abszolút értéke, annál keskenyebb a parabola, és annál kisebb a p.',
        show: telj(kiemelt('purple', 'Paraméter a főegyütthatóból', `|a| = ${tort(1, '2p')}   ⟶   p = ${tort(1, '2|a|')}      (a példában: a = ${tort(1, 4)}, p = 2)`)) },
    ] },
    // 11
    { kicker: 'Egyenlet felírása', title: 'Fókuszból és vezéregyenesből egyenlet', steps: [
      { say: 'Most fordítva! A fókusz 3; 1, a vezéregyenes y egyenlő 5. Mi a parabola egyenlete? Először mindig vázlat!', show: [GR('v', F10, 'az F(3; 1) pont és az y = 5 egyenes', 600), sor('blue', '❓', `${pt('F', 3, 1)},   d: ${E('y = 5')}`)] },
      { say: 'A távolságuk 4, tehát p egyenlő 4. A tengelypont félúton van: 3; 3.', show: [cs('v', { mutat: ['t'] }), sor('amber', '1', `p = 5 − 1 = 4,   ${pt('T', 3, 3)}`)] },
      { say: 'A fókusz a tengelypont alatt van, tehát a parabola lefelé nyílik: mínusz jel kell.', show: sor('purple', '2', 'F a T alatt   ⟶   lefelé nyílik   ⟶   −2p = −8') },
      { say: 'Az egyenlet: x mínusz 3 a négyzeten egyenlő mínusz 8-szor y mínusz 3.', show: [cs('v', { mutat: ['g'] }), valasz(PE(3, 3, -8))] },
      { say: 'Ellenőrzés egy ponttal: x egyenlő 7-nél 16 egyenlő mínusz 8-szor y mínusz 3, ebből y egyenlő 1. A 7; 1 pont a fókusztól 4, a vezéregyenestől is 4 egységre van.',
        show: [cs('v', { mutat: ['p'] }), telj(ELL(`${pt('P', 7, 1)}:   PF = 7 − 3 = 4,   a d-től 5 − 1 = 4 ✓`))] },
      { say: 'Ha nem jut eszedbe a képlet, a definíció mindig működik: írd fel a két távolságot, és emelj négyzetre!', show: telj(jegyzet('Vészkijárat: PF = a d-től mért távolság, négyzetre emelve')) },
    ] },
    // 12
    { kicker: 'Parabola és egyenes', title: 'Mikor érinti az egyenes a parabolát?', steps: [
      { say: 'Mely k-ra érinti az y egyenlő 2x plusz k egyenes az y egyenlő x négyzet mínusz 4x plusz 5 parabolát? A k az egyenest párhuzamosan tologatja.',
        show: [GR('d', F11, 'az y = x² − 4x + 5 parabola', 440), sor('blue', '❓', `${E(`y = ${N('x')} − 4x + 5`)},     ${E('y = 2x + k')}`)] },
      { say: 'Tedd egyenlővé a kettőt! Kivonok 2x-et és k-t: x négyzet mínusz 6x plusz 5 mínusz k egyenlő 0.',
        show: [lev(E(`${N('x')} − 4x + 5`), '2x + k', '− 2x,  − k'), lev(E(`${N('x')} − 6x + 5 − k`), '0')] },
      { say: 'A diszkrimináns 36 mínusz 4-szer 5 mínusz k. Érintőnél egy közös pont van, tehát ez nulla. Felbontva 16 plusz 4k egyenlő 0.',
        show: [lev(E('36 − 4(5 − k)'), '0', 'D = 0', { uj: true, tone: 'purple' }), lev('16 + 4k', '0', '− 16', { tone: 'purple' })] },
      { say: 'Kivonok 16-ot: 4k egyenlő mínusz 16. Osztok 4-gyel: k egyenlő mínusz 4.', show: [lev('4k', '−16', ': 4', { tone: 'purple' }), cs('d', { mutat: ['e'] }), lev('k', '−4', null, { tone: 'purple' })] },
      { say: 'Ha k nagyobb mínusz 4-nél, a diszkrimináns pozitív, és két metszéspont van. Ha kisebb, akkor nincs közös pont.',
        show: [cs('d', { mutat: ['s', 'k'] }), sor('green', '•', 'k &gt; −4:  2 közös pont;     k &lt; −4:  nincs')] },
    ] },
    // 13
    { kicker: 'Parabola és egyenes', title: 'Egy közös pont: mindig érintő?', steps: [
      { say: 'Hol az érintési pont? Beírom a k egyenlő mínusz 4-et: x négyzet mínusz 6x plusz 9 egyenlő 0. Ez x mínusz 3 a négyzeten egyenlő 0.',
        show: [GR('d', F11, 'az y = x² − 4x + 5 parabola és a k = −4-hez tartozó érintő', 440), cs('d', { mutat: ['e'] }), lev(E(`${N('x')} − 6x + 9`), '0', 'teljes négyzet'), lev(N('(x − 3)'), '0', '√')] },
      { say: 'Tehát x egyenlő 3, az y pedig 2-szer 3 mínusz 4, az 2.', show: [lev('x', '3', 'y = 2 · 3 − 4 = 2'), valasz(`k = <b>−4</b>,   érintési pont: ${kk(3, 2)}`)] },
      { say: 'És most a csapda! Az x egyenlő 1 függőleges egyenesnek is egyetlen közös pontja van a parabolával, mégsem érintő: átvágja a görbét.',
        show: [cs('d', { mutat: ['v'] }), sor('amber', '⚠', `x = 1:   egy közös pont, de <b>metszi</b>!`)] },
      { say: 'Ezért az indokláshoz két dolog kell: egyetlen közös pont van, és az egyenes nem párhuzamos a parabola tengelyével.',
        show: telj(jegyzet('Érintő: egy közös pont <b>és</b> az egyenes nem párhuzamos a tengellyel.')) },
    ] },
    // 14
    { kicker: 'Az érintő', title: 'Érintő a parabola egy pontjában: derivált', steps: [
      { say: 'Írjuk fel az x négyzet egyenlő 8y parabola érintőjét a 4; 2 pontban! Rajta van: 16 egyenlő 16. Két módszer is van.',
        show: [GR('t', F12, 'az x² = 8y parabola és a P₀(4; 2) pont', 520), sor('blue', '❓', `${E(`${N('x')} = 8y`)},     ${pt('P₀', 4, 2)}`)] },
      { say: 'Az első a derivált. y egyenlő egynyolcad x négyzet, a deriváltja x per 4. A 4 helyen ez 1, ennyi a meredekség.', show: sor('purple', '1', `y = ${tort(1, 8)}${N('x')},   y′ = ${tort('x', 4)}   ⟶   m = 1`) },
      { say: 'Az érintő: y mínusz 2 egyenlő 1-szer x mínusz 4. Hozzáadok 2-t: y egyenlő x mínusz 2.', show: [lev('y − 2', '1 · (x − 4)', '+ 2'), cs('t', { mutat: ['e'] }), lev('y', 'x − 2'), valasz(E('<b>y = x − 2</b>'))] },
      { say: 'Van egy gyors ellenőrzés is: ha a tengelypont az origó, az érintő ugyanannyival az origó alatt metszi az y tengelyt, amennyivel a pont fölötte van. Itt 2 és mínusz 2.',
        show: [cs('t', { mutat: ['v'] }), telj(ELL('a pont magassága 2,   az érintő az y tengelyt −2-nél metszi ✓'))] },
    ] },
    // 15
    { kicker: 'Az érintő', title: 'Ugyanaz az érintő diszkriminánssal', steps: [
      { say: 'A második módszer a diszkrimináns, derivált nélkül. A ponton átmenő egyenes y egyenlő m-szer x mínusz 4, plusz 2.',
        show: [GR('t', F12, 'az x² = 8y parabola és a P₀(4; 2) pont', 500), sor('blue', '2', E('y = m(x − 4) + 2'))] },
      { say: 'Beírom az y helyére a parabola egyenletébe, és felbontom a zárójeleket: x négyzet egyenlő 8mx mínusz 32m plusz 16.',
        show: [szl(420)(N('x'), jh(E('8 · (m(x − 4) + 2)'))), szl(420)(N('x'), jh(E('8mx − 32m + 16')))] },
      { say: 'Mindent a bal oldalra viszek: x négyzet mínusz 8mx plusz 32m mínusz 16 egyenlő 0.', show: szl(420)(E(`${N('x')} − 8mx + 32m − 16`), '0') },
      { say: 'A diszkrimináns legyen nulla: 8m a négyzeten, mínusz 4-szer 32m mínusz 16 egyenlő 0. Felbontva 64m négyzet mínusz 128m plusz 64 egyenlő 0.',
        show: [szl(420)(E(`${N('(8m)')} − 4(32m − 16)`), '0', 'D = 0', { uj: true, tone: 'purple' }), szl(420)(E(`64${N('m')} − 128m + 64`), '0', ': 64', { tone: 'purple' })] },
      { say: 'Osztok 64-gyel, és teljes négyzetet kapok: m mínusz 1 a négyzeten egyenlő 0. Ez csak m egyenlő 1-nél igaz. Ugyanaz jött ki!',
        show: [szl(420)(N('(m − 1)'), '0', '√', { tone: 'purple' }), cs('t', { mutat: ['e'] }), szl(420)('m', '1', null, { tone: 'purple' })] },
    ] },
    // 16
    { kicker: 'Az érintő', title: 'Miért a fókuszban gyűlnek össze a hullámok?', steps: [
      { say: 'Most visszatérünk az antennához. Legyen P a parabola egy pontja. A definíció szerint PF egyenlő PQ, tehát a PFQ háromszög egyenlő szárú.',
        show: [GR('f', F13, 'parabola az F fókusszal, egy P ponttal és a vezéregyenesen lévő Q talpponttal', 580), sor('blue', '1', 'PF = PQ   ⟶   PFQ egyenlő szárú')] },
      { say: 'Legyen e az FQ szakasz felezőmerőlegese. Átmegy a P-n, és felezi a P-nél lévő szöget.', show: [cs('f', { mutat: ['a'] }), sor('purple', '2', 'e: az FQ felezőmerőlegese   ⟶   felezi a P-nél lévő szöget')] },
      { say: 'Ez az e a P-beli érintő! Az e bármely más R pontja ugyanis az F-től és a Q-tól egyenlő távol van, a vezéregyeneshez viszont közelebb. Ezért R nem lehet a parabolán.',
        show: sor('red', '3', 'más R az e-n:   RF = RQ &gt; az R és a d távolsága\n⟶   e-n csak P van a parabolán: <b>e érintő</b>') },
      { say: 'Jön egy hullám a tengellyel párhuzamosan. A csúcsszög miatt ugyanakkora szöget zár be az érintővel, mint a PF. Tehát pontosan az F felé verődik vissza!',
        show: [cs('f', { mutat: ['b'] }), sor('amber', '4', 'beesési szög = visszaverődési szög')] },
      { say: 'Ez minden P pontra igaz. Ezért gyűlik össze a jel a fókuszban, és ezért oda kell tenni a vevőfejet. Visszafelé ugyanígy működik a fényszóró.',
        show: telj(eredmeny('A tengellyel párhuzamos sugarak mind az F-ben találkoznak 📡')) },
    ] },
    // 17
    { kicker: 'Parabola és kör', title: 'Parabola és kör közös pontjai', steps: [
      { say: 'Hol metszi egymást az x négyzet egyenlő 2y parabola és az x négyzet plusz y mínusz 2 a négyzeten egyenlő 4 kör?',
        show: [GR('m', F14, 'az x² = 2y parabola és a (0; 2) középpontú, 2 sugarú kör', 560), sor('blue', '❓', `${E(`${N('x')} = 2y`)},     ${E(`${N('x')} + ${N('(y − 2)')} = 4`)}`)] },
      { say: 'Mindkettőben ott az x négyzet, ezért nem y-t, hanem x négyzetet helyettesítünk: 2y plusz y mínusz 2 a négyzeten egyenlő 4. Felbontva és összevonva y négyzet mínusz 2y plusz 4 egyenlő 4.',
        show: [lev(E(`2y + ${N('(y − 2)')}`), '4', 'zárójelbontás'), lev(E(`${N('y')} − 2y + 4`), '4', '− 4')] },
      { say: 'Kivonok 4-et, és kiemelek y-t: y-szor y mínusz 2 egyenlő 0. Tehát y egyenlő 0 vagy 2.',
        show: [lev(E(`${N('y')} − 2y`), '0', 'kiemelés'), lev(E('y · (y − 2)'), '0', 'y = 0  vagy  y = 2')] },
      { say: 'A nullához x négyzet egyenlő 0, vagyis x egyenlő 0 tartozik. A kettőhöz x négyzet egyenlő 4, vagyis x plusz vagy mínusz 2.',
        show: [lev(N('x'), '2 · 0 = 0', 'x = 0', { uj: true, tone: 'purple' }), lev(N('x'), '2 · 2 = 4', 'x = ±2', { tone: 'purple' })] },
      { say: 'Három közös pont van: az origó, a mínusz 2; 2 és a 2; 2.', show: [cs('m', { mutat: ['m'] }), valasz(`${kk(0, 0)},   ${kk(-2, 2)},   ${kk(2, 2)}`)] },
    ] },
    // 18
    { kicker: 'Csapda', title: 'Szűrd meg az y-okat!', steps: [
      { say: 'A csapda: az x négyzet nem lehet negatív. Nézd meg például az x négyzet egyenlő 4y parabolát és a 0; 1 középpontú, 1 sugarú kört!',
        show: sor('blue', '❓', `${E(`${N('x')} = 4y`)},      ${E(`${N('x')} + ${N('(y − 1)')} = 1`)}`) },
      { say: 'Az x négyzet helyére 4y-t írok: 4y plusz y mínusz 1 a négyzeten egyenlő 1. Felbontva és összevonva y négyzet plusz 2y plusz 1 egyenlő 1.',
        show: [lev(E(`4y + ${N('(y − 1)')}`), '1', 'zárójelbontás'), lev(E(`${N('y')} + 2y + 1`), '1', '− 1')] },
      { say: 'Kivonok 1-et, és kiemelek y-t: y-szor y plusz 2 egyenlő 0. Tehát y egyenlő 0 vagy mínusz 2.',
        show: [lev(E(`${N('y')} + 2y`), '0', 'kiemelés'), lev(E('y · (y + 2)'), '0', 'y = 0  vagy  y = −2')] },
      { say: 'Csakhogy a mínusz 2-höz x négyzet egyenlő mínusz 8 tartozna. Ilyen x nincs, ezért egyetlen közös pont van, az origó.',
        show: [sor('red', '⚠', `y = −2:   ${E(`${N('x')} = 4 · (−2) = −8`)}   lehetetlen`), valasz(`egyetlen közös pont:   <b>${kk(0, 0)}</b>`)] },
      { say: 'Ezért minden y-t ellenőrizz: valóban tartozik-e hozzá x!', show: jegyzet(`Minden kapott y-nál: ${E(`${N('x')} ≥ 0`)} teljesül? Egy y-hoz 0, 1 vagy 2 pont tartozhat.`) },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az első: egy parabola tengelye párhuzamos az y tengellyel, a tengelypontja 3; mínusz 2, és átmegy a 7; 2 ponton. Add meg az egyenletét, a fókuszát és a vezéregyenesét! A második: melyik érintője párhuzamos az x négyzet egyenlő 4y parabolának az y egyenlő mínusz x plusz 3 egyenessel? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [{ t: 'feladat', n: 0, szint: 2, html: `a)  Egy parabola tengelye párhuzamos az y tengellyel, a tengelypontja ${pt('T', 3, -2)}, és átmegy az ${pt('A', 7, 2)} ponton. Add meg az egyenletét, a fókuszát és a vezéregyenesét!\nb)  Írd fel az ${E(`${N('x')} = 4y`)} parabolának azt az érintőjét, amely párhuzamos az ${E('y = −x + 3')} egyenessel!` }, SZUNET().show], pause: 5 },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Megoldás: a paraméter egy pontból', steps: [
      { say: 'a) Az egyenlet x mínusz 3 a négyzeten egyenlő 2p-szer y plusz 2. Írd be a 7; 2 pontot: 7 mínusz 3 a négyzeten egyenlő 2p-szer 2 plusz 2.',
        show: [GR('s', F16, 'a T(3; −2) tengelypont és az A(7; 2) pont', 520), sor('blue', 'a', E(`${N('(x − 3)')} = 2p(y + 2)`)), lev(N('(7 − 3)'), '2p · (2 + 2)', 'az A pont')] },
      { say: 'Vagyis 16 egyenlő 8p. Osztok 8-cal: p egyenlő 2.', show: [lev('16', '8p', ': 8'), lev('2', 'p')] },
      { say: 'Felfelé nyílik, a p fele 1. A fókusz 3; mínusz 1, a vezéregyenes y egyenlő mínusz 3.', show: [cs('s', { mutat: ['g', 'f'] }), valasz(`${PE(3, -2, 4)}\n${pt('F', 3, -1)},   d: ${E('y = −3')}`)] },
      { say: 'Ellenőrzés: az A a fókusztól 4-gyel jobbra, 3-mal feljebb van, a távolság 5. A vezéregyenestől 2 plusz 3, az is 5.', show: ELL(`AF = √(${N('4')} + ${N('3')}) = 5 = 2 + 3 ✓`) },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'Megoldás: az érintő diszkriminánssal', steps: [
      { say: 'b) A párhuzamos egyenesek: y egyenlő mínusz x plusz k.', show: sor('purple', 'b', E('y = −x + k')) },
      { say: 'Beírom az x négyzet egyenlő 4y egyenletbe, és felbontom a zárójelet: x négyzet egyenlő mínusz 4x plusz 4k. Hozzáadok 4x-et, és kivonok 4k-t: x négyzet plusz 4x mínusz 4k egyenlő 0.',
        show: [lev(N('x'), '4 · (−x + k)', 'zárójelbontás'), lev(N('x'), '−4x + 4k', '+ 4x,  − 4k'), lev(E(`${N('x')} + 4x − 4k`), '0')] },
      { say: 'A diszkrimináns 4 a négyzeten, mínusz 4-szer mínusz 4k. Ez legyen nulla: 16 plusz 16k egyenlő 0.',
        show: [lev(E(`${N('4')} − 4 · (−4k)`), '0', 'D = 0', { uj: true, tone: 'purple' }), lev('16 + 16k', '0', '− 16', { tone: 'purple' })] },
      { say: 'Kivonok 16-ot: 16k egyenlő mínusz 16. Osztok 16-tal: k egyenlő mínusz 1.', show: [lev('16k', '−16', ': 16', { tone: 'purple' }), lev('k', '−1', null, { tone: 'purple' })] },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'Megoldás: az érintési pont', steps: [
      { say: 'Az érintő tehát y egyenlő mínusz x mínusz 1. Hol érinti a parabolát? Beírom a k egyenlő mínusz 1-et a másodfokú egyenletbe: x négyzet plusz 4x plusz 4 egyenlő 0.',
        show: [sor('purple', 'b', E('y = −x − 1')), lev(E(`${N('x')} + 4x + 4`), '0', 'teljes négyzet')] },
      { say: 'Ez x plusz 2 a négyzeten egyenlő 0, tehát x egyenlő mínusz 2. Az y pedig 2 mínusz 1, az 1.',
        show: [lev(N('(x + 2)'), '0', '√'), lev('x', '−2'), lev('y', '−(−2) − 1 = 1', null, { uj: true })] },
      { say: 'Az érintő y egyenlő mínusz x mínusz 1, az érintési pont mínusz 2; 1.', show: valasz(`b)  <b>${E('y = −x − 1')}</b>,     érintési pont: ${kk(-2, 1)}`) },
      { say: 'Ellenőrzés a deriválttal: y egyenlő egynegyed x négyzet, a deriváltja x per 2. A mínusz 2 helyen ez mínusz 1, éppen a kért meredekség.', show: ELL(`y′ = ${tort('x', 2)},   y′(−2) = −1 ✓`) },
    ] },
    // 23
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A parabola pontjai a fókusztól és a vezéregyenestől egyenlő távolságra vannak. A p a fókusz és a vezéregyenes távolsága.', show: sor('blue', '1', `PF = a vezéregyenestől mért távolság;     p = F és d távolsága,   TF = ${P2}`) },
      { say: 'Az egyenlet: x mínusz u a négyzeten egyenlő plusz vagy mínusz 2p-szer y mínusz v. Függvényalakból teljes négyzettel jutsz ide.', show: sor('purple', '2', `${E(`${N('(x − u)')} = ±2p(y − v)`)},     p = ${tort(1, '2|a|')}`) },
      { say: 'Érintő: derivált, ha a pontot ismered, diszkrimináns, ha az irányt vagy egy külső pontot. És a függőleges egyenes nem érintő!', show: sor('red', '3', 'érintő:   derivált (adott pont)   vagy   D = 0 (adott irány, külső pont)') },
      { say: 'Kör és parabola: x négyzetet helyettesíts, és ellenőrizd, hogy nem negatív-e.', show: sor('green', '4', `kör és parabola: ${N('x')} helyére írj, majd ellenőrizd: ${E(`${N('x')} ≥ 0`)}`) },
      { say: 'A párvideóban két igazi érettségi feladat vár, és kiderül, hogyan lehet parabolát hajtogatni egy papírlapból. Ügyes voltál, szia!', show: eredmeny('Megvan a parabola! Irány a feladatok! 💪') },
    ] },
  ],
};
