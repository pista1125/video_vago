// Érettségi · 12. Trigonometria · 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög · FELADATMEGOLDÁS (középszint)
// Kilenc hivatalos (OH) középszintű feladat: 2022. máj. 5., 2023. okt. 3. (a szög része), 2022. okt. 14. a), 2026. máj. 16. c), 2025. máj. 14. a),
// 2023. okt. 14. c), 2023. máj. 14. b), 2021. máj. 14. a), 2021. okt. 16. a) – összesen 33 pont, a pontozás a javítási-értékelési útmutatókból; fejtörő (létra) és házi kihívás.
// További gyakorlásra (a 21. dián): 2020. okt. 14. b), 2026. okt. 16. a). Csak visszautalás: 2023. okt. 3. átfogója és 2023. máj. 14. a) – 11.2 FM; 2021. máj. 14. b), 2023. okt. 14. a)–b), 2025. máj. 14. b), 2022. okt. 14. b) – 12.3.
// Párja: ../tananyag (annak példáit nem ismétli). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 23. Ábrák: ../abrak121.js.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const D = require('../abrak121');

const telj = (e) => ({ ...e, teljes: true });
const EGY = (s) => `<span style="display:inline-block;width:0;white-space:nowrap">${s}</span>`;   // hosszú jobb oldal egy sorban, az egyenlőségjelek maradnak egymás alatt
const N = (x) => `${x}<sup>2</sup>`;
const AB = D.AB;
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5, show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const a1 = 'α<sub>1</sub>', a2 = 'α<sub>2</sub>';

const F1 = D.harom({ b: 5 / D.tg(32), a: 5, alfa: '32°', beta: '58°', also: 'b = ?', jobb: '5 cm', rejt: ['beta'], c: { also: 'piros', jobb: 'kek' } });
const F2 = D.harom({ b: 24, a: 10, alfa: 'α', also: '24 cm', jobb: '10 cm', atfogo: '26 cm', rejt: ['atfogo'], c: { also: 'zold', jobb: 'kek' }, ivr: 90 });
const LETRA = D.letra({ l: Math.sqrt(17), m: 4, mag: '4x', magJobb: true, tav: 'x', szog: 'α', rejt: ['mag', 'tav'] });

module.exports = {
  id: 'erettsegi_12_1_derekszogu_haromszog_feladatmegoldas',
  course: 'Érettségi · 12. Trigonometria',
  lesson: 'Hegyesszögek szögfüggvényei – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a szinuszt, a koszinuszt és a tangenst. Most érettségi feladatokon gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy régi ökölszabály szerint a létra alja negyedannyira legyen a faltól, mint amilyen magasra a létra felér. Hány fokos szögben áll ilyenkor a létra?',
      show: [{ t: 'emoji', e: '🪜', at: 0.15 }, { t: 'iras', text: 'magasság : távolság = 4 : 1', at: 0.55 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a negyedik feladat után megkapod. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesznek rövid kérdések egy derékszögű háromszögről, egy lépcsőkorlát, egy világítótorony, négyszögek szögei, és a végén egy trapéz meg egy háromszög a koordináta-rendszerben.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Befogó és szög', szo: 'rövid' }, { html: 'Korlát, világítótorony', szo: 'lépcsőkorlát' },
        { html: 'Négyszögek szögei', szo: 'négyszögek' }, { html: 'Trapéz, koordináták', szo: 'trapéz' }] } },
    { say: 'Papírt, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 12. Trigonometria · 12.1', title: 'Hegyesszögek szögfüggvényei – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'A másik befogó', steps: [
      KARTYA('Az első feladat 2022 májusából, 3 pontért. Egy derékszögű háromszög egyik befogója 5 centi hosszú, a háromszög ezzel szemközti szöge 32 fokos. Számítsd ki a másik befogó hosszát!',
        1, 1, '2022. május · I. rész, 5. feladat', 3, 'Egy derékszögű háromszög egyik befogója 5 cm hosszú, a háromszög ezzel szemközti szöge 32°-os. Számítsa ki a másik befogó hosszát! Megoldását részletezze!'),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: a két befogó és a tangens', steps: [
      { say: 'Az ábra: az 5 centis befogó a 32 fokkal szemben van. A másik, a b, a szög mellett fekszik.',
        show: [AB('f', F1, 'derékszögű háromszög, 32 fokos szög, szemközti befogó 5 cm', 600), sor('blue', '1', 'szemközti: 5 cm    melletti: b = ?')] },
      { say: 'Szemközti és melletti: ez a tangens. Tangens 32 fok egyenlő 5 per b.', show: lev('tg 32°', tort(5, 'b'), '· b') },
      { say: 'A b a nevezőben van, ezért mindkét oldalt megszorzom b-vel: b-szer tangens 32 fok egyenlő 5.', show: lev('b · tg 32°', '5', ': tg 32°') },
      { say: 'Osztok tangens 32 fokkal: b egyenlő 5 per tangens 32 fok, körülbelül 8 centi.', show: [lev('b', tort(5, 'tg 32°')), valasz('b ≈ <b>8 cm</b>')] },
      { say: 'Másik út: a harmadik szög 58 fok, és hozzá képest a b a szemközti befogó. Így szorozhatsz: 5-ször tangens 58 fok, ez is 8.',
        show: [cs('f', { mutat: ['beta'] }), ELL('b = 5 · tg 58° ≈ 8,00 ✓')] },
      { say: 'A felírás 2 pont, az eredmény 1 pont. Ha 3,1 centi jött ki, szoroztál osztás helyett.', show: telj(pontok('tg 32° = 5 / b: 2 + b ≈ 8 cm: 1      (3,1 cm? szoroztál osztás helyett!)')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Szög a két befogóból', steps: [
      KARTYA('A második feladat 2023 októberéből való. Egy derékszögű háromszög két befogója 10 és 24 centi. Számítsd ki az átfogót, és a 10 centis befogóval szemközti szöget! Az átfogót a 11.2-es feladatvideóban már kiszámoltuk, most a szög a kérdés, ez 2 pont.',
        2, 1, '2023. október · I. rész, 3. feladat', 4, 'Egy derékszögű háromszög két befogója 10 és 24 cm hosszú. Számítsa ki az átfogó hosszát, és a 10 cm-es befogóval szemközti szög nagyságát! Válaszát indokolja!'),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a tangens visszakeresése', steps: [
      { say: 'Az ábra: az alfával szemben a 10, mellette a 24 centis befogó.',
        show: [AB('f', F2, 'derékszögű háromszög 10 és 24 cm-es befogóval', 600), sor('blue', '1', 'szemközti: 10    melletti: 24')] },
      { say: 'Ismét tangens: 10 per 24, körülbelül 0,4167.', show: [lev('tg α', tort(10, 24)), lev('tg α', '0,4167', 'tg⁻¹', { jel: '≈' })] },
      { say: 'Visszakeresve az alfa körülbelül 22,6 fok.', show: valasz('α ≈ <b>22,6°</b>') },
      { say: 'Ellenőrzés: az átfogó 26, és 10 per 26 szinuszból is 22,6 fok jön ki.', show: [cs('f', { mutat: ['atfogo'] }), ELL(`sin α = ${tort(10, 26)}   ⟶   α ≈ 22,6° ✓`)] },
      { say: 'Miért érdemes a tangenst választani? Mert a két megadott adatból számol. Ha az átfogót elrontod, a szög attól még jó marad.',
        show: telj(jegyzet('Az eredeti adatokból számolj: akkor a hiba nem megy tovább!')) },
      { say: 'Az összefüggés 1 pont, a szög 1 pont.', show: telj(pontok('átfogó: 1 + 1   ·   tg α felírása: 1 + α ≈ 22,6°: 1')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'A lépcsőkorlát', steps: [
      KARTYA('A harmadik feladat 2022 októberéből, 3 pontért. Egy lépcsőkorlát részletének oldalnézete paralelogramma alakú. A függőleges oldalai 80 centisek, a távolságuk 115 centi, a másik két oldal 125 centi. A fí szög az alsó oldal vízszintessel bezárt szöge. Igazold számítással, hogy egész fokra kerekítve fí egyenlő 23 fok!',
        3, 1, '2022. október · II. rész, 14. a)', 3, 'A képen látható lépcsőkorlát egy részletének oldalnézete paralelogramma alakú. A paralelogramma függőleges oldalai 80 cm hosszúak, távolságuk 115 cm. A másik két oldal hossza 125 cm.\na) A φ szög a paralelogramma alsó oldalának a vízszintessel bezárt szöge. Számítással igazolja, hogy (egész fokra kerekítve) φ = 23°!'),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: hol a derékszögű háromszög?', steps: [
      { say: 'Az ábra: a függőleges oldalak távolságát vízszintesen mérjük, ez a 115 centi.', show: AB('k', D.korlat(), 'paralelogramma alakú korlát, függőleges oldalai 80, a távolságuk 115, a ferde oldalak 125', 600) },
      { say: 'A függőleges oldal egyenese merőleges a vízszintesre: kész az ABT derékszögű háromszög.', show: [cs('k', { mutat: ['har'] }), sor('blue', '1', 'ABT∆: T-nél derékszög')] },
      { say: 'A 125 az átfogó, a 115 a fí melletti befogó. Ez a koszinusz: 115 per 125, pontosan 0,92.', show: [lev('cos φ', tort(115, 125)), lev('cos φ', '0,92', 'cos⁻¹')] },
      { say: 'Visszakeresve 23,07 fok. Egész fokra kerekítve valóban 23.', show: valasz('φ ≈ 23,07° ≈ <b>23°</b> ✓') },
      { say: 'Igazolásnál írd le a kerekítés előtti értéket is, és ne a 23 fokból indulj ki! A 80 centire itt nem volt szükség.',
        show: [telj(pontok('cos φ = 0,92: 2 + a kerekített 23°: 1')), telj(jegyzet('Felesleges adat is van: a 80 cm ehhez a részhez nem kell!'))] },
    ] },
    // 8
    { kicker: '4. feladat', title: 'A világítótorony árnyéka', steps: [
      KARTYA('A negyedik feladat 2026 májusából, 3 pontért. Egy világítótorony árnyéka 19 méter hosszú, amikor a Nap sugarai 70 fokos szögben érik a Földet. Milyen magas a világítótorony?',
        4, 1, '2026. május · II. rész, 16. c)', 3, 'Egy világítótorony árnyéka 19 méter hosszú, amikor a Nap sugarai 70°-os szögben érik a Földet.\nc) Milyen magas a világítótorony?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: árnyék és napsugár', steps: [
      { say: 'Az ábra: a torony függőleges, az árnyéka a talajon van, tehát a kettő merőleges.', show: [AB('t', D.arnyek(), 'világítótorony és 19 méteres árnyéka', 440), sor('blue', '1', 'torony ⊥ árnyék: derékszögű háromszög')] },
      { say: 'A napsugár a torony tetejét az árnyék végével köti össze, és a talajjal 70 fokot zár be.', show: [cs('t', { mutat: ['sug'] }), sor('amber', '2', 'a 70° a <b>talaj</b> és a napsugár között van')] },
      { say: 'A torony a szemközti, az árnyék a melletti befogó: tangens. h per 19 egyenlő tangens 70 fok. Mindkét oldalt megszorzom 19-cel: h egyenlő 19-szer tangens 70 fok.', show: [lev(tort('h', 19), 'tg 70°', '· 19'), lev('h', '19 · tg 70°')] },
      { say: 'Ez körülbelül 52,2 méter.', show: valasz('a torony ≈ <b>52,2 m</b> magas') },
      { say: 'Ellenőrizd józan ésszel: 45 foknál a torony 19 méter lenne. A Nap ennél magasabban jár, tehát a torony jóval magasabb. Stimmel.', show: ELL('70° &gt; 45°   ⟶   h &gt; 19 m ✓') },
      { say: 'Ha 6,9 méter jött ki, a 70 fokot a torony csúcsához írtad. Az 1 pontos rész a számolás, 2 pont a jó felírás.', show: telj(pontok('tg 70° = h / 19: 2 + h ≈ 52,2 m: 1      (6,9 m? rossz helyre írtad a 70°-ot)')) },
    ] },
    // 10
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a biztonságos létra', steps: [
      { say: 'És itt a videó eleji kérdés! Hány fokban áll a létra, ha az alja negyedannyira van a faltól, mint amilyen magasra felér?',
        show: AB('l', LETRA, 'falnak támasztott létra', 520) },
      { say: 'Legyen a távolság x, ekkor a magasság 4x.', show: [cs('l', { mutat: ['tav', 'mag'] }), sor('blue', '1', 'távolság: x      magasság: 4x')] },
      { say: 'Szemközti per melletti: 4x per x. Az x kiesik, a tangens pontosan 4.', show: [lev('tg α', tort('4x', 'x'), 'egyszerűsítés: x'), lev('tg α', '4', 'tg⁻¹')] },
      { say: 'Visszakeresve körülbelül 76 fok. Mindegy, hogy a létra 2 vagy 10 méteres: csak az arány számít!', show: valasz('α ≈ <b>76°</b>') },
      { say: 'Ha a szög sokkal kisebb, a létra kicsúszhat. Ha sokkal nagyobb, hátrabillenhet.', show: telj(eredmeny('A szög csak az aránytól függ, a létra hosszától nem')) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'A négyszög szöge két darabból', steps: [
      KARTYA('Az ötödik feladat 2025 májusából, 3 pontért. Az ABCD négyszögben AB 12, BC 15, BD 20 centi. Az A csúcsnál derékszög van, a DBC szög 63 fok. Számítsd ki a B csúcsnál lévő belső szöget, a bétát!',
        5, 2, '2025. május · II. rész, 14. a)', 3, 'Az ABCD négyszögben AB = 12 cm, BC = 15 cm, BD = 20 cm. Az A csúcsnál lévő belső szög derékszög, továbbá DBC∢ = 63° (az ábrának megfelelően).\na) Számítsa ki a négyszög B csúcsnál lévő belső szögének (β) nagyságát!'),
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: bontsd fel a BD átlóval!', steps: [
      { say: 'Az ábra: a BD átló a béta szöget két részre vágja. Az egyik 63 fok, a másik hiányzik.', show: [AB('n', D.negyszog25(), 'ABCD négyszög a BD átlóval, A-nál derékszög', 600), sor('blue', '1', 'β = ABD∢ + 63°')] },
      { say: 'Az ABD háromszög derékszögű. A 12 a B szög melletti befogó, a 20 az átfogó: koszinusz, 12 per 20, az 0,6.', show: [cs('n', { mutat: ['abd'] }), lev('cos ABD∢', tort(12, 20)), lev('cos ABD∢', '0,6', 'cos⁻¹')] },
      { say: 'A hiányzó szög körülbelül 53,1 fok.', show: [cs('n', { rejt: ['q'], mutat: ['d1'] }), lev('ABD∢', '53,1°', null, { jel: '≈' })] },
      { say: 'Összeadva: 53,1 plusz 63, az 116,1 fok.', show: valasz('β ≈ 53,1° + 63° = <b>116,1°</b>') },
      { say: 'Tipikus hiba, hogy megállsz 53,1 foknál. Az csak a fél munka! A feladat b) részét, az oldalakat és a területet a 12.3-as videóban találod, mert ahhoz koszinusztétel kell.',
        show: [telj(pontok('cos ABD∢: 1 + 53,1°: 1 + β ≈ 116,1°: 1')), telj(jegyzet('Olvasd vissza a kérdést: a teljes B-nél lévő szög kell!'))] },
    ] },
    // 13
    { kicker: '6. feladat', title: 'A paralelogramma T pontja', steps: [
      KARTYA('A hatodik feladat 2023 októberéből, 3 pontért. Az ABCD paralelogramma AB oldala 8, AC átlója 11 centi, és 32 fokos szöget zárnak be. Az AC átló felezőpontjából az AB-re bocsátott merőleges talppontja T. Mekkora részekre osztja a T pont az AB oldalt?',
        6, 2, '2023. október · II. rész, 14. c)', 3, 'Az ABCD paralelogramma AB oldala 8 cm, AC átlója 11 cm hosszú. Az AB oldal és az AC átló 32°-os szöget zár be egymással.\nAz AC átló felezőpontjából az AB-re bocsátott merőleges szakasz talppontját jelölje T.\nc) Számítsa ki, mekkora részekre osztja az AB oldalt a T pont!'),
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: a fél átló az átfogó', steps: [
      { say: 'Az ábra: legyen F az átló felezőpontja. Innen húzzuk a merőlegest az AB-re.', show: [AB('p', D.paralelogramma23(), 'ABCD paralelogramma az AC átlóval, felezőpontja F', 640), cs('p', { mutat: ['ft'] })] },
      { say: 'Az AFT háromszög derékszögű. Az átfogója az átló fele, 5,5 centi, a keresett AT a 32 fok melletti befogó.', show: [cs('p', { mutat: ['har'] }), sor('blue', '1', 'AF = 5,5 (átfogó),   AT: melletti')] },
      { say: 'Ez a koszinusz: AT per 5,5 egyenlő koszinusz 32 fok. Szorzok 5,5-del: AT egyenlő 5,5-ször koszinusz 32 fok, körülbelül 4,66 centi.', show: [lev(tort('AT', '5,5'), 'cos 32°', '· 5,5'), lev('AT', '5,5 · cos 32°'), lev('AT', '4,66 cm', null, { jel: '≈' })] },
      { say: 'A másik rész a maradék: 8 mínusz 4,66, az 3,34 centi.', show: [lev('TB', EGY('8 − 4,66 = 3,34 cm'), null, { jel: '≈', uj: true, tone: 'green' }), valasz('<b>4,66 cm</b> és <b>3,34 cm</b>')] },
      { say: 'Két szám a válasz! A T nem felezi az AB-t, hiába felezi F az átlót.', show: [telj(jegyzet('9,33 cm? Hosszabb az AB-nél: a teljes átlóval számoltál!')), telj(pontok('cos 32° = AT / 5,5: 1 + AT: 1 + TB: 1'))] },
    ] },
    // 15
    { kicker: '7. feladat', title: 'Rombusz a téglalapban', steps: [
      KARTYA('A hetedik feladat 2023 májusából, 4 pontért. Az ABCD téglalap oldalai 12 és 6 centi. Az AECF rombuszt írjuk bele, E az AB, F a CD oldalon van. Az a) részben, amit a 11.2-es feladatvideóban oldottunk meg, kijött, hogy a rombusz oldala 7,5 centi. Számítsd ki a rombusz belső szögeit!',
        7, 2, '2023. május · II. rész, 14. b)', 4, 'Az ABCD téglalap AB oldalának hossza 12 cm, a BC oldal hossza 6 cm. A téglalapba az AECF rombuszt írjuk az ábrán látható módon (E az AB oldal, F a CD oldal egy pontja).   [a) A rombusz oldalainak hossza 7,5 cm.]\nb) Számítsa ki a rombusz belső szögeinek nagyságát!'),
    ] },
    // 16
    { kicker: '7. feladat', title: '7. megoldás: ugyanaz a szög máshol', steps: [
      { say: 'Az ábra: a rombusz A-nál lévő szöge alfa. Ezt keressük.', show: AB('r', D.rombusz(), 'téglalapba írt AECF rombusz, oldala 7,5', 680) },
      { say: 'Az AF és az EC párhuzamos, ezért a BEC szög is alfa. És az EBC háromszög derékszögű!', show: [cs('r', { mutat: ['be'] }), sor('blue', '1', 'AF ∥ EC   ⟶   BEC∢ = α')] },
      { say: 'Ebben a 6 a szemközti befogó, a 7,5 az átfogó: szinusz alfa egyenlő 6 per 7,5, vagyis 0,8.', show: [lev('sin α', tort(6, '7,5')), lev('sin α', '0,8', 'sin⁻¹')] },
      { say: 'Alfa körülbelül 53,1 fok. A rombusz szomszédos szögei 180 fokra egészítik ki egymást: a másik 126,9 fok.', show: [cs('r', { mutat: ['tom'] }), lev('α', '53,1°', null, { jel: '≈' }), sor('green', '2', '180° − 53,1° = 126,9°')] },
      { say: 'A rombusznak két-két egyenlő szöge van, mindkettőt írd le!', show: valasz('2 · <b>53,1°</b>  és  2 · <b>126,9°</b>') },
      { say: 'A párhuzamosság észrevétele 1 pont, a szinusz 1, és a két szög 1-1 pont.', show: [telj(pontok('BEC∢ = α: 1 + sin α = 0,8: 1 + 53,1°: 1 + 126,9°: 1')), telj(jegyzet('A tompaszögről ne feledkezz meg: 1 pont!'))] },
    ] },
    // 17
    { kicker: '8. feladat', title: 'A derékszögű trapéz', steps: [
      KARTYA('A nyolcadik feladat 2021 májusából, 6 pontért. Az ABCD derékszögű trapéz 6 centis BC szára 110 fokos szöget zár be a 12 centis CD alappal. Számítsd ki a trapéz másik két oldalát!',
        8, 3, '2021. május · II. rész, 14. a)', 6, 'Az ABCD derékszögű trapéz 6 cm-es BC szára 110°-os szöget zár be a 12 cm-es CD alappal.\na) Számítsa ki a trapéz másik két oldalának a hosszát!'),
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: 110° helyett 70°', steps: [
      { say: 'Az ábra: a két derékszög az A és a D csúcsnál van. A C-nél 110 fok, ez tompaszög, tehát az AB a hosszabb alap.', show: AB('t', D.trapez21(), 'ABCD derékszögű trapéz, CD = 12, BC = 6, C-nél 110 fok', 680) },
      { say: 'A szár két szöge 180 fokra egészíti ki egymást: a B-nél 70 fok van.', show: [cs('t', { mutat: ['b'] }), sor('blue', '1', 'ABC∢ = 180° − 110° = 70°')] },
      { say: 'Húzd be a C-ből a magasságot! A sárga háromszögben a 6 az átfogó, az m a szemközti befogó: m per 6 egyenlő szinusz 70 fok. Szorzok 6-tal: m körülbelül 5,64 centi.', show: [cs('t', { mutat: ['m', 'har'] }), lev(tort('m', 6), 'sin 70°', '· 6'), lev('m', EGY('6 · sin 70° ≈ 5,64 cm'))] },
      { say: 'A magasság éppen az AD oldal, mert A-nál és D-nél derékszög van. A TB darabot x-szel jelöltem, ez a melletti befogó: x per 6 egyenlő koszinusz 70 fok. Szorzok 6-tal: x körülbelül 2,05 centi.',
        show: [cs('t', { mutat: ['db'] }), lev(tort('x', 6), 'cos 70°', '· 6', { uj: true, tone: 'purple' }), lev('x', EGY('6 · cos 70° ≈ 2,05 cm'), null, { tone: 'purple' })] },
      { say: 'Az AB alap 12 plusz 2,05, vagyis 14,05 centi.', show: telj(valasz('AD ≈ <b>5,64 cm</b>,   AB ≈ 12 + 2,05 = <b>14,05 cm</b>')) },
      { say: 'Ha rossz ábrát rajzolsz, és az AB lesz a rövidebb alap, 9,95 jön ki. Ezért kezdj a szöggel: 110 fok a rövidebb alapnál van!',
        show: [telj(pontok('70°: 1 + sin 70°: 1 + AD: 1 + TB felírása: 1 + TB: 1 + AB: 1')), telj(jegyzet('Tompaszög a rövidebb alapon ⟶ az AB a hosszabb!'))] },
    ] },
    // 19
    { kicker: '9. feladat', title: 'Háromszög a koordináta-rendszerben', steps: [
      KARTYA('A kilencedik, a legnehezebb, 2021 októberéből, 6 pontért. Egy háromszög csúcsai: A 5, 6; B 4, 2; és C 8, 2. Számítsd ki a háromszög A-nál lévő belső szögét!',
        9, 3, '2021. október · II. rész, 16. a)', 6, 'Egy háromszög csúcsai a koordináta-rendszerben: A(5; 6), B(4; 2) és C(8; 2).\na) Számítsa ki a háromszög A-nál lévő belső szögét!'),
    ] },
    // 20
    { kicker: '9. feladat', title: '9. megoldás: vágd ketté a szöget!', steps: [
      { say: 'Az ábra: a BC oldal vízszintes. Ez a kulcs, mert az A-ból húzott magasság függőleges lesz.', show: AB('q', D.koord21(), 'A(5; 6), B(4; 2), C(8; 2) háromszög koordináta-rendszerben', 660) },
      { say: 'A talppont T, 5, 2. A magasság 4 egység.', show: [cs('q', { mutat: ['t'] }), sor('blue', '1', 'T(5; 2),   AT = 6 − 2 = 4')] },
      { say: 'A sárga háromszögben BT egyenlő 1. Az alfa 1 szöggel szemben 1, mellette 4: a tangens egy negyed, a szög 14,04 fok.', show: [cs('q', { mutat: ['h1'] }), lev(`tg ${a1}`, tort(1, 4), 'tg⁻¹', { tone: 'amber' }), lev(a1, '14,04°', null, { jel: '≈', tone: 'amber' })] },
      { say: 'A kékben TC egyenlő 3: a tangens három negyed, a szög 36,87 fok.', show: [cs('q', { mutat: ['h2'] }), lev(`tg ${a2}`, tort(3, 4), 'tg⁻¹', { uj: true }), lev(a2, '36,87°', null, { jel: '≈' })] },
      { say: 'Az A-nál lévő szög a kettő összege: 50,91 fok.', show: valasz('α ≈ 14,04° + 36,87° ≈ <b>50,9°</b>') },
      { say: 'Ellenőrizd a többi szöggel! A B-nél 75,96, a C-nél 53,13 fok van, az összeg 180. A hibás út: a két tangenst adod össze. Az egy lenne, vagyis 45 fok. Szögeket adj össze, ne tangenseket!',
        show: [telj(ELL('75,96° + 53,13° + 50,91° = 180° ✓')), telj(jegyzet('A két <b>szöget</b> add össze, ne a két tangenst! (Az 45° lenne.)'))] },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'További gyakorlásra', steps: [
      { say: 'Két hasonló hivatalos feladat, önállóan. Az első 2020 októberéből: egy derékszögű háromszög BC befogója 40, az AB átfogója 41 centi. Mekkorák a hegyesszögei?',
        show: feladat(0, 1, '2020. október · II. rész, 14. b)', 3, 'Az ABC derékszögű háromszög BC befogójának hossza 40 cm, AB átfogójának hossza 41 cm. b) Mekkorák a háromszög hegyesszögei?') },
      { say: 'A második 2026 októberéből: A 8, 0; B 0, 6; és O az origó. Mekkora az OAB háromszögben a B csúcsnál lévő szög? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: feladat(0, 1, '2026. október · II. rész, 16. a)', 2, 'Az ABO háromszög csúcsai: A(8; 0), B(0; 6), az O csúcs pedig az origó.\na) Számítsa ki az OAB háromszögben a B csúcsnál lévő belső szög nagyságát!') },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'Megoldás: a két gyakorló feladat', steps: [
      { say: 'Az elsőben a 40 centis BC befogó az A csúcsnál lévő alfával van szemben, a 41 az átfogó. Szinusz alfa egyenlő 40 per 41, az alfa körülbelül 77,3 fok.',
        show: [sor('blue', '1', 'BC = 40: az α-val szemközti befogó,   AB = 41: átfogó'), lev('sin α', tort(40, 41), 'sin⁻¹'), lev('α', '77,3°', null, { jel: '≈' })] },
      { say: 'A másik hegyesszög a maradék: 90 mínusz 77,3, az 12,7 fok.', show: lev('β', '90° − 77,3° = 12,7°', null, { jel: '≈' }) },
      { say: 'A másodikban az origónál van a derékszög. A B-nél lévő szöggel szemben az OA van, ez 8, mellette az OB, ez 6. A tangens 8 per 6, a szög 53,1 fok.',
        show: [sor('purple', '2', 'O-nál derékszög,   szemközti: OA = 8,   melletti: OB = 6'), lev('tg β', tort(8, 6), 'tg⁻¹', { tone: 'purple' }), lev('β', '53,1°', null, { jel: '≈', tone: 'purple' })] },
      { say: 'Tehát az elsőben 77,3 és 12,7 fok, a másodikban 53,1 fok a válasz.', show: valasz('1.  <b>77,3°</b> és <b>12,7°</b>        2.  <b>53,1°</b>') },
    ] },
    // 23
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: kilenc érettségi feladat! A menet mindig ugyanaz: ábra, derékszögű háromszög, a két oldal neve, szögfüggvény, válasz mértékegységgel.',
        show: sor('blue', '✏️', 'ábra → derékszögű háromszög → az oldalak neve → szögfüggvény → válasz') },
      { say: 'Jöjjön a házi kihívás: egy rombusz oldala 10 centi, a hosszabb átlója 16 centi. Mekkorák a rombusz szögei?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: 'Egy rombusz oldala 10 cm, a hosszabb átlója 16 cm.\nMekkorák a rombusz szögei?' } },
      { say: 'Segítség: a két átló merőlegesen felezi egymást, és a szögeket is felezik.', show: jegyzet('Tipp: a derékszögű háromszögben 10 az átfogó és 8 az egyik befogó!') },
      { say: 'A következő videóban az egységkör jön: ott 90 foknál nagyobb szögek is lesznek. Ügyes voltál, szia!', show: eredmeny('Mehetsz az érettségire a szögfüggvényekkel! 💪') },
    ] },
  ],
};
