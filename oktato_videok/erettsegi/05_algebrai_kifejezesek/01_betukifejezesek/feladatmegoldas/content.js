// Érettségi · 5. Algebrai kifejezések · 5.1 Műveletek betűkifejezésekkel · FELADATMEGOLDÁS (középszint)
// Középszinten 2020–2026 között nem volt önálló érettségi feladat ehhez az altémához, ezért ezek saját, érettségi szintű
// GYAKORLÓ feladatok (forrás és pontszám nélkül), az I. rész 2–3 pontos és a II. rész rövidebb részeinek stílusában.
// Minden eredmény node-dal ellenőrizve (az azonosságok véletlen számokkal behelyettesítve).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 11.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;   // hatvány a szövegben
const SZ = { kek: '#2b5ce6', zold: '#0f9d63', lila: '#7c4dff', narancs: '#c77700', piros: '#d6334a' };
const K = (t, c) => `<b style="color:${SZ[c]}">${t}</b>`;
const GY = 'Gyakorló feladat';
// kártya + megállás (a kártya végig látszik)
const KARTYA = (say, n, szint, html) => ({ say, show: telj(feladat(n, szint, GY, null, html)) });
const ALLJ = (say) => ({ ...SZUNET(say), show: telj({ ...SZUNET().show, eltunik: true }) });

// kitevő az svg-ben: a betű után, kicsit feljebb
const F = (k, m) => `<tspan dx="3" dy="${-m * 0.2}" font-size="${Math.round(m * 0.62)}">${k}</tspan>`;
// Téglalap-modell (ugyanaz, mint a tananyagvideóban): kulcsok f0 … (felső oldal), b0 … (bal oldal), c00, c01 … (cellák, rejtve)
const tegla = (fent, bal, cellak, o = {}) => {
  const cw = o.cw || fent.map(() => 230), ch = o.ch || 124, x0 = 160, y0 = 96, m = o.m || 54;
  const xs = [x0]; cw.forEach((w) => xs.push(xs[xs.length - 1] + w));
  const W = xs[xs.length - 1], Hh = y0 + ch * bal.length;
  let s = '';
  fent.forEach((t, j) => { s += A.resz('f' + j, A.tx((xs[j] + xs[j + 1]) / 2, 50, t, m, { c: SZ.kek })); });
  bal.forEach((t, i) => { s += A.resz('b' + i, A.tx(x0 - 74, y0 + ch * i + ch / 2, t, m, { c: SZ.lila })); });
  cellak.forEach((r, i) => r.forEach((t, j) => {
    s += A.resz(`c${i}${j}`, `<rect data-sz="" x="${xs[j] + 7}" y="${y0 + ch * i + 7}" width="${cw[j] - 14}" height="${ch - 14}" rx="12" fill="#fff"/>`
      + A.tx((xs[j] + xs[j + 1]) / 2, y0 + ch * i + ch / 2, t, m), true);
  }));
  s += `<rect x="${x0}" y="${y0}" width="${W - x0}" height="${Hh - y0}" fill="none" stroke="${A.VON}" stroke-width="5"/>`;
  xs.slice(1, -1).forEach((x) => { s += `<line x1="${x}" x2="${x}" y1="${y0}" y2="${Hh}" stroke="${A.VON}" stroke-width="4"/>`; });
  for (let i = 1; i < bal.length; i++) s += `<line x1="${x0}" x2="${W}" y1="${y0 + ch * i}" y2="${y0 + ch * i}" stroke="${A.VON}" stroke-width="4"/>`;
  return A.svg(W + 20, Hh + 14, s, o.sz);
};
const M = 48;
const SZORZAT = tegla(['x' + F(2, M), '+3x', '−2'], ['2x', '−1'],
  [['2x' + F(3, M), '6x' + F(2, M), '−4x'], ['−x' + F(2, M), '−3x', '+2']], { cw: [170, 160, 140], ch: 110, m: M });

// Téglalap a 6. feladathoz: x és x + 3 oldalú; kulcs: w = a kiszámolt oldalak (rejtve)
const TEGLALAP = A.svg(620, 420,
  `<rect x="130" y="40" width="400" height="250" rx="6" fill="#eef3ff" stroke="${A.VON}" stroke-width="6"/>`
  + A.tx(330, 335, 'x + 3', 52, { c: SZ.kek }) + A.tx(70, 140, 'x', 52, { c: SZ.lila }) + A.tx(330, 165, 'K = 26', 56)
  + A.resz('w', A.tx(330, 392, '= 8', 48, { c: SZ.zold }) + A.tx(70, 205, '= 5', 48, { c: SZ.zold }), true), 520);

module.exports = {
  id: 'erettsegi_5_1_betukifejezesek_feladatmegoldas',
  course: 'Érettségi · 5. Algebrai kifejezések',
  lesson: 'Betűkifejezések – gyakorló feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban átnéztük a műveleteket betűkifejezésekkel. Most feladatokon gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Az érettségin ez minden feladat része, ezért most érettségi szintű gyakorló feladatokkal készülünk.',
      show: [{ t: 'emoji', e: '🧰', at: 0.1 }, { t: 'iras', text: 'minden feladat része', at: 0.45 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg a feladatot egy papíron!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz helyettesítési érték, zárójelfelbontás, polinomszorzás, képletátrendezés és egy szöveges feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Helyettesítés', szo: 'helyettesítési' }, { html: 'Zárójel, szorzás', szo: 'zárójelfelbontás' },
        { html: 'Képletátrendezés', szo: 'képletátrendezés' }, { html: 'Szöveges feladat', szo: 'szöveges' }] } },
    { say: 'Kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.4 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 5. Algebrai kifejezések · 5.1', title: 'Betűkifejezések – gyakorló feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Helyettesítési érték', steps: [
      KARTYA('Első feladat, könnyű bemelegítés. Mennyi a 2 x négyzet mínusz 3x plusz 1 értéke, ha x egyenlő mínusz 2?', 1, 1,
        `Számítsd ki a  2${H('x', 2)} − 3x + 1  kifejezés helyettesítési értékét, ha  x = −2!`),
      ALLJ(),
      { say: 'A mínusz 2-t zárójelben írjuk be mindenhová, ahol x áll. Mínusz 2 a négyzeten az 4, kétszer 4 az 8. Mínusz 3-szor mínusz 2, az plusz 6. És még plusz 1.', show: sor('blue', '1', `2 · ${H('(−2)', 2)} − 3 · (−2) + 1 = 8 + 6 + 1`) },
      { say: 'Összesen 15.', show: valasz('15') },
      { say: 'A tipikus hiba: a mínusz 3-szor mínusz 2-ből mínusz 6 lesz, és 3 jön ki. Mínuszszor mínusz az plusz!', show: jegyzet('Tipikus hiba: −3 · (−2) = −6 ⟶ 3 jön ki. Pedig −3 · (−2) = +6!') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Zárójelfelbontás és összevonás', steps: [
      KARTYA('Második feladat. Írd fel egyszerűbb alakban: 3-szor 2a mínusz b, mínusz 2-szer a mínusz 4b!', 2, 1,
        'Írd fel egyszerűbb alakban:   3(2a − b) − 2(a − 4b)'),
      ALLJ(),
      { say: 'Az első zárójel: 6a mínusz 3b. A második előtt mínusz 2 áll, ez minden tag előjelét megfordítja: mínusz 2a plusz 8b. Most vonjuk össze az egynemű tagokat! 6a mínusz 2a az 4a. Mínusz 3b plusz 8b az 5b.', show: sor('blue', '1', `${K('6a', 'kek')} ${K('− 3b', 'narancs')} ${K('− 2a', 'kek')} ${K('+ 8b', 'narancs')} = ${K('4a', 'kek')} ${K('+ 5b', 'narancs')}`) },
      { say: 'Az eredmény 4a plusz 5b.', show: valasz('4a + 5b') },
      { say: 'Próba: legyen a egyenlő 1 és b egyenlő 1. A régi alak: 3 meg 6, az 9. Az új alak: 4 meg 5, az is 9. Stimmel!', show: sor('green', '✓', 'Próba: a = 1, b = 1 → régi alak: 3 · 1 − 2 · (−3) = 9, új alak: 4 + 5 = 9 ✓') },
      { say: 'A tipikus hiba: mínusz 2-szer mínusz 4b-ből mínusz 8b lesz. Így 4a mínusz 11b jönne ki.', show: jegyzet('Tipikus hiba: −2 · (−4b) = −8b ⟶ 4a − 11b. Helyesen: +8b.') },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Kéttag szorzása háromtaggal', steps: [
      KARTYA('Harmadik feladat. Végezd el a szorzást, és vond össze: 2x mínusz 1, szorozva x négyzet plusz 3x mínusz 2.', 3, 2,
        `Végezd el a szorzást, és írd fel összevont alakban:\n(2x − 1)(${H('x', 2)} + 3x − 2)`),
      ALLJ(),
      { say: 'Két tag szorozva három taggal: 2-szer 3, vagyis 6 szorzat lesz. Téglalappal nem marad ki egy sem!',
        show: [{ ...A.abra('t', SZORZAT, 'téglalap: felül x², +3x, −2, balra 2x és −1'), bal: true, w: 640 }, sor('purple', '💡', '2 · 3 = <b>6</b> szorzat')] },
      { say: 'Az első sor a 2x-szel: 2x a köbön, 6 x négyzet, mínusz 4x.', show: cs('t', { mutat: ['c00', 'c01', 'c02'] }) },
      { say: 'A második sor a mínusz eggyel: mínusz x négyzet, mínusz 3x, plusz 2.', show: cs('t', { mutat: ['c10', 'c11', 'c12'] }) },
      { say: 'Az egynemű tagok: 6 x négyzet és mínusz x négyzet, az 5 x négyzet. Mínusz 4x és mínusz 3x, az mínusz 7x.',
        show: [cs('t', { szin: [['c01+c10', 'zold'], ['c02+c11', 'sarga']] }), valasz(`2${H('x', 3)} + 5${H('x', 2)} − 7x + 2`)] },
      { say: 'Próba x egyenlő 1-gyel: a régi alak 1-szer 2, az 2. Az új: 2 meg 5 mínusz 7 meg 2, az is 2.', show: sor('green', '✓', 'Próba: x = 1 → régi alak: 1 · 2 = 2, új alak: 2 + 5 − 7 + 2 = 2 ✓') },
      { say: 'A tipikus hiba: a mínusz egyszer mínusz 2 kimarad, vagy mínusz 2 lesz belőle. Számold meg: hat cella, hat szorzat!', show: jegyzet('Tipikus hiba: (−1) · (−2) kimarad, vagy −2 lesz. Helyesen: +2.') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Képletátrendezés: trapéz és henger', steps: [
      KARTYA('Negyedik feladat, két képlet. Fejezd ki a trapéz területképletéből a c-t, és a henger térfogatképletéből az r-t!', 4, 2,
        `a)   T = ${tort('(a + c) · m', '2')}   ⟶   c = ?\nb)   V = ${H('r', 2)}πm   ⟶   r = ?   (r > 0)`),
      ALLJ(),
      { say: 'Az a) részben kívülről befelé haladunk. Először mindkét oldalt szorozzuk 2-vel, így eltűnik a tört. Utána osztunk m-mel.', show: [lev('T', tort('(a + c) · m', '2'), '· 2'), lev('2T', '(a + c) · m', ': m')] },
      { say: '2T per m egyenlő a plusz c. Végül levonjuk az a-t: c egyenlő 2T per m mínusz a.', show: [lev(tort('2T', 'm'), 'a + c', '− a'), lev(`${tort('2T', 'm')} − a`, '<b>c</b>')] },
      { say: 'A tipikus hiba az a) részben: 2T per m mínusz a helyett 2T mínusz a per m. Az osztás az egész 2T-re vonatkozik, a levonás csak utána jön.', show: jegyzet('Tipikus hiba: c = 2T − a/m. A sorrend: előbb oszd el az egészet m-mel, csak utána vond le az a-t!') },
    ] },
    // 6
    { kicker: '4. feladat', title: 'A henger sugara', steps: [
      { say: 'A b) részben a henger térfogatából kell az r. Az r négyzet pí m-mel van szorozva. Osztunk pí m-mel: V per pí m egyenlő r négyzet.', show: [lev('V', `${H('r', 2)}πm`, ': (πm)'), lev(tort('V', 'πm'), H('r', 2), '√   (r > 0)')] },
      { say: 'Mivel r pozitív, gyököt vonunk: r egyenlő gyök alatt V per pí m.', show: valasz(`r = √<span style="text-decoration:overline">${tort('V', 'πm')}</span>`) },
      { say: 'Próba: legyen r egyenlő 2, m egyenlő 5. Ekkor V egyenlő 20 pí. A képlet: 20 pí per 5 pí, az 4, a gyöke 2. Visszakaptuk az r-t!', show: sor('green', '✓', 'Próba: r = 2, m = 5 → V = 20π;   r = √(20π : 5π) = √4 = 2 ✓') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Párhuzamos kapcsolás', steps: [
      KARTYA('Ötödik feladat, a fizikából. Két párhuzamosan kapcsolt ellenállás eredője: egy per R egyenlő egy per R1 plusz egy per R2. Fejezd ki az R2-t!', 5, 3,
        `Párhuzamos kapcsolásnál:   ${tort('1', 'R')} = ${tort('1', 'R<sub>1</sub>')} + ${tort('1', 'R<sub>2</sub>')}      Fejezd ki R<sub>2</sub>-t!   (R<sub>1</sub> > R > 0)`),
      ALLJ(),
      { say: 'Előbb az egy per R2 maradjon egyedül, a reciprokot csak a végén vesszük. Mindkét oldalból kivonjuk az egy per R1-et.', show: [lev(tort('1', 'R'), `${tort('1', 'R<sub>1</sub>')} + ${tort('1', 'R<sub>2</sub>')}`, `− ${tort('1', 'R<sub>1</sub>')}`), lev(`${tort('1', 'R')} − ${tort('1', 'R<sub>1</sub>')}`, tort('1', 'R<sub>2</sub>'), 'közös nevező')] },
      { say: 'A bal oldalt közös nevezőre hozzuk: R1 mínusz R, per R-szer R1.', show: lev(tort('R<sub>1</sub> − R', 'R · R<sub>1</sub>'), tort('1', 'R<sub>2</sub>'), 'reciprok') },
      { say: 'Most mindkét oldalon egyetlen tört áll, vehetjük a reciprokot. R2 egyenlő R-szer R1, per R1 mínusz R.', show: valasz(`R<sub>2</sub> = ${tort('R · R<sub>1</sub>', 'R<sub>1</sub> − R')}`) },
      { say: 'Próba: R1 egyenlő 6, R2 egyenlő 3. Ekkor egy per R az egyhatod plusz egyharmad, az egyketted, tehát R egyenlő 2. A képletünk: 12 per 4, az 3. Visszakaptuk!', show: sor('green', '✓', 'Próba: R₁ = 6, R₂ = 3 → R = 2;   R₂ = 2 · 6 : (6 − 2) = 3 ✓') },
      { say: 'A tipikus hiba: tagonként veszik a reciprokot, és R egyenlő R1 plusz R2 jön ki. Ez tilos!', show: jegyzet('Tilos tagonként reciprokot venni: R ≠ R₁ + R₂!') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Szöveges feladat: téglalap', steps: [
      KARTYA('Hatodik feladat. Egy téglalap egyik oldala x centiméter, a másik 3 centiméterrel hosszabb. A kerülete 26 centiméter. Mekkorák az oldalai, és mekkora a területe?', 6, 2,
        'Egy téglalap egyik oldala x cm, a másik 3 cm-rel hosszabb.\nA kerülete 26 cm. Mekkorák az oldalai, és mekkora a területe?'),
      ALLJ(),
      { say: 'Rajzoljuk le! Az egyik oldal x, a másik x plusz 3. A kerület kétszer az oldalak összege: 2-szer, zárójelben x plusz x plusz 3, és ennek kell 26-nak lennie. Felbontjuk a zárójelet: 4x plusz 6 egyenlő 26.', show: [{ ...A.abra('r', TEGLALAP, 'téglalap: oldalai x és x + 3, kerülete 26'), bal: true, w: 520 }, lev('2(x + x + 3)', '26', 'zárójelbontás'), lev('4x + 6', '26', '− 6')] },
      { say: 'Kivonunk 6-ot: 4x egyenlő 20. Osztunk 4-gyel: x egyenlő 5. A másik oldal 5 meg 3, vagyis 8 centiméter.', show: [lev('4x', '20', ': 4'), lev('x', '5'), sor('green', '•', 'a másik oldal:   x + 3 = 8'), cs('r', { mutat: ['w'] })] },
      { say: 'A terület 5-ször 8, az 40 négyzetcentiméter. Ellenőrzés: 2-szer 13 az 26. Stimmel!', show: valasz('5 cm és 8 cm,   T = <b>40 cm²</b>') },
      { say: 'Figyelj: a kérdés az oldalakra és a területre vonatkozott, nem az x-re! Mindig arra válaszolj, amit kérdeztek.', show: jegyzet('Az x = 5 még nem a válasz: a kérdés az oldalak és a terület!') },
    ] },
    // 9
    { kicker: '7. feladat', title: 'Betűs egyenlet: x kifejezése', steps: [
      KARTYA('Hetedik feladat, a legnehezebb. Fejezd ki az x-et: a-szor x plusz b egyenlő c-szer x plusz d. Milyen feltétel kell?', 7, 3,
        'Fejezd ki x-et az alábbi egyenletből!   ax + b = cx + d\nMilyen feltétel mellett teheted meg?'),
      ALLJ(),
      { say: 'Az x két helyen szerepel. Gyűjtsük az x-es tagokat bal oldalra, a többit jobbra! Kivonunk mindkét oldalból c x-et, aztán b-t.', show: [lev('ax + b', 'cx + d', '− cx'), lev('ax − cx + b', 'd', '− b'), lev('ax − cx', 'd − b', 'kiemelés')] },
      { say: 'A bal oldalon kiemeljük az x-et: x-szer, zárójelben a mínusz c, egyenlő d mínusz b.', show: lev(`${K('x', 'lila')}(a − c)`, 'd − b', ': (a − c)') },
      { say: 'Osztunk a mínusz c-vel. De csak akkor szabad, ha a mínusz c nem nulla, vagyis a nem egyenlő c-vel!', show: valasz(`x = ${tort('d − b', 'a − c')},   ha a ≠ c`) },
      { say: 'Próba: 2x plusz 7 egyenlő 5x mínusz 2. A képlet szerint mínusz 9 per mínusz 3, az 3. Behelyettesítve: 13 és 13.', show: sor('green', '✓', 'Próba: 2x + 7 = 5x − 2 → x = (−2 − 7) : (2 − 5) = 3;   2 · 3 + 7 = 13,   5 · 3 − 2 = 13 ✓') },
      { say: 'És ha a egyenlő c? Akkor nincs mit kiemelni: az egyenletnek vagy nincs megoldása, vagy minden szám megoldás. Ezt a feltételt sose felejtsd el leírni!', show: jegyzet('A feltétel (a ≠ c) a megoldás része: nélküle pontot veszítesz.') },
    ] },
    // 10
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit gyakoroltunk! Negatív számot zárójelben helyettesíts.', show: sor('blue', '1', `helyettesítés zárójellel:   ${H('(−2)', 2)} = 4`) },
      { say: 'A mínuszos zárójel minden tag előjelét megfordítja.', show: sor('red', '2', '−2(a − 4b) = −2a <b>+</b> 8b') },
      { say: 'Szorzásnál számold meg a tagokat: két tag szorozva három taggal, az hat szorzat.', show: sor('green', '3', 'kéttag · háromtag = 6 szorzat') },
      { say: 'Átrendezésnél kívülről befelé haladj, és ha a keresett betű kétszer szerepel, emeld ki. Ha osztasz, írd le, mi nem lehet nulla!', show: sor('purple', '4', 'átrendezés: kívülről befelé, kiemelés, kikötés') },
      { say: 'És a végén mindig próba egy egyszerű számmal!', show: eredmeny('Próba behelyettesítéssel: mindig! ✓') },
    ] },
    // 11
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Jöjjön a házi kihívás! A Fahrenheit-fokot így számoljuk Celsiusból: F egyenlő 1,8-szor C plusz 32. Fejezd ki a C-t! És melyik az a hőmérséklet, amely Celsiusban és Fahrenheitben ugyanannyi?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: 'F = 1,8 · C + 32\na)   Fejezd ki C-t!\nb)   Melyik hőmérséklet ugyanannyi °C-ban és °F-ben?' } },
      { say: 'Segítség a b) részhez: ha a kettő egyenlő, írj F helyére is C-t, és oldd meg az egyenletet!', show: jegyzet('b) segítség: C = 1,8 · C + 32  ⟶  C = ?') },
      { say: 'Ha megvan, ellenőrizd próbával: a kapott számot írd be mindkét skálába! Ügyes voltál, szia!', show: eredmeny('Megvannak a betűkifejezések! 💪') },
    ] },
  ],
};
