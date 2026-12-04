// Személyes bevezető (= az 1. dia): a tanár kamerás felvétele (01.mp4, régebben 00.mp4) + mellette megjelenő feliratok, emojik.
//
//   node engine/bevezeto.js <lecke_mappa>               -> <lecke_mappa>/bevezeto.mp4   (a 01.* / 00.* videóból)
//   node engine/bevezeto.js <lecke_mappa> --elonezet    -> bevezeto_elonezet.mp4 (kamera nélkül, becsült időzítéssel)
//   node engine/bevezeto.js <lecke_mappa> --osszefuz    -> bevezető + intro (3.) + lecke  ->  <id>_teljes.mp4
//   node engine/bevezeto.js <lecke_mappa> --kockak 3,8  -> állóképek ellenőrzéshez (.build/bevezeto/b_t*.png)
//
// A lépések a content.js "bevezeto" listájából jönnek; a ▸ szüneteket a hangból keressük meg (mint a leckéknél).
// Kézi időzítés-javítás (opcionális): timings.json  { "0": [0, 7.5, 16.2, ...] }  (mp-ben, a beszéd elejétől)
// A név és a titulus: oktato_videok/tanar.json
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { FFMPEG, FFPROBE, CHROME, silences, alignSteps } = require('./kozos');

const FPS = 30;
const PRE = 0.4;          // ennyi marad meg a beszéd előtti csendből
const POST = 0.7;         // és utána
const VIDEO_EXT = ['.mp4', '.mov', '.m4v', '.webm', '.mkv', '.3gp'];

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
if (!args[0]) { console.error('Használat: node engine/bevezeto.js <lecke_mappa> [--elonezet] [--osszefuz] [--kockak 3,8]'); process.exit(1); }
const LESSON = path.resolve(args[0]);
const data = require(path.join(LESSON, 'content.js'));
if (!data.bevezeto) { console.error('A content.js-ben nincs "bevezeto" lista.'); process.exit(1); }
const WORK = path.join(LESSON, '.build', 'bevezeto');
const TANAR = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tanar.json'), 'utf8'));
const PREVIEW = args.includes('--elonezet');


function ff(a) { execFileSync(FFMPEG, ['-v', 'error', '-y', ...a], { stdio: 'inherit' }); }
const duration = (f) => parseFloat(execFileSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
function findVideo() {
  for (const dir of [LESSON, path.join(LESSON, 'hang')]) for (const n of ['01', '1', '00', '0']) for (const ext of VIDEO_EXT) {
    for (const e of [ext, ext.toUpperCase()]) { const f = path.join(dir, n + e); if (fs.existsSync(f)) return f; }
  }
  return null;
}

// a lépések kezdete a vágott klip elejétől (mp)
function plan(video) {
  const steps = data.bevezeto;
  const over = fs.existsSync(path.join(LESSON, 'timings.json')) ? JSON.parse(fs.readFileSync(path.join(LESSON, 'timings.json'), 'utf8'))['0'] : null;
  if (!video) {
    let a = 0; const rel = steps.map((st) => { const r = a; a += st.say.length / 14 + 0.8; return r; });
    const lead = 0.8;
    return { cs: 0, len: lead + a + 1.2, times: (over || rel).map((r) => lead + r) };
  }
  const dur = duration(video);
  const sil = silences(video, -38, 0.3);
  let ts = 0, te = dur;
  if (sil.length && sil[0].start < 0.05) ts = sil[0].end;
  const last = sil[sil.length - 1];
  if (last && (last.end === Infinity || last.end >= dur - 0.05)) te = last.start;
  const speech = te - ts;
  const inner = sil.filter((x) => x.start > ts + 0.3 && x.end < te - 0.2).map((x) => ({ start: x.start - ts, end: x.end - ts, dur: x.dur }));
  const rel = over || alignSteps(steps, speech, inner);
  const cs = Math.max(0, ts - PRE), ce = Math.min(dur, te + POST);
  return { cs, len: ce - cs, times: rel.map((r) => ts - cs + r - (r === 0 ? 0.2 : 0)) };
}

async function main() {
  const video = PREVIEW ? null : findVideo();
  if (!PREVIEW && !video) throw new Error(`Nincs meg a bevezető videó (01.mp4 / 01.mov …) itt: ${LESSON}\nKamera nélküli próbához: --elonezet`);
  fs.mkdirSync(WORK, { recursive: true });
  const P = plan(video);
  console.log(`Bevezető: ${P.len.toFixed(1)} mp · lépések: ${P.times.map((x) => x.toFixed(1)).join(', ')}${video ? ' · ' + path.basename(video) : ' · előnézet'}`);

  const puppeteer = require('puppeteer-core');
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--force-device-scale-factor=1', '--hide-scrollbars'] });
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('Oldalhiba:', e.message));
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.goto('file:///' + path.join(__dirname, 'bevezeto.html').split(path.sep).join('/'));
  const info = await page.evaluate((c) => window.setup(c), {
    steps: data.bevezeto, times: P.times, end: P.len, nev: TANAR.nev, titulus: TANAR.titulus, placeholder: !video,
  });

  const stills = opt('--kockak');
  if (stills) {
    for (const s of stills.split(',')) {
      await page.evaluate((t) => window.renderAt(t), parseFloat(s));
      const f = path.join(WORK, `b_t${s}.png`);
      await page.screenshot({ path: f, omitBackground: !!video });
      console.log('  ', f);
    }
    await browser.close();
    return;
  }

  // csak ott rögzítünk, ahol mozgás van; közben az utolsó kép kitart
  const nFrames = Math.ceil(P.len * FPS);
  const need = new Set([0]);
  info.ranges.forEach(([a, b]) => { for (let f = Math.max(0, Math.floor(a * FPS)); f <= Math.min(nFrames - 1, Math.ceil(b * FPS)); f++) need.add(f); });
  const frames = [...need].sort((a, b) => a - b);
  const dir = path.join(WORK, 'frames');
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const list = [];
  for (let i = 0; i < frames.length; i++) {
    await page.evaluate((t) => window.renderAt(t), frames[i] / FPS);
    const file = path.join(dir, `${String(i).padStart(5, '0')}.png`);
    await page.screenshot({ path: file, omitBackground: !!video });
    list.push({ file, dur: ((i + 1 < frames.length ? frames[i + 1] : nFrames) - frames[i]) / FPS });
    if (i % 60 === 0) process.stdout.write(`\r  feliratkockák: ${i}/${frames.length}`);
  }
  console.log(`\r  feliratkockák: ${frames.length}/${frames.length}`);
  await browser.close();
  const lf = path.join(WORK, 'frames.txt');
  fs.writeFileSync(lf, list.map((x) => `file '${x.file.replace(/\\/g, '/')}'\nduration ${x.dur.toFixed(5)}`).join('\n')
    + `\nfile '${list[list.length - 1].file.replace(/\\/g, '/')}'\n`, 'utf8');

  const L = P.len.toFixed(3), fadeAt = Math.max(0, P.len - 0.35).toFixed(3);
  const out = path.join(LESSON, video ? 'bevezeto.mp4' : 'bevezeto_elonezet.mp4');
  const enc = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2', '-t', L, '-movflags', '+faststart', out];
  if (!video) {
    ff(['-f', 'concat', '-safe', '0', '-i', lf, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
      '-vf', `fps=${FPS},format=yuv420p,fade=t=out:st=${fadeAt}:d=0.35:color=0xf4f7ff`, ...enc]);
  } else {
    // fekvő videó: kitölti a képet; álló videó: bal oldalra kerül, mögötte a saját elmosott képe
    const v = `[0:v]fps=${FPS},split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3[bg];` +
      `[b]scale=1920:1080:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=x='if(lt(w,W-40),(1280-w)/2,(W-w)/2)':y=(H-h)/2,setsar=1[cam];` +
      `[1:v]fps=${FPS},format=rgba[ov];[cam][ov]overlay=format=auto:shortest=0,format=yuv420p,fade=t=out:st=${fadeAt}:d=0.35:color=0xf4f7ff[v]`;
    const a = `[0:a]aformat=sample_rates=48000:channel_layouts=mono,highpass=f=80,afftdn=nf=-28,` +
      `acompressor=threshold=-20dB:ratio=2.5:attack=10:release=200,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000,` +
      `afade=t=in:d=0.15,afade=t=out:st=${fadeAt}:d=0.35,apad[a]`;
    ff(['-ss', P.cs.toFixed(3), '-t', L, '-i', video, '-f', 'concat', '-safe', '0', '-i', lf,
      '-filter_complex', v + ';' + a, '-map', '[v]', '-map', '[a]', ...enc]);
  }
  console.log('Kész:', out);

  if (args.includes('--osszefuz')) {
    if (!video) throw new Error('Az összefűzéshez kell a valódi bevezető videó (01.mp4).');
    const intro = path.join(LESSON, 'intro.mp4');
    if (!fs.existsSync(intro)) execFileSync(process.execPath, [path.join(__dirname, 'intro.js'), LESSON, '3'], { stdio: 'inherit' });
    // ha még nincs hangos leckevideó, a hang nélküli előnézettel fűzzük össze (…_teljes_elonezet.mp4)
    let lessonVid = path.join(LESSON, `${data.id}.mp4`), suffix = '_teljes';
    if (!fs.existsSync(lessonVid) && fs.existsSync(path.join(LESSON, 'elonezet.mp4'))) {
      lessonVid = path.join(LESSON, 'elonezet.mp4'); suffix = '_teljes_elonezet';
      console.log('Még nincs hangos leckevideó, az elonezet.mp4-et fűzöm hozzá.');
    }
    if (!fs.existsSync(lessonVid)) throw new Error('Nincs kész leckevideó: ' + lessonVid);
    const joined = path.join(LESSON, `${data.id}${suffix}.mp4`);
    const norm = (i) => `[${i}:v]fps=${FPS},scale=1920:1080,format=yuv420p,setsar=1[v${i}];[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo[a${i}]`;
    ff(['-i', out, '-i', intro, '-i', lessonVid, '-filter_complex',
      [0, 1, 2].map(norm).join(';') + ';[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]',
      '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', joined]);
    console.log('Összefűzve:', joined);
  }
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
