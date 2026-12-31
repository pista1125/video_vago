// Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek · 7.4 Megtakarítás, hitel, törlesztés · EMELT SZINTŰ FELADATMEGOLDÁS
// Hét saját, emelt szintű gyakorló feladat (pont nélkül) és a házi kihívás. A 2020–2026-os emelt szintű feladatsorokban nincs
// rendszeres befizetéses vagy törlesztéses feladat (a feladattérkép mértani sorozatos feladatai nem pénzügyiek; a 2021. máj. 3. b)
// két egyszeri befektetésről szól, az a 7.3 E-ben van). Az emelt tananyag példáit nem ismétli. Párja: ../emelt_tananyag.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, tort, SZUNET, lev } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const HS = (b, j, muv, o) => lev(b, `<span style="display:inline-block;min-width:800px;white-space:nowrap">${j}</span>`, muv, o);
const OK = (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:380px;white-space:nowrap">${b}</span>`, `<span style="display:inline-block;min-width:770px;white-space:nowrap">${j}</span>`, muv, o);
const AK = (j, muv) => lev('A<sub>k+1</sub>', `<span style="display:inline-block;min-width:700px;white-space:nowrap">${j}</span>`, muv);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, GY, null, html)), telj({ ...SZUNET().show, eltunik: true })] });
const TT = (Hs, q, n, r) => `${Hs} · ${H(q, n)} · ${T(r, `${H(q, n)} − 1`)}`;   // a részlet képlete számokkal
// egyenlőtlenség egy sora: bal oldal, jobb oldal, reláció, művelet
const EGY = (b, j, jel, muv, o) => lev(b, j, muv, { jel, ...o });

module.exports = {
  id: 'erettsegi_7_4_emelt_hitel_megtakaritas_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek',
  lesson: 'Megtakarítás, hitel, törlesztés – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban levezettük a hitel és a megtakarítás képleteit. Most hét emelt szintű feladaton gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egymillió forint hitel évi 10 százalékra. Ha évente 150 ezret fizetsz, valamennyi idő alatt fizeted vissza. Ha kétszer annyit, 300 ezret, akkor fele annyi idő alatt?',
      show: [{ t: 'iras', text: '150 000 Ft/év ⟶ n év', at: 0.2 }, { t: 'iras', text: '300 000 Ft/év ⟶ n/2 év?', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A harmadik feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.4 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.6 }] },
    { say: 'Lesz tartozás, hitelösszeg, futamidő, előtörlesztés, ajánlatok, járadék és egy bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Tartozás, futamidő', szo: 'futamidő' }, { html: 'Előtörlesztés, ajánlatok', szo: 'előtörlesztés' },
        { html: 'Járadék', szo: 'járadék' }, { html: 'Bizonyítás', szo: 'bizonyítás' }] } },
    { say: 'Számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 7.4', title: 'Megtakarítás, hitel, törlesztés – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Részlet, tartozás, kamat', steps: [
      KARTYA('6 millió forint lakáshitel 15 évre, évi 7 százalékra, év végi egyenlő részletekkel. Mennyi a részlet? Mennyi a tartozás az 5. részlet után? Mennyi kamatot fizetsz összesen?', 1, 1,
        '6 000 000 Ft hitel, 15 év, évi 7%, év végi egyenlő részletek.\na) Mekkora az éves részlet? (Forintra.)\nb) Mennyi a tartozás közvetlenül az 5. részlet után?\nc) Mennyi kamatot fizet összesen?'),
      { say: 'Az a) rész: a részlet képletébe helyettesítünk. 6 millió szorozva 1,07 a tizenötödiken, szorozva 0,07, osztva 1,07 a tizenötödiken mínusz 1. Ez 658 768 forint.',
        show: sor('blue', 'a', `T = ${TT('6 000 000', '1,07', 15, '0,07')} ≈ <b>658 768</b> Ft`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: tartozás és kamat', steps: [
      { say: 'A b) rész a tartozás képletével: 6 millió szorozva 1,07 az ötödiken, mínusz 658 768 szorozva a törttel. Ez 4 626 908 forint.',
        show: sor('purple', 'b', `H<sub>5</sub> = 6 000 000 · ${H('1,07', 5)} − 658 768 · ${T(`${H('1,07', 5)} − 1`, '0,07')} ≈ <b>4 626 908</b> Ft`) },
      { say: 'A c) rész: összesen 15-ször 658 768, az 9 881 520 forint. Ebből 6 millió a hitel, a kamat 3 881 520 forint.',
        show: sor('purple', 'c', '15 · 658 768 − 6 000 000 = <b>3 881 520</b> Ft kamat') },
      { say: 'Ellenőrzés másképp: az 5. részlet után a tartozás a hátralévő 10 részlet mai értéke. 658 768 szorozva 1 mínusz 1,07 a mínusz tizediken, osztva 0,07. Ez 4 626 911, a kerekítés miatt néhány forint eltéréssel ugyanaz.',
        show: ELL(`658 768 · ${T(`1 − ${H('1,07', '−10')}`, '0,07')} ≈ 4 626 911 ≈ H<sub>5</sub> ✓`) },
      { say: 'Az eredmények: 658 768 forint, 4 626 908 forint és 3 881 520 forint.', show: valasz('a) <b>658 768 Ft</b>      b) <b>4 626 908 Ft</b>      c) <b>3 881 520 Ft</b>') },
      { say: 'Öt év alatt közel 3,3 millió forintot fizettél, a tartozás mégis csak 1,37 millióval csökkent. Az eleje főleg kamat.', show: jegyzet('5 év alatt 3 293 840 Ft-ot fizetett, a tartozás csak 1 373 092 Ft-tal csökkent.') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Mekkora hitel fér bele?', steps: [
      KARTYA('Egy pár havi nettó jövedelme 450 ezer forint. A bank szerint a havi részlet legfeljebb a jövedelem 40 százaléka lehet. 20 éves hitel, évi 6 százalékos névleges kamat, havi törlesztés. Legfeljebb mekkora hitelt vehetnek fel? Mennyi kamatot fizetnek összesen?', 2, 2,
        'Egy pár havi nettó jövedelme 450 000 Ft. A havi részlet legfeljebb a jövedelem 40%-a lehet. A hitel futamideje 20 év, a névleges kamatláb évi 6% (havi 0,5%), a törlesztés havonta, a hónap végén történik.\na) Legfeljebb mekkora hitelt vehetnek fel? (Ezer forintra lefelé kerekítve.)\nb) Mennyi kamatot fizetnek összesen a legnagyobb részlettel?'),
      { say: 'A havi részlet legfeljebb 450 ezer 40 százaléka, az 180 ezer forint. A havi kamattényező 1,005, a hónapok száma 240.', show: sor('blue', '1', 'T = 0,4 · 450 000 = 180 000 Ft;      q = 1,005;      n = 20 · 12 = 240') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a hitelösszeg', steps: [
      { say: 'A hitelösszeg képlete: H egyenlő T szorozva 1 mínusz q a mínusz n-ediken, osztva q mínusz 1. Ez körülbelül 25 124 539 forint.',
        show: sor('blue', '2', `H = 180 000 · ${T(`1 − ${H('1,005', '−240')}`, '0,005')} ≈ 25 124 538,9 Ft`) },
      { say: 'Ezer forintra lefelé kerekítve: legfeljebb 25 124 ezer forint. Lefelé, mert különben a részlet túllépné a keretet.', show: sor('blue', '3', 'H ≤ 25 124 000 Ft   (lefelé!)') },
      { say: 'A b) rész: 240-szer 180 ezer az 43,2 millió forint. Ebből a hitel 25 124 538,9 forint, a kamat körülbelül 18 075 461 forint. Majdnem annyi, mint a hitel háromnegyede!',
        show: sor('purple', 'b', '240 · 180 000 − 25 124 538,9 ≈ 18 075 461 Ft kamat') },
      { say: 'Az eredmény: legfeljebb 25 124 000 forint hitel, és körülbelül 18 millió forint kamat.', show: valasz('a) legfeljebb <b>25 124 000 Ft</b>      b) ≈ <b>18 075 461 Ft</b> kamat') },
      { say: 'Ellenőrzés: 25 124 000 forinttal a havi részlet 179 996 forint, ez belefér a 180 ezres keretbe.', show: ELL(`${TT('25 124 000', '1,005', 240, '0,005')} ≈ 179 996 Ft ≤ 180 000 ✓`) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Futamidő havi részletekkel', steps: [
      KARTYA('2 millió forint hitel, havi 1 százalék kamat, havonta 50 ezer forint részlet. Hány hónap alatt fizeted vissza, és mennyi az utolsó, kisebb részlet? És mi lenne havi 20 ezer forinttal?', 3, 2,
        '2 000 000 Ft hitel, havi 1% kamat, minden hónap végén 50 000 Ft törlesztés (az utolsó részlet kisebb lehet).\na) Hány hónap alatt fizeti vissza a hitelt, és mekkora az utolsó részlet? (Forintra.)\nb) Mi történne, ha havonta csak 20 000 Ft-ot fizetne?'),
      { say: 'Először: fedezi-e a részlet a kamatot? Az első havi kamat 2 millió 1 százaléka, 20 ezer. 50 ezer több, rendben.', show: sor('green', '1', 'első havi kamat: H(q − 1) = 20 000 < 50 000 ✓') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: hány hónap?', steps: [
      { say: 'A futamidő képletéből q az n-ediken egyenlő 50 ezer osztva 50 ezer mínusz 20 ezer, vagyis öt harmad. Mindkét oldal logaritmusát vesszük.',
        show: [lev(H('1,01', 'n'), T('50 000', '50 000 − 20 000')), lev(H('1,01', 'n'), T('5', '3'), 'mindkét oldal lg-ja')] },
      { say: 'A kitevő előre kerül: n-szer lg 1,01 egyenlő lg öt harmad. Osztunk lg 1,01-gyel: n körülbelül 51,34.',
        show: [lev('n · lg 1,01', `lg ${T('5', '3')}`, ': lg 1,01'), lev('n', `${T('lg (5 : 3)', 'lg 1,01')} ≈ 51,34`)] },
      { say: 'Tehát 51 teljes részlet és egy kisebb 52.', show: sor('green', '2', 'n ≈ 51,34   ⟶   51 teljes részlet + egy kisebb 52. részlet') },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: az utolsó részlet', steps: [
      { say: 'Az 51. részlet után a tartozás képletével 16 765,6, vagyis kb. 16 766 forint marad.',
        show: [HS('H<sub>51</sub>', `2 000 000 · ${H('1,01', 51)} − 50 000 · ${T(`${H('1,01', 51)} − 1`, '0,01')}`), HS('H<sub>51</sub>', '16 765,6', 'Ft', { jel: '≈' })] },
      { say: 'Egy hónap kamattal ez 16 933 forint: ez az utolsó részlet.', show: sor('blue', 'a', 'az utolsó részlet:   16 765,6 · 1,01 ≈ 16 933 Ft') },
      { say: 'A b) rész: havi 20 ezer pontosan a kamat. A tartozás minden hónapban 2 millió marad, soha nem fogy el.', show: sor('red', 'b', '20 000 = H(q − 1): a részlet csak a kamatot fedezi ⟶ a tartozás <b>örökre</b> 2 000 000 Ft') },
      { say: 'Az eredmény: 52 hónap, az utolsó részlet 16 933 forint. Havi 20 ezerrel soha nem fizetné vissza.', show: valasz('a) <b>52 hónap</b>,   utolsó részlet: <b>16 933 Ft</b>      b) soha nem fogy el') },
      { say: 'Ellenőrzés: az 51. részlet után a tartozás pozitív, 16 766 forint, de kisebb, mint egy teljes részlet. Tehát tényleg az 52. hónap az utolsó.', show: ELL('0 < H<sub>51</sub> ≈ 16 766 < 50 000 ✓') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Egymillió forint, évi 10 százalék. 150 ezres vagy 300 ezres részlettel hány év?', show: sor('blue', '❓', 'H = 1 000 000 Ft,   q = 1,1:      T = 150 000   vagy   T = 300 000?') },
      { say: 'Az első évi kamat 100 ezer. 150 ezres részletnél q az n-ediken egyenlő 150 osztva 50, vagyis 3. Logaritmussal n egyenlő lg 3 per lg 1,1, körülbelül 11,53: 12 év.', show: [sor('blue', '1', 'T = 150 000 Ft:   T − H(q − 1) = 50 000 Ft'), lev(H('1,1', 'n'), `${T('150 000', '50 000')} = 3`, 'mindkét oldal lg-ja,   : lg 1,1'), lev('n', `${T('lg 3', 'lg 1,1')} ≈ 11,53`, '<b>12 év</b>')] },
      { say: '300 ezres részletnél q az n-ediken egyenlő 300 osztva 200, vagyis 1,5. n egyenlő lg 1,5 per lg 1,1, körülbelül 4,25: 5 év.', show: [sor('purple', '2', 'T = 300 000 Ft:   T − H(q − 1) = 200 000 Ft'), lev(H('1,1', 'n'), `${T('300 000', '200 000')} = 1,5`, 'mindkét oldal lg-ja,   : lg 1,1', { tone: 'purple' }), lev('n', `${T('lg 1,5', 'lg 1,1')} ≈ 4,25`, '<b>5 év</b>', { tone: 'purple' })] },
      { say: 'Kétszeres részlettel nem a felére, hanem kevesebb mint a felére csökken az idő! Mert a részletből a kamat levonása után 50 ezer helyett 200 ezer, négyszer annyi jut a tőkére.',
        show: valasz('dupla részlet ⟶ <b>kevesebb mint fele</b> annyi idő   (11,53 ⟶ 4,25 év)') },
    ] },
    // 10
    { kicker: '4. feladat', title: 'Előtörlesztés díjjal', steps: [
      KARTYA('8 millió forint hitel 10 évre, évi 6 százalékra, év végi egyenlő részletekkel. A 3. részlet után egymillió forintot előtörlesztesz, a bank ezért 2 százalék díjat kér. A futamidő marad. Mennyi az új részlet, és mennyit spórolsz összesen?', 4, 2,
        '8 000 000 Ft hitel, 10 év, évi 6%, év végi egyenlő részletek. A 3. részlet után 1 000 000 Ft-ot előtörleszt; az előtörlesztési díj ennek 2%-a (külön fizeti). A futamidő nem változik.\na) Mennyi a tartozás az előtörlesztés után, és mennyi az új részlet?\nb) Mennyit takarít meg összesen a díjjal együtt?'),
      { say: 'Az eredeti részlet: 8 millió szorozva 1,06 a tizediken, szorozva 0,06, osztva 1,06 a tizediken mínusz 1. Ez 1 086 944 forint.', show: sor('blue', '1', `T = ${TT('8 000 000', '1,06', 10, '0,06')} ≈ 1 086 944 Ft`) },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: az új részlet', steps: [
      { say: 'A tartozás a 3. részlet után: 8 millió szorozva 1,06 a harmadikon, mínusz 1 086 944 szorozva a törttel. Ez 6 067 733 forint. Előtörlesztés után 5 067 733 marad.',
        show: [sor('blue', '2', `H<sub>3</sub> = 8 000 000 · ${H('1,06', 3)} − 1 086 944 · ${T(`${H('1,06', 3)} − 1`, '0,06')} ≈ 6 067 733 Ft`), sor('blue', '', 'előtörlesztés után:   6 067 733 − 1 000 000 = 5 067 733 Ft')] },
      { say: 'A hátralévő 7 évre az új részlet 907 808 forint.', show: sor('purple', '3', `T' = ${TT('5 067 733', '1,06', 7, '0,06')} ≈ <b>907 808</b> Ft`) },
      { say: 'A b) rész: hét éven át évente 179 136 forinttal kevesebbet fizetsz, ez 1 253 952 forint. Ebből levonjuk az egymillió előtörlesztést és a 20 ezer forintos díjat: 233 952 forint a tiszta megtakarítás.',
        show: sor('green', 'b', '7 · (1 086 944 − 907 808) − 1 000 000 − 20 000 = <b>233 952</b> Ft') },
      { say: 'Az eredmény: 5 067 733 forint tartozás, 907 808 forint új részlet, és 233 952 forint megtakarítás.', show: valasz('a) <b>5 067 733 Ft</b>,   T\' = <b>907 808 Ft</b>      b) <b>233 952 Ft</b>') },
      { say: 'Ellenőrzés: a 7 új részlet mai értéke 907 808 szorozva 1 mínusz 1,06 a mínusz hetediken, osztva 0,06. Ez 5 067 731, a kerekítés miatt két forint eltéréssel a tartozás.', show: ELL(`907 808 · ${T(`1 − ${H('1,06', '−7')}`, '0,06')} ≈ 5 067 731 ≈ 5 067 733 ✓`) },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Két személyi kölcsön', steps: [
      KARTYA('3 millió forint személyi kölcsön 3 évre, havi részletekkel. Az A bank: évi 7,2 százalék, 1 százalék folyósítási díj és havi 2000 forint kezelési költség. A B bank: évi 9 százalék, díj nélkül. Melyik olcsóbb összesen?', 5, 3,
        '3 000 000 Ft személyi kölcsön, 36 hónap, havi egyenlő részletek (hónap végén).\nA bank: évi 7,2% (havi 0,6%), 1% folyósítási díj (egyszer, külön fizetve) és havi 2000 Ft kezelési költség.\nB bank: évi 9% (havi 0,75%), semmilyen díj.\nMelyik ajánlat esetén fizet ki kevesebbet összesen, és mennyivel?'),
      { say: 'Az A bank havi részlete: 3 millió szorozva 1,006 a harminchatodikon, szorozva 0,006, osztva 1,006 a harminchatodikon mínusz 1. Ez 92 906 forint.', show: sor('blue', 'A', `T<sub>A</sub> = ${TT('3 000 000', '1,006', 36, '0,006')} ≈ 92 906 Ft`) },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: díjakkal együtt', steps: [
      { say: 'A B bank havi részlete ugyanígy 95 399 forint.', show: sor('purple', 'B', `T<sub>B</sub> = ${TT('3 000 000', '1,0075', 36, '0,0075')} ≈ 95 399 Ft`) },
      { say: 'Az A banknál összesen: 36-szor 92 906, plusz 36-szor 2000 forint kezelési költség, plusz 30 ezer forint folyósítási díj. Ez 3 446 616 forint.', show: [HS('A összesen', '36 · 92 906 + 36 · 2000 + 30 000', 'szorzás'), HS('', '3 344 616 + 72 000 + 30 000', 'összeadás'), HS('', '<b>3 446 616</b>', 'Ft')] },
      { say: 'A B banknál összesen 36-szor 95 399, az 3 434 364 forint.', show: [HS('B összesen', '36 · 95 399', 'szorzás', { uj: true }), HS('', '<b>3 434 364</b>', 'Ft')] },
      { say: 'A B bank olcsóbb, 12 252 forinttal, pedig a kamata 1,8 százalékponttal nagyobb.', show: valasz('a <b>B</b> olcsóbb, <b>12 252 Ft</b>-tal') },
      { say: 'A havi díj kicsinek tűnik, de 36 hónap alatt 72 ezer forint. Mindig az összes kifizetést hasonlítsd össze!', show: jegyzet('Havi 2000 Ft × 36 hónap = 72 000 Ft: a díjak összeadódnak!') },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Gyűjtés, aztán járadék', steps: [
      KARTYA('Valaki 25 éven át minden év elején ugyanannyit tesz félre évi 5 százalékra. Utána 15 éven át minden év végén 1,2 millió forintot szeretne felvenni, és a végére fogyjon el a pénz. A kamat végig 5 százalék. Mennyit kell évente befizetnie?', 6, 3,
        'Valaki 25 éven át minden év elején ugyanakkora összeget fizet be egy évi 5%-os kamatos kamatot fizető számlára. A 25. év végétől kezdve 15 éven át minden év végén 1 200 000 Ft-ot szeretne felvenni, úgy, hogy az utolsó felvétellel elfogyjon a pénz. A kamatláb végig évi 5%.\nLegalább mekkora összeget kell évente befizetnie? (Forintra.)'),
      { say: 'Két szakasz van. Visszafelé gondolkodunk: mennyi pénz kell a 25. év végén, hogy 15 évig kitartson? Ez olyan, mint egy hitel: a bank tartozik neked.',
        show: sor('blue', '1', 'visszafelé:   mennyi kell a 25. év végén, hogy 15 évig évi 1 200 000 Ft-ot adjon?') },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: két szakasz', steps: [
      { say: 'A hitelösszeg képletével: 1,2 millió szorozva 1 mínusz 1,05 a mínusz tizenötödiken, osztva 0,05. Ez 12 455 590 forint.',
        show: sor('blue', '2', `R = 1 200 000 · ${T(`1 − ${H('1,05', '−15')}`, '0,05')} ≈ 12 455 589,6 Ft`) },
      { say: 'Ennyinek kell összegyűlnie 25 év alatt, év eleji befizetéssel. x szorozva 1,05, szorozva a törttel legalább 12 455 589,6. Az x szorzója 50,1135.',
        show: [EGY(`x · 1,05 · ${T(`${H('1,05', 25)} − 1`, '0,05')}`, '12 455 589,6', '≥', 'a szorzó kiszámítása'), EGY('x · 50,1135…', '12 455 589,6', '≥', ': 50,1135…')] },
      { say: 'Osztunk 50,1135-tel, ez pozitív: x legalább 248 547,8.', show: EGY('x', '248 547,8', '≥') },
      { say: 'Felfelé kerekítve évente 248 548 forint. Összesen kb. 6,2 millió forintot fizet be, és 18 millió forintot vesz fel.', show: valasz('évente legalább <b>248 548 Ft</b>   (befizet ≈ 6,21 millió, felvesz 18 millió)') },
      { say: 'Ellenőrzés: 248 548 forinttal a 25. év végén 12 455 599 forint gyűlik össze, ez legalább annyi, amennyi kell.', show: ELL(`248 548 · 1,05 · ${T(`${H('1,05', 25)} − 1`, '0,05')} ≈ 12 455 599 ≥ 12 455 590 ✓`) },
      { say: 'Kétszakaszos feladatnál mindig a fordulópontra számolj: mennyi pénz kell ott, és mennyi gyűlik össze odáig.', show: jegyzet('Két szakasz: mindent a fordulópontra (itt a 25. év végére) számolj!') },
    ] },
    // 16
    { kicker: '7. feladat', title: 'Bizonyítás: a tőkerészek', steps: [
      KARTYA('Bizonyítsd be, hogy egyenlő részletű hitelnél a részletek tőkerészei mértani sorozatot alkotnak, és a hányadosuk q! Mutasd meg azt is, hogy a tőkerészek összege a hitel!', 7, 3,
        'Egy H összegű hitelt n év alatt, év végi T részletekkel fizetnek vissza (q = 1 + p/100). A k-adik részlet tőkerésze A<sub>k</sub> = T − K<sub>k</sub>, ahol K<sub>k</sub> a k-adik év kamata.\na) Bizonyítsd be, hogy A<sub>k+1</sub> = q · A<sub>k</sub>!\nb) Bizonyítsd be, hogy A<sub>1</sub> + A<sub>2</sub> + … + A<sub>n</sub> = H!'),
      { say: 'Jelölje H k a tartozást a k-adik részlet után. A k plusz egyedik év kamata ennek a kamata: q mínusz 1-szer H k.', show: sor('blue', '1', `K<sub>k+1</sub> = (q − 1) · H<sub>k</sub>,      és   H<sub>k</sub> = H<sub>k−1</sub> − A<sub>k</sub>`) },
    ] },
    // 17
    { kicker: '7. feladat', title: '7. megoldás: a bizonyítás', steps: [
      { say: 'A k plusz egyedik tőkerész: T mínusz a kamat. A kamatba beírjuk, hogy H k egyenlő H k mínusz 1 mínusz A k.',
        show: [AK('T − (q − 1) · H<sub>k</sub>', 'H<sub>k</sub> = H<sub>k−1</sub> − A<sub>k</sub>'), AK('T − (q − 1)(H<sub>k−1</sub> − A<sub>k</sub>)', 'zárójelbontás')] },
      { say: 'Szétbontjuk: T mínusz q mínusz 1-szer H k mínusz 1, az éppen A k. Plusz q mínusz 1-szer A k. Összesen q-szor A k.',
        show: [AK('[T − (q − 1) · H<sub>k−1</sub>] + (q − 1) · A<sub>k</sub>', 'a zárójel: A<sub>k</sub>'), AK('A<sub>k</sub> + (q − 1) · A<sub>k</sub>', 'összevonás'), AK('<b>q · A<sub>k</sub></b>')] },
      { say: 'Ezzel az a) rész kész: minden tőkerész az előző q-szorosa, a tőkerészek mértani sorozatot alkotnak.', show: eredmeny('A<sub>k+1</sub> = q · A<sub>k</sub>   ⟶   mértani sorozat, hányadosa q  ∎') },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a tőkerészek összege', steps: [
      { say: 'A b) rész: minden részlet tőkerésze pontosan ennyivel csökkenti a tartozást. Ezért a tőkerészek összegét a tartozások különbségeiként írjuk fel.',
        show: OK('A<sub>1</sub> + … + A<sub>n</sub>', '(H<sub>0</sub> − H<sub>1</sub>) + (H<sub>1</sub> − H<sub>2</sub>) + … + (H<sub>n−1</sub> − H<sub>n</sub>)', 'összevonás') },
      { say: 'A szomszédos tagok kiejtik egymást, csak az első és az utolsó marad. A tartozás H-ról indul, és n részlet után nulla. Tehát a tőkerészek összege H.',
        show: [OK('', 'H<sub>0</sub> − H<sub>n</sub>', 'H<sub>0</sub> = H,  H<sub>n</sub> = 0'), OK('', 'H − 0'), OK('', '<b>H</b>  ∎')] },
      { say: 'Ellenőrzés a mértani sorozat összegképletével: A egy szorozva q az n-ediken mínusz 1, osztva q mínusz 1. Az A egy T mínusz H szorozva q mínusz 1. A zárójelet felbontjuk.',
        show: [OK(`A<sub>1</sub> · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`, `(T − H(q − 1)) · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`, 'zárójelbontás', { uj: true }), OK('', `T · ${T(`${H('q', 'n')} − 1`, 'q − 1')} − H(${H('q', 'n')} − 1)`, 'egyensúly')] },
      { say: 'Az egyensúly szerint az első tag H szorozva q az n-ediken. Ebből kivonunk H q az n-edikent, és hozzáadunk H-t: ez is H.',
        show: [OK('', `H${H('q', 'n')} − H${H('q', 'n')} + H`), OK('', '<b>H</b>   ✓')] },
    ] },
    // 19
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Futamidőnél először nézd meg, fedezi-e a részlet a kamatot.', show: sor('blue', '1', 'futamidő: először T > H(q − 1)?') },
      { say: 'Havi törlesztésnél a havi kamattényezővel és a hónapok számával számolj, és ne kerekítsd a q-t.', show: sor('purple', '2', `havi: q = 1 + ${T('p', '1200')},   n = 12 · év;   a q-t ne kerekítsd`) },
      { say: 'Kerekítés: a hitelösszeget lefelé, a befizetést felfelé kerekítjük, ha egy feltételnek kell megfelelni.', show: sor('amber', '3', 'hitelösszeg: <b>lefelé</b>;   befizetés célösszeghez: <b>felfelé</b>') },
      { say: 'Ajánlatoknál minden díjat adj hozzá. Két szakasznál számolj a fordulópontra.', show: sor('green', '4', 'ajánlatok: összes kifizetés díjakkal;   két szakasz: fordulópont') },
    ] },
    // 20
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: hét emelt szintű feladat! A házi kihívás: az első feladat hitelénél hányadik részletben lesz először a tőkerész nagyobb a kamatrésznél?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Az 1. feladat hitelénél (6 000 000 Ft, 15 év, évi 7%, T ≈ 658 768 Ft) hányadik részletben lesz először a tőkerész nagyobb, mint a kamatrész?' } },
      { say: 'Segítség: a tőkerészek mértani sorozatot alkotnak, az első tőkerész T mínusz 420 ezer. Mikor lesz a tőkerész nagyobb a részlet felénél?',
        show: jegyzet(`Tipp: A<sub>k</sub> = A<sub>1</sub> · ${H('1,07', 'k−1')} > ${T('T', '2')},   ahol A<sub>1</sub> = T − 420 000.`) },
      { say: 'Ezzel az emelt szintű pénzügyi feladatok is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvan az emelt szintű pénzügy is! 💪') },
    ] },
  ],
};
