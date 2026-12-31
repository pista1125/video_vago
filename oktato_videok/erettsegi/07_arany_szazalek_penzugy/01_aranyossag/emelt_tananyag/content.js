// Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek · 7.1 Egyenes és fordított arányosság, arányos osztás · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/07-arany-szazalek-penzugy/01-aranyossag (theory.tsx, emelt rész)
// Csak elmélet és kidolgozott minták; a hivatalos és a gyakorló feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Az átlagsebesség (harmonikus közép) az 5.1 E és a 6.1 E videóban már szerepelt, ezért itt nincs.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const VON = A.VON;
const O4 = '1.4fr 1fr 1fr 1fr';

// ---- hasonló négyzetek: 1 egység oldalú → 3 egység oldalú (9 kis négyzet); kulcsok: kis (látszik), nagy (keret), racs (a 9 kis négyzet), fel (feliratok) ----
const E = 90, NX = 340, NY = 40;
let r = '';
for (let i = 1; i < 3; i++) r += `<path d="M${NX + i * E} ${NY}V${NY + 3 * E}M${NX} ${NY + i * E}H${NX + 3 * E}" stroke="${VON}" stroke-width="3" stroke-dasharray="10 8"/>`;
const NEGYZETEK = A.svg(700, 420,
  A.resz('kis', `<rect data-sz="" x="60" y="${NY + 2 * E}" width="${E}" height="${E}" fill="${A.C.kek}" stroke="${VON}" stroke-width="5"/>`
    + A.tx(60 + E / 2, NY + 3 * E + 36, '1 cm', 32) + A.tx(60 + E / 2, NY + 3 * E + 76, 'T = 1', 32, { c: A.TON.blue }))
  + A.resz('nagy', `<rect data-sz="" x="${NX}" y="${NY}" width="${3 * E}" height="${3 * E}" fill="${A.C.sarga}" stroke="${VON}" stroke-width="5"/>`
    + A.tx(NX + 1.5 * E, NY + 3 * E + 36, '3 cm', 32), true)
  + A.resz('racs', r, true)
  + A.resz('fel', A.tx(NX + 1.5 * E, NY + 3 * E + 76, 'T = 3² = 9', 32, { c: A.TON.amber }), true), 560);

module.exports = {
  id: 'erettsegi_7_1_emelt_aranyossag',
  course: 'Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek',
  lesson: 'Arányosság emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az arányosság emelt szintű videója. A középszintű egyenes és fordított arányosságra építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! A pizzériában a 32 centis pizza 3200 forint, a 24 centis 2000 forint. Melyik olcsóbb, ha azt nézed, mennyi pizzát kapsz a pénzedért?',
      show: [{ t: 'emoji', e: '🍕', at: 0.1 }, { t: 'iras', text: '32 cm → 3200 Ft', at: 0.35 }, { t: 'iras', text: '24 cm → 2000 Ft', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A válasz a videóban jön.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: arányok láncba kapcsolása, arányos osztás feltétellel, fordítottan arányos osztás, összetett arányosság, és méretarány területre és térfogatra.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Arányok láncba kapcsolása', szo: 'láncba' }, { html: 'Arányos osztás feltétellel', szo: 'feltétellel' },
        { html: 'Összetett arányosság', szo: 'összetett' }, { html: 'Terület- és térfogatarány', szo: 'területre' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 7.1', title: 'Arányosság emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten az arányosság ritkán önálló feladat. Egy hosszabb modellezési feladat egyik lépése: fogyasztás, keverés, gyártás, térkép.', show: kiemelt('purple', 'Modellezés', 'Az arányosság egy <b>többlépéses</b> feladat része.') },
      { say: 'Gyakran több arányt kell összekapcsolni, vagy egy feltételhez igazítani az osztást.', show: sor('blue', '1', 'láncba kapcsolt arányok, osztás feltétellel, fordítottan arányos osztás') },
      { say: 'Több mennyiség egyszerre változik: gépek, napok, órák. Ez az összetett arányosság.', show: sor('green', '2', 'összetett arányosság: több változó egyszerre') },
      { say: 'És hasonló alakzatoknál a terület és a térfogat nem úgy változik, mint a hosszúság.', show: sor('amber', '3', `méretarány: hossz · M,   terület · M${'<sup>2</sup>'},   térfogat · M${'<sup>3</sup>'}`) },
      { say: 'A hivatalos feladatok közül a lisztkeverést a 6.1-es emelt videóban, a fedélzeti számítógépet a 6.1-es és a mostani feladatmegoldó videóban látod.', show: jegyzet('Hivatalos feladatok: 2022. máj. 7. a) (6.1 E), 2021. okt. 2. (6.1 E és a feladatmegoldó)') },
    ] },
    // 3
    { kicker: 'Láncba kapcsolás', title: 'Két arány összekapcsolása', steps: [
      { say: 'Tudjuk, hogy a az b-hez úgy aránylik, mint 5 a 6-hoz, és b a c-hez, mint 4 a 7-hez. Mi az a, b, c közös aránya? A b mindkettőben szerepel, de egyszer 6, egyszer 4.',
        show: [fej(['', 'a', 'b', 'c'], O4), tabla(['a : b', '5', '6', ''], O4), tabla(['b : c', '', '4', '7'], O4)] },
      { say: 'A közös tagot azonos számra kell bővíteni. A 6 és a 4 legkisebb közös többszöröse 12.', show: sor('purple', '1', 'a b értékei: 6 és 4   ⟶   lkkt(6; 4) = 12') },
      { say: 'Az első arányt kettővel szorzom: 10 a 12-höz. A másodikat hárommal: 12 a 21-hez.', show: [tabla(['a : b  (· 2)', '10', '12', ''], O4), tabla(['b : c  (· 3)', '', '12', '21'], O4)] },
      { say: 'Most már a b mindkettőben 12, összeolvashatjuk: 10 a 12-höz a 21-hez.', show: eredmeny('a : b : c = 10 : 12 : 21') },
      { say: 'Ellenőrzés: 10 a 12-höz egyszerűsítve 5 a 6-hoz, 12 a 21-hez egyszerűsítve 4 a 7-hez. Stimmel.', show: ELL('10 : 12 = 5 : 6,   12 : 21 = 4 : 7 ✓') },
      { say: 'A tipikus hiba: egyszerűen egymás mellé írni, 5 a 6-hoz a 7-hez. Ez rossz, mert a b-nek két különböző értéke volt.', show: jegyzet('5 : 6 és 4 : 7 ⟶ 5 : 6 : 7? Rossz! A közös tagot előbb egyenlővé kell tenni.') },
    ] },
    // 4
    { kicker: 'Láncba kapcsolás', title: 'Alkalmazás: színes golyók', steps: [
      { say: 'Egy dobozban 155 golyó van. A pirosak és a kékek aránya 3 a 4-hez, a kékek és a zöldek aránya 6 az 5-höz. Hány golyó van az egyes színekből?', show: sor('blue', '❓', 'piros : kék = 3 : 4,      kék : zöld = 6 : 5,      összesen 155') },
      { say: 'A közös tag a kék: egyszer 4, egyszer 6. A legkisebb közös többszörös 12.', show: sor('purple', '1', 'lkkt(4; 6) = 12:      3 : 4 = 9 : 12,      6 : 5 = 12 : 10') },
      { say: 'A közös arány: 9 a 12-höz a 10-hez. Innen ez már egy egyszerű arányos osztás. Egy rész legyen x: 9x plusz 12x plusz 10x egyenlő 155.', show: [sor('blue', '2', 'piros : kék : zöld = 9 : 12 : 10'), lev('9x + 12x + 10x', '155', 'összevonás')] },
      { say: 'Vagyis 31x egyenlő 155. Osztunk 31-gyel: egy rész 5 golyó.', show: [lev('31x', '155', ': 31'), lev('x', '5')] },
      { say: '45 piros, 60 kék és 50 zöld golyó van.', show: valasz('<b>45</b> piros,   <b>60</b> kék,   <b>50</b> zöld') },
      { say: 'Ellenőrzés: összesen 155, 45 a 60-hoz 3 a 4-hez, 60 az 50-hez 6 az 5-höz.', show: ELL('45 + 60 + 50 = 155,   45 : 60 = 3 : 4,   60 : 50 = 6 : 5 ✓') },
      { say: 'Három aránynál ugyanígy, lépésenként: előbb kettőt kapcsolsz össze, aztán a harmadikat.', show: jegyzet('Három arány: előbb a : b : c, utána ehhez kapcsolod a c : d-t.') },
    ] },
    // 5
    { kicker: 'Arányos osztás', title: 'Arányos osztás feltétellel', steps: [
      { say: 'Három testvér egy összeget 2 a 3-hoz a 4-hez arányban oszt el. Ha a legidősebb 6000 forintot átadna a legfiatalabbnak, mindhárman ugyanannyit kapnának. Mekkora volt az összeg?', show: sor('blue', '❓', '2 : 3 : 4 arányban;   ha a legidősebb 6000 Ft-ot átad a legfiatalabbnak, egyenlő részek') },
      { say: 'Itt az összeg ismeretlen, de van egy feltétel. Legyen egy rész x. A részek: 2x, 3x és 4x.', show: sor('blue', '1', 'részek:   2x,   3x,   4x') },
      { say: 'Az átadás után a legidősebbnek 4x mínusz 6000, a legfiatalabbnak 2x plusz 6000 jut, és ez a kettő egyenlő. Kivonunk mindkét oldalból 2x-et.', show: [lev('4x − 6000', '2x + 6000', '− 2x'), lev('2x − 6000', '6000', '+ 6000')] },
      { say: 'Hozzáadunk 6000-et: 2x egyenlő 12 ezer. Osztunk 2-vel: x egyenlő 6000.', show: [lev('2x', '12 000', ': 2'), lev('x', '6000')] },
      { say: 'Egy rész 6000 forint, kilenc rész 54 ezer.', show: sor('green', '2', 'összeg:   2x + 3x + 4x = 9x = 9 · 6000 = 54 000 Ft') },
      { say: 'Ellenőrzés: a részek 12, 18 és 24 ezer. Az átadás után 18, 18 és 18 ezer. Valóban mindenki ugyanannyit kap.', show: ELL('12 000 + 6000 = 18 000 = 3x,   24 000 − 6000 = 18 000 ✓') },
      { say: 'Az összeg 54 ezer forint. A módszer: egy rész legyen x, és a feltételből írd fel az egyenletet.', show: valasz('az összeg <b>54 000 Ft</b>') },
    ] },
    // 6
    { kicker: 'Arányos osztás', title: 'Fordítottan arányos osztás', steps: [
      { say: 'Egy versenyen 180 ezer forint jutalmat a futásidővel fordítottan arányosan osztanak el: aki gyorsabb, többet kap. Az idők 3, 4 és 6 perc.', show: sor('blue', '❓', '180 000 Ft,   az idők: 3, 4, 6 perc,   fordítottan arányosan') },
      { say: 'Fordítottan arányos osztásnál a részek a reciprokokkal arányosak: egyharmad az egynegyedhez az egyhatodhoz.', show: kiemelt('purple', 'Fordítottan arányos osztás', `a, b, c-vel fordítottan arányosan  =  ${T('1', 'a')} : ${T('1', 'b')} : ${T('1', 'c')}  arányban`) },
      { say: 'Szorozzunk a nevezők legkisebb közös többszörösével, 12-vel: 4 a 3-hoz a 2-höz.', show: sor('blue', '1', `${T('1', '3')} : ${T('1', '4')} : ${T('1', '6')}   (· 12)   =   4 : 3 : 2`) },
      { say: 'Most ez egy egyenes arányos osztás. Egy rész legyen x: 4x plusz 3x plusz 2x, vagyis 9x egyenlő 180 ezer. Osztunk 9-cel: x egyenlő 20 ezer.', show: [lev('4x + 3x + 2x', '180 000', 'összevonás'), lev('9x', '180 000', ': 9'), lev('x', '20 000')] },
      { say: 'A jutalmak: 4-szer, 3-szor és 2-szer 20 ezer, vagyis 80, 60 és 40 ezer forint.', show: sor('green', '2', '4x = 80 000 Ft,   3x = 60 000 Ft,   2x = 40 000 Ft') },
      { say: 'Ellenőrzés: fordított arányosságnál a szorzat állandó. 80 ezerszer 3, 60 ezerszer 4, 40 ezerszer 6: mindegyik 240 ezer.', show: ELL('80 000 · 3 = 60 000 · 4 = 40 000 · 6 = 240 000 ✓') },
      { say: 'A tipikus hiba: 3 a 4-hez a 6-hoz arányban osztani, és a végén fordítva kiosztani. Az a 13 részből jönne, és rossz eredményt ad!', show: jegyzet('Rossz: 3 : 4 : 6 arányban osztani, és „megfordítani” a sorrendet. Jó: a reciprokok aránya!') },
    ] },
    // 7
    { kicker: 'Összetett arányosság', title: 'Egységre hozás', steps: [
      { say: 'Négy gép napi 8 órában 6 nap alatt 2880 alkatrészt gyárt. Hány nap alatt gyárt 6 ilyen gép napi 10 órában 4500 alkatrészt?', show: sor('blue', '❓', '4 gép · 8 óra/nap · 6 nap → 2880 db;      6 gép · 10 óra/nap · ? nap → 4500 db') },
      { say: 'A legbiztosabb módszer az egységre hozás: mennyit gyárt 1 gép 1 óra alatt? Összesen 4-szer 8-szor 6, vagyis 192 gépórát dolgoztak.', show: sor('blue', '1', '4 · 8 · 6 = 192 gépóra   →   2880 db') },
      { say: '2880 osztva 192-vel: egy gép egy óra alatt 15 alkatrészt gyárt.', show: sor('purple', '2', '1 gépóra → 2880 : 192 = 15 db') },
      { say: 'Az új helyzetben naponta 6-szor 10, vagyis 60 gépóra jut, ez napi 900 alkatrész. A 4500-hoz 5 nap kell.', show: sor('green', '3', '6 · 10 = 60 gépóra/nap → 60 · 15 = 900 db/nap   ⟶   4500 : 900 = 5 nap') },
      { say: 'Ellenőrzés: 6 gép, 10 óra, 5 nap, gépóránként 15 darab: 6-szor 10-szer 5-ször 15, az 4500.', show: ELL('6 · 10 · 5 · 15 = 4500 ✓') },
      { say: 'Ugyanezt egyetlen képlettel is felírhatod: a darabszám osztva a gépórák számával állandó.', show: eredmeny(`${T('D₁', 'G₁ · H₁ · N₁')} = ${T('D₂', 'G₂ · H₂ · N₂')}      (darab, gép, óra/nap, nap)`) },
    ] },
    // 8
    { kicker: 'Összetett arányosság', title: 'Melyik irányba hat?', steps: [
      { say: 'Ugyanez a gyár: hány gép kell, hogy napi 12 órában 3 nap alatt 5400 alkatrész készüljön?', show: sor('blue', '❓', '? gép · 12 óra/nap · 3 nap → 5400 db') },
      { say: 'Legyen a gépek száma G. Egy gép egy óra alatt 15 darabot gyárt, ezért G-szer 12-szer 3-szor 15 egyenlő 5400. Vagyis 540-szer G egyenlő 5400. Osztunk 540-nel: G egyenlő 10. Tehát 10 gép kell.', show: [lev('G · 12 · 3 · 15', '5400', 'összeszorzás'), lev('540 · G', '5400', ': 540'), lev('G', '10')] },
      { say: 'Ellenőrzés: 10-szer 12-szer 3-szor 15, az 5400.', show: ELL('10 · 12 · 3 · 15 = 5400 ✓') },
      { say: 'Gondold végig az irányokat! Több alkatrészhez több gép kell: ez egyenes arányosság.', show: sor('blue', '2', 'darab ↑ ⟶ gép ↑:   egyenes') },
      { say: 'Több órához vagy több naphoz kevesebb gép elég: ez fordított arányosság. Ezért kerülnek az órák és a napok a nevezőbe.', show: sor('purple', '3', 'óra ↑ vagy nap ↑ ⟶ gép ↓:   fordított (a nevezőben)') },
      { say: 'A középszintű videó kerítéses fejtörője is ilyen volt: ott két mennyiség egyszerre duplázódott, ezért négyszeres lett az eredmény.', show: jegyzet('Emlékszel? 3 ember 3 nap → 3 kerítés, 6 ember 6 nap → 12 kerítés: ez is összetett arányosság.') },
    ] },
    // 9
    { kicker: 'Méretarány', title: 'Terület: M²', steps: [
      { say: 'Mi történik a területtel, ha egy alakzatot háromszorosára nagyítunk? Nézzük egy 1 centis négyzettel!', show: [{ ...A.abra('nq', NEGYZETEK, 'egy kis négyzet és a háromszorosára nagyított négyzet'), bal: true, w: 560 }, sor('blue', '1', 'oldal: 1 cm,   terület: 1 cm²')] },
      { say: 'A nagyított négyzet oldala 3 centi.', show: [cs('nq', { mutat: ['nagy'] }), sor('amber', '2', 'nagyítás háromszorosra: oldal 3 cm')] },
      { say: 'Hány kis négyzet fér bele? Mindkét irányban 3, összesen 9. A terület nem a háromszorosára, hanem a kilencszeresére nőtt!', show: [cs('nq', { mutat: ['racs', 'fel'] }), sor('amber', '3', 'terület: 3 · 3 = 9-szeres')] },
      { say: 'Általában: ha a hosszúságok M-szeresre nőnek, a területek M négyzetszeresre, a térfogatok M köbszörösre.', show: telj(kiemelt('purple', 'Hasonló alakzatok, 1 : M', `hosszúság: · M          terület: · M${'<sup>2</sup>'}          térfogat (és azonos anyagnál a tömeg): · M${'<sup>3</sup>'}`)) },
      { say: 'Térképen: 1 a 25 ezerhez méretarányban 1 centi 250 méter. Akkor 1 négyzetcenti 250-szer 250, az 62 500 négyzetméter, vagyis 6,25 hektár.', show: telj(sor('blue', '4', `1 : 25 000:   1 cm ↔ 250 m   ⟶   1 cm${'<sup>2</sup>'} ↔ 62 500 m${'<sup>2</sup>'} = 6,25 ha`)) },
      { say: 'Egy tó a térképen 8 négyzetcenti. A valóságban 8-szor 6,25, az 50 hektár, vagyis fél négyzetkilométer.', show: telj(sor('green', '5', `8 cm${'<sup>2</sup>'} ↔ 8 · 6,25 = 50 ha = 0,5 km${'<sup>2</sup>'}`)) },
    ] },
    // 10
    { kicker: 'Méretarány', title: 'Térfogat és tömeg: M³', steps: [
      { say: 'Egy szoborról 1 az 5-höz arányú kicsinyített másolat készül ugyanabból az anyagból. A kis szobor 2,4 kilogramm. Hány kilogramm az eredeti?', show: sor('blue', '❓', 'kicsinyítés 1 : 5,   kis szobor: 2,4 kg   ⟶   eredeti: ?') },
      { say: 'A tömeg azonos anyagnál a térfogattal arányos, a térfogat pedig az M köbével. 5 a köbön az 125.', show: sor('purple', '1', `térfogat és tömeg: · 5${'<sup>3</sup>'} = · 125`) },
      { say: 'Az eredeti szobor 2,4-szer 125, az 300 kilogramm.', show: sor('green', '2', '2,4 kg · 125 = 300 kg') },
      { say: 'A kis szobor lefestéséhez 0,3 liter festék kellett. A festék a felülettel arányos, az pedig az M négyzetével: 25-ször annyi, 7,5 liter.', show: sor('amber', '3', `festék (felület): · 5${'<sup>2</sup>'} = · 25   ⟶   0,3 · 25 = 7,5 liter`) },
      { say: 'Ugyanaz a nagyítás, mégis háromféle szorzó: a magasság 5-szörös, a festék 25-szörös, a tömeg 125-szörös.', show: valasz('magasság <b>· 5</b>,   festék <b>· 25</b>,   tömeg <b>· 125</b>') },
      { say: 'A tipikus hiba: a tömeget is csak 5-tel szorozni. Kérdezd meg mindig: hosszúság, terület vagy térfogat?', show: jegyzet('Mindig kérdezd meg: hosszúság (M), terület (M²) vagy térfogat (M³)?') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a pizza', steps: [
      { say: 'És itt a videó eleji kérdés! A 32 centis pizza 3200 forint, a 24 centis 2000. Melyik olcsóbb?', show: sor('blue', '❓', '32 cm → 3200 Ft;      24 cm → 2000 Ft') },
      { say: 'Az ár aránya 3200 a 2000-hez, vagyis 1,6. A nagy pizza 1,6-szer drágább.', show: sor('blue', '1', 'árak aránya:   3200 : 2000 = 1,6') },
      { say: 'De a pizza mennyisége a területtel arányos! Az átmérők aránya 32 a 24-hez, vagyis 4 a 3-hoz, a területeké ennek a négyzete: 16 a 9-hez, körülbelül 1,78.', show: sor('purple', '2', `területek aránya:   (${T('4', '3')})${'<sup>2</sup>'} = ${T('16', '9')} ≈ 1,78`) },
      { say: 'Tehát 1,78-szor annyi pizzát kapsz, és csak 1,6-szor annyit fizetsz. A nagy pizza éri meg jobban!', show: valasz('a <b>32 cm-es</b> pizza az olcsóbb (≈ 4,0 Ft/cm², a kicsi ≈ 4,4 Ft/cm²)') },
      { say: 'Négyzetcentinként a nagy kb. 4 forint, a kicsi kb. 4,4 forint. A méret kétszeresénél a terület négyszeres: ezért éri meg a nagyobb.', show: ELL('3200 : (16² · π) ≈ 3,98 Ft/cm²,   2000 : (12² · π) ≈ 4,42 Ft/cm² ✓') },
    ] },
    // 12
    { kicker: 'Modellezés', title: 'Ötvözetek keverése arányokkal', steps: [
      { say: 'Az egyik ötvözetben a réz és a cink aránya 2 a 3-hoz, a másikban 3 az 1-hez. Milyen arányban keverjük össze őket, hogy a keverékben ugyanannyi réz legyen, mint cink?', show: sor('blue', '❓', 'I.: réz : cink = 2 : 3,      II.: réz : cink = 3 : 1,      keverék: 1 : 1') },
      { say: 'Az arányból kiszámolom a részeket. Az elsőben a réz kétötöd, a cink háromötöd. A másodikban a réz háromnegyed, a cink egynegyed.', show: sor('blue', '1', `I.: réz ${T('2', '5')}, cink ${T('3', '5')}          II.: réz ${T('3', '4')}, cink ${T('1', '4')}`) },
      { say: 'Legyen x kiló az elsőből, y kiló a másodikból. A réz és a cink mennyisége egyenlő legyen.', show: lev(`${T('2', '5')}x + ${T('3', '4')}y`, `${T('3', '5')}x + ${T('1', '4')}y`, `− ${T('1', '4')}y`) },
      { say: 'Az x-es tagokat jobbra, az y-osakat balra rendezzük. Mindkét oldalból kivonunk egynegyed y-t: így egyketted y marad a bal oldalon. Aztán kivonunk kétötöd x-et: a jobb oldalon egyötöd x marad.', show: [lev(`${T('2', '5')}x + ${T('1', '2')}y`, `${T('3', '5')}x`, `− ${T('2', '5')}x`), lev(`${T('1', '2')}y`, `${T('1', '5')}x`, '· 10')] },
      { say: 'Szorzunk 10-zel: 5y egyenlő 2x. Ez akkor teljesül, ha x az 5 rész, y pedig 2 rész: x az y-hoz úgy aránylik, mint 5 a 2-höz.', show: [lev('5y', '2x', ': 2y'), lev(T('5', '2'), T('x', 'y'), 'vagyis x : y = 5 : 2')] },
      { say: 'Ellenőrzés: 5 kiló az elsőből és 2 a másodikból. Réz: 2 plusz 1,5, az 3,5. Cink: 3 plusz 0,5, az is 3,5.', show: ELL('réz: 2 + 1,5 = 3,5 kg,   cink: 3 + 0,5 = 3,5 kg ✓') },
      { say: 'Az első és a második ötvözetet 5 a 2-höz arányban kell összekeverni.', show: valasz('I. : II. = <b>5 : 2</b>') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Ha a az b-hez 2 az 5-höz, b a c-hez 3 a 4-hez, mi a három szám közös aránya? b) Egy 1 a 40 ezerhez térképen egy erdő 15 négyzetcenti. Hány négyzetkilométer? c) Ossz el 160-at 2-vel, 5-tel és 10-zel fordítottan arányosan! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  a : b = 2 : 5,  b : c = 3 : 4.   a : b : c = ?\nb)  Egy 1 : 40 000 méretarányú térképen egy erdő területe 15 cm². Hány km² a valóságban?\nc)  Oszd fel a 160-at a 2, 5 és 10 számokkal fordítottan arányosan!' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a b értékei 5 és 3, a legkisebb közös többszörös 15: 6 a 15-höz a 20-hoz.', show: sor('blue', 'a', '2 : 5 = 6 : 15,   3 : 4 = 15 : 20   ⟶   a : b : c = 6 : 15 : 20') },
      { say: 'A b) részben 1 centi 400 méter, vagyis 0,4 kilométer. 1 négyzetcenti 0,16 négyzetkilométer, 15 négyzetcenti 2,4.', show: sor('purple', 'b', `1 cm ↔ 0,4 km   ⟶   1 cm${'<sup>2</sup>'} ↔ 0,16 km${'<sup>2</sup>'}   ⟶   15 · 0,16 = 2,4 km${'<sup>2</sup>'}`) },
      { say: 'A c) részben a reciprokok aránya, 10-zel szorozva, 5 a 2-höz az 1-hez. 8 rész, egy rész 20: a részek 100, 40 és 20.', show: [sor('green', 'c', `${T('1', '2')} : ${T('1', '5')} : ${T('1', '10')} = 5 : 2 : 1   ⟶   100,   40,   20`), ELL('100 · 2 = 40 · 5 = 20 · 10 = 200 ✓')] },
    ] },
    // 14
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Két arány összekapcsolásánál a közös tagot a legkisebb közös többszörösre bővíted.', show: sor('blue', '1', 'láncba kapcsolás: a közös tag ⟶ lkkt') },
      { say: 'Fordítottan arányos osztásnál a reciprokok arányában osztasz, és a végén a szorzattal ellenőrzöl.', show: sor('purple', '2', `fordítottan arányos osztás: ${T('1', 'a')} : ${T('1', 'b')} : ${T('1', 'c')}`) },
      { say: 'Összetett arányosságnál egységre hozol: 1 gép, 1 óra.', show: sor('green', '3', 'összetett arányosság: egységre hozás, vagy D : (G · H · N) állandó') },
      { say: 'Méretaránynál: hosszúság M, terület M négyzet, térfogat és tömeg M köb.', show: sor('amber', '4', `hossz · M,   terület · M${'<sup>2</sup>'},   térfogat · M${'<sup>3</sup>'}`) },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
