// Érettségi · Emelt szint · 14. Térgeometria · 14.4 Gömb, összetett és hasonló testek · EMELT SZINTŰ FELADATMEGOLDÁS
// Három hivatalos (OH) emelt szintű részfeladat: 2021. okt. 9. b) (4 p), 2024. okt. 6. b) (4 p), 2020. okt. 4. c) (7 p) – összesen 15 pont,
// a pontozás a javítási-értékelési útmutatókból; négy saját, emelt szintű gyakorló feladat (gúla két gömbje, trapéz két forgásteste,
// félgömb alakú tál, gömbbe írt henger palástja) és házi kihívás. Az emelt tananyag példáit nem ismétli.
// Más videóban (csak visszautalás): 2021. okt. 9. a) – 6.8, 9. c) – 10.3; 2024. máj. 7. a) – 3.4. A 2024. okt. 6. a) és c) itt nem szerepel (síkbeli, illetve kombinatorikai).
// Párja: ../emelt_tananyag. Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 21. Ábrák: ../abrak144.js és a közös ../../ter.js.
const { sor, kiemelt, jegyzet, eredmeny, valasz, pontok, tort, lev, cs } = require('../../../../engine/elemek');
const { T, J, ivPontok, telj, N, K, ELL, OTLET, GY, KARTYA } = require('../abrak144');
const O = [0, 0, 0], RAD = Math.PI / 180;

// 1. torta a búra alatt: R = 15, m = 8
const r1 = Math.sqrt(161);
const F1a = T.ter({ W: 480, hmax: 340 }, [T.henger(r1, 8, { fill: 'piros', szin: 'red', op: 0.6 }), { t: 'gomb', c: O, sug: 15, fel: 'fent', op: 0.2 }]);
const F1b = T.sik({ W: 540, hmax: 380, P: { O: [0, 0], A: [r1, 0], P: [r1, 8] } }, [
  { t: 'lap', p: ivPontok([0, 0], 15, 0, 180), fill: 'kek', szin: 'blue', op: 0.2 }, { t: 'lap', p: [[-r1, 0], [r1, 0], [r1, 8], [-r1, 8]], fill: 'piros', szin: 'red', op: 0.5 },
  { t: 'lap', k: 'h', r: true, p: ['O', 'A', 'P'], fill: 'lila', szin: 'purple' }, { t: 'derek', k: 'h', r: true, c: 'A', a: 'O', b: 'P', m: 20 },
  { t: 'old', k: 'h', r: true, a: 'O', b: 'A', nev: 'r', tav: -24, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'A', b: 'P', nev: 'm', tav: 20, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: '15', tav: 24, szin: 'purple' }, { t: 'pont', p: 'O', nev: 'O', d: 'l' }]);
// 2. az OAB háromszög és forgásteste
const B2 = [12 * Math.cos(75 * RAD), 12 * Math.sin(75 * RAD)];
const F2a = T.sik({ W: 440, hmax: 440, P: { O: [0, 0], A: [12, 0], B: B2, C: [8, 0], D: [8 * Math.cos(75 * RAD), 8 * Math.sin(75 * RAD)] } }, [
  { t: 'lap', p: ['O', 'A', 'B'], fill: 'kek', szin: 'blue', op: 0.3 }, { t: 'iv', c: [0, 0], sug: 8, t1: 0, t2: 75, szin: 'amber' }, { t: 'szog', c: 'O', a: 'A', b: 'B', nev: '75°' },
  { t: 'pont', p: 'O', nev: 'O', d: 'lb' }, { t: 'pont', p: 'A', nev: 'A', d: 'lj' }, { t: 'pont', p: 'B', nev: 'B', d: 'f' }, { t: 'pont', p: 'C', nev: 'C', d: 'l' }, { t: 'pont', p: 'D', nev: 'D', d: 'b' }]);
const F2b = T.ter({ W: 480, hmax: 480, P: { O, A: [0, 0, 12], B: J(B2[1], B2[0]), T: [0, 0, B2[0]] } }, [
  { t: 'forgas', k: 'f', r: true, prof: [[0, 0], [B2[1], B2[0]], [0, 12]] }, { t: 'lap', p: ['O', 'A', 'B'], fill: 'sarga', szin: 'amber', op: 0.7 }, { t: 'szak', a: 'O', b: 'A', szin: 'red', szagg: true, ki: [1.5, 1.5], w: 4 },
  { t: 'szak', k: 'r', r: true, a: 'T', b: 'B', szin: 'purple', w: 6 }, { t: 'old', k: 'r', r: true, a: 'T', b: 'B', nev: 'r', tav: 24, szin: 'purple' }, { t: 'pont', p: 'O', nev: 'O', d: 'fb', dd: 34 }, { t: 'pont', p: 'A', nev: 'A', d: 'b' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' }, { t: 'old', a: 'A', b: 'B', nev: '12', tav: 26, szin: 'amber' }]);
// 3. három pingponglabda felülnézetben (cm)
const s3 = Math.sqrt(3), M3 = [[-2, 0], [2, 0], [0, 2 * s3]], ki = (p, f, d = 2) => [p[0] + d * Math.cos(f * RAD), p[1] + d * Math.sin(f * RAD)];
const kont = [...ivPontok(M3[0], 2, 150, 270), ...ivPontok(M3[1], 2, 270, 390), ...ivPontok(M3[2], 2, 30, 150)];
const F3 = T.sik({ W: 460, hmax: 440, P: { P: M3[0], Q: M3[1], R: M3[2] } }, [
  { t: 'lap', p: kont, fill: 'szurke', szin: 'ink', op: 0.4 }, { t: 'lap', k: 't', r: true, p: M3, fill: 'sarga', szin: 'amber', op: 0.8 },
  ...[[0, 1, 270], [1, 2, 30], [2, 0, 150]].map(([i, j, f]) => ({ t: 'lap', k: 'g', r: true, p: [M3[i], M3[j], ki(M3[j], f), ki(M3[i], f)], fill: 'zold', szin: 'green', op: 0.6 })),
  ...[[0, 150], [1, 270], [2, 30]].map(([i, f]) => ({ t: 'lap', k: 'c', r: true, p: [M3[i], ...ivPontok(M3[i], 2, f, f + 120)], fill: 'lila', szin: 'purple', op: 0.7 })),
  ...M3.map((c) => ({ t: 'kor', c, sug: 2, szin: 'blue', w: 4 })), { t: 'old', k: 't', r: true, a: M3[0], b: M3[1], nev: '4', tav: 22, d: [-42, 0], szin: 'amber' }, { t: 'old', k: 'g', r: true, a: M3[1], b: [2, -2], nev: '2', tav: -20, szin: 'green' }]);
// 4. gúla: a = 12, mo = 10, m = 8
const G4 = T.szabalyosGula(4, 12, 8);
const F4 = T.ter({ W: 540, hmax: 420, P: { ...G4.P, F: T.koz(G4.P.B, G4.P.C) } }, [T.test(G4), { t: 'lap', k: 'f', r: true, p: ['O', 'F', 'S'], fill: 'zold', szin: 'green', op: 0.6 }, { t: 'lap', k: 'c', r: true, p: ['O', 'C', 'S'], fill: 'lila', szin: 'purple', op: 0.5 },
  { t: 'old', a: 'A', b: 'B', nev: '12', tav: -24, szin: 'blue' }, { t: 'szak', a: 'S', b: 'F', szin: 'green', w: 5 }, { t: 'pont', p: 'O', nev: 'O', d: 'lb' }, { t: 'pont', p: 'S', nev: 'S', d: 'f' }]);
const F4b = T.sik({ W: 480, hmax: 440, P: { S: [0, 8], M: [0, 0], C: [6 * Math.SQRT2, 0], D: [-6 * Math.SQRT2, 0], K: [0, -0.5] } }, [
  { t: 'kor', c: 'K', sug: 8.5, fill: 'sarga', szin: 'amber', op: 0.25 }, { t: 'lap', p: ['D', 'C', 'S'], fill: 'lila', szin: 'purple', op: 0.4 }, { t: 'szak', a: 'M', b: 'S', szin: 'red' }, { t: 'old', a: 'M', b: 'S', nev: '8', tav: 24, szin: 'red' }, { t: 'old', a: 'M', b: 'C', nev: '6√2', tav: 24, szin: 'purple' }, { t: 'pont', k: 'k', r: true, p: 'K', nev: 'O', d: 'l', szin: 'red' }, { t: 'szak', k: 'k', r: true, a: 'K', b: 'C', szin: 'red', w: 4 }, { t: 'old', k: 'k', r: true, a: 'K', b: 'C', nev: 'R', tav: -26, szin: 'red' }]);
// fejtörő: a láda átlós metszete (éle 100): nagy gömb r = 50, kicsi r = 13,4
const r5 = 50 * (2 - s3), q2 = Math.SQRT2;
const F5 = T.sik({ W: 580, hmax: 420, P: { K: [50 * q2, 50], k: [r5 * q2, r5], S: [0, 0] } }, [
  { t: 'lap', p: [[0, 0], [100 * q2, 0], [100 * q2, 100], [0, 100]], fill: 'szurke', szin: 'ink', op: 0.25 }, { t: 'kor', c: 'K', sug: 50, fill: 'sarga', szin: 'amber', op: 0.6 }, { t: 'kor', k: 'l', r: true, c: 'k', sug: r5, fill: 'zold', szin: 'green', op: 0.8, w: 4 },
  { t: 'szak', k: 'l', r: true, a: 'S', b: 'K', szin: 'red', w: 4 }, { t: 'old', a: [100 * q2, 0], b: [100 * q2, 100], nev: '100', tav: -26, szin: 'ink' }, { t: 'pont', p: 'K', pr: 6 }, { t: 'tx', k: 'l', r: true, p: 'K', s: '50', d: [-50, 4], szin: 'red', m: 34 }]);
// 5. húrtrapéz: 14, 8, szár 5, magasság 4
const trap = (hossz) => { const L = hossz ? [[0, 0], [4, 3], [4, 11], [0, 14]] : [[0, 3], [4, 0], [4, 14], [0, 11]], P = L.map(([x, z]) => J(x, z));
  return T.ter({ W: 340, hmax: 520 }, [hossz ? { t: 'forgas', k: 'f', r: true, prof: L } : { t: 'forgas', k: 'f', r: true, prof: [[4, 0], [4, 14]] },
    ...(hossz ? [] : [[J(-4, 0), J(0, 3)], [J(-4, 14), J(0, 11)]].map(([a, b]) => ({ t: 'szak', k: 'f', r: true, a, b, szin: 'green', szagg: true, w: 4 }))),
    { t: 'lap', p: P, fill: 'sarga', szin: 'amber', op: 0.75 }, { t: 'szak', a: J(0, -1.5), b: J(0, 15.5), szin: 'red', szagg: true, w: 4 },
    { t: 'old', a: J(4, hossz ? 3 : 0), b: J(4, hossz ? 11 : 14), nev: hossz ? '8' : '14', tav: -26, szin: 'amber' }, { t: 'old', a: J(0, hossz ? 0 : 3), b: J(0, hossz ? 14 : 11), nev: hossz ? '14' : '8', tav: 24, szin: 'red' }]); };
// 6. félgömb alakú tál: R = 15, m = 9
const a6 = Math.asin(0.4) / RAD, viz = ivPontok([0, 0], 15, 180 + a6, 360 - a6);
const F6a = T.sik({ W: 500, hmax: 330, P: { O: [0, 0], M: [0, -6], P: [15 * Math.cos(a6 * RAD), -6] } }, [
  { t: 'lap', p: viz, fill: 'viz', szin: 'cyan', op: 0.7 }, { t: 'iv', c: [0, 0], sug: 15, t1: 180, t2: 360, szin: 'ink', w: 7 }, { t: 'szak', a: [-15, 0], b: [15, 0], szin: 'szurke', szagg: true, w: 3 },
  { t: 'szak', a: 'M', b: [0, -15], szin: 'red' }, { t: 'old', a: [0, -15], b: 'M', nev: '9', tav: 20, szin: 'red' }, { t: 'lap', k: 'h', r: true, p: ['O', 'M', 'P'], fill: 'lila', szin: 'purple', op: 0.6 }, { t: 'old', k: 'h', r: true, a: 'M', b: 'O', nev: '6', tav: 20, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: '15', tav: 24, szin: 'purple' }, { t: 'pont', p: 'O', nev: 'O', d: 'f' }]);
const F6b = T.sik({ W: 500, hmax: 360, P: { O: [0, 0], M: [0, -6], P: [15 * Math.cos(a6 * RAD), -6], Q: [-15 * Math.cos(a6 * RAD), 6], V: [15, 0] } }, [
  { t: 'lap', p: viz, fill: 'viz', szin: 'cyan', op: 0.7 }, { t: 'iv', c: [0, 0], sug: 15, t1: 180 - a6, t2: 360 - a6, szin: 'ink', w: 7 }, { t: 'szak', a: 'Q', b: 'P', szin: 'ink', szagg: true, w: 4 }, { t: 'szak', a: 'O', b: 'V', szin: 'szurke', szagg: true, w: 3 },
  { t: 'szog', c: 'O', a: 'P', b: 'V', nev: 'α', iv: 90, ld: 22 }, { t: 'szak', k: 'h', r: true, a: 'O', b: 'M', szin: 'red' }, { t: 'old', k: 'h', r: true, a: 'M', b: 'O', nev: '6', tav: 20, szin: 'red' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: '15', tav: -24, szin: 'purple' }, { t: 'pont', p: 'O', nev: 'O', d: 'f' }]);
// 7. gömbbe írt henger: R = 10
const F7 = T.sik({ W: 470, hmax: 470, P: { O: [0, 0], M: [0, 6], P: [8, 6] } }, [
  { t: 'kor', c: [0, 0], sug: 10, fill: 'sarga', szin: 'amber', op: 0.25 }, { t: 'lap', p: [[-8, -6], [8, -6], [8, 6], [-8, 6]], fill: 'kek', szin: 'blue', op: 0.35 }, { t: 'lap', k: 'h', r: true, p: ['O', 'M', 'P'], fill: 'lila', szin: 'purple', op: 0.7 },
  { t: 'derek', k: 'h', r: true, c: 'M', a: 'O', b: 'P', m: 20 }, { t: 'old', k: 'h', r: true, a: 'M', b: 'P', nev: 'r', tav: 22, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'M', nev: 'm/2', tav: 22, szin: 'purple' }, { t: 'old', k: 'h', r: true, a: 'O', b: 'P', nev: '10', tav: -26, szin: 'purple' }, { t: 'pont', p: 'O', nev: 'O', d: 'l' }]);

module.exports = {
  id: 'erettsegi_14_4_emelt_gomb_osszetett_testek_feladatmegoldas',
  course: 'Érettségi · Emelt szint · 14. Térgeometria',
  lesson: 'Gömbök és forgástestek – emelt szintű feladatok',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Emelt szintű feladatok jönnek gömbökkel és forgástestekkel: három igazi érettségi feladat 15 pontért, és négy gyakorló feladat.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy 1 méter élű, kocka alakú ládába pont belefér egy 1 méter átmérőjű gömb. Befér-e mellé, valamelyik sarokba egy 22 centis focilabda is úgy, hogy a láda becsukható?',
      show: [{ t: 'emojik', e: ['📦', '⚽'], at: 0.1 }, { t: 'iras', text: '1 m-es láda, 1 m-es gömb, 22 cm-es labda', at: 0.6 }] },
    { say: 'Tippelj! A választ a negyedik feladat után kapod meg. Ha megjelenik ez a jel, állítsd meg a videót, és oldd meg egyedül!',
      show: [{ t: 'emoji', e: '⏸️', at: 0.45 }, { t: 'iras', text: 'Állítsd meg, és oldd meg!', at: 0.65 }] },
    { say: 'Lesz torta a búra alatt, forgatott háromszög, pingponglabdák, és egy megdöntött tál.',
      show: { t: 'temak', cim: '✏️ Mai feladatok', items: [
        { html: 'Henger a félgömbben', szo: 'torta' }, { html: 'Forgástestek', szo: 'forgatott' },
        { html: 'Labdák a dobozban', szo: 'pingponglabdák' }, { html: 'Megdöntött tál', szo: 'megdöntött' }] } },
    { say: 'Papírt, ceruzát elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.1 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 14. Térgeometria · 14.4', title: 'Gömbök és forgástestek – emelt szintű feladatok', steps: [] },
    // 2
    { kicker: '1. feladat', title: 'Torta a búra alatt', steps: [
      KARTYA('Az első 2021 októberéből való, 4 pontért. Egy henger alakú tortát egy 15 centi sugarú, félgömb alakú búra alá teszünk. A torta fedőlapjának köre a félgömbre illeszkedik. Igazold, hogy az m centi magas torta térfogata 225 pi m mínusz pi m a köbön!',
        1, 2, '2021. október · II. rész, 9. b)', 4, 'Egy forgáshenger alakú tortát egy 15 cm sugarú, félgömb alakú védőbúra alatt helyezünk el. A torta a félgömb határoló körének síkján áll, és a torta fedőlapjának határoló köre a félgömbre illeszkedik (az ábra szerint).\nb) Igazolja, hogy az m cm magasságú torta térfogata (köbcentiméterben mérve) 225πm − πm<sup>3</sup>. (0 &lt; m &lt; 15)',
        T.TR('b', F1a, 'henger alakú torta félgömb alakú búra alatt', 480)),
    ] },
    // 3
    { kicker: '1. feladat', title: '1. megoldás: síkmetszet a tengelyen át', steps: [
      { say: 'Vágd el a búrát a tengelyén átmenő síkkal! Félkört kapsz, benne egy téglalapot.', show: [T.TR('m', F1b, 'a tengelymetszet: félkör, benne téglalap', 540), OTLET('tengelymetszet: félkör + téglalap')] },
      { say: 'A középpontot kösd össze a téglalap felső sarkával! Ez a búra sugara, 15 centi. A két befogó a torta sugara és a magassága.',
        show: [cs('m', { mutat: ['h'] }), lev(`${N('r')} + ${N('m')}`, `${N(15)} = 225`, `− ${N('m')}`)] },
      { say: 'Kivonunk m négyzetet: r négyzet egyenlő 225 mínusz m négyzet. A négyzetgyökre nincs is szükség!', show: lev(N('r'), `225 − ${N('m')}`) },
      { say: 'A torta térfogata r négyzet pi m. Az r négyzet helyére beírjuk, amit kaptunk, és felbontjuk a zárójelet. Pontosan a kívánt képlet!', show: [lev('V', `${N('r')}π · m`, '', { uj: true }), lev('', `(225 − ${N('m')})πm`, 'felbontás'), valasz(`V = <b>225πm − π${K('m')}</b> ✓`)] },
      { say: 'A pontozás: az ábra vagy a jelölés 1, a Pitagorasz-tétel 1, a térfogat 2 pont. Igazolásnál a jelöléseket is írd le, mert abból látszik, mi az r!', show: telj(pontok('ábra, jelölés: 1 + Pitagorasz: 1 + térfogat: 2')) },
      { say: 'A folytatását, hogy melyik a legnagyobb ilyen torta, a 10.3-as emelt feladatvideóban deriválással oldottuk meg.', show: telj(sor('indigo', '↺', 'a 9. c) rész (legnagyobb torta): a 10.3-as emelt feladatvideóban')) },
    ] },
    // 4
    { kicker: '2. feladat', title: 'Forgó háromszög', steps: [
      KARTYA('A második 2024 októberéből, 4 pontért. Az OAB egyenlő szárú háromszög szárai 12 centi hosszúak, az O-nál lévő szöge 75 fok. A háromszöget megforgatjuk az OA oldal egyenese körül. Mekkora a forgástest térfogata?',
        2, 2, '2024. október · I. rész, 6. b)', 4, 'Az OAB egyenlőszárú háromszög OA és OB szárai 12 cm hosszúak, AOB szöge 75°. (Az OA szakasz C pontját és az OB szakasz D pontját egy O középpontú, 8 cm sugarú körív köti össze.)\nAz OAB háromszöget megforgatjuk az OA oldal egyenese körül.\nb) Határozza meg az így keletkező forgástest térfogatát!',
        T.TR('a', F2a, 'az OAB háromszög, a 8 cm sugarú körívvel', 420)),
    ] },
    // 5
    { kicker: '2. feladat', title: '2. megoldás: két kúp egyben', steps: [
      { say: 'Az első dolog: a 8 centis körív ide nem kell, az az a) részhez tartozik. A második: állítsd függőlegesre a tengelyt, és tükrözz!',
        show: [T.TR('f', F2b, 'az OAB háromszög, a tengely az OA', 480), cs('f', { mutat: ['f'] }), OTLET('két kúp közös alapkörrel')] },
      { say: 'A közös sugár a B pont távolsága a tengelytől, vagyis a B-hez tartozó magasság. Szinusz 75 fok egyenlő r per 12. Szorzunk 12-vel: az r körülbelül 11,59 centi.',
        show: [cs('f', { mutat: ['r'] }), lev('sin 75°', tort('r', 12), '· 12'), lev('12 · sin 75°', 'r'), lev('11,59 cm', 'r', '', { jel: '≈' })] },
      { say: 'A két kúp térfogatát összeadjuk. A két magasság együtt az OA, 12 centi. Nem kell külön kiszámolnod őket.', show: [lev('V', tort(`${N('r')}π(m₁ + m₂)`, 3), 'két kúp', { uj: true }), lev('', tort(`${N('r')}π · 12`, 3), 'm₁ + m₂ = OA')] },
      { say: 'A térfogat körülbelül 1688 köbcentiméter.', show: valasz('V ≈ <b>1688 cm³</b>') },
      { say: 'Az útmutató 11,6-ra kerekíti a sugarat, és 1691-et kap. Látod, mennyit számít egy korai kerekítés?', show: telj(jegyzet('Az útmutatóban 1691 áll: ott a sugár már 11,6-ra kerekítve. Pontosabb, ha csak a végén kerekítesz.')) },
      { say: 'A pontozás: a magasság 1, a test leírása két kúppal 2, a térfogat 1 pont. Írd le tehát, hogy két kúpból áll a test!', show: telj(pontok('sugár: 1 + két kúp, magasságok összege 12: 2 + térfogat: 1')) },
    ] },
    // 6
    { kicker: '3. feladat', title: 'Három pingponglabda', steps: [
      KARTYA('A harmadik 2020 októberéből, 7 pontért. Egy dobozba három egyforma pingponglabda szorosan fér bele. A doboz hengeres test, az alaplapját három egybevágó körív és három egyenlő szakasz határolja. A labdák átmérője 40 milliméter. A doboz térfogatának hány százalékát töltik ki a labdák?',
        3, 2, '2020. október · I. rész, 4. c)', 7, 'Dóri olyan pingponglabda-készletet vásárolt, amelynek dobozába három egyforma labda – az ábrán látható elrendezésben – szorosan belefér. A doboz hengeres test, melynek alaplapját három egybevágó körív és három egyenlő hosszúságú szakasz határolja. (Az ábrán a dobozt felülnézetből látjuk.)\nc) A doboz térfogatának hány százalékát tölti ki a három pingponglabda, ha a labdák átmérője 40 mm? (A doboz falvastagsága elhanyagolható.)',
        T.TR('p', F3, 'három egymást érintő kör és a doboz alaplapja', 420)),
    ] },
    // 7
    { kicker: '3. feladat', title: '3. megoldás: darabold fel az alaplapot!', steps: [
      { say: 'Számoljunk centiben: a labda sugara 2. Kösd össze a körök középpontját! Mivel a körök érintkeznek, 4 centis szabályos háromszöget kapsz.',
        show: [T.TR('p', F3, 'három egymást érintő kör és a doboz alaplapja', 440), cs('p', { mutat: ['t'] }), lev('háromszög', `${tort(`${N(4)} · √3`, 4)} = 4√3`)] },
      { say: 'A háromszög oldalaira kifelé egy-egy 4-szer 2-es téglalap illeszkedik. Ez háromszor 8, az 24.', show: [cs('p', { mutat: ['g'] }), lev('3 téglalap', '3 · 4 · 2 = 24')] },
      { say: 'A sarkokban körcikkek maradnak. Mekkora a szögük? 360 mínusz 60 mínusz kétszer 90, az 120 fok. A három együtt egy teljes kör: 4 pi.',
        show: [cs('p', { mutat: ['c'] }), lev('3 körcikk', `${N(2)}π = 4π`, '3 · 120° = 360°')] },
      { say: 'Az alapterület körülbelül 43,5 négyzetcentiméter. A doboz magassága egy átmérő, 4 centi, tehát a térfogata körülbelül 174 köbcentiméter.',
        show: [lev('T', '4√3 + 24 + 4π', '≈ 43,5 cm²', { uj: true }), lev('V<sub>doboz</sub>', '43,5 · 4 ≈ 174 cm³')] },
      { say: 'A három labda térfogata háromszor négyharmad 8 pi, az 32 pi, körülbelül 100,5. Ez a doboznak körülbelül 58 százaléka.',
        show: [lev('V<sub>labdák</sub>', `3 · ${tort(4, 3)} · ${K(2)}π = 32π`, '≈ 100,5 cm³', { uj: true }), lev('arány', `${tort('100,5', 174)} ≈ 0,58`), telj(valasz('a labdák a doboz <b>58%</b>-át töltik ki'))] },
      { say: 'A pontozás: a felbontás 2, az alapterület 2, a doboz térfogata, a labdák térfogata és a százalék 1-1 pont.', show: telj(pontok('felbontás: 2 + alapterület: 2 + doboz: 1 + labdák: 1 + 58%: 1')) },
    ] },
    // 8
    { kicker: '4. feladat', title: 'Egy gúla két gömbje', steps: [
      KARTYA('A negyedik gyakorló feladat. Egy szabályos négyoldalú gúla alapéle 12 centi, az oldallapjainak magassága 10 centi. a) Mekkora a gúlába írt gömb sugara? b) Mekkora a gúla köré írt gömb sugara? c) Hol van a köré írt gömb középpontja?',
        4, 2, GY, undefined, 'Egy szabályos négyoldalú gúla alapéle 12 cm, oldallapjainak magassága 10 cm.\na) Mekkora a gúlába írt gömb sugara?\nb) Mekkora a gúla köré írt gömb sugara?\nc) A köré írt gömb középpontja a gúlán belül vagy kívül van?'),
    ] },
    // 9
    { kicker: '4. feladat', title: '4. megoldás: a beírt gömb', steps: [
      { say: 'Először a testmagasság. Az oldalfelezőn átmenő metszetben a befogó 6, az átfogó 10: m négyzet plusz 36 egyenlő 100. Kivonunk 36-ot: m négyzet egyenlő 64, tehát a magasság 8 centi.',
        show: [T.TR('g', F4, 'szabályos négyoldalú gúla, alapéle 12', 540), cs('g', { mutat: ['f'] }), lev(`${N('m')} + ${N(6)}`, N(10), '− 36'), lev(N('m'), '64', '√'), lev('m', '8 cm')] },
      { say: 'A térfogat 144-szer 8 osztva 3-mal, az 384 köbcentiméter.', show: lev('V', `${tort('144 · 8', 3)} = 384 cm³`, '', { uj: true }) },
      { say: 'A felszín az alap, 144, és négyszer 60, összesen 384 négyzetcentiméter. Érdekes, ugyanaz a szám!', show: [lev('A', `144 + 4 · ${tort('12 · 10', 2)}`, '', { uj: true }), lev('', '144 + 240 = 384 cm²')] },
      { say: 'Ró egyenlő háromszor V osztva A-val: háromszor 384 per 384, vagyis 3 centi.', show: [lev('ρ', tort('3 · 384', 384), tort('3V', 'A'), { uj: true }), valasz('a) ρ = <b>3 cm</b>')] },
      { say: 'Ellenőrzés hasonló háromszögekkel: ró per 8 mínusz ró egyenlő 6 per 10. A 3 per 5 tényleg 0,6.', show: telj(ELL(`${tort('ρ', '8 − ρ')} = ${tort(6, 10)}:      ${tort(3, 5)} = 0,6`)) },
    ] },
    // 10
    { kicker: '4. feladat', title: '4. megoldás: a köré írt gömb', steps: [
      { say: 'Most másik metszet kell: a csúcsokon át! Az alap középpontja és egy csúcs távolsága a négyzet átlójának a fele, 6 gyök 2. A négyzete 72.',
        show: [T.TR('k', F4b, 'a gúla átlós metszete a köré írt körben', 470), lev('r₀', `${tort('12√2', 2)} = 6√2`, '( )²'), lev(N('r₀'), '72')] },
      { say: 'A szokásos egyenlet: 72 plusz 8 mínusz R a négyzeten egyenlő R négyzet.', show: lev(`72 + ${N('(8 − R)')}`, N('R'), 'felbontás', { uj: true }) },
      { say: 'Felbontjuk a zárójelet, és az R négyzet kiesik: 72 plusz 64 mínusz 16R egyenlő nulla. Hozzáadunk 16R-t: 136 egyenlő 16R. Osztunk 16-tal, az R 8,5 centi.', show: [lev('72 + 64 − 16R', '0', '+ 16R'), lev('136', '16R', ': 16'), valasz('b) R = <b>8,5 cm</b>')] },
      { say: 'A sugár nagyobb a 8 centis magasságnál. A középpont tehát fél centivel az alaplap alatt, a gúlán kívül van.',
        show: [cs('k', { mutat: ['k'] }), valasz('c) <b>kívül</b>, 0,5 cm-rel az alap alatt')] },
      { say: 'Ezért nem baj, ha 8 mínusz R negatív: négyzetre emeljük. Ne felezd a magasságot, a középpont nem ott van!', show: telj(jegyzet('Ha R &gt; m, a középpont a gúlán kívül van. Az egyenlet akkor is ugyanaz.')) },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: labda a sarokban', steps: [
      { say: 'És itt a videó eleji kérdés! Vágd el a ládát átlósan, két szemközti függőleges élén át! A két gömb középpontja a testátlón van.',
        show: [T.TR('l', F5, 'a láda átlós metszete a nagy gömbbel', 570), cs('l', { mutat: ['l'] }), sor('amber', '💡', 'a középpontok a testátlón vannak')] },
      { say: 'Aki 3 lapot érint, annak a középpontja a saroktól r-szer gyök 3-ra van. A nagynál ez 50 gyök 3, a kicsinél r gyök 3.', show: sor('blue', '•', 'saroktól:   50√3,   illetve   r√3') },
      { say: 'A két gömb érintkezik, ezért a középpontjuk távolsága 50 plusz r. Hozzáadunk r gyök 3-at, és kivonunk 50-et.', show: [lev('50√3 − r√3', '50 + r', '+ r√3,   − 50'), lev('50√3 − 50', 'r√3 + r', 'kiemelés')] },
      { say: 'Mindkét oldalon kiemelünk: 50-szer gyök 3 mínusz 1 egyenlő r-szer gyök 3 plusz 1. Osztunk gyök 3 plusz 1-gyel: az r körülbelül 13,4 centi.', show: [lev('50(√3 − 1)', 'r(√3 + 1)', ': (√3 + 1)'), lev(`50 · ${tort('√3 − 1', '√3 + 1')}`, 'r'), lev('13,4 cm', 'r', '', { jel: '≈' })] },
      { say: 'Az átmérő ennek a kétszerese. A sarokba tehát egy majdnem 27 centis labda is befér. A 22 centis focilabda kényelmesen elfér.', show: telj(valasz('igen: a sarokban <b>26,8 cm</b> átmérőnek is van hely')) },
      { say: 'Miért nem látszik ez a metszeten? Mert a kis gömb a két oldalfalat a metszősíkon kívül érinti. A padlót viszont itt is érinti.', show: telj(jegyzet('Az átlós metszetben a gömb az oldalfalat nem érinti: ezért kell a √3.')) },
    ] },
    // 12
    { kicker: '5. feladat', title: 'Egy trapéz, két forgástest', steps: [
      KARTYA('Az ötödik is gyakorló feladat. Egy húrtrapéz alapjai 14 és 8 centi, a szárai 5 centisek. Megforgatjuk a) a hosszabb, b) a rövidebb alapja körül. Mekkora a két test térfogata és felszíne?',
        5, 3, GY, undefined, 'Egy húrtrapéz alapjai 14 cm és 8 cm, szárai 5 cm hosszúak. A trapézt megforgatjuk\na) a hosszabb alapja körül;\nb) a rövidebb alapja körül.\nMekkora a két forgástest térfogata és felszíne?'),
    ] },
    // 13
    { kicker: '5. feladat', title: '5. megoldás: a hosszabb alap körül', steps: [
      { say: 'A két alap különbségének a fele 3, a szár 5. Pitagorasz-tétellel m négyzet egyenlő 25 mínusz 9, az 16. Gyököt vonunk: a trapéz magassága 4 centi.',
        show: [T.TR('a', trap(true), 'a trapéz, a tengely a 14 cm-es alap', 340), lev(N('m'), `${N(5)} − ${N(3)} = 16`, '√'), lev('m', '4 cm')] },
      { say: 'Tükrözd a tengelyre! Középen egy 8 magas henger, a két végén egy-egy 3 magas kúp. A sugár mindenhol 4.', show: [cs('a', { mutat: ['f'] }), sor('blue', '•', 'henger (8) + 2 kúp (3),   r = 4')] },
      { say: 'A térfogat 16-szor 8 pi, az 128 pi, plusz a két kúp, kétszer 16 pi, az 32 pi. Összesen 160 pi.', show: [lev('V', `${N(4)}π · 8 + 2 · ${tort(`${N(4)}π · 3`, 3)}`, 'henger + 2 kúp'), lev('', '128π + 32π = 160π')] },
      { say: 'A felszín a henger palástja, 64 pi, és a két kúppalást, kétszer 20 pi. Összesen 104 pi.', show: [lev('A', '2 · 4π · 8 + 2 · 4π · 5', '3 palást', { uj: true }), lev('', '64π + 40π = 104π')] },
      { say: 'Az a) válasz tehát 160 pi és 104 pi. Körlap itt sincs, mind a test belsejében van.', show: telj(valasz('a) V = 160π ≈ <b>502,7 cm³</b>,      A = 104π ≈ <b>326,7 cm²</b>')) },
    ] },
    // 14
    { kicker: '5. feladat', title: '5. megoldás: a rövidebb alap körül', steps: [
      { say: 'Most a 8 centis alap a tengely. A test egy 14 magas henger, a két végén befelé egy-egy kúp alakú mélyedéssel.',
        show: [T.TR('b', trap(false), 'a trapéz, a tengely a 8 cm-es alap', 340), cs('b', { mutat: ['f'] }), sor('blue', '•', 'henger (14) − 2 kúp (3),   r = 4')] },
      { say: 'A térfogat 16-szor 14 pi, az 224 pi, mínusz 32 pi. Ez 192 pi.', show: [lev('V', `${N(4)}π · 14 − 2 · ${tort(`${N(4)}π · 3`, 3)}`, 'henger − 2 kúp'), lev('', '224π − 32π = 192π')] },
      { say: 'A felszín a henger palástja, 2-szer 4-szer 14 pi, az 112 pi, és hozzá a két belső kúppalást, 40 pi. Összesen 152 pi.', show: [lev('A', '2 · 4π · 14 + 2 · 4π · 5', '3 palást', { uj: true }), lev('', '112π + 40π = 152π')] },
      { say: 'Kivájásnál tehát a térfogatból kivonod, a felszínhez hozzáadod.', show: telj(valasz('b) V = 192π ≈ <b>603,2 cm³</b>,      A = 152π ≈ <b>477,5 cm²</b>')) },
      { say: 'Ha 144 pi lett a felszíned, két körlapot számoltál a mélyedések helyett. De ott már nincs lap, csak lyuk!', show: telj(jegyzet('144π? Ez a tömör henger felszíne. A körlapok helyén kúppalást van!')) },
    ] },
    // 15
    { kicker: '6. feladat', title: 'Megdöntött tál', steps: [
      KARTYA('A hatodik gyakorló feladat. Egy félgömb alakú tál belső sugara 15 centi, a közepén 9 centi mély a víz. a) Hány liter víz van benne? b) Hány fokkal döntheted meg, mielőtt kifolyna belőle a víz?',
        6, 3, GY, undefined, 'Egy félgömb alakú tál belső sugara 15 cm. A vízszintesen álló tálban a víz a közepén 9 cm mély.\na) Hány liter víz van a tálban?\nb) Legfeljebb hány fokkal lehet a tálat megdönteni, hogy ne folyjon ki belőle víz?'),
    ] },
    // 16
    { kicker: '6. feladat', title: '6. megoldás: gömbszelet és egy szinusz', steps: [
      { say: 'A víz alakja gömbszelet: a gömb sugara 15, a szelet magassága 9 centi. A képlet a függvénytáblázatból jön.',
        show: [T.TR('t', F6a, 'a tál metszete, benne 9 cm mély víz', 490), lev('V', `${tort(`π · ${N(9)}`, 3)} · (45 − 9)`, '3R − m = 45 − 9')] },
      { say: '27 pi szer 36, az 972 pi, körülbelül 3054 köbcentiméter. Ez körülbelül 3,05 liter.', show: [lev('', '27π · 36'), lev('', '972π'), lev('', '3054 cm³', ': 1000', { jel: '≈' }), valasz('a) V ≈ <b>3,05 liter</b>')] },
      { say: 'A víz szintje a középpont alatt 15 mínusz 9, azaz 6 centivel van. Ezt jegyezd meg, mindjárt kell!', show: [cs('t', { mutat: ['h'] }), sor('purple', '•', 'O a vízszint fölött: 15 − 9 = 6 cm')] },
      { say: 'Hihető ez? A teli tál félgömb lenne, több mint 7 liter. A víz ennek kicsit kevesebb mint a fele.', show: telj(ELL(`teli tál: ${tort(2, 3)} · ${K(15)} · π ≈ 7069 cm³,   tehát 3054 cm³ hihető`)) },
    ] },
    // 17
    { kicker: '6. feladat', title: '6. megoldás: mikor folyik ki?', steps: [
      { say: 'A kulcsötlet: ha döntöd a tálat, a gömb középpontja a helyén marad, és a víz ugyanaz a gömbszelet. Tehát a vízszint továbbra is 6 centivel van a középpont alatt.',
        show: [T.TR('d', F6b, 'a megdöntött tál, a víz a peremig ér', 490), OTLET('a vízszint 6 cm-rel O alatt marad')] },
      { say: 'Akkor folyik ki, amikor a perem legalsó pontja leér a vízszintig. A perem az O-tól 15 centire van.', show: [cs('d', { mutat: ['h'] }), lev('sin α', `${tort(6, 15)} = 0,4`)] },
      { say: 'Alfa körülbelül 23,6 fok.', show: valasz('b) α ≈ <b>23,6°</b>') },
      { say: 'Próba a két szélső esettel. Teli tálnál a szinusz 0, tehát azonnal kifolyik. Alig egy kis víznél közel 90 fok. Hihető.', show: telj(ELL('teli tál: sin α = 0 ⟶ 0°;      majdnem üres: sin α ≈ 1 ⟶ majdnem 90°')) },
      { say: 'A tipikus hiba, hogy a szöget a víz felszínének sugarából számolják. Rajzold le a megdöntött tálat is!', show: telj(jegyzet('Rajzold le a <b>megdöntött</b> tálat is: a víz felszíne vízszintes marad!')) },
    ] },
    // 18
    { kicker: '7. feladat', title: 'A legnagyobb palást', steps: [
      KARTYA('A hetedik a legszebb. Egy 10 centi sugarú gömbbe hengert írunk. a) Mekkora lehet legfeljebb a henger palástja? b) Hányad része ez a gömb felszínének?',
        7, 3, GY, undefined, 'Egy 10 cm sugarú gömbbe forgáshengert írunk (az alapkörök a gömbfelületen vannak).\na) Legfeljebb mekkora lehet a henger palástjának területe, és mekkora ekkor a henger sugara és magassága?\nb) Hányad része ez a gömb felszínének?'),
    ] },
    // 19
    { kicker: '7. feladat', title: '7. megoldás: a) derivált nélkül', steps: [
      { say: 'A tengelymetszetből: r négyzet plusz m fele a négyzeten egyenlő 100. Legyen x az m fele!',
        show: [T.TR('h', F7, 'a gömb és a beírt henger tengelymetszete', 460), cs('h', { mutat: ['h'] }), lev(`${N('r')} + ${N('x')}`, `${N(10)} = 100`, `x = ${tort('m', 2)}`)] },
      { say: 'A palást 2 r pi m. Az m helyére 2x-et írunk, így 4 pi szer r x. Ezt kell a lehető legnagyobbra vinni.', show: [lev('P', '2rπ · m', 'm = 2x', { uj: true }), lev('', '4π · rx')] },
      { say: 'Két négyzet összege adott, a szorzat a kérdés. A számtani és mértani közép: 2rx legfeljebb r négyzet plusz x négyzet, vagyis 100. Osztunk 2-vel: az rx legfeljebb 50.',
        show: [lev('2rx', `${N('r')} + ${N('x')}`, 'mértani ≤ számtani közép', { jel: '≤', uj: true }), lev('2rx', '100', ': 2', { jel: '≤' }), lev('rx', '50', '· 4π', { jel: '≤' })] },
      { say: 'Szorzunk 4 pivel: a palást legfeljebb 200 pi, körülbelül 628,3 négyzetcentiméter.', show: [lev('4π · rx', '200π', '', { jel: '≤' }), valasz('a) P ≤ 200π ≈ <b>628,3 cm²</b>')] },
    ] },
    // 20
    { kicker: '7. feladat', title: '7. megoldás: elérhető-e, és hányad rész?', steps: [
      { say: 'Egyenlőség akkor van, ha r egyenlő x. Ezt ki kell mondani, különben nem tudjuk, hogy a felső korlát el is érhető!',
        show: [T.TR('h', F7, 'a gömb és a beírt henger tengelymetszete', 460), cs('h', { mutat: ['h'] }), OTLET('egyenlőség: r = x (a metszet négyzet)')] },
      { say: 'Az x helyére r-t írunk: 2r négyzet egyenlő 100. Osztunk 2-vel, és gyököt vonunk: az r gyök 50, körülbelül 7,07 centi. A magasság ennek a kétszerese, 14,14 centi.',
        show: [lev(`${N('r')} + ${N('r')}`, '100', ': 2'), lev(N('r'), '50', '√'), lev('r', '√50 ≈ <b>7,07 cm</b>'), lev('m', '2r ≈ <b>14,14 cm</b>')] },
      { say: 'b) A gömb felszíne 4-szer 10 a négyzeten pi, vagyis 400 pi. A legnagyobb palást tehát 200 pi per 400 pi, pontosan a fele. Ez bármekkora gömbre igaz.', show: [lev('A<sub>gömb</sub>', `4 · ${N(10)}π = 400π`, '', { uj: true }), lev('P : A<sub>gömb</sub>', `${tort('200π', '400π')} = ${tort(1, 2)}`), telj(valasz('b) <b>a fele</b>'))] },
    ] },
    // 21
    { kicker: 'Zárás', title: 'Összegzés és házi kihívás', steps: [
      { say: 'Mit vigyél magaddal? Beírt gömb: metszet az oldalfelezőkön át. Köré írt gömb: metszet a csúcsokon át. Forgástest: tükrözz. Folyadék: a vízszint távolsága a középponttól.',
        show: kiemelt('purple', 'A négy fő eszköz', 'beírt: oldalfelezőkön át   ·   köré írt: csúcsokon át\nforgástest: tükrözés   ·   folyadék: távolság a középponttól') },
      { say: 'Jöjjön a házi kihívás! Az asztalon három egyforma, 4 centi sugarú narancs áll úgy, hogy páronként érintik egymást. A tetejükre, a közepükre teszel egy negyediket. Milyen magas a kupac?',
        show: { t: 'feladat', cim: '🏠 Házi kihívás', n: 0, szint: 3, forras: GY, html: 'Az asztalon három egyforma, 4 cm sugarú, gömb alakú narancs áll úgy, hogy páronként érintik egymást. A tetejükre középre egy ugyanekkora negyediket teszünk, amely mindhármat érinti.\nMilyen magas a kupac?' } },
      { say: 'Segítség: a négy középpont szabályos tetraédert alkot. És ne feledd: alul is, felül is van még egy sugár!', show: jegyzet('Tipp: a középpontok 8 cm élű szabályos tetraédert alkotnak.') },
      { say: 'Ha eddig eljutottál, a térgeometria emelt szinten is megvan. Ügyes voltál, szia!', show: eredmeny('Megvan a térgeometria emelt szinten is! 💪') },
    ] },
  ],
};
