// Érettségi · 7. Arány, százalék, pénzügyek · 7.3 Kamatos kamat, exponenciális növekedés és csökkenés · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/07-arany-szazalek-penzugy/03-kamatos-kamat (theory.tsx, emelt részek)
// Csak elmélet és kidolgozott minták, egy rövid „Most te jössz!”; a hivatalos emelt szintű feladatok a párjában: ../emelt_feladatmegoldas.
// A középszintű alapokat (T_n = T_0 · q^n, felezési idő, logaritmusos időtartam) a ../tananyag tanítja. Az átlagos százalékos változás
// (mértani közép) a 7.2 E és a 6.8 E videóé, a rendszeres befizetés a 7.4-é. Grafikon: ../../../08_fuggvenyek/grafikon.js.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, fej, tabla, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
// egyenlőtlenség egy sora: bal oldal, jobb oldal, reláció, művelet
const EGY = (b, j, jel, muv, o) => lev(b, j, muv, { jel, ...o });
const O3 = '1.4fr 1.2fr 1fr';

// két város lakossága (ezer fő): A = 30 · 1,03^n, B = 45 · 1,01^n; metszéspont n ≈ 20,68
const NX = Math.log10(1.5) / Math.log10(1.03 / 1.01), NY = 30 * Math.pow(1.03, NX);
const VAROS = G.koord({
  from: 0, to: 33, lo: 0, hi: 85, w: 760, h: 560, lepesX: 10, lepesY: 20, xnev: 'év', ynev: '\u00a0', racs: false,
  gorbek: [
    { k: 'va', f: (x) => 30 * Math.pow(1.03, x), szin: 'lila', nev: 'A', nevX: 28.5 },
    { k: 'vb', f: (x) => 45 * Math.pow(1.01, x), szin: 'kek', nev: 'B', nevX: 29 },
  ],
  pontok: [{ k: 'm', x: NX, y: NY, szin: 'zold', cimke: 'n ≈ 20,7', bal: true }],
  vonalak: [{ k: 'mv', x1: NX, y1: 0, x2: NX, y2: NY, szin: 'zold' }],
});

module.exports = {
  id: 'erettsegi_7_3_emelt_kamatos_kamat',
  course: 'Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek',
  lesson: 'Kamatos kamat és exponenciális modellek – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az emelt szintű folytatás: a kamatos kamatból most igazi modellezés lesz.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy bank évi 100 százalékos kamatot ad. Ha évente egyszer tőkésít, egy év alatt megduplázódik a pénzed. De mi van, ha havonta, naponta, vagy minden másodpercben tőkésít? Korlátlanul nő a pénzed?',
      show: [{ t: 'iras', text: 'évi 100% kamat', at: 0.15 }, { t: 'iras', text: 'havonta? naponta? másodpercenként?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Tippelj! A választ a videó elején megkapod, és egy híres szám lesz belőle.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: évközi kamatozás és effektív kamatláb, két folyamat versenye, modell két adatból, radioaktív bomlás, és a kamatadó meg az infláció.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Évközi kamatozás', szo: 'évközi' },
        { html: 'Két folyamat versenye', szo: 'versenye' },
        { html: 'Modell két adatból', szo: 'modell' },
        { html: 'Kamatadó, infláció', szo: 'infláció' }] } },
    { say: 'Számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 7.3', title: 'Kamatos kamat és exponenciális modellek – emelt szint', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a kamatos kamat képlete csak a kiindulópont. A feladatok valódi modellek: képlettel adnak meg egy folyamatot, és azt kell értelmezni.',
        show: kiemelt('purple', 'Valódi modellezés', 'Lehűlés, populáció, radioaktív bomlás, befektetések – képlettel megadva.') },
      { say: 'Gyakori a két folyamat összehasonlítása: mikor előzi meg az egyik a másikat?', show: sor('blue', '1', 'két befektetés, két város: <b>mikor előzi meg</b>?') },
      { say: 'Előjön az évközi, például havi kamatozás, és az effektív kamatláb.', show: sor('purple', '2', 'havi, negyedéves tőkésítés, <b>effektív kamatláb</b>') },
      { say: 'És a modell állandóit kell kiszámolni a megadott adatokból, sokszor logaritmussal.', show: sor('green', '3', 'a modell állandói <b>két adatból</b>, felezési idő, évi csökkenés') },
      { say: 'Az egyenlőtlenségeknél itt is a logaritmus alapja és az osztó előjele dönt. Ezt mindig indokold, mert pontot ér!', show: jegyzet('Emelt szinten az egyenlőtlenség irányát indokolni kell: „az lg függvény szigorúan nő”, „pozitív számmal osztunk”.') },
    ] },
    // 3
    { kicker: 'Évközi kamatozás', title: 'Ha évente többször tőkésítenek', steps: [
      { say: 'A bankok gyakran évente többször írják jóvá a kamatot, de a hirdetményben az éves, úgynevezett névleges kamatlábat adják meg. Ha évente m-szer tőkésítenek, egy időszakra a kamatláb m-ed része jut.',
        show: kiemelt('blue', 'Évközi tőkésítés', `évi p% névleges kamat, évente m-szer:      T<sub>n</sub> = T<sub>0</sub> · ${H(`(1 + ${T('p', '100m')})`, 'm · n')}`) },
      { say: 'Nézzük meg névleges 12 százalékkal, egy évre! Évente egyszer: 1,12.', show: fej(['tőkésítés', 'egy időszak', '1 év alatt'], O3) },
      { say: 'Félévente 6 százalék, kétszer: 1,06 a négyzeten, az 1,1236.', show: [tabla(['évente (m = 1)', '12%', '1,12'], O3), tabla(['félévente (m = 2)', '6%', `${H('1,06', 2)} = 1,1236`], O3)] },
      { say: 'Negyedévente 3 százalék, négyszer: kb. 1,1255. Havonta 1 százalék, tizenkétszer: kb. 1,1268.', show: [tabla(['negyedévente (m = 4)', '3%', `${H('1,03', 4)} ≈ 1,1255`], O3), tabla(['havonta (m = 12)', '1%', `${H('1,01', 12)} ≈ 1,1268`], O3)] },
      { say: 'Minél gyakrabban tőkésítenek, annál többet kapsz, mert a kamat már év közben is kamatozik. De a különbség egyre kisebb.', show: jegyzet('Gyakoribb tőkésítés ⟶ több kamat, de a növekedés egyre lassul.') },
    ] },
    // 4
    { kicker: 'Évközi kamatozás', title: 'Az effektív kamatláb', steps: [
      { say: 'Hogyan hasonlítasz össze két ajánlatot, ha az egyik évente, a másik havonta tőkésít? Az effektív kamatlábbal: az a valódi éves kamatláb, amely egyszeri tőkésítéssel ugyanannyit adna.',
        show: kiemelt('purple', 'Effektív éves kamatláb', `1 + ${T('p<sub>eff</sub>', '100')} = ${H(`(1 + ${T('p', '100m')})`, 'm')}`) },
      { say: 'A havi 1 százalék tehát valójában évi 12,68 százalék.', show: sor('blue', '1', `névleges 12%, havonta:   ${H('1,01', 12)} ≈ 1,1268   ⟶   p<sub>eff</sub> ≈ 12,68%`) },
      { say: 'Egy példa: az A bank évi 6 százalékot ad, évente egyszer tőkésít. A B bank évi 5,88 százalékot, de havonta. Melyik a jobb?', show: sor('blue', '?', 'A: évi 6%, évente      B: évi 5,88%, havonta') },
      { say: 'A B bank egy hónapra 5,88 osztva 12-vel, 0,49 százalékot ad. Egy év alatt: 1,0049 a tizenkettediken, kb. 1,0604.', show: sor('purple', '2', `B:   ${H('(1 + 0,0588 : 12)', 12)} = ${H('1,0049', 12)} ≈ 1,0604   ⟶   p<sub>eff</sub> ≈ 6,04%`) },
      { say: 'Tehát a B bank effektív kamatlába 6,04 százalék, több, mint az A bank 6 százaléka. A kisebb szám a jobb ajánlat!', show: valasz('A <b>B bank</b> a jobb: 6,04% &gt; 6%.') },
      { say: 'Különböző tőkésítésű ajánlatokat mindig az effektív kamatlábbal hasonlíts össze, soha nem a névlegessel!', show: jegyzet('Összehasonlítani csak az effektív kamatlábat szabad!') },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: az e szám', steps: [
      { say: 'És itt a videó eleji kérdés! Évi 100 százalék, egyre gyakoribb tőkésítéssel. Évente egyszer: kétszeres.', show: fej(['tőkésítés', 'egy időszak', '1 év alatt'], O3) },
      { say: 'Félévente 50 százalék, kétszer: 1,5 a négyzeten, 2,25. Havonta: 1 plusz egy tizenketted, a tizenkettediken, kb. 2,613.', show: [tabla(['félévente', '50%', `${H('1,5', 2)} = 2,25`], O3), tabla(['havonta', '1/12', '≈ 2,6130'], O3)] },
      { say: 'Naponta kb. 2,7146, óránként kb. 2,7181. Egyre lassabban nő, és egy szám felé tart.', show: [tabla(['naponta', '1/365', '≈ 2,7146'], O3), tabla(['óránként', '1/8760', '≈ 2,7181'], O3)] },
      { say: 'Ez a szám az e, kb. 2,718. Ez a természetes alapú logaritmus alapja. Tehát nem nő korlátlanul: legfeljebb kb. 2,718-szorosára nő a pénzed.', show: valasz(`${H(`(1 + ${T('1', 'm')})`, 'm')} ⟶ <b>e ≈ 2,718</b>   –   legfeljebb kb. 2,72-szeres`) },
      { say: 'Ugyanígy névleges 12 százaléknál a folytonos kamatozás e a 0,12-ediken, kb. 1,1275. Ez 12,75 százalék: ennél többet a gyakoribb tőkésítés sem ad.', show: jegyzet(`Folytonos kamatozás: ${H('e', '0,12')} ≈ 1,1275 ⟶ legfeljebb 12,75% (névleges 12%-nál)`) },
    ] },
    // 6
    { kicker: 'Két folyamat', title: 'Mikor előzi meg?', steps: [
      { say: 'Tipikus emelt feladat: két folyamat, más kezdőértékkel és más szorzóval. Az A város lakossága 30 ezer, és évente 3 százalékkal nő. A B városé 45 ezer, és évente 1 százalékkal nő. Mikor lesz több lakosa az A városnak?',
        show: sor('blue', '?', 'A: 30 000 fő, évi +3%      B: 45 000 fő, évi +1%      mikor lesz A &gt; B?') },
      { say: 'Felírjuk: 30 ezer szorozva 1,03 az n-ediken nagyobb, mint 45 ezer szorozva 1,01 az n-ediken. Osztunk 30 ezerrel: a jobb oldalon 1,5-szer 1,01 az n-ediken marad.', show: [EGY(`30 000 · ${H('1,03', 'n')}`, `45 000 · ${H('1,01', 'n')}`, '&gt;', ': 30 000'), EGY(H('1,03', 'n'), `1,5 · ${H('1,01', 'n')}`, '&gt;', `: ${H('1,01', 'n')}`)] },
      { say: 'A trükk: a hatványokat az egyik oldalra gyűjtjük. Osztunk 1,01 az n-edikennel is. Ez pozitív, a reláció marad: 1,03 per 1,01 az n-ediken nagyobb, mint 1,5.', show: EGY(H(`(${T('1,03', '1,01')})`, 'n'), '1,5', '&gt;', 'mindkét oldal lg-ja') },
      { say: 'Logaritmust veszünk; az lg függvény szigorúan nő, ezért a reláció marad. A kitevő előre kerül: n-szer lg 1,03 per 1,01 nagyobb, mint lg 1,5.', show: EGY(`n · lg ${T('1,03', '1,01')}`, 'lg 1,5', '&gt;', `: lg ${T('1,03', '1,01')} &gt; 0`) },
      { say: 'Az lg 1,03 per 1,01 pozitív, mert a hányados egynél nagyobb. Pozitív számmal osztunk, így a reláció marad. n nagyobb, mint kb. 20,68.', show: EGY('n', `${T('lg 1,5', 'lg (1,03 : 1,01)')} ≈ 20,68`, '&gt;') },
      { say: 'Ellenőrzés: 20 év múlva az A város kb. 54 183, a B kb. 54 909 fős: még a B nagyobb. 21 év múlva 55 809 és 55 458: már az A.', show: ELL('20 év: 54 183 &lt; 54 909      21 év: 55 809 &gt; 55 458 ✓') },
      { say: 'Tehát a 21. év végén lesz először több lakosa az A városnak.', show: valasz('A <b>21. év</b> végén.') },
    ] },
    // 7
    { kicker: 'Két folyamat', title: 'A két görbe metszéspontja', steps: [
      { say: 'Nézzük meg grafikonon! A B város magasabbról indul, de lassabban nő.',
        show: [{ ...A.abra('g', VAROS, 'két város lakossága ezer főben az évek függvényében'), bal: true, w: 760 }, cs('g', { mutat: ['vb'] }), sor('blue', 'B', 'magasabbról indul, lassan nő (× 1,01)')] },
      { say: 'Az A város alacsonyabbról indul, de gyorsabban nő. A függőleges tengelyen ezer fő van.', show: [cs('g', { mutat: ['va'] }), sor('purple', 'A', 'alacsonyabbról indul, gyorsan nő (× 1,03)')] },
      { say: 'A két görbe kb. 20,7 évnél metszi egymást. Utána az A van felül, és a különbség egyre nő.', show: [cs('g', { mutat: ['m', 'mv'] }), sor('green', '=', 'metszéspont: n ≈ 20,7')] },
      { say: 'Mikor van egyáltalán metszéspont a jövőben? Akkor, ha a kisebb kezdőértékű folyamatnak nagyobb a szorzója. Különben a különbség csak nő.',
        show: kiemelt('amber', 'Utoléri-e?', 'Csak ha a <b>kisebb</b> kezdőértékűnek <b>nagyobb</b> a szorzója.') },
      { say: 'Ha a B város fogyna, évi 1 százalékkal, akkor a hányados 1,03 per 0,99 lenne, és már kb. 10,24 év alatt utolérné.', show: jegyzet(`Ha B fogy (× 0,99): ${H(`(${T('1,03', '0,99')})`, 'n')} &gt; 1,5   ⟶   n &gt; 10,24 ⟶ a 11. évben`) },
    ] },
    // 8
    { kicker: 'Modell két adatból', title: 'Az exponenciális modell állandói', steps: [
      { say: 'Gyakran a modell alakját tudjuk, de az állandókat nem. Egy bejegyzés megosztásainak száma t nappal a közzététel után jó közelítéssel N t egyenlő a-szor b a t-ediken.',
        show: sor('blue', '📈', 'modell:   <b>N(t) = a · b<sup>t</sup></b>      a: kezdőérték,  b: a napi szorzó') },
      { say: 'Tudjuk: a második napon 1800, az ötödik napon 6075 megosztás volt. Két adat, két ismeretlen: a-szor b az ötödiken egyenlő 6075, és a-szor b a négyzeten egyenlő 1800.', show: [lev(`a · ${H('b', 5)}`, '6075', 'N(5)'), lev(`a · ${H('b', 2)}`, '1800', 'N(2);   osztjuk a két egyenletet')] },
      { say: 'A trükk: elosztjuk a két egyenletet egymással. Az a kiesik: b a köbön egyenlő 6075 per 1800, az 3,375. Köbgyököt vonunk: b egyenlő 1,5.', show: [lev(H('b', 3), `${T('6075', '1800')} = 3,375`, '∛'), lev('b', '1,5')] },
      { say: 'Visszahelyettesítünk a második napra: a-szor 1,5 a négyzeten, vagyis a-szor 2,25 egyenlő 1800. Osztunk 2,25-dal: a egyenlő 800.', show: [lev(`a · ${H('1,5', 2)}`, '1800', '1,5² = 2,25', { uj: true }), lev('a · 2,25', '1800', ': 2,25'), lev('a', '800')] },
      { say: 'A modell: N t egyenlő 800-szor 1,5 a t-ediken. Naponta másfélszeresére, vagyis 50 százalékkal nő.', show: eredmeny(`N(t) = 800 · ${H('1,5', 't')}   –   naponta +50%`) },
      { say: 'Ellenőrzés: 800-szor 1,5 az ötödiken 6075. A modell szerint a nyolcadik napon kb. 20 503 megosztás lenne.', show: ELL(`800 · ${H('1,5', 5)} = 6075 ✓      előrejelzés: N(8) ≈ 20 503`) },
    ] },
    // 9
    { kicker: 'Bomlás', title: 'Radioaktív bomlás és kormeghatározás', steps: [
      { say: 'A radioaktív bomlást a felezési idővel adják meg. A szén-14 felezési ideje kb. 5730 év. Ezzel határozzák meg a régészeti leletek korát.',
        show: kiemelt('blue', 'Bomlási törvény', `N(t) = N<sub>0</sub> · ${H('0,5', 't / 5730')}      (szén-14, t években)`) },
      { say: 'Egy csontban a szén-14 eredeti mennyiségének már csak 30 százaléka van meg. Milyen régi?', show: sor('blue', '?', 'megmaradt: 30%   ⟶   t = ?') },
      { say: 'Felírjuk: 0,5 a t per 5730-adikon egyenlő 0,3. Mindkét oldal logaritmusát vesszük, a kitevő előre kerül.', show: [lev(H('0,5', 't / 5730'), '0,3', 'mindkét oldal lg-ja'), lev(`${T('t', '5730')} · lg 0,5`, 'lg 0,3', ': lg 0,5')] },
      { say: 'Osztunk lg 0,5-tel. Ez negatív, de egyenletnél ez nem gond. Aztán szorzunk 5730-cal: t kb. 9953 év.', show: [lev(T('t', '5730'), T('lg 0,3', 'lg 0,5'), '· 5730'), lev('t', '9953', 'év', { jel: '≈' })] },
      { say: 'Ellenőrzés: két felezési idő, 11 460 év után 25 százalék maradna. A 30 százalék ennél kicsit több, tehát kicsit fiatalabb a csont. Stimmel.', show: ELL('2 felezési idő (11 460 év) ⟶ 25%;  30% &gt; 25% ⟶ fiatalabb ✓') },
      { say: 'A csont tehát kb. 10 ezer éves. Évente pedig a szén-14-nek csak kb. 0,012 százaléka bomlik el: 1 mínusz 0,5 az 1 per 5730-adikon.', show: valasz('kb. <b>9950 év</b> (≈ 10 000 év);   évi csökkenés: 1 − 0,5<sup>1/5730</sup> ≈ 0,012%') },
    ] },
    // 10
    { kicker: 'Modellválasztás', title: 'Lineáris vagy exponenciális modell?', steps: [
      { say: 'Néha két modell közül kell választani. Egy állatfaj egyedszáma a megfigyelés kezdetén 100 volt, egy év múlva 120.', show: sor('blue', '?', 't = 0: 100 egyed,   t = 1: 120 egyed') },
      { say: 'A lineáris modell szerint évente ugyanannyival, 20-szal nő: L t egyenlő 100 plusz 20t.', show: sor('blue', 'L', 'lineáris:   L(t) = 100 + 20t   (évente +20)') },
      { say: 'Az exponenciális modell szerint évente ugyanannyiszorosára, 1,2-szeresére: E t egyenlő 100-szor 1,2 a t-ediken.', show: sor('purple', 'E', `exponenciális:   E(t) = 100 · ${H('1,2', 't')}   (évente × 1,2)`) },
      { say: 'Az ötödik évben 249 egyedet számoltak. A lineáris modell 200-at, az exponenciális kb. 248,8-at jósol. Az exponenciális modell illik az adatokhoz.', show: sor('green', '5', `t = 5:   L(5) = 200,   E(5) = 100 · ${H('1,2', 5)} ≈ 248,8   ⟶   mért: 249`) },
      { say: 'Hogyan döntöd el gyorsan? Nézd az egymás utáni adatok különbségét és hányadosát! Ha a különbség állandó, lineáris. Ha a hányados állandó, exponenciális.',
        show: kiemelt('amber', 'Gyors próba', 'állandó a <b>különbség</b> ⟶ lineáris      állandó a <b>hányados</b> ⟶ exponenciális') },
    ] },
    // 11
    { kicker: 'Pénzügyek', title: 'Kamatadó és infláció: a reálkamat', steps: [
      { say: 'A névleges kamat még nem mutatja meg, mennyit ér valójában a pénzed. Két dolog csökkenti: a kamatadó és az infláció.', show: kiemelt('purple', 'Kamatadó és infláció', 'kamatadó: a kamat egy részét elviszi      infláció: az árak nőnek, a pénz kevesebbet ér') },
      { say: 'Egy betét bruttó kamata évi 6 százalék, a kamatadó 15 százalék, és ezt minden év végén levonják. A kamat 85 százaléka marad: a nettó kamat 5,1 százalék.', show: sor('blue', '1', 'nettó kamat:   6% · 0,85 = <b>5,1%</b>') },
      { say: 'Az infláció évi 3,5 százalék. A pénzed vásárlóereje évente 1,051 per 1,035-szörösére változik, ez kb. 1,0155.', show: sor('purple', '2', `${T('1,051', '1,035')} ≈ 1,0155   ⟶   reálkamat ≈ <b>1,55%</b>`) },
      { say: 'A reálkamat tehát kb. 1,55 százalék. Közelítésnek a különbség is jó: 5,1 mínusz 3,5, az 1,6. De a pontos érték a hányadosból jön!', show: kiemelt('amber', 'Reálkamat', `1 + ${T('p<sub>reál</sub>', '100')} = ${T(`1 + ${T('p', '100')}`, `1 + ${T('i', '100')}`)}      (nem egyszerűen p − i)`) },
      { say: 'Ha az infláció nagyobb, mint a nettó kamat, a reálkamat negatív: a pénzed a bankban is veszít az értékéből.', show: jegyzet('Ha az infláció nagyobb a nettó kamatnál, a reálkamat negatív!') },
    ] },
    // 12
    { kicker: 'Pénzügyek', title: 'Mikor vonják le az adót?', steps: [
      { say: 'Az adónál fontos, mikor vonják le. Ha minden év végén, akkor a nettó kamattal számolsz, mint az előbb.', show: sor('blue', '1', `évente levonva:   T<sub>n</sub> = T<sub>0</sub> · ${H('(1 + 0,85 · ' + T('p', '100') + ')', 'n')}`) },
      { say: 'Ha csak a futamidő végén, a teljes kamatból, akkor előbb bruttóval kamatoztatsz, és a végén a kamat 15 százalékát vonod le.', show: sor('purple', '2', `a végén levonva:   T<sub>0</sub> + (T<sub>0</sub> · ${H('q', 'n')} − T<sub>0</sub>) · 0,85`) },
      { say: 'A végén levont adó a jobb a betétesnek, mert közben az adó összege is kamatozik. Ezt a feladatmegoldó videóban számokkal is kiszámoljuk.', show: jegyzet('A futamidő végén levont adó a kedvezőbb: közben az adó is kamatozik.') },
      { say: 'Olvasd el pontosan a szöveget: évente vagy a végén vonják le, és a kamatból vagy az egész összegből!', show: kiemelt('amber', 'Olvasd el pontosan!', 'Mikor vonják le? Miből vonják le? Bruttó vagy nettó a megadott kamat?') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy betét névleges kamata évi 8 százalék, és negyedévente tőkésítenek. Mennyi az effektív kamatláb? És mennyi lesz 500 ezer forintból 3 év alatt? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy betét névleges kamata <b>évi 8%</b>, a bank <b>negyedévente</b> tőkésít.\na) Mennyi az effektív éves kamatláb?\nb) Mennyi lesz 500 000 Ft-ból 3 év alatt? (Forintra kerekíts!)' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Negyedévente 2 százalék, négyszer: 1,02 a negyediken, kb. 1,0824. Az effektív kamatláb kb. 8,24 százalék.', show: sor('blue', 'a', `${H('1,02', 4)} ≈ 1,0824   ⟶   p<sub>eff</sub> ≈ <b>8,24%</b>`) },
      { say: '3 év alatt 12 negyedév: 500 ezer szorozva 1,02 a tizenkettediken, kb. 634 121 forint.', show: sor('purple', 'b', `500 000 · ${H('1,02', 12)} ≈ <b>634 121 Ft</b>`) },
      { say: 'Ha a kitevőbe 3-at írtál 12 helyett, vagy 8 százalékkal számoltál negyedévente, akkor a tőkésítési időszakot keverted össze az évvel.', show: jegyzet(`Negyedéves tőkésítés: 2% és 12 időszak, nem 8% és 3!`) },
    ] },
    // 14
    { kicker: 'Összefoglalás', title: 'Mit tanultunk?', steps: [
      { say: 'Foglaljuk össze! Évközi tőkésítésnél egy időszakra p per m százalék jut, és m-szer n időszak van. Ajánlatokat az effektív kamatlábbal hasonlíts össze.', show: sor('blue', '1', `${H(`(1 + ${T('p', '100m')})`, 'm · n')};      összehasonlítás: <b>effektív</b> kamatláb`) },
      { say: 'Két folyamatnál a hatványokat egy oldalra gyűjtöd, és a szorzók hányadosának logaritmusával osztasz.', show: sor('purple', '2', `${H(`(${T('q<sub>A</sub>', 'q<sub>B</sub>')})`, 'n')} = ${T('B<sub>0</sub>', 'A<sub>0</sub>')}`) },
      { say: 'Két adatból a modell állandóit a két egyenlet hányadosával kapod meg.', show: sor('green', '3', `${T('N(t<sub>2</sub>)', 'N(t<sub>1</sub>)')} = ${H('b', 't<sub>2</sub> − t<sub>1</sub>')}`) },
      { say: 'A reálkamat a nettó kamattényező és az inflációs tényező hányadosából jön.', show: sor('amber', '4', `reálkamat:   ${T('1 + nettó kamat', '1 + infláció')} − 1`) },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jön az emelt szintű feladatmegoldó videó! 💪') },
    ] },
  ],
};
