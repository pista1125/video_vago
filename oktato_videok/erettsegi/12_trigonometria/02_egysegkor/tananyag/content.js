// Érettségi · 12. Trigonometria · 12.2 Egységkör, ívmérték · TANANYAG (középszint)
// Forrás: skillup-academy …/graduation/topics/12-trigonometria/02-egysegkor (theory.tsx, examples.tsx); weboldal-kulcs: e-egysegkor.
// Csak elmélet és kidolgozott minták; a gyakorló feladatok a párjában: ../feladatmegoldas.
// Előzmény: a hegyesszögek szögfüggvényei – 12.1; körív, körcikk – 11.4. A grafikonok és a trigonometrikus egyenletek a 12.4-ben.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak122.js (a cos a vízszintes kék, a sin a függőleges piros vetület).
const { sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const V = require('../abrak122');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const FOROG = 'a sugár körbefordul, vele mozog a kék és a piros vetület';

// ---- 3. dia: hegyesszög, 1 egység az átfogó ----
const g = V.ek(), gk = V.ek({ W: 600, H: 490, R: 182 });   // gk: kisebb kör, ha alatta teljes szélességű sor is van
const a3 = g.forgas('a', 0, 40, 4);
const HEGYES = g.svg([a3.html, g.felirat('fel', 40, { a: 'α', c: 'cos α', s: 'sin α', p: 'P', sh: 0.38, m: 32 }), g.tx('egy', 0.383, 0.321, '1', { d: [-16, -20], m: 38 }), g.derek('der', 40)]);
// ---- 4. dia: a teljes kör ----
const a4 = g.forgas('a', 0, 130, 10), b4 = g.forgas('b', 130, 220, 10, { elso: false }), c4 = g.forgas('c', 220, 360, 10, { elso: false });
const KORBE = g.svg([a4.html, g.felirat('f1', 130, { a: '130°', ar: 36, c: 'cos α', s: 'sin α', p: 'P' }), b4.html, g.felirat('f2', 220, { p: 'P', c: 'cos α', s: 'sin α' }), c4.html]);
// ---- 5. dia: tengelyszögek ----
const t5 = [[0, 90], [90, 180], [180, 270], [270, 360]].map(([x, y], i) => g.forgas('abcd'[i], x, y, 10, { elso: i === 0 }));
const TENGELY = g.svg(t5.map((f) => f.html));
// ---- 7. dia: kiegészítő szögek 30° és 150° ----
const TUKOR = gk.svg([gk.allas('p', 30, { lathato: true, nev: 'P', iv: true }), gk.tx('p', 0.42, 0.1, '30°', { szin: 'amber', m: 32, lathato: true }),
  gk.szak('t', [0.866, 0.5], [-0.866, 0.5], { szagg: true, szin: 'szurke', w: 4 }), gk.allas('q', 150, { nev: 'P′', szin: 'purple' }), gk.tx('q', -0.42, 0.1, '30°', { szin: 'purple', m: 32 }),
  gk.szogiv('iv', 150, { szin: 'purple' }), gk.tx('iv', 0, 0.39, '150°', { szin: 'purple', m: 34, d: [40, 0] })]);
const NEVEZETES = V.nevezetes();
// ---- 9. dia: III. és IV. negyed ----
const a9 = gk.forgas('a', 0, 210, 10), b9 = gk.forgas('b', 210, 315, 7.5, { elso: false });
const HARNEGY = gk.svg([a9.html, gk.felirat('f1', 210, { p: '210°', c: '−√3/2', s: '−1/2', m: 30 }), b9.html, gk.felirat('f2', 315, { p: '315°', c: '√2/2', s: '−√2/2', m: 28 })]);
// ---- 11. dia: a fejtörő ----
const KEREK = V.tekeres({ r: 'r = 30 cm', i: 'i = 30 cm' });
const RADIANOK = V.radianok();
const NEVRAD = V.nevezetes({ rad: true });
// ---- 14. dia: Pitagorasz az egységkörben ----
const PIT = gk.svg([gk.tolt('h', [[0, 0], [-0.4226, 0], [-0.4226, 0.9063]], 'sarga', { lathato: true, op: 0.6 }), gk.allas('p', 115, { lathato: true, nev: 'P(cos α; sin α)', dn: [76, -14] }), gk.derek('p', 115, { lathato: true }),
  gk.felirat('f', 115, { c: '|cos α|', s: '|sin α|', m: 28 }), gk.tx('f', -0.211, 0.453, '1', { d: [20, -8], m: 38 })], { xy: false });
// ---- 15. dia: tompaszög, sin α = 20/29 ----
const F15 = 180 - Math.asin(20 / 29) / V.RAD;
const a15 = gk.forgas('a', 0, F15, 11);
const TOMPA = gk.svg([a15.html, gk.felirat('f', F15, { a: 'α', c: '−21/29', s: '20/29', p: 'P', m: 30, sh: 0.2 })]);

const O5 = '0.9fr 1fr 1fr 1fr';
module.exports = {
  id: 'erettsegi_12_2_egysegkor',
  course: 'Érettségi · 12. Trigonometria',
  lesson: 'Egységkör, ívmérték',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az egységkörről és az ívmértékről lesz szó: hogyan lehet egy tompaszögnek is szinusza, és mi az a radián.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy kerék sugara 30 centi. A kerék pontosan 1 radiánnyit fordul. Mekkora ívet tesz meg közben egy pont a kerületén?',
      show: [{ t: 'emoji', e: '🛞', at: 0.15 }, { t: 'iras', text: 'r = 30 cm,  1 radián → mekkora ív?', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Ha még nem tudod, mi a radián, semmi baj. A videó közepére egy pillanat alatt rávágod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'A témák: az egységkör, az előjelek, a tompaszögek, a radián és a két alapösszefüggés.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Egységkör: sin és cos', szo: 'egységkör' }, { html: 'Előjelek a negyedekben', szo: 'előjelek' },
        { html: 'Tompaszögek, nevezetes szögek', szo: 'tompaszögek' }, { html: 'Radián és átváltás', szo: 'radián' }, { html: 'sin² α + cos² α = 1', szo: 'alapösszefüggés' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 12. Trigonometria · 12.2', title: 'Egységkör, ívmérték', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Az egységkör ritkán önálló feladat, de szinte minden trigonometriás feladat erre épül. Nézzük, hol találkozol vele!',
        show: kiemelt('blue', 'Alapozó téma', 'Ritkán önálló feladat – de a trigonometria többi része erre épül.') },
      { say: 'Tompaszögű háromszögben a szinusztételhez és a koszinusztételhez kell a tompaszög szinusza és koszinusza. Ez a 12.3-as videó témája.', show: sor('green', '1', 'tompaszög szinusza és koszinusza ⟶ szinusz- és koszinusztétel (12.3)') },
      { say: 'A trigonometrikus függvényekhez és egyenletekhez az egységkör és a radián is kell. Ez jön a 12.4-ben.', show: sor('purple', '2', 'radián, előjelek ⟶ függvények, egyenletek (12.4)') },
      { say: 'És rövid kérdésként is jöhet: átváltás, pontos érték, vagy egyik szögfüggvényből a másik.', show: sor('amber', '3', 'átváltás · pontos érték · egyik szögfüggvényből a másik') },
      { say: 'Két hiba viszi el a legtöbb pontot: lemarad a mínusz előjel, vagy rossz módban van a számológép. Mindkettőre kitérünk.', show: jegyzet('A két nagy hiba: lemaradó mínusz; fok helyett radián mód (vagy fordítva).') },
    ] },
    // 3
    { kicker: 'Egységkör', title: 'A hegyesszögtől az egységkörig', steps: [
      { say: 'Derékszögű háromszögben csak hegyesszögnek van szinusza. A számológép mégis kiad valamit a 120 fok koszinuszára. Honnan? Rajzoljunk egy 1 egység sugarú kört az origó köré! Ez az egységkör.',
        show: [GR('h', HEGYES, 'egységkör, benne egy hegyesszögű derékszögű háromszög'), sor('blue', '1', 'egységkör: középpont az origó, <b>r = 1</b>')] },
      { say: 'A sugár a jobbra mutató tengelyről indul, és alfa szöggel felfelé fordul. A végpontja legyen P.',
        show: [cs('h', { mutat: a3.keys, leir: 'a sugár 0 fokról alfa szögig fordul' }), sor('blue', '2', 'a sugár α szöggel elfordul ⟶ P pont')] },
      { say: 'Itt egy derékszögű háromszög! Az átfogója a sugár, vagyis 1. A szinusz a szemközti befogó osztva 1-gyel, tehát maga a piros szakasz. A koszinusz pedig a kék szakasz.',
        show: [cs('h', { mutat: ['egy+der', 'fel'] }), sor('red', '3', `sin α = ${tort('szemközti', 1)} = piros befogó`), sor('blue', '4', `cos α = ${tort('melletti', 1)} = kék befogó`)] },
      { say: 'A P pont koordinátái éppen ezek: az első a koszinusz, a második a szinusz. És ez a gondolat bármekkora szögre működik!',
        show: eredmeny('P( cos α ; sin α )') },
    ] },
    // 4
    { kicker: 'Egységkör', title: 'Szinusz és koszinusz bármilyen szögre', steps: [
      { say: 'Forgassuk tovább a sugarat, az óramutató járásával ellentétes irányban! Ez a pozitív forgásirány. 130 foknál a P pont már a bal oldalon van.',
        show: [GR('k', KORBE, 'egységkör, a sugár körbefordul'), cs('k', { mutat: [...a4.keys, 'f1'], leir: FOROG }), sor('blue', '1', 'pozitív irány: az óramutatóval <b>ellentétes</b>')] },
      { say: 'A definíció: a koszinusz alfa a P pont első koordinátája, a szinusz alfa a második koordinátája. 130 foknál a koszinusz negatív, mert balra vagyunk, a szinusz pozitív, mert fent.',
        show: kiemelt('blue', 'Definíció', 'cos α: a P pont <b>első</b> koordinátája (x)\nsin α: a P pont <b>második</b> koordinátája (y)') },
      { say: 'Menjünk tovább! 220 foknál a P pont balra és lent van. Itt a koszinusz is, a szinusz is negatív.',
        show: [cs('k', { rejt: ['f1'], mutat: [...b4.keys, 'f2'], leir: FOROG }), sor('red', '2', '220°: balra és lent ⟶ cos &lt; 0, sin &lt; 0')] },
      { say: 'Ha körbeérünk, 360 foknál ugyanott vagyunk, ahol 0 foknál. Közben P végig az egységkörön maradt, ezért a szinusz és a koszinusz is mindig mínusz 1 és 1 között van.',
        show: [cs('k', { rejt: ['f2'], mutat: c4.keys, leir: FOROG }), eredmeny('−1 ≤ sin α ≤ 1,   −1 ≤ cos α ≤ 1')] },
      { say: 'Hogy melyik melyik? A koszinusz a vízszintes, a szinusz a függőleges. Ábécérendben is jó: c, s, mint x, y.', show: jegyzet('ábécérendben: (<b>c</b>; <b>s</b>) = (<b>x</b>; <b>y</b>)') },
    ] },
    // 5
    { kicker: 'Egységkör', title: 'Amikor a pont a tengelyen van', steps: [
      { say: 'A 0, 90, 180 és 270 fokhoz számolni sem kell, csak leolvasni. 0 foknál a P pont az 1; 0. A koszinusz 1, a szinusz 0. A tangens a szinusz osztva a koszinusszal, vagyis 0.',
        show: [GR('t', TENGELY, 'egységkör, a sugár negyedfordulatonként megáll'), cs('t', { mutat: ['a0'] }), fej(['α', 'cos α', 'sin α', 'tg α'], O5), tabla(['0°', '1', '0', '0'], O5)] },
      { say: '90 foknál a pont legfelül van: 0; 1. A koszinusz 0, a szinusz 1. A tangensnél nullával kellene osztani, ezért tangens 90 fok nincs!',
        show: [cs('t', { mutat: t5[0].keys.slice(1), leir: 'negyed fordulat, 90 fokig' }), tabla(['90°', '0', '1', 'nincs'], O5)] },
      { say: '180 foknál balra vagyunk: mínusz 1; 0. A koszinusz mínusz 1, a szinusz 0.',
        show: [cs('t', { mutat: t5[1].keys, leir: 'negyed fordulat, 180 fokig' }), tabla(['180°', '−1', '0', '0'], O5)] },
      { say: '270 foknál legalul: 0; mínusz 1. A szinusz mínusz 1, és a tangens megint nincs értelmezve.',
        show: [cs('t', { mutat: t5[2].keys, leir: 'negyed fordulat, 270 fokig' }), tabla(['270°', '0', '−1', 'nincs'], O5)] },
      { say: 'A 360 fok ugyanaz, mint a 0. A tangens tehát 90 és 270 foknál nem létezik, mert ott a koszinusz nulla.',
        show: [cs('t', { mutat: t5[3].keys, leir: 'negyed fordulat, 360 fokig' }), eredmeny(`tg α = ${tort('sin α', 'cos α')},   cos α ≠ 0`)] },
    ] },
    // 6
    { kicker: 'Előjelek', title: 'Hol pozitív, hol negatív?', steps: [
      { say: 'A tengelyek négy negyedre osztják a kört. A számozás a forgásirányt követi: az első jobbra fent, a második balra fent, a harmadik balra lent, a negyedik jobbra lent.',
        show: [telj(A.abra('e', V.elojel(), 'három kis kör: a szinusz, a koszinusz és a tangens előjele a négy negyedben')), sor('blue', '1', 'I.: 0°–90°      II.: 90°–180°      III.: 180°–270°      IV.: 270°–360°')] },
      { say: 'A szinusz a magasság. Fent pozitív, lent negatív.', show: [cs('e', { mutat: ['sin'] }), sor('red', '2', 'sin α: a <b>magasság</b> ⟶ fent +, lent −')] },
      { say: 'A koszinusz a vízszintes irány. Jobbra pozitív, balra negatív.', show: [cs('e', { mutat: ['cos'] }), sor('blue', '3', 'cos α: a <b>vízszintes</b> irány ⟶ jobbra +, balra −')] },
      { say: 'A tangens a kettő hányadosa. Pozitív, ha a szinusz és a koszinusz előjele megegyezik: az első és a harmadik negyedben. A többiben negatív.', show: [cs('e', { mutat: ['tg'] }), sor('purple', '4', 'tg α: azonos előjelnél + (I., III.),   különbözőnél − (II., IV.)')] },
      { say: 'Ne magold a táblázatot! Rajzolj egy keresztet, és nézd meg, merre van a P pont.' },
    ] },
    // 7
    { kicker: 'Tompaszögek', title: 'Kiegészítő szögek: α és 180° − α', steps: [
      { say: 'Mennyi a szinusz 150 fok? A 150 fok 30 fokkal kevesebb a 180-nál. Vegyük elő a 30 fokot az egységkörön!',
        show: [GR('q', TUKOR, 'egységkör, a 30 fokos pont és a tükörképe, a 150 fokos', 600), sor('blue', '1', `sin 30° = ${tort(1, 2)},   cos 30° = ${tort('√3', 2)}`)] },
      { say: 'Tükrözd a függőleges tengelyre! A tükörkép szöge 180 mínusz 30, vagyis pont 150 fok.',
        show: [cs('q', { mutat: ['t', 'q', 'iv'] }), sor('purple', '2', 'tükrözés: 180° − 30° = <b>150°</b>')] },
      { say: 'A két piros szakasz egyforma magas: a szinuszok egyenlők. A szinusz 150 fok is egy ketted.', show: sor('red', '3', `sin 150° = sin 30° = <b>${tort(1, 2)}</b>`) },
      { say: 'A két kék szakasz egyforma hosszú, de ellentétes irányú. A koszinusz 150 fok mínusz gyök 3 per 2.', show: sor('blue', '4', `cos 150° = −cos 30° = <b>−${tort('√3', 2)}</b>`) },
      { say: 'Általánosan: a kiegészítő szög szinusza ugyanaz, a koszinusza és a tangense viszont előjelet vált.',
        show: telj(sor('green', '5', 'sin(180° − α) = sin α      cos(180° − α) = −cos α      tg(180° − α) = −tg α')) },
    ] },
    // 8
    { kicker: 'Tompaszögek', title: 'A nevezetes szögek táblázata', steps: [
      { say: 'A 30, 45 és 60 fok értékeit a 12.1-es videóból ismered. A kiegészítő szögekkel megkapod a 120, a 135 és a 150 fokot is.',
        show: [GR('n', NEVEZETES, 'nevezetes szögek az egységkörön', 600), cs('n', { mutat: ['n1', 'n2'] }), fej(['α', 'sin α', 'cos α', 'tg α'], O5)] },
      { say: 'A 120 fok párja a 60 fok. A szinusza gyök 3 per 2, a koszinusza mínusz egy ketted, a tangense mínusz gyök 3.', show: tabla(['120°', '√3/2', '−1/2', '−√3'], O5) },
      { say: 'A 135 fok párja a 45 fok. A szinusza gyök 2 per 2, a koszinusza mínusz gyök 2 per 2, a tangense mínusz 1.', show: tabla(['135°', '√2/2', '−√2/2', '−1'], O5) },
      { say: 'A 150 fok párja a 30 fok: egy ketted, mínusz gyök 3 per 2, és mínusz gyök 3 per 3.', show: tabla(['150°', '1/2', '−√3/2', '−√3/3'], O5) },
      { say: 'Látod, tompaszögnél csak a szinusz pozitív. Ez a leggyorsabb ellenőrzés.', show: kiemelt('green', 'Gyors ellenőrzés', 'tompaszög: <b>sin &gt; 0</b>, de cos &lt; 0 és tg &lt; 0') },
    ] },
    // 9
    { kicker: 'Nagyobb szögek', title: 'A III. és a IV. negyed', steps: [
      { say: '180 fok fölött is ugyanígy gondolkodunk. Forgassuk a sugarat 210 fokig! Ez 180 plusz 30.',
        show: [GR('d', HARNEGY, 'egységkör, a sugár 210, majd 315 fokig fordul', 600), cs('d', { mutat: a9.keys, leir: 'a sugár 210 fokig fordul' }), sor('blue', '1', '210° = 180° + <b>30°</b>   ⟶   III. negyed: −, −')] },
      { say: 'A 30 fok értékeit vesszük, és mindkettő negatív lesz. A szinusz mínusz egy ketted, a koszinusz mínusz gyök 3 per 2.',
        show: [cs('d', { mutat: ['f1'] }), sor('red', '2', `sin 210° = −${tort(1, 2)},   cos 210° = −${tort('√3', 2)}`)] },
      { say: 'Most 315 fok! Ez 360 mínusz 45, a negyedik negyedben van.', show: [cs('d', { rejt: ['f1'], mutat: b9.keys, leir: 'a sugár 315 fokig fordul' }), sor('blue', '3', '315° = 360° − <b>45°</b>   ⟶   IV. negyed: sin −, cos +')] },
      { say: 'A 45 fok értékei kellenek: a szinusz mínusz gyök 2 per 2, a koszinusz plusz gyök 2 per 2.', show: [cs('d', { mutat: ['f2'] }), sor('red', '4', `sin 315° = −${tort('√2', 2)},   cos 315° = ${tort('√2', 2)}`)] },
      { say: 'A recept mindig ugyanaz. Egy: mennyi hiányzik a 180-hoz vagy a 360-hoz? Kettő: melyik negyed, milyen előjel?',
        show: telj(sor('green', '✓', '<b>Recept:</b>   1. eltérés 180°-tól vagy 360°-tól   2. negyed ⟶ előjel')) },
      { say: 'Ugyanezért a mínusz alfa szög koszinusza megegyezik az alfáéval, a szinusza pedig az ellentettje: a lefelé forgatott sugár a vízszintes tengelyre tükörkép.',
        show: telj(sor('purple', '−', 'cos(−α) = cos α,      sin(−α) = −sin α')) },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz! – Pontos értékek', steps: [
      { say: 'Most te jössz! Mennyi a koszinusz 120 fok, a szinusz 135 fok, a tangens 150 fok és a szinusz 300 fok pontos értéke? Számológép nélkül! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'Add meg számológép nélkül:   cos 120°,   sin 135°,   tg 150°,   sin 300°' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'A 120 fok a 60 fok párja, balra van, ezért a koszinusz negatív: mínusz egy ketted. A 135 fok a 45 fok párja, a szinusz fent pozitív: gyök 2 per 2.',
        show: sor('blue', '1', `cos 120° = −cos 60° = <b>−${tort(1, 2)}</b>      sin 135° = sin 45° = <b>${tort('√2', 2)}</b>`) },
      { say: 'A 150 fok a 30 fok párja. A tangens a második negyedben negatív: mínusz gyök 3 per 3. A 300 fok 60 fokkal kevesebb a 360-nál, lent van, a szinusz negatív: mínusz gyök 3 per 2.',
        show: sor('purple', '2', `tg 150° = −tg 30° = <b>−${tort('√3', 3)}</b>      sin 300° = −sin 60° = <b>−${tort('√3', 2)}</b>`) },
      { say: 'Ha valamelyik előjele nem stimmelt, rajzold be a szöget az egységkörbe, és nézd meg, melyik negyedben van!', show: jegyzet('Hibás előjel? Rajzold be a szöget, és nézd meg a negyedet!') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 1 radián', steps: [
      { say: 'És itt a videó eleji kérdés! A kerék sugara 30 centi. Képzeld el, hogy a sugarat, a kék szakaszt, lemásoljuk egy zöld madzagra, és a kerék széléhez tartjuk.',
        show: [GR('w', KEREK.svg, 'kerék, a szélén egy sugárnyi zöld madzag'), sor('blue', '1', 'zöld madzag: pontosan <b>egy sugárnyi</b>, 30 cm')] },
      { say: 'Most hajtsuk rá a madzagot a kerék kerületére! Így egy olyan ívet kapunk, amelynek a hossza éppen a sugár.',
        show: [cs('w', { mutat: [...KEREK.keys, 'i'], leir: 'a madzag ráhajlik a kerék kerületére' }), sor('green', '2', 'ráhajtva: az ív hossza is egy sugár')] },
      { say: 'Az ehhez az ívhez tartozó középponti szög az 1 radián. Ennyi a definíció: 1 radián az a szög, amelyhez sugárnyi ív tartozik.',
        show: [cs('w', { mutat: ['szog'] }), kiemelt('amber', '1 radián', 'az a középponti szög, amelynek az íve <b>egy sugár</b> hosszú')] },
      { say: 'Tehát a válasz: 1 radián elfordulás közben a kerületi pont pontosan egy sugárnyit, 30 centit tesz meg.', show: valasz('1 rad ⟶ i = r = <b>30 cm</b>') },
      { say: 'Ez az ívmérték lényege: a szög megmutatja, hány sugárnyi az ív.', show: jegyzet('A radián azt mondja meg, <b>hány sugárnyi</b> az ív.') },
    ] },
    // 12
    { kicker: 'Ívmérték', title: 'Fok és radián átváltása', steps: [
      { say: 'Hány radián egy félkör? Rakjunk egymás után sugárnyi íveket! Egy, kettő, három, és még marad egy kicsi.',
        show: [GR('r', RADIANOK, 'félkör, rajta egymás után sugárnyi ívek', 600), cs('r', { mutat: ['r1', 'p1', 'r2', 'p2', 'r3', 'p3', 'm'] }), sor('blue', '1', 'félkör: 3 sugárnyi ív, és még 0,14')] },
      { say: 'A félkör íve r-szer pí, tehát pontosan pí darab sugár fér el rajta. Ezért a 180 fok pí radián, a teljes kör pedig 2 pí.',
        show: [cs('r', { mutat: ['pi'] }), eredmeny('180° = π radián,   360° = 2π')] },
      { say: 'Fokból radiánba: oszd el 180-nal, és szorozd pível! A 150 fok: 150 per 180, egyszerűsítve öt hatod, tehát 5 pí per 6.', show: sor('purple', '2', `150° = ${tort(150, 180)}π = <b>${tort('5π', 6)}</b>`) },
      { say: 'Radiánból fokba még könnyebb: a pí helyére írj 180 fokot! A 3 pí per 4: 3-szor 180 per 4, az 135 fok.', show: sor('green', '3', `${tort('3π', 4)} = ${tort('3 · 180°', 4)} = <b>135°</b>`) },
      { say: 'És mennyi 1 radián fokban? Pí radián 180 fok. Mindkét oldalt elosztom pível: 1 radián 180 per pí, körülbelül 57,3 fok.', show: [lev('π rad', '180°', ': π'), lev('1 rad', `${tort('180°', 'π')} ≈ 57,3°`)] },
      { say: 'Ha a szög mellett nincs fokjel, akkor radián!', show: [jegyzet('Nincs fokjel? Akkor <b>radián</b>!')] },
    ] },
    // 13
    { kicker: 'Ívmérték', title: 'Radiánban minden rövidebb', steps: [
      { say: 'A nevezetes szögeket radiánban is ismerd fel! A 30 fok pí hatod, a 45 pí negyed, a 60 pí harmad, a 90 pí ketted. A többit ezekből megkapod.',
        show: [GR('n', NEVRAD, 'nevezetes szögek radiánban az egységkörön', 600), cs('n', { mutat: ['n1'] }), sor('green', '1', `30° = ${tort('π', 6)},  45° = ${tort('π', 4)},  60° = ${tort('π', 3)},  90° = ${tort('π', 2)}`)] },
      { say: 'Például a 2 pí harmad kétszer 60 fok, vagyis 120 fok. A 7 pí hatod hétszer 30, vagyis 210 fok.',
        show: [cs('n', { mutat: ['n2', 'n3', 'n4'] }), sor('blue', '2', `${tort('2π', 3)} = 2 · 60° = 120°,   ${tort('7π', 6)} = 7 · 30° = 210°`)] },
      { say: 'Az ívhossz radiánban csak egy szorzás: sugár szorozva szöggel. A körcikk területe pedig a sugár négyzete szorozva a szöggel, osztva 2-vel. Ezt a 11.4-es videóban már láttad.',
        show: eredmeny(`i = r · α,   T = ${tort(`${N('r')} · α`, 2)}`) },
      { say: 'Például ha a sugár 12 centi, és a szög 0,8 radián, akkor az ív 12-ször 0,8, vagyis 9,6 centi. A körcikk területe 144-szer 0,8 per 2, az 57,6 négyzetcenti.',
        show: [lev('i', '12 · 0,8', 'r = 12 cm,  α = 0,8'), lev('i', '9,6 cm'), lev('T', `<span style="display:inline-block;width:0;white-space:nowrap">${tort('144 · 0,8', 2)} = 57,6 cm²</span>`)] },
      { say: 'Ez a két képlet csak radiánban igaz! Ha fokban írod be a szöget, több mint ötvenszeres eredményt kapsz.', show: jegyzet('Csak <b>radiánban</b> igaz! Fokot ne írj bele.') },
    ] },
    // 14
    { kicker: 'Alapösszefüggések', title: 'Pitagorasz az egységkörben', steps: [
      { say: 'Nézd meg újra a derékszögű háromszöget az egységkörben! Az átfogója 1, a befogói a koszinusz és a szinusz hossza.',
        show: [GR('p', PIT, 'egységkör, a tompaszög sugara és a derékszögű háromszög', 600), cs('p', { mutat: ['f'] }), sor('blue', '1', 'befogók: |cos α| és |sin α|,   átfogó: 1')] },
      { say: 'A Pitagorasz-tétel miatt a két négyzet összege 1. A négyzet az előjelet eltünteti, ezért ez minden szögre igaz.', show: eredmeny(`${'sin<sup>2</sup> α'} + ${'cos<sup>2</sup> α'} = 1`) },
      { say: 'A jelölés: szinusz négyzet alfa azt jelenti, hogy a szinusz értékét emeled négyzetre, nem a szöget.', show: sor('purple', '2', `sin<sup>2</sup> α = (sin α)<sup>2</sup>      (nem ${'sin(α<sup>2</sup>)'}!)`) },
      { say: 'Próbáljuk ki 150 fokra! A szinusz négyzete egy negyed, a koszinusz négyzete háromnegyed. Az összegük tényleg 1.', show: ELL(`150°:   ${tort(1, 4)} + ${tort(3, 4)} = 1 ✓`) },
      { say: 'A másik alapösszefüggés: a tangens a szinusz osztva a koszinusszal. Ez a kettő elég ahhoz, hogy egyik szögfüggvényből megkapd a többit.', show: telj(sor('green', '3', `a másik alapösszefüggés:   tg α = ${tort('sin α', 'cos α')}   (cos α ≠ 0)`)) },
    ] },
    // 15
    { kicker: 'Alapösszefüggések', title: 'Egyik szögfüggvényből a többi', steps: [
      { say: 'Tudjuk, hogy alfa tompaszög, és a szinusza 20 huszonkilenced. Mennyi a koszinusza és a tangense? Először rajzolj: a pont a második negyedben van.',
        show: [GR('t', TOMPA, 'egységkör, tompaszög, a szinusza 20/29', 600), cs('t', { mutat: [...a15.keys], leir: 'a sugár a tompaszögig fordul' }), sor('blue', '1', `90° &lt; α &lt; 180°,   sin α = ${tort(20, 29)}`)] },
      { say: 'Az első alapösszefüggésbe beírom a szinuszt: 20 huszonkilenced a négyzeten, az 400 per 841, plusz koszinusz négyzet alfa egyenlő 1. Kivonok 400 per 841-et: a koszinusz négyzete 441 per 841.', show: [lev(`${tort(400, 841)} + cos<sup>2</sup> α`, '1', `− ${tort(400, 841)}`), lev('cos<sup>2</sup> α', tort(441, 841), '√,  II. negyed: cos α &lt; 0')] },
      { say: 'Ennek a gyöke 21 huszonkilenced. De vigyázz! Tompaszögnél a koszinusz negatív, ezért a mínuszos érték kell.', show: [cs('t', { mutat: ['f'] }), lev('cos α', `−${tort(21, 29)}`)] },
      { say: 'A tangens a kettő hányadosa: 20 huszonkilenced osztva mínusz 21 huszonkilenceddel, az mínusz 20 huszonegyed.', show: [lev('tg α', `${tort(20, 29)} : (−${tort(21, 29)}) = −${tort(20, 21)}`, null, { uj: true }), valasz(`cos α = −${tort(21, 29)},   tg α = −${tort(20, 21)}`)] },
      { say: 'Ellenőrzés: a szög körülbelül 136,4 fok. A számológép a mínusz 21 huszonkilencedből rögtön ezt adja. A 20 huszonkilenced szinuszából viszont 43,6 fokot, azt még ki kell vonnod 180-ból!',
        show: telj(ELL('cos⁻¹(−21/29) ≈ 136,4° ✓      (sin⁻¹-ből: 180° − 43,6°)')) },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz! – Radián és negyedek', steps: [
      { say: 'Most te jössz! Az a) részben alfa 180 és 270 fok között van, a koszinusza mínusz 0,6. Mennyi a szinusza és a tangense? A b) részben váltsd át: 75 fok radiánban, és 7 pí negyed fokban. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  180° &lt; α &lt; 270°, cos α = −0,6.   sin α = ?   tg α = ?\nb)  75° = ? radián,      7π/4 = ? fok' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben beírom a koszinuszt: szinusz négyzet alfa plusz 0,36 egyenlő 1. Kivonok 0,36-ot: a szinusz négyzete 0,64.',
        show: [lev('sin<sup>2</sup> α + 0,36', '1', '− 0,36', { tone: 'red' }), lev('sin<sup>2</sup> α', '0,64', '√,  III. negyed: sin α &lt; 0', { tone: 'red' })] },
      { say: 'Gyököt vonok. A harmadik negyedben lent vagyunk, ezért a szinusz negatív: mínusz 0,8. A tangens a hányadosuk, plusz négy harmad.',
        show: [lev('sin α', '−0,8', null, { tone: 'red' }), lev('tg α', `${tort('−0,8', '−0,6')} = ${tort(4, 3)}`, null, { uj: true, tone: 'red' })] },
      { say: 'A b) részben 75 per 180 egyszerűsítve öt tizenketted, tehát 5 pí per 12. A 7 pí negyed pedig 7-szer 45, vagyis 315 fok.',
        show: sor('green', 'b', `75° = ${tort(75, 180)}π = <b>${tort('5π', 12)}</b>      ${tort('7π', 4)} = 7 · 45° = <b>315°</b>`) },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Tipikus hibák és összefoglalás', steps: [
      { say: 'Három hibát kerülj el! Az első: rossz módban van a számológép. A szinusz 2 radiánban 0,909, fokban csak 0,035. Mielőtt számolsz, írd be a szinusz 30-at: ha 0,5, fok módban vagy.',
        show: sor('red', '!', 'sin 2 ≈ 0,909 (rad),   sin 2° ≈ 0,035   ⟶   próba: sin 30 = 0,5 a <b>fok</b> mód') },
      { say: 'A második: a gyökvonás után lemarad a mínusz. Mindig nézd meg a negyedet! A harmadik: az egyik oldalon fok, a másikon radián van. Ne keverd őket!',
        show: sor('red', '!', 'gyökvonás után <b>előjel a negyedből</b>;   fokot és radiánt ne keverj') },
      { say: 'És amit vigyél magaddal: a P pont koordinátái a koszinusz és a szinusz.', show: sor('blue', '1', `P(cos α; sin α),   tg α = ${tort('sin α', 'cos α')}`) },
      { say: 'A 180 mínusz alfa szinusza ugyanaz, a koszinusza az ellentettje. A két négyzet összege mindig 1.', show: sor('purple', '2', 'sin(180° − α) = sin α,   cos(180° − α) = −cos α,   sin<sup>2</sup> α + cos<sup>2</sup> α = 1') },
      { say: 'A 180 fok pí radián, és az ív a sugár szorozva a szöggel.', show: sor('green', '3', '180° = π,      i = r · α   (α radiánban)') },
      { say: 'A következő videóban feladatokat oldunk meg, köztük egyet, amellyel több mint kétezer éve megmérték a Földet. Ügyes voltál, szia!', show: eredmeny('Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
