// Érettségi · 7. Arány, százalék, pénzügyek · 7.2 Százalékszámítás · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/07-arany-szazalek-penzugy/02-szazalekszamitas (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták (saját számokkal); a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Visszatérő elem: a szorzó-doboz (régi érték → × q → új érték), ugyanez a feladatmegoldó és az emelt videókban.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const T = tort;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);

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

// ---- A százalékszámítás háromszöge: felül É, alul A és p% (letakarós módszer) ----
//   kulcsok: E, Al, P (színezhető tartományok)
const HAROM = (() => {
  const P = (k, d, x, y, s, m) => A.resz(k, `<path data-sz="" d="${d}" fill="#ffffff" stroke="${A.VON}" stroke-width="6" stroke-linejoin="round"/>` + A.tx(x, y, s, m));
  return A.svg(600, 420,
    P('E', 'M300 20L454.7 230H145.3Z', 300, 158, 'É', 76)
    + P('Al', 'M145.3 230H300V400H20Z', 200, 320, 'A', 70)
    + P('P', 'M300 230H454.7L580 400H300Z', 400, 320, 'p%', 62)
    , 440);
})();

// ---- Kördiagram: 40 diák kedvenc sportja (foci 14, kosár 10, úszás 6, tánc 10) ----
//   kulcsok: s1 … s4 (színezhetők), f1 … f4 (a fokok, rejtve)
const KOR = (() => {
  const cx = 250, cy = 250, r = 210, adat = [['foci', 14], ['kosár', 10], ['úszás', 6], ['tánc', 10]];
  const pont = (deg, rr) => [cx + rr * Math.cos((deg - 90) * Math.PI / 180), cy + rr * Math.sin((deg - 90) * Math.PI / 180)];
  let a0 = 0, b = '', fok = '';
  adat.forEach(([nev, db], i) => {
    const sz = db / 40 * 360, a1 = a0 + sz, [x0, y0] = pont(a0, r), [x1, y1] = pont(a1, r), [lx, ly] = pont(a0 + sz / 2, 128), [fx, fy] = pont(a0 + sz / 2, r + 52);
    b += A.resz('s' + (i + 1), `<path data-sz="" d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${sz > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="#ffffff" stroke="${A.VON}" stroke-width="5"/>`
      + A.tx(lx, ly - 22, nev, 38) + A.tx(lx, ly + 22, db + ' fő', 34, { c: '#5a6788' }));
    fok += A.resz('f' + (i + 1), A.tx(fx, fy, Math.round(sz) + '°', 38, { c: A.TON.red, halo: true }), true);
    a0 = a1;
  });
  return A.svg(500, 500, b + fok, 470);
})();

module.exports = {
  id: 'erettsegi_7_2_szazalekszamitas',
  course: 'Érettségi · 7. Arány, százalék, pénzügyek',
  lesson: 'Százalékszámítás',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a százalékszámításról lesz szó: az érettségi egyik legbiztosabb pontforrásáról.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy pulóver árát 20 százalékkal felemelik, majd az új árat 20 százalékkal leszállítják. Visszakapod az eredeti árat? Gondold végig!',
      show: [{ t: 'emoji', e: '🧥', at: 0.15 }, { t: 'iras', text: '+20%, majd −20% = ?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Sokan rávágják, hogy igen. A videóban kiderül, igazuk van-e.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: alap, százalékláb és százalékérték, a szorzó, a visszaszámolás, az egymás utáni változások, a százalékpont, és az áfa meg az akciók.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Alap, százalékláb, százalékérték', szo: 'alap' },
        { html: 'A szorzó és a visszaszámolás', szo: 'szorzó' },
        { html: 'Egymás utáni változások', szo: 'egymás utáni' },
        { html: 'Százalékpont, áfa, akciók', szo: 'százalékpont' }] } },
    { say: 'Füzetet, tollat, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 7. Arány, százalék, pénzügyek · 7.2', title: 'Százalékszámítás', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A százalékszámítás szinte minden évben ott van az érettségin, sokszor kétszer is.', show: kiemelt('blue', 'Szinte minden évben', '13 középszintű feladatsorból 11-ben szerepelt.') },
      { say: 'Az első részben 2-3 pontos alapfeladat: árengedmény, áfa, visszaszámolás az eredeti árra.', show: sor('green', '1', 'I. rész: árengedmény, áfa, visszaszámolás – 2–3 pont') },
      { say: 'A második részben egy nagyobb szöveges feladat része: statisztika, diagram, vasúti jegyek, sorozatok.', show: sor('purple', '2', 'II. rész: egy nagyobb feladat része (diagram, szöveges feladat)') },
      { say: 'A legtöbb pont azon vész el, hogy rossz mennyiséget veszel alapnak. Ma megtanulod, hogyan ismered fel a jót.', show: jegyzet('A leggyakoribb pontvesztés: rossz az alap!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Alap, százalékláb, százalékérték', steps: [
      { say: 'Egy mennyiség 1 százaléka a mennyiség századrésze. Így a 15 százalék 0,15, a 100 százalék 1, a 120 százalék 1,2.',
        show: [{ ...A.abra('h', HAROM, 'háromszög: felül É, alul A és p%'), bal: true, w: 440 }, sor('blue', '%', `1% = ${T('1', '100')} = 0,01      15% = 0,15      120% = 1,2`)] },
      { say: 'Három mennyiség kapcsolódik össze. Az alap az egész, amihez viszonyítunk: ez mindig a 100 százalék.', show: [cs('h', { szin: [['Al', 'kek']] }), sor('blue', 'A', '<b>alap</b>: az egész, amihez viszonyítunk (100%)')] },
      { say: 'A százalékláb megmondja, hány századrészét vesszük. A százalékérték pedig ennek a résznek a nagysága.', show: [cs('h', { szin: [['P', 'sarga'], ['E', 'zold']] }), sor('amber', 'p', '<b>százalékláb</b>: hány század      <b>É</b>: a rész nagysága')] },
      { say: 'Az alapképlet: a százalékérték egyenlő az alap szorozva p század. Például 800 forint 15 százaléka: 800-szor 0,15, az 120 forint.', show: sor('green', '1', `É = A · ${T('p', '100')}          800 · 0,15 = 120 Ft`) },
      { say: 'Ha az alap a kérdés, letakarod az A-t: a százalékérték osztva p századdal. 120 osztva 0,15-tel, az 800.', show: [cs('h', { szin: [['Al', 'piros']] }), sor('blue', '2', `A = É : ${T('p', '100')}          120 : 0,15 = 800 Ft`)] },
      { say: 'Ha a százalékláb a kérdés: a rész osztva az egésszel, szorozva százzal. 120 osztva 800-zal, az 0,15, vagyis 15 százalék.', show: [cs('h', { szin: [['Al', 'kek'], ['P', 'piros']] }), sor('purple', '3', `p% = ${T('É', 'A')} · 100%          ${T('120', '800')} = 0,15 = 15%`)] },
    ] },
    // 4
    { kicker: 'Alapok', title: 'Melyik az alap?', steps: [
      { say: 'Az alap mindig az, amihez viszonyítunk. A szövegben a birtokos szerkezet és a -nál, -nél rag árulja el.', show: kiemelt('purple', 'Az alap nyomában', '„a <b>fizetésének</b> 15%-a”      „a <b>tavalyi ár</b> 120%-a”      „hány százalékkal több, mint <b>B</b>” / „<b>B-nél</b>”') },
      { say: 'Egy 28 fős osztályban 7-en szemüvegesek. Hány százalékuk szemüveges? Az egész az osztály, tehát 7 osztva 28-cal, az 0,25, vagyis 25 százalék.', show: sor('blue', '1', `${T('7', '28')} = 0,25 = <b>25%</b>      (alap: az osztály, 28 fő)`) },
      { say: 'Egy másik osztályban 12 fiú van, ez az osztály 40 százaléka. Hányan járnak az osztályba? Itt a 12 a rész, az alap a kérdés: A-szor 0,4 egyenlő 12. Mindkét oldalt elosztjuk 0,4-del: A egyenlő 30.', show: [lev('A · 0,4', '12', ': 0,4'), lev('A', '30', 'fő')] },
      { say: 'Ellenőrizd mindig: 30-nak a 40 százaléka valóban 12.', show: ELL('30 · 0,4 = 12 ✓') },
      { say: 'Ha nem tudod, melyik szám az alap, kérdezd meg: minek a része ez a szám? Az az egész, az a 100 százalék.', show: jegyzet('Kérdezd meg: <b>minek</b> a része? Az az alap, az a 100%.') },
    ] },
    // 5
    { kicker: 'A szorzó', title: 'Növelés és csökkentés szorzóval', steps: [
      { say: 'Ha egy ár 15 százalékkal nő, nem kell két lépésben számolni. Az új ár a régi 115 százaléka, vagyis 1,15-szöröse. Ez a szorzó.',
        show: [SZD('d', ['32 000 Ft', '36 800 Ft'], ['1,15']), sor('blue', '+', `+15%   ⟶   100% + 15% = 115%   ⟶   szorzó: <b>1,15</b>`)] },
      { say: 'Egy 32 ezer forintos telefon ára 15 százalékkal nő: 32 ezerszer 1,15, az 36 800 forint. Egyetlen szorzás!', show: [cs('d', { mutat: ['n1', 'b1'] }), sor('green', '1', '32 000 · 1,15 = 36 800 Ft')] },
      { say: 'Csökkenésnél kivonod a 100-ból: 25 százalékos csökkenés után 75 százalék marad, a szorzó 0,75. Egy 18 ezer forintos cipő így 13 500 forint lesz.', show: sor('red', '−', `−25%   ⟶   100% − 25% = 75%   ⟶   18 000 · <b>0,75</b> = 13 500 Ft`) },
      { say: 'Az általános szabály: p százalékos növekedésnél a szorzó 1 plusz p század, csökkenésnél 1 mínusz p század.', show: eredmeny(`+p%: szorzó  1 + ${T('p', '100')}          −p%: szorzó  1 − ${T('p', '100')}`) },
      { say: 'Néhány szorzót érdemes fejből tudni. Plusz 10 százalék: 1,1. Plusz 27 százalék: 1,27. Mínusz 15 százalék: 0,85. Plusz 100 százalék: 2, ez a duplázás. Mínusz 50 százalék: 0,5, ez a felezés.',
        show: telj(kiemelt('amber', 'Gyakori szorzók', '+10% → 1,1      +27% → 1,27      +100% → 2      −15% → 0,85      −30% → 0,7      −50% → 0,5')) },
    ] },
    // 6
    { kicker: 'A szorzó', title: 'A szorzó visszafelé olvasva', steps: [
      { say: 'Fordítva is működik: ha a végén azt kapod, hogy az új érték a régi 1,34-szerese, akkor a változás 1,34 mínusz 1, vagyis plusz 34 százalék.', show: sor('blue', '1', 'szorzó 1,34   ⟶   1,34 − 1 = 0,34   ⟶   <b>+34%</b>') },
      { say: 'Ha a szorzó 0,72, akkor 0,72 mínusz 1, az mínusz 0,28: ez 28 százalékos csökkenés.', show: sor('red', '2', 'szorzó 0,72   ⟶   0,72 − 1 = −0,28   ⟶   <b>−28%</b>') },
      { say: 'És a csapda: ha a szorzó 2,5, az nem 250 százalékos növekedés, hanem 150 százalékos! Az új érték a régi 250 százaléka, de 150 százalékkal több.', show: sor('purple', '3', 'szorzó 2,5   ⟶   2,5 − 1 = 1,5   ⟶   <b>+150%</b>  (nem +250%!)') },
      { say: 'Jegyezd meg: a szorzóból mindig vonj ki egyet, és úgy olvasd le a változást.', show: eredmeny('változás = (szorzó − 1) · 100%') },
    ] },
    // 7
    { kicker: 'Visszaszámolás', title: 'Vissza az eredeti árhoz', steps: [
      { say: 'Az érettségi egyik kedvenc kérdése: egy kabátot 25 százalékos engedménnyel 18 ezer forintért adnak. Mennyi volt az eredeti ára?',
        show: [SZD('v', ['?', '18 000 Ft'], ['0,75'], { vissza: true, cim: ['eredeti ár', 'akciós ár'] }), sor('blue', '❓', '25% engedmény után 18 000 Ft. Mennyi volt az eredeti ár?')] },
      { say: 'Legyen az eredeti ár x, ez az alap, a 100 százalék. Ezt szorozták 0,75-tel, és lett 18 ezer: x-szer 0,75 egyenlő 18 ezer.', show: [cs('v', { mutat: ['n1', 'b1'] }), lev('x · 0,75', '18 000', ': 0,75')] },
      { say: 'Visszafelé a szorzás ellentétét végezzük: mindkét oldalt elosztjuk a szorzóval. 18 ezer osztva 0,75-tel, x egyenlő 24 ezer forint.', show: [cs('v', { mutat: ['vissza'] }), lev('x', '<b>24 000</b>', 'Ft, az eredeti ár')] },
      { say: 'Ellenőrzés: 24 ezernek a 75 százaléka valóban 18 ezer.', show: ELL('24 000 · 0,75 = 18 000 ✓') },
      { say: 'A tipikus hiba: valaki a 18 ezerhez hozzáad 25 százalékot, és 22 500 jön ki. De akkor a 25 százalékos engedmény után 16 875 lenne az ár, nem 18 ezer! Az engedményt az eredeti árból számolták, nem az akciósból.',
        show: sor('red', '✗', '18 000 · 1,25 = 22 500?   Ellenőrzés: 22 500 · 0,75 = 16 875 ≠ 18 000 ✗') },
      { say: 'A szabály: visszafelé mindig oszd el a szorzóval, és szorozz vissza ellenőrzésképpen.', show: eredmeny('eredeti = új érték : szorzó') },
    ] },
    // 8
    { kicker: 'Láncban', title: 'Egymás utáni változások', steps: [
      { say: 'És itt a videó eleji kérdés! A pulóver ára 20 százalékkal nő, majd 20 százalékkal csökken. Legyen az ára 10 ezer forint.',
        show: [SZD('l', ['10 000 Ft', '12 000 Ft', '9600 Ft'], ['1,2', '0,8'], { bw: 260, cim: ['eredeti', '+20% után', '−20% után'] }), sor('blue', '❓', '+20%, majd −20%: visszakapjuk az eredeti árat?')] },
      { say: 'Az emelés után 12 ezer forint.', show: [cs('l', { mutat: ['n1', 'b1'] }), sor('blue', '1', '10 000 · 1,2 = 12 000 Ft')] },
      { say: 'A leszállítás viszont már a 12 ezerből számolódik! Ennek a 20 százaléka 2400 forint, és 9600 forint marad.', show: [cs('l', { mutat: ['n2', 'b2'] }), sor('red', '2', '12 000 · 0,8 = 9600 Ft')] },
      { say: 'Szorzókkal egyetlen lépés: 1,2-szer 0,8, az 0,96. Az ár a régi 96 százaléka lett, vagyis 4 százalékkal olcsóbb, mint az elején.', show: sor('green', '3', '1,2 · 0,8 = 0,96   ⟶   0,96 − 1 = −0,04   ⟶   <b>−4%</b>') },
      { say: 'Tehát nem kapod vissza az eredeti árat: 4 százalékkal olcsóbb lesz. Egymás utáni változásnál a szorzókat összeszorozzuk, a százalékokat nem adjuk össze!', show: valasz('Nem: <b>4%-kal olcsóbb</b> lesz (1,2 · 0,8 = 0,96)') },
      { say: 'A sorrend mindegy, mert a szorzás felcserélhető: 0,8-szor 1,2 is 0,96.', show: jegyzet('Szorzók láncban: q<sub>1</sub> · q<sub>2</sub> · … ; a sorrend felcserélhető.') },
    ] },
    // 9
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Három rövid kérdés. a) Egy 8000 forintos könyv ára 15 százalékkal nő. Mennyi az új ár? b) 30 százalékos engedménnyel 5600 forintért adnak egy táskát. Mennyi volt az eredeti ára? c) Egy árat 25 százalékkal emelnek, majd 20 százalékkal csökkentenek. Hogyan változott? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'a)  Egy 8000 Ft-os könyv ára 15%-kal nő. Mennyi az új ár?\nb)  30%-os engedménnyel 5600 Ft egy táska. Mennyi volt az eredeti ára?\nc)  Egy árat 25%-kal emelnek, majd 20%-kal csökkentenek. Hány %-kal változott?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a szorzó 1,15: 8000-szer 1,15, az 9200 forint.', show: sor('blue', 'a', '8000 · 1,15 = <b>9200 Ft</b>') },
      { say: 'A b) részben visszafelé számolunk: a szorzó 0,7, tehát x-szer 0,7 egyenlő 5600. Osztunk 0,7-del: x egyenlő 8000 forint. Ellenőrzés: 8000-szer 0,7 valóban 5600.', show: [lev('x · 0,7', '5600', ': 0,7'), lev('x', '<b>8000</b>', 'Ft'), ELL('8000 · 0,7 = 5600 ✓')] },
      { say: 'A c) rész meglepő: 1,25-ször 0,8 pontosan 1. Itt tényleg visszajön az eredeti ár! Mert a 25 százalékos emelés után a 20 százalék éppen annyi, amennyivel nőtt.', show: sor('purple', 'c', '1,25 · 0,8 = <b>1</b>   ⟶   nem változott') },
      { say: 'Látod? Nem a két százalék egyenlősége számít, hanem a szorzók szorzata.', show: jegyzet('A szorzók szorzata dönt: 1,2 · 0,8 = 0,96, de 1,25 · 0,8 = 1.') },
    ] },
    // 10
    { kicker: 'Csapda', title: 'Százalék vagy százalékpont?', steps: [
      { say: 'Egy párt támogatottsága 20 százalékról 25 százalékra nőtt. Hány százalékkal nőtt? Erre két különböző válasz is jó lehet, attól függ, mit kérdeznek.', show: sor('blue', '❓', 'támogatottság: 20%   ⟶   25%') },
      { say: 'A százalékpont a két százalékos adat különbsége: 25 mínusz 20, az 5 százalékpont.', show: sor('green', '1', '<b>százalékpont</b>: különbség   25 − 20 = <b>5 százalékpont</b>') },
      { say: 'A százalékos változás viszont a régi értékhez viszonyít: 5 osztva 20-szal, az 0,25. A támogatottság 25 százalékkal nőtt.', show: sor('purple', '2', `<b>százalékos változás</b>: ${T('25 − 20', '20')} = 0,25 = <b>25%</b>`) },
      { say: 'Fordítva is: ha a munkanélküliség 8 százalékról 6 százalékra csökken, az 2 százalékpontos csökkenés, de 2 osztva 8-cal, vagyis 25 százalékos.', show: sor('red', '3', `8% ⟶ 6%:   −2 százalékpont,   de   ${T('2', '8')} = 25%-os csökkenés`) },
      { say: 'A kérdés szava dönt: százalékpont, akkor kivonsz. Százalék, akkor osztasz a régi értékkel.', show: eredmeny('„hány százalékponttal?” ⟶ kivonás      „hány százalékkal?” ⟶ osztás a régivel') },
    ] },
    // 11
    { kicker: 'Áfa', title: 'Nettó ár, áfa, bruttó ár', steps: [
      { say: 'Az áfa, vagyis az általános forgalmi adó, a nettó árra rakódik rá. Magyarországon általában 27 százalék. A nettó ár az alap, a 100 százalék.', show: kiemelt('blue', 'Az áfa alapja a nettó ár', 'bruttó = nettó · 1,27          nettó = bruttó : 1,27          áfa = bruttó − nettó') },
      { say: 'Egy 40 ezer forint nettó árú termék bruttó ára 40 ezerszer 1,27, az 50 800 forint. Az áfa 10 800 forint.', show: sor('blue', '1', '40 000 · 1,27 = <b>50 800 Ft</b>      áfa: 10 800 Ft') },
      { say: 'Visszafelé: egy termék bruttó ára 63 500 forint. Mennyi a nettó ár? Legyen a nettó ár x: x-szer 1,27 egyenlő 63 500. Osztunk 1,27-tel: x egyenlő 50 ezer forint. Az áfa 13 500 forint.', show: [SZD('a', ['50 000 Ft', '63 500 Ft'], ['1,27'], { cim: ['nettó', 'bruttó'], latszik: true }), lev('x · 1,27', '63 500', ': 1,27'), lev('x', '<b>50 000</b>', 'Ft nettó;   áfa: 13 500 Ft')] },
      { say: 'Ellenőrzés: 50 ezerszer 1,27 valóban 63 500.', show: ELL('50 000 · 1,27 = 63 500 ✓') },
      { say: 'A csapda: a bruttó árból 27 százalékot levonni hibás! 63 500-szor 0,73 csak 46 355. Mert a 27 százalék a nettó árra vonatkozik, a bruttónak csak kb. 21,3 százaléka.',
        show: sor('red', '✗', `63 500 · 0,73 = 46 355 ✗      a bruttó ár áfatartalma: ${T('27', '127')} ≈ 21,3%`) },
    ] },
    // 12
    { kicker: 'Akciók', title: 'Akciók és kedvezmények', steps: [
      { say: 'Az akcióknál is szorzókkal dolgozunk. Egy boltban minden 30 százalékkal olcsóbb, és a pénztárnál még 10 százalék kedvezmény jár. Ez 40 százalék?', show: sor('blue', '❓', '−30%, majd a pénztárnál még −10%: összesen −40%?') },
      { say: 'Nem! A második kedvezmény már a leárazott árból jár. 0,7-szer 0,9, az 0,63. Az ár 63 százaléka marad: ez összesen 37 százalék kedvezmény.', show: sor('green', '1', '0,7 · 0,9 = 0,63   ⟶   összesen <b>37%</b> kedvezmény (nem 40%)') },
      { say: 'A mennyiségi akció: „kettőt fizet, hármat visz”. Három darabért kettő árát fizeted, egy darab tehát az ár kétharmadába kerül.', show: sor('purple', '2', `„2-t fizet, 3-at visz”:   ${T('2', '3')} ≈ 0,667   ⟶   kb. <b>33,3%</b> kedvezmény`) },
      { say: 'Melyik jobb: ha elengedik az áfát, vagy ha 25 százalék kedvezményt kapsz? Az áfa elengedése csak 27 per 127, kb. 21,3 százalék kedvezmény. A 25 százalék a jobb!', show: sor('amber', '3', 'áfa elengedése: kb. 21,3%      25% kedvezmény: <b>jobb</b>') },
      { say: 'Mindig írd fel a szorzókat, és szorozd össze őket. A kedvezményeket ne add össze!', show: jegyzet('Kedvezmények láncban: a szorzókat <b>szorozd</b>, ne a százalékokat add össze!') },
    ] },
    // 13
    { kicker: 'Összehasonlítás', title: 'Hány százalékkal több, hány százalékkal kevesebb?', steps: [
      { say: 'Az egyik tablet 150 ezer, a másik 200 ezer forint. Hány százalékkal drágább a második az elsőnél? Az elsőnél, tehát az első az alap.', show: sor('blue', '1', `drágább, mint az első:   ${T('200 000 − 150 000', '150 000')} = ${T('50 000', '150 000')} ≈ <b>33,3%</b>`) },
      { say: 'És hány százalékkal olcsóbb az első a másodiknál? Most a második az alap: 50 ezer osztva 200 ezerrel, az csak 25 százalék.', show: sor('purple', '2', `olcsóbb, mint a második:   ${T('50 000', '200 000')} = <b>25%</b>`) },
      { say: 'Ugyanaz az 50 ezer forint különbség, mégis két különböző százalék, mert más az alap.', show: eredmeny('Ugyanaz a különbség, más alap ⟶ más százalék!') },
      { say: 'Néhány pár, amit érdemes tudni: plusz 25 százalék oda, mínusz 20 vissza. Plusz 50 oda, mínusz 33,3 vissza. Plusz 100 oda, mínusz 50 vissza.', show: telj(kiemelt('amber', 'Oda és vissza', '+25% ↔ −20%          +50% ↔ −33,3%          +100% ↔ −50%')) },
    ] },
    // 14
    { kicker: 'Diagramok', title: 'Százalékok diagramon', steps: [
      { say: 'A második részben gyakran kérnek kördiagramot. Egy osztály 40 tanulóját kérdezték a kedvenc sportjukról.',
        show: [{ ...A.abra('k', KOR, 'kördiagram: foci 14, kosár 10, úszás 6, tánc 10 fő'), bal: true, w: 470 }, sor('blue', '📊', '40 tanuló: foci 14, kosár 10, úszás 6, tánc 10')] },
      { say: 'A foci: 14 osztva 40-nel, az 0,35, vagyis 35 százalék.', show: [cs('k', { szin: [['s1', 'kek']] }), sor('blue', '1', `foci: ${T('14', '40')} = 0,35 = <b>35%</b>`)] },
      { say: 'A kördiagramon a teljes kör 360 fok, ez a 100 százalék. Egy százalék tehát 3,6 fok. A foci körcikke 35-ször 3,6, az 126 fok.', show: [cs('k', { mutat: ['f1'] }), sor('green', '2', '100% = 360°   ⟶   1% = 3,6°      35% ⟶ 35 · 3,6° = <b>126°</b>')] },
      { say: 'Ugyanígy: az úszás 6 fő, 15 százalék, 54 fok. A kosár és a tánc 25-25 százalék, 90-90 fok.', show: [cs('k', { mutat: ['f2', 'f3', 'f4'], szin: [['s3', 'zold'], ['s2', 'sarga'], ['s4', 'lila']] }), sor('purple', '3', 'úszás: 15% ⟶ 54°      kosár, tánc: 25% ⟶ 90°')] },
      { say: 'Ellenőrzés: a szögek összege 126 plusz 90 plusz 54 plusz 90, az 360 fok.', show: ELL('126° + 90° + 54° + 90° = 360° ✓') },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: egymás utáni változásnál a százalékok összeadása.', show: sor('red', '1', '+20%, majd −20% ≠ 0%      ⟶   a szorzókat szorozd: 0,96') },
      { say: 'A második: visszaszámolásnál levonod ugyanannyi százalékot. Visszafelé mindig oszd el a szorzóval!', show: sor('red', '2', 'bruttó → nettó:   : 1,27,   nem · 0,73') },
      { say: 'A harmadik: rossz az alap. Hány százalékkal több, mint B: ott B az alap.', show: sor('red', '3', '„több, mint B” / „B-nél” ⟶ B az alap') },
      { say: 'A negyedik: a százalék és a százalékpont összekeverése.', show: sor('red', '4', '20% → 25%:   5 százalékpont,   de 25%-os növekedés') },
      { say: 'Az ötödik: a kerekítés. Pénzt forintra kerekíts, de csak a végén! A közbülső eredményeket ne kerekítsd, mert elcsúszik a végeredmény.', show: sor('red', '5', 'kerekítés csak a <b>végén</b>; pénz: forintra (vagy ahogy a feladat kéri)') },
      { say: 'És mindegyiket elkapja egy visszaszorzás!', show: jegyzet('Minden eredményt ellenőrizz visszaszorzással!') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! a) Egy termék bruttó ára 31 750 forint. Mennyi a nettó ár és az áfa? b) Egy párt támogatottsága 30 százalékról 36 százalékra nőtt. Hány százalékponttal, és hány százalékkal? c) Egy ház ára 20 százalékkal több, mint egy másiké. Hány százalékkal olcsóbb a másik? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Egy termék bruttó ára 31 750 Ft (27% áfa). Mennyi a nettó ár és az áfa?\nb)  Egy párt támogatottsága 30%-ról 36%-ra nőtt. Hány százalékponttal, és hány százalékkal?\nc)  Az A ház 20%-kal drágább a B háznál. Hány százalékkal olcsóbb B az A-nál?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a nettó ár x: x-szer 1,27 egyenlő 31 750. Osztunk 1,27-tel: a nettó ár 25 ezer forint, az áfa 6750 forint. Ellenőrzés: 25 ezerszer 1,27 valóban 31 750.', show: [lev('x · 1,27', '31 750', ': 1,27'), lev('x', '<b>25 000</b>', 'Ft nettó;   áfa: <b>6750 Ft</b>'), ELL('25 000 · 1,27 = 31 750 ✓')] },
      { say: 'A b) részben: 36 mínusz 30, az 6 százalékpont. 6 osztva 30-cal, az 0,2, vagyis 20 százalék.', show: sor('green', 'b', `<b>6 százalékpont</b>,      ${T('6', '30')} = 0,2 = <b>20%</b>`) },
      { say: 'A c) részben legyen a B háza 100. Akkor az A-é 120. A különbség 20, és most az A az alap: 20 osztva 120-szal, kb. 16,7 százalék.', show: sor('purple', 'c', `B = 100, A = 120:   ${T('20', '120')} ≈ <b>16,7%</b>-kal olcsóbb`) },
      { say: 'Ha a c) részben 20 százalék jött ki, rossz volt az alap!', show: jegyzet('20%-kal drágább, de csak 16,7%-kal olcsóbb: más az alap!') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az alap az egész, amihez viszonyítunk, ez a 100 százalék.', show: sor('blue', '1', `É = A · ${T('p', '100')}      alap: amihez viszonyítunk`) },
      { say: 'Minden változás egy szorzás: növelésnél 1 plusz p század, csökkenésnél 1 mínusz p század. Visszafelé osztunk a szorzóval.', show: sor('purple', '2', 'új = régi · szorzó      régi = új : szorzó') },
      { say: 'Egymás utáni változásnál a szorzókat összeszorozzuk. Százalékpont: kivonás, százalék: osztás a régivel.', show: sor('green', '3', 'láncban: q<sub>1</sub> · q<sub>2</sub>      százalékpont: különbség') },
      { say: 'Az áfa a nettó árra jön: szorzás vagy osztás 1,27-tel.', show: sor('amber', '4', 'bruttó = nettó · 1,27') },
      { say: 'A következő videóban igazi érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Szorzó, visszaszorzás, és jöhetnek a feladatok! 💪') },
    ] },
  ],
};
