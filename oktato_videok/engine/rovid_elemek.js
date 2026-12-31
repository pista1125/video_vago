// Rövid írásmód a rövid álló videókhoz (rovid.js). Az utolsó paraméter mindenhol: { s, d, kf, … } (lásd rovid.js).
const T = (lepesek, els) => ({ tipus: 'tanar', lepesek: lepesek.map(L), els });
const A = (lepesek, els) => ({ tipus: 'anim', lepesek: lepesek.map(L), els });
const L = (x) => typeof x === 'string' ? { say: x } : { say: x[0], pause: x[1] };       // ['Tippelj!', 3] = utána 3 mp gondolkodás
const cim = (html, o) => ({ cls: 'cim', html, x: 110, y: 265, w: 860, kezdet: true, ...o });   // a tanár fölötti nagy felirat
const fo = (html, y, o) => ({ cls: 'focim', html, x: 40, y, w: 1000, ...o });                  // animáció címsora
const k = (html, x, y, o) => ({ cls: 'kezi', html, x, y, ir: true, ...o });                     // kézírás ceruzával
const sor = (bal, jobb, y, o) => ({ cls: 'kezi', html: `<span class="bal">${bal}</span> = ${jobb}`, y, egyenlo: 570, ir: true, irdur: 1.4, ...o });
const sav = (html, x, y, w, o) => ({ cls: 'sav', html: `<span>${html}</span>`, x, y, w, h: 120, ...o });                // kék sáv
const sarga = (html, x, y, w, o) => sav(html, x, y, w, { ...o, cls: 'sav s' });
const e = (html, x, y, o) => ({ cls: 'emoji', html, x, y, w: 300, ...o });
const kis = (html, x, y, o) => ({ cls: 'kisemoji', html, x, y, w: 140, h: 120, ...o });
const valasz = (html, y, o) => ({ cls: 'valasz', html: `<span>${html}</span>`, x: 130, y, w: 740, h: 150, ...o });
const hiba = (html, y, o) => ({ cls: 'hiba', html, x: 130, y, w: 820, h: 140, ...o });
const ora = (y, s, d, mp = 3, o) => ({ ora: mp, cls: 'ora', x: 425, y, w: 170, h: 170, s, d, ...o });
const pirula = (html, o) => ({ cls: 'pirula', html, x: 190, y: 1260, w: 620, h: 90, ...o });
const markas = (s) => pirula('DiákZóna · érettségi matek', { s, d: 0.4 });
const telefon = (kep, o) => ({ cls: 'telefon', kep, x: 250, y: 380, w: 580, h: 970, ...o });   // képernyőkép a lecke mappájából
module.exports = { T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon };
