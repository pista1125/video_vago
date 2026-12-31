// Érettségi · Emelt szint · 10. Analízis · 10.4 Integrálszámítás (CSAK EMELT) · EMELT TANANYAG
// Forrás: skillup-academy/src/components/math/graduation/topics/10-analizis/04-integralas (theory.tsx, examples.tsx)
// A hivatalos érettségi feladatok a párjában vannak (../emelt_feladatmegoldas). Az 1. dia a kamerás bevezető (01.mp4),
// a hangfájlok: 02 … 22. Ábrák: a közös ../../../08_fuggvenyek/grafikon.js és a saját ../abrak104.js (színezett terület,
// közelítő téglalapok: alsó és felső összeg 4, majd 10 téglalappal).
const { lev, sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');
const I = require('../abrak104');

const telj = (e) => ({ ...e, teljes: true });
const K = (x, k) => `${x}<sup>${k}</sup>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const SZIN = (c, s) => `<span style="color:${c}">${s}</span>`;
// integráljel és a határok (a felső határ íródik előbb)
const IJ = '<span style="font-size:1.45em;line-height:1;margin-right:.05em">∫</span>';
const HAT = (a, b) => `<span style="display:inline-flex;flex-direction:column;justify-content:space-between;vertical-align:middle;font-size:.5em;line-height:1;height:2.9em;margin-right:.2em"><span>${b}</span><span>${a}</span></span>`;
const HI = (kif) => `${IJ} ${kif} dx`;                                  // határozatlan integrál
const INT = (a, b, kif) => `${IJ}${HAT(a, b)}${kif} dx`;               // határozott integrál
const SZOGL = (F, a, b) => `[${F}]<span style="margin-left:.22em">${HAT(a, b)}</span>`;   // [F(x)] a-tól b-ig

// ---- primitív függvények családja, párhuzamos érintők x = 1-nél ----
const OP = { from: -2.5, to: 2.5, lo: -3, hi: 6, sz: 600 };
const ER = (y) => ({ x1: 0.2, y1: y - 1.6, x2: 1.8, y2: y + 1.6, szin: 'piros', szag: false });
const CSALAD = G.koord({ ...OP,
  gorbek: [{ k: 'p0', f: (x) => x * x - 2, szin: 'kek' }, { k: 'p1', f: (x) => x * x, szin: 'lila' }, { k: 'p2', f: (x) => x * x + 2, szin: 'zold' }],
  vonalak: [{ k: 't0', ...ER(-1) }, { k: 't1', ...ER(1) }, { k: 't2', ...ER(3) }],
  pontok: [{ k: 'e0', x: 1, y: -1, szin: 'kek' }, { k: 'e1', x: 1, y: 1, szin: 'lila' }, { k: 'e2', x: 1, y: 3, szin: 'zold' }] });

// ---- az x² alatti terület [0; 1]-en, közelítő téglalapok ----
const OT = { from: -0.15, to: 1.2, lo: -0.12, hi: 1.12, sz: 600, lepesX: 0.25, lepesY: 0.25 };
const NEGYZET = (x) => x * x;
const TEGLA = I.ala(G.koord({ ...OT,
  gorbek: [{ k: 'f', f: NEGYZET, from: 0, to: 1.1, szin: 'lila' }],
  vonalak: [{ k: 'x1', x1: 1, y1: 0, x2: 1, y2: 1, szin: 'kek' }] }),
I.reteg(OT, [
  { k: 'nv', tx: 'y = x²', x: 0.42, y: 0.75, szin: 'lila', latszik: true },
  { k: 'T', f: NEGYZET, a: 0, b: 1, szin: 'zold' },
  { k: 'a4', teglak: { f: NEGYZET, a: 0, b: 1, n: 4 }, szin: 'zold' },
  { k: 'f4', teglak: { f: NEGYZET, a: 0, b: 1, n: 4, felso: true }, szin: 'sarga' },
  { k: 'a10', teglak: { f: NEGYZET, a: 0, b: 1, n: 10 }, szin: 'zold' },
  { k: 'f10', teglak: { f: NEGYZET, a: 0, b: 1, n: 10, felso: true }, szin: 'sarga' }]));
const sorra = (k, n) => Array.from({ length: n }, (_, i) => `${k}_${i}`);

// ---- x² − 1 a [0; 2]-n: előjeles terület ----
const OE = { from: -0.6, to: 2.4, lo: -1.5, hi: 3.5, sz: 600 };
const EGY = (x) => x * x - 1;
const ELOJEL = I.ala(G.koord({ ...OE,
  gorbek: [{ k: 'f', f: EGY, from: -0.6, to: 2.2, szin: 'lila' }],
  vonalak: [{ k: 'x2', x1: 2, y1: 0, x2: 2, y2: 3, szin: 'kek' }] }),
I.reteg(OE, [{ k: 'nv', tx: 'y = x² − 1', x: 0.85, y: 2.3, szin: 'lila', latszik: true }, { k: 'neg', f: EGY, a: 0, b: 1, szin: 'piros' }, { k: 'poz', f: EGY, a: 1, b: 2, szin: 'zold' },
  { k: 'tn', tx: '−2/3', x: 0.5, y: -0.45, szin: 'piros' }, { k: 'tp', tx: '+4/3', x: 1.68, y: 0.75, szin: 'zold' }]));

// ---- x² és x + 2 közötti terület ----
const OK2 = { from: -2, to: 3, lo: -1, hi: 5.5, sz: 600 };
const KETGORBE = I.ala(G.koord({ ...OK2,
  gorbek: [{ k: 'f', f: (x) => x * x, from: -2, to: 2.3, szin: 'kek', nev: 'x²', nevX: -1.95 }, { k: 'g', f: (x) => x + 2, szin: 'lila', nev: 'x + 2', nevX: 2.5 }],
  pontok: [{ k: 'm1', x: -1, y: 1, szin: 'piros', cimke: '(−1; 1)', bal: true }, { k: 'm2', x: 2, y: 4, szin: 'piros', cimke: '(2; 4)', fent: false }] }),
I.reteg(OK2, [{ k: 'T', f: (x) => x + 2, g: (x) => x * x, a: -1, b: 2, szin: 'sarga' }]));

module.exports = {
  id: 'erettsegi_10_4_emelt_integralas',
  course: 'Érettségi · Emelt szint · 10. Analízis',
  lesson: 'Integrálszámítás – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az integrálszámítás jön: csak emelt szinten kérik, de ott minden évben.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Mekkora az x négyzet parabola alatti terület 0 és 1 között? Belefér egy egységnégyzetbe. Annak a fele? Harmada? Negyede?',
      show: [{ t: 'iras', text: 'y = x²  alatt, 0 és 1 között', at: 0.25 }, { t: 'iras', text: 'fele? harmada? negyede?', at: 0.65 }, { t: 'jel', text: '?', at: 0.9 }] },
    { say: 'A választ a videó közepén kapod meg.',
      show: [{ t: 'emoji', e: '🤔', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'Ezekről lesz szó: primitív függvény, alapintegrálok, a Newton–Leibniz-tétel és a terület.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Primitív függvény', szo: 'primitív' }, { html: 'Alapintegrálok', szo: 'alapintegrálok' },
        { html: 'Newton–Leibniz-tétel', szo: 'Newton' }, { html: 'Terület', szo: 'terület' }] } },
    { say: 'Füzetet, tollat elő, és kezdjük!',
      show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.6 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 10. Analízis · 10.4', title: 'Integrálszámítás – emelt szint', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az integrálszámítás csak emelt szinten szerepel. 2020 és 2026 között mind a 13 emelt feladatsorban volt integrálos feladatrész, többnyire a II. részben, 3–10 pontért.',
        show: kiemelt('purple', '13 / 13 feladatsor', 'integrál minden emelt érettségin 2020 és 2026 között, <b>3–10 pontért</b>') },
      { say: 'Kérhetnek primitív függvényt, akár olyat, amelynek a grafikonja egy adott ponton megy át.', show: sor('blue', '1', 'primitív függvény (adott ponton átmenő is)') },
      { say: 'Kérhetnek határozott integrált, ezt a Newton–Leibniz-tétellel számolod ki.', show: sor('purple', '2', 'határozott integrál a Newton–Leibniz-tétellel') },
      { say: 'A leggyakoribb a terület: görbe alatt, vagy két görbe között.', show: sor('green', '3', 'görbe alatti és két görbe közötti terület') },
      { say: 'És jönnek paraméteres feladatok is: hol kell meghúzni a területfelező egyenest, vagy mekkora legyen a határ.', show: sor('amber', '4', 'paraméteres feladatok: területfelezés, ismeretlen határ') },
    ] },
    // 3
    { kicker: 'Primitív függvény', title: 'Visszafelé deriválunk', steps: [
      { say: 'Deriváláskor egy függvényből a meredekségét kaptuk. Most fordítva: a deriváltat ismerjük, és a függvényt keressük. Az F az f primitív függvénye, ha F deriváltja f.',
        show: [GR('pc', CSALAD, 'három eltolt parabola, mindegyiknek ugyanolyan meredek érintője x = 1-nél'), kiemelt('blue', 'Primitív függvény', 'F′(x) = f(x)   minden x-re')] },
      { say: 'Például a 2x primitív függvénye az x négyzet, mert x négyzet deriváltja 2x. De az x négyzet mínusz 2 és az x négyzet plusz 2 is jó, hiszen a konstans deriváltja 0.',
        show: [cs('pc', { mutat: ['p1', 'p0', 'p2'] }), sor('blue', '1', `${SZIN(A.TON.blue, 'x² − 2')},   ${SZIN(A.TON.purple, 'x²')},   ${SZIN(A.TON.green, 'x² + 2')}:   deriváltjuk 2x`)] },
      { say: 'Ezek a grafikonok egymás függőleges eltoltjai. Az x egyenlő 1 helyen mindegyik érintője ugyanolyan meredek: a meredekség 2.',
        show: [cs('pc', { mutat: ['e0+e1+e2', 't0+t1+t2'] }), sor('purple', '2', 'függőleges eltoltak, párhuzamos érintők')] },
      { say: 'Az összes primitív függvény együtt a határozatlan integrál. A jele a megnyújtott S betű, a végén a d x. A plusz C tetszőleges konstans, ezt ne hagyd le!',
        show: valasz(`${HI('2x')} = x² + <b>C</b>`) },
    ] },
    // 4
    { kicker: 'Primitív függvény', title: 'Az alapintegrálok', steps: [
      { say: 'Minden alapintegrál egy deriválási szabály, visszafelé olvasva. Az első a hatványfüggvény: a kitevőt eggyel növeljük, és elosztunk az új kitevővel. Ez minden kitevőre jó, kivéve a mínusz 1-et.',
        show: [fej(['f(x)', `${HI('f(x)')}`, 'figyelj!'], '1fr 1.5fr 1.4fr'), tabla([K('x', 'n'), `${tort(K('x', 'n+1'), 'n + 1')} + C`, 'n ≠ −1'], '1fr 1.5fr 1.4fr')] },
      { say: 'Az 1 per x a kivétel: az integrálja ellen abszolút x. Az abszolút érték kell, mert negatív x-re is értelmes.',
        show: tabla([tort(1, 'x'), 'ln |x| + C', 'abszolút érték!'], '1fr 1.5fr 1.4fr') },
      { say: 'Az e az x-ediken önmaga primitív függvénye. Az a az x-ediken integráljánál elosztunk ellen a-val.',
        show: [tabla([K('e', 'x'), `${K('e', 'x')} + C`, 'önmaga'], '1fr 1.5fr 1.4fr'), tabla([K('a', 'x'), `${tort(K('a', 'x'), 'ln a')} + C`, 'a &gt; 0, a ≠ 1'], '1fr 1.5fr 1.4fr')] },
      { say: 'Végül a szögfüggvények. A szinusz integrálja mínusz koszinusz, a koszinuszé szinusz. Ott a mínusz jel, ahol deriváláskor nem volt: ez a leggyakoribb elírás.',
        show: [tabla(['sin x', '−cos x + C', 'mínusz!'], '1fr 1.5fr 1.4fr'), tabla(['cos x', 'sin x + C', '(sin x)′ = cos x'], '1fr 1.5fr 1.4fr')] },
    ] },
    // 5
    { kicker: 'Primitív függvény', title: 'Integrálási szabályok', steps: [
      { say: 'Az integrálás tagonként végezhető, és a konstans szorzót kiemelhetjük. 3-szor x köb per 3, mínusz 4-szer x négyzet per 2, plusz x, plusz C. Egyszerűsítve x a köbön mínusz 2x négyzet plusz x plusz C.',
        show: [lev(HI('(3x² − 4x + 1)'), `3 · ${tort('x³', 3)} − 4 · ${tort('x²', 2)} + x + C`, 'tagonként'), lev('', 'x³ − 2x² + x + C', 'egyszerűsítés')] },
      { say: 'Ellenőrzés: deriválj vissza! 3x négyzet mínusz 4x plusz 1, pontosan az eredeti. Ez 10 másodperc, mindig csináld meg!',
        show: ELL('(x³ − 2x² + x + C)′ = 3x² − 4x + 1 ✓') },
      { say: 'A gyököt írd hatványalakba! A gyök x az x az egyketteediken, integrálja x a háromketteediken per háromketted, vagyis kétharmad x gyök x.',
        show: [lev(HI('√x'), HI(K('x', '1/2')), 'hatványalak', { tone: 'purple' }), lev('', `${tort(K('x', '3/2'), tort(3, 2))} + C`, 'kitevő + 1, osztás', { tone: 'purple' }), lev('', `${tort(2, 3)} x√x + C`, null, { tone: 'purple' })] },
    ] },
    // 6
    { kicker: 'Primitív függvény', title: 'Ha a belső függvény ax + b', steps: [
      { say: 'Ha x helyett a x plusz b áll, el kell osztani a belső függvény deriváltjával, az a-val. A 2x plusz 5 a negyediken integrálja: az ötödik hatvány per 5, és még per 2, vagyis az ötödik hatvány per 10.',
        show: [lev(HI(K('(2x + 5)', 4)), `${tort(K('(2x + 5)', 5), '5 · 2')} + C`, 'a belső derivált: 2'), lev('', `${tort(K('(2x + 5)', 5), 10)} + C`)] },
      { say: 'Ugyanígy a koszinusz 2x integrálja egyketted szinusz 2x.', show: lev(HI('cos 2x'), `${tort(1, 2)} sin 2x + C`, 'a belső derivált: 2', { uj: true, tone: 'purple' }) },
      { say: 'Vigyázz: szorzatra és hányadosra nincs ilyen egyszerű szabály. Előbb bontsd fel a zárójelet, vagy oszd el tagonként a törtet!',
        show: jegyzet('Szorzatot, törtet előbb bonts fel: nincs „külön-külön integrálom” szabály!') },
    ] },
    // 7
    { kicker: 'Primitív függvény', title: 'Az adott ponton átmenő primitív függvény', steps: [
      { say: 'Egy tipikus érettségi kérdés: határozd meg az f egyenlő 3x négyzet mínusz 4x plusz 1 függvény azon primitív függvényét, amelynek a grafikonja átmegy a P 2; 5 ponton!',
        show: kiemelt('blue', 'Feladat', 'Határozd meg az f(x) = 3x² − 4x + 1 függvény azon F primitív függvényét, amelynek grafikonja átmegy a <b>P(2; 5)</b> ponton!') },
      { say: 'Az összes primitív függvényt már ismerjük: x a köbön mínusz 2x négyzet plusz x plusz C.', show: sor('blue', '1', 'F(x) = x³ − 2x² + x + C') },
      { say: 'A pont rajta van a grafikonon, tehát F 2 egyenlő 5. Behelyettesítve: 8 mínusz 8 plusz 2 plusz C egyenlő 5. Összevonva 2 plusz C egyenlő 5. Kivonunk 2-t: C egyenlő 3.',
        show: [lev('8 − 8 + 2 + C', '5', 'F(2) = 5'), lev('2 + C', '5', '− 2'), lev('C', '3')] },
      { say: 'A keresett primitív függvény: x a köbön mínusz 2x négyzet plusz x plusz 3.', show: valasz('F(x) = <b>x³ − 2x² + x + 3</b>') },
      { say: 'Ellenőrzés: F 2 tényleg 8 mínusz 8 plusz 2 plusz 3, az 5. És a derivált az eredeti f.', show: ELL('F(2) = 8 − 8 + 2 + 3 = 5 ✓,   F′(x) = 3x² − 4x + 1 ✓') },
    ] },
    // 8
    { kicker: 'Határozott integrál', title: 'Terület téglalapokkal', steps: [
      { say: 'Most jön a másik nagy kérdés: a terület. Vegyük a videó eleji fejtörőt, az x négyzet alatti területet 0 és 1 között. Osszuk a szakaszt 4 egyenlő részre, és rajzoljunk a görbe alá téglalapokat! A magasság a részek bal végén vett függvényérték.',
        show: [GR('ri', TEGLA, 'az x² görbe a [0; 1] szakasz fölött, alatta 4 téglalap'), cs('ri', { mutat: ['f', 'x1', ...sorra('a4', 4)] }),
          sor('green', '4', `alsó összeg: ${tort('0 + 1 + 4 + 9', 64)} = ${tort(14, 64)} ≈ 0,219`)] },
      { say: 'Most a jobb végpontban vett értéket vesszük magasságnak: így a téglalapok a görbe fölé lógnak. Ez a felső összeg: 30 per 64, körülbelül 0,469. A pontos terület a kettő között van.',
        show: [cs('ri', { rejt: ['a4'], mutat: sorra('f4', 4) }), sor('amber', '4', `felső összeg: ${tort('1 + 4 + 9 + 16', 64)} = ${tort(30, 64)} ≈ 0,469`)] },
      { say: 'Finomítsunk: 10 téglalappal az alsó összeg 0,285.',
        show: [cs('ri', { rejt: ['f4'], mutat: sorra('a10', 10) }), sor('green', '10', 'alsó összeg: 0,285')] },
      { say: 'A felső összeg 0,385. A rés egyre kisebb: a terület 0,285 és 0,385 között van.',
        show: [cs('ri', { rejt: ['a10'], mutat: sorra('f10', 10) }), sor('amber', '10', 'felső összeg: 0,385')] },
      { say: '100 téglalappal már 0,328 és 0,338 közé szorul. Ha a téglalapok száma minden határon túl nő, az alsó és a felső összeg ugyanahhoz a számhoz tart. Ez a szám a határozott integrál.',
        show: kiemelt('purple', 'Határozott integrál', `100 téglalap: 0,328 &lt; T &lt; 0,338;   n → ∞:   ${INT(0, 1, 'x²')}`) },
    ] },
    // 9
    { kicker: 'Határozott integrál', title: 'A Newton–Leibniz-tétel', steps: [
      { say: 'Szerencsére nem kell téglalapokat számolni. Ha f folytonos, és F egy primitív függvénye, akkor az a-tól b-ig vett határozott integrál egyszerűen F b mínusz F a. Ez a Newton–Leibniz-tétel.',
        show: kiemelt('purple', 'Newton–Leibniz-tétel', `${INT('a', 'b', 'f(x)')} = ${SZOGL('F(x)', 'a', 'b')} = F(b) − F(a)`) },
      { say: 'Itt nem kell a plusz C, mert a kivonásnál úgyis kiesik.', show: sor('blue', '1', '(F(b) + C) − (F(a) + C) = F(b) − F(a):   a C kiesik') },
    ] },
    // 10
    { kicker: 'Határozott integrál', title: 'Két példa a Newton–Leibniz-tételre', steps: [
      { say: 'Egy példa: 3x négyzet mínusz 2x, 1-től 3-ig. A primitív függvény x a köbön mínusz x négyzet. 3-nál 27 mínusz 9, 1-nél 1 mínusz 1. Az eredmény 18.',
        show: [lev(INT(1, 3, '(3x² − 2x)'), SZOGL('x³ − x²', 1, 3), 'primitív függvény'), lev('', '(27 − 9) − (1 − 1)', 'F(3) − F(1)'), lev('', '<b>18</b>')] },
      { say: 'Mindig tegyél zárójelet, és mindig a felső határnál vett értékből vond ki az alsónál vettet!', show: jegyzet('F(b) − F(a): <b>felső mínusz alsó</b>, zárójelben!') },
      { say: 'Még egy: az 1 per x integrálja 1-től e-ig: ellen e mínusz ellen 1, vagyis 1 mínusz 0, az 1.',
        show: [lev(INT(1, 'e', tort(1, 'x')), SZOGL('ln |x|', 1, 'e'), 'primitív függvény', { tone: 'purple' }), lev('', 'ln e − ln 1', 'F(e) − F(1)', { tone: 'purple' }), lev('', '1 − 0 = <b>1</b>', null, { tone: 'purple' })] },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a parabola alatti terület', steps: [
      { say: 'És itt a videó eleji kérdés! Az x négyzet primitív függvénye x a köbön per 3. A Newton–Leibniz-tétellel: egyharmad mínusz 0.',
        show: [GR('fj', TEGLA, 'az x² alatti terület a [0; 1] szakaszon, zölddel színezve'), cs('fj', { mutat: ['f', 'x1', 'T'] }),
          lev(INT(0, 1, 'x²'), SZOGL(tort('x³', 3), 0, 1), 'primitív függvény'), lev('', `${tort(1, 3)} − 0`, 'F(1) − F(0)')] },
      { say: 'A terület pontosan egyharmad. Nem a fele, nem a negyede: az egységnégyzet harmada.', show: valasz(`T = <b>${tort(1, 3)}</b> ≈ 0,333`) },
      { say: 'Ellenőrzés: ez tényleg a téglalapos közelítések közé esik. 10 téglalapnál 0,285 és 0,385 között, 100-nál 0,328 és 0,338 között.',
        show: ELL('0,285 &lt; 0,333 &lt; 0,385;    0,328 &lt; 0,333 &lt; 0,338 ✓') },
      { say: 'Arkhimédész ezt már több mint kétezer évvel ezelőtt tudta, integrál nélkül, nagyon ügyes közelítéssel.', show: telj(jegyzet('Arkhimédész kb. 2200 éve kiszámolta: a parabolaszelet területe ⅔-a a köré írt téglalapénak.')) },
    ] },
    // 12
    { kicker: 'Határozott integrál', title: 'Hasznos tulajdonságok', steps: [
      { say: 'Ha a két határ egyenlő, az integrál 0. Ha felcseréled a határokat, az előjel megfordul.',
        show: sor('blue', '1', `${INT('a', 'a', 'f(x)')} = 0;      ${INT('b', 'a', 'f(x)')} = −${INT('a', 'b', 'f(x)')}`) },
      { say: 'Az intervallum feldarabolható: a-tól b-ig ugyanannyi, mint a-tól c-ig plusz c-től b-ig. Ez kell majd a területnél.',
        show: sor('purple', '2', `${INT('a', 'b', 'f(x)')} = ${INT('a', 'c', 'f(x)')} + ${INT('c', 'b', 'f(x)')}`) },
      { say: 'Szimmetrikus határoknál, mínusz a-tól a-ig, a páratlan függvény integrálja 0, a párosé a 0-tól a-ig vett integrál kétszerese.',
        show: sor('green', '3', `${INT('−a', 'a', 'páratlan')} = 0;      ${INT('−a', 'a', 'páros')} = 2 · ${INT(0, 'a', 'páros')}`) },
    ] },
    // 13
    { kicker: 'Határozott integrál', title: 'Példa: szimmetrikus határok', steps: [
      { say: 'Például az x a köbön plusz 3x négyzet integrálja mínusz 1-től 1-ig. Tagonként két integrál lesz belőle. Az x köb páratlan, az integrálja 0. A 3x négyzet páros: a 0-tól 1-ig vett integrál kétszerese.',
        show: [lev(INT('−1', 1, '(x³ + 3x²)'), `${INT('−1', 1, 'x³')} + ${INT('−1', 1, '3x²')}`, 'tagonként'), lev('', `0 + 2 · ${INT(0, 1, '3x²')}`, 'páratlan + páros')] },
      { say: 'A 3x négyzet primitív függvénye x a köbön. Ez 1-nél 1, 0-nál 0. Marad 2-szer 1, az 2.', show: [lev('', `2 · ${SZOGL('x³', 0, 1)}`, 'primitív függvény'), lev('', '2 · (1 − 0) = <b>2</b>')] },
      { say: 'Ellenőrzés a teljes számolással: x a negyediken per 4 plusz x a köbön, 1-nél 1,25, mínusz 1-nél mínusz 0,75. A különbség 2.',
        show: ELL(`${SZOGL(`${tort('x⁴', 4)} + x³`, '−1', 1)} = 1,25 − (−0,75) = 2 ✓`) },
    ] },
    // 14
    { kicker: 'Terület', title: 'Vigyázz: az integrál előjeles!', steps: [
      { say: 'Számoljuk ki az x négyzet mínusz 1 integrálját 0-tól 2-ig! A primitív függvény x a köbön per 3 mínusz x. Az eredmény 8 harmad mínusz 2, vagyis kétharmad.',
        show: [GR('el', ELOJEL, 'az x² − 1 grafikonja: 0 és 1 között az x tengely alatt, 1 és 2 között fölötte'), cs('el', { mutat: ['f', 'x2'] }),
          lev(INT(0, 2, '(x² − 1)'), SZOGL(`${tort('x³', 3)} − x`, 0, 2)), lev('', `(${tort(8, 3)} − 2) − 0`, 'F(2) − F(0)'), lev('', tort(2, 3))] },
      { say: 'De nézd meg a grafikont! 0 és 1 között a görbe az x tengely alatt van. Ott az integrál negatív: egyharmad mínusz 1, mínusz kétharmad.',
        show: [cs('el', { mutat: ['neg', 'tn'] }), lev(INT(0, 1, '(x² − 1)'), `(${tort(1, 3)} − 1) − 0`, 'F(1) − F(0)', { uj: true, tone: 'red' }), lev('', `−${tort(2, 3)}`, null, { tone: 'red' })] },
      { say: '1 és 2 között a görbe fölötte van, ott az integrál kétharmad mínusz mínusz kétharmad, vagyis négyharmad.',
        show: [cs('el', { mutat: ['poz', 'tp'] }), lev(INT(1, 2, '(x² − 1)'), `${tort(2, 3)} − (−${tort(2, 3)})`, 'F(2) − F(1)', { uj: true, tone: 'green' }), lev('', tort(4, 3), null, { tone: 'green' })] },
    ] },
    // 15
    { kicker: 'Terület', title: 'Az előjeles integrál és a valódi terület', steps: [
      { say: 'Az előjeles integrál a két részt összevonta: négyharmad mínusz kétharmad, ez volt a kétharmad. Ez nem a terület!',
        show: [GR('el2', ELOJEL, 'az x² − 1 grafikonja a két színezett területtel'), cs('el2', { mutat: ['f', 'x2', 'neg', 'tn', 'poz', 'tp'] }), sor('red', '!', `előjeles integrál:   −${tort(2, 3)} + ${tort(4, 3)} = ${tort(2, 3)}`)] },
      { say: 'A valódi terület a darabok abszolút értékének összege: kétharmad plusz négyharmad, az 2.', show: valasz(`T = ${tort(2, 3)} + ${tort(4, 3)} = <b>2</b>`) },
      { say: 'Ezért területnél mindig oldd meg először az f x egyenlő 0 egyenletet! Ha van zérushely a két határ között, ott bontsd fel az integrált.',
        show: telj(jegyzet('Terület előtt: f(x) = 0! Ha a zérushely a határok közé esik, ott bonts.')) },
    ] },
    // 16
    { kicker: 'Terület', title: 'Két görbe közötti terület: felső mínusz alsó', steps: [
      { say: 'Mekkora az x négyzet parabola és az x plusz 2 egyenes által közrezárt terület? Először a metszéspontok: x négyzet egyenlő x plusz 2. Nullára rendezünk: x négyzet mínusz x mínusz 2 egyenlő 0.',
        show: [GR('kg', KETGORBE, 'az x² parabola és az x + 2 egyenes, a metszéspontjaik (−1; 1) és (2; 4)'), cs('kg', { mutat: ['f', 'g'] }),
          lev('x²', 'x + 2', '− x − 2'), lev('x² − x − 2', '0', 'megoldóképlet')] },
      { say: 'A megoldóképlettel 1 plusz-mínusz gyök alatt 1 plusz 8, per 2, vagyis 1 plusz-mínusz 3, per 2. A gyökök mínusz 1 és 2.',
        show: [cs('kg', { mutat: ['m1+m2'] }), lev('x', tort('1 ± √(1 + 8)', 2)), lev('', tort('1 ± 3', 2)), lev('x', '−1  vagy  2')] },
      { say: 'Melyik van felül? Nézzük meg egy köztes helyen! x egyenlő 0-nál az egyenes 2, a parabola 0. Az egyenes van felül.',
        show: [cs('kg', { mutat: ['T'] }), sor('purple', '!', 'x = 0:   0 + 2 = 2 &gt; 0² = 0   ⟶   az egyenes van felül')] },
    ] },
    // 17
    { kicker: 'Terület', title: 'Két görbe között: az integrál kiszámítása', steps: [
      { say: 'A terület a felső mínusz alsó integrálja mínusz 1-től 2-ig. A primitív függvény x négyzet per 2 plusz 2x mínusz x köb per 3.',
        show: [lev('T', INT('−1', 2, '(x + 2 − x²)'), 'felső − alsó'), lev('', SZOGL(`${tort('x²', 2)} + 2x − ${tort('x³', 3)}`, '−1', 2), 'primitív függvény')] },
      { say: '2-nél 2 plusz 4 mínusz 8 harmad, az 10 harmad. Mínusz 1-nél egyketted mínusz 2 plusz egyharmad, az mínusz 7 hatod.',
        show: [lev('F(2)', `2 + 4 − ${tort(8, 3)} = ${tort(10, 3)}`, 'x = 2', { uj: true, tone: 'purple' }), lev('F(−1)', `${tort(1, 2)} − 2 + ${tort(1, 3)} = −${tort(7, 6)}`, 'x = −1', { tone: 'purple' })] },
      { say: 'A különbség 27 hatod, vagyis 4,5.', show: [lev('T', `${tort(10, 3)} − (−${tort(7, 6)}) = ${tort(27, 6)}`, 'F(2) − F(−1)', { uj: true }), valasz(`T = <b>${tort(9, 2)}</b> = 4,5`)] },
      { say: 'Ellenőrzés egy gyorsképlettel: parabola és egyenes között a terület a főegyüttható abszolút értéke per 6, szorozva a metszéspontok távolságának köbével. 1 per 6-szor 27, az 27 hatod. Ezt a képletet csak ellenőrzésre használd, a dolgozatban integrálj!',
        show: telj(ELL(`${tort('|a|', 6)} · ${K('(x₂ − x₁)', 3)} = ${tort(1, 6)} · ${K(3, 3)} = ${tort(27, 6)} ✓`)) },
    ] },
    // 18
    { kicker: 'Tipikus hibák', title: 'Az integrálás hat csapdája', steps: [
      { say: 'Most nézzük a leggyakoribb hibákat! Az első: a határozatlan integrálnál lemarad a plusz C.', show: sor('red', '✗', `${HI('2x')} = x²   ⟶   helyesen: x² + C`) },
      { say: 'Az 1 per x-re nem jó a hatványszabály, mert 0-val osztanánk. Az integrálja ellen abszolút x.', show: sor('red', '✗', `${HI(tort(1, 'x'))} = ${tort('x⁰', 0)}   ⟶   helyesen: ln |x| + C`) },
      { say: 'A szinusz integrálja mínusz koszinusz, nem koszinusz.', show: sor('red', '✗', `${HI('sin x')} = cos x   ⟶   helyesen: −cos x + C`) },
      { say: 'A Newton–Leibniz-tételnél fordított a kivonás, vagy elmarad a zárójel, és elvész egy előjel.', show: sor('red', '✗', 'F(a) − F(b), zárójel nélkül   ⟶   F(b) − F(a), zárójelben') },
      { say: 'Előjelet váltó függvénynél egyetlen integrált számolnak, pedig a terület a darabok abszolút értékeinek összege.', show: sor('red', '✗', 'terület = egyetlen integrál   ⟶   bonts a zérushelyeknél') },
      { say: 'Két görbénél alsó mínusz felsőt integrálnak, és negatív területet kapnak. A terület sosem negatív!', show: sor('red', '✗', 'alsó − felső   ⟶   felső − alsó (a terület nem negatív)') },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Határozd meg a 6x négyzet mínusz 2 határozatlan integrálját! b) Számítsd ki a 4x a köbön mínusz 2x integrálját 1-től 2-ig! c) Mekkora az x négyzet parabola és a 2x egyenes által közrezárt terület? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  ${HI('(6x² − 2)')} = ?\nb)  ${INT(1, 2, '(4x³ − 2x)')} = ?\nc)  Mekkora az y = x² parabola és az y = 2x egyenes által közrezárt terület?` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Most te jössz! – az a) és a b) megoldása', steps: [
      { say: 'Az a) részben a 6x négyzetből 6-szor x köb per 3, vagyis 2x a köbön lesz, a mínusz 2-ből mínusz 2x. És a plusz C!',
        show: [lev(`a)   ${HI('(6x² − 2)')}`, `6 · ${tort('x³', 3)} − 2x + C`, 'tagonként'), lev('', '<b>2x³ − 2x + C</b>', 'egyszerűsítés')] },
      { say: 'A b) részben a primitív függvény x a negyediken mínusz x négyzet. 2-nél 16 mínusz 4, 1-nél 1 mínusz 1. Az eredmény 12.',
        show: [lev(`b)   ${INT(1, 2, '(4x³ − 2x)')}`, SZOGL('x⁴ − x²', 1, 2), 'primitív függvény', { uj: true, tone: 'purple' }), lev('', '(16 − 4) − (1 − 1)', 'F(2) − F(1)', { tone: 'purple' }), lev('', '<b>12</b>', null, { tone: 'purple' })] },
    ] },
    // 21
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a c) megoldása', steps: [
      { say: 'A c) részben először a metszéspontok: x négyzet egyenlő 2x. Kivonunk 2x-et, és kiemelünk x-et: x-szer x mínusz 2 egyenlő 0.',
        show: [lev('x²', '2x', '− 2x'), lev('x² − 2x', '0', 'x kiemelése'), lev('x(x − 2)', '0')] },
      { say: 'A metszéspontok 0 és 2, közöttük az egyenes van felül, hiszen 1-nél a 2 nagyobb, mint az 1.', show: lev('x', '0  vagy  2', 'x = 1:  2 &gt; 1, az egyenes van felül') },
      { say: 'A 2x mínusz x négyzet integrálja 0-tól 2-ig: 4 mínusz 8 harmad, az négyharmad.',
        show: [lev('T', INT(0, 2, '(2x − x²)'), 'felső − alsó', { uj: true, tone: 'purple' }), lev('', SZOGL(`x² − ${tort('x³', 3)}`, 0, 2), 'primitív függvény', { tone: 'purple' }), lev('', `4 − ${tort(8, 3)} = <b>${tort(4, 3)}</b>`, 'F(2) − F(0)', { tone: 'purple' })] },
    ] },
    // 22
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A primitív függvény deriváltja az eredeti függvény. A határozatlan integrálnál ott a plusz C, és mindig deriválj vissza ellenőrzésként.', show: sor('blue', '1', `F′ = f;   ${HI('f(x)')} = F(x) + C;   ellenőrzés: deriválj vissza!`) },
      { say: 'Adott ponton átmenő primitív függvénynél a pont koordinátáiból jön a C.', show: sor('purple', '2', 'adott pont: F(x₀) = y₀   ⟶   C') },
      { say: 'A határozott integrál a Newton–Leibniz-tétellel: F b mínusz F a, felső mínusz alsó.', show: sor('green', '3', `${INT('a', 'b', 'f(x)')} = F(b) − F(a)`) },
      { say: 'Területnél előbb a zérushelyek vagy a metszéspontok, utána felső mínusz alsó. A terület sosem negatív.', show: sor('amber', '4', 'zérushely, metszéspont ⟶ felső − alsó ⟶ T ≥ 0') },
      { say: 'A feladatmegoldó videóban hét emelt szintű érettségi feladaton gyakoroljuk mindezt. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az érettségi feladatok! 🎯') },
    ] },
  ],
};
