// Exercise production GPS and routing code without device, network or location permission.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=['network','places','terrain','live','app'].map(k=>fs.readFileSync('dist/'+k+'.js','utf8'))
const app=source[4].split('let choosing=false')[0]
const fixture={window:{isSecureContext:true,addEventListener(){}},document:{querySelector(){return null},addEventListener(){}},
 assert,console,clearTimeout(){},setTimeout(){},cancelAnimationFrame(){},navigator:{geolocation:{
 watchPosition(ok,fail,options){assert(options.enableHighAccuracy);this.ok=ok;this.fail=fail;return 0},
 clearWatch(id){assert.equal(id,0);this.cleared=true}
 }}}
vm.runInNewContext(source.slice(0,4).join('\n')+'\n'+app+`
let messages=[],moves=[]
layout=controls=tracker=render=liveText=setHash=()=>{}
go=(x,y)=>moves.push([x,y])
toast=t=>messages.push(t)
const gps=navigator.geolocation
function report([x,y],accuracy=7,heading=270){
 const [e,s]=localMetres(gpsPoint(12.36,76.595),[x,y])
 gps.ok({timestamp:Date.now(),coords:{latitude:12.36-s/110640,longitude:76.595+e/108750,accuracy,heading}})
}
assert.equal(tracking(),false)
locate('gec2');assert.equal(tracking(),true)
report(points.gate)
assert(ride);assert.equal(to,'gec2');assert.equal(from,'gps')
assert(distance(xy(loc),points.gate)<.01)
assert.equal(loc.angle,273)
let startD=result.d
assert(startD>300);report(points.s8);report(points.s7)
assert(ride.progress>90)
assert.equal(ride.reroutes,0)
const progress=ride.progress
report(points.b8,145)
assert(fixNotice);assert.equal(ride.progress,progress);assert.equal(ride.reroutes,0)
report(points.b8)
assert.equal(ride.reroutes,0)
report(points.b8)
assert.equal(ride.reroutes,1)
assert(result.d>startD)
assert.equal(to,'gec2')
assert(!Object.keys(edges).some(k=>edges[k].some(e=>e.id==='__fix')))
const cnt=moves.length;moveFollow()
report(points.b7);assert.equal(moves.length,cnt)
report(points.g2);report(points.g2);assert(ride.atEnd)
stopGPS();assert(gps.cleared);assert(!tracking());assert(!loc);assert(!ride);assert(!points.__fix)
report(points.s7);assert(!loc)
locate();report([0,0]);assert(!tracking());assert(!loc)
locate();gps.fail({code:1});assert(!tracking())
locate();gps.fail({code:3});assert(tracking());assert(fixNotice);report(points.d3);assert(!fixNotice)
via='maitri';mode='simple';locate('gec1')
assert.equal(result.path[result.mid],lookup.maitri.node)
assert(result.steps.some(s=>s.msg.includes('Stop at Maitri')))
report(points.fc3);report(points.fc3);assert.equal(via,'');assert.equal(to,'gec1')
report(points.g1);report(points.g1);assert(ride.atEnd);stopGPS()
from='men';via='fiesta';to='gec2';mode='walk';buildRoute()
assert(result.path.includes('fg'));assert(Math.abs(result.d-findPath('h34','fg').d-findPath('fg','g2').d)<.001)
from='gec2';to='magna';via='';buildRoute();assert(result.indoor)
console.log('Passed simulated live progress, low accuracy, off-route recovery, arrival, follow, position cleanup, timeouts, denied GPS, outside campus, stopover, routing modes and indoor transition.')
`,fixture)

