// Érettségi · 13. Vektorok és koordinátageometria · 13.4 A kör egyenlete, kör és egyenes · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/13-koordinatageometria-vektorok/04-kor-egyenlete (theory.tsx, examples.tsx); weboldal-kulcs: e-kor-egyenlete.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas. Az érintő és a két kör helyzete: ../emelt_tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak134.js és a közös ../../koordgeo.js.
const { sor, lev, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const { koord, GR, kor, korR, pont, pontN, uton, sugar, KE, E, N, kk, pt } = require('../abrak134');

const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

// 3. a kör egyenletének születése
const F3 = koord({ x: [-4, 8], y: [-5, 7], W: 560 }, [
  kor([2, 1], 5), { t: 'befogok', k: 'bf', r: true, a: [2, 1], b: [5, 5], nx: 'x − 2', ny: 'y − 1' },
  sugar([2, 1], [5, 5], '5', { k: 'r' }), pont([2, 1], 'K', 'lb'), { t: 'pont', k: 'p', r: true, p: [5, 5], nev: 'P(x; y)', d: 'j', dd: 66, m: 34 }]);
// 4. középpont és sugár leolvasása
const F4 = koord({ x: [-1, 9], y: [-8, 2], W: 540, kihagyX: [1, 7] }, [
  kor([4, -3], 4), sugar([4, -3], [8, -3], '4', { k: 'r' }), pont([4, -3], 'K', 'l', { k: 'k' })]);
// 5. középpont és egy pont
const F5 = koord({ x: [-9, 7], y: [-4, 10], W: 600, kihagyY: [2, 4] }, [
  { t: 'befogok', k: 'bf', r: true, a: [4, 1], b: [-2, 3] }, sugar([-2, 3], [4, 1], 'r', { k: 'bf' }), korR('kor', [-2, 3], Math.sqrt(40)),
  pont([-2, 3], 'K', 'f'), pont([4, 1], 'P', 'j', { m: 30 })]);
// 6. átmérő
const F6 = koord({ x: [-5, 7], y: [-7, 5], W: 560, kihagyX: [2] }, [
  { t: 'szak', a: [-3, 2], b: [5, -4], szin: 'blue', w: 6 }, sugar([1, -1], [-3, 2], '5', { k: 'r', masik: true }), korR('kor', [1, -1], 5),
  pont([-3, 2], 'A', 'fj', { m: 30 }), pont([5, -4], 'B', 'lb', { m: 30 }), pont([1, -1], 'K', 'fj', { k: 'k', szin: 'purple' })]);
// 7. a tengelyeket érintő körök
const F7 = koord({ x: [-7, 8], y: [-2, 7], W: 640, kihagyX: [4, -3] }, [
  korR('a', [4, 3], 3), sugar([4, 3], [4, 0], '3', { k: 'a' }), pont([4, 3], 'K', 'f'),
  korR('b', [-3, 4], 3, { szin: 'green' }), sugar([-3, 4], [0, 4], '3', { k: 'b' }), pont([-3, 4], 'L', 'l')]);
// 10. pontok a körhöz képest
const F10 = koord({ x: [-7, 5], y: [-2, 9], W: 560 }, [
  kor([-2, 3], Math.sqrt(20)), pontN([-2, 3], 'K', 'f'), pont([0, 7], 'A', 'fj', { m: 30 }), pont([-3, 1], 'B', 'f', { m: 30 }), pont([3, 5], 'C', 'f', { m: 30 }),
  { t: 'pont', k: 'a', r: true, p: [0, 7], szin: 'amber', pr: 13 }, { t: 'pont', k: 'b', r: true, p: [-3, 1], szin: 'green', pr: 13 }, { t: 'pont', k: 'c', r: true, p: [3, 5], szin: 'red', pr: 13 }]);
// 11. tengelymetszetek
const F11 = koord({ x: [-4, 8], y: [-9, 3], W: 560, kihagyX: [-2, 6], kihagyY: [-8] }, [
  kor([2, -3], 5), pont([2, -3], 'K', 'l'), pont([6, 0], '', 'fj', { k: 'x', szin: 'blue', m: 28 }), pont([-2, 0], '', 'fb', { k: 'x', szin: 'blue', m: 30 }),
  { t: 'pont', k: 'y', r: true, p: [0, -3 + Math.sqrt(21)], szin: 'red', nev: '1,58', d: 'fj', dd: 40, m: 30 }, { t: 'pont', k: 'y', r: true, p: [0, -3 - Math.sqrt(21)], szin: 'red', nev: '−7,58', d: 'lb', dd: 46, m: 30 }]);
// 12. a fejtörő: az adótorony
const F12 = koord({ x: [-2, 10], y: [-3, 9], W: 560 }, [
  korR('kor', [4, 3], 5, { fill: 'lila', op: 0.25 }), uton([0, 0], [8, 0], { k: 'ut' }), sugar([4, 3], [8, 0], '5', { k: 'r' }), sugar([4, 3], [0, 0], '5', { k: 'r', masik: false }),
  pont([4, 3], 'K', 'f'), { t: 'pont', k: 'ut', r: true, p: [0, 0], szin: 'green', pr: 10 }, { t: 'pont', k: 'ut', r: true, p: [8, 0], szin: 'green', pr: 10 }, { t: 'tx', p: [9, 0], s: 'út', szin: '#5a6478', d: [0, -24], m: 34 }]);
// 13. hány közös pont?
const m13 = [1 - Math.sqrt(14) / 2, 1 + Math.sqrt(14) / 2];
const F13 = koord({ x: [-4, 7], y: [-4, 7], W: 560, kihagyX: [3, -3], kihagyY: [3, -3] }, [
  kor([0, 0], 3), { t: 'egyenes', k: 'a', r: true, n: [1, 1, 2], szin: 'green', nev: 'e', nx: 5, nd: [20, -18] }, ...m13.map((x) => ({ t: 'pont', k: 'a', r: true, p: [x, 2 - x], szin: 'green', pr: 10 })),
  { t: 'egyenes', k: 'b', r: true, n: [0, 1, 3], szin: 'amber', nev: 'f', nx: -3.5, nd: [0, -24] }, { t: 'pont', k: 'b', r: true, p: [0, 3], szin: 'amber', pr: 10 },
  { t: 'egyenes', k: 'c', r: true, n: [1, 1, 6], szin: 'red', nev: 'g', nx: 5, nd: [20, -18] }]);
// 14. metszéspontok
const F14 = koord({ x: [-5, 7], y: [-4, 8], W: 560, kihagyX: [-2] }, [
  kor([1, 2], 5), { t: 'egyenes', n: [1, -1, -2], nev: 'e', nx: 5.6, nd: [-20, -14] }, pontN([1, 2], 'K', 'lj'),
  uton([-3, -1], [4, 6], { k: 'h', w: 9 }), pont([4, 6], 'A', 'j', { k: 'm', szin: 'green', m: 30 }), pont([-3, -1], 'B', 'j', { k: 'm', szin: 'green', m: 30 })]);
// 16. Most te jössz: megoldás
const F16 = koord({ x: [-6, 6], y: [-5, 7], W: 560, kihagyY: [-4] }, [
  korR('kor', [0, 1], 5), { t: 'egyenes', k: 'e', r: true, n: [2, -1, 4], nev: 'e', ny: 6.4, nd: [22, 0] }, sugar([0, 1], [3, 5], 'r', { k: 'kor' }), pont([0, 1], 'K', 'b', { m: 30 }), pont([3, 5], 'P', 'fb', { m: 30 }),
  uton([0, -4], [4, 4], { k: 'h', w: 9 }), pont([4, 4], 'A', 'j', { k: 'm', szin: 'green', m: 28 }), pont([0, -4], 'B', 'fb', { k: 'm', szin: 'green', m: 28 })]);

const bh = (s) => `<span style="white-space:nowrap;margin-left:-400px">${s}</span>`;   // hosszú bal, illetve jobb oldal egy sorban
const jh = (s) => `<span style="white-space:nowrap;margin-right:-400px">${s}</span>`;

module.exports = {
  id: 'erettsegi_13_4_kor_egyenlete',
  course: 'Érettségi · 13. Vektorok és koordinátageometria',
  lesson: 'A kör egyenlete, kör és egyenes',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a kör egyenletéről lesz szó: hogyan lehet egy egész kört egyetlen sorban leírni.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy adótorony a térképen a 4; 3 pontban áll, és 5 kilométerre ér el a jele. Az országút az x tengely mentén fut.',
      show: [{ t: 'emojik', e: ['📡', '🚗'], at: 0.1 }, { t: 'iras', text: 'torony: (4; 3), hatósugár: 5 km', at: 0.5 }] },
    { say: 'Hány kilométeren van térerőd, ha végigmész az úton? Tippelj, a válasz a videóban lesz!',
      show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: a kör egyenlete, a középpont és a sugár leolvasása, a teljes négyzetté alakítás, és hogy hol metszi egymást egy kör és egy egyenes.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A kör egyenlete', szo: 'kör egyenlete' },
        { html: 'Középpont, sugár leolvasása', szo: 'leolvasása' },
        { html: 'Teljes négyzetté alakítás', szo: 'négyzetté' },
        { html: 'Kör és egyenes', szo: 'metszi' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 13. Vektorok és koordinátageometria · 13.4', title: 'A kör egyenlete, kör és egyenes', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 6-ban kérték a kör egyenletét.', show: kiemelt('blue', 'Majdnem minden második feladatsorban', 'A 2020–2026-os 13 középszintű feladatsorból 6-ban.') },
      { say: 'Az első részben rövid a kérdés: írd fel a kör egyenletét, vagy olvasd le belőle a középpontot és a sugarat.', show: sor('green', '1', 'I. rész: egyenlet felírása, középpont és sugár leolvasása – 2–4 pont') },
      { say: 'A második részben jönnek a metszéspontok, például a tengelyekkel, vagy egy háromszög köré írt köre.', show: sor('purple', '2', 'II. rész: metszéspontok, háromszög köré írt köre – 5–8 pont') },
      { say: 'Jó hír: mindig ugyanaz a két adat kell, a középpont és a sugár. Ha ez megvan, kész az egyenlet.', show: sor('amber', '3', 'két adat kell: a <b>középpont</b> és a <b>sugár</b>') },
      { say: 'A két leggyakoribb hiba a rossz előjel, és hogy a jobb oldalra a sugár kerül a négyzete helyett. Ma mindkettőre kapsz egy gyors ellenőrzést.', show: jegyzet('A két leggyakoribb hiba: rossz előjel, és r² helyett r!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Honnan jön a kör egyenlete?', steps: [
      { say: 'A kör azoknak a pontoknak a halmaza, amelyek a középponttól adott távolságra vannak. Itt a középpont K 2; 1, a sugár 5.',
        show: [GR('k', F3, 'a K(2; 1) középpontú, 5 sugarú kör', 560), sor('blue', '1', `${pt('K', 2, 1)},   r = 5`)] },
      { say: 'Legyen P x; y egy tetszőleges pont a körön. A K-tól vízszintesen x mínusz 2, függőlegesen y mínusz 1 a különbség.',
        show: [cs('k', { mutat: ['p', 'bf'] }), sor('blue', '2', `${pt('P', 'x', 'y')} a körön:   KP = 5`)] },
      { say: 'Ez egy derékszögű háromszög, az átfogója a sugár. Jöhet a Pitagorasz-tétel: x mínusz 2 a négyzeten, plusz y mínusz 1 a négyzeten egyenlő 5 a négyzeten, vagyis 25.',
        show: [cs('k', { mutat: ['r'] }), sor('purple', '3', `Pitagorasz:\n${KE(2, 1, 25)}`)] },
      { say: 'Ennyi az egész! A kör egyenlete a két pont távolsága, négyzetre emelve. Ami a körön van, az teljesíti, ami nincs rajta, az nem.', show: sor('green', '!', 'a körön lévő pontok teljesítik,\na többi pont nem') },
      { say: 'Általánosan: ha a középpont K u; v, és a sugár r, akkor x mínusz u a négyzeten, plusz y mínusz v a négyzeten egyenlő r négyzet.',
        show: telj(kiemelt('blue', 'A kör egyenlete', `${pt('K', 'u', 'v')},  sugár: r          ${KE('u', 'v', N('r'))}`)) },
    ] },
    // 4
    { kicker: 'Leolvasás', title: 'Középpont és sugár az egyenletből', steps: [
      { say: 'Most fordítva: adott az egyenlet, x mínusz 4 a négyzeten, plusz y plusz 3 a négyzeten egyenlő 16. Hol a középpont?',
        show: [GR('l', F4, 'egy kör a koordináta-rendszerben', 540), sor('blue', '❓', KE(4, -3, 16))] },
      { say: 'Kérdezd meg: melyik számnál lesz nulla a zárójel? Az x mínusz 4 a 4-nél, az y plusz 3 a mínusz 3-nál. A középpont tehát 4; mínusz 3.',
        show: [cs('l', { mutat: ['k'] }), sor('purple', '1', `x − 4 = 0,   y + 3 = 0\n⟶   ${pt('K', 4, -3)}`)] },
      { say: 'A jobb oldalon a sugár négyzete áll: r négyzet egyenlő 16. Gyököt vonok, és mivel a sugár pozitív, r egyenlő 4.',
        show: [cs('l', { mutat: ['r'] }), lev(N('r'), '16', '√,  r &gt; 0'), lev('r', '√16 = 4')] },
      { say: 'Még egy: x plusz 1 a négyzeten, plusz y négyzet egyenlő 7. A középpont mínusz 1; 0, a sugár gyök 7.',
        show: sor('green', '2', `${KE(-1, 0, 7)}\n⟶   ${pt('K', -1, 0)},   r = √7`) },
      { say: 'Ha a középpont az origó, akkor egészen rövid az alak: x négyzet plusz y négyzet egyenlő r négyzet.',
        show: telj(eredmeny(`Origó középpontú kör:   ${E(`${N('x')} + ${N('y')} = ${N('r')}`)}`)) },
    ] },
    // 5
    { kicker: 'Felírás', title: 'Középpont és egy pont a körön', steps: [
      { say: 'Írjuk fel annak a körnek az egyenletét, amelynek a középpontja mínusz 2; 3, és átmegy a P 4; 1 ponton!',
        show: [GR('p', F5, 'a K(−2; 3) és a P(4; 1) pont', 600), sor('blue', '❓', `${pt('K', -2, 3)},   ${pt('P', 4, 1)} rajta van`)] },
      { say: 'A középpont megvan, a sugár hiányzik. A sugár a K és a P távolsága: 6-ot lépsz vízszintesen, 2-t függőlegesen.',
        show: [cs('p', { mutat: ['bf'] }), sor('blue', '1', `${N('r')} = ${N('KP')} = ${N('6')} + ${N('(−2)')} = 40`)] },
      { say: 'Gyököt vonni nem is kell, mert az egyenletben úgyis az r négyzet szerepel!', show: sor('amber', '!', `gyökvonás nem kell: az egyenletbe ${N('r')} kerül`) },
      { say: 'Behelyettesítünk: x plusz 2 a négyzeten, plusz y mínusz 3 a négyzeten egyenlő 40.',
        show: [cs('p', { mutat: ['kor'] }), valasz(KE(-2, 3, 40))] },
      { say: 'Ellenőrzés: a P-nek teljesítenie kell. 4 plusz 2 a négyzeten 36, 1 mínusz 3 a négyzeten 4, összesen 40. Jó!', show: ELL(E('36 + 4 = 40 ✓')) },
    ] },
    // 6
    { kicker: 'Felírás', title: 'Az átmérő két végpontjából', steps: [
      { say: 'Most egy átmérő két végpontja adott: A mínusz 3; 2, és B 5; mínusz 4.',
        show: [GR('a', F6, 'az A(−3; 2) és a B(5; −4) pont, az AB szakasz', 560), sor('blue', '❓', `AB átmérő: ${pt('A', -3, 2)}, ${pt('B', 5, -4)}`)] },
      { say: 'A középpont az átmérő felezőpontja. Mínusz 3 plusz 5 fele az 1, 2 mínusz 4 fele a mínusz 1.',
        show: [cs('a', { mutat: ['k'] }), sor('purple', '1', `K = (${tort('−3 + 5', 2)}; ${tort('2 + (−4)', 2)}) = ${kk(1, -1)}`)] },
      { say: 'A sugár a KA távolság: 4 négyzet plusz 3 négyzet az 25, tehát r egyenlő 5.', show: [cs('a', { mutat: ['r'] }), sor('purple', '2', `${N('r')} = ${N('KA')} = ${N('4')} + ${N('3')} = 25`)] },
      { say: 'Az egyenlet: x mínusz 1 a négyzeten, plusz y plusz 1 a négyzeten egyenlő 25.', show: [cs('a', { mutat: ['kor'] }), valasz(KE(1, -1, 25))] },
      { say: 'Vigyázz: ha az AB hosszát számolod ki, az az átmérő, vagyis 10! Azt felezni kell, mielőtt négyzetre emeled.', show: jegyzet('AB = 10 az <b>átmérő</b>!   r = 10 : 2 = 5') },
    ] },
    // 7
    { kicker: 'Felírás', title: 'Ha a kör érint egy tengelyt', steps: [
      { say: 'Előfordul, hogy a sugár helyett ennyit mondanak: a kör érinti az x tengelyt. Legyen a középpont K 4; 3.',
        show: [GR('t', F7, 'a K(4; 3) és az L(−3; 4) pont'), sor('blue', '❓', `${pt('K', 4, 3)}, a kör érinti az x tengelyt`)] },
      { say: 'Akkor a sugár pont akkora, amilyen magasan a középpont van a tengely fölött. Ez a második koordináta: 3.',
        show: [cs('t', { mutat: ['a'] }), sor('purple', '1', `r = 3   ⟶\n${KE(4, 3, 9)}`)] },
      { say: 'Az L mínusz 3; 4 középpontú kör az y tengelyt érinti. Most az első koordináta számít, de a sugár pozitív: 3.',
        show: [cs('t', { mutat: ['b'] }), sor('green', '2', `${pt('L', -3, 4)}, az y tengelyt érinti: r = 3\n${KE(-3, 4, 9)}`)] },
      { say: 'Ha elbizonytalanodsz, mindig rajzolj! A vázlaton azonnal látszik, melyik koordináta a sugár.',
        show: telj(kiemelt('blue', 'Tengelyt érintő kör', 'az x tengelyt érinti: r = |v|          az y tengelyt érinti: r = |u|')) },
    ] },
    // 8
    { kicker: 'Átalakítás', title: 'Teljes négyzetté alakítás', steps: [
      { say: 'Néha kibontva kapod meg a kört: x négyzet plusz y négyzet, mínusz 6x, plusz 4y, mínusz 12 egyenlő 0. Így nem látszik a középpont. Először a számot viszem át: mindkét oldalhoz hozzáadok 12-t.',
        show: lev(bh(E(`${N('x')} + ${N('y')} − 6x + 4y − 12`)), '0', '+ 12') },
      { say: 'Egymás mellé teszem az x-es tagokat, aztán az y-osokat. Most mindkét zárójelben felezd meg az x, illetve az y együtthatóját, és a fele négyzetét add hozzá! A mínusz 6 fele mínusz 3, a négyzete 9. A 4 fele 2, a négyzete 4.',
        show: lev(bh(E(`(${N('x')} − 6x) + (${N('y')} + 4y)`)), '12', '+ 9,  + 4') },
      { say: 'De mindkét oldalhoz hozzá kell adni! A bal oldalon így két teljes négyzet áll össze, a jobb oldalon 12 plusz 9 plusz 4.',
        show: lev(bh('<span style="font-size:.84em">' + E(`(${N('x')} − 6x + <b>9</b>) + (${N('y')} + 4y + <b>4</b>)`) + '</span>'), E('12 + <b>9</b> + <b>4</b>')) },
      { say: 'És már ott is vannak a teljes négyzetek: x mínusz 3 a négyzeten, plusz y plusz 2 a négyzeten egyenlő 25.',
        show: lev(bh(KE(3, -2)), '25') },
      { say: 'A középpont 3; mínusz 2, a sugár 5.', show: valasz(`${pt('K', 3, -2)},   r = 5`) },
      { say: 'Tipikus hiba, hogy a 9-et és a 4-et csak a bal oldalhoz írod hozzá. Akkor a sugár gyök 12 lenne, és minden további lépés elromlik.',
        show: jegyzet('A 9 és a 4 a <b>jobb oldalhoz</b> is kell! (25, nem 12)') },
    ] },
    // 9
    { kicker: 'Gondolkodj!', title: 'Igaz vagy hamis?', steps: [
      { say: 'Négy állítás, döntsd el mindegyiket, mielőtt kimondom! Első: az x plusz 5 a négyzeten plusz y mínusz 1 a négyzeten egyenlő 9 kör középpontja mínusz 5; 1. Az x plusz 5 a mínusz 5-nél nulla, tehát ez igaz.',
        show: igaz(`${KE(-5, 1, 9)}   középpontja ${kk(-5, 1)}.`) },
      { say: 'Második: ugyanennek a körnek a sugara 9. A jobb oldalon a sugár négyzete áll, a sugár 3. Ez hamis.', show: hamis('Ugyanennek a körnek a sugara 9.') },
      { say: 'Harmadik: a 2x négyzet plusz 2y négyzet mínusz 8x egyenlő 10 is egy kör egyenlete. Oszd el 2-vel: x négyzet plusz y négyzet mínusz 4x egyenlő 5, vagyis x mínusz 2 a négyzeten plusz y négyzet egyenlő 9. Ez egy kör, tehát igaz.',
        show: igaz(`${E(`2${N('x')} + 2${N('y')} − 8x = 10`)}   egy kör egyenlete.`) },
      { say: 'Negyedik: az x négyzet plusz y négyzet mínusz 4x plusz 2y plusz 8 egyenlő 0 is kör. Átalakítva a jobb oldalon mínusz 3 marad. Két négyzet összege viszont nem lehet negatív, egyetlen pont sincs rajta. Ez hamis.',
        show: hamis(`${E(`${N('x')} + ${N('y')} − 4x + 2y + 8 = 0`)}   egy kör egyenlete.`) },
      { say: 'Tehát két dolgot nézz: az x négyzet és az y négyzet együtthatója egyforma legyen, és átalakítás után a jobb oldal pozitív legyen!',
        show: eredmeny('Kör, ha a jobb oldal pozitív: r² &gt; 0') },
    ] },
    // 10
    { kicker: 'Pont és kör', title: 'Rajta, belül vagy kívül?', steps: [
      { say: 'Adott egy kör és három pont. Az ábráról sejthető, de számolással kell eldönteni. A recept: írd be a pontot a bal oldalba, és hasonlítsd a jobb oldalhoz!',
        show: [GR('h', F10, 'a kör és az A, B, C pont', 560), sor('blue', '❓', KE(-2, 3, 20))] },
      { say: 'Az A 0; 7: 2 a négyzeten 4, 4 a négyzeten 16, összesen 20. Pont egyenlő, az A rajta van a körön.',
        show: [cs('h', { mutat: ['a'] }), sor('amber', 'A', `${N('2')} + ${N('4')} = 20   ⟶   a körön van`)] },
      { say: 'A B mínusz 3; 1: mínusz 1 a négyzeten 1, mínusz 2 a négyzeten 4, összesen 5. Kisebb 20-nál, tehát a B a körön belül van.',
        show: [cs('h', { mutat: ['b'] }), sor('green', 'B', `${N('(−1)')} + ${N('(−2)')} = 5 &lt; 20   ⟶   belül van`)] },
      { say: 'A C 3; 5: 5 a négyzeten 25, 2 a négyzeten 4, összesen 29. Nagyobb 20-nál, a C kívül van.',
        show: [cs('h', { mutat: ['c'] }), sor('red', 'C', `${N('5')} + ${N('2')} = 29 &gt; 20   ⟶   kívül van`)] },
      { say: 'Miért működik? Mert a bal oldal a középponttól mért távolság négyzete. Az egész körlapot tehát egy kisebb vagy egyenlő jellel írhatod le.',
        show: telj(eredmeny(`Körlap:   ${KE('u', 'v')} ≤ ${N('r')}`)) },
    ] },
    // 11
    { kicker: 'Metszéspontok', title: 'Hol metszi a kör az x tengelyt?', steps: [
      { say: 'Hol metszi ez a kör a tengelyeket? A középpontja 2; mínusz 3, a sugara 5.',
        show: [GR('x', F11, 'a K(2; −3) középpontú, 5 sugarú kör', 560), sor('blue', '❓', KE(2, -3, 25))] },
      { say: 'Az x tengely minden pontjának a második koordinátája nulla. Írd be: y egyenlő 0! A 0 plusz 3 a négyzeten az 9, tehát x mínusz 2 a négyzeten plusz 9 egyenlő 25. Kivonok 9-et.',
        show: [lev(E(`${N('(x − 2)')} + 9`), '25', '− 9'), lev(N('(x − 2)'), '16', '√,  2 eset')] },
      { say: 'Gyökvonásnál két eset van. Az első: x mínusz 2 egyenlő 4. Hozzáadok 2-t: x egyenlő 6.',
        show: [lev('x − 2', '4', '+ 2', { uj: true, tone: 'purple' }), lev('x', '6', null, { tone: 'purple' })] },
      { say: 'A második: x mínusz 2 egyenlő mínusz 4, vagyis x egyenlő mínusz 2. A két metszéspont 6; 0 és mínusz 2; 0.',
        show: [lev('x − 2', '−4', '+ 2', { uj: true, tone: 'green' }), lev('x', '−2', null, { tone: 'green' }), cs('x', { mutat: ['x'] }), valasz(`${kk(6, 0)},   ${kk(-2, 0)}`)] },
    ] },
    // 12
    { kicker: 'Metszéspontok', title: 'Hol metszi a kör az y tengelyt?', steps: [
      { say: 'Az y tengelyen x egyenlő 0. A 0 mínusz 2 négyzete 4, tehát 4 plusz y plusz 3 a négyzeten egyenlő 25. Kivonok 4-et: marad 21.',
        show: [GR('x', F11, 'a K(2; −3) középpontú, 5 sugarú kör', 560), cs('x', { mutat: ['x'] }), lev(E(`4 + ${N('(y + 3)')}`), '25', '− 4'), lev(N('(y + 3)'), '21', '√,  2 eset')] },
      { say: 'A gyökvonás után az egyik eset: y plusz 3 egyenlő gyök 21. Kivonok 3-at: y körülbelül 1,58.',
        show: [lev('y + 3', '√21', '− 3', { uj: true, tone: 'purple' }), lev('y', '√21 − 3 ≈ 1,58', null, { tone: 'purple' })] },
      { say: 'A másik: y plusz 3 egyenlő mínusz gyök 21, ebből y körülbelül mínusz 7,58.',
        show: [lev('y + 3', '−√21', '− 3', { uj: true, tone: 'green' }), lev('y', jh('−√21 − 3 ≈ −7,58'), null, { tone: 'green' }), cs('x', { mutat: ['y'] })] },
      { say: 'Ne felejtsd el a negatív gyököt! Ha csak a pluszt írod le, elveszíted a metszéspontok felét.', show: telj(jegyzet('x tengely: y = 0;   y tengely: x = 0.   És mindig <b>két</b> gyök: + és −!')) },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: az adótorony', steps: [
      { say: 'És itt a videó eleji kérdés! A torony a 4; 3 pontban áll, a jele 5 kilométerre ér el. Ahol van térerő, az egy körlap.',
        show: [GR('t', F12, 'a torony a K(4; 3) pontban, az út az x tengely', 560), cs('t', { mutat: ['kor'] }), sor('blue', '1', `térerő:   ${KE(4, 3)} ≤ 25`)] },
      { say: 'Az úton y egyenlő 0. A 0 mínusz 3 négyzete 9, tehát x mínusz 4 a négyzeten plusz 9 legfeljebb 25. Kivonok 9-et: x mínusz 4 a négyzeten legfeljebb 16.',
        show: [cs('t', { mutat: ['r'] }), lev(E(`${N('(x − 4)')} + 9`), '25', '− 9', { jel: '≤' }), lev(N('(x − 4)'), '16', '√', { jel: '≤' })] },
      { say: 'Egy szám négyzete akkor legfeljebb 16, ha a szám mínusz 4 és 4 között van. Tehát x mínusz 4 legalább mínusz 4 és legfeljebb 4. Hozzáadok 4-et: az x 0 és 8 között van.',
        show: [lev('−4 ≤ x − 4', '4', '+ 4', { jel: '≤' }), cs('t', { mutat: ['ut'] }), lev('0 ≤ x', '8', null, { jel: '≤' })] },
      { say: 'Az úton 8 kilométeren van térerő. Ha 10-et tippeltél, az az átmérő! Annyi csak akkor lenne, ha a torony az út mellett állna.', show: valasz('<b>8 km</b>-en van térerő') },
      { say: 'Ellenőrzés: a toronyból az útra bocsátott merőleges 3, a sugár 5, a fél szakasz Pitagorasz-tétellel 4. Kétszer 4 az 8.', show: ELL('2 · √(5² − 3²) = 2 · 4 = 8 ✓') },
    ] },
    // 14
    { kicker: 'Kör és egyenes', title: 'Hány közös pontjuk lehet?', steps: [
      { say: 'Egy körnek és egy egyenesnek 2, 1 vagy 0 közös pontja lehet. A kör most x négyzet plusz y négyzet egyenlő 9.',
        show: [GR('n', F13, 'az origó középpontú, 3 sugarú kör', 560), sor('blue', '❓', `${E(`${N('x')} + ${N('y')} = 9`)}:   0, 1 vagy 2 közös pont`)] },
      { say: 'Az e egyenes: x plusz y egyenlő 2, vagyis y egyenlő 2 mínusz x. Ezt írom be a körbe az y helyére. Felbontom a zárójelet, és kivonok 9-et: 2x négyzet mínusz 4x mínusz 5 egyenlő 0.',
        show: [cs('n', { mutat: ['a'] }), lev(E(`${N('x')} + ${N('(2 − x)')}`), '9', 'zárójelbontás', { tone: 'green' }), lev(E(`2${N('x')} − 4x + 4`), '9', '− 9', { tone: 'green' }), lev(E(`2${N('x')} − 4x − 5`), '0', null, { tone: 'green' })] },
      { say: 'A diszkrimináns 16 plusz 40, vagyis 56. Pozitív: két közös pont van, az egyenes szelő.',
        show: [lev('D', E(`${N('(−4)')} − 4 · 2 · (−5) = 56`), null, { tone: 'green' }), sor('green', 'e', 'D &gt; 0   ⟶   szelő')] },
      { say: 'Az f egyenes: y egyenlő 3. Beírva x négyzet plusz 9 egyenlő 9, kivonok 9-et: x négyzet egyenlő 0. Ez egyetlen megoldás, az egyenes érintő.',
        show: [cs('n', { mutat: ['b'] }), lev(E(`${N('x')} + ${N('3')}`), '9', '− 9', { tone: 'amber' }), lev(N('x'), '0', null, { tone: 'amber' }), sor('amber', 'f', 'egy megoldás   ⟶   érintő')] },
    ] },
    // 15
    { kicker: 'Kör és egyenes', title: 'Amikor nincs közös pont', steps: [
      { say: 'A g egyenes: x plusz y egyenlő 6, vagyis y egyenlő 6 mínusz x. Beírom a körbe, felbontom a zárójelet, és kivonok 9-et: 2x négyzet mínusz 12x plusz 27 egyenlő 0.',
        show: [GR('n', F13, 'az origó középpontú, 3 sugarú kör', 560), cs('n', { mutat: ['a', 'b', 'c'] }), lev(E(`${N('x')} + ${N('(6 − x)')}`), '9', 'zárójelbontás', { tone: 'red' }), lev(E(`2${N('x')} − 12x + 36`), '9', '− 9', { tone: 'red' }), lev(E(`2${N('x')} − 12x + 27`), '0', null, { tone: 'red' })] },
      { say: 'A diszkrimináns 144 mínusz 216, vagyis mínusz 72. Negatív: nincs közös pont, az egyenes elkerüli a kört.',
        show: [lev('D', E(`${N('12')} − 4 · 2 · 27 = −72`), null, { tone: 'red' }), sor('red', 'g', 'D &lt; 0   ⟶   nincs közös pont')] },
      { say: 'Vagyis a behelyettesítés után a diszkrimináns előjele mondja meg, hány közös pont van.', show: telj(eredmeny('D &gt; 0: két pont     D = 0: egy pont     D &lt; 0: nincs')) },
    ] },
    // 16
    { kicker: 'Kör és egyenes', title: 'A metszéspontok kiszámítása', steps: [
      { say: 'Jöjjön egy teljes példa! A kör középpontja 1; 2, a sugara 5, az egyenes y egyenlő x plusz 2.',
        show: [GR('m', F14, 'a kör és az y = x + 2 egyenes', 560), sor('blue', '❓', `${KE(1, 2, 25)}\ny = x + 2`)] },
      { say: 'Az y helyére írd be az x plusz 2-t! Az y mínusz 2-ből pont x lesz, így x mínusz 1 a négyzeten plusz x négyzet egyenlő 25.',
        show: lev(E(`${N('(x − 1)')} + ${N('x')}`), '25', 'zárójelbontás') },
      { say: 'Felbontom a zárójelet, és összevonok: 2x négyzet mínusz 2x plusz 1 egyenlő 25. Kivonok 25-öt, aztán osztok 2-vel: x négyzet mínusz x mínusz 12 egyenlő 0.',
        show: [lev(E(`2${N('x')} − 2x + 1`), '25', '− 25'), lev(E(`2${N('x')} − 2x − 24`), '0', ': 2'), lev(E(`${N('x')} − x − 12`), '0', 'megoldóképlet')] },
      { say: 'A megoldóképletben a gyökjel alatt 1 plusz 48, vagyis 49 áll, a gyöke 7.',
        show: lev('x<sub>1,2</sub>', `${tort('1 ± √(1 + 48)', 2)} = ${tort('1 ± 7', 2)}`) },
      { say: 'Az egyik gyök 8 fele, vagyis 4. A másik mínusz 6 fele, vagyis mínusz 3.',
        show: [lev('x<sub>1</sub>', `${tort(8, 2)} = 4`, null, { uj: true, tone: 'purple' }), lev('x<sub>2</sub>', `${tort('−6', 2)} = −3`, null, { tone: 'purple' })] },
    ] },
    // 17
    { kicker: 'Kör és egyenes', title: 'A metszéspontok és a húr', steps: [
      { say: 'Az y-t mindig az egyenes egyenletéből számold, vagyis y egyenlő x plusz 2! 4 plusz 2 az 6, mínusz 3 plusz 2 az mínusz 1.',
        show: [GR('m', F14, 'a kör és az y = x + 2 egyenes', 560), lev('y<sub>1</sub>', '4 + 2 = 6'), lev('y<sub>2</sub>', '−3 + 2 = −1')] },
      { say: 'A metszéspontok tehát A 4; 6 és B mínusz 3; mínusz 1.',
        show: [cs('m', { mutat: ['m'] }), valasz(`${pt('A', 4, 6)},   ${pt('B', -3, -1)}`)] },
      { say: 'A húr hossza a két pont távolsága: 7 négyzet plusz 7 négyzet, gyök 98, körülbelül 9,90. Az átmérő 10, a húr ennél rövidebb, tehát hihető.',
        show: [cs('m', { mutat: ['h'] }), sor('green', '•', 'AB = √(7² + 7²) = √98 ≈ 9,90')] },
      { say: 'Ha az x-et a kör egyenletébe írnád vissza, két y-t kapnál, és az egyik hamis lenne.', show: telj(jegyzet('Az y-t az <b>egyenes</b> egyenletéből számold vissza, ne a körből!')) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy kör középpontja a K 0; 1 pont, és a kör átmegy a P 3; 5 ponton. a) Írd fel a kör egyenletét! b) Hol metszi a kört az y egyenlő 2x mínusz 4 egyenes? c) Milyen hosszú a húr? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Egy kör középpontja ${pt('K', 0, 1)}, és átmegy a ${pt('P', 3, 5)} ponton.\na)  Írd fel a kör egyenletét!\nb)  Hol metszi a kört az   ${E('y = 2x − 4')}   egyenes?\nc)  Milyen hosszú a körből kimetszett húr?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: kör, egyenes, húr', steps: [
      { say: 'A sugár négyzete a KP távolság négyzete: 3 négyzet plusz 4 négyzet, 25.',
        show: [GR('s', F16, 'a K(0; 1) és a P(3; 5) pont', 560), cs('s', { mutat: ['kor'] }), sor('blue', 'a', `${N('r')} = 25:   ${KE(0, 1, 25)}`)] },
      { say: 'Beírom az y helyére a 2x mínusz 4-et. Az y mínusz 1-ből 2x mínusz 5 lesz. Felbontom a zárójelet, és összevonok: 5x négyzet mínusz 20x plusz 25 egyenlő 25.',
        show: [cs('s', { mutat: ['e'] }), lev(E(`${N('x')} + ${N('(2x − 5)')}`), '25', 'zárójelbontás'), lev(E(`5${N('x')} − 20x + 25`), '25', '− 25')] },
      { say: 'Kivonok 25-öt: 5x négyzet mínusz 20x egyenlő 0. Kiemelek 5x-et. A szorzat akkor nulla, ha valamelyik tényezője nulla: x egyenlő 0, vagy x egyenlő 4.',
        show: [lev(E(`5${N('x')} − 20x`), '0', 'kiemelés'), lev('5x(x − 4)', '0'), lev('x<sub>1</sub>', '0', null, { uj: true, tone: 'purple' }), lev('x<sub>2</sub>', '4', null, { tone: 'purple' })] },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Megoldás: a metszéspontok és a húr', steps: [
      { say: 'Az y-t az egyenesből számolom, vagyis y egyenlő 2x mínusz 4. Ha x egyenlő 0, akkor y mínusz 4, ha x egyenlő 4, akkor y 8 mínusz 4, az 4.',
        show: [GR('s', F16, 'a K(0; 1) és a P(3; 5) pont', 560), cs('s', { mutat: ['kor', 'e'] }), lev('y<sub>1</sub>', '2 · 0 − 4 = −4'), lev('y<sub>2</sub>', '2 · 4 − 4 = 4')] },
      { say: 'A metszéspontok tehát 4; 4 és 0; mínusz 4.', show: [cs('s', { mutat: ['m'] }), valasz(`${pt('A', 4, 4)},   ${pt('B', 0, -4)}`)] },
      { say: 'A húr hossza gyök 16 plusz 64, gyök 80, körülbelül 8,94.', show: [cs('s', { mutat: ['h'] }), sor('green', 'c', 'AB = √(4² + 8²) = √80 ≈ 8,94')] },
      { say: 'Ha az 5x négyzet mínusz 20x-et x-szel osztottad, elveszett az x egyenlő 0 megoldás. Osztás helyett emelj ki!', show: telj(jegyzet('x-szel osztani tilos: elveszik az x = 0 gyök!')) },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A kör egyenletéhez két adat kell: a középpont és a sugár négyzete.', show: sor('blue', '1', `${KE('u', 'v', N('r'))},      középpont: ${pt('K', 'u', 'v')}`) },
      { say: 'Leolvasásnál kérdezd meg, melyik számnál nulla a zárójel, és a jobb oldalból vonj gyököt!', show: sor('purple', '2', `leolvasás: ${KE(-3, 5, 16)}   ⟶   ${pt('K', -3, 5)},   r = 4`) },
      { say: 'Kibontott alaknál teljes négyzetté alakítasz, és mindkét oldalhoz hozzáadod a négyzeteket.', show: sor('amber', '3', 'teljes négyzetté alakítás: a fele négyzetét <b>mindkét</b> oldalhoz') },
      { say: 'Metszéspontnál behelyettesítesz. Az x tengelyen y egyenlő 0, az y tengelyen x egyenlő 0, egyenesnél az y-t írod be.', show: sor('green', '4', 'metszéspont: behelyettesítés   ⟶   másodfokú egyenlet   ⟶   két gyök') },
      { say: 'És mindig készíts vázlatot! A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Középpont és r² – ennyi az egész! 💪') },
    ] },
  ],
};
