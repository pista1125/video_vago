// Érettségi · 7. Arány, százalék, pénzügyek · 7.4 Megtakarítás, hitel, törlesztés · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/07-arany-szazalek-penzugy/04-hitel-megtakaritas (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták, egy rövid „Most te jössz!”; a feladatok a párjában: ../feladatmegoldas.
// Az egyszeri összeg kamatozása (Tₙ = T₀ · qⁿ) a 7.3 videóé, a logaritmus a 4.3-é: itt csak használjuk.
// A mértani sorozat összegképletét itt röviden bevezetjük, a 9.3 videó részletesen tanítja.
// Ábra: ../abrak74.js (sávos idővonal: soronként egy befizetés, a képlet tagjai a sorok színével).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, fej, tabla, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const P = require('../abrak74');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const S = P.szines;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const O5 = '0.6fr 1.1fr 1fr 1fr 1.1fr';

// 3 éven át minden év elején 100 000 Ft, évi 10%
const HAROM = P.befizetesek({ n: 3, x: '100 000', q: '1,1', eleje: true, ertek: ['133 100', '121 000', '110 000'], sz: 1500 });
// 5 éven át minden év végén 120 000 Ft, évi 6%
const VEGE = P.befizetesek({ n: 5, x: '120 000', q: '1,06', eleje: false, ertek: ['151 497', '142 922', '134 832', '127 200', '120 000'],
  cimkek: ['kezdet', '1. év vége', '2. év vége', '3. év vége', '4. év vége', '5. év vége'], rowH: 58, sz: 1500 });
// annuitásos hitel: 2 000 000 Ft, 3 év, évi 10%, év végi egyenlő részletek
const HITEL = P.befizetesek({ n: 3, x: 'T', q: '1,1', eleje: false, hitel: { H: '2 000 000', ertek: '2 662 000' },
  cimkek: ['felvétel', '1. év vége', '2. év vége', '3. év vége'], rowH: 62, sz: 1400 });

module.exports = {
  id: 'erettsegi_7_4_hitel_megtakaritas',
  course: 'Érettségi · 7. Arány, százalék, pénzügyek',
  lesson: 'Megtakarítás, hitel, törlesztés',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a megtakarításról és a hitelekről lesz szó.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Ha 40 éven át minden év elején félreteszel 100 ezer forintot évi 5 százalékos kamatra, mennyi pénzed lesz a végén? Tippelj!',
      show: [{ t: 'iras', text: '40 év × 100 000 Ft', at: 0.2 }, { t: 'iras', text: 'évi 5% kamat', at: 0.45 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'Befizetni csak 4 milliót fizetsz be. Hogy mennyi lesz belőle, kiderül a videóban.',
      show: [{ t: 'emoji', e: '🐷', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'A témák: mértani sorozat a pénzügyekben, év eleji és év végi befizetés, mennyi marad egy hitelből, és két ajánlat összehasonlítása.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mértani sorozat a pénzügyekben', szo: 'mértani' },
        { html: 'Év eleji és év végi befizetés', szo: 'befizetés' },
        { html: 'Hiteltörlesztés', szo: 'hitelből' },
        { html: 'Két ajánlat összehasonlítása', szo: 'ajánlat' }] } },
    { say: 'Számológépet, füzetet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['🧮', '📓'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 7. Arány, százalék, pénzügyek · 7.4', title: 'Megtakarítás, hitel, törlesztés', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A 2024-es vizsgaleírás óta a rendszeres megtakarítás és a hiteltörlesztés középszinten is kötelező.',
        show: kiemelt('blue', 'Új a 2024-es követelményben', 'Rendszeres megtakarítás (gyűjtőjáradék), hiteltörlesztés, ajánlatok összehasonlítása – <b>középszinten is</b>.') },
      { say: 'Általában a második rész egyik hosszabb szöveges feladatában jön, több kérdéssel.', show: sor('purple', '1', 'II. rész: szöveges pénzügyi feladat, több részkérdéssel') },
      { say: 'Az eszköz mindig ugyanaz: a mértani sorozat összegképlete. Ezt ma röviden megismered, a 9.3-as videó majd részletesen is megtanítja.', show: sor('blue', '2', 'az eszköz: a <b>mértani sorozat összegképlete</b>') },
      { say: 'Számológép kell hozzá, és sok pont a kerekítésen múlik.', show: sor('amber', '3', 'számológép · kerekítés: „forintra”, „ezer forintra”') },
      { say: 'A legtöbb pontot az veszíti el, aki elszámolja, hogy egy befizetés hány évig kamatozik. Ezért ma mindent idővonalon nézünk meg.', show: jegyzet('A leggyakoribb hiba: rosszul számolod, hány évig kamatozik egy befizetés. ⟶ Idővonal!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Egyszeri vagy rendszeres befizetés?', steps: [
      { say: 'A 7.3-as videóban egyetlen összeg kamatozott: ha egyszer beteszel valamennyit, és nem nyúlsz hozzá, akkor a végén T nulla szorozva q az n-ediken lesz.',
        show: sor('blue', '1', `egyszeri befizetés:   T<sub>n</sub> = T<sub>0</sub> · ${H('q', 'n')}      (7.3)`) },
      { say: 'Emlékszel: q a kamattényező. 10 százalékos kamatnál 1,1, 5 százaléknál 1,05.', show: sor('blue', '', `q = 1 + ${T('p', '100')}:      10% ⟶ q = 1,1;      5% ⟶ q = 1,05`) },
      { say: 'De mi van, ha minden évben újra befizetsz? Például 3 éven át minden év elején 100 ezer forintot, évi 10 százalékos kamatra.',
        show: sor('purple', '2', 'rendszeres befizetés:   3 éven át minden év elején 100 000 Ft, évi 10%') },
      { say: 'Ilyenkor nem elég egy hatvány, mert a befizetések nem ugyanannyi ideig kamatoznak. Az elsőnek három éve van, az utolsónak csak egy.',
        show: kiemelt('amber', 'A kulcs', 'A befizetések <b>nem ugyanannyi ideig</b> kamatoznak. Mindegyiket külön kell felkamatoztatni, és a végén összeadni.') },
      { say: 'Ezt a legjobban egy idővonalon látod. Nézzük meg!', show: eredmeny('Rajzolj idővonalat! ✏️') },
    ] },
    // 4
    { kicker: 'Idővonal', title: 'Minden befizetés másképp kamatozik', steps: [
      { say: 'Ez az idővonal: az osztások az évek eleje, a jobb szélén a 3. év vége. Ott nézzük meg, mennyi pénzünk van.',
        show: telj(A.abra('g', HAROM, 'idővonal: 3 év, minden év elején 100 000 Ft befizetés, évi 10% kamat')) },
      { say: 'Az első befizetés az 1. év elején megy be, és három teljes évig kamatozik. A végén 100 ezer szorozva 1,1 a harmadikon, az 133 100 forint.', show: cs('g', { mutat: ['cel', 'r1'] }) },
      { say: 'A második a 2. év elején jön, ez már csak két évig kamatozik: 121 ezer forint.', show: cs('g', { mutat: ['r2'] }) },
      { say: 'A harmadik a 3. év elején, ez egy évig kamatozik: 110 ezer forint.', show: cs('g', { mutat: ['r3'] }) },
      { say: 'A 3. év végén ezek összege van a számlán: 364 100 forint. Befizettünk 300 ezret, a kamat tehát 64 100 forint.',
        show: sor('green', '=', `${S(3, '110 000')} + ${S(2, '121 000')} + ${S(1, '133 100')} = <b>364 100</b> Ft      (kamat: 64 100 Ft)`) },
      { say: 'Most fordítsd meg a sorrendet! 110 ezer, 121 ezer, 133 100: mindegyik az előző 1,1-szerese. Ez egy mértani sorozat, a hányadosa 1,1.',
        show: sor('purple', '💡', `${S(3, '110 000')}  ⟶ ×1,1 ⟶  ${S(2, '121 000')}  ⟶ ×1,1 ⟶  ${S(1, '133 100')}:   <b>mértani sorozat</b>, q = 1,1`) },
    ] },
    // 5
    { kicker: 'Eszköz', title: 'A mértani sorozat összegképlete', steps: [
      { say: 'A mértani sorozatban minden tag az előző q-szorosa. Az első tag a egy, utána a egy szorozva q, a egy szorozva q négyzet, és így tovább.',
        show: sor('blue', '1', `a<sub>1</sub>,   a<sub>1</sub>q,   a<sub>1</sub>${H('q', 2)},   …,   a<sub>1</sub>${H('q', 'n−1')}      (minden tag az előző q-szorosa)`) },
      { say: 'Az első n tag összegére van egy képlet: a egy, szorozva q az n-ediken mínusz 1, osztva q mínusz 1-gyel. A levezetését a 9.3-as videóban látod.',
        show: telj(kiemelt('blue', 'A mértani sorozat első n tagjának összege (q ≠ 1)', `S<sub>n</sub> = a<sub>1</sub> + a<sub>1</sub>q + … + a<sub>1</sub>${H('q', 'n−1')} = a<sub>1</sub> · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`)) },
      { say: 'Pénzügyi feladatban a q mínusz 1 a nevezőben egyszerűen a kamatláb tizedes törtként. 10 százaléknál 0,1, 5 százaléknál 0,05.',
        show: sor('purple', '2', 'a nevező:   q − 1 = a kamatláb tizedes törtként   (10% ⟶ 0,1;   5% ⟶ 0,05)') },
      { say: 'Próbáljuk ki az előző diára! Az első tag 110 ezer, a hányados 1,1, és 3 tag van.', show: sor('blue', '3', `a<sub>1</sub> = 110 000,   q = 1,1,   n = 3`) },
      { say: '1,1 a harmadikon 1,331, mínusz 1 az 0,331. Osztva 0,1-del 3,31. Szorozva 110 ezerrel: 364 100. Ugyanaz, mint az összeadással!',
        show: ELL(`S<sub>3</sub> = 110 000 · ${T(`${H('1,1', 3)} − 1`, '0,1')} = 110 000 · 3,31 = 364 100 ✓`) },
    ] },
    // 6
    { kicker: 'Megtakarítás', title: 'Év eleji befizetés: a képlet', steps: [
      { say: 'Most általánosan! n éven át minden év elején x forintot fizetsz be, a kamattényező q. Mennyi lesz az n-edik év végén?',
        show: sor('blue', '❓', 'n éven át minden év <b>elején</b> x Ft, kamattényező q   ⟶   mennyi az n. év <b>végén</b>?') },
      { say: 'Az utolsó befizetés még egy évig kamatozik: x szorozva q. Az utolsó előtti kettőt: x szorozva q négyzet. Az első n évig: x szorozva q az n-ediken.',
        show: sor('purple', '1', `utolsó: x · q   …   első: x · ${H('q', 'n')}      ⟶   a<sub>1</sub> = x · q,   hányados q,   n tag`) },
      { say: 'Az első tag tehát x-szer q. Beírjuk az összegképletbe, és megkapjuk az év eleji befizetés képletét.',
        show: telj(kiemelt('blue', 'Év eleji befizetés (gyűjtőjáradék)', `S = <span style="color:${P.SZINEK[0]}">x</span> · <span style="color:${P.SZINEK[3]}">q</span> · <span style="color:${P.SZINEK[1]}">${T(`${H('q', 'n')} − 1`, 'q − 1')}</span>`)) },
      { say: 'Nézd meg a három részét! A kék x a befizetés. A sárga q azért van ott, mert az utolsó befizetés is kamatozik még egy évet. A lila tört a mértani sorozat összegéből jön.',
        show: sor('amber', '2', `<span style="color:${P.SZINEK[0]}">x</span>: befizetés      <span style="color:${P.SZINEK[3]}">q</span>: az utolsó is kamatozik 1 évet      <span style="color:${P.SZINEK[1]}">tört</span>: a mértani sorozat összege`) },
      { say: 'És a kamat? A végösszegből vond ki, amit befizettél: S mínusz n-szer x.', show: sor('green', '3', 'befizetett összeg: n · x        kamat: S − n · x') },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! 40 éven át minden év elején 100 ezer forint, évi 5 százalékos kamatra. Mennyi lesz a 40. év végén?',
        show: sor('blue', '❓', '40 éven át minden év elején 100 000 Ft, évi 5%   ⟶   a 40. év végén?') },
      { say: 'Év eleji befizetés: x egyenlő 100 ezer, q egyenlő 1,05, n egyenlő 40. Behelyettesítünk a képletbe.', show: lev('S', `100 000 · 1,05 · ${T(`${H('1,05', 40)} − 1`, '0,05')}`) },
      { say: 'A számológépen: 1,05 a negyvenediken körülbelül 7,04. Ebből 1-et kivonsz, osztod 0,05-dal, szorzod 105 ezerrel.',
        show: [lev('S', `105 000 · ${T('7,04 − 1', '0,05')}`, null, { jel: '≈' }), lev('S', '12 683 976', 'Ft', { jel: '≈' })] },
      { say: 'Közel 12,7 millió forint! Befizetni csak 4 milliót fizettél be. Több mint 8,6 millió forint a kamat: a kamat kétszer annyi, mint a befizetés.',
        show: valasz('≈ <b>12 683 976 Ft</b>      befizetés: 4 000 000 Ft,   kamat: ≈ 8 683 976 Ft') },
      { say: 'Ez a kamatos kamat ereje hosszú távon. Ezért érdemes korán elkezdeni a megtakarítást.', show: jegyzet('Hosszú távon a kamat a befizetés többszöröse is lehet: kezdd korán! 🐷') },
    ] },
    // 8
    { kicker: 'Megtakarítás', title: 'Év végi befizetés', steps: [
      { say: 'Mi változik, ha minden év végén fizetsz be? Nézzük: 5 éven át minden év végén 120 ezer forint, évi 6 százalékos kamatra.',
        show: telj(A.abra('v', VEGE, 'idővonal: 5 év, minden év végén 120 000 Ft befizetés, évi 6% kamat')) },
      { say: 'Az első befizetés az 1. év végén megy be, így csak négy évig kamatozik.', show: cs('v', { mutat: ['cel', 'r1'] }) },
      { say: 'A többi rendre három, kettő, egy évig. Az utolsó pedig az 5. év végén érkezik, egy napot sem kamatozik.', show: cs('v', { mutat: ['r2', 'r3', 'r4', 'r5'] }) },
      { say: 'Itt az első tag maga az x, nincs extra q szorzó. Ez az év végi befizetés képlete.',
        show: kiemelt('purple', 'Év végi befizetés', `S = x · ${T(`${H('q', 'n')} − 1`, 'q − 1')}      (az utolsó befizetés 0 évig kamatozik)`) },
      { say: 'A mi példánkban 120 ezer szorozva 1,06 az ötödiken mínusz 1, osztva 0,06-dal. Ez 676 451 forint.',
        show: sor('purple', '1', `S = 120 000 · ${T(`${H('1,06', 5)} − 1`, '0,06')} ≈ <b>676 451</b> Ft`) },
      { say: 'Ha ugyanezt év elején fizetnéd be, minden befizetés egy évvel tovább kamatozna, vagyis minden tag 1,06-szoros lenne. Az év eleji összeg az év végi q-szorosa: 717 038 forint.',
        show: eredmeny(`S<sub>eleje</sub> = q · S<sub>vége</sub>:      676 451 · 1,06 ≈ 717 038 Ft`) },
    ] },
    // 9
    { kicker: 'Felismerés', title: 'Melyik képlet kell? Olvasd el figyelmesen!', steps: [
      { say: 'A szövegből kell kiolvasnod, melyik képlet kell. Ha minden év elején, január elsején fizetnek be, és az utolsó év végén kérdeznek, akkor van extra q.',
        show: sor('blue', '1', '„minden év <b>elején</b> / január 1-jén” + a kérdés az utolsó év <b>végén</b>   ⟶   S = x · q · …') },
      { say: 'Ha minden év végén fizetnek be, és rögtön az utolsó befizetés után kérdeznek, nincs extra q.', show: sor('purple', '2', '„minden év <b>végén</b> / december 31-én”, az utolsó befizetés után   ⟶   S = x · …') },
      { say: 'Csapda: minden év elején fizet be, de azt kérdezik, mennyi van a 10. év elején, közvetlenül a 10. befizetés után. Az utolsó befizetés ekkor még nem kamatozott! Ez az év végi képlet, n egyenlő 10-zel.',
        show: sor('red', '3', '„a 10. év elején, közvetlenül a 10. befizetés után”   ⟶   az utolsó még nem kamatozott: <b>nincs</b> extra q') },
      { say: 'Ha bizonytalan vagy, rajzold fel az idővonalat, és írd az első meg az utolsó befizetés mellé, hány évig kamatozik.', show: kiemelt('amber', 'Biztos módszer', 'Idővonal: az első és az utolsó befizetés mellé írd oda, <b>hány évig kamatozik</b>.') },
      { say: 'És a kerekítés: közben ne kerekíts, a hatványt a számológép memóriájában tartsd! Csak a végeredményt kerekítsd úgy, ahogy a feladat kéri.',
        show: jegyzet('Közben ne kerekíts! Csak a végeredményt, úgy, ahogy a feladat kéri (forintra, ezer forintra).') },
    ] },
    // 10
    { kicker: 'Visszafelé', title: 'Mennyit kell befizetnem?', steps: [
      { say: 'Gyakran visszafelé kérdeznek: mennyit kell évente félretenni, hogy összegyűljön egy adott összeg? Például 5 év múlva 2 millió forint kell, minden év elején fizetsz be, évi 5 százalékra.',
        show: sor('blue', '❓', '5 év múlva 2 000 000 Ft kell;   minden év elején x Ft,   évi 5%   ⟶   x = ?') },
      { say: 'Felírjuk a képletet, és az ismeretlen most az x: x szorozva 1,05, szorozva a törttel egyenlő 2 millió.', show: lev(`x · 1,05 · ${T(`${H('1,05', 5)} − 1`, '0,05')}`, '2 000 000', 'a szorzó kiszámítása') },
      { say: 'A bal oldalon x-en kívül minden szám. 1,05-ször a tört körülbelül 5,8019. Mindkét oldalt elosztjuk ezzel: x kb. 344 713,9.', show: [lev('x · 5,8019…', '2 000 000', ': 5,8019…'), lev('x', '344 713,9', null, { jel: '≈' })] },
      { say: 'Kerekítés! Ha 344 713 forintot fizetsz be, egy hajszállal kevesebb gyűlik össze. Ezért itt felfelé kerekítünk: 344 714 forint.',
        show: valasz('évente legalább <b>344 714 Ft</b>   (felfelé kerekítve!)') },
      { say: 'Ellenőrzés: 344 714 forinttal a képlet 2 millió forintot és még néhány tized forintot ad. Rendben.', show: ELL(`344 714 · 1,05 · ${T(`${H('1,05', 5)} − 1`, '0,05')} ≈ 2 000 000,6 Ft ≥ 2 000 000 ✓`) },
      { say: 'A szabály: ha egy célt el kell érni, a befizetést felfelé kerekítjük, akkor is, ha a tizedes kisebb, mint öt.', show: jegyzet('Célösszegnél a befizetést <b>felfelé</b> kerekítsd: a kevesebb nem elég!') },
    ] },
    // 11
    { kicker: 'Visszafelé', title: 'Hány év kell? – logaritmussal', steps: [
      { say: 'A másik visszafelé kérdés: hány évig kell gyűjteni? Minden év elején 300 ezer forint, évi 6 százalék. Legalább hány év alatt gyűlik össze 3 millió?',
        show: sor('blue', '❓', 'minden év elején 300 000 Ft, évi 6%   ⟶   legalább hány év alatt lesz 3 000 000 Ft?') },
      { say: 'Most az n az ismeretlen, a kitevőben. Felírjuk az egyenletet, és először a hatványt fejezzük ki. Osztunk 300 ezerszer 1,06-tal, vagyis 318 ezerrel.',
        show: [lev(`300 000 · 1,06 · ${T(`${H('1,06', 'n')} − 1`, '0,06')}`, '3 000 000', ': 318 000'), lev(T(`${H('1,06', 'n')} − 1`, '0,06'), T('3 000 000', '318 000'), '· 0,06')] },
      { say: 'Szorzunk 0,06-dal: 1,06 az n-ediken mínusz 1 körülbelül 0,566. Hozzáadunk 1-et: 1,06 az n-ediken körülbelül 1,566.',
        show: [lev(`${H('1,06', 'n')} − 1`, '0,566', '+ 1', { jel: '≈' }), lev(H('1,06', 'n'), '1,566', 'mindkét oldal lg-ja', { jel: '≈' })] },
      { say: 'Mindkét oldal logaritmusát vesszük, a kitevő előre kerül. Ezt a 4.3-as videóban tanultad. Osztunk lg 1,06-tal: n körülbelül 7,7.',
        show: [lev('n · lg 1,06', 'lg 1,566', ': lg 1,06', { jel: '≈' }), lev('n', `${T('lg 1,566', 'lg 1,06')} ≈ 7,70`, null, { jel: '≈' })] },
      { say: 'De csak egész években fizetünk be! 7 év után még nincs meg, ezért 8 év kell. Itt is felfelé kerekítünk.',
        show: valasz('legalább <b>8 év</b>   (7,70 ⟶ felfelé!)') },
      { say: 'Ellenőrzés a két szomszédos évvel: 7 év után 2 669 240 forint, ez kevés. 8 év után 3 147 395 forint, ez már elég.',
        show: ELL('n = 7 ⟶ 2 669 240 Ft < 3 000 000 ✗      n = 8 ⟶ 3 147 395 Ft ≥ 3 000 000 ✓') },
    ] },
    // 12
    { kicker: 'Hitel', title: 'Mennyi marad a hitelből?', steps: [
      { say: 'Most a hitel. Felveszel 1 millió forintot évi 8 százalékos kamatra, és minden év végén 300 ezer forintot fizetsz vissza. Mennyi marad?',
        show: sor('blue', '❓', 'hitel: 1 000 000 Ft,   évi 8%,   minden év végén 300 000 Ft törlesztés') },
      { say: 'Minden évben két lépés: a tartozás 1,08-szorosára nő, aztán levonod a törlesztést.', show: sor('purple', '🔁', 'minden év végén:   új tartozás = régi tartozás · 1,08 − 300 000') },
      { say: 'Az első évben: egymillió kamata 80 ezer, a tartozás 1 080 000. Levonom a 300 ezret: 780 ezer marad.',
        show: [fej(['év', 'eleje', 'kamat (8%)', 'törlesztés', 'vége'], O5), tabla(['1.', '1 000 000', '80 000', '300 000', '780 000'], O5)] },
      { say: 'A második évben már csak 780 ezer kamatozik: a kamat 62 400, a végén 542 400 marad.', show: tabla(['2.', '780 000', '62 400', '300 000', '542 400'], O5) },
      { say: 'A harmadik évben 43 392 a kamat, a végén 285 792 forint marad.', show: tabla(['3.', '542 400', '43 392', '300 000', '285 792'], O5) },
      { say: 'A negyedik évben a 285 792 forint 1,08-szorosát kell kifizetni, ez 308 655 forint. Ez az utolsó, kisebb részlet, és a hitel elfogyott.',
        show: tabla(['4.', '285 792', '22 863', '<b>308 655</b>', '0'], O5) },
      { say: 'Figyeld meg: a kamat évről évre csökken, mert egyre kisebb a tartozás. A törlesztés egyre nagyobb része a tőkét fogyasztja.', show: jegyzet('A kamat mindig az <b>aktuális</b> tartozás után jár, ezért évről évre csökken.') },
    ] },
    // 13
    { kicker: 'Hitel', title: 'Egyenlő részletek: az egyensúly', steps: [
      { say: 'A bankok általában egyenlő részleteket kérnek. Mekkora legyen a részlet? Felveszel 2 millió forintot 3 évre, évi 10 százalékra, minden év végén T forintot fizetsz.',
        show: telj(A.abra('h', HITEL, 'a 2 000 000 Ft-os hitel és a három T törlesztőrészlet felkamatozva a 3. év végére')) },
      { say: 'Képzeld el, hogy a bank a 3. év végén mindent felkamatoztat. A 2 millió forint három év alatt 2 662 000 forintra nőne.', show: cs('h', { mutat: ['cel', 'h'] }) },
      { say: 'A te részleteid is kamatoznak: az első két évig, a második egy évig, az utolsó semennyit. Ez éppen egy év végi befizetés!', show: cs('h', { mutat: ['r1', 'r2', 'r3'] }) },
      { say: 'A hitel akkor fogy el, ha a két oldal egyenlő. Ez az egyensúly egyenlete.',
        show: telj(kiemelt('red', 'Egyenlő részletek (annuitás): a két oldal egyenlő', `H · ${H('q', 'n')} = T · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`)) },
    ] },
    // 14
    { kicker: 'Hitel', title: 'Egyenlő részletek: a számolás', steps: [
      { say: 'Számoljuk ki a részletet! Az egyensúly egyenlete: T szorozva a törttel egyenlő 2 millió szorozva 1,1 a harmadikon. A tört értéke 3,31, a jobb oldal 2 662 000.',
        show: [lev(`T · ${T(`${H('1,1', 3)} − 1`, '0,1')}`, `2 000 000 · ${H('1,1', 3)}`, 'kiszámítás'), lev('T · 3,31', '2 662 000', ': 3,31')] },
      { say: 'Mindkét oldalt elosztjuk 3,31-gyel: T körülbelül 804 230 forint évente.', show: lev('T', '<b>804 230</b>', 'Ft', { jel: '≈' }) },
      { say: 'Összesen háromszor 804 230, vagyis 2 412 690 forintot fizetsz vissza. Ebből 412 690 forint a kamat.',
        show: valasz('T ≈ <b>804 230 Ft</b>/év      összesen 2 412 690 Ft,   kamat: 412 690 Ft') },
      { say: 'Általánosan is így fejezzük ki a T-t: mindkét oldalt elosztjuk a törttel, vagyis a reciprokával szorzunk. H szorozva q az n-ediken, szorozva q mínusz 1 per q az n-ediken mínusz 1, egyenlő T. Ez a törlesztőrészlet képlete.',
        show: [lev(`H · ${H('q', 'n')}`, `T · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`, `· ${T('q − 1', `${H('q', 'n')} − 1`)}`), lev(`H · ${H('q', 'n')} · ${T('q − 1', `${H('q', 'n')} − 1`)}`, '<b>T</b>')] },
      { say: 'Ellenőrzés a tartozással: 2 millió szorozva 1,1 mínusz T az 1 395 770. Ugyanígy tovább: 731 117, és a harmadik év végén nulla, a kerekítés miatt néhány forint eltéréssel.',
        show: ELL('2 000 000 ⟶ 1 395 770 ⟶ 731 117 ⟶ ≈ 0 ✓') },
    ] },
    // 15
    { kicker: 'Döntés', title: 'Két hitelajánlat: a futamidő hatása', steps: [
      { say: '1,5 millió forintot kell felvenned. Az A bank 3 évre ad hitelt, évi 9 százalékra. A B bank 5 évre, évi 7 százalékra. Melyik a jobb?',
        show: sor('blue', '❓', '1 500 000 Ft hitel:      A: 3 év, évi 9%      B: 5 év, évi 7%      (év végi egyenlő részletek)') },
      { say: 'Mindkettőre kiszámoljuk a részletet a képlettel. Az A banknál évente 592 582 forint, három év alatt összesen 1 777 746.', show: [lev('T<sub>A</sub>', `1 500 000 · ${H('1,09', 3)} · ${T('0,09', `${H('1,09', 3)} − 1`)}`), lev('T<sub>A</sub>', '592 582', 'összesen: 3 · 592 582 = 1 777 746 Ft', { jel: '≈' })] },
      { say: 'A B banknál a részlet csak 365 836 forint, de öt évig fizeted: összesen 1 829 180 forint.', show: [lev('T<sub>B</sub>', `1 500 000 · ${H('1,07', 5)} · ${T('0,07', `${H('1,07', 5)} − 1`)}`, null, { uj: true }), lev('T<sub>B</sub>', '365 836', 'összesen: 5 · 365 836 = 1 829 180 Ft', { jel: '≈' })] },
      { say: 'Hiába kisebb a B kamata, összesen mégis több mint 50 ezer forinttal többet fizetsz vissza, mert két évvel tovább tart.',
        show: valasz('összesen az <b>A</b> olcsóbb (≈ 51 434 Ft-tal),   de a <b>B</b> éves részlete kisebb') },
      { say: 'Hosszabb futamidő: kisebb részlet, de több kamat. Hogy melyiket választod, az attól is függ, mekkora részletet tudsz kifizetni.',
        show: kiemelt('amber', 'A futamidő hatása', 'hosszabb futamidő ⟶ <b>kisebb részlet</b>, de <b>több kamat</b> összesen;      magasabb kamat ⟶ minden drágább') },
    ] },
    // 16
    { kicker: 'Döntés', title: 'Kockázatok', steps: [
      { say: 'Az érettségin szövegesen is értékelni kell egy döntést. Az alapszabály: a nagyobb várható hozam szinte mindig nagyobb kockázattal jár.',
        show: kiemelt('blue', 'Hozam és kockázat', 'Nagyobb várható hozam ⟶ <b>nagyobb kockázat</b>. Biztos és kiugróan magas hozam nincs.') },
      { say: 'A bankbetét és az állampapír biztonságos, de a hozama kisebb. A részvény hozama hosszú távon nagyobb lehet, de az árfolyama ingadozik, akár veszíthetsz is.',
        show: sor('green', '1', 'bankbetét, állampapír: kis kockázat, kisebb hozam      részvény: nagyobb hozam, nagy ingadozás') },
      { say: 'Devizahitelnél, ha a forint gyengül, forintban nő a részlet és a tartozás is. Ez az árfolyamkockázat.', show: sor('red', '2', 'devizahitel: gyengül a forint ⟶ forintban nő a részlet és a tartozás   (árfolyamkockázat)') },
      { say: 'Változó kamatozású hitelnél a kamat emelkedhet, és vele a részlet is. A megtakarításnál pedig az infláció a veszély.', show: sor('amber', '3', 'változó kamat ⟶ nőhet a részlet      infláció ⟶ kevesebbet ér a megtakarítás') },
      { say: 'Ha a kamat 8 százalék, az infláció 5 százalék, akkor a pénzed vásárlóereje 1,08 osztva 1,05-tel, vagyis körülbelül 2,86 százalékkal nő. Nem pontosan 3 százalékkal!',
        show: sor('purple', '4', `reálhozam:   ${T('1,08', '1,05')} − 1 ≈ 0,0286 = <b>2,86%</b>      (nem pontosan 8 − 5 = 3%)`) },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! 6 éven át minden év végén 250 ezer forintot fizetsz be évi 5 százalékra. Mennyi lesz a 6. befizetés után? És mennyi lenne, ha minden év elején fizetnél be? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: '6 éven át minden év <b>végén</b> 250 000 Ft, évi 5% kamat.\na) Mennyi pénz van a számlán közvetlenül a 6. befizetés után?\nb) Mennyi lenne a 6. év végén, ha minden év <b>elején</b> fizetnél be? (Forintra kerekítve.)' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) rész év végi befizetés: 250 ezer szorozva 1,05 a hatodikon mínusz 1, osztva 0,05-dal. Ez 1 700 478 forint.',
        show: sor('blue', 'a', `S = 250 000 · ${T(`${H('1,05', 6)} − 1`, '0,05')} ≈ <b>1 700 478</b> Ft`) },
      { say: 'A b) részben minden befizetés egy évvel tovább kamatozik, ezért szorzunk 1,05-tel: 1 785 502 forint.', show: sor('purple', 'b', 'S = 1,05 · 1 700 478,2… ≈ <b>1 785 502</b> Ft') },
      { say: 'Ha a két eredményt felcserélted, nézd meg újra az idővonalat: év elején fizetve az utolsó befizetés is kamatozik egy évet.', show: jegyzet('Év eleji befizetés: az utolsó is kamatozik egy évet ⟶ extra q szorzó.') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Rendszeres befizetésnél a befizetések különböző ideig kamatoznak, és a végértékeik mértani sorozatot alkotnak.', show: sor('blue', '1', `mértani sorozat összege:   S<sub>n</sub> = a<sub>1</sub> · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`) },
      { say: 'Év eleji befizetésnél van egy extra q szorzó, év végi befizetésnél nincs.', show: sor('purple', '2', `év eleje:   S = x · q · ${T(`${H('q', 'n')} − 1`, 'q − 1')}        év vége:   S = x · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`) },
      { say: 'Hitelnél minden évben: a tartozás szorozva q, mínusz a részlet. Egyenlő részleteknél a felkamatozott hitel egyenlő a felkamatozott részletek összegével.',
        show: sor('red', '3', `hitel:   új tartozás = régi · q − T        egyenlő részletek:   H · ${H('q', 'n')} = T · ${T(`${H('q', 'n')} − 1`, 'q − 1')}`) },
      { say: 'Kerekítés: közben ne kerekíts. Célösszegnél a befizetést és az évek számát felfelé kerekítjük.', show: sor('amber', '4', 'közben ne kerekíts;   befizetés és évek száma célösszegnél: <b>felfelé</b>') },
      { say: 'És mindig rajzolj idővonalat! A következő videóban feladatokon gyakorolunk, lesz egy igazi érettségi feladat is. Ügyes voltál, szia!', show: eredmeny('Idővonal + mértani sorozat = pénzügyi feladat megoldva! 💪') },
    ] },
  ],
};
