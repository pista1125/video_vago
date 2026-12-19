// Érettségi · 2. Kombinatorika és gráfok · 2.4 Gráfok alapjai · TANANYAG (középszint)
// Forrás: skillup-academy/src/components/math/graduation/topics/02-kombinatorika-grafok/04-grafok (theory.tsx)
// Párja: ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const OT = { A: [300, 60], B: [560, 190], C: [470, 400], D: [130, 400], E: [40, 190] };
const NEV = { A: 'Anna', B: 'Béla', C: 'Cili', D: 'Dani', E: 'Emma' };
const bal = (id, pontok, o) => ({ t: 'graf', id, w: 620, h: 460, bal: true, pontok, ...o });

module.exports = {
  id: 'erettsegi_2_4_grafok',
  course: 'Érettségi · 2. Kombinatorika és gráfok',
  lesson: 'Gráfok alapjai',
  theme: 'blue',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a gráfokkal ismerkedünk meg. Pontok és vonalak, ennyi az egész, mégis rengeteg mindent le lehet velük írni.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a mai fejtörő! Öt ember találkozik. Mindenki pontosan három másikkal fog kezet. Meg lehet ezt csinálni?',
      show: [{ t: 'emojik', e: ['🧑', '👩', '👨', '👧', '👦'], at: 0.2 }, { t: 'iras', text: 'mindenki 3 kézfogás', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Próbáld ki papíron! Ugyanez a kérdés kétszer is szerepelt az érettségin. A videó közben megkapod a választ.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.6 }] },
    { say: 'Ma ezekről lesz szó: mi a gráf, mit jelent a fokszám, mi az a teljes gráf, és mikor nevezünk egy gráfot fának.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Pont és él', szo: 'mi a gráf' },
        { html: 'Fokszám', szo: 'fokszám' },
        { html: 'Teljes gráf', szo: 'teljes' },
        { html: 'Kör és fa', szo: 'fának' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · 2. Kombinatorika és gráfok · 2.4', title: 'Gráfok alapjai', steps: [] },
    // 2
    { kicker: 'Az érettségin', title: 'Hol jön elő az érettségin?', steps: [
      { say: 'A gráf az egyik legbiztosabb érettségi téma: 13 középszintű feladatsorból 12-ben volt.', show: kiemelt('blue', 'Szinte biztos pont', '13 középszintű feladatsorból 12-ben szerepelt.') },
      { say: 'Legtöbbször rajzolni kell: adott a fokszám, rajzolj hozzá gráfot. Ez 2 pont.', show: sor('green', '1', 'rajzolj gráfot megadott fokszámokkal – 2 pont') },
      { say: 'Máskor az élek számát kérdezik, vagy azt, hogy létezik-e ilyen gráf. Ez 2-3 pont.', show: sor('purple', '2', 'hány él? létezik-e? – 2–3 pont') },
      { say: 'A második részben egy szöveges helyzetet kell gráffal leírni, például egy bajnokságot.', show: sor('indigo', '3', 'bajnokság, ismeretség, szomszédság – 2–6 pont') },
      { say: 'Kevés fogalom, könnyű pontok. Nézzük!', show: jegyzet('Kevés fogalom, könnyű pontok!') },
    ] },
    // 3
    { kicker: 'Alapok', title: 'Pont, él, fokszám', steps: [
      { say: 'Itt van öt barát. Mindenki egy pont.', show: bal('g', OT, { nevek: NEV }) },
      { say: 'Ha ketten ismerik egymást, összekötöm őket. Ez a vonal az él.', show: [cs('g', { el: ['AB', 'AC', 'AD', 'CD', 'DE'] }), sor('blue', '1', 'pont (csúcs): egy ember')] },
      { say: 'Pont: egy ember. Él: egy ismeretség két ember között.', show: sor('blue', '2', 'él: egy ismeretség') },
      { say: 'És a fokszám? Az mondja meg, hány él indul ki a pontból. Annának három ismerőse van, tehát a fokszáma 3. Emmáé csak 1.',
        show: [cs('g', { pont: ['A'], tone: 'purple', fok: true }), sor('purple', '3', '<b>fokszám</b>: hány él indul a pontból')] },
      { say: 'A gráf tehát pontokból és a köztük futó élekből áll.', show: { ...kiemelt('blue', 'Gráf', 'Pontok (csúcsok) és az őket összekötő élek.'), teljes: true } },
    ] },
    // 4
    { kicker: 'Alapok', title: 'Nem a rajz számít', steps: [
      { say: 'Négy pont, mindenki mindenkivel össze van kötve. Középen keresztezi egymást két él. Van ott egy ötödik pont? Nincs!',
        show: bal('r', { A: [110, 70], B: [510, 70], C: [510, 390], D: [110, 390] }, { elek: ['AB', 'BC', 'CD', 'AD', 'AC', 'BD'] }) },
      { say: 'Pont csak ott van, ahol karikát rajzoltunk. A kereszteződés nem pont.', show: sor('red', '1', 'a <b>kereszteződés nem pont</b>!') },
      { say: 'Most elhúzom a D pontot. Figyeld, az élek vele mennek! Ez ugyanaz a gráf, csak máshogy rajzoltam le.',
        show: [cs('r', { mozog: { A: [310, 40], B: [570, 420], C: [50, 420], D: [310, 280] } }), sor('green', '2', 'ugyanaz a gráf, másképp rajzolva')] },
      { say: 'Az számít, ki kivel van összekötve. Az nem, hogy hová rajzolod a pontokat, vagy hogy egyenes-e az él.', show: sor('blue', '3', 'csak az számít, <b>ki kivel</b> van összekötve') },
    ] },
    // 5
    { kicker: 'Alapok', title: 'Egyszerű gráf', steps: [
      { say: 'Az érettségin többnyire egyszerű gráfokkal találkozol. Ez két dolgot tilt.', show: bal('e', { A: [150, 160], B: [480, 160], C: [310, 390] }, { elek: ['AB', 'BC', 'AC'], iv: { 'AB*': -55 } }) },
      { say: 'Nincs benne hurokél, tehát senki sincs önmagával összekötve.', show: [cs('e', { el: ['AA'], tone: 'red' }), sor('red', '1', 'nincs <b>hurok</b>')] },
      { say: 'És nincs benne többszörös él: két pont között legfeljebb egy él futhat.', show: [cs('e', { el: ['AB*'], tone: 'red' }), sor('red', '2', 'nincs <b>többszörös él</b>')] },
      { say: 'Ebből következik: ha n pont van, akkor egy pont fokszáma legfeljebb n mínusz 1 lehet, mert önmagán kívül ennyi pont van.',
        show: { ...kiemelt('blue', 'A legnagyobb fokszám', 'n pontú egyszerű gráfban egy pont foka legfeljebb <b>n − 1</b>.'), teljes: true } },
    ] },
    // 6
    { kicker: 'Fokszám', title: 'A fokszámok összege', steps: [
      { say: 'Most jön a téma legfontosabb összefüggése! Figyeld a számokat, ahogy berajzolom az éleket!', show: bal('f', OT, { fok: true }) },
      { say: 'Egy él. Két pontnál is eggyel nőtt a fokszám, mert az élnek két vége van.', show: [cs('f', { el: ['AB'] }), sor('blue', '1', '1 él:   1 + 1 = 2')] },
      { say: 'Még egy él, megint kettővel nő az összeg. És így tovább.', show: [cs('f', { el: ['BC', 'CD', 'DE', 'BD'] }), sor('blue', '2', '5 él:   1 + 3 + 2 + 3 + 1 = 10')] },
      { say: 'Minden él pontosan kettőt ad hozzá. Tehát a fokszámok összege az élek számának kétszerese.', show: eredmeny('fokszámok összege = 2 · élek száma') },
      { say: 'Ebből két dolog következik. Az összeg mindig páros. És ha az élek számát keresed, oszd el az összeget kettővel!',
        show: { ...kiemelt('purple', 'Két következmény', 'Az összeg mindig <b>páros</b>.      élek száma = összeg <b>: 2</b>'), teljes: true } },
    ] },
    // 7
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: öt ember', steps: [
      { say: 'És itt a videó eleji kérdés! Öt ember, mindenki három másikkal fog kezet. Az érettségin így szerepelt: van-e olyan gráf, amelynek 5 pontja van, és mindegyik pont fokszáma 3?',
        show: [{ ...feladat(0, 1, '2026. október · I. rész, 11. feladat', 3, 'Van-e olyan gráf, amelynek <b>5 pontja van, és mindegyik pont fokszáma 3</b>? Ha van, rajzoljon egyet, ha nincs, indokolja meg, hogy miért nincs!'), teljes: true }, { ...bal('v', A.kor('ABCDE', 260, 205, 190, 140), { w: 540, h: 400, fok: true }) }] },
      { say: 'Próbáljuk megrajzolni! Négy pontnál még összejön, de valaki mindig kilóg.', show: cs('v', { el: ['AB', 'BC', 'CD', 'DE', 'AE', 'AC', 'BD'] }) },
      { say: 'Nem ügyesség kérdése. Ha lenne ilyen gráf, a fokszámok összege 5-ször 3, vagyis 15 lenne.', show: sor('indigo', '1', 'összeg:   5 · 3 = 15') },
      { say: 'A 15 viszont páratlan, az összegnek pedig mindig párosnak kell lennie.', show: sor('red', '2', '15 páratlan ⟶ nem lehet 2 · élek száma') },
      { say: 'Tehát ilyen gráf nincs. Öt ember ezt nem tudja megcsinálni.', show: valasz('<b>Nincs</b> ilyen gráf.') },
    ] },
    // 8
    { kicker: 'Teljes gráf', title: 'Teljes gráf', steps: [
      { say: 'Ha minden pont minden másikkal össze van kötve, akkor teljes gráfról beszélünk. Hány éle van egy tízpontú teljes gráfnak? Ez is érettségi kérdés volt, 2 pontért.',
        show: bal('t', A.kor(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], 290, 225, 235, 190), { r: 26, tone: 'blue' }) },
      { say: 'Számolni szerencsére nem kell egyesével! Minden pontból 9 él indul, a tíz pontból összesen 10-szer 9, az 90.',
        show: [cs('t', { el: A.teljes(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']), leir: 'mind a 45 él berajzolása' }), sor('indigo', '1', 'minden pontból 9 él:   10 · 9 = 90')] },
      { say: 'De így minden élt kétszer számoltunk, mindkét végénél egyszer. Ezért felezünk: 45.', show: sor('red', '2', 'minden él kétszer szerepel   ⟶   : 2') },
      { say: 'Általában: n-szer n mínusz 1, osztva kettővel.', show: eredmeny(`élek száma = ${tort('n(n − 1)', '2')}`) },
      { say: 'Itt 45 él van.', show: { ...valasz(`${tort('10 · 9', '2')} = <b>45</b> él      (2022. május, I. rész, 2. feladat)`), teljes: true } },
    ] },
    // 9
    { kicker: 'Fogalmak', title: 'Összefüggő gráf és kör', steps: [
      { say: 'Két fogalom, ami gyakran előkerül. Ez a gráf összefüggő: bármelyik pontból bármelyikbe el lehet jutni az éleken.', show: [bal('o', { A: [120, 80], B: [380, 60], C: [540, 250], D: [330, 400], E: [70, 300] }, { elek: ['AB', 'BC', 'BE', 'DE', 'CD'] }), sor('green', '1', '<b>összefüggő</b>: bárhonnan bárhová el lehet jutni')] },
      { say: 'Ha két élt kitörlök, már nem az: szétesett két részre.', show: [cs('o', { torol: ['BE', 'CD'] }), sor('red', '2', 'két él nélkül szétesik: <b>nem összefüggő</b>')] },
      { say: 'Most visszarajzolom őket, és nézd ezt az utat! B, C, D, E, és vissza B-be. Ugyanoda értünk vissza, és közben semmit sem ismételtünk. Ez a kör.',
        show: [cs('o', { el: ['BC', 'CD', 'DE', 'EB'], tone: 'purple', vastag: true }), sor('purple', '3', '<b>kör</b>: visszaérsz a kezdőpontba, ismétlés nélkül')] },
      { say: 'A kör a gráfoknál nem kerek rajzot jelent, hanem zárt útvonalat!', show: jegyzet('A kör itt zárt útvonal, nem rajzolt karika!') },
    ] },
    // 10
    { kicker: 'Fa', title: 'Mi az a fa?', steps: [
      { say: 'Az olyan gráfot, amely összefüggő, és nincs benne kör, fának hívjuk. Ilyen például egy családfa vagy egy mappaszerkezet.', show: bal('f', { A: [300, 50], B: [150, 190], C: [450, 190], D: [60, 350], E: [230, 350], F: [380, 350], G: [550, 350] }, {}) },
      { say: 'Rajzoljuk meg! Minden új pont egy új éllel kapcsolódik be. Hét pont, hat él.', show: [cs('f', { el: ['AB', 'AC', 'BD', 'BE', 'CF', 'CG'], tone: 'green' }), sor('green', '1', 'fa: összefüggő, és <b>nincs benne kör</b>')] },
      { say: 'Mindig így van: ha n pontja van egy fának, akkor n mínusz 1 éle.', show: eredmeny('n pontú fa:   n − 1 él') },
      { say: 'Ha egy élt elveszek, szétesik. Ha egyet hozzáadok, kör keletkezik. A fa a legtakarékosabb összefüggő gráf.', show: [cs('f', { el: ['DE'], tone: 'red', szagg: true }), sor('red', '2', '+1 él ⟶ kör      −1 él ⟶ szétesik')] },
    ] },
    // 11
    { kicker: 'Rajzolás', title: 'Rajzolás megadott fokszámokból', steps: [
      { say: 'Ez a leggyakoribb feladat! Rajzolj egy hatpontú gráfot, amelyben a fokszámok 5, 4, 3, 2, 2, 2!',
        show: [{ ...feladat(0, 1, '2025. május · I. rész, 6. feladat', 2, 'Rajzoljon egy olyan hatpontú gráfot, melyben a csúcsok fokszáma <b>5, 4, 3, 2, 2, 2</b>.'), teljes: true }, bal('r', A.kor('ABCDEF', 270, 210, 200, 160), { w: 560, h: 420, fok: true })] },
      { say: 'Trükk: mindig a legnagyobb fokszámmal kezdj! Az 5-ös pont mindenkivel össze van kötve.', show: [cs('r', { pont: ['A'], tone: 'red', el: ['AB', 'AC', 'AD', 'AE', 'AF'] }), sor('red', '1', '5-ös: mindenkivel összekötöm')] },
      { say: 'Jön a 4-es. Egy éle már van, kell még három.', show: [cs('r', { pont: ['B'], tone: 'blue', el: ['BC', 'BD', 'BE'] }), sor('blue', '2', '4-es: még 3 él')] },
      { say: 'A 3-asnak már kettő van, egy hiányzik. Összekötöm azzal, akinek még csak egy éle van.', show: [cs('r', { pont: ['C'], tone: 'green', el: ['CF'] }), sor('green', '3', '3-as: még 1 él')] },
      { say: 'Ellenőrzés: 5, 4, 3, 2, 2, 2. Kész! Az ellenőrzést sose hagyd ki!', show: valasz('5, 4, 3, 2, 2, 2 ✓      összeg 18, él 9') },
    ] },
    // 12
    { kicker: 'Szövegből gráf', title: 'Mi a pont, és mi az él?', steps: [
      { say: 'A szöveges feladatoknál az első lépés mindig ugyanaz: döntsd el, mi a pont, és mi az él!', show: kiemelt('purple', 'Első lépés', 'Mi a <b>pont</b>? Mi az <b>él</b>?') },
      { say: 'Társaságnál: a pontok az emberek, az él az ismeretség vagy a kézfogás.', show: sor('blue', '👥', 'társaság:   pont = ember,   él = ismeretség, kézfogás') },
      { say: 'Bajnokságnál: a pontok a csapatok, az él egy lejátszott mérkőzés. A fokszám az, hogy hány meccset játszott a csapat.', show: sor('green', '⚽', 'bajnokság:   pont = csapat,   él = lejátszott mérkőzés') },
      { say: 'Úthálózatnál: a pontok a városok, az él az út.', show: sor('indigo', '🛣️', 'úthálózat:   pont = város,   él = út') },
      { say: 'Térképnél: a pontok a területek, az él azt jelenti, hogy szomszédosak.', show: sor('amber', '🗺️', 'térkép:   pont = terület,   él = közös határ') },
    ] },
    // 13
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 1.', steps: [
      { say: 'Most te jössz! Egy gráf pontjainak fokszáma 1, 2, 2, 3, 4 és 4. Hány éle van a gráfnak? És rajzolj is egy ilyet! Állítsd meg a videót, és próbáld meg!',
        show: [{ t: 'feladat', n: 0, szint: 1, teljes: true, html: 'Egy gráf pontjainak fokszáma: <b>1, 2, 2, 3, 4, 4</b>. Hány éle van? Rajzolj egy ilyen gráfot!' }, { ...SZUNET().show, teljes: true }], pause: 5 },
      { say: 'Az összeg: 1 meg 2 meg 2 meg 3 meg 4 meg 4, az 16. Ennek a fele 8, tehát 8 él van.', show: [bal('m', A.kor('ABCDEF', 250, 160, 190, 115), { w: 520, h: 320, fok: true }), sor('indigo', '1', '16 : 2 = <b>8</b> él')] },
      { say: 'A rajznál a két 4-essel kezdek, aztán jön a 3-as.', show: [cs('m', { el: ['AB', 'AC', 'AD', 'AE', 'BC', 'BD', 'BE', 'CF'] }), sor('green', '2', 'a két 4-essel kezdek')] },
      { say: 'A te rajzod másképp is kinézhet. Ha a fokszámok stimmelnek, jó!', show: valasz('8 él, a fokszámok: 4, 4, 3, 2, 2, 1 ✓') },
    ] },
    // 14
    { kicker: 'Gyakorlás', title: 'Most te jössz! – 2.', steps: [
      { say: 'Egy nyolccsapatos bajnokságban mindenki mindenkivel egyszer játszik. Eddig 19 mérkőzést játszottak le. Hány van még hátra?',
        show: { t: 'feladat', n: 0, szint: 1, html: 'Nyolc csapat mindegyike egyszer játszik mindegyikkel. Eddig <b>19 mérkőzést</b> játszottak le. Hány van még hátra?' } },
      SZUNET(),
      { say: 'A teljes bajnokság egy nyolcpontú teljes gráf. 8-szor 7 osztva 2-vel, az 28 mérkőzés.', show: sor('indigo', '1', `összesen:   ${tort('8 · 7', '2')} = 28 mérkőzés`) },
      { say: '28 mínusz 19, az 9. Kilenc mérkőzés van hátra.', show: valasz('28 − 19 = <b>9</b> mérkőzés van hátra.') },
      { say: 'Ha nálad 56 jött ki összesen, akkor lemaradt a felezés.', show: jegyzet('56 jött ki? Lemaradt a felezés!') },
    ] },
    // 15
    { kicker: 'Csapdák', title: 'Tipikus hibák', steps: [
      { say: 'Négy hiba, amit kerülj el! Az első: lemarad a felezés az élek számolásánál.', show: sor('red', '1', 'lemarad a <b>: 2</b>   –   az összeg az élek kétszerese') },
      { say: 'A második: a kereszteződést pontnak nézik.', show: sor('red', '2', 'a kereszteződés <b>nem pont</b>') },
      { say: 'A harmadik: a rajz végén elmarad az ellenőrzés. Számold meg minden pontnál az éleket!', show: sor('red', '3', 'rajz után <b>számold meg</b> a fokszámokat!') },
      { say: 'A negyedik: egy páros összeg még nem garancia. Ha az összeg páratlan, biztosan nincs ilyen gráf. Ha páros, akkor rajzolni kell.',
        show: sor('red', '4', 'páratlan összeg ⟶ biztosan nincs      páros összeg ⟶ próbáld megrajzolni!') },
    ] },
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A fokszámok összege az élek számának kétszerese, ezért mindig páros.', show: sor('blue', '1', 'fokszámok összege = 2 · élek száma   (páros!)') },
      { say: 'Az n pontú teljes gráfnak n-szer n mínusz 1 per 2 éle van.', show: sor('purple', '2', `teljes gráf:   ${tort('n(n − 1)', '2')} él`) },
      { say: 'A fa összefüggő, nincs benne kör, és n mínusz 1 éle van.', show: sor('green', '3', 'fa: összefüggő, körmentes, n − 1 él') },
      { say: 'Rajzolásnál a legnagyobb fokszámmal kezdj, és a végén ellenőrizz!', show: sor('amber', '4', 'rajz: a legnagyobb fokszámmal kezdj!') },
      { say: 'A következő videóban jönnek az érettségi feladatok. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 💪') },
    ] },
  ],
};
