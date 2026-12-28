// Érettségi · 9. Sorozatok · 9.2 Számtani sorozat · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/09-sorozatok/02-szamtani-sorozat (theory.tsx, examples.tsx)
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../feladatmegoldas.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 20.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const S = require('../abrak92');

const telj = (e) => ({ ...e, teljes: true });
const a = (i) => `a<sub>${i}</sub>`;
const Sn = (i) => `S<sub>${i}</sub>`;
const N = (x) => `${x}<sup>2</sup>`;

// A szalagok
const SZ_DEF = S.szalag(['3', '7', '11', '15', '19'], { d: '+4' });
const SZ_KER = S.szalag(['a₁', 'a₂', 'a₃', 'a₄', 'a₅'], { nev: ['1.', '2.', '3.', '4.', '5.'], also: '5 tag között 4 lépés: a₅ = a₁ + 4d' });
const SZ_KET = S.szalag(['10', '?', '?', '?', '?', '25'], { nev: ['a₄', 'a₅', 'a₆', 'a₇', 'a₈', 'a₉'], s: 110, g: 44, also: '5 lépés: 5d = 25 − 10 = 15' });
const SZ_KOZ = S.szalag(['7', '?', '19'], { s: 150, g: 90, ivek: true });

module.exports = {
  id: 'erettsegi_9_2_szamtani_sorozat',
  course: 'Érettségi · 9. Sorozatok',
  lesson: 'Számtani sorozat',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a számtani sorozatról lesz szó: ez az érettségi egyik legbiztosabb pontforrása.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Mennyi 1 plusz 2 plusz 3, és így tovább, egészen 100-ig? Fejben, papír nélkül! Egy kisfiú állítólag fél perc alatt kiszámolta.',
      show: [{ t: 'iras', text: '1 + 2 + 3 + … + 100 = ?', at: 0.2 }, { t: 'emoji', e: '⏱️', at: 0.8 }] },
    { say: 'Ha nem megy, ne aggódj: a videóban megmutatom a trükkjét, és utána bármelyik ilyen összeget kiszámolod.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mi a számtani sorozat, hogyan kapod meg bármelyik tagját, hogyan adod össze a tagjait, és hogyan oldasz meg vele szöveges feladatot.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Mi a számtani sorozat?', szo: 'mi a számtani' },
        { html: 'Az n-edik tag', szo: 'bármelyik tagját' },
        { html: 'Az összegképlet', szo: 'összeadod' },
        { html: 'Szöveges feladatok', szo: 'szöveges' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 9. Sorozatok · 9.2', title: 'Számtani sorozat', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A számtani sorozat szinte minden középszintű érettségin szerepel. Az elmúlt évek feladatsoraiban egyszer sem hiányzott.', show: kiemelt('blue', 'Minden évben ott van', 'Az I. részben rövid kérdés, a II. részben szöveges feladat.') },
      { say: 'Az első részben 2-4 pontos rövid kérdés: add meg egy tagot, a differenciát vagy néhány tag összegét.', show: sor('green', '1', `I. rész: „Adja meg a sorozat negyedik tagját!”, „Számítsa ki ${Sn(6)}-ot!” – 2–4 pont`) },
      { say: 'A második részben szöveges feladat: székek egy nézőtéren, napról napra növő edzés, egyre több eladott autó.', show: sor('purple', '2', 'II. rész: nézőtér, edzésterv, ültetés, eladások – 5–7 pont') },
      { say: 'Ott neked kell észrevenned, hogy számtani sorozatról van szó, és eldöntened, hogy egy tagot vagy az összeget kérdezik.', show: sor('amber', '3', 'a döntő kérdés: <b>egy tag</b> vagy <b>az összeg</b>?') },
      { say: 'A leggyakoribb pontvesztés: egy lépéssel elszámolod magad. Ezt ma kiirtjuk!', show: jegyzet('A leggyakoribb hiba: n · d az (n − 1) · d helyett!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Mi a számtani sorozat?', steps: [
      { say: 'Nézd ezt a sorozatot: 3, 7, 11, 15, 19. Mit veszel észre?',
        show: telj(A.abra('d', SZ_DEF, 'a 3, 7, 11, 15, 19 sorozat dobozokban')) },
      { say: 'Minden tagból a következőt úgy kapod, hogy 4-et adsz hozzá. Mindig ugyanannyit!', show: cs('d', { mutat: ['i0', 'i1', 'i2', 'i3'] }) },
      { say: 'Az ilyen sorozat a számtani sorozat. Az állandó különbség a differencia, a jele d. Itt d egyenlő 4.',
        show: kiemelt('blue', 'Számtani sorozat', `Bármely tagból a következőt <b>mindig ugyanannak</b> a számnak a hozzáadásával kapjuk.   ${a('n+1')} − ${a('n')} = d   (differencia)`) },
      { say: 'Figyeld a jelölést: n a sorszám, hogy hányadik tag. a n pedig maga a tag, az értéke. Itt a negyedik tag 15.', show: sor('purple', '!', `n: a <b>sorszám</b> (hányadik)      ${a('n')}: a <b>tag</b> (az érték)      ${a(4)} = 15`) },
      { say: 'A differencia lehet negatív is: 20, 17, 14, 11 csökkenő, itt d egyenlő mínusz 3. És ha d nulla, például 5, 5, 5, az is számtani sorozat, csak állandó.',
        show: sor('green', 'd', 'd > 0: növő (3, 7, 11, …)      d < 0: csökkenő (20, 17, 14, …)      d = 0: állandó (5, 5, 5, …)') },
    ] },
    // 4
    { kicker: 'Alapok', title: 'Számtani sorozat-e?', steps: [
      { say: 'Az 1, 4, 9, 16 négyzetszámok sorozata számtani? A különbségek 3, 5, 7. Nem állandók, tehát nem számtani.', show: sor('red', '✗', `1, 4, 9, 16, …   különbségek: 3, 5, 7   ⟶   <b>nem</b> számtani`) },
      { say: 'A 2, 4, 8, 16 sem az: itt a hányados állandó, ez mértani sorozat. Arról a 9.3-as videó szól.', show: sor('red', '✗', '2, 4, 8, 16, …   különbségek: 2, 4, 8   ⟶   <b>mértani</b> (9.3)') },
      { say: 'Ha képlettel adják meg a sorozatot, számold ki általánosan a következő tag és az előző különbségét! Az a n egyenlő 3n mínusz 7 esetén ez 3, minden n-re.',
        show: sor('green', '✓', `${a('n')} = 3n − 7:   ${a('n+1')} − ${a('n')} = 3(n + 1) − 7 − (3n − 7) = 3   ⟶   számtani, d = 3`) },
      { say: 'Az a n egyenlő n négyzet esetén viszont 2n plusz 1 jön ki. Ez függ n-től, tehát nem számtani.', show: sor('red', '✗', `${a('n')} = ${N('n')}:   ${a('n+1')} − ${a('n')} = 2n + 1   ⟶   függ n-től, <b>nem</b> számtani`) },
      { say: 'Az első néhány tag csak gyanút ad. A biztos döntéshez az általános különbség kell.', show: jegyzet('Pár tag csak gyanú: döntsd el az általános különbséggel!') },
    ] },
    // 5
    { kicker: 'Az n-edik tag', title: 'Bármelyik tag: az n-edik tag képlete', steps: [
      { say: 'Hogyan kapod meg a sorozat 100. tagját anélkül, hogy mind a 100-at felírnád? Számoljuk meg, hányszor adtuk hozzá a d-t!',
        show: telj(A.abra('k', SZ_KER, 'az első öt tag dobozokban')) },
      { say: 'Az első tagtól a másodikig egy lépés, onnan a harmadikig még egy, és így tovább. Az ötödik tagig összesen 4 lépés vezet, nem 5!',
        show: cs('k', { mutat: ['i0', 'i1', 'i2', 'i3', 'lep'] }) },
      { say: 'Ez a kerítésoszlop-elv: 5 oszlop között 4 rés van. Az n-edik tagig n mínusz 1 lépés vezet.', show: sor('purple', '1', `${a(2)} = ${a(1)} + d,   ${a(3)} = ${a(1)} + 2d,   ${a(4)} = ${a(1)} + 3d,   ${a(5)} = ${a(1)} + 4d`) },
      { say: 'Ebből jön a képlet: a n egyenlő a 1 plusz n mínusz 1-szer d.', show: eredmeny(`${a('n')} = ${a(1)} + (n − 1) · d`) },
      { say: 'Példa: ha az első tag 3, a differencia 4, akkor a 10. tag 3 plusz 9-szer 4, az 39.', show: sor('blue', '2', `${a(1)} = 3,  d = 4:   ${a(10)} = 3 + 9 · 4 = 39`) },
      { say: 'Gyors próba a képletre: n egyenlő 1-re a 1-et kell adnia. Ha valaki n-szer d-t ír, annál már az első tag is rossz.', show: jegyzet(`Próba: n = 1 → ${a(1)} + 0 · d = ${a(1)} ✓      a „${a(1)} + n · d” már itt elromlik!`) },
    ] },
    // 6
    { kicker: 'Az n-edik tag', title: 'Két tagból az egész sorozat', steps: [
      { say: 'Gyakori feladat: két tagot ismersz, és kell a differencia meg az első tag. Legyen a 4. tag 10, a 9. tag 25.',
        show: telj(A.abra('t', SZ_KET, 'a negyedik tag 10, a kilencedik 25, köztük négy ismeretlen tag')) },
      { say: 'A 4. tagtól a 9.-ig 5 lépés vezet. Ez az 5 lépés együtt 25 mínusz 10, vagyis 15.', show: cs('t', { mutat: ['i0+i1+i2+i3+i4', 'lep'] }) },
      { say: 'Egy lépés tehát 15 osztva 5-tel, d egyenlő 3. Általánosan: a tagok különbsége osztva a sorszámok különbségével.',
        show: sor('blue', '1', `d = ${tort(`${a(9)} − ${a(4)}`, '9 − 4')} = ${tort('25 − 10', '5')} = 3`) },
      { say: 'Az első tagot visszafelé lépkedve kapod: a 4. tagtól az elsőig 3 lépés visszafelé. 10 mínusz 9, az 1.', show: sor('green', '2', `${a(1)} = ${a(4)} − 3d = 10 − 9 = 1`) },
      { say: 'Nem kell mindig az első tagtól indulni! Bármelyik tagtól lépkedhetsz: a 12. tag a 9.-től 3 lépés, 25 plusz 9, az 34.',
        show: eredmeny(`${a('n')} = ${a('k')} + (n − k) · d          ${a(12)} = ${a(9)} + 3d = 34`) },
      { say: 'Ellenőrzés: 1-től 3-asával: 1, 4, 7, 10. A 4. tag valóban 10, és 5 lépéssel tovább 25.', show: sor('green', '✓', 'Ellenőrzés: 1, 4, 7, <b>10</b>, 13, 16, 19, 22, <b>25</b> ✓') },
    ] },
    // 7
    { kicker: 'Tulajdonság', title: 'Számtani közép: a középső tag az átlag', steps: [
      { say: 'Miért számtani a neve? Nézd: 7, valami, 19. Mennyi a középső tag?',
        show: telj(A.abra('m', SZ_KOZ, 'hét, ismeretlen, tizenkilenc')) },
      { say: 'A középső ugyanannyival nagyobb a 7-nél, mint amennyivel kisebb a 19-nél. Ezért pont a kettő átlaga: 7 plusz 19 osztva 2-vel, az 13.',
        show: sor('blue', '1', `${a(2)} = ${tort('7 + 19', '2')} = 13`) },
      { say: 'Ez a számtani közép tulajdonság: bármely tag a két szomszédjának átlaga.', show: eredmeny(`${a('n')} = ${tort(`${a('n−1')} + ${a('n+1')}`, '2')}`) },
      { say: 'Ugyanez igaz két, tőle egyenlő távolságra lévő tagra is. Ha a 3. és a 7. tagot ismered, az 5. a kettő átlaga.', show: sor('purple', '2', `${a(5)} = ${tort(`${a(3)} + ${a(7)}`, '2')}      ${a(3)} + ${a(9)} = ${a(5)} + ${a(7)}`) },
      { say: 'És egy trükk: ha három szomszédos tag összege adott, írd őket így: a mínusz d, a, a plusz d. Az összegük 3a, a középső azonnal kijön. Ha az összeg 36, a középső 12.',
        show: sor('green', '💡', 'három szomszédos tag:   a − d,  a,  a + d   ⟶   összeg: 3a      (36 ⟶ a = 12)') },
    ] },
    // 8
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Az a) részben egy számtani sorozat első tagja 4, a differenciája 7. Mennyi a 15. tag? A b) részben az 5. tag 23, a 12. tag 51. Mennyi a differencia és az első tag? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 1, html: `a)  ${a(1)} = 4,  d = 7.   ${a(15)} = ?\nb)  ${a(5)} = 23,  ${a(12)} = 51.   d = ?   ${a(1)} = ?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben a 15. tagig 14 lépés vezet: 4 plusz 14-szer 7, az 102.', show: sor('blue', 'a', `${a(15)} = 4 + 14 · 7 = 102`) },
      { say: 'A b) részben az 5. tagtól a 12.-ig 7 lépés: 51 mínusz 23 az 28, osztva 7-tel, d egyenlő 4. Az első tag: 23 mínusz 4-szer 4, az 7.', show: sor('green', 'b', `d = ${tort('51 − 23', '12 − 5')} = ${tort('28', '7')} = 4,      ${a(1)} = 23 − 4 · 4 = 7`) },
      { say: 'Ellenőrzés: 7 plusz 4-szer 4 az 23, 7 plusz 11-szer 4 az 51. Stimmel!', show: sor('green', '✓', `Ellenőrzés: ${a(5)} = 7 + 16 = 23 ✓      ${a(12)} = 7 + 44 = 51 ✓`) },
      { say: 'Ha az a) részben 109 jött ki, 15 lépéssel számoltál 14 helyett.', show: jegyzet('109? Ez a 15 · 7: a 15. tagig csak 14 lépés vezet!') },
    ] },
    // 9
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 1 + 2 + … + 100', steps: [
      { say: 'És itt a videó eleji kérdés! Mennyi 1-től 100-ig a számok összege? A kis Gauss ötlete: írd fel az összeget kétszer.',
        show: telj(A.abra('g', S.gauss(), 'egy plusz kettő, és így tovább százig')) },
      { say: 'Egyszer előre, alá pedig visszafelé: 100, 99, 98, és így tovább, egészen 1-ig.', show: cs('g', { mutat: ['vs+v'] }) },
      { say: 'Most add össze az egymás alatti számokat! 1 plusz 100 az 101. 2 plusz 99 az is 101. És a végén 100 plusz 1, megint 101.',
        show: cs('g', { mutat: ['k0+o0', 'k1+o1', 'o2+o3', 'o5+o6+o7', 'k8+o8'] }) },
      { say: 'Miért mindig 101? Mert felül eggyel nő a szám, alul eggyel csökken, így az összegük nem változik. 100 ilyen oszlop van, ez kétszer az összeg.',
        show: cs('g', { mutat: ['db'] }) },
      { say: 'Tehát 2S egyenlő 100-szor 101, az 10 100, és az összeg ennek a fele: 5050.', show: valasz('1 + 2 + 3 + … + 100 = <b>5050</b>') },
    ] },
    // 10
    { kicker: 'Az összeg', title: 'Az összegképlet: Gauss ötlete általánosan', steps: [
      { say: 'Ez minden számtani sorozatnál működik. Nézd a 2, 5, 8, 11, 14 tagokat oszlopokként!',
        show: [{ ...A.abra('o', S.oszlopok([2, 5, 8, 11, 14], { u: 20, bw: 90, sz: 560 }), 'öt oszlop: 2, 5, 8, 11, 14'), bal: true, w: 620 }, sor('blue', '1', `${Sn(5)} = 2 + 5 + 8 + 11 + 14`)] },
      { say: 'Fordítsuk a másolatukat fejjel lefelé, és tegyük rájuk! Minden oszlop együtt 16 magas: 2 plusz 14, 5 plusz 11, és így tovább.',
        show: [cs('o', { mutat: ['r', 'm'] }), sor('amber', '2', 'minden oszlop: 2 + 14 = 5 + 11 = 8 + 8 = 16')] },
      { say: 'Kész egy téglalap: 5 oszlop, mindegyik 16 magas. Ez kétszer az összeg, vagyis 80. Osztok 2-vel: az összeg 40.',
        show: [cs('o', { mutat: ['sz'] }), lev(`2 · ${Sn(5)}`, '5 · 16', ': 2', { tone: 'green' }), lev(Sn(5), '40', null, { tone: 'green' })] },
      { say: 'Általánosan: az első n tag összege az első és az utolsó tag átlaga, szorozva a tagok számával.', show: eredmeny(`${Sn('n')} = ${tort(`${a(1)} + ${a('n')}`, '2')} · n`) },
      { say: 'Ha az utolsó tagot nem ismered, írd be a helyére az n-edik tag képletét. Így kapod a második alakot, amiben csak a 1, d és n szerepel.',
        show: telj(kiemelt('blue', 'A két alak', `${Sn('n')} = ${tort(`${a(1)} + ${a('n')}`, '2')} · n          ${Sn('n')} = ${tort(`2${a(1)} + (n − 1)d`, '2')} · n`)) },
    ] },
    // 11
    { kicker: 'Az összeg', title: 'Melyik képlet, és hány tag?', steps: [
      { say: 'Mikor melyiket? Ha az utolsó tag megvan, az első alak a gyorsabb. Ha csak a 1 és d adott, a második egy lépésben adja.', show: sor('purple', '!', `${a('n')} ismert ⟶ 1. alak          csak ${a(1)} és d ⟶ 2. alak`) },
      { say: 'Példa: első tag 2, differencia 3, első 10 tag összege. A második alakkal: 4 plusz 27, az 31, osztva 2-vel, szorozva 10-zel: 155.', show: sor('blue', '1', `${Sn(10)} = ${tort('2 · 2 + 9 · 3', '2')} · 10 = ${tort('31', '2')} · 10 = 155`) },
      { say: 'Az első alakkal: a 10. tag 2 plusz 27, az 29. Az átlag 15,5, szorozva 10-zel, megint 155.', show: sor('green', '2', `${a(10)} = 29:   ${Sn(10)} = ${tort('2 + 29', '2')} · 10 = 155 ✓`) },
      { say: 'Ez egyben ellenőrzés is: az összeg osztva a tagok számával az átlag, és ennek az első és az utolsó tag között középen kell lennie. 15,5 éppen középen van 2 és 29 között.', show: sor('green', '✓', 'Ellenőrzés: átlag = 155 : 10 = 15,5 = (2 + 29) : 2 ✓') },
      { say: 'Vigyázz: az n mindig a tagok száma! Az 5. tagtól a 20.-ig nem 15, hanem 16 tag van: 20 mínusz 5, plusz 1.',
        show: jegyzet(`${a(5)} + ${a(6)} + … + ${a(20)}:   20 − 5 + 1 = <b>16 tag</b>, nem 15!`) },
    ] },
    // 12
    { kicker: 'Visszafelé', title: 'Ha az n az ismeretlen', steps: [
      { say: 'Sok feladat visszafelé kérdez: hányadik tag egy szám? Az első tag 3, a differencia 4. Tagja-e a 99?', show: sor('blue', '❓', `${a(1)} = 3,  d = 4:   tagja-e a 99?   és a 100?`) },
      { say: 'Írd be a képletbe: 3 plusz n mínusz 1-szer 4 egyenlő 99. Kivonok 3-at: n mínusz 1-szer 4 egyenlő 96.', show: [lev('3 + (n − 1) · 4', '99', '− 3', { tone: 'green' }), lev('(n − 1) · 4', '96', ': 4', { tone: 'green' })] },
      { say: 'Osztok 4-gyel: n mínusz 1 egyenlő 24. Hozzáadok 1-et: n egyenlő 25. A 99 a 25. tag.', show: [lev('n − 1', '24', '+ 1', { tone: 'green' }), lev('n', '25', 'a 25. tag ✓', { tone: 'green' })] },
      { say: 'Ugyanez a 100-ra: n mínusz 1-szer 4 egyenlő 97. Osztok 4-gyel, és hozzáadok 1-et: n egyenlő 25,25. Ez nem lehet sorszám, tehát a 100 nem tagja a sorozatnak.', show: [lev('3 + (n − 1) · 4', '100', '− 3', { uj: true, tone: 'red' }), lev('(n − 1) · 4', '97', ': 4,   majd + 1', { tone: 'red' }), lev('n', '25,25', 'nem egész: <b>nem tag</b>', { tone: 'red' })] },
    ] },
    // 13
    { kicker: 'Visszafelé', title: 'Ha az összeg adott, és az n kell', steps: [
      { say: 'Ha az összeg adott, másodfokú egyenlet jön. Első tag 5, differencia 2. Az első hány tag összege 192?', show: sor('blue', '❓', `${a(1)} = 5,  d = 2:   ${Sn('n')} = 192,   n = ?`) },
      { say: 'Beírom az adatokat a második alakba: 10 plusz n mínusz 1-szer 2, osztva 2-vel, szorozva n-nel, egyenlő 192. A tört egyszerűsítve n plusz 4.',
        show: [lev(`${tort('2 · 5 + (n − 1) · 2', '2')} · n`, '192', 'egyszerűsítés', { tone: 'purple' }), lev('(n + 4) · n', '192', 'zárójelbontás,  − 192', { tone: 'purple' })] },
      { say: 'Felbontom a zárójelet, és nullára rendezek: n négyzet plusz 4n mínusz 192 egyenlő nulla. Megoldóképlet: a gyökjel alatt 16 plusz 768, az 784, a gyöke 28.',
        show: [lev(`${N('n')} + 4n − 192`, '0', 'megoldóképlet', { tone: 'purple' }), lev('n<sub>1,2</sub>', `${tort('−4 ± √(16 + 768)', '2')} = ${tort('−4 ± 28', '2')}`, null, { tone: 'purple' })] },
      { say: 'A két gyök: 24 per 2, az 12, és mínusz 32 per 2, az mínusz 16. A mínusz 16 nem lehet tagszám, ezt le is kell írnod! Az első 12 tag összege 192.',
        show: [lev('n<sub>1</sub>', '12', null, { tone: 'purple' }), lev('n<sub>2</sub>', '−16', 'nem lehet tagszám', { tone: 'purple' }), sor('green', '✓', `Ellenőrzés: ${a(12)} = 27,   ${Sn(12)} = ${tort('5 + 27', '2')} · 12 = 192 ✓`)] },
    ] },
    // 14
    { kicker: 'Szöveges feladat', title: 'Székek a nézőtéren', steps: [
      { say: 'Egy nézőtéren 24 sor van. Az első sorban 18 szék áll, és minden további sorban 2-vel több. Hány szék van az utolsó sorban, és hány a nézőtéren összesen?',
        show: telj({ t: 'feladat', n: 0, szint: 1, html: 'Egy nézőtéren 24 sor van. Az első sorban 18 szék áll, minden további sorban 2-vel több, mint az előtte lévőben.\nHány szék van az utolsó sorban? Hány szék van összesen?' }) },
      { say: 'Az első lépés: észreveszed, hogy a sorok székszámai számtani sorozatot alkotnak. Első tag 18, differencia 2, 24 tag.', show: sor('blue', '1', `számtani sorozat:   ${a(1)} = 18,   d = 2,   n = 24`) },
      { say: 'Az utolsó sor egy tag: a 24. tag. 18 plusz 23-szor 2, az 64 szék.', show: sor('blue', '2', `utolsó sor = egy tag:   ${a(24)} = 18 + 23 · 2 = 64`) },
      { say: 'A nézőtér az összes sor együtt: ez az összeg. 18 plusz 64 az 82, a fele 41, szorozva 24-gyel: 984 szék.', show: sor('purple', '3', `összesen = összeg:   ${Sn(24)} = ${tort('18 + 64', '2')} · 24 = 41 · 24 = 984`) },
      { say: 'Ellenőrzés az átlaggal: egy sorban átlagosan 41 szék van, ez 18 és 64 között középen van. 24 sor, 984 szék.', show: valasz('az utolsó sorban <b>64</b> szék, összesen <b>984</b> szék') },
      { say: 'A kulcsszavak: „az utolsó sorban” egy tag, „összesen” az összeg. Ha összeget kérdeznek, és te csak egy tagot számolsz, a pontok nagy része elvész.',
        show: jegyzet('„a 24. sorban” ⟶ egy tag      „összesen”, „a nézőtéren” ⟶ összeg') },
    ] },
    // 15
    { kicker: 'Szöveges feladat', title: 'Edzésterv: hányadik napon?', steps: [
      { say: 'Réka futni kezd. Az első napon 3 kilométert fut, és minden nap fél kilométerrel többet. Hányadik napon fut először legalább 10 kilométert? És hányadik napon éri el az összesen 100 kilométert?',
        show: telj({ t: 'feladat', n: 0, szint: 2, html: 'Réka az első napon 3 km-t fut, és minden nap 0,5 km-rel többet, mint előző nap.\na) Hányadik napon fut először legalább 10 km-t?\nb) Hányadik napon éri el az addig lefutott táv összesen a 100 km-t?' }) },
      { say: 'Az a) rész egy napról szól, ez egy tag. 3 plusz n mínusz 1-szer 0,5 legalább 10. Kivonok 3-at: n mínusz 1-szer 0,5 legalább 7.',
        show: [lev('3 + (n − 1) · 0,5', '10', '− 3', { jel: '≥' }), lev('(n − 1) · 0,5', '7', ': 0,5', { jel: '≥' })] },
      { say: 'Osztok 0,5-del: n mínusz 1 legalább 14. Hozzáadok 1-et: n legalább 15. A 15. napon fut először legalább 10 kilométert.', show: [lev('n − 1', '14', '+ 1', { jel: '≥' }), lev('n', '15', 'a <b>15. napon</b>', { jel: '≥' })] },
    ] },
    // 16
    { kicker: 'Szöveges feladat', title: 'Edzésterv: a b) rész', steps: [
      { say: 'A b) rész az összesen lefutott táv, ez az összeg. Hat plusz n mínusz 1-szer 0,5, osztva 2-vel, szorozva n-nel, legalább 100. A számláló 0,5n plusz 5,5. Szorzok 4-gyel, hogy eltűnjön a tört és a tizedesvessző.',
        show: [lev(`${tort('6 + (n − 1) · 0,5', '2')} · n`, '100', 'összevonás', { jel: '≥', tone: 'purple' }), lev(`${tort('0,5n + 5,5', '2')} · n`, '100', '· 4', { jel: '≥', tone: 'purple' })] },
      { say: 'n plusz 11, szorozva n-nel, legalább 400. Zárójelbontás, és kivonok 400-at: n négyzet plusz 11n mínusz 400 legalább nulla.', show: [lev('(n + 11) · n', '400', 'zárójelbontás,  − 400', { jel: '≥', tone: 'purple' }), lev(`${N('n')} + 11n − 400`, '0', null, { jel: '≥', tone: 'purple' })] },
      { say: 'Az egyenlet pozitív gyöke: mínusz 11 plusz gyök alatt 121 plusz 1600, per 2, ez körülbelül 15,24. A sorszám egész, ezért a 16. napon éri el a 100 kilométert.', show: [lev('n<sub>1</sub>', `${tort('−11 + √(121 + 1600)', '2')} ≈ 15,24`, 'a pozitív gyök', { uj: true, tone: 'purple' }), sor('purple', '→', 'a legkisebb jó egész: n = 16')] },
      { say: 'Ellenőrizd a két szomszédos napra! A 15. napig 97,5 kilométer, ez még kevés. A 16. napig 108, ez már elég.',
        show: [sor('green', '✓', `${Sn(15)} = ${tort('3 + 10', '2')} · 15 = 97,5 < 100      ${Sn(16)} = ${tort('3 + 10,5', '2')} · 16 = 108 ≥ 100 ✓`), valasz('a) a <b>15.</b> napon      b) a <b>16.</b> napon')] },
    ] },
    // 17
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: n-szer d az n mínusz 1-szer d helyett. A 20. tagig csak 19 lépés vezet.', show: sor('red', '1', `${a(20)} = ${a(1)} + <b>19</b>d,   nem ${a(1)} + 20d`) },
      { say: 'A második: rossz tagszám. A 8. tagtól a 30.-ig 23 tag van, nem 22.', show: sor('red', '2', `${a(8)} + … + ${a(30)}:   30 − 8 + 1 = <b>23</b> tag`) },
      { say: 'A harmadik: összeg helyett egy tagot számolsz, vagy fordítva. Olvasd el még egyszer a kérdést!', show: sor('red', '3', '„összesen” ⟶ összeg,   „a 10. napon” ⟶ egy tag') },
      { say: 'A negyedik: elfogadod a negatív vagy a nem egész n-et. A tagszám csak pozitív egész lehet.', show: sor('red', '4', 'n = −16 vagy n = 25,25: <b>nem</b> lehet tagszám') },
      { say: 'Az ötödik: lemarad a 2-vel osztás az összegképletből. 1-től 40-ig az összeg 820, nem 1640.', show: sor('red', '5', `${Sn(40)} = ${tort('1 + 40', '2')} · 40 = 820,   nem 1640`) },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Most te jössz! Egy számtani sorozat első tagja 7, a differenciája 4. Az a) részben: hányadik tagja a 99? A b) részben: az első hány tag összege 525? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `${a(1)} = 7,  d = 4.\na)  Hányadik tagja a sorozatnak a 99?\nb)  Az első hány tag összege 525?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben: 7 plusz n mínusz 1-szer 4 egyenlő 99. Kivonok 7-et, aztán osztok 4-gyel: n mínusz 1 egyenlő 23.', show: [lev('7 + (n − 1) · 4', '99', '− 7'), lev('(n − 1) · 4', '92', ': 4'), lev('n − 1', '23', '+ 1')] },
      { say: 'Hozzáadok 1-et: n egyenlő 24. A 99 a 24. tag.', show: lev('n', '24', 'a 24. tag') },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2. b) megoldása', steps: [
      { say: 'A b) részben: 14 plusz n mínusz 1-szer 4, osztva 2-vel, szorozva n-nel, egyenlő 525. A tört egyszerűsítve 2n plusz 5.', show: [lev(`${tort('14 + (n − 1) · 4', '2')} · n`, '525', 'egyszerűsítés', { tone: 'purple' }), lev('(2n + 5) · n', '525', 'zárójelbontás,  − 525', { tone: 'purple' })] },
      { say: 'Zárójelbontás, és nullára rendezek: 2n négyzet plusz 5n mínusz 525 egyenlő nulla. Megoldóképlet: a gyökjel alatt 25 plusz 4200, az 4225, a gyöke 65.', show: [lev(`2${N('n')} + 5n − 525`, '0', 'megoldóképlet', { tone: 'purple' }), lev('n<sub>1,2</sub>', `${tort('−5 ± √(25 + 4200)', '4')} = ${tort('−5 ± 65', '4')}`, null, { tone: 'purple' })] },
      { say: 'A két gyök: n egyenlő 15, és mínusz 17,5. Ez utóbbi nem lehet tagszám.', show: [lev('n<sub>1</sub>', '15', null, { tone: 'purple' }), lev('n<sub>2</sub>', '−17,5', 'nem lehet tagszám', { tone: 'purple' })] },
      { say: 'Ellenőrzés: a 15. tag 63, 7 plusz 63 osztva 2-vel 35, szorozva 15-tel: 525.',
        show: [sor('green', '✓', `Ellenőrzés: ${a(15)} = 63,   ${Sn(15)} = ${tort('7 + 63', '2')} · 15 = 525 ✓`), valasz('a) a <b>24.</b> tag      b) az első <b>15</b> tag összege')] },
      { say: 'Ha a b) részben a 2-vel osztást elfelejtetted, rossz másodfokú egyenletet kaptál. Írd ki a képletet lépésenként!', show: jegyzet('Az összegképletben ott a 2-vel osztás: írd ki lépésenként!') },
    ] },
    // 20
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Számtani sorozat: minden tagból a következőt ugyanannak a d-nek a hozzáadásával kapod.', show: sor('blue', '1', `${a('n+1')} − ${a('n')} = d   (differencia)`) },
      { say: 'Az n-edik tag: a 1 plusz n mínusz 1-szer d. Két tagból: a tagok különbsége osztva a sorszámok különbségével.', show: sor('purple', '2', `${a('n')} = ${a(1)} + (n − 1)d          d = ${tort(`${a('m')} − ${a('k')}`, 'm − k')}`) },
      { say: 'A középső tag a két szomszéd átlaga.', show: sor('green', '3', `${a('n')} = ${tort(`${a('n−1')} + ${a('n+1')}`, '2')}`) },
      { say: 'Az összeg: az első és az utolsó tag átlaga, szorozva a tagok számával. Ez Gauss ötlete.', show: sor('amber', '4', `${Sn('n')} = ${tort(`${a(1)} + ${a('n')}`, '2')} · n = ${tort(`2${a(1)} + (n − 1)d`, '2')} · n`) },
      { say: 'Szöveges feladatnál először döntsd el: egy tag vagy az összeg? A következő videóban érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Egy tag vagy az összeg? Jöhetnek a feladatok! 💪') },
    ] },
  ],
};
