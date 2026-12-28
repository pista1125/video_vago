// Érettségi · 9. Sorozatok · 9.3 Mértani sorozat · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/09-sorozatok/03-mertani-sorozat (theory.tsx, emelt rész)
// Csak elmélet és kidolgozott minták (saját példák); a hivatalos emelt szintű feladatok a párjában vannak: ../emelt_feladatmegoldas.
// A középszintű 9.3 példáit nem ismétli. A pénzügyi alkalmazások (rendszeres befizetés, hitel) a 7.4 E videóban.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20.
const { sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, SZUNET, lev } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const S = (i) => `S<sub>${i}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const O4 = '1fr 1fr 1.6fr';

module.exports = {
  id: 'erettsegi_9_3_emelt_mertani_sorozat',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'Mértani sorozat emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a mértani sorozat emelt szintű videója. A középszintű képletekre építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Három szám egy mértani sorozat egymást követő tagjai. A szorzatuk 1000, az összegük 35. Melyik ez a három szám?',
      show: [{ t: 'iras', text: 'szorzat: 1000', at: 0.3 }, { t: 'iras', text: 'összeg: 35', at: 0.55 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Van egy ügyes jelölés, amivel szinte fejben megoldod. A videó közben megmutatom.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.45 }] },
    { say: 'Ma ezekről lesz szó: a képletek bizonyítása, a mértani közép, egyenletrendszerek, a monotonitás és az exponenciális folyamatok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A képletek bizonyítása', szo: 'bizonyítása' }, { html: 'Mértani közép', szo: 'mértani közép' },
        { html: 'Egyenletrendszerek', szo: 'egyenletrendszerek' }, { html: 'Monotonitás, exponenciális folyamat', szo: 'monotonitás' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.3', title: 'Mértani sorozat emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten 2020 és 2026 között tizenhárom feladatsorból hatban volt mértani sorozatos feladat, és a szóbeli vizsgán is tétel a képletek bizonyítása.',
        show: kiemelt('purple', 'Emelt szinten', '13 feladatsorból 6-ban (2020–2026), és a <b>szóbeli</b> tételek között is.') },
      { say: 'Bizonyítás: az n-edik tag és az összegképlet levezetése, és állítások a sorozat tagjairól.',
        show: sor('blue', '1', 'bizonyítás: a képletek levezetése, állítások a tagokról') },
      { say: 'Egyenletrendszer: két feltételből az első tag és a hányados, gyakran osztással.',
        show: sor('green', '2', `egyenletrendszer: ${a(1)} és q két feltételből`) },
      { say: 'Egyenlőtlenség: hányadik tagtól, vagy hány tagot kell összeadni, hogy átlépjük a határt. Ehhez logaritmus kell.',
        show: sor('amber', '3', 'egyenlőtlenség n-re: logaritmussal') },
      { say: 'És modellezés: pattogó labda, növekedés, csökkenés. A pénzügyi feladatokat a 7.4-es emelt videó tárgyalja.',
        show: sor('indigo', '4', 'modellezés: exponenciális folyamat;   pénzügy: a 7.4 E videóban') },
    ] },
    // 3
    { kicker: 'Bizonyítás', title: 'Az n-edik tag képlete: teljes indukcióval', steps: [
      { say: 'Tétel: ha egy mértani sorozat első tagja a₁, hányadosa q, akkor az n-edik tagja a₁-szer q az n mínusz egyediken. Bizonyítsuk teljes indukcióval! A módszert az 1.4-es emelt videóban tanultad.',
        show: kiemelt('purple', 'Tétel', `${a('n')} = ${a(1)} · ${H('q', 'n − 1')}   minden pozitív egész n-re.`) },
      { say: 'Első lépés: n egyenlő 1-re igaz, hiszen q a nulladikon 1, így a jobb oldal is a₁.',
        show: sor('blue', '1', `n = 1:   ${a(1)} · ${H('q', 0)} = ${a(1)} ✓`) },
      { say: 'Indukciós feltevés: tegyük fel, hogy valamelyik k-ra igaz, vagyis a k egyenlő a₁-szer q a k mínusz egyediken.',
        show: sor('purple', '2', `feltevés:   ${a('k')} = ${a(1)} · ${H('q', 'k − 1')}`) },
      { say: 'Az indukciós lépés: a k plusz egyedik tag a definíció szerint a k-szor q. Behelyettesítve a₁-szer q a k mínusz egyediken, szorozva q-val, az a₁-szer q a k-adikon. Ez éppen a képlet k plusz 1-re.',
        show: sor('purple', '3', `${a('k + 1')} = ${a('k')} · q = ${a(1)} · ${H('q', 'k − 1')} · q = ${a(1)} · ${H('q', 'k')} ✓`) },
      { say: 'Tehát az állítás minden pozitív egész n-re igaz.',
        show: eredmeny('Igaz n = 1-re, és ha k-ra igaz, akkor k + 1-re is ⟶ minden n-re igaz.') },
      { say: 'A szóbelin a teljes indukciót kérik, de középszinten elég a „lépésszámos” gondolat: az első tagtól az n-edikig n mínusz 1-szer szorzunk q-val.',
        show: jegyzet('Szóbeli tétel: az indukciós bizonyítás mindkét lépését mondd ki!') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: 'Az összegképlet levezetése', steps: [
      { say: 'Most az első n tag összege. Írjuk fel az összeget a₁ és q segítségével!',
        show: sor('blue', '1', `${S('n')} = ${a(1)} + ${a(1)}q + ${a(1)}${H('q', 2)} + … + ${a(1)}${H('q', 'n − 1')}`) },
      { say: 'Szorozzuk meg az egész egyenlőséget q-val! Minden tag eggyel arrébb csúszik.',
        show: sor('blue', '2', `q · ${S('n')} = ${a(1)}q + ${a(1)}${H('q', 2)} + … + ${a(1)}${H('q', 'n − 1')} + ${a(1)}${H('q', 'n')}`) },
      { say: 'Vonjuk ki az első egyenlőséget a másodikból! A középső tagok mind kiesnek, csak a₁-szer q az n-ediken és mínusz a₁ marad. Mindkét oldalon kiemelek.',
        show: [lev(`q · ${S('n')} − ${S('n')}`, `${a(1)}${H('q', 'n')} − ${a(1)}`, 'kiemelés', { tone: 'purple' }), lev(`${S('n')} · (q − 1)`, `${a(1)}(${H('q', 'n')} − 1)`, ': (q − 1),   ha q ≠ 1', { tone: 'purple' })] },
      { say: 'Ha q nem 1, oszthatunk q mínusz 1-gyel, és kész a képlet.',
        show: eredmeny(`${S('n')} = ${a(1)} · ${T(`${H('q', 'n')} − 1`, 'q − 1')}      (q ≠ 1)`) },
      { say: 'Ha q egyenlő 1, nem oszthatunk, de akkor minden tag a₁, és az összeg n-szer a₁. A bizonyításban ezt az esetet külön ki kell mondani!',
        show: sor('amber', '3', `q = 1:   ${S('n')} = n · ${a(1)}      – külön eset!`) },
      { say: 'A tipikus hiba: a q egyenlő 1 eset kimarad. A szóbelin és az írásbelin is pontot ér, ha kimondod.',
        show: jegyzet('Osztás előtt mindig nézd meg: lehet-e 0, amivel osztasz?') },
    ] },
    // 5
    { kicker: 'Mértani közép', title: 'A mértani közép tulajdonság', steps: [
      { say: 'A mértani sorozat neve egy tulajdonságból jön. A második tagtól kezdve bármely tag négyzete egyenlő a két szomszédja szorzatával.',
        show: kiemelt('purple', 'Tétel', `${H(a('n'), 2)} = ${a('n − 1')} · ${a('n + 1')}      (n ≥ 2)`) },
      { say: 'Bizonyítás: a két szomszéd a₁-szer q az n mínusz másodikon, és a₁-szer q az n-ediken. A szorzatuk a₁ négyzet szer q a 2n mínusz 2-ediken, ez pedig éppen a₁-szer q az n mínusz egyediken, a négyzeten.',
        show: sor('blue', '1', `${a('n − 1')} · ${a('n + 1')} = ${a(1)}${H('q', 'n − 2')} · ${a(1)}${H('q', 'n')} = ${H(`(${a(1)}${H('q', 'n − 1')})`, 2)} = ${H(a('n'), 2)} ✓`) },
      { say: 'Ha a sorozat pozitív tagú, gyököt vonhatunk: minden tag a két szomszédjának mértani közepe. Innen a név!',
        show: sor('green', '2', `pozitív tagú sorozatban:   ${a('n')} = √(${a('n − 1')} · ${a('n + 1')})`) },
      { say: 'Ugyanez igaz távolabbi, szimmetrikusan elhelyezkedő tagokra is: például a negyedik tag négyzete egyenlő a második és a hatodik tag szorzatával.',
        show: sor('purple', '3', `${H(a('k'), 2)} = ${a('k − m')} · ${a('k + m')},   pl.   ${H(a(4), 2)} = ${a(2)} · ${a(6)} = ${a(1)} · ${a(7)}`) },
      { say: 'Megfordítva: ha három nem nulla szám közül a középső négyzete egyenlő a két szélső szorzatával, akkor a három szám mértani sorozat egymást követő tagjai.',
        show: jegyzet(`a, b, c ≠ 0 és ${H('b', 2)} = ac   ⟺   a, b, c mértani sorozat`) },
    ] },
    // 6
    { kicker: 'Mértani közép', title: 'Mikor alkot három kifejezés mértani sorozatot?', steps: [
      { say: 'Melyik x-re alkot ebben a sorrendben mértani sorozatot az x mínusz 4, az x plusz 2 és a 3x plusz 6?',
        show: sor('blue', '❓', 'x − 4,   x + 2,   3x + 6   – mikor mértani sorozat?') },
      { say: 'A mértani közép tulajdonság: a középső négyzete egyenlő a két szélső szorzatával.',
        show: lev(H('(x + 2)', 2), '(x − 4)(3x + 6)', 'zárójelbontás', { tone: 'purple' }) },
      { say: 'Kibontva: x négyzet plusz 4x plusz 4 egyenlő 3x négyzet mínusz 6x mínusz 24. Mindent a jobb oldalra rendezek: 0 egyenlő 2x négyzet mínusz 10x mínusz 28. Osztok 2-vel: x négyzet mínusz 5x mínusz 14 egyenlő 0.',
        show: [lev(`${H('x', 2)} + 4x + 4`, `3${H('x', 2)} − 6x − 24`, `− ${H('x', 2)} − 4x − 4`, { tone: 'purple' }), lev('0', `2${H('x', 2)} − 10x − 28`, ': 2', { tone: 'purple' }), lev(`${H('x', 2)} − 5x − 14`, '0', 'megoldóképlet', { tone: 'purple' })] },
      { say: 'Megoldóképlet: 5 plusz-mínusz gyök alatt 25 plusz 56, per 2. A gyökjel alatt 81, a gyöke 9. A gyökök: x egyenlő 7 és x egyenlő mínusz 2.', show: [lev('x<sub>1,2</sub>', `${T('5 ± √(25 + 56)', 2)} = ${T('5 ± 9', 2)}`, null, { tone: 'purple' }), lev('x<sub>1</sub>', '7', null, { tone: 'purple' }), lev('x<sub>2</sub>', '−2', null, { tone: 'purple' })] },
    ] },
    // 7
    { kicker: 'Mértani közép', title: 'Ellenőrzés: van-e nulla tag?', steps: [
      { say: 'Ellenőrzés! x egyenlő 7-nél a tagok 3, 9, 27: ez mértani sorozat, q egyenlő 3. x egyenlő mínusz 2-nél viszont mínusz 6, 0, 0. Ez nem mértani sorozat, mert a tagja nem lehet 0!',
        show: [ELL('x = 7:   3, 9, 27   (q = 3) ✓'), sor('red', '✗', 'x = −2:   −6, 0, 0   – nulla tag nem lehet: <b>hamis gyök</b>')] },
      { say: 'Tehát csak x egyenlő 7 jó. A mértani közép egyenlet a 0-t nem szűri ki, ezért kell mindig ellenőrizni.',
        show: valasz('x = <b>7</b>   (a −2 hamis gyök)') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: szimmetrikus felírás', steps: [
      { say: 'És itt a videó eleji kérdés! Három szám egy mértani sorozat egymást követő tagjai, a szorzatuk 1000, az összegük 35.',
        show: sor('blue', '❓', 'mértani sorozat 3 tagja:   szorzat 1000,   összeg 35') },
      { say: 'Az ügyes jelölés: a középső tag legyen b, a két szélső b per q és bq. A szorzatból a q kiesik: b a köbön egyenlő 1000. Köbgyököt vonok: b egyenlő 10.',
        show: [lev(`${T('b', 'q')} · b · bq`, '1000', 'a q kiesik', { tone: 'purple' }), lev(H('b', 3), '1000', 'köbgyökvonás', { tone: 'purple' }), lev('b', '10', null, { tone: 'purple' })] },
      { say: 'Az összeg: 10 per q plusz 10 plusz 10q egyenlő 35. Szorzok q-val, ami nem nulla: 10 plusz 10q plusz 10q négyzet egyenlő 35q.',
        show: [lev(`${T(10, 'q')} + 10 + 10q`, '35', '· q   (q ≠ 0)', { uj: true, tone: 'green' }), lev(`10 + 10q + 10${H('q', 2)}`, '35q', '− 35q,   majd : 5', { tone: 'green' })] },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a hányados', steps: [
      { say: 'Kivonok 35q-t, és osztok 5-tel: 2q négyzet mínusz 5q plusz 2 egyenlő 0. Megoldóképlet: a gyökjel alatt 25 mínusz 16, az 9, a gyöke 3.',
        show: [lev(`2${H('q', 2)} − 5q + 2`, '0', 'megoldóképlet', { tone: 'green' }), lev('q<sub>1,2</sub>', `${T('5 ± √(25 − 16)', 4)} = ${T('5 ± 3', 4)}`, null, { tone: 'green' })] },
      { say: 'A gyökök: q egyenlő 2 és q egyenlő egyketted. Az első esetben a számok 5, 10, 20, a másodikban 20, 10, 5.',
        show: [lev('q<sub>1</sub>', '2', 'a számok: 5, 10, 20', { tone: 'green' }), lev('q<sub>2</sub>', T(1, 2), 'a számok: 20, 10, 5', { tone: 'green' })] },
      { say: 'Ellenőrzés: 5-ször 10-szer 20 az 1000, és 5 plusz 10 plusz 20 az 35.',
        show: [ELL('5 · 10 · 20 = 1000,   5 + 10 + 20 = 35 ✓'), valasz('<b>5, 10, 20</b>   (vagy fordított sorrendben: 20, 10, 5)')] },
      { say: 'Ha az összeg adott, az a, aq, aq négyzet jelölés a jó. Ha a szorzat, akkor a szimmetrikus.',
        show: jegyzet(`szorzat adott ⟶ ${T('b', 'q')}, b, bq;      összeg adott ⟶ a, aq, a${H('q', 2)}`) },
    ] },
    // 10
    { kicker: 'Egyenletrendszer', title: 'Két feltétel: osztással', steps: [
      { say: 'Egy mértani sorozat második és első tagjának különbsége 6, a negyedik és a harmadik tag különbsége 54. Mennyi az első tag és a hányados?',
        show: sor('blue', '❓', `${a(2)} − ${a(1)} = 6,      ${a(4)} − ${a(3)} = 54`) },
      { say: 'Írjuk fel a₁-gyel és q-val, és emeljük ki, ami közös! Az első egyenlet a₁-szer q mínusz 1, a második a₁-szer q négyzet szer q mínusz 1.',
        show: [lev(`${a(1)}(q − 1)`, '6', 'I.', { tone: 'purple' }), lev(`${a(1)}${H('q', 2)}(q − 1)`, '54', 'II.', { tone: 'purple' })] },
      { say: 'Osszuk el a második egyenletet az elsővel! Ez szabad, mert az első egyenlet szerint a₁-szer q mínusz 1 nem nulla. Az a₁ és a q mínusz 1 kiesik, marad q négyzet egyenlő 9. Két gyök van: 3 és mínusz 3.',
        show: [lev(T(`${a(1)}${H('q', 2)}(q − 1)`, `${a(1)}(q − 1)`), T(54, 6), 'II. : I.,   egyszerűsítés', { uj: true, tone: 'purple' }), lev(H('q', 2), '9', '√   (két előjel: ±)', { tone: 'purple' }), lev('q', '±3', null, { tone: 'purple' })] },
    ] },
    // 11
    { kicker: 'Egyenletrendszer', title: 'Két feltétel: az első tag', steps: [
      { say: 'Az első egyenletbe írom vissza. Ha q egyenlő 3, akkor a₁-szer 2 egyenlő 6, tehát az első tag 3. Ha q egyenlő mínusz 3, akkor a₁-szer mínusz 4 egyenlő 6, tehát az első tag mínusz 1,5.',
        show: [lev(`${a(1)} · (3 − 1)`, '6', ': 2', { tone: 'green' }), lev(a(1), '3', 'ha q = 3', { tone: 'green' }), lev(`${a(1)} · (−3 − 1)`, '6', ': (−4)', { uj: true, tone: 'purple' }), lev(a(1), '−1,5', 'ha q = −3', { tone: 'purple' })] },
      { say: 'Ellenőrzés: 3, 9, 27, 81: 9 mínusz 3 az 6, 81 mínusz 27 az 54. És mínusz 1,5, 4,5, mínusz 13,5, 40,5: a különbségek ismét 6 és 54.',
        show: ELL('3, 9, 27, 81: 6 és 54 ✓      −1,5; 4,5; −13,5; 40,5: 6 és 54 ✓') },
      { say: 'Két sorozat felel meg. A módszer: emelj ki, és oszd el az egyenleteket egymással, de csak ha biztosan nem nullával osztasz.',
        show: valasz(`${a(1)} = 3, q = 3      <b>vagy</b>      ${a(1)} = −1,5, q = −3`) },
    ] },
    // 12
    { kicker: 'Egyenlőtlenség', title: 'Hány tagot kell összeadni?', steps: [
      { say: 'A fejtörő sorozatát folytatjuk: 5, 10, 20, és így tovább. Hány tagját kell összeadni, hogy az összeg meghaladja a tízmilliót?',
        show: sor('blue', '❓', `5, 10, 20, …:   mikor lesz ${S('n')} &gt; 10 000 000?`) },
      { say: 'Az összegképlet: 5-ször 2 az n-ediken mínusz 1. Ennek kell nagyobbnak lennie tízmilliónál. Osztok 5-tel, és hozzáadok 1-et: 2 az n-ediken nagyobb, mint 2 000 001.',
        show: [lev(`5 · (${H(2, 'n')} − 1)`, '10 000 000', ': 5', { jel: '&gt;', tone: 'purple' }), lev(`${H(2, 'n')} − 1`, '2 000 000', '+ 1', { jel: '&gt;', tone: 'purple' }), lev(H(2, 'n'), '2 000 001', 'mindkét oldal log<sub>2</sub>-je', { jel: '&gt;', tone: 'purple' })] },
      { say: 'A kettes alapú logaritmus szigorúan növő, így n nagyobb, mint log 2 alapon 2 000 001, ez körülbelül 20,93.',
        show: lev('n', `log<sub>2</sub> 2 000 001 ≈ 20,93`, 'a jel marad', { jel: '&gt;', tone: 'purple' }) },
      { say: 'A legkisebb ilyen egész a 21. Ellenőrzés: az első 20 tag összege 5 242 875, a 21-é már 10 485 755.',
        show: [valasz('<b>21</b> tagot'), ELL(`${S(20)} = 5 242 875 &lt; ${H(10, 7)},      ${S(21)} = 10 485 755 &gt; ${H(10, 7)} ✓`)] },
      { say: 'Ha az összeg nem lineárisan, hanem mértani sorozatként nő, a lépések száma a határ logaritmusával nő: tízszeres határhoz csak körülbelül 3 tag kell még.',
        show: jegyzet('Mértani növekedés: tízszer nagyobb határhoz csak kb. log₂ 10 ≈ 3,3 tag kell még.') },
    ] },
    // 13
    { kicker: 'Monotonitás', title: 'Mikor nő, mikor csökken?', steps: [
      { say: 'Mikor monoton egy mértani sorozat? Nézzük két szomszédos tag különbségét! a n plusz 1 mínusz a n egyenlő a₁-szer q az n mínusz egyediken, szorozva q mínusz 1-gyel.',
        show: sor('blue', '1', `${a('n + 1')} − ${a('n')} = ${a(1)} · ${H('q', 'n − 1')} · (q − 1)`) },
      { say: 'Ha q pozitív, q az n mínusz egyediken mindig pozitív, így az előjelet az a₁ és a q mínusz 1 dönti el.',
        show: fej(['a₁', 'q', 'a sorozat'], O4) },
      { say: 'Ha a₁ pozitív és q nagyobb 1-nél, a különbség pozitív: a sorozat szigorúan nő.', show: tabla(['a₁ &gt; 0', 'q &gt; 1', 'szigorúan nő'], O4) },
      { say: 'Ha a₁ pozitív és q 0 és 1 között van, szigorúan csökken.', show: tabla(['a₁ &gt; 0', '0 &lt; q &lt; 1', 'szigorúan csökken'], O4) },
      { say: 'Ha viszont a₁ negatív, megfordul: q nagyobb 1-nél esetén csökken! Például mínusz 3, mínusz 6, mínusz 12: a hányados 2, mégis csökken.',
        show: tabla(['a₁ &lt; 0', 'q &gt; 1', 'szigorúan csökken (−3, −6, −12, …)'], O4) },
      { say: 'Ha q negatív, az előjel váltakozik, a sorozat nem monoton. Ha q egyenlő 1, állandó.',
        show: tabla(['bármely', 'q &lt; 0  /  q = 1', 'nem monoton  /  állandó'], O4) },
      { say: 'Ezt használtuk a középszintű feladatban is: ha a sorozat nő, akkor a határ után már minden tag nagyobb.',
        show: jegyzet('„Hány tag kisebb …?” – a válaszhoz a monotonitást is ki kell mondani!') },
    ] },
    // 14
    { kicker: 'Modellezés', title: 'Exponenciális folyamat mint mértani sorozat', steps: [
      { say: 'Egy városban 2020-ban 1200 háztartásban volt napelem, és a számuk évente 15 százalékkal nő. Melyik évben haladja meg először a tízezret?',
        show: kiemelt('blue', 'Példa', '2020-ban 1200 háztartás, évente <b>15%-os</b> növekedés. Melyik évben haladja meg először a 10 000-et?') },
      { say: 'Az évenkénti értékek mértani sorozatot alkotnak: az első tag 1200, ez 2020, a hányados 1,15. Az n-edik tag az n mínusz 1-edik év után.',
        show: sor('purple', '1', `${a('n')} = 1200 · ${H('1,15', 'n − 1')},   ${a(1)} ↔ 2020,   ${a('n')} ↔ 2019 + n`) },
    ] },
    // 15
    { kicker: 'Modellezés', title: 'A napelemek: az egyenlőtlenség', steps: [
      { say: 'Az egyenlőtlenség: 1200-szor 1,15 az n mínusz egyediken nagyobb, mint 10 000. Osztok 1200-zal: a jobb oldal körülbelül 8,33.',
        show: [lev(`1200 · ${H('1,15', 'n − 1')}`, '10 000', ': 1200', { jel: '&gt;', tone: 'purple' }), lev(H('1,15', 'n − 1'), `${T('10 000', 1200)} ≈ 8,33`, 'mindkét oldal lg-ja', { jel: '&gt;', tone: 'purple' })] },
      { say: 'Veszem mindkét oldal tízes alapú logaritmusát, ez szigorúan növő, a jel marad. A kitevő lejön szorzónak. Osztok lg 1,15-dal, ami pozitív: n mínusz 1 nagyobb, mint körülbelül 15,17, vagyis n nagyobb, mint 16,17.',
        show: [lev('(n − 1) · lg 1,15', `lg ${T('10 000', 1200)}`, ': lg 1,15   (pozitív)', { jel: '&gt;', tone: 'purple' }), lev('n − 1', '15,17', '+ 1   (kerekítve)', { jel: '&gt;', tone: 'purple' }), lev('n', '16,17', null, { jel: '&gt;', tone: 'purple' })] },
      { say: 'Tehát n legalább 17, ez a 2036-os év. Ellenőrzés: 2035-ben körülbelül 9764, 2036-ban körülbelül 11 229.',
        show: [valasz('<b>2036</b>-ban (n = 17)'), ELL(`${a(16)} ≈ 9764 &lt; 10 000,   ${a(17)} ≈ 11 229 &gt; 10 000 ✓`)] },
      { say: 'A háttérben az f(t) egyenlő 1200-szor 1,15 a t-ediken exponenciális függvény áll; a sorozat ennek az egész helyeken vett értékei. Ilyen modellekről a 7.3-as és a 6.6-os videó szól.',
        show: jegyzet('Mértani sorozat = exponenciális függvény egész helyeken. Lásd: 7.3 E és 6.6 videó.') },
    ] },
    // 16
    { kicker: 'Paraméter', title: 'Mértani sorozat paraméterrel', steps: [
      { say: 'Mely q értékekre igaz, hogy a 2, 2q, 2q négyzet mértani sorozat első három tagjának összege kisebb, mint 14?',
        show: sor('blue', '❓', `2 + 2q + 2${H('q', 2)} &lt; 14   – mely q-ra?`) },
      { say: 'Kivonok 14-et, és osztok 2-vel: q négyzet plusz q mínusz 6 kisebb, mint 0. A bal oldal gyökei mínusz 3 és 2, így szorzattá alakítható.',
        show: [lev(`2 + 2q + 2${H('q', 2)}`, '14', '− 14,   majd : 2', { jel: '&lt;', tone: 'purple' }), lev(`${H('q', 2)} + q − 6`, '0', 'gyökök: −3 és 2', { jel: '&lt;', tone: 'purple' }), lev('(q + 3)(q − 2)', '0', null, { jel: '&lt;', tone: 'purple' })] },
      { say: 'Felfelé nyíló parabola, a két gyök között negatív: mínusz 3 kisebb q kisebb 2.',
        show: sor('purple', '•', 'felfelé nyíló parabola:   −3 &lt; q &lt; 2') },
      { say: 'De vigyázz: q nem lehet 0, mert mértani sorozatról van szó! Ezt az értéket ki kell venni.',
        show: valasz('−3 &lt; q &lt; 2   és   <b>q ≠ 0</b>') },
      { say: 'Ellenőrzés a határokon: q egyenlő 2-nél 2 plusz 4 plusz 8, az pont 14, nem kisebb. q egyenlő mínusz 3-nál 2 mínusz 6 plusz 18, az is 14.',
        show: ELL('q = 2:   2 + 4 + 8 = 14;      q = −3:   2 − 6 + 18 = 14   – a határok nem jók ✓') },
      { say: 'Paraméteres feladatnál mindig nézd meg a definíció feltételeit: a mértani sorozatban az első tag és a hányados sem lehet 0.',
        show: jegyzet(`Ne felejtsd: ${a(1)} ≠ 0 és q ≠ 0!`) },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy pozitív tagú mértani sorozatban a második és a hatodik tag szorzata 36, a harmadik és az ötödik tag összege 20. Mennyi az első tag és a hányados? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 3, html: `Egy pozitív tagú mértani sorozatban ${a(2)} · ${a(6)} = 36 és ${a(3)} + ${a(5)} = 20.\nHatározd meg a sorozat első tagját és hányadosát!` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'A kulcs a mértani közép: a negyedik tag négyzete a második és a hatodik tag szorzata, 36. Pozitív tagú a sorozat, így a negyedik tag 6.',
        show: [lev(H(a(4), 2), `${a(2)} · ${a(6)} = 36`, '√   (pozitív tagok)'), lev(a(4), '6')] },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'A harmadik tag 6 per q, az ötödik 6q. Az összegük 20. Szorzok q-val, és nullára rendezek; 2-vel osztva 3q négyzet mínusz 10q plusz 3 egyenlő 0.',
        show: [lev(`${T(6, 'q')} + 6q`, '20', '· q   (q &gt; 0)', { tone: 'purple' }), lev(`6 + 6${H('q', 2)}`, '20q', '− 20q,   majd : 2', { tone: 'purple' }), lev(`3${H('q', 2)} − 10q + 3`, '0', 'megoldóképlet', { tone: 'purple' })] },
      { say: 'Megoldóképlet: a gyökjel alatt 100 mínusz 36, az 64, a gyöke 8. A gyökök 3 és egyharmad.',
        show: [lev('q<sub>1,2</sub>', `${T('10 ± √(100 − 36)', 6)} = ${T('10 ± 8', 6)}`, null, { tone: 'purple' }), lev('q<sub>1</sub>', '3', null, { tone: 'purple' }), lev('q<sub>2</sub>', T(1, 3), null, { tone: 'purple' })] },
      { say: 'A negyedik tag a₁-szer q köb, tehát az első tag 6 osztva q köbbel. Ha q egyenlő 3, ez 6 per 27, vagyis kétkilenced. Ha q egyharmad, akkor 6-szor 27, az 162.',
        show: valasz(`q = 3,  ${a(1)} = 6 : 27 = ${T(2, 9)}      <b>vagy</b>      q = ${T(1, 3)},  ${a(1)} = 6 · 27 = 162`) },
      { say: 'Ellenőrzés az első esetre: a tagok kétkilenced, kétharmad, 2, 6, 18, 54. Kétharmad szer 54 az 36, 2 plusz 18 az 20.',
        show: ELL(`${T(2, 9)}, ${T(2, 3)}, 2, 6, 18, 54:   ${T(2, 3)} · 54 = 36,   2 + 18 = 20 ✓`) },
    ] },
    // 19
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt csapda emelt szinten. Az első: az összegképlet bizonyításában kimarad a q egyenlő 1 eset.',
        show: sor('red', '1', `q = 1 esetén ${S('n')} = n · ${a(1)}: külön ki kell mondani!`) },
      { say: 'A második: osztás előtt nem ellenőrzöd, hogy az osztó nem nulla.',
        show: sor('red', '2', 'egyenletek osztása: csak ha az osztó ≠ 0') },
      { say: 'A harmadik: páros kitevőnél elveszik a negatív hányados.',
        show: sor('red', '3', `${H('q', 2)} = 9 ⟶ q = ±3, mindkettő!`) },
      { say: 'A negyedik: a mértani közép egyenlet után nem ellenőrzöd, hogy nincs-e nulla tag.',
        show: sor('red', '4', `${H('b', 2)} = ac: a 0 tagot nem szűri ki – ellenőrizz!`) },
      { say: 'Az ötödik: negatív első tag esetén is azt mondod, hogy q nagyobb 1-nél, tehát nő. Ilyenkor éppen csökken!',
        show: sor('red', '5', `${a(1)} &lt; 0, q &gt; 1   ⟶   csökken!`) },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Az n-edik tag képletét teljes indukcióval, az összegképletet q-val szorzással és kivonással bizonyítjuk.',
        show: sor('blue', '1', 'bizonyítás: indukció (aₙ), q-val szorzás és kivonás (Sₙ), q = 1 külön') },
      { say: 'A mértani közép tulajdonság: a középső tag négyzete a két szomszéd szorzata, és ez szimmetrikus tagokra is igaz.',
        show: sor('purple', '2', `${H(a('k'), 2)} = ${a('k − m')} · ${a('k + m')}`) },
      { say: 'Egyenletrendszernél emelj ki és oszd el az egyenleteket. Szorzat adott: szimmetrikus jelölés.',
        show: sor('green', '3', `kiemelés, osztás;   ${T('b', 'q')}, b, bq`) },
      { say: 'Egyenlőtlenségnél logaritmus, és mindig nézd meg a monotonitást és a szomszédos tagokat.',
        show: sor('amber', '4', 'lg, monotonitás, ellenőrzés a szomszédos tagokkal') },
      { say: 'A következő videóban emelt szintű érettségi feladatokat oldunk meg. A végtelen mértani sorról a 9.5-ös videóban lesz szó. Ügyes voltál, szia!',
        show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
