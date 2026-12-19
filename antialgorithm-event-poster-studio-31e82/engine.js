// Local poster interpretation of Antialgorithm. Separate the category cue
// from the physical detail, then let that detail determine the lettering.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const ctx=document.createElement('canvas').getContext('2d')
function type(s,x,y,size,color,w=470,font='Arial',anchor='start',weight=700){
  if(!s.trim())return ''
  s=s.toUpperCase()
  ctx.font=weight+' '+size+'px '+font
  const width=ctx.measureText(s).width
  const scale=Math.min(1,w/Math.max(1,width))
  return '<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-weight="'+weight+'" font-size="'+(size*scale)+'" text-anchor="'+anchor+'" fill="'+color+'" '+(width>w?'textLength="'+w+'" lengthAdjust="spacingAndGlyphs"':'')+'>'+esc(s)+'</text>'
}
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const wrap=(bg,art)=>'<svg xmlns="http://www.w3.org/2000/svg" width="540" height="720" viewBox="0 0 540 720">'+rect(0,0,540,720,bg)+art+'</svg>'
function lines(s){
  const words=s.split(/\s+/)
  if(words.length===1)return words
  const mid=words.slice(1).map((_,i)=>words.slice(0,i+1).join(' ').length).sort((a,b)=>Math.abs(a-s.length/2)-Math.abs(b-s.length/2))[0]
  return [s.slice(0,mid),s.slice(mid).trim()]
}
function compose(title,event,place,date){
  const name=title.replace(/\s+/g,' '), rows=lines(name)
  const center=(s,y,size,w=462)=>type(s,270,y,size,'#fff8ef',w,'Arial','middle')
  const music=/music|jazz|concert|ambient|techno|sound|rave|dj\b|rock|dance|opera|vinyl|band\b|choir|disco/i.test(event)
  let base,idea
  if(music){
    const labels=['',center(name,178,88),center(event,222,21),center(date,617,31),center(place,654,18)]
    base=atob(originals.without.split(',')[1]).replace(/<text .*?<\/text>/g,()=>labels.shift())
    idea='A neon waveform signals music, but it could advertise a concert in any venue.'
  }else{
    const motifs=[
      [/poem|poetry|literary|book|read|writ|story/i,'Oversized quotation marks','a reading','“ ”','#843643'],
      [/film|cinema|screen|movie/i,'A play button','a screening','▶','#21387c'],
      [/food|supper|dinner|cook|coffee|bak|tast|tea\b/i,'A steaming cup','food and drink','☕︎','#964027'],
      [/flower|garden|plant|sustain|eco\b/i,'A flower','a garden event','✿','#245543'],
      [/run|race|bike|cycl|sport/i,'A forward arrow','motion','➜','#263b54'],
      [/tech|code|software|hack|robot|digital/i,'Angle brackets','a tech event','</>','#123a62'],
      [/art|print|design|gallery|exhibit/i,'Geometric shapes','an art show','● ▲','#a33723'],
      [/./,'A radial burst','an announcement','✳','#473282']]
    const [,icon,signal,symbol,bg]=motifs.find(m=>m[0].test(event))
    idea=icon+' '+(icon.endsWith('s')?'suggest':'suggests')+' '+signal+'. It says nothing about the venue.'
    base=wrap(bg,`<g transform="translate(270 361)" stroke="#ffedd9" opacity=".32">${repeat(90,i=>'<path transform="rotate('+i*4+')" d="M0 -134V-'+(174+17*Math.sin(i*Math.PI/9))+'"/>')}</g>`+center(name,105,82)+center(event,148,21)+type(symbol,270,symbol==='“ ”'?480:416,164,'#ffdea0',265,'DejaVu Sans','middle')+center(date,605,38)+center(place,656,21))
  }
  let art,reason
  const ink='#112e29',paper='#fbefd2'
  function meta(c,font='Arial'){
    return type(event,28,52,24,c,484,font)+rect(28,74,484,2,c)+rect(28,597,484,2,c)+type(date,28,648,39,c,484,font)+type(place,28,689,22,c,484,font)
  }
  function headline(color,font='Arial',y=350,size=142){
    return rows.map((s,i)=>type(s,270,y+(i-(rows.length-1)/2)*size*.9+size*.28,size,color,464,font,'middle')).join('')
  }
  const cue=place.toLowerCase()
  const location=place.replace(/^(The|An|A) /,m=>m.toLowerCase())
  if(/station|train|rail|terminal|airport|depot|platform|metro|subway|bus stop/.test(cue)){
    const amber='#ffbc28'
    let board=''
    const count=Math.max(6,...rows.map(s=>Array.from(s).length)), step=490/count
    rows.forEach((s,j)=>{
      const y=rows.length===1?258:174+j*160
      board+=repeat(count,i=>{
        const x=25+i*step
        return rect(x,y,step-3,148,'#353733')+rect(x,y+75,step-3,73,'#272925')+
        rect(x,y+73,step-3,3,'#10100e')+
        type(Array.from(s)[i]||'',x+(step-3)/2,y+112,114,'#ffefcc',step*.88,'Arial','middle')
      })
    })
    art=wrap('#141512',rect(0,0,540,94,amber)+type(event,24,60,34,'#181810',425)+
    '<path d="M468 46h47m-22-21 22 21-22 21" fill="none" stroke="#181810" stroke-width="7"/>'+
    repeat(35,i=>rect(25+i*14,128,8,4,amber))+board+
    repeat(35,i=>rect(25+i*14,527,8,4,amber))+type(date,25,614,56,amber,490,'monospace')+type(place,25,678,29,'#ffeaca',490,'monospace'))
    reason='Use the departure board at '+location+'. Each letter gets its own split flap, with signal amber for the header.'
  }else if(/forest|tree|wood|cedar|oak\b|pine\b|grove|orchard|park\b|garden|greenhouse|botanic|barn|timber/.test(cue)){
    const seed=Array.from(place+name).reduce((a,c)=>a+c.charCodeAt(0),0)
    const rings=repeat(51,i=>{
      const r=6+i*7.2
      return '<path d="'+repeat(130,j=>{
        const t=j*Math.PI/65,rad=r*(1+.06*Math.sin(5*t+seed)+.04*Math.sin(t*9+i*.07)+.013*Math.cos(t*23)) +Math.sin(j*17+i)*1.6
        return (j?'L':'M')+(331+rad*Math.cos(t)).toFixed(1)+' '+(311+rad*Math.sin(t)*.83).toFixed(1)
      })+'Z" stroke-width="'+(i%8===0?4:1.6)+'"/>'
    })
    art=wrap('#f6da83','<clipPath id="cut"><rect y="76" width="540" height="521"/></clipPath><g clip-path="url(#cut)">'+rect(0,76,540,521,ink)+'<g fill="none" stroke="#97b469">'+rings+'</g></g><g stroke="'+ink+'" stroke-width="9" paint-order="stroke">'+headline(paper,'Georgia,serif')+'</g>'+meta(ink))
    reason='Use the growth rings of a tree from '+location+'. Uneven lines surround the title like a woodcut.'
  }else if(/pool|tile|bath|mosaic/.test(cue)){
    art=atob(originals.with.split(',')[1])
    if(name.toUpperCase()!=='DEEP END'){
      const letters=rows.map((s,i)=>type(s,50,rows.length===1?382:322+125*i,139,'url(#tile)',375)).join('')
      art=art.slice(0,art.indexOf('<path d="M47 196'))+'<pattern id="tile" width="16" height="16" patternUnits="userSpaceOnUse">'+rect(1,1,14,14,'#ebffd7')+'</pattern>'+letters+art.slice(art.indexOf('<path d="M447 201'))
    }
    art=art.slice(0,art.indexOf('<text x="34" y="52"'))+type(event,33,76,30,'#123d48')+type(date,33,658,35,'#123d48')+type(place,33,687,19,'#123d48')+'</svg>'
    reason='Lay the title in pale ceramic tiles. The gaps between letters follow the same grout lines as the pool floor.'
  }else if(/sea\b|beach|water|lake|river|dock|pier|harbo|canal|ocean|shore|boat|bay\b|port\b|ferry|floating/.test(cue)){
    art=wrap('#ffc565',rect(0,333,540,260,'#062849')+type(name,270,314,148,'#062849',500,'Arial','middle')+'<defs><g id="reflection">'+type(name,270,314,148,'#ffc565',500,'Arial','middle')+'</g></defs>'+repeat(49,i=>`<clipPath id="r${i}">${rect(0,334+i*5,540,4-i*.05,'white')}</clipPath><g clip-path="url(#r${i})"><use href="#reflection" transform="translate(${Math.cos(i*13)*(4+i*.7)} 900) scale(1 -1.8)"/></g>`)+meta('#062849'))
    reason='Set the title at the waterline of '+location+'. Its reflection breaks into strips that drift further apart with each ripple.'
  }else if(/warehouse|factory|hangar|mill\b|workshop|garage|industrial|metal|shed|steel|foundry/.test(cue)){
    art=wrap('#f65721','<defs><g id="wall">'+rect(0,95,540,480,'#282826')+headline('#f8dfaf')+'</g></defs>'+repeat(36,i=>`<clipPath id="f${i}">${rect(i*15,100,15,470,'white')}</clipPath><g clip-path="url(#f${i})"><use href="#wall" y="${i%2?4:-4}"/>${rect(i*15,100,15,470,i%2?'#ffffff20':'#00000048')}</g>`)+meta('#1c1917'))
    reason='Paint the title on corrugated siding at '+location+'. Each fold offsets the lettering and catches a different amount of light.'
  }else if(/cinema|movie|film|theat|projection/.test(cue)){
    const holes=repeat(17,i=>rect(15+i*31,118,20,14,paper)+rect(15+i*31,547,20,14,paper))
    art=wrap(paper,rect(0,100,540,480,'#191718')+holes+rect(12,150,516,380,'#ba311f')+
      '<circle cx="270" cy="340" r="167" stroke="#fc9f58" stroke-width="3" fill="none"/>'+
      '<path d="M270 150V530M12 340H528" stroke="#fc9f58" stroke-width="2"/>'+headline(paper,'Arial',340,125)+meta('#241a19'))
    reason='Enlarge a single frame from the projector at '+location+'. The sprocket holes become the edges of the poster.'
  }else if(/librar|book|archive|shelf|shelves/.test(cue)){
    art=wrap('#442838',rows.map((s,i)=>{
      const y=rows.length===1?223:116+i*224
      const letters=Array.from(s),w=488/letters.length
      return letters.map((ch,j)=>{
        const x=26+j*w,h=169+(j*13+i*7)%41,c=['#f79462','#e6ce94','#acc9bf','#ebaeac'][(i+j)%4]
        return rect(x,y+208-h,w-3,h,c)+rect(x,y+174,w-3,4,'#442838')+rect(x,y+182,w-3,2,'#442838')+type(ch,x+w/2-1,y+144,115,'#442838',w*.87,'Georgia,serif','middle')
      }).join('')
    }).join('')+meta(paper))
    reason='Shelve the title at '+location+'. Each letter occupies a book spine, with binding bands running beneath the words.'
  }else if(/rooftop|skyline|tower|city|high.rise|apartment|office|balcony/.test(cue)){
    const blocks=repeat(12,i=>{
      const y=155+((i*71+name.length*13)%181)
      return rect(i*46,y,44,595-y,'#191936')+repeat(Math.floor((584-y)/17),j=>rect(i*46+6+(j%3)*12,y+7+j*17,7,10,(j+i)%4?'#575573':'#ffd68e'))
    })
    art=wrap('#ff956c','<circle cx="377" cy="245" r="120" fill="#ffdb7e"/>'+blocks+'<g stroke="#191936" stroke-width="8" paint-order="stroke">'+headline('#fff4cb','Arial',418,128)+'</g>'+meta('#191936'))
    reason='Borrow the sightline from '+location+'. The title sits among lit windows below a broken roofline.'
  }else{
    // Use the actual place name as a printing matrix for unclassified settings.
    const word=place.replace(/^(the|an?) /i,'').toUpperCase()
    const hue=Array.from(word).reduce((h,c)=>(h*31+c.codePointAt(0))%360,0)
    const bg='hsl('+hue+',65%,18%)', light='hsl('+((hue+145)%360)+',90%,75%)'
    art=wrap(bg,'<clipPath id="window">'+rect(0,82,540,510,'white')+'</clipPath><g clip-path="url(#window)">'+repeat(13,i=>type(word,270+Math.sin(i*.6)*26,109+i*40,52,light,485,'monospace','middle'))+'<g stroke="'+bg+'" stroke-width="17" paint-order="stroke">'+headline('#fffaf0')+'</g></g>'+meta('#fffaf0'))
    reason='Build the texture from the words “'+word+'”. Repeat the venue in offset lines and cut space for the title through them.'
  }
  return [{svg:base,note:idea},{svg:art,note:reason}]
}
