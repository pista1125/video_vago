// Érettségi · 14. Térgeometria · 14.4 Gömb, összetett és hasonló testek · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/14-tergeometria/04-gomb-osszetett-testek (theory.tsx, examples.tsx); weboldal-kulcs: e-gomb-osszetett-testek.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Visszautalás: a henger, a gúla és a kúp képletei – 14.2, 14.3; a területek aránya síkban – 11.6.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak144.js és a közös ../../ter.js.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET, lev: lev0 } = require('../../../../engine/elemek');
const { T, J, felgomb, racsKocka, telj, N, K, KOB, ELL } = require('../abrak144');
// a levezetés jobb oldala ne törjön két sorba, és az egyenlőségjelek maradjanak egymás alatt
const lev = (bal, jobb, muv, o) => lev0(bal, `<span style="display:inline-block;width:0;white-space:nowrap">${jobb}</span>`, muv, o);
const O = [0, 0, 0];

// 3. síkmetszet: R = 10, d = 6, r = 8
const F3 = T.ter({ W: 520, hmax: 500, P: { O, M: [0, 0, 6], P: J(8, 6) } }, [
  { t: 'gomb', c: O, sug: 10, op: 0.25 }, { t: 'kor', k: 'kor', r: true, c: 'M', sug: 8, fill: 'sarga', szin: 'amber', felhatso: true },
  { t: 'lap', k: 'h', r: true, p: ['O', 'M', 'P'], fill: 'lila', szin: 'purple' }, { t: 'derek', k: 'h', r: true, c: 'M', a: 'O', b: 'P', m: 20 },
  { t: 'old', k: 'h', r: true, a: 'O', b: 'M', nev: 'd', szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'M', b: 'P', nev: 'r', tav: 24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: 'R', tav: -26, szin: 'purple' },
  { t: 'pont', p: 'O', nev: 'O', d: 'b' }]);
// 4. gömb, r = 6
const F4 = T.ter({ W: 460, hmax: 440, P: { O, P: J(6) } }, [{ t: 'gomb', c: O, sug: 6 }, { t: 'szak', a: 'O', b: 'P', szin: 'red' }, { t: 'old', a: 'O', b: 'P', nev: 'r = 6 cm', szin: 'red', tav: -28, m: 38 }, { t: 'pont', p: 'O', nev: 'O', d: 'b' }]);
// 5. gömb ismeretlen sugárral
const F5 = T.ter({ W: 400, hmax: 390, P: { O, P: J(5) } }, [{ t: 'gomb', c: O, sug: 5, fill: 'zold', szin: 'green' }, { t: 'szak', a: 'O', b: 'P', szin: 'red' }, { t: 'old', a: 'O', b: 'P', nev: 'r = ?', szin: 'red', tav: -28, m: 40 }, { t: 'pont', p: 'O' }, { t: 'tx', p: [0, 0, 2.6], s: 'V = 500 cm³', m: 38 }]);
// 6. félgömb, r = 5
const F6 = T.ter({ W: 480, hmax: 340, P: { O, P: J(5) } }, [
  { t: 'gomb', c: O, sug: 5, fel: 'lent' }, { t: 'kor', k: 'lap', r: true, c: O, sug: 5, fill: 'sarga', szin: 'amber', op: 0.8 },
  { t: 'szak', a: 'O', b: 'P', szin: 'red' }, { t: 'pont', p: 'O' }, { t: 'meret', a: 'O', b: 'P', nev: 'r = 5 cm', tav: 74, szin: 'red', m: 38 }]);
// 7. teniszlabdák a dobozban (r = 1)
const F7 = T.ter({ W: 500, hmax: 540 }, [
  ...[1, 3, 5].map((z) => ({ t: 'gomb', c: [0, 0, z], sug: 1, fill: 'sarga', szin: 'amber', op: 0.7, egyenlito: false })), T.henger(1, 6, { op: 0.18 }),
  { t: 'meret', k: 'm', r: true, a: J(-1, 0), b: J(-1, 6), nev: '6r', szin: 'blue', tav: 34, m: 40 },
  { t: 'szak', k: 'k', r: true, a: J(2.2, 0), b: J(2.2, 2 * Math.PI), szin: 'red', w: 11 }, { t: 'old', k: 'k', r: true, a: J(2.2, 0), b: J(2.2, 2 * Math.PI), nev: '6,28r', szin: 'red', tav: -28, m: 40 },
  { t: 'szak', k: 'k', r: true, a: J(-1.1, 6), b: J(2.5, 6), szin: 'szurke', w: 3, szagg: true }]);
// 8–9. keljfeljancsi: félgömb r = 6 + kúp m = 8
const kelj = (reszek) => T.ter({ W: 440, hmax: 520, P: { O, S: [0, 0, 8], P: J(6) } }, [
  ...felgomb(O, 6, 'lent', { fill: 'sarga', szin: 'amber', op: 0.7 }), T.kup(6, 8, { fill: 'kek' }), ...reszek]);
const F8 = kelj([{ t: 'szak', a: 'O', b: 'S', szin: 'red' }, { t: 'szak', a: 'O', b: 'P', szin: 'red' }, { t: 'old', a: 'O', b: 'S', nev: '8', szin: 'red', tav: 24 }, { t: 'old', a: 'O', b: 'P', nev: '6', szin: 'red', tav: -28 }]);
const F9 = kelj([{ t: 'szak', k: 'h', r: true, a: 'O', b: 'S', szin: 'red' }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'P', szin: 'red' }, { t: 'szak', k: 'h', r: true, a: 'S', b: 'P', szin: 'purple', w: 8 },
  { t: 'old', k: 'h', r: true, a: 'O', b: 'S', nev: '8', szin: 'red', tav: 24 }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: '6', szin: 'red', tav: -28 }, { t: 'old', k: 'h', r: true, a: 'S', b: 'P', nev: 'a', szin: 'purple', tav: 28 }, { t: 'derek', k: 'h', r: true, c: 'O', a: 'S', b: 'P', m: 22 }]);
// 10. mozsár: henger r = 5, m = 12, kivájt félgömb r = 5
const F10 = T.ter({ W: 440, hmax: 540 }, [
  T.henger(5, 12, { takart: true }), ...felgomb([0, 0, 12], 5, 'lent', { k: 'f', r: true, fill: 'sarga', szin: 'amber', op: 0.75, szagg: true }),
  { t: 'kor', k: 'f', r: true, c: [0, 0, 12], sug: 5, szin: 'amber', fill: 'sarga', op: 0.75 },
  { t: 'szak', a: [0, 0, 12], b: J(5, 12), szin: 'red' }, { t: 'old', a: [0, 0, 12], b: J(5, 12), nev: '5', szin: 'red', tav: -26 }, { t: 'meret', a: J(5, 0), b: J(5, 12), nev: '12', tav: -30, szin: 'blue' }]);
// 11. hasonló kockák
const F11 = T.ter({ W: 560, hmax: 420 }, [
  ...racsKocka(1, { fill: 'sarga' }), ...racsKocka(2, { hol: J(2), k: 'n', r: true }),
  { t: 'tx', p: J(0.6, 0), s: 'él: 1', d: [0, 52], m: 40 }, { t: 'tx', k: 'n', r: true, p: J(3.3, 0), s: 'él: 2', d: [0, 56], m: 40 }]);
// 13. két hasonló váza
const VAZA = [[3, 0], [4.6, 4], [2, 9], [2.8, 12]];
const F13 = T.ter({ W: 560, hmax: 480 }, [
  { t: 'forgas', prof: VAZA, fill: 'sarga', szin: 'amber', op: 0.6 }, { t: 'forgas', c: J(16), prof: VAZA.map((p) => p.map((x) => x * 1.5)), fill: 'kek' },
  { t: 'meret', a: J(-4.6, 0), b: J(-4.6, 12), nev: '12 cm', szin: 'amber', tav: 22 }, { t: 'meret', a: J(23, 0), b: J(23, 18), nev: '?', szin: 'blue', tav: -24, m: 44 },
  { t: 'tx', p: J(0, 0), s: '1 liter', d: [0, 54], m: 38 }, { t: 'tx', p: J(16, 0), s: '3,375 liter', d: [0, 60], m: 38 }]);
// 14. nyolc kis golyóból egy nagy
const F14 = T.ter({ W: 600, hmax: 360 }, [
  ...[0, 1, 2, 3].flatMap((i) => [0, 1].map((j) => ({ t: 'gomb', c: J(i * 6.5, -3.3 + j * 6.6), sug: 3, fill: 'sarga', szin: 'amber', op: 0.7, w: 4, egyenlito: false }))),
  { t: 'nyil', k: 'n', r: true, a: J(24, 0), b: J(29, 0), szin: 'szurke', w: 6 }, { t: 'gomb', k: 'n', r: true, c: J(36.5, 0), sug: 6 }]);
// 15. golyó a vízben: pohár r = 6, víz 7 → 8 cm
const F15 = T.ter({ W: 440, hmax: 500 }, [
  T.henger(6, 12, { op: 0.08, fill: 'szurke', szin: 'szurke' }), T.henger(6, 7, { fill: 'viz', szin: 'cyan', op: 0.45, w: 4 }),
  { t: 'forgas', k: 'v', r: true, c: [0, 0, 7], prof: [[6, 0], [6, 1]], fill: 'kek', szin: 'blue', op: 0.7, w: 4, takart: false }, { t: 'gomb', k: 'v', r: true, c: [0, 0, 3], sug: 3, fill: 'szurke', szin: 'ink', op: 0.9, egyenlito: false },
  { t: 'old', k: 'v', r: true, a: J(6, 7), b: J(6, 8), nev: 'x', szin: 'blue', tav: -24, m: 40 }]);
// 17. kapszula: r = 4, m = 12
const F17 = T.ter({ W: 400, hmax: 540 }, [
  ...felgomb([0, 0, 0], 4, 'lent', { fill: 'sarga', szin: 'amber', op: 0.7 }), ...felgomb([0, 0, 12], 4, 'fent', { fill: 'sarga', szin: 'amber', op: 0.7 }), T.henger(4, 12),
  { t: 'meret', a: J(-4, 0), b: J(-4, 12), nev: '12', tav: 30, szin: 'blue' }, { t: 'szak', a: [0, 0, 0], b: J(4, 0), szin: 'red' }, { t: 'old', a: [0, 0, 0], b: J(4, 0), nev: '4', tav: -26, szin: 'red' }]);

module.exports = {
  id: 'erettsegi_14_4_gomb_osszetett_testek',
  course: 'Érettségi · 14. Térgeometria',
  lesson: 'Gömb, összetett és hasonló testek',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a gömb következik, meg az olyan testek, amelyeket több ismert testből raksz össze.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy hengeres dobozba három teniszlabda éppen belefér egymás fölött. Melyik a hosszabb: a doboz magassága, vagy a doboz kerülete?',
      show: [{ t: 'emojik', e: ['🎾', '🎾', '🎾'], at: 0.1 }, { t: 'iras', text: 'magasság vagy kerület?', at: 0.6 }] },
    { say: 'Tippelj, mielőtt számolnál! A legtöbben elsőre rosszul tippelnek. A válasz a videóban lesz.',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: a gömb felszíne és térfogata, az összetett és a kivájt testek, a hasonló testek aránya, és végül az átöntés.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Gömb és félgömb', szo: 'gömb' },
        { html: 'Összetett, kivájt testek', szo: 'összetett' },
        { html: 'Hasonló testek aránya', szo: 'hasonló' },
        { html: 'Átöntés, beolvasztás', szo: 'átöntés' }] } },
    { say: 'Füzetet, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 14. Térgeometria · 14.4', title: 'Gömb, összetett és hasonló testek', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 9-ben volt ilyen feladat. Ez a térgeometria egyik legbiztosabb része.', show: kiemelt('blue', 'Szinte minden feladatsorban', 'A 2020–2026-os 13 középszintű feladatsorból 9-ben.') },
      { say: 'Az első részben rövid kérdés: egy gömb vagy félgömb térfogata, vagy a sugár a térfogatból. Ez 2 pont, és a képlet benne van a függvénytáblázatban.', show: sor('green', '1', 'I. rész: gömb térfogata, sugara; hasonló kockák – 2–3 pont') },
      { say: 'A második részben egy hétköznapi tárgyat kell testekre bontanod: szöget, edényt, bonbonos dobozt.', show: sor('purple', '2', 'II. rész: szög, edény, bonbonos doboz – 6–10 pont') },
      { say: 'És gyakran kapsz két hasonló testet: két labdát vagy két korongot. Itt az arányokkal nagyon sok számolást megspórolsz.', show: sor('amber', '3', 'két hasonló test: labdák, jégkorongok – 5–7 pont') },
      { say: 'A leggyakoribb hiba: sugár helyett az átmérővel számolnak. Mindig nézd meg, melyiket adták meg!', show: jegyzet('Mielőtt számolsz: <b>sugár</b> vagy <b>átmérő</b>?') },
    ] },
    // 3
    { kicker: 'A gömb', title: 'Gömb és síkmetszete', steps: [
      { say: 'A gömb felületén azok a pontok vannak, amelyek egy adott ponttól, a középponttól ugyanolyan messze vannak. Ez a távolság a sugár.',
        show: [T.TR('g', F3, 'gömb az O középponttal', 520), sor('blue', '1', 'gömbfelület: az O-tól R távolságra')] },
      { say: 'Ha egy síkkal elvágod, a metszet mindig kör. Ha a sík átmegy a középponton, a legnagyobb kört kapod, ez a főkör.',
        show: [cs('g', { mutat: ['kor'] }), sor('amber', '2', 'síkmetszet: kör   (középen: főkör)')] },
      { say: 'És itt a kulcs-háromszög: a sík távolsága, a metszetkör sugara és a gömb sugara derékszögű háromszöget alkot. Az átfogó a gömb sugara.',
        show: [cs('g', { mutat: ['h'] }), sor('purple', '3', `${N('d')} + ${N('r')} = ${N('R')}`)] },
      { say: 'Például egy 10 centi sugarú gömböt a középpontjától 6 centire vágsz el. A metszetkör sugarának négyzete 100 mínusz 36, az 64, a sugár tehát 8 centi.',
        show: [lev(N('r'), `${N(10)} − ${N(6)}`, `${N('R')} − ${N('d')}`), lev('', '100 − 36 = 64', '√'), lev('r', '8 cm')] },
      { say: 'Ha elakadsz, rajzold le oldalról! A gömbből kör lesz, a síkból egy húr, és máris síkbeli feladatod van.', show: telj(jegyzet('Oldalnézetben: a gömb egy kör, a sík egy húr. Innen már csak Pitagorasz-tétel.')) },
    ] },
    // 4
    { kicker: 'A gömb', title: 'Felszín és térfogat', steps: [
      { say: 'A két képlet a függvénytáblázatban is benne van. A gömb felszíne 4 r négyzet pi, a térfogata négyharmad r köb pi.',
        show: telj(kiemelt('blue', 'A gömb felszíne és térfogata', `A = 4${N('r')}π          V = ${tort(4, 3)}${K('r')}π`)) },
      { say: 'Így nem kevered össze őket: a felszín négyzetcentiméter, ezért benne r négyzet van. A térfogat köbcentiméter, ezért benne r köb van.',
        show: [T.TR('g', F4, 'gömb, a sugara 6 cm', 440), sor('amber', '💡', `felszín: cm², benne ${N('r')};   térfogat: cm³, benne ${K('r')}`)] },
      { say: 'Példa: a sugár 6 centi. A felszín 4-szer 36 pi, vagyis 144 pi, körülbelül 452,4 négyzetcentiméter. Ez pontosan négy főkör területe.', show: [lev('A', `4 · ${N(6)} · π`, `4${N('r')}π`), lev('', '144π ≈ 452,4 cm²')] },
      { say: 'A térfogat négyharmadszor 216 pi, vagyis 288 pi, körülbelül 904,8 köbcentiméter.', show: [lev('V', `${tort(4, 3)} · ${K(6)} · π`, `${tort(4, 3)}${K('r')}π`, { uj: true }), lev('', '288π ≈ 904,8 cm³')] },
      { say: 'Ha az átmérőt adják meg, először felezd el! Ha 12-vel számolnál 6 helyett, nyolcszor akkora térfogatot kapnál.', show: jegyzet('Átmérő 12 cm ⟶ a sugár 6 cm!') },
    ] },
    // 5
    { kicker: 'A gömb', title: 'Visszafelé: a sugár a térfogatból', steps: [
      { say: 'Most fordítva: egy gömb térfogata 500 köbcentiméter. Mekkora a sugara és a felszíne?', show: [T.TR('g', F5, 'gömb, a térfogata 500 köbcentiméter', 400), lev(`${tort(4, 3)}${K('r')}π`, '500', '· 3')] },
      { say: 'Rendezd r köbre! Szorozz 3-mal: 4 r köb pi egyenlő 1500.', show: lev(`4${K('r')}π`, '1500', ': 4π') },
      { say: 'Aztán ossz 4 pivel. Az r köb körülbelül 119,37.', show: lev(K('r'), `${tort(1500, '4π')} ≈ 119,37`, '∛') },
      { say: 'Köbgyököt vonsz, nem négyzetgyököt! A sugár körülbelül 4,92 centi.', show: [lev('r', KOB('119,37'), '', { jel: '≈' }), lev('', '<b>4,92 cm</b>', '', { jel: '≈' })] },
      { say: 'A felszínhez a pontos sugarat vidd tovább a számológépben. 4 r négyzet pi, körülbelül 304,6 négyzetcentiméter.', show: [lev('A', `4${N('r')}π`, 'a pontos r-rel', { uj: true }), lev('', '<b>304,6 cm²</b>', '', { jel: '≈' })] },
      { say: 'Figyelj a zárójelre a gépen! A nevezőben a 4 pi együtt legyen, különben a gép megszoroz pivel, ahelyett hogy osztana.', show: telj(jegyzet('A számológépen:   ∛( 3 · 500 : <b>( 4 · π )</b> )')) },
      { say: 'Ellenőrzés: négyharmadszor 4,92 a köbön szor pi körülbelül 499. Rendben, a kis eltérés a kerekítés.', show: telj(ELL(`${tort(4, 3)} · 4,92<sup>3</sup> · π ≈ 499 cm³`)) },
    ] },
    // 6
    { kicker: 'Félgömb', title: 'A félgömb: mire figyelj?', steps: [
      { say: 'Vágd ketté a gömböt egy főkör mentén! A félgömb térfogata a gömb térfogatának a fele: kétharmad r köb pi.',
        show: [T.TR('f', F6, 'félgömb, a sugara 5 cm', 480), lev('V', `${tort(2, 3)}${K('r')}π`, 'a gömb fele')] },
      { say: 'Ha a sugár 5 centi, ez kétharmadszor 125 pi, körülbelül 261,8 köbcentiméter.', show: [lev('', `${tort(2, 3)} · ${K(5)} · π`, 'r = 5 cm'), lev('', '261,8 cm³', '', { jel: '≈' })] },
      { say: 'A felszín viszont nem a gömb felszínének a fele! A domború rész valóban a fele, 2 r négyzet pi. De ha a test tömör, a vágásnál ott van még a körlap is.',
        show: [cs('f', { mutat: ['lap'] }), sor('amber', '•', `domború: 2${N('r')}π,   körlap: ${N('r')}π`)] },
      { say: 'A tömör félgömb felszíne tehát 3 r négyzet pi. Itt 75 pi, körülbelül 235,6 négyzetcentiméter.', show: [lev('A', `2${N('r')}π + ${N('r')}π`), lev('', `3${N('r')}π`), lev('', `3 · ${N(5)} · π = 75π`), lev('', '235,6 cm²', '', { jel: '≈' })] },
      { say: 'Kérdezd meg magadtól: tömör, vagy nyitott? Egy félgömb alakú kupolának vagy tálnak csak a domború része számít.', show: telj(jegyzet(`tömör félgömb: 3${N('r')}π          nyitott kupola, tál: 2${N('r')}π`)) },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: teniszlabdák', steps: [
      { say: 'És itt a videó eleji kérdés! Három labda a hengeres dobozban. Legyen a labda sugara r. Ekkora a doboz sugara is.',
        show: [T.TR('t', F7, 'három teniszlabda egy hengeres dobozban', 480), sor('blue', '1', 'labda sugara = doboz sugara = r')] },
      { say: 'A magasság három átmérő, vagyis hatszor r.', show: [cs('t', { mutat: ['m'] }), sor('blue', '2', 'magasság: 3 · 2r = 6r')] },
      { say: 'A kerület 2 r pi. A 2 pi körülbelül 6,28, ez egy kicsivel több, mint 6.', show: [cs('t', { mutat: ['k'] }), sor('red', '3', 'kerület: 2rπ ≈ 6,28r')] },
      { say: 'Tehát a kerület a hosszabb! Pedig a doboz magasnak látszik. Otthon egy cérnával ki is próbálhatod.', show: valasz('a <b>kerület</b> hosszabb') },
      { say: 'És mennyire tele a doboz? A három labda 4 r köb pi, a doboz r négyzet pi szor 6r, az 6 r köb pi. A labdák a doboz kétharmadát töltik ki.',
        show: [lev('3 labda', `3 · ${tort(4, 3)}${K('r')}π = 4${K('r')}π`), lev('doboz', `${N('r')}π · 6r = 6${K('r')}π`), lev('labdák : doboz', `${tort(`4${K('r')}π`, `6${K('r')}π`)} = ${tort(2, 3)}`)] },
      { say: 'Ez bárhány labdára igaz: a gömb mindig a kétharmada annak a hengernek, amelyik éppen körbeveszi.', show: telj(jegyzet('A gömb a köré írt henger térfogatának mindig a <b>kétharmada</b>.')) },
    ] },
    // 8
    { kicker: 'Összetett testek', title: 'Összetett test térfogata', steps: [
      { say: 'Ez egy keljfeljancsi: alul félgömb, rajta egy kúp. A közös sugár 6 centi, a kúp magassága 8 centi. Mekkora a térfogata?',
        show: [T.TR('k', F8, 'keljfeljancsi: félgömb és rajta kúp, r = 6, m = 8', 420), sor('blue', '1', 'bontsd ismert testekre: félgömb + kúp')] },
      { say: 'A félgömb térfogata kétharmadszor 216 pi, ez 144 pi.', show: [lev('V<sub>félgömb</sub>', `${tort(2, 3)} · ${K(6)} · π`, `${tort(2, 3)}${K('r')}π`), lev('', '144π')] },
      { say: 'A kúpé egyharmadszor 36 pi szor 8, ez 96 pi.', show: [lev('V<sub>kúp</sub>', `${tort(1, 3)} · ${N(6)} · π · 8`, `${tort(1, 3)}${N('r')}πm`, { uj: true }), lev('', '96π')] },
      { say: 'A térfogatok egyszerűen összeadódnak: 240 pi, körülbelül 754 köbcentiméter.', show: [lev('V', '144π + 96π = 240π', '', { uj: true }), valasz('V ≈ <b>754 cm³</b>')] },
      { say: 'Hagyd bent a pit az utolsó lépésig! Így csak egyszer kerekítesz, és szebbek a számok is.', show: telj(jegyzet('Számolj π-vel, és csak a végén kerekíts!')) },
    ] },
    // 9
    { kicker: 'Összetett testek', title: 'Összetett test felszíne: a festékes szabály', steps: [
      { say: 'A felszínnél már nem adhatod össze a két felszínt! Képzeld el, hogy festékbe mártod a testet. Csak az számít, ami festékes lesz.',
        show: [T.TR('k', F9, 'keljfeljancsi: félgömb és kúp', 420), sor('amber', '💡', 'mi lesz festékes?   A közös körlap <b>nem</b>!')] },
      { say: 'Festékes a félgömb domború része: 2-szer 36 pi, az 72 pi.', show: lev('félgömb', `2 · ${N(6)} · π = 72π`, `2${N('r')}π`) },
      { say: 'És festékes a kúp palástja. Ehhez az alkotó kell: a sugár és a magasság derékszögű háromszögéből a négyzete 36 plusz 64, az 100. Az alkotó 10.',
        show: [cs('k', { mutat: ['h'] }), lev(N('a'), `${N(6)} + ${N(8)} = 100`, '√', { uj: true }), lev('a', '10 cm')] },
      { say: 'A palást r pi a, vagyis 6-szor 10 pi, az 60 pi.', show: lev('palást', '6 · 10 · π = 60π', 'rπa') },
      { say: 'A felszín összesen 132 pi, körülbelül 414,7 négyzetcentiméter.', show: [lev('A', '72π + 60π', '', { uj: true }), lev('', '132π'), valasz('A ≈ <b>414,7 cm²</b>')] },
      { say: 'A közös körlap se az egyiknél, se a másiknál nem számít, mert belül van. Ez a leggyakoribb hiba az összetett testeknél.', show: telj(jegyzet('Összeillesztésnél: térfogat = összeg, felszín = csak a <b>külső</b> részek összege.')) },
    ] },
    // 10
    { kicker: 'Kivájt testek', title: 'Kivájt test: mit vonsz ki, mit adsz hozzá?', steps: [
      { say: 'Ez egy fa mozsár: egy henger, a sugara 5, a magassága 12 centi. Felül kivájtak belőle egy 5 centi sugarú félgömböt.',
        show: [T.TR('m', F10, 'henger, a tetejéből kivájt félgömbbel', 420), cs('m', { mutat: ['f'] }), sor('blue', '1', 'henger, belőle félgömb kivájva')] },
      { say: 'A térfogat: a hengerből kivonod a félgömböt. 25-ször 12 pi az 300 pi, mínusz kétharmadszor 125 pi. Körülbelül 680,7 köbcentiméter.',
        show: [lev('V', 'henger − félgömb'), lev('', `${N(5)}π · 12 − ${tort(2, 3)} · ${K(5)}π`), lev('', `300π − ${tort(2, 3)} · 125π`), lev('', '<b>680,7 cm³</b>', '', { jel: '≈' })] },
    ] },
    // 11
    { kicker: 'Kivájt testek', title: 'Kivájt test: a felszín', steps: [
      { say: 'És a felszín? Mártsd festékbe! Alul egy körlap, 25 pi. Oldalt a palást, 2-szer 5-ször 12 pi, az 120 pi.', show: [T.TR('m2', F10, 'henger, a tetejéből kivájt félgömbbel', 420), cs('m2', { mutat: ['f'] }), lev('alul', `${N(5)}π = 25π`), lev('palást', '2 · 5 · π · 12 = 120π')] },
      { say: 'Felül a körlap eltűnt, de megjelent a mélyedés belseje: 2-szer 25 pi, az 50 pi. Ezt hozzá kell adni!', show: lev('mélyedés', `2 · ${N(5)} · π = 50π`) },
      { say: 'Összesen 195 pi, körülbelül 612,6 négyzetcentiméter.', show: [lev('A', '25π + 120π + 50π', '', { uj: true }), lev('', '195π'), valasz('A ≈ <b>612,6 cm²</b>')] },
      { say: 'Érdekes: a kivájástól a térfogat csökken, a felszín viszont itt még nőtt is. A tömör henger felszíne csak 170 pi volt.', show: telj(jegyzet('Kivájásnál a térfogatot <b>kivonod</b>, a belső felületet <b>hozzáadod</b>!')) },
    ] },
    // 12
    { kicker: 'Hasonló testek', title: 'Kétszer akkora él: hányszoros térfogat?', steps: [
      { say: 'Itt egy kis kocka. Nagyítsd az élét a kétszeresére! Hányszoros lesz a felszíne és a térfogata?',
        show: [T.TR('h', F11, 'egy 1 élű és egy 2 élű kocka', 560), cs('h', { mutat: ['n'] }), sor('blue', '1', 'az él 2-szeres')] },
      { say: 'Számold meg egy lapon a négyzeteket! Egyből négy lett, mert két irányban is kétszereződött. A felszín négyszeres.', show: sor('amber', '2', `a felszín ${N(2)} = 4-szeres`) },
      { say: 'A nagy kockába pedig 8 kis kocka fér, mert három irányban kétszereződött. A térfogat nyolcszoros.', show: sor('purple', '3', `a térfogat ${K(2)} = 8-szoros`) },
      { say: 'Ez minden hasonló testre igaz, gömbre, kúpra, szoborra is. Ha a hosszak lambdaszorosak, a felszín lambda a négyzetenszeres, a térfogat lambda a köbönszörös.',
        show: telj(kiemelt('blue', 'Hasonló testek', `hossz: λ-szoros      felszín: ${N('λ')}-szeres      térfogat: ${K('λ')}-szörös`)) },
      { say: 'Ha azonos anyagból vannak, a tömegük is a köbbel nő, mert a tömeg a térfogattal arányos.', show: telj(jegyzet(`Azonos anyagnál a <b>tömeg</b> aránya is ${K('λ')}.`)) },
    ] },
    // 13
    { kicker: 'Hasonló testek', title: 'Makett: 1 : 20', steps: [
      { say: 'Egy hajóról 1 a 20-hoz arányú makettet készítettek. A makett hossza 30 centi, a festett felülete 3 négyzetdeciméter, a térfogata fél liter. Mekkora az igazi hajó?',
        show: [fej(['', 'makett', 'arány', 'igazi hajó'], '1.1fr 1fr 1.2fr 1.5fr')] },
      { say: 'A hossz 20-szoros: 30 centi szor 20 az 600 centi, vagyis 6 méter.', show: tabla(['hossz', '30 cm', '· 20', '600 cm = 6 m'], '1.1fr 1fr 1.2fr 1.5fr') },
      { say: 'A felület 20 a négyzeten, azaz 400-szoros: 1200 négyzetdeciméter, ez 12 négyzetméter.', show: tabla(['felület', '3 dm²', `· ${N(20)} = 400`, '1200 dm² = 12 m²'], '1.1fr 1fr 1.2fr 1.5fr') },
      { say: 'A térfogat 20 a köbön, azaz 8000-szeres: 4000 liter. Egy köbméter 1000 liter, tehát ez 4 köbméter.', show: tabla(['térfogat', '0,5 liter', `· ${K(20)} = 8000`, '4000 liter = 4 m³'], '1.1fr 1fr 1.2fr 1.5fr') },
      { say: 'Jegyezd meg a váltószámokat is: egy négyzetméter 100 négyzetdeciméter, egy köbméter 1000 köbdeciméter, és egy köbdeciméter pontosan egy liter.', show: telj(kiemelt('green', 'Mértékegység-ellenőrzés', '1 m² = 100 dm²      1 m³ = 1000 dm³      1 dm³ = 1 liter')) },
    ] },
    // 14
    { kicker: 'Hasonló testek', title: 'Visszafelé: a térfogatból a magasság', steps: [
      { say: 'Két hasonló váza. A kicsi 1 literes és 12 centi magas, a nagy 3,375 literes. Milyen magas a nagy váza?',
        show: [T.TR('v', F13, 'két hasonló váza, 1 liter és 3,375 liter', 560), lev(K('λ'), '3,375 : 1', 'térfogatok aránya'), lev('', '3,375', '∛')] },
      { say: 'A térfogatok aránya a köb. Hogy a hosszak arányát megkapd, köbgyököt kell vonnod. Az eredmény 1,5.', show: lev('λ', `${KOB('3,375')} = 1,5`) },
      { say: 'A nagy váza tehát másfélszer olyan magas: 18 centi.', show: [lev('magasság', '12 · 1,5', '', { uj: true }), valasz('<b>18 cm</b>')] },
      { say: 'És mennyivel több máz kell rá kívül? A felületek aránya 1,5 a négyzeten, az 2,25. Kétszer és negyedszer annyi.', show: sor('amber', '•', `felület: ${N('1,5')} = 2,25-szoros`) },
      { say: 'Az út tehát mindig a hossz arányán át vezet: térfogatból köbgyökkel vissza a hosszra, onnan négyzettel a felszínre.', show: telj(jegyzet(`térfogatarány  ⟶  ∛  ⟶  λ  ⟶  ${N('λ')}  ⟶  felszínarány`)) },
    ] },
    // 15
    { kicker: 'Átöntés', title: 'Beolvasztás: a térfogat megmarad', steps: [
      { say: 'Beolvasztasz 8 darab 3 centi sugarú golyót, és egyetlen nagy golyót öntesz belőlük. Mekkora lesz a sugara?',
        show: [T.TR('b', F14, 'nyolc kis golyó, mellette egy nagy', 600), cs('b', { mutat: ['n'] }), sor('blue', '1', 'a térfogat megmarad: 8-szoros')] },
      { say: 'Minden gömb hasonló minden gömbhöz. A térfogat 8-szoros, ezért a sugár köbgyök 8-szoros, vagyis kétszeres. A nagy golyó sugara 6 centi.', show: [lev(K('λ'), '8', '∛'), lev('λ', '2'), lev('R', '2 · 3 = 6 cm')] },
      { say: 'A felszín viszont nem marad meg! A nagy golyóé négyszerese egy kicsiének, de előtte nyolc kicsi volt. Tehát a fele lett.', show: sor('amber', '2', 'felszín: 8 helyett 4 kis golyónyi') },
      { say: 'Most a nagy golyóból öntsünk egy 4 centi sugarú hengert! A gömb térfogata 288 pi, a hengeré 16 pi szor m.', show: lev('16π · m', '288π', ': 16π', { uj: true }) },
      { say: 'Osztunk 16 pivel. A pi kiesik, 288 osztva 16-tal az 18. A henger 18 centi magas lesz.', show: [lev('m', '288 : 16'), valasz('m = <b>18 cm</b>')] },
    ] },
    // 16
    { kicker: 'Átöntés', title: 'Golyó a vízben', steps: [
      { say: 'Egy 6 centi sugarú hengeres edényben 7 centi magasan áll a víz. Beleteszel egy 3 centi sugarú acélgolyót. Mennyivel emelkedik a víz?',
        show: [T.TR('w', F15, 'hengeres edény 7 cm magas vízzel', 420), cs('w', { mutat: ['v'] }), sor('amber', '💡', 'a golyó a saját térfogatát szorítja ki')] },
      { say: 'A golyó térfogata négyharmadszor 27 pi, vagyis 36 pi. Ennyi víz kerül feljebb.', show: lev('V<sub>golyó</sub>', `${tort(4, 3)} · ${K(3)} · π = 36π`) },
      { say: 'Ez a víz egy 6 centi sugarú, x magasságú hengert tölt meg: 36 pi x.', show: [lev(`${N(6)} · π · x`, '36π', '', { uj: true }), lev('36π · x', '36π', ': 36π')] },
      { say: 'Osztunk 36 pivel, és x egyenlő 1: pontosan 1 centit emelkedik. A golyó 6 centi magas, a víz el is lepi.', show: valasz('x = <b>1 cm</b>') },
      { say: 'És mennyi a golyó tömege, ha egy köbcentiméter acél 7,8 gramm? Tömeg egyenlő sűrűség szor térfogat: 7,8-szor 36 pi, körülbelül 882 gramm.', show: [lev('tömeg', '7,8 · 36π', 'sűrűség · térfogat', { uj: true }), lev('', '882 g', '', { jel: '≈' })] },
      { say: 'Figyelj a mértékegységre! Ha a sűrűség gramm per köbcentiméter, akkor a térfogat köbcentiméterben kell.', show: telj(jegyzet('g/cm³ mellé cm³ kell. Ha mm-ben vagy dm-ben adták meg az adatot, előbb válts át!')) },
    ] },
    // 17
    { kicker: 'Tipikus hibák', title: 'Igaz vagy hamis?', steps: [
      { say: 'Nézzünk négy állítást! Döntsd el magadban, mielőtt kimondom! Az első: ha egy gömb sugara háromszoros, a térfogata kilencszeres. Hamis. A felszíne kilencszeres, a térfogata 27-szeres.',
        show: hamis(`3-szoros sugár ⟶ 9-szeres térfogat   (felszín: 9, térfogat: ${K(3)} = 27)`) },
      { say: 'A második: bármely két gömb hasonló. Gondold végig! Egy gömböt egyetlen adat, a sugár határoz meg. Ez igaz, ugyanúgy, mint a kockáknál.', show: igaz('Bármely két gömb hasonló.') },
      { say: 'A harmadik: bármely két henger is hasonló. Ez hamis. Egy pénzérme és egy ceruza is henger, mégsem egymás nagyításai. A sugár és a magasság aránya is egyezzen!', show: hamis('Bármely két henger hasonló.   (érme – ceruza)') },
      { say: 'A negyedik: ha egy hengerre ráillesztesz egy félgömböt, a felszíneket összeadod. Hamis, mert a közös körlapokat ki kell hagyni.', show: hamis('Összeillesztésnél a felszínek összeadódnak.   (a közös lap belül van)') },
      { say: 'Ha mind a négyet tudtad, a legtipikusabb hibákat már biztosan elkerülöd.', show: jegyzet('Három kérdés: sugár vagy átmérő? nyitott vagy zárt? négyzet vagy köb?') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy gyógyszerkapszula hengeres része 12 milliméter hosszú, a sugara 4 milliméter, és mindkét végén egy félgömb van. Mekkora a térfogata és a felszíne? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [T.TR('k', F17, 'kapszula: 12 mm hosszú henger, két végén 4 mm sugarú félgömb', 380), { t: 'feladat', n: 0, szint: 2, html: 'Egy kapszula 12 mm hosszú, 4 mm sugarú hengerből és a két végén egy-egy félgömbből áll.\nMekkora a térfogata és a felszíne?' }, telj(SZUNET().show)] },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: a kapszula', steps: [
      { say: 'A trükk: a két félgömb együtt egy teljes gömb. Így csak egy hengert és egy gömböt kell számolnod.', show: [T.TR('k', F17, 'kapszula', 380), sor('amber', '💡', 'két félgömb = egy gömb')] },
      { say: 'A henger térfogata 16-szor 12 pi, az 192 pi. A gömbé négyharmadszor 64 pi. Együtt körülbelül 871 köbmilliméter.', show: [lev('V', 'henger + gömb'), lev('', `${N(4)}π · 12 + ${tort(4, 3)} · ${K(4)}π`), lev('', `192π + ${tort(4, 3)} · 64π`), lev('', '<b>871,3 mm³</b>', '', { jel: '≈' })] },
      { say: 'A felszín: a henger palástja 2-szer 4-szer 12 pi, az 96 pi. A gömb felszíne 4-szer 16 pi, az 64 pi.', show: [lev('palást', '2 · 4π · 12 = 96π', '2rπ · m', { uj: true }), lev('gömb', `4 · ${N(4)}π = 64π`, `4${N('r')}π`)] },
      { say: 'A felszín tehát 160 pi, körülbelül 502,7 négyzetmilliméter. Körlap sehol nincs, mert mindkettő belül van.', show: [lev('A', '96π + 64π = 160π'), valasz('A ≈ <b>502,7 mm²</b>')] },
      { say: 'Ha neked 603 körüli jött ki, akkor a két belső körlapot is hozzáadtad.', show: jegyzet('603 mm²? A két belső körlap nem kell!') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A gömb felszíne 4 r négyzet pi, a térfogata négyharmad r köb pi.', show: sor('blue', '1', `gömb:  A = 4${N('r')}π,   V = ${tort(4, 3)}${K('r')}π`) },
      { say: 'A tömör félgömb felszíne 3 r négyzet pi, mert a körlap is számít.', show: sor('amber', '2', `tömör félgömb:  A = 3${N('r')}π,   V = ${tort(2, 3)}${K('r')}π`) },
      { say: 'Összetett testnél a térfogatokat összeadod vagy kivonod, a felszínnél pedig azt nézed, mi lenne festékes.', show: sor('green', '3', 'összetett test: térfogat + vagy −;   felszín: ami festékes lenne') },
      { say: 'Hasonló testeknél a hossz lambda, a felszín lambda a négyzeten, a térfogat lambda a köbön.', show: sor('purple', '4', `hasonló testek:  λ,  ${N('λ')},  ${K('λ')};   átöntésnél a térfogat megmarad`) },
      { say: 'A következő videóban igazi érettségi feladatokon gyakorolsz: lesz labda, jégkorong és acélszög. Ügyes voltál, szia!', show: eredmeny('Hossz, felszín, térfogat: λ, λ², λ³! 💪') },
    ] },
  ],
};
