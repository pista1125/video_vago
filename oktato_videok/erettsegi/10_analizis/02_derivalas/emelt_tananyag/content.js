// Érettségi · Emelt szint · 10. Analízis · 10.2 A derivált és a deriválási szabályok (CSAK EMELT) · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/10-analizis/02-derivalas (theory.tsx, examples.tsx); weboldal-kulcs: e-derivalas.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok (2026. okt. 9. c), 2021. máj. 7. b), 2023. máj. 9. b),
// 2026. máj. 7. c)) a párjában vannak: ../emelt_feladatmegoldas. A függvényvizsgálat (monotonitás, szélsőérték) a 10.3 videóban.
// Visszautalás: határérték – 10.1; a 2023. okt. 4. b) (g, g′, g″ a 6.2 E FM-ben).
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Grafikonok: ../../../08_fuggvenyek/grafikon.js, ../abrak102.js.
const { lev, sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const G = require('../../../08_fuggvenyek/grafikon');
const D = require('../abrak102');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const K = (x, k) => `${x}<sup>${k}</sup>`;
const LIM = (a) => `lim<sub>${a}</sub>`;
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const O4 = '1fr 1.3fr 1fr 1.3fr';

// ---- szelőkből érintő az y = x² parabolán, P(1; 1) ----
const OS = { from: -1, to: 3.5, lo: -2, hi: 10, sz: 600, lepesY: 2 };
const SZELO = G.koord({ ...OS,
  gorbek: [{ k: 'f', f: (x) => x * x, szin: 'lila', nev: 'y = x²', nevX: 2.6, latszik: true }],
  pontok: [{ k: 'P', x: 1, y: 1, szin: 'kek', cimke: 'P(1; 1)', fent: false, latszik: true },
    { k: 'Q3', x: 3, y: 9, szin: 'zold', cimke: 'Q(3; 9)', bal: true }, { k: 'Q2', x: 2, y: 4, szin: 'zold', cimke: 'Q(2; 4)', bal: true },
    { k: 'Q1', x: 1.5, y: 2.25, szin: 'zold', cimke: 'Q(1,5; 2,25)', bal: true }],
  vonalak: [D.egyenes(OS, 's3', 1, 1, 4, 'zold'), D.egyenes(OS, 's2', 1, 1, 3, 'zold'), D.egyenes(OS, 's1', 1, 1, 2.5, 'zold'),
    D.egyenes(OS, 'e', 1, 1, 2, 'piros', false)] });

// ---- a fejtörő, s(t) = 5t² ----
const OK = { from: 0, to: 3.6, lo: 0, hi: 60, sz: 600, lepesY: 10, xnev: 't', ynev: 's' };
const KO = G.koord({ ...OK,
  gorbek: [{ k: 's', f: (t) => 5 * t * t, from: 0, szin: 'lila', nev: 's = 5t²', nevX: 2.75, latszik: true }],
  pontok: [{ k: 'P', x: 2, y: 20, szin: 'kek', cimke: '(2; 20)', fent: false }, { k: 'Q', x: 3, y: 45, szin: 'zold', cimke: '(3; 45)', bal: true }],
  vonalak: [D.egyenes(OK, 'sz', 2, 20, 25, 'zold'), D.egyenes(OK, 'e', 2, 20, 20, 'piros', false)] });

// ---- |x| töréspontja ----
const OA = { from: -3, to: 3, lo: -1, hi: 3, sz: 560 };
const ABS = G.koord({ ...OA,
  gorbek: [{ k: 'f', f: (x) => Math.abs(x), szin: 'lila', nev: 'y = |x|', nevX: 1.7, latszik: true }],
  pontok: [{ k: 'O', x: 0, y: 0, szin: 'piros', cimke: 'töréspont', fent: false }],
  vonalak: [D.egyenes(OA, 'b', 0, 0, -1, 'kek'), D.egyenes(OA, 'j', 0, 0, 1, 'zold')] });

// ---- érintő és normális, f(x) = x³ − 4x + 1, x₀ = 2 ----
const OE = { from: -3, to: 3.5, lo: -6, hi: 10, sz: 600, lepesY: 2 };
const ERINTO = G.koord({ ...OE,
  gorbek: [{ k: 'f', f: (x) => x ** 3 - 4 * x + 1, szin: 'lila', nev: 'f', nevX: -2.6, latszik: true }],
  pontok: [{ k: 'P', x: 2, y: 1, szin: 'kek', cimke: 'P(2; 1)', fent: false }],
  vonalak: [D.egyenes(OE, 'e', 2, 1, 8, 'piros', false), D.egyenes(OE, 'n', 2, 1, -1 / 8, 'zold')] });

// ---- adott meredekségű érintők, f(x) = x³ − 3x, m = 9 ----
const OM = { from: -3, to: 3, lo: -6, hi: 6, sz: 600, lepesY: 2 };
const MERED = G.koord({ ...OM,
  gorbek: [{ k: 'f', f: (x) => x ** 3 - 3 * x, szin: 'lila', nev: 'f', nevX: 2.3, latszik: true }],
  pontok: [{ k: 'P1', x: 2, y: 2, szin: 'kek', cimke: '(2; 2)' }, { k: 'P2', x: -2, y: -2, szin: 'kek', cimke: '(−2; −2)', fent: false }],
  vonalak: [D.egyenes(OM, 'a', 0, 0, 9, 'sarga'), D.egyenes(OM, 'e1', 2, 2, 9, 'piros', false), D.egyenes(OM, 'e2', -2, -2, 9, 'piros', false)] });

// ---- külső pontból húzott érintők, y = x², A(1; −3) ----
const OX = { from: -3, to: 4, lo: -4, hi: 11, sz: 600, lepesY: 2 };
const KULSO = G.koord({ ...OX,
  gorbek: [{ k: 'f', f: (x) => x * x, szin: 'lila', nev: 'y = x²', nevX: -2.9, latszik: true }],
  pontok: [{ k: 'A', x: 1, y: -3, szin: 'piros', cimke: 'A(1; −3)', fent: false, latszik: true },
    { k: 'E1', x: 3, y: 9, szin: 'kek', cimke: '(3; 9)', bal: true }, { k: 'E2', x: -1, y: 1, szin: 'kek', cimke: '(−1; 1)', bal: true }],
  vonalak: [D.egyenes(OX, 'e1', 3, 9, 6, 'zold', false), D.egyenes(OX, 'e2', -1, 1, -2, 'zold', false)] });

module.exports = {
  id: 'erettsegi_10_2_emelt_derivalas',
  course: 'Érettségi · Emelt szint · 10. Analízis',
  lesson: 'A derivált és a deriválási szabályok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma a deriválásról lesz szó: mit jelent a derivált, és hogyan számolod ki gyorsan.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy leejtett kő t másodperc alatt 5t négyzet métert esik. Milyen gyors pontosan a 2. másodperc végén? Nem átlagosan, hanem abban a pillanatban!',
      show: [{ t: 'iras', text: 's(t) = 5t²', at: 0.2 }, { t: 'iras', text: 'v(2) = ?', at: 0.55 }, { t: 'jel', text: '?', at: 0.85 }] },
    { say: 'A választ a videó közben megkapod, egy grafikonon.',
      show: [{ t: 'emoji', e: '🪨', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'A témák: a derivált fogalma, a deriválási szabályok, és az érintő egyenlete.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A derivált fogalma', szo: 'fogalma' }, { html: 'Deriválási szabályok', szo: 'szabályok' },
        { html: 'Az érintő egyenlete', szo: 'érintő' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 10.2', title: 'A derivált és a deriválási szabályok', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'A deriválás csak az emelt szintű érettségin szerepel, de ott szinte minden feladatsorban. Néha önálló feladatrész, de legtöbbször egy nagyobb feladat eszköze.',
        show: kiemelt('purple', 'Csak emelt szint', 'Szinte minden emelt feladatsorban: önállóan 4–8 pontért, vagy a függvényvizsgálat eszközeként.') },
      { say: 'Kérhetik egy függvény deriváltját, néha egy paraméteres függvényét.', show: sor('blue', '1', 'deriválás: szorzat, hányados, összetett függvény, paraméterrel') },
      { say: 'Nagyon gyakori az érintő egyenlete: adott pontban, adott meredekséggel, vagy egy modellben, például egy pálya érintője.', show: sor('purple', '2', 'érintő egyenlete: adott pontban, adott meredekséggel, modellben') },
      { say: 'És a fizikai jelentés: a pillanatnyi sebesség az út deriváltja.', show: sor('green', '3', 'pillanatnyi sebesség és gyorsulás: v = s′,  a = v′ = s″') },
      { say: 'A szóbelin pedig önálló tétel lehet a derivált fogalma, a jelentése és a deriválási szabályok.', show: jegyzet('Szóbeli: a differenciálhányados fogalma, geometriai és fizikai jelentése, deriválási szabályok.') },
    ] },
    // 3
    { kicker: 'A derivált fogalma', title: 'Szelőből érintő', steps: [
      { say: 'Nézzük az y egyenlő x négyzet parabolát és rajta a P 1; 1 pontot! Milyen meredek a görbe pontosan itt? Egy görbének nincs egyetlen meredeksége, ezért segítséget hívunk: egy szelőt.',
        show: [GR('g', SZELO, 'az y = x² parabola, rajta a P(1; 1) pont'), sor('blue', '❓', 'Milyen meredek a parabola a P pontban?')] },
      { say: 'Vegyünk fel egy második pontot, a Q 3; 9-et. A PQ szelő meredeksége a függvényértékek változása per a helyek változása: 8 per 2, vagyis 4. Ez a differenciahányados.',
        show: [cs('g', { mutat: ['Q3', 's3'] }), sor('green', '1', `Q(3; 9):   m = ${tort('9 − 1', '3 − 1')} = 4`)] },
      { say: 'Most vigyük közelebb a Q pontot! A Q 2; 4 pontnál a meredekség 3 per 1, vagyis 3.',
        show: [cs('g', { rejt: ['Q3', 's3'], mutat: ['Q2', 's2'] }), sor('green', '2', `Q(2; 4):   m = ${tort('4 − 1', '2 − 1')} = 3`)] },
      { say: 'Még közelebb: a Q 1,5; 2,25 pontnál 1,25 per 0,5, vagyis 2,5.',
        show: [cs('g', { rejt: ['Q2', 's2'], mutat: ['Q1', 's1'] }), sor('green', '3', `Q(1,5; 2,25):   m = ${tort('1,25', '0,5')} = 2,5`)] },
      { say: 'Ha Q rágördül a P-re, a szelő átfordul az érintőbe. A meredekségek a 2-höz közelednek: az érintő meredeksége 2. Ez a derivált: f vessző 1 egyenlő 2.',
        show: [cs('g', { rejt: ['Q1', 's1'], mutat: ['e'] }), valasz(`Q → P:   m → 2   ⟶   az érintő meredeksége   f′(1) = <b>2</b>`)] },
    ] },
    // 4
    { kicker: 'A derivált fogalma', title: 'A definíció: a differenciahányados határértéke', steps: [
      { say: 'Általában: az x nulla és az x nulla plusz h közötti differenciahányados a szelő meredeksége, vagyis az átlagos változási sebesség.',
        show: sor('blue', '1', `differenciahányados:   ${tort('f(x₀ + h) − f(x₀)', 'h')}   = a szelő meredeksége`) },
      { say: 'A derivált ennek a határértéke, ha h a nullához tart. Ha ez a határérték létezik és véges, a függvény deriválható az x nulla pontban.',
        show: kiemelt('purple', 'A derivált (differenciálhányados)', `f′(x₀) = ${LIM('h → 0')} ${tort('f(x₀ + h) − f(x₀)', 'h')}`) },
      { say: 'Számoljuk ki az x négyzetre! A számláló x nulla plusz h a négyzeten, mínusz x nulla négyzet. Kibontva 2 x nulla h plusz h négyzet.',
        show: [lev(tort('f(x₀ + h) − f(x₀)', 'h'), tort(`${N('(x₀ + h)')} − ${N('x₀')}`, 'h'), `f(x) = ${N('x')}`), lev('', tort(`2x₀h + ${N('h')}`, 'h'), 'zárójelbontás, összevonás')] },
      { say: 'Itt a trükk: h-t nem írhatjuk be nullának, mert nulla per nulla lenne. Előbb egyszerűsítünk h-val: marad 2 x nulla plusz h. Most már tarthat h a nullához: 2 x nulla.',
        show: [lev('', '2x₀ + h', 'egyszerűsítés h-val (h ≠ 0)'), lev('', '2x₀', 'h → 0', { jel: '→' })] },
      { say: 'Tehát az x négyzet deriváltja 2x. Az 1-ben ez 2, pont amit a szelőkkel láttunk.',
        show: [valasz(`(${N('x')})′ = <b>2x</b>`), ELL('f′(1) = 2 · 1 = 2, mint a szelőknél ✓')] },
    ] },
    // 5
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: a pillanatnyi sebesség', steps: [
      { say: 'És itt a videó eleji kérdés! A kő 5t négyzet métert esik. Az átlagsebesség a 2. és a 3. másodperc között: 45 mínusz 20, per 1, vagyis 25 méter per szekundum. Ez a zöld szelő meredeksége.',
        show: [GR('k', KO, 'az s = 5t² út–idő grafikon, a 2. másodpercnél szelő és érintő'), cs('k', { mutat: ['P', 'Q', 'sz'] }), sor('green', '1', `[2; 3]:   v<sub>átl</sub> = ${tort('45 − 20', '1')} = 25 m/s`)] },
      { say: 'Szűkítsük az időt! 0,1 másodperc alatt az átlag 20,5, 0,01 alatt 20,05, 0,001 alatt 20,005. Egyre közelebb a 20-hoz.',
        show: sor('purple', '2', 'Δt = 0,1:  20,5     Δt = 0,01:  20,05     Δt = 0,001:  20,005 m/s') },
      { say: 'Pontosan: a differenciahányados számlálója 5-ször 2 plusz h a négyzeten, mínusz 20. Kibontva 20h plusz 5h négyzet. Egyszerűsítünk h-val: 20 plusz 5h, a határértéke 20. A kő a 2. másodperc végén pontosan 20 méter per szekundummal esik. Ez a piros érintő meredeksége.',
        show: [cs('k', { mutat: ['e'] }), lev(tort(`5${N('(2 + h)')} − 20`, 'h'), tort(`20h + 5${N('h')}`, 'h'), 'zárójelbontás'), lev('', '20 + 5h', 'egyszerűsítés h-val'), lev('', '20', 'h → 0', { jel: '→' }), valasz('v(2) = s′(2) = <b>20 m/s</b>')] },
      { say: 'Általában is: a pillanatnyi sebesség az út deriváltja. Itt v t egyenlő 10t. A gyorsulás a sebesség deriváltja, vagyis az út második deriváltja: 10 méter per szekundum a négyzeten. Ez a nehézségi gyorsulás kerekítve!',
        show: kiemelt('purple', 'Fizikai jelentés', 'v(t) = s′(t) = 10t,      a(t) = v′(t) = s″(t) = 10 m/s²   (≈ g)') },
      { say: 'Ellenőrzés: v 2 egyenlő 10-szer 2, az 20. Stimmel.', show: ELL('v(2) = 10 · 2 = 20 m/s ✓') },
    ] },
    // 6
    { kicker: 'A derivált fogalma', title: 'Mit jelent a derivált előjele? Hol nem deriválható?', steps: [
      { say: 'A derivált az érintő meredeksége, vagyis az irányszög tangense. Ha pozitív, a görbe ott emelkedik. Ha negatív, süllyed. Ha nulla, az érintő vízszintes.',
        show: [GR('a', ABS, 'az |x| grafikonja, az origóban töréspont', 560), sor('blue', '1', 'f′(x₀) = tg α:   &gt; 0: emelkedik,   &lt; 0: süllyed,   = 0: vízszintes')] },
      { say: 'Van, ahol nincs derivált. Az abszolútérték-függvény az origóban folytonos, de törése van. Balról a meredekség mínusz 1, jobbról plusz 1. A kettő nem egyezik, ezért ott nem deriválható.',
        show: [cs('a', { mutat: ['O', 'b', 'j'] }), sor('red', '2', '|x| a 0-ban:   balról −1,   jobbról +1   ⟶   nem deriválható')] },
      { say: 'A tétel: ha egy függvény deriválható egy pontban, akkor ott folytonos is. Fordítva nem igaz, erre éppen az abszolútérték-függvény a példa.',
        show: kiemelt('purple', 'Tétel', 'deriválható x₀-ban  ⟹  folytonos x₀-ban      (fordítva NEM igaz: |x| a 0-ban)') },
      { say: 'Ezért ahol szakadás van, ott biztosan nincs derivált. És nincs akkor sem, ha az érintő függőleges, mint a köbgyök x-nél az origóban.',
        show: jegyzet('Nem deriválható: töréspont, szakadás, függőleges érintő (pl. ∛x a 0-ban).') },
    ] },
    // 7
    { kicker: 'Szabályok', title: 'Az alapfüggvények deriváltjai', steps: [
      { say: 'Minden derivált kiszámolható a definícióval, de ez lassú. Ezért megtanuljuk az alapfüggvények deriváltját. Az állandó deriváltja 0, az exponenciális e az x-ediké önmaga.',
        show: [fej(['f(x)', 'f′(x)', 'f(x)', 'f′(x)'], O4), tabla(['c', '0', K('e', 'x'), K('e', 'x')], O4)] },
      { say: 'A hatványfüggvénynél a kitevő lejön szorzónak, és eggyel csökken. Az a alapú exponenciálisnál önmaga szorozva ln a-val.',
        show: tabla([K('x', 'n'), `n · ${K('x', 'n − 1')}`, K('a', 'x'), `${K('a', 'x')} · ln a`], O4) },
      { say: 'A gyök x deriváltja 1 per 2 gyök x. Az ln x-é 1 per x.',
        show: tabla(['√x', tort(1, '2√x'), 'ln x', tort(1, 'x')], O4) },
      { say: 'A szinusz deriváltja koszinusz, a koszinuszé mínusz szinusz.',
        show: tabla(['sin x', 'cos x', 'cos x', '−sin x'], O4) },
      { say: 'Két fontos megjegyzés. A gyököt és az 1 per x-et írd hatványalakba, és használd a hatványszabályt! A szögfüggvényeket pedig csak radiánban deriváld!',
        show: jegyzet(`√x = ${K('x', '1/2')},   ${tort(1, K('x', 'k'))} = ${K('x', '−k')}   ·   (${tort(1, 'x')})′ = −${tort(1, N('x'))}   ·   szögfüggvény: csak radiánban!`) },
    ] },
    // 8
    { kicker: 'Szabályok', title: 'Összeg és konstansszoros', steps: [
      { say: 'Összeget tagonként deriválunk, a konstans szorzó pedig megmarad.',
        show: kiemelt('purple', 'Összeg és konstansszoros', '(f ± g)′ = f′ ± g′        (c · f)′ = c · f′') },
      { say: 'Deriváljuk a 4x a köbön mínusz 6 gyök x plusz 5 per x négyzet mínusz 7 függvényt! Először mindent hatványalakba írunk.',
        show: [lev('f(x)', `4${K('x', 3)} − 6√x + ${tort(5, N('x'))} − 7`), lev('', `4${K('x', 3)} − 6${K('x', '1/2')} + 5${K('x', '−2')} − 7`, 'hatványalak')] },
      { say: 'Most tagonként: 4-szer 3x négyzet, az 12x négyzet. Mínusz 6-szor egy ketted x a mínusz egy kettediken, az mínusz 3x a mínusz egy kettediken. 5-ször mínusz 2 x a mínusz harmadikon, az mínusz 10x a mínusz harmadikon. A 7 deriváltja 0.',
        show: lev('f′(x)', `12${N('x')} − 3${K('x', '−1/2')} − 10${K('x', '−3')}`, 'deriválás tagonként', { uj: true }) },
      { say: 'Visszaírva törtbe és gyökbe: 12x négyzet mínusz 3 per gyök x, mínusz 10 per x a köbön.',
        show: lev('', `<b>12${N('x')} − ${tort(3, '√x')} − ${tort(10, K('x', 3))}</b>`, 'visszaírva törtbe, gyökbe') },
      { say: 'A tipikus hiba: a negatív kitevőnél rossz irányba lépsz. A mínusz 2-ből mínusz 3 lesz, nem mínusz 1!',
        show: jegyzet(`(${K('x', '−2')})′ = −2${K('x', '−3')},   nem −2${K('x', '−1')}!`) },
    ] },
    // 9
    { kicker: 'Szabályok', title: 'A szorzatszabály', steps: [
      { say: 'Szorzat deriváltja: az első deriváltja szorozva a másodikkal, plusz az első szorozva a második deriváltjával.',
        show: kiemelt('purple', 'Szorzatszabály', '(f · g)′ = f′ · g + f · g′') },
      { say: 'Példa: x négyzet szorozva e az x-ediken. Az f az x négyzet, a deriváltja 2x. A g az e az x-ediken, a deriváltja önmaga.',
        show: sor('blue', '1', `f = ${N('x')},  f′ = 2x;      g = ${K('e', 'x')},  g′ = ${K('e', 'x')}`) },
      { say: 'Beírjuk: 2x-szer e az x-ediken, plusz x négyzet-szer e az x-ediken. Kiemelve: e az x-ediken szorozva x négyzet plusz 2x-szel.',
        show: [lev(`(${N('x')} · ${K('e', 'x')})′`, `2x · ${K('e', 'x')} + ${N('x')} · ${K('e', 'x')}`, 'f′ · g + f · g′'), lev('', `<b>${K('e', 'x')}(${N('x')} + 2x)</b>`, `${K('e', 'x')} kiemelése`)] },
      { say: 'Ellenőrzés egy ismert esettel: x-szer x az x négyzet. A szabállyal 1-szer x plusz x-szer 1, az 2x. Pont az x négyzet deriváltja!',
        show: ELL('(x · x)′ = 1 · x + x · 1 = 2x = (x²)′ ✓') },
      { say: 'A leggyakoribb hiba: a két deriváltat egyszerűen összeszorozzák. Ez rossz! És ha a szorzat egyszerűen kibontható, például x szorozva x plusz 1-gyel, akkor inkább bontsd ki, és tagonként deriválj.',
        show: jegyzet('(f · g)′ ≠ f′ · g′ !      Ha könnyen kibontható, bontsd ki!') },
    ] },
    // 10
    { kicker: 'Szabályok', title: 'A hányadosszabály', steps: [
      { say: 'Hányados deriváltja: a számláló deriváltja szorozva a nevezővel, mínusz a számláló szorozva a nevező deriváltjával, és mindez per a nevező négyzete.',
        show: kiemelt('purple', 'Hányadosszabály', `(${tort('f', 'g')})′ = ${tort('f′ · g − f · g′', N('g'))}      (g ≠ 0)`) },
      { say: 'Példa: 2x mínusz 1 per x négyzet plusz 1. A számláló deriváltja 2, a nevezőé 2x.',
        show: sor('blue', '1', `f = 2x − 1,  f′ = 2;      g = ${N('x')} + 1,  g′ = 2x`) },
      { say: 'Beírjuk: 2-szer x négyzet plusz 1, mínusz 2x mínusz 1 szorozva 2x-szel, per x négyzet plusz 1 a négyzeten.',
        show: lev('f′(x)', tort(`2(${N('x')} + 1) − (2x − 1) · 2x`, N(`(${N('x')} + 1)`)), 'hányadosszabály') },
      { say: 'A számlálóban felbontjuk a zárójeleket: 2x négyzet plusz 2, mínusz 4x négyzet plusz 2x. Összevonva mínusz 2x négyzet plusz 2x plusz 2. A nevezőt nem bontjuk ki!',
        show: [lev('', tort(`2${N('x')} + 2 − 4${N('x')} + 2x`, N(`(${N('x')} + 1)`)), 'zárójelbontás'), lev('', `<b>${tort(`−2${N('x')} + 2x + 2`, N(`(${N('x')} + 1)`))}</b>`, 'összevonás')] },
      { say: 'Ellenőrzés a nullában: a számláló 2, a nevező 1, tehát a derivált 2. Számológéppel a 0,001-es differenciahányados is körülbelül 2.',
        show: ELL(`f′(0) = ${tort(2, 1)} = 2;    ${tort('f(0,001) − f(0)', '0,001')} ≈ 2,00 ✓`) },
      { say: 'Vigyázz a sorrendre: a számlálóban a számláló deriváltja áll elöl, és mínusz van köztük, nem plusz!', show: jegyzet('f′g − fg′: a sorrend és a mínuszjel számít!') },
    ] },
    // 11
    { kicker: 'Szabályok', title: 'Összetett függvény: a láncszabály', steps: [
      { say: 'Összetett függvénynél a külső függvény deriváltját a belső függvénynél vesszük, és megszorozzuk a belső deriváltjával. Ez a hagyma-elv: kívülről befelé, rétegenként.',
        show: kiemelt('purple', 'Láncszabály', '( f(g(x)) )′ = f′(g(x)) · g′(x)      külső derivált · belső derivált') },
      { say: 'Első példa: 3x mínusz 1 az ötödiken. A külső az ötödik hatvány, a deriváltja 5-ször a negyediken. A belső 3x mínusz 1, a deriváltja 3. Összesen 15-ször 3x mínusz 1 a negyediken.',
        show: [lev(`(${K('(3x − 1)', 5)})′`, `5${K('(3x − 1)', 4)} · 3`, 'külső · belső'), lev('', `15${K('(3x − 1)', 4)}`, 'összevonás')] },
      { say: 'Második: e az x négyzeten. A külső e a valamiediken, a deriváltja önmaga. A belső x négyzet, a deriváltja 2x.',
        show: lev(`(${K('e', 'x²')})′`, `${K('e', 'x²')} · 2x`, 'külső · belső', { uj: true, tone: 'purple' }) },
      { say: 'Harmadik: gyök alatt x négyzet plusz 9. A külső a gyök: 1 per 2 gyök. A belső deriváltja 2x. A 2-es egyszerűsödik: x per gyök x négyzet plusz 9.',
        show: [lev(`(√(${N('x')} + 9))′`, `${tort(1, `2√(${N('x')} + 9)`)} · 2x`, 'külső · belső', { uj: true, tone: 'green' }), lev('', tort('x', `√(${N('x')} + 9)`), 'egyszerűsítés 2-vel', { tone: 'green' })] },
      { say: 'Negyedik: szinusz 2x. A külső deriváltja koszinusz, a belsőé 2. Tehát 2 koszinusz 2x.',
        show: [lev('(sin 2x)′', 'cos 2x · 2', 'külső · belső', { uj: true, tone: 'amber' }), lev('', '2 cos 2x', 'átrendezés', { tone: 'amber' })] },
      { say: 'Ellenőrzés: a harmadikban x egyenlő 4-nél 4 per 5, az 0,8. A számológépes differenciahányados is 0,8.', show: ELL(`x = 4:   ${tort(4, '√25')} = 0,8;   a differenciahányados is ≈ 0,8 ✓`) },
    ] },
    // 12
    { kicker: 'Az érintő', title: 'Az érintő egyenlete adott pontban', steps: [
      { say: 'Az érintő egy egyenes, ami átmegy a P x nulla; f x nulla ponton, és a meredeksége f vessző x nulla. Az egyenlete: y mínusz f x nulla egyenlő f vessző x nulla, szorozva x mínusz x nullával.',
        show: [GR('e', ERINTO, 'az x³ − 4x + 1 grafikonja, a 2-nél az érintő és a normális'), kiemelt('purple', 'Az érintő egyenlete', 'y − f(x₀) = f′(x₀) · (x − x₀)')] },
      { say: 'Példa: f x egyenlő x a köbön mínusz 4x plusz 1, x nulla egyenlő 2. Az érintési pont: f 2 egyenlő 8 mínusz 8 plusz 1, az 1. A P pont 2; 1.',
        show: [cs('e', { mutat: ['P'] }), lev('f(2)', '8 − 8 + 1 = 1', 'P(2; 1)')] },
      { say: 'A meredekség: f vessző x egyenlő 3x négyzet mínusz 4, f vessző 2 egyenlő 12 mínusz 4, az 8.',
        show: [lev('f′(x)', `3${N('x')} − 4`, 'deriválás', { uj: true }), lev('m = f′(2)', '12 − 4 = 8', 'x = 2')] },
      { say: 'Az érintő: y mínusz 1 egyenlő 8-szor x mínusz 2. Felbontjuk a zárójelet: 8x mínusz 16. Hozzáadunk 1-et: y egyenlő 8x mínusz 15.',
        show: [cs('e', { mutat: ['e'] }), lev('y − 1', '8(x − 2)', 'zárójelbontás', { uj: true }), lev('y − 1', '8x − 16', '+ 1'), lev('y', '<b>8x − 15</b>')] },
      { say: 'Ellenőrzés: x egyenlő 2-nél 16 mínusz 15, az 1. Átmegy a P ponton.', show: ELL('8 · 2 − 15 = 1 ✓') },
      { say: 'Az érintőre a P pontban merőleges egyenes a normális. A meredeksége a mínusz reciprok, mínusz egy nyolcad. Ugyanúgy írjuk fel: y mínusz 1 egyenlő mínusz egy nyolcadszor x mínusz 2. Rendezve y egyenlő mínusz egy nyolcad x plusz öt negyed.',
        show: [cs('e', { mutat: ['n'] }), lev('normális:   y − 1', `−${tort(1, 8)}(x − 2)`, '+ 1', { tone: 'green' }), lev('y', `−${tort(1, 8)}x + ${tort(5, 4)}`, null, { tone: 'green' })] },
    ] },
    // 13
    { kicker: 'Az érintő', title: 'Adott meredekségű érintő', steps: [
      { say: 'Fordított feladat: az x a köbön mínusz 3x grafikonjának mely érintői párhuzamosak az y egyenlő 9x egyenessel? Párhuzamos egyeneseknek ugyanaz a meredeksége, tehát ott keresünk, ahol a derivált 9.',
        show: [GR('m', MERED, 'az x³ − 3x grafikonja és a két 9 meredekségű érintő'), cs('m', { mutat: ['a'] }), sor('blue', '1', 'párhuzamos  ⟶  ugyanaz a meredekség:   f′(x₀) = 9')] },
      { say: 'f vessző x egyenlő 3x négyzet mínusz 3. Ez egyenlő 9-cel. Hozzáadunk 3-at: 3x négyzet egyenlő 12.',
        show: [lev(`3${N('x₀')} − 3`, '9', '+ 3'), lev(`3${N('x₀')}`, '12', ': 3')] },
      { say: 'Osztunk 3-mal: x négyzet egyenlő 4. Gyököt vonunk: x egyenlő 2 vagy mínusz 2. Két érintési pont van!',
        show: [lev(N('x₀'), '4', '√'), lev('x₀', '2  vagy  −2')] },
      { say: 'A pontok: f 2 egyenlő 8 mínusz 6, az 2. f mínusz 2 egyenlő mínusz 8 plusz 6, az mínusz 2.',
        show: [cs('m', { mutat: ['P1', 'P2'] }), lev('f(2)', '8 − 6 = 2', 'P(2; 2)', { uj: true }), lev('f(−2)', '−8 + 6 = −2', 'Q(−2; −2)')] },
    ] },
    // 14
    { kicker: 'Az érintő', title: 'Adott meredekségű érintő: a két egyenlet', steps: [
      { say: 'Megvan a két érintési pont, és mindkettőben 9 a meredekség. Írjuk fel az érintőket!',
        show: [GR('m2', MERED, 'az x³ − 3x grafikonja és a két 9 meredekségű érintő'), cs('m2', { mutat: ['a', 'P1', 'P2'] }), sor('blue', '1', '(2; 2)  és  (−2; −2),     m = 9')] },
      { say: 'Az első érintő: y mínusz 2 egyenlő 9-szer x mínusz 2. Felbontjuk a zárójelet, és hozzáadunk 2-t: y egyenlő 9x mínusz 16.',
        show: [cs('m2', { mutat: ['e1'] }), lev('y − 2', '9(x − 2)', 'zárójelbontás, + 2'), lev('y', '<b>9x − 16</b>')] },
      { say: 'A második: y plusz 2 egyenlő 9-szer x plusz 2. Felbontjuk a zárójelet, és kivonunk 2-t: y egyenlő 9x plusz 16.',
        show: [cs('m2', { mutat: ['e2'] }), lev('y + 2', '9(x + 2)', 'zárójelbontás, − 2', { uj: true }), lev('y', '<b>9x + 16</b>')] },
      { say: 'Ellenőrzés: 9-szer 2 mínusz 16, az 2. Mínusz 18 plusz 16, az mínusz 2. Mindkettő átmegy a saját pontján.', show: ELL('9 · 2 − 16 = 2 ✓      9 · (−2) + 16 = −2 ✓') },
      { say: 'A tipikus hiba, hogy csak az egyik gyököt veszik észre. A másodfokú egyenletnek két megoldása van, és mindkettőhöz tartozik érintő!', show: jegyzet('f′(x₀) = m: oldd meg, és MINDEN gyökhöz írj érintőt!') },
    ] },
    // 15
    { kicker: 'Az érintő', title: 'Érintő külső pontból', steps: [
      { say: 'Most egy külső pontból húzunk érintőt. Az A 1; mínusz 3 pont nincs rajta az y egyenlő x négyzet parabolán. Melyik érintők mennek át rajta? Az érintési pontot nem ismerjük, legyen az a; a négyzet.',
        show: [GR('x', KULSO, 'az y = x² parabola, az A(1; −3) pont és a két érintő'), sor('blue', '1', `érintési pont: (a; ${N('a')}),   m = 2a`)] },
      { say: 'Az érintő egyenlete: y mínusz a négyzet egyenlő 2a-szor x mínusz a. Felbontjuk a zárójelet: 2ax mínusz 2a négyzet. Hozzáadunk a négyzetet: y egyenlő 2ax mínusz a négyzet.',
        show: [lev(`y − ${N('a')}`, '2a(x − a)', 'zárójelbontás'), lev(`y − ${N('a')}`, `2ax − 2${N('a')}`, `+ ${N('a')}`), lev('y', `2ax − ${N('a')}`)] },
    ] },
    // 16
    { kicker: 'Az érintő', title: 'Érintő külső pontból: az érintési pontok', steps: [
      { say: 'Megvan az érintő egyenlete, benne az ismeretlen a-val. Most használjuk ki, hogy átmegy az A 1; mínusz 3 ponton!',
        show: [GR('x2', KULSO, 'az y = x² parabola, az A(1; −3) pont és a két érintő'), sor('blue', '1', `érintő:  y = 2ax − ${N('a')},     rajta van:  A(1; −3)`)] },
      { say: 'Az A pont rajta van, ezért beírjuk: mínusz 3 egyenlő 2a mínusz a négyzet. Nullára rendezünk: a négyzet mínusz 2a mínusz 3 egyenlő 0.',
        show: [lev('−3', `2a − ${N('a')}`, `+ ${N('a')} − 2a`), lev(`${N('a')} − 2a − 3`, '0', 'megoldóképlet')] },
      { say: 'A megoldóképlettel: 2 plusz-mínusz gyök alatt 4 plusz 12, per 2. A gyök 16 az 4. Az egyik megoldás 6 per 2, vagyis 3, a másik mínusz 2 per 2, vagyis mínusz 1.',
        show: [lev('a', tort('2 ± √(4 + 12)', 2)), lev('a<sub>1</sub>', `${tort('2 + 4', 2)} = 3`), lev('a<sub>2</sub>', `${tort('2 − 4', 2)} = −1`)] },
      { say: 'Két érintő van. A 3-at beírva y egyenlő 6x mínusz 9, a mínusz 1-et beírva y egyenlő mínusz 2x mínusz 1.',
        show: [cs('x2', { mutat: ['E1', 'E2', 'e1', 'e2'] }), valasz('(3; 9):  <b>y = 6x − 9</b>       (−1; 1):  <b>y = −2x − 1</b>')] },
      { say: 'Ellenőrzés az A pontban: 6 mínusz 9, az mínusz 3. Mínusz 2 mínusz 1, az is mínusz 3.', show: ELL('6 · 1 − 9 = −3 ✓      −2 · 1 − 1 = −3 ✓') },
      { say: 'A módszer: az érintési pont ismeretlen, ezért paraméterrel írod fel az érintőt, és a külső pont koordinátáit beírod.', show: jegyzet('Külső pont: érintési pont (a; f(a)) → érintő a-val → a külső pont behelyettesítése → a = ?') },
    ] },
    // 17
    { kicker: 'Vizsgatipp', title: 'Az öt leggyakoribb hiba', steps: [
      { say: 'Az első: a szorzatot tényezőnként deriválják. Az x négyzet szorozva e az x-ediken deriváltja nem 2x-szer e az x-ediken!',
        show: sor('red', '1', `(${N('x')} · ${K('e', 'x')})′ ≠ 2x · ${K('e', 'x')}      helyesen:  ${K('e', 'x')}(${N('x')} + 2x)`) },
      { say: 'A második: a hányadosszabályban felcserélik a sorrendet, vagy plusz jelet írnak.', show: sor('red', '2', `(${tort('f', 'g')})′ = ${tort('f′g − fg′', N('g'))},   nem  ${tort('fg′ − f′g', N('g'))}  és nem  ${tort('f′g + fg′', N('g'))}`) },
      { say: 'A harmadik: elfelejtik a belső deriváltat. Az e a 3x-ediken deriváltja 3-szor e a 3x-ediken.', show: sor('red', '3', `(${K('e', '3x')})′ = 3${K('e', '3x')},   nem ${K('e', '3x')}`) },
      { say: 'A negyedik: összekeverik a hatványt és az exponenciálist. A 2 az x-ediken nem hatványfüggvény: a deriváltja 2 az x-ediken szorozva ln 2-vel.', show: sor('red', '4', `(${K(2, 'x')})′ = ${K(2, 'x')} · ln 2,   nem x · ${K(2, 'x − 1')}`) },
      { say: 'Az ötödik: az érintő egyenletébe a deriváltfüggvényt írják, nem a számot. Az érintő meredeksége egy szám: f vessző x nulla, nem f vessző x!',
        show: sor('red', '5', 'érintő:  y = 8x − 15,   nem  y = (3x² − 4)(x − 2) + 1') },
    ] },
    // 18
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! a) Számold ki a definícióval az x négyzet mínusz 3x deriváltját a 2-ben! b) Deriváld az x négyzet ln x függvényt! c) Írd fel a gyök alatt 2x plusz 1 grafikonjának érintőjét a 4-ben! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: `a)  Számold ki a definícióval: f(x) = ${N('x')} − 3x,   f′(2) = ?\nb)  Deriváld:  g(x) = ${N('x')} · ln x   (x &gt; 0)\nc)  Írd fel a h(x) = √(2x + 1) grafikonjának érintőjét az x₀ = 4 pontban!` }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
    ] },
    // 19
    { kicker: 'Gyakorlás', title: 'Most te jössz! – az a) és a b) megoldása', steps: [
      { say: 'Az a): f 2 plusz h, mínusz f 2, per h. Kibontva a számláló h négyzet plusz h. Osztva h-val h plusz 1, ennek a határértéke 1.',
        show: [lev(`a)   ${tort('f(2 + h) − f(2)', 'h')}`, tort(`${N('(2 + h)')} − 3(2 + h) − (−2)`, 'h')), lev('', tort(`${N('h')} + h`, 'h'), 'zárójelbontás, összevonás'), lev('', 'h + 1', 'egyszerűsítés h-val'), lev('', '1', 'h → 0', { jel: '→' }), valasz('a)  f′(2) = <b>1</b>')] },
      { say: 'A b): szorzatszabály. 2x-szer ln x, plusz x négyzet-szer 1 per x. Ez 2x ln x plusz x.',
        show: [lev('b)   g′(x)', `2x · ln x + ${N('x')} · ${tort(1, 'x')}`, 'szorzatszabály', { tone: 'purple' }), lev('', '<b>2x ln x + x</b>', 'egyszerűsítés', { tone: 'purple' })] },
    ] },
    // 20
    { kicker: 'Gyakorlás', title: 'Most te jössz! – a c) megoldása', steps: [
      { say: 'A c): az érintési pont. h 4 egyenlő gyök 9, az 3.', show: lev('h(4)', '√(2 · 4 + 1) = 3', 'érintési pont: (4; 3)') },
      { say: 'A derivált a láncszabállyal: 1 per 2 gyök alatt 2x plusz 1, szorozva 2-vel. Egyszerűsítve 1 per gyök alatt 2x plusz 1. A 4-ben ez egyharmad.',
        show: [lev('h′(x)', `${tort(1, '2√(2x + 1)')} · 2`, 'láncszabály', { uj: true }), lev('', tort(1, '√(2x + 1)'), 'egyszerűsítés 2-vel'), lev('m = h′(4)', tort(1, 3), 'x = 4')] },
      { say: 'Az érintő: y mínusz 3 egyenlő egyharmadszor x mínusz 4. Felbontjuk a zárójelet, és hozzáadunk 3-at: y egyenlő egyharmad x plusz öt harmad.',
        show: [lev('y − 3', `${tort(1, 3)}(x − 4)`, 'zárójelbontás', { uj: true }), lev('y − 3', `${tort(1, 3)}x − ${tort(4, 3)}`, '+ 3'), lev('y', `<b>${tort(1, 3)}x + ${tort(5, 3)}</b>`)] },
      { say: 'Ellenőrzés: a c)-ben x egyenlő 4-nél négy harmad plusz öt harmad, az 3. Stimmel.', show: ELL(`${tort(4, 3)} + ${tort(5, 3)} = 3 = h(4) ✓`) },
    ] },
    // 21
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A derivált a differenciahányados határértéke: az érintő meredeksége, és a pillanatnyi sebesség.', show: sor('blue', '1', `f′(x₀) = ${LIM('h → 0')} ${tort('f(x₀ + h) − f(x₀)', 'h')}  = az érintő meredeksége;   v = s′`) },
      { say: 'Az alapfüggvények deriváltjait fejből tudd, a gyököt és a törtet írd hatványalakba!', show: sor('purple', '2', `(${K('x', 'n')})′ = n${K('x', 'n − 1')},  (${K('e', 'x')})′ = ${K('e', 'x')},  (ln x)′ = ${tort(1, 'x')},  (sin x)′ = cos x`) },
      { say: 'A három szabály: szorzat, hányados, és összetett függvénynél a belső derivált.', show: sor('green', '3', '(fg)′ = f′g + fg′,   (f/g)′ = (f′g − fg′)/g²,   (f(g))′ = f′(g) · g′') },
      { say: 'Az érintő egyenlete: y mínusz f x nulla egyenlő f vessző x nulla szorozva x mínusz x nullával. Adott meredekségnél f vessző x nulla egyenlő m, külső pontnál paraméteres érintési pont.', show: sor('amber', '4', 'y − f(x₀) = f′(x₀)(x − x₀);   adott m: f′(x₀) = m;   külső pont: (a; f(a))') },
      { say: 'A következő videóban igazi emelt szintű érettségi feladatokat oldunk meg. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
