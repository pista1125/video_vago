// Érettségi · 7. Arány, százalék, pénzügyek · 7.2 Százalékszámítás · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok (7 feladatrész, 36 pont): 2026. okt. 4. a), 2026. okt. 5. b), 2021. máj. 9. b), 2020. okt. 7. a),
// 2022. okt. 6. a), 2020. máj. 9. a) és b); a pontozás a javítási-értékelési útmutatókból. Egy saját gyakorló feladat (árazás) és a házi kihívás.
// Már más videóban: 2022. máj. 3. a) (1.1 E), 2020. máj. 8. a) és 2025. máj. 1. a) (6.2 E), 2025. máj. 5. a) (6.3 E): csak visszautalás.
// Az emelt tananyag példáit nem ismétli. Visszatérő elem: a szorzó-doboz. Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22. (A hosszabb feladatok két diára bontva: kártya + ötlet, majd a megoldás.)
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
// levezetés rögzített szélességű hasábokkal (így a hosszú soroknál is egymás alatt maradnak az egyenlőségjelek)
const HAS = (w, html) => `<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${html}</span>`;
const LEGL = (b, j, muv, o) => lev(b, j, muv, { jel: '≥', ...o });
const AT = (b, j, muv, o) => lev(HAS(110, b), HAS(610, j), muv, o);
const FV = (b, j, muv, o) => lev(HAS(200, b), HAS(900, j), muv, o);
const T = tort;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const N2 = (x) => `${x}<sup>2</sup>`;
// egy feladat két diára: az első k lépés (kártya + ötlet) az első dián, a többi (megoldás) a másodikon
const BONT = (s, k, cim2) => [{ kicker: s.kicker, title: s.title, steps: s.steps.slice(0, k) }, { kicker: s.kicker, title: cim2, steps: s.steps.slice(k) }];
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

// ---- Szorzó-doboz (a 7.2 mindhárom videójában ugyanez) ----
//   szorzo(['régi', 'új'], ['1,2'], o): dobozok balról jobbra, köztük nyíl a szorzóval. Kulcsok: b0 (látszik), n1, b1, n2, b2 … (rejtve),
//   vissza (rejtve, csak két doboznál és o.vissza esetén: a visszaút, osztás a szorzóval). o.cim: feliratok a dobozok alatt; o.latszik: minden látszik (a visszaút is).
const szorzo = (ert, qk, o = {}) => {
  const BW = o.bw || 300, NY = 250, n = ert.length, W = n * BW + (n - 1) * NY + 20, h = o.vissza ? 300 : 195;
  const X = (i) => 10 + i * (BW + NY), AMB = A.TON.amber, RED = A.TON.red;
  const cim = o.cim || (n === 2 ? ['régi érték', 'új érték'] : []);
  const szin = (i) => (i === 0 ? [A.TON.blue, '#eaf0ff'] : i === n - 1 ? [A.TON.green, '#e6f7ef'] : [A.TON.purple, '#f1ebff']);
  let b = '';
  ert.forEach((s, i) => {
    const x = X(i), [c, f] = szin(i);
    const doboz = `<rect x="${x}" y="30" width="${BW}" height="110" rx="24" fill="${f}" stroke="${c}" stroke-width="6"/>` + A.tx(x + BW / 2, 87, s, o.m || 50)
      + (cim[i] ? A.tx(x + BW / 2, 174, cim[i], 36, { c: '#5a6788' }) : '');
    if (i === 0) { b += A.resz('b0', doboz); return; }
    const x0 = X(i - 1) + BW + 12, x1 = x - 12, kx = (x0 + x1) / 2;
    b += A.resz('n' + i, A.huz(`M${x0} 85H${x1}`, AMB, 7) + A.huz(`M${x1 - 26} 66L${x1} 85L${x1 - 26} 104`, AMB, 7)
      + `<rect x="${kx - 98}" y="52" width="196" height="66" rx="33" fill="#fff4d9" stroke="${AMB}" stroke-width="5"/>` + A.tx(kx, 85, '× ' + qk[i - 1], 44, { c: AMB }), !o.latszik);
    b += A.resz('b' + i, doboz, !o.latszik);
  });
  if (o.vissza && n === 2) {
    const x0 = X(0) + BW + 12, x1 = X(1) - 12, kx = (x0 + x1) / 2;
    b += A.resz('vissza', A.huz(`M${x1} 245H${x0}`, RED, 7) + A.huz(`M${x0 + 26} 226L${x0} 245L${x0 + 26} 264`, RED, 7)
      + `<rect x="${kx - 98}" y="212" width="196" height="66" rx="33" fill="#fde8eb" stroke="${RED}" stroke-width="5"/>` + A.tx(kx, 245, ': ' + qk[0], 44, { c: RED }), !o.latszik);
  }
  return A.svg(W, h, b, o.sz || Math.min(1000, Math.round(W * 0.76)));
};
const SZD = (id, ert, qk, o = {}) => telj(A.abra(id, szorzo(ert, qk, o), 'szorzó-doboz: ' + ert.join(' → ')));

// ---- Oszlopdiagram: a csúcsos végükkel lefelé ejtett tojások (8, 9, 10 mm): 55%, 70%, 80% (a hivatalos diagram egy része) ----
const TOJAS = (() => {
  const x0 = 90, y0 = 330, s = 2.8, adat = [['8 mm', 55], ['9 mm', 70], ['10 mm', 80]];
  let b = `<path d="M${x0} ${y0}H${x0 + 420}M${x0} ${y0}V${y0 - 100 * s - 20}" stroke="${A.VON}" stroke-width="4" fill="none"/>`;
  [0, 20, 40, 60, 80, 100].forEach((v) => { b += `<path d="M${x0 - 8} ${y0 - v * s}H${x0 + 420}" stroke="#c9d3ea" stroke-width="2"/>` + A.tx(x0 - 14, y0 - v * s, v + '%', 32, { a: 'end', c: '#5a6788' }); });
  adat.forEach(([n, v], i) => { const x = x0 + 40 + i * 130;
    b += A.resz('o' + i, `<rect data-sz="" x="${x}" y="${y0 - v * s}" width="90" height="${v * s}" fill="${A.C.kek}" stroke="${A.TON.blue}" stroke-width="4"/>`
      + A.tx(x + 45, y0 - v * s - 26, v + '%', 40, { c: A.TON.blue }) + A.tx(x + 45, y0 + 30, n, 36)); });
  return A.svg(540, 380, b, 430);
})();

// ---- A legelő vázlata: AB = 126, BC = 65, CD = 80, ABC∢ = 122,5°, ADC∢ = 90° (D a két kör metszéspontja) ----
//   kulcsok: atlo (AC, rejtve), t1 (ABC háromszög, színezhető), t2 (ACD háromszög, színezhető)
const LEGELO = (() => {
  const r = Math.PI / 180, Ax = 0, Ay = 0, Bx = 126, By = 0, Cx = Bx + 65 * Math.cos(57.5 * r), Cy = 65 * Math.sin(57.5 * r);
  const d2 = Cx * Cx + Cy * Cy, dd = Math.sqrt(d2), a = (150 * 150 - 80 * 80 + d2) / (2 * dd), h = Math.sqrt(150 * 150 - a * a);
  const mx = a * Cx / dd, my = a * Cy / dd, Dx = mx - h * Cy / dd, Dy = my + h * Cx / dd;   // a bal oldali (felső) metszéspont
  const s = 2.6, ox = 60 - Math.min(Dx, 0) * s, oy = 40 + Math.max(Dy, Cy) * s, P = (x, y) => `${(ox + x * s).toFixed(1)} ${(oy - y * s).toFixed(1)}`;
  const W = Math.round(ox + Cx * s + 70), H = Math.round(oy + 50);
  const L = (x, y, t) => A.tx(ox + x * s, oy - y * s, t, 36, { halo: true });
  return A.svg(W, H,
    A.resz('t1', `<path data-sz="" d="M${P(Ax, Ay)}L${P(Bx, By)}L${P(Cx, Cy)}Z" fill="#ffffff" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/>`)
    + A.resz('t2', `<path data-sz="" d="M${P(Ax, Ay)}L${P(Cx, Cy)}L${P(Dx, Dy)}Z" fill="#ffffff" stroke="${A.VON}" stroke-width="5" stroke-linejoin="round"/>`)
    + A.resz('atlo', `<path d="M${P(Ax, Ay)}L${P(Cx, Cy)}" stroke="${A.TON.red}" stroke-width="6" stroke-dasharray="14 10"/>` + L((Ax + Cx) / 2 - 10, (Ay + Cy) / 2 + 13, 'AC'), true)
    + `<path d="M${P(Dx + (Ax - Dx) / 150 * 10, Dy + (Ay - Dy) / 150 * 10)}L${P(Dx + (Ax - Dx) / 150 * 10 + (Cx - Dx) / 80 * 10, Dy + (Ay - Dy) / 150 * 10 + (Cy - Dy) / 80 * 10)}L${P(Dx + (Cx - Dx) / 80 * 10, Dy + (Cy - Dy) / 80 * 10)}" fill="none" stroke="${A.VON}" stroke-width="3"/>`
    + L(Ax - 8, Ay - 8, 'A') + L(Bx + 6, By - 8, 'B') + L(Cx + 9, Cy, 'C') + L(Dx - 4, Dy + 8, 'D')
    + L((Ax + Bx) / 2, -10, '126 m') + L((Bx + Cx) / 2 + 16, (By + Cy) / 2 - 4, '65 m') + L((Cx + Dx) / 2 + 6, (Cy + Dy) / 2 + 9, '80 m')
    + A.tx(ox + (Bx - 9) * s, oy - 14 * s, '122,5°', 30, { c: A.TON.purple, halo: true }), 520);
})();

module.exports = {
  id: 'erettsegi_7_2_emelt_szazalekszamitas_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek',
  lesson: 'Százalékszámítás – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szintű érettségi feladatokon gyakoroljuk a százalékszámítást: hét feladatrész, 36 pont, és egy gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két kereskedő ugyanazt a terméket ugyanannyiért szerzi be. Az egyik 25 százalékos haszonkulccsal, a másik 25 százalékos árréssel árazza. Melyiknél drágább? Vagy egyforma? A választ az ötödik feladat után kapod meg.',
      show: [{ t: 'emojik', e: ['🏪', '🏬'], at: 0.15 }, { t: 'iras', text: '25% haszonkulcs  vs.  25% árrés', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz diagram, valószínűség, térfogat, egy legelő területe, árazás, és a végén egy nagy feladat a jegyárról és a bevételről.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Diagram, valószínűség', szo: 'diagram' }, { html: 'Térfogat, terület', szo: 'térfogat' },
        { html: 'Árazás', szo: 'árazás' }, { html: 'Jegyár és bevétel', szo: 'bevételről' }] } },
    { say: 'Papírt, ceruzát, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 7.2', title: 'Százalékszámítás – emelt szintű feladatok', steps: [] },
    ...BONT({ kicker: '1. feladat', title: 'Százalékok egy diagramról', steps: [
      KARTYA('Az első feladat 2026 októberéből való. Tojásokat ejtettek le három magasságból, magasságonként 20-at a csúcsos végükkel lefelé. A diagram azt mutatja, hogy a 20 tojás hány százaléka repedt meg. A csúcsos végükkel lefelé ejtett 60 tojásnak összesen hány százaléka repedt meg?', 1, 1, '2026. október · emelt, II. rész, 4. a)', 3,
        'A kísérletben három különböző magasságból (8, 9 és 10 mm) ejtettek le 60-60 tojást: magasságonként 20 tojást a csúcsos végével lefelé, 20-at a tompa végével lefelé, 20-at oldalirányban. A diagram azt mutatja, hogy típusonként és magasságonként a leejtett 20-20 tojás hány százaléka repedt meg.\na) A csúcsos végével lefelé leejtett 60 tojásnak összesen hány százaléka repedt meg?'),
      { say: 'A diagramról leolvassuk a csúcsos végű tojások oszlopait: 8 milliméternél 55, 9-nél 70, 10-nél 80 százalék.', show: [{ ...A.abra('o', TOJAS, 'oszlopdiagram: 8 mm 55%, 9 mm 70%, 10 mm 80%'), bal: true, w: 430 }, sor('blue', '1', 'csúcsos vég: 55%, 70%, 80%   (a diagram részlete)')] },
      { say: 'Mindhárom 20 tojásból számol: 20-nak az 55 százaléka 11, a 70 százaléka 14, a 80 százaléka 16 tojás.', show: sor('blue', '2', '20 · 0,55 = 11      20 · 0,7 = 14      20 · 0,8 = 16') },
      { say: 'Összesen 41 tojás repedt meg a 60-ból. 41 osztva 60-nal, kb. 0,683.', show: sor('green', '3', `11 + 14 + 16 = 41      ${T('41', '60')} ≈ 0,683 = <b>68,3%</b>`) },
      { say: 'Itt a három százalék számtani közepe is 68,3 lenne, mert mindhárom csoport 20 tojás. Különböző méretű csoportoknál ez már nem működne: ott súlyozni kell!', show: jegyzet('(55 + 70 + 80) : 3 = 68,3 – csak azért jó, mert a csoportok egyformák (20-20)!') },
      { say: 'Kb. 68,3 százalékuk repedt meg. Ez 3 pont.', show: [valasz('kb. <b>68,3%</b>'), pontok('leolvasás (55%, 70%, 80%): 1 pont + 41 tojás: 1 pont + kb. 68,3%: 1 pont')] },
    ] }, 2, '1. megoldás: darabszámokkal'),
    ...BONT({ kicker: '2. feladat', title: 'Arány, százalék, valószínűség', steps: [
      KARTYA('A második ugyanebből a feladatsorból, egy valószínűségi feladat része. Egy délelőtt a korcsolyázók és a fürdőzők aránya 11 a 9-hez volt. A korcsolyázók 65 százaléka, a fürdőzők 40 százaléka vett diákjegyet. Véletlenszerűen kiválasztunk egy látogatót. Mennyi a valószínűsége, hogy korcsolyázni volt, és diákjegyet vett?', 2, 1, '2026. október · emelt, II. rész, 5. b)', 2,
        'Egy téli délelőtt a korcsolyázók és a fürdőzők aránya <b>11 : 9</b> volt. A korcsolyapályára látogatóknak a <b>65%</b>-a, a fürdőbe látogatóknak pedig a <b>40%</b>-a vásárolt diákjegyet (olyan látogató nem volt, aki mindkét helyre vásárolt jegyet). A két hely összes délelőtti látogatója közül véletlenszerűen kiválasztunk egy személyt.\nb) Határozza meg annak a valószínűségét, hogy a kiválasztott személy korcsolyázni volt, és diákjegyet vásárolt!'),
      { say: 'Az arányból a korcsolyázók része: 11 osztva 20-szal, az 0,55. Ők a látogatók 55 százaléka.', show: sor('blue', '1', `korcsolyázók: ${T('11', '11 + 9')} = 0,55 = 55%`) },
      { say: 'Közülük 65 százalék vett diákjegyet. Ez az 55 százalék 65 százaléka: 0,55-ször 0,65, az 0,3575.', show: sor('green', '2', '0,55 · 0,65 = 0,3575 ≈ <b>0,358</b>') },
      { say: 'Ellenőrzés: ha 400 látogató volt, 220 korcsolyázott, közülük 143 vett diákjegyet. 143 osztva 400-zal, az 0,3575.', show: ELL('400 fő: 220 korcsolyázó, ebből 143 diákjegyes; 143 : 400 = 0,3575 ✓') },
      { say: 'A valószínűség kb. 0,358. Ez 2 pont. A c) rész már feltételes valószínűség, azt a valószínűségszámítás témakörében oldjuk meg.', show: [valasz('P ≈ <b>0,358</b>'), pontok('a korcsolyázók aránya 0,55: 1 pont + 0,55 · 0,65 ≈ 0,358: 1 pont')] },
    ] }, 2, '2. megoldás: az 55 százalék 65 százaléka'),
    ...BONT({ kicker: '3. feladat', title: 'Mennyi marad üresen?', steps: [
      KARTYA('A harmadik 2021 májusából. Egy teherautó raktere 2,4 méter széles, 2 méter magas és 7 méter hosszú. 24 centi átmérőjű, 7 méter hosszú henger alakú farönköket szállít. Az a) részben megmutatták, hogy 86 rönk fér el. A raktérnek hány százaléka marad üresen, ha 86 farönköt szállítanak?', 3, 2, '2021. május · emelt, II. rész, 9. b)', 4,
        'Egy teherautó raktere <b>2,4 m</b> széles, <b>2 m</b> magas és <b>7 m</b> hosszú. Ezzel a teherautóval olyan méretre vágott farönköket kell szállítani, amelyek forgáshenger alakúak, <b>24 cm</b> az átmérőjük, és <b>7 m</b> hosszúak. (Az a) részben igazolták: legfeljebb 86 farönk fér el.)\nb) A raktérnek hány százaléka marad üresen, ha <b>86</b> farönköt szállítanak?'),
      { say: 'A raktér térfogata 2,4-szer 2-szer 7, az 33,6 köbméter. Ez az alap.', show: sor('blue', '1', 'V<sub>raktér</sub> = 2,4 · 2 · 7 = 33,6 m³   (alap)') },
      { say: 'Egy rönk sugara 0,12 méter. A 86 rönk térfogata 86-szor 0,12 a négyzeten, szorozva pivel és 7-tel: kb. 27,2 köbméter.', show: sor('purple', '2', `V<sub>fa</sub> = 86 · ${N2('0,12')} · π · 7 ≈ 27,2 m³`) },
      { say: 'A kettő hányadosa kb. 0,81: a fa a raktér 81 százalékát tölti ki. Üresen marad 19 százalék.', show: sor('green', '3', `${T('27,2', '33,6')} ≈ 0,81   ⟶   üres: 100% − 81% = <b>19%</b>`) },
      { say: 'Ellenőrzés: 33,6-nak a 81 százaléka kb. 27,2.', show: ELL('33,6 · 0,81 ≈ 27,2 ✓') },
      { say: 'A raktér kb. 19 százaléka marad üresen. Ez 4 pont. Figyelj: a sugár 12 centi, és méterben 0,12. A 24-es átmérővel számolni a leggyakoribb hiba.', show: [valasz('kb. <b>19%</b> marad üresen'), pontok('raktér 33,6 m³: 1 pont + fa 27,2 m³: 1 pont + arány 0,81: 1 pont + 19%: 1 pont')] },
    ] }, 2, '3. megoldás: térfogatok aránya'),
    ...BONT({ kicker: '4. feladat', title: 'Esővíz a hordókban', steps: [
      KARTYA('A negyedik 2020 októberéből. Egy ház felülnézete 7-szer 4 méteres téglalap. A tetőről a csapadékot négy henger alakú hordó gyűjti, belső átmérőjük 40 centi, magasságuk 90 centi. Egy zivatarban 15 milliméter eső esett, és a tetőre hullott csapadék 95 százaléka összegyűlt a hordókban. Mindegyikben ugyanolyan magasan állt a víz. Milyen magasan?', 4, 2, '2020. október · emelt, II. rész, 7. a)', 5,
        'Ádám hétvégi házának felülnézete egy <b>7 m × 4 m</b>-es téglalap. A tetőre lehulló csapadékot az ereszcsatornák négy nagy, kezdetben üres (fedett) hordóba vezetik. A hordók forgáshenger alakúak, belső átmérőjük <b>40 cm</b>, magasságuk <b>90 cm</b>. Egy zivatar alkalmával <b>15 mm</b> csapadék hullott (minden vízszintes felületen 15 mm magasan állna az esővíz). A zivatar közben a tetőre lehullott csapadék <b>95%</b>-a összegyűlt a hordókban.\na) A zivatar után mindegyik hordóban ugyanolyan magasan állt a víz. Mekkora ez a magasság?'),
      { say: 'A csapadéknál a ház felülnézete számít: 7-szer 4, az 28 négyzetméter. 15 milliméter az 0,015 méter, így 28-szor 0,015, az 0,42 köbméter víz esett a tetőre.', show: sor('blue', '1', '28 m² · 0,015 m = 0,42 m³') },
      { say: 'Ennek 95 százaléka jutott a hordókba: 0,42-szer 0,95, az 0,399 köbméter. Egy hordóba ennek a negyede, kb. 0,1 köbméter.', show: [SZD('e', ['0,42 m³', '0,399 m³'], ['0,95'], { cim: ['a tetőre esett', 'a hordókban'], latszik: true }), sor('purple', '2', '0,399 : 4 ≈ 0,1 m³ hordónként')] },
      { say: 'Egy hordó alapterülete 0,2 a négyzeten szorozva pivel, kb. 0,126 négyzetméter. A térfogat az alapterület szorozva a magassággal: 0,126-szer h egyenlő 0,1. Osztunk 0,126-tal: h kb. 0,79 méter.', show: [sor('green', '3', `a hordó alapterülete:   ${N2('0,2')} · π ≈ 0,126 m²`), lev('0,126 · h', '0,1', ': 0,126'), lev('h', '<b>0,79</b>', 'méter', { jel: '≈' })] },
      { say: 'Ellenőrzés: 79 centi kevesebb, mint a hordó 90 centis magassága, tehát nem folyt túl.', show: ELL('79 cm &lt; 90 cm: a víz elfér a hordóban ✓') },
      { say: 'A víz kb. 79 centi magasan áll. Ez 5 pont.', show: [valasz('kb. <b>79 cm</b> magasan'), pontok('28 m²: 1 pont + 0,42 m³: 1 pont + 0,399 m³ (0,1 m³ hordónként): 1 pont + 0,126 m²: 1 pont + 79 cm: 1 pont')] },
    ] }, 2, '4. megoldás: 95 százalék a hordókban'),
    ...BONT({ kicker: '5. feladat', title: 'Akció, de haszonnal', steps: [
      KARTYA('Az ötödik egy gyakorló feladat. Egy kereskedő nettó 12 ezer forintért szerez be egy terméket, amelyre 27 százalék áfa jön. Később 20 százalékos akciót tervez, és azt szeretné, hogy az akció alatt is legalább 25 százalékos legyen a haszonkulcsa. Legalább mekkora bruttó listaárat adjon meg, egész forintra?', 5, 2, 'Gyakorló feladat', null,
        'Egy kereskedő egy terméket nettó <b>12 000 Ft</b>-ért szerez be; a termékre <b>27%</b> áfa vonatkozik. Később <b>20%</b>-os akciót tervez, és azt szeretné, hogy a haszonkulcsa az akció alatt is legalább <b>25%</b> legyen.\nLegalább mekkora bruttó listaárat adjon meg (egész forintra)? Hány százalékos ekkor az árrés az akció alatt?'),
      { say: 'A hasznot nettóban számoljuk. Az akciós nettó árnak legalább 12 ezerszer 1,25-nek, vagyis 15 ezer forintnak kell lennie.', show: sor('blue', '1', 'akciós nettó ár ≥ 12 000 · 1,25 = 15 000 Ft') },
      { say: 'Most visszafelé lépkedünk a szorzóláncon. Az akció előtti nettó listaár legyen x. x-szer 0,8 legalább 15 ezer. Osztunk 0,8-del: x legalább 18 750 forint.',
        show: [SZD('a', ['x', 'x · 0,8'], ['0,8'], { cim: ['nettó listaár', 'akciós nettó'], latszik: true }), LEGL('x · 0,8', '15 000', ': 0,8'), LEGL('x', '18 750', '· 1,27   (áfa)')] },
      { say: 'Jön rá az áfa: mindkét oldalt szorozzuk 1,27-tel. A bruttó listaár legalább 23 812,5 forint.', show: LEGL('1,27x', '23 812,5', 'Ft bruttó') },
      { say: 'Itt a kerekítés iránya számít! Ha lefelé kerekítenénk, a haszonkulcs egy hajszállal 25 százalék alá esne. Ezért felfelé kerekítünk: 23 813 forint.', show: sor('green', '2', 'legalább 23 812,5 Ft   ⟶   felfelé: <b>23 813 Ft</b>') },
      { say: 'Az árrés az akció alatt: a haszon 3000 forint, az akciós nettó ár 15 ezer. 3000 osztva 15 ezerrel, az 20 százalék.', show: [sor('blue', '3', `árrés: ${T('3000', '15 000')} = <b>20%</b>`), ELL('23 813 : 1,27 · 0,8 ≈ 15 000,3 ≥ 15 000 ✓')] },
      { say: 'A bruttó listaár legalább 23 813 forint, az árrés 20 százalék.', show: valasz('legalább <b>23 813 Ft</b>;   az árrés <b>20%</b>') },
    ] }, 2, '5. megoldás: visszafelé a láncon'),
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! 25 százalékos haszonkulcs vagy 25 százalékos árrés: melyik a drágább? Legyen a beszerzési ár most is 12 ezer forint.', show: sor('blue', '❓', '25% haszonkulcs   vs.   25% árrés   (B = 12 000 Ft)') },
      { say: 'Haszonkulccsal az alap a beszerzési ár: 12 ezerszer 1,25, az 15 ezer forint.', show: sor('purple', '1', 'haszonkulcs: E = 12 000 · 1,25 = 15 000 Ft') },
      { say: 'Árréssel az alap az eladási ár: a beszerzési ár az eladási ár 75 százaléka. Tehát 0,75-ször E egyenlő 12 ezer. Osztunk 0,75-tel: az eladási ár 16 ezer forint.', show: [sor('green', '2', 'árrés: a beszerzési ár az eladási ár 75%-a'), lev('0,75 · E', '12 000', ': 0,75'), lev('E', '16 000', 'Ft')] },
      { say: 'A 25 százalékos árrés a drágább! Az ugyanis 33,3 százalékos haszonkulcsnak felel meg.', show: valasz('a <b>25%-os árrés</b> a drágább (= 33,3% haszonkulcs)') },
    ] },
    ...BONT({ kicker: '6. feladat', title: 'A legelő valódi területe', steps: [
      KARTYA('A hatodik 2022 októberéből. Egy konvex négyszög alakú legelő három oldala AB egyenlő 126, BC 65, CD 80 méter, az ABC szög 122,5 fok, az ADC szög derékszög. A legelőt 0,9 hektárosnak hirdetik. Hány százalékkal nagyobb a valódi terület a meghirdetettnél?', 6, 3, '2022. október · emelt, II. rész, 6. a)', 6,
        'Egy ingatlanhirdetésben sík területen fekvő legelőt kínálnak eladásra. A legelő alakja konvex négyszög, ennek csúcsait jelölje A, B, C és D. A négyszög három oldala <b>AB = 126 m</b>, <b>BC = 65 m</b>, <b>CD = 80 m</b>, két szöge <b>ABC∢ = 122,5°</b> és <b>ADC∢ = 90°</b>.\nA legelőt <b>0,9 hektár</b> területűnek hirdeti az eladó.\na) Hány százalékkal nagyobb a legelő valódi területe a meghirdetettnél? (1 ha = 10 000 m²)'),
      { say: 'Az ötlet: az AC átló két háromszögre bontja a négyszöget. Az ABC háromszögben két oldal és a közbezárt szög adott, az ACD háromszög pedig derékszögű. A végén a valódi területet a meghirdetetthez viszonyítjuk.', show: sor('blue', '💡', 'AC átló ⟶ ABC (két oldal + szög) és ACD (derékszögű)      alap: a meghirdetett 0,9 ha') },
      { say: 'Az AC átló két háromszögre bontja a négyszöget. Az ABC háromszögben két oldal és a közbezárt szög adott: a terület 126-szor 65-ször szinusz 122,5 fok, per 2. Kb. 3454 négyzetméter.',
        show: [{ ...A.abra('g', LEGELO, 'a legelő vázlata, AC átlóval'), bal: true, w: 520 }, cs('g', { mutat: ['atlo'], szin: [['t1', 'kek']] }), sor('blue', '1', `T<sub>ABC</sub> = ${T('126 · 65 · sin 122,5°', '2')} ≈ 3454 m²`)] },
      { say: 'Az AC átló a koszinusztételből: AC a négyzeten egyenlő 126 a négyzeten plusz 65 a négyzeten mínusz 2-szer 126-szor 65-ször koszinusz 122,5 fok. Ez kb. 28 902. Gyököt vonunk: AC kb. 170 méter.', show: [AT('AC²', `${N2('126')} + ${N2('65')} − 2 · 126 · 65 · cos 122,5°`), AT('AC²', '28 902', '√', { jel: '≈' }), AT('AC', '170', 'm', { jel: '≈' })] },
      { say: 'Az ACD háromszög derékszögű, D-nél. Pitagorasz-tétellel AD a négyzeten egyenlő 170 a négyzeten mínusz 80 a négyzeten, az 22 500. Gyököt vonunk: AD egyenlő 150 méter.', show: [cs('g', { szin: [['t2', 'zold']] }), AT('AD²', `${N2('170')} − ${N2('80')}`, null, { uj: true }), AT('AD²', '22 500', '√'), AT('AD', '150', 'm')] },
      { say: 'Az ACD háromszög területe 150-szer 80 per 2, az 6000 négyzetméter.', show: sor('green', '2', `T<sub>ACD</sub> = ${T('150 · 80', '2')} = 6000 m²`) },
    ] }, 2, '6. megoldás: két háromszög'),
    { kicker: '6. feladat', title: '6. megoldás: a százalék', steps: [
      { say: 'A legelő területe 3454 plusz 6000, az 9454 négyzetméter, vagyis 0,9454 hektár.', show: sor('blue', '1', '3454 + 6000 = 9454 m² = 0,9454 ha') },
      { say: '„A meghirdetettnél nagyobb”: a meghirdetett 0,9 hektár az alap. 0,9454 osztva 0,9-del, kb. 1,05.', show: [SZD('t', ['0,9 ha', '0,9454 ha'], ['1,05'], { cim: ['meghirdetett', 'valódi'], latszik: true }), sor('green', '2', `${T('0,9454', '0,9')} ≈ 1,05   ⟶   kb. <b>5%</b>-kal nagyobb`)] },
      { say: 'Ellenőrzés: 0,9 hektár 105 százaléka 0,945 hektár, ez egyezik a kiszámolt 0,9454-del.', show: ELL('0,9 · 1,05 = 0,945 ≈ 0,9454 ✓') },
      { say: 'A legelő valódi területe kb. 5 százalékkal nagyobb a meghirdetettnél. Ez 6 pont.', show: [valasz('kb. <b>5%</b>-kal nagyobb'), telj(pontok('T<sub>ABC</sub> ≈ 3454 m²: 2 pont + AC ≈ 170 m: 1 pont + AD = 150 m: 1 pont + T<sub>ACD</sub> = 6000 m²: 1 pont + kb. 5%: 1 pont'))] },
      { say: 'A csapda a mértékegység: egy hektár 10 ezer négyzetméter. Aki 9454-et 0,9-del oszt, abszurd eredményt kap.', show: jegyzet('1 ha = 10 000 m²: a hányados előtt azonos mértékegység!') },
    ] },
    ...BONT({ kicker: '7. feladat', title: 'Jegyár és bevétel', steps: [
      KARTYA('Az utolsó feladat 2020 májusából való, két részből áll. Egy városban a vonaljegy 300 tallér, naponta átlagosan 100 ezer utazás van, és ezek kb. 10 százalékában nem váltanak jegyet. Minden 5 talléros áremelés 1000-rel csökkenti az utazások számát, és 1 százalékponttal növeli a bliccelők arányát. Az a) kérdés: mekkora lenne a napi bevétel 350 talléros jegyárnál?', 7, 2, '2020. május · emelt, II. rész, 9. a)', 4,
        'A vonaljegy ára jelenleg <b>300 tallér</b>. Az utazások száma naponta átlagosan <b>100 ezer</b>, ennek kb. <b>10%</b>-ában nem váltanak jegyet (bliccelnek). A hatástanulmány szerint a vonaljegy árának <b>5 talléros emelése</b> várhatóan <b>1000-rel csökkenti</b> a napi utazások számát, és <b>1 százalékponttal növeli</b> a bliccelések arányát (310 talléros jegyár esetén 98 000 utazás lenne, ennek 12%-a bliccelés). Ugyanez fordítva is igaz. A modell csak a 245 tallérnál drágább, de 455 tallérnál olcsóbb jegyárakat vizsgálta.\na) Mekkora lenne a napi bevétel a becslések alapján, ha <b>350 tallérra</b> emelnék a vonaljegyek árát?'),
      { say: '350 tallér az 50-nel több, vagyis 10 darab 5 talléros emelés. Az utazások száma 10 ezerrel csökken: 90 ezer.', show: sor('blue', '1', '350 − 300 = 50 = 10 · 5   ⟶   100 000 − 10 · 1000 = 90 000 utazás') },
      { say: 'A bliccelők aránya 10 százalékponttal nő: 10 százalékról 20 százalékra. Figyeld meg: százalékpont, tehát hozzáadunk! A 90 ezer 20 százaléka 18 ezer.', show: sor('purple', '2', 'bliccelés: 10% + 10 százalékpont = 20%      90 000 · 0,2 = 18 000') },
      { say: 'Jeggyel 72 ezren utaznak, a bevétel 72 ezerszer 350, az 25 millió 200 ezer tallér.', show: sor('green', '3', '90 000 − 18 000 = 72 000      72 000 · 350 = <b>25 200 000</b> tallér') },
      { say: 'Ellenőrzés: 90 ezernek a 80 százaléka valóban 72 ezer.', show: ELL('90 000 · 0,8 = 72 000 ✓') },
      { say: 'A napi bevétel 25,2 millió tallér lenne. Ez 4 pont.', show: [valasz('<b>25 200 000</b> tallér'), pontok('90 000 utazás: 1 pont + 18 000 bliccelés: 1 pont + 72 000 fizető: 1 pont + 25 200 000 tallér: 1 pont')] },
    ] }, 2, '7. a) megoldás: 350 talléros jegy'),
    { kicker: '7. feladat', title: 'Melyik jegyárnál maximális a bevétel?', steps: [
      { say: 'A b) kérdés 12 pontért: hány talléros jegyárnál lenne maximális a napi bevétel? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(7, 3, '2020. május · emelt, II. rész, 9. b)', 12, 'b) Hány talléros vonaljegy esetén lenne maximális a napi bevétel?')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Legyen x az 5 talléros változások száma. A jegyár 300 plusz 5x, az utazások száma 100 ezer mínusz 1000x. A modell miatt x egész, és mínusz 11-nél nagyobb, 31-nél kisebb.', show: sor('blue', '1', 'jegyár: 300 + 5x      utazás: 100 000 − 1000x      (−11 &lt; x &lt; 31, x egész)') },
      { say: 'A bliccelők aránya 10 plusz x százalék, tehát a fizetők aránya 90 mínusz x százalék. A fizetők száma 1000 mínusz 10x, szorozva 90 mínusz x-szel, kibontva 10x négyzet mínusz 1900x plusz 90 ezer.', show: [FV('fizetők', `(100 000 − 1000x) · ${T('90 − x', '100')}`, 'egyszerűsítés 100-zal'), FV('', '(1000 − 10x)(90 − x)', 'zárójelbontás'), FV('', `10${N2('x')} − 1900x + 90 000`)] },
      { say: 'A bevétel a fizetők száma szorozva a jegyárral. Kibontva: 50 x a köbön, mínusz 6500 x négyzet, mínusz 120 ezer x, plusz 27 millió.', show: [FV('f(x)', `(10${N2('x')} − 1900x + 90 000)(300 + 5x)`, 'zárójelbontás', { uj: true }), FV('', `50x<sup>3</sup> − 6500${N2('x')} − 120 000x + 27 000 000`)] },
    ] },
    { kicker: '7. feladat', title: '7. b) megoldás: a derivált zérushelyei', steps: [
      { say: 'Ez egy harmadfokú függvény: a maximumát deriválással keressük. A derivált 150 x négyzet mínusz 13 ezer x mínusz 120 ezer. Kiemelünk 50-et: 50-szer 3x négyzet mínusz 260x mínusz 2400.', show: [FV('f(x)', `50x<sup>3</sup> − 6500${N2('x')} − 120 000x + 27 000 000`, 'deriválás'), FV('f′(x)', `150${N2('x')} − 13 000x − 120 000`, '50 kiemelése'), FV('', `50(3${N2('x')} − 260x − 2400)`)] },
      { say: 'Hol nulla a derivált? Az 50-nel oszthatunk: 3x négyzet mínusz 260x mínusz 2400 egyenlő nulla. Jöhet a megoldóképlet.', show: [lev(`50(3${N2('x')} − 260x − 2400)`, '0', ': 50', { uj: true }), lev(`3${N2('x')} − 260x − 2400`, '0', 'megoldóképlet')] },
      { say: 'x egyenlő 260 plusz-mínusz gyök alatt 260 a négyzeten plusz 4-szer 3-szor 2400, osztva 6-tal. A gyök alatt 96 400 áll.', show: [lev('x<sub>1,2</sub>', T(`260 ± √(${N2('260')} + 4 · 3 · 2400)`, '2 · 3')), lev('x<sub>1,2</sub>', T('260 ± √96 400', '6'))] },
      { say: 'A két zérushely: x kb. mínusz 8,41 és kb. 95,08. Az utóbbi kívül esik a megengedett tartományon, mert x kisebb 31-nél.', show: [lev('x<sub>1</sub>', '−8,41', null, { jel: '≈' }), lev('x<sub>2</sub>', '95,08', 'nem lehet, mert x &lt; 31', { jel: '≈' })] },
    ] },
    { kicker: '7. feladat', title: '7. b) megoldás: a maximum', steps: [
      { say: 'Mínusz 8,41-nél a derivált pozitívból negatívba vált, ezért ott a függvénynek maximuma van.', show: sor('purple', '1', 'f′: + ⟶ −   ⟹   x ≈ −8,41-nél maximum') },
      { say: 'De x csak egész lehet! Ezért meg kell nézni a két szomszédos egészet: f mínusz 8 az 27 518 400, f mínusz 9 az 27 517 050. A mínusz 8 a jobb.', show: sor('green', '2', 'f(−8) = 27 518 400   &gt;   f(−9) = 27 517 050') },
      { say: 'x egyenlő mínusz 8: a jegyár 300 mínusz 40, vagyis 260 tallér. Ellenőrzés: ekkor 108 ezer utazás van, a bliccelés 2 százalék, a fizetők 105 840-en vannak, és 105 840-szer 260 valóban 27 518 400.', show: ELL('108 000 · 0,98 = 105 840 fizető;   105 840 · 260 = 27 518 400 ✓') },
      { say: 'A napi bevétel 260 talléros jegyárnál lenne maximális. Vagyis olcsóbb jeggyel több a bevétel! Ez 12 pont.', show: [valasz('<b>260 tallér</b>os jegyárnál'), telj(pontok('a bevételfüggvény felírása 7 pont + derivált és zérushely 2 pont + a maximum indoklása 1 pont + az egész helyek (−8, −9) vizsgálata és a válasz 2 pont'))] },
      { say: 'A tipikus hiba: a mínusz 8,41-et kerekíteni, és a két szomszédos egész helyet nem összehasonlítani. Itt szerencsére a kerekítés is mínusz 8-at adna, de az indoklásért pont jár.', show: jegyzet('Egész változónál: a két szomszédos egész helyen is számold ki az értéket!') },
    ] },
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Mindig keresd meg az alapot: meghirdetett terület, a raktér, a beszerzési ár.', show: sor('blue', '1', '„a meghirdetettnél”, „a raktérnek”, „a beszerzési árhoz”: ez az alap') },
      { say: 'Százalék és százalékpont: a bliccelők aránya százalékpontokkal nő, ott hozzáadunk.', show: sor('purple', '2', '+1 százalékpont: hozzáadás      +1%: szorzás 1,01-dal') },
      { say: 'A kerekítés irányát a feltétel dönti el: ha legalább kell, felfelé kerekíts.', show: sor('green', '3', '„legalább” ⟶ felfelé kerekítés') },
      { say: 'Ezeket a feladatokat korábbi videókban már megoldottuk: 2022 május 3. a) az 1.1-es emelt, 2020 május 8. a) és 2025 május 1. a) a 6.2-es emelt, 2025 május 5. a) a 6.3-as emelt videóban. A további gyakorláshoz: 2023 május 6. b), 2022 május 6. c).',
        show: jegyzet('Már megoldva: 2022. máj. 3. a) (1.1 E) · 2020. máj. 8. a), 2025. máj. 1. a) (6.2 E) · 2025. máj. 5. a) (6.3 E). Gyakorlásra: 2023. máj. 6. b) · 2022. máj. 6. c)') },
    ] },
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét emelt szintű feladatrész, 36 pont, és egy gyakorló feladat! Jöjjön a házi kihívás: egy termék árát p százalékkal felemelik, majd az új árat p százalékkal csökkentik. Így 9 százalékkal olcsóbb lesz, mint eredetileg. Mennyi p?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: 'Egy termék árát <b>p%</b>-kal felemelik, majd az új árat <b>p%</b>-kal csökkentik. Így a termék <b>9%</b>-kal olcsóbb lesz, mint eredetileg volt.\nMennyi p?' } },
      { say: 'Segítség: írd fel a két szorzót, és használd a nevezetes azonosságot.', show: jegyzet(`Tipp: (1 + ${T('p', '100')})(1 − ${T('p', '100')}) = 0,91`) },
      { say: 'Ezzel az emelt szintű százalékszámítás is a zsebedben van. Szia!', show: eredmeny('Megvan az emelt szintű százalékszámítás! 💪') },
    ] },
  ],
};
