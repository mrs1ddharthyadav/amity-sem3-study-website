"""Records the narration for every lesson video.

  python3 tools/voice/make_voice.py captions.json MODEL_DIR   (see README.md here)

captions.json comes from captions.py. Each caption becomes audio/<key>.mp3, where the key is a hash of the
caption text (same hash as voiceKey in src/js/video.js). Only captions without a recording are recorded, recordings
no lesson uses are deleted, and src/js/voice.js (key -> length in seconds) is rewritten. Rebuild the site afterwards."""
import json, os, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from speech import say, phonetic

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
VOICE, SPEED, RATE = os.environ.get('VOICE', 'af_heart'), float(os.environ.get('SPEED', '0.95')), 24000
_m = None


def key(t):
    """cyrb53 over UTF-16 code units, in base 36: matches voiceKey() in video.js"""
    M = 0xFFFFFFFF
    a, b = 0xDEADBEEF, 0x41C6CE57
    u = t.encode('utf-16-le')
    for i in range(0, len(u), 2):
        c = u[i] | u[i + 1] << 8
        a = ((a ^ c) * 2654435761) & M
        b = ((b ^ c) * 1597334677) & M
    a, b = (((a ^ a >> 16) * 2246822507) & M) ^ (((b ^ b >> 13) * 3266489909) & M), b
    b = (((b ^ b >> 16) * 2246822507) & M) ^ (((a ^ a >> 13) * 3266489909) & M)
    n, s = 4294967296 * (2097151 & b) + a, ''
    while n:
        n, r = divmod(n, 36)
        s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
    return s or '0'


def load(model):
    global _m
    if _m:
        return _m
    import numpy as np, onnxruntime as ort
    from misaki import en, espeak
    o = ort.SessionOptions()
    o.intra_op_num_threads = 1
    ses = ort.InferenceSession(model + '/model.onnx', o, providers=['CPUExecutionProvider'])
    meta = ses.get_modelmeta().custom_metadata_map
    ids = dict(x.split('->') for x in meta['speaker2id'].split(','))
    style = np.fromfile(model + '/voices.bin', dtype=np.float32).reshape(len(ids), -1, 256)[int(ids[VOICE])]
    tok = {}
    for line in open(model + '/tokens.txt', encoding='utf-8'):
        c, n = line.rstrip('\n').rsplit(' ', 1)
        tok[c or ' '] = int(n)
    british = VOICE[0] == 'b'
    _m = (ses, style, tok, en.G2P(trf=False, british=british, fallback=espeak.EspeakFallback(british=british)))
    return _m


def speak(text, model):
    """text -> samples; long captions are spoken in pieces, split between sentences"""
    import numpy as np
    ses, style, tok, g2p = load(model)
    parts, cur = [], ''
    for s in re.split(r'(?<=[.!?;:]) ', text):
        if cur and len(cur) + len(s) > 330:
            parts.append(cur)
            cur = s
        else:
            cur = (cur + ' ' + s).strip()
    parts.append(cur)
    out = []
    for p in parts:
        ph = g2p(phonetic(p))[0]
        t = [tok[c] for c in ph if c in tok][:508]
        x = ses.run(None, {'tokens': np.array([[0] + t + [0]], dtype=np.int64), 'style': style[min(len(t), len(style) - 1)][None], 'speed': np.array([SPEED], dtype=np.float32)})[0].ravel()
        loud = np.flatnonzero(np.abs(x) > 0.008)
        x = x[max(0, loud[0] - 1200):loud[-1] + 2400]
        out += [x, np.zeros(int(RATE * .18), dtype=np.float32)]
    return np.concatenate(out[:-1])


def record(job):
    text, lesson, path, model = job
    import numpy as np
    x = speak(say(text, lesson), model)
    x = x * min(3.0, 0.89 / max(1e-3, float(np.abs(x).max())))
    pcm = (x * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame',
                    '-b:a', '40k', '-map_metadata', '-1', '-f', 'mp3', path + '.part'], input=pcm, check=True)
    os.replace(path + '.part', path)
    return len(x) / RATE


def seconds(path):
    """length of a 40 kbit/s mp3 from its size"""
    return os.path.getsize(path) * 8 / 40000


def main():
    caps, model = json.load(open(sys.argv[1], encoding='utf-8')), sys.argv[2]
    out = os.path.join(ROOT, 'audio')
    os.makedirs(out, exist_ok=True)
    want = {}
    for text, lesson in caps.items():
        k = key(text)
        assert k not in want or want[k][0] == text, 'two captions share a key'
        want[k] = (text, lesson)
    jobs = [(t, l, f'{out}/{k}.mp3', model) for k, (t, l) in want.items() if not os.path.exists(f'{out}/{k}.mp3')]
    jobs.sort(key=lambda j: -len(j[0]))
    print(len(want), 'captions,', len(jobs), 'to record', flush=True)
    with ProcessPoolExecutor(int(os.environ.get('JOBS', os.cpu_count()))) as ex:
        for n, _ in enumerate(ex.map(record, jobs), 1):
            if n % 100 == 0:
                print(n, 'done', flush=True)
    for f in os.listdir(out):
        if f.endswith('.mp3') and f[:-4] not in want:
            os.remove(f'{out}/{f}')
    ls = {k: round(seconds(f'{out}/{k}.mp3'), 1) for k in sorted(want)}
    with open(ROOT + '/src/js/voice.js', 'w') as f:
        f.write('/* Generated by tools/voice/make_voice.py: recorded captions in audio/ and their length in seconds. */\n')
        f.write('window.VOICE=' + json.dumps(ls, separators=(',', ':')) + ';\n')
    print('total', round(sum(ls.values()) / 3600, 2), 'hours')


if __name__ == '__main__':
    main()
