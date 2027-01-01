// Közös hangelemzés: szünetek keresése és a ▸ lépéshatárok illesztése a beszédhez (build.js, bevezeto.js).
const path = require('path');
const { spawnSync } = require('child_process');

const FFDIR = process.env.FFMPEG_DIR ||
  path.join(process.env.LOCALAPPDATA, 'Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin');
const FFMPEG = path.join(FFDIR, 'ffmpeg.exe');
const FFPROBE = path.join(FFDIR, 'ffprobe.exe');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

function silences(file, noise, minDur) {
  const r = spawnSync(FFMPEG, ['-hide_banner', '-i', file, '-vn', '-af', `highpass=f=90,silencedetect=noise=${noise}dB:d=${minDur}`, '-f', 'null', '-'], { encoding: 'utf8' });
  const out = []; let cur = null;
  for (const line of r.stderr.split('\n')) {
    let m = line.match(/silence_start: ([\d.]+)/); if (m) cur = { start: +m[1] };
    m = line.match(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/);
    if (m && cur) { cur.end = +m[1]; cur.dur = +m[2]; out.push(cur); cur = null; }
  }
  if (cur) { cur.end = Infinity; cur.dur = Infinity; out.push(cur); }
  return out;
}
// Lépéshatárok: a beszéd szüneteit illesztjük a szöveg hossza alapján várt helyekhez (DP).
function alignSteps(steps, speechLen, sils) {
  const k = steps.length - 1;
  if (k === 0) return [0];
  const lens = steps.map((s) => s.say.length);
  const tot = lens.reduce((a, b) => a + b, 0);
  const expected = []; let acc = 0;
  for (let i = 0; i < k; i++) { acc += lens[i]; expected.push((acc / tot) * speechLen); }
  // jelöltek: valódi szünetek + "virtuális" pontok a várt helyeken (ha kevés a szünet)
  const cands = sils.map((s) => ({ t: s.end - 0.12, dur: Math.min(s.dur, 1.6), real: true }))
    .concat(expected.map((t) => ({ t, dur: 0, real: false })))
    .sort((a, b) => a.t - b.t);
  const score = (c, i) => (c.real ? c.dur * 2.2 : -0.6) - 0.45 * Math.abs(c.t - expected[i]);
  // dp[i][j]: legjobb pontszám, ha az i. határ a j. jelölt
  const n = cands.length, NEG = -1e9;
  const dp = Array.from({ length: k }, () => new Array(n).fill(NEG));
  const from = Array.from({ length: k }, () => new Array(n).fill(-1));
  for (let j = 0; j < n; j++) if (cands[j].t > 0.8) dp[0][j] = score(cands[j], 0);
  for (let i = 1; i < k; i++) {
    let best = NEG, bj = -1, p = 0;
    for (let j = 0; j < n; j++) {
      while (p < j && cands[p].t < cands[j].t - 0.5) { if (dp[i - 1][p] > best) { best = dp[i - 1][p]; bj = p; } p++; }
      if (bj >= 0) { dp[i][j] = best + score(cands[j], i); from[i][j] = bj; }
    }
  }
  let bj = 0; for (let j = 0; j < n; j++) if (dp[k - 1][j] > dp[k - 1][bj]) bj = j;
  if (dp[k - 1][bj] <= NEG / 2) return [0, ...expected];
  const res = new Array(k);
  for (let i = k - 1; i >= 0; i--) { res[i] = cands[bj].t; bj = from[i][bj]; }
  return [0, ...res];
}

// Az eredeti felvétel t időpontja a kivágások ([[tól, ig], …]) után.
const vagottIdo = (t, v = []) => t - v.reduce((o, [a, b]) => o + Math.max(0, Math.min(t, b) - a), 0);

module.exports = { FFMPEG, FFPROBE, CHROME, silences, alignSteps, vagottIdo };
