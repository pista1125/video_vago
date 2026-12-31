// Érettségi · Emelt szint · 12. Trigonometria · 12.2 Egységkör, ívmérték · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/12-trigonometria/02-egysegkor (theory.tsx, examples.tsx, emelt részek); weboldal-kulcs: e-egysegkor.
// Épít a középszintű tananyagra (../tananyag): egységkör, előjelek, 180° − α, radián, sin²α + cos²α = 1. A feladatok: ../emelt_feladatmegoldas.
// A grafikonok és az egyenletek a 12.4-ben, az addíciós tételek a 12.5-ben.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 18. Ábrák: ../abrak122.js (a cos a vízszintes kék, a sin a függőleges piros vetület).
const { lev, indok, sor, kiemelt, jegyzet, eredmeny, valasz, fej, tabla, tort, cs, SZUNET } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const V = require('../abrak122');

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const NW = (x) => `<span style="display:inline-block;width:0;white-space:nowrap">${x}</span>`;   // a jobb oldal ne törjön két sorba
const S2 = 'sin<sup>2</sup> α', C2 = 'cos<sup>2</sup> α', T2 = 'tg<sup>2</sup> α';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const GR = (id, svg, leiras, w) => ({ ...A.abra(id, svg, leiras), bal: true, w: w || 640 });
const g = V.ek(), gk = V.ek({ W: 600, H: 490, R: 182 });

// ---- 765° ----
const a3 = g.forgas('a', 0, 765, 17);
const SPIRAL = g.svg([a3.html, g.felirat('f', 765, { a: '765°', af: 100, p: 'P', c: '√2/2', s: '√2/2', m: 28, sh: 0.3 })]);
// ---- −1200° ≡ 240°, 23π/6 ≡ −30° ----
const NAGY = g.svg([g.allas('p1', 240, { nev: '240°', szin: 'blue' }), g.allas('p2', -30, { nev: '−π/6', szin: 'purple' })]);
// ---- α és −α ----
const PAR = g.svg([g.allas('p', 50, { lathato: true, nev: 'P(cos α; sin α)', dn: [-12, -36], pa: 'middle', m: 28, iv: true }), g.tx('p', 0.33, 0.13, 'α', { szin: 'amber', lathato: true }), 
  g.allas('q', -50, { nev: 'P′(cos α; −sin α)', szin: 'purple', dn: [-12, 38], pa: 'middle', m: 28, iv: true, ivszin: 'purple' }), g.tx('q', 0.35, -0.14, '−α', { szin: 'purple' })]);
// ---- téglalap ----
const TEGL = gk.svg([gk.allas('p1', 35, { lathato: true, nev: 'α' }), gk.allas('p2', 145, { nev: '180° − α', szin: 'blue', m: 30 }), gk.allas('p3', 215, { nev: '180° + α', szin: 'purple', m: 30 }), gk.allas('p4', 325, { nev: '360° − α', szin: 'green', m: 30 })]);
// ---- negyedfordulat ----
const F7 = 32, c7 = Math.cos(F7 * V.RAD), s7 = Math.sin(F7 * V.RAD);
const NEGYED = gk.svg([gk.tolt('p', [[0, 0], [c7, 0], [c7, s7]], 'sarga', { lathato: true }), gk.allas('p', F7, { lathato: true, nev: 'P' }), gk.felirat('p0', F7, { c: 'cos α', lathato: true }), gk.tx('p0', 1.0, s7 * 0.4, 'sin α', { lathato: true, szin: 'red', a: 'start', d: [6, 0] }),
  gk.tolt('q', [[0, 0], [0, c7], [-s7, c7]], 'sarga'), gk.szak('q', [0, 0], [-s7, c7], { szin: 'purple', w: 6 }), gk.szak('q', [0, 0], [0, c7], { szin: 'blue', w: 10 }), gk.szak('q', [0, c7], [-s7, c7], { szin: 'red', w: 10 }), gk.pont('q', 90 + F7, 'P′', { szin: 'purple' }),
  gk.tx('q2', 0, c7 * 0.58, 'cos α', { szin: 'blue', a: 'start', d: [14, 0] }), gk.tx('q2', -s7 / 2, c7, 'sin α', { szin: 'red', d: [-2, 26], m: 28 }), gk.szak('der', [0.15 * c7, 0.15 * s7], [0.15 * (c7 - s7), 0.15 * (s7 + c7)], { szin: 'amber', w: 5 }), gk.szak('der', [0.15 * (c7 - s7), 0.15 * (s7 + c7)], [-0.15 * s7, 0.15 * c7], { szin: 'amber', w: 5 })], { xy: false });
// ---- tangens az érintőn ----
const t9 = Math.tan(42 * V.RAD), gt = V.ek({ W: 600, H: 520, R: 178, cx: 250 });
const ERINTO = gt.svg([gt.szak('e', [1, -1.35], [1, 1.35], { szin: 'szurke', w: 5, lathato: true }), gt.allas('p', 42, { lathato: true, vet: false, iv: true }), gt.tx('p', 0.36, 0.14, 'α', { szin: 'amber', lathato: true }),
  gt.szak('t', [Math.cos(42 * V.RAD), Math.sin(42 * V.RAD)], [1, t9], { szagg: true, w: 5 }), gt.szak('t', [1, 0], [1, t9], { szin: 'purple', w: 12 }), gt.tx('t', 1, t9 / 2, 'tg α', { szin: 'purple', a: 'start', d: [18, 0] }), gt.tx('t', 1, t9, 'T(1; tg α)', { a: 'start', d: [18, -10], m: 32 }),
  gt.pont('q', 222, '180° + α', { szin: 'blue', dn: [30, 20], m: 30 }), gt.szak('n', [0, 0], [0, 1], { szin: 'red', w: 6 }), gt.tx('n', 0, 1, '90°: nincs metszéspont', { szin: 'red', d: [-16, -26], m: 28, a: 'end' })], { egy: false, xy: false });
// ---- tg α = −3 ----
const f11 = 180 - Math.atan(3) / V.RAD, a11 = gk.forgas('a', 0, f11, 9);
const HAROM = gk.svg([a11.html, gk.felirat('f0', f11, { a: 'α', p: 'P' }), gk.felirat('f', f11, { c: '−0,32', s: '0,95', m: 32 })]);
// ---- a fejtörő ----
const PAROK = g.svg([g.allas('p', 40, { lathato: true, nev: 'k°' }), g.allas('q', 140, { nev: '180° − k°', szin: 'purple', m: 28 })]);

const O5 = '1fr 1fr 1fr 1fr';
module.exports = {
  id: 'erettsegi_12_2_emelt_egysegkor',
  course: 'Érettségi · Emelt szint · 12. Trigonometria',
  lesson: 'Egységkör, ívmérték – emelt szint',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma az egységkör emelt szintű része jön: tetszőleges forgásszögek és a szögfüggvények közötti összefüggések.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Add össze az összes egész fokos szög koszinuszát 1 foktól 179 fokig! Ez 179 szám. Számológép nélkül mennyi az összeg?',
      show: [{ t: 'iras', text: 'cos 1° + cos 2° + … + cos 179° = ?', at: 0.3 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'Egyetlen jó ötlettel fél perc az egész. Az ötletet a videóban megkapod.',
      show: [{ t: 'emoji', e: '💡', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.5 }] },
    { say: 'A témák: a periodicitás, az átalakító képletek egyetlen szabállyal, a tangens, és az azonosságok.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'Periodicitás, negatív szögek', szo: 'periodicitás' }, { html: '90° ± α, 180° ± α, …', szo: 'képletek' },
        { html: 'A tangens az egységkörön', szo: 'tangens' }, { html: 'Azonosságok, átalakítások', szo: 'azonosságok' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 12.2', title: 'Egységkör, ívmérték', steps: [] },
    // 2
    { kicker: 'Emelt szint', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Az egységkör az emelt feladatsorok majdnem harmadában előjött 2020 óta, de szinte mindig egy nagyobb feladat részeként.',
        show: kiemelt('purple', 'Eszköz, nem cél', 'Egyenletben, függvényvizsgálatban, integrálásban bújik meg.') },
      { say: 'Itt már a szög bármekkora valós szám lehet, legtöbbször radiánban.', show: sor('blue', '1', 'tetszőleges forgásszög, <b>radiánban</b>; periodicitás') },
      { say: 'Kell a szinusz értékkészlete és páratlansága, a koszinusz párossága. Ilyen volt 2021 májusában a függvény értékkészlete: azt a 8.4-es emelt feladatvideóban találod.',
        show: sor('green', '2', 'paritás, értékkészlet (pl. 2021. máj. 5. b): a 8.4-es emelt feladatvideóban)') },
      { say: 'És az egyenletekhez át kell tudnod alakítani egyik szögfüggvényt a másikba.', show: sor('amber', '3', 'átalakítások, azonosságok ⟶ egyenletek (12.4)') },
      { say: 'A két nagy hiba itt is az előjel, és az értelmezési tartomány elhagyása.', show: jegyzet('A két nagy hiba: rossz előjel; elmarad az értelmezési tartomány.') },
    ] },
    // 3
    { kicker: 'Forgásszög', title: 'Több fordulat: a periodicitás', steps: [
      { say: 'Mennyi a szinusz 765 fok? Nézd a sugarat! Egy teljes kör, 360. Még egy, 720. És még 45 fok.',
        show: [GR('s', SPIRAL, 'egységkör, a sugár kétszer körbefordul, majd még 45 fokot'), cs('s', { mutat: [...a3.keys, 'f'], leir: 'a sugár 765 fokot fordul' }), sor('blue', '1', '765° = 2 · 360° + <b>45°</b>')] },
      { say: 'A P pont ugyanott van, mint 45 foknál. Ezért a szinusz is, a koszinusz is gyök 2 per 2.', show: sor('red', '2', `sin 765° = sin 45° = ${tort('√2', 2)}`) },
      { say: 'Egy teljes fordulat után minden ismétlődik. Ez a periodicitás: a szög 360 fok többszörösével, radiánban 2 pí többszörösével eltolható. A k egész szám, negatív is lehet.',
        show: eredmeny('sin(α + k · 2π) = sin α') },
      { say: 'A koszinuszra ugyanez igaz. A legkisebb pozitív periódus mindkettőnél 2 pí.', show: sor('purple', '3', 'cos(α + k · 2π) = cos α,   k ∈ ℤ') },
      { say: 'Ezért emelt szinten minden szög mellé oda kell írni: plusz k-szor 2 pí, k egész.', show: jegyzet('A <b>+ k · 2π, k ∈ ℤ</b> nem dísz: pont jár érte!') },
    ] },
    // 4
    { kicker: 'Forgásszög', title: 'Nagy és negatív szögek visszavezetése', steps: [
      { say: 'Mennyi a koszinusz mínusz 1200 fok? Adj hozzá annyi teljes fordulatot, hogy 0 és 360 fok közé kerülj! 4-szer 360 az 1440, tehát 240 fokot kapunk.',
        show: [GR('n', NAGY, 'egységkör a 240 fokos és a mínusz 30 fokos szöggel'), cs('n', { mutat: ['p1'] }), sor('blue', '1', '−1200° + 4 · 360° = <b>240°</b>')] },
      { say: 'A 240 fok 180 plusz 60, a koszinusz a harmadik negyedben negatív: mínusz egy ketted.', show: sor('blue', '2', `cos(−1200°) = cos 240° = <b>−${tort(1, 2)}</b>`) },
      { say: 'Radiánban ugyanígy. Mennyi a tangens 23 pí hatod? A 4 pí az 24 pí hatod, tehát a szög 4 pí mínusz pí hatod.', show: [cs('n', { mutat: ['p2'] }), sor('purple', '3', `${tort('23π', 6)} = 4π − ${tort('π', 6)}   ⟶   −${tort('π', 6)}`)] },
      { say: 'A tangens a negyedik negyedben negatív: mínusz gyök 3 per 3.', show: sor('purple', '4', `tg ${tort('23π', 6)} = −tg ${tort('π', 6)} = <b>−${tort('√3', 3)}</b>`) },
      { say: 'Radiánnál a 2 pít azonos nevezőre hozd, és páros számú pít vonj le! Ha páratlan számút vonsz le, fél fordulattal elcsúszol.', show: jegyzet('Teljes fordulat: 2π, 4π, 6π …   (<b>nem</b> π, 3π!)') },
    ] },
    // 5
    { kicker: 'Szimmetriák', title: 'Páros és páratlan', steps: [
      { say: 'Forgassuk a sugarat ugyanannyival, de lefelé! Ez a mínusz alfa szög. A két pont egymás tükörképe a vízszintes tengelyre.',
        show: [GR('p', PAR, 'egységkör, az alfa és a mínusz alfa szög'), cs('p', { mutat: ['q'] }), sor('blue', '1', 'α és −α: tükörkép az x tengelyre')] },
      { say: 'A kék szakasz közös: a koszinuszok egyenlők. Az ilyen függvényt párosnak hívjuk.', show: sor('blue', '2', 'cos(−α) = cos α   ⟶   <b>páros</b>') },
      { say: 'A piros szakasz lefelé áll: a szinusz előjelet vált. A szinusz páratlan.', show: sor('red', '3', 'sin(−α) = −sin α   ⟶   <b>páratlan</b>') },
      { say: 'A tangens a hányadosuk, a számláló előjelet vált, a nevező nem. A tangens is páratlan.', show: sor('purple', '4', 'tg(−α) = −tg α   ⟶   <b>páratlan</b>') },
      { say: 'Például a szinusz mínusz pí hatod az mínusz egy ketted, a koszinusz mínusz pí harmad viszont plusz egy ketted.', show: ELL(`sin(−${tort('π', 6)}) = −${tort(1, 2)},   cos(−${tort('π', 3)}) = ${tort(1, 2)}`) },
    ] },
    // 6
    { kicker: 'Szimmetriák', title: 'Négy pont, egy téglalap', steps: [
      { say: 'Tükrözd az alfához tartozó pontot a két tengelyre és az origóra! Négy pontot kapsz: 180 mínusz alfa, 180 plusz alfa és 360 mínusz alfa.',
        show: [GR('t', TEGL, 'egységkör, négy szimmetrikus pont téglalapot alkot', 600), cs('t', { mutat: ['p2', 'p3', 'p4'] }), sor('blue', '1', 'a négy pont egy téglalap négy csúcsa')] },
      { say: 'A kék és a piros szakaszok hossza mindenhol ugyanaz. Csak az előjel különbözik, és azt a negyed dönti el. A függvény neve nem változik.', show: sor('green', '2', 'a hosszak egyformák ⟶ csak az <b>előjel</b> változik') },
      { say: '180 plusz alfánál átmegyünk az origó túloldalára: a szinusz és a koszinusz is előjelet vált, a tangens viszont nem.', show: sor('purple', '3', 'tg(180° + α) = tg α') },
      { say: 'Ezért a tangens periódusa nem 360, hanem csak 180 fok, vagyis pí!', show: eredmeny('tg(α + k · π) = tg α') },
      { say: 'A szinusz és a koszinusz fél fordulat után ellentettjére vált.', show: telj(sor('red', '4', 'sin(π + α) = −sin α      cos(π + α) = −cos α<br>sin(2π − α) = −sin α      cos(2π − α) = cos α')) },
    ] },
    // 7
    { kicker: 'Negyedfordulat', title: 'Mi történik 90°-os forgatásnál?', steps: [
      { say: 'Most fordítsuk el az egész háromszöget 90 fokkal! A P pontból P vessző lesz, a szöge 90 fok plusz alfa.',
        show: [GR('f', NEGYED, 'a derékszögű háromszög és a 90 fokkal elforgatott képe', 600), cs('f', { mutat: ['q', 'der', 'q2'] }), sor('blue', '1', 'P ⟶ P′ szöge: 90° + α')] },
      { say: 'A kék befogó, a koszinusz, most függőleges lett. Tehát az új pont magassága: a szinusz 90 plusz alfa egyenlő koszinusz alfával.', show: sor('blue', '2', 'sin(90° + α) = <b>cos α</b>') },
      { say: 'A piros befogó vízszintes lett, és balra mutat. A koszinusz 90 plusz alfa ezért mínusz szinusz alfa.', show: sor('red', '3', 'cos(90° + α) = <b>−sin α</b>') },
      { say: 'A pont koordinátái helyet cseréltek, és az egyik előjelet váltott: x; y-ból mínusz y; x lesz. A középszintű feladatvideó robotkarjánál is ezt láttad.', show: eredmeny('(x; y) ⟶ (−y; x)') },
      { say: 'Ha mínusz alfát írsz alfa helyére, a pótszögek képletét kapod.', show: telj(sor('green', '4', 'α helyett −α:      sin(90° − α) = cos α,      cos(90° − α) = sin α')) },
    ] },
    // 8
    { kicker: 'Átalakítás', title: 'Egy szabály mindenre', steps: [
      { say: 'Nem kell 24 képletet magolni, elég két kérdés. Az első: 90-hez vagy 270-hez mérünk? Akkor a szinusz és a koszinusz helyet cserél. 180-nál és 360-nál a név marad.',
        show: sor('blue', '1', '<b>90°, 270°</b> ± α: név cserél (sin ↔ cos, tg ↔ ctg)      <b>180°, 360°</b> ± α: név marad') },
      { say: 'A második: milyen előjelű az eredeti függvény abban a negyedben, ha alfát hegyesszögnek képzeled? Azt írd elé!', show: sor('purple', '2', 'előjel: az <b>eredeti</b> függvényé abban a negyedben (α-t hegyesszögnek képzelve)') },
      { say: 'Nézzük a négy cserélőst! 90 mínusz alfa az első negyedben van, minden pozitív.', show: [fej(['szög', 'sin', 'cos', 'tg'], O5), tabla(['90° − α', 'cos α', 'sin α', 'ctg α'], O5)] },
      { say: '90 plusz alfa: második negyed, csak a szinusz pozitív.', show: tabla(['90° + α', 'cos α', '−sin α', '−ctg α'], O5) },
      { say: '270 mínusz alfa: harmadik negyed. A szinusz és a koszinusz negatív, a tangens pozitív.', show: tabla(['270° − α', '−cos α', '−sin α', 'ctg α'], O5) },
      { say: '270 plusz alfa: negyedik negyed, csak a koszinusz pozitív. A kotangens a tangens reciproka: koszinusz per szinusz.', show: tabla(['270° + α', '−cos α', 'sin α', '−ctg α'], O5) },
    ] },
    // 9
    { kicker: 'Tangens', title: 'A tangens az egységkörön', steps: [
      { say: 'Hol látszik a tangens? Húzzunk függőleges érintőt a körhöz az 1; 0 pontban! A sugár egyenese ezt egy T pontban metszi.',
        show: [GR('t', ERINTO, 'egységkör a függőleges érintővel, amelyből a sugár egyenese kimetszi a tangenst', 600), sor('blue', '1', 'az érintő egyenlete: x = 1')] },
      { say: 'A nagy derékszögű háromszögben a melletti befogó 1, tehát a szemközti befogó éppen a tangens alfa. Innen a neve is: a tangens érintőt jelent.', show: [cs('t', { mutat: ['t'] }), sor('purple', '2', `tg α = ${tort('szemközti', 1)} = az érintőn mért szakasz`)] },
      { say: 'A 180 plusz alfa ugyanazon az egyenesen van. Ugyanaz a metszéspont, ugyanaz a tangens. Ezért pí a periódusa.', show: [cs('t', { mutat: ['q'] }), sor('blue', '3', 'α és α + π: ugyanaz az egyenes')] },
      { say: '90 foknál az egyenes párhuzamos az érintővel, nincs metszéspont. Ezért nincs tangens 90 fok.', show: [cs('t', { mutat: ['n'] }), eredmeny(`tg α: α ≠ ${tort('π', 2)} + k · π`)] },
      { say: 'A kotangensnél a szinusz van a nevezőben, ezért ott alfa nem lehet k pí.', show: telj(sor('green', '4', `ctg α = ${tort('cos α', 'sin α')} = ${tort(1, 'tg α')},      értelmezve:  α ≠ k · π   (k ∈ ℤ)`)) },
    ] },
    // 10
    { kicker: 'Azonosságok', title: 'Az alapösszefüggés két testvére', steps: [
      { say: 'Indulj ki abból, hogy szinusz négyzet plusz koszinusz négyzet egyenlő 1! Ez minden valós szögre igaz.', show: lev(`${S2} + ${C2}`, '1', `: ${C2}   (cos α ≠ 0)`) },
      { say: 'Oszd el mindkét oldalt koszinusz négyzettel, ha az nem nulla! Tangens négyzet plusz 1 egyenlő 1 per koszinusz négyzet.', show: [lev(`${tort(S2, C2)} + 1`, tort(1, C2)), lev(`${T2} + 1`, `<b>${tort(1, C2)}</b>`)] },
      { say: 'Ugyanígy szinusz négyzettel osztva: 1 plusz kotangens négyzet egyenlő 1 per szinusz négyzet.', show: [lev(`${S2} + ${C2}`, '1', `: ${S2}   (sin α ≠ 0)`, { uj: true }), lev('1 + ctg<sup>2</sup> α', `<b>${tort(1, S2)}</b>`)] },
      { say: 'Az elsőben vedd mindkét oldal reciprokát! Rögtön megkapod a koszinusz négyzetét a tangensből. Ezt mindjárt használjuk.', show: eredmeny(`${C2} = ${tort(1, `1 + ${T2}`)}`) },
      { say: 'Ellenőrzés 60 fokra: a tangens négyzete 3, a koszinusz négyzete 1 per 4. Stimmel!', show: ELL(`α = 60°:   ${T2} = 3,   ${tort(1, '1 + 3')} = ${tort(1, 4)} = (${tort(1, 2)})<sup>2</sup> ✓`) },
    ] },
    // 11
    { kicker: 'Azonosságok', title: 'Tangensből szinusz és koszinusz', steps: [
      { say: 'Tudjuk, hogy a tangens alfa mínusz 3, és alfa pí ketted és pí között van. Mennyi a pontos koszinusz és szinusz?',
        show: [GR('h', HAROM, 'egységkör, a sugár a második negyedben', 600), cs('h', { mutat: [...a11.keys, 'f0'], leir: 'a sugár a második negyedbe fordul' }), sor('blue', '•', `tg α = −3,   ${tort('π', 2)} &lt; α &lt; π`)] },
      { say: 'A koszinusz négyzete 1 per 1 plusz tangens négyzet. Behelyettesítve 1 per 1 plusz 9, vagyis egy tized.', show: [lev(C2, tort(1, `1 + ${T2}`)), lev(C2, NW(`${tort(1, '1 + 9')} = ${tort(1, 10)}`), '√   (cos α &lt; 0)')] },
      { say: 'Gyököt vonunk. A második negyedben a koszinusz negatív: mínusz 1 per gyök 10, gyöktelenítve mínusz gyök 10 per 10.', show: lev('cos α', NW(`−${tort(1, '√10')} = <b>−${tort('√10', 10)}</b>`)) },
      { say: 'A szinusz a tangens szorozva a koszinusszal: mínusz 3-szor mínusz gyök 10 per 10, az 3 gyök 10 per 10. Pozitív, ahogy kell.', show: [cs('h', { mutat: ['f'] }), lev('sin α', 'tg α · cos α', null, { uj: true }), lev('sin α', NW(`−3 · (−${tort('√10', 10)}) = <b>${tort('3√10', 10)}</b>`))] },
      { say: 'Ellenőrzés: a négyzetek összege egy tized plusz kilenc tized, az 1.', show: telj(ELL(`${tort(1, 10)} + ${tort(9, 10)} = 1 ✓      (sin α-hoz ne vonj újra gyököt!)`)) },
    ] },
    // 12
    { kicker: 'Azonosságok', title: 'Kifejezés értéke a tangensből', steps: [
      { say: 'Tangens alfa egyenlő 2. Mennyi a 3 szinusz plusz koszinusz per szinusz mínusz 4 koszinusz? Alfát nem is kell kiszámolni!', show: [sor('blue', '❓', 'tg α = 2,      A = ?'), lev('A', tort('3 sin α + cos α', 'sin α − 4 cos α'), 'tagonként : cos α ≠ 0')] },
      { say: 'Oszd el a számlálót és a nevezőt is koszinusz alfával! Ez nem nulla, mert létezik a tangens. Mindenhol tangens lesz, a helyére 2-t írunk: 7 per mínusz 2, vagyis mínusz 3,5.', show: [lev('', tort('3 tg α + 1', 'tg α − 4')), lev('', `${tort('6 + 1', '2 − 4')} = <b>−3,5</b>`)] },
      { say: 'Nézzünk egy másikat: szinusz négyzet plusz szinusz szorozva koszinusszal. Négyzetes tagok vannak, és nincs nevező. Oszd el 1-gyel, vagyis szinusz négyzet plusz koszinusz négyzettel!', show: [lev('B', `${S2} + sin α · cos α`, ': 1', { uj: true }), lev('', tort(`${S2} + sin α · cos α`, `${S2} + ${C2}`), `tagonként : ${C2}`)] },
      { say: 'Most oszthatunk koszinusz négyzettel: tangens négyzet plusz tangens, per tangens négyzet plusz 1. Ez 6 ötöd, vagyis 1,2.', show: [lev('', tort(`${T2} + tg α`, `${T2} + 1`)), lev('', `${tort('4 + 2', '4 + 1')} = <b>1,2</b>`)] },
      { say: 'Ez csak akkor működik, ha minden tag ugyanannyiadfokú. Ezt hívjuk homogén kifejezésnek.', show: jegyzet('Feltétel: minden tag <b>azonos fokú</b> (homogén kifejezés).') },
    ] },
    // 13
    { kicker: 'Azonosságok', title: 'Összegből szorzat', steps: [
      { say: 'Tudjuk, hogy szinusz alfa plusz koszinusz alfa egyenlő 1,2. Mennyi a szorzatuk? Emeld négyzetre az összeget!', show: [lev('1,2', 'sin α + cos α', '( … )<sup>2</sup>'), lev('1,44', N('(sin α + cos α)'), 'kifejtés')] },
      { say: 'A jobb oldalon a két négyzet összege 1, és marad a kétszeres szorzat. Tehát 1 plusz 2-szer a szorzat egyenlő 1,44.', show: [lev('1,44', NW(`${S2} + ${C2} + 2 sin α cos α`), `${S2} + ${C2} = 1`), lev('1,44', '1 + 2 sin α · cos α', '− 1')] },
      { say: 'Kivonunk 1-et, és osztunk 2-vel: a szorzat tehát 0,22.', show: [lev('0,44', '2 sin α · cos α', ': 2'), valasz('sin α · cos α = <b>0,22</b>')] },
      { say: 'És a köbök összege? Szorzattá alakítjuk: az összeg szorozva 1 mínusz a szorzattal. 1,2-szer 0,78, az 0,936.', show: [lev('sin<sup>3</sup> α + cos<sup>3</sup> α', NW('(sin α + cos α)(1 − sin α · cos α)')), lev('', '1,2 · (1 − 0,22) = <b>0,936</b>')] },
      { say: 'Lehet egyáltalán 1,2 az összeg? Igen, mert a legnagyobb értéke gyök 2, körülbelül 1,41, ezt 45 foknál veszi fel. Ha 1,5-öt adnának meg, nem létezne ilyen szög.', show: jegyzet('−√2 ≤ sin α + cos α ≤ √2   (bizonyítás: 12.5)') },
    ] },
    // 14
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: 179 koszinusz', steps: [
      { say: 'És itt a videó eleji kérdés! Mennyi a koszinusz 1 foktól a koszinusz 179 fokig vett összeg?', show: [GR('q', PAROK, 'egységkör, két tükrös szög ellentétes koszinusszal'), sor('blue', '❓', 'cos 1° + cos 2° + … + cos 179°')] },
      { say: 'Az ötlet: párosítsd a k fokot a 180 mínusz k fokkal! A koszinuszok egymás ellentettjei, az összegük nulla.', show: [cs('q', { mutat: ['q'] }), sor('purple', '1', 'cos(180° − k°) = −cos k°   ⟶   párok')] },
      { say: 'Az 1 fok párja a 179, a 2 foké a 178, és így tovább, a 89 foké a 91. Ez 89 pár, mind nullát ad.', show: sor('green', '2', '(1°; 179°), (2°; 178°), …, (89°; 91°): 89 pár') },
      { say: 'Középen egyedül marad a 90 fok, de annak a koszinusza is nulla. Az egész összeg tehát pontosan 0.', show: valasz('0 + cos 90° = <b>0</b>') },
      { say: 'Jegyezd meg ezt a trükköt: hosszú trigonometrikus összegnél keress párokat!', show: jegyzet('Hosszú összeg? Keress <b>párokat</b>!') },
    ] },
    // 15
    { kicker: 'Átalakítás', title: 'Kifejezés egyszerűsítése', steps: [
      { say: 'Egyszerűsítsük! A számlálóban 1 mínusz koszinusz négyzet pí plusz alfa. A nevezőben szinusz mínusz alfa, szorozva koszinusz pí ketted mínusz alfával.',
        show: sor('blue', '❓', `E = ${tort('1 − cos<sup>2</sup>(π + α)', `sin(−α) · cos(${'π/2'} − α)`)}`) },
      { say: 'A számlálóban a koszinusz pí plusz alfa mínusz koszinusz alfa. Négyzetre emelve a mínusz eltűnik. Marad 1 mínusz koszinusz négyzet, vagyis szinusz négyzet alfa.', show: [lev('1 − cos<sup>2</sup>(π + α)', `1 − ${N('(−cos α)')}`, 'számláló'), lev('', `1 − ${C2} = ${S2}`)] },
      { say: 'A nevezőben a szinusz páratlan: mínusz szinusz alfa. A pótszög miatt a másik tényező szinusz alfa. A szorzat mínusz szinusz négyzet alfa.', show: [lev('sin(−α) · cos(π/2 − α)', '(−sin α) · sin α', 'nevező', { uj: true }), lev('', `−${S2}`)] },
      { say: 'A hányados mínusz 1. De ez csak akkor igaz, ha a nevező nem nulla: szinusz alfa nem nulla, vagyis alfa nem k pí.', show: [lev('E', `${tort(S2, `−${S2}`)} = −1`, 'sin α ≠ 0', { uj: true }), valasz(`E = <b>−1</b>,   ha α ≠ k · π   (k ∈ ℤ)`)] },
      { say: 'Az értelmezési tartományt az eredeti kifejezésből olvasd le, még az egyszerűsítés előtt! A mínusz 1-ből már nem látszik.', show: jegyzet('Értelmezési tartomány: az <b>eredeti</b> alakból, egyszerűsítés előtt!') },
    ] },
    // 16
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az a) részben mennyi a szinusz mínusz 870 fok? A b) részben a koszinusz alfa mínusz kétharmad, alfa pí és 3 pí ketted között van: mennyi a szinusza és a tangense? A c) részben egyszerűsítsd: koszinusz 270 fok plusz alfa, per szinusz 180 fok mínusz alfa! Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a) sin(−870°) = ?            c) cos(270° + α) : sin(180° − α) = ?\nb) cos α = −2/3,   π &lt; α &lt; 3π/2:   sin α = ?   tg α = ?' }), telj(SZUNET().show)], pause: 5 },
    ] },
    // 17
    { kicker: 'Gyakorlás', title: 'Megoldás: három rövid feladat', steps: [
      { say: 'Az a) részben adj hozzá 3-szor 360 fokot: 210 fok, a szinusza mínusz egy ketted.', show: [lev('sin(−870°)', 'sin(−870° + 3 · 360°)', 'a)'), lev('', `sin 210° = <b>−${tort(1, 2)}</b>`)] },
      { say: 'A b) részben a szinusz négyzete 1 mínusz négy kilenced, vagyis öt kilenced. A harmadik negyedben a szinusz negatív: mínusz gyök 5 per 3.', show: [lev(S2, `1 − ${tort(4, 9)} = ${tort(5, 9)}`, '√   (sin α &lt; 0)', { uj: true }), lev('sin α', `<b>−${tort('√5', 3)}</b>`)] },
      { say: 'A tangens a kettő hányadosa: mínusz gyök 5 harmad osztva mínusz kétharmaddal, az plusz gyök 5 per 2.', show: lev('tg α', NW(`(−${tort('√5', 3)}) : (−${tort(2, 3)}) = <b>${tort('√5', 2)}</b>`)) },
      { say: 'A c) részben 270-nél a név cserél, a negyedik negyedben a koszinusz pozitív: szinusz alfa. A másik is szinusz alfa. A hányados 1, ha szinusz alfa nem nulla.',
        show: lev(tort('cos(270° + α)', 'sin(180° − α)'), `${tort('sin α', 'sin α')} = <b>1</b>`, 'α ≠ k · 180°', { uj: true }) },
    ] },
    // 18
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A szinusz és a koszinusz periódusa 2 pí, a tangensé pí. A k egész számot mindig írd oda!', show: sor('blue', '1', 'periódus: sin, cos: 2π;   tg, ctg: π   (k ∈ ℤ)') },
      { say: 'A koszinusz páros, a szinusz és a tangens páratlan.', show: sor('red', '2', 'cos(−α) = cos α,   sin(−α) = −sin α,   tg(−α) = −tg α') },
      { say: '90 és 270 foknál a név cserél, 180-nál és 360-nál marad. Az előjel az eredeti függvényé.', show: sor('purple', '3', '90°, 270°: név cserél;   180°, 360°: név marad;   előjel a negyedből') },
      { say: 'Az azonosságok közül a legfontosabb a szinusz négyzet plusz koszinusz négyzet, és amit ebből osztással kapsz.', show: sor('green', '4', `${S2} + ${C2} = 1,      1 + ${T2} = ${tort(1, C2)}`) },
      { say: 'És a kikötés: az eredeti alakból, az elején!', show: jegyzet('Kikötés az eredeti alakból, az elején!') },
      { say: 'A következő videóban emelt szintű feladatokat oldunk meg, köztük egy igazi érettségi feladatot a nappalok hosszáról. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt szintű feladatok! 💪') },
    ] },
  ],
};
