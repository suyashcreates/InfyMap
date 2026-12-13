// Coordinates in the orientation drawing, in pixels. All distances are estimates.
// Node IDs are internal. Named paths below are descriptions for a walking preview.
const points={},edges={},lines=[];
function addLine(size,title,str){
 const ids=str.trim().split(/\s+/).map(item=>{
   let [id,x,y]=item.split(':')
   if(x!==undefined){if(points[id])throw Error('duplicate '+id); points[id]=[+x,+y]; edges[id]=[]}
   if(!points[id])throw Error('no point '+id);
   return id
 })
 lines.push({size,title,ids})
 for(let i=1;i<ids.length;i++){
   let a=ids[i-1],b=ids[i]
   if(!edges[a].some(t=>t.id===b)){
    let d=distance(points[a],points[b])
    edges[a].push({id:b,title,d});edges[b].push({id:a,title,d})
   }
 }
}
function distance(a,b){return Math.hypot(...localMetres(a,b))}
const main=(t,s)=>addLine(14,t,s), path=(t,s)=>addLine(8,t,s), footpath=(t,s)=>addLine(4.5,t,s)
main('the south campus road','sw:219:1388 s1:359:1384 s2:398:1385 s3:407:1388 s4:487:1390 s5:677:1376 s6:708:1370 s7:886:1368 s8:1049:1369 gate:1076:1369 s9:1151:1369 bus:1288:1368 s10:1430:1371 s11:1566:1368')
main('the west campus road','sw w1:230:1223 w2:246:1013 w3:255:939 w4:320:927 w5:391:920 w6:465:914 w7:525:911 rcwest:621:901 rcn:679:894 b1:738:889 b2:777:884 b3:939:867 b4:1058:857')
main('the ECC main road','b4 b5:1105:849 b6:1179:839 p4:1255:835 b7:1329:824 b8:1441:815 b9:1548:803 b10:1652:794 b11:1835:777')
main('the road towards Fiesta','b4 c1:1062:1028 c2:1059:1074 c3:1059:1147 c4:1056:1249 c5:1055:1291 fwest:1053:1324 s8')
main('the SDB walkway','c4 d1:1156:1247 d2:1228:1248 d3:1296:1250 d4:1360:1250 d5:1435:1252 d6:1581:1250')
path('the office loop','c3 e1:1154:1146 e2:1214:1146 e3:1298:1147 e4:1369:1146 e5:1438:1145 e6:1574:1147 e7:1695:1148')
path('the parking approach','c2 pl1:1132:1075 pl2:1165:1071 pl3:1296:1071 pl4:1368:1072 pl5:1440:1072 pl6:1574:1072')
path('the east campus road','b10 pe:1661:965 p1:1571:972 pl6 e6 d6 p2:1574:1347 s11')
path('the south office path','e5 d5 s10')
path('the building link','pl3 e3 d3 sd:1292:1325 bus')
path('the path by Fiesta','e1 d1 f1:1154:1320 s9')
footpath('the food court entrance','pl4 fc8:1367:1089')
footpath('the gym entrance','pl5 gym8:1458:1098 e5')
footpath('the bus bay path','gate fg:1100:1349')
footpath('the path by the SDBs','d2 sd2:1230:1226')
footpath('the path by the SDBs','d4 sd4:1361:1231')
footpath('the office entrance','sd sd5:1317:1323')
footpath('the parking entrance','pl5 park:1452:1057')
path('the parking loop','b5 pw:1125:1046 pl2')
path('the path beside the car park','b7 p3:1355:974 p1')
path('the GEC 1 approach','w2 g1w:279:1015')
path('the education centre path','w5 g1n:504:953 g1e:493:1010 iln:490:1088 ile:500:1166 ilse:503:1214')
path('the west garden walk','w6 wg:521:975 wg1:523:1086 wg2:521:1165 magJ:535:1208')
path('the ILI approach','w1 ifw:342:1212')
path('the path behind ILI','s1 ifs:358:1257 ifw ifn:348:1109 ifne:393:1080 iln wg1')
path('the gardens beside GEC 2','ifs g2nw:413:1252 g2n:455:1229 ilse magJ magN:578:1186 ct:647:1170 gdn:706:1181 ar:755:1221 arn:851:1220 ft:933:1231 c4')
path('the GEC 2 approach','s5 g2s:679:1349 g2a:679:1296 g2e:679:1237 ct')
path('the GEC 2 forecourt','g2a fountain:704:1299 gw:743:1273')
path('the south garden path','s6 fountain gdn')
path('the path behind the arena','s7 sg:882:1304 arn ff:947:1151')
path('the path between the fields','ff ft1:979:1110 ft2:1035:1098 c3')
path('the path by the running track','ft1 fe:967:1021 fn:950:955 b3')
path('the cricket ground walk','gdn crw:653:1170 cr:669:1104 crn:670:1036 crne:701:1036 cgate:747:1029 crnn:796:1030 cr1:837:1068 cr2:843:1105 cr3:829:1128')
path('the stadium walk','crnn fw:852:1033 fw1:854:985 mx:861:943 fn')
path('the sports centre path','rcwest tr:640:978 crn')
path('the path by the courts','wg1 tw:567:1089')
path('the path to the multiplex','b2 m1:772:924 m2:801:996 crnn')
footpath('the GEC 2 forecourt','g2a g2:591:1294')
footpath('the lower level approach','magJ mag:551:1232')
footpath('the ILI entrance','ile ili:473:1166')
footpath('the food zone entrance','ifw ifc:359:1216')
footpath('the GEC 1 east entrance','g1e g1:449:1011')
footpath('the path to the courts','tr swimp:662:985')
footpath('the recreation centre path','crne rc:716:1024')
footpath('the path by the pool','m2 bb:755:943')
footpath('the tennis court path','cr ten:644:1106')
footpath('the multiplex entrance','m1 dome:783:937')
footpath('the food zone approach','mx mux:863:922')

footpath('the stadium entrance','fw football:863:1033')
footpath('the arena entrance','arn fc1:819:1198')
footpath('the south lawn path','ar gw s6')
footpath('the grounds path','g2nw g2w:406:1302 s2')
footpath('the ILI link','ifn iflink:404:1081 iln')
footpath('the path to the training centre','wg g1e')
footpath('the garden shortcut','ilse wg2')
footpath('the path around the sports centre','w7 wg')
footpath('the path to the pool','wg tr')
footpath('the path around the football ground','cr2 ff')
main('the road to the hostels','w5 h1:473:807 h2:587:755 h3:676:648 h4:728:593 h5:841:496 h6:879:433')
path('the path by the water','h1 h7:529:809 h8:526:890 w7')
path('the path to the floating restaurant','h3 h9:683:708 h10:735:760 h11:683:830 rcn')
footpath('the footbridge','h11 float:627:816')
path('the west hostel walk','h10 hc:830:775 h12:976:754 h13:1138:701')
path('the ECC courtyard path','h9 h14:828:563 h15:891:609 h16:987:583 h17:1039:580 h18:1115:582 h19:1219:581 h20:1285:607')
path('the hostel link','h5 h21:838:559 h15 h22:915:680 h23:864:708 hc b2')
path('the inner hostel road','h6 hn:1093:415 hn1:1263:403 hn2:1278:510 h20 hn3:1304:710 b7')
main('the path near Maitri','hn h24:1111:511 h18 h25:1124:652 h13 b4')
footpath('the path by Maitri','h25 fc3:1088:642')
footpath('the path by the hostel gardens','h19 h26:1228:670 h27:1251:752 b6')
footpath('the hostel approach','h23 h28:959:694 h29:1008:686 h12')
footpath('the hostel footpath','h14 h30:793:661 h10')
footpath('the path by FC 2','h3 fc2:748:646 h14')
footpath('the path to the courtyard','h17 h29')
footpath('the north hostel path','h21 h31:959:493 h24')
path('the east hostel road','h20 h32:1366:613 h33:1464:685 h34:1541:653 h35:1638:589 h36:1727:512 he:1831:531 b11')
path('the hostel garden path','h32 h37:1458:554 h38:1517:482 h39:1630:403 h40:1813:384 he')
path('the east hostel link','b8 he1:1451:744 h33')
path('the path by the hostel dining hall','h34 he2:1549:721 b9')
footpath('the path to the hostel dining hall','he2 he3:1568:718')
footpath('the path to Oasis','h32 fc5:1337:588')
footpath('the hostel lane','h35 he4:1680:685 he5:1746:744 b11')
footpath('the ECC link','b10 he6:1644:748 he4')
footpath('the hostel path','h34 he4')
footpath('the north garden path','hn2 h41:1296:522 h37')
footpath('the hostel footpath','h4 h14')
footpath('the corner by the lawns','h8 hw:655:881 h11')
footpath('the west quadrangle','h2 h42:593:777 h9')

footpath('the campus gardens','h38 h43:1616:479 h36')
footpath('the lawn footpath','h43 h35')
footpath('the stadium link','b3 b3a:1043:899 c1')
footpath('the GEC 2 side approach','g2 gs:589:1256 ge:649:1232 g2e')
function turn(a,b,c) {
 let ax=0,ay=0,[bx,by]=localMetres(points[a],points[b]),[u,v]=localMetres(points[b],points[c]),cx=bx+u,cy=by+v;
 let x=Math.atan2(cy-by,cx-bx)-Math.atan2(by-ay,bx-ax)
 return Math.atan2(Math.sin(x),Math.cos(x))*180/Math.PI
}
// Dijkstra uses a directed arrival state so a turn penalty never discards a better approach.
function findPath(start,end,mode='walk'){
 if(!edges[start]||!edges[end])return null
 const q=[{id:start,prev:null,cost:0,d:0,path:[start]}], seen=new Set()
 while(q.length){
   q.sort((a,b)=>b.cost-a.cost)
   const v=q.pop(),key=(mode==='simple'?v.prev+'|':'')+v.id
   if(seen.has(key))continue
   seen.add(key)
   if(v.id===end)return v
   for(let e of edges[v.id]){
     if(e.id===v.prev)continue
     let angle=v.prev?Math.abs(turn(v.prev,v.id,e.id)):0
     let penalty=mode==='simple'&&angle>35?42+angle*.18:0
     q.push({id:e.id,prev:v.id,cost:v.cost+e.d+penalty,d:v.d+e.d,path:[...v.path,e.id]})
   }
 }
 return null
}
function nearest(p){
 return Object.keys(points).filter(k=>k!=='__fix').reduce((a,b)=>distance(p,points[a])<distance(p,points[b])?a:b)
}
// Local tangent-plane approximation of the registered campus satellite frame.
// The inverse transformation also gives metric lengths and natural compass directions.
function gpsPoint(lat,lng){
 const n=(lat-12.36)*110640,e=(lng-76.595)*108750
 return [702.825+.052094*n+1.00491*e,1173.928-.93108*n+.047135*e]
}
function localMetres(a,b){
 const x=b[0]-a[0],y=b[1]-a[1]
 const det=1.00491*.93108+.052094*.047135
 return [(.93108*x+.052094*y)/det,(-.047135*x+1.00491*y)/det]
}
