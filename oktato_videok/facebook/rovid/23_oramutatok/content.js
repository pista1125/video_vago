// Forrás: érettségi 11.1 tananyag (szögek)
const { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon } = require('../../../engine/rovid_elemek');
const lap = (ora, perc, iv) => { const P = (f, r) => [260 + r * Math.sin(f * Math.PI / 180), 260 - r * Math.cos(f * Math.PI / 180)].map((x) => x.toFixed(1)); let s = '';
  for (let i = 0; i < 12; i++) { const [a, b] = P(i * 30, 236), [c, d] = P(i * 30, 212), [x, y] = P(i * 30, 178); s += `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#1f2a44" stroke-width="8"/><text x="${x}" y="${+y + 15}" font-size="42" font-weight="700" text-anchor="middle" fill="#1f2a44">${i || 12}</text>`; }
  const mut = (f, r, w, sz) => { const [x, y] = P(f, r); return `<line x1="260" y1="260" x2="${x}" y2="${y}" stroke="${sz}" stroke-width="${w}" stroke-linecap="round"/>`; };
  const cikk = iv ? `<path d="M260 260 L${P(perc, 228).join(' ')} A228 228 0 0 1 ${P(ora, 228).join(' ')} Z" fill="#d92d3a" opacity=".45"/>` : '';
  return `<svg width="520" height="520" style="display:block"><circle cx="260" cy="260" r="246" fill="#fff" stroke="#1f2a44" stroke-width="14"/>${s}${cikk}${mut(perc, 200, 10, '#2b5ce6')}${mut(ora, 135, 18, '#f7b500')}<circle cx="260" cy="260" r="15" fill="#1f2a44"/></svg>`; };
module.exports = { id: 'rovid_23_oramutatok', cim: 'Az óra mutatói', reszek: [
  T(['3 óra 15 perckor mekkora szöget zár be az óra két mutatója? Nem nullát!'], [cim('3:15 🕒<br>Hány fok?')]),
  A(['A nagymutató pontosan a 3-asra mutat. És a kismutató?', ['Hány fokos a szög?', 3]], [
    { cls: 'rajz', html: lap(97.5, 90), x: 250, y: 290, kezdet: true }, k('<span style="color:var(--lila)">Hány fok?</span>', 290, 870, { s: 1 }), ora(1080, 1, 1.6)]),
  T(['A kismutató sem áll egy helyben! Itt szokott elcsúszni.'], [cim('Az is mozog! 👀')]),
  A(['3 órakor a kismutató pont a 3-ason áll.', 'Egy óra alatt a következő számig megy, az 30 fok.', '15 perc az negyed óra. 30-nak a negyede 7 és fél fok.', 'Ennyivel ment tovább a 3-astól, tehát a szög 7 és fél fok.'], [
    { cls: 'rajz', html: lap(90, 0), x: 250, y: 255, kezdet: true, kf: [{ s: 2, d: 0.4, html: lap(97.5, 90) }, { s: 3, d: 0.6, html: lap(97.5, 90, true) }] },
    sor('1 óra', '30°', 810, { s: 1, d: 1.2, irdur: 1 }), sor('30° : 4', '7,5°', 945, { s: 2, d: 2, irdur: 1.2 }), valasz('A szög 7,5°', 1140, { s: 3, d: 2.4 })]),
  T(['Ilyen szöges kérdésnél mindig nézd meg, mi mozog közben!', 'És fél 7-kor hány fok? Írd meg kommentben!'], [cim('Mi mozog közben? ☝️', { kf: [{ s: 1, html: 'És 6:30-kor? 💬', pop: true }] }), markas(1)]),
] };
