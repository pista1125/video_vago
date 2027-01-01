// 4/100 · 2026. május, I. rész, 7. feladat (forrás: érettségi 4.1 feladatmegoldás, 5. dia)
const { ELO, VIDEO, T, A, kerdes, lev, tort, cim, fo, k, sav, sarga, valasz, hiba, markas } = require('../../../engine/rovid_elemek');
const C = (html, o) => cim(html, { y: 350, ...o }), zold = (s) => `<span style="font-size:88px;color:var(--zold)">${s}</span>`;
const rossz = (html, o) => hiba(html, 1180, { x: 80, w: 920, kf: [{ s: 1, op: 0, dur: 0.2 }], ...o });
module.exports = { id: 'erettsegi_004_hatvany_hatvanya', cim: '4/100: Hatvány hatványa', sorozat: { n: 4, pont: 2, ajanlo: 'video' }, reszek: [
T(['Hatvány hatványa, ráadásul egy törtben. Ijesztő? Pedig könnyű két pont!'], [C('Ijesztő?<br>Könnyű! 💪')]),
  kerdes('Mennyi az n értéke ebben az egyenletben? 2 a négyzeten, az egész a negyediken, osztva 8-cal, egyenlő 2 az n-ediken.', '2026. május · I. rész, 7. feladat', 'Határozza meg az alábbi egyenletben az <b>n</b> értékét!<div style="text-align:center;font-size:84px;margin-top:10px"><b>' + tort('(2<sup>2</sup>)<sup>4</sup>', '8') + ' = 2<sup>n</sup></b></div>', '🧩', 880),
  T(['Megvan? Az ötlet: írj mindent 2 hatványaként!'], [C('Minden legyen<br>2 hatványa ☝️')]),
  A(['Felül hatvány hatványa van, itt a kitevőket szorozzuk: 2-szer 4, az 8. Alul pedig a 8 az 2 a harmadikon.', 'Osztásnál a kitevőket kivonjuk: 8 mínusz 3, az 5.', 'A hatványalapok megegyeznek, ezért a kitevők is megegyeznek.', 'Tehát n egyenlő 5.'], [
    ...lev(tort('(2<sup>2</sup>)<sup>4</sup>', '8'), '2<sup>n</sup>', '', 350, { kezdet: true, ir: false }),
    ...lev(tort('2<sup>8</sup>', '2<sup>3</sup>'), '2<sup>n</sup>', '', 600, { d: 4.2 }),
    ...lev('2<sup>5</sup>', '2<sup>n</sup>', '', 850, { s: 1, d: 2.2 }),
    k('<span style="display:block;font-size:62px;line-height:1.1;color:var(--lila)">A hatványalapok megegyeznek,<br>ezért a kitevők is megegyeznek.</span>', 90, 985, { s: 2, d: 0.2, irdur: 3 }),
    valasz('n = 5', 1170, { s: 3, d: 0.3 })]),
  T(['Hatvány hatványánál ne összeadj, hanem szorozz! 2 meg 4 az 6 lenne, és rögtön rossz a vége.', VIDEO[2]], [
    C('Itt megy el<br>a pont! ⚠️', { kf: [{ s: 1, html: 'Érettségi<br>videóanyag 🎬', pop: true }] }), rossz('(2<sup>2</sup>)<sup>4</sup> = 2<sup>6</sup> ✗', { d: 2.2 }), markas(1)]),
] };
