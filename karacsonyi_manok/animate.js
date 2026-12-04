// Manók "életre keltése": rajzfilmes táncciklus képkockái a zene ütemére.
// Használat: node animate.js <build_mappa> <ffmpeg_bin_mappa>
// Kimenet: build/anim/eXX/000..079.png (460x600, a talppont: 230,585)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { PNG } = require('pngjs');

const [, , B, FFBIN] = process.argv;
const ffmpeg = path.join(FFBIN, 'ffmpeg.exe');
const FPS = 30, BPM = 90, BEAT_OFFSET = 0.03;           // mért tempó (Jingle Bells, Kevin MacLeod)
const BEAT = 60 / BPM, LOOP = Math.round(4 * BEAT * FPS); // 4 ütem = 80 képkocka
const CW = 460, CH = 600, AX = 230, AY = 585, EH = 500;

const elves = JSON.parse(fs.readFileSync(path.join(B, 'elves.json'), 'utf8'));
fs.mkdirSync(path.join(B, 'cut500'), { recursive: true });

const ease = (p) => 4 * p * (1 - p);                 // ugrásív 0→1→0
const smooth = (x) => x * x * (3 - 2 * x);

// Stílusok: t = idő (mp) az ütemhez igazítva, b = ütemszám, p = ütemen belüli fázis
// visszaad: { hop px, sy (függ. nyúlás), rot (rad), shear (fej kitérés px) }
const STYLES = [
  // ugráló: minden ütemre ugrik, ide-oda dől
  (b, p) => {
    const land = p < 0.14 ? Math.sin((p / 0.14) * Math.PI) : 0;
    return { hop: 42 * ease(p), sy: 1 - 0.13 * land + 0.06 * Math.sin(Math.PI * p) * (1 - land), rot: (b % 2 ? 1 : -1) * 0.07 * Math.sin(Math.PI * p), shear: 0 };
  },
  // kocsonyás táncos: fej jobbra-balra ring, minden ütemre rugózik
  (b, p, t) => {
    const ph = (t / (2 * BEAT)) * 2 * Math.PI;
    return { hop: 6 * ease(p), sy: 1 - 0.07 * Math.cos(2 * Math.PI * p) * 0.5 - 0.035, rot: 0, shear: 46 * Math.sin(ph) + 10 * Math.sin(3 * ph) };
  },
  // billegő: talpán hintázik, ütemre kicsit felpattan
  (b, p, t) => {
    const ph = (t / (2 * BEAT)) * 2 * Math.PI;
    return { hop: 14 * ease(p), sy: 1 + 0.03 * Math.sin(Math.PI * p), rot: 0.13 * Math.sin(ph), shear: -14 * Math.sin(ph - 0.6) };
  },
  // vegyes: 2 nagy ugrás, majd 2 ütem riszálás
  (b, p, t) => {
    if (b % 4 < 2) {
      const land = p < 0.14 ? Math.sin((p / 0.14) * Math.PI) : 0;
      return { hop: 55 * ease(p), sy: 1 - 0.15 * land + 0.08 * Math.sin(Math.PI * p) * (1 - land), rot: 0, shear: 0 };
    }
    const ph = ((t - 2 * BEAT) / BEAT) * Math.PI;
    return { hop: 0, sy: 1 - 0.04 * Math.abs(Math.sin(ph)), rot: 0.05 * Math.sin(ph), shear: 38 * Math.sin(ph) };
  },
];

function load(file) { const p = PNG.sync.read(fs.readFileSync(file)); return { w: p.width, h: p.height, d: p.data }; }

function renderFrame(src, st) {
  const out = Buffer.alloc(CW * CH * 4);
  const { w: SWd, h: SHt, d } = src;
  const sx = 1 / Math.sqrt(st.sy);                   // térfogatmegtartó szélesség
  const c = Math.cos(st.rot), s = Math.sin(st.rot);
  // árnyék a talp alatt (ugráskor kisebb, halványabb)
  const k = Math.max(0.45, 1 - st.hop / 110), rx = SWd * 0.42 * k, ry = 13 * k;
  for (let y = AY - 20; y < Math.min(CH, AY + 20); y++) for (let x = 0; x < CW; x++) {
    const q = ((x - AX) / rx) ** 2 + ((y - AY - 2) / ry) ** 2;
    if (q < 1) out[(y * CW + x) * 4 + 3] = Math.round(80 * k * (1 - q));
  }
  for (let oy = 0; oy < CH; oy++) for (let ox = 0; ox < CW; ox++) {
    // inverz transzformáció: ugrás → forgatás a talp körül → nyírás → nyúlás
    let u = ox - AX, v = AY - oy - st.hop;
    const ur = u * c - v * s, vr = u * s + v * c;
    const hgt = vr / st.sy;
    if (hgt < -2 || hgt > SHt + 2) continue;
    const rel = Math.max(0, hgt / SHt);
    const xs = (ur - st.shear * rel * rel) / sx;
    const fx = SWd / 2 + xs, fy = SHt - 1 - hgt;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
    let r = 0, g = 0, bb = 0, a = 0;
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      const X = x0 + i, Y = y0 + j;
      if (X < 0 || Y < 0 || X >= SWd || Y >= SHt) continue;
      const wgt = (i ? ax : 1 - ax) * (j ? ay : 1 - ay), idx = (Y * SWd + X) * 4, al = d[idx + 3] * wgt;
      r += d[idx] * al; g += d[idx + 1] * al; bb += d[idx + 2] * al; a += al;
    }
    if (a < 1) continue;
    const o = (oy * CW + ox) * 4, A = a / 255, sa = out[o + 3] / 255;
    // elf az árnyék fölé
    const na = A + sa * (1 - A);
    out[o] = Math.round((r / a) * A / na); out[o + 1] = Math.round((g / a) * A / na); out[o + 2] = Math.round((bb / a) * A / na);
    out[o + 3] = Math.round(na * 255);
  }
  return out;
}

require('./order')(elves).forEach((e, pos) => {
  const id = String(e.idx).padStart(2, '0');
  const idx = pos; // stílus a megjelenési sorrend szerint váltakozik
  const small = path.join(B, 'cut500', `e${id}.png`);
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', e.file, '-vf', `scale=-1:${EH}:flags=lanczos`, small]);
  const src = load(small);
  const dir = path.join(B, 'anim', `e${id}`);
  fs.mkdirSync(dir, { recursive: true });
  const style = STYLES[idx % STYLES.length];
  for (let f = 0; f < LOOP; f++) {
    const t = ((f / FPS - BEAT_OFFSET) % (4 * BEAT) + 4 * BEAT) % (4 * BEAT);
    const b = Math.floor(t / BEAT), p = t / BEAT - b;
    const png = new PNG({ width: CW, height: CH });
    png.data = renderFrame(src, style(b, p, t));
    fs.writeFileSync(path.join(dir, `${String(f).padStart(3, '0')}.png`), PNG.sync.write(png, { deflateLevel: 3 }));
  }
  console.log(`${e.name}: stílus ${idx % STYLES.length}`);
});
