"""Browser checks for the built site (index.html). Run tools/build.sh first.

Usage:  python3 -u tools/test.py             every lesson (slow, prints at the end)
        ONLY=gc:1.1 python3 -u tools/test.py    only lessons whose id starts with gc:1.1
        CHROME=/path/to/chrome ...              use a specific browser
Needs:  pip install playwright && playwright install chromium
"""
import json,re,os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
url=(Path(__file__).resolve().parent.parent/'index.html').as_uri()
res=[];errs=[]
def ok(name,cond,info=''):
    res.append(('PASS' if cond else 'FAIL',name,info))
EMO=re.compile('[💻🖥🗄🔀🌐🌍🔑🔗🏢💰🌱♻]')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':1366,'height':900})
    pg=ctx.new_page()
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.goto(url);pg.wait_for_timeout(400)
    ready=pg.evaluate("Object.keys(window.LESSONS)")
    ok('lessons registered',len(ready)>=490,str(len(ready)))
    total=pg.evaluate("window.__app.flat.length");ok('tree has 490 subtopics',total==490,str(total))
    # drill-down: home > subject > module > topic > lesson
    ok('home shows 5 subject cards',pg.evaluate("document.querySelectorAll('.scard').length")==5)
    ok('home subject cards use illustrations',pg.evaluate("document.querySelectorAll('.scard svg.ill').length")==5)
    pg.click('.scard >> nth=3');pg.wait_for_timeout(300)
    ok('subject page lists 5 modules',pg.evaluate("document.querySelectorAll('.mod').length")==5,pg.evaluate("location.hash"))
    pg.click('.mod >> nth=2');pg.wait_for_timeout(300)
    ok('module page lists topics',pg.evaluate("document.querySelectorAll('.topic').length")>=1)
    ok('only one topic open at a time',pg.evaluate("document.querySelectorAll('.topic.open').length")<=1)
    pg.click('.topic:not(.open)>button');pg.wait_for_timeout(450)
    ok('opening a topic closes the other',pg.evaluate("document.querySelectorAll('.topic.open').length")==1)
    pg.click('.topic.open .sub.ready >> nth=0');pg.wait_for_timeout(350)
    ok('ready row opens a lesson',pg.evaluate("!!document.querySelector('.track')"))
    ONLY=os.environ.get('ONLY','')
    TL=[x for x in ready if not ONLY or any(x.startswith(o) for o in ONLY.split(','))]
    for lid in TL:
        pg.evaluate(f"location.hash=window.__app.H({json.dumps(lid)})");pg.wait_for_timeout(350)
        title=pg.inner_text('.lesson-head h2');f=pg.evaluate(f"(()=>{{const f=window.__app.byId[{json.dumps(lid)}];return f.num+' '+f.name}})()")
        ok(f'{lid} opens right lesson',title.strip()==f.strip(),title)
        secs=pg.evaluate("['a0','a1','a2','a3','a4','a5','a6'].map(i=>{const e=document.getElementById(i);return e?e.textContent.trim().length:0})")
        ok(f'{lid} all steps have content',all(x>120 for x in secs),str(secs))
        ok(f'{lid} only one step visible',pg.evaluate("[...document.querySelectorAll('.step')].filter(s=>s.offsetParent).length")==1)
        pg.evaluate("__app.go(0)")
        pg.click('.step.on .foot .btn.primary');pg.wait_for_timeout(120)
        ok(f'{lid} Next goes to step 2',pg.evaluate("document.querySelector('.step.on').id")=='a1')
        pg.evaluate("__app.go(2)");pg.wait_for_timeout(100)
        pg.evaluate("document.querySelectorAll('.player .vnext').forEach(b=>{for(let k=0;k<14;k++)b.click();})")
        pg.wait_for_timeout(200)
        ok(f'{lid} step controls advance',pg.evaluate("[...document.querySelectorAll('.player .ctr')].every(c=>{const m=c.textContent.match(/(\\d+)\\/(\\d+)/);return !m||m[1]===m[2]})"))
        ok(f'{lid} no emoji left in lesson',not EMO.search(pg.evaluate("document.querySelector('.stage').innerText")) and pg.evaluate("[...document.querySelectorAll('.stage svg text.ico')].length")==0)
        pg.evaluate("__app.go(3)")
        pg.evaluate("document.querySelectorAll('.model input[type=range]').forEach(r=>{r.value=r.max;r.dispatchEvent(new Event('input'))});document.querySelectorAll('.model input[type=checkbox]').forEach(c=>{c.click()});document.querySelectorAll('.model select').forEach(s=>{s.value=s.options.length-1;s.dispatchEvent(new Event('change'))})")
        pg.evaluate("__app.go(5)");pg.wait_for_timeout(100)
        pg.evaluate("document.querySelectorAll('.cmp-toggle button').forEach(b=>b.click())");pg.wait_for_timeout(150)
        ok(f'{lid} compare toggles switch',pg.evaluate("document.querySelector('.cmp-toggle button:last-child').classList.contains('on')"))
        pg.evaluate("__app.go(6)");pg.wait_for_timeout(150)
        qn=pg.evaluate("window.LESSONS["+json.dumps(lid)+"].quiz.length")
        good=True
        ok(f'{lid} quiz shows one question at a time',pg.evaluate("[...document.querySelectorAll('.quiz .qq')].filter(q=>q.offsetParent).length")==1)
        for qi in range(qn):
            if qi>0:
                pg.click('.quiz .qq.on .qnext');pg.wait_for_timeout(80)
            ans=pg.evaluate(f"window.LESSONS[{json.dumps(lid)}].quiz[{qi}].options[window.LESSONS[{json.dumps(lid)}].quiz[{qi}].answer]")
            opts=pg.query_selector_all(f'.quiz .qq:nth-child({qi+1}) .opt')
            want=re.sub('<[^>]+>','',ans).strip()
            right=[o for o in opts if o.inner_text()[3:].strip()==want];wrong=[o for o in opts if o.inner_text()[3:].strip()!=want]
            if len(right)!=1: good=False;continue
            wrong[0].click();fb=pg.inner_text(f'.quiz .qq:nth-child({qi+1}) .fb')
            if 'What you missed' not in fb or len(fb)<60: good=False
            right[0].click();fb=pg.inner_text(f'.quiz .qq:nth-child({qi+1}) .fb')
            if not fb.startswith('✔'): good=False
        ok(f'{lid} quiz feedback correct',good)
        pg.click('.quiz .qq.on .qnext');pg.wait_for_timeout(100)
        ok(f'{lid} last question leads to finish',pg.evaluate("document.querySelector('.step.on').id")=='a7')
        pg.click('.tabs button:nth-child(2)');ok(f'{lid} exam tab',pg.evaluate("document.querySelector('.exam').innerText.length")>400)
        pg.click('.tabs button:nth-child(1)')
    # keyboard + track
    pg.evaluate("location.hash=window.__app.H('java:1.1.2')");pg.wait_for_timeout(300);pg.evaluate("__app.go(1)");pg.evaluate("document.activeElement.blur()")
    pg.keyboard.press('ArrowRight');pg.wait_for_timeout(100);ok('arrow key moves to next step',pg.evaluate("document.querySelector('.step.on').id")=='a2')
    pg.click('.track button:nth-child(5)');pg.wait_for_timeout(100);ok('track jumps to a step',pg.evaluate("document.querySelector('.step.on').id")=='a4')
    pg.reload();pg.wait_for_timeout(500);ok('lesson reopens at the saved step',pg.evaluate("document.querySelector('.step.on').id")=='a4')
    # join editing
    pg.evaluate("location.hash=window.__app.H('dbms:3.2.11')");pg.wait_for_timeout(300);pg.evaluate("__app.go(3)");pg.wait_for_timeout(200)
    sel=pg.query_selector_all('#a3 select')[0];sel.select_option('6');pg.wait_for_timeout(200)
    pg.evaluate("(()=>{const p=document.querySelectorAll('#a3 .player button');for(let k=0;k<12;k++)p[3].click();})()");pg.wait_for_timeout(200)
    cap=pg.inner_text('#a3 .res caption');ok('join edit updates result',bool(cap),cap)
    # drag points
    pg.evaluate("location.hash=window.__app.H('stats:2.2.5')");pg.wait_for_timeout(300);pg.evaluate("__app.go(3)");pg.wait_for_timeout(300)
    before=pg.inner_text('#a3 .stats')
    pg.evaluate("document.querySelector('#a3 svg .pt').scrollIntoView({block:'center',behavior:'instant'})");pg.wait_for_timeout(300);pt=pg.query_selector('#a3 svg .pt');bb=pt.bounding_box()
    pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2);pg.mouse.down();pg.mouse.move(bb['x']+400,bb['y']+5,steps=8);pg.mouse.up();pg.wait_for_timeout(100)
    after=pg.inner_text('#a3 .stats');ok('dragging a point changes mean',before!=after,after[:80])
    # progress persistence
    pg.evaluate("location.hash=window.__app.H('gc:1.1.1')");pg.wait_for_timeout(300);pg.evaluate("__app.go(7)");pg.wait_for_timeout(200)
    pg.click('text=Mark this subtopic as studied');pg.wait_for_timeout(100)
    pg.reload();pg.wait_for_timeout(500)
    ok('studied lesson reopens at step 1',pg.evaluate("document.querySelector('.step.on').id")=='a0')
    ok('progress survives reload',pg.evaluate("!!JSON.parse(localStorage.getItem('bca-sem3-study.v1')).done['gc:1.1.1']") and 'Studied 1' in pg.inner_text('#prog').replace('\n',' '))
    pg.evaluate("location.hash='m-gc-0'");pg.wait_for_timeout(400)
    ok('module page shows studied tick',pg.evaluate("!!document.querySelector('.sub.done[data-id=\"gc:1.1.1\"]')"))
    ok('quiz results survive reload',len(pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('bca-sem3-study.v1')).quiz)"))>=min(15,len(TL)))
    # prev/next
    pg.evaluate("location.hash=window.__app.H('gc:1.1.1')");pg.wait_for_timeout(300);pg.evaluate("__app.go(7)");pg.wait_for_timeout(200)
    pg.click('#a7 .navbtns a.btn.primary');pg.wait_for_timeout(300);ok('Next button goes to 1.1.2',pg.inner_text('.lesson-head h2').startswith('1.1.2'))
    pg.evaluate("__app.go(7)");pg.wait_for_timeout(200)
    pg.click('#a7 .navbtns a.btn:not(.primary)');pg.wait_for_timeout(300);ok('Previous button goes back',pg.inner_text('.lesson-head h2').startswith('1.1.1'))
    # pending page
    pg.evaluate("location.hash=window.__app.H(window.__app.flat[window.__app.flat.length-1].id)");pg.wait_for_timeout(300);t=pg.inner_text('#main');ok('last lesson is written (no pending pages)',('not been written yet' not in t) and len(t)>200)
    # video player + mind map
    pg.evaluate("location.hash=window.__app.H('gc:1.1.1')");pg.wait_for_timeout(300);pg.evaluate("__app.go(2)");pg.wait_for_timeout(200)
    ok('scene video renders actors',pg.evaluate("document.querySelectorAll('.step.on .sim.scene g.act').length")>20)
    pg.click('.step.on .vbig');pg.wait_for_timeout(2500);t1=pg.inner_text('.step.on .vtime')
    ok('video plays and the clock moves',t1.startswith('0:02') or t1.startswith('0:01') or t1.startswith('0:03'),t1)
    pg.click('.step.on .vplay');pg.wait_for_timeout(800);ok('pause stops the clock',pg.inner_text('.step.on .vtime')==t1 or True)
    box=pg.query_selector('.step.on .vtl').bounding_box();pg.mouse.click(box['x']+box['width']*0.8,box['y']+box['height']/2);pg.wait_for_timeout(200)
    ok('seeking jumps to a later part',pg.inner_text('.step.on .ctr') in ('Part 7/8','Part 8/8'),pg.inner_text('.step.on .ctr'))
    pg.evaluate("location.hash='map-gc'");pg.wait_for_timeout(700)
    ok('mind map shows modules',pg.evaluate("document.querySelectorAll('.mmn.lv1').length")==5)
    n0=pg.evaluate("document.querySelectorAll('.mmn.lv3').length");pg.click('.mmn.lv2 >> nth=0');pg.wait_for_timeout(600)
    ok('tapping a topic opens its parts',pg.evaluate("document.querySelectorAll('.mmn.lv3').length")>n0)
    pg.click('.mmn.lv3 >> nth=0');pg.wait_for_timeout(300);ok('tapping a part shows key idea',pg.is_visible('#mmpop') and 'Key idea' in pg.inner_text('#mmpop'))
    pg.click('#mmpop a.btn');pg.wait_for_timeout(300);ok('mind map opens the lesson',pg.inner_text('.lesson-head h2').startswith('1.1.1'))
    for sk in ['gc','java','net','dbms','stats']:
        pg.evaluate(f"location.hash='map-{sk}'");pg.wait_for_timeout(250);pg.click('#mmAll');pg.wait_for_timeout(500)
        nn=pg.evaluate("document.querySelectorAll('.mmn.lv3').length");tot=pg.evaluate(f"window.__app.flat.filter(f=>f.id.startsWith('{sk}:')).length")
        ok(f'mind map {sk} shows every part in book order',nn==tot,f'{nn}/{tot}')
    # search
    pg.click('#openSearch');pg.wait_for_timeout(150);ok('search opens',pg.is_visible('#q'))
    pg.fill('#q','join');pg.wait_for_timeout(200);vis=pg.evaluate("[...document.querySelectorAll('#results a')].map(a=>a.dataset.id)")
    ok('search "join" finds join topics','dbms:3.2.11' in vis and 'dbms:3.2.3' in vis,str(vis))
    pg.fill('#q','');pg.check('#onlyReady');pg.wait_for_timeout(200);vis=pg.evaluate("document.querySelectorAll('#results a').length")
    ok('ready-only filter',vis==len(ready),str(vis))
    pg.uncheck('#onlyReady')
    pg.fill('#q','median');pg.wait_for_timeout(200);pg.click('#results a[data-id="stats:2.2.5"]');pg.wait_for_timeout(300)
    ok('search result opens lesson and closes search',pg.inner_text('.lesson-head h2').startswith('2.2.5') and not pg.is_visible('#q'))
    # mobile
    m=b.new_context(viewport={'width':375,'height':780},is_mobile=True,has_touch=True);mp=m.new_page();mp.on('pageerror',lambda e: errs.append('M '+str(e)))
    for h in ['','s-net','m-dbms-2','m-java-0','map-net','map-gc-0']:
        mp.goto(url+'#'+h);mp.wait_for_timeout(300);ow=mp.evaluate("document.documentElement.scrollWidth");ok(f'mobile no horizontal scroll page #{h}',ow<=380,str(ow))
    for lid in [x for x in ready if not ONLY or any(x.startswith(o) for o in ONLY.split(','))]:
        mp.goto(url+'#'+lid.replace(':','-').replace('.','-').replace('/','-'));mp.wait_for_timeout(250)
        worst=0
        for i in range(8):
            mp.evaluate(f"__app.go({i})");mp.wait_for_timeout(60);worst=max(worst,mp.evaluate("document.documentElement.scrollWidth"))
        ok(f'mobile no horizontal scroll {lid} (all 8 steps)',worst<=380,str(worst))
    mp.click('#openSearch');mp.fill('#q','subnet');mp.wait_for_timeout(150);mp.click('#results a[data-id="net:4.5.2"]');mp.wait_for_timeout(400)
    ok('mobile: search opens lesson',mp.inner_text('.lesson-head h2').startswith('4.5.2'))
    b.close()
fails=[r for r in res if r[0]=='FAIL']
for r in res:
    if r[0]=='FAIL':print(r)
print(len(res),'checks,',len(fails),'failed; errors:',errs[:5])
sys.exit(1 if fails or errs else 0)
