// Előkészítés: manók kivágása fehér háttérből, háttér- és hókép generálása.
// Használat: node prep.js <kepek_mappa> <kimeneti_mappa>
const fs = require('fs');
const path = require('path');
const jpeg = require('jpeg-js');
const { PNG } = require('pngjs');

const [, , inDir, outDir] = process.argv;
fs.mkdirSync(path.join(outDir, 'cut'), { recursive: true });

function writePng(file, w, h, data) {
  const png = new PNG({ width: w, height: h });
  png.data = data;
  fs.writeFileSync(file, PNG.sync.write(png));
}

function cutout(file, outFile) {
  const img = jpeg.decode(fs.readFileSync(file), { useTArray: true, formatAsRGBA: true });
  const { width: W, height: H, data } = img;
  const N = W * H;
  const whiteish = (i) => {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    const mn = Math.min(r, g, b), mx = Math.max(r, g, b);
    return mn > 205 && mx - mn < 40;
  };
  // 1) háttér elárasztás a széleiről
  const bg = new Uint8Array(N);
  const stack = [];
  const push = (i) => { if (!bg[i] && whiteish(i)) { bg[i] = 1; stack.push(i); } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (stack.length) {
    const i = stack.pop(); const x = i % W, y = (i / W) | 0;
    if (x > 0) push(i - 1); if (x < W - 1) push(i + 1);
    if (y > 0) push(i - W); if (y < H - 1) push(i + W);
  }
  // 2) nem-háttér komponensek; kicsik (szaggatott vonal) törlése
  const comp = new Int32Array(N).fill(-1);
  const sizes = [];
  for (let s = 0; s < N; s++) {
    if (bg[s] || comp[s] >= 0) continue;
    const id = sizes.length; let cnt = 0; comp[s] = id; stack.push(s);
    while (stack.length) {
      const i = stack.pop(); cnt++; const x = i % W, y = (i / W) | 0;
      const nb = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1];
      for (const j of nb) if (j >= 0 && !bg[j] && comp[j] < 0) { comp[j] = id; stack.push(j); }
    }
    sizes.push(cnt);
  }
  const maxSize = Math.max(...sizes);
  for (let i = 0; i < N; i++) if (!bg[i] && sizes[comp[i]] < maxSize * 0.02) bg[i] = 1;
  // 3) alfa + lágy szél, bounding box
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 0; i < N; i++) {
    if (bg[i]) { data[i * 4 + 3] = 0; continue; }
    const x = i % W, y = (i / W) | 0;
    const edge = (x > 0 && bg[i - 1]) || (x < W - 1 && bg[i + 1]) || (y > 0 && bg[i - W]) || (y < H - 1 && bg[i + W]);
    data[i * 4 + 3] = edge ? 140 : 255;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const out = Buffer.alloc(cw * ch * 4);
  for (let y = 0; y < ch; y++) data.subarray(((y + y0) * W + x0) * 4, ((y + y0) * W + x1 + 1) * 4).forEach((v, k) => { out[y * cw * 4 + k] = v; });
  writePng(outFile, cw, ch, out);
  return { cw, ch };
}

// Háttér: sötétzöld radiális átmenet, finom arany keret
function background(file) {
  const W = 1920, H = 1080, d = Buffer.alloc(W * H * 4);
  const c0 = [31, 98, 66], c1 = [8, 38, 26];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = Math.min(1, Math.hypot((x - W / 2) / (W * 0.62), (y - H * 0.45) / (H * 0.75)));
    const i = (y * W + x) * 4;
    for (let k = 0; k < 3; k++) d[i + k] = Math.round(c0[k] + (c1[k] - c0[k]) * t * t);
    d[i + 3] = 255;
    const m = Math.min(x - 28, y - 28, W - 29 - x, H - 29 - y);
    if (m >= 0 && m < 3) { d[i] = 201; d[i + 1] = 162; d[i + 2] = 74; }
  }
  writePng(file, W, H, d);
}

// Hó: átlátszó, függőlegesen ismételhető pöttyök
function snow(file, count, rMin, rMax, seed) {
  const W = 1920, H = 1080, d = Buffer.alloc(W * H * 4);
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let n = 0; n < count; n++) {
    const cx = rnd() * W, cy = rnd() * H, r = rMin + rnd() * (rMax - rMin), a = 0.55 + rnd() * 0.45;
    for (let dy = -Math.ceil(r) - 1; dy <= Math.ceil(r) + 1; dy++) for (let dx = -Math.ceil(r) - 1; dx <= Math.ceil(r) + 1; dx++) {
      const x = Math.round(cx + dx), y = ((Math.round(cy + dy) % H) + H) % H;
      if (x < 0 || x >= W) continue;
      const f = Math.max(0, Math.min(1, r + 0.5 - Math.hypot(dx, dy)));
      const i = (y * W + x) * 4, al = Math.round(255 * a * f);
      if (al > d[i + 3]) { d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = al; }
    }
  }
  writePng(file, W, H, d);
}

const files = fs.readdirSync(inDir).filter((f) => /\.jpe?g$/i.test(f)).sort((a, b) => a.localeCompare(b, 'hu'));
const list = files.map((f, idx) => {
  const name = f.replace(/\.[^.]+$/, '');
  const out = path.join(outDir, 'cut', `elf_${String(idx).padStart(2, '0')}.png`);
  const { cw, ch } = cutout(path.join(inDir, f), out);
  console.log(`${name}: ${cw}x${ch}`);
  return { name, file: out, w: cw, h: ch };
});
fs.writeFileSync(path.join(outDir, 'elves.json'), JSON.stringify(list, null, 1));
background(path.join(outDir, 'bg.png'));
snow(path.join(outDir, 'snow_far.png'), 260, 1.0, 2.2, 7);
snow(path.join(outDir, 'snow_near.png'), 90, 2.5, 4.5, 99);
console.log('kész');
