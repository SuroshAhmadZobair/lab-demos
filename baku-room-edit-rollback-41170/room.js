const get=id=>document.getElementById(id)
const engines=['baku','plain']
let state, waiting=false
if(window.live) get('mode').textContent='Live Baku'
else get('saves').textContent='Replay bookmarks · Baku'

function frame(s){
  const key=s.clay?(s.dusk?'clay-dusk':'clay'):(s.dusk?'dusk':'day')
  return s.failed?(key==='dusk'?'error':key+'-error'):key
}
function replay(cmd,name){
  if(cmd==='state'||cmd==='restart'){
    state={snaps:{},baku:{},plain:{}}
    for(const e of engines) Object.assign(state[e],{image:'./media/'+e+'-day.webp',label:'Daylight',status:'Scene opened',responses:records.day[e]})
    name='Daylight'
    cmd='init'
  }
  const b=state.baku,p=state.plain
  if(cmd==='save'||cmd==='init'){
    const id='take-'+(Object.keys(state.snaps).length+1)
    b.selected=id
    state.snaps[id]={...b,name:name||id}
    if(cmd==='save') Object.assign(b,{status:'Bookmark saved',tone:'good',responses:[['Replay bookmark',name||id]]})
  }else if(cmd==='restore'){
    state.baku={...state.snaps[name],status:'Bookmark restored',tone:'good',responses:[['Replay bookmark',state.snaps[name].name]]}
  }else if(cmd==='boundary'){
    Object.assign(b,{status:'process unavailable',tone:'good',responses:records.scope.baku})
    Object.assign(p,{status:'Working directory read',tone:'',responses:records.scope.plain})
  }else{
    for(const e of engines){
      const s=state[e]
      if(cmd==='move'){
        s.failed=e==='plain'
        if(s.failed)s.label='Partial edit'
        s.status=s.failed?'Partial edit remains':'Edit rolled back'
        s.tone=s.failed?'bad':'good'
      }else{
        if(cmd==='dusk')s.dusk=true
        else s.clay=cmd==='clay'
        s.selected=null
        s.label=s.failed?'Partial edit':s.dusk?'Blue hour':s.clay?'Clay sofa':'Daylight'
        s.status=cmd==='dusk'?'Blue hour applied':s.clay?'Clay sofa applied':'Sage sofa applied'
        s.tone='good'
      }
      s.image='./media/'+e+'-'+frame(s)+'.webp'
      const key=cmd==='move'?frame({...s,failed:true}):cmd==='sage'?'dusk-error':cmd==='clay'?'clay':s.clay?'clay-dusk':'dusk'
      s.responses=records[key][e].filter(([c])=>!c.includes('render'))
    }
  }
  return state
}

function format(rows){
  return rows.flatMap(([command,d])=>{
    if(command.includes('render')||command.includes('preview.js'))return []
    const c=command.replace(/--root \S+ /,'').replace('ba script boundary.js','process.cwd()')
    let value=d.result??d
    if(d.error?.message)value=d.error.message.replace(/^.*?:\d+:\d+: /,'')+(d.error.details.rolled_back?'\nrolled_back = true':'')
    else if(d.error)value=d.error
    else if(d.object_count)value=d.object_count+' objects'
    else if(value.fetch)value='fetch, process → '+value.process
    else if(typeof value==='object')value=JSON.stringify(value,(_,v)=>typeof v==='number'?+v.toFixed(2):v)
    return ['› '+c,String(value)]
  }).join('\n')
}
function draw(){
  for(const e of engines){
    const s=state[e],img=get(e+'-image')
    img.src=s.image
    img.alt='Loft · '+s.label
    get(e+'-frame').textContent=s.label
    const footer=get(e+'-status')
    footer.className='view-footer '+(s.tone||'')
    footer.querySelector('span').textContent=s.status
    get(e+'-log').textContent=format(s.responses)
  }
  get('raw').querySelector('pre').textContent=JSON.stringify({Baku:state.baku.responses,Blender:state.plain.responses},null,2)
  const list=document.querySelector('.snapshot-list')
  list.replaceChildren()
  for(const [id,item] of Object.entries(state.snaps).reverse()){
    const btn=document.createElement('button')
    btn.className='snapshot'
    btn.innerHTML='<img alt=""><span></span><i>↶</i>'
    btn.firstChild.src=item.image
    btn.querySelector('span').textContent=item.name
    btn.setAttribute('aria-label','Restore '+item.name)
    btn.setAttribute('aria-pressed',String(state.baku.selected===id))
    btn.onclick=()=>run('restore',id)
    list.append(btn)
  }
  get('move').disabled=state.plain.label==='Partial edit'
  get('clay').textContent=state.color?'Sage sofa':'Clay sofa'
}
async function run(cmd,name=''){
  if(waiting)return
  waiting=true
  document.body.dataset.busy='true'
  get('busy').textContent=window.live?'Running Baku…':''
  document.querySelectorAll('button').forEach(b=>b.disabled=true)
  try{
    const result=window.live?await fetch('./session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cmd,name})}).then(r=>r.json()):replay(cmd,name)
    if(result.error)throw Error(result.error)
    state=result
    state.color=state.baku.clay
    get('busy').textContent=''
    if(cmd==='save'||cmd==='restart')get('name').value=''
  }catch(error){get('busy').textContent=error.message}
  finally{
    document.querySelectorAll('button').forEach(b=>b.disabled=false)
    if(state)draw()
    waiting=false
    document.body.dataset.busy='false'
  }
}
for(const cmd of ['restart','move','dusk','boundary','clay'])get(cmd).onclick=()=>run(cmd==='clay'&&state?.color?'sage':cmd)
get('save').onsubmit=e=>{e.preventDefault();run('save',get('name').value.trim())}
run('state')
const detail = get("render-detail");
for (const button of document.querySelectorAll(".expand")) {
  button.addEventListener("click", () => {
    const engine = button.dataset.render;
    const frame = get(engine + "-frame").textContent;
    const image = get(engine + "-image");
    get("detail-title").textContent = (engine === "baku" ? "With Baku" : "Without Baku") + " · " + frame;
    get("detail-image").src = image.getAttribute("src");
    get("detail-image").alt = image.alt;
    detail.showModal();
  });
}
if(!window.live){
  const launch=document.createElement('button')
  launch.textContent='Run live'
  launch.className='launch'
  launch.onclick=()=>get('launch').showModal()
  document.querySelector('.snapshots h2').append(launch)
}
