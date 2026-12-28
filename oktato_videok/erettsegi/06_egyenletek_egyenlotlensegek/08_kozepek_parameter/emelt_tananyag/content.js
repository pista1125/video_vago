// Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek · 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/06-egyenletek-egyenlotlensegek/08-kozepertekek-parameter (theory.tsx) – az altéma csak emelt szintű.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok a párjában vannak: ../emelt_feladatmegoldas.
// Az x + 1/x ≥ 2 (4.1 E FM), a logₐb + log_b a ≥ 2 (4.3 E FM), az x² + y² + 5 ≥ 4x + 2y (5.2 E FM) és a paraméteres
// másodfokú feladatok (6.3 E, 6.4 E) már más videóban szerepelnek: itt csak visszautalunk rájuk, a példák újak.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 25.
const { sor, kiemelt, jegyzet, eredmeny, valasz, tort, cs, lev, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');

const telj = (e) => ({ ...e, teljes: true });
const T = tort;
const N = (x) => `${x}<sup>2</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const SZURKE = '#5a6788', RACS = '#dfe5f3';
const pontK = (x, y, szin, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${szin}" stroke="#fff" stroke-width="4"/>`;

// ---- 4. dia: a 2 és a 8 négy közepe a számegyenesen; kulcsok: ten (tengely, a, b – látszik), H, G, Aa, Q ----
const SX = (v) => Math.round(60 + (v - 1) * 135), SY = 120;
const KOZEPEK = A.svg(1200, 240,
  A.resz('ten', `<path d="M30 ${SY}H1175M1160 ${SY - 12}L1178 ${SY}L1160 ${SY + 12}" stroke="${A.VON}" stroke-width="5" fill="none"/>`
    + [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => `<path d="M${SX(v)} ${SY - 10}V${SY + 10}" stroke="${A.VON}" stroke-width="4"/>` + A.tx(SX(v), SY + 32, v, 26, { c: SZURKE })).join('')
    + pontK(SX(2), SY, SZURKE, 13) + pontK(SX(8), SY, SZURKE, 13)
    + A.tx(SX(2), SY + 78, 'a = 2', 36, { c: SZURKE }) + A.tx(SX(8), SY + 78, 'b = 8', 36, { c: SZURKE }))
  + A.resz('H', pontK(SX(3.2), SY, A.TON.red) + A.tx(SX(3.2), SY - 56, 'H = 3,2', 38, { c: A.TON.red }), true)
  + A.resz('G', pontK(SX(4), SY, A.TON.green) + A.tx(SX(4), SY + 78, 'G = 4', 38, { c: A.TON.green }), true)
  + A.resz('Aa', pontK(SX(5), SY, A.TON.blue) + A.tx(SX(5), SY - 56, 'A = 5', 38, { c: A.TON.blue }), true)
  + A.resz('Q', pontK(SX(Math.sqrt(34)), SY, A.TON.purple) + A.tx(SX(Math.sqrt(34)) + 20, SY + 78, 'Q ≈ 5,83', 38, { c: A.TON.purple }), true), 1100);

// ---- 6–7. dia: a geometriai bizonyítás (Thalész-kör, magasságtétel) ----
// AT = a = 360, TB = b = 160 (képpont), r = 260, m = √(360 · 160) = 240.
// kulcsok: alap (AB, A, T, B, a, b), kor (félkör, O), mer (merőleges T-ben, C), tri (AC, CB, derékszög C-nél),
//          m (CT piros, felirat), r (OC zöld, felirat), otc (az OTC háromszög sárgán), eq (a = b eset: T = O)
const GA = 60, GY0 = 400, GR = 260, GO = GA + GR, GT = GA + 360, GB = GA + 2 * GR, GC = [GT, GY0 - 240];
function derekszog(P, Q1, Q2, d = 26) {
  const u = (Q) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy); return [dx / l * d, dy / l * d]; };
  const [a1, a2] = u(Q1), [b1, b2] = u(Q2);
  return `<path d="M${P[0] + a1} ${P[1] + a2}L${P[0] + a1 + b1} ${P[1] + a2 + b2}L${P[0] + b1} ${P[1] + b2}" fill="none" stroke="${A.VON}" stroke-width="4"/>`;
}
function thalesz(lathato) {
  const r = (k) => !lathato.includes(k);
  return A.svg(GB + 80, GY0 + 90,
    A.resz('otc', `<path data-sz="" d="M${GO} ${GY0}L${GT} ${GY0}L${GC[0]} ${GC[1]}Z" fill="${A.C.sarga}"/>`, r('otc'))
    + A.resz('alap', A.huz(`M${GA} ${GY0}H${GB}`, A.VON, 6)
      + pontK(GA, GY0, A.INK, 9) + pontK(GT, GY0, A.INK, 9) + pontK(GB, GY0, A.INK, 9)
      + A.tx(GA - 8, GY0 + 34, 'A', 40) + A.tx(GT, GY0 + 34, 'T', 40) + A.tx(GB + 8, GY0 + 34, 'B', 40)
      + A.tx((GA + GT) / 2, GY0 + 62, 'a', 44, { c: A.TON.blue }) + A.tx((GT + GB) / 2, GY0 + 62, 'b', 44, { c: A.TON.blue }), r('alap'))
    + A.resz('kor', A.huz(`M${GA} ${GY0}A${GR} ${GR} 0 0 1 ${GB} ${GY0}`, A.TON.blue, 6) + pontK(GO, GY0, A.TON.green, 9)
      + A.tx(GO - 4, GY0 + 34, 'O', 40, { c: A.TON.green }), r('kor'))
    + A.resz('mer', A.huz(`M${GT} ${GY0}V${GC[1]}`, A.INK, 5) + derekszog([GT, GY0], [GT, GC[1]], [GB, GY0])
      + pontK(GC[0], GC[1], A.INK, 9) + A.tx(GC[0] + 26, GC[1] - 26, 'C', 40), r('mer'))
    + A.resz('tri', A.huz(`M${GA} ${GY0}L${GC[0]} ${GC[1]}L${GB} ${GY0}`, A.TON.purple, 5) + derekszog(GC, [GA, GY0], [GB, GY0]), r('tri'))
    + A.resz('m', A.huz(`M${GT} ${GY0}V${GC[1]}`, A.TON.red, 8) + A.tx(GT + 18, GY0 - 120, 'm', 46, { c: A.TON.red, a: 'start', halo: true }), r('m'))
    + A.resz('r', A.huz(`M${GO} ${GY0}L${GC[0]} ${GC[1]}`, A.TON.green, 7) + A.tx(342, 266, 'r', 46, { c: A.TON.green, halo: true }), r('r'))
    + A.resz('eq', `<path d="M${GO} ${GY0}V${GY0 - GR}" stroke="${A.TON.amber}" stroke-width="6" stroke-dasharray="14 10" fill="none"/>`
      + pontK(GO, GY0 - GR, A.TON.amber, 9) + A.tx(GO - 20, GY0 - GR - 42, 'a = b: m = r', 36, { c: A.TON.amber, a: 'end', halo: true }), r('eq')), 560);
}

// ---- 15. dia: az y = x + 9/x grafikonja és az y = p egyenesek ----
// kulcsok: kr (koordináta-rendszer, látszik), g (a két ág), min, max, p10, p6, p3
const KX = (x) => Math.round(50 + (x + 10) * 23), KY = (y) => Math.round(40 + (16 - y) * 13.5);
function grafikon() {
  let b = '';
  for (let x = -10; x <= 10; x++) b += `<path d="M${KX(x)} ${KY(-16)}V${KY(16)}" stroke="${RACS}" stroke-width="2"/>`;
  for (let y = -16; y <= 16; y += 2) b += `<path d="M${KX(-10)} ${KY(y)}H${KX(10)}" stroke="${RACS}" stroke-width="2"/>`;
  b += `<path d="M${KX(-10) - 8} ${KY(0)}H${KX(10) + 22}M${KX(10) + 10} ${KY(0) - 10}L${KX(10) + 22} ${KY(0)}L${KX(10) + 10} ${KY(0) + 10}" stroke="${A.VON}" stroke-width="4" fill="none"/>`;
  b += `<path d="M${KX(0)} ${KY(-16) + 8}V${KY(16) - 22}M${KX(0) - 10} ${KY(16) - 10}L${KX(0)} ${KY(16) - 22}L${KX(0) + 10} ${KY(16) - 10}" stroke="${A.VON}" stroke-width="4" fill="none"/>`;
  [-9, -6, -3, 3, 6, 9].forEach((x) => { b += A.tx(KX(x), KY(0) + 22, String(x).replace('-', '−'), 24, { c: SZURKE }); });
  [-12, -6, 6, 12].forEach((y) => { b += A.tx(KX(0) - 22, KY(y), String(y).replace('-', '−'), 24, { c: SZURKE }); });
  b += A.tx(KX(10) + 8, KY(0) - 24, 'x', 34, { c: A.VON }) + A.tx(KX(0) + 22, KY(16) - 14, 'y', 34, { c: A.VON });
  const ag = (xa, xb) => 'M' + Array.from({ length: 81 }, (_, i) => { const x = xa + (xb - xa) * i / 80; return `${KX(x)} ${KY(x + 9 / x)}`; }).join('L');
  const vizsz = (k, p, szin, nev, pontok, rejt = true) => A.resz(k, A.huz(`M${KX(-10)} ${KY(p)}H${KX(10)}`, szin, 5)
    + pontok.map((x) => pontK(KX(x), KY(p), szin, 10)).join('') + A.tx(KX(-9.6), KY(p) - 22, nev, 32, { c: szin, a: 'start', halo: true }), rejt);
  return A.svg(KX(10) + 50, KY(-16) + 40, A.resz('kr', b)
    + A.resz('g', A.huz(ag(0.6, 10), A.TON.blue, 6) + A.huz(ag(-10, -0.6), A.TON.blue, 6)
      + A.tx(KX(9.8), KY(13.6), 'y = x + 9/x', 30, { c: A.TON.blue, a: 'end', halo: true }))
    + A.resz('min', pontK(KX(3), KY(6), A.TON.red) + A.tx(KX(3) + 16, KY(6) + 30, '(3; 6)', 30, { c: A.TON.red, a: 'start', halo: true }), true)
    + A.resz('max', pontK(KX(-3), KY(-6), A.TON.red) + A.tx(KX(-3) - 16, KY(-6) - 30, '(−3; −6)', 30, { c: A.TON.red, a: 'end', halo: true }), true)
    + vizsz('p10', 10, A.TON.green, 'p = 10', [1, 9])
    + vizsz('p6', 6, A.TON.amber, 'p = 6', [3])
    + vizsz('p3', 3, A.TON.purple, 'p = 3', []), 520);
}

module.exports = {
  id: 'erettsegi_6_8_emelt_kozepek_parameter',
  course: 'Érettségi · Emelt szint · 6. Egyenletek és egyenlőtlenségek',
  lesson: 'Közepek közötti egyenlőtlenségek, paraméteres feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ez a videó a közepekről és a paraméteres feladatokról szól. Ez az altéma csak emelt szinten szerepel.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Van 40 méter kerítésed, és egy téglalap alakú kertet szeretnél körbekeríteni vele. Mekkora a legnagyobb terület, amit így be tudsz keríteni?',
      show: [{ t: 'emojik', e: ['🌱', '🧱'], at: 0.15 }, { t: 'iras', text: '40 m kerítés, téglalap', at: 0.35 }, { t: 'iras', text: 'legnagyobb terület?', at: 0.65 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'A videó közben megmutatom a választ, és azt is, miért nem lehet nagyobb.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'Ma ezekről lesz szó: a négy nevezetes közép, a bizonyítás, szélsőérték-keresés, és paraméteres egyenletek.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A négy közép', szo: 'közép' }, { html: 'Bizonyítás', szo: 'bizonyítás' },
        { html: 'Szélsőérték', szo: 'szélsőérték' }, { html: 'Paraméter', szo: 'paraméteres' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 6.8', title: 'Közepek közötti egyenlőtlenségek, paraméteres feladatok', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Ennek az altémának két része van: a közepek közötti egyenlőtlenségek, és a paraméteres feladatok.',
        show: kiemelt('purple', 'Két eszköztár', 'közepek: <b>becslés, szélsőérték</b>      paraméter: <b>esetszétválasztás</b>') },
      { say: 'A számtani és a mértani közép közötti egyenlőtlenség bizonyítása szóbeli tétel. Ezt fejből kell tudnod, két módon is.', show: sor('blue', '1', 'szóbeli tétel: √(ab) ≤ (a + b) : 2 bizonyítása, algebrailag és geometriailag') },
      { say: 'Az írásbelin szélsőérték-feladatokban jön elő: a közepekkel deriválás nélkül is megtalálod a legkisebb vagy a legnagyobb értéket.', show: sor('green', '2', 'szélsőérték deriválás nélkül: legnagyobb terület, legkisebb anyag') },
      { say: 'Gyakori az is, hogy két szám közepeit adják meg, és a két számot kell kiszámolnod.', show: sor('amber', '3', 'közepekből egyenletrendszer: adott a számtani és a harmonikus közép') },
      { say: 'A paraméteres feladatban pedig az a kérdés: a paraméter mely értékeire hány megoldás van.', show: sor('purple', '4', 'paraméter: mely p-re hány megoldás van?') },
      { say: 'A pontok legtöbbször két helyen vesznek el: elmarad az egyenlőség ellenőrzése, vagy kimarad a nulla együttható esete.', show: jegyzet('A két pontvesztő: az <b>egyenlőség</b> ellenőrzése és a <b>nulla együttható</b> esete.') },
    ] },
    // 3
    { kicker: 'A négy közép', title: 'A négy nevezetes közép', steps: [
      { say: 'Legyen a és b két pozitív szám. Négy nevezetes közepük van. A számtani közép az összegük fele.', show: sor('blue', 'A', `számtani:      A = ${T('a + b', '2')}`) },
      { say: 'A mértani közép a szorzatuk négyzetgyöke. Ez nem negatív számokra is értelmes.', show: sor('green', 'G', 'mértani:      G = √(ab)') },
      { say: 'A harmonikus közép a reciprokok számtani közepének a reciproka. Átalakítva: 2ab per a plusz b.', show: sor('red', 'H', `harmonikus:      H = ${T('2', `${T('1', 'a')} + ${T('1', 'b')}`)} = ${T('2ab', 'a + b')}`) },
      { say: 'A négyzetes közép a négyzetek számtani közepének a négyzetgyöke.', show: sor('purple', 'Q', `négyzetes:      Q = √${T(`${N('a')} + ${N('b')}`, '2')}`) },
      { say: 'Számoljunk! A 2 és a 8 számtani közepe 5, a mértani közepe gyök 16, az 4. A harmonikus 32 per 10, az 3,2. A négyzetes közép gyök 34, kb. 5,83.',
        show: eredmeny('a = 2, b = 8:      A = 5,      G = 4,      H = 3,2,      Q = √34 ≈ 5,83') },
      { say: 'A harmonikus közép a kisebbik számhoz van közelebb, a négyzetes a nagyobbikhoz.', show: jegyzet('H a kisebbikhez, Q a nagyobbikhoz húz.') },
    ] },
    // 4
    { kicker: 'A négy közép', title: 'A közepek sorrendje', steps: [
      { say: 'Tegyük fel őket a számegyenesre! A 2 és a 8 között vannak mind a négyen.', show: A.abra('k', KOZEPEK, 'a 2 és a 8 négy közepe a számegyenesen') },
      { say: 'Balról az első a harmonikus, 3,2. Utána a mértani, 4.', show: cs('k', { mutat: ['H', 'G'] }) },
      { say: 'Aztán a számtani, 5, és végül a négyzetes, kb. 5,83.', show: cs('k', { mutat: ['Aa', 'Q'] }) },
      { say: 'Ez a sorrend minden pozitív a-ra és b-re igaz: harmonikus, mértani, számtani, négyzetes. H, G, A, Q, ábécérendben.',
        show: kiemelt('purple', 'A közepek sorrendje (a, b > 0)', 'min(a; b)  ≤  <b>H  ≤  G  ≤  A  ≤  Q</b>  ≤  max(a; b)') },
      { say: 'Egyenlőség mindenhol pontosan akkor van, ha a egyenlő b. Ha a két szám különböző, mindegyik egyenlőtlenség szigorú. És ugyanez igaz n darab pozitív számra is.',
        show: sor('green', '=', 'egyenlőség ⟺ a = b;      a ≠ b esetén:  H &lt; G &lt; A &lt; Q;      n számra is igaz') },
      { say: 'Hol találkozol velük? A harmonikus közép az átlagsebesség két egyenlő útszakaszon, ezt a 6.1-es emelt videóban láttad. A mértani közép az átlagos növekedés, például kamatnál.',
        show: jegyzet('Harmonikus: átlagsebesség (6.1 emelt) · mértani: átlagos növekedés · négyzetes: szórás') },
    ] },
    // 5
    { kicker: 'Szóbeli tétel', title: 'A számtani–mértani egyenlőtlenség: algebrai bizonyítás', steps: [
      { say: 'Itt a szóbeli tétel. Ha a és b nem negatív, akkor a mértani közepük legfeljebb akkora, mint a számtani közepük. Egyenlőség pontosan akkor van, ha a egyenlő b.',
        show: kiemelt('blue', 'Tétel', `a ≥ 0, b ≥ 0   ⟹   √(ab) ≤ ${T('a + b', '2')},      egyenlőség ⟺ a = b`) },
      { say: 'A bizonyítás. Mivel a és b nem negatív, létezik a négyzetgyökük. Egy valós szám négyzete sosem negatív, ezért gyök a mínusz gyök b a négyzeten nagyobb vagy egyenlő nulla.',
        show: lev(N('(√a − √b)'), '0', 'mert egy négyzet nem negatív', { jel: '≥' }) },
      { say: 'Kibontjuk. Gyök a a négyzeten a, mert a nem negatív. A középső tag 2-szer gyök a szer gyök b, vagyis 2 gyök ab.',
        show: lev('a − 2√(ab) + b', '0', '+ 2√(ab)', { jel: '≥' }) },
      { say: 'Mindkét oldalhoz hozzáadunk 2 gyök ab-t: a plusz b legalább 2 gyök ab. Aztán osztunk 2-vel. Pont az állítást kaptuk.',
        show: [lev('a + b', '2√(ab)', ': 2', { jel: '≥' }), lev(T('a + b', '2'), '√(ab)', 'ezt kellett bizonyítani', { jel: '≥' })] },
      { say: 'Az egyenlőség: a kiinduló négyzet pontosan akkor nulla, ha gyök a egyenlő gyök b, vagyis ha a egyenlő b.', show: valasz(`${N('(√a − √b)')} = 0   ⟺   √a = √b   ⟺   <b>a = b</b>   ∎`) },
      { say: 'Szóbelin mondd ki a feltételt is: a és b nem negatív. Negatív számokra az állítás nem igaz: a mínusz 2 és a mínusz 8 számtani közepe mínusz 5, a mértani közepük meg 4.',
        show: jegyzet('A feltétel kell: a = −2, b = −8 esetén A = −5, de √(ab) = 4.') },
    ] },
    // 6
    { kicker: 'Szóbeli tétel', title: 'Geometriai bizonyítás: a szerkesztés', steps: [
      { say: 'A második bizonyítás geometriai. Egy egyenesre egymás után felmérünk egy a és egy b hosszú szakaszt: AT egyenlő a, TB egyenlő b.',
        show: [{ ...A.abra('g', thalesz(['alap']), 'egyenesen az AT = a és a TB = b szakasz'), bal: true, w: 560 }, sor('blue', '1', 'AT = a,      TB = b,      AB = a + b')] },
      { say: 'Megrajzoljuk az AB átmérőjű félkört. A középpontja O, a sugara az átmérő fele: a plusz b per 2. Ez éppen a számtani közép!',
        show: [cs('g', { mutat: ['kor'] }), sor('green', '2', `r = ${T('a + b', '2')}   (számtani közép)`)] },
      { say: 'A T pontban merőlegest állítunk AB-re. Ez a félkört a C pontban metszi. A CT szakasz hossza legyen m.',
        show: [cs('g', { mutat: ['mer'] }), sor('blue', '3', 'merőleges T-ben ⟶ C a félkörön,      CT = m')] },
      { say: 'C rajta van az AB átmérőjű félkörön. Thalész tétele szerint ezért az ACB szög derékszög.',
        show: [cs('g', { mutat: ['tri'] }), sor('purple', '4', 'Thalész-tétel:   ACB∠ = 90°')] },
      { say: 'Az ACB tehát derékszögű háromszög, és a CT az átfogóhoz tartozó magassága. Ez kell a következő lépéshez.', show: jegyzet('CT az ACB derékszögű háromszög átfogóhoz tartozó magassága.') },
    ] },
    // 7
    { kicker: 'Szóbeli tétel', title: 'Geometriai bizonyítás: a magasság és a sugár', steps: [
      { say: 'A magasságtétel szerint az átfogóhoz tartozó magasság négyzete egyenlő az átfogó két szeletének szorzatával. Tehát m négyzet egyenlő a-szor b.',
        show: [{ ...A.abra('h', thalesz(['alap', 'kor', 'mer', 'tri']), 'Thalész-félkör, a C pontból húzott magasság'), bal: true, w: 560 }, cs('h', { mutat: ['m'] }),
          lev(N('m'), 'a · b', 'magasságtétel')] },
      { say: 'Gyököt vonunk: m egyenlő gyök ab. Ez a mértani közép! A félkör sugara a számtani, a magassága a mértani közép.', show: lev('m', '√(ab)', 'mértani közép') },
      { say: 'Most kössük össze O-t és C-t. Az OC is sugár, tehát hossza a plusz b per 2. Az OTC háromszög T-nél derékszögű.',
        show: [cs('h', { mutat: ['otc', 'r'] }), sor('green', '•', `OC = r = ${T('a + b', '2')},      OTC∠ = 90° T-nél`)] },
      { say: 'A derékszögű háromszögben a befogó nem lehet hosszabb az átfogónál. A CT befogó, az OC átfogó, tehát m legfeljebb r. Ez éppen az állítás!',
        show: eredmeny(`CT ≤ OC   ⟹   m ≤ r   ⟹   √(ab) ≤ ${T('a + b', '2')}`) },
      { say: 'Egyenlőség akkor van, ha a háromszög elfajul: T egybeesik O-val. Ekkor a magasság maga a sugár, és a egyenlő b.',
        show: [cs('h', { mutat: ['eq'] }), sor('amber', '=', 'm = r   ⟺   T = O   ⟺   a = b   ∎')] },
      { say: 'Szóbelin a rajz mellett ezt a négy lépést mondd el: Thalész, magasságtétel, befogó és átfogó, és az egyenlőség esete.',
        show: telj(jegyzet('Thalész ⟶ derékszög ⟶ magasságtétel: m = √(ab) ⟶ befogó ≤ átfogó ⟶ egyenlőség: T = O')) },
    ] },
    // 8
    { kicker: 'Szóbeli tétel', title: 'A harmonikus és a mértani közép: H ≤ G', steps: [
      { say: 'A szóbelin rákérdezhetnek a többi egyenlőtlenségre is. A harmonikus és a mértani közép: írd fel a már bizonyított tételt a két szám reciprokára!',
        show: [sor('blue', '•', `a tétel a két reciprokra:   ${T('1', 'a')}   és   ${T('1', 'b')}`), lev(`√(${T('1', 'a')} · ${T('1', 'b')})`, T(`${T('1', 'a')} + ${T('1', 'b')}`, '2'), 'reciprok,  a jel megfordul', { jel: '≤' })] },
      { say: 'Mindkét oldal pozitív. Vegyük mindkét oldal reciprokát: ettől az egyenlőtlenség iránya megfordul. A bal oldalon gyök ab lesz, a jobb oldalon a harmonikus közép.',
        show: lev('√(ab)', T('2', `${T('1', 'a')} + ${T('1', 'b')}`), 'bal: G,   jobb: H', { jel: '≥' }) },
      { say: 'A bal oldal a mértani, a jobb oldal a harmonikus közép. Kész: H legfeljebb G.', show: valasz('G ≥ H,   vagyis   <b>H ≤ G</b>      egyenlőség ⟺ a = b') },
    ] },
    // 9
    { kicker: 'Szóbeli tétel', title: 'A számtani és a négyzetes közép: A ≤ Q', steps: [
      { say: 'A számtani és a négyzetes közép: induljunk abból, hogy a mínusz b a négyzeten nagyobb vagy egyenlő nulla. Kibontjuk, és mindkét oldalhoz hozzáadunk 2ab-t: a négyzet plusz b négyzet legalább 2ab.',
        show: [lev(N('(a − b)'), '0', 'kibontás,  + 2ab', { jel: '≥' }), lev(`${N('a')} + ${N('b')}`, '2ab', `+ ${N('a')} + ${N('b')}`, { jel: '≥' })] },
      { say: 'Mindkét oldalhoz hozzáadunk a négyzet plusz b négyzetet. A jobb oldalon a plusz b a négyzeten lesz.',
        show: lev(`2(${N('a')} + ${N('b')})`, N('(a + b)'), ': 4', { jel: '≥' }) },
      { say: 'Osztunk 4-gyel: a bal oldalon a négyzet plusz b négyzet per 2, a jobb oldalon a számtani közép négyzete áll.',
        show: lev(T(`${N('a')} + ${N('b')}`, '2'), N(`(${T('a + b', '2')})`), '√   (egyik oldal sem negatív)', { jel: '≥' }) },
      { say: 'Gyököt vonunk. Ezt szabad, mert mindkét oldal nem negatív. Kész: a négyzetes közép legalább akkora, mint a számtani.',
        show: [lev('Q', 'A', null, { jel: '≥' }), valasz('<b>A ≤ Q</b>      egyenlőség ⟺ a = b')] },
      { say: 'Mind a három egyenlőtlenség egy négyzetből indul, és mindegyikben a egyenlő b az egyenlőség esete.', show: jegyzet('Mindhárom bizonyítás: egy négyzet ≥ 0, egyenlőség: a = b.') },
    ] },
    // 10
    { kicker: 'Szélsőérték', title: 'Adott összeg, adott szorzat', steps: [
      { say: 'Az egyenlőtlenségből két szabály jön a szélsőérték-feladatokhoz. Ha két pozitív szám összege állandó, a szorzatuk akkor a legnagyobb, ha egyenlők.',
        show: kiemelt('blue', 'Adott összeg ⟶ legnagyobb szorzat', `a + b = S   ⟹   ab ≤ ${N(`(${T('S', '2')})`)},      a legnagyobb: a = b = ${T('S', '2')}`) },
      { say: 'Ha a szorzatuk állandó, az összegük akkor a legkisebb, ha egyenlők.',
        show: kiemelt('green', 'Adott szorzat ⟶ legkisebb összeg', 'ab = P   ⟹   a + b ≥ 2√P,      a legkisebb: a = b = √P') },
    ] },
    // 11
    { kicker: 'Szélsőérték', title: 'A videó eleji fejtörő: a kert', steps: [
      { say: 'És itt a videó eleji kérdés! 40 méter kerítés, téglalap alakú kert. A kerület 40: 2-szer a plusz b egyenlő 40. Osztunk 2-vel: a két szomszédos oldal összege 20. Mekkora lehet a terület, a-szor b?',
        show: [lev('2(a + b)', '40', ': 2'), lev('a + b', '20', 'T = ab = ?')] },
      { say: 'Próbálgassunk! 2-szer 18 az 36, 5-ször 15 az 75, 8-szor 12 az 96, és 10-szer 10 az 100. Minél közelebb van a két oldal egymáshoz, annál nagyobb a terület.',
        show: sor('purple', '•', '2 · 18 = 36      5 · 15 = 75      8 · 12 = 96      10 · 10 = 100') },
      { say: 'A közepekkel: gyök ab legfeljebb a plusz b per 2, vagyis 10.', show: lev('√(ab)', `${T('a + b', '2')} = 10`, 'négyzetre emelés', { jel: '≤' }) },
      { say: 'Négyzetre emelünk: ab legfeljebb 100. Egyenlőség akkor van, ha a egyenlő b, és mivel az összegük 20, mindkettő 10.',
        show: lev('ab', '100', 'egyenlőség:  a = b = 10', { jel: '≤' }) },
      { say: 'A legnagyobb terület 100 négyzetméter: a 10-szer 10 méteres négyzet. Nagyobb nem lehet, mert a közepek ezt nem engedik.',
        show: valasz('T ≤ 100 m²:   a legnagyobb terület a <b>10 m × 10 m</b>-es négyzeté, <b>100 m²</b>') },
    ] },
    // 12
    { kicker: 'Szélsőérték', title: 'A három kötelező lépés', steps: [
      { say: 'Ha a közepekkel keresel szélsőértéket, három lépést mindig írj le! Egy: a tagok pozitívak. Kettő: a korlát állandó, nincs benne x. Három: az egyenlőség meg is valósul.',
        show: kiemelt('purple', 'A három lépés', '1. a tagok <b>pozitívak</b>      2. a korlát <b>állandó</b>      3. az egyenlőség <b>megvalósul</b>') },
      { say: 'Mennyi a 4x plusz 25 per x legkisebb értéke, ha x pozitív?', show: sor('blue', '❓', `f(x) = 4x + ${T('25', 'x')},      x &gt; 0:      legkisebb érték?`) },
      { say: 'Egy: x pozitív, ezért a 4x és a 25 per x is pozitív. Felírhatjuk rájuk a számtani–mértani egyenlőtlenséget.', show: sor('blue', '1', `x &gt; 0   ⟹   4x &gt; 0   és   ${T('25', 'x')} &gt; 0`) },
      { say: 'Kettő: a két tag összege legalább kétszer a szorzatuk gyöke. A szorzatban az x kiesik: 4-szer 25, az 100. Gyök 100 az 10, a korlát 20.',
        show: [lev(`4x + ${T('25', 'x')}`, `2√(4x · ${T('25', 'x')})`, '2. lépés: az x kiesik', { jel: '≥' }), lev('', '2√100 = 20', 'állandó')] },
    ] },
    // 13
    { kicker: 'Szélsőérték', title: 'A harmadik lépés: megvalósul-e az egyenlőség?', steps: [
      { say: 'Három: egyenlőség akkor van, ha a két tag egyenlő: 4x egyenlő 25 per x. Szorzunk x-szel, ez pozitív: 4x négyzet egyenlő 25.',
        show: [lev('4x', T('25', 'x'), '· x   (x &gt; 0)'), lev(`4${N('x')}`, '25', ': 4')] },
      { say: 'Osztunk 4-gyel: x négyzet egyenlő 25 negyed. Gyököt vonunk, és mivel x pozitív, csak egy megoldás van: x egyenlő 5 ketted, vagyis 2,5.',
        show: [lev(N('x'), T('25', '4'), '√   (x &gt; 0)'), lev('x', `${T('5', '2')} = 2,5`)] },
      { say: 'Ellenőrzés: 4-szer 2,5 az 10, 25 per 2,5 az 10. Összesen 20.', show: ELL('x = 2,5 → 10 + 10 = 20 ✓') },
      { say: 'A legkisebb érték 20, és az x egyenlő 2,5 helyen veszi fel. Az x plusz 1 per x legalább 2 ennek a legegyszerűbb esete: azt a 4.1-es emelt feladatmegoldóban már láttad.',
        show: valasz('a legkisebb érték: <b>20</b>, az x = 2,5 helyen') },
    ] },
    // 14
    { kicker: 'Szélsőérték', title: 'A klasszikus csapda', steps: [
      { say: 'Mennyi az x négyzet plusz 4, plusz 1 per x négyzet plusz 4 legkisebb értéke?', show: sor('blue', '❓', `(${N('x')} + 4) + ${T('1', `${N('x')} + 4`)}:      legkisebb érték?`) },
      { say: 'Legyen t egyenlő x négyzet plusz 4. Ez pozitív, ezért t plusz 1 per t legalább 2. Akkor a minimum 2? Nem!', show: sor('purple', '•', `t = ${N('x')} + 4 &gt; 0   ⟹   t + ${T('1', 't')} ≥ 2`) },
      { say: 'Nézzük meg a harmadik lépést! Egyenlőség akkor lenne, ha t egyenlő 1, vagyis x négyzet plusz 4 egyenlő 1. Kivonunk 4-et: x négyzet egyenlő mínusz 3. Ilyen valós szám nincs, a 2-t sosem éri el!',
        show: [lev(`${N('x')} + 4`, '1', 't = 1 kellene;   − 4', { tone: 'red' }), lev(N('x'), '−3', 'nincs ilyen x  ✗', { tone: 'red' })] },
      { say: 'Mivel x négyzet nem negatív, t legalább 4. Írjuk fel, mennyivel nagyobb a kifejezés 4,25-nél: t mínusz 4, szorozva t mínusz egy negyeddel, per t. Ha t legalább 4, ez nem negatív.',
        show: [sor('green', '•', `${N('x')} ≥ 0   ⟹   t ≥ 4`), lev(`t + ${T('1', 't')} − 4,25`, T('(t − 4)(t − 0,25)', 't'), 'közös nevező, szorzattá alakítás', { tone: 'green' }), lev('', '0', 'mert t ≥ 4', { jel: '≥', tone: 'green' })] },
      { say: 'Tehát a legkisebb érték 4 egész 25 század, t egyenlő 4-nél, vagyis x egyenlő 0-nál.', show: valasz('a legkisebb érték: 4 + 0,25 = <b>4,25</b>, az x = 0 helyen') },
      { say: 'A tanulság: a korlát csak akkor szélsőérték, ha az egyenlőség meg is valósul. Ezért kötelező a harmadik lépés!', show: jegyzet('A korlát csak akkor minimum, ha az egyenlőség <b>meg is valósul</b>!') },
    ] },
    // 15
    { kicker: 'Szélsőérték', title: 'Fal melletti kert: a súlyozás', steps: [
      { say: 'Egy téglalap alakú kert egyik oldalán fal van, a másik három oldalra 60 méter kerítés jut. Mekkora lehet a kert legnagyobb területe?',
        show: sor('blue', '❓', 'fal mellett, 3 oldal, 60 m kerítés:   a + 2b = 60,      T = ab = ?') },
      { say: 'Az a a fallal párhuzamos oldal, a b a rá merőleges. Ha a-ra és b-re írnánk fel, a plusz b nem állandó. Annak a két tagnak kell lennie, amelyek összege állandó: a és 2b!',
        show: sor('purple', '•', 'a + b nem állandó,   de   a + 2b = 60 állandó   ⟶   az a-ra és a 2b-re írjuk fel') },
      { say: 'Gyök alatt a-szor 2b legfeljebb a plusz 2b per 2, vagyis 30. Négyzetre emelünk: 2ab legfeljebb 900. Osztunk 2-vel: ab legfeljebb 450.',
        show: [lev('√(a · 2b)', `${T('a + 2b', '2')} = 30`, 'négyzetre emelés', { jel: '≤' }), lev('2ab', '900', ': 2', { jel: '≤' }), lev('ab', '450', null, { jel: '≤' })] },
      { say: 'Egyenlőség akkor van, ha a egyenlő 2b. Ezt beírjuk az a plusz 2b egyenlő 60 egyenletbe: 4b egyenlő 60. Osztunk 4-gyel: b egyenlő 15, a pedig a kétszerese, 30. Ez most nem négyzet!',
        show: [lev('2b + 2b', '60', 'egyenlőség: a = 2b', { uj: true }), lev('4b', '60', ': 4'), lev('b', '15 m,   a = 2 · 15 = 30 m')] },
      { say: 'Ellenőrzés: 30 plusz 2-szer 15 az 60 méter kerítés, a terület 450. Egy szomszédos próba: 28 és 16 esetén 448, ez kisebb.', show: ELL('30 + 2 · 15 = 60,   30 · 15 = 450;      28 · 16 = 448 &lt; 450 ✓') },
      { say: 'A legnagyobb terület 450 négyzetméter, a 30-szor 15 méteres kertnél.', show: valasz('T<sub>max</sub> = <b>450 m²</b>   (a fallal párhuzamos oldal 30 m, a másik 15 m)') },
    ] },
    // 16
    { kicker: 'Szélsőérték', title: 'Három tag: szétbontás', steps: [
      { say: 'A közepek három pozitív számra is működnek. A három szám számtani közepe legalább akkora, mint a szorzatuk köbgyöke. Egyenlőség, ha mind a három egyenlő.',
        show: kiemelt('blue', 'Három szám (u, v, w > 0)', `${T('u + v + w', '3')} ≥ ∛(uvw),      egyenlőség ⟺ u = v = w`) },
      { say: 'Mennyi az x négyzet plusz 16 per x legkisebb értéke, ha x pozitív?', show: sor('blue', '❓', `${N('x')} + ${T('16', 'x')},      x &gt; 0:      legkisebb érték?`) },
      { say: 'Két taggal a szorzat 16x lenne, abban marad x. Bontsuk a 16 per x-et két egyenlő részre: 8 per x plusz 8 per x.',
        show: lev(`${N('x')} + ${T('16', 'x')}`, `${N('x')} + ${T('8', 'x')} + ${T('8', 'x')}`, 'szétbontás') },
      { say: 'A három tag szorzata x négyzet szer 64 per x négyzet, vagyis 64. Az x kiesett! A köbgyöke 4, a korlát 3-szor 4, az 12.',
        show: [lev('', `3 · ∛(${N('x')} · ${T('8', 'x')} · ${T('8', 'x')})`, 'az x kiesik', { jel: '≥' }), lev('', '3 · ∛64 = 12', 'állandó')] },
    ] },
    // 17
    { kicker: 'Szélsőérték', title: 'Három tag: az egyenlőség esete', steps: [
      { say: 'Mikor van egyenlőség? Ha a három tag egyenlő: x négyzet egyenlő 8 per x. Szorzunk x-szel: x a köbön egyenlő 8. Köbgyököt vonunk: x egyenlő 2, ez pozitív.',
        show: [lev(N('x'), T('8', 'x'), '· x   (x &gt; 0)'), lev('x<sup>3</sup>', '8', '∛'), lev('x', '2')] },
      { say: 'Ellenőrzés: x egyenlő 2-nél 4 plusz 8, az 12.', show: ELL(`x = 2 → 4 + ${T('16', '2')} = 4 + 8 = 12 ✓`) },
      { say: 'A legkisebb érték 12, az x egyenlő 2 helyen. A szétbontásnál úgy válaszd a részeket, hogy a szorzatból kiessen az x.',
        show: valasz('a legkisebb érték: <b>12</b>, az x = 2 helyen      (úgy bonts, hogy az x kiessen!)') },
    ] },
    // 18
    { kicker: 'Paraméter', title: 'Paraméteres egyenlet: az együttható lehet nulla', steps: [
      { say: 'Térjünk át a paraméterre! A paraméteres egyenletben az x mellett van egy betű, amely egy állandót jelöl. Az első kérdés mindig: lehet-e nulla az x együtthatója?',
        show: kiemelt('amber', 'Az első lépés', 'Mielőtt osztasz: mikor <b>nulla</b> az x együtthatója?') },
      { say: 'Mely p értékekre hány megoldása van a p négyzet mínusz 9, szorozva x-szel, egyenlő p mínusz 3 egyenletnek?',
        show: [lev(`(${N('p')} − 9) · x`, 'p − 3', 'mely p-re hány megoldás?'), sor('blue', '❓', `${N('p')} − 9 = 0   ⟺   p = 3   vagy   p = −3`)] },
      { say: 'Az együttható nulla, ha p egyenlő 3 vagy mínusz 3. Ha p egyenlő 3, a jobb oldal is nulla: 0-szor x egyenlő 0. Ez minden x-re igaz, minden valós szám megoldás!',
        show: sor('green', '•', 'p = 3:      0 · x = 0   ⟶   minden valós szám megoldás,   M = ℝ') },
      { say: 'Ha p egyenlő mínusz 3, a jobb oldal mínusz 6: 0-szor x egyenlő mínusz 6. Ez sosem igaz, nincs megoldás.', show: sor('red', '•', 'p = −3:      0 · x = −6   ⟶   nincs megoldás,   M = ∅') },
    ] },
    // 19
    { kicker: 'Paraméter', title: 'Paraméteres egyenlet: a többi eset', steps: [
      { say: 'Minden más p-re oszthatunk. A p négyzet mínusz 9 szorzattá alakítva p mínusz 3, szorozva p plusz 3-mal.',
        show: [lev(`(${N('p')} − 9) · x`, 'p − 3', 'szorzattá alakítás   (p ≠ ±3)'), lev('(p − 3)(p + 3) · x', 'p − 3', ': (p − 3)(p + 3)')] },
      { say: 'Osztunk vele, ez most nem nulla. Egyszerűsítünk p mínusz 3-mal: x egyenlő 1 per p plusz 3. Egy megoldás van.',
        show: [lev('x', T('p − 3', '(p − 3)(p + 3)'), 'egyszerűsítés'), lev('x', T('1', 'p + 3'), 'egy megoldás')] },
      { say: 'Ellenőrzés p egyenlő 1-re: mínusz 8x egyenlő mínusz 2, x egyenlő egy negyed. A képlet is egy negyedet ad.', show: ELL(`p = 1 → −8x = −2 → x = ${T('1', '4')} = ${T('1', '1 + 3')} ✓`) },
      { say: 'Három eset, három különböző válasz. Másodfokú paraméteres egyenletnél ugyanígy: az a egyenlő nulla esetet külön vizsgáld. Ezt a 6.3-as emelt videóban részletesen láttad.',
        show: valasz(`p = 3: <b>M = ℝ</b>      p = −3: <b>M = ∅</b>      p ≠ ±3: <b>x = ${T('1', 'p + 3')}</b>`) },
    ] },
    // 20
    { kicker: 'Paraméter', title: 'Grafikus paramétervizsgálat', steps: [
      { say: 'Hány megoldása van az x plusz 9 per x egyenlő p egyenletnek, a p értékétől függően? Az ötlet: a bal oldal egy függvény, a jobb oldal egy vízszintes egyenes.',
        show: [{ ...A.abra('f', grafikon(), 'az y = x + 9/x grafikonja és vízszintes egyenesek'), bal: true, w: 520 }, cs('f', { mutat: ['g'] }), sor('blue', '❓', `x + ${T('9', 'x')} = p:      hány megoldás?`)] },
      { say: 'A pozitív ágon a közepek szerint x plusz 9 per x legalább 2-szer gyök 9, vagyis 6. Egyenlőség x egyenlő 3-nál. Ez a jobb ág legmélyebb pontja. A negatív ágon fordítva: legfeljebb mínusz 6.',
        show: [cs('f', { mutat: ['min'] }), sor('green', '•', `x &gt; 0:   x + ${T('9', 'x')} ≥ 2√9 = 6  (x = 3);      x &lt; 0:   ≤ −6  (x = −3)`)] },
      { say: 'Ez a bal ág legmagasabb pontja, x egyenlő mínusz 3-nál.', show: cs('f', { mutat: ['max'] }) },
      { say: 'Most mozgassuk az y egyenlő p egyenest! Ha p 6-nál nagyobb, például 10, két metszéspont van, két megoldás: az 1 és a 9.', show: [cs('f', { mutat: ['p10'] }), sor('purple', '•', 'p = 10:   2 metszéspont (x = 1 és x = 9)')] },
      { say: 'Ha p egyenlő 6, az egyenes csak érinti a görbét: egy megoldás, x egyenlő 3.', show: [cs('f', { mutat: ['p6'] }), sor('amber', '•', 'p = 6:   1 közös pont (x = 3)')] },
      { say: 'Mínusz 6 és 6 között nincs közös pont, nincs megoldás. Mínusz 6-nál ismét egy, alatta ismét kettő.', show: [cs('f', { mutat: ['p3'] }), sor('red', '•', '−6 &lt; p &lt; 6:   nincs közös pont')] },
      { say: 'A válasz: ha p abszolút értéke 6-nál nagyobb, két megoldás van; ha pontosan 6, egy; ha kisebb, egy sem.', show: valasz('|p| &gt; 6: <b>2</b>      |p| = 6: <b>1</b>      |p| &lt; 6: <b>0</b> megoldás') },
    ] },
    // 21
    { kicker: 'Paraméter', title: 'Ugyanez algebrailag', steps: [
      { say: 'Ellenőrizzük algebrailag is! x plusz 9 per x egyenlő p. Szorzunk x-szel, ami nem nulla: x négyzet plusz 9 egyenlő px.',
        show: [lev(`x + ${T('9', 'x')}`, 'p', '· x   (x ≠ 0)'), lev(`${N('x')} + 9`, 'px', '− px')] },
      { say: 'Kivonunk px-et: x négyzet mínusz px plusz 9 egyenlő nulla. Másodfokú egyenlet, a megoldások számát a diszkrimináns adja: p négyzet mínusz 4-szer 9, vagyis p négyzet mínusz 36.',
        show: [lev(`${N('x')} − px + 9`, '0', 'diszkrimináns'), lev('D', `${N('p')} − 4 · 9 = ${N('p')} − 36`)] },
      { say: 'Ez pontosan akkor pozitív, ha p abszolút értéke 6-nál nagyobb, és akkor nulla, ha pontosan 6. Ugyanazt kaptuk, mint a grafikonról!',
        show: [ELL('D &gt; 0  ⟺  |p| &gt; 6: két megoldás ✓'), ELL('D = 0  ⟺  |p| = 6: egy megoldás ✓'), ELL('D &lt; 0  ⟺  |p| &lt; 6: nincs megoldás ✓')] },
    ] },
    // 22
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Számold ki a 4 és a 16 négy közepét! Keresd meg a 9x plusz 1 per x legkisebb értékét, ha x pozitív! És van-e olyan p, amelyre a p plusz 1-szer x egyenlő p négyzet mínusz 1 egyenletnek nincs megoldása? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  Számítsd ki a 4 és a 16 harmonikus, mértani, számtani és négyzetes közepét!\nb)  Mennyi a 9x + ${T('1', 'x')} legkisebb értéke, ha x &gt; 0?\nc)  Van-e olyan p, amelyre a (p + 1) · x = ${N('p')} − 1 egyenletnek nincs megoldása?` }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 23
    { kicker: 'Gyakorlás', title: 'Megoldás: a) és b)', steps: [
      { say: 'Az a) rész. A harmonikus közép 2-szer 4-szer 16 per 4 plusz 16, vagyis 128 per 20, az 6,4. A mértani gyök 64, az 8.',
        show: [lev('H', `${T('2 · 4 · 16', '4 + 16')} = ${T('128', '20')} = 6,4`), lev('G', '√(4 · 16) = √64 = 8')] },
      { say: 'A számtani 20 per 2, az 10, a négyzetes gyök 136, kb. 11,66. A sorrend most is H, G, A, Q.',
        show: [lev('A', `${T('4 + 16', '2')} = 10`), lev('Q', `√${T(`${N('4')} + ${N('16')}`, '2')} = √136 ≈ 11,66`)] },
      { say: 'A b) rész: 9x plusz 1 per x legalább 2-szer gyök 9, vagyis 6.',
        show: lev(`b)   9x + ${T('1', 'x')}`, `2√(9x · ${T('1', 'x')}) = 2√9 = 6`, null, { jel: '≥', uj: true, tone: 'green' }) },
      { say: 'Egyenlőség, ha 9x egyenlő 1 per x. Szorzunk x-szel, osztunk 9-cel: x négyzet egyenlő egy kilenced. Mivel x pozitív, x egyenlő egyharmad. Ez megvalósul, tehát a legkisebb érték 6.',
        show: [lev('9x', T('1', 'x'), '· x,   : 9', { tone: 'green' }), lev(N('x'), T('1', '9'), '√   (x &gt; 0)', { tone: 'green' }), lev('x', T('1', '3'), 'legkisebb érték: <b>6</b>', { tone: 'green' })] },
    ] },
    // 24
    { kicker: 'Gyakorlás', title: 'Megoldás: c)', steps: [
      { say: 'A c) rész: a jobb oldalt szorzattá alakítjuk: p mínusz 1-szer p plusz 1. Mikor nulla az x együtthatója? Ha p egyenlő mínusz 1.',
        show: [lev('(p + 1) · x', `${N('p')} − 1`, 'szorzattá alakítás'), lev('(p + 1) · x', '(p − 1)(p + 1)')] },
      { say: 'Ha p egyenlő mínusz 1, akkor 0-szor x egyenlő 0: minden szám megoldás.', show: sor('green', '•', 'p = −1:      0 · x = 0   ⟶   M = ℝ') },
      { say: 'Ha p nem mínusz 1, oszthatunk p plusz 1-gyel: x egyenlő p mínusz 1, egy megoldás.', show: [lev('(p + 1) · x', '(p − 1)(p + 1)', ': (p + 1)   (p ≠ −1)'), lev('x', 'p − 1', 'egy megoldás')] },
      { say: 'Tehát nincs ilyen p: mindig van megoldás!', show: valasz('<b>Nincs</b> ilyen p: az egyenletnek mindig van megoldása.') },
    ] },
    // 25
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! Pozitív számokra a harmonikus, a mértani, a számtani és a négyzetes közép ebben a sorrendben követik egymást, egyenlőség a egyenlő b esetén.',
        show: sor('blue', '1', 'H ≤ G ≤ A ≤ Q,      egyenlőség ⟺ a = b') },
      { say: 'A szóbeli tétel két bizonyítása: algebrailag gyök a mínusz gyök b a négyzeten nem negatív; geometriailag a Thalész-félkörben a magasság nem nagyobb a sugárnál.',
        show: sor('purple', '2', `algebra: ${N('(√a − √b)')} ≥ 0;      geometria: m = √(ab) ≤ r = ${T('a + b', '2')}`) },
      { say: 'Szélsőértéknél három lépés: pozitív tagok, állandó korlát, és az egyenlőség megvalósul. Ha kell, súlyozz vagy bonts szét.',
        show: sor('green', '3', 'szélsőérték: pozitív · állandó · egyenlőség megvalósul;   súlyozás, szétbontás') },
      { say: 'Paraméternél először a nulla együttható esete, és jól jöhet a grafikon: hány közös pontja van a görbének és a vízszintes egyenesnek.',
        show: sor('amber', '4', 'paraméter: nulla együttható külön;   grafikusan: f(x) = p metszéspontjai') },
      { say: 'A tipikus hibák: negatív számokra alkalmazod a tételt, vagy nem ellenőrzöd, hogy az egyenlőség megvalósul-e.',
        show: sor('red', '5', 'hiba: negatív számokra alkalmazva;   elmarad az egyenlőség ellenőrzése') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
