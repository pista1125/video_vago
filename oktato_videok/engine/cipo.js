// Egyetlen cipő rajza felülnézetből (SVG szövegként). A 👞 emojinál nem látszik, hogy bal vagy jobb cipő-e, ezért ezt használjuk.
//   cipo('black' | 'brown', 'bal' | 'jobb')  ->  '<svg …>'  (mérete 1em, tehát a betűméret szabja meg)
// A nagylábujj felőli (belső) oldal egyenesebb, az orra befelé dől; a sarkán egy B / J betű is segít.
const SZIN = {
  black: { body: '#2c313d', edge: '#0d0f14', tongue: '#454c5e', lace: '#c9d0e0', text: '#ffffff' },
  brown: { body: '#9a5b2a', edge: '#5a3212', tongue: '#b8743d', lace: '#f3e3cf', text: '#ffffff' },
};
module.exports = function cipo(f = 'black', oldal = 'jobb') {
  const c = SZIN[f] || SZIN.black;
  // jobb cipő (az orra felfelé, a belső oldal balra)
  const body = 'M50 97 C38 97 33 88 34 74 C35 60 30 44 30 28 C30 11 38 3 48 3 C60 3 70 13 70 30 C70 47 66 61 65 75 C64 89 61 97 50 97 Z';
  const g = `<path d="${body}" fill="${c.body}" stroke="${c.edge}" stroke-width="3" stroke-linejoin="round"/>`
    + `<rect x="40" y="30" width="22" height="34" rx="9" fill="${c.tongue}"/>`
    + [36, 44, 52, 60].map((y) => `<line x1="40" y1="${y}" x2="62" y2="${y}" stroke="${c.lace}" stroke-width="3" stroke-linecap="round"/>`).join('');
  const tr = oldal === 'bal' ? ' transform="translate(100 0) scale(-1 1)"' : '';
  return `<svg viewBox="0 0 100 100" width="1em" height="1em" style="display:block;overflow:visible" xmlns="http://www.w3.org/2000/svg">`
    + `<g${tr}>${g}</g>`
    + `<text x="50" y="91" text-anchor="middle" font-family="Segoe UI, sans-serif" font-weight="900" font-size="24" fill="${c.text}">${oldal === 'bal' ? 'B' : 'J'}</text>`
    + `</svg>`;
};
