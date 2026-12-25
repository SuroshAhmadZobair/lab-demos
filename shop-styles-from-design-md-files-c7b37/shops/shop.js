// Shared catalogue + order logic. Every version of the shop uses this same file; only markup and CSS differ.
const P=[
{id:'mug',n:'Ridge Mug',s:'320 ml',sku:'CB-101',c:12,u:4.2,g:'Oat',k:'Cups'},
{id:'bowl',n:'Low Bowl',s:'16 cm',sku:'CB-204',c:8,u:5.6,g:'Ink',k:'Table'},
{id:'plate',n:'Dinner Plate',s:'27 cm',sku:'CB-210',c:6,u:7.4,g:'Chalk',k:'Table'},
{id:'jar',n:'Lidded Jar',s:'1 litre',sku:'CB-318',c:4,u:11.8,g:'Moss',k:'Storage'},
{id:'carafe',n:'Carafe',s:'1.2 litre',sku:'CB-325',c:4,u:14.5,g:'Chalk',k:'Table'},
{id:'bud',n:'Bud Vase',s:'14 cm',sku:'CB-402',c:10,u:3.9,g:'Clay',k:'Home'},
{id:'planter',n:'Planter',s:'18 cm',sku:'CB-410',c:4,u:9.6,g:'Clay',k:'Home'},
{id:'cup',n:'Espresso Cup',s:'90 ml',sku:'CB-105',c:24,u:2.3,g:'Char',k:'Cups'}];
const MIN=150,FREE=400,eur=x=>'€'+x.toFixed(2),$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let cart={};
const off=n=>n>=10?.12:n>=5?.08:0;
function calc(){let cases=0,sub=0;for(const p of P){const q=cart[p.id]||0;cases+=q;sub+=q*p.c*p.u}const d=sub*off(cases);return{cases,sub,d,total:sub-d}}
function shop({card,line}){
  $('#grid').innerHTML=P.map(card).join('');
  const paint=()=>{
    const t=calc();
    $$('[data-q]').forEach(e=>{const q=cart[e.dataset.q]||0;e.textContent=q;});
    $$('[data-u]').forEach(e=>e.textContent=cart[e.dataset.u]===1?'case':'cases');
    $$('[data-item]').forEach(e=>e.classList.toggle('on',!!cart[e.dataset.item]));
    $$('[data-cases]').forEach(e=>e.textContent=t.cases);
    $$('[data-sub]').forEach(e=>e.textContent=eur(t.sub));
    $$('[data-disc]').forEach(e=>e.textContent=t.d?'−'+eur(t.d):eur(0));
    $$('[data-total]').forEach(e=>e.textContent=eur(t.total));
    $$('[data-tier]').forEach(e=>e.classList.toggle('on',+e.dataset.tier===off(t.cases)));
    $$('[data-bar]').forEach(e=>e.style.setProperty('--p',Math.min(1,t.total/FREE)));
    $$('[data-note]').forEach(e=>e.textContent=t.total<MIN?`${eur(MIN-t.total)} to minimum order`:t.total<FREE?`${eur(FREE-t.total)} to free freight`:'Free freight');
    $$('[data-send]').forEach(e=>e.disabled=t.total<MIN);
    const L=$('#lines');if(L)L.innerHTML=P.filter(p=>cart[p.id]).map(p=>line(p,cart[p.id])).join('')||'<p class="empty">No cases yet.</p>';
  };
  const set=(id,d)=>{cart[id]=Math.max(0,(cart[id]||0)+d);if(!cart[id])delete cart[id];paint();parent!==window&&parent.postMessage({cart},'*')};
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-add],[data-sub1],[data-go],[data-send]');if(!a)return;
    if(a.dataset.add)set(a.dataset.add,1);else if(a.dataset.sub1)set(a.dataset.sub1,-1);
    else if(a.dataset.go){e.preventDefault();$(a.dataset.go).scrollIntoView({behavior:'smooth',block:'start'})}
    else if(!a.disabled){const t=a.textContent;a.textContent='Order sent';setTimeout(()=>a.textContent=t,1600)}
  });
  let mute=0;
  addEventListener('message',e=>{const m=e.data||{};
    if(m.cart){cart={...m.cart};paint()}
    if(m.scroll!=null){mute=Date.now()+120;scrollTo(0,m.scroll*(document.documentElement.scrollHeight-innerHeight))}});
  addEventListener('scroll',()=>{if(Date.now()<mute||parent===window)return;
    parent.postMessage({scroll:scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)},'*')},{passive:true});
  paint();parent!==window&&parent.postMessage({ready:1},'*');
}
