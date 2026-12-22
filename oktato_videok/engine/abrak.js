// Kész, lépésenként mozgatható ábrák a render.html "abra" eleméhez.
//   const A = require('../../../../engine/abrak');
//   show: A.abra('p', A.pascal(6), 'Pascal-háromszög')      majd   { t: 'do', id: 'p', mutat: ['s0', 's1'], szin: [['p4_2', 'sarga']] }
// Az svg részein data-k a kulcs; data-r: kezdetben rejtett; data-sz: ezt az alakzatot színezi a "szin".
const C = { piros: '#f4a3ad', kek: '#9db8ff', zold: '#9fe0c0', sarga: '#ffdf80', lila: '#cdb8ff', feher: '#ffffff', szurke: '#dfe5f3' };
const INK = '#0f1b3d', VON = '#43507a';
const svg = (w, h, body, sz) => `<svg width="${sz || w}" height="${Math.round(h * (sz || w) / w)}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const abra = (id, html, leiras, egyeb) => ({ t: 'abra', id, html, leiras, ...egyeb });
const tx = (x, y, s, m = 44, o = {}) => `<text x="${x}" y="${y}" font-size="${m}" text-anchor="${o.a || 'middle'}" dominant-baseline="central" fill="${o.c || INK}"${o.halo ? ' stroke="#eef3ff" stroke-width="12" paint-order="stroke"' : ''}${o.k ? ` data-k="${o.k}"` : ''}${o.r ? ' data-r=""' : ''}>${s}</text>`;
const resz = (k, body, r) => `<g data-k="${k}"${r ? ' data-r=""' : ''}>${body}</g>`;
const huz = (d, szin = VON, w = 6, egyeb = '') => `<path class="huz" pathLength="1" d="${d}" fill="none" stroke="${szin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${egyeb}/>`;

// Színezhető tartományok: [{ k: 'A', d: 'M…Z', x, y, nev }]  -> do: szin: [['A', C.piros]]
const tartomanyok = (w, h, L, sz) => svg(w, h, L.map((t) => resz(t.k, `<path data-sz="" d="${t.d}" fill="#fff" stroke="${VON}" stroke-width="5" stroke-linejoin="round"/>${t.nev === '' ? '' : tx(t.x, t.y, t.nev || t.k, t.m || 46)}`)).join(''), sz);

// Általános fa: [{ k, x, y, szulo, html, tone }]; az él a ponttal együtt jelenik meg. A gyökér (szulo nélkül) rögtön látszik.
const TON = { blue: '#2b5ce6', green: '#0f9d63', red: '#d6334a', amber: '#c77700', purple: '#7c4dff', cyan: '#0a8fb0' };
function fa(w, h, L, o = {}) {
  const m = o.m || 42, by = Object.fromEntries(L.map((n) => [n.k, n]));
  const H = m * 0.72, W = (n) => Math.max(...n.html.split('\n').map((s) => s.length)) * m * 0.43 + 40, sorok = (n) => n.html.split('\n');
  const hh = (n) => H + (sorok(n).length - 1) * m * 0.45;
  return svg(w, h, L.map((n) => {
    const sz = n.szulo && by[n.szulo], c = TON[n.tone || 'blue'];
    const el = sz ? huz(o.fekvo ? `M${sz.x + W(sz) / 2} ${sz.y}L${n.x - W(n) / 2} ${n.y}` : `M${sz.x} ${sz.y + hh(sz)}L${n.x} ${n.y - hh(n)}`, c, 6) : '';
    const cim = n.el ? tx(...(o.fekvo ? [(sz.x + W(sz) / 2 + n.x - W(n) / 2) / 2, (sz.y + n.y) / 2 - 26] : [(sz.x + n.x) / 2 + (n.x < sz.x ? -50 : 50), (sz.y + n.y) / 2]), n.el, m * 0.9, { c, halo: true }) : '';
    return resz(n.k, el + cim + `<rect x="${n.x - W(n) / 2}" y="${n.y - hh(n)}" width="${W(n)}" height="${2 * hh(n)}" rx="18" fill="#fff" stroke="${c}" stroke-width="5"/>`
      + sorok(n).map((s, i, a) => tx(n.x, n.y + 2 + (i - (a.length - 1) / 2) * m * 0.92, s, m)).join(''), !!n.szulo);
  }).join(''));
}

// Pascal-háromszög 0..n. sor; egy szám kulcsa p{n}_{k}, egy teljes sor: sorK(n)
const sorK = (n) => Array.from({ length: n + 1 }, (_, k) => `p${n}_${k}`).join('+');
function pascal(n, o = {}) {
  const dx = o.dx || 110, dy = o.dy || 66, w = dx * (n + 1) + 20; let b = '', sor = [1];
  for (let i = 0; i <= n; i++) {
    sor.forEach((v, k) => { const x = w / 2 + (k - i / 2) * dx, y = dy / 2 + i * dy + 4;
      b += resz(`p${i}_${k}`, `<ellipse data-sz="" cx="${x}" cy="${y}" rx="${dx * 0.42}" ry="${dy * 0.45}" fill="#ffffff00"/>${tx(x, y + 2, v, dy * 0.74)}`, !o.latszik); });
    sor = [1, ...sor.slice(1).map((v, k) => v + sor[k]), 1];
  }
  return svg(w, dy * (n + 1) + 10, b);
}

// Rács: a jobbra, b fel; utak: { ut1: 'JJFJFJF' } -> kulcsok: ut1, …
function racs(a, b, utak, o = {}) {
  const s = o.s || 90, m = 50, X = (i) => m + i * s, Y = (j) => m + (b - j) * s; let h = '';
  for (let i = 0; i <= a; i++) h += `<path d="M${X(i)} ${Y(0)}V${Y(b)}" stroke="#a9b6d8" stroke-width="5"/>`;
  for (let j = 0; j <= b; j++) h += `<path d="M${X(0)} ${Y(j)}H${X(a)}" stroke="#a9b6d8" stroke-width="5"/>`;
  Object.entries(utak).forEach(([k, u], q) => { let i = 0, j = 0, d = `M${X(0)} ${Y(0)}`; [...u].forEach((c) => { if (c === 'J') i++; else j++; d += `L${X(i)} ${Y(j)}`; });
    h += resz(k, huz(d, [TON.red, TON.blue, TON.green][q % 3], 13), true); });
  h += `<circle cx="${X(0)}" cy="${Y(0)}" r="17" fill="${TON.green}"/><circle cx="${X(a)}" cy="${Y(b)}" r="17" fill="${TON.red}"/>`;
  return svg(2 * m + a * s, 2 * m + b * s, h);
}

// Kártyák egy sorban: kartyak(['M', 'A', …], { cls: ['sarga', …], idx: ['1', …] }); kulcs: b0, b1, …
function kartyak(L, o = {}) {
  const s = o.s || 110, g = o.g ?? 26, hh = o.h || s * 1.2, w = L.length * (s + g) + 20;
  return svg(o.w || w, (o.H || hh + 20), L.map((c, i) => { const x = 10 + i * (s + g);
    return resz(`b${i}`, `<rect data-sz="" x="${x}" y="10" width="${s}" height="${hh}" rx="18" fill="${C[(o.cls || [])[i]] || (o.cls || [])[i] || '#fff'}" stroke="${VON}" stroke-width="5"/>`
      + tx(x + s / 2, 10 + hh / 2, c, o.m || s * 0.75) + (o.idx ? tx(x + s - 20, hh - 8, o.idx[i], s * 0.3, { c: '#5a6788' }) : ''), o.rejtett); }).join(''));
}

// Golyók és pálcikák: golyok('oo|ooo|') -> kulcsok: g0, g1, … (sorban, balról jobbra)
const golyok = (minta, o = {}) => { const s = o.s || 84; return svg(minta.length * s + 20, o.h || 110, [...minta].map((c, i) => { const x = 10 + (i + 0.5) * s;
  return resz(`g${i}`, c === '|' ? `<rect x="${x - 7}" y="8" width="14" height="94" rx="7" fill="${TON.red}"/>` : `<circle data-sz="" cx="${x}" cy="55" r="${s * 0.4}" fill="${C.kek}" stroke="${VON}" stroke-width="5"/>`, o.rejtett); }).join('')); };

// Kerek asztal: asztal(['A', 'B', …], { szam: true }); kulcs: u0, u1, … (az óramutató járása szerint, felülről)
function asztal(L, o = {}) {
  const r = o.r || 120, R = r + 62, c = R + 46, n = L.length;
  return svg(2 * c, 2 * c, `<circle cx="${c}" cy="${c}" r="${r}" fill="#f3dfb8" stroke="#b98a3a" stroke-width="7"/>` + L.map((v, i) => { const th = -Math.PI / 2 + 2 * Math.PI * i / n, x = c + R * Math.cos(th), y = c + R * Math.sin(th);
    return resz(`u${i}`, `<circle data-sz="" cx="${x}" cy="${y}" r="42" fill="${(o.cls || [])[i] || '#fff'}" stroke="${VON}" stroke-width="5"/>${tx(x, y + 2, v, o.m || 46)}`, (o.rejt || []).includes(i))
      + (o.szam ? tx(c + (r - 30) * Math.cos(th), c + (r - 30) * Math.sin(th), i + 1, 32, { c: '#8a5300' }) : ''); }).join(''));
}

// Dobókocka-lap (x, y: bal felső sarok)
const PIP = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [0, 2], [2, 2], [1, 1]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
const kockaLap = (x, y, n, s = 90, bg = '#fff') => `<rect data-sz="" x="${x}" y="${y}" width="${s}" height="${s}" rx="18" fill="${bg}" stroke="${VON}" stroke-width="5"/>`
  + PIP[n].map(([i, j]) => `<circle cx="${x + s * (0.25 + i * 0.25)}" cy="${y + s * (0.25 + j * 0.25)}" r="${s * 0.085}" fill="${INK}"/>`).join('');

// Térbeli kocka két nézetben: elölről (felső, elülső, jobb lap) és a takart lapok kis hálóként.
// szinek: { F: felső, E: elülső, J: jobb, A: alsó, H: hátsó, B: bal }
function kocka(x, y, s, z, o = {}) {
  const d = s * 0.42, p = (pts) => 'M' + pts.map((q) => q.join(' ')).join('L') + 'Z', st = `stroke="${VON}" stroke-width="5" stroke-linejoin="round"`;
  const lap = (pts, c, k) => `<path${k ? ` data-k="${k}"` : ''} d="${p(pts)}" fill="${c || '#fff'}" ${st}/>`, K = o.k || (() => '');
  const a = [x, y + d], b = [x + s, y + d], e = [x + s, y + d + s], f = [x, y + d + s], a2 = [x + d, y], b2 = [x + d + s, y], e2 = [x + d + s, y + s];
  return (o.nyitott ? lap([a, a2, b2, b], z.A, K('A')) : lap([a, a2, b2, b], z.F, K('F'))) + lap([a, b, e, f], z.E, K('E')) + lap([b, b2, e2, e], z.J, K('J'));
}
// Kocka kiterítve: középen az elülső, körülötte a felső, alsó, bal, jobb, és jobb szélen a hátsó
function halo(x, y, s, z) {
  const q = (i, j, c, n) => `<rect x="${x + i * s}" y="${y + j * s}" width="${s}" height="${s}" fill="${c || '#fff'}" stroke="${VON}" stroke-width="4"/>${n ? tx(x + (i + 0.5) * s, y + (j + 0.5) * s, n, s * 0.5) : ''}`;
  return q(1, 0, z.F) + q(0, 1, z.B) + q(1, 1, z.E) + q(2, 1, z.J) + (z.H === undefined ? '' : q(3, 1, z.H)) + q(1, 2, z.A);
}

// Gráfokhoz: pontok egy ellipszisen (felülről, az óramutató járása szerint), illetve a teljes gráf összes éle
const kor = (nevek, cx, cy, rx, ry = rx, el = 0) => Object.fromEntries([...nevek].map((k, i, l) => { const th = -Math.PI / 2 + el + 2 * Math.PI * i / l.length; return [k, [Math.round(cx + rx * Math.cos(th)), Math.round(cy + ry * Math.sin(th))]]; }));
const teljes = (nevek) => [...nevek].flatMap((a, i, l) => l.slice(i + 1).map((b) => a + '-' + b));

// ---------------------------------------------------------------- 3. témakör: számelmélet, számrendszerek, normálalak
const fel = (k, m) => `<tspan dy="${-m * 0.38}" font-size="${m * 0.62}">${k}</tspan><tspan dy="${m * 0.38}"> </tspan>`;  // kitevő svg-szövegben

// Létra (prímtényezős felbontás, maradékos osztás). sorok: [[360, 2], [180, 2], …, [1]] – bal oszlop: a szám, jobb oszlop: az osztó (vagy a maradék)
//   kulcsok: n0, n1, … (bal oszlop), d0, d1, … (jobb oszlop), v (a függőleges vonal), fej (fejléc), nyil (felfelé mutató nyíl a jobb oszlop mellett)
//   o: { m: betűméret, dy: sorköz, lathato: true -> minden látszik (különben csak n0 és a vonal), fej: ['45 : 2', 'maradék'], nyil: true, pre: 'a' (kulcs-előtag) }
//   A jobb oszlop elemei mögött színezhető folt van: szin: [['d0+d1', 'sarga']] – így emelhetők ki a közös prímek.
function letraTest(L, o = {}, x0 = 0) {
  const m = o.m || 54, dy = o.dy || m * 1.12, p = o.pre || '', fejH = o.fej ? m * 1.25 : 0, wN = o.wN || Math.max(...L.map((r) => String(r[0]).length)) * m * 0.52 + 30;
  const wD = o.wD || Math.max(2, ...L.map((r) => String(r[1] ?? '').length)) * m * 0.52 + 30, X = x0 + wN, top = 10 + fejH, rej = !o.lathato;
  let b = o.fej ? resz(p + 'fej', tx(X - 18, 10 + m * 0.55, o.fej[0], m * 0.8, { a: 'end', c: TON.blue }) + tx(X + 18, 10 + m * 0.55, o.fej[1] || '', m * 0.8, { a: 'start', c: TON.blue }), rej) : '';
  b += resz(p + 'v', huz(`M${X} ${top}V${top + L.length * dy}`, VON, 5), rej);
  L.forEach((r, i) => { const y = top + (i + 0.5) * dy;
    b += resz(p + 'n' + i, tx(X - 18, y, r[0], m, { a: 'end' }), rej && i > 0);
    if (r[1] != null) b += resz(p + 'd' + i, `<rect data-sz="" x="${X + 8}" y="${y - dy * 0.45}" width="${wD - 16}" height="${dy * 0.9}" rx="14" fill="#ffffff00"/>` + tx(X + 18, y, r[1], m, { a: 'start', c: o.dc || TON.red }), rej); });
  if (o.nyil) { const xa = X + wD + 10; b += resz(p + 'nyil', huz(`M${xa} ${top + L.length * dy - 10}V${top + 14}M${xa - 16} ${top + 34}L${xa} ${top + 12}L${xa + 16} ${top + 34}`, TON.green, 6), rej); }
  return { b, w: wN + wD + (o.nyil ? 50 : 0), h: top + L.length * dy + 10 };
}
const letra = (L, o = {}) => { const t = letraTest(L, o, 10); return svg(t.w + 20, t.h, t.b, o.sz); };
// Két létra egymás mellett (LNKO, LKKT): kulcsok a_n0, a_d0 … és b_n0, b_d0 …; o.koz: a két létra távolsága
function ketLetra(L1, L2, o = {}) {
  const a = letraTest(L1, { ...o, pre: 'a_' }, 10), b = letraTest(L2, { ...o, pre: 'b_' }, 10 + a.w + (o.koz || 120));
  return svg(10 + a.w + (o.koz || 120) + b.w + 20, Math.max(a.h, b.h), a.b + b.b, o.sz);
}

// Helyiérték-táblázat: helyiertek('101101', 2) – oszlopfej: alap^kitevő (h0, h1 …, balról), alatta a helyiérték (e0 …), a jegy (j0 …), a szorzat (p0 …), és az összeg (ossz)
//   o: { ertek: true -> a helyiérték sora (pl. 32), szorzat: true -> a szorzatok sora (1·32), osszeg: '= 45', latszik: ['h', 'j'] (ezek a sorok kezdetben látszanak), s: oszlopszélesség, m }
//   Minden cella mögött színezhető folt: szin: [['j0+j2', 'sarga']]. A 16-os jegyek (A–F) is mehetnek: helyiertek(['2', 'F'], 16).
function helyiertek(jegyek, alap, o = {}) {
  const J = Array.isArray(jegyek) ? jegyek : [...jegyek], n = J.length, s = o.s || 150, m = o.m || 54, lat = o.latszik || ['h', 'e', 'j'];
  const sorok = ['h', ...(o.ertek ? ['e'] : []), 'j', ...(o.szorzat ? ['p'] : [])], rh = m * 1.35, W = n * s + 20;
  const ert = (c) => (/^[0-9]$/.test(c) ? +c : c.charCodeAt(0) - 55);
  let b = '';
  sorok.forEach((r, q) => { const y = 10 + q * rh;
    J.forEach((c, i) => { const k = n - 1 - i, x = 10 + i * s, cx = x + s / 2;
      const txt = r === 'h' ? `${alap}${fel(k, m)}` : r === 'e' ? String(alap ** k) : r === 'j' ? c : `${c}·${alap ** k}`;
      const sz = r === 'p' && String(alap ** k).length > 3 ? m * 0.7 : m;
      b += resz(r + i, `<rect data-sz="" x="${x + 4}" y="${y + 4}" width="${s - 8}" height="${rh - 8}" rx="14" fill="${r === 'h' ? '#e8eefc' : '#ffffff'}" stroke="${r === 'j' ? TON.blue : '#c3cde6'}" stroke-width="${r === 'j' ? 5 : 3}"/>`
        + tx(cx, y + rh / 2 + 2, txt, sz, { c: r === 'j' ? INK : r === 'p' ? TON.purple : '#43507a' }), !lat.includes(r)); }); });
  const H = 10 + sorok.length * rh;
  if (o.osszeg) b += resz('ossz', tx(W / 2, H + m * 0.8, o.osszeg, m * 1.05, { c: TON.green }), true);
  return svg(W, H + (o.osszeg ? m * 1.6 : 10), b, o.sz);
}

// Ugráló tizedesvessző: vesszo('384000', 6, 1) – a jegyek dobozokban; a vessző a 6. jegy után áll, és az 1. jegy utánra ugrik.
//   kulcsok: d0, d1 … (jegyek, színezhetők), v (a vessző: mozgat: { v: [A.vesszoDx(-5), 0] }), u1, u2 … (az ugrások íve, a ceruza húzza),
//   c1, c2 … (az ugrások számlálója az ív fölött), ered (o.ered szövege alul). A vessző az elején a 'kezd' helyen látszik (kezd = n: a szám végén, ott nem rajzoljuk ki, ha o.rejtVesszo).
//   o: { ered: '= 3,84 · 10<tspan…>', s: dobozszélesség (alap 90), m }
const VS = 90;
const vesszoDx = (lepes, o = {}) => lepes * (o.s || VS);
function vesszo(jegyek, kezd, cel, o = {}) {
  const J = [...jegyek], s = o.s || VS, m = o.m || 64, n = J.length, top = 120, W = (n + 2) * s, X = (i) => s + i * s;  // X(i): az i. jegy bal széle
  let b = J.map((c, i) => resz('d' + i, `<rect data-sz="" x="${X(i) + 6}" y="${top}" width="${s - 12}" height="${s * 1.15}" rx="14" fill="#fff" stroke="#c3cde6" stroke-width="3"/>` + tx(X(i) + s / 2, top + s * 0.6, c, m))).join('');
  b += resz('v', `<circle cx="${X(kezd)}" cy="${top + s * 1.1}" r="${m * 0.16}" fill="${TON.red}"/><path d="M${X(kezd) + 2} ${top + s * 1.1}q2 22 -14 36" stroke="${TON.red}" stroke-width="8" fill="none" stroke-linecap="round"/>`, !!o.rejtVesszo);
  const L = Math.abs(cel - kezd), ir = Math.sign(cel - kezd);
  for (let q = 1; q <= L; q++) { const a = X(kezd + ir * (q - 1)), c = X(kezd + ir * q), mx = (a + c) / 2;
    b += resz('u' + q, huz(`M${a} ${top - 8}Q${mx} ${top - 85} ${c} ${top - 8}`, TON.blue, 5), true) + resz('c' + q, tx(mx, top - 82, q, m * 0.6, { c: TON.blue }), true); }
  if (o.ered) b += resz('ered', tx(W / 2, top + s * 1.15 + m * 1.2, o.ered, m * 1.05, { c: TON.green }), true);
  return svg(W, top + s * 1.15 + (o.ered ? m * 2 : 70), b, o.sz);
}

// Szekrényajtók (100 ajtó, 10 soronként): ajtok(100) – kulcsok: a1 … a100 (színezhetők). A k. kör színezése: ajtoKor(k, 100)
//   -> [['a2+a4+…', zöld vagy szürke], …]: a k többszörösei váltanak (nyitott: zöld, csukott: szürke). Kezdetben minden ajtó csukott (szürke).
function ajtok(n, o = {}) {
  const sor = o.sor || 10, s = o.s || 92, h = s * 1.15, W = sor * s + 20, H = Math.ceil(n / sor) * (h + 12) + 10;
  return svg(W, H, Array.from({ length: n }, (_, i) => { const x = 10 + (i % sor) * s, y = 10 + Math.floor(i / sor) * (h + 12);
    return resz('a' + (i + 1), `<rect data-sz="" x="${x + 6}" y="${y}" width="${s - 12}" height="${h}" rx="10" fill="${C.szurke}" stroke="${VON}" stroke-width="4"/>` + tx(x + s / 2, y + h / 2 + 2, i + 1, s * 0.4)); }).join(''), o.sz);
}
function ajtoKor(k, n) {
  const nyit = [], csuk = [];
  for (let m = k; m <= n; m += k) { let d = 0; for (let j = 1; j <= k; j++) if (m % j === 0) d++; (d % 2 ? nyit : csuk).push('a' + m); }
  return [...(nyit.length ? [[nyit.join('+'), C.zold]] : []), ...(csuk.length ? [[csuk.join('+'), C.szurke]] : [])];
}

// Alap – kitevő – eredmény (4. témakör: hatvány, gyök, logaritmus – mindig más hiányzik).
//   aker(2, 5, 32, 'eredmeny') -> svg;  hianyzik: 'alap' | 'kitevo' | 'eredmeny' | null
//   kulcsok: a, k, e (a három szám), q (a piros „?”), v (a hiányzó érték zölden, rejtve), c (feliratok: alap, kitevő, eredmény – rejtve; o.cimke: true -> látszik)
//   felfedés: cs(id, { rejt: ['q'], mutat: ['v'] });  o.sz: megjelenített szélesség
function aker(alap, kitevo, eredmeny, hianyzik, o = {}) {
  const KEK = '#2b5ce6', PIROS = '#d6334a', ZOLD = '#0f9d63', HALV = '#5a6788';
  const M = { alap: 150, kitevo: 84, eredmeny: 130 }, V = { alap, kitevo, eredmeny }, KU = { alap: 'a', kitevo: 'k', eredmeny: 'e' };
  const w = (n) => Math.max([...String(V[n])].length * M[n] * 0.5, n === 'eredmeny' ? 80 : M[n] * 0.5);
  const ax = 50, aw = w('alap'), kx = ax + aw + 8, kw = w('kitevo'), qx = kx + kw + 30, ex = qx + 100, ew = w('eredmeny');
  const W = Math.round(ex + ew + 50), Hh = 330;
  const X = { alap: ax + aw, kitevo: kx, eredmeny: ex }, Y = { alap: 196, kitevo: 112, eredmeny: 196 }, AN = { alap: 'end', kitevo: 'start', eredmeny: 'start' };
  let b = `<rect x="6" y="6" width="${W - 12}" height="${Hh - 12}" rx="30" fill="#f5f8ff" stroke="${KEK}" stroke-width="6"/>`;
  for (const n of ['alap', 'kitevo', 'eredmeny']) {
    if (n === hianyzik) b += resz('q', tx(X[n], Y[n], '?', M[n], { c: PIROS, a: AN[n] })) + resz('v', tx(X[n], Y[n], V[n], M[n], { c: ZOLD, a: AN[n] }), true);
    else b += resz(KU[n], tx(X[n], Y[n], V[n], M[n], { a: AN[n] }));
  }
  b += tx(qx + 34, 196, '=', 110);
  b += resz('c', tx(ax + aw / 2, 300, 'alap', 34, { c: HALV }) + tx(kx + kw / 2, 40, 'kitevő', 32, { c: HALV }) + tx(ex + ew / 2, 300, 'eredmény', 34, { c: HALV }), !o.cimke);
  return svg(W, Hh, b, o.sz);
}

module.exports = { aker, fel, letra, ketLetra, helyiertek, vesszo, vesszoDx, ajtok, ajtoKor, kor, teljes, C, TON, INK, VON, svg, abra, tx, resz, huz, tartomanyok, fa, pascal, sorK, racs, kartyak, golyok, asztal, kockaLap, kocka, halo };
