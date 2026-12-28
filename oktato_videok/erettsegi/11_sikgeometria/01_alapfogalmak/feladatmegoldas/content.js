// Érettségi · 11. Síkgeometria · 11.1 Alapfogalmak, szögek, ponthalmazok · FELADATMEGOLDÁS (középszint)
// A feladattérkép szerint 2020–2026 között ehhez az altémához nem volt önálló hivatalos feladat (0/13), ezért mind a nyolc
// saját, érettségi szintű GYAKORLÓ feladat (szögpárok, óramutatók, párhuzamos egyenesek és szelő, merőleges szárú szögek,
// távolság, ponthalmazok metszete). A sokszögek szögei a 11.3-é. A tananyag példáit nem ismétli.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak111.js.
const { sor, jegyzet, eredmeny, valasz, feladat, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak111');

// széles levezetés: a bal hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);
const GY = 'Gyakorló feladat';
const telj = (e) => ({ ...e, teljes: true });
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });
// kártya ábra nélkül (teljes szélesség) és ábrával (az ábra balra, a kártya és a visszaszámláló jobbra)
const KARTYA = (say, n, szint, html) => ({ say, pause: 5, show: [telj(feladat(n, szint, GY, null, html)), telj(SZUNET().show)] });
const KARTYA_A = (say, n, szint, html, abra) => ({ say, pause: 5, show: [abra, feladat(n, szint, GY, null, html), SZUNET().show] });

const METSZO = G.metszo({ alfa: 55, n: ['55°', '125°', '55°', '125°'], sz: 560 });
const ORA = G.ora(8, 30, { n: '75°', sz: 480 });
const CIKK = G.cikk({ sz: 620 });
const HAROM = G.haromPar({ sz: 600 });
const MER = G.merSzar({ alfa: 54, va: '54°', vg: '126°', sz: 540 });
const PARTAV = G.parTav({ sz: 420 });
const KUT = G.kut({ sz: 620 });
const CSAT = G.csatorna({ sz: 700 });
const FALU = G.faluk({ sz: 560 });

module.exports = {
  id: 'erettsegi_11_1_alapfogalmak_feladatmegoldas',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Alapfogalmak, szögek, ponthalmazok – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a szögpárokat és a nevezetes ponthalmazokat. Most nyolc érettségi szintű feladaton gyakorolunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Három falu közös kutat akar ásni, mindhárom falutól pontosan ugyanolyan messze. Mindig van ilyen hely? És hány?',
      show: [{ t: 'emojik', e: ['🏠', '🏠', '🏠'], at: 0.15 }, { t: 'iras', text: 'egy kút, három falu ⟶ hol?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a 7. feladat után megmutatom. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz csúcsszög, óramutató, párhuzamos egyenesek és szelő, merőleges szárú szögek, és végül ponthalmazok: kút és mérőállomás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Szögpárok, óra', szo: 'csúcsszög' }, { html: 'Párhuzamosok és szelő', szo: 'szelő' },
        { html: 'Merőleges szárú szögek', szo: 'merőleges' }, { html: 'Ponthalmazok', szo: 'ponthalmazok' }] } },
    { say: 'Vonalzót, körzőt elő, és kezdjük!', show: [{ t: 'emojik', e: ['📏', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.1', title: 'Alapfogalmak, szögek, ponthalmazok – feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Két szög összege 250°', steps: [
      KARTYA('Az első feladat: két metsző egyenes által bezárt négy szög közül kettőnek az összege 250 fok. Mekkora a négy szög, és mekkora a két egyenes hajlásszöge? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        1, 1, 'Két metsző egyenes által bezárt (konvex) szögek közül kettőnek az összege 250°.\nMekkora a négy szög? Mekkora a két egyenes hajlásszöge?'),
      { say: 'Az ötlet: a négy szög között két mellékszög-pár van. A mellékszögek összege mindig 180 fok, ezért a 250 fokos összeg nem lehet két mellékszögé.',
        show: sor('amber', '💡', 'mellékszögek összege 180° ≠ 250°   ⟶   a két szög <b>csúcsszög</b>') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: csúcsszögek', steps: [
      { say: 'Az ábrán a két csúcsszög egyenlő, mindkettő béta, és együtt 250 fok. Vagyis 2 béta egyenlő 250 fok. Osztok 2-vel: béta egyenlő 125 fok.',
        show: [GR('m', METSZO, 'két metsző egyenes, két 125 fokos és két 55 fokos szög', 560), cs('m', { mutat: ['b1', 'b2'] }), lev('β + β', '250°', 'csúcsszögek'), lev('2β', '250°', ': 2'), lev('β', '125°')] },
      { say: 'A másik kettő ezek mellékszöge: alfa plusz 125 egyenlő 180. Kivonok 125-öt: alfa egyenlő 55 fok.', show: [cs('m', { mutat: ['a1', 'a2'] }), lev('α + 125°', '180°', '− 125°', { uj: true }), lev('α', '55°')] },
      { say: 'A hajlásszög a nem tompa szög, tehát 55 fok.', show: valasz('a szögek: <b>125°, 55°, 125°, 55°</b>;   a hajlásszög: <b>55°</b>') },
      { say: 'A tipikus hiba: hajlásszögnek 125 fokot adnak meg. A hajlásszög legfeljebb 90 fok!', show: jegyzet('Két egyenes hajlásszöge ≤ 90°: 55°, nem 125°.') },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Az óra mutatói', steps: [
      KARTYA('A második feladat. Az a) részben: hány fokot fordul el a nagymutató 1 óra 10 perc alatt? A b) részben: mekkora szöget zár be a két mutató 8 óra 30 perckor? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        2, 1, 'a)  Hány fokot fordul el az óra nagymutatója 1 óra 10 perc alatt?\nb)  Mekkora (konvex) szöget zár be az óra két mutatója 8 óra 30 perckor?'),
      { say: 'Az ötlet: a nagymutató percenként 6 fokot fordul, a kismutató percenként fél fokot. Mindkettőt a 12-estől mérd!', show: sor('amber', '💡', 'nagymutató: 6° / perc,   kismutató: 0,5° / perc   (a 12-estől mérve)') },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a kismutató is mozog', steps: [
      { say: 'Az a) részben: 1 óra 10 perc az 70 perc. 70-szer 6, az 420 fok. Ez több, mint egy teljes kör, és nem baj: az elfordulás szöge lehet 360 foknál nagyobb.',
        show: [GR('o', ORA, 'óralap 8 óra 30 perckor', 480), sor('blue', 'a', '70 perc · 6° = 420°   (egy teljes kör + 60°)')] },
      { say: 'A b) részben a nagymutató a 6-oson áll, ez a 12-estől 180 fok.', show: [cs('o', { mutat: ['nagy'] }), sor('blue', 'b', 'nagymutató: 30 · 6° = 180°')] },
      { say: 'A kismutató 8 órakor a 8-ason volt, 240 foknál. Fél óra alatt még 15 fokot fordult, így 255 foknál jár.',
        show: [cs('o', { mutat: ['kis0', 'kis'] }), sor('purple', 'b', 'kismutató: 8 · 30° + 30 · 0,5° = 240° + 15° = 255°')] },
      { say: 'A különbség 255 mínusz 180, az 75 fok.', show: [cs('o', { mutat: ['iv'] }), valasz('a) <b>420°</b>      b) <b>75°</b>')] },
      { say: 'Ha a b) részben 60 fok jött ki, a kismutatót a 8-ason hagytad. Fél óra alatt az is továbbmegy!', show: jegyzet('60°? A kismutató 8 óra 30-kor már félúton van a 8 és a 9 között!') },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Cikk-cakk a párhuzamosok között', steps: [
      KARTYA_A('A harmadik feladat. Az e és az f párhuzamos, köztük van a P pont. Az AP szakasz az e egyenessel 35 fokos, a BP szakasz az f egyenessel 50 fokos szöget zár be, ahogy az ábrán látod. Mekkora az APB szög? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        3, 2, 'Az e ∥ f egyenesek között van a P pont, A ∈ e, B ∈ f. Az AP szakasz az e-vel 35°-os, a BP szakasz az f-fel 50°-os szöget zár be (lásd az ábrát).\nMekkora az APB∠?',
        GR('c', CIKK, 'két párhuzamos egyenes, köztük a P pont, a 35 és az 50 fokos szög', 620)),
      { say: 'Az ötlet egy segédvonal: húzz P-n át egy egyenest, amely párhuzamos e-vel, és így f-fel is. Ezzel a P-nél lévő szöget két részre vágod.', show: sor('amber', '💡', 'segédegyenes: g ∥ e (és g ∥ f) P-n át') },
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: segédegyenes P-n át', steps: [
      { say: 'Itt a keresett szög P-nél. Húzzuk meg a g segédegyenest szaggatottan: g párhuzamos e-vel.',
        show: [GR('c', CIKK, 'a P-n át húzott, e-vel párhuzamos segédegyenes', 620), cs('c', { mutat: ['cel', 'g'] }), sor('blue', '1', 'g ∥ e ∥ f, P ∈ g')] },
      { say: 'Az AP egyenes szeli az e és a g párhuzamost. A P-nél lévő felső rész és az A-nál lévő 35 fok váltószögek, ezért egyenlők.', show: [cs('c', { mutat: ['r1'] }), sor('purple', '2', 'e ∥ g, AP szelő:   váltószögek ⟶ 35°')] },
      { say: 'Ugyanígy a BP egyenes szeli a g és az f párhuzamost: az alsó rész is váltószög, 50 fok.', show: [cs('c', { mutat: ['r2'] }), sor('purple', '3', 'g ∥ f, BP szelő:   váltószögek ⟶ 50°')] },
      { say: 'A két rész összege a keresett szög: 35 plusz 50, az 85 fok.', show: [cs('c', { mutat: ['ered'] }), valasz('APB∠ = 35° + 50° = <b>85°</b>')] },
      { say: 'Jegyezd meg ezt a trükköt: ha egy töröttvonal két párhuzamos között cikk-cakkozik, a törésnél lévő szög a két szög összege. Az indoklásban írd le: váltószögek!', show: jegyzet('Segédegyenes a törésponton át, párhuzamosan – és mondd ki: „váltószögek”.') },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Háromszög két párhuzamos között', steps: [
      KARTYA_A('A negyedik feladat. Az e és az f párhuzamos. Az e egyenesen van az A és a B pont, az f-en a C pont. A háromszög A-nál lévő szöge 52, B-nél lévő szöge 67 fok. A párhuzamos egyenesek szögeivel határozd meg a C-nél lévő szöget és a C-nél lévő külső szöget! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        4, 2, 'Az e ∥ f egyenesek közül e-n van A és B, f-en van C. A CAB∠ = 52°, a CBA∠ = 67°.\nHatározd meg a párhuzamos egyenesek szögei segítségével az ACB∠-et és a C csúcsnál lévő külső szöget!',
        GR('h', HAROM, 'két párhuzamos egyenes, az alsón A és B, a felsőn C', 600)),
      { say: 'Az ötlet: a C pontnál az f egyenes egy egyenesszöget alkot, ez 180 fok. Ezt három részre bontja a két oldal.', show: sor('amber', '💡', 'C-nél az f egyenes: egyenesszög, 180° = három rész') },
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: váltószögek a C csúcsnál', steps: [
      { say: 'Az AC egyenes szeli az e és az f párhuzamost. A C-nél, A felé eső szög és az A-nál lévő 52 fok váltószögek, ezért ez is 52 fok.',
        show: [GR('h', HAROM, 'a C csúcsnál a két váltószög és a háromszög szöge', 600), cs('h', { mutat: ['v1'] }), sor('blue', '1', 'AC szelő:   váltószögek ⟶ 52°')] },
      { say: 'Ugyanígy a BC szelőnél a C-nél, B felé eső szög 67 fok.', show: [cs('h', { mutat: ['v2'] }), sor('blue', '2', 'BC szelő:   váltószögek ⟶ 67°')] },
      { say: 'A három szög együtt egyenesszög: 52 fok meg a háromszög C-nél lévő szöge meg 67 fok egyenlő 180 fok. Kivonok 119-et: a C-nél lévő szög 61 fok.', show: [cs('h', { mutat: ['g'] }), SZ(350)('52° + ACB∠ + 67°', '180°', '− 119°'), SZ(350)('ACB∠', '61°')] },
      { say: 'A külső szög a 61 fok mellékszöge: 180 mínusz 61, az 119 fok. Ez éppen a másik két belső szög összege, 52 plusz 67.',
        show: [cs('h', { mutat: ['kulso'] }), valasz('ACB∠ = <b>61°</b>,   a külső szög: <b>119°</b> = 52° + 67°')] },
      { say: 'Ez egyben a háromszög szögösszeg-tételének bizonyítása is: a 180 fok pont az f egyenesen gyűlik össze. A háromszögekről a 11.2-es videó szól.', show: jegyzet('Ugyanez a gondolat bizonyítja: a háromszög szögeinek összege 180° (11.2).') },
    ] },
    // 10
    { kicker: '5. feladat', title: 'Merőleges szárú szögek', steps: [
      KARTYA('Az ötödik feladat. Két konvex szög szárai páronként merőlegesek. Az egyik hegyesszög, a másik tompaszög, és a tompaszög 36 fokkal kisebb a hegyesszög háromszorosánál. Mekkorák a szögek? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        5, 2, 'Két konvex szög szárai páronként merőlegesek. Az egyik szög hegyesszög, a másik tompaszög, és a tompaszög 36°-kal kisebb a hegyesszög háromszorosánál.\nMekkorák a szögek?'),
      { say: 'Az ötlet: merőleges szárú szögek vagy egyenlők, vagy összegük 180 fok. Egy hegyes és egy tompa nem lehet egyenlő, tehát az összegük 180.', show: sor('amber', '💡', 'hegyes + tompa, merőleges szárak   ⟶   α + γ = 180°') },
    ] },
    // 11
    { kicker: '5. feladat', title: '5. megoldás: egy négyszögben', steps: [
      { say: 'Miért 180 az összegük? Rajzold le! Az alfa szárai és a gamma szárai egy négyszöget alkotnak, két derékszöggel. A négy szög összege 360 fok. A két derékszöget kivonva: alfa plusz gamma egyenlő 180.',
        show: [GR('s', MER, 'két merőleges szárú szög, a szárak egy négyszöget zárnak közre', 540), cs('s', { mutat: ['g', 'd'] }), lev('α + 90° + γ + 90°', '360°', '− 180°'), lev('α + γ', '180°')] },
      { say: 'A tompaszög 3 alfa mínusz 36, ezt írom gamma helyére. Összevonok: 4 alfa mínusz 36 egyenlő 180.',
        show: [lev('α + (3α − 36°)', '180°', 'összevonás', { uj: true }), lev('4α − 36°', '180°', '+ 36°')] },
      { say: 'Hozzáadok 36-ot: 4 alfa egyenlő 216. Osztok 4-gyel: alfa egyenlő 54 fok.', show: [lev('4α', '216°', ': 4'), lev('α', '54°')] },
      { say: 'A tompaszög gamma egyenlő 3-szor 54 mínusz 36. Ez 162 mínusz 36, vagyis 126 fok.', show: [cs('s', { mutat: ['n'] }), lev('γ', '3 · 54° − 36°', null, { uj: true }), lev('γ', '126°')] },
      { say: 'Ellenőrzés: 54 hegyes, 126 tompa, az összegük 180. Stimmel!', show: valasz('a két szög: <b>54°</b> és <b>126°</b>   (54° + 126° = 180° ✓)') },
      { say: 'Ha egyenlővé tetted a két szöget, alfa egyenlő 3 alfa mínusz 36, és alfa 18 fok jönne ki, de akkor mindkettő hegyes lenne. Ez ellentmond a feltételnek.', show: jegyzet('α = 3α − 36° ⟶ 18°: de akkor nincs tompaszög – ez nem lehet!') },
    ] },
    // 12
    { kicker: '6. feladat', title: 'Két párhuzamos egyenestől', steps: [
      KARTYA('A hatodik feladat. Az e és az f párhuzamos egyenesek távolsága 10 centi. Hol vannak azok a pontok, amelyek a) e-től 3 és f-től 7 centire vannak; b) e-től 2 és f-től 5 centire vannak; c) e-től 2 és f-től 12 centire vannak? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        6, 2, 'Az e és f párhuzamos egyenesek távolsága 10 cm. Add meg azoknak a pontoknak a halmazát, amelyek\na)  e-től 3 cm-re és f-től 7 cm-re;     b)  e-től 2 cm-re és f-től 5 cm-re;     c)  e-től 2 cm-re és f-től 12 cm-re vannak!'),
      { say: 'Az ötlet: mindkét feltétel egy-egy párhuzamos egyenespárt ad. A keresett pontok a két pár közös pontjai.', show: sor('amber', '💡', 'e-től d₁-re: 2 egyenes;   f-től d₂-re: 2 egyenes   ⟶   a közös rész') },
    ] },
    // 13
    { kicker: '6. feladat', title: '6. megoldás: egyenespárok metszete', steps: [
      { say: 'Az a) részben az e-től 3 centire két egyenes van: egy a sávban, és egy az e másik oldalán.',
        show: [GR('p', PARTAV, 'két párhuzamos egyenes 10 centire, és a velük párhuzamos egyenespárok', 420), cs('p', { mutat: ['a'] }), sor('blue', 'a', 'e-től 3: a sávban (e fölött 3), és e alatt 3')] },
      { say: 'Az f-től 7 centire is két egyenes van: f alatt 7, ez éppen e fölött 3, és f fölött 7. A két pár egy egyenesben közös.',
        show: [cs('p', { mutat: ['b', 'meg'] }), sor('purple', 'a', 'f-től 7: f alatt 7 (= e fölött 3) és f fölött 7   ⟶   <b>egy egyenes</b>, e-vel párhuzamos, a sávban')] },
      { say: 'A b) részben a sávban lévő pontra a két távolság összege mindig 10, kívül pedig a különbségük 10. A 2 és az 5 egyiknek sem felel meg: 2 plusz 5 az 7, 5 mínusz 2 az 3. Nincs ilyen pont.',
        show: sor('red', 'b', 'a sávban: d₁ + d₂ = 10;   kívül: |d₁ − d₂| = 10.   2 + 5 = 7, 5 − 2 = 3   ⟶   <b>üres halmaz</b>') },
      { say: 'A c) részben 12 mínusz 2 az 10: a pontok kívül vannak, az e-nek az f-fel ellentétes oldalán, e-től 2 centire. Ez is egy egyenes.',
        show: sor('green', 'c', '12 − 2 = 10   ⟶   az e-vel párhuzamos egyenes, e-től 2 cm-re, az f-fel ellentétes oldalon') },
      { say: 'Összefoglalva: a) egy egyenes, b) nincs ilyen pont, c) egy egyenes. Az e-től 3 centi két egyenes, ezt ne felejtsd el!',
        show: valasz('a) <b>egy egyenes</b> (a sávban, e-től 3 cm)    b) <b>nincs</b>    c) <b>egy egyenes</b> (kívül, e-től 2 cm)') },
    ] },
    // 14
    { kicker: '7. feladat', title: 'Kút két falu között', steps: [
      KARTYA('A hetedik feladat. Két falu, A és B, egymástól 8 kilométerre van. Kutat olyan helyre ásnak, amely mindkét falutól 5 kilométerre van. Hány ilyen hely van? Milyen messze vannak ezek az AB egyenestől, és egymástól? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        7, 2, 'Két falu, A és B távolsága 8 km. Kutat olyan helyre ásnak, amely mindkét falutól 5 km-re van.\na)  Hány ilyen hely van?     b)  Milyen messze vannak ezek a helyek az AB egyenestől, illetve egymástól?'),
      { say: 'Az ötlet: mindkét falutól 5 kilométer, tehát mindkettőtől egyenlő messze. A pont rajta van az AB felezőmerőlegesén.', show: sor('amber', '💡', 'PA = PB = 5   ⟶   P a felezőmerőlegesen, és az A körüli 5 km-es körön') },
    ] },
    // 15
    { kicker: '7. feladat', title: '7. megoldás: felezőmerőleges és kör', steps: [
      { say: 'A-tól 5 kilométerre egy kör, B-től 5 kilométerre egy másik kör. A két kör két pontban metszi egymást.',
        show: [GR('k', KUT, 'két falu 8 km-re, a két 5 km sugarú kör és a felezőmerőleges', 620), cs('k', { mutat: ['kor'] }), sor('blue', '1', 'k(A; 5) ∩ k(B; 5):   5 + 5 > 8, ezért <b>2</b> metszéspont')] },
      { say: 'Mindkét pont a felezőmerőlegesen van, hiszen A-tól és B-től egyenlő messze vannak.', show: [cs('k', { mutat: ['f', 'P'] }), sor('purple', '2', 'PA = PB ⟶ P₁, P₂ a felezőmerőlegesen; AF = 4')] },
      { say: 'Az AFP egy háromszög derékszögű: befogó 4, átfogó 5. Pitagorasz-tétel: P egy F négyzet plusz 4 négyzet egyenlő 5 négyzet.', show: [cs('k', { mutat: ['PF'] }), lev('P₁F² + 4²', '5²', '− 16')] },
      { say: 'Kivonok 16-ot: P egy F négyzet egyenlő 9. Gyököt vonok: 3 kilométer.', show: [lev('P₁F²', '9', '√'), lev('P₁F', '3 km')] },
      { say: 'A két hely az AB egyenes két oldalán van, egymástól 3 plusz 3, vagyis 6 kilométerre.', show: valasz('<b>2</b> hely;   az AB egyenestől <b>3 km</b>-re, egymástól <b>6 km</b>-re') },
      { say: 'Ha csak egy helyet találtál, a felezőmerőlegesnek csak az egyik felét nézted. Az egyenes mindkét irányban megy!', show: jegyzet('A felezőmerőleges teljes egyenes: AB mindkét oldalán van megoldás.') },
    ] },
    // 16
    { kicker: 'A fejtörő', title: 'A videó eleji kérdés: három falu, egy kút', steps: [
      { say: 'És itt a videó eleji kérdés! Három falu közös kutat akar, mindhárom falutól egyenlő messze. A kút A-tól és B-től egyenlő messze van, tehát az AB felezőmerőlegesén.',
        show: [GR('f', FALU, 'három falu, két felezőmerőleges és a köré írt kör', 560), cs('f', { mutat: ['f1'] }), sor('blue', '1', 'PA = PB ⟶ P az AB felezőmerőlegesén')] },
      { say: 'B-től és C-től is egyenlő messze van, tehát a BC felezőmerőlegesén is. A két egyenes egy pontban metszi egymást.', show: [cs('f', { mutat: ['f2', 'O'] }), sor('purple', '2', 'PB = PC ⟶ P a BC felezőmerőlegesén:   a metszéspont az O')] },
      { say: 'Ez az O pont mindhárom falutól egyenlő messze van. Egy kört lehet köré rajzolni, ami átmegy a három falun: ez a háromszög köré írt köre.',
        show: [cs('f', { mutat: ['kor'] }), valasz('Pontosan <b>egy</b> ilyen hely van: a köré írt kör középpontja.')] },
      { say: 'És mikor nincs ilyen hely? Ha a három falu egy egyenesen van, mert akkor a két felezőmerőleges párhuzamos, nem metszik egymást.', show: jegyzet('Ha A, B, C egy egyenesen van: a felezőmerőlegesek párhuzamosak ⟶ nincs ilyen hely.') },
    ] },
    // 17
    { kicker: '8. feladat', title: 'Csatornák és mérőállomás', steps: [
      KARTYA('Az utolsó, nehezebb feladat. Két párhuzamos öntözőcsatorna, e és f, 100 méterre van egymástól. Egy egyenes út az e csatornával 62 fokos szöget zár be. Az a) részben: mekkora szöget zár be az út az f csatornával? A b) részben az e partján van egy A vízmérce. Egy mérőállomást úgy helyeznek el, hogy mindkét csatornától egyenlő messze, és A-tól 130 méterre legyen. Hány helye lehet, és milyen messze vannak ezek egymástól? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        8, 3, 'Két párhuzamos csatorna (e és f) távolsága 100 m. Egy egyenes út (m) az e-vel 62°-os szöget zár be.\na)  Mekkora hegyes- és tompaszöget zár be az út az f csatornával? Indokold!\nb)  Az e partján áll az A vízmérce. A P mérőállomás mindkét csatornától egyenlő távolságra, A-tól 130 m-re lesz. Írd le a két feltétel ponthalmazát! Hány helye lehet az állomásnak? Milyen messze vannak ezek egymástól?'),
      { say: 'Az a) részben a szelő szögei, a b) részben két ponthalmaz metszete jön, utána egy derékszögű háromszög.', show: sor('amber', '💡', 'a) egyállású szögek;   b) középvonal ∩ kör, majd Pitagorasz') },
    ] },
    // 18
    { kicker: '8. feladat', title: '8. megoldás: a) és a ponthalmazok', steps: [
      { say: 'Az út szelője a két párhuzamosnak. Az f-nél lévő szög és az e-nél lévő 62 fok egyállású szögek, tehát az út az f-fel is 62 fokos hegyesszöget zár be. A tompaszög a mellékszöge, 118 fok.',
        show: [GR('c', CSAT, 'két párhuzamos csatorna, az út, a középvonal és az A körüli kör', 700), cs('c', { mutat: ['m'] }), sor('blue', 'a', 'egyállású szögek: <b>62°</b>;   mellékszög: 180° − 62° = <b>118°</b>')] },
      { say: 'A b) részben az első feltétel: mindkét csatornától egyenlő messze. Ez a két párhuzamos középvonala, mindkettőtől 50 méterre.',
        show: [cs('c', { mutat: ['g'] }), sor('green', '1', 'e-től és f-től egyenlő messze: a <b>g középvonal</b>, mindkettőtől 50 m-re')] },
      { say: 'A második feltétel: A-tól 130 méterre. Ez az A középpontú, 130 méter sugarú kör.', show: [cs('c', { mutat: ['kor'] }), sor('purple', '2', 'A-tól 130 m-re: a <b>k(A; 130 m)</b> kör')] },
      { say: 'Az A pont 50 méterre van a g-től, és ez kisebb, mint a 130 méteres sugár. Ezért a kör két pontban metszi a középvonalat: két helye lehet az állomásnak.',
        show: [cs('c', { mutat: ['P'] }), sor('amber', '3', 'd(A, g) = 50 m < 130 m = r   ⟶   <b>2</b> metszéspont: P₁, P₂')] },
    ] },
    // 19
    { kicker: '8. feladat', title: '8. megoldás: a két hely távolsága', steps: [
      { say: 'Legyen T az A pont vetülete a középvonalon, AT 50 méter. Az ATP háromszög derékszögű, az átfogó AP, 130 méter.',
        show: [GR('c', CSAT, 'az ATP derékszögű háromszög', 700), cs('c', { mutat: ['m', 'g', 'kor', 'P', 'T'] }), sor('blue', '•', 'ATP₂ derékszögű:   AT = 50 m,   AP₂ = 130 m')] },
      { say: 'Pitagorasz-tétel: TP négyzet plusz 50 négyzet egyenlő 130 négyzet. Kiszámolom a négyzeteket: 2500 és 16 900.',
        show: [lev('TP₂² + 50²', '130²'), lev('TP₂² + 2500', '16 900', '− 2500')] },
      { say: 'Kivonok 2500-at: TP négyzet egyenlő 14 400. Gyököt vonok: TP egyenlő 120 méter.', show: [lev('TP₂²', '14 400', '√'), lev('TP₂', '120 m')] },
      { say: 'A két hely T két oldalán, szimmetrikusan van, ezért egymástól kétszer 120, vagyis 240 méterre.', show: valasz('a) <b>62°</b> és <b>118°</b>;   b) <b>2</b> hely, egymástól <b>240 m</b>-re') },
      { say: 'A tipikus hiba: valaki az A-tól mért 130 métert veszi a két hely távolságának a felére. A félhúr a TP, nem az AP!', show: jegyzet('A két hely távolsága 2 · TP = 240 m, nem 2 · 130 m!') },
    ] },
    // 20
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Szögszámításnál mindig írd le a szögpár nevét: csúcsszög, mellékszög, váltószög, egyállású szög, társszög.', show: sor('blue', '1', 'indoklás = a szögpár neve: „… mert váltószögek”') },
      { say: 'Ha egy töréspont van két párhuzamos között, húzz rajta át egy párhuzamos segédegyenest.', show: sor('purple', '2', 'cikk-cakk ⟶ párhuzamos segédegyenes a törésponton át') },
      { say: 'Ponthalmaznál: minden feltételhez egy alakzat, és a megoldás a közös részük. Ne felejtsd el, hogy az egyenestől adott távolságra két egyenes van.', show: sor('green', '3', 'feltételenként egy ponthalmaz ⟶ a <b>metszet</b> a megoldás') },
      { say: 'És a végén számold meg: hány megoldás van? A kérdés gyakran erre is kíváncsi.', show: sor('amber', '4', 'a válaszban: hány pont van, és hol') },
    ] },
    // 21
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, nyolc feladatot oldottál meg! Jöjjön a házi kihívás: egy szög 36 fokkal kisebb a kiegészítő szögénél. Mekkora a szög, és mekkora a pótszöge?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 1, forras: GY, html: 'Egy szög 36°-kal kisebb a kiegészítő szögénél.\nMekkora a szög? Mekkora a pótszöge?' } },
      { say: 'Segítség: ha a szög x, a kiegészítő szöge 180 mínusz x.', show: jegyzet('Tipp: x + (x + 36°) = 180°') },
      { say: 'A következő videóban a háromszögek jönnek. Ügyes voltál, szia!', show: eredmeny('Megvannak a szögek és a ponthalmazok! 💪') },
    ] },
  ],
};
