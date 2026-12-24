const R=window.RUN,$=s=>document.querySelector(s),stage=$('#stage'),wires=$('#wires'),box=$('#nodes');
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`,NS='http://www.w3.org/2000/svg';
const PLAY=14.5; // seconds a whole run takes on screen
let T=0,on=false,last=0,shown={};
const el={};
for(const n of R.nodes){const b=document.createElement('button');b.className='node';b.innerHTML='<b></b><small></small><i hidden></i>';b.firstChild.textContent=n.label;b.onclick=()=>openNode(n);box.append(b);el[n.id]=b}
const paths=R.edges.map(e=>{const p=document.createElementNS(NS,'path'),c=document.createElementNS(NS,'circle');p.setAttribute('class','w'+(e.loop?' loop':''));c.setAttribute('class','pulse'+(e.loop?' l':''));c.setAttribute('r',5);wires.append(p,c);return{e,p,c}});
function layout(){const w=stage.clientWidth,h=stage.clientHeight,tall=innerWidth<=760,cols=1+Math.max(...R.nodes.map(n=>n.col));
  const nw=tall?Math.min(118,(w-36)/3):Math.min(178,w/cols-38);stage.style.setProperty('--nw',nw+'px');const P={};
  for(const n of R.nodes){const a=(n.col+.5)/cols,l=n.lane; // lane -1..1
    P[n.id]=tall?{x:w/2+l*(nw+8),y:12+a*(h-24)}:{x:20+a*(w-40),y:h/2+l*h*.31};el[n.id].style.left=P[n.id].x+'px';el[n.id].style.top=P[n.id].y+'px'}
  for(const{e,p}of paths){const A=P[e.a],B=P[e.b],hh=el[e.a].offsetHeight/2,hb=el[e.b].offsetHeight/2;let d;
    if(e.loop)d=tall?`M${A.x+nw/2} ${A.y}C${A.x+nw/2+60} ${A.y} ${B.x+nw/2+60} ${B.y} ${B.x+nw/2+3} ${B.y}`:`M${A.x} ${A.y+hh}C${A.x} ${A.y+hh+90} ${B.x} ${B.y+hb+90} ${B.x} ${B.y+hb+3}`;
    else if(tall){const y1=A.y+hh,y2=B.y-hb,m=(y1+y2)/2;d=`M${A.x} ${y1}C${A.x} ${m} ${B.x} ${m} ${B.x} ${y2}`}
    else{const x1=A.x+nw/2,x2=B.x-nw/2,m=(x1+x2)/2;d=`M${x1} ${A.y}C${m} ${A.y} ${m} ${B.y} ${x2} ${B.y}`}
    p.setAttribute('d',d)}
  draw()}
function draw(){
  for(const n of R.nodes){const b=el[n.id],done=n.runs.filter(r=>r.e<=T),cur=n.runs.find(r=>r.s<=T&&r.e>T),l=done.at(-1);
    b.dataset.s=T<R.planned&&n.id!=='plan'?'off':cur?'run':l?'done':'wait';
    const v=!cur&&l?l.mark:'';b.classList.toggle('bad',v==='bad');b.classList.toggle('good',v==='good');
    const doing=cur?.tools.filter(t=>t.t<=T).at(-1);
    b.children[1].textContent=cur?(doing?.d||'Thinking'):l?l.short:T>=R.dur?'Not needed, all checks passed':n.job;
    const round=done.length+(cur?1:0);b.children[2].hidden=round<2;b.children[2].textContent='round '+round}
  for(const{e,p,c}of paths){const hop=e.at.find(t=>T>=t&&T<t+R.hop),used=e.at.some(t=>T>=t);
    p.classList.toggle('off',T<R.planned);p.classList.toggle('hot',hop!==undefined);p.classList.toggle('used',used);
    if(hop!==undefined&&p.getAttribute('d')){const L=p.getTotalLength(),q=p.getPointAtLength(L*Math.min(1,(T-hop)/R.hop));c.setAttribute('cx',q.x);c.setAttribute('cy',q.y);c.style.display=''}else c.style.display='none'}
  $('#clock').value=mmss(T);if(document.activeElement!==$('#scrub')||on)$('#scrub').value=T/R.dur*1000;
  pad('single');pad('graph');rules()}
const at=k=>R.pads[k].versions.filter(v=>v.t<=T).at(-1);
function pad(k){const v=at(k),key=v?v.src:'',P=$('#p-'+k),fin=T>=R.pads[k].end,m=P.querySelector('.meta');
  if(m.dataset.k!==key+fin){m.dataset.k=key+fin;m.textContent='';if(v){const s=document.createElement('strong'),q=R.pads[k];s.textContent=`${v.ok.filter(Boolean).length} of ${v.ok.length} rules hold`;m.append(s,fin?`, ${q.agents} agent${q.agents>1?'s':''}, ${mmss(q.end)}, $${q.cost.toFixed(2)}`:', still checking')}}
  if(shown[k]===key)return;shown[k]=key;const f=P.querySelector('.frame');f.innerHTML='';say(k,'');
  if(v){const i=document.createElement('iframe');i.src=v.src;i.title=(k==='graph'?'Graph':'One prompt')+': order pad';f.append(i)}else{const p=document.createElement('p');p.textContent='No page yet';f.append(p)}}
const list=CHECKS.map((c,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.innerHTML='<span></span><i class="m"></i><i class="m"></i>';b.children[0].textContent=c.n;b.setAttribute('aria-pressed','false');b.onclick=()=>playRule(i);li.append(b);$('#rules').append(li);return b});
function rules(){['single','graph'].forEach((k,j)=>{const v=at(k);list.forEach((b,i)=>{const m=b.children[j+1],s=v?(v.ok[i]?'y':'n'):'';if(m.dataset.v===s)return;m.dataset.v=s;m.className='m '+s;m.textContent=s==='y'?'✓':s==='n'?'×':'';m.setAttribute('aria-label',(j?'Graph: ':'One prompt: ')+(s==='y'?'holds':s==='n'?'broken':'no page yet'))})})}
function say(k,t,c=''){const s=$('#p-'+k+' .say');s.textContent=t;s.className='say '+c}
function playRule(i){if(T<R.dur){setOn(false);T=R.dur;draw()}list.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  if(innerWidth<=760)$('#p-single').scrollIntoView({behavior:'smooth'});
  for(const k of['single','graph']){say(k,CHECKS[i].n);const f=$('#p-'+k+' iframe');const go=()=>f.contentWindow.postMessage({play:CHECKS[i].s,i,pace:450},'*');f.dataset.ready?go():f.addEventListener('rdy',go,{once:true})}}
addEventListener('message',e=>{for(const k of['single','graph']){const f=$('#p-'+k+' iframe');if(!f||f.contentWindow!==e.source)continue;
  if(e.data.ready){f.dataset.ready=1;f.dispatchEvent(new Event('rdy'))}
  if('done'in e.data)say(k,e.data.bad?'Broken: '+e.data.bad:'Holds: '+CHECKS[e.data.done].n,e.data.bad?'n':'y')}});
function openNode(n){setOn(false);const D=$('#drawer'),t=D.querySelector('.tabs'),b=D.querySelector('.body');D.hidden=false;D.querySelector('h2').textContent=n.label;t.innerHTML='';
  const show=r=>{b.innerHTML='';for(const[h,x]of[[n.id==='plan'?'Given':'Instructions it was given',r.brief],['What it handed on',r.out]]){if(!x)continue;const a=document.createElement('h3'),p=document.createElement('pre');a.textContent=h;p.textContent=x;b.append(a,p)}};
  n.runs.forEach((r,i)=>{const x=document.createElement('button');x.textContent=(n.runs.length>1?`Round ${i+1}, `:'')+`${mmss(r.s)} to ${mmss(r.e)}`;x.onclick=()=>{[...t.children].forEach(y=>y.setAttribute('aria-pressed',String(x===y)));show(r)};t.append(x)});
  if(n.runs.length)t.lastChild.click();else b.textContent='Not needed in this run.';$('#close').focus()}
$('#close').onclick=()=>$('#drawer').hidden=true;addEventListener('keydown',e=>{if(e.key==='Escape')$('#drawer').hidden=true});
function setOn(v){on=v;$('#play').classList.toggle('playing',v);$('#play').setAttribute('aria-label',v?'Pause':'Play');if(v){if(T>=R.dur)T=0;last=performance.now();requestAnimationFrame(tick)}}
function tick(n){if(!on)return;T=Math.min(R.dur,T+(n-last)/1000*R.dur/PLAY);last=n;draw();T>=R.dur?setOn(false):requestAnimationFrame(tick)}
$('#play').onclick=()=>setOn(!on);$('#scrub').oninput=e=>{setOn(false);T=e.target.value/1000*R.dur;draw()};
addEventListener('resize',layout);document.fonts.ready.then(()=>{layout();setOn(true)});
