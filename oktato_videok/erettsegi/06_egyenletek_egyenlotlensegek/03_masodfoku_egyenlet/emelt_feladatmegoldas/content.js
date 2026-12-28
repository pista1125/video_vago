// Érettségi · 6. Egyenletek és egyenlőtlenségek · 6.3 Másodfokú egyenlet, Viète-formulák · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2020. máj. 4. a), b), c); 2020. okt. 1. a) és 3. a); 2026. máj. 1. b); 2024. okt. 4. a); 2025. máj. 5. a)
// (összesen 46 pont; a pontozás a javítási-értékelési útmutatókból). A házi kihívás is hivatalos: 2026. okt. 9. d).
// Az emelt tananyag példáit nem ismétli. Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const X1 = 'x<sub>1</sub>', X2 = 'x<sub>2</sub>';
const X12 = 'x<sub>1,2</sub>';
const NY = (html) => `<span style="display:inline-block;width:0;white-space:nowrap">${html}</span>`;  // hosszú jobb oldal: átnyúlhat az üres műveleti oszlopba
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const ROSSZ = (html) => sor('red', '✗', html);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const PAR = `${N('x')} − (4p + 1)x + 2p = 0`;

module.exports = {
  id: 'erettsegi_6_3_emelt_masodfoku_egyenlet_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Másodfokú egyenlet – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megnézted a másodfokú egyenlet emelt szintű eszközeit. Most nyolc igazi emelt szintű érettségi feladatrészen gyakorolunk, ez 46 pont.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két valós szám összege 10, a szorzata 26. Melyik ez a két szám?',
      show: [{ t: 'iras', text: 'u + v = 10', at: 0.25 }, { t: 'iras', text: 'u · v = 26', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A harmadik feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz paraméteres egyenlet Viète-formulákkal, függvény zérushelye, érmék és dobozok, törtes szöveges feladat, háromszög és egy százalékos feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Paraméter és Viète', szo: 'paraméteres' }, { html: 'Zérushely', szo: 'zérushelye' },
        { html: 'Szöveges feladatok', szo: 'érmék' }, { html: 'Háromszög', szo: 'háromszög' }, { html: 'Százalék', szo: 'százalékos' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.3', title: 'Másodfokú egyenlet – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Mindig két gyök?', steps: [
      KARTYA('Adott az x négyzet mínusz 4p plusz 1-szer x, plusz 2p egyenlő nulla másodfokú egyenlet, ahol p valós paraméter. Igazold, hogy bármely p esetén két különböző valós gyöke van!', 1, 2, '2020. május · emelt, I. rész, 4. a)', 3,
        `Adott az  ${PAR}  másodfokú egyenlet, ahol p valós paraméter.\nIgazolja, hogy bármely valós p érték esetén az egyenletnek két különböző valós gyöke van!`),
      { say: 'Két különböző valós gyök pontosan akkor van, ha a diszkrimináns pozitív. Írjuk fel! A b mínusz 4p plusz 1, a négyzete 4p plusz 1 a négyzeten.', show: [lev('D', `${N('(4p + 1)')} − 4 · 1 · 2p`, 'zárójelbontás'), lev('', `16${N('p')} + 8p + 1 − 8p`, 'összevonás')] },
      { say: 'A 8p kiesik, és 16p négyzet plusz 1 marad.', show: lev('', `16${N('p')} + 1`) },
      { say: 'Mivel p négyzet legalább nulla, a D legalább 1, tehát mindig pozitív. Az állítást igazoltuk.', show: valasz(`${N('p')} ≥ 0  ⟶  D = 16${N('p')} + 1 ≥ 1 &gt; 0   minden p-re`) },
      { say: 'Ez 3 pont: a feltétel kimondása 1, a diszkrimináns 1, az indoklás 1. Az indoklás, hogy p négyzet nem negatív, nem maradhat el!', show: pontok('D &gt; 0 feltétel 1 + D = 16p² + 1: 1 + indoklás (p² ≥ 0) 1') },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Az egyik gyök 3', steps: [
      KARTYA('Ugyanez az egyenlet. Ha az egyik gyöke 3, mennyi a másik?', 2, 2, '2020. május · emelt, I. rész, 4. b)', 4,
        `Adott az  ${PAR}  másodfokú egyenlet, ahol p valós paraméter.\nHa az egyenlet egyik gyöke 3, akkor mennyi a másik gyöke?`),
      { say: 'Ha a 3 gyök, behelyettesítve igaz: 9 mínusz 3-szor 4p plusz 1, plusz 2p egyenlő nulla. Kibontom: 9 mínusz 12p mínusz 3 plusz 2p. Összevonva 6 mínusz 10p egyenlő nulla.', show: [lev('9 − 3(4p + 1) + 2p', '0', 'zárójelbontás'), lev('9 − 12p − 3 + 2p', '0', 'összevonás'), lev('6 − 10p', '0', '+ 10p')] },
      { say: 'Hozzáadok 10p-t: 6 egyenlő 10p. Osztok 10-zel: p egyenlő 0,6.', show: [lev('6', '10p', ': 10'), lev('0,6', 'p')] },
    ] },
    // 4
    { kicker: '2. feladat', title: '2. megoldás: a másik gyök', steps: [
      { say: 'A p helyére 0,6-ot írok: 4p plusz 1 az 3,4, 2p pedig 1,2. Az egyenlet: x négyzet mínusz 3,4x plusz 1,2 egyenlő nulla.', show: lev(`${N('x')} − 3,4x + 1,2`, '0', `${X1}${X2} = 1,2`, { tone: 'purple' }) },
      { say: 'A Viète-formula szerint a gyökök szorzata 1,2. Az egyik gyök 3, tehát 3-szor x kettő egyenlő 1,2. Osztok 3-mal: a másik gyök 0,4.', show: [lev(`3 · ${X2}`, '1,2', ': 3', { tone: 'purple' }), lev(X2, '0,4', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés az összeggel: 3 plusz 0,4 az 3,4, éppen mínusz b. Stimmel.', show: ELL('3 + 0,4 = 3,4 = −b ✓      3 · 0,4 = 1,2 = c ✓') },
      { say: 'A másik gyök 0,4. Ez 4 pont: a behelyettesítés 1, a p 1, az egyenlet 1, a másik gyök 1.', show: [valasz('a másik gyök:  <b>0,4</b>'), pontok('behelyettesítés 1 + p = 0,6: 1 + az egyenlet 1 + másik gyök 1')] },
    ] },
    // 5
    { kicker: '3. feladat', title: 'A gyökök négyzetösszege 7', steps: [
      KARTYA('Ugyanez az egyenlet. Határozd meg p értékét úgy, hogy a gyökök négyzetösszege 7 legyen!', 3, 3, '2020. május · emelt, I. rész, 4. c)', 6,
        `Adott az  ${PAR}  másodfokú egyenlet, ahol p valós paraméter.\nHatározza meg a p paraméter értékét úgy, hogy az egyenlet gyökeinek négyzetösszege 7 legyen!`),
      { say: 'A négyzetösszeg legyen 7. Az a) részben láttuk: mindig két valós gyök van, így a Viète-formulák használhatók. A négyzetösszeg az összeg négyzete mínusz a kétszeres szorzat.', show: [lev(`${N(X1)} + ${N(X2)}`, '7', 'átírás összegre és szorzatra'), lev(`${N(`(${X1} + ${X2})`)} − 2${X1}${X2}`, '7', `${X1} + ${X2} = 4p + 1,   ${X1}${X2} = 2p`)] },
      { say: 'Az összeg 4p plusz 1, a szorzat 2p. Beírom: 4p plusz 1 a négyzeten, mínusz 2-szer 2p egyenlő 7.', show: lev(`${N('(4p + 1)')} − 2 · 2p`, '7') },
    ] },
    // 6
    { kicker: '3. feladat', title: '3. megoldás: két p érték', steps: [
      { say: 'Kibontom a zárójelet: 16p négyzet plusz 8p plusz 1 mínusz 4p egyenlő 7. Kivonok 7-et, és összevonok: 16p négyzet plusz 4p mínusz 6 egyenlő nulla. Osztok 2-vel.', show: [lev(`16${N('p')} + 8p + 1 − 4p`, '7', '− 7,  összevonás'), lev(`16${N('p')} + 4p − 6`, '0', ': 2'), lev(`8${N('p')} + 2p − 3`, '0')] },
      { say: 'Megoldóképlet: a gyökjel alatt 4 plusz 96, az 100, a gyöke 10.', show: [lev('p<sub>1,2</sub>', tort('−2 ± √(4 + 96)', '16')), lev('p<sub>1,2</sub>', tort('−2 ± 10', '16'))] },
      { say: 'A p értékei: 8 per 16, az 0,5, és mínusz 12 per 16, az mínusz 0,75.', show: [lev('p<sub>1</sub>', '0,5'), lev('p<sub>2</sub>', '−0,75')] },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: ellenőrzés', steps: [
      { say: 'Ellenőrzés p egyenlő 0,5-re: az egyenlet x négyzet mínusz 3x plusz 1, az összeg 3, a szorzat 1, a négyzetösszeg 9 mínusz 2, az 7. p egyenlő mínusz 0,75-re: összeg mínusz 2, szorzat mínusz 1,5, négyzetösszeg 4 plusz 3, az is 7.',
        show: ELL(`p = 0,5 → ${N('3')} − 2 · 1 = 7 ✓      p = −0,75 → ${N('(−2)')} − 2 · (−1,5) = 7 ✓`) },
      { say: 'Mindkét érték jó: p egyenlő 0,5, vagy p egyenlő mínusz 0,75.', show: valasz('p = <b>0,5</b>   vagy   p = <b>−0,75</b>') },
      { say: 'Ez 6 pont. A tipikus hiba: a négyzetösszeget az összeg négyzetének veszik, és lemarad a mínusz 2-szer a szorzat.',
        show: [pontok('négyzetösszeg átírása 1 + Viète 2 + egyenlet 1 + rendezés 1 + két p érték 1'), jegyzet(`${N(X1)} + ${N(X2)} ≠ ${N(`(${X1} + ${X2})`)}: le kell vonni a 2${X1}${X2}-t!`)] },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Két valós szám összege 10, a szorzata 26. Melyik ez a két szám?', show: sor('blue', '❓', 'u + v = 10,      u · v = 26') },
      { say: 'A Viète-formulák megfordítása szerint ez a két szám az x négyzet mínusz 10x plusz 26 egyenlő nulla egyenlet két gyöke.', show: lev(`${N('x')} − 10x + 26`, '0', 'összeg: 10,   szorzat: 26') },
      { say: 'A diszkrimináns: 100 mínusz 104, az mínusz 4. Negatív! Nincs valós gyök.', show: [lev('D', '100 − 104 = −4'), ROSSZ('D &lt; 0:   nincs valós gyök')] },
      { say: 'Tehát nincs ilyen két valós szám! Másképp is látszik: ha az összeg 10, a szorzat legfeljebb 5-ször 5, vagyis 25 lehet. A 26 túl sok.', show: valasz('<b>nincs</b> ilyen két valós szám      (összeg 10 ⟶ szorzat ≤ 5 · 5 = 25)') },
      { say: 'Ezért mondtam az emelt tananyagban: Viète előtt mindig nézd meg a diszkriminánst!', show: jegyzet('Viète csak akkor, ha D ≥ 0!') },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Zérushely a tartományon', steps: [
      KARTYA('Adott az f függvény a 0 és 130 közötti nyílt intervallumon: 900 mínusz 0,25-ször x mínusz 60 a négyzeten. Add meg az f zérushelyét!', 4, 2, '2020. október · emelt, I. rész, 1. a)', 4,
        `Adott az  f: ]0; 130[ → R,  f(x) = 900 − 0,25${N('(x − 60)')}  függvény.\nAdja meg az f zérushelyét!`),
      { say: 'A zérushely ott van, ahol f x nulla: 900 mínusz 0,25-ször x mínusz 60 a négyzeten egyenlő nulla. Kibontom: 900 mínusz 0,25x négyzet plusz 30x mínusz 900. A 900-as tagok kiesnek!', show: [lev(`900 − 0,25${N('(x − 60)')}`, '0', 'zárójelbontás'), lev(`900 − 0,25${N('x')} + 30x − 900`, '0', 'összevonás'), lev(`−0,25${N('x')} + 30x`, '0', 'x kiemelése')] },
      { say: 'Ez hiányos egyenlet: kiemelem az x-et. x-szer mínusz 0,25x plusz 30 egyenlő nulla. Az egyik tényező nulla: az első gyök 0.', show: [lev('x(−0,25x + 30)', '0'), lev(X1, '0')] },
      { say: 'Vagy a zárójel nulla: mínusz 0,25x plusz 30 egyenlő nulla. Kivonok 30-at, és osztok mínusz 0,25-dal: a második gyök 120.', show: [lev('−0,25x + 30', '0', '− 30', { uj: true }), lev('−0,25x', '−30', ': (−0,25)'), lev(X2, '120')] },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: benne van-e a tartományban?', steps: [
      { say: 'Gyorsabban is megy, kibontás nélkül! Hozzáadom a négyzetes tagot: 900 egyenlő 0,25-ször x mínusz 60 a négyzeten. Szorzok 4-gyel: 3600 egyenlő x mínusz 60 a négyzeten.', show: [lev('900', `0,25${N('(x − 60)')}`, '· 4', { tone: 'purple' }), lev('3600', N('(x − 60)'), '√   (két előjel: ±)', { tone: 'purple' })] },
      { say: 'Gyököt vonok: plusz-mínusz 60 egyenlő x mínusz 60. Hozzáadok 60-at: x egyenlő 120, vagy x egyenlő 0.', show: [lev('±60', 'x − 60', '+ 60', { tone: 'purple' }), lev('120   vagy   0', 'x', null, { tone: 'purple' })] },
      { say: 'De a 0 nincs benne a nyílt intervallumban! Ezért az egyetlen zérushely a 120. Ellenőrzés: 900 mínusz 0,25-ször 3600, az 0.', show: [ROSSZ('x = 0 ∉ ]0; 130[   ⟶   nem zérushely'), ELL(`f(120) = 900 − 0,25 · ${N('60')} = 0 ✓`)] },
      { say: 'A zérushely 120. Ez 4 pont, és az utolsó pont a 0 kizárásáért jár!', show: [valasz('az f zérushelye:  <b>120</b>'), pontok('egyenlet 1 + rendezés 1 + x = 0 vagy 120: 1 + a 0 kizárása 1')] },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Érmék és dobozok', steps: [
      KARTYA('Van néhány dobozunk és érménk. Ha minden dobozba egy érmét teszünk, m érme kimarad. Ha minden dobozba m érmét tennénk, m dobozba nem jutna érme. Hány érménk lehet, ha 6 doboz van?', 5, 3, '2020. október · emelt, I. rész, 3. a)', 6,
        'Van néhány dobozunk és valahány érménk. Ha minden dobozba egy érmét teszünk, akkor m darab érme kimarad. Ha minden dobozba pontosan m db érmét akarunk tenni, akkor m dobozba nem jut érme (m ≠ 1).\nHány érménk lehet, ha a dobozok száma 6?'),
      { say: 'Legyen e az érmék száma. Az első mondat: 6 dobozba egy-egy érme, és m kimarad. Tehát e egyenlő 6 plusz m.', show: lev('e', '6 + m') },
      { say: 'A második: m dobozba nem jut érme, tehát 6 mínusz m dobozba jut, mindegyikbe m darab. e egyenlő 6 mínusz m, szorozva m-mel.', show: lev('e', '(6 − m) · m') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: két lehetőség', steps: [
      { say: 'A kettő egyenlő: 6 plusz m egyenlő 6 mínusz m, szorozva m-mel. Kibontom: a jobb oldal 6m mínusz m négyzet. Mindent balra rendezek: m négyzet mínusz 5m plusz 6 egyenlő nulla.', show: [lev('6 + m', '(6 − m) · m', 'zárójelbontás'), lev('6 + m', `6m − ${N('m')}`, `+ ${N('m')} − 6m`), lev(`${N('m')} − 5m + 6`, '0', 'összeg: 5,   szorzat: 6')] },
      { say: 'Két szám, amelyek összege 5, szorzata 6: a 2 és a 3. Mindkettő jó, mert m nem 1, és 6-nál kisebb.', show: [lev('m<sub>1</sub>', '2'), lev('m<sub>2</sub>', '3')] },
      { say: 'Az érmék száma 6 plusz m: az első esetben 8, a másodikban 9.', show: [lev('e<sub>1</sub>', '6 + 2 = 8', null, { uj: true, tone: 'purple' }), lev('e<sub>2</sub>', '6 + 3 = 9', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés a szövegben: 8 érménél 2 kimarad, és ha mindenhová 2 kerül, 4 dobozba jut, 2 üres marad. 9 érménél 3 kimarad, és 3-asával 3 dobozba jut, 3 üres marad.',
        show: ELL('e = 8: kimarad 2, és 6 − 4 = 2 doboz üres ✓      e = 9: kimarad 3, és 6 − 3 = 3 doboz üres ✓') },
      { say: '8 vagy 9 érménk lehet.', show: valasz('<b>8</b> vagy <b>9</b> érménk lehet') },
      { say: 'Ez 6 pont. A tipikus hiba: csak az egyik megoldást adják meg. Ha két gyök jön ki, mindkettőt vizsgáld meg a szövegben!',
        show: [pontok('két egyenlet 2 + másodfokú egyenlet 1 + m = 2 vagy 3: 1 + e = 8 vagy 9: 1 + ellenőrzés 1'), jegyzet('Két gyök ⟶ két lehetséges válasz: mindkettőt ellenőrizd!')] },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Alma és mandarin', steps: [
      KARTYA('1 kg alma és 1 kg mandarin ára összesen 14 peták. Döme 1 kg-mal több almát vett, mint mandarint. Az almáért 21, a mandarinért 20 petákot fizetett. Hány kg almát vett, és mennyibe került 1 kg alma?', 6, 3, '2026. május · emelt, I. rész, 1. b)', 8,
        'A piacon 1 kg alma és 1 kg mandarin ára összesen 14 peták. Döme 1 kg-mal több almát vásárolt, mint mandarint. Az almáért 21, a mandarinért 20 petákot fizetett.\nHány kg almát vásárolt Döme, és hány petákba került 1 kg alma?'),
      { say: 'Legyen x az alma tömege kilogrammban. A mandarin x mínusz 1, és x nagyobb 1-nél. Az egységárak: 21 per x, és 20 per x mínusz 1. Az összegük 14.', show: lev(`${tort('21', 'x')} + ${tort('20', 'x − 1')}`, '14', '· x(x − 1)      (x &gt; 1)') },
      { say: 'A közös nevezővel szorozva: 21-szer x mínusz 1, plusz 20x egyenlő 14x-szer x mínusz 1.', show: lev('21(x − 1) + 20x', '14x(x − 1)', 'zárójelbontás') },
      { say: 'Kibontom, és a bal oldalon összevonok: 41x mínusz 21 egyenlő 14x négyzet mínusz 14x. Mindent jobbra rendezek: nulla egyenlő 14x négyzet mínusz 55x plusz 21.', show: [lev('41x − 21', `14${N('x')} − 14x`, '− 41x + 21'), lev('0', `14${N('x')} − 55x + 21`)] },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: melyik gyök jó?', steps: [
      { say: 'Megoldóképlet: a gyökjel alatt 3025 mínusz 1176, az 1849, a gyöke 43.', show: [lev(X12, tort('55 ± √(3025 − 1176)', '28')), lev(X12, tort('55 ± 43', '28'))] },
      { say: 'A gyökök: 98 per 28, az 3,5, és 12 per 28, az három heted.', show: [lev(X1, '3,5'), lev(X2, tort('3', '7'))] },
      { say: 'A három heted kisebb 1-nél, akkor a mandarin tömege negatív lenne. Nem megoldás!', show: ROSSZ(`x = 3/7 &lt; 1: a mandarin tömege negatív lenne, nem megoldás`) },
      { say: 'Tehát 3,5 kg almát vett, és 1 kg alma 21 per 3,5, vagyis 6 peták.', show: sor('green', '•', `x = 3,5 kg alma,      1 kg alma: 21 : 3,5 = 6 peták`) },
      { say: 'Ellenőrzés a szövegben: a mandarin 2,5 kg, egy kilója 14 mínusz 6, vagyis 8 peták. 2,5-ször 8 valóban 20 peták.', show: ELL('mandarin: 2,5 kg · 8 peták = 20 peták ✓      6 + 8 = 14 ✓') },
      { say: 'Döme 3,5 kg almát vett, és 1 kg alma 6 petákba került. Ez 8 pont.', show: [valasz('<b>3,5 kg</b> alma,   1 kg alma <b>6 peták</b>'), pontok('egyenlet 2 + beszorzás 1 + rendezés 1 + 3,5 kg: 1 + 6 peták 1 + 3/7 kizárása 1 + ellenőrzés 1')] },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Háromszög 120°-os szöggel', steps: [
      KARTYA('Egy háromszög oldalaira b egyenlő a plusz 4, c egyenlő a plusz 8 centiméter. A legnagyobb szöge 120 fok. Határozd meg az oldalak hosszát!', 7, 3, '2024. október · emelt, I. rész, 4. a)', 6,
        'Tekintsük azokat a háromszögeket, amelyeknek a, b és c oldalaira teljesül, hogy (centiméterben mérve) b = a + 4 és c = a + 8.\nAdott egy ilyen tulajdonságú háromszög, melynek legnagyobb szöge 120°. Határozza meg a háromszög oldalainak hosszát!'),
      { say: 'A legnagyobb szög a leghosszabb oldallal szemben van, ez a c. Írjuk fel a koszinusztételt a c oldalra!', show: lev(N('(a + 8)'), NY(`${N('a')} + ${N('(a + 4)')} − 2a(a + 4) · cos 120°`)) },
      { say: 'A koszinusz 120 fok mínusz egyketted, így az utolsó tag plusz a-szor a plusz 4 lesz.', show: lev(N('(a + 8)'), `${N('a')} + ${N('(a + 4)')} + a(a + 4)`, 'cos 120° = −0,5') },
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: az oldalak', steps: [
      { say: 'Kibontom a zárójeleket. A bal oldal a négyzet plusz 16a plusz 64. A jobb oldalon összevonva 3a négyzet plusz 12a plusz 16.', show: [lev(`${N('a')} + 16a + 64`, NY(`${N('a')} + ${N('a')} + 8a + 16 + ${N('a')} + 4a`)), lev(`${N('a')} + 16a + 64`, `3${N('a')} + 12a + 16`, `− ${N('a')} − 16a − 64`)] },
      { say: 'Mindent jobbra rendezek: nulla egyenlő 2a négyzet mínusz 4a mínusz 48. Osztok 2-vel.', show: [lev('0', `2${N('a')} − 4a − 48`, ': 2'), lev('0', `${N('a')} − 2a − 24`, 'összeg: 2,   szorzat: −24')] },
      { say: 'Két szám, amelyek szorzata mínusz 24, összege 2: a 6 és a mínusz 4. Oldalhossz nem lehet negatív.', show: [lev('a<sub>1</sub>', '6'), lev('a<sub>2</sub>', '−4'), ROSSZ('a = −4: oldalhossz nem lehet negatív, nem megoldás')] },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: ellenőrzés', steps: [
      { say: 'Ellenőrzés: 14 a négyzeten 196. A jobb oldal 36 plusz 100 plusz 60, az is 196. És 6 plusz 10 nagyobb 14-nél, a háromszög létezik.', show: ELL(`${N('14')} = 196,   36 + 100 + 6 · 10 = 196 ✓      6 + 10 &gt; 14 ✓`) },
      { say: 'Az oldalak: 6, 10 és 14 centiméter.', show: valasz('a = <b>6 cm</b>,   b = <b>10 cm</b>,   c = <b>14 cm</b>') },
      { say: 'Ez 6 pont. A tipikus hiba: a koszinusz 120 fokot pozitívnak veszik, és mínusz marad az utolsó tag előtt. A tompaszög koszinusza negatív!',
        show: [pontok('a 120° a c-vel szemben 1 + koszinusztétel 1 + rendezés 2 + a = 6 (−4 nem) 1 + oldalak 1'), jegyzet('cos 120° = −0,5: a tompaszög koszinusza negatív!')] },
    ] },
    // 18
    { kicker: '8. feladat', title: 'Kitűnő tanulók', steps: [
      KARTYA('Egy iskolának 510 tanulója van. A fiúk p százaléka, a lányok p plusz 3 százaléka lett kitűnő, így 13 fiú és 20 lány kitűnő. Határozd meg a fiúk és a lányok számát!', 8, 3, '2025. május · emelt, II. rész, 5. a)', 9,
        'Egy iskolának 510 tanulója van. Év végén a fiúk p százaléka, a lányok p + 3 százaléka lett kitűnő, így 13 fiú és 20 lány kitűnő tanuló van.\nHatározza meg a fiúk és a lányok számát ebben az iskolában!'),
      { say: 'Legyen n a fiúk száma, a lányoké 510 mínusz n. Az első egyenlet: n-szer p per 100 egyenlő 13. Szorzok 100-zal, és osztok p-vel: n egyenlő 1300 per p.',
      show: [lev(`n · ${tort('p', '100')}`, '13', '· 100,   : p'), lev('n', tort('1300', 'p'))] },
      { say: 'A második egyenlet: 510 mínusz n, szorozva p plusz 3 per 100-zal, egyenlő 20. Szorzok 100-zal.', show: [lev(`(510 − n) · ${tort('p + 3', '100')}`, '20', '· 100', { uj: true, tone: 'purple' }), lev('(510 − n)(p + 3)', '2000', null, { tone: 'purple' })] },
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: a másodfokú egyenlet', steps: [
      { say: 'Az n helyére beírom az 1300 per p-t. A két oldalt felcserélem, hogy jobban elférjen: 2000 egyenlő 510 mínusz 1300 per p, szorozva p plusz 3-mal.', show: lev('2000', `(510 − ${tort('1300', 'p')})(p + 3)`, 'zárójelbontás') },
      { say: 'Kibontva: 510p plusz 1530 mínusz 1300 mínusz 3900 per p. 1530 mínusz 1300, az 230. Mindkét oldalt szorzom p-vel.', show: [lev('2000', `510p + 1530 − 1300 − ${tort('3900', 'p')}`, 'összevonás'), lev('2000', `510p + 230 − ${tort('3900', 'p')}`, '· p')] },
      { say: '2000p egyenlő 510p négyzet plusz 230p mínusz 3900. Kivonok 2000p-t: nulla egyenlő 510p négyzet mínusz 1770p mínusz 3900. Osztok 30-cal: nulla egyenlő 17p négyzet mínusz 59p mínusz 130.',
      show: [lev('2000p', `510${N('p')} + 230p − 3900`, '− 2000p'), lev('0', `510${N('p')} − 1770p − 3900`, ': 30'), lev('0', `17${N('p')} − 59p − 130`)] },
    ] },
    // 20
    { kicker: '8. feladat', title: '8. megoldás: a két gyök és a válasz', steps: [
      { say: 'Megoldóképlet: a gyökjel alatt 3481 plusz 8840, az 12 321, a gyöke 111.', show: [lev('p<sub>1,2</sub>', tort('59 ± √(3481 + 8840)', '34')), lev('p<sub>1,2</sub>', tort('59 ± 111', '34'))] },
      { say: 'A pozitív gyök: 170 per 34, az 5. A másik mínusz 52 per 34, vagyis mínusz 26 tizenheted. Ez negatív, százalék pedig itt nem lehet negatív.', show: [lev('p<sub>1</sub>', '5'), lev('p<sub>2</sub>', `−${tort('26', '17')}`, 'negatív, nem megoldás')] },
      { say: 'Ekkor n egyenlő 1300 per 5, az 260 fiú, és 510 mínusz 260, az 250 lány.', show: [lev('n', `${tort('1300', '5')} = 260`, 'fiú', { uj: true, tone: 'green' }), lev('510 − n', '510 − 260 = 250', 'lány', { tone: 'green' })] },
      { say: 'Ellenőrzés: 260-nak az 5 százaléka 13, és 250-nek a 8 százaléka 20.', show: ELL('260 · 0,05 = 13 ✓      250 · 0,08 = 20 ✓') },
      { say: 'A fiúk száma 260, a lányoké 250. Ez 9 pont, és a másodfokú egyenlet csak a közepe: a felírás és az ellenőrzés is pontot ér.', show: [valasz('<b>260 fiú</b> és <b>250 lány</b>'), pontok('jelölés 1 + egyenletrendszer 1 + rendezés 1 + egy ismeretlen kiküszöbölése, másodfokú egyenlet 3 + p = 5, n = 260: 1 + válasz 1 + ellenőrzés 1')] },
    ] },
    // 21
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Paraméteres egyenletnél a Viète-formulák előtt nézd meg, van-e két valós gyök.', show: sor('blue', '1', 'Viète előtt: D ≥ 0? (a 4. a) rész éppen ezt igazolta)') },
      { say: 'A szimmetrikus kifejezést írd át összegre és szorzatra: a négyzetösszeg S négyzet mínusz 2P.', show: sor('purple', '2', `${N(X1)} + ${N(X2)} = ${N('S')} − 2P`) },
      { say: 'Szöveges feladatnál a kikötésből jön a szűrés: x nagyobb 1-nél, az intervallum nyílt, a hossz pozitív. A kizárást írd le!', show: sor('red', '3', 'kikötés ⟶ szűrés ⟶ <b>írásban</b> kizárni a rossz gyököt') },
      { say: 'Ha két jó gyök marad, mindkettő válasz lehet, mint az érméknél.', show: sor('amber', '4', 'két jó gyök ⟶ két válasz') },
      { say: 'És a végén ellenőrzés a szövegben. Emelt szinten is pontot ér!', show: sor('green', '5', 'ellenőrzés a <b>szövegben</b>') },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: nyolc emelt szintű feladatrész, 46 pont! Jöjjön a házi kihívás, ez is igazi érettségi feladat. A h x egyenlő ax négyzet plusz 6x plusz c függvénynek, ahol a és c pozitív egészek, két zérushelye van, és a minimumát mínusz másfélnél veszi fel. Mennyi lehet az a és a c?',
        show: { ...feladat(0, 3, '2026. október · emelt, II. rész, 9. d)', 5, `Tekintsük a valós számok halmazán értelmezett  h(x) = a${N('x')} + 6x + c  függvényt, ahol a és c pozitív egész paraméterek.\nHatározza meg a és c lehetséges értékeit, ha tudjuk, hogy a függvénynek két zérushelye van, minimumát pedig −${tort('3', '2')}-ben veszi fel!`), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: a parabola csúcsa mínusz b per 2a-nál van. Két zérushely pedig azt jelenti, hogy a diszkrimináns pozitív.', show: jegyzet('Tipp: csúcs: x = −b/(2a);   két zérushely: D &gt; 0') },
      { say: 'Ezzel az emelt szintű másodfokú egyenlet a zsebedben van. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű másodfokú egyenlet! 💪') },
    ] },
  ],
};
