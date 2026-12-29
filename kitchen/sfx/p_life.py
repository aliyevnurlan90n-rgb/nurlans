s=open('sfx/life.js').read()
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
R("face=function(f,X,Y){face0(f,X,Y);","""// extra faces: huh = one brow up, gog = both eyes far too big, grit = teeth, side = looks away and says nothing
const XF={huh:(X,Y)=>{dot(X-25,Y+1);dot(X+24,Y-1);ink(`M${X-42},${Y-15} L${X-13},${Y-12}`,4.6,K,{taper:1});ink(`M${X+9},${Y-33} Q${X+25},${Y-49} ${X+40},${Y-32}`,4.6,K,{taper:1});ink(`M${X-12},${Y+33} Q${X+2},${Y+27} ${X+8},${Y+30} T${X+24},${Y+24}`,3.2,K,{taper:1})},
 gog:(X,Y)=>{for(const q of[-1,1]){const x=X+q*26+2;sh(el(x,Y-6,25,q>0?27:29),'#fffefb',{e:5,b:3,s:'rgba(120,90,80,.35)',w:2.8});c.fillStyle='#0c0908';c.fill(E(x+(LOOK>4?8:LOOK<-4?-8:2),Y-4,5,5.4))}ink(`M${X-9},${Y+36} L${X+17},${Y+35}`,3.4,K,{taper:1})},
 grit:(X,Y)=>{dot(X-24,Y+1);dot(X+23,Y-1);ink(`M${X-46},${Y-24} Q${X-28},${Y-19} ${X-9},${Y-9}`,6.2,K,{taper:1});ink(`M${X+42},${Y-28} Q${X+26},${Y-22} ${X+11},${Y-11}`,6.2,K,{taper:1});sh(`M${X-24},${Y+28} C${X-6},${Y+22} ${X+18},${Y+20} ${X+32},${Y+24} C${X+36},${Y+38} ${X+32},${Y+48} ${X+28},${Y+50} C${X+8},${Y+48} ${X-8},${Y+50} ${X-22},${Y+53} C${X-30},${Y+44} ${X-28},${Y+34} ${X-24},${Y+28}Z`,'#fffaf2',{e:0,w:2.8,in:()=>{for(let i=-2;i<4;i++)ink(`M${X+i*10},${Y+18} l1,40`,1.4,'rgba(60,30,25,.7)');ink(`M${X-30},${Y+39} L${X+36},${Y+36}`,1.6,'rgba(60,30,25,.7)')}})}};
face=function(f,X,Y){if(XF[f]){XF[f](X+LOOK,Y);return}face0(f,X,Y);""")
R("// the camera breathes","""// ---------- arms that do something: talking hands, crossed arms, nervous hands ----------
const AR=[58,118],AL=[-56,120],G1={rest:[[84,142,86,172,70,196],[-76,148,-78,178,-60,204]],hang:[[72,146,70,184,58,208],[-68,150,-70,186,-56,210]],
 hands:[[94,146,126,150,150,122],[-88,150,-90,176,-66,192]],hands2:[[92,150,122,150,146,132],[-92,150,-122,150,-146,130]],
 point:[[94,116,132,106,172,96],[-98,142,-92,172,-62,186]],up:[[104,122,128,84,124,24],[-98,142,-92,172,-62,186]],
 shrug:[[96,158,136,150,146,96],[-94,158,-136,150,-146,94]],hip:[[104,130,96,164,66,178],[-98,142,-92,172,-62,186]],
 cross:[[84,160,30,186,-36,152],[-82,164,-20,188,44,146]],chin:[[104,162,104,120,54,92],[-78,166,-10,184,62,152]],
 both:[[118,112,146,60,128,-14],[-116,112,-146,60,-128,-14]],fist:[[104,132,122,102,104,58],[-98,142,-92,172,-62,186]],
 wring:[[88,158,60,176,8,166],[-84,160,-52,180,-2,170]],mouth:[[112,130,104,74,42,50],[-78,166,-10,184,62,152]],belly:[[92,152,66,186,12,180],[-88,154,-58,190,-6,186]]};
const IDL={'':['rest','hip','rest','cross','rest'],smile:['rest','hip','rest','hang'],smug:['hip','cross','chin'],flat:['cross','hip','rest','cross'],worry:['wring','mouth','wring'],sad:['hang'],angry:['cross','fist','hip'],grit:['fist','hip'],shock:['both'],gog:['hang'],laugh:['belly','belly','hands2'],shut:['hang'],bliss:['hang','belly'],huh:['chin','hip','shrug']};
const TLK={q:['hands','shrug','hands2'],x:['point','up','both','fist'],n:['hands','rest','hands2','point','hands','up','rest'],a:['point','fist','hip'],w:['wring','hands2','wring','shrug'],s:['hang','hands','hang']};
const SPN={'':1.15,smile:1.2,smug:1.5,flat:1.9,worry:1.1,sad:3,angry:1.0};
let TKF=null,ARMS=0;const armIn=arm;
talk=(f=>(t,id)=>{const g=LN[id];if(g&&t>=g.a-.05&&t<=g.b+.05)TKF=[t,id];return f(t,id)})(talk);
const mix6=(A,B,u)=>A.map((v,i)=>v+(B[i]-v)*u);
const armL=(S,q,w=7.4)=>{const[x1,y1,x2,y2,x3,y3]=q,n=20;c.strokeStyle='#1b1a22';c.lineCap='round';let X=S[0],Y=S[1];for(let i=1;i<=n;i++){const u=i/n,v=1-u,x=v*v*v*S[0]+3*v*v*u*x1+3*v*u*u*x2+u*u*u*x3,y=v*v*v*S[1]+3*v*v*u*y1+3*v*u*u*y2+u*u*u*y3;c.lineWidth=w*(.82+.24*Math.sin(u*3.1+.5));c.beginPath();c.moveTo(X,Y);c.lineTo(x,y);c.stroke();X=x;Y=y}};
// which pose now, from the words and the face; always the same for the same moment
const gest=(o,f,tk,q,x)=>{let L,s,t0=0,n;if(o.g){L=[o.g];s=9;n=0;t0=0}else if(tk&&LN[tk[1]]){const g=LN[tk[1]],w=g.x;t0=g.a-.1;L=TLK[f==='sad'?'s':f==='worry'?'w':f==='angry'||f==='grit'?'a':/\\?/.test(w)?'q':/!/.test(w)?'x':'n'];s=SPN[f]||1.2;n=Math.floor(q*2.1)}else{L=IDL[f]||IDL[''];s=(f==='worry'?2.6:f==='laugh'?1.6:4.1)+(q%1);t0=-q*1.7;n=0}
 const p=(TT-t0)/s,i=Math.floor(p),u=o.g?1:ease(cl((p-i)*s/.22)),at=j=>j<0&&tk?G1.rest:G1[L[((j+n)%L.length+L.length)%L.length]],A=at(i-1),B=at(i),nm=L[((i+n)%L.length+L.length)%L.length];
 return[0,1].map(z=>{const m=mix6(A[z],B[z],u),sg=z?-1:1,k=nm==='both'?9:nm==='wring'?4:nm==='belly'?5:nm==='fist'?6:tk?5:1.6,h=nm==='both'?15:nm==='wring'?9:nm==='belly'?12:nm==='fist'?13:tk?8.5:1.9;m[5]+=k*Math.sin(TT*h+q+z*(nm==='both'?1.6:.4));m[4]+=sg*k*.4*Math.sin(TT*h*.8+q*2);m[3]+=k*.5*Math.sin(TT*h+q);return m})};
const armOK=(kind,o)=>{if(o.up||o.point||o.hold||o.thumb||o.wave||o.let||o.bag||o.pr||o.noarm)return 0;const w=kind==='man'?o.w:kind;if(w==='gi')return o.gun===0?1:0;if(w==='farmer')return o.nb?1:0;if(w==='china'||w==='mongol')return 0;return 1};
// a face change moves the whole body: a small squash, a jump when shocked
pose=(p0=>(t,L)=>{const p=p0(t,L);let a=null,b=null;for(const q of L){if(q[0]<=t){b=a;a=q}else break}if(a&&b&&p&&a[1]&&b[1]&&a[1].f!==undefined&&a[1].f!==b[1].f){const d=t-a[0];if(d<.55)return{...p,jp:[a[1].f,d]}}return p})(pose);
// the hen has opinions
henAt=(h0=>(x,y,k,l,t,mv,peck)=>{h0(x,y,k,l,t,mv,peck);const j=mv?5*Math.abs(Math.sin(t*14)):0,r=mv?.06*Math.sin(t*14):peck?.35*Math.max(0,Math.sin(t*9)):0;c.save();c.translate(x,y-j);c.rotate(r);c.scale(l?-k:k,k);c.translate(0,-68);const bl=(t%2.7)<.1;if(bl)ink('M33,-43 q9,6 19,0',3.4,K,{taper:1});else{for(const[a,b,z]of[[53,-46,10],[40,-44,12.5]]){c.fillStyle='#fffefb';c.strokeStyle=K;c.lineWidth=2.4;const p=E(a,b,z,z*1.05);c.fill(p);c.stroke(p);const g=mv?t*9:Math.floor(t*.8)*2.4;c.fillStyle='#0c0908';c.fill(E(a+Math.cos(g)*z*.42,b+Math.sin(g)*z*.38,z*.33,z*.36))}}c.restore()})(henAt);
// the camera breathes""")
R("ns,still,mid,br:_b,...r}=a;","ns,still,mid,br:_b,jp,g:gs,...r}=a;const tk=TKF&&Math.abs(TKF[0]-TT)<.2?TKF:null;TKF=null;")
R(" // eyes: hold, dart, hold"," const AO=k>.42&&!CALM&&armOK(kind,o)&&!(o.hip&&!tk&&!gs);if(jp){const[jf,d]=jp,e=Math.exp(-d*9);if(jf==='shock'||jf==='gog'){hy-=0;y-=46*k*Math.max(0,Math.sin(Math.min(1,d/.24)*3.1416));sq-=.07*e}else sq+=.055*Math.sin(d*24)*e}\n // eyes: hold, dart, hold")
R("bid=bk0+'b';","bid=bk0+(AO?'n':'')+'b';")
R("BROW=B&&p==='h'?1:0;KIND","BROW=B&&p==='h'?1:0;ARMS=AO&&p==='b';KIND")
R("BL=0;BROW=0})};","BL=0;BROW=0;ARMS=0})};")
R("put(mk(hid,'h'));c.restore()};","put(mk(hid,'h'));c.rotate(0);if(AO){c.translate(0,230);c.translate(0,-230);c.rotate(-ht);c.translate(0,-hy-62);c.translate(0,0);const A=gest({g:gs},f||'',tk,q,x);armL(AL,A[1]);armL(AR,A[0])}c.restore()};")
open('sfx/life.js','w').write(s)
