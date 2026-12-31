// Érettségi · 2. Kombinatorika és gráfok · 2.3 Kombináció · EMELT SZINTŰ KIEGÉSZÍTŐ (tananyag + feladatok)
// Forrás: skillup-academy …/graduation/topics/02-kombinatorika-grafok/03-kombinacio (emelt rész).
// Az érettségi feladatok a ../emelt_feladatmegoldas videóban vannak. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 13.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, alatt, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const { piros: P, kek: K, zold: Z, sarga: S } = A.C;
const CSAPAT = A.kartyak(['Anna', 'B', 'C', 'D', 'E'], { cls: ['piros'], s: 130, h: 110, m: 52 });
const PASCAL = A.pascal(4, { latszik: true, dx: 100, dy: 72 });

module.exports = {
  id: 'erettsegi_2_3_emelt_kombinacio',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Kombináció emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a kombináció emelt szintű kiegészítője.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Öt gombóc fagyit kérsz tálkába, háromféle ízből választhatsz, és egy ízből többet is kérhetsz. Hányféle adag lehet?',
      show: [{ t: 'emoji', e: '🍨', at: 0.1 }, { t: 'iras', text: '5 gombóc, 3 íz', at: 0.3 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Vigyázz, sem a 3 az ötödiken, sem az 5 alatt a 3 nem jó! A videó közben megkapod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.65 }] },
    { say: 'Ma ezekről lesz szó: a golyókról és pálcikákról, a Pascal-szabály bizonyításáról, a binomiális tételről, és arról, hogyan keresel meg egyetlen tagot.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Golyók és pálcikák', szo: 'golyókról' }, { html: 'A Pascal-szabály', szo: 'Pascal' },
        { html: 'Binomiális tétel', szo: 'binomiális' }, { html: 'Egy tag megkeresése', szo: 'tagot' }] } },
    { say: 'Papírt, számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.3', title: 'Kombináció emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelten?', steps: [
      { say: 'Mi jön hozzá emelt szinten? Először is: az n alatt a k képlete faktoriálisokkal. N faktoriális osztva k faktoriálisszor n mínusz k faktoriálissal.', show: kiemelt('purple', 'A képlet faktoriálisokkal', `${alatt('n', 'k')} = ${tort('n!', 'k! · (n − k)!')}`) },
      { say: 'Második: választás úgy, hogy ugyanazt többször is elviheted. Ez az ismétléses kombináció.', show: sor('blue', '1', 'ismétléses kombináció:   ugyanabból <b>többet is</b> vihetek') },
      { say: 'Harmadik: a binomiális tétel, és vele egy-egy tag megkeresése.', show: sor('green', '2', 'binomiális tétel:   (a + b)<sup>n</sup>') },
      { say: 'És a szóbelin tudni kell bizonyítani is, például a Pascal-háromszög szabályát.', show: sor('amber', '3', 'bizonyítás:   miért működik a Pascal-háromszög?') },
    ] },
    // 3
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: golyók és pálcikák', steps: [
      { say: 'És itt a videó eleji kérdés! Öt gombóc, háromféle íz: vanília, csoki, eper. A sorrend nem számít, de egy ízből több is lehet.', show: kiemelt('blue', 'Fejtörő', '5 gombóc, 3 íz (vanília, csoki, eper), a sorrend nem számít') },
      { say: 'Rajzoljunk le egy adagot! Minden gombóc egy golyó, az ízeket pedig pálcika választja el. Ez itt 2 vanília, 2 csoki és 1 eper.',
        show: [A.abra('g', A.golyok('oo|oo|o'), 'két golyó, pálcika, két golyó, pálcika, egy golyó'), cs('g', { szin: [['g0', S], ['g1', S], ['g3', '#b98563'], ['g4', '#b98563'], ['g6', P]], leir: 'vanília, csoki, eper színezve' })] },
      { say: 'És ez mit jelent? Öt vanília, csoki és eper nulla.', show: [A.abra('h', A.golyok('ooooo||'), 'öt golyó, utána két pálcika'), cs('h', { szin: [['g0+g1+g2+g3+g4', S]] })] },
      { say: 'Minden adaghoz pontosan egy ilyen rajz tartozik, és minden rajzhoz egy adag.', show: jegyzet('Minden adag ⟷ pontosan egy rajz') },
    ] },
    // 4
    { kicker: 'A fejtörő', title: 'Hány ilyen rajz van?', steps: [
      { say: 'Egy rajzban 5 golyó és 2 pálcika van, összesen 7 hely.', show: sor('blue', '1', '5 golyó + 2 pálcika = 7 hely') },
      { say: 'Elég megmondani, melyik két helyen áll pálcika: 7 alatt a 2, az 21.', show: valasz(`${alatt(7, 2)} = <b>21</b> féle adag`) },
      { say: 'Általánosan: n fajtából k darabot választok, egy fajtából többet is. Kell hozzá n mínusz 1 pálcika.', show: kiemelt('purple', 'Ismétléses kombináció', `n fajtából k darab:      ${alatt('n + k − 1', 'k')}`) },
      { say: 'Itt n egyenlő 3, k egyenlő 5: 7 alatt az 5, ami ugyanannyi, mint 7 alatt a 2. A képlet helyett inkább a rajzot jegyezd meg!', show: jegyzet('A rajzot jegyezd meg: golyók + (fajták − 1) pálcika') },
    ] },
    // 5
    { kicker: 'Golyók, pálcikák', title: 'Mindegyikből legalább egy', steps: [
      { say: 'Mi van, ha mindhárom ízből kérsz legalább egyet? Akkor előre kiosztunk egyet-egyet!',
        show: [A.abra('g', A.golyok('oo|oo|o'), '5 gombóc és 2 pálcika'), cs('g', { szin: [['g0', Z], ['g3', Z], ['g6', Z]], leir: 'minden ízből egy gombóc előre kiosztva (zöld)' })] },
      { say: 'Három gombóc már megvan, marad kettő, amit szabadon osztasz el.', show: sor('blue', '1', '5 − 3 = 2 szabad gombóc') },
      { say: 'Két golyó és két pálcika, az 4 hely: 4 alatt a 2, vagyis 6.', show: valasz(`${alatt(4, 2)} = <b>6</b> féle adag`) },
      { say: 'Ugyanez a kérdés így is szólhat: hányféleképpen írható fel az 5 három pozitív egész szám összegeként, ha a sorrend számít?', show: jegyzet('Ugyanez:   x + y + z = 5 pozitív egész megoldásai') },
    ] },
    // 6
    { kicker: 'Bizonyítás', title: 'A Pascal-szabály: Annával vagy Anna nélkül', steps: [
      { say: 'Most bizonyítunk! Miért adja ki a Pascal-háromszögben két szomszédos szám összege az alattuk lévőt?', show: kiemelt('purple', 'Állítás', `${alatt('n', 'k')} = ${alatt('n − 1', 'k − 1')} + ${alatt('n − 1', 'k')}`) },
      { say: 'Vegyünk n embert, köztük Annát. K embert választunk ki közülük.', show: A.abra('c', CSAPAT, 'öt ember: Anna, B, C, D, E') },
      { say: 'Vagy benne van Anna, és akkor a többi n mínusz 1 emberből kell még k mínusz 1.', show: [cs('c', { szin: [['b0', P], ['b2', K], ['b3', K]], leir: 'Anna, C és D kiválasztva' }), sor('green', '1', `Annával:   ${alatt('n − 1', 'k − 1')}`)] },
      { say: 'Vagy nincs benne Anna, és mind a k embert a többi n mínusz 1 közül választjuk.', show: [cs('c', { szin: [['b0', '#ffffff'], ['b1', K]], leir: 'Anna nélkül: B, C, D kiválasztva' }), sor('green', '2', `Anna nélkül:   ${alatt('n − 1', 'k')}`)] },
      { say: 'Más eset nincs, és a kettő kizárja egymást. Tehát összeadjuk, és kész a bizonyítás.', show: valasz('két egymást kizáró eset, több nincs  ⟶  <b>összeadjuk</b> ∎') },
    ] },
    // 7
    { kicker: 'Bizonyítás', title: 'Ugyanez számolással', steps: [
      { say: 'Képlettel is megy, ha ezt jobban szereted. Írjuk fel a két tagot faktoriálisokkal!', show: sor('blue', '1', `${tort('(n − 1)!', '(k − 1)! · (n − k)!')} + ${tort('(n − 1)!', 'k! · (n − k − 1)!')}`) },
      { say: 'Közös nevező: k faktoriálisszor n mínusz k faktoriális. Az elsőt k-val, a másodikat n mínusz k-val bővítjük.', show: sor('purple', '2', `= ${tort('(n − 1)! · k + (n − 1)! · (n − k)', 'k! · (n − k)!')}`) },
      { say: 'A számlálóban kiemelünk: k meg n mínusz k, az éppen n.', show: sor('purple', '3', `= ${tort('(n − 1)! · n', 'k! · (n − k)!')}`) },
      { say: 'N mínusz 1 faktoriálisszor n, az n faktoriális. Megkaptuk az n alatt a k-t.', show: valasz(`= ${tort('n!', 'k! · (n − k)!')} = ${alatt('n', 'k')} ∎`) },
      { say: 'A szóbelin elég az egyik bizonyítás. Az Annás rövidebb, és nehéz elrontani.', show: jegyzet('Szóbelin elég az egyik!') },
    ] },
    // 8
    { kicker: 'Binomiális tétel', title: 'Mi lesz (a + b)⁴?', steps: [
      { say: 'Bontsuk fel a plusz b a negyediken zárójelét! Négy egyforma zárójelet szorzunk össze.', show: sor('blue', '1', '(a + b)<sup>4</sup> = (a + b)(a + b)(a + b)(a + b)') },
      { say: 'Minden zárójelből választunk egy betűt: a-t vagy b-t. Ha kétszer választunk b-t, a négyzetszer b négyzet jön ki.', show: sor('purple', '2', 'minden zárójelből <b>egy betűt</b> választok:   pl. a · b · b · a = a<sup>2</sup>b<sup>2</sup>') },
      { say: 'Hányszor jön ki? Ahányféleképpen kiválasztjuk, melyik két zárójelből jöjjön a b: 4 alatt a 2, vagyis 6.', show: sor('green', '3', `a<sup>2</sup>b<sup>2</sup> együtthatója:   ${alatt(4, 2)} = 6`) },
      { say: 'Így az együtthatók: 1, 4, 6, 4, 1. Ez a Pascal-háromszög negyedik sora!',
        show: valasz('(a + b)<sup>4</sup> = a<sup>4</sup> + <b>4</b>a<sup>3</sup>b + <b>6</b>a<sup>2</sup>b<sup>2</sup> + <b>4</b>ab<sup>3</sup> + b<sup>4</sup>') },
    ] },
    // 9
    { kicker: 'Binomiális tétel', title: 'A binomiális tétel', steps: [
      { say: 'Itt van a Pascal-háromszög. A második sorban ismerős a négyzet: 1, 2, 1.', show: [{ ...A.abra('p', PASCAL, 'Pascal-háromszög, 0–4. sor'), w: 560, bal: true }, cs('p', { szin: [['p2_0+p2_1+p2_2', S]] }), sor('amber', '2.', '(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>')] },
      { say: 'A negyedik sor adja a negyedik hatványt.', show: [cs('p', { szin: [['p4_0+p4_1+p4_2+p4_3+p4_4', Z]] }), sor('green', '4.', '1, 4, 6, 4, 1')] },
      { say: 'Az a kitevője egyenként csökken, a b-é nő, az összegük mindig n.', show: sor('blue', '!', 'a kitevője csökken, b kitevője nő, az összegük mindig n') },
      { say: 'És íme a tétel: a plusz b az n-ediken olyan tagok összege, hogy n alatt a k, a az n mínusz k-adikon, b a k-adikon. A k nullától n-ig megy.',
        show: { ...kiemelt('purple', 'Binomiális tétel', `(a + b)<sup>n</sup> = ${alatt('n', 0)} a<sup>n</sup> + ${alatt('n', 1)} a<sup>n−1</sup>b + … + ${alatt('n', 'k')} a<sup>n−k</sup>b<sup>k</sup> + … + ${alatt('n', 'n')} b<sup>n</sup>`), teljes: true } },
    ] },
    // 10
    { kicker: 'Binomiális tétel', title: 'Egyetlen tag megkeresése', steps: [
      { say: 'Tipikus kérdés: mennyi az állandó tag, vagyis az x nélküli, ebben a hatodik hatványban?', show: kiemelt('blue', 'Feladat', `Mennyi   (2x − ${tort('1', 'x')})<sup>6</sup>   állandó tagja?`) },
      { say: 'Nem bontjuk ki az egészet! Felírjuk az általános tagot.', show: sor('blue', '•', `általános tag:   ${alatt(6, 'k')} · (2x)<sup>6−k</sup> · (−${tort('1', 'x')})<sup>k</sup>`) },
      { say: 'Az x kitevője 6 mínusz k, mínusz még k. Az állandó tagban nincs x, tehát ennek 0-nak kell lennie.', show: lev('6 − k − k', '0', 'x kitevője az állandó tagban') },
      { say: '6 mínusz 2k egyenlő 0. Hozzáadunk 2k-t, és osztunk 2-vel: k egyenlő 3.', show: [lev('6 − 2k', '0', '+ 2k'), lev('6', '2k', ': 2'), lev('3', 'k')] },
      { say: 'Behelyettesítünk: 6 alatt a 3, az 20. 2 a harmadikon, az 8. Mínusz 1 a harmadikon, az mínusz 1.', show: lev(`${alatt(6, 3)} · 2<sup>3</sup> · (−1)<sup>3</sup>`, '20 · 8 · (−1)', null, { uj: true }) },
      { say: 'Az állandó tag mínusz 160. Az előjelet ne felejtsd le!', show: valasz('az állandó tag:   <b>−160</b>') },
    ] },
    // 11
    { kicker: 'Binomiális tétel', title: 'Két szép következmény', steps: [
      { say: 'Írj a és b helyére is 1-et! A bal oldal 2 az n-ediken, a jobb oldal pedig a sor összege.', show: sor('green', '1', `a = b = 1:      2<sup>n</sup> = ${alatt('n', 0)} + ${alatt('n', 1)} + … + ${alatt('n', 'n')}`) },
      { say: 'Ezért van egy n elemű halmaznak 2 az n-ediken részhalmaza: összeadod a 0, 1, 2 és a többi elemű részhalmazokat.', show: jegyzet('ennyi részhalmaza van egy n elemű halmaznak') },
      { say: 'Most legyen a egyenlő 1, b egyenlő mínusz 1. A bal oldal nulla, ha n legalább 1.', show: sor('purple', '2', `a = 1, b = −1:      0 = ${alatt('n', 0)} − ${alatt('n', 1)} + ${alatt('n', 2)} − …      (n ≥ 1)`) },
      { say: 'Ez azt jelenti, hogy ugyanannyi páros elemszámú részhalmaz van, mint páratlan elemszámú.', show: valasz('páros elemszámú részhalmaz = páratlan elemszámú részhalmaz') },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Két rövid kérdés. Az első: hét gombóc fagyit kérsz négyféle ízből, és mindegyik ízből legalább egyet. Hányféle adag lehet?', show: sor('blue', '1', '7 gombóc, 4 íz, mindegyikből <b>legalább egy</b>:   hányféle adag?') },
      { say: 'A második: mennyi az x a negyediken együtthatója az x plusz 2 a hatodikon kifejtésében?', show: sor('purple', '2', '(x + 2)<sup>6</sup>   kifejtésében   x<sup>4</sup>   együtthatója?') },
      SZUNET(),
      { say: 'Az első: előre kiosztunk négy gombócot, marad három. Három golyó és három pálcika, az 6 hely: 6 alatt a 3, vagyis 20.', show: valasz(`1.   ${alatt(6, 3)} = <b>20</b> féle adag`) },
      { say: 'A második: az x a negyediken mellett a 2 a másodikon áll, és 6 alatt a 2, vagyis 15 ilyen tag van. 15-ször 4, az 60.', show: valasz(`2.   ${alatt(6, 2)} · 2<sup>2</sup> = 15 · 4 = <b>60</b>`) },
    ] },
    // 13
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Ha egy fajtából többet is vihetsz, rajzolj golyókat és pálcikákat.', show: sor('blue', '1', `ismétléssel:   golyók és pálcikák,   ${alatt('n + k − 1', 'k')}`) },
      { say: 'A binomiális tételnél keresd az általános tagot, és nézd a kitevőt.', show: sor('purple', '2', `binomiális tétel:   általános tag   ${alatt('n', 'k')} a<sup>n−k</sup>b<sup>k</sup>`) },
      { say: 'Bizonyításnál a Pascal-szabályhoz elég egy ember: vagy benne van, vagy nincs.', show: sor('green', '3', `Pascal-szabály:   Annával vagy Anna nélkül   ${alatt('n − 1', 'k − 1')} + ${alatt('n − 1', 'k')}`) },
      { say: 'A feladatmegoldó videóban mindezt nyolc érettségi feladaton gyakoroljuk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
