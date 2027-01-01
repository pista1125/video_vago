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
const hiba = (html, y, o) => ({ cls: 'hiba', html: `<span>${html}</span>`, x: 130, y, w: 820, h: 140, ...o });
const ora = (y, s, d, mp = 3, o) => ({ ora: mp, cls: 'ora', x: 425, y, w: 170, h: 170, s, d, ...o });
const pirula = (html, o) => ({ cls: 'pirula', html, x: 190, y: 1260, w: 620, h: 90, ...o });
const markas = (s) => pirula('DiákZóna · érettségi matek', { s, d: 0.4 });
const telefon = (kep, o) => ({ cls: 'telefon', kep, x: 250, y: 380, w: 580, h: 970, ...o });   // képernyőkép a lecke mappájából
// „100 nap, 100 feladat” sorozat (a tetején számláló sáv van, ezért a tartalom y = 350-től indul)
const MEGALLIT = ['Állítsd meg, és próbáld meg!', 3];
const feladat = (forras, html, y, o) => ({ cls: 'feladat', html: `<small>${forras}</small>${html}`, x: 60, y, w: 960, ...o });
// a levezetés egy sora: egyforma betűméret, egymás alatti egyenlőségjelek, a sor végén a művelet; több elemet ad, ezért: ...lev(…)
const lev = (bal, jobb, muv, y, o = {}) => [
  { cls: 'kezi', html: `<span style="font-size:${o.fs || 104}px"><span class="bal">${bal}</span> ${o.jel || '='} ${jobb}</span>`, y, egyenlo: 400, ir: true, irdur: 1.3, ...o },
  ...(muv ? [{ cls: 'muv', html: muv, x: o.mx || 785, y: y + 8, s: o.s, d: (o.d || 0) + (o.irdur || 1.3) + 0.3 }] : [])];
// a videó utolsó mondata: élő óra (kedden és csütörtökön) vagy a megvehető videóanyag, váltakozó szöveggel; a zárókép felirata: sorozat.ajanlo = 'elo' | 'video'
const ELO = 'Ha élőben is gyakorolnál velem, kedden és csütörtökön 17 órakor várlak a diakzona.hu-n!';
const VIDEO = ['Ha videókkal készülnél az érettségire, vedd meg a videóanyagot a diakzona.hu-n!', 'A többi témát is így magyarázom el az érettségi videóimban. Megveheted őket a diakzona.hu-n!', 'Ha lépésről lépésre készülnél, az érettségi videóanyagot megtalálod a diakzona.hu-n!'];
const tort = (a, b) => `<span class="tort"><i>${a}</i><i>${b}</i></span>`;
// a feladat bemutatása: kártya, emoji, megállító mondat, majd a mondat végén induló 3 mp-es visszaszámláló (utana: true)
const kerdes = (say, forras, html, em, y = 850) => A([say, MEGALLIT], [
  feladat(forras, html, 360, { kezdet: true }), e(em, 390, y, { d: 1.2, kf: [{ s: 1, x: 60, dur: 0.5 }] }),
  k('<span style="font-size:108px;color:var(--lila)">Most te jössz!</span>', 380, y + 55, { s: 1, d: 0.7 }), ora(y + 280, 1, 0, 3, { utana: true })]);
module.exports = { ELO, VIDEO, tort, kerdes, MEGALLIT, feladat, lev, T, A, cim, fo, k, sor, sav, sarga, e, kis, valasz, hiba, ora, pirula, markas, telefon };
