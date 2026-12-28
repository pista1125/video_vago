// Érettségi · 4. Hatvány, gyök, logaritmus · 4.3 A logaritmus · FELADATMEGOLDÁS: képletes feladatok (középszint)
// Hivatalos (OH) érettségi feladatok, a pontozás a javítási-értékelési útmutatókból (4 feladat, 28 pont + házi kihívás).
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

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

const telj = (e) => ({ ...e, teljes: true });
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const KEP = (id, html, leiras) => A.abra(id, html, leiras);
const HIBA = (html) => sor('red', '⚠️', '<b>Tipikus hiba:</b> ' + html);

module.exports = {
  id: 'erettsegi_4_3_logaritmus_feladatmegoldas',
  course: 'Érettségi · 4. Hatvány, gyök, logaritmus',
  lesson: 'Logaritmus – képletes feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a logaritmust. Most négy igazi érettségi feladat jön, összesen 28 pontért. Mindegyikben adnak egy képletet, és az ismeretlen a kitevőben van.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'A recept mindig ugyanaz: behelyettesítés, mindkét oldal lg-ja, a kitevő lehozása, és a végén kerekítés. De figyelj: mindegyik feladat mást kér a végén!',
      show: [{ t: 'emoji', e: '🧮', at: 0.1 }, { t: 'iras', text: 'lg mindkét oldalra', at: 0.45 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz egy kutya, egy hegymászó, a Föld népessége, és végül baktériumok.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Kutyaévek', szo: 'kutya' }, { html: 'Légnyomás a hegyen', szo: 'hegymászó' },
        { html: 'A Föld népessége', szo: 'népessége' }, { html: 'Baktériumok', szo: 'baktériumok' }] } },
    { say: 'Számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 4. Hatvány, gyök, logaritmus · 4.3', title: 'Logaritmus – képletes feladatok', steps: [] },
    // 2–3
    ...ket({ kicker: '1. feladat', title: 'Hány éves a kutya?', steps: [
      { say: 'Amerikai kutatók labradorok vizsgálatával képletet adtak arra, hány éves egy kutya emberévekben. Ha a kutya valódi életkora K év, akkor emberévekben E egyenlő 37-szer lg K, plusz 31. Egy kutya emberévekben 70 éves. Hány év, hány hónap a valódi életkora, egész hónapra kerekítve? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(1, 1, '2021. május · II. rész, 15. a)', 6, 'A kutya valódi életkorát években mérve jelölje <b>K</b>, ekkor az emberévekben kifejezett életkort (E) az alábbi képlettel kapjuk: <b>E = 37 · lg K + 31</b> (ahol K > 0,25).\nEgy kutya emberévekbe átszámított életkora <b>E = 70</b> év. Hány év, hány hónap ennek a kutyának a valódi életkora? Válaszát <b>egész hónapra kerekítve</b> adja meg!')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Behelyettesítünk: 70 egyenlő 37-szer lg K, plusz 31. Kivonunk mindkét oldalból 31-et.', show: lev('70', '37 · lg K + 31', '− 31') },
      { say: '39 egyenlő 37-szer lg K. Elosztjuk mindkét oldalt 37-tel: lg K egyenlő 39 per 37.', show: [lev('39', '37 · lg K', ': 37'), lev(tort('39', '37'), 'lg K', 'a logaritmus definíciója')] },
      { say: 'Itt most nem a kitevőben van az ismeretlen, hanem a logaritmus mögött. A definíció szerint: 10 a 39 per 37-ediken egyenlő K. Ez kb. 11,325.',
        show: [lev('10<sup>39/37</sup>', 'K'), lev('11,325', 'K', 'év', { jel: '≈' })] },
      { say: 'A 11 egész év. A maradék 0,325 év hány hónap? Egy év 12 hónap: 0,325-ször 12, az 3,9 hónap, kerekítve 4.', show: sor('indigo', '📅', '0,325 év = 0,325 · 12 ≈ 3,9 hónap ≈ 4 hónap') },
      { say: 'A kutya tehát 11 éves és 4 hónapos.', show: valasz('<b>11 év 4 hónap</b>') },
      { say: 'A tipikus hiba: a 11,3 évből 11 év 3 hónapot csinálni. A tizedesjegy nem hónap! Mindig szorozz 12-vel.', show: HIBA('11,3 év ≠ 11 év 3 hónap   –   a tizedes részt szorozd 12-vel!') },
      { say: 'A pontozás: behelyettesítés 1, lg K 1, K értéke 2, a hónapok 1, és a kerekített válasz 1 pont.', show: pontok('behelyettesítés 1 + lg K = 39/37: 1 + K ≈ 11,325: 2 + 3,9 hónap: 1 + 11 év 4 hónap: 1') },
    ] }),
    // 4
    { kicker: '2. feladat', title: 'Légnyomás a Mount Everesten', steps: [
      { say: 'A tengerszint felett h kilométer magasságban a légnyomás jól közelíthető a következő képlettel: p(h) egyenlő p(0)-szor 10 a mínusz 0,054 h-adikon. A tengerszinten a légnyomás 101 325 pascal. Az a) kérdés: mekkora a légnyomás a 8848 méter magas Mount Everest csúcsán? A b) kérdés: hány méter magasan lesz a légnyomás 60 ezer pascal, 100 méterre kerekítve? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 2, '2025. május · II. rész, 18. a), b)', 8, 'A tengerszint felett h kilométer magasságban mérhető p(h) légnyomás jól közelíthető a következő képlettel: <b>p(h) = p(0) · 10<sup>−0,054h</sup></b>. A képletben p(0) jelöli a tengerszinten mérhető légnyomást, ami <b>101 325 Pa</b>.\na) A Mount Everest <b>8848 méter</b> magas. Számítsa ki a megadott képlettel, hogy mekkora a Mount Everest csúcsán mérhető légnyomás!\nb) A képlet alapján hány méter magasságban lesz a légnyomás <b>60 000 Pa</b>? Válaszát <b>100 méterre kerekítve</b> adja meg!')), telj({ ...SZUNET().show, eltunik: true })] },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. a): a csúcson', steps: [
      { say: 'Az a) része még nem logaritmus, csak behelyettesítés. De vigyázz: a képletben h kilométerben van! 8848 méter az 8,848 kilométer.', show: sor('red', '1', '8848 m = <b>8,848 km</b>   –   a képletben h km-ben van!') },
      { say: 'Behelyettesítünk: 101 325-ször 10 a mínusz 0,054-szer 8,848-adikon.', show: sor('indigo', '2', 'p(8,848) = 101 325 · 10<sup>−0,054 · 8,848</sup>') },
      { say: 'A gép szerint ez kb. 33 723 pascal. A csúcson tehát a tengerszinti légnyomásnak csak kb. az egyharmada van.', show: valasz('p ≈ <b>33 723 Pa</b>') },
      { say: 'Ha 8848-at írsz be, a gép valami parányi számot ad ki, kb. nullát. Ez árulkodó: a hegyen nem tűnik el a levegő!', show: HIBA('8848-at beírva ≈ 0 Pa jön ki   –   a h kilométerben van!') },
      { say: 'Az a) 3 pont: az átváltás, a behelyettesítés, és az eredmény.', show: pontok('8,848 km: 1 + behelyettesítés: 1 + ≈ 33 723 Pa: 1') },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. b): hol lesz 60 000 Pa?', steps: [
      { say: 'Most a légnyomás adott, 60 ezer, és a magasságot keressük. A h a kitevőben van! Először elosztjuk mindkét oldalt 101 325-tel.', show: lev('60 000', '101 325 · 10<sup>−0,054h</sup>', ': 101 325') },
      { say: 'A bal oldalon kb. 0,592 lesz, a jobb oldalon 10 a mínusz 0,054 h-adikon.', show: lev('0,592', '10<sup>−0,054h</sup>', 'mindkét oldal lg-ja', { jel: '≈' }) },
      { say: 'Vesszük mindkét oldal lg-ját. A jobb oldalon az alap 10, ezért ott pont a kitevő marad. A bal oldalon lg 0,592 kb. mínusz 0,2277.', show: [lev('lg 0,592', '−0,054h', 'lg 0,592 ≈ −0,2277', { jel: '≈' }), lev('−0,2277', '−0,054h', ': (−0,054)', { jel: '≈' })] },
      { say: 'Osztunk mínusz 0,054-gyel. A két mínusz kiejti egymást: h kb. 4,22 kilométer.', show: lev('4,22', 'h', 'km', { jel: '≈' }) },
      { say: 'Ez kb. 4220 méter, 100 méterre kerekítve 4200 méter.', show: valasz('kb. <b>4200 m</b> magasan') },
      { say: 'Figyelj a mínuszjelre! Ha elveszíted, negatív magasság jön ki, a tenger alatt. Ez rögtön jelzi, hogy valami elcsúszott.', show: HIBA('elveszett mínuszjel   ⟶   h ≈ −4,2 km, a tenger alatt?') },
      { say: 'A b) 5 pont, és az utolsó csak a jó kerekítésért jár.', show: pontok('egyenlet 1 + 10<sup>−0,054h</sup> ≈ 0,592: 1 + lg: 1 + h ≈ 4,22 km: 1 + 4200 m: 1') },
    ] },
    // 7
    { kicker: '3. feladat', title: 'A Föld népessége', steps: [
      { say: 'Az ENSZ szerint a Föld népessége 2022 végén 8 milliárd fő volt, és a növekedés évente kb. 1 százalék. Az a) kérdés: hány fő élne 2100 végén, ha addig mindig évi 1 százalék lenne a növekedés? A b) kérdés: melyik évben érné el a népesség a 12 milliárdot? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(3, 2, '2023. május · II. rész, 15. a), b)', 8, 'Az ENSZ felmérése szerint a Föld népessége <b>8 milliárd fő</b> volt <b>2022 végén</b>. A Földön a népességnövekedés mértéke jelenleg körülbelül <b>évi 1%</b>.\na) Hány fő élne <b>2100 végén</b> a Földön, ha addig folyamatosan évi 1% lenne a népességnövekedés?\nb) <b>Melyik évben</b> érné el a <b>12 milliárd</b> főt a Föld népessége évi 1%-os növekedés mellett?')), telj({ ...SZUNET().show, eltunik: true })] },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. a): 2100 végén', steps: [
      { say: 'Évi 1 százalékos növekedés azt jelenti, hogy minden évben 1,01-gyel szorzunk.', show: sor('indigo', '1', '+1% évente   ⟶   minden évben · 1,01') },
      { say: 'Hány év telik el 2022 végétől 2100 végéig? 78.', show: sor('indigo', '2', '2100 − 2022 = 78 év') },
      { say: 'Tehát 8-szor 1,01 a hetvennyolcadikon. Ez kb. 17,38 milliárd.', show: sor('indigo', '3', '8 · 1,01<sup>78</sup> ≈ 17,38') },
      { say: 'Ennyien élnének 2100 végén: kb. 17,4 milliárd fő.', show: valasz('kb. <b>17,38 milliárd</b> fő') },
      { say: 'A tipikus hiba itt a 79 vagy a 77 év. A 2022 végétől a 2100 végéig pontosan 78 év telik el.', show: HIBA('79 év?   2022 végétől 2100 végéig <b>78</b> év telik el.') },
      { say: 'Az a) 3 pont.', show: pontok('78 év: 1 + 8 · 1,01<sup>78</sup>: 1 + ≈ 17,38 milliárd: 1') },
    ] },
    // 9
    { kicker: '3. feladat', title: '3. b): mikor lesz 12 milliárd?', steps: [
      { say: 'Jelölje n a 2022 után eltelt évek számát. A feltétel: 8-szor 1,01 az n-ediken egyenlő 12. Osztunk 8-cal.', show: lev('8 · 1,01<sup>n</sup>', '12', ': 8') },
      { say: '1,01 az n-ediken egyenlő 1,5. Az ismeretlen a kitevőben van, ezért vesszük mindkét oldal lg-ját.', show: [lev('1,01<sup>n</sup>', '1,5', 'mindkét oldal lg-ja'), lev('lg 1,01<sup>n</sup>', 'lg 1,5', 'hatvány logaritmusa')] },
      { say: 'A kitevő lejön szorzónak: n-szer lg 1,01 egyenlő lg 1,5. Osztunk lg 1,01-gyel: n kb. 40,75.', show: [lev('n · lg 1,01', 'lg 1,5', ': lg 1,01'), lev('n', `${tort('lg 1,5', 'lg 1,01')} ≈ 40,75`)] },
      { say: 'Most jön a kérdés: melyik évben? 40 év után még nincs meg a 12 milliárd, a 41. évben lesz meg. 2022 meg 41, az 2063.', show: sor('green', '📅', '40 év után még nem, a 41. évben igen:   2022 + 41 = 2063') },
      { say: 'Tehát 2063-ban érné el a népesség a 12 milliárdot.', show: valasz('<b>2063-ban</b>') },
      { say: 'A tipikus hiba: 2022 meg 40, az 2062. Ilyenkor még csak kb. 11,9 milliárd ember él a Földön, ezért felfelé kell kerekíteni!', show: HIBA('2062?   40,75 évet felfelé kell kerekíteni   ⟶   2063') },
      { say: 'A b) 5 pont: az egyenlet, az átalakítás, az n két pontot ér, és a végén az évszám.', show: pontok('egyenlet 1 + 1,01<sup>n</sup> = 1,5: 1 + n ≈ 40,75: 2 + 2063: 1') },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Baktériumok', steps: [
      { say: 'Egy kutató szerint a baktériumok száma az első néhány órában b(p) egyenlő 6-szor 1,015 a p-ediken. A p a mérés kezdete óta eltelt idő percben, a b(p) pedig a baktériumok száma ezer darabban. A b) kérdés: mennyi lesz a baktériumok száma 60 perc után? A c) kérdés: hányadik órában éri el a számuk a 600 ezret? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 2, '2024. október · II. rész, 13. b), c)', 6, 'A vizsgált baktériumok számát az első néhány órában a <b>b(p) = 6 · 1,015<sup>p</sup></b> képlettel jól lehet közelíteni. A képletben p jelöli a mérés kezdetétől eltelt időt <b>percben</b>, b(p) pedig p perc elteltével a baktériumok számát <b>ezer darabban</b> megadva.\nb) Mennyi lesz a baktériumok száma a mérés kezdetétől számított <b>60 perc</b> elteltével a képlet alapján?\nc) A mérés kezdetétől számítva <b>hányadik órában</b> éri el a baktériumok száma a <b>600 ezret</b> a képlet alapján?')), telj({ ...SZUNET().show, eltunik: true })] },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. b): 60 perc után', steps: [
      { say: 'A p percben van, ezért a 60 percet egyszerűen beírjuk: 6-szor 1,015 a hatvanadikon.', show: sor('indigo', '1', 'b(60) = 6 · 1,015<sup>60</sup> ≈ 14,66') },
      { say: 'Ez kb. 14,66. De ez ezer darabban van! Tehát kb. 14 660 baktérium.', show: valasz('kb. <b>14,7 ezer</b> ≈ 14 660 baktérium') },
      { say: 'Ha azt írod, hogy 14,66 baktérium, az furcsa: nem lehet 14 egész valahány baktérium. A mértékegységet a képlet leírásában adják meg, olvasd el!', show: HIBA('„14,66 baktérium”   –   a b(p) ezer darabban van!') },
      { say: 'A b) 2 pont.', show: pontok('6 · 1,015<sup>60</sup> ≈ 14,7 ezer: 2') },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. c): hányadik órában?', steps: [
      { say: 'A 600 ezer az ezer darabban 600. Tehát 6-szor 1,015 a p-ediken egyenlő 600. Osztunk 6-tal.', show: lev('6 · 1,015<sup>p</sup>', '600', ': 6') },
      { say: '1,015 a p-ediken egyenlő 100. A p a kitevőben van, ezért vesszük mindkét oldal lg-ját.', show: [lev('1,015<sup>p</sup>', '100', 'mindkét oldal lg-ja'), lev('lg 1,015<sup>p</sup>', 'lg 100', 'hatvány logaritmusa')] },
      { say: 'A kitevő lejön szorzónak, lg 100 pedig 2. Osztunk lg 1,015-tel: p kb. 309 perc.', show: [lev('p · lg 1,015', '2', ': lg 1,015'), lev('p', `${tort('2', 'lg 1,015')} ≈ 309,3`, 'perc')] },
      { say: 'De a kérdés az, hogy hányadik órában! 309 perc osztva 60-nal, kb. 5,16 óra. 5 óra már eltelt, tehát a hatodik óra folyik.', show: sor('green', '🕔', '309,3 : 60 ≈ 5,16 óra:   5 óra már eltelt') },
      { say: 'A hatodik órában éri el a baktériumok száma a 600 ezret.', show: valasz('a <b>6. órában</b>') },
      { say: 'A tipikus hiba az 5. óra. Gondolj a születésnapra: aki 5,16 éves, az már a hatodik évében jár. Az első óra 0-tól 1-ig tart, a hatodik 5-től 6-ig.', show: HIBA('„az 5. órában”?   Az 5,16 óra már a <b>6.</b> órába esik (5 és 6 óra között).') },
      { say: 'A c) 4 pont.', show: pontok('egyenlet 1 + 1,015<sup>p</sup> = 100: 1 + p ≈ 309 perc: 1 + a 6. órában: 1') },
    ] },
    // 13
    { kicker: 'Vizsgatipp', title: 'Mire figyelj a képletes feladatoknál?', steps: [
      { say: 'Nézzük, mit tanultunk! Először olvasd el, milyen mértékegységben van a képlet: kilométer, perc, ezer darab.', show: sor('blue', '1', 'mértékegység: <b>km</b>? <b>perc</b>? <b>ezer darab</b>?') },
      { say: 'Ha az ismeretlen a kitevőben van: osztással hozd a hatványt egyedül az egyik oldalra, aztán vedd mindkét oldal lg-ját.', show: sor('purple', '2', 'a hatvány egyedül   ⟶   mindkét oldal lg-ja   ⟶   osztás') },
      { say: 'Közben ne kerekíts! A gép tartsa a teljes értéket.', show: sor('amber', '3', 'közben <b>ne kerekíts</b>!') },
      { say: 'És a végén: mit kérdez a feladat? Éveket és hónapokat, 100 métert, egy évszámot, vagy hogy hányadik órában? A kerekítés is pontot ér.', show: sor('green', '4', 'a végén: év és hónap? 100 m? melyik év? hányadik óra?') },
    ] },
    // 14
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, négy feladat, 28 pont! Jöjjön a házi kihívás: egy új autó értéke havonta 1 százalékkal csökken. Hány hónap alatt csökken a felére?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: '2022. május · II. rész, 16. c)', pont: 5, html: 'Az exponenciális modell szerint az új autó értéke <b>havonta 1%-kal csökken</b>. Hány hónap alatt csökken a <b>felére</b> az autó értéke az exponenciális modell szerint?' } },
      { say: 'Segítség: ha 1 százalékkal csökken, akkor minden hónapban 0,99-dal szorzunk. Az autó árát nem is kell tudnod!', show: jegyzet('Havonta · 0,99. Az ár nem is kell: 0,99<sup>n</sup> = 0,5') },
      { say: 'És figyelj a végén: a felére csökken, tehát hány teljes hónap kell?', show: sor('amber', '➕', 'A végén: hány <b>teljes</b> hónap kell?') },
      { say: 'Az exponenciális egyenletekről szóló videóban ezekre a feladatokra még visszatérünk, és megnézzük a többi kitevős egyenletet is.', show: sor('purple', '➡️', 'Folytatás: 6.6 Exponenciális egyenletek') },
      { say: 'Ezzel a logaritmus a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan a logaritmus! 💪') },
    ] },
  ],
};
