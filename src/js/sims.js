/* Simulation engines. Each SIMS[name](el, params) builds an interactive visual inside el
   and may return {setVariant(i)} so a Compare panel can drive it. Everything runs offline. */
(function(){
const NS='http://www.w3.org/2000/svg';
const S={};
function h(tag,attrs,html){const e=document.createElement(tag);if(attrs)for(const k in attrs){if(k==='class')e.className=attrs[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),attrs[k]);else e.setAttribute(k,attrs[k]);}if(html!=null)e.innerHTML=html;return e;}
function sv(tag,attrs,text){const e=document.createElementNS(NS,tag);if(attrs)for(const k in attrs)e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;return e;}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.UI={h,sv,esc};

/* ---------- playback controls shared by every sequence ---------- */
function player(el,n,render,opt){
  opt=opt||{};let i=0,timer=null,speed=1;
  const bar=h('div',{class:'player'});
  const bFirst=h('button',{title:'Restart','aria-label':'Restart'},'⏮');
  const bPrev=h('button',{title:'Previous step','aria-label':'Previous step'},'◀');
  const bPlay=h('button',{class:'play'},'▶ Play');
  const bNext=h('button',{title:'Next step','aria-label':'Next step'},'▶|');
  const rng=h('input',{type:'range',min:0,max:Math.max(0,n-1),value:0,'aria-label':'Step'});
  const sp=h('select',{'aria-label':'Speed'},'<option value="1.6">Slow</option><option value="1" selected>Normal</option><option value="0.6">Fast</option>');
  const ctr=h('span',{class:'ctr'});
  bar.append(bFirst,bPrev,bPlay,bNext,rng,sp,ctr);el.appendChild(bar);
  function show(k,fromPlay){i=Math.max(0,Math.min(n-1,k));rng.value=i;ctr.textContent='Step '+(i+1)+'/'+n;bPrev.disabled=i===0;bNext.disabled=i===n-1;render(i,!!fromPlay);}
  function stop(){clearTimeout(timer);timer=null;bPlay.textContent=i>=n-1?'↻ Replay':'▶ Play';}
  function tick(){if(i>=n-1){stop();return;}show(i+1,true);timer=setTimeout(tick,(opt.dwell||2600)*speed);}
  bPlay.onclick=()=>{if(timer){stop();return;}if(i>=n-1)show(0,true);bPlay.textContent='⏸ Pause';timer=setTimeout(tick,(opt.dwell||2600)*speed*0.6);};
  bFirst.onclick=()=>{stop();show(0);};bPrev.onclick=()=>{stop();show(i-1);};bNext.onclick=()=>{stop();show(i+1);};
  rng.oninput=()=>{stop();show(+rng.value);};sp.onchange=()=>{speed=+sp.value;};
  show(0);
  return {show,stop,get i(){return i;},reset(m){stop();n=m;rng.max=Math.max(0,n-1);show(0);},el:bar,
    play(){if(!timer)bPlay.onclick();}};
}
S.player=player;

/* ---------- FLOW: animated diagram with moving tokens, captions and per-step info ---------- */
S.flow=function(el,p){
  const W=p.w||760,H=p.h||320,box=h('div',{class:'sim'});el.appendChild(box);
  const svg=sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':p.alt||'Animated diagram'});box.appendChild(svg);
  const cap=h('div',{class:'cap'});box.appendChild(cap);
  const info=h('div',{class:'info'});info.style.display='none';box.appendChild(info);
  const N={};const uid=Math.random().toString(36).slice(2,7);const defs=sv('defs');defs.innerHTML='<marker id="arw'+uid+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8892a6"/></marker>';const gE=sv('g'),gTr=sv('g'),gN=sv('g'),gT=sv('g');svg.append(defs,gE,gTr,gN,gT);
  (p.groups||[]).forEach(g=>{const r=sv('rect',{x:g.x,y:g.y,width:g.w,height:g.h,rx:14,fill:g.fill||'#f1f4fb',stroke:'#d7dcea','stroke-dasharray':'5 4'});gE.appendChild(r);if(g.label)gE.appendChild(sv('text',{x:g.x+10,y:g.y+18,'font-size':12,fill:'#5b6475','font-weight':700},g.label));});
  p.nodes.forEach(n=>{
    const g=sv('g',{class:'node'}),w=n.w||110,hh=n.h||52;
    let shape;
    if(n.shape==='circle')shape=sv('circle',{cx:n.x,cy:n.y,r:w/2});
    else shape=sv('rect',{x:n.x-w/2,y:n.y-hh/2,width:w,height:hh,rx:n.shape==='pill'?hh/2:10});
    if(n.fill)shape.style.fill=n.fill;
    g.appendChild(shape);
    const hasIco=!!n.icon;
    if(hasIco){const key=window.ART&&window.ART.EMO[n.icon.replace(/\uFE0F/g,'')];
      if(key){const gi=sv('g',{class:'icog',transform:'translate('+(n.x-12)+','+(n.y-(n.sub?12:8)-12)+')',fill:'none',stroke:'#2b2a33','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round'});gi.innerHTML=window.ART.P[key];g.appendChild(gi);}
      else g.appendChild(sv('text',{x:n.x,y:n.y-(n.sub?12:8),class:'ico'},n.icon));}
    const lab=sv('text',{x:n.x,y:n.y+(hasIco?(n.sub?8:14):(n.sub?-7:0))},n.label);g.appendChild(lab);
    const sub=sv('text',{x:n.x,y:n.y+(hasIco?22:10),class:'sub'},n.sub||'');g.appendChild(sub);
    gN.appendChild(g);N[n.id]={g,shape,lab,sub,n};
  });
  const E=(p.edges||[]).map(e=>{const a=N[e[0]].n,b=N[e[1]].n;const l=sv('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'edge'});if(e[3])l.setAttribute('stroke-dasharray','6 5');gE.appendChild(l);let t=null;if(e[2]){t=sv('text',{x:(a.x+b.x)/2,y:(a.y+b.y)/2-6,class:'elabel'},e[2]);gE.appendChild(t);}return{l,t,key:e[0]+'>'+e[1],at:e.at};});
  let raf=0;
  function tokens(list,animate){
    cancelAnimationFrame(raf);gT.innerHTML='';
    if(!list)return;list=Array.isArray(list)?list:[list];
    const items=list.map(tk=>{const g=sv('g',{class:'tok'});const tw=Math.max(34,(tk.label||'').length*7+16);
      const r=sv('rect',{x:-tw/2,y:-11,width:tw,height:22,rx:11});if(tk.color)r.style.fill=tk.color;g.append(r,sv('text',{x:0,y:1},tk.label||''));gT.appendChild(g);
      const a=N[tk.from].n,b=N[tk.to||tk.from].n;return{g,a,b,off:tk.off||0};});
    const t0=performance.now(),D=animate?950:0;
    const fr=now=>{const k=D?Math.min(1,(now-t0)/D):1,e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      items.forEach(it=>it.g.setAttribute('transform',`translate(${it.a.x+(it.b.x-it.a.x)*e},${it.a.y+(it.b.y-it.a.y)*e-(it.off)})`));
      if(k<1)raf=requestAnimationFrame(fr);};raf=requestAnimationFrame(fr);
  }
  function render(i,anim){
    const st=p.steps[i];
    // cumulative label overrides
    p.nodes.forEach(n=>{const o=N[n.id];o.lab.textContent=n.label;o.sub.textContent=n.sub||'';o.shape.style.fill=n.fill||'';});
    for(let k=0;k<=i;k++){const s=p.steps[k].set;if(s)for(const id in s){const o=N[id],v=s[id];if(v.label!=null)o.lab.textContent=v.label;if(v.sub!=null)o.sub.textContent=v.sub;if(v.fill!=null)o.shape.style.fill=v.fill;}}
    p.nodes.forEach(n=>{const o=N[n.id];o.g.setAttribute('class','node'+((st.hi||[]).includes(n.id)?' hi':'')+((st.dim||[]).includes(n.id)?' dim':'')+((n.at||0)>i?' gone':''));});
    E.forEach(e=>{const [x,y]=e.key.split('>');const g=(e.at||0)>i||(N[x].n.at||0)>i||(N[y].n.at||0)>i;e.l.setAttribute('class','edge'+((st.hiE||[]).includes(e.key)?' hi':'')+(g?' gone':''));if(e.t)e.t.style.opacity=g?0:1;});
    gTr.innerHTML='';if(p.trail){for(let k=0;k<i;k++){const t=p.steps[k].token;if(!t||Array.isArray(t)||!t.to||t.to===t.from)continue;const A=N[t.from].n,B=N[t.to].n;gTr.appendChild(sv('line',{x1:A.x,y1:A.y,x2:B.x,y2:B.y,stroke:t.color||'#8892a6','stroke-width':2,'marker-end':'url(#arw'+uid+')',opacity:.75}));gTr.appendChild(sv('text',{x:(A.x+B.x)/2,y:(A.y+B.y)/2-5,'font-size':11.5,'text-anchor':'middle',fill:t.color||'#5b6475','font-weight':700},t.label));}}
    tokens(st.token,anim||p.alwaysAnimate);
    cap.innerHTML=st.caption||'';
    if(st.info){info.style.display='';info.innerHTML='<b class="ttl">'+st.info[0]+'</b>'+st.info[1];}else info.style.display='none';
    if(st.token&&!anim)tokens(st.token,true);
  }
  /* --- video feel: a camera that glides to what the caption talks about, and dots that flow along active arrows --- */
  const RMf=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  let vb=[0,0,W,H],camRaf=0;
  function camTarget(i){const st=p.steps[i];if(p.camera===false||st.cam==='all')return [0,0,W,H];
    if(Array.isArray(st.cam))return st.cam;
    const ids=new Set((st.hi||[]).filter(id=>N[id]&&!((N[id].n.at||0)>i)));
    (Array.isArray(st.token)?st.token:st.token?[st.token]:[]).forEach(t=>{if(N[t.from])ids.add(t.from);if(t.to&&N[t.to])ids.add(t.to);});
    if(!ids.size)return [0,0,W,H];
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;ids.forEach(id=>{const n=N[id].n,w=(n.shape==='circle'?n.w:n.w)||110,hh=n.shape==='circle'?w:(n.h||52);x0=Math.min(x0,n.x-w/2);x1=Math.max(x1,n.x+w/2);y0=Math.min(y0,n.y-hh/2);y1=Math.max(y1,n.y+hh/2);});
    const pad=60;x0-=pad;x1+=pad;y0-=pad;y1+=pad;
    const fit=()=>{let w=Math.max(x1-x0,(y1-y0)*W/H,W*(p.minZoom||0.66));const hh=w*H/W;let cx=(x0+x1)/2-w/2,cy=(y0+y1)/2-hh/2;cx=Math.max(0,Math.min(W-w,cx));cy=Math.max(0,Math.min(H-hh,cy));return [cx,cy,w,hh];};
    let v=fit();
    /* never cut a box in half: grow the view until every box it touches is fully inside */
    for(let it=0;it<4&&v[2]<=W*0.9;it++){let grew=false;p.nodes.forEach(n=>{if((n.at||0)>i)return;const w=n.w||110,hh=n.shape==='circle'?w:(n.h||52),a=n.x-w/2,b=n.y-hh/2,c=n.x+w/2,d=n.y+hh/2;
      const touch=c>v[0]&&a<v[0]+v[2]&&d>v[1]&&b<v[1]+v[3],inside=a>=v[0]+4&&c<=v[0]+v[2]-4&&b>=v[1]+4&&d<=v[1]+v[3]-4;
      if(touch&&!inside){x0=Math.min(x0,a-24);x1=Math.max(x1,c+24);y0=Math.min(y0,b-24);y1=Math.max(y1,d+24);grew=true;}});if(!grew)break;v=fit();}
    if(v[2]>W*0.9)return [0,0,W,H];return v;}
  function camTo(i,anim){cancelAnimationFrame(camRaf);const a=vb.slice(),b=camTarget(i);
    if(!anim||RMf){vb=b;svg.setAttribute('viewBox',b.join(' '));return;}
    const t0=performance.now(),D=1100;const fr=now=>{const k=Math.min(1,(now-t0)/D),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;vb=a.map((v,j)=>v+(b[j]-v)*e);svg.setAttribute('viewBox',vb.join(' '));if(k<1)camRaf=requestAnimationFrame(fr);};camRaf=requestAnimationFrame(fr);}
  const gP=sv('g',{class:'flowdots'});svg.insertBefore(gP,gN);let dotsRaf=0,curI=0;
  function dots(){cancelAnimationFrame(dotsRaf);gP.innerHTML='';if(RMf)return;const st=p.steps[curI];
    const list=(st.hiE||[]).map(k=>k.split('>')).filter(([a,b])=>N[a]&&N[b]);if(!list.length)return;
    const items=[];list.forEach(([a,b])=>{for(let k=0;k<3;k++){const c=sv('circle',{r:4.5,class:'fdot'});gP.appendChild(c);items.push({c,a:N[a].n,b:N[b].n,k});}});
    const fr=now=>{if(!svg.isConnected)return;const T=now/1000;items.forEach(it=>{const ph=(T/1.7+it.k/3)%1;it.c.setAttribute('cx',it.a.x+(it.b.x-it.a.x)*ph);it.c.setAttribute('cy',it.a.y+(it.b.y-it.a.y)*ph);it.c.style.opacity=Math.min(1,Math.min(ph,1-ph)*5);});dotsRaf=requestAnimationFrame(fr);};dotsRaf=requestAnimationFrame(fr);}
  const render0=render;
  function render2(i,anim){render0(i,anim);curI=i;camTo(i,true);dots();
    const st=p.steps[i];(Array.isArray(st.token)?st.token:st.token?[st.token]:[]).forEach(t=>{const o=N[t.to||t.from];if(!o)return;setTimeout(()=>{o.g.classList.add('bump');setTimeout(()=>o.g.classList.remove('bump'),500);},950);});}
  S.player(box,p.steps.length,render2,{dwell:p.dwell,texts:p.steps.map(s=>{const d=document.createElement('div');d.innerHTML=s.caption||'';return d.textContent.replace(/\s+/g,' ').trim();}),clickStage:svg});
  camTo(0,false);
};

/* ---------- TRACE: step through code, watch stack variables and heap objects change ---------- */
const COLORS=['#d9480f','#1c64f2','#2b8a3e','#7048e8','#c2255c','#0b7285'];
S.trace=function(el,p){
  const box=h('div',{class:'sim'});el.appendChild(box);
  const grid=h('div',{class:'trace'});box.appendChild(grid);
  const code=h('div',{class:'codecol'});grid.appendChild(code);
  const lines=p.code.map((c,k)=>{const d=h('div',{class:'ln'});d.innerHTML='<i>'+(k+1)+'</i>'+esc(c);code.appendChild(d);return d;});
  const mem=h('div',{class:'mem'});grid.appendChild(mem);
  const con=h('div',{class:'console'});grid.appendChild(con);
  const cap=h('div',{class:'cap'});box.appendChild(cap);
  // cumulative states
  const states=[];let vars={},heap={},out='';const order=[];
  p.steps.forEach(s=>{vars=Object.assign({},vars);heap=JSON.parse(JSON.stringify(heap));
    if(s.vars)for(const k in s.vars){if(s.vars[k]===null)delete vars[k];else vars[k]=s.vars[k];}
    if(s.heap)for(const id in s.heap){if(s.heap[id]===null){delete heap[id];continue;}if(!heap[id]){heap[id]={cls:s.heap[id].cls,f:{}};order.push(id);}if(s.heap[id].f)Object.assign(heap[id].f,s.heap[id].f);if(s.heap[id].cls)heap[id].cls=s.heap[id].cls;}
    if(s.out)out+=s.out+'\n';states.push({vars,heap,out,line:s.line,note:s.note,ex:s.ex});});
  const color=id=>COLORS[order.indexOf(id)%COLORS.length];
  function render(i){
    const st=states[i],pr=states[i-1];
    lines.forEach((l,k)=>l.classList.toggle('cur',k===st.line));
    const cur=lines[st.line];if(cur){const top=cur.offsetTop-code.clientHeight/2;code.scrollTo({top:Math.max(0,top),behavior:'smooth'});}
    let html='<h5>'+(p.stackTitle||'Stack (variables in main)')+'</h5>';
    const vk=Object.keys(st.vars);if(!vk.length)html+='<div class="var" style="color:#888">(empty)</div>';
    vk.forEach(k=>{const v=st.vars[k];const ch=!pr||JSON.stringify(pr.vars[k])!==JSON.stringify(v);
      const val=(v&&v.ref)?'<span class="ref" style="background:'+color(v.ref)+'">→ '+esc(st.heap[v.ref]?st.heap[v.ref].cls:'?')+'#'+(order.indexOf(v.ref)+1)+'</span>':esc(v);
      html+='<div class="var'+(ch?' flash':'')+'"><span class="nm">'+esc(k)+'</span> = '+val+'</div>';});
    html+='<h5>'+(p.heapTitle||'Heap (objects)')+'</h5>';
    const hk=Object.keys(st.heap);if(!hk.length)html+='<div class="var" style="color:#888">(no objects yet)</div>';
    hk.forEach(id=>{const o=st.heap[id],c=color(id);const isNew=!pr||!pr.heap[id];
      html+='<div class="obj" style="border-color:'+c+(isNew?'':';animation:none')+'"><div class="oh" style="background:'+c+'">'+esc(o.cls)+'#'+(order.indexOf(id)+1)+'</div>';
      for(const f in o.f){const ch=pr&&pr.heap[id]&&pr.heap[id].f[f]!==o.f[f];html+='<div class="f'+(ch?' flash':'')+'"><span>'+esc(f)+'</span><b>'+esc(o.f[f])+'</b></div>';}
      html+='</div>';});
    if(st.ex)html+='<div class="var" style="background:#ffe3e3;border-color:#ffa8a8"><span class="nm">⚠ '+esc(st.ex)+'</span></div>';
    mem.innerHTML=html;con.textContent=st.out;cap.innerHTML=st.note||'';
  }
  S.player(box,states.length,render,{dwell:p.dwell||3000,texts:states.map(x=>{const d=document.createElement('div');d.innerHTML=x.note||'';return d.textContent.replace(/\s+/g,' ').trim();})});
};

/* ---------- MODEL: sliders / toggles -> live outputs, bars and a picture ---------- */
S.model=function(el,p){
  const box=h('div',{class:'sim'});el.appendChild(box);
  const grid=h('div',{class:'model'});box.appendChild(grid);
  const vis=h('div',{class:'vis'});const ctl=h('div',{class:'ctl'});grid.append(vis,ctl);
  const outs=h('div',{class:'outs'});box.appendChild(outs);
  const why=h('div',{class:'cap'});box.appendChild(why);
  if(p.assumptions){const d=h('details',{class:'assump'});d.open=p.assumptionsOpen!==false;d.innerHTML='<summary>Model assumptions (simplified for learning)</summary><ul>'+p.assumptions.map(a=>'<li>'+a+'</li>').join('')+'</ul>';box.appendChild(d);}
  const v={},base={};
  p.inputs.forEach(inp=>{const d=h('div',{class:'in'});
    if(inp.type==='select'){d.innerHTML='<label>'+inp.label+'</label>';const s=h('select');inp.options.forEach((o,k)=>{const op=h('option',{value:k},o);s.appendChild(op);});s.value=inp.value||0;v[inp.id]=+s.value;s.onchange=()=>{v[inp.id]=+s.value;upd(inp.id);};d.appendChild(s);}
    else if(inp.type==='toggle'){const lb=h('label',{class:'tg'});const c=h('input',{type:'checkbox'});c.checked=!!inp.value;v[inp.id]=c.checked;c.onchange=()=>{v[inp.id]=c.checked;upd(inp.id);};lb.append(c,h('span',null,inp.label));d.appendChild(lb);}
    else{const lb=h('label');const o=h('output');lb.innerHTML='<span>'+inp.label+'</span>';lb.appendChild(o);const r=h('input',{type:'range',min:inp.min,max:inp.max,step:inp.step||1,value:inp.value,'aria-label':inp.label.replace(/<[^>]+>/g,'')});v[inp.id]=+inp.value;
      const fmt=()=>o.textContent=(inp.fmt?inp.fmt(v[inp.id]):v[inp.id])+(inp.unit?' '+inp.unit:'');fmt();r.oninput=()=>{v[inp.id]=+r.value;fmt();upd(inp.id);};d.append(lb,r);}
    ctl.appendChild(d);});
  Object.assign(base,v);
  const rb=h('button',{class:'btn'},'↺ Reset');rb.style.marginTop='4px';rb.onclick=()=>{box.remove();S.model(el,p);};ctl.appendChild(rb);
  let first=null;
  function upd(changed){const r=p.compute(v,changed);if(!first)first=r;
    vis.innerHTML=r.svg||'';
    outs.innerHTML=(r.outs||[]).map((o,k)=>{let d='';const f0=first.outs&&first.outs[k];if(f0&&typeof o[1]==='number'&&typeof f0[1]==='number'&&f0[1]!==0&&o[1]!==f0[1]){const pc=(o[1]-f0[1])/Math.abs(f0[1])*100;d='<em class="'+(pc>0?(o[3]==='good'?'down':'up'):(o[3]==='good'?'up':'down'))+'">'+(pc>0?'▲':'▼')+Math.abs(pc).toFixed(0)+'%</em>';}
      return '<div class="out"><span>'+o[0]+'</span><b>'+(typeof o[1]==='number'?o[1].toLocaleString('en-IN',{maximumFractionDigits:o[4]!=null?o[4]:1}):o[1])+'</b> '+(o[2]||'')+d+'</div>';}).join('');
    why.innerHTML=r.note||'';}
  upd(null);
};
/* small helper: horizontal bars as svg */
S.bars=function(items,o){o=o||{};const W=o.w||520,bh=26,gap=12,H=items.length*(bh+gap)+20;const mx=o.max||Math.max(...items.map(i=>i.value),1);const CM={good:'#3f8f5b',bad:'#c8553d'};let s=`<svg viewBox="0 0 ${W} ${H}">`;
  items.forEach((it,k)=>{const y=10+k*(bh+gap),w=Math.max(2,(W-260)*it.value/mx);s+=`<text x="0" y="${y+bh/2+4}" font-size="13" fill="#1d2433">${esc(it.label)}</text><rect x="150" y="${y}" width="${W-260}" height="${bh}" rx="6" fill="#eef1f7"/><rect x="150" y="${y}" width="${w}" height="${bh}" rx="6" fill="${CM[it.color]||it.color||'#2f6fb0'}" style="transition:width .3s"/><text x="${150+w+6}" y="${y+bh/2+4}" font-size="12.5" font-weight="700" fill="#1d2433">${esc(it.text!=null?it.text:it.value)}</text>`;});
  return s+'</svg>';};

/* ---------- BUCKETS: sort scenario cards into categories, then check ---------- */
S.buckets=function(el,p){
  const box=h('div',{class:'sim'});el.appendChild(box);
  const pool=h('div',{class:'bk-items'});const row=h('div',{class:'bk-row'});box.append(pool,row);
  const cap=h('div',{class:'cap'},p.prompt||'Tap a card, then tap the box it belongs to. Then press <b>Check</b>.');box.appendChild(cap);
  const ctl=h('div',{class:'player'});const chk=h('button',{class:'play'},'Check');const rs=h('button',null,'↺ Reset');ctl.append(chk,rs);box.appendChild(ctl);
  let sel=null;const place={};const items=p.items.map((it,k)=>({...it,k})).sort(()=>Math.random()-.5);
  const bks=p.buckets.map((b,bi)=>{const d=h('div',{class:'bk'});d.innerHTML='<h6>'+b+'</h6>';d.onclick=e=>{if(sel==null)return;place[sel]=bi;sel=null;draw();};row.appendChild(d);return d;});
  function chip(it,checked){const b=h('button',{class:'bk-item'+(sel===it.k?' sel':'')});b.innerHTML=it.text;
    if(checked){const ok=place[it.k]===it.bucket;b.classList.add(ok?'right':'wrong');b.innerHTML+='<div class="bk-why">'+(ok?'✔ ':'✘ Belongs in <b>'+p.buckets[it.bucket]+'</b>. ')+(it.why||'')+'</div>';}
    b.onclick=e=>{e.stopPropagation();sel=sel===it.k?null:it.k;draw();};return b;}
  function draw(checked){pool.innerHTML='';bks.forEach(b=>{b.querySelectorAll('.bk-item').forEach(x=>x.remove());b.classList.toggle('target',sel!=null);});
    items.forEach(it=>{const c=chip(it,checked);if(place[it.k]==null)pool.appendChild(c);else bks[place[it.k]].appendChild(c);});
    if(!items.some(it=>place[it.k]==null)&&!checked)cap.innerHTML='All placed. Press <b>Check</b>.';}
  chk.onclick=()=>{const n=items.filter(it=>place[it.k]===it.bucket).length;draw(true);cap.innerHTML='<b>'+n+' / '+items.length+' correct.</b> '+(n===items.length?'Great sorting.':'Read the red cards: each says why it belongs elsewhere. Move them and check again.');};
  rs.onclick=()=>{for(const k in place)delete place[k];sel=null;draw();cap.innerHTML=p.prompt||'Tap a card, then tap the box it belongs to.';};
  draw();
};

/* ---------- JOIN: two tables, animated row matching, switch join type ---------- */
S.join=function(el,p){
  const box=h('div',{class:'sim join'});el.appendChild(box);
  const L=JSON.parse(JSON.stringify(p.left)),R=JSON.parse(JSON.stringify(p.right));
  let type=p.type||'INNER';const types=p.types||['INNER','LEFT'];
  const tb=h('div',{class:'types'});box.appendChild(tb);
  const q=h('div',{class:'q'});box.appendChild(q);
  const two=h('div',{class:'tabs2'});box.appendChild(two);
  const res=h('div',{class:'res'});box.appendChild(res);
  const cap=h('div',{class:'cap'});box.appendChild(cap);
  const btns=types.map(t=>{const b=h('button',null,t+' JOIN');b.onclick=()=>{type=t;build();pl.play();};tb.appendChild(b);return b;});
  const li=L.cols.indexOf(p.lkey),ri=R.cols.indexOf(p.rkey);
  function compute(t){const out=[];const usedR=new Set();const steps=[];
    L.rows.forEach((lr,a)=>{const m=[];R.rows.forEach((rr,b)=>{if(String(lr[li])===String(rr[ri]))m.push(b);});
      const add=[];m.forEach(b=>{usedR.add(b);add.push({l:a,r:b});});
      if(!m.length&&(t==='LEFT'||t==='FULL'))add.push({l:a,r:null});
      add.forEach(x=>out.push(x));
      steps.push({l:a,m,add:add.length,cap:m.length?`Left row ${p.lkey}=<b>${lr[li]}</b> matches ${m.length} right row${m.length>1?'s':''} → ${m.length} result row${m.length>1?'s':''}.`:
        (t==='LEFT'||t==='FULL'?`${p.lkey}=<b>${lr[li]}</b> has <b>no match</b>. ${t} JOIN keeps it anyway and fills the right side with <b>NULL</b>.`:`${p.lkey}=<b>${lr[li]}</b> has <b>no match</b>, so INNER JOIN <b>drops</b> this row.`),n:out.length});});
    if(t==='RIGHT'||t==='FULL'){R.rows.forEach((rr,b)=>{if(!usedR.has(b)){out.push({l:null,r:b});steps.push({r:b,cap:`Right row ${p.rkey}=<b>${rr[ri]}</b> matched nobody. ${t} JOIN keeps it with <b>NULL</b> on the left side.`,n:out.length});}});}
    if(t==='RIGHT'){/* right join: rows with matches are same as inner; order by right is not important for learning */}
    return {out,steps};}
  let C,inner,pl;
  function cell(v){return v==null?'<td class="null">NULL</td>':'<td>'+esc(v)+'</td>';}
  function tableHTML(T,side,st,usedSet){let s='<table><caption>'+T.name+'</caption><tr>'+T.cols.map(c=>'<th>'+c+'</th>').join('')+'</tr>';
    T.rows.forEach((r,k)=>{let cls='';if(st){if(side==='L'&&st.l===k)cls=st.m&&st.m.length?'match':'nomatch';if(side==='L'&&st.l==null&&st.r!=null)cls='';if(side==='R'&&st.m&&st.m.includes(k))cls='match';if(side==='R'&&st.r===k)cls='nomatch';if(side==='L'&&st.l==null&&st.r==null&&usedSet)cls=usedSet.has(k)?'used':'unused';if(side==='R'&&st.final&&usedSet)cls=usedSet.has(k)?'used':'unused';}
      s+='<tr class="'+cls+'">'+r.map((c,ci)=>{if(side==='R'&&p.editable&&ci===ri){return '<td><select data-r="'+k+'">'+p.keyOptions.map(o=>'<option'+(String(o)===String(c)?' selected':'')+'>'+o+'</option>').join('')+'</select></td>';}return '<td>'+esc(c)+'</td>';}).join('')+'</tr>';});
    return s+'</table>';}
  function key(x){return x.l+'|'+x.r;}
  function build(){btns.forEach((b,k)=>b.classList.toggle('on',types[k]===type));
    q.innerHTML=esc(p.query).replace('{TYPE}','<span class="kw">'+type+' JOIN</span>');
    C=compute(type);inner=new Set(compute('INNER').out.map(key));
    const steps=C.steps.concat([{final:true}]);
    if(pl){pl.el.remove();}
    pl=S.player(box,steps.length,i=>render(steps,i),{dwell:p.dwell||2200});box.appendChild(cap);}
  function render(steps,i){const st=steps[i];const shown=st.final?C.out.length:st.n;
    const usedL=new Set(C.out.filter(x=>x.r!=null).map(x=>x.l));const usedR=new Set(C.out.filter(x=>x.l!=null).map(x=>x.r));
    two.innerHTML=tableHTML(L,'L',st.final?{l:null,r:null}:st,st.final?usedL:null)+tableHTML(R,'R',st,usedR);
    two.querySelectorAll('select').forEach(s=>s.onchange=()=>{R.rows[+s.dataset.r][ri]=isNaN(+s.value)?s.value:+s.value;build();pl.play();});
    let s='<table><caption>Result of '+type+' JOIN ('+shown+' row'+(shown===1?'':'s')+')</caption><tr>'+p.show.map(c=>'<th>'+c[0]+'</th>').join('')+'</tr>';
    C.out.slice(0,shown).forEach((x,k)=>{const lr=x.l==null?null:L.rows[x.l],rr=x.r==null?null:R.rows[x.r];const extra=!inner.has(key(x));
      s+='<tr class="'+(k>=(steps[i-1]&&!steps[i-1].final?steps[i-1].n:0)&&!st.final?'new ':'')+(extra?'extra':'')+'">'+p.show.map(c=>{const T=c[1]==='L'?lr:rr;const idx=(c[1]==='L'?L:R).cols.indexOf(c[2]);return cell(T?T[idx]:null);}).join('')+'</tr>';});
    if(!shown)s+='<tr><td colspan="'+p.show.length+'" style="color:#888">(no rows yet)</td></tr>';
    res.innerHTML=s+'</table>';
    if(st.final){const ex=C.out.filter(x=>!inner.has(key(x))).length;cap.innerHTML='<b>Done.</b> '+type+' JOIN gives <b>'+C.out.length+'</b> rows. '+(type==='INNER'?'Only rows with a match on both sides survive. Rows in <span style="color:#c92a2a">red italics</span> in the source tables were dropped.':ex?'<b>'+ex+'</b> pink row'+(ex>1?'s':'')+' would <b>disappear</b> under INNER JOIN, because they have NULL where no match was found.':'Every row had a match, so this gives the same rows as INNER JOIN.')+(p.editable?' Try changing a Roll_No in the right table.':'');}
    else cap.innerHTML=st.cap;}
  build();
  return {setVariant(k){type=types[k];build();pl.play();}};
};

/* ---------- POINTS: draggable data (centre / spread on a line, or scatter) ---------- */
S.points=function(el,p){
  const box=h('div',{class:'sim pts'});el.appendChild(box);
  const mode=p.mode||'center';const W=760,H=mode==='scatter'?380:mode==='spread'?300:240;
  const svg=sv('svg',{viewBox:`0 0 ${W} ${H}`});box.appendChild(svg);
  const stats=h('div',{class:'stats'});box.appendChild(stats);
  const btns=h('div',{class:'btns'});box.appendChild(btns);
  const cap=h('div',{class:'cap'});box.appendChild(cap);
  let pts=p.points.map(x=>Array.isArray(x)?x.slice():x);let hl=p.highlight||null;
  const lo=p.min!=null?p.min:0,hi=p.max!=null?p.max:100;const X0=50,X1=W-30;
  const sx=v=>X0+(v-lo)/(hi-lo)*(X1-X0),ix=px=>lo+(px-X0)/(X1-X0)*(hi-lo);
  const ylo=p.ymin!=null?p.ymin:0,yhi=p.ymax!=null?p.ymax:100;const Y0=H-40,Y1=20;
  const sy=v=>Y0-(v-ylo)/(yhi-ylo)*(Y0-Y1),iy=py=>ylo+(Y0-py)/(Y0-Y1)*(yhi-ylo);
  const r1=v=>Math.round(v*10)/10,fx=v=>(+v.toFixed(2)).toString();
  function mean(a){return a.reduce((s,x)=>s+x,0)/a.length;}
  function median(a){const s=a.slice().sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;}
  function draw(){svg.innerHTML='';const vals=mode==='scatter'?null:pts.map(Math.round);
    if(mode!=='scatter'){pts=pts.map(v=>Math.round(v));const ay=mode==='spread'?150:120;
      svg.appendChild(sv('line',{x1:X0,y1:ay,x2:X1,y2:ay,stroke:'#8892a6','stroke-width':2}));
      for(let t=lo;t<=hi;t+=(p.tick||10)){svg.appendChild(sv('line',{x1:sx(t),y1:ay-5,x2:sx(t),y2:ay+5,stroke:'#8892a6'}));svg.appendChild(sv('text',{x:sx(t),y:ay+22,'font-size':12,'text-anchor':'middle',fill:'#5b6475'},t));}
      if(p.unit)svg.appendChild(sv('text',{x:X1,y:ay+40,'font-size':12,'text-anchor':'end',fill:'#5b6475'},p.unit));
      const m=mean(pts),md=median(pts);
      if(mode==='spread'){const sd=Math.sqrt(pts.reduce((s,x)=>s+(x-m)*(x-m),0)/pts.length);
        svg.appendChild(sv('rect',{x:sx(m-sd),y:ay-95,width:Math.max(0,sx(m+sd)-sx(m-sd)),height:95,fill:'#c2255c',opacity:.08}));
        svg.appendChild(sv('text',{x:sx(m),y:ay-100,'font-size':12,'text-anchor':'middle',fill:'#c2255c','font-weight':700},'mean ± 1 SD band'));
        pts.forEach((x,k)=>{const yy=ay-20-(k%4)*18;svg.appendChild(sv('line',{x1:sx(m),y1:yy,x2:sx(x),y2:yy,stroke:x>=m?'#2b8a3e':'#e03131','stroke-width':3,opacity:.75}));});
        svg.appendChild(sv('line',{x1:sx(m),y1:ay-95,x2:sx(m),y2:ay+8,stroke:'#1c64f2','stroke-width':2.5}));
        svg.appendChild(sv('text',{x:sx(m),y:ay+58,'font-size':13,'text-anchor':'middle',fill:'#1c64f2','font-weight':700},'mean '+r1(m)));
      }else{
        const mk=(v,col,lab,dy,on)=>{const g=sv('g',{opacity:on?1:.35});g.appendChild(sv('path',{d:`M${sx(v)} ${ay+28+dy} l-8 14 h16 z`,fill:col}));g.appendChild(sv('text',{x:sx(v),y:ay+58+dy,'font-size':13,'text-anchor':'middle',fill:col,'font-weight':700},lab+' '+r1(v)));svg.appendChild(g);
          svg.appendChild(sv('line',{x1:sx(v),y1:30,x2:sx(v),y2:ay,stroke:col,'stroke-dasharray':'4 4',opacity:on?.9:.3}));};
        mk(m,'#1c64f2','mean',0,hl!=='median');mk(md,'#e8590c','median',36,hl!=='mean');
      }
      const lvl={};if(mode==='center'){const ord=pts.map((x,k)=>k).sort((a,b)=>pts[a]-pts[b]);const last=[];ord.forEach(k=>{let L0=0;while(last[L0]!=null&&sx(pts[k])-last[L0]<25)L0++;last[L0]=sx(pts[k]);lvl[k]=L0;});}
      pts.forEach((x,k)=>{const g=sv('g',{class:'pt'});const yy=mode==='spread'?ay-20-(k%4)*18:ay-12-(k%3)*0;
        const cy=mode==='spread'?yy:ay-(lvl[k]||0)*26;g.appendChild(sv('circle',{cx:sx(x),cy:cy,r:12,fill:'#141b2d',stroke:'#fff','stroke-width':2}));
        g.appendChild(sv('text',{x:sx(x),y:cy+4,'font-size':10,'text-anchor':'middle',fill:'#fff','font-weight':700},x));drag(g,k);svg.appendChild(g);});
      const s=pts.slice().sort((a,b)=>a-b);
      if(mode==='center'){const n=s.length;
        stats.innerHTML=`<div class="out"><span>n (number of values)</span><b>${n}</b></div><div class="out"><span>Mean = Σx / n</span><b style="color:#1c64f2">${pts.reduce((a,b)=>a+b,0)} / ${n} = ${fx(m)}</b></div><div class="out"><span>Median (middle of sorted list)</span><b style="color:#e8590c">${fx(md)}</b></div><div class="out" style="grid-column:1/-1"><span>Sorted values (median position ${n%2?'('+n+'+1)/2 = '+(n+1)/2:n/2+' and '+(n/2+1)})</span><b class="mono" style="font-size:15px">${s.map((v,k)=>(n%2?k===(n-1)/2:(k===n/2-1||k===n/2))?'<mark class="d">'+v+'</mark>':v).join(', ')}</b></div>`;
        const gap=m-md;cap.innerHTML=Math.abs(gap)<2?'Mean and median are close: the values are spread fairly evenly, with no strong outlier.':(gap>0?'The <b>mean is pulled up</b> by the high value(s) because every value enters the total. The <b>median only cares about position</b>, so it barely moves.':'The <b>mean is pulled down</b> by the low value(s). The median stays near the middle because it depends on order, not size.');
      }else{const n=pts.length,dev=pts.map(x=>x-m),sq=dev.map(d=>d*d),vr=sq.reduce((a,b)=>a+b,0)/n,sd=Math.sqrt(vr);
        stats.innerHTML=`<div class="out"><span>Mean x̄</span><b>${fx(m)}</b></div><div class="out"><span>Σ(x − x̄)² </span><b>${fx(sq.reduce((a,b)=>a+b,0))}</b></div><div class="out"><span>Variance σ² = Σ(x−x̄)²/n</span><b>${fx(vr)}</b></div><div class="out"><span>SD σ = √variance</span><b style="color:#c2255c">${fx(sd)}</b></div>
        <div class="out" style="grid-column:1/-1"><span>Deviations (x − x̄)</span><b class="mono" style="font-size:14px">${pts.map((x,k)=>x+' → '+(dev[k]>=0?'+':'')+fx(dev[k])).join(' &nbsp; ')}</b></div>`;
        cap.innerHTML='Each coloured bar is a deviation from the mean (green above, red below). Squaring makes every deviation positive, so long bars count a lot. Drag a point far away and watch σ grow fast.';}
    }else{ // scatter
      svg.appendChild(sv('line',{x1:X0,y1:Y0,x2:X1,y2:Y0,stroke:'#8892a6'}));svg.appendChild(sv('line',{x1:X0,y1:Y0,x2:X0,y2:Y1,stroke:'#8892a6'}));
      for(let t=lo;t<=hi;t+=(p.tick||10))svg.appendChild(sv('text',{x:sx(t),y:Y0+18,'font-size':11,'text-anchor':'middle',fill:'#5b6475'},t));
      for(let t=ylo;t<=yhi;t+=(p.ytick||10))svg.appendChild(sv('text',{x:X0-8,y:sy(t)+4,'font-size':11,'text-anchor':'end',fill:'#5b6475'},t));
      svg.appendChild(sv('text',{x:X1,y:Y0+34,'font-size':12,'text-anchor':'end',fill:'#5b6475'},p.xlabel||'X'));svg.appendChild(sv('text',{x:X0+4,y:Y1-4,'font-size':12,fill:'#5b6475'},p.ylabel||'Y'));
      pts=pts.map(([a,b])=>[Math.round(a),Math.round(b)]);const n=pts.length,mx=mean(pts.map(q=>q[0])),my=mean(pts.map(q=>q[1]));
      let sxy=0,sxx=0,syy=0;pts.forEach(([a,b])=>{sxy+=(a-mx)*(b-my);sxx+=(a-mx)**2;syy+=(b-my)**2;});const r=sxx&&syy?sxy/Math.sqrt(sxx*syy):0,bb=sxx?sxy/sxx:0,aa=my-bb*mx;
      const xa=lo,xb=hi;let ya=aa+bb*xa,yb=aa+bb*xb;const cid='c'+Math.random().toString(36).slice(2,7);const df=sv('defs');df.innerHTML='<clipPath id="'+cid+'"><rect x="'+X0+'" y="'+Y1+'" width="'+(X1-X0)+'" height="'+(Y0-Y1)+'"/></clipPath>';svg.appendChild(df);svg.appendChild(sv('line',{x1:sx(xa),y1:sy(ya),x2:sx(xb),y2:sy(yb),stroke:'#c2255c','stroke-width':2.5,'stroke-dasharray':'7 5','clip-path':'url(#'+cid+')'}));
      svg.appendChild(sv('line',{x1:sx(mx),y1:Y0,x2:sx(mx),y2:Y1,stroke:'#adb5bd','stroke-dasharray':'3 4'}));svg.appendChild(sv('line',{x1:X0,y1:sy(my),x2:X1,y2:sy(my),stroke:'#adb5bd','stroke-dasharray':'3 4'}));
      pts.forEach(([a,b],k)=>{const g=sv('g',{class:'pt'});const pos=(a-mx)*(b-my)>=0;g.appendChild(sv('circle',{cx:sx(a),cy:sy(b),r:10,fill:pos?'#2b8a3e':'#e03131',stroke:'#fff','stroke-width':2}));drag(g,k);svg.appendChild(g);});
      const word=Math.abs(r)>=.7?'strong':Math.abs(r)>=.4?'moderate':Math.abs(r)>=.2?'weak':'almost no';
      stats.innerHTML=`<div class="out"><span>n</span><b>${n}</b></div><div class="out"><span>Σ(x−x̄)(y−ȳ)</span><b>${fx(sxy)}</b></div><div class="out"><span>√[Σ(x−x̄)² · Σ(y−ȳ)²]</span><b>${fx(Math.sqrt(sxx*syy))}</b></div><div class="out"><span>Karl Pearson r</span><b style="color:#c2255c">${r.toFixed(3)}</b></div><div class="out"><span>Regression line of y on x</span><b class="mono" style="font-size:14px">y = ${fx(aa)} ${bb>=0?'+':'−'} ${fx(Math.abs(bb))}x</b></div>`;
      cap.innerHTML=`r = <b>${r.toFixed(2)}</b>: ${word} ${r>0?'positive':r<0?'negative':''} correlation. Green points sit in quadrants where (x−x̄)(y−ȳ) is <b>positive</b> (they push r up); red points make it <b>negative</b>. Drag one point across the dashed mean lines and watch its colour and r change.`;
    }
  }
  function drag(g,k){g.addEventListener('pointerdown',e=>{e.preventDefault();g.setPointerCapture(e.pointerId);const mv=ev=>{const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());
      if(mode==='scatter')pts[k]=[Math.max(lo,Math.min(hi,ix(q.x))),Math.max(ylo,Math.min(yhi,iy(q.y)))];else pts[k]=Math.max(lo,Math.min(hi,ix(q.x)));draw();};
    const up=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);};window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);});
    g.setAttribute('tabindex','0');g.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'||e.key==='ArrowUp'?1:e.key==='ArrowLeft'||e.key==='ArrowDown'?-1:0;if(!d)return;e.preventDefault();if(mode==='scatter'){if(e.key.includes('Up')||e.key.includes('Down'))pts[k][1]+=d;else pts[k][0]+=d;}else pts[k]+=d;draw();svg.querySelectorAll('.pt')[k].focus();});}
  const add=(t,f)=>{const b=h('button',null,t);b.onclick=()=>{f();draw();};btns.appendChild(b);};
  if(mode==='scatter'){add('+ Add point',()=>pts.push([Math.round((lo+hi)/2),Math.round((ylo+yhi)/2)]));add('− Remove point',()=>{if(pts.length>3)pts.pop();});}
  else{add('+ Add value',()=>pts.push(Math.round((lo+hi)/2)));add('− Remove value',()=>{if(pts.length>2)pts.pop();});add('Add an outlier',()=>pts.push(hi-2));}
  add('↺ Reset',()=>{pts=p.points.map(x=>Array.isArray(x)?x.slice():x);});
  const tip=h('span',{style:'font-size:13px;color:#5b6475;align-self:center'},'Drag the dots (or focus one and use arrow keys).');btns.appendChild(tip);
  draw();
  return {setVariant(k){if(p.variants){const v=p.variants[k];if(v.points)pts=v.points.map(x=>Array.isArray(x)?x.slice():x);hl=v.highlight||null;draw();}}};
};

/* ---------- NUMBERLINE compare demo (e.g. 2 + 5 vs 2 + (−5)) ---------- */
S.numberline=function(el,p){
  const box=h('div',{class:'sim'});el.appendChild(box);const W=760,H=150;const svg=sv('svg',{viewBox:`0 0 ${W} ${H}`});box.appendChild(svg);const cap=h('div',{class:'cap'});box.appendChild(cap);
  const lo=p.min,hi=p.max,sx=v=>40+(v-lo)/(hi-lo)*(W-80);let k=0,raf;
  function draw(){cancelAnimationFrame(raf);const v=p.variants[k];svg.innerHTML='';svg.appendChild(sv('line',{x1:30,y1:90,x2:W-30,y2:90,stroke:'#8892a6','stroke-width':2}));
    for(let t=lo;t<=hi;t++){svg.appendChild(sv('line',{x1:sx(t),y1:84,x2:sx(t),y2:96,stroke:'#8892a6'}));svg.appendChild(sv('text',{x:sx(t),y:115,'font-size':12,'text-anchor':'middle',fill:t===v.start?'#1c64f2':'#5b6475'},t));}
    const arrow=sv('line',{x1:sx(v.start),y1:60,x2:sx(v.start),y2:60,stroke:v.color||'#c2255c','stroke-width':5,'stroke-linecap':'round'});svg.appendChild(arrow);
    const dot=sv('circle',{cx:sx(v.start),cy:90,r:9,fill:'#141b2d'});svg.appendChild(dot);
    const t0=performance.now();const end=v.start+v.by;const fr=now=>{const q=Math.min(1,(now-t0)/1400);const x=sx(v.start+(end-v.start)*q);arrow.setAttribute('x2',x);dot.setAttribute('cx',x);if(q<1)raf=requestAnimationFrame(fr);else{svg.appendChild(sv('text',{x:x,y:45,'font-size':16,'font-weight':700,'text-anchor':'middle',fill:v.color||'#c2255c'},'= '+end));}};raf=requestAnimationFrame(fr);
    cap.innerHTML=v.caption;}
  draw();return {setVariant(i){k=i;draw();}};
};


/* ---------- SWITCHER: holds several sims, compare toggles which one is shown ---------- */
S.switcher=function(el,p){let k=0;const holder=h('div');el.appendChild(holder);
  function mount(){holder.innerHTML='';const v=p.variants[k];S[v.sim](holder,v);}mount();
  return{setVariant(i){k=i;mount();}};};

/* ---------- OBJLAB: create objects of a class, call methods, watch fields change ---------- */
S.objlab=function(el,p){
  const box=h('div',{class:'sim'});el.appendChild(box);
  const top=h('div',{class:'player'});box.appendChild(top);
  const area=h('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;padding:12px;background:#fbfcfe;min-height:120px'});box.appendChild(area);
  const log=h('div',{class:'console',style:'background:#0f1629;color:#e6ebff;font-family:ui-monospace,monospace;font-size:13px;padding:8px 12px;white-space:pre-wrap;min-height:60px'});box.appendChild(log);
  const cap=h('div',{class:'cap'},p.prompt||'');box.appendChild(cap);
  const objs=[];let lines=[];
  const ctorIn=(p.ctor||[]).map(a=>{const i=h('input',{value:a.value,size:a.size||8,'aria-label':a.name,style:'height:34px;border:1px solid #e3e6ee;border-radius:8px;padding:0 8px;width:'+(a.w||90)+'px'});top.appendChild(h('span',{style:'font-size:13px;color:#5b6475'},a.name));top.appendChild(i);return i;});
  const mk=h('button',{class:'play'},'new '+p.cls+'(…)');top.insertBefore(mk,top.firstChild);
  const rs=h('button',null,'↺ Reset');top.appendChild(rs);
  function say(code,out,note){lines.push(code+(out!=null?'\n   ⇒ '+out:''));lines=lines.slice(-8);log.textContent=lines.join('\n');if(note)cap.innerHTML=note;}
  function draw(changed){area.innerHTML='';objs.forEach((o,k)=>{const c=COLORS[k%COLORS.length];const d=h('div',{class:'obj',style:'border:2px solid '+c+';border-radius:12px;background:#fff'});
    d.innerHTML='<div style="background:'+c+';color:#fff;padding:4px 10px;font-weight:700;font-size:13px;border-radius:9px 9px 0 0">'+esc(o.var)+' → '+p.cls+'#'+(k+1)+'</div>'+Object.keys(o.f).map(f=>'<div class="'+(changed&&changed.o===k&&changed.f.includes(f)?'flash':'')+'" style="display:flex;justify-content:space-between;padding:3px 10px;font-family:ui-monospace,monospace;font-size:13px;border-top:1px solid #eef0f5"><span>'+esc(f)+'</span><b>'+esc(o.f[f])+'</b></div>').join('');
    const mb=h('div',{style:'padding:8px;display:flex;flex-wrap:wrap;gap:6px;border-top:1px solid #eef0f5'});
    p.methods.forEach(m=>{const ins=(m.args||[]).map(a=>h('input',{value:a.value,'aria-label':a.name,style:'width:70px;height:30px;border:1px solid #e3e6ee;border-radius:6px;padding:0 6px'}));
      const b=h('button',{style:'border:1px solid #e3e6ee;background:#f4f6fb;border-radius:8px;padding:4px 9px;font-family:ui-monospace,monospace;font-size:12.5px'},o.var+'.'+m.name+'('+(m.args||[]).map(a=>a.name).join(', ')+')');
      b.onclick=()=>{const args=ins.map((x,j)=>m.args[j].num?+x.value:x.value);const before=JSON.stringify(o.f);const r=m.run(o.f,args);const ch=Object.keys(o.f).filter(f=>JSON.parse(before)[f]!==o.f[f]);
        say(o.var+'.'+m.name+'('+args.map(a=>typeof a==='string'?'"'+a+'"':a).join(', ')+');',r&&r.out,(r&&r.note)||(ch.length?'The method changed <b>'+ch.join(', ')+'</b> of <b>'+o.var+'</b> only. Other objects keep their own values.':'This method only reads fields; nothing changed.'));draw({o:k,f:ch});};
      const w=h('span',{style:'display:inline-flex;gap:4px;align-items:center'});w.append(b,...ins);mb.appendChild(w);});
    d.appendChild(mb);area.appendChild(d);});
    if(!objs.length)area.innerHTML='<div style="color:#888;padding:20px">No objects yet. The class is only a design. Press <b>new '+p.cls+'(…)</b>.</div>';}
  mk.onclick=()=>{if(objs.length>=4){cap.innerHTML='Four objects are enough for this demo. Press Reset to start again.';return;}const vals=ctorIn.map((x,j)=>p.ctor[j].num?+x.value:x.value);const f=p.make(vals);const v='c'+(objs.length+1);objs.push({var:v,f});
    say(p.cls+' '+v+' = new '+p.cls+'('+vals.map(a=>typeof a==='string'?'"'+a+'"':a).join(', ')+');',null,'<b>new</b> reserved memory for a fresh object and the constructor filled its fields. <b>'+v+'</b> holds a reference (arrow) to it.');draw({o:objs.length-1,f:Object.keys(f)});};
  rs.onclick=()=>{objs.length=0;lines=[];log.textContent='';cap.innerHTML=p.prompt||'';draw();};
  draw();
};

/* ---------- SLIDES: step through HTML frames (tables, text) with captions ---------- */
S.slides=function(el,p){const box=h('div',{class:'sim'});el.appendChild(box);const stage=h('div',{style:'padding:14px;min-height:'+(p.minh||220)+'px;background:#fbfcfe;overflow:auto'});box.appendChild(stage);const cap=h('div',{class:'cap'});box.appendChild(cap);
  S.player(box,p.steps.length,i=>{stage.innerHTML='<div style="animation:pop .35s">'+p.steps[i].html+'</div>';cap.innerHTML=p.steps[i].caption||'';},{dwell:p.dwell||3200,texts:p.steps.map(x=>{const d=document.createElement('div');d.innerHTML=x.caption||'';return d.textContent.replace(/\s+/g,' ').trim();})});};

window.SIMS=S;
})();
