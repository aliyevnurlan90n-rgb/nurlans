(()=>{// 05 Three men and a window
useP('jy cra own pom co2 se2 cor');small();useS('sky isle hills mount ground villa street2 table chair dish0 dish1 dish2 bread butter cup trumpetI flr flr2 scrollI note temple table1 shipR broomI');
const WX=1390,WY=490;// the window sill
const room=(t,f)=>{land(260);if(f){c.save();c.beginPath();c.rect(1200,160,380,330);c.clip();f();c.restore()}D('villa')};
const grip=(t,o={})=>{const g=x=>shape(()=>c.roundRect(x-13,WY-12,26,40,12),'#ecc4a0',5);if(!o.r)g(WX-60);g(WX+40)};
const crW=(t,x=WX,o={})=>per('cra',t,{x,y:WY+330+(o.dy||0),s:.56,near:0,far:0,f:1,look:[800,560],...o});
const tab=(t,o={})=>{D('table',360,770,.92);D('cup',560,712,.8);D('dish1',860,706,.95);D('dish0',1080,712,.8);if(!o.nb)D('bread',mix(720,720,0),748,.42);D('cup',1220,712,.8)};
const seat=(t,L,o={})=>{room(t,o.w);cast(...L);tab(t,o)};
const CAE=(o={})=>['jy',620,960,{s:.62,...o}],POM=(o={})=>['pom',1130,965,{s:.68,f:1,...o}];
const fire=(t,k)=>{const y=k;D('sky');D('street2');box(620,120,700,620,'#c9a878');D('sky',0,0);D('street2');};
const burn=(t,drop)=>{D('sky');D('street2');const k=drop?cl((t-M.drop-.25)/.32)**2:0,y1=440+k*280,b=drop?jolt(t,M.drop+.57,20,60,6):0;at(0,b,()=>{if(k<1){at(560,720-330,()=>D('flr2',0,0,1.05));for(let i=0;i<3;i++)flame(700+i*190,650,.95,t,i)}
 const wx=895,wy=y1-190;at(560,y1-330+ (k?0:0),()=>{D('flr',0,0,1.05)});c.save();c.beginPath();c.rect(560+20+270*1.05,y1-330+110*1.05,105,136);c.clip();per('own',t,{x:898,y:y1-330+388,s:.34,near:[230,500+Math.sin(t*16)*60,-20],far:[720,500+Math.cos(t*16)*60,-20],look:[430,700],f:1});c.restore();for(const i of [0,2])flame(560+20+(140+i*180)*1.02-10,y1-330+240,.75,t,i+3);if(!drop||k<1)flame(1130,y1-300,1.0,t,7);flame(700,y1-300,.8,t,9);smoke(720,y1-340,t,1.1);smoke(1080,y1-360,t+1,1.2);if(k>=1){puff(620,730,(t-M.drop-.57)/.7,3);puff(920,740,(t-M.drop-.57)/.8,3.4);puff(1200,730,(t-M.drop-.57)/.7,3)}});glow(900,520,620,'255,150,60',.4+.06*Math.sin(t*13))};
const craS=(t,o={})=>per('cra',t,{x:330,y:1000,s:.68,look:[900,360],...o});
const horn3=t=>{const L=[0,.42,.84];let v=0;for(const a of L)v=Math.max(v,t>M.trum+a?Math.exp(-(t-M.trum-a)*4):0);return v};
CP={o1:[1130,300,120],o2:[1130,985],r1:[960,985],j1:[760,985]};
TG=[[A_('n3')-.05,M.fire,'CRASSUS','RICHEST MAN IN ROME',80,80],[A_('n6')-.05,A_('n7')+1.4,'POMPEY','"THE GREAT"',80,80]];
film([
[0,(t,u)=>push(u,960,560,1.1,()=>{D('sky');D('street2');folk(t,['own','cor']);const w=wk(t,.2,2.4,560,940);cast(['se2',1560,985,{s:.6,f:1,far:[800,600,-20,paperIn()]}],['co2',1330,1005,{s:.62,f:1,far:[800,640+Math.sin(t*12)*20,-20,paperIn()]}],['jy',w.x,1010-w.h,{s:.66,r:w.r,near:[300,880,10,()=>D('scrollI',-100,-40,.8)],look:[1400,520]}]);tor(t,250+u*13,1012,.72)})],
['n2',(t,u)=>push(u,820,520,1.45,()=>{D('sky');D('street2');cast(['co2',1330,1005,{s:.62,f:1,look:[900,500]}],['jy',940,1010,{s:.66,near:[250,900,10,()=>{for(let i=0;i<3;i++)D('note',-90+i*30,-60-i*12,.8)}],look:u>1.4?[300,300]:[1330,500]}])})],
['cra',(t,u)=>push(u,960,520,1.35,()=>{D('sky');D('street2');cast(['cra',960,1010,{s:.74,far:[790,620+Math.sin(t*5)*10,-20,()=>{for(let i=0;i<5;i++)shape(()=>c.ellipse(20,-20-i*13+Math.max(0,Math.sin(t*5+i))*-14,30,11,0,0,7),'#e3b740',5)}]}])},.05)],
['fire',(t,u)=>push(u,880,470,1.3,()=>{burn(t);craS(t)},.1)],
['r1-.3',(t,u)=>push(u,560,540,1.4,()=>{burn(t);craS(t,{far:[1100,640,10],near:[300,820,10,()=>D('scrollI',-100,-30,.8)]});line(()=>{const [a,b]=[330+(1100-475)*.68,1000+(640-1084)*.68];c.moveTo(430,900);c.quadraticCurveTo(620,900+Math.sin(t*3)*12,a,b)},7,'#f7efdb')})],
['o2-.05',(t,u)=>push(u,930,440,1.6,()=>{burn(t);craS(t)},.05)],
['drop',(t,u)=>cam(820,540,1.12+(u>.55?.0:0),()=>{burn(t,1);craS(t,{near:0,far:0})})],
['r2-.1',(t,u)=>push(u,560,540,1.42,()=>{burn(t,1);craS(t)})],
['debt',(t,u)=>push(u,960,540,1.05,()=>{rays(t,'#e8b45a','#a3621f');cast(['cra',960,1030,{s:.86,near:[230,640,-20,()=>D('flr',-150,-160,.42)],far:[740,640,-20,()=>D('flr2',-130,-160,.42)]}]);for(let i=0;i<2;i++)flame([612,1240][i],[505,505][i],.5,t,i);const k=BK(t,A_('n4')+1.4,6);words('-50%',960,200,130,k,{c:'#ffe08a'})})],
['n5',(t,u)=>{const br=t>A_('n5')+2.5;push(u,960,540,1.12,()=>{D('sky');D('street2');folk(t,['cor','own']);cast(['jy',620,1000,{s:.68,far:[790,800,20],near:br?[270,650,-10]:undefined,look:[1300,500],mod:q=>{if(br){q.ms=.6;q.lid=.9}}}],['cra',1290,1000,{s:.7,f:1,far:[790,800,20],look:[620,500]}]);const y=790;line(()=>{c.moveTo(800,800);c.quadraticCurveTo(960,850,1080,800)},13,INK);line(()=>{c.moveTo(800,800);c.quadraticCurveTo(960,850,1080,800)},7,'#a9ada6');if(t>A_('n5')+1.3)at(800,300,()=>{shape(()=>c.roundRect(-250,-70,500,140,20),'#f7efdb',7);words(br?'MONEY: 0':'MONEY: -8,000,000',0,4,br?70:50,1,{ne:1,c:'#a3242c'})},0,BK(t,A_('n5')+1.3,7))})}],
['table',(t,u)=>push(u,900,560,1.18,()=>seat(t,[CAE({far:u<.6?[760,760,10]:undefined}),['cra',1000,960,{s:.62,f:1,far:0}]]))],
['trum',(t,u)=>{const h=horn3(t);cam(1090,520+h*8,1.35,()=>{seat(t,[CAE({look:[1390,340]}),['cra',1000,960,{s:.62,f:1,far:0,look:u<.9?[1390,340]:[1390,340],mod:q=>{q.hy-=h*20}}]]);for(let i=0;i<3;i++){const a=t-M.trum-[0,.42,.84][i];if(a>0&&a<.8)at(1330-a*260-i*20,330-a*120-i*30,()=>{al(1-a,()=>{shape(()=>c.ellipse(0,0,22,16,-.4,0,7),'#e3b740',6);line(()=>{c.moveTo(18,-6);c.lineTo(18,-74);c.lineTo(48,-58)},8)})},Math.sin(a*8)*.2)}})}],
['climb-.02',(t,u)=>{const k=cl(u/.75),x=mix(1000,WX,IO(k)),y=mix(960,560,IO(k))-Math.sin(k*3.14)*190,z=u>.72;push(u,1100,500,1.3,()=>{const I=()=>per('cra',t,{x,y,s:.6,r:k*60,f:0,far:[850,560,-10],near:[250,560,-10],look:[1800,300]});room(t,()=>{if(z&&u>.72&&u<.95)at(WX,WY+200*(u-.72)*4,()=>{})});cast(CAE({look:[1390,360]}));if(k<.75)I();else if(k<1){c.save();c.beginPath();c.rect(1210,170,360,322);c.clip();I();c.restore()}tab(t);if(z)grip(t);if(u>.7)puff(WX,470,(u-.7)/.5,1.2)})}],
['j1-.1',(t,u)=>push(u,980,500,1.45,()=>{seat(t,[CAE({look:[1390,440]})],{w:()=>t>A_('r4')-.25&&crW(t,WX,{dy:(1-BK(t,A_('r4')-.25,6))*260})});grip(t)})],
['pom',(t,u)=>push(u,960,540,1.1,()=>{rays(t,'#c98ad0','#54246b');for(const [x,f] of [[130,0],[1790,1]])at(x,420+Math.sin(t*10)*4,()=>D('trumpetI',-160,-50,1),f?.35:-.35,f?-1:1,1);cast(['pom',960,1030,{s:.92,far:u>1.5?[770,560,-20]:undefined}])},.06)],
['n7+.4',(t,u)=>push(u,1000,540,1.06,()=>{D('sky');at(1200,470,()=>D('isle',0,0,1.4));sea(t,640);for(let i=0;i<4;i++){const x=1900-i*230+u*220,k=u>.7+i*.25;at(x,700+i%2*50,()=>D('shipR',-215,-180,.62),k?Math.min(.5,(u-.7-i*.25)):0)}at(0,Math.sin(t*2)*6,()=>{cast(['pom',500,960,{s:.86,near:0,far:[mix(820,900,.5+.5*Math.sin(t*9)),700,-10,()=>D('broomI',-30,60,1.25)]}])})})],
['sit',(t,u)=>push(u,900,560,1.24,()=>{seat(t,[CAE(),POM()]);grip(t)})],
['q1-.08',(t,u)=>push(u,1080,510,1.7,()=>{seat(t,[CAE(),POM()]);grip(t)},.05)],
['p1-.3',(t,u)=>push(u,930,540,1.35,()=>{seat(t,[CAE(),POM()]);grip(t)})],
['hand',(t,u)=>push(u,1230,480,1.6,()=>{seat(t,[CAE(),POM({look:[WX,450]})],{w:()=>crW(t,WX,{dy:190-150*(1-lev('r5',t)*.2)})});grip(t)},.02)],
['j3-.1',(t,u)=>push(u,740,520,1.5,()=>{seat(t,[CAE(),POM()]);grip(t)})],
['roll',(t,u)=>{const k=ease(t,M.roll+.55,.6),g=t>M.roll+1.3;push(u,1190,520,1.6,()=>{const down=ease(t,M.roll+1.35,.25);seat(t,[CAE({look:[WX,450]}),POM({look:[WX,460],f:u<.35?1:0,near:k<1?0:undefined,far:g?undefined:0,...(g?{}:{fw:[mix(1200,WX+34,k),mix(740,WY-24,k),20,()=>D('bread',-60,-70,.62)]})})],{nb:1});if(!g)grip(t);else{grip(t,{r:0});at(WX+40,WY-10+down*0,()=>D('bread',-50,-40,.55))}})}],
['r6-.1',(t,u)=>push(u,1190,500,1.7,()=>{seat(t,[CAE(),POM({look:[WX,440]})],{nb:1,w:()=>crW(t,WX,{dy:(1-BK(t,A_('r6')-.05,5))*150+40})});grip(t);D('bread',WX-10,WY-50,.55)},.05)]
]);
FA=[[M.climb,20],[M.drop+.2,12]];
go();
})()
