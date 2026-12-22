/* App: home > subject > module > topic drill-down, step-by-step lessons, search, progress (localStorage). */
(function(){
const {h,esc}=window.UI;const A=window.ART;const I=A.icon;
const KEY='bca-sem3-study.v1';
const COL={gc:'var(--gc)',java:'var(--java)',net:'var(--net)',dbms:'var(--dbms)',stats:'var(--stats)'};
const HEX={gc:'#3f8f5b',java:'#c8553d',net:'#2f6fb0',dbms:'#7a4fa0',stats:'#b07d12'};
const TINT={gc:'#e4efe1',java:'#f8e6dc',net:'#e0eaf4',dbms:'#ece4f2',stats:'#f6ecd2'};
const SHORT={gc:'Green Computing',java:'Java',net:'Networks',dbms:'DBMS',stats:'Statistics'};
let st;try{st=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){st={};}
['done','quiz','open','log','seen','pos'].forEach(k=>st[k]=st[k]||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};
const LES=window.LESSONS||{};
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const bump=n=>{const t=today();st.log[t]=(st.log[t]||0)+(n||1);};

/* ---------- data ---------- */
const flat=[];
TREE.forEach(s=>s.modules.forEach((m,mi)=>m.topics.forEach((t,ti)=>t.subs.forEach(x=>flat.push(Object.assign({},x,{subj:s,mod:m,mi,top:t,ti}))))));
const byId={},bySlug={};flat.forEach((f,k)=>{f.k=k;byId[f.id]=f;let sl=f.id.replace(/[^a-z0-9]+/gi,'-').replace(/-+$/,'');while(bySlug[sl])sl+='-x';f.slug=sl;bySlug[sl]=f;});
const H=id=>'#'+byId[id].slug;
const ready=id=>!!LES[id];
const readyList=flat.filter(f=>ready(f.id));
const subjOf=k=>TREE.find(s=>s.key===k);
const roman=(m,mi)=>{const r=/Module\s+([IVXL]+)/i.exec(m.name);return r?r[1]:String(mi+1);};
const modTitle=m=>m.name.replace(/^Module\s+[IVXL0-9]+\s*[:.\-–]?\s*/i,'')||m.name;
const count=list=>({n:list.length,r:list.filter(f=>ready(f.id)).length,d:list.filter(f=>st.done[f.id]).length});
const doneCount=()=>Object.keys(st.done).filter(k=>byId[k]).length;
const plural=(n,w)=>n+' '+w+(n===1?'':'s');

const $=s=>document.querySelector(s);
const main=$('#main'),crumbsEl=$('#crumbs');
$('#logoArt').innerHTML=A.ILL.logo;
$('#openSearch').innerHTML=I('search',18)+'<span>Search</span>';$('#closeSearch').innerHTML=I('close',18);$('#sIco').innerHTML=I('search',22);

function setSubj(k){document.documentElement.style.setProperty('--subj',k?COL[k]:'var(--ink)');document.documentElement.style.setProperty('--tint',k?TINT[k]:'#efe6d4');}
function crumbs(parts){crumbsEl.innerHTML=parts.map((p,i)=>(i?'<span class="sep">/</span>':'')+(p[1]?`<a href="${p[1]}">${esc(p[0])}</a>`:`<span>${esc(p[0])}</span>`)).join('');}
function updateTop(){$('#prog').innerHTML=`Studied <b>${doneCount()}</b><span class="lbl"> of ${flat.length}</span>`;}

/* ---------- small effects ---------- */
function animateBars(root){root.querySelectorAll('.bar i[data-w]').forEach(b=>{if(RM){b.style.width=b.dataset.w+'%';return;}requestAnimationFrame(()=>requestAnimationFrame(()=>b.style.width=b.dataset.w+'%'));});}
const bar=(pct)=>`<div class="bar"><i data-w="${Math.max(pct?3:0,Math.min(100,pct))}"></i></div>`;
let toastT;function toast(msg){const t=$('#toast');t.innerHTML=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2600);}
function confetti(){if(RM)return;const cv=$('#confetti'),cx=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
  const cols=['#f2c14e','#3f8f5b','#c8553d','#2f6fb0','#7a4fa0','#25232d'];
  const ps=Array.from({length:90},()=>({x:innerWidth/2+(Math.random()-.5)*160,y:innerHeight*.6,vx:(Math.random()-.5)*13,vy:-Math.random()*15-6,s:Math.random()*7+4,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[Math.random()*cols.length|0]}));
  const t0=performance.now();(function fr(t){const el=t-t0;cx.clearRect(0,0,cv.width,cv.height);ps.forEach(p=>{p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.max(0,1-el/1700);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore();});if(el<1700)requestAnimationFrame(fr);else cx.clearRect(0,0,cv.width,cv.height);})(t0);}
/* swap the few emoji that live inside lesson text for line icons */
function deEmoji(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{A.EMO_RX.lastIndex=0;return n.parentNode&&!n.parentNode.closest('svg,.emo,textarea,option')&&A.EMO_RX.test(n.nodeValue)?1:3;}});
  const list=[];while(w.nextNode())list.push(w.currentNode);
  list.forEach(n=>{const span=document.createElement('span');span.innerHTML=esc(n.nodeValue).replace(A.EMO_RX,(m,e)=>'<span class="emo">'+I(A.EMO[e],17)+'</span>');n.replaceWith(...span.childNodes);});}
new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&!n.closest('svg'))deEmoji(n);else if(n.nodeType===3&&n.parentNode&&!n.parentNode.closest('svg,.emo')){A.EMO_RX.lastIndex=0;if(A.EMO_RX.test(n.nodeValue))deEmoji(n.parentNode);}}));}).observe(main,{childList:true,subtree:true});

/* ---------- study tools (tools.js) ---------- */
const TL=window.TOOLS({A,I,h,esc,flat,byId,bySlug,LES,st,save,bump,H,SHORT,HEX,TINT,roman,modTitle,setSubj,crumbs,main,toast,confetti,plural,subjOf});
$('#openTools').innerHTML=I('cards',18)+'<span>Tools</span>';

/* ---------- routing ---------- */
let cur=null;
function route(){
  const raw=decodeURIComponent(location.hash.slice(1));
  main.classList.remove('enter');void main.offsetWidth;if(!RM)main.classList.add('enter');
  let m;
  if(TL.open(raw))cur=null;
  else if((m=/^map-(\w+?)(?:-(\d+))?$/.exec(raw))&&subjOf(m[1])){cur=null;mindMap(subjOf(m[1]),m[2]!=null&&subjOf(m[1]).modules[+m[2]]?+m[2]:null);}
  else if((m=/^s-(\w+)$/.exec(raw))&&subjOf(m[1])){cur=null;subjectPage(subjOf(m[1]));}
  else if((m=/^m-(\w+)-(\d+)$/.exec(raw))&&subjOf(m[1])&&subjOf(m[1]).modules[+m[2]]){cur=null;modulePage(subjOf(m[1]),+m[2]);}
  else{const f=bySlug[raw]||byId[raw.replace(/^\//,'')];
    if(f){cur=f.id;st.last=f.id;save();lessonPage(f);}else{cur=null;home();}}
  window.scrollTo(0,0);main.focus({preventScroll:true});animateBars(main);deEmoji(main);
}
window.addEventListener('hashchange',route);

/* ---------- home ---------- */
function home(){setSubj(null);crumbs([]);
  const last=st.last&&byId[st.last];const d=doneCount();
  let s=`<section class="hello"><div><h1>What shall we study today?</h1><p>Pick a subject. It opens into modules, then topics, then short lessons you go through one small step at a time.</p></div></section>`;
  if(last){const L=LES[last.id];const pos=st.pos[last.id]||0;
    s+=`<a class="resume" href="${H(last.id)}"><div class="t"><small>Pick up where you left off · ${esc(SHORT[last.subj.key])}${L&&!st.done[last.id]?' · step '+(pos+1)+' of 8':''}</small><b>${esc(last.num)} ${esc(last.name)}</b></div><span class="go">${I('right',22)}</span></a>`;}
  s+=`<div class="h2row"><h2>Your subjects</h2><span>${d} of ${flat.length} studied · ${readyList.length} lessons ready</span></div><div class="subjects">`;
  TREE.forEach(sj=>{const c=count(flat.filter(f=>f.subj===sj));
    s+=`<a class="scard" href="#s-${sj.key}" style="--subj:${HEX[sj.key]};--tint:${TINT[sj.key]}"><div class="pic">${A.ILL[sj.key]||''}</div><div class="body"><h3>${esc(sj.name)}</h3><div class="meta">${sj.code} · ${sj.modules.length} modules · ${plural(c.r,'lesson')} ready</div>
    <div class="foot">${bar(100*c.d/c.n)}<span>${c.d}/${c.n}</span></div></div></a>`;});
  s+='</div>'+TL.homeBlock();
  const gaps=flat.filter(f=>f.note).map(f=>`<li><a href="${H(f.id)}">${esc(f.subj.name)} ${esc(f.num)}</a>: ${esc(f.note)}</li>`)
    .concat(TREE.flatMap(t=>t.modules.filter(m=>m.note).map(m=>`<li>${esc(t.name)} ${esc(m.name)}: ${esc(m.note)}</li>`)))
    .concat(TREE.flatMap(t=>t.modules.flatMap(m=>m.topics.filter(x=>x.note).map(x=>`<li>${esc(t.name)} ${esc(x.num)} ${esc(x.name)}: ${esc(x.note)}</li>`))))
    .concat(TREE.flatMap(t=>(t.notes||[]).map(n=>`<li>${esc(t.name)}: ${esc(n)}</li>`)));
  if(gaps.length)s+=`<details class="notes"><summary>Notes about the books (${gaps.length} places to check)</summary><ul>${gaps.join('')}</ul></details>`;
  main.innerHTML=s;}

/* ---------- subject ---------- */
function subjectPage(sj){setSubj(sj.key);crumbs([['Home','#'],[SHORT[sj.key],null]]);
  const all=flat.filter(f=>f.subj===sj),c=count(all);
  let s=`<section class="shead"><div><p class="eyebrow">${sj.code}</p><h1>${esc(sj.name)}</h1><p class="lead">${sj.modules.length} modules · ${c.n} subtopics · ${plural(c.r,'lesson')} ready · ${c.d} studied</p><p><a class="btn" href="#map-${sj.key}">See the whole subject as a mind map ${I('right',18)}</a></p>${TL.row(sj.key,['cards','test','write'])}</div><div class="pic">${A.ILL[sj.key]}</div></section><div class="mods">`;
  sj.modules.forEach((m,mi)=>{const mc=count(all.filter(f=>f.mod===m));
    s+=`<a class="mod" href="#m-${sj.key}-${mi}"><div class="rn">${roman(m,mi)}</div><div><h3>${esc(modTitle(m))}${m.note?' <span class="flag">check title</span>':''}</h3><div class="meta">${plural(m.topics.length,'topic')} · ${mc.n} subtopics${mc.r?` · <span class="ready">${plural(mc.r,'lesson')} ready</span>`:''}</div>${bar(100*mc.d/mc.n)}</div><span class="arrow">${I('right',22)}</span></a>`;});
  main.innerHTML=s+'</div>';}

/* ---------- module ---------- */
function subRow(f){const cls=st.done[f.id]?'done':ready(f.id)?'ready':'pending';
  const lab=st.done[f.id]?'Studied':ready(f.id)?(st.pos[f.id]?'Continue':'Start')+' →':'Coming soon';
  return `<li><a class="sub ${cls}" data-id="${f.id}" href="${H(f.id)}"><span class="dot">${st.done[f.id]?I('check',14):''}</span><span class="n">${esc(f.num)}</span><span class="nm">${esc(f.name)}${f.note?' <span class="flag">· check book</span>':''}</span><span class="lab">${lab}</span></a></li>`;}
function modulePage(sj,mi){setSubj(sj.key);const m=sj.modules[mi];
  crumbs([['Home','#'],[SHORT[sj.key],'#s-'+sj.key],['Module '+roman(m,mi),null]]);
  const all=flat.filter(f=>f.subj===sj&&f.mi===mi),c=count(all);
  const okey='mod:'+sj.key+mi;let open=st.open[okey];
  if(open==null){const l=st.last&&byId[st.last];open=l&&l.subj===sj&&l.mi===mi?l.ti:Math.max(0,m.topics.findIndex(t=>t.subs.some(x=>!st.done[x.id])));}
  let s=`<section class="mhead"><p class="eyebrow">${esc(sj.name)} · Module ${roman(m,mi)}</p><h1>${esc(modTitle(m))}</h1><p class="lead" style="margin:0">${plural(m.topics.length,'topic')} · ${c.n} subtopics · ${plural(c.r,'lesson')} ready. Open a topic to see its parts.</p><p style="margin:12px 0 0"><a class="btn ghost" href="#map-${sj.key}-${mi}">Mind map of this module</a></p>${TL.row(sj.key+'/'+mi,['cards','match','test','write','sheet'])}</section><div class="topics">`;
  m.topics.forEach((t,ti)=>{const tc=count(all.filter(f=>f.ti===ti));
    s+=`<div class="topic${ti===open?' open':''}" data-ti="${ti}"><button aria-expanded="${ti===open}"><span class="tn">${esc(t.num)}</span><span><h3>${esc(t.name)}</h3><span class="meta">${plural(tc.n,'part')}${tc.r?' · '+tc.r+' ready':''}${tc.d?' · '+tc.d+' studied':''}</span></span><span class="chev">${I('down',22)}</span></button>
    <div class="subs"><div><ol>${flat.filter(f=>f.subj===sj&&f.mi===mi&&f.ti===ti).map(subRow).join('')}</ol></div></div></div>`;});
  s+='</div>';
  const pm=sj.modules[mi-1],nm=sj.modules[mi+1];
  s+=`<div class="pager">${pm?`<a class="btn ghost" href="#m-${sj.key}-${mi-1}">${I('left',18)} Module ${roman(pm,mi-1)}</a>`:'<span></span>'}${nm?`<a class="btn" href="#m-${sj.key}-${mi+1}">Module ${roman(nm,mi+1)} ${I('right',18)}</a>`:`<a class="btn ghost" href="#s-${sj.key}">All modules</a>`}</div>`;
  main.innerHTML=s;
  main.querySelectorAll('.topic>button').forEach(b=>b.onclick=()=>{const tp=b.parentNode,on=!tp.classList.contains('open');
    main.querySelectorAll('.topic.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded',false);});
    tp.classList.toggle('open',on);b.setAttribute('aria-expanded',on);st.open[okey]=on?+tp.dataset.ti:-1;save();
    if(on)setTimeout(()=>{const r=tp.getBoundingClientRect();if(r.top<70)tp.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});},360);});
}

/* ---------- lesson ---------- */
const short=s=>s.length>34?s.slice(0,32)+'…':s;
function navBtns(f){const p=flat[f.k-1],n=flat[f.k+1];
  return `<div class="navbtns">${p?`<a class="btn ghost" href="${H(p.id)}">${I('left',18)} ${esc(p.num)} ${esc(short(p.name))}</a>`:'<span></span>'}${n?`<a class="btn primary" href="${H(n.id)}">${esc(n.num)} ${esc(short(n.name))} ${I('right',18)}</a>`:''}</div>`;}
function lessonCrumbs(f){crumbs([['Home','#'],[SHORT[f.subj.key],'#s-'+f.subj.key],['Module '+roman(f.mod,f.mi),'#m-'+f.subj.key+'-'+f.mi],[f.num,null]]);}
function lessonPage(f){setSubj(f.subj.key);lessonCrumbs(f);if(LES[f.id])showLesson(f);else pending(f);}

function pending(f){
  const nx=flat[f.k+1];
  main.innerHTML=`<div class="lhead lesson-head"><p class="eyebrow">${esc(f.subj.name)} · ${esc(f.top.num)} ${esc(f.top.name)}</p><h2>${esc(f.num)} ${esc(f.name)}</h2></div>
  <div class="card pend"><div class="pic">${A.ILL.pending}</div><h3 style="margin:6px 0 0;font-size:22px">This lesson is still being written</h3>
  <p class="lead">This part is in your ${esc(f.subj.name)} book, but its step-by-step lesson has not been written yet. Lessons are being written in book order, one number after another, so nothing is skipped.</p>
  ${f.note?`<p class="flag">Book note: ${esc(f.note)}</p>`:''}
  <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn ghost" href="#m-${f.subj.key}-${f.mi}">Back to Module ${roman(f.mod,f.mi)}</a>${nx?`<a class="btn primary" href="${H(nx.id)}">Next in the book: ${esc(nx.num)} ${esc(short(nx.name))} ${I('right',18)}</a>`:''}</p></div>${navBtns(f)}`;}

const cap1=t=>{t=String(t);const m=/^((?:<[^>]+>)*)(.)/.exec(t);return m?m[1]+m[2].toUpperCase()+t.slice(m[0].length):t;};
/* split a paragraph of lesson HTML into sentences (not inside tags, not after e.g./i.e./vs.) */
function splitPoints(html){const out=[];let buf='',depth=0;
  for(let i=0;i<html.length;i++){const c=html[i];buf+=c;if(c==='<')depth++;else if(c==='>')depth--;
    if(depth===0&&(c==='.'||c==='?'||c==='!')&&/\s/.test(html[i+1]||'')){const tail=buf.slice(-6).toLowerCase();
      if(/(e\.g\.|i\.e\.|vs\.|etc\.|\b[a-z]\.)$/.test(tail)&&!/etc\.$/.test(tail))continue;
      let j=i+1;while(/\s/.test(html[j]||''))j++;const nx=html.slice(j,j+12);
      if(/^(<[^>]+>)*[A-Z0-9"“(]/.test(nx)){out.push(buf.trim());buf='';i=j-1;}}}
  if(buf.trim())out.push(buf.trim());return out.length>1&&out.length<=12?out:[html];}
const STEPS=[['a0','bulb','Big idea'],['a1','link','Analogy'],['a2','play','Watch it'],['a3','sliders','Try it'],['a4','pencil','Example'],['a5','scales','Compare'],['a6','question','Quiz'],['a7','flag','Finish']];
let go=null;
function mountSim(where,spec){if(!spec)return null;const holder=h('div');where.appendChild(holder);return window.SIMS[spec.sim](holder,spec);}
function stepBox(i,title,lead){const [id,ic,name]=STEPS[i];const d=h('section',{class:'card step sec',id,'aria-label':name});
  d.innerHTML=`<div class="sh"><span class="badge">${I(ic,24)}</span><div><small>Step ${i+1} of ${STEPS.length} · ${name}</small><h3>${title}</h3></div></div>${lead?'<p class="lead">'+lead+'</p>':''}`;return d;}

function showLesson(f){
  const id=f.id,L=LES[id];
  main.innerHTML='';
  const head=h('div',{class:'lhead lesson-head'});
  head.innerHTML=`<p class="eyebrow">${esc(f.subj.name)} · ${esc(f.top.num)} ${esc(f.top.name)}</p><h2>${esc(f.num)} ${esc(f.name)}</h2><div class="meta">${st.done[id]?`<span class="chip" style="color:var(--ok);background:var(--okbg)">${I('check',14)} Studied</span>`:''}${L.source?`<span class="chip">${I('book',14)} ${L.source}</span>`:''}${f.note?`<span class="chip">Book note: ${esc(f.note)}</span>`:''}</div>`;
  main.appendChild(head);
  const tabs=h('div',{class:'tabs',role:'tablist'});const tL=h('button',{class:'on',role:'tab'},I('book',17)+' Learn it');const tE=h('button',{role:'tab'},I('exam',17)+' Exam answer');tabs.append(tL,tE);main.appendChild(tabs);
  const learn=h('div'),exam=h('div',{class:'exam'});exam.style.display='none';main.append(learn,exam);
  const sw=isE=>{learn.style.display=isE?'none':'';exam.style.display=isE?'':'none';tL.classList.toggle('on',!isE);tE.classList.toggle('on',isE);};
  tL.onclick=()=>sw(false);tE.onclick=()=>sw(true);

  const track=h('div',{class:'track',role:'tablist','aria-label':'Lesson steps'});
  track.innerHTML=STEPS.map((s,i)=>`<button role="tab" aria-label="Step ${i+1}: ${s[2]}"><i></i><span>${s[2]}</span></button>`).join('');
  learn.appendChild(track);
  const stage=h('div',{class:'stage'});learn.appendChild(stage);
  const seen=new Set(st.seen[id]||[]);const boxes=[];

  // 0 big idea
  const pts=splitPoints(L.core);const s0=stepBox(0,pts.length>1?'The idea in '+pts.length+' short points':'The idea in one line');
  s0.insertAdjacentHTML('beforeend',pts.length>1?'<ol class="points">'+pts.map((p,i)=>`<li style="animation-delay:${i*90}ms">${p}</li>`).join('')+'</ol>':'<div class="bigidea">'+L.core+'</div>');
  if(L.terms&&L.terms.length){s0.insertAdjacentHTML('beforeend','<p class="lead" style="margin:18px 0 4px">Key words. Say the meaning out loud, then tap a card to check.</p>');const fc=h('div',{class:'fcards'});
    L.terms.forEach(t=>{const b=h('button',{class:'fc','aria-label':'Flashcard: '+String(t[0]).replace(/<[^>]+>/g,'')});b.innerHTML=`<div class="in"><div class="f">${t[0]}<small>tap to flip</small></div><div class="b">${t[1]}</div></div>`;b.onclick=()=>b.classList.toggle('flip');fc.appendChild(b);});s0.appendChild(fc);}
  boxes.push(s0);
  // 1 analogy
  const s1=stepBox(1,cap1(L.analogy.title));s1.insertAdjacentHTML('beforeend',L.analogy.story+(L.analogy.map?'<table class="t mapping"><tr><th>In everyday life</th><th>In the topic</th></tr>'+L.analogy.map.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table>':'')+(L.analogy.limit?'<p class="note"><b>Where the comparison stops working:</b> '+L.analogy.limit+'</p>':''));boxes.push(s1);
  // 2 watch
  const s2=stepBox(2,'Watch it happen',L.watch.intro);boxes.push(s2);
  // 3 try
  const s3=stepBox(3,'Change it yourself',L.tryit.intro);boxes.push(s3);
  // 4 example
  const s4=stepBox(4,cap1(L.example.title));s4.insertAdjacentHTML('beforeend',L.example.html);boxes.push(s4);
  // 5 compare
  const s5=stepBox(5,cap1(L.compare.title),L.compare.intro);boxes.push(s5);
  // 6 quiz
  const s6=stepBox(6,'Check yourself','One question at a time. A wrong answer tells you exactly what you missed.');boxes.push(s6);
  // 7 finish
  const s7=stepBox(7,'You reached the end');boxes.push(s7);
  boxes.forEach(b=>stage.appendChild(b));
  mountSim(s2,L.watch);mountSim(s3,L.tryit);if(L.tryit.after)s3.insertAdjacentHTML('beforeend','<div class="note why">'+L.tryit.after+'</div>');
  renderCompare(s5,L.compare);renderQuiz(s6,L.quiz,id,()=>go(7));
  s7.querySelector('.sh').style.display='none';
  const fin=h('div',{class:'finish'});
  fin.innerHTML=`<div class="pic">${A.ILL.done}</div><h3>Nice, that is the whole lesson</h3><p class="lead" style="margin:0 auto;max-width:520px">Mark it studied so it shows as done in your notebook, then read the short exam answer once.</p><div class="acts"></div>`;
  const db=h('button',{class:'btn'});const ex=h('button',{class:'btn ghost'},I('exam',18)+' Read the exam answer');
  const lab=()=>{db.innerHTML=st.done[id]?I('check',18)+' Marked as studied (tap to undo)':'Mark this subtopic as studied';db.className='btn'+(st.done[id]?' done':' subj');};lab();
  db.onclick=()=>{if(st.done[id])delete st.done[id];else{st.done[id]=Date.now();bump(2);confetti();toast('Saved. '+esc(f.num)+' is marked as studied.');}save();lab();updateTop();};
  ex.onclick=()=>{sw(true);window.scrollTo({top:0,behavior:RM?'auto':'smooth'});};
  fin.querySelector('.acts').append(db,ex);s7.appendChild(fin);fin.insertAdjacentHTML('beforeend','<p class="lead" style="margin:20px 0 0">Make it stick:</p>'+TL.row('l/'+f.slug,['cards','match','write']));s7.insertAdjacentHTML('beforeend',navBtns(f));

  // step footers
  boxes.forEach((b,i)=>{if(i===7)return;const ft=h('div',{class:'foot'});
    ft.innerHTML=`${i?`<button class="btn ghost" data-go="${i-1}">${I('left',18)} Back</button>`:`<a class="btn ghost" href="#m-${f.subj.key}-${f.mi}">${I('left',18)} Topics</a>`}<span class="hint">Tip: use ← → keys</span><button class="btn primary" data-go="${i+1}">Next: ${STEPS[i+1][2]} ${I('right',18)}</button>`;b.appendChild(ft);});
  stage.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{go(+b.dataset.go);scrollToTrack();});
  track.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>go(i));
  function scrollToTrack(){const r=track.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.5)window.scrollTo({top:window.scrollY+r.top-80,behavior:RM?'auto':'smooth'});}

  let curStep=-1;
  go=function(i){i=Math.max(0,Math.min(7,i));const back=i<curStep;
    boxes.forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('back',k===i&&back);});
    if(!seen.has(STEPS[i][0])){seen.add(STEPS[i][0]);st.seen[id]=[...seen];bump(1);}
    track.querySelectorAll('button').forEach((b,k)=>{b.classList.toggle('cur',k===i);b.classList.toggle('seen',seen.has(STEPS[k][0]));b.setAttribute('aria-selected',k===i);});
    track.dataset.cur='Step '+(i+1)+' of 8 · '+STEPS[i][2];
    curStep=i;st.pos[id]=i;save();sw(false);};
  let start=st.pos[id]||0;if(start>=7&&st.done[id])start=0;
  go(start);

  let e=`<div class="card"><p class="eyebrow">What I can write in the exam</p><h3 style="margin:0 0 14px;font-size:24px">${esc(f.num)} ${esc(f.name)}</h3>`;
  L.exam.forEach(x=>{e+=`<div class="ans"><h4>${x.q}<span class="marks">${x.marks}</span></h4>${x.a}</div>`;});
  exam.innerHTML=e+'</div>'+navBtns(f);
  if(location.search.includes('exam'))sw(true);
}

function renderCompare(el,c){
  const tg=h('div',{class:'cmp-toggle'});el.appendChild(tg);
  const grid=h('div',{class:'cmp-grid'});el.appendChild(grid);
  const what=h('div',{class:'note why cmp-what'});el.appendChild(what);
  const cards=c.items.map((it,k)=>{const d=h('div',{class:'cmp-card'});d.innerHTML='<h4>'+it.label+'</h4>'+it.html;grid.appendChild(d);d.onclick=()=>pick(k);return d;});
  const btns=c.items.map((it,k)=>{const b=h('button',null,(c.toggleLabels?c.toggleLabels[k]:it.label));b.onclick=()=>pick(k);tg.appendChild(b);return b;});
  let sim=null;if(c.sim){const sh=h('div',{class:'cmp-sim'});el.appendChild(sh);sim=window.SIMS[c.sim.sim](sh,c.sim);}
  function pick(k){cards.forEach((d,i)=>d.classList.toggle('on',i===k));btns.forEach((b,i)=>b.classList.toggle('on',i===k));what.innerHTML='<b>What the highlighted change does:</b> '+c.items[k].effect;
    if(!RM)[what,...cards[k].querySelectorAll('mark.d')].forEach(m=>{m.style.animation='none';void m.offsetWidth;m.style.animation='pop .45s';});
    if(sim&&sim.setVariant)sim.setVariant(k);}
  pick(0);
  if(c.rule)el.insertAdjacentHTML('beforeend','<p class="note"><b>Remember:</b> '+c.rule+'</p>');
}

function renderQuiz(el,qs,id,onEnd){
  const head=h('div',{class:'qhead'});const dots=h('div',{class:'qdots'});const lab=h('span');head.append(dots,lab);el.appendChild(head);
  const box=h('div',{class:'quiz'});el.appendChild(box);const score=h('p',{class:'score'});
  const res=st.quiz[id]||{};const first={};let cur=0;const qEls=[];
  qs.forEach((qq,qi)=>{const d=h('div',{class:'qq'});d.innerHTML='<p class="q">'+qq.q+'</p>';box.appendChild(d);qEls.push(d);
    const fb=h('div',{class:'fb'});
    const order=qq.options.map((o,k)=>k).sort(()=>Math.random()-.5);
    order.forEach((oi,pos)=>{const b=h('button',{class:'opt'});b.innerHTML=String.fromCharCode(65+pos)+'. '+qq.options[oi];d.appendChild(b);
      b.onclick=()=>{d.querySelectorAll('.opt').forEach(x=>x.classList.remove('right','wrong'));void b.offsetWidth;const ok=oi===qq.answer;b.classList.add(ok?'right':'wrong');
        if(first[qi]==null){first[qi]=ok;if(!ok)TL.missed(id,qi);}
        fb.className='fb '+(ok?'ok':'no');
        fb.innerHTML=ok?'✔ Correct. '+qq.explain:'✘ Not quite. <b>What you missed:</b> '+((qq.miss&&qq.miss[oi])||'')+' <br>Try again: think about '+(qq.hint||'the big idea')+'.';
        if(ok){const nb=h('button',{class:'btn primary qnext'},qi<qs.length-1?'Next question '+I('right',18):'Finish the lesson '+I('right',18));nb.onclick=()=>qi<qs.length-1?show(qi+1):onEnd();fb.appendChild(h('div',null,'')).appendChild(nb);}
        res[qi]=ok;st.quiz[id]=res;bump(1);save();upd(true);};});
    d.appendChild(fb);});
  qs.forEach((q,qi)=>{const b=h('button',{'aria-label':'Question '+(qi+1),style:'border:0;padding:0;background:none;display:flex'},'<i></i>');b.onclick=()=>show(qi);dots.appendChild(b);});
  box.appendChild(score);
  function show(i){cur=i;qEls.forEach((d,k)=>d.classList.toggle('on',k===i));lab.textContent='Question '+(i+1)+' of '+qs.length;paint();}
  function paint(){dots.querySelectorAll('i').forEach((d,k)=>{d.className=(res[k]?'ok':'')+(k===cur?' cur':'');});}
  let celebrated=false;
  function upd(live){const n=Object.values(res).filter(Boolean).length;paint();
    score.textContent=Object.keys(res).length?n+' of '+qs.length+' answered correctly so far.':'';
    if(live&&n===qs.length&&!celebrated){celebrated=true;const f1=Object.values(first).filter(Boolean).length;toast('All '+qs.length+' correct'+(Object.keys(first).length===qs.length?' ('+f1+' on the first try)':'')+'.');}}
  show(0);upd(false);
}

/* ---------- mind map: subject > modules > topics > parts, in book order ---------- */
const MMC=['#3f8f5b','#2f6fb0','#c8553d','#7a4fa0','#b07d12','#0b7285'];
function wrapTxt(t,n){const w=String(t).split(/\s+/),out=[];let l='';w.forEach(x=>{if((l+' '+x).trim().length>n&&l){out.push(l);l=x;}else l=(l+' '+x).trim();});if(l)out.push(l);if(out.length>3){out.length=3;out[2]=out[2].replace(/.{0,2}$/,'…');}return out;}
function keyIdea(id){const L=LES[id];if(!L||!L.core)return '';const d=document.createElement('div');d.innerHTML=L.core;let t=d.textContent.replace(/\s+/g,' ').trim();const m=/^(.{40,260}?[.!?])\s/.exec(t+' ');return m?m[1]:t.slice(0,240)+(t.length>240?'…':'');}
function mindMap(sj,focus){setSubj(sj.key);crumbs([['Home','#'],[SHORT[sj.key],'#s-'+sj.key],['Mind map',null]]);
  const open=new Set();if(focus!=null){open.add('m'+focus);sj.modules[focus].topics.forEach((t,ti)=>open.add('t'+focus+'-'+ti));}else sj.modules.forEach((m,mi)=>open.add('m'+mi));
  const last=st.last&&byId[st.last]&&byId[st.last].subj===sj?st.last:null;
  main.innerHTML=`<section class="mhead"><p class="eyebrow">${esc(sj.name)} · ${sj.code}</p><h1>Mind map</h1><p class="lead" style="margin:0">The whole subject on one page, in book order. Tap a module or topic to open or close it. Tap a part to see its key idea and open its lesson.</p></section>
  <div class="mmbar"><div class="chips">${sj.modules.map((m,mi)=>`<button data-m="${mi}" class="${focus===mi?'on':''}">Module ${roman(m,mi)}</button>`).join('')}<button data-m="all" class="${focus==null?'on':''}">All modules</button></div>
  <div class="acts"><button class="btn ghost" id="mmAll">Open everything</button><button class="btn ghost" id="mmNone">Close all</button></div></div>
  <div class="mm" id="mm"><svg id="mmsvg"></svg><div class="mmpop" id="mmpop" hidden></div></div>
  <p class="mmlegend"><span class="lg done"></span> studied <span class="lg"></span> not yet${last?' <span class="lg here"></span> where you left off':''}</p>`;
  const svg=document.getElementById('mmsvg'),box=document.getElementById('mm'),pop=document.getElementById('mmpop');
  const NS='http://www.w3.org/2000/svg';const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;};
  const gE=mk('g',{}),gN=mk('g',{});svg.append(gE,gN);
  const COLX=[8,166,390,656],WID=[146,208,250,282];
  /* build the tree */
  const root={key:'r',lv:0,lines:wrapTxt(sj.name,16),kids:[]};
  sj.modules.forEach((m,mi)=>{if(focus!=null&&mi!==focus)return;const M={key:'m'+mi,lv:1,c:MMC[mi%MMC.length],lines:wrapTxt('Module '+roman(m,mi)+': '+modTitle(m),24),kids:[],mi};root.kids.push(M);
    m.topics.forEach((t,ti)=>{const T={key:'t'+mi+'-'+ti,lv:2,c:M.c,lines:wrapTxt(t.num+' '+t.name,29),kids:[]};M.kids.push(T);
      t.subs.forEach(x=>T.kids.push({key:x.id,lv:3,c:M.c,id:x.id,lines:wrapTxt(x.num+' '+x.name,33),kids:[]}));});});
  const els=new Map();
  function layout(){let y=16;const pos=[];
    function hgt(n){return 16+n.lines.length*17;}
    function place(n,parent){n.h=hgt(n);n.x=COLX[n.lv];n.w=WID[n.lv];const showKids=n.lv===0||open.has(n.key);
      if(showKids&&n.kids.length){n.kids.forEach(k=>place(k,n));const a=n.kids[0],b=n.kids[n.kids.length-1];n.cy=(a.cy+b.cy)/2;}
      else{n.cy=y+n.h/2;y+=n.h+(n.lv===3?8:14);}
      pos.push(n);n.vis=true;n.parent=parent;}
    place(root,null);return {pos,H:y+10};}
  function nodeEl(n){let o=els.get(n.key);if(o)return o;
    const g=mk('g',{class:'mmn lv'+n.lv+(n.id&&st.done[n.id]?' done':'')+(n.id&&n.id===last?' here':''),tabindex:0,role:'button'});
    const r=mk('rect',{x:0,y:0,width:n.w,rx:n.lv===3?9:12});if(n.lv>0){r.style.stroke=n.c;if(n.lv===1)r.style.fill=n.c;}
    g.appendChild(r);n.lines.forEach((l,k)=>{const t=mk('text',{x:n.lv===3?30:14,y:8+17*(k+1)-4});t.textContent=l;g.appendChild(t);});
    if(n.lv===3){const c=mk('circle',{cx:15,cy:0,r:6,class:'st'});g.appendChild(c);}
    if(n.kids.length&&n.lv>0){const b=mk('text',{class:'cnt',x:n.w-12,y:0,'text-anchor':'end'});g.appendChild(b);}
    gN.appendChild(g);o={g,r};els.set(n.key,o);
    const act=()=>{if(n.lv===3)showPop(n);else if(n.lv>0){open.has(n.key)?open.delete(n.key):open.add(n.key);draw();}};
    g.addEventListener('click',act);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act();}});
    return o;}
  const edges=new Map();
  function draw(){const {pos,H}=layout();const keep=new Set(pos.map(n=>n.key));
    svg.setAttribute('viewBox',`0 0 ${COLX[3]+WID[3]+16} ${H}`);svg.style.height=H+'px';svg.style.width=(COLX[3]+WID[3]+16)+'px';
    pos.forEach(n=>{const o=nodeEl(n);const nx=n.x,ny=n.cy-n.h/2;
      if(!o.placed&&n.parent){const p=n.parent;o.g.style.transition='none';o.g.style.transform=`translate(${p.x}px,${p.cy-n.h/2}px)`;o.g.style.opacity=0;void o.g.getBoundingClientRect();o.g.style.transition='';}
      o.placed=true;o.r.setAttribute('height',n.h);o.g.querySelectorAll('circle.st').forEach(c=>c.setAttribute('cy',n.h/2));
      const cnt=o.g.querySelector('.cnt');if(cnt){cnt.setAttribute('y',n.h/2+5);cnt.textContent=open.has(n.key)?'−':'+'+n.kids.length;}
      requestAnimationFrame(()=>{o.g.style.transform=`translate(${nx}px,${ny}px)`;o.g.style.opacity=1;});});
    els.forEach((o,k)=>{if(!keep.has(k)){o.g.style.opacity=0;o.placed=false;setTimeout(()=>{if(!o.placed){o.g.remove();els.delete(k);}},420);}});
    /* branches */
    const ek=new Set();
    pos.forEach(n=>{if(!n.parent)return;const p=n.parent;const k=n.key;ek.add(k);const x1=p.x+p.w,y1=p.cy,x2=n.x,y2=n.cy,mx=(x1+x2)/2;
      const d=`M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;let e=edges.get(k);
      if(!e){e=mk('path',{class:'mme',d:`M${x1} ${y1}C${x1} ${y1} ${x1} ${y1} ${x1} ${y1}`});e.style.stroke=n.c;e.style.strokeWidth=n.lv===1?5:n.lv===2?3:2;gE.appendChild(e);edges.set(k,e);void e.getBoundingClientRect();}
      requestAnimationFrame(()=>e.setAttribute('d',d));});
    edges.forEach((e,k)=>{if(!ek.has(k)){e.remove();edges.delete(k);}});}
  function showPop(n){const f=byId[n.id];const idea=keyIdea(n.id);
    pop.hidden=false;pop.style.setProperty('--c',n.c);
    pop.innerHTML=`<button class="x" aria-label="Close">${I('close',18)}</button><small>${esc(f.top.num)} ${esc(f.top.name)}</small><h3>${esc(f.num)} ${esc(f.name)}</h3>${idea?`<p><b>Key idea:</b> ${esc(idea)}</p>`:''}<p class="mmst">${st.done[f.id]?I('check',16)+' Studied':'Not studied yet'}</p><a class="btn primary" href="${H(f.id)}">Open lesson ${I('right',18)}</a>`;
    pop.querySelector('.x').onclick=()=>pop.hidden=true;}
  main.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{location.hash=b.dataset.m==='all'?'map-'+sj.key:'map-'+sj.key+'-'+b.dataset.m;});
  document.getElementById('mmAll').onclick=()=>{root.kids.forEach(M=>{open.add(M.key);M.kids.forEach(T=>open.add(T.key));});draw();};
  document.getElementById('mmNone').onclick=()=>{open.clear();draw();};
  draw();
  if(last){setTimeout(()=>{const o=els.get(last);if(o){const r=o.g.getBoundingClientRect(),b=box.getBoundingClientRect();box.scrollTop+=r.top-b.top-b.height/2;}},500);}
}

/* ---------- search ---------- */
const sp=$('#search'),q=$('#q'),onlyReady=$('#onlyReady'),results=$('#results');
function openSearch(){sp.classList.add('open');q.focus();runSearch();}
function closeSearch(){sp.classList.remove('open');}
$('#openSearch').onclick=openSearch;$('#closeSearch').onclick=closeSearch;sp.onclick=e=>{if(e.target===sp)closeSearch();};
function runSearch(){const term=q.value.trim().toLowerCase(),only=onlyReady.checked;
  let list=flat.filter(f=>{if(only&&!ready(f.id))return false;if(!term)return only||ready(f.id);const t=(f.num+' '+f.name+' '+f.top.name+' '+f.subj.name).toLowerCase();return t.includes(term)||term.split(/\s+/).every(w=>t.includes(w));});
  const n=list.length;list=list.slice(0,500);
  const rx=term?new RegExp('('+term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'):null;
  results.innerHTML=list.length?list.map(f=>`<a class="${st.done[f.id]?'done':ready(f.id)?'ready':''}" style="--c:${HEX[f.subj.key]}" data-id="${f.id}" href="${H(f.id)}"><span class="dot"></span><span><b>${esc(f.num)}</b> ${rx?esc(f.name).replace(rx,'<mark>$1</mark>'):esc(f.name)}<small>${esc(f.subj.name)} · ${st.done[f.id]?'studied':ready(f.id)?'lesson ready':'coming soon'}</small></span></a>`).join(''):'<div class="empty">Nothing matches. Try a shorter word.</div>';
  results.querySelectorAll('a').forEach(a=>a.onclick=closeSearch);
  $('#searchInfo').textContent=term||only?n+' found':'Ready lessons';}
q.addEventListener('input',runSearch);onlyReady.addEventListener('change',runSearch);

document.addEventListener('keydown',e=>{const tag=document.activeElement.tagName;const typing=/input|textarea|select/i.test(tag);
  if(e.key==='Escape')closeSearch();
  else if(e.key==='/'&&!typing){e.preventDefault();openSearch();}
  else if(!typing&&!sp.classList.contains('open')&&cur&&LES[cur]&&go&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){const t=document.querySelector('.track .cur');if(!t)return;const i=[...t.parentNode.children].indexOf(t);go(i+(e.key==='ArrowRight'?1:-1));}});

updateTop();route();
window.__app={flat,byId,bySlug,st,H,go:i=>go&&go(i)};
})();
