(()=>{// 03 The second point
useP('jy pi pm of cor co1 co2 sul se2');small();useS('sky isle deck smsail lect pageT villaD villaP temple swordI note hills mount ground chair vdoor street2 paper');
const bg=(t,f)=>{D('sky',0,-60);at(300,452+Math.sin(t*1.5)*8,()=>D('isle',0,0,1.1));at(0,Math.sin(t*1.5)*10,()=>sea(t,560));if(f)f(1);at(960,640,()=>{c.translate(-960,-640);D('deck');if(f)f(2)},Math.sin(t*1.5)*.008)};
const sail=(t,x,y,s,f)=>at(x,y+Math.sin(t*2.4+x)*4,()=>D('smsail',-136*s,-190*s,s),Math.sin(t*2+x)*.04,f?-1:1,1);
const two=(t,k,o={})=>bg(t,q=>{if(q===1)k&&k();else cast(['pm',560,985,{s:.68,look:o.look}],['pi',980,1000,{s:.76,look:o.look,...o.pi}])});
const FAR=[1700,420];
const home=(t,o={})=>{const sg=t>=M.jump;land(300);D('villaD');const ju=t-M.jump;
 if(t>M.back+.0||o.cor)cast(['cor',1700,925,{s:.6,f:1,look:o.gone?[1330,300]:undefined}],['of',o.ox??560,960,{s:.66,far:o.sign?undefined:[760,700,20,paperIn('note',.8)],near:0,look:o.gone?[1500,400]:undefined,...(o.of||{})}],...(o.gone?[]:[['jy',1040,965,{s:.62,f:1,...(o.jy||{})}]]));
 else cast(['of',560,960,{s:.66,far:[760,700,20,paperIn('note',.8)],near:0}],['jy',1040,965,{s:.62,f:1}],['cor',1700,925,{s:.6,f:1}])};
const pol=(t,u)=>{const h=(a,b)=>{const L=[];for(let i=0;i<5;i++)L.push(.35+i*.42);return L.map((x,i)=>i%2===a?x:null).filter(x=>x)};const hits=[.35,.85,1.25,1.55,1.8];const sl=i=>{let v=0;for(const q of hits)if(hits.indexOf(q)%2===i)v=Math.max(v,Math.exp(-Math.abs(u-q)*11));return v};const a=u<.35?0:sl(1),b=sl(0);
 D('sky');D('temple');cast(['co1',700,1000,{s:.7,far:u<.25?[760+60*cl((t-M.slap+.6)/.5),800,20]:[mix(720,880,a),mix(820,640,a),-10],near:0,r:a*7-b*3,look:[1200,560],mod:q=>{q.hy+=b*14;if(u>.3){q.bt=1;q.lid=.3}}}],['co2',1200,1000,{s:.7,f:1,far:[mix(720,880,b),mix(820,640,b),-10],near:0,r:b*-7+a*3,look:[700,560],mod:q=>{q.hy+=a*14}}]);if(u<.4)at(960,1010,()=>D('swordI',-30,-300,.8));for(const q of hits)if(u>q&&u<q+.12)at(950,770,()=>{for(let i=0;i<8;i++)line(()=>{const e=i*.785;c.moveTo(Math.cos(e)*24,Math.sin(e)*24);c.lineTo(Math.cos(e)*60,Math.sin(e)*60)},8,'#ffe08a')})};
CP={m1:[960,980],m2:[960,980]};TG=[[M.home+.05,M.home+3.2,'ROME','A FEW YEARS EARLIER',80,80],[M.sulla+.4,M.sulla+3,'SULLA','GENERAL',80,80],[A_('c1')-.1,A_('c1')+2.6,'CORNELIA',"CAESAR'S WIFE",1240,80]];
film([
[0,(t,u)=>push(u,960,540,1.12,()=>two(t,()=>sail(t,1500+u*40,556,mix(.95,.0,cl(u/2.1))),{look:u<1.6?FAR:undefined}),.12)],
['zero+2.2',(t,u)=>push(u,1010,470,1.75,()=>two(t,null),.02)],
['m1-.3',(t,u)=>push(u,560,480,1.7,()=>two(t,()=>sail(t,700,552,.45,1),{look:t<A_('m1')+.9?FAR:undefined}),.05)],
['p1-.05',(t,u)=>push(u,900,480,1.4,()=>two(t,()=>sail(t,1390,552,.55,1),{look:[560,500]}))],
['more',(t,u)=>{const n=1+Math.floor(cl((u-.45)/.09,0,6));cam(1230,500,1.35+.05*u,()=>{two(t,()=>{for(let i=0;i<n;i++)sail(t,[1500,1360,1620,1250,1740,1430,1560][i]-u*8,[560,552,552,552,556,548,548][i],[.85,.6,.62,.5,.7,.44,.46][i],1)},{look:FAR,pi:{}})})}],
['m2-.1',(t,u)=>push(u,760,480,1.45,()=>two(t,()=>{for(let i=0;i<7;i++)sail(t,[1330,1190,1450,1230,1560,1300,700][i],[560,552,552,552,556,548,548][i],[.95,.7,.72,.6,.8,.54,.56][i],1)},{look:t>B_('m2')?FAR:undefined}))],
['lect',(t,u)=>{cam(1010,640,1.25+.05*u,()=>bg(t,q=>{if(q===2){D('lect',850,520,1.25);const k=cl((t-B_('n1')-.5)/.5);if(k>0&&k<1)at(1002,556,()=>{c.transform(1,-.17,0,1,0,0);c.scale(Math.cos(k*3.14),1);D('pageT',0,0,1.05)});}}));tint('#c9b48a',.18)}],
['fam',(t,u)=>push(u,960,520,1.06,()=>{D('sky');D('temple');for(const [x,s] of [[430,.44],[1490,.44]])at(x,960,()=>{});cast(['jy',960,1010,{s:.74,far:u>1.8?[790,560+Math.sin(t*7)*20,-30]:undefined}])},.04)],
['n3',(t,u)=>push(u,960,560,1.1,()=>{land(400);for(let i=0;i<11;i++)sol(80+i*180,860,.3,t+.25,i%3,1,{sp:1});cast(['sul',1000,1010-Math.abs(Math.sin(t*6.28))*26,{s:.76,r:3*Math.cos(t*6.28),near:[300,560,-20,()=>D('swordI',-24,-280,.85)]}]);per('jy',t,{x:330,y:1010,s:.42,look:[1000,400],near:0,far:0,st:0})},.03)],
['home',(t,u)=>push(u,860,540,1.18,()=>home(t))],
['j1-.12',(t,u)=>push(u,1010,480,1.8,()=>home(t),.1)],
['o2-.05',(t,u)=>push(u,640,480,1.55,()=>home(t),.05)],
['o3-.1',(t,u)=>push(u,640,470,1.9,()=>home(t),.05)],
['rep',(t,u)=>push(u,960,560,1.08,()=>{D('sky');D('temple');const k=BK(t,A_('n4')+2.6,8),k2=BK(t,A_('n4')+3.0,8);cast(['se2',300,990,{s:.5}],['of',1640,990,{s:.5,f:1}],['co1',700,1000+(1-k)*900,{s:.7}],['co2',1200,1000+(1-k2)*900,{s:.7,f:1}]);if(k>.9&&t<A_('n5')){words('CONSUL',700,300,60,1,{c:'#ffd95e'});words('CONSUL',1200,300,60,BK(t,A_('n4')+3.1,6),{c:'#ffd95e'})}if(t>A_('n4')+4.1&&t<A_('n5'))words('1 YEAR',950,190,70,BK(t,A_('n4')+4.1,6))})],
['slap',(t,u)=>push(u,960,520,1.35,()=>pol(t,u),.03)],
['sulla',(t,u)=>{cam(960,540,1.04,()=>{D('sky');D('temple');const w=t;for(let i=0;i<16;i++){const x=-500-i*190+u*560;if(x>-200&&x<2100)sol(x,900,.4,w+.25,i%3,1,{sp:1})}for(let i=0;i<16;i++){const x=-420-i*230+u*560;if(x>-200&&x<2100)sol(x,1040,.55,w,(i+1)%3,1,{sp:1})}const k=cl(u/2.2),X=mix(-260,1000,IO(k));cast(['sul',X,1060-(k<1?Math.abs(Math.sin(t*6.28))*26:0),{s:.72,near:[300,560,-20,()=>D('swordI',-24,-280,.85)]}])})}],
['n7',(t,u)=>push(u,960,520,1.12,()=>{D('sky');D('street2');page(940,560,560,640,-.02,()=>{ink("SULLA'S LIST",0,-250,70,{c:'#a3242c'});ink('CASH REWARD',0,270,44,{c:'#a3242c'});for(let i=0;i<8;i++)if(u>.3+i*.28)ink(['MARCUS','GAIUS','LUCIUS','TITUS','QUINTUS','SEXTUS','PUBLIUS','DECIMUS'][i],0,-170+i*52,44)});cast(['co2',430,1010,{s:.62,look:[850,500]}],['se2',1450,1010,{s:.62,f:1,look:[850,500]}])})],
['back',(t,u)=>push(u,960,540,1.08,()=>home(t))],
['o4+2.6',(t,u)=>push(u,640,470,1.75,()=>home(t),.05)],
['c1-.25',(t,u)=>push(u,1420,490,1.35,()=>home(t))],
['jump-.12',(t,u)=>{const k=cl((t-M.jump)/.38),X=mix(1040,1430,k),Y=mix(965,560,k)-Math.sin(k*3.14)*170;cam(mix(1300,1150,ease(t,M.jump+.7,.5)),510,1.42-.2*ease(t,M.jump+.7,.5),()=>{land(300);if(k>=.62&&k<1){}const J=()=>per('jy',t,{x:X,y:Y+60*k,s:mix(.62,.5,k),r:k*78,far:[900,640,-10],near:[250,600,-10],look:[1900,300]});
 if(k>=.6){c.save();c.beginPath();c.rect(1180,-200,340,680);c.clip();if(k<1)J();c.restore()}D('villaD');if(k<.6)J();else if(k<1){c.save();c.beginPath();c.rect(1190,150,325,335);c.clip();J();c.restore()}
 const g=t>M.jump+.95,sx=mix(1700,1010,ease(t,M.jump+.7,.5));cast(['cor',sx,955,{s:.62,f:1,look:g?[700,700]:[1500,300],far:g?[mix(760,800,ease(t,M.jump+1.2,.2)),730+Math.sin(t*40)*(t>M.jump+1.35&&t<M.jump+2.1?8:0),10]:undefined}],['of',600,960,{s:.66,far:[790,700,20,paperIn('note',.95,-70,-120)],near:0,look:g?[1000,500]:[1500,300]}]);if(k>=.95)puff(1400,480,(t-M.jump-.36)/.5,1.2)})}]
]);
FA=[[M.jump,12],[M.slap+.3,45]];
KX.of=[[M.jump,{es:1.25,ps:.5,lid:-.1,bt:-.8,ms:-.6,hat:0},4]];KX.cor=[[M.jump+1.0,{lid:.95,ms:.3},6]];
go();
})()
