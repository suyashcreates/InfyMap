
// All live state is scoped to this page. Never put a position in a URL or browser storage.
let watchId=null,watchGeneration=0,freshTimer=null,following=false,pendingGPS=null,ride=null,
 via='',measure=null,fixNotice='',rawFix=null,offset=[0,0],spoken=false,voiceKey='',lastTime=0
const tracking=()=>watchId!==null
const hasVoice=()=>!!(window.speechSynthesis&&window.SpeechSynthesisUtterance)
const xy=p=>[p.x,p.y]
function projectSegment(p,a,b){
 let [e,n]=localMetres(a,b),[u,v]=localMetres(a,p)
 let t=clamp((e*u+n*v)/(e*e+n*n||1),0,1)
 let pos=[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]
 return {pos,gap:distance(p,pos),t}
}
function closestEdge(p){
 let best={gap:Infinity}
 for(let a in edges){
  if(a==='__fix')continue
  for(let e of edges[a]){
   if(e.id<a)continue
   let snap=projectSegment(p,points[a],points[e.id])
   if(snap.gap<best.gap)best={...snap,a,b:e.id,title:e.title}
  }
 }
 return best
}
// A temporary outbound-only start splits the nearest path. Other routes cannot use it.
function gpsOrigin(){
 const q=closestEdge(xy(loc))
 points.__fix=q.pos
 edges.__fix=[q.a,q.b].map(id=>({id,title:q.title,d:distance(q.pos,points[id])}))
 return q
}
function computeTrip(a,b,stop){
 let start=a.id==='gps'?'__fix':a.node
 let snap=start==='__fix'?gpsOrigin():null
 let first=findPath(start,stop?.node||b.node,mode)
 let path=[...first.path]
 if(snap&&distance(points[path[0]],points[path[1]])<1)path.shift()
 let mid=stop?path.length-1:-1
 if(stop)path.push(...findPath(stop.node,b.node,mode).path.slice(1))
 return {path,snap,mid}
}
function trackLine(){
 if(!tracking())return ''
 if(fixNotice)return fixNotice
 return loc?'GPS ±'+Math.ceil(loc.accuracy)+' m'+(offset.some(Boolean)?' · Aligned':''):'Locating…'
}
function tracker(){
 let el=$('#tracker')
 el.hidden=!tracking()&&!measure
 if(measure){
  let d=measure.reduce((s,p,i)=>i?s+distance(p,measure[i-1]):0,0)
  el.innerHTML='<b>'+(!measure.length?'Tap two points':measure.length===1?'Tap next point':'~'+meters(d))+'</b>'+symbol('left','Undo last point','undo')+'<button data-act="resetMeasure">Reset</button><button data-act="measure">Done</button>'
 }else if(tracking()){
  el.innerHTML='<button class="fixState" data-act="recenter">'+icon('location',18)+'<span>'+trackLine()+(loc&&!following&&!fixNotice?' · Follow':'')+'</span></button>'+(loc&&!fixNotice?symbol('fit','Align GPS at a landmark','align','icon',17):'')+'<button class="stop" data-act="stopGPS">Stop</button>'
 }else el.innerHTML=''
 document.body.classList.toggle('measuring',!!measure)
 document.body.classList.toggle('tracking',tracking())
}
function locate(target){
 if(!window.isSecureContext||!navigator.geolocation){toast('GPS needs a secure browser with location access. Choose a campus start manually.');return}
 if(measure){measure=null;tracker()}
 if(walk)walk.follow=false
 if(target)pendingGPS={kind:'walk',target}
 else if(page==='directions'&&editing==='from')pendingGPS={kind:'from'}
 else if(page==='directions'&&editing==='to')pendingGPS={kind:'destination'}
 else if(page==='directions'&&to&&!ride)pendingGPS={kind:'from'}
 following=true;isFit=false
 if(tracking()){
  if(loc&&!fixNotice){useFix();if(!ride&&!pendingGPS)go(loc.x,loc.y,1.8)}
  tracker();return
 }
 const gen=++watchGeneration
 fixNotice='Locating…';lastTime=0
 try{
  watchId=navigator.geolocation.watchPosition(pos=>{if(gen===watchGeneration)onFix(pos)},error=>{
   if(gen!==watchGeneration)return
   if(error.code===1){stopGPS(false);toast('Location blocked. Allow location in this site’s browser settings to use live GPS.');return}
   pauseFix(error.code===3?'GPS timed out · Retrying':'GPS unavailable · Retrying')
  },{enableHighAccuracy:true,timeout:15000,maximumAge:1500})
  controls();tracker()
 }catch(e){stopGPS(false);toast('Cannot access GPS here. Open InfyMap in your phone browser.')}
}
function pauseFix(t){
 fixNotice=t;clearTimeout(freshTimer)
 if(ride)liveText()
 tracker();render()
}
function onFix({coords,timestamp}){
 if(!tracking()||document.hidden||timestamp<lastTime)return
 const {latitude,longitude,accuracy,heading}=coords
 if(!Number.isFinite(latitude+longitude+accuracy)||accuracy>100||accuracy<=0){pauseFix('Weak GPS · Retrying');return}
 if(timestamp&&Date.now()-timestamp>23000){pauseFix('Old position · Retrying');return}
 lastTime=timestamp||Date.now()
 rawFix=gpsPoint(latitude,longitude)
 let x=rawFix[0]+offset[0],y=rawFix[1]+offset[1]
 if(!inCampus(x,y)){
  if(!loc){stopGPS(false);toast('Outside the campus map. Select a starting landmark to preview a route.')}
  else pauseFix('Outside campus · Paused')
  return
 }
 const initial=!loc
 let angle=loc?.angle
 if(Number.isFinite(heading)&&heading>=0)angle=heading+3
 else if(loc&&distance(xy(loc),[x,y])>Math.max(4,accuracy*.55))angle=Math.atan2(x-loc.x,loc.y-y)*180/Math.PI
 fixNotice=''
 loc={id:'gps',name:'My location',label:'My location',cat:'service',icon:'location',x,y,node:nearest([x,y]),accuracy,angle,error:accuracy+(offset.some(Boolean)?12:26),sub:'Live estimate',desc:'The shaded area includes an allowance for map alignment. Check the nearest landmark.'}
 clearTimeout(freshTimer)
 freshTimer=setTimeout(()=>pauseFix('Last position · Waiting for GPS'),23000)
 const requested=!!pendingGPS
 if(requested)useFix()
 else if(ride)advanceTrip()
 else if(!editing&&page==='directions'&&from==='gps'&&to){
   buildRoute();let s=panel.querySelector('.scroll')?.scrollTop||0;layout()
   if(panel.querySelector('.scroll'))panel.querySelector('.scroll').scrollTop=s
 }
 if(following&&(!requested||ride))go(loc.x,loc.y,initial?1.9:Math.max(cam.z,.9),!initial)
 else render()
 tracker()
}
function useFix(){
 let request=pendingGPS;pendingGPS=null
 if(!request)return
 if(request.kind==='walk'){
  const dest=request.target
  if(!pFor(dest)||dest==='gps')return
  stopPlayer();page='directions';editing='';folded=expanded=false;chosen='';category=query='';from='gps';to=dest
  if(via===to)via=''
  buildRoute()
  ride={progress:0,misses:0,arrival:0,atEnd:false,reroutes:0}
  following=true;voiceKey='';layout();setHash();advanceTrip();go(loc.x,loc.y,2.2)
 }else if(request.kind==='destination'){
  directions('gps',to==='gps'?'':to)
  toast('Your location is the start. Pick a destination.')
 }else directions('gps',to==='gps'?'':to)
}
function stopGPS(notify=true){
 watchGeneration++
 if(tracking())navigator.geolocation.clearWatch(watchId)
 clearTimeout(freshTimer)
 watchId=null;pendingGPS=null;loc=null;following=false;fixNotice='';rawFix=null;offset=[0,0];lastTime=0
 endTrip();tracker();controls()
 if(from==='gps'||to==='gps'){
  const dest=to==='gps'?'':to
  from='gate2';to='';via=''
  if(page==='directions'||page==='walk'){editing='';if(dest&&pFor(dest))openPlace(dest);else list()}
 }
 if(page==='place'&&chosen==='gps')list()
 delete points.__fix;delete edges.__fix
 render()
 if(notify)toast('Location tracking stopped.')
}
function endTrip(){
 if(spoken&&hasVoice())speechSynthesis.cancel()
 spoken=false;voiceKey='';ride=null
}
function moveFollow(){
 if(following){following=false;tracker()}
}
function projectProgress(){
 const r=result
 let best={gap:Infinity,at:0,pos:points[r.path[0]]}
 const last=r.mid>=0?r.mid:r.path.length-1
 if(!last)return {...best,gap:distance(xy(loc),best.pos)}
 for(let i=0;i<last;i++){
  let q=projectSegment(xy(loc),points[r.path[i]],points[r.path[i+1]])
  let at=r.cumulative[i]+q.t*(r.cumulative[i+1]-r.cumulative[i])
  if(q.gap<best.gap)best={...q,at}
 }
 return best
}
function advanceTrip(){
 if(!ride||!loc||!result)return
 if(ride.atEnd){liveText();return}
 let snap=projectProgress()
 let high=loc.accuracy<=35
 if(high&&via&&distance(xy(loc),points[idFor(via).node])<29){
  if(++ride.arrival>=2){
   toast('Near '+idFor(via).name+'. Continuing to '+pFor(to)?.name+'.');via='';buildRoute();ride.progress=0;ride.arrival=0;snap=projectProgress();layout()
  }
 }else if(high&&!via&&distance(xy(loc),points[pFor(to).node])<26){
  if(++ride.arrival>=2)ride.atEnd=true
 }else ride.arrival=0
 if(high&&snap.gap>Math.max(39,loc.accuracy*1.7)){
  if(++ride.misses>=2&&(!ride.lastReroute||Date.now()-ride.lastReroute>15000)){
   const edge=closestEdge(xy(loc))
   if(edge.gap+12<snap.gap){
    buildRoute();ride.progress=0;ride.misses=0;ride.reroutes++;ride.lastReroute=Date.now();voiceKey=''
    snap=projectProgress();toast('Route updated from your nearest mapped path.')
   }
  }
 }else ride.misses=0
 if(high&&snap.gap<48)ride.progress=snap.at
 ride.gap=snap.gap;liveText();render()
}
function livePanel(){
 return '<div class="head">'+icon('location',20)+'<h2>Live walk</h2><button class="textBtn stop" data-act="stopGPS">End walk</button></div><div class="scroll guidance"><div class="destinationTitle">To '+pFor(to).name+'</div><h2 id="nextTurn" aria-live="polite"></h2><div id="eta"></div><div id="liveProgress"><span></span></div><div id="quality"></div>'+
 '<div class="actions"><button class="primary" data-act="recenter">'+icon('location',18)+'Follow</button><button class="secondary" data-act="voice" id="voice">'+(spoken?'Mute':'Voice off')+'</button>'+symbol('fit','Show route','fit','square')+'</div>'+
 (via?'<button class="textBtn" data-act="skipStop">Skip stop at '+idFor(via).name+'</button>':'')+
 '<div class="sub">Estimated paths and entrances. Check signs as you walk. Keep this tab open.</div><button class="textBtn" data-act="align">Align GPS at a landmark</button></div>'
}
function liveText(){
 if(!ride||!$('#nextTurn'))return
 let current=ride.progress,rem=Math.max(0,result.d-current)
 let step=result.steps.find(s=>s.at>current+5)||result.steps.at(-1)
 let start=result.steps[0]
 let msg=current<9&&start!==step&&start.at===0?start.msg:step.at-current>=12?'In '+meters(step.at-current)+', '+step.msg[0].toLowerCase()+step.msg.slice(1):step.msg
 let issue=fixNotice||(loc.accuracy>35?'Weak GPS · Check your position':ride.gap>48?'Away from mapped path · Check signs':'')
 if(ride.atEnd){msg='Near '+pFor(to).name;rem=0}
 else if(via&&result.mid>=0&&result.cumulative[result.mid]-current<15)msg='Check the signs for '+idFor(via).name
 if(issue)msg=issue
 $('#nextTurn').textContent=msg
 $('#eta').textContent=ride.atEnd?'Check the entrance signs':(issue?'Last estimate · ':'')+'~'+meters(rem)+' · '+mins(rem)+' min · '+new Date(Date.now()+rem/75*60000).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'})
 $('#liveProgress span').style.width=(ride.atEnd?100:100*current/(result.d||1))+'%'
 $('#quality').textContent=via?'Next stop · '+idFor(via).name:ride.reroutes?'Route updated '+ride.reroutes+'×':'Walking · '+(mode==='simple'?'Fewer turns':'Shortest')
 const key=issue||[ride.atEnd,step.node,step.at-current<35,current<9,ride.reroutes,via].join(',')
 if(!document.hidden&&spoken&&key!==voiceKey&&hasVoice()){
  voiceKey=key;speechSynthesis.cancel()
  const u=new SpeechSynthesisUtterance(msg.replace(/([0-9]) m\b/g,'$1 metres').replace(' km',' kilometres'))
  u.lang='en-IN';u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error)&&spoken){spoken=false;toast('Voice unavailable on this device. Follow the on-screen cues.');if($('#voice'))$('#voice').textContent='Voice off'}}
  speechSynthesis.speak(u)
 }
}
function overlay(project,z){
 let html=''
 if(measure){
  let vertices=measure.map(project)
  html+='<polyline points="'+vertices.map(a=>a.join(',')).join(' ')+'" stroke="#ffd861" stroke-width="4" fill="none" stroke-dasharray="8 4"/>'
  for(let [x,y] of vertices)html+='<circle cx="'+x+'" cy="'+y+'" r="6" fill="#212f36" stroke="white" stroke-width="3"/>'
 }
 if(loc&&!walk){
  let [x,y]=project(xy(loc)),r=Math.max(15,z*loc.error),col=fixNotice?'#708399':'#186bff'
  html+='<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="'+col+'24" stroke="'+col+'8a"/>'+
   (Number.isFinite(loc.angle)&&!fixNotice?'<path d="M0-23 9-7 0-10 -9-7Z" fill="'+col+'" stroke="white" stroke-width="2" transform="rotate('+loc.angle+')"/>':'')+
   '<circle r="10" fill="'+col+'" stroke="#fff" stroke-width="3"/></g>'
 }
 return html
}
window.addEventListener('pagehide',()=>{if(tracking())stopGPS(false)})
document.addEventListener('visibilitychange',()=>{if(tracking()&&document.hidden){if(spoken&&hasVoice())speechSynthesis.cancel();voiceKey='';pauseFix('Waiting for fresh GPS')}})


function chooseAlignment(){
 if(!loc||fixNotice){toast('Wait for a fresh GPS location first.');return}
 const near=places.filter(v=>distance([v.x,v.y],rawFix)<155).sort((a,b)=>distance(xy(a),xy(loc))-distance(xy(b),xy(loc)))
 showDialog('Align your position','<div class="prose"><p>Only select a place if you are standing at its pin. This adjusts the map offset until you stop tracking. Buildings and paths are approximate.</p><button class="secondary" data-act="anchor:reset">Reset correction</button>'+near.map(p=>'<button class="option" data-act="anchor:'+p.id+'">'+icon(p.icon,18)+p.name+' · '+meters(distance(xy(p),xy(loc)))+'</button>').join('')+'</div>')
}
function nearby(base=loc&&!fixNotice?'gps':chosen||'gate2',category=''){
 if(!pFor(base)||base==='pin')base='gate2'
 let p=pFor(base)
 let items=places.filter(q=>q!==p&&(!category||q.cat===category)).map(q=>[q,findPath(p.node,q.node).d]).sort((a,b)=>a[1]-b[1])
 const list=(loc&&!fixNotice?[loc]:[]).concat([...places].sort((a,b)=>a.name.localeCompare(b.name)))
 showDialog('Nearby places','<div class="prose near"><label>Walking from<select id="nearBase">'+list.map(q=>'<option value="'+q.id+'" '+(p.id===q.id?'selected':'')+'>'+q.name+'</option>').join('')+'</select></label><label>Show<select id="nearCat"><option value="">All categories</option>'+Object.keys(cats).map(c=>'<option value="'+c+'" '+(category===c?'selected':'')+'>'+cats[c][0]+'</option>').join('')+'</select></label><p class="sub">Shortest estimated walks from the nearest mapped junction. Select a place for directions.</p>'+items.slice(0,10).map(([q,d])=>'<button class="option" data-act="nearRoute:'+q.id+'" style="color:'+cats[q.cat][1]+'">'+icon(q.icon,18)+'<strong>'+q.name+'</strong><small>'+(d?meters(d)+' · '+mins(d)+' min':'Same area')+'</small></button>').join('')+'</div>')
 $('#nearBase').onchange=$('#nearCat').onchange=()=>nearby($('#nearBase').value,$('#nearCat').value)
}
function stopPicker(){
 let options=q=>searchPlaces(q).filter(p=>![from,to].includes(p.id)&&p.node!==pFor(to)?.node&&p.node!==pFor(from)?.node).map(p=>'<button class="option" data-act="via:'+p.id+'">'+icon(p.icon,18)+p.name+'</button>').join('')||'<p>No matching stops.</p>'
 showDialog('Add a stop','<div class="prose near"><input type="search" id="stopSearch" aria-label="Find a stop" placeholder="Search places and food courts…"><div id="choices">'+options('')+'</div></div>')
 $('#stopSearch').oninput=e=>$('#choices').innerHTML=options(e.target.value)
}
function stopLink(){
 return '<div class="stopLink">'+(via?'<button class="textBtn" data-act="stops">'+icon('pin',15)+'Via '+idFor(via).name+'</button>'+symbol('close','Remove stop','via','icon',16):'<button class="textBtn" data-act="stops">'+icon('plus',16)+'Add stop</button>')+'</div>'
}
function actionsExtra(op,id){
 switch(op){
 case 'live':locate(id||to);break
 case 'stopGPS':stopGPS();break
 case 'recenter':if(loc){following=true;isFit=false;go(loc.x,loc.y,Math.max(1.9,cam.z));tracker()}else toast('Waiting for an accurate GPS fix.');break
 case 'voice':
  if(!hasVoice()){toast('Voice instructions are unavailable in this browser.');break}
  spoken=!spoken;voiceKey='';if(!spoken)speechSynthesis.cancel();$('#voice').textContent=spoken?'Mute':'Voice off';liveText();break
 case 'align':chooseAlignment();break
 case 'anchor':{
  if(!loc||!rawFix||fixNotice){toast('Wait for an updated GPS fix.');break}
  let p=idFor(id)
  offset=p?[p.x-rawFix[0],p.y-rawFix[1]]:[0,0]
  loc.x=rawFix[0]+offset[0];loc.y=rawFix[1]+offset[1];loc.error=loc.accuracy+(p?12:26);loc.node=nearest(xy(loc))
  if(ride){useRealign()}else if(page==='directions'&&from==='gps'){buildRoute();layout()}
  tracker();go(loc.x,loc.y,1.95);toast(p?'Aligned at '+p.name:'GPS correction cleared.');break}
 case 'skipStop':via='';useRealign();break
 case 'stops':stopPicker();break
 case 'via':via=id||'';directions(from,to);break
 case 'nearby':nearby();break
 case 'nearRoute':via='';mode='walk';directions($('#nearBase').value,id);break
 case 'gallery':showGallery(id);break
 case 'photo':showPic(+id);break
 case 'area':showPic(null,id);break
 case 'measure':
  if(!measure){
   if(ride){toast('End the live walk before measuring.');break}
   moveFollow();if(page!=='explore'||category)list()
   measure=[];choosing=false
  }else measure=null
  tracker();render();break
 case 'undo':measure.pop();tracker();render();break
 case 'resetMeasure':measure=[];tracker();render();break
 }
}
function useRealign(){
 buildRoute();Object.assign(ride,{progress:0,misses:0,arrival:0,atEnd:false});voiceKey='';layout();advanceTrip()
}
function addMeasure(x,y,mark){
 const v=viewport()
 let p=mark&&idFor(mark)?xy(idFor(mark)):[(x-v.x)/cam.z+cam.x,(y-v.y)/cam.z+cam.y]
 if(!inCampus(...p)){toast('Tap inside campus to measure.');return}
 measure.push(p);render();tracker()
}
function newTools(){
 return [['nearby','location','Nearby places'],['gallery','camera','Campus photos'],['measure','ruler',measure?'Finish measuring':'Measure distance']].map(([k,i,t])=>'<button class="option" data-act="'+k+'">'+icon(i,19)+t+'</button>').join('')
}

