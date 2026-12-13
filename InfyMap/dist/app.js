'use strict'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const panel=$('#panel'),map=$('#map'),root=document.documentElement,modal=$('#modal')
const mobile=()=>innerWidth<=760
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const read=(key)=>{try{return JSON.parse(localStorage.getItem('atlas.'+key)||'[]').filter(id=>Object.hasOwn(lookup,id))}catch{return []}}
const write=(key,val)=>{try{localStorage.setItem('atlas.'+key,JSON.stringify(val))}catch{toast('Storage is unavailable. Changes will last for this session.')}}
let saved=read('saved'),recent=read('recent'),page='explore',category='',query='',chosen='',expanded=false,folded=false,layer='aerial',showNames=true,loc=null,custom=null
let from='gate2',to='',mode='walk',result=null,editing='',walk=null,walkFrame,player=null,toastId,shiftFrame,hot='',isFit=true
let cam={x:936,y:941,z:1},zDefault=1,zMin=.4
const idFor=i=>lookup[i]||null
const pFor=i=>i==='gps'?loc:i==='pin'?custom:idFor(i)
const mins=d=>Math.max(1,Math.round(d/75))
const meters=d=>d>=1000?(d/1000).toFixed(2)+' km':(d<30?Math.round(d):Math.round(d/5)*5)+' m'
const symbol=(name,title,action,cl='icon',size=21,attrs='')=>'<button class="'+cl+'" aria-label="'+title+'" title="'+title+'" data-act="'+action+'" '+attrs+'>'+icon(name,size)+'</button>'
const titleLine=t=>'<div class="head">'+symbol('left','Back','back')+'<h2>'+t+'</h2>'+symbol('close','Close and explore','home')+'</div>'
function toast(t){let n=$('#note');n.textContent=t;n.classList.add('visible');clearTimeout(toastId);toastId=setTimeout(()=>n.classList.remove('visible'),3400)}
function header(){
 return '<div class="top"><button class="brand" data-act="home"><img src="./logo.svg" alt=""><div><h1>Infy<span>Map</span></h1><small>Infosys Mysuru</small></div></button>'+symbol('menu','Map menu','menu')+'</div>'+
 '<div class="search"><button class="logo" data-act="menu" aria-label="InfyMap menu"><img src="./logo.svg" alt=""></button><span class="desksearch">'+icon('search',21)+'</span><input id="query" type="search" autocomplete="off" placeholder="Search '+(mobile()?'InfyMap':'campus')+'..." aria-label="Search campus" value="'+esc(query)+'">'+(page==='search'||category?symbol('close','Clear search and filter','home'):symbol('route','Get directions','route','directions',22))+'</div>'
}
function tabs(){return '<div class="tabs">'+[['explore','compass','Explore'],['saved','save','Saved'],['recent','recent','Recent']].map(([v,i,t])=>'<button data-act="'+v+'" class="'+(page===v?'active':'')+'">'+icon(i,18)+t+'</button>').join('')+'</div>'}
function filterBtn(id,cls){
 const [label,col,i]=cats[id]
 return '<button class="'+cls+(category===id?' active':'')+'" style="--hue:'+col+'" aria-pressed="'+(category===id)+'" data-act="cat:'+id+'">'+icon(i,19)+label+'</button>'
}
function filters(){
 const list=['food','learn','home','sport','fun']
 let el=$('#filters')
 el.innerHTML=list.map(i=>filterBtn(i,'chip')).join('')+'<button class="chip" data-act="more">'+icon('more',18)+'More</button>'
 const hidden=list.filter((v,i)=>!el.children[i].offsetWidth)
 $('#more').innerHTML=[...hidden,'service','office','gate'].map(id=>filterBtn(id,'option')).join('')+'<hr style="margin:4px">'+
 newTools()+'<button class="option" data-act="tour">'+icon('tour',19)+'Virtual tour</button><button class="option" data-act="info">'+icon('info',19)+'About this map</button>'
 if(hidden.includes(category)||['service','office','gate'].includes(category))el.lastElementChild.classList.add('active')
}
function saveBtn(p){const on=saved.includes(p.id);return symbol(on?'saved':'save',on?'Remove '+p.name+' from saved':'Save '+p.name,'save:'+p.id,'icon'+(on?' green':''),20)}
function placeRow(p){
 let info=p.sub
 if(['magna','gec2','gec1','multiplex','cricket'].includes(p.id)&&page==='explore'&&!category)
  info={magna:'Food court · FC 4',gec2:'Global Education Centre 2',gec1:'Global Education Centre 1',multiplex:'Cinema & auditorium',cricket:'Outdoor sports'}[p.id]
 return '<div class="place" data-hover="'+p.id+'"><button class="placeMain" data-act="place:'+p.id+'">'+paint(p,'thumb')+'<div><p>'+p.name+'</p><small>'+info+'</small></div></button>'+saveBtn(p)+'</div>'
}
function browse(){
 if(page==='recent')return recent.map(idFor)
 if(page==='saved')return saved.map(idFor)
 let ps=searchPlaces(query)
 if(category)ps=ps.filter(p=>p.cat===category)
 return ps
}
function listView(){
 const ps=browse(),popular=page==='explore'&&!category
 let h=category?cats[category][0]:({explore:'Popular places',saved:'Saved places',recent:'Recently viewed',all:'All places',search:query?'Search results':'All places'})[page]
 let action=popular?'<button class="textBtn" data-act="all">View all</button>':page==='recent'&&ps.length?'<button class="textBtn" data-act="clearRecent">Clear</button>':'<span class="sub">'+ps.length+(ps.length===1?' place':' places')+'</span>'
 const empty=page==='saved'?['save','No saved places yet','Tap the bookmark beside any place to keep it here.']:page==='recent'?['recent','No recent places','Places you open will appear here.']:['search','No matches','Try GEC 2, a food court number, or a category.']
 return '<div class="section"><h2>'+h+'</h2>'+action+'</div>'+(category==='food'?'<div class="listNote">Select a place for menus and hours from the induction slides.</div>':'')+
 (ps.length?'<div class="results">'+(popular?ps.slice(0,5):ps).map(placeRow).join('')+'</div>':'<div class="empty">'+icon(empty[0],32)+'<h3>'+empty[1]+'</h3><p>'+empty[2]+'</p><button class="secondary" data-act="home">Explore campus</button></div>')+
 (popular?'<div class="quick"><button data-act="gallery">'+icon('camera',18)+'Photos</button><button data-act="nearby">'+icon('location',18)+'Nearby</button><button data-act="tour">'+icon('tour',18)+'Tour</button></div>':'')
}
function details(){
 let p=pFor(chosen),manual=chosen==='pin'||chosen==='gps'
 const [label,col]=cats[p.cat]
 let url='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' Infosys Mysuru')+(p.link?'&query_place_id='+p.link:'')
 return titleLine('Place details')+'<div class="scroll">'+paint(p,'hero')+'<div class="details"><div class="kicker" style="color:'+col+'">'+icon(p.icon,18)+label+'</div><h1>'+p.name+'</h1><div class="sub">'+p.sub+'</div>'+
 '<div class="actions"><button class="primary" data-act="dir:'+p.id+'">'+icon('route')+'Directions</button>'+(manual?'':symbol(saved.includes(p.id)?'saved':'save',saved.includes(p.id)?'Unsave':'Save','save:'+p.id,'square'+(saved.includes(p.id)?' active':''))+symbol('share','Share place','share','square'))+'</div>'+
 '<div class="wayActions"><button class="textBtn blue" data-act="live:'+p.id+'">'+icon('location',17)+'Start live walk</button><button class="textBtn" data-act="nearby">'+icon('pin',15)+'Nearby</button></div>'+
 '<button class="textBtn" data-act="start:'+p.id+'">'+icon('location',16)+'Set as starting point</button><p>'+p.desc+'</p>'+
 (p.area?'<div class="box warn">Approximate area. Confirm the exact entrance on campus.</div>':'')+
 (p.hours?'<h3>Dining hours</h3>'+(p.conflict?'<div class="box warn">The two slides give different hours. Check today’s timing at the counter.</div>':'')+p.hours.map(t=>'<div class="time"><b>'+t[0]+'</b><span>'+t[1]+'</span></div>').join('')+'<div class="sub">Induction slides · Local time in Mysuru</div>':'')+
 (p.hours?'<button class="textBtn" style="margin-top:11px" data-act="slide:'+p.id+'">'+icon('list',17)+'View original dining slide</button>':'')+
 (p.menu?'<h3>'+(chosen==='floating'?'Reservations':'Food & counters')+'</h3><p>'+p.menu+'</p>':'')+
 (manual?'':(p.link?'<hr><a rel="noopener noreferrer" target="_blank" class="detailLink" href="'+url+'">'+icon('map',18)+'Open in Google Maps</a>':'')+'<h3>Nearby on the map</h3>'+places.filter(q=>q.node!==p.node).sort((a,b)=>distance([a.x,a.y],[p.x,p.y])-distance([b.x,b.y],[p.x,p.y])).slice(0,3).map(t=>'<button class="option" data-act="place:'+t.id+'">'+icon(t.icon,18)+t.name+'</button>').join(''))+'</div></div>'
}
function layout(){
 const sm=mobile(),compact=sm&&page==='explore'&&!expanded&&!category
 document.body.classList.toggle('subview',['place','directions','walk'].includes(page))
 panel.className='float '+(compact?'compact ':'')+(folded?'collapsed ':'')+(expanded?'expanded ':'')+(page==='place'?'detailMode':page==='directions'?'routing':'')
 panel.innerHTML='<button class="handle" data-act="handle" aria-label="Expand or collapse panel"></button>'+
 (page==='place'?details():page==='directions'?(ride?livePanel():routePanel()):page==='walk'?walkPanel():header()+tabs()+'<div id="browse" class="scroll">'+listView()+'</div>')
 filters();bindInputs();space();render();if(ride)liveText()
}
function space(){
 const h=mobile()?Math.ceil(panel.getBoundingClientRect().height):0
 root.style.setProperty('--floor',h+'px')
 $('#tools').className=innerHeight-h<437?'low'+(innerHeight-h<272?' tiny':''):''
}
function controls(){
 document.body.classList.toggle('aerial',layer==='aerial')
 document.body.classList.toggle('photographic',layer==='aerial'||layer==='photo')
 $('#tools').innerHTML='<button class="compass" data-act="center" aria-label="Reset map view" title="Reset map view"><svg width="48" height="48" viewBox="0 0 50 50"><text x="25" y="12" fill="#314448" font-size="11" font-weight="bold" text-anchor="middle">N</text><g transform="rotate(3 25 28)"><path d="M25 14 18 31 25 28 32 31Z" fill="#e64e51"/><path d="M25 42 18 31 25 28 32 31Z" fill="#64757e"/></g></svg></button>'+
 '<div class="viewtools">'+symbol('fit','Fit campus or route','fit','control',21)+symbol('location','Track my location','locate','control'+(tracking()?' active':''),23)+'<div class="zoom">'+symbol('plus','Zoom in','plus','',23)+symbol('minus','Zoom out','minus','',23)+'</div></div>'+
 '<button class="layerButton" data-act="layers">'+icon('layers',23)+'Layers</button><div id="scale"></div><button data-act="info" class="credit">'+icon('info',14)+tileCredit()+'</button>'
 $('#layers').innerHTML='<h3>Map layers</h3>'+[['aerial','layers','Satellite'],['flat','map','Simple'],['photo','camera','Induction photo']].map(([id,ic,text])=>'<button class="option '+(layer===id?'active':'')+'" data-act="layer:'+id+'">'+icon(ic,19)+text+(layer===id?'<span>'+icon('check',17)+'</span>':'')+'</button>').join('')+'<hr style="margin:5px"><button class="option" data-act="names">'+icon('list',19)+'Place names<span>'+(showNames?icon('check',17):'Off')+'</span></button>'
}
function viewport(){
 let w=innerWidth,h=innerHeight
 let l=mobile()?0:panel.offsetWidth+parseInt(getComputedStyle(root).getPropertyValue('--pad'))*2
 let b=mobile()?panel.offsetHeight:0,t=mobile()?(['place','directions','walk'].includes(page)?62:126):65
 return {w:w-l,h:Math.max(110,h-b-t),x:(l+w)/2,y:t+Math.max(110,h-b-t)/2,l,t,b}
}
function defaults(){
 let v=viewport()
 zDefault=mobile()?clamp(Math.min(v.w/685,v.h/740),.51,.91):clamp(Math.min(v.w/1395,Math.max(v.w/1590,v.h/1100)),.5,1.35)
 zMin=Math.max(.22,Math.min(v.w/1910,(innerHeight-v.t)/1360))
}
function fitCampus(full=false,instant=false){
 defaults();let v=viewport(),z=full?Math.min(v.w/1760,v.h/1230):zDefault
 isFit=!full;go(full?1000:mobile()?742:985,full?864:mobile()?1010:916,z,instant)
}
function go(x,y,z=cam.z,instant=false){
 cancelAnimationFrame(shiftFrame)
 const start=performance.now(),old={...cam},v=viewport()
 z=clamp(z,Math.min(zMin,v.w/1820,v.h/1300),4.2)
 let end={x,y,z}
 if(instant||matchMedia('(prefers-reduced-motion: reduce)').matches){cam=end;render();return}
 function frame(t){
 let a=1-Math.pow(1-clamp((t-start)/385,0,1),3)
 for(let k of ['x','y','z'])cam[k]=old[k]+(end[k]-old[k])*a
 render();if(a<1)shiftFrame=requestAnimationFrame(frame)
 }shiftFrame=requestAnimationFrame(frame)
}
function zoom(by,x,y){
 let v=viewport(),n=clamp(cam.z*by,zMin,4.2)
 if(x==null){x=v.x;y=v.y}
 isFit=false;go(cam.x+(x-v.x)*(1/cam.z-1/n),cam.y+(y-v.y)*(1/cam.z-1/n),n,true)
}
function fitPoints(arr,max=2.3){
 let a=arr.map(pt=>pt[0]),b=arr.map(pt=>pt[1]),x1=Math.min(...a),x2=Math.max(...a),y1=Math.min(...b),y2=Math.max(...b),v=viewport()
 isFit=false;go((x1+x2)/2,(y1+y2)/2,Math.min(max,Math.max(175,v.w-(mobile()?115:185))/(x2-x1||1),Math.max(90,v.h-151)/(y2-y1||1)))
}
const markerEls=new Map()
function render(){
 const v=viewport(),z=cam.z,offX=v.x-cam.x*z,offY=v.y-cam.y*z
 $('#surface').style.transform='translate3d('+offX+'px,'+offY+'px,0) scale('+z+')'
 const project=([x,y])=>[x*z+offX,y*z+offY]
 if($('#scale')){
 let d=z>2?25:z>1?50:z>.5?100:200
 $('#scale').style.width=d*z+'px';$('#scale').textContent='~'+d+' m'
 }
 const routing=page==='directions'||page==='walk'
 let arr=measure?[]:routing?[...new Set([to,via,from])].filter(i=>i!=='gps'&&pFor(i)).map(pFor):page==='place'?[pFor(chosen),...places.filter(p=>p.id!==chosen)]:browse()
 if(hot&&arr.some(p=>p.id===hot))arr=[idFor(hot),...arr.filter(p=>p.id!==hot)]
 let boxes=[],show=new Set(),filter=!routing&&(!!category||['search','saved','recent'].includes(page)),small=mobile()
 for(let p of arr){
   if(!p)continue
   let [x,y]=project(routing?points[p.node]:[p.x,p.y]),sel=p.id===chosen||routing
   if(ride&&loc&&Math.hypot(x-project(xy(loc))[0],y-project(xy(loc))[1])<42){x+=x<v.x?-48:48;y-=9}
   if(layer==='flat'&&!routing&&p.id==='magna'&&!sel&&!filter&&layer!=='photo'&&z<.78){x+=Math.max(0,48-53*z);y-=Math.max(0,66-86*z)}
   let important=sel||p.id===hot||filter
   if(x<-70||x>innerWidth+70||y<-20||y>innerHeight+68)continue
   if(!important&&!p.major&&p.area&&z<1.15)continue
   if(!important&&p.cat==='service'&&z<2.7)continue
   if(!important&&z<.49&&!p.major)continue
   if(!important&&(x<v.l+21||x>innerWidth-23||y<v.t+18||y>innerHeight-v.b-18))continue
   let big=p.major||important||z>1.35
   let label=routing?p.label||p.name:p.label
   let width=showNames||sel||hot===p.id?Math.max(40,label.length*(big?7.04:6.55)+6):38
   let hit=[x-width/2,y-(big?37:32),x+width/2,y+(showNames?23:5)]
   let overlaps=boxes.some(b=>b[0]<hit[2]&&hit[0]<b[2]&&b[1]<hit[3]&&hit[1]<b[3])
   let dotOnly=overlaps&&(filter||routing||z>1.35)&&!boxes.some(b=>Math.abs(b[4]-x)<36&&Math.abs(b[5]-y)<40)
   if(overlaps&&!dotOnly&&!sel&&hot!==p.id)continue
   if(overlaps&&routing&&p.id===from&&pFor(to)?.node===p.node)continue
   if(!important&&!big&&z<.83&&boxes.length>(small?8:15))continue
   let names=(showNames||hot===p.id||sel)&&!dotOnly
   if(!sel&&(x+width*.5>innerWidth-4||x-width*.5<4))names=false
   boxes.push([...hit,x,y]);show.add(p.id)
   let mark=markerEls.get(p.id)
   if(!mark){mark=document.createElement('button');mark.setAttribute('aria-label',p.name);mark.title=p.name;mark.dataset.id=p.id;markerEls.set(p.id,mark);$('#markers').append(mark)}
   mark.hidden=false;mark.className='marker'+(big?'':' minor')+(sel?' selected':'')+(p.id===hot?' hot':'')
   mark.style.left=x+'px';mark.style.top=y+'px'
   mark.style.setProperty('--hue',routing?(p.id===from?'#3478ea':p.id===via?'#e88720':'#e64d4f'):cats[p.cat][1])
   let content='<span class="drop">'+icon(routing?(p.id===from?'walk':p.id===via?'pin':'flag'):p.icon,19)+'</span>'+(names?'<span class="mlabel">'+label+'</span>':'')
   if(mark._content!==content){mark._content=content;mark.innerHTML=content}
 }
 markerEls.forEach((e,id)=>{if(!show.has(id))e.hidden=true})
 let html=''
 if(result&&result.d&&routing){
   const pts=result.path.map(n=>project(points[n]).join(',')).join(' ')
   html='<g stroke-linecap="round" stroke-linejoin="round" points="" fill="none">'+[[12,'#1e2e652b'],[10,'white'],[7,'#2164e2'],[3.5,'#559aff']].map(([width,col])=>'<polyline points="'+pts+'" stroke="'+col+'" stroke-width="'+width+'"/>').join('')+'</g>'
   for(let n of result.steps.slice(1,-1)){
    let [x,y]=project(points[n.node]);html+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="#fff" stroke="#2268ce" stroke-width="2"/>'
   }
   if(showNames&&layer!=='photo'){
     const avoid=result.path.map(n=>project(points[n]))
     for(let p of places.filter(p=>p.major||p.id==='floating'||p.id==='maitri'||p.id==='enroute')){
       if(p.id===from||p.id===to||p.id===via)continue
       let [x,y]=project([p.x,p.y]),w=p.label.length*3.8+8
       if(x-w<v.l||x+w>innerWidth-15||y<v.t+10||y>innerHeight-v.b-23)continue
       if(boxes.some(b=>b[0]<x+w&&b[2]>x-w&&b[1]<y+20&&b[3]>y-20)||avoid.some(pt=>Math.abs(pt[0]-x)<w&&Math.abs(pt[1]-y)<20))continue
       boxes.push([x-w,y-12,x+w,y+12,x,y])
       html+='<text x="'+x+'" y="'+y+'" class="along">'+esc(p.label)+'</text>'
     }
   }
   if(walk){let [x,y]=project(walk.pos);html+='<circle cx="'+x+'" cy="'+y+'" r="18" fill="#347ef74a"/><circle cx="'+x+'" cy="'+y+'" r="9" fill="#2561df" stroke="#fff" stroke-width="3"/>'}
 }
 if(ride&&result&&ride.progress>0){
  let passed=[]
  for(let i=0;i<result.path.length;i++){
   const p=points[result.path[i]]
   if(result.cumulative[i]<=ride.progress)passed.push(project(p))
   else if(i){
    let a=points[result.path[i-1]],t=(ride.progress-result.cumulative[i-1])/(result.cumulative[i]-result.cumulative[i-1])
    passed.push(project([a[0]+(p[0]-a[0])*t,a[1]+(p[1]-a[1])*t]));break
   }
  }
  html+='<polyline points="'+passed.join(' ')+'" fill="none" stroke="#81959f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
 }
 html+=overlay(project,z)
 $('#route').innerHTML=html
}

function buildRoute(){
 const a=pFor(from),b=pFor(to)
 result=null
 if(!a||!b)return
 if(!via&&[from,to].sort().join(',')==='gec2,magna'){result={d:0,indoor:true,steps:[],path:[]};return}
 result=computeTrip(a,b,idFor(via))
 const ns=result.path
 let dist=0,steps=[],cumulative=[0]
 for(let i=0;i<ns.length-1;i++){
   let id=ns[i],e=edges[id].find(e=>e.id===ns[i+1]),angle=i?turn(ns[i-1],id,ns[i+1]):0
   if(!i||i===result.mid||Math.abs(angle)>35){
    let [x1,y1]=points[id],[x2,y2]=points[ns[i+1]]
    let direction=['east','southeast','south','southwest','west','northwest','north','northeast'][(Math.round((Math.atan2(...localMetres([x1,y1],[x2,y2]).reverse()))*4/Math.PI)+8)%8]
    let action=!i?'Head '+direction+' on ':Math.abs(angle)>150?'Turn back onto ':((Math.abs(angle)<55?'Bear ':'Turn ')+(angle>0?'right':'left')+' onto ')
    let msg=(i===result.mid?'Stop at '+idFor(via).name+'. ':'')+action+e.title
    if(steps.length)steps.at(-1).length=dist-steps.at(-1).at
    steps.push({node:id,at:dist,msg,icon:i?(angle>0?'right':'left'):'walk'})
   }
   dist+=e.d;cumulative.push(dist)
 }
 if(steps.length)steps.at(-1).length=dist-steps.at(-1).at
 steps.push({at:dist,msg:'Arrive near '+b.name,icon:'flag',node:b.node,length:0})
 Object.assign(result,{steps,cumulative,d:dist})
}
function fields(){
 return '<div class="rInputs"><div>'+['from','to'].map((v,i)=>'<label class="destination">'+(i?'<span style="color:#e34e4c">'+icon('pin',21)+'</span>':'<span class="origin"></span>')+'<input id="'+v+'" autocomplete="off" aria-label="'+(i?'Destination':'Starting point')+'" placeholder="'+(i?'Choose destination':'Choose starting point')+'" value="'+esc(pFor(i?to:from)?.name||'')+'"></label>').join('')+'</div>'+(from==='gps'?symbol('location','Recenter on me','recenter'):symbol('swap','Swap starting point and destination','swap'))+'</div>'
}
function suggestions(q=''){
 let list=searchPlaces(q).filter(p=>p.id!==(editing==='from'?to:from))

 if(!q&&custom)list.unshift(custom)
 return '<div class="suggest">'+(!q?'<button class="option" data-act="locate">'+icon('location',19)+'Start from my location</button><button class="option" data-act="choose">'+icon('map',19)+'Choose on map</button>':'')+
 '<small>'+(list.length?(q?'Matching places':'Campus places'):'No results. Try a building name or FC number.')+'</small>'+list.map(p=>'<button class="option" data-act="pick:'+p.id+'" style="--hue:'+cats[p.cat][1]+'">'+icon(p.icon,18)+p.name+'</button>').join('')+'</div>'
}
function routePanel(){
 let prefix=titleLine('Directions')+fields()
 if(editing||!result)return prefix+'<div class="scroll" id="suggestions">'+suggestions()+'</div>'
 const {d,steps}=result
 if(result.indoor)return prefix+'<div class="details"><h2>Inside GEC 2</h2><p>Magna is on B2. '+(to==='magna'?'Follow the food court signs to level B2.':'Follow building signs up from B2 to your assigned hall.')+' Outdoor walking directions end at the entrance.</p></div>'
 if(!d)return prefix+'<div class="details"><h2>Same meeting point</h2><p>Both places use the same approach. Follow the signs at the entrance.</p></div>'
 return prefix+'<div class="routeOptions"><button data-act="mode:walk" class="'+(mode==='walk'?'active':'')+'">'+icon('walk',17)+'Shortest</button><button class="'+(mode==='simple'?'active':'')+'" data-act="mode:simple">'+icon('tour',17)+'Fewer turns</button></div>'+
 '<div class="scroll"><div class="routeSummary"><h2>~'+mins(d)+' min <span>'+meters(d)+' · Walking</span></h2><div class="sub">Estimated paths · Follow posted campus signs</div><div class="actions"><button class="primary gpsAction" data-act="live">'+icon('location',17)+'Start live</button><button class="secondary" data-act="walk">'+icon('play',15)+'Preview</button>'+(![from,to].some(v=>['pin','gps'].includes(v))?symbol('share','Share route','share','square'):'')+'</div>'+stopLink()+
 ([from,to].some(v=>['pin','gps'].includes(v))?'<div class="box">GPS starts on the nearest mapped path. Pins use nearby junctions. The blue circle includes an allowance for map alignment.</div>':'')+
 ([from,to].some(v=>pFor(v)?.area)?'<div class="box warn">This route uses an approximate meeting point. Check the block signs.</div>':'')+'</div>'+
 '<div class="steps">'+steps.map((s,i)=>'<button class="step" data-act="step:'+i+'">'+icon(s.icon,19)+'<span>'+s.msg+'</span><b>'+(s.length?meters(s.length):'')+'</b></button>').join('')+'</div></div>'
}
function fitRoute(){
 if(result)fitPoints([...result.path.map(n=>points[n]),...[from,to].map(id=>[pFor(id).x,pFor(id).y])],2.1)
 else if(pFor(to)||pFor(from)){let p=pFor(to)||pFor(from);go(p.x,p.y,Math.max(zDefault,.84))}
}
function directions(a,b){
 if(via===a||via===b||!a||!b)via=''
 if(b==='gps'){b=a;a='gps'}
 pendingGPS=null;endTrip();moveFollow()
 stopPlayer();page='directions';chosen='';from=a;to=b;isFit=false;folded=false;expanded=false;category='';query=''
 if(a===b)from=''
 editing=!from?'from':!to?'to':''
 buildRoute();layout();fitRoute();setHash()
}
function pick(id){if(editing==='from')from=id;else to=id;directions(from,to)}
function bindInputs(){
 const s=$('#query')
 if(s){
 s.addEventListener('focus',()=>{
  if(page==='search'&&!folded)return
  page='search';expanded=true;folded=false;panel.classList.remove('compact','collapsed')
  $('#browse').innerHTML=listView()
  let d=$('.directions');if(d)d.outerHTML=symbol('close','Clear search','home')
  $$('.tabs button').forEach(b=>b.classList.remove('active'))
  space();render()
 })
 s.addEventListener('input',()=>{query=s.value;$('#browse').innerHTML=listView();$('#browse').scrollTop=0;space();render()})
 s.addEventListener('keydown',e=>{if(e.key==='Enter'&&browse()[0])openPlace(browse()[0].id)})
 }
 for(let item of ['from','to']){
 let el=$('#'+item);if(!el)continue
 const suggest=q=>{
  if(!$('#suggestions')){panel.querySelector('.routeOptions')?.remove();let n=panel.querySelector('.scroll');n.id='suggestions'}
  $('#suggestions').innerHTML=suggestions(q);$('#suggestions').scrollTop=0;space();render()
 }
 el.addEventListener('focus',()=>{
  editing=item;el.select();expanded=true;folded=false;panel.classList.add('expanded');panel.classList.remove('collapsed');suggest('')
 })
 el.addEventListener('input',()=>suggest(el.value))
 el.addEventListener('keydown',e=>{if(e.key==='Enter')$('#suggestions [data-act^="pick:"]')?.click()})
 }
 $('#progress')?.addEventListener('input',e=>{walk.playing=false;walk.current=+e.target.value;updateWalk()})
}
function walkPanel(){
 let p=pFor(to),i=walk.index
 return titleLine(i?'Campus tour · '+(i+1)+' of '+tours.length:'Walking preview')+
 '<div class="scroll"><div class="tourControls"><div class="row">'+(p.photo!=null?paint(p,'thumb'):'')+'<div><div class="sub">From '+pFor(from).name+'</div><h3>To '+p.name+'</h3></div></div>'+
 '<p id="walkMessage"></p><input id="progress" type="range" min="0" max="'+result.d+'" step="0.1" value="'+walk.current+'" aria-label="Preview progress">'+
 '<div class="between sub"><span id="remaining"></span><span>Simulation only</span></div><div class="actions">'+
 (i?symbol('left','Previous stop','prev','square',20,i===1?'disabled':''):'')+'<button class="primary" id="play" data-act="play"></button>'+
 (i?'<button class="secondary" data-act="next">'+(i<tours.length-1?'Next stop':'Finish')+'</button>':symbol('fit','Show whole walk','overview','square',20))+'</div>'+
 (i?'<p class="sub">'+p.desc+'</p>':'')+'</div></div>'
}
function startWalk(i=0){
 stopPlayer();folded=false;expanded=false;chosen='';category='';query='';isFit=false;editing=''
 moveFollow();if(i){via='';from=tours[i-1];to=tours[i];mode='walk';buildRoute()}
 if(!result||!result.d)return
 walk={index:i,current:0,playing:true,follow:true,pos:points[result.path[0]],last:performance.now(),speed:clamp(result.d/17,16,82)}
 page='walk';layout();cancelAnimationFrame(shiftFrame);updateWalk()
 function tick(t){
   if(!walk)return
   if(walk.playing){
    walk.current=Math.min(walk.current+Math.max(0,Math.min(75,t-walk.last))*walk.speed/1000,result.d)
    updateWalk()
   }
   walk.last=t;walkFrame=requestAnimationFrame(tick)
 }walkFrame=requestAnimationFrame(tick)
}
function updateWalk(){
 let d=walk.current,idx=result.cumulative.findIndex(i=>i>=d)
 if(idx<1)idx=d?result.path.length-1:1
 let a=points[result.path[idx-1]],b=points[result.path[idx]],part=clamp((d-result.cumulative[idx-1])/(result.cumulative[idx]-result.cumulative[idx-1]),0,1)
 walk.pos=[a[0]+(b[0]-a[0])*part,a[1]+(b[1]-a[1])*part]
 if(walk.follow){cam={x:walk.pos[0],y:walk.pos[1],z:mobile()?1.46:1.95}}
 let done=d>=result.d-.1
 if(done)walk.playing=false
 $('#progress').value=d
 $('#walkMessage').textContent=(done?result.steps.at(-1):result.steps.filter(s=>s.at<=d).at(-1)).msg
 $('#remaining').textContent=done?'Arrived':meters(result.d-d)+' left'
 let text=done?'Replay':walk.playing?'Pause':'Resume'
 if($('#play').textContent!==text)$('#play').innerHTML=icon(walk.playing?'pause':'play',16)+text
 render()
}
function stopPlayer(){cancelAnimationFrame(walkFrame);walk=null}
function setHash(){
 let h=page==='place'&&idFor(chosen)?'place='+chosen:page==='directions'&&idFor(from)&&idFor(to)?'walk='+from+','+to+','+mode+(via?','+via:''):''
 history.replaceState(null,'',location.pathname+location.search+(h?'#'+h:''))
}
function openPlace(id){
 if(ride||measure)return
 pendingGPS=null;moveFollow()
 if(!pFor(id))return
 if(page==='directions'&&editing){pick(id);return}
 if(!['place','walk','directions'].includes(page))lastList={page,query,category}
 via='';stopPlayer();result=null;editing='';hot='';chosen=id;page='place';expanded=false;folded=false;category='';isFit=false;query=''
 let p=pFor(id)
 if(idFor(id)){recent=[id,...recent.filter(i=>i!==id)].slice(0,20);write('recent',recent)}
 layout();setHash();go(p.x,p.y,Math.max(cam.z,1.35))
}
let lastList=null
function list(pageName='explore',cat='',q=''){
 endTrip();pendingGPS=null;moveFollow();via=''
 if(measure){measure=null;tracker()}
 stopPlayer();category=cat;page=pageName;query=q;chosen='';hot='';result=null;editing='';expanded=false;folded=false
 layout();setHash()
 if(page==='explore'&&!cat){lastList=null;fitCampus()}
 else{
  let ps=browse()
  if(ps.length)fitPoints(ps.map(p=>[p.x,p.y]),1.35)
 }
}
function back(){
 if(ride){stopGPS();return}
 if(measure){measure=null;tracker();render();return}
 if(page==='walk'&&!walk.index){directions(from,to);return}
 if(page==='directions'&&editing&&result){directions(from,to);return}
 if(page==='directions'&&to){editing='';openPlace(to);return}
 if(page==='place'&&lastList){list(lastList.page,lastList.category,lastList.query);return}
 list()
}
function changeSaved(id){
 const on=saved.includes(id);saved=on?saved.filter(i=>i!==id):[id,...saved];write('saved',saved);toast(on?'Removed from saved places':'Saved '+idFor(id).name)
 if(page==='place'||page==='saved'){let y=$('.scroll').scrollTop;layout();$('.scroll').scrollTop=y}
 else $$('[data-act="save:'+id+'"]').forEach(btn=>btn.outerHTML=saveBtn(idFor(id)))
}
function showDialog(title,body){
 modal.innerHTML='<div class="head"><h2>'+title+'</h2>'+symbol('close','Close window','dismiss')+'</div>'+body
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function menu(){
 showDialog('InfyMap','<div class="prose"><div class="sub">Infosys Mysuru · Fresher guide</div><hr>'+newTools()+[['route','Directions','route'],['tour','Virtual campus tour','tour'],['list','All places','all'],['save','Saved places','saved'],['recent','Recently viewed','recent'],['store','Help desks & contacts','contacts'],['info','About this map','info']].map(([i,label,v])=>'<button class="option" data-act="'+v+'">'+icon(i)+label+'</button>').join('')+'</div>')
}
function info(){
 showDialog('About this map','<div class="prose"><h3>Infosys Mysuru · Unofficial guide</h3><p>Search by building, food court number, activity or menu item. Drag to pan, pinch or scroll to zoom. Hold the map to pick a point. The compass resets the view.</p><div class="box warn">This is an orientation prototype. Paths, distances, positions and entrances are approximate. Follow campus signs and access rules. Do not use this map for emergencies.</div><h3>How routes work</h3><p>Shortest minimises estimated walking distance. Fewer turns adds a cost at bends over 35°. Both use the estimated path network and assume 75 metres per minute. They may give the same route. No live closures or indoor routes are available.</p><h3>Map and dining sources</h3><p>The uploaded induction photos and cafeteria slides inform this map. <a href="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer" target="_blank" rel="noreferrer">Esri World Imagery</a> covers a fixed area of campus. Sources include Esri, Vantor, Earthstar Geographics and the GIS User Community. The backup layer uses three supplied Google Maps screenshots which are aligned with the photographed induction plan. Gaps and label areas use that plan. Photos come from Wikimedia Commons and may show earlier buildings or landscaping. Verify allocations and hours locally.</p><ul><li><a target="_blank" rel="noopener" href="https://www.infosys.com/newsroom/press-releases/documents/2009/global-education-center-ii.pdf">Infosys · Campus facilities</a></li><li><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Infosys+Mysuru&query_place_id=ChIJDUuyQTN6rzsRI3v7jiLB48U">Google Maps · Public place listings</a></li><li><a target="_blank" rel="noopener" href="https://mapcarta.com/W231782270">Mapcarta · Campus landmarks</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></li><li><a target="_blank" rel="noopener" href="https://infosysmysore.in/infosys-mysore-food-court-images/">Campus food court guide</a></li></ul><a href="https://youtu.be/cxmxAPtUaYA?si=2yDMl-aBJNdldQ0S" target="_blank" rel="noreferrer">Campus video · YouTube ↗</a><h3>Privacy</h3><p>Saved and recent places stay in this browser. Live GPS starts on request, stays on your device and ends when you stop tracking or leave this page. Keep the tab open. The accuracy value is the device estimate. The larger shaded area allows for approximate map alignment. For an offset, tap Align GPS at a known landmark. Wikimedia, Esri and the map software host receive normal web requests. Every device requests the same campus map area regardless of GPS. Voice cues use your browser’s speech service. Shared links contain place identifiers, never your GPS position. Access to a private map is still required.</p><hr><button class="secondary wide" data-act="contacts">Campus help desks</button></div>')
}
function contacts(){
 showDialog('Campus contacts','<div class="prose"><h3>Help desks</h3><p>Extensions from the induction slide. Confirm current numbers on the campus directory.</p>'+[['Accommodation','4000, 5500'],['Housekeeping','1000, 18577'],['Security','6000, 6001'],['Emergency','1011']].map(([a,b])=>'<div class="time"><b>'+a+'</b><span>Ext. '+b+'</span></div>').join('')+'<p>For service requests, the slide points to the AHD (Advance Help Desk) tool.</p></div>')
}
function share(){
 setHash();let url=location.href
 const fallback=()=>{showDialog('Share link','<div class="prose"><p>Copy this link. Anyone opening it needs access to this map.</p><input aria-label="Link" class="box wide" readonly value="'+esc(url)+'"></div>');modal.querySelector('input').select()}
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url).then(()=>toast('Link copied. Map access is still required.'),fallback)
 else fallback()
}

function menusOff(){
 $('#layers').hidden=true;$('#more').hidden=true
}
function handle(){
 if(page==='explore'&&!category){expanded=!expanded;folded=false}
 else if(folded){folded=false;expanded=false}
 else if(expanded){expanded=false;folded=true}
 else expanded=true
 layout();if(page==='directions'&&!ride)fitRoute()
}
function act(action,btn){
 let [op,id]=action.split(':')
 if(op!=='layers'&&op!=='more'&&op!=='names')menusOff()
 if(modal.open)modal.close()
 if(ride&&['cat','tour','route','place','nearRoute'].includes(op)){toast('End the current walk first.');return}
 if(measure&&['cat','place','route','tour','dir','nearRoute','recent','saved','home'].includes(op)){measure=null;tracker()}
 if(['center','fit','step','choose'].includes(op))moveFollow()
 switch(op){
 case 'home':case 'explore':list();break
 case 'menu':menu();break
 case 'info':info();break
 case 'contacts':contacts();break
 case 'slide':{
 let also=['magna','enroute','oasis','fiesta'].includes(id)
 showDialog(pFor(id).name,'<div class="slides"><img src="./slides/'+id+'.webp" alt="Induction slide for '+pFor(id).name+'">'+(also?'<h3>Operations summary</h3><img src="./slides/summary.webp" alt="Food court operational schedule">':'')+'</div>')
 break}
 case 'all':case 'recent':case 'saved':list(op);break
 case 'cat':category===id?list():list('all',id);break
 case 'more':{
 $('#layers').hidden=true;let el=$('#more');el.hidden=!el.hidden
 el.style.left=clamp(btn.getBoundingClientRect().right-el.offsetWidth,10,innerWidth-el.offsetWidth-12)+'px';break}
 case 'place':openPlace(id);break
 case 'handle':handle();break
 case 'back':back();break
 case 'save':changeSaved(id);break
 case 'clearRecent':recent=[];write('recent',recent);layout();break
 case 'center':if(walk)walk.follow=false;fitCampus();break
 case 'fit':if(walk)walk.follow=false;result?fitRoute():fitCampus(true);break
 case 'locate':if(walk)walk.follow=false;locate();break
 case 'plus':case 'minus':if(walk)walk.follow=false;zoom(op==='plus'?1.33:.75);break
 case 'layers':$('#more').hidden=true;$('#layers').hidden=!$('#layers').hidden;break
 case 'layer':if(layer!==id){if(id==='flat')drawTerrain($('#terrain'),true);layer=id;$('#photo').style.display=id==='photo'?'block':'none';controls();render()}break
 case 'names':showNames=!showNames;controls();render();break
 case 'route':directions(loc?'gps':'gate2','');break
 case 'dir':directions(loc&&id!=='gps'?'gps':id==='gate2'?'gec2':'gate2',id);break
 case 'start':directions(id,'');break
 case 'pick':pick(id);break
 case 'choose':choosing=true;toast('Tap a walkway to choose the nearest junction.');if(mobile()){folded=true;layout()}break
 case 'swap':directions(to,from);break
 case 'mode':mode=id;directions(from,to);break
 case 'step':{
 let s=result.steps[+id];go(...points[s.node],2.15);$$('.step').forEach(b=>b.classList.toggle('active',b===btn));break}
 case 'tour':startWalk(1);break
 case 'walk':startWalk();break
 case 'prev':startWalk(walk.index-1);break
 case 'next':walk.index===tours.length-1?list():startWalk(walk.index+1);break
 case 'play':if(walk.current>=result.d-.1)walk.current=0;walk.playing=!walk.playing;walk.follow=true;updateWalk();break
 case 'overview':walk.follow=false;fitRoute();break
 case 'share':share();break
 default:actionsExtra(op,id)
 }
}
let choosing=false,ignoreClick=0,hold,press,dragged=false,initialPinch
document.addEventListener('click',e=>{
 let btn=e.target.closest('[data-act]')
 if(btn){if(btn.dataset.act!=='choose')choosing=false;act(btn.dataset.act,btn)}
 else if(e.target===modal)modal.close()
 else if(e.target.closest('.marker')&&performance.now()>ignoreClick)openPlace(e.target.closest('.marker').dataset.id)
})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#more,#layers,[data-act=more],[data-act=layers]'))menusOff()})
panel.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;let id=e.target.closest('.place')?.dataset.hover||'';if(id!==hot){hot=id;render()}})
panel.addEventListener('pointerleave',()=>{if(hot){hot='';render()}})
let hy=null
panel.addEventListener('pointerdown',e=>{if(e.target.closest('.handle')){hy=e.clientY;e.target.setPointerCapture(e.pointerId)}})
panel.addEventListener('pointerup',e=>{
 if(hy===null)return
 let d=e.clientY-hy;hy=null
 if(Math.abs(d)>10){e.preventDefault();if(d<0){expanded=true;folded=false}else if(page==='explore'&&!category){expanded=false;folded=false}else{expanded=false;folded=true}
 layout();if(result&&!ride)fitRoute()}
})
function pinHere(x,y){
 let v=viewport(),p=[(x-v.x)/cam.z+cam.x,(y-v.y)/cam.z+cam.y]
 if(!inCampus(...p)){toast('Choose a point inside campus.');return}
 let node=nearest(p),[a,b]=points[node]
 custom={name:'Dropped pin',label:'Dropped pin',icon:'pin',cat:'service',sub:'Nearest mapped junction',node,x:a,y:b,id:'pin',desc:'Snapped to the nearest junction, about '+meters(distance(p,[a,b]))+' from your selection. This is a temporary point.'}
 if(page==='directions'){if(!editing)editing='to';pick('pin')}else openPlace('pin')
 choosing=false
}
const touches=new Map()
map.addEventListener('pointerdown',e=>{
 if(e.button!==0)return
 touches.set(e.pointerId,[e.clientX,e.clientY])
 let mark=e.target.closest('.marker')
 if(!mark)map.setPointerCapture(e.pointerId)
 clearTimeout(hold);cancelAnimationFrame(shiftFrame)
 if(touches.size===1){
 press={x:e.clientX,y:e.clientY,cam:{...cam},mark:mark?.dataset.id}
 dragged=false;if(!mark&&!walk&&!choosing)hold=setTimeout(()=>{if(!dragged&&press&&!measure&&!ride){dragged=true;ignoreClick=performance.now()+600;pinHere(press.x,press.y)}},610)
 }else{dragged=true;initialPinch=null}
})
map.addEventListener('contextmenu',e=>e.preventDefault())
window.addEventListener('pointermove',e=>{
 if(!touches.has(e.pointerId))return
 touches.set(e.pointerId,[e.clientX,e.clientY])
 if(touches.size>1){moveFollow();
 const [[x,y],[a,b]]=[...touches.values()],len=Math.hypot(x-a,y-b)
 if(initialPinch)zoom(len/initialPinch,(x+a)/2,(y+b)/2)
 initialPinch=len;return
 }
 if(!press)return
 let dx=e.clientX-press.x,dy=e.clientY-press.y
 if(!dragged&&Math.hypot(dx,dy)<5)return
 clearTimeout(hold);moveFollow();dragged=true;isFit=false;if(walk)walk.follow=false
 map.classList.add('dragging')
 cam.x=clamp(press.cam.x-dx/cam.z,166,1830);cam.y=clamp(press.cam.y-dy/cam.z,275,1440);render()
})
function lift(e){
 if(!touches.has(e.pointerId))return
 clearTimeout(hold);touches.delete(e.pointerId);map.classList.remove('dragging')
 if(dragged)ignoreClick=performance.now()+200
 else if(press&&e.type==='pointerup'){
 if(measure){addMeasure(e.clientX,e.clientY,press.mark);ignoreClick=performance.now()+220}
 else if(choosing){pinHere(e.clientX,e.clientY);ignoreClick=performance.now()+200}
 else if(!press.mark&&!ride){
  if(page==='place'||page==='search')list()
  else if(page==='directions'&&editing&&result)directions(from,to)
  else if(mobile()&&page!=='walk'&&page!=='explore'&&!folded){folded=true;expanded=false;layout()}
 }
 }
 press=null
}
window.addEventListener('pointerup',lift);window.addEventListener('pointercancel',lift)
map.addEventListener('wheel',e=>{e.preventDefault();moveFollow();if(walk)walk.follow=false;zoom(Math.exp(-clamp(e.deltaY,-300,300)*.0017),e.clientX,e.clientY)},{passive:false})
map.addEventListener('dblclick',e=>{if(!e.target.closest('.marker'))zoom(1.55,e.clientX,e.clientY)})
document.addEventListener('keydown',e=>{
 if(modal.open)return
 if(e.key==='Escape'){if(!$('#layers').hidden||!$('#more').hidden)menusOff();else back();return}
 if(e.target.tagName==='INPUT')return
 if(e.key==='/'&&$('#query')){e.preventDefault();$('#query').focus()}
 if(e.key==='+'||e.key==='=')zoom(1.25)
 if(e.key==='-')zoom(.8)
 if(e.key.startsWith('Arrow')&&e.target===map){let [x,y]=({ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]})[e.key];go(cam.x+x*80/cam.z,cam.y+y*80/cam.z,cam.z,true)}
})
let wasMobile=mobile()
window.addEventListener('resize',()=>{
 if(wasMobile!==mobile()){wasMobile=mobile();layout()}
 space();defaults();filters();if(isFit)fitCampus(false,true);else render()
})
new ResizeObserver(()=>{space();render()}).observe(panel)
function hash(){
 if(ride)stopGPS(false)
 let h=new URLSearchParams(location.hash.slice(1)),id=h.get('place'),[a,b,m,v]=(h.get('walk')||'').split(',')
 if(id&&Object.hasOwn(lookup,id)){openPlace(id);return}
 if(Object.hasOwn(lookup,a)&&Object.hasOwn(lookup,b)){mode=m==='simple'?m:'walk';via=Object.hasOwn(lookup,v)?v:'';directions(a,b);return}
 list()
}
assembleMap();controls();layout();$('#imagery').src='./imagery.html';fitCampus(false,true);if(location.hash)hash()
window.addEventListener('hashchange',hash)

