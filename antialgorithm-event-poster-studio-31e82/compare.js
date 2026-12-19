const comparison = document.querySelector('.comparison');
const notes = document.querySelectorAll('.notes');
const viewer = document.querySelector('#viewer');
const viewerImage = document.querySelector('#viewer-image');
const viewerLabel = document.querySelector('#viewer-label');
const download = document.querySelector('#download');
const showWithout = document.querySelector('#show-without');
const showWith = document.querySelector('#show-with');

function preview(version) {
  const poster = document.querySelector(`.poster[data-poster="${version}"] img`);
  viewerImage.src = poster.getAttribute('src');
  viewerImage.alt = poster.alt;
  viewerLabel.textContent = version === 'with' ? 'With Antialgorithm' : 'Without Antialgorithm';
  download.href = artwork[version];
  download.download = `${document.querySelector('#title').value.replace(/[^a-z0-9]+/gi,'-')}-${version}.svg`;
  showWithout.setAttribute('aria-pressed', version === 'without');
  showWith.setAttribute('aria-pressed', version === 'with');
  if (!viewer.open) viewer.showModal();
}
document.querySelectorAll('[data-poster]').forEach(button => {
  button.addEventListener('click', () => preview(button.dataset.poster));
});
showWithout.addEventListener('click', () => preview('without'));
showWith.addEventListener('click', () => preview('with'));
document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
const form = document.querySelector('form'), fields = [...form.querySelectorAll('input')]
const examples = [fields.map(f=>f.value),['Last Train','Late jazz concert','The old railway station','04 Oct / 11 PM'],['Understory','Poetry reading','A cedar forest','21 June / 6 PM']]
const originals = {...artwork}
const tabs = [...document.querySelectorAll('.mobile button')]
tabs.forEach((b,i)=>b.onclick=()=>{
  tabs.forEach(t=>t.setAttribute('aria-pressed',t===b))
  comparison.classList.toggle('first',!i)
})
const presets = [...document.querySelectorAll('.examples button')]
presets.forEach((b,i)=>b.onclick=()=>{
  fields.forEach((f,j)=>{f.value=examples[i][j];f.setCustomValidity('')})
  form.requestSubmit()
})
form.oninput=e=>e.target.setCustomValidity('')
function run(){
  const data=fields.map(f=>f.value.trim())
  const match=examples.findIndex(ex=>ex.every((v,i)=>v===data[i]))
  presets.forEach((b,i)=>b.classList.toggle('active',match===i))
  const pair=compose(...data)
  ;['without','with'].forEach((key,i)=>{
    const img=document.querySelector('.poster[data-poster="'+key+'"] img')
    img.alt=data[0]+' — '+pair[i].note
    img.src=artwork[key]=match===0?originals[key]:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(pair[i].svg)
    notes[i].querySelector('p').textContent=pair[i].note
    notes[i].hidden=false
    img.closest('article').querySelector('header').after(notes[i])
  })
}
form.onsubmit=e=>{
  e.preventDefault()
  for(const f of fields)if(f.required&&!f.value.trim()){f.setCustomValidity('Enter a value');f.reportValidity();return}
  run()
  tabs[1].click()
  document.activeElement.blur()
  comparison.animate([{opacity:.4},{opacity:1}],{duration:380})
  if(innerWidth<=650)tabs[0].parentNode.scrollIntoView({behavior:'smooth'})
}
run()
