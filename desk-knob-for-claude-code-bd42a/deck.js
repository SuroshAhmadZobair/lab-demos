(()=>{
'use strict';
const $=s=>document.querySelector(s), {seg:SEG,answers:ANSWERS}=window.REC;
const C={fg:'#f1f3f8',dim:'#7b8496',blue:'#8ea6ff',ring:'#7f9bff',yellow:'#e9cf58',green:'#7ed491',orange:'#e08a63',card:'#222a3a',track:'#1d2230'};
const SUBS=['#5f82ff','#b56be6','#e6a637','#4fc3a1'];

/* ---------- the desk: place every plane on the rendered scene ---------- */
let L,scale=1;
function homography(w,h,q){ // rect 0,0,w,h -> quad tl,tr,br,bl
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3;
  const D=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/D,k=(dx1*dy3-dx3*dy1)/D;
  const a=x1-x0+g*x1,b=x3-x0+k*x3,d=y1-y0+g*y1,e=y3-y0+k*y3;
  return `matrix3d(${[a/w,d/w,0,g/w,b/h,e/h,0,k/h,0,0,1,0,x0,y0,0,1].join(',')})`;
}
function planes(down){
  const p=down?L.down:L;
  $('#glass').style.transform=homography(720,720,p.glass);
}
function layout(){
  const vw=innerWidth,vh=innerHeight,name=vw/vh>1.02?'landscape':'portrait';
  if(!L||L.name!==name){
    L={...window.LAYOUT[name],name};const T=$('#tablet').style,k=name==='landscape'?80:60;
    $('#scene').src=L.img;$('#down').src=L.down.img;$('#blur').style.backgroundImage=`url(${L.img})`;
    const [a,b,c,d]=L.down.crop;Object.assign($('#down').style,{left:a+'px',top:b+'px',width:c-a+'px',height:d-b+'px'});
    Object.assign($('#stage').style,{width:L.w+'px',height:L.h+'px'});
    T.width=L.ts[0]*k+'px';T.height=L.ts[1]*k+'px';T.setProperty('--fs',name==='landscape'?'21px':'16.5px');
    T.transform=homography(L.ts[0]*k,L.ts[1]*k,L.tablet);
    for(const id of ['#hud','#knob','#keys']) $(id).style.transform=homography(480,480,L.hud);
    planes(false);
  }
  const [sx,sy,ex,ey]=L.safe,sw=ex-sx,sh=ey-sy,cover=Math.max(vw/L.w,vh/L.h),fit=Math.min(vw/sw,vh/sh);
  scale=cover<=fit?Math.min(fit,cover*1.3):fit;
  const at=(v,W,c)=>W*scale>=v?Math.min(0,Math.max(v-W*scale,v/2-c*scale)):v/2-c*scale;
  $('#stage').style.transform=`translate(${at(vw,L.w,(sx+ex)/2)}px,${at(vh,L.h,(sy+ey)/2)}px) scale(${scale})`;
}
addEventListener('resize',layout);layout();
$('#ticks').innerHTML=Array.from({length:40},(_,i)=>{const a=i*Math.PI/20,r=i%5?191:187;return `<line x1="${Math.cos(a)*r}" y1="${Math.sin(a)*r}" x2="${Math.cos(a)*198}" y2="${Math.sin(a)*198}"/>`}).join('');

/* ---------- sound: a detent click and a two-note alert ---------- */
let ac;
const wake=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}};
function click(f=2600,v=.16){ if(!ac||ac.state!=='running')return;const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*.018,ac.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(d.length*.13));n.buffer=b;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=1.1;const g=ac.createGain();g.gain.value=v;n.connect(bp).connect(g).connect(ac.destination);n.start(); }
function tone(fs){ if(!ac||ac.state!=='running')return;fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.13;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+.22);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.25)}); }

/* ---------- state fed by the bridge's records ---------- */
let shown=0,agents,usage,open,view,page,slide,online,timers=[],finished,shake=0,run=0;
const now=()=>performance.now()/1000;
const later=(s,f)=>{const r=run;timers.push(setTimeout(()=>r===run&&f(),s*1000))};
function pages(){ const out=[{home:1}];for(const s of agents.values())if(!s.parent){out.push(s);for(const a of agents.values())if(a.parent===s.id)out.push(a)}return out }
const pageOf=id=>Math.max(0,pages().findIndex(p=>p.id===id));
function goto(i,dir){ const n=pages().length;i=Math.max(0,Math.min(n-1,i));if(i===page)return false;slide={from:page,dir:dir||Math.sign(i-page),t:now()};page=i;shown=now();return true }
function record(r){
  if(r.type==='reset'){agents.clear();open.clear();online=true}
  else if(r.type==='usage')usage=r;
  else if(r.type==='agent'){
    const cur=pages()[page],old=agents.get(r.id),same=old&&old.state===r.state;
    agents.set(r.id,{...r,since:same?old.since:now()-Math.min(r.since_s,2),n:old?old.n:[...agents.values()].filter(a=>a.parent).length});
    if(cur&&cur.id)page=pageOf(cur.id);
    if(!same&&r.state==='done')tone([660,880]);
  }
  else if(r.type==='request'||r.type==='question'){
    const was=open.get(r.id);open.set(r.id,{...r,pos:null,chosen:0});tone([880,1180]);
    if(was)view={id:r.id,t:now()};else surface();
  }
  else if(r.type==='close')settle(r.id);
}
function surface(){ if(view)return;const q=[...open.values()].find(o=>!o.dismissed);if(!q)return;goto(pageOf(q.agent));view={id:q.id,t:now()+.25} }
function settle(id){ const q=open.get(id);if(!q)return;open.delete(id);if(view&&view.id===id){view=null;later(1.7,surface)} }

/* ---------- play the recorded stretches ---------- */
let doneSegs;
function play(name,then){ const s=SEG[name];for(const e of s)later(e.t,()=>{
    if(e.rec)record(e.rec);else if('hook' in e)hooked(e);else termLine(e);});
  later(s[s.length-1].t+.05,()=>{doneSegs.add(name);then&&then()}) }
function after(){ if(['1','2'].every(k=>finished.has(k))&&!finished.has('mid')){finished.add('mid');play('mid')} }
function answered(rid,how){ // an answer reached the bridge: from the deck or from the terminal
  const q=open.get(rid);if(!q||q.sent)return;q.sent=true;
  if(q.type==='question'){
    if(how==='deck'&&q.part===0){part0=q.chosen;play('1:part');return}
    lastAnswer=how==='deck'?ANSWERS[part0+','+q.chosen]:termAnswer;
    settle(rid);if(how==='terminal')hooked({req:rid,how});play('1:'+how,()=>{finished.add('1');after()});
  }else{ settle(rid);play(rid+':'+how,()=>{finished.add(String(rid));rid===3?later(24,boot):after()}) }
}
let part0=1,lastAnswer={},termAnswer={};

/* ---------- the terminal ---------- */
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const pane=s=>$('#'+s+' .log');
const put=(s,e)=>{const p=pane(s),sp=p.querySelector('.spin');sp?p.insertBefore(e,sp):p.append(e);while(p.children.length>14)p.firstChild.remove();p.scrollTop=1e5};
function termLine(e){
  if(e.kind==='user')put(e.term,el('p','user',e.text));
  else if(e.kind==='tool')put(e.term,el('p','tool',e.text));
  else if(e.kind==='say')put(e.term,el('p','say',e.text));
  else if(e.kind==='result')put(e.term,el('p','res',e.text));
  else if(e.kind==='prompt')promptFor(e.term,open.get(e.req));
  else if(e.kind==='ask')questionFor(e.term,e.req,e.questions,0);
}
function choice(box,label,note,f){const b=el('button','',label);if(note)b.append(el('i','',' '+note));b.onclick=()=>{wake();f();kn.focus({preventScroll:true})};box.append(b)}
function promptFor(s,q){ if(!q)return;const box=el('div','ask');box.dataset.req=q.id;const h=el('p');h.append(el('b','',q.tool==='Bash'?'Bash command':'Edit file'));box.append(h);
  box.append(el('p','cmd',q.body.split('\n# ')[0]));box.append(el('p','',q.tool==='Bash'?'Do you want to proceed?':'Do you want to make this edit?'));
  choice(box,'1. Yes','',()=>answered(q.id,'tallow'));choice(box,'2. No','',()=>answered(q.id,'tdeny'));put(s,box);$('#'+s).classList.add('asks') }
function questionFor(s,id,qs,i){ const old=pane(s).querySelector('.ask');if(old)old.remove();const box=el('div','ask');box.dataset.req=id;if(!i)termAnswer={};
  const h=el('p');h.append(el('b','',qs[i].header+' '));h.append(qs[i].question);box.append(h);
  qs[i].options.forEach((o,k)=>choice(box,`${k+1}. ${o.label}`,o.description,()=>{termAnswer[qs[i].question]=o.label;i+1<qs.length?questionFor(s,id,qs,i+1):answered(id,'terminal')}));
  put(s,box);$('#'+s).classList.add('asks') }
function hooked(e){ // what hook.py handed back to Claude Code
  const box=document.querySelector(`.ask[data-req="${e.req}"]`),s=box?box.closest('.pane').id:'s1',d=e.hook&&e.hook.hookSpecificOutput.decision;
  if(box)box.remove();$('#'+s).classList.remove('asks');
  if(e.req===1){if(!box)return;for(const [q,a] of Object.entries(lastAnswer)){const l=el('p','res',q+' ');l.append(el('b','',a));put(s,l)}}
  else{const yes=e.how==='allow'||e.how==='tallow',what=e.req===2?'Bash(idf.py build, flash, play_wake_words.py)':'Update(main/app_main.c)';
    put(s,el('p','tool',what));put(s,el('p','res'+(yes?'':' no'),d?(d.message||'Allowed on the agent deck.'):(yes?'Allowed here.':'Refused here.')))}
}
setInterval(()=>{ if(!agents)return;for(const [s,name] of [['s1','Kitchen'],['s2','Desk']]){const a=[...agents.values()].find(x=>!x.parent&&x.name.startsWith(name));let sp=pane(s).querySelector('.spin');
  if(a&&a.state==='working'){if(!sp){sp=el('p','spin');pane(s).append(sp);pane(s).scrollTop=1e5}sp.textContent=`${'·+*+'[Math.floor(now()*3)%4]} Working (${Math.floor(now()-a.since)}s)`}else if(sp)sp.remove()} },200);

/* ---------- the knob ---------- */
let angle=0,tickOff;
function spin(d){ angle+=d*9;$('#ticks').style.transform=`rotate(${angle}deg)`;$('#ticks').classList.add('on');clearTimeout(tickOff);tickOff=setTimeout(()=>$('#ticks').classList.remove('on'),600) }
function turn(d){ click();spin(d);
  if(!view){goto(page+d,d);return}
  const q=open.get(view.id);if(!q||now()<view.t)return;const n=steps(q);
  q.pos=Math.max(0,Math.min(n.count-1,(q.pos==null?n.start:q.pos)+d));
}
function press(){ click(1500,.24);$('#stage').classList.add('pressed');planes(true);setTimeout(()=>{$('#stage').classList.remove('pressed');planes(false)},130);
  if(!view){const p=pages()[page],need=[...open.values()].find(o=>p.home||o.agent===p.id||false);if(need){need.dismissed=false;goto(pageOf(need.agent));view={id:need.id,t:now()}}else shake=now();return}
  const q=open.get(view.id);if(!q||now()<view.t)return;const n=steps(q),pos=q.pos==null?n.start:q.pos;
  if(q.type==='request'){const f=pos-n.scroll;if(f===0)answered(q.id,'deny');else if(f===1)answered(q.id,'allow');else if(f===2)dismiss();else shake=now()}
  else if(pos<q.options.length){q.chosen=q.multi?q.chosen^(1<<pos):1<<pos;if(!q.multi)setTimeout(()=>{q.pos=q.options.length},160)}
  else if(q.chosen)answered(q.id,'deck');else shake=now();
}
function dismiss(){ if(!view)return;const q=open.get(view.id);if(q){q.dismissed=true;q.pos=null}view=null }
const kn=$('#knob');let drag=null,hold;
const angleAt=e=>{const r=L.hud,cx=(r[0][0]+r[1][0]+r[2][0]+r[3][0])/4,cy=(L.glass[0][1]+L.glass[2][1])/2,b=$('#stage').getBoundingClientRect();return Math.atan2((e.clientY-b.top)/scale-cy,((e.clientX-b.left)/scale-cx)*.86)*180/Math.PI};
kn.addEventListener('pointerdown',e=>{wake();kn.setPointerCapture(e.pointerId);drag={a:angleAt(e),sum:0,moved:0,x:e.clientX,y:e.clientY};hold=setTimeout(()=>{if(drag&&!drag.moved){drag.held=1;click(1100,.2);dismiss()}},620)});
kn.addEventListener('pointermove',e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7)drag.moved=1;if(!drag.moved)return;const a=angleAt(e);let d=a-drag.a;d=((d+540)%360)-180;drag.a=a;drag.sum+=d;while(Math.abs(drag.sum)>=20){const s=Math.sign(drag.sum);drag.sum-=20*s;turn(s)}});
const up=()=>{clearTimeout(hold);if(drag&&!drag.moved&&!drag.held)press();drag=null};
kn.addEventListener('pointerup',up);kn.addEventListener('pointercancel',()=>{clearTimeout(hold);drag=null});
let wh=0;$('#stage').addEventListener('wheel',e=>{if(e.target.closest('#tablet'))return;e.preventDefault();wh+=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(Math.abs(wh)>=40){turn(Math.sign(wh));wh=0}},{passive:false});
for(const [id,d] of [['#cw',1],['#ccw',-1]])$(id).onclick=e=>{wake();turn(d);if(e.detail)kn.focus({preventScroll:true})}; // after a click the keys drive the knob again
addEventListener('keydown',e=>{if(e.target.closest('button')&&(e.key==='Enter'||e.key===' '))return;const k={ArrowRight:()=>turn(1),ArrowDown:()=>turn(1),ArrowLeft:()=>turn(-1),ArrowUp:()=>turn(-1),Enter:press,' ':press,Escape:dismiss}[e.key];if(k){e.preventDefault();wake();k()}});

/* ---------- the round screen, 240 x 240 ---------- */
const g=$('#glass').getContext('2d');g.scale(3,3);
const F=(s,b)=>g.font=`${b?700:400} ${s}px "Space Mono",monospace`;
const tw=s=>g.measureText(s).width;
function text(s,x,y,c,size,bold,al='center'){F(size,bold);g.fillStyle=c;g.textAlign=al;g.fillText(s,x,y)}
function marquee(s,y,w,c,size,bold,t0=0){F(size,bold);const W=tw(s);if(W<=w){text(s,120,y,c,size,bold);return}
  const gap=34,off=Math.max(0,(now()-t0-1.2)*26)%(W+gap);g.save();g.beginPath();g.rect(120-w/2,y-size,w,size*1.5);g.clip();for(const k of[0,1])text(s,120-w/2-off+k*(W+gap),y,c,size,bold,'left');
  g.restore();const gr=(x0,x1)=>{const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(Math.min(x0,x1),y-size,12,size*1.5)};if(off>0)gr(120-w/2,132-w/2);gr(120+w/2,108+w/2)}
function wrap(s,w,size){F(size);const n=Math.floor(w/tw('0')),out=[];for(const para of s.split('\n')){let l='';for(let word of para.split(/(?<=[ /])/)){while(word.length>n){if(l){out.push(l);l=''}out.push(word.slice(0,n));word=word.slice(n)}if((l+word).trimEnd().length>n){out.push(l);l=word}else l+=word}out.push(l)}return out}
const rr=(x,y,w,h,r,fill,stroke,lw=1.6)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}};
const arc=(r,a,b,c,w)=>{g.beginPath();g.arc(120,120,r,a,b);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()};
const R=Math.PI/180;

/* the mascot: a small pixel bot, drawn cell by cell */
function shade(c,k){const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function bot(cx,by,u,color,mood){ // by = floor line, u = cell
  const t=now(),px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(cx+x*u,by+y*u,w*u+.25,h*u+.25)};
  let y=0,arm=0,look=0,legs=0,blink=(t%3.7)<.13,lap=0;
  if(mood==='work'){y=Math.floor(t*5)%2?-.0:-.5;arm=Math.floor(t*9)%2;lap=1;look=-1}
  else if(mood==='need'){const k=t%1.5;y=k<.5?-Math.sin(k/.5*Math.PI)*3:0;arm=-3-(Math.floor(t*6)%2);}
  else if(mood==='done'){const k=t%1.1;y=-Math.abs(Math.sin(k/1.1*Math.PI*2))*2.2;arm=-3;}
  else if(mood==='find'){look=Math.sin(t*2)>0?1:-1;legs=Math.floor(t*4)%2}
  else{look=(t%6)<3?0:((t%6)<4.5?1:-1);y=Math.floor(t*1.6)%2?-.35:0}
  const d=shade(color,.74),x0=lap?1.4:0;
  px(x0-.5,y-12.2,1,2,d);px(x0-1,y-13.4,2,1.4,mood==='need'&&Math.floor(t*4)%2?C.yellow:color);           // antenna
  px(x0-4,y-10.5,8,1,color);px(x0-5,y-9.5,10,6.2,color);px(x0+3.8,y-9.5,1.2,6.2,d);px(x0-4,y-3.4,8,1,d);       // body
  px(x0-6.6,y-7+arm*.6,1.7,2.2,color);px(x0+4.9,y-7+(mood==='work'?(1-arm):arm)*.6,1.7,2.2,d);                 // arms
  px(x0-3.6+(legs?.4:0),y-2.4,2.4,2.4-y,color);px(x0+1.2-(legs?.4:0),y-2.4,2.4,2.4-y,color);                   // feet
  const ey=mood==='done'?0:1;if(mood==='done'){px(x0-3,y-7.4,2,.6,'#000');px(x0+1,y-7.4,2,.6,'#000')}
  else if(blink)for(const e of[-2.8,1.2])px(x0+e+look*.6,y-6.6,1.6,.5,'#000');else for(const e of[-2.8,1.2])px(x0+e+look*.6,y-7.8,1.6,2.1*ey,'#000');
  if(lap){px(x0-9.8,-7.2,6.2,4.6,'#9cc7e6');px(x0-9.2,-6.6,5,3.4,'#6fa3c9');px(x0-10,-2.6,8,1.2,'#c4dcec');const w=[3,2,3.6,1.4][Math.floor(t*4)%4];px(x0-8.6,-5.9,w,.6,'#e9f5ff');px(x0-8.6,-4.7,[2,3.4,1.2,3][Math.floor(t*4)%4],.6,'#e9f5ff')}
}
function confetti(cy,since){const a=now()-since;if(a>2.6)return;for(let i=0;i<22;i++){const an=i*2.4,sp=22+(i*37%30),x=120+Math.cos(an)*sp*a*1.5,y=cy-30+Math.sin(an)*sp*a-26*a+30*a*a;g.globalAlpha=Math.max(0,1-a/2.6);g.fillStyle=[C.yellow,C.blue,C.orange,C.green][i%4];g.fillRect(x,y,3,3)}g.globalAlpha=1}
const mood=a=>a.state==='working'?'work':a.state==='needs_you'?'need':a.state==='done'?'done':'idle';
const span=s=>{s=Math.max(0,Math.floor(s));return s<60?s+'s':Math.floor(s/60)+'m'};
const mins=m=>m>=1440?`${Math.floor(m/1440)}d ${Math.floor(m%1440/60)}h`:`${Math.floor(m/60)}h ${m%60}m`;
const tokens=n=>(n/1000).toFixed(1).replace('.0','')+'k tokens';

function dots(){ const ps=pages(),cur=ps[page]||ps[0],fam=p=>p.home?0:(p.parent||p.id),groups=[];for(const p of ps){const f=fam(p);let q=groups.find(x=>x.f===f);if(!q)groups.push(q={f,ps:[]});q.ps.push(p)}
  const items=[];for(const q of groups){const need=x=>x.state==='needs_you';if(q.f===fam(cur))q.ps.forEach(p=>items.push({w:p===cur?5:.8,c:p===cur?'#fff':need(p)?C.yellow:'#76809a'}));else items.push({w:q.ps.length>1?13:.8,c:q.ps.some(need)?C.yellow:'#76809a'})}
  const total=items.reduce((s,i)=>s+i.w,0)+(items.length-1)*9.5;let a=90+total/2;for(const i of items){arc(106,(a-i.w)*R,(a+.01)*R,i.c,4.6);a-=i.w+9.5} }
function home(){ const list=[...agents.values()],n=s=>list.filter(a=>a.state===s).length,need=n('needs_you'),work=n('working'),dn=n('done');
  const A=150,B=390,five=online?usage.five_hour_pct:0,week=online?usage.seven_day_pct:0;
  arc(98,A*R,B*R,C.track,5);arc(88.5,A*R,B*R,C.track,5);
  if(online){arc(98,A*R,(A+240*week/100)*R,C.ring,5);arc(88.5,A*R,(A+240*five/100)*R,C.orange,5)}
  text(!online?'Connecting...':need?`${need} need${need>1?'':'s'} you`:work?`${work} working`:dn?`${dn} done`:'Ready',120,62,need?C.yellow:C.dim,13,need);
  bot(120,132,4.3,C.orange,!online?'find':need?'need':work?'work':dn?'done':'idle');
  text(online?`Usage ${five}%`:'Usage --%',120,154,C.orange,14,1);text(online?`Weekly ${week}%`:'Weekly --%',120,172,C.blue,14,1);
  marquee(online?`Usage resets in ${mins(usage.five_hour_resets_min)}, weekly in ${mins(usage.seven_day_resets_min)}`:'No plan data',189,116,C.blue,11,0,Math.max(shown,bootAt));
}
function agentPage(a){ const col=a.parent?SUBS[a.n%SUBS.length]:C.orange,st={working:['Working',C.blue],needs_you:['Needs you',C.yellow],done:['Done',C.green],idle:['Idle',C.dim]}[a.state],need=[...open.values()].some(o=>o.agent===a.id);
  if(a.state==='done')confetti(120,a.since);marquee(a.name,50,142,C.fg,13,1,shown);F(13,1);const w1=tw(st[0]);F(12);const d=' for '+span(now()-a.since),w2=tw(d),x=120-(w1+w2)/2;text(st[0],x,68,st[1],13,1,'left');text(d,x+w1,68,C.dim,12,0,'left');
  bot(120,a.parent||need?132:136,4.2,col,mood(a));
  if(need){rr(66,152,108,34,17,C.orange,C.ring,2.2);text('Review',120,174,'#1c0f08',14,1)}
  else{const y=a.parent?150:154;if(a.state==='done')text(a.model,120,y,C.dim,11.5);else marquee(a.detail||'Starting',y,164,C.dim,11.5,0,shown);
    if(a.parent){marquee('in '+(agents.get(a.parent)||{}).name,166,158,C.dim,11.5,0,shown);text(tokens(a.tokens),120,184,C.fg,12.5)}
    else{text(a.context_pct<0?'':`Context ${a.context_pct}%`,120,171,C.orange,13,1);text(a.tokens?tokens(a.tokens):'',120,188,C.fg,12.5)}}
  if(!a.parent&&a.context_pct>=0){arc(112,125*R,235*R,C.track,4);arc(112,(125)*R,(125+110*a.context_pct/100)*R,C.orange,4)}
}
const LINES=7;
function steps(q){ if(q.type==='question')return{count:q.options.length+1,start:0};const n=wrap(q.body,172,12).length,scroll=Math.max(0,Math.ceil((n-LINES)/2));return{count:scroll+3,scroll,start:scroll?0:1} }
function side(f,size){arc(112,-34*R,34*R,C.track,4);const a=-34+f*(68-68*size);arc(112,a*R,(a+68*size)*R,C.fg,4)}
function requestView(q){ const n=steps(q),pos=q.pos==null?n.start:q.pos,lines=wrap(q.body,172,12),focus=pos-n.scroll,a=agents.get(q.agent)||{};
  q.sy=(q.sy??0)+(Math.min(pos,n.scroll)*2-(q.sy??0))*.3;
  text(q.tool,120,38,C.fg,14,1);marquee(a.name||'',54,134,C.dim,11.5,0,view.t);
  g.save();g.beginPath();g.rect(20,61,196,LINES*15.4+1);g.clip();g.globalAlpha=focus===2?.35:1;lines.forEach((l,i)=>{const y=73+(i-q.sy)*15.4;if(y>40&&y<200)text(l,34,y,l[0]==='#'||(q.tool==='Bash'&&i>lines.findIndex(z=>z[0]==='#')&&lines.some(z=>z[0]==='#'))?C.dim:q.tool==='Edit'&&l[0]==='+'?C.green:q.tool==='Edit'&&l[0]==='-'?'#ef8b80':C.fg,12,0,'left')});g.restore();
  if(n.scroll){side(Math.min(1,q.sy/2/n.scroll),LINES/lines.length)}
  const by=196,al=focus<0?.42:1;g.globalAlpha=al;
  rr(82,by-16,32,32,10,C.card,focus===0?C.ring:null,2.4);g.strokeStyle=C.fg;g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(93,by-5);g.lineTo(103,by+5);g.moveTo(103,by-5);g.lineTo(93,by+5);g.stroke();
  g.beginPath();g.arc(142,by,16,0,7);g.fillStyle=C.orange;g.fill();if(focus===1){g.beginPath();g.arc(142,by,19,0,7);g.strokeStyle=C.ring;g.lineWidth=2.4;g.stroke()}
  g.strokeStyle='#1c0f08';g.lineWidth=2.8;g.lineJoin='round';g.beginPath();g.moveTo(135,by);g.lineTo(140,by+5);g.lineTo(149,by-5);g.stroke();g.globalAlpha=1;
  if(focus===2){rr(66,104,108,32,16,'#10131b',C.ring,2.2);text('Dismiss',120,125,C.fg,14,1)}
}
function questionView(q){ const N=q.options.length,pos=q.pos==null?0:q.pos;q.ty=(q.ty??0);
  marquee(q.question,42,148,C.fg,13.5,1,view.t);text(q.tool,120,58,C.dim,11.5);
  const cards=q.options.map(o=>{const l=wrap(o,140,11.5);return{l,h:l.length*14+14}});let y=0;for(const c of cards){c.y=y;y+=c.h+6}
  const f=cards[Math.min(pos,N-1)],target=f.y+f.h/2-46;q.ty+=(target-q.ty)*.28;
  const has=q.chosen>0;g.save();g.beginPath();g.rect(0,66,240,108);g.clip();
  cards.forEach((c,i)=>{const cy=74+c.y-q.ty,on=q.chosen>>i&1,fo=i===pos;const w=fo?196:180,x=(222-w)/2;g.globalAlpha=fo||pos===N?1:.55;rr(x+2,cy,w-4,c.h,10,on?'#7a3f28':C.card,fo?C.ring:null,2.2);c.l.forEach((l,k)=>text(l,x+12,cy+17+k*14,C.fg,11.5,0,'left'));
    const bx=x+w-24,b=cy+c.h/2-7;if(q.multi)rr(bx,b,14,14,3,on?C.fg:null,C.fg,1.7);else{g.beginPath();g.arc(bx+7,b+7,7,0,7);if(on){g.fillStyle=C.fg;g.fill()}g.strokeStyle=C.fg;g.lineWidth=1.7;g.stroke()}
    if(on){g.strokeStyle='#7a3f28';g.lineWidth=2.4;g.beginPath();g.moveTo(bx+3.4,b+7.2);g.lineTo(bx+6,b+10);g.lineTo(bx+10.8,b+4.2);g.stroke()}});
  g.restore();g.globalAlpha=1;side(Math.min(pos,N-1)/(N-1),1/N);
  g.save();g.globalAlpha=has?1:.4;rr(70,181,100,31,15.5,C.orange,pos===N?C.ring:null,2.4);text('Send',120,201.5,'#1c0f08',14,1);g.restore();
}
let bootAt=0;
const drawPage=i=>{const p=pages()[i];if(!p)return;p.home?home():agentPage(p)};
function frame(){ requestAnimationFrame(frame);
  g.setTransform(3,0,0,3,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,240,240);
  const s=now()-shake;if(s<.3)g.translate(Math.sin(s*50)*4*(1-s/.3),0);
  if(view&&open.has(view.id)&&now()>=view.t){const q=open.get(view.id),k=Math.min(1,(now()-view.t)/.2);g.globalAlpha=1;g.translate(120,120);g.scale(.9+.1*k,.9+.1*k);g.translate(-120,-120);q.type==='question'?questionView(q):requestView(q);if(k<1){g.globalAlpha=1-k;g.fillStyle='#000';g.fillRect(-20,-20,280,280)}}
  else{const k=slide?Math.min(1,(now()-slide.t)/.26):1,e=1-(1-k)**3;
    if(k<1){g.save();g.translate(-slide.dir*240*e,0);drawPage(slide.from);g.restore();g.save();g.translate(slide.dir*240*(1-e),0);drawPage(page);g.restore()}else drawPage(page);
    if(online)dots()}
}
function boot(){ run++;timers.forEach(clearTimeout);timers=[];agents=new Map();open=new Map();usage={five_hour_pct:0,seven_day_pct:0,five_hour_resets_min:0,seven_day_resets_min:0};view=null;page=0;slide=null;online=false;finished=new Set();doneSegs=new Set();bootAt=now();
  for(const s of['s1','s2']){pane(s).textContent='';$('#'+s).classList.remove('asks')}
  later(1.7,()=>play('main')) }
window.deck={turn,press,dismiss,get state(){const q=view&&open.get(view.id),n=q&&steps(q);return{page,view:q&&{...q,focus:q.type==='request'?['deny','allow','dismiss'][(q.pos??n.start)-n.scroll]||'reading':q.pos||0},open:open.size,agents:[...agents.values()].map(a=>a.name+':'+a.state)}}};
Promise.all([document.fonts.load('400 12px "Space Mono"'),document.fonts.load('700 12px "Space Mono"')]).catch(()=>{}).then(()=>{boot();frame()});
})();
