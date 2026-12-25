// 16.4 Várható érték, geometriai valószínűség – kiegészítő ábrák (a ../valszin.js fölött).
//   celtabla(pontok, o)   három koncentrikus kör (sugár 1 : 2 : 3), kulcsok: 'k0' belső, 'k1' középső, 'k2' külső; 'n0'… a pontszámok;  o.r: sugárfeliratok is
//   negyzet(o)            V.terulet egységes mérettel (meret 400)
//   mérleg nélküli „várható érték” egyensúly: V.eloszlas E jelölője
const A = require('../../../engine/abrak');
const V = require('../valszin');
const T = (x, y, s, m = 38, c = '#0f1b3d') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${m}" font-weight="700" fill="${c}">${s}</text>`;
const celtabla = (p = [10, 5, 1]) => {
  const c = 230, R = [70, 140, 210], sz = ['#ffdf8a', '#a9c0ff', '#e6ebf7'], v = ['#c77700', '#2b5ce6', '#5b678c'];
  const kor = [2, 1, 0].map((i) => A.resz(`k${i}`, `<circle data-sz="" cx="${c}" cy="${c}" r="${R[i]}" fill="${sz[i]}" stroke="${v[i]}" stroke-width="5"/>`)).join('');
  return A.svg(460, 460, kor + p.map((s, i) => A.resz(`n${i}`, T(c, [c + 13, c - 92, c - 162][i], s, 40, v[i]))).join(''));
};
const negyzet = (o) => V.terulet({ meret: 400, ...o });
module.exports = { celtabla, negyzet };
