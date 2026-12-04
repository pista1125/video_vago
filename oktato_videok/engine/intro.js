// DiákZóna intro gyártása egy lecke elé.
//
//   node engine/intro.js <lecke_mappa> <1|2|3>                 -> <lecke_mappa>/intro.mp4
//   node engine/intro.js <lecke_mappa> <1|2|3> --osszefuz      -> intro + a kész lecke (<id>.mp4)  ->  <id>_intro.mp4
//   node engine/intro.js <lecke_mappa> <1|2|3> --ki <fájl.mp4> -> tetszőleges kimeneti fájl
//   node engine/intro.js <lecke_mappa> <1|2|3> --kockak 1,2.5  -> állóképek ellenőrzéshez (.build/intro_t*.png)
//
// Változatok: 1 = kinyíló könyv, 2 = a ceruza megrajzolja, 3 = képletzápor.
// A címkártya szövege a lecke content.js-éből jön (az 1. dia kicker-e és a lecke címe).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const FFDIR = process.env.FFMPEG_DIR ||
  path.join(process.env.LOCALAPPDATA, 'Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin');
const FFMPEG = path.join(FFDIR, 'ffmpeg.exe');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const FPS = 30;
const SR = 48000;

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const [lessonArg, varArg] = args;
const VARIANT = parseInt(varArg, 10);
if (!lessonArg || ![1, 2, 3].includes(VARIANT)) {
  console.error('Használat: node engine/intro.js <lecke_mappa> <1|2|3> [--osszefuz] [--ki fájl.mp4] [--kockak 1,2.5]');
  process.exit(1);
}
const LESSON = path.resolve(lessonArg);
const data = require(path.join(LESSON, 'content.js'));
const WORK = path.join(LESSON, '.build', 'intro');
const first = data.slides[0] || {};
const CFG = {
  variant: VARIANT,
  kicker: first.kicker || data.course,
  title: data.lesson,
  logo: 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'intro_assets', 'logo.png')).toString('base64'),
};

main().catch((e) => { console.error(e); process.exit(1); });

function ff(a) { execFileSync(FFMPEG, ['-v', 'error', '-y', ...a], { stdio: 'inherit' }); }

async function main() {
  fs.mkdirSync(WORK, { recursive: true });
  const puppeteer = require('puppeteer-core');
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--force-device-scale-factor=1', '--hide-scrollbars'] });
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('Oldalhiba:', e.message));
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.goto('file:///' + path.join(__dirname, 'intro.html').split(path.sep).join('/'));
  const info = await page.evaluate((c) => window.setup(c), CFG);
  console.log(`Intro ${VARIANT}. változat: ${info.total.toFixed(2)} mp · „${CFG.kicker}” · „${CFG.title}”`);

  const stills = opt('--kockak');
  if (stills) {
    for (const s of stills.split(',')) {
      await page.evaluate((t) => window.renderAt(t), parseFloat(s));
      const f = path.join(WORK, `intro${VARIANT}_t${s}.png`);
      await page.screenshot({ path: f });
      console.log('  ', f);
    }
    await browser.close();
    return;
  }

  const dir = path.join(WORK, 'frames');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const n = Math.ceil(info.total * FPS);
  for (let i = 0; i < n; i++) {
    await page.evaluate((t) => window.renderAt(t), i / FPS);
    await page.screenshot({ path: path.join(dir, `${String(i).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 94 });
    if (i % 30 === 0) process.stdout.write(`\r  képkockák: ${i}/${n}`);
  }
  console.log(`\r  képkockák: ${n}/${n}`);
  await browser.close();

  const wav = path.join(WORK, `dallam${VARIANT}.wav`);
  fs.writeFileSync(wav, synth(info.sfx, n / FPS));

  const out = opt('--ki') ? path.resolve(opt('--ki')) : path.join(LESSON, 'intro.mp4');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  ff(['-framerate', String(FPS), '-i', path.join(dir, '%05d.jpg'), '-i', wav,
    '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17',
    '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2', '-t', (n / FPS).toFixed(3), '-movflags', '+faststart', out]);
  console.log('Kész:', out);

  if (args.includes('--osszefuz')) {
    const lessonVid = path.join(LESSON, `${data.id}.mp4`);
    if (!fs.existsSync(lessonVid)) throw new Error('Nincs kész leckevideó: ' + lessonVid);
    const joined = path.join(LESSON, `${data.id}_intro.mp4`);
    ff(['-i', out, '-i', lessonVid, '-filter_complex',
      '[0:v]fps=30,format=yuv420p,setsar=1[v0];[1:v]fps=30,format=yuv420p,setsar=1[v1];' +
      '[0:a]aformat=sample_rates=48000:channel_layouts=stereo[a0];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[a1];' +
      '[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]',
      '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', joined]);
    console.log('Összefűzve:', joined);
  }
}

// ---------------------------------------------------------------- dallam és hangeffektek (saját szintézis, jogdíjmentes)
function synth(sfx, total) {
  const N = Math.ceil((total + 0.2) * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  let seed = 12345;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - pan) ; R[i] += v * (1 + pan); } };

  function bell(t, f, a, dec = 0.9, pan = 0) {
    const parts = [[1, 1, 1], [2, 0.42, 0.6], [3, 0.18, 0.4], [4.2, 0.08, 0.25], [5.4, 0.04, 0.15]];
    const len = Math.ceil(dec * 5 * SR), s0 = Math.round(t * SR);
    for (let n = 0; n < len; n++) {
      const x = n / SR, att = 1 - Math.exp(-x / 0.003);
      let v = 0;
      for (const [m, g, d] of parts) v += g * Math.exp(-x / (dec * d)) * Math.sin(2 * Math.PI * f * m * x);
      add(s0 + n, a * att * v * 0.6, pan);
    }
  }
  function pluck(t, f, a) {
    const len = Math.ceil(0.6 * SR), s0 = Math.round(t * SR);
    for (let n = 0; n < len; n++) {
      const x = n / SR, env = (1 - Math.exp(-x / 0.002)) * Math.exp(-x / 0.12);
      add(s0 + n, a * env * (Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(4 * Math.PI * f * x)), (rnd() - 0.5) * 0.2);
    }
  }
  function pop(t, f, a) {
    // rövid "plopp": lefelé csúszó szinusz + csengő hang
    const len = Math.ceil(0.12 * SR), s0 = Math.round(t * SR); let ph = 0;
    for (let n = 0; n < len; n++) {
      const x = n / SR, fr = f * 0.5 * (1 + 1.5 * Math.exp(-x / 0.02)); ph += 2 * Math.PI * fr / SR;
      add(s0 + n, a * 0.7 * Math.exp(-x / 0.03) * Math.sin(ph));
    }
    bell(t + 0.01, f, a * 0.8, 0.5);
  }
  function whoosh(t, d, a, up) {
    const len = Math.ceil(d * SR), s0 = Math.round(t * SR); let lp = 0, bp = 0;
    for (let n = 0; n < len; n++) {
      const x = n / len, fc = up ? 300 + 3200 * x * x : 3000 - 2500 * x;
      const k = 2 * Math.sin(Math.PI * fc / SR), q = 0.5;
      const w = rnd() * 2 - 1; lp += k * bp; const hp = w - lp - q * bp; bp += k * hp;
      const env = up ? Math.pow(x, 1.6) * (1 - Math.pow(x, 12)) : Math.sin(Math.PI * x);
      add(s0 + n, a * env * bp * 0.9, (x - 0.5) * 0.4 * (up ? 1 : -1));
    }
  }
  function scratch(t, d, a) {
    // ceruza sercegése: felüláteresztett zaj, szabálytalan "vonásokkal"
    const len = Math.ceil(d * SR), s0 = Math.round(t * SR); let prev = 0, lp = 0, stroke = 0, target = 0, next = 0;
    for (let n = 0; n < len; n++) {
      if (n >= next) { target = 0.35 + rnd() * 0.65; next = n + Math.round((0.05 + rnd() * 0.1) * SR); }
      stroke += (target - stroke) * 0.002;
      const w = rnd() * 2 - 1, hp = w - prev; prev = w; lp += (hp - lp) * 0.55;
      const x = n / len, env = clamp(x * 20) * clamp((1 - x) * 12);
      add(s0 + n, a * env * stroke * (0.6 + 0.4 * Math.abs(Math.sin(n / SR * 2 * Math.PI * 9))) * lp);
    }
  }
  function boom(t, a) {
    const len = Math.ceil(0.9 * SR), s0 = Math.round(t * SR); let ph = 0, lp = 0;
    for (let n = 0; n < len; n++) {
      const x = n / SR, fr = 42 + 70 * Math.exp(-x / 0.06); ph += 2 * Math.PI * fr / SR;
      lp += ((rnd() * 2 - 1) - lp) * 0.08;
      add(s0 + n, a * (Math.exp(-x / 0.28) * Math.sin(ph) + 0.5 * Math.exp(-x / 0.05) * lp));
    }
  }
  function shimmer(t, d, a) {
    const notes = [1046.5, 1318.5, 1568, 2093, 2637];
    const k = Math.round(d * 22);
    for (let i = 0; i < k; i++) bell(t + (i / k) * d * (0.6 + 0.4 * rnd()), notes[Math.floor(rnd() * notes.length)], a * (1 - i / k * 0.7), 0.35, (rnd() - 0.5) * 0.8);
  }
  function motif(t, a) {
    // a DiákZóna "hangja": C–E–G–C felfelé, majd egy kitartott akkord
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(t + i * 0.09, f, a * (i === 3 ? 1.1 : 0.85), i === 3 ? 1.6 : 0.8, (i - 1.5) * 0.15));
    [261.63, 392, 523.25].forEach((f) => bell(t + 0.36, f, a * 0.35, 1.4));
  }
  const clamp = (x) => Math.max(0, Math.min(1, x));

  sfx.forEach((e) => {
    if (e.k === 'bell') bell(e.t, e.f, e.a);
    if (e.k === 'pluck') pluck(e.t, e.f, e.a);
    if (e.k === 'pop') pop(e.t, e.f, e.a);
    if (e.k === 'tick') bell(e.t, e.f, e.a, 0.08);
    if (e.k === 'whoosh') whoosh(e.t, e.d, e.a, e.up);
    if (e.k === 'scratch') scratch(e.t, e.d, e.a);
    if (e.k === 'boom') boom(e.t, e.a);
    if (e.k === 'shimmer') shimmer(e.t, e.d, e.a);
    if (e.k === 'motif') motif(e.t, e.a);
  });

  // egyszerű zengető (Schroeder), hogy ne legyen "száraz"
  const rev = (X, sh) => {
    const out = new Float32Array(N);
    [1557, 1617, 1491, 1422].forEach((dl, j) => {
      const d = Math.round(dl * SR / 44100) + sh, buf = new Float32Array(d); let p = 0;
      for (let n = 0; n < N; n++) { const y = buf[p]; buf[p] = X[n] + y * 0.78; p = (p + 1) % d; out[n] += y * 0.25; }
    });
    [225, 556].forEach((dl) => {
      const d = Math.round(dl * SR / 44100), buf = new Float32Array(d); let p = 0;
      for (let n = 0; n < N; n++) { const b = buf[p], y = -out[n] + b; buf[p] = out[n] + b * 0.5; p = (p + 1) % d; out[n] = y; }
    });
    return out;
  };
  const rl = rev(L, 0), rr = rev(R, 23);
  let peak = 0;
  for (let n = 0; n < N; n++) { L[n] += rl[n] * 0.22; R[n] += rr[n] * 0.22; peak = Math.max(peak, Math.abs(L[n]), Math.abs(R[n])); }
  const g = peak > 0 ? 0.6 / peak : 1;                // kb. -4,4 dBFS csúcs: a beszédnél halkabb maradjon
  const fade = Math.round(0.3 * SR);
  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let n = 0; n < N; n++) {
    const fo = n > N - fade ? (N - n) / fade : 1;
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[n] * g * fo)) * 32767), 44 + n * 4);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[n] * g * fo)) * 32767), 46 + n * 4);
  }
  return buf;
}
