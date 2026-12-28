// Érettségi · 5. Algebrai kifejezések · 5.3 Algebrai törtek · FELADATMEGOLDÁS (középszint)
// Egy hivatalos (OH) érettségi feladat (2020. május 13. a), 6 pont; a pontozás a javítási-értékelési útmutató 2. megoldásából),
// és saját, érettségi szintű gyakorló feladatok (pont nélkül). Párja: ../tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, tort, SZUNET, lev } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
const x2 = 'x<sup>2</sup>';
const KIK = (html, ic) => sor('blue', ic || '≠', '<b>Kikötés:</b>  ' + html);
const PROBA = (html) => sor('green', '✓', 'Próba: ' + html);
const GY = 'Gyakorló feladat';
// kártya + megállás egy lépésben
const KARTYA = (say, n, szint, forras, pont, html) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [telj(feladat(n, szint, forras, pont, html)), telj(SZUNET().show)] });

module.exports = {
  id: 'erettsegi_5_3_algebrai_tortek_feladatmegoldas',
  course: 'Érettségi · 5. Algebrai kifejezések',
  lesson: 'Algebrai törtek – feladatok',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Az előző videóban megismerted az algebrai törteket. Most hat feladaton gyakoroljuk őket.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Kérdezek valamit: mennyi a 2026 négyzet mínusz 4-szer 2026 plusz 4, osztva 2026 négyzet mínusz 4-gyel? Számológép nélkül is megy, a második feladatnál megmutatom, hogyan.',
      show: [{ t: 'iras', text: '(2026² − 4·2026 + 4) / (2026² − 4) = ?', at: 0.25 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.2 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.5 }] },
    { say: 'Lesz értelmezési tartomány, egyszerűsítés, szorzás, kivonás, egy igazi érettségi feladat 2020-ból, és a végén egy emeletes tört.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Értelmezési tartomány', szo: 'értelmezési' }, { html: 'Egyszerűsítés', szo: 'egyszerűsítés' },
        { html: 'Érettségi feladat', szo: 'érettségi' }, { html: 'Emeletes tört', szo: 'emeletes' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.55 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 5. Algebrai kifejezések · 5.3', title: 'Algebrai törtek – feladatok', steps: [] },
    // 2
    { kicker: 'Módszer', title: 'A recept', steps: [
      { say: 'Mielőtt belevágunk: minden feladat ugyanazzal a recepttel megy.', show: kiemelt('blue', 'A recept', 'Kikötés ⟶ szorzattá alakítás ⟶ egyszerűsítés ⟶ próba') },
      { say: 'Először a kikötés: mikor nulla a nevező? Mindig a kiinduló alakból!', show: KIK('a kiinduló nevezőkből, még az egyszerűsítés előtt', '1') },
      { say: 'Aztán szorzattá alakítunk: kiemelés, nevezetes azonosságok.', show: sor('green', '2', 'szorzattá alakítás: kiemelés, nevezetes azonosság') },
      { say: 'Egyszerűsíteni csak szorzótényezővel szabad. Végül egy próbaszámmal ellenőrzünk.', show: sor('purple', '3', 'egyszerűsítés csak szorzótényezővel   –   a végén próba') },
    ] },
    // 3
    { kicker: '1. feladat', title: 'Értelmezési tartomány', steps: [
      KARTYA('Add meg az x plusz 2, per x négyzet mínusz 5x tört értelmezési tartományát!', 1, 1, GY, null,
        `Adja meg az alábbi algebrai tört értelmezési tartományát a valós számok halmazán!\n${T('x + 2', `${x2} − 5x`)}`),
    ] },
    // 4
    { kicker: '1. feladat', title: '1. megoldás', steps: [
      { say: 'Nézzük a megoldást! Itt a tört még egyszer.', show: sor('indigo', '?', T('x + 2', `${x2} − 5x`)) },
      { say: 'Csak a nevező számít: mikor nulla? x négyzet mínusz 5x egyenlő nulla. Kiemelünk x-et: x szorozva x mínusz 5-tel egyenlő nulla.', show: [lev(`${x2} − 5x`, '0', 'kiemelés'), lev('x(x − 5)', '0', 'valamelyik tényező 0')] },
      { say: 'Egy szorzat akkor nulla, ha valamelyik tényezője nulla. Az első tényezőből x egyenlő 0. A másodikból x mínusz 5 egyenlő nulla, vagyis x egyenlő 5.', show: [lev('x<sub>1</sub>', '0'), lev('x − 5', '0', '+ 5', { uj: true }), lev('x<sub>2</sub>', '5')] },
      { say: 'Ezt a két számot kizárjuk. Az értelmezési tartomány a valós számok, a 0 és az 5 kivételével.', show: valasz('x ≠ 0   és   x ≠ 5') },
      { say: 'Tipikus hiba: a mínusz 2-t is kizárják, mert ott a számláló nulla. Pedig ott a tört értéke egyszerűen nulla, ez megengedett.', show: sor('red', '!', 'a számláló nulla helye (x = −2) <b>nem</b> kizárt: ott a tört értéke 0') },
    ] },
    // 5
    { kicker: '2. feladat', title: 'Egyszerűsítés, aztán behelyettesítés', steps: [
      KARTYA('Egyszerűsítsd az x négyzet mínusz 6x plusz 9, per x négyzet mínusz 9 törtet, aztán számold ki az értékét x egyenlő 5-nél!', 2, 1, GY, null,
        `Egyszerűsítse az alábbi törtet! Számítsa ki az értékét, ha x = 5!\n${T(`${x2} − 6x + 9`, `${x2} − 9`)}`),
    ] },
    // 6
    { kicker: '2. feladat', title: '2. megoldás', steps: [
      { say: 'Nézzük a megoldást!', show: sor('indigo', '?', T(`${x2} − 6x + 9`, `${x2} − 9`) + '   x = 5') },
      { say: 'Kikötés: x négyzet mínusz 9 nem lehet nulla, tehát x nem lehet 3 és mínusz 3.', show: KIK(`${x2} − 9 ≠ 0   ⟶   x ≠ 3,   x ≠ −3`) },
      { say: 'A számláló teljes négyzet: x mínusz 3 a négyzeten. A nevező két négyzet különbsége. Egyszerűsítünk egy x mínusz 3-mal.',
        show: sor('green', '1', `${T('(x − 3)<sup>2</sup>', '(x − 3)(x + 3)')} = ${T('<s>(x − 3)</s>(x − 3)', '<s>(x − 3)</s>(x + 3)')} = ${T('x − 3', 'x + 3')}`) },
      { say: 'Most már könnyű behelyettesíteni: 5 mínusz 3 per 5 plusz 3, az 2 per 8, vagyis egy negyed.', show: valasz(`${T('x − 3', 'x + 3')};      x = 5:  ${T('2', '8')} = <b>${T('1', '4')}</b>`) },
      { say: 'A próba itt magától adódik. A régi alakba 5-öt írva 4 per 16 jön ki, az is egy negyed.', show: PROBA(`x = 5 → régi alak: ${T('4', '16')} = ${T('1', '4')}, új alak: ${T('2', '8')} = ${T('1', '4')} ✓`) },
      { say: 'És a videó eleji kérdés? Az is ugyanez a tört, csak x helyén 2026 áll. A számláló x mínusz 2 a négyzeten, a nevező x mínusz 2, szorozva x plusz 2-vel. Egyszerűsítés után x mínusz 2 per x plusz 2, vagyis 2024 per 2028, ami 506 per 507.',
        show: sor('purple', '💡', `fejtörő:   ${T('(x − 2)<sup>2</sup>', '(x − 2)(x + 2)')} = ${T('x − 2', 'x + 2')} = ${T('2024', '2028')} = ${T('506', '507')}`) },
    ] },
    // 7
    { kicker: '3. feladat', title: 'Szorzás', steps: [
      KARTYA('Végezd el a szorzást, és egyszerűsíts!', 3, 2, GY, null,
        `Végezze el a kijelölt műveletet, és hozza a legegyszerűbb alakra! Adja meg a kikötést is!\n${T(`${x2} − 4`, 'x + 1')} · ${T(`${x2} + x`, 'x − 2')}`),
    ] },
    // 8
    { kicker: '3. feladat', title: '3. megoldás', steps: [
      { say: 'Lássuk a megoldást! Itt a szorzat még egyszer.', show: sor('indigo', '?', `${T(`${x2} − 4`, 'x + 1')} · ${T(`${x2} + x`, 'x − 2')}`) },
      { say: 'Kikötés: a két nevező x plusz 1 és x mínusz 2. Tehát x nem lehet mínusz 1 és 2.', show: KIK('x ≠ −1   és   x ≠ 2') },
      { say: 'Ne szorozz be! Előbb bontsunk tényezőkre: x négyzet mínusz 4 az x mínusz 2, szorozva x plusz 2-vel. Az x négyzet plusz x-ből kiemelünk x-et.',
        show: sor('green', '1', `= ${T('(x − 2)(x + 2)', 'x + 1')} · ${T('x(x + 1)', 'x − 2')}`) },
      { say: 'Egyszerűsítünk az x mínusz 2-vel és az x plusz 1-gyel is. Marad x szorozva x plusz 2-vel.', show: sor('purple', '2', `= ${T('<s>(x − 2)</s>(x + 2) · x<s>(x + 1)</s>', '<s>(x + 1)</s><s>(x − 2)</s>')} = x(x + 2)`) },
      { say: 'Az eredmény x szorozva x plusz 2-vel, ha x nem mínusz 1 és nem 2. Próba: x egyenlő 3-nál a régi alak 5 per 4, szorozva 12 per 1-gyel, az 15. Az új alak 3-szor 5, az is 15.',
        show: [valasz('x(x + 2),   ha  x ≠ −1,  x ≠ 2'), PROBA('x = 3 → régi alak: 15, új alak: 15 ✓')] },
      { say: 'Tipikus hiba: valaki előbb beszoroz, és egy negyedfokú számlálóval küzd. Mindig előbb bonts tényezőkre!', show: jegyzet('Előbb tényezőkre bontás, csak utána szorzás!') },
    ] },
    // 9
    { kicker: '4. feladat', title: 'Kivonás', steps: [
      KARTYA('Végezd el a kivonást: 3 per x, mínusz 2 per x plusz 2!', 4, 2, GY, null,
        `Végezze el a kijelölt műveletet! Adja meg a kikötést is!\n${T('3', 'x')} − ${T('2', 'x + 2')}`),
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás', steps: [
      { say: 'Lássuk a megoldást!', show: sor('indigo', '?', `${T('3', 'x')} − ${T('2', 'x + 2')}`) },
      { say: 'Kikötés: x nem lehet 0 és mínusz 2.', show: KIK('x ≠ 0   és   x ≠ −2') },
      { say: 'A közös nevező x szorozva x plusz 2-vel. Az első törtet x plusz 2-vel bővítjük, a másodikat x-szel.', show: sor('blue', '1', `= ${T('3(x + 2) − 2x', 'x(x + 2)')}`) },
      { say: 'A számlálóban 3x plusz 6 mínusz 2x, az x plusz 6.', show: sor('green', '2', `= ${T('3x + 6 − 2x', 'x(x + 2)')} = ${T('x + 6', 'x(x + 2)')}`) },
      { say: 'Ez a végeredmény. Próba: x egyenlő 2-nél a régi alak 3 per 2 mínusz 2 per 4, az 1. Az új alak 8 per 8, az is 1.',
        show: [valasz(`${T('x + 6', 'x(x + 2)')},   ha  x ≠ 0,  x ≠ −2`), PROBA('x = 2 → régi alak: 1, új alak: 1 ✓')] },
      { say: 'Tipikus hiba: számlálót a számlálóból, nevezőt a nevezőből vonnak ki. Így 1 per mínusz 2 jönne ki, a próba ezt azonnal lebuktatja.', show: sor('red', '✗', `${T('3 − 2', 'x − (x + 2)')}   –   így nem lehet kivonni!`) },
    ] },
    // 11
    { kicker: '5. feladat', title: 'Érettségi feladat: törtes egyenlet', steps: [
      KARTYA('És most egy igazi érettségi feladat, 2020 májusából, 6 pontért. Oldd meg az egyenletet a valós számok halmazán: x négyzet mínusz 4x plusz 4, per x négyzet mínusz 4, egyenlő 2.', 5, 2, '2020. május · II. A rész, 13. a)', 6,
        `Oldja meg az alábbi egyenletet a valós számok halmazán!\n${T(`${x2} − 4x + 4`, `${x2} − 4`)} = 2`),
      { say: 'Az ötlet: ne szorozz be rögtön! Előbb egyszerűsítsd a bal oldalt, úgy, ahogy az előző feladatokban.', show: kiemelt('amber', 'Ötlet', 'Előbb a kikötés, aztán egyszerűsítsd a bal oldali törtet!') },
    ] },
    // 12
    { kicker: '5. feladat', title: '5. megoldás', steps: [
      { say: 'Az első lépés a kikötés, ez az első pont. A nevező x négyzet mínusz 4, tehát x nem lehet 2 és mínusz 2.', show: KIK(`${x2} − 4 ≠ 0   ⟶   x ≠ 2,   x ≠ −2`) },
      { say: 'Szorzattá alakítjuk a számlálót és a nevezőt. Felül x mínusz 2 a négyzeten, alul x plusz 2-szer x mínusz 2.', show: [lev(T(`${x2} − 4x + 4`, `${x2} − 4`), '2', 'szorzattá alakítás'), lev(T('(x − 2)<sup>2</sup>', '(x + 2)(x − 2)'), '2', 'egyszerűsítés (x − 2)-vel')] },
      { say: 'Egyszerűsítünk az x mínusz 2-vel. Ezt szabad, mert x nem 2. Marad x mínusz 2 per x plusz 2, egyenlő 2.', show: lev(T('x − 2', 'x + 2'), '2', '· (x + 2)') },
      { say: 'Mindkét oldalt megszorozzuk x plusz 2-vel: x mínusz 2 egyenlő 2-szer x plusz 2, vagyis 2x plusz 4.', show: [lev('x − 2', '2(x + 2)', 'zárójelbontás'), lev('x − 2', '2x + 4', '− x')] },
      { say: 'Kivonunk x-et mindkét oldalból: mínusz 2 egyenlő x plusz 4. Aztán kivonunk 4-et: mínusz 6 egyenlő x.', show: [lev('−2', 'x + 4', '− 4'), lev('−6', 'x')] },
      { say: 'Végül az ellenőrzés: a mínusz 6 nem kizárt szám. Behelyettesítve a számláló 64, a nevező 32, a hányados 2. Jó!', show: sor('green', '✓', `ellenőrzés:  x = −6 → ${T('36 + 24 + 4', '36 − 4')} = ${T('64', '32')} = 2 ✓`) },
    ] },
    // 13
    { kicker: '5. feladat', title: '5. válasz és pontozás', steps: [
      { say: 'Az egyenlet egyetlen megoldása a mínusz 6.', show: valasz('x = <b>−6</b>') },
      { say: 'A pontozás: értelmezési tartomány 1 pont, szorzattá alakítás 1, egyszerűsítés 1, rendezés 1, az x egyenlő mínusz 6 1 pont, és az ellenőrzés is 1. Összesen 6 pont.',
        show: pontok('kikötés 1 + szorzattá alakítás 1 + egyszerűsítés 1 + rendezés 1 + x = −6: 1 + ellenőrzés 1 = 6 pont') },
      { say: 'Az útmutató szerint a kikötés pontja akkor is jár, ha a végén behelyettesítéssel ellenőrzöl.', show: jegyzet('A kikötés pontja behelyettesítéses ellenőrzéssel is megszerezhető.') },
      { say: 'És a tipikus hiba! Ha valaki rögtön beszoroz, másodfokú egyenletet kap: x négyzet plusz 4x mínusz 12 egyenlő nulla. Ennek két gyöke van, a 2 és a mínusz 6.',
        show: sor('red', '!', `beszorozva:   ${x2} + 4x − 12 = 0   ⟶   x = 2   vagy   x = −6`) },
      { say: 'De a 2-t kikötöttük! Az nem megoldás, ott a nevező nulla. Aki ezt nem veszi észre, két megoldást ad, és pontot veszít.', show: sor('red', '✗', 'x = 2 nem megoldás: ott a nevező 0   –   ezért kell a kikötés!') },
    ] },
    // 14
    { kicker: '6. feladat', title: 'Emeletes tört', steps: [
      KARTYA('Az utolsó feladat egy emeletes tört: 1 mínusz 1 per x, osztva x mínusz 1 per x-szel. Hozd a legegyszerűbb alakra!', 6, 3, GY, null,
        `Hozza a legegyszerűbb alakra! Adja meg a kikötést is!\n<span style="font-size:1.3em">${T(`1 − ${T('1', 'x')}`, `x − ${T('1', 'x')}`)}</span>`),
    ] },
    // 15
    { kicker: '6. feladat', title: '6. megoldás', steps: [
      { say: 'Nézzük a megoldást! Itt az emeletes tört még egyszer.', show: sor('indigo', '?', `<span style="font-size:1.3em">${T(`1 − ${T('1', 'x')}`, `x − ${T('1', 'x')}`)}</span>`) },
      { say: 'Kikötés: a kis törtek miatt x nem lehet 0. A nagy törtvonal alatti rész sem lehet nulla: x mínusz 1 per x nulla, ha x négyzet egyenlő 1. Tehát x nem lehet 1 és mínusz 1 sem.',
        show: KIK(`x ≠ 0;   x − ${T('1', 'x')} ≠ 0  ⟶  ${x2} ≠ 1  ⟶  x ≠ 1,  x ≠ −1`) },
      { say: 'A trükk: felül és alul is minden tagot megszorzunk x-szel. Így eltűnnek a kis törtek: felül x mínusz 1, alul x négyzet mínusz 1.', show: sor('blue', '1', `· x  felül és alul:   ${T('x − 1', `${x2} − 1`)}`) },
      { say: 'A nevező két négyzet különbsége. Egyszerűsítünk az x mínusz 1-gyel, és 1 marad felül! Nem nulla, hanem 1.', show: sor('green', '2', `${T('1 · <s>(x − 1)</s>', '<s>(x − 1)</s>(x + 1)')} = ${T('1', 'x + 1')}`) },
      { say: 'Az eredmény 1 per x plusz 1. Próba: x egyenlő 2-nél felül egy fél, alul három ketted, a hányados egyharmad. Az új alak is egyharmad.',
        show: [valasz(`${T('1', 'x + 1')},   ha  x ≠ 0,  x ≠ 1,  x ≠ −1`), PROBA(`x = 2 → régi alak: ${T('1', '3')}, új alak: ${T('1', '3')} ✓`)] },
    ] },
    // 16
    { kicker: 'Vizsgatipp', title: 'Mire figyelj?', steps: [
      { say: 'Nézzük, mit tanultunk! A kikötés mindig az első sor, és a végén ellenőrizd vele a megoldásokat.', show: sor('blue', '1', 'kikötés az első sor   –   a végén vesd össze vele a megoldást') },
      { say: 'Egyenletnél is előbb egyszerűsíts: rövidebb, és nem jön elő hamis gyök.', show: sor('green', '2', 'egyenletnél is: előbb egyszerűsíts!') },
      { say: 'Ha minden tényező kiesik felül, 1 marad, nem nulla.', show: sor('purple', '3', 'ha felül minden kiesik:   <b>1</b> marad, nem 0') },
      { say: 'És a próba: fél perc, és biztos lehetsz a dolgodban.', show: sor('amber', '4', 'próba egy kényelmes számmal (2, 3, 5)') },
    ] },
    // 17
    { kicker: 'Zárás', title: 'Házi kihívás', steps: [
      { say: 'Ügyes voltál! Jöjjön a házi kihívás: végezd el a kivonást: 1 per x mínusz 2, mínusz 4 per x négyzet mínusz 4. Add meg a kikötést is!',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 2, forras: GY, html: `Végezze el a kijelölt műveletet, és egyszerűsítsen! Adja meg a kikötést is!\n${T('1', 'x − 2')} − ${T('4', `${x2} − 4`)}` } },
      { say: 'Segítség: a második nevező két négyzet különbsége, és benne van az első nevező. A végén még egyszerűsíthetsz!', show: jegyzet(`${x2} − 4 = (x − 2)(x + 2)   –   a végén egyszerűsíts!`) },
      { say: 'Ellenőrizd magad próbával! Ezzel az algebrai törtek a zsebedben vannak. Ügyes voltál, szia!', show: eredmeny('Megvannak az algebrai törtek! 💪') },
    ] },
  ],
};
