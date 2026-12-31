(()=>{// 15 The favor
useP('jc ant bru cas own far sho cor co1 co2 se2 sen boy por');small();useS('sky isle hills mount ground stad rail awn diad villa villaE chair table table1 dish0 dish1 dish2 bread cup temple street2 door plinB senat note');statue('anc','se2','#b8ab94','proud');
CP={j1:[960,985],u4:[960,985]};TG=[[A_('n2')+1.7,B_('n2'),'MARK ANTONY','CONSUL. ALSO: A GOOD FRIEND',80,80]];
const cw=['own','cor','far','sho','boy','por'];
const crowd=(t,m)=>{// m: 'clap' three people, 'cheer', ''
 for(let r=0;r<2;r++)for(let i=0;i<7;i++){const id=r*7+i,n=cw[(i+r*2)%6],ch=m==='cheer',cl3=m==='clap'&&(id===8||id===10||id===12),x=150+i*270+(r?0:130),y=(r?1040:900)-(ch?Math.abs(Math.sin(t*9+id*1.7))*46:0);const k=.5+.5*Math.sin(t*13+id);per(n,t,{x,y,s:r?.56:.46,off:id*.7,mute:1,look:m==='clap'&&id===12?FLY(t):[960,200],near:ch?[230,430+Math.sin(t*18+id)*40,-20]:cl3?[mix(690,760,k),640,10]:0,far:ch?[730,430+Math.cos(t*18+id)*40,-20]:cl3?[mix(860,775,k),630,10]:0,nt:cl3?1:0,mod:q=>{if(ch){q.ms=1;q.mo=.7;q.lid=.1;q.bt=-.4}else if(cl3&&id===12){q.bt=1;q.lid=.4}else{q.lid=.95;q.ms=-.4}}})}};
const FLY=t=>[1450+Math.sin(t*7)*60+Math.sin(t*3.1)*50,560+Math.cos(t*9)*44];
const fly=(t,esc=0)=>{const [x,y]=FLY(t);at(x+esc*500,y-esc*600,()=>{shape(()=>c.ellipse(-8,-11,12,6,-.6+Math.sin(t*70)*.5,0,7),'#dfe8ee',3);shape(()=>c.ellipse(8,-11,12,6,.6-Math.sin(t*70)*.5,0,7),'#dfe8ee',3);shape(()=>c.ellipse(0,0,10,8,0,0,7),'#1a120c',0)},0,1.7)};
const stage=(t,L)=>{D('sky');D('stad',0,-40);D('awn');cast(...L);D('rail')};
const off=(t,k,o={})=>stage(t,[['jc',1290,985,{s:.7,f:1,near:0,...o.j}],['ant',700,985,{s:.72,near:0,far:[mix(700,900,k),mix(840,640,k),-10,()=>D('diad',-90,-36,1.0)],...o.a}]]);
const flap=(t,m)=>{D('sky');D('stadE',0,-40)};
const audience=(t,m,esc)=>{D('sky');D('stad',0,-40);crowd(t,m);if(m==='clap')fly(t,esc||0)};
const din=(t,o={})=>{land(260);D('villaE');at(700,560,()=>D('chair',-140,-60,1.05));at((o.cx??1210)+140*0,560,()=>D('chair',-140,-60,1.05));cast(['jc',620,975,{s:.72,near:0,...o.j}],['bru',1250,970,{s:.72,f:1,near:0,...o.b}]);D('table',400,790,.92);D('cup',640,730,.8);D('cup',1260,730,.8);D('dish2',880,728,.9)};
const ST=(t,o={})=>{land(400);D('temple');at(960,1010,()=>{D('plinB',-250*.72,-370*.72,.72);D('anc',0,-262,.6)});cast(['bru',470,1010,{s:.76,near:0,...o.b}],['cas',1450,1010,{s:.76,f:1,near:0,...o.c}])};
film([
[0,(t,u)=>push(u,960,540,1.1,()=>{D('sky');D('temple');const k=wk(t,1.2,1.6,1000,1900,{h:50});cast(['sen',300,1000,{s:.64,look:[1700,500],mod:q=>{q.ms=1;q.bt=-.3}}],['co1',620,1010,{s:.66,look:[1700,500],r:jolt(t,1.25,8,18,5),mute:1,far:[u>1.1?860:740,700,-10],mod:q=>{q.ms=.8}}],['se2',k.x,1000-k.h,{s:.66,r:k.go?12:0,near:[250,560,-10],far:[720,560,-10],look:[2300,500],mute:1,mod:q=>{q.bt=-1;q.lid=0;q.es=1.15}}]);at(k.x+30,1000-k.h-640,()=>D('diad',-90,-40,1.3),k.go?.2:0);if(u>1.1&&u<3.5)puff(k.x-160,990,(t*2)%1,1.6)})],
['n2',(t,u)=>push(u,960,540,1.12,()=>{const w=wk(t,A_('n2')+1.4,1.2,-150,640,{n:4});stage(t,[['jc',1290,985,{s:.7,f:1,near:0,far:0}],['ant',w.x,985-w.h,{s:.72,r:w.r,far:0,near:[330,860,30,()=>D('diad',-90,-36,1.0)]}]])},.02)],
['offer',(t,u)=>u<1.15?push(u,980,520,1.3,()=>off(t,ease(t,M.offer+.1,.3),{j:{look:[960,700]}})):push(u,1060,640,1.15,()=>audience(t,'clap'))],
['j1-.35',(t,u)=>push(u,1130,480,1.5,()=>off(t,1,{j:{far:t>A_('j1')?[800,640,-20]:0}}))],
['cheer',(t,u)=>cam(960,600+Math.sin(t*26)*3,1.08+.03*u,()=>audience(t,'cheer'))],
['a1-.1',(t,u)=>push(u,990,490,1.45,()=>off(t,mix(1,.2,ease(t,A_('a1')-.1,.3)),{a:{look:undefined}}),.02)],
['again',(t,u)=>u<1.0?push(u,980,520,1.3,()=>off(t,ease(t,M.again+.1,.25),{j:{look:[960,700]}})):push(u,1060,640,1.15,()=>audience(t,u<2.1?'clap':'',cl((u-1.75)/.5)))],
['cheer2',(t,u)=>cam(960,610+Math.sin(t*30)*5,1.2+.04*u,()=>{audience(t,'cheer');for(let i=0;i<30;i++){const a=((t*.6+i*.137)%1);at((i*197)%1920,a*1000,()=>shape(()=>c.ellipse(0,0,13,8,0,0,7),['#f3b0b8','#fff','#e3b740'][i%3],2.5),t*4+i)}})],
['test',(t,u)=>push(u,960,540,1.14,()=>{rays(t,'#c9b48a','#5a3a24');cast(['jc',960,1050,{s:.9,mod:q=>{q.kx=undefined}}]);const k=.5+.5*Math.sin(u*2.2);at(960,190+Math.sin(u*2.2)*18,()=>{D('diad',-90,-40,1.6)});words('?',1260,240,150,1,{c:'#ffe08a'})})],
['n4+2.6',(t,u)=>push(u,960,540,1.12,()=>{D('sky');D('senat');cast(['co1',960,1030,{s:.66,far:[790,620,-20],mute:1,look:[960,1100]}]);at(960,300,()=>page(0,0,900,330,0,()=>{ink('VOTE FOR CONSUL',0,-100,72,{c:'#a3242c'});ink('1. ASK CAESAR',0,0,74,{});ink('2. SEE STEP 1',0,96,74)}),0,BK(t,A_('n4')+2.7,8))})],
['din',(t,u)=>push(u,930,540,1.22,()=>din(t),.02)],
['j4-.1',(t,u)=>push(u,680,490,1.6,()=>din(t),.03)],
['u2-.25',(t,u)=>push(u,1220,490,1.7,()=>din(t),.02)],
['j5-.05',(t,u)=>push(u,930,520,1.36,()=>din(t),.02)],
['j6-.1',(t,u)=>push(u,680,490,1.6,()=>din(t),.03)],
['u4-.15',(t,u)=>push(u,1220,490,1.7,()=>din(t,{b:{look:u<.7?undefined:[1100,900]}}),.04)],
['knock',(t,u)=>push(u,1010,540,1.14,()=>{const k=ease(t,M.knock+1.5,.7);land(260);D('villaE');at(700,560,()=>D('chair',-140,-60,1.05));at(mix(1210,1000,k),560,()=>D('chair',-140,-60,1.05));const N=['co2','own','sho','por'];const P=N.map((n,i)=>[n,1640+i*70+(i%2)*40,930-i*14-(u>.4?0:0),{s:.56-.02*i,f:1,mute:1,near:0,far:u>.5?[790,640+Math.sin(t*9+i)*26,-20]:0,look:[620,560],mod:q=>{q.ms=.8;q.bt=-.4}}]).reverse();const w=wk(t,M.knock+2.2,.6,1500,1080);if(k<1)cast(...P);else cast(...P.filter(p=>p[0]!=='co2'),['co2',w.x,970-w.h,{s:.66,f:1,mute:1,near:0,mod:q=>{q.ms=1}}]);cast(['jc',620,975,{s:.72,near:0,far:k>0&&k<1?[mix(900,800,k),760,10]:undefined,look:[1500,560]}],['bru',mix(1250,1330,k),970-(k>0&&k<1?Math.sin(k*3.14)*20:0),{s:.72,f:1,near:0,far:0,look:k>.2?[1000,900]:[1750,560],mod:q=>{q.bt=-.9;q.ms=-.6}}]);D('table',400,790,.92);D('cup',640,730,.8);D('dish2',880,728,.9)},.01)],
['cas',(t,u)=>push(u,960,540,1.16,()=>{D('sky');D('street2');const n=Math.min(4,Math.floor((t-A_('n5')-1.0)/.75));cast(['cas',620,1010,{s:.76,near:0,far:[770,740+Math.sin(t*5)*14,-10],look:[1100,560]}]);['co1','se2','co2','sen'].forEach((q,i)=>{if(n>=i)per(q,t,{x:1010+i*210,y:1010-i*10,s:.66-.02*i,f:1,mute:1,off:i,look:[620,560],near:0,far:0,mod:z=>{z.bt=.8;z.lid=.9;z.ms=-.4}})});tint('#7a7090',.42)})],
['n6',(t,u)=>push(u,960,540,1.1,()=>{rays(t,'#8a7a90','#2a2030');const a=t-A_('n6');cast(['co1',420,1010,{s:.7,mute:1,look:[960,300]}],['se2',960,1010,{s:.7,mute:1,look:[1500,300]}],['co2',1500,1010,{s:.7,f:1,mute:1,look:[960,300]}]);if(a>.4)words('NO KINGS',420,250,80,BK(t,A_('n6')+.4,6));if(a>1.6)words('OWES ME MONEY',960,250,66,BK(t,A_('n6')+1.6,6),{c:'#ffe08a'});if(a>2.1)words('TOOK MY JOB',1500,250,66,BK(t,A_('n6')+2.1,6),{c:'#ffe08a'})})],
['anc',(t,u)=>push(u,960,mix(560,430,ease(t,M.anc+1.2,2.5)),mix(1.16,1.7,ease(t,M.anc+1.2,2.5)),()=>{const w=wk(t,M.anc+.2,1.1,2000,1450,{n:3});ST(t,{b:{look:u<4.4?[960,300]:undefined,far:0},c:{r:-w.r,far:0}});if(w.x>1460)POS.cas.x=w.x},0)],
['n7+4.6',(t,u)=>push(u,960,540,1.12,()=>ST(t,{b:{far:0,look:[960,300]},c:{far:0}}))],
['u5-.1',(t,u)=>push(u,600,500,1.6,()=>ST(t),.04)],
['c1-.1',(t,u)=>push(u,1330,500,1.6,()=>ST(t),.04)],
['c1+1.75',(t,u)=>push(u,500,480,mix(1.55,2.05,IO(u/4)),()=>{ST(t,{b:{near:0,far:0,look:t<M.bru+1.2?[1450,560]:[900,1000]}});tint('#6a7090',.35*IO(u/2.5))},0)]
]);
go();
})()
