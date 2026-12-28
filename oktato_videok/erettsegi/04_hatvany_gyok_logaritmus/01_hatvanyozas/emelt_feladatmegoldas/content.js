// Érettségi · 4. Hatvány, gyök, logaritmus · 4.1 Hatványozás · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok, a pontozás a javítási-értékelési útmutatókból (3 feladat, 16 pont):
//   2020. október 6. a) (influenza-modell, 3 pont; a b) rész a 4.3 E feladatmegoldásban), 2023. május 4. b) (7 pont), 2024. október 9. c) (6 pont, a második megoldás).
//   Mindhárom sorozatos/képletes feladat része, de a megoldásuk tisztán hatványozás. A 2022. okt. emelt 7. a) az 1.2 E-ben szerepelt.
// Négy saját gyakorló feladat (tört kitevő, végződés, óriási hatványok, egyenlőtlenség bizonyítása) és egy gyakorló házi kihívás.
// Párja: ../emelt_tananyag (annak példái itt nem ismétlődnek). Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 14.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev, indok, ALAPOK } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;    // hatvány a szövegben
const GY = (n, x) => `<sup>${n}</sup>√${x}`;  // n-edik gyök a szövegben
const GYF = 'Gyakorló feladat';
// Alap – kitevő – eredmény ábra (a témakör közös ábrája, engine/abrak.js)
const aker = (alap, kitevo, eredmeny, hianyzik, o = {}) => A.abra(o.id || 'ak', A.aker(alap, kitevo, eredmeny, hianyzik, { cimke: true, sz: o.sz }), `${alap} a(z) ${kitevo}. hatványon = ${eredmeny}`);
// egy feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });

const BKEPLET = `B(t) = ${tort('L', `1 + (${tort('L', 'B<sub>0</sub>')} − 1) · 0,75<sup>t</sup>`)}`;
const MF = `(−${tort(1, 2)})`;   // a (−1/2) hányados
const sub = (x) => `<sub>${x}</sub>`;

module.exports = {
  id: 'erettsegi_4_1_emelt_hatvanyozas_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 4. Hatvány, gyök, logaritmus',
  lesson: 'Hatványozás – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az emelt szintű hatványos videóban megnézted a bizonyításokat és az óriási hatványokat. Most jöjjenek a feladatok: hét feladat, ebből három érettségi feladat, 16 pontért.',
      show: [{ t: 'nev', at: 0.1 }, { t: 'cimke', html: '🎓 Emelt szint', at: 0.5 }] },
    { say: 'Itt a fejtörő! Mi az utolsó számjegye a 3 a kétezer-huszonhatodikon plusz 7 a kétezer-huszonhatodikon összegnek? Kiszámolni reménytelen, mégis megmondható!',
      show: [{ t: 'cimke', html: '3<sup>2026</sup> + 7<sup>2026</sup>', at: 0.2 }, { t: 'iras', text: 'az utolsó számjegy?', at: 0.6 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a videóban megkapod. Ha megjelenik a megállás jele, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.3 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Lesz tört kitevő, képletbe helyettesítés, végződés, sorozat hatványokkal, óriási hatványok, és két bizonyítás.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Tört kitevő', szo: 'tört' },
        { html: 'Végződés', szo: 'végződés' },
        { html: 'Óriási hatványok', szo: 'óriási' },
        { html: 'Bizonyítások', szo: 'bizonyítás' }] } },
    { say: 'Papírt, ceruzát, számológépet elő! Kezdjük!', show: [{ t: 'emojik', e: ['📓', '🧮'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.65 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 4.1', title: 'Hatványozás – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Tört kitevők', steps: [
      KARTYA('Bemelegítés: két egyszerűsítés tört kitevővel. Az elsőben számok vannak, a másodikban egy pozitív a betű.', 1, 1, GYF, null,
        `Írd egyszerűbb alakba!\na)   ${tort(`${H(8, '2/3')} · ${H(4, '−1/2')}`, H(16, '3/4'))}        b)   ${tort(`√${H('a', 3)} · ${GY(3, H('a', 2))}`, GY(6, 'a'))}   (a &gt; 0)`),
      { say: 'Az a) részben mindent a 2 hatványaként írunk. 8 a kétharmadikon 2 a négyzeten, 4 a mínusz egykettediken 2 a mínusz elsőn, 16 a háromnegyediken 2 a harmadikon.', show: sor('blue', 'a', `${tort(`${H(2, 2)} · ${H(2, '−1')}`, H(2, 3))} = ${H(2, '2 − 1 − 3')} = ${H(2, '−2')} = <b>${tort(1, 4)}</b>`) },
      { say: 'A b) részben a gyököket tört kitevőre írjuk: a a háromkettediken, a a kétharmadikon, osztva a az egyhatodikonnal.', show: sor('purple', 'b', `${tort(`${H('a', '3/2')} · ${H('a', '2/3')}`, H('a', '1/6'))} = ${H('a', `${tort(9, 6)} + ${tort(4, 6)} − ${tort(1, 6)}`)}`) },
      { say: 'Közös nevezővel: 9 hatod plusz 4 hatod mínusz 1 hatod, az 12 hatod, vagyis 2. Az eredmény a négyzet.', show: sor('purple', 'b', `${H('a', '12/6')} = <b>${H('a', 2)}</b>`) },
      { say: 'A tipikus hiba: a gyököket külön-külön számolni, vagy a tört kitevőket nem közös nevezőre hozni. Tört kitevőnél mindig közös nevező!', show: valasz(`a) ${tort(1, 4)}      b) ${H('a', 2)}`) },
    ] },
    // 3–4
    ...ket({ kicker: '2. feladat', title: 'Az influenzajárvány', steps: [
      KARTYA('Az első érettségi feladat a 2020. októberi emelt érettségi 6. feladatának a) része, 3 pontért. Egy városban a fertőzöttek számát egy képlet írja le. Hány beteg lesz 5 nap múlva?', 2, 1, '2020. október · 6. a)', 3,
        `Egyes kutatók szerint a városokban az influenzával fertőzött betegek száma a   ${BKEPLET}   formula szerint alakul. A képletben t az influenzajárvány kezdetétől eltelt idő napokban kifejezve (0 ≤ t &lt; 30), L a város lakosainak száma, B<sub>0</sub> pedig a járvány kezdetekor a fertőzött betegek száma a városban (0 &lt; B<sub>0</sub> &lt; L).\nEgy nagyvárosban <b>L = 1,5 millió, B<sub>0</sub> = 1000</b>.\na) A modell szerint hány fertőzött betegre lehet számítani ebben a városban a járvány kezdete után <b>5 nappal</b>?`),
      { say: 'Behelyettesítünk: t egyenlő 5. L per B nulla az 1500, a zárójelben 1499. A hatványt számoljuk először: 0,75 az ötödiken kb. 0,237.', show: sor('blue', '1', `B(5) = ${tort('1 500 000', `1 + 1499 · ${H('0,75', 5)}`)}      ${H('0,75', 5)} ≈ 0,2373`) },
      { say: 'A nevező kb. 356,7, és 1,5 millió osztva ezzel kb. 4204,98.', show: sor('purple', '2', `B(5) ≈ ${tort('1 500 000', '356,72')} ≈ 4204,98`) },
      { say: 'Tehát kb. 4200 betegre lehet számítani. Mire jár a pont? 1 pont a helyettesítés, 1 pont a 4204,98, és 1 pont a szöveges válasz.', show: [valasz('kb. <b>4200</b> beteg'), pontok('helyettesítés 1;  ≈ 4204,98 1;  kb. 4200 beteg 1')] },
      { say: 'A tipikus hiba: a műveleti sorrend. Előbb a hatvány, aztán a szorzás, és csak utána jön a nevező. A feladat b) részét a logaritmus emelt feladatmegoldó videójában oldjuk meg.', show: jegyzet('Sorrend: hatvány ⟶ szorzás ⟶ összeadás a nevezőben ⟶ osztás.   A b) rész: a 4.3 emelt feladatmegoldó videóban.') },
    ] }),
    // 5
    { kicker: '3. feladat', title: 'A videó eleji fejtörő: az utolsó számjegy', steps: [
      KARTYA('És itt a videó eleji kérdés! Mi a 3 a kétezer-huszonhatodikon plusz 7 a kétezer-huszonhatodikon utolsó számjegye?', 3, 2, GYF, null,
        `Mi az utolsó számjegye a   <b>${H(3, 2026)} + ${H(7, 2026)}</b>   számnak?`),
      { say: 'Az ötlet: az utolsó jegy csak az előző utolsó jegytől függ. Nézzük a 3 hatványait: 3, 9, 27, 81, aztán 243. A végződések: 3, 9, 7, 1, és innen ismétlődnek. A periódus 4.', show: sor('blue', '1', `3 hatványai:   3, 9, 2<b>7</b>, 8<b>1</b>, 24<b>3</b>, …   végződés: 3, 9, 7, 1, 3, 9, …   (periódus: 4)`) },
      { say: 'A 7 hatványai: 7, 49, 343, 2401. A végződések: 7, 9, 3, 1. Ez is 4 hosszú periódus.', show: sor('purple', '2', `7 hatványai:   7, 4<b>9</b>, 34<b>3</b>, 240<b>1</b>, …   végződés: 7, 9, 3, 1, …   (periódus: 4)`) },
      { say: '2026 osztva 4-gyel: 506, maradék 2. Ezért mindkét hatvány úgy végződik, mint a második hatvány: 9-re.', show: sor('green', '3', `2026 = 4 · 506 + 2   ⟹   ${H(3, 2026)} és ${H(7, 2026)} is 9-re végződik`) },
      { say: '9 meg 9 az 18, tehát az összeg utolsó jegye 8.', show: valasz(`${H(3, 2026)} + ${H(7, 2026)} utolsó jegye:   9 + 9 = 18   ⟶   <b>8</b>`) },
      { say: 'A tipikus hiba: maradék 0 esetén nem a nulladik, hanem a negyedik elem kell, vagyis az 1.', show: jegyzet('Ha a kitevő 4-gyel osztva 0 maradékot ad, a végződés a periódus <b>utolsó</b> eleme (3-nál és 7-nél: 1).') },
    ] },
    // 6–7
    ...ket({ kicker: '4. feladat', title: 'Szorzat hatványokkal', steps: [
      KARTYA('A második érettségi feladat a 2023. májusi emelt érettségi 4. feladatának b) része, 7 pontért. Egy mértani sorozat első tagja 3, hányadosa is 3, az első n tag szorzata 3 a négyszázharmincötödiken. Mennyi n?', 4, 2, '2023. május · 4. b)', 7,
        'Egy mértani sorozat első tagja 3, és hányadosa is 3. A sorozat első n tagjának szorzata <b>3<sup>435</sup></b>.\nb) Számítsa ki n értékét!'),
      { say: 'A sorozat tagjai: 3, 3 a négyzeten, 3 a köbön, egészen 3 az n-edikenig. A szorzatuk 3 a négyszázharmincötödiken.', show: lev(`3 · ${H(3, 2)} · ${H(3, 3)} · … · ${H(3, 'n')}`, H(3, 435), 'szorzás: a kitevők összeadódnak') },
      { say: 'Azonos alapú hatványok szorzásánál a kitevők összeadódnak: a bal oldalon 3 az 1 plusz 2 plusz egészen n-ediken áll.', show: lev(H(3, '1 + 2 + … + n'), H(3, 435)) },
      { say: 'A hatványalapok megegyeznek, és az exponenciális függvény kölcsönösen egyértelmű, ezért a kitevőknek is meg kell egyezniük: 1 plusz 2 plusz egészen n egyenlő 435.', show: [indok(ALAPOK), lev('1 + 2 + … + n', '435', 'az első n szám összege')] },
      { say: 'Az első n pozitív egész összege n-szer n plusz 1, per 2. Szorozzuk meg mindkét oldalt 2-vel!', show: lev(tort('n(n + 1)', 2), '435', '· 2') },
      { say: 'Felbontjuk a zárójelet: n négyzet plusz n egyenlő 870. Kivonunk 870-et, hogy a jobb oldalon nulla legyen.', show: [lev(`${H('n', 2)} + n`, '870', '− 870'), lev(`${H('n', 2)} + n − 870`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképletben a gyök alatt 1 plusz 4-szer 870 áll, az 3481, a gyöke 59. A két gyök 29 és mínusz 30.', show: lev('n', `${tort('−1 ± √3481', 2)} = ${tort('−1 ± 59', 2)}`, 'n<sub>1</sub> = 29,   n<sub>2</sub> = −30') },
      { say: 'n pozitív egész, ezért n egyenlő 29. Ellenőrzés: 29-szer 30 per 2 az 435.', show: valasz('<b>n = 29</b>      (29 · 30 : 2 = 435)') },
      { say: 'Mire jár a pont? Mindegyik lépés 1 pont: a szorzat felírása, a kitevők összeadása, a kölcsönös egyértelműség, az összegképlet, a másodfokú egyenlet, a két gyök, és a pozitív megoldás kiválasztása.',
        show: pontok(`szorzat 1;  ${H(3, '1+2+…+n')} 1;  kitevők egyenlők 1;  n(n+1)/2 = 435 1;  ${H('n', 2)} + n − 870 = 0 1;  −30 és 29 1;  n = 29 1`) },
    ] }),
    // 8
    { kicker: '5. feladat', title: 'Melyik a nagyobb?', steps: [
      KARTYA('Most egy nehéz összehasonlítás: melyik a nagyobb, 31 a tizenegyediken, vagy 17 a tizennegyediken? Itt a közös kitevő nem segít!', 5, 3, GYF, null,
        `Melyik a nagyobb?   <b>${H(31, 11)}</b>   vagy   <b>${H(17, 14)}</b>   (Számológép nélkül döntsd el!)`),
      { say: 'Az ötlet: becsüljük mindkettőt egy-egy 2-hatvánnyal! A 31 kisebb, mint 32, ami 2 az ötödiken. Tehát 31 a tizenegyediken kisebb, mint 2 az ötvenötödiken.', show: sor('blue', '1', `${H(31, 11)} &lt; ${H(32, 11)} = ${H(`(${H(2, 5)})`, 11)} = ${H(2, 55)}`) },
      { say: 'A 17 nagyobb, mint 16, ami 2 a negyediken. Tehát 17 a tizennegyediken nagyobb, mint 2 az ötvenhatodikon.', show: sor('purple', '2', `${H(17, 14)} &gt; ${H(16, 14)} = ${H(`(${H(2, 4)})`, 14)} = ${H(2, 56)}`) },
      { say: 'És 2 az ötvenötödiken kisebb, mint 2 az ötvenhatodikon. A lánc összeér!', show: valasz(`${H(31, 11)} &lt; ${H(2, 55)} &lt; ${H(2, 56)} &lt; ${H(17, 14)}   ⟹   <b>${H(17, 14)} a nagyobb</b>`) },
      { say: 'A trükk: ha a közös kitevő nem megy, keress közös alapot egy közeli számmal, és becsülj felülről, illetve alulról.', show: jegyzet('Becslés közös alappal: 31 &lt; 32 = 2<sup>5</sup>,   17 &gt; 16 = 2<sup>4</sup>.   (Az emelt tananyagban közös kitevővel hasonlítottunk.)') },
    ] },
    // 9–10
    ...ket({ kicker: '6. feladat', title: 'Egy sorozat hatványokkal', steps: [
      KARTYA('A harmadik érettségi feladat a 2024. októberi emelt érettségi 9. feladatának c) része, 6 pontért. Igazold az összefüggést!', 6, 3, '2024. október · 9. c)', 6,
        `Egy mértani sorozat n-edik tagja   a${sub('n')} = 2 · ${H(MF, 'n')}   (n ∈ <b>Z</b><sup>+</sup>).\nA {b${sub('n')}} sorozat n-edik tagja   <b>b${sub('n')} = 2 · ${H(MF, 'n')} + 2</b>   (n ∈ <b>Z</b><sup>+</sup>).\nc) Igazolja, hogy (minden pozitív egész n-re)   <b>2b${sub('n+2')} − b${sub('n+1')} − b${sub('n')} = 0</b>.`),
      { say: 'Az ötlet: bontsuk a b n-et két részre! Egy állandó rész, a 2, és egy változó rész, ami pont az a n mértani sorozat.', show: sor('blue', '1', `b${sub('n')} = a${sub('n')} + 2:      2b${sub('n+2')} − b${sub('n+1')} − b${sub('n')} = 2(a${sub('n+2')} + 2) − (a${sub('n+1')} + 2) − (a${sub('n')} + 2)`) },
      { say: 'Az állandó részek: 2-szer 2 az 4, mínusz 2, mínusz 2, az nulla.', show: sor('purple', '2', 'állandó részek:   4 − 2 − 2 = 0') },
      { say: 'A változó rész: 2 a n plusz 2 mínusz a n plusz 1 mínusz a n. A mértani sorozatban a n plusz 1 az a n szor mínusz egyketted, a n plusz 2 az a n szor mínusz egyketted a négyzeten.',
        show: sor('purple', '3', `2a${sub('n+2')} − a${sub('n+1')} − a${sub('n')} = 2a${sub('n')} · ${H(MF, 2)} − a${sub('n')} · ${MF} − a${sub('n')}`) },
      { say: 'Kiemelve a n-et: egyketted plusz egyketted mínusz 1, az nulla.', show: sor('green', '4', `= a${sub('n')} · (${tort(1, 2)} + ${tort(1, 2)} − 1) = 0`) },
      { say: 'Tehát a változó részek összege is nulla, így az egész kifejezés nulla minden pozitív egész n-re.', show: valasz(`2b${sub('n+2')} − b${sub('n+1')} − b${sub('n')} = 0 + 0 = <b>0</b>   ∎`) },
      { say: 'Mire jár a pont? Ez az útmutató második megoldása: 2 pont az állandó részekért, 1 pont azért, hogy a többi az a n sorozat, 1-1 pont a két átalakításért, és 1 pont a befejezésért. Az első megoldás a hatványokat kibontja: az is 6 pont.',
        show: pontok('állandók: 4 − 2 − 2 = 0  2;  a nem állandó rész az {a<sub>n</sub>} 1;  hányadossal felírva 1;  a<sub>n</sub>(½ + ½ − 1) = 0  1;  befejezés 1') },
    ] }),
    // 11
    { kicker: '7. feladat', title: 'Egy egyenlőtlenség bizonyítása', steps: [
      KARTYA('Az utolsó feladat egy bizonyítás: igazold, hogy 2 az x-ediken plusz 2 a mínusz x-ediken legalább 2, minden valós x-re! Mikor áll fenn egyenlőség?', 7, 3, GYF, null,
        `Bizonyítsd be, hogy minden valós x-re   <b>${H(2, 'x')} + ${H(2, '−x')} ≥ 2</b>.   Mikor áll fenn egyenlőség?`),
      { say: 'Az ötlet: a 2 a mínusz x-ediken az 1 per 2 az x-ediken. Legyen t egyenlő 2 az x-ediken. Ez minden x-re pozitív.', show: [lev(`${H(2, 'x')} + ${H(2, '−x')}`, '2', `t = ${H(2, 'x')} &gt; 0`, { jel: '≥' }), lev(`t + ${tort(1, 't')}`, '2', '· t   (t &gt; 0)', { jel: '≥' })] },
      { say: 'Szorozzunk t-vel! Ezt szabad, mert t pozitív, és az egyenlőtlenség iránya nem változik. Aztán kivonunk 2t-t.', show: [lev(`${H('t', 2)} + 1`, '2t', '− 2t', { jel: '≥' }), lev(`${H('t', 2)} − 2t + 1`, '0', 'teljes négyzet', { jel: '≥' })] },
      { say: 'A bal oldalon teljes négyzet áll: t mínusz 1, a négyzeten.', show: lev(H('(t − 1)', 2), '0', 'mindig igaz', { jel: '≥' }) },
      { say: 'Ez pedig igaz, mert egy szám négyzete sosem negatív. Mivel ekvivalens lépéseket tettünk, az eredeti állítás is igaz.', show: valasz(`${H('(t − 1)', 2)} ≥ 0 igaz   ⟹   <b>${H(2, 'x')} + ${H(2, '−x')} ≥ 2</b>   ∎`) },
      { say: 'A tipikus hiba: nem mondod ki, hogy t pozitív. Enélkül a t-vel való szorzás nem lenne jogos. Ugyanez a számtani és mértani közép közötti egyenlőtlenség is.', show: jegyzet(`Kulcs: ${H(2, 'x')} &gt; 0, ezért szabad szorozni.   Másképp: számtani közép ≥ mértani közép.`) },
    ] },
    // 12
    { kicker: '7. feladat', title: 'Mikor áll fenn egyenlőség?', steps: [
      { say: 'Még egy kérdés maradt: mikor áll fenn egyenlőség? Akkor, ha t mínusz 1 négyzete pont nulla. Egy négyzet csak úgy lehet nulla, ha az alapja nulla.', show: [lev(H('(t − 1)', 2), '0', '√'), lev('t − 1', '0', '+ 1')] },
      { say: 'Tehát t egyenlő 1. A t a 2 az x-ediken volt, helyettesítsük vissza!', show: [lev('t', '1', `t = ${H(2, 'x')}`), lev(H(2, 'x'), '1', `1 = ${H(2, 0)}`)] },
      { say: 'Az 1-et is felírjuk 2 hatványaként: 1 egyenlő 2 a nulladikon. A hatványalapok megegyeznek, ezért a kitevőknek is meg kell egyezniük: x egyenlő 0.', show: [lev(H(2, 'x'), H(2, 0)), indok(ALAPOK), lev('x', '0')] },
      { say: 'Ellenőrizzük: 2 a nulladikon plusz 2 a nulladikon, az 1 meg 1, vagyis 2. Stimmel!', show: valasz(`egyenlőség:   <b>x = 0</b>      (${H(2, 0)} + ${H(2, 0)} = 2 ✓)`) },
    ] },
    // 13
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Tört kitevőnél írj mindent közös alapra, és hozd közös nevezőre a kitevőket.', show: sor('blue', '1', `${H('a', '3/2')} · ${H('a', '2/3')} : ${H('a', '1/6')} = ${H('a', '(9 + 4 − 1)/6')} = ${H('a', 2)}`) },
      { say: 'Szorzatból kitevő-összeg lesz: ez kellett a sorozatos feladatban.', show: sor('purple', '2', `3 · ${H(3, 2)} · … · ${H(3, 'n')} = ${H(3, '1 + 2 + … + n')}`) },
      { say: 'Óriási hatványoknál közös kitevő, vagy becslés közös alappal.', show: sor('green', '3', `${H(31, 11)} &lt; ${H(2, 55)} &lt; ${H(2, 56)} &lt; ${H(17, 14)}`) },
      { say: 'Bizonyításnál mondd ki a feltételeket: a 2 az x-ediken mindig pozitív.', show: sor('amber', '4', `${H(2, 'x')} &gt; 0 minden valós x-re`) },
    ] },
    // 14
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál, hét feladat, ebből három érettségi feladat, 16 pont! Jöjjön a házi kihívás: bizonyítsd be, hogy 3 az n plusz 2-ediken mínusz 2 az n plusz 2-ediken plusz 3 az n-ediken mínusz 2 az n-ediken minden pozitív egész n-re osztható 10-zel!',
        show: { ...feladat(0, 3, GYF, null, `Bizonyítsd be, hogy minden pozitív egész n-re\n<b>${H(3, 'n + 2')} − ${H(2, 'n + 2')} + ${H(3, 'n')} − ${H(2, 'n')}</b>   osztható 10-zel!`), cim: '🏠 Házi kihívás' } },
      { say: 'Segítség: csoportosíts! Emeld ki a 3 az n-ediket és a 2 az n-ediket, és figyeld meg, mi marad a zárójelben.', show: telj(jegyzet(`${H(3, 'n + 2')} = 9 · ${H(3, 'n')}      ${H(2, 'n + 2')} = 4 · ${H(2, 'n')}`)) },
      { say: 'A logaritmusnál ugyanezek a hatványazonosságok jönnek vissza. Ügyes voltál, szia!', show: eredmeny('Megvan a hatványozás emelt szinten! 💪') },
    ] },
  ],
};
