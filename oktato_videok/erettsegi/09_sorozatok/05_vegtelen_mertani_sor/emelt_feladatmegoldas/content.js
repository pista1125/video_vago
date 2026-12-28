// Érettségi · Emelt szint · 9. Sorozatok · 9.5 Sorozat határértéke, végtelen mértani sor (CSAK EMELT) · EMELT SZINTŰ FELADATMEGOLDÁS
// Hivatalos (OH) emelt szintű feladatok: 2024. máj. 5. a) (3 p), 2023. okt. 7. c) (3 p), 2021. okt. 5. b) (4 p), 2026. okt. 7. a), c) (6 + 2 p),
// 2020. okt. 6. c) (7 p) – összesen 25 pont, a pontozás a javítási-értékelési útmutatókból; három saját, emelt szintű gyakorló feladat
// (végtelen mértani sor: szakaszos tizedes tört, egymásba írt háromszögek, egyenlet hamis gyökkel) és a házi kihívás (Koch-hópehely).
// Már más videóban szerepel (csak visszautalás): 2024. máj. 5. b), 2026. okt. 7. b) – 9.1 E FM; 2023. okt. 7. a) – 8.1 E FM;
// 2020. okt. 6. a) – 4.1 E FM, 6. b) – 4.3 E FM. A 2026. okt. 7. d) valószínűség. Az emelt tananyag példáit nem ismétli.
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 24. Ábrák: ../abrak95.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, alatt, cs, SZUNET, lev } = require('../../../../engine/elemek');
const { harom } = require('../../../../engine/halmazabra');
const A = require('../../../../engine/abrak');
const V = require('../abrak95');

const telj = (e) => ({ ...e, teljes: true });
const K = (x, k) => `${x}<sup>${k}</sup>`;
const a = (i) => `a<sub>${i}</sub>`;
const b = (i) => `b<sub>${i}</sub>`;
const e = (i) => `e<sub>${i}</sub>`;
const T = (i) => `T<sub>${i}</sub>`;
const LIM = (x) => `lim ${x}`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 560 });
const SZ = (s) => s.split('').map((c) => `<span class="szak">${c}</span>`).join('');
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const FENYO = (x) => tort(30, `1 + 59 · ${K('0,905', x)}`);
const INFL = (x) => tort('L', `1 + K · ${K('0,75', x)}`);

const HSZ = V.haromszogek(5);
// a háromhalmazos Venn-ábra kicsinyítve, hogy mellette elférjenek a sorok
const kicsi = (v, f) => {
  const m = (o, ks) => { const r = { ...o }; ks.forEach((k) => { if (r[k] != null) r[k] = Math.round(r[k] * f); }); return r; };
  return { ...v, h: Math.round(v.h * f), u: m(v.u, ['x', 'y', 'w', 'h', 'lx', 'ly']),
    sets: v.sets.map((z) => m(z, ['cx', 'cy', 'rx', 'ry', 'lx', 'ly'])), items: v.items.map((z) => m(z, ['x', 'y', 'size'])) };
};
const VENN = { ...kicsi(harom({ id: 'v', u: 'U', nevek: ['H', 'K', 'M'], ertek: { ab: 'aₙ', abc: 'bₙ', ki: 'cₙ' }, size: 80 }), 0.5), bal: true, w: 860 };

module.exports = {
  id: 'erettsegi_9_5_emelt_vegtelen_mertani_sor_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 9. Sorozatok',
  lesson: 'Határérték, végtelen mértani sor – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Most öt emelt szintű érettségi feladat jön a határértékre, 25 pontért, és három gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Három testvér egy tortát négy részre vág, mindenki kap egy negyedet. A maradék negyedet megint négyfelé vágják, és így tovább. Mennyi tortát kap összesen egy testvér?',
      show: [{ t: 'emoji', e: '🎂', at: 0.1 }, { t: 'iras', text: '1/4 + 1/16 + … = ?', at: 0.5 }] },
    { say: 'A választ a második feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz törtes sorozat, határérték két modelljében, sorozatok egy Venn-diagramon, és végtelen mértani sor: tizedes tört, háromszögek, egyenlet.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Törtes sorozat', szo: 'törtes' }, { html: 'Modellek', szo: 'modelljében' },
        { html: 'Venn-diagram', szo: 'Venn-diagramon' }, { html: 'Végtelen mértani sor', szo: 'tizedes' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 9.5', title: 'Határérték, végtelen mértani sor – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Egy törtes sorozat határértéke', steps: [
      KARTYA('Az első 2024 májusából, 3 pontért. Határozd meg az n plusz 4 per n sorozat határértékét!',
        1, 1, '2024. május · emelt, II. rész, 5. a)', 3, `Határozza meg az   ${a('n')} = ${tort('n + 4', 'n')}   sorozat határértékét!`),
      { say: 'Ennek a feladatnak a b) részét, a monotonitást, a 9.1-es emelt videóban már megoldottuk. Az ötlet itt is a szétbontás: n per n az 1.',
        show: sor('blue', '1', `${a('n')} = ${tort('n', 'n')} + ${tort(4, 'n')} = 1 + ${tort(4, 'n')}`) },
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: két úton', steps: [
      { say: 'Az 1 határértéke 1, a 4 per n határértéke 0. Az összeg határértéke a határértékek összege: 1 plusz 0, az 1.',
        show: sor('purple', '•', `${LIM(`(1 + ${tort(4, 'n')})`)} = ${LIM('1')} + ${LIM(tort(4, 'n'))} = 1 + 0 = 1`) },
      { say: 'A határérték 1.', show: valasz(`${LIM(a('n'))} = <b>1</b>`) },
      { say: 'A második út a definícióval: az a n mínusz 1 abszolút értéke 4 per n. Legyen ez kisebb epszilonnál! Szorzok a pozitív n-nel, és osztok a pozitív epszilonnal: 4 per epszilon kisebb, mint n. Ilyen küszöb minden epszilonhoz van.',
        show: [lev(`|${tort('n + 4', 'n')} − 1| = ${tort(4, 'n')}`, 'ε', '· n   (n &gt; 0)', { jel: '&lt;', tone: 'green' }), lev('4', 'εn', ': ε   (ε &gt; 0)', { jel: '&lt;', tone: 'green' }), lev(tort(4, 'ε'), 'n', null, { jel: '&lt;', tone: 'green' })] },
      { say: 'A pontozás: a szétbontás 1 pont, a határérték kiszámítása 2 pont. A definíciós úton: a sejtés 1, az egyenlőtlenség megoldása 2 pont.',
        show: telj(pontok(`1 + ${tort(4, 'n')}: 1 + határérték 1: 2   (vagy: sejtés: 1 + n &gt; ${tort(4, 'ε')}: 2)`)) },
      { say: 'Ellenőrzés: n egyenlő 1 milliónál a tag 1,000004.', show: ELL(`${a('1 000 000')} = 1,000004 ≈ 1 ✓`) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'A fenyőfa magassága', steps: [
      KARTYA('A második 2023 októberéből, 3 pontért. Egy fenyőfa magasságát méterben a 30 per 1 plusz 59-szer 0,905 a t-ediken képlettel becsülik. Számítsd ki az a n egyenlő 30 per 1 plusz 59-szer 0,905 az n-ediken sorozat határértékét!',
        2, 1, '2023. október · emelt, II. rész, 7. c)', 3, `Egy bizonyos fenyőfa (méterben mért) várható magasságának becslésére az alábbi képletet használják:\nh(t) = ${FENYO('t')},   ahol t a megfigyelés kezdetétől eltelt idő években számítva.\nc) Számítsa ki az {${a('n')}} sorozat határértékét, ha   ${a('n')} = ${FENYO('n')}.`),
      { say: 'Ennek a feladatnak az a) részét a 8.1-es emelt videóban láttad. A kulcs: a 0,905 az n-ediken egy mértani sorozat, és a hányados abszolút értéke kisebb 1-nél.',
        show: sor('blue', '1', `|0,905| &lt; 1   ⟶   ${K('0,905', 'n')} ⟶ 0`) },
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: a fa magassága határolt', steps: [
      { say: 'Ezért a nevező az 1 plusz 59-szer 0-hoz, vagyis az 1-hez tart. Nem nullához, tehát a hányados szabálya használható.',
        show: sor('purple', '2', `1 + 59 · ${K('0,905', 'n')} ⟶ 1 + 59 · 0 = 1 ≠ 0`) },
      { say: 'A határérték 30 per 1, vagyis 30. A modell szerint a fa legfeljebb 30 méteresre nő meg.', show: valasz(`${LIM(a('n'))} = ${tort(30, '1 + 59 · 0')} = <b>30</b>`) },
      { say: 'A pontozás: a 0,905 az n-ediken határértéke 1 pont, a végeredmény 2 pont. Az első pont akkor is jár, ha a gondolat csak a megoldásból derül ki.',
        show: telj(pontok(`${K('0,905', 'n')} → 0: 1 + ${LIM(a('n'))} = 30: 2`)) },
      { say: 'Ellenőrzés: 200 év múlva a képlet 29,99999 métert ad.', show: ELL(`${a(200)} ≈ 29,99999 ✓`) },
    ] },
    // 6
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a végtelen torta', steps: [
      { say: 'És itt a videó eleji kérdés! Egy testvér először egy negyedet kap. Aztán a maradék negyed negyedét, vagyis egy tizenhatodot, aztán egy hatvannegyedet.',
        show: sor('blue', '❓', `${tort(1, 4)} + ${tort(1, 16)} + ${tort(1, 64)} + …`) },
      { say: 'Ez egy végtelen mértani sor: az első tag egy negyed, a hányados is egy negyed. Az összeg egy negyed per háromnegyed, vagyis egyharmad.',
        show: valasz(`S = ${tort(tort(1, 4), `1 − ${tort(1, 4)}`)} = <b>${tort(1, 3)}</b>`) },
      { say: 'Ez logikus is: a három testvér mindig ugyanannyit kap, és végül az egész tortát szétosztják. Így mindenkinek egyharmad jut.',
        show: ELL(`3 · ${tort(1, 3)} = 1, a teljes torta ✓`) },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Binomiális együtthatók hányadosa', steps: [
      KARTYA('A harmadik 2021 októberéből, 4 pontért. Az a n sorozat: n plusz 1 alatt a 2. A b n az a n plusz egy per a n. Mennyi a b n sorozat határértéke?',
        3, 2, '2021. október · emelt, II. rész, 5. b)', 4, `Tekintsük az (${a('n')}) sorozatot:   ${a(1)} = ${alatt(2, 2)} = 1,   ${a(2)} = ${alatt(3, 2)} = 3,   ${a(3)} = ${alatt(4, 2)} = 6   és így tovább,   ${a('n')} = ${alatt('n + 1', 2)}   (n ∈ ℕ⁺).\nb) A fenti (${a('n')}) sorozatból képezzük a (${b('n')}) sorozatot:   ${b('n')} = ${tort(a('n+1'), a('n'))}.\nMennyi a (${b('n')}) sorozat határértéke?`),
      { say: 'Írjuk fel a binomiális együtthatót képlettel: n plusz 1 alatt a 2 egyenlő n plusz 1-szer n per 2.',
        show: sor('blue', '1', `${a('n')} = ${alatt('n + 1', 2)} = ${tort('(n + 1)n', 2)},      ${a('n+1')} = ${tort('(n + 2)(n + 1)', 2)}`) },
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás: egyszerűsítés, aztán határérték', steps: [
      { say: 'A hányadosban a kettes nevezők és az n plusz 1 kiesnek. Marad n plusz 2 per n.',
        show: sor('purple', '2', `${b('n')} = ${tort('(n + 2)(n + 1)', '(n + 1)n')} = ${tort('n + 2', 'n')} = 1 + ${tort(2, 'n')}`) },
      { say: 'A 2 per n a nullához tart, így a b n határértéke 1.', show: valasz(`${LIM(b('n'))} = 1 + 0 = <b>1</b>`) },
      { say: 'Ellenőrzés: a b egy 3 per 1, a b kettő 6 per 3, és a képlet is 3-at és 2-t ad.', show: ELL(`${b(1)} = ${tort(3, 1)} = 3 = 1 + ${tort(2, 1)};    ${b(2)} = ${tort(6, 3)} = 2 = 1 + ${tort(2, 2)} ✓`) },
      { say: 'A pontozás: a b n felírása 1, az egyszerűsítés 1, a szétbontás 1, a határérték 1 pont.',
        show: telj(pontok(`${b('n')} felírása: 1 + ${tort('n + 2', 'n')}: 1 + 1 + ${tort(2, 'n')}: 1 + határérték 1: 1`)) },
      { say: 'A tipikus hiba: a b n helyére a n plusz 1 per a n-et, és nem a n plusz egy per a n-et írják. Az index és a tag nem ugyanaz!', show: jegyzet(`${a('n+1')} ≠ ${a('n')} + 1:   az (n + 1)-edik tag, nem a tag plusz 1!`) },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Sorozatok a Venn-diagramon', steps: [
      KARTYA('A negyedik 2026 októberéből, 6 plusz 2 pontért. H a nullához tartó, K a korlátos, M a szigorúan monoton csökkenő sorozatok halmaza. a) Helyezd el a mínusz 1 per n, a 0,4 az n-ediken és az n a köbön sorozatot! c) Igazold, hogy az a n plusz b per c n plusz d sorozat határértéke a per c!',
        4, 2, '2026. október · emelt, II. rész, 7. a), c)', '6 + 2', `Legyen az U alaphalmaz a valós számsorozatok halmaza.   H = {sorozatok, amelyeknek a határértéke 0},   K = {korlátos sorozatok},   M = {szigorúan monoton csökkenő sorozatok}.\na) Helyezze el az alábbi hozzárendelésekkel megadott sorozatok betűjelét az ábra megfelelő részébe! (n ∈ <b>Z</b><sup>+</sup>)\n${a('n')} = −${tort(1, 'n')},      ${b('n')} = ${K('0,4', 'n')},      c<sub>n</sub> = ${K('n', 3)}\nAz   ${e('n')} = ${tort('an + b', 'cn + d')}   sorozatban az a, b, c és d paramétereket az egyjegyű pozitív egész számok közül véletlenszerűen választjuk.\nc) Igazolja, hogy az ${e('n')} sorozat határértéke ekkor ${tort('a', 'c')}.`),
      { say: 'Minden sorozatnál három kérdés: nullához tart-e, korlátos-e, és szigorúan csökken-e? A b) részt, egy sorozat megadását, a 9.1-es emelt videóban már megoldottuk.',
        show: sor('blue', '1', 'H: határértéke 0?      K: korlátos?      M: szigorúan csökkenő?') },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a három sorozat helye', steps: [
      { say: 'A mínusz 1 per n: mínusz 1, mínusz egy ketted, mínusz egyharmad. A nullához tart, korlátos, de nő! Tehát H és K közös részébe kerül, M-en kívül.',
        show: [VENN, { t: 'do', id: 'v', put: [0] },
          sor('blue', 'a', `${a('n')} = −${tort(1, 'n')}:   −1, −0,5, …   H ✓ · K ✓ · M ✗ (nő)`)] },
      { say: 'A 0,4 az n-ediken: mértani sorozat, a hányados 0,4. A nullához tart, korlátos, és szigorúan csökken. Mindhárom halmazba beletartozik.',
        show: [{ t: 'do', id: 'v', put: [1] }, sor('purple', 'b', `${b('n')} = ${K('0,4', 'n')}:   0,4, 0,16, …   H ✓ · K ✓ · M ✓`)] },
      { say: 'Az n a köbön: 1, 8, 27. Nem korlátos, nő, és nem a nullához tart. Egyik halmazba sem tartozik, a körökön kívülre kerül.',
        show: [{ t: 'do', id: 'v', put: [2] }, sor('red', 'c', `c<sub>n</sub> = ${K('n', 3)}:   1, 8, 27, …   egyikbe sem`)] },
      { say: 'A pontozás: sorozatonként 2 pont. Ha egy sorozatnál a három szempontból pontosan kettő jó, 1 pont jár.', show: pontok('sorozatonként 2 pont (két jó szempont: 1 pont)') },
    ] },
    // 11
    { kicker: '4. feladat', title: '4. megoldás: a c) rész', steps: [
      { say: 'A c) rész: osszuk el a számlálót és a nevezőt is n-nel! A számláló a plusz b per n, a nevező c plusz d per n.',
        show: sor('blue', '1', `${e('n')} = ${tort('an + b', 'cn + d')} = ${tort(`a + ${tort('b', 'n')}`, `c + ${tort('d', 'n')}`)}`) },
      { say: 'A b per n és a d per n a nullához tart. A számláló határértéke a, a nevezőé c. A c nem nulla, mert pozitív egész, ezért a hányados határértéke a per c.',
        show: valasz(`${LIM(e('n'))} = ${tort('a + 0', 'c + 0')} = <b>${tort('a', 'c')}</b>   (c ≠ 0)`) },
      { say: 'Ellenőrzés egy példával: a egyenlő 2, b 5, c 3, d 1. n egyenlő 1000-nél a tag 0,6681, közel a kétharmadhoz.', show: ELL(`${tort('2 · 1000 + 5', '3 · 1000 + 1')} ≈ 0,6681 ≈ ${tort(2, 3)} ✓`) },
      { say: 'A pontozás: 2 pont az átalakításért és a határértékért. Ne felejtsd el leírni, hogy c nem nulla! A d) rész valószínűség, az a valószínűségszámítás videóiba tartozik.',
        show: [pontok('átalakítás és határérték, c ≠ 0: 2 pont'), jegyzet('A d) rész (a/c &lt; 0,35 valószínűsége) a valószínűségszámításhoz tartozik.')] },
    ] },
    // 12
    { kicker: '5. feladat', title: 'A járványmodell', steps: [
      KARTYA('Az ötödik 2020 októberéből, 7 pontért. Egy járványmodellből jön a b n egyenlő L per 1 plusz K-szor 0,75 az n-ediken sorozat. Igazold, hogy ha L és K pozitív, akkor a sorozat korlátos, szigorúan monoton növekvő, és a határértéke L!',
        5, 3, '2020. október · emelt, II. rész, 6. c)', 7, `Egyes kutatók szerint a városokban az influenzával fertőzött betegek száma a   B(t) = ${tort('L', `1 + (${tort('L', 'B<sub>0</sub>')} − 1) · ${K('0,75', 't')}`)}   formula szerint alakul.\nc) Igazolja, hogy ha L és K adott pozitív számok, n ∈ <b>N</b><sup>+</sup>, akkor a   ${b('n')} = ${INFL('n')}   képlettel megadott sorozat korlátos, szigorúan monoton növekedő, és   ${LIM(b('n'))} = L.`),
      { say: 'Ennek a feladatnak az a) részét a 4.1-es, a b) részét a 4.3-as emelt videóban oldottuk meg. Most a sorozat jön. Ugyanaz a szerkezet, mint a fenyőfánál, de most bizonyítani is kell.',
        show: sor('blue', '1', 'három dolog: korlátos · szigorúan növekvő · határérték L') },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: korlátosság', steps: [
      { say: 'Az L, a K és a 0,75 az n-ediken is pozitív. Ezért a nevező is pozitív, és a tört is. Alsó korlát a 0.',
        show: sor('green', '2', `${b('n')} &gt; 0   (számláló és nevező is pozitív)   ⟶   alsó korlát: 0`) },
      { say: 'Felülről: a nevező 1 plusz egy pozitív szám, tehát nagyobb 1-nél. Ha egy pozitív L-et 1-nél nagyobbal osztunk, L-nél kisebbet kapunk. Felső korlát az L.',
        show: sor('green', '3', `1 + K · ${K('0,75', 'n')} &gt; 1   ⟶   ${b('n')} = ${INFL('n')} &lt; L   ⟶   felső korlát: L`) },
      { say: 'A sorozat tehát korlátos: minden tag 0 és L között van.', show: valasz(`0 &lt; ${b('n')} &lt; L:   a sorozat <b>korlátos</b>`) },
      { say: 'A pontozás eddig: alsó korlát 1 pont, felső korlát 2 pont.', show: pontok('alsó korlát (pozitív): 1 + felső korlát (nevező &gt; 1): 2') },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: monotonitás és határérték', steps: [
      { say: 'A 0,75 az n-ediken szigorúan csökken, hiszen mértani sorozat, a hányados 0 és 1 között van. Akkor az 1 plusz K-szor 0,75 az n-ediken is szigorúan csökken.',
        show: sor('purple', '4', `${K('0,75', 'n')} szig. csökken   ⟶   1 + K · ${K('0,75', 'n')} szig. csökken`) },
      { say: 'Ha a pozitív nevező csökken, a tört nő. A b n szigorúan monoton növekvő.',
        show: sor('purple', '5', `csökkenő pozitív nevező   ⟶   ${b('n')} szigorúan <b>növekvő</b>`) },
      { say: 'Végül a határérték: a 0,75 az n-ediken a nullához tart, így a b n az L per 1 plusz 0-hoz, vagyis az L-hez.',
        show: valasz(`${K('0,75', 'n')} → 0   ⟶   ${LIM(b('n'))} = ${tort('L', '1 + K · 0')} = <b>L</b>`) },
      { say: 'A pontozás: a nevező csökken 1, a sorozat nő 1, a 0,75 az n-ediken határértéke 1, a végeredmény 1 pont. Összesen 7 pont.',
        show: telj(pontok('nevező csökken: 1 + bₙ nő: 1 + 0,75ⁿ → 0: 1 + lim bₙ = L: 1   (+ korlátosság: 3) = 7 pont')) },
      { say: 'A monotonitást különbséggel vagy hányadossal is igazolhatod, az is teljes pontot ér. Ellenőrzés L egyenlő 100, K egyenlő 3 esetén: az első tagok 30,8, 37,2, 44,1. Tényleg nőnek, és 100 alatt maradnak.',
        show: ELL('L = 100, K = 3:   b₁ ≈ 30,8,   b₂ ≈ 37,2,   b₃ ≈ 44,1 … &lt; 100 ✓') },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Vegyesen szakaszos tizedes tört', steps: [
      KARTYA('Most jönnek a gyakorló feladatok a végtelen mértani sorra. A hatodik: írd fel két egész szám hányadosaként a 2,3 egy-nyolc szakaszos számot, végtelen mértani sorral!',
        6, 2, GY, null, `Írd fel két egész szám hányadosaként, végtelen mértani sor segítségével:   <b>2,3${SZ('18')}</b> = 2,3181818…`),
      { say: 'A 2,3 nem ismétlődik, válasszuk le! A maradék 0,018 plusz 0,00018, és így tovább. Az első tag 0,018, a hányados 0,01.',
        show: sor('blue', '1', `2,3${SZ('18')} = 2,3 + (0,018 + 0,00018 + …),      ${a(1)} = 0,018,   q = 0,01`) },
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'A sor összege 0,018 per 0,99, vagyis 18 per 990, ami egy ötvenötöd. Hozzáadom a 23 tizedet. A közös nevező 110: 253 per 110 plusz 2 per 110, az 255 per 110, 5-tel egyszerűsítve 51 per 22.',
        show: [lev('S', `${tort('0,018', '0,99')} = ${tort(18, 990)}`, 'egyszerűsítve 18-cal', { tone: 'purple' }), lev('', tort(1, 55), null, { tone: 'purple' }), lev(`${tort(23, 10)} + ${tort(1, 55)}`, `${tort(253, 110)} + ${tort(2, 110)}`, 'közös nevező', { uj: true }), lev('', tort(255, 110), 'egyszerűsítve 5-tel')] },
      { say: 'Az eredmény 51 per 22. Ellenőrzés: 51 osztva 22-vel az 2,31818.', show: [valasz(`2,3${SZ('18')} = <b>${tort(51, 22)}</b>`), ELL('51 : 22 = 2,31818… ✓')] },
    ] },
    // 17
    { kicker: '7. feladat', title: 'Egymásba írt szabályos háromszögek', steps: [
      KARTYA('A hetedik gyakorló feladat. Egy 10 centiméter oldalú szabályos háromszög oldalfelező pontjait összekötjük, a kapott háromszögben is, és így tovább, a végtelenségig. a) Mennyi a kerületek összege? b) És a területeké? c) Hányadik háromszög területe kisebb először 1 négyzetcentiméternél?',
        7, 2, GY, null, 'Egy <b>10 cm</b> oldalú szabályos háromszög oldalfelező pontjait összekötjük; az így kapott háromszögben ugyanígy járunk el, és így tovább, a végtelenségig.\na) Mennyi a háromszögek kerületének összege?      b) Mennyi a területük összege?\nc) Hányadik háromszög területe kisebb először 1 cm²-nél?'),
      { say: 'A középvonal fele akkora, mint a vele párhuzamos oldal. Ezért minden háromszög oldala az előző fele: lambda egy ketted.',
        show: [GR('t', HSZ, 'egymásba írt szabályos háromszögek, mindegyik a középvonalakból'), cs('t', { mutat: ['t1', 't2', 't3', 't4'] }), sor('blue', '1', `középvonal = ${tort(1, 2)} · oldal   ⟶   λ = ${tort(1, 2)}`)] },
    ] },
    // 18
    { kicker: '7. feladat', title: '7. megoldás: kerület és terület', steps: [
      { say: 'a) Az első kerület 30, a hányados egy ketted. Az összeg 30 per egy ketted, vagyis 60 centiméter.',
        show: [GR('t', HSZ, 'egymásba írt szabályos háromszögek'), cs('t', { mutat: ['t1', 't2', 't3', 't4'] }), sor('blue', 'a', `K = ${tort(30, `1 − ${tort(1, 2)}`)} = <b>60 cm</b>`)] },
      { say: 'b) Az első terület 10 négyzet-szer gyök 3 per 4, az 25 gyök 3. A hányados lambda négyzet, vagyis egy negyed! Az összeg 25 gyök 3 per háromnegyed, 100 gyök 3 per 3, körülbelül 57,7.',
        show: [lev(T(1), `${tort('10² √3', 4)} = 25√3`, 'b)', { tone: 'purple' }), lev('T', `${tort('25√3', `1 − ${tort(1, 4)}`)} = ${tort('100√3', 3)}`, `q = ${tort(1, 4)}`, { tone: 'purple' }), lev('', '57,7', 'cm²', { jel: '≈', tone: 'purple' })] },
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: hányadik háromszög?', steps: [
      { say: 'c) Az n-edik terület 25 gyök 3-szor egy negyed az n mínusz egyediken. Ez legyen kisebb 1-nél! Szorzok a pozitív 4 az n mínusz egyedikennel: 25 gyök 3 kisebb, mint 4 az n mínusz egyediken. A bal oldal körülbelül 43,3.',
        show: [lev(`25√3 · ${K(`(${tort(1, 4)})`, 'n−1')}`, '1', `· ${K(4, 'n−1')}   (pozitív)`, { jel: '&lt;', tone: 'green' }), lev('25√3 ≈ 43,3', K(4, 'n−1'), null, { jel: '&lt;', tone: 'green' })] },
      { say: 'A 4 a másodikon 16, a harmadikon 64. Tehát n mínusz 1 legalább 3, n legalább 4. A negyedik háromszög az első.',
        show: [lev('3', 'n − 1', `${K(4, 2)} = 16,   ${K(4, 3)} = 64;   + 1`, { jel: '≤', tone: 'green' }), lev('4', 'n', null, { jel: '≤', tone: 'green' }), valasz('a) <b>60 cm</b>   b) <b>100√3/3 ≈ 57,7 cm²</b>   c) a <b>4.</b> háromszög'), ELL(`${T(3)} ≈ 2,71 &gt; 1,   ${T(4)} ≈ 0,68 &lt; 1 ✓`)] },
    ] },
    // 20
    { kicker: '8. feladat', title: 'Egyenlet végtelen mértani sorral', steps: [
      KARTYA('A nyolcadik, a legnehezebb gyakorló feladat. Oldd meg a valós számok halmazán: 2 plusz 2-szer x mínusz 1, plusz 2-szer x mínusz 1 a négyzeten, és így tovább, egyenlő x plusz 2.',
        8, 3, GY, null, `Oldd meg a valós számok halmazán:   2 + 2(x − 1) + 2${K('(x − 1)', 2)} + 2${K('(x − 1)', 3)} + … = x + 2`),
      { say: 'Az első tag 2, a hányados x mínusz 1. Először a kikötés: x mínusz 1 abszolút értéke kisebb 1-nél, vagyis x 0 és 2 között van.',
        show: sor('red', '!', `${a(1)} = 2,   q = x − 1;      kikötés: |x − 1| &lt; 1   ⟺   0 &lt; x &lt; 2`) },
    ] },
    // 21
    { kicker: '8. feladat', title: '8. megoldás: az egyenlet', steps: [
      { say: 'A bal oldal a képlet szerint 2 per 1 mínusz x mínusz 1, vagyis 2 per 2 mínusz x. Ez egyenlő x plusz 2-vel. Szorzok 2 mínusz x-szel, ami a kikötés miatt nem nulla. A jobb oldalon két tag különbségének és összegének szorzata áll: 4 mínusz x négyzet.',
        show: [lev(tort(2, '1 − (x − 1)'), 'x + 2', 'a nevező rendezése'), lev(tort(2, '2 − x'), 'x + 2', '· (2 − x)   (2 − x ≠ 0)'), lev('2', '(2 − x)(2 + x)', 'zárójelbontás'), lev('2', `4 − ${K('x', 2)}`, `+ ${K('x', 2)} − 2`)] },
      { say: 'Hozzáadok x négyzetet, és kivonok 2-t: x négyzet egyenlő 2. Gyököt vonok: a két gyök gyök 2 és mínusz gyök 2.', show: [lev(K('x', 2), '2', '√   (két előjel: ±)', { tone: 'purple' }), lev('x<sub>1</sub>', '√2', null, { tone: 'purple' }), lev('x<sub>2</sub>', '−√2', null, { tone: 'purple' })] },
    ] },
    // 22
    { kicker: '8. feladat', title: '8. megoldás: a hamis gyök kiszűrése', steps: [
      { say: 'A gyök 2 körülbelül 1,41, ez 0 és 2 között van, jó.', show: sor('green', '✓', 'x = √2 ≈ 1,41:   0 &lt; 1,41 &lt; 2   jó') },
      { say: 'A mínusz gyök 2 viszont negatív, kívül esik a kikötésen. Itt a hányados mínusz 2,41 lenne, a sor divergens. Ez hamis gyök!',
        show: sor('red', '✗', 'x = −√2:   q = −√2 − 1 ≈ −2,41,   |q| &gt; 1   ⟶   hamis gyök') },
      { say: 'Az egyetlen megoldás a gyök 2. Ellenőrzés: a hányados 0,414, és 2 per 0,586 az 3,414, ami tényleg gyök 2 plusz 2.',
        show: [valasz('x = <b>√2</b>'), ELL(`${tort(2, '2 − √2')} = 2 + √2 ≈ 3,414 = √2 + 2 ✓`)] },
    ] },
    // 23
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Törtes sorozatnál oszd el a számlálót és a nevezőt a legnagyobb taggal, és írd le, hogy a nevező határértéke nem nulla.', show: sor('blue', '1', `${tort('an + b', 'cn + d')} = ${tort(`a + ${tort('b', 'n')}`, `c + ${tort('d', 'n')}`)} → ${tort('a', 'c')}   (c ≠ 0)`) },
      { say: 'Modelleknél a kulcs a q az n-ediken: ha q abszolút értéke kisebb 1-nél, nullához tart.', show: sor('purple', '2', `${K('0,905', 'n')}, ${K('0,75', 'n')} → 0`) },
      { say: 'Bizonyításnál mindhárom állítást külön igazold: korlát, monotonitás, határérték.', show: sor('green', '3', 'korlátos · monoton · határérték: külön-külön!') },
      { say: 'Végtelen mértani sornál: kikötés, képlet, és a végén a gyökök ellenőrzése. Területnél a hányados lambda négyzet.', show: sor('amber', '4', '|q| &lt; 1 · terület: λ² · hamis gyök kiszűrése') },
    ] },
    // 24
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: öt emelt szintű érettségi feladat, 25 pont, és három gyakorló feladat! Jöjjön a házi kihívás: a Koch-hópehely. Egy szabályos háromszög minden oldalának középső harmadára kifelé egy kis szabályos háromszöget ragasztunk, és ezt minden új oldallal megismételjük, a végtelenségig. Mekkora a hópehely területe, ha a kiinduló háromszögé T? És a kerülete?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Koch-hópehely: egy T területű szabályos háromszög minden oldalának középső harmadára kifelé kis szabályos háromszöget ragasztunk, és ezt minden új oldalon megismételjük, a végtelenségig.\nMekkora a kapott alakzat területe? Mekkora a kerülete?' } },
      { say: 'Segítség: először 3 új háromszög jön, mindegyik T kilencede. Utána mindig 4-szer annyi, de mindegyik az előző kilencede.', show: jegyzet(`Tipp: T + 3 · ${tort('T', 9)} + 12 · ${tort('T', 81)} + …   ⟶   q = ${tort(4, 9)}`) },
      { say: 'Ezzel a sorozatok témakör végére értünk. Ügyes voltál, szia!', show: eredmeny('Kész a 9. témakör: sorozatok! 🎉') },
    ] },
  ],
};
