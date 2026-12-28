// Érettségi · 5. Algebrai kifejezések · 5.1 Műveletek betűkifejezésekkel · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/05-algebrai-kifejezesek/01-betukifejezesek (theory.tsx)
// Párja: ../feladatmegoldas (gyakorló feladatok) és ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, fej, tabla, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;   // hatvány a szövegben
// egynemű tagok azonos színnel a szövegben
const SZ = { kek: '#2b5ce6', zold: '#0f9d63', lila: '#7c4dff', narancs: '#c77700', piros: '#d6334a' };
const K = (t, c) => `<b style="color:${SZ[c]}">${t}</b>`;
// kitevő az svg-ben (az A.fel itt túl magasra tette a kitevőt): a betű után, kicsit feljebb
const F = (k, m) => `<tspan dx="3" dy="${-m * 0.2}" font-size="${Math.round(m * 0.62)}">${k}</tspan>`;

// Kifejezés tagokra bontva (svg): minden tag mögött színezhető doboz.
//   tagok: [{ s, n (látható karakterszám), k (kulcs), r (rejtve), keret: false }]  -> kulcsok: t0, t1, … (vagy a k)
const kif = (tagok, o = {}) => {
  const m = o.m || 64, cw = o.cw || 34, h = m + 44;
  let x = 14;
  const g = tagok.map((t, i) => {
    const w = t.w || (t.n || t.s.length) * cw + 34;
    const s = A.resz(t.k || 't' + i, `<rect data-sz="" x="${x}" y="8" width="${w}" height="${h}" rx="18" fill="#fff" stroke="${t.keret === false ? 'none' : '#c9d3ea'}" stroke-width="3"/>`
      + A.tx(x + w / 2, 8 + h / 2, t.s, m, t.c ? { c: t.c } : {}), t.r);
    x += w + (o.koz || 12);
    return s;
  });
  return A.svg(x + 4, h + 16, g.join(''), o.sz);
};

// Téglalap-modell a polinomszorzáshoz: a téglalap oldalai a két tényező tagjai, a cellákban a szorzatok.
//   tegla(['2x', '+3'], ['x', '−4'], [['2x²', '3x'], ['−8x', '−12']])  -> kulcsok: f0, f1 … (felső oldal), b0, b1 … (bal oldal),
//   c00, c01, … (a cellák, rejtve: mutat; a cella háttere színezhető: szin)
const tegla = (fent, bal, cellak, o = {}) => {
  const cw = o.cw || fent.map(() => 230), ch = o.ch || 124, x0 = 160, y0 = 96, m = o.m || 54;
  const xs = [x0]; cw.forEach((w) => xs.push(xs[xs.length - 1] + w));
  const W = xs[xs.length - 1], Hh = y0 + ch * bal.length;
  let s = '';
  fent.forEach((t, j) => { s += A.resz('f' + j, A.tx((xs[j] + xs[j + 1]) / 2, 50, t, m, { c: SZ.kek })); });
  bal.forEach((t, i) => { s += A.resz('b' + i, A.tx(x0 - 74, y0 + ch * i + ch / 2, t, m, { c: SZ.lila })); });
  cellak.forEach((sor_, i) => sor_.forEach((t, j) => {
    s += A.resz(`c${i}${j}`, `<rect data-sz="" x="${xs[j] + 7}" y="${y0 + ch * i + 7}" width="${cw[j] - 14}" height="${ch - 14}" rx="12" fill="#fff"/>`
      + A.tx((xs[j] + xs[j + 1]) / 2, y0 + ch * i + ch / 2, t, m), true);
  }));
  s += `<rect x="${x0}" y="${y0}" width="${W - x0}" height="${Hh - y0}" fill="none" stroke="${A.VON}" stroke-width="5"/>`;
  xs.slice(1, -1).forEach((x) => { s += `<line x1="${x}" x2="${x}" y1="${y0}" y2="${Hh}" stroke="${A.VON}" stroke-width="4"/>`; });
  for (let i = 1; i < bal.length; i++) s += `<line x1="${x0}" x2="${W}" y1="${y0 + ch * i}" y2="${y0 + ch * i}" stroke="${A.VON}" stroke-width="4"/>`;
  return A.svg(W + 20, Hh + 14, s, o.sz);
};

const OSSZEVON = kif([
  { s: '5x', n: 2 }, { s: '− 3y', n: 4 }, { s: '− 2x', n: 4 }, { s: '+ 7y', n: 4 },
  { s: '=', k: 'e', keret: false, r: true, w: 50 }, { s: '3x', n: 2, k: 'r0', r: true, c: SZ.kek }, { s: '+ 4y', n: 4, k: 'r1', r: true, c: SZ.narancs }]);
const SZORZAT = tegla(['2x', '+3'], ['x', '−4'], [[`2x${F(2, 54)}`, '3x'], ['−8x', '−12']]);
const SZORZAT2 = tegla(['x' + F(2, 50), '+x', '+1'], ['x', '−1'], [['x' + F(3, 50), 'x' + F(2, 50), 'x'], ['−x' + F(2, 50), '−x', '−1']], { cw: [170, 150, 140], ch: 110, m: 50 });

module.exports = {
  id: 'erettsegi_5_1_betukifejezesek',
  course: 'Érettségi · 5. Algebrai kifejezések',
  lesson: 'Műveletek betűkifejezésekkel',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a betűkifejezésekkel dolgozunk. Ez az az eszköz, amivel szinte minden érettségi feladat elkezdődik.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kezdjük egy játékkal! Gondolj egy számra! Adj hozzá 3-at, szorozd meg 2-vel, vonj le 4-et, oszd el 2-vel, végül vond le a gondolt számot.',
      show: [{ t: 'iras', text: '+3   ·2   −4   :2   − a gondolt szám', at: 0.25 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'Megvan? 1 jött ki? Mindenkinek 1 jön ki, akármire gondolt. Vajon miért? A videó közben kiderül!',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Ma ezekről lesz szó: összevonás, zárójelfelbontás, polinomok szorzása, helyettesítési érték és képletátrendezés.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Összevonás', szo: 'összevonás' },
        { html: 'Zárójel és szorzás', szo: 'zárójelfelbontás' },
        { html: 'Helyettesítési érték', szo: 'helyettesítési' },
        { html: 'Képletátrendezés', szo: 'képletátrendezés' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 5. Algebrai kifejezések · 5.1', title: 'Műveletek betűkifejezésekkel', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Önálló feladatként ritkán kérdezik. Mégis ez az érettségi egyik legfontosabb eszköze.', show: kiemelt('blue', 'Mindenhol ott van', 'Önálló feladat ritkán, de minden feladatban kell.') },
      { say: 'Minden egyenlet zárójelfelbontással és összevonással kezdődik.', show: sor('blue', '1', 'egyenletek:   zárójelfelbontás, összevonás') },
      { say: 'A szöveges feladatokban képletet kell átrendezni: a trapéz területéből az alapot, az útból az időt.', show: sor('green', '2', 'szöveges feladatok:   képletátrendezés') },
      { say: 'A függvényeknél és a sorozatoknál pedig helyettesítési értéket számolsz.', show: sor('purple', '3', 'függvények, sorozatok:   helyettesítési érték') },
      { say: 'Aki itt hibázik, az a legjobb ötlettel is pontot veszít. Ezért érdemes biztosra megtanulni!', show: jegyzet('Egy elrontott előjel = elveszett pont, akármilyen jó az ötlet.') },
    ] },
    // 3
    { kicker: 'Fogalmak', title: 'Egytag, polinom, egynemű tagok', steps: [
      { say: 'Az egytag számok és betűk szorzata. Például mínusz 4 x a köbön. A szám a neve előtt az együttható, a mínusz 4.', show: sor('blue', '1', `egytag:   −4x${'<sup>3</sup>'}      együttható: −4,   betűs rész: ${H('x', 3)}`) },
      { say: 'A polinom egytagok összege, például 3 x négyzet mínusz 5x plusz 7. A fokszáma a legnagyobb kitevő, itt 2.', show: sor('green', '2', `polinom:   3${H('x', 2)} − 5x + 7      fokszáma: 2`) },
      { say: 'Két tag egynemű, ha a betűs részük teljesen ugyanaz, ugyanazokkal a kitevőkkel. A 3 a négyzet b és a mínusz 5 a négyzet b egynemű: mindkettőben a négyzet b áll.',
        show: sor('purple', '3', `${K(`3${H('a', 2)}b`, 'kek')}   és   ${K(`−5${H('a', 2)}b`, 'kek')}   ⟶   egyneműek`) },
      { say: 'De a 3 a négyzet b és a 3 a b négyzet nem egynemű! Az egyikben az a van négyzeten, a másikban a b.', show: sor('red', '4', `${K(`3${H('a', 2)}b`, 'kek')}   és   ${K(`3a${H('b', 2)}`, 'narancs')}   ⟶   nem egyneműek`) },
      { say: 'Csak egynemű tagokat lehet összevonni. Ez a következő dia lényege.', show: telj(kiemelt('blue', 'Egynemű tagok', 'A betűs rész <b>betűre és kitevőre</b> pontosan ugyanaz. Csak ezek vonhatók össze.')) },
    ] },
    // 4
    { kicker: 'Összevonás', title: 'Összevonás: az előjel a taghoz tartozik', steps: [
      { say: 'Vonjuk össze: 5x mínusz 3y mínusz 2x plusz 7y! Először bontsuk tagokra. Figyeld: a tag előtt álló előjel a taghoz tartozik!', show: A.abra('o', OSSZEVON, '5x − 3y − 2x + 7y, tagonként dobozban') },
      { say: 'Az x-es tagok: 5x és mínusz 2x. Kékkel jelölöm őket.', show: cs('o', { szin: [['t0+t2', 'kek']] }) },
      { say: 'Az y-os tagok: mínusz 3y és plusz 7y. Ezek sárgák.', show: cs('o', { szin: [['t1+t3', 'sarga']] }) },
      { say: 'Most az együtthatókat adjuk össze, a betűs rész marad. 5 mínusz 2, az 3x. Mínusz 3 plusz 7, az 4y.', show: [cs('o', { mutat: ['e', 'r0', 'r1'] }), sor('blue', '=', `(5 − 2)x + (−3 + 7)y = ${K('3x', 'kek')} + ${K('4y', 'narancs')}`)] },
      { say: 'Hosszabb kifejezésnél is ugyanez: 3 x négyzet mínusz 5x plusz 4 mínusz x négyzet plusz 7x mínusz 9. A négyzetesek 2 x négyzetet adnak, az x-esek 2x-et, a számok mínusz 5-öt.',
        show: sor('green', '2', `${K(`3${H('x', 2)}`, 'lila')} ${K('− 5x', 'kek')} ${K('+ 4', 'narancs')} ${K(`− ${H('x', 2)}`, 'lila')} ${K('+ 7x', 'kek')} ${K('− 9', 'narancs')} = ${K(`2${H('x', 2)}`, 'lila')} ${K('+ 2x', 'kek')} ${K('− 5', 'narancs')}`) },
      { say: 'Tipp: a füzetben húzd alá az egynemű tagokat különböző vonallal, így egy sem marad ki.', show: jegyzet('Füzetben: egy vonal, két vonal, hullámvonal az egynemű tagok alá.') },
    ] },
    // 5
    { kicker: 'Zárójel', title: 'Zárójelfelbontás', steps: [
      { say: 'Ha a zárójel előtt plusz áll, egyszerűen elhagyhatod, semmi nem változik.', show: sor('green', '+', '+(2a − 3) = 2a − 3') },
      { say: 'Ha mínusz áll előtte, az mínusz eggyel szorzást jelent: minden tag előjele megfordul. Mínusz 2a lesz, és plusz 3!', show: sor('red', '−', `−(2a − 3) = −2a ${K('+ 3', 'piros')}`) },
      { say: 'Szám a zárójel előtt: minden tagot megszorzunk vele. Mínusz 3-szor x az mínusz 3x, mínusz 3-szor mínusz 2 az plusz 6.', show: sor('blue', '·', '−3(x − 2) = −3x + 6') },
      { say: 'Ha több zárójel van egymásban, belülről kifelé haladj! 2x mínusz, szögletes zárójelben 3x mínusz x mínusz 4. Előbb a belső zárójel: a mínusz miatt 3x mínusz x plusz 4 lesz. Összevonva 2x plusz 4.',
        show: [lev('2x − [3x − (x − 4)]', '2x − [3x − x + 4]', 'belső zárójel'), lev('', '2x − [2x + 4]', 'összevonás')] },
      { say: 'Aztán a szögletes: 2x mínusz 2x mínusz 4. Az eredmény mínusz 4.', show: [lev('', '2x − 2x − 4', 'szögletes zárójel'), lev('', '<b>−4</b>')] },
    ] },
    // 6
    { kicker: 'Szorzás', title: 'Polinom szorzása polinommal', steps: [
      { say: 'Szorozzuk össze: 2x plusz 3, szorozva x mínusz 4! Rajzolok egy téglalapot. A felső oldala 2x plusz 3, a bal oldala x mínusz 4. A területe éppen a szorzat.',
        show: [{ ...A.abra('t', SZORZAT, 'téglalap: felül 2x és +3, balra x és −4'), bal: true, w: 640 }, sor('blue', '?', '(2x + 3)(x − 4)')] },
      { say: 'Minden cellába a két oldal szorzata kerül. x-szer 2x, az 2x négyzet. x-szer 3, az 3x.', show: cs('t', { mutat: ['c00', 'c01'] }) },
      { say: 'Mínusz 4-szer 2x, az mínusz 8x. Mínusz 4-szer 3, az mínusz 12.', show: cs('t', { mutat: ['c10', 'c11'] }) },
      { say: 'Négy cella, négy szorzat: két tag szorozva két taggal, az 2-szer 2. Ha kevesebb lett, valami kimaradt!', show: sor('purple', '1', `2${H('x', 2)} ${K('+ 3x', 'zold')} ${K('− 8x', 'zold')} − 12      (2 · 2 = 4 tag)`) },
      { say: 'A 3x és a mínusz 8x egynemű, összevonjuk: mínusz 5x.', show: [cs('t', { szin: [['c01+c10', 'zold']] }), valasz(`(2x + 3)(x − 4) = 2${H('x', 2)} − 5x − 12`)] },
      { say: 'És a próba! Legyen x egyenlő 2. A régi alak: 7-szer mínusz 2, az mínusz 14. Az új alak: 8 mínusz 10 mínusz 12, az is mínusz 14. Stimmel!', show: sor('green', '✓', 'Próba: x = 2 → régi alak: 7 · (−2) = −14, új alak: 8 − 10 − 12 = −14 ✓') },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És most a videó eleji kérdés! Írjuk egymás alá a lépéseket. Középen egy konkrét szám, az 5, jobbra pedig a gondolt szám helyett x.', show: fej(['lépés', 'pl. 5-tel', 'betűvel'], '1fr 1fr 1.4fr') },
      { say: 'Gondolsz egy számra: 5, vagy általában x. Hozzáadsz 3-at: 8, illetve x plusz 3.', show: [tabla(['gondolj egy számra', '5', 'x'], '1fr 1fr 1.4fr'), tabla(['+ 3', '8', 'x + 3'], '1fr 1fr 1.4fr')] },
      { say: 'Szorzod 2-vel: 16, illetve 2x plusz 6. Levonsz 4-et: 12, illetve 2x plusz 2.', show: [tabla(['· 2', '16', '2x + 6'], '1fr 1fr 1.4fr'), tabla(['− 4', '12', '2x + 2'], '1fr 1fr 1.4fr')] },
      { say: 'Osztod 2-vel: 6, illetve x plusz 1. Végül levonod a gondolt számot: x plusz 1 mínusz x.', show: [tabla([': 2', '6', 'x + 1'], '1fr 1fr 1.4fr'), tabla(['− a gondolt szám', '1', 'x + 1 − x = 1'], '1fr 1fr 1.4fr')] },
      { say: 'Az x kiesik! Ezért jön ki mindig 1, akármire gondoltál. Ez a betűkifejezés ereje: egyszerre minden számról mond valamit.', show: valasz(`${tort('(x + 3) · 2 − 4', '2')} − x = x + 1 − x = <b>1</b>`) },
    ] },
    // 8
    { kicker: 'Helyettesítés', title: 'Helyettesítési érték', steps: [
      { say: 'Helyettesítési érték: a betű helyére beírod a számot, és kiszámolod. Mennyi a mínusz x négyzet plusz 2x, ha x egyenlő mínusz 3?', show: kiemelt('blue', 'Feladat', `−${H('x', 2)} + 2x  =  ?,   ha x = −3`) },
      { say: 'Az aranyszabály: negatív számot mindig zárójelben írj be!', show: sor('purple', '!', 'negatív számot <b>mindig zárójellel</b> helyettesíts!') },
      { say: 'x négyzet: mínusz 3 a négyzeten, az plusz 9. De mínusz x négyzet: előbb négyzetre emelünk, aztán jön a mínusz. Az mínusz 9!', show: sor('blue', '1', `${H('x', 2)} = ${H('(−3)', 2)} = 9,      de   −${H('x', 2)} = −${H('(−3)', 2)} = −9`) },
      { say: 'A 2x pedig 2-szer mínusz 3, az mínusz 6. Összesen mínusz 9 mínusz 6, az mínusz 15.', show: [sor('green', '2', `−${H('(−3)', 2)} + 2 · (−3) = −9 − 6`), valasz('−15')] },
      { say: 'Még egy tipp: ha a kifejezés hosszú, előbb egyszerűsíts, és csak utána helyettesíts! Így kevesebbet számolsz, és kevesebbet hibázol.', show: jegyzet('Előbb egyszerűsíts, utána helyettesíts!') },
    ] },
    // 9
    { kicker: 'Képletek', title: 'Képletátrendezés', steps: [
      { say: 'Képletátrendezés: egy képletből egy másik betűt kell kifejezni. Ugyanúgy megy, mint egy egyenlet megoldása: amit keresel, az maradjon egyedül!', show: kiemelt('blue', 'A cél', 'Amit keresel, az maradjon <b>egyedül</b> az egyik oldalon.') },
      { say: 'Négy lépés. Egy: ha tört van, szorozz a nevezővel. Kettő: a keresett betűt tartalmazó tagokat gyűjtsd egy oldalra.', show: [sor('blue', '1', 'tört van? szorozz a nevezővel'), sor('green', '2', 'a keresett betűs tagok egy oldalra, a többi a másikra')] },
      { say: 'Három: oszd el az egészet azzal, amivel a keresett betű szorozva van. Négy: ha négyzeten van, vonj gyököt.', show: [sor('purple', '3', 'oszd el a keresett betű szorzójával'), sor('amber', '4', 'négyzeten van? vonj gyököt (ha pozitív)')] },
      { say: 'Például a téglatest térfogata: V egyenlő a-szor b-szer c. Fejezzük ki a c-t! A c az a-szor b-vel van szorozva, ezért mindkét oldalt elosztjuk a-szor b-vel. V per a-szor b egyenlő c.', show: [lev('V', 'a · b · c', ': (a · b)'), lev(tort('V', 'a · b'), '<b>c</b>')] },
    ] },
    // 10
    { kicker: 'Képletek', title: 'Fizikai és geometriai képletek', steps: [
      { say: 'A legegyszerűbb: s egyenlő v-szer t. Ha az időt keresed, oszd el mindkét oldalt v-vel: s per v egyenlő t.', show: [lev('s', 'v · t', ': v'), lev(tort('s', 'v'), '<b>t</b>')] },
      { say: 'Most a trapéz területe: T egyenlő a plusz c, szorozva m-mel, osztva 2-vel. Fejezzük ki a c-t! Először mindkét oldalt szorozzuk 2-vel, eltűnik a tört: 2T egyenlő a plusz c, szorozva m-mel.', show: [lev('T', tort('(a + c) · m', '2'), '· 2', { uj: true }), lev('2T', '(a + c) · m', ': m')] },
      { say: 'Aztán osztunk m-mel: 2T per m egyenlő a plusz c.', show: lev(tort('2T', 'm'), 'a + c', '− a') },
      { say: 'Végül mindkét oldalból levonjuk az a-t: 2T per m mínusz a egyenlő c. Kívülről befelé haladtunk: mindig az utolsó műveletet csináljuk vissza.', show: lev(`${tort('2T', 'm')} − a`, '<b>c</b>') },
      { say: 'Próba: legyen a egyenlő 6, c egyenlő 4, m egyenlő 3. Ekkor T egyenlő 15. A képletünk: 30 per 3, mínusz 6, az 4. Visszakaptuk a c-t!', show: sor('green', '✓', 'Próba: a = 6, c = 4, m = 3 → T = 15;   c = 30 : 3 − 6 = 4 ✓') },
    ] },
    // 11
    { kicker: 'Képletek', title: 'Ha a keresett betű többször szerepel', steps: [
      { say: 'Mi van, ha a keresett betű két helyen is szerepel? Például: a-szor x plusz b egyenlő c-szer x. Fejezzük ki az x-et!', show: kiemelt('blue', 'Feladat', 'ax + b = cx   ⟶   x = ?') },
      { say: 'Az x-es tagokat egy oldalra gyűjtjük: mindkét oldalból kivonunk a x-et. Marad b egyenlő c x mínusz a x.', show: [lev('ax + b', 'cx', '− ax'), lev('b', 'cx − ax', 'kiemelés')] },
      { say: 'Most jön a kulcslépés, a kiemelés! Az x-et kiemeljük: x-szer, zárójelben c mínusz a.', show: lev('b', `${K('x', 'lila')}(c − a)`, ': (c − a)') },
      { say: 'Végül osztunk c mínusz a-val. De csak akkor szabad, ha c mínusz a nem nulla, vagyis c nem egyenlő a-val!', show: valasz(`x = ${tort('b', 'c − a')},   ha c ≠ a`) },
      { say: 'Számokkal ugyanez: 3x plusz 8 egyenlő 5x. Kivonunk 3x-et: 8 egyenlő 2x.', show: [lev('3x + 8', '5x', '− 3x'), lev('8', '2x', ': 2')] },
      { say: 'Osztunk 2-vel: 4 egyenlő x. Próba: 12 plusz 8 az 20, és 5-ször 4 is 20.', show: [lev('4', 'x'), sor('green', '✓', 'Próba:   3 · 4 + 8 = 20,   5 · 4 = 20 ✓')] },
    ] },
    // 12
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: a mínusz x négyzet helyettesítése. Ha x egyenlő mínusz 3, akkor ez mínusz 9, nem plusz 9.', show: sor('red', '1', `x = −3:   −${H('x', 2)} = −9,   nem 9`) },
      { say: 'A második: a plusz b a négyzeten nem a négyzet plusz b négyzet! Kimarad a középső tag. Erről a következő videóban lesz szó részletesen.', show: sor('red', '2', `${H('(a + b)', 2)} ≠ ${H('a', 2)} + ${H('b', 2)}`) },
      { say: 'A harmadik: a mínuszos zárójelnél csak az első tag előjelét fordítják meg. Mínusz, zárójelben 2a mínusz 3, az mínusz 2a plusz 3!', show: sor('red', '3', '−(2a − 3) = −2a <b>+</b> 3,   nem −2a − 3') },
      { say: 'A negyedik: átrendezésnél csak az egyik tagot osztják el. Ha P egyenlő 2a plusz 2b, és 2-vel osztasz, akkor mindkét tagot osztod: P per 2 egyenlő a plusz b, nem pedig a plusz 2b.', show: sor('red', '4', `P = 2a + 2b:   ${tort('P', '2')} = a + b,   nem   a + 2b`) },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Három feladat. Vond össze: 3-szor x mínusz 2, mínusz 2-szer x plusz 1. Szorozd ki: x mínusz 1, szorozva x négyzet plusz x plusz 1. És fejezd ki a b-t a téglalap kerületéből: P egyenlő 2-szer a plusz b.',
        show: telj({ t: 'feladat', n: 0, szint: 1, html: `a)   3(x − 2) − 2(x + 1)\nb)   (x − 1)(${H('x', 2)} + x + 1)\nc)   P = 2(a + b)   ⟶   b = ?` }) },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Az a) rész: 3x mínusz 6 mínusz 2x mínusz 2. A mínusz 2 a plusz 1-et is mínuszba fordítja! Az eredmény x mínusz 8.', show: sor('blue', 'a', `3x − 6 − 2x − 2 = ${K('x − 8', 'kek')}`) },
      { say: 'A b) részhez téglalap: két sor, három oszlop, vagyis hat cella. Az első sor: x a köbön, x négyzet, x. A második: mínusz x négyzet, mínusz x, mínusz 1.',
        show: [{ ...A.abra('m', SZORZAT2, 'téglalap: felül x², +x, +1, balra x és −1'), bal: true, w: 620 }, cs('m', { mutat: ['c00+c01+c02', 'c10+c11+c12'] })] },
      { say: 'Az x négyzetes tagok kiesnek, és az x-esek is. Marad x a köbön mínusz 1.', show: [cs('m', { szin: [['c01+c10', 'zold'], ['c02+c11', 'sarga']] }), sor('green', 'b', `${H('x', 3)} + ${H('x', 2)} + x − ${H('x', 2)} − x − 1 = ${K(`${H('x', 3)} − 1`, 'zold')}`)] },
      { say: 'A c) részben mindkét oldalt elosztjuk 2-vel: P per 2 egyenlő a plusz b. Aztán levonjuk az a-t: b egyenlő P per 2 mínusz a.', show: [lev('P', '2(a + b)', ': 2'), lev(tort('P', '2'), 'a + b', '− a'), lev(`${tort('P', '2')} − a`, K('b', 'lila'))] },
    ] },
    // 14
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Csak egynemű tagokat vonhatsz össze, és az előjel a taghoz tartozik.', show: sor('blue', '1', 'összevonás: csak egynemű tagok, az előjel a taghoz tartozik') },
      { say: 'Mínusz a zárójel előtt: minden tag előjele fordul. Szorzásnál minden tagot mindegyikkel.', show: sor('green', '2', 'mínuszos zárójel: minden előjel fordul;   szorzás: mindenki mindenkivel') },
      { say: 'Negatív számot zárójelben helyettesíts!', show: sor('purple', '3', `helyettesítés zárójellel:   −${H('(−3)', 2)} = −9`) },
      { say: 'Átrendezésnél a keresett betű maradjon egyedül. Ha kétszer szerepel, emeld ki!', show: sor('amber', '4', 'átrendezés: kívülről befelé;   ha kétszer szerepel: kiemelés') },
      { say: 'És mindig ellenőrizz egy próbaszámmal! A következő videóban gyakorló feladatok jönnek. Ügyes voltál, szia!', show: eredmeny('Próba behelyettesítéssel: mindig! 💪') },
    ] },
  ],
};
