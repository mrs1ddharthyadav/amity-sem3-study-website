# Narration

The voice in the lesson videos is recorded with [Kokoro 82M](https://github.com/hexgrad/kokoro) (Apache 2.0 licence), voice `af_heart`. Nothing is sent to an online service, and the website itself only plays the finished files.

Each caption is one file, `audio/<key>.mp3`. The key is a hash of the caption text, so a changed caption simply needs a new recording.

| File | What it does |
|---|---|
| `captions.py` | Collects every caption from the built website |
| `speech.py` | Rewrites a caption the way a person would say it (`Σx² = 36` becomes "sum of x squared equals 36") |
| `make_voice.py` | Records the captions that have no recording yet |

## Record new captions

You need Python 3.12, ffmpeg and about 1 GB of disk space. Run this from the repository root:

```bash
pip install playwright onnxruntime numpy "misaki[en]"
pip uninstall -y spacy-curated-transformers curated-transformers
pip install https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl
playwright install chromium
curl -LO https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2
tar xjf kokoro-multi-lang-v1_0.tar.bz2 -C /tmp

bash tools/build.sh
python3 tools/voice/captions.py /tmp/captions.json
python3 tools/voice/make_voice.py /tmp/captions.json /tmp/kokoro-multi-lang-v1_0
bash tools/build.sh
```

To say a caption differently, change `speech.py`, delete its recording and run the steps again. To try another voice, delete the `audio/` folder and set `VOICE`, for example `VOICE=bf_emma`.
