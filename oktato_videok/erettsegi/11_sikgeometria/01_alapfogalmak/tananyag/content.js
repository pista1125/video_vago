// Érettségi · 11. Síkgeometria · 11.1 Alapfogalmak, szögek, ponthalmazok · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/11-sikgeometria/01-geometriai-alapfogalmak (theory.tsx, examples.tsx); weboldal-kulcs: e-geometriai-alapfogalmak.
// Csak elmélet és kidolgozott minták; a feladatok a párjában vannak: ../feladatmegoldas (hivatalos feladat ehhez az altémához nem volt, ott gyakorló feladatok).
// Visszautalás: sokszögek szögei – 11.3; a háromszög nevezetes vonalai – 11.2; Pitagorasz-tétel – 11.2.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak111.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../abrak111');
// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 600 });

const ALAP = G.alapok({ sz: 1500 });
const FAJTA = G.szogfajtak({ sz: 1500 });
const METSZO = G.metszo({ alfa: 60, n: ['α', 'β', 'α′', 'β′'], sz: 600 });
const ORA = G.ora(3, 15, { n: '7,5°', nszog: 112, nr: 100, sz: 500 });
const SZELO = G.szelo({ fok: 64, n: { e1: '64°', e2: '116°', e3: '64°', e4: '116°', f1: '64°', f2: '116°', f3: '64°', f4: '116°' }, sz: 640 });
const SZELO2 = G.szelo({ fok: 70, n: { e4: '(4x + 10)°', f1: '(2x + 20)°' }, nt: 135, sz: 600 });
const TAV = G.tavolsag({ sz: 1100 });
const KORPAR = G.korPar({ sz: 720 });
const FELEZO = G.felezo({ sz: 520 });
const SZOGF = G.szogfelezo({ sz: 560 });
const OSZLOP = G.oszlop({ sz: 560 });

module.exports = {
  id: 'erettsegi_11_1_alapfogalmak',
  course: 'Érettségi · 11. Síkgeometria',
  lesson: 'Alapfogalmak, szögek, ponthalmazok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma elkezdjük a síkgeometriát: az alapfogalmakkal, a szögekkel és a ponthalmazokkal.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Hány fokos szöget zár be az óra két mutatója 3 óra 15 perckor? Vigyázz, nem nulla!',
      show: [{ t: 'emoji', e: '🕒', at: 0.15 }, { t: 'iras', text: '3 : 15 ⟶ hány fok?', at: 0.45 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha nem jön ki, ne aggódj: a videó közepén megmutatom, hol a csavar.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: a szögek fajtái, a szögpárok, a párhuzamos egyeneseket metsző szelő, a távolság és a nevezetes ponthalmazok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A szögek fajtái', szo: 'fajtái' },
        { html: 'Szögpárok', szo: 'szögpárok' },
        { html: 'Párhuzamosok és szelő', szo: 'szelő' },
        { html: 'Távolság, ponthalmazok', szo: 'ponthalmazok' }] } },
    { say: 'Vonalzót, körzőt, füzetet elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📏', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 11. Síkgeometria · 11.1', title: 'Alapfogalmak, szögek, ponthalmazok', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'Ezek az alapok szinte minden geometriai feladatban ott vannak, csak ritkán önállóan. Egy háromszöges vagy körös feladat első lépése gyakran egy szögpár vagy egy ponthalmaz.',
        show: kiemelt('blue', 'Minden geometriai feladat alapja', 'Szögpárok, távolság, ponthalmazok: ezekre épül a háromszög, a négyszög és a kör.') },
      { say: 'Az első részben rövid szögszámítás jön: két párhuzamos egyenes, egy szelő, és add meg a hiányzó szöget.', show: sor('green', '1', 'I. rész: „Mekkora az α szög?” – párhuzamosok, szelő, csúcsszög – 2–3 pont') },
      { say: 'A második részben gyakorlati helyzet: hová építsünk kutat, tornyot, lámpát, hogy két helytől egyenlő messze legyen.', show: sor('purple', '2', 'II. rész: „Hol lehet a kút?” – ponthalmazok metszete, utána Pitagorasz-tétel') },
      { say: 'Minden geometriai megoldás ugyanígy épül fel: ábra, adatok, összefüggés, számolás, válasz. Az ábráért és a jelölésért is pont jár!',
        show: eredmeny('ábra → adatok → összefüggés → számolás → válasz') },
      { say: 'És egy fontos szabály: az indoklásban mondd ki a szakszót. Nem elég, hogy a két szög egyenlő, írd oda: mert váltószögek.', show: jegyzet('Írd le a szakszót: „csúcsszögek”, „váltószögek”, „társszögek” – ezért is jár pont!') },
    ] },
    // 3
    { kicker: 'Alapfogalmak', title: 'Pont, egyenes, félegyenes, szakasz', steps: [
      { say: 'A pontot nagy betűvel jelöljük, az egyenest kis betűvel. Az egyenes mindkét irányban végtelen.',
        show: [telj(A.abra('a', ALAP, 'egyenes, félegyenes, szakasz, és két egyenes három helyzete')), cs('a', { mutat: ['egy'] })] },
      { say: 'Ha egy egyenest egy O pontban elvágunk, két félegyenest kapunk. A félegyenesnek van kezdőpontja, de vége nincs.', show: cs('a', { mutat: ['fel'] }) },
      { say: 'A szakasznak két végpontja van, A és B. A hossza egy szám, ezt AB-vel jelöljük.', show: cs('a', { mutat: ['sz'] }) },
      { say: 'Két egyenes a síkban vagy metszi egymást, vagy párhuzamos. A metszés különleges esete, amikor merőlegesek: ekkor mind a négy szög 90 fok.',
        show: [cs('a', { mutat: ['m1', 'm2', 'm3'] }), sor('blue', '1', 'két egyenes a síkban: <b>metsző</b> (egy közös pont) vagy <b>párhuzamos</b> (nincs közös pont)')] },
      { say: 'Kitérő egyenesek a síkban nincsenek! Az a térgeometria fogalma, majd ott találkozunk vele.', show: jegyzet('A síkban nincs kitérő egyenes – az csak a térben létezik.') },
    ] },
    // 4
    { kicker: 'Szögek', title: 'A szögek fajtái, pótszög és kiegészítő szög', steps: [
      { say: 'A szög két közös kezdőpontú félegyenes, a szárak, és köztük a tartomány. A nagysága szerint öt fajtát különböztetünk meg. Az első a hegyesszög: kisebb, mint 90 fok.',
        show: [telj(A.abra('f', FAJTA, 'hegyesszög, derékszög, tompaszög, egyenesszög, homorúszög')), cs('f', { mutat: ['s0'] })] },
      { say: 'A derékszög pontosan 90 fok. Nézd a jelét: a magyar jelölés egy negyedkörív, benne egy pont. A tompaszög 90 és 180 fok közé esik.', show: cs('f', { mutat: ['s1', 's2'] }) },
      { say: 'Az egyenesszög 180 fok: a két szár egy egyenest alkot. A homorúszög 180 és 360 fok közötti. A teljesszög 360 fok.', show: cs('f', { mutat: ['s3', 's4'] }) },
      { say: 'Két szög pótszög, ha az összegük 90 fok, és kiegészítő szög, ha 180 fok.',
        show: sor('blue', '•', 'pótszögek: α + β = 90°      kiegészítő szögek: α + β = 180°') },
      { say: 'Példa: egy hegyesszög 24 fokkal nagyobb a pótszögénél. Legyen x a szög, ekkor a pótszöge x mínusz 24. Az összegük 90 fok. Összevonok: 2x mínusz 24 egyenlő 90.',
        show: [lev('x + (x − 24°)', '90°', 'összevonás'), lev('2x − 24°', '90°', '+ 24°')] },
      { say: 'Hozzáadok 24-et: 2x egyenlő 114. Osztok 2-vel: x egyenlő 57 fok. A kiegészítő szöge 180 mínusz 57, vagyis 123 fok.',
        show: [lev('2x', '114°', ': 2'), lev('x', '57°'), lev('180° − x', '180° − 57° = 123°', 'kiegészítő szög')] },
      { say: 'Ha szögperc is szerepel: egy fok 60 perc. A 180 fokot írd fel 179 fok 60 percnek, és úgy vonj ki: 180 fok mínusz 52 fok 35 perc az 127 fok 25 perc.',
        show: sor('purple', '•', '1° = 60′:    180° − 52°35′ = 179°60′ − 52°35′ = 127°25′') },
    ] },
    // 5
    { kicker: 'Szögpárok', title: 'Mellékszögek és csúcsszögek', steps: [
      { say: 'Két metsző egyenes négy szöget alkot. Az alfa és a béta egymás mellett van, egy száruk közös, és együtt egyenesszöget alkotnak. Ezek a mellékszögek.',
        show: [GR('m', METSZO, 'két metsző egyenes négy szöge'), cs('m', { mutat: ['a1', 'b1'] }), sor('blue', '1', 'mellékszögek: α + β = 180°')] },
      { say: 'Az alfa és az alfa vessző egymással szemben van. Ezek a csúcsszögek, és mindig egyenlők. Miért? Mert mindkettő a béta mellékszöge, 180 mínusz béta.',
        show: [cs('m', { mutat: ['a2', 'b2'] }), sor('purple', '2', 'csúcsszögek: α = α′, β = β′   (mindkettő 180° − β)')] },
      { say: 'Ezért egyetlen szögből mind a négy kijön. Ha alfa 60 fok, akkor béta 120, alfa vessző 60, béta vessző 120.', show: sor('green', '3', 'α = 60° ⟶ β = 120°, α′ = 60°, β′ = 120°') },
      { say: 'Egy példa: két mellékszög 3x plusz 15 és 2x mínusz 10 fok. Az összegük 180. Összevonok: 5x plusz 5 egyenlő 180.',
        show: [SZ(420)('(3x + 15) + (2x − 10)', '180', 'összevonás'), SZ(420)('5x + 5', '180', '− 5')] },
      { say: 'Kivonok 5-öt: 5x egyenlő 175. Osztok 5-tel: x egyenlő 35.',
        show: [SZ(420)('5x', '175', ': 5'), SZ(420)('x', '35')] },
      { say: 'A két szög 3-szor 35 meg 15, az 120 fok, és 2-szer 35 mínusz 10, az 60 fok.',
        show: [SZ(420)('3 · 35 + 15', '120', 'az egyik szög', { uj: true }), SZ(420)('2 · 35 − 10', '60', 'a másik szög')] },
      { say: 'A két egyenes hajlásszöge a nem tompa szög a négy közül, itt 60 fok. Ha 120 jön ki, a hajlásszög 180 mínusz 120.', show: jegyzet('Két egyenes hajlásszöge: a négy szög közül a ≤ 90°-os (itt 60°, nem 120°).') },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji kérdés: 3 óra 15 perc', steps: [
      { say: 'És itt a videó eleji kérdés! Hány fokos szöget zár be a két mutató 3 óra 15 perckor? A nagymutató a 3-ason áll, mert 15 perc egy negyed kör.',
        show: [GR('o', ORA, 'óralap 3 óra 15 perckor', 500), cs('o', { mutat: ['nagy'] }), sor('blue', '1', 'nagymutató: 60 perc alatt 360° ⟶ <b>6° / perc</b>; 15 perc: 90°')] },
      { say: 'A csavar: a kismutató nem áll a 3-ason! 3 órakor még ott volt, de a negyed óra alatt továbbment.', show: [cs('o', { mutat: ['kis0', 'kis'] }), sor('red', '2', 'kismutató: 12 óra alatt 360° ⟶ 30° / óra = <b>0,5° / perc</b>')] },
      { say: '15 perc alatt a kismutató 15-ször fél fokot, vagyis 7,5 fokot fordul. Ennyivel jár a 3-as után, tehát a két mutató között 7,5 fok van.',
        show: [cs('o', { mutat: ['iv'] }), sor('purple', '3', 'kismutató: 3 · 30° + 15 · 0,5° = 97,5°')] },
      { say: 'A válasz tehát 7,5 fok, és nem nulla.', show: valasz('3 óra 15 perckor a mutatók szöge <b>7,5°</b>') },
      { say: 'Az órás feladat mindig így megy: a nagymutató percenként 6 fokot, a kismutató fél fokot fordul. Mindkettőt a 12-estől mérd!', show: jegyzet('nagymutató: 6° / perc,   kismutató: 0,5° / perc – mindkettőt a 12-estől mérd!') },
    ] },
    // 7
    { kicker: 'Párhuzamosok és szelő', title: 'Egyállású szögek, váltószögek, társszögek', steps: [
      { say: 'Az e és az f párhuzamos, és egy harmadik egyenes, az m szelő, mindkettőt metszi. A két metszéspontnál összesen nyolc szög keletkezik.',
        show: [GR('s', SZELO, 'két párhuzamos egyenes és egy szelő, nyolc szög', 640), sor('blue', '!', 'e ∥ f, m a szelő: 4 + 4 = 8 szög')] },
      { say: 'Az egyállású szögek ugyanabban a helyzetben vannak: mindkettő jobbra fent. Az alakjuk egy F betű. Az egyállású szögek egyenlők.',
        show: [cs('s', { mutat: ['F', 'e1+f1'] }), sor('amber', 'F', '<b>egyállású</b> szögek: egyenlők')] },
      { say: 'A váltószögek a szelő két oldalán, a két párhuzamos között vannak. Ez egy Z betű. A váltószögek is egyenlők.',
        show: [cs('s', { rejt: ['F'], mutat: ['Z', 'e3'] }), sor('amber', 'Z', '<b>váltószögek</b>: egyenlők')] },
      { say: 'A társszögek a szelő ugyanazon oldalán, a két párhuzamos között vannak. Ez egy C betű. A társszögek összege 180 fok.',
        show: [cs('s', { rejt: ['Z'], mutat: ['C', 'e4'] }), sor('purple', 'C', '<b>társszögek</b>: összegük 180°')] },
      { say: 'Ha az egyik szög 64 fok, akkor mind a nyolc kijön: négy 64 fokos és négy 116 fokos szög van.', show: [cs('s', { rejt: ['C'], mutat: ['e2+f2+f3+f4'] }), sor('green', '✓', '64° és 180° − 64° = 116°: csak <b>kétféle</b> szög van')] },
    ] },
    // 8
    { kicker: 'Párhuzamosok és szelő', title: 'Megfordítva: mikor párhuzamos?', steps: [
      { say: 'Jegyezd meg: párhuzamosokat metsző szelőnél csak kétféle szög van, alfa és 180 mínusz alfa. A hegyesszögek egyenlők, a tompaszögek is, egy hegyes és egy tompa összege 180.',
        show: kiemelt('blue', '„Csak két érték” szabály', 'A 8 szög: α és 180° − α. A két hegyes egyenlő, a két tompa egyenlő, egy hegyes + egy tompa = 180°.') },
      { say: 'A tétel megfordítva is igaz: ha két váltószög egyenlő, vagy két egyállású szög egyenlő, vagy két társszög összege 180 fok, akkor a két egyenes párhuzamos.',
        show: sor('green', '1', 'váltószögek egyenlők  <b>vagy</b>  egyállásúak egyenlők  <b>vagy</b>  társszögek összege 180°   ⟶   e ∥ f') },
      { say: 'Példa: egy szelő egyik oldalán a két belső szög 68 és 114 fok. Ezek társszögek, az összegük 182 fok, nem 180. Tehát az egyenesek nem párhuzamosak, metszik egymást.',
        show: sor('red', '2', 'társszögek: 68° + 114° = 182° ≠ 180°   ⟶   a két egyenes <b>nem</b> párhuzamos') },
      { say: 'Ugyanez az ötlet a párhuzamos szárú szögeknél: ha két szög szárai páronként párhuzamosak, akkor a két szög egyenlő, vagy összegük 180 fok. És ugyanez igaz, ha a szárak páronként merőlegesek.',
        show: sor('purple', '3', 'párhuzamos vagy merőleges szárú szögek: <b>egyenlők</b>, vagy összegük <b>180°</b> (egy hegyes és egy tompa)') },
      { say: 'Az ábra nem bizonyít! Ha nincs kimondva, hogy a két egyenes párhuzamos, ne használd a váltószögeket, csak ha előbb igazoltad.', show: jegyzet('Az ábra nem bizonyít: párhuzamosság nélkül nincs „váltószög egyenlőség”!') },
    ] },
    // 9
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben két párhuzamos egyenest egy szelő metsz, két belső társszög 4x plusz 10 és 2x plusz 20 fok. Mekkorák a szögek? A b) részben egy szög kiegészítő szöge négyszer akkora, mint a pótszöge. Mekkora a szög? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: 'a)  e ∥ f; két belső társszög: (4x + 10)° és (2x + 20)°. Mekkorák a szögek?\nb)  Egy szög kiegészítő szöge négyszer akkora, mint a pótszöge. Mekkora a szög?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a társszögek összege 180. Összevonok: 6x plusz 30 egyenlő 180.',
        show: [GR('t', SZELO2, 'két párhuzamos egyenes, a szelő mellett két belső társszög'), cs('t', { mutat: ['e4', 'f1'] }), SZ(420)('(4x + 10) + (2x + 20)', '180', 'összevonás'), SZ(420)('6x + 30', '180', '− 30')] },
      { say: 'Kivonok 30-at: 6x egyenlő 150. Osztok 6-tal: x egyenlő 25.', show: [SZ(420)('6x', '150', ': 6'), SZ(420)('x', '25')] },
      { say: 'A két szög 4-szer 25 meg 10, az 110 fok, és 2-szer 25 meg 20, az 70 fok. Ellenőrzés: 110 plusz 70 az 180. Stimmel!', show: sor('green', '✓', '4 · 25 + 10 = 110°,   2 · 25 + 20 = 70°,   110° + 70° = 180° ✓') },
      { say: 'Ha egyenlővé tetted a két szöget, összekeverted a társszöget a váltószöggel. A társszögek összege 180!', show: jegyzet('Társszögek: összeg 180°.   Váltószögek: egyenlők.   Ne keverd!') },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.: a b) rész', steps: [
      { say: 'Jöjjön a b) rész! Legyen a keresett szög x. A kiegészítő szöge 180 mínusz x, a pótszöge 90 mínusz x.', show: sor('blue', 'b', 'a szög: x      kiegészítő szöge: 180 − x      pótszöge: 90 − x') },
      { say: 'A kiegészítő szög négyszer akkora: 180 mínusz x egyenlő 4-szer 90 mínusz x. Felbontom a zárójelet: 360 mínusz 4x.',
        show: [lev('180 − x', '4 · (90 − x)', 'zárójelbontás', { tone: 'purple' }), lev('180 − x', '360 − 4x', '+ 4x', { tone: 'purple' })] },
      { say: 'Hozzáadok 4x-et: 180 plusz 3x egyenlő 360. Kivonok 180-at: 3x egyenlő 180. Osztok 3-mal: x egyenlő 60 fok.',
        show: [lev('180 + 3x', '360', '− 180', { tone: 'purple' }), lev('3x', '180', ': 3', { tone: 'purple' }), lev('x', '60', null, { tone: 'purple' })] },
      { say: 'Ellenőrzés: a kiegészítő szög 120, a pótszög 30 fok, és 4-szer 30 az 120. A szög tehát 60 fokos.', show: [sor('green', '✓', '180° − 60° = 120°,   90° − 60° = 30°,   4 · 30° = 120° ✓'), valasz('a szög <b>60°</b>')] },
    ] },
    // 11
    { kicker: 'Távolság', title: 'Pont és egyenes távolsága', steps: [
      { say: 'Mennyi a P pont távolsága az e egyenestől? Bocsáss merőlegest P-ből az egyenesre! A talppont T, és a PT szakasz hossza a távolság.',
        show: [telj(A.abra('d', TAV, 'pont és egyenes távolsága, két párhuzamos egyenes és egy pont')), cs('d', { mutat: ['PT'] })] },
      { say: 'Miért éppen a merőleges? Mert az a legrövidebb. Bármely más Q pont az egyenesen messzebb van, hiszen PQ egy derékszögű háromszög átfogója.',
        show: [cs('d', { mutat: ['Q'] }), sor('blue', '1', 'd(P, e) = PT, ahol PT ⊥ e;   bármely más Q-ra PQ > PT (átfogó > befogó)')] },
      { say: 'Két párhuzamos egyenes távolsága is ilyen merőleges szakasz, és ez mindenhol ugyanakkora. Az e és az f legyen 12 centire egymástól. A P pont 4 centire van e-től. Milyen messze van f-től?',
        show: [cs('d', { mutat: ['par'] }), sor('purple', '2', 'e ∥ f, d(e, f) = 12 cm;   d(P, e) = 4 cm;   d(P, f) = ?')] },
      { say: 'Két eset van! Ha P a két egyenes között van, akkor 12 mínusz 4, vagyis 8 centi. Ha P az e másik oldalán van, akkor 12 plusz 4, 16 centi.',
        show: [cs('d', { mutat: ['p1', 'p2'] }), valasz('d(P, f) = <b>8 cm</b>   vagy   <b>16 cm</b>')] },
      { say: 'A metsző egyenesek távolsága nulla, hiszen van közös pontjuk. Pozitív távolsága csak két párhuzamos egyenesnek van.', show: jegyzet('Két metsző egyenes távolsága 0 – csak párhuzamosoknak van pozitív távolsága.') },
    ] },
    // 12
    { kicker: 'Ponthalmazok', title: 'Kör és párhuzamos egyenespár', steps: [
      { say: 'A ponthalmaz azoknak a pontoknak az összessége, amelyek egy feltételt teljesítenek. Két dolgot jelent: a halmaz minden pontja jó, és minden jó pont benne van a halmazban.',
        show: [GR('k', KORPAR, 'kör és körlap, egy egyenes két oldalán két párhuzamos egyenes', 720), sor('blue', '!', 'ponthalmaz: <b>minden</b> pontja jó, és <b>minden</b> jó pont benne van')] },
      { say: 'Az O ponttól r távolságra lévő pontok halmaza az O középpontú, r sugarú kör. Ha legfeljebb r távolságra, akkor a körlap, a belsejével együtt.',
        show: [cs('k', { mutat: ['kor', 'r', 'lap'] }), sor('purple', '1', 'O-tól r-re: <b>kör</b>      O-tól legfeljebb r-re: <b>körlap</b>')] },
      { say: 'Az e egyenestől d távolságra lévő pontok halmaza: két párhuzamos egyenes, az e két oldalán. Ez a párhuzamos egyenespár.',
        show: [cs('k', { mutat: ['d', 'p1', 'p2'] }), sor('green', '2', 'e-től d-re: <b>két</b> párhuzamos egyenes, e két oldalán')] },
      { say: 'Ha legfeljebb d távolságra, akkor a két egyenes közötti sáv. És a két párhuzamos egyenestől egyenlő távolságra lévő pontok? Az a középvonaluk, ami mindkettőtől fél távolságra halad.',
        show: [cs('k', { mutat: ['sav'] }), sor('amber', '3', 'e-től legfeljebb d-re: <b>sáv</b>      két párhuzamostól egyenlő távolságra: a <b>középvonal</b>')] },
      { say: 'A leggyakoribb hiba: valaki csak az egyik párhuzamost rajzolja meg. Kettő van! Csak akkor egy, ha a feladat kiköti, hogy az egyenes melyik oldalán.', show: jegyzet('Egyenestől adott távolságra: KÉT párhuzamos egyenes, nem egy!') },
    ] },
    // 13
    { kicker: 'Ponthalmazok', title: 'Két ponttól egyenlő távolságra: a felezőmerőleges', steps: [
      { say: 'Mely pontok vannak A-tól és B-től egyenlő távolságra? Szerkesszük meg! A-ból és B-ből ugyanakkora sugárral köríveket húzunk. A sugár legyen nagyobb, mint AB fele.',
        show: [GR('f', FELEZO, 'az AB szakasz felezőmerőlegesének szerkesztése', 520), cs('f', { mutat: ['iv'] }), sor('blue', '1', 'körző: A-ból és B-ből ugyanazzal az r > AB/2 sugárral')] },
      { say: 'A két metszéspontot összekötő egyenes a felezőmerőleges. Átmegy az AB felezőpontján, és merőleges AB-re.',
        show: [cs('f', { mutat: ['f', 'F'] }), sor('purple', '2', 'a felezőmerőleges: átmegy F-en (AF = FB), és merőleges AB-re')] },
      { say: 'A tétel: két ponttól egyenlő távolságra lévő pontok halmaza a két pontot összekötő szakasz felezőmerőlegese. Egy teljes egyenes, nem csak a felezőpont!',
        show: [cs('f', { mutat: ['P'] }), eredmeny('PA = PB   ⟺   P rajta van az AB felezőmerőlegesén')] },
      { say: 'Példa: AB egyenlő 12 centi, és a P pont A-tól is, B-től is 10 centire van. Milyen messze van P az AB egyenestől? P a felezőmerőlegesen van, ezért a PFA háromszög derékszögű, a befogója 6, az átfogója 10.',
        show: [cs('f', { mutat: ['adat'] }), sor('green', '3', 'PFA derékszögű:   AF = 6,   PA = 10')] },
      { say: 'Írjuk fel a Pitagorasz-tételt: PF négyzet plusz 6 négyzet egyenlő 10 négyzet. Kivonok 36-ot: PF négyzet egyenlő 100 mínusz 36, az 64.',
        show: [lev('PF² + 6²', '10²', '− 36'), lev('PF²', '64', '√')] },
      { say: 'Gyököt vonok: PF egyenlő 8 centi.', show: [lev('PF', '8'), cs('f', { mutat: ['PF'] }), valasz('d(P, AB) = PF = <b>8 cm</b>')] },
    ] },
    // 14
    { kicker: 'Ponthalmazok', title: 'A szög két szárától egyenlő távolságra: a szögfelező', steps: [
      { say: 'A szögfelező a szöget két egyenlő részre bontja. Szerkesztése: körzővel az O csúcsból egy ívet húzunk, ez a két szárat X-ben és Y-ban metszi.',
        show: [GR('g', SZOGF, 'a 68 fokos szög felezőjének szerkesztése', 560), cs('g', { mutat: ['iv1'] }), sor('blue', '1', 'körző O-ból: a szárakon X és Y')] },
      { say: 'X-ből és Y-ból ugyanakkora sugárral még két ívet húzunk, és a metszéspontjukat összekötjük O-val. Ez a szögfelező.',
        show: [cs('g', { mutat: ['iv2', 'f'] }), sor('purple', '2', 'X-ből és Y-ból egyenlő sugárral ⟶ metszéspont ⟶ összekötjük O-val')] },
      { say: 'A tétel: a szög belsejében a két szártól egyenlő távolságra lévő pontok halmaza a szögfelező. A P pontból a két szárra bocsátott merőleges egyenlő hosszú.',
        show: [cs('g', { mutat: ['P'] }), eredmeny('d(P, OA) = d(P, OB)   ⟺   P a szögfelezőn van')] },
      { say: 'Példa: a szög 68 fokos, és a P pont mindkét szártól 4,5 centire van. Mekkora az AOP szög és az OPT egy szög? P a szögfelezőn van, ezért az AOP szög a 68 fele, 34 fok.',
        show: [cs('g', { mutat: ['fel'] }), sor('green', '3', 'P egyenlő messze van a szárakon ⟶ P a szögfelezőn:   AOP∠ = 68° : 2 = 34°')] },
      { say: 'Az OPT egy háromszög derékszögű, a T egynél van a derékszög, ezért a két hegyesszög összege 90 fok. Kivonok 34-et: a harmadik szög 56 fok.',
        show: [cs('g', { mutat: ['opt'] }), lev('34° + OPT₁∠', '90°', '− 34°'), lev('OPT₁∠', '56°'), valasz('AOP∠ = <b>34°</b>,   OPT₁∠ = <b>56°</b>')] },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Egy egyenes út szélén áll egy O jelzőoszlop. Hány olyan pont van, amely O-tól 5 méterre, az úttól pedig 3 méterre van? És milyen messze esik ezeknek a pontoknak az útra eső vetülete az oszloptól? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'Egy egyenes út (e) szélén áll az O jelzőoszlop. Hány olyan pont van, amely O-tól 5 m-re, az úttól 3 m-re van?\nMilyen messze van ezeknek a pontoknak az útra eső vetülete az O oszloptól?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Két feltétel, két ponthalmaz. Az O-tól 5 méterre: egy 5 méter sugarú kör. Az úttól 3 méterre: két párhuzamos egyenes, az út két oldalán.',
        show: [GR('p', OSZLOP, 'az út, az oszlop, a kör és a két párhuzamos egyenes', 560), cs('p', { mutat: ['kor', 'par'] }), sor('blue', '1', 'O-tól 5 m: kör (r = 5)      e-től 3 m: két párhuzamos egyenes')] },
      { say: 'A megoldás a kettő metszete. A kör mindkét egyenest két pontban metszi, ez összesen 4 pont.', show: [cs('p', { mutat: ['P'] }), sor('purple', '2', 'metszet: 2 + 2 = <b>4</b> pont')] },
      { say: 'A vetület: a pontból merőlegest bocsátunk az útra. Derékszögű háromszög jön, az átfogó 5, az egyik befogó 3, a másik, az x a keresett távolság. Pitagorasz-tétel: x négyzet plusz 3 négyzet egyenlő 5 négyzet.',
        show: [cs('p', { mutat: ['vet'] }), lev('x² + 3²', '5²', '− 9')] },
      { say: 'Kivonok 9-et: x négyzet egyenlő 16. Gyököt vonok: x egyenlő 4 méter.', show: [lev('x²', '16', '√'), lev('x', '4')] },
      { say: 'Négy ilyen pont van, és mindegyik vetülete 4 méterre van az oszloptól. Ha csak két pontot találtál, lemaradt az út másik oldala!',
        show: [valasz('<b>4</b> pont; a vetületük <b>4 m</b>-re van az oszloptól'), jegyzet('Csak 2 pont jött ki? Az út másik oldalán is van párhuzamos!')] },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a társszögeket egyenlőnek veszed. A társszögek összege 180 fok, a váltószögek és az egyállású szögek egyenlők.', show: sor('red', '1', 'társszög: összeg 180°;   váltó- és egyállású szög: egyenlő') },
      { say: 'A második: a két egyenes hajlásszögének a tompaszöget adod meg. A hajlásszög legfeljebb 90 fok.', show: sor('red', '2', 'hajlásszög ≤ 90°: 132° helyett 48°') },
      { say: 'A harmadik: az egyenestől adott távolságra csak egy párhuzamost rajzolsz. Kettő van.', show: sor('red', '3', 'egyenestől d-re: <b>két</b> párhuzamos egyenes') },
      { say: 'A negyedik: összekevered a szögfelezőt és a felezőmerőlegest. Két ponttól egyenlő távolság: felezőmerőleges. Két szártól egyenlő távolság: szögfelező.', show: sor('red', '4', 'két <b>ponttól</b> egyenlő messze: felezőmerőleges;   két <b>szártól</b>: szögfelező') },
      { say: 'Az ötödik: az órás feladatnál a kismutatót egész órára teszed. Percenként fél fokot ő is fordul!', show: sor('red', '5', 'a kismutató is mozog: 0,5° / perc') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Mellékszögek összege 180 fok, a csúcsszögek egyenlők.', show: sor('blue', '1', 'mellékszögek: α + β = 180°;   csúcsszögek: egyenlők') },
      { say: 'Párhuzamosokat metsző szelőnél az egyállású és a váltószögek egyenlők, a társszögek összege 180. És megfordítva: ezek a párhuzamosság feltételei.', show: sor('purple', '2', 'F: egyállású = ;   Z: váltó = ;   C: társ, összeg 180°') },
      { say: 'Pont és egyenes távolsága a merőleges szakasz hossza.', show: sor('green', '3', 'd(P, e) = PT, PT ⊥ e – a legrövidebb') },
      { say: 'A négy nevezetes ponthalmaz: ponttól adott távolságra kör, egyenestől adott távolságra két párhuzamos egyenes, két ponttól egyenlő távolságra a felezőmerőleges, egy szög két szárától egyenlő távolságra a szögfelező.',
        show: sor('amber', '4', 'kör · párhuzamos egyenespár · felezőmerőleges · szögfelező') },
      { say: 'Ha több feltétel van, a ponthalmazok metszete a megoldás. A következő videóban feladatokon gyakorlunk. Ügyes voltál, szia!', show: eredmeny('Több feltétel ⟶ a ponthalmazok metszete! 💪') },
    ] },
  ],
};
