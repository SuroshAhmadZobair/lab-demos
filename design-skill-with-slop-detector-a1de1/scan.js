/* Runs Impeccable's own in-page detector inside a page when the parent asks. */
(function(){
  window.__IMPECCABLE_CONFIG__={autoScan:false};
  let ready;
  const load=()=>ready||(ready=new Promise((ok,no)=>{const s=document.createElement('script');s.src='../impeccable/detect-antipatterns-browser.js';s.onload=ok;s.onerror=()=>no(new Error('detector did not load'));document.head.append(s)}));
  const say=m=>parent.postMessage(Object.assign({from:'pane'},m),'*');
  addEventListener('message',async e=>{
    if(e.source!==parent||!e.data||!e.data.cmd)return;
    try{
      if(e.data.cmd==='scan'){await load();const raw=await window.impeccableScanAsync();
        const groups=await window.impeccableDetectAsync();say({type:'found',groups,marked:raw.length})}
      if(e.data.cmd==='clear')document.querySelectorAll('[class*="impeccable-"]').forEach(n=>n.remove());
      if(e.data.cmd==='goto'){const el=document.querySelector(e.data.selector);if(el)scrollTo({top:el.getBoundingClientRect().top+scrollY-innerHeight*.4,behavior:'smooth'})}
    }catch(err){say({type:'error',message:String(err.message||err)})}
  });
  say({type:'ready'});
})();
