// Érettségi · Emelt szint · 12. Trigonometria · 12.3 Szinusztétel, koszinusztétel, terület · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/12-trigonometria/03-szinusz-koszinusztetel (theory.tsx, examples.tsx); weboldal-kulcs: e-szinusz-koszinusztetel.
// Bizonyítások (szóbeli tétel), kétértelmű eset, húrnégyszög, földmérés; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: kerületi szögek, húrnégyszög – 11.3 E, 11.4 E; a Hérón-képlet Pitagorasz-tétellel, R = abc/4T hasonlósággal – 11.7 E; tompaszög – 12.2.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. Ábrák: ../abrak123.js.
const { lev, indok, sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const H = require('../abrak123');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // a jobb oldal ne törjön két sorba
const V = (x) => `<b>${x}</b>`;
const GR = (id, svg, leiras, w = 600) => ({ ...A.abra(id, svg, leiras), bal: true, w });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const { sok, csucs, old, szog, ker, sz, seged, der, r } = H;

// a tányér darabja (7, 8, 13 cm)
const P7 = H.sss(8, 7, 13); P7.O = H.koreirt(P7.A, P7.B, P7.C);
const R7 = 13 / Math.sqrt(3);
const F7 = H.rajz({ sz: 580, hmax: 580, pad: 40, pontok: P7, kozep: P7.O, e: [r('kor', [{ t: 'kor', o: 'O', sug: R7, c: 'lila', w: 5, szagg: true, huz: false }]), sok('A B C', 'sarga'),
  old('A B', '13', 'kek', { o: 0, d: [0, 30], m: 40 }), old('A C', '7', 'kek', { o: 0, d: [12, 26], m: 38 }), old('B C', '8', 'kek', { o: 0, d: [-14, 26], m: 38 }), r('g', [szog('A C B', '120°', 'piros', { ivr: 34, tav: 14, m: 32 })]),
  r('sug', [{ t: 'pt', p: 'O', d: [-24, 20], c: 'lila' }, { t: 'sz', p: 'O B', c: 'lila', w: 6, huz: true }, old('O B', 'R', 'lila', { o: 0, d: [16, 22], m: 42 })]), csucs('A B C')] });
// húrnégyszög 8, 5, 3, 3
const P13 = { A: [0, 0], B: [8, 0], D: H.pol([0, 0], 60, 3) };
{ const f = Math.atan2(P13.D[1], P13.D[0] - 8) * 180 / Math.PI, be = Math.acos((49 + 25 - 9) / 70) * 180 / Math.PI; P13.C = H.pol(P13.B, f - be, 5); P13.O = H.koreirt(P13.A, P13.B, P13.D); }
const F13 = H.rajz({ sz: 600, hmax: 560, pad: 40, pontok: P13, kozep: P13.O, e: [{ t: 'kor', o: 'O', sug: 7 / Math.sqrt(3), c: 'szurke', w: 4 }, r('h1', [sok('A B D', 'kek', { op: 0.8 })]), r('h2', [sok('B C D', 'sarga', { op: 0.8 })]), sok('A B C D', 'none'),
  old('A B', '8', 'kek', { o: 0, d: [0, 30], m: 40 }), old('B C', '5', 'kek', { o: 0, d: [-22, 18], m: 38 }), old('C D', '3', 'kek', { o: 0, d: [6, 26], m: 38 }), old('D A', '3', 'kek', { o: 0, d: [26, 0], m: 38 }), r('h1', [seged('B D', 'piros', { w: 5 })]),
  szog('B A D', 'α', 'lila', { ivr: 40, tav: 14 }), r('h2', [szog('D C B', '', 'lila', { ivr: 28 }), { t: 'tx', at: 'C', s: '180° − α', c: 'lila', d: [96, -20], m: 32 }]), { t: 'pt', p: 'A' }, { t: 'pt', p: 'B' }, { t: 'pt', p: 'C' }, { t: 'pt', p: 'D' }] });
// két megközelíthetetlen pont
const P14 = { A: [0, 0], B: [200, 0], C: H.pol([0, 0], 80, 172.64), D: H.pol([0, 0], 35, 278.55) };
const F14 = H.rajz({ sz: 640, hmax: 500, pontok: P14, e: [
  { t: 'raw', html: (X) => { const [x0, y0] = X([-14, 118]), [x1, y1] = X([246, 56]); return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="18" fill="#cfeaf8" stroke="none"/>`; } },
  sz('A B', 'kek', { w: 8 }), old('A B', '200 m', 'kek', { o: 0, d: [0, 32] }),
  r('h1', [{ t: 'sz', p: 'A C', c: 'zold', huz: true }, { t: 'sz', p: 'B C', c: 'zold', huz: true, w: 4 }, szog('C B A', '45°', 'zold', { ivr: 40, tav: 30, m: 30 })]),
  r('h2', [{ t: 'sz', p: 'A D', c: 'sarga', huz: true }, { t: 'sz', p: 'B D', c: 'sarga', huz: true, w: 4 }, szog('B A D', '35°', 'sarga', { ivr: 62, tav: 22, m: 30 })]),
  r('g', [szog('D A C', '45°', 'lila', { ivr: 46, tav: 22, m: 30 })]), r('cd', [{ t: 'sz', p: 'C D', c: 'piros', w: 8, huz: true }]), old('C D', '?', 'piros', { o: 0, d: [0, -28], m: 42 }), csucs('A B C D')] });

module.exports = {
  id: 'erettsegi_12_3_emelt_szinusz_koszinusztetel',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Szinusztétel, koszinusztétel, terület',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szinten folytatjuk: bebizonyítjuk a szinusztételt és a koszinusztételt, és megnézzük, mit lehet kihozni belőlük.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Régészek egy kerek tányér törött darabját találják. A peremén kijelölnek három pontot, a távolságuk 7, 8 és 13 centi. Mekkora volt az egész tányér?',
      show: [{ t: 'emojik', e: ['🏺', '🔎'], at: 0.15 }, { t: 'iras', text: '7 cm, 8 cm, 13 cm: mekkora volt a tányér?', at: 0.6 }] },
    { say: 'A választ a videóban kiszámoljuk, két tétellel, két sorban.',
      show: { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.2 } },
    { say: 'A témák: a bizonyítások a szóbelire, a köré írt kör sugara, a kétértelmű eset, húrnégyszögek és földmérés.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Bizonyítások a szóbelire', szo: 'bizonyítások' }, { html: 'A köré írt kör sugara', szo: 'köré' },
        { html: 'Hány háromszög van?', szo: 'kétértelmű' }, { html: 'Húrnégyszög, földmérés', szo: 'húrnégyszögek' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 12.3', title: 'Szinusztétel, koszinusztétel, terület', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'A 13 emelt szintű feladatsorból 9-ben volt szinusz- vagy koszinusztétel, legtöbbször négyszögben, 5–9 pontért.', show: kiemelt('purple', 'Az írásbelin', '9 / 13 feladatsorban: négyszögek, felosztott háromszögek, 5–9 pont.') },
      { say: 'A szóbelin a szinusztétel és a koszinusztétel is kérhető, bizonyítással. Mindkettőt megcsináljuk, hegyes- és tompaszögre is.', show: sor('blue', '1', 'szóbeli: a két tétel kimondása és <b>bizonyítása</b> – minden szögre!') },
      { say: 'Tudnod kell, mikor van két megoldás, és indokolnod kell, ha az egyiket kizárod.', show: sor('green', '2', 'diszkusszió: 0, 1 vagy 2 háromszög') },
      { say: 'És kombinálnod kell: köré írt kör, húrnégyszög, másodfokú egyenlet.', show: sor('amber', '3', 'kombinált feladatok: köré írt kör, húrnégyszög, másodfokú egyenlet') },
      { say: 'A tételek használatát a középszintű videóból ismered. Ha bizonytalan vagy, azt nézd meg előbb!', show: jegyzet('Alap: a 12.3-as középszintű tananyagvideó') },
    ] },
    // 3
    { kicker: 'Bizonyítás', title: 'A területképlet: minden szögre', steps: [
      { say: 'Az állítás: a háromszög területe a-szor b-szer szinusz gamma, per 2. A bizonyítás a szög fajtája szerint három eset. Hegyesszögnél a derékszögű háromszögből m egyenlő b szinusz gamma, ezt a középszintű videóban láttad.',
        show: [GR('t', H.magassag(true), 'tompaszögű háromszög, az A-ból húzott magasság kívül van'), sor('blue', '1', 'γ &lt; 90°:   m = b · sin γ')] },
      { say: 'Ha gamma 90 fok, a magasság maga a b oldal. Szinusz 90 egyenlő 1, a képlet jó.', show: sor('blue', '2', 'γ = 90°:   m = b = b · sin 90°') },
      { say: 'Ha gamma tompa, a T talppont a BC oldalon kívülre kerül. Az ATC derékszögű háromszögben a C-nél 180 fok mínusz gamma van, tehát m egyenlő b-szer szinusz 180 mínusz gamma. Ez pedig szinusz gamma.',
        show: [cs('t', { mutat: ['m'] }), sor('purple', '3', 'γ &gt; 90°:   m = b · sin(180° − γ) = b · sin γ')] },
      { say: 'Mindhárom esetben m egyenlő b szinusz gamma, így a terület a-szor m per 2.', show: telj(eredmeny(`T = ${tort('a · m', 2)} = ${tort('a · b · sin γ', 2)}`)) },
      { say: 'Ez a legfontosabb szokás emelt szinten: a tompaszög esetét mindig külön meg kell nézni!', show: telj(jegyzet('Egy ábra = egy eset. A tompaszöget külön kell bizonyítani!')) },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'A szinusztétel bizonyítása', steps: [
      { say: 'A tétel: bármely háromszögben az oldalak aránya a szemközti szögek szinuszának aránya.', show: kiemelt('purple', 'Tétel (szinusztétel)', `a : b : c = sin α : sin β : sin γ,   másképp   ${tort('a', 'sin α')} = ${tort('b', 'sin β')} = ${tort('c', 'sin γ')}`) },
      { say: 'Írjuk fel a területet kétféleképpen, a c oldallal és a két mellette fekvő szöggel!', show: [lev('2T', 'b · c · sin α'), lev('2T', 'a · c · sin β')] },
      { say: 'A két jobb oldal egyenlő. Osztunk c-vel, ami pozitív: b szinusz alfa egyenlő a szinusz béta.', show: [lev('b · c · sin α', 'a · c · sin β', ': c   (c &gt; 0)', { uj: true }), lev('b · sin α', 'a · sin β', ': (sin α · sin β)')] },
      { say: 'Osztunk a két szinusszal. Ezt szabad, mert a háromszög szögei 0 és 180 fok között vannak, ott a szinusz pozitív.', show: lev(tort('b', 'sin β'), tort('a', 'sin α'), 'sin α &gt; 0,  sin β &gt; 0') },
      { say: 'Ugyanígy a másik párral. Esetekre bontani nem kellett, mert azt a területképletnél már elintéztük. Kész a bizonyítás.', show: eredmeny('ugyanígy a (b; c) párra – kész ✓') },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: 'Mennyi a közös érték? 2R!', steps: [
      { say: 'De mennyi ez a közös hányados? Az állítás: a köré írt kör átmérője. Rajzoljuk meg a kört, és legyen alfa hegyesszög!',
        show: [GR('k', H.korulirt(false), 'háromszög a köré írt körrel, a C-n átmenő átmérő másik végpontja A vessző', 580), kiemelt('purple', 'Állítás', `${tort('a', 'sin α')} = 2R`)] },
      { say: 'Húzzuk meg a C-ből induló átmérőt, a másik végpontja legyen A vessző!', show: [cs('k', { mutat: ['atm'] }), sor('blue', '•', 'CA′ átmérő:   CA′ = 2R')] },
      { say: 'Az A és az A vessző a BC húrnak ugyanazon az oldalán van. A kerületi szögek tétele miatt A vesszőnél is alfa van.', show: [cs('k', { mutat: ['al'] }), sor('blue', '•', '∠BA′C = α   (azonos ívhez tartozó kerületi szög)')] },
      { say: 'Thalész tétele miatt a B-nél derékszög van.', show: [cs('k', { mutat: ['der'] }), sor('blue', '•', '∠A′BC = 90°   (Thalész)')] },
      { say: 'Az A vessző B C derékszögű háromszögben szinusz alfa egyenlő a per 2R. Szorzunk 2R-rel, és osztunk szinusz alfával: a per szinusz alfa egyenlő 2R.', show: [telj(lev('sin α', tort('a', '2R'), '· 2R,  : sin α')), telj(lev('2R', tort('a', 'sin α')))] },
    ] },
    // 6
    { kicker: 'Bizonyítás', title: '2R derék- és tompaszögnél', steps: [
      { say: 'Ha alfa derékszög, akkor a maga az átmérő, és szinusz 90 egyenlő 1. Rendben van. Ha alfa tompa, akkor az A pont a BC húr másik oldalán van, a rövidebb íven.',
        show: [GR('k', H.korulirt(true), 'tompaszögű háromszög a köré írt körrel, az átmérő végpontja a húr másik oldalán', 580), sor('blue', '•', 'α = 90°:   a = 2R,   sin 90° = 1 ✓')] },
      { say: 'Megint meghúzzuk a C-n átmenő átmérőt. Az A, B, A vessző, C pontok húrnégyszöget alkotnak.', show: [cs('k', { mutat: ['atm', 'der'] }), sor('blue', '•', 'BACA′ húrnégyszög')] },
      { say: 'A szemközti szögek összege 180 fok, tehát A vesszőnél 180 mínusz alfa van.', show: [cs('k', { mutat: ['al'] }), sor('purple', '•', '∠BA′C = 180° − α')] },
      { say: 'Szinusz 180 mínusz alfa egyenlő a per 2R. De ez ugyanaz, mint szinusz alfa. Kész!', show: [lev('sin(180° − α)', tort('a', '2R')), lev('sin α', `${tort('a', '2R')}  ✓`, '· R,  : sin α')] },
      { say: 'A köré írt kör sugara tehát egy oldalból és a szemközti szögből azonnal megvan.', show: telj(eredmeny(`R = ${tort('a', '2 · sin α')}`)) },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a törött tányér', steps: [
      { say: 'És itt a videó eleji kérdés! A perem három pontja egy háromszög, az oldalai 7, 8 és 13 centi. A tányér széle ennek a háromszögnek a köré írt köre.',
        show: [GR('t', F7, 'háromszög 7, 8 és 13 cm-es oldalakkal és a köré írt kör', 580), cs('t', { mutat: ['kor'] }), sor('blue', '•', 'a tányér pereme = a köré írt kör')] },
      { say: 'Három oldalból szög: koszinusztétel. A 13-mal szemben: 49 plusz 64 mínusz 169, per 112. Ez mínusz egy ketted.', show: [lev('cos γ', tort(`${N(7)} + ${N(8)} − ${N(13)}`, '2 · 7 · 8')), lev('cos γ', `${tort(-56, 112)} = −0,5`, 'visszakeresés')] },
      { say: 'A szög tehát 120 fok.', show: [cs('t', { mutat: ['g'] }), lev('γ', '120°')] },
      { say: 'A szinusztétel adja az átmérőt: 13 per szinusz 120, körülbelül 15 centi.', show: [cs('t', { mutat: ['sug'] }), lev('2R', NW(`${tort(13, 'sin 120°')} ≈ 15,01`), null, { uj: true })] },
      { say: 'A tányér átmérője körülbelül 15 centi volt, egy kistányér.', show: valasz('az átmérő ≈ <b>15 cm</b>') },
      { say: 'A régészek valóban így becsülik meg az edények méretét: a perem három pontja meghatározza a kört.', show: telj(jegyzet('Három pont meghatároz egy kört ⟶ elég egy kis darab a peremből!')) },
    ] },
    // 8
    { kicker: 'Bizonyítás', title: 'A koszinusztétel bizonyítása vektorokkal', steps: [
      { say: 'A koszinusztétel legrövidebb bizonyítása vektorokkal megy. A C csúcsból induljon az a vektor a B-be és a b vektor az A-ba. Az A-ból B-be mutató c vektor a mínusz b.',
        show: [GR('v', H.vektor(), 'háromszög a C-ből induló a és b vektorral és az AB vektorral', 580), cs('v', { mutat: ['c'] }), lev(V('c'), `${V('a')} − ${V('b')}`, '( … )<sup>2</sup>')] },
      { say: 'Szorozzuk össze önmagával, skalárisan! C négyzet egyenlő a négyzet, mínusz 2-szer a skalárszor b, plusz b négyzet.', show: [lev(N(V('c')), `(${V('a')} − ${V('b')})<sup>2</sup>`), lev(N(V('c')), NW(`${N(V('a'))} − 2${V('a')}${V('b')} + ${N(V('b'))}`))] },
      { say: 'Egy vektor önmagával vett skaláris szorzata a hosszának a négyzete. Az a és a b skaláris szorzata pedig a-szor b-szer koszinusz gamma, mert a két vektor közös kezdőpontú, a szögük éppen gamma.',
        show: sor('purple', '•', `${N(V('a'))} = ${N('a')},   ${N(V('b'))} = ${N('b')},   ${V('a')}${V('b')} = ab · cos γ`) },
      { say: 'Beírjuk ezeket, és kész a tétel! Itt nem kellett esetekre bontani: a skaláris szorzat tompaszögre is ugyanígy működik.', show: telj(eredmeny(`${N('c')} = ${N('a')} + ${N('b')} − 2ab · cos γ`)) },
      { say: 'Arra figyelj, hogy a két vektor a C-ből induljon! Csak így lesz a szögük gamma.', show: telj(jegyzet('A két vektor <b>közös kezdőpontja</b> C legyen, különben nem γ a szögük!')) },
    ] },
    // 9
    { kicker: 'Bizonyítás', title: 'A koszinusztétel Pitagorasz-tétellel', steps: [
      { say: 'A másik bizonyításhoz csak Pitagorasz kell. Húzzuk be az A-ból a magasságot! Hegyesszögnél a talppont két részre vágja az a oldalt.',
        show: [GR('m', H.magassag(false), 'hegyesszögű háromszög magassággal, az a oldal két része', 600), cs('m', { mutat: ['m', 'x'] }), sor('blue', '•', 'm = b · sin γ,   CT = b · cos γ'), sor('blue', '•', 'BT = a − b · cos γ')] },
      { say: 'A másik darab a mínusz b koszinusz gamma. Az ABT háromszögben Pitagorasz: c négyzet egyenlő m négyzet plusz ennek a négyzete.',
        show: telj(lev(N('c'), NW('(b · sin γ)<sup>2</sup> + (a − b · cos γ)<sup>2</sup>'))) },
      { say: 'Kibontjuk a zárójeleket.', show: telj(lev('', NW(`${N('b')} · ${N('sin')}γ + ${N('a')} − 2ab · cos γ + ${N('b')} · ${N('cos')}γ`))) },
      { say: 'A b négyzetet kiemeljük. A zárójelben szinusz négyzet plusz koszinusz négyzet az 1.', show: [telj(lev('', NW(`${N('b')} · (${N('sin')}γ + ${N('cos')}γ) + ${N('a')} − 2ab · cos γ`))), telj(lev('', NW(`${N('a')} + ${N('b')} − 2ab · cos γ  ✓`)))] },
      { say: 'És ott a koszinusztétel. Mi van, ha gamma tompa? Akkor a T a C-n túl van, és a BT hossza a plusz b-szer koszinusz 180 mínusz gamma. Ez megint a mínusz b koszinusz gamma, tehát a számolás ugyanaz.',
        show: telj(sor('purple', '•', 'γ &gt; 90°:   BT = a + b · cos(180° − γ) = a − b · cos γ   – innen ugyanaz')) },
      { say: 'Ha gamma 90 fok, visszakapod a Pitagorasz-tételt. Vigyázz: ez a bizonyítás a Pitagorasz-tételt használja, ezért azt nem bizonyíthatod belőle!', show: telj(jegyzet('γ = 90°: a Pitagorasz-tétel. De ezt <b>innen</b> bizonyítani körben forgás!')) },
    ] },
    // 10
      { kicker: 'Következmények', title: 'Terület a köré írt körrel', steps: [
      { say: 'Két gyors következmény. Az első: a szinusztételből c per szinusz gamma egyenlő 2R. Rendezve szinusz gamma egyenlő c per 2R.', show: [lev(tort('c', 'sin γ'), '2R', '· sin γ,  : 2R'), lev(tort('c', '2R'), 'sin γ')] },
      { say: 'Ezt beírjuk a területképletbe. A terület a-szor b-szer c, per 4R.', show: [lev('T', tort('a · b · sin γ', 2), `sin γ = ${tort('c', '2R')}`, { uj: true }), lev('T', tort('a · b · c', '4R'))] },
      { say: 'Így a három oldalból és a területből a köré írt kör sugara is megvan.', show: eredmeny(`T = ${tort('abc', '4R')}   ⟶   R = ${tort('abc', '4T')}`) },
    ] },
    // 11
    { kicker: 'Következmények', title: 'A Hérón-képlet két tétellel', steps: [
      { say: 'A második a Hérón-képlet. A 11.7-es emelt videóban Pitagorasszal bizonyítottuk, a két új tétellel rövidebb. 4T egyenlő 2ab szinusz gamma. Négyzetre emelünk, és a szinusz négyzet helyére 1 mínusz koszinusz négyzetet írunk.',
        show: [lev('4T', '2ab · sin γ', '( … )<sup>2</sup>'), lev(`16${N('T')}`, `(2ab)<sup>2</sup> · (1 − ${N('cos')}γ)`), lev('', '(2ab)<sup>2</sup> − (2ab · cos γ)<sup>2</sup>', 'koszinusztétel')] },
      { say: 'A koszinusztételből 2ab koszinusz gamma egyenlő a négyzet plusz b négyzet mínusz c négyzet. Két négyzet különbsége, szorzattá alakítjuk.',
        show: [lev('', NW(`(2ab)<sup>2</sup> − (${N('a')} + ${N('b')} − ${N('c')})<sup>2</sup>`)), lev('', NW(`[(a + b)<sup>2</sup> − ${N('c')}] · [${N('c')} − (a − b)<sup>2</sup>]`))] },
      { say: 'Mindkét zárójelben megint két négyzet különbsége áll, szorzattá alakítjuk. Az s félkerülettel a négy tényező: 2s, 2-szer s mínusz c, 2-szer s mínusz b, 2-szer s mínusz a.', show: [lev('', NW('(a + b + c)(a + b − c)(c + a − b)(c − a + b)')), lev('', NW('2s · 2(s − c) · 2(s − b) · 2(s − a)'), ': 16,   √')] },
      { say: 'Osztunk 16-tal, és gyököt vonunk. Ez a Hérón-képlet.', show: eredmeny('T = √(s(s − a)(s − b)(s − c)),   s = (a + b + c) : 2') },
      { say: 'Próba a 7, 8, 9 oldalú háromszögre: s egyenlő 12, a terület gyök 720, körülbelül 26,8. A köré írt kör sugara 504 per 4T, körülbelül 4,7.',
        show: sor('green', '✓', `7, 8, 9:   T = √(12 · 5 · 4 · 3) = √720 ≈ 26,83,      R = ${tort('7 · 8 · 9', '4T')} ≈ 4,70`) },
    ] },
    // 12
    { kicker: 'Diszkusszió', title: 'Hány háromszög van?', steps: [
      { say: 'Adott két oldal, a és b, és az a-val szemközti alfa hegyesszög. Hány ilyen háromszög van? Mérd fel a b-t a szög szárára, és a C pontból körzőzz a sugárral! Itt b egyenlő 10, alfa 30 fok.',
        show: [GR('k', H.ketMegoldas(10, 7, 30, { a: 'a', beta: false }), '30 fokos szög, a szárán 10 cm, a C pontból a sugarú körív', 640), cs('k', { mutat: ['iv', 'm'] }), sor('blue', '1', 'm = b · sin α = 10 · sin 30° = 5')] },
      { say: 'Az m magasság 5. Ha a kisebb 5-nél, a kör nem éri el a szárat: nincs háromszög. Ha pontosan 5, érinti: egy derékszögű háromszög van.',
        show: sor('red', '2', 'a &lt; 5:   0 háromszög      a = 5:   1 (derékszögű)') },
      { say: 'Ha a 5 és 10 közé esik, a kör két pontban metszi a szárat: két háromszög van.', show: [cs('k', { mutat: ['h1', 'h2'] }), sor('purple', '3', '5 &lt; a &lt; 10:   <b>2</b> háromszög')] },
      { say: 'Ha a legalább 10, vagyis legalább akkora, mint a b, az egyik metszéspont a szár kezdőpontjába vagy azon túlra kerül. Egy háromszög marad.', show: sor('green', '4', 'a ≥ 10:   1 háromszög') },
      { say: 'Ha alfa derék- vagy tompaszög, legfeljebb egy háromszög van, és csak akkor, ha a nagyobb b-nél.', show: telj(jegyzet('α ≥ 90°: egy háromszög, ha a &gt; b; különben egy sem.')) },
    ] },
    // 13
    { kicker: 'Diszkusszió', title: 'Két megoldás koszinusztétellel', steps: [
      { say: 'A harmadik oldalt közvetlenül is megkaphatod. Legyen b egyenlő 10, a egyenlő 9, alfa 60 fok. Mekkora a c oldal?',
        show: [GR('k', H.ketMegoldas(10, 9, 60, { beta: false }), '60 fokos szög, a szárán 10 cm, a szemközti oldal 9 cm', 520), sor('blue', '•', 'b = 10,   a = 9,   α = 60°,   c = ?')] },
      { say: 'Írd fel a koszinusztételt a 60 fokkal szemközti oldalra, a 9-re! Az ismeretlen a c. A koszinusz 60 fok egy ketted, így 20-szor c-szer egy ketted, az 10c.', show: [lev(N(9), NW(`${N(10)} + ${N('c')} − 2 · 10 · c · cos 60°`)), lev('81', NW(`100 + ${N('c')} − 10c`), '− 81')] },
      { say: 'Kivonunk 81-et: 0 egyenlő c négyzet mínusz 10c plusz 19. Ez egy másodfokú egyenlet! A megoldóképlettel 5 plusz-mínusz gyök 6.', show: [lev('0', `${N('c')} − 10c + 19`, 'megoldóképlet'), lev('c<sub>1,2</sub>', NW(`${tort('10 ± √(100 − 76)', 2)} = 5 ± √6`))] },
      { say: 'Mindkét gyök pozitív, tehát két háromszög van: c körülbelül 7,45 vagy 2,55 centi.', show: [cs('k', { mutat: ['h1', 'h2'] }), valasz('c ≈ <b>7,45</b> vagy <b>2,55</b>')] },
      { say: 'A gyökök száma a háromszögek száma: ha az egyik gyök negatív, csak egy háromszög van. Ha a diszkrimináns negatív, egy sem.', show: telj(jegyzet('pozitív gyökök száma = háromszögek száma')) },
    ] },
    // 14
    { kicker: 'Húrnégyszög', title: 'Húrnégyszög: egy átló, kétszer felírva', steps: [
      { say: 'Egy húrnégyszög oldalai sorban 8, 5, 3 és 3 centi. Mekkora az AB és az AD oldal alfa szöge, és a területe? Szöget egyet sem ismerünk!',
        show: [GR('h', F13, 'ABCD húrnégyszög a köré írt körrel, a BD átlóval'), sor('amber', '💡', 'BD átló, két háromszög;   ∠C = 180° − α')] },
      { say: 'Az átló négyzetét kétszer írjuk fel. Az ABD háromszögből: 64 plusz 9 mínusz 48 koszinusz alfa.', show: [cs('h', { mutat: ['h1'] }), lev(N('BD'), NW(`${N(8)} + ${N(3)} − 2 · 8 · 3 · cos α`)), lev(N('BD'), '73 − 48 · cos α')] },
      { say: 'A BCD háromszögben 180 mínusz alfa van, a koszinusza mínusz koszinusz alfa. Így 25 plusz 9 plusz 30 koszinusz alfa.', show: [cs('h', { mutat: ['h2'] }), lev(N('BD'), NW(`${N(5)} + ${N(3)} + 2 · 5 · 3 · cos α`), null, { uj: true }), lev(N('BD'), '34 + 30 · cos α')] },
    ] },
    // 15
    { kicker: 'Húrnégyszög', title: 'Húrnégyszög: a szög és a terület', steps: [
      { say: 'A két kifejezés egyenlő: 73 mínusz 48 koszinusz alfa egyenlő 34 plusz 30 koszinusz alfa. Hozzáadunk 48 koszinusz alfát, és kivonunk 34-et.', show: [GR('h', F13, 'ABCD húrnégyszög a köré írt körrel, a BD átlóval'), cs('h', { mutat: ['h1', 'h2'] }), lev('73 − 48 · cos α', '34 + 30 · cos α', '+ 48 · cos α,  − 34'), lev('39', '78 · cos α', ': 78')] },
      { say: 'Osztunk 78-cal: koszinusz alfa egy ketted, alfa 60 fok.', show: [lev('0,5', 'cos α', 'visszakeresés'), lev('60°', 'α')] },
      { say: 'Visszahelyettesítünk: az átló négyzete 73 mínusz 24, vagyis 49. Az átló 7 centi.', show: [lev(N('BD'), '73 − 48 · 0,5 = 49', '√   (BD &gt; 0)', { uj: true }), lev('BD', '7 cm')] },
      { say: 'A terület a két háromszögé együtt: 24-szer szinusz 60 meg 15-ször szinusz 120, per 2, körülbelül 16,9 négyzetcenti.',
        show: [telj(sor('green', '•', `T = ${tort('8 · 3 · sin 60°', 2)} + ${tort('5 · 3 · sin 120°', 2)} ≈ 16,9`)), telj(valasz(`α = <b>60°</b>,   BD = 7 cm,   T ≈ <b>16,9 cm²</b>`))] },
    ] },
    // 16
    { kicker: 'Alkalmazás', title: 'Két elérhetetlen pont távolsága', steps: [
      { say: 'A folyó túlpartján két torony áll, C és D. Átkelni nem tudsz. Kimérsz a te oldaladon egy 200 méteres AB szakaszt, és a két végéből szögeket mérsz. Mekkora CD?',
        show: [GR('f', F14, 'folyó, az innenső parton a 200 m-es AB alap, a túlparton a C és a D torony', 640), sor('blue', '•', 'CAB∠ = 80°, CBA∠ = 45°<br>DAB∠ = 35°, DBA∠ = 100°')] },
      { say: 'Az ABC háromszögben a harmadik szög 55 fok. Szinusztétellel AC per szinusz 45 egyenlő 200 per szinusz 55. Szorzunk szinusz 45-tel: AC körülbelül 172,6 méter.',
        show: [cs('f', { mutat: ['h1'] }), lev(tort('AC', 'sin 45°'), tort('200', 'sin 55°'), '· sin 45°'), lev('AC', '172,6 m', null, { jel: '≈' })] },
      { say: 'Az ABD háromszögben a harmadik szög 45 fok. Ugyanígy AD per szinusz 100 egyenlő 200 per szinusz 45. AD körülbelül 278,5 méter.',
        show: [cs('f', { mutat: ['h2'] }), lev(tort('AD', 'sin 100°'), tort('200', 'sin 45°'), '· sin 100°', { uj: true }), lev('AD', '278,5 m', null, { jel: '≈' })] },
    ] },
    // 17
    { kicker: 'Alkalmazás', title: 'Két elérhetetlen pont: a CD távolság', steps: [
      { say: 'Az ACD háromszögben az A-nál 80 mínusz 35, vagyis 45 fok van. Két oldal és a közbezárt szög: koszinusztétel.',
        show: [GR('f', F14, 'folyó, az innenső parton a 200 m-es AB alap, a túlparton a C és a D torony', 640), cs('f', { mutat: ['h1', 'h2', 'g', 'cd'] }), sor('blue', '•', 'CAD∠ = 80° − 35° = 45°'), telj(lev(N('CD'), NW(`${N('172,6')} + ${N('278,5')} − 2 · 172,6 · 278,5 · cos 45°`), null, { jel: '≈' }))] },
      { say: 'Ez körülbelül 39 400. Gyököt vonunk.', show: telj(lev(N('CD'), '39 400', '√   (CD &gt; 0)', { jel: '≈' })) },
      { say: 'A két torony körülbelül 198 méterre van egymástól. Így térképezték fel az országokat a műholdak előtt: háromszögeléssel.', show: telj(valasz('CD ≈ <b>198 m</b>   (háromszögelés)')) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az a) részben egy háromszög oldalai 5, 7 és 8 centi. Mekkora a köré írt körének sugara? A b) részben egy háromszögben a egyenlő 6, b egyenlő 9 centi, és alfa 35 fok. Hány ilyen háromszög van, és mekkora lehet béta? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Egy háromszög oldalai 5, 7 és 8 cm. Mekkora a köré írt kör sugara?\nb)  a = 6 cm, b = 9 cm, α = 35°. Hány ilyen háromszög van? Mekkora lehet β?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: a) a köré írt kör', steps: [
      { say: 'Az a) részben a 7-tel szemközti szög szép: koszinusza 25 plusz 64 mínusz 49, per 80, vagyis 0,5. A szög 60 fok.', show: [lev('cos β', tort(`${N(5)} + ${N(8)} − ${N(7)}`, '2 · 5 · 8')), lev('cos β', `${tort(40, 80)} = 0,5`, 'visszakeresés'), lev('β', '60°')] },
      { say: 'A szinusztétel adja a sugarat: 2R egyenlő 7 per szinusz 60. Osztunk 2-vel: R körülbelül 4,04 centi.', show: [lev('2R', tort(7, 'sin 60°'), ': 2', { uj: true }), lev('R', '4,04 cm', null, { jel: '≈' }), valasz('R ≈ <b>4,04 cm</b>')] },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Megoldás: b) hány háromszög van?', steps: [
      { say: 'A b) részben a magasság 9-szer szinusz 35, körülbelül 5,16. A 6 ennél nagyobb, de kisebb a 9-nél, tehát két háromszög van.',
        show: sor('purple', '•', 'm = 9 · sin 35° ≈ 5,16 &lt; 6 &lt; 9   ⟶   <b>2</b> háromszög') },
      { say: 'A szinusztétel: szinusz béta per 9 egyenlő szinusz 35 per 6. Szorzunk 9-cel: szinusz béta körülbelül 0,8604.', show: [lev(tort('sin β', 9), tort('sin 35°', 6), '· 9'), lev('sin β', `${tort('9 · sin 35°', 6)} ≈ 0,8604`, 'visszakeresés')] },
      { say: 'Béta 59,4 fok, vagy a kiegészítője, 120,6 fok.', show: [lev('β<sub>1</sub>', '59,4°', null, { jel: '≈' }), lev('β<sub>2</sub>', '180° − 59,4° = 120,6°', null, { jel: '≈' }), valasz('<b>2</b> háromszög:   β ≈ <b>59,4°</b> vagy <b>120,6°</b>')] },
    ] },
    // 21
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, ami pontot visz! Az első: a bizonyításban csak a hegyesszögű háromszöget nézed. A tompaszög külön eset!', show: sor('red', '1', 'bizonyítás csak hegyesszögű ábrára: a tompaszögű eset hiányzik') },
      { say: 'A második: a szinusztételből R helyett az átmérő jön ki. a per szinusz alfa az 2R!', show: sor('red', '2', `${tort('a', 'sin α')} = <b>2R</b>,   nem R`) },
      { say: 'A harmadik: nem vizsgálod a másik megoldást. Vagy adj meg két háromszöget, vagy írd le, miért esik ki az egyik.', show: sor('red', '3', 'szinuszból szög: β és 180° − β – mindkettőt vizsgáld meg!') },
      { say: 'A negyedik: húrnégyszögben a szemközti szög koszinusza mínusz koszinusz alfa. A szinusz viszont egyenlő!', show: sor('red', '4', 'cos(180° − α) = <b>−</b>cos α,   de   sin(180° − α) = sin α') },
      { say: 'Az ötödik: túl korai kerekítés. Három lépés után egy fél centis hiba lesz belőle. Tartsd a számológép memóriájában a pontos értéket!', show: sor('red', '5', 'korai kerekítés: a részeredményt pontosan vidd tovább!') },
    ] },
    // 22
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A szinusztétel a területképletből következik, a közös érték a köré írt kör átmérője.', show: sor('blue', '1', `${tort('a', 'sin α')} = ${tort('b', 'sin β')} = ${tort('c', 'sin γ')} = 2R`) },
      { say: 'A koszinusztétel vektorokkal két sor: c egyenlő a mínusz b, és skalárisan négyzetre emelünk.', show: sor('purple', '2', `${N(V('c'))} = (${V('a')} − ${V('b')})<sup>2</sup>   ⟶   ${N('c')} = ${N('a')} + ${N('b')} − 2ab · cos γ`) },
      { say: 'A terület négy arca: szinusszal, a köré írt körrel, a beírt körrel és a Hérón-képlettel.', show: sor('green', '3', `T = ${tort('ab · sin γ', 2)} = ${tort('abc', '4R')} = r · s = √(s(s − a)(s − b)(s − c))`) },
      { say: 'Két oldal és egy nem közbezárt szög: vizsgáld meg, hány háromszög van!', show: sor('amber', '4', 'b · sin α &lt; a &lt; b   ⟶   két háromszög') },
      { say: 'A következő videóban emelt szintű érettségi feladatok jönnek. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt feladatok! 💪') },
    ] },
  ],
};
