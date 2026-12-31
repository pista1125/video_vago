// Érettségi · 16. Valószínűség · 16.2 Események, feltételes valószínűség · EMELT TANANYAG
// Eseményalgebra, általános összeadási tétel, feltételes valószínűség, függetlenség, kapcsolások, teljes valószínűség, Bayes-tétel (1000 fős minta).
// A hivatalos (OH) feladatok a párjában vannak: ../emelt_feladatmegoldas. Az alapok: ../tananyag. Minden adat kitalált.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../../valszin.js, ../abrak162.js.
const { sor, lev, igaz, hamis, kiemelt, jegyzet, eredmeny, valasz, V, telj, S, SZUNET, TR, SZ, M, SZIN, OSSZ, KEDV, MODELL, P, ELL, OTLET, MIT, KEZD } = require('../../kozos16');
const { venn2, kapcs } = require('../abrak162');
const NEM = (s) => `<span class="kom">${s}</span>`;

const KOCKA = { a: '2', ab: '4, 6', b: '5', ki: '1, 3' };
const SPORT = V.tabla([['', 'sportol', 'nem sportol', 'össz.'], ['lány', 24, 36, 60], ['fiú', 21, 19, 40], ['össz.', 45, 55, 100]], { fej: 'mind', szel: [120, 150, 200, 120] });
const KOCK = V.kockak({ mezo: 'osszeg', sor: '1. dobás', oszlop: '2. dobás' });
const GEP = V.fa({ dx: 200, gyerek: [
  { nev: 'A', p: '0,5', gyerek: [{ nev: 'selejt', p: '0,02', szin: 'red', vege: '0,010' }] },
  { nev: 'B', p: '0,3', szin: 'purple', gyerek: [{ nev: 'selejt', p: '0,03', szin: 'red', vege: '0,009' }] },
  { nev: 'C', p: '0,2', szin: 'amber', gyerek: [{ nev: 'selejt', p: '0,05', szin: 'red', vege: '0,010' }] }], dy: 96, r: ['l'] });
const TESZT = V.minta({ nev: '1000 fő', gyerek: [
  { nev: 'beteg', db: 20, szin: 'red', gyerek: [{ nev: 'pozitív', db: 19, szin: 'red' }, { nev: 'negatív', db: 1, szin: 'green' }] },
  { nev: 'egészséges', db: 980, szin: 'green', gyerek: [{ nev: 'pozitív', db: 49, szin: 'red' }, { nev: 'negatív', db: 931, szin: 'green' }] }] });
const RACS = V.racs({ csop: [{ db: 19, szin: 'red', k: 'bp' }, { db: 49, szin: 'amber', k: 'ep' }], osz: 17, s: 34 });
const CSOMAG = V.fa({ dx: 200, gyerek: [
  { nev: 'A', p: '0,7', gyerek: [{ nev: 'késik', p: '0,04', szin: 'red', vege: '0,028' }, { nev: 'időben', p: '0,96', szin: 'green' }] },
  { nev: 'B', p: '0,3', szin: 'purple', gyerek: [{ nev: 'késik', p: '0,10', szin: 'red', vege: '0,030' }, { nev: 'időben', p: '0,90', szin: 'green' }] }], r: ['l'] });

module.exports = {
  id: 'erettsegi_16_2_emelt_esemenyek',
  course: 'Érettségi · Emelt szint · 16. Valószínűség',
  lesson: 'Feltételes valószínűség és Bayes-tétel',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma arról lesz szó, hogyan változik egy esély, ha közben megtudsz valamit.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy betegség az emberek 2 százalékát érinti. A szűrőteszt a betegek 95 százalékánál pozitív, de az egészségesek 5 százalékánál is, tévesen.', show: [{ t: 'emojik', e: ['🧪', '🩺'], at: 0.1 }, { t: 'iras', text: '2% beteg, 95%-os teszt', at: 0.6 }] },
    { say: 'Valakinek pozitív lett a tesztje. Mekkora eséllyel beteg? 95 százalék? Tippelj, a válasz a videóban lesz!', show: [{ t: 'emoji', e: '🤔', at: 0.1 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.7 }] },
    { say: 'Ma jön az eseményalgebra, a feltételes valószínűség, a függetlenség vizsgálata, és végül a Bayes-tétel, ezer emberrel elmesélve.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [{ html: 'Eseményalgebra', szo: 'eseményalgebra' }, { html: 'Feltételes valószínűség', szo: 'feltételes' }, { html: 'Függetlenség', szo: 'függetlenség' }, { html: 'Bayes-tétel', szo: 'Bayes-tétel' }] } },
    KEZD,
  ],
  slides: [
    { kamera: true, kicker: 'Érettségi · Emelt szint · 16.2', title: 'Feltételes valószínűség és Bayes-tétel', steps: [] },
    // 2
    { kicker: 'Az emelt érettségin', title: 'Hol jön elő az érettségin?', steps: [
      S('Az elmúlt évek 13 emelt szintű feladatsorából 12-ben volt ilyen kérdés. Szinte biztosan találkozol vele!', kiemelt('purple', '13 feladatsorból 12-ben', 'Összetett események, függetlenség vagy feltétel (2020–2026).')),
      S('Az egyik típus: független lépések, legalább egy, sokszor ismeretlen p-vel.', sor('blue', '1', 'független lépések, ismeretlen p')),
      S('A másik: több úton is létrejöhet az esemény, és az utakat összegezni kell.', sor('green', '2', 'több út összege: teljes valószínűség')),
      S('A harmadik: feltéve, hogy. Ez a feltételes valószínűség, külön jelölést is használnak rá.', sor('purple', '3', '„feltéve, hogy…”   ⟶   P(A | B)')),
      S('A negyedik: függetlenek-e az események? Erre nem elég megérzés, számolni kell.', sor('amber', '4', '„függetlenek-e?”   ⟶   számolással döntjük el')),
    ] },
    // 3
    { kicker: 'Eseményalgebra', title: 'Az események halmazok', steps: [
      S('Dobsz egy kockával. A: párosat dobsz. B: legalább négyest. Mindkét esemény a hat kimenetel egy részhalmaza.', TR('v', venn2({ t: KOCKA }), 'A = {2, 4, 6}, B = {4, 5, 6}', 600), sor('blue', 'Ω', 'A = {2; 4; 6},      B = {4; 5; 6}')),
      S('A és B: a metszet. Mindkettő bekövetkezik: 4 vagy 6.', SZIN('v', [['ab', 'zold']]), sor('green', '∩', 'A ∩ B:   mindkettő   =   {4; 6}')),
      S('A vagy B: az unió. Legalább az egyik bekövetkezik: 2, 4, 5 vagy 6.', SZIN('v', [['a+ab+b', 'sarga']]), sor('amber', '∪', 'A ∪ B:   legalább az egyik   =   {2; 4; 5; 6}')),
      S('A, de B nem: a különbség. Itt ez csak a 2.', SZIN('v', [['ab+b', 'feher'], ['a', 'kek']]), sor('blue', '\\', 'A \\ B:   A igen, B nem   =   {2}')),
      S('Fontos: a matematikai vagy megengedi, hogy mindkettő bekövetkezzen!', telj(jegyzet('„A vagy B” = legalább az egyik (akár mindkettő)'))),
    ] },
    // 4
    { kicker: 'Eseményalgebra', title: 'De Morgan a valószínűségben', steps: [
      S('Hogyan írod le azt, hogy egyik sem következik be? A Venn-ábrán ez a körökön kívüli rész.', TR('v', venn2({ t: KOCKA }), 'a körökön kívül: 1 és 3', 600), SZIN('v', [['ki', 'lila']]), sor('purple', '1', 'egyik sem   =   {1; 3}')),
      S('Kétféleképpen is. Vagy azt mondod: nem A és nem B. Vagy azt: nem igaz, hogy A vagy B.', kiemelt('purple', 'De Morgan', `${NEM('A')} ∩ ${NEM('B')} = ${NEM('A∪B')}`)),
      S('Ez pont a legalább egy receptje: a legalább egy ellentettje az egyik sem.', sor('green', '2', `P(A ∪ B) = 1 − P(${NEM('A')} ∩ ${NEM('B')})`)),
      S('A másik azonosság: ha nem igaz, hogy mindkettő bekövetkezik, akkor legalább az egyik elmarad.', telj(kiemelt('purple', 'A másik', `${NEM('A')} ∪ ${NEM('B')} = ${NEM('A∩B')}`))),
      S('Tagadásnál tehát az és vagyra, a vagy ésre fordul.', telj(jegyzet('Tagadáskor ∩ és ∪ helyet cserél.'))),
    ] },
    // 5
    { kicker: 'Összeadási tétel', title: 'Az általános összeadási tétel', steps: [
      S('Egy cégnél a dolgozók 60 százaléka beszél angolul, 45 százaléka németül, és 80 százalékuk legalább az egyiken. Mekkora eséllyel beszéli valaki mindkettőt?', TR('v', venn2({ A: 'angol', B: 'német', t: { a: '0,35', ab: '0,25', b: '0,2', ki: '0,2' }, r: ['ta', 'tab', 'tb', 'tki'] }), 'angol 0,6, német 0,45, unió 0,8', 600), sor('blue', '?', 'P(A) = 0,6;   P(N) = 0,45;   P(A ∪ N) = 0,8')),
      S('Ha összeadod a két esélyt, a metszetet kétszer veszed. Ezért egyszer le kell vonni.', kiemelt('purple', 'Összeadási tétel', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)')),
      S('Írd be a számokat: 0,8 egyenlő 0,6 meg 0,45 mínusz a metszet esélye, jelölje ezt m. Hozzáadunk m-et, és összevonunk: 0,8 meg m egyenlő 1,05.', lev('0,8', '0,6 + 0,45 − m', '+ m'), lev('0,8 + m', '1,05', '− 0,8')),
      S('Kivonunk 0,8-et: a metszet esélye 0,25.', M('v', 'tab'), SZIN('v', [['ab', 'sarga']]), lev('m', '0,25')),
      S('Innen minden rész megvan: csak angolul 0,35, csak németül 0,2, egyiken sem 0,2.', M('v', 'ta', 'tb', 'tki'), telj(ELL('0,35 + 0,25 + 0,2 + 0,2 = 1'))),
      S('És pontosan az egyiken? 0,35 meg 0,2, az 0,55.', telj(valasz('mindkettő: <b>0,25</b>      pontosan az egyik: <b>0,55</b>'))),
    ] },
    // 6
    { kicker: 'Feltétel', title: 'Ha közben megtudsz valamit', steps: [
      S('Valaki dobott egy kockával, de nem látod az eredményt. Mekkora eséllyel páros? Egy ketted.', TR('v', venn2({ A: 'páros', B: '≥ 4', t: KOCKA }), 'páros és legalább négy', 600), sor('blue', '1', `P(páros) = ${P(3, 6)} = 0,5`)),
      S('Most elárulja: legalább négyest dobott. Ekkor csak a 4, az 5 és a 6 jöhet szóba. Szűkült a világ!', SZIN('v', [['ab+b', 'piros']]), sor('red', '2', 'feltétel: ≥ 4   ⟶   már csak {4; 5; 6} lehet')),
      S('Ebből a háromból kettő páros: a 4 és a 6. Az új esély kétharmad.', SZIN('v', [['ab', 'zold']]), valasz(`P(páros | ≥ 4) = ${P(2, 3)}`)),
      S('A függőleges vonalat úgy olvasd: feltéve, hogy. Ami a vonal mögött áll, azt már tudod.', telj(MIT('P(A | B):   „A valószínűsége, feltéve, hogy B bekövetkezett”'))),
      S('A feltétel tehát a nevezőt változtatja meg: az összes esetből csak a feltételnek megfelelők maradnak.', telj(jegyzet('A feltétel az új „összes eset”.'))),
    ] },
    // 7
    { kicker: 'Feltétel', title: 'A képlet', steps: [
      S('Írjuk fel általánosan! A számlálóban az áll, hogy mindkettő bekövetkezik, a nevezőben a feltétel esélye.', kiemelt('purple', 'Feltételes valószínűség', `P(A | B) = ${P('P(A ∩ B)', 'P(B)')}      (P(B) ≠ 0)`)),
      S('A kockás példában: két hatod osztva három hatoddal. Ugyanúgy kétharmad.', ELL(`${P(2, 6)} : ${P(3, 6)} = ${P(2, 3)}`)),
      S('Ha átszorzol a nevezővel, megkapod a szorzási szabályt. Ezt eddig is használtad: ez a fa-diagram egy útja!', sor('green', '2', 'P(A ∩ B) = P(B) · P(A | B)      ⟵   út a fán')),
      S('A fa második szintjén tehát mindig feltételes valószínűségek állnak. Húzásnál például: a második piros, feltéve, hogy az első is az volt.', sor('blue', '3', 'a fa 2. szintje: feltételes valószínűségek')),
      S('Számolhatsz darabszámmal, aránnyal vagy képlettel, mindhárom jó.', jegyzet('Darabszám, arány, képlet: ugyanaz az eredmény.')),
    ] },
    // 8
    { kicker: 'Feltétel', title: 'P(A | B) nem ugyanaz, mint P(B | A)', steps: [
      S('Száz diákot kérdeztek meg, sportol-e. Hatvan lányból 24 sportol, negyven fiúból 21.', TR('t', SPORT, '100 diák: 60 lány, ebből 24 sportol; 40 fiú, ebből 21', 640), sor('blue', '?', '100 diák, véletlenül választunk egyet')),
      S('Mekkora eséllyel sportol, feltéve, hogy lány? A feltétel a lány, tehát a lányok sorában maradsz: 24 a 60-ból, 0,4.', SZIN('t', [['h1_1+h1_2+h1_3', 'kek']]), sor('blue', '1', `P(sportol | lány) = ${P(24, 60)} = 0,4`)),
      S('És mekkora eséllyel lány, feltéve, hogy sportol? Most az oszlop számít: 24 a 45-ből, körülbelül 0,533.', SZIN('t', [['h1_2+h1_3', 'feher'], ['h1_1+h2_1+h3_1', 'sarga']]), sor('amber', '2', `P(lány | sportol) = ${P(24, 45)} ≈ 0,533`)),
      S('A számláló ugyanaz, a nevező más. A két kérdés nem felcserélhető!', telj(eredmeny('Ugyanaz a 24, más nevező'))),
      S('Az érettségin aláhúzással keresd meg a feltételt: a feltéve, hogy, a sportolók közül, vagy az, hogy tudjuk róla, mind ezt jelzi.', telj(jegyzet('„feltéve, hogy…”, „a sportolók közül…”, „tudjuk, hogy…”   ⟶   ez a nevező'))),
    ] },
    // 9
    { kicker: 'Függetlenség', title: 'Mikor független két esemény?', steps: [
      S('Akkor független a két esemény, ha a feltétel nem változtat az esélyen. Ez ugyanaz, mint hogy a metszet esélye a szorzat.', kiemelt('purple', 'Független események', 'P(A ∩ B) = P(A) · P(B)')),
      S('Nézzük a diákokat! Független-e a lány és a sportol? A metszet esélye 0,24.', sor('blue', '1', 'P(lány ∩ sportol) = 0,24')),
      S('A szorzat: 0,6-szer 0,45, az 0,27.', sor('purple', '2', 'P(lány) · P(sportol) = 0,6 · 0,45 = 0,27')),
      S('Nem egyenlő, tehát a két esemény nem független. A lányok ebben a csoportban ritkábban sportolnak.', valasz('0,24 ≠ 0,27   ⟶   <b>nem függetlenek</b>')),
      S('Másképp is eldöntheted: P sportol, feltéve, hogy lány, az 0,4, feltétel nélkül 0,45. A feltétel változtatott!', ELL('P(sportol | lány) = 0,4 ≠ 0,45 = P(sportol)')),
    ] },
    // 10
    { kicker: 'Függetlenség', title: 'Megérzés helyett számolj!', steps: [
      S('Két dobás. A: az első dobás négyes. B: az összeg 7. Független? Elsőre azt mondanád, hogy nem, hiszen az összegben benne van az első dobás.', TR('k', KOCK, 'két dobás összege', 580), SZIN('k', V.jelol((a) => a === 4, 'kek', true)), sor('blue', 'A', `az első dobás 4:   ${P(6, 36)}`)),
      S('Az összeg hatféleképpen lehet 7, a metszet pedig egyetlen mező: négyes, hármas.', SZIN('k', [...V.jelol((a, b) => a + b === 7 && a !== 4, 'sarga', true), ...V.jelol((a, b) => a === 4 && b === 3, 'zold', true)]), sor('amber', 'B', `az összeg 7:   ${P(6, 36)}`)),
      S('Egy hatodszor egy hatod, az egy harminchatod. Pont ennyi a metszet esélye. Függetlenek!', sor('green', '✓', `${P(1, 6)} · ${P(1, 6)} = ${P(1, 36)}   ⟶   függetlenek`)),
      S('És ha az összeg 8? Az már csak öt mező. Öt harminchatodszor egy hatod nem egy harminchatod, tehát nem függetlenek.', sor('red', '✗', `összeg 8:   ${P(5, 36)} · ${P(1, 6)} ≠ ${P(1, 36)}`)),
      S('Látod: a megérzés becsap. A függetlenséget mindig a szorzattal döntsd el!', telj(jegyzet('A 7-hez minden első dobás mellé pontosan 1 második jó; a 8-hoz az 1-es mellé nincs.'))),
    ] },
    // 11
    { kicker: 'Függetlenség', title: 'Kizáró vagy független?', steps: [
      S('Ezt a kettőt sokan összekeverik. Kizáró: nem lehet egyszerre a kettő, a metszet esélye nulla.', kiemelt('red', 'Egymást kizárók', 'P(A ∩ B) = 0')),
      S('Független: egyik sem befolyásolja a másik esélyét, a metszet esélye a szorzat.', kiemelt('green', 'Függetlenek', 'P(A ∩ B) = P(A) · P(B)')),
      S('Lehet valami egyszerre mindkettő? Ha mindkét esély pozitív, a szorzat is pozitív, tehát nem lehet nulla.', sor('purple', '!', 'ha P(A), P(B) > 0:   a kettő egyszerre nem lehet')),
      S('Gondolj bele: ha kizárják egymást, akkor az egyik bekövetkezése elárulja, hogy a másik nem következett be. Ez nagyon is befolyásolás!', MIT('kizáró   ⟶   az egyik elárulja a másikat')),
      S('Összeadásnál a kizárást, szorzásnál a függetlenséget kell ellenőrizned.', jegyzet('összeadás ⟵ kizárás;      szorzás ⟵ függetlenség')),
    ] },
    // 12
    { kicker: 'Rendszerek', title: 'Sorosan és párhuzamosan', steps: [
      S('Két alkatrész van, egymástól függetlenül 0,95 és 0,9 eséllyel működnek. Sorba kötve mindkettőnek működnie kell.', TR('k', V.egyben([V.elotag(kapcs('soros', ['0,95', '0,9']), 's'), V.elotag(kapcs('parhuzamos', ['0,95', '0,9']), 'p')], 'le'), 'soros és párhuzamos kapcsolás', 560), sor('blue', '1', 'soros: mindkettő kell')),
      S('Mindkettő, tehát szorzunk: 0,95-ször 0,9, az 0,855.', SZIN('k', [['se0+se1', 'kek']]), sor('blue', '=', '0,95 · 0,9 = 0,855')),
      S('Párhuzamosan elég, ha legalább az egyik működik. Tehát ellentett!', sor('green', '2', 'párhuzamos: legalább az egyik kell')),
      S('Egy mínusz 0,05-ször 0,1, az 0,995.', SZIN('k', [['pe0+pe1', 'zold']]), sor('green', '=', '1 − 0,05 · 0,1 = 0,995')),
      S('Bonyolultabb kapcsolásnál a blokkokat egyenként számold ki, és helyettesítsd őket egyetlen alkatrésszel!', telj(valasz('soros: <b>0,855</b>      párhuzamos: <b>0,995</b>')), telj(jegyzet('Összetett kapcsolás: blokkról blokkra.'))),
    ] },
    // 13
    { kicker: 'Több út', title: 'A teljes valószínűség tétele', steps: [
      S('Egy üzemben három gép dolgozik. Az A adja a termékek felét, a B 30, a C 20 százalékát. A selejtarány 2, 3 és 5 százalék. Mekkora eséllyel selejtes egy véletlenül választott termék?', TR('f', GEP, 'három gép: 0,5, 0,3, 0,2; selejt: 0,02, 0,03, 0,05', 600), sor('blue', '?', 'P(selejt) = ?')),
      S('Minden terméket pontosan egy gép gyárt. Ez a teljes eseményrendszer: kizárják egymást, és együtt mindent lefednek.', sor('purple', '1', 'a gépek: teljes eseményrendszer (0,5 + 0,3 + 0,2 = 1)')),
      S('Számold végig az utakat! 0,5-ször 0,02, az 0,01. 0,3-szor 0,03, az 0,009. 0,2-szer 0,05, az megint 0,01.', M('f', 'l0_0', 'l1_0', 'l2_0'), sor('green', '2', 'út mentén szorzás: 0,010;   0,009;   0,010')),
      S('Add össze az utakat! 0,029, tehát a termékek 2,9 százaléka selejtes.', valasz('0,010 + 0,009 + 0,010 = <b>0,029</b>')),
      S('Tipikus hiba: a 2, 3 és 5 százalék sima átlaga 3,33. Csakhogy a gépek nem egyforma súllyal szerepelnek!', telj(jegyzet('Súlyozott átlag kell, nem sima: (2 + 3 + 5) : 3 rossz!'))),
    ] },
    // 14
    { kicker: 'Visszafelé', title: 'A Bayes-tétel', steps: [
      S('Most fordítsuk meg! Találtál egy selejtes terméket. Mekkora eséllyel gyártotta a C gép?', TR('f', V.fa({ dx: 200, dy: 96, gyerek: [
        { nev: 'A', p: '0,5', szin: 'szurke', gyerek: [{ nev: 'selejt', p: '0,02', szin: 'szurke', vege: '0,010' }] },
        { nev: 'B', p: '0,3', szin: 'szurke', gyerek: [{ nev: 'selejt', p: '0,03', szin: 'szurke', vege: '0,009' }] },
        { nev: 'C', p: '0,2', szin: 'red', gyerek: [{ nev: 'selejt', p: '0,05', szin: 'red', vege: '0,010' }] }] }), 'a C gép útja kiemelve', 600), sor('blue', '?', 'P(C | selejt) = ?')),
      S('A feltétel a selejt. Ez a nevező: 0,029, mindhárom út együtt.', sor('purple', '1', 'nevező: az összes selejtes út   =   0,029')),
      S('A számláló a C és selejt: az ő útja, 0,010.', sor('red', '2', 'számláló: a C útja   =   0,010')),
      S('A hányados körülbelül 0,345.', valasz(`P(C | selejt) = ${P('0,010', '0,029')} ≈ <b>0,345</b>`)),
      S('A C gép csak a termékek ötödét adja, a selejtnek viszont több mint a harmadát. Ez a Bayes-tétel: az okozatból következtetünk vissza az okra.', telj(kiemelt('purple', 'Bayes-tétel', 'a kérdezett út   :   az összes jó út összege'))),
    ] },
    // 15
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: ezer ember', steps: [
      S('És itt a videó eleji kérdés! 2 százalék beteg, a teszt 95 százalékos, 5 százalék a téves riasztás. Képzelj el 1000 embert!', SZ('m', TESZT, '1000 fős minta: 20 beteg, 980 egészséges')),
      S('Közülük 20 beteg, 980 egészséges.', M('m', 'n0', 'n1')),
      S('A 20 beteg 95 százaléka 19: nekik pozitív a teszt.', M('m', 'n0_0', 'n0_1')),
      S('A 980 egészségesnek viszont az 5 százaléka 49: ők is pozitív eredményt kapnak!', M('m', 'n1_0', 'n1_1')),
      S('Összesen 68 pozitív teszt van, és ebből csak 19 a beteg. Ez körülbelül 0,279.', telj(valasz(`P(beteg | pozitív) = ${P(19, '19 + 49')} ≈ <b>0,279</b>`))),
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'Miért csak 28 százalék?', steps: [
      S('Itt a 68 pozitív ember. A pirosak betegek, a sárgák egészségesek. Mindenki pozitív tesztet kapott!', TR('r', RACS, '68 pozitív: 19 beteg, 49 egészséges', 600), sor('red', '19', 'beteg és pozitív'), sor('amber', '49', 'egészséges, de pozitív')),
      S('Az egészségesek sokkal többen vannak, ezért a kis hibaszázalék is sok embert jelent.', MIT('980-nak az 5%-a több, mint 20-nak a 95%-a')),
      S('A 95 százalék egy másik kérdésre válaszol: pozitív, feltéve, hogy beteg. Mi pedig azt kérdeztük: beteg, feltéve, hogy pozitív.', sor('purple', '≠', 'P(pozitív | beteg) = 0,95      P(beteg | pozitív) ≈ 0,279')),
      S('Ezért ismétlik meg a pozitív tesztet! Ha a második, független teszt is pozitív, az esély már 88 százalék.', telj(sor('green', '2×', `${P('0,02 · 0,95²', '0,02 · 0,95² + 0,98 · 0,05²')} ≈ 0,88`))),
      S('A képlet és az 1000 fős minta ugyanaz. Ha elakadsz, képzelj el 1000 embert!', telj(jegyzet('A valódi teszteknél az orvos más adatokat is figyelembe vesz.'))),
    ] },
    // 17
    { kicker: 'Leírás', title: 'Hogyan írd le a vizsgán?', steps: [
      S('Emelten a leírásért is pont jár. Először nevezd el az eseményeket!', sor('blue', '1', 'A: „…”,   B: „…”   –   szövegesen, pontosan')),
      S('Utána írd le, mit adott meg a szöveg! Vigyázz, melyik szám feltételes!', sor('purple', '2', 'P(B) = …,      P(A | B) = …')),
      S('Harmadik: írd fel, mit keresel, és melyik összefüggéssel.', sor('green', '3', `P(B | A) = ${P('P(A ∩ B)', 'P(A)')}`)),
      S('Ha az 1000 fős mintával dolgozol, írd oda, hogy az eredmény nem függ a létszámtól! Az útmutató szerint enélkül pontot veszíthetsz.', sor('amber', '4', '„Az eredmény független a választott létszámtól.”')),
      S('Számolj n emberrel, vagy arányokkal, és akkor ez a mondat sem kell.', jegyzet('1000 fő helyett n fő: az n kiesik.')),
    ] },
    // 18
    { kicker: 'Ellenőrizd magad', title: 'Négy állítás', steps: [
      S('Négy állítás! Az első: ha A és B független, és az esélyük 0,5 és 0,4, akkor az unió esélye 0,7. 0,5 meg 0,4 mínusz 0,2, az tényleg 0,7. Ez igaz.', igaz('A, B független, P(A) = 0,5, P(B) = 0,4   ⟶   P(A ∪ B) = 0,7')),
      S('A második: ha két pozitív esélyű esemény kizárja egymást, akkor függetlenek. Éppen ellenkezőleg! Ez hamis.', hamis('egymást kizárók, P(A), P(B) > 0   ⟶   függetlenek')),
      S('A harmadik: P A, feltéve B, mindig ugyanannyi, mint P B, feltéve A. A nevezők különbözhetnek. Ez hamis.', hamis('P(A | B) = P(B | A) mindig')),
      S('A negyedik: ha A és B független, akkor A és a B ellentettje is független. P A mínusz P A-szor P B, az P A-szor egy mínusz P B. Ez igaz.', igaz(`A, B független   ⟶   A és ${NEM('B')} is független`)),
      S('Ez utóbbi hasznos: ezért szorozhattuk eddig is a nem működik esélyeket.', jegyzet(`P(A) − P(A)·P(B) = P(A)·P(${NEM('B')})`)),
    ] },
    // 19
    { kicker: 'Most te jössz!', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy webáruház csomagjainak 70 százalékát az A, 30 százalékát a B futárcég szállítja. Az A csomagjainak 4, a B csomagjainak 10 százaléka késik. Mekkora eséllyel késik egy csomag? Egy késő csomagot mekkora eséllyel szállított a B? És független-e a késés attól, hogy B szállítja? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: 'Egy webáruház csomagjainak 70%-át az A, 30%-át a B futárcég szállítja. Az A csomagjainak 4%-a, a B csomagjainak 10%-a késik.\na) Mekkora valószínűséggel késik egy véletlenül választott csomag?\nb) Egy csomag késett. Mekkora valószínűséggel szállította a B cég?\nc) Független-e a „késik” és a „B szállítja” esemény?' }), telj(SZUNET().show)] },
    ] },
    // 20
    { kicker: 'Most te jössz!', title: 'Megoldás: a késő csomag', steps: [
      S('Két út vezet a késéshez. Az A felől 0,028, a B felől 0,030.', TR('f', CSOMAG, 'két futárcég: 0,7 és 0,3; késés: 0,04 és 0,10', 600), M('f', 'l0_0', 'l1_0'), sor('blue', '1', '0,7 · 0,04 = 0,028      0,3 · 0,1 = 0,030')),
      S('a) Összeadjuk őket: 0,058.', sor('green', 'a', 'P(késik) = 0,028 + 0,030 = 0,058')),
      S('b) A feltétel a késés. 0,030 osztva 0,058-cal, körülbelül 0,517. Pedig a B csak a csomagok 30 százalékát viszi!', sor('purple', 'b', `P(B | késik) = ${P('0,030', '0,058')} ≈ 0,517`)),
      S('c) A B csomagjainál a késés esélye 0,1, általában viszont 0,058. A feltétel változtat rajta, tehát nem függetlenek.', sor('red', 'c', 'P(késik | B) = 0,1 ≠ 0,058 = P(késik)')),
      S('Ha mindhárom megvan, a Bayes-tételt is érted!', telj(valasz('a) <b>0,058</b>      b) <b>≈ 0,517</b>      c) <b>nem függetlenek</b>'))),
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      S('Foglaljuk össze! Uniónál a metszetet le kell vonni.', sor('blue', '1', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)')),
      S('A feltétel az új nevező.', sor('purple', '2', `P(A | B) = ${P('P(A ∩ B)', 'P(B)')}`)),
      S('A függetlenséget szorzattal döntjük el, nem megérzéssel.', sor('green', '3', 'független   ⟷   P(A ∩ B) = P(A) · P(B)')),
      S('Teljes valószínűség: az utak összege. Bayes: a kérdezett út osztva az összes jó úttal.', sor('amber', '4', 'Bayes: a kérdezett út   :   az összes jó út')),
      S('A következő videóban emelt szintű érettségi feladatokat oldunk meg. Ügyes voltál, szia!', eredmeny('Elakadtál? Képzelj el 1000 embert! 💪')),
    ] },
  ],
};
