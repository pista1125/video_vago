// Érettségi · 1. Halmazok és logika · 1.4 Tételek és bizonyítások · EMELT SZINTŰ FELADATMEGOLDÁS
// Az 1–4. feladat saját, érettségi szintű; az 5. a 2023. októberi emelt sor 9. b), c) feladata (OH), a pontozás a hivatalos útmutatóból.
// Párja: ../emelt_tananyag. Hangfájlok: 02 … 14.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

// 2 egység oldalú négyzet négy kis négyzetre osztva, benne öt pont
const PONT = [[90, 80], [300, 60], [345, 130], [110, 310], [290, 300]];
const NEGYZET = `<svg width="420" height="420" viewBox="-10 -10 420 420">
  <rect x="200" y="0" width="200" height="200" fill="#fff0c2"/>
  <rect x="0" y="0" width="400" height="400" fill="none" stroke="#43507a" stroke-width="6"/>
  <path d="M200 0V400M0 200H400" stroke="#2b5ce6" stroke-width="5" stroke-dasharray="14 10" fill="none"/>
  <path d="M300 60L345 130" stroke="#d1344b" stroke-width="5"/>
  ${PONT.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#d1344b"/>`).join('')}
</svg>`;

const SAJAT = 'saját feladat, emelt szint';
const S = (n) => `S<sub>${n}</sub>`;

module.exports = {
  id: 'erettsegi_1_4_emelt_bizonyitas_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 1. Halmazok és logika',
  lesson: 'Bizonyítási feladatok – emelt szint',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző emelt szintű videóban megismerted a skatulyaelvet és a teljes indukciót. Most feladatokon gyakoroljuk őket!',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Öt feladat vár rád. Az első négyet én állítottam össze bemelegítésnek, az ötödik pedig egy igazi, 12 pontos érettségi feladat. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.6 }, { t: 'iras', text: 'Állítsd meg, és próbáld meg!', at: 0.75 }] },
    { say: 'Két skatulyaelves feladattal kezdünk, aztán jön az indukció, először egy összeggel, majd egy oszthatósági feladattal, és a végén a nagy érettségi feladat.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Skatulyaelv kétszer', szo: 'skatulyaelves' },
        { html: 'Indukció összegre', szo: 'összeggel' },
        { html: 'Indukció oszthatóságra', szo: 'oszthatósági' },
        { html: '12 pontos érettségi feladat', szo: 'nagy érettségi' }] } },
    { say: 'Papírt, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 1.4', title: 'Bizonyítási feladatok – emelt szint', steps: [] },
    // 2
    { kicker: 'Skatulyaelv', title: '1. feladat: Öt egész szám', steps: [
      { say: 'Az első feladat: igazold, hogy öt tetszőleges egész szám között mindig van kettő, amelyek különbsége osztható 4-gyel!',
        show: { t: 'feladat', n: 1, szint: 1, forras: SAJAT, html: 'Igazold, hogy öt tetszőleges egész szám között mindig van kettő, amelyek <b>különbsége osztható 4-gyel</b>!' } },
      { say: 'Segítségül: oszthatóságról van szó. Mik lesznek a dobozok?', show: jegyzet('Oszthatóság ⟶ a dobozok a …?') },
      SZUNET(),
    ] },
    // 3
    { kicker: 'Skatulyaelv', title: '1. megoldás: maradékok', steps: [
      { say: 'A dobozok a 4-es maradékok. 4-gyel osztva négyféle maradék lehet: 0, 1, 2 vagy 3. Vegyünk példának öt számot: 7, 12, 22, 29 és 35.',
        show: { t: 'skatulya', id: 'm', h: 380, boxes: ['0', '1', '2', '3'], items: ['7', '12', '22', '29', '35'] } },
      { say: 'A 7 maradéka 3, a 12-é 0, a 22-é 2, a 29-é 1. Eddig mind különböző.', show: { t: 'do', id: 'm', drop: [3, 0, 2, 1] } },
      { say: 'De az ötödiknek már nem jut üres doboz! A 35 maradéka is 3.', show: { t: 'do', id: 'm', drop: [3], hl: [3], tone: 'red', tag: { box: 3, text: 'egyforma!' } } },
      { say: 'Bármelyik öt számot választod, öt szám van és csak négy doboz, tehát két számnak ugyanaz a maradéka. Ha pedig a maradék egyforma, a különbségben kiesik.',
        show: sor('indigo', '1', 'a = 4m + r,   b = 4n + r   ⟹   a − b = 4(m − n)') },
      { say: 'A különbség tehát osztható 4-gyel. A példában 35 mínusz 7, az 28.', show: valasz('a − b = 4(m − n) osztható 4-gyel ✓      35 − 7 = 28') },
    ] },
    // 4
    { kicker: 'Skatulyaelv', title: '2. feladat: Öt pont a négyzetben', steps: [
      { say: 'A második feladat geometriai. Egy 2 egység oldalú négyzetben elhelyezünk öt pontot. Igazold, hogy van köztük kettő, amelyek távolsága legfeljebb gyök 2!',
        show: { t: 'feladat', n: 2, szint: 2, forras: SAJAT, html: 'Egy 2 egység oldalú négyzetben (a határát is beleértve) elhelyezünk öt pontot. Igazold, hogy van közöttük kettő, amelyek távolsága <b>legfeljebb √2</b>!' } },
      { say: 'Segítségül: öt pont van, tehát négy dobozra lesz szükséged.', show: jegyzet('5 pont ⟶ oszd a négyzetet <b>4 egyforma részre</b>!') },
      SZUNET(),
    ] },
    // 5
    { kicker: 'Skatulyaelv', title: '2. megoldás: négy kis négyzet', steps: [
      { say: 'Osszuk fel a négyzetet a középvonalaival négy kis, 1 egység oldalú négyzetre! Ezek a dobozok, az öt pont a tárgy.',
        show: { t: 'svg', html: NEGYZET, leiras: 'négyzet négy kis négyzetre osztva, benne öt pont' } },
      { say: 'Négy kis négyzet van és öt pont, tehát valamelyik kis négyzetbe legalább két pont jut. Ha egy pont a választóvonalon van, bármelyik szomszédos részhez sorolhatod.',
        show: sor('amber', '1', '4 kis négyzet, 5 pont   ⟹   valamelyikben legalább 2 pont van') },
      { say: 'Egy 1 egység oldalú négyzetben a legnagyobb távolság az átló, az pedig gyök 2.', show: sor('indigo', '2', 'egy kis négyzetben a legnagyobb távolság az átló:   √(1<sup>2</sup> + 1<sup>2</sup>) = √2') },
      { say: 'Tehát ennek a két pontnak a távolsága legfeljebb gyök 2. Kész!', show: valasz('A két pont távolsága <b>legfeljebb √2</b>. ✓') },
    ] },
    // 6
    { kicker: 'Teljes indukció', title: '3. feladat: A páratlan számok összege', steps: [
      { say: 'Jöjjön a teljes indukció! Nézd csak: 1. 1 meg 3 az 4. 1 meg 3 meg 5 az 9. Négyzetszámok! Bizonyítsd be, hogy ez mindig így van: az első n páratlan szám összege n négyzete!',
        show: { t: 'feladat', n: 3, szint: 2, forras: SAJAT, html: 'Bizonyítsd be, hogy minden pozitív egész n-re:\n1 + 3 + 5 + … + (2n − 1) = n<sup>2</sup>' } },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'Kezdőlépés: n egyenlő 1. A bal oldal 1, a jobb oldal 1 négyzete, az is 1.', show: sor('green', '1', 'n = 1:      1 = 1<sup>2</sup> ✓') },
      { say: 'Feltevés: k-ra igaz, tehát az első k páratlan szám összege k négyzete.', show: sor('amber', '2', 'Tegyük fel:      1 + 3 + … + (2k − 1) = k<sup>2</sup>') },
      { say: 'Lépés: hozzáadjuk a következő páratlan számot, ez a 2k plusz 1. Az eddigiek összege a feltevés szerint k négyzet.',
        show: lev('1 + … + (2k − 1) + (2k + 1)', 'k<sup>2</sup> + 2k + 1', 'nevezetes azonosság') },
      { say: 'A k négyzet plusz 2k plusz 1 pedig pont k plusz 1 a négyzeten!', show: lev('', '(k + 1)<sup>2</sup>') },
      { say: 'Ezt kellett megkapni k plusz 1-re. Az állítás tehát minden pozitív egész n-re igaz.', show: valasz('Az állítás minden pozitív egész n-re <b>igaz</b>. ✓') },
    ] },
    // 7
    { kicker: 'Teljes indukció', title: '4. feladat: Oszthatóság', steps: [
      { say: 'Negyedik feladat: bizonyítsd be, hogy 4 az n-ediken mínusz 1 minden pozitív egész n-re osztható 3-mal!',
        show: { t: 'feladat', n: 4, szint: 2, forras: SAJAT, html: 'Bizonyítsd be, hogy minden pozitív egész n-re   <b>4<sup>n</sup> − 1 osztható 3-mal</b>!' } },
      { say: 'Segítségül: a k plusz 1-es esetnél csempészd bele a 4 a k-adikon mínusz 1-et!', show: jegyzet('Ötlet:   4<sup>k+1</sup> = 4 · 4<sup>k</sup>,   és keresd benne a (4<sup>k</sup> − 1)-et!') },
      SZUNET(),
    ] },
    // 8
    { kicker: 'Teljes indukció', title: '4. megoldás', steps: [
      { say: 'Kezdőlépés: 4 mínusz 1, az 3. Osztható 3-mal.', show: sor('green', '1', 'n = 1:      4 − 1 = 3 ✓') },
      { say: 'Feltevés: 4 a k-adikon mínusz 1 osztható 3-mal.', show: sor('amber', '2', 'Tegyük fel:   3 osztója (4<sup>k</sup> − 1)-nek') },
      { say: 'Lépés: 4 a k plusz 1-ediken mínusz 1, az 4-szer 4 a k-adikon, mínusz 1.', show: lev('4<sup>k+1</sup> − 1', '4 · 4<sup>k</sup> − 1', '−1 = −4 + 3') },
      { say: 'Most jön a trükk! A mínusz 1 helyett mínusz 4 plusz 3-at írunk. A 4-et kiemelve megjelenik a feltevésünk, és marad még plusz 3.',
        show: [lev('', '4 · 4<sup>k</sup> − 4 + 3', 'a 4 kiemelése'), lev('', '4 · (4<sup>k</sup> − 1) + 3')] },
      { say: 'Az első tag a feltevés miatt osztható 3-mal, a második maga a 3. Tehát az összegük is osztható. Kész!',
        show: valasz('mindkét tag osztható 3-mal   ⟹   az összegük is ✓') },
      { say: 'Ha megvan az indukció, gondolkozz el egy másik úton is: a 4 a 3-nál eggyel nagyobb, a hatványai ezért mindig 1 maradékot adnak 3-mal osztva.',
        show: jegyzet('Másképp: 4 maradéka 1,   ezért 4<sup>n</sup> maradéka is 1') },
    ] },
    // 9
    { kicker: 'Érettségi feladat', title: '5. feladat: Szorzatok összege', steps: [
      { say: 'És most az igazi érettségi feladat, 12 pontért! Vesszük az első k pozitív egész számot, és minden lehetséges párt összeszorzunk. Ezeknek a szorzatoknak az összege S k.',
        show: feladat(5, 3, '2023. október · II. rész, 9. b), c)', 12, `Az 1, 2, 3, …, k számokból (k &gt; 1) az összes lehetséges módon képezzük azokat a kéttényezős szorzatokat, amelyekben az első tényező kisebb, mint a második. A szorzatok összege ${S('k')}.\nb)  Igazolja, hogy   ${S('k+1')} = ${S('k')} + ${tort('k(k + 1)<sup>2</sup>', '2')} !\nc)  Igazolja, hogy minden 1-nél nagyobb egész n-re   ${S('n')} = ${tort('(n − 1)n(n + 1)(3n + 2)', '24')} !`) },
      { say: 'Ijesztőnek tűnik, de bontsuk szét! Először értsük meg, mi az az S k. Például S 3: 1-szer 2, meg 1-szer 3, meg 2-szer 3, az 11.',
        show: sor('cyan', '🔍', `Próba:   ${S('3')} = 1·2 + 1·3 + 2·3 = 11`) },
      SZUNET('Kezdd a b) résszel! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!'),
    ] },
    // 10
    { kicker: 'Érettségi feladat', title: '5. b) megoldás: mi változik?', steps: [
      { say: 'A b) részben azt kell megnézni, mi változik, ha k után a k plusz 1-et is bevesszük. A régi szorzatok mind megmaradnak, ezek összege S k.',
        show: sor('blue', '1', `a régi szorzatok mind megmaradnak:   ${S('k')}`) },
      { say: 'Az újak azok, amelyekben szerepel a k plusz 1: 1-szer k plusz 1, 2-szer k plusz 1, egészen k-szor k plusz 1-ig.',
        show: sor('indigo', '2', 'újak:   1·(k + 1) + 2·(k + 1) + … + k·(k + 1)') },
      { say: 'Emeld ki a k plusz 1-et! A zárójelben 1 meg 2 meg 3, egészen k-ig. Ennek a képletét az előző videóban bizonyítottuk.',
        show: [lev('az újak összege', '(1 + 2 + … + k)(k + 1)', 'összegképlet'), lev('', `${tort('k(k + 1)', '2')} · (k + 1)`)] },
      { say: 'Összeszorozva pont azt kapjuk, amit igazolni kellett.', show: valasz(`${S('k+1')} = ${S('k')} + ${tort('k(k + 1)<sup>2</sup>', '2')} ✓`) },
      { say: 'Ez 4 pont. Kettő jár azért, hogy felírod, milyen új szorzatok jönnek be.', show: pontok('az új szorzatok felírása 2 + kiemelés 1 + összegképlet 1') },
    ] },
    // 11
    { kicker: 'Érettségi feladat', title: '5. c) megoldás: kezdőlépés és feltevés', steps: [
      { say: 'A c) részt teljes indukcióval bizonyítjuk. Vigyázz, itt n 1-nél nagyobb, tehát a kezdőlépés n egyenlő 2!',
        show: jegyzet('n &gt; 1   ⟶   a kezdőlépés <b>n = 2</b>') },
      { ...SZUNET(), show: { ...SZUNET().show, eltunik: true } },
      { say: 'S 2 egyetlen szorzat: 1-szer 2, az 2. A képlet: 1-szer 2-szer 3-szor 8 per 24, az 48 per 24, szintén 2. Stimmel.',
        show: sor('green', '1', `n = 2:      ${S('2')} = 1 · 2 = 2      ${tort('1 · 2 · 3 · 8', '24')} = ${tort('48', '24')} = 2 ✓`) },
      { say: 'Feltevés: valamilyen k-ra igaz a képlet.', show: sor('amber', '2', `Tegyük fel:      ${S('k')} = ${tort('(k − 1)k(k + 1)(3k + 2)', '24')}`) },
      { say: 'És írjuk fel a célt! Minden n helyére k plusz 1-et írunk: k, k plusz 1, k plusz 2, és 3-szor k plusz 1 plusz 2, vagyis 3k plusz 5.',
        show: sor('purple', '🎯', `Cél:      ${S('k+1')} = ${tort('k(k + 1)(k + 2)(3k + 5)', '24')}`) },
    ] },
    // 12
    { kicker: 'Érettségi feladat', title: '5. c) megoldás: az indukciós lépés', steps: [
      { say: 'A b) rész adja a hidat! S k plusz 1 egyenlő S k meg a b) részben kapott tag. S k helyére beírjuk a feltevést.',
        show: lev(S('k+1'), `<span style="white-space:nowrap;font-size:.9em">${tort('(k − 1)k(k + 1)(3k + 2)', '24')} + ${tort('k(k + 1)<sup>2</sup>', '2')}</span>`, 'k(k + 1) kiemelése') },
      { say: 'Ne szorozz szét mindent! Emeld ki a közös tényezőt, a k-szor k plusz 1-et! A második törtet 12-vel bővítjük.',
        show: lev('', `<span style="white-space:nowrap;font-size:.9em">k(k + 1) · ${tort('(k − 1)(3k + 2) + 12(k + 1)', '24')}</span>`, 'összevonás') },
      { say: 'A számláló: 3k négyzet mínusz k mínusz 2, plusz 12k plusz 12. Ez 3k négyzet plusz 11k plusz 10.',
        show: lev('', `k(k + 1) · ${tort('3k<sup>2</sup> + 11k + 10', '24')}`, 'szorzattá alakítás') },
      { say: 'A cél alapján már sejtjük a szorzatalakot: k plusz 2-ször 3k plusz 5. Szorozd vissza, és tényleg kijön!',
        show: sor('green', '✓', '(k + 2)(3k + 5) = 3k<sup>2</sup> + 5k + 6k + 10 = 3k<sup>2</sup> + 11k + 10') },
      { say: 'Megkaptuk a célt, tehát az állítás minden 1-nél nagyobb egész n-re igaz.', show: valasz(`${S('k+1')} = ${tort('k(k + 1)(k + 2)(3k + 5)', '24')} ✓`) },
    ] },
    // 13
    { kicker: 'Érettségi feladat', title: 'Mire jár a pont?', steps: [
      { say: 'Nézzük a c) rész 8 pontját! A kezdőlépésért 1 pont jár. Ne hagyd ki, ez a legkönnyebb pont az egész feladatban!', show: sor('green', '1', 'kezdőlépés (n = 2) ⟶ 1 pont') },
      { say: 'Az indukciós gondolatért, vagyis hogy k-ról k plusz 1-re lépünk, szintén jár pont, akkor is, ha a számolásban elakadsz.', show: sor('amber', '2', 'az indukció elvének leírása ⟶ pont akkor is, ha elakadsz') },
      { say: 'És a legfontosabb: a b) rész állítását a c)-ben akkor is használhatod, ha a b)-t nem sikerült igazolnod!',
        show: kiemelt('purple', 'Vizsgatipp', 'A b) rész állítását a c)-ben <b>akkor is használd</b>, ha a b)-t nem tudtad igazolni!') },
      { say: 'Az útmutató más helyes módszert is elfogad, a teljes indukció csak az egyik út.', show: jegyzet('A feladat szövege is írja: „teljes indukcióval <b>vagy más módszerrel</b>”.') },
    ] },
    // 14
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, ez az emelt szint egyik legnehezebb témája! Skatulyaelvnél nevezd meg a dobozokat, indukciónál pedig írd fel előre a célt.',
        show: [sor('amber', '1', 'Skatulyaelv: mi a doboz, hány van, és hány a tárgy?'), sor('green', '2', 'Indukció: írd fel előre a <b>célt</b> k + 1-re, és emelj ki!')] },
      { say: 'És a házi kihívás! Bizonyítsd be teljes indukcióval: 1-szer 2, meg 2-szer 3, meg 3-szor 4, egészen n-szer n plusz 1-ig, egyenlő n-szer n plusz 1-szer n plusz 2 per 3.',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: SAJAT, html: `Bizonyítsd be, hogy minden pozitív egész n-re:\n1·2 + 2·3 + 3·4 + … + n(n + 1) = ${tort('n(n + 1)(n + 2)', '3')}` } },
      { say: 'Segítségül: a lépésnél a k plusz 1-szer k plusz 2-t emeld ki!', show: jegyzet('Ötlet: emeld ki a (k + 1)(k + 2)-t!') },
      { say: 'Ezzel az emelt szintű halmazok és logika témakör végére értünk. Ügyes voltál, szia!', show: eredmeny('Kész az első témakör emelt szinten is! 🎉') },
    ] },
  ],
};
