// Érettségi · Emelt szint · 12. Trigonometria · 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/12-trigonometria/01-derekszogu-haromszog (theory.tsx, examples.tsx, az EMELT részek)
// A középszintű tananyagra épít (../tananyag), azt nem ismétli. A hivatalos feladatok a párjában: ../emelt_feladatmegoldas.
// A térbeli rész csak előkészítés: a gúla, kúp részletesen a 14. témakörben. Az általános azonosságok (sin² + cos² = 1 minden szögre) a 12.2-ben.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak121.js.
const { lev, indok, sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET } = require('../../../../engine/elemek');
const D = require('../abrak121');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // a jobb oldal ne törjön két sorba
const AB = D.AB;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const TOR = D.torony({ alfa: 26, beta: 41, D: 60, d: 'd', af: 'α', bf: 'β' });
const TORSZ = D.torony({ alfa: 26, beta: 41, D: 60, d: '60 m' });
const T3045 = D.torony({ alfa: 30, beta: 45, D: 20, d: '20 m', hmax: 420 });
const F34 = D.harom({ b: 4, a: 3, alfa: 'α', also: '4', jobb: '3', atfogo: '5', rejt: ['also', 'jobb', 'atfogo'], c: { also: 'zold', jobb: 'kek', atfogo: 'piros' } });

module.exports = {
  id: 'erettsegi_12_1_emelt_derekszogu_haromszog',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Hegyesszögek szögfüggvényei – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. A szinuszt, a koszinuszt és a tangenst már ismered. Ma megnézzük, mire képesek, ha egyszerre több derékszögű háromszöggel dolgozol.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Körülbelül ezer éve egy tudós, al-Bírúni, felment egy hegyre, megmért egyetlen szöget, és kiszámolta, mekkora a Föld. Hogyan csinálta?',
      show: [{ t: 'emoji', e: '🌍', at: 0.15 }, { t: 'iras', text: '1 hegy + 1 szög = a Föld sugara?', at: 0.55 }] },
    { say: 'Gondolkodj rajta! A videó közepén te is ki fogod tudni számolni.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: pontos értékek számológép nélkül, a toronyfeladat két mérőpontból, sokszögek és körök, végül szögek a térben.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Pontos értékek', szo: 'pontos' },
        { html: 'Toronyfeladat', szo: 'toronyfeladat' },
        { html: 'Sokszögek, körök', szo: 'sokszögek' },
        { html: 'Szögek a térben', szo: 'térben' }] } },
    { say: 'Füzetet, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Emelt szint · 12. Trigonometria · 12.1', title: 'Hegyesszögek szögfüggvényei – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a szögfüggvény már csak szerszám. Ritkán kérdezik önmagában, de tetőn, telken, gúlán állandóan kell.', show: kiemelt('purple', 'Szerszám, nem cél', 'A szögfüggvény egy nagyobb feladat egyik lépése.') },
      { say: 'Az első különbség: több derékszögű háromszög van egy ábrán, és közös az egyik oldaluk.', show: sor('blue', '1', 'több derékszögű háromszög, <b>közös oldallal</b>') },
      { say: 'A második: gyakran pontos értéket kérnek, gyökjellel, nem tizedestörtet.', show: sor('green', '2', 'pontos érték: √3, nem 1,73') },
      { say: 'A harmadik: a derékszögű háromszög a térben bújik meg, neked kell megtalálnod.', show: sor('amber', '3', 'a derékszögű háromszög a <b>térben</b> is ott van') },
      { say: 'És mindig indokold meg, miért derékszögű a háromszög!', show: jegyzet('A derékszöget indokolni kell: magasság, érintési sugár, szimmetria…') },
    ] },
    // 3
    { kicker: 'Pontos értékek', title: 'Egy szögfüggvényből a többi', steps: [
      { say: 'Egy hegyesszög tangense három negyed. Mennyi a szinusza és a koszinusza, számológép nélkül? Ne a szöget keresd! Rajzolj egy háromszöget!',
        show: [AB('h', F34, 'derékszögű háromszög α szöggel', 600), sor('blue', '❓', `tg α = ${tort(3, 4)},   sin α = ?   cos α = ?`)] },
      { say: 'A tangens csak arány, tehát választhatod a szemközti befogót 3-nak, a mellettit 4-nek.', show: [cs('h', { mutat: ['jobb', 'also'] }), sor('purple', '•', 'szemközti: 3,   melletti: 4')] },
      { say: 'Az átfogó Pitagorasszal jön: c négyzet egyenlő 3 négyzet plusz 4 négyzet, ez 25. Gyököt vonunk: az átfogó 5.', show: [cs('h', { mutat: ['atfogo'] }), lev(N('c'), `${N(3)} + ${N(4)} = 25`, '√   (c &gt; 0)'), lev('c', '5')] },
      { say: 'Leolvasod: a szinusz három ötöd, a koszinusz négy ötöd. Pontosan, kerekítés nélkül.', show: valasz(`sin α = ${tort(3, 5)},   cos α = ${tort(4, 5)}`) },
      { say: 'Ugyanez képlettel: az a négyzet plusz b négyzet egyenlő c négyzet egyenletet oszd el c négyzettel!',
        show: [telj(lev(`${N('a')} + ${N('b')}`, N('c'), `: ${N('c')}`)), telj(lev(`${tort(N('a'), N('c'))} + ${tort(N('b'), N('c'))}`, '1'))] },
      { say: 'Az a per c a szinusz, a b per c a koszinusz. Így a szinusz és a koszinusz négyzetének összege 1.', show: telj(lev('sin<sup>2</sup>α + cos<sup>2</sup>α', '1')) },
    ] },
    // 4
    { kicker: 'Pontos értékek', title: 'tg 15° számológép nélkül', steps: [
      { say: 'A 30, 60, 90 fokos háromszögből a 15 fok is kijön! Itt van az ismert háromszög: a befogók 1 és gyök 3, az átfogó 2.',
        show: AB('z', D.tizenot(), 'derékszögű háromszög 30 fokos szöggel: befogói 1 és √3, átfogója 2', 760) },
      { say: 'Hosszabbítsd meg a gyök 3-as befogót 2 egységgel, a D pontig! Az ABD háromszög egyenlő szárú, mert AD és AB is 2.', show: [cs('z', { mutat: ['d'] }), sor('blue', '1', 'DA = AB = 2: egyenlő szárú')] },
      { say: 'Az alapon fekvő két szöge egyenlő, az összegük a 30 fokos külső szög. Tehát a D-nél 15 fok van.', show: [cs('z', { mutat: ['sz'] }), sor('purple', '2', 'külső szög: 30° = 15° + 15°')] },
      { say: 'A nagy derékszögű háromszögben a 15 fokkal szemben 1 van, mellette 2 plusz gyök 3.', show: telj(lev('tg 15°', tort(1, '2 + √3'), 'bővítünk (2 − √3)-mal')) },
      { say: 'Gyöktelenítsd a nevezőt: bővíts 2 mínusz gyök 3-mal! A nevező 4 mínusz 3, vagyis 1.', show: [telj(lev('', `${tort('2 − √3', '(2 + √3)(2 − √3)')} = ${tort('2 − √3', '4 − 3')}`))] },
      { say: 'Marad 2 mínusz gyök 3, körülbelül 0,268.', show: telj(valasz('tg 15° = <b>2 − √3</b> ≈ 0,268')) },
      { say: 'Ez egy hasznos fogás: egyenlő szárú háromszöggel meg tudsz felezni egy szöget.', show: telj(jegyzet('Szögfelezés: hosszabbítsd meg a befogót az átfogóval!')) },
    ] },
    // 5
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Ugyanezzel a fogással számítsd ki a 22,5 fok tangensének pontos értékét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Számítsd ki számológép nélkül tg 22,5° pontos értékét!\n(Indulj ki a négyzet feléből: befogói 1 és 1, átfogója √2.)' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 6
    { kicker: 'Gyakorlás', title: 'Megoldás: tg 22,5°', steps: [
      { say: 'A 45 fokos háromszög átfogója gyök 2. Ennyivel hosszabbítjuk meg a befogót.', show: [AB('g', D.huszonketto(), 'a négyzet fele, az egyik befogó √2-vel meghosszabbítva', 700), cs('g', { mutat: ['d'] }), sor('blue', '1', 'DA = AB = √2')] },
      { say: 'A D-nél lévő szög a 45 fok fele, 22,5 fok.', show: [cs('g', { mutat: ['sz'] }), sor('purple', '2', 'D-nél: 45° : 2 = 22,5°')] },
      { say: 'A tangens 1 per 1 plusz gyök 2.', show: telj(lev('tg 22,5°', tort(1, '√2 + 1'), 'bővítünk (√2 − 1)-gyel')) },
      { say: 'Bővítünk gyök 2 mínusz 1-gyel: a nevező 2 mínusz 1, vagyis 1.', show: telj(lev('', `${tort('√2 − 1', '(√2 + 1)(√2 − 1)')} = ${tort('√2 − 1', '2 − 1')}`)) },
      { say: 'A tangens gyök 2 mínusz 1, körülbelül 0,414.', show: telj(valasz('tg 22,5° = <b>√2 − 1</b> ≈ 0,414')) },
      { say: 'Ha 0,5-öt írtál, a 45 fok tangensét felezted. A szög fele nem jelenti a tangens felét!', show: telj(jegyzet('0,5? A fél szög tangense nem a tangens fele!')) },
    ] },
    // 7
    { kicker: 'Toronyfeladat', title: 'Magasság, ha nem jutsz a tövéhez', steps: [
      { say: 'Hogyan mérsz meg egy hegyet, ha nem tudod, milyen messze van alattad a talppontja? Mérj két helyről!',
        show: AB('t', TOR, 'torony két mérőpontból, az emelkedési szögek α és β', 680) },
      { say: 'A közelebbi B pontból béta szögben látod a csúcsot. A talppont távolsága ismeretlen, legyen x. A tangens béta h per x. Szorzunk x-szel, osztunk tangens bétával: x egyenlő h per tangens béta.', show: [cs('t', { mutat: ['bh', 'x'] }), lev('tg β', tort('h', 'x'), '· x,  : tg β'), lev('x', tort('h', 'tg β'))] },
      { say: 'A távolabbi A pontból alfa szögben látod. Itt a melletti befogó d plusz x. Ugyanígy rendezve d plusz x egyenlő h per tangens alfa.', show: [cs('t', { mutat: ['ah'] }), lev('tg α', tort('h', 'd + x'), '· (d + x),  : tg α', { uj: true }), lev('d + x', tort('h', 'tg α'))] },
      { say: 'Vond ki az elsőt a másodikból: az x kiesik! A jobb oldalon mindkét tagban ott a h, kiemeljük.', show: [lev('d', `${tort('h', 'tg α')} − ${tort('h', 'tg β')}`, 'kiemelés', { uj: true }), lev('d', `h · (${tort(1, 'tg α')} − ${tort(1, 'tg β')})`, ': ( … )')] },
      { say: 'Végül osztasz a zárójellel. Ezt a képletet nem kell megtanulnod, a menetet viszont igen: két tangens, egy közös magasság.',
        show: telj(eredmeny(`h = ${tort('d', `${tort(1, 'tg α')} − ${tort(1, 'tg β')}`)}`)) },
    ] },
    // 8
    { kicker: 'Toronyfeladat', title: 'Ugyanez számokkal', steps: [
      { say: 'Egy torony csúcsát az A pontból 26 fokos, a 60 méterrel közelebbi B pontból 41 fokos emelkedési szögben látjuk. Milyen magas?',
        show: [AB('t', TORSZ, 'torony, A-ból 26 fok, B-ből 41 fok, AB = 60 m', 680), cs('t', { mutat: ['x', 'bh', 'ah'] })] },
      { say: 'Felírjuk a két tangenst, és kivonjuk őket. A zárójel értéke körülbelül 0,8999.', show: [lev('60', NW(`h · (${tort(1, 'tg 26°')} − ${tort(1, 'tg 41°')})`)), lev('60', 'h · 0,8999', ': 0,8999', { jel: '≈' })] },
      { say: 'Osztunk vele: a magasság 66,7 méter.', show: lev('66,7 m', 'h', null, { jel: '≈' }) },
      { say: 'A B pont távolsága h per tangens 41 fok, vagyis 66,67 osztva 0,8693-mal. Ez 76,7 méter.', show: [lev('x', NW(`${tort('h', 'tg 41°')} ≈ ${tort('66,67', '0,8693')}`), null, { uj: true }), lev('x', '76,7 m', null, { jel: '≈' })] },
      { say: 'Ellenőrzés az A pontból: 66,7 per 136,7, ennek a szöge 26 fok. Stimmel!', show: telj(ELL(`tg α = ${tort('66,67', '60 + 76,70')} ≈ 0,4877   ⟶   α ≈ 26° ✓`)) },
      { say: 'Ne kerekíts közben! Ha 0,5-tel és 0,9-del számolsz, 67,5 méter jön ki, majdnem egy méterrel több.', show: telj(jegyzet('Egy tizedesre kerekített tangensekkel: 67,5 m. Csak a végén kerekíts!')) },
    ] },
    // 9
    { kicker: 'Toronyfeladat', title: 'Ha a talppont középen van', steps: [
      { say: 'Milyen széles a folyó? Az egyik parton kijelölsz két pontot, 80 méterre egymástól, és mindkettőből megméred a túlparti C fa irányát: 52 és 67 fok.',
        show: AB('f', D.folyo(), 'folyó, az egyik parton A és B 80 méterre, a túlsó parton C', 640) },
      { say: 'A folyó szélessége a C-ből húzott magasság.', show: [cs('f', { mutat: ['m'] }), sor('blue', '•', 'h: C távolsága az AB partvonaltól')] },
      { say: 'Itt a T talppont a két mérőpont között van, ezért a két távolság összege a 80.', show: [cs('f', { rejt: ['nyolc'], mutat: ['reszek'] }), lev('80', 'AT + TB', 'most összeadunk!')] },
      { say: 'A két befogó: h per tangens 52, és h per tangens 67. A h-t kiemeljük.', show: [lev('80', NW(`${tort('h', 'tg 52°')} + ${tort('h', 'tg 67°')}`), 'kiemelés'), lev('80', NW(`h · (${tort(1, 'tg 52°')} + ${tort(1, 'tg 67°')})`))] },
      { say: 'A zárójel 1,2058. Osztunk vele: a folyó körülbelül 66,3 méter széles.', show: [lev('80', 'h · 1,2058', ': 1,2058', { jel: '≈' }), valasz('h ≈ <b>66,3 m</b>')] },
      { say: 'Nem képletet választasz, hanem ábrát nézel: a talppont kívül van, akkor kivonás, belül van, akkor összeadás.', show: telj(jegyzet('T kívül: kivonás      T a két pont között: összeadás')) },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Egy torony csúcsa az A pontból 30 fokos, a 20 méterrel közelebbi B pontból 45 fokos szögben látszik. Add meg a magasság pontos értékét, gyökjellel! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy torony csúcsa az A pontból 30°-os, a toronyhoz 20 m-rel közelebbi B pontból 45°-os emelkedési szögben látszik.\nMennyi a torony magasságának pontos értéke?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Megoldás: nevezetes szögekkel', steps: [
      { say: 'A 45 fok tangense 1, ezért h per x egyenlő 1. Szorzunk x-szel: x egyenlő h. A BTC háromszög tehát egyenlő szárú.', show: [AB('t', T3045, 'torony, A-ból 30 fok, B-ből 45 fok, AB = 20 m', 680), cs('t', { mutat: ['bh', 'x'] }), lev('tg 45°', `${tort('h', 'x')} = 1`, '· x'), lev('h', 'x')] },
      { say: 'A 30 fok tangense 1 per gyök 3, ez egyenlő h per AT-vel. Szorzunk AT-vel és gyök 3-mal: AT egyenlő h-szor gyök 3.', show: [cs('t', { mutat: ['ah'] }), lev('tg 30°', `${tort('h', 'AT')} = ${tort(1, '√3')}`, '· AT,  · √3', { uj: true }), lev('h√3', 'AT')] },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Megoldás: a magasság pontos értéke', steps: [
      { say: 'AT és x különbsége 20. Beírjuk a két kifejezést, és kiemeljük a h-t: h-szor gyök 3 mínusz 1 egyenlő 20.', show: [AB('t', T3045, 'torony, A-ból 30 fok, B-ből 45 fok, AB = 20 m', 680), cs('t', { mutat: ['bh', 'x', 'ah'] }), lev('AT − x', '20'), lev('h√3 − h', '20', 'kiemelés'), lev('h(√3 − 1)', '20', ': (√3 − 1)')] },
      { say: 'Osztunk gyök 3 mínusz 1-gyel, majd gyöktelenítünk: gyök 3 plusz 1-gyel bővítünk. A nevező 3 mínusz 1, az 2.', show: [lev('h', tort(20, '√3 − 1'), 'bővítés (√3 + 1)-gyel'), lev('h', tort('20(√3 + 1)', '3 − 1'))] },
      { say: 'A magasság 10-szer gyök 3 plusz 1, körülbelül 27,3 méter.', show: telj(valasz('h = <b>10(√3 + 1)</b> ≈ 27,3 m')) },
      { say: 'Pontos érték kérésénél a 27,3 önmagában kevés: a gyökös alak a válasz.', show: telj(jegyzet('„Pontos érték” ⟶ gyökös alak a válasz!')) },
    ] },
    // 13
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: mekkora a Föld?', steps: [
      { say: 'És itt a videó eleji kérdés! A h magas hegy tetején, az M pontban állsz. A rajz nem méretarányos.', show: AB('b', D.fold(), 'a Föld metszete, rajta egy hegy M csúccsal (nem méretarányos)', 560) },
      { say: 'A horizontra nézel: a látósugár az E pontban érinti a Földet. A vízszinteshez képest egy pici théta szöggel lefelé nézel. Ezt mérte meg!', show: [cs('b', { mutat: ['eri', 'viz'] }), sor('purple', '1', 'θ: a horizont lejtési szöge')] },
      { say: 'Az érintési sugár merőleges az érintőre, tehát az OEM háromszög derékszögű. Az O-nál is théta van, mert a szárak páronként merőlegesek.', show: [cs('b', { mutat: ['har'] }), sor('blue', '2', 'OE ⊥ ME,   MOE∢ = θ')] },
      { say: 'A melletti befogó R, az átfogó R plusz h: ez a koszinusz.', show: [cs('b', { mutat: ['jel'] }), sor('purple', '3', `cos θ = ${tort('R', 'R + h')}`)] },
    ] },
    // 14
    { kicker: 'A fejtörő', title: 'A Föld sugara: rendezés R-re', steps: [
      { say: 'Rendezd R-re! Szorzunk R plusz h-val, és felbontjuk a zárójelet.', show: [AB('b', D.fold(), 'a Föld metszete, rajta egy hegy M csúccsal (nem méretarányos)', 560), cs('b', { mutat: ['eri', 'viz', 'har', 'jel'] }), lev(tort('R', 'R + h'), 'cos θ', '· (R + h)'), lev('R', '(R + h) · cos θ', 'zárójelbontás')] },
      { say: 'Az R-es tagokat egy oldalra gyűjtjük: kivonunk R-szer koszinusz thétát, majd kiemeljük az R-et.', show: [lev('R', NW('R · cos θ + h · cos θ'), '− R · cos θ'), lev('R − R · cos θ', 'h · cos θ', 'kiemelés')] },
      { say: 'Végül osztunk 1 mínusz koszinusz thétával.', show: [lev('R · (1 − cos θ)', 'h · cos θ', ': (1 − cos θ)'), lev('R', tort('h · cos θ', '1 − cos θ'))] },
      { say: 'Mai számokkal: 320 méter magas hegy, 0,57 fokos szög. Körülbelül 6470 kilométer jön ki. A valódi érték 6371 kilométer. Egyetlen szögből!', show: telj(valasz('h = 320 m,  θ = 0,57°:   R ≈ <b>6470 km</b>   (valójában 6371 km)')) },
    ] },
    // 15
    { kicker: 'Sokszögek és körök', title: 'Szabályos sokszög a körben', steps: [
      { say: 'Egy R sugarú körbe szabályos tizenkétszöget írunk. Mekkora az oldala?', show: AB('s', D.sokszog(), 'körbe írt szabályos tizenkétszög', 560) },
      { say: 'A középpontból tizenkét egyenlő szárú háromszögre bontható. Egy középponti szög 30 fok, a fele 15.', show: [cs('s', { mutat: ['be'] }), sor('blue', '•', '360° : 12 = 30°,   a fele 15°')] },
      { say: 'A 15 fok szinusza a fél oldal per R. Szorzunk 2R-rel: az oldal 2R-szer szinusz 15 fok, körülbelül 0,518 R.', show: [lev('sin 15°', tort('a : 2', 'R'), '· 2R'), lev('2R · sin 15°', 'a ≈ 0,518 R')] },
      { say: 'Általánosan: az oldal 2R-szer szinusz 180 fok per n.', show: lev('a', `2R · sin ${tort('180°', 'n')}`, null, { uj: true }) },
      { say: 'A kerület n-szer ennyi. Oszd el az átmérővel, 2R-rel: n-szer szinusz 180 per n marad.', show: [lev('K', `n · 2R · sin ${tort('180°', 'n')}`, ': 2R'), lev(tort('K', '2R'), `n · sin ${tort('180°', 'n')}`)] },
      { say: 'Ez egyre közelebb kerül a pihez! Tizenkét oldalnál 3,106, kilencvenhat oldalnál 3,141. Arkhimédész is a 96-szögig jutott.', show: telj(valasz('n = 12: 3,106      n = 96: <b>3,1410</b>      π ≈ 3,1416')) },
    ] },
    // 16
    { kicker: 'Sokszögek és körök', title: 'Kör egy külső pontból nézve', steps: [
      { say: 'Egy 12 centi sugarú kört a P pontból 50 fokos szögben látsz, vagyis a két érintő szöge 50 fok. Milyen messze van a középpont?', show: AB('p', D.latoszog(), '12 cm sugarú kör és a P pontból húzott két érintő, szögük 50 fok', 680) },
      { say: 'A PO egyenes felezi az érintők szögét, és az érintési sugár merőleges az érintőre.', show: [cs('p', { rejt: ['otven'], mutat: ['har'] }), sor('blue', '•', 'OE ⊥ PE,   OPE∢ = 50° : 2 = 25°')] },
      { say: 'A 12 a szemközti befogó, a PO az átfogó: szinusz. Szorzunk PO-val, osztunk szinusz 25 fokkal. PO körülbelül 28,4 centi.', show: [lev('sin 25°', tort(12, 'PO'), '· PO,  : sin 25°'), lev('PO', `${tort(12, 'sin 25°')} ≈ 28,4`)] },
      { say: 'Az érintőszakasz a melletti befogó, ide tangens kell. Ugyanígy rendezve 12 per tangens 25 fok, 25,7 centi.', show: [lev('tg 25°', tort(12, 'PE'), '· PE,  : tg 25°', { uj: true }), lev('PE', `${tort(12, 'tg 25°')} ≈ 25,7`), valasz('PO ≈ <b>28,4 cm</b>,   PE ≈ <b>25,7 cm</b>')] },
      { say: 'Tipikus hiba, hogy az 50 fokkal számolsz a derékszögű háromszögben. Ott csak a fele van!', show: telj(jegyzet('A derékszögű háromszögben a fél látószög van: 25°, nem 50°!')) },
    ] },
    // 17
    { kicker: 'Kitekintés a térbe', title: 'Egyenes és sík hajlásszöge', steps: [
      { say: 'Egy téglatest élei 6, 8 és 12 centi. Mekkora szöget zár be a testátló az alaplappal?', show: AB('q', D.teglatest(6, 8, 12), 'téglatest, élei 6, 8 és 12 cm', 540) },
      { say: 'Egyenes és sík hajlásszögéhez vetítsd le az egyenest merőlegesen a síkra! A testátló vetülete az alaplap átlója.', show: [cs('q', { mutat: ['test', 'atl'] }), sor('blue', '•', 'hajlásszög = AG és a <b>vetülete</b>, AC szöge')] },
      { say: 'A vetület Pitagorasszal: AC négyzet egyenlő 36 plusz 64, vagyis 100. Gyököt vonunk: AC 10 centi.', show: [lev(N('AC'), `${N(6)} + ${N(8)} = 100`, '√   (AC &gt; 0)'), lev('AC', '10 cm')] },
      { say: 'Az ACG háromszög derékszögű, mert a CG él merőleges az alaplapra.', show: [cs('q', { mutat: ['har'] }), sor('purple', '•', 'CG ⊥ alaplap   ⟶   ACG∢ = 90°')] },
      { say: 'A tangens 12 per 10, vagyis 1,2. A szöget visszakeressük: körülbelül 50,2 fok.', show: [lev('tg γ', `${tort(12, 10)} = 1,2`, 'visszakeresés'), valasz('γ ≈ <b>50,2°</b>')] },
      { say: 'A térbeli rajzon a derékszög nem látszik derékszögnek. Rajzold ki a háromszöget külön, síkban!', show: telj(jegyzet('Rajzold ki külön, síkban a derékszögű háromszöget!')) },
    ] },
    // 18
    { kicker: 'Kitekintés a térbe', title: 'Oldalél vagy oldallap?', steps: [
      { say: 'Egy szabályos négyoldalú gúla alapéle 12, a magassága 10 centi. Két különböző hajlásszöge van, ezeket sokan összekeverik.', show: [AB('u', D.gula(12, 10), 'szabályos négyoldalú gúla, alapéle 12, magassága 10', 640), cs('u', { mutat: ['mag'] })] },
      { say: 'Az oldalél az alap csúcsába fut. Itt a melletti befogó a félátló: 6 gyök 2. A tangens 1,1785, a szög 49,7 fok.', show: [cs('u', { mutat: ['el'] }), lev('tg α', `${tort(10, '6√2')} ≈ 1,1785`, 'oldalél'), lev('α', '<b>49,7°</b>', null, { jel: '≈' })] },
      { say: 'Az oldallap hajlásszögét az alapél felezőpontjánál mérjük. A melletti befogó az alapél fele: 6. A tangens 1,6667, a szög 59 fok.', show: [cs('u', { rejt: ['el'], mutat: ['lap'] }), lev('tg β', `${tort(10, 6)} ≈ 1,6667`, 'oldallap', { uj: true }), lev('β', '<b>59,0°</b>', null, { jel: '≈' })] },
      { say: 'A lap mindig meredekebb, mint az él, mert a félátló hosszabb a fél alapélnél.', show: sor('green', '!', 'félátló &gt; fél alapél   ⟶   α &lt; β') },
      { say: 'A gúlákkal és a kúpokkal a 14. témakörben foglalkozunk részletesen. Most ennyi elég: melyik pontba fut a keresett egyenes?', show: telj(jegyzet('Oldalél: félátló (6√2)      Oldallap: fél alapél (6)')) },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy emelt szintű csapda! Az első: a két ismeretlenes toronyfeladatban közben kerekítesz.', show: sor('red', '1', 'köztes kerekítés: a <b>különbségben</b> felnagyul a hiba') },
      { say: 'A második: a tangensek különbségével számolsz a szögek különbsége helyett, vagy fordítva. A tangens nem egyenletesen nő!', show: sor('red', '2', 'tg 41° − tg 26° ≠ tg(41° − 26°)') },
      { say: 'A harmadik: tizedestört pontos érték helyett.', show: sor('red', '3', 'pontos érték: 10(√3 + 1),   nem 27,3') },
      { say: 'A negyedik: a térben rossz háromszöget választasz, vagy nem indokolod a derékszöget.', show: sor('red', '4', 'oldalél ⟷ félátló,   oldallap ⟷ fél alapél') },
      { say: 'Mindegyik ellen ugyanaz véd: egy jó, feliratozott ábra.', show: jegyzet('Nagy ábra, minden adat rajta – utána számolj!') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Egy szögfüggvényből a többi: rajzolj egy háromszöget az arányból.', show: sor('blue', '1', `tg α = ${tort(3, 4)}   ⟶   3, 4, 5   ⟶   sin α = ${tort(3, 5)}`) },
      { say: 'Toronyfeladat: két tangens, közös magasság. Kívül lévő talppontnál kivonás, belül lévőnél összeadás.', show: sor('purple', '2', `d = ${tort('h', 'tg α')} ∓ ${tort('h', 'tg β')}   (T kívül: −,   T belül: +)`) },
      { say: 'Szabályos sokszög, látószög: a fél szöggel dolgozz a derékszögű háromszögben.', show: sor('green', '3', `a = 2R · sin ${tort('180°', 'n')}        R = PO · sin ${tort('φ', 2)}`) },
      { say: 'Térben: vetíts merőlegesen, és rajzold ki külön a háromszöget.', show: sor('amber', '4', 'egyenes és sík szöge: az egyenes és a merőleges vetülete') },
      { say: 'A következő videóban emelt szintű feladatokon próbálhatod ki magad. Ügyes voltál, szia!', show: eredmeny('Több háromszög, egy közös oldal: jöhetnek a feladatok! 💪') },
    ] },
  ],
};
