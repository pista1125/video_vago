// Érettségi · 5. Algebrai kifejezések · 5.2 Nevezetes azonosságok, szorzattá alakítás · FELADATMEGOLDÁS (középszint)
// Hivatalos (OH) érettségi feladatok (4 feladat, 19 pont), a pontozás a javítási-értékelési útmutatókból; két saját gyakorló feladat és a házi kihívás.
// Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 13.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
// széles bal oldalú levezetés (minden sorban ugyanakkora bal hasáb, így az egyenlőségjelek egymás alatt maradnak)
const SZ = (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:680px;white-space:nowrap">${b}</span>`, j, muv, o);
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;

module.exports = {
  id: 'erettsegi_5_2_nevezetes_azonossagok_feladatmegoldas',
  course: 'Érettségi · 5. Algebrai kifejezések',
  lesson: 'Nevezetes azonosságok – érettségi feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megismerted a nevezetes azonosságokat és a szorzattá alakítást. Most négy igazi érettségi feladaton gyakorolunk, ez 19 pont, és lesz két gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Két egymást követő egész szám négyzetének különbsége: 4 a négyzeten mínusz 3 a négyzeten az 7. 10 a négyzeten mínusz 9 a négyzeten az 19. Mindig a két szám összege jön ki? A választ a hatodik feladat után kapod meg.',
      show: [{ t: 'iras', text: '4² − 3² = 7', at: 0.2 }, { t: 'iras', text: '10² − 9² = 19', at: 0.4 }, { t: 'jel', text: '?', at: 0.7 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.55 }] },
    { say: 'Lesz kibontás, fejszámolás, szorzattá alakítás, és két egyenlet a második részből.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Kibontás, összevonás', szo: 'kibontás' }, { html: 'Fejszámolás', szo: 'fejszámolás' },
        { html: 'Szorzattá alakítás', szo: 'szorzattá' }, { html: 'Egyenletek', szo: 'egyenlet' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 5. Algebrai kifejezések · 5.2', title: 'Nevezetes azonosságok – érettségi feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Két azonosság egy kifejezésben', steps: [
      { say: 'A zárójelek felbontásával és összevonással hozd egyszerűbb alakra: a plusz b szorozva a mínusz b-vel, plusz 3b a négyzeten! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(1, 1, '2026. október · I. rész, 6. feladat', 2, `A zárójelek felbontásával és összevonással hozza egyszerűbb alakra az alábbi algebrai kifejezést!\n(a + b)(a − b) + ${N('(3b)')}`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az első szorzat az összeg és a különbség szorzata: a négyzet mínusz b négyzet. A második tagban a 3-at is négyzetre emeled: 9b négyzet.', show: sor('blue', '1', `(a + b)(a − b) = ${N('a')} − ${N('b')}          ${N('(3b)')} = 9${N('b')}`) },
      { say: 'Összevonva: mínusz b négyzet plusz 9b négyzet, az 8b négyzet.', show: [sor('green', '2', `${N('a')} − ${N('b')} + 9${N('b')} = ${N('a')} + 8${N('b')}`), sor('green', '✓', 'Próba: a = 2, b = 1 → régi alak: 12, új alak: 12 ✓')] },
      { say: 'Az eredmény a négyzet plusz 8b négyzet. Ez 2 pont.', show: valasz(`${N('a')} + 8${N('b')}          (2 pont)`) },
      { say: 'A tipikus hiba: 3b a négyzetet 3b négyzetnek írják, és a négyzet plusz 2b négyzet jön ki. A zárójel azt jelenti: a 3 is négyzetre emelődik!', show: jegyzet(`${N('(3b)')} = 9${N('b')}, nem 3${N('b')}!`) },
    ] },
    // 3
    { kicker: '2. feladat', title: 'Részletezve, lépésenként', steps: [
      { say: 'Bontsd fel a zárójeleket, és végezd el az összevonásokat: a plusz 1 szorozva a mínusz 1-gyel, plusz a plusz 4 a négyzeten. Részletezd a megoldást! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(2, 1, '2023. október · I. rész, 8. feladat', 3, `Bontsa fel a zárójeleket az alábbi kifejezésben, és végezze el a lehetséges összevonásokat! Megoldását részletezze!\n(a + 1)(a − 1) + ${N('(a + 4)')}`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az első tag: összeg szorozva különbséggel, a négyzet mínusz 1. A második: összeg négyzete. a négyzet, plusz 2-szer a-szor 4, az 8a, plusz 16.', show: sor('blue', '1', `(a + 1)(a − 1) = ${N('a')} − 1          ${N('(a + 4)')} = ${N('a')} + 8a + 16`) },
      { say: 'Összevonva: 2a négyzet plusz 8a plusz 15.', show: [sor('green', '2', `${N('a')} − 1 + ${N('a')} + 8a + 16 = <b>2${N('a')} + 8a + 15</b>`), sor('green', '✓', 'Próba: a = 2 → régi alak: 39, új alak: 39 ✓')] },
      { say: 'Ez 3 pont, és mindegyik lépés egy pont. Ezért kérik, hogy részletezd: ha csak a végeredményt írod le, és az hibás, semmit sem kapsz.', show: [pontok(`${N('a')} − 1: 1 pont + ${N('a')} + 8a + 16: 1 pont + 2${N('a')} + 8a + 15: 1 pont`)] },
      { say: 'A tipikus hiba itt is a kétszeres szorzat: aki a plusz 4 négyzetét a négyzet plusz 16-nak írja, annak 2a négyzet plusz 15 jön ki.', show: jegyzet(`${N('(a + 4)')} ≠ ${N('a')} + 16: lemaradt a 8a!`) },
    ] },
    // 4
    { kicker: '3. feladat', title: 'Fejszámolás azonossággal', steps: [
      { say: 'Számold ki fejben, nevezetes azonosság segítségével: 98-szor 102, és 997 a négyzeten! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(3, 1, 'Gyakorló feladat', null, `Számítsd ki fejben, nevezetes azonosság segítségével!      a)  98 · 102          b)  ${N('997')}`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'A 98 és a 102 a 100 két oldalán van: 100 mínusz 2 és 100 plusz 2. 10 ezer mínusz 4, az 9996.', show: [lev('98 · 102', '(100 − 2)(100 + 2)'), lev('', `${N('100')} − ${N('2')}`), lev('', '10 000 − 4 = 9996')] },
      { say: 'A 997 az ezer mínusz 3. Különbség négyzete: egymillió, mínusz 2-szer ezerszer 3, az 6000, plusz 9.', show: [lev(N('997'), N('(1000 − 3)'), null, { uj: true }), lev('', `${N('1000')} − 2 · 1000 · 3 + ${N('3')}`), lev('', '1 000 000 − 6000 + 9 = 994 009')] },
      { say: 'Az eredmények: 9996 és 994 009.', show: valasz(`98 · 102 = <b>9996</b>          ${N('997')} = <b>994 009</b>`) },
      { say: 'A b) részben vigyázz: a mínusz 6000 után plusz 9 jön, nem mínusz 9!', show: jegyzet('A b² mindig plusz: + 9, nem − 9!') },
    ] },
    // 5
    { kicker: '4. feladat', title: 'Szorzattá alakítás', steps: [
      { say: 'Alakítsd szorzattá: 3x a köbön mínusz 12x, és 4x négyzet mínusz 12x plusz 9! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(4, 2, 'Gyakorló feladat', null, `Alakítsd szorzattá!\na)  3${K('x', 3)} − 12x          b)  4${N('x')} − 12x + 9`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az a) részben először kiemelünk: a 3x minden tagban benne van. Marad x négyzet mínusz 4, ami két négyzet különbsége.', show: sor('blue', 'a', `3${K('x', 3)} − 12x = 3x(${N('x')} − 4) = 3x(x − 2)(x + 2)`) },
      { say: 'A b) részben nincs mit kiemelni, de három tag van. Az első 2x négyzete, az utolsó 3 négyzete, a középső 2-szer 2x-szer 3, vagyis 12x. Teljes négyzet, mínusszal.', show: sor('purple', 'b', `4${N('x')} − 12x + 9 = ${N('(2x)')} − 2 · 2x · 3 + ${N('3')} = ${N('(2x − 3)')}`) },
      { say: 'Próba x egyenlő 3-mal az a) részre: a régi alak 81 mínusz 36, az 45. Az új alak 9-szer 1-szer 5, az is 45.', show: sor('green', '✓', 'Próba: x = 3 → régi alak: 45, új alak: 45 ✓') },
      { say: 'Ha az a) részben a 3x kiemelése után megálltál, csak félig alakítottad szorzattá. Nézz bele a zárójelbe!', show: jegyzet(`3x(${N('x')} − 4) még nem a vége: az ${N('x')} − 4 tovább bomlik!`) },
    ] },
    // 6
    { kicker: '5. feladat', title: 'Egyenlet: először kibontás', steps: [
      { say: 'Oldd meg az egyenletet a valós számok halmazán: x plusz 4 a négyzeten, plusz x plusz 1 szorozva x plusz 2-vel, egyenlő 9! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(5, 2, '2021. május · II. rész, 13. a)', 6, `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${N('(x + 4)')} + (x + 1) · (x + 2) = 9`)), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Az első lépés: bontsuk fel a zárójeleket! x plusz 4 a négyzeten az x négyzet plusz 8x plusz 16.', show: sor('blue', '1', `${N('(x + 4)')} = ${N('x')} + 8x + 16`) },
      { say: 'A szorzatban minden tagot minden taggal: x négyzet, plusz 2x, plusz x, plusz 2. Ez x négyzet plusz 3x plusz 2.', show: sor('blue', '2', `(x + 1)(x + 2) = ${N('x')} + 2x + x + 2 = ${N('x')} + 3x + 2`) },
      { say: 'Írjuk be ezeket az egyenletbe! x négyzet plusz 8x plusz 16, plusz x négyzet plusz 3x plusz 2, egyenlő 9.', show: [SZ(`${N('(x + 4)')} + (x + 1)(x + 2)`, '9', 'zárójelbontás'), SZ(`${N('x')} + 8x + 16 + ${N('x')} + 3x + 2`, '9', 'összevonás')] },
      { say: 'Összevonás után: 2x négyzet plusz 11x plusz 18 egyenlő 9. Mindkét oldalból kivonunk 9-et, így nullára rendeztük: 2x négyzet plusz 11x plusz 9 egyenlő nulla. Ez már egy másodfokú egyenlet.', show: [SZ(`2${N('x')} + 11x + 18`, '9', '− 9'), SZ(`2${N('x')} + 11x + 9`, '0')] },
      { say: 'A tipikus hiba: az x plusz 1-szer x plusz 2 szorzatból lemarad a 3x, és csak x négyzet plusz 2 marad. Minden tagot minden taggal!', show: jegyzet(`(x + 1)(x + 2) ≠ ${N('x')} + 2: minden tagot minden taggal!`) },
    ] },
    // 7
    { kicker: '5. feladat', title: '5. megoldás: megoldóképlet és ellenőrzés', steps: [
      { say: 'A másodfokú egyenlet megoldóképletét itt csak használjuk; a 6.3-as videó részletesen megtanítja. a egyenlő 2, b egyenlő 11, c egyenlő 9. Behelyettesítve: mínusz 11 plusz-mínusz gyök alatt 121 mínusz 4-szer 2-szer 9, osztva 2-szer 2-vel.',
        show: [lev(`2${N('x')} + 11x + 9`, '0', 'megoldóképlet'), lev('x<sub>1,2</sub>', tort('−11 ± √(121 − 4 · 2 · 9)', '2 · 2'))] },
      { say: 'A gyök alatt 121 mínusz 72, az 49. A gyöke 7.', show: lev('x<sub>1,2</sub>', tort('−11 ± √49', '4')) },
      { say: 'A két gyök: mínusz 11 plusz 7, osztva 4-gyel, az mínusz 1. És mínusz 11 mínusz 7, osztva 4-gyel, az mínusz 4,5.', show: [lev('x<sub>1</sub>', `${tort('−11 + 7', '4')} = −1`), lev('x<sub>2</sub>', `${tort('−11 − 7', '4')} = −4,5`)] },
      { say: 'Ellenőrzés! x egyenlő mínusz 1-nél: 3 a négyzeten 9, a szorzat 0-szor 1, az 0. Összesen 9. x egyenlő mínusz 4,5-nél: 0,25 plusz 8,75, az is 9.', show: sor('green', '✓', 'Ellenőrzés: x = −1 → 9 + 0 = 9 ✓      x = −4,5 → 0,25 + 8,75 = 9 ✓') },
      { say: 'A megoldások: mínusz 1 és mínusz 4,5.', show: valasz('x = <b>−1</b>   vagy   x = <b>−4,5</b>') },
      { say: 'Ez 6 pont: a kibontás 2, a nullára rendezés 1, a két gyök 2, az ellenőrzés 1. Az ellenőrzésért külön pont jár, ne hagyd ki!', show: telj(pontok(`kibontás 2 + 2${N('x')} + 11x + 9 = 0: 1 + két gyök 2 + ellenőrzés 1`)) },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Két egymást követő egész szám', steps: [
      { say: 'Két egymást követő egész szám négyzetének összege 10 513. Melyik ez a két szám? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
        show: [telj(feladat(6, 3, '2022. október · II. rész, 13. b)', 8, 'Két egymást követő egész szám négyzetének összege <b>10 513</b>. Melyik ez a két szám?')), telj({ ...SZUNET().show, eltunik: true })] },
      { say: 'Legyen x a kisebb szám. Akkor a nagyobb x plusz 1. A négyzeteik összege 10 513.', show: [sor('blue', '•', 'a két szám:   x   és   x + 1'), lev(`${N('x')} + ${N('(x + 1)')}`, '10 513', 'zárójelbontás')] },
      { say: 'Bontsuk ki az összeg négyzetét: x négyzet plusz 2x plusz 1. Mindkét oldalból kivonunk 10 513-at.', show: lev(`${N('x')} + ${N('x')} + 2x + 1`, '10 513', '− 10 513') },
      { say: 'Összevonva: 2x négyzet plusz 2x mínusz 10 512 egyenlő nulla. Osszuk el 2-vel, így kisebb számokkal dolgozunk: x négyzet plusz x mínusz 5256 egyenlő nulla.', show: [lev(`2${N('x')} + 2x − 10 512`, '0', ': 2'), lev(`${N('x')} + x − 5256`, '0')] },
    ] },
    // 9
    { kicker: '6. feladat', title: '6. megoldás: megoldóképlet', steps: [
      { say: 'Jöhet a megoldóképlet: a egyenlő 1, b egyenlő 1, c egyenlő mínusz 5256. Mínusz 1 plusz-mínusz gyök alatt 1 plusz 4-szer 5256, osztva 2-vel.', show: [lev(`${N('x')} + x − 5256`, '0', 'megoldóképlet'), lev('x<sub>1,2</sub>', tort('−1 ± √(1 + 4 · 5256)', '2'))] },
      { say: 'A gyök alatt 21 025 áll, a gyöke 145.', show: [lev('x<sub>1,2</sub>', tort('−1 ± √21 025', '2')), lev('x<sub>1,2</sub>', tort('−1 ± 145', '2'))] },
      { say: 'Az egyik gyök 144 per 2, az 72. A másik mínusz 146 per 2, az mínusz 73.', show: [lev('x<sub>1</sub>', `${tort('−1 + 145', '2')} = 72`), lev('x<sub>2</sub>', `${tort('−1 − 145', '2')} = −73`)] },
    ] },
    // 10
    { kicker: '6. feladat', title: '6. megoldás: két számpár', steps: [
      { say: 'Két gyököt kaptunk, és mindkettő egész szám. Ha a kisebb szám 72, a nagyobb 73.', show: sor('blue', '1', 'x = 72   ⟶   72 és 73') },
      { say: 'Ha a kisebb szám mínusz 73, a nagyobb mínusz 72. Ez is jó, hiszen negatív szám négyzete is pozitív!', show: sor('purple', '2', 'x = −73   ⟶   −73 és −72') },
      { say: 'Ellenőrzés: 72 a négyzeten 5184, 73 a négyzeten 5329. Az összegük 10 513.', show: sor('green', '✓', `Ellenőrzés: ${N('72')} + ${N('73')} = 5184 + 5329 = 10 513 ✓`) },
      { say: 'A két szám a 72 és a 73, vagy a mínusz 73 és a mínusz 72.', show: valasz('<b>72 és 73</b>,   vagy   <b>−73 és −72</b>') },
      { say: 'Ez 8 pont. A negatív számpár elhagyása 1 pontba kerül. Ha próbálgatással találod meg, azért is jár pont, de a teljes pontszámhoz meg kell indokolni, hogy nincs más megoldás.',
        show: telj(pontok('egyenlet 1 + kibontás 1 + nullára rendezés 1 + gyökök 2 + 72 és 73: 1 + −73 és −72: 1 + ellenőrzés 1')) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Két egymást követő egész szám négyzetének különbsége mindig a két szám összege?', show: sor('blue', '❓', `${N('4')} − ${N('3')} = 7 = 4 + 3          ${N('10')} − ${N('9')} = 19 = 10 + 9`) },
      { say: 'Írjuk fel betűkkel! Legyen a kisebb n, a nagyobb n plusz 1. n plusz 1 a négyzeten, mínusz n a négyzeten. Kibontva n négyzet plusz 2n plusz 1, mínusz n négyzet.', show: lev(`${N('(n + 1)')} − ${N('n')}`, `${N('n')} + 2n + 1 − ${N('n')}`, 'összevonás') },
      { say: 'Az n négyzetek kiesnek, marad 2n plusz 1. Ez pedig éppen n plusz n plusz 1, a két szám összege!', show: [lev('', '2n + 1'), lev('', 'n + (n + 1)', 'a két szám összege')] },
      { say: 'Tehát igen: mindig a két szám összege jön ki. Két példa még nem bizonyítás, a betűs számolás az!', show: valasz(`${N('(n + 1)')} − ${N('n')} = n + (n + 1)   <b>mindig</b>`) },
      { say: 'Ugyanezt két négyzet különbségével is megkapod: a különbség 1, az összeg 2n plusz 1, a szorzatuk 2n plusz 1.', show: jegyzet(`Gyorsabban: ${N('(n + 1)')} − ${N('n')} = (n + 1 − n)(n + 1 + n) = 1 · (2n + 1)`) },
    ] },
    // 12
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Az egész tagot emeld négyzetre: 3b a négyzeten 9b négyzet.', show: sor('blue', '1', `${N('(3b)')} = 9${N('b')}      ${N('(a + 4)')} = ${N('a')} + <b>8a</b> + 16`) },
      { say: 'Ha azt kérik, hogy részletezd, írd le a köztes lépéseket: azokra is jár pont.', show: sor('purple', '2', '„Megoldását részletezze!” ⟶ minden lépésre pont jár') },
      { say: 'Egyenletnél az első lépés a kibontás, aztán nullára rendezel, és a végén ellenőrzöl. Az ellenőrzés is egy pont!', show: sor('green', '3', 'egyenlet: kibontás ⟶ nullára rendezés ⟶ megoldóképlet ⟶ <b>ellenőrzés</b>') },
      { say: 'Szöveges feladatnál gondolj a negatív megoldásra is!', show: sor('red', '4', 'egész szám lehet <b>negatív</b> is!') },
    ] },
    // 13
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: négy érettségi feladat, 19 pont, és két gyakorló feladat! Jöjjön a házi kihívás: igazold, hogy x plusz 3 a négyzeten mínusz x mínusz 3 a négyzeten egyenlő 12x!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: 'Gyakorló feladat', html: `Igazold, hogy minden valós x-re\n${N('(x + 3)')} − ${N('(x − 3)')} = 12x.` } },
      { say: 'Segítség: bontsd ki mindkét négyzetet, és a másodikat tedd zárójelbe, mielőtt kivonod! Vagy lásd meg benne a két négyzet különbségét.', show: jegyzet(`Tipp: ${N('A')} − ${N('B')} = (A − B)(A + B)`) },
      { say: 'Ezzel a nevezetes azonosságok a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a nevezetes azonosságok! 💪') },
    ] },
  ],
};
