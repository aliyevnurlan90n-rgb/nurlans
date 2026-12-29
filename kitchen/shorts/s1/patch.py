def r(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
s=open('mix.py').read();i=s.index("s('g_ocean_wave-1'");j=s.index("e=np.convolve(")
s=s[:i]+"""A=lambda i:L[i]['a'];Z=lambda i:L[i]['b']
s('g_ocean_wave-1',0,.12,4.4);s('g_creak1',.1,.10,.8);s('g_drum-1',0,.3);s('g_impactWood_heavy_001',.33,.5);s('f_whoosh-fast-soft',1.2,.12)
s('g_gasp-1',Z('h1a')+.0,.12,.5)
s('g_wood_chop-2',A('q1')-.03,.28);s('g_ground_slam-3',A('Q2a')+.04,.6);s('g_impactWood_heavy_003',A('Q2a')+.04,.4)
s('f_whoosh-medium-soft',A('n9')-.12,.15)
for i in range(16):s(f'g_clock_tick-{i%4+1}',A('n9')+.1+i*.19,.13,.18)
for q in(1.02,2.05):s('g_pop-1',A('n9')+q,.2)
s('g_ding-1',A('n10')+2.95,.22,1.2);s('g_water_flow-1',A('nq1')-.05,.12,1.5)
s('g_ocean_wave-2',Z('nq1'),.10,2);s('m_gong_179',Z('nq1')+.25,.16,1.6)
for i in range(5):
    for q in range(3):s(f'g_hammer-{(i+q)%5+1}',M['build']+.17+i*.30+q*.16,.24,.25)
s('g_splash-1',M['build']+.2,.12);hi=A('n11')+2.0;s('g_water_flow-1',hi,.14,1.6);s('g_bubbles-1',hi+.1,.12,1.2)
s('g_water_flow-2',A('n12')+.55,.24,2.0);s('g_impactWood_heavy_001',M['tide']+.1,.6);s('g_wood_chop-2',M['tide']+.12,.4);s('g_creak3',M['tide']+.35,.28,.9)
s('g_creak1',Z('a1')+.05,.22,.6)
s('g_drum-3',M['atk'],.5);s('g_crowd-1',M['atk']+.05,.22,1.9)
for i in range(9):s(f'g_arrow-{i%2+1}',M['atk']+.1+i*.16,.16,.5);s(f'g_impactWood_medium_00{i%5}',M['atk']+.55+i*.14,.16,.4)
s('f_celebration-confetti',M['free']+.45,.10);s('g_eat-1',Z('n14')-.55,.14,.5)
for q in(0,.24,.48):s('g_impactWood_heavy_000',M['knock']+q,.7,.25)
s('g_bookFlip1',M['flip']-.02,.4,.4);s('g_impactWood_medium_001',M['flip']+.12,.35,.3);s('f_whoosh-fast-soft',M['cta']-.05,.16)
m('Exotic Battle',0,A('q1')-.12,.075,0,.01,.12)
m('Sneaky Snitch',A('n9')-.1,A('n12')+.45,.060,0,.03,.3)
m('Exotic Battle',M['atk'],M['free']+.1,.10,6,.02,.15);m('Exotic Battle',M['free'],M['free']+1.75,.05,8.5,.1,.3);m('Digya',A('n14'),M['knock']-.02,.05,2,.1,.03)
m('Exotic Battle',M['cta'],M['end']-.02,.085,6,.04,.5)
"""+s[j:]
open('mix.py','w').write(s)

s=open('short.js').read()
# new voices: same speaking system as the film
r("const VC=document","""for(const[id,n]of Object.entries(TS.N)){const l={id,s:n.s,x:n.x,a:n.v,b:n.e,v:n.v,e:n.e};LN[id]=l;TL.L.push(l);MO[id]=n.m}
const VC=document""")
# plates never wider than the safe area
r("const w=c.measureText(s).width+(n?170:80);","const w=c.measureText(s).width+(n?170:80),q9=Math.min(1,900/w);c.scale(q9,q9);")
# 1 hook
i=s.index("const ttl=");j=s.index("\n",i)
s=s[:i]+"""const ttl=t=>{TXT('CHINA LOST TO...',520,235,112);const u=popv(t,.3,.14);if(u>0){const b=t<.75?6*Math.exp(-(t-.44)*9)*Math.sin((t-.44)*60)*(t>.44):0;c.save();c.translate(520,345+b);c.rotate(-.03);c.scale(u,u);TXT('STICKS?!',0,72,216,'#ffd91f',K,.17);c.restore()}};
const CUT1=1.22;
const shore=(t,d)=>{put(VSKY());wave(t,655,6,'#4f9fb4',1);[[900,665,.30,3],[190,672,.36,1],[545,692,.46,0]].forEach(([x,y,k,id])=>boat(x-14*d,y+5*Math.sin(t*2+x),.018*Math.sin(t*1.7+x),k,{f:'',g:'smug',id}));wave(t,725,9,'#3f8fa8',2.4);wave(t,800,10,'#2f7d99',.7);sh('M-40,905 C260,870 760,930 1120,890 L1120,1960 L-40,1960Z','#8fae5c',{b:14,e:20,w:3,br:5})};"""+s[j:]
i=s.index("[0,HK,t=>{");j=s.index("[VL.q1.a-.1,VL.o1.a-.1")
s=s[:i]+"""[0,CUT1,t=>{const z=1.0+.46*ease(lin(t,.25,1.2));c.translate(540,960);c.scale(z,z);c.translate(-mix(540,440,(z-1)/.46),-mix(960,930,(z-1)/.46));sea(t)},1500],
[CUT1,HK,t=>{const d=t-CUT1,z=1+.03*ease(lin(d,0,1.9));c.translate(540,1200);c.scale(z,z);c.translate(-540,-1200);shore(t,d);stake(1.75,815,1500,.05);act('quyen',470,1745,{k:2.5,ns:1,f:d>.7?'smug':'',up:1,lk:d>.25&&d<.7?10:0,ht:-.03})},1540],
[HK,VL.q1.a-.1,t=>{const d=t-HK,q=d>.42;shore(t,d+1.9);act('quyen',235,1690,{k:2.15,ns:1,f:'',ht:-.02,lk:q?5:0});act('quyen',775,1690,{k:2.45,l:q?1:0,off:1,ns:1,f:q?'worry':'gog',lk:q?-6:4,ht:(q?-.03:.05)+talk(srcT(t),'oq')*.05})},1540],
"""+s[j:]
# the joke
r("act('quyen',450,1700,{k:3.1,ns:1,f:'smile',up:1,","act('quyen',450,1700+0*t,{k:3.1+.05*(t-VL.q1.a),ns:1,f:'',up:1,")
i=s.index("[VL.o1.a-.1,");j=s.index("\n",i);o=s[i:j];assert "f:'flat'" in o;s=s[:i]+o.replace("f:'flat'","f:'flat',lk:d<.35?-10:d>1.35?-10:3")+s[j:]
r("f:d<.2?'flat':'gog'","f:d<.2?'flat':'shock'");i=s.index("[VL.Q2a.a-.06");j=s.index("\n",i);s=s[:i]+s[i:j].replace("f:'smug',up:1","f:'',up:1")+s[j:]
# thousand years: control switches on and off, a farmer watches
i=s.index("[VL.n9.a-.08,");j=s.index("[VL.n10.a-.05,");
s=s[:i]+"""[VL.n9.a-.08,VL.n10.a-.05,t=>{const d=t-VL.n9.a,v0=ease(lin(d,.1,.7)),o1=ease(lin(d,1.0,1.12))*(1-ease(lin(d,1.42,1.6))),o2=ease(lin(d,2.05,2.17))*(1-ease(lin(d,2.45,2.62))),of=Math.max(o1,o2),v=v0*(1-of);TALL(2.0,945,650,()=>{north(vnp,mix(AY(23.6),AY(16.2),v));TXT('CHINA',AX(110.7),AY(23.9),62);for(let i=0;i<9;i++){const q=ease(lin(d,.05+i*.04,.7+i*.04))*(1-of),r=Math.floor(i/3),j=i%3;act('china',mix(AX(106.4+j*1.5),AX(104.2+j*.95+r*.35),q),mix(AY(26.8+r*.7),AY(20.7+r*-1.35+2.0-j*.2),q)-5*Math.abs(Math.sin(t*9+i))*(q<1),{n6:i,k:.27,z:1.7,ns:1,sol:i!==4||undefined,f:of>.1?'shock':q<1?'':'smile'})}});
  act('farmer',845,1335,{cst:1,k:1.15,z:2,ns:1,nb:1,f:d<1.0?'':d<1.55?'gog':d<2.1?'worry':d<2.7?'flat':'sad',lk:-9,ht:d>2.7?.12:.03*Math.sin(t*3)});
  const Y=Math.round(d<1.0?mix(-111,40,lin(d,.15,1.0)):d<1.42?mix(40,43,lin(d,1.0,1.42)):d<2.05?mix(43,544,lin(d,1.42,2.05)):d<2.45?mix(544,602,lin(d,2.05,2.45)):mix(602,938,lin(d,2.45,3.25))),off=of>.5;c.save();c.translate(540,235);sh('M-250,-84 L248,-88 L252,82 L-252,86Z','#f3ead2',{e:0,w:5});TXT(Y<0?-Y+' BC':Y+' AD',0,36,116,'#a3322a',K,0);c.restore();c.save();c.translate(540,362);sh('M-190,-36 L188,-38 L192,36 L-191,38Z',off?'#ffb52e':'#a3322a',{e:0,w:4});TXT(off?'VIETNAM RULES':'CHINA RULES',0,16,44,off?'#2d3134':'#fff',K,0);c.restore()},1530],
"""+s[j:]
r("TXT('NGO QUYEN',0,-6,86)","TXT('NGÔ QUYỀN',0,-2,82)");r("TXT('Vietnamese commander',0,54","TXT('Vietnamese Commander',0,56")
# he watches the water; then the map, and into the river
i=s.index("[VL.nq1.a-.05,");s=s[:i]+"""[VL.nq1.a-.05,VL.nq1.b+.04,t=>{const d=t-VL.nq1.a,q=ease(lin(d,.1,1.05)),wy=mix(1010,1290,q);put(VSKY());for(const[x,w,h]of[[120,190,240],[620,150,170],[960,200,260]])karst(x,740,w,h,'#9fbab4');sh('M-40,730 C300,715 800,735 1120,722 L1120,1960 L-40,1960Z','#a98a5a',{b:8,e:12,w:2.4,br:3});for(let i=0;i<14;i++)mass(i*90-40,735,65,36,G3[i%3],10);stake(2.7,850,1640,.01);for(let i=0;i<6;i++){c.fillStyle=i%2?'#f3ead2':'#b3261e';c.fillRect(828,960+i*85,46,44);c.lineWidth=4;c.strokeStyle=K;c.strokeRect(828,960+i*85,46,44)}wave(t,wy,7,'rgba(62,143,170,.93)',1);sh('M-40,1230 C240,1200 520,1250 610,1420 C660,1560 640,1800 650,1960 L-40,1960Z','#8fae5c',{b:12,e:18,w:3,br:5});act('quyen',325,1650,{k:2.35,ns:1,f:d<.95?'':'smug',lk:d<.95?10:0,ht:d<.95?.10:-.03})},1540],
[VL.nq1.b+.04,"""+s[i+len("[VL.nq1.a-.05,"):]
r("t=>{const F=VL.nq1.b-.25,u=ease(lin(t,F,Q.build-.45))","t=>{const F=VL.nq1.b-.05,u=ease(lin(t,F,Q.build-.5)),zi=ease(lin(t,Q.build-.42,Q.build)),zz=1+3.2*zi*zi;c.translate(mix(540,359,Math.min(1,zi*2)),mix(960,755,Math.min(1,zi*2)));c.scale(zz,zz);c.translate(-mix(540,359,Math.min(1,zi*2)),-mix(960,755,Math.min(1,zi*2)))")
r("lk:8,ht:.02}","lk:t<F+.9?9:4,ht:.02}")
# trap
r("rvr=(t,wy,mid,n=5,top)=>","rvr=(t,wy,mid,n=5,top,dq)=>")
r("c.save();c.translate(x,1300);c.rotate(i%2?.03:-.04);","const hq=dq===undefined?9:dq-i*.30,up9=hq>.41?0:hq>.25?40:hq>.09?85:130;c.save();c.translate(x,1300-up9);c.rotate(i%2?.03:-.04);")
r("n=Math.min(5,Math.floor((d-.1)/.26)+1)","n=Math.min(5,Math.floor((d-.02)/.30)+1)")
r("Math.max(0,n));plate","Math.max(0,n),()=>{for(let i=0;i<5;i++)for(const q of[.09,.25,.41]){const e=d-i*.30-q;if(e>0&&e<.32)for(let j=0;j<7;j++){const a=-2.8+j*.42;c.fillStyle=j%2?'#6b4a2a':'#a7dbe6';c.beginPath();c.arc(SPX[i][0]+Math.cos(a)*(20+230*e),1262+Math.sin(a)*210*e+520*e*e,9*(1-e*2.4),0,7);c.fill()}const hx=SPX[i][0],h=d-i*.30;if(q===.09&&h>-.05&&h<.62){const sw=h<.09?mix(-1.1,0,cl((h+.05)/.14)):h<.25?-1.0*Math.abs(Math.sin((h-.09)/.16*3.1416)):h<.41?-1.0*Math.abs(Math.sin((h-.25)/.16*3.1416)):-1.2*cl((h-.41)/.2),ty=1300-370*SPX[i][1]*.99-(h>.41?0:h>.25?40:h>.09?85:130);c.save();c.translate(hx+190,ty+10);c.rotate(-sw);ink('M0,0 L-170,0',15);ink('M0,0 L-170,0',9,'#8a5b30');sh('M-215,-70 L-140,-72 L-138,6 L-216,8Z','#9b6b3a',{e:4,w:5});c.restore()}}},d);plate")
r("'LOW TIDE: HIDE SPIKES'","'LOW TIDE: PLANT THE STAKES'");r("'HIGH TIDE: SHIPS SAIL IN'","'HIGH TIDE: LURE THEM IN'");r("'THE WATER GOES OUT'","'THE TIDE GOES OUT'")
r("rvr(t,wy,()=>{boat(850+X*1.2","rvr(t,wy,()=>{const bx=mix(1000,-330,lin(t,A+.05,VL.n11.b-.45));if(bx>-300&&t<VL.n12.a){const by=wy-6+5*Math.sin(t*4);act('farmer',bx+30,by-8,{cst:1,k:.62,z:2.6,ns:1,nb:1,f:'smile',up:1,l:0,ht:.08*Math.sin(t*9)});sh(`M${bx-125},${by-42} C${bx-60},${by+26} ${bx+70},${by+26} ${bx+135},${by-46} C${bx+60},${by-16} ${bx-50},${by-14} ${bx-125},${by-42}Z`,'#8a5b30',{e:5,w:4})}boat(850+X*1.2")
r("X=(1-s)*1250","X=(1-s)*1350")
r("function tideS(wy){","function tideS(wy){c.save();c.fillStyle='#fbf7ec';c.strokeStyle=K;c.lineWidth=6;c.beginPath();c.roundRect(1006,470,34,190+0,14);c.fill();c.stroke();const gy=mix(484,640,cl((wy-HI)/(LO-HI)));c.fillStyle='#2f8fb0';c.fillRect(1010,gy,26,652-gy);c.restore();")
# captain: relaxed, left, right, down; then the stake
i=s.index("[VL.a1.a-.95,Q.atk");j=s.index("\n",i)
s=s[:i]+"""[VL.a1.a-.95,Q.atk,t=>{const d=t-VL.a1.a,q=ease(lin(d,-.3,-.05)),tn=ease(lin(t,VL.a1.b+.0,VL.a1.b+.22)),on9=t>VL.on.a-.12,jl=d<-.75?10*Math.exp(-(d+.95)*14)*Math.sin((d+.95)*60):0;c.translate(jl,-360*tn);c.fillStyle='#8fae5c';c.fillRect(-20,1900,1120,500);put(VSKY());c.fillStyle='#8fae5c';c.fillRect(-20,820,1120,1500);for(let i=0;i<14;i++)mass(i*90-40,830,70,50,G3[i%3],10);sh('M-40,1840 C300,1815 800,1850 1120,1830 L1120,2400 L-40,2400Z','#8a6a42',{b:10,e:16,w:3,br:4});stake(2.0,770,2330,.02);stake(2.0,1010,2330,-.03);
  boat(1060,1180,-.03,2.76,{f:'shock',g:d<-.72?'smile':d<-.05?'':on9?'shock':d<VL.a1.b-VL.a1.a?'worry':'gog',lk:d<-.72?0:d<-.45?12:d<-.2?-12:0,ht:d<-.3?-.02:on9?.22:.16*q+talk(srcT(t),'a1')*.05})},1500],"""+s[j:]
# victory
r("plate(t,Q.free+.3,0,'938 AD: FREE');","{const u=popv(t,Q.free+.3);if(u>0){c.save();c.translate(530,270);c.scale(u,u);TXT('938 AD',0,-20,108,'#fff',K,.17);TXT('VIETNAM IS FREE!',0,96,104,'#ffd91f',K,.17);c.restore()}}")
# farmer, knock, Again?!, 1 -> 0, tease
i=s.index("[VL.n14.a-.04,");j=s.index("[VL.h2.a-.06,");k=s.index("bangV(t,VL.h2.b+.12,300)},1545]];",j)+len("bangV(t,VL.h2.b+.12,300)},1545]];")
s=s[:i]+"""[VL.n14.a-.04,Q.cta-.02,t=>{const d=t-VL.n14.a,kn=Q.knock,s=knock(t,kn),f=t-Q.flip,fy=f<0?1:f<.1?1-f/.1:Math.min(1,(f-.1)/.1),ag=t>VL.ag.a-.06,z=1.9+.22*ease(lin(t,VL.ag.a-.25,VL.ag.a+.05));vcam(z,790,mix(540,500,(z-1.9)/.22),()=>{put(RI());c.save();c.translate(790,170);c.scale(.95,.95);c.rotate(.02+(f>0?.07*Math.exp(-f*5)*Math.sin(f*24):s*.02));put(lay('sgv'+(f<.1?1:0),330,210,165,105,3,()=>sign(f<.1?'1':'0')));if(f>0&&f<.2){c.fillStyle='#a3713c';c.fillRect(-49,14,98,65);c.fillStyle='#f3ead2';c.fillRect(-49,46-32*fy,98,64*fy)}c.restore();farmV(t,790,ag?'flat':t<kn+.1?(t>VL.n14.b-.75?'shut':'smile'):'gog',t<kn+.3?0:14,s,1.08,880,ag?talk(srcT(t),'ag')*.05:0)});bangV(t,kn,-60)},1560],
[Q.cta-.02,99,t=>{const d=t-Q.cta;vcam(1.78,mix(1000,1180,out4(cl(d/.35))),540,()=>{put(RI());c.save();c.translate(1220,250);put(lay('door',390,612,10,10,1.8,doorP));c.restore();farmV(t,1030,'flat',14,0,.82,900,0)});const u=out4(cl((d-.08)/.3));c.save();c.translate(540,mix(-500,560,u));c.rotate(-.02+.008*Math.sin(t*3));const g=1+.02*Math.sin(t*5);c.scale(g,g);c.fillStyle='#17120f';c.fillRect(-432,-249,864,498);c.drawImage(TIMG,-420,-236,840,472);c.restore();const w=popv(t,Q.cta+1.0);if(w>0){c.save();c.translate(540,175);c.scale(w,w);TXT('WATCH THE FULL',0,-20,78,'#fff',K,.2);TXT('VIETNAM WAR STORY',0,66,86,'#ffd23f',K,.2);c.restore();c.save();c.translate(900,1250+14*Math.sin(t*8));c.scale(w*1.35,w*1.35);sh('M-26,-70 L26,-70 L26,0 L64,0 L0,76 L-64,0 L-26,0Z','#ffd23f',{e:0,w:8});c.restore()}},1545]];"""+s[k:]
r("function farmV(t,x,f,lk,s,k,y)","function farmV(t,x,f,lk,s,k,y,hv=0)");r("ht:.03*Math.sin(t*1.5)+.03*s","ht:.03*Math.sin(t*1.5)+.03*s+hv")
# captions
r("h1a:'","oq:'How will we|*stop* *them?!*',on:'Oh no.',ag:'*Again?!*',h1a:'")
r("*Big* *sticks.*","*BIG* *STICKS.*");r("*Ngo* *Quyen*","*Ngô* *Quyền*")
r("*tide* *went* *out.*","*tide* *went* *out.*")
r("const capt=(t,y)=>","CT.push([Q.cta+.12,99,'And that was|just the *beginning...*'.replace('|',' ')]);const capt=(t,y)=>")
open('short.js','w').write(s)