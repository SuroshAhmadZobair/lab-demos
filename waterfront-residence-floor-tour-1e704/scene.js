/* Monotone cubic timing from the Scrolltide AI Studio film pattern.

MIT License

Copyright (c) 2026 Scrolltide

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
function createRemap(beats) {
  const n = beats.length;
  const xs = beats.map((b) => b[0]);
  const ys = beats.map((b) => b[1]);
  const d = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  const m = new Array(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return (u) => {
    const x = Math.min(xs[n - 1], Math.max(xs[0], u));
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const fade = (v) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const $ = (selector) => document.querySelector(selector);
const sequence = $('#sequence');
const stage = $('.stage');
const canvas = $('canvas');
const ctx = canvas.getContext('2d');
const slider = $('#floor');
const marker = $('.floor-tag');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const chapters = [...document.querySelectorAll('.chapter-nav button')];
const pane = new URLSearchParams(location.search).has('pane');
if (pane) document.body.classList.add('pane');

const levels=$('#levels'),spots=$('#spots'),panel=$('.floor-panel'),copy=$('.room-copy')
const load=name=>{const img=new Image();img.onload=render;img.src='./media/'+name+'.webp';return img}
const tower=load('tower'),rooms=[0,1,2].map(i=>[0,1,2,3].map(j=>load(i+'-'+j)))
let selected=14, preview, room=1, move, frame
const type=n=>n<9?0:n<16?1:2
const layout=['One bedroom','Two bedrooms','Three bedrooms']
const aspect=['Quayside outlook','Island outlook','Bay panorama']
const names=['The residence','The bath','The bedroom','The kitchen']
const label=n=>String(n).padStart(2,'0')
// Balcony edges traced in the 900 x 600 exterior coordinate system.
const edges=[35,65,91,117,143,169,194,220,246,271,296,321,346,371,396,421,448]
const rise=i=>Math.max(0,1-i/16)
const edge=(i,x)=>edges[i]+rise(i)*(x<363?((363-x)/17)**2: .226*(x-363))
for(let i=0;i<16;i++){
 const path=document.createElementNS(levels.namespaceURI,'path')
 let points=[]
 for(let x=319;x<=491;x+=4)points.push([x,edge(i,x)])
 for(let x=491;x>=319;x-=4)points.push([x,edge(i+1,x)])
 path.setAttribute('d','M'+points.join('L')+'Z')
 const n=19-i
 path.dataset.level=n
 path.onpointerenter=e=>{if(e.pointerType==='mouse'){preview=n;render()}}
 path.onpointerleave=()=>{preview=null;render()}
 path.onclick=()=>{selected=n;preview=null;render()}
 levels.append(path)
}
const timing=createRemap([[0,0],[.025,0],[.43,1],[.57,1],[.95,2],[1,2]])
function rect(x,y,w,h,...colors){
 const g=ctx.createLinearGradient(0,y,0,y+h)
 colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
 ctx.fillStyle=g;ctx.fillRect(x,y,w,h)
}
function draw(img,x,y,w,h){if(img.naturalWidth)ctx.drawImage(img,x,y,w,h)}
function approach(w,h,n,u){
 const i=19-n, mobile=w<781, img=rooms[type(n)][0]
 const x=385,y=(edge(i,x)+edge(i+1,x))/2
 const start=Math.min(h*(mobile?.67:1.00)/600,w/(mobile?400:660))
 const end=Math.max(w/30,h/20)*1.12
 const s=start*(end/start)**u
 const center=mobile?Math.min(h*.34,(panel.offsetTop-448*start)/2+300*start):h*.51
 const dx=lerp(w*(mobile?.5:.414)-405*start+x*start,w/2,fade(u*2))-x*s
 const dy=lerp(center+(y-300)*start,h/2,fade(u*2))-y*s
 ctx.save();ctx.translate(dx,dy);ctx.scale(s,s)
 // Extend sky and water at wide aspect ratios.
 for(const a of [-900,900]){
 ctx.save();ctx.translate(a+900,0);ctx.scale(-1,1);draw(tower,0,0,900,600);ctx.restore()
 }
 draw(tower,0,0,900,600)
 levels.style.cssText='left:'+dx+'px;top:'+dy+'px;width:'+900*s+'px;height:'+600*s+'px;display:'+(u<.04?'block':'none')
 marker.hidden=u>.05
 marker.style.left=dx+489*s+'px';marker.style.top=dy+edge(i,489)*s+11*s+'px'
 if(u<.13){
 ctx.globalAlpha=1-fade(u/.13)
 ctx.fillStyle='#ffcc6670';ctx.strokeStyle='#ffe2a2';ctx.lineWidth=1/s
 const path=new Path2D(levels.children[i].getAttribute('d'));ctx.fill(path);ctx.stroke(path)
 }
 ctx.translate(x,y)
 ctx.transform(1,.21*rise(i)*(1-fade(u)),0,1,0,0)
 ctx.globalAlpha=fade((u-.17)/.26)
 // Glazing, recessed suite, balcony slab and foreground balustrade.
 for(let k=-2;k<=2;k++){
 ctx.save();ctx.translate(k*30,0)
 draw(k?rooms[type(n)][Math.abs(k)===2?1:k<0?2:3]:img,-15,-10,30,20)
 rect(-15,-10,30,20,'#16355c99','#82b8ef38','#ffd39626')
 rect(-15,-10,.6,20,'#453a31','#18191d')
 ctx.restore()
 }
 ctx.globalAlpha=fade((u-.17)/.26)
 draw(img,-15,-10,30,20)
 const gap=15*fade((u-.53)/.39)
 for(const dir of [-1,1]){
 ctx.save();ctx.scale(dir,1)
 rect(gap,-10,15,20,'#23406283','#a6c8ff38','#efba8322')
 rect(gap,-10,.34,20,'#5e5346','#211b1b','#473c32')
 rect(gap+.33,-10,.06,20,'#bba896','#eed8b9')
 ctx.restore()
 }
 rect(-75,-13,150,3,'#b6a592','#4e403a','#211915')
 rect(-75,-10,150,.13,'#ffe9b8','#d18b50')
 rect(-75,10,150,4,'#615349','#d3b797','#685342')
 ctx.scale(1+u*u,1+u*u)
 const rail=3+14*fade((u-.42)/.38)
 rect(-60,rail,120,8,'#92c4e943','#24355280')
 for(let j=-54;j<60;j+=12)rect(j,rail,.13,8,'#161b21','#897969')
 rect(-60,rail,120,.24,'#ede2ce','#262832')
 ctx.restore()
}
function render(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 const t=timing(scrollY/Math.max(1,sequence.offsetHeight-h))
 const n=t<.04&&preview||selected,b=type(n)
 const scene=t<.98?0:t<1.53?1:2
 stage.dataset.scene=scene
 panel.style.visibility=t>.14?'hidden':'visible'
 panel.style.opacity=1-fade(t/.14)
 slider.value=n; slider.style.setProperty('--fill',(n-4)/15*100+'%')
 $('#level').value=$('.floor-tag b').textContent=label(n)
 $('#layout').textContent=layout[b];$('#aspect').textContent=aspect[b]
 copy.hidden=!scene
 spots.hidden=scene!==1||t>1.12
 chapters.forEach((c,j)=>{if(scene===j&&(j!==2||room===1))c.setAttribute('aria-current','step');else c.removeAttribute('aria-current')})
 $('.scroll-hint span').textContent=scene===2?'Scroll to return':'Scroll to explore'
 const r=scene===2?room:0
 $('.room-eyebrow').textContent='Level '+label(n)+' / 0'+(scene+1)
 $('.room-copy h2').textContent=names[r]
 $('.room-copy p').textContent=layout[b]+' · '+aspect[b]
 const btn=$('.room-button')
 btn.dataset.go=r?1:0
 btn.textContent=r?'←  Back to residence':'←  Choose another floor'
 ctx.globalAlpha=1
 rect(0,0,w,h,'#325b9d','#101921','#111a20')
 stage.classList.toggle("moving",t>.14&&t<1)
 const u=reduce.matches?Number(scene>0):Math.min(1,t)
 if(u<1)approach(w,h,n,u)
 else{
 levels.style.display='none';marker.hidden=true
 const p=reduce.matches?Number(scene===2):fade(t-1)
 const [cx,cy]=[[.5,.5],[.79,.46],[.23,.41],[.52,.31]][room]
 function cover(index,z,px,py){
 const s=Math.max(w/30,h/20)*z
 draw(rooms[b][index],w/2-30*s*px,h/2-20*s*py,30*s,20*s)
 }
 if(p<1)cover(0,1.12+p*.95,.5+(cx-.5)*p*.67,.5+(cy-.5)*p*.67)
 ctx.globalAlpha=fade((p-.27)/.49)
 if(p)cover(room,1+.28*(1-p),w<h?[.5,.69,.53,.62][room]:.5,.5)
 ctx.globalAlpha=1
 }
}
function resize(){
 const d=Math.min(devicePixelRatio,1.35)
 canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d
 ctx.setTransform(d,0,0,d,0,0);render()
}
function go(s){
 cancelAnimationFrame(move)
 const start=scrollY,end=[0,.5,1][s]*(sequence.offsetHeight-canvas.clientHeight)
 const duration=reduce.matches?1:Math.min(start,end)<innerHeight*.65?2800:1200
 const then=performance.now()
 function tick(now){
 const p=clamp((now-then)/duration)
 scrollTo(0,lerp(start,end,fade(p)))
 if(p<1)move=requestAnimationFrame(tick)
 }
 move=requestAnimationFrame(tick)
}
slider.oninput=()=>{preview=null;selected=+slider.value;render()}
window.onscroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(render)}
for(const event of ['wheel','touchstart'])window.addEventListener(event,()=>cancelAnimationFrame(move),{passive:true})
document.onclick=e=>{
 const b=e.target.closest('[data-go],[data-room]')
 if(!b)return
 if(b.dataset.room){room=+b.dataset.room;go(2)}
 else{if(b.dataset.go==='2')room=1;go(+b.dataset.go);render()}
}
const dialog=$('dialog')
$('.enquire').onclick=()=>{
 $('#unit').textContent='Level '+label(selected)+' · '+layout[type(selected)]
 dialog.showModal()
}
$('#request').onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(e.target)
 location.href='mailto:residences@example.com?subject='+encodeURIComponent('Stillwater Point — '+$('#unit').textContent)+'&body='+encodeURIComponent(f.get('note')+'\n\n'+f.get('name')+'\n'+f.get('email'))
}
new ResizeObserver(resize).observe(canvas)
resize()
if(pane)window.addEventListener('message',e=>{
 if(e.source!==parent||e.data!=='play-residence-entry')return
 scrollTo(0,0);go(1)
})
