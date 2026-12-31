(()=>{// 16 The letter. No music, no jokes. Nothing graphic is shown
useP('jc cal dec own far sho cor se3 cas co1 co2 sen bru por se2');small();useS('sky isle hills mount ground villa villaD villaE bedI sandalP street2 senat chair note dagger table cup dish2 temple plinP');statue('pst','pom','#c9c0ae','proud');
EM.worry={...EM.worry,sw:0};CP={};TG=[[.4,4.2,'MARCH 15, 44 BC','THE IDES OF MARCH',80,80],[A_('n3')+.2,B_('n3')-.6,'DECIMUS','A FRIEND',80,80]];
const dawn=()=>tint('#d8c4c8',.45);
const bed=(t,o={})=>{land(260);D('villa');D('bedI',330,700,1.15);cast(['jc',o.jx??900,955,{s:.72,near:0,far:0,...o.j}],['cal',o.cx??1200,o.cy??985,{s:.66,f:1,near:0,far:0,...o.c}]);dawn()};
const door=(t,o={})=>{land(200);D('villaD');cast(['cal',1480,985,{s:.64,f:1,near:0,far:0,...o.c}],['jc',1130,985,{s:.72,f:1,near:0,...o.j}],['dec',o.dx??600,985-(o.dh||0),{s:.68,f:0,near:0,...o.d}]);dawn()};
const street=(t,f)=>{D('sky');D('street2');f()};
const Z=[['sen',300],['co1',470],['cas',1500],['co2',1660],['sen',1800]];
const hall=(t,o={})=>{D('senat');at(o.px??960,770,()=>{D('plinP',-250*.62,-370*.62,.62);D('pst',0,-226,.52)});if(!o.none){(o.crowd||[['co1',250,.56,0],['sen',480,.58,0],['cas',1480,.6,1],['co2',1690,.58,1]]).forEach(([n,x,s,f],i)=>per(n,t,{x,y:965+i%2*16,s,f,off:i,mute:1,near:0,far:0,look:o.cl||[960,560],mod:q=>{q.lid=.9;q.ms=-.4;q.bt=.4}}));at(1010,600,()=>D('chair',-140,-60,1.1));cast(['jc',1010,1000,{s:.74,f:1,near:0,...o.j}],['se3',o.sx??640,1005-(o.sh||0),{s:.7,near:0,...o.s}])}};
const floor=(t,z,f)=>{box(-100,-100,2200,1300,'#cfc2a4');for(let i=0;i<8;i++){line(()=>{c.moveTo(-100,i*170);c.lineTo(2020,i*170+8)},5,'#a89a7c');line(()=>{c.moveTo(i*280+(i%2)*20-60,-50);c.lineTo(i*280+(i%2)*20-90,1130)},5,'#a89a7c')}f()};
film([
[0,(t,u)=>push(u,1000,580,1.35,()=>{const k=ease(t,.7,1.4);bed(t,{jx:900,cx:1190,cy:1030,j:{look:[1190,760]},c:{look:[930,960],far:[720,mix(880,900,k),20]}});if(k<1)at(890,948,()=>D('sandalP',-62,-40,.6));else at(1010,1010,()=>D('sandalP',-62,-40,.6));at(770,1012,()=>D('sandalP',-62,-40,.6),-.1)},.015)],
['n1+2.4',(t,u)=>push(u,1040,540,1.5,()=>{bed(t,{cx:1210,c:{look:undefined}});},.012)],
['l1-.1',(t,u)=>push(u,1130,520,1.75,()=>bed(t,{cx:1210}),.02)],
['j1-.15',(t,u)=>push(u,1010,520,1.75,()=>bed(t,{cx:1210}),.02)],
['fore',(t,u)=>push(u,1050,500,1.8,()=>{const k=ease(t,M.fore+.1,.8);bed(t,{cx:mix(1210,1150,k),jx:mix(900,925,k),j:{r:4*k},c:{r:-4*k,cy:985}})},.03)],
['knock',(t,u)=>push(u,1050,540,1.6,()=>bed(t,{cx:1210,j:{look:[300,560]},c:{look:[300,560]}}),.01)],
['n3',(t,u)=>push(u,960,550,1.18,()=>door(t,{d:{far:0}}),.01)],
['j2-.1',(t,u)=>push(u,1080,520,1.5,()=>door(t))],
['d1-.1',(t,u)=>push(u,860,530,1.35,()=>door(t))],
['door',(t,u)=>push(u,820,540,1.24,()=>{const w=wk(t,M.door+.1,1.1,600,440,{n:3,h:18}),b=t>M.door+1.45;door(t,{dx:w.x,dh:w.h,d:{f:b?0:1,far:t<A_('d2')?0:undefined,look:b?undefined:[200,560]}})},.01)],
['d3-.05',(t,u)=>push(u,1130,520,1.6,()=>door(t,{dx:440}),.02)],
['d4-.05',(t,u)=>push(u,560,520,1.55,()=>door(t,{dx:440}),.03)],
['d4+2.7',(t,u)=>push(u,1240,520,1.6,()=>door(t,{dx:440,j:{look:u<.8?[440,1000]:[1480,560],f:u<.8?1:0,far:0},c:{look:[1130,560]}}),.03)],
['sandal',(t,u)=>{if(u<.95)push(u,1130,700,1.45,()=>{door(t,{dx:440,j:{far:0}});at(1010,1030,()=>D('sandalP',-64,-40,.62))});else push(u,960,700,1.45,()=>street(t,()=>{const w=wk(t,M.sandal+.9,1.2,780,1080,{n:3,h:22,lin:1});cast(['jc',w.x,960-w.h,{s:.74,r:w.r*.6,near:0,far:0}]);for(const d of [-34,42])at(w.x+d,968-w.h*(d>0?1:.3),()=>D('sandalP',-44,-28,.42))}))}],
['walk',(t,u)=>push(u,960,560,1.16,()=>street(t,()=>{const x=780+u*26;for(let i=0;i<6;i++)per(['cor','far','sho','por','cor','far'][i],t,{x:200+i*330,y:860+i%2*20,s:.44,off:i,mute:1,near:0,far:[750,560+Math.sin(t*8+i)*40,-20],look:[x,560],f:200+i*330>x,mod:q=>{q.ms=.8}});const g=ease(t,A_('n4')+2.6,.4);const w=wk(t,A_('n4')+1.5,.8,1900,1160+u*0);cast(['jc',x,1005-Math.abs(Math.sin(u*5))*12,{s:.76,near:0,far:g>=1?[740,760,10,()=>at(0,0,()=>fold(0,.75))]:0,look:g>0?[x+230,820]:[1700,500]}],['own',w.x,1005-w.h,{s:.68,f:1,mute:1,near:0,far:g<1?[800,720,0,()=>at(0,0,()=>fold(0,.8))]:0,mod:q=>{q.bt=-.9;q.es=1.1;q.lid=.1}}])}),.01)],
['n5',(t,u)=>push(u,900,540,1.35,()=>street(t,()=>{const q=[.7,1.7,2.7];let o=1,pi=-1;q.forEach((a,i)=>{if(u>a){pi=i;o=u<a+.55?0:1}});if(u<.3)o=0;for(let i=0;i<=pi;i++){const w=wk(t,A_('n5')+q[i]-.25,.35,2100,1210+i*200,{h:16});per(['sho','cor','far'][i],t,{x:w.x,y:1005,s:.66,f:1,mute:1,off:i,near:0,far:[830,700+Math.sin(t*10)*20,-10],look:[800,560],mod:z=>{z.ms=1;z.mo=.35*Math.abs(Math.sin(t*11+i))}})}cast(['jc',740,1005,{s:.76,near:0,far:[750,740,10,()=>fold(o,.85)],look:o?[950,800]:[1300,560]}])}),.01)],
['letter',(t,u)=>push(u,960,540,1.08,()=>{D('sky');D('street2');tint('#fff',.0);c.save();c.filter='none';c.restore();box(-50,-50,2100,1300,'rgba(60,40,20,.35)');const cyc=[0,1.05,2.1],i=Math.min(2,Math.floor(u/1.05)),v=u-i*1.05,op=IO((v-.05)/.3)*(1-IO((v-.68)/.2)),h=IO((v-.45)/.22);at(960,560,()=>{fold(op,3.4);line(()=>{c.moveTo(-900,800);c.quadraticCurveTo(-520,420,-250,120)},40);});const S=[[1,'#c0703a'],[-1,'#5f8f9a'],[1,'#a8683a']][i];if(h>0)line(()=>{const x=S[0]>0?2100:-200;c.moveTo(x,S[0]>0?200:300);c.quadraticCurveTo(mix(x,960,.5),420,mix(x,960+S[0]*60,h),560)},40)})],
['senate',(t,u)=>push(u,960,540,1.1,()=>{const w=wk(t,M.senate+1.2,1.5,150,640,{n:4,h:20});hall(t,{sx:w.x,sh:w.h,s:{far:0,r:w.r*.5},j:{far:[740,840,10,()=>fold(0,.7)]}})},.01)],
['a1-.2',(t,u)=>push(u,820,530,1.5,()=>hall(t,{s:{far:[800,720,-10]},j:{far:t<A_('j3')?[740,840,10,()=>fold(0,.7)]:[740,840,10,()=>fold(0,.7)]}}),.02)],
['pull',(t,u)=>push(u,840,540,1.55,()=>{const k=ease(t,A_('n7')+.7,.35);hall(t,{sx:670,s:{fw:[mix(760,880,k)-k*14,mix(800,770,k),10]},j:{far:[740,840,10,()=>fold(0,.7)],r:-3*k,sk:.03*k},cl:[960,560]})},.02)],
['n8-.1',(t,u)=>push(u,960,530,1.3,()=>{const k=ease(t,A_('n8')+.3,.7);hall(t,{sx:670,s:{fw:[866,770,10]},cl:k>.3?[960,560]:[300,560],j:{far:[740,840,10,()=>fold(0,.7)],look:[250,560]},crowd:[['co1',250+k*70,.56,0],['sen',480+k*50,.58,0],['cas',1480-k*90,.6,1],['co2',1690-k*90,.58,1]]})},.02)],
['crush',(t,u)=>push(u,960,520,1.45,()=>{D('senat');const k=ease(t,M.crush+.1,1.1),q=(x,y)=>[x+Math.sin(t*17+x)*3,y+Math.sin(t*13+x)*3];at(1010+k*170,600,()=>D('chair',-140,-60,1.1),k*.25);const L=[['co1',mix(200,560,k),940,.62,0],['co2',mix(1750,1340,k),940,.62,1],['sen',mix(300,740,k),915,.58,0],['se2',mix(1700,1180,k),915,.58,1]];for(const [n,x,y,s,f] of L)per(n,t,{x:q(x,y)[0],y:q(x,y)[1],s,f,mute:1,near:0,far:0,look:[960,560],mod:z=>{z.bt=.8;z.lid=.7;z.ms=-.7}});const hx=1090,hy=600+Math.sin(t*15)*8;cast(['jc',960,1000,{s:.74,near:0,fw:[hx+18,hy+34,-20],look:[1300,500]}],['cas',mix(1900,1330,k),1000,{s:.72,f:1,near:0,fw:[mix(1500,hx,k),mix(500,hy,k),-20],look:[960,560],mod:z=>{z.bt=1;z.lid=.4;z.ms=-.9}}]);tint('#4a4660',.35*k)},.05)],
['bk',(t,u)=>push(u,1220,490,1.7,()=>{D('senat');for(const [n,x,f] of [['co1',760,0],['co2',1650,1]])per(n,t,{x:x+Math.sin(t*9)*6,y:960,s:.62,f,mute:1,near:0,far:0,look:[900,600],mod:q=>{q.bt=.8}});cast(['bru',1250,970,{s:.72,f:1,near:0,far:[700,800,10,()=>D('dagger',-22,-150,.9)],look:[620,640]}]);tint('#4a4660',.35)},.03)],
['fall',(t,u)=>cam(960,540,1.0+.01*u,()=>floor(t,1,()=>{const k=cl(u/1.1),x=960+Math.sin(k*7)*170*(1-k),y=mix(-160,600,k*k*.4+k*.6);at(x+14,y+18+(1-k)*150,()=>al(.22,()=>box(-80,-60,170,110,'#2a1608')),.12+Math.sin(k*8)*.5*(1-k));at(x,y,()=>fold(0,1.5),.12+Math.sin(k*8)*.5*(1-k));tint('#6a6a88',.35)}))],
['n9+.3',(t,u)=>push(u,960,560,1.1,()=>{hall(t,{none:1});at(1180,985,()=>D('chair',-140,-330,1.0),1.35);tint('#5a5a80',.5)},.012)],
['n10-.1',(t,u)=>push(u,960,mix(480,420,ease(t,A_('n10'),2.4)),1.5,()=>{hall(t,{none:1});tint('#5a5a80',.5)},.015)],
['hold-.1',(t,u)=>cam(960,560,1.45+.02*u,()=>floor(t,1,()=>{at(974,636,()=>al(.22,()=>box(-105,-160,230,170,'#2a1608')),.12);at(960,620,()=>fold(0,1.5),.12);tint('#6a6a88',.4)}))]
]);
go();
})()
