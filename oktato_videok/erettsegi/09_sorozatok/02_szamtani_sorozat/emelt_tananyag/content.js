// Érettségi · Emelt szint · 9. Sorozatok · 9.2 Számtani sorozat · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/09-sorozatok/02-szamtani-sorozat (theory.tsx, emelt rész; examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos emelt szintű feladatok a párjában vannak: ../emelt_feladatmegoldas.
// A középszintű tananyagra épül (n-edik tag, összegképlet, számtani közép), azokat nem ismétli.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');

const telj = (e) => ({ ...e, teljes: true });
const a = (i) => `a<sub>${i}</sub>`;
const Sn = (i) => `S<sub>${i}</sub>`;
const N = (x) => `${x}<sup>2</sup>`;

// (n; aₙ) pontok egy egyenesen: a₁ = 2, d = 3
const EGYENES = G.koord({ from: 0, to: 7, lo: -2, hi: 19, w: 640, h: 520, sz: 600, lepesY: 2, xnev: 'n', ynev: 'aₙ',
  gorbek: [{ k: 'e', f: (x) => 3 * x - 1, szin: 'sarga', szag: true, w: 4, from: 0.4, to: 6.6 }],
  pontok: [1, 2, 3, 4, 5, 6].map((n) => ({ k: 'p' + n, x: n, y: 3 * n - 1, latszik: true })) });

// Sₙ a₁ = 29, d = −4 mellett: Sₙ = −2n² + 31n
const PARAB = G.koord({ from: 0, to: 16, lo: -10, hi: 130, w: 640, h: 520, sz: 600, lepesX: 2, lepesY: 20, racs: false, xnev: 'n', ynev: 'Sₙ',
  gorbek: [{ k: 'g', f: (x) => -2 * x * x + 31 * x, szin: 'lila', szag: true, w: 4, from: 0, to: 15.6 }],
  pontok: [...Array.from({ length: 15 }, (_, i) => ({ k: 'p' + (i + 1), x: i + 1, y: -2 * (i + 1) ** 2 + 31 * (i + 1), latszik: true })),
    { k: 'max', x: 8, y: 120, szin: 'piros', cimke: 'S₈ = 120' }],
  vonalak: [{ k: 'cs', x1: 7.75, y1: 0, x2: 7.75, y2: 125, szin: 'piros' }] });

module.exports = {
  id: 'erettsegi_9_2_emelt_szamtani_sorozat',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'Számtani sorozat emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a számtani sorozat emelt szintű videója. A középszintű képletekre építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy derékszögű háromszög három oldala számtani sorozatot alkot. Milyen arányban állnak az oldalai? És ez minden ilyen háromszögre ugyanaz?',
      show: [{ t: 'emoji', e: '📐', at: 0.15 }, { t: 'iras', text: 'a − d,  a,  a + d   derékszögű?', at: 0.4 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A válasz meglepően egyszerű, a videó közepén megmutatom.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a képletek bizonyítása, a számtani közép mint feltétel, az összeg mint n függvénye, és adott tulajdonságú számok összege.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Bizonyítások', szo: 'bizonyítása' }, { html: 'Számtani közép, paraméter', szo: 'feltétel' },
        { html: 'Sₙ mint n függvénye', szo: 'függvénye' }, { html: 'Oszthatóság, összeg', szo: 'tulajdonságú' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.2', title: 'Számtani sorozat emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a számtani sorozat ritkán áll egyedül. Egyenlet, paraméter, geometria vagy szélsőérték kapcsolódik hozzá.', show: kiemelt('purple', 'A sorozat csak a keret', 'Mögötte: másodfokú egyenlet, paraméter, háromszög, szélsőérték.') },
      { say: 'Kérhetik a képletek bizonyítását is. Ez a szóbelin is tétel.', show: sor('blue', '1', 'bizonyítás: az n-edik tag és az összeg képlete') },
      { say: 'Gyakori, hogy az összegből kell visszafejteni a tagot, vagy az összeg legnagyobb értékét kell megkeresni.', show: sor('green', '2', `${a('n')} = ${Sn('n')} − ${Sn('n−1')},   a legnagyobb ${Sn('n')}`) },
      { say: 'És jönnek az „adott tulajdonságú számok”: például mennyi a 3-mal osztható kétjegyű számok összege.', show: sor('amber', '3', 'adott tulajdonságú számok összege, paraméteres feltétel') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'A számtani sorozat egy lineáris függvény', steps: [
      { say: 'Bontsuk ki az n-edik tag képletét: a 1 plusz n mínusz 1-szer d egyenlő d-szer n, plusz a 1 mínusz d. Ez pn plusz q alakú.',
        show: [{ ...A.abra('l', EGYENES, 'az (n; aₙ) pontok egy egyenesen'), bal: true, w: 640 }, sor('blue', '1', `${a('n')} = ${a(1)} + (n − 1)d = <b>d</b> · n + (${a(1)} − d)`)] },
      { say: 'A pontok, n és a n, ezért egy egyenesen vannak, és az egyenes meredeksége éppen d. A pontokat nem kötjük össze: a sorozat csak a pozitív egészeken értelmezett.',
        show: [cs('l', { mutat: ['e'] }), sor('purple', '2', 'meredekség = d,   a pontok <b>nem</b> köthetők össze')] },
      { say: 'Megfordítva is igaz: ha a n egyenlő pn plusz q, akkor a következő taggal vett különbség p, állandó. A számtani sorozatok tehát pontosan a pn plusz q alakú sorozatok.',
        show: eredmeny(`számtani   ⟺   ${a('n')} = pn + q`) },
      { say: 'Ebből látszik, miért határoz meg két tag egy számtani sorozatot: két pont meghatároz egy egyenest.', show: jegyzet('Két tag = két pont ⟶ egy egyenes ⟶ az egész sorozat.') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'Az n-edik tag képlete teljes indukcióval', steps: [
      { say: 'Állítás: ha a sorozat számtani d differenciával, akkor minden pozitív egész n-re a n egyenlő a 1 plusz n mínusz 1-szer d. A „láthatóan így megy tovább” nem bizonyítás.',
        show: kiemelt('purple', 'Tétel', `Ha (${a('n')}) számtani sorozat d differenciával, akkor minden n ∈ ℕ⁺ esetén ${a('n')} = ${a(1)} + (n − 1)d.`) },
      { say: 'Az első lépés: n egyenlő 1-re a 1 plusz 0-szor d, az a 1. Igaz.', show: sor('blue', '1', `n = 1:   ${a(1)} + 0 · d = ${a(1)} ✓`) },
      { say: 'Az öröklődés: tegyük fel, hogy valamely k-ra igaz, a k egyenlő a 1 plusz k mínusz 1-szer d.', show: sor('blue', '2', `feltevés:   ${a('k')} = ${a(1)} + (k − 1)d`) },
      { say: 'A definíció szerint a k plusz 1 egyenlő a k plusz d. Ide beírjuk a feltevést: a 1 plusz k mínusz 1-szer d plusz d, az a 1 plusz k-szor d. Éppen a képlet k plusz 1-re.',
        show: sor('green', '3', `${a('k+1')} = ${a('k')} + d = ${a(1)} + (k − 1)d + d = ${a(1)} + ((k + 1) − 1)d ✓`) },
      { say: 'A teljes indukció elve szerint tehát minden pozitív egészre igaz. A módszert az 1.4-es emelt videóban részletesen láttad.', show: eredmeny('A teljes indukció elve szerint minden n-re igaz. ■') },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: 'Az összegképlet kétszeri felírással', steps: [
      { say: 'Állítás: az első n tag összege a 1 plusz a n osztva 2-vel, szorozva n-nel. Gauss ötletét írjuk fel általánosan: az összeget előre és visszafelé.',
        show: sor('blue', '1', `${Sn('n')} = ${a(1)} + ${a(2)} + … + ${a('n−1')} + ${a('n')}<br>${Sn('n')} = ${a('n')} + ${a('n−1')} + … + ${a(2)} + ${a(1)}`) },
      { say: 'Az i-edik helyen egymás alatt a i és a n plusz 1 mínusz i áll. Az összegük az n-edik tag képletével 2a 1 plusz n mínusz 1-szer d.',
        show: sor('purple', '2', `${a('i')} + ${a('n+1−i')} = (${a(1)} + (i − 1)d) + (${a(1)} + (n − i)d) = 2${a(1)} + (n − 1)d`) },
      { say: 'A lényeg: ez nem függ i-től! Minden oszlop összege ugyanannyi, éppen a 1 plusz a n.', show: sor('green', '3', `minden oszlop: 2${a(1)} + (n − 1)d = ${a(1)} + ${a('n')}`) },
      { say: 'n ilyen oszlop van, ezért 2S n egyenlő n-szer a 1 plusz a n. Osztva 2-vel kész a tétel.', show: eredmeny(`2${Sn('n')} = n(${a(1)} + ${a('n')})   ⟹   ${Sn('n')} = ${tort(`${a(1)} + ${a('n')}`, '2')} · n   ■`) },
      { say: 'A szóbelin mondd ki a tételt pontosan, feltétellel és állítással, és mondj hozzá egy alkalmazást. Az összeget teljes indukcióval is bizonyíthatod, de ez rövidebb.', show: jegyzet('Szóbeli: definíció + pontos kimondás + bizonyítás + alkalmazás.') },
    ] },
    // 6
    { kicker: 'Feltétel', title: 'Számtani közép: akkor és csak akkor', steps: [
      { say: 'Három szám, x, y, z, ebben a sorrendben akkor és csak akkor alkot számtani sorozatot, ha a középső a két szélső átlaga, vagyis 2y egyenlő x plusz z.',
        show: kiemelt('purple', 'Feltétel', 'x, y, z (ebben a sorrendben) számtani sorozat   ⟺   2y = x + z') },
      { say: 'Mindkét irány igaz: 2y egyenlő x plusz z pontosan akkor, ha y mínusz x egyenlő z mínusz y. Ezért ezt egyenletként használhatod.', show: sor('blue', '1', '2y = x + z   ⟺   y − x = z − y') },
    ] },
    // 7
    { kicker: 'Feltétel', title: 'Számtani közép: egy egyenlet', steps: [
      { say: 'Példa: melyik x esetén alkot számtani sorozatot az x plusz 1, az x négyzet és a 3x plusz 5? A középső kétszerese a két szélső összege: 2x négyzet egyenlő x plusz 1, plusz 3x plusz 5. Összevonva a jobb oldal 4x plusz 6.',
        show: [sor('blue', '•', `x + 1,   ${N('x')},   3x + 5:   x = ?`), lev(`2${N('x')}`, '(x + 1) + (3x + 5)', 'összevonás'), lev(`2${N('x')}`, '4x + 6', '− 4x − 6,   majd : 2')] },
      { say: 'Nullára rendezek, és osztok 2-vel: x négyzet mínusz 2x mínusz 3 egyenlő nulla. Megoldóképlet: 2 plusz-mínusz gyök alatt 4 plusz 12, per 2. A gyökjel alatt 16, a gyöke 4.', show: [lev(`${N('x')} − 2x − 3`, '0', 'megoldóképlet'), lev('x<sub>1,2</sub>', `${tort('2 ± √(4 + 12)', '2')} = ${tort('2 ± 4', '2')}`)] },
      { say: 'A gyökök: x egyenlő 3, vagy x egyenlő mínusz 1.', show: [lev('x<sub>1</sub>', '3'), lev('x<sub>2</sub>', '−1')] },
      { say: 'Ellenőrzés: x egyenlő 3-ra 4, 9, 14, a differencia 5. x egyenlő mínusz 1-re 0, 1, 2, a differencia 1. Mindkettő jó!',
        show: [sor('green', '✓', 'x = 3: 4, 9, 14 (d = 5) ✓      x = −1: 0, 1, 2 (d = 1) ✓'), jegyzet('Ha a feladat növő vagy csökkenő sorozatot kér, a gyököket szűrni kell!')] },
    ] },
    // 8
    { kicker: 'Geometria', title: 'A videó eleji fejtörő: háromszögek', steps: [
      { say: 'Ha egy háromszög szögei számtani sorozatot alkotnak, írd őket így: béta mínusz delta, béta, béta plusz delta. Az összegük 180 fok. A delta kiesik, 3 béta egyenlő 180 fok.',
        show: [lev('(β − δ) + β + (β + δ)', '180°', 'összevonás'), lev('3β', '180°', ': 3')] },
      { say: 'Osztok 3-mal: béta egyenlő 60 fok. A középső szög tehát mindig 60 fok, bármi legyen a többi adat.', show: [lev('β', '60°'), eredmeny('A középső szög mindig 60°.')] },
    ] },
    // 9
    { kicker: 'Geometria', title: 'A videó eleji fejtörő: a derékszögű háromszög', steps: [
      { say: 'És itt a videó eleji kérdés! Egy derékszögű háromszög oldalai: a mínusz d, a, a plusz d, ahol d pozitív, és a leghosszabb az átfogó. Írjuk fel a Pitagorasz-tételt!',
        show: lev(`${N('(a − d)')} + ${N('a')}`, N('(a + d)'), 'zárójelbontás', { tone: 'purple' }) },
      { say: 'Kibontva: a négyzet mínusz 2ad plusz d négyzet plusz a négyzet egyenlő a négyzet plusz 2ad plusz d négyzet. Kivonok a négyzetet és d négyzetet, hozzáadok 2ad-t: a négyzet egyenlő 4ad.',
        show: [lev(`${N('a')} − 2ad + ${N('d')} + ${N('a')}`, `${N('a')} + 2ad + ${N('d')}`, `− ${N('a')} − ${N('d')} + 2ad`, { tone: 'purple' }), lev(N('a'), '4ad', ': a   (a ≠ 0)', { tone: 'purple' })] },
      { say: 'Az a nem nulla, tehát oszthatok vele: a egyenlő 4d.', show: lev('a', '4d', null, { tone: 'purple' }) },
      { say: 'Az oldalak tehát 3d, 4d és 5d. Minden ilyen háromszög hasonló a 3, 4, 5 oldalú háromszöghöz!', show: [sor('purple', '•', 'oldalak:   a − d = 3d,   a = 4d,   a + d = 5d'), valasz('Az oldalak aránya mindig <b>3 : 4 : 5</b>.')] },
    ] },
    // 10
    { kicker: 'Az összeg', title: 'Sₙ mint n másodfokú függvénye', steps: [
      { say: 'Bontsuk ki a második összegképletet! d per 2-szer n négyzet, plusz a 1 mínusz d per 2, szorozva n-nel.',
        show: eredmeny(`${Sn('n')} = ${tort(`2${a(1)} + (n − 1)d`, '2')} · n = ${tort('d', '2')}${N('n')} + (${a(1)} − ${tort('d', '2')})n`) },
      { say: 'Ha d nem nulla, ez n-nek másodfokú függvénye, és nincs benne konstans tag.', show: sor('blue', '1', `${Sn('n')} = A${N('n')} + Bn   alakú,   <b>konstans tag nélkül</b>`) },
      { say: 'Megfordítva: ha az összeg minden n-re A n négyzet plusz Bn alakú, akkor a sorozat számtani, és a differencia 2A.', show: kiemelt('purple', 'Megfordítás', `${Sn('n')} = A${N('n')} + Bn minden n-re   ⟹   (${a('n')}) számtani,   d = 2A`) },
      { say: 'Hogyan kapod meg a tagot az összegekből? Az n-edik tag az első n tag összege mínusz az első n mínusz 1 tag összege. Az első tag pedig maga S 1.',
        show: eredmeny(`${a(1)} = ${Sn(1)},      ${a('n')} = ${Sn('n')} − ${Sn('n−1')}   (n ≥ 2)`) },
      { say: 'Vigyázz: az S n mínusz S n mínusz 1 képlet n egyenlő 1-re nem használható, mert S nulla nincs értelmezve. Az első tagot mindig külön ellenőrizd!', show: jegyzet(`n = 1-re külön: ${a(1)} = ${Sn(1)}!`) },
    ] },
    // 11
    { kicker: 'Az összeg', title: 'Tag az összegekből: két példa', steps: [
      { say: 'Egy sorozat első n tagjának összege S n egyenlő 2n négyzet mínusz 7n. Számtani-e?', show: sor('blue', '❓', `${Sn('n')} = 2${N('n')} − 7n.   Számtani?`) },
      { say: 'n legalább 2 esetén: 2n négyzet mínusz 7n, mínusz zárójelben 2-szer n mínusz 1 a négyzeten mínusz 7-szer n mínusz 1. A zárójel kibontva 2n négyzet mínusz 11n plusz 9. Kivonom, és 4n mínusz 9 marad.',
        show: [lev(a('n'), `2${N('n')} − 7n − [2${N('(n − 1)')} − 7(n − 1)]`, 'n ≥ 2'), lev('', `2${N('n')} − 7n − (2${N('n')} − 11n + 9)`), lev('', '4n − 9')] },
      { say: 'Az első tag: S 1 egyenlő 2 mínusz 7, az mínusz 5. A 4n mínusz 9 képlet n egyenlő 1-re szintén mínusz 5-öt ad. Tehát minden n-re a n egyenlő 4n mínusz 9: számtani, d egyenlő 4.',
        show: [sor('green', '1', `${a(1)} = ${Sn(1)} = −5 = 4 · 1 − 9 ✓   ⟶   számtani,   d = 4`), sor('green', '✓', 'Ellenőrzés: −5, −1, 3, 7: összegek −5, −6, −3, 4 = 2n² − 7n ✓')] },
      { say: 'Ha viszont van konstans tag, például S n egyenlő n négyzet plusz 4n plusz 1, akkor az első tag 6, a második 7, a harmadik 9. A különbségek 1 és 2: nem számtani.',
        show: sor('red', '2', `${Sn('n')} = ${N('n')} + 4n + 1:   ${a(1)} = 6,   ${a(2)} = 7,   ${a(3)} = 9   ⟶   <b>nem</b> számtani ✗`) },
      { say: 'A konstans tag csak az első tagot rontja el: n legalább 2-re a tagok még szabályosak. Ezért kell az első tagot külön megnézni.', show: jegyzet('A konstans tag az első tagot „rontja el”.') },
    ] },
    // 12
    { kicker: 'Szélsőérték', title: 'A legnagyobb összeg', steps: [
      { say: 'Egy csökkenő számtani sorozat első tagja 29, a differenciája mínusz 4. Melyik n-re legnagyobb az összeg?',
        show: [{ ...A.abra('p', PARAB, 'az összegek pontjai egy lefelé nyíló parabolán'), bal: true, w: 640 }, sor('blue', '❓', `${a(1)} = 29,  d = −4:   max ${Sn('n')} = ?`)] },
      { say: 'Az első módszer: az összeg addig nő, amíg pozitív tagot adunk hozzá. Az n-edik tag 33 mínusz 4n. Mikor pozitív? Hozzáadok 4n-t, osztok 4-gyel: 8,25 nagyobb, mint n. Az utolsó pozitív tag a 8., az értéke 1.',
        show: [lev('33 − 4n', '0', '+ 4n', { jel: '&gt;' }), lev('33', '4n', ': 4', { jel: '&gt;' }), lev('8,25', 'n', `${a(8)} = 1,  ${a(9)} = −3`, { jel: '&gt;' })] },
      { say: 'A második módszer: S n egyenlő mínusz 2n négyzet plusz 31n, egy lefelé nyíló parabola. A csúcs 31 per 4-nél, 7,75-nél van.',
        show: [cs('p', { mutat: ['g', 'cs'] }), sor('purple', '1', `${Sn('n')} = −2${N('n')} + 31n,   csúcs: n = ${tort('31', '4')} = 7,75`)] },
      { say: 'A 7,75 nem egész, ezért a két szomszédos egészet hasonlítjuk össze: S 7 egyenlő 119, S 8 egyenlő 120. A maximum 120, n egyenlő 8-nál.',
        show: [cs('p', { mutat: ['max'] }), sor('green', '2', `${Sn(7)} = 119,   ${Sn(8)} = 120   ⟶   max: ${Sn(8)} = 120`)] },
      { say: 'Ha valamelyik tag éppen nulla, két helyen is maximális az összeg. Például 28-cal kezdve a 8. tag 0, és S 7 egyenlő S 8.', show: jegyzet(`Ha egy tag 0: két n-nél is maximális (pl. ${a(1)} = 28, d = −4: ${Sn(7)} = ${Sn(8)} = 112).`) },
    ] },
    // 13
    { kicker: 'Egyenlet', title: 'Ha az összegből kell az n', steps: [
      { say: 'Egy számtani sorozat első tagja mínusz 10, a differenciája 3. Az első hány tag összege 78?', show: sor('blue', '❓', `${a(1)} = −10,  d = 3:   ${Sn('n')} = 78,   n = ?`) },
      { say: 'A második alakkal: mínusz 20 plusz 3-szor n mínusz 1, osztva 2-vel, szorozva n-nel egyenlő 78. Szorzok 2-vel, a számlálóban összevonok: 3n mínusz 23, szorozva n-nel, egyenlő 156.',
        show: [lev(`${tort('2 · (−10) + 3(n − 1)', '2')} · n`, '78', '· 2'), lev('(3n − 23) · n', '156', 'zárójelbontás,  − 156')] },
      { say: 'Nullára rendezve 3n négyzet mínusz 23n mínusz 156 egyenlő nulla. A gyökjel alatt 529 plusz 1872, az 2401, a gyöke 49.', show: [lev(`3${N('n')} − 23n − 156`, '0', 'megoldóképlet'), lev('n<sub>1,2</sub>', `${tort('23 ± √(529 + 1872)', '6')} = ${tort('23 ± 49', '6')}`)] },
      { say: 'A gyökök 12 és mínusz 13 harmad. Csak a 12 lehet tagszám.', show: [lev('n<sub>1</sub>', '12'), lev('n<sub>2</sub>', `−${tort('13', '3')}`, 'nem tagszám')] },
      { say: 'Ellenőrzés: a 12. tag mínusz 10 plusz 33, az 23. Mínusz 10 plusz 23 az 13, a fele 6,5, szorozva 12-vel: 78.', show: sor('green', '✓', `Ellenőrzés: ${a(12)} = 23,   ${Sn(12)} = ${tort('−10 + 23', '2')} · 12 = 78 ✓`) },
      { say: 'Néha mindkét gyök jó! A 20-szal kezdődő, mínusz 2 differenciájú sorozatnál az összeg n-szer 21 mínusz n. Ez 110, ha n 10 vagy 11. A 11. tag ugyanis 0. Ilyenkor mindkét választ meg kell adni.',
        show: jegyzet(`${a(1)} = 20, d = −2: ${Sn('n')} = n(21 − n) = 110 ⟶ n = 10 <b>vagy</b> n = 11 (mert ${a(11)} = 0)`) },
    ] },
    // 14
    { kicker: 'Oszthatóság', title: 'Adott tulajdonságú számok összege', steps: [
      { say: 'Mennyi a 3-mal osztható kétjegyű számok összege? Ezek számtani sorozatot alkotnak, a differencia 3. Elég három adat: az első, az utolsó és a darabszám.', show: sor('blue', '1', 'első: 12,   utolsó: 99,   lépésköz: 3') },
      { say: 'A darabszám: 99 mínusz 12, az 87, osztva 3-mal 29 lépés. A tagok száma ennél eggyel több: 30.', show: sor('blue', '2', `n = ${tort('99 − 12', '3')} + 1 = 29 + 1 = 30`) },
      { say: 'Az összeg: 12 plusz 99 az 111, a fele 55,5, szorozva 30-cal: 1665.', show: sor('purple', '3', `${Sn(30)} = ${tort('12 + 99', '2')} · 30 = 1665`) },
      { say: 'A 3-mal nem osztható kétjegyűek nem alkotnak számtani sorozatot. De az összegük kijön különbségként: az összes kétjegyű szám összege 4905, ebből levonjuk az 1665-öt: 3240.',
        show: sor('green', '4', `nem oszthatók: ${tort('10 + 99', '2')} · 90 − 1665 = 4905 − 1665 = 3240`) },
      { say: 'Maradékos feltétel is megy: az 5-tel osztva 2 maradékot adó számok 1 és 100 között 2, 7, 12, és így tovább 97-ig. Ez 20 szám, az összegük 990.',
        show: [sor('amber', '5', `2, 7, …, 97:   n = ${tort('97 − 2', '5')} + 1 = 20,   ${Sn(20)} = ${tort('2 + 97', '2')} · 20 = 990`), jegyzet('Darabszám = lépések száma + 1!')] },
    ] },
    // 15
    { kicker: 'Paraméter', title: 'Egyenlet gyökei számtani sorozatban', steps: [
      { say: 'Az x négyzet mínusz 12x plusz c egyenlő nulla egyenletnek két valós gyöke van, x 1 kisebb x 2-nél. Melyik c esetén alkot x 1, x 2 és 15 ebben a sorrendben számtani sorozatot?',
        show: sor('blue', '❓', `${N('x')} − 12x + c = 0,   x<sub>1</sub> < x<sub>2</sub>:   x<sub>1</sub>, x<sub>2</sub>, 15 számtani sorozat.   c = ?`) },
      { say: 'Két feltételünk van. A Viète-formula szerint a gyökök összege 12. A számtani közép miatt 2x 2 egyenlő x 1 plusz 15.', show: sor('blue', '•', `Viète: x<sub>1</sub> + x<sub>2</sub> = 12          számtani közép: 2x<sub>2</sub> = x<sub>1</sub> + 15`) },
      { say: 'Az első egyenletből x 1 egyenlő 12 mínusz x 2. Ezt beírom a másodikba: 2x 2 egyenlő 12 mínusz x 2, plusz 15. Hozzáadok x 2-t: 3x 2 egyenlő 27.', show: [lev('2x<sub>2</sub>', '(12 − x<sub>2</sub>) + 15', '+ x<sub>2</sub>', { tone: 'purple' }), lev('3x<sub>2</sub>', '27', ': 3', { tone: 'purple' })] },
      { say: 'Osztok 3-mal: x 2 egyenlő 9. Akkor x 1 egyenlő 12 mínusz 9, az 3.', show: [lev('x<sub>2</sub>', '9', null, { tone: 'purple' }), lev('x<sub>1</sub>', '12 − 9 = 3', null, { tone: 'purple' })] },
      { say: 'A c a gyökök szorzata: 3-szor 9, az 27.', show: lev('c', `x<sub>1</sub> · x<sub>2</sub> = 3 · 9 = 27`, 'Viète', { uj: true, tone: 'purple' }) },
      { say: 'Ellenőrzés: x négyzet mínusz 12x plusz 27 gyökei 3 és 9, és 3, 9, 15 valóban számtani sorozat, a differencia 6.',
        show: [sor('green', '✓', `Ellenőrzés: ${N('x')} − 12x + 27 = (x − 3)(x − 9);   3, 9, 15: d = 6 ✓`), valasz('c = <b>27</b>')] },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy sorozat első n tagjának összege minden n-re 5n mínusz n négyzet. Az a) részben igazold, hogy számtani, és add meg az első tagot és a differenciát! A b) részben: melyik n-re legnagyobb az összeg? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `Egy sorozat első n tagjának összege minden pozitív egész n-re ${Sn('n')} = 5n − ${N('n')}.\na)  Igazold, hogy a sorozat számtani! Add meg ${a(1)}-et és d-t!\nb)  Melyik n esetén a legnagyobb ${Sn('n')}?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'Az a) részben: n legalább 2-re a n egyenlő S n mínusz S n mínusz 1. Az S n mínusz 1-ben n helyére n mínusz 1-et írok: 5-ször n mínusz 1, mínusz n mínusz 1 a négyzeten, kibontva mínusz n négyzet plusz 7n mínusz 6. Kivonom, és 6 mínusz 2n marad.',
        show: [lev(Sn('n−1'), `5(n − 1) − ${N('(n − 1)')}`, 'n ≥ 2'), lev('', `−${N('n')} + 7n − 6`), lev(a('n'), `5n − ${N('n')} − (−${N('n')} + 7n − 6)`, `${Sn('n')} − ${Sn('n−1')}`, { uj: true }), lev('', '6 − 2n')] },
      { say: 'Az első tag: S 1 egyenlő 4, és a 6 mínusz 2n képlet n egyenlő 1-re is 4. Tehát minden n-re 6 mínusz 2n: számtani, az első tag 4, a differencia mínusz 2.', show: sor('blue', '→', `${a(1)} = ${Sn(1)} = 4 = 6 − 2 ✓   ⟶   ${a(1)} = 4,   d = −2`) },
      { say: 'A b) részben a tagok: 4, 2, 0, mínusz 2. A harmadik tag éppen 0! Ezért az összeg n egyenlő 2-nél és 3-nál is 6, ez a legnagyobb.',
        show: [sor('purple', 'b', `4, 2, 0, −2, …:   ${Sn(2)} = ${Sn(3)} = 6`), valasz(`a) ${a(1)} = <b>4</b>, d = <b>−2</b>      b) n = <b>2</b> és n = <b>3</b> (${Sn('n')} = 6)`)] },
      { say: 'Ha csak az egyik n-et adtad meg, a válaszod hiányos. A parabola csúcsa 2,5-nél van, pont a 2 és a 3 között félúton.', show: jegyzet('Csúcs: n = 2,5 ⟶ a 2 és a 3 ugyanolyan messze van: mindkettő jó!') },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A számtani sorozat egy lineáris függvény a pozitív egészeken: a n egyenlő pn plusz q.', show: sor('blue', '1', `${a('n')} = pn + q   ⟺   számtani,  d = p`) },
      { say: 'Az n-edik tag képletét teljes indukcióval, az összegképletet kétszeri felírással bizonyítod.', show: sor('purple', '2', 'bizonyítás: indukció (n-edik tag),  kétszeri felírás (összeg)') },
      { say: 'Három szám akkor és csak akkor számtani sorozat, ha 2y egyenlő x plusz z. Ez egyenlet paraméterhez, geometriához.', show: sor('green', '3', '2y = x + z;   szögek: a középső 60°;   derékszögű: 3 : 4 : 5') },
      { say: 'Az összeg A n négyzet plusz Bn alakú. A tag az összegekből S n mínusz S n mínusz 1, de az első tagot külön ellenőrizd. A legnagyobb összeg az utolsó pozitív tagnál van.',
        show: sor('amber', '4', `${Sn('n')} = A${N('n')} + Bn,   ${a('n')} = ${Sn('n')} − ${Sn('n−1')},   max: az utolsó pozitív tagig`) },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
