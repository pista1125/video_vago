// Érettségi · 7. Arány, százalék, pénzügyek · 7.3 Kamatos kamat, exponenciális növekedés és csökkenés · EMELT SZINTŰ FELADATMEGOLDÁS
// Négy hivatalos (OH) emelt szintű feladat (2024. okt. 2. a), 2026. máj. 2. a), b), 2025. máj. 2. a), 2021. máj. 3. b); 20 pont,
// a pontozás a javítási-értékelési útmutatóból), három saját, emelt szintű gyakorló feladat és a házi kihívás (gyakorló).
// Ugyanezen feladatok más részei máshol: 2024. okt. 2. b) és 2026. máj. 2. c), 2025. máj. 2. b) a 6.6 E, 2024. okt. 2. c) a 6.1 E,
// 2021. máj. 3. a) a 6.2 E videóban. Az emelt tananyag példáit nem ismétli. Párja: ../emelt_tananyag.
// Az 1. dia a kamerás bevezető (01.mp4); a hosszú feladatdiák a fájl végén kettébontva, a hangfájlok: 02 … 19.
const { sor, jegyzet, eredmeny, valasz, feladat, pontok, tort, fej, tabla, SZUNET, lev, indok } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const H = (a, k) => `${a}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GY = 'Gyakorló feladat';
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj({ ...SZUNET().show, eltunik: true })] });
const O3 = '1.2fr 1.4fr 1fr';
// egyenlőtlenség egy sora: bal oldal, jobb oldal, reláció, művelet
const EGY = (b, j, jel, muv, o) => lev(b, j, muv, { jel, ...o });

const LECKE = {
  id: 'erettsegi_7_3_emelt_kamatos_kamat_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 7. Arány, százalék, pénzügyek',
  lesson: 'Kamatos kamat és exponenciális modellek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok. Az előző videóban megnézted az exponenciális modellek emelt szintű eszközeit. Most négy igazi emelt szintű érettségi feladaton gyakorolunk, ez 20 pont, és lesz három gyakorló feladat is.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Ha valaki 2025 évvel ezelőtt betett volna egyetlen forintot a bankba évi 1 százalékos kamatos kamatra, mennyi pénz lenne ma a számláján? Pár száz forint? Pár ezer?',
      show: [{ t: 'iras', text: '1 Ft, évi 1%, 2025 év', at: 0.2 }, { t: 'iras', text: 'pár száz forint? 🤔', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A második feladat után megkapod a választ. Ha megjelenik ez a jel, állítsd meg a videót, és próbáld meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz lehűlés, radioaktív bomlás, populáció, effektív kamat, két befektetés versenye, kamatadó és infláció.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Képletes modellek', szo: 'lehűlés' }, { html: 'Effektív kamat', szo: 'effektív' },
        { html: 'Két befektetés versenye', szo: 'befektetés' }, { html: 'Kamatadó, infláció', szo: 'infláció' }] } },
    { say: 'Számológépet, papírt elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 7.3', title: 'Kamatos kamat és exponenciális modellek – emelt szintű feladatok', steps: [] },
    // 2
    { vag: 2, kicker: '1. feladat', title: 'A kávé lehűlése', steps: [
      KARTYA('Az első feladat a 2024. októberi emelt érettségiből való, 4 pontért. Newton lehűlési törvénye: T t egyenlő H plusz T nulla mínusz H, szorozva 2 a c-szer t-ediken. Egy 75 fokos kávét viszünk be egy 25 fokos szobába, c egyenlő mínusz 0,209. Milyen meleg lesz a kávé negyedóra múlva?', 1, 1, '2024. október · emelt, I. rész, 2. a)', 4,
        `Amikor egy csésze forró folyadékot beviszünk egy szobába, akkor a folyadék hőmérsékletének változását jó közelítéssel – Newton lehűlési törvénye szerint – a következő képlet írja le: <b>T(t) = H + (T(0) − H) · ${H('2', 'ct')}</b>.\nA képletben T(t) a folyadék hőmérséklete a vizsgálat kezdetétől számított t perc elteltével, H a szoba (állandónak tekinthető) hőmérséklete, T(0) a folyadék kezdeti hőmérséklete (T(0) &gt; H), c pedig a lehűlő folyadékot jellemző konstans. (A hőmérsékletet °C-ban mérjük.)\nEgy csésze <b>75 °C</b>-os kávét beviszünk egy <b>25 °C</b> hőmérsékletű szobába. A kávéra jellemző c érték <b>–0,209</b>.\na) Számítsa ki, hogy negyedóra múlva milyen hőmérsékletű lesz a kávé!`),
      { say: 'Először az adatok: T nulla 75, H 25, c mínusz 0,209. És a t: a képletben percben mérünk, negyedóra az 15 perc.', show: sor('blue', '1', 'T(0) = 75 °C,   H = 25 °C,   c = −0,209,   t = <b>15</b> perc') },
      { say: 'Behelyettesítünk: 25 plusz 75 mínusz 25, szorozva 2 a mínusz 0,209-szer 15-ödiken. Kiszámoljuk a zárójelet és a kitevőt: 25 plusz 50-szer 2 a mínusz 3,135-ödiken.', show: [lev('T(15)', `25 + (75 − 25) · ${H('2', '−0,209 · 15')}`), lev('T(15)', `25 + 50 · ${H('2', '−3,135')}`)] },
      { say: '2 a mínusz 3,135-ödiken kb. 0,1138. Ennek 50-szerese kb. 5,69. Plusz 25: kb. 30,7 fok.', show: [lev('T(15)', '25 + 50 · 0,1138', null, { jel: '≈' }), lev('T(15)', '30,7', '°C', { jel: '≈' })] },
      { say: 'Ellenőrzés: a kávé 75 fokról indul, és a szoba 25 fokáig hűlhet. A 30,7 a kettő között van, és közel a szobához: negyedóra alatt sokat hűlt. Ésszerű.', show: ELL('25 °C &lt; 30,7 °C &lt; 75 °C ✓') },
      { say: 'A kávé negyedóra múlva kb. 30,7 fokos lesz.', show: valasz('Kb. <b>30,7 °C</b>-os lesz.') },
      { say: 'A pontozás: az adatok 1 pont, a behelyettesítés 1 pont, a kitevő 1 pont, az eredmény 1 pont. Tipikus hiba: t helyére 0,25-öt írni, mert negyed óra. A feladat szerint t percben van! Ennek a feladatnak a b) részét a 6.6-os, a c) részét a 6.1-es emelt videóban oldottuk meg.',
        show: [pontok(`adatok: 1 + behelyettesítés: 1 + 25 + 50 · ${H('2', '−3,135')}: 1 + 30,7 °C: 1`), jegyzet('t percben van: negyedóra = 15, nem 0,25!')] },
    ] },
    // 3
    { kicker: '2. feladat', title: 'A stroncium-90', steps: [
      KARTYA('A második 2026 májusából való, 6 pontért. A stroncium-90 felezési ideje kb. 29 év. a) 1957-ben 32 gramm jutott a környezetbe. Mennyi van meg belőle 2026-ban? b) Hány százalékkal csökken évente a tömege?', 2, 1, '2026. május · emelt, I. rész, 2. a), b)', 6,
        `A stroncium-90 felezési ideje körülbelül <b>29 év</b>, tehát az m gramm tömegű stroncium-90 tömege (a radioaktív bomlás következtében) 29 év alatt ${T('m', '2')} grammra, t év alatt pedig <b>f(t) = m · ${H('0,5', 't/29')}</b> grammra csökken.\na) Egy <b>1957</b>-es nukleáris kísérlet során a becslések szerint <b>32 gramm</b> stroncium-90 jutott a környezetbe. <b>2026</b>-ban hány gramm található meg még ebből a környezetben?\nb) Hány százalékkal csökken évente a bomlás következtében a stroncium-90 tömege?`),
      { say: 'Az a) részben: 1957-től 2026-ig 69 év telt el.', show: sor('blue', 'a', '2026 − 1957 = <b>69 év</b>') },
      { say: 'f 69 egyenlő 32-szer 0,5 a 69 per 29-ediken, kb. 6,15 gramm.', show: sor('blue', '', `f(69) = 32 · ${H('0,5', '69/29')} ≈ 6,15 g`) },
      { say: 'Becslés: 58 év két felezési idő, akkor 8 gramm lenne. 69 év több, tehát kevesebb, mint 8. A 6,15 jó.', show: ELL('58 év = 2 felezési idő ⟶ 8 g;   69 év ⟶ kevesebb: 6,15 g ✓') },
      { say: 'A b) részben elég egy évet vizsgálni: f 1 osztva f nullával. Az m kiesik, marad 0,5 az 1 per 29-ediken, kb. 0,976.', show: [lev(`<b>b)</b>   ${T('f(1)', 'f(0)')}`, T(`m · ${H('0,5', '1/29')}`, 'm'), 'egyszerűsítés m-mel'), lev('', H('0,5', '1/29')), lev('', '0,976', null, { jel: '≈' })] },
      { say: 'Évente a tömeg 97,6 százaléka marad meg, tehát kb. 2,4 százalékkal csökken.', show: sor('purple', '•', '100% − 97,6% = <b>2,4%</b>') },
      { say: 'Ellenőrzés: 0,976 a huszonkilencediken kb. 0,49, vagyis 29 év alatt kb. a felére csökken. Stimmel.', show: ELL(`${H('0,976', 29)} ≈ 0,494 ≈ 0,5 ✓`) },
      { say: 'Az eredmények: kb. 6,15 gramm, és évente kb. 2,4 százalék.', show: valasz('a) ≈ <b>6,15 g</b>      b) évente ≈ <b>2,4%</b>-kal') },
      { say: 'Pontozás: az a) részben a 69 év, a behelyettesítés és az eredmény 1-1 pont. A b) részben a hányados, a 0,976 és a 2,4 százalék 1-1 pont. A tipikus hiba: 50 százalék osztva 29-cel, az 1,72 százalék. A felezés is szorzás: gyököt kell vonni! A c) részt a 6.6-os emelt videóban oldottuk meg.',
        show: [pontok(`a) 69 év: 1 + f(69): 1 + 6,15 g: 1      b) ${H('0,5', '1/29')}: 1 + 0,976: 1 + 2,4%: 1`), jegyzet('50% : 29 ≈ 1,72% – rossz! ²⁹√0,5 ≈ 0,976 ⟶ 2,4%.')] },
    ] },
    // 4
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Egy forint, évi 1 százalék, 2025 év. Mennyi lenne ma?', show: sor('blue', '❓', '1 Ft, évi 1%, 2025 év   ⟶   mennyi lenne ma?') },
      { say: 'Minden évben 1,01-dal szorzunk, 2025-ször. 1,01 a 2025-ödiken.', show: sor('purple', '1', `1 · ${H('1,01', 2025)} = ?`) },
      { say: 'Logaritmussal becsüljük! A hatvány logaritmusa: 2025-ször lg 1,01. Az lg 1,01 kb. 0,00432, ennek 2025-szöröse kb. 8,75. Tehát az eredmény kb. 10 a 8,75-ödiken.', show: [lev(`lg ${H('1,01', 2025)}`, '2025 · lg 1,01', 'lg 1,01 ≈ 0,00432'), lev(`lg ${H('1,01', 2025)}`, '8,75', null, { jel: '≈' }), lev(H('1,01', 2025), H('10', '8,75'), null, { jel: '≈' })] },
      { say: 'Ez kb. 563 millió forint! Egyetlen forintból, mindössze évi 1 százalékkal.', show: valasz(`${H('1,01', 2025)} ≈ 5,63 · ${H('10', 8)}   ⟶   kb. <b>563 millió Ft</b>`) },
      { say: 'Az exponenciális növekedésnek csak idő kell. Persze közben bankok, pénznemek és háborúk jöttek: a valóságban senki nem kapta meg.', show: jegyzet('Kis kamat, nagyon hosszú idő ⟶ óriási szorzó.') },
    ] },
    // 5
    { vag: 1, kicker: '3. feladat', title: 'A sziget eltartóképessége', steps: [
      KARTYA('A harmadik 2025 májusából való, 3 pontért. Egy populáció egyedszámát a P t egyenlő E per 1 plusz k-szor 2 a mínusz ct-ediken képlet adja meg. k egyenlő 1,5, c egyenlő 0,05, és 8 év múlva 140 egyed van. Mennyi a sziget eltartóképessége, vagyis E?', 3, 2, '2025. május · emelt, I. rész, 2. a)', 3,
        `Egy kis szigeten élő állatfajok populációinak egyedszámát egy modell szerint (jó közelítéssel) a következő képlet adja meg: <b>P(t) = ${T('E', `1 + k · ${H('2', '−ct')}`)}</b>. A képletben P(t) az adott faj populációjának egyedszáma a vizsgálat kezdetétől számított t év elteltével, E, k és c pedig az adott faj populációjára jellemző pozitív állandók: E a sziget eltartóképessége (a becsült maximális egyedszám, amit a sziget el tud tartani), k a populáció kezdeti méretétől, c pedig a populáció növekedési sebességétől függő állandó.\na) Egy emlősfajra jellemző állandók értéke <b>k = 1,5</b> és <b>c = 0,05</b>. Tudjuk, hogy a vizsgálat kezdetétől számított <b>8 év</b> elteltével <b>140 egyedből</b> áll a faj populációja. Határozza meg a szigetnek az erre az emlősfajra jellemző eltartóképességét!`),
      { say: 'Behelyettesítünk: t egyenlő 8, a kitevő mínusz 0,05-ször 8, az mínusz 0,4. A tört értéke 140.', show: [lev(T('E', `1 + 1,5 · ${H('2', '−0,05 · 8')}`), '140'), lev(T('E', `1 + 1,5 · ${H('2', '−0,4')}`), '140', `· (1 + 1,5 · ${H('2', '−0,4')})`)] },
      { say: 'Most E az ismeretlen: beszorzunk a nevezővel. E egyenlő 140-szer 1 plusz 1,5-ször 2 a mínusz 0,4-ediken.', show: lev('E', `140 · (1 + 1,5 · ${H('2', '−0,4')})`) },
      { say: 'A zárójel értéke kb. 2,1368, így E kb. 299,15.', show: [lev('E', '140 · 2,1368', null, { jel: '≈' }), lev('E', '299,15', null, { jel: '≈' })] },
      { say: 'Az egyedszám egész szám, ezért kerekítünk: kb. 299, vagyis kb. 300 egyed.', show: valasz('Az eltartóképesség kb. <b>300 egyed</b>.') },
      { say: 'Ellenőrzés: 300 osztva 2,1368-cal kb. 140. Stimmel.', show: ELL(`${T('300', `1 + 1,5 · ${H('2', '−0,4')}`)} ≈ 140,4 ≈ 140 ✓`) },
      { say: 'Pontozás: a behelyettesítés 1 pont, az E értéke 2 pont. Figyelj: ha a válasz nem egész szám, legfeljebb 1 pont jár! Egyedszám csak egész lehet. A b) részt a 6.6-os emelt videóban oldottuk meg.',
        show: [pontok('behelyettesítés: 1 + E ≈ 299, kb. 300 egyed: 2 (nem egész válaszra legfeljebb 1 pont)'), jegyzet('Egyedszám ⟶ egész szám! A 299,15 egyed pontlevonás.')] },
    ] },
    // 6
    { kicker: '4. feladat', title: 'Három banki ajánlat', steps: [
      KARTYA('A negyedik egy gyakorló feladat. Három bank ajánlata: az A évi 7,2 százalékot ad, évente tőkésít. A B évi 7 százalékot, negyedévente. A C évi 6,95 százalékot, havonta. Melyik a legjobb?', 4, 2, GY, null,
        'Három bank egyéves betétet kínál:\n<b>A bank:</b> évi 7,2%, évente egyszer tőkésít;\n<b>B bank:</b> évi 7% névleges kamat, negyedévente tőkésít;\n<b>C bank:</b> évi 6,95% névleges kamat, havonta tőkésít.\nMelyik ajánlat a legkedvezőbb? Számítsd ki mindhárom effektív kamatlábat!'),
      { say: 'Mindhárom effektív kamatlábát kiszámoljuk.', show: fej(['bank', '1 év alatt', 'effektív'], O3) },
      { say: 'Az A bankban évente egyszer tőkésítenek, az effektív kamatláb maga a 7,2 százalék.', show: tabla(['A', '1,072', '7,2%'], O3) },
      { say: 'A B bankban negyedévente 1,75 százalék, négyszer: 1,0175 a negyediken kb. 1,07186.', show: tabla(['B', `${H('1,0175', 4)} ≈ 1,07186`, '≈ 7,186%'], O3) },
      { say: 'A C bankban havonta 6,95 osztva 12-vel: 1 plusz 0,0695 per 12, a tizenkettediken kb. 1,07176.', show: tabla(['C', `${H('(1 + 0,0695 : 12)', 12)} ≈ 1,07176`, '≈ 7,176%'], O3) },
      { say: 'A legjobb az A bank: 7,2 százalék. A gyakoribb tőkésítés itt nem tudta behozni a kisebb névleges kamatot.', show: valasz('Az <b>A bank</b> a legkedvezőbb (7,2% &gt; 7,186% &gt; 7,176%).') },
      { say: 'Tipikus hiba: a negyedéves 7 százalékkal négyszer számolni, 1,07 a negyediken. Egy negyedévre csak a negyede jár, 1,75 százalék!', show: jegyzet(`Negyedévente 7% : 4 = 1,75% jár, nem 7%! ${H('1,07', 4)} rossz.`) },
    ] },
    // 7
    { vag: 1, vag2: 6, kicker: '5. feladat', title: 'Két befektetés versenye', steps: [
      KARTYA('Az ötödik a 2021. májusi emelt érettségiből való, 7 pontért. Az a) részét a 6.2-es emelt videóban oldottuk meg. Az egyik befektetés 500 ezer forint, havi 1 százalékkal kamatozik. A másik 450 ezer forint, havi 1,3 százalékkal. Hányadik hónap végén lesz először több pénz a másodikban?', 5, 3, '2021. május · emelt, I. rész, 3. b)', 7,
        'Van két, most induló hosszú távú befektetésünk is. Az egyiknél <b>500 000 forint</b> a befektetett összeg, amely <b>havi 1%</b>-os kamatos kamattal növekszik. A másik – magasabb hozamú, de kockázatosabb – üzletbe <b>450 000 forintot</b> fektettünk; ez az összeg <b>havi 1,3%</b>-os kamatos kamattal növekszik.\nb) Hányadik hónap végén lesz először több pénz a második befektetésünkben, ha a kamatfeltételek közben nem változnak?'),
      { say: 'Legyen n a hónap sorszáma. Az egyenlőtlenség: 450 ezer szorozva 1,013 az n-ediken nagyobb, mint 500 ezer szorozva 1,01 az n-ediken. Osztunk 450 ezerrel: a jobb oldalon tízkilenced marad az 1,01 az n-ediken előtt.', show: [EGY(`450 000 · ${H('1,013', 'n')}`, `500 000 · ${H('1,01', 'n')}`, '&gt;', ': 450 000'), EGY(H('1,013', 'n'), `${T('10', '9')} · ${H('1,01', 'n')}`, '&gt;', `: ${H('1,01', 'n')} &gt; 0`)] },
      { say: 'A hatványokat egy oldalra gyűjtjük: osztunk 1,01 az n-edikennel, ez is pozitív. 1,013 per 1,01 az n-ediken nagyobb, mint tízkilenced.', show: EGY(H(`(${T('1,013', '1,01')})`, 'n'), T('10', '9'), '&gt;', 'mindkét oldal lg-ja') },
      { say: 'A tízes alapú logaritmusfüggvény szigorúan monoton nő, ezért a reláció marad: n-szer lg 1,013 per 1,01 nagyobb, mint lg 10 per 9.', show: [indok('Az lg függvény szigorúan monoton nő, ezért a jel marad:'), EGY(`n · lg ${T('1,013', '1,01')}`, `lg ${T('10', '9')}`, '&gt;', `: lg ${T('1,013', '1,01')} &gt; 0`)] },
      { say: 'Az lg 1,013 per 1,01 pozitív, mert a hányados egynél nagyobb. Pozitív számmal osztunk, a reláció marad. n nagyobb, mint kb. 35,5.', show: EGY('n', `${T('lg (10 : 9)', 'lg (1,013 : 1,01)')} ≈ 35,5`, '&gt;') },
      { say: 'Ellenőrzés: a 35. hónap végén az első kb. 708 301, a második kb. 707 201 forint, még az első van elöl. A 36. hónap végén 715 384 és 716 395: már a második.', show: ELL('35. hónap: 708 301 &gt; 707 201      36. hónap: 715 384 &lt; 716 395 ✓') },
      { say: 'Tehát a 36. hónap végén lesz először több pénz a második befektetésben.', show: valasz('A <b>36. hónap</b> végén.') },
      { say: 'Pontozás: az egyenlőtlenség 2 pont, az átrendezés 1, a monotonitás indoklása 1, a logaritmusos alak 1, a pozitív osztó és az n korlátja 1, a válasz 1 pont. Ha egyenlettel dolgozol, legfeljebb 5 pont jár, ha nem indokolod az irányt.',
        show: [pontok('egyenlőtlenség: 2 + átrendezés: 1 + lg monoton: 1 + n · lg … &gt; lg …: 1 + n &gt; 35,1: 1 + 36. hónap: 1'), jegyzet('Az útmutató kerekített értékekkel (lg 1,003, lg 1,111) n &gt; 35,1-et kap; pontosan n &gt; 35,5. A válasz mindkettővel 36.')] },
    ] },
    // 8
    { kicker: '6. feladat', title: 'Kamatadó és infláció', steps: [
      KARTYA('A hatodik egy háromrészes gyakorló feladat. 2 millió forintot kötünk le 3 évre, évi 6,5 százalékos bruttó kamatra, a kamatadó 15 százalék. a) Mennyit kapunk, ha az adót a végén vonják le? b) És ha minden év végén? c) Mennyit ér az a) összeg mai pénzben, ha az infláció évi 4 százalék?', 6, 3, GY, null,
        '<b>2 000 000 Ft</b>-ot 3 évre lekötünk évi <b>6,5%</b>-os (bruttó) kamatos kamatra. A kamatból <b>15%</b> kamatadót vonnak le.\na) Mennyit vehetünk fel 3 év múlva, ha az adót a futamidő végén, a teljes kamatból vonják le?\nb) Mennyit vehetünk fel, ha az adót minden év végén levonják az aznapi kamatból?\nc) Az infláció évi 4%. Mennyit ér az a) részben kapott összeg mai pénzben, és hány százalékkal nőtt a betét vásárlóereje? (Forintra kerekíts!)'),
      { say: 'Az a) részben előbb bruttóval kamatoztatunk: 2 millió szorozva 1,065 a köbön, kb. 2 415 899 forint. A kamat ebből 415 899.', show: sor('blue', 'a', `2 000 000 · ${H('1,065', 3)} ≈ 2 415 899 Ft   ⟶   kamat: 415 899 Ft`) },
      { say: 'A kamat 85 százaléka marad: kb. 353 514. Összesen 2 353 514 forintot vehetünk fel.', show: sor('blue', '', '2 000 000 + 415 899 · 0,85 ≈ <b>2 353 514 Ft</b>') },
      { say: 'A b) részben évente vonják le az adót: a nettó kamat 6,5-szer 0,85, az 5,525 százalék. 2 millió szorozva 1,05525 a köbön, kb. 2 350 153 forint.', show: sor('purple', 'b', `nettó: 6,5% · 0,85 = 5,525%      2 000 000 · ${H('1,05525', 3)} ≈ <b>2 350 153 Ft</b>`) },
      { say: 'A végén levont adó kb. 3361 forinttal jobb: közben az adó összege is kamatozott.', show: jegyzet('A végén levont adó a kedvezőbb: kb. 3361 Ft-tal több.') },
      { say: 'A c) részben az inflációval visszaosztunk: 2 353 514 osztva 1,04 a köbön, kb. 2 092 266 forint mai pénzben.', show: sor('green', 'c', `${T('2 353 514', H('1,04', 3))} ≈ <b>2 092 266 Ft</b> mai pénzben`) },
      { say: 'Ez a 2 millióhoz képest kb. 4,6 százalékos növekedés. A 17,7 százalékos névleges nyereségből ennyi maradt.', show: sor('green', '', `${T('2 092 266', '2 000 000')} ≈ 1,046   ⟶   vásárlóerő: kb. <b>+4,6%</b>`) },
      { say: 'Az eredmények: a) 2 353 514, b) 2 350 153 forint, c) kb. 2 092 266 forint, kb. 4,6 százalékos reálnövekedés.', show: valasz('a) <b>2 353 514 Ft</b>   b) <b>2 350 153 Ft</b>   c) ≈ <b>2 092 266 Ft</b>, kb. +4,6%') },
    ] },
    // 9
    { vag: 1, kicker: '7. feladat', title: 'Nyírfák és tölgyek', steps: [
      KARTYA('A hetedik egy gyakorló feladat. Egy erdőben 12 ezer nyírfa és 20 ezer tölgyfa van. A nyírfák száma évente 4 százalékkal nő, a tölgyeké 2 százalékkal csökken. Hány év múlva lesz először több nyírfa, mint tölgy?', 7, 3, GY, null,
        'Egy erdőben most <b>12 000 nyírfa</b> és <b>20 000 tölgyfa</b> van. A nyírfák száma évente <b>4%-kal nő</b>, a tölgyfáké évente <b>2%-kal csökken</b>. Hány év múlva lesz először több nyírfa az erdőben, mint tölgyfa?'),
      { say: 'Felírjuk: 12 ezer szorozva 1,04 az n-ediken nagyobb, mint 20 ezer szorozva 0,98 az n-ediken. Osztunk 12 ezerrel: a jobb oldalon 20 per 12, vagyis ötharmad marad szorzónak.', show: [EGY(`12 000 · ${H('1,04', 'n')}`, `20 000 · ${H('0,98', 'n')}`, '&gt;', ': 12 000'), EGY(H('1,04', 'n'), `${T('5', '3')} · ${H('0,98', 'n')}`, '&gt;', `: ${H('0,98', 'n')} &gt; 0`)] },
      { say: 'A hatványokat egy oldalra gyűjtjük: 1,04 per 0,98 az n-ediken nagyobb, mint ötharmad. Mindkét oldal logaritmusát vesszük; az lg függvény szigorúan nő, a reláció marad.', show: [EGY(H(`(${T('1,04', '0,98')})`, 'n'), T('5', '3'), '&gt;', 'mindkét oldal lg-ja'), EGY(`n · lg ${T('1,04', '0,98')}`, `lg ${T('5', '3')}`, '&gt;', `: lg ${T('1,04', '0,98')} &gt; 0`)] },
      { say: 'Az 1,04 per 0,98 egynél nagyobb, a logaritmusa pozitív, a reláció marad. n nagyobb, mint kb. 8,6.', show: EGY('n', `${T('lg (5 : 3)', 'lg (1,04 : 0,98)')} ≈ 8,60`, '&gt;') },
      { say: 'Ellenőrzés: 8 év múlva kb. 16 423 nyír és 17 015 tölgy: még a tölgy több. 9 év múlva 17 080 és 16 675: már a nyír.', show: ELL('8 év: 16 423 &lt; 17 015      9 év: 17 080 &gt; 16 675 ✓') },
      { say: 'Tehát 9 év múlva lesz először több nyírfa.', show: valasz('<b>9 év</b> múlva.') },
      { say: 'Tipikus hiba: a 4 és a 2 százalékot összeadni, és évi 6 százalékos közeledéssel számolni. A szorzók hányadosa kell: 1,04 per 0,98, ez kb. 1,0612, ami közel van, de nem ugyanaz.', show: jegyzet('Nem 1,06: a szorzók hányadosa 1,04 : 0,98 ≈ 1,0612!') },
    ] },
    // 10
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! Képletes feladatnál nézd meg a mértékegységet: a t percben, órában vagy évben van?', show: sor('blue', '1', 'képlet: t mértékegysége (perc, év), egész szám kell-e (egyedszám)') },
      { say: 'Évi csökkenésnél vagy évközi kamatnál gyököt vonsz, illetve m-mel osztod a kamatlábat.', show: sor('purple', '2', `évi változás: ${H('0,5', '1/T')};   évközi: p : m és m · n időszak`) },
      { say: 'Két folyamatnál a hatványokat egy oldalra gyűjtöd, és indokolod: az lg szigorúan nő, és pozitív számmal osztasz.', show: sor('green', '3', 'két folyamat: (q<sub>A</sub> : q<sub>B</sub>)<sup>n</sup>;   az irányt <b>indokold</b>!') },
      { say: 'Pénzügyi feladatban olvasd el, mikor és miből vonják le az adót, és az inflációval osztani kell, nem kivonni.', show: sor('amber', '4', 'adó: mikor, miből?   infláció: osztás az inflációs tényezővel') },
    ] },
    // 11
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Ügyes voltál: négy emelt szintű érettségi feladat, 20 pont, és három gyakorló feladat! Jöjjön a házi kihívás: 5 évre melyik a jobb: évi 6 százalék évente tőkésítve, vagy évi 5,85 százalék havonta tőkésítve?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: '5 évre lekötött betétnél melyik a kedvezőbb: évi <b>6%</b>, évente tőkésítve, vagy évi <b>5,85%</b> névleges kamat, <b>havonta</b> tőkésítve? Hány százalékkal nő a betét 5 év alatt az egyikben és a másikban?' } },
      { say: 'Segítség: számold ki mindkettőnél, hányszorosára nő a pénz 5 év alatt. A havinál 60 időszak van!', show: jegyzet(`Tipp: ${H('1,06', 5)}  és  ${H('(1 + 0,0585 : 12)', 60)}   – nagyon közel lesznek!`) },
      { say: 'Ezzel az exponenciális modellek emelt szinten is a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az exponenciális modellek! 💪') },
    ] },
  ],
};

// A hosszú feladatdiákat kettébontjuk: az első dián a feladatkártya, a szünet és a megoldás első két lépése,
// (alapból a kártya és a megoldás első két lépése; ha a diánál vag: k áll, akkor az első k lépés),
// a másodikon a megoldás többi része (a kártya nélkül, így a sorok nem zsugorodnak össze).
function bont(slides) {
  const ki = [];
  slides.forEach((d) => {
    if (d.steps.length > 4 && d.steps[0].pause) {
      const { vag = 3, vag2, ...dia } = d;
      ki.push({ ...dia, steps: d.steps.slice(0, vag) });
      ki.push({ kicker: d.kicker, title: d.title + (vag === 1 ? ' – megoldás' : ' – folytatás'), steps: d.steps.slice(vag, vag2) });
      if (vag2) ki.push({ kicker: d.kicker, title: d.title + ' – válasz', steps: d.steps.slice(vag2) });   // vag2: harmadik dia, ha a megoldás két diára sem fér
    } else ki.push(d);
  });
  return ki;
}
LECKE.slides = bont(LECKE.slides);
module.exports = LECKE;
