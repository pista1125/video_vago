// Érettségi · 1. Halmazok és logika · 1.1 Halmazműveletek · EMELT SZINTŰ KIEGÉSZÍTŐ
// Forrás: skillup-academy …/01-halmazok-logika/01-halmazmuveletek (theory.tsx, EMELT részek) + emelt szintű OH-feladatok.
// A középszintű tananyagvideóra épül (../tananyag). Hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, SZUNET } = require('../../../../engine/elemek');
const { ket, harom } = require('../../../../engine/halmazabra');
const K = (x) => `<span class="kom">${x}</span>`;

module.exports = {
  id: 'erettsegi_1_1_emelt_halmazmuveletek',
  course: 'Érettségi · Emelt szint · 1. Halmazok és logika',
  lesson: 'Halmazműveletek – emelt szint',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a videó az emelt szintű érettségire készülőknek szól. A középszintű halmazos videóra építünk, ha azt még nem láttad, kezdd azzal!',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.4 }] },
    { say: 'Itt a fejtörő! Egy 50 fős csoportban 36-an beszélnek angolul, 29-en németül. Azt nem árulom el, hányan beszélik mindkettőt. De azt meg tudod mondani, hogy legalább hányan?',
      show: [{ t: 'iras', text: '50 fő:  angol 36,  német 29', at: 0.25 }, { t: 'cimke', html: 'Legalább hányan tudják mindkettőt?', at: 0.8 }] },
    { say: 'Gondolkozz rajta, a videó közben megkapod a választ!',
      show: { t: 'emoji', e: '🤔', at: 0.05 } },
    { say: 'Ma megnézzük a műveletek tulajdonságait, bebizonyítjuk a De Morgan-azonosságokat, aztán jönnek a legalább és legfeljebb típusú kérdések, a végén pedig három emelt szintű érettségi feladat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Műveleti tulajdonságok', szo: 'tulajdonságait' },
        { html: 'De Morgan-azonosságok', szo: 'de morgan' },
        { html: '„Legalább” és „legfeljebb”', szo: 'legalább' },
        { html: 'Három érettségi feladat', szo: 'érettségi feladat' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 1.1', title: 'Halmazműveletek – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Miben több az emelt szint?', steps: [
      { say: 'A műveletek ugyanazok, mint középszinten. A különbség három dologban van.',
        show: kiemelt('blue', 'Ugyanazok a műveletek, három új elvárás', 'A középszintű anyag végig kell!') },
      { say: 'Először: azonosságokat nemcsak használni, hanem bizonyítani is tudni kell.', show: sor('purple', '1', 'azonosságok <b>bizonyítása</b>') },
      { say: 'Másodszor: sokszor hiányzik egy adat, és azt kérdezik, legalább vagy legfeljebb mennyi lehet a válasz.', show: sor('indigo', '2', 'hiányos adatok: <b>legalább</b>, <b>legfeljebb</b> mennyi?') },
      { say: 'Harmadszor: a háromhalmazos feladathoz egyenletrendszert kell felírni.', show: sor('green', '3', 'három halmaz <b>egyenletrendszerrel</b>') },
    ] },
    // 3
    { kicker: 'Tulajdonságok', title: 'Mit szabad és mit nem?', steps: [
      { say: 'Az unió és a metszet sokban hasonlít az összeadásra és a szorzásra. Mindkettő felcserélhető.',
        show: sor('blue', '1', 'A ∪ B = B ∪ A      A ∩ B = B ∩ A') },
      { say: 'És csoportosítható is: mindegy, hová teszed a zárójelet.', show: sor('blue', '2', '(A ∪ B) ∪ C = A ∪ (B ∪ C)      metszetre ugyanígy') },
      { say: 'A különbség viszont egyik sem! Se nem cserélhető fel, se nem csoportosítható.', show: sor('red', '!', 'A \\ B ≠ B \\ A      (A \\ B) \\ C ≠ A \\ (B \\ C)      általában') },
      { say: 'Van egy nagyon hasznos átírás: az A mínusz B ugyanaz, mint az A metszet B komplementere. Ezzel a kényelmetlen különbségből metszet lesz.',
        show: kiemelt('green', 'Hasznos átírás', `A \\ B = A ∩ ${K('B')}`) },
    ] },
    // 4
    { kicker: 'Tulajdonságok', title: 'Zárójelfelbontás halmazokkal', steps: [
      { say: 'A szorzásnál megszokott zárójelfelbontás is működik. Nézzük meg ábrán az A metszet B unió C kifejezést!',
        show: harom({ id: 'd', u: 'U', ertek: {} }) },
      { say: 'Először a zárójel: a B és a C uniója.', show: { t: 'do', id: 'd', shade: 'B∪C', tone: 'cyan' } },
      { say: 'Ebből csak az kell, ami A-ban is benne van.', show: { t: 'do', id: 'd', shade: 'A∩(B∪C)', tone: 'purple' } },
      { say: 'Ez pedig pont az A metszet B és az A metszet C együtt. És halmazoknál a két jel szerepe fel is cserélhető, ilyet a számoknál nem tudsz!',
        show: [sor('purple', '∩', 'A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)'), sor('purple', '∪', 'A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)')] },
    ] },
    // 5
    { kicker: 'De Morgan', title: 'De Morgan-azonosságok', steps: [
      { say: 'Most jön a két leghíresebb azonosság. Mi van az A unió B-n kívül?', show: ket({ id: 'm', ertek: {} }) },
      { say: 'Besatírozom: ez az, ami sem A-ban, sem B-ben nincs benne. Vagyis A-n is kívül van, és B-n is kívül van.',
        show: [{ t: 'do', id: 'm', shade: "(A∪B)'", tone: 'cyan' }, sor('cyan', '1', `${K('A∪B')} = ${K('A')} ∩ ${K('B')}`)] },
      { say: 'És mi van a metszeten kívül? Minden, kivéve a közös rész. Aki itt van, az vagy A-ból hiányzik, vagy B-ből.',
        show: [{ t: 'do', id: 'm', shade: "(A∩B)'", tone: 'amber' }, sor('amber', '2', `${K('A∩B')} = ${K('A')} ∪ ${K('B')}`)] },
      { say: 'Így jegyezd meg: ha a felülvonást kettévágod, a jel megfordul alatta!', show: jegyzet('A vonalat kettévágod ⟶ a jel <b>megfordul</b>:  ∪ ⟷ ∩') },
    ] },
    // 6
    { kicker: 'De Morgan', title: 'Az első azonosság bizonyítása', steps: [
      { say: 'Bizonyítsuk be az elsőt! Két halmaz akkor egyenlő, ha pontosan ugyanazok az elemeik. Vegyünk tehát egy tetszőleges x elemet, és nézzük meg, mikor van benne a bal oldalban!',
        show: kiemelt('blue', 'Elemmódszer', `${K('A∪B')} = ${K('A')} ∩ ${K('B')}      Legyen x az alaphalmaz tetszőleges eleme!`) },
      { say: 'x pontosan akkor eleme a bal oldalnak, ha nem eleme az A unió B-nek.', show: sor('indigo', '1', `x ∈ ${K('A∪B')}   ⟺   x ∉ A ∪ B`) },
      { say: 'Ez pontosan akkor igaz, ha x nincs benne A-ban, és nincs benne B-ben sem.', show: sor('indigo', '2', '⟺   x ∉ A   <b>és</b>   x ∉ B') },
      { say: 'Vagyis x benne van az A komplementerében, és benne van a B komplementerében.', show: sor('indigo', '3', `⟺   x ∈ ${K('A')}   <b>és</b>   x ∈ ${K('B')}`) },
      { say: 'Ez pedig éppen a jobb oldal. Minden lépés oda-vissza igaz, ezért a két halmaz egyenlő. Kész a bizonyítás!',
        show: valasz(`⟺   x ∈ ${K('A')} ∩ ${K('B')} ✓`) },
    ] },
    // 7
    { kicker: 'Bizonyítás', title: 'Másik módszer: számozott tartományok', steps: [
      { say: 'Van egy másik elfogadott módszer is. Számozd meg a tartományokat, és sorold fel, melyik oldalhoz melyik tartozik! Igazoljuk így a második azonosságot!',
        show: [ket({ id: 'sz', ertek: { a: '1', ab: '2', b: '3', ki: '4' } }), { t: 'do', id: 'sz', put: [0, 1, 2, 3], delay: 4.2 }] },
      { say: 'Bal oldal: a metszet a 2-es, ezen kívül van az 1-es, a 3-as és a 4-es.', show: [{ t: 'do', id: 'sz', shade: "(A∩B)'", tone: 'amber' }, sor('amber', 'bal', `${K('A∩B')}:   1, 3, 4`)] },
      { say: 'Jobb oldal: A-n kívül van a 3-as és a 4-es, B-n kívül az 1-es és a 4-es. Az uniójuk szintén 1, 3, 4. A két lista egyezik, kész!',
        show: sor('green', 'jobb', `${K('A')}: 3, 4      ${K('B')}: 1, 4      együtt:   1, 3, 4 ✓`) },
      { say: 'Három halmaznál ugyanez nyolc tartománnyal megy.', show: jegyzet('Két halmaz: 4 tartomány.   Három halmaz: 8 tartomány.') },
    ] },
    // 8
    { kicker: 'Gyakorlás', title: 'Most te jössz! – Egyszerűsíts!', steps: [
      { say: 'Most te jössz! Két kifejezést kell egyszerűbben felírni. Használd a De Morgan-azonosságot és a zárójelfelbontást!',
        show: { t: 'feladat', n: 0, szint: 2, html: `Írd fel egyszerűbben!      a)   <span class="kom2">${K('A')}∪B</span>            b)   (A ∩ B) ∪ (A ∩ ${K('B')})` } },
      SZUNET(),
      { say: 'Az a) rész: kettévágjuk a vonalat, az unióból metszet lesz. Az A dupla komplementere maga az A. Tehát A metszet B komplementere, vagyis A mínusz B.',
        show: sor('purple', 'a', `= A ∩ ${K('B')} = <b>A \\ B</b>`) },
      { say: 'A b) rész: emeld ki az A-t! Zárójelben marad B unió B komplementere, ez az egész alaphalmaz. Tehát az eredmény A.',
        show: sor('green', 'b', `= A ∩ (B ∪ ${K('B')}) = A ∩ U = <b>A</b>`) },
    ] },
    // 9
    { kicker: 'Szélsőérték', title: 'A videó eleji fejtörő', steps: [
      { say: 'Térjünk vissza a fejtörőre! 50 fős csoport, 36-an tudnak angolul, 29-en németül. Legalább hányan tudják mindkettőt?',
        show: kiemelt('blue', '🤔 A fejtörő', '50 fő, angol 36, német 29.   <b>Legalább</b> hányan tudják mindkettőt?') },
      { say: 'A szita szerint a metszet egyenlő 36 meg 29, mínusz az unió.', show: sor('indigo', '1', '|A ∩ N| = 36 + 29 − |A ∪ N|') },
      { say: 'A metszet akkor a legkisebb, ha az unió a lehető legnagyobb. De az unió legfeljebb 50 lehet, hiszen csak 50 ember van!', show: sor('indigo', '2', '|A ∪ N| ≤ 50') },
      { say: 'Tehát a metszet legalább 65 mínusz 50, az 15.', show: valasz('|A ∩ N| ≥ 65 − 50 = <b>15</b>') },
      { say: 'És legfeljebb? A közös rész nem lehet nagyobb a kisebbik halmaznál. Tehát legfeljebb 29, ilyenkor minden németes tud angolul is.',
        show: sor('purple', '3', 'legfeljebb:   |A ∩ N| ≤ <b>29</b>      (minden németes tud angolul is)') },
    ] },
    // 10
    { kicker: 'Szélsőérték', title: 'A szabály, és egy fontos részlet', steps: [
      { say: 'Általánosan is felírhatjuk. A metszet legalább annyi, mint a két létszám összege mínusz az alaphalmaz.',
        show: kiemelt('blue', 'A metszet határai', '|A| + |B| − |U|   ≤   |A ∩ B|   ≤   a kisebbik halmaz elemszáma') },
      { say: 'De vigyázz! Ha 10-en tudnak angolul és 20-an németül, akkor mínusz 20 jönne ki. Ennyi ember nyilván nem lehet, ilyenkor a legkisebb érték a 0.',
        show: sor('amber', '!', '10 + 20 − 50 &lt; 0   ⟹   a legkisebb érték <b>0</b>') },
      { say: 'Emelt szinten az is kell, hogy a határ elérhető legyen. Mutass rá példát, mikor áll fenn az egyenlőség!',
        show: jegyzet('Két rész kell: miért nem lehet kevesebb, <b>és</b> mikor pont annyi.') },
    ] },
    // 11
    { kicker: 'Érettségi feladat', title: '1. feladat: A társasház lakói', steps: [
      { say: 'Jöjjön az első érettségi feladat! Egy társasházban 50-en laknak. A lakók 38 százaléka nő, 32 százaléka szemüveges. Legalább, illetve legfeljebb hány nem szemüveges férfi lehet?',
        show: feladat(1, 2, '2022. május · I. rész, 3. a)', 5, 'Egy társasházban 50-en laknak. A lakók 38%-a nő, 32%-a szemüveges.\nLegalább, illetve legfeljebb hányan lehetnek a lakók között a <b>nem szemüveges férfiak</b>?') },
      SZUNET(),
      { say: 'Előbb a létszámok: 19 nő, tehát 31 férfi. 16 szemüveges, tehát 34 nem szemüveges.', show: sor('blue', '1', 'férfi: 50 − 19 = 31      nem szemüveges: 50 − 16 = 34') },
      { say: 'Legfeljebb 31, ha egyik férfi sem szemüveges.', show: sor('purple', '2', 'legfeljebb <b>31</b>:  ha egyik férfi sem szemüveges') },
      { say: 'Legalább 31 mínusz 16, az 15, ha minden szemüveges lakó férfi. A képlettel is ennyi: 31 meg 34 mínusz 50.',
        show: sor('green', '3', 'legalább 31 − 16 = <b>15</b>:  ha minden szemüveges férfi') },
      { say: 'Az öt pontból kettő a létszámokért jár, a többi a két határért és az indoklásukért.', show: pontok('létszámok 2 + legfeljebb 1 + legalább 2') },
    ] },
    // 12
    { kicker: 'Érettségi feladat', title: '2. feladat: Egyikkel sem osztható', steps: [
      { say: 'A második feladat 2026 májusából való. A 300-nál nem nagyobb pozitív egészek között hány olyan van, amelyik sem 2-vel, sem 3-mal, sem 5-tel nem osztható?',
        show: feladat(2, 2, '2026. május · I. rész, 3. a)', 5, 'Legyen H a 300-nál nem nagyobb pozitív egész számok halmaza.\nHány olyan eleme van H-nak, amely <b>nem osztható sem 2-vel, sem 3-mal, sem 5-tel</b>?') },
      SZUNET(),
      { say: 'De Morgan szerint ez az unió komplementere. Számoljuk meg tehát azokat, amelyek legalább az egyikkel oszthatók! 2-vel 150, 3-mal 100, 5-tel 60.',
        show: sor('blue', '1', '2-vel: 150      3-mal: 100      5-tel: 60') },
      { say: 'A párok: 6-tal 50, 10-zel 30, 15-tel 20. Mindhárommal, vagyis 30-cal 10.', show: sor('indigo', '2', '6-tal: 50      10-zel: 30      15-tel: 20      30-cal: 10') },
      { say: 'Szita: 310 mínusz 100 plusz 10, az 220. A válasz 300 mínusz 220, vagyis 80.', show: valasz('300 − (310 − 100 + 10) = 300 − 220 = <b>80</b>') },
      { say: 'Van egy ügyes gyorsítás is: 30-asával ismétlődik a minta. Az első 30 szám között 8 ilyen van, és 300-ig tízszer ismétlődik. 8-szor 10, az 80.',
        show: jegyzet('Másképp: 1–30 között 8 ilyen szám van,   8 · 10 = 80') },
    ] },
    // 13
    { kicker: 'Érettségi feladat', title: '3. feladat: A selejtraktár', steps: [
      { say: 'A harmadik a legnehezebb, 7 pontért. Egy selejtraktárban a termékek háromféle hibakódot kaphatnak: T, H és E. Olvasd el figyelmesen az adatokat!',
        show: feladat(3, 3, '2023. május · II. rész, 7. c)', 7, 'A selejtes termékek T, H és E kódot kaphatnak, akár többfélét is.\n• A csak T, a csak H és a csak E kódú termékek száma megegyezik.\n• Olyan termék nincs, amelynek háromféle kódja is van.\n• T kódja 35, H kódja 40, E kódja 45 terméknek van.\n• T és E kódja kétszer annyi terméknek van, mint T és H kódja.\n<b>Hány selejtes termék van a raktárban?</b>') },
      SZUNET('Állítsd meg a videót, rajzolj halmazábrát, és vezess be ismeretleneket!'),
    ] },
    // 14
    { kicker: 'Érettségi feladat', title: '3. megoldás: ismeretlenek az ábrán', steps: [
      { say: 'Rajzoljuk fel! Középre 0 kerül, mert háromféle kódja egyik terméknek sincs.',
        show: [harom({ id: 'r', u: 'Selejt', nevek: ['T', 'H', 'E'], cimkek: ['T (35)', 'H (40)', 'E (45)'], ertek: { abc: '0', a: 'x', b: 'x', c: 'x', ab: 'y', ac: '2y', bc: 'z' } }),
          { t: 'do', id: 'r', put: [0], delay: 5.2 }] },
      { say: 'A három külső rész egyenlő, legyen mind a három x.', show: { t: 'do', id: 'r', shade: '(T\\(H∪E))∪(H\\(T∪E))∪(E\\(T∪H))', tone: 'green', put: [1, 2, 3] } },
      { say: 'T és H kódja y darabnak van, akkor T és E kódja 2y darabnak.', show: { t: 'do', id: 'r', shade: '(T∩H\\E)∪(T∩E\\H)', tone: 'amber', put: [4, 5] } },
      { say: 'A H és E közös részéről semmit sem tudunk, legyen z.', show: { t: 'do', id: 'r', shade: '(H∩E)\\T', tone: 'red', put: [6] } },
    ] },
    // 15
    { kicker: 'Érettségi feladat', title: '3. megoldás: egyenletrendszer', steps: [
      { say: 'Írjuk fel a három kört! T: x meg y meg 2y, az 35.', show: sor('blue', 'T', 'x + 3y = 35') },
      { say: 'H: x meg y meg z, az 40. E: x meg 2y meg z, az 45.', show: [sor('green', 'H', 'x + y + z = 40'), sor('purple', 'E', 'x + 2y + z = 45')] },
      { say: 'Vond ki a harmadikból a másodikat! Majdnem minden kiesik, marad y egyenlő 5. Ebből x egyenlő 20, z pedig 15.',
        show: sor('indigo', '→', 'E − H:   y = 5   ⟹   x = 20   ⟹   z = 15') },
      { say: 'Az összes termék: háromszor x, meg y, meg 2y, meg z. 60 meg 15 meg 15, az 90.', show: valasz('3x + 3y + z = 60 + 15 + 15 = <b>90</b> termék') },
      { say: 'Ne állj meg az ismeretleneknél! A kérdés az összes termék száma volt. Az utolsó összeadás is pontot ér.', show: jegyzet('A végén mindig <b>arra</b> válaszolj, amit kérdeztek!') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! De Morgan: a felülvonást kettévágod, és a jel megfordul.', show: sor('cyan', '1', `${K('A∪B')} = ${K('A')} ∩ ${K('B')}      ${K('A∩B')} = ${K('A')} ∪ ${K('B')}`) },
      { say: 'Halmazazonosságot elemmódszerrel vagy számozott tartományokkal bizonyíthatsz.', show: sor('indigo', '2', 'Bizonyítás: elemmódszer vagy számozott tartományok') },
      { say: 'A metszet legalább a két létszám összege mínusz az alaphalmaz, legfeljebb a kisebbik halmaz.', show: sor('purple', '3', '|A| + |B| − |U| ≤ |A ∩ B| ≤ a kisebbik      (és legalább 0)') },
      { say: 'Ha sok az ismeretlen, tedd be őket az ábrába, és írj fel körönként egy egyenletet!', show: sor('green', '4', 'Ismeretlenek az ábrába, körönként egy egyenlet') },
      { say: 'A következő emelt szintű videóban a végtelen halmazokkal foglalkozunk. Ügyes voltál, szia!', show: eredmeny('Folytatjuk a végtelennel! ♾️') },
    ] },
  ],
};
