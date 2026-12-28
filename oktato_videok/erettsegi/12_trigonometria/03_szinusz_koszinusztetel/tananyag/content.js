// Érettségi · 12. Trigonometria · 12.3 Szinusztétel, koszinusztétel, terület · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/12-trigonometria/03-szinusz-koszinusztetel (theory.tsx, examples.tsx); weboldal-kulcs: e-szinusz-koszinusztetel.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas. A tételek bizonyítása: ../emelt_tananyag.
// Visszautalás: derékszögű háromszög – 12.1; tompaszög szinusza, koszinusza – 12.2; Pitagorasz-tétel – 11.2.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18. Ábrák: ../abrak123.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const H = require('../abrak123');

const telj = (e) => ({ ...e, teljes: true });
const EGY = (s) => `<span style="display:inline-block;width:0;white-space:nowrap">${s}</span>`;   // hosszú jobb oldal egy sorban, az egyenlőségjelek maradnak egymás alatt
const N = (x) => `${x}<sup>2</sup>`;
const GR = (id, svg, leiras, w = 600) => ({ ...A.abra(id, svg, leiras), bal: true, w });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const { sok, csucs, old, szog, ker, sz, seged, der, r } = H;

// 6. dia: a szinusztétel két oldal–szög párja; 7. dia: egy oldal és két szög
const P7 = H.aas(14.97, 50, 75);
const F7 = H.rajz({ pontok: P7, e: [sok('A B C'), old('B C', '14 cm', 'kek', { o: 60 }), old('A C', 'b = ?', 'piros', { o: 56 }), old('A B', 'c = ?', 'piros'),
  szog('B A C', '50°', 'kek'), szog('A B C', '75°', 'kek'), r('g', [szog('A C B', '55°', 'lila', { ivr: 40, tav: 18 })]), ker('A C', 'b'), ker('A B', 'c'), csucs('A B C')] });
// 11. dia: a tó
const P11 = { C: [0, 0], ...(() => { const q = H.sas(150, 120, 60); return { B: q.B, A: q.A }; })() };
const F11 = H.rajz({ pontok: P11, kozep: [70, 30], e: [
  { t: 'raw', html: (X) => { const [x, y] = X([106, 56]); return `<ellipse cx="${x}" cy="${y}" rx="92" ry="66" fill="#bfe3f7" stroke="#6db7de" stroke-width="4" transform="rotate(48 ${x} ${y})"/>`; } },
  sz('C B', 'kek'), sz('C A', 'kek'), seged('A B', 'piros', { w: 5 }), szog('B C A', '60°', 'sarga', { ivr: 56 }),
  old('C B', '150 m', 'kek', { o: 0, d: [0, 32] }), old('C A', '120 m', 'kek', { o: 0, d: [-54, -14] }), ker('A B'), csucs('A B C')] });
// 12. dia: 7, 9, 12
const F12 = H.rajz({ pontok: H.sss(7, 9, 12), e: [sok('A B C'), old('B C', '7', 'kek', { m: 42 }), old('A C', '9', 'kek', { m: 42 }), old('A B', '12', 'kek', { m: 42 }),
  r('ker', [{ t: 'sz', p: 'A B', c: 'piros', w: 9 }]), r('ker', [szog('A C B', 'γ', 'piros', { ivr: 44 })]), csucs('A B C')] });
// 14. dia: négyszög átlóval
const B0 = [10, 0], D0 = H.pol([0, 0], 60, 6), irBD = Math.atan2(D0[1], D0[0] - 10) * 180 / Math.PI;
const P14 = { A: [0, 0], B: B0, D: D0, C: H.pol(B0, irBD - 50, 7) };
const F14 = H.rajz({ pontok: P14, e: [sok('A B C D', 'szurke'), r('h1', [sok('A B D', 'kek', { c: 'kek', op: 0.7 })]), r('h2', [sok('B C D', 'sarga', { c: 'sarga', op: 0.7 })]), sok('A B C D', 'none'),
  old('A B', '10 cm'), old('A D', '6 cm', 'kek', { o: 44 }), old('B C', '7 cm', 'kek', { o: 44 }), szog('B A D', '60°', 'kek'), r('e', [seged('B D', 'piros', { w: 6 }), old('B D', 'e', 'piros', { o: 0, d: [-16, 26], m: 42 })]),
  szog('D B C', '50°', 'sarga', { ivr: 44 }), csucs('A B C D')] });

module.exports = {
  id: 'erettsegi_12_3_szinusz_koszinusztetel',
  course: 'Érettségi · 12. Trigonometria',
  lesson: 'Szinusztétel, koszinusztétel, terület',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a szinusztétel és a koszinusztétel jön: ezekkel bármilyen háromszöget ki tudsz számolni, nem csak a derékszögűt.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy tó két partján áll egy-egy fa. Átúszni nem akarsz. Te 120 méterre állsz az egyiktől, 150 méterre a másiktól, és 60 fokos szögben látod őket. Milyen messze van egymástól a két fa?',
      show: [{ t: 'emojik', e: ['🌳', '🌊', '🌳'], at: 0.1 }, { t: 'iras', text: '120 m, 150 m, 60°: a két fa távolsága?', at: 0.6 }] },
    { say: 'A választ a videó közben kiszámoljuk, méterre pontosan, úszás nélkül.',
      show: { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.2 } },
    { say: 'Ma ezekről lesz szó: a háromszög területe két oldalból és egy szögből, a szinusztétel, a koszinusztétel, és hogy mikor melyik kell.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Terület szinusszal', szo: 'területe' }, { html: 'Szinusztétel', szo: 'szinusztétel' },
        { html: 'Koszinusztétel', szo: 'koszinusztétel' }, { html: 'Mikor melyik kell?', szo: 'mikor' }] } },
    { say: 'Füzetet, tollat, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 12. Trigonometria · 12.3', title: 'Szinusztétel, koszinusztétel, terület', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az elmúlt évek 13 középszintű feladatsorából 8-ban volt szinusz- vagy koszinusztétel. Ez az egyik legbiztosabb téma.', show: kiemelt('blue', '13 feladatsorból 8-ban', 'Szinusztétel, koszinusztétel vagy a szinuszos területképlet.') },
      { say: 'Az első részben 3 pontos rövid kérdés: egy háromszög hiányzó oldala vagy szöge.', show: sor('green', '1', 'I. rész: hiányzó oldal vagy szög – 3 pont') },
      { say: 'A második részben paralelogramma, trapéz vagy négyszög: egy átlóval háromszögekre bontod, és máris tudsz számolni.', show: sor('purple', '2', 'II. rész: paralelogramma, trapéz, négyszög átlóval – 4–8 pont') },
      { say: 'A képletek benne vannak a függvénytáblában. Neked azt kell tudnod, mikor melyiket használd.', show: sor('amber', '3', 'a képlet a függvénytáblában van, a <b>választás</b> a te dolgod') },
      { say: 'Mielőtt elkezded: a számológéped fok módban legyen! Ezt a D vagy a DEG jel mutatja. Próba: szinusz 30 fok egyenlő 0,5.', show: jegyzet('Számológép: fok mód (DEG)! Próba: sin 30° = 0,5') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Ki kivel van szemben?', steps: [
      { say: 'A háromszög csúcsai A, B, C, az oldalai kis a, b, c, a szögei alfa, béta, gamma. A szabály: ami azonos betű, az szemben van egymással.',
        show: [GR('j', H.jeloles(), 'háromszög, az egymással szemközti oldalak és szögek azonos színnel', 640), sor('purple', '!', 'azonos betű ⟶ <b>szemben</b> vannak')] },
      { say: 'Az a oldallal szemben van az alfa, az A csúcsnál.', show: [cs('j', { mutat: ['pa'] }), sor('blue', 'a', 'a = BC   ⟷   α')] },
      { say: 'A b oldallal szemben a béta, a c oldallal szemben a gamma.', show: [cs('j', { mutat: ['pb', 'pc'] }), sor('green', 'b', 'b = AC   ⟷   β,      c = AB   ⟷   γ')] },
      { say: 'És egy hasznos ellenőrzés: a nagyobb oldallal szemben mindig nagyobb szög van.', show: jegyzet('Nagyobb oldallal szemben nagyobb szög van!') },
      { say: 'Minden feladatot ezzel kezdj: rajzolj, írd rá az adatokat, és nézd meg, mi van szemben mivel.', show: telj(eredmeny('Rajz ⟶ adatok ⟶ mi van szemben mivel?')) },
    ] },
    // 4
    { kicker: 'Terület', title: 'Terület két oldalból és a közbezárt szögből', steps: [
      { say: 'Egy háromszög két oldala 12 és 9 centi, a közbezárt szögük 40 fok. Mennyi a területe? A magasság hiányzik.',
        show: [GR('t', H.terulet(12, 9, 40), 'háromszög 12 és 9 cm-es oldallal, köztük 40 fokos szög, behúzható magasság'), sor('blue', '1', 'a = 12 cm,   b = 9 cm,   γ = 40°')] },
      { say: 'Húzzuk be! Kaptál egy derékszögű háromszöget, az átfogója 9. A magasság a 40 fokkal szemközti befogó, ezért szinusz 40 fok egyenlő m per 9. Mindkét oldalt szorozzuk 9-cel.',
          show: [cs('t', { mutat: ['m'] }), lev('sin 40°', tort('m', 9), '· 9')] },
      { say: 'A magasság tehát 9-szer szinusz 40 fok, körülbelül 5,79 centi.', show: [lev('m', '9 · sin 40°'), lev('m', '5,79 cm', null, { jel: '≈' })] },
      { say: 'A terület alapszor magasság per kettő: 12-ször 9-szer szinusz 40 fok, per 2, körülbelül 34,7 négyzetcenti.',
        show: valasz(`T = ${tort('12 · 9 · sin 40°', 2)} ≈ <b>34,7 cm²</b>`) },
      { say: 'Általában: a terület két oldal szorzata, szorozva a közbezárt szög szinuszával, per 2.', show: telj(eredmeny(`T = ${tort('a · b · sin γ', 2)}`)) },
      { say: 'A kulcsszó: közbezárt! A szög a két oldal közös csúcsánál legyen.', show: telj(jegyzet('A szög a két oldal <b>között</b> legyen!')) },
    ] },
    // 5
    { kicker: 'Terület', title: 'Tompaszögnél is működik?', steps: [
      { say: 'Mi történik, ha a szög tompa? Legyen a két oldal 10 és 7, a szög 130 fok. A magasság most a háromszögön kívülre esik.',
        show: [GR('t', H.terulet(10, 7, 130), 'tompaszögű háromszög 10 és 7 cm-es oldallal, köztük 130 fok, a magasság kívül van'), cs('t', { mutat: ['m'] }), sor('blue', '1', 'a = 10 cm,   b = 7 cm,   γ = 130°')] },
      { say: 'A kis derékszögű háromszögben a kiegészítő szög van: 180 mínusz 130, vagyis 50 fok. A magasság 7-szer szinusz 50 fok.',
        show: sor('red', '2', 'm = 7 · sin 50°   (50° = 180° − 130°)') },
      { say: 'A 12.2-es videóból tudod: a kiegészítő szögek szinusza egyenlő. Szinusz 130 ugyanannyi, mint szinusz 50. A képlet tehát változatlan.',
        show: sor('purple', '3', 'sin 130° = sin 50° ≈ 0,766') },
      { say: 'A terület: 10-szer 7-szer szinusz 130 fok, per 2, körülbelül 26,8 négyzetcenti.', show: valasz(`T = ${tort('10 · 7 · sin 130°', 2)} ≈ <b>26,8 cm²</b>`) },
      { say: 'A paralelogramma két ilyen háromszög, ezért ott nem kell felezni: a terület a-szor b-szer szinusz gamma.', show: telj(jegyzet('Paralelogramma: T = a · b · sin γ   (nincs felezés!)')) },
    ] },
    // 6
    { kicker: 'Szinusztétel', title: 'A szinusztétel', steps: [
      { say: 'Írjuk fel ugyanannak a háromszögnek a területét kétféleképpen! Egyszer b-vel, c-vel és alfával, egyszer a-val, c-vel és bétával. A kettő egyenlő. Szorozzuk mindkét oldalt 2-vel!',
          show: lev(tort('b · c · sin α', 2), tort('a · c · sin β', 2), '· 2') },
      { say: 'A c mindkét oldalon szorzó, osszunk vele! Marad: b szinusz alfa egyenlő a szinusz béta.', show: [lev('b · c · sin α', 'a · c · sin β', ': c'), lev('b · sin α', 'a · sin β', ': (sin α · sin β)')] },
      { say: 'Most osszunk mindkét szinusszal: b per szinusz béta egyenlő a per szinusz alfa. És ugyanez igaz a c-re és a gammára is. Ez a szinusztétel.',
          show: [lev(tort('b', 'sin β'), tort('a', 'sin α')), eredmeny(`${tort('a', 'sin α')} = ${tort('b', 'sin β')} = ${tort('c', 'sin γ')}`)] },
      { say: 'Szavakkal: minden oldal osztva a szemközti szög szinuszával ugyanannyi.', show: kiemelt('blue', 'Szinusztétel', 'Az oldal és a <b>vele szemközti</b> szög szinuszának hányadosa mindhárom párnál ugyanannyi.') },
      { say: 'Mikor használd? Ha van egy teljes párod: egy oldal és a vele szemközti szög. És még egy adat a másik párból.', show: jegyzet('Kell egy teljes pár: egy oldal <b>és</b> a szemközti szöge.') },
    ] },
    // 7
    { kicker: 'Szinusztétel', title: 'Oldal számítása szinusztétellel', steps: [
      { say: 'Egy háromszög egyik oldala 14 centi, a szemközti szöge 50 fok, egy másik szöge 75 fok. Mekkora a többi oldal?',
        show: [GR('f', F7, 'háromszög 50 és 75 fokos szöggel, a 14 cm-es oldal az 50 fokossal szemben'), sor('blue', '1', 'teljes pár:   14 cm ⟷ 50°')] },
      { say: 'A b oldal a 75 fokkal van szemben. Az ismeretlent írd a számlálóba: b per szinusz 75 egyenlő 14 per szinusz 50. Mindkét oldalt szorozzuk szinusz 75-tel.',
          show: [cs('f', { mutat: ['b'] }), lev(tort('b', 'sin 75°'), tort(14, 'sin 50°'), '· sin 75°')] },
      { say: 'A b egyenlő 14-szer szinusz 75, per szinusz 50, körülbelül 17,7 centi.', show: [lev('b', tort('14 · sin 75°', 'sin 50°')), lev('b', '<b>17,7 cm</b>', null, { jel: '≈' })] },
      { say: 'A c-hez a szemközti szög kell. A harmadik szög 180 mínusz 50 mínusz 75, vagyis 55 fok. Megint a teljes párral írjuk fel, és szorzunk szinusz 55-tel.',
          show: [cs('f', { mutat: ['g', 'c'] }), lev('γ', EGY('180° − 50° − 75° = 55°'), null, { uj: true, tone: 'green' }), lev(tort('c', 'sin 55°'), tort(14, 'sin 50°'), '· sin 55°', { tone: 'green' })] },
      { say: 'A c egyenlő 14-szer szinusz 55, per szinusz 50, körülbelül 15 centi.', show: [lev('c', tort('14 · sin 55°', 'sin 50°'), null, { tone: 'green' }), lev('c', '<b>15,0 cm</b>', null, { jel: '≈', tone: 'green' })] },
      { say: 'Ellenőrzés: a szögek sorrendje 50, 55, 75, az oldalaké 14, 15, 17,7. Nagyobb szöggel szemben nagyobb oldal, stimmel.', show: telj(ELL('50° &lt; 55° &lt; 75°   és   14 &lt; 15,0 &lt; 17,7 ✓')) },
    ] },
    // 8
    { kicker: 'Szinusztétel', title: 'Szög számítása: vigyázz, két megoldás lehet!', steps: [
      { say: 'Most szöget keresünk. Az egyik oldal 7 centi, a szemközti szög 40 fok, a másik oldal 10 centi. Mekkora a 10-essel szemközti béta? A szinuszok legyenek felül, és szorozzunk 10-zel!',
          show: [GR('k', H.ketMegoldas(10, 7, 40), 'egy 40 fokos szög, a szárán 10 cm, a szemközti oldal 7 cm: két háromszög is megfelel', 640), lev(tort('sin β', 10), tort('sin 40°', 7), '· 10')] },
      { say: 'Szinusz béta egyenlő 10-szer szinusz 40, per 7, körülbelül 0,9183. A szöget a szinusz visszakeresésével kapjuk: a számológép szerint béta 66,7 fok.',
          show: [cs('k', { mutat: ['h1'] }), lev('sin β', tort('10 · sin 40°', 7)), lev('sin β', '0,9183', 'sin⁻¹', { jel: '≈' }), lev('β₁', '66,7°', null, { jel: '≈' })] },
      { say: 'De van egy tompaszög is, aminek ugyanennyi a szinusza: 180 mínusz 66,7, vagyis 113,3 fok. Nézd: a 7 centis oldal átlendülhet a másik oldalra is!',
          show: [cs('k', { mutat: ['iv', 'h2'] }), lev('β₂', EGY('180° − 66,7° = 113,3°'), null, { jel: '≈', uj: true, tone: 'amber' })] },
      { say: 'Melyik jó? Itt mindkettő, mert 40 plusz 113,3 még kisebb 180-nál. Két különböző háromszög van.', show: valasz('β ≈ <b>66,7°</b> vagy <b>113,3°</b>') },
      { say: 'Mikor nincs két megoldás? Ha a keresett szög a rövidebb oldallal van szemben. Az nem lehet tompa, mert a nagyobb oldallal szemben van a nagyobb szög.',
        show: telj(jegyzet('Rövidebb oldallal szemben <b>nem</b> lehet tompaszög. Ezt a mondatot írd is le!')) },
    ] },
    // 9
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben egy háromszög két oldala 6 és 9 centi, a közbezárt szög 150 fok. Mennyi a területe? A b) részben az egyik oldal 20 centi, a szemközti szög 80 fok. Mekkora a 35 fokos szöggel szemközti oldal? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
          show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'a)  Két oldal 6 cm és 9 cm, a közbezárt szög 150°.   T = ?\nb)  A 20 cm-es oldallal szemközti szög 80°.   Mekkora a 35°-os szöggel szemközti oldal?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben két oldal és a közbezárt szög van. A terület 6-szor 9-szer szinusz 150, per 2. A szinusz 150 egyenlő 0,5, így 27-szer 0,5, vagyis 13,5 négyzetcenti.',
          show: [lev('T', tort('6 · 9 · sin 150°', 2)), lev('T', '27 · 0,5 = <b>13,5 cm²</b>')] },
      { say: 'A b) részben megvan a teljes pár: 20 és 80 fok. Felírjuk a szinusztételt, és mindkét oldalt szorozzuk szinusz 35-tel.',
          show: lev(tort('a', 'sin 35°'), tort(20, 'sin 80°'), '· sin 35°', { uj: true, tone: 'green' }) },
      { say: 'A keresett oldal 20-szor szinusz 35, per szinusz 80, körülbelül 11,6 centi. A 35 fok kisebb a 80-nál, a 11,6 is kisebb a 20-nál: jó!',
          show: [lev('a', tort('20 · sin 35°', 'sin 80°'), null, { tone: 'green' }), lev('a', '<b>11,6 cm</b>', null, { jel: '≈', tone: 'green' })] },
      { say: 'Ha az a) részben mínusz jött ki, vagy a b)-ben valami furcsa szám, a számológéped radián módban van!', show: jegyzet('Furcsa vagy negatív eredmény? Nézd meg: fok módban vagy?') },
    ] },
    // 10
    { kicker: 'Koszinusztétel', title: 'Pitagorasz-tétel – bármilyen szögre', steps: [
      { say: 'A szinusztételhez teljes pár kell. De mi van, ha csak két oldal és a közbezárt szög adott? Legyen a két oldal 10 és 6. Ha a szög 90 fok, jön a Pitagorasz-tétel: c négyzet egyenlő 136.',
        show: [telj(A.abra('h', H.haromCos(10, 6), 'három háromszög 10 és 6 cm-es oldallal: 60, 90 és 120 fokos közbezárt szöggel')), cs('h', { mutat: ['s1', 'c1'] }), sor('green', '90°', `${N('c')} = ${N(10)} + ${N(6)} = 136`)] },
      { say: 'Csukjuk össze a két oldalt 60 fokra! A harmadik oldal rövidebb lesz, tehát a 136-ból le kell vonni valamit. Ez a valami: 2-szer a-szor b-szer koszinusz gamma. Itt 120-szor 0,5, vagyis 60, marad 76.',
          show: [cs('h', { mutat: ['s0', 'c0'] }), lev(N('c'), EGY('136 − 2 · 10 · 6 · cos 60°'), null, { uj: true }), lev(N('c'), '136 − 60 = 76')] },
      { say: 'Most nyissuk ki 120 fokra! A koszinusz 120 mínusz 0,5, a levonásból hozzáadás lesz. 136 plusz 60 az 196, ennek a gyöke 14: a harmadik oldal pontosan 14.',
          show: [cs('h', { mutat: ['s2', 'c2'] }), lev(N('c'), EGY('136 − 2 · 10 · 6 · (−0,5)'), null, { uj: true, tone: 'red' }), lev(N('c'), '136 + 60 = 196', '√', { tone: 'red' }), lev('c', '14', null, { tone: 'red' })] },
      { say: 'Ez a koszinusztétel: a Pitagorasz-tétel egy javító taggal. 90 foknál a koszinusz nulla, a javító tag eltűnik.',
        show: telj(eredmeny(`${N('c')} = ${N('a')} + ${N('b')} − 2ab · cos γ`)) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a két fa távolsága', steps: [
      { say: 'És itt a videó eleji kérdés! Te a C pontban állsz, a két fa az A és a B. CA 120 méter, CB 150 méter, a szög 60 fok.',
        show: [GR('t', F11, 'tó, a két partján az A és a B fa, a C pontból 120 és 150 méter, 60 fokos szög'), sor('blue', '1', 'két oldal + a közbezárt szög')] },
      { say: 'Nincs teljes pár, de van két oldal és a közbezárt szög. Ez a koszinusztétel.', show: [cs('t', { mutat: ['ker'] }), lev(N('AB'), EGY(`${N(120)} + ${N(150)} − 2 · 120 · 150 · cos 60°`))] },
      { say: '14 400 plusz 22 500, mínusz 18 000, az 18 900.', show: [lev(N('AB'), EGY('14 400 + 22 500 − 18 000')), lev(N('AB'), '18 900', '√')] },
      { say: 'Gyököt vonunk: körülbelül 137,5 méter. Ennyi a két fa távolsága.', show: valasz('AB ≈ <b>137,5 m</b>') },
      { say: 'Ellenőrzés: a szög 60 fok, ezért a szemközti oldal a másik kettő közé esik. 120, 137,5, 150: stimmel. A földmérők pontosan így mérnek ma is.',
        show: telj(ELL('120 &lt; 137,5 &lt; 150 ✓   (60° a középső szög)')) },
    ] },
    // 12
    { kicker: 'Koszinusztétel', title: 'Szög három oldalból', steps: [
      { say: 'A koszinusztétel visszafelé is működik: három oldalból szöget ad. Az oldalak 7, 9 és 12 centi. Mekkora a legnagyobb szög? A leghosszabb oldallal, a 12-vel szemben van. Írjuk fel a tételt a 12-re!',
          show: [GR('f', F12, 'háromszög 7, 9 és 12 cm-es oldalakkal'), cs('f', { mutat: ['ker'] }), lev(N(12), EGY(`${N(7)} + ${N(9)} − 2 · 7 · 9 · cos γ`))] },
      { say: '144 egyenlő 130 mínusz 126 koszinusz gamma. Vigyázz, a 130-ból nem vonhatod le a 126-ot, mert az a koszinusz szorzója! Mindkét oldalból levonjuk a 130-at.', show: lev('144', '130 − 126 · cos γ', '− 130') },
      { say: 'Marad: 14 egyenlő mínusz 126 koszinusz gamma. Osztunk mínusz 126-tal.', show: lev('14', '−126 · cos γ', ': (−126)') },
      { say: 'Koszinusz gamma mínusz 14 százhuszonhatod, vagyis mínusz egy kilenced. Visszakeressük a szöget: gamma körülbelül 96,4 fok.', show: [lev('cos γ', `−${tort(14, 126)} = −${tort(1, 9)}`, 'cos⁻¹'), valasz('γ ≈ <b>96,4°</b>')] },
      { say: 'A koszinusz negatív, tehát a szög tompa. Itt nincs kétféle megoldás: a koszinusz egyértelműen megadja a szöget.',
        show: telj(sor('green', '✓', 'cos γ &lt; 0: tompaszög,   cos γ = 0: derékszög,   cos γ &gt; 0: hegyesszög – <b>egyértelmű</b>')) },
      { say: 'Ezért ha választhatsz, szöget inkább koszinusztétellel számolj! Egy lépésben rendezve így írhatod.', show: telj(eredmeny(`cos γ = ${tort(`${N('a')} + ${N('b')} − ${N('c')}`, '2ab')}`)) },
    ] },
    // 13
    { kicker: 'Döntés', title: 'Melyik tétel kell?', steps: [
      { say: 'Ez a videó legfontosabb diája. Nézd meg, mit ismersz! Ha derékszögű a háromszög, Pitagorasz-tétel és szögfüggvények, ezt a 12.1-es videóból ismered.',
        show: [telj(A.abra('d', H.dontes(), 'döntési kártya: milyen adatokhoz melyik tétel kell')), cs('d', { mutat: ['s0'] })] },
      { say: 'Ha van teljes párod, egy oldal és a vele szemközti szög, akkor szinusztétel.', show: cs('d', { mutat: ['s1'] }) },
      { say: 'Ha két oldal van és a közbezárt szög, akkor koszinusztétel.', show: cs('d', { mutat: ['s2'] }) },
      { say: 'És ha mind a három oldal megvan, szöget keresel, megint koszinusztétel.', show: cs('d', { mutat: ['s3'] }) },
      { say: 'Ha két szöget ismersz, a harmadik ingyen van: a szögek összege 180 fok. Így a teljes pár is könnyen meglesz.', show: jegyzet('Két szög ismert? A harmadik: 180° − α − β') },
    ] },
    // 14
    { kicker: 'Négyszögek', title: 'Négyszög: húzd be az átlót!', steps: [
      { say: 'Négyszögre nincs tétel, de egy átlóval két háromszöget kapsz! Az AB oldal 10, az AD 6, a BC 7 centi, az A csúcsnál 60 fok van, a DBC szög 50 fok. Mennyi a területe?',
        show: [GR('n', F14, 'ABCD négyszög, a BD átló két háromszögre bontja'), cs('n', { mutat: ['e'] }), sor('amber', '💡', 'a BD átló nem vágja ketté a 60°-ot')] },
      { say: 'Az ABD háromszögben két oldal és a közbezárt szög van. A koszinusztétellel az átló négyzete 100 plusz 36 mínusz 60, az 76. Gyököt vonunk: az átló körülbelül 8,72.',
          show: [cs('n', { mutat: ['h1'] }), lev(N('e'), EGY(`${N(10)} + ${N(6)} − 2 · 10 · 6 · cos 60°`)), lev(N('e'), '100 + 36 − 60'), lev(N('e'), '76', '√'), lev('e', '8,72 cm', null, { jel: '≈' })] },
      { say: 'Ennek a háromszögnek a területe 10-szer 6-szor szinusz 60, per 2, körülbelül 25,98.', show: lev('T₁', EGY(`${tort('10 · 6 · sin 60°', 2)} ≈ 25,98 cm²`)) },
      { say: 'A DBC háromszögben most már két oldal és a közbezárt szög van: 8,72, 7 és 50 fok. A területe körülbelül 23,4.',
          show: [cs('n', { mutat: ['h2'] }), lev('T₂', EGY(`${tort('8,72 · 7 · sin 50°', 2)} ≈ 23,4 cm²`), null, { uj: true, tone: 'amber' })] },
      { say: 'Együtt körülbelül 49,4 négyzetcenti. Azt az átlót húzd be, amelyik nem vág ketté ismert szöget!', show: telj(valasz('T = T₁ + T₂ ≈ <b>49,4 cm²</b>')) },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Az a) részben két hajó indul egy kikötőből, az útjuk 40 fokos szöget zár be. Az egyik 12, a másik 9 kilométert tesz meg. Milyen messze vannak egymástól? A b) részben egy háromszög oldalai 5, 6 és 7 centi. Mekkora a legkisebb szöge? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
          show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Két hajó egy kikötőből indul, az útjuk 40°-os szöget zár be. Az egyik 12 km-t, a másik 9 km-t tett meg. Milyen messze vannak egymástól?\nb)  Egy háromszög oldalai 5, 6 és 7 cm. Mekkora a legkisebb szöge?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Megoldás: a két hajó és a legkisebb szög', steps: [
      { say: 'Az a) részben két oldal és a közbezárt szög: koszinusztétel. 144 plusz 81, mínusz 216-szor koszinusz 40, körülbelül 59,5. A gyöke körülbelül 7,7 kilométer.',
          show: [sor('blue', 'a', '12 km és 9 km, közte 40°;   d = ?'), lev(N('d'), EGY(`${N(12)} + ${N(9)} − 2 · 12 · 9 · cos 40°`)), lev(N('d'), '59,5', '√', { jel: '≈' }), lev('d', '<b>7,7 km</b>', null, { jel: '≈' })] },
      { say: 'A b) részben a legkisebb szög a legrövidebb oldallal, az 5-tel van szemben. A két közrefogó oldal a 6 és a 7. 25 egyenlő 85 mínusz 84 koszinusz alfa. Levonjuk a 85-öt.',
          show: [sor('purple', 'b', '5, 6 és 7 cm;   α az 5 cm-es oldallal szemben'), lev(N(5), EGY(`${N(6)} + ${N(7)} − 2 · 6 · 7 · cos α`), null, { uj: true, tone: 'purple' }), lev('25', '85 − 84 · cos α', '− 85', { tone: 'purple' })] },
      { say: 'Mínusz 60 egyenlő mínusz 84 koszinusz alfa. Osztunk mínusz 84-gyel: koszinusz alfa 60 per 84, körülbelül 0,7143. Az alfa körülbelül 44,4 fok.',
          show: [lev('−60', '−84 · cos α', ': (−84)', { tone: 'purple' }), lev('cos α', `${tort(60, 84)} ≈ 0,7143`, 'cos⁻¹', { tone: 'purple' }), lev('α', '<b>44,4°</b>', null, { jel: '≈', tone: 'purple' })] },
      { say: 'Ha a b) részben 78 fok körüli jött ki, a legnagyobb szöget számoltad ki. Előbb döntsd el, melyik oldallal van szemben a keresett szög!', show: jegyzet('A kivont négyzet mindig a <b>szemközti</b> oldalé!') },
    ] },
    // 17
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: rossz pár a szinusztételben. Az oldalt a szemközti szöggel párosítsd, ne a mellette lévővel!', show: sor('red', '1', 'szinusztétel: oldal a <b>szemközti</b> szöggel, nem a mellette lévővel') },
      { say: 'A második: a számológép radián módban van.', show: sor('red', '2', 'számológép: <b>fok</b> mód – próba: sin 30° = 0,5') },
      { say: 'A harmadik: tompaszögnél elveszik az előjel. A koszinusz 120 fok mínusz 0,5, és a mínuszszor mínusz plusz!', show: sor('red', '3', '−2ab · cos 120° = <b>+</b>ab:   a tompaszög koszinusza negatív') },
      { say: 'A negyedik: rossz műveleti sorrend. A 136 mínusz 120-szor koszinusz 60 nem 16-szor koszinusz 60! Előbb a szorzás.', show: sor('red', '4', '136 − 120 · cos 60° = 136 − 60 = 76,   nem 16 · cos 60°') },
      { say: 'Az ötödik: elfelejted a tompaszögű megoldást a szinusztételnél, vagy nem indoklod meg, miért nem jó.', show: sor('red', '5', 'sin β = 0,92:   β ≈ 67° <b>vagy</b> 113° – döntsd el, és indokold!') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A háromszög területe: két oldal szorzata, szorozva a közbezárt szög szinuszával, per 2.', show: sor('blue', '1', `T = ${tort('a · b · sin γ', 2)}   (két oldal és a <b>közbezárt</b> szög)`) },
      { say: 'Szinusztétel, ha van egy teljes párod: oldal és a szemközti szöge.', show: sor('green', '2', `${tort('a', 'sin α')} = ${tort('b', 'sin β')} = ${tort('c', 'sin γ')}   (teljes pár)`) },
      { say: 'Koszinusztétel, ha két oldal és a közbezárt szög, vagy ha mind a három oldal adott.', show: sor('purple', '3', `${N('c')} = ${N('a')} + ${N('b')} − 2ab · cos γ   (két oldal + közbezárt szög, vagy három oldal)`) },
      { say: 'Négyszögnél húzd be az átlót, és dolgozz két háromszöggel.', show: sor('amber', '4', 'négyszög ⟶ átló ⟶ két háromszög') },
      { say: 'A következő videóban nyolc igazi érettségi feladaton gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Mit ismerek? Mi van szemben? Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
