// File descriptions, authors and license versions from the individual Wikimedia Commons records.
const archivePhotos=[
 [
  "GEC1 (4911228138).jpg",
  "3/31/GEC1_%284911228138%29.jpg",
  "Ashwin Kumar",
  "2.0"
 ],
 [
  "GEC-2 (4910634829).jpg",
  "3/36/GEC-2_%284910634829%29.jpg",
  "Ashwin Kumar",
  "2.0"
 ],
 [
  "Infosys Multiplex (4910629493).jpg",
  "b/b0/Infosys_Multiplex_%284910629493%29.jpg",
  "Ashwin Kumar",
  "2.0"
 ],
 [
  "Cricket ground as seen from ECC, Infosys Mysore.JPG",
  "5/5c/Cricket_ground_as_seen_from_ECC%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Employee Care Centre in Infosys Mysore.JPG",
  "7/7e/Employee_Care_Centre_in_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Software development block 4, Infosys Mysore (1).JPG",
  "b/b7/Software_development_block_4%2C_Infosys_Mysore_%281%29.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Pedestrian path connecting GEC1 to Employee Care Centre.JPG",
  "1/18/Pedestrian_path_connecting_GEC1_to_Employee_Care_Centre.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Main entrance road as seen from ECC, Infosys Mysore.JPG",
  "4/4e/Main_entrance_road_as_seen_from_ECC%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Viewing gallery for cricket ground in ECC, Infosys Mysore.JPG",
  "4/4e/Viewing_gallery_for_cricket_ground_in_ECC%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Infosys Mysore.jpg",
  "1/1f/Infosys_Mysore.jpg",
  "Bhim Chawhan",
  "4.0"
 ],
 [
  "Arena food court as seen from ECC, Infosys Mysore.JPG",
  "e/e9/Arena_food_court_as_seen_from_ECC%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Food court behind GEC2, Infosys Mysore.JPG",
  "8/8e/Food_court_behind_GEC2%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Lawn next to floating restaurant, Infosys Mysore.JPG",
  "5/53/Lawn_next_to_floating_restaurant%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Maitri food court, Infosys Mysore.JPG",
  "b/b6/Maitri_food_court%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Basketball court and multiplex at Infosys Mysore.JPG",
  "0/0d/Basketball_court_and_multiplex_at_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "High rise hostels in the eastern part of Infosys Mysore (1).JPG",
  "d/d9/High_rise_hostels_in_the_eastern_part_of_Infosys_Mysore_%281%29.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Near hostel 8 and 9, Infosys Mysore.JPG",
  "7/7f/Near_hostel_8_and_9%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Hostel 9 side, Infosys Mysore.JPG",
  "b/b9/Hostel_9_side%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Infinity edge of the swimming pool in Infosys Mysore.JPG",
  "7/72/Infinity_edge_of_the_swimming_pool_in_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Swimming pool in Employee Care Centre, Infosys Mysore (1).JPG",
  "6/65/Swimming_pool_in_Employee_Care_Centre%2C_Infosys_Mysore_%281%29.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Global Education Centre 1 front, Infosys Mysore.JPG",
  "5/57/Global_Education_Centre_1_front%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Global Education Centre front, Infosys Mysore.JPG",
  "6/67/Global_Education_Centre_front%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ],
 [
  "Musical fountain at Global Education Centre 2, Infosys Mysore.JPG",
  "d/da/Musical_fountain_at_Global_Education_Centre_2%2C_Infosys_Mysore.JPG",
  "Prateek Karandikar",
  "4.0"
 ]
]

// Each control transform maps an image pixel to a point on the existing campus plan.
// Use the induction map underneath the UI and label regions of each screenshot.
const tiles=[
 ['west',[.79575,.01849,-.05359,.71792,393.215,398.57],[[976,160,220,57],[852,265,50,54],[277,509,50,51]]],
 ['east',[.73002,.03873,-.01730,.71983,1263.14,370.92],[[0,249,135,60],[475,451,251,63],[500,514,246,53],[665,568,116,29]]],
 ['south',[.82767,.03389,-.05603,.75512,216.486,860.65],[[722,0,118,35],[597,62,220,91],[613,263,174,53],[697,350,190,73],[161,459,226,73],[480,505,248,85],[1372,231,49,55],[1145,324,225,64],[1081,513,246,75],[1290,656,246,65],[1551,599,154,108],[1678,441,27,87],[0,594,47,113],[565,670,72,37],[759,669,154,38]]]
]
const loadTile=name=>new Promise(resolve=>{
 const img=new Image()
 img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src='./'+name+'.webp'
})
let aerialReady=false
function shadeBoundary(){
 const ring='M'+perimeter.map(p=>p.join(' ')).join(' L')+'Z'
 $('#surface').insertAdjacentHTML('beforeend','<svg id="boundary" width="2048" height="1542"><path fill-rule="evenodd" d="M-300 -300H2400V1900H-300Z '+ring+'" fill="#0c262a" fill-opacity=".53"/><path d="'+ring+'" fill="none" stroke="#e7fff8" stroke-opacity=".56" stroke-width="2" stroke-dasharray="10 5"/></svg>')
}
async function assembleMap(){
 shadeBoundary()
 const [base,...images]=await Promise.all(['plan',...tiles.map(t=>t[0])].map(loadTile))
 const canvas=$('#aerial'),ctx=canvas.getContext('2d')
 if(!base)return
 ctx.save()
 ctx.filter='brightness(.67) contrast(1.48) saturate(1.5) blur(10px)'
 ctx.drawImage(base,38,190,1905,1290,0,0,2048,1542)
 ctx.restore()
 ctx.fillStyle='#142f2deb';ctx.fillRect(0,0,2048,1542)
 const perimeterPath=new Path2D()
 perimeter.forEach(([x,y],i)=>i?perimeterPath.lineTo(x,y):perimeterPath.moveTo(x,y))
 perimeterPath.closePath()
 ctx.save();ctx.clip(perimeterPath)
 ctx.save();ctx.filter='contrast(1.4) brightness(.72) saturate(.9) hue-rotate(20deg)';ctx.drawImage(base,0,0);ctx.restore()
 for(const [i,[name,transform,boxes]] of tiles.entries()){
  const img=images[i]
  if(!img)continue
  const tile=document.createElement('canvas'),w=tile.width=img.width,h=tile.height=img.height
  const t=tile.getContext('2d')
  t.drawImage(img,0,0)
  t.globalCompositeOperation='destination-out'
  t.filter='blur(7px)'
  for(let [x,y,a,b] of boxes){t.beginPath();t.roundRect(x-3,y-2,a+6,b+4,Math.min(17,b/2));t.fill()}
  t.filter='none'
  for(const [x,y,u,v] of [[0,0,15,0],[w,0,w-15,0],[0,0,0,13],[0,h,0,h-13]]){
    let g=t.createLinearGradient(x,y,u,v);g.addColorStop(0,'#000');g.addColorStop(1,'transparent')
    t.fillStyle=g;t.fillRect(0,0,w,h)
  }
  ctx.save();ctx.setTransform(...transform);ctx.drawImage(tile,0,0);ctx.restore()
  tile.width=tile.height=0
 }
 ctx.restore();ctx.lineWidth=3;ctx.strokeStyle='#b6eddf8a';ctx.stroke(perimeterPath)
 aerialReady=true
 document.querySelectorAll('.localView').forEach(drawLocal)
}
function drawLocal(n){
 const p=idFor(n.dataset.place)
 if(!p||!aerialReady)return
 const ctx=n.getContext('2d'),w=n.width,h=n.height
 const dx=p.id==='gec2'?206:p.id==='magna'?160:p.cat==='home'?220:172
 const dy=dx*h/w
 ctx.drawImage($('#aerial'),p.x-dx/2,p.y-dy/2,dx,dy,0,0,w,h)
}
const photoKeys=['gec1','gec2','multiplex','cricket','rec','sdb4','gec1','gate2','cricket','gec2','arena','ilifood','floating','maitri','basket','men','women','women','pool','pool','gec1','gec2','gec2']
const photoCaptions=['GEC 1','GEC 2 interior','Multiplex','Cricket ground from the ECC','Employee Care Centre','SDB 4','Path between GEC 1 and the ECC','Main entrance road from the ECC','Cricket viewing gallery','GEC 2 at night','Arena Food Court','Dining behind GEC 2 · Area view','Floating Restaurant garden','Maitri Food Court','Basketball and Multiplex','East hostel blocks','Hostels 8 and 9','Hostel 9','Infinity edge','Swimming pool','GEC 1 frontage','Education centre frontage','GEC 2 fountain']
function indexes(id){return photoKeys.flatMap((v,i)=>v===id?[i]:[])}
function imageURL(i,size=960){
 let path=archivePhotos[i][1]
 return 'https://upload.wikimedia.org/wikipedia/commons/'+(size?'thumb/'+path+'/'+size+'px-'+path.split('/').at(-1):path)
}
function creditPhoto(i){
 const [name,path,author,version]=archivePhotos[i]
 return '<a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name.replaceAll(' ','_'))+'" target="_blank" rel="noreferrer">'+esc(author)+' · Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/'+version+'/" target="_blank" rel="noreferrer">CC BY-SA '+version+'</a>'
}
function picture(p,i,kind){
 let alt=esc(i==null?p.name:photoCaptions[i])
 let hero=kind==='hero',source=i!=null
 return '<span class="'+kind+' shot" role="img" aria-label="'+alt+'"><canvas width="'+(hero?460:175)+'" height="'+(hero?273:130)+'" class="localView" data-place="'+p.id+'"></canvas>'+
 (source?'<img alt="'+alt+'" data-index="'+i+'" class="realpic" loading="lazy" referrerpolicy="no-referrer" src="'+imageURL(i,kind==='thumb'?250:960)+'">':'')+
 (hero?'<small class="aerialCaption">Aerial · Google Maps</small>'+(source?'<small class="galleryTag">View photos</small>':''):'')+'</span>'
}
function paint(p,kind){
 if(!idFor(p.id))return ''
 if(p.id==='magna'){
  const img='<span class="'+kind+' shot magna" role="img" aria-label="Magna Food Court dining hall from the induction slide"></span>'
  return kind==='thumb'?img:'<button class="wide heroLink" data-act="slide:magna">'+img+'</button><div class="pictureBy">Magna Food Court · Induction slide</div>'
 }
 const i=({gec2:21})[p.id]??indexes(p.id)[0],pic=picture(p,kind==='thumb'&&p.id==='multiplex'?14:i,kind)
 if(kind==='thumb')return pic
 return '<button class="wide heroLink" data-act="'+(i!=null?'photo:'+i:'area:'+p.id)+'">'+pic+'</button>'+(i!=null?'<div class="pictureBy">'+creditPhoto(i)+'</div>':'')
}
document.addEventListener('error',ev=>{
 const el=ev.target
 if(!el.classList?.contains('realpic'))return
 if(el.closest('.thumb')){el.remove();return}
 if(!el.dataset.retry){el.dataset.retry=1;el.src=imageURL(+el.dataset.index,0);return}
 el.remove()
},true)
document.addEventListener('load',ev=>{
 if(ev.target.classList?.contains('realpic'))ev.target.parentElement.classList.add('resolved')
},true)
const galleryObserver=new MutationObserver(changes=>{
 for(const change of changes)for(const el of change.addedNodes){
  if(el.nodeType!==1||el.closest('#markers,#route'))continue
  el.querySelectorAll('.localView').forEach(drawLocal)
 }
})
galleryObserver.observe(document.querySelector('#panel'),{childList:true,subtree:true})
galleryObserver.observe(document.querySelector('dialog'),{childList:true,subtree:true})
function showGallery(cat='all'){
 const ids=archivePhotos.map((v,i)=>i).filter(i=>cat==='all'||(idFor(photoKeys[i]).cat===cat||i===14&&cat==='fun')).sort((a,b)=>photoKeys[a].localeCompare(photoKeys[b]))
 showDialog('Campus photos','<div class="prose collection"><div class="photoFilters">'+['all',...new Set(photoKeys.map(k=>idFor(k).cat))].map(v=>'<button data-act="gallery:'+v+'" class="filterPhoto '+(v===cat?'active':'')+'">'+(v==='all'?'All':cats[v][0])+'</button>').join('')+'</div><p class="sub">Historical views from Wikimedia Commons. Aerial views appear while photos are unavailable.</p><div class="photoGrid">'+ids.map(i=>'<div><button data-act="photo:'+i+'">'+picture(idFor(photoKeys[i]),i,'hero')+'<b>'+photoCaptions[i]+'</b></button><div class="pictureBy">'+creditPhoto(i)+'</div></div>').join('')+'</div><h3>Original aerial references</h3><div class="photoFilters">'+tiles.map(([k])=>'<a href="./'+k+'.webp" target="_blank" rel="noopener">'+k+' ↗</a>').join('')+'</div><p class="sub">Google Maps · Supplied campus screenshots</p></div>')
}
function showPic(i,area){
 const p=idFor(area||photoKeys[i])
 let items=indexes(p.id)
 showDialog(p.name,'<div class="focusPhoto">'+picture(p,i,'hero')+'<div class="prose">'+(area?'':('<b>'+photoCaptions[i]+'</b><div class="pictureBy">'+creditPhoto(i)+'</div>'))+
 '<div class="actions"><button class="primary" data-act="place:'+p.id+'">'+icon('pin',17)+'Show on map</button><button class="secondary" data-act="gallery:'+p.cat+'">More photos</button></div>'+
 (items.length>1?'<div class="photoGrid">'+items.map(j=>'<button data-act="photo:'+j+'">'+picture(p,j,'thumb')+photoCaptions[j]+'</button>').join('')+'</div>':'')+'</div></div>')
}

function tileCredit(){
 return layer==='aerial'?(document.body.classList.contains('online')?'Esri · Vantor · Earthstar Geographics · GIS User Community':'Google Maps · Supplied imagery'):'Campus map · Estimated routes'
}
window.addEventListener('message',ev=>{
 if(ev.source===$('#imagery').contentWindow&&ev.data==='campus-image-ready'){
  document.body.classList.add('online')
  if($('.credit'))$('.credit').innerHTML=icon('info',14)+tileCredit()
 }
})
