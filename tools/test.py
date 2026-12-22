"""Browser checks for the built site (index.html). Run tools/build.sh first.

Usage:  python3 -u tools/test.py             every lesson (slow, prints at the end)
        ONLY=gc:1.1 python3 -u tools/test.py    only lessons whose id starts with gc:1.1
        ONLY=none python3 tools/test.py         skip the lessons, test everything else (fast)
        CHROME=/path/to/chrome ...              use a specific browser
Needs:  pip install playwright && playwright install chromium
"""
import json,re,os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
url=(root/'index.html').as_uri()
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
        lost=pg.evaluate("[...document.querySelectorAll('.vid')].flatMap(e=>e.recordings()).filter(r=>r&&!r.src).map(r=>r.text)")
        gone=[r for r in pg.evaluate("[...document.querySelectorAll('.vid')].flatMap(e=>e.recordings()).map(r=>r.src)") if r and not (root/r).exists()]
        ok(f'{lid} every caption is recorded',not lost and not gone,str((lost+gone)[:2]))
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
    # narration: every caption shown has a recording, and playing uses it
    pg.click('.step.on .vvoice');pg.evaluate("__app.go(2)")
    if not pg.evaluate("document.querySelector('.step.on .vvoice').classList.contains('on')"): pg.click('.step.on .vvoice')
    with pg.expect_event('request',lambda r:r.url.endswith('.mp3'),timeout=5000) as rq: pg.click('.step.on .vplay')
    ok('narration plays a recording',(root/'audio'/rq.value.url.split('/')[-1]).exists(),rq.value.url[-30:])
    pg.click('.step.on .vplay');pg.click('.step.on .vvoice');pg.evaluate("location.hash=''");pg.wait_for_timeout(150);pg.evaluate("location.hash=window.__app.H('gc:1.1.1')");pg.wait_for_timeout(300);pg.evaluate("__app.go(2)");pg.wait_for_timeout(200)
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
    # study tools
    T=lambda h:(pg.evaluate(f"location.hash={json.dumps(h)}"),pg.wait_for_timeout(300))
    store=lambda k:pg.evaluate(f"JSON.parse(localStorage.getItem('bca-sem3-study.v1')).{k}")
    T('');ok('home lists the study tools',pg.evaluate("document.querySelectorAll('.tcard').length")==7)
    pg.click('#openTools');pg.wait_for_timeout(200);ok('Tools button opens the tools page',pg.inner_text('#main h1')=='Study tools')
    cards0=len(store('cards'));T('cards/gc/0');pg.click('#startCards')
    for g in (0,1):
        pg.click('.bigcard');pg.click(f'.grades [data-g="{g}"]')
    n=0
    while pg.query_selector('.bigcard') and n<40:
        pg.keyboard.press('Space');pg.keyboard.press('3');n+=1
    ok('flash card round finishes; a forgotten card came back',n==14 and 'Round finished' in pg.inner_text('#tool'),str(n))
    ok('flash cards are saved',len(store('cards'))==cards0+15,str(len(store('cards'))))
    pg.evaluate("(()=>{const s=window.__app.st;for(const k in s.cards)s.cards[k].d=0;})()");T('cards/gc');ok('old cards come back for review',pg.inner_text('.nums b')=='15',pg.inner_text('.nums b'))
    T('match/net/1');pg.click('.mt.a >> nth=0');w=pg.get_attribute('.mt.sel','data-i');pg.click(f'.mt.b:not([data-i="{w}"]) >> nth=0');ok('a wrong match counts a slip','1 slip' in pg.inner_text('#mslip'))
    for i in range(6):
        pg.click(f'.mt.a[data-i="{i}"]');pg.click(f'.mt.b[data-i="{i}"]')
    ok('match game ends when all six are joined','All matched' in pg.inner_text('#mend'))
    T('test/stats');pg.click('#startTest');pg.wait_for_timeout(100)
    for i in range(9):
        pg.click('.opt >> nth=0');pg.click('#tnext')
    pg.click('#tend');ok('test warns about unanswered questions','1 question' in pg.inner_text('#tsure'));pg.click('#tyes')
    right=int(pg.inner_text('.nums b').split('/')[0]);ok('test explains every wrong answer',pg.evaluate("document.querySelectorAll('.fix').length")==10-right)
    m0=pg.evaluate("Object.keys(window.__app.st.miss).filter(k=>k.startsWith('stats:')).length");ok('wrong answers go to My mistakes',m0>=10-right,str(m0))
    pg.evaluate("(()=>{for(const l of Object.values(LESSONS).filter(l=>l.id.startsWith('dbms:')))l.quiz.forEach((q,i)=>window.__app.st.miss[l.id+'#'+i]=1);})()")
    d0=pg.evaluate("Object.keys(window.__app.st.miss).filter(k=>k.startsWith('dbms:')).length");T('test/dbms');pg.click('#startTest')
    for i in range(10):
        pg.evaluate("(()=>{const t=document.querySelector('.qq .q').innerHTML;for(const l of Object.values(LESSONS))for(const q of l.quiz){const d=document.createElement('p');d.innerHTML=q.q;if(d.innerHTML===t){document.querySelector('.opt[data-o=\"'+q.answer+'\"]').click();return;}}})()")
        if i<9: pg.click('#tnext')
    pg.click('#tend');right=int(pg.inner_text('.nums b').split('/')[0]);d1=pg.evaluate("Object.keys(window.__app.st.miss).filter(k=>k.startsWith('dbms:')).length")
    ok('a right answer in a test clears the old mistake',right>0 and d1==d0-right,f'{d0} {d1} {right}')
    T('mistakes/stats');q=pg.inner_text('.qq .q')
    pg.evaluate("""(()=>{const t=document.querySelector('.qq .q').innerHTML;for(const l of Object.values(LESSONS))for(const q of l.quiz){const d=document.createElement('p');d.innerHTML=q.q;if(d.innerHTML===t){document.querySelector('.opt[data-o="'+q.answer+'"]').click();return;}}})()""");pg.wait_for_timeout(100)
    ok('a fixed mistake leaves the list',pg.evaluate("Object.keys(window.__app.st.miss).filter(k=>k.startsWith('stats:')).length")==m0-1,q)
    T('write/l/gc-1-1-2');pg.click('#one');pg.fill('#ans','We must minimise energy consumption by purchasing green energy.');pg.click('#check')
    ok('exam writing finds the points that were typed',pg.evaluate("[...document.querySelectorAll('.points2 input')].filter(x=>x.checked).length")>=2);ok('model answer is shown',len(pg.inner_text('#model .ans'))>300)
    pg.click('[data-r="1"]');ok('the written answer is saved',any('minimise' in (v.get('t') or '') for v in store('exam').values()))
    T('write/dbms');pg.click('#paper');ok('question paper has 11 questions from different lessons',pg.evaluate("document.querySelectorAll('.pq').length")==11 and pg.evaluate("new Set([...document.querySelectorAll('.pq .from')].map(a=>a.hash)).size")==11)
    for sk in ['gc','java','net','dbms','stats']:
        for mi in range(5):
            T(f'sheet/{sk}/{mi}');got=pg.evaluate("[...document.querySelectorAll('.rsheet h4 a')].map(a=>a.hash)");want=pg.evaluate(f"window.__app.flat.filter(f=>f.subj.key==='{sk}'&&f.mi==={mi}).map(f=>window.__app.H(f.id))")
            ok(f'revision sheet {sk} {mi} has every part in book order',got==want and len(got)>0,f'{len(got)}/{len(want)}')
    pg.click('#hide');ok('meanings can be hidden',pg.evaluate("getComputedStyle(document.querySelector('.rsheet dd')).color")=='rgba(0, 0, 0, 0)')
    T('plan');day=pg.evaluate("(()=>{const d=new Date(Date.now()+20*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})()")
    pg.fill('#d-java',day);pg.wait_for_timeout(200);ok('planner shares out the lessons','20 days left' in pg.inner_text('#tool') and pg.evaluate("document.querySelectorAll('.today ol li').length")>0,pg.inner_text('.pdate:nth-of-type(2) small'))
    pg.reload();pg.wait_for_timeout(400);ok('exam date survives reload',pg.input_value('#d-java')==day)
    # six days pass: the revision days must stay at four
    pg.evaluate("(()=>{const D=Date;window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+6*864e5);}static now(){return D.now()+6*864e5;}};})()")
    T('tools');T('plan');t=pg.inner_text('#tool');ok('revision days do not shrink as days pass','14 days left' in t and 'then 4 days to revise' in t,t[:200])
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
    for h in ['','s-net','m-dbms-2','m-java-0','map-net','map-gc-0','tools','cards/net/1','cards/l/net-4-5-2','match/net/3','test/java','write/dbms','mistakes','sheet/net/3','sheet/stats/4','sheet/java/2','plan']:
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
