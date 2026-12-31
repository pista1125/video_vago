// Forrás: érettségi 3.1 emelt tananyag (osztók száma)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const racs = (nyitva, szam) => '<div style="display:grid;grid-template-columns:repeat(10,72px);gap:8px">' + Array.from({ length: 100 }, (_, i) => { const n = i + 1, ny = nyitva(n);
  return `<div style="height:64px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;background:${ny ? '#f7b500' : '#8b9bbd'};color:${ny ? '#1f2a44' : '#dfe5f3'}">${n}</div>`; }).join('') + '</div>';
const osztok = (n, m) => { let d = 0; for (let i = 1; i <= m; i++) if (n % i === 0) d++; return d; };
const R = (o) => ({ cls: 'rajz', x: 60, y: 375, ...o });
module.exports = { id: 'rovid_15_szekrenyek', cim: '100 szekrény', reszek: [
  T(['100 zárt szekrény, 100 diák. Melyik szekrény marad nyitva a végén?'], [cim('100 szekrény,<br>100 diák 🚪')]),
  A(['Az első diák mindet kinyitja.', 'A második minden másodikat becsukja.', 'A harmadik minden harmadikon változtat: ha nyitva van, becsukja, ha zárva, kinyitja.', ['És így tovább, a századikig. Melyik marad nyitva?', 3]], [
    fo('Mind zárva 🔒', 250, { kezdet: true, kf: [{ s: 0, d: 0.9, html: '1. diák', pop: true }, { s: 1, html: '2. diák', pop: true }, { s: 2, html: '3. diák', pop: true }, { s: 3, html: 'És így tovább…', pop: true }] }),
    R({ html: racs(() => false), kezdet: true, kf: [{ s: 0, d: 1.1, html: racs(() => true) }, { s: 1, d: 1, html: racs((n) => n % 2) }, { s: 2, d: 1.4, html: racs((n) => osztok(n, 3) % 2) }] }),
    ora(1160, 3, 3.6)]),
  T(['Nem kell végigjátszani! Elég egy jó kérdés.'], [cim('Egy jó kérdés… 🤔')]),
  A(['Ki nyúl a 12-es szekrényhez? Akinek a száma osztója a 12-nek.', 'Az osztók párban járnak: 1 és 12, 2 és 6, 3 és 4. Páros sok, tehát zárva marad.', 'De a 16-nál a 4 önmaga párja! Ott páratlan sok osztó van.', 'Ezért csak a négyzetszámok maradnak nyitva. Ez pontosan 10 szekrény!'], [
    fo('A 12-es szekrény', 250, { kezdet: true, kf: [{ s: 2, html: 'A 16-os szekrény', pop: true }, { s: 3, html: 'Nyitva marad', pop: true }] }),
    ...[['1 · 12', 0.8], ['2 · 6', 1.8], ['3 · 4', 2.8]].map((x, i) => sav(x[0], 60 + i * 310, 410, 290, { s: 1, d: x[1], kf: [{ s: 2, op: 0, dur: 0.2 }] })),
    hiba('6 osztó: zárva 🔒', 590, { s: 1, d: 4, kf: [{ s: 2, op: 0, dur: 0.2 }] }),
    ...[['1 · 16', 0.4], ['2 · 8', 0.7]].map((x, i) => sav(x[0], 60 + i * 310, 410, 290, { s: 2, d: x[1], kf: [{ s: 3, op: 0, dur: 0.2 }] })), sarga('4 · 4', 680, 410, 290, { s: 2, d: 1, kf: [{ s: 3, op: 0, dur: 0.2 }] }),
    valasz('5 osztó: nyitva 🔓', 590, { s: 2, d: 2.8, kf: [{ s: 3, op: 0, dur: 0.2 }] }),
    R({ html: racs((n) => Number.isInteger(Math.sqrt(n))), s: 3, d: 0.4 }), valasz('1, 4, 9, 16, …, 100', 1190, { s: 3, d: 2.6 })]),
  T(['Csak az osztókat kellett megszámolni!', 'Te kitaláltad? Írd meg kommentben!'], [cim('Négyzetszámok ✅', { kf: [{ s: 1, html: 'Te kitaláltad? 💬', pop: true }] }), markas(1)]),
] };
