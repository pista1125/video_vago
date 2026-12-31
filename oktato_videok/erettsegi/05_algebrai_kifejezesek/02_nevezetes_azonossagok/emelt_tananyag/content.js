// Érettségi · 5. Algebrai kifejezések · 5.2 Nevezetes azonosságok, szorzattá alakítás · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/05-algebrai-kifejezesek/02-nevezetes-azonossagok (theory.tsx, emelt rész)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladat (2020. okt. e1. c)) a párjában van: ../emelt_feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 12.
const { sor, kiemelt, jegyzet, eredmeny, valasz, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
// levezetés rögzített szélességű hasábokkal, hogy a hosszú soroknál is egymás alatt maradjanak a jelek (KI: üres bal oldal, kifejezés átalakítása; az első sor elé { jel: ' ' } kell)
const HAS = (w, html) => `<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${html}</span>`;
const LV = (b, j, muv, o) => lev(HAS(470, b), HAS(760, j), muv, o);
const KI = (j, muv, o) => lev('', HAS(800, j), muv, o);
const LN = (b, j, muv, o) => lev(HAS(280, b), HAS(700, j), muv, o);

module.exports = {
  id: 'erettsegi_5_2_emelt_nevezetes_azonossagok',
  course: 'Érettségi · Emelt szint · 5. Algebrai kifejezések',
  lesson: 'Nevezetes azonosságok emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a nevezetes azonosságok emelt szintű videója. A középszintű három képletre építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Lehet-e prímszám az n a negyediken plusz 4, ha n 1-nél nagyobb egész? Próbáld ki: 2-re 20, 3-ra 85, 4-re 260. Mind összetett. Véletlen?',
      show: [{ t: 'iras', text: 'n⁴ + 4 prím?', at: 0.15 }, { t: 'iras', text: '20,  85,  260, …', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Nem véletlen, és a videó közben megmutatom, miért.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: köbös azonosságok, oszthatóság azonossággal, teljes négyzetté alakítás, és csoportosítás.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Köbös azonosságok', szo: 'köbös' }, { html: 'Oszthatóság', szo: 'oszthatóság' },
        { html: 'Teljes négyzet', szo: 'teljes' }, { html: 'Csoportosítás', szo: 'csoportosítás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 5.2', title: 'Nevezetes azonosságok emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Középszinten kibontottál és szorzattá alakítottál. Emelt szinten az azonosság eszköz: bizonyításhoz, szélsőértékhez, oszthatósághoz.', show: kiemelt('purple', 'Az azonosság eszköz', 'Nem maga a feladat, hanem a <b>kulcs</b> a megoldáshoz.') },
      { say: 'Bizonyítás: igazold, hogy egy kifejezés mindig osztható valamivel, vagy hogy mindig pozitív.', show: sor('blue', '1', 'bizonyítás: „igazolja, hogy … osztható / … ≥ 0”') },
      { say: 'Szélsőérték: egy másodfokú kifejezés legnagyobb vagy legkisebb értéke. Ezt teljes négyzetté alakítással kapod meg.', show: sor('green', '2', 'szélsőérték: teljes négyzetté alakítás') },
      { say: 'És szorzattá alakítás nehezebb esetekben: köbök, négy tag, csoportosítás.', show: sor('amber', '3', `szorzattá alakítás: ${K('a', 3)} ± ${K('b', 3)}, csoportosítás`) },
    ] },
    // 3
    { kicker: 'Köbök', title: 'Összeg és különbség köbe', steps: [
      { say: 'A plusz b a köbön az a plusz b négyzete, még egyszer szorozva a plusz b-vel. A négyzetet kibontjuk.', show: [LV(K('(a + b)', 3), `${N('(a + b)')} · (a + b)`, 'a négyzet kibontása'), LV('', `(${N('a')} + 2ab + ${N('b')})(a + b)`, 'zárójelbontás')] },
      { say: 'Minden tagot megszorzunk a-val, aztán b-vel. Összevonva: a a köbön, plusz 3a négyzet b, plusz 3ab négyzet, plusz b a köbön.', show: [LV('', `${K('a', 3)} + 2${N('a')}b + a${N('b')} + ${N('a')}b + 2a${N('b')} + ${K('b', 3)}`, 'összevonás'), LV('', `<b>${K('a', 3)} + 3${N('a')}b + 3a${N('b')} + ${K('b', 3)}</b>`)] },
      { say: 'Az együtthatók 1, 3, 3, 1: ez a Pascal-háromszög harmadik sora. Az a kitevője 3-tól lefelé megy, a b-é 0-tól felfelé.', show: sor('purple', '•', 'együtthatók: 1, 3, 3, 1      a kitevője: 3, 2, 1, 0      b kitevője: 0, 1, 2, 3') },
      { say: 'A különbség köbénél az előjelek váltakoznak: plusz, mínusz, plusz, mínusz. Ott negatív, ahol b páratlan kitevőn van.', show: eredmeny(`${K('(a − b)', 3)} = ${K('a', 3)} − 3${N('a')}b + 3a${N('b')} − ${K('b', 3)}`) },
      { say: 'Példa: x mínusz 2 a köbön. x a köbön, mínusz 3-szor x négyzet-szer 2, plusz 3-szor x-szer 2 a négyzeten, mínusz 2 a köbön. Vagyis x a köbön, mínusz 6x négyzet, plusz 12x, mínusz 8.', show: [LV(K('(x − 2)', 3), `${K('x', 3)} − 3 · ${N('x')} · 2 + 3 · x · ${N('2')} − ${K('2', 3)}`, 'szorzás'), LV('', `${K('x', 3)} − 6${N('x')} + 12x − 8`)] },
      { say: 'Próba x egyenlő 3-mal: a régi alak 1 a köbön, 1. Az új alak 27 mínusz 54 plusz 36 mínusz 8, az is 1.', show: sor('green', '✓', 'Próba: x = 3 → régi alak: 1, új alak: 1 ✓') },
    ] },
    // 4
    { kicker: 'Köbök', title: 'Két köb összege és különbsége', steps: [
      { say: 'Két négyzet összege nem bontható szorzattá. Két köb összege viszont igen, és a különbsége is!', show: kiemelt('purple', 'Köböknél mindkettő megy', `${N('a')} + ${N('b')}: nem bontható      ${K('a', 3)} + ${K('b', 3)} és ${K('a', 3)} − ${K('b', 3)}: igen!`) },
      { say: 'a a köbön mínusz b a köbön egyenlő a mínusz b, szorozva a négyzet plusz ab plusz b négyzettel.', show: sor('blue', '1', `${K('a', 3)} − ${K('b', 3)} = (a − b)(${N('a')} + ab + ${N('b')})`) },
      { say: 'Az összegnél: a plusz b, szorozva a négyzet mínusz ab plusz b négyzettel.', show: sor('blue', '2', `${K('a', 3)} + ${K('b', 3)} = (a + b)(${N('a')} − ab + ${N('b')})`) },
      { say: 'Az előjelek: az első zárójelben ugyanaz, mint a feladatban, a másodikban ellentétes, a végén mindig plusz. És a középső tag ab, nem 2ab!', show: jegyzet('Első zárójel: azonos előjel · második: ellentétes · a végén: mindig plusz · középen ab, nem 2ab!') },
      { say: 'Példa: x a köbön mínusz 8. A 8 az 2 a köbön. Tehát x mínusz 2, szorozva x négyzet plusz 2x plusz 4-gyel.', show: [LV(`${K('x', 3)} − 8`, `${K('x', 3)} − ${K('2', 3)}`, 'két köb különbsége'), LV('', `(x − 2)(${N('x')} + 2x + 4)`)] },
      { say: 'És 8x a köbön plusz 27: 2x a köbön plusz 3 a köbön. Vagyis 2x plusz 3, szorozva 4x négyzet mínusz 6x plusz 9-cel. Próba x egyenlő 1-gyel: a régi alak 35, az új alak 5-ször 7, az is 35.',
        show: [LV(`8${K('x', 3)} + 27`, `${K('(2x)', 3)} + ${K('3', 3)}`, 'két köb összege', { uj: true }), LV('', `(2x + 3)(4${N('x')} − 6x + 9)`), sor('green', '✓', 'Próba: x = 1 → régi alak: 35, új alak: 35 ✓')] },
    ] },
    // 5
    { kicker: 'Oszthatóság', title: 'aⁿ − bⁿ és az oszthatóság', steps: [
      { say: 'Az a négyzet mínusz b négyzet és az a köb mínusz b köb ugyanannak a szabálynak két esete. Bármely pozitív egész n-re az a az n-ediken mínusz b az n-ediken felbontható így.',
        show: telj(sor('blue', '1', `${K('a', 'n')} − ${K('b', 'n')} = (a − b)(${K('a', 'n−1')} + ${K('a', 'n−2')}b + … + a${K('b', 'n−2')} + ${K('b', 'n−1')})`)) },
      { say: 'A lényeg: ha a és b egész, akkor a az n-ediken mínusz b az n-ediken mindig osztható a mínusz b-vel.', show: telj(eredmeny(`${K('a', 'n')} − ${K('b', 'n')} mindig osztható (a − b)-vel`)) },
      { say: 'Igazoljuk, hogy 7 az n-ediken mínusz 1 mindig osztható 6-tal! Az 1 az 1 az n-ediken is.', show: telj(sor('purple', '2', `${K(7, 'n')} − 1 = ${K(7, 'n')} − ${K(1, 'n')}`)) },
      { say: 'Tehát osztható 7 mínusz 1-gyel, vagyis 6-tal. Kész a bizonyítás, egyetlen sorban!', show: telj(sor('green', '3', `osztható 7 − 1 = 6-tal      (n = 2: 48 = 6 · 8 ✓)`)) },
      { say: 'Ha a kitevő összetett, átírhatod. Például 7 a huszadikon az 49 a tizediken, ezért 7 a huszadikon mínusz 1 osztható 48-cal is.', show: telj(jegyzet(`Trükk: ${K(7, 20)} − 1 = ${K(49, 10)} − 1   ⟶   osztható 48-cal is!`)) },
    ] },
    // 6
    { kicker: 'Teljes négyzet', title: 'Teljes négyzetté alakítás', steps: [
      { say: 'Mennyi az x négyzet mínusz 6x plusz 11 legkisebb értéke? Ehhez teljes négyzetté alakítunk.', show: sor('blue', '❓', `${N('x')} − 6x + 11:   legkisebb értéke?`) },
      { say: 'Az x-es tag együtthatójának a fele 3. Az x mínusz 3 a négyzeten az x négyzet mínusz 6x plusz 9. A 9-et hozzáadjuk, de rögtön le is vonjuk.', show: lev(`${N('x')} − 6x + 11`, `${N('(x − 3)')} − 9 + 11`, 'összevonás') },
      { say: 'Így x mínusz 3 a négyzeten plusz 2.', show: lev('', `${N('(x − 3)')} + 2`) },
      { say: 'Egy négyzet sosem negatív, és 0 akkor, ha x egyenlő 3. Ezért a kifejezés legalább 2, és a legkisebb értéke 2, x egyenlő 3-nál.', show: sor('green', '•', `${N('(x − 3)')} ≥ 0   ⟶   ${N('(x − 3)')} + 2 ≥ 2,   egyenlőség x = 3-nál`) },
      { say: 'Ha x négyzet előtt szám áll, először azt emeld ki! 2x négyzet mínusz 12x plusz 25 egyenlő 2-szer x négyzet mínusz 6x, plusz 25. A zárójelben most is x mínusz 3 a négyzeten mínusz 9 lesz.', show: [lev(`2${N('x')} − 12x + 25`, `2(${N('x')} − 6x) + 25`, 'teljes négyzet'), lev('', `2[${N('(x − 3)')} − 9] + 25`, 'beszorzás 2-vel')] },
      { say: 'Vigyázz: a levont 9-et is meg kell szorozni 2-vel! Így 2-szer x mínusz 3 a négyzeten, mínusz 18 plusz 25, vagyis plusz 7. A legkisebb érték 7.', show: [lev('', `2${N('(x − 3)')} − 18 + 25`, 'összevonás'), lev('', `2${N('(x − 3)')} + 7`), jegyzet('A kiemelt számmal a levont tagot is szorozd meg!')] },
    ] },
    // 7
    { kicker: 'Csoportosítás', title: 'Csoportosítás', steps: [
      { say: 'Négy tag, és nincs közös tényező: x a köbön mínusz 2x négyzet mínusz 9x plusz 18. Ilyenkor csoportosítunk.', show: KI(`${K('x', 3)} − 2${N('x')} − 9x + 18`, 'csoportosítás', { jel: ' ' }) },
      { say: 'Az első kettőből kiemelem az x négyzetet, a második kettőből a mínusz 9-et. Mindkét zárójelben x mínusz 2 maradt!', show: KI(`${N('x')}(x − 2) − 9(x − 2)`, '(x − 2) kiemelése') },
      { say: 'Most a közös x mínusz 2 zárójelet emelem ki. A maradék x négyzet mínusz 9 pedig két négyzet különbsége: x mínusz 3, szorozva x plusz 3-mal.', show: [KI(`(x − 2)(${N('x')} − 9)`, 'két négyzet különbsége'), KI('<b>(x − 2)(x − 3)(x + 3)</b>')] },
      { say: 'Próba x egyenlő 4-gyel: a régi alak 64 mínusz 32 mínusz 36 plusz 18, az 14. Az új alak 2-szer 1-szer 7, az is 14.', show: sor('green', '✓', 'Próba: x = 4 → régi alak: 14, új alak: 14 ✓') },
      { say: 'Másik minta: három tag teljes négyzetet ad, a negyedik egy négyzet mínusszal. Így két négyzet különbsége lesz belőle, az pedig szorzat.', show: [KI(`${N('a')} + 2ab + ${N('b')} − ${N('c')}`, 'teljes négyzet', { jel: ' ' }), KI(`${N('(a + b)')} − ${N('c')}`, 'két négyzet különbsége'), KI('<b>(a + b − c)(a + b + c)</b>')] },
      { say: 'A csoportosításnál a cél mindig ugyanaz: a kiemelés után ugyanaz a zárójel jelenjen meg.', show: jegyzet('Cél: a kiemelés után ugyanaz a zárójel jelenjen meg!') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: n⁴ + 4', steps: [
      { say: 'És itt a videó eleji kérdés! Lehet-e prím az n a negyediken plusz 4, ha n 1-nél nagyobb? Az ötlet: egészítsük ki teljes négyzetté!', show: sor('blue', '❓', `${K('n', 4)} + 4:      20,   85,   260,   629, …`) },
      { say: 'Az n a negyediken és a 4 mellől hiányzik a kétszeres szorzat, a 4n négyzet. Hozzáadom, és le is vonom.', show: LN(`${K('n', 4)} + 4`, `${K('n', 4)} + 4${N('n')} + 4 − 4${N('n')}`, 'teljes négyzet') },
      { say: 'Az első három tag teljes négyzet, a negyedik egy négyzet mínusszal: 2n a négyzeten.', show: LN('', `${N(`(${N('n')} + 2)`)} − ${N('(2n)')}`, 'két négyzet különbsége') },
      { say: 'Két négyzet különbsége! Ez két tényező szorzata.', show: LN('', `(${N('n')} + 2n + 2)(${N('n')} − 2n + 2)`) },
      { say: 'A kisebbik tényező n mínusz 1 a négyzeten plusz 1. Ha n nagyobb, mint 1, ez legalább 2. Tehát mindkét tényező nagyobb 1-nél, a szám nem lehet prím.',
        show: telj(valasz(`${N('n')} − 2n + 2 = ${N('(n − 1)')} + 1 ≥ 2   ⟶   ${K('n', 4)} + 4 <b>sosem prím</b>`)) },
      { say: 'Ellenőrzés n egyenlő 3-mal: 9 plusz 6 plusz 2 az 17, 9 mínusz 6 plusz 2 az 5. 17-szer 5 az 85. Stimmel!', show: telj(sor('green', '✓', 'Próba: n = 3 → régi alak: 85, új alak: 17 · 5 = 85 ✓')) },
    ] },
    // 9
    { kicker: 'Összeg és szorzat', title: 'a + b, ab és a² + b²', steps: [
      { say: 'Gyakori emelt fogás: nem ismered a-t és b-t, csak az összegüket és a szorzatukat. Legyen a plusz b egyenlő 5, ab egyenlő 3.', show: sor('blue', '❓', 'a + b = 5,      ab = 3      ⟶      ' + `${N('a')} + ${N('b')} = ?`) },
      { say: 'Az összeg négyzetéből indulunk: a plusz b a négyzeten az a négyzet plusz 2ab plusz b négyzet. Mindkét oldalból kivonunk 2ab-t: a négyzet plusz b négyzet egyenlő a plusz b a négyzeten mínusz 2ab.', show: [lev(N('(a + b)'), `${N('a')} + 2ab + ${N('b')}`, '− 2ab'), lev(`${N('(a + b)')} − 2ab`, `${N('a')} + ${N('b')}`, 'behelyettesítés')] },
      { say: 'Behelyettesítve: 25 mínusz 6, az 19.', show: [lev(`${N('5')} − 2 · 3`, `${N('a')} + ${N('b')}`), lev('19', `${N('a')} + ${N('b')}`)] },
    ] },
    // 10
    { kicker: 'Összeg és szorzat', title: 'Ugyanígy: (a − b)² és a³ + b³', steps: [
      { say: 'Maradunk ennél a két számnál: a plusz b egyenlő 5, ab egyenlő 3. Mennyi a különbség négyzete, és mennyi a köbök összege?', show: sor('blue', '❓', `a + b = 5,      ab = 3      ⟶      ${N('(a − b)')} = ?      ${K('a', 3)} + ${K('b', 3)} = ?`) },
      { say: 'A különbség négyzete: a plusz b a négyzeten mínusz 4ab. Behelyettesítve 25 mínusz 12, az 13.', show: [LV(N('(a − b)'), `${N('(a + b)')} − 4ab`, 'behelyettesítés'), LV('', `${N('5')} − 4 · 3`), LV('', '<b>13</b>')] },
      { say: 'És a köbök összege a köbös azonosság átírt alakjából: a plusz b a köbön mínusz 3ab-szer a plusz b. 125 mínusz 45, az 80.', show: [LV(`${K('a', 3)} + ${K('b', 3)}`, `${K('(a + b)', 3)} − 3ab(a + b)`, 'behelyettesítés', { uj: true }), LV('', `${K('5', 3)} − 3 · 3 · 5`), LV('', '<b>80</b>')] },
      { say: 'Az a-t és a b-t ki sem kellett számolni!', show: jegyzet('a és b kiszámítása nélkül!') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Alakítsd szorzattá: x a köbön plusz 27. Keresd meg az x négyzet plusz 4x plusz 9 legkisebb értékét. És igazold, hogy 5 az n-ediken mínusz 1 mindig osztható 4-gyel! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  Alakítsd szorzattá: ${K('x', 3)} + 27.\nb)  Mennyi az ${N('x')} + 4x + 9 legkisebb értéke?\nc)  Igazold, hogy ${K(5, 'n')} − 1 minden pozitív egész n-re osztható 4-gyel!` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a 27 az 3 a köbön. Két köb összege: x plusz 3, szorozva x négyzet mínusz 3x plusz 9-cel.', show: [LV(`<b>a)</b>   ${K('x', 3)} + 27`, `${K('x', 3)} + ${K('3', 3)}`, 'két köb összege'), LV('', `<b>(x + 3)(${N('x')} − 3x + 9)</b>`)] },
      { say: 'A b) részben a 4 fele 2: x plusz 2 a négyzeten mínusz 4 plusz 9, vagyis plusz 5. A négyzet legalább nulla, tehát a legkisebb érték 5, x egyenlő mínusz 2-nél.', show: [LV(`<b>b)</b>   ${N('x')} + 4x + 9`, `${N('(x + 2)')} − 4 + 9`, 'összevonás', { uj: true }), LV('', `${N('(x + 2)')} + 5`), sor('green', '•', `${N('(x + 2)')} + 5 ≥ 5   ⟶   a legkisebb érték <b>5</b>   (x = −2)`)] },
      { say: 'A c) részben: 5 az n-ediken mínusz 1 az n-ediken osztható 5 mínusz 1-gyel, vagyis 4-gyel.', show: sor('purple', 'c', `${K(5, 'n')} − 1 = ${K(5, 'n')} − ${K(1, 'n')}   osztható 5 − 1 = 4-gyel`) },
    ] },
    // 12
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A köbös azonosságoknál az együtthatók 1, 3, 3, 1.', show: sor('blue', '1', `${K('(a ± b)', 3)} = ${K('a', 3)} ± 3${N('a')}b + 3a${N('b')} ± ${K('b', 3)}`) },
      { say: 'Két köb összege és különbsége is szorzattá bontható, a második zárójel középső tagja ab.', show: sor('purple', '2', `${K('a', 3)} ± ${K('b', 3)} = (a ± b)(${N('a')} ∓ ab + ${N('b')})`) },
      { say: 'a az n-ediken mínusz b az n-ediken mindig osztható a mínusz b-vel.', show: sor('green', '3', `${K('a', 'n')} − ${K('b', 'n')} osztható (a − b)-vel`) },
      { say: 'Szélsőértéknél teljes négyzetté alakíts, négy tagnál csoportosíts.', show: sor('amber', '4', `szélsőérték: ${N('(x − u)')} + v      négy tag: csoportosítás`) },
      { say: 'A következő videóban emelt szintű feladatokon gyakorolunk, köztük egy igazi érettségi feladattal. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
