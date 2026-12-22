/* Study tools: flash cards, match game, practice test, exam writing, mistakes, revision sheets, exam planner.
   Everything is made from the lessons already in window.LESSONS, so new or edited lessons show up here by themselves.
   app.js calls window.TOOLS(ctx) once and sends every tool address (#tools, #cards/gc/0, ...) to open(). */
window.TOOLS=function(ctx){
const {A,I,h,esc,flat,byId,bySlug,LES,st,save,bump,H,SHORT,HEX,TINT,roman,modTitle,setSubj,crumbs,main,toast,confetti,plural,subjOf}=ctx;
['cards','miss','exam','plan','best','opt'].forEach(k=>st[k]=st[k]||{});
Object.assign(A.P,{
  cards:'<rect x="3.5" y="7.5" width="13" height="13" rx="2"/><path d="M8 7.5v-2a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2V14a2 2 0 0 1-2 2h-2"/><path d="M7 12.5h6M7 16h3.5"/>',
  match:'<rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><path d="M10 7h4a3 3 0 0 1 3 3v4"/>',
  test:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.3 1.3L7 5M3.5 12l1.3 1.3L7 11M3.5 18l1.3 1.3L7 17"/>',
  redo:'<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/>',
  sheet:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  print:'<path d="M7 9V3.5h10V9M7 17H4V9h16v8h-3"/><path d="M7 14h10v6.5H7z"/>'
});
const TOOLS=[
  ['cards','cards','Flash cards','Recall key words. Cards you forget come back sooner.'],
  ['match','match','Match game','Join six words to their meanings against the clock.'],
  ['test','test','Practice test','Mixed questions, marked at the end, with your weak topics.'],
  ['write','pencil','Exam writing','Write an answer, then check it against the model answer.'],
  ['mistakes','redo','My mistakes','Every question you got wrong, kept until you get it right.'],
  ['sheet','sheet','Revision sheet','One module on one page, in book order. You can print it.'],
  ['plan','cal','Exam planner','Set your exam dates and see what to study today.']
];
const nameOf=k=>TOOLS.find(t=>t[0]===k)[2];

/* ---------- helpers ---------- */
const DAY=864e5;
const dayNo=d=>{d=d||new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY);};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const text=html=>{const d=document.createElement('template');d.innerHTML=html;return d.content.textContent.replace(/\s+/g,' ').trim();};
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const started=f=>!!(st.done[f.id]||st.seen[f.id]);
const $=s=>main.querySelector(s),$$=s=>[...main.querySelectorAll(s)];
let leave=[];                                   /* timers and key handlers of the open tool */
function every(fn,ms){const t=setInterval(fn,ms);leave.push(()=>clearInterval(t));return ()=>clearInterval(t);}
function keys(fn){const k=e=>{if(!/input|textarea|select/i.test(document.activeElement.tagName)&&!document.querySelector('.search.open'))fn(e);};document.addEventListener('keydown',k);leave.push(()=>document.removeEventListener('keydown',k));}
/* while a round is running, fold the topic buttons away so the work fits on a phone screen */
const focusOn=on=>main.querySelector('#tool').classList.toggle('run',on);
function close(){leave.forEach(f=>f());leave=[];}

/* ---------- scope: all subjects, a subject, a module or one lesson ---------- */
function scopeOf(parts){
  if(parts[0]==='l'&&bySlug[parts[1]]){const f=bySlug[parts[1]];return {f,sj:f.subj,mi:f.mi,list:[f],path:'l/'+f.slug,label:f.num+' '+f.name};}
  const sj=subjOf(parts[0]);if(!sj)return {list:flat,path:'',label:'All subjects'};
  const mi=/^\d+$/.test(parts[1]||'')&&sj.modules[+parts[1]]?+parts[1]:null;
  return {sj,mi,list:flat.filter(f=>f.subj===sj&&(mi==null||f.mi===mi)),path:sj.key+(mi==null?'':'/'+mi),label:SHORT[sj.key]+(mi==null?'':', Module '+roman(sj.modules[mi],mi))};}
const link=(tool,path)=>'#'+tool+(path?'/'+path:'');
function picker(tool,sc,noAll){
  let s='<div class="pick"><div class="chips" role="group" aria-label="Subject">';
  if(!noAll)s+=`<a href="${link(tool)}" class="${sc.sj?'':'on'}">All subjects</a>`;
  TREE.forEach(sj=>s+=`<a href="${link(tool,sj.key)}" class="${sc.sj===sj?'on':''}" style="--subj:${HEX[sj.key]}">${esc(SHORT[sj.key])}</a>`);
  s+='</div>';
  if(sc.sj){s+='<div class="chips" role="group" aria-label="Module">';if(!noAll)s+=`<a href="${link(tool,sc.sj.key)}" class="${sc.mi==null?'on':''}">All modules</a>`;
    sc.sj.modules.forEach((m,mi)=>s+=`<a href="${link(tool,sc.sj.key+'/'+mi)}" class="${sc.mi===mi&&!sc.f?'on':''}">Module ${roman(m,mi)}</a>`);
    if(sc.f)s+=`<a href="${link(tool,sc.path)}" class="on">Lesson ${esc(sc.f.num)}</a>`;s+='</div>';}
  return s+'</div>';}
function page(tool,sc,lead,noAll){setSubj(sc&&sc.sj?sc.sj.key:null);crumbs([['Home','#'],['Study tools','#tools'],[nameOf(tool),null]]);
  main.innerHTML=`<section class="mhead"><h1>${nameOf(tool)}</h1><p class="lead" style="margin:0">${lead}</p></section>${sc?picker(tool,sc,noAll):''}${sc?`<p class="retopic noprint"><button class="btn ghost small">${esc(sc.label)}: change topic</button></p>`:''}<div id="tool"></div>`;
  if(sc)$('.retopic button').onclick=()=>focusOn(false);
  return $('#tool');}
const from=f=>`<a class="from" href="${H(f.id)}">${esc(SHORT[f.subj.key])} ${esc(f.num)} ${esc(f.name)}</a>`;

/* ---------- flash cards (each time you know a card, the gap before it returns gets longer) ---------- */
const GAP=[0,1,3,7,16,35];
const cardCache={};
function cardsOf(f){return cardCache[f.id]||(cardCache[f.id]=(LES[f.id]?LES[f.id].terms||[]:[]).map(t=>({key:f.id+'|'+text(t[0]),f,a:t[0],b:t[1]})));}
const allCards=list=>list.flatMap(cardsOf);
const isDue=c=>st.cards[c.key]&&st.cards[c.key].d<=dayNo();
function cardStats(list){const cs=allCards(list);let due=0,fresh=0,known=0;cs.forEach(c=>{const r=st.cards[c.key];if(!r)fresh++;else{if(r.d<=dayNo())due++;if(r.b>=3)known++;}});return {n:cs.length,due,fresh,known};}
function grade(c,g){const r=st.cards[c.key]||{b:0};const b=g===0?0:g===1?1:Math.min(GAP.length-1,r.b+1);
  st.cards[c.key]={b,d:dayNo()+GAP[b]};bump(1);save();}
const gapText=n=>n===1?'tomorrow':'in '+n+' days';
function cards(sc){
  const box=page('cards',sc,'Say the answer in your head first. Then turn the card and be honest about it.');
  const intro=()=>{const s=cardStats(sc.list);
    box.innerHTML=`<div class="card"><div class="nums"><div><b>${s.due}</b><span>to review today</span></div><div><b>${s.fresh}</b><span>new cards</span></div><div><b>${s.known}</b><span>known well</span></div><div><b>${s.n}</b><span>cards in all</span></div></div>
    <label class="tick"><input type="checkbox" id="flipSide" ${st.opt.swap?'checked':''}> Show the meaning first and let me name the word (harder)</label>
    <p class="acts"><button class="btn primary" id="startCards">${s.due?'Start today\'s review':'Start 15 cards'} ${I('right',18)}</button></p></div>`;
    $('#flipSide').onchange=e=>{st.opt.swap=e.target.checked;save();};$('#startCards').onclick=run;};
  function deck(){const cs=allCards(sc.list);
    const due=shuffle(cs.filter(isDue)),fresh=cs.filter(c=>!st.cards[c.key]);
    const next=[...fresh.filter(c=>started(c.f)),...fresh.filter(c=>!started(c.f))];
    let d=[...due,...next].slice(0,15);
    if(!d.length)d=cs.slice().sort((x,y)=>st.cards[x.key].d-st.cards[y.key].d).slice(0,15);
    return d;}
  function run(){close();focusOn(true);const q=deck(),total=q.length,again=new Set();let known=0,open=false;
    keys(e=>{if(!q.length)return;if(e.key===' '||e.key==='Enter'){if(e.target.closest&&e.target.closest('a,.grades button'))return;e.preventDefault();turn();}else if(open&&/^[123]$/.test(e.key)){e.preventDefault();rate(+e.key-1);}});
    function show(){open=false;const c=q[0],r=st.cards[c.key]||{b:0},sw=st.opt.swap;const front=sw?c.b:c.a,back=sw?c.a:c.b;
      box.innerHTML=`<div class="runbar"><span>${total-q.length} of ${total} done</span><div class="bar"><i style="width:${100*(total-q.length)/total}%"></i></div></div>
      <button class="bigcard${sw?' swap':''}"><span class="in"><span class="f"><span class="ct">${front}</span><small>Tap to turn</small></span><span class="b" aria-hidden="true"><span class="ct">${back}</span></span></span></button>
      <p class="under">${from(c.f)}</p>
      <div class="grades" hidden><button data-g="0"><b>Forgot</b><small>again in this round</small></button><button data-g="1"><b>Nearly</b><small>tomorrow</small></button><button data-g="2"><b>Knew it</b><small>${gapText(GAP[Math.min(5,r.b+1)])}</small></button></div>`;
      $('.bigcard').onclick=turn;$$('.grades button').forEach(b=>b.onclick=()=>rate(+b.dataset.g));}
    function turn(){open=!open;$('.bigcard').classList.toggle('flip',open);$('.bigcard .b').setAttribute('aria-hidden',!open);$('.bigcard .f').setAttribute('aria-hidden',open);if(open)$('.grades').hidden=false;}
    function rate(g){const c=q.shift();grade(c,g);if(g===0){again.add(c);q.splice(Math.min(3,q.length),0,c);}else if(g===2&&!again.has(c))known++;
      if(q.length)show();else end();}
    function end(){close();focusOn(false);const l=[...again];
      box.innerHTML=`<div class="card finish"><div class="pic">${A.ILL.done}</div><h3>Round finished</h3><p class="lead">You knew ${known} of ${total} the first time.</p>${l.length?`<div class="left"><h4>Look at these once more</h4><ul class="plain">${l.map(c=>`<li><b>${c.a}</b>: ${c.b}<br>${from(c.f)}</li>`).join('')}</ul></div>`:''}<p class="acts center"><button class="btn primary" id="more">${plural(Math.min(15,total),'more card')}</button><a class="btn ghost" href="${link('match',sc.path)}">Play the match game</a></p></div>`;
      $('#more').onclick=run;}
    if(total)show();}
  if(sc.f)run();else intro();}

/* ---------- match game ---------- */
function match(sc){
  const box=page('match',sc,'Tap a word, then tap its meaning.');
  const pool=allCards(sc.list);
  function run(){close();focusOn(true);const words=new Set(),means=new Set(),set=[];
    for(const c of shuffle(pool)){const w=text(c.a).toLowerCase(),m=text(c.b).toLowerCase();if(words.has(w)||means.has(m))continue;words.add(w);means.add(m);set.push(c);if(set.length===6)break;}
    let sel=null,left=set.length,slips=0,t0=null;
    const col=(side,name)=>`<div class="mcol" role="group" aria-label="${name}">`+shuffle(set.map((c,i)=>i)).map(i=>`<button class="mt ${side}" data-i="${i}">${set[i][side]}</button>`).join('')+'</div>';
    box.innerHTML=`<div class="runbar"><span id="mtime">0:00</span><span id="mslip">0 slips</span><span class="gr">${st.best[sc.path]?'Best: '+clock(st.best[sc.path]):''}</span></div><div class="mgame">${col('a','Words')}${col('b','Meanings')}</div><div id="mend"></div>`;
    const secs=()=>t0?Math.round((Date.now()-t0)/1000):0;
    const stop=every(()=>{$('#mtime').textContent=clock(secs());},500);
    $$('.mt').forEach(b=>b.onclick=()=>{if(!t0)t0=Date.now();
      if(!sel||sel.classList.contains('a')===b.classList.contains('a')){if(sel)sel.classList.remove('sel');sel=sel===b?null:b;if(sel)sel.classList.add('sel');return;}
      const x=sel;sel=null;x.classList.remove('sel');
      if(x.dataset.i===b.dataset.i){[x,b].forEach(e=>{e.classList.add('ok');e.disabled=true;});if(!--left)end();}
      else{slips++;$('#mslip').textContent=plural(slips,'slip');[x,b].forEach(e=>{e.classList.add('no');setTimeout(()=>e.classList.remove('no'),450);});}});
    function end(){stop();const s=Math.max(1,secs());$('#mtime').textContent=clock(s);const best=set.length===6&&(!st.best[sc.path]||s<st.best[sc.path]);if(best)st.best[sc.path]=s;bump(2);save();
      $('#mend').innerHTML=`<p class="note"><b>All matched in ${clock(s)}</b> with ${plural(slips,'slip')}.${best?' That is your best time here.':''}</p><p class="acts"><button class="btn primary" id="again">Play again ${I('right',18)}</button><a class="btn ghost" href="${link('cards',sc.path)}">Flash cards</a></p>`;
      $('#again').onclick=run;$('#mend').scrollIntoView({block:'nearest'});}
  }
  run();}

/* ---------- multiple-choice questions ---------- */
const questionsOf=list=>list.flatMap(f=>(LES[f.id]?LES[f.id].quiz:[]).map((q,i)=>({f,q,i,key:f.id+'#'+i})));
const order=q=>shuffle(q.options.map((o,k)=>k));
const letter=k=>String.fromCharCode(65+k);
function missed(key,wrong){if(wrong)st.miss[key]=dayNo();else delete st.miss[key];}
function test(sc){
  const box=page('test',sc,'Like a real test: no hints while you answer. Your marks and the explanations come at the end.');
  const pool=questionsOf(sc.list),mine=pool.filter(x=>started(x.f));
  const sizes=[10,20,30].filter((n,i)=>!i||pool.length>=n);
  box.innerHTML=`<div class="card"><p class="lead" style="margin-top:0">${esc(sc.label)}: ${plural(pool.length,'question')} to draw from.</p>
    <fieldset class="opts"><legend>How many questions?</legend>${sizes.map((n,i)=>`<label class="tick"><input type="radio" name="n" value="${n}" ${i?'':'checked'}> ${Math.min(n,pool.length)}</label>`).join('')}</fieldset>
    <label class="tick"><input type="checkbox" id="timed"> Give me one minute per question</label>
    <label class="tick"><input type="checkbox" id="mine" ${mine.length>=5?'':'disabled'}> Only lessons I have opened (${plural(mine.length,'question')})</label>
    <p class="acts"><button class="btn primary" id="startTest">Start the test ${I('right',18)}</button></p></div>`;
  $('#startTest').onclick=()=>run(shuffle($('#mine').checked?mine:pool).slice(0,+$('input[name=n]:checked').value),$('#timed').checked);
  function run(qs,timed){close();focusOn(true);qs.forEach(x=>{x.ord=order(x.q);x.got=null;});let k=0;const t0=Date.now(),limit=qs.length*60;
    const secs=()=>Math.round((Date.now()-t0)/1000);
    every(()=>{const e=$('#ttime');if(e)e.textContent=clock(timed?Math.max(0,limit-secs()):secs());if(timed&&secs()>=limit){toast('Time is up.');end();}},500);
    keys(e=>{const n='abcdef'.indexOf(e.key.toLowerCase());if(n>=0&&e.key.length===1&&!e.ctrlKey&&!e.metaKey&&$$('.opt')[n])$$('.opt')[n].click();else if(e.key==='ArrowRight'&&k<qs.length-1){k++;show();}else if(e.key==='ArrowLeft'&&k){k--;show();}});
    function show(){const x=qs[k],left=qs.filter(y=>y.got==null).length;
      box.innerHTML=`<div class="runbar"><span>Question ${k+1} of ${qs.length}</span><div class="bar"><i style="width:${100*(qs.length-left)/qs.length}%"></i></div><span id="ttime">${clock(timed?Math.max(0,limit-secs()):secs())}</span></div>
      <div class="card quiz"><div class="qq on"><p class="q">${x.q.q}</p>${x.ord.map((o,p)=>`<button class="opt${x.got===o?' sel':''}" aria-pressed="${x.got===o}" data-o="${o}">${letter(p)}. ${x.q.options[o]}</button>`).join('')}</div></div>
      <div class="qnav">${qs.map((y,i)=>`<button class="${y.got!=null?'has':''}${i===k?' cur':''}" aria-label="Question ${i+1}${y.got!=null?', answered':''}">${i+1}</button>`).join('')}</div>
      <p class="acts between"><button class="btn ghost" id="tprev" ${k?'':'disabled'}>${I('left',18)} Back</button><button class="btn ${left?'ghost':'subj'}" id="tend">Finish test</button><button class="btn primary" id="tnext" ${k<qs.length-1?'':'disabled'}>Next ${I('right',18)}</button></p><p id="tsure"></p>`;
      $$('.opt').forEach(b=>b.onclick=()=>{x.got=+b.dataset.o;show();});
      $$('.qnav button').forEach((b,i)=>b.onclick=()=>{k=i;show();});
      $('#tprev').onclick=()=>{k--;show();};$('#tnext').onclick=()=>{k++;show();};
      $('#tend').onclick=()=>{const n=qs.filter(y=>y.got==null).length;if(!n)return end();
        $('#tsure').innerHTML=`<span class="note" style="display:block">You have not answered ${plural(n,'question')}. <button class="btn ghost" id="tyes">Finish anyway</button></span>`;$('#tyes').onclick=end;};}
    function end(){close();focusOn(false);const good=qs.filter(x=>x.got===x.q.answer),bad=qs.filter(x=>x.got!==x.q.answer);
      good.forEach(x=>missed(x.key,false));bad.forEach(x=>missed(x.key,true));bump(qs.length);save();
      const weak=[...new Set(bad.map(x=>x.f))].sort((a,b)=>a.k-b.k),pct=Math.round(100*good.length/qs.length);
      const by=new Map();qs.forEach(x=>{const n=SHORT[x.f.subj.key]+', Module '+roman(x.f.mod,x.f.mi);const r=by.get(n)||[0,0];r[1]++;if(x.got===x.q.answer)r[0]++;by.set(n,r);});
      box.innerHTML=`<div class="card"><div class="nums"><div><b>${good.length} / ${qs.length}</b><span>correct</span></div><div><b>${pct}%</b><span>score</span></div><div><b>${clock(Math.min(secs(),timed?limit:Infinity))}</b><span>time used</span></div></div>
      ${by.size>1?`<table class="t"><tr><th>Module</th><th>Correct</th></tr>${[...by].map(([n,r])=>`<tr><td>${esc(n)}</td><td>${r[0]} of ${r[1]}</td></tr>`).join('')}</table>`:''}
      ${weak.length?`<h3>Study these again</h3><ul class="plain">${weak.map(f=>`<li>${from(f)}</li>`).join('')}</ul>`:'<p class="note"><b>Full marks.</b> Try a longer test or another module.</p>'}
      <p class="acts"><button class="btn primary" id="tagain">Take another test</button>${bad.length?'<a class="btn ghost" href="#mistakes">Practise my mistakes</a>':''}</p></div>
      ${bad.length?`<h2>What went wrong</h2>${bad.map(x=>`<div class="card fix"><p class="q">${x.q.q}</p>${x.got==null?'<p>You did not answer this one.</p>':`<p class="was no"><b>You chose:</b> ${x.q.options[x.got]}</p>${x.q.miss&&x.q.miss[x.got]?`<p><b>What you missed:</b> ${x.q.miss[x.got]}</p>`:''}`}<p class="was ok"><b>Correct answer:</b> ${x.q.options[x.q.answer]}</p><p>${x.q.explain}</p><p class="under">${from(x.f)}</p></div>`).join('')}`:''}`;
      if(pct===100)confetti();$('#tagain').onclick=()=>test(sc);window.scrollTo(0,0);}
    show();}}

/* ---------- mistakes ---------- */
const mistakeList=list=>questionsOf(list).filter(x=>st.miss[x.key]!=null);
function mistakes(sc){
  const box=page('mistakes',sc,'Wrong answers from lesson quizzes and practice tests wait here. Get one right and it leaves the list.');
  const todo=shuffle(mistakeList(sc.list)),total=todo.length;let fixed=0;
  if(!total){box.innerHTML=`<div class="card"><h3 style="margin-top:0">Nothing to fix here</h3><p class="lead">When you get a question wrong in a lesson quiz or a practice test, it will be saved here for you.</p><p class="acts"><a class="btn primary" href="${link('test',sc.path)}">Take a practice test ${I('right',18)}</a></p></div>`;return;}
  function show(){const x=todo.shift();focusOn(!!x);
    if(!x){box.innerHTML=`<div class="card finish"><div class="pic">${A.ILL.done}</div><h3>${fixed} of ${total} fixed</h3><p class="lead">${fixed<total?'The others stay here, so you can try them again later.':'Your mistakes list is empty here.'}</p><p class="acts center">${fixed<total?'<button class="btn primary" id="retry">Try the rest again</button>':''}<a class="btn ghost" href="#tools">All study tools</a></p></div>`;if($('#retry'))$('#retry').onclick=()=>mistakes(sc);return;}
    const ord=order(x.q);let first=true;
    box.innerHTML=`<div class="runbar"><span>${total-todo.length} of ${total}</span><div class="bar"><i style="width:${100*(total-todo.length-1)/total}%"></i></div><span>${fixed} fixed</span></div><div class="card quiz"><div class="qq on"><p class="q">${x.q.q}</p>${ord.map((o,p)=>`<button class="opt" data-o="${o}">${letter(p)}. ${x.q.options[o]}</button>`).join('')}<div class="fb" role="status"></div></div><p class="under">${from(x.f)}</p></div>`;
    $$('.opt').forEach(b=>b.onclick=()=>{const o=+b.dataset.o,ok=o===x.q.answer,fb=$('.fb');b.classList.add(ok?'right':'wrong');fb.className='fb '+(ok?'ok':'no');
      if(ok){if(first){fixed++;missed(x.key,false);}bump(1);save();$$('.opt').forEach(y=>y.disabled=true);
        fb.innerHTML=`<b>Correct.</b> ${x.q.explain}${first?'':' It stays in your list, so you can prove it next time.'}<div><button class="btn primary" id="mnext">${todo.length?'Next question':'Finish'} ${I('right',18)}</button></div>`;$('#mnext').onclick=show;}
      else{first=false;b.disabled=true;fb.innerHTML=`<b>What you missed:</b> ${(x.q.miss&&x.q.miss[o])||''} <br>Try again: think about ${x.q.hint||'the big idea'}.`;}});}
  show();}

/* ---------- exam writing ---------- */
const marksOf=x=>+(/\d+/.exec(x.marks)||[5])[0];
const examOf=list=>list.flatMap(f=>(LES[f.id]?LES[f.id].exam:[]).map((x,i)=>({f,x,i,m:marksOf(x),q:x.q.replace(/^\s*Q\.?\s*/,''),key:f.id+'#'+i})));
const BAND={s:['Short (2 to 4 marks)',m=>m<=4],m:['Medium (5 to 7 marks)',m=>m>=5&&m<=7],l:['Long (8 to 10 marks)',m=>m>=8]};
const GENERIC=/^(example|solution|formulas?|note|conclusion|definition|diagram|given|answer|steps?|step \d+|merits|demerits|advantages|disadvantages|benefits|types|features|uses|and|or|not|the|yes|no|working|result|output|syntax|program|code|meaning|difference|comparison|explanation)$/i;
/* the bold words of the model answer are its key points; very short answers fall back to the lesson's key words */
function pointsOf(x){const d=document.createElement('template');d.innerHTML=x.x.a;const seen=new Set(),out=[];
  const add=t=>{t=t.replace(/\s+/g,' ').replace(/^[\s(\d.)]+(?=[A-Za-z])|[\s:.,;]+$/g,'').trim();const k=t.toLowerCase();if(!/[a-z]{2}/i.test(t)||t.length>70||GENERIC.test(t)||seen.has(k))return;seen.add(k);out.push(t);};
  d.content.querySelectorAll('b,strong').forEach(b=>add(b.textContent));
  if(out.length<3){const body=d.content.textContent.toLowerCase();(LES[x.f.id].terms||[]).forEach(t=>{const w=text(t[0]);if(body.includes(w.toLowerCase()))add(w);});}
  return out.slice(0,14);}
const stem=w=>w.replace(/^(.{4,}?)(ations?|ings?|ions?|ments?|ed|ers?|es|ly|e|s)$/,'$1');   /* minimise, minimising, minimised all match */
const wordsIn=t=>t.toLowerCase().match(/[a-z0-9]+/g)||[];
function mentions(ans,point){const have=wordsIn(ans).map(stem);const need=wordsIn(point).filter(w=>w.length>2&&!/^(the|and|for|with|from|are|its|into|that|this)$/.test(w));const n=need.length?need:wordsIn(point);return n.length>0&&n.every(w=>have.includes(stem(w)));}
function write(sc){
  const box=page('write',sc,'Writing the answer yourself is the best practice for a written exam. You can type here or use paper.');
  const pool=examOf(sc.list);let band=st.opt.band&&BAND[st.opt.band]?st.opt.band:'m';
  if(!pool.some(x=>BAND[band][1](x.m)))band=Object.keys(BAND).find(b=>pool.some(x=>BAND[b][1](x.m)));
  function menu(){close();focusOn(false);
    const want=[['s',5,'short'],['m',4,'medium'],['l',2,'long']].map(([b,n,w])=>[Math.min(n,new Set(pool.filter(x=>BAND[b][1](x.m)).map(x=>x.f.id)).size),w]).filter(x=>x[0]).map(x=>x.join(' '));
    box.innerHTML=`<div class="card"><h3 style="margin-top:0">One question</h3><fieldset class="opts"><legend>What length?</legend>${Object.keys(BAND).map(b=>{const n=pool.filter(x=>BAND[b][1](x.m)).length;return `<label class="tick"><input type="radio" name="band" value="${b}" ${b===band?'checked':''} ${n?'':'disabled'}> ${BAND[b][0]}, ${plural(n,'question')}</label>`;}).join('')}</fieldset><p class="acts"><button class="btn primary" id="one">Give me a question ${I('right',18)}</button></p></div>
    ${sc.f?'':`<div class="card"><h3 style="margin-top:0">A full question paper</h3><p class="lead">${want.join(', ').replace(/, ([^,]*)$/,' and $1')} questions from ${esc(sc.label)}. Print it, or write on paper and open each answer to check. This is practice, not the official Amity paper pattern.</p><p class="acts"><button class="btn" id="paper">Make a question paper</button></p></div>`}`;
    $$('input[name=band]').forEach(r=>r.onchange=()=>{band=st.opt.band=r.value;save();});
    $('#one').onclick=()=>one();if($('#paper'))$('#paper').onclick=paper;}
  let lastKey=null;
  function one(){close();focusOn(true);const c=pool.filter(x=>BAND[band][1](x.m)&&(x.key!==lastKey));
    const list=c.length?c:pool.filter(x=>BAND[band][1](x.m));
    /* never tried first, then the ones that need more work */
    const rank=x=>{const r=st.exam[x.key];return !r||r.r==null?0:r.r===2?2:1;};const best=Math.min(...list.map(rank));
    const x=shuffle(list.filter(y=>rank(y)===best))[0];lastKey=x.key;const rec=()=>st.exam[x.key]=st.exam[x.key]||{};let left=x.m*108;const old=(st.exam[x.key]||{}).t||'';
    box.innerHTML=`<div class="card"><p class="under" style="margin-top:0">${from(x.f)}</p><h3 class="eq">${x.q} <span class="mk">${x.m} marks</span></h3>
      <div class="runbar"><span>Suggested time: about ${Math.round(x.m*1.8)} minutes</span><button class="btn ghost small" id="tgo">${I('clock',16)} Start timer</button><b id="etime"></b></div>
      <textarea id="ans" rows="10" aria-label="Your answer" placeholder="Write your answer here, or on paper.">${esc(old)}</textarea>
      <p class="acts"><button class="btn primary" id="check">Check my answer</button><button class="btn ghost" id="other">Another question</button><button class="btn ghost" id="back">Change length</button></p><div id="model"></div></div>`;
    let ticking=null;$('#tgo').onclick=()=>{if(ticking)return;const until=Date.now()+left*1000;$('#tgo').hidden=true;const f=()=>{left=Math.max(0,Math.round((until-Date.now())/1000));$('#etime').textContent=clock(left);if(!left){ticking();toast('Time is up. Finish your line and check it.');}};ticking=every(f,500);f();};
    let sv;$('#ans').oninput=e=>{const v=e.target.value;clearTimeout(sv);sv=setTimeout(()=>{rec().t=v.slice(0,6000);save();},400);};
    leave.push(()=>{const a=$('#ans');if(a&&a.value!==old){rec().t=a.value.slice(0,6000);save();}});
    $('#other').onclick=one;$('#back').onclick=menu;
    $('#check').onclick=()=>{if(ticking)ticking();const a=$('#ans').value,pts=pointsOf(x),hit=pts.map(p=>mentions(a,p)),typed=a.trim().length>0;
      $('#model').innerHTML=`${pts.length?`<h4>Did you cover these points?</h4><p class="lead">${typed?`${hit.filter(Boolean).length} of ${pts.length} were found in what you typed. This only looks for the words, so tick any you wrote in another way.`:'Tick each point that is in your answer.'}</p><div class="points2">${pts.map((p,i)=>`<label class="tick"><input type="checkbox" ${hit[i]?'checked':''}> ${esc(p)}</label>`).join('')}</div>`:''}
        <h4>Model answer</h4><div class="exam"><div class="ans">${x.x.a}</div></div><h4>How did it go?</h4><p class="acts"><button class="btn ghost" data-r="0">Need to learn it</button><button class="btn ghost" data-r="1">Missed some points</button><button class="btn ghost" data-r="2">I can write this</button></p>`;
      $('#check').disabled=true;$('#model').scrollIntoView({block:'start'});
      $$('[data-r]').forEach(b=>b.onclick=()=>{rec().r=+b.dataset.r;bump(3);save();toast(+b.dataset.r===2?'Saved. Well done.':'Saved. This question will come back.');one();window.scrollTo(0,0);});};}
  function paper(){close();focusOn(true);const used=new Set();
    /* one question per lesson; long ones are picked first because fewer lessons have them */
    const pick=(b,n)=>{const r=[];for(const x of shuffle(pool)){if(r.length<n&&BAND[b][1](x.m)&&!used.has(x.f.id)){used.add(x.f.id);r.push(x);}}return r;};
    const secs=[['l',2],['m',4],['s',5]].map(([b,n])=>[b,pick(b,n)]).reverse().filter(s=>s[1].length);
    const all=secs.flatMap(s=>s[1]),tot=all.reduce((a,x)=>a+x.m,0);let n=0;
    box.innerHTML=`<div class="card paper"><h3 style="margin:0">Practice paper: ${esc(sc.label)}</h3><p class="lead">${tot} marks. Suggested time: about ${Math.round(tot*1.8/5)*5} minutes.</p>${secs.map(([b,l],i)=>`<h4>Section ${letter(i)}: ${BAND[b][0].split(' (')[0]} questions</h4>${l.map(x=>`<div class="pq"><p><b>${++n}.</b> ${x.q} <span class="mk">${x.m} marks</span></p><details><summary>Show answer</summary><div class="exam"><div class="ans">${x.x.a}</div></div><p class="under">${from(x.f)}</p></details></div>`).join('')}`).join('')}<p class="acts noprint"><button class="btn" id="print">${I('print',18)} Print the questions</button><button class="btn ghost" id="newp">New paper</button><button class="btn ghost" id="back">Back</button></p></div>`;
    $('#print').onclick=()=>window.print();$('#newp').onclick=()=>{paper();window.scrollTo(0,0);};$('#back').onclick=menu;}
  menu();}

/* ---------- revision sheet ---------- */
function sheet(sc){
  if(sc.f||!sc.sj||sc.mi==null){const l=st.last&&byId[st.last],sj=sc.sj||(l?l.subj:TREE[0]);sc=scopeOf([sj.key,String(sc.mi!=null?sc.mi:l&&l.subj===sj?l.mi:0)]);}
  const box=page('sheet',sc,'Every part of the module in book order: the idea, the key words and the line to remember.',true);
  const m=sc.sj.modules[sc.mi];
  box.innerHTML=`<p class="acts noprint"><button class="btn ghost" id="hide" aria-pressed="false">Hide the meanings</button><button class="btn ghost" id="print">${I('print',18)} Print</button></p><div class="card rsheet"><p class="eyebrow">${esc(sc.sj.name)}</p><h2>Module ${roman(m,sc.mi)}: ${esc(modTitle(m))}</h2>
  ${m.topics.map((t,ti)=>`<h3>${esc(t.num)} ${esc(t.name)}</h3>${sc.list.filter(f=>f.ti===ti).map(f=>{const L=LES[f.id];if(!L)return '';return `<section><h4><a href="${H(f.id)}">${esc(f.num)} ${esc(f.name)}</a></h4><p>${L.core}</p><dl>${(L.terms||[]).map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>${L.compare.rule?`<p class="rem"><b>Remember:</b> ${L.compare.rule}</p>`:''}</section>`;}).join('')}`).join('')}</div>`;
  const sh=$('.rsheet');
  $('#hide').onclick=e=>{const on=sh.classList.toggle('cover');e.target.textContent=on?'Show the meanings':'Hide the meanings';e.target.setAttribute('aria-pressed',on);sh.querySelectorAll('dd').forEach(d=>{d.classList.remove('peek');if(on){d.tabIndex=0;d.setAttribute('role','button');}else{d.removeAttribute('tabindex');d.removeAttribute('role');}});if(on)toast('Say the meaning, then tap it to check.');};
  sh.onclick=e=>{const d=e.target.closest('dd');if(d&&sh.classList.contains('cover'))d.classList.toggle('peek');};
  sh.onkeydown=e=>{if(e.target.tagName==='DD'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.click();}};
  $('#print').onclick=()=>window.print();}

/* ---------- exam planner ---------- */
const parseDay=s=>{const p=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return p?dayNo(new Date(+p[1],p[2]-1,+p[3])):null;};
/* finish the lessons in the first four fifths of the days and keep the rest for revision.
   The first revision day is fixed when the date is set, so it does not slide towards the exam. */
const revStart=(d,t0)=>d-(d>t0?Math.max(1,Math.round((d-t0)/5)):0);
function planFor(sj){const d=parseDay(st.plan[sj.key]);if(d==null)return null;const all=flat.filter(f=>f.subj===sj&&LES[f.id]),t0=dayNo();
  const madeToday=all.filter(f=>st.done[f.id]&&dayNo(new Date(st.done[f.id]))===t0).length,todo=all.filter(f=>!st.done[f.id]);
  const days=d-t0,rs=st.plan[sj.key+':rev']||revStart(d,t0);
  const late=t0>=rs,rev=late?0:d-rs,learn=Math.max(1,late?days:rs-t0);   /* late: share what is left over all the days left */
  const goal=Math.ceil((todo.length+madeToday)/learn);
  return {sj,days,rev,left:todo.length,goal,today:days>0?todo.slice(0,Math.max(0,goal-madeToday)):[],madeToday};}
function plan(){
  const box=page('plan',null,'Add your exam dates. The planner shares the lessons over the days you have and keeps the last days free for revision.');
  function draw(){const ps=TREE.map(planFor);const on=ps.filter(Boolean).filter(p=>p.days>=0).sort((a,b)=>a.days-b.days);
    const due=cardStats(flat).due,miss=mistakeList(flat).length;
    const say=p=>{if(!p)return 'No date yet';if(p.days<0)return 'This exam is over';const w=p.days===0?'Exam is today':p.days===1?'Exam is tomorrow':p.days+' days left';if(!p.left)return w+'. All lessons studied, so revise now.';return w+'. '+plural(p.left,'lesson')+' left'+(p.days?`, about ${p.goal} a day${p.rev?`, then ${plural(p.rev,'day')} to revise`:''}.`:'.');};
    box.innerHTML=`<div class="card"><h3 style="margin-top:0">Exam dates</h3>${TREE.map((sj,i)=>`<div class="pdate" style="--subj:${HEX[sj.key]}"><label for="d-${sj.key}"><b>${esc(sj.name)}</b><small>${say(ps[i])}</small></label><input type="date" id="d-${sj.key}" data-s="${sj.key}" value="${esc(st.plan[sj.key]||'')}"></div>`).join('')}</div>
    <div class="card"><h3 style="margin-top:0">Today</h3>${on.length||due||miss?`<ul class="plain today">${due?`<li><a href="#cards">Review ${plural(due,'flash card')}</a></li>`:''}${miss?`<li><a href="#mistakes">Fix ${plural(miss,'mistake')}</a></li>`:''}${on.map(p=>`<li style="--subj:${HEX[p.sj.key]}"><b>${esc(SHORT[p.sj.key])}</b> ${p.today.length?`<span>${plural(p.today.length,'lesson')}${p.madeToday?` more (${p.madeToday} done today)`:''}</span><ol>${p.today.slice(0,6).map(f=>`<li><a href="${H(f.id)}">${esc(f.num)} ${esc(f.name)}</a></li>`).join('')}</ol>${p.today.length>6?`<small>and ${p.today.length-6} more after these</small>`:''}`:!p.left||p.days===0?`<span>Revise: <a href="${link('sheet',p.sj.key+'/0')}">revision sheets</a>, <a href="${link('test',p.sj.key)}">practice test</a></span>`:`<span>Done for today. ${plural(p.madeToday,'lesson')} studied.</span>`}</li>`).join('')}</ul>`:'<p class="lead" style="margin:0">Add an exam date above and your list for today will show here.</p>'}</div>`;
    $$('input[type=date]').forEach(i=>i.onchange=()=>{const k=i.dataset.s,d=parseDay(i.value);if(d!=null){st.plan[k]=i.value;st.plan[k+':rev']=revStart(d,dayNo());}else{delete st.plan[k];delete st.plan[k+':rev'];}save();draw();});}
  draw();}

/* ---------- list of tools + blocks used on other pages ---------- */
function status(k){if(k==='cards'){const d=cardStats(flat).due;return d?d+' to review today':'';}if(k==='mistakes'){const n=mistakeList(flat).length;return n?n+' to fix':'';}
  if(k==='plan'){const p=TREE.map(planFor).filter(p=>p&&p.days>=0).sort((a,b)=>a.days-b.days)[0];return p?SHORT[p.sj.key]+' exam '+(p.days===0?'is today':p.days===1?'is tomorrow':'in '+p.days+' days'):'';}return '';}
const grid=()=>`<div class="tools">${TOOLS.map(([k,ic,n,d])=>{const s=status(k);return `<a class="tcard" href="#${k}"><span class="tic">${I(ic,24)}</span><span><b>${n}</b><small>${d}</small>${s?`<em>${esc(s)}</em>`:''}</span></a>`;}).join('')}</div>`;
function index(){setSubj(null);crumbs([['Home','#'],['Study tools',null]]);
  main.innerHTML=`<section class="mhead"><h1>Study tools</h1><p class="lead" style="margin:0">Use these after a lesson, and again before the exam. Every card and question comes from your lessons.</p></section>${grid()}`;}
const row=(path,ks)=>`<div class="toolrow">${ks.map(k=>{const t=TOOLS.find(x=>x[0]===k);return `<a class="btn ghost" href="${link(k,path)}">${I(t[1],18)} ${t[2]}</a>`;}).join('')}</div>`;

const PAGES={cards,match,test,write,mistakes,sheet,plan};
return {
  open(raw){close();if(raw==='tools'){index();return true;}const p=raw.split('/');if(!Object.prototype.hasOwnProperty.call(PAGES,p[0]))return false;PAGES[p[0]](scopeOf(p.slice(1)));return true;},
  homeBlock:()=>`<div class="h2row" style="margin-top:34px"><h2>Study tools</h2><span>made from your lessons</span></div>${grid()}`,
  row,
  missed:(id,i)=>missed(id+'#'+i,true)
};
};
