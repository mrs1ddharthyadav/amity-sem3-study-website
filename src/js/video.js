/* Video layer: turns every step-by-step animation into a video-style player
   (timeline you can seek, chapters, narration recorded in a natural voice, fullscreen),
   and adds SIMS.scene: illustrated "explainer video" scenes where drawn objects move between keyframes.
   Everything runs offline, no API keys. */
(function(){
const S=window.SIMS,{h,sv,esc}=window.UI;
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const strip=s=>{const d=document.createElement('div');d.innerHTML=s||'';return d.textContent.replace(/\s+/g,' ').trim();};
const autoDur=t=>{const w=t.split(' ').filter(Boolean).length;return Math.min(15,Math.max(4.5,w/2.8+1.6));};
const fmtT=s=>{s=Math.max(0,Math.floor(s+0.0001));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const ease=k=>k<=0?0:k>=1?1:k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const lerp=(a,b,e)=>a+(b-a)*e;

/* ---------- icons for the controls (drawn, not emoji) ---------- */
const IC={
 play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
 pause:'<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
 replay:'<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>',
 prev:'<path d="M6 5v14M19 5.5v13L9 12z"/>',
 next:'<path d="M18 5v14M5 5.5v13L15 12z"/>',
 voice:'<path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
 mute:'<path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/>',
 full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
 exitfull:'<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>'
};
const ico=(k,s)=>'<svg viewBox="0 0 24 24" width="'+(s||20)+'" height="'+(s||20)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>';

/* ---------- narration ----------
   Every caption is recorded in a natural voice: audio/<key>.mp3, where the key is a hash of the caption text and
   window.VOICE (src/js/voice.js) lists the recordings with their length. A caption without a recording, or a
   copy of the page without the audio folder, falls back to the best voice the device has. */
const VKEY='bca-sem3-voice',CLIPS=window.VOICE||{};
const TTS='speechSynthesis' in window,au=window.Audio?new Audio():null,ahead=window.Audio?new Audio():null;
const VO={on:false,voice:null,ok:TTS||!!au};
try{VO.on=localStorage.getItem(VKEY)==='1';}catch(e){}
function voiceKey(t){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);}
  a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
  return (4294967296*(2097151&b)+(a>>>0)).toString(36);}
const clipOf=t=>{const k=voiceKey(t);return CLIPS[k]?{src:'audio/'+k+'.mp3',len:CLIPS[k]}:null;};
function pickVoice(){if(!TTS)return;const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
  const score=v=>(/natural|neural|premium|enhanced|siri|google/i.test(v.name)?4:0)+(/en[-_]IN/i.test(v.lang)?2:/en[-_]GB/i.test(v.lang)?1:0)-(/compact|espeak/i.test(v.name)?4:0);
  VO.voice=vs.sort((x,y)=>score(y)-score(x))[0]||null;}
if(TTS){pickVoice();try{speechSynthesis.addEventListener('voiceschanged',pickVoice);}catch(e){}}
let speakingOwner=null,turn=0,onClip=false;
/* reads one caption aloud, starting `from` seconds in; done() runs once, when it has been said */
function speak(owner,text,rate,from,done){hush();const me=++turn;speakingOwner=owner;
  const end=()=>{if(me!==turn)return;turn++;speakingOwner=null;done();};
  const clip=au&&clipOf(text);
  if(!clip)return deviceVoice(text,rate,me,end);
  if(from>=clip.len-.05)return end();
  let fell=false;const fall=()=>{if(me!==turn||fell)return;fell=true;onClip=false;au.pause();deviceVoice(text,rate,me,end);};
  au.onended=end;au.onerror=fall;
  onClip=true;au.src=clip.src;au.defaultPlaybackRate=au.playbackRate=rate;
  if(from>.25)au.onloadedmetadata=()=>{if(me===turn)au.currentTime=from;};else au.onloadedmetadata=null;
  const p=au.play();if(p)p.catch(e=>{if(me!==turn)return;if(e.name==='NotAllowedError')end();else if(e.name!=='AbortError')fall();});
  /* a very slow connection: do not leave the video hanging */
  setTimeout(()=>{if(me===turn&&au.readyState<2)fall();},8000);}
/* how far the recording has got, or null when no recording is playing */
function spoken(owner){return onClip&&speakingOwner===owner?au.currentTime:null;}
function deviceVoice(text,rate,me,end){if(!TTS)return end();
  const u=new SpeechSynthesisUtterance(text.replace(/[→←↑↓▲▼]/g,' ').replace(/×/g,' times ').replace(/₹\s?/g,'rupees ').replace(/CO₂/g,'C O 2'));
  if(VO.voice)u.voice=VO.voice;u.lang=VO.voice?VO.voice.lang:'en-IN';u.rate=Math.min(1.6,Math.max(.7,rate||1));
  u.onend=end;u.onerror=end;speechSynthesis.speak(u);
  /* safety net: some browsers never fire onend */
  setTimeout(end,(text.split(' ').length/2.0+3)*1000/(u.rate||1));}
function hush(owner){if(owner&&speakingOwner!==owner)return;turn++;speakingOwner=null;onClip=false;
  if(au&&!au.paused)au.pause();if(TTS)try{speechSynthesis.cancel();}catch(e){}}

/* stop every video when the page changes */
const ALL=new Set();
window.addEventListener('hashchange',()=>{ALL.forEach(p=>p.pause());hush();});

/* ---------- VIDEO PLAYER (replaces the old step player; same API) ---------- */
function vplayer(el,n,render,opt){
  opt=opt||{};[...el.children].forEach(c=>{if(c.classList.contains('vbig'))c.remove();});ALL.forEach(p=>{if(p.host===el){p.pause();ALL.delete(p);}});el.classList.add('vid');el.setAttribute('tabindex','0');
  if(getComputedStyle(el).position==='static')el.style.position='relative';
  /* text of each part = what is narrated and what sets the length of the part */
  let texts=opt.texts;
  if(!texts){texts=[];const cap=el.querySelector('.cap');for(let k=0;k<n;k++){try{render(k,false);}catch(e){}texts.push(cap?strip(cap.innerHTML):'');}}
  let D=[],T0=[],total=0;
  function times(){D=texts.map((x,k)=>{const c=clipOf(x);return Math.max((opt.durs&&opt.durs[k])||autoDur(x),c?c.len+.5:0);});T0=[];total=0;D.forEach(d=>{T0.push(total);total+=d;});}
  times();
  let i=0,t=0,playing=false,speed=1,raf=0,last=0,waitVoice=false,ended=false;

  const bar=h('div',{class:'player vbar'});
  const bPlay=h('button',{class:'play vplay','aria-label':'Play'},ico('play',22));
  const bPrev=h('button',{class:'vprev','aria-label':'Previous part',title:'Previous part'},ico('prev',18));
  const bNext=h('button',{class:'vnext','aria-label':'Next part',title:'Next part'},ico('next',18));
  const time=h('span',{class:'vtime'});
  const tl=h('div',{class:'vtl',role:'slider','aria-label':'Video position',tabindex:'0'});
  const segs=[];const tip=h('div',{class:'vtip'});
  function buildSegs(){tl.innerHTML='';segs.length=0;D.forEach((d,k)=>{const s=h('div',{class:'vseg'});s.style.flexGrow=d;s.innerHTML='<i></i>';tl.appendChild(s);segs.push(s);});tl.appendChild(tip);}
  buildSegs();
  const ctr=h('span',{class:'ctr'});
  const bSpeed=h('button',{class:'vspeed','aria-label':'Speed',title:'Speed'},'1×');
  const bVoice=h('button',{class:'vvoice','aria-label':'Narration on or off',title:'Narration (a voice reads the captions)'});
  const bFull=h('button',{class:'vfullb','aria-label':'Full screen',title:'Full screen'},ico('full',18));
  if(!VO.ok)bVoice.style.display='none';
  bar.append(bPlay,bPrev,bNext,time,tl,ctr,bSpeed,bVoice,bFull);el.appendChild(bar);
  const big=h('button',{class:'vbig','aria-label':'Play video'},'<span>'+ico('play',40)+'</span><b>Play video</b><small></small>');
  el.appendChild(big);
  /* keep the big play button in the middle of the picture, not over the caption */
  const stage=el.querySelector(':scope>svg,:scope>.trace,:scope>.tabs2,:scope>div:not(.cap):not(.info)');
  const place=()=>{if(!stage)return;const r=stage.getBoundingClientRect(),e=el.getBoundingClientRect();if(r.height)big.style.top=(r.top-e.top+r.height/2)+'px';};
  if(window.ResizeObserver)new ResizeObserver(place).observe(el);
  function voiceBtn(){bVoice.innerHTML=ico(VO.on?'voice':'mute',18);bVoice.classList.toggle('on',VO.on);}
  voiceBtn();

  function ui(){const k=t-T0[i];
    segs.forEach((s,j)=>{const f=j<i?1:j>i?0:Math.min(1,Math.max(0,k/D[i]));s.firstChild.style.width=(f*100)+'%';s.classList.toggle('cur',j===i);});
    time.textContent=fmtT(t)+' / '+fmtT(total);ctr.textContent='Part '+(i+1)+'/'+n;
    bPrev.disabled=i===0&&t-T0[0]<.5;bNext.disabled=i===n-1;
    tl.setAttribute('aria-valuenow',Math.round(t));tl.setAttribute('aria-valuemax',Math.round(total));
    big.querySelector('small').textContent=fmtT(total)+' · '+n+' parts';}
  function tick(){if(opt.onTime)opt.onTime(i,Math.min(1,Math.max(0,(t-T0[i])/D[i])),t);}
  function show(k,fromPlay,frac){const nk=Math.max(0,Math.min(n-1,k));const changed=nk!==i||frac==null||!fromPlay;
    i=nk;t=T0[i]+(frac||0)*D[i];ended=false;if(changed)render(i,!!fromPlay);
    tick();ui();if(playing&&VO.on)narrate();}
  function narrate(){waitVoice=true;const me=i;speak(api,texts[i],speed,t-T0[i],()=>{if(i===me)waitVoice=false;});
    const nx=ahead&&i<n-1&&clipOf(texts[i+1]);if(nx){ahead.preload='auto';ahead.src=nx.src;}}
  function loop(now){if(!playing)return;if(!el.isConnected){pause();return;}
    const dt=Math.min(.1,(now-last)/1000);last=now;
    const end=T0[i]+D[i];
    if(t+dt*speed>=end){
      if(VO.on&&waitVoice){t=end-0.0005;}
      else if(i<n-1){t=end;show(i+1,true,0);}
      else{t=total;ui();tick();finish();return;}
    }else{const at=VO.on&&waitVoice?spoken(api):null; /* wait while a recording is still loading */
      if(at==null||t-T0[i]<at+.35)t+=dt*speed;}
    tick();ui();raf=requestAnimationFrame(loop);}
  function play(){if(playing)return;if(ended||t>=total-0.01){show(0,true,0);}
    ALL.forEach(p=>{if(p!==api)p.pause();});
    playing=true;ended=false;el.classList.add('playing');el.classList.remove('paused');big.classList.add('hide');bPlay.innerHTML=ico('pause',22);bPlay.setAttribute('aria-label','Pause');
    last=performance.now();if(VO.on)narrate();raf=requestAnimationFrame(loop);}
  function pause(){if(!playing){return;}playing=false;cancelAnimationFrame(raf);hush(api);waitVoice=false;el.classList.remove('playing');el.classList.add('paused');bPlay.innerHTML=ico('play',22);bPlay.setAttribute('aria-label','Play');}
  function finish(){pause();ended=true;bPlay.innerHTML=ico('replay',20);bPlay.setAttribute('aria-label','Replay');el.classList.add('ended');big.classList.remove('hide');big.querySelector('b').textContent='Watch again';big.querySelector('span').innerHTML=ico('replay',36);}
  function toggle(){if(playing)pause();else{el.classList.remove('ended');big.querySelector('b').textContent='Play video';big.querySelector('span').innerHTML=ico('play',40);play();}}
  /* chapter jumps restart that part and keep playing, like chapters in a real video */
  function jump(k){const wasEnded=ended;show(k,true,0);if(!playing){if(wasEnded){el.classList.remove('ended');}play();}}
  bPlay.onclick=toggle;big.onclick=toggle;
  bPrev.onclick=()=>{const into=t-T0[i];jump(into>1.5?i:i-1);};
  bNext.onclick=()=>{if(i<n-1)jump(i+1);};
  const SP=[1,1.25,1.5,0.75];bSpeed.onclick=()=>{speed=SP[(SP.indexOf(speed)+1)%SP.length];bSpeed.textContent=speed+'×';if(playing&&VO.on)narrate();};
  bVoice.onclick=()=>{VO.on=!VO.on;try{localStorage.setItem(VKEY,VO.on?'1':'0');}catch(e){}voiceBtn();if(!VO.on)hush(api);else if(playing)narrate();};
  /* seek by dragging the timeline */
  function at(x){const r=tl.getBoundingClientRect();return Math.max(0,Math.min(total-0.001,(x-r.left)/r.width*total));}
  function seekT(T){let k=0;while(k<n-1&&T>=T0[k+1])k++;const was=playing;if(was){hush(api);waitVoice=false;}
    if(k!==i)show(k,true,(T-T0[k])/D[k]);else{t=T;ended=false;tick();ui();}
    if(was&&VO.on)narrate();}
  tl.addEventListener('pointerdown',e=>{e.preventDefault();tl.setPointerCapture(e.pointerId);seekT(at(e.clientX));
    const mv=ev=>seekT(at(ev.clientX));const up=()=>{tl.removeEventListener('pointermove',mv);tl.removeEventListener('pointerup',up);};tl.addEventListener('pointermove',mv);tl.addEventListener('pointerup',up);});
  tl.addEventListener('pointermove',e=>{const T=at(e.clientX);let k=0;while(k<n-1&&T>=T0[k+1])k++;const r=tl.getBoundingClientRect();tip.style.left=Math.max(60,Math.min(r.width-60,e.clientX-r.left))+'px';tip.textContent=fmtT(T)+' · Part '+(k+1)+': '+texts[k].slice(0,60)+(texts[k].length>60?'…':'');tip.classList.add('on');});
  tl.addEventListener('pointerleave',()=>tip.classList.remove('on'));
  /* full screen (with a fallback for phones that do not allow it) */
  function isFull(){return document.fullscreenElement===el||el.classList.contains('vfull');}
  function setFullIcon(){bFull.innerHTML=ico(isFull()?'exitfull':'full',18);}
  bFull.onclick=()=>{if(isFull()){if(document.fullscreenElement)document.exitFullscreen();el.classList.remove('vfull');document.body.classList.remove('nofl');setFullIcon();return;}
    if(el.requestFullscreen){el.requestFullscreen().then(setFullIcon).catch(()=>{el.classList.add('vfull');document.body.classList.add('nofl');setFullIcon();});}
    else{el.classList.add('vfull');document.body.classList.add('nofl');setFullIcon();}};
  document.addEventListener('fullscreenchange',setFullIcon);
  el.addEventListener('keydown',e=>{if(/input|select|textarea/i.test(e.target.tagName))return;
    if(e.key===' '||e.key==='k'){e.preventDefault();e.stopPropagation();toggle();}
    else if(e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();bNext.onclick();}
    else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();bPrev.onclick();}
    else if(e.key==='f'){e.stopPropagation();bFull.onclick();}
    else if(e.key==='Escape'&&el.classList.contains('vfull')){bFull.onclick();}});
  if(opt.clickStage)opt.clickStage.addEventListener('click',toggle);
  el.captions=()=>texts; /* tools/voice/captions.py reads these */
  el.recordings=()=>texts.filter(Boolean).map(x=>({text:x,src:(clipOf(x)||{}).src}));
  const api={host:el,show:(k,fp)=>show(k,fp,0),stop:pause,pause,play,get i(){return i;},el:bar,
    reset(m){pause();n=m;if(!opt.texts){texts=[];const cap=el.querySelector('.cap');for(let k=0;k<n;k++){try{render(k,false);}catch(e){}texts.push(cap?strip(cap.innerHTML):'');}}times();buildSegs();show(0);}};
  ALL.add(api);
  el.classList.add('paused');show(0,false,0);
  return api;
}
S.player=vplayer;

/* ======================================================================
   SCENE: an illustrated explainer video.
   spec = {sim:'scene', w:960, h:540, intro, actors:[...], steps:[{cap, dur, to:{id:{...}}, cam:[cx,cy,zoom]}]}
   Actor kinds: art (a drawing from SCENE_ART), text, meter (bar that fills), flow (moving things
   between two actors), smoke (rising puffs), heat (wavy lines), box (rounded panel).
   Every number in an actor's state (x, y, s, o, r, v, hl) is animated smoothly between parts.
   Each "to" entry can have d (delay in seconds) and m (move time in seconds).
   ====================================================================== */
const INK='#2b2a33';
const A={}; /* drawings centred on 0,0, roughly 100 x 100 */
A.server='<rect x="-26" y="-44" width="52" height="88" rx="6" fill="#e9eef6" stroke="'+INK+'" stroke-width="2.4"/><g stroke="'+INK+'" stroke-width="2"><rect x="-19" y="-36" width="38" height="16" rx="3" fill="#fff"/><rect x="-19" y="-14" width="38" height="16" rx="3" fill="#fff"/><rect x="-19" y="8" width="38" height="16" rx="3" fill="#fff"/></g><g class="blink"><circle cx="11" cy="-28" r="2.6" fill="#3f8f5b"/><circle cx="11" cy="-6" r="2.6" fill="#f2b33d"/><circle cx="11" cy="16" r="2.6" fill="#3f8f5b"/></g><path d="M-13 -28h12M-13 -6h12M-13 16h12" stroke="'+INK+'" stroke-width="2" stroke-linecap="round"/><path d="M-18 44v6M18 44v6" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/>';
A.vm='<rect x="-17" y="-12" width="34" height="24" rx="4" fill="#fff4d6" stroke="'+INK+'" stroke-width="2"/><text x="0" y="5" font-size="11" font-weight="700" text-anchor="middle" fill="'+INK+'">VM</text>';
A.plant='<path d="M-50 40V0l22-14V0l22-14V0l22-14V40z" fill="#efe6d4" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/><rect x="22" y="-46" width="14" height="86" fill="#d8ccb6" stroke="'+INK+'" stroke-width="2.4"/><path d="M22 -36h14M22 -26h14" stroke="#c8553d" stroke-width="3"/><g fill="#fff" stroke="'+INK+'" stroke-width="2"><rect x="-40" y="12" width="10" height="12"/><rect x="-18" y="12" width="10" height="12"/><rect x="4" y="12" width="10" height="12"/></g><path d="M-56 40h100" stroke="'+INK+'" stroke-width="2.4"/>';
A.office='<rect x="-40" y="-46" width="80" height="92" rx="4" fill="#fffdf8" stroke="'+INK+'" stroke-width="2.4"/><g fill="#e0eaf4" stroke="'+INK+'" stroke-width="1.8"><rect x="-30" y="-36" width="16" height="14"/><rect x="-8" y="-36" width="16" height="14"/><rect x="14" y="-36" width="16" height="14"/><rect x="-30" y="-14" width="16" height="14"/><rect x="-8" y="-14" width="16" height="14"/><rect x="14" y="-14" width="16" height="14"/></g><rect x="-9" y="16" width="18" height="30" fill="#c8a978" stroke="'+INK+'" stroke-width="2"/><path d="M-50 46h100" stroke="'+INK+'" stroke-width="2.4"/>';
A.coin='<circle r="13" fill="#f2c14e" stroke="'+INK+'" stroke-width="2"/><text y="5" font-size="14" font-weight="800" text-anchor="middle" fill="'+INK+'">₹</text>';
A.bolt='<path d="M3 -14L-8 2h8l-3 13 11-17H0z" fill="#f2c14e" stroke="'+INK+'" stroke-width="1.8" stroke-linejoin="round"/>';
A.cloud='<path d="M-22 10a12 12 0 0 1 2-23 16 16 0 0 1 30-3 11 11 0 0 1 12 18 9 9 0 0 1-6 8z" fill="#cfc8bd" stroke="'+INK+'" stroke-width="2"/><text y="5" font-size="11" font-weight="800" text-anchor="middle" fill="'+INK+'">CO₂</text>';
A.tree='<path d="M0 46V8" stroke="#7a5230" stroke-width="7" stroke-linecap="round"/><circle cy="-14" r="26" fill="#8cc084" stroke="'+INK+'" stroke-width="2.4"/><circle cx="-18" cy="2" r="16" fill="#8cc084" stroke="'+INK+'" stroke-width="2.4"/><circle cx="18" cy="2" r="16" fill="#8cc084" stroke="'+INK+'" stroke-width="2.4"/><path d="M0 8V-8M0 0l-8-8M0 -2l8-7" stroke="#5b7f3a" stroke-width="2" fill="none"/>';
A.ewaste='<path d="M-36 30l8-22h56l8 22z" fill="#d8ccb6" stroke="'+INK+'" stroke-width="2.2" stroke-linejoin="round"/><rect x="-20" y="-6" width="24" height="16" rx="2" fill="#bfc6d2" stroke="'+INK+'" stroke-width="2" transform="rotate(-12)"/><rect x="2" y="-14" width="20" height="24" rx="2" fill="#e9eef6" stroke="'+INK+'" stroke-width="2" transform="rotate(10)"/><path d="M-28 30h56" stroke="'+INK+'" stroke-width="2"/>';
A.gov='<path d="M-46 -18L0 -44l46 26z" fill="#efe6d4" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/><path d="M-40 -18h80M-44 40h88M-40 32h80" stroke="'+INK+'" stroke-width="2.4"/><g stroke="'+INK+'" stroke-width="2.4" fill="#fffdf8"><rect x="-34" y="-14" width="10" height="46"/><rect x="-12" y="-14" width="10" height="46"/><rect x="10" y="-14" width="10" height="46"/><rect x="28" y="-14" width="6" height="46"/></g>';
A.person='<circle cy="-30" r="13" fill="#f3d7b6" stroke="'+INK+'" stroke-width="2.4"/><path d="M-22 30v-24a22 22 0 0 1 44 0v24z" fill="#2f6fb0" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/><path d="M-5 -30h.1M5 -30h.1" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/><path d="M-5 -24q5 4 10 0" stroke="'+INK+'" stroke-width="2" fill="none"/>';
A.pillar='<rect x="-14" y="-40" width="28" height="80" fill="#fffdf8" stroke="'+INK+'" stroke-width="2.4"/><rect x="-20" y="-48" width="40" height="10" rx="2" fill="#efe6d4" stroke="'+INK+'" stroke-width="2.4"/><rect x="-20" y="38" width="40" height="10" rx="2" fill="#efe6d4" stroke="'+INK+'" stroke-width="2.4"/><path d="M-6 -34v68M6 -34v68" stroke="#d8ccb6" stroke-width="2"/>';
A.pc='<rect x="-30" y="-26" width="60" height="40" rx="4" fill="#e0eaf4" stroke="'+INK+'" stroke-width="2.4"/><path d="M-10 26h20M0 14v12" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/>';
A.check='<circle r="18" fill="#3f8f5b" stroke="'+INK+'" stroke-width="2"/><path d="M-8 0l5 6 11-12" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
A.cross='<circle r="18" fill="#c8553d" stroke="'+INK+'" stroke-width="2"/><path d="M-7 -7l14 14M7 -7l-14 14" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>';
A.arrow='<path d="M-40 0h70M18 -12l14 12-14 12" stroke="'+INK+'" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
A.dot='<circle r="7" fill="currentColor"/>';
A.doc='<path d="M-20 -26h28l12 12v40h-40z" fill="#fff" stroke="'+INK+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M-12 -8h24M-12 2h24M-12 12h16" stroke="#b8ae9c" stroke-width="2.4" stroke-linecap="round"/>';

const K=(d,f,w)=>'<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+INK+'" stroke-width="'+(w||2.4)+'" stroke-linecap="round" stroke-linejoin="round"/>';
A.solar=K('M-40 10l12-34h68l-12 34z','#2f6fb0')+K('M-34 -7h68M-6 -24l-6 34M14 -24l-6 34','none',1.6)+K('M0 10v26M-16 36h32');
A.wind=K('M0 40L-4 -20h8z','#fffdf8')+'<g>'+'<animateTransform attributeName="transform" type="rotate" from="0 0 -24" to="360 0 -24" dur="2.6s" repeatCount="indefinite"/>'+K('M0 -24l-6 -36 6 -2 4 38z','#fff')+K('M0 -24l34 14 -2 6 -34 -14z','#fff')+K('M0 -24l-28 24 -5 -4 31 -24z','#fff')+'</g><circle cy="-24" r="4" fill="'+INK+'"/>';
A.paper=K('M-24 -30h36l12 12v48h-48z','#fff')+K('M-16 -14h28M-16 -4h28M-16 6h28M-16 16h18','none',1.8)+K('M-30 -24v54h46','none',1.8);
A.printer=K('M-34 -6h68v30h-68z','#e9eef6')+K('M-20 -6v-26h40v26','#fff')+K('M-20 14h40v22h-40z','#fff')+'<circle cx="24" cy="4" r="3" fill="#3f8f5b"/>';
A.car=K('M-44 14v-14l10-4 10-16h36l14 16 18 4v14z','#c8553d')+'<circle cx="-24" cy="16" r="9" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/><circle cx="24" cy="16" r="9" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/>'+K('M-18 -4l6 -12h22l10 12z','#e0eaf4',1.8);
A.plane=K('M-44 2l70 -4c10 0 16 4 16 6s-6 6-16 6l-70 -4z','#fff')+K('M-4 -2l-20 -26h10l26 26M-4 10l-20 26h10l26 -26M-40 2l-8 -14h8l8 12','#e0eaf4',2);
A.laptop=K('M-30 -24h60v38h-60z','#e0eaf4')+K('M-40 14h80l-6 10h-68z','#fffdf8');
A.videocall=K('M-38 -28h76v50h-76z','#e0eaf4')+'<circle cx="-16" cy="-8" r="7" fill="#f3d7b6" stroke="'+INK+'" stroke-width="2"/><circle cx="16" cy="-8" r="7" fill="#f3d7b6" stroke="'+INK+'" stroke-width="2"/>'+K('M-26 12a10 10 0 0 1 20 0M6 12a10 10 0 0 1 20 0','none',2)+K('M-10 34h20M0 22v12');
A.bin=K('M-24 -22h48l-6 56h-36z','#8cc084')+K('M-30 -22h60M-8 -30h16','none')+'<g transform="translate(0 6) scale(.8)">'+K('M-8 -10l6 -8 6 8M10 0l4 9-10 1M-12 2l-6 8 10 2','none',2.2)+'</g>';
A.globe='<circle r="32" fill="#e0eaf4" stroke="'+INK+'" stroke-width="2.4"/>'+K('M-32 0h64M0 -32c14 16 14 48 0 64M0 -32c-14 16-14 48 0 64','none',1.8)+K('M-12 -18c6 4 2 10 10 10s6 10 0 14M14 6c4-4 12-2 12 4','#8cc084',1.6);
A.truck=K('M-46 -18h52v32h-52z','#e9eef6')+K('M6 -6h22l12 12v8h-34z','#2f6fb0')+'<circle cx="-30" cy="18" r="8" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/><circle cx="22" cy="18" r="8" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/>';
A.phone=K('M-16 -30h32v60h-32z','#e0eaf4')+K('M-6 22h12','none',2.2);
A.db=K('M-26 -26v52c0 7 52 7 52 0v-52','#e9eef6')+'<ellipse cy="-26" rx="26" ry="8" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/>'+K('M-26 -6c0 7 52 7 52 0M-26 12c0 7 52 7 52 0','none',2);
A.router=K('M-36 0h72v22h-72z','#e9eef6')+K('M-20 0l-8 -24M20 0l8 -24','none')+'<circle cx="-22" cy="11" r="3" fill="#3f8f5b"/><circle cx="-10" cy="11" r="3" fill="#3f8f5b"/><circle cx="2" cy="11" r="3" fill="#f2b33d"/>';
A.lock=K('M-22 -4h44v36h-44z','#f2c14e')+K('M-14 -4v-12a14 14 0 0 1 28 0v12','none',3)+'<circle cy="12" r="4" fill="'+INK+'"/>';
A.chart=K('M-34 30v-60M-34 30h68','none')+K('M-26 30v-20h12v20M-8 30v-36h12v36M10 30v-48h12v48','#8cc084',2);
A.factory=A.plant;
A.handshake=K('M-40 -6l16 -10 14 8 10-6 14 6 26 4M-40 -6l-6 16M46 -4l6 16','none',2.6)+K('M-24 8l10 8 6-4 8 8 8-6 10 8 10-8','#f3d7b6',2.2);
A.money=K('M-34 -18h68v36h-68z','#b9dfb1')+'<circle r="10" fill="#fff" stroke="'+INK+'" stroke-width="2"/><text y="5" font-size="13" font-weight="800" text-anchor="middle" fill="'+INK+'">₹</text>';
A.meterdial='<circle r="30" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/>'+K('M-22 8a24 24 0 0 1 44 0','none',2)+'<g>'+'<animateTransform attributeName="transform" type="rotate" values="-60 0 4;60 0 4;-60 0 4" dur="3s" repeatCount="indefinite"/>'+K('M0 4L0 -20','none',3)+'</g><circle cy="4" r="4" fill="'+INK+'"/>';
A.bulb=K('M-12 18h24M-8 26h16M0 -32a20 20 0 0 0-13 35c3 3 4 6 4 10h18c0-4 1-7 4-10A20 20 0 0 0 0 -32z','#fff4d6');
A.clipboard=K('M-24 -28h48v62h-48z','#fff')+K('M-10 -34h20v10h-20z','#d8ccb6')+K('M-14 -8l4 4 8-8M-14 10l4 4 8-8M4 -6h12M4 12h12','none',2);
A.cpu=K('M-24 -24h48v48h-48z','#e9eef6')+K('M-12 -12h24v24h-24z','#fff4d6',2)+K('M-14 -24v-8M0 -24v-8M14 -24v-8M-14 24v8M0 24v8M14 24v8M-24 -14h-8M-24 0h-8M-24 14h-8M24 -14h8M24 0h8M24 14h8','none',2);
A.network=K('M-30 -20L0 0 30 -20M0 0v26M-30 -20L-30 20M30 -20l0 40','none',2)+'<circle cx="-30" cy="-20" r="9" fill="#e0eaf4" stroke="'+INK+'" stroke-width="2.2"/><circle cx="30" cy="-20" r="9" fill="#e0eaf4" stroke="'+INK+'" stroke-width="2.2"/><circle r="9" fill="#fff4d6" stroke="'+INK+'" stroke-width="2.2"/><circle cy="26" r="9" fill="#e0eaf4" stroke="'+INK+'" stroke-width="2.2"/>';
A.thermo=K('M-6 14v-40a6 6 0 0 1 12 0v40','#fff')+'<circle cy="22" r="11" fill="#c8553d" stroke="'+INK+'" stroke-width="2.4"/>'+K('M0 14v-24','none',5).replace(INK,'#c8553d');
A.ac=K('M-40 -16h80v28h-80z','#fff')+K('M-30 4h60','none',1.8)+'<g class="blink">'+K('M-20 20q4 8 0 14M0 20q4 8 0 14M20 20q4 8 0 14','none',2).replace(INK,'#2f6fb0')+'</g>';
A.shield=K('M0 -32l28 10v18c0 18-12 30-28 36-16-6-28-18-28-36v-18z','#b9dfb1')+K('M-10 0l6 7 14-14','none',3);
A.star=K('M0 -28l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z','#f2c14e',2.2);
A.drop=K('M0 -30c14 20 22 30 22 42a22 22 0 0 1-44 0c0-12 8-22 22-42z','#9cc3e6');
A.mountain=K('M-46 30l30-50 14 20 12-30 36 60z','#d8ccb6')+K('M4 -30l-8 16 8-4 6 6z','#fff',1.6);
A.book=K('M-30 -24h26c4 0 4 4 4 4v46c0-4-4-4-4-4h-26zM30 -24h-26c-4 0-4 4-4 4v46c0-4 4-4 4-4h26z','#fff4d6');
A.bus=K('M-44 -24h88v40h-88z','#f2c14e')+K('M-36 -16h16v14h-16zM-14 -16h16v14h-16zM8 -16h16v14h-16z','#e0eaf4',1.8)+'<circle cx="-26" cy="18" r="8" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/><circle cx="26" cy="18" r="8" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/>';
A.field=K('M-44 24h88','none')+K('M-30 24v-20M-30 8c-8-4-10-12-10-16 6 0 10 6 10 16zM-30 4c8-4 10-12 10-16-6 0-10 6-10 16M0 24v-26M0 4c-8-4-10-12-10-16 6 0 10 6 10 16zM0 0c8-4 10-12 10-16-6 0-10 6-10 16M30 24v-20M30 8c-8-4-10-12-10-16 6 0 10 6 10 16zM30 4c8-4 10-12 10-16-6 0-10 6-10 16','#8cc084',2);
A.magnify='<circle cx="-6" cy="-6" r="20" fill="#e0eaf4" stroke="'+INK+'" stroke-width="2.6"/>'+K('M8 8l22 22','none',5);
A.heart=K('M0 26C-30 6-34-12-22-22c8-6 18-2 22 6 4-8 14-12 22-6 12 10 8 28-22 48z','#e8838a');
A.pencil=K('M-30 30l6-18 40-40 12 12-40 40z','#f2c14e')+K('M-24 12l12 12','none',2);
A.landfill=K('M-46 26c10-30 30-40 46-40s36 10 46 40z','#b5a48a')+K('M-20 -2l8 4M10 -6l6 6M-4 10l10-2','none',2)+'<circle cx="-14" cy="12" r="4" fill="#c8553d"/><circle cx="18" cy="8" r="4" fill="#7a4fa0"/>';
A.target='<circle r="30" fill="#fff" stroke="'+INK+'" stroke-width="2.4"/><circle r="20" fill="#e8838a" stroke="'+INK+'" stroke-width="2"/><circle r="9" fill="#fff" stroke="'+INK+'" stroke-width="2"/>';
A.rupee=A.coin;
A.sky='<path d="M-22 10a12 12 0 0 1 2-23 16 16 0 0 1 30-3 11 11 0 0 1 12 18 9 9 0 0 1-6 8z" fill="#e0eaf4" stroke="'+INK+'" stroke-width="2"/>';
A.user=A.person;
window.SCENE_ART=A;

S.scene=function(el,p){
  const W=p.w||960,H=p.h||540;
  const box=h('div',{class:'sim scene'});el.appendChild(box);
  const svg=sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':p.alt||'Animated explainer'});box.appendChild(svg);
  const cap=h('div',{class:'cap'});box.appendChild(cap);
  /* background: paper with a soft floor line */
  const bg=sv('g');bg.innerHTML=p.bg||`<rect width="${W}" height="${H}" fill="#fffdf8"/><rect y="${H*0.78}" width="${W}" height="${H*0.22}" fill="#f6efe1"/><path d="M0 ${H*0.78}H${W}" stroke="#e6dccb" stroke-width="2"/>`;
  const world=sv('g');svg.append(bg,world);
  /* resolve states: st[k] = state after part k */
  const init={};p.actors.forEach(a=>{init[a.id]=Object.assign({x:0,y:0,s:1,o:1,r:0,v:0,hl:0},a);});
  const states=[];let prev=init;
  p.steps.forEach(s=>{const nx={};for(const id in prev)nx[id]=Object.assign({},prev[id],{d:0,m:null});
    if(s.to)for(const id in s.to){if(!nx[id]){console.warn('scene: unknown actor',id);continue;}Object.assign(nx[id],s.to[id]);}
    nx.__cam=s.cam||(prev.__cam||[W/2,H/2,1]);states.push(nx);prev=nx;});
  init.__cam=states[0]?states[0].__cam:[W/2,H/2,1];
  /* build the drawing for each actor */
  const G={};
  p.actors.forEach(a=>{const g=sv('g',{class:'act'});
    const halo=a.kind==='meter'?sv('rect',{x:-(a.w||200)/2-16,y:-36,width:(a.w||200)+32,height:(a.h||22)+66,rx:16,class:'halo'}):(a.kind==='box'||a.kind==='frame')?sv('rect',{x:-(a.w||200)/2-12,y:-(a.h||60)/2-12,width:(a.w||200)+24,height:(a.h||60)+24,rx:20,class:'halo'}):sv('circle',{r:(a.hr||62),class:'halo'});g.appendChild(halo);
    const body=sv('g');g.appendChild(body);
    if(a.kind==='text'){const t=sv('text',{class:'stext','text-anchor':a.anchor||'middle','font-size':a.size||22,'font-weight':a.weight||700,fill:a.color||INK});body.appendChild(t);G[a.id]={g,halo,body,t};}
    else if(a.kind==='meter'){const w=a.w||200,hh=a.h||22;body.innerHTML=`<text class="mlab" x="${-w/2}" y="-10" font-size="15" font-weight="700" fill="${INK}"></text><rect x="${-w/2}" y="0" width="${w}" height="${hh}" rx="${hh/2}" fill="#efe6d4" stroke="${INK}" stroke-width="2"/><rect class="mfill" x="${-w/2}" y="0" height="${hh}" rx="${hh/2}" fill="${a.color||'#c8553d'}"/><rect x="${-w/2}" y="0" width="${w}" height="${hh}" rx="${hh/2}" fill="none" stroke="${INK}" stroke-width="2"/><text class="mval" x="${w/2}" y="${hh+18}" text-anchor="end" font-size="15" font-weight="800" fill="${INK}"></text>`;G[a.id]={g,halo,body,lab:body.querySelector('.mlab'),fill:body.querySelector('.mfill'),val:body.querySelector('.mval'),w};}
    else if(a.kind==='box'){body.innerHTML=`<rect x="${-(a.w||200)/2}" y="${-(a.h||60)/2}" width="${a.w||200}" height="${a.h||60}" rx="14" fill="${a.fill||'#fff'}" stroke="${a.stroke||INK}" stroke-width="2.4"/><text class="btext" y="${a.sub?-4:6}" text-anchor="middle" font-size="${a.size||19}" font-weight="800" fill="${INK}"></text><text class="bsub" y="18" text-anchor="middle" font-size="13.5" fill="#6b6672"></text>`;G[a.id]={g,halo,body,t:body.querySelector('.btext'),sub:body.querySelector('.bsub')};}
    else if(a.kind==='line'){const d='M'+a.pts.map(q=>q.join(' ')).join('L');body.innerHTML=`<path d="${d}" pathLength="1" fill="${a.fill||'none'}" stroke="${a.color||INK}" stroke-width="${a.width||4}" stroke-linecap="${a.cap||'round'}" stroke-linejoin="round" stroke-dasharray="1 1" ${a.dash?'':''}/>`;G[a.id]={g,halo,body,path:body.firstChild};}
    else if(a.kind==='frame'){const w=a.w||300,hh=a.h||200;body.innerHTML=`<rect x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}" rx="22" fill="${a.fill||'#f4ece0'}" stroke="${a.stroke||'#b8ae9c'}" stroke-width="2.4" stroke-dasharray="${a.dash||'0'}"/><text class="ftext" x="${-w/2+16}" y="${-hh/2+26}" font-size="${a.size||17}" font-weight="800" fill="${a.tcolor||INK}"></text>`;G[a.id]={g,halo,body,t:body.querySelector('.ftext')};}
    else if(a.kind==='flow'||a.kind==='smoke'||a.kind==='heat'){G[a.id]={g,halo,body,parts:[]};if(a.color)body.style.color=a.color;}
    else{body.innerHTML=A[a.art]||'';if(a.color)body.style.color=a.color;
      const lab=sv('text',{class:'alab',y:(a.ly!=null?a.ly:64),'text-anchor':'middle','font-size':Math.max(a.lsize||16,14/(a.s||1)),'font-weight':700,fill:INK});g.appendChild(lab);
      G[a.id]={g,halo,body,lab};}
    world.appendChild(g);});
  /* moving things along a path: positions depend only on time, so pausing and seeking freeze them */
  function partsFor(o,a,n,mk){while(o.parts.length<n){const q=sv('g');q.innerHTML=mk();o.body.appendChild(q);o.parts.push(q);}o.parts.forEach((q,k)=>q.style.display=k<n?'':'none');}
  function pos(id,S1){const s=S1[id];return s?[s.x,s.y]:[0,0];}
  let lastI=-1;
  function frame(i,frac,T){
    const S0=i>0?states[i-1]:init,S1=states[i],D=durs[i],local=frac*D;
    const cur={};
    for(const id in S1){if(id==='__cam')continue;const a=S0[id]||S1[id],b=S1[id];
      const m=b.m!=null?b.m:(p.move||1.3),k=ease(RM?1:Math.min(1,Math.max(0,(local-(b.d||0))/m)));
      const c={};['x','y','s','o','r','v','hl'].forEach(f=>c[f]=lerp(+a[f]||0,+b[f]||0,k));
      ['label','text','art','color','sub','from','to','ly','fill'].forEach(f=>c[f]=k>=.5?b[f]:a[f]);c.k=k;cur[id]=c;}
    /* camera */
    const ca=S0.__cam,cb=S1.__cam,ck=ease(RM?1:Math.min(1,local/(p.camMove||1.6)));
    const cx=lerp(ca[0],cb[0],ck),cy=lerp(ca[1],cb[1],ck),z=lerp(ca[2],cb[2],ck);
    world.setAttribute('transform',`translate(${W/2} ${H/2}) scale(${z}) translate(${-cx} ${-cy})`);
    p.actors.forEach(a=>{const c=cur[a.id],o=G[a.id];
      o.g.setAttribute('transform',`translate(${c.x} ${c.y}) rotate(${c.r}) scale(${Math.max(0.001,c.s)})`);
      o.g.style.opacity=Math.max(0,Math.min(1,c.o));o.g.style.display=c.o<=0.01?'none':'';
      o.halo.style.opacity=c.hl*0.9;if(o.halo.tagName==='circle')o.halo.setAttribute('r',(a.hr||62)*(1+0.06*Math.sin(T*4)));
      if(a.kind==='text'){o.t.innerHTML=c.text!=null?c.text:'';if(c.color)o.t.setAttribute('fill',c.color);}
      else if(a.kind==='meter'){o.fill.setAttribute('width',Math.max(0,Math.min(1,c.v))*o.w);o.lab.textContent=c.label||'';o.val.textContent=c.text||'';if(c.color)o.fill.setAttribute('fill',c.color);}
      else if(a.kind==='box'){o.t.textContent=c.text||'';o.sub.textContent=c.sub||'';if(c.fill){const r=o.body.querySelector('rect');if(r)r.setAttribute('fill',c.fill);}}
      else if(a.kind==='frame'){o.t.textContent=c.text||'';}
      else if(a.kind==='line'){o.path.style.strokeDashoffset=1-Math.max(0,Math.min(1,c.v));if(c.color)o.path.setAttribute('stroke',c.color);}
      else if(a.kind==='flow'){/* things travel from one actor to another */
        const n=a.n||5,per=a.period||2.2,art=c.art||a.art||'coin';
        partsFor(o,a,n,()=>A[art]||A.dot);
        const fa=c.from||a.from,ta=c.to||a.to;const [x0,y0]=fa?(cur[fa]?[cur[fa].x+(a.dx0||0),cur[fa].y+(a.dy0||0)]:[0,0]):[a.x0,a.y0];
        const [x1,y1]=ta?(cur[ta]?[cur[ta].x+(a.dx1||0),cur[ta].y+(a.dy1||0)]:[0,0]):[a.x1,a.y1];
        o.g.setAttribute('transform','');
        o.parts.forEach((q,k)=>{const ph=((T/per)+k/n)%1,e=ph;const arc=(a.arc!=null?a.arc:-60)*Math.sin(Math.PI*e);
          const x=lerp(x0,x1,e)-(c.x||0)*0,y=lerp(y0,y1,e)+arc;const fade=Math.min(1,Math.min(e,1-e)*6);
          q.setAttribute('transform',`translate(${x} ${y}) scale(${a.ps||1})`);q.style.opacity=fade;});}
      else if(a.kind==='smoke'){const n=a.n||5,per=a.period||3;partsFor(o,a,n,()=>A.cloud);const v=Math.max(0,c.v);
        o.parts.forEach((q,k)=>{const ph=((T/per)+k/n)%1;q.setAttribute('transform',`translate(${Math.sin(ph*5+k)*10+ph*30} ${-ph*(a.rise||150)}) scale(${(0.5+ph*0.9)*v})`);q.style.opacity=v<=0.02?0:Math.min(1,(1-ph)*1.6);});}
      else if(a.kind==='heat'){const n=a.n||3;partsFor(o,a,n,()=>'<path d="M0 0c-8-8 8-14 0-22s8-14 0-22" stroke="#c8553d" stroke-width="3" fill="none" stroke-linecap="round"/>');const v=Math.max(0,c.v);
        o.parts.forEach((q,k)=>{const ph=((T/1.6)+k/n)%1;q.setAttribute('transform',`translate(${(k-(n-1)/2)*(a.gap||22)} ${-ph*24})`);q.style.opacity=v*(1-ph);});}
      else{o.lab.textContent=c.label||'';if(c.ly!=null)o.lab.setAttribute('y',c.ly);if(c.art&&c.art!==o.art){o.body.innerHTML=A[c.art]||'';o.art=c.art;}}
    });
  }
  const durs=p.steps.map(s=>s.dur||autoDur(strip(s.cap)));
  function render(i){cap.innerHTML=p.steps[i].cap||'';if(i!==lastI){cap.classList.remove('in');void cap.offsetWidth;cap.classList.add('in');lastI=i;}}
  const pl=vplayer(box,p.steps.length,render,{texts:p.steps.map(s=>strip(s.cap)),durs,onTime:frame,clickStage:svg});
  return {setVariant(){}};
};
})();
