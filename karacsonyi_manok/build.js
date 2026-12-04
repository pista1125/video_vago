// Filmszalagos videó összeállítása.
// Használat: node prep.js kepek build   (egyszer)
//            node build.js <ffmpeg_bin_mappa>
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { PNG } = require('pngjs');

const ffmpeg = path.join(process.argv[2], 'ffmpeg.exe');
const ffprobe = path.join(process.argv[2], 'ffprobe.exe');
const B = path.join(__dirname, 'build');
const MUSIC = path.join(__dirname, 'zene', 'jingle_bells_kevin_macleod.mp3');
const OUT = path.join(__dirname, 'karacsonyi_manovarazs.mp4');
const FPS = 30, W = 1920, H = 1080;

const TITLE = 'Karácsonyi manóvarázs';
const SCHOOL = 'Mozsgói Lengyeltóti János Általános Iskola';
const YEAR = '2026';
const OUTRO = 'Boldog karácsonyt kívánunk!';
const CREDIT = 'Zene: „Jingle Bells” – Kevin MacLeod (incompetech.com), CC BY 4.0';

fs.mkdirSync(path.join(B, 'txt'), { recursive: true });
fs.mkdirSync(path.join(B, 'slides'), { recursive: true });
for (const f of ['segoeprb.ttf', 'georgiab.ttf', 'georgia.ttf']) fs.copyFileSync(`C:/Windows/Fonts/${f}`, path.join(B, f));

// megjelenési sorrend (sorrend.txt); e.idx = animációs mappa sorszáma (build/anim/eXX)
const elves = require('./order')(JSON.parse(fs.readFileSync(path.join(B, 'elves.json'), 'utf8')));
const animDir = (e) => `anim/e${String(e.idx).padStart(2, '0')}/%03d.png`;
const AW = 460, AH = 600, AX = 230, AY = 585; // animációs vászon és talppont (animate.js)
let tid = 0;
const txt = (s) => { const f = `txt/t${tid++}.txt`; fs.writeFileSync(path.join(B, f), s, 'utf8'); return f; };
const run = (args) => execFileSync(ffmpeg, ['-v', 'error', '-y', ...args], { cwd: B, stdio: 'inherit' });
const text = (file, font, size, color, x, y, extra = '') =>
  `drawtext=fontfile=${font}:textfile=${file}:fontsize=${size}:fontcolor=${color}:x=${x}:y=${y}:shadowcolor=black@0.55:shadowx=3:shadowy=4${extra}`;

// Elemek (manók árnyékkal) + szövegek ráhelyezése egy alapképre
function compose(base, out, items, texts, shadow = 0.45) {
  const args = base.startsWith('color=') ? ['-f', 'lavfi', '-i', base] : ['-i', base];
  let g = '', last = '0:v';
  items.forEach((it, k) => {
    args.push('-i', path.relative(B, it.elf.file));
    g += `[${k + 1}:v]format=rgba,scale=-1:${it.h}:flags=lanczos,split[e${k}][s${k}];`;
    g += `[s${k}]colorchannelmixer=rr=0:gg=0:bb=0:aa=${shadow},boxblur=10:1[sh${k}];`;
    const w = Math.round(it.elf.w * it.h / it.elf.h), x = Math.round(it.cx - w / 2);
    g += `[${last}][sh${k}]overlay=${x + 8}:${it.y + 12}[a${k}];[a${k}][e${k}]overlay=${x}:${it.y}[b${k}];`;
    last = `b${k}`;
  });
  g += `[${last}]` + (texts.length ? texts.join(',') : 'null') + ',format=rgba[out]';
  run([...args, '-filter_complex', g, '-map', '[out]', '-frames:v', '1', out]);
}

// ---------- Filmszalag alap ----------
const PITCH = 590, FW = 550, LEAD = 40, SH = 780, WY0 = 70, WY1 = 710;
const SW = LEAD + elves.length * PITCH;
function roundRectInside(px, py, x0, y0, x1, y1, r) {
  const cx = Math.max(x0 + r, Math.min(px, x1 - r)), cy = Math.max(y0 + r, Math.min(py, y1 - r));
  return Math.hypot(px - cx, py - cy) <= r && px >= x0 && px <= x1 && py >= y0 && py <= y1;
}
{
  const d = Buffer.alloc(SW * SH * 4);
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
    const i = (y * SW + x) * 4;
    // szalag: sötét, enyhe függőleges árnyalat
    const v = 18 + Math.round(10 * Math.sin((y / SH) * Math.PI));
    d[i] = v; d[i + 1] = v - 2; d[i + 2] = v - 4; d[i + 3] = 250;
    // perforáció (átlátszó lyukak)
    const hx = ((x % 59) + 59) % 59;
    if ((y >= 20 && y < 48) || (y >= SH - 48 && y < SH - 20)) {
      const yy = y < SH / 2 ? y - 20 : y - (SH - 48);
      if (roundRectInside(hx, yy, 12, 0, 46, 27, 6)) { d[i + 3] = 0; continue; }
    }
    // képkocka ablak: krémszínű, enyhe vignetta
    const k = Math.floor((x - LEAD) / PITCH), fx = x - LEAD - k * PITCH;
    if (k >= 0 && k < elves.length && roundRectInside(fx, y, 0, WY0, FW, WY1, 14)) {
      const t = Math.min(1, Math.hypot((fx - FW / 2) / (FW * 0.62), (y - (WY0 + WY1) / 2) / ((WY1 - WY0) * 0.62)));
      const s = 1 - 0.18 * t * t;
      d[i] = Math.round(250 * s); d[i + 1] = Math.round(241 * s); d[i + 2] = Math.round(222 * s); d[i + 3] = 255;
    }
  }
  const png = new PNG({ width: SW, height: SH }); png.data = d;
  fs.writeFileSync(path.join(B, 'strip_base.png'), PNG.sync.write(png));
}
{
  // a szalagon csak a nevek; a manók külön, animálva kerülnek rá
  const texts = elves.map((e, k) =>
    text(txt(e.name), 'segoeprb.ttf', 54, '0x9B1C1C', `${LEAD + k * PITCH + FW / 2}-text_w/2`, `${WY1 - 92}`, ':shadowcolor=black@0.15:shadowx=2:shadowy=2'));
  compose('strip_base.png', 'strip.png', [], texts);
}
const FOOT_Y = WY0 + 528; // talpvonal a képkockában

// ---------- Nyitó- és zárókép ----------
compose(`color=c=black@0.0:s=${W}x${H}:d=1,format=rgba`, 'slides/intro.png', [], [
  text(txt(TITLE), 'segoeprb.ttf', 124, '0xF4D58D', '(w-text_w)/2', '320'),
  text(txt(SCHOOL), 'georgia.ttf', 56, 'white', '(w-text_w)/2', '560'),
  text(txt(YEAR), 'georgiab.ttf', 64, '0xF4D58D', '(w-text_w)/2', '670'),
]);
// záró csoportkép: helyek (a manók animálva kerülnek rá)
const grid = [];
{
  const rows = [8, 7, 7], feet = [418, 688, 958], cell = 225;
  let idx = 0;
  rows.forEach((cnt, r) => { for (let c = 0; c < cnt && idx < elves.length; c++, idx++) grid.push({ cx: Math.round(W / 2 + (c - (cnt - 1) / 2) * cell), fy: feet[r] }); });
  compose(`color=c=black@0.0:s=${W}x${H}:d=1,format=rgba`, 'slides/outro.png', [], [
    text(txt(OUTRO), 'segoeprb.ttf', 92, '0xF4D58D', '(w-text_w)/2', '45'),
    text(txt(CREDIT), 'georgia.ttf', 26, 'white@0.85', '(w-text_w)/2', '1000'),
  ]);
}

// ---------- Idővonal ----------
const TOTAL = +parseFloat(execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', MUSIC]).toString()).toFixed(2);
const NF = Math.round(TOTAL * FPS);
const SPEED = 4;                         // px / képkocka (egész → sima mozgás)
const STRIP_N0 = 6 * FPS;                // szalag indul
const STRIP_N1 = STRIP_N0 + Math.ceil((W + SW) / SPEED); // szalag kiér
const STRIP_T1 = STRIP_N1 / FPS;
const OUT_T0 = STRIP_T1 - 1.5;
const STRIP_Y = 205;
console.log(`Hossz: ${TOTAL} mp, szalag: ${SW}px, ${STRIP_N0 / FPS}–${STRIP_T1.toFixed(1)} mp`);
if (OUT_T0 > TOTAL - 8) throw new Error('A szalag túl hosszú a zenéhez');

const hold = (i) => `[${i}:v]loop=loop=${NF}:size=1:start=0,setpts=N/${FPS}/TB`;
let g = '';
g += `${hold(0)},format=yuv420p[bg];`;
g += `${hold(1)},format=rgba,scroll=vertical=-0.0009[sf];`;
g += `${hold(2)},format=rgba,scroll=vertical=-0.0022[sn];`;
g += `${hold(3)},format=rgba[strip];`;
g += `${hold(4)},format=rgba,fade=t=in:st=0.6:d=1.2:alpha=1,fade=t=out:st=5.2:d=1:alpha=1[intro];`;
g += `${hold(5)},format=rgba,fade=t=in:st=${OUT_T0.toFixed(2)}:d=1.5:alpha=1[outro];`;
g += `[bg][sf]overlay=0:0:format=auto[v1];`;
g += `[v1][strip]overlay=x='${W}-${SPEED}*(n-${STRIP_N0})':y=${STRIP_Y}:enable='between(n,${STRIP_N0},${STRIP_N1})':format=auto[v2];`;
const ta = `if(lt(t,6),0,if(lt(t,7),t-6,if(lt(t,${OUT_T0 - 1}),1,if(lt(t,${OUT_T0}),${OUT_T0}-t,0))))`;
g += `[v2]` + text(txt(TITLE), 'segoeprb.ttf', 76, '0xF4D58D', '(w-text_w)/2', '58', `:alpha='${ta}'`) + `[v3];`;
g += `[v3][intro]overlay=0:0:enable='lt(t,6.3)':format=auto[v4];`;
g += `[v4][outro]overlay=0:0:enable='gte(t,${OUT_T0.toFixed(2)})':format=auto[v5];`;
// táncoló manók: szalagon (a kockával együtt úsznak) és a záróképen (fél méretben)
let lastV = 'v5';
const elfIn = (k) => 6 + k;
const strips = [];
elves.forEach((e, k) => {
  const off = LEAD + k * PITCH + FW / 2 - AX;           // vászon bal széle a szalagon
  const nA = STRIP_N0 + Math.floor(off / SPEED) - 2;   // belép jobbról
  const nB = STRIP_N0 + Math.ceil((W + off + AW) / SPEED) + 2; // kilép balra
  g += `[${elfIn(k)}:v]setpts=N/${FPS}/TB,format=rgba,split[es${k}][eo${k}];`;
  g += `[eo${k}]scale=${AW / 2}:${AH / 2},fade=t=in:st=${OUT_T0.toFixed(2)}:d=1.5:alpha=1[eg${k}];`;
  g += `[${lastV}][es${k}]overlay=x='${W + off}-${SPEED}*(n-${STRIP_N0})':y=${STRIP_Y + FOOT_Y - AY}:enable='between(n,${nA},${nB})':format=auto[w${k}];`;
  const p = grid[k];
  g += `[w${k}][eg${k}]overlay=x=${p.cx - AX / 2}:y=${Math.round(p.fy - AY / 2)}:enable='gte(t,${OUT_T0.toFixed(2)})':format=auto[x${k}];`;
  lastV = `x${k}`;
});
g += `[${lastV}][sn]overlay=0:0:format=auto,vignette=angle=PI/5,noise=alls=4:allf=t,`;
g += `fade=t=in:st=0:d=1,fade=t=out:st=${(TOTAL - 2).toFixed(2)}:d=2,format=yuv420p[vout];`;
g += `[${elfIn(elves.length)}:a]afade=t=out:st=${(TOTAL - 3).toFixed(2)}:d=3[aout]`;
fs.writeFileSync(path.join(B, 'graph.txt'), g, 'utf8');

run(['-i', 'bg.png', '-i', 'snow_far.png', '-i', 'snow_near.png', '-i', 'strip.png', '-i', 'slides/intro.png', '-i', 'slides/outro.png',
  ...elves.flatMap((e) => ['-framerate', String(FPS), '-loop', '1', '-i', animDir(e)]),
  '-i', path.relative(B, MUSIC), '-/filter_complex', 'graph.txt', '-map', '[vout]', '-map', '[aout]',
  '-t', String(TOTAL), '-r', String(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT]);
console.log('Kész: ' + OUT);
