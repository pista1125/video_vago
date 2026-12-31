// Érettségi · 2. Kombinatorika és gráfok · 2.2 Permutáció és variáció · EMELT SZINTŰ KIEGÉSZÍTŐ (tananyag + feladatok)
// Forrás: skillup-academy …/graduation/topics/02-kombinatorika-grafok/02-permutacio-variacio (emelt rész).
// Az érettségi feladatok a ../emelt_feladatmegoldas videóban vannak. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 12.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const { piros: P, kek: K, zold: Z, sarga: S, lila: L } = A.C;
const FIUK = A.kartyak(['', 'F', '', 'F', '', 'F', '', 'F', ''], { cls: ['#eef3ff', 'kek', '#eef3ff', 'kek', '#eef3ff', 'kek', '#eef3ff', 'kek', '#eef3ff'], s: 110, h: 120, g: 24 });
const ASZTAL = (id) => ({ ...A.abra(id, A.asztal(['A', 'B', 'C', 'D', 'E', 'F'], { r: 100 }), 'kerek asztal hat emberrel: A, B, C, D, E, F'), w: 440, bal: true });

module.exports = {
  id: 'erettsegi_2_2_emelt_permutacio_variacio',
  course: 'Érettségi · Emelt szint · 2. Kombinatorika és gráfok',
  lesson: 'Sorba rendezés emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a permutáció és a variáció emelt szintű kiegészítője.', show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Hat barát leül egy kerek asztalhoz. Csak az számít, kinek ki ül a jobb és a bal oldalán. Hányféleképpen ülhetnek le? Elárulom: nem 720.',
      show: [{ t: 'emoji', e: '🍽️', at: 0.1 }, { t: 'iras', text: '6 ember', at: 0.3 }, { t: 'iras', text: '6! = 720 ?', at: 0.85 }] },
    { say: 'Gondolkodj rajta, a videó közben megkapod a választ!', show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: honnan jönnek a képletek, mi van, ha valakik nem ülhetnek egymás mellett, hogyan számolunk kerek asztalnál, és hogyan egyszerűsítünk faktoriálisos törteket.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Honnan jönnek a képletek?', szo: 'képletek' }, { html: 'Nem ülhetnek egymás mellett', szo: 'mellett' },
        { html: 'Kerek asztal', szo: 'kerek' }, { html: 'Faktoriálisos törtek', szo: 'faktoriálisos' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 2.2', title: 'Sorba rendezés emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelten?', steps: [
      { say: 'Miben más az emelt szint? Nem elég tudni a képletet, meg is kell indokolnod, miért azt használod.', show: kiemelt('purple', 'Emelten', 'A képlet mellé <b>indoklás</b> is kell.') },
      { say: 'Itt már előfordul, hogy a blokkok és a tiltások együtt szerepelnek.', show: sor('blue', '1', 'blokkok, tiltott szomszédok, kerek asztal') },
      { say: 'És a faktoriális algebrai kifejezésekben is megjelenik, egyenletet oldasz meg vele.', show: sor('green', '2', 'faktoriálisos egyenlet:   (n + 2)! : n! = …') },
      { say: 'A szóbelin pedig el kell tudnod mondani, honnan jönnek a képletek. Kezdjük ezzel!', show: sor('amber', '3', 'szóbelin:   honnan jönnek a képletek?') },
    ] },
    // 3
    { kicker: 'Képletek', title: 'Variáció: n! osztva (n − k)!-sal', steps: [
      { say: 'N különböző elemből k darabot sorba rakok. Az első helyre n, a másodikra n mínusz 1 lehetőség van, és így tovább, k tényezőn át.', show: sor('blue', '1', 'k darab fogyó tényező:   n · (n − 1) · … · (n − k + 1)') },
      { say: 'Miért egyenlő ez n faktoriális per n mínusz k faktoriálissal? Nézzük számokkal: 8-szor 7-szer 6.', show: sor('purple', '2', `8 · 7 · 6 = ${tort('8 · 7 · 6 · 5 · 4 · 3 · 2 · 1', '5 · 4 · 3 · 2 · 1')} = ${tort('8!', '5!')}`) },
      { say: 'Bővítettem a kimaradó tényezőkkel, 5 faktoriálissal. Ezért az osztó a kimaradók faktoriálisa.', show: kiemelt('green', 'Ismétlés nélküli variáció', `${tort('n!', '(n − k)!')}      (osztunk a <b>kimaradók</b> sorrendjével)`) },
      { say: 'Ha k egyenlő n, akkor a nevezőben 0 faktoriális áll. Ezért állapodtunk meg abban, hogy 0 faktoriális egyenlő 1-gyel.', show: jegyzet('k = n esetén a nevező 0!, ezért kell, hogy 0! = 1 legyen') },
    ] },
    // 4
    { kicker: 'Képletek', title: 'Miért osztunk az egyformákkal?', steps: [
      { say: 'Az ANNA szó betűi: két A és két N. Számozzuk meg őket, mintha különbözők lennének!',
        show: A.abra('n', A.kartyak(['A', 'N', 'N', 'A'], { cls: ['sarga', 'kek', 'kek', 'sarga'], idx: ['1', '1', '2', '2'], s: 110, h: 130 }), 'ANNA betűi, megszámozva') },
      { say: 'Így 4 faktoriális, vagyis 24 sorrend van. Ha most a két A-t felcserélem, ugyanazt a szót olvasod.', show: [cs('n', { mozgat: { b0: [408, 0], b3: [-408, 0] }, leir: 'a két A helyet cserél: a szó ugyanaz' }), sor('blue', '1', 'számozva:   4! = 24')] },
      { say: 'Minden szó annyiszor szerepel, ahányféleképpen az egyformák egymás közt cserélhetők: 2 faktoriálisszor 2 faktoriális, az 4.', show: sor('purple', '2', 'minden szó 2! · 2! = 4-szer szerepel') },
      { say: 'Tehát osztunk: 24 per 4, az 6.', show: valasz(`${tort('4!', '2! · 2!')} = <b>6</b>`) },
      { say: 'Így indokold a dolgozatban is: megszámozom az egyformákat, aztán osztok a cserék számával.', show: jegyzet('Indoklás: megszámozom, aztán osztok a cserék számával') },
    ] },
    // 5
    { kicker: 'Blokkok', title: 'Több blokk egyszerre', steps: [
      { say: 'Három matek- és négy fizikakönyvet teszünk a polcra úgy, hogy az egy tantárgyhoz tartozók egymás mellett legyenek. Mind különböző.',
        show: A.abra('k', A.kartyak(['M', 'M', 'M', 'F', 'F', 'F', 'F'], { cls: ['piros', 'piros', 'piros', 'kek', 'kek', 'kek', 'kek'], idx: ['1', '2', '3', '1', '2', '3', '4'], s: 104, h: 130 }), 'három matek- és négy fizikakönyv') },
      { say: 'Két blokk van. A blokkok sorrendje 2 faktoriális.', show: sor('blue', '1', 'a két blokk sorrendje:   2! = 2') },
      { say: 'A matekkönyvek egymás közt 3 faktoriális, a fizikakönyvek 4 faktoriális módon állhatnak.', show: sor('purple', '2', 'a blokkokon belül:   3! · 4! = 6 · 24') },
      { say: 'Mindhárom döntés kell, szorzunk: 288.', show: valasz('2! · 3! · 4! = 2 · 6 · 24 = <b>288</b>') },
    ] },
    // 6
    { kicker: 'Tiltás', title: 'Nem ülhetnek egymás mellett', steps: [
      { say: 'Négy fiú és három lány ül le egy sorba úgy, hogy semelyik két lány nem ül egymás mellett. Hányféleképpen?', show: kiemelt('blue', 'Feladat', '4 fiú, 3 lány egy sorban, <b>semelyik két lány</b> nem szomszédos') },
      { say: 'Az ötlet: először leültetjük azokat, akikre nincs feltétel. A fiúk 4 faktoriális módon ülhetnek le.', show: [A.abra('f', FIUK, 'négy fiú, köztük és a két szélen öt rés'), sor('blue', '1', 'a fiúk sorrendje:   4! = 24')] },
      { say: 'Közöttük és a két szélen öt rés van. Minden résbe legfeljebb egy lány ülhet.', show: cs('f', { szin: [['b0', S], ['b2', S], ['b4', S], ['b6', S], ['b8', S]], leir: 'az öt rés kiemelése' }) },
      { say: 'Az első lány 5, a második 4, a harmadik 3 rés közül választhat.', show: sor('purple', '2', 'a lányok az 5 résbe:   5 · 4 · 3 = 60') },
      { say: 'Összesen 24-szer 60, az 1440.', show: valasz('4! · 5 · 4 · 3 = 24 · 60 = <b>1440</b>') },
    ] },
    // 7
    { kicker: 'Tiltás', title: 'Egy csábító, de rossz út', steps: [
      { say: 'Sokan így próbálják: az összesből kivonom azt, amikor a három lány egymás mellett van.', show: sor('red', '✗', '7! − 5! · 3! = 5040 − 720 = 4320') },
      { say: 'Miért nem jó? Mert a semelyik kettő ellentéte nem az, hogy mind a három együtt ül, hanem az, hogy van kettő, aki egymás mellett ül.', show: kiemelt('red', 'Mi az ellentéte?', '„semelyik kettő nem szomszédos”  ⟷  „<b>van</b> két szomszédos”') },
      { say: 'Így benne maradtak azok a sorok, ahol két lány egymás mellett ül, a harmadik meg külön.', show: sor('amber', '!', 'benne maradt:   L L F L F F F') },
      { say: 'Jegyezd meg: ha semelyik kettő nem lehet szomszéd, használd a rések módszerét.', show: jegyzet('Semelyik kettő nem szomszédos ⟶ rések módszere') },
    ] },
    // 8
    { kicker: 'Kerek asztal', title: 'A videó eleji fejtörő: kerek asztal', steps: [
      { say: 'És itt a videó eleji kérdés! Hat ember ül egy kerek asztal körül. Ha sorban ülnének, 6 faktoriális, 720 lenne.', show: [ASZTAL('a'), sor('blue', '1', 'sorban:   6! = 720')] },
      { say: 'De most csak az számít, kinek ki a szomszédja. Ha mindenki eggyel arrébb ül, minden szomszédság ugyanaz marad.',
        show: [cs('a', { szin: [['u0', P], ['u1', K], ['u5', Z]], leir: 'A és a két szomszédja kiemelve' }), sor('purple', '2', 'elforgatva minden szomszédság <b>ugyanaz</b>')] },
      { say: 'Hatszor fordulhatunk el így, tehát minden ülésrendet hatszor számoltunk. 720 osztva 6-tal, az 120.', show: sor('green', '3', '720 : 6 = 120') },
      { say: 'Másképp: ültess le valakit bárhová! Hozzá képest a többi öt ember 5 faktoriális módon ülhet le. Ez is 120.', show: { ...valasz('n ember kerek asztalnál:   <b>(n − 1)!</b>            5! = <b>120</b>'), teljes: true } },
    ] },
    // 9
    { kicker: 'Kerek asztal', title: 'Kerek asztal feltétellel', steps: [
      { say: 'Most Anna és Béla mindenképpen egymás mellett akar ülni. Kössük össze őket egy blokkba!', show: [ASZTAL('a'), cs('a', { szin: [['u0', L], ['u1', L]], leir: 'A és B egy blokk' })] },
      { say: 'Így öt ülő van: a blokk és négy ember. Kerek asztalnál ez 4 faktoriális, 24.', show: sor('blue', '1', '5 „ülő” kerek asztalnál:   4! = 24') },
      { say: 'A blokkon belül Anna ülhet Béla jobbján vagy balján, az kétszeres. 48.', show: sor('green', '2', 'a blokkon belül 2!:   24 · 2 = <b>48</b>') },
      { say: 'Vigyázz, ha a székek számozottak, vagy számít, ki ül az ablaknál, akkor a forgatás már más ülésrend! Akkor a fejtörő válasza tényleg 720.', show: { ...kiemelt('amber', 'Olvasd el figyelmesen!', 'Számozott székek ⟶ a forgatás <b>más</b> eset ⟶ 6! = 720'), teljes: true } },
    ] },
    // 10
    { kicker: 'Faktoriális', title: 'Faktoriálisos törtek', steps: [
      { say: 'Emelten a faktoriális algebrai kifejezésekben is megjelenik. A kulcs: a nagyobbik faktoriálist addig írd ki, amíg a kisebbik meg nem jelenik benne.', show: sor('blue', '1', `${tort('10!', '8!')} = ${tort('10 · 9 · 8!', '8!')} = 10 · 9 = 90`) },
      { say: 'Betűkkel ugyanígy. N plusz 1 faktoriális per n mínusz 1 faktoriális: kiírom az n plusz 1-et és az n-et, utána jön az n mínusz 1 faktoriális, azzal egyszerűsítek.', show: sor('purple', '2', `${tort('(n + 1)!', '(n − 1)!')} = ${tort('(n + 1) · n · (n − 1)!', '(n − 1)!')} = (n + 1) · n`) },
      { say: 'Most már egyenletet is meg tudsz oldani. Mennyi n, ha ez a tört 30? Az előbb láttuk, hogy a tört n plusz 1-szer n.', show: [lev(tort('(n + 1)!', '(n − 1)!'), '30', 'egyszerűsítés'), lev('(n + 1) · n', '30', '30 = 6 · 5')] },
      { say: 'Két szomszédos egész szám szorzata 30: 6-szor 5. Tehát n egyenlő 5.', show: lev('n', '5') },
      { say: 'A másodfokú egyenletnek van egy negatív gyöke is, a mínusz 6. De a faktoriális csak nemnegatív egészre értelmes, ezért kiesik.', show: valasz('<b>n = 5</b>      (a −6 kiesik: n nemnegatív egész)') },
      { say: 'Mindig ellenőrizd a végén, hogy a gyök természetes szám-e!', show: jegyzet('A faktoriális csak nemnegatív egészre értelmes: ellenőrizd a gyököt!') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Hét barát leül egy kerek asztalhoz, és csak az számít, kinek ki a szomszédja. Hányféleképpen ülhetnek le? És mennyi 12 faktoriális per 10 faktoriális?', show: [sor('blue', '1', '7 ember kerek asztalnál:   hányféleképpen?'), sor('purple', '2', `${tort('12!', '10!')} = ?`)] },
      SZUNET(),
      { say: 'Kerek asztalnál n mínusz 1 faktoriális: 6 faktoriális, az 720. A törtben 12-szer 11 marad, az 132.', show: valasz(`1.   6! = <b>720</b>            2.   12 · 11 = <b>132</b>`) },
    ] },
    // 12
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Minden képletben azzal osztunk, ahányszor ugyanazt számoltuk: a kimaradók, az egyformák vagy a forgatások számával.', show: sor('blue', '1', 'osztok azzal, <b>ahányszor ugyanazt számoltam</b>') },
      { say: 'Egymás mellett: blokk. Semelyik kettő egymás mellett: rések.', show: sor('purple', '2', 'egymás mellett ⟶ blokk,      semelyik kettő ⟶ <b>rések</b>') },
      { say: 'Kerek asztalnál n mínusz 1 faktoriális, ha csak a szomszédok számítanak.', show: sor('green', '3', 'kerek asztal:   (n − 1)!   (ha csak a szomszédok számítanak)') },
      { say: 'Faktoriálisos törtnél írd ki a nagyobbik első néhány tényezőjét, és egyszerűsíts.', show: sor('amber', '4', 'faktoriálisos tört:   írd ki, és <b>egyszerűsíts</b>') },
      { say: 'A feladatmegoldó videóban mindezt érettségi feladatokon gyakoroljuk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
