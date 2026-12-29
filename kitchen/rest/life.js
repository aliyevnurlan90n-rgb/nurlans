// ---------- life: small movements for every character, shared by all three parts ----------
window.ARMS_=()=>0;
let BROW=0;const face0=face;
// ---------- mouths that follow the recorded line (MO comes from sfx/mouth.py) ----------
let MTH=0,FCE=0;const ink0=ink,sh0=sh,My=d=>{const m=/^M\s*-?[\d.e-]+\s*[, ]\s*(-?[\d.e-]+)/.exec(d);return m?+m[1]:-1e9};
ink=function(d,...a){if(FCE&&My(d)>FCE+16)return;return ink0(d,...a)};sh=function(d,...a){if(FCE&&My(d)>FCE+16)return;return sh0(d,...a)};
const mouthO=(f,X,Y,m)=>{if(window.SOFT7&&TL.L.some(l=>SOFT7.includes(l.id)&&TT>=(l.v??l.a)-.02&&TT<(l.e??l.b)))m=Math.min(m,1);const x=X+4,y=Y+34,D='#5d0f1b',T='#d9596b',up=['smile','smug','laugh'].includes(f),dn=['sad','worry','angry','grit','flat'].includes(f),W=[0,11,17,23][m]*(f==='shock'||f==='gog'?.85:1),H=[0,5,13,20][m]*(f==='flat'||f==='sad'?.72:f==='shock'?1.35:1);
 const d=up?`M${x-W},${y-4} C${x-W*.4},${y-1} ${x+W*.5},${y-2} ${x+W},${y-6} C${x+W*.95},${y+H*.9} ${x+W*.4},${y+H*1.25} ${x},${y+H*1.2} C${x-W*.6},${y+H*1.15} ${x-W},${y+H*.6} ${x-W},${y-4}Z`:dn?`M${x-W},${y+H*.75} C${x-W*1.05},${y-H*.5} ${x-W*.4},${y-H*.75} ${x},${y-H*.75} C${x+W*.5},${y-H*.75} ${x+W},${y-H*.4} ${x+W},${y+H*.65} C${x+W*.4},${y+H*.95} ${x-W*.4},${y+H} ${x-W},${y+H*.75}Z`:el(x,y+H*.3,W*.8,H*.95+2);
 sh0(d,D,{e:0,w:2.8,in:()=>{if(m>1){c.fillStyle='#fffaf2';c.fillRect(x-40,y-(up?8:H+2),80,(up?6:4)+H*.32);c.fillStyle=T;c.fill(E(x+1,y+H*(up?1.12:.8),W*.62,H*.42))}}})};
const talkF=(f,X,Y,go)=>{if(!MTH)return go();FCE=f==='smug'?Y-9:Y;try{go()}finally{FCE=0}mouthO(f||'',X,Y,MTH)};
// extra faces: huh = one brow up, gog = both eyes far too big, grit = teeth, side = looks away and says nothing
const XF={huh:(X,Y)=>{dot(X-25,Y+1);dot(X+24,Y-1);ink(`M${X-42},${Y-15} L${X-13},${Y-12}`,4.6,K,{taper:1});ink(`M${X+9},${Y-33} Q${X+25},${Y-49} ${X+40},${Y-32}`,4.6,K,{taper:1});ink(`M${X-12},${Y+33} Q${X+2},${Y+27} ${X+8},${Y+30} T${X+24},${Y+24}`,3.2,K,{taper:1})},
 gog:(X,Y)=>{for(const q of[-1,1]){const x=X+q*26+2;sh(el(x,Y-6,25,q>0?27:29),'#fffefb',{e:5,b:3,s:'rgba(120,90,80,.35)',w:2.8});c.fillStyle='#0c0908';c.fill(E(x+(LOOK>4?8:LOOK<-4?-8:2),Y-4,5,5.4))}ink(`M${X-9},${Y+36} L${X+17},${Y+35}`,3.4,K,{taper:1})},
 grit:(X,Y)=>{dot(X-24,Y+1);dot(X+23,Y-1);ink(`M${X-46},${Y-24} Q${X-28},${Y-19} ${X-9},${Y-9}`,6.2,K,{taper:1});ink(`M${X+42},${Y-28} Q${X+26},${Y-22} ${X+11},${Y-11}`,6.2,K,{taper:1});sh(`M${X-24},${Y+28} C${X-6},${Y+22} ${X+18},${Y+20} ${X+32},${Y+24} C${X+36},${Y+38} ${X+32},${Y+48} ${X+28},${Y+50} C${X+8},${Y+48} ${X-8},${Y+50} ${X-22},${Y+53} C${X-30},${Y+44} ${X-28},${Y+34} ${X-24},${Y+28}Z`,'#fffaf2',{e:0,w:2.8,in:()=>{for(let i=-2;i<4;i++)ink(`M${X+i*10},${Y+18} l1,40`,1.4,'rgba(60,30,25,.7)');ink(`M${X-30},${Y+39} L${X+36},${Y+36}`,1.6,'rgba(60,30,25,.7)')}})}};
face=function(f,X,Y){talkF(f,X+LOOK,Y,()=>face1(f,X,Y))};const face1=function(f,X,Y){if(XF[f]){XF[f](X+LOOK,Y);return}face0(f,X,Y);if(!BROW||!['','smile','flat',undefined].includes(f))return;X+=LOOK;const h=f==='flat'?-40:-34;ink(`M${X-42},${Y+h+6} Q${X-27},${Y+h-8} ${X-12},${Y+h+1}`,3.6,K,{taper:1});ink(`M${X+11},${Y+h} Q${X+25},${Y+h-10} ${X+38},${Y+h+4}`,3.6,K,{taper:1})};
// people drawings are kept only while they are in use
const ACK=new Map();const keep=k=>{ACK.delete(k);ACK.set(k,1);if(ACK.size>230){let n=0;for(const q of ACK.keys()){if(n++>40)break;const L=CA[q];if(L){L.q.width=L.q.height=1;delete CA[q]}ACK.delete(q)}}};
const hsh=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%9973;return h/9973*6.283};
const HSH={};let CALM=0;
act=function(kind,x,y,a){let{k=1,l,ht=0,hy=0,rot=0,sq=0,blink,z=k>1.6?2.4:k>1?1.7:k>.55?1.1:.7,ns,still,mid,br:_b,jp,g:gs,who,...r}=a;const tk=TKF&&Math.abs(TKF[0]-TT)<.2?TKF:null;TKF=null;const o=_b===undefined?r:{...r,br:_b};
 const{f,lk,brow,...bo}=o,bk0=kind+z+JSON.stringify(bo),h=HSH[bk0]??(HSH[bk0]=hsh(kind+(bo.top||bo.col||bo.sk||'')+(bo.hair||'')+(bo.br||''))),q=h+x*.004,live=k>.4&&!still&&!CALM;
 const AO=k>.42&&!CALM&&armOK(kind,o)&&!(o.hip&&!tk&&!gs);if(jp){const[jf,d]=jp,e=Math.exp(-d*9);const an=Math.max(0,1-Math.abs(d-.04)/.05),j=Math.max(0,Math.sin(cl((d-.07)/.26)*3.1416)),ld=d>.33?Math.exp(-(d-.33)*14)*Math.cos((d-.33)*30):0;if(jf==='shock'||jf==='gog'){y-=64*Math.min(k,1.7)*j;sq+=(.13*an-.12*j+.10*ld)*Math.min(1,1.6/k);rot-=.05*j}else if(jf==='angry'||jf==='grit'){y-=20*k*j;sq+=.09*an-.05*j+.09*ld;rot+=.06*j;x+=(d<.45?3*k*Math.sin(d*70):0)}else if(jf==='laugh'||jf==='bliss'||jf==='smile'){y-=24*Math.min(k,1.6)*j;sq+=(.08*an-.07*j+.06*ld)*Math.min(1,1.4/k)}else if(jf==='sad'||jf==='worry'){sq+=.09*Math.exp(-d*5)*(d>.05);hy+=6*Math.exp(-d*6)}else{sq+=.075*Math.sin(d*24)*e;ht+=.05*Math.sin(d*20)*e}}
 // a voice starts: the speaker gives it a little push
 if(tk&&!CALM&&k>.5&&LN[tk[1]]&&f!=='sad'){const d=TT-LN[tk[1]].a+.04;if(d>0&&d<.5){y-=13*Math.min(k,1.2)*Math.max(0,Math.sin(cl(d/.2)*3.1416));sq+=.045*Math.min(1,1.1/k)*(d>.2?Math.exp(-(d-.2)*13)*Math.cos((d-.2)*30):0)}}
 // eyes: hold, dart, hold
 let L=lk,B=brow;const g=Math.sin(TT*.83+q*3)+.7*Math.sin(TT*1.37+q*5);
 if(live&&!lk&&!o.gl&&['','flat','worry','sad','smile',undefined].includes(f)&&(k>.8||f==='worry')){const w=f==='worry'?.75:1.15;L=g>w?6:g<-w?-6:0}
 if(live&&k>.8&&B===undefined&&['','smile','flat',undefined].includes(f))B=Math.sin(TT*.71+q*7)>.86?1:0;
 const can=k>.6&&!['shock','laugh','shut','bliss'].includes(f)&&!o.gl,T=TT+x*.0137+kind.length*.7,per=f==='worry'?2.1:3.3,m=(T%per+per)%per,bk=can&&!CALM&&(blink||m<.10||(f==='worry'&&m>.24&&m<.33));
 if(live&&k>.5){const n=Math.min(1,.55+.45*k);hy+=0;sq+=.0045*n*Math.sin(TT*2.3+q*4);ht+=(f==='worry'?.012*Math.sin(TT*7+q):0);if(f==='laugh'){hy-=2.5*Math.abs(Math.sin(TT*10+q));}}
 const mv=k>.4||kind==='man'?mlev(kind,k,o,tk,who):0;if(mv&&!CALM)hy-=[0,1.2,2.6,4.4][mv]*Math.min(1,k);const hid=bk0+'|'+(f||'')+'|'+(L||0)+(B?'b':'')+'m'+mv+'h'+(bk?'x':''),bid=bk0+(AO?'n':'')+'b';
 const mk=(id,p)=>{keep(id);return lay(id,620,620,300,565,z,()=>{BL=bk&&p==='h'?1:0;BROW=B&&p==='h'?1:0;MTH=p==='h'?mv:0;ARMS=AO&&p==='b';KIND[kind](0,0,1,{...o,lk:L,p,ns:1,t:0});BL=0;BROW=0;ARMS=0;MTH=0})};
 if(!ns){c.fillStyle='rgba(30,30,14,.20)';c.beginPath();c.ellipse(x-(l?-1:1)*30*k,y+2*k,120*k,11*k,0,0,7);c.fill()}
 c.save();c.translate(x,y);c.rotate(rot);c.scale(k*(l?-1:1)*(1+sq*.7),k*(1-sq));put(mk(bid,'b'));if(mid)mid();c.translate(0,-230+hy);c.rotate(ht);c.translate(0,230);put(mk(hid,'h'));if(AO){c.translate(0,-230);c.rotate(-ht);c.translate(0,230-hy-292);const A=gest({g:gs},f||'',tk,q,x);armL(AL,A[1]);armL(AR,A[0])}c.restore()};
// ---------- arms that do something: talking hands, crossed arms, nervous hands ----------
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
// who is speaking this moment, and is it this person?
const KD={F:'farmer',G:'general',C:'china',A:'china',Q:'quyen',O:'quyen'},SGK=['hair','col','sk','top','br','bald','curl','mus','mao','tie','card','w'];
const mlev=(kind,k,o,tk,who)=>{if(!window.MO)return 0;for(const l of TL.L){if(l.s==='N'||TT<(l.v??l.a)||TT>=(l.e??l.b))continue;let ok=0;if(who!==undefined)ok=who===l.s;else if(typeof WHO!=='undefined'){if(k>.8||(l.s==='LJ'||l.s==='AS')&&k>.7)for(const q of[l.s,l.s+'P',l.s+'8',l.s+'1',l.s+'T']){const w=WHO[q];if(w&&w[0]===kind&&(kind!=='general'||1)&&SGK.every(z=>w[1][z]===undefined||w[1][z]===o[z])&&!(l.s==='MR'&&o.br&&!w[1].br&&k<1.2)){ok=1;break}}}
 else if((l.s==='A'||l.s==='MA')&&k<.7&&k>.55)ok=(kind==='china'||kind==='mongol')&&!o.sol;
 else if(KD[l.s])ok=KD[l.s]===kind&&k>.8&&!o.sol&&(l.s==='O'?!!o.off:!o.off);else ok=!!(tk&&tk[1]===l.id);if(ok){const e=MO[l.id];return e?+(e[Math.floor((TT-(l.v??l.a))*12)]||0):0}}return 0};
let TKF=null,ARMS=0;window.ARMS_=()=>ARMS;
talk=(f=>(t,id)=>{const g=LN[id];if(g&&t>=g.a-.05&&t<=g.b+.05)TKF=[t,id];return f(t,id)})(talk);
const mix6=(A,B,u)=>A.map((v,i)=>v+(B[i]-v)*u);
const armL=(S,q,w=7.4)=>{const[x1,y1,x2,y2,x3,y3]=q,n=20;c.strokeStyle='#1b1a22';c.lineCap='round';let X=S[0],Y=S[1];for(let i=1;i<=n;i++){const u=i/n,v=1-u,x=v*v*v*S[0]+3*v*v*u*x1+3*v*u*u*x2+u*u*u*x3,y=v*v*v*S[1]+3*v*v*u*y1+3*v*u*u*y2+u*u*u*y3;c.lineWidth=w*(.82+.24*Math.sin(u*3.1+.5));c.beginPath();c.moveTo(X,Y);c.lineTo(x,y);c.stroke();X=x;Y=y}};
// which pose now, from the words and the face; always the same for the same moment
const gest=(o,f,tk,q,x)=>{let L,s,t0=0,n;if(o.g){L=[o.g];s=9;n=0;t0=0}else if(tk&&LN[tk[1]]){const g=LN[tk[1]],w=g.x;t0=g.a-.1;L=TLK[f==='sad'?'s':f==='worry'?'w':f==='angry'||f==='grit'?'a':/\?/.test(w)?'q':/!/.test(w)?'x':'n'];s=SPN[f]||1.2;n=Math.floor(q*2.1)}else{L=IDL[f]||IDL[''];s=(f==='worry'?2.6:f==='laugh'?1.6:4.1)+(q%1);t0=-q*1.7;n=0}
 const p=(TT-t0)/s,i=Math.floor(p),u=o.g?1:ease(cl((p-i)*s/.22)),at=j=>j<0&&tk?G1.rest:G1[L[((j+n)%L.length+L.length)%L.length]],A=at(i-1),B=at(i),nm=L[((i+n)%L.length+L.length)%L.length];
 return[0,1].map(z=>{const m=mix6(A[z],B[z],u),sg=z?-1:1,k=nm==='both'?9:nm==='wring'?4:nm==='belly'?5:nm==='fist'?6:tk?5:.5,h=nm==='both'?15:nm==='wring'?9:nm==='belly'?12:nm==='fist'?13:tk?8.5:1.9;m[5]+=k*Math.sin(TT*h+q+z*(nm==='both'?1.6:.4));m[4]+=sg*k*.4*Math.sin(TT*h*.8+q*2);m[3]+=k*.5*Math.sin(TT*h+q);return m})};
const armOK=(kind,o)=>{if(o.up||o.point||o.hold||o.thumb||o.wave||o.let||o.bag||o.pr||o.noarm)return 0;const w=kind==='man'?o.w:kind;if(w==='gi')return o.gun===0?1:0;if(w==='farmer')return o.nb?1:0;if(w==='china'||w==='mongol')return 0;return 1};
// a face change moves the whole body: a small squash, a jump when shocked
pose=(p0=>(t,L)=>{const p=p0(t,L);let a=null,b=null;for(const q of L){if(q[0]<=t){b=a;a=q}else break}if(a&&b&&p&&a[1]&&b[1]&&a[1].f!==undefined&&a[1].f!==b[1].f){const d=t-a[0];if(d<.55)return{...p,jp:[a[1].f,d]}}return p})(pose);
// the hen has opinions
henAt=(h0=>(x,y,k,l,t,mv,peck)=>{h0(x,y,k,l,t,mv,peck);const j=mv?5*Math.abs(Math.sin(t*14)):0,r=mv?.06*Math.sin(t*14):peck?.35*Math.max(0,Math.sin(t*9)):0;c.save();c.translate(x,y-j);c.rotate(r);c.scale(l?-k:k,k);c.translate(0,-68);const bl=(t%2.7)<.1;if(bl)ink('M33,-43 q9,6 19,0',3.4,K,{taper:1});else{for(const[a,b,z]of[[53,-46,10],[40,-44,12.5]]){c.fillStyle='#fffefb';c.strokeStyle=K;c.lineWidth=2.4;const p=E(a,b,z,z*1.05);c.fill(p);c.stroke(p);const g=mv?t*9:Math.floor(t*.8)*2.4;c.fillStyle='#0c0908';c.fill(E(a+Math.cos(g)*z*.42,b+Math.sin(g)*z*.38,z*.33,z*.36))}}c.restore()})(henAt);
// the camera breathes a little in every shot
let accL;const DRF=t=>{c.fillStyle=window.MG||'#2a241f';c.fillRect(0,0,1920,1080);const z=1.02+.013*Math.sin(t*.5);c.translate(960+5*Math.sin(t*.37),540+3*Math.sin(t*.43));c.scale(z,z);c.translate(-960,-540)};
const pick=t=>S.find(s=>t>=s[0]&&t<s[1])||S.reduce((p,q)=>q[0]<=t&&(!p||q[0]>=p[0])?q:p,null)||S[0];
frame=function(t){const s=pick(t),bl=s[3]&&(s[3]===1||t<s[0]+s[3]);c=main;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';if(bl){accL=accL||document.createElement('canvas');accL.width=W;accL.height=H;for(let i=0;i<5;i++){c=accL.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;DRF(t);TT=t;s[2](Math.max(s[0],t-i*.0065));main.globalAlpha=1/(i+1);main.drawImage(accL,0,0)}c=main;c.globalAlpha=1}else{TT=t;DRF(t);s[2](t)}c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;put(VIG())};
