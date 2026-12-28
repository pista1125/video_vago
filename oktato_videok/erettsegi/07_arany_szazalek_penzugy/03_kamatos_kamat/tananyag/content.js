// Érettségi · 7. Arány, százalék, pénzügyek · 7.3 Kamatos kamat, exponenciális növekedés és csökkenés · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/07-arany-szazalek-penzugy/03-kamatos-kamat (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták, egy rövid „Most te jössz!”; a hivatalos érettségi feladatok a párjában: ../feladatmegoldas.
// A logaritmust a 4.3, az exponenciális egyenletet a 6.6 tanítja; a 4.3 bankos példája (évi 5% → a 15. év végére duplázódik)
// és a képletes modellek (népesség, baktérium, légnyomás, kutyaév) ott vannak: itt csak visszautalunk rájuk.
// A rendszeres befizetés és a hitel (mértani sorozat összege) a 7.4 videóé. Ábrák: ../abrak73.js (idővonal), ../../../08_fuggvenyek/grafikon.js.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, fej, tabla, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');
const K = require('../abrak73');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
// egyenlőtlenség egy sora: bal oldal, jobb oldal, reláció, művelet
const EGY = (b, j, jel, muv, o) => lev(b, j, muv, { jel, ...o });
const O4 = '1.1fr 1fr 1fr 1fr';

// 1 000 000 Ft évi 10%-kal: kamatos kamat idővonalon (0–3. év)
const IDO = K.idovonal({
  ertekek: ['1 000 000', '1 100 000', '1 210 000', '1 331 000'],
  cimkek: ['ma', '1. év vége', '2. év vége', '3. év vége'], szorzo: '× 1,1',
});

// egyszerű és kamatos kamat 15 éven át (millió Ft)
const GRAF = G.koord({
  from: 0, to: 17.6, lo: 0, hi: 4.6, w: 760, h: 560, lepesX: 5, lepesY: 1, xnev: 'év', ynev: '\u00a0',
  gorbek: [
    { k: 'egy', f: (x) => 1 + 0.1 * x, szin: 'kek', nev: 'egyszerű', nevX: 11 },
    { k: 'kam', f: (x) => Math.pow(1.1, x), szin: 'lila', nev: 'kamatos', nevX: 11.6 },
  ],
  pontok: [
    { k: 'p1', x: 15, y: 2.5, szin: 'kek', cimke: '2,5', bal: true, fent: false },
    { k: 'p2', x: 15, y: 4.177, szin: 'lila', cimke: '4,18', bal: true },
  ],
});

module.exports = {
  id: 'erettsegi_7_3_kamatos_kamat',
  course: 'Érettségi · 7. Arány, százalék, pénzügyek',
  lesson: 'Kamatos kamat, exponenciális növekedés és csökkenés',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a kamatos kamatról lesz szó, és mindenről, ami minden évben ugyanannyi százalékkal nő vagy csökken.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Melyiket választanád: egymillió forintot most azonnal, vagy egyetlen forintot, ami harminc napon át minden nap megduplázódik?',
      show: [{ t: 'iras', text: '1 000 000 Ft most', at: 0.2 }, { t: 'iras', text: 'vagy 1 Ft, ami 30 napig duplázódik?', at: 0.5 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Gondold végig! A választ a videó közepén megkapod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: egyszerű és kamatos kamat, a kamattényező, a csökkenés szorzója, a felezési idő, a visszaszámolás, és az, hogy hány év kell valamihez.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Egyszerű és kamatos kamat', szo: 'egyszerű' },
        { html: 'A kamattényező, csökkenés', szo: 'kamattényező' },
        { html: 'Felezési idő', szo: 'felezési' },
        { html: 'Visszaszámolás, időtartam', szo: 'visszaszámolás' }] } },
    { say: 'Füzetet, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 7. Arány, százalék, pénzügyek · 7.3', title: 'Kamatos kamat, exponenciális növekedés és csökkenés', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A kamatos kamat a középszintű érettségi egyik leggyakoribb szöveges feladata. Szinte minden évben előjön valamilyen formában.',
        show: kiemelt('blue', 'Szinte minden évben', 'Banki lekötés, autó értékcsökkenése, népesség, baktériumok, radioaktív bomlás.') },
      { say: 'Az első részben rövid feladat: mennyit ér az autó néhány év múlva, vagy mennyi a kamattényező. Ez 2-4 pont.', show: sor('green', '1', 'I. rész: egy érték kiszámítása, a kamattényező – 2–4 pont') },
      { say: 'A második részben egy hosszabb gyakorlati feladat része: hány százalékkal nőtt évente, vagy melyik évben éri el a kívánt értéket.', show: sor('purple', '2', 'II. rész: kamatláb visszaszámolása, időtartam logaritmussal') },
      { say: 'Négy dolgot kell biztosan tudnod: felírni a szorzót, használni a képletet, visszaszámolni, és kiszámolni az időt.', show: sor('indigo', '3', 'szorzó  ·  képlet  ·  visszaszámolás  ·  időtartam') },
      { say: 'És sok pont vész el a kerekítésen. Erre ma külön figyelünk!', show: jegyzet('Sok pont a kerekítésen vész el: forintra, egész évre – mindig a kérdés dönt!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Egyszerű kamat és kamatos kamat', steps: [
      { say: 'Beteszel egymillió forintot a bankba évi 10 százalékos kamatra. Kétféleképpen kaphatsz kamatot.', show: fej(['', '1. év vége', '2. év vége', '3. év vége'], O4) },
      { say: 'Egyszerű kamatnál minden évben csak az eredeti egymillió után jár a kamat: minden évben 100 ezer forint. A pénz évente 100 ezerrel nő.',
        show: tabla(['egyszerű', '1 100 000', '1 200 000', '1 300 000'], O4) },
      { say: 'Kamatos kamatnál a kamatot minden év végén hozzáírják a pénzhez, és a következő évben már az is kamatozik. Ezt hívják tőkésítésnek.',
        show: tabla(['kamatos', '1 100 000', '1 210 000', '1 331 000'], O4) },
      { say: 'Az első év végén a kettő ugyanannyi. A második évben a kamatos már 10 ezerrel több: ez a 100 ezer forint kamat kamata.',
        show: sor('purple', '!', '2. év: 1 210 000 − 1 200 000 = <b>10 000 Ft</b> = a 100 000 Ft kamat kamata') },
      { say: 'Az érettségin, ha a feladat nem írja kifejezetten, hogy egyszerű kamat, mindig kamatos kamattal számolj!',
        show: telj(kiemelt('amber', 'A szabály', 'Ha nem írják, hogy „egyszerű kamat”, akkor a többéves lekötés és a „minden évben p%-kal” mindig <b>kamatos kamat</b>.')) },
    ] },
    // 4
    { kicker: 'Alapok', title: 'Évről évre: a szorzó', steps: [
      { say: 'Nézzük meg a kamatos kamatot egy idővonalon! Ma egymillió forintod van.',
        show: telj(A.abra('t', IDO, 'idővonal: ma 1 000 000 Ft, utána minden év végén 1,1-szeres')) },
      { say: 'Ha 10 százalékkal nő, akkor az új érték a régi 110 százaléka, vagyis 1,1-szerese. Az első év végén 1 100 000 forint.', show: cs('t', { mutat: ['n1+e1'] }) },
      { say: 'A második évben már ezt szorzom 1,1-del: 1 210 000.', show: cs('t', { mutat: ['n2+e2'] }) },
      { say: 'A harmadik év végén 1 331 000. Minden év végén ugyanazzal a számmal szorzunk.', show: cs('t', { mutat: ['n3+e3'] }) },
      { say: 'Három év alatt háromszor szoroztunk 1,1-del: egymillió szorozva 1,1 a harmadikon.', show: sor('blue', '=', `1 000 000 · 1,1 · 1,1 · 1,1 = 1 000 000 · ${H('1,1', 3)} = 1 331 000`) },
      { say: 'Az egymás után következő értékek egy mértani sorozatot alkotnak, amelynek a hányadosa 1,1. Erről a 9. témakörben lesz még szó.', show: jegyzet('Az évenkénti értékek mértani sorozatot alkotnak, a hányadosuk q = 1,1.') },
    ] },
    // 5
    { kicker: 'Lineáris és exponenciális', title: 'Hosszú távon óriási a különbség', steps: [
      { say: 'Mi történik 15 év alatt? Az egyszerű kamat minden évben ugyanannyit ad hozzá: a grafikonja egyenes.',
        show: [{ ...A.abra('g', GRAF, 'egyszerű és kamatos kamat 15 éven át'), bal: true, w: 760 }, cs('g', { mutat: ['egy'] }), sor('blue', '1', 'egyszerű: <b>+100 000</b> Ft/év ⟶ egyenes')] },
      { say: 'A kamatos kamat minden évben ugyanannyiszorosára változtat: a grafikonja egyre meredekebb görbe. Ez az exponenciális növekedés.',
        show: [cs('g', { mutat: ['kam'] }), sor('purple', '2', 'kamatos: <b>× 1,1</b> évente ⟶ görbe')] },
      { say: '15 év múlva az egyszerű kamattal 2,5 millió forintod lenne, a kamatossal kb. 4,18 millió. A függőleges tengelyen millió forint van.', show: [cs('g', { mutat: ['p1', 'p2'] }), sor('green', '3', `15 év: 2,5 millió ↔ ${H('1,1', 15)} ≈ 4,18 millió`)] },
      { say: 'Röviden: a lineáris növekedésnél ugyanannyival nő, az exponenciálisnál ugyanannyiszorosára.',
        show: kiemelt('purple', 'Lineáris vagy exponenciális?', 'lineáris: mindig <b>ugyanannyival</b> (+)<br>exponenciális: mindig <b>ugyanannyiszorosára</b> (×)') },
    ] },
    // 6
    { kicker: 'A képlet', title: 'A kamatos kamat képlete', steps: [
      { say: 'Most írjuk fel általánosan! Ha évente p százalékkal nő, akkor a szorzó 1 plusz p per 100. Ezt kamattényezőnek hívjuk, a jele q.',
        show: kiemelt('blue', 'Kamattényező', `q = 1 + ${T('p', '100')}           5% ⟶ 1,05      4,5% ⟶ 1,045      12% ⟶ 1,12`) },
      { say: 'Ha a kezdőérték T nulla, akkor n év múlva T nulla szorozva q az n-ediken.', show: eredmeny(`T<sub>n</sub> = T<sub>0</sub> · ${H('q', 'n')}`) },
      { say: 'A kamat, vagyis a nyereség, a végső és a kezdő összeg különbsége.', show: sor('green', 'K', `kamat:   T<sub>n</sub> − T<sub>0</sub>`) },
      { say: 'Figyelj a kitevőre! A kezdőállapot a nulladik év, ezért n év múlva a kitevő pontosan n, nem n mínusz 1. Számold meg, hányszor tőkésítettek!',
        show: jegyzet('A kitevő = a tőkésítések száma: n év múlva <b>n</b>, nem n − 1!') },
      { say: 'Egy példa: 800 ezer forintot teszel be 6 évre, évi 4,5 százalékra. A szorzó 1,045, a kitevő 6.', show: sor('purple', '1', `T<sub>6</sub> = 800 000 · ${H('1,045', 6)} ≈ 1 041 808 Ft`) },
      { say: 'A kamat ebből 241 808 forint. Forintra kerekítünk, mert a bank is forintban fizet.', show: valasz('1 041 808 Ft, ebből a kamat <b>241 808 Ft</b>') },
    ] },
    // 7
    { kicker: 'Csökkenés', title: 'Egyenletes százalékos csökkenés', steps: [
      { say: 'Ugyanez a képlet írja le a csökkenést is. Egy új autó ára 6,5 millió forint, és az értéke évente 14 százalékkal csökken.',
        show: telj(A.abra('sz', K.szorzoDoboz('6 500 000', '× 0,86', '5 590 000'), 'szorzó-doboz: a régi érték 0,86-szorosa lesz az új')) },
      { say: 'Ha 14 százalékkal csökken, akkor 86 százaléka marad meg. A szorzó tehát 0,86.', show: [cs('sz', { mutat: ['q'] }), sor('blue', '1', `q = 1 − ${T('14', '100')} = 0,86`)] },
      { say: 'Egy év múlva 5 590 000 forint.', show: cs('sz', { mutat: ['u'] }) },
      { say: 'Három év múlva: 6,5 millió szorozva 0,86 a harmadikon, kb. 4 134 364 forint.', show: sor('purple', '2', `T<sub>3</sub> = 6 500 000 · ${H('0,86', 3)} ≈ 4 134 364 Ft`) },
      { say: 'Növekedésnél a szorzó egynél nagyobb, csökkenésnél nulla és egy közé esik.', show: kiemelt('amber', 'A szorzó', `nő p%-kal:  q = 1 + ${T('p', '100')} &gt; 1          csökken p%-kal:  q = 1 − ${T('p', '100')}, 0 &lt; q &lt; 1`) },
      { say: 'Tipikus hiba: ha egy gép értéke évente 10 százalékkal csökken, 10 év múlva nem nulla forintot ér! 0,9 a tizediken kb. 0,35, tehát még az eredeti érték 35 százaléka megvan.',
        show: jegyzet(`10 év × 10% ≠ 100%:   ${H('0,9', 10)} ≈ 0,35   ⟶   még 35% megvan!`) },
    ] },
    // 8
    { kicker: 'Csökkenés', title: 'A százalékok nem adódnak össze', steps: [
      { say: 'Hányszorosára változott az érték n év alatt? Ezt a q az n-ediken mutatja meg.', show: sor('blue', '1', `n év alatt:   ${H('q', 'n')}-szeresére változik`) },
      { say: 'Két egymás utáni 10 százalékos növekedés: 1,1 a négyzeten, az 1,21. Ez 21 százalékos növekedés, nem 20!', show: sor('green', '2', `${H('1,1', 2)} = 1,21   ⟶   <b>+21%</b>, nem +20%`) },
      { say: 'Két egymás utáni 10 százalékos csökkenés: 0,9 a négyzeten, az 0,81. Ez 19 százalékos csökkenés, nem 20.', show: sor('red', '3', `${H('0,9', 2)} = 0,81   ⟶   <b>−19%</b>, nem −20%`) },
      { say: 'Az autónál: 0,86 a harmadikon kb. 0,636. Tehát három év alatt az értéke kb. 36,4 százalékkal csökkent, nem 42 százalékkal.', show: sor('purple', '4', `${H('0,86', 3)} ≈ 0,636   ⟶   3 év alatt kb. <b>36,4%</b>-kal csökkent (nem 3 · 14 = 42%-kal)`) },
      { say: 'A szabály: a százalékos változások szorzódnak, nem adódnak össze.', show: kiemelt('amber', 'Szorozni kell!', `összes változás:   ${H('q', 'n')} − 1   (ha nőtt),      1 − ${H('q', 'n')}   (ha csökkent)`) },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Egymillió forint most, vagy egy forint, ami 30 napig minden nap megduplázódik?', show: sor('blue', '❓', '1 000 000 Ft most   vagy   1 Ft, ami 30 napig minden nap duplázódik?') },
      { say: 'Minden nap kettővel szorzunk. Az első nap után 2 forint, a tizedik nap után 1024 forint. Ez még nevetséges.', show: sor('purple', '1', `1. nap: 2 Ft      10. nap: ${H('2', 10)} = 1024 Ft`) },
      { say: 'De a huszadik nap után már 1 048 576 forint: több mint egymillió!', show: sor('amber', '2', `20. nap: ${H('2', 20)} = 1 048 576 Ft   ⟶   már több, mint 1 millió!`) },
      { say: 'A harmincadik nap után 2 a harmincadikon: 1 073 741 824 forint. Több mint egymilliárd!', show: sor('green', '3', `30. nap: ${H('2', 30)} = 1 073 741 824 Ft`) },
      { say: 'Tehát a forintot érdemes választani: kb. 1,07 milliárd forint lesz belőle. Ez az exponenciális növekedés ereje.', show: valasz('Az 1 Ft-ot! 30 nap múlva <b>kb. 1,07 milliárd Ft</b>') },
      { say: 'A szorzó itt 2, vagyis a növekedés napi 100 százalékos. Az elején alig látszik, a végén szinte felrobban.', show: jegyzet('Napi 100%-os növekedés: q = 2. Az elején lassú, a végén óriási.') },
    ] },
    // 10
    { kicker: 'Felezési idő', title: 'Felezési és duplázódási idő', steps: [
      { say: 'A természettudományos feladatokban gyakran nem százalékot adnak meg, hanem felezési időt. Ennyi idő alatt csökken a mennyiség a felére.',
        show: kiemelt('blue', 'Felezési idő és duplázódási idő', 'felezési idő: ennyi idő alatt a <b>felére</b> csökken<br>duplázódási idő: ennyi idő alatt a <b>kétszeresére</b> nő') },
      { say: 'Egy példa a gyógyászatból: a technécium-99m felezési ideje 6 óra. Egy vizsgálathoz 240 milligrammot kap a beteg.', show: sor('blue', '1', '240 mg, felezési idő: 6 óra') },
      { say: '6 óra múlva 120, 12 óra múlva 60, 18 óra múlva 30, egy nap, vagyis 24 óra múlva 15 milligramm marad.', show: sor('purple', '2', '240 ⟶ 120 ⟶ 60 ⟶ 30 ⟶ <b>15 mg</b>      (0, 6, 12, 18, 24 óra)') },
      { say: 'A képlet: a kitevő azt mutatja, hány felezési idő telt el. 24 óra osztva 6-tal, az 4.', show: sor('green', '3', `N(t) = N<sub>0</sub> · ${H('0,5', `t / T`)}      N(24) = 240 · ${H('0,5', 4)} = 15 mg`) },
      { say: 'Duplázódásnál ugyanígy, csak 2 az alap. Az idő és a felezési idő mindig ugyanabban a mértékegységben legyen: mindkettő óra, nap vagy év!',
        show: [sor('amber', '4', `duplázódás:   N(t) = N<sub>0</sub> · ${H('2', 't / T')}`), jegyzet('t és T ugyanabban a mértékegységben: óra–óra, év–év!')] },
    ] },
    // 11
    { kicker: 'Visszaszámolás', title: 'Mennyi volt az elején?', steps: [
      { say: 'Néha a végső értéket ismered, és a kezdőt kérdezik. Egy betét 5 év alatt, évi 6 százalékkal kamatozva 1 338 226 forintra nőtt. Mennyit tettek be?',
        show: sor('blue', '?', '5 év, évi 6%, a végén 1 338 226 Ft   ⟶   T<sub>0</sub> = ?') },
      { say: 'A képletben most T nulla az ismeretlen: T nulla szorozva 1,06 az ötödikennel egyenlő 1 338 226. Mindkét oldalt elosztjuk 1,06 az ötödikennel.', show: [lev(`T<sub>0</sub> · ${H('1,06', 5)}`, '1 338 226', `: ${H('1,06', 5)}`), lev('T<sub>0</sub>', T('1 338 226', H('1,06', 5)))] },
      { say: 'Az eredmény kb. egymillió forint.', show: valasz('T<sub>0</sub> ≈ <b>1 000 000 Ft</b>') },
      { say: 'Ellenőrzés: egymillió szorozva 1,06 az ötödikennel kb. 1 338 226. Stimmel.', show: ELL(`1 000 000 · ${H('1,06', 5)} ≈ 1 338 226 ✓`) },
      { say: 'A képlet tehát: a kezdőérték a végső érték osztva q az n-edikennel.', show: eredmeny(`T<sub>0</sub> = ${T('T<sub>n</sub>', H('q', 'n'))}`) },
    ] },
    // 12
    { kicker: 'Visszaszámolás', title: 'Hány százalékkal nőtt évente?', steps: [
      { say: 'Most a szorzó az ismeretlen. Egy lakás ára 4 év alatt 30 millióról 42 millió forintra nőtt. Évente átlagosan hány százalékkal nőtt?', show: sor('blue', '?', '4 év alatt: 30 millió ⟶ 42 millió Ft   ⟶   évi p% = ?') },
      { say: 'Felírjuk: 30-szor q a negyediken egyenlő 42. Osztunk 30-cal: q a negyediken 1,4.', show: [lev(`30 · ${H('q', 4)}`, '42', ': 30'), lev(H('q', 4), '1,4', '<sup>4</sup>√   (q > 0)')] },
      { say: 'Negyedik gyököt vonunk. A számológépen: 1,4 a 0,25-ödiken, vagy a negyedik gyök gomb. q kb. 1,0878.', show: [lev('q', '<sup>4</sup>√1,4'), lev('q', '1,0878', null, { jel: '≈' })] },
      { say: 'Tehát évente kb. 8,78 százalékkal nőtt az ára.', show: valasz('Évente kb. <b>8,78%</b>-kal nőtt.') },
      { say: 'Ellenőrzés: 30 millió szorozva 1,0878 a negyediken kb. 42 millió.', show: ELL(`30 · ${H('1,0878', 4)} ≈ 42,0 ✓`) },
      { say: 'Tipikus hiba: 40 százalék osztva 4-gyel, az 10 százalék. Ez rossz! A százalékok szorzódnak, ezért gyököt kell vonni, nem osztani.', show: jegyzet('40% : 4 = 10% – rossz! Gyököt vonunk: <sup>4</sup>√1,4 − 1 ≈ 8,78%.') },
    ] },
    // 13
    { kicker: 'Időtartam', title: 'Hány év múlva? – logaritmussal', steps: [
      { say: 'A legfontosabb fordulat: amikor az idő az ismeretlen. A 4.3-as videóban már láttad: évi 5 százaléknál a pénz a 15. év végére duplázódik. Most egy újabb példa.',
        show: jegyzet('A logaritmust a 4.3-as videó tanítja: évi 5% ⟶ a 15. év végére duplázódik.') },
      { say: 'Kétmillió forintot teszel be évi 7 százalékra. Hány év múlva lesz legalább hárommillió?', show: sor('blue', '?', '2 000 000 Ft, évi 7%   ⟶   mikor lesz legalább 3 000 000 Ft?') },
      { say: 'Felírjuk az egyenlőtlenséget: kétmillió szorozva 1,07 az n-ediken legalább hárommillió. Osztunk kétmillióval: 1,07 az n-ediken legalább 1,5.', show: [EGY(`2 000 000 · ${H('1,07', 'n')}`, '3 000 000', '≥', ': 2 000 000'), EGY(H('1,07', 'n'), '1,5', '≥', 'mindkét oldal lg-ja')] },
      { say: 'Mindkét oldal tízes alapú logaritmusát vesszük. A hatvány logaritmusánál a kitevő szorzóként előre kerül: n-szer lg 1,07 legalább lg 1,5.', show: EGY('n · lg 1,07', 'lg 1,5', '≥', ': lg 1,07   (pozitív)') },
      { say: 'Osztunk lg 1,07-tel. Ez pozitív szám, ezért a reláció marad: n legalább lg 1,5 per lg 1,07, az kb. 5,99.', show: EGY('n', `${T('lg 1,5', 'lg 1,07')} ≈ 5,99`, '≥') },
    ] },
    // 14
    { kicker: 'Időtartam', title: 'Hány év múlva? – döntés és ellenőrzés', steps: [
      { say: 'Az n egész szám, és legalább 5,99, tehát 6 év. Ellenőrizzük a két szomszédos évet! 5 év után 2 805 103, ez még kevés. 6 év után 3 001 461, ez már elég.',
        show: [sor('blue', '•', 'n ≥ 5,99   és   n egész   ⟶   n = 6'), sor('red', '5', `2 000 000 · ${H('1,07', 5)} ≈ 2 805 103 Ft   –   még kevés`), sor('green', '6', `2 000 000 · ${H('1,07', 6)} ≈ 3 001 461 Ft   –   már elég ✓`)] },
      { say: 'Tehát a 6. év végén lesz először legalább hárommillió forint.', show: valasz('A <b>6. év</b> végén.') },
      { say: 'Számológép-tipp: lg 1,5 osztva lg 1,07-tel. Ne az lg 1,5 per 1,07-et üsd be, az egészen más szám!', show: jegyzet(`${T('lg 1,5', 'lg 1,07')} ≠ lg ${T('1,5', '1,07')}   – két külön logaritmus!`) },
    ] },
    // 15
    { kicker: 'Időtartam', title: 'Csökkenésnél megfordul a reláció', steps: [
      { say: 'Vissza az autóhoz: 6,5 millió forint, évente 14 százalékkal csökken. Hány év múlva ér kevesebbet hárommilliónál?', show: sor('blue', '?', '6 500 000 Ft, évi −14%   ⟶   mikor lesz 3 000 000 Ft alatt?') },
      { say: 'Felírjuk, és osztunk 6,5 millióval: 0,86 az n-ediken kisebb, mint kb. 0,4615.', show: [EGY(`6 500 000 · ${H('0,86', 'n')}`, '3 000 000', '&lt;', ': 6 500 000'), EGY(H('0,86', 'n'), '0,4615', '&lt;', 'mindkét oldal lg-ja')] },
      { say: 'Logaritmust veszünk: n-szer lg 0,86 kisebb, mint lg 0,4615. Most lg 0,86-tal osztunk. De az lg 0,86 negatív szám! Negatív számmal osztva a reláció megfordul.', show: EGY('n · lg 0,86', 'lg 0,4615', '&lt;', ': lg 0,86 &lt; 0,  <b>a jel megfordul</b>') },
      { say: 'Így n nagyobb, mint kb. 5,13. Tehát 6 év.', show: [EGY('n', `${T('lg 0,4615', 'lg 0,86')} ≈ 5,13`, '&gt;'), sor('purple', '•', 'n &gt; 5,13   és   n egész   ⟶   <b>6 év</b> múlva')] },
      { say: 'Ellenőrzés: 5 év múlva 3 057 776 forint, ez még több hárommilliónál. 6 év múlva 2 629 687, ez már kevesebb.',
        show: ELL(`5 év: ≈ 3 057 776 Ft (még felette)      6 év: ≈ 2 629 687 Ft (már alatta) ✓`) },
      { say: 'Ha bizonytalan vagy a reláció irányában, oldd meg egyenletként, és döntsd el a két szomszédos egész évvel! Ezt a javítási útmutató is elfogadja.',
        show: kiemelt('amber', 'Biztos módszer', 'Egyenlettel: n ≈ 5,13   ⟶   próbáld ki az <b>5</b>-öt és a <b>6</b>-ot, és a kérdés dönt.') },
    ] },
    // 16
    { kicker: 'Becslés', title: 'A 72-es szabály', steps: [
      { say: 'Egy gyors becslés: évi p százalékos kamatnál a pénz kb. 72 per p év alatt duplázódik.',
        show: kiemelt('green', 'A 72-es szabály (becslés)', `duplázódási idő ≈ ${T('72', 'p')} év`) },
      { say: '6 százaléknál 72 osztva 6-tal, az 12 év. A pontos érték lg 2 per lg 1,06, kb. 11,9 év.', show: sor('blue', '6%', `${T('72', '6')} = 12 év      pontosan: ${T('lg 2', 'lg 1,06')} ≈ 11,9 év`) },
      { say: '8 százaléknál 9 év, a pontos érték 9,01 év. Meglepően jó!', show: sor('purple', '8%', `${T('72', '8')} = 9 év      pontosan: ${T('lg 2', 'lg 1,08')} ≈ 9,01 év`) },
      { say: 'És a 4.3-as videó 5 százaléka? 72 osztva 5-tel 14,4 év, a pontos 14,21. Ott a 15. év végére duplázódott: stimmel.', show: sor('green', '5%', `${T('72', '5')} = 14,4 év      pontosan: ≈ 14,21 év   ⟶   a 15. év végére ✓`) },
      { say: 'Ez jó ellenőrzésnek, de az érettségin a logaritmusos számolást kell leírni.', show: jegyzet('A 72-es szabály csak ellenőrzés: a dolgozatba a logaritmusos megoldás kell!') },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) 250 ezer forintot teszel be 3 évre évi 8 százalékra. Mennyi lesz a végén? b) Egy 180 ezer forintos telefon értéke évente 25 százalékkal csökken. Mennyit ér 2 év múlva? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'a) 250 000 Ft-ot 3 évre évi 8%-os kamatos kamatra teszel. Mennyi lesz a végén?\nb) Egy 180 000 Ft-os telefon értéke évente 25%-kal csökken. Mennyit ér 2 év múlva?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) rész: 250 ezer szorozva 1,08 a harmadikon, az 314 928 forint.', show: sor('blue', 'a', `250 000 · ${H('1,08', 3)} = <b>314 928 Ft</b>`) },
      { say: 'A b) részben a szorzó 0,75: 180 ezer szorozva 0,75 a négyzeten, az 101 250 forint.', show: sor('purple', 'b', `180 000 · ${H('0,75', 2)} = <b>101 250 Ft</b>`) },
      { say: 'Ha a b) részre 90 ezer jött ki, akkor kétszer 25, vagyis 50 százalékot vontál le. A százalékok szorzódnak!', show: jegyzet('90 000 Ft? Két év alatt nem 50%-ot veszít: 0,75 · 0,75 = 0,5625.') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit tanultunk?', steps: [
      { say: 'Foglaljuk össze! A képlet: T n egyenlő T nulla szorozva q az n-ediken. Növekedésnél q egy plusz p per 100, csökkenésnél egy mínusz p per 100.', show: sor('blue', '1', `T<sub>n</sub> = T<sub>0</sub> · ${H('q', 'n')}      q = 1 ± ${T('p', '100')}`) },
      { say: 'Felezési időnél 0,5, duplázódásnál 2 az alap, a kitevő az eltelt idő osztva a felezési idővel.', show: sor('purple', '2', `N(t) = N<sub>0</sub> · ${H('0,5', 't / T')}`) },
      { say: 'Visszaszámolásnál a kezdőértékhez osztunk, a szorzóhoz gyököt vonunk.', show: sor('green', '3', `T<sub>0</sub> = ${T('T<sub>n</sub>', H('q', 'n'))}      q = <sup>n</sup>√(T<sub>n</sub> : T<sub>0</sub>)`) },
      { say: 'Az időhöz logaritmus kell. Csökkenésnél a reláció megfordul, és mindig a kérdés dönti el, hogyan kerekítesz.', show: sor('red', '4', `n = ${T('lg(T<sub>n</sub> : T<sub>0</sub>)', 'lg q')}      csökkenésnél a reláció megfordul!`) },
      { say: 'A következő videóban igazi érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jön a feladatmegoldó videó: igazi érettségi feladatok! 💪') },
    ] },
  ],
};
