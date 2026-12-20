'use strict';

const loader=new THREE.TextureLoader();
function map(name,repeat=1,normal=false){
 const t=loader.load(maps[name],()=>renderer.shadowMap.needsUpdate=true);
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat,repeat);
 if(!normal)t.colorSpace=THREE.SRGBColorSpace;
 t.anisotropy=2;return t
}
const world = document.querySelector('#world');
const V = (x,y,z) => new THREE.Vector3(x,y,z);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42,1,.06,145);
let renderer;
try {
  renderer = new THREE.WebGLRenderer({antialias:false,powerPreference:'low-power',preserveDrawingBuffer:true});
} catch {
  document.querySelector('#error').hidden = false;
  throw new Error('WebGL unavailable');
}
world.append(renderer.domElement);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ReinhardToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
scene.fog = new THREE.FogExp2(0x9ca99e,.019);

const hemi = new THREE.HemisphereLight(0xfff1d8,0x67684a,2.1);
const key = new THREE.DirectionalLight(0xffe6b9,2.5);
key.castShadow = true;
Object.assign(key.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:93});
key.shadow.mapSize.set(1536,1536);
key.shadow.normalBias = .037;
key.position.set(-19,31,17);
scene.add(hemi,key);

let seed = 121433;
const rand = () => ((seed = (Math.imul(seed,1664525)+1013904223) >>> 0) / 4294967296);
const between = (a,b) => a+(b-a)*rand();
const palette = a => a[Math.floor(rand()*a.length)];
const color = hex => new THREE.Color(hex);
const dummy = new THREE.Object3D();
const boxGeometry = new THREE.BoxGeometry(1,1,1);
const stoneGeometry = new THREE.IcosahedronGeometry(1,2);
const facets=stoneGeometry.attributes.position;
for(let i=0;i<facets.count;i++){
  const x=facets.getX(i), y=facets.getY(i), z=facets.getZ(i);
  const rough=1+Math.sin(x*11+y*7-z*5)*.11+Math.cos(y*8+x*5)*.08;
  facets.setXYZ(i,x*rough,Math.max(-.68,y*rough),z*rough);
}
for(let i=0;i<facets.count;i++){
 let n=V().fromBufferAttribute(facets,i).normalize();stoneGeometry.attributes.normal.setXYZ(i,n.x,n.y,n.z)
}
const solid = (hex,options={}) => new THREE.MeshLambertMaterial({color:hex,...Object.fromEntries(Object.entries(options).filter(([k])=>!["roughness","metalness"].includes(k)))});
const basic = hex => new THREE.MeshBasicMaterial({color:hex});

function texture(size,paint) {
  const c = document.createElement('canvas');
  c.width=c.height=size;
  paint(c.getContext('2d'),size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace=THREE.SRGBColorSpace;
  t.wrapS=t.wrapT=THREE.RepeatWrapping;
  t.anisotropy=2;
  return t;
}

function grain(base,short=false) {
  return texture(128,(c,n)=>{
    c.fillStyle=base;
    c.fillRect(0,0,n,n);
    for(let i=0;i<3300;i++){
      c.fillStyle=rand()<.52?'rgba(26,17,11,.12)':'rgba(255,232,174,.09)';
      c.fillRect(rand()*n,rand()*n,between(1,short?14:100),between(.4,2));
    }
  });
}
const charcoal = solid(0x77746b,{map:map('rough_wood-Diffuse')});
const siding = [0x707684,0x757984,0x737886,0x6d7482].map(c=>solid(c,{map:charcoal.map}));
const cedarMap = map('rough_wood-Diffuse');
cedarMap.repeat.set(.56,.76)
const cedar = [0xffce97,0xf6c48c,0xffdbac,0xe5b583].map(c=>solid(c,{map:cedarMap}));
const deckMap = map('rough_wood-Diffuse');
const decking = [0xab9684,0xa18a73,0x9a8b7b,0xbeaa91].map(c=>solid(c,{map:deckMap}));
const metal=solid(0x2d3035,{metalness:.26});
const roof=solid(0x737484,{map:grain('#b5b4aa')});
const grout=solid(0x534d43);
const trim=solid(0x141b18);
const curtains=texture(128,(c,n)=>{
  const wash=c.createLinearGradient(0,0,0,n);
  wash.addColorStop(0,'#a27c54');wash.addColorStop(.4,'#e4c693');wash.addColorStop(1,'#625743');
  c.fillStyle=wash;c.fillRect(0,0,n,n);
  for(let i=0;i<n;i++){
    const pleat=.5+.5*Math.sin(i*.32+Math.sin(i*.13));
    c.fillStyle='rgba(62,43,32,'+pleat*.40+')';c.fillRect(i,0,1,n);
  }
  c.fillStyle='#484a3f55';c.fillRect(0,87,n,2);
});
const glass=solid(0xd0c3a8,{map:curtains,emissiveMap:curtains,emissive:0xffbd71,emissiveIntensity:.35,roughness:.31});
const lit=solid(0xf4c799,{emissive:0xffa646,emissiveIntensity:1});
const stoneMap=map('rock_05-Diffuse'),stoneN=map('rock_05-nor_gl',1,true);
const rockMats=[0xe0dcdf,0xfffcf8,0xb0b9bf,0xcac9c8].map(c=>solid(c,{map:stoneMap,normalMap:stoneN}));
const batched=new Map();

function piece(geometry,material,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0){
  if(!batched.has(geometry)) batched.set(geometry,new Map());
  const set=batched.get(geometry);
  if(!set.has(material)) set.set(material,[]);
  dummy.position.set(x,y,z);
  dummy.rotation.set(rx,ry,rz,"YXZ");
  dummy.scale.set(sx,sy,sz);
  dummy.updateMatrix();
  set.get(material).push(dummy.matrix.clone());
}
const box=(mat,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>piece(boxGeometry,mat,x,y,z,w,h,d,rx,ry,rz);
const rock=(x,y,z,w,h,d)=>piece(stoneGeometry,palette(rockMats),x,y,z,w,h,d,rand(),rand()*6.28,rand());

function surface(x,z,y,d,width,matList) {
  const count=Math.ceil(d/.21);
  for(let i=0;i<count;i++)box(palette(matList),x,y,z-d/2+(i+.5)*d/count,width,.09,d/count-.013);
}

const grass=map('grass_ground-Diffuse',32);
function height(x,z){
  const edge=Math.max(0,Math.hypot(x*.83,z*.86)-14.8);
  return (Math.sin(x*.2+z*.09)*.56+Math.cos(z*.27-x*.09)*.47)*Math.min(3.9,edge*.18);
}
const land=new THREE.PlaneGeometry(178,178,100,100);
land.rotateX(-Math.PI/2);
const points=land.attributes.position;
for(let i=0;i<points.count;i++)points.setY(i,height(points.getX(i),points.getZ(i))-.04);
land.computeVertexNormals();
const ground=new THREE.Mesh(land,solid(0xc0fa97,{map:grass,normalMap:map("grass_ground-nor_gl",32,true),normalScale:new THREE.Vector2(.45,.45)}));
ground.receiveShadow=true;
scene.add(ground);

const gravel=map('gravel_floor_02-Diffuse');
gravel.repeat.set(2,10);
function path(segments,width,mat){
  const curve=new THREE.CatmullRomCurve3(segments.map(([x,z])=>V(x,0,z)));
  const vertices=[], uvs=[], indices=[];
  for(let i=0;i<=70;i++){
    const t=i/70,p=curve.getPoint(t),n=curve.getTangent(t);
    const w=width*(1+.095*Math.sin(t*21)+.018*Math.cos(t*87));
    for(const s of [-1,1]){
      const x=p.x+n.z*w*s/2,z=p.z-n.x*w*s/2;
      vertices.push(x,height(x,z)+.065,z);
      uvs.push((s+1)/2,t);
    }
    const a=2*i;
    if(i)indices.push(a-2,a-1,a,a,a-1,a+1);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,mat);
  mesh.receiveShadow=true;scene.add(mesh);
}
path([[1,4],[2.5,6.6],[4.3,9],[6.1,13],[9,17],[16,23],[21,35]],5.45,solid(0xcdcbd1,{map:gravel,side:THREE.DoubleSide}));
for(let i=0;i<12;i++){
 const t=i/11,x=4.35+t*6.65,z=-7.55-t*2.15-.6*Math.sin(t*4);
 box(palette(rockMats),x,height(x,z)+.07,z,.37,.13,.95,0,-.55+1.1*t);
}
function wall(matList,x,z,w,d,y,h){
  box(charcoal,x,y+h/2,z,w,h,d);
  for(let a=-w/2+.1;a<w/2;a+=.205){
    for(const s of [-1,1])box(palette(matList),x+a,y+h/2,z+s*(d/2+.017),.192,h,.049);
  }
  for(let a=-d/2+.1;a<d/2;a+=.205){
    for(const s of [-1,1])box(palette(matList),x+s*(w/2+.017),y+h/2,z+a,.049,h,.192);
  }
}

function shed(l,r,z,d,h,k){
 const w=r-l,m=(l+r)/2,slope=(k-h)/w,tilt=Math.atan(slope),len=(w+.54)/Math.cos(tilt);
 for(let i=0;i<Math.round(w/.14);i++){
  let b=w/Math.round(w/.14),x=l+(i+.5)*b,y=h+slope*(x-l);
  box(palette(siding),x,(y+.36)/2,z,b-.004,y-.36,d)
 }
 for(let x of [l,r])for(let i=0;i<Math.ceil(d/.15);i++){
  let y=x===l?h:k;
  box(palette(siding),x,(y+.36)/2,z-d/2+i*.15+.075,.065,y-.36,.145)
 }
 box(roof,m,(h+k)/2,z,len,.16,d+.58,0,0,tilt)
 for(let a=-d/2-.23;a<d/2+.24;a+=.36)box(metal,m,(h+k)/2+.11,z+a,len,.062,.032,0,0,tilt)
 for(let a of [-1,1])box(trim,m,(h+k)/2,z+a*(d/2+.31),len,.22,.07,0,0,tilt)
}
function windowAt(x,y,z,w,h,angle=0,divisions=2){
  const line=(m,u,v,f,sx,sy,sz)=>box(m,x+u*Math.cos(angle)+f*Math.sin(angle),y+v,z-u*Math.sin(angle)+f*Math.cos(angle),sx,sy,sz,0,angle);
  line(trim,0,0,0,w+.18,h+.2,.13);
  line(glass,0,0,.082,w,h,.036);
  for(const k of [-1,1]){
    line(metal,0,k*h/2,.132,w+.14,.068,.07);
    line(metal,k*w/2,0,.132,.068,h,.07);
  }
  for(let i=1;i<divisions;i++)line(metal,(i/divisions-.5)*w,0,.129,.062,h,.065);
  line(decking[1],0,-h/2-.08,.15,w+.26,.068,.23);
}

shed(-.35,4,-.78,6.75,7.36,5.75)
shed(-3.55,-.35,-1.75,4.78,5.1,6.5)
shed(-5.1,-.34,-.53,7.23,2.95,4.86)
box(grout,-.52,.21,-.5,9,.48,6.8)
box(metal,-1.17,6.32,1.26,.2,3.8,.2)
box(trim,-1.17,8.2,1.26,.32,.11,.32)
windowAt(-1.83,5.22,.7,1.9,.6,0,3)
windowAt(-4.05,1.85,3.14,.91,1.34,0,1)
windowAt(2.46,1.76,2.67,1.03,2.39,0,1)
windowAt(1,3.96,2.66,.68,1.1,0,1)
windowAt(4.05,2,.19,1.37,1.68,Math.PI/2)
windowAt(4.05,4.65,-2,1.1,1.64,Math.PI/2)
windowAt(.65,1.88,-4.21,4,2.58,Math.PI,4)
windowAt(-5.14,1.67,.12,3,2.21,-Math.PI/2,3)
windowAt(2.63,4.62,-4.21,1.1,1.72,Math.PI,1)
box(metal,2.81,1.48,2.88,.045,.36,.065)
box(charcoal,3.38,2.58,2.77,.18,.38,.16)
box(lit,3.38,2.54,2.87,.125,.17,.047)
surface(.22,3.82,.47,2.42,9.7,decking)
surface(-.64,-5.43,.47,2.67,11.7,decking)
surface(-5.94,.39,.47,9.22,1.72,decking)
surface(4.57,-.78,.47,6.78,1.1,decking)
for(let i=0;i<4;i++){
 box(decking[i],1.26,.396-i*.119,5.06+i*.26,5.48,.142,.3)
 box(decking[i],4.49,.396-i*.119,-6.84-i*.22,1.46,.142,.25)
 box(decking[i],-6.89-i*.24,.396-i*.119,.08,.28,.142,1.94)
}
box(trim,.22,.23,4.91,9.7,.45,.17)
box(trim,-6.6,.41,.38,.33,.15,9.1)
box(trim,5,.23,-.88,.17,.45,11.84)
function railing(ax,az,bx,bz){
  const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),a=-Math.atan2(dz,dx),n=Math.ceil(len/.87);
  box(metal,(ax+bx)/2,1.39,(az+bz)/2,len,.075,.075,0,a);
  for(let i=0;i<=n;i++)box(metal,ax+dx*i/n,.94,az+dz*i/n,.069,.94,.069);
  for(let i=0;i<3;i++)box(metal,(ax+bx)/2,.72+i*.2,(az+bz)/2,len,.018,.024,0,a);
}
railing(-6.74,-4.13,-6.74,-5.94)
railing(-6.74,1.1,-6.74,4.97)
railing(-6.74,-1,-6.74,-1.93)
railing(-6.74,4.97,-1.54,4.97)
railing(-6.42,-6.72,3.71,-6.72)
railing(5.06,4.98,5.06,-6.72)
railing(4.08,4.98,5.06,4.98)
box(roof,2.24,3.41,3.53,3.34,.14,2.18,.13)
for(let x of [.66,3.81])box(metal,x,1.85,4.47,.085,2.84,.085)
const doorLight=new THREE.PointLight(0xffbd7e,6,5)
doorLight.position.set(3.2,2.41,3.36);scene.add(doorLight)
const tableWood=cedar[3];
for(let i=0;i<6;i++)box(tableWood,-.45,1.25,-5.27+(i-2.5)*.135,2.25,.079,.12);
for(const a of [-1,1]){
  for(const z of [-5.57,-4.98])box(metal,-.45+a*.94,.87,z,.073,.74,.075);
  box(metal,-.45+a*.88,.87,-5.27,.065,.75,1.71);
}
for(const z of [-6.01,-4.55]){
  for(let i=0;i<3;i++)box(tableWood,-.45,.78,z+(i-1)*.11,2.02,.08,.096);
}
box(lit,-.18,1.36,-5.28,.105,.15,.105);

function planter(x,z,y=.47){
  const pot=new THREE.CylinderGeometry(.28,.2,.39,10);
  piece(pot,solid(0x997252),x,y+.24,z,1,1,1);
  for(let i=0;i<9;i++){
    const a=i*2.39;
    piece(stoneGeometry,solid(i%2?0x687d40:0x47612f),x+Math.cos(a)*.19,y+.54+rand()*.28,z+Math.sin(a)*.19,.12,.23,.13,0,a,.42);
  }
}
planter(-3.97,3.42);planter(3.95,3.62);planter(4.55,-4.96);

const cylinder=new THREE.CylinderGeometry(1,1,1,40);
const shortCylinder=new THREE.CylinderGeometry(1,1,1,12);
const fx=-12.1,fz=-5.7,tx=-8.0,tz=-3.3,sx=11.45,sz=-11.4;
piece(cylinder,rockMats[2],fx,.033,fz,2.52,.05,2.52);
for(let i=0;i<34;i++){
  const a=i/17*Math.PI*2;
  const r=(i<17?.98:.89)+between(-.06,.06);
  rock(fx+Math.sin(a)*r,i<17?.145:.32,fz+Math.cos(a)*r,between(.19,.28),between(.13,.21),between(.19,.28));
}
const ember=solid(0x751f08,{emissive:0xff4a11,emissiveIntensity:.75});
piece(cylinder,ember,fx,.15,fz,.75,.13,.75);
for(let i=0;i<7;i++)box(decking[2],fx+between(-.32,.32),.25+rand()*.21,fz+between(-.32,.32),.18,.18,between(.8,1.3),between(-.37,.37),rand()*6.28);
function chair(x,z,a){
  const red=solid(0xb6b8bf,{map:cedarMap});
  const dark=solid(0x8e91ab,{map:cedarMap});
  const b=(m,u,y,v,w,h,d,r=0)=>box(m,x+u*Math.cos(a)+v*Math.sin(a),y,z-u*Math.sin(a)+v*Math.cos(a),w,h,d,r,a);
  for(const s of [-1,1]){
    b(dark,s*.32,.24,.25,.1,.49,.11);
    b(dark,s*.32,.22,-.26,.105,.47,.12,-.22);
    b(red,s*.4,.65,.045,.19,.075,.75);
    b(red,s*.37,.47,.24,.075,.37,.075);
    b(dark,s*.25,.50,-.27,.1,.63,.1,-.28);
  }
  for(let i=0;i<6;i++)b(red,0,.4,-.24+i*.104,.71,.065,.09,-.1);
  for(let i=-3;i<=3;i++)b(red,i*.105,.765,-.36,.096,.75-Math.abs(i)*.047,.048,-.28);
}
for(const a of [.97,2.31,3.64,4.88]){
  chair(fx+Math.sin(a)*2.29,fz+Math.cos(a)*2.29,a+Math.PI);
}
const white=solid(0xfefeff,{roughness:.32}),rubber=solid(0x191a1c),wind=solid(0x40525e,{metalness:.27,roughness:.19}),chrome=solid(0x929396)
const car=(m,u,y,v,w,h,d,r=0)=>box(m,3.42+u*.88+v*.475,y+.09,8.18-u*.475+v*.88,w,h,d,r,.495)
car(rubber,0,.45,0,1.86,.34,4.4)
car(white,0,.91,0,1.92,.67,4.29)
car(wind,0,1.53,-.42,1.83,.62,3.17)
car(rubber,0,1.9,-.51,1.94,.17,3.33)
car(wind,0,1.53,1.21,1.85,.69,.19,-.29)
car(rubber,0,.61,2.2,2,.19,.23)
car(trim,0,.95,2.17,1.13,.37,.09)
for(let i=-5;i<=5;i++)car(chrome,i*.094,.95,2.23,.032,.32,.045)
for(let k of [-1,1]){
 car(white,k*.73,.97,2.17,.36,.25,.07)
 car(lit,k*.73,1,2.22,.29,.135,.045)
 car(metal,k*1.05,1.34,.99,.24,.14,.12)
 car(trim,k*.73,2.04,-.46,.06,.09,2.96)
 for(let p of [-1.87,-.87,.05,1.13])car(trim,k*.92,1.53,p,.065,.69,.105)
 for(let p of [-.64,.27])car(trim,k*.973,1.09,p,.041,.045,.21)
 for(let p of [-1.4,1.4]){
 car(rubber,k*.94,.88,p,.29,.157,1.1)
 for(let [m,o,r] of [[rubber,.968,.454],[chrome,1.122,.278],[metal,1.13,.215],[chrome,1.14,.097]]){
 piece(cylinder,m,3.42+k*o*.88+p*.475,.538,8.18-k*o*.475+p*.88,r,m===rubber?.32:.044,r,0,.495,Math.PI/2)
 }
 }
}
box(solid(0xdddadd,{map:gravel}),-10.59,.01,1.27,5.93,.105,5.9)
for(let j=-4;j<=4;j++)box(metal,-10.65+j*.123,.858,1.45,.115,.065,3.2)
for(let k of [-1,1]){
 for(let p of [-1,1])box(trim,-10.65+k*.45,.45,1.45+p*1.45,.064,.78,.064)
 for(let z of [.32,1.45,2.58]){
 let x=-10.65+k*1.07
 for(let a of [-1,1])for(let b of [-1,1])box(metal,x+a*.245,.29,z+b*.26,.036,.47,.036)
 for(let j=-3;j<=3;j++){
 box(decking[2],x+j*.077,.536,z,.069,.04,.57)
 box(decking[1],x+k*.29,.812,z+j*.079,.05,.62,.07,0,0,-k*.149)
 }
 for(let a of [-1,1])box(metal,x,.71,z+a*.28,.64,.04,.041)
 }
}
for(let z of [.84,1.45,2.06])piece(cylinder,lit,-10.65,.996,z,.066,.19,.066)

const flameGroup=new THREE.Group();
scene.add(flameGroup);
const fireGlow=new THREE.PointLight(0xff621d,31,9,2);
fireGlow.position.set(fx,.91,fz);scene.add(fireGlow);
const flames=[];
const fireTexture=texture(96,(c)=>{
  const g=c.createRadialGradient(48,55,1,48,55,36);
  g.addColorStop(0,'#fff5b4');g.addColorStop(.23,'#ffd66a');
  g.addColorStop(.49,'#ff9129cf');g.addColorStop(.75,'#e3450e68');g.addColorStop(1,'#b0210000');
  c.fillStyle=g;
  c.beginPath();c.moveTo(50,5);c.bezierCurveTo(62,35,80,40,78,59);
  c.bezierCurveTo(75,93,26,94,19,64);c.bezierCurveTo(16,42,45,33,50,5);
  c.fill();
});
for(let i=0;i<17;i++){
  const m=new THREE.SpriteMaterial({map:fireTexture,color:palette([0xffa049,0xffc073,0xffebb2]),opacity:.76,depthWrite:false,blending:THREE.AdditiveBlending});
  const flame=new THREE.Sprite(m);
  flames.push({flame,x:between(-.38,.38),z:between(-.38,.38),phase:rand(),size:between(.36,.66)});
  flameGroup.add(flame);
}

piece(cylinder,grout,tx,.14,tz,1.52,.25,1.52);
piece(cylinder,cedar[3],tx,.553,tz,1.215,.99,1.215);
for(let i=0;i<60;i++){
  const a=i/60*Math.PI*2;
  box(palette(cedar),tx+Math.sin(a)*1.25,.618,tz+Math.cos(a)*1.25,.119,1,.072,0,a);
}
for(const y of [.29,.88]){
  const hoop=new THREE.Mesh(new THREE.TorusGeometry(1.289,.03,6,56),metal);
  hoop.rotation.x=-Math.PI/2;hoop.position.set(tx,y,tz);scene.add(hoop);
}
const lip=new THREE.Mesh(new THREE.TorusGeometry(1.201,.088,9,56),cedar[2]);
lip.rotation.x=-Math.PI/2;lip.position.set(tx,1.1,tz);scene.add(lip);
const waterMat=new THREE.ShaderMaterial({
 uniforms:{t:{value:0},light:{value:1}},
 vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;uniform float t,light;
 void main(){
 float a=sin(p.x*24.+sin(p.y*18.-t)*2.+t)+sin(p.y*42.+p.x*3.+t)+.56*sin(84.*p.x+sin(54.*p.y+t)*2.);
 float x=p.x+.09*a;
 float spec=pow(max(0.,cos(p.y*63.+a*2.+t)),6.)*exp(-13.*(x-.39)*(x-.39));
 vec3 c=mix(vec3(.026,.111,.112),vec3(.17,.33,.32),.47+.13*a-.22*p.y)*light;
 c+=spec*vec3(1.,.85,.57)+pow(max(0.,a*.39),6.)*.29;
 gl_FragColor=vec4(c*(1.-smoothstep(.97,1.2,length(p))*.75),1.);
 #include <colorspace_fragment>
 }`
});
const water=new THREE.Mesh(new THREE.CircleGeometry(1.15,56),waterMat);
water.rotation.x=-Math.PI/2;water.position.set(tx,1.068,tz);scene.add(water);
const porchLight=new THREE.PointLight(0xffc28e,6,6);
porchLight.position.set(-5.43,2.1,-.03);scene.add(porchLight);
for(let i=0;i<15;i++){
  const a=i*2.39;
  rock(tx+Math.cos(a)*between(1.48,1.85),.13,tz+Math.sin(a)*between(1.48,1.85),between(.19,.43),between(.12,.25),between(.21,.39));
}
box(decking[1],tx-.14,.22,tz+1.67,1,.37,.63);
box(decking[2],tx-.14,.45,tz+1.43,.88,.13,.42);

const sy=height(sx,sz)+.19;
box(grout,sx,sy-.06,sz,4.72,.24,4.7);
surface(sx,sz+.64,sy+.14,4.3,4.28,decking);
box(roof,sx,sy+2.94,sz,4.49,.18,3.54,.065);
for(let i=-10;i<=10;i++)box(metal,sx+i*.204,sy+3.035,sz,.037,.036,3.59,.065);
for(let i=0;i<23;i++){
  const x=sx-1.987+i*.18;
  box(palette(cedar),x,sy+1.56,sz-1.59,.174,2.67,.125);
  box(palette(siding),x,sy+1.56,sz-1.69,.176,2.67,.071);
}
for(const side of [-1,1]) for(let i=0;i<18;i++){
  const z=sz-1.58+i*.179;
  box(palette(cedar),sx+side*2.01,sy+1.56,z,.14,2.67,.175);
  box(palette(siding),sx+side*2.09,sy+1.56,z,.076,2.67,.176);
}
for(let i=0;i<18;i++)box(palette(cedar),sx-1.9+i*.227,sy+2.846,sz,.219,.08,3.19,.065);
for(const x of [sx-2.06,sx+.59,sx+2.06])box(metal,x,sy+1.53,sz+1.58,.117,2.8,.14);
for(const y of [sy+.22,sy+2.8])box(metal,sx,y,sz+1.59,4.27,.12,.143);
const saunaGlass=new THREE.Mesh(new THREE.PlaneGeometry(3.97,2.46),new THREE.MeshBasicMaterial({color:0xb6c1ae,transparent:true,opacity:.085,depthWrite:false,side:THREE.DoubleSide}));
saunaGlass.position.set(sx,sy+1.52,sz+1.575);scene.add(saunaGlass);
box(cedar[2],sx+.78,sy+1.54,sz+1.64,.088,.36,.076);
surface(sx-.29,sz-.94,sy+1.26,.9,3.31,cedar);
surface(sx-.29,sz-.42,sy+.74,.56,3.31,cedar);
for(let i=0;i<5;i++)box(palette(cedar),sx-.29,sy+.93+i*.085,sz-1.41,3.32,.067,.095);
for(const x of [sx-1.79,sx+.97])box(cedar[3],x,sy+.69,sz-.96,.13,1.04,.74);
const towel=solid(0xf5ecd1);
for(let i=0;i<6;i++)box(towel,sx-1.52,sy+1.34+i*.033,sz-.79,.48-i*.018,.032,.32);

piece(cylinder,metal,sx+1.56,sy+.56,sz-.64,.34,.86,.34);
for(let i=0;i<8;i++)rock(sx+1.56+between(-.19,.19),sy+1.03+rand()*.06,sz-.64+between(-.19,.19),.115,.09,.13);
box(lit,sx-.36,sy+1.15,sz-1.42,3.05,.034,.045);
for(let i=0;i<4;i++){
 box(cedar[i],sx-.29,sy+.84+i*.11,sz-.51,3.32,.095,.074)
 box(cedar[i],sx-.29,sy+.32+i*.11,sz-.16,3.32,.095,.074)
 box(cedar[i],sx-.29,sy+1.63+i*.13,sz-1.41,3.32,.095,.064)
}
const brass=solid(0xa78258,{metalness:.29})
function band(x,y,z,r,m){
 let b=new THREE.Mesh(new THREE.TorusGeometry(r,.012,6,36),m)
 b.rotation.x=Math.PI/2;b.position.set(x,y,z);scene.add(b)
}
for(let i=0;i<10;i++)band(sx+1.56,sy+.22+i*.087,sz-.64,.348,brass)
for(let i=0;i<22;i++){
 let a=i*.2856
 box(brass,sx+1.56+.35*Math.cos(a),sy+.62,sz-.64+.35*Math.sin(a),.013,.84,.013)
}
piece(cylinder,cedar[3],sx+.57,sy+.37,sz+.38,.234,.355,.234)
piece(cylinder,grout,sx+.57,sy+.548,sz+.38,.214,.01,.214)
for(let y of [.25,.478])band(sx+.57,sy+y,sz+.38,.235,metal)
box(cedar[0],sx+.57,sy+.69,sz+.38,.042,.55,.04,0,0,.69)
box(cedar[3],sx-1.848,sy+2.11,sz+.47,.17,.1,1.36)
for(let i=0;i<2;i++){
 box(brass,sx-1.75,sy+2.13,sz+.49-i*.52,.21,.062,.066)
 let cloth=new THREE.PlaneGeometry(.56,.87,32,25),p=cloth.attributes.position;
 for(let j=0;j<p.count;j++){
 let x=p.getX(j),y=p.getY(j)
 p.setXYZ(j,x*(.59-y*.99),y+Math.cos(22*x)*.028-Math.abs(x)*.31,Math.sin(44*x)*.045+.08-y*.12)
 }
 cloth.computeVertexNormals()
 let t=new THREE.Mesh(cloth,towel);t.position.set(sx-1.736,sy+1.73,sz+.49-i*.52);t.rotation.y=Math.PI/2;t.castShadow=true;scene.add(t)
}
const strip=new THREE.PointLight(0xffad6a,.78,2.6)
strip.position.set(sx-.66,sy+.61,sz+.26);scene.add(strip)

const beforeStones=seed;for(let j=0;j<12;j++){
  const a=j*2.39
  rock(sx+1.56+.236*Math.cos(a),sy+1.024,sz-.64+.239*Math.sin(a),.104,.094,.103)
}
seed=beforeStones;const saunaLight=new THREE.PointLight(0xffc190,46,8);
saunaLight.position.set(sx-.15,sy+2.19,sz+.17);scene.add(saunaLight);

const stringMaterial=basic(0xffedc4);
const bulbGeometry=new THREE.SphereGeometry(.067,7,5);
const cable=new THREE.LineBasicMaterial({color:0x353931});
for(const [a,b] of [[[-5,3,3],[-14.6,3.96,4]],[[-14.6,3.96,4],[-15,4.11,-9]], [[-15,4.11,-9],[-4.8,3.06,-4]]]){
  const curve=new THREE.QuadraticBezierCurve3(V(...a),V((a[0]+b[0])/2,(a[1]+b[1])/2-1.3,(a[2]+b[2])/2),V(...b));
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(20)),cable));
  for(let i=1;i<17;i++){
    const p=curve.getPoint(i/17);
    piece(bulbGeometry,stringMaterial,p.x,p.y-.065,p.z,.7,.7,.7);
  }
  if(a[0]<-10)box(charcoal,a[0],a[1]/2,a[2],.115,a[1],.115);
}

const bark=solid(0xa6a19c,{map:map('bark_brown_01-Diffuse')})
const trunk=new THREE.CylinderGeometry(.28,1,1,9);
const foliage=map('pine');foliage.anisotropy=1;
const needles=[0x92ac94,0x829181,0xb0b791].map(c=>new THREE.MeshBasicMaterial({color:c,map:foliage,alphaTest:.32,side:THREE.DoubleSide}))
const card=new THREE.PlaneGeometry()
function pine(x,z,h){if(Math.hypot(x-sx,z-sz)<6.8)return;
 const y=height(x,z),w=h*between(.47,.67),mat=palette(needles),a=rand()*3
 piece(trunk,bark,x,y+h*.38,z,h*.014,h*.78,h*.014)
 for(let i=0;i<2;i++)piece(card,mat,x,y+h*.5,z,w,h,1,0,a+i*1.571)
}
for(let i=0;i<154;i++){
 let a=i*2.399,r=between(17,44),x=r*Math.sin(a),z=r*Math.cos(a);
 if(z>6&&x>-14&&x<18)continue
 pine(x,z,between(6,15))
}
for(let [x,z,h] of [[-15,0,9],[-14,7,5],[-10,9,3],[-7.5,12,4],[16,-6,6],[14,2,9],[9,-14,11],[-3,-11,6],[-8,-12,9],[-15,-11,8],[-4,9,2.7],[11,8,2.9]])pine(x,z,h)
const leaf=map('shrub_01'),alpha=map('shrub_01_a',1,true)
for(let t of [leaf,alpha]){t.repeat.set(.27,.34);t.offset.set(.42,.64)}
const leaves=solid(0x95ab68,{map:leaf,alphaMap:alpha,alphaTest:.45,side:THREE.DoubleSide})
for(let i=0;i<88;i++){
 let x=between(-21,21),z=between(-21,17)
 if((x>-14&&x<11&&z>-11&&z<6)||(z>4&&x>-2&&x<13))continue
 let h=between(.26,1.16)
 for(let j=0;j<31;j++){
 let a=j*2.4,r=h*rand()*.65
 piece(card,leaves,x+r*Math.sin(a),height(x,z)+h*(.2+.49*rand())-r*.19,z+r*Math.cos(a),h*.43,h*.56,1,between(.28,1.5),a)
 }
}
const grassGeometry=new THREE.BufferGeometry();
const blades=[];
for(let i=0;i<8;i++){
  const a=rand()*6.28,x=between(-.09,.09),z=between(-.09,.09);
  blades.push(x-.023,0,z,x+.023,0,z,x+Math.cos(a)*.11,between(.10,.30),z+Math.sin(a)*.11);
}
grassGeometry.setAttribute('position',new THREE.Float32BufferAttribute(blades,3));
grassGeometry.computeVertexNormals();
const weeds=[0x697b3b,0x4a6031,0x8c8d4a,0x6f7441,0x465b2a].map(c=>solid(c,{side:THREE.DoubleSide}));
for(let i=0;i<1850;i++){
  const x=between(-42,37),z=between(-37,33);
  if((x<-6&&x>-14&&z>-2&&z<5)||(x>-6.7&&x<5.4&&z>-6.9&&z<4.8)||Math.hypot(x-fx,z-fz)<2.57||
    Math.hypot(x-tx,z-tz)<1.76||(Math.abs(x-sx)<2.6&&Math.abs(z-sz)<2.6)||
    (z>4&&Math.abs(x-(z<11?z*.88-.7:z<19?9.5:(z-16)*.65+8))<2.1))continue;
  const k=between(.45,1.65);
  piece(grassGeometry,palette(weeds),x,height(x,z)-.035,z,k,k,k,0,rand()*6.28);
}
for(let i=0;i<120;i++){
  const x=between(-29,27),z=between(-26,22);
  if((x>-14&&x<6&&z>-9&&z<7)||(z>3&&x>1&&x<15)||(Math.abs(x-sx)<3&&Math.abs(z-sz)<3))continue;
  const s=between(.13,.65);
  rock(x,height(x,z)+s*.09,z,s,s*.57,s*between(.65,1.4));
}
const soft=texture(128,(c,n)=>{
 let g=c.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'rgba(12,9,10,.88)');g.addColorStop(.58,'rgba(19,15,12,.54)');g.addColorStop(1,'rgba(21,15,17,0)')
 c.fillStyle=g;c.fillRect(0,0,n,n)
})
const shade=new THREE.MeshBasicMaterial({transparent:true,map:soft,depthWrite:false})
for(let [x,z,w,d,y] of [[3.46,8.2,3.8,6,.098],[-10.65,1.45,4.87,5.25,.074],[-.4,0,19,17,.018],[tx,tz,4.7,4.7,.028],[fx,fz,3.6,3.6,.074],[sx,sz,7,7,sy-.04]]){
 piece(card,shade,x,y,z,w,d,1,-1.571,x===3.46?.495:0)
}
const basicFlowers=[basic(0xd8c49a),basic(0xb9a6a8)];
for(const [x,z] of [[-11,5.5],[-5.9,6.7],[2.5,6.8],[-9.5,-7.3],[5.3,-7.3],[11.5,-6.8],[-2.9,7.8]]){
  for(let i=0;i<47;i++){
    const dx=between(-1,1),dz=between(-.43,.43),h=between(.4,2.1);
    piece(grassGeometry,palette(weeds),x+dx,height(x+dx,z+dz),z+dz,1.6,h,1.6,0,rand()*6.28);
    if(i%3===0)piece(stoneGeometry,basicFlowers[i%2],x+dx,height(x+dx,z+dz)+h*.18,z+dz,.032,.029,.032);
  }
}

const halo=texture(128,(c,n)=>{
 let g=c.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'rgba(255,244,198,.96)');g.addColorStop(.11,'rgba(255,189,93,.48)')
 g.addColorStop(.4,'rgba(255,135,47,.115)');g.addColorStop(1,'rgba(255,125,35,0)')
 c.fillStyle=g;c.fillRect(0,0,n,n)
})
const glowMaterial=new THREE.SpriteMaterial({map:halo,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})
function glow(x,y,z,k){
 let sp=new THREE.Sprite(glowMaterial);sp.scale.set(k,k,k);sp.position.set(x,y,z);scene.add(sp)
}
for(let m of batched.get(bulbGeometry).get(stringMaterial))glow(m.elements[12],m.elements[13],m.elements[14],.65)
glow(3.38,2.54,2.94,1.08)
glow(fx,.68,fz,3.8)

for(let x of [-1.77,.99])box(cedar[3],sx+x,sy+1.79,sz-1.485,.09,.75,.05)
box(lit,sx-.29,sy+.68,sz-.148,3.22,.026,.076)
box(cedar[0],sx-.29,sy+.78,sz-.13,3.32,.089,.059)
box(lit,sx+.62,sy+2.77,sz-.97,1.07,.024,.044)
box(cedar[3],sx+.77,sy+1.51,sz+1.482,.059,.52,.084)
for(let z of [-5.98,-4.55])for(let x of [-1.25,.36])box(metal,x,.65,z,.1,.29,.26)
for(let i=0;i<19;i++){
 let k=i/18,x=-6.93+5.23*k,z=1.51+4.11*Math.sin(k*1.5)
 for(let j=0;j<3;j++)box(palette(rockMats),x+j*.24-.19,.041,z-j*.24,.34,.094,.36,0,k*.73)
}
for(let x of [-5.82,-4.14,-2.81]){
 for(let i=0;i<60;i++){
 let a=i*2.39,y=rand()*.65,k=rand()*.45
 piece(card,leaves,x+k*Math.sin(a),.16+y,5.23+k*Math.cos(a),.22,.25,1,1-y,a)
 }
}

for(const [geometry,materials] of batched){
  for(const [material,matrices] of materials){
    const instanced=new THREE.InstancedMesh(geometry,material,matrices.length);
    matrices.forEach((matrix,index)=>instanced.setMatrixAt(index,matrix));
    instanced.castShadow=material.isMeshLambertMaterial&&geometry!==grassGeometry;
    instanced.receiveShadow=material.isMeshLambertMaterial;
    scene.add(instanced);
  }
}
batched.clear();

const skyUniforms={top:{value:color(0x76a2cb)},bottom:{value:color(0xcedfe9)},warm:{value:color(0xfde5b7)}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(100,24,16),new THREE.ShaderMaterial({
  uniforms:skyUniforms,side:THREE.BackSide,depthWrite:false,
  vertexShader:'varying vec3 direction; void main(){direction=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`
    varying vec3 direction;
    uniform vec3 top,bottom,warm;
    void main(){
      vec3 d=normalize(direction);
      vec3 c=mix(bottom,top,smoothstep(-.04,.71,d.y));
      float glow=pow(max(0.,dot(d,normalize(vec3(-.75,.13,-.55)))),7.);
      c=mix(c,warm,glow*.62);
      float cloud=sin(d.x*14.+sin(d.z*10.)*2.)*cos(d.z*20.+d.y*9.);
      c=mix(c,bottom,smoothstep(.35,1.,cloud)*smoothstep(.03,.25,d.y)*(1.-smoothstep(.3,.7,d.y))*.33);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`
}));
sky.renderOrder=-5;
scene.add(sky);

const times=[
  {top:0x76a2cb,bottom:0xcedfe9,warm:0xfde5b7,fog:0xb6c4c8,density:.009,
    sun:0xffedcd,sky:0xe6efff,earth:0xbab5a8,strength:2.55,fill:2.18,glass:.24,sauna:5.7,exposure:1.05},
  {top:0x475873,bottom:0xb68b71,warm:0xffb378,fog:0x958682,density:.016,
    sun:0xffab68,sky:0xbdc4ec,earth:0xb6b0ae,strength:1.68,fill:1.55,glass:.94,sauna:7.8,exposure:1.03},
  {top:0x14283d,bottom:0x526378,warm:0x667985,fog:0x414f65,density:.015,
    sun:0x8caddb,sky:0xabbce0,earth:0x9a9daf,strength:.83,fill:1.33,glass:1.61,sauna:10.5,exposure:.99}
];
let timeIndex=0;
const timeValues={...times[0]};
const lightColors=['top','bottom','warm','fog','sun','sky','earth'];
for(const name of lightColors)timeValues[name]=color(timeValues[name]);
function updateLight(factor){
  const next=times[timeIndex];
  for(const name of lightColors)timeValues[name].lerp(color(next[name]),factor);
  for(const name of ['strength','fill','glass','sauna','exposure','density'])timeValues[name]+=(next[name]-timeValues[name])*factor;
  for(const name of ['top','bottom','warm'])skyUniforms[name].value.copy(timeValues[name]);
  scene.fog.color.copy(timeValues.fog);scene.fog.density=timeValues.density;
  key.color.copy(timeValues.sun);key.intensity=timeValues.strength;
  hemi.color.copy(timeValues.sky);hemi.groundColor.copy(timeValues.earth);hemi.intensity=timeValues.fill;
  for(let [i,m] of needles.entries())m.color.copy(timeValues.sky).multiplyScalar([.63,.48,.87][i]*timeValues.fill*.47)
  glass.emissiveIntensity=timeValues.glass;
  glowMaterial.opacity=.16+timeValues.glass*.57;
  saunaLight.intensity=timeValues.sauna;
  porchLight.intensity=2+timeValues.glass*3;
  renderer.toneMappingExposure=timeValues.exposure;
}
updateLight(1);
renderer.shadowMap.needsUpdate=true;

const places=[
  {id:'overview',name:'Overview',eye:[-7,18.3,29.8],look:[-1.6,1.6,-.25],fov:41},
  {id:'drive',name:'Driveway',eye:[-1.6,2.65,17.4],look:[.55,2.96,3],anchor:[4.93,.48,11.93],fov:48,note:'Gravel parking beside the front steps.'},
  {id:'side',name:'Side porch',eye:[-13.51,2.21,6.51],look:[-8.28,1.36,.41],anchor:[-7.4,1.62,3.84],fov:54,note:'The porch opens onto a table for six under the string lights.'},
  {id:'entry',name:'Front door',eye:[-.82,2.07,8.48],look:[1.65,1.99,2.7],anchor:[1.65,2.53,3.55],fov:50,note:'The steps lead up to the covered entry.'},
  {id:'fire',name:'Fire pit',eye:[-15.72,1.51,-3.56],look:[-12.05,.87,-5.7],anchor:[fx,2.38,fz],fov:51,note:'Four Adirondack chairs circle the stone fire pit.'},
  {id:'tub',name:'Hot tub',eye:[-11.91,2.28,-1.46],look:[-7.37,1.09,-3.74],anchor:[tx,1.38,tz],fov:53,note:'The cedar tub sits just off the side porch.'},
  {id:'deck',name:'Rear deck',eye:[-6.4,4.01,-11.6],look:[-.55,1.6,-4.2],anchor:[-3.4,4.16,-6.1],fov:49,note:'Follow the deck around to the stepping-stone path.'},
  {id:'sauna',name:'Sauna',eye:[12.85,2.4,-5.22],look:[sx,sy+1.55,sz+.26],anchor:[sx,sy+2.55,sz],fov:48,note:'A glass-fronted cedar sauna at the end of the path.'},
  {id:'inside',name:'Inside the sauna',eye:[sx+1.16,sy+1.76,sz+1.38],look:[sx+.17,sy+1.18,sz-.61],fov:73,note:'Towels are on the upper bench. The stone heater sits beside the benches.'}
];
const detail=document.querySelector('#detail');
const preview=document.querySelector('#preview');
const markers=document.querySelector('#markers');
const nav=document.querySelector('#places');
const inside=document.querySelector('#inside');
const target=V(0,0,0), desiredTarget=V(0,0,0);
const goal=new THREE.Spherical(), current=new THREE.Spherical();
let selection=places[0], wantedFov=41, moving=true, lightMoving=false;
let zoomMin=2, zoomMax=70;

function moveTo(place,instant=false){
  selection=place;
  const [x,y,z]=place.eye;
  desiredTarget.set(...place.look);
  const delta=V(x,y,z).sub(desiredTarget);
  if(place.id==='overview'&&innerWidth/innerHeight<.85){
    delta.multiplyScalar(1.48);
    desiredTarget.add(V(-.47,0,-.55));
  }
  goal.setFromVector3(delta);
  wantedFov=place.fov+(innerWidth/innerHeight<.85?(place.id==='overview'?16:7):0);
  zoomMin=place.id==='inside'?.68:2;
  zoomMax=place.id==='inside'?4.2:70;
  if(instant){
    current.copy(goal);target.copy(desiredTarget);camera.fov=wantedFov;
  }
  moving=true;
  detail.hidden=place.id==='overview';
  markers.hidden=place.id!=='overview';
  for(const button of nav.children)button.setAttribute('aria-current',String(button.dataset.place===(place.id==='inside'?'sauna':place.id)));
  if(!detail.hidden){
    document.querySelector('#place').textContent=place.name;
    document.querySelector('#description').textContent=place.note;
    inside.hidden=!['sauna','inside'].includes(place.id);
    inside.textContent=place.id==='inside'?'Step outside':'Step inside';
    preview.src='./views/'+place.id+'.jpg';
  }
}

for(const place of places.slice(0,-1)){
  const button=document.createElement('button');
  button.textContent=place.name;button.dataset.place=place.id;
  button.addEventListener('click',()=>moveTo(place));
  nav.append(button);
  if(!place.anchor)continue;
  const pin=document.createElement('button');
  pin.className='pin';pin.textContent=place.name;
  pin.addEventListener('click',()=>moveTo(place));
  markers.append(pin);
  place.pin=pin;
}
const lightButtons=Array.from(document.querySelectorAll('[data-light]'));
for(const [i,button] of lightButtons.entries()){
  button.addEventListener('click',()=>{
    timeIndex=i;lightMoving=true;
    lightButtons.forEach((element,j)=>element.setAttribute('aria-pressed',String(i===j)));

  });
}
inside.addEventListener('click',()=>moveTo(places.at(selection.id==='inside'?-2:-1)));
document.querySelector('#close').addEventListener('click',()=>moveTo(places[0]));

function zoom(factor){
  goal.radius=THREE.MathUtils.clamp(goal.radius*factor,zoomMin,zoomMax);
  moving=true;
}
document.querySelector('#closer').addEventListener('click',()=>zoom(.83));
document.querySelector('#farther').addEventListener('click',()=>zoom(1.2));
world.addEventListener('wheel',e=>{
  e.preventDefault();zoom(Math.exp(THREE.MathUtils.clamp(e.deltaY,-600,600)*.001));
},{passive:false});

const pointers=new Map();
world.addEventListener('pointerdown',e=>{
  world.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
});
function drag(dx,dy){
  goal.theta-=dx*.006;
  goal.phi=THREE.MathUtils.clamp(goal.phi-dy*.005,selection.id==='inside'?.91:.22,selection.id==='inside'?1.68:1.55);
  moving=true;
}
world.addEventListener('pointermove',e=>{
  const before=pointers.get(e.pointerId);
  if(!before)return;
  const next=[e.clientX,e.clientY];
  if(pointers.size===2){
    const other=Array.from(pointers.entries()).find(([id])=>id!==e.pointerId)[1];
    zoom(Math.hypot(before[0]-other[0],before[1]-other[1])/Math.max(1,Math.hypot(next[0]-other[0],next[1]-other[1])));
  }else if(pointers.size===1)drag(next[0]-before[0],next[1]-before[1]);
  pointers.set(e.pointerId,next);
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])world.addEventListener(event,e=>pointers.delete(e.pointerId));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')moveTo(places[0]);
  const directions={ArrowLeft:[-32,0],ArrowRight:[32,0],ArrowUp:[0,-25],ArrowDown:[0,25]};
  if(directions[e.key]&&e.target.tagName!=='BUTTON'){e.preventDefault();drag(...directions[e.key]);}
});
function resize(){
  renderer.setSize(innerWidth,innerHeight,false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.25,Math.sqrt(695000/(innerWidth*innerHeight))));
  camera.aspect=innerWidth/innerHeight;
  camera.updateProjectionMatrix();moving=true;
}
window.addEventListener('resize',()=>{resize();moveTo(selection,true);});
resize();
moveTo(places[0],true);

const projection=V(0,0,0);
const cameraOffset=V(0,0,0);
let lastFrame=0;
function render(now){
  if(!moving&&!lightMoving&&["fire","tub"].includes(selection.id))setTimeout(()=>requestAnimationFrame(render),80);else requestAnimationFrame(render);
  const dt=now-lastFrame;
  if(!moving&&!lightMoving&&!renderer.shadowMap.needsUpdate&&["inside","sauna","entry","drive","overview","deck","side"].includes(selection.id))return;
  if(dt<(moving||lightMoving?38:100))return;
  lastFrame=now;
  const time=now/1000;
  if(moving){
    const ease=1-Math.exp(-Math.min(dt,240)*.008);
    const diff=Math.atan2(Math.sin(goal.theta-current.theta),Math.cos(goal.theta-current.theta));
    current.theta+=diff*ease;
    current.phi+=(goal.phi-current.phi)*ease;
    current.radius+=(goal.radius-current.radius)*ease;
    target.lerp(desiredTarget,ease);
    camera.fov+=(wantedFov-camera.fov)*ease;
    camera.position.copy(target).add(cameraOffset.setFromSpherical(current));
    camera.lookAt(target);
    sky.position.copy(camera.position);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    moving=Math.abs(diff)+Math.abs(goal.radius-current.radius)+Math.abs(goal.phi-current.phi)+
      target.distanceTo(desiredTarget)+Math.abs(wantedFov-camera.fov)>.046;
    if(!markers.hidden){
      for(const place of places.filter(p=>p.pin)){
        projection.set(...place.anchor).project(camera);
        const x=(projection.x+1)*innerWidth*.5,y=(1-projection.y)*innerHeight*.5;
        place.pin.hidden=projection.z>1||x<35||x>innerWidth-35||y<110||y>innerHeight-65;
        place.pin.style.left=x+'px';place.pin.style.top=y+'px';
      }
    }
  }
  if(lightMoving){
    updateLight(1-Math.exp(-Math.min(dt,240)*.009));
    lightMoving=Math.abs(timeValues.glass-times[timeIndex].glass)>.009;
  }
  fireGlow.intensity=(timeIndex===0?7:13)+Math.sin(time*8)*3+Math.sin(time*17)*3;
  for(const {flame,x,z,phase,size} of flames){
    const t=(time*(.98+phase*.75)+phase)%1;
    flame.position.set(fx+x*(1-t*.37)+Math.sin(t*7+phase)*t*.11,.32+t*.89,fz+z*(1-t*.32));
    flame.scale.set(size*(.88-t*.68),size*(2.5-t*1.05),size*(.84-t*.64));
    flame.material.rotation=Math.sin(t*7+phase)*.31;
    flame.material.opacity=(1-t)*.69;
  }
  waterMat.uniforms.t.value=time*1.48;waterMat.uniforms.light.value=timeValues.strength*.32;
  const pixels=innerWidth*innerHeight;
  const ratio=Math.min(devicePixelRatio,1.4,Math.sqrt((moving||lightMoving?254000:940000)/pixels))
  if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio)
  renderer.render(scene,camera);
  {const gl=renderer.getContext();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));}
  document.documentElement.dataset.ready='true';
}
requestAnimationFrame(render);
