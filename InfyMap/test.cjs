// Run with node test.cjs. Exercise the same JS that the browser loads.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const files=['network','places','icons','terrain','app'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8'))
new vm.Script(['gallery','live'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).concat(files).join('\n'))
const data=vm.runInNewContext(files.slice(0,4).join('\n')+'\n;({points,edges,lines,cats,places,tours,findPath,shapes,turn,searchPlaces,distance,inCampus,lookup})',{})
const {points,edges,lines,cats,places,tours,findPath,shapes,turn,searchPlaces,distance,inCampus,lookup}=data
let keys=Object.keys(points)
const table=keys.map(a=>keys.map(b=>a===b?0:(edges[a].find(e=>e.id===b)?.d??Infinity)))
for(let k=0;k<keys.length;k++)for(let i=0;i<keys.length;i++)for(let j=0;j<keys.length;j++)table[i][j]=Math.min(table[i][j],table[i][k]+table[k][j])
assert(table.every(row=>row.every(Number.isFinite)))
for(let p of places){
 assert(points[p.node]&&cats[p.cat]&&shapes[p.icon],p.id)
 assert(inCampus(p.x,p.y),p.id)
 if(p.hours)assert(fs.existsSync('dist/slides/'+p.id+'.webp'))
}
for(let id of tours)assert(lookup[id])
assert.equal(places.length,new Set(places.map(p=>p.id)).size)
const sum=(path)=>path.slice(1).reduce((d,n,i)=>d+edges[n].find(e=>e.id===path[i]).d,0)
const turns=(path)=>path.slice(1,-1).reduce((d,n,i)=>d+(Math.abs(turn(path[i],n,path[i+2]))>35?1:0),0)
let checks=0,alternatives=0
for(const a of places)for(const b of places){
 if(a===b)continue
 let r=findPath(a.node,b.node),w=findPath(a.node,b.node,'simple')
 assert(Math.abs(table[keys.indexOf(a.node)][keys.indexOf(b.node)]-r.d)<.0001)
 for(let t of [r,w]){
  assert.equal(t.path[0],a.node);assert.equal(t.path.at(-1),b.node)
  assert(Math.abs(sum(t.path)-t.d)<.0001)
  assert.equal(new Set(t.path).size,t.path.length)
 }
 if(turns(w.path)<turns(r.path))alternatives++
 checks++
}
for(let [key,id] of [['FC 4','magna'],['GEC2','gec2'],['Maitri','maitri'],['ECC 95','oasis'],['dosa','enroute'],['Boys','men'],['B2','magna'],['cinema','multiplex']])assert(searchPlaces(key).some(p=>p.id===id),key)
console.log({places:places.length,nodes:keys.length,edges:Object.values(edges).flat().length/2,checks,alternatives})

