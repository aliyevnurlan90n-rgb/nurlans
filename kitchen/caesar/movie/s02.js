(()=>{// 02 A very expensive hostage
useP('jy pi pm por sho own eng');useS('sky isle deck rope board boat lect chestO chest ship smsail cup bread hills mount ground scrollI');
const bg=(t,f,k=1)=>{D('sky',0,-60);at(300,452+Math.sin(t*1.5)*8,()=>D('isle',0,0,1.1));at(0,Math.sin(t*1.5)*10,()=>sea(t,560));at(960,640,()=>{c.translate(-960,-640);D('deck');f()},Math.sin(t*1.5)*.008*k)};
const tall=(x,y,n,cut,k=1)=>{for(let i=0;i<n;i++){const g=Math.floor(i/5),j=i%5,X=x+(g%2)*150+j*22,Y=y+Math.floor(g/2)*92;if(j<4)line(()=>{c.moveTo(X,Y);c.lineTo(X+3,Y+58)},8,'#f7efdb');else line(()=>{c.moveTo(x+(g%2)*150-12,Y+48);c.lineTo(x+(g%2)*150+80,Y+10)},8,'#f7efdb')}for(let i=0;i<cut;i++){const g=3-Math.floor(i/5),j=4-i%5,X=x+(g%2)*150+(j<4?j*22:34),Y=y+Math.floor(g/2)*92;line(()=>{c.moveTo(X-16,Y+6);c.lineTo(X+18,Y+52)},9,'#e0432f')}};
const brd=(n,cut=0)=>[150,650,-10,()=>{at(-300,-150,()=>{D('board');tall(66,40,n,cut)},-.04)}];
const JX=1370,JY=985,TIE=()=>D('rope');
const trioC=(t,o={})=>{const n=Math.floor(cl((t-A_('n2'))/(B_('n2')-A_('n2')-.6))*20),cu=t>M.count?Math.min(19,Math.floor((t-M.count-.1)*16)):0;cast(['pm',250+110*ease(t,M.count+1.1,.4),900,{s:.6,near:t>A_('m1')?[200,640,-30]:undefined}],['jy',JX,JY,{f:1,mid:TIE,near:0,far:0,look:t<M.ask?[700,500]:undefined,r:jolt(t,A_('j2'),4,20,6)}],['pi',700,995,{s:.74,near:t>M.count+1.1&&t<A_('p5')-.45?[330,900,30]:brd(n,cu),nt:1,far:t>M.count-.1&&t<A_('m1')-.2?[560+Math.sin(t*30)*10,600,-30]:undefined,...o}])};
const rows=(t,m,o={})=>{const w=['por','own','eng','sho'],X=[1010,1230,1450,1670];const mv=i=>m==='cheer'?-Math.abs(Math.sin(t*8+i*1.3))*46:0;cast(...w.map((n,i)=>[n,X[i],880+mv(i),{s:.52,f:1,look:[430,420],near:m==='cheer'?[250,520+Math.sin(t*20+i)*40,-20]:0,far:m==='cheer'?[720,520+Math.cos(t*20+i)*40,-20]:0,...(o[n]||{})}]));bench(900,800,900,70)};
const cap=(t,o={})=>{cast(['pi',1240,1060+(o.y||0),{s:.6,f:1,look:[430,420],...o}],['pm',1560,1070+(o.y||0),{s:.56,f:1,look:[430,420],...(o.m||{})}]);};
const jl=(t,x=440,o={})=>{cast(['jy',x,980,{s:.68,look:[1500,520],...o}]);D('lect',x+90,600,.98)};
const sBoat=(t,x,y,s)=>{at(x,y+Math.sin(t*3)*5,()=>{D('smsail',0,0,s)},Math.sin(t*2)*.05)};
TG=[[.3,3.2,'AEGEAN SEA','AROUND 75 BC',80,80]];CP={m1:[960,970],j6:[1130,1000],j7:[1130,1000],m2:[760,990],j8:[760,990]};
film([
[0,(t,u)=>{const [x,y]=[mix(24.2,27.5,cl(u/3.6)),mix(38.6,36.9,cl(u/3.6))],[a,b]=MP(x,y),[e,f]=MP(mix(23.6,x-1.1,cl((u-1.1)/2.3)),mix(35.9,y-.55,cl((u-1.1)/2.3)));mcam(26.6,37.7,2.9+.06*u,()=>{gmap();pin(t,.5,28.1,36.3,'RHODES','',{z:.62,dy:-124});for(let i=0;i<26;i++)if(i/26<cl(u/3.6)){const [p,q]=MP(mix(24.2,27.5,i/26),mix(38.6,36.9,i/26));c.fillStyle='#fff';c.beginPath();c.arc(p,q,3.5,0,7);c.fill()}at(a,b,()=>D('smsail',-136,-170,.42),Math.sin(t*4)*.06);if(u>1.2)at(e,f,()=>{D('ship',-960*.12,-800*.12,.12);words('PIRATES',0,-100,30,BK(t,1.5,7),{c:'#ffd95e'})},Math.sin(t*3)*.05)})}],
['n2',(t,u)=>cam(mix(860,960,ease(t,A_('n2'),3)),560,1.24-.13*ease(t,A_('n2'),3),()=>bg(t,()=>trioC(t)))],
['ask',(t,u)=>push(u,700,480,1.65,()=>bg(t,()=>trioC(t)),.05)],
['j1-.12',(t,u)=>push(u,1290,470,1.9,()=>bg(t,()=>trioC(t)),.08)],
['p2-.05',(t,u)=>push(u,1000,560,1.12,()=>bg(t,()=>trioC(t)))],
['j2-.08',(t,u)=>cam(1290,470,1.75+.5*K(t,A_('j2')-.02,4),()=>bg(t,()=>trioC(t)))],
['p3-.35',(t,u)=>push(u,820,520,1.38,()=>bg(t,()=>trioC(t)))],
['p4',(t,u)=>push(u,1000,555,1.14,()=>bg(t,()=>trioC(t)),.015)],
['j5-.05',(t,u)=>push(u,1240,480,1.7,()=>bg(t,()=>trioC(t)),.05)],
['count',(t,u)=>push(u,590,500,1.42,()=>bg(t,()=>trioC(t)),.04)],
['m1-.1',(t,u)=>push(u,350,500,1.75,()=>bg(t,()=>trioC(t)),.05)],
['p5-.42',(t,u)=>push(u,700,500,1.5,()=>bg(t,()=>trioC(t)))],
['wait',(t,u)=>{cam(960,540,1.04,()=>{D('sky');at(1200,480,()=>D('isle',0,0,1.4));sea(t,600);at(400,800+Math.sin(t*1.6)*8,()=>D('ship',-960*.42,-860*.42,.42));gull(t,4,900,170);const x=900+u*170,y=790+Math.sin(t*4)*6;D('boat',x-190,y-90,.9);per('own',t,{x:x+20,y:y+60,s:.42,clip:1000,near:[260+Math.sin(t*7)*60,820,0],far:[700+Math.sin(t*7)*60,820,0]});D('boat',x-190,y-90,.9)})}],
['n4-.05',(t,u)=>push(u,820,540,1.16,()=>bg(t,()=>{const w=mix(330,760,.5-.5*Math.cos(u*1.3)),f=Math.sin(u*1.3)<0;cast(['pm',1130,950,{s:.6,f:1,look:[w,500]}],['pi',1420,990,{s:.7,f:1,look:[w,500]}],['jy',w,985-Math.abs(Math.sin(u*7))*14,{s:.68,f,r:Math.sin(u*7)*2.5,far:[770,560+Math.sin(t*9)*60,-30],near:[330,640,10,()=>D('scrollI',-100,-40,.8)],nt:1}])}))],
['n5-.1',(t,u)=>push(u,980,560,1.05,()=>bg(t,()=>{rows(t,'');cap(t);jl(t,440,{far:[800,520+Math.sin(t*8)*40,-30]})}))],
['boat',(t,u)=>{if(u<.95)push(u,1290,560,2.0,()=>bg(t,()=>{rows(t,'');cap(t,{look:[1800,700]})}));else cam(1180,560,1.25+.2*IO((u-1.2)/.6),()=>{D('sky');sea(t,560);at(0,60,()=>{shape(()=>c.rect(-100,770,1000,60),'#94673f',6);shape(()=>c.rect(-100,830,1000,400),'#7a4f2d',6);for(const x of [430,700]){line(()=>{c.moveTo(x,-200);c.lineTo(x,400);c.quadraticCurveTo(x+20,480+Math.sin(t*2)*10,x+Math.sin(t*2)*16,560)},10,'#a98350')}});const x=1290+u*40,y=700+Math.sin(t*4)*6;per('por',t,{x:x-10,y:y+90,s:.4,f:1,clip:1000,near:[260+Math.sin(t*9)*60,820,0],far:[700+Math.sin(t*9)*60,820,0],st:{},look:[700,500]});D('boat',x-190,y-20,.75)})}],
['lect',(t,u)=>push(u,560,500,1.42,()=>bg(t,()=>{jl(t);cap(t)}),.05)],
['cheer',(t,u)=>{const hug=u>.45;cam(1080,570+Math.sin(t*20)*3,1.12+.03*u,()=>bg(t,()=>{rows(t,'cheer');jl(t,360,{far:[760,620,-10]});cast(['pi',1330,1060-Math.abs(Math.sin(t*7))*20,{s:.6,near:hug?0:[300,480,-30],far:hug?[860,760,10]:[700,480,-30],r:hug?5:0,ft:2}],['pm',hug?1490:1620,1060-Math.abs(Math.sin(t*7))*20,{s:.58,f:1,r:hug?-5:0,near:hug?0:[300,480,-30],far:hug?[860,740,10]:0,ft:2}])}));if(u<.3)slam(t,M.cheer,'YAAAY!',960,190,150)}],
['hush',(t,u)=>u<A_('j7')+1.25-M.hush?push(u,560,500,1.5,()=>bg(t,()=>jl(t))):cam(1390,600,1.55,()=>bg(t,()=>{rows(t,'');const k=ease(t,B_('j7')+.5,.7);cast(['pi',1330,1060,{s:.6,near:0,far:[840,mix(700,640,k),0],look:[430,420],ft:2}],['pm',1500,1060+k*70,{s:.58,f:1,near:0,far:0,look:[430,420]}]);bench(1180,1000,640,80)}))],
['poem',(t,u)=>push(u,900,540,1.12,()=>bg(t,()=>{rows(t,'',{own:{mod:q=>{q.lid=2;q.hr=8+Math.sin(t*2)*3}}});cap(t);jl(t,440,{far:[790,470+Math.sin(t*4)*70,-40],near:[300,600,10,()=>D('scrollI',-100,-40,.8)],nt:1});}))],
['n6+2.6',(t,u)=>push(u,640,520,1.5,()=>bg(t,()=>{jl(t,440,{far:[830,690,-10],sk:-.06});cap(t)}),.06)],
['n7',(t,u)=>push(u,1330,600,1.35,()=>bg(t,()=>{rows(t,'');cap(t);const e=ease(t,A_('n7')+1.6,.4);if(e){}}),.07)],
['part',(t,u)=>push(u,1010,560,1.2,()=>bg(t,()=>{rows(t,'');cap(t);jl(t,440,{far:undefined})}),.03)],
['j8-.05',(t,u)=>push(u,520,480,1.75,()=>bg(t,()=>jl(t)),.06)],
['pay',(t,u)=>cam(960,570,1.1,()=>bg(t,()=>{for(let i=0;i<9;i++){const a=((u*2.4+i/9)%1),x=mix(260+i*20,1010,a),y=700-Math.sin(a*3.14)*330;at(x,y,()=>D(['scrollI','cup','bread','note'][i%4]==='note'?'scrollI':['scrollI','cup','bread','scrollI'][i%4],-60,-30,.7),a*7)}cast(['pm',360,960,{s:.6,near:[620+Math.sin(t*26)*90,640,-20],far:[720+Math.cos(t*26)*90,600,-20],r:Math.sin(t*22)*4}],['pi',760,990,{s:.72,near:[300+Math.sin(t*28)*90,640,-20],far:[720+Math.cos(t*28)*90,600,-20],r:Math.cos(t*20)*4}]);D('chestO',930,700,1.0);puff(1090,800,(t*3)%1,1);const k=ease(t,M.pay+1.0,.8);cast(['jy',mix(1560,1690,k),985,{s:.64,f:k<.3,far:undefined,look:k<.3?[700,500]:undefined}]);puff(700,980,(t*2.6)%1,1.6)}))]
]);
FA=[[M.pay,60],[A_('j2')-.08,5]];
go();
})()
