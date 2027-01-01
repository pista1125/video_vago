// 2/100 · 2021. május, I. rész, 2. feladat (forrás: érettségi 4.1 feladatmegoldás, 3. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
module.exports = { id: 'erettsegi_002_hatvany_512', cim: '2/100: Hányadik hatvány az 512?', sorozat: { n: 2, pont: 2, ajanlo: 'video' }, reszek: [
T(['A 2 hányadik hatványa az 512? Számológép nélkül is pillanatok alatt megvan!'], [C('2<sup>?</sup> = 512 🤔')]),
  kerdes('Hányadik hatványra kell emelni a 2-t, hogy 512-t kapjunk?', '2021. május · I. rész, 2. feladat', 'Hányadik hatványra kell emelni a <b>2</b>-t, hogy <b>512</b>-t kapjunk?', '🔢', 760),
  T(['Megvan? Egyetlen számot jegyezz meg: 2 a tizediken az 1024!'], [C('2<sup>10</sup> = 1024 ☝️')]),
  A(['2 a tizediken 1024.', 'Az 512 ennek pont a fele.', 'Ha 2-vel osztunk, a kitevő eggyel csökken. Ezért az 512 az 2 a kilencediken.', 'Ellenőrizzük duplázással! 2, 4, 8, 16, 32, 64, 128, 256, 512. Ez pont kilenc szám.', 'Tehát a kilencedik hatványra kell emelni.'], [
    ...lev('2<sup>10</sup>', '1024', ': 2', 370, { d: 0.3, fs: 124 }),
    ...lev('2<sup>9</sup>', '512', '', 530, { s: 2, d: 3.4, fs: 124 }),
    ...[2, 4, 8, 16, 32, 64, 128, 256, 512].map((x, i) => sav(x, 60 + 108 * i, 760, 100, { s: 3, d: 1.9 + 0.55 * i, ...(i === 8 ? { cls: 'sav s' } : {}) })),
    k(zold('9 szám: 9. hatvány ✓'), 150, 910, { s: 3, d: 7.4, irdur: 1.2 }),
    valasz('a 9. hatványra', 1100, { s: 4, d: 0.5 })]),
  T(['Ne oszd el az 512-t kettővel! Az 256 lenne, de itt a kitevő a kérdés.', VIDEO[1]], [
    C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz('512 : 2 = 256 ✗', { d: 1.4 }), markas(1)]),
] };
