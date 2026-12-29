s=open('../open_v1/film.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# blink for everybody, by a shared clock
r("const B=p=>lay(id+p,620,620,300,565,z,()=>KIND[kind](0,0,1,{...o,p,ns:1,t:0}));","const can=k>.75&&!['shock','laugh','shut'].includes(o.f)&&!o.gl,bk=can&&(a.blink||((TT+x*.0137+(kind.length*.7))%3.3)<.10);const B=p=>{const e=p==='h'&&bk;return lay(id+p+(e?'x':''),620,620,300,565,z,()=>{BL=e?1:0;KIND[kind](0,0,1,{...o,p,ns:1,t:0});BL=0})};")
r("const KIND=","let TT=0;const wt=(id,q)=>{const l=LN[id];return l.a+(l.b-l.a)*l.x.indexOf(q)/l.x.length*.95};\nconst KIND=")
r("s[2](Math.max(s[0],t-i*.0065))","TT=t,s[2](Math.max(s[0],t-i*.0065))");r("}else s[2](t);","}else{TT=t;s[2](t)}")
r("const{k=1,l,ht=0,hy=0,rot=0,sq=0,","const{k=1,l,ht=0,hy=0,rot=0,sq=0,blink,")
# world map: bigger name for Vietnam
r("TXT('VIETNAM',WX(119),WY(8),26)","TXT('VIETNAM',WX(121),WY(13.5),40)");r("TXT('AMERICA',WX(262),WY(37),44)","TXT('AMERICA',WX(261),WY(39),44)")
# arrows in four waves, tidy first, chaos last
cut("seed=5;const ARR=","const count=",'''seed=5;const ARR=[];[[3,0,.10,18],[8,.22,.16,17],[15,.48,.16,16],[20,.70,.22,20]].forEach(([n,d0,dl,w],q)=>{for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5,ch=q===3;ARR.push({x0:WX(ch?rr(232,284):mix(236,276,u)),y0:WY(ch?rr(26,49):mix(47,33,u)),x1:WX(ch?rr(96,116):mix(108.5,107,u)),y1:WY(ch?rr(4,26):mix(20,11,u)),b:ch?rr(-.4,.42):mix(.30,-.16-.05*q,u)*(.75+.12*q),d:d0+dl*i/n,w:ch?rr(16,34):w,c:['#3f6b3a','#4d7d45','#31582f'][i%3]})}});
''' )
s=s.replace("const count=","const north0=0;const count=",1)
if "const north=" not in s: 
    v=open('../open_v1/film.js').read();i=v.index("const north=");j=v.index("const count=");s=s.replace("const north0=0;",v[i:j],1)
r("TXT('American soldiers',0,54,30,K,K,0)","TXT('American soldiers',0,56,34,K,K,0)")
# bigger sign
r("()=>sign(o.n),930,350,1,","()=>sign(o.n),945,350,1.32,")
# living room: steam, a bird at the window, a hen
r("if(o.front)o.front()}\nconst knock","if(o.farm&&!o.dead){for(let i=0;i<3;i++){const q=(TT*.45+i/3)%1;c.save();c.globalAlpha=.42*Math.sin(q*3.14);c.lineCap='round';c.lineWidth=9;c.strokeStyle='#fff';c.beginPath();const X=562+i*16,Y=716-q*90;for(let j=0;j<=6;j++)c[j?'lineTo':'moveTo'](X+7*Math.sin(j*1.1+TT*3+i),Y-j*8);c.stroke();c.restore()}}if(o.hen)o.hen();if(o.front)o.front()}\nconst henAt=(x,y,k,l,t,mv,peck)=>{c.save();c.translate(x,y-(mv?5*Math.abs(Math.sin(t*14)):0));c.rotate(mv?.06*Math.sin(t*14):peck?.35*Math.max(0,Math.sin(t*9)):0);c.scale(l?-k:k,k);c.translate(0,-68);put(lay('hen',200,190,100,100,2,hen));c.restore()};\nconst knock")
# ---- 1 map + airport
cut("shot(0,M.g1-.06","shot(M.g1-.06,M.yr4",'''const TA=wt('n1','to guard')-.12,VX=WX(108.3),VY=WY(16.2),qb=(q,a,b,m)=>(1-q)**2*a+2*q*(1-q)*m+q*q*b;
shot(0,TA,t=>{const u=ease(lin(t,.3,2.5)),f=ease(lin(t,.5,2.7)),z=mix(1.34,1.52,f)+4.2*Math.pow(lin(t,TA-.3,TA),2);const x0=WX(238),y0=WY(40),x1=VX+8,y1=VY-4,mx=(x0+x1)/2,my=-70;
 cam(z,mix(1075,mix(880,VX,lin(t,TA-.34,TA)),f),mix(400,mix(420,VY,lin(t,TA-.34,TA)),f),()=>{put(world());const v=polys(WORLD.vn,WX,WY);c.lineWidth=5+3*Math.sin(t*8);c.lineJoin='round';c.strokeStyle='#fff';c.stroke(v);c.fillStyle='#ffb52e';c.fill(v);c.lineWidth=2;c.strokeStyle=K;c.stroke(v);
 const P=q=>[qb(q,x0,x1,mx),qb(q,y0,y1,my)];arrow2(P,u,'#4d7d45',26);for(let i=0;i<5;i++){const q=cl(u*1.32-.06-i*.085,0,.95);if(q>.0){const[X,Y]=P(q);act('gi',X,Y-8-11*Math.abs(Math.sin(t*10+i)),{k:.29,l:1,z:1.4,ns:1,f:i%2?'smile':'',sk:'abcdb'[i],rot:.07*Math.sin(t*10+i)})}}
 const rg=(t*1.3)%1;c.globalAlpha=1-rg;c.lineWidth=5;c.strokeStyle='#e4572e';c.beginPath();c.ellipse(VX,VY,18+50*rg,13+36*rg,0,0,7);c.stroke();c.globalAlpha=1});
 gen(t,mix(1130,1230,f)+900*Math.pow(lin(t,TA-.3,TA),2),1395+130*(1-out(lin(t,-.1,.3)))+700*Math.pow(lin(t,TA-.3,TA),2),1.75,[[0,{f:'smug',gl:1,l:1,wave:1,ht:-.05}],[.95,{f:'smug',gl:1,l:1,hip:1,ht:.04}],[2.1,{f:'smug',gl:1,l:1,wave:1,ht:-.07}]])},0);
const GSOL=[[-245,300,'b',0],[260,330,'c',1],[-400,190,'d',0],[420,170,'a',1]];
shot(TA,M.g1-.06,t=>{const d=t-TA,u=ease(cl(d/.24));cam(mix(3.2,1.0,u)*(1+.022*d),mix(700,900,u),mix(430,600,u),()=>{put(lay('apbg',1920,1220,0,0,1.2,()=>{seed=3;c.fillStyle='#7cc3d8';c.fillRect(0,0,1920,1220);for(let i=0;i<40;i++)blur(26,()=>{c.fillStyle=i%2?'rgba(190,232,240,.22)':'rgba(50,130,165,.16)';c.fill(E(rr(900,1920),rr(0,1220),rr(80,260),rr(10,34)))});for(let i=0;i<40;i++)ink(`M${rr(1420,1880)},${rr(20,1180)} q9,-7 18,0 q9,7 18,0`,2.4,'rgba(255,255,255,.5)');const p=new Path2D('M-20,-20 L880,-20 C960,90 1010,170 1120,240 C1250,330 1290,420 1380,520 C1450,640 1440,760 1530,880 C1570,1000 1560,1120 1600,1260 L-20,1260Z');landP(p,'#f0b64a',30,5);for(let i=0;i<9;i++){const x=rr(20,460),y=rr(90,1100);leaves(x,y,54,34,10)}for(const[x,y]of[[130,250],[250,180],[90,900],[330,1090]])karst(x,y,90,90,'#8fae7a')}));
 const b=back(cl((d-.12)/.24));c.save();c.translate(860,690);c.scale(1.28*b,1.28*b);put(lay('apt',960,640,480,370,1.9,airport));c.restore();
 GSOL.forEach(([x,y,sk,l],i)=>{const a=cl((d-.32-i*.10)/.16);if(a<=0)return;const Y=690+y*1.05-(1-out(a))*260;act('gi',860+x*1.3,Y,{k:.62,l,sk,z:1.4,f:i%2?'smile':'',ht:.07*Math.sin(t*2.6+i*2),sq:.10*Math.exp(-Math.max(0,d-.5-i*.1)*12)*(a>=1?1:0)})});
 const e=back(cl((t-wt('n1','one airport')+.05)/.18));if(e>0){c.save();c.translate(870,232);c.scale(e,e);c.rotate(-.02);pr('air2',760,250,380,125,1.6,()=>sh('M-330,-92 L326,-98 L332,84 L-334,90Z','#fdfaf2',{b:7,e:10,w:5}),0,0);TXT('1 AIRPORT',0,42,122,'#a3322a',K,0);c.restore()}})},.24);
''')
r("const count=","function arrow2(P,u,col,w){if(u<=0)return;const n=30,A=[];for(let i=0;i<=n;i++)A.push(P(i/n*u));const a=Math.atan2(A[n][1]-A[n-2][1],A[n][0]-A[n-2][0]),[hx,hy]=A[n],p=new Path2D(),R1=[];A.forEach((q,i)=>{const e=A[Math.min(n,i+1)],b=A[Math.max(0,i-1)],g=Math.atan2(e[1]-b[1],e[0]-b[0]),k=w*(.35+.65*i/n)/2;p[i?'lineTo':'moveTo'](q[0]-Math.sin(g)*k,q[1]+Math.cos(g)*k);R1.unshift([q[0]+Math.sin(g)*k,q[1]-Math.cos(g)*k])});p.lineTo(hx-Math.sin(a)*w*1.15,hy+Math.cos(a)*w*1.15);p.lineTo(hx+Math.cos(a)*w*1.9,hy+Math.sin(a)*w*1.9);p.lineTo(hx+Math.sin(a)*w*1.15,hy-Math.cos(a)*w*1.15);R1.forEach(q=>p.lineTo(...q));p.closePath();c.lineJoin='round';c.lineWidth=w*.3;c.strokeStyle=K;c.stroke(p);c.fillStyle=col;c.fill(p)}\nconst count=")
# ---- 2 smug general
r("[[0,{f:'smile',gl:1,l:1,ht:-.06}],[M.g1+.62,{f:'smile',gl:1,l:1,hip:1,ht:.07}]],'g1')","[[0,{f:'smug',gl:1,l:1,wave:1,ht:-.07}],[M.g1+.6,{f:'smug',gl:1,l:1,hip:1,ht:.09}]],'g1')")
# ---- 3-5
cut("shot(M.yr4,M.r75","// 3 rooftop",'''const HIT=LN.n2.b-.32;
shot(M.yr4,M.r75,t=>{const d=t-M.yr4;const n=lin(t,M.yr4+.78,HIT);const draw=()=>{put(world());ARR.forEach(a=>arrow(a.x0,a.y0,a.x1,a.y1,a.b,out(cl((n-a.d)*7.5)),a.c,a.w))};
 if(t<M.g2-.05){const h=t-HIT,k=h>0?Math.exp(-h*9):0;cam(1.08+.05*n,960,500,draw,h>0?.006*Math.sin(h*70)*k:0);if(d<.78){c.fillStyle='#15110e';c.globalAlpha=.8;c.fillRect(0,0,W,H);c.globalAlpha=1;big(t,M.yr4,'4 YEARS LATER',190)}else{
  if(h>0){c.save();c.translate(960,800);c.globalAlpha=cl(1-h*2.4);for(let i=0;i<18;i++){const a=i*.349,r0=430+h*700,r1=r0+130;c.lineWidth=16;c.strokeStyle='#ffd23f';c.beginPath();c.moveTo(Math.cos(a)*r0*1.1,Math.sin(a)*r0*.55);c.lineTo(Math.cos(a)*r1*1.1,Math.sin(a)*r1*.55);c.stroke()}c.restore()}
  count(h>=0?543000:Math.max(3500,Math.round(mix(3500,543000,Math.pow(cl((n-.10)/.9),2.1))/100)*100),960,810,(1.62+.12*n)*(1+.22*k))}}
 else{const e=t-M.g2;cam(1.9+.03*e,WX(150),WY(30),draw);const p=[[0,{f:'worry',l:1,ht:0}],[M.g2+.55,{f:'worry',l:1,ht:.10}]],bl=(e>1.02&&e<1.11)||(e>1.2&&e<1.29);act('general',1190,1430,{k:3,ns:1,...pose(t,p),blink:bl,ht:(pose(t,p).ht||0)+talk(t,'g2')*.03,hy:-talk(t,'g2')*4});[[1950,860,640,1010,.10,54],[200,1050,1760,985,-.06,60],[1950,1090,700,900,.08,46],[1890,330,1545,560,.3,40]].forEach((a,i)=>arrow(a[0],a[1],a[2],a[3],a[4],1,['#3f6b3a','#4d7d45','#31582f'][i%3],a[5]));
  const sw=ease(cl((e-.5)/1.1)),y=455+sw*175;c.save();c.translate(1500,y);c.scale(1.35,1.35);put(lay('drop',60,90,30,40,2.4,()=>sh('M0,-32 C-14,-6 -20,6 -14,18 C-6,30 8,30 15,18 C20,6 12,-8 0,-32Z','#bfe6f5',{b:3,e:5,s:'rgba(40,110,150,.5)',w:3})));c.restore();speak(t,['g2'],510,250,[770,360],[890,450],92,.6,660)}});
''')
# ---- 6 evacuation in three beats
cut("shot(M.r75,M.zoom,","// 4 snap zoom",'''const RW=()=>lay('roofw',3500,2000,1000,150,1.0,roofWide);
const smoke=(x,y,t,s=1)=>{for(let i=0;i<9;i++){const q=(t*.10+i/9)%1;c.globalAlpha=.34*Math.sin(Math.min(1,q*1.15)*3.14);const l=lay('puff',240,240,120,120,.6,()=>blur(16,()=>{c.fillStyle='rgba(74,66,64,.9)';c.fill(E(0,0,74,66));c.fill(E(34,-20,50,46));c.fill(E(-36,12,46,40))}));c.save();c.translate(x+q*q*330*s,y-q*560*s);const k=(.5+q*1.9)*s;c.scale(k,k);c.rotate(q*2+i);put(l);c.restore()}c.globalAlpha=1};
const HX=t=>1130+9*Math.sin(t*1.7),HY=t=>372+8*Math.sin(t*2.6);
const huey=(t,dx=0,dy=0,rot=0)=>{c.save();c.translate(HX(t)+dx,HY(t)+dy);c.rotate(.025*Math.sin(t*2.1)-.02+rot);put(lay('heli',760,340,250,180,1.6,heli));act('gi',-2,40,{k:.36,l:1,gun:0,ns:1,f:'',z:1.1});act('civ',-44,42,{k:.32,l:1,ns:1,f:'sad',z:1.1,...PQ[3][1],bag:undefined});for(let i=0;i<3;i++){const a=Math.cos(t*34+i*1.05);c.fillStyle='rgba(30,28,26,.42)';c.beginPath();c.ellipse(0,-142,430*Math.abs(a)+20,7,0,0,7);c.fill()}ink('M-34,-142 L34,-142',9);c.save();c.translate(462,-120);c.rotate(t*31);c.fillStyle='rgba(30,28,26,.75)';c.fillRect(-52,-4,104,8);c.restore();c.restore()};
const sway=(t,i)=>.028*Math.sin(t*5.2+i*1.9)-.02;
const queue=(t,d)=>{for(let i=0;i<16;i++){const p=PQ[i%6],x=1010-i*92+d*42,on=x>860,u=cl((x-820)/190),y=on?858-u*346:858;if(x<1015)act(p[0],on?820+u*190+30:x,y+(on?-6*Math.abs(Math.sin(t*5+i)):0),{k:.62,ns:on,...p[1],f:p[1].f==='flat'?'sad':p[1].f,ht:sway(t,i),rot:on?0:sway(t,i)*.35})}};
const papers=(t,n,x0,x1,y0,y1,k)=>{for(let i=0;i<n;i++){const q=(t*(.34+.05*(i%4))+i*.37)%1,x=mix(x1,x0,q),y=mix(y0,y1,(i*.618)%1)+44*Math.sin(q*9+i*2);c.save();c.translate(x,y);c.rotate(t*3+i);c.scale(k,k*Math.cos(t*6+i));c.fillStyle='#f4efe2';c.fillRect(-13,-9,26,18);c.lineWidth=2.4;c.strokeStyle=K;c.strokeRect(-13,-9,26,18);c.restore()}};
const E1=wt('n3','the most'),E2=wt('n3','was leaving')-.1;
shot(M.r75,E1,t=>{const d=t-M.r75;cam(1.03+.045*d,985,515,()=>{put(RF());smoke(250,700,t);smoke(1720,660,t+3);pr('lad',330,430,240,20,1.7,ladder,1030,500,1);queue(t,d);huey(t);papers(t,7,-60,1500,560,820,.8)});const u=out(d/.15);TXT('1975',330,mix(-40,210,u),180)});
// faces: slow pan along people who wait
const FC=[['civ',{hair:'#231d1c',sk:'#d7a27b',top:'#6f93a8',f:'sad'},1.5],['civ',{long:1,hair:'#231d1c',sk:'#d7a27b',top:'#e0c27a',bag:'#8a4a2a',f:'worry'},1.5],['civ',{hair:'#231d1c',sk:'#d7a27b',top:'#c86a4a',f:'sad',lk:-10},.98],['civ',{hair:'#8b8681',top:'#7a6a58',f:'sad'},1.55],['civ',{long:1,hair:'#6b4326',top:'#b8576a',f:'worry'},1.5],['civ',{hair:'#231d1c',sk:'#8d5d40',top:'#8fa377',f:'sad'},1.55]];
shot(E1,E2,t=>{const d=t-E1;cam(2.0,mix(560,640,d/2),520,()=>{put(RF());smoke(250,700,t)},0,[-100,-100,2020,1180]);const px=-60*d;for(let i=0;i<7;i++){const p=PQ[(i+2)%6];act('civ',90+i*290+px*.6,1010,{k:1.05,...p[1],bag:undefined,f:'sad',ns:1,ht:sway(t,i+9)})}
 [[250,0],[640,1],[935,2],[1230,3],[1610,4],[2010,5]].forEach(([x,i])=>{const[kd,o,k]=FC[i],up=ease(lin(t,E1+.55+i*.16,E1+.9+i*.16));const X=x+px,Y=1290-(1.5-k)*170;if(i===1)ribbon(X-82,Y-300,150,34,'#c0504a',t,1);if(i===4)ribbon(X-86,Y-300,130,30,'#5f86a8',t,3);act(kd,X,Y,{k,ns:1,...o,ht:sway(t,i)*1.2-.10*up,hy:-3*up})});papers(t,8,-80,2000,120,900,1.7);c.fillStyle='rgba(70,60,60,.10)';c.fillRect(0,0,W,H)});
// pull back: how many are still waiting
const CROWD=[];seed=21;for(let i=0;i<20;i++)CROWD.push([-706+i*33,1562-i*35.2,.36,i]);for(let r=0;r<5;r++)for(let i=0;i<46;i++)CROWD.push([-960+i*76+rr(-14,14)+(r%2)*36,1590+r*58,.40+r*.03,i*5+r*7]);
shot(E2,M.zoom,t=>{const d=t-E2,D=M.zoom-E2,u=ease(cl((d-.1)/(D*.62))),up=Math.pow(cl((d-D*.42)/(D*.58)),1.7);cam(Math.exp(mix(Math.log(1.5),Math.log(.575),u)),mix(1090,760,u),mix(520,870,u),()=>{put(RW());smoke(-300,900,t,1.3);smoke(2060,860,t+3,1.3);
 CROWD.forEach(([x,y,k,i])=>{const p=PQ[i%6];act('civ',x,y,{k,z:.7,...p[1],bag:i%4===0?p[1].bag||'#8a4a2a':undefined,f:i%3?'sad':'worry',ns:i<20&&y<1562,l:x>1000?1:0,ht:sway(t,i)*1.5-.05})});pr('lad',330,430,240,20,1.7,ladder,1030,500,1);
 for(let i=0;i<9;i++){const p=PQ[i%6],x=890-i*92;act('civ',i===0?948:x,i===0?628:858,{k:.62,...p[1],f:'sad',ns:i===0,ht:sway(t,i)-.09*up,rot:sway(t,i)*.35})}
 huey(t,-up*420,-up*520,-.10*Math.min(1,up*3));papers(t,16,-900,2300,300,1500,1.3)},0,[-1000,-150,2500,1850])});
''')
# ---- 8 Vietnam intro
cut("shot(M.n5,M.n6","const w6=",'''shot(M.n5,M.n6,t=>{const d=t-M.n5,u=out(cl(d/.42));cam(mix(1.0,1.62,u)+.05*d,mix(960,AX(108.6),u),mix(500,AY(16.6),u),()=>{put(asia());vnp=vnp||VNP();const b=back(cl((d-.18)/.26));c.save();c.translate(AX(107),AY(16));const k=1+.10*b*(1-cl((d-.5)/.35));c.scale(k,k);c.translate(-AX(107),-AY(16));c.lineJoin='round';c.lineWidth=16*b+2;c.strokeStyle='#fff';c.stroke(vnp);c.fillStyle='#ffb52e';c.fill(vnp);c.lineWidth=4;c.strokeStyle=K;c.stroke(vnp);c.restore();
 [[103.9,21.6,'t'],[106.2,20.6,'h'],[105.6,18.9,'t'],[107.9,14.2,'t'],[106.2,10.8,'h'],[105.2,9.6,'t'],[110.6,17.6,'b'],[110.3,11.6,'b']].forEach(([lo,la,q],i)=>{const a=back(cl((d-.35-i*.06)/.2));if(a<=0)return;c.save();c.translate(AX(lo)+(q==='b'?10*Math.sin(t*1.6+i):0),AY(la)+(q==='b'?3*Math.sin(t*3+i):0));c.scale(a,a);if(q==='t')pr('mt',90,80,45,60,3,()=>leaves(0,-16,30,20,6),0,0);if(q==='h'){c.scale(.17,.17);put(lay('mh',460,320,250,240,.7,()=>hut(0,0,1)))}if(q==='b'){c.scale(.13,.13);put(lay('ship',760,720,370,540,1.4,ship))}c.restore()})},0,[0,0,1920,1220])},.2);
''')
r("cam(1.3,AX(108),AY(16.8),()=>put(asia()));[[0,w6('Beaches'),560,470,-.09],[1,w6('mountains'),1350,510,.07],[2,w6('some'),950,560,-.03]]","const e=t-M.n6;cam(1.7+.10*e,AX(108.6),AY(16.6),()=>put(asia()),0,[0,0,1920,1220]);c.fillStyle='rgba(20,40,60,.22)';c.fillRect(0,0,W,H);[[0,w6('Beaches')-.1,560,440,-.09],[1,w6('mountains'),1340,470,.07],[2,w6('some'),950,570,-.03],[3,w6('food'),430,660,.08],[4,w6('planet')-.12,1500,650,-.07]]")
r("const k=(1.32+.02*d);","const k=(i>2?1.12:1.42)*(1+.05*d);")
r("()=>card(i)));c.restore()})}","()=>card(i)));if(i===2)for(let j=0;j<3;j++){const q=(t*.6+j/3)%1;c.globalAlpha=.5*Math.sin(q*3.14);c.lineCap='round';c.lineWidth=11;c.strokeStyle='#fff';c.beginPath();for(let m=0;m<=6;m++)c[m?'lineTo':'moveTo'](-60+j*50+9*Math.sin(m+t*3+j),-30-q*70-m*10);c.stroke();c.globalAlpha=1}c.restore()})}")
# sign first, then the peaceful farmer
cut("shot(M.n7,M.knock","shot(M.knock,M.n8",'''const henP=t=>{const q=lin(t,M.n7+.2,M.knock+.36);return t<M.knock+.5?[mix(1180,820,ease(cl(q*1.35))),0]:[mix(820,-160,Math.pow(lin(t,M.knock+.75,M.n8),1.4)),1]};
const hen1=t=>()=>{const[x,run]=henP(t),st=t>M.n7+1.9;henAt(x,1012,1.0,1,t,run?t>M.knock+.75:!st,!run&&st&&t<M.knock)};
shot(M.n7,M.knock,t=>{const p=pose(t,[[0,{f:'smile',ht:-.04}],[M.n7+1.45,{f:'smile',up:1,ht:.07}],[M.n7+1.95,{f:'shut',up:1,ht:.03}]]);const u=ease(lin(t,M.n7+.75,M.n7+1.3));cam(mix(2.35,1.05,u),mix(900,880,u),mix(380,555,u),()=>roomS(t,{n:'47',farm:p,hen:hen1(t)}))});
''')
r("sw:s*.06,farm:p,front:()=>bang(t,M.knock+.12)}","sw:s*.06,farm:p,hen:hen1(t),front:()=>bang(t,M.knock+.12)}")
r("c.rotate([-.14,.1,-.05][i]);const u=back(d/.12)*1.0;","c.rotate([-.14,.1,-.05][i]);const u=back(d/.12)*1.25;")
# the sign resets when they take over
r("()=>{roomS(t,{n:'47',open:Math.min(1,op),sw:.05*Math.exp(-d*4)*Math.sin(d*18)","()=>{const z=t>M.c1b+.35;roomS(t,{n:z?'0':'47',open:Math.min(1,op),sw:.05*Math.exp(-d*4)*Math.sin(d*18)+(z?.10*Math.exp(-(t-M.c1b-.35)*5)*Math.sin((t-M.c1b)*20):0)")
r("cam(1.55+.03*d,1300,560","cam(1.5+.03*d,1330,560")
s=s.replace("roomS(t,{n:'47',open:1","roomS(t,{n:'0',open:1")
r("roomS(t,{n:'0',open:1,farm:{f:'flat',lk:o.lk??14","roomS(t,{dead:1,n:'0',open:1,farm:{f:'flat',lk:o.lk??14")
open('film.js','w').write(s)
