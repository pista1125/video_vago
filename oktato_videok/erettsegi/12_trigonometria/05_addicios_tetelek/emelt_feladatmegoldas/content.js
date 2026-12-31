// Érettségi · Emelt szint · 12. Trigonometria · 12.5 Addíciós tételek (CSAK EMELT) · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű feladat van a témából: 2026. okt. 1. b) (7 p); mellette hét saját, érettségi szintű gyakorló feladat és a házi kihívás.
// A 2026. okt. 1. a) (exponenciális egyenlet) a 6.6-hoz tartozik (ott „további gyakorlásra” szerepel). Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24. Ábrák: ../abrak125.js és a 12.2 abrak122.js egységköre.
const { lev, indok, sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const V = require('../../02_egysegkor/abrak122');
const D = require('../abrak125');

const telj = (e) => ({ ...e, teljes: true });
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // a jobb oldal ne törjön két sorba
const GY = 'Gyakorló feladat', PI = Math.PI, S3 = Math.sqrt(3);
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const g = V.ek({ W: 600, H: 455, R: 168 }), sima = { egy: false, xy: false };
const pt = (k, f, nev, szin, o) => g.pont(k, f, nev, { szin, m: 32, ...o });

// ---- 1. feladat: [0; π], cos x = 1/2 vagy sin 2x = 0 ----
const F1 = g.svg([g.ivresz('i', 0, 180, { szin: 'amber', w: 12 }), g.szak('c', [0.5, -0.98 * S3 / 2], [0.5, 0.98 * S3 / 2], { szagg: true, szin: 'green' }), pt('p1', 60, 'π/3', 'green'),
  pt('p2', 0, '0', 'purple', { dn: [0, -24] }), pt('p2', 90, 'π/2', 'purple', { dn: [40, 4] }), pt('p2', 180, 'π', 'purple', { dn: [0, -24] })], sima);
// ---- 2. feladat: 105° = 60° + 45° ----
const F2 = g.svg([g.allas('p', 105, { nev: '105°', dn: [-26, 0] }), pt('q', 60, '60°', 'purple', { lathato: true })]);
// ---- 4. feladat ----
const F4A = g.svg([g.szak('v', [0.5, -S3 / 2], [0.5, S3 / 2], { szagg: true, szin: 'amber' }), pt('p1', 60, 'π/3', 'green'), pt('p1', 300, '5π/3', 'green'), pt('p2', 180, 'π', 'purple', { dn: [0, -24] })], sima);
const F4B = g.svg([pt('p1', 15, 'π/12', 'green'), pt('p1', 195, 'π/12 + π', 'green', { dn: [14, 44] }), pt('p2', 75, '5π/12', 'purple', { dn: [22, -4] }), pt('p2', 255, '5π/12 + π', 'purple', { dn: [-6, 8] })], sima);
// ---- 7. feladat: f(x) = 2cos²x + √3 sin 2x = 1 + 2 sin(2x + π/6) ----
const F7 = D.pigraf({ W: 600, H: 450, lo: -1.7, hi: 3.8, osztY: [-1, 1, 2, 3], oszt: [[PI / 2, 'π/2', 26, -26], [PI, 'π', -4, 28], [3 * PI / 2, '3π/2', 34, -26], [2 * PI, '2π', -4, 28]],
  gorbek: [{ k: 'f', f: (x) => 2 * Math.cos(x) ** 2 + S3 * Math.sin(2 * x), szin: 'blue', w: 7 }], vonal: [{ k: 'k', y: 1, nev: 'y = 1', nx: 2.1, szin: 'amber' }],
  pont: [{ k: 'm', x: PI / 6, y: 3, szin: 'green', nev: 'π/6' }, { k: 'm', x: 7 * PI / 6, y: 3, szin: 'green', nev: '7π/6' }] });
// ---- 8. feladat: 20°, 40°, 80°, 160° ----
const s20 = Math.sin(20 * V.RAD), c20 = Math.cos(20 * V.RAD);
const F8 = g.svg([pt('p1', 20, '20°', 'blue', { lathato: true }), pt('p2', 40, '40°', 'amber'), pt('p3', 80, '80°', 'purple', { dn: [22, 0] }), pt('p4', 160, '160°', 'green'), g.szak('v', [-c20, s20], [c20, s20], { szagg: true, szin: 'red' })], sima);

module.exports = {
  id: 'erettsegi_12_5_emelt_addicios_tetelek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Addíciós tételek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Nyolc feladat jön az addíciós tételekre, az első igazi érettségi feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Nézel egy tornyot 80 méterről. Közelebb mész 50 métert, és most kétszer akkora szögben látod a tetejét. Szögmérőd nincs. Milyen magas a torony?',
      show: [{ t: 'emoji', e: '🗼', at: 0.1 }, { t: 'iras', text: '80 m-ről: α,   30 m-ről: 2α', at: 0.45 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'A hatodik feladatnál kiderül. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.4 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.6 }] },
    { say: 'Lesznek egyenletek, pontos értékek, egy azonosság, a torony és egy szélsőérték is.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Egyenletek', szo: 'egyenletek' }, { html: 'Pontos értékek, azonosság', szo: 'pontos' },
        { html: 'A torony', szo: 'torony' }, { html: 'Szélsőérték', szo: 'szélsőérték' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 12.5', title: 'Addíciós tételek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Szorzat egyenlő nulla', steps: [
      KARTYA('Az első 2026 októberéből való, 7 pontért. Oldd meg a 0; pí zárt intervallumon: egy ketted mínusz koszinusz x, szorozva szinusz 2x, egyenlő nulla!',
        1, 1, '2026. október · emelt, I. rész, 1. b)', 7, `Oldja meg az alábbi egyenletet a [0; π] intervallumon!\n( ${tort(1, 2)} − cos x ) · sin 2x = 0`),
      { say: 'Az ötlet: ne szorozz be! Egy szorzat pontosan akkor nulla, ha valamelyik tényezője nulla.', show: sor('blue', '💡', 'szorzat = 0   ⟺   valamelyik tényező 0') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: két eset', steps: [
      { say: 'A megengedett x értékek a felső félkörön vannak, a két véget is beleértve.', show: [GR('a', F1, 'egységkör, a felső félkörön négy megoldás'), cs('a', { mutat: ['i'] }), sor('amber', '!', '0 ≤ x ≤ π: a felső félkör')] },
      { say: 'Az első eset: koszinusz x egy ketted. A felső félkörön ez egyetlen pont, a pí harmad.', show: [cs('a', { mutat: ['c', 'p1'] }), lev(`${tort(1, 2)} − cos x`, '0', '1. eset'), lev('cos x', tort(1, 2)), lev('x', '<b>π/3</b>')] },
      { say: 'A második eset: szinusz 2x nulla. Írd át: 2 szinusz x koszinusz x. Ez nulla, ha a szinusz vagy a koszinusz nulla. Vagyis x egyenlő 0, pí ketted vagy pí.',
        show: [cs('a', { mutat: ['p2'] }), lev('sin 2x', '0', '2. eset', { uj: true }), lev('2 sin x · cos x', '0'), lev('x', '<b>0;   π/2;   π</b>')] },
      { say: 'A másik út: 2x egyenlő k pí. Osztunk 2-vel, tehát x egyenlő k-szor pí ketted. Az intervallumba a k egyenlő 0, 1 és 2 fér bele.', show: [lev('2x', 'kπ', ': 2   (másik út)', { uj: true }), lev('x', 'k · π/2', 'k = 0, 1, 2')] },
      { say: 'Négy megoldás van: 0, pí harmad, pí ketted és pí.', show: telj(valasz('x = <b>0;  π/3;  π/2;  π</b>')) },
      { say: 'A pontozás: a két esetre bontás 1 pont, a koszinuszos eset 2, a szinuszos 4. Ha fokban válaszolsz, 1 pontot veszítesz, ha az összes valós megoldást adod meg, 2 pontot.',
        show: telj(pontok('két eset: 1;   cos: 1 + 1;   sin 2x: 1 + 1 + 2      (fokban: −1 pont)')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Pontos értékek', steps: [
      KARTYA('A második feladat: add meg a pontos értékeket számológép nélkül! a) Koszinusz 105 fok. b) Koszinusz 80 koszinusz 35 plusz szinusz 80 szinusz 35. c) Szinusz 15 szorozva koszinusz 15.',
        2, 1, GY, null, 'Add meg a pontos értékeket számológép nélkül!\na)  cos 105°\nb)  cos 80° · cos 35° + sin 80° · sin 35°\nc)  sin 15° · cos 15°'),
      { say: 'Az ötlet: az a) részben bontsd fel, a b)-ben és a c)-ben csomagold össze!', show: sor('blue', '💡', 'a) felbontás: 60° + 45°      b), c) összecsomagolás') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a) felbontás', steps: [
      { say: 'A 105 az 60 meg 45. A koszinusz egyforma párokat szoroz, és az előjel megfordul: mínusz lesz.', show: [GR('a', F2, 'egységkör, 60 fok és 105 fok'), cs('a', { mutat: ['p'] }), lev('cos 105°', 'cos(60° + 45°)'), lev('', NW('cos 60° · cos 45° − sin 60° · sin 45°'))] },
      { say: 'Egy ketted szorozva gyök 2 per 2, mínusz gyök 3 per 2 szorozva gyök 2 per 2.', show: lev('', NW(`${tort(1, 2)} · ${tort('√2', 2)} − ${tort('√3', 2)} · ${tort('√2', 2)}`)) },
      { say: 'Az eredmény gyök 2 mínusz gyök 6, per 4.', show: valasz(`a)  cos 105° = <b>${tort('√2 − √6', 4)}</b> ≈ −0,259`) },
      { say: 'Negatív, és ez így jó: a 105 fok a második negyedben van.', show: ELL('II. negyed ⟶ negatív ✓') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: b) és c) összecsomagolás', steps: [
      { say: 'A b) részben egyforma párok vannak plusz jellel. Ez különbség koszinusza: 80 mínusz 35, az 45 fok. Gyök 2 per 2.', show: [sor('purple', 'b', 'cos 80° · cos 35° + sin 80° · sin 35°'), lev('', 'cos(80° − 35°)'), lev('', `cos 45° = <b>${tort('√2', 2)}</b>`)] },
      { say: 'A c) részben a szinusz és a koszinusz szorzata a kétszeres szög szinuszának a fele. Egy ketted szinusz 30 fok, vagyis egy negyed.', show: [sor('green', 'c', 'sin 15° · cos 15°'), lev('', `${tort('2 sin 15° · cos 15°', 2)}`), lev('', tort('sin 30°', 2)), lev('', `<b>${tort(1, 4)}</b>`)] },
      { say: 'A tipikus hiba: a c) részben egy kettedet írsz, mert elfelejted a kettes szorzót.', show: telj(jegyzet('sin α · cos α = <b>½</b> · sin 2α')) },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Háromszög két tangensből', steps: [
      KARTYA('A harmadik feladat. Egy háromszög két szögéről tudjuk, hogy tangens alfa 2, tangens béta 3. a) Mekkora pontosan a harmadik szög? b) Mekkora a háromszög területe, ha a C csúcsból induló magasság 6 centi?',
        3, 2, GY, null, 'Az ABC háromszögben tg α = 2 és tg β = 3.\na)  Mekkora pontosan a γ szög?\nb)  Mekkora a háromszög területe, ha a C csúcsból induló magasság 6 cm?'),
      { say: 'Az ötlet: gamma egyenlő 180 fok mínusz alfa plusz béta. A tangense ezért az összeg tangensének az ellentettje.', show: sor('blue', '💡', 'γ = 180° − (α + β)   ⟶   tg γ = −tg(α + β)') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: a) a harmadik szög', steps: [
      { say: 'Az összeg tangense: 2 plusz 3, per 1 mínusz 2-szer 3. Ez 5 per mínusz 5, vagyis mínusz 1.', show: [GR('a', D.haromszog(), 'hegyesszögű háromszög', 440), lev('tg(α + β)', tort('tg α + tg β', '1 − tg α · tg β')), lev('', tort('2 + 3', '1 − 2 · 3')), lev('', `${tort(5, '−5')} = −1`)] },
      { say: 'A tangens gamma ennek az ellentettje, tehát plusz 1. Egy háromszögben ilyen szög csak egy van: 45 fok.', show: [lev('tg γ', '−tg(α + β) = 1', null, { uj: true }), lev('γ', '<b>45°</b>')] },
      { say: 'A tipikus hiba: gépből 63,4 és 71,6 fokot írsz, és kivonod. Az közelítő érték, a feladat viszont pontosat kér.', show: telj(jegyzet('„Pontosan” ⟶ <b>képlettel</b>, nem kerekített szögekkel!')) },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: b) a terület', steps: [
      { say: 'A b) részhez húzd be a magasságot! Az A felőli darab m per 2, mert alfa tangense 2. A B felőli m per 3. Az m 6 centi, így az AB oldal 3 meg 2, vagyis 5 centi.', show: [GR('a', D.haromszog(), 'hegyesszögű háromszög a C csúcsból húzott magassággal', 440), cs('a', { mutat: ['m'] }), lev('AB', `${tort('m', 2)} + ${tort('m', 3)}`), lev('', `${tort(6, 2)} + ${tort(6, 3)}`), lev('', '3 + 2 = 5 cm')] },
      { say: 'A terület 5-ször 6 per 2, vagyis 15 négyzetcenti.', show: [lev('T', tort('AB · m', 2), null, { uj: true }), lev('', `${tort('5 · 6', 2)} = <b>15 cm²</b>`)] },
      { say: 'Tehát gamma pontosan 45 fok, a terület 15 négyzetcentiméter.', show: telj(valasz('a) γ = <b>45°</b>      b) T = <b>15 cm²</b>')) },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Két egyenlet', steps: [
      KARTYA('A negyedik feladat két egyenlet. a) Oldd meg a 0; 2 pí zárt intervallumon: koszinusz 2x plusz koszinusz x egyenlő nulla! b) Oldd meg a valós számok halmazán: szinusz 3x koszinusz x, mínusz koszinusz 3x szinusz x, egyenlő egy ketted!',
        4, 2, GY, null, `a)  Oldd meg a [0; 2π] intervallumon!   cos 2x + cos x = 0\nb)  Oldd meg a valós számok halmazán!   sin 3x · cos x − cos 3x · sin x = ${tort(1, 2)}`),
      { say: 'Az ötlet: az a) részben írj mindent koszinusz x-re, a b) részben pedig csomagold össze a bal oldalt!', show: sor('blue', '💡', 'a) cos 2x = 2 cos<sup>2</sup> x − 1      b) vegyes párok ⟶ egyetlen szinusz') },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: a) másodfokú egyenlet', steps: [
      { say: 'Koszinusz van mellette, ezért a 2 koszinusz négyzet mínusz 1 alak a jó. Beírjuk, és rendezzük.', show: [GR('a', F4A, 'egységkör, három megoldás'), lev('0', 'cos 2x + cos x'), lev('0', '2 cos<sup>2</sup> x − 1 + cos x', 'rendezés'), lev('0', '2 cos<sup>2</sup> x + cos x − 1', 'megoldóképlet')] },
      { say: 'A megoldóképlet: mínusz 1 plusz-mínusz gyök 9, per 4. Ebből koszinusz x egy ketted vagy mínusz 1.', show: lev('cos x', NW(`${tort('−1 ± √(1 + 8)', 4)} = ${tort('−1 ± 3', 4)}`)) },
      { say: 'Az egy kettedhez két pont tartozik: pí harmad és 5 pí harmad.', show: [cs('a', { mutat: ['v', 'p1'] }), lev('cos x', '1/2', '1. eset', { uj: true }), lev('x', 'π/3;   5π/3')] },
      { say: 'A mínusz 1-hez egy: a pí.', show: [cs('a', { mutat: ['p2'] }), lev('cos x', '−1', '2. eset', { uj: true }), lev('x', 'π')] },
      { say: 'Három megoldás van.', show: telj(valasz('x = <b>π/3;  π;  5π/3</b>')) },
      { say: 'Ellenőrzés pí harmadra: koszinusz 120 fok plusz koszinusz 60 fok, mínusz egy ketted meg egy ketted, az nulla.', show: telj(ELL('cos 120° + cos 60° = −0,5 + 0,5 = 0 ✓')) },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: b) összecsomagolás', steps: [
      { say: 'Vegyes párok, mínusz jellel: ez a 3x és az x különbségének a szinusza. Vagyis szinusz 2x egyenlő egy ketted.', show: [GR('b', F4B, 'egységkör, négy megoldás két átellenes párban'), lev('1/2', NW('sin 3x · cos x − cos 3x · sin x')), lev('1/2', 'sin(3x − x)'), lev('1/2', 'sin 2x')] },
      { say: 'Itt 2x értékére két eset van. Az első: pí hatod plusz 2k pí. Most osztunk 2-vel, a periódust is! Pí tizenketted plusz k pí.', show: [cs('b', { mutat: ['p1'] }), lev('2x', 'π/6 + 2kπ', ': 2', { uj: true }), lev('x', 'π/12 + <b>kπ</b>', 'k ∈ ℤ')] },
      { say: 'A második eset: 5 pí hatod plusz 2k pí. Ugyanígy osztva 5 pí tizenketted plusz k pí.', show: [cs('b', { mutat: ['p2'] }), lev('2x', '5π/6 + 2kπ', ': 2', { uj: true }), lev('x', '5π/12 + <b>kπ</b>', 'k ∈ ℤ')] },
      { say: 'Ez a végeredmény: egy körön belül négy megoldás, két átellenes párban.', show: telj(valasz('x = <b>π/12 + kπ</b>   vagy   x = <b>5π/12 + kπ</b>   (k ∈ ℤ)')) },
      { say: 'A tipikus hiba: a szöget elosztod 2-vel, de a 2k pít nem. Így minden második megoldás elveszik.', show: telj(jegyzet('Osztáskor a <b>periódust</b> is oszd el:   2kπ : 2 = kπ')) },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Azonosság és egy pontos érték', steps: [
      KARTYA('Az ötödik feladat. a) Igazold, hogy 1 mínusz koszinusz 2x per szinusz 2x egyenlő tangens x, és add meg, milyen x-ekre értelmezett a bal oldal! b) Ennek segítségével add meg a tangens 22,5 fok pontos értékét!',
        5, 2, GY, null, `a)  Igazold, hogy  ${tort('1 − cos 2x', 'sin 2x')} = tg x!  Mely x valós számokra értelmezett a bal oldal?\nb)  Az a) rész segítségével add meg tg 22,5° pontos értékét!`),
      { say: 'Az ötlet: olyan koszinusz 2x alakot válassz, amelyikben eltűnik az 1-es!', show: sor('blue', '💡', '1 − cos 2x = 1 − (1 − 2 sin<sup>2</sup> x) = 2 sin<sup>2</sup> x') },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: a) képlettel és ábrán', steps: [
      { say: 'A kikötés az eredeti alakból: szinusz 2x nem nulla, tehát x nem lehet k-szor pí ketted.', show: [GR('a', D.felkor(56), 'félkör, középponti szög 2x, kerületi szög x', 620), sor('red', '!', `sin 2x ≠ 0   ⟶   x ≠ k · ${tort('π', 2)}   (k ∈ ℤ)`)] },
      { say: 'A számlálóból 2 szinusz négyzet lesz, a nevező 2 szinusz koszinusz. Egyszerűsítve szinusz per koszinusz, vagyis tangens x. Kész a bizonyítás.', show: [lev(tort('1 − cos 2x', 'sin 2x'), tort('2 sin<sup>2</sup> x', '2 sin x · cos x'), ': 2 sin x'), lev('', `${tort('sin x', 'cos x')} = <b>tg x</b>`)] },
      { say: 'Hegyesszögre az ábra is megmutatja. A középponti szög 2x, ezért a kerületi szög x. Az APB szög Thalész miatt derékszög.', show: [cs('a', { mutat: ['k', 'x'] }), sor('purple', '•', 'középponti: 2x   ⟶   kerületi: x')] },
      { say: 'A P-ből húzott magasság szinusz 2x, a mellette maradó darab 1 mínusz koszinusz 2x. A kis háromszögben P-nél megint x a szög, a tangense pedig éppen a két szakasz hányadosa.', show: [cs('a', { mutat: ['t', 'n', 'x2'] }), sor('green', '•', `tg x = ${tort('1 − cos 2x', 'sin 2x')}`)] },
      { say: 'Vizsgán elég a képletes bizonyítás. De ha elakadsz, egy ilyen ábra eszedbe juttatja a képletet.', show: telj(jegyzet('Vizsgán a kikötés és a levezetés kell – az ábra a megértésért van.')) },
    ] },
    // 15
    { kicker: '5. feladat', title: '5. megoldás: b) tg 22,5°', steps: [
      { say: 'Írj x helyére 22,5 fokot! Ekkor 2x egyenlő 45 fok, annak mindkét szögfüggvénye gyök 2 per 2.', show: [lev('tg 22,5°', tort('1 − cos 45°', 'sin 45°')), lev('', tort('1 − √2/2', '√2/2'), 'bővítés 2-vel')] },
      { say: 'Bővíts 2-vel: 2 mínusz gyök 2, per gyök 2. Tagonként osztva 2 per gyök 2, mínusz 1.', show: [lev('', tort('2 − √2', '√2')), lev('', `${tort(2, '√2')} − 1`)] },
      { say: 'A 2 per gyök 2 az gyök 2. Az eredmény gyök 2 mínusz 1.', show: valasz('tg 22,5° = <b>√2 − 1</b>') },
      { say: 'Ez körülbelül 0,414. A géppel is ennyi, és a 45 fok tangensénél, az 1-nél kisebb, ahogy kell.', show: ELL('≈ 0,414 ✓') },
      { say: 'A tipikus hiba: azt hiszed, hogy fele akkora szög tangense is a fele. Az 0,5 lenne.', show: jegyzet('Fele akkora szög ≠ fele akkora tangens   (0,414, nem 0,5)') },
    ] },
    // 16
    { kicker: '6. feladat', title: 'A fejtörő: milyen magas a torony?', steps: [
      KARTYA('A hatodik feladat a videó eleji kérdés! Egy torony tetejét a vízszintes talajon, a torony aljától 80 méterre alfa szögben látjuk. 50 métert közeledve a szög kétszer akkora. Milyen magas a torony, és mekkora alfa tized fokra kerekítve?',
        6, 2, GY, null, 'Vízszintes talajon egy torony aljától 80 m-re állva a torony tetejét a vízszinteshez képest α szögben látjuk. A torony felé 50 m-t közeledve ez a szög 2α lesz. (A szemmagasságtól eltekintünk.)\nMilyen magas a torony? Hány fok az α szög tized fokra kerekítve?'),
      { say: 'Az ötlet: írd fel a magasságot mindkét helyről tangenssel, és a tangens 2 alfát fejezd ki tangens alfával!', show: sor('blue', '💡', `h = 80 · tg α = 30 · tg 2α      tg 2α = ${tort('2 tg α', '1 − tg<sup>2</sup> α')}`) },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: az egyenlet', steps: [
      { say: 'Legyen t a tangens alfa. A távolabbi helyről a magasság 80 t. A közelebbiről 30-szor tangens 2 alfa. Ide beírjuk a kétszeres szög képletét.', show: [GR('a', D.torony(), 'torony, két megfigyelési pont 80 és 30 méterre', 640), cs('a', { mutat: ['b'] }), lev('80t', '30 · tg 2α', 't = tg α'), lev('80t', `30 · ${tort('2t', '1 − t<sup>2</sup>')}`, ': t   (t &gt; 0)')] },
      { say: 'A t pozitív, tehát most szabad osztani vele. Aztán szorzunk 1 mínusz t négyzettel, és osztunk 80-nal: 1 mínusz t négyzet egyenlő 60 per 80, vagyis háromnegyed.', show: [lev('80', tort(60, '1 − t<sup>2</sup>'), '· (1 − t<sup>2</sup>)'), lev('80 · (1 − t<sup>2</sup>)', '60', ': 80'), lev('1 − t<sup>2</sup>', '3/4', '+ t<sup>2</sup>,   − 3/4')] },
      { say: 'A t négyzet egy negyed, a t pozitív, tehát egy ketted.', show: [lev('1/4', 't<sup>2</sup>', '√   (t &gt; 0)'), lev('1/2', 't')] },
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: a magasság és a szög', steps: [
      { say: 'A magasság 80-szor tangens alfa, vagyis 80-nak a fele, 40 méter. Az egy kettedből a szöget is visszakeressük: körülbelül 26,6 fok.', show: [GR('a', D.torony(), 'torony, két megfigyelési pont 80 és 30 méterre', 640), cs('a', { mutat: ['b'] }), lev('h', '80 · tg α'), lev('', `80 · ${tort(1, 2)} = <b>40 m</b>`), lev('tg α', tort(1, 2), 'visszakeresés', { uj: true }), lev('α', '26,6°', null, { jel: '≈' })] },
      { say: 'Tehát a torony 40 méter magas, alfa körülbelül 26,6 fok.', show: telj(valasz('h = <b>40 m</b>,   α ≈ <b>26,6°</b>')) },
      { say: 'És van egy gyönyörű másik út! A 2 alfa külső szög, ezért a torony tetejénél is alfa van. A háromszög egyenlő szárú, a B-ből a torony teteje éppen 50 méter. 30, 40, 50: Pitagorasz!',
        show: [cs('a', { mutat: ['g'] }), telj(ELL('A-nál és C-nél is α ⟶ BC = AB = 50 m,   √(50² − 30²) = 40 ✓'))] },
    ] },
    // 19
    { kicker: '7. feladat', title: 'Egy függvény legnagyobb értéke', steps: [
      KARTYA('A hetedik feladat. Az f függvény 2 koszinusz négyzet x plusz gyök 3 szinusz 2x. a) Igazold, hogy ez 1 plusz 2 szinusz, 2x plusz pí hatod! b) Add meg az értékkészletét, és a 0; 2 pí zárt intervallumon a maximumhelyeit!',
        7, 3, GY, null, `Legyen f(x) = 2 cos<sup>2</sup> x + √3 · sin 2x   (x ∈ ℝ).\na)  Igazold, hogy f(x) = 1 + 2 sin(2x + ${tort('π', 6)}) minden valós x-re!\nb)  Add meg f értékkészletét és a [0; 2π] intervallumba eső maximumhelyeit!`),
      { say: 'Az ötlet: előbb legyen minden 2x-es, aztán a két hullámból csinálj egyet!', show: sor('blue', '💡', '2 cos<sup>2</sup> x = 1 + cos 2x,      majd segédszög: R = √(3 + 1) = 2') },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: a) egyetlen hullám', steps: [
      { say: 'A 2 koszinusz négyzet az 1 plusz koszinusz 2x. Így már csak 2x szerepel.', show: [GR('a', F7, 'az f függvény grafikonja'), lev('f(x)', NW('2 cos<sup>2</sup> x + √3 · sin 2x')), lev('', NW('1 + cos 2x + √3 · sin 2x'))] },
      { say: 'Emelj ki 2-t az utolsó két tagból! A gyök 3 per 2 a 30 fok koszinusza, az egy ketted a szinusza.', show: [lev('', NW(`1 + 2(sin 2x · ${tort('√3', 2)} + cos 2x · ${tort(1, 2)})`)), lev('', NW(`1 + 2(sin 2x · cos ${tort('π', 6)} + cos 2x · sin ${tort('π', 6)})`))] },
      { say: 'Vegyes párok, plusz: szinusz 2x plusz pí hatod. Az a) rész kész.', show: [cs('a', { mutat: ['f'] }), telj(valasz('a)  f(x) = <b>1 + 2 sin(2x + π/6)</b>'))] },
    ] },
    // 21
    { kicker: '7. feladat', title: '7. megoldás: b) értékkészlet, maximum', steps: [
      { say: 'A szinusz mínusz 1 és 1 között van. Szorzunk 2-vel, és hozzáadunk 1-et: az f mínusz 1 és 3 között van. A középvonal az 1.', show: [GR('a', F7, 'az f függvény grafikonja, két maximumhellyel'), cs('a', { mutat: ['f', 'k'] }), lev('−1', NW('sin(2x + π/6) ≤ 1'), null, { jel: '≤' }), indok('· 2,   majd   + 1'), lev('−1', 'f(x) ≤ 3', null, { jel: '≤' })] },
      { say: 'A maximum ott van, ahol a szinusz 1: 2x plusz pí hatod egyenlő pí ketted plusz 2k pí. Kivonunk pí hatodot, és osztunk 2-vel: x egyenlő pí hatod plusz k pí.', show: [lev('2x + π/6', 'π/2 + 2kπ', '− π/6', { uj: true }), lev('2x', 'π/3 + 2kπ', ': 2'), lev('x', 'π/6 + kπ', 'k ∈ ℤ')] },
      { say: 'Az intervallumban ez pí hatod és 7 pí hatod. A legnagyobb érték 3.', show: [cs('a', { mutat: ['m'] }), telj(valasz('[−1; 3];   maximumhelyek: <b>π/6</b> és <b>7π/6</b>'))] },
    ] },
    // 22
    { kicker: '8. feladat', title: 'Három koszinusz szorzata', steps: [
      KARTYA('A nyolcadik feladat rövid, de trükkös. Mennyi a pontos értéke: koszinusz 20 fok, szorozva koszinusz 40 fok, szorozva koszinusz 80 fok?',
        8, 3, GY, null, 'Mennyi a pontos értéke?\ncos 20° · cos 40° · cos 80°'),
      { say: 'Az ötlet: mindegyik szög az előző kétszerese! Ha lenne ott egy szinusz 20 fok, elindulna egy dominósor. Hát szorozz vele!', show: sor('blue', '💡', 'sin α · cos α = ½ · sin 2α      ⟶      szorozz sin 20°-kal!') },
    ] },
    // 23
    { kicker: '8. feladat', title: '8. megoldás: dominó a kétszeres szöggel', steps: [
      { say: 'Legyen a szorzat S. Szorozd meg szinusz 20 fokkal! Az első két tényezőből egy ketted szinusz 40 lesz.', show: [GR('a', F8, 'egységkör, 20, 40, 80 és 160 fokos pont'), cs('a', { mutat: ['p2'] }), lev('S · sin 20°', NW('sin 20° · cos 20° · cos 40° · cos 80°')), lev('', NW('½ · sin 40° · cos 40° · cos 80°'))] },
      { say: 'Megint szinusz és koszinusz ugyanabból a szögből! Egy negyed szinusz 80, szorozva koszinusz 80.', show: [cs('a', { mutat: ['p3'] }), lev('', NW('¼ · sin 80° · cos 80°'))] },
      { say: 'És még egyszer: egy nyolcad szinusz 160 fok.', show: [cs('a', { mutat: ['p4'] }), lev('', '1/8 · sin 160°')] },
      { say: 'De a 160 fok és a 20 fok ugyanolyan magasan van! A szinuszuk egyenlő, és nem nulla.', show: [cs('a', { mutat: ['v'] }), lev('S · sin 20°', '1/8 · sin 20°', ': sin 20°   (≠ 0)', { uj: true })] },
      { say: 'Ezért oszthatunk vele, és a szorzat pontosan egy nyolcad.', show: [lev('S', '1/8'), telj(valasz('cos 20° · cos 40° · cos 80° = <b>1/8</b>'))] },
      { say: 'Géppel ellenőrizve 0,125. Szorozni és osztani csak azért szabadott, mert a szinusz 20 fok nem nulla. Ezt írd is oda!', show: telj(ELL('0,9397 · 0,7660 · 0,1736 ≈ 0,125 ✓      (sin 20° ≠ 0: írd oda!)')) },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, nyolc feladat! Egységes szög, szorzattá alakítás, kikötés: ezzel a legtöbb feladat elindul.', show: telj(sor('blue', '✓', 'azonos szög ⟶ szorzattá alakítás (nem osztás!) ⟶ kikötés, periódus')) },
      { say: 'Jöjjön a házi kihívás! Három egyforma négyzet egymás mellett. Az alsó oldal három osztópontját összekötjük a jobb felső csúccsal. Bizonyítsd be, hogy alfa plusz béta plusz gamma pontosan 90 fok!',
        show: [GR('a', D.negyzetek(), 'három egybevágó négyzet, három szakasz a jobb felső csúcsba'), { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Három egybevágó négyzet áll egymás mellett.\nBizonyítsd be, hogy α + β + γ = 90°!' }] },
      { say: 'Segítség: gamma 45 fok, tangens alfa egyharmad, tangens béta egy ketted. Mennyi tangens alfa plusz béta?', show: telj(jegyzet(`Tipp:   tg α = ${tort(1, 3)},   tg β = ${tort(1, 2)},   γ = 45°.   Mennyi tg(α + β)?`)) },
      { say: 'Ezzel a trigonometria témakör végére értél. Gratulálok, és találkozunk a következő témában. Szia!', show: telj(eredmeny('Kész a trigonometria! 💪')) },
    ] },
  ],
};
