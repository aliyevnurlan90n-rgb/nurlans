(()=>{// 04 The worst person to meet at thirty
small();useP('jy clk far own bib wif boy co1 co2 se2 cra se3 sen lep of');useS('sky isle hills mount ground villa villaE plinA goat stad stadE rail awn cup trumpetI scrollI note temple street2 door table1 deck');statue('alex','ale','#b9782c','proud');statue('alexM','ale','#b9782c','proud');
const off_=(t,o={})=>{land(260);D('villaE');at(330,790,()=>D('plinA',0,-20,.72));at(510,790,()=>D('alex',0,0,.72));shape(()=>c.rect(1360,730,380,24),'#a8713f',5);};
const gob=(t)=>{const w=Math.sin(t*7)*26;at(1390+w*.5,560,()=>{D('goat',-150,-220,.62)});per('far',t,{x:1580+w,y:560,s:.40,f:0,r:9+w*.1,near:0,far:0,nn:1});per('own',t,{x:1200+w*.7,y:560,s:.40,f:1,r:-9+w*.1,near:0,far:0});line(()=>{c.moveTo(1300+w,400);c.lineTo(1240+w,410)},7);line(()=>{c.moveTo(1470+w,385);c.lineTo(1545+w,410)},7)};
const spain=(t,g)=>{land(260);if(g){c.save();c.beginPath();c.rect(1200,160,380,340);c.clip();gob(t);c.restore()}D('villaE');at(330,835,()=>D('plinA',0,-20,.72));at(510,826,()=>D('alex',0,0,.62))};
const BX=t=>[['bib',1130,985,{s:.68}],['jy',700,985,{s:.68}],['wif',1540,965,{s:.62,f:1}]];
const bal=(t,o={})=>{D('sky');D(o.e?'stadE':'stad',0,-40);if(o.f)o.f();if(!o.na)D('awn');cast(...BX(t).filter(q=>!(o.no||[]).includes(q[0])).map(q=>[q[0],q[1],q[2],{...q[3],...((o[q[0]])||{})}]));D('rail')};
const slips=(t,o={})=>{const L=['co1','se2','cra','of','co2','lep','se3','sen','own','clk'];cast(...L.map((n,i)=>[n,690+(i%5)*140+(i>4?70:0),(i>4?760:650)-(o.j?Math.abs(Math.sin(t*6.6+i*.2))*14:0),{s:.36,far:0,near:[mix(300,180,.5),440+Math.sin(t*10+i)*40,-10,()=>D('note',-40,-60,1.1)],look:[960,1500],f:i%5>2,mod:q=>{q.bt=1;q.lid=.3;if(o.j){const v=lev('x2',t);q.mo=v;q.ms=-.8}else q.ms=1}}]))};
CP={x1:[960,300,150],x2:[960,900,170],y1:[1330,330,54],b3:[960,985],k3:[1300,900]};
TG=[[M.tilt+.4,M.tilt+5.2,'ALEXANDER','THE GREAT',80,80],[A_('n8')+.1,B_('n8')+.6,'BIBULUS',"PAYS FOR HALF OF IT",1130,80]];
film([
[0,(t,u)=>{const p=[330,760,1230,1590][Math.min(3,Math.floor(u/1.25))],k=u%1.25,h=Math.sin(cl(k/1.1)*3.14);cam(960,560,1.08,()=>{D('sky');c.save();D('street2');c.restore();const f=(x,y)=>per('jy',t,{x,y:y+(1-h)*330,s:.5,near:0,far:0,look:[k<.55?x-500:x+500,500],mod:q=>{q.sw=1}});c.save();c.beginPath();const [bx,by]=[[235,720],[645,720],[1055,720],[1515,720]][Math.min(3,Math.floor(u/1.25))];c.rect(bx-125,470,250,250);c.clip();f(bx,900);c.restore();for(const x of [-300+u*330,-520+u*330]){sol(x,985,.55,t*1.4,1,1,{sp:1,mod:q=>{q.px=24*Math.sin(t*5)}})}})}],
['n2',(t,u)=>push(u,1180,520,1.15,()=>{spain(t);cast(['clk',1540,980,{s:.62,f:1}],['jy',mix(880,1010,ease(t,A_('n2'),1.2)),985,{s:.64,look:t>A_('n2')+2.6?[520,200]:[1540,500],f:t>A_('n2')+2.6}])},.03)],
['tilt',(t,u)=>{const k=ease(t,M.tilt+.5,1.7);cam(510,mix(880,360,k),mix(2.2,1.6,k),()=>spain(t))}],
['n3',(t,u)=>push(u,800,480,1.2,()=>{spain(t);cast(['jy',900,985,{s:.64,f:1,look:[540,260]}],['clk',1540,980,{s:.62,f:1,look:[900,600]}]);glow(520,420,420,'255,214,120',.35)},.03)],
['me',(t,u)=>push(u,820,520,1.38,()=>{spain(t);cast(['jy',900,985,{s:.64,f:1,look:t<A_('j1')+2.2?[540,260]:[540,700]}],['clk',1540,980,{s:.62,f:1}])})],
['k1-.08',(t,u)=>push(u,1230,530,1.45,()=>{spain(t);cast(['jy',1000,985,{s:.64,f:t<A_('j2')-.15}],['clk',1450,980,{s:.62,f:1}])})],
['k2-.3',(t,u)=>push(u,1370,490,1.65,()=>{spain(t);cast(['jy',1000,985,{s:.64}],['clk',1450,980,{s:.62,f:1}])},.04)],
['goat',(t,u)=>push(u,1330,450,1.55,()=>{spain(t,1);cast(['jy',940,1000,{s:.6,look:[1390,350]}],['clk',1700,1000,{s:.58,f:1,look:[1390,350]}])},.06)],
['k3-.12',(t,u)=>push(u,1280,520,1.42,()=>{spain(t,1);cast(['jy',1010,1000,{s:.62}],['clk',1640,1000,{s:.6,f:1,look:t<A_('k3')+.5?[1390,350]:undefined}])})],
['need',(t,u)=>{cam(960,540,1.05,()=>{rays(t,'#e8b45a','#a3621f');const g=t<A_('n4')+2.35;if(g){at(960,1010,()=>D('alex',0,0,.86),0,BK(t,M.need,7));words('SUETONIUS: REAL',960,170,86,BK(t,M.need+.4,6))}else{at(930,800,()=>D('goat',-210,-270,1.7),Math.sin(t*5)*.03,BK(t,A_('n4')+2.35,7));words('US: GOAT',960,170,104,BK(t,A_('n4')+2.75,6),{c:'#ffe08a'})}})}],
['n5',(t,u)=>push(u,960,540,1.05,()=>{D('sky');D('temple');const a=t>A_('n5')+2.0,b=t>A_('n5')+3.6;cast(['jy',430,1010,{s:.72,look:[1200,500]}]);const st=(i,x,y,s,on)=>{const k=BK(t,on,7);at(x,y,()=>{shape(()=>c.roundRect(-170,-56,340,112,16),i===2?'#a3242c':'#f7efdb',7);words(s,0,4,54,1,{ne:1,c:i===2?'#fff':INK})},0,Math.max(.01,k))};if(t>A_('n5')+3.9)st(0,900,760,'CONSUL',A_('n5')+3.9);if(t>A_('n5')+1.7)st(2,1500,430,'AN ARMY',A_('n5')+1.7);if(t>A_('n5')+4.4)line(()=>{c.moveTo(1090,700);c.lineTo(mix(1090,1360,ease(t,A_('n5')+4.4,.4)),mix(700,510,ease(t,A_('n5')+4.4,.4)))},16);if(t>A_('n6')+.7){st(1,620-20,250,'MY NAME',A_('n6')+.7);line(()=>{const k=ease(t,A_('n6')+1.1,.4);c.moveTo(700,320);c.lineTo(mix(700,850,k),mix(320,690,k))},16)}})],
['games',(t,u)=>push(u,960,mix(560,520,cl(u/3)),1.06,()=>{bal(t,{no:['wif','bib','jy'],na:0});const k=(i)=>((t*.7+i*.37)%1);for(let i=0;i<14;i++){const a=k(i);al(1-a,()=>shape(()=>c.arc(140+i*130,520-a*420+(i%3)*60,8,0,7),['#e3b740','#b8402a','#fff'][i%3],3))}for(const [x,f] of [[260,0],[1660,1]])at(x,800,()=>D('trumpetI',0,-60,1),-.35+Math.sin(t*12)*.02,f?-1:1,1)},.03)],
['n8',(t,u)=>push(u,960,560,1.18,()=>bal(t,{no:['wif'],bib:{far:[790,720,10,()=>{for(let i=0;i<4;i++)shape(()=>c.ellipse(10+i*9-14,-20-i*12,28,11,0,0,7),'#d7d8d2',5)}],look:[700,500]}}))],
['bal',(t,u)=>push(u,1040,500,1.6,()=>bal(t,{bib:{far:[760,480,-30],look:[1500,200]}}))],
['x1-.05',(t,u)=>cam(960,500+Math.sin(t*30)*3*lev('x1',t),1.16,()=>bal(t,{jy:{far:[780,480+Math.sin(t*12)*40,-30]},bib:{look:[400,300]}}))],
['b2-.05',(t,u)=>push(u,1060,490,1.7,()=>bal(t,{bib:{look:t<B_('b2')+.1?[700,520]:[1400,200],far:t>B_('b2')+.2?[600,480,-40]:0}}),.05)],
['y1-.35',(t,u)=>cam(1330,400,mix(1.3,2.9,ease(t,A_('y1')-.3,.35)),()=>bal(t,{na:1,no:['bib','jy','wif'],f:()=>{per('boy',t,{x:1330,y:520,s:.2,f:1,near:[260,470,-10],far:[720,470+Math.sin(t*20)*40,-10],look:[900,900]})}}))],
['y1+.62',(t,u)=>push(u,1130,480,1.75,()=>bal(t,{bib:{far:[760,540+Math.sin(t*14)*50,-30],near:[250,540+Math.cos(t*14)*50,-30],look:[1400,300]}}))],
['w1-.2',(t,u)=>push(u,1340,490,1.6,()=>bal(t,{wif:{sk:.05},bib:{f:0,look:t>B_('w1')-.2?[1540,500]:[1500,200]}}))],
['empty',(t,u)=>push(u,960,480,1.3,()=>{const f=()=>slips(t);D('sky');D('stadE',0,-40);f();},.04)],
['j3-.05',(t,u)=>push(u,920,500,1.6,()=>bal(t,{e:1,no:['wif'],jy:{far:t<A_('b3')?[780,480+Math.sin(t*12)*40,-30]:0,look:t<A_('j3')+.5?[960,300]:undefined}}))],
['chant',(t,u)=>{const v=lev('x2',t);cam(960,690,1.55+.35*u,()=>{D('sky');D('stadE',0,-40);slips(t,{j:1})},Math.sin(t*3)*.01*0);tint('#6b2a2a',.3)}],
['x2+2.0',(t,u)=>push(u,700,480,2.0,()=>bal(t,{e:1,no:['wif'],jy:{far:0,look:[960,900]},bib:{look:[700,500]}}),.25)]
]);
FA=[[A_('y1')-.35,14]];KX.jy=[[M.chant+2.0,{sw:1,b2:8},5]];
go();
})()
