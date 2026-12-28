// Érettségi · 12. Trigonometria · 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/12-trigonometria/01-derekszogu-haromszog (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak121.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, fej, tabla, SZUNET, lev } = require('../../../../engine/elemek');
const D = require('../abrak121');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const AB = D.AB;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const F38 = D.harom({ b: 14, a: 14 * D.tg(38), alfa: '38°', also: '14 cm', jobb: 'a', atfogo: 'c', c: { also: 'kek', jobb: 'piros', atfogo: 'zold' } });
const F912 = D.harom({ b: 12, a: 9, alfa: 'α', beta: 'β', also: '12 cm', jobb: '9 cm', atfogo: '15 cm', rejt: ['atfogo'], c: { atfogo: 'piros' } });
const F40 = D.harom({ b: 25 * D.cos(40), a: 25 * D.sin(40), alfa: '40°', also: 'b = ?', jobb: 'a = ?', atfogo: '25 cm', sz: 560, c: { also: 'piros', jobb: 'piros', atfogo: 'kek' } });

module.exports = {
  id: 'erettsegi_12_1_derekszogu_haromszog',
  course: 'Érettségi · 12. Trigonometria',
  lesson: 'Hegyesszögek szögfüggvényei',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a szinusz, a koszinusz és a tangens következik: velük szögből oldalt, oldalból szöget számolsz.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Egy hegyi úton ez áll a táblán: 12 százalékos emelkedő. Szerinted hány fokos az a lejtő? 12 fokos? Vagy a 90 fok 12 százaléka?',
      show: [{ t: 'emoji', e: '⛰️', at: 0.15 }, { t: 'iras', text: '12%-os emelkedő = hány fok?', at: 0.4 }] },
    { say: 'Előre elárulom: egyik sem! Tippelj, és a videóban kiszámoljuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mi a szinusz, a koszinusz és a tangens, mik a nevezetes szögek, hogyan számolsz oldalt és szöget, és mi az az emelkedési szög.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Szinusz, koszinusz, tangens', szo: 'szinusz' },
        { html: 'Nevezetes szögek', szo: 'nevezetes' },
        { html: 'Oldal és szög számítása', szo: 'oldalt' },
        { html: 'Emelkedési és lejtési szög', szo: 'emelkedési' }] } },
    { say: 'Füzetet, számológépet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 12. Trigonometria · 12.1', title: 'Hegyesszögek szögfüggvényei', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A derékszögű háromszög szögfüggvényei szinte minden évben ott vannak a középszintű feladatsorban.', show: kiemelt('blue', 'Biztos pontforrás', 'Az elmúlt 13 középszintű feladatsorból 11-ben szerepelt.') },
      { say: 'Az első részben rövid kérdés: számíts ki egy oldalt vagy egy szöget egy derékszögű háromszögben.', show: sor('green', '1', 'I. rész: egy befogó vagy egy szög kiszámítása – 3–4 pont') },
      { say: 'A második részben egy nagyobb feladat része: egy torony árnyéka, egy lépcsőkorlát, egy trapéz vagy egy rombusz szöge.', show: sor('purple', '2', 'II. rész: torony, korlát, trapéz, rombusz – 2–6 pont') },
      { say: 'A Pitagorasz-tétel csak oldalakból számol oldalt. A szögfüggvény összeköti az oldalakat és a szögeket: ez a nagy újdonság.', show: sor('amber', '💡', 'Pitagorasz: oldal ⟷ oldal      szögfüggvény: <b>oldal ⟷ szög</b>') },
      { say: 'A leggyakoribb hiba, hogy rossz szögfüggvényt választasz. Erre lesz egy háromlépéses recepted!', show: jegyzet('Rossz szögfüggvény = rossz eredmény: jöjjön a recept!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Hogy hívják az oldalakat?', steps: [
      { say: 'Itt egy derékszögű háromszög. A C csúcsnál van a derékszög, az A-nál lévő hegyesszöget jelölje alfa.',
        show: AB('h', D.oldalak(), 'derékszögű háromszög, C-nél derékszög, A-nál az α szög', 620) },
      { say: 'A derékszöggel szemben van a leghosszabb oldal: az átfogó. Ez mindig ugyanaz.', show: [cs('h', { mutat: ['atf'] }), sor('red', 'c', '<b>átfogó</b>: a derékszöggel szemben')] },
      { say: 'Az alfával szemben lévő befogó a szemközti befogó. Nem is ér hozzá az alfához!', show: [cs('h', { mutat: ['szem'] }), sor('blue', 'a', '<b>szemközti</b> befogó: nem ér hozzá α-hoz')] },
      { say: 'A másik befogó az alfa szára: ez a melletti befogó.', show: [cs('h', { mutat: ['mell'] }), sor('green', 'b', '<b>melletti</b> befogó: az α egyik szára')] },
      { say: 'Vigyázz! Ha a másik hegyesszöget, a bétát nézed, a két befogó szerepet cserél. Az átfogó marad.',
        show: [cs('h', { rejt: ['szem', 'mell'], mutat: ['beta', 'szemb+mellb'] }), sor('amber', '!', 'β-hoz nézve a két befogó <b>helyet cserél</b>')] },
      { say: 'Ezért először mindig jelöld meg az ábrán, melyik szögről beszélsz!', show: telj(jegyzet('Először a szög, aztán az oldalak neve!')) },
    ] },
    // 4
    { kicker: 'Definíció', title: 'Szinusz, koszinusz, tangens', steps: [
      { say: 'Három hányadost nézünk. Az első a szinusz: a szemközti befogó osztva az átfogóval.',
        show: [AB('h', D.oldalak({ jel: true }), 'derékszögű háromszög a, b, c oldallal és α szöggel', 620), cs('h', { mutat: ['szem', 'atf'] }), sor('blue', '1', `sin α = ${tort('szemközti', 'átfogó')} = ${tort('a', 'c')}`)] },
      { say: 'A koszinusz: a melletti befogó osztva az átfogóval.', show: [cs('h', { rejt: ['szem'], mutat: ['mell'] }), sor('green', '2', `cos α = ${tort('melletti', 'átfogó')} = ${tort('b', 'c')}`)] },
      { say: 'A tangens: a szemközti befogó osztva a melletti befogóval. Ebben nincs átfogó.', show: [cs('h', { rejt: ['atf'], mutat: ['szem'] }), sor('purple', '3', `tg α = ${tort('szemközti', 'melletti')} = ${tort('a', 'b')}`)] },
      { say: 'Az átfogó a leghosszabb oldal. Ezért hegyesszög szinusza és koszinusza mindig 0 és 1 közé esik. A tangens viszont lehet 1-nél nagyobb is.',
        show: sor('amber', '!', '0 &lt; sin α &lt; 1,   0 &lt; cos α &lt; 1,   tg α &gt; 0') },
      { say: 'Ha neked 1-nél nagyobb szinusz jön ki, biztosan fordítva osztottál!', show: telj(jegyzet('sin α = 1,25? Felcserélted a számlálót és a nevezőt!')) },
    ] },
    // 5
    { kicker: 'Miért működik?', title: 'Csak a szög számít, a méret nem', steps: [
      { say: 'Miért beszélhetünk egy szög szinuszáról, ha a háromszög lehet kicsi és nagy is? Itt egy 3 és 5 centis oldallal rendelkező háromszög. A 3 per 5 az 0,6.',
        show: [AB('s', D.hasonlok(), 'három hasonló derékszögű háromszög közös α szöggel', 640), sor('amber', '1', `sin α = ${tort(3, 5)} = 0,6`)] },
      { say: 'Most nagyítsd kétszeresére! 6 per 10, ez is 0,6.', show: [cs('s', { mutat: ['h2'] }), sor('blue', '2', `sin α = ${tort(6, 10)} = 0,6`)] },
      { say: 'És háromszorosára: 9 per 15, megint 0,6.', show: [cs('s', { mutat: ['h3'] }), sor('green', '3', `sin α = ${tort(9, 15)} = 0,6`)] },
      { say: 'Ezek a háromszögek hasonlók, mert a szögeik egyenlők. A hasonló háromszögek oldalainak aránya ugyanaz, tehát a szinusz csak a szögtől függ.',
        show: sor('purple', '💡', 'egyenlő szögek ⟶ hasonló ⟶ egyenlő arányok') },
      { say: 'Ezért tudja a számológéped minden szög szinuszát, koszinuszát és tangensét.', show: telj(eredmeny('sin α, cos α, tg α csak az α szögtől függ')) },
    ] },
    // 6
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Egy derékszögű háromszög befogói 9 és 12 centi. Az alfa a 9 centis oldallal szemben van. Add meg az alfa és a béta szinuszát, koszinuszát és tangensét! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'Egy derékszögű háromszög befogói 9 cm és 12 cm. Az α a 9 cm-es oldallal szemben van, a másik hegyesszög β.\nAdd meg mindkét hegyesszög szinuszát, koszinuszát és tangensét!' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 7
    { kicker: 'Gyakorlás', title: 'Megoldás: a 9, 12, 15-ös háromszög', steps: [
      { say: 'Először kell az átfogó. Pitagorasz-tétellel: c négyzet egyenlő 9 a négyzeten plusz 12 a négyzeten. 81 plusz 144, az 225. Gyököt vonok, és mivel c pozitív, c egyenlő 15.',
        show: [AB('k', F912, 'derékszögű háromszög 9 és 12 cm-es befogóval', 600), cs('k', { mutat: ['atfogo'] }), lev(N('c'), `${N(9)} + ${N(12)}`), lev(N('c'), '225', '√   (c &gt; 0)'), lev('c', '15 cm')] },
      { say: 'Az alfához a 9 a szemközti, a 12 a melletti. A szinusz 9 per 15, a koszinusz 12 per 15, a tangens 9 per 12.',
        show: sor('purple', 'α', `sin α = ${tort(3, 5)}    cos α = ${tort(4, 5)}    tg α = ${tort(3, 4)}`) },
      { say: 'A bétánál csere: a 12 a szemközti, és a 9 a melletti.', show: sor('green', 'β', `sin β = ${tort(4, 5)}    cos β = ${tort(3, 5)}    tg β = ${tort(4, 3)}`) },
      { say: 'Vedd észre: az alfa szinusza a béta koszinusza. A két hegyesszög összege 90 fok, ezért ez mindig így van.',
        show: sor('amber', '💡', 'sin α = cos β,   mert β = 90° − α') },
      { say: 'Például a 20 fok szinusza ugyanannyi, mint a 70 fok koszinusza.', show: telj(eredmeny('sin α = cos(90° − α)        sin 20° = cos 70°')) },
    ] },
    // 8
    { kicker: 'Nevezetes szögek', title: '45°: a négyzet fele', steps: [
      { say: 'Három szögnél nem kell számológép. Az elsőhöz rajzolj egy 1 egység oldalú négyzetet!', show: AB('n', D.negyzetFele(), 'egységnyi oldalú négyzet', 520) },
      { say: 'Húzd be az átlót! Pitagorasz szerint 1 meg 1 az 2, tehát az átló gyök 2.', show: [cs('n', { mutat: ['atl'] }), sor('red', '1', `átló = √(${N(1)} + ${N(1)}) = √2`)] },
      { say: 'Az átló felezi a derékszöget: a fél négyzet hegyesszögei 45 fokosak.', show: [cs('n', { mutat: ['fel'] }), sor('purple', '2', 'fél négyzet: 45°, 45°, 90°')] },
      { say: 'A szinusz és a koszinusz is 1 per gyök 2. Ezt gyök 2-vel bővítve gyök 2 per 2-ként írjuk, ez körülbelül 0,707.',
        show: sor('blue', '3', `sin 45° = cos 45° = ${tort(1, '√2')} = ${tort('√2', 2)} ≈ 0,707`) },
      { say: 'A tangens 1 per 1, vagyis pontosan 1. Jegyezd meg: 45 foknál a két befogó egyenlő.', show: sor('green', '4', `tg 45° = ${tort(1, 1)} = 1`) },
    ] },
    // 9
    { kicker: 'Nevezetes szögek', title: '30° és 60°: a fél szabályos háromszög', steps: [
      { say: 'A másik kettőhöz rajzolj egy 2 egység oldalú szabályos háromszöget! Minden szöge 60 fokos.', show: AB('s', D.szabalyosFele(), 'két egység oldalú szabályos háromszög', 560) },
      { say: 'Húzd be a magasságot! Ez felezi az alapot, a fele 1. A magasság gyök 4 mínusz 1, vagyis gyök 3.', show: [cs('s', { mutat: ['mag'] }), sor('red', '1', `magasság = √(${N(2)} − ${N(1)}) = √3`)] },
      { say: 'A fél háromszög szögei 30, 60 és 90 fok, az oldalai 1, gyök 3 és 2.', show: [cs('s', { mutat: ['fel'] }), sor('purple', '2', 'oldalai: 1, √3, 2   (30°, 60°, 90°)')] },
      { say: 'A 30 fokkal szemben az 1 van: a szinusza 1 per 2. A koszinusza gyök 3 per 2.', show: sor('blue', '3', `sin 30° = ${tort(1, 2)}     cos 30° = ${tort('√3', 2)}`) },
      { say: 'A 60 foknál fordítva: a szinusza gyök 3 per 2, a koszinusza 1 per 2, a tangense gyök 3.', show: sor('green', '4', `sin 60° = ${tort('√3', 2)}     cos 60° = ${tort(1, 2)}     tg 60° = √3`) },
    ] },
    // 10
    { kicker: 'Nevezetes szögek', title: 'A nevezetes szögek táblázata', steps: [
      { say: 'Tegyük őket egy táblázatba!', show: fej(['', '30°', '45°', '60°'], '1fr 1fr 1fr 1fr') },
      { say: 'A szinusz sora: egy ketted, gyök 2 per 2, gyök 3 per 2. Figyeld a számlálót: gyök 1, gyök 2, gyök 3!', show: tabla(['sin', tort(1, 2), tort('√2', 2), tort('√3', 2)], '1fr 1fr 1fr 1fr') },
      { say: 'A koszinusz sora ugyanez, visszafelé.', show: tabla(['cos', tort('√3', 2), tort('√2', 2), tort(1, 2)], '1fr 1fr 1fr 1fr') },
      { say: 'A tangens a szinusz osztva a koszinusszal: gyök 3 per 3, 1, és gyök 3.', show: tabla(['tg', tort('√3', 3), '1', '√3'], '1fr 1fr 1fr 1fr') },
      { say: 'A függvénytáblázatban is benne van, de a két ábrából fél perc alatt magad is levezeted. A szinusz és a tangens nő a szöggel, a koszinusz csökken.',
        show: jegyzet('Nagyobb szög ⟶ nagyobb sin és tg, de <b>kisebb</b> cos!') },
    ] },
    // 11
    { kicker: 'Recept', title: 'Oldal kiszámítása három lépésben', steps: [
      { say: 'Egy derékszögű háromszög egyik szöge 38 fok, a mellette lévő befogó 14 centi. Mekkora a másik két oldal?', show: AB('o', F38, 'derékszögű háromszög, 38 fokos szög, melletti befogó 14 cm', 600) },
      { say: 'A recept: első lépés, nevezd meg az ismert és a keresett oldalt! Az ismert a melletti, az a oldal a szemközti.', show: sor('blue', '1', 'ismert: <b>melletti</b> (14)    keresett: <b>szemközti</b> (a)') },
      { say: 'Második lépés: melyik szögfüggvényben van ez a kettő? A tangensben. Írd fel a törtet: a per 14 egyenlő tangens 38 fok.', show: [sor('purple', '2', 'szemközti + melletti   ⟶   <b>tangens</b>'), lev(tort('a', 14), 'tg 38°', '· 14')] },
      { say: 'Harmadik lépés: rendezd! Az a a számlálóban van, tehát mindkét oldalt megszorzom 14-gyel: a egyenlő 14-szer tangens 38 fok. Ez körülbelül 10,94 centi.', show: [lev('a', '14 · tg 38°'), lev('a', '10,94 cm', null, { jel: '≈' })] },
      { say: 'Így választasz: szemközti és átfogó, szinusz. Melletti és átfogó, koszinusz. Szemközti és melletti, tangens.',
        show: telj(kiemelt('amber', 'Melyiket válaszd?', 'szemközti, átfogó: <b>sin</b>     melletti, átfogó: <b>cos</b>     a két befogó: <b>tg</b>')) },
    ] },
    // 12
    { kicker: 'Recept', title: 'Ha a keresett oldal a nevezőben van', steps: [
      { say: 'Maradt az átfogó. Az ismert a melletti, 14, a keresett az átfogó: ez a koszinusz. Koszinusz 38 fok egyenlő 14 per c.', show: [AB('o', F38, 'derékszögű háromszög, 38 fokos szög, melletti befogó 14 cm', 600), sor('blue', '•', 'melletti + átfogó   ⟶   <b>koszinusz</b>'), lev('cos 38°', tort(14, 'c'), '· c')] },
      { say: 'Most a keresett oldal a nevezőben van! Mindkét oldalt megszorzom c-vel: c-szer koszinusz 38 fok egyenlő 14.', show: lev('c · cos 38°', '14', ': cos 38°') },
      { say: 'Aztán osztok koszinusz 38 fokkal: c egyenlő 14 per koszinusz 38 fok. Ez körülbelül 17,77 centi.', show: [lev('c', tort(14, 'cos 38°')), lev('c', '17,77 cm', null, { jel: '≈' })] },
      { say: 'Ellenőrizz! Az átfogó a leghosszabb: 17,77 nagyobb, mint 14. És Pitagorasszal is kijön.', show: ELL(`√(${N(14)} + ${N('10,94')}) ≈ 17,77 ✓`) },
      { say: 'Ha szorzol osztás helyett, 11,03 jön ki: az átfogó rövidebb lenne a befogónál. Ez lehetetlen, tehát rögtön észreveszed a hibát.',
        show: telj(jegyzet('14 · cos 38° ≈ 11,03? Az átfogó nem lehet rövidebb a befogónál!')) },
    ] },
    // 13
    { kicker: 'Visszafelé', title: 'Szög kiszámítása két oldalból', steps: [
      { say: 'Egy 6,5 méteres létra 5,8 méter magasra ér fel a falon. Mekkora szöget zár be a talajjal?',
        show: AB('l', D.letra({ l: 6.5, m: 5.8, hossz: '6,5 m', mag: '5,8 m', szog: 'α' }), 'falnak támasztott létra, hossza 6,5 m, a falon 5,8 m magasra ér', 520) },
      { say: 'A létra az átfogó, a fal a szemközti befogó: ez a szinusz. Szinusz alfa egyenlő 5,8 per 6,5.', show: lev('sin α', tort('5,8', '6,5')) },
      { say: 'Elosztva körülbelül 0,8923. Melyik szögnek ennyi a szinusza? Ezt a számológép visszakereső gombja mondja meg: shift, aztán szinusz.', show: lev('sin α', '0,8923', 'SHIFT + sin', { jel: '≈' }) },
      { say: 'Az eredmény körülbelül 63,2 fok.', show: lev('α', '63,2°', null, { jel: '≈' }) },
      { say: 'Előtte ellenőrizd a gépet: fok módban legyen, a kijelzőn D vagy DEG betűkkel. Próba: a 30 fok szinusza pontosan 0,5.',
        show: sor('amber', '🧮', 'próba: sin 30 = <b>0,5</b> ⟶ fok (DEG) mód') },
      { say: 'Ha mínusz 0,988 jön ki, a gép radiánban számol. Állítsd át!', show: telj(jegyzet('sin 30 = −0,988? A géped radián módban van!')) },
    ] },
    // 14
    { kicker: 'Szöveges feladat', title: 'Emelkedési szög', steps: [
      { say: 'Egy torony aljától 45 méterre állsz, a szemed 1,7 méter magasan van.', show: AB('e', D.emelkedesi(), 'torony, tőle 45 méterre egy megfigyelő', 640) },
      { say: 'A torony tetejét 34 fokos emelkedési szögben látod. Az emelkedési szöget mindig a vízszinteshez mérjük, felfelé.', show: [cs('e', { mutat: ['latas'] }), sor('purple', '1', 'emelkedési szög: a <b>vízszinteshez</b> mérve, felfelé')] },
      { say: 'A szemmagasság fölötti rész x. Ez a szemközti befogó, a 45 a melletti: tangens. x per 45 egyenlő tangens 34 fok.',
        show: [cs('e', { mutat: ['h1'] }), lev(tort('x', 45), 'tg 34°', '· 45')] },
      { say: 'Mindkét oldalt megszorzom 45-tel: x egyenlő 45-ször tangens 34 fok, az 30,35 méter.', show: [lev('x', '45 · tg 34°'), lev('x', '30,35 m', null, { jel: '≈' })] },
      { say: 'De ez még nem a torony! A szemmagasságot hozzá kell adni: 30,35 plusz 1,7, körülbelül 32,1 méter.', show: [cs('e', { mutat: ['h2'] }), sor('green', '2', '30,35 + 1,7 = 32,05 m')] },
      { say: 'A torony tehát körülbelül 32,1 méter magas.', show: [valasz('a torony ≈ <b>32,1 m</b>'), telj(jegyzet('Ha a szemmagasságot megadják, a végén add hozzá!'))] },
    ] },
    // 15
    { kicker: 'Szöveges feladat', title: 'Lejtési szög', steps: [
      { say: 'Most te vagy fent! Egy 40 méter magas torony tetejéről lenézel egy autóra.', show: AB('j', D.lejtesi(), '40 méter magas torony, lent egy autó', 640) },
      { say: 'A lejtési szög 24 fok. Ezt is a vízszinteshez mérjük, csak lefelé.', show: [cs('j', { mutat: ['lejt'] }), sor('purple', '1', 'lejtési szög: a vízszinteshez mérve, <b>lefelé</b>')] },
      { say: 'Az autónál ugyanekkora szög van, mert a két vízszintes párhuzamos: ezek váltószögek.', show: [cs('j', { mutat: ['valto'] }), sor('blue', '2', 'váltószögek ⟶ az autónál is 24°')] },
      { say: 'A 40 a szemközti, a d távolság a melletti befogó: tangens 24 fok egyenlő 40 per d. A d a nevezőben van, ezért szorzok d-vel: d-szer tangens 24 fok egyenlő 40.',
        show: [lev('tg 24°', tort(40, 'd'), '· d'), lev('d · tg 24°', '40', ': tg 24°')] },
      { say: 'Osztok tangens 24 fokkal: d egyenlő 40 per tangens 24 fok, körülbelül 89,8 méter.', show: [lev('d', tort(40, 'tg 24°')), valasz('d ≈ <b>89,8 m</b>')] },
      { say: 'Vigyázz: a 24 fok nem a torony fala és a látósugár közötti szög! Az 90 mínusz 24, vagyis 66 fok.', show: telj(jegyzet('A fal és a látósugár szöge 90° − 24° = 66°, nem 24°!')) },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a 12%-os emelkedő', steps: [
      { say: 'És itt a videó eleji kérdés! Mit jelent a 12 százalék? Amíg vízszintesen 100 métert haladsz, 12 métert emelkedsz.',
        show: [AB('f', D.emelkedo(), 'lejtő: vízszintesen 100 m, függőlegesen 12 m', 720), cs('f', { mutat: ['adat'] }), sor('blue', '1', `12% = ${tort('12 m', '100 m')}`)] },
      { say: 'A 12 a szemközti befogó, a 100 a melletti. A hányadosuk éppen a hajlásszög tangense: 12 per 100, vagyis 0,12.', show: [cs('f', { mutat: ['szog'] }), lev('tg α', tort(12, 100)), lev('tg α', '0,12', 'SHIFT + tan')] },
      { say: 'Visszakeresve az alfa körülbelül 6,8 fok.', show: valasz('α ≈ <b>6,8°</b>') },
      { say: 'Tehát nem 12 fok, és nem is a 90 fok 12 százaléka, ami 10,8 lenne. A százalék a tangens, nem a szög!', show: sor('red', '✗', 'nem 12°,   és nem 0,12 · 90° = 10,8°') },
      { say: 'Akkor hány fokos a 100 százalékos emelkedő? A tangense 1, tehát 45 fok, nem pedig függőleges fal.', show: telj(jegyzet('100%-os emelkedő: tg α = 1 ⟶ α = 45°, nem 90°!')) },
    ] },
    // 17
    { kicker: 'Alakzatok', title: 'Keresd meg a derékszögű háromszöget!', steps: [
      { say: 'Sokszor nincs is derékszögű háromszög az ábrán: neked kell behúznod. Egy 15 centi sugarú kör húrjához 104 fokos középponti szög tartozik. Milyen hosszú a húr?',
        show: AB('u', D.hur(), '15 cm sugarú kör egy húrral és a végpontjaihoz húzott sugarakkal', 560) },
      { say: 'A középpontból húzz merőlegest a húrra! Ez felezi a húrt is és a szöget is: 52 fok.', show: [cs('u', { mutat: ['m'] }), sor('purple', '1', 'a merőleges felez: 104° : 2 = 52°')] },
      { say: 'Legyen a fél húr x. A sárga háromszögben az átfogó 15, az x a szemközti befogó: x per 15 egyenlő szinusz 52 fok. Szorzok 15-tel: x egyenlő 15-ször szinusz 52 fok, körülbelül 11,82 centi.', show: [lev(tort('x', 15), 'sin 52°', '· 15'), lev('x', '15 · sin 52°'), lev('x', '11,82 cm', '· 2', { jel: '≈' })] },
      { say: 'Ez csak a fél húr! Megszorzom 2-vel: a teljes húr körülbelül 23,6 centi.', show: lev('h = 2x', '23,6 cm', null, { jel: '≈' }) },
      { say: 'A húr távolsága a középponttól a melletti befogó: d per 15 egyenlő koszinusz 52 fok. Szorzok 15-tel: d egyenlő 15-ször koszinusz 52 fok, körülbelül 9,2 centi.', show: [lev(tort('d', 15), 'cos 52°', '· 15', { uj: true, tone: 'green' }), lev('d', '15 · cos 52°', null, { tone: 'green' }), lev('d', '9,2 cm', null, { jel: '≈', tone: 'green' })] },
      { say: 'Ugyanez a trükk működik az egyenlő szárú háromszögnél, a rombusznál és a trapéznál. A végén ne felejtsd el a kétszerezést!',
        show: telj(sor('amber', '💡', 'háromszög, trapéz: magasság     rombusz: átlók     kör: merőleges a húrra')) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Egy ház teteje oldalról egyenlő szárú háromszög, az alapja 10 méter, a tető hajlásszöge 35 fok. Milyen magas a tető, és milyen hosszú egy szarufa? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy ház teteje oldalnézetben egyenlő szárú háromszög. Az alapja 10 m, a hajlásszöge 35°.\nMilyen magas a tető (m), és milyen hosszú egy szarufa (s)?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Megoldás: a tető', steps: [
      { say: 'Húzd be a magasságot! Az alap fele 5 méter, és kész a derékszögű háromszög.', show: [AB('t', D.teto(), 'egyenlő szárú háromszög alakú tető, alapja 10 m, hajlásszöge 35 fok', 660), cs('t', { mutat: ['m', 'fel'] }), sor('blue', '1', 'az alap fele: 5 m')] },
      { say: 'A magasság a szemközti, az 5 a melletti: tangens. m per 5 egyenlő tangens 35 fok. Szorzok 5-tel: m egyenlő 5-ször tangens 35 fok, körülbelül 3,50 méter.', show: [lev(tort('m', 5), 'tg 35°', '· 5'), lev('m', '5 · tg 35° ≈ 3,50 m')] },
      { say: 'A szarufa az átfogó: koszinusz 35 fok egyenlő 5 per s. Az s a nevezőben van, ezért szorzok s-sel: s-szer koszinusz 35 fok egyenlő 5.', show: [lev('cos 35°', tort(5, 's'), '· s', { uj: true, tone: 'green' }), lev('s · cos 35°', '5', ': cos 35°', { tone: 'green' })] },
      { say: 'Osztok koszinusz 35 fokkal: s egyenlő 5 per koszinusz 35 fok, körülbelül 6,10 méter.', show: lev('s', `${tort(5, 'cos 35°')} ≈ 6,10 m`, null, { tone: 'green' }) },
      { say: 'Ellenőrzés Pitagorasszal: gyök alatt 25 plusz 12,26, az 6,10. Stimmel!', show: ELL(`√(${N(5)} + ${N('3,50')}) ≈ 6,10 ✓`) },
      { say: 'Ha 7 méter magas tető jött ki, a teljes 10 méterrel számoltál az 5 helyett.', show: telj(jegyzet('m ≈ 7,00 m? A teljes alappal számoltál a fele helyett!')) },
    ] },
    // 20
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: felcseréled a szemközti és a melletti befogót.', show: sor('red', '1', 'sin: <b>szemközti</b> / átfogó,   cos: <b>melletti</b> / átfogó') },
      { say: 'A második: osztás helyett szorzol. Az átfogó mindig hosszabb legyen a befogóknál.', show: sor('red', '2', `sin 30° = ${tort(5, 'c')}   ⟶   c = 5 : sin 30° = 10,   nem 2,5`) },
      { say: 'A harmadik: a számológép radián módban van.', show: sor('red', '3', 'vizsga előtt: sin 30 = 0,5?') },
      { say: 'A negyedik: az emelkedési vagy a lejtési szöget a függőlegeshez méred.', show: sor('red', '4', 'emelkedési, lejtési szög: a <b>vízszinteshez</b>') },
      { say: 'Az ötödik: túl korán kerekítesz. Számolj a gép pontos értékével, és csak a végén kerekíts!', show: sor('red', '5', 'köztes értéket ne kerekíts, csak a végeredményt') },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Szinusz: szemközti per átfogó. Koszinusz: melletti per átfogó. Tangens: szemközti per melletti.',
        show: sor('blue', '1', `sin α = ${tort('a', 'c')}        cos α = ${tort('b', 'c')}        tg α = ${tort('a', 'b')}`) },
      { say: 'A nevezetes szögeket a négyzet és a szabályos háromszög feléből kapod.', show: sor('purple', '2', `sin 30° = cos 60° = ${tort(1, 2)}      tg 45° = 1      sin 60° = cos 30° = ${tort('√3', 2)}`) },
      { say: 'Oldalhoz: nevezd meg, válaszd ki, rendezd. Szöghöz: a hányadosból keress vissza, fok módban.', show: sor('green', '3', 'oldal: nevezd meg → válaszd ki → rendezd      szög: SHIFT + sin, cos, tan') },
      { say: 'A százalékos emelkedő a hajlásszög tangense.', show: sor('amber', '4', '12%-os emelkedő:   tg α = 0,12') },
      { say: 'Ha nincs derékszögű háromszög, húzz be egyet! A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Szögből oldal, oldalból szög: jöhetnek a feladatok! 💪') },
    ] },
  ],
};
