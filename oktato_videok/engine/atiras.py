# A felvételek átírása szó szintű időbélyegekkel, helyben futó Whisperrel (a hang nem megy ki az internetre).
#   <whisper-python> engine/atiras.py <lecke_mappa> [02,03,...]   -> .build/atiras/NN.json
# A Whisper környezete: %LOCALAPPDATA%\video_vago_whisper\w312\Scripts\python.exe (Python 3.12 + faster-whisper)
import glob, json, os, subprocess, sys, time
import numpy as np
sys.stdout.reconfigure(encoding='utf-8')
os.environ.setdefault('HF_HOME', os.path.join(os.environ['LOCALAPPDATA'], 'video_vago_whisper', 'modellek'))
os.environ.setdefault('HF_HUB_DISABLE_SYMLINKS_WARNING', '1')
from faster_whisper import WhisperModel

FFDIR = os.environ.get('FFMPEG_DIR') or os.path.join(os.environ['LOCALAPPDATA'], 'Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin')


def hang(f):
    r = subprocess.run([os.path.join(FFDIR, 'ffmpeg.exe'), '-v', 'error', '-i', f, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32)


EXT = ('.m4a', '.mp3', '.wav', '.ogg', '.webm', '.aac', '.flac', '.opus', '.mp4', '.mov')
lecke = os.path.abspath(sys.argv[1])
csak = sys.argv[2].split(',') if len(sys.argv) > 2 else None
fajlok = {}
for d in (lecke, os.path.join(lecke, 'hang')):
    for f in glob.glob(os.path.join(glob.escape(d), '[0-9][0-9].*')):
        nn, ext = os.path.splitext(os.path.basename(f))
        if ext.lower() in EXT and nn != '01':
            fajlok[nn] = f
ki = os.path.join(lecke, '.build', 'atiras')
os.makedirs(ki, exist_ok=True)
t0 = time.time()
m = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('SZALAK', '4')))
print(f'modell betöltve: {time.time() - t0:.0f} mp', flush=True)
for nn, f in sorted(fajlok.items()):
    if csak and nn not in csak:
        continue
    cel = os.path.join(ki, nn + '.json')
    if not csak and os.path.exists(cel) and os.path.getmtime(cel) > os.path.getmtime(f):
        continue
    t = time.time()
    segs, info = m.transcribe(hang(f), language='hu', beam_size=5, word_timestamps=True, condition_on_previous_text=False)
    szavak = [{'s': round(w.start, 2), 'e': round(w.end, 2), 'w': w.word.strip()} for s in segs for w in (s.words or [])]
    with open(cel, 'w', encoding='utf-8') as g:
        json.dump(szavak, g, ensure_ascii=False)
    print(f'{nn}: {info.duration:.0f} mp hang, {time.time() - t:.0f} mp alatt: ' + ' '.join(w['w'] for w in szavak), flush=True)
