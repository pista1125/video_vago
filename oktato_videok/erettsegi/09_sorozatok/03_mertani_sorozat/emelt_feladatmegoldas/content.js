// Érettségi · 9. Sorozatok · 9.3 Mértani sorozat · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2020. máj. 1. b), 2022. máj. 2. b), 2020. okt. 4. a), 2024. okt. 9. a), b), 2022. okt. 7. c)
// (összesen 36 pont; a szöveg a feladatlapokról, a pontozás a javítási-értékelési útmutatókból), két saját, emelt szintű gyakorló
// feladat és a házi kihívás (gyakorló). Már más videóban szerepel, ezért csak visszautalás: 2023. máj. 4. b) és 2024. okt. 9. c)
// (4.1 E FM), 2020. okt. 4. b) (3.1 E FM); a 2020. máj. 1. a) és a 2022. máj. 2. a) számtani része a 9.2 E-ben.
// A 2024. okt. 9. a) feladatlapján a pdf-szövegből elveszett a jel: az útmutató szerint |aₙ| < 10⁻⁷ (2 · (1/2)ⁿ < 10⁻⁷).
// Az emelt tananyag példáit nem ismétli. Párja: ../emelt_tananyag. Ábrák: ../abrak93.js (labda, teglalapok).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24 (a hosszú feladatdiák kettébontva).
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const M = require('../abrak93');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const b = (i) => `b<sub>${i}</sub>`;
const S = (i) => `S<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const MF = `(−${T(1, 2)})`;

const LECKE = {
  id: 'erettsegi_9_3_emelt_mertani_sorozat_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'Mértani sorozat – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban a mértani sorozat emelt szintű eszközeit nézted meg. Most öt igazi emelt szintű érettségi feladat és két gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Lehet-e egy derékszögű háromszög három oldala egy mértani sorozat három egymást követő tagja? Ha igen, mekkora a hányados?',
      show: [{ t: 'emoji', e: '📐', at: 0.1 }, { t: 'iras', text: 'a,  aq,  aq²  – derékszögű?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A harmadik feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz egyenletrendszer, pattogó labda, egyenlőtlenség, téglalapok egy grafikon alatt, és egy bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Egyenletrendszer', szo: 'egyenletrendszer' }, { html: 'Pattogó labda', szo: 'labda' },
        { html: 'Egyenlőtlenség n-re', szo: 'egyenlőtlenség' }, { html: 'Bizonyítás', szo: 'bizonyítás' }] } },
    { say: 'Számológépet, papírt elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.3', title: 'Mértani sorozat – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Két összegből az ötödik tag', steps: [
      KARTYA('Az első feladat a 2020. májusi emelt érettségiről való, 6 pontért. Egy mértani sorozat első és harmadik tagjának összege 26, a második és negyedik tagjának összege 130. Add meg a sorozat ötödik tagját!',
        1, 1, '2020. május · emelt, I. rész, 1. b)', 6, `A {${b('n')}} mértani sorozat első és harmadik tagjának összege 26, a második és negyedik tagjának összege pedig 130.\nb) Adja meg a sorozat ötödik tagját!`),
      { say: 'Írjuk fel a tagokat b₁-gyel és q-val! Mindkét feltételben kiemelhetünk.',
        show: [lev(`${b(1)} + ${b(1)}${H('q', 2)}`, '26', `${b(1)} kiemelése`), lev(`${b(1)}(1 + ${H('q', 2)})`, '26', 'I.')] },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: osszuk el a két egyenletet!', steps: [
      { say: 'A második: b₁ q plusz b₁ q köb, kiemelve b₁ q szer 1 plusz q négyzet.',
        show: [lev(`${b(1)}q + ${b(1)}${H('q', 3)}`, '130', `${b(1)}q kiemelése`), lev(`${b(1)}q(1 + ${H('q', 2)})`, '130', 'II.')] },
      { say: 'A két egyenletet elosztjuk egymással. Ez szabad, mert az első egyenlet bal oldala 26, nem nulla. A b₁ és az 1 plusz q négyzet kiesik: q egyenlő 5.',
        show: [lev(T(`${b(1)}q(1 + ${H('q', 2)})`, `${b(1)}(1 + ${H('q', 2)})`), T(130, 26), 'II. : I.,   egyszerűsítés', { uj: true, tone: 'purple' }), lev('q', '5', null, { tone: 'purple' })] },
      { say: 'Visszaírom az első egyenletbe: b₁-szer 1 plusz 25 egyenlő 26. Osztok 26-tal: b₁ egyenlő 1. Az ötödik tag 5 a negyediken, 625.',
        show: [lev(`${b(1)} · (1 + 25)`, '26', ': 26', { uj: true, tone: 'green' }), lev(b(1), '1', null, { tone: 'green' }), lev(b(5), `1 · ${H(5, 4)} = 625`, null, { tone: 'green' })] },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: a tagok 1, 5, 25, 125, 625. 1 plusz 25 az 26, 5 plusz 125 az 130.',
        show: ELL('1, 5, 25, 125, 625:   1 + 25 = 26,   5 + 125 = 130 ✓') },
      { say: 'Az ötödik tag 625. Ez 6 pont, lépésenként 1-1. Az a) rész ugyanezekkel a számokkal számtani sorozatról szólt: azt a 9.2-es emelt videóban oldottuk meg.',
        show: [valasz(`${b(5)} = <b>625</b>`), pontok('tagok q-val 1 + feltételek 1 + kiemelés 1 + osztás 1 + q = 5, b₁ = 1: 1 + b₅ = 625: 1')] },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Első tag és hányados', steps: [
      KARTYA('A második feladat a 2022. májusi emelt érettségiről való, 8 pontért. Egy mértani sorozat első és második tagjának összege 6, harmadik és negyedik tagjának összege 96. Add meg az első tagot és a hányadost!',
        2, 2, '2022. május · emelt, I. rész, 2. b)', 8, 'Egy mértani sorozat első és második tagjának összege 6, harmadik és negyedik tagjának összege pedig 96. Adja meg a sorozat első tagját és hányadosát!'),
      { say: 'Jelölje a az első tagot, q a hányadost. Az első feltétel: a plusz aq egyenlő 6. A második: aq négyzet plusz aq köb egyenlő 96.',
        show: [lev('a + aq', '6', 'I.'), lev(`a${H('q', 2)} + a${H('q', 3)}`, '96', 'II.')] },
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás: kiemelés', steps: [
      { say: 'A második egyenletből kiemelünk q négyzetet: q négyzet szer a plusz aq egyenlő 96. A zárójelben éppen az első egyenlet bal oldala áll, ami 6! Osztok 6-tal: q négyzet egyenlő 16.',
        show: [lev(`${H('q', 2)}(a + aq)`, '96', 'I. alapján a + aq = 6', { tone: 'purple' }), lev(`${H('q', 2)} · 6`, '96', ': 6', { tone: 'purple' }), lev(H('q', 2), '16', '√   (két előjel: ±)', { tone: 'purple' })] },
      { say: 'Páros kitevő, tehát két hányados: q egyenlő 4 vagy mínusz 4.',
        show: lev('q', '±4', null, { tone: 'purple' }) },
      { say: 'Az első egyenletbe írom vissza. Ha q egyenlő 4: a plusz 4a, vagyis 5a egyenlő 6, így a egyenlő hat ötöd. Ha q egyenlő mínusz 4: a mínusz 4a, vagyis mínusz 3a egyenlő 6, így a egyenlő mínusz 2.',
        show: [lev('5a', '6', 'q = 4:   osztok 5-tel', { uj: true, tone: 'green' }), lev('a', T(6, 5), null, { tone: 'green' }), lev('−3a', '6', 'q = −4:   osztok (−3)-mal', { uj: true }), lev('a', '−2')] },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: ellenőrzés és pontozás', steps: [
      { say: 'Ellenőrzés: az első sorozat 1,2, 4,8, 19,2, 76,8. 1,2 plusz 4,8 az 6, 19,2 plusz 76,8 az 96. A második: mínusz 2, 8, mínusz 32, 128. Mínusz 2 plusz 8 az 6, mínusz 32 plusz 128 az 96.',
        show: ELL('1,2; 4,8; 19,2; 76,8 ✓      −2; 8; −32; 128 ✓') },
      { say: 'Két megoldás van. Ez 8 pont: az egyenletrendszer 2, az átalakítás 2, a két q 1, a két első tag 1-1, az ellenőrzés 1.',
        show: [valasz(`a = ${T(6, 5)}, q = 4      <b>vagy</b>      a = −2, q = −4`), pontok('egyenletrendszer 2 + q² = 16: 2 + q = ±4: 1 + a = 6/5: 1 + a = −2: 1 + ellenőrzés 1')] },
      { say: 'A tipikus hiba: a negatív hányados elvész, és vele 2 pont. Az a) rész számtani sorozatról szólt, azt a 9.2-es emelt videóban oldottuk meg.',
        show: jegyzet(`${H('q', 2)} = 16 ⟶ q = <b>±</b>4: a negatív hányadoshoz is tartozik egy sorozat!`) },
    ] },
    // 8
    { kicker: '3. feladat', title: 'A pattogó pingponglabda', steps: [
      KARTYA('A harmadik feladat a 2020. októberi emelt érettségiről való, 4 pontért. A pingponglabda az ejtési magasság 84 százalékára pattan vissza, és utána is mindig az előző magasság 84 százalékáig emelkedik. András 1 méterről ejtette le. Mekkora utat tesz meg a labda az első asztalra érkezésétől a tizenötödikig?',
        3, 2, '2020. október · emelt, I. rész, 4. a)', 4, 'Ha András az asztalra ejti a pingponglabdáját, akkor a labda az ejtési magasság kb. 84%-ára pattan vissza. Ezután tovább pattog úgy, hogy minden asztalra érkezés után az előző felpattanás magasságának 84%-áig emelkedik fel.\na) András egy alkalommal (az asztal lapjától mérve) 1 méter magasságból ejtette az asztalra a pingponglabdát. Mekkora utat tesz meg összesen a pingponglabda az első asztalra érkezésétől a tizenötödikig? (Feltételezzük, hogy a labda csak függőleges irányban mozog, a vízszintes irányú elmozdulása elhanyagolható.)'),
    ] },
    // 9
    { kicker: '3. feladat', title: '3. megoldás: rajzoljuk le!', steps: [
      { say: 'Rajzoljuk le! Az ábrán a pattanásokat egymás mellé húztam szét, hogy jól látszódjanak. Az első asztalra érkezésig a labda 1 métert esik, de ez az út nem számít bele!',
        show: [telj(A.abra('lb', M.labda(), 'a pattogó labda útja: ejtés 1 méterről, utána egyre kisebb pattanások')), cs('lb', { mutat: ['ejt', 'le'] })] },
      { say: 'Az első és a második asztalra érkezés között a labda 0,84 métert emelkedik, és ugyanennyit esik: 1,68 méter.',
        show: [cs('lb', { mutat: ['p1', 'c1'] }), sor('blue', '1', '1. és 2. érkezés között:   2 · 0,84 = 1,68 m')] },
      { say: 'Minden további pattanás az előző 0,84-szerese. Az egymás utáni érkezések közötti utak tehát mértani sorozatot alkotnak: az első tag 1,68, a hányados 0,84.',
        show: [cs('lb', { mutat: ['p2', 'c2', 'p3', 'c3', 'tov'] }), sor('purple', '2', `${a(1)} = 1,68 m,   q = 0,84`)] },
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: 14 szakasz', steps: [
      { say: 'Az első érkezéstől a tizenötödikig 14 szakasz van. Tehát a mértani sorozat első 14 tagjának összege kell.',
        show: sor('purple', '•', '1. ⟶ 15. érkezés:   15 − 1 = <b>14</b> szakasz') },
      { say: 'Az összegképlettel: 1,68-szor, 0,84 a tizennegyediken mínusz 1, osztva 0,84 mínusz 1-gyel. Ez körülbelül 9,59 méter.',
        show: [lev(S(14), `1,68 · ${T(`${H('0,84', 14)} − 1`, '0,84 − 1')}`, null, { tone: 'purple' }), lev('', '9,59', 'méter', { jel: '≈', tone: 'purple' })] },
      { say: 'Ellenőrzés becsléssel: ha a labda végtelen sokáig pattogna, az összes út 1,68 osztva 0,16-tal, 10,5 méter lenne. A 9,59 ennél valamivel kevesebb: stimmel.',
        show: ELL(`végtelen sok pattanásra: ${T('1,68', '0,16')} = 10,5 m &gt; 9,59 m ✓`) },
      { say: 'A labda körülbelül 9,59 métert tesz meg. Ez 4 pont: az 1,68 méter 1, a mértani sorozat felismerése 1, az összeg 2.',
        show: [valasz('≈ <b>9,59 m</b>'), pontok('1,68 m: 1 + mértani sorozat (a₁ = 1,68, q = 0,84): 1 + S₁₄ ≈ 9,59 m: 2')] },
      { say: 'Két tipikus hiba: 15 tagot adnak össze 14 helyett, vagy beleszámolják az első 1 méteres esést. A b) részt, a labdák számáról, a 3.1-es emelt videóban oldottuk meg. A végtelen sok pattanás összegéről pedig a 9.5-ös videóban lesz szó.',
        show: jegyzet('15 érkezés között <b>14</b> szakasz, és az 1 m-es ejtés nem számít! (A végtelen összeg: a 9.5 videóban.)') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a mértani háromszög', steps: [
      { say: 'És itt a videó eleji kérdés! Lehet-e egy derékszögű háromszög három oldala egy mértani sorozat három egymást követő tagja?',
        show: sor('blue', '❓', 'a,  aq,  a·q²   (q &gt; 1)   – lehet derékszögű háromszög?') },
      { say: 'Ha q nagyobb 1-nél, a leghosszabb oldal, az átfogó, aq négyzet. Pitagorasz-tétel: a négyzet plusz aq a négyzeten egyenlő aq négyzet a négyzeten. Osztok a négyzettel, ami nem nulla: 1 plusz q négyzet egyenlő q a negyediken.',
        show: [lev(`${H('a', 2)} + ${H('(aq)', 2)}`, H(`(a${H('q', 2)})`, 2), `: ${H('a', 2)}`, { tone: 'purple' }), lev(`1 + ${H('q', 2)}`, H('q', 4), `${H('q', 2)} = x`, { tone: 'purple' })] },
      { say: 'Legyen q négyzet egyenlő x. Akkor 1 plusz x egyenlő x négyzet, nullára rendezve x négyzet mínusz x mínusz 1 egyenlő 0. A pozitív gyök 1 plusz gyök 5, per 2.',
        show: [lev('1 + x', H('x', 2), '− 1 − x', { tone: 'purple' }), lev('0', `${H('x', 2)} − x − 1`, 'megoldóképlet,   x &gt; 0', { tone: 'purple' }), lev('x', `${T('1 + √5', 2)} ≈ 1,618`, null, { tone: 'purple' })] },
      { say: 'Ez az aranymetszés aránya! A hányados ennek a gyöke, körülbelül 1,272. Tehát lehet: például az 1, 1,272, 1,618 oldalú háromszög derékszögű.',
        show: valasz(`Igen:   q = √${T('1 + √5', 2)} ≈ <b>1,272</b>      pl. 1;  1,272;  1,618`) },
      { say: 'Ellenőrzés: 1 plusz 1,272 a négyzeten, az 1 plusz 1,618, vagyis 2,618. És 1,618 a négyzeten szintén 2,618.',
        show: ELL(`1 + ${H('1,272', 2)} ≈ 2,618 ≈ ${H('1,618', 2)} ✓`) },
    ] },
    // 12
    { kicker: '4. feladat', title: 'Negatív hányados: egyenlőtlenség és összeg', steps: [
      KARTYA('A negyedik feladat a 2024. októberi emelt érettségiről való, a) és b) rész, 10 pontért. Egy mértani sorozat n-edik tagja 2-szer mínusz egyketted az n-ediken. Mi a legkisebb n, amelyre a tag abszolút értéke kisebb, mint 10 a mínusz hetediken? És mennyi az első 10 tag összege, tört alakban?',
        4, 2, '2024. október · emelt, II. rész, 9. a), b)', 10, `Egy mértani sorozat n-edik tagja   ${a('n')} = 2 · ${H(MF, 'n')}   (n ∈ <b>Z</b><sup>+</sup>).\na) Határozza meg azt a legkisebb n értéket, amelyre |${a('n')}| &lt; ${H(10, '−7')} teljesül!\nb) Határozza meg a mértani sorozat első 10 tagjának összegét! Válaszát ${T('k', 'm')} alakban adja meg, ahol k és m relatív prímek!`),
      { say: 'Az a) rész: a tag abszolút értéke 2-szer egyketted az n-ediken. Ennek kell kisebbnek lennie 10 a mínusz hetediknél.',
        show: sor('blue', '1', `|${a('n')}| = 2 · ${H(`(${T(1, 2)})`, 'n')} &lt; ${H(10, '−7')}`) },
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: a) az egyenlőtlenség', steps: [
      { say: '2-szer egyketted az n-ediken ugyanaz, mint 1 per 2 az n mínusz egyediken. Szorzok a pozitív 10 a hetedikennel és a pozitív 2 az n mínusz egyedikennel: 10 a hetediken kisebb, mint 2 az n mínusz egyediken.',
        show: [lev(`2 · ${H(`(${T(1, 2)})`, 'n')}`, H(10, '−7'), 'átalakítás', { jel: '&lt;' }), lev(T(1, H(2, 'n − 1')), T(1, H(10, 7)), `· ${H(10, 7)} · ${H(2, 'n − 1')}   (pozitív)`, { jel: '&lt;' }), lev(H(10, 7), H(2, 'n − 1'), 'mindkét oldal log<sub>2</sub>-je', { jel: '&lt;' })] },
      { say: 'A kettes alapú logaritmus szigorúan növő, ezért a reláció megmarad: log 2 alapon 10 a hetediken kisebb, mint n mínusz 1. Ebből n nagyobb, mint körülbelül 24,3.',
        show: [lev(`log<sub>2</sub> ${H(10, 7)}`, 'n − 1', '+ 1', { jel: '&lt;' }), lev('24,3', 'n', 'kerekítve', { jel: '&lt;' })] },
      { say: 'A legkisebb ilyen egész szám a 25. Ellenőrzés: a 24. tag abszolút értéke körülbelül 1,19-szer 10 a mínusz hetediken, ez még nagyobb. A 25.-é 5,96-szor 10 a mínusz nyolcadikon, ez már kisebb.',
        show: [valasz('a) n = <b>25</b>'), ELL(`|${a(24)}| ≈ 1,19 · ${H(10, '−7')},   |${a(25)}| ≈ 5,96 · ${H(10, '−8')} &lt; ${H(10, '−7')} ✓`)] },
      { say: 'Az a) rész 6 pont: az egyenlőtlenség, az átalakítás, a monotonitás, a logaritmus, a 24,3 és a 25 egy-egy pont.',
        show: pontok('egyenlőtlenség 1 + 2ⁿ⁻¹ &gt; 10⁷: 1 + monotonitás 1 + logaritmus 1 + n ≈ 24,3: 1 + n = 25: 1') },
    ] },
    // 14
    { kicker: '4. feladat', title: '4. megoldás: b) az első 10 tag összege', steps: [
      { say: 'A b) rész: az első tag 2-szer mínusz egyketted, vagyis mínusz 1, a hányados mínusz egyketted.',
        show: sor('purple', '•', `${a(1)} = 2 · ${MF} = −1,      q = −${T(1, 2)}`) },
      { say: 'Az összeg: mínusz 1-szer, mínusz egyketted a tizediken mínusz 1, osztva mínusz egyketted mínusz 1-gyel. A számláló 1 per 1024 mínusz 1, mínusz 1023 per 1024. A nevező mínusz három ketted.',
        show: [lev(S(10), `−1 · ${T(`${H(MF, 10)} − 1`, `−${T(1, 2)} − 1`)}`, null, { tone: 'purple' }), lev('', `−1 · ${T(`−${T(1023, 1024)}`, `−${T(3, 2)}`)}`, null, { tone: 'purple' }), lev('', `−${T(2046, 3072)} = −${T(341, 512)}`, 'egyszerűsítve 6-tal', { tone: 'purple' })] },
      { say: 'Egyszerűsítve: mínusz 341 per 512. A 341 egyenlő 11-szer 31, az 512 a 2 kilencedik hatványa, így relatív prímek. Ez 4 pont: az első tag, a hányados, a képlet és az eredmény egy-egy pont.',
        show: [valasz(`b) ${S(10)} = <b>−${T(341, 512)}</b>`), pontok('a₁ = −1: 1 + q = −1/2: 1 + összegképlet: 1 + −341/512: 1')] },
      { say: 'Ugyanennek a feladatnak a c) részét, egy rekurzív összefüggés igazolását, a 4.1-es emelt videóban oldottuk meg.',
        show: jegyzet('A c) rész: a 4.1 E feladatmegoldóban. Negatív q-nál az |aₙ| a csökkenő!') },
    ] },
    // 15
    { kicker: '5. feladat', title: 'Mikor lépi át az összeg a határt?', steps: [
      KARTYA('Az ötödik egy gyakorló feladat. Egy mértani sorozat első tagja 2, hányadosa 0,8. Hány tagot kell összeadni ahhoz, hogy az összeg nagyobb legyen 9,9-nél?',
        5, 2, GY, null, 'Egy mértani sorozat első tagja 2, hányadosa 0,8. Legalább hány tagját kell összeadni, hogy az összeg nagyobb legyen 9,9-nél?'),
      { say: 'Az összegképlet a q kisebb 1-nél alakban: 2-szer 1 mínusz 0,8 az n-ediken, osztva 0,2-vel, vagyis 10-szer 1 mínusz 0,8 az n-ediken.',
        show: sor('blue', '1', `${S('n')} = 2 · ${T(`1 − ${H('0,8', 'n')}`, '1 − 0,8')} = 10 · (1 − ${H('0,8', 'n')})`) },
    ] },
    // 16
    { kicker: '5. feladat', title: '5. megoldás: az egyenlőtlenség', steps: [
      { say: 'Az összeg legyen nagyobb 9,9-nél. Osztunk 10-zel: 1 mínusz 0,8 az n-ediken nagyobb, mint 0,99. Hozzáadom 0,8 az n-ediket, és kivonok 0,99-et: 0,01 nagyobb, mint 0,8 az n-ediken.',
        show: [lev(`10 · (1 − ${H('0,8', 'n')})`, '9,9', ': 10', { jel: '&gt;' }), lev(`1 − ${H('0,8', 'n')}`, '0,99', `+ ${H('0,8', 'n')} − 0,99`, { jel: '&gt;' }), lev('0,01', H('0,8', 'n'), 'mindkét oldal lg-ja', { jel: '&gt;' })] },
      { say: 'Vesszük a tízes alapú logaritmust: lg 0,01, vagyis mínusz 2 nagyobb, mint n-szer lg 0,8. Az lg 0,8 negatív! Ha vele osztunk, a reláció megfordul: körülbelül 20,6 kisebb, mint n.',
        show: [lev('−2', 'n · lg 0,8', ': lg 0,8 &lt; 0,  a jel megfordul', { jel: '&gt;' }), lev(`${T('−2', 'lg 0,8')} ≈ 20,6`, 'n', null, { jel: '&lt;' })] },
      { say: 'Tehát legalább 21 tagot kell összeadni. Ellenőrzés: az első 20 tag összege körülbelül 9,885, a 21-é körülbelül 9,908.',
        show: [valasz('legalább <b>21</b> tagot'), ELL(`${S(20)} ≈ 9,885 &lt; 9,9,      ${S(21)} ≈ 9,908 &gt; 9,9 ✓`)] },
      { say: 'Figyeld meg: az összeg sosem éri el a 10-et, csak egyre jobban megközelíti. Ez a végtelen mértani sor, a 9.5-ös videó témája.',
        show: jegyzet('Negatív számmal (lg 0,8) osztva megfordul a reláció! Az összeg a 10-hez tart – lásd a 9.5 videót.') },
    ] },
    // 17
    { kicker: '6. feladat', title: 'Téglalapok a grafikon alatt', steps: [
      KARTYA('A hatodik feladat a 2022. októberi emelt érettségiről való, 8 pontért. A g(x) egyenlő 3 a mínusz x-ediken grafikonja alá egységnyi szélességű téglalapokat írunk. Az első csúcsai az origó és az (1; g(1)) pont, a többi egy-egy csúcsa rendre a (2; g(2)), (3; g(3)) pont. Legyen n a legnagyobb pozitív egész, amelyre g(n) mínusz g(n + 1) nagyobb, mint 10 a mínusz hatodikon. Számítsd ki az első n téglalap területének összegét!',
        6, 3, '2022. október · emelt, II. rész, 7. c)', 8, `A koordinátatengelyek és a g(x) = ${H(3, '−x')} (x ≥ 0) függvény grafikonja által határolt tartományba olyan egymáshoz csatlakozó téglalapokat írunk, amelyek egyik oldala az x-tengelyen van és egységnyi hosszúságú, egyik csúcsa pedig a g függvény grafikonjára illeszkedik. Az első beírt téglalap egyik csúcsa az origó, ezzel szemközti csúcsa pedig az (1; g(1)) pont. A további téglalapok egy-egy csúcsa rendre (2; g(2)), (3; g(3)), és így tovább.\nLegyen n az a legnagyobb pozitív egész szám, amelyre g(n) – g(n + 1) &gt; ${H(10, '−6')} teljesül.\nc) Számítsa ki az első n téglalap területének összegét!`),
    ] },
    // 18
    { kicker: '6. feladat', title: '6. megoldás: a téglalapok területe', steps: [
      { say: 'Nézzük az ábrát! A k-adik téglalap szélessége 1, magassága g(k), vagyis 3 a mínusz k-adikon. A területek: egyharmad, egykilenced, egyhuszonheted, és így tovább.',
        show: [telj(A.abra('tg', M.teglalapok(), 'a 3 a mínusz x-ediken grafikonja alatt egységnyi szélességű téglalapok')), cs('tg', { mutat: ['g', 't1+t2+t3+t4', 'tov'] })] },
      { say: 'A területek egy mértani sorozat tagjai: az első tag egyharmad, a hányados is egyharmad. Előbb azonban meg kell találnunk n-et.',
        show: sor('blue', '1', `területek:   ${T(1, 3)},  ${T(1, 9)},  ${T(1, 27)}, …      ${a(1)} = q = ${T(1, 3)}`) },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: n meghatározása', steps: [
      { say: 'A feltétel: 3 a mínusz n-ediken mínusz 3 a mínusz n plusz egyediken nagyobb, mint 10 a mínusz hatodikon. Szorozzuk meg mindkét oldalt a pozitív 3 az n plusz egyedikennel! A bal oldalon 3 mínusz 1, vagyis 2 marad.',
        show: [lev(`${H(3, '−n')} − ${H(3, '−(n + 1)')}`, H(10, '−6'), `· ${H(3, 'n + 1')}   (pozitív)`, { jel: '&gt;' }), lev('3 − 1', `${H(10, '−6')} · ${H(3, 'n + 1')}`, `· ${H(10, 6)}`, { jel: '&gt;' })] },
      { say: 'Szorzok 10 a hatodikonnal: 2-szer 10 a hatodikon nagyobb, mint 3 az n plusz egyediken. A hármas alapú logaritmus szigorúan növő, így n plusz 1 kisebb, mint körülbelül 13,2.',
        show: [lev(`2 · ${H(10, 6)}`, H(3, 'n + 1'), 'mindkét oldal log<sub>3</sub>-a', { jel: '&gt;' }), lev(`log<sub>3</sub>(2 · ${H(10, 6)}) ≈ 13,2`, 'n + 1', '− 1', { jel: '&gt;' }), lev('12,2', 'n', null, { jel: '&gt;' })] },
      { say: 'A legnagyobb ilyen pozitív egész a 12. Ellenőrzés: n egyenlő 12-nél a különbség körülbelül 1,25-ször 10 a mínusz hatodikon, ez még nagyobb. n egyenlő 13-nál már csak 4,2-szer 10 a mínusz hetediken.',
        show: ELL(`n = 12:   ${T(2, 3)} · ${H(3, '−12')} ≈ 1,25 · ${H(10, '−6')} &gt; ${H(10, '−6')};      n = 13:   ≈ 4,2 · ${H(10, '−7')} ✓`) },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: a területösszeg', steps: [
      { say: 'Az első 12 téglalap területe: egyharmad szer, egyharmad a tizenkettediken mínusz 1, osztva egyharmad mínusz 1-gyel. A nevező mínusz kétharmad, így egyketted szer 1 mínusz 3 a mínusz tizenkettediken marad. Ez körülbelül 0,5.',
        show: [lev(S(12), `${T(1, 3)} · ${T(`${H(`(${T(1, 3)})`, 12)} − 1`, `${T(1, 3)} − 1`)}`, null, { tone: 'purple' }), lev('', `${T(1, 2)} · (1 − ${H(3, '−12')})`, null, { tone: 'purple' }), lev('', '0,5', null, { jel: '≈', tone: 'purple' })] },
      { say: 'Az első 12 téglalap területének összege körülbelül 0,5. Pontosan egyketted szer, 1 mínusz 3 a mínusz tizenkettediken.',
        show: valasz(`${S(12)} = ${T(1, 2)}(1 − ${H(3, '−12')}) ≈ <b>0,5</b>`) },
      { say: 'Ez 8 pont: a pontok nagyobb része az n meghatározásáért jár, az egyenlőtlenség felírásáért, rendezéséért, a monotonitásért és a logaritmusért, a többi a mértani sorozat felismeréséért és az összegért.',
        show: pontok('n = 12 meghatározása (egyenlőtlenség, rendezés, monotonitás, logaritmus) + a mértani sorozat és S₁₂ ≈ 0,5 – összesen 8 pont') },
    ] },
    // 21
    { kicker: '7. feladat', title: 'Bizonyítás: három egymást követő tag', steps: [
      KARTYA('Az utolsó egy gyakorló bizonyítás. Igazold, hogy ha a, b és c ebben a sorrendben egy mértani sorozat egymást követő tagjai, akkor a plusz b plusz c, szorozva a mínusz b plusz c-vel, egyenlő a négyzet plusz b négyzet plusz c négyzet!',
        7, 3, GY, null, 'Igazold, hogy ha a, b, c (ebben a sorrendben) egy mértani sorozat egymást követő tagjai, akkor\n(a + b + c)(a − b + c) = <b>a² + b² + c²</b>.'),
      { say: 'Az ötlet: a bal oldal egy összeg és egy különbség szorzata, ha a plusz c-t egy tagnak tekintjük.',
        show: lev('(a + b + c)(a − b + c)', '[(a + c) + b] · [(a + c) − b]') },
    ] },
    // 22
    { kicker: '7. feladat', title: '7. megoldás: a bizonyítás', steps: [
      { say: 'Összeg és különbség szorzata: a plusz c a négyzeten, mínusz b négyzet. Kibontva: a négyzet plusz 2ac plusz c négyzet, mínusz b négyzet.',
        show: [lev('bal oldal', '(a + c)² − b²', 'zárójelbontás'), lev('', 'a² + 2ac + c² − b²', 'mértani közép: ac = b²')] },
      { say: 'Most jön a mértani közép tulajdonság: a középső tag négyzete a két szélső szorzata, vagyis b négyzet egyenlő ac. Írjuk be 2ac helyére 2b négyzetet!',
        show: [lev('', 'a² + 2b² + c² − b²', 'összevonás'), lev('', 'a² + b² + c²', 'a jobb oldal ✓')] },
      { say: 'Ezzel az állítást bebizonyítottuk.', show: eredmeny('(a + b + c)(a − b + c) = a² + b² + c²   ∎') },
      { say: 'Ellenőrzés egy példán: 1, 2, 4. A bal oldal 7-szer 3, az 21. A jobb oldal 1 plusz 4 plusz 16, az is 21.',
        show: ELL('a, b, c = 1, 2, 4:   7 · 3 = 21,   1 + 4 + 16 = 21 ✓') },
      { say: 'Bizonyításnál a példa csak ellenőrzés, nem bizonyítás! A bizonyításhoz a betűs számolás kell, és meg kell mondani, hol használtuk a feltételt.',
        show: jegyzet('Írd le, hol használod a feltételt: itt a b² = ac lépésnél!') },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Két feltételből: emelj ki, és oszd el az egyenleteket, de nézd meg, hogy nem nullával osztasz-e.',
        show: sor('blue', '1', 'egyenletrendszer: kiemelés, osztás (osztó ≠ 0), páros kitevőnél ±q') },
      { say: 'Modellezésnél számold meg pontosan a tagokat: 15 érkezés között 14 szakasz van.',
        show: sor('purple', '2', 'szöveges feladat: hány tag? mi az első tag?') },
      { say: 'Egyenlőtlenségnél logaritmus: ha 1-nél kisebb az alap, vagy negatív számmal osztasz, megfordul a reláció.',
        show: sor('green', '3', 'lg 0,8 &lt; 0: osztáskor megfordul a reláció!') },
      { say: 'Más videóban is van emelt szintű mértani sorozatos feladat: a 2023. májusi 4. b) és a 2024. októberi 9. c) a 4.1-es emelt videóban, a pénzügyi feladatok a 7.4-es emeltben.',
        show: telj(jegyzet('Még: 2023. máj. 4. b), 2024. okt. 9. c) (4.1 E) · pénzügyi feladatok: 7.4 E')) },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: öt emelt szintű érettségi feladat és két gyakorló feladat! Jöjjön a házi kihívás: egy mértani sorozatban q nem 1. Igazold, hogy az első n tag összege, a következő n tag összege és az azt követő n tag összege is mértani sorozatot alkot!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Egy mértani sorozat hányadosa q ≠ 1. Igazold, hogy\n${S('n')},   ${S('2n')} − ${S('n')},   ${S('3n')} − ${S('2n')}\nebben a sorrendben egy mértani sorozat egymást követő tagjai!` } },
      { say: 'Segítség: a második blokk minden tagja az első blokk megfelelő tagjának q az n-edikenszerese. Ha jól számolsz, a hányados q az n-ediken.',
        show: jegyzet(`Tipp: ${a('n + k')} = ${a('k')} · ${H('q', 'n')}.   (Ellenőrzésnek: a hányados ${H('q', 'n')}.)`) },
      { say: 'Ezzel a mértani sorozat emelt szinten is a zsebedben van. Ügyes voltál, szia!',
        show: eredmeny('Megvan a mértani sorozat emelt szinten! 💪') },
    ] },
  ],
};

module.exports = LECKE;
