// Rövid álló videó (1080×1920, Facebook Reel / TikTok / Instagram): a tanár és az animáció váltakozik.
//
//   node engine/rovid.js <mappa> script            -> forgatokonyv.md (amit egyben, kamerába kell elmondani)
//   node engine/rovid.js <mappa> kockak [2,8.5]    -> .build/kockak.png (állóképek egy lapon; idők nélkül lépésenként egy)
//   node engine/rovid.js <mappa> preview           -> elonezet.mp4 (hang nélkül, becsült időzítéssel, fél felbontásban, a tanár helyén sziluett)
//   node engine/rovid.js <mappa>                   -> <id>.mp4 (a felvetel.mp4 / .mov alapján, teljes felbontásban)
//
// A felvétel a mappában: felvetel.mp4 (vagy .mov): a tanár egyben, kamerába mondja a szöveget. Álló vagy fekvő is lehet (a közepét vágjuk ki).
// Az időzítés a ▸ szünetekből jön. Kézi javítás: timings.json = a lépések kezdete mp-ben, a beszéd elejétől: [0, 4.2, 9.8, …]
//
// content.js: { id, cim, reszek: [{ tipus: 'tanar' | 'anim', lepesek: [{ say, pause }], els: [elem] }] }
//   elem: { html, cls, x, y, w, h, s, d, kf } – s: hányadik lépésnél jelenik meg, d: késés (mp)
//     kezdet: true – beugrás nélkül, rögtön látszik · ir: true – a ceruza írja (irdur mp alatt) · ora: 3 – visszaszámláló
//     egyenlo: 560 – az egyenlőségjel helye (a html-ben a bal oldal <span class="bal">…</span>)
//     kf: [{ s, d, dur, x, y, w, h, op, sc, html, pop }] – későbbi változások · kep: 'x.jpg' – kép a lecke mappájából
//   rövid írásmód: rovid_elemek.js
// Biztonságos sáv: fent kb. 220 px, lent kb. 400 px, y > 850 alatt a jobb szélen kb. 150 px az alkalmazás gombjaié.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { FFMPEG, FFPROBE, CHROME, silences, alignSteps } = require('./kozos');

const FPS = 30, W = 1080, H = 1920, ZARO = 2.8;
const [, , mappa, mod = 'build', idok] = process.argv;
if (!mappa) { console.error('Használat: node engine/rovid.js <mappa> [script|kockak|preview]   (mód nélkül: kész videó a felvételből)'); process.exit(1); }
const DIR = path.resolve(mappa), WORK = path.join(DIR, '.build');
const data = require(path.join(DIR, 'content.js'));

// kimondott hossz becslése: egy számjegy több hangot jelent, mint egy betű
const hossz = (s) => s.replace(/\d/g, 'xxxx').length / 14.5;

// a felirat rövid darabokra bontva, a mondathatárokat tartva
function darabok(say) {
  const ki = [];
  say.replace(/-/g, '\u2011').replace(/(\d) (?=\d{3})/g, '$1\u00a0').split(/(?<=[!?:,]|\D\.|\d\.(?=\s+[A-ZÁÉÍÓÖŐÚÜŰ]))\s+/).forEach((m) => {
    const u = ki[ki.length - 1];
    if (u && !/[.!?:]$/.test(u) && (u + ' ' + m).length <= 40) { ki[ki.length - 1] = u + ' ' + m; return; }
    if (m.length <= 46) { ki.push(m); return; }
    const szavak = m.split(' '), n = Math.ceil(m.length / 40), cel = m.length / n; let sor = '';
    szavak.forEach((sz) => { if (sor && (sor + ' ' + sz).length > cel + 5) { ki.push(sor); sor = sz; } else sor = sor ? sor + ' ' + sz : sz; });
    ki.push(sor);
  });
  return ki;
}

function terv() {
  let t = 0;
  return data.reszek.map((r, i) => {
    const p = { start: t, t: [], fel: [] };
    t += i ? 0.35 : 0.1;
    r.lepesek.forEach((l) => {
      p.t.push(t);
      const d = hossz(l.say); feliratok(p, l.say, t, t + d);
      t += d + 0.35;
      t += l.pause || 0;
    });
    if (i === data.reszek.length - 1) t += 1.2;
    p.end = t;
    return p;
  });
}

// a felvétel elemzése: a beszéd eleje és vége, a lépések kezdete a szünetekből
function felvetelTerv(video) {
  const dur = parseFloat(execFileSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).toString());
  const sil = silences(video, -38, 0.3), utolso = sil[sil.length - 1];
  const ts = sil.length && sil[0].start < 0.05 ? sil[0].end : 0;
  const te = utolso && utolso.end >= dur - 0.05 ? utolso.start : dur;
  const bel = sil.filter((x) => x.start > ts + 0.3 && x.end < te - 0.2).map((x) => ({ start: x.start - ts, end: x.end - ts, dur: x.dur }));
  const lep = data.reszek.flatMap((r) => r.lepesek), tj = path.join(DIR, 'timings.json');
  // a gondolkodási szünet is „hossz”: a várt helyek így nem csúsznak el
  const rel = fs.existsSync(tj) ? JSON.parse(fs.readFileSync(tj, 'utf8')) : alignSteps(lep.map((l) => ({ say: { length: 14.5 * (hossz(l.say) + 0.6 + (l.pause || 0)) } })), te - ts, bel);
  if (rel.length !== lep.length) throw new Error(`A timings.json ${rel.length} időt ad meg, de ${lep.length} lépés van.`);
  const ELO = 0.15, cs = Math.max(0, ts - ELO), kezd = rel.map((x) => x + ts - cs), len = Math.min(dur, te + 0.9) - cs;
  // a lépés beszéde a következő előtti szünetig tart (a felirat addig látszik)
  const veg = kezd.map((_, i) => { if (i === kezd.length - 1) return te - cs;
    const q = bel.find((x) => Math.abs(x.end - 0.12 - rel[i + 1]) < 0.05); return q ? q.start + ts - cs : kezd[i + 1] - 0.1; });
  let n = 0; const P = data.reszek.map((r) => { const p = { t: [], fel: [] };
    r.lepesek.forEach((l) => { p.t.push(kezd[n]); feliratok(p, l.say, kezd[n], veg[n]); n++; }); return p; });
  P.forEach((p, i) => { p.start = i ? Math.max(P[i - 1].t[P[i - 1].t.length - 1] + 0.3, p.t[0] - 0.3) : 0; });
  P.forEach((p, i) => { p.end = i + 1 < P.length ? P[i + 1].start : len; });
  return { P, cs, len };
}
function feliratok(p, say, a, b) {
  const db = darabok(say), ossz = db.reduce((x, y) => x + hossz(y), 0), d = b - a;
  db.forEach((x) => { const v = a + d * hossz(x) / ossz; p.fel.push({ a, b: v, s: x }); a = v; });
  p.fel[p.fel.length - 1].b += 0.25;
}

function script(P) {
  const nev = { tanar: 'te látszol', anim: 'animáció' };
  const L = [`# ${data.cim} – forgatókönyv`, '', `Rövid álló videó, kb. ${Math.round(P[P.length - 1].end + (data.sorozat ? ZARO : 0))} mp. **Egy felvétel**, végig kamerába mondva, állított telefonnal.`,
    '', 'A ▸ jelnél kb. 1 mp szünet. Ha elrontod, kezdd elölről, és csak a jó felvételt tartsd meg.', ''];
  data.reszek.forEach((r, i) => {
    L.push(`## ${i + 1}. ${nev[r.tipus]} (${P[i].start.toFixed(0)}–${P[i].end.toFixed(0)} mp)`, '');
    r.lepesek.forEach((l) => L.push(`${l.say} ▸${l.pause ? ` *(itt még ${l.pause} mp szünet, visszaszámláló)*` : ''}`, ''));
  });
  fs.writeFileSync(path.join(DIR, 'forgatokonyv.md'), L.join('\n'), 'utf8');
  console.log('Kész: forgatokonyv.md');
}

async function main() {
  const video = mod === 'build' ? ['mp4', 'mov', 'MP4', 'MOV', 'm4v'].map((x) => path.join(DIR, 'felvetel.' + x)).find((f) => fs.existsSync(f)) : null;
  if (mod === 'build' && !video) throw new Error('Nincs felvetel.mp4 / .mov itt: ' + DIR + '\nHang nélküli próbához: preview');
  const F = video ? felvetelTerv(video) : null, P = F ? F.P : terv(), zaro = data.sorozat ? ZARO : 0, vege = P[P.length - 1].end + zaro;   // a sorozat videói végén DiákZóna-zárókép
  if (F) console.log('Lépések:', P.map((p) => p.t.map((x) => x.toFixed(1)).join(' ')).join(' | '), '· hossz', vege.toFixed(1));
  data.mappa = 'file:///' + encodeURI(DIR.split(path.sep).join('/'));
  if (mod === 'script') return script(P);
  if (!['kockak', 'preview', 'build'].includes(mod)) throw new Error('Ismeretlen mód: ' + mod);
  fs.mkdirSync(WORK, { recursive: true });
  const browser = await require('puppeteer-core').launch({ executablePath: CHROME, headless: true, args: ['--force-device-scale-factor=1', '--hide-scrollbars'] });
  try {
    const page = await browser.newPage();
    page.on('pageerror', (e) => console.error('Oldalhiba:', e.message));
    await page.setViewport({ width: W, height: H, deviceScaleFactor: video ? 1 : 0.5 });
    await page.goto('file:///' + path.join(__dirname, 'rovid.html').split(path.sep).join('/'));
    await page.evaluate(() => document.fonts.load('700 50px Kezi', 'aő'));
    await page.evaluate((d, p, v) => window.setup(d, p, v), data, P, !!video);
    const dir = path.join(WORK, mod);
    fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const kep = (i) => path.join(dir, `${String(i).padStart(5, '0')}.${video ? 'png' : 'jpg'}`);
    const lo = (i) => page.screenshot(video ? { path: kep(i), omitBackground: true, optimizeForSpeed: true } : { path: kep(i), type: 'jpeg', quality: 92 });

    if (mod === 'kockak') {
      const ts = idok ? idok.split(',').map(Number) : P.flatMap((p) => p.t.map((_, i) => (i + 1 < p.t.length ? p.t[i + 1] : p.end) - 0.4)).concat(zaro ? [vege - 0.4] : []);
      for (let i = 0; i < ts.length; i++) { await page.evaluate((t) => window.renderAt(t), ts[i]); await lo(i); }
      const oszlop = Math.min(6, ts.length);
      execFileSync(FFMPEG, ['-v', 'error', '-y', '-i', path.join(dir, '%05d.jpg'), '-vf', `scale=324:-1,tile=${oszlop}x${Math.ceil(ts.length / oszlop)}:padding=8:color=white`, '-frames:v', '1', '-update', '1', path.join(WORK, 'kockak.png')]);
      console.log('Kész: .build/kockak.png ·', ts.map((t) => t.toFixed(1)).join(', '), '· hossz', vege.toFixed(1));
      return;
    }
    const n = Math.ceil(vege * FPS), list = []; let elozo = null;
    for (let f = 0; f < n; f++) {
      const jel = await page.evaluate((t) => window.renderAt(t), f / FPS);
      if (jel !== elozo) { await lo(list.length); list.push({ file: kep(list.length), db: 0 }); elozo = jel; }
      list[list.length - 1].db++;
    }
    const lf = path.join(WORK, 'frames.txt'), ut = (x) => x.file.replace(/\\/g, '/');
    fs.writeFileSync(lf, list.map((x) => `file '${ut(x)}'\nduration ${(x.db / FPS).toFixed(5)}`).join('\n') + `\nfile '${ut(list[list.length - 1])}'\n`, 'utf8');
    if (video) {
      const ki = path.join(DIR, data.id + '.mp4'), cx = data.kamera && data.kamera.x !== undefined ? data.kamera.x : 0.5; // kamera: { x: 0..1 } – fekvő képnél a kivágás helye
      const v = `[0:v]fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}:(iw-ow)*${cx}:(ih-oh)/2,setsar=1,tpad=stop_mode=clone:stop_duration=${zaro + 1}[c];[1:v]fps=${FPS},format=rgba[o];[c][o]overlay=format=auto,fps=${FPS},format=yuv420p[v]`;
      const a = '[0:a]aformat=sample_rates=48000:channel_layouts=mono,highpass=f=80,afftdn=nf=-28,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=200,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000,apad[a]';
      execFileSync(FFMPEG, ['-v', 'error', '-y', '-ss', F.cs.toFixed(3), '-t', vege.toFixed(3), '-i', video, '-f', 'concat', '-safe', '0', '-i', lf, '-filter_complex', v + ';' + a, '-map', '[v]', '-map', '[a]',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-t', vege.toFixed(3), '-movflags', '+faststart', ki], { stdio: 'inherit' });
      console.log('Kész:', ki, `(${vege.toFixed(1)} mp)`); return;
    }
    const ki = path.join(DIR, 'elonezet.mp4');
    execFileSync(FFMPEG, ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lf, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
      '-vf', `fps=${FPS},format=yuv420p`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-c:a', 'aac', '-t', vege.toFixed(3), '-movflags', '+faststart', ki], { stdio: 'inherit' });
    console.log('Kész:', ki, `(${vege.toFixed(1)} mp, ${list.length} különböző kocka)`);
  } finally { await browser.close(); }
}
main().catch((e) => { console.error(e.message || e); process.exit(1); });
