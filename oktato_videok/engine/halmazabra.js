// Kész elrendezés két- és háromhalmazos Venn-ábrához (a render.html "venn" eleméhez).
//
//   const { ket, harom } = require('../../../../engine/halmazabra');
//   harom({ id: 'v', u: 'Tábor: 40 fő', nevek: ['Ú', 'F', 'T'], cimkek: ['Úszás (22)', 'Foci (18)', 'Tánc (15)'],
//           ertek: { abc: 3, ab: 5, ac: 4, bc: 2, a: 10, b: 8, c: 6, ki: 2 } })
//   Az ertek kulcsainak sorrendje adja az elemek sorszámát (put: [0] = az első kulcs).
//   Egy kulcs értéke lista is lehet: ilyenkor a számok egymás mellé kerülnek, és külön sorszámot kapnak.
//   Háromnál: a, b, c = csak az egyikben; ab, ac, bc = pontosan kettőben; abc = mindháromban; ki = kívül.
const TONES = ['blue', 'green', 'purple'];

function elemek(ertek, hely, size) {
  const out = [];
  Object.entries(ertek).forEach(([k, v]) => {
    if (!hely[k]) throw new Error('Nincs ilyen tartomány: ' + k);
    const [x, y] = hely[k], l = (Array.isArray(v) ? v : [v]).map(String);
    const sz = l.map((w) => size * (0.65 + 0.4 * w.length));   // a hosszabb szám több helyet kap
    let bal = x - sz.reduce((a, b) => a + b, 0) / 2;
    l.forEach((w, i) => { out.push({ v: w, x: bal + sz[i] / 2, y, size }); bal += sz[i]; });
  });
  return out;
}

function ket({ id, u = 'U', nevek = ['A', 'B'], cimkek = nevek, ertek = {}, size = 72, tones = TONES, later = [] }) {
  return {
    t: 'venn', id, h: 480, pool: false, u: { label: u, x: 10, y: 10, w: 1660, h: 460, lx: 40 + 15 * Math.max(2, u.length), ly: 425 },
    sets: [
      { name: nevek[0], label: cimkek[0], cx: 650, cy: 240, rx: 340, ry: 175, tone: tones[0], lx: 300, ly: 70, later: later.includes(nevek[0]) },
      { name: nevek[1], label: cimkek[1], cx: 1030, cy: 240, rx: 340, ry: 175, tone: tones[1], lx: 1385, ly: 70, later: later.includes(nevek[1]) }],
    items: elemek(ertek, { a: [480, 240], ab: [840, 240], b: [1200, 240], ki: [1480, 400] }, size),
  };
}

function harom({ id, u = 'U', nevek = ['A', 'B', 'C'], cimkek = nevek, ertek = {}, size = 66, tones = TONES }) {
  return {
    t: 'venn', id, h: 640, pool: false, u: { label: u, x: 10, y: 10, w: 1660, h: 620, lx: 40 + 15 * Math.max(2, u.length), ly: 580 },
    sets: [
      { name: nevek[0], label: cimkek[0], cx: 660, cy: 235, rx: 300, ry: 190, tone: tones[0], lx: 290, ly: 75 },
      { name: nevek[1], label: cimkek[1], cx: 1020, cy: 235, rx: 300, ry: 190, tone: tones[1], lx: 1390, ly: 75 },
      { name: nevek[2], label: cimkek[2], cx: 840, cy: 420, rx: 300, ry: 190, tone: tones[2], lx: 1290, ly: 565 }],
    items: elemek(ertek, { a: [480, 205], b: [1200, 205], c: [840, 520], ab: [840, 140], ac: [622, 385], bc: [1058, 385], abc: [840, 305], ki: [1540, 420] }, size),
  };
}

module.exports = { ket, harom };
