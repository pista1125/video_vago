// Lépések időzítése a kimondott szavakhoz a Whisper-átírásból (előbb: engine/atiras.py).
//   node engine/idozit.js <lecke_mappa>   -> timings.json + jelentés (hol tér el a hang a forgatókönyvtől)
//   node engine/idozit.js <lecke_mappa> 7,14   -> csak ezeket a diákat számolja újra (pl. vágás után), a többi időzítése marad
// A lecke vagas.json fájlja (opcionális): { "13": [[27.1, 27.9]] } = kivágandó részek mp-ben, az eredeti felvétel elejétől.
const fs = require('fs');
const path = require('path');
const { silences, alignSteps, vagottIdo } = require('./kozos');
const LESSON = path.resolve(process.argv[2]);
const CSAK = process.argv[3] ? process.argv[3].split(',').map(Number) : null;
const data = require(path.join(LESSON, 'content.js'));
const vf = path.join(LESSON, 'vagas.json');
const vagas = fs.existsSync(vf) ? JSON.parse(fs.readFileSync(vf, 'utf8')) : {};
const EXT = ['.m4a', '.mp3', '.wav', '.ogg', '.webm', '.aac', '.flac', '.opus', '.mp4', '.mov'];
const keres = (nn) => [path.join(LESSON, 'hang'), LESSON].flatMap((d) => EXT.map((e) => path.join(d, nn + e))).find((f) => fs.existsSync(f));
// a számnevek és a ragos számok egyformák legyenek: „6-tal”, „hattal” -> 6
const SZAM = [[/^egyt[őo]l$/, '1'], [/^kett[őo]/, '2'], [/^h[áa]r(om|mat$|mal$|man$)/, '3'], [/^n[ée]gy($|et$|gyel$|en$)/, '4'], [/^[öo]t($|[öo]t$|tel$|en$)/, '5'],
  [/^hat($|tal$|ot$|an$)/, '6'], [/^h[ée]t($|tel$)/, '7'], [/^nyolc($|cal$|at$|an$)/, '8'], [/^kilenc($|cel$|et$|en$)/, '9'], [/^t[íi]z($|zel$|et$|en$)/, '10'], [/^sz[áa]z($|zal$|ig$|at$)/, '100']];
const norm = (w) => {
  const x = w.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
  const d = x.match(/^\d+/); if (d) return d[0];
  const z = SZAM.find(([r]) => r.test(x)); return z ? z[1] : x;
};
function lev(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const q = [i];
    for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = q;
  }
  return p[b.length];
}
const hason = (a, b) => (a === b ? 1 : 1 - lev(a, b) / Math.max(a.length, b.length));
// szavak párosítása sorrendtartóan (globális illesztés)
function parosit(A, B) {
  const n = A.length, m = B.length, G = -0.4;
  const D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j * G : j === 0 ? i * G : 0)));
  const sc = (i, j) => { const h = hason(A[i], B[j]); return h >= 0.55 ? 2 * h : -1; };
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.max(D[i - 1][j - 1] + sc(i - 1, j - 1), D[i - 1][j] + G, D[i][j - 1] + G);
  const par = new Array(n).fill(-1); let i = n, j = m;
  while (i > 0 && j > 0) {
    const s = sc(i - 1, j - 1);
    if (Math.abs(D[i][j] - D[i - 1][j - 1] - s) < 1e-9) { if (s > 0) par[i - 1] = j - 1; i--; j--; } else if (Math.abs(D[i][j] - D[i - 1][j] - G) < 1e-9) i--; else j--;
  }
  return par;
}
const ki = {};
data.slides.forEach((s, idx) => {
  if (s.kamera || s.kihagy || !s.steps.length || (CSAK && !CSAK.includes(idx + 1))) return;
  const num = idx + 1, nn = String(num).padStart(2, '0'), f = keres(nn), j = path.join(LESSON, '.build/atiras', nn + '.json');
  if (!f || !fs.existsSync(j)) { console.log(`${nn}  !! nincs hang vagy átírás`); return; }
  const v = vagas[num] || [];
  const W = JSON.parse(fs.readFileSync(j, 'utf8')).map((w) => ({ ...w, n: norm(w.w) }))
    .filter((w) => w.n && !v.some(([a, b]) => (w.s + w.e) / 2 > a && (w.s + w.e) / 2 < b));
  const S = []; s.steps.forEach((st, k) => st.say.split(/[\s–]+/).map(norm).filter(Boolean).forEach((n, i) => S.push({ n, k, i })));
  const par = parosit(S.map((x) => x.n), W.map((w) => w.n));
  const sil = silences(f, -38, 0.3);
  const trim = sil.length && sil[0].start < 0.05 ? Math.max(0, sil[0].end - 0.15) : 0;
  const rel = [0], jel = [];
  for (let k = 1; k < s.steps.length; k++) {
    const h = S.findIndex((x, q) => x.k === k && x.i < 4 && par[q] >= 0);
    if (h < 0) { rel.push(null); jel.push(`${k + 1}. lépés eleje nem található`); continue; }
    const w0 = W[Math.max(0, par[h] - S[h].i)], w1 = W[par[h]];      // a lépés első szava (ha azt nem ismerte fel: legkorábban w0)
    let t = w1 === w0 ? w0.s : w1.s;
    const cs = sil.filter((x) => x.end !== Infinity && x.end > w0.s - 0.7 && x.end < Math.max(w1.s + 0.7, w1.e - 0.05)).sort((a, b) => b.dur - a.dur)[0];
    if (cs) t = cs.end - 0.12; else jel.push(`${k + 1}. lépés előtt nincs szünet`);
    rel.push(+(vagottIdo(t, v) - vagottIdo(trim, v)).toFixed(2));
  }
  const ok = rel.every((r, i) => r !== null && (i === 0 || r > rel[i - 1] + 0.3));
  if (ok) ki[num] = rel; else jel.push('!! KÉZZEL kell időzíteni');
  const vege = sil.length && sil[sil.length - 1].end === Infinity ? sil[sil.length - 1].start : W[W.length - 1].e;
  const regi = alignSteps(s.steps, vege - trim, sil.filter((x) => x.start > trim + 0.3 && x.end < vege).map((x) => ({ start: x.start - trim, end: x.end - trim, dur: x.dur })));
  const egyezo = par.filter((x) => x >= 0).length / S.length;
  const hiany = S.filter((x, q) => par[q] < 0).map((x) => x.n), hasznalt = new Set(par), tobb = W.filter((w, q) => !hasznalt.has(q)).map((w) => `${w.w}@${w.s}`);
  console.log(`${nn}  egyezés ${(egyezo * 100).toFixed(0)}%  szavakhoz: ${rel.join(' ')}  | csak szünetből: ${regi.map((x) => x.toFixed(1)).join(' ')}${jel.length ? '\n     ' + jel.join('; ') : ''}\n     hiányzik: ${hiany.join(' ')}\n     többlet: ${tobb.join(' ')}`);
});
const tf = path.join(LESSON, 'timings.json');
const mind = CSAK && fs.existsSync(tf) ? JSON.parse(fs.readFileSync(tf, 'utf8')) : {};
if (CSAK) CSAK.forEach((n) => delete mind[n]);
fs.writeFileSync(tf, JSON.stringify({ ...mind, ...ki }, null, 1).replace(/\n\s+(?=[\d.])/g, ' ').replace(/\n\s*\]/g, ']') + '\n', 'utf8');
