(()=>{const H=document.documentElement,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const small=()=>innerWidth<=760,hover=H.dataset.on==='hover';let cur=null,t;
const open=id=>{clearTimeout(t);if(id===cur)return;const from=cur;cur=id;$$('[data-panel]').forEach(p=>p.classList.toggle('on',p.dataset.panel===id));
$$('[data-for]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.for===id));id?H.dataset.open=id:delete H.dataset.open;H.dispatchEvent(new CustomEvent('nav',{detail:{id,from}}))};
const burger=v=>{H.classList.toggle('m-open',v);$$('[data-burger]').forEach(b=>b.setAttribute('aria-expanded',H.classList.contains('m-open')))};
const shut=()=>{open(null);burger(false)};
window.Nav={open,shut,small,go(l){const h=$('[data-title]');if(h){h.textContent=l;h.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:H.classList.contains('still')?0:380,easing:'cubic-bezier(.2,.8,.2,1)'})}shut()}};
const later=()=>{clearTimeout(t);t=setTimeout(()=>open(null),180)};
addEventListener('DOMContentLoaded',()=>{
$$('[data-for]').forEach(b=>{b.setAttribute('aria-expanded',false);b.addEventListener('click',e=>{e.stopPropagation();const id=b.dataset.for;hover&&e.detail&&matchMedia('(hover:hover)').matches?open(id):open(cur===id?null:id)});
if(hover)b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(t);t=setTimeout(()=>open(b.dataset.for),cur?40:90)}})});
if(hover){$$('[data-for],[data-panel],[data-keep]').forEach(e=>{e.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&later());if(!e.dataset.for)e.addEventListener('pointerenter',()=>clearTimeout(t))})}
$$('[data-burger]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();burger()}));
$$('[data-close]').forEach(b=>b.addEventListener('click',shut));
$$('.mm .t').forEach(b=>b.tagName==='BUTTON'&&b.addEventListener('click',()=>{const v=b.getAttribute('aria-expanded')!=='true';$$('.mm .t[aria-expanded]').forEach(x=>x.setAttribute('aria-expanded',false));b.setAttribute('aria-expanded',v)}));
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#"]');if(a){e.preventDefault();if(!a.hasAttribute('data-raw'))Nav.go(a.dataset.label||(a.querySelector('b')||a).textContent.trim());return}
if(!e.target.closest('[data-panel],.mm,[data-for]'))shut()});
addEventListener('keydown',e=>{if(e.key==='Escape'){const f=cur&&$(`[data-for="${cur}"]`);shut();f&&(f.tagName==='INPUT'?f.blur():f.focus())}});
const show=v=>{if(!v)return shut();if(small()&&$('.mm')){burger(true);const f=$('.mm .t[data-first]');f&&f.setAttribute('aria-expanded',true)}else if(H.dataset.def)open(H.dataset.def)};
addEventListener('message',e=>{if(e.data&&e.data.nav)show(e.data.nav==='open')});
if(location.hash==='#open'){H.classList.add('still');show(true);setTimeout(()=>H.classList.remove('still'),300)}
if(parent!==window)parent.postMessage({navReady:1},'*');
})})();
