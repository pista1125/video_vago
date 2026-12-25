// 15. Statisztika – közös diagramrajzoló a témakör minden videójához. Az engine-t nem módosítja; kész svg-t ad az `abra` elemhez.
//   const D = require('../../diagram');
//   const F = D.oszlop({ cimkek: ['1', '2', '3'], ertekek: [2, 5, 4], y: 'fő', r: true });
//   …   show: [D.TR('d', F, 'oszlopdiagram: …', 560), cs('d', { mutat: ['o0', 'o1', 'o2'] })]
// KÖZÖS BEÁLLÍTÁSOK: W, H (px; alap 620 × 440), m: betűméret (alap 34), r: kezdetben rejtett részek: true = minden adat (a tengely, a rács látszik), vagy kulcsok listája, pl. ['o2', 'e'].
//   Színek: 'blue', 'green', 'red', 'amber', 'purple', 'cyan', 'szurke', 'ink'. Tizedesvessző és ezres köz magától kerül a számokba.
//   Az r listában a szám nélküli előtag az egész családot rejti ('e' → 'e0', 'e1', …); a 'd0_t' típusú kulcsokat teljes nevükkel írd.
//   A rejtett oszlop, vonal, görbe megjelenéskor „kinő” / megrajzolódik. A kulcsok a cs() mutat / rejt / szin listájába valók ('a+b': egyszerre).
// oszlop(o)   cimkek, ertekek VAGY sorozatok: [{ nev, ertekek, szin }] (egymás melletti oszlopok, jelmagyarázattal), min (alap 0), max, lepes, y, x (tengelyfelirat), szin vagy szinek: [...],
//             fekvo: true (sávdiagram), ertek: true (érték az oszlop végén) | false, res: oszlopok közti rés aránya (alap 0.35)
//             Kulcsok: 'o0', 'o1', … (több sorozatnál 'o0_1': 0. sorozat, 1. címke), értékfeliratok: 'e0' / 'e0_1'. CSONKÍTOTT TENGELY: min > 0 → a tengelyen törésjel ('tores' kulcs).
// kor(o)      adatok: [{ nev, ertek, szin }], R (alap 165), belul: 'szazalek' | 'fok' | 'ertek' | false (alap 'szazalek'), kivul: true (a név a cikk mellett) | false, jel: true (jelmagyarázat jobbra)
//             12 órától az óramutató járása szerint. Kulcsok: 'c0', … (cikk), 'b0', … (belső felirat), 'n0', … (név), 'f0', … (szögív a középpontnál, kezdetben mindig rejtett)
// vonal(o)    cimkek VAGY xek: [számok] (valódi számtengely), sorozatok: [{ nev, ertekek, szin, szagg }], min, max, lepes, y, x, pontok: false, ertek: true;  kulcsok: 'v0' (vonal), 'p0' (pontjai), 'e0' (értékei)
//             lepcso: true → nem köti össze ferdén.  Kumulált gyakorisághoz: xek = osztályhatárok; seged: [{ x, y, k, szin }] szaggatott leolvasó vonalak.
// hiszt(o)    hatarok: [0, 10, 20, 40], magas: [oszlopmagasságok] (egyenlőtlen osztálynál a sűrűség!), max, lepes, y, x, felirat: ['8 fő', …] az oszlopban;  kulcsok: 'h0', …, feliratok 'e0', …, 'poli' (gyakorisági poligon, ha poli: true)
// (Az 'iq' és a 'te' kapocs ugyanott van: egyszerre csak az egyik látsszon, a másikat rejtsd el.)
// doboz(o)    min, max, lepes, x, dobozok: [{ nev, adat: [min, Q1, medián, Q3, max], szin, kiugro: [..] }], felirat: true (a számok a doboz fölött);
//             kulcsok az i. dobozhoz: 'd0_t' (téglalap), 'd0_m' (medián), 'd0_b' (bajusz), 'd0_k' (kiugró), számok: 'd0_f0' … 'd0_f4' (min, Q1, medián, Q3, max), 'd0_iq' (Q3 − Q1 kapocs, 'd0_te' terjedelem-kapocs: mindkettő kezdetben mindig rejtett)
// pontok(o)   adat: [..] pontdiagram a számegyenesen (az egyforma értékek egymás fölé), min, max, lepes, atlag, median, szoras: szám;  kulcsok: 'p0', … (az adat sorrendjében), 'atlag', 'median', 'sav' (átlag ± szórás), 'elt' (eltérések az átlagtól)
// felho(o)    pontfelhő: adat: [[x, y], …], xmin, xmax, xlepes, min, max, lepes, x, y, egyenes: [[x1, y1], [x2, y2]];  kulcsok: 'p', 'egy'
// harang(o)   mu, sz (szórás), x;  kulcsok: 'g' (görbe), 's1', 's2', 's3' (átlag ± 1, 2, 3 szórás sávja), 't1', 't2', 't3' (68% / 95% / 99,7% feliratok)
// adatsor(adat, o)  számkártyák egy sorban: s (kártyaszélesség, alap 78);  kulcsok: 'a0', … ; 'med' (a középső 1 vagy 2 kártya kerete), 'also', 'felso' (az alsó és felső fél kapcsa; páratlan elemszámnál a középső kimarad), 'q1', 'q3' (keretek): ezek mindig rejtve indulnak
//             RENDEZÉS: cs('id', { mozgat: D.rendez(adat, o) }) – a kártyák növekvő sorrendbe csúsznak. A 'med', 'also', … a RENDEZETT sorhoz valók. rendezve: true → eleve rendezett.
// tabla(sorok, o)   sorok: [['jegy', '1', '2'], ['fő', '3', '5']], fej: 'sor' | 'oszlop' | 'mind' (kiemelt fejléc: első sor / első oszlop / mindkettő; alap 'oszlop'), szel: [oszlopszélességek] vagy szám, mag: sormagasság;  kulcsok (csak a szöveg): 'c1_2' (1. sor, 2. oszlop, 0-tól), háttér: 'h1_2' (szin-hez)
// egyben([svg, …], 'le' | 'mellett')   több ábra egy svg-ben: egy dián CSAK EGY bal oldali ábra lehet! A kulcsok közösek, ezért ne ütközzenek (elotag(svg, 'x') minden kulcs elé x-et tesz).
// alatta(lecke)     module.exports = D.alatta({ … }): ahol egy dián két TR ábra van, a másodikat magától az első alá teszi (a második a saját lépésénél jelenik meg).
// Számoló segédek (ellenőrzéshez és felirathoz): hu(x, tizedes), atlag(L), szoras(L) (n-nel osztva), median(L), kvart(L) → [min, Q1, med, Q3, max] (páratlannál a középső kimarad), modusz(L) → [..]
const A = require('../../engine/abrak');
const { alatta } = require('../14_tergeometria/03_gula_kup/abrak143');
const TON = { ...A.TON, blue: '#2b5ce6', green: '#0f9d63', red: '#d6334a', amber: '#c77700', purple: '#7c4dff', cyan: '#0a8fb0', szurke: '#5b678c', ink: '#0f1b3d' };
const VIL = { blue: '#a9c0ff', green: '#a6e3c5', red: '#f7b3bc', amber: '#ffdf8a', purple: '#d3c2ff', cyan: '#a8e2ee', szurke: '#d5dcec', ink: '#b9c2d9' };
const SOR = ['blue', 'amber', 'green', 'red', 'purple', 'cyan', 'szurke'];
const sz = (c) => TON[c] || c, vil = (c) => VIL[c] || c, f1 = (x) => (+x).toFixed(1);
const hu = (x, t) => { if (typeof x !== 'number') return String(x); const s = (t == null ? String(+x.toFixed(4)) : x.toFixed(t)).replace('-', '−').split('.'); return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, s[0].replace('−', '').length > 4 ? '\u00a0' : '') + (s[1] ? ',' + s[1] : ''); };
const atlag = (L) => L.reduce((a, b) => a + b, 0) / L.length, szoras = (L) => { const a = atlag(L); return Math.sqrt(L.reduce((s, x) => s + (x - a) ** 2, 0) / L.length); };
const rend = (L) => [...L].sort((a, b) => a - b), median = (L) => { const r = rend(L), n = r.length; return n % 2 ? r[(n - 1) / 2] : (r[n / 2 - 1] + r[n / 2]) / 2; };
const kvart = (L) => { const r = rend(L), n = r.length, h = Math.floor(n / 2); return [r[0], median(r.slice(0, h)), median(r), median(r.slice(n - h)), r[n - 1]]; };
const modusz = (L) => { const g = {}; L.forEach((x) => { g[x] = (g[x] || 0) + 1; }); const m = Math.max(...Object.values(g)); return Object.keys(g).filter((k) => g[k] === m).map(Number); };

// ---- alapelemek
const szel = (s, m) => String(s).replace(/<[^>]*>/g, '').length * m * 0.47;
const tspan = (s, m) => String(s).replace(/<sub>(.*?)<\/sub>/g, `<tspan dy="${f1(m * 0.22)}" font-size="${f1(m * 0.66)}">$1</tspan><tspan dy="${f1(-m * 0.22)}">\u200b</tspan>`).replace(/<sup>(.*?)<\/sup>/g, `<tspan dy="${f1(-m * 0.35)}" font-size="${f1(m * 0.66)}">$1</tspan><tspan dy="${f1(m * 0.35)}">\u200b</tspan>`);
const T = (x, y, s, m, c = 'ink', a = 'middle', halo = true, e = '') => `<text x="${f1(x)}" y="${f1(y)}" font-size="${m}" text-anchor="${a}" dominant-baseline="central" fill="${sz(c)}"${halo ? ' stroke="#ffffff" stroke-width="8" paint-order="stroke" stroke-linejoin="round"' : ''} ${e}>${tspan(typeof s === 'number' ? hu(s) : s, m)}</text>`;
const V = (x1, y1, x2, y2, c = 'szurke', w = 3, e = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${sz(c)}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const SZ = 'stroke-dasharray="9 9"';
const huz = (d, c, w, cap = 'round') => `<path class="huz" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"/>`;
const lap = (W, H, b) => A.svg(Math.round(W), Math.round(H), `<rect x="0" y="0" width="${Math.round(W)}" height="${Math.round(H)}" rx="22" fill="#ffffff"/>${b}`);
const G = (o) => (k, body, mindig) => A.resz(k, body, mindig || o.r === true || (Array.isArray(o.r) && o.r.some((x) => x === k || (k.startsWith(x) && /^\d/.test(k.slice(x.length)) && !/\d$/.test(x)))));
const lepeskoz = (d) => { const p = 10 ** Math.floor(Math.log10(d / 5)), q = d / 5 / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10) * p; };
const osztas = (a, b, l) => { const L = []; for (let i = 0; a + i * l <= b + 1e-9; i++) L.push(+(a + i * l).toFixed(6)); return L; };
const TR = (id, svg, leiras, w) => { const s = +(svg.match(/^<svg width="(\d+)"/) || [])[1] || 600; return { ...A.abra(id, svg, leiras), bal: true, w: Math.max(w || s, w ? 0 : 360) }; };

// függőleges értéktengelyes keret: rács, beosztás, törésjel
function keret(o, mind) {
  const W = o.W || 620, H = o.H || 440, m = o.m || 34, min = o.min || 0, l0 = o.lepes || lepeskoz(Math.max(...mind, min + 1e-9) - min || 1), max = o.max != null ? o.max : min + Math.ceil((Math.max(...mind) - min) / l0 + 0.15) * l0;
  const L = osztas(min, max, l0), jel = o.sorozatok && o.sorozatok.some((s) => s.nev) && o.jel !== false;
  const x0 = 26 + Math.max(...L.map((v) => szel(hu(v), m))) + 8, x1 = W - (o.jobb || 24), y1 = (o.y ? m + 26 : 26) + (jel ? m + 16 : 0), y0 = H - (m + 24) - (o.x ? m + 4 : 0);
  const Y = (v) => y0 - (v - min) / (max - min) * (y0 - y1);
  let b = L.map((v) => V(x0, Y(v), x1, Y(v), v === min ? 'szurke' : '#dfe5f3', v === min ? 4 : 2.5) + T(x0 - 12, Y(v), v, m, 'szurke', 'end', false)).join('') + V(x0, y0, x0, y1 - 14, 'szurke', 4);
  if (o.y) b += T(12, m / 2 + 8, o.y, m, 'szurke', 'start', false);
  if (o.x) b += T((x0 + x1) / 2, H - m / 2 - 8, o.x, m, 'szurke', 'middle', false);
  if (jel) { let x = x0; o.sorozatok.forEach((s, i) => { if (!s.nev) return; const c = s.szin || SOR[i], y = y1 - m / 2 - 18; b += `<rect x="${f1(x)}" y="${f1(y - 12)}" width="24" height="24" rx="5" fill="${vil(c)}" stroke="${sz(c)}" stroke-width="3"/>` + T(x + 34, y, s.nev, m, c, 'start', false); x += 34 + szel(s.nev, m) + 34; }); }
  if (min > 0) { const y = y0 - Math.min(34, (y0 - Y(min + l0)) / 2 + 6); b += A.resz('tores', `<path d="M${f1(x0)} ${f1(y + 9)}l-11 -5 22 -8 -11 -5" fill="none" stroke="#ffffff" stroke-width="12"/><path d="M${f1(x0)} ${f1(y + 11)}l-12 -6 24 -9 -12 -6" fill="none" stroke="${TON.red}" stroke-width="4" stroke-linejoin="round"/>`); }
  return { W, H, m, min, max, x0, x1, y0, y1, Y, b };
}
const rud = (x, y0, y, w, c) => { if (Math.abs(y0 - y) < 0.5) return V(x - w / 2, y0, x + w / 2, y0, c, 5); return `<path class="huz" pathLength="1" d="M${f1(x)} ${f1(y0)}V${f1(y)}" fill="none" stroke="${vil(c)}" stroke-width="${f1(w)}" stroke-linecap="butt"/><rect x="${f1(x - w / 2)}" y="${f1(Math.min(y, y0))}" width="${f1(w)}" height="${f1(Math.abs(y0 - y))}" fill="none" stroke="${sz(c)}" stroke-width="4"/>`; };

function oszlop(o) {
  const S = o.sorozatok || [{ ertekek: o.ertekek, szin: o.szin }], tobb = !!o.sorozatok, n = o.cimkek.length, res = o.res == null ? 0.35 : o.res, g = G(o);
  const kk = (p, i, j) => (tobb ? `${p}${i}_${j}` : p + j), szi = (i, j) => (o.szinek && o.szinek[tobb ? i : j]) || S[i].szin || (tobb ? SOR[i] : 'blue');
  if (o.fekvo) {
    const W = o.W || 620, m = o.m || 34, H = o.H || Math.max(220, n * 74 * (tobb ? 1.3 : 1) + 70), min = o.min || 0, mx = Math.max(...S.flatMap((s) => s.ertekek)), l = o.lepes || lepeskoz(mx - min), max = o.max != null ? o.max : min + Math.ceil((mx - min) / l + 0.15) * l;
    const x0 = 30 + Math.max(...o.cimkek.map((c) => szel(c, m))), x1 = W - 40, y1 = 20, y0 = H - m - 22 - (o.y ? m + 4 : 0), X = (v) => x0 + (v - min) / (max - min) * (x1 - x0), d = (y0 - y1) / n, w = d * (1 - res) / S.length;
    let b = osztas(min, max, l).map((v) => V(X(v), y1, X(v), y0, v === min ? 'szurke' : '#dfe5f3', v === min ? 4 : 2.5) + T(X(v), y0 + m / 2 + 8, v, m, 'szurke', 'middle', false)).join('') + (o.y ? T((x0 + x1) / 2, H - m / 2 - 6, o.y, m, 'szurke', 'middle', false) : '');
    o.cimkek.forEach((c, j) => { b += T(x0 - 14, y1 + d * (j + 0.5), c, m, 'ink', 'end', false); S.forEach((s, i) => { const y = y1 + d * j + d * res / 2 + w * (i + 0.5), v = s.ertekek[j], q = szi(i, j); if (v == null) return;
      b += g(kk('o', i, j), `<path class="huz" pathLength="1" d="M${f1(x0)} ${f1(y)}H${f1(X(v))}" fill="none" stroke="${vil(q)}" stroke-width="${f1(w)}"/><rect x="${f1(x0)}" y="${f1(y - w / 2)}" width="${f1(X(v) - x0)}" height="${f1(w)}" fill="none" stroke="${sz(q)}" stroke-width="4"/>`);
      if (o.ertek !== false) b += g(kk('e', i, j), T(X(v) + 10, y, v, m, q, 'start')); }); });
    if (min > 0) b += A.resz('tores', `<path d="M${f1(x0 + 8)} ${f1(y0)}l5 -12 8 24 5 -12" fill="none" stroke="${TON.red}" stroke-width="4"/>`);
    return lap(W, H, b);
  }
  const K = keret(o, S.flatMap((s) => s.ertekek.filter((v) => v != null))), d = (K.x1 - K.x0) / n, w = d * (1 - res) / S.length; let b = K.b;
  o.cimkek.forEach((c, j) => { b += T(K.x0 + d * (j + 0.5), K.y0 + K.m / 2 + 10, c, K.m, 'ink', 'middle', false); S.forEach((s, i) => { const v = s.ertekek[j], x = K.x0 + d * j + d * res / 2 + w * (i + 0.5), q = szi(i, j); if (v == null) return;
    b += g(kk('o', i, j), rud(x, K.y0, K.Y(v), w, q)); if (o.ertek !== false) b += g(kk('e', i, j), T(x, K.Y(v) - K.m / 2 - 6, v, K.m, q)); }); });
  return lap(K.W, K.H, b);
}
const pol = (cx, cy, r, f) => [cx + r * Math.sin(f * Math.PI / 180), cy - r * Math.cos(f * Math.PI / 180)];
function kor(o) {
  const L = o.adatok, R = o.R || 165, m = o.m || 34, N = L.reduce((s, a) => s + a.ertek, 0), g = G(o), kivul = o.kivul == null ? !o.jel : o.kivul, bel = o.belul == null ? 'szazalek' : o.belul;
  let f = 0; const C = L.map((a, i) => { const s = a.ertek / N * 360, c = { a, i, f0: f, f1: f + s, k: f + s / 2, s, q: a.szin || SOR[i % SOR.length] }; f += s; return c; });
  let bal = 24, jobb = 24, fent = 24, lent = 24;
  if (kivul) C.forEach((c) => { const [x, y] = pol(0, 0, R + 16, c.k), w = szel(c.a.nev, m), s = Math.sin(c.k * Math.PI / 180); c.a0 = Math.abs(s) < 0.25 ? 'middle' : s > 0 ? 'start' : 'end'; c.p = [x, y + (Math.abs(s) < 0.25 ? (y < 0 ? -m / 2 : m / 2) : 0)];
    const l = c.a0 === 'middle' ? x - w / 2 : c.a0 === 'start' ? x : x - w; bal = Math.max(bal, -l - R + 14); jobb = Math.max(jobb, l + w - R + 14); fent = Math.max(fent, -c.p[1] - R + m / 2 + 10); lent = Math.max(lent, c.p[1] - R + m / 2 + 10); });
  const jw = o.jel ? 60 + Math.max(...L.map((a) => szel(a.nev, m))) + 20 : 0, cx = bal + R, cy = fent + R, W = bal + 2 * R + (o.jel ? 34 + jw : jobb), H = Math.max(fent + 2 * R + lent, o.jel ? L.length * (m + 16) + 40 : 0); let b = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${R}" fill="#f4f6fc" stroke="${TON.szurke}" stroke-width="3"/>`;
  C.forEach((c) => { const [x0, y0] = pol(cx, cy, R, c.f0), [x1, y1] = pol(cx, cy, R, c.f1); b += g('c' + c.i, c.s > 359.9 ? `<circle data-sz="" cx="${f1(cx)}" cy="${f1(cy)}" r="${R}" fill="${vil(c.q)}" stroke="${sz(c.q)}" stroke-width="4"/>` : `<path data-sz="" d="M${f1(cx)} ${f1(cy)}L${f1(x0)} ${f1(y0)}A${R} ${R} 0 ${c.s > 180 ? 1 : 0} 1 ${f1(x1)} ${f1(y1)}Z" fill="${vil(c.q)}" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/>`); });
  C.forEach((c) => {
    if (bel) { const t = c.a.felirat || (bel === 'fok' ? hu(+c.s.toFixed(1)) + '°' : bel === 'ertek' ? hu(c.a.ertek) : hu(+(c.s / 3.6).toFixed(1)) + '%'), [x, y] = pol(cx, cy, R * (c.s < 40 ? 0.74 : 0.62), c.k); b += g('b' + c.i, T(x, y, t, m, 'ink', 'middle', false)); }
    if (kivul) b += g('n' + c.i, T(cx + c.p[0], cy + c.p[1], c.a.nev, m, c.q, c.a0, false));
    if (c.s < 359.9) { const r = 40, [x0, y0] = pol(cx, cy, r, c.f0), [x1, y1] = pol(cx, cy, r, c.f1); b += g('f' + c.i, `<path d="M${f1(cx)} ${f1(cy)}L${f1(x0)} ${f1(y0)}A${r} ${r} 0 ${c.s > 180 ? 1 : 0} 1 ${f1(x1)} ${f1(y1)}Z" fill="#ffffff" fill-opacity="0.75" stroke="${sz(c.q)}" stroke-width="4"/>`, true); }
    if (o.jel) { const x = cx + R + 34, y = cy - (L.length - 1) * (m + 16) / 2 + c.i * (m + 16); b += g('n' + c.i, `<rect x="${f1(x)}" y="${f1(y - 14)}" width="28" height="28" rx="6" fill="${vil(c.q)}" stroke="${sz(c.q)}" stroke-width="3"/>` + T(x + 42, y, c.a.nev, m, 'ink', 'start', false)); }
  });
  return lap(W, H, b);
}
function vizszintes(K, xmin, xmax, l, m) { const X = (v) => K.x0 + (v - xmin) / (xmax - xmin) * (K.x1 - K.x0); return { X, b: osztas(xmin, xmax, l).map((v) => V(X(v), K.y0 - 6, X(v), K.y0 + 7, 'szurke', 4) + T(X(v), K.y0 + m / 2 + 12, v, m, 'szurke', 'middle', false)).join('') }; }
function vonal(o) {
  const S = o.sorozatok || [{ ertekek: o.ertekek, szin: o.szin }], g = G(o), K = keret({ ...o, jobb: o.jobb || 40 }, S.flatMap((s) => s.ertekek.filter((v) => v != null))), n = (o.xek || o.cimkek).length; let b = K.b, X;
  if (o.xek) { const a = o.xmin != null ? o.xmin : o.xek[0], z = o.xmax != null ? o.xmax : o.xek[n - 1], q = vizszintes(K, a, z, o.xlepes || lepeskoz(z - a), K.m); b += q.b; X = (i) => q.X(o.xek[i]); X.v = q.X; }
  else { const d = (K.x1 - K.x0) / n; X = (i) => K.x0 + d * (i + 0.5); b += o.cimkek.map((c, i) => T(X(i), K.y0 + K.m / 2 + 10, c, K.m, 'ink', 'middle', false)).join(''); }
  (o.seged || []).forEach((s) => { b += A.resz(s.k || 'seged', `<path d="M${f1(K.x0)} ${f1(K.Y(s.y))}H${f1(X.v(s.x))}V${f1(K.y0)}" fill="none" stroke="${sz(s.szin || 'red')}" stroke-width="4" ${SZ}/>`, true); });
  S.forEach((s, i) => { const q = s.szin || SOR[i], P = s.ertekek.map((v, j) => (v == null ? null : [X(j), K.Y(v), v])).filter(Boolean), d = P.map((p, j) => (j ? (o.lepcso ? `H${f1(p[0])}V${f1(p[1])}` : `L${f1(p[0])} ${f1(p[1])}`) : `M${f1(p[0])} ${f1(p[1])}`)).join('');
    b += g('v' + i, s.szagg ? `<path d="${d}" fill="none" stroke="${sz(q)}" stroke-width="5" ${SZ}/>` : huz(d, sz(q), 6));
    if (o.pontok !== false) b += g('p' + i, P.map((p) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="8" fill="${sz(q)}"/>`).join(''));
    if (o.ertek) b += g('e' + i, P.map((p) => T(p[0], p[1] - K.m / 2 - 10, p[2], K.m, q)).join('')); });
  return lap(K.W, K.H, b);
}
function hiszt(o) {
  const h = o.hatarok, K = keret({ ...o, jobb: 40 }, o.magas), g = G(o), m = K.m, X = (v) => K.x0 + (v - h[0]) / (h[h.length - 1] - h[0]) * (K.x1 - K.x0); let b = K.b + h.map((v) => V(X(v), K.y0 - 6, X(v), K.y0 + 7, 'szurke', 4) + T(X(v), K.y0 + m / 2 + 12, v, m, 'szurke', 'middle', false)).join('');
  o.magas.forEach((v, i) => { const x = (X(h[i]) + X(h[i + 1])) / 2, q = (o.szinek && o.szinek[i]) || o.szin || 'blue'; b += g('h' + i, rud(x, K.y0, K.Y(v), X(h[i + 1]) - X(h[i]), q)); });
  (o.felirat || []).forEach((s, i) => { if (s == null) return; const x = (X(h[i]) + X(h[i + 1])) / 2, bent = K.y0 - K.Y(o.magas[i]) > m + 14 && szel(s, m) < X(h[i + 1]) - X(h[i]) - 6; b += g('e' + i, T(x, bent ? (K.Y(o.magas[i]) + K.y0) / 2 : K.Y(o.magas[i]) - m / 2 - 6, s, m, 'ink', 'middle', !bent)); });
  if (o.poli) { const P = o.magas.map((v, i) => [(X(h[i]) + X(h[i + 1])) / 2, K.Y(v)]); b += g('poli', huz('M' + P.map((p) => p.map(f1).join(' ')).join('L'), TON.red, 5) + P.map((p) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="7" fill="${TON.red}"/>`).join('')); }
  return lap(K.W, K.H, b);
}
const kapocs = (x1, x2, y, c, s, m, le) => { const d = le ? 12 : -12; return `<path d="M${f1(x1)} ${f1(y - d)}V${f1(y)}H${f1(x2)}V${f1(y - d)}" fill="none" stroke="${sz(c)}" stroke-width="4" stroke-linejoin="round"/>` + (s ? T((x1 + x2) / 2, y + (le ? 1 : -1) * (m / 2 + 6), s, m, c) : ''); };
function szamegy(o, H) { const W = o.W || 640, m = o.m || 34, x0 = 44 + (o.balpad || 0), x1 = W - 44, y0 = H - m - 24 - (o.x ? m + 2 : 0), X = (v) => x0 + (v - o.min) / (o.max - o.min) * (x1 - x0), l = o.lepes || lepeskoz(o.max - o.min);
  return { W, m, X, y0, x0, x1, b: V(x0 - 14, y0, x1 + 14, y0, 'szurke', 4) + osztas(o.min, o.max, l).map((v) => V(X(v), y0 - 8, X(v), y0 + 8, 'szurke', 4) + T(X(v), y0 + m / 2 + 12, v, m, 'szurke', 'middle', false)).join('') + (o.x ? T((x0 + x1) / 2, H - m / 2 - 6, o.x, m, 'szurke', 'middle', false) : '') }; }
function doboz(o) {
  const D = o.dobozok, m = o.m || 34, fel = o.felirat !== false, nev = D.some((d) => d.nev), sor = (nev ? m + 8 : 0) + (fel ? m + 10 : 0) + 74 + 58, H = o.H || D.length * sor + m + 42 + (o.x ? m + 2 : 0), K = szamegy(o, H), g = G(o); let b = K.b;
  D.forEach((d, i) => { const q = d.szin || SOR[i], [a, q1, me, q3, z] = d.adat.map(K.X), y = 14 + i * sor + (nev ? m + 8 : 0) + (fel ? m + 10 : 0) + 32, h = 32, k = 'd' + i;
    if (d.nev) b += T(K.x0 - 10, 14 + i * sor + m / 2, d.nev, m, q, 'start', false);
    b += g(k + '_b', V(a, y, q1, y, q, 5) + V(q3, y, z, y, q, 5) + V(a, y - 18, a, y + 18, q, 5) + V(z, y - 18, z, y + 18, q, 5));
    b += g(k + '_t', `<rect data-sz="" x="${f1(q1)}" y="${y - h}" width="${f1(q3 - q1)}" height="${2 * h}" fill="${vil(q)}" stroke="${sz(q)}" stroke-width="5" stroke-linejoin="round"/>`) + g(k + '_m', V(me, y - h, me, y + h, 'red', 8));
    if (d.kiugro) b += g(k + '_k', d.kiugro.map((v) => `<circle cx="${f1(K.X(v))}" cy="${y}" r="9" fill="#ffffff" stroke="${TON.red}" stroke-width="4"/>`).join(''));
    if (fel) d.adat.forEach((v, j) => { b += g(`${k}_f${j}`, T([a, q1, me, q3, z][j], y - h - m / 2 - 6, v, m, j === 2 ? 'red' : q)); });
    b += g(k + '_iq', kapocs(q1, q3, y + h + 14, 'purple', hu(+(d.adat[3] - d.adat[1]).toFixed(4)), m, true), true) + g(k + '_te', kapocs(a, z, y + h + 14, 'green', hu(+(d.adat[4] - d.adat[0]).toFixed(4)), m, true), true); });
  return lap(K.W, H, b);
}
function pontok(o) {
  const g = G(o), db = {}, H0 = {}; o.adat.forEach((v) => { H0[v] = (H0[v] || 0) + 1; }); const m = o.m || 34, mx = Math.max(...Object.values(H0)), s = o.s || 34, H = o.H || mx * s + 2 * m + 92 + (o.x ? m : 0), K = szamegy(o, H), a = o.atlag != null ? o.atlag : atlag(o.adat); let b = K.b, e = '';
  if (o.szoras != null) b += g('sav', `<rect x="${f1(K.X(a - o.szoras))}" y="${m + 22}" width="${f1(K.X(a + o.szoras) - K.X(a - o.szoras))}" height="${f1(K.y0 - m - 22)}" fill="${VIL.amber}" fill-opacity="0.55"/>`);
  if (o.atlag != null) b += g('atlag', V(K.X(a), m + 18, K.X(a), K.y0, 'red', 5, SZ) + T(K.X(a), m / 2 + 6, `átlag: ${hu(+a.toFixed(2))}`, m, 'red'));
  if (o.median != null) b += g('median', V(K.X(o.median), m + 18, K.X(o.median), K.y0, 'green', 5, SZ) + T(K.X(o.median), m / 2 + 6, `medián: ${hu(o.median)}`, m, 'green'));
  const P = o.adat.map((v) => { const j = db[v] = (db[v] || 0) + 1; return [K.X(v), K.y0 - 8 - s * (j - 0.5)]; });
  P.forEach((p) => { if (Math.abs(p[0] - K.X(a)) > 3) e += V(p[0], p[1], K.X(a), p[1], 'purple', 4); }); b += g('elt', e || V(0, 0, 0, 0), true);
  P.forEach((p, i) => { b += g('p' + i, `<circle data-sz="" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(s * 0.42)}" fill="${VIL.blue}" stroke="${TON.blue}" stroke-width="4"/>`); }); return lap(K.W, H, b);
}
function felho(o) {
  const g = G(o), K = keret({ ...o, jobb: 40 }, o.adat.map((p) => p[1])), q = vizszintes(K, o.xmin, o.xmax, o.xlepes || lepeskoz(o.xmax - o.xmin), K.m); let b = K.b + q.b;
  if (o.egyenes) b += g('egy', huz('M' + o.egyenes.map((p) => `${f1(q.X(p[0]))} ${f1(K.Y(p[1]))}`).join('L'), TON.red, 5));
  return lap(K.W, K.H, b + g('p', o.adat.map((p) => `<circle cx="${f1(q.X(p[0]))}" cy="${f1(K.Y(p[1]))}" r="9" fill="${VIL.blue}" stroke="${TON.blue}" stroke-width="4"/>`).join('')));
}
function harang(o) {
  const W = o.W || 640, H = o.H || 400, m = o.m || 32, g = G(o), y0 = H - m - 26 - (o.x ? m : 0), X = (z) => W / 2 + z * (W - 90) / 7, Y = (z) => y0 - Math.exp(-z * z / 2) * (y0 - 3 * m - 70); let b = '';
  const iv = (a, c) => Array.from({ length: 61 }, (_, i) => { const z = a + (c - a) * i / 60; return `${f1(X(z))} ${f1(Y(z))}`; }).join('L');
  [3, 2, 1].forEach((s) => { b += g('s' + s, `<path d="M${f1(X(-s))} ${f1(y0)}L${iv(-s, s)}L${f1(X(s))} ${f1(y0)}Z" fill="${[0, VIL.blue, VIL.green, VIL.amber][s]}" fill-opacity="0.8"/>`); });
  b += V(20, y0, W - 20, y0, 'szurke', 4) + [-3, -2, -1, 0, 1, 2, 3].map((z) => V(X(z), y0 - 7, X(z), y0 + 7, 'szurke', 4) + T(X(z), y0 + m / 2 + 12, +(o.mu + z * o.sz).toFixed(4), m, z ? 'szurke' : 'red', 'middle', false)).join('') + (o.x ? T(W / 2, H - m / 2 - 4, o.x, m, 'szurke', 'middle', false) : '') + g('g', huz('M' + iv(-3.4, 3.4), TON.blue, 6));
  [1, 2, 3].forEach((s) => { const y = 3 * m + 46 - (s - 1) * (m + 14); b += g('t' + s, V(X(-s), y, X(s), y, 'szurke', 3) + V(X(-s), y - 8, X(-s), y + 8, 'szurke', 3) + V(X(s), y - 8, X(s), y + 8, 'szurke', 3) + T(X(0), y, ['', '68%', '95%', '99,7%'][s], m, ['', 'blue', 'green', 'amber'][s])); });
  return lap(W, H, b);
}
const rendez = (adat, o = {}) => { const w = (o.s || 78) + 10, r = adat.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), K = {}; r.forEach(([, i], j) => { if (i !== j) K['a' + i] = [(j - i) * w, 0]; }); return K; };
function adatsor(adat, o = {}) {
  const L = o.rendezve ? rend(adat) : adat, n = L.length, s = o.s || 78, w = s + 10, m = o.m || 38, g = G(o), h = 64, y = 62, W = n * w + 30, H = y + h + 62, x = (i) => 20 + i * w, f = Math.floor(n / 2), k = Math.floor(f / 2); let b = '';
  L.forEach((v, i) => { b += g('a' + i, `<rect data-sz="" x="${x(i)}" y="${y}" width="${s}" height="${h}" rx="12" fill="#eef3ff" stroke="${TON.blue}" stroke-width="3"/>` + T(x(i) + s / 2, y + h / 2, v, m, 'ink', 'middle', false)); });
  const ker = (a, c, q, nev) => `<rect x="${x(a) - 5}" y="${y - 5}" width="${(c - a) * w + s + 10}" height="${h + 10}" rx="15" fill="none" stroke="${sz(q)}" stroke-width="6"/>` + T((x(a) + x(c) + s) / 2, y - 30, nev, 34, q);
  const kozep = (a, l) => (l % 2 ? [a + (l - 1) / 2, a + (l - 1) / 2] : [a + l / 2 - 1, a + l / 2]);
  b += g('also', kapocs(x(0), x(f - 1) + s, y + h + 24, 'green', 'alsó fél', 32, true), true) + g('felso', kapocs(x(n - f), x(n - 1) + s, y + h + 24, 'purple', 'felső fél', 32, true), true);
  b += g('q1', ker(...kozep(0, f), 'green', 'Q<sub>1</sub>'), true) + g('q3', ker(...kozep(n - f, f), 'purple', 'Q<sub>3</sub>'), true) + g('med', ker(...kozep(0, n), 'red', 'medián'), true);
  return lap(W, H, b);
}
function tabla(sorok, o = {}) {
  const m = o.m || 36, n = sorok[0].length, mag = o.mag || m + 26, fej = o.fej || 'oszlop', g = G(o), w = Array.isArray(o.szel) ? o.szel : Array.from({ length: n }, (_, j) => o.szel || Math.max(70, 30 + Math.max(...sorok.map((s) => szel(typeof s[j] === 'number' ? hu(s[j]) : s[j] == null ? '' : s[j], m) * 1.08)))), xs = w.reduce((L, v) => [...L, L[L.length - 1] + v], [14]), W = xs[n] + 14, H = sorok.length * mag + 28; let b = '';
  sorok.forEach((s, i) => s.forEach((v, j) => { const F = (fej !== 'oszlop' && i === 0) || (fej !== 'sor' && j === 0), x = xs[j], y = 14 + i * mag; b += A.resz(`h${i}_${j}`, `<rect data-sz="" x="${f1(x)}" y="${y}" width="${f1(w[j])}" height="${mag}" fill="${F ? '#dfe8ff' : '#ffffff'}" stroke="#9aa8cc" stroke-width="3"/>`); if (v == null || v === '') return; const t = T(x + w[j] / 2, y + mag / 2, v, m, F ? 'blue' : 'ink', 'middle', false); b += F && o.r === true ? t : g(`c${i}_${j}`, t); }));
  return lap(W, H, b);
}
const elotag = (svg, p) => svg.replace(/data-k="/g, `data-k="${p}`);
function egyben(L, irany = 'le', koz = 16) {
  const M = L.map((s) => { const m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); return [+m[1], +m[2], s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')]; }), le = irany === 'le', W = le ? Math.max(...M.map((m) => m[0])) : M.reduce((s, m) => s + m[0] + koz, -koz), H = le ? M.reduce((s, m) => s + m[1] + koz, -koz) : Math.max(...M.map((m) => m[1]));
  let p = 0; return A.svg(Math.round(W), Math.round(H), M.map(([w, h, s]) => { const x = le ? (W - w) / 2 : p, y = le ? p : (H - h) / 2; p += (le ? h : w) + koz; return `<g transform="translate(${f1(x)} ${f1(y)})">${s}</g>`; }).join(''));
}
module.exports = { TR, oszlop, kor, vonal, hiszt, doboz, pontok, felho, harang, adatsor, rendez, tabla, egyben, elotag, alatta, hu, atlag, szoras, median, kvart, modusz, TON, VIL };
