// Érettségi · Emelt szint · 11. Síkgeometria · 11.1 Alapfogalmak, szögek, ponthalmazok · EMELT SZINTŰ FELADATMEGOLDÁS
// A feladattérkép szerint 2020–2026 között emelt szinten sem volt ide tartozó hivatalos feladat (0/13), ezért mind a hét
// saját, érettségi szintű GYAKORLÓ feladat: merőleges szárú szögek, óramutatók egyenlettel, két egyenest érintő körök,
// összetett ponthalmazok paraméteres diszkusszióval, szerkesztési feladat elemzése, szögfelezőpár és kör.
// Az emelt tananyag példáit nem ismétli. Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20. Ábrák: ../abrak111.js.
const { sor, jegyzet, eredmeny, valasz, feladat, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak111');
// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);

const GY = 'Gyakorló feladat';
const telj = (e) => ({ ...e, teljes: true });
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });
const KARTYA = (say, n, szint, html) => ({ say, pause: 5, show: [telj(feladat(n, szint, GY, null, html)), telj(SZUNET().show)] });

const MER = G.merSzar({ alfa: 45, ng: 'β', va: '45°', vg: '135°', sz: 520 });
const ORA = G.ora(2, 300 / 11, { n: '90°', sz: 460 });
const ERINTO = G.erintoKorok({ sz: 620 });
const NT = G.negyzetTeglalap({ sz: 1300 });
const FKOR = G.felezoKor({ sz: 500 });
const PE = G.pontEgyenes({ sz: 440 });
const SZSC = G.szerkSc({ sz: 540 });
const SZPK = G.szogParKor({ sz: 620 });

module.exports = {
  id: 'erettsegi_11_1_emelt_alapfogalmak_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Ponthalmazok, szerkesztés – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most hét emelt szintű feladat jön a szögekre és a ponthalmazokra, sok diszkusszióval.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Van-e olyan pont, amely egy négyzet mind a négy oldalegyenesétől ugyanakkora távolságra van? És egy olyan téglalapnál, amely nem négyzet?',
      show: [{ t: 'emojik', e: ['⬜', '▭'], at: 0.15 }, { t: 'iras', text: 'négy egyenestől egyenlő messze?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a harmadik feladat után megmutatom. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz merőleges szárú szög, óra egyenlettel, érintő körök, paraméteres ponthalmaz, egy szerkesztési feladat és egy nagy diszkusszió.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Szögek, óra egyenlettel', szo: 'óra' }, { html: 'Érintő körök', szo: 'érintő' },
        { html: 'Paraméteres ponthalmaz', szo: 'paraméteres' }, { html: 'Szerkesztés, diszkusszió', szo: 'szerkesztési' }] } },
    { say: 'Papírt, körzőt elő, és kezdjük!', show: [{ t: 'emojik', e: ['📏', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.1', title: 'Ponthalmazok, szerkesztés – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Merőleges szárú szögek', steps: [
      KARTYA('Az első feladat. Két konvex szög szárai páronként merőlegesek, és az egyik szög háromszorosa a másiknak. Mekkorák a szögek? Vizsgáld meg az összes esetet! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        1, 1, 'Két konvex szög szárai páronként merőlegesek, és az egyik szög háromszorosa a másiknak.\nMekkorák a szögek? Vizsgáld meg az összes lehetőséget!'),
      { say: 'Az ötlet: merőleges szárú szögek vagy egyenlők, vagy kiegészítik egymást 180 fokra. Mindkét esetet meg kell nézni.', show: sor('amber', '💡', 'merőleges szárú szögek: β = α   vagy   α + β = 180°') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: két eset', steps: [
      { say: 'Az első eset: a két szög egyenlő. A másik szög a háromszorosa, tehát alfa egyenlő 3 alfa. Kivonok alfát: nulla egyenlő 2 alfa, ebből alfa nulla fok. Ez nem lehet, hiszen akkor nincs is szög: ez az eset kiesik.',
        show: [GR('m', MER, 'két merőleges szárú szög, egy hegyes és egy tompa', 520), lev('α', '3α', '− α', { tone: 'red' }), lev('0°', '2α', ': 2', { tone: 'red' }), lev('0°', 'α', 'nem lehet ✗', { tone: 'red' })] },
      { say: 'A második eset: az összegük 180 fok. Alfa plusz 3 alfa egyenlő 180. Összevonok: 4 alfa egyenlő 180. Osztok 4-gyel: alfa 45 fok.', show: [cs('m', { mutat: ['g', 'd'] }), lev('α + 3α', '180°', 'összevonás', { uj: true }), lev('4α', '180°', ': 4'), lev('α', '45°')] },
      { say: 'A másik szög ennek a háromszorosa, 135 fok.', show: lev('β', '3 · 45° = 135°') },
      { say: 'Az ábrán a szárak egy négyszöget fognak közre, két derékszöggel. Ezért a két szög összege valóban 180 fok.', show: [cs('m', { mutat: ['n'] }), sor('green', '✓', '45° + 90° + 135° + 90° = 360° ✓')] },
      { say: 'A válasz: 45 és 135 fok. Az emelt érettségin a pont azért is jár, hogy az egyenlő esetet megvizsgálod és kizárod.', show: valasz('a szögek: <b>45°</b> és <b>135°</b> (az egyenlő eset nem lehetséges)') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Mikor merőlegesek a mutatók?', steps: [
      KARTYA('A második feladat. Az óra 2 órát mutat. Mikor lesz a két mutató először merőleges egymásra? Add meg az időpontot másodpercre kerekítve! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        2, 2, 'Az óra pontosan 2 órát mutat. Mikor zár be a két mutató ezután először 90°-os szöget?\nAdd meg az időpontot másodpercre kerekítve!'),
      { say: 'Az ötlet: t perc múlva mindkét mutató helyzetét a 12-estől mért szöggel írd fel. A nagymutató utoléri, majd 90 fokkal elhagyja a kismutatót.', show: sor('amber', '💡', 'nagymutató: 6t;   kismutató: 60° + 0,5t   (t perc 2 óra után)') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: egyenlet a szögekre', steps: [
      { say: '2 órakor a kismutató 60 foknál áll. t perc múlva a kismutató 60 plusz fél t foknál, a nagymutató 6t foknál jár.',
        show: [GR('o', ORA, 'óralap 2 óra 27 perc körül, a mutatók merőlegesek', 460), cs('o', { mutat: ['kis0', 'kis', 'nagy'] }), sor('blue', '1', 'kismutató: 60° + 0,5t;   nagymutató: 6t')] },
      { say: 'Először akkor merőlegesek, amikor a nagymutató 90 fokkal a kismutató előtt jár: 6t mínusz zárójelben 60 plusz fél t egyenlő 90. Felbontom a zárójelet, és összevonok: 5,5t mínusz 60 egyenlő 90.',
        show: [cs('o', { mutat: ['iv'] }), SZ(330)('6t − (60 + 0,5t)', '90', 'zárójelbontás'), SZ(330)('6t − 60 − 0,5t', '90', 'összevonás'), SZ(330)('5,5t − 60', '90', '+ 60')] },
      { say: 'Hozzáadok 60-at: 5,5t egyenlő 150. Osztok 5,5-del: t egyenlő 300 tizenegyed, körülbelül 27,27 perc.', show: [SZ(330)('5,5t', '150', ': 5,5'), SZ(330)('t', '300/11', '≈ 27,27 perc')] },
      { say: 'Ez 27 egész 3 tizenegyed perc. A törtrész 3 tizenegyed perc, szorozva 60-nal, az körülbelül 16,4 másodperc.', show: sor('purple', '•', '27 3/11 perc:   3/11 perc = 180/11 mp ≈ 16,36 mp ≈ 16 mp') },
      { say: 'Miért ez az első? Ha a nagymutató lenne 90 fokkal lemaradva, az 2 óra előtt történt. Ellenőrzésül: a második merőleges helyzet 3 órakor van, akkor 270 fok a különbség.',
        show: [valasz('először <b>2 óra 27 perc 16 másodperckor</b>'), jegyzet('Ellenőrzés: 3:00-kor 360° − 90° = 270°, ez a következő merőleges helyzet.')] },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Két egyenest érintő körök', steps: [
      KARTYA('A harmadik feladat. Az e és az f egyenes az O pontban metszi egymást, a szögük 60 fok. Hány olyan 3 centi sugarú kör van, amely mindkét egyenest érinti? Milyen messze van a középpontjuk O-tól? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        3, 2, 'Az e és f egyenesek az O pontban 60°-os szöget zárnak be.\na)  Hány olyan 3 cm sugarú kör van, amely mindkét egyenest érinti?\nb)  Milyen messze vannak ezeknek a köröknek a középpontjai O-tól?'),
      { say: 'Az ötlet: a kör érinti az egyenest, ha a középpont távolsága tőle éppen a sugár. A középpont tehát mindkét egyenestől 3 centire van.', show: sor('amber', '💡', 'érintés: d(K; e) = d(K; f) = r = 3   ⟶   K a szögfelezőkön, 3-ra az egyenesektől') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: középpontok a szögfelezőkön', steps: [
      { say: 'A középpont mindkét egyenestől egyenlő messze van, ezért a két szögfelező valamelyikén. Mindkét szögfelezőn két ilyen pont van, O két oldalán: négy kör.',
        show: [GR('e', ERINTO, 'két metsző egyenes, a két szögfelező és a négy érintő kör', 620), cs('e', { mutat: ['s', 'k1', 'k2', 'k3', 'k4'] }), sor('blue', 'a', 'két szögfelező × két irány ⟶ <b>4</b> kör')] },
      { say: 'Az egyik szögfelező 30 fokot zár be az e-vel. A középpontból e-re bocsátott merőleges 3, és ez egy 30 fokos derékszögű háromszögben a 30 fokkal szemközti befogó. Ez a háromszög egy szabályos háromszög fele, ezért az átfogó a befogó kétszerese: 6 centi.',
        show: [cs('e', { mutat: ['r'] }), sor('purple', 'b', '30°–60°–90° háromszög: átfogó = 2 · 3 = <b>6 cm</b>   (zöld körök)')] },
      { say: 'A másik szögfelező 60 fokot zár be az e-vel. Itt a 3 centi a 60 fokkal szemközti befogó, a rövidebb befogó x, az átfogó 2x. Pitagorasz-tétel: x négyzet plusz 3 négyzet egyenlő 2x a négyzeten.',
        show: [lev('x² + 3²', '(2x)²', 'négyzetre emelés'), lev('x² + 9', '4x²', '− x²')] },
      { say: 'Kivonok x négyzetet: 9 egyenlő 3x négyzet. Osztok 3-mal: 3 egyenlő x négyzet. Gyököt vonok: x egyenlő gyök 3. Az átfogó 2 gyök 3, körülbelül 3,46 centi.',
        show: [lev('9', '3x²', ': 3'), lev('3', 'x²', '√   (x > 0)'), lev('√3', 'x', 'átfogó: 2√3 ≈ 3,46')] },
      { say: 'Tehát négy kör van: kettőnek a középpontja 6 centire, kettőnek 2 gyök 3 centire van O-tól.', show: valasz('<b>4</b> kör; középpontjuk O-tól <b>6 cm</b> (2 kör) és <b>2√3 ≈ 3,46 cm</b> (2 kör)') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji kérdés: négy oldalegyenes', steps: [
      { say: 'És itt a videó eleji kérdés! A négyzet két szemközti oldalegyenesétől egyenlő messze csak a középvonaluk pontjai vannak. A másik két oldaltól ugyanígy a másik középvonal.',
        show: [telj(A.abra('n', NT, 'egy négyzet és egy téglalap az oldalegyeneseikkel')), sor('blue', '1', 'két párhuzamos oldalegyenestől egyenlő messze: a középvonaluk')] },
      { say: 'A két középvonal egy pontban metszi egymást: a középpontban. Négyzetnél ez mind a négy oldaltól a oldal felére van. Pontosan egy ilyen pont van.', show: [cs('n', { mutat: ['nP'] }), sor('green', '2', 'négyzet: a középpont, mindegyik távolság a/2   ⟶   <b>1</b> pont')] },
      { say: 'A téglalapnál is a középpont az egyetlen jelölt, de ott az egyik távolság a fele, a másik b fele. Ezek nem egyenlők, tehát nincs ilyen pont.',
        show: [cs('n', { mutat: ['tP'] }), valasz('négyzet: <b>1</b> pont (a középpont);   nem négyzet téglalap: <b>nincs</b>')] },
      { say: 'Ugyanez a gondolat: a négyzetbe kör írható, a nem négyzet téglalapba nem.', show: jegyzet('A négyzetnek van beírt köre, a téglalapnak (ha nem négyzet) nincs.') },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Felezőmerőleges és kör, paraméterrel', steps: [
      KARTYA('A negyedik feladat. Az AB szakasz 12 centi, az O pont 5 centire van az AB felezőmerőlegesétől. Az r pozitív paraméter függvényében hány olyan P pont van, amelyre PA egyenlő PB, és OP egyenlő r? Ha r egyenlő 13, milyen messze vannak egymástól a kapott pontok? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        4, 2, 'Az AB szakasz hossza 12 cm, az O pont az AB szakasz f felezőmerőlegesétől 5 cm-re van.\na)  Az r > 0 paraméter függvényében hány olyan P pont van, amelyre PA = PB és OP = r?\nb)  Ha r = 13 cm, milyen messze vannak egymástól a kapott pontok?'),
      { say: 'Az ötlet: a PA egyenlő PB feltétel a felezőmerőleges, az OP egyenlő r feltétel egy kör. Egyenes és kör: a távolságot kell a sugárral összevetni.', show: sor('amber', '💡', 'H₁ = f,   H₂ = k(O; r),   d(O; f) = 5 vs. r') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: egyenes és kör', steps: [
      { say: 'A keresett pontok az f egyenes és a k kör közös pontjai. Az O távolsága f-től 5 centi.',
        show: [GR('f', FKOR, 'az AB szakasz, a felezőmerőleges, az O pont és a 13 cm sugarú kör', 500), cs('f', { mutat: ['O'] }), sor('blue', 'a', 'd(O; f) = OT = 5 cm')] },
      { say: 'Ha r kisebb, mint 5, a kör nem éri el az egyenest: nincs megoldás. Ha r egyenlő 5, a kör érinti: egy megoldás. Ha r nagyobb, mint 5, két pontban metszi: két megoldás.',
        show: sor('purple', 'a', '0 < r < 5: <b>0</b>      r = 5: <b>1</b>      r > 5: <b>2</b>') },
      { say: 'A b) részben r egyenlő 13. A T talppontnál derékszög van, OT 5, OP 13. Pitagorasz-tétel: TP négyzet plusz 5 négyzet egyenlő 13 négyzet.',
        show: [cs('f', { mutat: ['kor', 'P'] }), lev('TP₁² + 5²', '13²', '− 25')] },
      { say: 'Kivonok 25-öt: TP négyzet egyenlő 144. Gyököt vonok: TP egyenlő 12 centi.', show: [lev('TP₁²', '144', '√'), lev('TP₁', '12')] },
      { say: 'A két pont T két oldalán van, egymástól 24 centire.', show: valasz('a) r < 5: 0,  r = 5: 1,  r > 5: 2 pont;    b) P₁P₂ = <b>24&nbsp;cm</b>') },
      { say: 'Figyeld meg: az AB 12 centis hossza itt nem kellett! A felezőmerőleges helye és az O távolsága elég.', show: jegyzet('Az AB hossza fölösleges adat: csak d(O; f) és r számít.') },
    ] },
    // 11
    { kicker: '5. feladat', title: 'A ponttól és az egyenestől egyenlő messze', steps: [
      KARTYA('Az ötödik feladat. Az A pont 4 centire van az e egyenestől. Az r pozitív paraméter függvényében hány olyan P pont van, amely A-tól is és e-től is r távolságra van? Ha r egyenlő 5, milyen messze van egymástól a két pont? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        5, 3, 'Az A pont az e egyenestől 4 cm-re van.\na)  Az r > 0 paraméter függvényében hány olyan P pont van, amelyre PA = r és d(P; e) = r?\nb)  Ha r = 5 cm, milyen messze vannak egymástól a kapott pontok?'),
      { say: 'Az ötlet: a PA egyenlő r feltétel egy kör A körül, a d P e egyenlő r feltétel két párhuzamos egyenes. Mindkét párhuzamost külön kell megvizsgálni.', show: sor('amber', '💡', 'k(A; r) ∩ (két párhuzamos, e-től r-re) – külön a két egyenes') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás: melyik párhuzamos ér el a körig?', steps: [
      { say: 'Legyen e a vízszintes tengely, A 4 egységgel fölötte. Az e-vel párhuzamos két egyenes r magasan fölötte és r mélyen alatta van.',
        show: [GR('p', PE, 'az e egyenes, az A pont, a kör és a két párhuzamos', 440), cs('p', { mutat: ['par', 'kor'] }), sor('blue', '1', 'A-tól a felső párhuzamos: |4 − r|;   az alsó: 4 + r')] },
      { say: 'Az alsó egyenes A-tól 4 plusz r távolságra van. Ez mindig nagyobb, mint r, ezért az alsó egyenesen soha nincs megoldás.',
        show: sor('red', '2', 'alsó: 4 + r > r   ⟶   sosem metszi a kört') },
      { say: 'A felső egyenes A-tól 4 mínusz r abszolút értékre van. Ez akkor legfeljebb r, ha r legalább 2. Ha r kisebb, mint 2, nincs megoldás, ha r egyenlő 2, a kör érinti: egy pont, ha r nagyobb, két pont.',
        show: sor('purple', '3', '|4 − r| ≤ r ⟺ r ≥ 2:    r < 2: <b>0</b>      r = 2: <b>1</b>      r > 2: <b>2</b>') },
      { say: 'A b) részben r egyenlő 5. A P pont 5 magasan van, és A-tól 5-re. A vízszintes eltérés x. Pitagorasz-tétel: x négyzet plusz 5 mínusz 4 a négyzeten egyenlő 5 négyzet, vagyis x négyzet plusz 1 egyenlő 25.',
        show: [cs('p', { mutat: ['P', 'd'] }), lev('x² + (5 − 4)²', '5²', 'négyzetre emelés'), lev('x² + 1', '25', '− 1')] },
      { say: 'Kivonok 1-et: x négyzet egyenlő 24. Gyököt vonok: x egyenlő gyök 24, az 2 gyök 6.', show: [lev('x²', '24', '√'), lev('x', '√24'), lev('x', '2√6')] },
      { say: 'A két pont távolsága kétszer x, 4 gyök 6, körülbelül 9,80 centi.', show: valasz('a) r < 2: 0,  r = 2: 1,  r > 2: 2;    b) <b>4√6 ≈ 9,80 cm</b>') },
    ] },
    // 13
    { kicker: '6. feladat', title: 'Szerkesztés: oldal, súlyvonal, magasság', steps: [
      KARTYA('A hatodik feladat egy szerkesztési feladat elemzése. Szerkesszünk háromszöget, ha az AB oldal 8 centi, a hozzá tartozó súlyvonal 5 centi, a hozzá tartozó magasság 4 centi. Írd le, hol van a C csúcs! Hány nem egybevágó háromszög van? Mekkorák a hiányzó oldalak? Végül vizsgáld meg, hogyan függ a megoldások száma a súlyvonaltól és a magasságtól! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        6, 3, 'Egy háromszögben AB = c = 8 cm, a C csúcsból induló súlyvonal s<sub>c</sub> = 5 cm, a C-hez tartozó magasság m<sub>c</sub> = 4 cm.\na)  Mely ponthalmazokon van a C csúcs? Hány, egymással nem egybevágó háromszög felel meg?\nb)  Számítsd ki a háromszög másik két oldalát!     c)  Hogyan függ a megoldások száma s<sub>c</sub>-től és m<sub>c</sub>-től?'),
      { say: 'Az ötlet: a súlyvonal az AB felezőpontjából, F-ből indul. C tehát F-től 5 centire, és az AB egyenestől 4 centire van.', show: sor('amber', '💡', 'FC = s<sub>c</sub> = 5 ⟶ k(F; 5);   d(C; AB) = m<sub>c</sub> = 4 ⟶ párhuzamos egyenespár') },
    ] },
    // 14
    { kicker: '6. feladat', title: '6. megoldás: négy pont, egy háromszög', steps: [
      { say: 'Az elemzés: C az F körüli 5 centis körön, és az AB-vel párhuzamos két egyenes valamelyikén van, 4 centire. A kör mindkét egyenest két pontban metszi: négy lehetséges C.',
        show: [GR('s', SZSC, 'az AB szakasz, a felezőpont körüli kör, a két párhuzamos és a négy C pont', 540), cs('s', { mutat: ['kor', 'par', 'C'] }), sor('blue', 'a', 'k(F; 5) ∩ párhuzamos egyenespár:   C₁, C₂, C₃, C₄')] },
      { say: 'A négy pont egymás tükörképe: az AB egyenesre és az AB felezőmerőlegesére. A tükrözés egybevágó háromszöget ad, ezért mind a négy háromszög egybevágó. Egy megoldás van.',
        show: sor('purple', 'a', 'tükörképek ⟶ mind egybevágó:   <b>1</b> háromszög') },
      { say: 'A b) részben legyen x a C vetületének távolsága F-től. Pitagorasz-tétel: x négyzet plusz 4 négyzet egyenlő 5 négyzet, ebből x négyzet egyenlő 9, x egyenlő 3.',
        show: [cs('s', { mutat: ['t'] }), lev('x² + 4²', '5²', '− 16'), lev('x²', '9', '√'), lev('x', '3')] },
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás: b) a hiányzó oldalak', steps: [
      { say: 'Jöhetnek az oldalak! Az x egyenlő 3, és F az A-tól 4 centire van. A vetület így A-tól 4 plusz 3, vagyis 7 centire, B-től pedig 8 mínusz 7, vagyis 1 centire esik.',
        show: [GR('s', SZSC, 'az AB szakasz, a felezőpont körüli kör és az ABC háromszög', 540), cs('s', { mutat: ['kor', 'par', 'C', 't'] }), sor('blue', 'b', 'a vetület A-tól 4 + 3 = 7 cm-re, B-től 8 − 7 = 1 cm-re van')] },
      { say: 'Újra Pitagorasz-tétel. BC négyzet egyenlő 1 négyzet plusz 4 négyzet, az 17, tehát BC gyök 17, körülbelül 4,12 centi.',
        show: [lev('BC²', '1² + 4²', 'összevonás', { tone: 'green' }), lev('BC²', '17', '√', { tone: 'green' }), lev('BC', '√17', '≈ 4,12 cm', { tone: 'green' })] },
      { say: 'AC négyzet egyenlő 7 négyzet plusz 4 négyzet, az 65, tehát AC gyök 65, körülbelül 8,06 centi.',
        show: [lev('AC²', '7² + 4²', 'összevonás', { uj: true, tone: 'green' }), lev('AC²', '65', '√', { tone: 'green' }), lev('AC', '√65', '≈ 8,06 cm', { tone: 'green' })] },
      { say: 'Tehát egy háromszög van, és a másik két oldala gyök 17 és gyök 65 centi.', show: valasz('1 háromszög;   a = <b>√17 ≈ 4,12</b>,   b = <b>√65 ≈ 8,06</b>  (cm)') },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: c) a diszkusszió', steps: [
      { say: 'A c) részben: a kör sugara a súlyvonal, a párhuzamosok távolsága a magasság. Ha a súlyvonal nagyobb a magasságnál, a kör metszi a párhuzamosokat: négy pont, de egy háromszög.',
        show: sor('blue', '1', 's<sub>c</sub> > m<sub>c</sub>:   4 metszéspont, egybevágók ⟶ <b>1</b> háromszög') },
      { say: 'Ha egyenlők, a kör érinti a két párhuzamost. A C a felezőmerőlegesen van, a háromszög egyenlő szárú. Ez is egy megoldás.',
        show: sor('purple', '2', 's<sub>c</sub> = m<sub>c</sub>:   érintés, C a felezőmerőlegesen ⟶ <b>1</b> (egyenlő szárú) háromszög') },
      { say: 'Ha a súlyvonal kisebb a magasságnál, a kör nem éri el a párhuzamosokat: nincs megoldás. Ez érthető is, hiszen a súlyvonal nem lehet rövidebb a magasságnál.',
        show: sor('red', '3', 's<sub>c</sub> < m<sub>c</sub>:   nincs metszéspont ⟶ <b>0</b>   (a súlyvonal ≥ magasság mindig!)') },
      { say: 'Az AB hossza itt nem számít, bármekkora lehet. A válasz tehát: ha a súlyvonal legalább a magasság, egy háromszög van, különben nincs.',
        show: valasz('s<sub>c</sub> ≥ m<sub>c</sub>: <b>1</b> háromszög;   s<sub>c</sub> < m<sub>c</sub>: <b>nincs</b>') },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Szögfelezőpár és kör', steps: [
      KARTYA('Az utolsó, legnehezebb feladat. Az e és az f egyenes az O pontban 60 fokos szöget zár be. Az e-n van az A pont, OA egyenlő 12 centi. Az a) részben add meg az e-től és f-től egyenlő távolságra lévő pontok H halmazát! A b) részben számítsd ki A távolságát H mindkét egyenesétől! A c) részben: az r pozitív paraméter függvényében hány olyan P pont van H-ban, amelyre AP egyenlő r? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        7, 3, 'Az e és f egyenesek az O pontban 60°-os szöget zárnak be. Az e egyenesen van az A pont, OA = 12 cm.\na)  Add meg az e-től és f-től egyenlő távolságra lévő pontok H halmazát!\nb)  Számítsd ki az A pont távolságát H mindkét egyenesétől!\nc)  Az r > 0 paraméter függvényében hány olyan P ∈ H pont van, amelyre AP = r?'),
      { say: 'Az ötlet: H két egyenes, és egy kör mindkettővel külön-külön lehet 0, 1 vagy 2 közös pontban. Vigyázz a két egyenes közös pontjára, az O-ra!', show: sor('amber', '💡', 'H = s₁ ∪ s₂;   a körnek s₁-gyel és s₂-vel külön 0, 1, 2 közös pontja – és O mindkettőn rajta van!') },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: a) és b)', steps: [
      { say: 'Az a) részben H a két szögfelező egyenes: s egy a 60 fokos szögeket, s kettő a 120 fokosakat felezi. Egymásra merőlegesek, mert 30 plusz 60 az 90.',
        show: [GR('h', SZPK, 'a két egyenes, a két szögfelező, az A pont és a merőlegesek', 620), cs('h', { mutat: ['s'] }), sor('blue', 'a', 'H = s₁ ∪ s₂;   30° + 60° = 90° ⟶ s₁ ⊥ s₂')] },
      { say: 'A b) részben az A-ból s egyre bocsátott merőleges egy 30 fokos derékszögű háromszöget ad, az átfogó OA, 12 centi. A 30 fokkal szemközti befogó az átfogó fele: 6 centi.',
        show: [cs('h', { mutat: ['d1'] }), sor('purple', 'b', 'd(A; s₁) = 12 : 2 = <b>6 cm</b>   (30°–60°–90° háromszög)')] },
      { say: 'Az s kettőre bocsátott merőlegesnél a 60 fokkal szemközti befogó kell, legyen ez x. Az átfogó 12, a rövidebb befogó 6. Pitagorasz-tétel: x négyzet plusz 6 négyzet egyenlő 12 négyzet.',
        show: [cs('h', { mutat: ['d2'] }), lev('x² + 6²', '12²', '− 36')] },
      { say: 'Kivonok 36-ot: x négyzet egyenlő 108. Gyököt vonok: x egyenlő gyök 108, az 6 gyök 3, körülbelül 10,39 centi.', show: [lev('x²', '108', '√'), lev('x', '√108'), lev('x', '6√3', '≈ 10,39 cm')] },
      { say: 'Ennyi az a) és a b) rész. Most jöhet a diszkusszió, ott ezt a két számot és az OA hosszát kell összevetni a sugárral.', show: valasz('H = s₁ ∪ s₂;   d(A; s₁) = <b>6 cm</b>,   d(A; s₂) = <b>6√3 ≈ 10,39 cm</b>') },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: c) hét eset', steps: [
      { say: 'Az s eggyel a kör r kisebb, mint 6 esetén 0, r egyenlő 6 esetén 1, nagyobb r-re 2 pontban találkozik. Az s kettővel ugyanígy, csak a határ 6 gyök 3.',
        show: [GR('h', SZPK, 'a két szögfelező és egy 11 cm sugarú kör négy metszésponttal', 620), cs('h', { mutat: ['s', 'd1', 'd2', 'kor', 'P'] }), sor('blue', '1', 's₁: határ 6;   s₂: határ 6√3 ≈ 10,39;   a két darabszám összeadódik')] },
      { say: 'Így: r kisebb, mint 6: nulla pont. r egyenlő 6: egy. 6 és 6 gyök 3 között: kettő. r egyenlő 6 gyök 3: három, mert s kettőt érinti.',
        show: sor('purple', '2', 'r < 6: <b>0</b>     r = 6: <b>1</b>     6 < r < 6√3: <b>2</b>     r = 6√3: <b>3</b>') },
      { say: 'Ha r 6 gyök 3 és 12 között van, mindkét egyenest két pontban metszi: négy pont. De r egyenlő 12-nél a kör átmegy O-n, ami mindkét egyenesen rajta van! Két metszéspont egybeesik, ezért csak három.',
        show: sor('red', '3', '6√3 < r < 12: <b>4</b>     r = 12 = OA: O kétszer számolva ⟶ 2 + 2 − 1 = <b>3</b>     r > 12: <b>4</b>') },
      { say: 'A válasz hét esetből áll. A 12-es esetre figyelj a legjobban: aki nem veszi észre az O pontot, itt veszít pontot.',
        show: [valasz('0 · 1 · 2 · 3 · 4 · <b>3</b> · 4   (r = 6, 6√3, 12 a határok)'), jegyzet('Ha a két ponthalmaznak van közös pontja (itt O), azt csak egyszer számold!')] },
    ] },
    // 20
    { kicker: 'Zárás', title: 'Vizsgatipp és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét emelt szintű feladat! A tanulság: minden feltételhez egy ponthalmaz, a megoldás a metszetük, és a diszkusszióban a különleges esetek a legfontosabbak: érintés, párhuzamosság, közös pont.',
        show: sor('blue', '💡', 'feltétel ⟶ ponthalmaz ⟶ metszet ⟶ diszkusszió (érintés, párhuzamos, közös pont)') },
      { say: 'A házi kihívás: két párhuzamos egyenes 6 centire van egymástól, köztük van az A pont, az egyiktől 2 centire. Hány olyan kör van, amely mindkét egyenest érinti, és átmegy A-n? Milyen messze vannak egymástól a középpontjaik?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Két párhuzamos egyenes távolsága 6 cm. Köztük van az A pont, az egyik egyenestől 2 cm-re.\nHány olyan kör van, amely mindkét egyenest érinti, és átmegy A-n? Milyen messze vannak egymástól a középpontjaik?' } },
      { say: 'Segítség: a középpont a középvonalon van, és a sugár a távolság fele.', show: jegyzet('Tipp: K a középvonalon, r = 3 cm, és KA = 3 cm.') },
      { say: 'A következő videóban a háromszögek jönnek. Ügyes voltál, szia!', show: eredmeny('Megvan a ponthalmazok emelt szintje! 💪') },
    ] },
  ],
};
