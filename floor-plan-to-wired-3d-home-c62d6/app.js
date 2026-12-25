(()=>{var Pp=Object.defineProperty;var Lp=(i,t)=>{for(var e in t)Pp(i,e,{get:t[e],enumerable:!0})};var wn=i=>Math.round(i*100)/100;function Js(i){let t=i*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Xi={living:{n:"Living + Kitchen",c:"#e8a37c",f:"#2a1f22"},master:{n:"Main bedroom",c:"#93a4ff",f:"#1b2135"},bedroom:{n:"Bedroom",c:"#a99bff",f:"#201e38"},bathroom:{n:"Bathroom",c:"#7fe0d4",f:"#182c30"},wc:{n:"WC",c:"#7cc8ee",f:"#182836"},office:{n:"Home office",c:"#86e3b5",f:"#182c28"},hallway:{n:"Hallway",c:"#c3c7d6",f:"#1f2630"},entrance:{n:"Entrance",c:"#f0a0a0",f:"#2c1e26"},storage:{n:"Utility",c:"#c9ccd6",f:"#1d2329"}},Xu=()=>({o:[0,0,12.6,9],empty:!1,walls:[[0,3.8,12.6,3.8],[2.8,0,2.8,9],[5.1,0,5.1,3.8],[8.3,0,8.3,5.1],[2.8,5.1,8.3,5.1],[0,6.4,2.8,6.4],[1.45,6.4,1.45,9]],anchors:[{x:1.4,y:1.9,t:"office"},{x:3.9,y:1.9,t:"bathroom"},{x:6.7,y:1.9,t:"bedroom"},{x:10.4,y:1.9,t:"master"},{x:5.5,y:4.4,t:"hallway"},{x:1.4,y:5.1,t:"entrance"},{x:.7,y:7.7,t:"storage"},{x:2.1,y:7.7,t:"wc"},{x:7,y:7.2,t:"living"}]});function fn(i){let[t,e,n,s]=i.o,r=(o,a,l,c,h,u)=>({x1:Math.min(o,l),y1:Math.min(a,c),x2:Math.max(o,l),y2:Math.max(a,c),h:Math.abs(a-c)<1e-6,ext:h,t:h?.24:.12,i:u});return[r(t,e,n,e,1,-1),r(n,e,n,s,1,-2),r(t,s,n,s,1,-3),r(t,e,t,s,1,-4),...i.walls.map((o,a)=>r(...o,0,a))]}var Ms=i=>i.h?{x1:i.x1-i.t/2,x2:i.x2+i.t/2,y1:i.y1-i.t/2,y2:i.y1+i.t/2}:{x1:i.x1-i.t/2,x2:i.x1+i.t/2,y1:i.y1-i.t/2,y2:i.y2+i.t/2},Wu=i=>[...new Set(i.map(wn))].sort((t,e)=>t-e);function Gr(i){let t=fn(i),e=Wu(t.flatMap(u=>[u.x1,u.x2])),n=Wu(t.flatMap(u=>[u.y1,u.y2])),s=e.length-1,r=n.length-1,o=new Int16Array(s*r).fill(-1),a=(u,f,m,M)=>t.find(w=>!!w.h===u&&Math.abs((u?w.y1:w.x1)-f)<.011&&(u?w.x1:w.y1)<=m+.011&&(u?w.x2:w.y2)>=M-.011),l=(u,f,m)=>m===0?a(!1,e[u],n[f],n[f+1]):m===1?a(!1,e[u+1],n[f],n[f+1]):m===2?a(!0,n[f],e[u],e[u+1]):a(!0,n[f+1],e[u],e[u+1]),c=[[-1,0],[1,0],[0,-1],[0,1]],h=[];for(let u=0;u<r;u++)for(let f=0;f<s;f++){if(o[u*s+f]>=0)continue;let m={id:h.length,cells:[],edges:[],ij:[]},M=[[f,u]];for(o[u*s+f]=m.id;M.length;){let[w,g]=M.pop();m.ij.push([w,g]),m.cells.push({x1:e[w],y1:n[g],x2:e[w+1],y2:n[g+1]});for(let d=0;d<4;d++){let x=w+c[d][0],T=g+c[d][1];x<0||T<0||x>=s||T>=r||o[T*s+x]>=0||l(w,g,d)||(o[T*s+x]=m.id,M.push([x,T]))}}h.push(m)}for(let u of h){let f=[],m=0;for(let[T,b]of u.ij){let y=[e[T],n[b],e[T+1],n[b+1]];m+=(y[2]-y[0])*(y[3]-y[1]);for(let _=0;_<4;_++){let p=l(T,b,_);if(!p)continue;let v=T+c[_][0],S=b+c[_][1],A=v<0||S<0||v>=s||S>=r,E=_<2?y[3]-y[1]:y[2]-y[0];m-=E*p.t/2,f.push({h:_>1,c:_===0?y[0]:_===1?y[2]:_===2?y[1]:y[3],a:_<2?y[1]:y[0],b:_<2?y[3]:y[2],nx:-c[_][0],ny:-c[_][1],t:p.t,ext:!!A,other:A?-1:o[S*s+v]})}}let M=T=>{let b={};for(let _ of f)(b[T(_)]||=[]).push({..._});let y=[];for(let _ in b){b[_].sort((v,S)=>v.a-S.a);let p=null;for(let v of b[_])p&&Math.abs(p.b-v.a)<.011?p.b=v.b:y.push(p=v)}return y};u.edges=M(T=>[T.h,T.c,T.nx,T.ny].join()),u.links=M(T=>[T.h,T.c,T.nx,T.ny,T.other].join()),u.area=Math.max(0,m);let w=null,g=new Set(u.ij.map(T=>T.join())),d=[...new Set(u.ij.map(T=>T[0]))].sort((T,b)=>T-b),x=[...new Set(u.ij.map(T=>T[1]))].sort((T,b)=>T-b);for(let T of d)for(let b of d)if(b>=T){for(let y of x)for(let _ of x)if(_>=y){let p=(e[b+1]-e[T])*(n[_+1]-n[y]);if(w&&p<=w.A)continue;let v=!0;for(let S=T;S<=b&&v;S++)for(let A=y;A<=_&&v;A++)(!g.has(S+","+A)||S<b&&l(S,A,1)||A<_&&l(S,A,3))&&(v=!1);v&&(w={A:p,x1:e[T],y1:n[y],x2:e[b+1],y2:n[_+1]})}}u.main=w}return Dp(i,h),h}var uc=(i,t,e)=>i.cells.some(n=>t>=n.x1&&t<=n.x2&&e>=n.y1&&e<=n.y2),Tn=(i,t,e)=>i.find(n=>uc(n,t,e));function Dp(i,t){let e={};for(let o of i.anchors){let a=Tn(t,o.x,o.y);a&&!a.type&&(a.type=o.t,e[o.t]=1)}let n=t.filter(o=>!o.type).sort((o,a)=>a.area-o.area),s=(o,a)=>{if(e[o])return;let l=n.find(c=>!c.type&&a(c));l&&(l.type=o,e[o]=1)},r=o=>{let a=o.main,l=a.x2-a.x1,c=a.y2-a.y1;return Math.max(l,c)/Math.min(l,c)};s("living",()=>!0),s("hallway",o=>o.area<11&&r(o)>2.3&&t.length>3),s("entrance",o=>t.length>5&&o.area>3&&o.area<7.5&&o.edges.some(a=>a.ext)),s("bathroom",o=>o.area>3.2&&o.area<11),s("master",o=>o.area>9);for(let o of n)o.type||(o.type=o.area<3.2?e.wc?"storage":(e.wc=1,"wc"):o.area<8.6?"office":o.area<60?"bedroom":"living")}var Sn=(i,t,e=0)=>i.h?{x1:i.x-i.w/2-e,x2:i.x+i.w/2+e,y1:i.y-t,y2:i.y+t}:{x1:i.x-t,x2:i.x+t,y1:i.y-i.w/2-e,y2:i.y+i.w/2+e},Zs={hallway:1,entrance:1,living:1};function zr(i,t,e,n,s){return{h:i.h,x:i.h?t:i.c,y:i.h?i.c:t,w:e,kind:n,t:i.t,nx:i.nx,ny:i.ny,hinge:s}}function qu(i,t,e){let n=Js(e+11),s=[];if(!t.length)return s;let r=(u,f,m)=>{let M=u.type,w=f.type,g=Zs[M],d=Zs[w];if(g&&d)return 1;if(!g&&!d)return(M==="bathroom"||w==="bathroom")&&(M==="master"||w==="master")?7:12;let x=g?M:w,T=g?w:M;return(x==="hallway"?2:x==="entrance"?T==="wc"||T==="storage"?1.5:3:4)-Math.min(m,3)*.05},o=t.find(u=>u.type==="entrance"&&u.edges.some(f=>f.ext&&f.b-f.a>1.4))||t.find(u=>u.type==="hallway"&&u.edges.some(f=>f.ext&&f.b-f.a>1.4))||t.find(u=>u.type==="living")||t[0],a=(u,f,m,M=!0)=>{let w=u.a+f/2+.2,g=u.b-f/2-.2;if(g<w)return u.b-u.a>.85?(s.push(zr(u,(u.a+u.b)/2,Math.min(f,u.b-u.a-.22),m,1)),!0):!1;let d=M?[w,g]:[(w+g)/2,w+(g-w)*.3,w+(g-w)*.7];d.sort(()=>n()-.5);for(let x of[.8,.3])for(let T of[...d,(w+g)/2,w*.75+g*.25,w*.25+g*.75]){let b=zr(u,T,f,m,T<(u.a+u.b)/2?-1:1),y=Sn(b,x,.05);if(!s.some(_=>{let p=Sn(_,x,.05);return y.x1<p.x2&&y.x2>p.x1&&y.y1<p.y2&&y.y2>p.y1}))return s.push(b),!0}return!1},l=o.links.filter(u=>u.ext&&u.b-u.a>1.2).sort((u,f)=>u.h-f.h||f.b-f.a-(u.b-u.a))[0];l&&a(l,.95,"entry",!1);let c=(u,f)=>{let m=Zs[f.type]&&!Zs[u.type]?u:f,M=m.links.filter(w=>w.other===(m===u?f.id:u.id)).sort((w,g)=>g.b-g.a-(w.b-w.a));for(let w of M){let g=w.b-w.a,d=Zs[u.type]&&Zs[f.type];if(a(w,d?Math.min(1.1,g-.3):m.area<3.5?.72:.82,d?"open":"door",!d||g>3))return!0}return!1},h=new Set([o.id]);for(;h.size<t.length;){let u=null;for(let f of t)if(h.has(f.id)){for(let m of f.links)if(m.other>=0&&!h.has(m.other)&&m.b-m.a>.85){let M=r(f,t[m.other],m.b-m.a)+n()*.02;(!u||M<u.c)&&(u={c:M,a:f,b:t[m.other]})}}if(!u)break;h.add(u.b.id),c(u.a,u.b)}return s}var Np={living:[1.7,2.3,.35,2.3,3.1],master:[1.4,1.9,.75,2.3,3.4],bedroom:[1.2,1.6,.75,2.3,3.4],office:[1.1,1.5,.75,2.3,3],bathroom:[.6,.85,1.45,2.2,5],wc:[.45,.6,1.5,2.2,5],entrance:[.5,.7,1.1,2.2,5],hallway:[.8,1,.9,2.2,5]};function Yu(i,t,e,n){let s=Js(n+71),r=[];for(let o of t){let a=Np[o.type];if(!a)continue;o.links.filter(c=>c.ext&&c.b-c.a>a[0]+.5).sort((c,h)=>h.b-h.a-(c.b-c.a)).forEach((c,h)=>{if(h&&(o.type!=="living"?s()<.45:s()<.15))return;let u=c.b-c.a-.5,f=Math.max(1,Math.min(4,Math.round(u/a[4]+(s()-.5)*.7)));for(let m=0;m<f;m++){let M=wn(Math.min(a[0]+(a[1]-a[0])*s(),u/f-.3)),w=u/f,g=w-M-.2,d=c.a+.25+w*(m+.5)+(s()-.5)*Math.max(0,g)*.5,x=zr(c,d,M,"win",1);x.sill=a[2],x.head=a[3];let T=Sn(x,.5);e.some(b=>{let y=Sn(b,.4,.15);return T.x1<y.x2&&T.x2>y.x1&&T.y1<y.y2&&T.y2>y.y1})||r.push(x)}})}return r}var kn=(i,t,e=.005)=>i.x1<t.x2-e&&i.x2>t.x1+e&&i.y1<t.y2-e&&i.y2>t.y1+e,fc={rug:1,art:1,mirror:1};function dn(i){let t=Math.abs(Math.sin(i.rot))>.5,e=t?i.d:i.w,n=t?i.w:i.d;return{x1:i.x-e/2,x2:i.x+e/2,y1:i.y-n/2,y2:i.y+n/2}}var Zu=(i,t)=>{let e=0;for(let n of i.cells)e+=Math.max(0,Math.min(n.x2,t.x2)-Math.max(n.x1,t.x1))*Math.max(0,Math.min(n.y2,t.y2)-Math.max(n.y1,t.y1));return e>(t.x2-t.x1)*(t.y2-t.y1)-.001};function Ju(i,t,e,n,s){let r=fn(i).map(Ms),o=[],a=1;for(let c of t){let h=null,u=c.type==="living"?10:5;for(let f=0;f<u;f++){let m=l(c,f),M=m.length+(m.some(w=>w.type==="dining")?12:0)+(m.some(w=>w.type==="island")?4:0)+(m.some(w=>w.type==="bed"||w.type==="desk"||w.type==="shower")?3:0);(!h||M>h.score)&&(h={items:m,score:M})}o.push(...h.items)}return o.forEach((c,h)=>c.id=h+1),o;function l(c,h){let u=[],f=Js(s*31+c.id*7+5+h*1013),m=[],M=e.map(E=>Sn(E,E.kind==="open"?.75:.95,.04)),w=n.map(E=>({...Sn(E,.45),sill:E.sill})),g=(E,P,I,D,U,z,F,V={})=>{let G={id:a++,type:E,x:P,y:I,rot:D,w:U,d:z,h:F,room:c.id,...V};return u.push(G),fc[E]||m.push(dn(G)),G},d=(E,P=.5)=>Zu(c,E)&&!r.some(I=>kn(I,E))&&!m.some(I=>kn(I,E))&&!M.some(I=>kn(I,E))&&!(P>.95&&w.some(I=>kn(I,E)&&P>I.sill)),x=(E,P,I)=>({x:E.x+P*Math.cos(E.rot)+I*Math.sin(E.rot),y:E.y-P*Math.sin(E.rot)+I*Math.cos(E.rot)}),T=(E,P,I,{front:D=.55,score:U=()=>0,side:z=0}={})=>{let F=null;for(let V of c.edges){let G=V.t/2+.01,Y=Math.atan2(V.nx,V.ny),nt=V.a+E/2+.07,pt=V.b-E/2-.07;if(!(pt<nt-.001))for(let Lt=0;Lt<=16;Lt++){let J=Lt===0?nt:Lt===16?pt:nt+(pt-nt)*Lt/16;for(let ft of[0,.06,.12]){let yt=Math.min(pt,J+(Lt<8?ft:-ft)),wt={x:V.h?yt:V.c+V.nx*G,y:V.h?V.c+V.ny*G:yt,rot:Y,e:V,corner:Math.min(yt-V.a,V.b-yt)-E/2},ut=x(wt,0,P/2),Ft=dn({...ut,rot:Y,w:E+z*2,d:P});if(!d(Ft,I))continue;let Me=x(wt,0,P+D/2),Ct=dn({...Me,rot:Y,w:E*.8,d:D-.02});if(D&&(!Zu(c,Ct)||r.some(ce=>kn(ce,Ct))||m.some(ce=>kn(ce,Ct))))continue;let ie=U(wt)+f()*.8-(wt.corner<.2?0:.15);(!F||ie>F.s)&&(F={...wt,s:ie,fq:Ct})}}}return F},b=(E,P,I,D,U,z,F,V=0,G)=>{let Y=x(E,I,D);return g(P,Y.x,Y.y,E.rot+V,U,z,F,G)},y=(E,P,I,D,U={},z)=>{let F=T(P,I,D,U);return F?(U.front!==0&&M.push(F.fq),[b(F,E,0,I/2,P,I,D,0,z),F]):null},_=(E,P)=>Math.hypot(E.x-P.x,E.y-P.y),p={x:(c.main.x1+c.main.x2)/2,y:(c.main.y1+c.main.y2)/2},v=(E,P,I=1)=>{for(let D=0;D<I;D++){let U=m.splice(0);m.push(...u.filter(F=>F.room===c.id&&(F.h>1.15||F.type==="tvunit"||F.type==="art")).map(F=>dn({...F,d:Math.max(F.d,.3)})));let z=T(E,.04,1.9,{front:0,side:.1,score:F=>-Math.abs(F.corner-(F.e.b-F.e.a-E)/2)*.5});m.length=0,m.push(...U),z&&b(z,"art",0,.02,E,.04,P,0,{v:Math.floor(f()*6)})}},S=()=>y("plant",.42,.42,.9,{front:0,score:E=>E.corner<.25?1:0},{v:Math.floor(f()*3)}),A=E=>E.e.ny===-1?-1.6:0;if(c.type==="living"){let E=null;for(let D of[4.2,3.6,3,2.4]){let U=T(D,.64,2.1,{front:1,score:z=>A(z)*2+(z.corner<.15?.6:0)});if(U){E=U,U.L=D,b(U,"kitchen",0,.32,D,.64,2.1,0,{v:f()<.5?0:1});break}}if(E){let D=x(E,0,.32);for(let U of[2.2,1.8,1.5]){let z=x(E,(f()-.5)*.4,2.08),F=dn({...x(E,0,.64+1.02+.7),rot:E.rot,w:U,d:1.4});if(!d(F))continue;g("island",z.x,z.y,E.rot,U,.84,.92);let V=U>2?4:3,G={x:z.x,y:z.y,rot:E.rot};for(let Y=0;Y<V;Y++)b(G,"stool",(Y-(V-1)/2)*(U-.3)/V,.68,.38,.38,.68,Math.PI);break}M.push(dn({...x(E,0,1.1),rot:E.rot,w:E.L,d:.95})),E.c=D}let P=null;for(let[D,U,z]of[[3.7,3.45,1],[2.7,3.45,0],[2.4,3.15,0]]){let F=T(D,U,.5,{front:0,score:nt=>(E?_(x(nt,0,1.6),E.c)*.55:0)+A(nt)*.8+(w.some(pt=>kn(pt,dn({...x(nt,0,.2),rot:nt.rot,w:1.6,d:.4})))?-2:0)});if(!F)continue;P=F;let V=z?f()<.5?.45:-.45:0,G=D>2.5?2.3:2;b(F,"tvunit",V,.22,1.9,.42,1.2),b(F,"rug",V,U-1.35,2.5,1.9,.02,0,{v:0}),b(F,"coffee",V,U-1.6,1.1,.6,.4),b(F,"sofa",V,U-.47,G,.92,.8,Math.PI),z&&b(F,"armchair",-Math.sign(V)*1.32,U-1.65,.82,.82,.8,Math.sign(V)*Math.PI/2);let Y=b(F,"sidetable",V+(z?Math.sign(V):1)*(G/2+.22),U-.4,.38,.38,.5,Math.PI);break}P||y("sofa",2,.92,.8,{front:.9});let I=null;for(let[D,U,z]of[[2.2,.95,8],[1.8,.9,6],[1.3,.85,4]]){for(let F of[0,Math.PI/2])for(let V of c.cells)for(let G=V.x1+.5;G<V.x2;G+=.2)for(let Y=V.y1+.5;Y<V.y2;Y+=.2){let nt=z>6?1.25:.5,pt=dn({x:G,y:Y,rot:F,w:D+nt,d:U+1.35});if(!d(pt))continue;let Lt=-Math.abs(_({x:G,y:Y},E?E.c:p)-3)*.5-Math.abs(Y-p.y)*.5+(F?0:.3)+f()*.4;(!I||Lt>I.s)&&(I={s:Lt,x:G,y:Y,rot:F,w:D,d:U,n:z})}if(I)break}if(I){let D={x:I.x,y:I.y,rot:I.rot};g("dining",D.x,D.y,D.rot,I.w,I.d,.75);let U=I.n>6?3:I.n/2;for(let z=0;z<U;z++)for(let F of[-1,1])b(D,"chair",(z-(U-1)/2)*(I.w-.1)/U,F*(I.d/2+.2),.46,.5,.85,F>0?Math.PI:0,{v:z});if(I.n>6)for(let z of[-1,1])b(D,"chair",z*(I.w/2+.22),0,.46,.5,.85,z>0?-Math.PI/2:Math.PI/2,{v:1})}y("bookshelf",1.2,.32,2,{front:.5,score:D=>A(D)+(P?-_(D,x(P,0,1.7))*.15:0)}),y("floorlamp",.36,.36,1.6,{front:0,score:D=>P?-_(D,x(P,0,2.6))*.4:0}),S(),c.area>25&&(y("sideboard",1.4,.42,.78,{front:.5,score:A}),S()),v(.9,.65,2)}if(c.type==="master"||c.type==="bedroom"){let E=c.type==="master"&&c.area>11,P=0;for(let[I,D]of E?[[1.7,2],[1.5,2],[1.4,1]]:[[1.4,1],[1.2,1],[.95,1],[.95,0]]){let U=I+D*.52,z=T(U,2.1,1,{front:.45,score:V=>(V.e.ext&&w.some(G=>kn(G,dn({...x(V,0,.1),rot:V.rot,w:I,d:.3})))?-1:.4)+A(V)+(D===2?-Math.abs(V.corner-(V.e.b-V.e.a-U)/2)*.25:V.corner<.15?.5:0)});if(!z)continue;let F=D===1?f()<.5?.26:-.26:0;b(z,"rug",F,1.55,I+.9,1.5,.02,0,{v:1}),b(z,"bed",F,1.05,I,2.1,1),D===2&&(b(z,"nightstand",-I/2-.26,.22,.46,.4,.5),b(z,"nightstand",I/2+.26,.22,.46,.4,.5)),D===1&&b(z,"nightstand",F-Math.sign(F)*(I/2+.26),.22,.46,.4,.5),M.push(z.fq),P=1;break}for(let I of E?[2,1.6,1.2]:[1.5,1.2,.9])if(y("wardrobe",I,.6,2.15,{front:.6,score:A}))break;E?(y("dresser",1.2,.45,.8,{front:.6}),y("armchair",.8,.8,.8,{front:.3,score:I=>I.corner<.3?1:0})):(()=>{let I=y("desk",1.1,.55,.75,{front:.7,score:A});I&&b(I[1],"officechair",0,.78,.5,.5,.9,Math.PI)})(),S(),v(.7,.9,1)}if(c.type==="office"){let E=y("desk",1.5,.7,.75,{front:.85,score:P=>(P.e.ext?.5:0)+A(P)})||y("desk",1.1,.6,.75,{front:.7});E&&b(E[1],"officechair",0,E[0].d+.28,.56,.56,.95,Math.PI),y("bookshelf",1.2,.32,2,{front:.5})||y("bookshelf",.8,.32,2,{front:.4}),y("armchair",.8,.8,.8,{front:.3,score:P=>P.corner<.3?1:0}),y("dresser",1,.42,.75,{front:.4}),S(),v(.6,.8,1)}if(c.type==="bathroom"&&(y("bathtub",1.7,.78,.58,{front:.55,score:E=>(E.corner<.15?1:0)+(E.e.ext?.5:0)}),y("vanity",1.2,.5,.85,{front:.6,score:A})||y("vanity",.8,.48,.85,{front:.5}),y("toilet",.4,.66,.78,{front:.5,score:A}),y("shower",.9,.9,2.05,{front:.45,score:E=>E.corner<.15?1.5:-1}),y("rug",.9,.55,.02,{front:0,score:E=>0},{v:2}),y("dresser",.5,.35,1.1,{front:.3})),c.type==="wc"&&(y("toilet",.4,.66,.78,{front:.4,score:E=>(E.e.b-E.e.a<1.6?1:0)-Math.abs(E.corner-.4)*.3}),y("basin",.5,.36,.85,{front:.35}),v(.4,.5,1)),c.type==="storage"&&(y("washer",.6,.6,.86,{front:.4,score:E=>E.corner<.2?.7:0}),y("rack",1.1,.4,1.9,{front:.4})||y("rack",.7,.36,1.9,{front:.3}),y("rack",.7,.36,1.9,{front:.3})),c.type==="hallway"){let E=y("console",1.1,.32,.8,{front:.4,score:A}),P=c.main,I=P.x2-P.x1>P.y2-P.y1;g("rug",(P.x1+P.x2)/2,(P.y1+P.y2)/2,I?0:Math.PI/2,Math.max(1,(I?P.x2-P.x1:P.y2-P.y1)-2),.7,.02,{v:3}),v(.6,.8,2)}return c.type==="entrance"&&(y("coatbench",1.1,.4,1.8,{front:.5,score:A})||y("coatbench",.8,.36,1.8,{front:.4}),y("console",.9,.3,.8,{front:.3}),S(),v(.5,.7,1)),u}}function jo(i,t,e,n,s,r,o){let a=fn(i),l={x:r,y:o,rot:s.rot,ok:!0},c=t.find(f=>uc(f,r,o));if(!c)return{...l,ok:!1};if(!["dining","island","chair","stool","coffee","rug","officechair"].includes(s.type)){let f=null;for(let m of c.edges){let M=m.h?r:o,w=m.h?o:r;if(M<m.a-.2||M>m.b+.2)continue;let g=Math.abs(w-m.c)-m.t/2-s.d/2;g<.45&&(!f||g<f.gap)&&(f={gap:g,e:m})}if(f){let m=f.e,M=m.t/2+.01+s.d/2;l.rot=Math.atan2(m.nx,m.ny),m.h?l.y=m.c+m.ny*M:l.x=m.c+m.nx*M}}let h=dn({...s,...l});for(let f of a.map(Ms)){if(!kn(f,h))continue;let m=h.x2-f.x1,M=f.x2-h.x1,w=h.y2-f.y1,g=f.y2-h.y1,d=Math.min(m,M,w,g);d===m?l.x-=m:d===M?l.x+=M:d===w?l.y-=w:l.y+=g}let u=dn({...s,...l});return fc[s.type]||(l.ok=!n.some(f=>f!==s&&!fc[f.type]&&kn(dn(f),u,.02))&&!a.map(Ms).some(f=>kn(f,u,.02))&&!e.some(f=>kn(Sn(f,.5),u,.02))),l}var Fp={living:1.55,bathroom:1.25,office:1.3,hallway:1.5,entrance:1.4,wc:1.4,storage:1.4};function Ku(i,t){let e=[];for(let n of i){let s=n.main,r=Fp[n.type];(n.type==="master"||n.type==="bedroom")&&e.push({x:(s.x1+s.x2)/2,y:(s.y1+s.y2)/2,room:n.id,kind:"pendant",lm:n.type==="master"?2100:1500,h:1.95,w:0});for(let c of t)if(c.room===n.id){if(c.type==="dining")for(let h of c.w>1.5?[-.5,.5]:[0])e.push({x:c.x+h*Math.cos(c.rot)*c.w*.55,y:c.y-h*Math.sin(c.rot)*c.w*.55,room:n.id,kind:"pendant",lm:700,h:1.55,w:0});c.type==="nightstand"&&e.push({x:c.x,y:c.y,room:n.id,kind:"lamp",lm:260,h:.75,w:1}),c.type==="floorlamp"&&e.push({x:c.x,y:c.y,room:n.id,kind:"lamp",lm:600,h:1.5,w:1})}if(!r)continue;let o=t.filter(c=>c.room===n.id&&c.type==="dining"),a=[],l=[];for(let c of n.cells){let h=Math.max(1,Math.round((c.x2-c.x1)/r)),u=Math.max(1,Math.round((c.y2-c.y1)/r));for(let f=0;f<h;f++)for(let m=0;m<u;m++)a.push([c.x1+(c.x2-c.x1)*(f+.5)/h,c.y1+(c.y2-c.y1)*(m+.5)/u])}for(let[c,h]of a)o.some(u=>Math.hypot(u.x-c,u.y-h)<.9)||e.some(u=>u.room===n.id&&u.kind==="spot"&&Math.hypot(u.x-c,u.y-h)<.75)||e.push({x:c,y:h,room:n.id,kind:"spot",lm:n.type==="living"?420:n.type==="hallway"?260:460,h:2.55,w:n.type==="bathroom"||n.type==="office"?-1:0})}return e}function $u(i,t,e,n,s=26){let[r,o,a,l]=i.o,c=Math.ceil((a-r)*s),h=Math.ceil((l-o)*s),u=new Float32Array(c*h*3),f=t.map(()=>[0,0]),m=t.map(w=>n.has(w.id)?[]:e.filter(g=>g.room===w.id)),M={"-1":[1,.9,.78],0:[1,.74,.46],1:[1,.62,.32]};for(let w of t)for(let g of w.cells)for(let d=Math.floor((g.y1-o)*s);d<Math.min(h,(g.y2-o)*s);d++)for(let x=Math.floor((g.x1-r)*s);x<Math.min(c,(g.x2-r)*s);x++){let T=r+(x+.5)/s,b=o+(d+.5)/s,y=0,_=0,p=0,v=0;for(let A of m[w.id]){let E=(A.x-T)**2+(A.y-b)**2,P=E+A.h*A.h,I=A.h/Math.sqrt(P),D=A.kind==="spot"?6:1,U=A.lm*(D+1)/6.283*I**D*I/P+A.lm*.22/Math.max(3,w.area),z=M[A.w];y+=U,_+=U*z[0],v+=U*z[1],p+=U*z[2]}let S=(d*c+x)*3;u[S]=_,u[S+1]=v,u[S+2]=p,f[w.id][0]+=y,f[w.id][1]++}return{W:c,D:h,px:u,lux:f.map(w=>w[1]?Math.round(w[0]/w[1]):0)}}function ju(i,t,e,n,s){let r=[],o=(y,_,p,v,S,A,E)=>{let P={id:r.length,kind:y,x:wn(_),y:wn(p),z:v,room:S,use:A,nx:E?E[0]:0,ny:E?E[1]:0,wall:!!E};return r.push(P),P},a=(y,_,p=.1)=>e.some(v=>v.h===y.h&&Math.abs((v.h?v.y:v.x)-y.c)<.02&&Math.abs((v.h?v.x:v.y)-_)<v.w/2+p),l=(y,_,p,v,S,A)=>o(p,y.h?_:y.c+y.nx*y.t/2,y.h?y.c+y.ny*y.t/2:_,v,S.id,A,[y.nx,y.ny]),c=(y,_,p)=>{let v=null;for(let S of y.edges){let A=S.h?_:p,E=S.h?p:_,P=Math.min(S.b-.15,Math.max(S.a+.15,A)),I=Math.abs(E-S.c)+Math.abs(A-P);(!v||I<v.d)&&!a(S,P)&&(v={d:I,e:S,u:P})}return v},h=e.find(y=>y.kind==="entry"),u;if(h){let y=Tn(t,h.x+h.nx*.3,h.y+h.ny*.3),_=y.edges.find(S=>S.ext&&S.h===h.h&&Math.abs(S.c-(S.h?h.y:h.x))<.02),p=h.h?h.x:h.y,v=p+h.w/2+.35;(!_||v>_.b-.25)&&(v=p-h.w/2-.35),u=_?l(_,v,"board",1.6,y,"board"):null}if(!u){let y=t[0],_=y.edges[0];u=l(_,(_.a+_.b)/2,"board",1.6,y,"board")}for(let y of t){let _=s.filter(S=>S.room===y.id&&S.kind!=="lamp");_.forEach(S=>o("light",S.x,S.y,S.kind==="spot"?2.6-.02:2.6-.02,y.id,"light"));let p=e.filter(S=>y.edges.some(A=>A.h===S.h&&Math.abs(A.c-(A.h?S.y:S.x))<.02&&(S.h?S.x:S.y)>A.a&&(S.h?S.x:S.y)<A.b));if(_.length)for(let S of p.slice(0,3)){let A=y.edges.find(P=>P.h===S.h&&Math.abs(P.c-(P.h?S.y:S.x))<.02&&(S.h?S.x:S.y)>P.a&&(S.h?S.x:S.y)<P.b),E=S.h?S.x:S.y;for(let P of[-S.hinge,S.hinge]){let I=E+P*(S.w/2+.16);if(I>A.a+.1&&I<A.b-.1&&!a(A,I,.05)){l(A,I,"switch",1.05,y,"light");break}}}let v=(S,A,E,P,I)=>{let D=S.x+A*Math.cos(S.rot)-S.d/2*Math.sin(S.rot),U=S.y-A*Math.sin(S.rot)-S.d/2*Math.cos(S.rot),z=c(y,D,U);z&&z.d<.6&&l(z.e,z.u,E,P,y,I)};for(let S of n)if(S.room===y.id){if(S.type==="kitchen"){let A=S.w/2,E=S.v?-1:1;v(S,E*(-A+.3),"appliance",.6,"fridge"),v(S,E*(A-.9),"appliance",.5,"cooker"),v(S,E*.1,"appliance",.5,"dishwasher");for(let P=-A+.95;P<A-.2;P+=.9)v(S,E*P,"socket",1.12,"worktop")}S.type==="tvunit"&&[-.35,0,.35].forEach(A=>v(S,A,"socket",.35,"tv")),S.type==="nightstand"&&v(S,0,"socket",.6,"room"),S.type==="desk"&&[-.25,.25].forEach(A=>v(S,A,"socket",.85,"room")),S.type==="washer"&&v(S,0,"appliance",.6,"washer"),S.type==="vanity"&&v(S,.5,"socket",1.1,"bath"),S.type==="console"&&v(S,.3,"socket",.3,"room")}if(!(y.type==="bathroom"||y.type==="wc"))for(let S of y.edges){if(S.b-S.a<.7)continue;let A=()=>r.filter(E=>E.room===y.id&&E.kind==="socket"&&E.wall&&E.nx===S.nx&&E.ny===S.ny&&Math.abs((S.h?E.y:E.x)-S.c)<.2).map(E=>S.h?E.x:E.y);for(let E=S.a+.3;E<=S.b-.25;E+=.1){if(a(S,E)||A().some(D=>Math.abs(D-E)<=1.8))continue;let P=Math.min(S.b-.3,E+1.2),I=0;for(;a(S,P,.15)&&I++<12;)P-=.15;P>S.a+.1&&!a(S,P,.1)&&l(S,P,"socket",.3,y,"room")}}}let f=[],m=(y,_,p,v,S)=>{S.length&&f.push({name:y,A:_,mm:p,color:v,pts:S})},M=y=>({living:0,entrance:1,hallway:1,wc:1,storage:1,bathroom:2,office:2,master:3,bedroom:3})[t[y.room].type]??3,w=(y,_)=>{let p=Math.ceil(y.length/_),v=[];for(let S=0;S<p;S++)v.push(y.slice(Math.round(S*y.length/p),Math.round((S+1)*y.length/p)));return v},g=["#ffe14a","#ffc53d","#f5f07a","#ffb020","#e8ff6a"],d=["#5b8cff","#8f7bff","#4ab3ff","#b07bff","#6fd0ff","#7a9bff"],x=1,T=1;for(let y=0;y<4;y++)for(let _ of w(r.filter(p=>p.use==="light"&&M(p)===y).sort((p,v)=>p.x-v.x),14))m("Lighting "+x,10,1.5,g[(x++-1)%5],_);m("Kitchen worktop",20,2.5,"#35e07d",r.filter(y=>y.use==="worktop")),m("Cooker",32,6,"#ff5a5a",r.filter(y=>y.use==="cooker")),m("Fridge",16,2.5,"#ff8f4a",r.filter(y=>y.use==="fridge")),m("Dishwasher",16,2.5,"#ff6fae",r.filter(y=>y.use==="dishwasher")),m("Washing machine",20,2.5,"#f77bff",r.filter(y=>y.use==="washer")),m("Bathroom",20,2.5,"#35e6e0",r.filter(y=>y.use==="bath")),m("Media wall",16,2.5,"#9dff6a",r.filter(y=>y.use==="tv"));for(let y=0;y<4;y++)for(let _ of w(r.filter(p=>p.use==="room"&&M(p)===y).sort((p,v)=>p.x-v.x||p.y-v.y),8))m("Sockets "+T,16,2.5,d[(T++-1)%6],_);let b=Op(i);return f.forEach((y,_)=>{y.id="C"+(_+1),kp(y,u,b),y.pts.forEach(p=>p.c=_)}),{pts:r,circuits:f,board:u}}function Op(i){return fn(i)}function Bp(i,t,e){let n=T=>{let b=null;for(let y of i){let _=y.h?T.x:T.y,p=y.h?T.y:T.x,v=Math.max(y.h?y.x1:y.y1,Math.min(y.h?y.x2:y.y2,_)),S=Math.abs(p-(y.h?y.y1:y.x1))+Math.abs(_-v);(!b||S<b.d)&&(b={d:S,x:y.h?v:y.x1,y:y.h?y.y1:v})}return b},s=n(t),r=n(e),o=[...new Set([...i.flatMap(T=>[T.x1,T.x2]),s.x,r.x].map(wn))].sort((T,b)=>T-b),a=[...new Set([...i.flatMap(T=>[T.y1,T.y2]),s.y,r.y].map(wn))].sort((T,b)=>T-b),l=o.length,c=l*a.length,h=(T,b,y,_)=>i.some(p=>!!p.h===T&&Math.abs((T?p.y1:p.x1)-b)<.011&&(T?p.x1:p.y1)<=y+.011&&(T?p.x2:p.y2)>=_-.011),u=(T,b)=>a.indexOf(wn(b))*l+o.indexOf(wn(T)),f=u(s.x,s.y),m=u(r.x,r.y),M=new Float64Array(c).fill(1e9),w=new Int32Array(c).fill(-1),g=new Int8Array(c),d=new Uint8Array(c);for(M[f]=0;;){let T=-1;for(let _=0;_<c;_++)!d[_]&&M[_]<1e8&&(T<0||M[_]<M[T])&&(T=_);if(T<0||T===m)break;d[T]=1;let b=T%l,y=(T-b)/l;for(let[_,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let v=b+_,S=y+p;if(v<0||S<0||v>=l||S>=a.length||!(_?h(!0,a[y],Math.min(o[b],o[v]),Math.max(o[b],o[v])):h(!1,o[b],Math.min(a[y],a[S]),Math.max(a[y],a[S]))))continue;let A=S*l+v,E=_?1:2,P=M[T]+Math.abs(o[v]-o[b])+Math.abs(a[S]-a[y])+(g[T]&&g[T]!==E?.15:0);P<M[A]&&(M[A]=P,w[A]=T,g[A]=E)}}if(M[m]>1e8)return[[t.x,t.y],[e.x,t.y],[e.x,e.y]];let x=[];for(let T=m;T>=0;T=w[T])x.unshift([o[T%l],a[Math.floor(T/l)]]);return x}function kp(i,t,e){let n=[...i.pts],s=[],r=t,o=0;for(i.order=[];n.length;){n.sort((u,f)=>Math.abs(u.x-r.x)+Math.abs(u.y-r.y)-Math.abs(f.x-r.x)-Math.abs(f.y-r.y));let a=n.shift();i.order.push(a);let l=r.wall&&a.wall?Bp(e,r,a):r.wall?[[r.x,r.y],[a.x,r.y],[a.x,a.y]]:[[r.x,r.y],[r.x,a.y],[a.x,a.y]],c=r.wall&&a.wall?2.42:2.56,h=[];r.wall&&h.push([r.x,r.y,r.z],[r.x,r.y,c]);for(let[u,f]of l)h.push([u,f,c]);a.wall&&h.push([a.x,a.y,c],[a.x,a.y,a.z]),s.push({path:[[r.x,r.y],...l,[a.x,a.y]],p3:h});for(let u=1;u<h.length;u++)o+=Math.hypot(h[u][0]-h[u-1][0],h[u][1]-h[u-1][1],h[u][2]-h[u-1][2]);r=a}i.seg=s,i.len=o}var Ei=Math.PI*2,Gp="rgba(190,200,255,.62)";function dc(i,t,e,n,s,r){i.beginPath(),i.roundRect(t,e,n,s,Math.max(0,Math.min(r,n/2,s/2)))}function Vp(i,t,e){let{w:n,d:s,type:r}=t,o=(c,h,u,f,m=.04)=>{dc(i,c-u/2,h-f/2,u,f,m),i.fill(),i.stroke()},a=(c,h,u)=>{i.beginPath(),i.arc(c,h,u,0,Ei),i.fill(),i.stroke()},l=(...c)=>{i.beginPath(),i.moveTo(c[0],c[1]);for(let h=2;h<c.length;h+=2)i.lineTo(c[h],c[h+1]);i.stroke()};switch(r){case"rug":i.save(),i.globalAlpha*=.5,o(0,0,n,s,.03),o(0,0,n-.2,s-.2,.02),i.restore();break;case"sofa":o(0,0,n,s,.1);{let c=n>2.1?3:2,h=(n-.4)/c;for(let u=0;u<c;u++)o(-n/2+.2+h*(u+.5),.1,h-.03,s-.3,.07)}break;case"armchair":o(0,0,n,s,.12),o(0,.08,n-.28,s-.28,.07);break;case"bed":o(0,0,n,s,.05);for(let c of n>1.1?[-1,1]:[0])o(c*n*.24,-s/2+.34,n>1.1?n*.4:n*.6,.36,.08);l(-n/2,-s/2+.75,n/2,-s/2+.75),l(-n/2,-s/2+1.15,n/2,-s/2+.75);break;case"dining":o(0,0,n,s,.05),a(0,0,.07);break;case"chair":o(0,.02,n-.04,s-.1,.06),l(-n/2+.03,-s/2+.04,n/2-.03,-s/2+.04);break;case"stool":a(0,0,n/2-.02);break;case"plant":for(let c=0;c<6;c++)i.beginPath(),i.ellipse(Math.cos(c)*.1,Math.sin(c)*.1,.13,.05,c,0,Ei),i.stroke();a(0,0,.07);break;case"kitchen":{o(0,0,n,s,.02);let c=t.v?-1:1,h=n-.62,u=Math.round(h/.6),f=h/u,m=g=>c*(-n/2+.62+f*(g+.5));o(c*(-n/2+.3),0,.56,.58,.03),l(c*(-n/2+.3)-.28,-.29,c*(-n/2+.3)+.28,.29);let M=u-1-Math.floor(u/4),w=Math.max(0,Math.floor(u/3));o(m(w),0,.46,.36,.06),a(m(w),-.05,.03);for(let g of[-1,1])for(let d of[-1,1])a(m(M)+g*.13,d*.12,g*d>0?.09:.065);break}case"island":o(0,0,n,s,.03),a(-n*.25,0,.13);break;case"coffee":o(0,0,n,s,.04),o(-.25,.05,.24,.17,.01);break;case"tvunit":o(0,0,n,s,.02),o(0,-.05,1.45,.06,.01);break;case"bathtub":o(0,0,n,s,.06),o(0,0,n-.18,s-.16,.26),a(n/2-.25,0,.03);break;case"toilet":o(0,-s/2+.1,n*.95,.19,.03),i.beginPath(),i.ellipse(0,.09,.18,.24,0,0,Ei),i.fill(),i.stroke();break;case"vanity":o(0,0,n,s,.02);for(let c of n>1?[-n/4,n/4]:[0])a(c,.03,.17);break;case"basin":o(0,0,n,s,.08),a(0,.02,.12);break;case"shower":o(0,0,n,s,.02),l(-n/2,-s/2,n/2,s/2),l(n/2,-s/2,-n/2,s/2),a(0,0,.06);break;case"washer":o(0,0,n,s,.03),a(0,0,.2);break;case"desk":o(0,0,n,s,.02),o(-.08,-s/2+.17,.6,.05,.01),o(-.08,.06,.38,.12,.02);break;case"officechair":a(0,0,n/2-.04),o(0,-s/2+.06,n*.7,.07,.03);break;case"wardrobe":o(0,0,n,s,.02),l(-n/2+.05,0,n/2-.05,0);for(let c=-n/2+.12;c<n/2-.06;c+=.13)l(c,-.17,c+.02,.17);break;case"bookshelf":case"rack":o(0,0,n,s,.01);for(let c=-n/2+.1;c<n/2;c+=.12)l(c,-s/2+.05,c,s/2-.05);break;case"nightstand":o(0,0,n,s,.03),a(-.04,0,.1);break;case"sidetable":case"floorlamp":a(0,0,n/2),a(0,0,n/5);break;case"art":o(0,0,n,.05,0);break;default:o(0,0,n,s,.03),l(0,-s/2,0,s/2)}}function pc(i,t,e,n,s){let{s:r,ox:o,oy:a,W:l,H:c,dpr:h}=t,u=s.step,f=s.now,m=(_,p=1,v=420)=>Math.max(0,Math.min(1,(f-s.pop-_/Math.max(1,p)*v)/240)),M=_=>o+_*r,w=_=>a+_*r,g=1/r,d=f-s.pop<750;i.setTransform(h,0,0,h,0,0),i.fillStyle="#08090f",i.fillRect(0,0,l,c),i.lineWidth=1;for(let[_,p]of[[.5,"rgba(120,130,200,.05)"],[1,"rgba(120,130,200,.085)"]]){i.strokeStyle=p,i.beginPath();let v=_*r;if(!(v<7)){for(let S=o%v;S<l;S+=v)i.moveTo(Math.round(S)+.5,0),i.lineTo(Math.round(S)+.5,c);for(let S=a%v;S<c;S+=v)i.moveTo(0,Math.round(S)+.5),i.lineTo(l,Math.round(S)+.5);i.stroke()}}i.save(),i.translate(o,a),i.scale(r,r);let x=u===8,T=u===7;if(!e.empty){if(u>=2)for(let v of n.rooms){i.fillStyle=T?"#0c0c13":Xi[v.type].f,s.hover===v.id&&u===3&&(i.fillStyle="#3a2f6b");for(let S of v.cells)i.fillRect(S.x1-.005,S.y1-.005,S.x2-S.x1+.01,S.y2-S.y1+.01)}else i.fillStyle="#161a30",i.fillRect(e.o[0],e.o[1],e.o[2]-e.o[0],e.o[3]-e.o[1]);if(T&&n.glow&&(i.imageSmoothingEnabled=!0,i.globalAlpha=.25+.75*m(0),i.drawImage(n.glow,e.o[0],e.o[1],n.glow.width/26,n.glow.height/26),i.globalAlpha=1),u>=6){let v=n.items.length;[...n.items].sort((S,A)=>(A.type==="rug")-(S.type==="rug")).forEach((S,A)=>{let E=u===6?m(A,v):1;if(!E)return;i.save(),i.translate(S.x,S.y),i.rotate(-S.rot);let P=.7+.3*(1-(1-E)**3);i.scale(P,P),i.globalAlpha=E*(x?.3:T?.5:1),i.lineWidth=g*1.1;let I=s.sel===S.id;i.strokeStyle=I?s.bad?"#ff5d6c":"#b794ff":T?"rgba(255,225,190,.5)":Gp,i.fillStyle=I?"rgba(140,90,255,.28)":T?"rgba(0,0,0,.12)":"rgba(150,165,255,.07)",Vp(i,S),i.restore()})}let _=fn(e).filter(v=>v.ext||u>=2);i.fillStyle=x||T?"#c9cbd6":"#eceef6";for(let v of _){let S=Ms(v);i.fillRect(S.x1,S.y1,S.x2-S.x1,S.y2-S.y1)}if(u===2&&s.selWall!=null){let v=_.find(S=>S.i===s.selWall);if(v){let S=Ms(v);i.fillStyle="#9b6bff",i.shadowColor="#8b5cff",i.shadowBlur=16*h,i.fillRect(S.x1,S.y1,S.x2-S.x1,S.y2-S.y1),i.shadowBlur=0}}let p=(v,S)=>{i.save(),i.translate(v.x,v.y),v.h||i.rotate(Math.PI/2),S(v.h?v.ny:-v.nx),i.restore()};if(u>=4&&n.doors.forEach((v,S)=>{let A=u===4?m(S,n.doors.length):1;A&&(p(v,E=>{i.globalAlpha=A;let P=v.t+.02,I=v.w;if(i.fillStyle=T?"#17151c":"#171a26",i.fillRect(-I/2,-P/2,I,P),i.lineWidth=g*1.4,v.kind==="open"){i.setLineDash([g*4,g*4]),i.strokeStyle="rgba(200,205,235,.5)",i.strokeRect(-I/2,-P/2,I,P),i.setLineDash([]);return}let D=v.hinge<0?-I/2:I/2,U=v.hinge<0?1:-1;i.strokeStyle=u===4?"#b79bff":"rgba(225,228,245,.8)",i.lineWidth=g*2,i.beginPath(),i.moveTo(D,E*P/2),i.lineTo(D,E*(P/2+I*A)),i.stroke(),i.lineWidth=g,i.setLineDash([g*3,g*3]),i.beginPath();let z=U>0?0:Math.PI,F=E*Math.PI/2;i.arc(D,E*P/2,I,z,E>0?Math.PI/2:-Math.PI/2,U>0!=E>0),i.stroke(),i.setLineDash([])}),i.globalAlpha=1)}),u>=5&&n.windows.forEach((v,S)=>{let A=u===5?m(S,n.windows.length):1;A&&p(v,()=>{let E=v.w*(1-(1-A)**3),P=v.t;i.fillStyle="#0e1626",i.fillRect(-E/2,-P/2-.005,E,P+.01),i.strokeStyle=u===5?"#7fc0ff":"#5b8fd0",i.lineWidth=g*(u===5?2:1.4),i.strokeRect(-E/2,-P/2,E,P),i.beginPath(),i.moveTo(-E/2,0),i.lineTo(E/2,0),i.stroke()})}),T)for(let v of n.lights){let S=s.off.has(v.room);i.fillStyle=S?"rgba(255,255,255,.25)":"#fff3dc",i.shadowColor="#ffb765",i.shadowBlur=S?0:14*h,i.beginPath(),i.arc(v.x,v.y,v.kind==="pendant"?.1:.05,0,Ei),i.fill(),v.kind==="pendant"&&(i.shadowBlur=0,i.strokeStyle="rgba(255,230,190,.8)",i.lineWidth=g,i.beginPath(),i.arc(v.x,v.y,.17,0,Ei),i.stroke()),i.shadowBlur=0}if(x){let v=n.elec,S=s.focus,A=v.pts.length;if(S<0){i.lineWidth=g*1.1;for(let E of v.circuits){i.strokeStyle=E.color,i.globalAlpha=.2*m(1,1);for(let P of E.seg)i.beginPath(),P.path.forEach((I,D)=>D?i.lineTo(I[0],I[1]):i.moveTo(I[0],I[1])),i.stroke()}i.globalAlpha=1}if(v.pts.forEach((E,P)=>{let I=m(P,A,480);if(!I)return;let D=v.circuits[E.c],U=S>=0&&E.c!==S&&E.kind!=="board";i.globalAlpha=U?.16:I;let z=1+(1-I)*1.2,F=E.kind==="switch"?"#ff9d3c":D?.color||"#fff";if(i.save(),i.translate(E.x+E.nx*.02,E.y+E.ny*.02),i.scale(z,z),i.strokeStyle=i.fillStyle=F,i.lineWidth=g*1.5,E.kind==="light"){i.beginPath(),i.arc(0,0,.1,0,Ei);let G=.1*.7;i.moveTo(-G,-G),i.lineTo(G,G),i.moveTo(G,-G),i.lineTo(-G,G),i.stroke()}else i.rotate(Math.atan2(E.ny,E.nx)),E.kind==="switch"?(i.beginPath(),i.arc(.06,0,.05,0,Ei),i.moveTo(.1,-.03),i.lineTo(.24,-.14),i.stroke()):E.kind==="board"?(i.fillStyle="#fff",i.fillRect(0,-.2,.15,.4),i.fillStyle="#101018",i.beginPath(),i.moveTo(0,-.2),i.lineTo(.15,.2),i.lineTo(0,.2),i.fill()):(i.beginPath(),i.arc(.03,0,E.kind==="appliance"?.11:.085,-Math.PI/2,Math.PI/2),i.closePath(),i.fill());i.restore()}),i.globalAlpha=1,S>=0){let E=v.circuits[S],P=Math.min(1,(f-s.trace)/1500),I=[],D=0;P<1&&(d=!0);for(let F of E.seg)for(let V of F.path){let G=I.at(-1);G&&(D+=Math.hypot(V[0]-G[0],V[1]-G[1])),I.push([...V,D])}let U=D*P,z=()=>{i.beginPath(),i.moveTo(I[0][0],I[0][1]);for(let F=1;F<I.length;F++){let V=I[F-1],G=I[F];if(G[2]<=U)i.lineTo(G[0],G[1]);else{let Y=(U-V[2])/(G[2]-V[2]||1);i.lineTo(V[0]+(G[0]-V[0])*Y,V[1]+(G[1]-V[1])*Y);break}}i.stroke()};i.lineJoin=i.lineCap="round",i.strokeStyle=E.color,i.shadowColor=E.color,i.shadowBlur=18*h,i.globalAlpha=.5,i.lineWidth=.11,z(),i.globalAlpha=1,i.lineWidth=.05,z();for(let F of E.order){let V=I.find(G=>Math.hypot(G[0]-F.x,G[1]-F.y)<.02);V&&V[2]>U||(i.fillStyle="#fff",i.beginPath(),i.arc(F.x,F.y,.085,0,Ei),i.fill(),i.lineWidth=.04,i.stroke())}i.shadowBlur=0}}}if(s.draft){let _=s.draft;i.fillStyle="#9b6bff",i.shadowColor="#8b5cff",i.shadowBlur=18*h,_.rect?(i.globalAlpha=.18,i.fillRect(_.rect[0],_.rect[1],_.rect[2]-_.rect[0],_.rect[3]-_.rect[1]),i.globalAlpha=1,i.strokeStyle="#9b6bff",i.lineWidth=.24,i.strokeRect(_.rect[0],_.rect[1],_.rect[2]-_.rect[0],_.rect[3]-_.rect[1])):i.fillRect(Math.min(_.x1,_.x2)-.06,Math.min(_.y1,_.y2)-.06,Math.abs(_.x2-_.x1)+.12,Math.abs(_.y2-_.y1)+.12),i.shadowBlur=0}i.restore();let b=(_,p=600)=>i.font=`${p} ${_}px Inter, system-ui, sans-serif`;if(i.textAlign="center",i.textBaseline="middle",s.guides){i.strokeStyle="#9b7bff",i.setLineDash([5,5]),i.lineWidth=1;for(let _ of s.guides)i.beginPath(),_.x!=null?(i.moveTo(M(_.x),0),i.lineTo(M(_.x),c)):(i.moveTo(0,w(_.y)),i.lineTo(l,w(_.y))),i.stroke();i.setLineDash([])}let y=(_,p,v,S,A)=>{i.save(),i.translate(p,v),A&&i.rotate(-Math.PI/2),b(11);let E=i.measureText(_).width+12;i.fillStyle=S?"#7c5cff":"#08090f",dc(i,-E/2,-9,E,18,6),i.fill(),i.fillStyle=S?"#fff":"#8f94ad",i.fillText(_,0,.5),i.restore()};if(!e.empty){let[_,p,v,S]=e.o;i.strokeStyle="rgba(140,146,180,.45)",i.lineWidth=1;let A=w(p)-.12*r-15,E=M(_)-.12*r-15;i.beginPath(),i.moveTo(M(_),A),i.lineTo(M(v),A);for(let P of[_,v])i.moveTo(M(P),A-4),i.lineTo(M(P),A+4);i.moveTo(E,w(p)),i.lineTo(E,w(S));for(let P of[p,S])i.moveTo(E-4,w(P)),i.lineTo(E+4,w(P));if(i.stroke(),y((v-_).toFixed(2)+" m",M((_+v)/2),A,u===1),y((S-p).toFixed(2)+" m",E,w((p+S)/2),u===1,!0),u===1)for(let[P,I]of[[(_+v)/2,p],[(_+v)/2,S],[_,(p+S)/2],[v,(p+S)/2]])i.fillStyle="#7c5cff",i.strokeStyle="#fff",i.lineWidth=2,i.beginPath(),i.arc(M(P),w(I),8,0,Ei),i.fill(),i.stroke()}if(!e.empty&&u>=2)for(let _ of n.rooms){let p=Xi[_.type],v=_.main,S=(v.x2-v.x1)*r,A=Math.max(8,Math.min(12,S/7.6)),E=T?s.off.has(_.id)?"off":n.lm.lux[_.id]+" lx":_.area.toFixed(1)+" m\xB2";b(A);let P=Math.max(i.measureText(p.n).width,30)+A*1.3,I=M((v.x1+v.x2)/2),D=w((v.y1+v.y2)/2);u>=6&&(D=w(v.y1+(v.y2-v.y1)*(_.type==="living"?.5:.56))),i.globalAlpha=x&&s.focus>=0?.55:1,i.fillStyle="rgba(8,10,20,.8)",i.strokeStyle=s.hover===_.id&&u===3?"#b794ff":"rgba(150,160,210,.28)",i.lineWidth=1,dc(i,I-P/2,D-A*1.55,P,A*3.1,6),i.fill(),i.stroke(),i.fillStyle=p.c,i.fillText(p.n,I,D-A*.6),b(A*.86,500),i.fillStyle=T&&!s.off.has(_.id)?"#7dffa8":"#8f95b0",i.fillText(E,I,D+A*.75),i.globalAlpha=1}if(s.draft){let _=s.draft;if(_.rect){let p=_.rect;y((p[2]-p[0]).toFixed(2)+" m",M((p[0]+p[2])/2),w(p[1])-24,1),y((p[3]-p[1]).toFixed(2)+" m",M(p[0])-26,w((p[1]+p[3])/2),1,!0)}else y((Math.abs(_.x2-_.x1)+Math.abs(_.y2-_.y1)).toFixed(2)+" m",M((_.x1+_.x2)/2)+(_.x1===_.x2?34:0),w((_.y1+_.y2)/2)-(_.x1===_.x2?0:20),1)}return d}var Mu={};Lp(Mu,{build:()=>ic,floorPoint:()=>oc,frame:()=>sc,glb:()=>vu,init:()=>au,isDark:()=>av,lock:()=>ac,moveItem:()=>Xo,orbit:()=>lv,pbr:()=>Vs,pick:()=>xu,png:()=>yu,poke:()=>Nn,relight:()=>uu,resize:()=>hu,rise:()=>rc,screenOf:()=>uv,select:()=>wi,setFloor:()=>du,setItemMat:()=>fu,setNight:()=>mu,setX:()=>Nr,shadows:()=>ou,shift:()=>lu,showCables:()=>qo,stats:()=>fv,tick:()=>_u});var rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pf=0,qc=1,Lf=2;var Ds=1,Df=2,br=3,as=0,Ke=1,mn=2,Ns=0,Sr=1,Yc=2,Zc=3,Jc=4,Nf=5;var Us=100,Uf=101,Ff=102,Of=103,Bf=104,kf=200,zf=201,Gf=202,Vf=203,Kc=204,$c=205,Hf=206,Wf=207,Xf=208,qf=209,Yf=210,Zf=211,Jf=212,Kf=213,$f=214,Ea=0,Ra=1,Ca=2,ur=3,Ia=4,Pa=5,La=6,Da=7,ja=0,jf=1,Qf=2,xi=0,jc=1,Qc=2,th=3,bo=4,eh=5,nh=6,ih=7;var sh=300,Bi=301,ls=302,So=303,wo=304,Ki=1e3,Gn=1001,fr=1002,me=1003,wr=1004;var To=1005;var Ue=1006,Qa=1007;var ki=1008;var gn=1009,rh=1010,oh=1011,Tr=1012,tl=1013,si=1014,In=1015,Pn=1016,el=1017,nl=1018,Fs=1020,ah=35902,lh=35899,ch=1021,hh=1022,un=1023,di=1026,_i=1027,il=1028,sl=1029,cs=1030,rl=1031;var ol=1033,Ao=33776,Eo=33777,Ro=33778,Co=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,Io=37490,gl=37491,xl=37808,_l=37809,yl=37810,vl=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,Po=36285,Fl=36286;var Es=2300,dr=2301,Ta=2302,Oc=2303,Bc=2400,kc=2401,zc=2402;var td=3200;var Lo=0,ed=1,ri="",Xe="srgb",Kr="srgb-linear",$r="linear",ae="srgb";var Aa=7680;var nd=519,id=512,sd=513,rd=514,uh=515,od=516,ad=517,fh=518,dh=519,ld=35044;var ph="300 es",Vn=2e3,pr=2001;function Hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wp.Float16Array=Float16Array);function Xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=jr("canvas");return i.style.display="block",i}var Qu={},mr=null;function mh(...i){let t="THREE."+i.shift();mr?mr("log",t,...i):console.log(t,...i)}function hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=hd(i);let t="THREE."+i.shift();if(mr)mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=hd(i);let t="THREE."+i.shift();if(mr)mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in Qu||(Qu[t]=!0,Nt(...i))}function ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fd={[Ea]:Ea,[Ca]:La,[Ia]:Ia,[ur]:Pa,[Ra]:Ra,[La]:Ca,[Da]:Da,[Pa]:ur},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,Zr=Math.PI/180,gr=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function gh(i,t){return(i%t+t)%t}function qp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yp(i,t,e){return i!==t?(e-i)/(t-i):0}function Jr(i,t,e){return(1-e)*i+e*t}function Zp(i,t,e,n){return Jr(i,t,1-Math.exp(-e*n))}function Jp(i,t=1){return t-Math.abs(gh(i,t*2)-t)}function Kp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qp(i,t){return i+Math.random()*(t-i)}function tm(i){return i*(.5-Math.random())}function em(i){i!==void 0&&(tf=i);let t=tf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nm(i){return i*Zr}function im(i){return i*gr}function sm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Do(i){return Math.pow(2,Math.floor(Math.log2(i)))}function om(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),M=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*M,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*M,a*c);break;case"ZYZ":i.set(l*M,l*m,a*h,a*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xn={DEG2RAD:Zr,RAD2DEG:gr,generateUUID:Ar,clamp:qt,euclideanModulo:gh,mapLinear:qp,inverseLerp:Yp,lerp:Jr,damp:Zp,pingpong:Jp,smoothstep:Kp,smootherstep:$p,randInt:jp,randFloat:Qp,randFloatSpread:tm,seededRandom:em,degToRad:nm,radToDeg:im,isPowerOfTwo:sm,ceilPowerOfTwo:rm,floorPowerOfTwo:Do,setQuaternionFromProperEuler:om,normalize:pd,denormalize:dd},At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],m=r[o+1],M=r[o+2],w=r[o+3];if(u!==w||l!==f||c!==m||h!==M){let g=l*f+c*m+h*M+u*w;g<0&&(f=-f,m=-m,M=-M,w=-w,g=-g);let d=1-a;if(g<.9995){let x=Math.acos(g),T=Math.sin(x);d=Math.sin(d*x)/T,a=Math.sin(a*x)/T,l=l*d+f*a,c=c*d+m*a,h=h*d+M*a,u=u*d+w*a}else{l=l*d+f*a,c=c*d+m*a,h=h*d+M*a,u=u*d+w*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],M=r[o+3];return t[e]=a*M+h*u+l*m-c*f,t[e+1]=l*M+h*f+c*u-a*m,t[e+2]=c*M+h*m+a*f-l*u,t[e+3]=h*M-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),m=l(s/2),M=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*M,this._y=c*m*u-f*h*M,this._z=c*h*M+f*m*u,this._w=c*h*u-f*m*M;break;case"YXZ":this._x=f*h*u+c*m*M,this._y=c*m*u-f*h*M,this._z=c*h*M-f*m*u,this._w=c*h*u+f*m*M;break;case"ZXY":this._x=f*h*u-c*m*M,this._y=c*m*u+f*h*M,this._z=c*h*M+f*m*u,this._w=c*h*u-f*m*M;break;case"ZYX":this._x=f*h*u-c*m*M,this._y=c*m*u+f*h*M,this._z=c*h*M-f*m*u,this._w=c*h*u+f*m*M;break;case"YZX":this._x=f*h*u+c*m*M,this._y=c*m*u+f*h*M,this._z=c*h*M-f*m*u,this._w=c*h*u-f*m*M;break;case"XZY":this._x=f*h*u-c*m*M,this._y=c*m*u-f*h*M,this._z=c*h*M+f*m*u,this._w=c*h*u+f*m*M;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new B,ef=new qe,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],M=n[8],w=s[0],g=s[3],d=s[6],x=s[1],T=s[4],b=s[7],y=s[2],_=s[5],p=s[8];return r[0]=o*w+a*x+l*y,r[3]=o*g+a*T+l*_,r[6]=o*d+a*b+l*p,r[1]=c*w+h*x+u*y,r[4]=c*g+h*T+u*_,r[7]=c*d+h*b+u*p,r[2]=f*w+m*x+M*y,r[5]=f*g+m*T+M*_,r[8]=f*d+m*b+M*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,M=e*u+n*f+s*m;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=u*w,t[1]=(s*c-h*n)*w,t[2]=(a*n-s*o)*w,t[3]=f*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-a*e)*w,t[6]=m*w,t[7]=(n*l-c*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Gt,nf=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var Qt=am();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ks,xr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=jr("canvas")),Ks.width=t.width,Ks.height=t.height;let s=Ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,Ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var cm=0,_c=new B,Ye=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Ue,o=ki,a=un,l=gn,c=i.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ar(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=sh;Ye.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],M=l[9],w=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-w)<.01&&Math.abs(M-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+w)<.1&&Math.abs(M+g)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(m+1)/2,y=(d+1)/2,_=(h+f)/4,p=(u+w)/4,v=(M+g)/4;return T>b&&T>y?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=_/n,r=p/n):b>y?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=_/s,r=v/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=p/r,s=v/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-M)*(g-M)+(u-w)*(u-w)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-M)/x,this.y=(u-w)/x,this.z=(f-h)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ui(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,f,m,M,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,m,M,w,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,m,M,w,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=M,d[11]=w,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*u,M=a*h,w=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+M*c,e[5]=f-w*c,e[9]=-a*l,e[2]=w-f*c,e[6]=M+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*u,M=c*h,w=c*u;e[0]=f+w*a,e[4]=M*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-M,e[6]=w+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*u,M=c*h,w=c*u;e[0]=f-w*a,e[4]=-o*u,e[8]=M+m*a,e[1]=m+M*a,e[5]=o*h,e[9]=w-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*u,M=a*h,w=a*u;e[0]=l*h,e[4]=M*c-m,e[8]=f*c+w,e[1]=l*u,e[5]=w*c+f,e[9]=m*c-M,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,M=a*l,w=a*c;e[0]=l*h,e[4]=w-f*u,e[8]=M*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+M,e[10]=f-w*u}else if(t.order==="XZY"){let f=o*l,m=o*c,M=a*l,w=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+w,e[5]=o*h,e[9]=m*u-M,e[2]=M*u-m,e[6]=a*h,e[10]=w*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),qi.crossVectors(n,An),qi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),qi.crossVectors(n,An)),qi.normalize(),Qo.crossVectors(An,qi),s[0]=qi.x,s[4]=Qo.x,s[8]=An.x,s[1]=qi.y,s[5]=Qo.y,s[9]=An.y,s[2]=qi.z,s[6]=Qo.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],M=n[2],w=n[6],g=n[10],d=n[14],x=n[3],T=n[7],b=n[11],y=n[15],_=s[0],p=s[4],v=s[8],S=s[12],A=s[1],E=s[5],P=s[9],I=s[13],D=s[2],U=s[6],z=s[10],F=s[14],V=s[3],G=s[7],Y=s[11],nt=s[15];return r[0]=o*_+a*A+l*D+c*V,r[4]=o*p+a*E+l*U+c*G,r[8]=o*v+a*P+l*z+c*Y,r[12]=o*S+a*I+l*F+c*nt,r[1]=h*_+u*A+f*D+m*V,r[5]=h*p+u*E+f*U+m*G,r[9]=h*v+u*P+f*z+m*Y,r[13]=h*S+u*I+f*F+m*nt,r[2]=M*_+w*A+g*D+d*V,r[6]=M*p+w*E+g*U+d*G,r[10]=M*v+w*P+g*z+d*Y,r[14]=M*S+w*I+g*F+d*nt,r[3]=x*_+T*A+b*D+y*V,r[7]=x*p+T*E+b*U+y*G,r[11]=x*v+T*P+b*z+y*Y,r[15]=x*S+T*I+b*F+y*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],M=t[3],w=t[7],g=t[11],d=t[15],x=l*m-c*f,T=a*m-c*u,b=a*f-l*u,y=o*m-c*h,_=o*f-l*h,p=o*u-a*h;return e*(w*x-g*T+d*b)-n*(M*x-g*y+d*_)+s*(M*T-w*y+d*p)-r*(M*b-w*_+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],M=t[12],w=t[13],g=t[14],d=t[15],x=e*a-n*o,T=e*l-s*o,b=e*c-r*o,y=n*l-s*a,_=n*c-r*a,p=s*c-r*l,v=h*w-u*M,S=h*g-f*M,A=h*d-m*M,E=u*g-f*w,P=u*d-m*w,I=f*d-m*g,D=x*I-T*P+b*E+y*A-_*S+p*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(a*I-l*P+c*E)*U,t[1]=(s*P-n*I-r*E)*U,t[2]=(w*p-g*_+d*y)*U,t[3]=(f*_-u*p-m*y)*U,t[4]=(l*A-o*I-c*S)*U,t[5]=(e*I-s*A+r*S)*U,t[6]=(g*b-M*p-d*T)*U,t[7]=(h*p-f*b+m*T)*U,t[8]=(o*P-a*A+c*v)*U,t[9]=(n*A-e*P-r*v)*U,t[10]=(M*_-w*b+d*x)*U,t[11]=(u*b-h*_-m*x)*U,t[12]=(a*S-o*E-l*v)*U,t[13]=(e*E-n*S+s*v)*U,t[14]=(w*T-M*y-g*x)*U,t[15]=(h*y-u*T+f*x)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,M=r*u,w=o*h,g=o*u,d=a*u,x=l*c,T=l*h,b=l*u,y=n.x,_=n.y,p=n.z;return s[0]=(1-(w+d))*y,s[1]=(m+b)*y,s[2]=(M-T)*y,s[3]=0,s[4]=(m-b)*_,s[5]=(1-(f+d))*_,s[6]=(g+x)*_,s[7]=0,s[8]=(M+T)*p,s[9]=(g-x)*p,s[10]=(1-(f+w))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),M,w;if(l)M=r/(o-r),w=o*r/(o-r);else if(a===Vn)M=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===pr)M=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=M,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),M,w;if(l)M=1/(o-r),w=o/(o-r);else if(a===Vn)M=-2/(o-r),w=-(o+r)/(o-r);else if(a===pr)M=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=M,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new B,jn=new ee,hm=new B(0,0,0),um=new B(1,1,1),qi=new B,Qo=new B,An=new B,rf=new ee,of=new qe,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,af=new B,js=new qe,Ri=new ee,ta=new B,Vr=new B,dm=new B,pm=new qe,lf=new B(1,0,0),cf=new B(0,1,0),hf=new B(0,0,1),uf={type:"added"},mm={type:"removed"},Qs={type:"childadded",child:null},yc={type:"childremoved",child:null},vc=!0,Mc=!0,on=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Hn,n=new qe,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Gt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=vc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Vr,ta,this.up):Ri.lookAt(ta,Vr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ri),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),M=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),M.length>0&&(n.nodes=M)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};on.DEFAULT_UP=new B(0,1,0);var pn=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,n),d=this._getHandJoint(c,w);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,M=.005;c.inputState.pinching&&f>m+M?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-M&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=gh(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bc(o,r,t+1/3),this.g=bc(o,r,t),this.b=bc(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Qt.workingToColorSpace(sn.copy(this),t),Math.round(qt(sn.r*255,0,255))*65536+Math.round(qt(sn.g*255,0,255))*256+Math.round(qt(sn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Xe){Qt.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(bs),Qn.s===0&&(Qn.h=bs.h),bs.s===0&&(bs.h=Qn.h);let n=Jr(Qn.h,bs.h,e),s=Jr(Qn.s,bs.s,e),r=Jr(Qn.l,bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new kt;kt.NAMES=md;var pi=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new B,Ci=new B,Sc=new B,Ii=new B,tr=new B,er=new B,ff=new B,wc=new B,Tc=new B,Ac=new B,Ec=new fe,Rc=new fe,Cc=new fe,to=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ci.subVectors(n,e),Sc.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ci),l=ti.dot(Sc),c=Ci.dot(Ci),h=Ci.dot(Sc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,M=(o*h-a*l)*f;return r.set(1-m-M,M,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ec.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ec.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ec,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ci.subVectors(t,e),ti.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),er.subVectors(r,n),wc.subVectors(t,n);let l=tr.dot(wc),c=er.dot(wc);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,s);let h=tr.dot(Tc),u=er.dot(Tc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(tr,o);Ac.subVectors(t,r);let m=tr.dot(Ac),M=er.dot(Ac);if(M>=0&&m<=M)return e.copy(r);let w=m*c-l*M;if(w<=0&&c>=0&&M<=0)return a=c/(c-M),e.copy(n).addScaledVector(er,a);let g=h*M-m*u;if(g<=0&&u-h>=0&&m-M>=0)return ff.subVectors(r,s),a=(u-h)/(u-h+(m-M)),e.copy(s).addScaledVector(ff,a);let d=1/(g+w+f);return o=w*d,a=f*d,e.copy(n).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),na.subVectors(this.max,Hr),nr.subVectors(t.a,Hr),ir.subVectors(t.b,Hr),sr.subVectors(t.c,Hr),!Ic(xm,nr,ir,sr,na)))return!1;Yi.subVectors(ir,nr),Zi.subVectors(sr,ir),Ss.subVectors(nr,sr);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-Ss.z,Ss.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,Ss.z,0,-Ss.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-Ss.y,Ss.x,0];return Ic(e,nr,ir,sr,na)?(ia.crossVectors(Yi,Zi),e=[ia.x,ia.y,ia.z],Ic(e,nr,ir,sr,na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new B,new B,new B,new B,new B,new B,new B,new B],ei=new B,ea=new mi,nr=new B,ir=new B,sr=new B,Yi=new B,Zi=new B,Ss=new B,Hr=new B,na=new B,ia=new B,ws=new B,xm=[1,0,0,0,1,0,0,0,1];function Ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ce=new B,sa=new At,_m=0,Ie=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ld,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pd(t,this.array)}};var eo=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},ym=new mi,Wr=new B,Pc=new B,$i=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Pc)),this.expandByPoint(Wr.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,zn=new ee,Lc=new on,rr=new B,En=new mi,Xr=new mi,hi=new B,ra=new B,oa=new B,Ze=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,En.min),oa.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(ra.addVectors(En.min,Xr.min),oa.addVectors(En.max,Xr.max),En.expandByPoint(ra),En.expandByPoint(oa)):(En.expandByPoint(Xr.min),En.expandByPoint(Xr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hi.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(t,c),hi.add(rr)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new B,l[S]=new B;let h=new B,u=new B,f=new B,m=new At,M=new At,w=new At,g=new B,d=new B;function x(S,A,E){c[S]=c[A]=c[E]=1,h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),m.fromBufferAttribute(r,S),M.fromBufferAttribute(r,A),w.fromBufferAttribute(r,E),u.sub(h),f.sub(h),M.sub(m),w.sub(m);let P=1/(M.x*w.y-w.x*M.y);isFinite(P)&&(g.copy(u).multiplyScalar(w.y).addScaledVector(f,-M.y).multiplyScalar(P),d.copy(f).multiplyScalar(M.x).addScaledVector(u,-w.x).multiplyScalar(P),a[S].add(g),a[A].add(g),a[E].add(g),l[S].add(d),l[A].add(d),l[E].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let S=0,A=T.length;S<A;++S){let E=T[S],P=E.start,I=E.count;for(let D=P,U=Math.min(t.count,P+I);D<U;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new B,y=new B,_=new B,p=new B;function v(S){_.fromBufferAttribute(s,S),p.copy(_);let A=a[S];b.copy(A),b.sub(_.multiplyScalar(_.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),y.crossVectors(p,A);let P=y.dot(l[S])<0?-1:1;o.setXYZW(S,b.x,b.y,b.z,P)}for(let S=0,A=n.count;S<A;++S)c[S]&&v(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,m=t.count;f<m;f+=3){let M=t.getX(f+0),w=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,M),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,M=0;for(let w=0,g=l.length;w<g;w++){a.isInterleavedBufferAttribute?m=l[w]*a.data.stride+a.offset:m=l[w]*h;for(let d=0;d<h;d++)f[M++]=c[m++]}return new Ie(f,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new B,Mm=new B,bm=new Gt,hn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dc.subVectors(n,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bm.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sm=0,gi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Sr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=$c,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new B,Nc=new B,aa=new B,la=new B,Rs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nc.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),la.copy(this.origin).sub(Nc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=la.dot(this.direction),l=-la.dot(aa),c=la.lengthSq(),h=Math.abs(1-o*o),u,f,m,M;if(h>0)if(u=o*l-a,f=o*a-l,M=r*h,u>=0)if(f>=-M)if(f<=M){let w=1/h;u*=w,f*=w,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-M?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=M?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nc).addScaledVector(aa,f),m}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,m=t.z-o.z,M=e.x-o.x,w=e.y-o.y,g=e.z-o.z,d=n.x-o.x,x=n.y-o.y,T=n.z-o.z,b=Math.abs(l),y=Math.abs(c),_=Math.abs(h),p,v,S,A,E,P,I,D,U,z,F,V;if(b>=y&&b>=_?(S=l,P=u,U=M,V=d,l>=0?(p=c,v=h,A=f,E=m,I=w,D=g,z=x,F=T):(p=h,v=c,A=m,E=f,I=g,D=w,z=T,F=x)):y>=_?(S=c,P=f,U=w,V=x,c>=0?(p=h,v=l,A=m,E=u,I=g,D=M,z=T,F=d):(p=l,v=h,A=u,E=m,I=M,D=g,z=d,F=T)):(S=h,P=m,U=g,V=T,h>=0?(p=l,v=c,A=u,E=f,I=M,D=w,z=d,F=x):(p=c,v=l,A=f,E=u,I=w,D=M,z=x,F=d)),S===0)return null;let G=p/S,Y=v/S,nt=1/S,pt=A-G*P,Lt=E-Y*P,J=I-G*U,ft=D-Y*U,yt=z-G*V,wt=F-Y*V,ut=yt*ft-wt*J,Ft=pt*wt-Lt*yt,Me=J*Lt-ft*pt;if(s){if(ut<0||Ft<0||Me<0)return null}else if((ut<0||Ft<0||Me<0)&&(ut>0||Ft>0||Me>0))return null;let Ct=ut+Ft+Me;if(Ct===0)return null;let ie=nt*(ut*P+Ft*U+Me*V);return(Ct>0?ie<0:ie>0)?null:this.at(ie/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},df=new ee,Ts=new Rs,ca=new $i,pf=new B,ha=new B,ua=new B,fa=new B,mf=new B,gf=new B,xf=new B,da=new At,pa=new At,ma=new At,Uc=new fe,ga=new fe,_f=new B,xa=new B,de=class extends on{constructor(t=new Ze,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ga.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Uc.fromBufferAttribute(o[c],e),a?ga.addScaledVector(Uc,u):ga.addScaledVector(Uc.sub(n),u))}n.add(ga)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(ca.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ca,pf)===null||Ts.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(df),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,w=f.length;M<w;M++){let g=f[M],d=o[g.materialIndex],x=Math.max(g.start,m.start),T=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let b=x,y=T;b<y;b+=3){let _=a.getX(b),p=a.getX(b+1),v=a.getX(b+2);s=_a(this,d,t,n,c,h,u,_,p,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let M=Math.max(0,m.start),w=Math.min(a.count,m.start+m.count);for(let g=M,d=w;g<d;g+=3){let x=a.getX(g),T=a.getX(g+1),b=a.getX(g+2);s=_a(this,o,t,n,c,h,u,x,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let M=0,w=f.length;M<w;M++){let g=f[M],d=o[g.materialIndex],x=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=x,y=T;b<y;b+=3){let _=b,p=b+1,v=b+2;s=_a(this,d,t,n,c,h,u,_,p,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let M=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let g=M,d=w;g<d;g+=3){let x=g,T=g+1,b=g+2;s=_a(this,o,t,n,c,h,u,x,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wm(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===as,a),l===null)return null;xa.copy(a),xa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xa);return c<e.near||c>e.far?null:{distance:c,point:xa.clone(),object:i}}function _a(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ha),i.getVertexAttribute("position",l,ua),i.getVertexAttribute("position",c,fa);let h=wm(i,t,e,n,ha,ua,fa,_f);if(h){let u=new B;to.getBarycoord(_f,ha,ua,fa,u),s&&(i.getVertexAttribute("uv",a,da),i.getVertexAttribute("uv",l,pa),i.getVertexAttribute("uv",c,ma),h.uv=new At().addScaledVector(da,u.x).addScaledVector(pa,u.y).addScaledVector(ma,u.z)),r&&(i.getVertexAttribute("uv1",a,da),i.getVertexAttribute("uv1",l,pa),i.getVertexAttribute("uv1",c,ma),h.uv1=new At().addScaledVector(da,u.x).addScaledVector(pa,u.y).addScaledVector(ma,u.z)),o&&(i.getVertexAttribute("normal",a,mf),i.getVertexAttribute("normal",l,gf),i.getVertexAttribute("normal",c,xf),h.normal=new B().addScaledVector(mf,u.x).addScaledVector(gf,u.y).addScaledVector(xf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};to.getNormal(ha,ua,fa,f.normal),h.face=f,h.barycoord=u}return h}var Cs=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=me,h=me,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new ee,yf=new ee,ya=[],vf=new mi,Tm=new ee,qr=new de,Yr=new $i,so=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),vf.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Yr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),yf.multiplyMatrices(n,or),qr.matrixWorld=yf,qr.raycast(t,ya);for(let o=0,a=ya.length;o<a;o++){let l=ya[o];l.instanceId=r,l.object=this,e.push(l)}ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(s*this.count),s,this.count,il,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new $i,Am=new At(.5,.5),va=new B,Qi=class{constructor(t=new hn,e=new hn,n=new hn,s=new hn,r=new hn,o=new hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],m=r[7],M=r[8],w=r[9],g=r[10],d=r[11],x=r[12],T=r[13],b=r[14],y=r[15];if(s[0].setComponents(c-o,m-h,d-M,y-x).normalize(),s[1].setComponents(c+o,m+h,d+M,y+x).normalize(),s[2].setComponents(c+a,m+u,d+w,y+T).normalize(),s[3].setComponents(c-a,m-u,d-w,y-T).normalize(),n)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(c-l,m-f,d-g,y-b).normalize();else if(s[4].setComponents(c-l,m-f,d-g,y-b).normalize(),e===Vn)s[5].setComponents(c+l,m+f,d+g,y+b).normalize();else if(e===pr)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=Am.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new ee,Fa=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Mf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ts=class extends Ye{constructor(t=[],e,n,s,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var ro=class extends Ye{constructor(t=[],e=Bi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Fi=class extends Ye{constructor(t,e,n=si,s,r,o,a=me,l=me,c,h=di,u=1){if(h!==di&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends Fi{constructor(t,e=si,n=Bi,s,r,o=me,a=me,l,c=di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ao=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Je=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;M("z","y","x",-1,-1,n,e,t,o,r,0),M("z","y","x",1,-1,n,e,-t,o,r,1),M("x","z","y",1,1,t,n,e,s,o,2),M("x","z","y",1,-1,t,n,-e,s,o,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function M(w,g,d,x,T,b,y,_,p,v,S){let A=b/p,E=y/v,P=b/2,I=y/2,D=_/2,U=p+1,z=v+1,F=0,V=0,G=new B;for(let Y=0;Y<z;Y++){let nt=Y*E-I;for(let pt=0;pt<U;pt++){let Lt=pt*A-P;G[w]=Lt*x,G[g]=nt*T,G[d]=D,c.push(G.x,G.y,G.z),G[w]=0,G[g]=0,G[d]=_>0?1:-1,h.push(G.x,G.y,G.z),u.push(pt/p),u.push(1-Y/v),F+=1}}for(let Y=0;Y<v;Y++)for(let nt=0;nt<p;nt++){let pt=f+nt+U*Y,Lt=f+nt+U*(Y+1),J=f+(nt+1)+U*(Y+1),ft=f+(nt+1)+U*Y;l.push(pt,Lt,ft),l.push(Lt,J,ft),V+=6}a.addGroup(m,V,S),m+=V,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var lo=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],M=0,w=[],g=n/2,d=0;x(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(m,2));function x(){let b=new B,y=new B,_=0,p=(e-t)/n;for(let v=0;v<=r;v++){let S=[],A=v/r,E=A*(e-t)+t;for(let P=0;P<=s;P++){let I=P/s,D=I*l+a,U=Math.sin(D),z=Math.cos(D);y.x=E*U,y.y=-A*n+g,y.z=E*z,u.push(y.x,y.y,y.z),b.set(U,p,z).normalize(),f.push(b.x,b.y,b.z),m.push(I,1-A),S.push(M++)}w.push(S)}for(let v=0;v<s;v++)for(let S=0;S<r;S++){let A=w[S][v],E=w[S+1][v],P=w[S+1][v+1],I=w[S][v+1];(t>0||S!==0)&&(h.push(A,E,I),_+=3),(e>0||S!==r-1)&&(h.push(E,P,I),_+=3)}c.addGroup(d,_,0),d+=_}function T(b){let y=M,_=new At,p=new B,v=0,S=b===!0?t:e,A=b===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*A,0),f.push(0,A,0),m.push(.5,.5),M++;let E=M;for(let P=0;P<=s;P++){let D=P/s*l+a,U=Math.cos(D),z=Math.sin(D);p.x=S*z,p.y=g*A,p.z=S*U,u.push(p.x,p.y,p.z),f.push(0,A,0),_.x=U*.5+.5,_.y=z*.5*A+.5,m.push(_.x,_.y),M++}for(let P=0;P<s;P++){let I=y+P,D=E+P;b===!0?h.push(D,D+1,I):h.push(D+1,D,I),v+=3}c.addGroup(d,v,b===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Oa=class i extends Ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let T=new B,b=new B,y=new B;for(let _=0;_<e.length;_+=3)m(e[_+0],T),m(e[_+1],b),m(e[_+2],y),l(T,b,y,x)}function l(x,T,b,y){let _=y+1,p=[];for(let v=0;v<=_;v++){p[v]=[];let S=x.clone().lerp(b,v/_),A=T.clone().lerp(b,v/_),E=_-v;for(let P=0;P<=E;P++)P===0&&v===_?p[v][P]=S:p[v][P]=S.clone().lerp(A,P/E)}for(let v=0;v<_;v++)for(let S=0;S<2*(_-v)-1;S++){let A=Math.floor(S/2);S%2===0?(f(p[v][A+1]),f(p[v+1][A]),f(p[v][A])):(f(p[v][A+1]),f(p[v+1][A+1]),f(p[v+1][A]))}}function c(x){let T=new B;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(x),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let x=new B;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];let b=g(x)/2/Math.PI+.5,y=d(x)/Math.PI+.5;o.push(b,1-y)}M(),u()}function u(){for(let x=0;x<o.length;x+=6){let T=o[x+0],b=o[x+2],y=o[x+4],_=Math.max(T,b,y),p=Math.min(T,b,y);_>.9&&p<.1&&(T<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),y<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function m(x,T){let b=x*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function M(){let x=new B,T=new B,b=new B,y=new B,_=new At,p=new At,v=new At;for(let S=0,A=0;S<r.length;S+=9,A+=6){x.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),_.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),v.set(o[A+4],o[A+5]),y.copy(x).add(T).add(b).divideScalar(3);let E=g(y);w(_,A+0,x,E),w(p,A+2,T,E),w(v,A+4,b,E)}}function w(x,T,b,y){y<0&&x.x===1&&(o[T]=x.x-1),b.x===0&&b.z===0&&(o[T]=y/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var co=class i extends Oa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Is=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,m=[],M=[],w=[],g=[];for(let d=0;d<h;d++){let x=d*f-o;for(let T=0;T<c;T++){let b=T*u-r;M.push(b,-x,0),w.push(0,0,1),g.push(T/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let T=x+c*d,b=x+c*(d+1),y=x+1+c*(d+1),_=x+1+c*d;m.push(T,b,_),m.push(b,y,_)}this.setIndex(m),this.setAttribute("position",new te(M,3)),this.setAttribute("normal",new te(w,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ps=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,m=[],M=[],w=[],g=[];for(let d=0;d<=n;d++){let x=[],T=d/n,b=o+T*a,y=t*Math.cos(b),_=Math.sqrt(t*t-y*y),p=0;d===0&&o===0?p=.5/e:d===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let S=v/e,A=s+S*r;u.x=-_*Math.cos(A),u.y=y,u.z=_*Math.sin(A),M.push(u.x,u.y,u.z),f.copy(u).normalize(),w.push(f.x,f.y,f.z),g.push(S+p,1-T),x.push(c++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let T=h[d][x+1],b=h[d][x],y=h[d+1][x],_=h[d+1][x+1];(d!==0||o>0)&&m.push(T,b,_),(d!==n-1||l<Math.PI)&&m.push(b,y,_)}this.setIndex(m),this.setAttribute("position",new te(M,3)),this.setAttribute("normal",new te(w,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ls=class i extends Ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,m=new B,M=new B;for(let w=0;w<=n;w++){let g=o+w/n*a;for(let d=0;d<=s;d++){let x=d/s*r;m.x=(t+e*Math.cos(g))*Math.cos(x),m.y=(t+e*Math.cos(g))*Math.sin(x),m.z=e*Math.sin(g),c.push(m.x,m.y,m.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),M.subVectors(m,f).normalize(),h.push(M.x,M.y,M.z),u.push(d/s),u.push(w/n)}}for(let w=1;w<=n;w++)for(let g=1;g<=s;g++){let d=(s+1)*w+g-1,x=(s+1)*(w-1)+g-1,T=(s+1)*(w-1)+g,b=(s+1)*w+g;l.push(d,x,b),l.push(x,T,b)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ho=class extends gi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bf(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Em(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var gd={clone:Os,merge:an},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends Wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oi=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var es=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ka=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kc:r=t,a=2*e-n;break;case zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:o=t,l=2*n-e;break;case zc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,M=(n-e)/(s-e),w=M*M,g=w*M,d=-f*g+2*f*w-f*M,x=(1+f)*g+(-1.5-2*f)*w+(-.5+f)*M+1,T=(-1-m)*g+(1.5+m)*w+.5*M,b=m*g-m*w;for(let y=0;y!==a;++y)r[y]=d*o[h+y]+x*o[c+y]+T*o[l+y]+b*o[u+y];return r}},Va=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ha=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let M=(n-e)/(s-e),w=1-M;for(let g=0;g!==a;++g)r[g]=o[c+g]*w+o[l+g]*M;return r}let f=a*2,m=t-1;for(let M=0;M!==a;++M){let w=o[c+M],g=o[l+M],d=m*f+M*2,x=u[d],T=u[d+1],b=t*f+M*2,y=h[b],_=h[b+1],p=Pm(n,e,x,y,s);r[M]=xd(p,w,T,_,g)}return r}};function xd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Im(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=xd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Im(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ma(t.settings)&&(n.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Es:e=this.InterpolantFactoryMethodDiscrete;break;case dr:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ma(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ma(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Dt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,m=u+n;for(let M=0;M!==n;++M){let w=e[u+M];if(w!==e[f+M]||w!==e[m+M]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=dr;var is=class extends Cn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Es;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},uo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Cn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Es;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],M=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new Ja,Ka=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fo=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fc=new ee,Tf=new B,Af=new B,po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tf),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===pr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ba=new B,Sa=new qe,ui=new B,mo=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ba,Sa,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Sa,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ba,Sa,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Sa,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new B,Ef=new At,Rf=new At,rn=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,Rf),e.subVectors(Rf,Ef)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gc=class extends po{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xo=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends po{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lr=-90,cr=1,Mr=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new rn(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new rn(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new rn(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new rn(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new rn(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},$a=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yh="\\[\\]\\.:\\/",Lm=new RegExp("["+yh+"]","g"),vh="[^"+yh+"]",Dm="[^"+yh.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",vh),Um=/(WCOD+)?/.source.replace("WCOD",Dm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),Bm=new RegExp("^"+Nm+Um+Fm+Om+"$"),km=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],Hc=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(t){let e=Bm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(n)||wa.includes(e.objectIndex)||wa.includes(s)||wa.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Hc;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var Cf=new ee,yo=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cf),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(If),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort(If),n}};function If(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wc(r[o],t,e,!0)}}var ii=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var vo=class extends ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Di=zm();function zm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Gm(i){Math.abs(i)>65504&&Nt("DataUtils.toHalfFloat(): Value out of range."),i=qt(i,-65504,65504),Di.floatView[0]=i;let t=Di.uint32View[0],e=t>>23&511;return Di.baseTable[e]+((t&8388607)>>Di.shiftTable[e])}function Vm(i){let t=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[t]+(i&1023)]+Di.exponentTable[t],Di.floatView[0]}var Mo=class{static toHalfFloat(t){return Gm(t)}static fromHalfFloat(t){return Vm(t)}};function Mh(i,t,e,n){let s=Hm(n);switch(e){case ch:return i*t;case il:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case cs:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case ol:return i*t*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case al:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case Io:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Po:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hm(i){switch(i){case gn:case rh:return{byteLength:1,components:1};case Tr:case oh:case Pn:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case si:case tl:case In:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wm(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,u),l.onUploadCallback();let M;if(h instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)M=i.HALF_FLOAT;else if(h instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)M=i.SHORT;else if(h instanceof Uint32Array)M=i.UNSIGNED_INT;else if(h instanceof Int32Array)M=i.INT;else if(h instanceof Int8Array)M=i.BYTE;else if(h instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:M,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let m=0;for(let M=1;M<f.length;M++){let w=f[m],g=f[M];g.start<=w.start+w.count+1?w.count=Math.max(w.count,g.start+g.count-w.start):(++m,f[m]=g)}f.length=m+1;for(let M=0,w=f.length;M<w;M++){let g=f[M];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,s0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,r0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,m0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,V0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,H0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$g=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ax=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_x=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:Jm,alphatest_pars_fragment:Km,aomap_fragment:$m,aomap_pars_fragment:jm,batching_pars_vertex:Qm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:_0,emissivemap_pars_fragment:y0,colorspace_fragment:v0,colorspace_pars_fragment:M0,envmap_fragment:b0,envmap_common_pars_fragment:S0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:E0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:I0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:L0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:N0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:k0,lights_phong_pars_fragment:z0,lights_physical_fragment:G0,lights_physical_pars_fragment:V0,lights_fragment_begin:H0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:K0,map_fragment:$0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:yg,premultiplied_alpha_fragment:vg,project_vertex:Mg,dithering_fragment:bg,dithering_pars_fragment:Sg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Eg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Ig,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:kg,uv_pars_fragment:zg,uv_pars_vertex:Gg,uv_vertex:Vg,worldpos_vertex:Hg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Jg,depth_vert:Kg,depth_frag:$g,distance_vert:jg,distance_frag:Qg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:_x,points_frag:yx,shadow_vert:vx,shadow_frag:Mx,sprite_vert:bx,sprite_frag:Sx},Fo=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Je(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Ns});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=Ue),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new de(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,t,e){return new Fo(i,{minFilter:ki,generateMipmaps:t,type:Pn,colorSpace:Kr,depthBuffer:e})}function Cr(i,t,e){return new Wn({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Ke,blending:Ns,depthTest:!1,depthWrite:!1})}function yd(i){return Cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vd(i){return Cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wx=256,Md=256,Tx=512,wh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Do(6/r),16),wx),a=Math.min(2*o,Md),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=zl(o,!1,!1),n.texture.minFilter=Ue);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ax());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Do(s),Md),Tx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ax(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},vi={basic:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:an([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:an([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:an([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:an([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:an([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:an([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:an([xt.common,xt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:an([xt.lights,xt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};vi.physical={uniforms:an([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ol={r:0,b:0,g:0},Ex=new ee,Gd=new Gt;Gd.set(-1,0,0,0,1,0,0,0,1);function Rx(i,t,e,n,s,r){let o=new kt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,m=new WeakMap,M=null;function w(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let p=_.mapping;(p===Bi||p===ls||p===So||p===wo)&&y.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(y):_=t.get(_)}return _}function g(y){let _=y.background,p=m.get(y);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(y,p));let v=y.backgroundBlurriness;if(p.texture!==_||p.version!==_.pmremVersion||p.blurriness!==v){let S=_.image;if(!(S&&(_.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;M===null&&(M=new wh(i)),p.renderTarget=M.fromTexture(_,v,p.renderTarget),p.texture!==_&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),_.addEventListener("dispose",p.onTextureDispose),p.texture=_),p.version=_.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function d(y){let _=!1,p=w(y);p===null?T(o,a):p&&p.isColor&&(T(p,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let p=w(_);p&&p.isCubeTexture?(c===void 0&&(c=new de(new Je(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Os(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(_.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gd),c.material.toneMapped=Qt.getTransfer(p.colorSpace)!==ae,(h!==p||u!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new de(new Is(2,2),new Wn({name:"BackgroundMaterial",uniforms:Os(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(p.colorSpace)!==ae,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function T(y,_){y.getRGB(Ol,_h(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,_,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,T(o,a)},render:d,addToRenderList:x,dispose:b}}function Cx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,P,I,D,U){let z=!1,F=u(E,D,I,P);r!==F&&(r=F,c(r.object)),z=m(E,D,I,U),z&&M(E,D,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(E,P,I,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,P,I,D){let U=D.wireframe===!0,z=n[P.id];z===void 0&&(z={},n[P.id]=z);let F=E.isInstancedMesh===!0?E.id:0,V=z[F];V===void 0&&(V={},z[F]=V);let G=V[I.id];G===void 0&&(G={},V[I.id]=G);let Y=G[U];return Y===void 0&&(Y=f(l()),G[U]=Y),Y}function f(E){let P=[],I=[],D=[];for(let U=0;U<e;U++)P[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:D,object:E,attributes:{},index:null}}function m(E,P,I,D){let U=r.attributes,z=P.attributes,F=0,V=I.getAttributes();for(let G in V)if(V[G].location>=0){let nt=U[G],pt=z[G];if(pt===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(pt=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(pt=E.instanceColor)),nt===void 0||nt.attribute!==pt||pt&&nt.data!==pt.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function M(E,P,I,D){let U={},z=P.attributes,F=0,V=I.getAttributes();for(let G in V)if(V[G].location>=0){let nt=z[G];nt===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor));let pt={};pt.attribute=nt,nt&&nt.data&&(pt.data=nt.data),U[G]=pt,F++}r.attributes=U,r.attributesNum=F,r.index=D}function w(){let E=r.newAttributes;for(let P=0,I=E.length;P<I;P++)E[P]=0}function g(E){d(E,0)}function d(E,P){let I=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;I[E]=1,D[E]===0&&(i.enableVertexAttribArray(E),D[E]=1),U[E]!==P&&(i.vertexAttribDivisor(E,P),U[E]=P)}function x(){let E=r.newAttributes,P=r.enabledAttributes;for(let I=0,D=P.length;I<D;I++)P[I]!==E[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function T(E,P,I,D,U,z,F){F===!0?i.vertexAttribIPointer(E,P,I,U,z):i.vertexAttribPointer(E,P,I,D,U,z)}function b(E,P,I,D){w();let U=D.attributes,z=I.getAttributes(),F=P.defaultAttributeValues;for(let V in z){let G=z[V];if(G.location>=0){let Y=U[V];if(Y===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),Y!==void 0){let nt=Y.normalized,pt=Y.itemSize,Lt=t.get(Y);if(Lt===void 0)continue;let J=Lt.buffer,ft=Lt.type,yt=Lt.bytesPerElement,wt=ft===i.INT||ft===i.UNSIGNED_INT||Y.gpuType===tl;if(Y.isInterleavedBufferAttribute){let ut=Y.data,Ft=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Me=Y.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ct=0;Ct<G.locationSize;Ct++)d(G.location+Ct,ut.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ct=0;Ct<G.locationSize;Ct++)g(G.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ct=0;Ct<G.locationSize;Ct++)T(G.location+Ct,pt/G.locationSize,ft,nt,Ft*yt,(Me+pt/G.locationSize*Ct)*yt,wt)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)d(G.location+ut,Y.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ut=0;ut<G.locationSize;ut++)T(G.location+ut,pt/G.locationSize,ft,nt,pt*yt,pt/G.locationSize*ut*yt,wt)}}else if(F!==void 0){let nt=F[V];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(G.location,nt);break;case 3:i.vertexAttrib3fv(G.location,nt);break;case 4:i.vertexAttrib4fv(G.location,nt);break;default:i.vertexAttrib1fv(G.location,nt)}}}}x()}function y(){S();for(let E in n){let P=n[E];for(let I in P){let D=P[I];for(let U in D){let z=D[U];for(let F in z)h(z[F].object),delete z[F];delete D[U]}}delete n[E]}}function _(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let I in P){let D=P[I];for(let U in D){let z=D[U];for(let F in z)h(z[F].object),delete z[F];delete D[U]}}delete n[E.id]}function p(E){for(let P in n){let I=n[P];for(let D in I){let U=I[D];if(U[E.id]===void 0)continue;let z=U[E.id];for(let F in z)h(z[F].object),delete z[F];delete U[E.id]}}}function v(E){for(let P in n){let I=n[P],D=E.isInstancedMesh===!0?E.id:0,U=I[D];if(U!==void 0){for(let z in U){let F=U[z];for(let V in F)h(F[V].object),delete F[V];delete U[z]}delete I[D],Object.keys(I).length===0&&delete n[P]}}}function S(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:w,enableAttribute:g,disableUnusedAttributes:x}}function Ix(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Px(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==un&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let v=p===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==gn&&p!==In&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:b,maxSamples:y,samples:_}}function Lx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hn,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){let M=u.clippingPlanes,w=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||M===null||M.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,T=x*4,b=d.clippingState||null;l.value=b,b=h(M,f,T,m);for(let y=0;y!==T;++y)b[y]=e[y];d.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,M){let w=u!==null?u.length:0,g=null;if(w!==0){if(g=l.value,M!==!0||g===null){let d=m+w*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let T=0,b=m;T!==w;++T,b+=4)o.copy(u[T]).applyMatrix4(x,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var bd=256,Dx=3,Nx=20,Vd=256,Hd=16,Ux=3,Fx=new B,Ox=new kt,Rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Fx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,M=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(Ox));let g=new Mr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=M,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bd,Do(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===ls?this._setSize(t.image.length===0?bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),n=Math.log2(t)-Dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=kx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ux)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Bx(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kx(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zx(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?o(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===So||m===wo)if(t.has(f)){let M=t.get(f).texture;return a(M,f.mapping)}else{let M=f.image;if(M&&M.height>0){let w=new Fo(M.height);return w.fromEquirectangularTexture(i,f),t.set(f,w),f.addEventListener("dispose",c),a(w.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,M=m===So||m===wo,w=m===Bi||m===ls;if(M||w){let g=e.get(f),d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Rr(i)),g=M?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return M&&x&&x.height>0||w&&x&&l(x)?(n===null&&(n=new Rr(i)),g=M?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,m){return m===So?f.mapping=Bi:m===wo&&(f.mapping=ls),f}function l(f){let m=0,M=6;for(let w=0;w<M;w++)f[w]!==void 0&&m++;return m===M}function c(f){let m=f.target;m.removeEventListener("dispose",c);let M=t.get(m);M!==void 0&&(t.delete(m),M.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let M=e.get(m);M!==void 0&&(e.delete(m),M.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Vx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function Hx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(M=>delete s[M]);function a(M){l(M.target)}function l(M){M.index!==null&&t.remove(M.index);for(let g in M.attributes)t.remove(M.attributes[g]);M.removeEventListener("dispose",a),delete s[M.id],o.unregister(M);let w=r.get(M);w&&(t.remove(w),r.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function c(M,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),e.memory.geometries++),w}function h(M){let w=M.attributes;for(let g in w)t.update(w[g],i.ARRAY_BUFFER)}function u(M){let w=M.index,g=M.attributes.position,d=0;if(g===void 0)return;let x=w!==null?w.count:g.count-1,T=g.count>=65535?no:eo,b=new T(Math.ceil(x/3)*6,1),y=b.array;if(w!==null){let p=w.array;d=w.version;for(let v=0,S=0;v<x;v+=3){let A=p[v+0],E=p[v+1],P=p[v+2];y[S++]=A,y[S++]=E,y[S++]=E,y[S++]=P,y[S++]=P,y[S++]=A}}else{d=g.version;for(let p=0,v=0;p<x;p+=3){let S=p+0,A=p+1,E=p+2;y[v++]=S,y[v++]=A,y[v++]=A,y[v++]=E,y[v++]=E,y[v++]=S}}b.version=d;let _=r.get(M);_&&t.remove(_),r.set(M,b)}function f(M){let w=r.get(M);if(w){let g=M.index;g!==null&&w.version<g.version&&u(M)}else u(M);return r.get(M)}function m(){for(let M in s){let w=s[M].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function Wx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let w=0;for(let g=0;g<m;g++)w+=f[g];e.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qx(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],T=0;m===!0&&(T=1),M===!0&&(T=2),w===!0&&(T=3);let b=a.attributes.position.count*T,y=1;b>t.maxTextureSize&&(y=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let _=new Float32Array(b*y*4*u),p=new Qr(_,b,y,u);p.type=In,p.needsUpdate=!0;let v=T*4;for(let A=0;A<u;A++){let E=g[A],P=d[A],I=x[A],D=b*y*4*A;for(let U=0;U<E.count;U++){let z=U*v;m===!0&&(s.fromBufferAttribute(E,U),_[D+z+0]=s.x,_[D+z+1]=s.y,_[D+z+2]=s.z,_[D+z+3]=0),M===!0&&(s.fromBufferAttribute(P,U),_[D+z+4]=s.x,_[D+z+5]=s.y,_[D+z+6]=s.z,_[D+z+7]=0),w===!0&&(s.fromBufferAttribute(I,U),_[D+z+8]=s.x,_[D+z+9]=s.y,_[D+z+10]=s.z,_[D+z+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new At(b,y)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let w=0;w<c.length;w++)m+=c[w];let M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Yx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Zx={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Jx(i,t,e,n,s,r){let o=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ze;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new de(h,u),m=new xo(-1,1,1,-1,0,1),M=null,w=null,g=!1,d,x=null,T=[],b=!1,y=performance.now();this.setSize=function(_,p){o.setSize(_,p),a!==null&&a.setSize(_,p),l!==null&&l.setSize(_,p);for(let v=0;v<T.length;v++){let S=T[v];S.setSize&&S.setSize(_,p)}},this.setEffects=function(_){T=_,b=T.length>0&&T[0].isRenderPass===!0;let p=o.width,v=o.height;T.length>0&&a===null&&(a=new Rn(p,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(p,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(A=>A.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Fi(p,v),r===!0&&(c.format=_i,c.type=Fs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let A=0;A<T.length;A++){let E=T[A];E.setSize&&E.setSize(p,v),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(_,p){if(g||_.toneMapping===xi&&T.length===0)return!1;if(x=p,p!==null){let v=p.width,S=p.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return b===!1&&_.setRenderTarget(o),d=_.toneMapping,_.toneMapping=xi,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=d,g=!0;let p=performance.now(),v=(p-y)/1e3;y=p;let S=o,A=a;for(let E=0;E<T.length;E++){let P=T[E];P.enabled!==!1&&(P.render(_,A,S,v),P.needsSwap!==!1&&(S=A,A=A===a?l:a))}if(M!==_.outputColorSpace||w!==_.toneMapping){M=_.outputColorSpace,w=_.toneMapping,u.defines={},Qt.getTransfer(M)===ae&&(u.defines.SRGB_TRANSFER="");let E=Zx[w];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(x),_.render(f,m),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wd=new Ye,Xd=new Fi(1,1),qd=new oo(1),Yd=new Qr,Zd=new Ua,Jd=new ro,Sd=[],wd=[],Td=new Float32Array(16),Ad=new Float32Array(9),Ed=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=wd[t];e===void 0&&(e=new Int32Array(t),wd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),Oe(e,n)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),Oe(e,n)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Td.set(n),i.uniformMatrix4fv(this.addr,!1,Td),Oe(e,n)}}function i_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function a_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Hl(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hl(Xd):r=Wd,e.setTexture2D(t||r,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hl(qd):r=Jd,e.setTextureCube(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yd,s)}function m_(i){switch(i){case 5126:return Kx;case 35664:return $x;case 35665:return jx;case 35666:return Qx;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,t){i.uniform1fv(this.addr,t)}function x_(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function __(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function y_(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function v_(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M_(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b_(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S_(i,t){i.uniform1iv(this.addr,t)}function w_(i,t){i.uniform2iv(this.addr,t)}function T_(i,t){i.uniform3iv(this.addr,t)}function A_(i,t){i.uniform4iv(this.addr,t)}function E_(i,t){i.uniform1uiv(this.addr,t)}function R_(i,t){i.uniform2uiv(this.addr,t)}function C_(i,t){i.uniform3uiv(this.addr,t)}function I_(i,t){i.uniform4uiv(this.addr,t)}function P_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hl(Xd):o=Wd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function L_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function D_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Hl(qd):o=Jd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function N_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yd,r[o])}function U_(i){switch(i){case 5126:return g_;case 35664:return x_;case 35665:return __;case 35666:return y_;case 35674:return v_;case 35675:return M_;case 35676:return b_;case 5124:case 35670:return S_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return E_;case 36294:return R_;case 36295:return C_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U_(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Rd(i,t){i.seq.push(t),i.map[t.id]=t}function F_(i,t,e){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rd(e,c===void 0?new Th(a,i,t):new Ah(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Eh(a),Rd(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);F_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O_=37297,B_=0;function k_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Id=new Gt;function z_(i){Qt._getMatrix(Id,Qt.workingColorSpace,i);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+k_(i.getShaderSource(t),a)}else return r}function G_(i,t){let e=z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V_={[jc]:"Linear",[Qc]:"Reinhard",[th]:"Cineon",[bo]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[eh]:"Custom"};function H_(i,t){let e=V_[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bl=new B;function W_(){Qt.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),t=Bl.y.toFixed(4),e=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function q_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Uo(i){return i!==""}function Ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(Z_,J_)}function J_(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rh(e)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(K_,$_)}function $_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var j_={[Ds]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function Q_(i){return j_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[ls]:"ENVMAP_MODE_REFRACTION"};function ey(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ty[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ny={[ja]:"ENVMAP_BLENDING_MULTIPLY",[jf]:"ENVMAP_BLENDING_MIX",[Qf]:"ENVMAP_BLENDING_ADD"};function iy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ny[i.combine]||"ENVMAP_BLENDING_NONE"}function sy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ey(e),u=iy(e),f=X_(e),m=q_(r),M=s.createProgram(),w,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Uo).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Uo).join(`
`),g.length>0&&(g+=`
`)):(w=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),g=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==xi?H_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),W_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Rh(o),o=Ld(o,e),o=Dd(o,e),a=Rh(a),a=Ld(a,e),a=Dd(a,e),o=Nd(o),a=Nd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+w+o,T=d+g+a,b=Cd(s,s.VERTEX_SHADER,x),y=Cd(s,s.FRAGMENT_SHADER,T);s.attachShader(M,b),s.attachShader(M,y),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function _(A){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(M)||"",P=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(y)||"",D=E.trim(),U=P.trim(),z=I.trim(),F=!0,V=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,b,y);else{let G=Pd(s,b,"vertex"),Y=Pd(s,y,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+G+`
`+Y)}else D!==""?Nt("WebGLProgram: Program Info Log:",D):(U===""||z==="")&&(V=!1);V&&(A.diagnostics={runnable:F,programLog:D,vertexShader:{log:U,prefix:w},fragmentShader:{log:z,prefix:g}})}s.deleteShader(b),s.deleteShader(y),p=new Er(s,M),v=Y_(s,M)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,O_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B_++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=y,this}var ry=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=ry++,this.code=t,this.usedTimes=0}};function oy(i){return i===cs||i===Io||i===Po}function ay(i,t,e,n,s,r){let o=new _r,a=new Ch,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function M(p,v,S,A,E,P){let I=A.fog,D=E.geometry,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=t.get(p.envMap||U,z),V=f[p.type],G=n.precision;p.precision!==null&&(G=n.getMaxPrecision(p.precision),G!==p.precision&&Nt("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,nt=Y!==void 0?Y.length:0,pt=0;D.morphAttributes.position!==void 0&&(pt=1),D.morphAttributes.normal!==void 0&&(pt=2),D.morphAttributes.color!==void 0&&(pt=3);let Lt,J,ft,yt;if(V){let gt=vi[V];Lt=gt.vertexShader,J=gt.fragmentShader}else{Lt=p.vertexShader,J=p.fragmentShader;let gt=a.getVertexShaderStage(p),Xt=a.getFragmentShaderStage(p);a.update(p,gt,Xt),ft=gt.id,yt=Xt.id}let wt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ft=E.isInstancedMesh===!0,Me=E.isBatchedMesh===!0,Ct=!!p.map,ie=!!p.matcap,ce=!!F,$t=ce&&F.isPMREMTexture===!0,He=!!p.aoMap,be=!!p.lightMap,Un=!!p.bumpMap&&p.wireframe===!1,xe=!!p.normalMap,Zn=!!p.displacementMap,We=!!p.emissiveMap,bn=!!p.metalnessMap,Fn=!!p.roughnessMap,On=p.anisotropy>0,k=p.clearcoat>0,Bn=p.diffuseRoughness>0,_e=p.dispersion>0,ye=p.retroreflectivity>0,at=p.iridescence>0,De=p.sheen>0,Ot=p.transmission>0,Vt=On&&!!p.anisotropyMap,L=k&&!!p.clearcoatMap,R=k&&!!p.clearcoatNormalMap,H=k&&!!p.clearcoatRoughnessMap,Q=Bn&&!!p.diffuseRoughnessMap,j=at&&!!p.iridescenceMap,rt=at&&!!p.iridescenceThicknessMap,lt=De&&!!p.sheenColorMap,K=De&&!!p.sheenRoughnessMap,$=!!p.specularMap,ot=!!p.specularColorMap,vt=!!p.specularIntensityMap,N=Ot&&!!p.transmissionMap,Z=Ot&&!!p.thicknessMap,tt=!!p.gradientMap,it=!!p.alphaMap,dt=p.alphaTest>0,mt=!!p.alphaHash,Bt=!!p.extensions,et=xi;p.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ht=$t?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Tt={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:Lt,fragmentShader:J,defines:p.defines,customVertexShaderID:ft,customFragmentShaderID:yt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:Me,batchingColor:Me&&E._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&E.instanceColor!==null,instancingMorph:Ft&&E.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ct,matcap:ie,envMap:ce,envMapMode:ce&&F.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ht.length-1:null,envMapSize:$t?Ht[0].width:null,aoMap:He,lightMap:be,bumpMap:Un,normalMap:xe,displacementMap:Zn,emissiveMap:We,normalMapObjectSpace:xe&&p.normalMapType===ed,normalMapTangentSpace:xe&&p.normalMapType===Lo,packedNormalMap:xe&&p.normalMapType===Lo&&oy(p.normalMap.format),metalnessMap:bn,roughnessMap:Fn,anisotropy:On,anisotropyMap:Vt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:H,diffuseRoughness:Bn,diffuseRoughnessMap:Q,dispersion:_e,retroreflection:ye,iridescence:at,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:De,sheenColorMap:lt,sheenRoughnessMap:K,specularMap:$,specularColorMap:ot,specularIntensityMap:vt,transmission:Ot,transmissionMap:N,thicknessMap:Z,gradientMap:tt,opaque:p.transparent===!1&&p.blending===Sr&&p.alphaToCoverage===!1,alphaMap:it,alphaTest:dt,alphaHash:mt,combine:p.combine,mapUv:Ct&&m(p.map.channel),aoMapUv:He&&m(p.aoMap.channel),lightMapUv:be&&m(p.lightMap.channel),bumpMapUv:Un&&m(p.bumpMap.channel),normalMapUv:xe&&m(p.normalMap.channel),displacementMapUv:Zn&&m(p.displacementMap.channel),emissiveMapUv:We&&m(p.emissiveMap.channel),metalnessMapUv:bn&&m(p.metalnessMap.channel),roughnessMapUv:Fn&&m(p.roughnessMap.channel),anisotropyMapUv:Vt&&m(p.anisotropyMap.channel),clearcoatMapUv:L&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(p.sheenRoughnessMap.channel),specularMapUv:$&&m(p.specularMap.channel),specularColorMapUv:ot&&m(p.specularColorMap.channel),specularIntensityMapUv:vt&&m(p.specularIntensityMap.channel),transmissionMapUv:N&&m(p.transmissionMap.channel),thicknessMapUv:Z&&m(p.thicknessMap.channel),alphaMapUv:it&&m(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xe||On),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(Ct||it),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&xe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:pt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Ct&&p.map.isVideoTexture===!0&&Qt.getTransfer(p.map.colorSpace)===ae,decodeVideoTextureEmissive:We&&p.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(p.emissiveMap.colorSpace)===ae,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===mn,flipSided:p.side===Ke,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Bt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&p.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function w(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let S in p.defines)v.push(S),v.push(p.defines[S]);return p.isRawShaderMaterial===!1&&(g(v,p),d(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function d(p,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function x(p){let v=f[p.type],S;if(v){let A=vi[v];S=gd.clone(A.uniforms)}else S=p.uniforms;return S}function T(p,v){let S=h.get(v);return S!==void 0?++S.usedTimes:(S=new sy(i,v,p,s),c.push(S),h.set(v,S)),S}function b(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function y(p){a.remove(p)}function _(){a.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:y,programs:c,dispose:_}}function ly(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,M,w,g,d){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:m,material:M,materialVariant:o(f),groupOrder:w,renderOrder:f.renderOrder,z:g,group:d},i[t]=x):(x.id=f.id,x.object=f,x.geometry=m,x.material=M,x.materialVariant=o(f),x.groupOrder=w,x.renderOrder=f.renderOrder,x.z=g,x.group=d),t++,x}function l(f,m,M,w,g,d,x){x.reversedDepth===!0&&(g=-g);let T=a(f,m,M,w,g,d);M.transmission>0?n.push(T):M.transparent===!0?s.push(T):e.push(T)}function c(f,m,M,w,g,d){let x=a(f,m,M,w,g,d);M.transmission>0?n.unshift(x):M.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,m){e.length>1&&e.sort(f||cy),n.length>1&&n.sort(m||Fd),s.length>1&&s.sort(m||Fd)}function u(){for(let f=t,m=i.length;f<m;f++){let M=i[f];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function hy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Od,i.set(n,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new kt};break;case"SpotLight":e={position:new B,direction:new B,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dy=0;function py(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function my(i){let t=new uy,e=fy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ee,o=new ee;function a(c){let h=0,u=0,f=0,m=0,M=0,w=0,g=0,d=0,x=0,T=0,b=0,y=0,_=0,p=0,v=0,S=0;c.sort(py);for(let E=0,P=c.length;E<P;E++){let I=c[E],D=I.color,U=I.intensity,z=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===cs?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*U,u+=D.g*U,f+=D.b*U;else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,Y=e.get(I);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[M]=Y,n.sunShadowMap[M]=F;let nt=G.getViewportCount();for(let pt=0;pt<nt;pt++)n.sunShadowMatrix[w+pt]=G.getMatrix(pt),n.sunShadowCascade[w+pt]=G._cascadeData[pt];w+=nt,M++}n.sun[m]=V,m++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,Y=e.get(I);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=I.shadow.matrix,y++}n.directional[g]=V,g++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(D).multiplyScalar(U),V.distance=z,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[x]=V;let G=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,G.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[x]=G.matrix,I.castShadow){let Y=e.get(I);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=F,p++}x++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(D).multiplyScalar(U),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=V,T++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let G=I.shadow,Y=e.get(I);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[d]=Y,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=I.shadow.matrix,_++}n.point[d]=V,d++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(U),V.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[b]=V,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==m||A.directionalLength!==g||A.pointLength!==d||A.spotLength!==x||A.rectAreaLength!==T||A.hemiLength!==b||A.numSunShadows!==M||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==p||A.numSpotMaps!==v)&&(n.sun.length=m,n.directional.length=g,n.spot.length=x,n.rectArea.length=T,n.point.length=d,n.hemi.length=b,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-S,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=S,A.sunLength=m,A.directionalLength=g,A.pointLength=d,A.spotLength=x,A.rectAreaLength=T,A.hemiLength=b,A.numSunShadows=M,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=p,A.numSpotMaps=v,n.version=dy++)}function l(c,h){let u=0,f=0,m=0,M=0,w=0,g=0,d=h.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){let b=c[x];if(b.isSunLight){let y=n.sun[u];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(d),u++}else if(b.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),f++}else if(b.isSpotLight){let y=n.spot[M];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),M++}else if(b.isRectAreaLight){let y=n.rectArea[w];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(d),o.identity(),r.copy(b.matrixWorld),r.premultiply(d),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),w++}else if(b.isPointLight){let y=n.point[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(d),m++}else if(b.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:n}}function Bd(i){let t=new my(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bd(i),t.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],vy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],kd=new ee,No=new B,Sh=new B;function My(i,t,e){let n=new Qi,s=new At,r=new At,o=new fe,a=new ka,l=new za,c={},h=e.maxTextureSize,u={[as]:Ke,[Ke]:as,[mn]:mn},f=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:xy,fragmentShader:_y}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let M=new Ze;M.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new de(M,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let d=this.type;this.render=function(_,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Df&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let S=i.getRenderTarget(),A=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ns),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=d!==this.type;I&&p.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=_.length;D<U;D++){let z=_[D],F=z.shadow;if(F===void 0){Nt("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===br){if(z.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Rn(s.x,s.y,{format:cs,type:Pn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new Fi(s.x,s.y,In),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=di,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=me,F.map.depthTexture.magFilter=me}else z.isPointLight?(F.map=new Fo(s.x),F.map.depthTexture=new oo(s.x,si)):(F.map=new Rn(s.x,s.y),F.map.depthTexture=new Fi(s.x,s.y,si)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=di,this.type===Ds?(F.map.depthTexture.compareFunction=G?fh:uh,F.map.depthTexture.minFilter=Ue,F.map.depthTexture.magFilter=Ue):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=me,F.map.depthTexture.magFilter=me);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,v);let nt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let pt=0;pt<Y;pt++){let Lt=F.getCamera(pt);if(z.isPointLight){let J=F.camera,ft=F.matrix,yt=z.distance||J.far;yt!==J.far&&(J.far=yt,J.updateProjectionMatrix()),No.setFromMatrixPosition(z.matrixWorld),J.position.copy(No),Sh.copy(J.position),Sh.add(yy[pt]),J.up.copy(vy[pt]),J.lookAt(Sh),J.updateMatrixWorld(),ft.makeTranslation(-No.x,-No.y,-No.z),kd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(kd,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(F.map),i.clear());let J=F.getViewport(pt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(o)}n=F.getFrustum(pt),b(p,v,Lt,z,nt,this.type)}F.isPointLightShadow!==!0&&this.type===br&&x(F,v),F.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(S,A,E)};function x(_,p){let v=t.update(w);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null?_.mapPass=new Rn(s.x,s.y,{format:cs,type:Pn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(p,null,v,f,w,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(p,null,v,m,w,null)}function T(_,p,v,S){let A=null,E=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)A=E;else if(A=v.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=A.uuid,I=p.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let U=D[I];U===void 0&&(U=A.clone(),D[I]=U,p.addEventListener("dispose",y)),A=U}if(A.visible=p.visible,A.wireframe=p.wireframe,S===br?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:u[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=v}return A}function b(_,p,v,S,A,E){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===br)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let D=t.update(_),U=_.material;if(Array.isArray(U)){let z=D.groups;for(let F=0,V=z.length;F<V;F++){let G=z[F],Y=U[G.materialIndex];if(Y&&Y.visible){let nt=T(_,Y,S,E);_.onBeforeShadow(i,_,p,v,D,nt,G),i.renderBufferDirect(v,null,D,nt,_,G),_.onAfterShadow(i,_,p,v,D,nt,G)}}}else if(U.visible){let z=T(_,U,S,E);_.onBeforeShadow(i,_,p,v,D,z,null),i.renderBufferDirect(v,null,D,z,_,null),_.onAfterShadow(i,_,p,v,D,z,null)}}let I=_.children;for(let D=0,U=I.length;D<U;D++)b(I[D],p,v,S,A,E)}function y(_){_.target.removeEventListener("dispose",y);for(let v in c){let S=c[v],A=_.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}function by(i,t){function e(){let N=!1,Z=new fe,tt=null,it=new fe(0,0,0,0);return{setMask:function(dt){tt!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),tt=dt)},setLocked:function(dt){N=dt},setClear:function(dt,mt,Bt,et,Ht){Ht===!0&&(dt*=et,mt*=et,Bt*=et),Z.set(dt,mt,Bt,et),it.equals(Z)===!1&&(i.clearColor(dt,mt,Bt,et),it.copy(Z))},reset:function(){N=!1,tt=null,it.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,tt=null,it=null,dt=null;return{setReversed:function(mt){if(Z!==mt){let Bt=t.get("EXT_clip_control");mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Z=mt;let et=dt;dt=null,this.setClear(et)}},getReversed:function(){return Z},setTest:function(mt){mt?ut(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(mt){tt!==mt&&!N&&(i.depthMask(mt),tt=mt)},setFunc:function(mt){if(Z&&(mt=fd[mt]),it!==mt){switch(mt){case Ea:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=mt}},setLocked:function(mt){N=mt},setClear:function(mt){dt!==mt&&(dt=mt,Z&&(mt=1-mt),i.clearDepth(mt))},reset:function(){N=!1,tt=null,it=null,dt=null,Z=!1}}}function s(){let N=!1,Z=null,tt=null,it=null,dt=null,mt=null,Bt=null,et=null,Ht=null;return{setTest:function(Tt){N||(Tt?ut(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Tt){Z!==Tt&&!N&&(i.stencilMask(Tt),Z=Tt)},setFunc:function(Tt,gt,Xt){(tt!==Tt||it!==gt||dt!==Xt)&&(i.stencilFunc(Tt,gt,Xt),tt=Tt,it=gt,dt=Xt)},setOp:function(Tt,gt,Xt){(mt!==Tt||Bt!==gt||et!==Xt)&&(i.stencilOp(Tt,gt,Xt),mt=Tt,Bt=gt,et=Xt)},setLocked:function(Tt){N=Tt},setClear:function(Tt){Ht!==Tt&&(i.clearStencil(Tt),Ht=Tt)},reset:function(){N=!1,Z=null,tt=null,it=null,dt=null,mt=null,Bt=null,et=null,Ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},m=new WeakMap,M=[],w=null,g=!1,d=null,x=null,T=null,b=null,y=null,_=null,p=null,v=new kt(0,0,0),S=0,A=!1,E=null,P=null,I=null,D=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=V>=2);let Y=null,nt={},pt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),J=new fe().fromArray(pt),ft=new fe().fromArray(Lt);function yt(N,Z,tt,it){let dt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<tt;Bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(Z+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return mt}let wt={};wt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(ur),xe(!1),Zn(qc),ut(i.CULL_FACE),be(Ns);function ut(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Me(N,Z){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[N]===Z?!1:(i.bindFramebuffer(N,Z),f[N]=Z,!0)}function Ct(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function ie(N,Z){let tt=M,it=!1;if(N){tt=m.get(Z),tt===void 0&&(tt=[],m.set(Z,tt));let dt=N.textures;if(tt.length!==dt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Bt=dt.length;mt<Bt;mt++)tt[mt]=i.COLOR_ATTACHMENT0+mt;tt.length=dt.length,it=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,it=!0);it&&i.drawBuffers(tt)}function ce(N){return w!==N?(i.useProgram(N),w=N,!0):!1}let $t={[Us]:i.FUNC_ADD,[Uf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};$t[Of]=i.MIN,$t[Bf]=i.MAX;let He={[kf]:i.ZERO,[zf]:i.ONE,[Gf]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[Yf]:i.SRC_ALPHA_SATURATE,[Xf]:i.DST_COLOR,[Hf]:i.DST_ALPHA,[Vf]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[qf]:i.ONE_MINUS_DST_COLOR,[Wf]:i.ONE_MINUS_DST_ALPHA,[Zf]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function be(N,Z,tt,it,dt,mt,Bt,et,Ht,Tt){if(N===Ns){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),N!==Nf){if(N!==d||Tt!==A){if((x!==Us||y!==Us)&&(i.blendEquation(i.FUNC_ADD),x=Us,y=Us),Tt)switch(N){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",N);break}else switch(N){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",N);break}T=null,b=null,_=null,p=null,v.set(0,0,0),S=0,d=N,A=Tt}return}dt=dt||Z,mt=mt||tt,Bt=Bt||it,(Z!==x||dt!==y)&&(i.blendEquationSeparate($t[Z],$t[dt]),x=Z,y=dt),(tt!==T||it!==b||mt!==_||Bt!==p)&&(i.blendFuncSeparate(He[tt],He[it],He[mt],He[Bt]),T=tt,b=it,_=mt,p=Bt),(et.equals(v)===!1||Ht!==S)&&(i.blendColor(et.r,et.g,et.b,Ht),v.copy(et),S=Ht),d=N,A=!1}function Un(N,Z){N.side===mn?Ft(i.CULL_FACE):ut(i.CULL_FACE);let tt=N.side===Ke;Z&&(tt=!tt),xe(tt),N.blending===Sr&&N.transparent===!1?be(Ns):be(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let it=N.stencilWrite;a.setTest(it),it&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),bn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(N){E!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),E=N)}function Zn(N){N!==Pf?(ut(i.CULL_FACE),N!==P&&(N===qc?i.cullFace(i.BACK):N===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),P=N}function We(N){N!==I&&(F&&i.lineWidth(N),I=N)}function bn(N,Z,tt){N?(ut(i.POLYGON_OFFSET_FILL),(D!==Z||U!==tt)&&(D=Z,U=tt,o.getReversed()&&(Z=-Z,tt=-tt),i.polygonOffset(Z,tt))):Ft(i.POLYGON_OFFSET_FILL)}function Fn(N){N?ut(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function On(N){N===void 0&&(N=i.TEXTURE0+z-1),Y!==N&&(i.activeTexture(N),Y=N)}function k(N,Z,tt){tt===void 0&&(Y===null?tt=i.TEXTURE0+z-1:tt=Y);let it=nt[tt];it===void 0&&(it={type:void 0,texture:void 0},nt[tt]=it),(it.type!==N||it.texture!==Z)&&(Y!==tt&&(i.activeTexture(tt),Y=tt),i.bindTexture(N,Z||wt[N]),it.type=N,it.texture=Z)}function Bn(){let N=nt[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function at(){try{i.texSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function De(){try{i.texSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function L(){try{i.texStorage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Q(){try{i.texImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function j(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function rt(N,Z){u[N]!==Z&&(i.pixelStorei(N,Z),u[N]=Z)}function lt(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function K(N){ft.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ft.copy(N))}function $(N,Z){let tt=c.get(Z);tt===void 0&&(tt=new WeakMap,c.set(Z,tt));let it=tt.get(N);it===void 0&&(it=i.getUniformBlockIndex(Z,N.name),i.uniformBlockBinding(Z,it,it),tt.set(N,it))}function ot(N,Z,tt){let dt=c.get(Z).get(N);l[dt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,tt),l[dt]=tt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,nt={},f={},l={},m=new WeakMap,M=[],w=null,g=!1,d=null,x=null,T=null,b=null,y=null,_=null,p=null,v=new kt(0,0,0),S=0,A=!1,E=null,P=null,I=null,D=null,U=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ft,bindFramebuffer:Me,getBoundFramebuffer:Ct,drawBuffers:ie,useProgram:ce,setBlending:be,setMaterial:Un,setFlipSided:xe,setCullFace:Zn,setLineWidth:We,setPolygonOffset:bn,setScissorTest:Fn,activeTexture:On,bindTexture:k,unbindTexture:Bn,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:H,texImage3D:Q,pixelStorei:rt,getParameter:j,updateUBOMapping:$,uniformBlockBinding:ot,texStorage2D:L,texStorage3D:R,texSubImage2D:at,texSubImage3D:De,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Vt,scissor:lt,viewport:K,reset:vt}}function Sy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u=new Set,f,m=new WeakMap,M=new Set,w=new FinalizationRegistry(L=>M.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,R){return g?new OffscreenCanvas(L,R):jr("canvas")}function x(L,R,H){let Q=1,j=Vt(L);if((j.width>H||j.height>H)&&(Q=H/Math.max(j.width,j.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let rt=Math.floor(Q*j.width),lt=Math.floor(Q*j.height);f===void 0&&(f=d(rt,lt));let K=R?d(rt,lt):f;return K.width=rt,K.height=lt,K.getContext("2d").drawImage(L,0,0,rt,lt),Nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+lt+")."),K}else return"data"in L&&Nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function T(L){return L.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,R,H,Q,j,rt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let lt;Q&&(lt=t.get("EXT_texture_norm16"),lt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=R;if(R===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8),H===i.UNSIGNED_SHORT&&lt&&(K=lt.R16_EXT),H===i.SHORT&&lt&&(K=lt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),R===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8),H===i.UNSIGNED_SHORT&&lt&&(K=lt.RG16_EXT),H===i.SHORT&&lt&&(K=lt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),R===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),R===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),R===i.RGB&&(H===i.UNSIGNED_SHORT&&lt&&(K=lt.RGB16_EXT),H===i.SHORT&&lt&&(K=lt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),R===i.RGBA){let $=rt?$r:Qt.getTransfer(j);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=$===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&lt&&(K=lt.RGBA16_EXT),H===i.SHORT&&lt&&(K=lt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function p(L,R){let H;return L?R===null||R===si||R===Fs?H=i.DEPTH24_STENCIL8:R===In?H=i.DEPTH32F_STENCIL8:R===Tr&&(H=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===si||R===Fs?H=i.DEPTH_COMPONENT24:R===In?H=i.DEPTH_COMPONENT32F:R===Tr&&(H=i.DEPTH_COMPONENT16),H}function v(L,R){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==me&&L.minFilter!==Ue?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function S(L){let R=new WeakRef(L);n.get(L).__ref=R,M.add(R),w.register(L,R,R)}function A(L){let R=n.get(L).__ref;R!==void 0&&(M.delete(R),w.unregister(R))}function E(L){I(L.target)}function P(L){D(L.target)}function I(L){L.removeEventListener("dispose",E),A(L),z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function D(L){L.removeEventListener("dispose",P),A(L),V(L)}function U(){for(let L of M){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):I(R))}M.clear(),u.clear()}function z(L){let R=n.get(L);if(R.__webglInit===void 0)return;let H=L.source,Q=m.get(H);if(Q){let j=Q[R.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(L),Object.keys(Q).length===0&&m.delete(H)}n.remove(L)}function F(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let H=L.source,Q=m.get(H);delete Q[R.__cacheKey],o.memory.textures--}function V(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let H=L.depthTexture;if(H&&H.renderTarget===L&&I(H),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let rt=0;rt<R.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(R.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)i.deleteFramebuffer(R.__webglFramebuffer[j]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Q=L.textures;for(let j=0,rt=Q.length;j<rt;j++){let lt=n.get(Q[j]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(Q[j])}n.remove(L)}let G=0;function Y(){G=0}function nt(){return G}function pt(L){G=L}function Lt(){let L=G;return L>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function J(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function ft(L,R){let H=n.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let Q=L.image;if(Q===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(H,L,R);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+R)}function yt(L,R){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){be(H,L,R);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+R)}function wt(L,R){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){be(H,L,R);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+R)}function ut(L,R){let H=n.get(L);if(L.version>0&&H.__version!==L.version){Un(H,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+R)}let Ft={[Ki]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[fr]:i.MIRRORED_REPEAT},Me={[me]:i.NEAREST,[wr]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Ct={[id]:i.NEVER,[dh]:i.ALWAYS,[sd]:i.LESS,[uh]:i.LEQUAL,[rd]:i.EQUAL,[fh]:i.GEQUAL,[od]:i.GREATER,[ad]:i.NOTEQUAL};function ie(L,R){let H=R.magFilter,Q=R.minFilter;if(R.type===In&&R.format!==di&&R.format!==_i&&t.has("OES_texture_float_linear")===!1&&((H!==me||Q!==me&&Q!==wr)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=me,Q=Q!==me&&Q!==Ue&&R.mipmaps.length>0?wr:me),i.texParameteri(L,i.TEXTURE_WRAP_S,Ft[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ft[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ft[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Me[H]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Me[Q]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===me||R.minFilter!==To&&R.minFilter!==ki||R.type===In&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ce(L,R){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",E),S(R));let Q=R.source,j=m.get(Q);j===void 0&&(j={},m.set(Q,j));let rt=J(R);if(rt!==L.__cacheKey){j[rt]===void 0&&(j[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[rt].usedTimes++;let lt=j[L.__cacheKey];lt!==void 0&&(j[L.__cacheKey].usedTimes--,lt.usedTimes===0&&F(R)),L.__cacheKey=rt,L.__webglTexture=j[rt].texture}return H}function $t(L,R,H){return Math.floor(Math.floor(L/H)/R)}function He(L,R,H,Q){let rt=L.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,H,Q,R.data);else{rt.sort((vt,N)=>vt.start-N.start);let lt=0;for(let vt=1;vt<rt.length;vt++){let N=rt[lt],Z=rt[vt],tt=N.start+N.count,it=$t(Z.start,R.width,4),dt=$t(N.start,R.width,4);Z.start<=tt+1&&it===dt&&$t(Z.start+Z.count-1,R.width,4)===it?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++lt,rt[lt]=Z)}rt.length=lt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let vt=0,N=rt.length;vt<N;vt++){let Z=rt[vt],tt=Math.floor(Z.start/4),it=Math.ceil(Z.count/4),dt=tt%R.width,mt=Math.floor(tt/R.width),Bt=it,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,dt,mt,Bt,et,H,Q,R.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function be(L,R,H){let Q=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Q=i.TEXTURE_3D);let j=ce(L,R),rt=R.source;e.bindTexture(Q,L.__webglTexture,i.TEXTURE0+H);let lt=n.get(rt);if(rt.version!==lt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let et=Qt.getPrimaries(Qt.workingColorSpace),Ht=R.colorSpace===ri?null:Qt.getPrimaries(R.colorSpace),Tt=R.colorSpace===ri||et===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let $=x(R.image,!1,s.maxTextureSize);$=Ot(R,$);let ot=r.convert(R.format,R.colorSpace),vt=r.convert(R.type),N=_(R.internalFormat,ot,vt,R.normalized,R.colorSpace,R.isVideoTexture);ie(Q,R);let Z,tt=R.mipmaps,it=R.isVideoTexture!==!0,dt=lt.__version===void 0||j===!0,mt=rt.dataReady,Bt=v(R,$);if(R.isDepthTexture)N=p(R.format===_i,R.type),dt&&(it?e.texStorage2D(i.TEXTURE_2D,1,N,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,N,$.width,$.height,0,ot,vt,null));else if(R.isDataTexture)if(tt.length>0){it&&dt&&e.texStorage2D(i.TEXTURE_2D,Bt,N,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)Z=tt[et],it?mt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Z.width,Z.height,ot,vt,Z.data):e.texImage2D(i.TEXTURE_2D,et,N,Z.width,Z.height,0,ot,vt,Z.data);R.generateMipmaps=!1}else it?(dt&&e.texStorage2D(i.TEXTURE_2D,Bt,N,$.width,$.height),mt&&He(R,$,ot,vt)):e.texImage2D(i.TEXTURE_2D,0,N,$.width,$.height,0,ot,vt,$.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){it&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,N,tt[0].width,tt[0].height,$.depth);for(let et=0,Ht=tt.length;et<Ht;et++)if(Z=tt[et],R.format!==un)if(ot!==null)if(it){if(mt)if(R.layerUpdates.size>0){let Tt=Mh(Z.width,Z.height,R.format,R.type);for(let gt of R.layerUpdates){let Xt=Z.data.subarray(gt*Tt/Z.data.BYTES_PER_ELEMENT,(gt+1)*Tt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,gt,Z.width,Z.height,1,ot,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Z.width,Z.height,$.depth,ot,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,N,Z.width,Z.height,$.depth,0,Z.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Z.width,Z.height,$.depth,ot,vt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,N,Z.width,Z.height,$.depth,0,ot,vt,Z.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{it&&dt&&e.texStorage2D(i.TEXTURE_2D,Bt,N,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)Z=tt[et],R.format!==un?ot!==null?it?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Z.width,Z.height,ot,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,et,N,Z.width,Z.height,0,Z.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?mt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Z.width,Z.height,ot,vt,Z.data):e.texImage2D(i.TEXTURE_2D,et,N,Z.width,Z.height,0,ot,vt,Z.data)}else if(R.isDataArrayTexture)if(it){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,N,$.width,$.height,$.depth),mt)if(R.layerUpdates.size>0){let et=Mh($.width,$.height,R.format,R.type);for(let Ht of R.layerUpdates){let Tt=$.data.subarray(Ht*et/$.data.BYTES_PER_ELEMENT,(Ht+1)*et/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,$.width,$.height,1,ot,vt,Tt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ot,vt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,$.width,$.height,$.depth,0,ot,vt,$.data);else if(R.isData3DTexture)it?(dt&&e.texStorage3D(i.TEXTURE_3D,Bt,N,$.width,$.height,$.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ot,vt,$.data)):e.texImage3D(i.TEXTURE_3D,0,N,$.width,$.height,$.depth,0,ot,vt,$.data);else if(R.isFramebufferTexture){if(dt)if(it)e.texStorage2D(i.TEXTURE_2D,Bt,N,$.width,$.height);else{let et=$.width,Ht=$.height;for(let Tt=0;Tt<Bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,N,et,Ht,0,ot,vt,null),et>>=1,Ht>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==et){et.appendChild($),u.add(R),et.onpaint=Xt=>{let Re=Xt.changedElements;for(let Jn of u)Re.includes(Jn.image)&&(Jn.needsUpdate=!0)},et.requestPaint();return}let Ht;try{Ht=et.getElementImageDefaultSize($)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;et.requestPaint();return}let Tt=Math.ceil(Ht.width),gt=Math.ceil(Ht.height);if(Tt===0||gt===0)return;(dt||L.__width!==Tt||L.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Tt,L.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Tt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&dt){let et=Vt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,N,et.width,et.height)}for(let et=0,Ht=tt.length;et<Ht;et++)Z=tt[et],it?mt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ot,vt,Z):e.texImage2D(i.TEXTURE_2D,et,N,ot,vt,Z);R.generateMipmaps=!1}else if(it){if(dt){let et=Vt($);e.texStorage2D(i.TEXTURE_2D,Bt,N,et.width,et.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,vt,$)}else e.texImage2D(i.TEXTURE_2D,0,N,ot,vt,$);T(R)&&R.mipmapsAutoUpdate===!0&&b(Q),lt.__version=rt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Un(L,R,H){if(R.image.length!==6)return;let Q=ce(L,R),j=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let rt=n.get(j);if(j.version!==rt.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);let lt=Qt.getPrimaries(Qt.workingColorSpace),K=R.colorSpace===ri?null:Qt.getPrimaries(R.colorSpace),$=R.colorSpace===ri||lt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ot=R.isCompressedTexture||R.image[0].isCompressedTexture,vt=R.image[0]&&R.image[0].isDataTexture,N=[];for(let gt=0;gt<6;gt++)!ot&&!vt?N[gt]=x(R.image[gt],!0,s.maxCubemapSize):N[gt]=vt?R.image[gt].image:R.image[gt],N[gt]=Ot(R,N[gt]);let Z=N[0],tt=r.convert(R.format,R.colorSpace),it=r.convert(R.type),dt=_(R.internalFormat,tt,it,R.normalized,R.colorSpace),mt=R.isVideoTexture!==!0,Bt=rt.__version===void 0||Q===!0,et=j.dataReady,Ht=v(R,Z);ie(i.TEXTURE_CUBE_MAP,R);let Tt;if(R.isDepthTexture){if(dt=p(R.format===_i,R.type),Bt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,Z.width,Z.height,0,tt,it,null)}else if(ot){mt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,dt,Z.width,Z.height);for(let gt=0;gt<6;gt++){Tt=N[gt].mipmaps;for(let Xt=0;Xt<Tt.length;Xt++){let Re=Tt[Xt];R.format!==un?tt!==null?mt?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Re.width,Re.height,tt,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,dt,Re.width,Re.height,0,Re.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Re.width,Re.height,tt,it,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,dt,Re.width,Re.height,0,tt,it,Re.data)}}}else{if(Tt=R.mipmaps,mt&&Bt){Tt.length>0&&Ht++;let gt=Vt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(vt){mt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,N[gt].width,N[gt].height,tt,it,N[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,N[gt].width,N[gt].height,0,tt,it,N[gt].data);for(let Xt=0;Xt<Tt.length;Xt++){let Jn=Tt[Xt].image[gt].image;mt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,Jn.width,Jn.height,tt,it,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,dt,Jn.width,Jn.height,0,tt,it,Jn.data)}}else{mt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,tt,it,N[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,tt,it,N[gt]);for(let Xt=0;Xt<Tt.length;Xt++){let Re=Tt[Xt];mt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,tt,it,Re.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,dt,tt,it,Re.image[gt])}}}T(R)&&R.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),rt.__version=j.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function xe(L,R,H,Q,j,rt){let lt=r.convert(H.format,H.colorSpace),K=r.convert(H.type),$=_(H.internalFormat,lt,K,H.normalized,H.colorSpace),ot=n.get(R),vt=n.get(H);if(vt.__renderTarget=R,!ot.__hasExternalTextures){let N=Math.max(1,R.width>>rt),Z=Math.max(1,R.height>>rt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,$,N,Z,R.depth,0,lt,K,null):e.texImage2D(j,rt,$,N,Z,0,lt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),at(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,j,vt.__webglTexture,0,ye(R)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,j,vt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(L,R,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let Q=R.depthTexture,j=Q&&Q.isDepthTexture?Q.type:null,rt=p(R.stencilBuffer,j),lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(R),rt,R.width,R.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(R),rt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,rt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,L)}else{let Q=R.textures;for(let j=0;j<Q.length;j++){let rt=Q[j],lt=r.convert(rt.format,rt.colorSpace),K=r.convert(rt.type),$=_(rt.internalFormat,lt,K,rt.normalized,rt.colorSpace);at(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(R),$,R.width,R.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(R),$,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,$,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(L,R,H){let Q=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(R.depthTexture);j.__renderTarget=R;let rt=Q?R.depthTexture.image[0]:R.depthTexture.image;(!j.__webglTexture||rt.width!==R.width||rt.height!==R.height)&&(rt.width=R.width,rt.height=R.height,R.depthTexture.needsUpdate=!0),Q?ut(R.depthTexture,0):ft(R.depthTexture,0);let lt=j.__webglTexture,K=ye(R),$=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ot=R.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===di)at(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,$,lt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ot,$,lt,0);else if(R.depthTexture.format===_i)at(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,$,lt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ot,$,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(L){let R=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Q){let j=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Q.removeEventListener("dispose",j)};Q.addEventListener("dispose",j),R.__depthDisposeCallback=j}R.__boundDepthTexture=Q}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(H)for(let Q=0;Q<6;Q++)We(R.__webglFramebuffer[Q],L,Q);else L.texture.mipmaps.length>0?We(R.__webglFramebuffer[0],L,0):We(R.__webglFramebuffer,L,0);else if(H){R.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Q]),R.__webglDepthbuffer[Q]===void 0)R.__webglDepthbuffer[Q]=i.createRenderbuffer(),Zn(R.__webglDepthbuffer[Q],L,!1);else{let j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Zn(R.__webglDepthbuffer,L,!1);else{let j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(L,R,H){let Q=n.get(L);R!==void 0&&xe(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&bn(L)}function On(L){let R=L.texture,H=n.get(L),Q=n.get(R);L.addEventListener("dispose",P),S(L);let j=L.textures,rt=L.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=R.version,o.memory.textures++),rt){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(R.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let $=0;$<R.mipmaps.length;$++)H.__webglFramebuffer[K][$]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(R.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<R.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(lt)for(let K=0,$=j.length;K<$;K++){let ot=n.get(j[K]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&at(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let $=j[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ot=r.convert($.format,$.colorSpace),vt=r.convert($.type),N=_($.internalFormat,ot,vt,$.normalized,$.colorSpace,L.isXRRenderTarget===!0),Z=ye(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ie(i.TEXTURE_CUBE_MAP,R);for(let K=0;K<6;K++)if(R.mipmaps.length>0)for(let $=0;$<R.mipmaps.length;$++)xe(H.__webglFramebuffer[K][$],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else xe(H.__webglFramebuffer[K],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(R)?b(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let K=0,$=j.length;K<$;K++){let ot=j[K],vt=n.get(ot),N=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(N=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,vt.__webglTexture),ie(N,ot),xe(H.__webglFramebuffer,L,ot,i.COLOR_ATTACHMENT0+K,N,0),T(ot)&&b(N)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,Q.__webglTexture),ie(K,R),R.mipmaps.length>0)for(let $=0;$<R.mipmaps.length;$++)xe(H.__webglFramebuffer[$],L,R,i.COLOR_ATTACHMENT0,K,$);else xe(H.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,K,0);T(R)?b(K):R.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&bn(L)}function k(L){let R=L.textures;for(let H=0,Q=R.length;H<Q;H++){let j=R[H];if(T(j)&&j.mipmapsAutoUpdate===!0){let rt=y(L),lt=n.get(j).__webglTexture;e.bindTexture(rt,lt),b(rt),e.unbindTexture()}}}let Bn=[];function _e(L){if(L.samples>0){if(at(L)===!1){let R=L.textures,H=L.width,Q=L.height,j=i.COLOR_BUFFER_BIT,rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(L),K=R.length>1;if(K)for(let ot=0;ot<R.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ot=0;ot<R.length;ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let vt=n.get(R[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,j,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+ot),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Bn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ot=0;ot<R.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let vt=n.get(R[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ye(L){return Math.min(s.maxSamples,L.samples)}function at(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function De(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Ot(L,R){let H=L.colorSpace,Q=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Kr&&H!==ri&&(Qt.getTransfer(H)===ae?(Q!==un||j!==gn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",H)),R}function Vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=Y,this.getTextureUnits=nt,this.setTextureUnits=pt,this.setTexture2D=ft,this.setTexture2DArray=yt,this.setTexture3D=wt,this.setTextureCube=ut,this.rebindTextures=Fn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=at,this.dispose=U}function wy(i,t){function e(n,s=ri){let r,o=Qt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===oh)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===un)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Ro||n===Co)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===Io||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Ul||n===Po||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Wn({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,M=null,w=typeof XRWebGLBinding<"u",g=new Ph,d={},x=e.getContextAttributes(),T=null,b=null,y=[],_=[],p=new At,v=null,S=null,A=new rn;A.viewport=new fe;let E=new rn;E.viewport=new fe;let P=[A,E],I=new $a,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=y[J];return ft===void 0&&(ft=new yr,y[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=y[J];return ft===void 0&&(ft=new yr,y[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=y[J];return ft===void 0&&(ft=new yr,y[J]=ft),ft.getHandSpace()};function z(J){let ft=_.indexOf(J.inputSource);if(ft===-1)return;let yt=y[ft];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||o),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let J=0;J<y.length;J++){let ft=_[J];ft!==null&&(_[J]=null,y[J].disconnect(ft))}D=null,U=null,g.reset();for(let J in d)delete d[J];if(t.setRenderTarget(T),m=null,f=null,u=null,s=null,b=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),S!==null){let J=S.camera;J.fov=S.fov,J.zoom=S.zoom,J.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,wt=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=x.stencil?_i:di,wt=x.stencil?Fs:si);let Ft={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Rn(f.textureWidth,f.textureHeight,{format:un,type:gn,depthTexture:new Fi(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Rn(m.framebufferWidth,m.framebufferHeight,{format:un,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(J){for(let ft=0;ft<J.removed.length;ft++){let yt=J.removed[ft],wt=_.indexOf(yt);wt>=0&&(_[wt]=null,y[wt].disconnect(yt))}for(let ft=0;ft<J.added.length;ft++){let yt=J.added[ft],wt=_.indexOf(yt);if(wt===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=_.length){_.push(yt),wt=Ft;break}else if(_[Ft]===null){_[Ft]=yt,wt=Ft;break}if(wt===-1)break}let ut=y[wt];ut&&ut.connect(yt)}}function G(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,yt=J.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),I.near=E.near=A.near=ft,I.far=E.far=A.far=yt,(D!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=J.layers.mask|6,A.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let wt=J.parent,ut=I.cameras;G(I,wt);for(let Ft=0;Ft<ut.length;Ft++)G(ut[Ft],wt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),S===null&&J.isPerspectiveCamera&&(S={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,I,wt)};function Y(J,ft,yt){yt===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=gr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return d[J]};let nt=null;function pt(J,ft){if(h=ft.getViewerPose(c||o),M=ft,h!==null){let yt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let wt=!1;yt.length!==I.cameras.length&&(I.cameras.length=0,wt=!0);for(let Ct=0;Ct<yt.length;Ct++){let ie=yt[Ct],ce=null;if(m!==null)ce=m.getViewport(ie);else{let He=u.getViewSubImage(f,ie);ce=He.viewport,Ct===0&&(t.setRenderTargetTextures(b,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(b))}let $t=P[Ct];$t===void 0&&($t=new rn,$t.layers.enable(Ct),$t.viewport=new fe,P[Ct]=$t),$t.matrix.fromArray(ie.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ie.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ce.x,ce.y,ce.width,ce.height),Ct===0&&(I.matrix.copy($t.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),wt===!0&&I.cameras.push($t)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let Ct=u.getDepthInformation(yt[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,s.renderState)}if(ut&&ut.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let Ct=0;Ct<yt.length;Ct++){let ie=yt[Ct].camera;if(ie){let ce=d[ie];ce||(ce=new ao,d[ie]=ce);let $t=u.getCameraImage(ie);ce.sourceTexture=$t}}}}for(let yt=0;yt<y.length;yt++){let wt=_[yt],ut=y[yt];wt!==null&&ut!==void 0&&ut.update(wt,ft,c||o)}nt&&nt(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),M=null}let Lt=new zd;Lt.setAnimationLoop(pt),this.setAnimationLoop=function(J){nt=J},this.dispose=function(){}}},Ey=new ee,Kd=new Gt;Kd.set(-1,0,0,0,1,0,0,0,1);function Ry(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,_h(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,T,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,b)):d.isMeshMatcapMaterial?(r(g,d),M(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),w(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,x,T):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Ke&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Ke&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),T=x.envMap,b=x.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kd),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,T){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=T*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function M(g,d){d.matcap&&(g.matcap.value=d.matcap)}function w(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,t,e,n){let s={},r={};function o(x,T){let b=T.program;n.uniformBlockBinding(x,b,s[x.id])}function a(x,T){let b=s[x.id];b===void 0&&(M(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",g));let y=T.program;n.updateUBOMapping(x,y);let _=t.render.frame;r[x.id]!==_&&(c(x),r[x.id]=_)}function l(x){let T=i.createBuffer(),b=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,y),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){let T=s[x.id],b=x.uniforms,y=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,p=b.length;_<p;_++){let v=b[_];if(Array.isArray(v))for(let S=0,A=v.length;S<A;S++)h(v[S],_,S,y);else h(v,_,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,T,b,y){if(f(x,T,b,y)===!0){let _=x.__offset,p=x.value;if(Array.isArray(p)){let v=0;for(let S=0;S<p.length;S++){let A=p[S],E=w(A,!0);u(A,x.__data,v),v+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function u(x,T,b){typeof x=="number"||typeof x=="boolean"?T[b]=x:x.isMatrix3?(T[b]=x.elements[0],T[b+1]=x.elements[1],T[b+2]=x.elements[2],T[b+3]=0,T[b+4]=x.elements[3],T[b+5]=x.elements[4],T[b+6]=x.elements[5],T[b+7]=0,T[b+8]=x.elements[6],T[b+9]=x.elements[7],T[b+10]=x.elements[8],T[b+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-b),b):x.toArray(T,b)}function f(x,T,b,y){let _=x.value,p=T+"_"+b;if(Array.isArray(_)){y[p]===void 0&&(y[p]=[]);let v=y[p],S=!1;for(let A=0;A<_.length;A++)m(_[A],v,A)===!0&&(S=!0);return S}return m(_,y,p)}function m(x,T,b){if(T[b]===void 0)return typeof x=="number"||typeof x=="boolean"?T[b]=x:ArrayBuffer.isView(x)?T[b]=x.slice():T[b]=x.clone(),!0;{let y=T[b];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return T[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function M(x){let T=x.uniforms,b=0,y=16;for(let p=0,v=T.length;p<v;p++){let S=Array.isArray(T[p])?T[p]:[T[p]];for(let A=0,E=S.length;A<E;A++){let P=S[A],I=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(T[p])||Array.isArray(P.value),U=b;for(let F=0,V=I.length;F<V;F++){let G=I[F],Y=w(G,D),nt=b%y,pt=nt%Y.boundary,Lt=nt+pt;b+=pt,Lt!==0&&y-Lt<Y.storage&&(b+=y-Lt),F===0&&(U=b),b+=Y.storage}let z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((b-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let _=b%y;return _>0&&(b+=y-_),x.__size=b,x.__cache={},this}function w(x,T){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(x){let T=x.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:d}}var Iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function Py(){return yi===null&&(yi=new Cs(Iy,16,16,cs,Pn),yi.name="DFG_LUT",yi.minFilter=Ue,yi.magFilter=Ue,yi.wrapS=Gn,yi.wrapT=Gn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Gl=class{constructor(t={}){let{canvas:e=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=gn}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=o;let w=m,g=new Set([ol,rl,sl]),d=new Set([gn,si,Tr,Fs,el,nl]),x=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,_=null,p=[],v=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,P=null,I=null,D=null,U=null;this._outputColorSpace=Xe;let z=0,F=0,V=null,G=-1,Y=null,nt=new fe,pt=new fe,Lt=null,J=new kt(0),ft=0,yt=e.width,wt=e.height,ut=1,Ft=null,Me=null,Ct=new fe(0,0,yt,wt),ie=new fe(0,0,yt,wt),ce=!1,$t=new Qi,He=new Fa,be=!1,Un=!1,xe=new ee,Zn=new B,We=new fe,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fn=!1;function On(){return V===null?ut:1}let k=n;function Bn(C,O){return e.getContext(C,O)}let _e,ye,at,De,Ot,Vt,L,R,H,Q,j,rt,lt,K,$,ot,vt,N,Z,tt,it,dt,mt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),k===null){let O="webgl2";if(k=Bn(O,C),k===null)throw Bn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(C){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt("WebGLRenderer: "+C.message),C}function Bt(){_e=new Vx(k),_e.init(),it=new wy(k,_e),ye=new Px(k,_e,t,it),at=new by(k,_e),ye.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),I=k.createFramebuffer(),D=k.createFramebuffer(),U=k.createFramebuffer(),De=new Xx(k),Ot=new ly,Vt=new Sy(k,_e,at,Ot,ye,it,De),L=new Gx(A),R=new Wm(k),dt=new Cx(k,R),H=new Hx(k,R,De,dt),Q=new Yx(k,H,R,dt,De),N=new qx(k,ye,Vt),$=new Lx(Ot),j=new ay(A,L,_e,ye,dt,$),rt=new Ry(A,Ot),lt=new hy,K=new gy(_e),vt=new Rx(A,L,at,Q,M,l),ot=new My(A,Q,ye),mt=new Cy(k,De,ye,at),Z=new Ix(k,_e,De),tt=new Wx(k,_e,De),De.programs=j.programs,A.capabilities=ye,A.extensions=_e,A.properties=Ot,A.renderLists=lt,A.shadowMap=ot,A.state=at,A.info=De}w!==gn&&(S=new Jx(w,e.width,e.height,a,s,r));let et=new Lh(A,k);this.xr=et,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=_e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(C){C===void 0||C===ut||(ut=C,this.setSize(yt,wt,!1))},this.getSize=function(C){return C.set(yt,wt)},this.setSize=function(C,O,q=!0){if(et.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=C,wt=O,e.width=Math.floor(C*ut),e.height=Math.floor(O*ut),q===!0&&(e.style.width=C+"px",e.style.height=O+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(yt*ut,wt*ut).floor()},this.setDrawingBufferSize=function(C,O,q){yt=C,wt=O,ut=q,e.width=Math.floor(C*q),e.height=Math.floor(O*q),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(w===gn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(nt)},this.getViewport=function(C){return C.copy(Ct)},this.setViewport=function(C,O,q,W){C.isVector4?Ct.set(C.x,C.y,C.z,C.w):Ct.set(C,O,q,W),at.viewport(nt.copy(Ct).multiplyScalar(On()).round())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,O,q,W){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,O,q,W),at.scissor(pt.copy(ie).multiplyScalar(On()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){at.setScissorTest(ce=C)},this.setOpaqueSort=function(C){Ft=C},this.setTransparentSort=function(C){Me=C},this.getClearColor=function(C){return C.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,q=!0){let W=0;if(C){let X=!1;if(V!==null){let ct=V.texture.format;X=g.has(ct)}if(X){let ct=V.texture.type,Mt=d.has(ct),ht=vt.getClearColor(),_t=vt.getClearAlpha(),It=ht.r,zt=ht.g,jt=ht.b;Mt?(x[0]=It,x[1]=zt,x[2]=jt,x[3]=_t,k.clearBufferuiv(k.COLOR,0,x)):(T[0]=It,T[1]=zt,T[2]=jt,T[3]=_t,k.clearBufferiv(k.COLOR,0,T))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),S!==null&&S.dispose(),vt.dispose(),lt.dispose(),K.dispose(),Vt.dispose(),Ot.dispose(),L.dispose(),Q.dispose(),H.dispose(),dt.dispose(),mt.dispose(),j.dispose(),et.dispose(),et.removeEventListener("sessionstart",Nu),et.removeEventListener("sessionend",Uu),_s.stop()};function Ht(C){C.preventDefault(),mh("WebGLRenderer: Context Lost."),E=!0}function Tt(){mh("WebGLRenderer: Context Restored."),E=!1;let C=De.autoReset,O=ot.enabled,q=ot.autoUpdate,W=ot.needsUpdate,X=ot.type;Bt(),De.autoReset=C,ot.enabled=O,ot.autoUpdate=q,ot.needsUpdate=W,ot.type=X}function gt(C){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Xt(C){let O=C.target;O.removeEventListener("dispose",Xt),Re(O)}function Re(C){Jn(C),Ot.remove(C)}function Jn(C){let O=Ot.get(C).programs;O!==void 0&&(O.forEach(function(q){j.releaseProgram(q)}),(C.isShaderMaterial||C.isNodeMaterial)&&j.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,q,W,X,ct){O===null&&(O=bn);let Mt=X.isMesh&&X.matrixWorld.determinantAffine()<0,ht=Rp(C,O,q,W,X);at.setMaterial(W,Mt);let _t=q.index,It=1;if(W.wireframe===!0){if(_t=H.getWireframeAttribute(q),_t===void 0)return;It=2}let zt=q.drawRange,jt=q.attributes.position,St=zt.start*It,Zt=(zt.start+zt.count)*It;ct!==null&&(St=Math.max(St,ct.start*It),Zt=Math.min(Zt,(ct.start+ct.count)*It)),_t!==null?(St=Math.max(St,0),Zt=Math.min(Zt,_t.count)):jt!=null&&(St=Math.max(St,0),Zt=Math.min(Zt,jt.count));let Se=Zt-St;if(Se<0||Se===1/0)return;dt.setup(X,W,ht,q,_t);let ue,he=Z;if(_t!==null&&(ue=R.get(_t),he=tt,he.setIndex(ue)),X.isMesh)W.wireframe===!0?(at.setLineWidth(W.wireframeLinewidth*On()),he.setMode(k.LINES)):he.setMode(k.TRIANGLES);else if(X.isLine){let tn=W.linewidth;tn===void 0&&(tn=1),at.setLineWidth(tn*On()),X.isLineSegments?he.setMode(k.LINES):X.isLineLoop?he.setMode(k.LINE_LOOP):he.setMode(k.LINE_STRIP)}else X.isPoints?he.setMode(k.POINTS):X.isSprite&&he.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let tn=X._multiDrawStarts,bt=X._multiDrawCounts,cn=X._multiDrawCount,se=_t?R.get(_t).bytesPerElement:1,ys=Ot.get(W).currentProgram.getUniforms();for(let en=0;en<cn;en++)ys.setValue(k,"_gl_DrawID",en),he.render(tn[en]/se,bt[en])}else if(X.isInstancedMesh)he.renderInstances(St,Se,X.count);else if(q.isInstancedBufferGeometry){let tn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,bt=Math.min(q.instanceCount,tn);he.renderInstances(St,Se,bt)}else he.render(St,Se)};function Du(C,O,q,W){P!==null&&C.isNodeMaterial&&P.setObject(W,C),be===!0&&$.setState(C,q,!1),C.transparent===!0&&C.side===mn&&C.forceSinglePass===!1?(C.side=Ke,C.needsUpdate=!0,kr(C,O,W),C.side=as,C.needsUpdate=!0,kr(C,O,W),C.side=mn):kr(C,O,W)}this.compile=function(C,O,q=null){q===null&&(q=C),P!==null&&P.renderStart(C,O,q),_=K.get(q),_.init(O),v.push(_),q.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),C!==q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(),P!==null&&P.updateLights(_.state.lightsArray),Un=this.localClippingEnabled,be=$.init(this.clippingPlanes,Un),be===!0&&$.setGlobalState(this.clippingPlanes,O),P!==null&&ot.render(_.state.shadowsArray,q,O);let W=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ct=X.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){let ht=ct[Mt];Du(ht,q,O,X),W.add(ht)}else Du(ct,q,O,X),W.add(ct)}),_=v.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(C,O,q=null){let W=this.compile(C,O,q);return new Promise(X=>{function ct(){if(W.forEach(function(Mt){let _t=Ot.get(Mt).currentProgram;(_t===void 0||_t.isReady())&&W.delete(Mt)}),W.size===0){X(C);return}setTimeout(ct,10)}_e.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let cc=null;function Ap(C){cc&&cc(C)}function Nu(){_s.stop()}function Uu(){_s.start()}let _s=new zd;_s.setAnimationLoop(Ap),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(C){cc=C,et.setAnimationLoop(C),C===null?_s.stop():_s.start()},et.addEventListener("sessionstart",Nu),et.addEventListener("sessionend",Uu),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(C,O);let q=et.enabled===!0&&et.isPresenting===!0,W=S!==null&&(V===null||q)&&S.begin(A,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(O),O=et.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,O,V),_=K.get(C,v.length),_.init(O),_.state.textureUnits=Vt.getTextureUnits(),v.push(_),xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?He.setFromArrayCamera(O):$t.setFromProjectionMatrix(xe,Vn,O.reversedDepth),Un=this.localClippingEnabled,be=$.init(this.clippingPlanes,Un),y=lt.get(C,p.length),y.init(),p.push(y),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Mt=A.xr.getDepthSensingMesh();Mt!==null&&hc(Mt,O,-1/0,A.sortObjects)}hc(C,O,0,A.sortObjects),y.finish(),P!==null&&P.updateLights(_.state.lightsArray),A.sortObjects===!0&&y.sort(Ft,Me),Fn=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Fn&&vt.addToRenderList(y,C),this.info.autoReset===!0&&this.info.reset(),be===!0&&$.beginShadows();let X=_.state.shadowsArray;if(ot.render(X,C,O),be===!0&&$.endShadows(),(W&&S.hasRenderPass())===!1){let Mt=y.opaque,ht=y.transmissive;if(_.setupLights(),O.isArrayCamera){let _t=O.cameras;if(ht.length>0)for(let It=0,zt=_t.length;It<zt;It++){let jt=_t[It];Ou(Mt,ht,C,jt)}Fn&&vt.render(C);for(let It=0,zt=_t.length;It<zt;It++){let jt=_t[It];Fu(y,C,jt,jt.viewport)}}else ht.length>0&&Ou(Mt,ht,C,O),Fn&&vt.render(C),Fu(y,C,O)}V!==null&&F===0&&(Vt.updateMultisampleRenderTarget(V),Vt.updateRenderTargetMipmap(V)),W&&S.end(A),C.isScene===!0&&C.onAfterRender(A,C,O),dt.resetDefaultState(),G=-1,Y=null,v.pop(),v.length>0?(_=v[v.length-1],Vt.setTextureUnits(_.state.textureUnits),be===!0&&$.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?y=p[p.length-1]:y=null,P!==null&&P.renderEnd()};function hc(C,O,q,W){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){let Mt=O.isArrayCamera?He:$t;if(!C.frustumCulled||C.intersectsFrustum(Mt)){W&&We.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xe);let ht=Q.update(C),_t=C.material;_t.visible&&y.push(C,ht,_t,q,We.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let Mt=O.isArrayCamera?He:$t;if(!C.frustumCulled||C.intersectsFrustum(Mt)){let ht=Q.update(C),_t=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),We.copy(C.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),We.copy(ht.boundingSphere.center)),We.applyMatrix4(C.matrixWorld).applyMatrix4(xe)),Array.isArray(_t)){let It=ht.groups;for(let zt=0,jt=It.length;zt<jt;zt++){let St=It[zt],Zt=_t[St.materialIndex];Zt&&Zt.visible&&y.push(C,ht,Zt,q,We.z,St,O)}}else _t.visible&&y.push(C,ht,_t,q,We.z,null,O)}}}let ct=C.children;for(let Mt=0,ht=ct.length;Mt<ht;Mt++)hc(ct[Mt],O,q,W)}function Fu(C,O,q,W){let{opaque:X,transmissive:ct,transparent:Mt}=C;_.setupLightsView(q),be===!0&&$.setGlobalState(A.clippingPlanes,q),W&&at.viewport(nt.copy(W)),X.length>0&&Ko(X,O,q),ct.length>0&&Ko(ct,O,q),Mt.length>0&&Ko(Mt,O,q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Ou(C,O,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let St=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new Rn(1,1,{generateMipmaps:!0,type:St?Pn:gn,minFilter:ki,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ct=_.state.transmissionRenderTarget[W.id],Mt=W.viewport||nt;ct.setSize(Mt.z*A.transmissionResolutionScale,Mt.w*A.transmissionResolutionScale);let ht=A.getRenderTarget(),_t=A.getActiveCubeFace(),It=A.getActiveMipmapLevel();A.setRenderTarget(ct),A.getClearColor(J),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),Fn&&vt.render(q);let zt=A.toneMapping;A.toneMapping=xi;let jt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),be===!0&&$.setGlobalState(A.clippingPlanes,W),Ko(C,q,W),Vt.updateMultisampleRenderTarget(ct),Vt.updateRenderTargetMipmap(ct),_e.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Zt=0,Se=O.length;Zt<Se;Zt++){let ue=O[Zt],{object:he,geometry:tn,material:bt,group:cn}=ue;if(bt.side===mn&&he.layers.test(W.layers)){let se=bt.side;bt.side=Ke,bt.needsUpdate=!0,Bu(he,q,W,tn,bt,cn),bt.side=se,bt.needsUpdate=!0,St=!0}}St===!0&&(Vt.updateMultisampleRenderTarget(ct),Vt.updateRenderTargetMipmap(ct))}A.setRenderTarget(ht,_t,It),A.setClearColor(J,ft),jt!==void 0&&(W.viewport=jt),A.toneMapping=zt}function Ko(C,O,q){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ct=C.length;X<ct;X++){let Mt=C[X],{object:ht,geometry:_t,group:It}=Mt,zt=Mt.material;zt.allowOverride===!0&&W!==null&&(zt=W),ht.layers.test(q.layers)&&Bu(ht,O,q,_t,zt,It)}}function Bu(C,O,q,W,X,ct){P!==null&&X.isNodeMaterial&&P.setObject(C,X),C.onBeforeRender(A,O,q,W,X,ct),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(A,O,q,W,C,ct),X.transparent===!0&&X.side===mn&&X.forceSinglePass===!1?(X.side=Ke,X.needsUpdate=!0,A.renderBufferDirect(q,O,W,X,C,ct),X.side=as,X.needsUpdate=!0,A.renderBufferDirect(q,O,W,X,C,ct),X.side=mn):A.renderBufferDirect(q,O,W,X,C,ct),C.onAfterRender(A,O,q,W,X,ct)}function ku(C){let O=0;for(let q of C)q.texture!==null&&O++;return O}function kr(C,O,q){O.isScene!==!0&&(O=bn);let W=Ot.get(C),X=_.state.lights,ct=_.state.shadowsArray,Mt=X.state.version,ht=j.getParameters(C,X.state,ct,O,q,_.state.lightProbeGridArray),_t=j.getProgramCacheKey(ht),It=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let zt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=L.get(C.envMap||W.environment,zt),W.envMapRotation=W.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,It===void 0&&(C.addEventListener("dispose",Xt),It=new Map,W.programs=It,W.programVariants=new Map);let jt=It.get(_t);if(jt!==void 0){if(W.currentProgram===jt&&W.lightsStateVersion===Mt)return Gu(C,ht),jt}else ht.uniforms=j.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,q,ht),C.onBeforeCompile(ht,A),jt=j.acquireProgram(ht,_t),It.set(_t,jt),W.uniforms=ht.uniforms;let St=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(St.clippingPlanes=$.uniform),Gu(C,ht),W.needsLights=Ip(C),W.lightsStateVersion=Mt,W.needsLights&&(St.ambientLightColor.value=X.state.ambient,St.sunLights.value=X.state.sun,St.sunLightShadows.value=X.state.sunShadow,St.directionalLights.value=X.state.directional,St.directionalLightShadows.value=X.state.directionalShadow,St.spotLights.value=X.state.spot,St.spotLightShadows.value=X.state.spotShadow,St.rectAreaLights.value=X.state.rectArea,St.ltc_1.value=X.state.rectAreaLTC1,St.ltc_2.value=X.state.rectAreaLTC2,St.pointLights.value=X.state.point,St.pointLightShadows.value=X.state.pointShadow,St.hemisphereLights.value=X.state.hemi,St.sunShadowMatrix.value=X.state.sunShadowMatrix,St.sunShadowCascade.value=X.state.sunShadowCascade,St.directionalShadowMatrix.value=X.state.directionalShadowMatrix,St.spotLightMatrix.value=X.state.spotLightMatrix,St.spotLightMap.value=X.state.spotLightMap,St.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=ku(_.state.lightProbeGridArray),W.currentProgram=jt,W.uniformsList=null,jt}function Ep(C,O,q,W,X){let ct=Ot.get(C),Mt=ct.currentProgram.id+","+W+","+X,ht=ct.programVariants.get(Mt);return ht===void 0?(ht=kr(C,O,q),ct.programVariants.set(Mt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=W,ct.toneMapping=X),ht}function zu(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Er.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Gu(C,O){let q=Ot.get(C);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Rp(C,O,q,W,X){O.isScene!==!0&&(O=bn),Vt.resetTextureUnits();let ct=O.fog,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,ht=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Qt.workingColorSpace,_t=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,It=L.get(W.envMap||Mt,_t),zt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,jt=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),St=!!q.morphAttributes.position,Zt=!!q.morphAttributes.normal,Se=!!q.morphAttributes.color,ue=xi;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ue=A.toneMapping);let he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tn=he!==void 0?he.length:0,bt=Ot.get(W),cn=_.state.lights;if(be===!0&&(Un===!0||C!==Y)){let pe=C===Y&&W.id===G;$.setState(W,C,pe)}let se=!1,ys=!1;W.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==cn.state.version||X.isBatchedMesh&&bt.batching===!1||!X.isBatchedMesh&&bt.batching===!0||X.isBatchedMesh&&bt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&bt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&bt.instancing===!1||!X.isInstancedMesh&&bt.instancing===!0||X.isSkinnedMesh&&bt.skinning===!1||!X.isSkinnedMesh&&bt.skinning===!0||X.isInstancedMesh&&bt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&bt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&bt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&bt.instancingMorph===!1&&X.morphTexture!==null||bt.envMap!==It||W.fog===!0&&bt.fog!==ct||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==$.numPlanes||bt.numIntersection!==$.numIntersection)||bt.vertexAlphas!==zt||bt.vertexTangents!==jt||bt.morphTargets!==St||bt.morphNormals!==Zt||bt.morphColors!==Se||bt.morphTargetsCount!==tn||bt.numLightProbeGrids!==ku(_.state.lightProbeGridArray)?se=!0:(bt.outputColorSpace!==ht||bt.toneMapping!==ue)&&(ys=!0):(se=!0,bt.__version=W.version);let en=bt.currentProgram;(se===!0||ys===!0)&&(en=ys===!0?Ep(W,O,X,ht,ue):kr(W,O,X),P&&W.isNodeMaterial&&P.onUpdateProgram(W,en,bt));let $o=!1,Wi=!1,vs=!1,ne=en.getUniforms(),Ge=bt.uniforms;if(at.useProgram(en.program)&&($o=!0,Wi=!0,vs=!0),W.id!==G&&(G=W.id,Wi=!0),$o||Y!==C){at.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ne.setValue(k,"projectionMatrix",C.projectionMatrix),ne.setValue(k,"viewMatrix",C.matrixWorldInverse);let Ne=ne.map.cameraPosition;Ne!==void 0&&Ne.setValue(k,Zn.setFromMatrixPosition(C.matrixWorld)),ye.logarithmicDepthBuffer&&ne.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ne.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,Wi=!0,vs=!0)}if(bt.needsLights&&(cn.state.sunShadowMap.length>0&&ne.setValue(k,"sunShadowMap",cn.state.sunShadowMap,Vt),cn.state.directionalShadowMap.length>0&&ne.setValue(k,"directionalShadowMap",cn.state.directionalShadowMap,Vt),cn.state.spotShadowMap.length>0&&ne.setValue(k,"spotShadowMap",cn.state.spotShadowMap,Vt),cn.state.pointShadowMap.length>0&&ne.setValue(k,"pointShadowMap",cn.state.pointShadowMap,Vt)),X.isSkinnedMesh){ne.setOptional(k,X,"bindMatrix"),ne.setOptional(k,X,"bindMatrixInverse");let pe=X.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ne.setValue(k,"boneTexture",pe.boneTexture,Vt))}X.isBatchedMesh&&(ne.setOptional(k,X,"batchingTexture"),ne.setValue(k,"batchingTexture",X._matricesTexture,Vt),ne.setOptional(k,X,"batchingIdTexture"),ne.setValue(k,"batchingIdTexture",X._indirectTexture,Vt),ne.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&ne.setValue(k,"batchingColorTexture",X._colorsTexture,Vt));let Kn=q.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&N.update(X,q,en),(Wi||bt.receiveShadow!==X.receiveShadow)&&(bt.receiveShadow=X.receiveShadow,ne.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Ge.envMapIntensity.value=O.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Py()),Wi){if(ne.setValue(k,"toneMappingExposure",A.toneMappingExposure),bt.needsLights&&Cp(Ge,vs),ct&&W.fog===!0&&rt.refreshFogUniforms(Ge,ct),rt.refreshMaterialUniforms(Ge,W,ut,wt,_.state.transmissionRenderTarget[C.id]),bt.needsLights&&bt.numLightProbeGrids>0){let pe=b,Ne=0;for(let ci of _.state.lightProbeGridArray)ci.texture!==null&&(pe.textures[Ne]=ci.texture,pe.min[Ne]=ci.boundingBox.min,pe.max[Ne]=ci.boundingBox.max,pe.resolution[Ne]=ci.resolution,pe.intensity[Ne]=ci.intensity,Ne++);for(let ci in pe)pe[ci].length=Ne;Ge.probesSH.value=pe.textures,Ge.probesMin.value=pe.min,Ge.probesMax.value=pe.max,Ge.probesResolution.value=pe.resolution,Ge.probesIntensity.value=pe.intensity}Er.upload(k,zu(bt),Ge,Vt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Er.upload(k,zu(bt),Ge,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ne.setValue(k,"center",X.center),ne.setValue(k,"modelViewMatrix",X.modelViewMatrix),ne.setValue(k,"normalMatrix",X.normalMatrix),ne.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let pe=W.uniformsGroups;for(let Ne=0,ci=pe.length;Ne<ci;Ne++){let Hu=pe[Ne];mt.update(Hu,en),mt.bind(Hu,en)}}return en}function Cp(C,O){C.ambientLightColor.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function Ip(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,O,q){let W=Ot.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ot.get(C.texture).__webglTexture=O,Ot.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let q=Ot.get(C);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,q=0){V=C,z=O,F=q;let W=null,X=!1,ct=!1;if(C){let ht=Ot.get(C);if(ht.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(k.FRAMEBUFFER,ht.__webglFramebuffer),nt.copy(C.viewport),pt.copy(C.scissor),Lt=C.scissorTest,at.viewport(nt),at.scissor(pt),at.setScissorTest(Lt),G=-1;return}else if(ht.__webglFramebuffer===void 0)Vt.setupRenderTarget(C);else if(ht.__hasExternalTextures)Vt.rebindTextures(C,Ot.get(C.texture).__webglTexture,Ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(ht.__boundDepthTexture!==zt){if(zt!==null&&Ot.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(C)}}let _t=C.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ct=!0);let It=Ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(It[O])?W=It[O][q]:W=It[O],X=!0):C.samples>0&&Vt.useMultisampledRTT(C)===!1?W=Ot.get(C).__webglMultisampledFramebuffer:Array.isArray(It)?W=It[q]:W=It,nt.copy(C.viewport),pt.copy(C.scissor),Lt=C.scissorTest}else nt.copy(Ct).multiplyScalar(ut).round(),pt.copy(ie).multiplyScalar(ut).round(),Lt=ce;if(q!==0&&(W=I),at.bindFramebuffer(k.FRAMEBUFFER,W)&&at.drawBuffers(C,W),at.viewport(nt),at.scissor(pt),at.setScissorTest(Lt),X){let ht=Ot.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,ht.__webglTexture,q)}else if(ct){let ht=O;for(let _t=0;_t<C.textures.length;_t++){let It=Ot.get(C.textures[_t]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_t,It.__webglTexture,q,ht)}}else if(C!==null&&q!==0){let ht=Ot.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ht.__webglTexture,q)}G=-1};function Vu(C){let O=Ot.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=ye.textureFormatReadable(C.format),O.__typeReadable=ye.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,q,W,X,ct,Mt,ht=0){if(!(C&&C.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt]),Array.isArray(_t)&&(_t=_t[0]),_t){let It=at.getBoundFramebuffer(k.READ_FRAMEBUFFER);at.bindFramebuffer(k.READ_FRAMEBUFFER,_t);try{let zt=C.textures[ht],jt=zt.format,St=zt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ht);let Zt=Vu(zt);if(Zt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-W&&q>=0&&q<=C.height-X&&k.readPixels(O,q,W,X,it.convert(jt),it.convert(St),ct)}finally{at.bindFramebuffer(k.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(C,O,q,W,X,ct,Mt,ht=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(O>=0&&O<=C.width-W&&q>=0&&q<=C.height-X){let It=at.getBoundFramebuffer(k.READ_FRAMEBUFFER);at.bindFramebuffer(k.READ_FRAMEBUFFER,_t);let zt=C.textures[ht],jt=zt.format,St=zt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ht);let Zt=Vu(zt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.bufferData(k.PIXEL_PACK_BUFFER,ct.byteLength,k.STREAM_READ),k.readPixels(O,q,W,X,it.convert(jt),it.convert(St),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(k.READ_FRAMEBUFFER,It);let ue=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ud(k,ue,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ct),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Se),k.deleteSync(ue),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,q=0){let W=Math.pow(2,-q),X=Math.floor(C.image.width*W),ct=Math.floor(C.image.height*W),Mt=O!==null?O.x:0,ht=O!==null?O.y:0;Vt.setTexture2D(C,0),at.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Mt,ht,X,ct),at.unbindTexture()},this.copyTextureToTexture=function(C,O,q=null,W=null,X=0,ct=0){let Mt,ht,_t,It,zt,jt,St,Zt,Se,ue=C.isCompressedTexture?C.mipmaps[ct]:C.image;if(q!==null)Mt=q.max.x-q.min.x,ht=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,zt=q.min.y,jt=q.isBox3?q.min.z:0;else{let ne=Math.pow(2,-X);Mt=Math.floor(C.width*ne),ht=Math.floor(C.height*ne),C.isDataArrayTexture?_t=ue.depth:C.isData3DTexture?_t=Math.floor(ue.depth*ne):_t=1,It=0,zt=0,jt=0}W!==null?(St=W.x,Zt=W.y,Se=W.z):(St=0,Zt=0,Se=0);let he=it.convert(O.format),tn=it.convert(O.type),bt;O.isData3DTexture?(Vt.setTexture3D(O,0),bt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),bt=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),bt=k.TEXTURE_2D),at.activeTexture(k.TEXTURE0),at.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),at.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),at.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let cn=at.getParameter(k.UNPACK_ROW_LENGTH),se=at.getParameter(k.UNPACK_IMAGE_HEIGHT),ys=at.getParameter(k.UNPACK_SKIP_PIXELS),en=at.getParameter(k.UNPACK_SKIP_ROWS),$o=at.getParameter(k.UNPACK_SKIP_IMAGES);at.pixelStorei(k.UNPACK_ROW_LENGTH,ue.width),at.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue.height),at.pixelStorei(k.UNPACK_SKIP_PIXELS,It),at.pixelStorei(k.UNPACK_SKIP_ROWS,zt),at.pixelStorei(k.UNPACK_SKIP_IMAGES,jt);let Wi=C.isDataArrayTexture||C.isData3DTexture,vs=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let ne=Ot.get(C),Ge=Ot.get(O),Kn=Ot.get(ne.__renderTarget),pe=Ot.get(Ge.__renderTarget);at.bindFramebuffer(k.READ_FRAMEBUFFER,Kn.__webglFramebuffer),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Ne=0;Ne<_t;Ne++)Wi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(C).__webglTexture,X,jt+Ne),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(O).__webglTexture,ct,Se+Ne)),k.blitFramebuffer(It,zt,It+Mt,zt+ht,St,Zt,St+Mt,Zt+ht,k.DEPTH_BUFFER_BIT,k.NEAREST);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Ot.has(C)){let ne=Ot.get(C),Ge=Ot.get(O);at.bindFramebuffer(k.READ_FRAMEBUFFER,D),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let Kn=0;Kn<_t;Kn++)Wi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ne.__webglTexture,X,jt+Kn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ne.__webglTexture,X),vs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.__webglTexture,ct,Se+Kn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ge.__webglTexture,ct),X!==0?k.blitFramebuffer(It,zt,It+Mt,zt+ht,St,Zt,St+Mt,Zt+ht,k.COLOR_BUFFER_BIT,k.NEAREST):vs?k.copyTexSubImage3D(bt,ct,St,Zt,Se+Kn,It,zt,Mt,ht):k.copyTexSubImage2D(bt,ct,St,Zt,It,zt,Mt,ht);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else vs?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(bt,ct,St,Zt,Se,Mt,ht,_t,he,tn,ue.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(bt,ct,St,Zt,Se,ue.width,ue.height,_t,he,ue.data):k.texSubImage3D(bt,ct,St,Zt,Se,Mt,ht,_t,he,tn,ue):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ct,St,Zt,Mt,ht,he,tn,ue.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ct,St,Zt,ue.width,ue.height,he,ue.data):k.texSubImage2D(k.TEXTURE_2D,ct,St,Zt,Mt,ht,he,tn,ue);at.pixelStorei(k.UNPACK_ROW_LENGTH,cn),at.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se),at.pixelStorei(k.UNPACK_SKIP_PIXELS,ys),at.pixelStorei(k.UNPACK_SKIP_ROWS,en),at.pixelStorei(k.UNPACK_SKIP_IMAGES,$o),ct===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(bt),at.unbindTexture()},this.initRenderTarget=function(C){Ot.get(C).__webglFramebuffer===void 0&&Vt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Vt.setTextureCube(C,0):C.isData3DTexture?Vt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Vt.setTexture2DArray(C,0):Vt.setTexture2D(C,0),at.unbindTexture()},this.resetState=function(){z=0,F=0,V=null,at.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var jd={type:"change"},Uh={type:"start"},tp={type:"end"},Wl=new Rs,Qd=new hn,Ly=Math.cos(70*Xn.DEG2RAD),Be=new B,xn=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nh=1e-6,Xl=class extends vo{constructor(t,e=null){super(t,e),this.state=re.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new qe,this._lastTargetPosition=new B,this._quat=new qe().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ii,this._sphericalDelta=new ii,this._scale=1,this._panOffset=new B,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new B,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ny.bind(this),this._onPointerDown=Dy.bind(this),this._onPointerUp=Uy.bind(this),this._onContextMenu=Vy.bind(this),this._onMouseWheel=By.bind(this),this._onKeyDown=ky.bind(this),this._onTouchStart=zy.bind(this),this._onTouchMove=Gy.bind(this),this._onMouseDown=Fy.bind(this),this._onMouseMove=Oy.bind(this),this._interceptControlDown=Hy.bind(this),this._interceptControlUp=Wy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(jd),this.update(),this.state=re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xn:n>Math.PI&&(n-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Be.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Wl.origin.copy(this.object.position),Wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wl.direction))<Ly?this.object.lookAt(this.target):(Qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wl.intersectPlane(Qd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nh||this._lastTargetPosition.distanceToSquared(this.target)>Nh?(this.dispatchEvent(jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Dy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ny(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Uy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tp),this.state=re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Fy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=re.DOLLY;break;case rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}break;case rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(Uh)}function Oy(i){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function By(i){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(tp))}function ky(i){this.enabled!==!1&&this._handleKeyDown(i)}function zy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=re.NONE;break}this._handleTouchStartRotate(i),this.state=re.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=re.NONE;break}this._handleTouchStartPan(i),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=re.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(Uh)}function Gy(i){switch(this._trackPointer(i),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=re.NONE}}function Vy(i){this.enabled!==!1&&i.preventDefault()}function Hy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ep={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},hs=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(t){return new zh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)})}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}setTextureUtils(t){return this.textureUtils=t,this}parse(t,e,n,s){let r=new kh,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(t,e,s).catch(n)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,s,r,e)})}},Jt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Fh="KHR_mesh_quantization",Ln={};Ln[me]=Jt.NEAREST;Ln[wr]=Jt.NEAREST_MIPMAP_NEAREST;Ln[To]=Jt.NEAREST_MIPMAP_LINEAR;Ln[Ue]=Jt.LINEAR;Ln[Qa]=Jt.LINEAR_MIPMAP_NEAREST;Ln[ki]=Jt.LINEAR_MIPMAP_LINEAR;Ln[Gn]=Jt.CLAMP_TO_EDGE;Ln[Ki]=Jt.REPEAT;Ln[fr]=Jt.MIRRORED_REPEAT;var np={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Xy=new kt,ip=12,qy=1179937895,Yy=2,sp=8,Zy=1313821514,Jy=5130562;function zi(i,t){return i.length===t.length&&i.every(function(e,n){return e===t[n]})}function Ky(i){return new TextEncoder().encode(i).buffer}function $y(i){return zi(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function jy(i,t,e){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=t;s<t+e;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=Xn.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function rp(i){return Math.ceil(i/4)*4}function Oh(i,t=0){let e=rp(i.byteLength);if(e!==i.byteLength){let n=new Uint8Array(e);if(n.set(new Uint8Array(i)),t!==0)for(let s=i.byteLength;s<e;s++)n[s]=t;return n.buffer}return i}function Bh(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Qy(i,t){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let e;return t==="image/jpeg"?e=.92:t==="image/webp"&&(e=.8),i.convertToBlob({type:t,quality:e})}else return new Promise(e=>i.toBlob(e,t))}var kh=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(t){this.plugins=t}setTextureUtils(t){this.textureUtils=t}async writeAsync(t,e,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(t),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,l=s.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.copyright&&(o.asset.copyright=n.copyright),n.binary===!0){let f=new FileReader;f.readAsArrayBuffer(c),f.onloadend=function(){let m=Oh(f.result),M=new DataView(new ArrayBuffer(sp));M.setUint32(0,m.byteLength,!0),M.setUint32(4,Jy,!0);let w=Oh(Ky(JSON.stringify(o)),32),g=new DataView(new ArrayBuffer(sp));g.setUint32(0,w.byteLength,!0),g.setUint32(4,Zy,!0);let d=new ArrayBuffer(ip),x=new DataView(d);x.setUint32(0,qy,!0),x.setUint32(4,Yy,!0);let T=ip+g.byteLength+w.byteLength+M.byteLength+m.byteLength;x.setUint32(8,T,!0);let b=new Blob([d,g,w,M,m],{type:"application/octet-stream"}),y=new FileReader;y.readAsArrayBuffer(b),y.onloadend=function(){e(y.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(c),f.onloadend=function(){let m=f.result;o.buffers[0].uri=m,e(o)}}else e(o)}serializeUserData(t,e){if(Object.keys(t.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(t.userData));if(n.includeCustomExtensions&&r.gltfExtensions){e.extensions===void 0&&(e.extensions={});for(let o in r.gltfExtensions)e.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(e.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+t.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(t,e=!1){if(this.uids.has(t)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(t,s)}return this.uids.get(t).get(e)}isNormalizedNormalAttribute(t){if(this.cache.attributesNormalized.has(t))return!1;let n=new B;for(let s=0,r=t.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(t,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(t){let e=this.cache;if(e.attributesNormalized.has(t))return e.attributesNormalized.get(t);let n=t.clone(),s=new B;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return e.attributesNormalized.set(t,n),n}applyTextureTransform(t,e){let n=!1,s={};(e.offset.x!==0||e.offset.y!==0)&&(s.offset=e.offset.toArray(),n=!0),e.rotation!==0&&(s.rotation=e.rotation,n=!0),(e.repeat.x!==1||e.repeat.y!==1)&&(s.scale=e.repeat.toArray(),n=!0),n&&(t.extensions=t.extensions||{},t.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(t,e){if(t===e)return t;function n(m){return m.colorSpace===Xe?function(w){return w<.04045?w*.0773993808:Math.pow(w*.9478672986+.0521327014,2.4)}:function(w){return w}}t instanceof ts&&(t=await this.decompressTextureAsync(t)),e instanceof ts&&(e=await this.decompressTextureAsync(e));let s=t?t.image:null,r=e?e.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),l=Bh();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let h=c.getImageData(0,0,o,a);if(s){c.drawImage(s,0,0,o,a);let m=n(t),M=c.getImageData(0,0,o,a).data;for(let w=2;w<M.length;w+=4)h.data[w]=m(M[w]/256)*256}if(r){c.drawImage(r,0,0,o,a);let m=n(e),M=c.getImageData(0,0,o,a).data;for(let w=1;w<M.length;w+=4)h.data[w]=m(M[w]/256)*256}c.putImageData(h,0,0);let f=(t||e).clone();return f.source=new Ui(l),f.colorSpace=ri,f.channel=(t||e).channel,t&&e&&t.channel!==e.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async buildNormalMapTextureAsync(t,e,n){t instanceof ts&&(t=await this.decompressTextureAsync(t));let s=t.image,r=Bh();r.width=s.width,r.height=s.height;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0,r.width,r.height);let a=o.getImageData(0,0,r.width,r.height),l=a.data;for(let h=0;h<l.length;h+=4)e&&(l[h+0]=255-l[h+0]),n&&(l[h+1]=255-l[h+1]);o.putImageData(a,0,0);let c=t.clone();return c.source=new Ui(r),c}async decompressTextureAsync(t,e=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(t,e)}processBuffer(t){let e=this.json,n=this.buffers;return e.buffers||(e.buffers=[{byteLength:0}]),n.push(t),0}processBufferView(t,e,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(e){case Jt.BYTE:case Jt.UNSIGNED_BYTE:a=1;break;case Jt.SHORT:case Jt.UNSIGNED_SHORT:a=2;break;default:a=4}let l=t.itemSize*a;r===Jt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=rp(s*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let M=n;M<n+s;M++){for(let w=0;w<t.itemSize;w++){let g;t.itemSize>4?g=t.array[M*t.itemSize+w]:(w===0?g=t.getX(M):w===1?g=t.getY(M):w===2?g=t.getZ(M):w===3&&(g=t.getW(M)),t.normalized===!0&&(g=Xn.normalize(g,t.array))),e===Jt.FLOAT?h.setFloat32(u,g,!0):e===Jt.INT?h.setInt32(u,g,!0):e===Jt.UNSIGNED_INT?h.setUint32(u,g,!0):e===Jt.SHORT?h.setInt16(u,g,!0):e===Jt.UNSIGNED_SHORT?h.setUint16(u,g,!0):e===Jt.BYTE?h.setInt8(u,g):e===Jt.UNSIGNED_BYTE&&h.setUint8(u,g),u+=a}u%l!==0&&(u+=l-u%l)}let f={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(f.target=r),r===Jt.ARRAY_BUFFER&&(f.byteStride=l),this.byteOffset+=c,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(t){let e=this,n=e.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(t),r.onloadend=function(){let o=Oh(r.result),a={buffer:e.processBuffer(o),byteOffset:e.byteOffset,byteLength:o.byteLength};e.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(t,e,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(t.array.constructor===Float32Array)a=Jt.FLOAT;else if(t.array.constructor===Int32Array)a=Jt.INT;else if(t.array.constructor===Uint32Array)a=Jt.UNSIGNED_INT;else if(t.array.constructor===Int16Array)a=Jt.SHORT;else if(t.array.constructor===Uint16Array)a=Jt.UNSIGNED_SHORT;else if(t.array.constructor===Int8Array)a=Jt.BYTE;else if(t.array.constructor===Uint8Array)a=Jt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+t.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=t.count),s===0)return null;let l=jy(t,n,s),c;e!==void 0&&(c=t===e.index?Jt.ELEMENT_ARRAY_BUFFER:Jt.ARRAY_BUFFER);let h=this.processBufferView(t,a,n,s,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:s,max:l.max,min:l.min,type:o[t.itemSize]};return t.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(t,e,n,s="image/png"){if(t!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(t)||o.images.set(t,{});let h=o.images.get(t),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let f={mimeType:s},m=Bh();m.width=Math.min(t.width,l.maxTextureSize),m.height=Math.min(t.height,l.maxTextureSize);let M=m.getContext("2d",{willReadFrequently:!0});if(n===!0&&(M.translate(0,m.height),M.scale(1,-1)),t.data!==void 0){e!==un&&console.error("GLTFExporter: Only RGBAFormat is supported.",e),(t.width>l.maxTextureSize||t.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",t);let g=new Uint8ClampedArray(t.height*t.width*4);for(let d=0;d<g.length;d+=4)g[d+0]=t.data[d+0],g[d+1]=t.data[d+1],g[d+2]=t.data[d+2],g[d+3]=t.data[d+3];M.putImageData(new ImageData(g,t.width,t.height),0,0)}else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)M.drawImage(t,0,0,m.width,m.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(Qy(m,s).then(g=>r.processBufferViewImage(g)).then(g=>{f.bufferView=g})):f.uri=xr.getDataURL(m,s);let w=a.images.push(f)-1;return h[u]=w,w}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(t){let e=this.json;e.samplers||(e.samplers=[]);let n={magFilter:Ln[t.magFilter],minFilter:Ln[t.minFilter],wrapS:Ln[t.wrapS],wrapT:Ln[t.wrapT]};return e.samplers.push(n)-1}async processTextureAsync(t){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(t))return s.textures.get(t);r.textures||(r.textures=[]),t instanceof ts&&(t=await this.decompressTextureAsync(t,n.maxTextureSize));let o=t.userData.mimeType,a=this.processImage(t.image,t.format,t.flipY,o),l={sampler:this.processSampler(t)};o==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=a,t.name&&(l.name=t.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(t,l)});let c=r.textures.push(l)-1;return s.textures.set(t,c),c}async processMaterialAsync(t,e){let n=this.cache,s=this.json,r=e!==void 0&&e.hasAttribute("tangent"),o=t.normalMap?t.uuid+":"+r:t.uuid;if(n.materials.has(o))return n.materials.get(o);if(t.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;s.materials||(s.materials=[]);let a={pbrMetallicRoughness:{}};t.isMeshStandardMaterial!==!0&&t.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=t.color.toArray().concat([t.opacity]);if(zi(l,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=l),t.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=t.metalness,a.pbrMetallicRoughness.roughnessFactor=t.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),t.metalnessMap||t.roughnessMap){let h=await this.buildMetalRoughTextureAsync(t.metalnessMap,t.roughnessMap),u={index:await this.processTextureAsync(h),texCoord:h.channel};this.applyTextureTransform(u,h),a.pbrMetallicRoughness.metallicRoughnessTexture=u}if(t.map){let h={index:await this.processTextureAsync(t.map),texCoord:t.map.channel};this.applyTextureTransform(h,t.map),a.pbrMetallicRoughness.baseColorTexture=h}if(t.emissive){let h=t.emissive;if(Math.max(h.r,h.g,h.b)>0&&(a.emissiveFactor=t.emissive.toArray()),t.emissiveMap){let f={index:await this.processTextureAsync(t.emissiveMap),texCoord:t.emissiveMap.channel};this.applyTextureTransform(f,t.emissiveMap),a.emissiveTexture=f}}if(t.normalMap){let h=t.normalScale,u=h.x<0,f=r?h.y<0:h.y>0,m=t.normalMap;if(u||f){n.normalMaps.has(t.normalMap)===!1&&n.normalMaps.set(t.normalMap,{});let w=n.normalMaps.get(t.normalMap),g=`${u}:${f}`;w[g]===void 0&&(w[g]=await this.buildNormalMapTextureAsync(t.normalMap,u,f)),m=w[g]}let M={index:await this.processTextureAsync(m),texCoord:t.normalMap.channel};Math.abs(h.x)!==1&&(M.scale=Math.abs(h.x)),this.applyTextureTransform(M,t.normalMap),a.normalTexture=M}if(t.aoMap){let h={index:await this.processTextureAsync(t.aoMap),texCoord:t.aoMap.channel};t.aoMapIntensity!==1&&(h.strength=t.aoMapIntensity),this.applyTextureTransform(h,t.aoMap),a.occlusionTexture=h}t.transparent?a.alphaMode="BLEND":t.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=t.alphaTest),t.side===mn&&(a.doubleSided=!0),t.name!==""&&(a.name=t.name),this.serializeUserData(t,a),await this._invokeAllAsync(async function(h){h.writeMaterialAsync&&await h.writeMaterialAsync(t,a)});let c=s.materials.push(a)-1;return n.materials.set(o,c),c}async processMeshAsync(t){let e=this.cache,n=this.json,s=[t.geometry.uuid];if(Array.isArray(t.material))for(let b=0,y=t.material.length;b<y;b++)s.push(t.material[b].uuid);else s.push(t.material.uuid);let r=s.join(":");if(e.meshes.has(r))return e.meshes.get(r);let o=t.geometry,a;t.isLineSegments?a=Jt.LINES:t.isLineLoop?a=Jt.LINE_LOOP:t.isLine?a=Jt.LINE_STRIP:t.isPoints?a=Jt.POINTS:a=t.material.wireframe?Jt.LINES:Jt.TRIANGLES;let l={},c={},h=[],u=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},m=o.getAttribute("normal");m!==void 0&&!this.isNormalizedNormalAttribute(m)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(m)));let M=null;for(let b in o.attributes){if(b.slice(0,5)==="morph")continue;let y=o.attributes[b];if(b=f[b]||b.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(b)&&!b.startsWith("_")&&(b="_"+b),e.attributes.has(this.getUID(y))){c[b]=e.attributes.get(this.getUID(y));continue}M=null;let p=y.array;b==="JOINTS_0"&&!(p instanceof Uint16Array)&&!(p instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),M=hs.Utils.toTypedBufferAttribute(y,Uint16Array)):(p instanceof Uint32Array||p instanceof Int32Array)&&!b.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${b}" converted to type FLOAT.`),M=hs.Utils.toTypedBufferAttribute(y,Float32Array));let v=this.processAccessor(M||y,o);v!==null&&(b.startsWith("_")||this.detectMeshQuantization(b,y),c[b]=v,e.attributes.set(this.getUID(y),v))}if(m!==void 0&&o.setAttribute("normal",m),Object.keys(c).length===0)return null;if(t.morphTargetInfluences!==void 0&&t.morphTargetInfluences.length>0){let b=[],y=[],_={};if(t.morphTargetDictionary!==void 0)for(let p in t.morphTargetDictionary)_[t.morphTargetDictionary[p]]=p;for(let p=0;p<t.morphTargetInfluences.length;++p){let v={},S=!1;for(let A in o.morphAttributes){if(A!=="position"&&A!=="normal"){S||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),S=!0);continue}let E=o.morphAttributes[A][p],P=A.toUpperCase(),I=o.attributes[A];if(e.attributes.has(this.getUID(E,!0))){v[P]=e.attributes.get(this.getUID(E,!0));continue}let D=E.clone();if(!o.morphTargetsRelative)for(let U=0,z=E.count;U<z;U++)for(let F=0;F<E.itemSize;F++)F===0&&D.setX(U,E.getX(U)-I.getX(U)),F===1&&D.setY(U,E.getY(U)-I.getY(U)),F===2&&D.setZ(U,E.getZ(U)-I.getZ(U)),F===3&&D.setW(U,E.getW(U)-I.getW(U));v[P]=this.processAccessor(D,o),e.attributes.set(this.getUID(I,!0),v[P])}u.push(v),b.push(t.morphTargetInfluences[p]),t.morphTargetDictionary!==void 0&&y.push(_[p])}l.weights=b,y.length>0&&(l.extras={},l.extras.targetNames=y)}let w=Array.isArray(t.material);if(w&&o.groups.length===0)return null;let g=!1;if(w&&o.index===null){let b=[];for(let y=0,_=o.attributes.position.count;y<_;y++)b[y]=y;o.setIndex(b),g=!0}let d=w?t.material:[t.material],x=w?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let b=0,y=x.length;b<y;b++){let _={mode:a,attributes:c};if(this.serializeUserData(o,_),u.length>0&&(_.targets=u),o.index!==null){let v=this.getUID(o.index);(x[b].start!==void 0||x[b].count!==void 0)&&(v+=":"+x[b].start+":"+x[b].count),e.attributes.has(v)?_.indices=e.attributes.get(v):(_.indices=this.processAccessor(o.index,o,x[b].start,x[b].count),e.attributes.set(v,_.indices)),_.indices===null&&delete _.indices}let p=await this.processMaterialAsync(d[x[b].materialIndex],o);p!==null&&(_.material=p),h.push(_)}g===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(b){b.writeMesh&&b.writeMesh(t,l)});let T=n.meshes.push(l)-1;return e.meshes.set(r,T),T}detectMeshQuantization(t,e){if(this.extensionsUsed[Fh])return;let n;switch(e.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}e.normalized&&(n+=" normalized");let s=t.split("_",1)[0];ep[s]&&ep[s].includes(n)&&(this.extensionsUsed[Fh]=!0,this.extensionsRequired[Fh]=!0)}processCamera(t){let e=this.json;e.cameras||(e.cameras=[]);let n=t.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:(t.right-t.left)/(2*t.zoom),ymag:(t.top-t.bottom)/(2*t.zoom),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near}:s.perspective={aspectRatio:t.aspect,yfov:Xn.degToRad(t.getEffectiveFOV()),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near},t.name!==""&&(s.name=t.name),e.cameras.push(s)-1}processAnimation(t,e){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),t=hs.Utils.mergeMorphTargetTracks(t.clone(),e);let r=t.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let h=r[c],u=oe.parseTrackName(h.name),f=oe.findNode(e,u.nodeName),m=np[u.propertyName];if(u.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(u.objectIndex):f=void 0),!f||!m){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let M=1,w=h.values.length/h.times.length;m===np.morphTargetInfluences&&(w/=f.morphTargetInfluences.length);let g;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(g="CUBICSPLINE",w/=3):h.getInterpolation()===Es?g="STEP":g="LINEAR",a.push({input:this.processAccessor(new Ie(h.times,M)),output:this.processAccessor(new Ie(h.values,w)),interpolation:g}),o.push({sampler:a.length-1,target:{node:s.get(f),path:m}})}let l={name:t.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(t,l),n.animations.push(l),n.animations.length-1}processSkin(t){let e=this.json,n=this.nodeMap,s=e.nodes[n.get(t)],r=t.skeleton;if(r===void 0)return null;let o=t.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new ee;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),c.copy(r.boneInverses[u]),c.multiply(t.bindMatrix).toArray(l,u*16);return e.skins===void 0&&(e.skins=[]),e.skins.push({inverseBindMatrices:this.processAccessor(new Ie(l,16)),joints:a,skeleton:n.get(o)}),s.skin=e.skins.length-1}async processNodeAsync(t){let e=this.json,n=this.options,s=this.nodeMap;if(e.nodes||(e.nodes=[]),t.pivot!==null)return await this._processNodeWithPivotAsync(t);let r={};if(n.trs){let a=t.quaternion.toArray(),l=t.position.toArray(),c=t.scale.toArray();zi(a,[0,0,0,1])||(r.rotation=a),zi(l,[0,0,0])||(r.translation=l),zi(c,[1,1,1])||(r.scale=c)}else t.matrixAutoUpdate&&t.updateMatrix(),$y(t.matrix)===!1&&(r.matrix=t.matrix.elements);if(t.name!==""&&(r.name=String(t.name)),this.serializeUserData(t,r),t.isMesh||t.isLine||t.isPoints){let a=await this.processMeshAsync(t);a!==null&&(r.mesh=a)}else t.isCamera&&(r.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);let o=e.nodes.push(r)-1;if(s.set(t,o),t.children.length>0){let a=[];for(let l=0,c=t.children.length;l<c;l++){let h=t.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(t,r)}),o}async _processNodeWithPivotAsync(t){let e=this.json,n=this.options,s=this.nodeMap,r=t.pivot,o={},a=t.quaternion.toArray(),l=[t.position.x+r.x,t.position.y+r.y,t.position.z+r.z],c=t.scale.toArray();zi(a,[0,0,0,1])||(o.rotation=a),zi(l,[0,0,0])||(o.translation=l),zi(c,[1,1,1])||(o.scale=c),o.extras={pivot:r.toArray()},t.name!==""&&(o.name=String(t.name)),this.serializeUserData(t,o);let h=e.nodes.push(o)-1;s.set(t,h);let u={},f=[-r.x,-r.y,-r.z];if(zi(f,[0,0,0])||(u.translation=f),t.isMesh||t.isLine||t.isPoints){let w=await this.processMeshAsync(t);w!==null&&(u.mesh=w)}else t.isCamera&&(u.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);let M=[e.nodes.push(u)-1];if(t.children.length>0){let w=[];for(let g=0,d=t.children.length;g<d;g++){let x=t.children[g];if(x.visible||n.onlyVisible===!1){let T=await this.processNodeAsync(x);T!==null&&w.push(T)}}w.length>0&&(u.children=w)}return o.children=M,await this._invokeAllAsync(function(w){w.writeNode&&w.writeNode(t,o)}),h}async processSceneAsync(t){let e=this.json,n=this.options;e.scenes||(e.scenes=[],e.scene=0);let s={};t.name!==""&&(s.name=t.name),e.scenes.push(s);let r=[];for(let o=0,a=t.children.length;o<a;o++){let l=t.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(s.nodes=r),this.serializeUserData(t,s)}async processObjectsAsync(t){let e=new pi;e.name="AuxScene";for(let n=0;n<t.length;n++)e.children.push(t[n]);await this.processSceneAsync(e)}async processInputAsync(t){let e=this.options;t=t instanceof Array?t:[t],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(t)});let n=[];for(let s=0;s<t.length;s++)t[s]instanceof pi?await this.processSceneAsync(t[s]):n.push(t[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);if(t.length===1)for(let s=0;s<e.animations.length;++s)this.processAnimation(e.animations[s],t[0]);else for(let s=0;s<t.length;s++){let r=e.animations[s]||[];for(let o=0;o<r.length;++o)this.processAnimation(r[o],t[s])}await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(t)})}async _invokeAllAsync(t){for(let e=0,n=this.plugins.length;e<n;e++)await t(this.plugins[e])}},zh=class{constructor(t){this.writer=t,this.name="KHR_lights_punctual"}writeNode(t,e){if(!t.isLight)return;if(!t.isDirectionalLight&&!t.isPointLight&&!t.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",t);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};t.name&&(o.name=t.name),o.color=t.color.toArray(),o.intensity=t.intensity,t.isDirectionalLight?o.type="directional":t.isPointLight?(o.type="point",t.distance>0&&(o.range=t.distance)):t.isSpotLight&&(o.type="spot",t.distance>0&&(o.range=t.distance),o.spot={},o.spot.innerConeAngle=(1-t.penumbra)*t.angle,o.spot.outerConeAngle=t.angle),t.decay!==void 0&&t.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),t.target&&(t.target.parent!==t||t.target.position.x!==0||t.target.position.y!==0||t.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),e.extensions=e.extensions||{},e.extensions[this.name]={light:a.length-1}}},Gh=class{constructor(t){this.writer=t,this.name="KHR_materials_unlit"}async writeMaterialAsync(t,e){if(!t.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;e.extensions=e.extensions||{},e.extensions[this.name]={},s[this.name]=!0,e.pbrMetallicRoughness.metallicFactor=0,e.pbrMetallicRoughness.roughnessFactor=.9}},Vh=class{constructor(t){this.writer=t,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=t.clearcoat,t.clearcoatMap){let o={index:await n.processTextureAsync(t.clearcoatMap),texCoord:t.clearcoatMap.channel};n.applyTextureTransform(o,t.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=t.clearcoatRoughness,t.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(t.clearcoatRoughnessMap),texCoord:t.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,t.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(t.clearcoatNormalMap){let o={index:await n.processTextureAsync(t.clearcoatNormalMap),texCoord:t.clearcoatNormalMap.channel};t.clearcoatNormalScale.x!==1&&(o.scale=t.clearcoatNormalScale.x),n.applyTextureTransform(o,t.clearcoatNormalMap),r.clearcoatNormalTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Hh=class{constructor(t){this.writer=t,this.name="KHR_materials_dispersion"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=t.dispersion,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Wh=class{constructor(t){this.writer=t,this.name="KHR_materials_iridescence"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=t.iridescence,t.iridescenceMap){let o={index:await n.processTextureAsync(t.iridescenceMap),texCoord:t.iridescenceMap.channel};n.applyTextureTransform(o,t.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=t.iridescenceIOR,r.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,t.iridescenceThicknessMap){let o={index:await n.processTextureAsync(t.iridescenceThicknessMap),texCoord:t.iridescenceThicknessMap.channel};n.applyTextureTransform(o,t.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Xh=class{constructor(t){this.writer=t,this.name="KHR_materials_transmission"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=t.transmission,t.transmissionMap){let o={index:await n.processTextureAsync(t.transmissionMap),texCoord:t.transmissionMap.channel};n.applyTextureTransform(o,t.transmissionMap),r.transmissionTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},qh=class{constructor(t){this.writer=t,this.name="KHR_materials_volume"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=t.thickness,t.thicknessMap){let o={index:await n.processTextureAsync(t.thicknessMap),texCoord:t.thicknessMap.channel};n.applyTextureTransform(o,t.thicknessMap),r.thicknessTexture=o}t.attenuationDistance!==1/0&&(r.attenuationDistance=t.attenuationDistance),r.attenuationColor=t.attenuationColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Yh=class{constructor(t){this.writer=t,this.name="KHR_materials_ior"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=t.ior,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Zh=class{constructor(t){this.writer=t,this.name="KHR_materials_specular"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.specularIntensity===1&&t.specularColor.equals(Xy)&&!t.specularIntensityMap&&!t.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.specularIntensityMap){let o={index:await n.processTextureAsync(t.specularIntensityMap),texCoord:t.specularIntensityMap.channel};n.applyTextureTransform(o,t.specularIntensityMap),r.specularTexture=o}if(t.specularColorMap){let o={index:await n.processTextureAsync(t.specularColorMap),texCoord:t.specularColorMap.channel};n.applyTextureTransform(o,t.specularColorMap),r.specularColorTexture=o}r.specularFactor=t.specularIntensity,r.specularColorFactor=t.specularColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Jh=class{constructor(t){this.writer=t,this.name="KHR_materials_sheen"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.sheenRoughnessMap){let o={index:await n.processTextureAsync(t.sheenRoughnessMap),texCoord:t.sheenRoughnessMap.channel};n.applyTextureTransform(o,t.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(t.sheenColorMap){let o={index:await n.processTextureAsync(t.sheenColorMap),texCoord:t.sheenColorMap.channel};n.applyTextureTransform(o,t.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=t.sheenRoughness,r.sheenColorFactor=t.sheenColor.clone().multiplyScalar(t.sheen).toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Kh=class{constructor(t){this.writer=t,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.anisotropyMap){let o={index:await n.processTextureAsync(t.anisotropyMap),texCoord:t.anisotropyMap.channel};n.applyTextureTransform(o,t.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=t.anisotropy,r.anisotropyRotation=t.anisotropyRotation,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},$h=class{constructor(t){this.writer=t,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=t.emissiveIntensity,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},jh=class{constructor(t){this.writer=t,this.name="EXT_materials_bump"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.bumpScale===1&&!t.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.bumpMap){let o={index:await n.processTextureAsync(t.bumpMap),texCoord:t.bumpMap.channel};n.applyTextureTransform(o,t.bumpMap),r.bumpTexture=o}r.bumpFactor=t.bumpScale,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Qh=class{constructor(t){this.writer=t,this.name="EXT_mesh_gpu_instancing"}writeNode(t,e){if(!t.isInstancedMesh)return;let n=this.writer,s=t,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),l=s.instanceColor?new Float32Array(s.count*3):null,c=new ee,h=new B,u=new qe,f=new B,m=new kt;for(let w=0;w<s.count;w++)s.getMatrixAt(w,c),c.decompose(h,u,f),h.toArray(r,w*3),u.toArray(o,w*4),f.toArray(a,w*3),l!==null&&(s.getColorAt(w,m),m.toArray(l,w*3));let M={TRANSLATION:n.processAccessor(new Ie(r,3)),ROTATION:n.processAccessor(new Ie(o,4)),SCALE:n.processAccessor(new Ie(a,3))};l!==null&&(M._COLOR_0=n.processAccessor(new Ie(l,3))),e.extensions=e.extensions||{},e.extensions[this.name]={attributes:M},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};hs.Utils={insertKeyframe:function(i,t){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=t;for(let l=0;l<n;l++)r[l]=0;a=0}else if(t<i.times[0]){if(Math.abs(i.times[0]-t)<.001)return 0;s[0]=t,s.set(i.times,1),r.set(o.evaluate(t),0),r.set(i.values,n),a=0}else if(t>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-t)<.001)return i.times.length-1;s[s.length-1]=t,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(t),i.values.length),a=s.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-t)<.001)return l;if(i.times[l]<t&&i.times[l+1]>t){s.set(i.times.slice(0,l+1),0),s[l+1]=t,s.set(i.times.slice(l+1),l+2),r.set(i.values.slice(0,(l+1)*n),0),r.set(o.evaluate(t),(l+1)*n),r.set(i.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,t){let e=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=oe.parseTrackName(o.name),l=oe.findNode(t,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){e.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(dr)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[l.uuid]===void 0){u=o.clone();let m=new u.ValueBufferType(c*u.times.length);for(let M=0;M<u.times.length;M++)m[M*c+h]=u.values[M];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=m,n[l.uuid]=u,e.push(u);continue}let f=o.createInterpolant(new o.ValueBufferType(1));u=n[l.uuid];for(let m=0;m<u.times.length;m++)u.values[m*c+h]=f.evaluate(u.times[m]);for(let m=0;m<o.times.length;m++){let M=this.insertKeyframe(u,o.times[m]);u.values[M*c+h]=o.values[m]}}return i.tracks=e,i},toTypedBufferAttribute:function(i,t){let e=new Ie(new t(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let n=0,s=i.count;n<s;n++)for(let r=0;r<i.itemSize;r++)e.setComponent(n,r,i.getComponent(n,r));return e}};var ql=class extends pi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Je;t.deleteAttribute("uv");let e=new Oi({side:Ke}),n=new Oi,s=new go(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new de(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new so(t,n,6),a=new on;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new de(t,Pr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new de(t,Pr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new de(t,Pr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new de(t,Pr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new de(t,Pr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let m=new de(t,Pr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Pr(i){return new es({color:0,emissive:16777215,emissiveIntensity:i})}var Oo=new B;function qn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(t),Oo[n]=0,Oo.normalize();let c=.5*o/(o+a),h=1-Oo.angleTo(i)/l;return Math.sign(Oo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Yl=class i extends Je{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,M=u.length/6,w=new B,g=.5/o;for(let d=0,x=0;d<u.length;d+=3,x+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*r,u[d+1]=h.y*Math.sign(l.y)+c.y*r,u[d+2]=h.z*Math.sign(l.z)+c.z*r,f[d+0]=c.x,f[d+1]=c.y,f[d+2]=c.z,Math.floor(d/M)){case 0:w.set(1,0,0),m[x+0]=qn(w,c,"z","y",r,n),m[x+1]=1-qn(w,c,"y","z",r,e);break;case 1:w.set(-1,0,0),m[x+0]=1-qn(w,c,"z","y",r,n),m[x+1]=1-qn(w,c,"y","z",r,e);break;case 2:w.set(0,1,0),m[x+0]=1-qn(w,c,"x","z",r,t),m[x+1]=qn(w,c,"z","x",r,n);break;case 3:w.set(0,-1,0),m[x+0]=1-qn(w,c,"x","z",r,t),m[x+1]=1-qn(w,c,"z","x",r,n);break;case 4:w.set(0,0,1),m[x+0]=1-qn(w,c,"x","y",r,t),m[x+1]=1-qn(w,c,"y","x",r,e);break;case 5:w.set(0,0,-1),m[x+0]=qn(w,c,"x","y",r,t),m[x+1]=1-qn(w,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var fs={scandi:{n:"Scandinavian",floor:"laminate_floor_02",wall:"#f3f1ec",wood:"#f3e0c4",wood2:"#dfc19a",fab:"#d9d6cf",fab2:"#8ea3b5",acc:"#d98c5f",acc2:"#6f8a7a",linen:"#f4f2ee",front:"#f5f5f2",leg:"#dcc09a",dark:"#26272b",rug:"#e6e1d6",rug2:"#a9b0b5"},japandi:{n:"Japandi",floor:"laminate_floor_03",wall:"#ebe4d8",wood:"#c99e6c",wood2:"#5a4334",fab:"#cfc3b0",fab2:"#8a7d6b",acc:"#7b8468",acc2:"#3f4238",linen:"#ece5d9",front:"#d8cbb6",leg:"#4a382c",dark:"#26231f",rug:"#d9ceb9",rug2:"#8d816c"},warm:{n:"Warm modern",floor:"herringbone_parquet",wall:"#f0e8dd",wood:"#b98352",wood2:"#8a5a38",fab:"#b7a48f",fab2:"#a7583a",acc:"#c9803f",acc2:"#7a3f2c",linen:"#efe6da",front:"#4b5148",leg:"#2b2522",dark:"#1f1d1c",rug:"#d8c4a8",rug2:"#a86c45"},mid:{n:"Mid-century",floor:"diagonal_parquet",wall:"#f2ede2",wood:"#a7673a",wood2:"#87492a",fab:"#2f7f7b",fab2:"#d8a02f",acc:"#d9622b",acc2:"#2f7f7b",linen:"#f3ead8",front:"#f2efe8",leg:"#6b3b20",dark:"#22201f",rug:"#efe4cc",rug2:"#d9622b"}},lS=new ee,$e=new B,us=new B,Zl=new kt,tu=new Map,Jl=(i,t)=>{if(!tu.has(i)){let e=t();e.index&&(e=e.toNonIndexed()),tu.set(i,e)}return tu.get(i)},Gi=class{constructor(){this.b={}}put(t,e,n,s,r=1){let o=this.b[t]||={p:[],n:[],u:[],c:[]},a=e.attributes.position,l=e.attributes.normal;Zl.set(n);let c=new Gt().getNormalMatrix(s);e.computeBoundingBox();let h=e.boundingBox.getSize(new B);for(let u=0;u<a.count;u++){$e.fromBufferAttribute(a,u),us.fromBufferAttribute(l,u);let f=Math.abs(us.x),m=Math.abs(us.y),M=Math.abs(us.z),w,g;m>=f&&m>=M?[w,g]=h.x>h.z?[$e.z,$e.x]:[$e.x,$e.z]:f>M?[w,g]=h.z>h.y*1.3?[$e.y,$e.z]:[$e.z,$e.y]:[w,g]=h.x>h.y*1.3?[$e.y,$e.x]:[$e.x,$e.y],$e.applyMatrix4(s),us.applyMatrix3(c).normalize(),o.p.push($e.x,$e.y,$e.z),o.n.push(us.x,us.y,us.z),o.u.push(w*r+.37,g*r+.21),o.c.push(Zl.r,Zl.g,Zl.b)}}mat(t,e,n,s=0,r=0,o=0,a=1,l=1,c=1){return new ee().compose(new B(t,e,n),new qe().setFromEuler(new Hn(s,r,o)),new B(a,l,c))}box(t,e,n,s,r,o,a,l,c=0,h=[0,0,0]){c=Math.min(c,n/2.01,s/2.01,r/2.01);let u=[n,s,r,c].map(f=>f.toFixed(3)).join();return this.put(t,Jl("b"+u,()=>c>.003?new Yl(n,s,r,c>.03?3:1,c):new Je(n,s,r)),e,this.mat(o,a+s/2,l,...h)),this}cyl(t,e,n,s,r,o,a,l,c=14,h=[0,0,0],u=!1){return this.put(t,Jl("c"+[n,s,r,c,u].join(),()=>new lo(n,s,r,c,1,u)),e,this.mat(o,a+r/2,l,...h)),this}sph(t,e,n,s,r,o,a=1,l=1,c=1,h=14,u=[0,0,0]){return this.put(t,Jl("s"+h,()=>new Ps(1,h,Math.ceil(h*.7))),e,this.mat(s,r,o,...u,n*a,n*l,n*c)),this}tor(t,e,n,s,r,o,a,l=[Math.PI/2,0,0]){return this.put(t,Jl("t"+n+s,()=>new Ls(n,s,6,20)),e,this.mat(r,o,a,...l)),this}geos(){let t={};for(let e in this.b){let n=new Ze,s=this.b[e];n.setAttribute("position",new te(s.p,3)),n.setAttribute("normal",new te(s.n,3)),n.setAttribute("uv",new te(s.u,2)),n.setAttribute("color",new te(s.c,3)),t[e]=n}return t}},Kl={sofa:"fabric",armchair:"fabric",chair:"fabric",officechair:"fabric",stool:"fabric",bed:"fabric",rug:"fabric"};function op(i,t){let e=new Gi,{w:n,d:s}=i,r=Js(i.id*13+3),o="wood",a="fabric",l="paint",c="gloss",h="metal",u=(d,x=n,T=s,b=.018,y=t.leg,_=.06)=>{for(let p of[-1,1])for(let v of[-1,1])e.cyl(o,y,b,b*.7,d,p*(x/2-_),0,v*(T/2-_),8,[v*.05,0,-p*.05])},f=(d,x,T,b,y,_=1)=>{let p=n/d;for(let v=0;v<d;v++)for(let S=0;S<_;S++){let A=(T-x)/_;e.box(l,y,p-.012,A-.012,.018,-n/2+p*(v+.5),x+A*S+.006,b,.004),e.box(h,t.dark,.1,.012,.014,-n/2+p*(v+.5),x+A*(S+1)-.05,b+.015)}},m=(d,x,T,b,y,_)=>{let p=[t.acc,t.acc2,t.fab2,"#e9e4da","#39424e","#c9b48f","#8c3b32","#f6f3ec"],v=d;for(;v<x-.05;){if(r()<.13){v+=.06+r()*.12;continue}let S=.02+r()*.028,A=_*(.62+r()*.33);e.box(l,p[Math.floor(r()*8)],S,A,y*(.7+r()*.2),v+S/2,T,b),v+=S+.002}},M=(d,x,T,b=1)=>{e.cyl(c,"#eceae4",.035*b,.05*b,.13*b,d,x,T,14);for(let y=0;y<5;y++)e.sph(l,y%2?"#6d8f5e":"#88a86f",.035*b,d+(r()-.5)*.1*b,x+(.19+r()*.1)*b,T+(r()-.5)*.1*b,1,1.3,.6,7,[r(),r(),r()])},w=(d,x,T,b=1)=>{e.cyl(h,t.dark,.05*b,.06*b,.02,d,x,T),e.cyl(h,t.dark,.01,.01,.22*b,d,x,T,6),e.cyl("glow","#fff0d2",.07*b,.11*b,.15*b,d,x+.2*b,T,18)},g=(d,x,T,b,y=0,_=.42)=>e.sph(a,b,_/2,d,x,T,1,.95,.34,12,[-.35,y,0]);switch(i.type){case"sofa":case"armchair":{let d=i.type==="sofa"?t.fab:t.fab2,x=i.type==="sofa"?.2:.13,T=i.type==="sofa"?n>2.1?3:2:1,b=n-x*2,y=b/T;u(.13,n,s,.02),e.box(a,d,n-.02,.2,s-.04,0,.12,0,.05),e.box(a,d,n,.5,.2,0,.28,-s/2+.11,.08);for(let _ of[-1,1])e.box(a,d,x,.46,s-.02,_*(n/2-x/2),.13,0,.07);for(let _=0;_<T;_++){let p=-b/2+y*(_+.5);e.box(a,d,y-.015,.17,s-.26,p,.3,.1,.06),e.box(a,d,y-.02,.38,.18,p,.44,-s/2+.27,.08,[-.18,0,0])}T>1?(g(-b/2+.22,.62,0,t.acc,.5),g(b/2-.24,.62,-.02,t.acc2,-.45),g(b/2-.55,.6,-.02,t.linen,-.2,.36)):g(0,.6,-.05,t.acc,0,.38);break}case"coffee":e.box(o,t.wood,n,.035,s,0,.36,0,.012),e.box(o,t.wood,n-.16,.02,s-.16,0,.14,0),u(.37,n,s,.022),e.box(l,t.acc2,.26,.03,.19,-.25,.396,.05,.003,[0,.2,0]),e.box(l,"#efeae0",.23,.025,.17,-.24,.426,.05,.003,[0,-.1,0]),M(.25,.396,-.05);break;case"sidetable":e.cyl(o,t.wood,n/2,n/2,.025,0,.48,0,22),e.cyl(h,t.dark,.012,.012,.48,0,0,0,8),e.cyl(h,t.dark,.13,.14,.015,0,0,0,18),w(0,.505,0,.85);break;case"tvunit":u(.16,n,s,.02),e.box(o,t.wood,n,.34,s,0,.15,0,.01),f(3,.17,.47,s/2+.004,t.wood2),e.box(c,"#0c0d10",1.45,.83,.035,0,.6,-.06,.008),e.box("screen","#14161c",1.42,.79,.006,0,.62,-.04),e.box(h,t.dark,.5,.012,.2,0,.49,-.05),e.box(h,t.dark,.06,.12,.04,0,.5,-.07),M(n/2-.16,.49,.02,.9);break;case"rug":{let d=i.v===2?t.linen:t.rug;if(e.box(a,d,n,.014,s,0,.004,0,.004),i.v!==2)for(let T of[-1,1])e.box(a,t.rug2,n-.24,.003,.035,0,.018,T*(s/2-.1)),e.box(a,t.rug2,.035,.003,s-.24,T*(n/2-.1),.018,0);break}case"dining":e.box(o,t.wood,n,.04,s,0,.71,0,.014),e.box(o,t.wood2,n-.3,.07,s-.25,0,.64,0),u(.72,n,s,.032,t.leg,.1),M(0,.75,0,1.25),e.cyl(c,"#f2efe9",.13,.07,.05,.38,.75,.04,18);for(let d=0;d<4;d++)e.sph(l,d%2?t.acc:"#d9b64a",.04,.38+Math.cos(d*1.6)*.05,.815,.04+Math.sin(d*1.6)*.05);break;case"chair":u(.45,n-.02,s-.04,.017,t.leg,.04),e.box(a,i.v%2?t.fab2:t.fab,n-.03,.055,s-.08,0,.44,.02,.022);for(let d of[-1,1])e.cyl(o,t.wood,.014,.016,.42,d*(n/2-.05),.45,-s/2+.05,8,[-.12,0,0]);for(let d=0;d<3;d++)e.box(o,t.wood,n-.08,.055,.018,0,.58+d*.1,-s/2+.035-d*.012,.008);break;case"stool":e.cyl(a,t.acc,.165,.155,.055,0,.64,0,20),e.cyl(h,t.dark,.02,.02,.62,0,.02,0,10),e.cyl(h,t.dark,.17,.18,.02,0,0,0,22),e.tor(h,"#b9bcc0",.13,.009,0,.24,0);break;case"island":e.box(l,t.front,n-.1,.86,s-.16,0,.02,-.05,.006);for(let d=1;d<4;d++)e.box(l,t.dark,.006,.8,.004,-n/2+.05+(n-.1)*d/4,.06,-s/2+.028);e.box(o,t.wood,n,.045,s,0,.88,0,.01),e.cyl(c,t.acc2,.15,.08,.07,-n*.25,.925,0,20);for(let d=0;d<5;d++)e.sph(l,["#d98a2f","#c8472f","#d9b63f"][d%3],.042,-n*.25+Math.cos(d*1.3)*.07,1,Math.sin(d*1.3)*.07);e.box(o,t.wood2,.36,.02,.24,n*.25,.925,.05,.006,[0,.3,0]),e.cyl(c,"#e9e6de",.05,.06,.15,n*.25,.945,-.18);break;case"kitchen":{let d=i.v?-1:1,x=n-.62,T=Math.round(x/.6),b=x/T,y=S=>d*(-n/2+.62+b*(S+.5)),_=s/2,p=T-1-Math.floor(T/4),v=Math.max(0,Math.floor(T/3));e.box(l,t.front,.6,2.1,.62,d*(-n/2+.3),0,0,.008),e.box(l,t.dark,.58,.006,.004,d*(-n/2+.3),1.28,_-.008);for(let S of[.75,1.42])e.box(h,t.dark,.016,.4,.02,d*(-n/2+.54),S,_);e.box(l,t.dark,x,.09,.54,d*.31,0,-.03),e.box(l,t.front,x,.78,.58,d*.31,.09,-.02),e.box(o,t.wood,x+.01,.04,.64,d*.31,.87,0,.005);for(let S=0;S<T;S++)if(S===p){e.box(c,"#101114",b-.02,.58,.02,y(S),.16,_-.02,.006),e.box(h,"#c9ccd1",b-.12,.018,.03,y(S),.68,_+.005),e.box(c,"#1a1b1f",b-.02,.09,.02,y(S),.75,_-.02);for(let A=0;A<4;A++)e.cyl(h,"#d5d7da",.014,.014,.02,y(S)-.15+A*.1,.785,_-.005,10,[Math.PI/2,0,0])}else e.box(l,t.front,b-.012,.76,.02,y(S),.1,_-.022,.004),e.box(h,t.dark,.012,.13,.016,y(S)+b*.38,.68,_-.006);e.box(c,"#0e0f12",.56,.008,.48,y(p),.91,0,.003);for(let S of[-1,1])for(let A of[-1,1])e.tor(h,"#54565c",S*A>0?.085:.065,.003,y(p)+S*.13,.92,A*.11);e.box(h,"#9ba0a6",.5,.006,.4,y(v),.908,.02,.002),e.box(l,"#3b3e43",.42,.008,.32,y(v),.909,.03),e.cyl(h,"#d9dbde",.012,.012,.26,y(v),.91,-.2,8),e.cyl(h,"#d9dbde",.01,.01,.16,y(v),1.09,-.13,8,[Math.PI/2,0,0]),e.box(c,"#fafaf8",x,.5,.012,d*.31,.91,-s/2+.008);for(let S=0;S<T;S++)if(S===p)e.box(h,t.dark,b*.9,.05,.44,y(S),1.55,-.09,.004),e.box(h,t.dark,.22,.6,.24,y(S),1.6,-.18,.004);else if(S===v){e.box(o,t.wood2,b,.025,.22,y(S),1.45,-.2),e.box(o,t.wood2,b,.025,.22,y(S),1.78,-.2);for(let A=0;A<4;A++)e.cyl(c,A%2?t.acc2:"#f1eee8",.035,.03,.08+A%2*.04,y(S)-.18+A*.12,1.475,-.2,12)}else e.box(l,t.front,b-.01,.72,.33,y(S),1.42,-.15,.005);M(y(Math.min(T-1,v+1))+.1,.91,-.15,.9),e.box(o,t.wood2,.26,.34,.02,y(Math.min(T-1,v+1))-.15,.91,-.24,.01,[-.12,0,0]);break}case"bed":e.box(o,t.wood,n,.2,s,0,.12,0,.015),u(.13,n,s,.03),e.box(a,t.fab2,n+.02,.82,.08,0,.18,-s/2+.04,.035),e.box(a,t.linen,n-.06,.2,s-.12,0,.3,.04,.07),e.box(a,t.fab,n-.01,.12,s*.66,0,.4,s*.16,.055),e.box(a,t.acc,n+.01,.035,.46,0,.505,s*.3,.016);for(let d of n>1.1?[-1,1]:[0])e.sph(a,"#ffffff",.3,d*n*.24,.56,-s/2+.36,n>1.1?1.05*n/1.7:1,.32,.62,14,[.35,0,0]);g(0,.66,-s/2+.52,t.acc2,.1,.4);break;case"nightstand":u(.14,n,s,.016),e.box(o,t.wood,n,.36,s,0,.13,0,.01),e.box(l,t.wood2,n-.05,.14,.012,0,.3,s/2,.004),e.sph(h,t.dark,.014,0,.37,s/2+.015),e.box(l,t.acc,.16,.025,.12,.1,.49,.08,.003,[0,.3,0]),w(-.05,.49,-.05,1);break;case"wardrobe":{let d=Math.round(n/.5);e.box(l,t.front,n,2.1,s-.02,0,.05,0,.008),e.box(l,t.dark,n-.04,.05,s-.08,0,0,0);for(let x=0;x<d;x++){let T=n/d,b=-n/2+T*(x+.5);e.box(x%2?l:o,x%2?t.front:t.wood,T-.012,2.05,.02,b,.07,s/2-.005,.004),e.box(h,t.dark,.012,.34,.018,b+(x%2?-1:1)*(T/2-.05),.95,s/2+.012)}break}case"dresser":case"sideboard":u(.16,n,s,.018),e.box(o,t.wood,n,i.h-.16,s,0,.15,0,.01),f(i.h>1?1:n>1.3?3:2,.18,i.h-.03,s/2+.004,i.type==="sideboard"?t.wood2:t.front,i.h>1?3:i.type==="sideboard"?1:2),M(-n/2+.16,i.h-.01,0,1.2),n>.9&&w(n/2-.2,i.h-.01,0,1.15);break;case"desk":e.box(o,t.wood,n,.035,s,0,.71,0,.01),u(.71,n,s,.02,t.dark),e.box(l,t.front,.36,.45,s-.1,n/2-.2,.24,0,.008),e.box(c,"#0e0f12",.62,.36,.025,-.08,.86,-s/2+.16,.008),e.box("screen","#7d9bd6",.595,.335,.004,-.08,.8725,-s/2+.175),e.cyl(h,"#c4c7cb",.015,.015,.14,-.08,.745,-s/2+.14,8),e.box(h,"#c4c7cb",.2,.008,.15,-.08,.745,-s/2+.15),e.box(l,"#e8e8ea",.4,.015,.12,-.08,.745,.04,.005),e.sph(l,"#e8e8ea",.035,.2,.755,.06,.8,.5,1.3),w(-n/2+.14,.745,-s/2+.16,.95);break;case"officechair":for(let d=0;d<5;d++){let x=d*1.2566;e.box(h,t.dark,.26,.025,.035,Math.cos(x)*.13,.05,Math.sin(x)*.13,.005,[0,-x,0]),e.sph(l,"#1a1a1c",.028,Math.cos(x)*.26,.028,Math.sin(x)*.26,1,1,1,8)}e.cyl(h,"#8c9096",.022,.022,.36,0,.07,0,10),e.box(a,t.fab2,n-.06,.08,s-.08,0,.43,.02,.035),e.box(a,t.fab2,n-.1,.5,.06,0,.54,-s/2+.06,.028,[-.12,0,0]);for(let d of[-1,1])e.box(l,t.dark,.04,.025,.26,d*(n/2-.03),.67,0,.01),e.box(l,t.dark,.025,.2,.04,d*(n/2-.03),.48,0);break;case"bookshelf":case"rack":{let d=i.h,x=5;for(let T of[-1,1])e.box(o,t.wood,.025,d,s,T*(n/2-.0125),0,0,.004);i.type==="bookshelf"&&e.box(l,t.front,n,d,.012,0,0,-s/2+.006);for(let T=0;T<=x;T++)e.box(o,t.wood,n-.04,.024,s-.01,0,.05+T*(d-.075)/x,0);for(let T=0;T<x;T++){let b=.076+T*(d-.075)/x;if(i.type==="rack")for(let y=-n/2+.18;y<n/2-.1;y+=.32)r()<.85&&e.box(l,[t.acc,t.rug,"#8f979f",t.acc2][Math.floor(r()*4)],.26,.14+r()*.1,s-.08,y,b,0,.012);else T===2?(M(-n*.28,b,0,1),m(0,n/2-.04,b,0,s,.3)):m(-n/2+.04,n/2-(T%2?.3:.04),b,0,s,.34)}break}case"plant":{e.cyl(c,t.acc,.17,.12,.28,0,0,0,18),e.cyl(l,"#3d2f25",.155,.155,.01,0,.265,0,16);let d=14;for(let x=0;x<d;x++){let T=x*2.4,b=x/d,y=.1+.17*Math.sin(b*2.6+.3),_=.42+b*.6;e.sph(l,["#4d7a45","#5f9152","#3d6a3d"][x%3],.15,Math.cos(T)*y,_,Math.sin(T)*y,.42,.1,1,8,[-.55+b*-.5,Math.PI/2-T,0]),e.cyl(l,"#6b7a4a",.006,.008,_-.26,Math.cos(T)*y*.45,.27,Math.sin(T)*y*.45,5,[Math.sin(T)*y*.8,0,-Math.cos(T)*y*.8])}break}case"floorlamp":e.cyl(h,t.dark,.14,.15,.02,0,0,0,22),e.cyl(h,t.dark,.011,.011,1.35,0,.02,0,8),e.cyl("glow","#fff0d2",.13,.2,.26,0,1.32,0,22);break;case"bathtub":e.box(c,"#fbfbfa",n,.1,s,0,0,0,.03);for(let d of[-1,1])e.box(c,"#fbfbfa",n,.56,.08,0,0,d*(s/2-.04),.035),e.box(c,"#fbfbfa",.1,.56,s,d*(n/2-.05),0,0,.035);e.box("water","#a8dbe6",n-.16,.02,s-.12,0,.43,0),e.cyl(h,"#c9ccd1",.014,.014,.2,n/2-.06,.55,0,8),e.cyl(h,"#c9ccd1",.012,.012,.16,n/2-.13,.74,0,8,[0,0,Math.PI/2]),e.box(o,t.wood,.16,.02,s+.02,-.25,.565,0,.004);break;case"vanity":e.box(o,t.wood,n,.5,s,0,.28,0,.008),f(2,.3,.76,s/2+.004,t.front),e.box(c,"#fafaf9",n+.02,.04,s+.01,0,.78,0,.008);for(let d of n>1?[-n/4,n/4]:[0])e.cyl(c,"#ffffff",.19,.14,.1,d,.82,.03,24),e.cyl(l,"#cfd4d6",.165,.165,.004,d,.918,.03,22),e.cyl(h,t.dark,.012,.012,.2,d,.82,-.2,8),e.cyl(h,t.dark,.01,.01,.12,d,.97,-.15,8,[Math.PI/2,0,0]);e.box(h,t.dark,n*.92,.8,.02,0,1.12,-s/2+.012,.006),e.box("mirror","#cfdadf",n*.9,.77,.006,0,1.135,-s/2+.025);break;case"basin":e.box(c,"#ffffff",n,.16,s,0,.7,0,.05),e.cyl(l,"#cfd4d6",.13,.13,.004,0,.859,.02,20),e.cyl(h,t.dark,.01,.01,.14,0,.86,-.12,8),e.box("mirror","#cfdadf",.42,.6,.015,0,1.15,-s/2+.01,.004);break;case"toilet":e.box(c,"#ffffff",n*.95,.38,.18,0,.4,-s/2+.1,.03),e.cyl(c,"#ffffff",.19,.13,.38,0,0,.06,22),e.sph(c,"#ffffff",.2,0,.39,.09,.95,.22,1.2,22),e.sph(l,"#eeeeec",.185,0,.42,.09,.95,.14,1.2,22),e.box(h,"#c9ccd1",.06,.01,.03,0,.78,-s/2+.1);break;case"shower":e.box(c,"#f4f4f2",n,.05,s,0,0,0,.01),e.box("glass","#cfe6ec",n,1.95,.012,0,.05,s/2-.01),e.box("glass","#cfe6ec",.012,1.95,s,n/2-.01,.05,0),e.cyl(h,"#c9ccd1",.012,.012,1.1,0,.95,-s/2+.06,8),e.cyl(h,"#c9ccd1",.13,.13,.015,0,2.02,-s/2+.3,22),e.cyl(h,"#c9ccd1",.01,.01,.26,0,1.9,-s/2+.18,8,[Math.PI/2,0,0]),e.cyl(h,"#8c9096",.05,.05,.006,0,.05,0,14);break;case"washer":e.box(c,"#f6f6f6",n,.85,s,0,0,0,.015),e.tor(h,"#c9ccd1",.17,.02,0,.42,s/2+.005,[0,0,0]),e.cyl(c,"#20262e",.16,.16,.012,0,.414,s/2+.004,24,[Math.PI/2,0,0]),e.box(c,"#22252b",.16,.05,.006,.16,.74,s/2+.002);break;case"console":e.box(o,t.wood,n,.03,s,0,.77,0,.008),e.box(o,t.wood,n-.1,.02,s-.05,0,.2,0),u(.77,n,s,.015,t.dark),M(-n*.3,.8,0,1.3),w(n*.3,.8,0,1.2);break;case"coatbench":e.box(o,t.wood,n,.04,s,0,.43,0,.01),e.box(l,t.front,n-.06,.3,s-.06,0,.1,0,.01),e.box(a,t.fab2,n-.06,.05,s-.06,0,.47,0,.02),e.box(o,t.wood2,n,.1,.02,0,1.62,-s/2+.012);for(let d=0;d<4;d++)e.cyl(h,t.dark,.01,.012,.06,-n/2+n*(d+.5)/4,1.64,-s/2+.05,8,[Math.PI/2,0,0]);e.box(a,t.acc2,.24,.75,.08,-n*.13,.9,-s/2+.09,.035),e.box(a,t.acc,.22,.6,.07,n*.13,1.04,-s/2+.08,.03);break;case"art":{let d=i.h>.8?1.05:1.2,x=i.h,T=[t.acc,t.acc2,t.fab2,t.rug2][i.v%4],b=[t.acc2,t.rug2,t.acc,t.fab2][i.v%4];e.box(l,t.dark,n,x,.025,0,d,0,.003),e.box(l,"#f8f5ee",n-.05,x-.05,.006,0,d+.025,.013),e.cyl(l,T,Math.min(n,x)*.22,Math.min(n,x)*.22,.002,n*.06,d+x*.56,.017,26,[Math.PI/2,0,0]),e.box(l,b,n*.5,x*.2,.002,-n*.04,d+x*.22,.0175),e.box(l,t.dark,n*.55,.006,.002,0,d+x*.4,.019);break}}return e.geos()}var jl=Object.fromEntries(window.PBR.map(i=>[i.id,i])),Mi=.3,eu={},le,oi,ve,we,_n,zo,Bs,fp;var je,bi,Pe={},Wo=new Map,su=new Map,Dr,Dn=null,zs,Vi=fs.scandi,ms=!1,ks=!0,ds=3,Ql=0,ps=1,tc=1,gs=[],ec=0,ai=!1;var lp={sockets:1,switches:1,lights:1,cables:1,board:1},tv=0,Si={uRoom:{value:null},uOrg:{value:new At},uSize:{value:new At(1,1)},uNight:{value:0},uAo:{value:1},uEnv:{value:.42}},Yn={},cp=new Wn({transparent:!0,depthWrite:!1,side:mn,uniforms:{...Si,uFloor:{value:0}},vertexShader:"varying vec3 vN,vV,vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vN,vV,vW;uniform sampler2D uRoom;uniform vec2 uOrg,uSize;void main(){float f=1.-abs(dot(normalize(vN),normalize(vV)));vec3 L=texture2D(uRoom,(vW.xz+vN.xz*.15-uOrg)/uSize).rgb;vec3 c=mix(vec3(.62,.44,.36),vec3(1.,.8,.68),f)*(.45+.55*min(1.,L.r*.9));gl_FragColor=vec4(c,.075+.2*f*f+.3*max(0.,vN.y)*step(vW.y,.05)*min(1.,L.r));
#include <colorspace_fragment>
}`}),ev=`#include <project_vertex>
vWp=(modelMatrix*vec4(transformed,1.)).xyz;vNw=normalize(mat3(modelMatrix)*objectNormal);`;function ru(i){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Si),t.vertexShader=`varying vec3 vWp;varying vec3 vNw;
`+t.vertexShader.replace("#include <project_vertex>",ev),t.fragmentShader=`varying vec3 vWp;varying vec3 vNw;uniform sampler2D uRoom;uniform vec2 uOrg,uSize;uniform float uNight,uAo,uEnv;
`+t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      vec3 nw=normalize(vNw); vec2 lu=(vWp.xz+nw.xz*.2-uOrg)/uSize; vec4 rl=texture2D(uRoom,lu);
      float inside=step(0.,lu.x)*step(lu.x,1.)*step(0.,lu.y)*step(lu.y,1.);
      float ao=mix(rl.a,1.,smoothstep(0.,.75,vWp.y)); ao=mix(1.,ao,inside*uAo);
      
#ifdef LAMBERT
reflectedLight.indirectDiffuse+=diffuseColor.rgb*uEnv*(.62+.12*nw.y);
#endif
reflectedLight.indirectDiffuse*=ao; reflectedLight.directDiffuse*=mix(1.,ao,.35); reflectedLight.indirectSpecular*=ao;
      reflectedLight.directDiffuse+=pow(rl.rgb,vec3(1.45))*inside*uNight*(.6+.4*nw.y)*mix(.75,1.,ao)*(1.-.35*smoothstep(1.4,2.6,vWp.y))*step(vWp.y,2.59)*diffuseColor.rgb;`)},i.customProgramCacheKey=()=>"lit"+i.type,i.isMeshLambertMaterial&&(i.defines={LAMBERT:""}),i}function nc(i,t){let e=i+t;if(eu[e])return eu[e];let n=new Ye,s=new Image;n.wrapS=n.wrapT=Ki,n.anisotropy=ms?1:4,t==="d"&&(n.colorSpace=Xe);let r=jl[i].size.map(o=>jl[i].cat==="fabric"?o*2:o);return n.repeat.set(1/r[0],1/r[1]),s.onload=()=>{n.image=s,n.needsUpdate=!0,Nn()},s.src=jl[i][t],eu[e]=n}function Vs(i){if(Yn["p_"+i])return Yn["p_"+i];let t=jl[i].cat,e=ru(new es({map:nc(i,"d"),normalMap:nc(i,"n")}));return["laminate_floor_02","laminate_floor_03","herringbone_parquet","dark_wooden_planks","granite_tile","terrazzo_tiles","long_white_tiles"].includes(i)&&e.color.setScalar(i==="herringbone_parquet"?1.05:1.25),e.normalScale.setScalar(t==="fabric"?.8:.7),Yn["p_"+i]=e}function Gs(i){if(Yn[i])return Yn[i];let t={vertexColors:!0,roughness:.72},e=s=>ru(new Oi({...t,envMap:fp,envMapIntensity:Si.uEnv.value,...s})),n=s=>ru(new es({vertexColors:!0,...s}));return Yn[i]=i==="wood"?(()=>{let s=n({map:nc("oak_veneer_01","d")});return s.color.setScalar(1.85),s})():i==="fabric"?n({normalMap:nc("rough_linen","n")}):i==="gloss"?e({roughness:.22}):i==="metal"?e({roughness:.38,metalness:.55}):i==="glow"?n({emissive:"#ffcf8a",emissiveIntensity:0}):i==="screen"?e({roughness:.16}):i==="mirror"?e({roughness:.06,metalness:.85}):i==="water"?e({roughness:.08,transparent:!0,opacity:.8}):i==="glass"?e({roughness:.05,transparent:!0,opacity:.22,depthWrite:!1}):n(i==="pane"?{emissive:"#dfe8ee",emissiveIntensity:.35,transparent:!0,opacity:.62}:{})}var Lr=(i,t,e)=>{let n=new de(i,t);return n.castShadow=e!=="glass"&&e!=="pane",n.receiveShadow=!0,n},Nn=(i=2)=>{ds=Math.max(ds,i)},ou=()=>{le.shadowMap.needsUpdate=!0,Nn()};function au(i,t){{let n=document.createElement("canvas").getContext("webgl2"),s=n&&n.getExtension("WEBGL_debug_renderer_info");ms=/swiftshader|llvmpipe|software|basic render/i.test(s?n.getParameter(s.UNMASKED_RENDERER_WEBGL):""),ms&&(ps=.8),n?.getExtension("WEBGL_lose_context")?.loseContext()}return le=new Gl({canvas:i,antialias:!ms,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),le.shadowMap.enabled=!0,le.shadowMap.type=Ds,le.shadowMap.autoUpdate=!1,le.toneMapping=bo,le.toneMappingExposure=.96,tc=Math.min(devicePixelRatio||1,t?1.75:2),oi=new pi,oi.background=new kt("#d8d9d7"),ve=new rn(32,1,.5,120),ve.position.set(4,13,16),fp=new Rr(le).fromScene(new ql,.04).texture,zo=new fo("#f4f7ff","#cfc4b6",1.25),_n=new _o("#fff1dc",2.7),_n.castShadow=!0,_n.shadow.mapSize.set(2048,2048),_n.shadow.bias=-4e-4,_n.shadow.normalBias=.025,_n.shadow.radius=3,oi.add(zo,_n,_n.target),Bs=new de(new Is(160,160),new ho({opacity:.2})),Bs.rotation.x=-Math.PI/2,Bs.position.y=-.121,Bs.receiveShadow=!0,oi.add(Bs),we=new Xl(ve,i),we.enableDamping=!0,we.dampingFactor=.09,we.maxPolarAngle=1.42,we.minDistance=4,we.maxDistance=70,we.zoomToCursor=!0,we.addEventListener("change",()=>{Ql=performance.now(),Nn()}),we.addEventListener("start",()=>{gs=gs.filter(n=>n.k!=="cam")}),bi=new pn,oi.add(bi),Dr=new pn,oi.add(Dr),{cam:ve,ctl:we,R:le}}var Go=0,Vo=0;function lu(i,t){if(i===Go&&t===Vo)return;let e=Go,n=Vo;Hs("shift",420,s=>{Go=e+(i-e)*s,Vo=n+(t-n)*s,dp()})}function dp(){let i=le.domElement.clientWidth,t=le.domElement.clientHeight;Go||Vo?ve.setViewOffset(i,t,Go/2,Vo/2,i,t):ve.clearViewOffset(),Nn()}var cu=()=>ks?ms?2:tc:ps*(ms?Math.min(tc,1.25):tc);function hu(i,t){i&&(le.setPixelRatio(cu()),le.setSize(i,t,!1),ve.aspect=i/t,ve.updateProjectionMatrix(),dp())}function pp(){let{lm:i}=Dn,{W:t,D:e,px:n}=i,s=26,r=new Float32Array(t*e),[o,a]=zs.o,l=(g,d)=>{for(let x=Math.max(0,Math.floor((g.y1-a)*s));x<Math.min(e,(g.y2-a)*s);x++)for(let T=Math.max(0,Math.floor((g.x1-o)*s));T<Math.min(t,(g.x2-o)*s);T++)r[x*t+T]=Math.max(r[x*t+T],d)};for(let g of fn(zs)){let d=g.t/2;l(g.h?{x1:g.x1,x2:g.x2,y1:g.y1-d,y2:g.y1+d}:{x1:g.x1-d,x2:g.x1+d,y1:g.y1,y2:g.y2},.8)}for(let g of Dn.doors){let d=Sn(g,.13),x={...d};for(let T=Math.max(0,Math.floor((x.y1-a)*s));T<Math.min(e,(x.y2-a)*s);T++)for(let b=Math.max(0,Math.floor((x.x1-o)*s));b<Math.min(t,(x.x2-o)*s);b++)r[T*t+b]=.15}for(let g of Dn.items)["rug","art"].includes(g.type)||l(dn(g),["chair","dining","stool","coffee","desk","floorlamp","console","officechair","sidetable"].includes(g.type)?.42:.95);let c=(g,d,x=1)=>{let T=g;for(let[b,y,_,p]of[[x,t*x,t,e],[t*x,x,e,t]]){let v=new Float32Array(g.length);for(let S=0;S<p;S++)for(let A=0;A<x;A++){let E=0,P=I=>T[Math.min(_-1,Math.max(0,I))*b+S*y+A];for(let I=-d;I<=d;I++)E+=P(I);for(let I=0;I<_;I++)v[I*b+S*y+A]=E/(2*d+1),E+=P(I+d+1)-P(I-d)}T=v}return T},h=c(c(r,3),3),u=c(c(r,9),9),f=c(n,1,3),m=new Uint16Array(t*e*4),M=Mo.toHalfFloat;for(let g=0;g<t*e;g++){for(let d=0;d<3;d++)m[g*4+d]=M(Math.min(2.4,f[g*3+d]/190));m[g*4+3]=M(Math.max(.2,1-h[g]*.5-u[g]*.55))}Si.uRoom.value?.dispose();let w=new Cs(m,t,e,un,Pn);w.minFilter=w.magFilter=Ue,w.needsUpdate=!0,Si.uRoom.value=w,Si.uOrg.value.set(o,a),Si.uSize.value.set(t/s,e/s)}function uu(i){Dn=i,pp(),Nn()}var hp=i=>i<0?i:"in";function ic(i,t,e,n){zs=i,Dn=t,Vi=fs[e],pp(),je&&(oi.remove(je),je.traverse(x=>x.isMesh&&x.geometry.dispose())),je=new pn,oi.add(je),Wo.clear(),su.clear(),Pe={},wi(null);let[s,r,o,a]=zs.o,l=fn(zs),c=Vi.wall,h="#3c3d42",u=[...t.doors,...t.windows];for(let x of[-1,-2,-3,-4,"in"])Pe[x]={full:new pn,low:new pn,kf:new Gi,kl:new Gi},Pe[x].low.visible=!1,je.add(Pe[x].full,Pe[x].low);let f=(x,T,b,y,_,p,v,S,A=y.t,E=0)=>{if(p-_<.004||S-v<.004)return;let P=p-_,I=(_+p)/2;y.h?x.box(T,b,P,S-v,A,I,v,y.y1+E):x.box(T,b,A,S-v,P,y.x1+E,v,I)};for(let x of l){let T=Pe[hp(x.i)],b=x.ext?x.h?x.t/2:-x.t/2:.058,y=(x.h?x.x1:x.y1)-b,_=(x.h?x.x2:x.y2)+b,p=u.filter(S=>S.h===x.h&&Math.abs(x.h?S.y-x.y1:S.x-x.x1)<.02&&(x.h?S.x:S.y)>y&&(x.h?S.x:S.y)<_).sort((S,A)=>x.h?S.x-A.x:S.y-A.y),v=y;for(let S of p){let A=x.h?S.x:S.y,E=A-S.w/2,P=A+S.w/2,I=S.kind==="win"?S.sill:0,D=S.kind==="win"?S.head:S.kind==="open"?2.25:2.1;f(T.kf,"paint",c,x,v,E,0,2.6),I&&f(T.kf,"paint",c,x,E,P,0,I),f(T.kf,"paint",c,x,E,P,D,2.6),f(T.kl,"paint",c,x,v,E,0,Mi),I&&f(T.kl,"paint",c,x,E,P,0,Math.min(Mi,I)),f(T.kl,"paint",h,x,v,E,Mi,Mi+.012),I&&f(T.kl,"paint",h,x,E,P,Mi,Mi+.012),v=P,nv(T.kf,S,x,I,D)}f(T.kf,"paint",c,x,v,_,0,2.6),f(T.kl,"paint",c,x,v,_,0,Mi),f(T.kl,"paint",h,x,v,_,Mi,Mi+.012),f(T.kf,"paint",h,x,y,_,2.6,2.6+.014,x.t+.004)}for(let x of t.rooms){let T=n.wall[x.id]||n.wallAll||(["bathroom","wc"].includes(x.type)?"long_white_tiles":null);for(let b of x.edges){let y=l.find(P=>P.h===b.h&&Math.abs((P.h?P.y1:P.x1)-b.c)<.02&&(P.ext?b.ext:!b.ext));if(!y)continue;let _=Pe[hp(y.i)],p=b.h?b.ny:b.nx,v=b.a+.06,S=b.b-.06,A=u.filter(P=>P.h===b.h&&Math.abs((b.h?P.y:P.x)-b.c)<.02&&(b.h?P.x:P.y)>b.a&&(b.h?P.x:P.y)<b.b).sort((P,I)=>b.h?P.x-I.x:P.y-I.y),E=P=>{let I=[],D=v;for(let U of A){let z=b.h?U.x:U.y,F=z-U.w/2,V=z+U.w/2,G=U.kind==="win"?U.sill:0,Y=U.kind==="win"?U.head:U.kind==="open"?2.25:2.1;I.push([D,F,0,P]),G&&I.push([F,V,0,Math.min(P,G)]),Y<P&&I.push([F,V,Y,P]),D=V}return I.push([D,S,0,P]),I.filter(U=>U[1]-U[0]>.01)};for(let[P,I,D]of[[_.full,2.6,_.kf],[_.low,Mi,_.kl]]){for(let[nt,pt,Lt,J]of E(I))Lt===0&&!T&&f(D,"paint","#fbfaf7",{h:b.h,y1:b.c,x1:b.c,t:.014},nt,pt,0,.075,.014,p*(b.t/2+.006));if(!T)continue;let U=[],z=[],F=[],V=b.c+p*(b.t/2+.004);for(let[nt,pt,Lt,J]of E(I)){let ft=[[nt,Lt],[pt,Lt],[pt,J],[nt,J]],yt=(b.h?p>0:p<0)?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let wt of yt){let[ut,Ft]=ft[wt];b.h?U.push(ut,Ft,V):U.push(V,Ft,ut),z.push(b.nx,0,b.ny),F.push(ut,Ft)}}let G=new Ze;G.setAttribute("position",new te(U,3)),G.setAttribute("normal",new te(z,3)),G.setAttribute("uv",new te(F,2));let Y=Lr(G,Vs(T));Y.castShadow=!1,P.add(Y)}}}for(let x of t.elec.pts)if(x.wall){let T=Pe[x.nx?Math.abs(x.x-s)<.2?-4:Math.abs(x.x-o)<.2?-2:"in":Math.abs(x.y-r)<.2?-1:Math.abs(x.y-a)<.2?-3:"in"],b=x.kind==="board",y=b?.34:.085,_=b?.5:.085,p=b?.06:.014;T.kf.box("gloss","#f7f7f5",x.nx?p:y,_,x.nx?y:p,x.x+x.nx*.012,x.z-_/2,x.y+x.ny*.012,.004),x.kind!=="board"&&T.kf.box("paint",x.kind==="switch"?"#dcdcd8":"#55575c",x.nx?.004:.038,.038,x.nx?.038:.004,x.x+x.nx*.02,x.z-.019,x.y+x.ny*.02)}for(let x in Pe)for(let[T,b]of[[Pe[x].kf,Pe[x].full],[Pe[x].kl,Pe[x].low]]){let y=T.geos();for(let _ in y)b.add(Lr(y[_],Gs(_),_))}let m=new Gi;m.box("paint","#e9e8e4",o-s+.24,.12,a-r+.24,(s+o)/2,-.121,(r+a)/2);let M=m.geos();for(let x in M)je.add(Lr(M[x],Gs(x)));for(let x of t.rooms){let T=[],b=[],y=[];for(let S of x.cells)for(let[A,E]of[[S.x1,S.y1],[S.x1,S.y2],[S.x2,S.y2],[S.x1,S.y1],[S.x2,S.y2],[S.x2,S.y1]])T.push(A,0,E),b.push(0,1,0),y.push(E,A);let _=new Ze;_.setAttribute("position",new te(T,3)),_.setAttribute("normal",new te(b,3)),_.setAttribute("uv",new te(y,2));let p=n.floor[x.id]||n.floorAll||{bathroom:"terrazzo_tiles",wc:"terrazzo_tiles",storage:"brushed_concrete"}[x.type]||Vi.floor,v=Lr(_,Vs(p));v.castShadow=!1,v.userData={floor:x.id},je.add(v),su.set(x.id,v)}for(let x of t.items)iv(x,n.item[x.id]);for(let x of t.lights)if(x.kind==="pendant"){let T=new Gi;T.cyl("metal",Vi.dark,.006,.006,2.6-x.h-.1,x.x,x.h+.1,x.y,6),T.cyl("metal",Vi.dark,.05,.05,.025,x.x,2.6-.03,x.y,14),T.sph("glow","#fff6e6",.13,x.x,x.h,x.y,1,1,1,22);let b=T.geos();for(let y in b)Pe.in.full.add(Lr(b[y],Gs(y),y))}else x.kind;sv();let w=(s+o)/2,g=(r+a)/2,d=Math.hypot(o-s,a-r)/2+1.2;_n.target.position.set(w,0,g),_n.position.set(w-9,15,g+9.5),Object.assign(_n.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:1,far:45}),_n.shadow.camera.updateProjectionMatrix(),Ho(),pu(),ou()}function nv(i,t,e,n,s){let r=e.h?t.x:t.y,o="#fbfbf9",a=(x,T,b,y,_,p,v,S=0)=>e.h?i.box(x,T,_,p,v,b,y,e.y1+S):i.box(x,T,v,p,_,e.x1+S,y,b),l=r-t.w/2,c=r+t.w/2;if(t.kind==="win"){let x=s-n;for(let y of[l+.03,c-.03])a("paint",o,y,n,.06,x,.1);a("paint",o,r,n,t.w,.06,.1),a("paint",o,r,s-.06,t.w,.06,.1);let T=Math.max(1,Math.round(t.w/.75));for(let y=1;y<T;y++)a("paint",o,l+t.w*y/T,n,.055,x,.08);x>1.3&&a("paint",o,r,n+x*.68,t.w,.045,.07),a("pane","#e9f1f5",r,n,t.w-.04,x,.012);let b=e.i===-1||e.i===-4?1:-1;a("gloss",o,r,n-.02,t.w+.1,.03,.16,b*.1);return}let h=e.t+.03;for(let x of[l-.02,c+.02])a("paint",o,x,0,.05,s+.04,h);if(a("paint",o,r,s,t.w+.09,.045,h),t.kind==="open")return;let u=t.hinge<0?l+.02:c-.02,f=(t.kind==="entry",1),m=(e.h?t.ny:t.nx)*f,M=t.w-.04,w=t.kind==="entry"?Vi.acc2:"#f7f6f2",g=m*(e.t/2+M/2);e.h?i.box("paint",w,.04,s-.02,M,u,.01,e.y1+g,.004):i.box("paint",w,M,s-.02,.04,e.x1+g,.01,u,.004);let d=m*(e.t/2+M-.07);for(let x of[-1,1])e.h?i.box("metal",Vi.dark,.03,.02,.11,u+x*.035,1.02,e.y1+d-m*.03):i.box("metal",Vi.dark,.11,.02,.03,e.x1+d-m*.03,1.02,u+x*.035)}function iv(i,t){let e=new pn,n=op(i,Vi);for(let c in n){let h=Kl[i.type]||"wood",u=Lr(n[c],c===h&&t?Vs(t):Gs(c),c);u.userData={item:i.id,main:c===h},i.type==="rug"&&(u.castShadow=!1),e.add(u)}e.position.set(i.x,0,i.y),e.rotation.y=i.rot,Wo.set(i.id,e);let[s,r,o,a]=zs.o,l=je;if(i.type==="art"){let c=[Math.sin(i.rot),Math.cos(i.rot)],h=Math.abs(i.x-s)<.25?-4:Math.abs(i.x-o)<.25?-2:Math.abs(i.y-r)<.25?-1:Math.abs(i.y-a)<.25?-3:"in";l=Pe[h].full}l.add(e)}function Xo(i){let t=Wo.get(i.id);t&&(t.position.set(i.x,0,i.y),t.rotation.y=i.rot,gp(i),ou())}function fu(i,t){let e=Wo.get(i.id)?.children.find(n=>n.userData.main);e&&(ai?e.userData.o=Vs(t):e.material=Vs(t),Nn(4))}function du(i,t){for(let e of i){let n=su.get(e);n&&(n.material=Vs(t),n.userData.o=null)}Ho(),Nn(4)}function sv(){if(bi.clear(),!Dn.elec)return;let i=new Je(1,1,1);Dn.elec.circuits.forEach((t,e)=>{let n=new Gi,s=.02,r=(e%7-3)*.022;for(let a of t.seg)for(let l=1;l<a.p3.length;l++){let c=a.p3[l-1],h=a.p3[l],u=Math.abs(c[2]-h[2])>.01,f=[Math.abs(c[0]-h[0])+s,Math.abs(c[2]-h[2])+s,Math.abs(c[1]-h[1])+s];if(f[0]+f[1]+f[2]<.07)continue;let m=u?0:r;n.box("w",t.color,f[0],f[1],f[2],(c[0]+h[0])/2+m,(c[2]+h[2])/2-f[1]/2+m,(c[1]+h[1])/2+m)}let o=n.geos().w;if(o){let a=new de(o,new ji({color:t.color,transparent:!0,toneMapped:!1}));a.userData={cable:e},bi.add(a)}});for(let[t,e]of[["socket",new Ps(.06,10,8)],["switch",new Je(.1,.1,.1)],["light",new Ls(.12,.016,6,20)],["appliance",new co(.1)],["board",new Je(.42,.6,.14)]])for(let n of Dn.elec.pts.filter(s=>s.kind===t)){let s=Dn.elec.circuits[n.c],r=new de(e,new ji({color:t==="board"?"#35e07d":t==="switch"?"#ff9d3c":s?.color||"#fff",transparent:!0,toneMapped:!1}));r.position.set(n.x,n.z,n.y),t==="light"&&(r.rotation.x=Math.PI/2),t==="board"&&n.nx&&(r.rotation.y=Math.PI/2),r.userData={kind:t,cable:n.c},bi.add(r)}bi.visible=ai}var rv=-1;function qo(i=lp,t=-1,e=!0){lp=i,rv=t;for(let n of bi.children){let s=n.userData,r=s.kind?{socket:i.sockets,appliance:i.sockets,switch:i.switches,light:i.lights,board:i.board}[s.kind]:i.cables,o=t<0||s.cable===t||s.kind==="board";n.visible=!!r,n.material.opacity=o?1:.1,n.scale.setScalar(s.kind&&t>=0&&s.cable===t?1.5:1),s.kind||n.geometry.setDrawRange(0,1/0)}if(t>=0&&e){let n=bi.children.find(s=>!s.userData.kind&&s.userData.cable===t);if(n){let s=n.geometry.attributes.position.count/36;Hs("trace",1300,r=>n.geometry.setDrawRange(0,Math.ceil(s*r)*36))}}Nn()}function Ho(){je&&(je.traverse(i=>{i.isMesh&&(ai?i.material!==cp&&(i.userData.o=i.material,i.material=cp):i.userData.o&&(i.material=i.userData.o,i.userData.o=null))}),bi.visible=ai,Bs.visible=!ai,pu())}function Nr(i){if(ai=i,Ho(),qo(),i){let t=bi.children.filter(e=>!e.userData.kind);Hs("trace",1500,e=>t.forEach(n=>n.geometry.setDrawRange(0,Math.ceil(n.geometry.attributes.position.count/36*e)*36)))}Nn(4)}var ov=new kt,Bo=new kt;function pu(){let i=ai?1:ec,t=i*i*(3-2*i);oi.background.copy(ov.set("#c9ccd0")).lerp(Bo.set("#07070b"),t),zo.intensity=Xn.lerp(.98,.15,t),zo.color.set("#f4f7ff").lerp(Bo.set("#6a74c8"),t),zo.groundColor.set("#cfc4b6").lerp(Bo.set("#1c1830"),t),_n.intensity=Xn.lerp(3,.1,t),_n.color.set("#fff1dc").lerp(Bo.set("#8da2ff"),t),Si.uEnv.value=Xn.lerp(.42,.045,t);for(let e in Yn)Yn[e].isMeshStandardMaterial&&(Yn[e].envMapIntensity=Si.uEnv.value*(Yn[e].userData.e??1));Si.uNight.value=t*.82,Gs("glow").emissiveIntensity=t*1.7,Gs("pane").emissiveIntensity=Xn.lerp(.35,0,t),Gs("pane").color.set("#fff").lerp(Bo.set("#1b2233"),t),Bs.material.opacity=.22*(1-t),document.documentElement.style.setProperty("--n",t.toFixed(3)),Nn()}function mu(i,t=1100){let e=ec;Hs("night",t,n=>{ec=e+(i-e)*n,pu()})}var av=()=>ai||ec>.5;function sc(i="home",t=0){let[e,n,s,r]=zs.o,o=new B((e+s)/2,.2,(n+r)/2+.1),a=s-e,l=r-n,c={home:[-.42,.98,1],close:[-.5,.62,1],xray:[.55,.85,1],top:[0,1,.02]}[i],h=i==="close"?.62:1,u=ve.aspect<.85,f=o.clone();if(i==="close"){let p=Dn.rooms.find(S=>S.type==="living")||Dn.rooms[0],v=Dn.items.filter(S=>S.room===p.id&&["dining","sofa","island","kitchen","bed"].includes(S.type));v.length&&f.set(v.reduce((S,A)=>S+A.x,0)/v.length,.5,v.reduce((S,A)=>S+A.y,0)/v.length)}u&&a>l&&(i==="home"||i==="xray")&&(c=[-1,1.25,.4]);let m=new B(...c).normalize(),M=Math.tan(ve.fov*Math.PI/360),w=a*Math.abs(m.z)/Math.hypot(m.x,m.z)+l*Math.abs(m.x)/Math.hypot(m.x,m.z),g=(l*Math.abs(m.z)/Math.hypot(m.x,m.z)+a*Math.abs(m.x)/Math.hypot(m.x,m.z))*m.y+2.6*(1-m.y),d=Math.max(w/2/M/ve.aspect*1.12,g/2/M*1.3)*h+(i==="close"?2:1.5),x=f.clone().addScaledVector(m,d);if(u&&i!=="close"){let p=ve.clone(),v=new B;p.clearViewOffset();let S=5,A=90;for(let E=0;E<18;E++){let P=(S+A)/2;p.position.copy(f).addScaledVector(m,P),p.lookAt(f),p.updateMatrixWorld();let I=!0;for(let D of[e,s])for(let U of[n,r])for(let z of[0,2.6])v.set(D,z,U).project(p),(Math.abs(v.x)>.95||Math.abs(v.y)>.7)&&(I=!1);I?A=P:S=P}x.copy(f).addScaledVector(m,A)}if(!t){ve.position.copy(x),we.target.copy(f),we.update();return}let T=ve.position.clone(),b=we.target.clone(),y=new ii().setFromVector3(T.clone().sub(b)),_=new ii().setFromVector3(x.clone().sub(f));Hs("cam",t,p=>{we.target.lerpVectors(b,f,p),ve.position.setFromSpherical(new ii(y.radius+(_.radius-y.radius)*p,y.phi+(_.phi-y.phi)*p,y.theta+(_.theta-y.theta)*p)).add(we.target)})}function lv(i,t,e=1){let n=new ii().setFromVector3(ve.position.clone().sub(we.target)),s=n.theta,r=n.radius;Hs("cam",t,o=>{n.theta=s+i*o,n.radius=r*(1+(e-1)*o),ve.position.setFromSpherical(n).add(we.target)})}function cv(){if(!je)return;let i=ve.position.x-we.target.x,t=ve.position.z-we.target.z,e=Math.hypot(i,t)||1,n={"-1":-t/e,"-2":i/e,"-3":t/e,"-4":-i/e},s=!1;for(let r in n){let o=Pe[r],a=o.low.visible?n[r]>.3:n[r]>.4;o.low.visible!==a&&(o.low.visible=a,o.full.visible=!a,s=!0)}s&&(le.shadowMap.needsUpdate=!0)}function rc(){let i=[...Wo.values()],t=Object.values(Pe);i.forEach((e,n)=>e.visible=!1),Hs("rise",1900,(e,n)=>{let s=1-(1-Math.min(1,n/.45))**3;t.forEach(r=>{r.full.scale.y=r.low.scale.y=Math.max(.01,s)}),i.forEach((r,o)=>{let a=.32+.4*o/i.length,l=Math.min(1,Math.max(0,(n-a)/.26));r.visible=l>0,r.position.y=(1-l)**2*1.9}),(++tv%4===0||n===1)&&(le.shadowMap.needsUpdate=!0)},!0)}function Hs(i,t,e,n){gs=gs.filter(s=>s.k!==i),gs.push({k:i,t0:performance.now(),ms:t,f:e}),e(0,0),Nn()}var gu=new yo,up=new At,hv=new hn(new B(0,1,0),0),nu=new B,mp=(i,t)=>{let e=le.domElement.getBoundingClientRect();up.set((i-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),gu.setFromCamera(up,ve)};function xu(i,t){mp(i,t);let e=a=>{for(;a;){if(!a.visible)return!1;a=a.parent}return!0},n=gu.intersectObject(je,!0).find(a=>e(a.object));if(!n)return null;let s=n.object.userData;if(s.item)return{kind:"item",id:s.item,p:n.point};if(s.floor!==void 0)return{kind:"floor",room:s.floor};let r=n.face.normal,o=Tn(Dn.rooms,n.point.x+r.x*.3,n.point.z+r.z*.3);return o&&Math.abs(r.y)<.5?{kind:"wall",room:o.id}:null}function oc(i,t){return mp(i,t),gu.ray.intersectPlane(hv,nu)?{x:nu.x,y:nu.z}:null}function gp(i,t=!0){if(Dr.clear(),!i)return;let e=i.w+.14,n=i.d+.14,s=new ji({color:t?"#9b6bff":"#ff4d5e",toneMapped:!1});for(let[r,o,a,l]of[[e,.035,0,-n/2],[e,.035,0,n/2],[.035,n,-e/2,0],[.035,n,e/2,0]]){let c=new de(new Je(r,.012,o),s);c.position.set(a,.03,l),Dr.add(c)}Dr.position.set(i.x,0,i.y),Dr.rotation.y=i.rot}function wi(i,t){gp(i,t),Nn()}var ac=i=>{we.enabled=!i};function uv(i,t,e=0){let n=new B(i,e,t).project(ve),s=le.domElement.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}var $l=0,ko=0,iu;function _u(i,t){if(!t||!je){$l=i;return}iu||=le.domElement;for(let s of gs){let r=Math.min(1,(i-s.t0)/s.ms);s.f(r<.5?2*r*r:1-(-2*r+2)**2/2,Math.max(0,r)),r>=1&&(s.done=1),ds=Math.max(ds,1),(s.k==="cam"||s.k==="rise"||s.k==="night")&&(Ql=i)}gs=gs.filter(s=>!s.done),we.update(),ds&&ms&&(Ql=i);let e=i-Ql<160,n=()=>{le.setPixelRatio(cu()),le.setSize(iu.clientWidth,iu.clientHeight,!1)};if(ds){if(e){let s=i-$l;if(ks)ks=!1,ko=30,n();else{ko=ko*.8+Math.min(s,200)*.2;let r=ko>42?Math.max(ms?.6:.5,ps*.85):ko<20?Math.min(1,ps*1.1):ps;Math.abs(r-ps)>.05&&(ps=r,n())}}}else{if(ks||e){$l=i;return}ks=!0,ds=1,n()}$l=i,ds--,cv(),le.render(oi,ve)}var fv=()=>({calls:le.info.render.calls,tri:le.info.render.triangles,q:ps,sharp:ks}),yu=()=>(ks=!0,le.setPixelRatio(cu()),le.setSize(le.domElement.clientWidth,le.domElement.clientHeight,!1),le.render(oi,ve),le.domElement.toDataURL("image/png"));function vu(){let i=ai;i&&(ai=!1,Ho());let t=je.clone();t.traverse(o=>{o.isMesh&&(o.visible=!0)}),t.children.slice().forEach(o=>{Object.values(Pe).some((a,l)=>a.low===o)&&(o.visible=!1)});let e=new Set(Object.values(Pe).map(o=>je.children.indexOf(o.low))),n=new Set(Object.values(Pe).map(o=>je.children.indexOf(o.full)));[...t.children].forEach((o,a)=>{e.has(a)&&t.remove(o),n.has(a)&&(o.visible=!0)}),i&&(ai=!0,Ho());let r=new Map;return t.traverse(o=>{if(o.isMesh&&o.material.isMeshLambertMaterial){let a=o.material;if(!r.has(a)){let l=Object.keys(Yn).find(c=>Yn[c]===a)||"";r.set(a,new Oi({name:l.replace(/^p_/,""),color:a.color,map:a.map,normalMap:a.normalMap,normalScale:a.normalScale,vertexColors:a.vertexColors,transparent:a.transparent,opacity:a.opacity,side:a.side,roughness:l==="wood"?.6:.92}))}o.material=r.get(a)}}),new hs().parseAsync(t,{binary:!0,onlyVisible:!0,maxTextureSize:512})}var Ai=i=>document.querySelector(i),Le=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},dv={dice:'<path d="M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6"/>',next:'<path d="m9 5 7 7-7 7"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',xray:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 12h8M12 8v8"/>',mat:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',style:'<path d="M5 12V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M3 12h3v4h12v-4h3v6H3zM6 18v2M18 18v2"/>',down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',rot:'<path d="M4 12a8 8 0 1 1 2.5 5.8M4 19v-5h5"/>',undo:'<path d="M9 7 4 12l5 5M4 12h10a6 6 0 0 1 6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="m6 12.5 4 4 8-9"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',view:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'},Ru=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dv[i]}</svg>`,pv=["Outline","Walls","Rooms","Doors","Windows","Furnish","Lighting","Electrical","Final"],Pt=Xu(),st={},Hi={d:1,w:3,f:2},Wt=9,ze=!0,Fr="scandi",Ti=new Set,Qe={floor:{},wall:{},item:{}},Et={s:50,ox:0,oy:0,W:0,H:0,dpr:1},Rt={step:Wt,pop:0,focus:-1,trace:0,off:Ti,sel:null,selWall:null,hover:null},Mn=!0,Ys=!0,Ee=null,Kt=null,Ur=!1,yn=!1,Te=null,Or=!0,Xs=[],Ws={sockets:1,switches:1,lights:1,cables:1,board:1},li=Ai("#plan"),mv=li.getContext("2d"),Cu=Ai("#view"),{ctl:yS}=au(Cu,matchMedia("(pointer:coarse)").matches);function Ve(i=0){i<=0&&(st.rooms=Gr(Pt)),i<=1&&(st.doors=qu(Pt,st.rooms,Hi.d)),i<=2&&(st.windows=Yu(Pt,st.rooms,st.doors,Hi.w)),i<=3&&(st.items=Ju(Pt,st.rooms,st.doors,st.windows,Hi.f),Ee=Rt.sel=null,Qe.item={}),i<=4&&(st.lights=Ku(st.rooms,st.items)),i<=5&&(st.lm=$u(Pt,st.rooms,st.lights,Ti),st.glow=gv(st.lm)),i!==5&&(st.elec=ju(Pt,st.rooms,st.doors,st.items,st.lights),Rt.focus=-1),i<=1&&(Qe.floor={},Qe.wall={}),Ys=!0,Mn=!0}function gv({W:i,D:t,px:e}){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d"),r=s.createImageData(i,t);for(let o=0;o<i*t;o++){for(let a=0;a<3;a++){let l=(e[o*3+a]/330)**1.9*[1.25,1,.8][a];r.data[o*4+a]=12+243*(1-Math.exp(-l*1.5))}r.data[o*4+3]=255}return s.putImageData(r,0,0),n}var Ae=()=>{Xs.push(JSON.stringify({S:Pt,doors:st.doors,windows:st.windows,items:st.items,seeds:Hi})),Xs.length>60&&Xs.shift()};function yp(){let i=Xs.pop();if(!i)return ln("Nothing to undo");let t=JSON.parse(i);Pt=t.S,Hi=t.seeds,st.rooms=Gr(Pt),st.doors=t.doors,st.windows=t.windows,st.items=t.items,Ee=Rt.sel=Rt.selWall=null,Ve(4),xs(),Br(),ke()}function Br(i){Pt.empty||!ze||(Ys&&(ic(Pt,st,Fr,Qe),Ys=!1),i&&rc())}function xs(){let[i,t,e,n]=Pt.empty?[0,0,14,10]:Pt.o,s=Kt&&Et.W>820?320:0,r=Et.W<700?118:104,o=Et.W<700?Kt?Et.H*.44:170:120,a=Et.W<700?44:70,l=Et.W-s-a-(Et.W<700?16:40),c=Et.H-r-o;Et.s=Math.max(12,Math.min(l/(e-i+.3),c/(n-t+.3))),Et.ox=a+(l-(e-i)*Et.s)/2-i*Et.s,Et.oy=r+(c-(n-t)*Et.s)/2-t*Et.s,Mn=!0}function vp(){Et.W=innerWidth,Et.H=innerHeight,Et.dpr=Math.min(devicePixelRatio||1,2),li.width=Et.W*Et.dpr,li.height=Et.H*Et.dpr,hu(Et.W,Et.H),xs()}var Su=0;addEventListener("resize",()=>{vp(),ze&&Math.abs(Su-Et.W/Et.H)>.2&&sc(),Su=Et.W/Et.H});function lc(i,t=i===9){Pt.empty&&i>1&&(ln("Drag out an outline first"),i=1,t=!1);let e=ze;Wt=Rt.step=i,Rt.pop=performance.now(),Rt.focus=-1,Rt.selWall=null,Kt=i===8&&!t?"circuits":null,Ee&&(Ee=Rt.sel=null,wi(null)),wu(t,e),vn(),xs()}function wu(i,t=ze){ze=i,document.body.classList.toggle("three",i),i&&!t&&(Br(!0),yn&&Nr(yn)),Zo()}var Zo=()=>document.body.classList.toggle("lightbg",ze&&!Ur&&!yn);function vn(){xv(),ke(),Jo()}function xv(){let i=Ai("#rail");i.innerHTML="",pv.forEach((e,n)=>{let s=n+1,r=Le("button","pill"+(s===Wt?" on":s<Wt?" done":""),`<i>${s<Wt?Ru("check"):s}</i>${e}`);r.dataset.step=s,s===Wt&&r.setAttribute("aria-current","step"),r.onclick=()=>lc(s),i.append(r)});let t=i.querySelector(".on");t&&i.scrollTo({left:t.offsetLeft-i.clientWidth/2+t.clientWidth/2,behavior:"smooth"}),document.querySelectorAll("#mode button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.m==="3d"===ze))}var _v={1:"Drag an edge to resize the home",2:"Drag to draw a wall. Tap a wall to select it, then drag to move it",3:"Tap a room to change what it is",4:"Tap a wall to add a door, tap a door to remove it",5:"Tap an outer wall to add a window, tap a window to remove it",6:"Drag any piece, it snaps back to the wall",7:"Tap a room to switch its lights",8:"Pick a circuit to trace it back to the board"};function ke(){let i=Ai("#bar"),t=Ai("#hint");i.innerHTML="",t.textContent=ze?"":Pt.empty?"Drag out the outer walls":_v[Wt]||"Tap a step to edit it";let e=(n,s,r,o,a="")=>{let l=Le("button","btn "+a,Ru(s)+`<span>${r}</span>`);return l.id=n,l.onclick=o,i.append(l),l};if(ze){let n=Ee&&st.items.find(s=>s.id===Ee);n&&(e("rotate","rot","Rotate",()=>{Ae(),Tu(n)}),e("remove","trash","Remove",()=>{Ae(),Au(n)})),e("night",Ur?"sun":"moon",Ur?"Day":"Night",()=>{Ur=!Ur,yn&&(yn=!1,Nr(!1),Kt=Kt==="x"?null:Kt),mu(Ur?1:0),Zo(),vn()}),e("xray","xray","X-ray",()=>{yn=!yn,Nr(yn),Kt=yn?"x":null,Rt.focus=-1,Zo(),vn()},yn?"on":""),e("materials","mat","Materials",()=>{Kt=Kt==="mat"?null:"mat",Kt&&!Te&&(Te={kind:"floor",room:(st.rooms.find(s=>s.type==="living")||st.rooms[0]).id}),vn()},Kt==="mat"?"on":""),e("styles","style",fs[Fr].n,()=>{Kt=Kt==="style"?null:"style",vn()},Kt==="style"?"on":""),e("shuffle","dice","Refurnish",()=>{Ae(),Hi.f++,Ve(3),Br(!0),vn(),ln(`New layout \xB7 ${st.items.length} pieces`)},"main"),e("export","down","Export",()=>{Kt=Kt==="export"?null:"export",vn()},Kt==="export"?"on":"");return}if(Wt===1&&e("blank","plus","Start blank",()=>{Ae(),Pt={o:[0,0,0,0],empty:!0,walls:[],anchors:[]},st={rooms:[],doors:[],windows:[],items:[],lights:[],elec:null},vn(),xs()}),Wt===2&&Rt.selWall!=null&&e("delwall","trash","Delete wall",()=>Mp()),Wt===4&&e("rand","dice","Randomize doors",()=>{Ae(),Hi.d++,Ve(1),Rt.pop=performance.now(),ln(`New layout \xB7 ${st.doors.length} doors`)},"main"),Wt===5&&e("rand","dice","Randomize windows",()=>{Ae(),Hi.w++,Ve(2),Rt.pop=performance.now(),ln(`New layout \xB7 ${st.windows.length} windows`)},"main"),Wt===6){let n=Ee&&st.items.find(s=>s.id===Ee);n&&(e("rotate","rot","Rotate",()=>{Ae(),Tu(n)}),e("remove","trash","Remove",()=>{Ae(),Au(n)})),e("rand","dice","Randomize",()=>{Ae(),Hi.f++,Ve(3),Rt.pop=performance.now(),ke(),ln(`New variation \xB7 ${st.items.length} pieces`)},"main")}Wt===7&&e("all",Ti.size?"sun":"moon",Ti.size?"All on":"All off",()=>{Ti.size?Ti.clear():st.rooms.forEach(n=>Ti.add(n.id)),Ve(5),ke()}),Xs.length&&e("undo","undo","Undo",yp,"ico"),Wt<9&&e("next",Wt===8?"view":"next",Wt===8?"Make it 3D":"Next",()=>lc(Wt+1),"next"+(Wt<4||Wt>6?" main":""))}var yv=i=>i.kind==="item"?(st.items.find(t=>t.id===i.id)?.type||"").replace("tvunit","TV unit").replace("coatbench","coat bench").replace("officechair","office chair").replace("floorlamp","floor lamp").replace("sidetable","side table").replace(/^\w/,t=>t.toUpperCase()):`${Xi[st.rooms.find(t=>t.id===i.room)?.type||"living"].n} ${i.kind}`;function Jo(){lu(ze&&Kt&&Et.W>820?310:0,ze&&Kt&&Et.W<=700?Et.H*.3:0);let i=Ai("#side");if(i.className=Kt?"open "+Kt:"",!Kt){i.innerHTML="";return}i.innerHTML="";let t=(e,n)=>{let s=Le("header","",`<div><h2>${e}</h2>${n?`<p>${n}</p>`:""}</div>`),r=Le("button","close",Ru("x"));r.setAttribute("aria-label","Close"),r.onclick=()=>{Kt=null,yn&&(yn=!1,Nr(!1),Zo()),Rt.focus=-1,vn(),xs()},s.append(r),i.append(s)};if(Kt==="circuits"||Kt==="x"){let e=st.elec,n=e.pts.filter(o=>o.kind==="socket"||o.kind==="appliance").length,s=e.pts.filter(o=>o.kind==="switch").length;if(t(Kt==="x"?"X-ray":"Circuits",`${n} outlets \xB7 ${s} switches \xB7 ${Math.round(e.circuits.reduce((o,a)=>o+a.len,0))} m of cable`),Kt==="x"){let o=Le("div","chips");for(let[a,l]of[["sockets","Sockets"],["switches","Switches"],["lights","Lights"],["cables","Cable runs"],["board","Board"]]){let c=Le("button","chip"+(Ws[a]?" on":""),l);c.setAttribute("aria-pressed",!!Ws[a]),c.onclick=()=>{Ws[a]=Ws[a]?0:1,c.classList.toggle("on"),c.setAttribute("aria-pressed",!!Ws[a]),qo(Ws,Rt.focus,!1)},o.append(c)}i.append(o)}let r=Le("div","list");e.circuits.forEach((o,a)=>{let l=Le("button","row"+(Rt.focus===a?" on":""),`<i style="--c:${o.color}"></i><b>${o.id}</b><span>${o.name}<small>${o.A} A \xB7 ${o.mm} mm\xB2 \xB7 RCD 30 mA</small></span><em>${o.len.toFixed(0)} m</em>`);l.dataset.c=a,l.onclick=()=>{Rt.focus=Rt.focus===a?-1:a,Rt.trace=performance.now(),Mn=!0,r.querySelectorAll(".row").forEach((c,h)=>c.classList.toggle("on",h===Rt.focus)),ze&&qo(Ws,Rt.focus)},r.append(l)}),i.append(r)}if(Kt==="mat"){let e=Te.kind==="item"?Kl[st.items.find(c=>c.id===Te.id)?.type]==="fabric"?"fabric":"wood":Te.kind,n=Te.kind!=="item";t("Materials",yv(Te));let s=Le("input","search");if(s.type="search",s.placeholder="Search materials",s.setAttribute("aria-label","Search materials"),i.append(s),n){let c=Le("div","chips");for(let[h,u]of[[!0,Te.kind==="floor"?"All floors":"All walls"],[!1,"This room"]]){let f=Le("button","chip"+(Or===h?" on":""),u);f.setAttribute("aria-pressed",Or===h),f.onclick=()=>{Or=h,Jo()},c.append(f)}i.append(c)}let r=Le("div","grid"),o=window.PBR.filter(c=>e==="wood"?/oak|parquet|wood|marble/i.test(c.id+c.name):c.cat===e),a=Te.kind==="item"?Qe.item[Te.id]:Qe[Te.kind][Te.room]||Qe[Te.kind+"All"]||Te.kind==="floor"&&fs[Fr].floor,l=c=>{r.innerHTML="";let h=o.filter(u=>u.name.toLowerCase().includes(c));h.forEach(u=>{let f=Le("button","sw"+(a===u.id?" on":""),`<span style="background-image:url(${u.d})"></span>${u.name}`);f.dataset.m=u.id,f.onclick=()=>{vv(u.id),r.querySelectorAll(".sw").forEach(m=>m.classList.toggle("on",m===f)),ln("Applied \xB7 "+u.name)},r.append(f)}),h.length||r.append(Le("p","none","No match. Try \u201Coak\u201D or \u201Ctile\u201D."))};s.oninput=()=>l(s.value.trim().toLowerCase()),l(""),i.append(r)}if(Kt==="style"){t("Interior style");let e=Le("div","list");for(let n in fs){let s=fs[n],r=Le("button","row sty"+(n===Fr?" on":""),`<span class="sws">${[s.wood,s.fab,s.fab2,s.acc].map(o=>`<i style="--c:${o}"></i>`).join("")}</span><span>${s.n}</span>`);r.dataset.s=n,r.onclick=()=>{Fr=n,Qe.floorAll=null,Qe.item={},Ys=!0,Br(),vn()},e.append(r)}i.append(e)}if(Kt==="export"){t("Export");let e=Le("div","list"),n=(s,r,o,a)=>{let l=Le("button","row",`<span>${r}<small>${o}</small></span>`);l.id=s,l.onclick=a,e.append(l)};n("glb","3D model, .glb","Blender, Unity, Unreal",async()=>{ln("Packing the model");let s=await vu();bu(URL.createObjectURL(new Blob([s],{type:"model/gltf-binary"})),"home.glb"),ln(`Saved home.glb \xB7 ${(s.byteLength/1e6).toFixed(1)} MB`)}),n("png3","3D picture, .png","This view",()=>bu(yu(),"home.png")),n("png2","Floor plan, .png","Furnished plan",()=>{let s=document.createElement("canvas");s.width=2400,s.height=1800;let[r,o,a,l]=Pt.o,c=Math.min(2e3/(a-r),1500/(l-o));pc(s.getContext("2d"),{s:c/2,ox:(1200-(r+a)*c/2)/2,oy:(900-(o+l)*c/2)/2,W:1200,H:900,dpr:2},Pt,st,{...Rt,step:9,now:1e9,pop:0,sel:null}),bu(s.toDataURL(),"plan.png")}),i.append(e)}}function bu(i,t){let e=Le("a");e.href=i,e.download=t,document.body.append(e),e.click(),e.remove()}function vv(i){if(Te.kind==="item"){let e=st.items.find(s=>s.id===Te.id);if(!e)return;st.items.filter(s=>s===e||s.type===e.type&&["chair","stool"].includes(s.type)).forEach(s=>{Qe.item[s.id]=i,fu(s,i)});return}if(Te.kind==="floor"){Or?(Qe.floorAll=i,Qe.floor={}):Qe.floor[Te.room]=i,du(Or?st.rooms.map(e=>e.id):[Te.room],i);return}Or?(Qe.wallAll=i,Qe.wall={}):Qe.wall[Te.room]=i,Ys=!0;let t=Ee;Br(),t&&wi(st.items.find(e=>e.id===t))}var xp;function ln(i){let t=Ai("#toast");t.textContent=i,t.classList.add("show"),clearTimeout(xp),xp=setTimeout(()=>t.classList.remove("show"),1900)}function Tu(i){i.rot=(i.rot+Math.PI/2)%(Math.PI*2);let t=jo(Pt,st.rooms,st.doors,st.items,{...i,type:"chair"},i.x,i.y);i.x=t.x,i.y=t.y,ze&&Xo(i),Iu()}function Au(i){st.items=st.items.filter(t=>t!==i),Ee=Rt.sel=null,Ve(4),Br(),ze&&wi(null),vn()}function Iu(){Ve(4),Ys=!ze,ze&&uu(st)}function Mp(){Ae(),Pt.walls.splice(Rt.selWall,1),Rt.selWall=null,Ve(0),ke()}var Yo=i=>({x:(i.clientX-Et.ox)/Et.s,y:(i.clientY-Et.oy)/Et.s}),_p=i=>JSON.parse(JSON.stringify(i)),Ut=null,qs=new Map;function Eu(i,t,e){let n=[],s=11/Et.s,r=fn(Pt).filter(l=>l.i!==e),o,a;for(let l of r){for(let c of l.h?[l.x1,l.x2]:[l.x1])Math.abs(c-i)<s&&(o==null||Math.abs(c-i)<Math.abs(o-i))&&(o=c);for(let c of l.h?[l.y1]:[l.y1,l.y2])Math.abs(c-t)<s&&(a==null||Math.abs(c-t)<Math.abs(a-t))&&(a=c)}return o!=null&&n.push({x:o}),a!=null&&n.push({y:a}),{x:o??Math.round(i*10)/10,y:a??Math.round(t*10)/10,g:n}}var Pu=i=>fn(Pt).map(t=>{let e=t.h?i.x:i.y,n=t.h?i.y:i.x,s=t.h?t.x1:t.y1,r=t.h?t.x2:t.y2;return{w:t,d:Math.abs(n-(t.h?t.y1:t.x1))+Math.max(0,s-e,e-r)}}).filter(t=>t.d<Math.max(.16,12/Et.s)).sort((t,e)=>t.d-e.d)[0]?.w,bp=i=>[...st.items].filter(t=>t.type!=="art").sort((t,e)=>t.w*t.d-e.w*e.d).sort((t,e)=>(t.type==="rug")-(e.type==="rug")).find(t=>{let e=i.x-t.x,n=i.y-t.y,s=Math.cos(t.rot),r=Math.sin(t.rot);return Math.abs(e*s-n*r)<t.w/2+.04&&Math.abs(e*r+n*s)<t.d/2+.04});li.addEventListener("pointerdown",i=>{if(li.setPointerCapture(i.pointerId),qs.set(i.pointerId,i),qs.size===2){Ut={k:"pinch"},Rt.draft=null;return}let t=Yo(i),e=Eu(t.x,t.y);if(Lu(),Pt.empty){Ut={k:"rect",x:Math.round(t.x*10)/10,y:Math.round(t.y*10)/10};return}if(Wt===1){let[n,s,r,o]=Pt.o,a=20/Et.s,l=t.x>n-a&&t.x<r+a,c=t.y>s-a&&t.y<o+a,h=[[Math.abs(t.x-n),0,c],[Math.abs(t.y-s),1,l],[Math.abs(t.x-r),2,c],[Math.abs(t.y-o),3,l]].filter(u=>u[0]<a&&u[2]).sort((u,f)=>u[0]-f[0])[0];if(h){Ae(),Ut={k:"edge",i:h[1],base:_p(Pt)};return}}if(Wt===2){let n=Pu(t);if(n&&n.i>=0&&n.i===Rt.selWall){Ae(),Ut={k:"wall",w:{...n},base:_p(Pt.walls),moved:0},ke(),Mn=!0;return}Rt.selWall=null;let[s,r,o,a]=Pt.o;if(e.x>=s&&e.x<=o&&e.y>=r&&e.y<=a){Ut={k:"draw",x:e.x,y:e.y,tap:n&&n.i>=0?n.i:null},ke();return}ke()}if(Wt===6){let n=bp(t);if(n){Ae(),Ee=Rt.sel=n.id,Ut={k:"item",it:n,dx:n.x-t.x,dy:n.y-t.y,from:{x:n.x,y:n.y,rot:n.rot}},ke(),Mn=!0;return}Ee&&(Ee=Rt.sel=null,ke(),Mn=!0)}Ut={k:"pan",x:i.clientX,y:i.clientY,ox:Et.ox,oy:Et.oy,p:t,far:0}});li.addEventListener("pointermove",i=>{if(!Ut){if(Wt===3){let e=Yo(i),n=Tn(st.rooms,e.x,e.y),s=n?n.id:null;li.style.cursor=s!=null?"pointer":"",s!==Rt.hover&&(Rt.hover=s,Mn=!0)}else if(!Pt.empty){let e=Yo(i),n=[2,4,5].includes(Wt)&&Pu(e);li.style.cursor=Wt===2?n&&n.i>=0&&n.i===Rt.selWall?n.h?"ns-resize":"ew-resize":"crosshair":n?"pointer":Wt===6&&bp(e)?"grab":""}return}if(Ut.k==="pinch"){let[e,n]=[...qs.values()],s=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY);qs.set(i.pointerId,i);let[r,o]=[...qs.values()],a=Math.hypot(r.clientX-o.clientX,r.clientY-o.clientY);wp((r.clientX+o.clientX)/2,(r.clientY+o.clientY)/2,a/s),Et.ox+=(r.clientX+o.clientX-e.clientX-n.clientX)/2,Et.oy+=(r.clientY+o.clientY-e.clientY-n.clientY)/2;return}let t=Yo(i);if(Mn=!0,Ut.k==="rect"){let e=Math.round(t.x*10)/10,n=Math.round(t.y*10)/10;Rt.draft={rect:[Math.min(e,Ut.x),Math.min(n,Ut.y),Math.max(e,Ut.x),Math.max(n,Ut.y)]}}if(Ut.k==="edge"){let e=Ut.base,n=Ut.i,s=[...e.o],r=n%2===1,o=Math.round((r?t.y:t.x)*10)/10;o=n<2?Math.min(o,s[n+2]-3):Math.max(o,s[n-2]+3);let a=s[n];s[n]=o;let l=e.walls.map(c=>c[r?1:0]).concat(e.walls.map(c=>c[r?3:2])).filter(c=>Math.abs(c-a)>.02);l.length&&(n<2?o>Math.min(...l)-1.1:o<Math.max(...l)+1.1)&&(o=n<2?Math.min(...l)-1.1:Math.max(...l)+1.1,s[n]=wn(o)),Pt.o=s,Pt.walls=e.walls.map(c=>c.map((h,u)=>u%2===(r?1:0)&&Math.abs(h-a)<.02?s[n]:h)),st.rooms=Gr(Pt)}if(Ut.k==="wall"){let e=Ut.w,n=e.h,s=n?e.y1:e.x1,r=n?[Pt.o[1]+.8,Pt.o[3]-.8]:[Pt.o[0]+.8,Pt.o[2]-.8],o=Math.max(r[0],Math.min(r[1],Math.round((n?t.y:t.x)*20)/20)),a=Eu(n?-99:t.x,n?t.y:-99,e.i);Rt.guides=null;let l=a.g.find(u=>n?u.y!=null:u.x!=null);if(l){let u=n?l.y:l.x;Math.abs(u-s)>.05&&u>r[0]&&u<r[1]&&(o=u,Rt.guides=[l])}if(Math.abs(o-s)>.04&&(Ut.moved=1),!Ut.moved)return;let c=n?e.x1:e.y1,h=n?e.x2:e.y2;Pt.walls=Ut.base.map((u,f)=>{if(u=[...u],f===e.i)return u[n?1:0]=u[n?3:2]=o,u;if(Math.abs(u[1]-u[3])<.01===n)return u;for(let M of[0,2]){let w=u[M+(n?0:1)],g=u[M+(n?1:0)];Math.abs(g-s)<.02&&w>=c-.02&&w<=h+.02&&(u[M+(n?1:0)]=o)}return u}),st.rooms=Gr(Pt)}if(Ut.k==="draw"){let e=Eu(t.x,t.y),[n,s,r,o]=Pt.o,a=(c,h,u)=>Math.max(h,Math.min(u,c)),l=Math.abs(t.x-Ut.x)>Math.abs(t.y-Ut.y);Rt.draft=l?{x1:Ut.x,y1:Ut.y,x2:a(e.x,n,r),y2:Ut.y}:{x1:Ut.x,y1:Ut.y,x2:Ut.x,y2:a(e.y,s,o)},Rt.guides=e.g.filter(c=>l?c.x!=null:c.y!=null)}if(Ut.k==="item"){let e=Ut.it,n=jo(Pt,st.rooms,st.doors,st.items,e,t.x+Ut.dx,t.y+Ut.dy);e.x=n.x,e.y=n.y,e.rot=n.rot,Rt.bad=!n.ok,Ut.ok=n.ok,Ut.mv=1}Ut.k==="pan"&&(Ut.far=Math.max(Ut.far,Math.hypot(i.clientX-Ut.x,i.clientY-Ut.y)),Ut.far>6&&(Et.ox=Ut.ox+i.clientX-Ut.x,Et.oy=Ut.oy+i.clientY-Ut.y))});var Sp=i=>{qs.delete(i.pointerId);let t=Ut;if(!t)return;if(t.k==="pinch"){qs.size||(Ut=null);return}Ut=null,Mn=!0;let e=Rt.draft;Rt.draft=Rt.guides=null;let n=Yo(i);t.k==="rect"&&(e&&e.rect[2]-e.rect[0]>3&&e.rect[3]-e.rect[1]>3?(Ae(),Pt={o:e.rect.map(wn),empty:!1,walls:[],anchors:[]},Ve(0),xs(),lc(2)):ln("Draw at least 3 \xD7 3 m")),t.k==="edge"&&(Pt.anchors=Pt.anchors.filter(r=>Tn(st.rooms,r.x,r.y)),Ve(0),xs()),t.k==="wall"&&(t.moved?Ve(0):Xs.pop());let s=e&&!e.rect&&Math.hypot(e.x2-e.x1,e.y2-e.y1)>.5;if(t.k==="draw"&&!s&&t.tap!=null&&(Rt.selWall=t.tap,ke()),t.k==="draw"&&s&&(Ae(),Pt.walls.push([e.x1,e.y1,e.x2,e.y2].map(wn)),Ve(0),Rt.selWall=Pt.walls.length-1,ln(`${st.rooms.length} rooms`),ke()),t.k==="item"){if(Rt.bad=!1,!t.mv){Xs.pop();return}t.ok||(Object.assign(t.it,t.from),ln("No room there")),Iu(),ke()}t.k==="pan"&&t.far<7&&Mv(n,i)};li.addEventListener("pointerup",Sp);li.addEventListener("pointercancel",Sp);function wp(i,t,e){let n=Math.max(12,Math.min(260,Et.s*e));e=n/Et.s,Et.ox=i-(i-Et.ox)*e,Et.oy=t-(t-Et.oy)*e,Et.s=n,Mn=!0}li.addEventListener("wheel",i=>{i.preventDefault(),wp(i.clientX,i.clientY,Math.exp(-i.deltaY*.0013))},{passive:!1});function Mv(i,t){if(!Pt.empty){if(Wt===3){let e=Tn(st.rooms,i.x,i.y);e&&bv(e,t.clientX,t.clientY);return}if(Wt===7){let e=Tn(st.rooms,i.x,i.y);e&&(Ti.has(e.id)?Ti.delete(e.id):Ti.add(e.id),Ve(5),ke());return}if(Wt===8){let e=st.elec.pts.map(n=>[Math.hypot(n.x-i.x,n.y-i.y),n]).sort((n,s)=>n[0]-s[0])[0];e&&e[0]<.35&&e[1].c!=null?(Rt.focus=e[1].c,Rt.trace=performance.now(),Jo(),Ai(".row.on")?.scrollIntoView({block:"nearest"})):(Rt.focus=-1,Jo());return}if(Wt===4||Wt===5){let e=Wt===4?"doors":"windows",n=st[e].findIndex(f=>Math.abs(f.h?i.x-f.x:i.y-f.y)<f.w/2&&Math.abs(f.h?i.y-f.y:i.x-f.x)<Math.max(.2,14/Et.s));if(n>=0){Ae(),st[e].splice(n,1),Ve(Wt===4?2:3),ke();return}let s=Pu(i);if(!s||Wt===5&&!s.ext)return;let r=s.h?i.x:i.y,o=Wt===4?.82:1.2,a=Tn(st.rooms,i.x+(s.h?0:.3),i.y+(s.h?.3:0))||Tn(st.rooms,i.x-(s.h?0:.3),i.y-(s.h?.3:0)),l=a?.edges.find(f=>f.h===s.h&&Math.abs(f.c-(s.h?s.y1:s.x1))<.02&&r>f.a&&r<f.b);if(!l||l.b-l.a<o+.2)return ln("Too narrow here");let c=Math.max(l.a+o/2+.12,Math.min(l.b-o/2-.12,r)),h=zr(l,c,o,Wt===4?l.ext?"entry":"door":"win",c<(l.a+l.b)/2?-1:1);Wt===5&&(h.sill=.8,h.head=2.3);let u=Sn(h,.1,.05);if([...st.doors,...st.windows].some(f=>{let m=Sn(f,.1);return u.x1<m.x2&&u.x2>m.x1&&u.y1<m.y2&&u.y2>m.y1}))return ln("Something is already there");Ae(),st[e].push(h),Ve(Wt===4?2:3),Rt.pop=-1e4,ke()}}}function bv(i,t,e){let n=Ai("#menu");n.innerHTML="";for(let o in Xi){let a=Le("button",i.type===o?"on":"",`<i style="--c:${Xi[o].c}"></i>${Xi[o].n}`);a.onclick=()=>{Ae(),Pt.anchors=Pt.anchors.filter(l=>Tn(st.rooms,l.x,l.y)!==i),Pt.anchors.unshift({x:(i.main.x1+i.main.x2)/2,y:(i.main.y1+i.main.y2)/2,t:o}),Ve(0),Lu(),ke()},n.append(a)}n.hidden=!1;let s=n.offsetWidth,r=n.offsetHeight;n.style.left=Math.max(8,Math.min(innerWidth-s-8,t-s/2))+"px",n.style.top=Math.max(60,Math.min(innerHeight-r-90,e+14))+"px"}var Lu=()=>{Ai("#menu").hidden=!0},ge=null;Cu.addEventListener("pointerdown",i=>{let t=yn?null:xu(i.clientX,i.clientY);if(ge={x:i.clientX,y:i.clientY,h:t,far:0},t&&t.kind==="item"&&t.id===Ee){let e=st.items.find(s=>s.id===Ee),n=oc(i.clientX,i.clientY);e&&n&&(ge.it=e,ge.dx=e.x-n.x,ge.dy=e.y-n.y,ge.from={x:e.x,y:e.y,rot:e.rot},ac(!0))}},!0);Cu.addEventListener("pointermove",i=>{if(ge&&(ge.far=Math.max(ge.far,Math.hypot(i.clientX-ge.x,i.clientY-ge.y)),ge.it&&ge.far>4)){ge.mv||(ge.mv=1,Ae());let t=oc(i.clientX,i.clientY);if(!t)return;let e=jo(Pt,st.rooms,st.doors,st.items,ge.it,t.x+ge.dx,t.y+ge.dy);ge.it.x=e.x,ge.it.y=e.y,ge.it.rot=e.rot,ge.ok=e.ok,Xo(ge.it),wi(ge.it,e.ok)}});addEventListener("pointerup",()=>{let i=ge;if(ge=null,!i)return;if(ac(!1),i.it&&i.mv){i.ok||(Object.assign(i.it,i.from),ln("No room there")),Xo(i.it),Iu();return}if(i.far>6||yn)return;let t=i.h;if(!t){Ee=null,wi(null),ke();return}Te=t,t.kind==="item"?(Ee=t.id,wi(st.items.find(e=>e.id===Ee))):(Ee=null,wi(null)),Kt==="mat"&&Jo(),ke()});addEventListener("keydown",i=>{if(i.target.tagName==="INPUT")return;let t=i.key.toLowerCase();(i.ctrlKey||i.metaKey)&&t==="z"&&(i.preventDefault(),yp());let e=Ee&&st.items.find(n=>n.id===Ee);t==="r"&&e&&!i.ctrlKey&&!i.metaKey&&(Ae(),Tu(e)),(t==="delete"||t==="backspace")&&(e?(Ae(),Au(e)):Wt===2&&Rt.selWall!=null&&Mp()),t==="escape"&&(Lu(),(Kt==="mat"||Kt==="style"||Kt==="export")&&(Kt=null,vn()))});document.querySelectorAll("#mode button").forEach(i=>i.onclick=()=>{let t=i.dataset.m==="3d";if(t!==ze){if(t&&Pt.empty)return ln("Drag out an outline first");t?(Wt=Rt.step=9,Kt=null,wu(!0,!1)):(Wt=Rt.step=6,Kt=null,Rt.pop=performance.now(),wu(!1)),vn(),xs()}});function Tp(i){_u(i,ze),!ze&&Mn&&(Mn=!1,Rt.now=i,pc(mv,Et,Pt,st,Rt)&&(Mn=!0)),requestAnimationFrame(Tp)}Ve(0);vp();Su=Et.W/Et.H;document.body.classList.add("three");ic(Pt,st,Fr,Qe);Ys=!1;sc();Zo();vn();rc();requestAnimationFrame(Tp);document.fonts?.ready.then(()=>Mn=!0);window.app={G:Mu,go:lc,get D(){return st},get S(){return Pt},V:Et};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
