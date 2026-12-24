/* Nookline opener. Everything is a pure function of timeline time: no clock, no random. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const W=1920,H=1080,DURATION=21,TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
const css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const COBALT=hex('#2743D6'),CORAL=hex('#FF6A4D'),GREEN=hex('#1F8F68'),MUST=hex('#F0B23C');

/* ---------- text tools (from the starter) ---------- */
const defs=$('#filters defs');let fc=0;
function makeBlur(){const id='mb'+fc++,NS='http://www.w3.org/2000/svg',f=document.createElementNS(NS,'filter');f.id=id;
 for(const[k,v]of[['x','-70%'],['y','-70%'],['width','240%'],['height','240%']])f.setAttribute(k,v);
 const g=document.createElementNS(NS,'feGaussianBlur');g.setAttribute('stdDeviation','0 0');f.appendChild(g);defs.appendChild(f);return{url:`url(#${id})`,node:g};}
const tl=gsap.timeline({paused:true});
function blurTween(el,at,from,to,dur,{ease='power3.out',ax=1,ay=.08}={}){const b=makeBlur(),o={v:from};
 tl.set(el,{filter:b.url},at);
 tl.fromTo(o,{v:from},{v:to,duration:dur,ease,immediateRender:false,onUpdate(){b.node.setAttribute('stdDeviation',`${(o.v*ax).toFixed(2)} ${(o.v*ay).toFixed(2)}`)}},at);
 tl.set(el,{filter:'none'},at+dur);}
const VERT={ax:.1,ay:1};
function splitChars(el){const words=el.textContent.split(' ');el.textContent='';const out=[];
 words.forEach((w,i)=>{const wr=document.createElement('span');wr.className='wd';
  for(const c of w){const s=document.createElement('span');s.className='ch';s.textContent=c;wr.appendChild(s);out.push(s)}
  el.appendChild(wr);if(i<words.length-1)el.appendChild(document.createTextNode('\u00a0'));});return out;}
const FT=(ch,a,b,at)=>tl.fromTo(ch,a,{...b,immediateRender:false},at);
const inUp=(ch,el,at,{dur=.8,st=.024}={})=>{FT(ch,{opacity:0,yPercent:60,scaleY:1.45},{opacity:1,yPercent:0,scaleY:1,duration:dur,ease:'power4.out',stagger:st},at);blurTween(el,at,30,0,dur,VERT)};
const inLeft=(ch,el,at,{dur=.75,st=.03}={})=>{FT(ch,{opacity:0,xPercent:-45},{opacity:1,xPercent:0,duration:dur,ease:'power4.out',stagger:st},at);blurTween(el,at,40,0,dur,{ease:'power4.out'})};
const inWords=(el,at,{dur=.6,st=.14}={})=>{tl.set($$('.ch',el),{opacity:1},at);
 tl.set($$('.wd',el),{opacity:0},0);FT($$('.wd',el),{opacity:0,yPercent:40},{opacity:1,yPercent:0,duration:dur,ease:'back.out(1.6)',stagger:st},at)};
const inMask=(ch,el,at,{dur=1.1}={})=>{tl.set(ch,{opacity:1},at);FT(el,{clipPath:'inset(-10% 100% -20% 0%)'},{clipPath:'inset(-10% -5% -20% 0%)',duration:dur,ease:'power3.inOut'},at)};
const outUp=(ch,el,at,{dur=.4,st=.01}={})=>{tl.to(ch,{opacity:0,yPercent:-70,duration:dur,ease:'power2.in',stagger:st},at);blurTween(el,at,0,40,dur+.2,{ease:'power2.in',...VERT})};
const outLeft=(ch,el,at,{dur=.4,st=.01}={})=>{tl.to(ch,{opacity:0,xPercent:-60,duration:dur,ease:'power2.in',stagger:st},at);blurTween(el,at,0,45,dur+.2,{ease:'power2.in'})};

/* ---------- camera ---------- */
const cv=$('#gl'),g=cv.getContext('2d');
const CAM={follow:1,x:3.6,y:2.7,z:0,dist:26,el:90,az:90,ox:0,oy:0};
let C={};const F=1/Math.tan(11*Math.PI/180)*H/2;
function setCam(tx,ty,tz,dist,el,az,ox,oy){el*=Math.PI/180;az*=Math.PI/180;const ce=Math.cos(el),se=Math.sin(el),ca=Math.cos(az),sa=Math.sin(az);
 const f=[-ce*ca,-ce*sa,-se],r=[-sa,ca,0],u=[r[1]*f[2],-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];
 C={p:[tx-f[0]*dist,ty-f[1]*dist,tz-f[2]*dist],f,r,u,cx:W/2+ox,cy:H/2+oy,ppm:F/dist};}
function P(x,y,z=0){const a=x-C.p[0],b=y-C.p[1],c=z-C.p[2],d=Math.max(.5,a*C.f[0]+b*C.f[1]+c*C.f[2]),k=F/d;
 return[C.cx+(a*C.r[0]+b*C.r[1])*k,C.cy-(a*C.u[0]+b*C.u[1]+c*C.u[2])*k,k];}
function path(pts,close=true){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(close)g.closePath();}
const poly3=(pts,z=0)=>pts.map(p=>P(p[0],p[1],p[2]??z));
const ringPts=(cx,cy,rx,ry=rx,n=40)=>Array.from({length:n},(_,i)=>[cx+Math.cos(i/n*TAU)*rx,cy+Math.sin(i/n*TAU)*ry]);
function rr(x0,y0,x1,y1,r=.08,n=3){r=Math.min(r,(x1-x0)/2,(y1-y0)/2);const o=[];
 [[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]].forEach(([cx,cy,q])=>{for(let i=0;i<=n;i++){const a=(q+i/n)*Math.PI/2;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}});return o;}

/* ---------- the room ---------- */
const ROOM=[[8,0],[0,0],[0,5.4],[5,5.4],[5,3.4],[8,3.4]];         // pen order
const SEG=ROOM.map((a,i)=>{const b=ROOM[(i+1)%6];return{a,b,l:Math.hypot(b[0]-a[0],b[1]-a[1])}});
const PERIM=SEG.reduce((s,e)=>s+e.l,0);
function along(d){for(const s of SEG){if(d<=s.l)return[mix(s.a[0],s.b[0],d/s.l),mix(s.a[1],s.b[1],d/s.l)];d-=s.l}return ROOM[0];}
const LAMP=[.62,1.45,1.62],PEND=[6.6,1.7,1.72];
const S={pen:0,erase:0,lw:.055,detail:0,rise:0,rise2:0,wave:0,wx:2.6,wy:2.7,sun:0,sunA:0,night:0,lamp:0,floor:0,green:0,chips:0,tap:0,
 dx:0,dy:0,dz:0,dFree:0,dChip:0,dS:1,dA:1,grid:1,ripple:0};
const mk=(poly,z0,z1,c,o={})=>{const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]);let cx=0,cy=0;poly.forEach(p=>{cx+=p[0]/poly.length;cy+=p[1]/poly.length});
 return{poly,z0,z1,c:typeof c==='string'?hex(c):c,cx,cy,t:o.t??1,b:o.b??1,glow:o.glow,sofa:o.sofa,bb:[Math.min(...xs),Math.min(...ys),z0,Math.max(...xs),Math.max(...ys),z1]}};
const box=(x0,y0,z0,x1,y1,z1,c,o={})=>mk(o.r===0?[[x1,y1],[x0,y1],[x0,y0],[x1,y0]]:rr(x0,y0,x1,y1,o.r??.05,o.n??3),z0,z1,c,o);
const cyl=(x,y,r,z0,z1,c,o={})=>mk(ringPts(x,y,r,r,o.n??20),z0,z1,c,o);
const OAK='#C98F5A',DARK='#5B3A2E',WHITE='#F7F3EC',SOFA='#FF6A4D';
const legs=(x0,y0,x1,y1,h,c=DARK,w=.05)=>[[x0,y0],[x1-w,y0],[x0,y1-w],[x1-w,y1-w]].map(([x,y])=>box(x,y,0,x+w,y+w,h,c,{r:0}));
const chair=(x,y,d)=>{const s=.42,b=d>0?[x,y,x+s,y+.07]:[x,y+s-.07,x+s,y+s];
 return[...legs(x,y,x+s,y+s,.42,OAK,.045),box(x,y,.42,x+s,y+s,.48,'#F0B23C'),box(b[0],b[1],.5,b[2],b[3],.88,'#F0B23C',{r:.03})]};
const FURN=[
 {n:'rug',flat:1},
 {n:'sofa',parts:[box(.28,2.1,.1,1.22,4.6,.36,SOFA,{sofa:1}),box(.28,2.1,.37,.55,4.6,.92,SOFA,{sofa:1,r:.1}),
   box(.57,2.1,.37,1.24,2.36,.66,SOFA,{sofa:1,r:.1}),box(.57,4.34,.37,1.24,4.6,.66,SOFA,{sofa:1,r:.1}),
   box(.57,2.38,.37,1.26,3.34,.54,SOFA,{sofa:1,r:.09}),box(.57,3.36,.37,1.26,4.32,.54,SOFA,{sofa:1,r:.09}),
   box(.58,2.44,.55,.76,2.94,.93,'#FFF1DC',{r:.08}),box(.58,3.86,.55,.76,4.28,.88,'#F0B23C',{r:.08})]},
 {n:'table',parts:[cyl(2.45,3.35,.1,0,.3,OAK,{n:12}),cyl(2.45,3.35,.56,.31,.39,OAK,{n:30}),box(2.2,3.05,.4,2.55,3.3,.45,'#2743D6',{r:.02}),box(2.23,3.08,.46,2.52,3.28,.5,'#F7F3EC',{r:.02}),cyl(2.65,3.58,.065,.4,.52,'#FF6A4D',{n:12})]},
 {n:'lamp',parts:[cyl(LAMP[0],LAMP[1],.19,0,.04,DARK,{n:18}),cyl(LAMP[0],LAMP[1],.022,.05,1.4,DARK,{n:6}),cyl(LAMP[0],LAMP[1],.3,1.41,1.83,'#FFE9C4',{n:22,t:.62,glow:1})]},
 {n:'arm',parts:[box(1.62,.34,.14,2.5,1.24,.36,'#2743D6'),box(1.62,.34,.37,2.5,.58,.86,'#2743D6',{r:.1}),box(1.62,.6,.37,1.8,1.24,.6,'#2743D6',{r:.08}),box(2.32,.6,.37,2.5,1.24,.6,'#2743D6',{r:.08}),box(1.82,.6,.37,2.3,1.26,.5,'#5A74F2',{r:.08})]},
 {n:'board',parts:[...legs(3.25,.14,4.85,.52,.16),box(3.25,.12,.17,4.85,.54,.74,OAK,{r:.03}),box(3.4,.22,.75,3.5,.46,1.1,'#FF6A4D',{r:.01}),box(3.52,.22,.75,3.6,.46,1.03,'#F7F3EC',{r:.01}),box(3.62,.22,.75,3.74,.46,1.13,'#1F8F68',{r:.01}),box(3.76,.22,.75,3.83,.46,1.06,'#F0B23C',{r:.01}),cyl(4.45,.33,.13,.75,1.04,'#F7F3EC',{n:16,t:.6})]},
 {n:'plant',leaf:[.62,5.0,.42],parts:[cyl(.62,5.0,.2,0,.42,'#F7F3EC',{n:18,t:1.2})]},
 {n:'dine',parts:[...legs(5.95,1.3,7.25,2.1,.7,OAK,.07),box(5.9,1.25,.71,7.3,2.15,.77,OAK,{r:.12}),cyl(6.6,1.7,.17,.78,.86,'#F7F3EC',{n:18,t:1.35})]},
 {n:'c1',parts:chair(6.05,.72,1)},{n:'c2',parts:chair(6.75,.72,1)},{n:'c3',parts:chair(6.05,2.3,-1)},{n:'c4',parts:chair(6.75,2.3,-1)},
 {n:'pend',parts:[cyl(PEND[0],PEND[1],.34,1.6,1.86,'#FF6A4D',{n:24,t:.35,glow:2})]},
 {n:'pouf',parts:[cyl(3.75,4.35,.34,.02,.38,'#F0B23C',{n:24})]},
];
const ITEM={};for(const f of FURN){f.a=0;f.o=0;ITEM[f.n]=f;if(f.parts){const b=f.bb=[9,9,9,-9,-9,-9];f.parts.forEach(p=>{for(let i=0;i<3;i++){b[i]=Math.min(b[i],p.bb[i]);b[i+3]=Math.max(b[i+3],p.bb[i+3])}})}}
ITEM.plant.bb=[.05,4.75,0,1.1,5.35,1.7];
/* back walls with window holes, front walls as low kerbs */
const T=.14,HB=2.55,HF=.3,WL='#DDE4FA',WM='#F8F4EC';
const WINX={y0:2.35,y1:4.35,z0:1.12,z1:2.2},WINY={x0:5.75,x1:7.45,z0:1.0,z1:2.2};
const wb=(x0,y0,z0,x1,y1,z1,c)=>({...box(x0,y0,z0,x1,y1,z1,c,{r:0}),wall:1});
const BACK=[wb(-T,-T,0,0,WINX.y0,HB,WL),wb(-T,WINX.y0,0,0,WINX.y1,WINX.z0,WL),wb(-T,WINX.y0,WINX.z1,0,WINX.y1,HB,WL),wb(-T,WINX.y1,0,0,5.4+T,HB,WL),
 wb(0,-T,0,WINY.x0,0,HB,WM),wb(WINY.x0,-T,0,WINY.x1,0,WINY.z0,WM),wb(WINY.x0,-T,WINY.z1,WINY.x1,0,HB,WM),wb(WINY.x1,-T,0,8+T,0,HB,WM)];
const FRONT=[wb(8,0,0,8+T,3.4+T,HF,WM),wb(5+T,3.4,0,8,3.4+T,HF,WM),wb(5,3.4,0,5+T,5.4+T,HF,WM),wb(0,5.4,0,2.1,5.4+T,HF,WM),wb(3.1,5.4,0,5,5.4+T,HF,WM)];

/* ---------- light ---------- */
const NT=[.40,.43,.74];
function shade(c,n,p,wall){const day=clamp(.76+.25*n[2]+.05*n[0]+.2*n[1],.5,1.04),N=S.night;
 let r=[c[0]*day,c[1]*day,c[2]*day];
 if(N>0){let q=[0,0,0];for(const[L,k,R]of[[LAMP,1.05,.42],[PEND,.8,.55]]){const d=[L[0]-p[0],L[1]-p[1],L[2]-p[2]],l=Math.hypot(...d)||1;
   const e=(wall?.0:1)*S.lamp*k*(.28+.72*Math.max(0,(d[0]*n[0]+d[1]*n[1]+d[2]*n[2])/l))/(1+l*l*R);q=[q[0]+e*1.0,q[1]+e*.74,q[2]+e*.44];}
  r=r.map((v,i)=>mix(v,c[i]*(day*NT[i]*.95+q[i]),N));const d=Math.sin(N*Math.PI)*.2;r=[r[0]*(1+d*.7),r[1]*(1+d*.1),r[2]*(1-d)];}
 return r.map(v=>Math.min(255,v));}
function fillPoly(q,c){path(q);g.fillStyle=g.strokeStyle=css(c);g.lineWidth=.9;g.fill();g.stroke();}
function prism(o,dz=0,hs=1){const z0=o.z0*hs+dz,z1=o.z1*hs+dz,n=o.poly.length;if(z1-z0<.002)return;
 let c=o.c;if(o.sofa)c=mixc(o.c,GREEN,ss(0,1,S.green*2.2-(o.cy-2.1)/2.5*1.2));
 const up=o.poly.map(p=>[o.cx+(p[0]-o.cx)*o.t,o.cy+(p[1]-o.cy)*o.t]),A=o.poly.map(p=>P(p[0],p[1],z0)),B=up.map(p=>P(p[0],p[1],z1)),glow=o.glow?S.lamp*(o.glow===1?1:.55):0;
 for(let i=0;i<n;i++){const j=(i+1)%n,a=o.poly[i],b=o.poly[j];let nx=b[1]-a[1],ny=a[0]-b[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
  const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if((C.p[0]-mx)*nx+(C.p[1]-my)*ny<=0&&o.t===1)continue;
  const area=(A[j][0]-A[i][0])*(B[j][1]-A[i][1])-(A[j][1]-A[i][1])*(B[j][0]-A[i][0]);if(area>=0&&o.t!==1)continue;
  let col=shade(c,[nx,ny,0],[mx,my,(z0+z1)/2],o.wall);if(glow)col=mixc(col,o.glow===1?[255,224,170]:[255,140,92],glow);
  fillPoly([A[i],A[j],B[j],B[i]],col);}
 if(C.p[2]>z1){let col=shade(c,[0,0,1],[o.cx,o.cy,z1],o.wall);if(o.wall)col=mixc(col,[255,255,255],.55*(1-S.night));if(glow)col=mixc(col,[255,240,200],glow);fillPoly(B,col);}}
function order(list){                                               // exact painter's order for separate boxes
 const n=list.length,out=[],used=new Uint8Array(n),beh=list.map(()=>[]);
 const inFront=(a,b)=>{for(let k=0;k<3;k++){if(a[k+3]<=b[k]+1e-6)return C.p[k]<=b[k]+(a[k+3]-b[k])/2?1:-1;if(b[k+3]<=a[k]+1e-6)return C.p[k]>=a[k]?1:-1}return 0};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const r=inFront(list[i].b,list[j].b);if(r>0)beh[i].push(j);else if(r<0)beh[j].push(i)}
 const visit=i=>{if(used[i])return;used[i]=1;beh[i].forEach(visit);out.push(list[i])};for(let i=0;i<n;i++)visit(i);return out;}

/* ---------- drawing ---------- */
const DAYC=hex('#CFE0F0');
function sheet(t){                                                   // cobalt drafting sheet, breathing grid
 const r=g.createRadialGradient(W*.5,H*.42,100,W*.5,H*.5,1250);r.addColorStop(0,'#3553EA');r.addColorStop(1,'#1E36B8');g.fillStyle=r;g.fillRect(0,0,W,H);
 if(C.ppm<16)return;const a=(.13+.04*Math.sin(t*1.1))*S.grid*ss(16,60,C.ppm);g.lineWidth=1.3;
 const R=Math.min(16,Math.ceil(1300/C.ppm)+1),cx=Math.round((C.f[2]<-.98?C.p[0]:4)),cy=Math.round((C.f[2]<-.98?C.p[1]:3));
 for(let k=0;k<2;k++){g.strokeStyle=`rgba(200,214,255,${k?a:a*.45})`;g.beginPath();const st=k?1:(C.ppm>150?.25:.5);if(!k&&C.ppm<70)continue;
  for(let i=-R;i<=R;i+=st){let p=P(cx+i,cy-R),q=P(cx+i,cy+R);g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);p=P(cx-R,cy+i);q=P(cx+R,cy+i);g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1])}g.stroke()}}
function daylight(t){                                                // the circle of day that spreads from the dot
 if(S.wave<.02)return;g.save();if(S.wave<17){path(poly3(ringPts(S.wx,S.wy,S.wave,S.wave,72)));g.clip()}
 const N=S.night,dusk=Math.sin(N*Math.PI),top=mixc(mixc(DAYC,hex('#121A4E'),N),hex('#7C6FC4'),dusk*.55),bot=mixc(mixc(hex('#EEF3F6'),hex('#2A2468'),N),hex('#FF9E6B'),dusk*.75),l=g.createLinearGradient(0,0,W*.5,H);
 l.addColorStop(0,css(top));l.addColorStop(1,css(bot));g.fillStyle=l;g.fillRect(0,0,W,H);
 for(let i=0;i<3;i++){const x=W*(.15+.38*i)+Math.sin(t*.35+i*2)*130,y=H*(.2+.3*((i*2)%3))+Math.cos(t*.3+i)*80,q=g.createRadialGradient(x,y,0,x,y,560);
  const c=mixc([255,255,255],i===1?[190,80,120]:[70,70,190],N);q.addColorStop(0,css(c,mix(.55,.22,N)));q.addColorStop(1,css(c,0));g.fillStyle=q;g.fillRect(0,0,W,H)}
 if(N>.02)for(let i=0;i<26;i++){const u=(i*.381966)%1,v=((i*.6180339+t*.022*(1+u))%1),x=u*W+Math.sin(t*.5+i)*24,y=H*(1.03-v*1.1);
  g.fillStyle=`rgba(255,214,150,${N*.5*Math.sin(v*Math.PI)*(.5+.5*Math.sin(t*1.3+i*2))})`;g.beginPath();g.arc(x,y,2.4+u*3,0,TAU);g.fill()}
 g.restore();}
function softShadow(poly,cx,cy,a,grow=.12){for(let i=3;i>=1;i--){const k=grow*i;path(poly3(poly.map(p=>{const dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1;return[p[0]+dx/l*k+.03*i,p[1]+dy/l*k+.03*i]})));g.fillStyle=`rgba(38,26,70,${a})`;g.fill()}}
const PLANKS=[];for(let r=0,y=0;y<5.4;r++,y+=.225){let x=-(r*.77%1.6);while(x<8){PLANKS.push([Math.max(0,x),y,Math.min(8,x+1.6),y+.225,((r*37+Math.round(x*10)*13)%9+9)%9/9]);x+=1.6}}
const hull=pts=>{pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const h=s=>{const o=[];for(const p of s){while(o.length>1&&(o.at(-1)[0]-o.at(-2)[0])*(p[1]-o.at(-2)[1])-(o.at(-1)[1]-o.at(-2)[1])*(p[0]-o.at(-2)[0])<=0)o.pop();o.push(p)}o.pop();return o};return[...h(pts),...h(pts.slice().reverse())]};
function floor(t){if(S.floor<.01)return;g.save();
 // slab shadow on the ground
 if(S.rise>.02&&S.wave>8){const k=S.rise,sh=[[8.2,-.1],[8.9,.5],[8.9,4.0],[5.8,4.2],[5.8,6.2],[.6,6.2],[-.1,5.5]];g.globalAlpha=.13*k;path(poly3(sh));g.fillStyle='#1a1f5a';g.fill();g.globalAlpha=1}
 path(poly3(ringPts(S.wx,S.wy,S.floor,S.floor,60)));g.clip();path(poly3(ROOM));g.clip();
 const base=hex('#E2BE93');fillPoly(poly3(ROOM),shade(base,[0,0,1],[9,9,0]));
 for(const p of PLANKS){path(poly3([[p[0],p[1]],[p[2],p[1]],[p[2],p[3]],[p[0],p[3]]]));const c=shade(mixc(base,hex('#C9976A'),p[4]*.55),[0,0,1],[(p[0]+p[2])/2,p[1],0]);g.fillStyle=css(c);g.fill();g.strokeStyle='rgba(110,64,40,.16)';g.lineWidth=1;g.stroke()}
 const rug=ITEM.rug;if(rug.o>0){const k=rug.a;g.globalAlpha=rug.o;const R=(e,c)=>{path(poly3(ringPts(2.35,3.35,1.62*k*e,1.75*k*e,48)));g.fillStyle=css(shade(hex(c),[0,0,1],[2.35,3.35,0]));g.fill()};R(1,'#F6EAD7');R(.86,'#8FA2F5');R(.8,'#F6EAD7');R(.42,'#FFC3AE');R(.36,'#F6EAD7');g.globalAlpha=1}
 for(const f of FURN)if(f.parts&&f.o>0&&f.n!=='pend'){const b=f.n==='plant'?[.4,4.78,0,.84,5.22]:f.bb,near=clamp(1-Math.abs(1-f.a)*1.3);softShadow(rr(b[0],b[1],b[3],b[4],.15),(b[0]+b[3])/2,(b[1]+b[4])/2,.075*near*(f.n[0]==='c'?.7:1),.07)}
 // window light: the windows projected along the sun, furniture cut out of it
 if(S.sunA>.01){const sx=mix(1.35,2.3,S.sun),sy=mix(.95,.2,S.sun),q=[];
  const wx=(y0,y1)=>[[WINX.z1,y0],[WINX.z1,y1],[WINX.z0,y1],[WINX.z0,y0]].map(([z,y])=>[z*sx,y+z*sy]),wy=(x0,x1)=>[[x0,WINY.z1],[x1,WINY.z1],[x1,WINY.z0],[x0,WINY.z0]].map(([x,z])=>[x+z*sx,z*sy]);
  q.push(wx(2.4,3.32),wx(3.38,4.3),wy(5.8,6.57),wy(6.63,7.4));g.beginPath();for(const s of q){poly3(s).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()}g.save();g.clip();
  g.globalCompositeOperation='soft-light';g.fillStyle=css(mixc([255,250,225],[255,150,70],S.sun),S.sunA);g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.fillStyle=css(mixc([255,246,214],[255,170,90],S.sun),S.sunA*.38);g.fillRect(0,0,W,H);
  g.fillStyle=css(shade(hex('#CFA274'),[0,0,1],[9,9,0]),.62*S.sunA);g.beginPath();
  for(const f of FURN)if(f.parts&&f.a>.6&&f.n!=='pend'&&f.n!=='lamp')for(const o of f.parts){const b=o.bb,p=[[b[0],b[1]],[b[3],b[1]],[b[3],b[4]],[b[0],b[4]]];poly3(hull([...p.map(v=>[v[0]+b[2]*sx,v[1]+b[2]*sy]),...p.map(v=>[v[0]+b[5]*sx,v[1]+b[5]*sy])])).forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()}g.fill();g.restore()}
 if(S.lamp>0){pool(LAMP[0]+.3,LAMP[1]+.3,4,.42);pool(PEND[0],PEND[1]+.2,2.3,.34)}
 g.restore();}
function pool(x,y,r,a){const p=P(x,y,0),R=r*p[2];g.save();g.globalCompositeOperation='lighter';g.translate(p[0],p[1]);g.scale(1,Math.max(.2,-C.f[2]));const q=g.createRadialGradient(0,0,0,0,0,R);q.addColorStop(0,`rgba(255,170,84,${a*S.lamp})`);q.addColorStop(.45,`rgba(255,130,64,${a*.38*S.lamp})`);q.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,R,0,TAU);g.fill();g.restore();}
function backWalls(){const h=S.rise;if(h<.004)return;
 for(const w of order(BACK.map(w=>({w,b:w.bb}))))prism(w.w,0,h);
 const N=S.night,sky=mixc(hex('#A9D2F4'),hex('#27307F'),N);
 const pane=(pts,col,a=1)=>{path(pts.map(p=>P(p[0],p[1],p[2]*h)));g.fillStyle=css(col,a);g.fill()};
 const fr=mixc([255,255,255],[120,116,168],N);
 { const w=WINX,m=(w.y0+w.y1)/2,X=-.07;pane([[X,w.y0,w.z0],[X,w.y1,w.z0],[X,w.y1,w.z1],[X,w.y0,w.z1]],fr);for(const[a,b]of[[w.y0+.05,m-.025],[m+.025,w.y1-.05]]){pane([[X,a,w.z0+.05],[X,b,w.z0+.05],[X,b,w.z1-.05],[X,a,w.z1-.05]],sky);pane([[X,a+.15,w.z0+.05],[X,a+.4,w.z0+.05],[X,a+.75,w.z1-.05],[X,a+.5,w.z1-.05]],[255,255,255],mix(.35,.07,N))}}
 { const w=WINY,m=(w.x0+w.x1)/2,Y=-.07;pane([[w.x0,Y,w.z0],[w.x1,Y,w.z0],[w.x1,Y,w.z1],[w.x0,Y,w.z1]],fr);for(const[a,b]of[[w.x0+.05,m-.025],[m+.025,w.x1-.05]]){pane([[a,Y,w.z0+.05],[b,Y,w.z0+.05],[b,Y,w.z1-.05],[a,Y,w.z1-.05]],sky);pane([[a+.15,Y,w.z0+.05],[a+.35,Y,w.z0+.05],[a+.6,Y,w.z1-.05],[a+.4,Y,w.z1-.05]],[255,255,255],mix(.35,.07,N))}}
 const pic=ITEM.board.o*clamp(ITEM.board.a);if(pic>0){const y=.012,sq=(x0,z0,x1,z1,c)=>{const mx=(x0+x1)/2,mz=(z0+z1)/2,k=pic;path([[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(([x,z])=>P(mx+(x-mx)*k,y,mz+(z-mz)*k)));g.fillStyle=css(shade(hex(c),[0,1,0],[mx,0,mz]));g.fill()};
  sq(1.32,1.38,2.02,2.24,'#2743D6');sq(1.37,1.43,1.97,2.19,'#FFF1DC');const c=(x,z,r,co)=>{path(ringPts(x,z,r*pic,r*pic,26).map(p=>P(p[0],y,p[1])));g.fillStyle=css(shade(hex(co),[0,1,0],[x,0,z]));g.fill()};c(1.62,1.9,.16,'#FF6A4D');c(1.74,1.68,.15,'#1F8F68');
  sq(2.18,1.56,2.64,2.1,'#F0B23C');c(2.41,1.83,.13,'#14205C')}
 if(S.lamp>0){g.save();g.beginPath();for(const f of[[[0,0,0],[0,5.4,0],[0,5.4,HB],[0,0,HB]],[[0,0,0],[8,0,0],[8,0,HB],[0,0,HB]]]){f.forEach((p,i)=>{const q=P(p[0],p[1],p[2]*h);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath()}g.clip('nonzero');
  g.globalCompositeOperation='lighter';for(const[x,y,z,r,a]of[[0,LAMP[1],1.65,3.9,.4],[LAMP[0],0,1.65,3.0,.16],[PEND[0],0,1.4,2.2,.24]]){const p=P(x,y,z),R=r*p[2],q=g.createRadialGradient(p[0],p[1],0,p[0],p[1],R);q.addColorStop(0,`rgba(255,180,96,${a*S.lamp})`);q.addColorStop(.5,`rgba(255,130,70,${a*.36*S.lamp})`);q.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=q;g.fillRect(p[0]-R,p[1]-R,2*R,2*R)}g.restore()}}
function leaves(dz,t){const[x,y,z]=ITEM.plant.leaf,L=[];for(let i=0;i<15;i++){const a=i*2.39996,e=.35+.65*((i*7)%15)/15,l=.62+.3*((i*4)%7)/7;L.push([a,e,l,i])}
 const d=a=>Math.cos(a[0])*C.p[0]+Math.sin(a[0])*C.p[1];L.sort((a,b)=>d(a)-d(b));
 for(const[a,e,l,i]of L){const sw=Math.sin(t*1.1+i)*.025,r=l*(1-e*.72),hh=l*e*1.25+.15,bx=x,by=y,tx=clamp(x+Math.cos(a+sw)*r,.06,9),ty=Math.min(5.36,y+Math.sin(a+sw)*r),A=P(bx,by,z+dz),B=P(tx,ty,z+hh+dz),M=P(mix(bx,tx,.45),mix(by,ty,.45),z+hh*.78+dz);
  const nx=B[1]-A[1],ny=A[0]-B[0],q=Math.hypot(nx,ny)||1,w=.17*A[2],ux=nx/q*w,uy=ny/q*w;g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo(M[0]+ux,M[1]+uy,B[0],B[1]);g.quadraticCurveTo(M[0]-ux,M[1]-uy,A[0],A[1]);
  g.fillStyle=css(shade(mixc(GREEN,hex('#57BE7E'),(i%5)/5),[.2,-.1,.7],[tx,ty,z+hh]));g.fill()}}
function objects(t){const l=[];if(S.rise2>.004)for(const w of FRONT)l.push({b:w.bb,w});
 for(const f of FURN)if(f.parts&&f.o>.01){const dz=(1-f.a)*(f.n==='pend'?1.4:1.9);l.push({b:[f.bb[0],f.bb[1],f.bb[2]+Math.max(0,dz),f.bb[3],f.bb[4],f.bb[5]+Math.max(0,dz)],f,dz})}
 for(const o of order(l)){if(o.w){prism(o.w,0,S.rise2);continue}
  g.globalAlpha=o.f.o;if(o.f.n==='pend'){const a=P(PEND[0],PEND[1],1.86+o.dz),b=P(PEND[0],PEND[1],2.7+o.dz*2);g.strokeStyle=css(mixc(hex(DARK),[200,170,170],S.night));g.lineWidth=2.4;path([a,b],false);g.stroke()}
  for(const p of order(o.f.parts.map(p=>({p,b:p.bb}))))prism(p.p,Math.max(-.02,o.dz));if(o.f.leaf)leaves(Math.max(0,o.dz),t);g.globalAlpha=1}
 if(S.lamp>0){g.globalCompositeOperation='lighter';for(const[L,r,a]of[[LAMP,.95,.3],[PEND,.8,.26]]){const p=P(...L),R=r*p[2],q=g.createRadialGradient(p[0],p[1],0,p[0],p[1],R);q.addColorStop(0,`rgba(255,196,120,${a*S.lamp})`);q.addColorStop(.3,`rgba(255,150,80,${a*.36*S.lamp})`);q.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=q;g.fillRect(p[0]-R,p[1]-R,2*R,2*R)}g.globalCompositeOperation='source-over'}}
function plan(){                                                     // the drawn line and the drafting details
 const fade=1-ss(.03,.25,S.rise);if(fade<=0)return;g.save();g.globalAlpha=fade;g.lineJoin='round';g.lineCap='round';g.strokeStyle='#fff';
 const a=S.erase*PERIM,b=S.pen*PERIM;if(b>a+.001){const pts=[along(a)];let d=0;for(const s of SEG){if(d>a&&d<b)pts.push(s.a);d+=s.l}pts.push(b>=PERIM-.001?ROOM[0]:along(b));const full=a<.001&&b>=PERIM-.001;path(poly3(pts),full);g.lineWidth=S.lw*C.ppm;g.stroke()}
 const D=S.detail;if(D>0){g.globalAlpha=fade*D;g.lineWidth=.02*C.ppm;
  path(poly3([[8+T,-T],[-T,-T],[-T,5.4+T],[5+T,5.4+T],[5+T,3.4+T],[8+T,3.4+T]]));g.stroke();
  g.lineWidth=.1*C.ppm;g.strokeStyle='#9FB2FF';for(const w of[[[-T/2,WINX.y0],[-T/2,WINX.y1]],[[WINY.x0,-T/2],[WINY.x1,-T/2]]]){const m=w.map((p,i)=>p.map((v,k)=>mix((w[0][k]+w[1][k])/2,v,D)));g.lineCap='butt';path(poly3(m),false);g.stroke()}
  g.strokeStyle='#fff';g.lineWidth=.02*C.ppm;const arc=[];for(let i=0;i<=16;i++){const q=i/16*D*Math.PI/2;arc.push([2.1+Math.cos(q),5.4-Math.sin(q)])}path(poly3([[2.1,5.4],...arc.reverse()],0),false);g.stroke();
  g.strokeStyle=css(COBALT);g.lineWidth=.09*C.ppm;path(poly3([[2.1,5.4],[3.1,5.4]]),false);g.stroke();
  g.fillStyle='#DCE4FF';dim([8,-.62],[0,-.62],D,'8.00 m');dim([-.62,0],[-.62,5.4],D,'5.40 m')}
 // running length beside the pen
 if(S.pen>0&&S.pen<1&&S.detail<.01){let d=b;for(const s of SEG){if(d<=s.l){const p=P(...along(b)),q=P(...s.a),k=ss(.25,.9,d)*(1-S.erase*20);if(k>0){g.globalAlpha=k*fade;const hor=Math.abs(p[1]-q[1])<Math.abs(p[0]-q[0]);g.font='600 40px Funnel';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(d.toFixed(2)+' m',hor?p[0]:p[0]+(p[0]>W*.62?-125:125),hor?p[1]-62:p[1])}break}d-=s.l}}
 g.restore();}
function dim(a,b,k,txt){const p=P(...a),q=P(...b),m=[(p[0]+q[0])/2,(p[1]+q[1])/2],A=[mix(m[0],p[0],k),mix(m[1],p[1],k)],B=[mix(m[0],q[0],k),mix(m[1],q[1],k)],an=Math.atan2(q[1]-p[1],q[0]-p[0]);
 g.save();g.strokeStyle='rgba(220,228,255,.75)';g.lineWidth=2;const w=78;for(const[s,e]of[[A,1],[B,-1]]){g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(m[0]-Math.cos(an)*w*e,m[1]-Math.sin(an)*w*e);g.moveTo(s[0]-Math.sin(an)*12,s[1]+Math.cos(an)*12);g.lineTo(s[0]+Math.sin(an)*12,s[1]-Math.cos(an)*12);g.stroke()}
 g.translate(...m);g.rotate(Math.abs(an)>1.6?an+Math.PI:an);g.font='600 34px Funnel';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,2);g.restore();}
const chipAt=i=>{const p=P(.75,3.35,1.62);return[p[0]+(i-1)*104,p[1]-40]};
function chips(){const k=S.chips;if(k<=0)return;const[cx,cy]=chipAt(1),e=clamp(k,0,1.1);g.save();g.translate(cx,cy);g.scale(e,e);g.globalAlpha=clamp(k*2);
 g.beginPath();g.roundRect(-172,-62,344,124,62);g.fillStyle='rgba(28,30,90,.16)';g.save();g.translate(0,14);g.fill();g.restore();g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(-18,60);g.lineTo(18,60);g.lineTo(0,84);g.fill();
 [CORAL,MUST,GREEN].forEach((c,i)=>{const on=i===0?1-S.tap:i===2?S.tap:0,x=(i-1)*104;g.beginPath();g.arc(x,0,33,0,TAU);g.fillStyle=css(c);g.fill();if(on>.01){g.beginPath();g.arc(x,0,43,0,TAU);g.lineWidth=5*on;g.strokeStyle=css(c,on);g.stroke()}});g.restore();}
function dot(){let p;const tip=along(S.pen*PERIM),q=P(S.dx,S.dy,S.dz),a=P(...tip);p=[mix(a[0],q[0],S.dFree),mix(a[1],q[1],S.dFree)];
 if(S.dChip>0){const c=chipAt(2);p=[mix(p[0],c[0]+8,S.dChip),mix(p[1],c[1]+10,S.dChip)-Math.sin(S.dChip*Math.PI)*70]}
 if(S.ripple>0&&S.ripple<1){g.beginPath();g.arc(p[0],p[1],30+S.ripple*120,0,TAU);g.lineWidth=8*(1-S.ripple);g.strokeStyle=css([255,255,255],1-S.ripple);g.stroke()}
 if(S.dA<=0)return;if(S.dz>.05&&S.dFree>.5&&S.dChip<.05){const s=P(S.dx,S.dy,0);g.beginPath();g.ellipse(s[0],s[1],20*S.dS,20*S.dS*-C.f[2],0,0,TAU);g.fillStyle='rgba(20,24,80,.2)';g.fill()}
 g.globalAlpha=S.dA;g.beginPath();g.arc(p[0],p[1],25*S.dS,0,TAU);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(p[0],p[1],19*S.dS,0,TAU);g.fillStyle=css(CORAL);g.fill();g.globalAlpha=1;}

/* ---------- timeline: the only place with times ---------- */
const to=(o,v,at,d,ease='power2.inOut')=>tl.to(o,{...v,duration:d,ease},at);
// 0-4: the dot draws a plan
{let at=.25,d=0;const D=[.95,.62,.55,.36,.42,.42];SEG.forEach((s,i)=>{d+=s.l;to(S,{pen:d/PERIM},at,D[i],i===0?'power2.inOut':'power1.inOut');at+=D[i]})}   // ends 3.57
to(CAM,{follow:0,dist:26,oy:-95},1.75,1.75);
to(S,{detail:1},3.5,.7,'power3.out');
// 4.3-7: the dot drops, day spreads, the plan tilts and the walls rise (the one special moment)
to(S,{dFree:1},3.65,.75);tl.set(S,{dx:2.6,dy:2.9,dz:2.4},0);to(S,{dz:0},4.4,.38,'power2.in');
to(CAM,{el:36,az:54,x:3.7,y:2.4,z:.7,ox:290,oy:0,dist:25.5},4.25,2.2,'power3.inOut');
to(S,{wave:17.5},4.76,1.3,'power1.in');to(S,{floor:9},4.76,1.5,'power2.inOut');
to(S,{rise:1},4.95,1.35,'back.out(1.25)');to(S,{rise2:1},5.2,1.1,'back.out(1.4)');to(S,{sunA:1},6.0,1);
to(S,{dA:0,dS:.3},4.95,.35);
// 6.8-8.6: furniture lands
[['rug',6.75],['sofa',6.9],['board',7.02],['arm',7.12],['table',7.26],['dine',7.3],['plant',7.42],['lamp',7.5],['c1',7.52],['c2',7.6],['pouf',7.66],['c3',7.7],['c4',7.78],['pend',7.9]].forEach(([n,a])=>{
 to(ITEM[n],{o:1},a,.16,'none');to(ITEM[n],{a:1},a,.62,n==='rug'?'back.out(1.3)':'bounce.out')});
// 8.3-11: closer, to the sofa
to(CAM,{x:1.35,y:3.15,z:.75,dist:12.6,az:47,el:29,ox:310,oy:80},8.15,1.35);to(CAM,{dist:12,az:44},9.5,1.7,'sine.inOut');
to(S,{chips:1},9.0,.55,'back.out(1.7)');
tl.set(S,{dx:3.6,dy:4.2,dz:.5},9.1);to(S,{dA:1,dS:1},9.15,.3);to(S,{dChip:1},9.35,.6);
to(S,{dS:.72},9.93,.1);to(S,{dS:1},10.03,.25,'back.out(3)');tl.fromTo(S,{ripple:0},{ripple:1,duration:.6,ease:'power2.out',immediateRender:false},10.0);to(S,{tap:1},10.0,.25);to(S,{green:1},10.03,.85,'power1.inOut');
to(S,{chips:0},11.0,.35,'back.in(1.6)');
// 11.2-15.6: the day turns, the dot becomes the lamp
to(CAM,{x:3.6,y:2.3,z:.9,dist:25,az:34,el:31,ox:320,oy:40},11.1,2.3);to(CAM,{az:26,dist:23.2},13.4,2.5,'sine.inOut');
to(S,{sun:1},10.9,2.1,'sine.inOut');to(S,{sunA:0},12.2,.9);to(S,{night:1},11.7,1.6,'sine.inOut');
tl.set(S,{dx:LAMP[0],dy:LAMP[1],dz:LAMP[2]},11.0);to(S,{dChip:0},11.25,1.75,'power2.inOut');to(S,{dS:.2,dA:0},12.95,.2);
tl.to(S,{lamp:.75,duration:.07},13.02).to(S,{lamp:.25,duration:.08},13.1).to(S,{lamp:1,duration:.5,ease:'power2.out'},13.2);
// 15.8-17.6: everything folds back into the sheet
tl.set(S,{dx:6.75,dy:4.8,dz:0},15.7);
FURN.slice().reverse().forEach((f,i)=>{to(f,{a:.0},15.75+i*.03,.42,'power2.in');to(f,{o:0},15.98+i*.03,.18,'none')});
to(S,{lamp:0},15.75,.4);to(CAM,{el:90,az:90,x:4,y:2.7,z:0,ox:0,oy:0,dist:27},15.85,1.65,'power3.inOut');
to(S,{rise:0,rise2:0},16.1,.85,'power2.in');
tl.set(S,{detail:0,floor:26,wave:22,wx:6.75,wy:4.8},16.05);to(S,{floor:0},16.25,1.05,'power2.inOut');to(S,{wave:0},16.35,1.1,'power2.inOut');to(S,{dA:1,dS:1},17.2,.3,'back.out(2)');
// 17.3-21: the plan is the logo; then back to one dot
to(CAM,{dist:88,ox:-470},17.3,1.15,'power3.inOut');to(S,{lw:.62,dS:1.05},17.35,1.05,'power3.inOut');
to(CAM,{dist:84},18.45,1.2,'sine.inOut');
to(S,{erase:1},19.75,.75,'power2.inOut');to(S,{dFree:0},19.8,.75,'power2.inOut');to(S,{lw:.055,dS:1},19.75,.8);
tl.set(S,{},21);to(CAM,{dist:10.5,x:8,y:0,ox:0},19.8,1.2,'power3.inOut');
tl.set(S,{pen:0,erase:0},20.98);
tl.fromTo(CAM,{dist:10.5},{dist:10.5,duration:.01},0);
// words
const L={};for(const i of[1,2,3,4,5]){const e=$('#l'+i);L[i]={e,ch:$$('.txt',e).flatMap(splitChars)};}
const show=(i,at,off)=>{tl.set(L[i].e,{visibility:'visible'},at);tl.set(L[i].e,{visibility:'hidden'},off)};
show(1,.8,4.4);inLeft(L[1].ch,L[1].e,.8);outLeft(L[1].ch,L[1].e,3.75);
show(2,5.8,8.5);inUp(L[2].ch,L[2].e,5.8,{dur:.9,st:.05});outUp(L[2].ch,L[2].e,7.75);
show(3,9.0,11.7);inWords(L[3].e,9.0);tl.fromTo('#green',{color:'#14205C'},{color:'#1F8F68',duration:.4,immediateRender:false},10.1);outLeft(L[3].ch,L[3].e,11.0);
show(4,13.25,16.3);inMask(L[4].ch,L[4].e,13.25);outUp(L[4].ch,L[4].e,15.5);
show(5,18.0,20.4);inLeft(L[5].ch,L[5].e,18.0,{st:.035});outLeft(L[5].ch,L[5].e,19.6,{st:.02});
tl.to({},{duration:.01},DURATION-.01);

/* ---------- glue ---------- */
let scale=1;
function render(t){const br=1+.008*Math.sin(t*.8);
 let tx=CAM.x,ty=CAM.y;if(CAM.follow>0){let ax=0,ay=0;const n=8,base=S.pen*PERIM;for(let i=0;i<n;i++){const p=along(Math.max(0,base-i*.16));ax+=p[0]/n;ay+=p[1]/n}
  tx=mix(tx,mix(ax,4,.22*ss(0,.15,S.pen)),CAM.follow);ty=mix(ty,mix(ay,2.7,.22*ss(0,.15,S.pen)),CAM.follow)}
 setCam(tx,ty,CAM.z,CAM.dist*br,CAM.el,CAM.az,CAM.ox,CAM.oy);
 const k=cv.width/W;g.setTransform(k,0,0,k,0,0);sheet(t);daylight(t);floor(t);plan();
 if(S.wave>0||S.rise>0){backWalls();objects(t)}chips();dot();}
let last=0;const seek=t=>{t=clamp(t,0,DURATION-.001);tl.time(t);if(gsap.ticker.tick)gsap.ticker.tick();render(t);last=t};
const fit=()=>{const a=innerWidth/W,b=innerHeight/H;scale=(Math.abs(a/b-1)<.03?Math.max(a,b)*1.004:Math.min(a,b))||.2;$('#stage').style.transform=`translate(${(innerWidth-W*scale)/2}px,${(innerHeight-H*scale)/2}px) scale(${scale})`;
 const w=Math.round(clamp(W*scale*Math.min(devicePixelRatio||1,2),320,1920));if(cv.width!==w){cv.width=w;cv.height=Math.round(w*9/16)}render(last)};
window.OPENER={W,H,tl,DURATION,seek,ready:false};
document.fonts.load('600 40px Funnel').then(()=>document.fonts.ready).then(()=>{seek(DURATION-.002);seek(0);addEventListener('resize',fit);fit();OPENER.ready=true;
 if(parent!==window)addEventListener('message',e=>{if(e.source===parent&&typeof e.data?.t==='number')seek(e.data.t)});
 else if(!/clean/.test(location.search)){let t0=null,hold=false;const loop=n=>{if(t0===null)t0=n-last*1000;if(!hold)seek(((n-t0)/1000)%DURATION);requestAnimationFrame(loop)};requestAnimationFrame(loop);
  addEventListener('keydown',e=>{if(e.code==='Space'){hold=!hold;t0=null}if(/^r$/i.test(e.key)){last=0;t0=null}})}});
