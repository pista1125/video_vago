// Egyetlen zokni rajza (SVG szövegként) – a 🧦 emoji egy PÁRT mutat, ezért az ábrákon ezt használjuk.
//   zokni('black') | zokni('white')   ->  '<svg …>'  (mérete 1em, tehát a betűméret szabja meg)
const SZIN = {
  black: { body: '#2c313d', cuff: '#1a1d25', stripe: '#8a93a8', patch: '#151821', line: '#0d0f14' },
  white: { body: '#ffffff', cuff: '#eef1f8', stripe: '#8fa0c8', patch: '#d3daea', line: '#7d8bb3' },
};
module.exports = function zokni(f = 'white') {
  const c = SZIN[f] || SZIN.white;
  const body = 'M34 14 L62 14 L62 56 Q62 63 69 66 L86 73 Q97 78 94 88 Q91 97 80 95 L46 92 Q31 90 32 75 Z';
  return `<svg viewBox="0 0 100 100" width="1em" height="1em" style="display:block;overflow:visible" xmlns="http://www.w3.org/2000/svg">`
    + `<path d="${body}" fill="${c.body}"/>`
    + `<path d="M80 72 Q97 78 94 88 Q91 97 80 95 L77 95 Q85 84 80 72 Z" fill="${c.patch}"/>`
    + `<path d="M32 74 Q31 90 46 92 L49 92 Q45 81 34 70 Z" fill="${c.patch}"/>`
    + `<rect x="34" y="27" width="28" height="4" fill="${c.stripe}"/><rect x="34" y="34" width="28" height="4" fill="${c.stripe}"/>`
    + `<path d="${body}" fill="none" stroke="${c.line}" stroke-width="2.5" stroke-linejoin="round"/>`
    + `<rect x="32" y="6" width="32" height="14" rx="4" fill="${c.cuff}" stroke="${c.line}" stroke-width="2.5"/>`
    + `</svg>`;
};
