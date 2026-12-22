// Érettségi · 3. Számok és számelmélet · 3.4 Normálalak, kerekítés, becslés · EMELT SZINTŰ TANANYAG + FELADATOK
// Forrás: skillup-academy …/graduation/topics/03-szamok-szamelmelet/04-normalalak-kerekites (theory.tsx, emelt rész)
// Érettségi feladatok: 2023. máj. 2. a), 2024. okt. 8. a), 2026. okt. 2. b), 2024. máj. 7. a) – 15 pont; pontozás a javítási útmutatókból.
// A középszintű párja: ../tananyag és ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 16.
const { sor, kiemelt, jegyzet, eredmeny, valasz, feladat, pontok, cs, tort, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const T = (k) => `10<sup>${k}</sup>`;
const BECSLES = (html) => sor('cyan', '≈', '<b>Becslés:</b> ' + html);
// egy érettségi feladat két dián: az elsőn a kártya és a megállás, a másodikon a megoldás
const ket = (d) => [{ ...d, steps: [d.steps[0]] }, { kicker: d.kicker, title: d.title + ' – megoldás', steps: d.steps.slice(1) }];

// Számegyenes tizedesvesszős címkékkel (a motor számegyenese tizedespontot írna ki). Ugyanaz, mint a ../tananyag-ban.
//   kulcsok: t (tengely), c0, c1 … (címkék), a szakaszok és a pontok saját kulcsa (rejtve; a ceruza húzza)
//   szak: [{ k, a, b, za, zb, tone, s }] – za/zb: zárt (teli) vagy nyitott (üres) karika;  pont: [{ k, v, s, tone }]
function egyenes(from, to, o = {}) {
  const W = o.W || 1500, H = o.H || 250, y = o.y || 150, L = 90, R = W - 90, X = (v) => L + (v - from) / (to - from) * (R - L);
  let b = A.resz('t', `<path d="M${L - 50} ${y}H${R + 46}M${R + 22} ${y - 15}L${R + 46} ${y}L${R + 22} ${y + 15}" fill="none" stroke="${A.VON}" stroke-width="5" stroke-linecap="round"/>`
    + (o.jelek || []).map((v) => `<line x1="${X(v)}" x2="${X(v)}" y1="${y - 10}" y2="${y + 10}" stroke="${A.VON}" stroke-width="3"/>`).join(''));
  (o.cimkek || []).forEach(([v, s], i) => { b += A.resz('c' + i, `<line x1="${X(v)}" x2="${X(v)}" y1="${y - 18}" y2="${y + 18}" stroke="${A.VON}" stroke-width="5"/>` + A.tx(X(v), y + 52, s, 40), o.rejtCimke); });
  const kor = (x, z, c) => `<circle cx="${x}" cy="${y}" r="15" fill="${z ? c : '#fff'}" stroke="${c}" stroke-width="6"/>`;
  (o.szak || []).forEach((s) => { const c = A.TON[s.tone || 'blue'];
    b += A.resz(s.k, A.huz(`M${X(s.a)} ${y}H${X(s.b)}`, c, 12, 'stroke-opacity=".8"') + (s.za == null ? '' : kor(X(s.a), s.za, c)) + (s.zb == null ? '' : kor(X(s.b), s.zb, c))
      + (s.s ? A.tx((X(s.a) + X(s.b)) / 2, y - 48, s.s, 38, { c }) : ''), true); });
  (o.pont || []).forEach((p) => { const c = A.TON[p.tone || 'red'];
    b += A.resz(p.k, `<path d="M${X(p.v)} ${y - 34}V${y + 34}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` + A.tx(X(p.v), y - 66, p.s, 44, { c, halo: true }), true); });
  return A.svg(W, H, b, o.sz);
}

// Téglalap a legkisebb és a legnagyobb lehetséges oldalakkal (a különbség eltúlozva)
const TEGLALAP = A.svg(1040, 470,
  A.resz('k', `<rect x="90" y="90" width="660" height="260" fill="#dfe8ff" stroke="${A.TON.blue}" stroke-width="6"/>` + A.tx(420, 220, 'legkisebb: 12,25 · 4,55', 40, { c: A.TON.blue }))
  + A.resz('n', `<rect x="60" y="60" width="720" height="320" fill="none" stroke="${A.TON.red}" stroke-width="6" stroke-dasharray="18 12"/>` + A.tx(420, 30, '12,25 … 12,35 cm', 40, { c: A.TON.red })
    + A.tx(805, 220, '4,55 … 4,65', 38, { c: A.TON.red, a: 'start' }) + A.tx(420, 420, 'legnagyobb: 12,35 · 4,65', 40, { c: A.TON.red }), true), 700);

module.exports = {
  id: 'erettsegi_3_4_emelt_normalalak',
  course: 'Érettségi · Emelt szint · 3. Számok és számelmélet',
  lesson: 'Közelítő értékek emelt szinten',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a normálalak és a kerekítés emelt szintű kiegészítője. A két középszintű videóra építünk.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Töltsünk meg egy 2 decis poharat finom homokkal. Mit gondolsz, hány homokszem van benne? Ezer? Egymillió? Egymilliárd?',
      show: [{ t: 'emojik', e: ['🥛', '⏳'], at: 0.2 }, { t: 'iras', text: '2 dl homok = ? szem', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj most! Ez egy emelt szintű érettségi feladat volt, a videó végén kiszámoljuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mekkora lehetett a kerekítés előtti szám, mi az abszolút és a relatív hiba, hogyan terjed a hiba a műveletekben, és négy érettségi feladat.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Kerekítési intervallum', szo: 'kerekítés előtti' }, { html: 'Abszolút és relatív hiba', szo: 'abszolút' },
        { html: 'Hiba a műveletekben', szo: 'terjed' }, { html: 'Érettségi feladatok', szo: 'négy' }] } },
    { say: 'Számológépet elő, és kezdjük!', show: [{ t: 'emojik', e: ['🧮', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 3.4', title: 'Közelítő értékek emelt szinten', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten 13 feladatsorból 4-ben volt ilyen feladat, mindig egy hosszabb feladat 3-5 pontos része.', show: kiemelt('purple', 'Emelt szinten', '13 feladatsorból <b>4</b>-ben, egy feladat 3–5 pontos részeként.') },
      { say: 'Az átváltások összetettebbek: mérföld per gallonból liter per száz kilométer, köbmilliméterből deciliter.', show: sor('blue', '1', 'összetett egységek: mérföld/gallon ⟶ liter/100 km') },
      { say: 'Sokszor egy becslés a feladat: hány homokszem, hány zabszem van valamiben.', show: sor('green', '2', 'nagyságrendi becslés, normálalakban') },
      { say: 'És a szóbelin, meg a gondolkodós kérdéseknél előjön a hiba is: mekkora lehetett a pontos érték, ha csak a kerekítettet ismerjük?', show: sor('amber', '3', 'hiba: mekkora lehetett a pontos érték?') },
    ] },
    // 3
    { kicker: 'Hiba', title: 'Kerekítési intervallum', steps: [
      { say: 'Egy szakasz hossza tized centiméterre kerekítve 4,7 centiméter. Mekkora lehetett valójában?',
        show: A.abra('e', egyenes(4.6, 4.8, { jelek: [4.61, 4.62, 4.63, 4.64, 4.66, 4.67, 4.68, 4.69, 4.71, 4.72, 4.73, 4.74, 4.76, 4.77, 4.78, 4.79],
          cimkek: [[4.6, '4,6'], [4.65, '4,65'], [4.7, '4,7'], [4.75, '4,75'], [4.8, '4,8']],
          szak: [{ k: 'i', a: 4.65, b: 4.75, za: true, zb: false, tone: 'purple' }], pont: [{ k: 'p', v: 4.7, s: '4,7 cm' }] }), 'számegyenes 4,6 és 4,8 között') },
      { say: 'Minden olyan szám 4,7 lesz, ami közelebb van hozzá, mint a 4,6-hoz vagy a 4,8-hoz. Vagyis a két szomszédos felezőpont között van.', show: cs('e', { mutat: ['p', 'i'] }) },
      { say: 'A 4,65 felfelé kerekedik, 4,7 lesz, ezért ez a végpont benne van: teli karika. A 4,75 viszont már 4,8 lenne, ez a végpont nincs benne: üres karika.',
        show: sor('purple', '1', '4,65 ≤ x &lt; 4,75      vagyis      x ∈ [4,65; 4,75[') },
      { say: 'A legnagyobb hiba a kerekítési egység fele: itt 0,05 centiméter. Általában: ha d pontosságra kerekítettünk, a pontos érték a mínusz d per kettő és a plusz d per kettő között van.',
        show: kiemelt('purple', 'Kerekítési intervallum', `a − ${tort('d', '2')} ≤ x &lt; a + ${tort('d', '2')}      a legnagyobb hiba: ${tort('d', '2')}`) },
      { say: 'Ezért fogadott el a 2025-ös útmutató a középszintű feladatnál 7894 és 7921 között bármit: a 2,83 perc maga is kerekített érték volt.', show: jegyzet('2,83 perc kerekítve ⟶ a pontos érték: 2,825 ≤ x &lt; 2,835') },
    ] },
    // 4
    { kicker: 'Hiba', title: 'Abszolút és relatív hiba', steps: [
      { say: 'Az abszolút hiba az, hogy mennyit tévedtünk. Ugyanabban a mértékegységben mérjük, mint a mennyiséget.', show: sor('blue', '1', '<b>abszolút hiba</b>: Δx = |pontos − közelítő|') },
      { say: 'A relatív hiba azt mondja meg, hogy ez a tévedés a mennyiséghez képest mekkora. Általában százalékban adjuk meg.', show: sor('purple', '2', `<b>relatív hiba</b>: ${tort('Δx', 'x')}   (százalékban)`) },
      { say: 'Melyik mérés pontosabb? Egy 100 méteres futópálya, plusz-mínusz 1 méter. Vagy egy 5 centis csavar, plusz-mínusz 1 milliméter?', show: sor('amber', '?', '100 m ± 1 m      vagy      5 cm ± 1 mm') },
      { say: 'Az abszolút hiba az elsőnél nagyobb: 1 méter. De a relatív hiba csak 1 százalék. A csavarnál 1 milliméter az 5 centinek a 2 százaléka.', show: [sor('green', '🏃', `${tort('1 m', '100 m')} = 1%`), sor('red', '🔩', `${tort('1 mm', '50 mm')} = 2%`)] },
      { say: 'Tehát a futópálya mérése a pontosabb. Különböző nagyságú dolgokat mindig a relatív hibával hasonlíts össze!', show: valasz('a 100 m-es mérés a pontosabb (1% &lt; 2%)') },
    ] },
    // 5
    { kicker: 'Hibaterjedés', title: 'Összeadás és kivonás', steps: [
      { say: 'Két mennyiség: a 10,2 plusz-mínusz 0,1, és b 10,0 plusz-mínusz 0,1. Mekkora lehet az összegük?', show: sor('blue', '📏', 'a = 10,2 ± 0,1      b = 10,0 ± 0,1') },
      { say: 'Az összeg legkisebb értéke a két legkisebb összege, a legnagyobb a két legnagyobbé: 20,2 plusz-mínusz 0,2. Az abszolút hibák összeadódnak.', show: sor('green', '+', 'a + b:   20,0 … 20,4   =   20,2 ± <b>0,2</b>') },
      { say: 'És a különbség? A legkisebb: a legkisebb a-ból a legnagyobb b. A legnagyobb: a legnagyobb a-ból a legkisebb b. Az abszolút hibák itt is összeadódnak!', show: sor('purple', '−', 'a − b:   10,1 − 10,1 = 0  …  10,3 − 9,9 = 0,4   =   0,2 ± <b>0,2</b>') },
      { say: 'És most nézd a relatív hibát! Az a és a b hibája kb. 1 százalék volt. A különbségé 0,2 a 0,2-höz: 100 százalék! Két közeli szám különbsége nagyon pontatlan lehet.', show: eredmeny('kivonásnál a relatív hiba 1%-ról <b>100%</b>-ra nőtt!') },
    ] },
    // 6
    { kicker: 'Hibaterjedés', title: 'Szorzás és osztás', steps: [
      { say: 'Egy téglalap oldalai tized centiméterre kerekítve 12,3 és 4,6 centiméter. Mekkora lehet a területe?', show: { ...A.abra('r', TEGLALAP, 'téglalap: a legkisebb és a legnagyobb lehetséges oldalakkal'), w: 720, bal: true } },
      { say: 'A pontos oldalak: 12,25 és 12,35 között, illetve 4,55 és 4,65 között. A legkisebb terület a két legkisebb oldal szorzata: kb. 55,74 négyzetcentiméter.', show: sor('blue', '1', 'T<sub>min</sub> = 12,25 · 4,55 ≈ 55,74 cm²') },
      { say: 'A legnagyobb a két legnagyobbé: kb. 57,43 négyzetcentiméter.', show: [cs('r', { mutat: ['n'] }), sor('red', '2', 'T<sub>max</sub> = 12,35 · 4,65 ≈ 57,43 cm²')] },
      { say: 'A kerekített adatokból 56,58 jönne ki, de valójában csak annyit tudunk, hogy a terület 55,7 és 57,4 között van. Hiába írsz négy tizedesjegyet!', show: sor('purple', '3', '12,3 · 4,6 = 56,58   ⟶   valójában 55,7 … 57,4') },
      { say: 'Osztásnál vigyázz! A legkisebb hányadoshoz a legkisebb számlálót a legnagyobb nevezővel osztod.', show: kiemelt('purple', 'Intervallum-módszer', `szorzat: a<sub>min</sub>·b<sub>min</sub> … a<sub>max</sub>·b<sub>max</sub><br>hányados: ${tort('a<sub>min</sub>', 'b<sub>max</sub>')} … ${tort('a<sub>max</sub>', 'b<sub>min</sub>')}`) },
    ] },
    // 7
    { kicker: 'Kerekítés', title: 'Kerekíts a legvégén!', steps: [
      { say: 'Egymillió forintot teszel be 20 évre, évi 4,5 százalékos kamatos kamatra. A szorzó 1,045 a huszadikon.', show: sor('blue', '💰', '1 000 000 Ft · 1,045<sup>20</sup>') },
      { say: 'Pontosan számolva 1,045 a huszadikon kb. 2,412. Ez 2 millió 412 ezer forint.', show: sor('green', '✓', '1,045<sup>20</sup> ≈ 2,412   ⟶   ≈ 2 412 000 Ft') },
      { say: 'Ha valaki előbb kerekít, és 1,05-tel számol, 2,653-at kap. Ez 2 millió 653 ezer forint.', show: sor('red', '✗', '1,05<sup>20</sup> ≈ 2,653   ⟶   ≈ 2 653 000 Ft') },
      { say: 'Egyetlen korai kerekítés közel 241 ezer forint, vagyis kb. 10 százalék eltérés! A hatványozás felnagyítja a hibát.', show: eredmeny('egy korai kerekítés ⟶ kb. 10% hiba') },
      { say: 'Szabály: a részeredményt hagyd a gépben vagy pontos alakban, és csak a végén kerekíts!', show: jegyzet('Részeredmény a gépben, kerekítés csak a végén!') },
    ] },
    // 8–9
    ...ket({ kicker: 'Érettségi feladat', title: 'Mérföld per gallon', steps: [
      { say: 'Az Egyesült Államokban a fogyasztást mérföld per gallonban adják meg: egy gallonnal hány mérföldet tesz meg az autó. A 2020-as autók átlaga 25,4 mérföld per gallon volt. Mennyi ez liter per 100 kilométerben, egy tizedesjegyre kerekítve? Egy gallon kb. 3,79 liter, egy mérföld kb. 1,61 kilométer. Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(1, 2, '2023. május · emelt, 2. a)', 4, 'Az Egyesült Államokban a 2020-ban gyártott autók átlagfogyasztása <b>25,4 mérföld/gallon</b> volt (azaz 1 gallon üzemanyaggal átlagosan 25,4 mérföldet tudunk megtenni). Fejezze ki ezt a fogyasztást <b>liter/100 km</b>-ben! Válaszát <b>1 tizedesjegyre</b> kerekítve adja meg! (1 gallon ≈ 3,79 liter, és 1 mérföld ≈ 1,61 km.)')), telj(SZUNET().show)] },
      { say: 'Figyeld, hogy itt fordított a mennyiség: a mérföld per gallon azt mondja, mennyi utat teszel meg, a liter per 100 kilométer azt, hogy mennyi üzemanyag fogy. Ezért nem elég átváltani, meg is kell fordítani.', show: kiemelt('purple', 'Vigyázz!', 'mérföld/gallon: út egy egységnyi üzemanyaggal   ⟷   liter/100 km: üzemanyag egységnyi útra') },
      { say: 'Egy gallonnal 25,4 mérföldet, vagyis 25,4-szer 1,61, kb. 40,89 kilométert tesz meg.', show: sor('indigo', '1', '25,4 · 1,61 ≈ 40,89 km / gallon') },
      { say: '100 kilométerhez 100 osztva 40,89, kb. 2,45 gallon kell. Ez 2,45-ször 3,79, kb. 9,29 liter.', show: sor('indigo', '2', '100 : 40,89 ≈ 2,45 gallon   ⟶   2,45 · 3,79 ≈ 9,29 liter') },
      { say: 'Egy tizedesjegyre: 9,3 liter per 100 kilométer. Reális, egy átlagos autó ennyit fogyaszt.', show: valasz('≈ <b>9,3 liter / 100 km</b>') },
      { say: 'Mind a négy lépés egy-egy pont.', show: pontok('40,89 km: 1 + 2,45 gallon: 1 + 9,29 liter: 1 + 9,3 l/100 km: 1') },
    ] }),
    // 10–11
    ...ket({ kicker: 'Érettségi feladat', title: 'Egy tonna zabmag', steps: [
      { say: 'Ezer darab mag tömege grammban az ezermagtömeg. Egy zabfajtáé 35 gramm. Kb. hány magot tartalmaz egy tonna zabmag? Normálalakban add meg! Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(2, 1, '2024. október · emelt, 8. a)', 3, 'Egy növényfaj ezer darab magjának tömegét grammban megadva kapjuk az úgynevezett <b>ezermagtömeget</b>. Egy bizonyos fajta zab ezermagtömege <b>35 gramm</b>. Kb. hány darab magot tartalmaz <b>egy tonna</b> zabmag ebből a fajtából? Válaszát <b>normálalakban</b> adja meg!')), telj(SZUNET().show)] },
      { say: 'Egy tonna ezer kilogramm, az egymillió gramm.', show: sor('indigo', '1', `1 t = 1000 kg = 1 000 000 g = ${T(6)} g`) },
      { say: 'Becslés: 35 gramm kb. ezer mag, egymillió gramm kb. 30 ezerszer ennyi, az 30 millió mag körül lesz.', show: BECSLES(`${T(6)} : 35 ≈ 30 000 csomag · 1000 mag ≈ 3 · ${T(7)}`) },
      { say: 'Pontosan: egymillió osztva 35-tel, szorozva ezerrel, kb. 28,57 millió.', show: sor('indigo', '2', `${tort('1 000 000', '35')} · 1000 ≈ 28,57 millió`) },
      { say: 'Normálalakban: 2,857-szer 10 a hetediken mag.', show: valasz(`≈ <b>2,857 · ${T(7)}</b> mag`) },
      { say: 'Egy pont az átváltásért, egy a számolásért, egy a normálalakért.', show: pontok(`10<sup>6</sup> g: 1 + 28,57 millió: 1 + normálalak: 1`) },
    ] }),
    // 12–13
    ...ket({ kicker: 'Érettségi feladat', title: 'A pontozólapok, millióra kerekítve', steps: [
      { say: 'Egy falmászó versenyen 20 utat lehet megmászni. Minden útnál a pontozólap egy sorába egy X kerül: 0, 10 vagy 12 pont. Hányféleképpen tölthető ki egy üres pontozólap, millióra kerekítve? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(3, 1, '2026. október · emelt, 2. b)', 3, 'Egy falmászó versenyen <b>20</b> kiépített utat lehet megmászni. A versenybírók az egyéni pontozólapon minden út sorszáma mellett egy X jellel rögzítik, hogy az adott úton hány pontot szerzett a versenyző: <b>0, 10 vagy 12</b>. (A verseny végére minden sorba egy darab X jel kerül.) Hányféleképpen tölthető ki egy üres pontozólap? Válaszát <b>millióra kerekítve</b> adja meg!')), telj(SZUNET().show)] },
      { say: 'Minden sorban 3 helyre kerülhet az X, és 20 sor van. Ez 3 a huszadikon.', show: sor('indigo', '1', '3 · 3 · … · 3 = 3<sup>20</sup>') },
      { say: 'Becslés: 3 a huszadikon az 9 a tizediken, ez kicsit kevesebb, mint 10 a tizediken. Milliárdos nagyságrend.', show: BECSLES(`3<sup>20</sup> = 9<sup>10</sup> &lt; ${T(10)}   ⟶   néhány milliárd`) },
      { say: 'Pontosan 3 486 784 401. Millióra kerekítve: 3 milliárd 487 millió, vagyis 3487 millió.', show: valasz('3 486 784 401 ≈ <b>3487 millió</b>') },
      { say: 'Figyelj: millióra kerekítve, és nem millióban! A 3,5 milliárd vagy a 3486 millió már nem jó.', show: pontok('3 hely soronként: 1 + 3<sup>20</sup>: 1 + 3487 millió: 1') },
    ] }),
    // 14–15
    ...ket({ kicker: 'A fejtörő', title: 'A videó eleji fejtörő: homokszemek', steps: [
      { say: 'És most a videó eleji kérdés, ahogy az érettségin szerepelt! A homokszemek 0,1 milliméter sugarú gömbök. A 2 decis pohárban a homok a térfogat 60 százalékát tölti ki. Hány homokszem van a pohárban, millióra kerekítve? Állítsd meg a videót, és próbáld meg!', pause: 5,
        show: [telj(feladat(4, 2, '2024. május · emelt, 7. a)', 5, 'A finom homokban az egyes gömb alakú homokszemek sugarát egységesen <b>0,1 mm</b>-nek tekinthetjük. Egy <b>2 dl</b>-es poharat teletöltünk finom homokkal. A homok (mivel a gömb alakú homokszemek nem töltik ki teljesen a teret) a pohár űrtartalmának <b>60%</b>-át tölti ki. Határozza meg, hány homokszem található a 2 dl-es pohárban! Válaszát <b>millióra kerekítve</b> adja meg!')), telj(SZUNET().show)] },
      { say: 'Egy homokszem térfogata: négyharmad pí r köb, kb. 0,00419 köbmilliméter.', show: sor('indigo', '1', `V<sub>szem</sub> = ${tort('4 · 0,1³ · π', '3')} ≈ 0,00419 mm³`) },
      { say: 'A homok 2 deciliter 60 százaléka, 1,2 deciliter, vagyis 0,12 köbdeciméter. Köbmilliméterben? Egy deciméter 100 milliméter, így egy köbdeciméter 10 a hatodikon köbmilliméter. Ez 120 ezer köbmilliméter.', show: sor('indigo', '2', `0,6 · 2 dl = 0,12 dm³ = 0,12 · ${T(6)} mm³ = 120 000 mm³`) },
      { say: 'Becslés: 120 ezer osztva kb. 0,004-del, az 3-szor 10 a hetediken, vagyis kb. 30 millió.', show: BECSLES(`1,2 · ${T(5)} : (4 · ${T('−3')}) = 3 · ${T(7)}`) },
      { say: '120 ezer osztva 0,00419-cel, kb. 28,64 millió. Millióra kerekítve: kb. 29 millió homokszem! Ha a gépben hagyod a pontos térfogatot, 28,65 millió jön ki, a kerekített válasz ugyanaz.', show: valasz(`${tort('120 000', '0,00419')} ≈ 28 639 618   ⟶   ≈ <b>29 millió</b> homokszem`) },
      { say: 'A térfogatért 1, az átváltásért 2, az osztásért 1, és a jó kerekítésért 1 pont.', show: pontok('V<sub>szem</sub>: 1 + 120 000 mm³: 2 + osztás: 1 + 29 millió: 1 (csak jó kerekítéssel)') },
    ] }),
    // 16
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Ha d pontosságra kerekítettünk, a pontos érték az a mínusz d per kettő és az a plusz d per kettő között van, a bal végpont benne, a jobb nem.', show: sor('purple', '1', `a − ${tort('d', '2')} ≤ x &lt; a + ${tort('d', '2')}`) },
      { say: 'A pontosságot a relatív hiba mutatja meg.', show: sor('blue', '2', 'relatív hiba = Δx : x   (százalékban)') },
      { say: 'Összeadásnál és kivonásnál az abszolút hibák összeadódnak. Szorzásnál a legkisebbeket és a legnagyobbakat szorozd.', show: sor('green', '3', '±: hibák összeadódnak   ·   szorzás: min·min … max·max') },
      { say: 'Kerekíts a legvégén, és előtte mindig becsülj!', show: sor('amber', '4', 'előtte becsülj, a végén kerekíts!') },
      { say: 'Ügyes voltál, szia!', show: eredmeny('Megvannak a közelítő értékek! 💪') },
    ] },
  ],
};
