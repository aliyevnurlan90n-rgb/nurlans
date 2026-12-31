(()=>{// 10 Two little dates
useP('clk jc pro sen se2 se3 pom co1 co2 oct lep dec cas');small();useS('sky isle hills mount ground villa villaE table1 calen senat temple swordI note paper pigeon tentin tent villaP');
// calendar from above. op = the fold opens
const calT=(t,op,o={})=>{box(-100,-100,2200,1300,'#7a4f2d');for(let i=0;i<9;i++)line(()=>{c.moveTo(-50,i*150-20);c.lineTo(2000,i*150-10)},5,'#5a3820');const g=op*430;const half=(f)=>{c.save();c.beginPath();if(f)c.rect(960,0,1200,1080);else c.rect(-200,0,1160,1080);c.clip();c.restore()};
 at(960-g/2,560,()=>{c.save();c.beginPath();c.rect(-700,-300,700,700);c.clip();D('calen',-585,-170,1.3);c.restore()});at(960+g/2,560,()=>{c.save();c.beginPath();c.rect(0,-300,700,700);c.clip();D('calen',-585,-170,1.3);c.restore()});
 if(op>.02){shape(()=>c.rect(960-g/2,392,g,338),'#e0cf9f',6);court(t,op)}
 if(o.f1!==0)FL(930-g/2,560,1.05,'#c0392b',t);if(o.f2!==0)FL(995+g/2,560,1.05,'#2f6f9a',t+1)};
const court=(t,op)=>at(960,728,()=>{shape(()=>c.rect(-180,-250,360,170),'#a8483a',5);for(const x of [-150,-90,90,150])shape(()=>c.rect(x-9,-240,18,160),'#efe4cb',4);shape(()=>poly([[-200,-248],[0,-330],[200,-248]]),'#e2d5b8',5);per('pro',t,{x:0,y:-8,s:.36,mute:t<A_('r1'),far:undefined});shape(()=>c.rect(-120,-62,240,62),'#94673f',5)},0,1,Math.max(.03,op));
const sit=(t,o={})=>{land(300);D('villa');cast(['clk',540,960,{s:.66,...o.k}],['jc',1230,965,{s:.7,f:1,...o.j}]);D('table1',560,760,1);at(900,800,()=>{D('calen',-250,-20,.56);if(!o.pop){FL(-4,24,.5,'#c0392b',t);FL(20,24,.5,'#2f6f9a',t+1)}if(o.pop){at(0,0,()=>court(t,o.pop),0,.62)}})};
const HN=['sen','co1','se2','oct','se3','co2','co1','cas','dec','sen','co1','se2','oct','se3','co2','co1','cas','dec'];
const house=(t,up,o={})=>{D('senat');for(let r=0;r<3;r++)for(let i=0;i<9;i++){const n=HN[(i*4+r*5)%18],x=130+i*212+(r%2)*90,y=640+r*92,h=up(r*9+i);if(o.skip&&o.skip(r*9+i))continue;per(n,t,{x,y,s:.36+r*.05,off:i*.37+r,mute:1,near:0,far:h>0?[mix(652,850,h),mix(898,150+Math.sin(t*4+i)*14,h),mix(0,-20,h)]:0,look:o.look||[960,900],clip:1030})}};
CP={r1:[960,960]};TG=[[M.rub+.3,A_('n9')+2,'THE RUBICON','JANUARY, 49 BC',80,80]];
film([
[0,(t,u)=>push(u,900,560,1.2,()=>sit(t))],
['k1+1.5',(t,u)=>cam(960,540,1.0+.03*u,()=>calT(t,0,{f2:t>A_('k1')+4.0?1:0}))],
['j1-.1',(t,u)=>push(u,1180,500,1.65,()=>sit(t),.05)],
['pop',(t,u)=>{const k=BK(t,M.pop+.25,9);cam(960,560,1.05+.25*ease(t,M.pop+.2,.5),()=>calT(t,Math.max(0,k)))}],
['snap-.25',(t,u)=>push(u,1000,540,1.5,()=>{const k=t<M.snap?1:0;sit(t,{pop:k,j:{far:t<M.snap?[760,640,-20]:[770,860,20],look:[900,760]},k:{look:[900,760]}});if(!k){puff(900,790,(t-M.snap)/.5,1.4)}},.03)],
['priv',(t,u)=>push(u,960,540,1.08,()=>{D('senat');const a=t>A_('n1')+1.5;cast(['jc',560,1010,{s:.78,look:[1350,520],mod:q=>{if(a){q.bt=-.5;q.ms=-.3}}}]);['pro','se2','se3'].forEach((n,i)=>{const k=BK(t,A_('n1')+1.5+i*.35,7);if(t>A_('n1')+1.5+i*.35)per(n,t,{x:1240+i*220,y:1000-i*16+(1-k)*300,s:.64-i*.03,f:1,look:[560,560],far:[860,620+Math.sin(t*10+i)*30,-20],mute:1,off:i})})})],
['n2',(t,u)=>push(u,960,540,1.1,()=>{rays(t,'#c9b48a','#6b4a2a');cast(['jc',960,1040,{s:.86}]);const k=.5+.32*Math.sin(u*2.4);at(960,170,()=>{shape(()=>c.roundRect(-420,-40,840,80,30),'#f7efdb',7);shape(()=>c.roundRect(-412,-32,824*k,64,24),'#e0884a',0)});words('SCARED?',960,170,56)})],
['n3',(t,u)=>push(u,960,540,1.14,()=>{D('sky');D('temple');cast(['jc',960,1000,{s:.76,near:[230,640,-10],far:[720,640,-10]}]);const b=(x,s,q,col)=>{const k=BK(t,A_('n3')+q,7);if(t>A_('n3')+q)at(x,660,()=>{shape(()=>c.roundRect(-180,-58,360,116,16),col,7);words(s,0,4,58,1,{ne:1,c:'#fff'})},0,k)};b(560,'ELECTION',1.7,'#2f6f9a');b(1360,'ARMY',2.9,'#a3242c')})],
['offer',(t,u)=>push(u,760,500,1.4,()=>{D('senat');cast(['jc',760,1010,{s:.78,far:t>A_('j2')+1.2?[810,600,-30]:undefined}],['se2',1330,1000,{s:.68,f:1}])},.04)],
['vote',(t,u)=>cam(960,600,1.4+.02*u,()=>house(t,i=>BK(t,M.vote+.05+(i*7%27)*.022,6)))],
['a1-.05',(t,u)=>push(u,1000,560,1.6,()=>{house(t,i=>1,{});cast(['sen',980,1050,{s:.72}])},.03)],
['n4+1.0',(t,u)=>push(u,960,540,1.05,()=>{D('senat');const n=Math.round(370*ease(t,A_('n4')+1.2,1.6)),m=Math.round(22*ease(t,A_('n5')+.1,.7));page(960,520,1240,700,-.01,()=>{ink('BOTH MEN STAND DOWN',0,-260,76,{c:'#a3242c'});ink('YES',-330,-120,76);words(String(n),-330,70,200,1,{c:'#7fc45a'});if(t>A_('n5')){ink('NO',330,-120,76);words(String(m),330,70,200,1,{c:'#e0604a'})}})})],
['a2-.1',(t,u)=>push(u,1000,560,1.7,()=>{house(t,i=>0,{});cast(['sen',980,1050,{s:.72}])},.03)],
['sword',(t,u)=>push(u,960,550,1.18,()=>{D('senat');const w=wk(t,M.sword-.1,1.0,-100,900),g=u>1.15;page(1660,420,240,300,.02,()=>{ink('YES',-60,-90,40);ink('370',-60,-40,54);ink('NO',60,-90,40);ink('22',60,-40,54)});cast(['pom',1340,1010,{s:.78,f:1,look:g?[1180,560]:undefined,near:0,far:g?[720,740,10,()=>D('swordI',-24,-170,.85)]:0}],['se3',w.x-230,990-w.h,{s:.66,r:w.r}],['se2',w.x,1005-w.h,{s:.68,r:w.r,far:g?undefined:[800,700,-10,()=>D('swordI',-24,-200,.85)]}])})],
['n7',(t,u)=>push(u,1180,520,1.4,()=>{D('senat');cast(['se3',670,990,{s:.66}],['se2',900,1005,{s:.68}],['pom',1340,1010,{s:.78,f:1,near:0,far:[720,740,10,()=>D('swordI',-24,-170,.85)]}])})],
['p1-.1',(t,u)=>push(u,960,520,1.32,()=>{D('sky');D('temple');cast(['se2',430,1000,{s:.6}],['pom',960,1010,{s:.8}],['sen',1500,1000,{s:.6,f:1}])},.04)],
['foot',(t,u)=>{const k=ease(t,M.foot+.05,.45);cam(1010,700,mix(1.3,1.5,k),()=>{D('sky');D('temple');stomp(t,k,960,1010,.8);D('pigeon',1290,930,.7)})}],
['rub',(t,u)=>push(u,820,580,1.14,()=>{river(t);water(t);men(t);const w=wk(t,M.rub-.3,1.3,520,900,{h:20});cast(['jc',w.x,1000-w.h,{s:.72,r:w.r}]);dark()},.02)],
['pen',(t,u)=>mcam(12.3,44.1,3.0,()=>{gmap({f:()=>{region('rome','#e3c07a',.0);region('prov','#c0392b',.0)}});const [x,y]=MP(12.15,44.15),k=ease(t,M.pen+.15,.7);const L=[[11.2,44.0],[11.7,44.05],[12.0,44.18],[12.45,44.17]];const q=L.map(a=>MP(...a));line(()=>{for(let i=0;i<=30*k;i++){const u=i/30*3,j=Math.min(2,Math.floor(u)),f=u-j;c[i?'lineTo':'moveTo'](mix(q[j][0],q[j+1][0],f),mix(q[j][1],q[j+1][1],f)+Math.sin(i)*2)}},7,'#2a6fb0');if(k>.95){words('RUBICON',x+190,y+4,36,1,{c:'#9fd3ff'})}words('CAESAR’S\nPROVINCE',...MP(8.5,45.2),34,1);if(t<A_('n11')+2.0)words('ITALY',...MP(12.5,42.9),64,BK(t,M.pen+.9,6));if(t<A_('n11')-.05){const w=ease(t,A_('n10')+.7,1.6);small1('jc',12.0-.1,mix(44.5,43.7,w),.13,{mod:q=>{q.ms=.7}})}else{small1('jc',11.9,44.45,.13);for(let i=0;i<8;i++){const [a,b]=MP(11.0+(i%4)*.18,44.75-Math.floor(i/4)*.22);sol(a,b,.07,t,i%3,1)}if(t>A_('n11')+2.0)words('CIVIL WAR',...MP(12.5,42.7),84,BK(t,A_('n11')+2.0,6),{c:'#ff8a6a'})}})],
['step',(t,u)=>{const w=wk(t,M.step+.2,.9,900,1130,{h:26,n:2});push(u,mix(900,520,ease(t,M.step+1.0,.9)),580,1.3,()=>{river(t);water(t);men(t,{look:[w.x,620]});cast(['jc',w.x,1000-w.h+(u>.8?22:0),{s:.72,r:w.r,clip:u>.75?1040:undefined,look:[1700,500]}]);if(u>.72)for(let i=0;i<7;i++){const a=(u-.72)/.6;if(a<1)shape(()=>c.arc(1130+(i-3)*46*a*1.6,960-Math.sin(a*3.14)*150*(1-Math.abs(i-3)*.25)-i%2*20,4+8*Math.sin(a*3.14),0,7),'#cfe8f2',4)}dark()},.02)}]
]);
go();
})()
