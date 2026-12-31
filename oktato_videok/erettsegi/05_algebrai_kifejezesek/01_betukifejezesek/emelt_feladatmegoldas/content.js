// Érettségi · 5. Algebrai kifejezések · 5.1 Műveletek betűkifejezésekkel · EMELT SZINTŰ FELADATMEGOLDÁS
// Egy hivatalos (OH) emelt szintű feladat: 2021. május, 8. a) (3 pont; a szöveg a feladatlapról, a pontozás a javítási útmutatóból),
// és saját, emelt szintű GYAKORLÓ feladatok (forrás és pontszám nélkül). Minden eredmény node-dal ellenőrizve
// (az azonosságok véletlen számokkal behelyettesítve). Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 10.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const SZ = { kek: '#2b5ce6', zold: '#0f9d63', lila: '#7c4dff', narancs: '#c77700', piros: '#d6334a' };
const K = (t, c) => `<b style="color:${SZ[c]}">${t}</b>`;
// kifejezés soronkénti átalakítása: rögzített szélességű jobb oldal, hogy a sorok egymás alatt maradjanak; az első sor elé { jel: ' ' } kell
const KI = (j, muv, o) => lev('', `<span style="display:inline-block;min-width:860px;white-space:nowrap">${j}</span>`, muv, o);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, html) => ({ say, show: telj(feladat(n, szint, GY, null, html)) });
const ALLJ = (say) => ({ ...SZUNET(say), show: telj({ ...SZUNET().show, eltunik: true }) });

// kitevő az svg-ben: a betű után, kicsit feljebb
const F = (k, m) => `<tspan dx="3" dy="${-m * 0.2}" font-size="${Math.round(m * 0.62)}">${k}</tspan>`;
// Téglalap-modell (mint a tananyagvideókban): kulcsok f0 … (felső oldal), b0 … (bal oldal), c00, c01 … (cellák, rejtve)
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
const M = 46;
const POLI = tegla(['ax' + F(2, M), '+bx', '+c'], ['x', '−2'], [['ax' + F(3, M), 'bx' + F(2, M), 'cx'], ['−2ax' + F(2, M), '−2bx', '−2c']], { cw: [180, 170, 140], ch: 106, m: M });

module.exports = {
  id: 'erettsegi_5_1_emelt_betukifejezesek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 5. Algebrai kifejezések',
  lesson: 'Betűkifejezések – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Ez a betűkifejezések emelt szintű feladatmegoldó videója. Egy igazi érettségi feladat és öt gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Szorozz össze négy egymást követő egész számot, és adj hozzá 1-et. 1-szer 2-szer 3-szor 4 plusz 1 az 25. 2-szer 3-szor 4-szer 5 plusz 1 az 121.',
      show: [{ t: 'iras', text: '1 · 2 · 3 · 4 + 1 = 25', at: 0.3 }, { t: 'iras', text: '2 · 3 · 4 · 5 + 1 = 121', at: 0.7 }] },
    { say: 'Mindkettő négyzetszám! Mindig így van? A hatodik feladatban bebizonyítjuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Lesz összevonás, egy sorsjegyes érettségi feladat, ismeretlen együtthatók, bizonyítás és egy képlet, amelyben a keresett betű kétszer szerepel.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Sorsjegyek (érettségi)', szo: 'sorsjegyes' }, { html: 'Ismeretlen együtthatók', szo: 'együtthatók' },
        { html: 'Bizonyítás', szo: 'bizonyítás' }, { html: 'Képlet', szo: 'képlet' }] } },
    { say: 'Ha megjelenik a szünet jel, állítsd meg a videót, és próbáld meg egyedül! Kezdjük!', show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.75 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 5.1', title: 'Betűkifejezések – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Bemelegítés: szorzás és összevonás', steps: [
      KARTYA('Első feladat, bemelegítés. Írd fel a lehető legegyszerűbb alakban: 2a mínusz 3b, szorozva a plusz 2b, mínusz 2-szer a mínusz b, szorozva a plusz b.', 1, 1,
        'Írd fel a lehető legegyszerűbb alakban:\n(2a − 3b)(a + 2b) − 2(a − b)(a + b)'),
      ALLJ(),
      { say: 'Az első szorzat: 2a négyzet plusz 4ab mínusz 3ab mínusz 6b négyzet. A második szorzat a négyzet mínusz b négyzet, ezt zárójelben hagyom a mínusz 2 után.', show: [KI('(2a − 3b)(a + 2b) − 2(a − b)(a + b)', 'szorzás', { jel: ' ' }), KI(`2${H('a', 2)} + 4ab − 3ab − 6${H('b', 2)} − 2(${H('a', 2)} − ${H('b', 2)})`, 'zárójelbontás')] },
      { say: 'A 4ab mínusz 3ab az ab. Csak most bontom fel a zárójelet a mínusz 2-vel: mínusz 2a négyzet plusz 2b négyzet.', show: KI(`2${H('a', 2)} + ab − 6${H('b', 2)} ${K(`− 2${H('a', 2)} + 2${H('b', 2)}`, 'piros')}`, 'összevonás') },
      { say: 'Összevonva az a négyzetek kiesnek. Marad ab mínusz 4b négyzet.', show: valasz(`ab − 4${H('b', 2)}`) },
      { say: 'Próba a egyenlő 1, b egyenlő 1 mellett: a régi alak mínusz 1-szer 3, mínusz 0, az mínusz 3. Az új: 1 mínusz 4, az is mínusz 3.', show: sor('green', '✓', 'Próba: a = 1, b = 1 → régi alak: (−1) · 3 − 2 · 0 = −3, új alak: 1 − 4 = −3 ✓') },
      { say: 'A tipikus hiba: a mínusz 2-t csak az első tagra viszik rá, és mínusz 2b négyzet lesz plusz helyett.', show: jegyzet(`Tipikus hiba: −2(${H('a', 2)} − ${H('b', 2)}) = −2${H('a', 2)} − 2${H('b', 2)}. Helyesen: + 2${H('b', 2)}.`) },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Érettségi feladat: sorsjegyek', steps: [
      { say: 'Második feladat, egy igazi emelt szintű érettségi feladat első része. Egy sorsjegyből havonta 5000 darabot adnak el, darabja 500 forint. Ha az ár n-szer 10 forinttal csökken, havonta 10 n négyzettel több sorsjegy fogy. Mennyi a havi bevétel, ha az árat 300 forintra csökkentik?',
        show: telj(feladat(2, 1, '2021. május · 8. a)', 3, 'Egy sorsjegyből jelenleg havonta átlagosan 5000 darabot értékesítenek. Egy darab sorsjegy ára 500 Ft, de a forgalmazó cég ezt csökkenteni szeretné. A sorsjegy ára 10 Ft-os lépésekben csökkenthető. Azt feltételezik, hogy ha az ár n-szer 10 Ft-tal alacsonyabb lesz, akkor havonta 10n<sup>2</sup>-tel több sorsjegyet tudnak eladni (n ∈ N<sup>+</sup>). Tekintsük ezt a feltételezést helytállónak.\na) Határozza meg a sorsjegyek eladásából származó havi bevételt, ha a sorsjegy árát 300 Ft-ra csökkentik!')) },
      ALLJ(),
    ] },
    // 4
    { kicker: '2. feladat', title: 'Sorsjegyek: a megoldás', steps: [
      { say: 'Először írjuk fel betűkkel! n lépés után az ár 500 mínusz 10n forint, az eladott darabszám 5000 plusz 10 n négyzet.', show: sor('purple', '💡', `ár: ${K('500 − 10n', 'kek')} Ft,      darabszám: ${K(`5000 + 10${H('n', 2)}`, 'zold')}`) },
      { say: 'Az új ár 300 forint: 500 mínusz 10n egyenlő 300. Mindkét oldalból kivonunk 500-at: mínusz 10n egyenlő mínusz 200. Osztunk mínusz 10-zel: n egyenlő 20.', show: [lev('500 − 10n', '300', '− 500'), lev('−10n', '−200', ': (−10)'), lev('n', '20')] },
      { say: 'Az eladott darabszám: 10-szer 20 a négyzeten, az 4000-rel több, vagyis 9000 darab.', show: sor('green', '•', `5000 + 10 · ${H(20, 2)} = 5000 + 4000 = 9000 db`) },
      { say: 'A bevétel ár szorozva darabszám: 9000-szer 300, az 2 millió 700 ezer forint.', show: valasz('9000 · 300 = <b>2 700 000 Ft</b>') },
      { say: 'A pontozás: az n egyenlő 20 1 pont, a 9000 darab 1 pont, a bevétel 1 pont.', show: pontok('n = 20: 1 pont · 9000 db: 1 pont · 2 700 000 Ft: 1 pont') },
      { say: 'A bevétel általában ár szorozva darabszám: 500 mínusz 10n, szorozva 5000 plusz 10 n négyzet. A b) rész ennek a maximumát keresi, az a függvényes témakörben jön. A tipikus hiba itt: n egyenlő 200-zal számolnak, pedig n a tízforintos lépések száma.',
        show: jegyzet(`Bevétel: (500 − 10n)(5000 + 10${H('n', 2)}). Tipikus hiba: n = 200 – pedig n a 10 Ft-os lépések száma!`) },
    ] },
    // 5
    { kicker: '3. feladat', title: 'Ismeretlen együtthatók', steps: [
      KARTYA('Harmadik feladat. Határozd meg az a, b, c értékét, ha minden x-re igaz: x mínusz 2, szorozva a x négyzet plusz b x plusz c, egyenlő 3 x a köbön mínusz 5 x négyzet mínusz 4x plusz 4.', 3, 2,
        `Határozd meg a, b és c értékét, ha minden valós x-re\n(x − 2)(a${H('x', 2)} + bx + c) = 3${H('x', 3)} − 5${H('x', 2)} − 4x + 4.`),
      ALLJ(),
      { say: 'Szorozzuk ki a bal oldalt! Két sor, három oszlop, hat szorzat.', show: [{ ...A.abra('t', POLI, 'téglalap: felül ax², +bx, +c, balra x és −2'), bal: true, w: 600 }, cs('t', { mutat: ['c00+c01+c02', 'c10+c11+c12'] })] },
      { say: 'Az egynemű tagokat összevonjuk, és összehasonlítjuk az együtthatókat. A köbös tagból a egyenlő 3.', show: [cs('t', { szin: [['c01+c10', 'zold'], ['c02+c11', 'sarga']] }), lev('a', '3', `az ${H('x', 3)}-ös tagból`)] },
      { say: 'Az x négyzeteseknél b mínusz 2a egyenlő mínusz 5. Az a helyére 3-at írunk: b mínusz 6 egyenlő mínusz 5, tehát b egyenlő 1.', show: [lev('b − 2a', '−5', `az ${H('x', 2)}-es tagból`, { uj: true }), lev('b − 6', '−5', '+ 6'), lev('b', '1')] },
      { say: 'Az x-eseknél c mínusz 2b egyenlő mínusz 4. A b helyére 1-et írunk: c mínusz 2 egyenlő mínusz 4, tehát c egyenlő mínusz 2.', show: [lev('c − 2b', '−4', 'az x-es tagból', { uj: true }), lev('c − 2', '−4', '+ 2'), lev('c', '−2')] },
      { say: 'Ellenőrzés a konstans taggal: mínusz 2c az plusz 4. Stimmel!', show: valasz('a = 3,  b = 1,  c = −2      (−2c = 4 ✓)') },
      { say: 'A tipikus hiba: a konstans tagot nem használják ellenőrzésre. Négy egyenlet van, három ismeretlen: a negyedik a próba!', show: jegyzet('4 egyenlet, 3 ismeretlen: a fölösleges egyenlet a próba.') },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Nem függ x-től', steps: [
      KARTYA('Negyedik feladat. Igazold, hogy ennek a kifejezésnek az értéke nem függ x-től: x plusz 3, szorozva x mínusz 1, mínusz x plusz 5, szorozva x mínusz 3!', 4, 2,
        'Igazold, hogy az alábbi kifejezés értéke nem függ x-től!\n(x + 3)(x − 1) − (x + 5)(x − 3)'),
      ALLJ(),
      { say: 'Az első szorzat: x négyzet mínusz x plusz 3x mínusz 3, vagyis x négyzet plusz 2x mínusz 3. A második: x négyzet mínusz 3x plusz 5x mínusz 15, vagyis x négyzet plusz 2x mínusz 15. Ezt zárójelben vonjuk ki!', show: [KI('(x + 3)(x − 1) − (x + 5)(x − 3)', 'szorzás', { jel: ' ' }), KI(`(${H('x', 2)} + 2x − 3) − (${H('x', 2)} + 2x − 15)`, 'zárójelbontás')] },
      { say: 'Felbontjuk a zárójeleket: a másodikban minden előjel megfordul. Mínusz x négyzet, mínusz 2x, plusz 15.', show: KI(`${H('x', 2)} + 2x − 3 ${K(`− ${H('x', 2)} − 2x + 15`, 'piros')}`, 'összevonás') },
      { say: 'Az x négyzetek és az x-es tagok is kiesnek. Marad mínusz 3 plusz 15, az 12. Minden x-re 12, tehát nem függ x-től.', show: [KI('12'), valasz('az érték <b>12</b> minden x-re, tehát nem függ x-től')] },
      { say: 'Próba x egyenlő 0-val: mínusz 3 mínusz mínusz 15, az 12. ', show: sor('green', '✓', 'Próba: x = 0 → régi alak: (−3) − (−15) = 12, új alak: 12 ✓') },
      { say: 'A tipikus hiba: a második szorzat zárójele lemarad, csak az x négyzet előjele fordul meg, és 4x mínusz 18 jön ki.', show: jegyzet('Tipikus hiba: a kivont szorzat zárójel nélkül ⟶ 4x − 18. A szorzatot mindig zárójelben vond ki!') },
    ] },
    // 7
    { kicker: '5. feladat', title: 'Téglatest felszíne: c kifejezése', steps: [
      KARTYA('Ötödik feladat. A téglatest felszíne A egyenlő 2-szer, zárójelben ab plusz bc plusz ca. Fejezd ki a c-t!', 5, 3,
        'A téglatest felszíne:   A = 2(ab + bc + ca).      Fejezd ki c-t!   (a, b, c > 0)'),
      ALLJ(),
      { say: 'A c két tagban szerepel. Először osztunk 2-vel: A per 2 egyenlő ab plusz bc plusz ca. Aztán a c nélküli tagot, az ab-t kivonjuk mindkét oldalból.', show: [lev('A', '2(ab + bc + ca)', ': 2'), lev(tort('A', '2'), 'ab + bc + ca', '− ab')] },
      { say: 'A bal oldalon A per 2 mínusz ab áll, közös nevezővel A mínusz 2ab, per 2. A jobb oldalon kiemeljük a c-t: c-szer, zárójelben a plusz b.', show: [lev(`${tort('A', '2')} − ab`, 'bc + ca', 'kiemelés'), lev(tort('A − 2ab', '2'), `${K('c', 'lila')}(a + b)`, ': (a + b)')] },
      { say: 'Végül osztunk a plusz b-vel. Ez pozitív, tehát nem nulla.', show: valasz(`c = ${tort('A − 2ab', '2(a + b)')}`) },
      { say: 'Próba: a egyenlő 1, b egyenlő 2, c egyenlő 3. A felszín 2-szer 11, az 22. A képlet: 22 mínusz 4, az 18, per 6, az 3. Visszakaptuk!', show: sor('green', '✓', 'Próba: a = 1, b = 2, c = 3 → A = 22;   c = (22 − 4) : 6 = 3 ✓') },
      { say: 'A tipikus hiba: a c-t csak az egyik tagból fejezik ki, és a másik c bent marad a képletben. Az ilyen „megoldás” nem ér pontot.', show: jegyzet('Tipikus hiba: c = (A/2 − ab − ca) / b – a c a jobb oldalon is ott maradt!') },
    ] },
    // 8
    { kicker: '6. feladat', title: 'A fejtörő: mindig négyzetszám', steps: [
      KARTYA('Hatodik feladat, és egyben a videó eleji kérdés. Igazold, hogy négy egymást követő egész szám szorzatához 1-et adva mindig négyzetszámot kapunk!', 6, 3,
        `Igazold, hogy minden egész n-re\nn(n + 1)(n + 2)(n + 3) + 1  négyzetszám!`),
      ALLJ(),
      { say: 'A trükk: párosítsunk ügyesen! A szélső kettő, n-szer n plusz 3, az n négyzet plusz 3n. A középső kettő, n plusz 1-szer n plusz 2, az n négyzet plusz 3n plusz 2.', show: [KI('[n(n + 3)] · [(n + 1)(n + 2)] + 1', 'szorzás', { jel: ' ' }), KI(`(${K(`${H('n', 2)} + 3n`, 'lila')})(${K(`${H('n', 2)} + 3n`, 'lila')} + 2) + 1`, `y = ${H('n', 2)} + 3n`)] },
      { say: 'Mindkettőben ott az n négyzet plusz 3n! Nevezzük el y-nak. A kifejezés: y-szor y plusz 2, plusz 1. Kibontva y négyzet plusz 2y plusz 1.', show: [KI('y(y + 2) + 1', 'zárójelbontás'), KI(`${H('y', 2)} + 2y + 1`, 'szorzattá alakítás')] },
      { say: 'Ez y plusz 1-szer y plusz 1, vagyis y plusz 1 a négyzeten. Az y helyére visszaírjuk: n négyzet plusz 3n plusz 1, a négyzeten. Ez egész szám négyzete!', show: [KI(H('(y + 1)', 2)), valasz(`n(n + 1)(n + 2)(n + 3) + 1 = ${H(`(${H('n', 2)} + 3n + 1)`, 2)}`)] },
      { say: 'Próba n egyenlő 2-vel: 4 plusz 6 plusz 1 az 11, és 11 a négyzeten 121. Pont ez volt a fejtörőben!', show: sor('green', '✓', 'Próba: n = 2 → régi alak: 2 · 3 · 4 · 5 + 1 = 121, új alak: 11² = 121 ✓') },
      { say: 'A tipikus hiba: sorban szorozzák ki, és negyedfokú polinomban keresik a négyzetet. Az ügyes párosítás és az új betű sok munkát spórol.', show: jegyzet('Tipp: szélsők és középsők párban, aztán új betű (y) a közös részre.') },
    ] },
    // 9
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit gyakoroltunk! Szöveges feladatnál először írd fel betűkkel, mi mitől függ.', show: sor('blue', '1', 'szöveges feladat: előbb a betűs kifejezés (ár, darabszám)') },
      { say: 'Ismeretlen együtthatóknál szorozz ki, és hasonlítsd össze az együtthatókat. A fölösleges egyenlet a próba.', show: sor('purple', '2', 'azonosság: együtthatók összehasonlítása') },
      { say: 'Bizonyításnál alakíts át, a próba csak ellenőrzés. És ha egy rész kétszer szerepel, nevezd el egy új betűvel!', show: sor('green', '3', 'bizonyítás: átalakítás;   közös rész ⟶ új betű') },
      { say: 'Képletnél, ha a keresett betű kétszer szerepel, emeld ki.', show: sor('amber', '4', 'képlet: a keresett betű kétszer ⟶ kiemelés') },
    ] },
    // 10
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Jöjjön a házi kihívás! Határozd meg az a és b értékét, ha minden x-re igaz: x plusz a, szorozva x négyzet plusz b x plusz 4, egyenlő x a köbön mínusz x négyzet mínusz 2x plusz 8.',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: `Határozd meg a és b értékét, ha minden valós x-re\n(x + a)(${H('x', 2)} + bx + 4) = ${H('x', 3)} − ${H('x', 2)} − 2x + 8.` } },
      { say: 'Segítség: kezdd a konstans taggal, abból rögtön megvan az a. A harmadik egyenlet pedig legyen a próba!', show: jegyzet('Segítség: konstans tag: 4a = 8. Aztán az x² együtthatója.') },
      { say: 'Ezzel a betűkifejezések emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az emelt betűkifejezések! 💪') },
    ] },
  ],
};
