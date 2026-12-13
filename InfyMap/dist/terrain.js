// Illustrated plane registered to the supplied 2048 × 1542 induction plan.
// All decorative planting and facade detail is drawn locally. Walkways use the route graph itself.
const perimeter=[[182,1409],[227,813],[378,846],[439,737],[676,515],[778,359],[999,397],[1117,401],[1131,395],[1455,403],[1469,430],[1555,405],[1600,351],[1702,295],[1802,290],[1828,777],[1662,802],[1677,953],[1592,969],[1594,1115],[1745,1116],[1716,1240],[1621,1386],[1570,1412],[858,1416],[682,1427]]
function inCampus(x,y){
 let inside=false;for(let i=0,j=perimeter.length-1;i<perimeter.length;j=i++){
 let [a,b]=perimeter[i],[c,d]=perimeter[j]; if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside
 }return inside
}
function drawTerrain(cv,simple=false){
 const k=innerWidth<740?1.5:2
 cv.width=2048*k;cv.height=1542*k
 const c=cv.getContext('2d',{alpha:false,willReadFrequently:true}), pi=Math.PI
 c.scale(k,k);c.lineJoin='round';c.lineCap='round'
 let seed=741885,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(r()*a.length)]
 function shape(fill,line,w=1){if(fill){c.fillStyle=fill;c.fill()}if(line){c.lineWidth=w;c.strokeStyle=line;c.stroke()}}
 function rect(x,y,w,h,f,rr=0,stroke,sw=1){c.beginPath();c.roundRect(x,y,w,h,Math.min(rr,w/2,h/2));shape(f,stroke,sw)}
 function oval(x,y,rx,ry,f,stroke,sw=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,pi*2);shape(f,stroke,sw)}
 function poly(arr,f,l,w=1,close=true){c.beginPath();arr.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();shape(f,l,w)}
 const line=(a,b,col,w=1)=>poly([a,b],null,col,w,false)
 function path(d,col,width=1,f){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(col){c.strokeStyle=col;c.lineWidth=width;c.stroke(p)}}
 function at(x,y,rad,fn){c.save();c.translate(x,y);c.rotate(rad*pi/180);fn();c.restore()}
 function grad(x,y,a,b,colors){let g=c.createLinearGradient(x,y,a,b);colors.forEach((cl,i)=>g.addColorStop(i/(colors.length-1),cl));return g}
 const grass=['#d3edbf','#c8e9bb','#c9ebc3','#d8efc7','#c3e6b6','#cdebc1','#c1e6be','#bde3b5','#bce2b6','#b6dfb3','#d8efbe']
 const simpleGrass=['#dbefda','#e2f1de','#d6edcf']
 rect(0,0,2048,1542,'#e4eee2')
 // A muted context outside the campus.
 for(let i=0;i<480;i++){
 let x=r()*2080,y=r()*1560;if(inCampus(x,y))continue
 at(x,y,-32+Math.floor(x/500)*10,()=>rect(-42,-38,40+r()*120,33+r()*120,pick(['#e1eadd','#dee8df','#e7ece4','#e7eee5','#e6eae5','#d8e8d8']),5))
 }
 for(let [a,b] of [[[0,986],[709,295]],[[60,1513],[1830,1501]],[[145,1542],[225,390]],[[0,1436],[2048,1436]],[[1850,0],[1900,1542]],[[0,751],[1445,103]],[[0,214],[2048,336]],[[1260,0],[2048,930]],[[1443,1542],[2048,1102]]]){
 line(a,b,'#d4dfda',21);line(a,b,'#fffefa',18);line(a,b,'#e1e7e4',2.5)
 }
 for(let i=0;i<230;i++){
 const x=r()*2048,y=r()*1542;if(inCampus(x,y))continue
 at(x,y,x<520?5:x>1750?-4:0,()=>{rect(0,0,14+r()*46,10+r()*22,pick(['#d4dcd8','#d7dfdc','#e2e6df']),2,'#ced8d6',.8)})
 }
 poly(perimeter,'#cce9bc','#b7ccbf',15)
 poly(perimeter,null,'#fbfbf0',10)
 poly(perimeter,null,'#88b5a1',1.35)
 c.save();poly(perimeter,simple?'#dbefda':grass[1]);c.clip()
 for(let i=0;i<480;i++){
 let x=r()*1800+90,y=r()*1200+270
 at(x,y,r()*89,()=>rect(-62,-55,r()*165+19,r()*130+23,pick(simple?simpleGrass:grass),10+r()*47))
 }
 // Planted garden plots, soft fields, footpaths and water.
 const parks=[[291,943,157,119],[236,1246,116,110],[530,918,75,137],[1138,856,197,175],[1457,1150,105,198],[1158,1076,124,47],[865,1151,151,82],[744,1265,112,90],[1492,446,138,83],[635,783,85,113],[404,780,101,65],[935,703,147,55],[513,777,105,80],[1045,507,65,44],[919,541,130,88]]
 for(let [x,y,w,h] of parks){
 rect(x,y,w,h,simple?'#c9e6c5':'#addfac',11,'#bde4b4',5)
 rect(x+5,y+5,w-10,h-10,simple?'#c9e6c5':'#b9e4a7',8)
 }
 for(let d of ['M 542 815 Q 600 739 707 772','M 602 897 Q 545 892 529 833','M 692 852 Q 762 801 816 779','M 810 1270 Q 914 1267 927 1348','M 822 1372 Q 928 1337 973 1364','M 462 827 Q 523 899 468 958','M 464 995 Q 420 1051 467 1101','M 1500 540 Q 1525 390 1640 407','M 1729 545 Q 1658 453 1784 386','M 1105 1082 Q 1080 1201 1109 1234','M 1617 1134 L 1618 1272 L 1588 1345','M 528 876 Q 461 813 476 776','M 1431 634 Q 1443 595 1540 628','M 1462 1245 L 1559 1155','M 287 1214 V 1349 H 370','M 546 1047 L 579 1017 L 623 1017'])path(d,'#fffbe7',3.2)
 function water(d){path(d,'#f6f9dc',9,'#66c4d6');path(d,'#71bec4',3,'#88d9e2')}
 water('M 544 810 C 545 787 600 777 625 793 S 661 828 643 849 C 636 870 582 890 561 865 Q 544 848 544 810 Z')
 water('M 1375 532 Q 1350 521 1382 503 L 1444 437 Q 1481 417 1505 449 Q 1530 495 1471 525 Q 1409 517 1375 532 Z')
 for(let i=0;i<2;i++)oval(1614+i*16,1336-i*66,27,27,'#83d5da','#f6f6db',5)
 // Edges on the same graph always meet, including on the simple layer.
 for(let pass=0;pass<3;pass++)for(let l of lines){
 let s=l.size
 let width=s+[4,2,0][pass],col=pass===0?'#a3c6a153':pass===1?'#e1dcbe':s===4.5?'#fffae3':'#fffdf6'
 if(simple)col=pass===0?'#c9dcc9':pass===1?'#dde3d5':'#fff'
 poly(l.ids.map(n=>points[n]),null,col,width,false)
 }
 if(!simple)for(let l of lines.filter(l=>l.size===14)){
   c.setLineDash([5,6]);poly(l.ids.map(n=>points[n]),null,'#e5e3d5',1,false);c.setLineDash([])
 }
 for(let id of ['w5','w6','rcwest','b2','b4','b7','c4','d3','s8','s6','gate','h3','h18','h34','e6','iln','h10','ct','arn','wg1','g2a']){
   let [x,y]=points[id];oval(x,y,11,11,'#fffdf3')
   if(['b4','b7','w5','c4','d3','h18','s6','rcwest','gate','s8'].includes(id))oval(x,y,5.5,5.5,'#86c58c','#d3d8c0',1)
 }
 // The central grounds
 oval(732,1108,88,89,'#93ce89','#fcf8de',4)
 c.save();oval(732,1108,80,80,'#a7d577');c.clip()
 for(let i=0;i<12;i++)rect(650,1026+i*14,168,7,'#99cd72')
 c.restore()
 oval(732,1108,78,78,null,'#f1f7cb',1.8)
 oval(732,1108,40,32,null,'#d6ecb5',1)
 rect(709,1101,46,14,'#ddcc92',2)
 for(let i of [714,750])line([i,1102],[i,1114],'#fff',1.6)
 // Run lanes and field markings
 rect(851,947,118,184,'#d98669',59,'#f9f3d5',4)
 for(let i=1;i<=7;i++){let j=i*2;rect(851+j,947+j,118-j*2,184-j*2,null,54-j,'#f7c5aa',.8)}
 rect(866,962,88,154,'#a7d57b',46)
 for(let i=0;i<5;i++)rect(872,982+23*i,76,11.5,'#98ce73')
 rect(873,982,74,114,null,0,'#feffe4',1.6)
 line([873,1039],[947,1039],'white',1.2)
 oval(910,1039,11,11,null,'white',1.3)
 for(let y of [982,1076]){rect(889,y,42,20,null,0,'white',1);rect(900,y===982?y:y+13,20,7,null,0,'white',1)}
 // Courts
 function courts(x,y,n,col='#62baa9',w=26,h=52){
 for(let j=0;j<n;j++){let xx=x+(w+3)*j;rect(xx,y,w,h,col,2,'#fff7d9',1.5);rect(xx+3,y+4,w-6,h-8,null,0,'#efffef',.8)
 line([xx+3,y+h/2],[xx+w-3,y+h/2],'#f8faf7');line([xx+w/2,y+11],[xx+w/2,y+h-11],'#f8faf7',.8)
 for(let yy of [y+11,y+h-11])line([xx+3,yy],[xx+w-3,yy],'#f8faf7',.8)
 }}
 courts(557,1092,2);courts(571,1042,2,'#71b7ba',24,39);courts(699,907,3,'#e39773',24,42);courts(1071,1149,2,'#5cb7b4',28,38)
 courts(1071,1192,2,'#6fc6b3',28,38);courts(1074,890,1,'#ce926e',30,72)
 rect(640,962,60,36,'#59c5e7',6,'#f7f5e6',4)
 for(let i=0;i<5;i++)line([644,968+5*i],[696,968+5*i],'#bdf5ff',1)
 const red=['#f4b38c','#e68c66','#c97156'], light=['#f9fcfa','#e0e7eb','#a3b2bd'], ivory=['#fff7e6','#f2e0c1','#bba888'], glass=['#d8eff6','#9fcbd8','#668ca5'],gold=['#ffdf9b','#f1b96b','#cd9154']
 function block(x,y,w,h,rot=0,pal=light,high=7){
 at(x,y,rot,()=>{
 let a=-w/2,b=-h/2
 if(simple){rect(a,b+2,w,h,'#bfc9c9',2);rect(a,b,w,h,pal===red?'#f6d6bd':'#f7f5ed',2,'#bec6bc',1);return}
 let dx=high*.77,dy=high
 rect(a+dx,b+dy*.9,w+2,h+5,'#2d5b5533',3)
 rect(a+dx*.45,b+dy*.45,w+1,h+4,'#36505725',1)
 rect(a,b+2,w,h,'#a8a899',2,'#8e9e9775')
 rect(a,b,w,h,'#eee9d9',2)
 let h0=Math.max(4,high*.78)
 rect(a,b+h-h0,w,h0+1,pal===red?'#f9ddc1':'#c0cdd1',1)
 for(let i=2;i<w-3;i+=6)rect(a+i,b+h-h0+1,3.6,h0-1,'#76929f',.5)
 if(high>8)rect(a,b+h-h0/2,w,1.4,'#fff6e9')
 b-=h0
 rect(a,b,w,h,pal[1],1.4,'#9a9c9488',1)
 if(pal===red||pal===gold){
 const m=Math.min(w,h)*.34
 poly([[a,b],[a+w,b],[a+w-m,b+h/2],[a+m,b+h/2]],pal[0])
 poly([[a+w,b],[a+w,b+h],[a+w-m,b+h/2]],pal[2])
 poly([[a,b],[a+m,b+h/2],[a,b+h]],pal[1])
 line([a+m,b+h/2],[a+w-m,b+h/2],pal[2],.6)
 }else{
 rect(a+1,b+1,w-2,h-2,null,1,pal[0],1.8)
 if(w>17&&h>10){rect(a+4,b+3,w*.33,h*.43,pal[2]+'90',.7);rect(a+3.5,b+2.4,w*.33,h*.43,pal[0],.7)}
 if(w>33){for(let i=0;i<3;i++)rect(a+w-6-i*4,b+3,2.85,h*.34,pal[2],.4)}
 }
 })
 }
 function compound(x,y,w,h,angle,pal=light){
 at(x,y,angle,()=>{rect(-w*.48,-h*.48,w*.96,h*.96,'#e3ead4',2)
 block(0,-h*.39,w,14,0,pal)
 block(-w*.4,0,h,15,90,pal);block(w*.4,0,h,15,90,pal)
 block(-w*.28,h*.4,w*.44,16,0,pal);block(w*.3,h*.4,w*.4,16,0,pal)
 })
 }
 function ring(x,y,w,h,ang=0){
 at(x,y,ang,()=>{
 oval(0,0,w*.52,h*.52,'#e0eccb')
 let n=8
 for(let i=0;i<n;i++){
 if(i===2||i===6)continue
 let a=i*pi*2/n
 block(Math.cos(a)*w*.38,Math.sin(a)*h*.37,(i===0||i===4?h:w)*.36,14,90+i*45,red,7)
 }
 })
 }
 // Hostel rings and the letter-shaped group along the diagonal
 for(let [x,y,w,h,a] of [[486,764,56,34,-48],[532,709,66,35,-41],[656,748,60,39,-46],[773,709,66,50,-35],[893,540,49,43,20],[927,460,61,39,8],[999,458,61,42,10],[1064,452,51,36,0],[1069,487,51,35,-18],[1067,540,64,39,-5],[1169,452,68,41,-18],[1175,511,67,43,-4],[1171,554,54,35,1],[1177,615,69,42,4],[1177,676,55,40,0],[1181,734,55,39,8],[1153,789,60,36,-12],[1250,466,35,61,-14],[1254,537,35,55,2],[1252,622,42,52,1],[1264,690,40,54,-12],[1210,788,32,51,-7],[1261,767,36,56,-3],[854,627,50,59,-12],[922,710,42,51,31],[910,822,42,52,5],[964,812,40,53,5],[1019,809,43,54,-8],[695,776,51,43,-20],[603,731,51,30,-43]])ring(x,y,w,h,a)
 at(683,566,-42,()=>{
 let signs=[[-152,0,'S'],[-105,0,'O'],[-58,0,'F'],[-13,0,'N'],[35,0,'I'],[82,0,'S']]
 for(let [x,y,s] of signs){if(s==='O'){ring(x,8,47,36);continue}
 for(let dy of [-13,16])block(x,dy,32,9,0,red,5)
 block(x+(s==='F'?-9:0),1,29,10,s==='N'?56:90,red,5)
 if(s==='N')for(let xx of [-14,14])block(x+xx,1,29,8,90,red,5)
 }
 })
 for(let i=0;i<4;i++)block(765+i*13,474-i*23,43,11,27)
 block(804,452,87,11,-58)
 compound(809,518,51,55,5,red)
 compound(974,637,65,61,-15,red)
 block(973,625,28,16,-18,red)
 block(738,622,69,36,-36,ivory);block(735,616,46,16,-36,red,4)
 block(1083,632,59,47,44,red);block(1085,688,42,14,-5,gold)
 block(1081,701,22,13,0,gold)
 // Hostel branches in the east
 function branch(x,y,a,w=69){
 at(x,y,a,()=>{block(0,0,w,17,0,light,9);block(0,15,42,16,90,light,9);block(w*.4,-3,17,22,0,light,9)})
 }
 for(let args of [[1381,452,-12,95],[1411,490,-45,63],[1332,470,95,52],[1413,580,26,57],[1482,593,22,69],[1385,669,-70,58],[1340,698,80,70],[1392,718,0,57],[1496,722,0,56],[1488,776,-4,81],[1376,788,0,70],[1574,775,-9,61],[1638,763,-5,63],[1733,754,-4,84],[1780,678,94,75],[1740,604,71,76],[1680,555,-25,67],[1612,553,-31,60],[1590,629,-23,55],[1513,675,80,52],[1680,637,-34,58],[1754,553,28,45],[1709,716,-40,53],[1525,550,-26,55],[1603,693,10,47],[1391,760,90,41],[1488,642,-7,57],[1650,702,52,51],[1349,752,87,58]])branch(...args)
 block(1332,570,69,48,-13,ivory);block(1334,565,40,30,-13,gold)
 block(1568,720,23,48,-18,ivory);block(1583,700,36,18,-12,gold)
 block(1737,442,63,24,-4,light);block(1763,343,58,19,82,glass)
 // Offices, parking and courtyards
 for(let [x,y] of [[1191,1192],[1261,1192],[1341,1192],[1405,1192],[1199,1320],[1261,1320],[1341,1320],[1405,1320]]){
 compound(x,y,54,68,-2,light);block(x,y,16,26,-2,glass,11)
 }
 block(1225,1195,17,72,0,ivory);block(1374,1195,16,72,0,ivory)
 compound(1104,1323,62,64,0,ivory)
 block(1101,1317,32,27,0,gold)
 block(1374,1102,100,37,0,ivory);block(1372,1099,71,20,0,glass)
 rect(1379,974,157,69,'#e6e6da',6,'#d3d5c9',3)
 block(1457,1012,124,47,0,glass,9)
 for(let i=0;i<11;i++)line([1400+i*11,985],[1400+i*11,1025],'#e4f4f5',2)
 block(1451,895,54,59,-3);block(1398,902,31,33,1)
 block(1499,905,21,37)
 block(1094,1034,30,40,-7)
 block(1694,1141,40,42)
 for(let [x,y,a] of [[997,939,61],[1021,999,105],[1016,1056,75],[993,1151,95],[996,1206,105],[988,1306,124],[948,1335,164],[833,1332,11],[772,1321,8]])block(x,y,55,30,a,light,12)
 for(let i of [0,1,3,4])block(1204+i*44,1265,24,7,-2,ivory,3)
 for(let i of [0,1,2,4,5,6])block(1167+i*39,1362,19,9,0,light,3)
 // Western learning zone
 compound(334,877,73,50,11,ivory)
 block(603,827,67,16,0,ivory,4);block(602,821,46,25,0,red,4)
 block(608,874,50,16,0,red,3)
 block(333,1191,42,17,89,red);block(349,1210,29,15,27,ivory)
 block(401,1130,75,43,-48,light,11);block(424,1173,74,39,-32,light,10)
 block(421,1153,54,18,-8,red);block(380,1183,32,18,45,light)
 block(727,989,84,31,0,red);block(725,976,53,31,90,red)
 block(753,995,49,16,-2,glass,4)
 block(875,915,41,26,76,ivory)
 for(let i=0;i<4;i++)block(772+i*16,1200-i*6-i*i*2,23,24,-16-i*11,light,9)
 // Area for GEC2 and its plaza
 oval(475,1301,82,68,'#efe4cd','#fdf9e8',4)
 oval(475,1301,51,38,'#bedfae','#f8f2d5',6)
 for(let i=0;i<8;i++){let a=pi*i/7+pi/2;block(478+61*Math.cos(a),1302+57*Math.sin(a),35,21,i*180/7,ivory,9)}
 for(let side of [1,-1])for(let i=0;i<4;i++)block(539+i*23,1306+side*(24+i*15),39,29,side*34,ivory,10)
 rect(588,1281,66,43,'#efe6cf',3)
 rect(592,1293,62,21,'#81d3e4',9,'#fffbe6',2.6)
 for(let i=0;i<3;i++)oval(603+20*i,1303,5,5,'#bff3fa','white',1)
 // GEC1 circular campus
 oval(356,1008,92,76,'#e7e8d9','#fffced',4)
 oval(356,1008,60,50,'#adda99')
 for(let i=0;i<12;i++){
 if(i%6===0)continue
 let a=i*pi/6
 block(356+70*Math.cos(a),1010+62*Math.sin(a),35,19,90+i*30,light,12)
 }
 block(275,1008,65,22,90,light)
 block(356,1006,115,33,0,glass,13)
 block(381,1012,37,19,0,red)
 // Landscape on unoccupied terrain. Test the base colours once so planting avoids paths.
 const px=c.getImageData(0,0,cv.width,cv.height).data
 function empty(x,y){
 const i=(Math.round(y*k)*cv.width+Math.round(x*k))*4
 return px[i+1]>px[i]+12&&px[i+1]>px[i+2]+16&&px[i+1]>211&&px[i]>156
 }
 const trees=[]
 function tree(x,y,z=7,force=false){
 if(Math.hypot(x-732,y-1108)<96||x>842&&x<977&&y>938&&y<1140)return
 if(!force&&(!empty(x,y)||!empty(x+z*.65,y)||!empty(x-z*.65,y)||!empty(x,y+z*.65)||!empty(x,y-z*.65)))return
 trees.push([x,y,z])
 }
 if(!simple){
 for(let i=0;i<1330;i++){
 let x=197+1630*r(),y=310+1095*r()
 if(!inCampus(x,y))continue
 for(let j=0;j<6;j++)tree(x+r()*42-21,y+r()*37-19,4+r()*8.2)
 }
 for(let {ids,size} of lines){
 if(size<7)continue
 for(let j=1;j<ids.length;j++){
 let [x,y]=points[ids[j-1]],[X,Y]=points[ids[j]],d=Math.hypot(X-x,Y-y)
 for(let u=9;u<d-6;u+=16)for(let t of [-1,1]){let m=(size*.5+9)*t
 tree(x+((X-x)*u+(Y-y)*m)/d,y+((Y-y)*u-(X-x)*m)/d,5+r()*2.4)}
 }}
 const tones=[['#74b880','#99d48b','#b3e19b'],['#7ebf7a','#9dd77d','#b3e698'],['#60ab82','#84c885','#a6db9f'],['#83bd6c','#afdb7b','#c2e991'],['#68b282','#8bd396','#abe2a3']]
 trees.sort((a,b)=>a[1]-b[1])
 for(let [x,y,z] of trees){
 let [a,b,h]=pick(tones)
 oval(x+z*.37,y+z*.48,z*1.07,z*.86,'#59947140')
 oval(x,y,z,z*.95,a)
 oval(x-z*.13,y-z*.19,z*.88,z*.81,b)
 oval(x-z*.32,y-z*.45,z*.43,z*.4,h)
 if(z>8){oval(x+z*.36,y-z*.29,z*.31,z*.29,b);oval(x-z*.55,y+z*.29,z*.32,z*.25,b)}
 }
 }
 c.restore()
 if(!simple)drawLandmarks()
 function drawLandmarks(){
 // Hand-drawn landmarks in a raised perspective.
 at(513,1300,0,()=>{
 oval(0,22,85,14,'#444f532c')
 for(let i=0;i<5;i++)rect(-77+i*2,18-i*2,154-i*4,3,'#e8d9ba',1,'#cabc9e',.4)
 rect(-69,-21,138,33,'#d1be9e')
 for(let s of [-1,1]){
 let x=s<0?-79:29
 rect(x,-12,50,26,'#faefd7')
 rect(x,-18,50,8,'#d1b793',2)
 for(let h=0;h<2;h++)for(let j=0;j<6;j++)rect(x+3+j*7.4,-11+h*13,5,9,'#6991a2',.9)
 for(let h=0;h<3;h++)rect(x-1,-14+h*13,52,2.4,'#fff7e6',.4)
 rect(x+4,-19,40,3,'#f6e7cc')
 }
 rect(-28,-32,56,46,'#fff6da')
 rect(-23,-27,46,40,'#7595a0')
 rect(-18,-47,36,29,'#fff2d7',3)
 for(let j=0;j<7;j++)rect(-15+j*4.4,-45,3,11,'#80949b',1.5)
 path('M -20 -47 Q -20 -67 0 -72 Q 19 -67 20 -47 Z','#597a8f',1,grad(-20,0,20,0,['#83a7b7','#cfebed','#83b3c9','#5187a4','#46708b']))
 for(let a of [-13,-7,0,7,13])path('M'+a+' -47 Q'+a+' -63 0 -71','#edf5ee',.85)
 rect(-21,-48,42,3,'#fffce9',1)
 rect(-3,-76,6,6,'#fdefcc',1);oval(0,-77,3,2,'#7593a2');line([0,-77],[0,-83],'#8b7c5e',1)
 for(let i=0;i<8;i++){let x=-27+i*7.2;rect(x,-14,4.7,29,'#fff9df',.6);rect(x-1,12,6.7,3,'#ebdabb')}
 rect(-33,-17,66,4,'#efe6d2')
 poly([[-35,-17],[0,-34],[35,-17]],'#fff6df','#ae9d82',1)
 poly([[-24,-19],[0,-30],[24,-19]],'#ddcca7')
 })
 at(817,930,0,()=>{
 oval(0,6,41,13,'#45597438')
 oval(0,1,40,12,'#f1eee0','#b5cacf',2)
 let g=c.createRadialGradient(-15,-29,4,2,-11,39);g.addColorStop(0,'#fefefd');g.addColorStop(.6,'#b4d8e7');g.addColorStop(1,'#63839d')
 path('M -36 0 A 36 36 0 0 1 36 0 Q 0 17 -36 0 Z','#6a8b9d',1,g)
 c.save();c.clip(new Path2D('M -36 0 A 36 36 0 0 1 36 0 Q 0 17 -36 0 Z'))
 for(let j=0;j<5;j++)for(let i=0;i<7;i++){let x=-46+14*i+(j%2)*7,y=-36+j*10
 poly([[x,y],[x+14,y],[x+7,y+10]],r()<.5?'#51779344':'#cbe5f233','#f9ffff',1)}
 c.restore()
 rect(-11,2,22,6,'#387099',1,'white',1)
 })
 // Entry canopy
 for(let x of [1064,1103])block(x,1385,12,14,0,light,6)
 block(1084,1382,56,10,0,glass,11)
 }
}

