// Érettségi · 7. Arány, százalék, pénzügyek · 7.4 Megtakarítás, hitel, törlesztés · FELADATMEGOLDÁS (középszint)
// Egy hivatalos (OH) érettségi feladat (2022. október 15. a), 9 pont; a szöveg a feladatlapról, a pontozás a javítási-értékelési útmutatóból),
// hét saját, érettségi szintű gyakorló feladat (pont nélkül) és a házi kihívás (gyakorló). A feladattérkép a rendszeres befizetés
// és a törlesztés hivatalos feladatait a mértani sorozathoz sorolja; 2020–2026 között csak a 2022. okt. 15. a) pénzügyi szövegű:
// a 9.3 (mértani sorozat) erre visszautal. A tananyag példáit nem ismétli. Párja: ../tananyag. Ábra: ../abrak74.js.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, fej, tabla, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const P = require('../abrak74');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const O5 = '0.6fr 1.1fr 1fr 1fr 1.1fr';
const TORT = (n) => T(`${H('q', n)} − 1`, 'q − 1');
// egyenlőtlenség egy sora: bal oldal, jobb oldal, reláció, művelet
const EGY = (b, j, jel, muv, o) => lev(b, j, muv, { jel, ...o });

// születéstől a 17. születésnapig 18 befizetés (az ábrán csak az első kettő és az utolsó kettő, a közepe kipontozva)
const SZUL = P.befizetesek({ n: 4, x: '50 000', q: '1,05', eleje: true, kit: [18, 17, 2, 1],
  cimkek: ['születés', '1. szülinap', '…', '17. szülinap', '18. szülinap'], rowH: 58, sz: 1400 });

module.exports = {
  id: 'erettsegi_7_4_hitel_megtakaritas_feladatmegoldas',
  course: 'Érettségi · 7. Arány, százalék, pénzügyek',
  lesson: 'Megtakarítás, hitel, törlesztés – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most nyolc pénzügyi feladaton gyakorolunk, köztük egy igazi érettségi feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Melyik a jobb: 10 éven át minden év elején 100 ezer forintot befizetni, vagy most egyszerre 1 milliót lekötni 10 évre? A kamat mindkettőnél évi 5 százalék.',
      show: [{ t: 'iras', text: '10 × 100 000 Ft', at: 0.2 }, { t: 'iras', text: 'vagy most 1 000 000 Ft?', at: 0.45 }, { t: 'jel', text: '?', at: 0.8 }] },
    { say: 'A második feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz megtakarítás, visszafelé számolás, hiteltörlesztés és két ajánlat összehasonlítása.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Megtakarítás', szo: 'megtakarítás' }, { html: 'Visszafelé számolás', szo: 'visszafelé' },
        { html: 'Hiteltörlesztés', szo: 'hiteltörlesztés' }, { html: 'Ajánlatok összehasonlítása', szo: 'ajánlat' }] } },
    { say: 'Számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 7. Arány, százalék, pénzügyek · 7.4', title: 'Megtakarítás, hitel, törlesztés – feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Év eleji megtakarítás', steps: [
      KARTYA('Lili 5 éven át minden év elején 60 ezer forintot tesz egy évi 4 százalékos kamatos kamatot fizető számlára. Mennyi pénze lesz az 5. év végén, és ebből mennyi a kamat?', 1, 1, GY, null,
        'Lili 5 éven át minden év elején 60 000 Ft-ot tesz egy évi 4%-os kamatos kamatot fizető számlára.\nMennyi pénze lesz az 5. év végén, és ebből mennyi a kamat? (Forintra kerekítve.)'),
      { say: 'Minden év elején fizet be, és az 5. év végén kérdezik: ez az év eleji képlet, az extra q szorzóval. x egyenlő 60 ezer, q egyenlő 1,04, n egyenlő 5.',
        show: sor('blue', '1', `év eleje:   S = x · q · ${TORT('n')}      x = 60 000,   q = 1,04,   n = 5`) },
      { say: 'Behelyettesítve: 60 ezer szorozva 1,04, szorozva 1,04 az ötödiken mínusz 1, osztva 0,04-dal.', show: lev('S', `60 000 · 1,04 · ${T(`${H('1,04', 5)} − 1`, '0,04')}`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: végösszeg és kamat', steps: [
      { say: 'Az eredmény 337 978,5, forintra kerekítve 337 979.', show: [lev('S', `60 000 · 1,04 · ${T(`${H('1,04', 5)} − 1`, '0,04')}`), lev('S', '337 978,5', 'kerekítés forintra', { jel: '≈' }), lev('S', '337 979', 'Ft', { jel: '≈' })] },
      { say: 'Befizetett ötször 60 ezret, 300 ezer forintot. A kamat 37 979 forint.', show: valasz('S ≈ <b>337 979 Ft</b>      kamat: 337 979 − 300 000 = <b>37 979 Ft</b>') },
      { say: 'Ellenőrzés tagonként: 60 ezer szorozva 1,04 az ötödiken, a negyediken, egészen az elsőig. Ezek összege is 337 979 forint.',
        show: ELL('73 000 + 70 192 + 67 492 + 64 896 + 62 400 ≈ 337 979 ✓') },
      { say: 'Ha nálad 324 979 jött ki, lemaradt az extra q: az év végi képlettel számoltál.', show: jegyzet('324 979 Ft? Lemaradt az extra q: év elején fizet be!') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Születéstől 18 éves korig', steps: [
      KARTYA('Egy szülő a gyermeke születésekor és utána minden születésnapján befizet 50 ezer forintot egy évi 5 százalékos számlára. Az utolsót a 17. születésnapon fizeti be. Mennyi lesz a számlán a 18. születésnapon?', 2, 1, GY, null,
        'Egy szülő gyermeke születésekor, majd minden születésnapján 50 000 Ft-ot fizet be egy évi 5%-os kamatos kamatot fizető számlára. Az utolsó befizetés a 17. születésnapon történik.\nMennyi pénz lesz a számlán a gyermek 18. születésnapján? (Forintra kerekítve.)'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: idővonal', steps: [
      { say: 'Rajzoljuk fel! Az első befizetés a születéskor, az utolsó a 17. születésnapon. A 18. születésnapon nincs befizetés, akkor nézzük az egyenleget.',
        show: telj(A.abra('g', SZUL, 'idővonal: befizetés a születéskor és minden születésnapon a 17.-ig, az egyenleg a 18. születésnapon')) },
      { say: 'Az első befizetés 18 évig kamatozik, az utolsó egy évig. Hány befizetés van? A születés, plusz 17 születésnap: 18.', show: [cs('g', { mutat: ['cel', 'r1', 'r2', 'r3', 'r4'] }), sor('blue', '1', 'befizetések: születés + 17 születésnap = <b>18</b>;   az utolsó is kamatozik 1 évet')] },
      { say: 'Ez tehát év eleji befizetés, n egyenlő 18-cal.', show: sor('blue', '2', `S = 50 000 · 1,05 · ${T(`${H('1,05', 18)} − 1`, '0,05')}`) },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: az eredmény', steps: [
      { say: 'Számoljuk ki a képletet: 50 ezer szorozva 1,05, szorozva 1,05 a tizennyolcadikon mínusz 1, osztva 0,05-dal. Ez 1 476 950,2.', show: [lev('S', `50 000 · 1,05 · ${T(`${H('1,05', 18)} − 1`, '0,05')}`), lev('S', '1 476 950,2', null, { jel: '≈' })] },
      { say: 'A 18. születésnapon 1 476 950 forint lesz a számlán. A szülő 900 ezret fizetett be.', show: valasz('<b>1 476 950 Ft</b>      (befizetés: 18 · 50 000 = 900 000 Ft)') },
      { say: 'Ellenőrzés: az utolsó befizetésből egy év alatt 52 500 lesz, az elsőből 50 ezer szorozva 1,05 a tizennyolcadikon, körülbelül 120 330. Ezek egy mértani sorozat két vége, n egyenlő 18.',
        show: ELL('a₁ = 52 500,   a₁₈ = 50 000 · 1,05¹⁸ ≈ 120 330,   18 tag ✓') },
      { say: 'Két hiba szokott előfordulni: 17 befizetéssel számolni, vagy elhagyni az extra q-t. Ez utóbbi 1 406 619 forintot ad.', show: jegyzet('Számold meg a befizetéseket: születés + 17 = 18! Az extra q nélkül 1 406 619 Ft jönne ki.') },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! 10-szer 100 ezer forint év elején, vagy most egyszerre 1 millió, 10 évre, évi 5 százalékra?',
        show: sor('blue', '❓', '10 éven át minden év elején 100 000 Ft   vagy   most 1 000 000 Ft egyszerre   (évi 5%, 10 év)') },
      { say: 'Az egyszeri összeg a 7.3-as videó képletével: 1 millió szorozva 1,05 a tizediken. Ez 1 628 895 forint.', show: sor('blue', '1', `egyszeri:   1 000 000 · ${H('1,05', 10)} ≈ 1 628 895 Ft`) },
      { say: 'A rendszeres befizetés év eleji képlettel: 100 ezer szorozva 1,05, szorozva a törttel. Ez 1 320 679 forint.', show: sor('purple', '2', `rendszeres:   100 000 · 1,05 · ${T(`${H('1,05', 10)} − 1`, '0,05')} ≈ 1 320 679 Ft`) },
      { say: 'Az egyszeri befizetés több mint 300 ezer forinttal jobb! Miért? Mert ott az egész egymillió tíz évig kamatozik. A rendszeresnél csak az első 100 ezer.',
        show: valasz('az <b>egyszeri</b> jobb, ≈ 308 216 Ft-tal:   az egész összeg 10 évig kamatozik') },
      { say: 'A rendszeres megtakarítás akkor jó, ha nincs meg egyszerre a pénz. Minél korábban kerül a számlára, annál többet kamatozik.', show: jegyzet('Minél korábban kerül a pénz a számlára, annál többet kamatozik.') },
    ] },
    // 8
    { kicker: '3. feladat', title: 'Érettségi feladat: árbevétel-terv', steps: [
      KARTYA('András üzleti tervet készít. Az első félévben havonta 300 ezer forint az árbevétele, a 7. hónaptól a második év végéig minden hónapban 5 százalékkal több, mint az előző hónapban. Mennyi lesz a 24. hónapban, és mennyi összesen a két év alatt?', 3, 2, '2022. október · II. rész, 15. a)', 9,
        'Most induló kisvállalkozásához András üzleti tervet készít. Tervei szerint az első félévben minden hónapban 300 000 Ft lesz a havi árbevétele. Arra számít, hogy a 7. hónaptól kezdve egészen a második év végéig minden hónapban az előző hónaphoz képest 5%-os havi árbevétel-növekedést ér majd el.\na) A terv szerint mennyi lesz András havi árbevétele a 24. hónapban, és mennyi összesen a két év alatt? Válaszait tízezer forintra kerekítve adja meg!'),
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: a 24. hónap és az összeg', steps: [
      { say: 'Először a 24. hónap. Hányszor nő 5 százalékkal? A 7. hónaptól a 24.-ig minden hónapban, az 18 növekedés.', show: sor('blue', '1', '7., 8., …, 24. hónap:   24 − 6 = <b>18</b>-szor nő 1,05-szörösére') },
      { say: 'Tehát a 24. hónapban 300 ezer szorozva 1,05 a tizennyolcadikon, körülbelül 721 986 forint. Tízezer forintra kerekítve 720 ezer.', show: sor('blue', '2', `300 000 · ${H('1,05', 18)} ≈ 721 986 ≈ <b>720 000 Ft</b>`) },
      { say: 'Most az összeg. Az első félév egyszerű: hatszor 300 ezer, az 1,8 millió.', show: sor('purple', '3', 'első félév:   6 · 300 000 = 1 800 000 Ft') },
      { say: 'Utána 18 hónap jön, és a havi bevételek mértani sorozatot alkotnak. Az első tag a 7. hónap: 300 ezer szorozva 1,05, vagyis 315 ezer. A hányados 1,05.',
        show: sor('purple', '4', 'a 7–24. hónap:   mértani sorozat,   a<sub>1</sub> = 315 000,   q = 1,05,   n = 18') },
      { say: 'Az összegképlettel: 315 ezer szorozva 1,05 a tizennyolcadikon mínusz 1, osztva 0,05-dal. Ez 8 861 701 forint.',
        show: sor('purple', '5', `S<sub>18</sub> = 315 000 · ${T(`${H('1,05', 18)} − 1`, '0,05')} ≈ 8 861 701 Ft`) },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: összesen és a pontok', steps: [
      { say: 'A két év összesen: 1,8 millió plusz 8 861 701, az 10 661 701 forint. Tízezer forintra kerekítve 10 660 000.',
        show: sor('green', '6', '1 800 000 + 8 861 701 = 10 661 701 ≈ <b>10 660 000 Ft</b>') },
      { say: 'A válasz: a 24. hónapban 720 ezer forint, a két év alatt összesen 10 660 000 forint.', show: valasz('24. hónap: <b>720 000 Ft</b>      két év alatt: <b>10 660 000 Ft</b>') },
      { say: 'Ellenőrzés: a sorozat utolsó tagja a 24. havi bevétel. 315 ezer szorozva 1,05 a tizenhetediken, az is 721 986. Stimmel, tehát jó az első tag és a tagok száma.',
        show: ELL(`a<sub>18</sub> = 315 000 · ${H('1,05', 17)} ≈ 721 986 = a 24. havi bevétel ✓`) },
      { say: 'Ez 9 pont. A 24. hónapra 3 pont jár, az első félévre 1, a mértani sorozat felismerésére 1, az összegképletre és az eredményére 2, az összegre 1, a kerekítésre 1.',
        show: telj(pontok('1,05 és 18 hónap: 2 + 720 000 Ft: 1 + első félév: 1 + mértani sorozat: 1 + összegképlet: 1 + 8 861 701: 1 + összeg: 1 + kerekítés: 1')) },
      { say: 'A tipikus hiba: 24 vagy 19 hónappal számolni. Az első félévben nincs növekedés! És a végén ne felejtsd el a kért kerekítést.', show: jegyzet('Az első 6 hónapban nincs növekedés: 18 növekedés és 18 tag. A végén: tízezer forintra kerekíts!') },
      { say: 'Ez ugyanaz a gondolat, mint a megtakarításnál: egyenletesen növekvő tagok összege. A 9.3-as videóban a mértani sorozat oldaláról is visszanézünk rá.', show: eredmeny('Növekvő havi összegek összege = mértani sorozat összege') },
    ] },
    // 11
    { kicker: '4. feladat', title: 'Mennyit kell évente félretenni?', steps: [
      KARTYA('Mennyit kell 8 éven át minden év végén befizetni egy évi 4,5 százalékos számlára, hogy a 8. befizetés után legalább 4 millió forint legyen rajta?', 4, 2, GY, null,
        'Legalább mekkora összeget kell 8 éven át minden év végén befizetni egy évi 4,5%-os kamatos kamatot fizető számlára, hogy közvetlenül a 8. befizetés után legalább 4 000 000 Ft legyen rajta? (Egész forintra.)'),
      { say: 'Év végén fizet be, és közvetlenül az utolsó befizetés után kérdeznek: ez az év végi képlet, extra q nélkül. A végösszeg 4 millió, q egyenlő 1,045, n egyenlő 8, és x az ismeretlen.', show: sor('blue', '1', `év vége:   S = x · ${TORT('n')}      S = 4 000 000,   q = 1,045,   n = 8`) },
    ] },
    // 12
    { kicker: '4. feladat', title: '4. megoldás: a befizetés', steps: [
      { say: 'Behelyettesítünk: x szorozva 1,045 a nyolcadikon mínusz 1, osztva 0,045-del egyenlő 4 millió. A tört értéke körülbelül 9,38.', show: [lev(`x · ${T(`${H('1,045', 8)} − 1`, '0,045')}`, '4 000 000', 'a tört kiszámítása'), lev('x · 9,3800…', '4 000 000', ': 9,3800…')] },
      { say: 'Mindkét oldalt elosztjuk ezzel a számmal: x körülbelül 426 438,6.', show: lev('x', '426 438,6', null, { jel: '≈' }) },
      { say: 'Legalább 4 millió kell, ezért felfelé kerekítünk: 426 439 forint.', show: valasz('évente legalább <b>426 439 Ft</b>') },
      { say: 'Ellenőrzés: 426 439 forinttal 4 000 004 forint gyűlik össze, ez elég. 426 438 forinttal csak 3 999 994, ez kevés.', show: ELL('426 439 Ft ⟶ 4 000 004 Ft ✓      426 438 Ft ⟶ 3 999 994 Ft ✗') },
      { say: 'Ha a szöveg nem mondja meg, hogyan kerekíts, a célösszegnél akkor is felfelé kerekíts, és írd le, miért.', show: jegyzet('Célösszeg ⟶ a befizetést felfelé kerekítjük, és megindokoljuk.') },
    ] },
    // 13
    { kicker: '5. feladat', title: 'Hány év alatt gyűlik össze?', steps: [
      KARTYA('Valaki minden év elején 400 ezer forintot tesz egy évi 5 százalékos számlára. Legalább hány év kell ahhoz, hogy az év végén több mint 5 millió forint legyen rajta?', 5, 2, GY, null,
        'Valaki minden év elején 400 000 Ft-ot tesz egy évi 5%-os kamatos kamatot fizető számlára.\nLegalább hány év kell ahhoz, hogy valamelyik év végén több mint 5 000 000 Ft legyen a számláján?'),
      { say: 'Év eleji befizetés, és most az n az ismeretlen. A végösszegnek 5 milliónál többnek kell lennie.', show: sor('blue', '1', `év eleje:   S = x · q · ${TORT('n')} > 5 000 000      x = 400 000,   q = 1,05,   n = ?`) },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: logaritmus és ellenőrzés', steps: [
      { say: 'Felírjuk az egyenlőtlenséget. Osztunk 400 ezerszer 1,05-tel, vagyis 420 ezerrel.', show: [EGY(`400 000 · 1,05 · ${T(`${H('1,05', 'n')} − 1`, '0,05')}`, '5 000 000', '&gt;', ': 420 000'), EGY(T(`${H('1,05', 'n')} − 1`, '0,05'), T('5 000 000', '420 000'), '&gt;', '· 0,05')] },
      { say: 'Szorzunk 0,05-dal, és hozzáadunk 1-et: 1,05 az n-ediken nagyobb, mint körülbelül 1,5952.', show: [EGY(`${H('1,05', 'n')} − 1`, '0,5952', '&gt;', '+ 1'), EGY(H('1,05', 'n'), '1,5952', '&gt;', 'mindkét oldal lg-ja')] },
      { say: 'Mindkét oldal logaritmusát vesszük: n-szer lg 1,05 nagyobb, mint lg 1,5952. Osztunk lg 1,05-tel. Ez pozitív, ezért a reláció nem fordul meg: n nagyobb, mint körülbelül 9,57.', show: [EGY('n · lg 1,05', 'lg 1,5952', '&gt;', ': lg 1,05 &gt; 0'), EGY('n', `${T('lg 1,5952', 'lg 1,05')} ≈ 9,57`, '&gt;')] },
      { say: 'Az n egész, ezért legalább 10 év kell.', show: valasz('legalább <b>10 év</b>') },
      { say: 'Ellenőrzés: 9 év után 4 631 157 forint, ez kevés. 10 év után 5 282 715 forint, ez már több mint 5 millió.', show: ELL('n = 9 ⟶ 4 631 157 Ft ✗      n = 10 ⟶ 5 282 715 Ft ✓') },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Hiteltörlesztés: mennyi marad?', steps: [
      KARTYA('Bence 2,5 millió forint kölcsönt vesz fel évi 6 százalékra, és minden év végén 600 ezer forintot fizet vissza. Mennyi a tartozása a 3. törlesztés után? Hányadik évben fizeti vissza, és mennyi az utolsó részlet?', 6, 2, GY, null,
        'Bence 2 500 000 Ft kölcsönt vesz fel évi 6%-os kamatra. Minden év végén 600 000 Ft-ot fizet vissza (az utolsó részlet kisebb lehet).\na) Mennyi a tartozása közvetlenül a 3. törlesztés után?\nb) Hányadik év végén fizeti vissza a teljes tartozást, és mekkora az utolsó részlet?'),
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: évről évre', steps: [
      { say: 'Minden év végén: a tartozás szorozva 1,06, mínusz 600 ezer. Tegyük táblázatba!',
        show: [fej(['év', 'eleje', '· 1,06', 'törlesztés', 'vége'], O5), tabla(['1.', '2 500 000', '2 650 000', '600 000', '2 050 000'], O5)] },
      { say: 'A második évben 2 050 000-ből 2 173 000 lesz, a végén 1 573 000 marad.', show: tabla(['2.', '2 050 000', '2 173 000', '600 000', '1 573 000'], O5) },
      { say: 'A harmadik évben 1 667 380 lesz belőle, a végén 1 067 380 forint marad. Ez az a) rész válasza.', show: tabla(['3.', '1 573 000', '1 667 380', '600 000', '<b>1 067 380</b>'], O5) },
      { say: 'Tovább: a negyedik év végén 531 422,8 marad. Az ötödik évben ez 563 308-ra nő, ami kevesebb 600 ezernél. Ez az utolsó részlet.',
        show: [tabla(['4.', '1 067 380', '1 131 422,8', '600 000', '531 422,8'], O5), tabla(['5.', '531 422,8', '563 308,2', '<b>563 308</b>', '0'], O5)] },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: a válasz és az ellenőrzés', steps: [
      { say: 'Az a) válasz 1 067 380 forint. A b) válasz: az 5. év végén fizeti vissza, az utolsó részlet 563 308 forint.', show: valasz('a) <b>1 067 380 Ft</b>      b) az <b>5.</b> év végén,   utolsó részlet: <b>563 308 Ft</b>') },
      { say: 'Ellenőrzésként a tartozás képlettel is kijön: 2,5 millió szorozva 1,06 a harmadikon, mínusz 600 ezer szorozva 1 plusz 1,06 plusz 1,06 négyzet. Ez is 1 067 380.',
        show: ELL(`2 500 000 · ${H('1,06', 3)} − 600 000 · (1 + 1,06 + ${H('1,06', 2)}) = 2 977 540 − 1 910 160 = 1 067 380 ✓`) },
    ] },
    // 18
    { kicker: '7. feladat', title: 'Két autóhitel', steps: [
      KARTYA('3 millió forintos autóhitel. Az A bank: 4 év, évi 8 százalék. A B bank: 5 év, évi 6 százalék, de egyszeri 80 ezer forintos díjat is kér. Mindkettő év végi egyenlő részletekkel. Mennyi az éves részlet? Melyik az olcsóbb összesen? Péter évente legfeljebb 800 ezer forintot tud fizetni: melyiket választhatja?', 7, 3, GY, null,
        '3 000 000 Ft-os autóhitelre két ajánlat van, mindkettő év végi, egyenlő részletekkel:\nA bank: 4 év, évi 8%.      B bank: 5 év, évi 6%, és a felvételkor egyszeri 80 000 Ft díj.\na) Mekkora az éves részlet az egyes bankoknál? (Forintra.)\nb) Melyik ajánlat esetén fizet vissza kevesebbet összesen (a díjjal együtt)?\nc) Péter évente legfeljebb 800 000 Ft-ot tud törleszteni. Melyik ajánlatot választhatja?'),
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: a részletek', steps: [
      { say: 'Az a) részhez a törlesztőrészlet képlete: T egyenlő H szorozva q az n-ediken, szorozva q mínusz 1, osztva q az n-ediken mínusz 1.',
        show: sor('blue', '1', `T = H · ${H('q', 'n')} · ${T('q − 1', `${H('q', 'n')} − 1`)}`) },
      { say: 'Az A banknál: 3 millió szorozva 1,08 a negyediken, szorozva 0,08, osztva 1,08 a negyediken mínusz 1. Ez 905 762 forint.', show: sor('blue', 'A', `T<sub>A</sub> = 3 000 000 · ${H('1,08', 4)} · ${T('0,08', `${H('1,08', 4)} − 1`)} ≈ <b>905 762</b> Ft`) },
      { say: 'A B banknál: 3 millió szorozva 1,06 az ötödiken, szorozva 0,06, osztva 1,06 az ötödiken mínusz 1. Ez 712 189 forint.', show: sor('purple', 'B', `T<sub>B</sub> = 3 000 000 · ${H('1,06', 5)} · ${T('0,06', `${H('1,06', 5)} − 1`)} ≈ <b>712 189</b> Ft`) },
      { say: 'A b) rész: az A banknál összesen négyszer 905 762, az 3 623 048 forint. A B banknál ötször 712 189, az 3 560 945, plusz a 80 ezres díj: 3 640 945 forint.',
        show: sor('green', '2', 'A: 4 · 905 762 = 3 623 048 Ft      B: 5 · 712 189 + 80 000 = 3 640 945 Ft') },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: melyiket válassza?', steps: [
      { say: 'Hiába kisebb a B kamata, a hosszabb futamidő és a díj miatt összesen az A az olcsóbb, 17 897 forinttal.', show: sor('green', 'b', 'összesen az <b>A</b> olcsóbb:   3 640 945 − 3 623 048 = 17 897 Ft-tal') },
      { say: 'De a c) rész más kérdés! Az A banknál a részlet 905 762 forint, ez több mint 800 ezer. Ezt Péter nem tudja fizetni.', show: sor('red', 'c', 'A: 905 762 Ft > 800 000 Ft ⟶ nem fér bele') },
      { say: 'A B banknál a részlet 712 189 forint, ez belefér. Péter csak a B ajánlatot választhatja.', show: sor('green', 'c', 'B: 712 189 Ft ≤ 800 000 Ft ⟶ belefér') },
      { say: 'A válasz: a részletek 905 762 és 712 189 forint, összesen az A olcsóbb, de Péter csak a B-t választhatja.',
        show: valasz('a) 905 762 Ft és 712 189 Ft      b) az <b>A</b>      c) csak a <b>B</b>') },
      { say: 'Ellenőrzés az A banknál a tartozással: 3 millió, utána 2 334 238, 1 615 215, 838 670, és a negyedik év végén nulla.', show: ELL('3 000 000 ⟶ 2 334 238 ⟶ 1 615 215 ⟶ 838 670 ⟶ ≈ 0 ✓') },
      { say: 'Tanulság: a legolcsóbb ajánlat nem mindig a legjobb. A részletnek bele kell férnie a havi vagy éves keretbe.', show: jegyzet('Olcsóbb összesen ≠ kifizethető: nézd meg a részletet is!') },
    ] },
    // 21
    { kicker: '8. feladat', title: 'Hitel most, vagy megtakarítás előbb?', steps: [
      KARTYA('Egy család 2 millió forintos konyhabútort venne. Az egyik lehetőség: most veszik meg hitelből, 3 évre, évi 9 százalékra, év végi egyenlő részletekkel. A másik: 3 évig minden év elején félretesznek egy összeget évi 4 százalékra, és a 3. év végén veszik meg. Mennyi az egyes esetekben az éves összeg, és mennyivel fizetnek többet összesen a hitellel?', 8, 3, GY, null,
        'Egy család 2 000 000 Ft-os konyhabútort venne (az ár 3 év múlva is ennyi).\nI. Most veszik meg hitelből: 3 év, évi 9%, év végi egyenlő részletek.\nII. 3 évig minden év elején ugyanannyit tesznek félre évi 4%-ra, és a 3. év végén veszik meg.\nMennyi az éves részlet, illetve az éves befizetés? Mennyivel fizetnek többet összesen az I. esetben? (Forintra.)'),
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás: hitel és megtakarítás', steps: [
      { say: 'Az I. eset hitel: T egyenlő 2 millió szorozva 1,09 a harmadikon, szorozva 0,09, osztva 1,09 a harmadikon mínusz 1. Ez 790 110 forint, összesen 2 370 330 forint.',
        show: sor('blue', 'I.', `T = 2 000 000 · ${H('1,09', 3)} · ${T('0,09', `${H('1,09', 3)} − 1`)} ≈ 790 110 Ft      összesen: 2 370 330 Ft`) },
      { say: 'A II. eset év eleji megtakarítás, az x az ismeretlen. x szorozva 1,04, szorozva a törttel egyenlő 2 millió. A szorzó körülbelül 3,2465.', show: [sor('purple', 'II.', 'év eleji megtakarítás:   q = 1,04,   n = 3,   S = 2 000 000 Ft'), lev(`x · 1,04 · ${T(`${H('1,04', 3)} − 1`, '0,04')}`, '2 000 000', 'a szorzó kiszámítása'), lev('x · 3,2465…', '2 000 000', ': 3,2465…')] },
      { say: 'Mindkét oldalt elosztjuk ezzel: x körülbelül 616 054,9.', show: lev('x', '616 054,9', null, { jel: '≈' }) },
      { say: 'Felfelé kerekítve 616 055 forint évente, összesen 1 848 165 forint.', show: sor('purple', '', 'x = 616 055 Ft      összesen: 3 · 616 055 = 1 848 165 Ft') },
    ] },
    // 23
    { kicker: '8. feladat', title: '8. megoldás: a különbség', steps: [
      { say: 'Összesen tehát: hitellel 2 370 330, megtakarítással 1 848 165 forint.', show: sor('blue', '=', 'I.: 2 370 330 Ft      II.: 1 848 165 Ft') },
      { say: 'A különbség: 2 370 330 mínusz 1 848 165, az 522 165 forint. Ennyivel kerül többe, ha most akarják a bútort.', show: valasz('részlet: <b>790 110 Ft</b>,   befizetés: <b>616 055 Ft</b>,   különbség: <b>522 165 Ft</b>') },
      { say: 'Ellenőrzés: 616 055 forint három év eleji befizetése a 3. év végén 2 000 000 forintot és még néhány tized forintot ad.', show: ELL(`616 055 · 1,04 · ${T(`${H('1,04', 3)} − 1`, '0,04')} ≈ 2 000 000,4 Ft ✓`) },
      { say: 'Figyeld meg: a hitelnél a bank kamatot kap tőled, a megtakarításnál te kapsz kamatot a banktól. Ezért ekkora a különbség.', show: jegyzet('Hitelnél te fizetsz kamatot, megtakarításnál te kapod.') },
    ] },
    // 24
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Először mindig döntsd el: egyszeri vagy rendszeres befizetés? Év elején vagy év végén?', show: sor('blue', '1', 'egyszeri vagy rendszeres?   év eleje (extra q) vagy év vége?') },
      { say: 'Számold meg a befizetéseket és a kamatozó éveket egy idővonalon!', show: sor('purple', '2', 'idővonal: hány befizetés, hány évig kamatozik az első és az utolsó') },
      { say: 'Közben ne kerekíts. Célösszegnél a befizetést és az évek számát felfelé kerekítsd!', show: sor('amber', '3', 'közben nem kerekítünk;   célösszegnél: <b>felfelé</b>') },
      { say: 'Hitelnél: a tartozás szorozva q, mínusz a részlet. Két ajánlatnál nézd az összes visszafizetést és a részletet is.', show: sor('red', '4', 'hitel: tartozás · q − T;   ajánlatok: összesen + díjak, és belefér-e a részlet') },
    ] },
    // 25
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: egy érettségi feladat, 9 pont, és hét gyakorló feladat! Jöjjön a házi kihívás: valaki minden év elején 100 ezer forintot tesz be évi 5 százalékra. Hányadik év végén lesz először több a kamat, mint az összes befizetése?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Valaki minden év elején 100 000 Ft-ot tesz be egy évi 5%-os kamatos kamatot fizető számlára.\nHányadik év végén lesz először a felgyűlt kamat több, mint az addigi befizetések összege?' } },
      { say: 'Segítség: a kamat a végösszeg mínusz n-szer 100 ezer. Ennek kell nagyobbnak lennie n-szer 100 ezernél. Próbálgass a számológéppel 20 év körül, és ellenőrizd a szomszédos évet is!',
        show: jegyzet('Tipp: S − n · 100 000 > n · 100 000, vagyis S > 2 · n · 100 000. Próbálgass, és nézd meg a szomszédos évet is!') },
      { say: 'Ezzel a pénzügyi képletek a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvan a megtakarítás és a hitel! 💪') },
    ] },
  ],
};
