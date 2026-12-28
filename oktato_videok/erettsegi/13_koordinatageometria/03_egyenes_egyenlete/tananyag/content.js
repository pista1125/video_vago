// Érettségi · 13. Vektorok és koordinátageometria · 13.3 Az egyenes egyenlete · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/03-egyenes-egyenlete (theory.tsx, examples.tsx); weboldal-kulcs: e-egyenes-egyenlete.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 19. Ábrák: ../../koordgeo.js, rövid írásmód: ../abrak133.js.
const { sor, lev, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, cs, tort, SZUNET } = require('../../../../engine/elemek');
const G = require('../../koordgeo');
const { telj, ELL, MIKELL, nv, iv, AV, V, kk, pt } = require('../abrak133');

const GR = (id, svg, leiras, w = 600) => G.GR(id, svg, leiras, w);

// 3. mit jelent az egyenlet: x + 2y = 6
const F3 = G.koord({ x: [-1, 7], y: [-1, 5], W: 600 }, [
  { t: 'egyenes', n: [1, 2, 6], nev: 'e', nx: 6.4, nd: [6, -30] },
  { t: 'pont', k: 'a', r: true, p: [2, 2], nev: '', koord: true, d: 'fj', szin: 'green' }, { t: 'pont', k: 'b', r: true, p: [4, 1], nev: '', koord: true, d: 'lb', szin: 'green' },
  { t: 'pont', k: 'c', r: true, p: [4, 3], nev: '', koord: true, d: 'f', szin: 'red' }]);
// 4. irányvektor és normálvektor
const F4 = G.koord({ x: [-1, 7], y: [-2, 5], W: 580, P: { P: [2, 2] } }, [
  { t: 'egyenes', n: [2, -3, -2], nev: 'e', nx: 6.4, nd: [0, -34] },
  iv('P', [3, 2], { k: 'v', r: true }), nv('P', [2, -3], { k: 'n', r: true }), { t: 'derek', k: 'n', r: true, c: 'P', a: [5, 4], b: [4, -1] },
  { t: 'pont', p: 'P', nev: '' }]);
// 5. a normálvektoros egyenlet levezetése: P0(3; 1), n(2; 3)
const F5 = G.koord({ x: [-1, 6], y: [-1, 5], W: 580, P: { P0: [3, 1], P: [0.6, 2.6] } }, [
  { t: 'egyenes', n: [2, 3, 9], nev: 'e', nx: 5, nd: [10, -30] },
  { t: 'vektor', k: 'p', r: true, a: 'P0', b: 'P', szin: 'purple' }, { t: 'pont', k: 'p', r: true, p: 'P', nev: 'P(x; y)', d: 'fj', dd: 60, m: 34 },
  nv('P0', [2, 3], { masik: true }), { t: 'derek', c: 'P0', a: 'P', b: [5, 4] },
  { t: 'pont', p: 'P0', nev: 'P₀(3; 1)', d: 'lb', dd: 58, m: 32 }]);
// 6. pont és irányvektor: P(−1; 2), v(3; −1)
const F6 = G.koord({ x: [-2, 6], y: [-1, 6], W: 580, P: { P: [-1, 2], Q: [2, 1] } }, [
  { t: 'egyenes', k: 'e', r: true, n: [1, 3, 5], nev: 'e', nx: 5.4, nd: [0, -30] },
  iv('P', [3, -1], { masik: true }), nv('P', [1, 3], { k: 'n', r: true }), { t: 'derek', k: 'n', r: true, c: 'P', a: 'Q', b: [0, 5] },
  { t: 'pont', p: 'P', nev: 'P', d: 'lb' }]);
// 7. két pont: A(−2; 3), B(2; 1)
const F7 = G.koord({ x: [-3, 5], y: [-1, 5], W: 600, P: { A: [-2, 3], B: [2, 1] } }, [
  { t: 'egyenes', k: 'e', r: true, a: 'A', b: 'B', nev: 'e', nx: 4.5, nd: [6, -34] },
  iv('A', [4, -2], { k: 'v', r: true, nev: '' }), nv([0, 2], [1, 2], { k: 'n', r: true, masik: true }),
  { t: 'pont', p: 'A', nev: 'A', koord: true, d: 'fj' }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 'lb' }]);
// 8. a hajó és a zátony
const F8 = G.koord({ x: [-1, 14], y: [-1, 11], W: 640, szam: 2, P: { A: [1, 2], B: [4, 4], Z: [13, 10] } }, [
  { t: 'egyenes', k: 'e', r: true, a: 'A', b: 'B', szagg: '14 10' },
  { t: 'vektor', a: 'A', b: 'B' }, { t: 'pont', p: 'A', nev: 'A', koord: true, d: 335 }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 335 },
  { t: 'pont', p: 'Z', nev: 'Z', koord: true, d: 'b', szin: 'red', pr: 12 }]);
// 10. meredekség: y = 1,5x − 2
const F10 = G.koord({ x: [-2, 5], y: [-3, 4], W: 440, P: { B: [0, -2], C: [2, 1] }, kihagyX: [2], kihagyY: [-2] }, [
  { t: 'egyenes', n: [3, -2, 4], nev: 'e', nx: 3.4, nd: [-34, -10] },
  { t: 'befogok', k: 'm', r: true, a: 'B', b: 'C' }, { t: 'pont', k: 'b', r: true, p: 'B', nev: '(0; −2)', d: 'b', dd: 62, m: 32, szin: 'purple' }]);
// 11. vízszintes, függőleges
const F11 = G.koord({ x: [-4, 5], y: [-2, 5], W: 600 }, [
  { t: 'egyenes', n: [0, 1, 3], nev: 'y = 3', nx: 3.4, nd: [0, 30] }, { t: 'egyenes', k: 'f', r: true, n: [1, 0, -2], szin: 'red', nev: 'x = −2', ny: -1.3, nd: [-58, 0] },
  nv([1.5, 3], [0, -2], { k: 'nv', r: true, nev: 'n(0; 1)', b: [1.5, 5], masik: true, m: 30 }), nv([-2, 1], [1, 0], { k: 'nf', r: true, nev: 'n(1; 0)', nd: [26, 0], m: 28 })]);
// 12. párhuzamos és merőleges: 2x + 3y = 6, P(4; 2)
const M12 = G.metsz([2, 3, 6], [3, -2, 8]);
const F12 = G.koord({ x: [-1, 7], y: [-2, 6], W: 540, P: { P: [4, 2], M: M12 } }, [
  { t: 'egyenes', n: [2, 3, 6], nev: 'e', nx: -0.5, nd: [0, 40] },
  { t: 'egyenes', k: 'p', r: true, n: [2, 3, 14], szin: 'green', nev: 'p', nx: 0.8, nd: [0, -28] },
  { t: 'egyenes', k: 'm', r: true, n: [3, -2, 8], szin: 'red', nev: 'm', nx: 6, nd: [30, 6] }, { t: 'derek', k: 'm', r: true, c: 'M', a: 'P', b: [6, -2] },
  { t: 'pont', p: 'P', nev: 'P', koord: true, d: 'j' }]);
// 13. metszéspont: x + y = 5, 2x − y = 4
const F13 = G.koord({ x: [-1, 6], y: [-2, 6], W: 500, P: { M: [3, 2] } }, [
  { t: 'egyenes', n: [1, 1, 5], nev: 'e', nx: 0.8, nd: [22, -22] }, { t: 'egyenes', n: [2, -1, 4], szin: 'red', nev: 'f', nx: 4.6, nd: [30, 4] },
  { t: 'pont', k: 'm', r: true, p: 'M', nev: 'M', koord: true, d: 'j', szin: 'purple', pr: 11 }]);
// 14. tengelymetszetek: 3x + 4y = 12
const F14 = G.koord({ x: [-1, 6], y: [-1, 5], W: 580, P: { X: [4, 0], Y: [0, 3], O: [0, 0] }, kihagyX: [4], kihagyY: [3] }, [
  { t: 'sokszog', k: 't', r: true, p: ['O', 'X', 'Y'], fill: 'sarga', szin: false }, { t: 'egyenes', n: [3, 4, 12], nev: 'e', nx: 1.8, nd: [22, -26] },
  { t: 'pont', k: 'x', r: true, p: 'X', nev: '', koord: true, d: 'fj', szin: 'red' }, { t: 'pont', k: 'y', r: true, p: 'Y', nev: '', koord: true, d: 'fj', szin: 'green' }]);
// 15. háromszög nevezetes vonalai: A(1; 1), B(7; 3), C(3; 7)
const P15 = { A: [1, 1], B: [7, 3], C: [3, 7], F: [4, 2], T: G.metsz([3, 1, 16], [1, -3, -2]) };
const F15 = G.koord({ x: [-1, 9], y: [-1, 8], W: 600, P: P15 }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.35, w: 5 },
  { t: 'egyenes', k: 'm', r: true, n: [3, 1, 16], szin: 'red', nev: 'm', nx: 5.33, nd: [22, -8] }, { t: 'derek', k: 'm', r: true, c: 'T', a: 'B', b: 'C' },
  { t: 'egyenes', k: 'f', r: true, n: [3, 1, 14], szin: 'green', nev: 'f', nx: 2.2, nd: [-26, 0] }, { t: 'derek', k: 'f', r: true, c: 'F', a: 'A', b: [3, 5] },
  { t: 'egyenes', k: 's', r: true, n: [5, 1, 22], szin: 'purple', nev: 's', nx: 4.55, nd: [-30, 6] },
  { t: 'pont', k: 'F', r: true, p: 'F', nev: 'F', d: 'lb', szin: 'green' },
  { t: 'pont', p: 'A', nev: 'A', koord: true, d: 'lj' }, { t: 'pont', p: 'B', nev: 'B', koord: true, d: 'lj' }, { t: 'pont', p: 'C', nev: 'C', d: 'fj' }]);
// 17. Most te jössz: A(−3; 1), B(3; 4), C(3; −1)
const P17 = { A: [-3, 1], B: [3, 4], C: [3, -1], T: [1, 3] };
const F17 = G.koord({ x: [-4, 5], y: [-2, 6], W: 580, P: P17, kihagyY: [5] }, [
  { t: 'sokszog', p: ['A', 'B', 'C'], fill: 'kek', op: 0.35, w: 4 }, { t: 'egyenes', k: 'e', r: true, a: 'A', b: 'B' },
  { t: 'egyenes', k: 'm', r: true, a: 'C', b: 'T', szin: 'red', nev: 'm', nx: 0, nd: [-28, 10] }, { t: 'derek', k: 'm', r: true, c: 'T', a: 'A', b: 'C' },
  { t: 'pont', k: 't', r: true, p: 'T', nev: 'T', d: 'f', szin: 'purple' },
  { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'B', nev: 'B', d: 'f' }, { t: 'pont', p: 'C', nev: 'C', d: 'j' }]);

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban

module.exports = {
  id: 'erettsegi_13_3_egyenes_egyenlete',
  course: 'Érettségi · 13. Vektorok és koordinátageometria',
  lesson: 'Az egyenes egyenlete',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma egy egyenest egyetlen rövid egyenlettel írunk le, és ebből mindent ki fogsz tudni számolni.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy hajó egyenes vonalban halad az A 1; 2 ponton át a B 4; 4 pont felé. A 13; 10 pontban egy zátony van.',
      show: [{ t: 'emojik', e: ['🚢', '🪨'], at: 0.1 }, { t: 'iras', text: 'A(1; 2) → B(4; 4) → … (13; 10)?', at: 0.5 }] },
    { say: 'Nekimegy a hajó a zátonynak, ha nem fordul el? Rajzolni nem ér, számolni kell! A válasz a videóban lesz.',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Ma ezekről lesz szó: mi a normálvektor és az irányvektor, hogyan írod fel az egyenletet, mikor párhuzamos vagy merőleges két egyenes, és hol metszik egymást.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Normálvektor, irányvektor', szo: 'normálvektor' },
        { html: 'Az egyenlet felírása', szo: 'írod fel' },
        { html: 'Párhuzamos, merőleges', szo: 'párhuzamos' },
        { html: 'Metszéspont, háromszögek', szo: 'metszik' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 13. Vektorok és koordinátageometria · 13.3', title: 'Az egyenes egyenlete', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 8-ban volt egyenes egyenlete. Ez a koordinátageometria legfontosabb része.', show: kiemelt('blue', 'A leggyakoribb koordinátás téma', 'A 2020–2026-os 13 középszintű feladatsorból 8-ban.') },
      { say: 'Az első részben rövid kérdés jön: párhuzamos egyenes, vagy két egyenes metszéspontja, 2 pontért.', show: sor('green', '1', 'I. rész: párhuzamos egyenes, metszéspont – 2 pont') },
      { say: 'A második részben két pontra illeszkedő egyenest vagy magasságvonalat kérnek, 3 és 9 pont között.', show: sor('purple', '2', 'II. rész: két ponton átmenő egyenes, magasságvonal, csúcsok – 3–9 pont') },
      { say: 'A jó hír: mindig ugyanaz a két dolog kell. Egy pont és egy irány. Ezt a kártyát ma többször is látni fogod.', show: MIKELL('P', `${V('n')}, ${V('v')} vagy m`) },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mit jelent az egyenes egyenlete?', steps: [
      { say: 'Itt egy egyenes, az egyenlete x plusz 2y egyenlő 6. Az egyenlet egy teszt: egy pont pontosan akkor van az egyenesen, ha a koordinátáival igaz az egyenlet.',
        show: [GR('t', F3, 'az x + 2y = 6 egyenes'), sor('blue', 'e', 'x + 2y = 6')] },
      { say: 'Próbáld ki a 2; 2 pontot! 2 plusz 2-szer 2, az 6. Teljesül, tehát ez a pont rajta van.', show: [cs('t', { mutat: ['a'] }), sor('green', '✓', `${kk(2, 2)}:   2 + 2 · 2 = 6`, 'Rajta van')] },
      { say: 'A 4; 1 pontnál 4 plusz 2-szer 1, az is 6. Ez is rajta van.', show: [cs('t', { mutat: ['b'] }), sor('green', '✓', `${kk(4, 1)}:   4 + 2 · 1 = 6`, 'Rajta van')] },
      { say: 'A 4; 3 pontnál 4 plusz 2-szer 3, az 10. Ez nem 6, tehát ez a pont nincs rajta.', show: [cs('t', { mutat: ['c'] }), sor('red', '✗', `${kk(4, 3)}:   4 + 2 · 3 = 10`, 'Nincs rajta')] },
      { say: 'Jegyezd meg: az x helyére az első, az y helyére a második koordinátát írd!', show: telj(eredmeny('Rajta van  ⟺  a koordinátáival igaz az egyenlet')) },
    ] },
    // 4
    { kicker: 'Irány', title: 'Irányvektor és normálvektor', steps: [
      { say: 'Az egyenes irányát egy vektorral adjuk meg. Az irányvektor párhuzamos az egyenessel. Itt a 3; 2 vektor.',
        show: [GR('v', F4, 'egy egyenes a (2; 2) ponton át', 580), cs('v', { mutat: ['v'] }), sor('red', 'v', `irányvektor: párhuzamos\n${V('v')}${kk(3, 2)}`)] },
      { say: 'A normálvektor merőleges az egyenesre. Itt a 2; mínusz 3 vektor.', show: [cs('v', { mutat: ['n'] }), sor('green', 'n', `normálvektor: merőleges\n${V('n')}${kk(2, -3)}`)] },
      { say: 'Az átváltás a 90 fokos forgatás, amit a vektoroknál tanultál: cseréld fel a két számot, és az egyik előjelét változtasd meg!',
        show: sor('blue', '⇄', `csere és előjelváltás:\n${kk(3, 2)} ⟶ ${kk(2, -3)}`) },
      { say: 'Ellenőrzés skaláris szorzattal: 3-szor 2 plusz 2-szer mínusz 3, az nulla. Merőlegesek.', show: ELL('3 · 2 + 2 · (−3) = 0') },
      { say: 'Mindkettőnek bármely számszorosa is jó, csak a nullvektor nem. Ezért nyugodtan egyszerűsíts: a 8; mínusz 4 helyett írhatsz 2; mínusz 1-et.',
        show: telj(jegyzet(`A számszorosa is jó: ${kk(8, -4)} helyett ${kk(2, -1)}`)) },
    ] },
    // 5
    { kicker: 'Az egyenlet', title: 'Egyenlet egy pontból és normálvektorból', steps: [
      { say: 'Adott a P nulla 3; 1 pont és a 2; 3 normálvektor. Mikor van egy P pont az egyenesen?',
        show: [GR('l', F5, 'az egyenes, a P₀(3; 1) pont és az n(2; 3) normálvektor', 580), sor('blue', '1', `${kk(3, 1)},   ${V('n')}${kk(2, 3)}`)] },
      { say: 'Pontosan akkor, ha a P nulla P vektor merőleges a normálvektorra, vagyis a skaláris szorzatuk nulla: 2-szer x mínusz 3, plusz 3-szor y mínusz 1 egyenlő nulla.',
        show: [cs('l', { mutat: ['p'] }), lev(bh('<span style="font-size:.82em">2(x − 3) + 3(y − 1)</span>'), '0', 'zárójelbontás')] },
      { say: 'Felbontom a zárójeleket: 2x mínusz 6 plusz 3y mínusz 3 egyenlő nulla. A két számot átviszem a jobb oldalra, vagyis mindkettőt hozzáadom.',
        show: [lev(bh('2x − 6 + 3y − 3'), '0', '+ 6,  + 3'), lev('2x + 3y', '6 + 3')] },
      { say: 'A jobb oldal 9. Nézd meg, honnan jött a 6 és a 3! 2-szer 3 plusz 3-szor 1: a normálvektor és a pont koordinátáiból.',
        show: [lev('2x + 3y', '9', '2 · 3 + 3 · 1')] },
      { say: 'Ez a gyors recept: a bal oldalon az együtthatók a normálvektor koordinátái, a jobb oldalra a pontot helyettesíted be.',
        show: telj(kiemelt('blue', 'Normálvektoros egyenlet', `${V('n')}(A; B),   P₀(x₀; y₀):          <b>Ax + By = Ax₀ + By₀</b>`)) },
    ] },
    // 6
    { kicker: 'Az egyenlet', title: 'Ha irányvektort kapsz', steps: [
      { say: 'Most a P mínusz 1; 2 pont és a 3; mínusz 1 irányvektor adott. A kártya: a pont megvan, az irány is.',
        show: [GR('i', F6, 'a P(−1; 2) pont és a v(3; −1) irányvektor', 580), sor('blue', '1', `${pt('P', -1, 2)},   ${V('v')}${kk(3, -1)}`)] },
      { say: 'Az irányvektorból először csinálj normálvektort! Csere és előjelváltás: 1; 3.', show: [cs('i', { mutat: ['n'] }), sor('green', '2', `${V('n')}${kk(1, 3)}`)] },
      { say: 'Jöhet a recept: x plusz 3y egyenlő mínusz 1 plusz 3-szor 2, vagyis 5.',
        show: [lev('x + 3y', '−1 + 3 · 2'), cs('i', { mutat: ['e'] }), lev('x + 3y', '5')] },
      { say: 'Ellenőrzés: a P-ből az irányvektorral a 2; 1 pontba jutsz. 2 plusz 3-szor 1, az 5. Jó.', show: ELL(`${kk(2, 1)}:   2 + 3 · 1 = 5`) },
      { say: 'A tipikus hiba: az irányvektor számait írják az x és az y elé. Oda mindig a normálvektor kell!', show: telj(jegyzet('Az x és az y elé a <b>normálvektor</b> kerül, nem az irányvektor!')) },
    ] },
    // 7
    { kicker: 'Az egyenlet', title: 'Két ponton átmenő egyenes', steps: [
      { say: 'Írjuk fel az A mínusz 2; 3 és a B 2; 1 ponton átmenő egyenes egyenletét!', show: [GR('k', F7, 'az A(−2; 3) és a B(2; 1) pont'), sor('blue', '1', `${pt('A', -2, 3)},   ${pt('B', 2, 1)}`)] },
      { say: 'Az irányvektor maga az AB vektor: végpont mínusz kezdőpont, 4; mínusz 2. Egyszerűsítve 2; mínusz 1.',
        show: [cs('k', { mutat: ['v'] }), sor('red', '2', `${AV('AB')} = ${kk(4, -2)}   ⟶   ${V('v')}${kk(2, -1)}`)] },
      { say: 'Ebből a normálvektor 1; 2.', show: [cs('k', { mutat: ['n'] }), sor('green', '3', `${V('n')}${kk(1, 2)}`)] },
      { say: 'Helyettesítsd be az A pontot: x plusz 2y egyenlő mínusz 2 plusz 2-ször 3, vagyis 4.',
        show: [lev('x + 2y', '−2 + 2 · 3', 'az A pont'), cs('k', { mutat: ['e'] }), lev('x + 2y', '4')] },
      { say: 'Az ellenőrzés a másik ponttal 5 másodperc: 2 plusz 2-szer 1, az 4. Jó!', show: ELL('B-vel:   2 + 2 · 1 = 4') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a hajó és a zátony', steps: [
      { say: 'És itt a videó eleji kérdés! A hajó az A 1; 2 pontból a B 4; 4 pont felé tart, a zátony a 13; 10 pontban van.',
        show: [GR('h', F8, 'a hajó útja A-ból B felé, és a zátony a (13; 10) pontban', 640), sor('blue', '1', `${AV('AB')} = ${kk(3, 2)}   ⟶   ${V('n')}${kk(2, -3)}`)] },
      { say: 'Az egyenes egyenletéhez az A pontot helyettesítem be: 2x mínusz 3y egyenlő 2-szer 1 mínusz 3-szor 2, vagyis mínusz 4.',
        show: [lev('2x − 3y', '2 · 1 − 3 · 2', 'az A pont'), lev('2x − 3y', '−4')] },
      { say: 'Most teszteld a zátonyt! 2-szer 13 mínusz 3-szor 10, az 26 mínusz 30, vagyis mínusz 4. Pontosan kijött a jobb oldal.',
        show: [lev('2 · 13 − 3 · 10', '26 − 30', 'a zátony', { uj: true, tone: 'red' }), lev('', '−4', null, { tone: 'red' })] },
      { say: 'Tehát a zátony rajta van az egyenesen, és a B irányában. Ha a hajó nem fordul el, nekimegy.', show: [cs('h', { mutat: ['e'] }), valasz('<b>Igen</b>, nekimegy!')] },
      { say: 'Az ábra csak sejtet, a számolás bizonyít. Az érettségin is a számolásért jár a pont.', show: telj(jegyzet('Az ábráról leolvasni kevés: az egyenlet a bizonyíték!')) },
    ] },
    // 9
    { kicker: 'Összegyűjtve', title: 'Mi kell az egyeneshez?', steps: [
      { say: 'Gyűjtsük össze, mit kaphatsz, és mit kezdj vele!', show: fej(['Amit ismersz', 'A teendő', 'Példa'], '1.1fr 1.2fr 1.2fr') },
      { say: 'Ha normálvektort kapsz, rögtön írhatod az egyenletet.', show: tabla(['pont + <b>n</b>', 'írd az x, y elé', `${kk(2, 3)} ⟶ 2x + 3y`], '1.1fr 1.2fr 1.2fr') },
      { say: 'Ha irányvektort, akkor előbb csere és előjelváltás.', show: tabla(['pont + <b>v</b>', 'csere, előjel', `${kk(3, -1)} ⟶ x + 3y`], '1.1fr 1.2fr 1.2fr') },
      { say: 'Ha két pontot, akkor a köztük lévő vektor az irányvektor.', show: tabla(['két pont', `${V('v')} = ${AV('AB')}`, `${kk(2, -1)} ⟶ x + 2y`], '1.1fr 1.2fr 1.2fr') },
      { say: 'És ha a meredekséget kapod? Ezt nézzük meg most.', show: tabla(['pont + m', 'y = mx + b', '?'], '1.1fr 1.2fr 1.2fr') },
    ] },
    // 10
    { kicker: 'Meredekség', title: 'A meredekség és az y = mx + b alak', steps: [
      { say: 'A meredekség azt mondja meg, hogy ha 1-et lépsz jobbra, mennyit emelkedik az egyenes. Itt 2-t jobbra, 3-at fel: a meredekség 3 ketted, vagyis 1,5.',
        show: [GR('m', F10, 'egy emelkedő egyenes, amely a (0; −2) pontban metszi az y tengelyt', 440), cs('m', { mutat: ['m'] }), sor('blue', 'm', `m = ${tort('fel', 'jobbra')} = ${tort(3, 2)} = 1,5`)] },
      { say: 'Az y tengelyt mínusz 2-nél metszi, ez a b. Az egyenlet y egyenlő 1,5x mínusz 2.',
        show: [cs('m', { mutat: ['b'] }), sor('purple', 'b', 'b = −2'), lev('y', '1,5x − 2', '· 2')] },
      { say: 'Átírom másik alakba. Szorzok 2-vel: 2y egyenlő 3x mínusz 4. Kivonok 2y-t, és hozzáadok 4-et: 4 egyenlő 3x mínusz 2y. Ez ugyanaz az egyenes, csak más alakban.',
        show: [lev('2y', '3x − 4', '− 2y,  + 4'), lev('4', '3x − 2y')] },
      { say: 'Az irányvektorból is megkapod a meredekséget: a második koordináta osztva az elsővel. Két pontból: az y-ok különbsége osztva az x-ek különbségével.',
        show: telj(kiemelt('blue', 'Meredekség', `m = ${tort('v₂', 'v₁')} = ${tort('y₂ − y₁', 'x₂ − x₁')}          y = mx + b`)) },
      { say: 'Ha pozitív, emelkedik, ha negatív, süllyed az egyenes. A lineáris függvénynél, a 8.2-es videóban pontosan ezt láttad.', show: telj(jegyzet('m &gt; 0: emelkedik      m &lt; 0: süllyed      m = 0: vízszintes')) },
    ] },
    // 11
    { kicker: 'Különleges egyenesek', title: 'Vízszintes és függőleges egyenes', steps: [
      { say: 'Van két egyenes, amit fejből írj fel! A vízszintes egyenes minden pontjának ugyanaz a második koordinátája. Itt y egyenlő 3.',
        show: [GR('s', F11, 'az y = 3 vízszintes egyenes'), sor('blue', '1', 'vízszintes:   y = 3')] },
      { say: 'A függőleges egyenesen az első koordináta állandó. Itt x egyenlő mínusz 2.', show: [cs('s', { mutat: ['f'] }), sor('red', '2', 'függőleges:   x = −2')] },
      { say: 'A normálvektoruk 0; 1, illetve 1; 0. A recept itt is működik.', show: [cs('s', { mutat: ['nv', 'nf'] }), sor('green', '3', `${V('n')}${kk(0, 1)},   illetve   ${V('n')}${kk(1, 0)}`)] },
      { say: 'A függőleges egyenesnek nincs meredeksége, mert nullával kellene osztani. Ezért nem írható y egyenlő mx plusz b alakban.',
        show: sor('amber', '!', 'függőleges egyenesnek nincs meredeksége') },
      { say: 'Ha két pont első koordinátája egyenlő, például 3; mínusz 2 és 3; 5, ne számolj: az egyenes x egyenlő 3.', show: telj(eredmeny(`${kk(3, -2)} és ${kk(3, 5)}   ⟶   x = 3`)) },
    ] },
    // 12
    { kicker: 'Két egyenes', title: 'Párhuzamos és merőleges egyenes', steps: [
      { say: 'Adott az e egyenes: 2x plusz 3y egyenlő 6, és a P 4; 2 pont. Írjuk fel a P-n átmenő párhuzamost és merőlegest!',
        show: [GR('p', F12, 'a 2x + 3y = 6 egyenes és a P(4; 2) pont', 540), sor('blue', 'e', `2x + 3y = 6,   ${pt('P', 4, 2)}`)] },
      { say: 'A párhuzamosnak ugyanaz a normálvektora, ezért a bal oldal marad. A P pontot beírva a jobb oldal 2-szer 4 plusz 3-szor 2, az 14.',
        show: [lev('2x + 3y', '2 · 4 + 3 · 2', 'párhuzamos', { tone: 'green' }), cs('p', { mutat: ['p'] }), lev('2x + 3y', '14', null, { tone: 'green' })] },
      { say: 'A merőlegesnél az e normálvektora irányvektor lesz. Csere és előjelváltás: 3; mínusz 2. A P pontot beírva 3x mínusz 2y egyenlő 3-szor 4 mínusz 2-ször 2, vagyis 8.',
        show: [lev('3x − 2y', '3 · 4 − 2 · 2', 'merőleges', { uj: true, tone: 'red' }), cs('p', { mutat: ['m'] }), lev('3x − 2y', '8', null, { tone: 'red' })] },
      { say: 'Nézd meg a meredekségeket is! Az e-é mínusz 2 harmad, a merőlegesé 3 ketted. A szorzatuk mínusz 1.', show: sor('purple', 'm', `−${tort(2, 3)} · ${tort(3, 2)} = −1`) },
      { say: 'Ez a szabály: párhuzamosnál a meredekség egyenlő, merőlegesnél a szorzatuk mínusz 1, ha mindkettőnek van meredeksége.',
        show: telj(kiemelt('blue', 'Párhuzamos és merőleges', 'párhuzamos: m₁ = m₂          merőleges: m₁ · m₂ = −1')) },
    ] },
    // 13
    { kicker: 'Két egyenes', title: 'Két egyenes metszéspontja', steps: [
      { say: 'A metszéspont mindkét egyenesen rajta van, tehát mindkét egyenletet teljesíti. Ez egy egyenletrendszer: x plusz y egyenlő 5, és 2x mínusz y egyenlő 4.',
        show: [GR('x', F13, 'az x + y = 5 és a 2x − y = 4 egyenes', 500), lev('x + y', '5'), lev('2x − y', '4', 'összeadás')] },
      { say: 'Összeadom a két egyenletet, az y kiesik: 3x egyenlő 9. Osztok 3-mal: x egyenlő 3.',
        show: [lev('3x', '9', ': 3', { uj: true, tone: 'purple' }), lev('x', '3', null, { tone: 'purple' })] },
      { say: 'Visszaírom az elsőbe: 3 plusz y egyenlő 5. Kivonok 3-at: y egyenlő 2.',
        show: [lev('3 + y', '5', '− 3', { uj: true }), lev('y', '2')] },
      { say: 'A metszéspont a 3; 2 pont. Ellenőrzés a másik egyenlettel: 6 mínusz 2, az 4. Jó.', show: [cs('x', { mutat: ['m'] }), valasz(`<b>${pt('M', 3, 2)}</b>`), ELL('2 · 3 − 2 = 4')] },
      { say: 'Ha ellentmondást kapsz, például nulla egyenlő 5, akkor nincs közös pont: a két egyenes párhuzamos.', show: telj(jegyzet('0 = 5 jött ki? Nincs közös pont: párhuzamosak.')) },
    ] },
    // 14
    { kicker: 'Tengelyek', title: 'Hol metszi a tengelyeket?', steps: [
      { say: 'Az x tengely pontjainak a második koordinátája nulla. Ezért az x tengellyel vett metszésponthoz az y helyére írj nullát! 3x plusz 4-szer 0 egyenlő 12.',
        show: [GR('t', F14, 'a 3x + 4y = 12 egyenes', 580), sor('blue', 'e', '3x + 4y = 12'), lev('3x + 4 · 0', '12', 'y = 0', { tone: 'red' })] },
      { say: 'Vagyis 3x egyenlő 12. Osztok 3-mal: x egyenlő 4. A metszéspont a 4; 0.',
        show: [lev('3x', '12', ': 3', { tone: 'red' }), cs('t', { mutat: ['x'] }), lev('x', '4', `${kk(4, 0)}`, { tone: 'red' })] },
      { say: 'Az y tengelynél az x a nulla: 4y egyenlő 12. Osztok 4-gyel: y egyenlő 3. A metszéspont a 0; 3.',
        show: [lev('3 · 0 + 4y', '12', 'x = 0', { uj: true, tone: 'green' }), lev('4y', '12', ': 4', { tone: 'green' }), cs('t', { mutat: ['y'] }), lev('y', '3', `${kk(0, 3)}`, { tone: 'green' })] },
      { say: 'Gyakori ráadás: mekkora háromszöget vág le az egyenes a tengelyekből? A két befogó 4 és 3, a terület 6.',
        show: [cs('t', { mutat: ['t'] }), sor('amber', 'T', `T = ${tort('4 · 3', 2)} = 6`)] },
      { say: 'Ne cseréld fel: az x tengelyen az y a nulla!', show: telj(jegyzet('Az <b>x</b> tengelyen <b>y</b> = 0, az <b>y</b> tengelyen <b>x</b> = 0.')) },
    ] },
    // 15
    { kicker: 'Háromszögben', title: 'Magasságvonal, felezőmerőleges, súlyvonal', steps: [
      { say: 'A háromszög csúcsai A 1; 1, B 7; 3 és C 3; 7. Az AB vektor 6; 2, egyszerűsítve 3; 1.',
        show: [GR('h', F15, 'az A(1; 1), B(7; 3), C(3; 7) háromszög'), sor('blue', '1', `${AV('AB')} = ${kk(6, 2)}   ⟶   ${kk(3, 1)}`)] },
      { say: 'A C-ből induló magasságvonal merőleges az AB-re. Ezért az AB vektor rögtön a normálvektora! A pont a C: 3x plusz y egyenlő 3-szor 3 plusz 7, az 16.',
        show: [cs('h', { mutat: ['m'] }), lev('3x + y', '3 · 3 + 7', 'magasságvonal', { tone: 'red' }), lev('3x + y', '16', null, { tone: 'red' })] },
      { say: 'Az AB oldalfelező merőlegese is merőleges az AB-re, csak a felezőponton megy át. A felezőpont 4; 2, az egyenlet 3x plusz y egyenlő 3-szor 4 plusz 2, az 14.',
        show: [cs('h', { mutat: ['F', 'f'] }), lev('3x + y', '3 · 4 + 2', 'felezőmerőleges', { uj: true, tone: 'green' }), lev('3x + y', '14', null, { tone: 'green' })] },
      { say: 'A súlyvonal két ponton megy át: a C-n és az F-en. A CF vektor 1; mínusz 5, ez irányvektor. A normálvektor 5; 1. A C-t beírva 5x plusz y egyenlő 5-ször 3 plusz 7, az 22.',
        show: [cs('h', { mutat: ['s'] }), lev('5x + y', '5 · 3 + 7', `súlyvonal, ${V('n')}${kk(5, 1)}`, { uj: true, tone: 'purple' }), lev('5x + y', '22', null, { tone: 'purple' })] },
      { say: 'Tehát a magasságvonalhoz nem kell kiszámolnod az AB egyenes egyenletét. Elég az AB vektor.', show: telj(eredmeny(`Magasságvonal, felezőmerőleges:   ${V('n')} = ${AV('AB')}`)) },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy háromszög csúcsai: A mínusz 3; 1, B 3; 4, C 3; mínusz 1. a) Írd fel az AB egyenes egyenletét! b) Írd fel a C-ből induló magasságvonal egyenletét! c) Hol metszi ez az AB egyenest? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `${pt('A', -3, 1)},   ${pt('B', 3, 4)},   ${pt('C', 3, -1)}\na)  Az AB egyenes egyenlete?\nb)  A C-ből induló magasságvonal egyenlete?\nc)  A magasság T talppontja?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Megoldás: oldalegyenes és magasság', steps: [
      { say: 'Az AB vektor 6; 3, egyszerűsítve 2; 1. A normálvektor 1; mínusz 2. Az A pontot beírva x mínusz 2y egyenlő mínusz 3 mínusz 2-ször 1, vagyis mínusz 5.',
        show: [GR('n', F17, 'az A, B, C háromszög', 580), cs('n', { mutat: ['e'] }), sor('blue', 'a', `${AV('AB')} = ${kk(6, 3)} ⟶ ${V('v')}${kk(2, 1)} ⟶ ${V('n')}${kk(1, -2)}`), lev('x − 2y', '−3 − 2 · 1'), lev('x − 2y', '−5')] },
      { say: 'A magasságvonal normálvektora maga a 2; 1 vektor. A C-t helyettesítve 2x plusz y egyenlő 2-szer 3 mínusz 1, vagyis 5.',
        show: [cs('n', { mutat: ['m'] }), sor('red', 'b', `${V('n')}${kk(2, 1)},   ${pt('C', 3, -1)}`), lev('2x + y', '2 · 3 − 1', null, { tone: 'red' }), lev('2x + y', '5', null, { tone: 'red' })] },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Megoldás: a talppont', steps: [
      { say: 'c) A talppont a két egyenes metszéspontja. A második egyenletből kivonok 2x-et: y egyenlő 5 mínusz 2x.',
        show: [GR('n', F17, 'az A, B, C háromszög', 580), cs('n', { mutat: ['e', 'm'] }), lev('2x + y', '5', '− 2x'), lev('y', '5 − 2x')] },
      { say: 'Ezt beírom az elsőbe, zárójelben: x mínusz 2-ször 5 mínusz 2x egyenlő mínusz 5. A zárójelet felbontva és összevonva 5x mínusz 10 egyenlő mínusz 5.',
        show: [lev('x − 2(5 − 2x)', '−5', 'zárójelbontás', { uj: true, tone: 'purple' }), lev('5x − 10', '−5', '+ 10', { tone: 'purple' })] },
      { say: 'Hozzáadok 10-et: 5x egyenlő 5, x egyenlő 1. Az y pedig 5 mínusz 2-ször 1, az 3.',
        show: [lev('5x', '5', ': 5', { tone: 'purple' }), lev('x', '1', null, { tone: 'purple' }), cs('n', { mutat: ['t'] }), lev('y', '5 − 2 · 1 = 3', null, { uj: true })] },
      { say: 'Ellenőrzés: 1 mínusz 6 az mínusz 5, és 2 plusz 3 az 5. Mindkettő jó.', show: ELL('1 − 2 · 3 = −5,   2 · 1 + 3 = 5') },
      { say: 'A talppont az 1; 3. Ha neked az a) részben 2x plusz y jött ki, akkor az irányvektort írtad az x és az y elé.',
        show: telj(valasz(`x − 2y = −5,      2x + y = 5,      ${pt('T', 1, 3)}`)) },
    ] },
    // 19
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az egyeneshez egy pont és egy irány kell. A normálvektor kerül az x és az y elé, a jobb oldalra pedig a pontot helyettesíted be.',
        show: kiemelt('blue', 'A recept', `${V('n')}(A; B),   P₀(x₀; y₀):          Ax + By = Ax₀ + By₀`) },
      { say: 'Irányvektorból normálvektor: csere és előjelváltás.', show: sor('green', '1', `${V('v')}(v₁; v₂)   ⟶   ${V('n')}(v₂; −v₁)`) },
      { say: 'Párhuzamosnál a bal oldal marad, merőlegesnél a normálvektorból irányvektor lesz.', show: sor('purple', '2', 'párhuzamos: Ax + By = …          merőleges: Bx − Ay = …') },
      { say: 'A metszéspont egy egyenletrendszer megoldása. A magasságvonal normálvektora a szemközti oldal vektora.', show: sor('red', '3', 'metszéspont: egyenletrendszer;   magasságvonal: a normálvektor a szemközti oldal') },
      { say: 'És mindig ellenőrizz egy ponttal, öt másodperc az egész! A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Egy pont + egy irány! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
