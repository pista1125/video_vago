// 15.2 Középértékek és szóródás – rövid írásmód és kiegészítő ábrák a közös ../diagram.js fölé (mind a négy videóhoz).
//   const S = require('../abrak152');
// SZ(id, svg, leírás)            teljes szélességű ábra (nem két hasábos)
// sorK(i, a, b)                  a tabla i. sorának cellái az a. oszloptól a b.-ig, egyszerre: 'c1_0+c1_1+…'
// oszK(i, j, a, b)               egy oszlop cellái: 'c1_2+c2_2'
// szorT(adat, o)                 szórástáblázat: adat / (darab) / eltérés / négyzet / (darab · négyzet); az utolsó 2–4 sor rejtve indul, kulcs: sorK(i, 0, n)
// halmozott(cimke, ertekek, db)  gyakorisági táblázat halmozott darabszámmal (a 3. sor rejtve)
// transzf(adat, a, b, max)       ugyanaz az adatsor három számegyenesen: eredeti, +b, ·a (kulcs: 's1', 's2')
// atul(A, B, i)                  két kártyasor, az A sor i. kártyája átcsúszik B-be:  cs('w', { mozgat: atulMozg(A, B, i) })
// kartya(...)                    feladatkártya, a végén tetszőleges ábrával
const A = require('../../../engine/abrak');
const D = require('../diagram');
const { sor, feladat, SZUNET } = require('../../../engine/elemek');

const telj = (e) => ({ ...e, teljes: true });
const GY = 'Gyakorló feladat';
const ELL = (html) => sor('green', '✓', 'Ellenőrzés: ' + html);
const MIT = (html) => sor('cyan', '💬', html);
const OTLET = (html) => sor('amber', '💡', html);
const TR = (id, svg, leiras, w) => D.TR(id, svg, leiras, w);
const SZ = (id, svg, leiras) => A.abra(id, svg, leiras);
const kartya = (say, n, szint, forras, pont, html, abra) => ({ say: say + ' Állítsd meg a videót, és próbáld meg egyedül! Ha megvan, indítsd újra, és nézzük meg együtt!', pause: 5,
  show: [...(abra ? [abra] : []), ...(abra && abra.bal ? [feladat(n, szint, forras, pont, html)] : [telj(feladat(n, szint, forras, pont, html))]), telj(SZUNET().show)] });
const NB = (s) => `<span style="white-space:nowrap">${s}</span>`;
const sorK = (i, a, b) => Array.from({ length: b - a + 1 }, (_, j) => `c${i}_${a + j}`).join('+');
const oszK = (j, ...sorok) => sorok.map((i) => `c${i}_${j}`).join('+');
const elo = (x) => (x > 0 ? '+' : '') + D.hu(x);

function szorT(adat, o = {}) {
  const at = o.atlag != null ? o.atlag : D.atlag(adat), db = o.db;
  const S = [[o.nev || 'adat', ...adat]]; if (db) S.push([o.dbnev || 'darab', ...db]);
  S.push(['eltérés', ...adat.map((x) => elo(+(x - at).toFixed(4)))], ['négyzet', ...adat.map((x) => +((x - at) ** 2).toFixed(4))]);
  if (db) S.push(['darab · négyzet', ...adat.map((x, i) => +(db[i] * (x - at) ** 2).toFixed(4))]);
  const k = db ? 2 : 1, r = []; for (let i = k; i < S.length; i++) r.push(`c${i}_`);
  const W0 = Math.max(...S.map((s) => String(s[0]).length)) * 17 + 34;
  return D.tabla(S, { r, m: o.m || 36, mag: o.mag || 60, szel: [o.elso || W0, ...adat.map(() => o.s || 84)] });
}
function halmozott(cimke, ertekek, db, o = {}) {
  let s = 0; const h = db.map((x) => (s += x));
  return D.tabla([[cimke, ...ertekek], [o.dbnev || 'fő', ...db], ['halmozott', ...h]], { r: ['c2_'], m: o.m || 36, mag: 60, szel: [o.elso || 180, ...db.map(() => o.s || 84)] });
}
function transzf(adat, a, b, max, o = {}) {
  const f = (L, nev, k) => { const p = D.pontok({ adat: L, min: 0, max, lepes: o.lepes || 2, atlag: D.atlag(L), W: 640, m: 32, H: 172 }); const e = D.elotag(p, k + '_');
    return e.replace(/<\/svg>$/, `<text x="14" y="24" font-size="32" text-anchor="start" dominant-baseline="central" fill="${D.TON.szurke}">${nev}</text></svg>`); };
  const L = [[adat, 'eredeti', 's0'], [adat.map((x) => x + b), `minden adat +${b}`, 's1'], [adat.map((x) => x * a), `minden adat · ${a}`, 's2']];
  let y = 0; const B = L.map(([l, n, k], i) => { const s = f(l, n, k).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); const g = `<g data-k="${k}"${i ? ' data-r=""' : ''}><g transform="translate(0 ${y})">${s}</g></g>`; y += 172 + 12; return g; });
  return A.svg(640, y - 12, B.join(''));
}
const S0 = 78, LEP = S0 + 10;
function atul(P, Q, nP, nQ) {
  const W = 40 + 150 + (Math.max(P.length, Q.length + 1)) * LEP, fel = (s, y, c) => `<text x="20" y="${y}" font-size="38" text-anchor="start" dominant-baseline="central" fill="${D.TON[c]}">${s}</text>`;
  const kar = (v, x, y, k, c, v2) => `<g data-k="${k}"><rect data-sz="" x="${x}" y="${y}" width="${S0}" height="64" rx="12" fill="${v2}" stroke="${D.TON[c]}" stroke-width="4"/><text x="${x + S0 / 2}" y="${y + 32}" font-size="38" text-anchor="middle" dominant-baseline="central" fill="${D.TON.ink}">${v}</text></g>`;
  const b = fel(nP, 52, 'blue') + fel(nQ, 202, 'amber') + `<line x1="16" y1="127" x2="${W - 16}" y2="127" stroke="#d5dcec" stroke-width="3"/>` + P.map((v, i) => kar(v, 180 + i * LEP, 20, 'p' + i, 'blue', '#e3ebff')).join('') + Q.map((v, i) => kar(v, 180 + i * LEP, 170, 'q' + i, 'amber', '#fff2cf')).join('');
  return A.svg(W, 254, `<rect x="0" y="0" width="${W}" height="254" rx="22" fill="#ffffff"/>${b}`);
}
const atulMozg = (P, Q, i) => ({ ['p' + i]: [(Q.length - i) * LEP, 150] });

module.exports = { D, telj, GY, ELL, MIT, OTLET, TR, SZ, kartya, NB, sorK, oszK, szorT, halmozott, transzf, atul, atulMozg };
