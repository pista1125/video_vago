// Érettségi · 9. Sorozatok · 9.4 Számtani és mértani sorozat együtt · EMELT SZINTŰ FELADATMEGOLDÁS
// Két hivatalos (OH) emelt szintű feladat (2025. május, 1. b), 7 pont; 2026. október, 8. a), 8 pont; a pontozás a javítási-értékelési
// útmutatók első megoldásából), négy saját, emelt szintű gyakorló feladat és a házi kihívás. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 22.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const b = (i) => `b<sub>${i}</sub>`;
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

module.exports = {
  id: 'erettsegi_9_4_emelt_vegyes_sorozatok_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'Számtani és mértani sorozat együtt – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megnézted a vegyes sorozatfeladatok emelt szintű eszközeit. Most két igazi érettségi feladat és négy gyakorló feladat jön.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Írj a 3 és a 25 közé két számot úgy, hogy az első három szám számtani, az utolsó három mértani sorozatot alkosson! Két megoldás van.',
      show: [{ t: 'iras', text: '3,  ?,  ?,  25', at: 0.25 }, { t: 'iras', text: 'számtani … mértani', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ez egyben az első feladat. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz négy szám lánca, módosított tagok, kiemelt tagok, logaritmus, két sorozat egyszerre és paraméter.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Két érettségi feladat', szo: 'négy szám' }, { html: 'Kiemelt tagok', szo: 'kiemelt' },
        { html: 'Logaritmus', szo: 'logaritmus' }, { html: 'Paraméter', szo: 'paraméter' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.4', title: 'Számtani és mértani sorozat együtt – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Érettségi feladat: négy szám', steps: [
      KARTYA('Az első feladat 2025 májusából való, 7 pontért, és ez a videó eleji kérdés is. Négy szám közül az első három egy számtani, az utolsó három egy mértani sorozat egymást követő három tagja. Az első szám a 3, a negyedik a 25. Határozd meg a másik két számot!', 1, 1, '2025. május · emelt, I. rész, 1. b)', 7,
        'Négy szám közül az első három szám egy számtani, az utolsó három szám pedig egy mértani sorozat egymást követő három tagja. Az első szám a 3, a negyedik szám a 25.\nb) Határozza meg a másik két számot!'),
      { say: 'Az ötlet: egy ismeretlen elég. Legyen d a számtani sorozat különbsége, akkor a négy szám 3, 3 plusz d, 3 plusz 2d, 25.',
        show: kiemelt('amber', 'Ötlet', 'négy szám:   <b>3,   3 + d,   3 + 2d,   25</b>') },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Az utolsó három mértani, ezért a középső négyzete a két szélső szorzata: 3 plusz 2d a négyzeten egyenlő 25-ször 3 plusz d.',
        show: lev(N('(3 + 2d)'), '25(3 + d)', 'zárójelbontás') },
      { say: 'Kibontva 9 plusz 12d plusz 4d négyzet egyenlő 75 plusz 25d. Kivonok 75-öt és 25d-t: 4d négyzet mínusz 13d mínusz 66 egyenlő 0.',
        show: [lev(`9 + 12d + 4${N('d')}`, '75 + 25d', '− 75 − 25d'), lev(`4${N('d')} − 13d − 66`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképletben a gyökjel alatt 169 plusz 1056 áll, az 1225, a gyöke 35. d egyenlő 13 plusz-mínusz 35, per 8. Tehát d egyenlő 6, vagy d egyenlő mínusz 2,75.',
        show: [lev('d<sub>1,2</sub>', `${tort('13 ± √(169 + 1056)', '8')} = ${tort('13 ± 35', '8')}`), lev('d<sub>1</sub>', '6'), lev('d<sub>2</sub>', '−2,75')] },
      { say: 'd egyenlő 6-nál a két szám 9 és 15. d egyenlő mínusz 2,75-nél 0,25 és mínusz 2,5.',
        show: sor('purple', '•', 'd = 6:   3, 9, 15, 25          d = −2,75:   3;  0,25;  −2,5;  25') },
      { say: 'Ellenőrzés: 3, 9, 15 számtani, 9, 15, 25 mértani, a hányados öt harmad. A másiknál 0,25, mínusz 2,5, 25 mértani, a hányados mínusz 10.',
        show: ELL('9, 15, 25 (q = 5/3) ✓      0,25;  −2,5;  25 (q = −10) ✓') },
    ] },
    // 4
    { kicker: '1. feladat', title: '1. válasz és pontozás', steps: [
      { say: 'A válasz: a két szám 9 és 15, vagy 0,25 és mínusz 2,5.', show: valasz('<b>9 és 15</b>     vagy     <b>0,25 és −2,5</b>') },
      { say: 'A pontozás: a négy szám felírása 1 pont, a mértani feltétel 1, a rendezett másodfokú egyenlet 2, a két gyök 1, a két számpár 1, és az ellenőrzés 1. Összesen 7 pont.',
        show: pontok('felírás 1 + mértani feltétel 1 + 4d² − 13d − 66 = 0: 2 + gyökök 1 + a két számpár 1 + ellenőrzés 1 = 7 pont') },
      { say: 'A tipikus hiba: a negatív hányados miatt valaki eldobja a második megoldást. Pedig a feladat nem kért pozitív számokat, a mínusz 10 hányados is jó!',
        show: jegyzet('A q = −10 is jó: a feladat nem kért pozitív számokat!') },
      { say: 'A feladat a) része egy egyenletrendszer volt, azt a 6.2-es emelt videóban már láttad.', show: sor('blue', '↗', 'a) rész (cipőárak): 6.2 emelt feladatmegoldó videó') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Érettségi feladat: módosított tagok', steps: [
      KARTYA('A második 2026 októberéből való, 8 pontért. Egy számtani sorozat első három tagjának összege 39. Ha az első és a második tagból is kivonunk 1-et, a harmadikhoz pedig hozzáadunk 1-et, egy mértani sorozat három egymást követő tagját kapjuk. Határozd meg a számtani sorozat első három tagját!', 2, 2, '2026. október · emelt, II. rész, 8. a)', 8,
        'Egy számtani sorozat első három tagjának összege 39. Ha az első tagból és a második tagból is kivonunk 1-et, a harmadikhoz pedig hozzáadunk 1-et, akkor egy mértani sorozat három egymást követő tagját kapjuk.\na) Határozza meg a számtani sorozat első három tagját!'),
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Jelöljük a középső tagot a 2-vel: a 1 egyenlő a 2 mínusz d, a 3 egyenlő a 2 plusz d. Az összegben a d kiesik: 3a 2 egyenlő 39. Osztok 3-mal: a 2 egyenlő 13.',
        show: [lev(`${a(1)} + ${a(2)} + ${a(3)}`, '39', `${a(1)} = ${a(2)} − d,   ${a(3)} = ${a(2)} + d`), lev(`3${a(2)}`, '39', ': 3'), lev(a(2), '13')] },
      { say: 'A mértani sorozat tagjai: 12 mínusz d, 12, és 14 plusz d. Figyeld: a harmadikhoz hozzáadunk!', show: sor('blue', '•', 'mértani:   12 − d,   12,   14 + d') },
      { say: 'A mértani tulajdonság: 12 mínusz d szorozva 14 plusz d egyenlő 144. Kibontva 168 mínusz 2d mínusz d négyzet egyenlő 144. Mindent a jobb oldalra rendezek: 0 egyenlő d négyzet plusz 2d mínusz 24.',
        show: [lev('(12 − d)(14 + d)', N('12'), 'zárójelbontás', { tone: 'purple' }), lev(`168 − 2d − ${N('d')}`, '144', `+ ${N('d')} + 2d − 168`, { tone: 'purple' }), lev('0', `${N('d')} + 2d − 24`, 'megoldóképlet', { tone: 'purple' })] },
    ] },
    // 7
    { kicker: '2. feladat', title: '2. megoldás: a két sorozat', steps: [
      { say: 'A gyökjel alatt 4 plusz 96, az 100, a gyöke 10. A gyökök: d egyenlő 4, ekkor a tagok 9, 13, 17. És d egyenlő mínusz 6, ekkor 19, 13, 7.',
        show: [lev('d<sub>1,2</sub>', `${tort('−2 ± √(4 + 96)', '2')} = ${tort('−2 ± 10', '2')}`, null, { tone: 'purple' }), lev('d<sub>1</sub>', '4', 'a tagok:  9, 13, 17', { tone: 'purple' }), lev('d<sub>2</sub>', '−6', 'a tagok:  19, 13, 7', { tone: 'purple' })] },
      { say: 'Ellenőrzés: az első esetben a módosított számok 8, 12, 18, a hányados 1,5. A másodikban 18, 12, 8, a hányados kétharmad.',
        show: ELL('8, 12, 18 (q = 1,5) ✓      18, 12, 8 (q = 2/3) ✓') },
    ] },
    // 8
    { kicker: '2. feladat', title: '2. válasz és pontozás', steps: [
      { say: 'A válasz: 9, 13, 17, vagy 19, 13, 7.', show: valasz('<b>9, 13, 17</b>     vagy     <b>19, 13, 7</b>') },
      { say: 'A pontozás: a jelölés 1 pont, az a 2 egyenlő 13 1, a mértani tagok felírása 1, a mértani feltétel 1, a másodfokú egyenlet 1, a két megoldás 1-1, és az ellenőrzés 1. Összesen 8 pont.',
        show: pontok('jelölés 1 + a₂ = 13: 1 + mértani tagok 1 + feltétel 1 + d² + 2d − 24 = 0: 1 + két megoldás 1 + 1 + ellenőrzés 1 = 8 pont') },
      { say: 'Az útmutató szerint a jelölés pontja akkor is jár, ha a gondolat csak a megoldásból derül ki. A tipikus hiba itt a 14 plusz d helyett 12 plusz d: a harmadik taghoz hozzáadunk, nem kivonunk!',
        show: jegyzet('A harmadik tag + 1: 13 + d + 1 = 14 + d, nem 12 + d!') },
      { say: 'A b) rész egy szabályos háromszögről szól, azt a 9.2-es emelt videóban találod.', show: sor('blue', '↗', 'b) rész (szabályos háromszög): 9.2 emelt feladatmegoldó videó') },
    ] },
    // 9
    { kicker: '3. feladat', title: 'Kiemelt tagok és összehasonlítás', steps: [
      KARTYA('Gyakorló feladat. Egy nem állandó számtani sorozat első, második és ötödik tagja ebben a sorrendben mértani sorozatot alkot, és összegük 26. a) Mennyi az első tag és a különbség? b) Mennyi az első 20 tag összege? c) Melyik az a legkisebb n, amelyre a 2, 6, 18 kezdetű mértani sorozat n-edik tagja nagyobb a számtani sorozat első n tagjának összegénél?', 3, 2, GY, null,
        `Egy nem állandó (${a('n')}) számtani sorozat 1., 2. és 5. tagja ebben a sorrendben mértani sorozatot alkot, és ${a(1)} + ${a(2)} + ${a(5)} = 26.\na) Határozd meg a sorozat első tagját és különbségét!\nb) Mennyi a sorozat első 20 tagjának összege?\nc) Legyen ${b('n')} = 2 · 3<sup>n−1</sup>. Melyik a legkisebb n pozitív egész, amelyre ${b('n')} nagyobb, mint az (${a('n')}) első n tagjának összege?`),
    ] },
    // 10
    { kicker: '3. feladat', title: '3. megoldás: a) a mértani feltétel', steps: [
      { say: 'A mértani feltétel: a 1 plusz d a négyzeten egyenlő a 1-szer a 1 plusz 4d. Kibontom, és kivonok a 1 négyzetet meg 4a 1 d-t: d négyzet mínusz 2a 1 d egyenlő 0. Kiemelek d-t. Nem állandó a sorozat, d nem 0, így d egyenlő 2a 1.',
        show: [lev(N(`(${a(1)} + d)`), `${a(1)}(${a(1)} + 4d)`, 'zárójelbontás'), lev(`${N(a(1))} + 2${a(1)}d + ${N('d')}`, `${N(a(1))} + 4${a(1)}d`, `− ${N(a(1))} − 4${a(1)}d`), lev(`${N('d')} − 2${a(1)}d`, '0', 'd kiemelése'), lev(`d(d − 2${a(1)})`, '0', 'd ≠ 0'), lev('d', `2${a(1)}`)] },
      { say: 'Ekkor a 2 egyenlő 3a 1, a 5 egyenlő 9a 1. Az összeg 13a 1 egyenlő 26. Osztok 13-mal: a 1 egyenlő 2, és d egyenlő 4. A kiemelt tagok 2, 6, 18.',
        show: [lev(`${a(1)} + 3${a(1)} + 9${a(1)}`, '26', 'összevonás', { uj: true, tone: 'green' }), lev(`13${a(1)}`, '26', ': 13', { tone: 'green' }), lev(a(1), '2', 'd = 4;    2, 6, 18 (q = 3) ✓', { tone: 'green' })] },
    ] },
    // 11
    { kicker: '3. feladat', title: '3. megoldás: b) és c)', steps: [
      { say: 'A b) rész: a 20 egyenlő 2 plusz 19-szer 4, az 78. Az összeg 2 plusz 78, per 2, szorozva 20-szal: 800.', show: [lev(a(20), '2 + 19 · 4 = 78', 'b)', { tone: 'purple' }), lev('S<sub>20</sub>', `${tort('2 + 78', '2')} · 20 = 800`, null, { tone: 'purple' })] },
      { say: 'A c) részhez az n-edik összeg: a n egyenlő 4n mínusz 2, így az első n tag összege 2 plusz 4n mínusz 2, per 2, szorozva n-nel, vagyis 2n négyzet. A feltétel: 2-szer 3 az n mínusz egyediken nagyobb, mint 2n négyzet. Osztok 2-vel.',
        show: [lev('S<sub>n</sub>', `${tort('2 + (4n − 2)', '2')} · n = 2${N('n')}`, 'c)', { uj: true }), lev('2 · 3<sup>n−1</sup>', `2${N('n')}`, ': 2', { jel: '&gt;' }), lev('3<sup>n−1</sup>', N('n'), null, { jel: '&gt;' })] },
      { say: 'Próbálgatunk: n egyenlő 1, 2, 3-nál nem teljesül, 3-nál éppen egyenlő, 9 és 9. n egyenlő 4-nél 27 nagyobb 16-nál.',
        show: sor('green', '•', 'n = 1: 1 > 1 ✗    n = 2: 3 > 4 ✗    n = 3: 9 > 9 ✗    n = 4: 27 > 16 ✓') },
      { say: 'A válasz: a 1 egyenlő 2, d egyenlő 4; az összeg 800; és n egyenlő 4. Vigyázz, a 3 a 3-nál egyenlőség van, nem nagyobb!',
        show: valasz(`a) ${a(1)} = <b>2</b>, d = <b>4</b>      b) <b>800</b>      c) n = <b>4</b>`) },
    ] },
    // 12
    { kicker: '4. feladat', title: 'Logaritmus és szorzat', steps: [
      KARTYA('Gyakorló feladat. Egy pozitív tagú mértani sorozat tagjaiból képezzük a b n egyenlő 3-as alapú log a n sorozatot. a) Igazold, hogy b n számtani! b) b 1-től b 9-ig az összeg 27, és a 3 plusz a 4 egyenlő 12. Mennyi a 1 és q? c) Mennyi az első 9 tag szorzata?', 4, 3, GY, null,
        `Egy pozitív tagú (${a('n')}) mértani sorozat tagjaiból képezzük a ${b('n')} = log<sub>3</sub> ${a('n')} sorozatot.\na) Igazold, hogy (${b('n')}) számtani sorozat!\nb) Tudjuk, hogy ${b(1)} + ${b(2)} + … + ${b(9)} = 27 és ${a(3)} + ${a(4)} = 12. Határozd meg ${a(1)}-et és q-t!\nc) Add meg az ${a(1)} · ${a(2)} · … · ${a(9)} szorzatot 3 hatványaként!`),
    ] },
    // 13
    { kicker: '4. feladat', title: '4. megoldás: a) és a középső tag', steps: [
      { say: 'Az a) rész: a tagok pozitívak, így q is pozitív. Két szomszédos b különbsége a hányados logaritmusa, log 3 q, ami n-től független. Tehát számtani, a különbsége log 3 q.',
        show: sor('blue', 'a', `${b('n+1')} − ${b('n')} = log<sub>3</sub> (${a('n+1')}/${a('n')}) = log<sub>3</sub> q   – állandó  ⟶  számtani`) },
      { say: 'A b) rész: kilenc tag összege a középső tag kilencszerese: 9-szer b 5 egyenlő 27. Osztok 9-cel: b 5 egyenlő 3. Ez a hármas alapú logaritmusa a 5-nek, tehát a 5 egyenlő 3 a harmadikon, 27.',
        show: [lev(`9 · ${b(5)}`, '27', 'b)   : 9', { tone: 'purple' }), lev(b(5), '3', `${b(5)} = log<sub>3</sub> ${a(5)}`, { tone: 'purple' }), lev(a(5), '3<sup>3</sup> = 27', null, { tone: 'purple' })] },
    ] },
    // 14
    { kicker: '4. feladat', title: '4. megoldás: b) a hányados', steps: [
      { say: 'Ebből a 4 egyenlő 27 per q, a 3 egyenlő 27 per q négyzet. Az összegük 12. Szorzok q négyzettel, ami nem 0: 27 plusz 27q egyenlő 12q négyzet. Kivonom a bal oldalt, és osztok 3-mal: 0 egyenlő 4q négyzet mínusz 9q mínusz 9.',
        show: [lev(`${tort('27', N('q'))} + ${tort('27', 'q')}`, '12', `· ${N('q')}   (q ≠ 0)`, { tone: 'purple' }), lev('27 + 27q', `12${N('q')}`, '− 27 − 27q,   majd : 3', { tone: 'purple' }), lev('0', `4${N('q')} − 9q − 9`, 'megoldóképlet', { tone: 'purple' })] },
      { say: 'A gyökjel alatt 81 plusz 144, az 225, a gyöke 15. A gyökök 3 és mínusz háromnegyed. A sorozat pozitív tagú, ezért a mínusz háromnegyed kiesik.',
        show: [lev('q<sub>1,2</sub>', `${tort('9 ± √(81 + 144)', '8')} = ${tort('9 ± 15', '8')}`, null, { tone: 'purple' }), lev('q<sub>1</sub>', '3', null, { tone: 'purple' }), lev('q<sub>2</sub>', `−${tort('3', '4')}`, 'nem lehet: pozitív tagok', { tone: 'purple' })] },
      { say: 'Az első tag: a 1-szer 3 a negyediken egyenlő 27. Osztok 81-gyel: a 1 egyenlő egyharmad. Ellenőrzés: a 3 plusz a 4 az 3 plusz 9, vagyis 12.',
        show: [lev(`${a(1)} · 3<sup>4</sup>`, '27', ': 81', { uj: true, tone: 'green' }), lev(a(1), tort('1', '3'), `${a(3)} + ${a(4)} = 3 + 9 = 12 ✓`, { tone: 'green' })] },
    ] },
    // 15
    { kicker: '4. feladat', title: '4. megoldás: c) a szorzat', steps: [
      { say: 'A c) rész: a szorzat logaritmusa a logaritmusok összege, az 27. Tehát a szorzat 3 a 27-ediken. Ellenőrzés: a 5 a kilencediken, 27 a kilencediken, ugyanennyi.',
        show: [lev(`log<sub>3</sub>(${a(1)} · … · ${a(9)})`, `${b(1)} + … + ${b(9)} = 27`, 'a logaritmus definíciója'), lev(`${a(1)} · … · ${a(9)}`, '3<sup>27</sup>'), valasz(`b) ${a(1)} = <b>1/3</b>, q = <b>3</b>      c) <b>3<sup>27</sup></b>`)] },
    ] },
    // 16
    { kicker: '5. feladat', title: 'Közös első tag', steps: [
      KARTYA('Gyakorló feladat. Egy számtani és egy mértani sorozat első tagja 3, a második tagjuk is egyenlő. A mértani sorozat harmadik tagja 12-vel nagyobb, mint a számtanié. Határozd meg a két sorozatot!', 5, 2, GY, null,
        `Egy (${a('n')}) számtani és egy (${b('n')}) mértani sorozatra ${a(1)} = ${b(1)} = 3 és ${a(2)} = ${b(2)}. A mértani sorozat harmadik tagja 12-vel nagyobb, mint a számtani sorozat harmadik tagja. Határozd meg a két sorozat különbségét, illetve hányadosát!`),
    ] },
    // 17
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'A második tagokból: 3 plusz d egyenlő 3q. Kivonok 3-at: d egyenlő 3q mínusz 3.', show: [lev('3 + d', '3q', '− 3'), lev('d', '3q − 3')] },
      { say: 'A harmadik tagok különbsége 12: 3q négyzet mínusz 3 plusz 2d egyenlő 12. A d helyére 3q mínusz 3-at írok. Összevonva 3q négyzet mínusz 6q plusz 3 egyenlő 12. Osztok 3-mal: q négyzet mínusz 2q plusz 1 egyenlő 4.',
        show: [lev(`3${N('q')} − (3 + 2d)`, '12', 'd = 3q − 3', { uj: true }), lev(`3${N('q')} − 6q + 3`, '12', ': 3'), lev(`${N('q')} − 2q + 1`, '4', 'teljes négyzet')] },
      { say: 'Szép! A bal oldal éppen q mínusz 1 a négyzeten. Gyököt vonok, két előjellel: q mínusz 1 egyenlő plusz-mínusz 2. Hozzáadok 1-et: q egyenlő 3, vagy q egyenlő mínusz 1.',
        show: [lev(N('(q − 1)'), '4', '√   (két előjel: ±)', { tone: 'purple' }), lev('q − 1', '±2', '+ 1', { tone: 'purple' }), lev('q', '3   vagy   q = −1', null, { tone: 'purple' })] },
      { say: 'q egyenlő 3-nál d egyenlő 6: a sorozatok 3, 9, 15 és 3, 9, 27. q egyenlő mínusz 1-nél d egyenlő mínusz 6: 3, mínusz 3, mínusz 9 és 3, mínusz 3, 3. A különbség mindkétszer 12.',
        show: ELL('3, 9, 15 és 3, 9, 27 (27 − 15 = 12) ✓      3, −3, −9 és 3, −3, 3 (3 − (−9) = 12) ✓') },
      { say: 'Két megoldás van: d egyenlő 6, q egyenlő 3, vagy d egyenlő mínusz 6, q egyenlő mínusz 1. A mínusz 1 hányados is szabályos: a tagok váltakozó előjelűek.',
        show: valasz('d = <b>6</b>, q = <b>3</b>     vagy     d = <b>−6</b>, q = <b>−1</b>') },
    ] },
    // 18
    { kicker: '6. feladat', title: 'Paraméter', steps: [
      KARTYA('Gyakorló feladat. Melyik p valós szám esetén alkotnak a p mínusz 2, p plusz 1, 3p plusz 3 számok ebben a sorrendben a) mértani, b) számtani sorozatot?', 6, 3, GY, null,
        'Határozd meg a p valós paraméter értékét úgy, hogy a\np − 2,    p + 1,    3p + 3\nszámok ebben a sorrendben\na) mértani sorozatot alkossanak;      b) számtani sorozatot alkossanak!'),
      { say: 'Az ötlet: a harmadik szám 3-szor p plusz 1. Ha a mértani feltételben kiemeled a p plusz 1-et, nem kell beszorozni.',
        show: kiemelt('amber', 'Ötlet', '3p + 3 = 3(p + 1)   ⟶   emeld ki a (p + 1)-et, ne ossz vele!') },
    ] },
    // 19
    { kicker: '6. feladat', title: '6. megoldás: a) mértani', steps: [
      { say: 'Az a) rész: a két szélső szorzata, p mínusz 2 szorozva 3-szor p plusz 1-gyel, egyenlő a középső négyzetével, p plusz 1 a négyzeten. Mindent egy oldalra viszek, kiemelem a p plusz 1-et, és a másik zárójelben összevonok: 7 mínusz 2p marad.',
        show: [lev('(p − 2) · 3(p + 1)', N('(p + 1)'), '− 3(p − 2)(p + 1)'), lev('0', `${N('(p + 1)')} − 3(p − 2)(p + 1)`, '(p + 1) kiemelése'), lev('0', '(p + 1)(p + 1 − 3p + 6)', 'összevonás'), lev('0', '(p + 1)(7 − 2p)', 'szorzat = 0')] },
      { say: 'Két gyök: p egyenlő mínusz 1, és p egyenlő 3,5. Most jön az ellenőrzés! p egyenlő mínusz 1-nél a számok mínusz 3, 0, 0. Ez nem mértani sorozat.',
        show: [lev('p<sub>1</sub>', '−1'), lev('p<sub>2</sub>', '3,5'), sor('red', '✗', 'p = −1:   −3,  0,  0   –   van 0 tag, nem mértani!')] },
      { say: 'p egyenlő 3,5-nél a számok 1,5, 4,5 és 13,5. Ez mértani, a hányados 3.', show: sor('green', '✓', 'p = 3,5:   1,5;   4,5;   13,5   (q = 3)') },
    ] },
    // 20
    { kicker: '6. feladat', title: '6. megoldás: b) számtani', steps: [
      { say: 'A b) rész: 2-szer p plusz 1 egyenlő p mínusz 2 plusz 3p plusz 3. Kibontva és összevonva 2p plusz 2 egyenlő 4p plusz 1. Kivonok 2p-t és 1-et: 1 egyenlő 2p. Osztok 2-vel: p egyenlő 0,5. A számok mínusz 1,5, 1,5, 4,5, a különbség 3.',
        show: [lev('2(p + 1)', '(p − 2) + (3p + 3)', 'összevonás', { tone: 'purple' }), lev('2p + 2', '4p + 1', '− 2p − 1', { tone: 'purple' }), lev('1', '2p', ': 2', { tone: 'purple' }), lev('0,5', 'p', null, { tone: 'purple' }), sor('green', '✓', 'p = 0,5:   −1,5;   1,5;   4,5   (d = 3)')] },
      { say: 'A válasz: a) p egyenlő 3,5; b) p egyenlő 0,5. Aki a p plusz 1-gyel osztott volna, véletlenül jó eredményt kap, de az indoklás hiányzik. Aki pedig nem ellenőriz, a mínusz 1-et is megadja.',
        show: [valasz('a) p = <b>3,5</b>          b) p = <b>0,5</b>'), jegyzet('p = −1 hamis gyök: a mértani sorozatban nem lehet 0 tag!')] },
    ] },
    // 21
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Egy ismeretlennel is sokszor megoldható: építsd be a jelölésbe, amit tudsz.', show: sor('blue', '1', 'jelölés: 3, 3 + d, 3 + 2d, 25   –   egy ismeretlen elég') },
      { say: 'Kiemelés osztás helyett, és minden kizárt gyöknél írd le az okát: nem állandó, pozitív tagú, 0 tag.', show: sor('green', '2', 'kiemelés; kizárás indokkal: d ≠ 0, q > 0, nincs 0 tag') },
      { say: 'Logaritmusnál a tagok pozitívak, ezért a q is: a negatív gyök kiesik.', show: sor('purple', '3', 'log ⟶ pozitív tagok ⟶ q > 0') },
      { say: 'Egyenlőtlenségnél, ha egészet keresel, táblázattal próbálgass, és figyelj az egyenlőségre!', show: sor('amber', '4', 'legkisebb n: táblázat, és „>” nem „≥”') },
    ] },
    // 22
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás. Egy nem állandó számtani sorozat második, ötödik és tizennegyedik tagja mértani sorozatot alkot, és az első tíz tag összege 100. Mennyi az első tag és a különbség?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: `Egy nem állandó számtani sorozat 2., 5. és 14. tagja ebben a sorrendben mértani sorozatot alkot, és a sorozat első 10 tagjának összege 100. Határozd meg a sorozat első tagját és különbségét!` } },
      { say: 'Segítség: a villámképlet megmondja a hányadost, a lépésszámok 9 és 3. Ebből kijön, hogy d hányszorosa az a 1-nek.', show: jegyzet('q = (14 − 5)/(5 − 2) = ?   ⟶   d és a₁ kapcsolata') },
      { say: 'Ellenőrizd a kiemelt tagokat, és az összeget! Ezzel a vegyes sorozatfeladatok emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak a vegyes sorozatok emelt szinten! 💪') },
    ] },
  ],
};
