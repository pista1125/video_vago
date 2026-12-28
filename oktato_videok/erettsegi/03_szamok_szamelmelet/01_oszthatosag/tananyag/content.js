// Érettségi · 3. Számok és számelmélet · 3.1 Oszthatóság, prímek, LNKO és LKKT · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/03-szamok-szamelmelet/01-oszthatosag (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });

// A 36 osztópárjai: a dobozok (b0 … b8) és az íves párok (u0 … u3), a 6 · 6 felirata (u4)
const OSZTOK = [1, 2, 3, 4, 6, 9, 12, 18, 36];
function osztoparok() {
  const s = 150, top = 330, bh = 100, W = OSZTOK.length * s + 20, X = (i) => 10 + i * s + s / 2;
  let b = '';
  OSZTOK.forEach((v, i) => { b += A.resz('b' + i, `<rect data-sz="" x="${X(i) - s / 2 + 8}" y="${top}" width="${s - 16}" height="${bh}" rx="16" fill="#fff" stroke="${A.VON}" stroke-width="5"/>` + A.tx(X(i), top + bh / 2 + 2, v, 54), true); });
  const H = [270, 205, 140, 75], TN = [A.TON.blue, A.TON.green, A.TON.purple, A.TON.amber];
  H.forEach((h, p) => { const i = p, j = 8 - p, y = top - 8, c = y - h * 4 / 3;
    b += A.resz('u' + p, A.huz(`M${X(i)} ${y}C${X(i)} ${c} ${X(j)} ${c} ${X(j)} ${y}`, TN[p], 6) + A.tx(X(4), y - h - 24, `${OSZTOK[i]} · ${OSZTOK[j]}`, 40, { c: TN[p], halo: true }), true); });
  b += A.resz('u4', A.tx(X(4), top + bh + 44, '6 · 6', 40, { c: A.TON.red }), true);
  return A.svg(W, top + bh + 80, b);
}

// A kabócák és a ragadozó: három idősáv 0-tól 80 évig (fent a ragadozó, középen a 12, lent a 13 éves kabóca). Kulcsok: s6, s13, s12 (sáv), d6, d13, d12 (évek), x78, x12 (találkozások)
function kabocak() {
  const L = 230, R = 1620, X = (v) => L + v * (R - L) / 80, Y = { 6: 95, 12: 235, 13: 375 };
  const NEV = { 6: '🐦 6 évente', 13: '🦗 13 évente', 12: '🦗 12 évente' }, SZ = { 6: A.TON.red, 13: A.TON.green, 12: A.TON.purple };
  let b = '';
  [6, 12, 13].forEach((k) => { const y = Y[k];
    b += A.resz('s' + k, `<path d="M${X(0)} ${y}H${X(80)}" stroke="#a9b6d8" stroke-width="5"/>` + A.tx(20, y, NEV[k], 38, { a: 'start', c: SZ[k] }), k === 12);
    let d = '';
    for (let v = k; v <= 80; v += k) d += `<circle cx="${X(v)}" cy="${y}" r="13" fill="${SZ[k]}"/>` + A.tx(X(v), y - 50, v, 30, { c: SZ[k] });
    b += A.resz('d' + k, d, true); });
  const gyuru = (v, y1, y2) => `<path d="M${X(v)} ${y1 + 25}V${y2 - 66}" stroke="${A.TON.amber}" stroke-width="5" stroke-dasharray="12 9"/><circle cx="${X(v)}" cy="${y1}" r="25" fill="none" stroke="${A.TON.amber}" stroke-width="6"/><circle cx="${X(v)}" cy="${y2}" r="25" fill="none" stroke="${A.TON.amber}" stroke-width="6"/>`;
  b += A.resz('x78', gyuru(78, Y[6], Y[13]), true);
  let t12 = ''; for (let v = 12; v <= 72; v += 12) t12 += gyuru(v, Y[6], Y[12]);
  b += A.resz('x12', t12, true);
  return A.svg(1660, 430, b);
}

// 48 cm × 60 cm-es lap (9 px = 1 cm). Kulcsok: r (a vágások), c (12 cm felirat), n (a négyzetek sorszáma)
function lap() {
  const x0 = 110, y0 = 80, k = 9, w = 60 * k, h = 48 * k, q = 12 * k;
  let b = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#fff6dc" stroke="${A.VON}" stroke-width="6"/>`
    + A.tx(x0 + w / 2, y0 - 38, '60 cm', 42, { c: A.TON.blue }) + `<text x="${x0 - 40}" y="${y0 + h / 2}" font-size="42" text-anchor="middle" dominant-baseline="central" fill="${A.TON.blue}" transform="rotate(-90 ${x0 - 40} ${y0 + h / 2})">48 cm</text>`;
  let d = ''; for (let i = 1; i < 5; i++) d += `M${x0 + i * q} ${y0}V${y0 + h}`; for (let j = 1; j < 4; j++) d += `M${x0} ${y0 + j * q}H${x0 + w}`;
  b += A.resz('r', A.huz(d, A.TON.red, 5), true);
  b += A.resz('c', A.tx(x0 + q / 2, y0 + h + 36, '12 cm', 38, { c: A.TON.red }), true);
  let n = ''; for (let i = 0; i < 20; i++) n += A.tx(x0 + (i % 5 + 0.5) * q, y0 + (Math.floor(i / 5) + 0.5) * q + 2, i + 1, 42, { c: '#5a6788' });
  b += A.resz('n', n, true);
  return A.svg(x0 + w + 30, y0 + h + 70, b, 540);
}

const L72 = [[72, 2], [36, 2], [18, 2], [9, 3], [3, 3], [1]], L120 = [[120, 2], [60, 2], [30, 2], [15, 3], [5, 5], [1]];
const KET = (id, leiras) => ({ ...A.abra(id, A.ketLetra(L72, L120, { lathato: true, m: 48, koz: 110 }), leiras), w: 520, bal: true });

module.exports = {
  id: 'erettsegi_3_1_oszthatosag',
  course: 'Érettségi · 3. Számok és számelmélet',
  lesson: 'Oszthatóság, prímek, LNKO és LKKT',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Indul a harmadik témakör, a számok és a számelmélet. Az első lecke az oszthatóság.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Amerikában élnek olyan kabócák, amelyek 13 évente bújnak elő a földből, egyszerre milliószámra. Más fajták 17 évente. Miért éppen prímszám?',
      show: [{ t: 'emojik', e: ['🦗', '🌳', '🦗'], at: 0.2 }, { t: 'iras', text: '13 év, 17 év – miért prím?', at: 0.55 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Gondolkodj rajta! A videó közben megkapod a választ, és kiderül, hogy a természet is ismeri a legkisebb közös többszöröst.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Ma ezekről lesz szó: oszthatósági szabályok, prímszámok és a prímtényezős felbontás, a legnagyobb közös osztó és a legkisebb közös többszörös, és végül a maradék.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Oszthatósági szabályok', szo: 'oszthatósági' },
        { html: 'Prímek, prímtényezős felbontás', szo: 'prímszámok' },
        { html: 'LNKO és LKKT', szo: 'legnagyobb' },
        { html: 'A maradék', szo: 'maradék' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 3. Számok és számelmélet · 3.1', title: 'Oszthatóság, prímek, LNKO és LKKT', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Ez a témakör gerince. Átnéztem a 2020 óta megírt középszintű feladatsorokat: mind a 13-ban volt oszthatósági feladat.',
        show: kiemelt('blue', 'Biztos pont', '13 középszintű feladatsorból <b>mind a 13-ban</b> szerepelt.') },
      { say: 'Az első részben rövid feladat jön: prímtényezős felbontás, legnagyobb közös osztó, legkisebb közös többszörös, vagy egy hiányzó számjegy. Ez 2-3 pont.',
        show: sor('green', 'I.', '<b>I. rész:</b> felbontás, LNKO, LKKT, hiányzó számjegy – 2–3 pont') },
      { say: 'A második részben szöveges feladatba bújik: csomagolás, beosztás, vagy halmazok oszthatósággal.',
        show: sor('purple', 'II.', '<b>II. rész:</b> csomagolás, beosztás, halmazok – 3–5 pont') },
      { say: 'Szinte mindegyikre ugyanaz a kulcs: a prímtényezős felbontás. Ma ezt fogjuk begyakorolni.',
        show: jegyzet('A kulcs mindig a <b>prímtényezős felbontás</b>!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Osztó és többszörös', steps: [
      { say: 'Kezdjük az alapokkal! Az a szám osztója a b-nek, ha a b felírható úgy, hogy a-szor egy egész szám. Ilyenkor a b többszöröse az a-nak.',
        show: kiemelt('blue', 'Osztó, többszörös', 'a <b>osztója</b> b-nek (a | b), ha b = a · k valamilyen k egész számra.   Ilyenkor b az a <b>többszöröse</b>.') },
      { say: 'Például a 6 osztója a 42-nek, mert 42 egyenlő 6-szor 7. Fordítva viszont nem igaz: a 42 nem osztója a 6-nak.',
        show: sor('green', '1', '6 | 42, mert 42 = 6 · 7       de a 42 nem osztója a 6-nak') },
      { say: 'Hogyan írod fel egy szám összes osztóját úgy, hogy egy se maradjon ki? Párokban! Nézzük a 36-ot.',
        show: A.abra('o', osztoparok(), 'a 36 osztói sorban, az osztópárokat ívek kötik össze') },
      { say: '1-szer 36. 2-szer 18. 3-szor 12. 4-szer 9.',
        show: cs('o', { mutat: ['b0+b8+u0', 'b1+b7+u1', 'b2+b6+u2', 'b3+b5+u3'] }) },
      { say: 'És végül 6-szor 6. Itt a pár önmagával találkozik, ezért ott meg is állhatunk. Az 5 nem osztó, a 6 után pedig már csak a párok jönnének vissza.',
        show: [cs('o', { mutat: ['b4+u4'], szin: [['b4', 'sarga']] }), sor('purple', '2', 'a 36 osztói: 1, 2, 3, 4, 6, 9, 12, 18, 36   →   <b>9 osztó</b>')] },
    ] },
    // 4
    { kicker: 'Szabályok', title: 'Oszthatósági szabályok', steps: [
      { say: 'Osztás nélkül is gyorsan eldöntheted, osztható-e egy szám valamivel. Az első csoport a végződést nézi. 2-vel, 5-tel és 10-zel: elég az utolsó jegy.',
        show: sor('blue', '1', '<b>2, 5, 10:</b> az utolsó jegy   (2: páros,  5: 0 vagy 5,  10: 0)') },
      { say: '4-gyel és 25-tel: az utolsó két jegyből álló szám. 100-zal: két nulla a végén.',
        show: sor('blue', '2', '<b>4, 25, 100:</b> az utolsó két jegy   (25: 00, 25, 50, 75)') },
      { say: '8-cal: az utolsó három jegy.',
        show: sor('blue', '3', '<b>8:</b> az utolsó három jegy') },
      { say: 'A másik csoport a számjegyek összegét nézi. 3-mal akkor osztható, ha a jegyek összege osztható 3-mal. 9-cel ugyanígy.',
        show: sor('purple', '4', '<b>3, 9:</b> a számjegyek összege osztható 3-mal, illetve 9-cel') },
      { say: 'Próbáljuk ki az 1368-on! A jegyek összege 18, ez osztható 3-mal és 9-cel is. A 68 osztható 4-gyel, a 368 pedig 8-cal, mert 8-szor 46. 5-tel viszont nem, mert 8-ra végződik.',
        show: telj(eredmeny('1368:   jegyösszeg 18 → 3 és 9 ✓     68 → 4 ✓     368 → 8 ✓     5 ✗')) },
    ] },
    // 5
    { kicker: 'Szabályok', title: 'Összetett szabályok', steps: [
      { say: 'És ha 12-vel kell oszthatóságot vizsgálni? Bontsd két olyan számra, amelyeknek nincs közös osztójuk az 1-en kívül! A 12 egyenlő 3-szor 4. Tehát 12-vel az osztható, ami 3-mal is és 4-gyel is.',
        show: kiemelt('blue', '12-vel osztható', '⟺   <b>3-mal</b> és <b>4-gyel</b> is osztható   (a 3 és a 4 relatív prímek)') },
      { say: 'A leggyakoribbak: 6-tal, ha 2-vel és 3-mal. 15-tel, ha 3-mal és 5-tel. 18-cal, ha 2-vel és 9-cel. 36-tal, ha 4-gyel és 9-cel. 45-tel, ha 5-tel és 9-cel.',
        show: sor('green', '1', '6 = 2 · 3     15 = 3 · 5     18 = 2 · 9     36 = 4 · 9     45 = 5 · 9') },
      { say: 'De miért nem jó a 12-höz a 2 és a 6? Nézd a 18-at! Osztható 2-vel is, 6-tal is, a 12-vel mégsem.',
        show: sor('red', '2', '18:   2-vel ✓   6-tal ✓   de 12-vel ✗') },
      { say: 'A gond az, hogy a 2 és a 6 közös osztója a 2, így a 2-es tényezőt kétszer számoltuk. Ugyanezért a 36-ot nem 6-tal és 6-tal, hanem 4-gyel és 9-cel vizsgáljuk.',
        show: jegyzet('A két szám <b>relatív prím</b> legyen! 12 = 3 · 4, nem 2 · 6.') },
    ] },
    // 6
    { kicker: 'Prímek', title: 'Prímszám és összetett szám', steps: [
      { say: 'Prímszám az a pozitív egész, amelynek pontosan két pozitív osztója van: az 1 és önmaga. Az első néhány: 2, 3, 5, 7, 11, 13.',
        show: kiemelt('blue', 'Prímszám', 'Pontosan <b>két</b> pozitív osztója van: 1 és önmaga.   2, 3, 5, 7, 11, 13, 17, 19, 23, …') },
      { say: 'Figyelj: az 1 nem prím, mert csak egy osztója van! És nem is összetett szám. A 2 pedig az egyetlen páros prím.',
        show: sor('red', '1', 'az <b>1 nem prím</b> (egy osztója van)      a <b>2</b> az egyetlen páros prím') },
      { say: 'Hogyan döntöd el, hogy egy szám prím-e? Elég a négyzetgyökéig próbálgatni a prímeket. Nézzük a 91-et! A négyzetgyöke kisebb 10-nél, tehát csak a 2, 3, 5 és 7 jöhet szóba.',
        show: sor('purple', '2', '91:   √91 &lt; 10   →   próbáld a 2, 3, 5, 7 prímeket') },
      { say: 'A 2, a 3 és az 5 nem osztja. De a 7 igen: 91 egyenlő 7-szer 13. Tehát a 91 nem prím!',
        show: sor('purple', '3', '91 = 7 · 13   →   <b>összetett</b>') },
      { say: 'Ezek az álprímek: ránézésre prímnek tűnnek, pedig nem azok. Az 51, az 57 és a 91. Jegyezd meg őket!',
        show: telj(eredmeny('Álprímek:   51 = 3 · 17     57 = 3 · 19     91 = 7 · 13')) },
    ] },
    // 7
    { kicker: 'Prímtényezős felbontás', title: 'Prímtényezős felbontás', steps: [
      { say: 'Minden 1-nél nagyobb egész felírható prímszámok szorzataként, és ez a felírás egyértelmű. Bontsuk fel a 360-at!',
        show: [{ ...A.abra('l', A.letra([[360, 2], [180, 2], [90, 2], [45, 3], [15, 3], [5, 5], [1]], { m: 56 }), 'a 360 prímtényezős felbontása létrával'), w: 360, bal: true },
          kiemelt('blue', 'A létra', 'Jobbra mindig a <b>legkisebb prím</b>, amellyel osztható. Balra a hányados.')] },
      { say: 'Húzok mellé egy függőleges vonalat. Jobbra a legkisebb prím jön, amivel osztható. A 360 páros, tehát 2. 360 osztva 2-vel, az 180.',
        show: cs('l', { mutat: ['v', 'd0', 'n1'] }) },
      { say: 'A 180 is páros: 2, marad 90. A 90 is páros: 2, marad 45.',
        show: cs('l', { mutat: ['d1', 'n2', 'd2', 'n3'] }) },
      { say: 'A 45 már páratlan. 3-mal osztható, mert a jegyek összege 9: marad 15. Megint 3, marad 5.',
        show: cs('l', { mutat: ['d3', 'n4', 'd4', 'n5'] }) },
      { say: 'Az 5 prím: 5-tel osztva 1. Ha 1-hez értünk, kész vagyunk.',
        show: cs('l', { mutat: ['d5', 'n6'] }) },
      { say: 'A jobb oldali oszlopban vannak a prímtényezők: három 2-es, két 3-as és egy 5-ös. Hatványokkal írjuk fel, növekvő sorrendben.',
        show: [cs('l', { szin: [['d0+d1+d2', 'sarga'], ['d3+d4', 'zold'], ['d5', 'lila']] }), eredmeny('360 = 2<sup>3</sup> · 3<sup>2</sup> · 5')] },
      { say: 'Kerek számnál van egy gyors út: 360 egyenlő 36-szor 10. A 36 az 2 a négyzeten szorozva 3 a négyzeten, a 10 pedig 2-szer 5.',
        show: jegyzet('Gyors út: 360 = 36 · 10 = (2<sup>2</sup> · 3<sup>2</sup>) · (2 · 5)') },
    ] },
    // 8
    { kicker: 'LNKO', title: 'Legnagyobb közös osztó', steps: [
      { say: 'Mi a 72 és a 120 legnagyobb közös osztója? Először mindkettőt felbontom.',
        show: [KET('k', 'a 72 és a 120 prímtényezős felbontása egymás mellett'), sor('blue', '1', '72 = 2<sup>3</sup> · 3<sup>2</sup>        120 = 2<sup>3</sup> · 3 · 5')] },
      { say: 'A legnagyobb közös osztóhoz a közös prímtényezők kellenek, mindegyik a kisebbik kitevővel.',
        show: kiemelt('blue', 'LNKO', 'a <b>közös</b> prímek, a <b>kisebb</b> kitevővel') },
      { say: 'A 2-es mindkettőben háromszor szerepel: ez 2 a köbön. A 3-as a 72-ben kétszer, a 120-ban csak egyszer: a kisebb kitevő az 1. Az 5 csak a 120-ban van, az kimarad.',
        show: [cs('k', { szin: [['a_d0+a_d1+a_d2+b_d0+b_d1+b_d2', 'sarga'], ['a_d3+b_d3', 'zold']] }), sor('green', '2', '2: kitevő 3 és 3 → 3      3: kitevő 2 és 1 → 1      5: nem közös')] },
      { say: 'Tehát a legnagyobb közös osztó 2 a köbön szorozva 3-mal, az 24.',
        show: eredmeny('LNKO(72; 120) = 2<sup>3</sup> · 3 = <b>24</b>') },
      { say: 'Ellenőrzés: 72 egyenlő 24-szer 3, a 120 egyenlő 24-szer 5. A 3 és az 5 már nem osztható tovább közösen.',
        show: jegyzet('72 = 24 · 3,   120 = 24 · 5 ✓') },
    ] },
    // 9
    { kicker: 'LKKT', title: 'Legkisebb közös többszörös', steps: [
      { say: 'Most ugyanez a két szám, de a legkisebb közös többszöröst keressük.',
        show: [KET('m', 'ugyanaz a két létra'), sor('blue', '1', '72 = 2<sup>3</sup> · 3<sup>2</sup>        120 = 2<sup>3</sup> · 3 · 5')] },
      { say: 'Itt minden prímtényező kell, ami bármelyikben előfordul, és mindegyik a nagyobbik kitevővel.',
        show: kiemelt('purple', 'LKKT', '<b>minden</b> prím, a <b>nagyobb</b> kitevővel') },
      { say: 'A 2-esből 2 a köbön. A 3-asból a 72 két darabja: 3 a négyzeten. És az 5 is bekerül, mert a 120-ban ott van.',
        show: [cs('m', { szin: [['a_d0+a_d1+a_d2', 'sarga'], ['a_d3+a_d4', 'zold'], ['b_d4', 'lila']] }), sor('purple', '2', '2: 3 és 3 → 3      3: 2 és 1 → 2      5: 0 és 1 → 1')] },
      { say: '2 a köbön szorozva 3 a négyzeten szorozva 5, az 360.',
        show: eredmeny('LKKT(72; 120) = 2<sup>3</sup> · 3<sup>2</sup> · 5 = <b>360</b>') },
      { say: 'Egy szép ellenőrzés: a legnagyobb közös osztó és a legkisebb közös többszörös szorzata mindig a két szám szorzata. 24-szer 360, az 8640. És 72-szer 120 is 8640.',
        show: telj(jegyzet('LNKO · LKKT = a · b:     24 · 360 = 8640 = 72 · 120 ✓')) },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a kabócák', steps: [
      { say: 'És itt a videó eleji kérdés! Miért jönnek elő a kabócák 13 vagy 17 évente? A biológusok egyik magyarázata egy ragadozó. Legyen egy ragadozó, amely 6 évente szaporodik el.',
        show: [A.abra('c', kabocak(), 'idővonal: ragadozó 6 évente, kabóca 12 évente (később), kabóca 13 évente'), sor('red', '🐦', 'ragadozó: 6 évente')] },
      { say: 'Mikor találkozik a ragadozó a 13 évente előbújó kabócával? Akkor, ha az évszám a 6-nak és a 13-nak is többszöröse.',
        show: cs('c', { mutat: ['d6', 'd13'] }) },
      { say: 'A 6 és a 13 relatív prímek, nincs közös prímtényezőjük. A legkisebb közös többszörös tehát a szorzatuk: 78. Csak 78 évente találkoznak!',
        show: [cs('c', { mutat: ['x78'] }), sor('green', '1', 'LKKT(13; 6) = 13 · 6 = <b>78</b>   →   78 évente egyszer')] },
      { say: 'És ha a kabóca 12 évente jönne elő? A 12 többszöröse a 6-nak, ezért a legkisebb közös többszörösük 12. A ragadozó minden egyes alkalommal ott várná!',
        show: [cs('c', { mutat: ['s12', 'd12', 'x12'] }), sor('purple', '2', 'LKKT(12; 6) = <b>12</b>   →   minden alkalommal találkoznak')] },
      { say: 'A prímszámnak nincs más osztója, így egyetlen rövidebb ciklus sem tud rá rászinkronizálni. Ezért éri meg a kabócának a prímszám!',
        show: telj(valasz('Prímszám ciklussal a kabóca <b>ritkán</b> találkozik a ragadozóval: az LKKT nagy.')) },
    ] },
    // 11
    { kicker: 'Szöveges feladat', title: 'LNKO vagy LKKT?', steps: [
      { say: 'A szöveges feladatnál az első kérdés: LNKO kell vagy LKKT? Ha valamit egyforma részekre kell szétosztani, maradék nélkül, és a legnagyobb részt keresed, az LNKO.',
        show: kiemelt('blue', 'LNKO', 'szétosztás <b>egyforma részekre</b>: „legfeljebb hány egyforma csomag?”, „legnagyobb négyzet, csempe”') },
      { say: 'Ha azt kérdezik, mikor lesz legközelebb újra együtt két ismétlődő dolog, az LKKT.',
        show: kiemelt('purple', 'LKKT', '<b>újra együtt</b>: „mikor indulnak legközelebb egyszerre?”, „legkisebb közös hossz”') },
      { say: 'Van egy gyors ellenőrzés is. Az LNKO legfeljebb akkora, mint a kisebbik szám. Az LKKT legalább akkora, mint a nagyobbik.',
        show: sor('green', '✓', 'LNKO ≤ a kisebbik szám        LKKT ≥ a nagyobbik szám') },
      { say: 'Ha a csomagok számára 360 jön ki, miközben csak 72 süteményed van, akkor biztos, hogy felcserélted a kettőt.',
        show: jegyzet('Nagyobb lett, mint a számok? Akkor LKKT-t számoltál LNKO helyett!') },
    ] },
    // 12
    { kicker: 'Szöveges feladat', title: 'A legnagyobb négyzetek', steps: [
      { say: 'Egy 48-szor 60 centiméteres kartonlapot egyforma, a lehető legnagyobb négyzetekre vágunk, hulladék nélkül. Mekkora a négyzet oldala, és hány darab lesz?',
        show: [{ ...A.abra('r', lap(), 'egy 60 cm széles, 48 cm magas lap'), w: 560, bal: true },
          { t: 'feladat', n: 0, szint: 1, html: 'Egy <b>48 cm × 60 cm</b>-es lapot egyforma, a lehető <b>legnagyobb</b> négyzetekre vágunk, hulladék nélkül. Mekkora a négyzet oldala, és hány darab lesz?' }] },
      { say: 'A négyzet oldalának bele kell férnie egészszer a 48-ba is és a 60-ba is: közös osztó kell. A lehető legnagyobb: tehát LNKO.',
        show: sor('blue', '1', 'az oldal osztója a 48-nak és a 60-nak is   →   <b>LNKO</b>') },
      { say: '48 egyenlő 2 a negyediken szorozva 3-mal. 60 egyenlő 2 a négyzeten szorozva 3-mal és 5-tel. A közös rész 2 a négyzeten szorozva 3-mal, az 12.',
        show: sor('green', '2', '48 = 2<sup>4</sup> · 3     60 = 2<sup>2</sup> · 3 · 5     LNKO = 2<sup>2</sup> · 3 = <b>12</b>') },
      { say: 'Vágjuk fel! A 60 centis oldalra 5 négyzet fér, a 48-asra 4.',
        show: [cs('r', { mutat: ['r', 'c'] }), sor('purple', '3', '60 : 12 = 5,      48 : 12 = 4')] },
      { say: 'Ötször négy, az 20 négyzet.',
        show: [cs('r', { mutat: ['n'] }), valasz('12 cm-es négyzetek, <b>20 darab</b>')] },
    ] },
    // 13
    { kicker: 'Maradék', title: 'Ami ismétlődik: a maradék', steps: [
      { say: 'Ma kedd van. Milyen nap lesz 100 nap múlva?',
        show: [A.abra('h', A.kartyak(['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'], { s: 170, m: 60 }), 'a hét napjai'), cs('h', { szin: [['b1', 'sarga']] })] },
      { say: 'A napok 7 naponként ismétlődnek: 7 nap múlva megint kedd, 14 nap múlva is. A teljes hetek tehát nem számítanak, csak az, ami utánuk marad.',
        show: sor('blue', '1', '7, 14, 21, … nap múlva újra kedd') },
      { say: 'Osszuk el a 100-at 7-tel maradékosan! 14-szer 7 az 98, a maradék 2.',
        show: sor('purple', '2', '100 = 14 · 7 + <b>2</b>') },
      { say: '98 nap múlva újra kedd lesz, onnan még 2 nap: szerda, csütörtök.',
        show: [cs('h', { szin: [['b3', 'zold']] }), valasz('100 nap múlva <b>csütörtök</b> lesz.')] },
      { say: 'Ha valami ismétlődik, mindig a maradék dönt. Beosztás, sorminta, ismétlődő jelek: ezt is így kell megoldani.',
        show: jegyzet('Ismétlődő minta? A <b>maradék</b> dönt!') },
    ] },
    // 14
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: az 1-et prímnek számolni. Az 1 nem prím!',
        show: sor('red', '1', 'az <b>1 nem prím</b>   (és nem is összetett)') },
      { say: 'A második: a 12-vel való oszthatóságot 2-vel és 6-tal ellenőrizni. A két szám legyen relatív prím: 3 és 4.',
        show: sor('red', '2', '12-vel:  <b>3 és 4</b>, nem 2 és 6') },
      { say: 'A harmadik: összecserélni az LNKO-t és az LKKT-t. Gondold végig: egyforma részekre osztás, vagy újra együtt?',
        show: sor('red', '3', 'LNKO ↔ LKKT csere   –   szétosztás vagy újra együtt?') },
      { say: 'A negyedik: a kitevőknél fordítva választani. Az LNKO-nál a kisebb kitevő kell, az LKKT-nál a nagyobb.',
        show: sor('red', '4', 'LNKO: <b>kisebb</b> kitevő      LKKT: <b>nagyobb</b> kitevő') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Milyen számjegyet írjunk az x helyére, hogy a 202x négyjegyű szám osztható legyen 12-vel? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(0, 1, '2020. október · I. rész, 3. feladat', 2, 'Milyen számjegyet írjunk az <b>x</b> helyére, hogy a <b>202x</b> négyjegyű szám osztható legyen <b>12-vel</b>?')), telj(SZUNET().show)] },
      { say: '12-vel akkor osztható, ha 3-mal és 4-gyel is. A végződéssel kezdek: a 2x kétjegyű szám osztható legyen 4-gyel. Ez a 20, a 24 és a 28.',
        show: sor('blue', '1', '4-gyel:  20, 24, 28   →   x = 0, 4 vagy 8') },
      { say: 'Most a 3-mal: a jegyek összege 4 plusz x. Ez a 0-ra 4, a 4-re 8, a 8-ra 12. Csak a 12 osztható 3-mal.',
        show: sor('purple', '2', '3-mal:  2 + 0 + 2 + x = 4 + x   →   4, 8, <b>12</b>') },
      { say: 'Tehát x egyenlő 8. Ellenőrzés: 2028 egyenlő 12-szer 169.',
        show: valasz('x = <b>8</b>      (2028 = 12 · 169)') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Egy héten ezeket a számokat húzták ki az ötös lottón: 16, 24, 36, 54, 81. Igaz vagy hamis a két állítás? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(0, 1, '2020. október · I. rész, 5. feladat (A és B)', 0, 'A kihúzott számok: <b>16, 24, 36, 54, 81</b>.\nA: Mind az öt szám osztható 3-mal.\nB: Az öt szám közül három négyzetszám.')), telj(SZUNET().show)] },
      { say: 'Az A állítás: a 16 jegyeinek összege 7, ez nem osztható 3-mal. Tehát az A hamis.',
        show: hamis('A:  16 → 1 + 6 = 7, nem osztható 3-mal') },
      { say: 'A B állításhoz nézzük a prímtényezős alakot! Egy szám pontosan akkor négyzetszám, ha minden kitevője páros. 16 egyenlő 2 a negyediken, 36 egyenlő 2 a négyzeten szorozva 3 a négyzeten, 81 egyenlő 3 a negyediken. Ez három négyzetszám, a 24-ben és az 54-ben viszont páratlan kitevő is van. A B igaz.',
        show: igaz('B:  16 = 2<sup>4</sup>,  36 = 2<sup>2</sup> · 3<sup>2</sup>,  81 = 3<sup>4</sup>   –   minden kitevő páros') },
      { say: 'Jegyezd meg: négyzetszám az, amelynek a felbontásában minden kitevő páros.',
        show: jegyzet('Négyzetszám ⟺ a prímtényezős alakban minden kitevő <b>páros</b>') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A prímtényezős alakból három kérdésre is választ kapsz. Az első: osztója-e? Akkor osztója, ha minden prímtényezője megvan a másikban.',
        show: sor('blue', '1', '<b>osztója-e?</b>   minden prímtényezője megvan a másikban') },
      { say: 'A második: LNKO a közös prímek a kisebb kitevővel, LKKT minden prím a nagyobb kitevővel.',
        show: sor('purple', '2', '<b>LNKO</b>: közös prímek, kisebb kitevő      <b>LKKT</b>: minden prím, nagyobb kitevő') },
      { say: 'A harmadik: négyzetszám-e? Akkor, ha minden kitevő páros.',
        show: sor('green', '3', '<b>négyzetszám-e?</b>   minden kitevő páros') },
      { say: 'És ne feledd: 12-vel 3 és 4, az 1 nem prím, és ismétlődésnél a maradék dönt.',
        show: sor('amber', '4', '12 = 3 · 4      az 1 nem prím      ismétlődés → maradék') },
      { say: 'A következő videóban jönnek az érettségi feladatok. Ügyes voltál, szia!',
        show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
