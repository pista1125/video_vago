// Oktató videó gyártása egy lecke mappájából.
//
//   node engine/build.js <lecke_mappa> script     -> forgatokonyv.md (amit fel kell mondani)
//   node engine/build.js <lecke_mappa> preview    -> elonezet.mp4 (hang nélkül, becsült időzítéssel)
//   node engine/build.js <lecke_mappa> preview 4,7 -> proba.mp4 (csak a megadott diák, hang nélkül)
//   node engine/build.js <lecke_mappa>            -> <id>.mp4 (a hang/NN.* felvételekkel)
//
// A lecke mappájában: content.js, hang/01.m4a, hang/02.m4a, ... (vagy közvetlenül a mappában: 01.mp3, 02.mp3, ...) (mp3/m4a/wav/ogg/webm/aac is jó, sőt mp4/mov videó is: annak a hangsávját használjuk)
// Külön felvett dia-cím (opcionális): hang/cim/NN.* -> a motor a dia hangja elé vágja, a lépések ennyivel később jönnek.
// Kézi időzítés-javítás (opcionális): timings.json  { "3": [0, 6.2, 11.8, ...] }  (mp-ben, a beszéd elejétől)
//   Automatikusan, a kimondott szavakhoz: engine/atiras.py (helyi Whisper), majd engine/idozit.js.
// Nyelvbotlások kivágása (opcionális): vagas.json  { "13": [[32.3, 33.1]] }  (mp-ben, az eredeti felvétel elejétől; a felvétel nem változik)
// kamera: true -> ez a dia a személyes bevezető (a tanár kamerába beszél, 01.mp4; a szövege a "bevezeto" listában van).
//   Nem kerül a leckevideóba (a bevezeto.js készíti), de megtartja a sorszámát: a lecke a 02. diával indul.
//   A kicker-ét és a címét az intro címkártyája használja.
// kihagy: true -> a dia nem kerül a leckevideóba; a többi dia száma és hangfájlja (NN) ettől nem változik.
const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');
const { silences, alignSteps } = require('./kozos');

const FFDIR = process.env.FFMPEG_DIR ||
  path.join(process.env.LOCALAPPDATA, 'Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin');
const FFMPEG = path.join(FFDIR, 'ffmpeg.exe');
const FFPROBE = path.join(FFDIR, 'ffprobe.exe');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const FPS = 30;
const LEAD = 0.7;        // mennyi idő után kezd beszélni a dia megjelenése után (mp)
const TAIL = 1.0;        // csend a dia végén
const LAST_TAIL = 2.5;
const CIM_GAP = 0.6;     // szünet a külön felvett dia-cím (hang/cim/NN.*) és a dia szövege között
const AUDIO_EXT = ['.m4a', '.mp3', '.wav', '.ogg', '.webm', '.aac', '.flac', '.opus', '.mp4', '.mov']; // videóból a hangsávot használjuk

const [, , lessonArg, mode = 'build', slideArg] = process.argv;
if (!lessonArg) { console.error('Használat: node engine/build.js <lecke_mappa> [script|preview]'); process.exit(1); }
const LESSON = path.resolve(lessonArg);
const data = require(path.join(LESSON, 'content.js'));
const SUBSET = slideArg ? slideArg.split(',').map((x) => parseInt(x, 10)) : null;
data.slides.forEach((s, i) => { s.num = i + 1; });          // az eredeti sorszám (hangfájl, timings.json)
const KAMERA = data.slides.find((s) => s.kamera);
data.slides = SUBSET ? SUBSET.map((k) => data.slides[k - 1]) : data.slides.filter((s) => !s.kihagy && !s.kamera);
const NN = (s) => String(s.num).padStart(2, '0');
const WORK = path.join(LESSON, '.build');

if (mode === 'script') { writeScript(); process.exit(0); }
if (mode === 'csuszka') { writeSlider(); process.exit(0); }

// ---------------------------------------------------------------- csúszkás előnézet (böngészőben, renderelés nélkül)
//   node engine/build.js <lecke_mappa> csuszka   -> csuszka.html a lecke mappájában
// Ha minden dia hangja megvan, a valódi időzítést használja és a hangot is lejátssza; különben becsült időzítéssel, hang nélkül.
function writeSlider() {
  const hasAudio = data.slides.every((s) => findAudio(s.num));
  const plan = planTiming(!hasAudio);
  let audioTag = '';
  if (hasAudio) {
    fs.mkdirSync(WORK, { recursive: true });
    const wav = buildAudio(plan, plan[plan.length - 1].end);
    const mp3 = path.join(WORK, 'csuszka_hang.mp3');
    ff(['-i', wav, '-c:a', 'libmp3lame', '-b:a', '128k', mp3]);
    audioTag = `<audio id="hang" preload="auto" src="file:///${mp3.replace(/\\/g, '/')}"></audio>`;
  }
  const font = fs.readFileSync(path.join(__dirname, 'fonts', 'Caveat.ttf')).toString('base64');
  let html = fs.readFileSync(path.join(__dirname, 'render.html'), 'utf8')
    .replace("url('fonts/Caveat.ttf')", `url(data:font/ttf;base64,${font})`);
  const timing = plan.map((p) => ({ start: p.start, end: p.end, reveals: p.reveals, pauses: p.pauses }));
  const slides = data.slides.map((s, i) => ({ nn: NN(s), title: s.title, start: plan[i].start }));
  const ui = fs.readFileSync(path.join(__dirname, 'csuszka_ui.html'), 'utf8')
    .replace('/*ADATOK*/', `const DATA = ${JSON.stringify(data)};\nconst TIMING = ${JSON.stringify(timing)};\nconst SLIDES = ${JSON.stringify(slides)};\nconst HANG = ${hasAudio};`)
    .replace('<!--HANG-->', audioTag);
  html = html.replace('</body>', ui + '\n</body>');
  const out = path.join(LESSON, 'csuszka.html');
  fs.writeFileSync(out, html, 'utf8');
  console.log('Kész:', out, hasAudio ? '(valódi hanggal)' : '(becsült időzítés, hang nélkül)');
}
if (mode === 'kockak') stills().catch((e) => { console.error(e); process.exit(1); });
else main().catch((e) => { console.error(e); process.exit(1); });

// ---------------------------------------------------------------- gyors ellenőrzés: diánként egy állókép
//   node engine/build.js <lecke_mappa> kockak [4,7]  -> .build/kockak/NN.png (a dia végállapota, becsült időzítéssel)
async function stills() {
  const plan = planTiming(true), dir = path.join(WORK, 'kockak');
  fs.mkdirSync(dir, { recursive: true });
  const browser = await require('puppeteer-core').launch({ executablePath: CHROME, headless: true, args: ['--force-device-scale-factor=1', '--hide-scrollbars'] });
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error('Oldalhiba:', e.message));
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('file:///' + path.join(__dirname, 'render.html').replace(/\\/g, '/'));
  await page.evaluate(() => document.fonts.load('50px Kezi', 'aő'));
  await page.evaluate((d, tm, b) => { window.setup(d, tm, b); }, data, plan, data.lesson);
  for (let i = 0; i < plan.length; i++) {
    await page.evaluate((t) => window.renderAt(t), plan[i].end - 0.05);
    await page.screenshot({ path: path.join(dir, NN(data.slides[i]) + '.png') });
  }
  const zoom = await page.evaluate(() => [...document.querySelectorAll('.slide .body')].map((b) => b.style.zoom || '1'));
  await browser.close();
  console.log('Kész:', dir, '· kicsinyítés:', zoom.map((z, i) => NN(data.slides[i]) + ':' + z).filter((z) => !z.endsWith(':1')).join(' ') || 'nincs');
}

// ---------------------------------------------------------------- forgatókönyv
function writeScript() {
  const L = [];
  L.push(`# ${data.lesson} – forgatókönyv`, '', `*${data.course}*`, '');
  L.push('## Felvételi útmutató', '');
  L.push('- **Diánként egy külön hangfájlt** vegyél fel, és nevezd el a dia számáról: `02`, `03`, … (pl. `02.m4a`). A telefon diktafonja is tökéletes. Az 1. dia a kamerás bevezető, ahhoz videó kell (`01.mp4`).');
  L.push('- A **▸** jelnél tarts egy rövid, kb. 1 másodperces szünetet. Ilyenkor kezd íródni a képernyőn a következő sor, vagy mozdul az ábra.');
  L.push('- Nem kell szóról szóra felolvasni. Mondd nyugodtan a saját szavaiddal, csak a ▸ jelek sorrendje maradjon meg.');
  L.push('- Csendes szobában, a telefontól kb. 20–30 cm-re beszélj. Ha elrontod, a fájlt nyugodtan felveheted újra.', '');
  if (data.bevezeto) writeIntroScript(L);
  let total = 0;
  data.slides.forEach((s) => {
    const nn = NN(s);
    L.push(`---`, '', `## ${nn}. dia – ${s.title}`, '', `🎙️ Hangfájl: **${nn}**`, '');
    s.steps.forEach((st, k) => {
      total += st.say.length + (st.pause || 0) * 14;
      const screen = st.show ? (Array.isArray(st.show) ? st.show : [st.show]).map(screenText).join(' | ') : '';
      L.push(`${k === 0 ? '' : '▸ '}${st.say}`);
      if (screen) L.push(`<sub>🖥️ képernyőn: ${screen}</sub>`);
      if (st.pause) L.push(`<sub>⏸ Itt ${st.pause} mp csend következik a visszaszámlálóval. Ezt a gép teszi be, neked nem kell kivárnod, csak a szokásos ▸ szünetet tartsd.</sub>`);
      L.push('');
    });
  });
  L.push('---', '', `*Becsült hossz: kb. ${Math.round(total / 14 / 60 + data.slides.length * 0.05)} perc.*`, '');
  const out = path.join(LESSON, 'forgatokonyv.md');
  fs.writeFileSync(out, L.join('\n'), 'utf8');
  console.log('Kész:', out);
}
// 00 – személyes bevezető (kamerába): felépítés, felvételi tippek, szöveg a melletted megjelenő elemekkel
function writeIntroScript(L) {
  const sec = Math.round(data.bevezeto.reduce((a, st) => a + st.say.length / 14 + 0.8, 0) / 5) * 5;
  L.push('### A videó felépítése', '');
  const KN = KAMERA ? NN(KAMERA) : '00';
  L.push(`1. **${KN}. dia – személyes bevezető** (kb. ${sec} mp, kamerába beszélsz, közben melletted feliratok és emojik jelennek meg)`);
  L.push('2. **DiákZóna intro** (képletzápor, kb. 9 mp)');
  L.push(`3. **A lecke** (${NN(data.slides[0])}–${NN(data.slides[data.slides.length - 1])}. dia)`, '');
  L.push('---', '', `## ${KN}. dia – Személyes bevezető (kamerába)`, '', `🎥 Videófájl: **${KN}** (pl. \`${KN}.mp4\`)  ·  ⏱️ kb. ${sec} másodperc`, '');
  L.push('**Felvételi tippek:**');
  L.push('- **Fekvő** telefonnal vegyél fel (16:9), szemmagasságban, és nézz a kamerába, ne a kijelzőre.');
  L.push('- **Ülj vagy állj a kép bal oldalára** (kb. a bal kétharmadába). A jobb oldalon jelennek meg a feliratok és az emojik, így nem takarnak ki.');
  L.push('- A fény elölről vagy oldalról jöjjön (pl. ablak felől), ne a hátad mögül.');
  L.push('- Mosolyogj, és beszélj lazán, mintha a tanítványaidhoz szólnál az óra elején. Nem kell szó szerint felmondani.');
  L.push('- A **▸** jelnél itt is tarts egy kb. 1 másodperces szünetet: ilyenkor vált a felirat melletted.');
  L.push('- Az elején és a végén tarts 1–2 másodperc csendet, ott lesz a vágás.', '');
  L.push('**Szöveg:**', '');
  data.bevezeto.forEach((st, k) => {
    L.push(`${k === 0 ? '' : '▸ '}${st.say}`);
    const items = (Array.isArray(st.show) ? st.show : st.show ? [st.show] : []).map(introScreenText).filter(Boolean);
    if (items.length) L.push(`<sub>🖥️ melletted: ${items.join(' · ')}</sub>`);
    L.push('');
  });
  L.push(`<sub>✂️ Utána: DiákZóna intro → ${NN(data.slides[0])}. dia</sub>`, '');
}
function introScreenText(e) {
  const strip = (h) => h.replace(/<[^>]+>/g, '');
  if (e.t === 'nev') return 'névkártya alul: 👋 [neved] · matematikatanár';
  if (e.t === 'iras') return `a ceruza felírja: ${e.text}${e.e ? ' ' + e.e : ''}`;
  if (e.t === 'jel') return `nagy ${e.text}`;
  const szin = (o) => (typeof o === 'string' ? o : (o.e.startsWith('<svg') ? 'zokni' : o.e) + (o.f ? ({ black: ' (fekete)', white: ' (fehér)' }[o.f] || '') : '')
    + (o.e.includes('#2c313d') ? ' (fekete)' : o.e.includes('#ffffff') ? ' (fehér)' : ''));
  if (e.t === 'emoji') return szin(e);
  if (e.t === 'emojik') return e.e.map(szin).join(' ');
  if (e.t === 'temak') return `témalista${e.cim ? ' „' + strip(e.cim) + '”' : ''}: ${e.items.map((it, i) => (i + 1) + '. ' + strip(it.html || it)).join(' · ')} (egyenként jelennek meg, ahogy mondod)`;
  if (e.t === 'csillogas') return `csillogás: ${e.text}`;
  return strip(e.html || e.text || '');
}
function screenText(e) {
  const tiszta = (h) => String(h).replace(/<span class="alatt">.*?<span class="ak"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>.*?<\/span><\/span>/g, '($1 alatt a $2)').replace(/<[^>]+>/g, '');
  if (e.t === 'rekesz') return `[${e.n || e.cimkek.length} üres rekesz${e.cimkek ? ': ' + e.cimkek.join(', ') : ''}]`;
  if (e.t === 'do' && (e.ir || e.ered)) return `[rekeszek: ${[e.ir ? e.ir.map((o) => tiszta(o.v) + (o.ok ? ` (${tiszta(o.ok).replace(/\n/g, ' ')})` : '')).join(' · ') : null, e.ered ? tiszta(e.ered) : null].filter(Boolean).join(' ')}]`;
  if (e.t === 'graf') return `[gráf: ${e.leiras || Object.keys(e.pontok).length + ' pont' + ((e.elek || []).length ? ', ' + e.elek.length + ' él' : '')}]`;
  if (e.t === 'abra') return `[ábra: ${e.leiras || ''}]`;
  if (e.t === 'do' && e.leir) return `[ábra: ${e.leir}]`;
  if (e.t === 'do' && (e.el || e.torol || e.mozog || e.pont || e.cimke || e.fok || e.mutat || e.rejt || e.szin && Array.isArray(e.szin[0]) || e.mozgat)) {
    const tg = e.tags || (e.tag ? [e.tag] : []);
    return `[ábra: ${[e.mozog ? 'átrendeződik' : null, e.torol ? e.torol.length + ' él eltűnik' : null, e.el ? e.el.length + ' él berajzolása' : null, e.pont ? 'pontok kiemelése' : null,
      e.cimke ? 'feliratok a pontok mellett: ' + Object.values(e.cimke).join(', ') : null, e.fok ? 'fokszámok megjelennek' : null, e.mutat ? 'új rész megjelenik' : null, e.mozgat ? 'elmozdulás' : null, e.szin ? 'kiszíneződik' : null,
      ...tg.map((o) => '„' + tiszta(o.text) + '”')].filter(Boolean).join(', ')}]`;
  }
  if (e.t === 'svg') return `[ábra: ${e.leiras || ''}]`;
  if (e.t === 'domino') return `[dominósor: ${e.labels.join(' ')}]`;
  if (e.t === 'do' && (e.szin || e.dol != null)) return `[dominók: ${[e.szin ? 'kiszíneződnek' : null, e.dol != null ? 'sorban eldőlnek' : null].filter(Boolean).join(', ')}]`;
  if (e.t === 'fa') return `[döntési fa: ${e.elemek.join(', ')}]`;
  if (e.t === 'do' && e.szint && !e.szakasz) return `[a fa ${e.szint}. szintjének megrajzolása]`;
  if (e.t === 'venn') return `[Venn-diagram: ${[e.u ? 'alaphalmaz' : null, ...(e.sets || []).filter((s) => !s.later).map((s) => s.label || s.name)].filter(Boolean).join(', ')} megrajzolása]`;
  if (e.t === 'do' && (e.put || e.outline || e.ring || e.shade || e.tags || (e.tag && e.tag.x != null) || (e.tag && e.tag.item != null))) {
    const tags = e.tags || (e.tag ? [e.tag] : []);
    return `[ábra: ${[e.outline ? e.outline.join(', ') + ' megrajzolása' : null, e.put ? e.put.length + ' elem a helyére' : null,
      e.shade ? e.shade + ' besatírozása' : null,
      e.ring ? 'bekarikázás' : null, e.hl ? 'kiemelés' : null, ...tags.map((t) => '„' + (t.text || t) + '”')].filter(Boolean).join(', ')}]`;
  }
  if (e.t === 'do') return `[ábra: ${e.drop ? 'dobás ' + e.drop.length + '×' : ''}${e.draw ? 'húzás: ' + e.draw.map(([c, n]) => n + ' ' + c).join(', ') : ''}${e.hl ? ' kiemelés' : ''}${e.tag ? ' „' + (e.tag.text || e.tag) + '”' : ''}]`;
  const st = (h) => h.replace(/<span class="alatt">.*?<span class="ak"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>.*?<\/span><\/span>/g, '($1 alatt a $2)').replace(/<span class="kom">(.*?)<\/span>/g, (m, x) => [...x].map((y) => y + '\u0305').join('')).replace(/<span class="kom2">(.*?)<\/span>/g, '($1)′').replace(/<span class="tort"><span>(.*?)<\/span><span class="tv">—<\/span><span>(.*?)<\/span><\/span>/g, '($1)/($2)').replace(/<br>/g, ' / ').replace(/<[^>]+>/g, '');
  if (e.t === 'feladat') return `${e.n ? e.n + '. feladat' : 'Feladat'} ${'★'.repeat(e.szint || 1)}${e.forras ? ` (${e.forras}${e.pont ? ', ' + e.pont + ' pont' : ''})` : ''}: ${st(e.html)}`;
  if (e.t === 'szunet') return `[⏸ Állítsd meg a videót! – ${e.sec || 5} mp-es visszaszámláló]`;
  if (e.t === 'valasz') return `✓ ${st(e.html)}`;
  if (e.t === 'szamegyenes') return `[számegyenes ${e.from}-tól ${e.to}-ig]`;
  if (e.t === 'esetek') return `[két oszlop: ${e.cols.map((c) => st(c.cim)).join(' | ')}]`;
  if (e.t === 'do' && e.szakasz) return `[számegyenes: ${e.szakasz.map((s) => `${s.a ?? '−∞'}…${s.b ?? '+∞'}`).join(', ')} berajzolása${(e.tags || []).map((x) => ' „' + st(x.text) + '”').join('')}]`;
  if (e.t === 'do' && e.col != null) return `[${e.col + 1}. oszlop: ${e.html ? '„' + st(e.html) + '”' : ''}${e.jel ? (e.jel === 'ok' ? ' ✓' : ' ⚡ ellentmondás') : ''}]`;
  if (e.t === 'skatulya') return `[ábra: ${e.boxes.length} skatulya, ${e.items.length} tárgy]`;
  if (e.t === 'huzas') return `[ábra: doboz, benne ${Object.entries(e.balls).map(([c, n]) => n + ' ' + (e.nevek && e.nevek[c] || c)).join(', ')}]`;
  const strip = (h) => h.replace(/<span class="alatt">.*?<span class="ak"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>.*?<\/span><\/span>/g, '($1 alatt a $2)').replace(/<span class="kom">(.*?)<\/span>/g, (m, x) => [...x].map((y) => y + '\u0305').join('')).replace(/<span class="kom2">(.*?)<\/span>/g, '($1)′').replace(/<span class="tort"><span>(.*?)<\/span><span class="tv">—<\/span><span>(.*?)<\/span><\/span>/g, '($1)/($2)').replace(/<span class="szak">(.*?)<\/span>/g, (m, d) => [...d].map((c) => c + '̇').join('')).replace(/<br>/g, ' / ').replace(/<[^>]+>/g, '');
  if (e.t === 'lev') {
    const FEL = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '−': '⁻', '+': '⁺', n: 'ⁿ', x: 'ˣ', ' ': '' };
    const h = (x) => strip(String(x || '').replace(/<sup>([^<]*)<\/sup>/g, (m, k) => ([...k].every((c) => c in FEL) ? [...k].map((c) => FEL[c]).join('') : `^(${k})`)));
    return e.indok ? h(e.indok) : `${h(e.b)} ${e.jel || '='} ${h(e.j)}${e.muv ? '   | ' + h(e.muv) : ''}`.trim();
  }
  if (e.t === 'chips') return e.items.map((i) => strip(i.html)).join(' · ');
  if (e.t === 'trow' || e.t === 'thead') return e.cells.join(' · ');
  if (e.t === 'callout') return `${strip(e.title)}: ${strip(e.html)}`;
  return strip(e.html) + (e.badge ? ` [${e.badge}]` : '');
}

// ---------------------------------------------------------------- hang elemzése
function ff(args) { execFileSync(FFMPEG, ['-v', 'error', '-y', ...args], { stdio: 'inherit' }); }
function duration(file) {
  return parseFloat(execFileSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString());
}
// sub = 'cim': a dia címe külön felvételen (hang/cim/NN.*), ezt a motor a dia hangja elé vágja
function findAudio(num, sub = '') {
  const names = [String(num).padStart(2, '0'), String(num)];
  for (const dir of [path.join(LESSON, 'hang', sub), path.join(LESSON, sub)]) for (const n of names) for (const ext of AUDIO_EXT) {
    const f = path.join(dir, n + ext);
    if (fs.existsSync(f)) return f;
  }
  return null;
}

// a vagas.json részei nélküli hang (.build/vagott/NN.wav), a vágásnál 15 ms-os átúsztatással
function vagott(num, file) {
  const vf = path.join(LESSON, 'vagas.json');
  const v = fs.existsSync(vf) ? JSON.parse(fs.readFileSync(vf, 'utf8'))[num] : null;
  if (!v || !v.length) return file;
  const out = path.join(WORK, 'vagott', String(num).padStart(2, '0') + '.wav');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const F = 0.015, r = [[0, v[0][0]], ...v.map(([, b], i) => [b, i + 1 < v.length ? v[i + 1][0] : duration(file)])];
  const fc = r.map(([a, b], i) => `[0:a]atrim=start=${a}:end=${b},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=mono` +
    `${i ? `,afade=t=in:d=${F}` : ''}${i < r.length - 1 ? `,afade=t=out:st=${(b - a - F).toFixed(3)}:d=${F}` : ''}[v${i}]`).join(';');
  ff(['-i', file, '-filter_complex', `${fc};${r.map((_, i) => `[v${i}]`).join('')}concat=n=${r.length}:v=0:a=1[o]`, '-map', '[o]', out]);
  return out;
}

function planTiming(preview) {
  const overrides = fs.existsSync(path.join(LESSON, 'timings.json'))
    ? JSON.parse(fs.readFileSync(path.join(LESSON, 'timings.json'), 'utf8')) : {};
  const plan = []; const missing = [];
  let t = 0;
  data.slides.forEach((s, i) => {
    let file = preview ? null : findAudio(s.num);
    let speech, rel, trimStart = 0;
    if (file) {
      file = vagott(s.num, file);
      const dur = duration(file);
      const sil = silences(file, -38, 0.3);
      // csend levágása az elejéről és a végéről
      if (sil.length && sil[0].start < 0.05) trimStart = Math.max(0, sil[0].end - 0.15);
      let trimEnd = dur;
      const last = sil[sil.length - 1];
      if (last && (last.end === Infinity || last.end >= dur - 0.05)) trimEnd = Math.min(dur, last.start + 0.25);
      speech = trimEnd - trimStart;
      const inner = sil.filter((x) => x.start > trimStart + 0.3 && x.end < trimEnd - 0.2)
        .map((x) => ({ start: x.start - trimStart, end: x.end - trimStart, dur: x.dur }));
      rel = alignSteps(s.steps, speech, inner);
    } else {
      if (!preview) missing.push(NN(s));
      // becslés: kb. 14 karakter/mp + 0,8 mp szünet lépésenként
      rel = []; let a = 0;
      s.steps.forEach((st) => { rel.push(a); a += st.say.length / 14 + 0.8; });
      speech = a;
    }
    if (overrides[s.num]) rel = overrides[s.num];
    // külön felvett cím: elé fűzzük (cím + CIM_GAP csend + a dia hangja), a lépések ennyivel később jönnek
    const cim = file && findAudio(s.num, 'cim');
    if (cim) {
      const cs = silences(cim, -38, 0.2), cd = duration(cim);
      const a = cs.length && cs[0].start < 0.05 ? Math.max(0, cs[0].end - 0.1) : 0;
      const l = cs[cs.length - 1];
      const b = l && (l.end === Infinity || l.end >= cd - 0.05) ? Math.min(cd, l.start + 0.2) : cd;
      fs.mkdirSync(path.join(WORK, 'cimes'), { recursive: true });
      const comb = path.join(WORK, 'cimes', NN(s) + '.wav');
      ff(['-i', cim, '-i', file, '-filter_complex',
        `[0:a]atrim=start=${a.toFixed(3)}:end=${b.toFixed(3)},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=mono,afade=t=out:st=${Math.max(0, b - a - 0.08).toFixed(3)}:d=0.08[c];` +
        `anullsrc=r=48000:cl=mono,atrim=duration=${CIM_GAP}[g];` +
        `[1:a]atrim=start=${trimStart.toFixed(3)}:duration=${speech.toFixed(3)},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=mono[m];` +
        '[c][g][m]concat=n=3:v=0:a=1[o]', '-map', '[o]', comb]);
      const off = b - a + CIM_GAP;
      rel = rel.map((r) => r + off);
      file = comb; trimStart = 0; speech += off;
    }
    // pause: N -> a lépés után N mp csend kerül a hangba (alatta fut a ⏸ visszaszámláló); a későbbi lépések eltolódnak
    const cuts = [];      // { at: a beszédben hol (mp), dur, step }
    s.steps.forEach((st, k) => {
      if (!st.pause) return;
      const at = k + 1 < s.steps.length ? Math.max(rel[k] + 0.3, rel[k + 1] - (file ? 0.2 : 0.4)) : speech;
      cuts.push({ at, dur: st.pause, step: k });
    });
    const shiftAt = (x) => cuts.filter((c) => c.at <= x + 1e-6).reduce((a, c) => a + c.dur, 0);
    const relS = rel.map((r) => r + shiftAt(r));
    const total = speech + cuts.reduce((a, c) => a + c.dur, 0);
    const tail = i === data.slides.length - 1 ? LAST_TAIL : TAIL;
    const start = t, end = t + LEAD + total + tail;
    const pauses = cuts.map((c) => { const t0 = start + LEAD + c.at + shiftAt(c.at - 1e-3); return { step: c.step, t0, t1: t0 + c.dur }; });
    plan.push({ num: s.num, file, trimStart, speech, cuts, total, start, end, pauses,
      reveals: relS.map((r) => start + LEAD + r - (r === 0 ? 0.25 : 0)) });
    t = end;
  });
  if (missing.length) throw new Error(`Hiányzó hangfájlok a hang/ mappában: ${missing.join(', ')}`);
  return plan;
}

// ---------------------------------------------------------------- képkockák
async function captureFrames(plan) {
  let puppeteer;
  try { puppeteer = require('puppeteer-core'); } catch {
    throw new Error('Hiányzik a puppeteer-core. Futtasd: npm install (az oktato_videok mappában)');
  }
  const total = plan[plan.length - 1].end;
  const nFrames = Math.ceil(total * FPS);
  const dir = path.join(WORK, 'frames');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });

  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--force-device-scale-factor=1', '--hide-scrollbars'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.goto('file:///' + path.join(__dirname, 'render.html').replace(/\\/g, '/'));
  await page.evaluate(() => document.fonts.ready);
  const info = await page.evaluate((d, tm, b) => window.setup(d, tm, b), data, plan.map((p) => ({ start: p.start, end: p.end, reveals: p.reveals, pauses: p.pauses })), data.lesson);
  await page.evaluate(() => document.fonts.ready);
  // csak ott rögzítünk, ahol mozgás van; közben az utolsó kép kitart
  const need = new Set([0]);
  info.ranges.forEach(([a, b]) => { for (let f = Math.max(0, Math.floor(a * FPS)); f <= Math.min(nFrames - 1, Math.ceil(b * FPS)); f++) need.add(f); });
  const frames = [...need].sort((a, b) => a - b);
  const list = [];
  for (let i = 0; i < frames.length; i++) {
    const f = frames[i];
    await page.evaluate((t) => window.renderAt(t), f / FPS);
    const file = path.join(dir, `${String(i).padStart(5, '0')}.jpg`);
    await page.screenshot({ path: file, type: 'jpeg', quality: 93 });
    const nextF = i + 1 < frames.length ? frames[i + 1] : nFrames;
    list.push({ file, dur: (nextF - f) / FPS });
    if (i % 100 === 0) process.stdout.write(`\r  képkockák: ${i}/${frames.length}`);
  }
  console.log(`\r  képkockák: ${frames.length}/${frames.length} (videó: ${nFrames} kocka)`);
  await browser.close();
  const concat = list.map((x) => `file '${x.file.replace(/\\/g, '/')}'\nduration ${x.dur.toFixed(5)}`).join('\n')
    + `\nfile '${list[list.length - 1].file.replace(/\\/g, '/')}'\n`;
  const lf = path.join(WORK, 'frames.txt');
  fs.writeFileSync(lf, concat, 'utf8');
  return { listFile: lf, total };
}

// ---------------------------------------------------------------- hangsáv
function buildAudio(plan, total) {
  const out = path.join(WORK, 'hang.wav');
  const inputs = [], parts = [];
  plan.forEach((p, i) => {
    const slideDur = (p.end - p.start).toFixed(3);
    if (p.file && p.cuts.length) {
      // a beszéd darabjai közé csendet teszünk (⏸ szünetek)
      inputs.push('-i', p.file);
      const k = inputs.length / 2 - 1;
      const bounds = [0, ...p.cuts.map((c) => c.at), p.speech];
      const n = bounds.length - 1, seq = [];
      parts.push(`[${k}:a]aformat=sample_rates=48000:channel_layouts=mono,asplit=${n}${Array.from({ length: n }, (_, j) => `[i${i}_${j}]`).join('')}`);
      for (let j = 0; j < n; j++) {
        const a = p.trimStart + bounds[j], d = bounds[j + 1] - bounds[j];
        parts.push(`[i${i}_${j}]atrim=start=${a.toFixed(3)}:duration=${d.toFixed(3)},asetpts=PTS-STARTPTS[p${i}_${j}]`);
        seq.push(`[p${i}_${j}]`);
        if (j < n - 1) {
          parts.push(`anullsrc=r=48000:cl=mono,atrim=duration=${p.cuts[j].dur.toFixed(3)}[z${i}_${j}]`);
          seq.push(`[z${i}_${j}]`);
        }
      }
      parts.push(`${seq.join('')}concat=n=${seq.length}:v=0:a=1,afade=t=in:d=0.05,afade=t=out:st=${Math.max(0, p.total - 0.15).toFixed(3)}:d=0.15,` +
        `adelay=${Math.round(LEAD * 1000)}:all=1,apad=whole_dur=${slideDur}[s${i}]`);
    } else if (p.file) {
      inputs.push('-i', p.file);
      const k = inputs.length / 2 - 1;
      parts.push(`[${k}:a]atrim=start=${p.trimStart.toFixed(3)}:duration=${p.speech.toFixed(3)},asetpts=PTS-STARTPTS,` +
        `aformat=sample_rates=48000:channel_layouts=mono,afade=t=in:d=0.05,afade=t=out:st=${Math.max(0, p.speech - 0.15).toFixed(3)}:d=0.15,` +
        `adelay=${Math.round(LEAD * 1000)}:all=1,apad=whole_dur=${slideDur}[s${i}]`);
    } else {
      parts.push(`anullsrc=r=48000:cl=mono,atrim=duration=${slideDur}[s${i}]`);
    }
  });
  const chain = plan.map((_, i) => `[s${i}]`).join('') + `concat=n=${plan.length}:v=0:a=1,` +
    'highpass=f=80,afftdn=nf=-28,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=200,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000[a]';
  ff([...inputs, '-filter_complex', parts.join(';') + ';' + chain, '-map', '[a]', '-t', total.toFixed(3), '-ac', '2', out]);
  return out;
}

// ---------------------------------------------------------------- fő folyamat
async function main() {
  const preview = mode === 'preview';
  fs.mkdirSync(WORK, { recursive: true });
  console.log('1/4 Időzítés…');
  const plan = planTiming(preview);
  const report = plan.map((p) => `${String(p.num).padStart(2, '0')}  ${p.start.toFixed(1).padStart(6)}s  hossz ${(p.end - p.start).toFixed(1)}s  beúszások: ${p.reveals.map((r) => (r - p.start).toFixed(1)).join(', ')}`).join('\n');
  fs.writeFileSync(path.join(WORK, 'idozites.txt'), report, 'utf8');
  console.log(report);
  console.log('2/4 Képkockák rögzítése…');
  const { listFile, total } = await captureFrames(plan);
  console.log('3/4 Hangsáv…');
  const audio = buildAudio(plan, total);
  console.log('4/4 Kódolás…');
  const out = path.join(LESSON, SUBSET ? 'proba.mp4' : preview ? 'elonezet.mp4' : `${data.id}.mp4`);
  ff(['-f', 'concat', '-safe', '0', '-i', listFile, '-i', audio,
    '-vf', `fps=${FPS},format=yuv420p`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
    '-c:a', 'aac', '-b:a', '160k', '-t', total.toFixed(3), '-movflags', '+faststart', out]);
  console.log('Kész:', out, `(${(total / 60).toFixed(1)} perc)`);
}
