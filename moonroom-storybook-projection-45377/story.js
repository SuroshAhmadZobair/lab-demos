const tau=Math.PI*2,S=Math.sin,C=Math.cos
function ease(a,b,t){let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
const gold='#ffe293',ice='#6efbff',pink='#ff79cf'
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function box(x,y,w,h,c,d=2){g.strokeStyle=c;g.lineWidth=d;g.strokeRect(x,y,w,h)}
function grad(y,h,...colors){let f=g.createLinearGradient(0,y,0,y+h);colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f}
function glow(x,y,r,c){let f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c);f.addColorStop(1,c.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,f)}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()}
function path(p,c,s,d=1){
 let a=new Path2D(p)
 if(c){g.fillStyle=c;g.fill(a)}
 if(s){g.lineWidth=d;g.strokeStyle=s;g.stroke(a)}
}
function star(x,y,r,c=gold){
 g.save();g.translate(x,y);g.scale(r,r)
 path('M0 -1 Q.06 -.09 .78 0 Q.06 .09 0 1 Q-.06 .09 -.78 0 Q-.06 -.09 0 -1',c);g.restore()
}
let seed=47
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const dust=Array.from({length:630},()=>[rand(),rand(),rand()])
function owl(x,y,t,k){
 g.save();g.translate(x,y);g.scale(k,k)
 glow(0,0,85,'#36caffbd')
 path('M0 10 Q-36 5 -51 26 L-37 25 L-38 31 Q-24 14 0 18','#ff3878')
 for(let side of [-1,1]){
 g.save();g.scale(side,1);g.rotate(.75*S(t*15))
 path('M12 1 Q31 -6 52 -21 Q51 0 41 -1 Q39 9 31 8 Q27 17 13 13Z',grad(-16,34,'#fffada','#63eaff','#4777ff'),ice,2);g.restore()
 }
 dot(0,5,21,'#65caff')
 path('M-21 -23 L-10 -16 Q0 -20 10 -16 L21 -23 L19 -3 Q20 16 0 15 Q-20 16 -19 -3Z','#faf1cb',gold,2)
 for(let s of [-1,1]){dot(s*9,-3,8,'#211443');dot(s*8,-6,3,'white');dot(s*6,24,3,gold)}
 path('M-4 3 L4 3 L0 9Z','#ff8200')
 path('M-17 11 Q0 16 17 11 L16 17 Q0 22 -16 17Z','#ff357a')
 star(0,-29,9);g.restore()
}
function book(t){
 let o=ease(4.85,6.65,t),s=ease(3.2,4.6,t)
 if(!s)return
 g.save();g.translate(514,347);g.scale(s,s)
 glow(0,0,186,'#c347ffab')
 g.translate(-63*(1-o),0)
 function cover(){
 rect(-2,-95,132,190,grad(-95,190,'#fc5caa','#692cc9','#371066'))
 box(-2,-95,132,190,gold,5);box(6,-86,115,172,gold)
 for(let i of [-1,1])for(let x of [19,108])star(x,i*72,11)
 for(let i=0;i<24;i++)star(65+45*C(i*tau/24),50*S(i*tau/24),i%3?3:7)
 star(65,0,36);star(65,0,21,'#ff66b7');dot(65,0,5,'white')
 }
 cover()
 if(o){
 for(let side of [1,-1]){
 g.save();g.scale(side===1?1:-o,1)
 if(side<0)cover()
 path('M0 -81 Q36 -99 123 -83 L123 87 Q41 72 0 90 Z',grad(-90,180,'#fff5b0','#ffb77c','#fff0ad'),gold,3)
 for(let j=0;j<12;j++)path('M16 '+(-62+j*11)+' q38 -9 87 -2',null,'#9b4866',2)
 g.restore()
 }
 for(let i=0;i<5;i++){
 let k=C(Math.PI*ease(i*.09,.64+i*.09,o))
 g.save();g.scale(k,1);path('M0 -81 Q55 -111 117 -88 L117 82 Q41 68 0 90 Z','#fffac2','#ffae5d',2);g.restore()
 }
 glow(0,0,150*o,'#fffce7ef')
 }
 g.restore()
}
function tower(x,y,w,h,t,i){
 g.save();g.translate(x,y)
 rect(-w/2,0,w,h,grad(0,h,'#fff6cb','#ff98b8','#8943b4','#31206f'))
 rect(0,0,w/2,h,'#60269270')
 path('M'+(-w*.73)+' 1 Q'+(-w*.24)+' '+(-w*.56)+' 0 '+(-w*1.72)+' Q'+(w*.22)+' '+(-w*.56)+' '+(w*.73)+' 1Z',grad(-w*1.72,w*1.72,'#ffd688','#ff3a98','#542791'),gold,1.3)
 rect(-w*.65,0,w*1.3,3,gold)
 for(let j=0;j<h-10;j+=15)for(let k of [-.22,.22]){
 rect(k*w-2,j+6,4,8,'#351058')
 rect(k*w-1,j+7,2,6,S(i+j+t*3)>-.4?'#fff687':ice)
 }
 let a=-w*1.72
 rect(-.6,a-15,1.2,16,gold)
 path('M0 '+(a-15)+' q8 '+(5*S(t*5+i))+' 17 2 l-6 3 4 4 -15 -2Z',i%2?pink:ice)
 star(0,a-15,5);g.restore()
}
function kingdom(t){
 g.save();g.translate(514,344)
 let k=ease(7,9,t)
 g.scale(k,k);g.beginPath();g.rect(-174,-129,348,258);g.clip()
 rect(-174,-129,348,258,grad(-129,258,'#111169','#623dd6','#ff72bc','#ffb470','#273789','#181352'))
 for(let i=0;i<120;i++){
 let x=i*3-180,y=-70+23*S(i*.045+t*.6)+12*C(i*.1)
 rect(x,y-65,4,85,grad(y-65,85,'#00eaff00','#23ffed55','#42fffc00'))
 }
 glow(10,-22,125,'#ffd695');dot(10,-22,60,'#ffdf9a')
 for(let [x,y,z] of dust.slice(0,110))star(x*346-173,y*131-128,1+z*4*(1+S(t*3+x*29)), 'white')
 for(let j=0;j<3;j++){
 let p='M-176 130'
 for(let i=-176;i<=182;i+=6)p+=' L'+i+' '+(45+j*23-Math.abs(i)*.45+13*S(i*.05+j)+6*C(i*2))
 path(p+' L178 130Z',['#9141aa','#50338d','#271f6e'][j])
 }
 let rise=125*(1-ease(8.6,11.7,t))
 g.save();g.translate(0,rise)
 for(let [i,[x,y,w]] of [[-48,6,16],[42,-4,18],[-22,-21,18],[21,-27,14],[0,-50,24],[-32,15,23],[33,19,21],[0,15,32],[-58,36,13],[57,35,16]].entries())tower(x,y,w,74-y,t,i)
 path('M-9 77V57 Q0 40 9 57V77Z','#fffcad',gold,3)
 g.restore()
 path('M-174 62 Q-80 94 -40 72 Q0 64 40 72 Q103 90 174 59V130H-174Z',grad(69,61,'#793db0','#242374','#0a124a'))
 path('M0 68 C-72 89 113 78 -35 130 H46 C130 75 -49 90 0 68',grad(68,62,'#fff6a2','#ff94e8','#5ddfff'))
 for(let i=0;i<50;i++){
 let x=(i%2?1:-1)*(63+(i*47)%115),y=81+20*S(i)+i*.55,h=14+i*.55+Math.abs(x)*.25
 path('M'+(x-h*.23)+' '+y+' l'+h*.23+' '+(-h)+' l'+h*.23+' '+h+'Z',i<23?'#26307c':'#081443')
 }
 for(let [x,y,z] of dust.slice(0,74))star(x*348-174,78+y*50,1+z*3*(1+C(t*4+x*12)))
 box(-171,-126,342,252,gold,4);box(-165,-120,330,240,ice,1)
 for(let i of [-1,1])for(let j of [-1,1])star(i*163,j*118,14)
 g.restore()
}
function finale(t){
 let a=ease(11,15,t)
 g.save();g.globalAlpha*=a
 for(let [x,y,z] of dust.slice(0,200)){
 let ang=x*tau,r=190+((y*550+t*45)%550)
 star(515+C(ang)*r,343+S(ang)*r*.76,2+z*6*(1+S(t*3+y*33)),z>.5?ice:pink)
 }
 for(let [i,p] of parts.entries()){
 if(p.id===1)continue
 let book=p.name.startsWith('Book'),door=p.name.startsWith('Door')
 let [[x,y],[b],[u,v]]=p.outline,h=v-y
 let hue=(i*34+t*32)%360
 let c='hsl('+hue+' 100% 66%)'
 let d='M'+p.outline.join(' L')+'Z'
 g.save();g.globalAlpha*=ease(0,1,(t-11)*.65-Math.abs(x-520)/290)
 path(d,book?grad(y,h,'#120049',c,'#33205d'):grad(y,h,'#7839ec','#164191','#20cce7'),book?c:gold,book?1:2)
 if(book){
 rect(x+1,y+4,b-x-2,1.5,gold);rect(x+1,v-6,b-x-2,2,gold)
 star((x+b)/2,y+h*.51,3+3*S(t*4+i),'white')
 }else if(door){
 box(x+7,y+9,b-x-14,h-19,gold)
 for(let j=-2;j<=2;j++)star((x+b)/2+25*j,y+h*.5,19-Math.abs(j)*6,j%2?ice:gold)
 }else if(b-x>200){
 for(let j=0;j<33;j++)star(x+11+j*22.8,(y+v)/2+(j-16)*(y>400?.53:-.6),5+2*S(t*4+j))
 }
 g.restore()
 }
 for(let i=0;i<11;i++){
 let x=186+i*68,y=157-i*1.73,h=i===5?89:i%2?43:67
 path('M'+(x-34)+' '+y+' q24 -12 34 '+(-h)+' q12 '+(h-12)+' 34 '+h+'Z',grad(y-h,h,'#1cf8ef','#a124d7','#221660'),gold,2)
 star(x,y-h,11+S(t*3+i)*4);star(x,y-17,12,ice)
 }
 for(let x of [246,795]){
 for(let y of [265,345,425,502]){
 path('M'+(x-65)+' '+y+'v-37 q1 -25 65 -38 q64 13 65 38 v37',null,ice,2)
 star(x,y-72,10,gold)
 }
 }
 for(let i=0;i<6;i++){
 let x=[90,941,300,740,967,56][i],y=[163,378,54,46,99,433][i],u=(t*.41+i*.38)%1
 glow(x,y,120,'#612ddd70')
 g.save();g.globalAlpha*=S(u*Math.PI)
 for(let j=0;j<54;j++){
 let r=Math.sqrt(u)*(55+55*dust[j][0]),ang=j*2.4
 let X=x+C(ang)*r,Y=y+S(ang)*r+55*u*u
 path('M'+X+' '+Y+' l'+(-C(ang)*12)+' '+(-S(ang)*12-9*u),null,i%2?pink:ice,1.6)
 star(X,Y,4,gold)
 }
 g.restore()
 }
 g.restore()
}
function story(t){
 g.clearRect(0,0,1040,780);g.save()
 g.globalAlpha=ease(0,.45,t)*(1-ease(20,22,t))
 if(t>11)finale(t)
 if(t<9)book(t)
 if(t>6.7 && t<9.3){g.save();g.globalAlpha*=ease(6.7,7.55,t)*(1-ease(7.7,9.3,t));glow(514,344,310,'#fffbc1');g.restore()}
 if(t>7)kingdom(t)
 function pos(u){
 let x=213+592*ease(0,2.4,u)-292*ease(2.4,4.35,u)
 return [x,225-105*S(Math.min(1,u/2.5)*Math.PI)+117*ease(2.5,4.3,u)+10*S(u*5)]
 }
 if(t<4.7){
 for(let j=0;j<96;j++){
 let [x,y]=pos(Math.max(0,t-j*.012))
 star(x+S(j*4)*j*.24,y+C(j*7)*j*.31,6-j*.06,j%2?ice:gold)
 }
 owl(...pos(t),t,1.15*(1-ease(3.85,4.6,t)))
 }
 if(t>3.7){
 for(let [x,y,z] of dust){
 let r=(y+t*(.07+.05*z))%1
 let spread=150+ease(10,15,t)*470
 let X=514+(x-.5)*spread*2,Y=422-r*(285+ease(10,15,t)*170)+S(t+x*55)*13
 if(t>10)Y+=ease(10,15,t)*y*355
 if(z>.52)star(X,Y,z*4*(1+S(t*4+x*120)),z>.8?gold:'white')
 }
 }
 if(t>12)owl(512+292*S((t-12)*.85),360+108*C(t*1.2),t,.58*ease(12,13,t))
 g.restore()
}
