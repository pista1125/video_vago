// Érettségi · Emelt szint · 9. Sorozatok · 9.1 A sorozat fogalma, megadási módjai · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/09-sorozatok/01-sorozat-fogalma (theory.tsx, emelt részek)
// Érettségi feladat nincs benne: a hivatalos emelt feladatok (2022. okt. 4. c), 2024. máj. 5. b), 2025. máj. 3. a), 2026. okt. 7. b))
// az emelt feladatmegoldóba kerültek. A középszintű tananyag és feladatmegoldó példáit nem ismétli.
// Teljes indukció: visszautalás az 1.4 emelt tananyagra. Határérték: a 9.5 videó.
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak91.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const S = require('../abrak91');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const b = (i) => `b<sub>${i}</sub>`;
const T = (i) => `T<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });

// ---- ábrák ----
const OT = { from: 0, to: 9, lo: -0.5, hi: 3.6, lepesY: 1, racs: true, xnev: 'n', ynev: 'aₙ', szin: 'lila' };
const TORT1 = S.pontsor({ ...OT, f: (n) => (3 * n - 2) / (n + 2), n2: 8 });
const TORT2 = S.pontsor({ ...OT, f: (n) => (3 * n - 2) / (n + 2), n2: 8,
  hsav: { k: 'sav', y1: 1 / 3, y2: 3 }, korlat: [{ k: 'K', y: 3, cimke: 'K = 3' }, { k: 'k', y: 1 / 3, cimke: 'k = 1/3', szin: 'zold', lent: true }] });
const REK = S.pontsor({ from: 0, to: 8, lo: -0.5, hi: 5, racs: true, xnev: 'n', ynev: 'aₙ', f: (n) => 4 - 3 * Math.pow(0.5, n - 1), n2: 7, szin: 'kek',
  korlat: [{ k: 'L', y: 4, cimke: 'fixpont: 4' }] });
const MAX = S.pontsor({ from: 0, to: 10, lo: -0.2, hi: 2, lepesY: 0.5, racs: false, xnev: 'n', ynev: 'aₙ', f: (n) => n * Math.pow(0.8, n), n2: 9, szin: 'lila',
  pontok: [{ k: 'm4', x: 4, y: 4 * 0.8 ** 4, szin: 'piros' }, { k: 'm5', x: 5, y: 5 * 0.8 ** 5, szin: 'piros' }] });

module.exports = {
  id: 'erettsegi_9_1_emelt_sorozat_fogalma',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'A sorozat fogalma – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. A középszintű videóban megismerted a sorozatokat. Most emelt szinten bizonyítani is fogunk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő: a Hanoi tornyai. Egy rúdon 10 korong van, alul a legnagyobb. Egyszerre egy korongot tehetsz át egy másik rúdra, és nagyobb korong nem kerülhet kisebbre. Hány lépésben tudod átpakolni az egész tornyot? Egy korongnál 1 lépés kell, kettőnél 3, háromnál 7.',
      show: [{ t: 'emoji', e: '🗼', at: 0.1 }, { t: 'iras', text: '1 korong: 1 lépés, 2: 3, 3: 7', at: 0.55 }, { t: 'iras', text: '10 korong: ?', at: 0.85 }] },
    { say: 'A választ a videóban megkapod, egy képlettel.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a monotonitás és a korlátosság bizonyítása, rekurzív sorozatok és a zárt alak, és végül a legnagyobb tag.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Monotonitás bizonyítása', szo: 'monotonitás' },
        { html: 'Korlátosság', szo: 'korlátosság' },
        { html: 'Rekurzió és zárt alak', szo: 'zárt alak' },
        { html: 'Legnagyobb tag', szo: 'legnagyobb' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.1', title: 'A sorozat fogalma – emelt szint', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten már nem elég megsejteni, hogy egy sorozat nő: be kell bizonyítani, minden n-re.', show: kiemelt('purple', 'Emelt szinten: bizonyítás', '„Igazolja, hogy a sorozat szigorúan monoton csökkenő és korlátos!”') },
      { say: 'A leggyakoribb feladat: monotonitás és korlátosság bizonyítása egy tört alakú sorozatnál. Ez 3-5 pont, gyakran egy hosszabb feladat része.', show: sor('blue', '1', 'monotonitás és korlátosság igazolása – 3–5 pont') },
      { say: 'Jönnek rekurzív sorozatok is: tagok, zárt alak, néha szöveges modellben, például egy négyszög szögeinél.', show: sor('purple', '2', 'rekurzív sorozat: tagok, zárt alak, modell') },
      { say: 'És gyakran ez vezet a határértékhez, amiről a 9.5-ös videó szól.', show: sor('green', '3', 'monoton + korlátos ⟶ határérték (9.5)') },
      { say: 'A legfontosabb: a bizonyítás minden n-re szól. Három tag kiszámolása nem bizonyítás!', show: jegyzet('Néhány tag kiszámolása <b>nem bizonyítás</b>!') },
    ] },
    // 3
    { kicker: 'Monotonitás', title: 'Különbségpróba', steps: [
      { say: 'Az első eszköz a különbség. Kiszámoljuk az a n plusz egy mínusz a n különbséget, és megnézzük az előjelét. Ha mindig pozitív, a sorozat szigorúan nő; ha mindig negatív, szigorúan csökken.',
        show: kiemelt('blue', 'Különbségpróba', `${a('n+1')} − ${a('n')} &gt; 0 minden n-re ⟶ szigorúan növekvő;      &lt; 0 ⟶ szigorúan csökkenő`) },
      { say: 'Vizsgáljuk a 3n mínusz 2 per n plusz 2 sorozatot! Az első tagok: egy harmad, 1, 1,4. Nőnek, de ez még nem bizonyítás.',
        show: [GR('t', TORT1, 'a sorozat pontjai, felfelé haladnak'), cs('t', { mutat: [S.mind('p', 1, 8)] }), sor('blue', '1', `${a('n')} = ${tort('3n − 2', 'n + 2')}:   ${tort(1, 3)},   1,   1,4, …`)] },
    ] },
    // 4
    { kicker: 'Monotonitás', title: 'Különbségpróba – a számolás', steps: [
      { say: 'Az a n plusz egyben n helyére n plusz 1-et írunk: 3n plusz 1 per n plusz 3. Ebből vonjuk ki az a n-et, közös nevezőre hozva.',
        show: lev(`${a('n+1')} − ${a('n')}`, `${tort('3n + 1', 'n + 3')} − ${tort('3n − 2', 'n + 2')}`, 'közös nevező', { tone: 'purple' }) },
      { say: 'A közös nevező n plusz 2-ször n plusz 3. A számláló: 3n négyzet plusz 7n plusz 2, mínusz 3n négyzet plusz 7n mínusz 6. Minden kiesik, marad 8.', show: [
        lev('', tort('(3n + 1)(n + 2) − (3n − 2)(n + 3)', '(n + 2)(n + 3)'), null, { tone: 'purple' }),
        lev('', tort(`3${N('n')} + 7n + 2 − (3${N('n')} + 7n − 6)`, '(n + 2)(n + 3)'), 'összevonás', { tone: 'purple' }),
        lev('', tort(8, '(n + 2)(n + 3)'), null, { tone: 'purple' })] },
      { say: 'A számláló pozitív, a nevező is pozitív, mert n pozitív. A különbség minden n-re pozitív: a sorozat szigorúan monoton növekvő.', show: eredmeny(`${tort(8, '(n + 2)(n + 3)')} &gt; 0   minden n-re   ⟶   szigorúan növekvő`) },
    ] },
    // 5
    { kicker: 'Monotonitás', title: 'Hányadospróba', steps: [
      { say: 'A második eszköz a hányados. De csak akkor használhatod, ha minden tag pozitív! Ilyenkor, ha a hányados nagyobb 1-nél, a sorozat nő; ha kisebb, csökken.',
        show: kiemelt('amber', 'Hányadospróba – csak ha minden tag pozitív!', `${tort(a('n+1'), a('n'))} &gt; 1 ⟶ szigorúan növekvő;      ${tort(a('n+1'), a('n'))} &lt; 1 ⟶ szigorúan csökkenő`) },
      { say: 'Hatványnál és faktoriálisnál kényelmes. Nézzük a 2 az n-ediken per n faktoriális sorozatot! Minden tagja pozitív.', show: sor('blue', '1', `${a('n')} = ${tort(K('2', 'n'), 'n!')} &gt; 0:   2,   2,   ${tort(4, 3)},   ${tort(2, 3)}, …`) },
      { say: 'A hányados: 2 az n plusz egyediken per n plusz 1 faktoriális, szorozva n faktoriális per 2 az n-ediken. Egyszerűsítés után 2 per n plusz 1 marad.', show: sor('purple', '2', `${tort(a('n+1'), a('n'))} = ${tort(K('2', 'n+1'), '(n + 1)!')} · ${tort('n!', K('2', 'n'))} = ${tort(2, 'n + 1')}`) },
      { say: 'n egyenlő 1-nél ez pont 1, tehát az első két tag egyenlő. Utána mindig kisebb 1-nél. A sorozat tehát monoton csökkenő, a második tagtól szigorúan.', show: eredmeny(`n = 1: ${tort(2, 2)} = 1;      n ≥ 2: ${tort(2, 'n + 1')} &lt; 1   ⟶   monoton csökkenő`) },
      { say: 'A csapda: negatív tagoknál megfordul. A mínusz 2 az n-ediken sorozatnál a hányados 2, mégis csökken: mínusz 2, mínusz 4, mínusz 8. Ha nem biztos az előjel, használd a különbséget!', show: jegyzet(`−${K('2', 'n')}: a hányados 2 &gt; 1, mégis <b>csökken</b> (−2, −4, −8). Negatív tagnál különbségpróba!`) },
    ] },
    // 6
    { kicker: 'Korlátosság', title: 'Korlátos sorozat', steps: [
      { say: 'A sorozat felülről korlátos, ha van olyan K szám, aminél egyik tag sem nagyobb. Alulról korlátos, ha van olyan k, aminél egyik tag sem kisebb.',
        show: kiemelt('blue', 'Korlátos sorozat', `van olyan k és K, hogy   k ≤ ${a('n')} ≤ K   minden n-re`) },
      { say: 'Ha mindkettő van, a sorozat korlátos. Ugyanez másképp: van olyan M, hogy minden tag abszolút értéke legfeljebb M.', show: sor('blue', '1', `korlátos   ⟺   van olyan M, hogy   |${a('n')}| ≤ M   minden n-re`) },
      { say: 'A korlát nem egyértelmű: ha 3 felső korlát, akkor a 4 és a 100 is az.', show: sor('purple', '2', 'ha K felső korlát, minden K-nál nagyobb szám is az') },
      { say: 'Egy hasznos tény: a növekvő sorozat alulról mindig korlátos, a legkisebb tagja az első. A csökkenő sorozat felülről korlátos, az első taggal.', show: sor('green', '3', `növekvő ⟶ alulról korlátos (${a(1)});      csökkenő ⟶ felülről korlátos (${a(1)})`) },
      { say: 'Így a monoton sorozatnál csak a másik korlátot kell megtalálni.', show: jegyzet('Monoton sorozatnál az egyik korlát ingyen van: az első tag!') },
    ] },
    // 7
    { kicker: 'Korlátosság', title: 'Tört szétbontása', steps: [
      { say: 'Térjünk vissza a 3n mínusz 2 per n plusz 2 sorozathoz! A trükk: a számlálóban kialakítjuk a nevező többszörösét. 3n mínusz 2 az 3-szor n plusz 2, mínusz 8.',
        show: [GR('k', TORT2, 'a sorozat pontjai egy sávban, 1 harmad és 3 között'), cs('k', { mutat: [S.mind('p', 1, 8)] }), sor('blue', '1', `${a('n')} = ${tort('3(n + 2) − 8', 'n + 2')} = 3 − ${tort(8, 'n + 2')}`)] },
      { say: 'Ebből minden leolvasható! A levont tört pozitív, tehát minden tag kisebb 3-nál. A 3 felső korlát.', show: [cs('k', { mutat: ['K+Kc'] }), sor('amber', '2', `${tort(8, 'n + 2')} &gt; 0   ⟶   ${a('n')} &lt; 3`)] },
      { say: 'Ahogy n nő, a nevező nő, a levont tört csökken, tehát a sorozat szigorúan nő. Ez a különbségpróba nélkül is megmutatja a monotonitást.', show: sor('purple', '3', `n nő ⟶ ${tort(8, 'n + 2')} csökken ⟶ ${a('n')} szigorúan nő`) },
      { say: 'Mivel nő, a legkisebb tag az első: egy harmad. Ez alsó korlát.', show: [cs('k', { mutat: ['k+kc', 'sav'] }), sor('green', '4', `növekvő ⟶ ${a('n')} ≥ ${a(1)} = ${tort(1, 3)}`)] },
      { say: 'Összefoglalva: a sorozat szigorúan növekvő és korlátos, egy harmad és 3 között.', show: eredmeny(`szigorúan növekvő és korlátos:   ${tort(1, 3)} ≤ ${a('n')} &lt; 3`) },
    ] },
    // 8
    { kicker: 'Korlátosság', title: 'Monoton és korlátos: két külön dolog', steps: [
      { say: 'Ne keverd össze a két fogalmat! A mínusz 1 az n-ediken sorozat korlátos, mínusz 1 és 1 között van, de nem monoton.', show: sor('blue', '1', `${K('(−1)', 'n')}:   korlátos (−1 ≤ ${a('n')} ≤ 1),   de <b>nem monoton</b>`) },
      { say: 'A 2n sorozat szigorúan nő, de felülről nem korlátos.', show: sor('purple', '2', `2n:   szigorúan növekvő,   de felülről <b>nem korlátos</b>`) },
      { say: 'A mínusz 1 az n-ediken per n: korlátos, mínusz 1 és egy ketted között, de az előjel váltakozik, ezért nem monoton.', show: sor('green', '3', `${tort(K('(−1)', 'n'), 'n')}:   korlátos (−1 ≤ ${a('n')} ≤ ${tort(1, 2)}),   nem monoton`) },
      { say: 'Egy fontos tétel viszont összeköti őket: ha egy sorozat monoton és korlátos, akkor van határértéke. Erről a 9.5-ös videóban lesz szó.', show: kiemelt('amber', 'Tétel (9.5)', 'monoton és korlátos   ⟹   konvergens (van határértéke)') },
    ] },
    // 9
    { kicker: 'Rekurzió', title: 'Rekurzív sorozat: a fixpont', steps: [
      { say: 'Most egy rekurzív sorozat: a egy egyenlő 1, és a n plusz egy egyenlő a n fele plusz 2. Az első tagok: 1, 2,5, 3,25, 3,625.',
        show: [GR('r', REK, 'a rekurzív sorozat pontjai, a 4-es vízszintes vonal alatt közelednek'), cs('r', { mutat: [S.mind('p', 1, 7)] }), sor('blue', '•', `${a(1)} = 1,   ${a('n+1')} = ${tort(a('n'), 2)} + 2:      1;   2,5;   3,25;   3,625; …`)] },
      { say: 'Úgy tűnik, a tagok nőnek, és egy szám felé közelednek. Melyik szám felé?', show: sor('purple', '?', 'sejtés: nő, és egy szám alatt marad – melyik?') },
      { say: 'Ha a tagok egy L szám közelébe érnek, akkor a következő tag is ott van. Tehát L egyenlő L fele plusz 2. Kivonok L felet, aztán szorzok 2-vel: L egyenlő 4. Ez a fixpont.', show: [cs('r', { mutat: ['L+Lc'] }), lev('L', `${tort('L', 2)} + 2`, `− ${tort('L', 2)}`, { tone: 'green' }), lev(tort('L', 2), '2', '· 2', { tone: 'green' }), lev('L', '4', null, { tone: 'green' })] },
      { say: 'A fixpont adja a sejtett korlátot: a n kisebb, mint 4. De ezt még be kell bizonyítani!', show: kiemelt('blue', 'Fixpont', `${a('n+1')} = f(${a('n')})   ⟶   L = f(L):   ez a sejtett korlát`) },
    ] },
    // 10
    { kicker: 'Rekurzió', title: 'Bizonyítás teljes indukcióval', steps: [
      { say: 'Rekurzív sorozatnál a korlátot teljes indukcióval bizonyítjuk. Az 1.4-es emelt videóban láttad: ez a dominóelv.', show: { t: 'domino', id: 'd', h: 240, labels: ['a₁', 'a₂', 'a₃', '…', 'aₖ', 'aₖ₊₁', '…'] } },
      { say: 'Kezdőlépés: a egy egyenlő 1, ez kisebb 4-nél.', show: [{ t: 'do', id: 'd', szin: [0], tone: 'green' }, sor('green', '1', `n = 1:   ${a(1)} = 1 &lt; 4 ✓`)] },
      { say: 'Feltevés: valamilyen k-ra a k kisebb, mint 4. Akkor a k plusz egy egyenlő a k fele plusz 2, ami kisebb, mint 4 fele plusz 2, vagyis 4.',
        show: [{ t: 'do', id: 'd', szin: [4, 5], tone: 'purple' }, sor('purple', '2', `ha ${a('k')} &lt; 4,   akkor   ${a('k+1')} = ${tort(a('k'), 2)} + 2 &lt; ${tort(4, 2)} + 2 = 4 ✓`)] },
      { say: 'Tehát minden tag kisebb 4-nél.', show: [{ t: 'do', id: 'd', dol: true }, eredmeny(`${a('n')} &lt; 4   minden n-re`)] },
      { say: 'És ebből a monotonitás egy sorban jön: a n plusz egy mínusz a n egyenlő 2 mínusz a n fele, vagyis 4 mínusz a n per 2. Ez pozitív, mert a n kisebb 4-nél. A sorozat szigorúan nő.',
        show: sor('green', '3', `${a('n+1')} − ${a('n')} = 2 − ${tort(a('n'), 2)} = ${tort(`4 − ${a('n')}`, 2)} &gt; 0   ⟶   szigorúan növekvő`) },
    ] },
    // 11
    { kicker: 'Rekurzió', title: 'A zárt alak: segédsorozattal', steps: [
      { say: 'Az a n plusz egy egyenlő p-szer a n plusz q rekurziónak zárt alakja is van. Az ötlet: toljuk el a sorozatot a fixponttal!', show: kiemelt('purple', 'Lineáris rekurzió', `${a('n+1')} = p · ${a('n')} + q   (p ≠ 1):      fixpont c, segédsorozat ${b('n')} = ${a('n')} − c`) },
      { say: 'Itt a fixpont 4. Legyen b n egyenlő a n mínusz 4. Akkor b n plusz egy egyenlő a n plusz egy mínusz 4. Beírom a rekurziót: a n fele plusz 2, mínusz 4.',
        show: [lev(b('n+1'), `${a('n+1')} − 4`), lev('', `${tort(a('n'), 2)} + 2 − 4`, 'közös nevező')] },
      { say: 'Ez a n mínusz 4, per 2. A számlálóban éppen b n áll, tehát b n plusz egy a b n fele!', show: lev('', `${tort(`${a('n')} − 4`, 2)} = ${tort(b('n'), 2)}`) },
      { say: 'A b sorozat tehát mértani sorozat: az első tagja 1 mínusz 4, az mínusz 3, a hányadosa egy ketted. Az n-edik tagja: mínusz 3-szor egy ketted az n mínusz egyediken.', show: sor('purple', '•', `${b(1)} = 1 − 4 = −3,   hányados ${tort(1, 2)}:      ${b('n')} = −3 · ${K(`(${tort(1, 2)})`, 'n−1')}`) },
      { say: 'Visszaírva: a n egyenlő 4 mínusz 3-szor egy ketted az n mínusz egyediken.', show: eredmeny(`${a('n')} = 4 − 3 · ${K(`(${tort(1, 2)})`, 'n−1')}`) },
      { say: 'Ellenőrzés: n egyenlő 1-nél 4 mínusz 3, az 1. n egyenlő 2-nél 4 mínusz 1,5, az 2,5. Stimmel. A mértani sorozatról a 9.3-as videóban tanulsz részletesen.', show: ELL(`${a(1)} = 4 − 3 = 1 ✓,      ${a(2)} = 4 − 1,5 = 2,5 ✓,      ${a(3)} = 4 − 0,75 = 3,25 ✓`) },
    ] },
    // 12
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: Hanoi tornyai', steps: [
      { say: 'És itt a videó eleji kérdés! Hány lépés kell 10 korong átpakolásához? Legyen T n az n korong átpakolásához szükséges lépések száma.', show: sor('blue', '❓', `${T(1)} = 1,   ${T(2)} = 3,   ${T(3)} = 7,   …,   ${T(10)} = ?`) },
      { say: 'Hogyan pakolsz át n plusz 1 korongot? Előbb a felső n-et átteszed a harmadik rúdra: ez T n lépés. Aztán a legnagyobbat a célrúdra: 1 lépés. Végül az n korongot rá: megint T n.',
        show: sor('purple', '•', `${T('n+1')} = ${T('n')} + 1 + ${T('n')} = 2${T('n')} + 1`) },
      { say: 'Ez lineáris rekurzió! A fixpont: c egyenlő 2c plusz 1. Kivonok c-t és 1-et: c egyenlő mínusz 1.', show: [lev('c', '2c + 1', '− c − 1', { tone: 'purple' }), lev('−1', 'c', null, { tone: 'purple' })] },
      { say: 'A segédsorozat T n plusz 1, ez mértani, hányadosa 2, első tagja 2. Tehát T n plusz 1 egyenlő 2-szer 2 az n mínusz egyediken, vagyis 2 az n-ediken. Kivonok 1-et.', show: [lev(`${T('n')} + 1`, `2 · ${K('2', 'n−1')}`, null, { tone: 'purple', uj: true }), lev(`${T('n')} + 1`, K('2', 'n'), '− 1', { tone: 'purple' }), lev(T('n'), `${K('2', 'n')} − 1`, null, { tone: 'purple' })] },
      { say: 'Tehát T n egyenlő 2 az n-ediken mínusz 1. 10 korongnál 1024 mínusz 1, az 1023 lépés.', show: valasz(`${T(10)} = ${K('2', 10)} − 1 = 1024 − 1 = <b>1023</b> lépés`) },
      { say: 'Ellenőrzés: 2 mínusz 1, az 1; 4 mínusz 1, az 3; 8 mínusz 1, az 7. Stimmel a kis esetekkel.', show: ELL(`${T(1)} = 1,   ${T(2)} = 3,   ${T(3)} = 7 ✓`) },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Add meg az a egy egyenlő 1, a n plusz egy egyenlő 3a n plusz 2 sorozat zárt alakját! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `${a(1)} = 1,      ${a('n+1')} = 3${a('n')} + 2.\nAdd meg a sorozat zárt (explicit) alakját!` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'A fixpont: c egyenlő 3c plusz 2. Kivonok 3c-t: mínusz 2c egyenlő 2. Osztok mínusz 2-vel: c egyenlő mínusz 1.', show: [lev('c', '3c + 2', '− 3c'), lev('−2c', '2', ': (−2)'), lev('c', '−1')] },
      { say: 'A segédsorozat: b n egyenlő a n plusz 1. Az első tagja 2, a hányadosa 3. Tehát b n egyenlő 2-szer 3 az n mínusz egyediken.', show: sor('purple', '•', `${b('n')} = ${a('n')} + 1:   ${b(1)} = 2,   ${b('n+1')} = 3${b('n')}   ⟶   ${b('n')} = 2 · ${K('3', 'n−1')}`) },
      { say: 'Visszaírva: a n plusz 1 egyenlő 2-szer 3 az n mínusz egyediken. Kivonok 1-et, és megvan a zárt alak.', show: [lev(`${a('n')} + 1`, `2 · ${K('3', 'n−1')}`, '− 1'), valasz(`${a('n')} = 2 · ${K('3', 'n−1')} − 1`)] },
      { say: 'Ellenőrzés: az első tagok a rekurzióból 1, 5, 17. A képletből 2 mínusz 1, 6 mínusz 1, 18 mínusz 1. Stimmel!', show: ELL(`1, 5, 17 ⟷ 2 − 1, 6 − 1, 18 − 1 ✓`) },
    ] },
    // 14
    { kicker: 'Szélsőérték', title: 'A sorozat legnagyobb tagja', steps: [
      { say: 'Melyik a legnagyobb tagja az n-szer 0,8 az n-ediken sorozatnak? Az n nő, a 0,8 hatványai csökkennek. Valahol fordul.',
        show: [GR('m', MAX, 'a sorozat pontjai: felfelé, majd lefelé haladnak'), cs('m', { mutat: [S.mind('p', 1, 9)] }), sor('blue', '1', `${a('n')} = n · ${K('0,8', 'n')} &gt; 0`)] },
      { say: 'A tagok pozitívak, használhatjuk a hányadost: 0,8-szor n plusz 1 per n.', show: sor('purple', '2', `${tort(a('n+1'), a('n'))} = ${tort('(n + 1) · ' + K('0,8', 'n+1'), 'n · ' + K('0,8', 'n'))} = ${tort('0,8(n + 1)', 'n')}`) },
      { say: 'Mikor nő a sorozat? Ha a hányados legalább 1. Szorzok n-nel, ami pozitív: 0,8n plusz 0,8 legalább n.', show: [lev(tort('0,8(n + 1)', 'n'), '1', '· n   (n &gt; 0)', { jel: '≥', tone: 'purple' }), lev('0,8n + 0,8', 'n', '− 0,8n', { jel: '≥', tone: 'purple' })] },
      { say: 'Kivonok 0,8n-et: 0,8 legalább 0,2n. Osztok 0,2-vel: 4 legalább n, vagyis n legfeljebb 4.', show: [lev('0,8', '0,2n', ': 0,2', { jel: '≥', tone: 'purple' }), lev('4', 'n', null, { jel: '≥', tone: 'purple' })] },
      { say: 'Tehát a negyedik tagig nő, n egyenlő 4-nél a hányados pont 1: az ötödik tag egyenlő a negyedikkel. Utána csökken.', show: [cs('m', { mutat: ['m4+m5'] }), sor('green', '3', `n &lt; 4: nő;   n = 4: ${a(5)} = ${a(4)};   n &gt; 4: csökken`)] },
      { say: 'A legnagyobb tag tehát a negyedik és az ötödik, mindkettő 1,6384.', show: valasz(`legnagyobb: ${a(4)} = ${a(5)} = 4 · ${K('0,8', 4)} = <b>1,6384</b>`) },
    ] },
    // 15
    { kicker: 'Egyenlőtlenség', title: 'Hányadik tagtól?', steps: [
      { say: 'Gyakori kérdés: hányadik tagtól nagyobbak a tagok egy adott számnál? Az 5n mínusz 2 per n plusz 3 sorozatnál: hányadik tagtól nagyobb 4,9-nél?', show: sor('blue', '❓', `${a('n')} = ${tort('5n − 2', 'n + 3')}.   Hányadik tagtól lesz ${a('n')} &gt; 4,9?`) },
      { say: 'Szétbontással: 5n mínusz 2 az 5-ször n plusz 3, mínusz 17. Tehát a n egyenlő 5 mínusz 17 per n plusz 3.', show: sor('purple', '•', `${a('n')} = ${tort('5(n + 3) − 17', 'n + 3')} = 5 − ${tort(17, 'n + 3')}`) },
      { say: 'Az egyenlőtlenség: 5 mínusz 17 per n plusz 3 nagyobb, mint 4,9. Hozzáadom a törtet, és kivonok 4,9-et: 0,1 nagyobb, mint 17 per n plusz 3.',
        show: [lev(`5 − ${tort(17, 'n + 3')}`, '4,9', `+ ${tort(17, 'n + 3')} − 4,9`, { jel: '&gt;', tone: 'purple' }), lev('0,1', tort(17, 'n + 3'), '· (n + 3)   (pozitív)', { jel: '&gt;', tone: 'purple' })] },
      { say: 'Mivel n plusz 3 pozitív, szorozhatunk vele, a jel marad: 0,1-szer n plusz 3 nagyobb, mint 17. Osztok 0,1-del: n plusz 3 nagyobb 170-nél. Kivonok 3-at: n nagyobb 167-nél.',
        show: [lev('0,1 · (n + 3)', '17', ': 0,1', { jel: '&gt;', tone: 'purple' }), lev('n + 3', '170', '− 3', { jel: '&gt;', tone: 'purple' }), lev('n', '167', null, { jel: '&gt;', tone: 'purple' })] },
      { say: 'A 168. tagtól kezdve minden tag nagyobb 4,9-nél. Ehhez az is kell, hogy a sorozat nő: így a 168. után sem esik vissza.', show: valasz('a <b>168.</b> tagtól kezdve (a sorozat szigorúan nő)') },
      { say: 'Ellenőrzés: a 167. tag pont 4,9, a 168. már 4,9006. A határeset, az egyenlőség, nem jó: nagyobbat kérdeztek!', show: ELL(`${a(167)} = ${tort(833, 170)} = 4,9 (nem nagyobb);      ${a(168)} ≈ 4,9006 &gt; 4,9 ✓`) },
    ] },
    // 16
    { kicker: 'Összegsorozat', title: 'Vigyázz az első tagra!', steps: [
      { say: 'A középszintű videóban láttad: a n egyenlő S n mínusz S n mínusz egy. De ez csak n legalább 2-re igaz! Nézd: S n egyenlő n négyzet plusz 1.', show: sor('blue', '•', `S<sub>n</sub> = ${N('n')} + 1:      ${a(1)} = S<sub>1</sub> = 2`) },
      { say: 'n legalább 2-re: n négyzet plusz 1, mínusz zárójelben n mínusz 1 a négyzeten plusz 1. Kibontva a zárójel n négyzet mínusz 2n plusz 2. Kivonom, és 2n mínusz 1 marad.',
        show: [lev(a('n'), `${N('n')} + 1 − [${N('(n − 1)')} + 1]`, 'n ≥ 2', { tone: 'purple' }), lev('', `${N('n')} + 1 − (${N('n')} − 2n + 2)`, null, { tone: 'purple' }), lev('', '2n − 1', null, { tone: 'purple' })] },
      { say: 'De n egyenlő 1-re ez 1-et adna, nem 2-t! Az első tag kivétel: a sorozat 2, 3, 5, 7, 9, és így tovább.', show: sor('red', '!', `2n − 1 n = 1-re: 1 ≠ 2 = ${a(1)}   ⟶   a sorozat: 2, 3, 5, 7, 9, …`) },
      { say: 'Ezért a válasz két részből áll: az első tag 2, a többi 2n mínusz 1.', show: valasz(`${a(1)} = 2,      ${a('n')} = 2n − 1   (n ≥ 2)`) },
      { say: 'Ellenőrzés: 2 plusz 3 plusz 5 az 10, és S három is 10.', show: ELL(`${a(1)} + ${a(2)} + ${a(3)} = 2 + 3 + 5 = 10 = S<sub>3</sub> ✓`) },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Monotonitás: a különbség előjele mindig működik. A hányados csak pozitív tagoknál.', show: sor('blue', '1', `monotonitás: ${a('n+1')} − ${a('n')} előjele;   ${tort(a('n+1'), a('n'))} vs. 1 csak ha ${a('n')} &gt; 0`) },
      { say: 'Tört alakú sorozatnál bontsd szét a törtet: egyszerre látszik a monotonitás és a korlát.', show: sor('purple', '2', `${tort('3n − 2', 'n + 2')} = 3 − ${tort(8, 'n + 2')}:   monotonitás + korlát egyszerre`) },
      { say: 'Rekurziónál a fixpont adja a sejtett korlátot, amit indukcióval bizonyítasz. A lineáris rekurzió zárt alakja a segédsorozattal jön.', show: sor('green', '3', `fixpont ⟶ indukció;      ${b('n')} = ${a('n')} − c mértani`) },
      { say: 'A legnagyobb tagot ott keresd, ahol a növekedés csökkenésbe fordul. És az összegsorozatnál mindig nézd meg külön az első tagot!', show: sor('amber', '4', `legnagyobb tag: ahol ${tort(a('n+1'), a('n'))} 1 alá esik;   ${a(1)} = S<sub>1</sub> külön!`) },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt feladatok! 💪') },
    ] },
  ],
};
