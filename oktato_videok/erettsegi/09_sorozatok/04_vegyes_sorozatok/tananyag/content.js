// Érettségi · 9. Sorozatok · 9.4 Számtani és mértani sorozat együtt · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/09-sorozatok/04-vegyes-sorozatok (theory.tsx, examples.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21.
// Ábrák: ../abrak94.js (két sor szalag, négy szám lánca, kiemelt tagok), ../../../08_fuggvenyek/grafikon.js (két sorozat pontjai).
const { sor, kiemelt, jegyzet, eredmeny, cs, fej, tabla, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const S = require('../abrak94');
const G = require('../../../08_fuggvenyek/grafikon');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const OSZ = '1.1fr 1.5fr 1.5fr';

// ---- ábrák ----
const KOZEP = S.kettos(['a', 'b', 'c'], ['a', 'b', 'c'], { fiv: '+d', liv: '·q', fnev: 'számtani', lnev: 'mértani', latszik: false });
const MOD1 = S.kettos(['2', '6', '10'], ['2', '6', '18'], { fiv: '+4', liv: '·3', mod: ['', '', '+8'], fnev: 'számtani', lnev: 'mértani' });
const FEJT = S.kettos(['2', '5', '8'], ['3', '6', '12'], { fiv: '+3', liv: '·2', mod: ['+1', '+1', '+4'], fnev: 'számtani', lnev: 'mértani' });
const MOD2 = S.kettos(['3', '6', '12'], ['3', '6', '9'], { fiv: '·2', liv: '+3', mod: ['', '', '−3'], fnev: 'mértani', lnev: 'számtani' });
const LANC = S.lanc(['0', '6', '12', '24']);
const KIEM = S.kiemelt(5, [1, 2, 5], { tagok: ['4', '12', '20', '28', '36'], dlab: ['1 lépés', '3 lépés'], qlab: ['·3', '·3'] });
const PA = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ k: 'a' + n, x: n, y: 200 + 100 * (n - 1), szin: 'kek' }));
const PB = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ k: 'b' + n, x: n, y: 20 * 2 ** (n - 1), szin: 'lila' }));
const GRAF = G.koord({ from: 0, to: 9, lo: 0, hi: 2800, lepesX: 1, lepesY: 500, racs: false, xnev: 'hét', ynev: 'követő', w: 760, h: 560, sz: 600,
  pontok: [...PA, ...PB] });
const AK = PA.map((p) => p.k).join('+'), BK = PB.map((p) => p.k).join('+');

module.exports = {
  id: 'erettsegi_9_4_vegyes_sorozatok',
  course: 'Érettségi · 9. Sorozatok',
  lesson: 'Számtani és mértani sorozat együtt',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a számtani és a mértani sorozatot egyszerre használjuk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Három szám számtani sorozatot alkot, az összegük 15. Ha az elsőhöz 1-et, a másodikhoz 1-et, a harmadikhoz 4-et adsz, mértani sorozatot kapsz. Melyik ez a három szám?',
      show: [{ t: 'iras', text: 'x + y + z = 15   (számtani)', at: 0.25 }, { t: 'iras', text: 'x + 1,  y + 1,  z + 4   (mértani)', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A válasz a videó közepén jön. Elárulom: két megoldás van!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a két sorozat összevetése, az ügyes jelölés, a módosított tagok, és hogy melyik nő gyorsabban.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A két sorozat összevetése', szo: 'összevetése' },
        { html: 'Közép-tulajdonság, ügyes jelölés', szo: 'jelölés' },
        { html: 'Módosított tagok, négy szám', szo: 'módosított' },
        { html: 'Melyik nő gyorsabban?', szo: 'gyorsabban' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 9. Sorozatok · 9.4', title: 'Számtani és mértani sorozat együtt', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Ebben a feladattípusban nincs új képlet. Amit a számtani és a mértani sorozatról tanultál, azt használjuk, csak egyszerre.',
        show: kiemelt('blue', 'Nincs új képlet', 'A 9.2 és a 9.3 eszközei – <b>egy feladatban együtt</b>.') },
      { say: 'A tipikus feladat: három szám számtani sorozatot alkot, kicsit megváltoztatjuk őket, és mértani sorozatot kapunk. Melyik ez a három szám?',
        show: sor('green', '1', 'három szám: számtani ⟶ módosítás ⟶ mértani (vagy fordítva)') },
      { say: 'Középszinten ritkán önálló feladat, inkább egy sorozatos feladat része. Emelt szinten 2025-ben és 2026-ban is volt ilyen, 7-8 pontért.',
        show: sor('purple', '2', 'középszint: egy feladat része;   emelt: 2025, 2026 – 7–8 pont') },
      { say: 'A végén szinte mindig egy másodfokú egyenlet jön ki, és két megoldás. A pontvesztés oka általában az, hogy a második megoldás lemarad, vagy nincs ellenőrzés.',
        show: jegyzet('A pontvesztés oka: lemarad a második megoldás, vagy az ellenőrzés.') },
    ] },
    // 3
    { kicker: 'Összevetés', title: 'A két sorozat egymás mellett', steps: [
      { say: 'Tegyük egymás mellé a két sorozatot! A számtani sorozatban mindig ugyanannyit adunk hozzá, ez a d. A mértaniban mindig ugyanannyival szorzunk, ez a q.',
        show: [fej(['', 'számtani', 'mértani'], OSZ), tabla(['lépés', '+ d', '· q'], OSZ)] },
      { say: 'Az n-edik tag: a számtaniban a egy plusz n mínusz 1-szer d, a mértaniban a egy szorozva q az n mínusz egyediken.',
        show: tabla(['n-edik tag', `${a('n')} = ${a(1)} + (n − 1)d`, `${a('n')} = ${a(1)} · q<sup>n−1</sup>`], OSZ) },
      { say: 'Az első n tag összege: a számtaniban az első és az utolsó tag átlaga szorozva n-nel. A mértaniban a egy szorozva q az n-ediken mínusz 1, per q mínusz 1.',
        show: tabla(['összeg', `n · ${'(' + a(1) + ' + ' + a('n') + ')'} / 2`, `${a(1)} · (q<sup>n</sup> − 1) / (q − 1)`], OSZ) },
      { say: 'Az állandó sorozat mindkettő: a számtaniban d egyenlő 0, a mértaniban q egyenlő 1.',
        show: tabla(['állandó', 'd = 0', 'q = 1'], OSZ) },
      { say: 'És egy fontos különbség: a mértani sorozatban egyik tag sem lehet 0. A számtaniban a 0 is tag lehet.',
        show: jegyzet('Mértani sorozatban <b>nincs 0 tag</b>, számtaniban lehet.') },
    ] },
    // 4
    { kicker: 'Az eszköz', title: 'Három szám: a közép-tulajdonság', steps: [
      { say: 'Ha három szomszédos tagról van szó, nem kell a egy, d és q. Elég a középső tag tulajdonsága. Nézzük az a, b, c számokat ebben a sorrendben!',
        show: [{ ...A.abra('k', KOZEP, 'a, b, c fent számtani, lent mértani sorozatként'), bal: true, w: 620 }, sor('blue', '?', 'a, b, c   –   ebben a sorrendben')] },
      { say: 'Ha számtani sorozat, akkor a középső a két szélső számtani közepe: 2b egyenlő a plusz c.',
        show: [cs('k', { mutat: ['fi0+fi1', 'fn'] }), sor('green', '1', 'számtani:   2b = a + c')] },
      { say: 'Ha mértani, akkor a középső négyzete a két szélső szorzata: b négyzet egyenlő a-szor c.',
        show: [cs('k', { mutat: ['l0+l1+l2', 'li0+li1', 'ln'] }), sor('purple', '2', `mértani:   ${N('b')} = a · c`)] },
      { say: 'De vigyázz! A 0, 0, 5 is kielégíti ezt az egyenletet, mégsem mértani sorozat, mert van benne 0. Ezért a mértaninál mindig ellenőrizd, hogy nincs-e 0 tag.',
        show: sor('red', '!', `0, 0, 5:   ${N('0')} = 0 · 5 igaz, mégsem mértani – van benne 0!`) },
      { say: 'Ez a két egyenlet a mai videó főszereplője.',
        show: telj(kiemelt('blue', 'Három szám (ebben a sorrendben)', `számtani  ⟺  <b>2b = a + c</b>            mértani  ⟺  <b>${N('b')} = ac</b>  és egyik sem 0`)) },
    ] },
    // 5
    { kicker: 'Felismerés', title: 'Melyik sorozat?', steps: [
      { say: 'Gyakoroljunk! Az első sorozat: 3, 7, 11, 15. Mindig 4-et adunk hozzá, tehát számtani.', show: sor('green', '1', '3, 7, 11, 15, …', 'számtani') },
      { say: 'A második: 3, 6, 12, 24. Mindig 2-vel szorzunk, tehát mértani.', show: sor('purple', '2', '3, 6, 12, 24, …', 'mértani') },
      { say: 'A harmadik: 8, mínusz 4, 2, mínusz 1. A különbség nem állandó, de a hányados mindig mínusz egy fél. Ez is mértani, negatív hányadossal.',
        show: sor('purple', '3', '8, −4, 2, −1, …', 'mértani') },
      { say: 'A negyedik: 5, 5, 5, 5. Itt d egyenlő 0, és q egyenlő 1, tehát mindkettő.', show: sor('amber', '4', '5, 5, 5, 5, …', 'mindkettő') },
      { say: 'Az ötödik: 1, 4, 9, 16. A különbségek 3, 5, 7, a hányadosok sem egyeznek. Ez egyik sem.', show: sor('red', '5', '1, 4, 9, 16, …', 'egyik sem') },
    ] },
    // 6
    { kicker: 'Az eszköz', title: 'Lehet-e egyszerre számtani és mértani?', steps: [
      { say: 'Lehet-e három szám egyszerre számtani és mértani sorozat, ugyanabban a sorrendben? Nézzük!',
        show: sor('blue', '?', `2b = a + c   és   ${N('b')} = ac   egyszerre?`) },
      { say: 'Emeljük négyzetre az első egyenletet: 4b négyzet egyenlő a plusz c a négyzeten. A bal oldalon b négyzet helyére ac-t írunk.',
        show: [lev('2b', 'a + c', 'négyzetre emelés'), lev(`4${N('b')}`, N('(a + c)'), `${N('b')} = ac`), lev('4ac', N('(a + c)'), 'zárójelbontás')] },
      { say: 'Kibontom a jobb oldalt, és kivonok 4ac-t: 0 egyenlő a négyzet mínusz 2ac plusz c négyzet. Ez éppen a mínusz c a négyzeten. Egy négyzet csak úgy lehet 0, ha a egyenlő c, és akkor b is ugyanannyi.',
        show: [lev('4ac', `${N('a')} + 2ac + ${N('c')}`, '− 4ac'), lev('0', `${N('a')} − 2ac + ${N('c')}`, 'teljes négyzet'), lev('0', N('(a − c)'), 'a = c,   és így b = a')] },
      { say: 'Csak az állandó sorozat ilyen. Ezért kell a feladatokban módosítani a számokat: különben nem lenne érdekes a feladat.',
        show: eredmeny('Egyszerre számtani és mértani: csak az állandó sorozat (a = b = c).') },
    ] },
    // 7
    { kicker: 'Ügyes jelölés', title: 'Kevesebb ismeretlen', steps: [
      { say: 'Három számhoz elsőre három ismeretlen kellene. De ha a jelölésbe beépíted az egyik sorozatot, elég kettő, sőt, az egyik azonnal megvan.',
        show: kiemelt('purple', 'A trükk', 'Az egyik sorozatot <b>építsd bele a jelölésbe</b>!') },
      { say: 'Ha a három szám számtani, és az összegük adott: jelöld őket a mínusz d, a, a plusz d alakban! Az összeg 3a, így a középső tag azonnal megvan.',
        show: sor('green', '1', 'számtani, összeg adott:   a − d,  a,  a + d   ⟶   összeg = 3a') },
      { say: 'Például ha az összeg 18, akkor 3a egyenlő 18. Osztok 3-mal: a középső tag 6. Akármennyi is d! A három szám 6 mínusz d, 6, 6 plusz d.', show: [lev('3a', '18', ': 3', { tone: 'green' }), lev('a', '6', 'a számok:   6 − d,  6,  6 + d', { tone: 'green' })] },
      { say: 'Ha a három szám mértani, és az összegük adott: a, aq, aq négyzet.',
        show: sor('purple', '2', `mértani, összeg adott:   a,  aq,  a${N('q')}`) },
      { say: 'Ha mértani, és a szorzatuk adott: b per q, b, bq. A szorzat b a köbön, így a középső tag ebből is azonnal megvan.',
        show: sor('purple', '3', 'mértani, szorzat adott:   b/q,  b,  bq   ⟶   szorzat = b<sup>3</sup>') },
    ] },
    // 8
    { kicker: '1. alaptípus', title: 'Számtaniból mértani', steps: [
      { say: 'Az első alaptípus. Három szám számtani sorozatot alkot, az összegük 18. Ha a harmadikhoz 8-at adunk, mértani sorozatot kapunk. Melyik ez a három szám?',
        show: sor('blue', '?', 'összeg 18;   harmadik + 8   ⟶   mértani') },
      { say: 'A jelölés: 6 mínusz d, 6, 6 plusz d, mert az összeg 18. A harmadikhoz 8-at adunk: 6 mínusz d, 6, 14 plusz d.',
        show: sor('blue', '•', 'eredeti:  6 − d,  6,  6 + d          módosítva:  6 − d,  6,  14 + d') },
      { say: 'A módosított számok mértani sorozatot alkotnak: a középső négyzete a két szélső szorzata. Kibontom a zárójeleket: 36 egyenlő 84 mínusz 8d mínusz d négyzet. Mindent a bal oldalra rendezek: d négyzet plusz 8d mínusz 48 egyenlő 0.',
        show: [lev(N('6'), '(6 − d)(14 + d)', 'zárójelbontás'), lev('36', `84 − 8d − ${N('d')}`, `+ ${N('d')} + 8d − 84`), lev(`${N('d')} + 8d − 48`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképletben a gyökjel alatt 64 plusz 192 áll, az 256, a gyöke 16. A gyökök: d egyenlő 4 és d egyenlő mínusz 12. Mindkettőt végig kell vinni!',
        show: [lev('d<sub>1,2</sub>', `${tort('−8 ± √(64 + 192)', '2')} = ${tort('−8 ± 16', '2')}`), lev('d<sub>1</sub>', '4'), lev('d<sub>2</sub>', '−12')] },
    ] },
    // 9
    { kicker: '1. alaptípus', title: 'Számtaniból mértani: a két megoldás', steps: [
      { say: 'd egyenlő 4-nél a számok 2, 6, 10. A harmadikhoz 8-at adva 2, 6, 18, ez mértani, a hányados 3.',
        show: [{ ...A.abra('m', MOD1, 'számtani sorozat, a harmadik taghoz 8-at adva mértani'), bal: true, w: 620 }, cs('m', { mutat: ['fi0+fi1', 'fn', 'm2', 'l0+l1+l2', 'li0+li1', 'ln'] }), sor('green', '✓', 'd = 4:   2, 6, 10   ⟶   2, 6, 18   (q = 3)')] },
      { say: 'd egyenlő mínusz 12-nél a számok 18, 6, mínusz 6. Módosítva 18, 6, 2, ez is mértani, a hányados egyharmad.',
        show: sor('green', '✓', 'd = −12:   18, 6, −6   ⟶   18, 6, 2   (q = 1/3)') },
      { say: 'Két teljes értékű megoldás! Ha a feladat nem kéri, hogy növekvő vagy pozitív legyen a sorozat, mindkettőt meg kell adni.',
        show: jegyzet('Két megoldás: <b>2, 6, 10</b> és <b>18, 6, −6</b>. Ha nincs kikötés, mindkettő kell!') },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Három szám számtani, az összegük 15. Az elsőhöz 1-et, a másodikhoz 1-et, a harmadikhoz 4-et adunk, és mértani sorozatot kapunk.',
        show: sor('blue', '?', 'összeg 15;   +1,  +1,  +4   ⟶   mértani') },
      { say: 'Az összegből a középső tag 5. A számok: 5 mínusz d, 5, 5 plusz d. Módosítva: 6 mínusz d, 6, 9 plusz d.',
        show: sor('blue', '•', 'eredeti:  5 − d,  5,  5 + d          módosítva:  6 − d,   6,   9 + d') },
      { say: 'A mértani feltétel: 36 egyenlő 6 mínusz d szorozva 9 plusz d-vel. Kibontva a jobb oldal 54 mínusz 3d mínusz d négyzet. Mindent a bal oldalra rendezek: d négyzet plusz 3d mínusz 18 egyenlő 0.',
        show: [lev(N('6'), '(6 − d)(9 + d)', 'zárójelbontás'), lev('36', `54 − 3d − ${N('d')}`, `+ ${N('d')} + 3d − 54`), lev(`${N('d')} + 3d − 18`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképletben a gyökjel alatt 9 plusz 72, az 81, a gyöke 9. Tehát d egyenlő 3, vagy d egyenlő mínusz 6.',
        show: [lev('d<sub>1,2</sub>', `${tort('−3 ± √(9 + 72)', '2')} = ${tort('−3 ± 9', '2')}`), lev('d<sub>1</sub>', '3'), lev('d<sub>2</sub>', '−6')] },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a két megoldás', steps: [
      { say: 'd egyenlő 3-nál a számok 2, 5, 8, módosítva 3, 6, 12, ez mértani, a hányados 2.',
        show: [{ ...A.abra('f', FEJT, '2, 5, 8 és a módosított 3, 6, 12'), bal: true, w: 620 }, cs('f', { mutat: ['fi0+fi1', 'fn', 'm0+m1+m2', 'l0+l1+l2', 'li0+li1', 'ln'] }), sor('green', '✓', 'd = 3:   2, 5, 8   ⟶   3, 6, 12   (q = 2)')] },
      { say: 'd egyenlő mínusz 6-nál a számok 11, 5, mínusz 1, módosítva 12, 6, 3. Ez is mértani, a hányados egy fél.',
        show: sor('green', '✓', 'd = −6:   11, 5, −1   ⟶   12, 6, 3   (q = 1/2)') },
      { say: 'A válasz tehát: 2, 5, 8, vagy 11, 5, mínusz 1. Megtaláltad mindkettőt?',
        show: eredmeny('2, 5, 8   vagy   11, 5, −1') },
    ] },
    // 12
    { kicker: '2. alaptípus', title: 'Mértaniból számtani', steps: [
      { say: 'Most fordítva. Három szám mértani sorozatot alkot, az összegük 21. Ha a harmadikból 3-at kivonunk, számtani sorozatot kapunk.',
        show: sor('blue', '?', 'mértani, összeg 21;   harmadik − 3   ⟶   számtani') },
      { say: 'Az összeg adott, ezért a jelölés: a, aq, aq négyzet, az összegük 21. A módosított számok számtani sorozatot alkotnak: 2aq egyenlő a plusz aq négyzet mínusz 3.',
        show: [lev(`a + aq + a${N('q')}`, '21', 'I.   (az összeg)'), lev('2aq', `a + a${N('q')} − 3`, 'II.   (számtani)')] },
      { say: 'Itt egy szép trükk: a második egyenlet mindkét oldalához adj aq-t! A jobb oldalon megjelenik a teljes összeg, a 21. Tehát 3aq egyenlő 21 mínusz 3, az 18.',
        show: [lev('2aq', `a + a${N('q')} − 3`, '+ aq', { uj: true, tone: 'purple' }), lev('3aq', `(a + aq + a${N('q')}) − 3`, 'I. alapján az összeg 21', { tone: 'purple' }), lev('3aq', '21 − 3', ': 3', { tone: 'purple' })] },
      { say: 'Osztok 3-mal: a középső tag 6. A két szélső összege 15, a szorzatuk a mértani tulajdonság miatt 36. Ez a 3 és a 12.',
        show: [lev('aq', '6', 'a középső tag', { tone: 'purple' }), sor('purple', '•', 'szélsők:  összeg 21 − 6 = 15,   szorzat 6² = 36   ⟶   3 és 12')] },
    ] },
    // 13
    { kicker: '2. alaptípus', title: 'Mértaniból számtani: a két megoldás', steps: [
      { say: 'Két megoldás: 3, 6, 12, a hányados 2, és 12, 6, 3, a hányados egy fél. Ellenőrzés: 3, 6, 9 számtani, és 12, 6, 0 is számtani.',
        show: [{ ...A.abra('g', MOD2, 'mértani sorozat, a harmadik tagból 3-at kivonva számtani'), bal: true, w: 620 }, cs('g', { mutat: ['fi0+fi1', 'fn', 'm2', 'l0+l1+l2', 'li0+li1', 'ln'] }), sor('green', '✓', '3, 6, 12 ⟶ 3, 6, 9  ✓'), sor('green', '✓', '12, 6, 3 ⟶ 12, 6, 0  ✓')] },
      { say: 'A 12, 6, 0-ban van egy 0, de ez nem baj: az a számtani sorozat, és abban lehet 0 tag.',
        show: jegyzet('A 0 csak a <b>mértani</b> sorozatban tilos. Mindig nézd meg, melyik sorozatban van!') },
    ] },
    // 14
    { kicker: 'Ellenőrzés', title: 'Ne ossz d-vel!', steps: [
      { say: 'Egy számtani sorozat első tagja 4. Az első, a második és az ötödik tagja ebben a sorrendben mértani sorozatot alkot. Mennyi a különbség?',
        show: sor('blue', '?', `${a(1)} = 4;   ${a(1)}, ${a(2)}, ${a(5)}   mértani`) },
      { say: 'A tagok: 4, 4 plusz d, 4 plusz 4d. A mértani feltétel: 4 plusz d a négyzeten egyenlő 4-szer 4 plusz 4d. Kibontva 16 plusz 8d plusz d négyzet egyenlő 16 plusz 16d. Kivonok 16-ot és 8d-t: d négyzet egyenlő 8d.',
        show: [lev(N('(4 + d)'), '4(4 + 4d)', 'zárójelbontás'), lev(`16 + 8d + ${N('d')}`, '16 + 16d', '− 16 − 8d'), lev(N('d'), '8d')] },
      { say: 'Itt jön a csapda! Ha osztasz d-vel, d egyenlő 8 marad, és elveszíted a d egyenlő 0 esetet.',
        show: sor('red', '✗', `: d   ⟶   d = 8   –   elveszett a d = 0!`) },
      { say: 'Helyesen: kivonok 8d-t, és kiemelek! d-szer d mínusz 8 egyenlő 0. Egy szorzat akkor 0, ha valamelyik tényezője 0, tehát d egyenlő 0 vagy d egyenlő 8.',
        show: [lev(N('d'), '8d', '− 8d,   kiemelés', { tone: 'green' }), lev('d(d − 8)', '0', 'szorzat = 0', { tone: 'green' }), lev('d<sub>1</sub>', '0', null, { tone: 'green' }), lev('d<sub>2</sub>', '8', null, { tone: 'green' })] },
    ] },
    // 15
    { kicker: 'Ellenőrzés', title: 'Mindkét gyököt végigvisszük', steps: [
      { say: 'd egyenlő 8-nál a sorozat 4, 12, 20, 28, 36, a kiemelt tagok 4, 12, 36, a hányados 3. d egyenlő 0-nál csupa 4: az állandó sorozat is jó, hacsak a feladat ki nem zárja.',
        show: [{ ...A.abra('d', KIEM, 'a számtani sorozat 1., 2. és 5. tagja'), bal: true, w: 620 }, cs('d', { mutat: ['d0+d1', 'q0+q1'], szin: [['b1+b2+b5', 'sarga']] }), sor('green', '✓', 'd = 8:  4, 12, 36  (q = 3)'), sor('green', '✓', 'd = 0:  4, 4, 4  (q = 1)')] },
      { say: 'Ha a feladat azt írja, hogy különböző számok, vagy nem állandó sorozat, akkor a d egyenlő 0-t indoklással kell kizárni. Ezért is jár pont!',
        show: jegyzet('„különböző”, „nem állandó”, „növekvő” ⟶ a d = 0 kiesik – de <b>indokolva</b>!') },
    ] },
    // 16
    { kicker: 'Négy szám', title: 'Négy szám lánca', steps: [
      { say: 'Kedvelt feladattípus: négy szám, az első három számtani, az utolsó három mértani sorozatot alkot.',
        show: [{ ...A.abra('l', LANC, 'négy szám: az első három számtani, az utolsó három mértani'), bal: true, w: 620 }, sor('blue', '?', 'első három: számtani,   utolsó három: mértani')] },
      { say: 'A kulcs: a két középső szám mindkét sorozatban benne van.',
        show: [cs('l', { mutat: ['kf', 'ka'] }), sor('amber', '1', 'a két középső szám <b>mindkét</b> hármasnak tagja')] },
      { say: 'Ha a két középső szám 6 és 12, akkor a számtani részben a különbség 6, az első szám 0. A mértani részben a hányados 2, a negyedik szám 24.',
        show: sor('green', '2', 'd = 6  ⟶  első: 0          q = 2  ⟶  negyedik: 24') },
      { say: 'A négy szám: 0, 6, 12, 24. A 0 itt is rendben van, mert csak a számtani hármasban szerepel.',
        show: eredmeny('0,   6,   12,   24') },
      { say: 'Ha a középsők nem adottak, akkor két ismeretlennel jelöljük: b, bq, bq négyzet az utolsó három, és az első szám b-szer 2 mínusz q. Ilyen feladat lesz a feladatmegoldó videóban.',
        show: sor('purple', '3', `jelölés:   b(2 − q),   b,   bq,   b${N('q')}`) },
    ] },
    // 17
    { kicker: 'Összehasonlítás', title: 'Melyik nő gyorsabban?', steps: [
      { say: 'Két új videócsatorna. Az A-nak 200 követője van, és hetente 100-zal több lesz. A B-nek csak 20, de minden héten megduplázódik.',
        show: [{ ...A.abra('gr', GRAF, 'a két csatorna követőinek száma hetenként'), bal: true, w: 600 }, sor('blue', 'A', 'A: 200, +100 hetente   ⟶   számtani, d = 100'), sor('purple', 'B', 'B: 20, ·2 hetente   ⟶   mértani, q = 2')] },
      { say: 'Az A követőinek száma számtani sorozat: 200, 300, 400, és így tovább. A pontok egy egyenesen vannak.',
        show: [cs('gr', { mutat: [AK] }), sor('blue', '1', 'A, n-edik hét:   200 + 100(n − 1)')] },
      { say: 'A B-é mértani sorozat: 20, 40, 80, 160. Eleinte alig látszik.',
        show: [cs('gr', { mutat: [BK] }), sor('purple', '2', `B, n-edik hét:   20 · 2<sup>n−1</sup>`)] },
      { say: 'A 6. héten még az A vezet, 700 a 640 ellen. De a 7. héten a B-nek már 1280 követője van, az A-nak csak 800.',
        show: [sor('green', '3', '6. hét: 700 > 640          7. hét: 800 < 1280')] },
      { say: 'Ez mindig így van: a pozitív, 1-nél nagyobb hányadosú mértani sorozat előbb-utóbb lehagy bármilyen számtani sorozatot.',
        show: kiemelt('purple', 'Lineáris vagy exponenciális?', 'számtani: mindig <b>ugyanannyival</b> nő;   mértani (q > 1): mindig <b>ugyanannyiszorosára</b> – előbb-utóbb lehagyja.') },
      { say: 'Az érettségin figyeld meg, mit kérdeznek: egy adott hét értékét, vagy az összeset eddig. Az egyiknél az n-edik tag kell, a másiknál az összeg! A kamatos kamat 7.3-as videójában is láttál már ilyet.',
        show: jegyzet('„az n-edik héten” ⟶ n-edik tag;   „összesen n hét alatt” ⟶ összeg') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Három szám számtani sorozatot alkot, az összegük 30. Ha a harmadikhoz 5-öt adunk, mértani sorozatot kapunk. Melyik ez a három szám? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Három szám ebben a sorrendben számtani sorozatot alkot, összegük 30. Ha a harmadikhoz 5-öt adunk, a kapott számok ebben a sorrendben mértani sorozatot alkotnak. Melyik ez a három szám? (Minden megoldást adj meg!)' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'Az összeg 30, a középső tag 10. A módosított számok: 10 mínusz d, 10, 15 plusz d. A mértani feltétel: 100 egyenlő 10 mínusz d szorozva 15 plusz d-vel. Kibontva 150 mínusz 5d mínusz d négyzet, és nullára rendezve d négyzet plusz 5d mínusz 50 egyenlő 0.',
        show: [lev(N('10'), '(10 − d)(15 + d)', 'zárójelbontás'), lev('100', `150 − 5d − ${N('d')}`, `+ ${N('d')} + 5d − 150`), lev(`${N('d')} + 5d − 50`, '0', 'megoldóképlet')] },
      { say: 'A gyökjel alatt 25 plusz 200, az 225, a gyöke 15. A gyökök: d egyenlő 5 és d egyenlő mínusz 10.', show: [lev('d<sub>1,2</sub>', `${tort('−5 ± √(25 + 200)', '2')} = ${tort('−5 ± 15', '2')}`), lev('d<sub>1</sub>', '5'), lev('d<sub>2</sub>', '−10')] },
      { say: 'd egyenlő 5-nél a számok 5, 10, 15, módosítva 5, 10, 20, a hányados 2. d egyenlő mínusz 10-nél 20, 10, 0, módosítva 20, 10, 5, a hányados egy fél.',
        show: sor('green', '✓', '5, 10, 15 ⟶ 5, 10, 20  (q = 2)          20, 10, 0 ⟶ 20, 10, 5  (q = 1/2)') },
      { say: 'A 20, 10, 0-t sokan kidobják a 0 miatt. Pedig az a számtani hármas, a módosított mértani hármasban már nincs 0. Mindkét megoldás jó!',
        show: eredmeny('5, 10, 15   vagy   20, 10, 0') },
    ] },
    // 20
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: rossz tagot emelsz négyzetre. A b négyzet egyenlő ac-ben mindig a középső tag kerül a négyzetre, akkor is, ha a szélsőt módosítottuk.',
        show: sor('red', '1', `4 − d, 5, 5 + d mértani:   ${N('5')} = (4 − d)(5 + d),   nem ${N('(4 − d)')} = …`) },
      { say: 'A második: elmarad a 0 tag ellenőrzése. Ha x mínusz 3, x plusz 1, 3x plusz 3 mértani, akkor x plusz 1 a négyzeten egyenlő x mínusz 3-szor 3x plusz 3, és a megoldások mínusz 1 és 5. De mínusz 1-nél a számok mínusz 4, 0, 0. Ez nem mértani sorozat!',
        show: sor('red', '2', `${N('(x + 1)')} = (x − 3)(3x + 3):    x = −1 ⟶ −4, 0, 0 ✗      x = 5 ⟶ 2, 6, 18 ✓`) },
      { say: 'A harmadik: osztás d-vel, és elveszik a d egyenlő 0.', show: sor('red', '3', `${N('d')} = 8d  | : d   ✗          d(d − 8) = 0   ✓`) },
      { say: 'A negyedik: a negatív hányados eldobása. q négyzet egyenlő 4-ből q lehet 2 és mínusz 2 is, hacsak a feladat nem kér pozitív tagokat.',
        show: sor('red', '4', `${N('q')} = 4   ⟶   q = 2   <b>vagy</b>   q = −2`) },
      { say: 'Az ötödik: lemarad a második megoldás. Ha nincs kikötés, mindkét gyököt végig kell vinni és ellenőrizni.',
        show: sor('red', '5', 'két gyök ⟶ két számhármas ⟶ mindkettőt ellenőrizd!') },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Három szám ebben a sorrendben számtani, ha 2b egyenlő a plusz c, és mértani, ha b négyzet egyenlő ac, és egyik sem 0.',
        show: sor('blue', '1', `számtani: 2b = a + c          mértani: ${N('b')} = ac,  nincs 0`) },
      { say: 'Jelölj ügyesen: számtaninál a mínusz d, a, a plusz d, mértaninál a, aq, aq négyzet, vagy b per q, b, bq.',
        show: sor('green', '2', `a − d,  a,  a + d          a,  aq,  a${N('q')}          b/q,  b,  bq`) },
      { say: 'Írd le a módosított számokat pontosan, a feladat sorrendjében, és csak utána alkalmazd a másik sorozat feltételét.',
        show: sor('purple', '3', 'módosított számok sorrendben ⟶ a másik feltétel') },
      { say: 'Ne ossz ismeretlennel, és minden gyököt ellenőrizz: 0 tag, állandó sorozat, negatív hányados.',
        show: sor('amber', '4', 'kiemelés osztás helyett   –   ellenőrzés: 0 tag, d = 0, q < 0') },
      { say: 'A következő videóban feladatokon gyakorolunk: háromszög, téglatest, négy szám és egy edzésterv. Ügyes voltál, szia!',
        show: eredmeny('Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
