// Érettségi · Emelt szint · 11. Síkgeometria · 11.3 Négyszögek és sokszögek · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/11-sikgeometria/03-negyszogek-sokszogek (theory.tsx, examples.tsx); weboldal-kulcs: e-negyszogek-sokszogek.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok (2023. máj. 3. a), 2023. okt. 5. a), 2026. okt. 3. b), 2026. máj. 4. c), d))
// a párjában vannak: ../emelt_feladatmegoldas. A középszintű alapok (családfa, szögösszeg, átlók): ../tananyag.
// Visszautalás: kerületi és középponti szögek tétele – 11.4; érintőszakaszok – 11.4 E; T = r · s háromszögre – 11.7 E.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18. Ábrák: ../abrak113.js (rajz, metsz, oszt, erintoNegyszog, szabalyos).
const { sor, kiemelt, jegyzet, eredmeny, valasz, igaz, hamis, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak113');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const GY = (x) => (/^([\d ]+|[a-z])$/i.test(`${x}`) ? `√${x}` : `√(${x})`);
const AB = (id, svg, leiras, w = 620, h = 560) => ({ ...A.abra(id, G.illeszt(svg, w - 10, h), leiras), bal: true, w });

// ---- ábrák ----
// húrnégyszög a köré írt körrel: A 215°, B 320°, C 30°, D 110° (R = 5)  ⟶  α = 150° : 2 = 75°, γ = 210° : 2 = 105°
const KP = (d) => G.polar([0, 0], 5, d);
const HN = { A: KP(215), B: KP(320), C: KP(30), D: KP(110), O: [0, 0] };
const HURNEGY = G.rajz({ s: 46, pont: HN, nevek: 'ABCDO', e: [
  { kor: 'O', sug: 5, tone: 'blue' },
  { sokszog: 'ABCD', fill: 'none', tone: 'purple' },
  { k: 'al', szog: 'DAB', rr: 46, cimke: 'α', tone: 'red' }, { k: 'ga', szog: 'BCD', rr: 46, cimke: 'γ', tone: 'green' },
  { k: 'sug', sz: 'OB', tone: 'amber', r: true }, { k: 'sug', sz: 'OD', tone: 'amber', r: true },
  { k: 'k1', szog: 'BOD', rr: 40, cimke: '2α', tone: 'red', fill: 'piros', r: true },
  { k: 'k2', szog: 'BOD', rr: 54, nagy: true, cimke: '2γ', cd: 90, tone: 'green', fill: 'zold', r: true },
  { k: 'be', szog: 'ABC', rr: 40, cimke: 'β', tone: 'blue', r: true }, { k: 'be', szog: 'CDA', rr: 40, cimke: 'δ', tone: 'blue', r: true },
], nevHely: { O: [-26, 18] } });

// a megfordítás: az ABD köré írt kör, C belül, C′ a BC meghosszabbításán a körön
const C2 = KP(30), CB = G.oszt(HN.B, C2, 0.62);
const INDIREKT = G.rajz({ s: 46, pont: { A: HN.A, B: HN.B, D: HN.D, C: CB, E: C2, O: [0, 0] }, nevek: 'ABDC', e: [
  { kor: 'O', sug: 5, tone: 'blue', szagg: true },
  { sokszog: 'ABCD', fill: 'none', tone: 'purple' },
  { k: 'al', szog: 'DAB', rr: 46, cimke: 'α', tone: 'red' }, { k: 'ga', szog: 'BCD', rr: 38, cimke: 'γ', tone: 'green' },
  { k: 'cv', sz: 'CE', tone: 'amber', w: 4, r: true }, { k: 'cv', sz: 'ED', tone: 'amber', w: 4, r: true }, { k: 'cv', pont: 'E', tone: 'amber', nev: false, r: true },
  { k: 'cv', tx: 'C′', at: C2, d: [30, 0], tone: 'amber', r: true },
  { k: 'c2', szog: 'CED', rr: 36, cimke: '180° − α', cd: 92, tone: 'amber', r: true },
] });

// érintőnégyszög: beírt kör (0; 0), r = 3; érintési pontok: H 150°, E 250°, F 330°, G 60°
const [EA, EB, EC, ED] = G.erintoNegyszog(3, [150, 250, 330, 60]);
const T = (d) => G.polar([0, 0], 3, d);
const EN = { A: EA, B: EB, C: EC, D: ED, E: T(250), F: T(330), G: T(60), H: T(150), O: [0, 0] };
const ERINTO = G.rajz({ s: 56, pont: EN, nevek: 'ABCDO', e: [
  { kor: 'O', sug: 3, tone: 'blue' },
  { sokszog: 'ABCD', fill: 'none', tone: 'purple' },
  { k: 'x', sz: 'AE', tone: 'red', w: 8 }, { k: 'x', sz: 'AH', tone: 'red', w: 8 },
  { k: 'y', sz: 'BE', tone: 'blue', w: 8 }, { k: 'y', sz: 'BF', tone: 'blue', w: 8 },
  { k: 'z', sz: 'CF', tone: 'green', w: 8 }, { k: 'z', sz: 'CG', tone: 'green', w: 8 },
  { k: 'w', sz: 'DG', tone: 'amber', w: 8 }, { k: 'w', sz: 'DH', tone: 'amber', w: 8 },
  { k: 'x', tx: 'x', kozep: 'AE' }, { k: 'x', tx: 'x', kozep: 'AH' }, { k: 'y', tx: 'y', kozep: 'BE' }, { k: 'y', tx: 'y', kozep: 'BF' },
  { k: 'z', tx: 'z', kozep: 'CF' }, { k: 'z', tx: 'z', kozep: 'CG' }, { k: 'w', tx: 'w', kozep: 'DG' }, { k: 'w', tx: 'w', kozep: 'DH' },
  { k: 'r', sz: 'OE', tone: 'blue', szagg: true }, { k: 'r', derek: 'OEB' }, { k: 'r', tx: 'r', kozep: 'OE', d: [-18, 0], tone: 'blue' },
].map((e) => (e.k ? { ...e, r: true } : e)) });

// érintő húrtrapéz: a = 18, c = 8  ⟶  b = 13, m = 12, r = 6
const ETRAP = G.rajz({ s: 30, pont: { A: [0, 0], B: [18, 0], C: [13, 12], D: [5, 12], T: [5, 0], O: [9, 6], K: [9, 0] }, nevek: 'ABCD', e: [
  { k: 'h', sokszog: 'ATD', fill: 'sarga', r: true },
  { sokszog: 'ABCD', fill: 'none', tone: 'purple' },
  { kor: 'O', sug: 6, tone: 'blue' },
  { tx: '18', kozep: 'AB', d: [0, 34] }, { tx: '8', kozep: 'CD', d: [0, -30] },
  { k: 'b', tx: 'b = 13', kozep: 'AD', d: [-62, 0], tone: 'purple', r: true }, { k: 'b', tx: 'b = 13', kozep: 'BC', d: [62, 0], tone: 'purple', r: true },
  { k: 'm', sz: 'DT', szagg: true, r: true }, { k: 'm', derek: 'DTA', r: true }, { k: 'm', tx: '5', kozep: 'AT', d: [0, -22], tone: 'red', r: true },
  { k: 'm', tx: 'm', kozep: 'DT', d: [-22, 30], tone: 'red', r: true },
  { k: 'r', sz: 'OK', tone: 'blue', szagg: true, r: true }, { k: 'r', pont: 'O', tone: 'blue', nev: false, r: true }, { k: 'r', tx: 'r', kozep: 'OK', d: [18, 0], tone: 'blue', r: true },
], elol: ['m', 'b'] });

// szabályos 12-szög: A₁, A₃, A₇, A₁₀
const P12 = G.nevez('ABCDEFGHIJKL', G.szabalyos(12, 5, 120).map((p, i, L) => L[(12 - i) % 12]));
const IDX = (i) => 'ABCDEFGHIJKL'[i - 1];
const TIZENKET = G.rajz({ s: 46, pont: { ...P12, O: [0, 0] }, nevek: '', e: [
  { kor: 'O', sug: 5, tone: '#c3cbe0', w: 3 },
  { sokszog: 'ABCDEFGHIJKL', fill: 'none', tone: '#a9b6d8', w: 3 },
  ...'ABCDEFGHIJKL'.split('').map((p) => ({ pont: p, nev: false, tone: '#8a94b0' })),
  { k: 'q', sokszog: 'ACGJ', fill: 'none', tone: 'purple', w: 6 },
  ...[1, 3, 7, 10].map((i) => ({ tx: `A<tspan font-size="24" dy="8">${i}</tspan>`, at: P12[IDX(i)], d: [P12[IDX(i)][0] * 9, -P12[IDX(i)][1] * 9], m: 36 })),
  { k: 'iv', szog: 'BOC', rr: 70, cimke: '30°', cd: 100, tone: 'amber', fill: 'sarga', r: true }, { k: 'iv', sz: 'OB', tone: 'amber', szagg: true, r: true }, { k: 'iv', sz: 'OC', tone: 'amber', szagg: true, r: true },
  { k: 'a1', szog: 'CAJ', rr: 46, cimke: '105°', cd: 78, tone: 'red', r: true },
  { k: 'a3', szog: 'ACG', rr: 40, cimke: '90°', cd: 72, tone: 'blue', r: true },
  { k: 'a7', szog: 'CGJ', rr: 46, cimke: '75°', cd: 78, tone: 'green', r: true },
  { k: 'a10', szog: 'GJA', rr: 40, cimke: '90°', cd: 72, tone: 'blue', r: true },
] });

// ötágú csillag (nem szabályos): A → C → E → B → D → A; X = AC ∩ EB, Y = AD ∩ EB
const CS = { A: [0.3, 6], B: [5.6, 2.1], C: [3.5, -4.9], D: [-3.9, -4.5], E: [-5.7, 1.6] };
const X = G.metsz(CS.A, CS.C, CS.E, CS.B), Y = G.metsz(CS.A, CS.D, CS.E, CS.B);
const CSILLAG = G.rajz({ s: 42, pont: { ...CS, X, Y }, nevek: 'ABCDE', e: [
  { k: 't2', sokszog: 'CEX', fill: 'kek', r: true }, { k: 't3', sokszog: 'DBY', fill: 'zold', r: true }, { k: 't1', sokszog: 'AXY', fill: 'sarga', r: true },
  { sokszog: 'ACEBD', fill: 'none', tone: 'purple' },
  { k: 'cs', szog: 'CAD', rr: 40, tone: 'red' }, { k: 'cs', szog: 'ACE', rr: 40, tone: 'red' }, { k: 'cs', szog: 'CEB', rr: 40, tone: 'red' },
  { k: 'cs', szog: 'EBD', rr: 40, tone: 'red' }, { k: 'cs', szog: 'BDA', rr: 40, tone: 'red' },
  { k: 'xy', pont: 'X', tone: 'blue' }, { k: 'xy', pont: 'Y', tone: 'green' },
  { k: 'kx', szog: 'AXY', rr: 30, tone: 'blue', n: 2, r: true }, { k: 'ky', szog: 'AYX', rr: 30, tone: 'green', n: 2, r: true },
], nevHely: { X: [22, -22], Y: [-22, -22] } });

module.exports = {
  id: 'erettsegi_11_3_emelt_negyszogek_sokszogek',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Húrnégyszög, érintőnégyszög, sokszögek',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a négyszögek emelt szintű tételeivel foglalkozunk: a húrnégyszöggel és az érintőnégyszöggel.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Rajzolj egy ötágú csillagot egyetlen vonallal, akármilyen ferdére! Mennyi a csillag öt csúcsánál lévő szögek összege?',
      show: [{ t: 'emoji', e: '⭐', at: 0.15 }, { t: 'iras', text: 'A csillag öt csúcsszöge együtt?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Meglepő, de a csillag alakjától nem függ! A videóban bebizonyítjuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a húrnégyszög tétele bizonyítással, az érintőnégyszög tétele, a kettő találkozása az érintő húrtrapézban, és szögszámítás sokszögekben.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Húrnégyszög tétele', szo: 'húrnégyszög' }, { html: 'Érintőnégyszög tétele', szo: 'érintőnégyszög' },
        { html: 'Érintő húrtrapéz', szo: 'érintő húrtrapéz' }, { html: 'Szögek sokszögekben', szo: 'szögszámítás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.3', title: 'Húrnégyszög, érintőnégyszög, sokszögek', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a négyszögek a második rész hosszabb feladataiban jönnek elő: egy húrtrapéz, egy ötszög, egy bicentrikus négyszög.',
        show: kiemelt('purple', 'Az emelt szintű feladatokban', 'trapéz alakú kert, ötszög húrtrapézzal, szimmetrikus trapéz átlói, bicentrikus négyszög területe') },
      { say: 'A húrnégyszög és az érintőnégyszög tétele a szóbelin is előjön, bizonyítással együtt. Ma mindkettőt bebizonyítjuk.',
        show: sor('blue', '1', 'szóbeli tétel: a húrnégyszögek tétele és megfordítása, az érintőnégyszögek tétele') },
      { say: 'Az írásbelin gyakran nem mondják ki, hogy húrnégyszög van az ábrán. Neked kell észrevenned, például két szemközti derékszögből.',
        show: sor('purple', '2', 'keress húrnégyszöget: két szemközti szög összege 180° ⟹ a négy csúcs egy körön van') },
      { say: 'A középszintű alapokat, a családfát, a szögösszeget és az átlók számát a középszintű videóban találod.', show: jegyzet('Alapok: (n − 2) · 180°, n(n − 3)/2, családfa – a 11.3-as középszintű videóban') },
    ] },
    // 3
    { kicker: 'Húrnégyszög', title: 'A húrnégyszögek tétele', steps: [
      { say: 'A húrnégyszög olyan négyszög, amelynek mind a négy csúcsa egy körön van. Az oldalai a kör húrjai, innen a neve.',
        show: [AB('h', HURNEGY, 'húrnégyszög a köré írt körrel, a szögei alfa és gamma', 560), sor('blue', '1', 'húrnégyszög: a négy csúcs egy körön van')] },
      { say: 'Háromszög köré mindig írható kör, négyszög köré nem mindig. A tétel megmondja, mikor: ha a szemközti szögek összege 180 fok.',
        show: eredmeny('konvex négyszög húrnégyszög  ⟺  α + γ = 180°  (és β + δ = 180°)') },
      { say: 'Ez oda-vissza igaz. Ha húrnégyszög, akkor a szemközti szögek összege 180. És ha a szemközti szögek összege 180, akkor húrnégyszög.',
        show: [cs('h', { mutat: ['be'] }), sor('purple', '2', '⟹ szükséges feltétel      ⟸ elégséges feltétel (a megfordítás)')] },
      { say: 'Egy példa: egy húrnégyszög három szöge 74, 105 és 106 fok. Melyik kettő szemközti? A 74 és a 106 összege 180, ezek azok. A 105-tel szemközti szög 75 fok.',
        show: sor('green', '3', '74° + 106° = 180°  ⟶  szemköztiek;   a 105°-kal szemközti: 180° − 105° = <b>75°</b>') },
    ] },
    // 4
    { kicker: 'Húrnégyszög', title: 'Bizonyítás: a szemközti szögek összege 180°', steps: [
      { say: 'Bizonyítsuk be az első irányt! Kösd össze a kör O középpontját a B és a D csúccsal.',
        show: [AB('h', HURNEGY, 'húrnégyszög, a középpont összekötve B-vel és D-vel', 560), cs('h', { mutat: ['sug'] }), sor('blue', '1', 'O a köré írt kör középpontja;  OB és OD sugarak')] },
      { say: 'Az alfa kerületi szög a BCD íven nyugszik. A kerületi és középponti szögek tétele szerint az ugyanehhez az ívhez tartozó középponti szög 2 alfa.',
        show: [cs('h', { mutat: ['k1'] }), sor('red', '2', 'α a BCD ívhez tartozó kerületi szög  ⟶  középponti szög: 2α')] },
      { say: 'A gamma a másik íven, a BAD íven nyugszik. Ahhoz a középponti szög 2 gamma, ez a 180 foknál nagyobb, homorú szög.',
        show: [cs('h', { mutat: ['k2'] }), sor('green', '3', 'γ a BAD ívhez tartozó kerületi szög  ⟶  középponti szög: 2γ')] },
      { say: 'A két középponti szög együtt teljes szög: 2 alfa plusz 2 gamma egyenlő 360 fok. Kettővel osztva: alfa plusz gamma egyenlő 180 fok. Ezt kellett bizonyítani.',
        show: [lev('2α + 2γ', '360°', ': 2'), lev('α + γ', '180°')] },
      { say: 'A kerületi szögek tétele a kör témakörében, a 11.4-es videóban szerepel.', show: jegyzet('Kerületi és középponti szög: a 11.4-es videó') },
    ] },
    // 5
    { kicker: 'Húrnégyszög', title: 'A megfordítás: indirekt bizonyítás', steps: [
      { say: 'Most a megfordítás: ha alfa plusz gamma 180 fok, akkor a négyszög húrnégyszög. Írj kört az A, B, D csúcsok köré! Indirekt tegyük fel, hogy a C nincs rajta.',
        show: [AB('i', INDIREKT, 'az ABD háromszög köré írt kör, a C csúcs a körön belül', 560), sor('blue', '1', 'indirekt feltevés: C nincs az ABD köré írt körön')] },
      { say: 'Először legyen C a körön belül. A BC meghosszabbítása a kört a C vessző pontban metszi. Az ABC vessző D már húrnégyszög, ezért a C vesszőnél 180 mínusz alfa a szög, ami éppen gamma.',
        show: [cs('i', { mutat: ['cv', 'c2'] }), sor('purple', '2', `ABC′D húrnégyszög  ⟶  BC′D∢ = 180° − α = γ`)] },
      { say: 'De a CC vessző D háromszögben a C-nél lévő gamma külső szög, ezért nagyobb a C vesszőnél lévő belső szögnél. Gamma nagyobb gammánál: ez ellentmondás!',
        show: sor('red', '3', 'a CC′D háromszögben γ külső szög  ⟶  γ &gt; BC′D∢ = γ   ellentmondás!') },
      { say: 'Ha a C a körön kívül van, ugyanígy, csak fordítva jön ki az ellentmondás. Tehát a C csak a körön lehet.',
        show: [sor('purple', '4', 'C a körön kívül: a BC szakasz metszi a kört C′-ben, és most a C′-nél van a külső szög ⟶ ellentmondás'), eredmeny('α + γ = 180°  ⟹  ABCD húrnégyszög ∎')] },
    ] },
    // 6
    { kicker: 'Húrnégyszög', title: 'Számolás a húrnégyszög tételével', steps: [
      { say: 'Példa: egy ABCD húrnégyszögben az alfa, béta, gamma szögek aránya 2 az 5-höz a 7-hez. Mekkorák a szögek?',
        show: sor('blue', '❓', 'húrnégyszög:  α : β : γ = 2 : 5 : 7') },
      { say: 'Legyen alfa 2x, béta 5x, gamma 7x. Alfa és gamma szemközti, az összegük 180 fok: 2x plusz 7x egyenlő 180 fok.',
        show: [lev('α + γ', '180°', 'α = 2x,  γ = 7x'), lev('2x + 7x', '180°', 'összevonás')] },
      { say: 'Összevonok: 9x egyenlő 180 fok. Osztok 9-cel: x egyenlő 20 fok.', show: [lev('9x', '180°', ': 9'), lev('x', '20°')] },
      { say: 'Alfa 40, béta 100, gamma 140 fok. A delta a béta kiegészítője: 180 mínusz 100, az 80 fok.',
        show: [sor('green', '•', 'α = 40°,  β = 100°,  γ = 140°,  δ = 180° − 100° = 80°'), sor('green', '✓', 'Ellenőrzés: 40° + 100° + 140° + 80° = 360° ✓')] },
      { say: 'Vigyázz: a 360-at nem oszthatod el 2 plusz 5 plusz 7-tel, mert a delta nincs benne az arányban! Először keresd meg a szemközti párt.',
        show: jegyzet('Hibás: 360° : 14 · 2 … – a δ nincs az arányban! Előbb a szemközti pár: α + γ = 180°.') },
    ] },
    // 7
    { kicker: 'Érintőnégyszög', title: 'Az érintőnégyszögek tétele', steps: [
      { say: 'Az érintőnégyszögbe kör írható: a kör mind a négy oldalt érinti. A középpontja a belső szögfelezők metszéspontja.',
        show: [AB('e', ERINTO, 'érintőnégyszög a beírt körrel', 560), cs('e', { mutat: ['r'] }), sor('blue', '1', 'az érintési pontba húzott sugár merőleges az oldalra')] },
      { say: 'A tétel: egy konvex négyszög akkor és csak akkor érintőnégyszög, ha a szemközti oldalak összege egyenlő.',
        show: eredmeny('konvex négyszög érintőnégyszög  ⟺  a + c = b + d') },
      { say: 'A bizonyítás kulcsa: egy külső pontból a körhöz húzott két érintőszakasz egyenlő. Az A-ból x, a B-ből y, a C-ből z, a D-ből w hosszú.',
        show: [cs('e', { mutat: ['x', 'y', 'z', 'w'] }), sor('purple', '2', 'külső pontból húzott érintőszakaszok egyenlők:  x, y, z, w')] },
      { say: 'Az AB oldal x plusz y, a CD oldal z plusz w. A másik pár: y plusz z, és w plusz x. Mindkét összeg x plusz y plusz z plusz w.',
        show: sor('green', '3', 'a + c = (x + y) + (z + w)      b + d = (y + z) + (w + x)      ⟶  a + c = b + d ∎') },
      { say: 'A megfordítás bizonyítása is indirekt, a húrnégyszöghöz hasonlóan: egy érintőt húzunk, és a háromszög-egyenlőtlenség ad ellentmondást.',
        show: jegyzet('Megfordítás: indirekt – a kör érinti DA-t, AB-t, BC-t; a C-ből húzott másik érintővel a háromszög-egyenlőtlenség sérülne.') },
    ] },
    // 8
    { kicker: 'Érintőnégyszög', title: 'Terület: T = r · s', steps: [
      { say: 'Kösd össze a beírt kör középpontját a négy csúccsal! Négy háromszög keletkezik, mindegyik magassága r, az alapjuk a négy oldal.',
        show: sor('blue', '1', `T = ${tort('a · r', '2')} + ${tort('b · r', '2')} + ${tort('c · r', '2')} + ${tort('d · r', '2')} = r · ${tort('a + b + c + d', '2')}`) },
      { say: 'Így a terület r-szer s, ahol s a félkerület. Ugyanúgy, mint a háromszögnél! Érintőnégyszögben a félkerület a plusz c.',
        show: eredmeny('T = r · s,   ahol s = a + c = b + d') },
      { say: 'Példa: egy érintőnégyszög három egymást követő oldala 9, 12 és 15 centi, a beírt kör sugara 4 centi. Mekkora a negyedik oldal? A szemközti oldalak összege egyenlő: 9 plusz 15 egyenlő 12 plusz d. A bal oldal 24.',
        show: [lev('9 + 15', '12 + d', 'a + c = b + d'), lev('24', '12 + d', '− 12')] },
      { say: 'Kivonok 12-t: d egyenlő 12 centi.', show: lev('12', 'd') },
      { say: 'A félkerület 9 plusz 15, az 24. A terület 4-szer 24, vagyis 96 négyzetcenti.', show: [sor('green', '•', 's = 9 + 15 = 24 cm   ⟶   T = 4 · 24 = 96 cm²'), valasz('d = <b>12 cm</b>,   T = <b>96 cm²</b>')] },
      { say: 'Ha r a kérdés, fordítsd meg: számold ki a területet másképp, és oszd el a félkerülettel. Ez a kettős területszámítás.', show: jegyzet('r keresése: T kétféleképpen ⟶ r = T : s') },
    ] },
    // 9
    { kicker: 'Speciális négyszögek', title: 'Melyik mindig húr- vagy érintőnégyszög?', steps: [
      { say: 'Döntsük el! Minden húrtrapéz húrnégyszög? Az egy alapon fekvő szögei egyenlők, egy száron fekvők összege 180. Így a szemközti szögek összege is 180, tehát igaz.',
        show: igaz('Minden húrtrapéz húrnégyszög.      (így a téglalap és a négyzet is)') },
      { say: 'Minden paralelogramma húrnégyszög? A szemközti szögei egyenlők, összegük csak akkor 180, ha mind derékszög. Ez hamis, csak a téglalap az.',
        show: hamis('Minden paralelogramma húrnégyszög.      csak a téglalap') },
      { say: 'Minden deltoid érintőnégyszög? Oldalai a, a, b, b sorrendben, a szemközti oldalak összege mindkét párra a plusz b. Ez igaz.',
        show: igaz('Minden deltoid érintőnégyszög.      a + b = a + b  (így a rombusz is)') },
      { say: 'Minden téglalap érintőnégyszög? A szemközti oldalak összege 2a és 2b, ez csak a négyzetnél egyenlő. Hamis.',
        show: hamis('Minden téglalap érintőnégyszög.      csak a négyzet') },
      { say: 'A négyzet az egyetlen, amelyik mindig mindkettő. Az ilyen négyszöget bicentrikusnak hívjuk: van köré írt és beírt köre is.',
        show: jegyzet('Bicentrikus: húr- és érintőnégyszög is (pl. a négyzet, az érintő húrtrapéz, a derékszögű deltoid)') },
    ] },
    // 10
    { kicker: 'Érintő húrtrapéz', title: 'Az érintő húrtrapéz', steps: [
      { say: 'Az emelt feladatok kedvence az érintő húrtrapéz. Legyenek az alapjai 18 és 8 centi. Mekkora a szára, a beírt kör sugara és a területe?',
        show: [AB('t', ETRAP, 'érintő húrtrapéz a beírt körrel: alapjai 18 és 8', 620), sor('blue', '❓', 'húrtrapéz + érintőnégyszög:  a = 18,  c = 8')] },
      { say: 'Érintőnégyszög, ezért a két alap összege a két szár összege: 18 plusz 8 egyenlő 2b. Osztok 2-vel: a szár 13 centi. Ez éppen az alapok átlaga, a középvonal.',
        show: [cs('t', { mutat: ['b'] }), lev('18 + 8', '2b', ': 2'), lev('13', 'b')] },
      { say: 'A levágott derékszögű háromszögben a vízszintes befogó 18 mínusz 8, osztva 2-vel, az 5. Pitagorasz-tétel: m négyzet plusz 5 négyzet egyenlő 13 négyzet. Kivonok 25-öt: m négyzet egyenlő 144. Gyököt vonok: m egyenlő 12.',
        show: [cs('t', { mutat: ['h', 'm'] }), lev(`${N('m')} + ${N(5)}`, N(13), '− 25', { uj: true }), lev(N('m'), '144', '√'), lev('m', '12')] },
      { say: 'A beírt kör az alapokat érinti, ezért az átmérője a magasság: r egyenlő 6. A terület: 13-szor 12, az 156 négyzetcenti.',
        show: [cs('t', { mutat: ['r'] }), sor('green', '•', 'r = m : 2 = 6 cm      T = 13 · 12 = 156 cm²   (= r · s = 6 · 26 ✓)')] },
      { say: 'Általánosan is igaz: érintő húrtrapézban a szár az alapok számtani, a magasság a mértani közepe. Itt gyök alatt 18-szor 8, az gyök 144, vagyis 12.',
        show: eredmeny(`érintő húrtrapéz:  b = ${tort('a + c', '2')},   m = 2r = ${GY('ac')}`) },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben egy érintőnégyszög három egymást követő oldala 5, 8 és 11 centi. Mekkora a negyedik? A b) részben egy húrnégyszög két szomszédos szöge 64 és 117 fok. Mekkora a másik kettő? A c) részben egy érintő húrtrapéz alapjai 25 és 4 centi. Mekkora a szára, a magassága és a területe? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Érintőnégyszög: a = 5 cm, b = 8 cm, c = 11 cm.   d = ?\nb)  Húrnégyszög: α = 64°, β = 117°.   γ = ?   δ = ?\nc)  Érintő húrtrapéz: a = 25 cm, c = 4 cm.   b = ?   m = ?   T = ?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a szemközti oldalak összege egyenlő: 5 plusz 11 egyenlő 8 plusz d, vagyis 16 egyenlő 8 plusz d. Kivonok 8-at: d egyenlő 8 centi.',
        show: [sor('blue', 'a', 'érintőnégyszög:   a + c = b + d'), lev('5 + 11', '8 + d', 'összevonás'), lev('16', '8 + d', '− 8'), lev('8', 'd')] },
      { say: 'A b) részben a gamma az alfával szemközti: 180 mínusz 64, az 116 fok. A delta a béta mellé: 180 mínusz 117, az 63 fok.', show: sor('purple', 'b', 'γ = 180° − 64° = 116°,   δ = 180° − 117° = 63°') },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1., a c) rész megoldása', steps: [
      { say: 'A c) részben az érintő húrtrapéz alapjai 25 és 4 centi. A két szár összege az alapok összege: 2b egyenlő 25 plusz 4, az 29. Osztok 2-vel: b egyenlő 14,5 centi.',
        show: [sor('green', 'c', 'érintő húrtrapéz:   a = 25,   c = 4'), lev('2b', '25 + 4', 'összevonás'), lev('2b', '29', ': 2'), lev('b', '14,5')] },
      { say: 'A magasság az alapok mértani közepe: m négyzet egyenlő 25-ször 4, az 100. Gyököt vonok: m egyenlő 10 centi.', show: [lev(N('m'), '25 · 4', 'mértani közép', { uj: true }), lev(N('m'), '100', '√'), lev('m', '10')] },
      { say: 'A terület a középvonalszor magasság: 14,5-ször 10, az 145 négyzetcenti. Ellenőrzés Pitagorasz-tétellel: a levágott befogó 10,5, és 100 plusz 110,25 az 210,25, ez éppen 14,5 négyzete.',
        show: [sor('green', '✓', `Ellenőrzés: ${N(10)} + ${N('10,5')} = 210,25 = ${N('14,5')} ✓`), valasz('b = <b>14,5 cm</b>,   m = <b>10 cm</b>,   T = 14,5 · 10 = <b>145 cm²</b>')] },
    ] },
    // 13
    { kicker: 'Sokszögek', title: 'Négyszög a szabályos 12-szög csúcsaiból', steps: [
      { say: 'Egy szabályos tizenkétszög csúcsai közül kiválasztjuk az A1, A3, A7, A10 pontokat. Mekkorák a négyszög szögei?',
        show: [AB('d', TIZENKET, 'szabályos tizenkétszög, benne az A1 A3 A7 A10 négyszög', 560), sor('blue', '💡', 'a szabályos sokszög csúcsai egy körön vannak: a négyszög húrnégyszög')] },
      { say: 'A szabályos sokszög minden csúcsa a köré írt körön van. A 12 csúcs 12 egyenlő ívre osztja a kört, egy ív 30 fokos középponti szöghöz tartozik.',
        show: [cs('d', { mutat: ['iv'] }), sor('purple', '1', 'egy ív: 360° : 12 = 30°  (középponti szög)')] },
      { say: 'Az A1-nél lévő kerületi szög a szemközti íven nyugszik, A3-tól A10-ig, ez 7 ív, 210 fok. A kerületi szög ennek a fele: 105 fok.',
        show: [cs('d', { mutat: ['a1'] }), sor('red', '2', 'A₁-nél: az A₃A₇A₁₀ ív 7 · 30° = 210°   ⟶   105°')] },
      { say: 'Az A3-nál az A7-től A1-ig tartó ív 6 ív, 180 fok: a szög 90 fok. Az A7-nél 5 ív, 150 fok: 75 fok. Az A10-nél ismét 6 ív: 90 fok.',
        show: [cs('d', { mutat: ['a3', 'a7', 'a10'] }), sor('green', '3', 'A₃: 6 ív ⟶ 90°   ·   A₇: 5 ív ⟶ 75°   ·   A₁₀: 6 ív ⟶ 90°')] },
      { say: 'Ellenőrzés: 105 plusz 75 az 180, és 90 plusz 90 is 180. A szemközti szögek összege 180, ahogy húrnégyszögben kell.',
        show: [sor('green', '✓', 'Ellenőrzés: 105° + 75° = 90° + 90° = 180° ✓'), valasz('a szögek: <b>105°, 90°, 75°, 90°</b>')] },
    ] },
    // 14
    { kicker: 'Sokszögek', title: 'Bizonyítás: legfeljebb három hegyesszög', steps: [
      { say: 'Egy tipikus bizonyítási feladat: igazold, hogy egy konvex sokszögnek legfeljebb három hegyesszöge lehet!',
        show: sor('blue', '❓', 'Állítás: egy konvex sokszögnek legfeljebb 3 hegyesszöge van.') },
      { say: 'A trükk: a belső szögek helyett a külső szögeket nézd! Ha egy belső szög hegyesszög, akkor a mellette lévő külső szög 90 foknál nagyobb.',
        show: sor('purple', '1', 'belső szög &lt; 90°   ⟺   külső szög = 180° − belső &gt; 90°') },
      { say: 'Indirekt: tegyük fel, hogy van négy hegyesszög. Akkor négy külső szög mindegyike nagyobb 90 foknál, ezek összege már több, mint 360 fok.',
        show: sor('red', '2', 'ha 4 hegyesszög lenne:  4 külső szög &gt; 4 · 90° = 360°') },
      { say: 'De a külső szögek összege pontosan 360 fok, és mindegyik pozitív. Ez ellentmondás, tehát legfeljebb három hegyesszög lehet.',
        show: eredmeny('a külső szögek összege = 360°  ⟹  legfeljebb 3 hegyesszög ∎') },
      { say: 'Három lehet, például egy hegyesszögű háromszögben. Ilyenkor a megengedett maximumot egy példával is érdemes megmutatni.', show: jegyzet('Példa a 3-ra: hegyesszögű háromszög – a „legfeljebb” határa elérhető.') },
    ] },
    // 15
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: az ötágú csillag', steps: [
      { say: 'És itt a videó eleji kérdés! Mennyi egy ötágú csillag öt csúcsszögének összege? Nézzünk egy ferde csillagot!',
        show: [AB('c', CSILLAG, 'egy nem szabályos ötágú csillag', 560), sor('blue', '❓', 'A + B + C + D + E = ?  (a csúcsoknál lévő szögek)')] },
      { say: 'Az EB vonal az AC-t X-ben, az AD-t Y-ban metszi. Nézd a kék CEX háromszöget! Az X-nél lévő külső szöge a két nem mellette fekvő belső szög összege: C plusz E.',
        show: [cs('c', { mutat: ['t2', 'kx'] }), sor('blue', '1', 'a CEX háromszögben a külső szög:  AXY∢ = C + E')] },
      { say: 'Ugyanígy a zöld DBY háromszögben az Y-nál lévő külső szög D plusz B.', show: [cs('c', { mutat: ['t3', 'ky'] }), sor('green', '2', 'a DBY háromszögben:  AYX∢ = D + B')] },
      { say: 'És most a sárga AXY háromszög! A szögei: A, valamint C plusz E, és D plusz B. Egy háromszög szögeinek összege 180 fok.',
        show: [cs('c', { mutat: ['t1'] }), sor('purple', '3', 'az AXY háromszögben:  A + (C + E) + (D + B) = 180°')] },
      { say: 'Tehát bármilyen ötágú csillag csúcsszögeinek összege 180 fok. A szabályos csillagnál ez ötször 36 fok.',
        show: valasz('A csúcsszögek összege mindig <b>180°</b>   (szabályos csillagnál 5 · 36°)') },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: összekevered a két tételt. Húrnégyszögnél a szögekről, érintőnégyszögnél az oldalakról szól.',
        show: sor('red', '1', 'húrnégyszög: <b>szögek</b> (α + γ = 180°)      érintőnégyszög: <b>oldalak</b> (a + c = b + d)') },
      { say: 'A második: szomszédos szögeket adsz össze szemközti helyett. A húrnégyszögben a szemköztiek összege 180!', show: sor('red', '2', 'α + γ, β + δ – szemköztiek, nem szomszédosak') },
      { say: 'A harmadik: csak az egyik irányt bizonyítod, amikor a tétel akkor és csak akkor alakú. A szóbelin mindkét irány kell.', show: sor('red', '3', '„akkor és csak akkor” ⟶ mindkét irányt bizonyítani kell') },
      { say: 'A negyedik: azt hiszed, minden paralelogramma érintőnégyszög. Csak a rombusz!', show: sor('red', '4', 'paralelogramma: húrnégyszög csak téglalapként, érintőnégyszög csak rombuszként') },
      { say: 'Az ötödik: a beírt kör sugarát az átló felével azonosítod. Az érintő húrtrapézban a magasság fele a sugár!', show: sor('red', '5', 'érintő húrtrapéz: r = m : 2,  nem az átló fele') },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Az a) részben egy szabályos tízszög csúcsai közül kiválasztjuk az A1, A4 és A8 pontokat. Mekkorák a háromszög szögei? A b) részben: lehet-e egy konvex hatszögnek négy hegyesszöge? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: 'a)  Az A₁A₂…A₁₀ szabályos tízszög csúcsai közül kiválasztjuk az A₁, A₄, A₈ pontokat. Mekkorák az A₁A₄A₈ háromszög szögei?\nb)  Lehet-e egy konvex hatszögnek négy hegyesszöge?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben egy ív 36 fok. Az A1-nél az A4-től A8-ig tartó ív 4 ív, 144 fok: a szög 72 fok.', show: sor('blue', 'a', 'egy ív: 36°;   A₁-nél: A₄A₈ ív = 4 · 36° = 144°   ⟶   72°') },
      { say: 'Az A4-nél az A8-tól A1-ig 3 ív, 108 fok: 54 fok. Az A8-nál az A1-től A4-ig szintén 3 ív: 54 fok. Ellenőrzés: 72 plusz 54 plusz 54, az 180.',
        show: [sor('blue', '→', 'A₄-nél: 3 ív ⟶ 54°;   A₈-nál: 3 ív ⟶ 54°'), sor('green', '✓', 'Ellenőrzés: 72° + 54° + 54° = 180° ✓')] },
      { say: 'A b) részben nem lehet: négy hegyesszögnél négy külső szög már több lenne 360 foknál. Ez a most bizonyított tétel.', show: sor('purple', 'b', 'nem: 4 hegyesszög ⟹ 4 külső szög &gt; 360° – ellentmondás') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Húrnégyszög: a szemközti szögek összege 180 fok, oda-vissza. Bizonyítás: középponti szögekkel, a megfordítás indirekt.',
        show: sor('blue', '1', 'húrnégyszög ⟺ α + γ = 180°;   bizonyítás: 2α + 2γ = 360°, megfordítás: indirekt, külső szög') },
      { say: 'Érintőnégyszög: a szemközti oldalak összege egyenlő, mert a külső pontból húzott érintőszakaszok egyenlők. A terület r-szer s.',
        show: sor('purple', '2', 'érintőnégyszög ⟺ a + c = b + d;   T = r · s') },
      { say: 'Érintő húrtrapézban a szár az alapok számtani, a magasság a mértani közepe.', show: sor('green', '3', `b = ${tort('a + c', '2')},   m = 2r = ${GY('ac')}`) },
      { say: 'Szabályos sokszögben a csúcsok egy körön vannak: a szögeket kerületi szögekkel számolod. A külső szögek összege 360 fok, ebből sok bizonyítás jön.',
        show: sor('amber', '4', 'szabályos n-szög: egy ív 360°/n, kerületi szög = ív fele;   külső szögek: 360°') },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Húr- és érintőnégyszög: megvan! Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
