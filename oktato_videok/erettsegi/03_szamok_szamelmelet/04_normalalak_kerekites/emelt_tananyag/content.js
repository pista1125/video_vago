// Érettségi · 3. Számok és számelmélet · 3.4 Normálalak, kerekítés, becslés · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/03-szamok-szamelmelet/04-normalalak-kerekites (theory.tsx, emelt rész)
// Az érettségi feladatok (2023. máj. 2. a), 2024. okt. 8. a), 2026. okt. 2. b), 2024. máj. 7. a) – 15 pont) a ../emelt_feladatmegoldas videóba kerültek.
// A középszintű párja: ../tananyag és ../feladatmegoldas. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 11.
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const T = (k) => `10<sup>${k}</sup>`;
const BECSLES = (html) => sor('cyan', '≈', '<b>Becslés:</b> ' + html);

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
    { say: 'Itt a fejtörő! Egymillió forintot 20 évre beteszel a bankba, évi 4,5 százalékos kamatos kamatra. Valaki kényelemből 5 százalékkal számol. Mennyit téved? Pár ezer forintot? Vagy többet?',
      show: [{ t: 'emojik', e: ['💰', '🏦'], at: 0.2 }, { t: 'iras', text: '4,5% ≈ 5% ⟶ mennyi a hiba?', at: 0.5 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Tippelj most! A videó közben kiszámoljuk.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ma ezekről lesz szó: mekkora lehetett a kerekítés előtti szám, mi az abszolút és a relatív hiba, hogyan terjed a hiba a műveletekben, és az összetett mértékegységek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Kerekítési intervallum', szo: 'kerekítés előtti' }, { html: 'Abszolút és relatív hiba', szo: 'abszolút' },
        { html: 'Hiba a műveletekben', szo: 'terjed' }, { html: 'Összetett mértékegységek', szo: 'mértékegységek' }] } },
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
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: kerekíts a legvégén!', steps: [
      { say: 'És itt a videó eleji kérdés! Egymillió forintot teszel be 20 évre, évi 4,5 százalékos kamatos kamatra. A szorzó 1,045 a huszadikon.', show: sor('blue', '💰', '1 000 000 Ft · 1,045<sup>20</sup>') },
      { say: 'Pontosan számolva 1,045 a huszadikon kb. 2,412. Ez 2 millió 412 ezer forint.', show: sor('green', '✓', '1,045<sup>20</sup> ≈ 2,412   ⟶   ≈ 2 412 000 Ft') },
      { say: 'Ha valaki előbb kerekít, és 1,05-tel számol, 2,653-at kap. Ez 2 millió 653 ezer forint.', show: sor('red', '✗', '1,05<sup>20</sup> ≈ 2,653   ⟶   ≈ 2 653 000 Ft') },
      { say: 'Tehát nem pár ezer forint a tévedés: egyetlen korai kerekítés közel 241 ezer forint, vagyis kb. 10 százalék eltérés! A hatványozás felnagyítja a hibát.', show: eredmeny('egy korai kerekítés ⟶ kb. 10% hiba') },
      { say: 'Szabály: a részeredményt hagyd a gépben vagy pontos alakban, és csak a végén kerekíts!', show: jegyzet('Részeredmény a gépben, kerekítés csak a végén!') },
    ] },
    // 8
    { kicker: 'Átváltás', title: 'Összetett mértékegységek', steps: [
      { say: 'Emelten az átváltás gyakran összetett egységgel jön: kilométer per óra, gramm per köbcentiméter. A módszer: a számlálót és a nevezőt külön váltod át.',
        show: kiemelt('purple', 'A módszer', 'számláló és nevező <b>külön</b>, aztán osztás') },
      { say: 'Hány méter per másodperc a 90 kilométer per óra? 90 kilométer az 90 ezer méter, egy óra 3600 másodperc. Osztva: 25 méter per másodperc.',
        show: sor('blue', '•', `90 km/h = ${tort('90 000 m', '3600 s')} = 25 m/s`) },
      { say: 'Innen jön a gyors szabály: kilométer per órából méter per másodpercbe 3,6-tal osztunk.',
        show: jegyzet('km/h ⟶ m/s:  : 3,6        m/s ⟶ km/h:  · 3,6') },
      { say: 'Most a sűrűség: a vas 7,8 gramm per köbcentiméter. Mennyi ez kilogramm per köbméterben? A gramm ezred kilogramm, a köbcentiméter pedig milliomod köbméter.',
        show: lev('7,8 g/cm³', tort('7,8 · 10<sup>−3</sup> kg', '10<sup>−6</sup> m³'), '−3 − (−6) = 3') },
      { say: 'Osztásnál a kitevőket kivonjuk: mínusz 3 mínusz mínusz 6, az 3. Tehát 7,8-szer 10 a harmadikon.',
        show: lev('', `7,8 · ${T(3)} kg/m³`) },
      { say: 'Gyors ellenőrzés: egy köbméter víz egy tonna, ezer kilogramm. A vas ennél nehezebb, tehát a 7800 reális.',
        show: valasz('7,8 g/cm³ = <b>7800 kg/m³</b>   (víz: 1000 kg/m³)') },
    ] },
    // 9
    { kicker: 'Becslés', title: 'Nagyságrendi becslés', steps: [
      { say: 'Emelten gyakran azt kérik: kb. hány darab, kb. mennyi idő? Ilyenkor normálalakban számolj, és nézd a nagyságrendet!',
        show: kiemelt('blue', 'Nagyságrendi becslés', 'kerek adatok, normálalak, a végén: reális-e?') },
      { say: 'Példa: hány másodpercig él egy ember, ha 80 évet él? Egy év kb. 365 nap, egy nap 24 óra, egy óra 3600 másodperc.',
        show: sor('blue', '1', '80 · 365 · 24 · 3600 s') },
      { say: 'Becslés normálalakkal: egy év kb. 3,2-szer 10 a hetediken másodperc. Szorozva 80-nal, az kb. 2,5-szer 10 a kilencediken.',
        show: sor('cyan', '≈', `1 év ≈ 3,2 · ${T(7)} s   ⟶   80 év ≈ 2,5 · ${T(9)} s`) },
      { say: 'Pontosabban, a szökőévekkel: 80-szor 365,25 nap, az kb. 2,52-szer 10 a kilencediken másodperc. Vagyis két és fél milliárd!',
        show: valasz(`80 év ≈ <b>2,52 · ${T(9)} s</b>   – kb. két és fél milliárd másodperc`) },
      { say: 'A feladatmegoldó videóban ilyen becslésből egy érettségi feladat is lesz: a homokszemek egy pohárban.',
        show: jegyzet('Érettségin: zabmagok egy tonnában, homokszemek egy pohárban – a feladatmegoldó videóban!') },
    ] },
    // 10
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Egy gyors kérdés: egy autó 72 kilométer per órával megy. Hány méter per másodperc ez?',
        show: { t: 'feladat', n: 0, szint: 1, html: 'Egy autó sebessége <b>72 km/h</b>. Hány m/s ez?' } },
      SZUNET(),
      { say: 'A szabály szerint 3,6-tal osztunk: 72 osztva 3,6-tal, az 20 méter per másodperc.',
        show: valasz('72 : 3,6 = <b>20 m/s</b>') },
      { say: 'Az érettségi feladatokat a következő, feladatmegoldó videóban oldjuk meg: mérföld per gallon, zabmag, pontozólap és homokszemek.',
        show: jegyzet('Az érettségi feladatok: a feladatmegoldó videóban!') },
    ] },
    // 11
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Ha d pontosságra kerekítettünk, a pontos érték az a mínusz d per kettő és az a plusz d per kettő között van, a bal végpont benne, a jobb nem.', show: sor('purple', '1', `a − ${tort('d', '2')} ≤ x &lt; a + ${tort('d', '2')}`) },
      { say: 'A pontosságot a relatív hiba mutatja meg.', show: sor('blue', '2', 'relatív hiba = Δx : x   (százalékban)') },
      { say: 'Összeadásnál és kivonásnál az abszolút hibák összeadódnak. Szorzásnál a legkisebbeket és a legnagyobbakat szorozd.', show: sor('green', '3', '±: hibák összeadódnak   ·   szorzás: min·min … max·max') },
      { say: 'Kerekíts a legvégén, és előtte mindig becsülj!', show: sor('amber', '4', 'előtte becsülj, a végén kerekíts!') },
      { say: 'A következő, feladatmegoldó videóban négy emelt szintű érettségi feladaton és gyakorló feladatokon próbálod ki mindezt. Ügyes voltál, szia!', show: eredmeny('Megvannak a közelítő értékek! 💪') },
    ] },
  ],
};
