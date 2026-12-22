"""Collects every caption the lesson videos can show:  python3 tools/voice/captions.py captions.json
Build the site first. Needs Playwright; set CHROME to use a browser of your own."""
import json, os, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
READ = "[...document.querySelectorAll('.vid')].flatMap(e=>e.captions()).filter(Boolean)"
caps = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    pg = b.new_page(viewport={'width': 1366, 'height': 900})
    pg.goto('file://' + ROOT + '/index.html')
    for l in pg.evaluate('Object.keys(LESSONS)'):
        pg.evaluate(f'location.hash=__app.H({json.dumps(l)})')
        pg.wait_for_timeout(60)
        found = pg.evaluate(READ)
        # JOIN tables rewrite their captions for each join type and each value the student can pick
        found += pg.evaluate("""() => { const out = [], read = () => %s;
          for (const b of document.querySelectorAll('.vid .types button')) { b.click(); out.push(...read());
            const n = document.querySelectorAll('.vid .tabs2 select').length;
            for (let k = 0; k < n; k++) { const get = () => document.querySelectorAll('.vid .tabs2 select')[k], was = get().value;
              for (const v of [...get().options].map(o => o.value).concat(was)) { const s = get(); s.value = v; s.onchange(); out.push(...read()); } } }
          return out; }""" % READ)
        for t in found:
            caps.setdefault(t, l)
json.dump(caps, open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(caps), 'captions')
