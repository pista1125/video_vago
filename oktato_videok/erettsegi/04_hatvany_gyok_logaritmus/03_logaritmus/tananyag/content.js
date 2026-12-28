// Érettségi · 4. Hatvány, gyök, logaritmus · 4.3 A logaritmus · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/04-hatvany-gyok-logaritmus/03-logaritmus (theory.tsx)
// Érettségi feladatok: 2022. okt. I. 7. (10^x = 30), 2024. máj. I. 8. (log₂ a = 6). Párja: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });

// ---- Alap–kitevő–eredmény ábra (ideiglenes, saját; a 4.1-es közös ábrával később egységesítendő) ----
// akerG(...) egy sor teste: bal oldalt nagy alap, jobb felső sarokban a kitevő, „= eredmény”.
//   hianyzik: 'alap' | 'kitevo' | 'eredmeny' – ott piros „?” áll (kulcs: <p>q); o.megold: a „?” helyén rejtett zöld válasz (kulcs: <p>v)
//   o.cimke: alatta szürkén „alap”, „kitevő”, „eredmény” (kulcs: <p>c)
function akerG(alap, kitevo, eredmeny, hianyzik, o = {}) {
  const M = o.m || 110, K = Math.round(M * 0.6), p = o.p || '', x0 = o.x || 0, y = o.y || 0;
  const sz = (s, m) => Math.max(0.6, [...String(s)].reduce((t, ch) => t + (ch === ',' ? 0.22 : 0.5), 0)) * m + 10;
  const ki = (k, s) => (hianyzik === k && !o.megold ? '?' : s);  // a „?” helyén csak akkora rés kell, amekkora a „?”
  const wa = sz(ki('alap', alap), M), wk = sz(ki('kitevo', kitevo), K), we = sz(ki('eredmeny', eredmeny), M);
  const xa = x0, xk = xa + wa, xq = xk + wk + 22, xe = xq + M * 0.5 + 22;
  const yk = y - M * 0.42;
  const darab = (k, x, w, s, m, yy) => (hianyzik === k
    ? A.resz(p + 'q', A.tx(x + w / 2, yy, '?', m, { c: A.TON.red })) + (o.megold ? A.resz(p + 'v', A.tx(x + w / 2, yy, s, m, { c: A.TON.green }), true) : '')
    : A.tx(x + w / 2, yy, s, m));
  let b = darab('alap', xa, wa, alap, M, y) + darab('kitevo', xk, wk, kitevo, K, yk) + A.tx(xq + M * 0.25, y, '=', M) + darab('eredmeny', xe, we, eredmeny, M, y);
  if (o.cimke) {
    const c = (x, s) => A.tx(x, y + M * 0.72, s, 28, { c: '#7a86a8' });
    b += A.resz(p + 'c', c(xa + wa / 2, 'alap') + c(xk + wk / 2 + 10, 'kitevő') + c(xe + we / 2, 'eredmény'));
  }
  return { b, w: xe + we - x0 };
}
// Kék keretes doboz egy sorral.
// o.m: sormagasság-arány – a doboz kb. 1,6 · m magas lesz (a közös ábra 330 egység magas)
const aker = (alap, kitevo, eredmeny, hianyzik, o = {}) => { const W = +/width="(\d+)"/.exec(A.aker(alap, kitevo, eredmeny, hianyzik))[1];
  return A.aker(alap, kitevo, eredmeny, hianyzik, { ...o, sz: o.sz || Math.round(W * (o.m || 110) * 1.62 / 330) }); };  // engine/abrak.js

// A három kérdés egy ábrán: 2⁵ = ?, ?⁵ = 32, 2^? = 32 (kulcs: r0, r1, r2 – rejtve, n0 … n2 a művelet neve)
const HAROM = (() => {
  const nev = ['hatványozás', 'gyökvonás', 'logaritmus'], hi = ['eredmeny', 'alap', 'kitevo'], tone = [A.TON.blue, A.TON.purple, A.TON.red];
  let b = '';
  hi.forEach((h, i) => {
    const y0 = 10 + i * 150, g = akerG('2', '5', '32', h, { m: 86, x: 40, y: y0 + 78 });
    b += A.resz('r' + i, `<rect x="6" y="${y0}" width="330" height="130" rx="22" fill="#f5f8ff" stroke="#2b5ce6" stroke-width="5"/>` + g.b, true)
      + A.resz('n' + i, A.tx(366, y0 + 70, nev[i], 46, { a: 'start', c: tone[i] }), true);
  });
  return A.svg(640, 460, b);
})();

// Logaritmikus skála: 1, 10, 100 … 1 000 000 egyenlő közönként (kulcs: lg = a fenti lg-értékek, u1 … u6 = „×10” ívek)
const SKALA = (() => {
  const X = (i) => 70 + i * 205, y = 150;
  const cimke = ['1', '10', '100', '1000', '10 000', '100 000', '1 000 000'];
  let b = A.huz(`M30 ${y}H1340`, A.VON, 6);
  cimke.forEach((c, i) => { b += `<line x1="${X(i)}" y1="${y - 18}" x2="${X(i)}" y2="${y + 18}" stroke="${A.VON}" stroke-width="6"/>` + A.tx(X(i), y + 56, c, 40); });
  b += A.resz('lg', cimke.map((c, i) => A.tx(X(i), y + 118, String(i), 40, { c: A.TON.purple })).join('') + A.tx(X(0) - 40, y + 118, 'lg:', 34, { c: A.TON.purple, a: 'end' }), true);
  for (let i = 1; i <= 6; i++) b += A.resz('u' + i, A.huz(`M${X(i - 1) + 10} ${y - 26}Q${(X(i - 1) + X(i)) / 2} ${y - 110} ${X(i) - 10} ${y - 26}`, A.TON.red, 5) + A.tx((X(i - 1) + X(i)) / 2, y - 92, '×10', 36, { c: A.TON.red, halo: true }), true);
  return A.svg(1360, 300, b, 1250);
})();

module.exports = {
  id: 'erettsegi_4_3_logaritmus',
  course: 'Érettségi · 4. Hatvány, gyök, logaritmus',
  lesson: 'A logaritmus',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a logaritmussal ismerkedünk meg. Sokan félnek tőle, pedig egyetlen kérdést tesz fel: hányadik hatvány?',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Hány jegyű szám a 2 a századikon? Felírni nem tudod, és a számológép sem írja ki az összes jegyét. Mégis meg lehet mondani!',
      show: [{ t: 'iras', text: '2¹⁰⁰ = ?', at: 0.2 }, { t: 'iras', text: 'hány jegyű?', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Tippelj! Tíz jegyű? Száz jegyű? A videó közben megkapod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.55 }] },
    { say: 'Ma ezekről lesz szó: mi a logaritmus, mikor létezik, hogyan számolsz vele géppel, a három azonosság, és mit csinálsz, ha az ismeretlen a kitevőben van.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi a logaritmus?', szo: 'mi a logaritmus' },
        { html: 'Mikor létezik?', szo: 'létezik' },
        { html: 'lg és számológép', szo: 'géppel' },
        { html: 'A három azonosság', szo: 'azonosság' },
        { html: 'Ismeretlen a kitevőben', szo: 'kitevőben' }] } },
    { say: 'Számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 4. Hatvány, gyök, logaritmus · 4.3', title: 'A logaritmus', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A logaritmus 13 középszintű feladatsorból 4-ben szerepelt, és mindig hozott pontot.', show: kiemelt('blue', 'Rendszeres vendég', '13 középszintű feladatsorból 4-ben szerepelt.') },
      { say: 'Az első részben rövid feladat jön: számold ki, vagy add meg a kitevőt. Ez 2 pont.', show: sor('green', '1', 'I. rész: számold ki, add meg a kitevőt – 2 pont') },
      { say: 'A második részben egy képletes szöveges feladat: a kutya életkora, a légnyomás, a népesség. Az ismeretlen a kitevőben van. Ez 4–8 pont.', show: sor('purple', '2', 'II. rész: képletes szöveges feladat – 4–8 pont') },
      { say: 'A logaritmusos és exponenciális egyenletek a 6. témakörben jönnek. Ma a fogalom és a számológép a cél.', show: jegyzet('Ma: a fogalom, a gép és az azonosságok. Egyenletek: 6. témakör.') },
    ] },
    // 3
    { kicker: 'A fogalom', title: 'A hiányzó kitevő', steps: [
      { say: 'Három szám: az alap, a kitevő és az eredmény. 2 az ötödiken 32. Mindig az a kérdés, melyik hiányzik. Ha az eredmény, az a hatványozás: mennyi 2 az ötödiken?',
        show: [{ ...A.abra('h', HAROM, 'három doboz: 2 az ötödiken egyenlő kérdőjel, kérdőjel az ötödiken 32, 2 a kérdőjeladikon 32'), w: 640, bal: true }, cs('h', { mutat: ['r0+n0'] })] },
      { say: 'Ha az alap hiányzik: melyik szám ötödik hatványa a 32? Ez a gyökvonás.', show: cs('h', { mutat: ['r1+n1'] }) },
      { say: 'És ha a kitevő hiányzik? Hányadik hatványra kell emelni a 2-t, hogy 32 legyen? A 32 az 2 az ötödiken. A hatványalapok megegyeznek, ezért a kitevők is: a hiányzó kitevő 5. Erre a kérdésre felel a logaritmus.', show: [cs('h', { mutat: ['r2+n2'] }), lev('2<sup>?</sup>', '32', '32 = 2<sup>5</sup>'), lev('2<sup>?</sup>', '2<sup>5</sup>'), lev('?', '5', 'azonos alap')] },
      { say: 'Így írjuk: logaritmus 2 alapon 32 egyenlő 5. Azért, mert 2 az ötödiken 32.', show: eredmeny('log<sub>2</sub> 32 = 5,   mert 2<sup>5</sup> = 32') },
      { say: 'Jegyezd meg: a logaritmus egy kitevő. Log a alapon b az a kitevő, amelyre az a-t emelve b-t kapunk.', show: kiemelt('blue', 'A logaritmus egy kitevő', 'log<sub>a</sub> b = c   ⟺   a<sup>c</sup> = b') },
    ] },
    // 4
    { kicker: 'A fogalom', title: 'Számold ki fejben!', steps: [
      { say: 'Most te jössz, fejben! Mennyi log 3 alapon 81, log 2 alapon egy nyolcad, lg 1000, és log 5 alapon 1? Mindig ugyanazt kérdezd: hányadik hatványra kell emelni az alapot? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `a) log<sub>3</sub> 81      b) log<sub>2</sub> ${tort(1, 8)}      c) lg 1000      d) log<sub>5</sub> 1` }), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Log 3 alapon 81. 3-szor 3 az 9, aztán 27, aztán 81. Ez a negyedik hatvány, tehát 4.', show: sor('blue', 'a', 'log<sub>3</sub> 81 = <b>4</b>,   mert 3<sup>4</sup> = 81') },
      { say: 'Log 2 alapon egy nyolcad. A 8 a 2 harmadik hatványa, a reciproka a mínusz harmadik. Tehát mínusz 3. A logaritmus lehet negatív is!', show: sor('green', 'b', `log<sub>2</sub> ${tort(1, 8)} = <b>−3</b>,   mert 2<sup>−3</sup> = ${tort(1, 8)}`) },
      { say: 'Lg 1000. Az lg a tízes alapú logaritmus. 10 a harmadikon 1000, tehát 3.', show: sor('purple', 'c', 'lg 1000 = <b>3</b>,   mert 10<sup>3</sup> = 1000') },
      { say: 'Log 5 alapon 1. Bármely szám nulladik hatványa 1, tehát 0.', show: sor('amber', 'd', 'log<sub>5</sub> 1 = <b>0</b>,   mert 5<sup>0</sup> = 1') },
      { say: 'Ez minden alapra igaz: az 1 logaritmusa 0, az alap logaritmusa pedig 1.', show: jegyzet('Mindig: log<sub>a</sub> 1 = 0  és  log<sub>a</sub> a = 1') },
    ] },
    // 5
    { kicker: 'A fogalom', title: 'Mikor létezik?', steps: [
      { say: 'A logaritmusnak három feltétele van. Az első: az alap pozitív.', show: sor('blue', '1', 'a > 0   –   az alap pozitív') },
      { say: 'A második: az alap nem lehet 1. Miért? Mert 1 bármely hatványa 1. Log 1 alapon 5? Nincs ilyen kitevő.', show: sor('blue', '2', 'a ≠ 1   –   1<sup>x</sup> mindig 1') },
      { say: 'A harmadik: a szám, aminek a logaritmusát keressük, pozitív. Pozitív alap bármely hatványa pozitív, sosem lesz se nulla, se negatív.', show: sor('blue', '3', 'b > 0   –   a<sup>x</sup> mindig pozitív') },
      { say: 'Ezért log 2 alapon mínusz 4 nem létezik.', show: sor('red', '4', 'log<sub>2</sub> (−4)   nem létezik') },
      { say: 'De vigyázz: a logaritmus értéke lehet negatív! Log 2 alapon egy negyed mínusz 2, és ez teljesen rendben van.', show: sor('green', '5', `log<sub>2</sub> ${tort(1, 4)} = −2   létezik`) },
      { say: 'Összefoglalva: a szám és az alap pozitív, az alap nem 1. Az eredmény bármi lehet.', show: kiemelt('purple', 'Mikor létezik log<sub>a</sub> b?', 'a > 0,   a ≠ 1,   b > 0.   Az értéke bármilyen valós szám lehet.') },
    ] },
    // 6
    { kicker: 'Számológép', title: 'Az lg és a számológép', steps: [
      { say: 'A tízes alapú logaritmust külön jellel írjuk: lg. A számológépen ez a log gomb.', show: kiemelt('blue', 'Tízes alapú logaritmus', 'lg x = log<sub>10</sub> x      a gépen: <b>log</b>') },
      { say: 'Egy érettségi feladat, 2 pontért: add meg x értékét három tizedesjegyre kerekítve, ha 10 az x-ediken 30.',
        show: feladat(0, 1, '2022. október · I. rész, 7. feladat', 2, 'Adja meg x értékét három tizedesjegyre kerekítve, ha <b>10<sup>x</sup> = 30</b>.') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Hányadik hatványra kell emelni a 10-et, hogy 30 legyen? Ez a definíció szerint lg 30. 10 az elsőn 10, a másodikon 100, tehát 1 és 2 között lesz.', show: [lev('10<sup>x</sup>', '30', 'a logaritmus definíciója'), lev('x', 'lg 30', '10 &lt; 30 &lt; 100, tehát 1 &lt; x &lt; 2')] },
      { say: 'A gép szerint 1,4771. Három tizedesjegyre kerekítve 1,477.', show: [lev('x', '1,4771…', 'kerekítés'), valasz('x ≈ <b>1,477</b>')] },
      { say: 'Az útmutató szerint, ha nem kerekítesz, vagy rosszul kerekítesz, legfeljebb 1 pont jár. A kerekítés is pont!', show: jegyzet('Kerekítés nélkül legfeljebb 1 pont jár!') },
    ] },
    // 7
    { kicker: 'Számológép', title: 'Más alapú logaritmus a gépen', steps: [
      { say: 'Mi van, ha nem tízes az alap? Sok gépen van erre külön gomb, de ez mindig működik: log a alapon b egyenlő lg b per lg a.', show: eredmeny(`log<sub>a</sub> b = ${tort('lg b', 'lg a')}`) },
      { say: 'Könnyű megjegyezni: a szám megy a számlálóba, az alap a nevezőbe. Az alap lent van, a nevező is lent van.', show: sor('blue', '1', 'a szám a <b>számlálóba</b>, az alap a <b>nevezőbe</b>') },
      { say: 'Például log 2 alapon 10: lg 10 per lg 2, kb. 3,32.', show: sor('green', '2', `log<sub>2</sub> 10 = ${tort('lg 10', 'lg 2')} ≈ 3,32`) },
      { say: 'Ellenőrizd fejben! 2 a harmadikon 8, a negyediken 16. A 10 a kettő között van, tehát 3 és 4 közé kell esnie. Ha 0,3 jött ki, felcserélted a törtet.', show: jegyzet('Becsülj előre: 2<sup>3</sup> = 8 < 10 < 16 = 2<sup>4</sup>   ⟶   3 és 4 közé esik!') },
    ] },
    // 8
    { kicker: 'Azonosságok', title: 'Szorzat és hányados', steps: [
      { say: 'Jönnek az azonosságok! Mivel a logaritmus kitevő, a hatványozás azonosságai köszönnek vissza. Azonos alapú hatványok szorzásakor a kitevők összeadódnak.', show: sor('blue', '↺', 'emlékeztető:   a<sup>n</sup> · a<sup>k</sup> = a<sup>n+k</sup>') },
      { say: 'Ugyanez logaritmussal: szorzat logaritmusa egyenlő a logaritmusok összegével.', show: eredmeny('log<sub>a</sub> (x · y) = log<sub>a</sub> x + log<sub>a</sub> y') },
      { say: 'Például log 6 alapon 4 meg log 6 alapon 9: összevonva log 6 alapon 36, az pedig 2.', show: sor('green', '1', 'log<sub>6</sub> 4 + log<sub>6</sub> 9 = log<sub>6</sub> 36 = <b>2</b>') },
      { say: 'Osztásnál kivonás: hányados logaritmusa egyenlő a logaritmusok különbségével.', show: eredmeny(`log<sub>a</sub> ${tort('x', 'y')} = log<sub>a</sub> x − log<sub>a</sub> y`) },
      { say: 'Például log 2 alapon 48 mínusz log 2 alapon 3: log 2 alapon 16, az 4.', show: sor('green', '2', 'log<sub>2</sub> 48 − log<sub>2</sub> 3 = log<sub>2</sub> 16 = <b>4</b>') },
    ] },
    // 9
    { kicker: 'Azonosságok', title: 'Hatvány logaritmusa', steps: [
      { say: 'A harmadik azonosság a legfontosabb. Hatvány logaritmusánál a kitevő kijön a logaritmus elé, szorzónak.', show: eredmeny('log<sub>a</sub> x<sup>n</sup> = n · log<sub>a</sub> x') },
      { say: 'Például lg 2 a századikon egyenlő 100-szor lg 2. Ezt hamarosan használjuk is!', show: sor('blue', '1', 'lg 2<sup>100</sup> = 100 · lg 2') },
      { say: 'Gyöknél is működik, mert a gyök egy tört kitevő. Log 2 alapon gyök 8: egyketted szer log 2 alapon 8, vagyis egyketted szer 3, az 1,5.', show: sor('green', '2', `log<sub>2</sub> √8 = ${tort(1, 2)} · log<sub>2</sub> 8 = ${tort(1, 2)} · 3 = 1,5`) },
      { say: 'Ezért szeretjük a logaritmust: a kitevőből szorzót csinál. Ha az ismeretlen a kitevőben ül, így hozzuk le onnan.', show: kiemelt('purple', 'A kitevőből szorzó lesz', 'A kitevőben ülő ismeretlent ezzel lehet <b>lehozni</b>.') },
    ] },
    // 10
    { kicker: 'Csapdák', title: 'Amit nem szabad', steps: [
      { say: 'Az azonosságok csak szorzatra, hányadosra és hatványra vonatkoznak. Összegre nincs képlet!', show: sor('red', '1', 'lg (x + y)   ≠   lg x + lg y') },
      { say: 'Nézd meg számokkal: lg 5 meg 5, az lg 10, vagyis 1. De lg 5 meg lg 5 az lg 25, kb. 1,4. Nem egyenlő.', show: sor('amber', '🔍', 'lg (5 + 5) = lg 10 = 1,      de   lg 5 + lg 5 = lg 25 ≈ 1,4') },
      { say: 'Két logaritmus szorzata sem a szorzat logaritmusa.', show: sor('red', '2', 'lg x · lg y   ≠   lg (x · y)') },
      { say: 'És a logaritmus négyzete sem azonos a négyzet logaritmusával: lg x a négyzeten nem 2 lg x.', show: sor('red', '3', '(lg x)<sup>2</sup>   ≠   2 · lg x      (de lg x<sup>2</sup> = 2 · lg x)') },
      { say: 'Ha bizonytalan vagy egy átalakításban, helyettesíts be egyszerű számokat, és rögtön kiderül!', show: jegyzet('Bizonytalan vagy? Próbáld ki egyszerű számokkal!') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy szám 2-es alapú logaritmusa 6. Mennyi a szám kétszeresének a 2-es alapú logaritmusa? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(0, 1, '2024. május · I. rész, 8. feladat', 2, 'Egy szám 2-es alapú logaritmusa <b>6</b>. Mennyi a szám <b>kétszeresének</b> a 2-es alapú logaritmusa?')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Első út: a keresett szám legyen a. Ha a logaritmusa 6, akkor a szám 2 a hatodikon, vagyis 64.', show: [lev('log<sub>2</sub> a', '6', 'a logaritmus definíciója'), lev('a', '2<sup>6</sup> = 64', '· 2')] },
      { say: 'Mindkét oldalt megszorozzuk 2-vel: a kétszerese 128, ami 2 a hetediken. Ennek a kettes alapú logaritmusa 7.', show: [lev('2a', '128 = 2<sup>7</sup>', 'log<sub>2</sub>'), lev('log<sub>2</sub> (2a)', '7')] },
      { say: 'Második út, azonossággal: log 2 alapon 2a egyenlő log 2 alapon 2 plusz log 2 alapon a, vagyis 1 meg 6.', show: [lev('log<sub>2</sub> (2a)', 'log<sub>2</sub> 2 + log<sub>2</sub> a', 'szorzat logaritmusa', { uj: true, tone: 'purple' }), lev('', '1 + 6 = 7', null, { tone: 'purple' })] },
      { say: 'Az eredmény 7.', show: valasz('log<sub>2</sub> (2a) = <b>7</b>') },
      { say: 'Ha 12 jött ki, akkor a logaritmust szoroztad meg kettővel. A szám duplázása a logaritmushoz csak 1-et ad hozzá!', show: jegyzet('12 jött ki? A szám duplázása a logaritmushoz csak +1!') },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hány jegyű?', steps: [
      { say: 'És most a videó eleji kérdés! Hány jegyű a 2 a századikon? Először nézzük meg, mit árul el a tízes logaritmus a jegyek számáról.', show: sor('blue', '1', 'lg 10 = 1,   lg 100 = 2,   lg 1000 = 3') },
      { say: 'A kétjegyű számok lg-ja 1 és 2 közé esik, a háromjegyűeké 2 és 3 közé.', show: sor('blue', '2', 'kétjegyű:  1 ≤ lg x < 2      háromjegyű:  2 ≤ lg x < 3') },
      { say: 'Tehát a jegyek száma: az lg egész része, plusz 1.', show: eredmeny('jegyek száma = az lg egész része + 1') },
      { say: 'Most jön a hatvány azonosság: lg 2 a századikon egyenlő 100-szor lg 2. Az lg 2 kb. 0,30103, tehát az eredmény kb. 30,1.', show: sor('purple', '3', 'lg 2<sup>100</sup> = 100 · lg 2 ≈ 100 · 0,30103 ≈ 30,1') },
      { say: 'A 30,1 egész része 30, ehhez jön még 1: a 2 a századikon 31 jegyű.', show: valasz('2<sup>100</sup> <b>31 jegyű</b>') },
      { say: 'A hatványozásról szóló videóban láttad, hogy 2 a századikon nagyobb, mint 10 a harmincadikon. Most azt is tudod, mennyivel: kb. 1,27-szer 10 a harmincadikon. Ez is 31 jegyű.', show: jegyzet('Emlékszel? 2<sup>100</sup> > 10<sup>30</sup>.   Pontosabban: 2<sup>100</sup> ≈ 1,27 · 10<sup>30</sup>') },
    ] },
    // 13
    { kicker: 'Ismeretlen a kitevőben', title: 'Ha az ismeretlen a kitevőben van', steps: [
      { say: 'Ez a második részes feladatok kulcsa. Bankba teszel pénzt évi 5 százalékos kamatra. Hány év alatt duplázódik meg?',
        show: { t: 'feladat', n: 0, szint: 2, html: 'Bankba teszel pénzt <b>évi 5%</b> kamatra. Hány év alatt <b>duplázódik</b> meg a pénzed?' } },
      { say: 'Egy év alatt a pénz 1,05-szörösére nő, n év alatt 1,05 az n-ediken-szeresére. Azt keressük, mikor lesz ez 2.', show: [{ ...A.abra('k', aker('1,05', 'n', '2', 'kitevo', { m: 90 }), '1,05 a kérdőjeladikon egyenlő 2'), bal: true, w: 440 }, lev('1,05<sup>n</sup>', '2', 'mindkét oldal lg-ja')] },
      { say: 'Az ismeretlen a kitevőben van. Vegyük mindkét oldal tízes logaritmusát!', show: lev('lg 1,05<sup>n</sup>', 'lg 2', 'hatvány logaritmusa') },
      { say: 'A hatvány azonosság lehozza a kitevőt: n-szer lg 1,05 egyenlő lg 2.', show: lev('n · lg 1,05', 'lg 2', ': lg 1,05') },
      { say: 'Mindkét oldalt elosztjuk lg 1,05-tel: n egyenlő lg 2 per lg 1,05, ez kb. 14,21.', show: [lev('n', tort('lg 2', 'lg 1,05')), lev('n', '14,21', null, { jel: '≈' })] },
      { say: 'Ugyanezt definícióval is felírhatod: n egyenlő log 1,05 alapon 2. Az érettségin mindkét felírás jó.', show: jegyzet('Ugyanaz: n = log<sub>1,05</sub> 2') },
    ] },
    // 14
    { kicker: 'Ismeretlen a kitevőben', title: 'Mit jelent a 14,21?', steps: [
      { say: 'A 14,21 még nem a válasz! A kérdés az volt, hány év alatt duplázódik a pénz. A kamatot évente írják jóvá.', show: kiemelt('amber', 'Még nem kész!', 'Mit kérdez a feladat? Éveket, hónapokat, melyik évet?') },
      { say: 'Nézzük meg! 14 év után 1,05 a tizennegyediken kb. 1,98. Ez még nem duplája.', show: sor('red', '14', '1,05<sup>14</sup> ≈ 1,98   –   még nem') },
      { say: '15 év után 1,05 a tizenötödiken kb. 2,08. Ez már több, mint a duplája.', show: sor('green', '15', '1,05<sup>15</sup> ≈ 2,08   –   már igen') },
      { say: 'Tehát a 15. év végére duplázódik meg a pénz. Itt felfelé kellett kerekíteni.', show: valasz('A <b>15. év</b> végére duplázódik meg.') },
      { say: 'Ez lesz a recept minden képletes feladatnál: behelyettesítés, mindkét oldal lg-ja, a kitevő lehozása, és a végén kerekítés aszerint, amit a feladat kér.',
        show: telj(kiemelt('purple', 'Recept', '1. behelyettesítés   2. mindkét oldal lg-ja   3. kitevő le, osztás   4. kerekítés')) },
    ] },
    // 15
    { kicker: 'A valóságban', title: 'Logaritmus a valóságban', steps: [
      { say: 'A logaritmus a valóságban is ott van. Ha egy mennyiség nagyon sok nagyságrendet fog át, logaritmikus skálán mérjük. Ezen a skálán a beosztások egyenlő távolságra vannak, de a számok nem.',
        show: A.abra('s', SKALA, 'logaritmikus skála: 1, 10, 100, 1000, 10 000, 100 000, 1 000 000 egyenlő közönként') },
      { say: 'Egy lépés jobbra nem hozzáadást jelent, hanem tízszerezést. Az lg értéke viszont mindig eggyel nő.', show: cs('s', { mutat: ['u1+u2+u3+u4+u5+u6', 'lg'] }) },
      { say: 'A pH: ha egy oldat tízszer savasabb, a pH-ja 1-gyel kisebb.', show: sor('green', '🧪', 'pH:   1 egység = tízszeres savasság') },
      { say: 'A Richter-skála: egy 2 egységgel erősebb földrengés kilengése 10-szer 10, vagyis 100-szor akkora.', show: sor('amber', '🌋', 'Richter:   +2 egység = 100-szoros kilengés') },
      { say: 'A decibel: 10 decibellel hangosabb hang tízszer akkora intenzitású.', show: sor('purple', '🔊', 'decibel:   +10 dB = tízszeres hangintenzitás') },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: a kitevő lehozása. Lg 1,05 az n-ediken egyenlő n-szer lg 1,05. Nem lg n-szer 1,05, és nem lg 1,05 az n-ediken.', show: sor('red', '1', 'lg 1,05<sup>n</sup> = n · lg 1,05      nem lg (n · 1,05), nem (lg 1,05)<sup>n</sup>') },
      { say: 'A második: túl korai kerekítés. Ha az lg 1,05-öt 0,02-re kerekíted, 15,05 jön ki 14,21 helyett. A gépben hagyd a teljes értéket, és csak a végén kerekíts!', show: sor('red', '2', 'túl korai kerekítés:   lg 1,05 ≈ 0,02   ⟶   15,05 (rossz!)') },
      { say: 'A harmadik: a kapott szám nem mindig a válasz. Mit kérdeznek? Éveket és hónapokat, egy évszámot, vagy hogy hányadik órában?', show: sor('red', '3', 'a 14,21 még nem válasz:   év? hónap? melyik év?') },
      { say: 'A negyedik: negatív számnak és a nullának nincs logaritmusa. A logaritmus értéke viszont lehet negatív.', show: sor('red', '4', 'lg (−4), lg 0 nem létezik   –   de lg 0,1 = −1 rendben van') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A logaritmus egy kitevő: log a alapon b az a kitevő, amelyre a-t emelve b-t kapunk.', show: sor('blue', '1', 'log<sub>a</sub> b = c   ⟺   a<sup>c</sup> = b') },
      { say: 'Akkor létezik, ha az alap pozitív és nem 1, és a szám is pozitív.', show: sor('purple', '2', 'a > 0,   a ≠ 1,   b > 0') },
      { say: 'A három azonosság: szorzatból összeg, hányadosból különbség, hatványból szorzás.', show: sor('green', '3', 'log (xy) = log x + log y      log (x/y) = log x − log y      log x<sup>n</sup> = n · log x') },
      { say: 'Ha az ismeretlen a kitevőben van, vedd mindkét oldal lg-ját, és a végén kerekíts aszerint, amit a feladat kér.', show: sor('amber', '4', 'ismeretlen a kitevőben:   mindkét oldal lg-ja, kerekítés a kérdés szerint') },
      { say: 'A következő videóban négy igazi érettségi feladat jön: kutya, hegymászó, népesség és baktériumok. Ügyes voltál, szia!', show: eredmeny('Jöhetnek a képletes feladatok! 💪') },
    ] },
  ],
};
