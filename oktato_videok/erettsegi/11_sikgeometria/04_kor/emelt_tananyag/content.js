// Érettségi · Emelt szint · 11. Síkgeometria · 11.4 Kör: Thalész-tétel, kerületi szög, körcikk · EMELT SZINTŰ TANANYAG
// Forrás: skillup-academy …/graduation/topics/11-sikgeometria/04-kor (theory.tsx, examples.tsx); weboldal-kulcs: e-kor.
// Csak elmélet és kidolgozott minták; a hivatalos érettségi feladatok (2022. okt. 1. c), 2026. máj. 8. a), 9. a)) a párjában vannak: ../emelt_feladatmegoldas.
// Visszautalás: a középszintű anyag – 11.4 (tananyag); húrnégyszög és érintőnégyszög – 11.3 E; szinusztétel – 12.
// Az 1. dia a kamerás bevezető (01.mp4), a hangfájlok: 02 … 17. Ábrák: ../abrak114.js (rajz).
const { sor, kiemelt, jegyzet, eredmeny, valasz, cs, tort, SZUNET, lev } = require('../../../../engine/elemek');
const A = require('../../../../engine/abrak');
const K = require('../abrak114');
// széles levezetés: a bal (és ha kell, a jobb) hasáb minden sorban ugyanakkora, így az egyenlőségjelek egymás alatt maradnak
const SZ = (w, wj) => (b, j, muv, o) => lev(`<span style="display:inline-block;min-width:${w}px;white-space:nowrap">${b}</span>`, wj ? `<span style="display:inline-block;min-width:${wj}px;white-space:nowrap">${j}</span>` : j, muv, o);

const telj = (e) => ({ ...e, teljes: true });
const N = (x) => `${x}<sup>2</sup>`;
const CM2 = 'cm<sup>2</sup>';
const GR = (id, o, L, leiras, w = 540) => ({ ...A.abra(id, K.rajz({ ...o, W: w }, L), leiras), bal: true, w });
const p = K.polar, O = [0, 0];
const KOR = { t: 'kor', c: O, r: 5, szin: 'blue' };
const BB = [-6.3, 6.3, -6.5, 6.5];

// ---- 4–6. dia: a tétel bizonyításának három esete ----
const E1 = GR('b', { bb: BB, P: { O, C: p(O, 5, 110), A: p(O, 5, 290), B: p(O, 5, 10) } }, [
  KOR, { t: 'pont', p: 'O', nev: 'O', d: 'b' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'A', nev: 'A', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' },
  { t: 'szak', a: 'C', b: 'A', szin: 'amber' }, { t: 'szak', a: 'C', b: 'B', szin: 'amber' },
  { t: 'szog', c: 'C', a: 'A', b: 'B', r: 70, nev: 'α', szin: 'amber' },
  { k: 'ob', r: true, t: 'szak', a: 'O', b: 'B', szin: 'red' }, { k: 'ob', r: true, t: 'vonas', a: 'O', b: 'C' }, { k: 'ob', r: true, t: 'vonas', a: 'O', b: 'B' },
  { k: 'ab', r: true, t: 'szog', c: 'B', a: 'C', b: 'O', r: 70, nev: 'α', szin: 'amber' },
  { k: 'be', r: true, t: 'szog', c: 'O', a: 'A', b: 'B', r: 46, nev: 'β', szin: 'purple' },
], '1. eset: a középpont a kerületi szög egyik szárán', 520);

const E2 = GR('b', { bb: BB, P: { O, C: p(O, 5, 100), A: p(O, 5, 220), B: p(O, 5, 330), D: p(O, 5, 280) } }, [
  KOR, { t: 'pont', p: 'O', nev: 'O', d: 'fj' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'A', nev: 'A', d: 'lb' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' },
  { t: 'szak', a: 'C', b: 'A', szin: 'amber' }, { t: 'szak', a: 'C', b: 'B', szin: 'amber' }, { t: 'szak', a: 'O', b: 'A', szin: 'purple' }, { t: 'szak', a: 'O', b: 'B', szin: 'purple' },
  { k: 'cd', r: true, t: 'szak', a: 'C', b: 'D', szin: 'red', szagg: true }, { k: 'cd', r: true, t: 'pont', p: 'D', nev: 'D', d: 'l', szin: 'red' },
  { k: 'a12', r: true, t: 'szog', c: 'C', a: 'A', b: 'D', r: 90, nev: 'α₁', szin: 'amber', ld: 24 }, { k: 'a12', r: true, t: 'szog', c: 'C', a: 'D', b: 'B', r: 70, nev: 'α₂', szin: 'green', ld: 24 },
  { k: 'b12', r: true, t: 'szog', c: 'O', a: 'A', b: 'D', r: 50, nev: 'β₁', szin: 'amber', ld: 24 }, { k: 'b12', r: true, t: 'szog', c: 'O', a: 'D', b: 'B', r: 50, nev: 'β₂', szin: 'green', ld: 24 },
], '2. eset: a középpont a kerületi szög belsejében, behúzva a CD átmérő', 520);

const E3 = GR('b', { bb: BB, P: { O, C: p(O, 5, 100), A: p(O, 5, 300), B: p(O, 5, 350), D: p(O, 5, 280) } }, [
  KOR, { t: 'pont', p: 'O', nev: 'O', d: 'b' }, { t: 'pont', p: 'C', nev: 'C', d: 'f' }, { t: 'pont', p: 'A', nev: 'A', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' },
  { t: 'szak', a: 'C', b: 'A', szin: 'amber' }, { t: 'szak', a: 'C', b: 'B', szin: 'amber' }, { t: 'szak', a: 'O', b: 'A', szin: 'purple' }, { t: 'szak', a: 'O', b: 'B', szin: 'purple' },
  { t: 'szog', c: 'C', a: 'A', b: 'B', r: 120, nev: 'α', szin: 'amber', ld: 20 },
  { k: 'cd', r: true, t: 'szak', a: 'C', b: 'D', szin: 'red', szagg: true }, { k: 'cd', r: true, t: 'pont', p: 'D', nev: 'D', d: 'lb', szin: 'red' },
  { k: 'cd', r: true, t: 'szog', c: 'O', a: 'D', b: 'B', r: 36, nev: 'β₁', szin: 'green', ld: 22 }, { k: 'cd', r: true, t: 'szog', c: 'O', a: 'D', b: 'A', r: 70, nev: 'β₂', szin: 'red', ld: 20 },
], '3. eset: a középpont a kerületi szögön kívül, behúzva a CD átmérő', 520);

// ---- 7. dia: húrnégyszög ----
const E4 = GR('h', { bb: BB, P: { O, A: p(O, 5, 100), B: p(O, 5, 210), C: p(O, 5, 270), D: p(O, 5, 330) } }, [
  KOR, { t: 'sokszog', p: ['A', 'B', 'C', 'D'], fill: 'kek', op: 0.25, szin: 'blue' },
  { t: 'pont', p: 'A', nev: 'A', d: 'f' }, { t: 'pont', p: 'B', nev: 'B', d: 'b' }, { t: 'pont', p: 'C', nev: 'C', d: 'l' }, { t: 'pont', p: 'D', nev: 'D', d: 'j' }, { t: 'pont', p: 'O', nev: 'O', d: 'fj' },
  { t: 'szog', c: 'A', a: 'B', b: 'D', r: 60, nev: 'α', szin: 'amber' }, { t: 'szog', c: 'C', a: 'D', b: 'B', r: 34, nev: 'γ', szin: 'green', ld: 22 },
  { k: 'k1', r: true, t: 'szak', a: 'O', b: 'B', szin: 'purple' }, { k: 'k1', r: true, t: 'szak', a: 'O', b: 'D', szin: 'purple' },
  { k: 'k1', r: true, t: 'szog', c: 'O', a: 'B', b: 'D', r: 40, nev: '2α', szin: 'purple', ld: 22 },
  { k: 'k2', r: true, t: 'szog', c: 'O', a: 'B', b: 'D', r: 64, nev: '2γ', szin: 'green', nagy: true, ld: 22 },
], 'húrnégyszög a körben, a BD húrhoz tartozó két középponti szög', 520);

// ---- 8–9. dia: érintőszárú kerületi szög ----
const TA = [0, -5], TB = p(O, 5, 6), TC = p(O, 5, 136);
const E5 = GR('e', { bb: [-7.4, 7.4, -6.9, 6.3], P: { O, A: TA, B: TB, C: TC, E1: [6.5, -5], E2: [-6.5, -5] } }, [
  KOR, { t: 'szak', a: 'E2', b: 'E1', szin: 'ink' }, { t: 'tx', p: 'E1', s: 'e', d: [16, -22] },
  { t: 'pont', p: 'A', nev: 'A', d: 'l' }, { t: 'pont', p: 'B', nev: 'B', d: 'j' },
  { t: 'szak', a: 'A', b: 'B', szin: 'amber' },
  { k: 'te', r: true, t: 'szog', c: 'A', a: 'E1', b: 'B', r: 74, nev: '48°', szin: 'amber' },
  { k: 'oa', r: true, t: 'szak', a: 'O', b: 'A', szin: 'red' }, { k: 'oa', r: true, t: 'derek', c: 'A', a: 'O', b: 'E1' }, { k: 'oa', r: true, t: 'pont', p: 'O', nev: 'O', d: 'b' },
  { k: 'oa', r: true, t: 'szak', a: 'O', b: 'B', szin: 'red' },
  { k: 'osz', r: true, t: 'szog', c: 'O', a: 'A', b: 'B', r: 40, nev: '96°', szin: 'purple', ld: 26 },
  { k: 'c', r: true, t: 'szak', a: 'C', b: 'A', szin: 'green' }, { k: 'c', r: true, t: 'szak', a: 'C', b: 'B', szin: 'green' }, { k: 'c', r: true, t: 'pont', p: 'C', nev: 'C', d: 'fb' },
  { k: 'c', r: true, t: 'szog', c: 'C', a: 'A', b: 'B', r: 60, nev: '48°', szin: 'amber' },
  { k: 'c2', r: true, t: 'szog', c: 'A', a: 'C', b: 'E2', r: 56, nev: '67°', szin: 'green' },
  { k: 'c3', r: true, t: 'szog', c: 'B', a: 'A', b: 'C', r: 60, nev: '67°', szin: 'green' }, { k: 'c3', r: true, t: 'szog', c: 'A', a: 'B', b: 'C', r: 50, nev: '65°', szin: 'blue', ld: 22 },
], 'kör, az A pontban húzott érintő és az AB húr szöge', 560);

// ---- 10–12. dia: látószögkörív (AB = 6, α = 60°) ----
const S3 = Math.sqrt(3), LP = { A: [-3, 0], B: [3, 0], O1: [0, S3], O2: [0, -S3], P1: p([0, S3], 2 * S3, 60), P2: p([0, S3], 2 * S3, 128), Q: p([0, -S3], 2 * S3, 236),
  E: [-3 + 2.6 * 0.5, -2.6 * S3 / 2], M: [-3 + 5 * S3 / 2, 2.5] };
const LATO = (id, hajo) => GR(id, { bb: [-5.4, 5.4, -5.9, 6.1], P: LP }, [
  { t: 'szak', a: 'A', b: 'B', szin: 'ink', w: 6 },
  { t: 'pont', p: 'A', nev: hajo ? 'A 🗼' : 'A', d: 'b', dd: hajo ? 54 : 34 }, { t: 'pont', p: 'B', nev: hajo ? '🗼 B' : 'B', d: 'j', dd: hajo ? 54 : 34 },
  ...(hajo ? [] : [
    { k: 'e', r: true, t: 'szak', a: 'A', b: 'E', ki: [0.8, 0.6], szin: 'cyan' }, { k: 'e', r: true, t: 'szog', c: 'A', a: 'B', b: 'E', r: 54, nev: '60°', szin: 'cyan' },
    { k: 'e', r: true, t: 'tx', p: 'E', s: 'e', d: [26, 8], szin: 'cyan' },
    { k: 'mer', r: true, t: 'szak', a: 'A', b: 'M', szin: 'purple', szagg: true }, { k: 'mer', r: true, t: 'derek', c: 'A', a: 'M', b: 'E' },
    { k: 'fel', r: true, t: 'szak', a: [0, -5.6], b: [0, 5.8], szin: 'green', szagg: true }, { k: 'fel', r: true, t: 'vonas', a: 'A', b: [0, 0] }, { k: 'fel', r: true, t: 'vonas', a: [0, 0], b: 'B' },
  ]),
  { k: 'o1', r: !hajo || false, t: 'pont', p: 'O1', nev: 'O₁', d: 'fb', szin: 'red' },
  { k: 'iv1', r: !hajo, t: 'iv', c: 'O1', r: 2 * S3, t1: 330, t2: 210, szin: 'red', w: 7 },
  { k: 'iv2', r: true, t: 'iv', c: 'O2', r: 2 * S3, t1: 150, t2: 30, szin: 'red', w: 7, szagg: '16 10' }, { k: 'iv2', r: true, t: 'pont', p: 'O2', nev: 'O₂', d: 'lb', szin: 'red' },
  { k: 'p', r: true, t: 'szak', a: 'P1', b: 'A', szin: 'amber', w: 4 }, { k: 'p', r: true, t: 'szak', a: 'P1', b: 'B', szin: 'amber', w: 4 },
  { k: 'p', r: true, t: 'szog', c: 'P1', a: 'A', b: 'B', r: 48, nev: '60°', szin: 'amber', ld: 26 }, { k: 'p', r: true, t: 'pont', p: 'P1', nev: hajo ? '🚢' : 'P', d: 'fj', dd: hajo ? 44 : 34, m: hajo ? 50 : 38 },
  { k: 'p2', r: true, t: 'szak', a: 'P2', b: 'A', szin: 'amber', w: 4 }, { k: 'p2', r: true, t: 'szak', a: 'P2', b: 'B', szin: 'amber', w: 4 },
  { k: 'p2', r: true, t: 'szog', c: 'P2', a: 'A', b: 'B', r: 48, nev: '60°', szin: 'amber', ld: 26 }, { k: 'p2', r: true, t: 'pont', p: 'P2', nev: hajo ? '🚢' : 'P′', d: 'fb', dd: hajo ? 44 : 34, m: hajo ? 50 : 38 },
  { k: 'q', r: true, t: 'szak', a: 'Q', b: 'A', szin: 'amber', w: 4 }, { k: 'q', r: true, t: 'szak', a: 'Q', b: 'B', szin: 'amber', w: 4 },
  { k: 'q', r: true, t: 'szog', c: 'Q', a: 'A', b: 'B', r: 48, nev: '60°', szin: 'amber', ld: 26 }, { k: 'q', r: true, t: 'pont', p: 'Q', nev: hajo ? '🚢' : 'P″', d: 'lb', dd: hajo ? 44 : 34, m: hajo ? 50 : 38 },
], hajo ? 'két világítótorony, a hajó a 60 fokos látószögköríven' : 'az AB szakasz 60 fokos látószögkörívének szerkesztése', 560);

// ---- 14. dia: két kör, közös külső érintő (R = 9, r = 4) ----
const th = Math.acos(5 / 13) * 180 / Math.PI, n = p(O, 1, th);
const KK = { O1: O, O2: [13, 0], A: p(O, 9, th), B: [13 + 4 * n[0], 4 * n[1]], H: p(O, 5, th), E: [9, 0] };
const E6 = GR('k', { bb: [-9.8, 18.2, -9.8, 11.4], P: KK }, [
  { t: 'kor', c: 'O1', r: 9, szin: 'blue' }, { t: 'kor', c: 'O2', r: 4, szin: 'green' },
  { t: 'pont', p: 'O1', nev: 'O₁', d: 'lb' }, { t: 'pont', p: 'O2', nev: 'O₂', d: 'lj' },
  { k: 'c', r: true, t: 'szak', a: 'O1', b: 'O2', szin: 'ink' }, { k: 'c', r: true, t: 'pont', p: 'E', nev: 'E', d: 'lj', szin: 'red' }, { k: 'c', r: true, t: 'tx', p: [6.5, 0], s: '9 + 4 = 13', d: [0, 28], m: 30 },
  { k: 't', r: true, t: 'szak', a: 'A', b: 'B', ki: [2, 2], szin: 'amber' }, { k: 't', r: true, t: 'pont', p: 'A', nev: 'A', d: 'f' }, { k: 't', r: true, t: 'pont', p: 'B', nev: 'B', d: 'fj' },
  { k: 'r', r: true, t: 'szak', a: 'O1', b: 'A', szin: 'blue' }, { k: 'r', r: true, t: 'derek', c: 'A', a: 'O1', b: 'B' },
  { k: 'r', r: true, t: 'szak', a: 'O2', b: 'B', szin: 'green' }, { k: 'r', r: true, t: 'derek', c: 'B', a: 'O2', b: 'A' },
  { k: 'seg', r: true, t: 'szak', a: 'O2', b: 'H', szin: 'purple', szagg: true }, { k: 'seg', r: true, t: 'pont', p: 'H', nev: 'H', d: 'b', szin: 'purple' },
  { k: 'seg', r: true, t: 'derek', c: 'H', a: 'O1', b: 'O2' }, { k: 'seg', r: true, t: 'tx', p: K.kozep(O, KK.H), s: '5', d: [-24, 0], szin: 'purple' },
  { k: 'seg', r: true, t: 'tx', p: K.kozep(KK.H, KK.O2), s: 't', d: [8, -24], szin: 'purple' },
], 'két kívülről érintkező kör, közös külső érintővel és a derékszögű trapézzal', 600);

// ---- 15. dia: körszelet (r = 10, húr 10√2) ----
const E7 = GR('s', { bb: [-11.6, 11.6, -11.6, 11.8], P: { O, A: p(O, 10, 45), B: p(O, 10, 135) } }, [
  { k: 'nagy', r: true, t: 'szelet', c: O, r: 10, t1: 135, t2: 45, fill: 'kek', szin: 'blue', op: 0.45 },
  { t: 'kor', c: O, r: 10, szin: 'blue' },
  { t: 'pont', p: 'O', nev: 'O', d: 'l' }, { t: 'pont', p: 'A', nev: 'A', d: 'j' }, { t: 'pont', p: 'B', nev: 'B', d: 'b' },
  { t: 'szak', a: 'O', b: 'A', szin: 'red' }, { t: 'szak', a: 'O', b: 'B', szin: 'red' }, { t: 'szak', a: 'A', b: 'B', szin: 'purple' },
  { t: 'tx', p: [0, 7.07], s: '10√2', d: [0, 24], szin: 'purple' }, { t: 'tx', p: p(O, 5, 45), s: '10', d: [24, 6], szin: 'red' },
  { k: 'szog', r: true, t: 'derek', c: 'O', a: 'A', b: 'B', m: 28 },
  { k: 'kis', r: true, t: 'szelet', c: O, r: 10, t1: 45, t2: 135, fill: 'piros', szin: 'red' },
], 'kör, a 10 gyök 2 hosszú húr két körszeletre vágja', 480);

module.exports = {
  id: 'erettsegi_11_4_emelt_kor',
  course: 'Érettségi · Emelt szint · 11. Síkgeometria',
  lesson: 'Kör: Thalész-tétel, kerületi szög, körcikk',
  theme: 'purple',
  bevezeto: [
    { say: 'Szia! István vagyok, matematikatanár. Ma emelt szinten folytatjuk a kört: bizonyítás, érintőszárú szög, látószögkörív és két kör.',
      show: { t: 'nev', at: 0.1 } },
    { say: 'Itt a fejtörő! Egy hajó kapitánya a parton két világítótornyot lát, és a két torony között pontosan 60 fokos szöget mér. Hol lehet a hajó? Egyetlen pontban? Egy egyenesen? Vagy valahol máshol?',
      show: [{ t: 'emoji', e: '🚢', at: 0.15 }, { t: 'iras', text: '∠ = 60° a két torony között: hol a hajó?', at: 0.45 }, { t: 'jel', text: '?', at: 0.88 }] },
    { say: 'A választ a videó közben megkapod, egy szerkesztéssel együtt.',
      show: [{ t: 'emoji', e: '🧭', at: 0.05 }, { t: 'cimke', html: '🔍 A válasz a videóban!', at: 0.4 }] },
    { say: 'A témák: a kerületi szögek tételének bizonyítása, az érintőszárú kerületi szög, a látószögkörív, két kör helyzete és a körszelet.',
      show: { t: 'temak', cim: '📋 Mai témák', items: [
        { html: 'A tétel bizonyítása', szo: 'bizonyítása' }, { html: 'Érintőszárú kerületi szög', szo: 'érintőszárú' },
        { html: 'Látószögkörív', szo: 'látószögkörív' }, { html: 'Két kör, körszelet', szo: 'körszelet' }] } },
    { say: 'Papírt, ceruzát, körzőt elő, és kezdjük!', show: [{ t: 'emojik', e: ['📓', '✏️'], at: 0.05 }, { t: 'csillogas', text: 'Kezdjük! 🚀', at: 0.5 }] },
  ],
  slides: [
    // 1
    { kamera: true, kicker: 'Érettségi · Emelt szint · 11.4', title: 'Kör: Thalész-tétel, kerületi szög, körcikk', steps: [] },
    // 2
    { kicker: 'Emelt szinten', title: 'Mit kérnek emelt szinten?', steps: [
      { say: 'Emelt szinten a középszintű anyag mind kell: Thalész-tétel, a kerületi szög a középponti fele, körív, körcikk, körgyűrű. Ha ez még bizonytalan, nézd meg előbb a középszintű videót!',
        show: sor('blue', '↺', `középszint: Thalész · kerületi = középponti : 2 · i = 2rπ · ${tort('α', '360°')} · π(${N('R')} − ${N('r')})`) },
      { say: 'Az írásbelin a kör 2020 és 2026 között hat emelt feladatsorban szerepelt. Köré írt kör koordinátákkal, körgyűrűcikk, körszelet egy akvárium alaplapján, és sokszor egy összetett terület része.',
        show: kiemelt('purple', 'Az írásbelin', '6 / 13 emelt feladatsorban: köré írt kör, körgyűrűcikk, körszelet, összetett síkidom.') },
      { say: 'A szóbelin klasszikus tétel a kerületi és középponti szögek tétele, három esetes bizonyítással. Ezzel kezdünk.',
        show: sor('purple', '1', 'szóbeli tétel: a kerületi és középponti szögek tétele <b>bizonyítással</b>') },
      { say: 'Új fogalmak jönnek: az érintőszárú kerületi szög, a látószögkörív, és két kör kölcsönös helyzete a közös érintővel.',
        show: sor('green', '2', 'érintőszárú kerületi szög · látószögkörív · két kör, közös érintő · körszelet radiánban') },
      { say: 'A szelő- és érintőszakaszok tétele emelt szinten sem követelmény 2024 óta.',
        show: jegyzet('A szelő- és érintőszakaszok tétele 2024 óta emelt szinten sem követelmény.') },
    ] },
    // 3
    { kicker: 'Bizonyítás', title: 'A tétel bizonyítása: 1. eset, O a száron', steps: [
      { say: 'A tétel: az ugyanahhoz az ívhez tartozó középponti szög a kerületi szög kétszerese. A bizonyítás három esetre bomlik, aszerint, hogy hol van a középpont. Az első esetben O a kerületi szög egyik szárán van: a C, A húr átmérő.',
        show: [E1, kiemelt('purple', 'Tétel', 'Ugyanahhoz az ívhez: β = 2α   (β középponti, α kerületi szög)')] },
      { say: 'Húzd be az O, B sugarat! O, C és O, B is sugár, így az O, C, B háromszög egyenlő szárú, az alapon fekvő szögei egyenlők: a B-nél is alfa.',
        show: [cs('b', { mutat: ['ob', 'ab'] }), sor('blue', '1', 'OC = OB = r   ⟶   ∠OBC = ∠OCB = α')] },
      { say: 'Az A, O, B szög az O, C, B háromszög külső szöge az O csúcsnál. A külső szög a két nem mellette fekvő belső szög összege: alfa plusz alfa.',
        show: [cs('b', { mutat: ['be'] }), sor('purple', '2', 'β külső szög az OCB háromszögben:   β = α + α = 2α ✓')] },
      { say: 'Ez az első eset. A másik kettőt erre vezetjük vissza: behúzzuk a C-n átmenő átmérőt.',
        show: jegyzet('A külső szög tétele: a külső szög = a két nem mellette fekvő belső szög összege.') },
    ] },
    // 4
    { kicker: 'Bizonyítás', title: '2. eset: O a szög belsejében', steps: [
      { say: 'A második esetben O a kerületi szög belsejében van. Húzd be a C-n átmenő C, D átmérőt!',
        show: [E2, cs('b', { mutat: ['cd'] }), sor('blue', '1', 'CD átmérő: O rajta van')] },
      { say: 'Az átmérő a kerületi szöget két részre bontja, alfa 1-re és alfa 2-re. A középponti szöget is: béta 1-re és béta 2-re.',
        show: [cs('b', { mutat: ['a12', 'b12'] }), sor('purple', '2', 'α = α₁ + α₂,      β = β₁ + β₂')] },
      { say: 'Mindkét rész az első eset, hiszen O az egyik száron van. Tehát béta 1 egyenlő 2 alfa 1, és béta 2 egyenlő 2 alfa 2.',
        show: sor('purple', '3', '1. eset:   β₁ = 2α₁,   β₂ = 2α₂') },
      { say: 'Összeadva: béta egyenlő 2 alfa 1 plusz 2 alfa 2, vagyis 2 alfa. Kész a második eset.',
        show: sor('green', '4', 'β = 2α₁ + 2α₂ = 2(α₁ + α₂) = 2α ✓') },
    ] },
    // 5
    { kicker: 'Bizonyítás', title: '3. eset: O a szögön kívül', steps: [
      { say: 'A harmadik esetben O kívül van a kerületi szögön. Itt is behúzzuk a C, D átmérőt.',
        show: [E3, cs('b', { mutat: ['cd'] }), sor('blue', '1', 'CD átmérő, A és B ugyanazon az oldalán')] },
      { say: 'Most a keresett szög különbség: a D, C, B szögből levonjuk a D, C, A szöget. Ugyanígy a középponti szög is: béta 1 mínusz béta 2.',
        show: sor('purple', '2', 'α = ∠DCB − ∠DCA,      β = β₁ − β₂') },
      { say: 'Mindkét szögnél az átmérő az egyik szár, tehát az első eset szerint a középponti a kétszerese. A különbségre is igaz: béta egyenlő 2 alfa.',
        show: sor('green', '3', 'β₁ = 2 · ∠DCB,   β₂ = 2 · ∠DCA   ⟶   β = 2(∠DCB − ∠DCA) = 2α ✓') },
      { say: 'Szóbelin tedd hozzá: ha az ív nagyobb a félkörnél, a középponti szög homorú, de a második eset gondolatmenete szó szerint működik. Ekkor a kerületi szög tompaszög.',
        show: jegyzet('Homorú középponti szög (β > 180°): a 2. eset ugyanúgy működik – a kerületi szög ekkor tompa.') },
    ] },
    // 6
    { kicker: 'Következmény', title: 'A húrnégyszög szemközti szögei', steps: [
      { say: 'Egy fontos következmény. Az A, B, C, D négyszög csúcsai egy körön vannak. Az A és a C a B, D húr két oldalán van.',
        show: [E4, sor('blue', '1', 'ABCD húrnégyszög:   A és C a BD húr két oldalán')] },
      { say: 'Az A-nál lévő szög a B, D ívre néz, amelyen C van. Ehhez a középponti szög 2 alfa.',
        show: [cs('h', { mutat: ['k1'] }), sor('purple', '2', 'α-hoz: 2α középponti szög')] },
      { say: 'A C-nél lévő szög a másik ívre néz, ehhez 2 gamma tartozik. A két középponti szög együtt kiadja a teljes kört: 2 alfa plusz 2 gamma egyenlő 360 fok. Osztok 2-vel: alfa plusz gamma egyenlő 180 fok.',
        show: [cs('h', { mutat: ['k2'] }), lev('2α + 2γ', '360°', ': 2'), lev('α + γ', '180°')] },
      { say: 'Ez a húrnégyszögek tétele: a szemközti szögek összege 180 fok. Megfordítva is igaz, erről a 11.3-as emelt videóban volt szó.',
        show: eredmeny('húrnégyszög ⟺ a szemközti szögek összege 180°') },
    ] },
    // 7
    { kicker: 'Érintőszárú szög', title: 'Érintőszárú kerületi szög', steps: [
      { say: 'Mi történik, ha a kerületi szög csúcsa rácsúszik a húr végére? Az egyik szárból érintő lesz. Ez az érintőszárú kerületi szög: egy húr és a végpontjában húzott érintő szöge.',
        show: [E5, cs('e', { mutat: ['te'] }), kiemelt('purple', 'Érintőszárú kerületi szög', 'Az AB húr és az A-ban húzott e érintő szöge.')] },
      { say: 'A tétel: ez a szög egyenlő a szög belsejébe eső ívhez tartozó kerületi szöggel, vagyis a középponti szög felével.',
        show: eredmeny('∠(e, AB) = ∠AOB : 2 = ∠ACB') },
      { say: 'A bizonyítás: az érintő merőleges az O, A sugárra. Ha az érintőszárú szög 48 fok, akkor az O, A, B szög 90 mínusz 48, az 42 fok.',
        show: [cs('e', { mutat: ['oa'] }), sor('blue', '1', 'OA ⊥ e   ⟶   ∠OAB = 90° − 48° = 42°')] },
      { say: 'Az O, A, B háromszög egyenlő szárú, ezért a B-nél is 42 fok van. A csúcsszög 180 mínusz 84, az 96 fok, ez éppen kétszer 48.',
        show: [cs('e', { mutat: ['osz'] }), sor('green', '2', '∠AOB = 180° − 2 · 42° = 96° = 2 · 48° ✓')] },
    ] },
    // 8
    { kicker: 'Érintőszárú szög', title: 'Példa: a háromszög szögei az érintőből', steps: [
      { say: 'Egy A, B, C háromszög köré írt körhöz az A csúcsban érintőt húzunk. Az érintő az A, B oldallal 48, az A, C oldallal 67 fokos szöget zár be, a háromszögön kívül. Mekkorák a háromszög szögei?',
        show: [E5, cs('e', { mutat: ['te', 'c', 'c2'] }), sor('blue', '❓', '∠(e, AB) = 48°,   ∠(e, AC) = 67°   ⟶   α, β, γ = ?')] },
      { say: 'Az A, B húr és az érintő szöge egyenlő az A, B ívre néző kerületi szöggel, a C-nél lévővel. Tehát gamma 48 fok.',
        show: sor('amber', '1', 'γ = ∠ACB = ∠(e, AB) = <b>48°</b>') },
      { say: 'Ugyanígy az A, C húr és az érintő szöge a B-nél lévő szög: béta 67 fok. A harmadik szög 180 mínusz 48 mínusz 67, az 65 fok.',
        show: [cs('e', { mutat: ['c3'] }), sor('green', '2', 'β = ∠(e, AC) = <b>67°</b>,   α = 180° − 48° − 67° = <b>65°</b>')] },
      { say: 'Ellenőrzés az egyenesszöggel: az A-nál az érintő két fele között 48 plusz 65 plusz 67 fok van, az 180. Stimmel!',
        show: [sor('green', '✓', 'Ellenőrzés az A pontban: 48° + 65° + 67° = 180° ✓'), jegyzet('Melyik szög melyik? Az érintőszárú szög a <b>szemközti</b> csúcsnál lévő kerületi szöggel egyenlő.')] },
    ] },
    // 9
    { kicker: 'Látószögkörív', title: 'Honnan látszik a szakasz 60 fokban?', steps: [
      { say: 'Adott egy A, B szakasz. Mely pontokból látszik 60 fokos szögben? Ha P ilyen pont, akkor az A, P, B szög egy kerületi szög.',
        show: [LATO('l', false), cs('l', { mutat: ['o1', 'iv1', 'p'] }), sor('blue', '1', '∠APB = 60° – P egy köríven')] },
      { say: 'Az A, B, P ponton átmenő körön a P bárhová csúszhat az íven, a szög mindig 60 fok marad: ugyanarra az ívre néző kerületi szögek egyenlők.',
        show: [cs('l', { mutat: ['p2'] }), sor('purple', '2', 'ugyanarra az ívre néző kerületi szögek egyenlők')] },
      { say: 'És az A, B szakasz másik oldalán, tükörképként, ugyanilyen ív van. A két ív együtt a 60 fokos látószögkörív. Az A és a B pont nem tartozik hozzá.',
        show: [cs('l', { mutat: ['iv2', 'q'] }), kiemelt('purple', 'Látószögkörív', 'Azok a P pontok, amelyekből AB α szögben látszik: két, AB-re szimmetrikus körív, A és B nélkül.')] },
      { say: 'Ha egy pont az íven belül van, nagyobb szögben látja a szakaszt. Ha kívül, kisebben. Ezt a feladatmegoldó videóban egy focis fejtörőnél használjuk.',
        show: sor('green', '3', 'íven belül: ∠APB &gt; α;   íven kívül: ∠APB &lt; α') },
    ] },
    // 10
    { kicker: 'Látószögkörív', title: 'A látószögkörív szerkesztése', steps: [
      { say: 'A szerkesztés négy lépés. Első: az A pontban mérd fel az A, B-re a 60 fokos szöget, az alsó oldalra. Ez az e egyenes lesz a kör érintője A-ban.',
        show: [LATO('l', false), cs('l', { mutat: ['e'] }), sor('blue', '1', 'A-ban α szög AB-re ⟶ e (az érintő)')] },
      { say: 'Második: állíts A-ban merőlegest az e egyenesre. Ezen van a kör középpontja, mert a sugár merőleges az érintőre.',
        show: [cs('l', { mutat: ['mer'] }), sor('purple', '2', 'merőleges e-re A-ban (sugár ⊥ érintő)')] },
      { say: 'Harmadik: szerkeszd meg az A, B felezőmerőlegesét. Ezen is rajta van a középpont, mert egyenlő messze van A-tól és B-től.',
        show: [cs('l', { mutat: ['fel'] }), sor('green', '3', 'AB felezőmerőlegese (O₁A = O₁B)')] },
      { say: 'Negyedik: a két egyenes metszéspontja az O 1 középpont. Rajzold meg az e-vel ellentétes oldalra eső ívet, és tükrözd az A, B-re!',
        show: [cs('l', { mutat: ['o1', 'iv1', 'iv2'] }), sor('amber', '4', 'metszéspont: O₁;   ív az e-vel ellentétes oldalon + tükörképe')] },
      { say: 'Miért jó? Az e érintő, így az érintő és az A, B húr szöge, a 60 fok, egyenlő a túloldali ív kerületi szögeivel.',
        show: jegyzet('Az érintőszárú kerületi szög tétele garantálja: minden P-ből 60°-ban látszik AB.') },
    ] },
    // 11
    { kicker: 'A fejtörő', title: 'A videó eleji fejtörő: hol a hajó?', steps: [
      { say: 'És itt a videó eleji kérdés! A kapitány a két világítótornyot 60 fokos szögben látja. Hol lehet a hajó?',
        show: [LATO('v', true), sor('blue', '❓', 'a két torony 60°-os szögben látszik')] },
      { say: 'A hajó a két torony közötti szakasz 60 fokos látószögkörívén van! Nem egyetlen pont, hanem egy egész körív. A tenger felőli ív számít.',
        show: [cs('v', { mutat: ['p', 'p2'] }), valasz('egy <b>körív</b> mentén: a 60°-os látószögköríven')] },
      { say: 'A hajósok régen pont így határozták meg a helyüket: egy harmadik torony szögével kapnak egy második ívet, és a két ív metszéspontja a hajó helye.',
        show: jegyzet('Két szögmérés ⟶ két látószögkörív ⟶ a metszéspont a hajó helye.') },
    ] },
    // 12
    { kicker: 'Látószögkörív', title: 'Mekkora a látószögkörív sugara?', steps: [
      { say: 'Számoljuk ki a 12 centis szakasz 60 fokos látószögkörívének sugarát! A 60 fokos kerületi szöghöz 120 fokos középponti szög tartozik.',
        show: sor('blue', '1', 'α = 60° ⟶ ∠AO₁B = 120°;   az O₁AB háromszög egyenlő szárú, alapja 12') },
      { say: 'A felezőmerőleges két egybevágó, 30, 60, 90 fokos háromszögre bontja. Ebben a 60 fokkal szemközti befogó az átfogó gyök 3 per 2-szerese. Ez a befogó a szakasz fele, 6 centi: gyök 3 per 2-ször R egyenlő 6.',
        show: lev(`${tort('√3', 2)} · R`, '6', '· 2') },
      { say: 'Szorzok 2-vel: gyök 3-szor R egyenlő 12. Osztok gyök 3-mal: R egyenlő 12 per gyök 3, vagyis 4 gyök 3, körülbelül 6,93 centi.',
        show: [lev('√3 · R', '12', ': √3'), lev('R', `${tort(12, '√3')} = 4√3`, '≈ 6,93 cm')] },
      { say: 'A 30 fokkal szemközti befogó az átfogó fele. Ez a középpont távolsága az A, B-től: 2 gyök 3, körülbelül 3,46 centi.',
        show: sor('purple', '2', `távolság: ${tort('R', 2)} = 2√3 ≈ <b>3,46 cm</b>`) },
      { say: 'Két nevezetes eset: 90 foknál a Thalész-kör, a sugár a szakasz fele. 30 foknál a középponti szög 60, a háromszög szabályos, a sugár maga a szakasz.',
        show: [sor('green', '3', `α = 90°: R = ${tort('AB', 2)} (Thalész)      α = 30°: R = AB (szabályos háromszög)`), jegyzet('Általában: R = AB / (2 sin α) – a szinusztétel (12. témakör).')] },
    ] },
    // 13
    { kicker: 'Két kör', title: 'Két kör helyzete, közös érintő', steps: [
      { say: 'Két kör helyzetét a középpontjaik távolsága dönti el, összevetve a sugarak összegével és különbségével. Ha a távolság épp a sugarak összege, kívülről érintik egymást.',
        show: [E6, cs('k', { mutat: ['c'] }), sor('blue', '1', 'd &gt; R + r: kívül · d = R + r: kívülről érint · R − r &lt; d &lt; R + r: metsző · d = R − r: belülről érint')] },
      { say: 'Legyen R 9, r 4 centi, és érintsék egymást kívülről. Milyen hosszú a közös külső érintőszakasz? Húzd be az érintési sugarakat: mindkettő merőleges az érintőre, így derékszögű trapézt kapunk.',
        show: [cs('k', { mutat: ['t', 'r'] }), sor('purple', '2', 'O₁A ⊥ AB,   O₂B ⊥ AB   ⟶   derékszögű trapéz')] },
      { say: 'A trükk: húzz O 2-ből párhuzamost az érintővel! Egy derékszögű háromszög jön ki: az átfogója 13, az egyik befogója 9 mínusz 4, vagyis 5.',
        show: [cs('k', { mutat: ['seg'] }), sor('purple', '3', 'O₁O₂ = 13,   O₁H = 9 − 4 = 5,   O₂H = AB = t')] },
      { say: 'Pitagorasz-tétel: t négyzet plusz 5 négyzet egyenlő 13 négyzet. Kivonok 25-öt: t négyzet egyenlő 144. Gyököt vonok: az érintőszakasz 12 centi.',
        show: [SZ(120, 420)(`${N('t')} + ${N(5)}`, N(13), '− 25'), SZ(120, 420)(N('t'), '144', '√'), SZ(120, 420)('t', '12', 'cm')] },
      { say: 'Ugyanez betűkkel: t négyzet egyenlő R plusz r a négyzeten, mínusz R mínusz r a négyzeten. Kibontva 4-szer R-szer r marad. Gyököt vonok: t egyenlő 2-szer gyök R-szer r.',
        show: [SZ(120, 420)(N('t'), `${N('(R + r)')} − ${N('(R − r)')}`, 'zárójelbontás', { uj: true }), SZ(120, 420)(N('t'), '4Rr', '√'), eredmeny('t = 2√(Rr)')] },
    ] },
    // 14
    { kicker: 'Körszelet', title: 'Körszelet radiánban', steps: [
      { say: 'Egy 10 centi sugarú körben egy húr 10 gyök 2 centi. Mekkora a két körszelet területe? Az első kérdés: mekkora a középponti szög?',
        show: [E7, sor('blue', '❓', 'r = 10 cm,   AB = 10√2 cm   ⟶   a két körszelet?')] },
      { say: 'A 10, 10, 10 gyök 2 oldalú háromszög egy egyenlő szárú derékszögű háromszög, hiszen 100 plusz 100 az 200. A középponti szög 90 fok.',
        show: [cs('s', { mutat: ['szog'] }), sor('purple', '1', `${N(10)} + ${N(10)} = 200 = ${N('(10√2)')}   ⟶   ∠AOB = 90° = ${tort('π', 2)}`)] },
      { say: 'Radiánban a körszelet: r négyzet per 2, szorozva alfa mínusz szinusz alfa. Beírom: 50-szer pí per 2 mínusz 1. Felbontom a zárójelet: 25 pí mínusz 50, körülbelül 28,54 négyzetcenti.',
        show: [cs('s', { mutat: ['kis'] }), SZ(150, 370)('T<sub>szelet</sub>', `${tort(N('r'), 2)} (α − sin α)`, 'behelyettesítés'), SZ(150, 370)('T<sub>szelet</sub>', `50 · (${tort('π', 2)} − 1)`, 'zárójelbontás'), SZ(150, 370)('T<sub>szelet</sub>', '25π − 50', `≈ 28,54 ${CM2}`)] },
      { say: 'A nagyobbik körszelet a kör maradéka: 100 pí mínusz a kisebbik, vagyis 75 pí plusz 50, körülbelül 285,62 négyzetcenti.',
        show: [cs('s', { mutat: ['nagy'] }), SZ(150, 370)('T<sub>nagy</sub>', '100π − (25π − 50)', 'zárójelbontás', { uj: true }), SZ(150, 370)('T<sub>nagy</sub>', '75π + 50', `≈ 285,62 ${CM2}`)] },
      { say: 'Ellenőrzés fokban: a negyed kör 25 pí, a háromszög 50, a különbség ugyanaz. A radiános képletben az alfának radiánban kell lennie!',
        show: jegyzet('α − sin α: az α radiánban! (90° helyett π/2)') },
    ] },
    // 15
    { kicker: 'Gyakorlás', title: 'Most te jössz!', steps: [
      { say: 'Most te jössz! Az a) részben egy kör A pontjában húzott érintő és egy A, B húr 65 fokos hegyesszöget zár be. Mekkora a kisebbik A, B ívhez tartozó középponti szög? A b) részben mekkora a 8 centis szakasz 30 fokos látószögkörívének sugara? A c) részben két kör sugara 8 és 2 centi, és kívülről érintik egymást. Milyen hosszú a közös külső érintőszakasz? Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!',
        show: [telj({ t: 'feladat', n: 0, szint: 2, html: 'a)  Az A-beli érintő és az AB húr szöge 65°. A kisebbik AB ív középponti szöge = ?\nb)  AB = 8 cm, α = 30°: a látószögkörív sugara = ?\nc)  R = 8 cm, r = 2 cm, kívülről érintkeznek: a közös külső érintőszakasz = ?' }), telj({ ...SZUNET().show, eltunik: true })], pause: 5 },
      { say: 'Az a) részben az érintőszárú szög a középponti szög fele, tehát a középponti szög 130 fok.',
        show: sor('blue', 'a', '∠AOB = 2 · 65° = <b>130°</b>') },
      { say: 'A b) részben a 30 fokhoz 60 fokos középponti szög tartozik, az O, A, B háromszög szabályos. A sugár 8 centi.',
        show: sor('purple', 'b', '∠AOB = 60° ⟶ OAB szabályos ⟶ R = <b>8 cm</b>') },
      { say: 'A c) részben a képlettel 2-szer gyök 16, az 8 centi. Nézzük Pitagorasz-tétellel is! Az átfogó 8 plusz 2, vagyis 10, az egyik befogó 8 mínusz 2, vagyis 6: t négyzet plusz 6 négyzet egyenlő 10 négyzet.',
        show: [sor('green', 'c', 't = 2√(8 · 2) = 2√16 = <b>8 cm</b>;   ellenőrzés Pitagorasz-tétellel:'), lev(`${N('t')} + ${N(6)}`, N(10), '− 36')] },
      { say: 'Kivonok 36-ot: t négyzet egyenlő 64. Gyököt vonok: t egyenlő 8. Stimmel!', show: [lev(N('t'), '64', '√'), lev('t', '8', 'cm ✓')] },
      { say: 'Ha az a) részben 32 és fél fok jött ki, feleztél kétszerezés helyett. A középponti szög a nagyobb!', show: jegyzet('Ha az a) részben 32,5° jött ki: a középponti a nagyobb, a kétszerese!') },
    ] },
    // 16
    { kicker: 'Csapdák', title: 'Tipikus hibák emelt szinten', steps: [
      { say: 'Öt hiba, amit kerülj el! Az első: a szóbelin csak az első esetet bizonyítod. Mindhárom eset kell, és egy mondat a homorú szögről.',
        show: sor('red', '1', 'bizonyítás: <b>mindhárom</b> eset (+ a homorú középponti szög)') },
      { say: 'A második: az érintőszárú szöget rossz csúcs kerületi szögével azonosítod. Az A, B húr szöge a C-nél lévő szöggel egyenlő, nem a B-nél lévővel.',
        show: sor('red', '2', '∠(e, AB) = ∠ACB, a <b>szemközti</b> csúcsnál') },
      { say: 'A harmadik: a látószögkörívnél csak az egyik ívet adod meg, vagy beleveszed az A-t és a B-t is.',
        show: sor('red', '3', 'látószögkörív: <b>két</b> ív, A és B <b>nélkül</b>') },
      { say: 'A negyedik: a körszelet radiános képletébe fokot írsz. Alfa mínusz szinusz alfa csak radiánban jó.',
        show: sor('red', '4', 'T = r²/2 · (α − sin α): α <b>radiánban</b>') },
      { say: 'Az ötödik: két érintkező körnél a középpontok távolságát elrontod. Kívülről érintkezésnél R plusz r, belülről R mínusz r.',
        show: sor('red', '5', 'kívülről: d = R + r;   belülről: d = R − r') },
    ] },
    // 17
    { kicker: 'Összefoglalás', title: 'Mit vigyél magaddal?', steps: [
      { say: 'Foglaljuk össze! A kerületi és középponti szögek tétele: béta egyenlő 2 alfa. Bizonyítás három esetben, egyenlő szárú háromszöggel és a külső szög tételével.',
        show: sor('blue', '1', 'β = 2α: O a száron (külső szög) → O belül (összeg) → O kívül (különbség)') },
      { say: 'Az érintőszárú kerületi szög egyenlő a szemközti ívre néző kerületi szöggel. A húrnégyszögben a szemközti szögek összege 180 fok.',
        show: sor('purple', '2', '∠(e, AB) = ∠ACB;   húrnégyszög: α + γ = 180°') },
      { say: 'A látószögkörív két szimmetrikus ív, A és B nélkül. Szerkesztése: a szög felmérése, merőleges az érintőre, a szakasz felezőmerőlegese.',
        show: sor('green', '3', 'látószögkörív: α felmérése → merőleges → felezőmerőleges → O₁') },
      { say: 'Két kör közös külső érintője: 2 gyök R-szer r. A körszelet radiánban: r négyzet per 2, szorozva alfa mínusz szinusz alfa.',
        show: sor('amber', '4', `t = 2√(Rr);   T<sub>szelet</sub> = ${tort(N('r'), 2)}(α − sin α)`) },
      { say: 'A következő videóban emelt szintű érettségi feladatokon gyakorolunk. Ügyes voltál, szia!', show: eredmeny('Jöhetnek az emelt feladatok! 💪') },
    ] },
  ],
};
