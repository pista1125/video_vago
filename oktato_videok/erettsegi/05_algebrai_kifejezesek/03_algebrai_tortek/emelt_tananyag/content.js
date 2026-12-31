// Érettségi · 5. Algebrai kifejezések · 5.3 Algebrai törtek · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/05-algebrai-kifejezesek/03-algebrai-tortek (theory.tsx, emelt részek)
// Emelt érettségi feladat ehhez az altémához nem volt: a videó a II. rész paraméteres és bizonyítós részeihez ad eszközt.
// Párja: ../emelt_feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 13.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, fej, tabla, tort, SZUNET, lev } = require('../../../../engine/elemek');

const T = tort;
const telj = (e) => ({ ...e, teljes: true });
// levezetés rögzített szélességű bal hasábbal (így a hosszú soroknál is egymás alatt maradnak az egyenlőségjelek)
const HX = (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:560px;white-space:nowrap">${b}</span>`, j, muv, o);
const NAGY = (h) => `<span style="font-size:1.3em">${h}</span>`;   // emeletes törthöz: a belső törtek így is olvashatók
// tört soronkénti átalakítása (üres bal oldal); az eredeti kifejezés sora elé { jel: ' ' } kell
const KI = (j, muv, o) => lev('', `<span style="display:inline-block;min-width:700px;white-space:nowrap">${j}</span>`, muv, o);
const x2 = 'x<sup>2</sup>';
const KIK = (html, ic) => sor('blue', ic || '≠', '<b>Kikötés:</b>  ' + html);
const PROBA = (html) => sor('green', '✓', 'Próba: ' + html);
const O5 = '1.6fr 1fr 1fr 1fr 1fr';

module.exports = {
  id: 'erettsegi_5_3_emelt_algebrai_tortek',
  course: 'Érettségi · Emelt szint · 5. Algebrai kifejezések',
  lesson: 'Algebrai törtek emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez az algebrai törtek emelt szintű kiegészítője. Önálló emelt feladat nem volt belőle, de a második rész paraméteres és bizonyítós részeihez ez az eszköz kell.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Mely n egész számokra lesz egész szám az n négyzet plusz 5, osztva n plusz 1-gyel?',
      show: [{ t: 'iras', text: '(n² + 5) / (n + 1)  egész?', at: 0.3 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Próbálgatással találsz néhányat. De hogyan bizonyítod, hogy megvan az összes? A videó közben kiderül.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.55 }] },
    { say: 'Ma ezekről lesz szó: emeletes törtek, az egész rész leválasztása, az x plusz egy per x trükk, és a paraméteres tört.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Emeletes tört', szo: 'emeletes' }, { html: 'Egész rész leválasztása', szo: 'egész rész' },
        { html: 'x + 1/x trükk', szo: 'trükk' }, { html: 'Paraméteres tört', szo: 'paraméteres tört' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 5.3', title: 'Algebrai törtek emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelten?', steps: [
      { say: 'Az alapok ugyanazok, mint középszinten: kikötés, szorzattá alakítás, egyszerűsítés. Emelten ezekre épül a második rész sok feladata.', show: kiemelt('purple', 'Az alap ugyanaz', 'kikötés ⟶ szorzattá alakítás ⟶ egyszerűsítés') },
      { say: 'Az első eszköz az emeletes tört: amikor tört van a törtben.', show: sor('blue', '1', `emeletes tört:   ${T(`1 − ${T('1', 'x')}`, 'x + 1')}`) },
      { say: 'A második: mikor lesz egy tört egész szám? Ez a számelméleti feladatokban jön elő.', show: sor('green', '2', `mikor egész?   ${T('2n + 7', 'n + 1')}`) },
      { say: 'A harmadik a reciprokos trükk, a negyedik a paraméter. Paraméteres feladatban az a kérdés: mely értékekre igaz valami?', show: sor('amber', '3', `x + ${T('1', 'x')}  trükk;    paraméteres tört:   ${T('x − a', `${x2} − 4`)}`) },
    ] },
    // 3
    { kicker: 'Emeletes tört', title: 'Emeletes törtek: osztással', steps: [
      { say: 'Itt egy emeletes tört: 1 mínusz 1 per a négyzet, osztva 1 plusz 1 per a-val. A hosszabb vonal a főtörtvonal, az az osztás.', show: sor('indigo', '?', NAGY(T(`1 − ${T('1', 'a<sup>2</sup>')}`, `1 + ${T('1', 'a')}`))) },
      { say: 'Kikötés: a kis törtek miatt a nem lehet 0. A főtörtvonal alatt 1 plusz 1 per a áll, ez sem lehet nulla, tehát a nem lehet mínusz 1.', show: KIK(`a ≠ 0;   1 + ${T('1', 'a')} ≠ 0  ⟶  a ≠ −1`) },
      { say: 'Első módszer: felül és alul külön közös nevezőre hozunk, és a főtörtvonalat osztásnak olvassuk: a négyzet mínusz 1 per a négyzet, osztva a plusz 1 per a-val.',
        show: lev(T(`1 − ${T('1', 'a<sup>2</sup>')}`, `1 + ${T('1', 'a')}`), `<span style="display:inline-block;min-width:700px;white-space:nowrap">${T(`a<sup>2</sup> − 1`, 'a<sup>2</sup>')} : ${T('a + 1', 'a')}</span>`, 'reciprokkal szorzunk') },
      { say: 'A reciprokkal szorzunk, és a számlálót szorzattá alakítjuk. Kiesik az a plusz 1 és egy a. Marad a mínusz 1 per a.',
        show: [KI(`${T('(a − 1)<s>(a + 1)</s>', 'a · <s>a</s>')} · ${T('<s>a</s>', '<s>a + 1</s>')}`, 'egyszerűsítés'), KI(`<b>${T('a − 1', 'a')}</b>`)] },
    ] },
    // 4
    { kicker: 'Emeletes tört', title: 'Emeletes törtek: bővítéssel', steps: [
      { say: 'Második módszer, a gyorsabb: felül és alul minden tagot megszorzunk a belső nevezők közös többszörösével, itt a négyzettel. Egy lépésben eltűnnek az emeletek.',
        show: [KI(NAGY(T(`1 − ${T('1', 'a<sup>2</sup>')}`, `1 + ${T('1', 'a')}`)), 'bővítés a<sup>2</sup>-tel', { jel: ' ' }), KI(T('a<sup>2</sup> − 1', 'a<sup>2</sup> + a'), 'szorzattá alakítás')] },
      { say: 'Felül két négyzet különbsége áll, alul kiemeljük az a-t. Egyszerűsítünk az a plusz 1-gyel, és újra a mínusz 1 per a jön ki.',
        show: [KI(T('(a − 1)<s>(a + 1)</s>', 'a<s>(a + 1)</s>'), 'egyszerűsítés'), KI(`<b>${T('a − 1', 'a')}</b>`)] },
      { say: 'Mindkét út ugyanoda vezet. Próba: a egyenlő 2-nél felül háromnegyed, alul három ketted, a hányados egy fél. Az a mínusz 1 per a is egy fél.', show: PROBA(`a = 2 → régi alak: ${T('1', '2')}, új alak: ${T('1', '2')} ✓`) },
    ] },
    // 5
    { kicker: 'Emeletes tört', title: 'Kikötés emeletes törtnél', steps: [
      { say: 'Az emeletes törtnél két helyen bújik kikötés. Nézzük ezt: 1, osztva 1 mínusz 1 per x-szel.', show: sor('indigo', '?', NAGY(T('1', `1 − ${T('1', 'x')}`))) },
      { say: 'Az egyik: a belső tört nevezője. x nem lehet 0.', show: KIK('belső nevező:   x ≠ 0', '1') },
      { say: 'A másik: a főtörtvonal alatti teljes kifejezés. 1 mínusz 1 per x nulla, ha x egyenlő 1.', show: KIK(`főnevező:   1 − ${T('1', 'x')} ≠ 0   ⟶   x ≠ 1`, '2') },
      { say: 'Bővítünk x-szel, és x per x mínusz 1 jön ki. Ebből a végső alakból csak az x nem 1 látszik. Az x nem 0 elveszne! Ezért kell a kikötés az elején.',
        show: [KI(NAGY(T('1', `1 − ${T('1', 'x')}`)), 'bővítés x-szel', { jel: ' ' }), KI(T('x', 'x − 1'), 'ebből az x ≠ 0 már nem látszik!'), valasz(`${T('x', 'x − 1')},   ha  x ≠ 0,  x ≠ 1`)] },
      { say: 'Ugyanez osztásnál: az osztó tört számlálója is kikötést ad, mert a reciprokban nevező lesz. És a dolgozatban a főtörtvonalat mindig húzd hosszabbra, az egyenlőségjel magasságában!',
        show: jegyzet('Osztásnál az osztó számlálója is ≠ 0. A főtörtvonal legyen a leghosszabb!') },
    ] },
    // 6
    { kicker: 'Egész érték', title: 'Egész rész leválasztása', steps: [
      { say: 'Mely n egész számokra lesz egész a 2n plusz 7, per n plusz 1? A trükk: a számlálóban kialakítjuk a nevező többszörösét.', show: sor('indigo', '?', `${T('2n + 7', 'n + 1')}   egész,  n ∈ ℤ,  n ≠ −1`) },
      { say: 'A 2n plusz 7 az 2-szer n plusz 1, meg még 5.', show: sor('blue', '1', '2n + 7 = 2(n + 1) + 5') },
      { say: 'Így a tört szétesik: 2, plusz 5 per n plusz 1. Ez az egész rész leválasztása. Felül már csak egy szám maradt!', show: [lev(T('2n + 7', 'n + 1'), T('2(n + 1) + 5', 'n + 1'), 'tagonként osztunk'), lev('', `2 + ${T('5', 'n + 1')}`)] },
      { say: 'A 2 egész. Tehát az egész kifejezés pontosan akkor egész, ha az 5 per n plusz 1 egész, vagyis ha n plusz 1 osztója az 5-nek.', show: sor('purple', '2', `egész  ⟺  n + 1  osztója az 5-nek`) },
      { say: 'Az 5 osztói: 1 és 5, de a mínusz 1 és a mínusz 5 is! Ebből n egyenlő 0, 4, mínusz 2 és mínusz 6.', show: valasz('n + 1 ∈ {1; 5; −1; −5}   ⟶   n ∈ {<b>0; 4; −2; −6</b>}') },
    ] },
    // 7
    { kicker: 'Egész érték', title: 'A negatív osztók', steps: [
      { say: 'Nézzük meg táblázatban mind a négy esetet!', show: fej(['n + 1', '1', '5', '−1', '−5'], O5) },
      { say: 'Ha n plusz 1 egyenlő 1, akkor n nulla. Ha 5, akkor n 4. Ha mínusz 1, akkor n mínusz 2. Ha mínusz 5, akkor n mínusz 6.', show: tabla(['n', '0', '4', '−2', '−6'], O5) },
      { say: 'A tört értéke rendre 7, 3, mínusz 3 és 1. Mind egész, tehát mind a négy jó.', show: tabla(['a tört értéke', '7', '3', '−3', '1'], O5) },
      { say: 'A tipikus hiba: csak a pozitív osztókat nézik. Így a mínusz 2 és a mínusz 6 lemarad, és a megoldás fele elvész.', show: sor('red', '!', 'csak pozitív osztók  ⟶  a megoldás fele <b>elvész</b>') },
      { say: 'Ha a feladat egész számokat kér, a negatív osztók is kellenek. Ha pozitív egészeket, akkor nem.', show: jegyzet('„egész” ⟶ a negatív osztók is!     „pozitív egész” ⟶ csak a pozitívak') },
    ] },
    // 8
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő', steps: [
      { say: 'És itt a videó eleji kérdés! Mely n egészekre egész az n négyzet plusz 5, per n plusz 1?', show: sor('indigo', '?', `${T('n<sup>2</sup> + 5', 'n + 1')}   egész,  n ∈ ℤ,  n ≠ −1`) },
      { say: 'Most a számlálóban az n négyzet mínusz 1 a jó választás, mert az n plusz 1-szer n mínusz 1. Mellé még 6 kell.', show: sor('blue', '1', 'n<sup>2</sup> + 5 = (n + 1)(n − 1) + 6') },
      { say: 'Így a tört: n mínusz 1, plusz 6 per n plusz 1. Az n mínusz 1 egész, tehát n plusz 1-nek a 6 osztójának kell lennie.', show: [lev(T('n<sup>2</sup> + 5', 'n + 1'), T('(n + 1)(n − 1) + 6', 'n + 1'), 'tagonként osztunk'), lev('', `n − 1 + ${T('6', 'n + 1')}`)] },
      { say: 'A 6 osztói: plusz-mínusz 1, plusz-mínusz 2, plusz-mínusz 3 és plusz-mínusz 6. Ez nyolc eset.', show: sor('purple', '2', 'n + 1 ∈ {±1; ±2; ±3; ±6}') },
      { say: 'Mindegyikből kivonunk egyet. Nyolc megoldás van: mínusz 7, mínusz 4, mínusz 3, mínusz 2, 0, 1, 2 és 5. Így bizonyítottan megvan mind.', show: valasz('n ∈ {<b>−7; −4; −3; −2; 0; 1; 2; 5</b>}') },
      { say: 'Próba: n egyenlő 5-nél 30 per 6, az 5. Mínusz 7-nél 54 per mínusz 6, az mínusz 9. Egész!', show: PROBA(`n = 5 → ${T('30', '6')} = 5;    n = −7 → ${T('54', '−6')} = −9 ✓`) },
    ] },
    // 9
    { kicker: 'Reciprokos trükk', title: 'Az x + 1/x trükk', steps: [
      { say: 'Tudjuk, hogy x plusz 1 per x egyenlő 3. Mennyi az x négyzet plusz 1 per x négyzet? Az x-et ki sem kell számolni!', show: sor('indigo', '?', `x + ${T('1', 'x')} = 3   ⟶   ${x2} + ${T('1', x2)} = ?`) },
      { say: 'Emeljük négyzetre mindkét oldalt! A jobb oldalon 3 a négyzeten, az 9. A bal oldalon a középső tag kétszer x szorozva 1 per x-szel, az éppen 2.', show: [HX(`x + ${T('1', 'x')}`, '3', '( )<sup>2</sup>'), HX(`${x2} + 2 · x · ${T('1', 'x')} + ${T('1', x2)}`, '9', `x · ${T('1', 'x')} = 1`)] },
      { say: 'Tehát x négyzet plusz 2 plusz 1 per x négyzet egyenlő 9. Mindkét oldalból kivonunk 2-t: x négyzet plusz 1 per x négyzet egyenlő 7.', show: [HX(`${x2} + 2 + ${T('1', x2)}`, '9', '− 2'), HX(`${x2} + ${T('1', x2)}`, '<b>7</b>')] },
      { say: 'Általában: ha x plusz 1 per x egyenlő k, akkor a négyzetek összege k négyzet mínusz 2.', show: kiemelt('purple', 'Reciprokos azonosság', `${x2} + ${T('1', x2)} = (x + ${T('1', 'x')})<sup>2</sup> − 2`) },
      { say: 'Ugyanígy jön a köbös változat: x a köbön plusz 1 per x a köbön egyenlő k a köbön mínusz 3k. Itt 27 mínusz 9, az 18.', show: sor('amber', '💡', `x<sup>3</sup> + ${T('1', 'x<sup>3</sup>')} = k<sup>3</sup> − 3k = 27 − 9 = 18`) },
    ] },
    // 10
    { kicker: 'Paraméter', title: 'Paraméteres tört', steps: [
      { say: 'Most a számlálóban egy paraméter van, az a. Mikor értelmezhető, és mikor nulla az x mínusz a, per x négyzet mínusz 4?', show: sor('indigo', '?', `${T('x − a', `${x2} − 4`)}:   mikor értelmezhető?  mikor 0?`) },
      { say: 'Az értelmezés nem függ a-tól: csak a nevező számít, tehát x nem lehet 2 és mínusz 2.', show: KIK('x ≠ 2,   x ≠ −2   –   bármilyen a esetén') },
      { say: 'Egy tört akkor nulla, ha a számlálója nulla, a nevezője nem. A számláló x egyenlő a-nál nulla. Ha a nem 2 és nem mínusz 2, akkor ez megengedett hely: egy zérushely van, x egyenlő a.',
        show: sor('green', '1', 'a ≠ ±2:   a tört 0  ⟺  x = a') },
      { say: 'De ha a egyenlő 2? Akkor x mínusz 2 felül is, alul is ott van. Egyszerűsítve 1 per x plusz 2, ez sosem nulla. Az x egyenlő 2 pedig ki van zárva.',
        show: sor('red', '2', `a = 2:   ${T('<s>x − 2</s>', '<s>(x − 2)</s>(x + 2)')} = ${T('1', 'x + 2')}   –   sosem 0`) },
      { say: 'Ugyanígy a egyenlő mínusz 2-nél sincs zérushely. A paraméteres feladatnál mindig nézd meg külön a határeseteket!',
        show: valasz('a ≠ ±2: egy zérushely (x = a);    a = ±2: <b>nincs</b> zérushely') },
    ] },
    // 11
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egyszerűsítsd az x a köbön mínusz 1, per x négyzet mínusz 1 törtet! Segít a köbök különbségének azonossága. Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        pause: 5, show: [telj(feladat(0, 2, null, null, `Egyszerűsítse az alábbi törtet! Adja meg a kikötést is!\n${T('x<sup>3</sup> − 1', `${x2} − 1`)}`)), telj(SZUNET().show)] },
    ] },
    // 12
    { kicker: 'Gyakorlás', title: 'Most te jössz! – megoldás', steps: [
      { say: 'Kikötés: x négyzet mínusz 1 nem lehet nulla, tehát x nem lehet 1 és mínusz 1.', show: KIK(`${x2} − 1 ≠ 0   ⟶   x ≠ 1,   x ≠ −1`) },
      { say: 'A számláló két köb különbsége: a köb mínusz b köb egyenlő a mínusz b, szorozva a négyzet plusz ab plusz b négyzettel.', show: sor('blue', '1', `x<sup>3</sup> − 1 = (x − 1)(${x2} + x + 1)`) },
      { say: 'A nevező pedig x mínusz 1-szer x plusz 1. Egyszerűsítünk az x mínusz 1-gyel. Marad x négyzet plusz x plusz 1, per x plusz 1.', show: [HX(T('x<sup>3</sup> − 1', `${x2} − 1`), T(`<s>(x − 1)</s>(${x2} + x + 1)`, '<s>(x − 1)</s>(x + 1)'), 'egyszerűsítés'), HX('', T(`${x2} + x + 1`, 'x + 1'))] },
      { say: 'Az x négyzet plusz x plusz 1 tovább nem bontható, mert sosem nulla. Kész. Próba: x egyenlő 2-nél 7 per 3 mindkét alakban.',
        show: [valasz(`${T(`${x2} + x + 1`, 'x + 1')},   ha  x ≠ ±1`), PROBA(`x = 2 → régi alak: ${T('7', '3')}, új alak: ${T('7', '3')} ✓`)] },
    ] },
    // 13
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Emeletes törtnél bővíts a belső nevezők közös többszörösével. A kikötés: a belső nevezők és a főnevező sem lehet nulla.', show: sor('blue', '1', 'emeletes tört: bővíts;   kikötés: belső nevezők + főnevező') },
      { say: 'Mikor egész egy tört? Válaszd le az egész részt, hogy felül csak szám maradjon, és keresd az osztóit, a negatívakat is!', show: sor('green', '2', 'egész rész leválasztása  ⟶  osztók, a negatívak is!') },
      { say: 'Ha x plusz 1 per x adott, a négyzetek összege a négyzete mínusz 2.', show: sor('purple', '3', `${x2} + ${T('1', x2)} = (x + ${T('1', 'x')})<sup>2</sup> − 2`) },
      { say: 'Paraméternél pedig mindig nézd meg külön a határeseteket.', show: sor('amber', '4', 'paraméter: a határesetek külön!') },
      { say: 'A következő videóban emelt szintű feladatokon gyakoroljuk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt feladatok! 💪') },
    ] },
  ],
};
