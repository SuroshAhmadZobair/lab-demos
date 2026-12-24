/* Added to both pads alike: plays one rule when the page around it asks. */
(()=>{const Q=id=>document.querySelector(`[data-testid="${id}"]`),wait=ms=>new Promise(r=>setTimeout(r,ms));
const seen=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&e.innerText.trim()!=='';
const put=(e,v)=>{Object.getOwnPropertyDescriptor(e.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value').set.call(e,v);e.dispatchEvent(new InputEvent('input',{bubbles:true}))};
const st=document.createElement('style');st.textContent='.drv{outline:3px solid #2f5bea!important;outline-offset:3px;border-radius:6px}.drv-bad{outline:3px solid #d8432b!important;outline-offset:3px;border-radius:6px}';document.head.append(st);
let token=0;const clear=()=>document.querySelectorAll('.drv,.drv-bad').forEach(e=>e.classList.remove('drv','drv-bad'));
const mark=(e,c)=>{clear();if(!e)return;e.classList.add(c);const r=e.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight-60)scrollTo({top:scrollY+r.top-innerHeight/2,behavior:'instant'})};
const type=async(e,v)=>{e.focus({preventScroll:true});put(e,v);e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));e.blur()};
const zero=async()=>{for(const e of document.querySelectorAll('[data-testid^="qty-"]')){const id=e.dataset.testid;if(!e.disabled&&e.value!=='0'&&e.value!=='')await type(Q(id),'0')}await wait(40)};
async function play(steps,me,pace){await zero();for(const[k,a,b]of steps){if(me!==token)return;let e,bad='';
 if(k==='set'){mark(Q('qty-'+a),'drv');await wait(pace);await type(Q('qty-'+a),b);mark(Q('qty-'+a),'drv')}
 else if(k==='click'){mark(Q(a),'drv');await wait(pace);Q(a).click()}
 else if(k==='paste'){if(!Q('paste-text')?.getClientRects().length){Q('paste-open')?.click();await wait(200)}mark(Q('paste-text'),'drv');put(Q('paste-text'),a);await wait(pace*2);Q('paste-apply').click()}
 else{await wait(80);
  if(k==='qty'){e=Q('qty-'+a);const g=+(e.value||0);if(g!==b)bad=`${a} is ${g}, should be ${b}`}
  if(k==='has'){e=Q(a);const g=seen(e)?e.innerText.trim():'nothing';if(!g.includes(b))bad=`shows ${g.slice(0,40)}, should be ${b}`}
  if(k==='shown'){e=Q(a);if(!seen(e))bad='no message shown'}
  if(k==='hidden'){e=Q(a);if(seen(e))bad=`still says “${e.innerText.trim().slice(0,50)}”`}
  if(k==='off'){e=Q(a);if(!e.disabled)bad='can still be used'}
  if(k==='on'){e=Q(a);if(e.disabled)bad='is blocked'}
  if(k==='named'){e=[...document.querySelectorAll('input,textarea,select')].find(x=>!(x.labels?.length||x.getAttribute('aria-label')||x.getAttribute('aria-labelledby')));if(e)bad='an input has no name'}
  if(k==='narrow'){if(document.documentElement.scrollWidth>innerWidth)bad=`page is ${document.documentElement.scrollWidth} px wide`}
  if(bad){mark(e,'drv-bad');return bad}mark(e,'drv')}
 await wait(pace)}return''}
addEventListener('message',async ev=>{const d=ev.data;if(!d||!d.play)return;const me=++token;let bad;try{bad=await play(d.play,me,d.pace??350)}catch(x){bad='could not play: '+x.message}if(me===token)parent.postMessage({done:d.i,bad},'*')});
parent.postMessage({ready:1},'*')})();
