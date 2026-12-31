// Érettségi · Emelt szint · 12. Trigonometria · 12.4 Trigonometrikus függvények és egyenletek · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/12-trigonometria/04-trig-fuggvenyek-egyenletek (theory.tsx, examples.tsx – emelt részek)
// Csak elmélet és kidolgozott minták; a hivatalos feladatok a párjában vannak: ../emelt_feladatmegoldas. Az addíciós tételek és a kétszeres szög: 12.5.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak124.js.
const { lev, indok, sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const T = require('../abrak124');

const PI = Math.PI, telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // a jobb oldal ne törjön két sorba
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 760 });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KZ = ',   k ∈ ℤ';
const NEG = [[-180, '−π'], [180, 'π'], [360, '2π']];

const E3 = T.egyutt({ fv: 'cos', a: 0.5, aNev: '1/2', from: -180, to: 360, oszt: NEG, nevX: 20, gyok: [[60, 'π/3'], [-60, '−π/3'], [300, '5π/3', null]] });
const TG = T.graf({ from: -PI / 2 - 0.35, to: 5 * PI / 2 + 0.35, lo: -3.6, hi: 3.6, w: 860, oszt: [[-PI / 2, '−π/2'], [PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [2 * PI, '2π'], [5 * PI / 2, '5π/2']],
  gorbek: [0, 1, 2].map((k) => ({ k: 'f', f: Math.tan, szin: 'lila', from: (k - 0.5) * PI + 0.02, to: (k + 0.5) * PI - 0.02 })),
  vonalak: [-0.5, 0.5, 1.5, 2.5].map((v) => ({ k: 'as', x1: v * PI, y1: -3.6, x2: v * PI, y2: 3.6, szin: 'piros' })), pontok: [0, 1, 2].map((v) => ({ k: 'z', x: v * PI, y: 0, szin: 'zold' })) });
const TGK = T.tgkor(-30, ['−π/6', '5π/6'], '−√3/3');
const TR = T.graf({ from: -0.2, to: 2 * PI + 0.9, lo: -3.7, hi: 4.9, gorbek: [{ k: 's', f: Math.sin, szin: 'szurke', w: 4, szag: true, from: 0, to: 2 * PI },
    { k: 's2', f: (x) => Math.sin(2 * x), szin: 'kek', w: 4, from: 0, to: 2 * PI }, { k: 's3', f: (x) => 3 * Math.sin(2 * x), szin: '#b9a6e8', w: 5, from: 0, to: 2 * PI }, { k: 'f', f: (x) => 3 * Math.sin(2 * x) + 1, szin: 'lila', from: 0, to: 2 * PI }]
    .map((g) => (g.szin === 'szurke' ? { ...g, szin: '#8a94ad' } : g)),
  szint: [{ k: 'k', y: 1, nev: 'y = 1' }], pontok: [{ k: 'e', x: PI / 4, y: 4, szin: 'piros', cimke: '4' }, { k: 'e', x: 3 * PI / 4, y: -2, szin: 'piros', cimke: '−2', fent: false }] });
const EL = T.graf({ from: -0.3, to: 2 * PI + 0.5, lo: -1.5, hi: 1.5, w: 760, h: 380, oszt: [[PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [2 * PI, '2π']],
  gorbek: [{ k: 's', f: (x) => Math.sin(2 * x), szin: '#8a94ad', w: 4, szag: true, from: 0, to: 2 * PI }, { k: 'f', f: (x) => Math.sin(2 * x - PI / 3), szin: 'lila', from: 0, to: 2 * PI }],
  gyok: [{ k: 'g', x: PI / 6, y: 0, nev: 'π/6', dx: 12 }] });
const HUL = T.graf({ from: -0.2, to: 4 * PI + 0.6, w: 900, h: 440, lo: -1.5, hi: 1.5, oszt: [[PI, 'π'], [2 * PI, '2π'], [3 * PI, '3π'], [4 * PI, '4π']],
  gorbek: [{ k: 'a', f: Math.sin, szin: 'kek', from: 0, to: 4 * PI, nev: 'zaj', nevX: PI / 2 + 0.6 }, { k: 'b', f: (x) => Math.sin(x + PI), szin: 'piros', szag: true, from: 0, to: 4 * PI, nev: 'ellenhang', nevX: 3 * PI / 2 + 0.5 }],
  szint: [{ k: 'o', y: 0, szin: 'zold' }] });
const ARG = T.graf({ w: 600, h: 440, from: -0.2, to: 2 * PI + 0.9, gorbek: [{ k: 'f', f: (x) => Math.sin(2 * x + PI / 6), szin: 'lila', from: 0, to: 2 * PI }], oszt: [[PI / 2, 'π/2'], [3 * PI / 2, '3π/2'], [2 * PI, '2π']],
  szint: [{ k: 'a', y: Math.sqrt(3) / 2, nev: 'y = √3/2' }],
  pontok: [PI / 12, 13 * PI / 12].map((x) => ({ k: 'p', x, y: Math.sqrt(3) / 2, szin: 'piros' })).concat([PI / 4, 5 * PI / 4].map((x) => ({ k: 'q', x, y: Math.sqrt(3) / 2, szin: 'kek' }))) });
const MF = T.graf({ w: 600, from: -0.2, to: 2 * PI + 0.9, lo: -1.5, hi: 2.6, h: 440, gorbek: [{ k: 'f', f: Math.sin, szin: 'lila', from: 0, to: 2 * PI, latszik: true }],
  szint: [{ k: 'a', y: 2, nev: 'y = 2', szin: 'piros' }, { k: 'b', y: 0.5, nev: 'y = 1/2', szin: 'zold' }], gyok: [{ k: 'g', x: PI / 6, y: 0.5, nev: 'π/6' }, { k: 'g', x: 5 * PI / 6, y: 0.5, nev: '5π/6', dx: -12 }] });
const E14 = T.egyutt({ fv: 'sin', a: -Math.SQRT1_2, aNev: '−√2/2', from: -90, to: 360, oszt: [[180, 'π'], [360, '2π']], gyok: [[-45, '−π/4'], [225, '5π/4'], [315, '7π/4', null]],
  iv: [[-45, 225, 1, 1], [315, 360, 1, null]], kiv: [[-45, 225]] });
const E15 = T.egyutt({ fv: 'cos', a: Math.sqrt(3) / 2, aNev: '√3/2', from: -180, to: 360, oszt: NEG, nevX: 82, aX: 200, gyok: [[30, 'π/6', 30, 18], [-30, '−π/6', -30, -30], [330, '11π/6', null, -24]],
  iv: [[-30, 30, 0, 0], [330, 360, 0, null]], kiv: [[-30, 30]] });

module.exports = {
  id: 'erettsegi_12_4_emelt_trig_egyenletek',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Trigonometrikus függvények és egyenletek – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szinten folytatjuk a trigonometrikus függvényeket és egyenleteket.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A zajszűrős fejhallgató nem elzárja a zajt, hanem egy második hangot játszik le hozzá. Hogyan lehet két hangból csend?',
      show: [{ t: 'emoji', e: '🎧', at: 0.1 }, { t: 'iras', text: 'hang + hang = csend ?', at: 0.7 }] },
    { say: 'Segítek: a tiszta hang egy szinuszhullám. Mit kell hozzáadni, hogy mindenhol nulla legyen? A videóban megkapod a választ.',
      show: [{ t: 'emoji', e: '〰️', at: 0.15 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.75 }] },
    { say: 'Ma ezekről lesz szó: a tangensfüggvény, a nyújtott és eltolt hullámok, az összetett egyenletek és az egyenlőtlenségek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'tg x és a tg x = a egyenlet', szo: 'tangensfüggvény' }, { html: 'a · sin (bx + c) + d', szo: 'nyújtott' },
        { html: 'Összetett egyenletek', szo: 'összetett' }, { html: 'Egyenlőtlenségek', szo: 'egyenlőtlenségek' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 12.4', title: 'Trigonometrikus függvények és egyenletek', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek emelt szinten?', steps: [
      { say: '2020 óta az emelt szintű feladatsorok több mint felében volt trigonometrikus egyenlet vagy függvény.', show: kiemelt('purple', '13 feladatsorból 7-ben', 'Leggyakrabban az első két feladat egyikében, 5–8 pontért.') },
      { say: 'Az egyenletet itt szinte mindig a valós számok halmazán kell megoldani. Kell a periódus, és radiánban kell válaszolni.', show: sor('blue', '1', 'megoldás a <b>valós számok</b> halmazán, radiánban, + 2kπ vagy + kπ') },
      { say: 'A tipikus egyenletben szinusz négyzet és koszinusz négyzet is van, vagy a szinusz belsejében 2x áll.', show: sor('purple', '2', `${N('sin')} x és ${N('cos')} x együtt,   vagy   sin (2x − ${tort('π', 3)})   alakú belső`) },
      { say: 'És jöhet modell is: hullámzó mennyiség, például a nappalok hossza, egyenlettel vagy egyenlőtlenséggel.', show: sor('green', '3', 'hullámzó modell (nappalok hossza), egyenlőtlenség') },
      { say: 'Az útmutatók szerint pontot veszítesz, ha fokban válaszolsz, vagy ha lehagyod a periódust. Erre ma végig figyelünk.', show: jegyzet('Fokban megadott vagy periódus nélküli megoldás: <b>pontlevonás</b>!') },
    ] },
    // 3
    { kicker: 'Ismétlés', title: 'Alapegyenletek a valós számok halmazán', steps: [
      { say: 'Nézzük a koszinusz x egyenlő egy ketted egyenletet! Az egységkörön függőleges egyenes, a grafikonon vízszintes.', show: [telj(A.abra('e', E3, 'egységkör és koszinuszgörbe')), cs('e', { mutat: ['f', 'a'] })] },
      { say: 'Az egyik megoldás pí per 3, a másik a tükörképe, mínusz pí per 3. A 0 és 2 pí közötti intervallumban ezt 5 pí per 3-nak írtuk, de ugyanaz a pont!', show: cs('e', { mutat: ['p1+g1', 'p2+g2', 'g3'] }) },
      { say: 'Ezért a koszinusznál röviden: plusz-mínusz alfa plusz 2k pí.', show: sor('blue', 'cos', `cos x = a   ⟺   x = ±α + 2kπ${KZ}         (|a| ≤ 1)`) },
      { say: 'A szinusznál két külön sorozat van: alfa plusz 2k pí, és pí mínusz alfa plusz 2k pí.', show: sor('purple', 'sin', `sin x = a   ⟺   x = α + 2kπ   vagy   x = π − α + 2kπ${KZ}`) },
    ] },
    // 4
    { kicker: 'A tangens', title: 'A tg x függvény', steps: [
      { say: 'A tangens a szinusz és a koszinusz hányadosa. Ahol a koszinusz 0, ott nincs értelmezve: pí per 2-nél, 3 pí per 2-nél és így tovább. Ezek függőleges aszimptoták.',
        show: [GR('t', TG, 'a tangensfüggvény ágai', 860), cs('t', { mutat: ['as'] }), sor('red', '1', 'x ≠ π/2 + kπ,   k ∈ ℤ')] },
      { say: 'Két aszimptota között a görbe mínusz végtelenből plusz végtelenbe megy. Az értékkészlet az összes valós szám, nincs maximuma és minimuma.', show: [cs('t', { mutat: ['f'] }), sor('blue', '2', 'ÉK: ℝ')] },
      { say: 'Zérushelyei ugyanott vannak, ahol a szinuszé: k pí.', show: [cs('t', { mutat: ['z'] }), sor('green', '3', 'zérushelyek: kπ')] },
      { say: 'A periódusa csak pí, fele akkora, mint a szinuszé.', show: sor('purple', '4', 'periódus: <b>π</b>   (180°)') },
      { say: 'Vigyázz: minden ágon szigorúan nő, de az egész értelmezési tartományon nem monoton! 45 foknál 1, 135 foknál mínusz 1.', show: telj(jegyzet('Ágánként szigorúan nő, de összességében <b>nem</b> monoton:   tg 45° = 1 &gt; tg 135° = −1')) },
    ] },
    // 5
    { kicker: 'A tangens', title: 'A tg x = a egyenlet', steps: [
      { say: 'Oldjuk meg: tangens x egyenlő mínusz gyök 3 per 3! Az egységkörhöz húzzunk érintőt az 1; 0 pontban. Ezen az érintőn mérjük a tangenst.',
        show: [GR('k', TGK, 'egységkör és az érintője', 620), cs('k', { mutat: ['e'] }), sor('blue', '1', 'tg x = −√3/3')] },
      { say: 'Lefelé mérünk gyök 3 per 3-at, és összekötjük a kör középpontjával. Az egyenes két átellenes pontban metszi a kört.', show: cs('k', { mutat: ['t', 's'] }) },
      { say: 'A mínusz pí per 6 és az 5 pí per 6. A kettő között éppen pí a különbség.', show: [cs('k', { mutat: ['p1', 'p2'] }), sor('purple', '2', '−π/6 + π = 5π/6')] },
      { say: 'Ezért egyetlen sorozat elég: mínusz pí per 6 plusz k pí.', show: valasz(`x = <b>−π/6 + kπ</b>${KZ}`) },
      { say: 'Általánosan: tangens x egyenlő a bármilyen valós a-ra megoldható, és a megoldás alfa plusz k pí.', show: telj(kiemelt('blue', '<span style="text-transform:none">tg x = a   (a ∈ ℝ)</span>', `x = α + kπ${KZ}      –  itt <b>kπ</b> van, nem 2kπ!`)) },
    ] },
    // 6
    { kicker: 'Transzformált hullám', title: 'Mit csinálnak a paraméterek?', steps: [
      { say: 'Építsük fel a 3 szinusz 2x plusz 1 függvényt! A szürke a szinusz x. A 2-es szorzó belül kétszer sűrűbbé teszi a hullámot, a periódus a felére, pí-re csökken.',
        show: [GR('r', TR, 'a sin x-ből lépésenként a 3 sin 2x + 1'), cs('r', { mutat: ['s', 's2'] }), sor('blue', 'b', `periódus: ${tort('2π', 2)} = π`)] },
      { say: 'A 3-as szorzó kívül háromszorosára nyújtja: ez az amplitúdó.', show: [cs('r', { mutat: ['s3'] }), sor('purple', 'a', 'amplitúdó: 3')] },
      { say: 'A plusz 1 a középvonalat emeli 1-re. Az értékek így mínusz 2 és 4 között vannak.', show: [cs('r', { mutat: ['k', 'f', 'e'] }), sor('green', 'd', 'középvonal: y = 1\nÉK = [1 − 3; 1 + 3] = [−2; 4]')] },
      { say: 'Általánosan: a periódus 2 pí osztva b abszolút értékével, az értékkészlet d mínusz a-tól d plusz a-ig, ahol a helyén az abszolút értéke áll.',
        show: telj(kiemelt('purple', '<span style="text-transform:none">a · sin (bx + c) + d</span>', `periódus: ${tort('2π', '|b|')}      (tg-nél ${tort('π', '|b|')})            ÉK = [d − |a|; d + |a|]`)) },
    ] },
    // 7
    { kicker: 'Transzformált hullám', title: 'Az eltolás csapdája', steps: [
      { say: 'Mennyivel van eltolva a szinusz 2x mínusz pí per 3 a szinusz 2x-hez képest? A legtöbben rávágják, hogy pí per 3-mal.', show: [GR('l', EL, 'a sin 2x és az eltolt hullám'), cs('l', { mutat: ['s'] }), sor('red', '?', 'sin (2x − π/3): eltolás π/3?')] },
      { say: 'Emeld ki a 2-est! A zárójelben x mínusz pí per 6 marad, tehát az eltolás csak pí per 6, jobbra.', show: [cs('l', { mutat: ['f', 'g'] }), lev('2x − π/3', '2 · x − 2 · π/6', '2 kiemelése'), lev('', '2 · (x − π/6)'), sor('green', '✓', 'eltolás: jobbra <b>π/6</b>-tal')] },
      { say: 'Ellenőrzés: x egyenlő pí per 6-nál a belső rész 0, tényleg itt indul a hullám.', show: telj(ELL('x = π/6:   2 · π/6 − π/3 = 0 ✓')) },
      { say: 'Jegyezd meg: előbb emeld ki b-t, csak utána olvasd le az eltolást!', show: telj(kiemelt('blue', 'Kiemelés után olvasd le', `sin (bx + c) = sin [ b · (x + ${tort('c', 'b')}) ]      eltolás: −${tort('c', 'b')}`)) },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hogyan lesz csend?', steps: [
      { say: 'És itt a videó eleji kérdés! A zaj legyen egy tiszta hang, a szinusz x. A fejhallgató mikrofonja ezt méri.', show: [GR('h', HUL, 'két szinuszhullám, amelyek kioltják egymást', 900), cs('h', { mutat: ['a'] }), sor('blue', '1', 'zaj: sin x')] },
      { say: 'Az elektronika ugyanezt a hullámot játssza le, fél periódussal eltolva. Ahol a zaj felfelé tér ki, ott az ellenhang lefelé.', show: [cs('h', { mutat: ['b'] }), sor('red', '2', 'ellenhang: sin (x + π)')] },
      { say: 'Fél kör elfordulás után az egységkörön éppen szemben vagyunk, ezért szinusz x plusz pí egyenlő mínusz szinusz x.', show: sor('purple', '3', 'sin (x + π) = −sin x') },
      { say: 'Az összegük minden pillanatban 0: ez a csend.', show: [cs('h', { mutat: ['o'] }), telj(valasz('sin x + sin (x + π) = <b>0</b>   minden x-re'))] },
      { say: 'A valódi zaj sok ilyen hullám keveréke, ezért a kioltás sosem tökéletes, de a mély, egyenletes zúgást jól elnyomja.', show: telj(sor('amber', '🎧', 'jól működik a mély, egyenletes zúgásra (repülő, busz)')) },
    ] },
    // 9
    { kicker: 'Gyakorlás', title: 'Most te jössz! – Hullámok és tangens', steps: [
      { say: 'Most te jössz! Az a) részben: mi a periódusa és az értékkészlete az 5 mínusz 3 koszinusz 4x függvénynek? A b) részben: oldd meg a valós számok halmazán a tangens 2x egyenlő 1 egyenletet! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  f(x) = 5 − 3 cos 4x:   periódus?   értékkészlet?\nb)  tg 2x = 1,   x ∈ ℝ' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Megoldás: hullám és tangens', steps: [
      { say: 'Az a) részben a periódus 2 pí per 4, vagyis pí per 2. A középvonal 5, az amplitúdó 3: az értékkészlet 2-től 8-ig tart.', show: sor('blue', 'a', 'periódus: 2π/4 = <b>π/2</b>      ÉK = [5 − 3; 5 + 3] = <b>[2; 8]</b>') },
      { say: 'A b) részben a tangens 1, ezért 2x egyenlő pí per 4 plusz k pí.', show: [lev('tg 2x', '1'), lev('2x', 'π/4 + kπ', ': 2   (a periódust is!)')] },
      { say: '2-vel osztunk, a periódust is: x egyenlő pí per 8 plusz k pí per 2.', show: valasz(`x = <b>π/8 + kπ/2</b>${KZ}`) },
      { say: 'Ha nálad pí per 8 plusz k pí van, a periódust elfelejtetted 2-vel osztani. Így a megoldások fele elveszik.', show: jegyzet('A periódust is oszd el: kπ/2, nem kπ!') },
    ] },
    // 11
    { kicker: 'Egyenletek', title: 'Összetett belső: sin (2x + π/6) = √3/2', steps: [
      { say: 'A szinusz belsejében most egy egész kifejezés áll. Kezeld egyetlen szögként! Szinusz valami egyenlő gyök 3 per 2: a valami pí per 3, vagy 2 pí per 3, plusz 2k pí.',
        show: [GR('q', ARG, 'a sin (2x + π/6) grafikonja és az y = √3/2 egyenes', 645), cs('q', { mutat: ['f', 'a'] }), lev('sin (2x + π/6)', '√3/2')] },
      { say: 'Az első esetben a belső szög pí per 3 plusz 2k pí. Kivonunk pí per 6-ot: 2x egyenlő pí per 6 plusz 2k pí. Osztunk 2-vel, a periódust is: x egyenlő pí per 12 plusz k pí.', show: [cs('q', { mutat: ['p'] }), lev('2x + π/6', 'π/3 + 2kπ', '− π/6', { uj: true }), lev('2x', 'π/6 + 2kπ', ': 2'), lev('x', 'π/12 + kπ', 'k ∈ ℤ')] },
      { say: 'A második esetben a belső szög 2 pí per 3 plusz 2k pí. Kivonunk pí per 6-ot, marad pí per 2. Osztunk 2-vel: x egyenlő pí per 4 plusz k pí.', show: [cs('q', { mutat: ['q'] }), lev('2x + π/6', '2π/3 + 2kπ', '− π/6', { uj: true }), lev('2x', 'π/2 + 2kπ', ': 2'), lev('x', 'π/4 + kπ', 'k ∈ ℤ')] },
      { say: 'A két sorozat együtt a megoldás. A grafikonon is látszik: egy 2 pí hosszú szakaszon négy metszéspont van.', show: telj(valasz(`x = <b>π/12 + kπ</b>   vagy   x = <b>π/4 + kπ</b>${KZ}`)) },
      { say: 'A sorrend fontos: először írd ki a periódust, és csak utána rendezz x-re!', show: telj(jegyzet('Előbb a + 2kπ, utána a kivonás és az osztás!')) },
    ] },
    // 12
    { kicker: 'Egyenletek', title: 'Másodfokúra visszavezethető egyenlet', steps: [
      { say: 'Oldjuk meg: 2 koszinusz négyzet x plusz 5 szinusz x mínusz 4 egyenlő 0! Kétféle szögfüggvény van benne, ez a baj.', show: lev('0', `2 ${N('cos')} x + 5 sin x − 4`, `${N('cos')} x = 1 − ${N('sin')} x`) },
      { say: 'A koszinusz négyzet helyére írj 1 mínusz szinusz négyzetet!', show: lev('0', NW(`2(1 − ${N('sin')} x) + 5 sin x − 4`)) },
      { say: 'Felbontjuk a zárójelet, és összevonunk. Aztán szorzunk mínusz 1-gyel, hogy a főegyüttható pozitív legyen: 2 szinusz négyzet x mínusz 5 szinusz x plusz 2 egyenlő 0.', show: [lev('0', `−2 ${N('sin')} x + 5 sin x − 2`, '· (−1)'), lev('0', `2 ${N('sin')} x − 5 sin x + 2`, 'megoldóképlet')] },
      { say: 'Ez szinusz x-re másodfokú. A megoldóképletből 5 plusz-mínusz gyök 25 mínusz 16, per 4, vagyis 5 plusz-mínusz 3, per 4.', show: lev('sin x', NW(`${tort('5 ± √(25 − 16)', 4)} = ${tort('5 ± 3', 4)}`)) },
      { say: 'Tehát szinusz x egyenlő 2, vagy egy ketted.', show: [lev('sin x', '2', '1. eset', { uj: true }), lev('sin x', '1/2', '2. eset')] },
    ] },
    // 13
    { kicker: 'Egyenletek', title: 'A két eset: van-e ilyen szinusz?', steps: [
      { say: 'A 2 nem lehet szinuszérték, mert a szinusz legfeljebb 1. Ez az ág kiesik. Az indoklást írd is le!', show: [GR('m', MF, 'a szinuszgörbe, az y = 2 és az y = 1/2 egyenes', 645), cs('m', { mutat: ['a'] }), lev('sin x', '2', 'nincs megoldás'), indok('mert −1 ≤ sin x ≤ 1')] },
      { say: 'Marad az egy ketted: pí per 6 vagy 5 pí per 6, plusz 2k pí.', show: [cs('m', { mutat: ['b', 'g'] }), lev('sin x', '1/2', null, { uj: true }), lev('x', 'π/6 + 2kπ', 'k ∈ ℤ'), lev('x', '5π/6 + 2kπ', 'k ∈ ℤ'), telj(valasz(`x = <b>π/6 + 2kπ</b>   vagy   x = <b>5π/6 + 2kπ</b>${KZ}`))] },
    ] },
    // 14
    { kicker: 'Egyenletek', title: 'Kiemelés: sin x · tg x = sin x', steps: [
      { say: 'Szinusz x-szer tangens x egyenlő szinusz x. A tangens miatt először kikötést írunk: x nem lehet pí per 2 plusz k pí.', show: [sor('blue', '❓', 'sin x · tg x = sin x'), sor('blue', '!', 'Kikötés:   cos x ≠ 0   ⟶   x ≠ π/2 + kπ')] },
      { say: 'Csábító lenne szinusz x-szel osztani. Ne tedd! Ha a szinusz x 0, az osztás nem végezhető el, és éppen azokat a megoldásokat veszted el.', show: sor('red', '✗', 'osztás sin x-szel   ⟶   tg x = 1   ⟶   elveszik a sin x = 0 eset!') },
      { say: 'Vonj ki inkább szinusz x-et mindkét oldalból, és emelj ki: szinusz x, szorozva tangens x mínusz 1, egyenlő 0.', show: [lev('sin x · tg x', 'sin x', '− sin x'), lev('sin x · tg x − sin x', '0', 'kiemelés'), lev('sin x · (tg x − 1)', '0')] },
    ] },
    // 15
    { kicker: 'Egyenletek', title: 'Kiemelés után: két eset', steps: [
      { say: 'Egy szorzat akkor 0, ha valamelyik tényezője 0. Az első tényező, a szinusz x 0, ha x egyenlő k pí.', show: [lev('sin x', '0', '1. eset'), lev('x', 'kπ', 'k ∈ ℤ')] },
      { say: 'A második tényező 0, ha tangens x egyenlő 1, vagyis x egyenlő pí per 4 plusz k pí.', show: [lev('tg x − 1', '0', '+ 1,   2. eset', { uj: true }), lev('tg x', '1'), lev('x', 'π/4 + kπ', 'k ∈ ℤ')] },
      { say: 'Egyik sem ütközik a kikötésbe, tehát mindkét sorozat jó.', show: valasz(`x = <b>kπ</b>   vagy   x = <b>π/4 + kπ</b>${KZ}`) },
      { say: 'Ellenőrzés: x egyenlő pí-nél mindkét oldal 0. Pí per 4-nél mindkét oldal gyök 2 per 2.', show: ELL('x = π:   0 = 0 ✓            x = π/4:   √2/2 · 1 = √2/2 ✓') },
    ] },
    // 16
    { kicker: 'Egyenletek', title: 'Amikor szabad osztani: homogén egyenlet', steps: [
      { say: 'Gyök 3-szor szinusz x plusz koszinusz x egyenlő 0. Itt minden tag elsőfokú a szögfüggvényekben. Itt osztunk koszinusz x-szel, de előbb megindokoljuk.', show: sor('blue', '❓', '√3 · sin x + cos x = 0') },
      { say: 'Ha koszinusz x 0 lenne, az egyenletből a szinusz x is 0 lenne. De a kettő négyzetösszege 1, egyszerre nem lehetnek 0-k. Tehát a koszinusz x nem 0, oszthatunk vele.', show: kiemelt('amber', 'Az indoklás is pontot ér', `cos x = 0 esetén sin x = 0 is teljesülne, de ${N('sin')} x + ${N('cos')} x = 1.   Ezért cos x ≠ 0.`) },
      { say: 'Osztás után: gyök 3 tangens x plusz 1 egyenlő 0. Kivonunk 1-et, és osztunk gyök 3-mal: tangens x egyenlő mínusz gyök 3 per 3.', show: [lev('√3 · sin x + cos x', '0', ': cos x'), lev('√3 · tg x + 1', '0', '− 1,   : √3'), lev('tg x', '−1/√3 = −√3/3')] },
      { say: 'Ezt már megoldottuk: mínusz pí per 6 plusz k pí.', show: valasz(`x = <b>−π/6 + kπ</b>${KZ}`) },
    ] },
    // 17
    { kicker: 'Egyenletek', title: 'Másodfokú homogén egyenlet', steps: [
      { say: 'Ugyanez működik, ha minden tag másodfokú. Például szinusz négyzet x, plusz 2 szinusz x koszinusz x, mínusz 3 koszinusz négyzet x egyenlő 0. A koszinusz most sem lehet 0, ezért koszinusz négyzettel osztunk.', show: [sor('amber', '!', 'cos x = 0 esetén sin x = 0 is kellene: lehetetlen   ⟶   cos x ≠ 0'), lev('0', NW(`${N('sin')} x + 2 sin x cos x − 3 ${N('cos')} x`)), indok(`: ${N('cos')} x   (nem nulla)`)] },
      { say: 'Tangens négyzet x plusz 2 tangens x mínusz 3 egyenlő 0. Ez tangens x-re másodfokú, jöhet a megoldóképlet: mínusz 2 plusz-mínusz 4, per 2.', show: [lev('0', `${N('tg')} x + 2 tg x − 3`, 'megoldóképlet'), lev('tg x', NW(`${tort('−2 ± √(4 + 12)', 2)} = ${tort('−2 ± 4', 2)}`))] },
      { say: 'Az egyik gyök 1: x egyenlő pí per 4 plusz k pí.', show: [lev('tg x', '1', '1. eset', { uj: true }), lev('x', 'π/4 + kπ', 'k ∈ ℤ')] },
      { say: 'A másik mínusz 3. Ez nem nevezetes, a számológép radiánban mínusz 1,249-et ad.', show: [lev('tg x', '−3', '2. eset', { uj: true }), lev('x', '−1,249 + kπ', 'k ∈ ℤ', { jel: '≈' })] },
    ] },
    // 18
    { kicker: 'Egyenlőtlenségek', title: 'sin x ≥ −√2/2', steps: [
      { say: 'Egyenlőtlenségnél először mindig az egyenletet oldd meg, aztán rajzolj! Szinusz x legyen legalább mínusz gyök 2 per 2.', show: [telj(A.abra('u', E14, 'egységkör és szinuszgörbe')), cs('u', { mutat: ['f', 'a'] })] },
      { say: 'A határszögek: mínusz pí per 4 és 5 pí per 4.', show: cs('u', { mutat: ['p1+g1', 'p2+g2', 'g3'] }) },
      { say: 'Az egyenes fölötti ív kell: mínusz pí per 4-től felfelé, át a kör tetején, 5 pí per 4-ig.', show: [cs('u', { mutat: ['iv', 'ivg'] }), sor('blue', '1', 'a jó ív:   −π/4-től 5π/4-ig (a határok is jók, mert ≥)')] },
      { say: 'Mindkét végponthoz hozzáírjuk a periódust.', show: valasz(`<b>−π/4 + 2kπ ≤ x ≤ 5π/4 + 2kπ</b>${KZ}`) },
    ] },
    // 19
    { kicker: 'Egyenlőtlenségek', title: 'cos x > √3/2: a kettévágott intervallum', steps: [
      { say: 'Most a koszinusz x legyen nagyobb gyök 3 per 2-nél. Az egységkörön a függőleges egyenestől jobbra lévő ív kell.', show: [telj(A.abra('v', E15, 'egységkör és koszinuszgörbe')), cs('v', { mutat: ['f', 'a', 'p1+g1', 'p2+g2'] })] },
      { say: 'Ez mínusz pí per 6-tól pí per 6-ig tart, a határok nem tartoznak bele. A valós számokon tehát így írjuk.', show: [cs('v', { mutat: ['iv', 'ivg'] }), valasz(`<b>−π/6 + 2kπ &lt; x &lt; π/6 + 2kπ</b>${KZ}`)] },
      { say: 'Ha viszont csak a 0-tól 2 pí-ig tartó intervallumon kérik, a jó ív kettészakad: egy darab az elején, egy a végén.', show: [cs('v', { mutat: ['g3'] }), sor('purple', '!', 'a [0; 2π] intervallumon:   [0; π/6[  ∪  ]11π/6; 2π]')] },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Most te jössz! – Egyenlet és egyenlőtlenség', steps: [
      { say: 'Most te jössz! Oldd meg a valós számok halmazán! Az a) rész: 2 szinusz négyzet x plusz 3 koszinusz x egyenlő 0. A b) rész: szinusz x kisebb, mint egy ketted. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `a)  2 ${N('sin')} x + 3 cos x = 0            b)  sin x &lt; 1/2` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'Megoldás: a) az egyenlet', steps: [
      { say: 'Az a) részben a szinusz négyzetet cseréljük 1 mínusz koszinusz négyzetre.', show: [lev('0', `2 ${N('sin')} x + 3 cos x`, `${N('sin')} x = 1 − ${N('cos')} x`), lev('0', `2(1 − ${N('cos')} x) + 3 cos x`)] },
      { say: 'Felbontjuk a zárójelet, és szorzunk mínusz 1-gyel: 2 koszinusz négyzet x mínusz 3 koszinusz x mínusz 2 egyenlő 0.', show: [lev('0', `−2 ${N('cos')} x + 3 cos x + 2`, '· (−1)'), lev('0', `2 ${N('cos')} x − 3 cos x − 2`, 'megoldóképlet')] },
      { say: 'A megoldóképlettel 3 plusz-mínusz 5, per 4. A gyökök 2 és mínusz egy ketted, a 2 kiesik.', show: [lev('cos x', NW(`${tort('3 ± √(9 + 16)', 4)} = ${tort('3 ± 5', 4)}`)), lev('cos x', '2', 'nincs megoldás', { uj: true }), lev('cos x', '−1/2')] },
      { say: 'A koszinusz mínusz egy ketted: plusz-mínusz 2 pí per 3 plusz 2k pí.', show: valasz(`x = <b>±2π/3 + 2kπ</b>${KZ}`) },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'Megoldás: b) az egyenlőtlenség', steps: [
      { say: 'A b) részben először az egyenletet oldjuk meg: szinusz x egyenlő egy ketted. A határszögek pí per 6 és 5 pí per 6.', show: [lev('sin x', '1/2', 'határszögek'), lev('x<sub>1</sub>', 'π/6'), lev('x<sub>2</sub>', '5π/6')] },
      { say: 'Az egyenes alatti ív kell. Ez 5 pí per 6-tól a kör alján át megy, a jobb vége pí per 6 plusz 2 pí, vagyis 13 pí per 6.', show: valasz(`<b>5π/6 + 2kπ &lt; x &lt; 13π/6 + 2kπ</b>${KZ}`) },
      { say: 'Ha a b) részben az 5 pí per 6-tól pí per 6-ig írtad, a bal vég nagyobb a jobbnál. Adj hozzá 2 pí-t!', show: jegyzet('5π/6 &lt; x &lt; π/6 üres! A jobb végpont π/6 + 2π = 13π/6.') },
    ] },
    // 23
    { kicker: 'Összefoglalás', title: 'Tipikus hibák és összefoglalás', steps: [
      { say: 'Három hibát kerülj el! Az első: szögfüggvénnyel osztasz, és gyököt vesztesz. Emelj ki, vagy indokold meg, hogy nem 0!', show: sor('red', '1', 'osztás sin x-szel vagy cos x-szel indoklás nélkül   ⟶   <b>gyökvesztés</b>') },
      { say: 'A második: az osztásnál a periódust elfelejted. A harmadik: szinusz x egyenlő 2-vel számolsz tovább.', show: sor('red', '2', '2x = α + 2kπ   ⟶   x = α/2 + <b>kπ</b>            sin x = 2: nincs megoldás') },
      { say: 'És amit vigyél magaddal: a szinusz és a koszinusz periódusa 2 pí, a tangensé pí.', show: sor('blue', '✓', 'sin, cos:   + 2kπ            tg:   + kπ            sin (bx):   periódus 2π/|b|') },
      { say: 'Négyzetes egyenletnél írd át egyféle szögfüggvényre. Ha minden tag azonos fokú, térj át tangensre!', show: sor('purple', '✓', `${N('sin')} x + ${N('cos')} x = 1   ⟶   egyféle szögfüggvény,   vagy osztás ⟶ tg x`) },
      { say: 'Egyenlőtlenségnél: határszögek, rajz, a jó ív, végül a periódus mindkét végén.', show: sor('green', '✓', 'egyenlőtlenség:   határszögek  →  rajz  →  jó ív  →  + 2kπ mindkét végén') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokat oldunk meg. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
