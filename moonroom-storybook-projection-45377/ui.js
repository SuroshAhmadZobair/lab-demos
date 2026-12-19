const $=id=>document.getElementById(id)
const master=document.createElement('canvas')
master.width=1040;master.height=780
const g=master.getContext('2d')
function warp(canvas,[[a,b],[c,d],[e,f],[h,i]],w,H){
 const x=c-e,y=d-f,u=h-e,v=i-f,m=a-c+e-h,n=b-d+f-i
 const k=(m*v-n*u)/(x*v-y*u),l=(x*n-y*m)/(x*v-y*u)
 canvas.style.transform='matrix3d('+[(c-a+k*c)/w,(d-b+k*d)/w,0,k/w,(h-a+l*h)/H,(i-b+l*i)/H,0,l/H,0,0,1,0,a,b,0,1]+')'
}
for(let [j,id] of ['raw','mapped'].entries()){
 let c=$(id);c.width=1040;c.height=780
 new ResizeObserver(()=>{let {clientWidth:w,clientHeight:h}=c;if(w)warp(c,fits[j].map(([x,y])=>[x*w/1040,y*h/780]),w,h)}).observe(c)
}
let t=14.5,playing=true,last=0,dirty=true,dual=false
function pause(p){playing=!p;$('play').firstChild.classList.toggle('stopped',p);$('play').ariaLabel=p?'Play':'Pause'}
$('play').onclick=()=>pause(playing)
$('restart').onclick=()=>{t=0;dirty=true;document.getElementById("seek").value=0;pause(false)}
$('seek').oninput=e=>{t=+e.target.value;dirty=true}
function mode(d){dual=d;document.body.classList.toggle('dual',d);$('show').ariaPressed=!d;$('compare').ariaPressed=d;dirty=true}
$('show').onclick=()=>mode(false)
$('compare').onclick=()=>mode(true)
// Each neighboring pair shares its boundary in the original artwork.
function strip(name,x,r,top,bottom){
 const at=(edge,u)=>edge[0]+(edge[1]-edge[0])*(u-150)/758
 const q=[[x,at(top,x)],[r,at(top,r)],[r,at(bottom,r)],[x,at(bottom,x)]]
 return {name,q}
}
const upper=[187,169],lower=[501,519],zero=[0,0],sky=[40,40],base=[641,641]
const zones=[
 strip('Center',327,701,upper,lower),
 strip('Left shelves',150,327,upper,lower),
 strip('Right shelves',701,908,upper,lower),
 strip('Crown',150,908,sky,upper),
 strip('Cabinets',150,908,lower,base),
 strip('Left wall',0,150,sky,base),
 strip('Right wall',908,1040,sky,base),
 strip('Ceiling',0,1040,zero,sky),
 strip('Floor',0,1040,base,[780,780])
]
const screenEl=$('screen'),panel=$('panel'),pins=$('pins')
let selected=0,project=false,running=false,drag
function defaults(i){
 return {q:zones[i].q.map(([a,b])=>[.02+.96*a/1040,.02+.96*b/780]),off:false}
}
let settings=zones.map((_,i)=>defaults(i))
try{settings=JSON.parse(localStorage.moonroom2)||settings}catch{}
const layers=zones.map(({name,q},i)=>{
 let w=q[1][0]-q[0][0],h=Math.round((q[3][1]+q[2][1]-q[1][1]-q[0][1])/2)
 $('part').add(new Option(name,i))
 let c=document.createElement('canvas');c.width=w;c.height=h;$('layers').append(c);return c
})
for(let i=0;i<4;i++){let p=document.createElement('div');p.className='handle';p.dataset.i=i;pins.append(p)}
function arrange(){
 const {q,off}=settings[selected]
 for(let [i,c] of layers.entries()){
 c.hidden=settings[i].off&&(running||selected!==i)
 c.style.opacity=running||selected===i?1:.45
 warp(c,settings[i].q.map(([a,b])=>[a*innerWidth,b*innerHeight]),c.width,c.height)
 }
 ;[...pins.children].forEach((p,i)=>{p.style.left=q[i][0]*100+'%';p.style.top=q[i][1]*100+'%'})
 panel.style.top=q.reduce((s,p)=>s+p[1],0)>2?'1%':'auto';panel.style.bottom=panel.style.top==='auto'?'1%':'auto'
 $('hide').textContent=off?'Enable':'Hide'
 try{localStorage.moonroom2=JSON.stringify(settings)}catch{}
 dirty=true
}
$('part').onchange=e=>{selected=+e.target.value;arrange()}
$('hide').onclick=()=>{settings[selected].off=!settings[selected].off;arrange()}
$('reset').onclick=()=>{settings[selected]=defaults(selected);arrange()}
pins.onpointerdown=e=>{pins.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.target.dataset.i,settings[selected].q]}
pins.onpointermove=e=>{
 if(!drag)return
 const [x,y,j,q]=drag
 const next=q.map(([a,b],i)=>j!=null&&i!=j?[a,b]:[Math.max(.005,Math.min(.995,a+(e.clientX-x)/innerWidth)),Math.max(.005,Math.min(.995,b+(e.clientY-y)/innerHeight))])
 if(next.every(([a,b],i)=>{let [c,d]=next[(i+1)%4],[h,k]=next[(i+2)%4];return (c-a)*(k-b)-(d-b)*(h-a)>.0002})){
 settings[selected].q=next;arrange()
 }
}
pins.onlostpointercapture=()=>drag=null
function setRun(r){running=r;screenEl.classList.toggle('running',r);arrange()}
$('grid').onclick=()=>{project=true;screenEl.hidden=false;setRun(false);screenEl.requestFullscreen?.().catch(()=>{})}
$('run').onclick=e=>{e.stopPropagation();t=0;pause(false);setRun(true)}
screenEl.onclick=()=>{if(running)setRun(false)}
function leave(){project=false;screenEl.hidden=true;dirty=true;if(document.fullscreenElement)document.exitFullscreen()}
$('exit').onclick=leave
document.onfullscreenchange=()=>{if(!document.fullscreenElement)leave()}
window.onresize=arrange
window.onkeydown=e=>{if(project&&e.key==='Escape')leave();if(project&&running&&e.code==='Space'){e.preventDefault();pause(playing)}}
function tick(now){
 requestAnimationFrame(tick)
 if(!dirty&&now-last<33)return
 let dt=Math.min(.25,(now-last)/1000);last=now
 let editing=project&&!running
 if(!dirty&&(editing||!playing))return
 dirty=false
 if(playing&&!editing)t=(t+dt)%22
 story(editing?17:t)
 if(project)layers.forEach((c,i)=>{
 const [[x,y],[r,v],[,b],[,d]]=zones[i].q,w=c.width,h=c.height,ctx=c.getContext('2d')
 ctx.clearRect(0,0,w,h);// Resample sloping trim along the source quad before corner pinning.
 const n=y===v&&d===b?1:Math.ceil(w/10)
 for(let m=0;m<n;m++){
 let l=Math.round(w*m/n),dx=Math.round(w*(m+1)/n)-l,u=(l+dx/2)/w
 let top=y+(v-y)*u
 ctx.drawImage(master,x+l,top,dx,d+(b-d)*u-top,l,0,dx,h)
 }
 if(editing){
 ctx.strokeStyle=i===selected?'cyan':'#fc7';ctx.lineWidth=4;ctx.strokeRect(2,2,w-4,h-4)
 ctx.lineWidth=1;for(let j=1;j<4;j++){ctx.strokeRect(0,0,w*j/4,h);ctx.strokeRect(0,0,w,h*j/4)}
 }
 })
 else{
 for(let id of dual?['raw','mapped']:['mapped']){let ctx=$(id).getContext('2d');ctx.clearRect(0,0,1040,780);ctx.drawImage(master,0,0)}
 $('seek').value=t;$('time').value='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:22'
 }
}
requestAnimationFrame(tick)
