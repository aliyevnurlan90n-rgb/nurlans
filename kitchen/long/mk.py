import json,re
s=open('../src/main.js').read()
def r(a,b,n=1):
    global s
    assert a in s,a[:70];s=s.replace(a,b,n)
r("import {VT,CUT,CAP,TALK,EV} from './t.js';","import {TL,GEO,CAP} from './data.js';")
r("import {mk,paint,person,faceOf,F0,CAST,K as INK} from './toon.js';","import {mk,paint,person,faceOf,F0,FACE as CFACE,CAST,suit,kepi_,K as INK} from './toon.js';")
s=re.sub(r"import \{tex,inst,setI,fbm,hs\} from './lib.js';","import {tex,inst,setI,fbm,hs,vn,bake,M,G,ms,box,cyl,rod,tube,R} from './lib.js';",s)
r("W=Math.round(1080*K),H=Math.round(1920*K)","W=Math.round(1920*K),H=Math.round(1080*K)")
r("cam=new T.PerspectiveCamera(40,9/16,.08,1500)","cam=new T.PerspectiveCamera(40,16/9,.08,1500)")
# actors are made when first needed; "gi#2" = second copy of "gi"
i=s.index("const act={};for(const n of NAMES)");j=s.index("let TINT=[1,1,1]")
s=s[:i]+"""const act={};const getA=n=>{if(act[n])return act[n];const cv=mk(1040,1200),pp=510,t=tex(cv),g=new T.PlaneGeometry(1040/pp,1200/pp);g.translate(0,1200/pp/2-.08,0);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:t,alphaTest:.4,alphaToCoverage:true,side:T.DoubleSide}));m.castShadow=true;s.add(m);return act[n]={m,cv,t,pp}};
"""+s[j:]
r("const a=act[n],p=pos.isVector3?pos:V(...pos);","const a=getA(n),C0=CAST[n.split('#')[0]],p=pos.isVector3?pos:V(...pos);CAST_NOW=C0.tie||null;")
r("person(c,{...CAST[n],...o})","{const q={...C0,...o};if(C0.stick){const z=.045*Math.sin(TT*1.7)+.012*Math.sin(TT*7.1),H=a=>a?.[1]?.[0]>.5;q.stk=z;if(H(q.armL))q.armL=[q.armL[0],[q.armL[1][0]+z,q.armL[1][1]]];if(H(q.armR))q.armR=[q.armR[0],[q.armR[1][0]+z,q.armR[1][1]]]}if(C0.base){const f=q.front;q.front=c=>{C0.base(c,q);f&&f(c)}}if(C0.tie&&!q.suited){const f=q.front;q.front=c=>{suit(C0.tie)(c);f&&f(c)}}person(c,q)}")
# acting clock = real seconds
i=s.index("const IT=x=>");j=s.index("const perf=");s=s[:i]+"const IT=x=>x;"+s[j:]
r("o.zap=b.nz||v<7.4?0:","o.zap=!b.z?0:")
r("const e=TALK[id];if(!e)return;const x=(TT-e[0])*30","const e=TALK[id];if(!e)return;const x=(TT-e[0])*30")
r("const RATE=1,FPS=30;","const RATE=1,FPS=30;const TALK={};for(const l of TL.L)if(l.e.length)TALK[l.id]=[l.a,l.e];")
a=s.index("const SH=[");b=s.index("SH.forEach((q,i)=>q.a=CUT[i]);");c=s.index("const col3=")
shots=("".join(open('src/'+f).read()+"\n" for f in('sets.part.js','sets2.part.js','sets3.part.js','sets4.part.js','help.part.js','shots3.part.js')))
s=s[:a]+shots+"""
const LI=Object.fromEntries(TL.L.map(l=>[l.id,l])),FIRST={};for(const[k]of TL.ch)FIRST[k+'1']=1;const PREV=Object.fromEntries(TL.L.map((l,i)=>[l.id,TL.L[i-1]]));
const SSET=new Set('a4 b6 m5 n6 d4 e5 e7 e11 g3 i8 j3 k9'.split(' '));
for(const x of X){const l=LI[x[0]],o=x[2];o.id=x[0];o.a=x[1]?l.a+x[1]*(l.b-l.a):FIRST[x[0]]?(x[0]==='h1'?0:l.a-(TL.pre[x[0][0]]||0)):Math.max(l.a-(SSET.has(PREV[x[0]].id)?.10:.34),PREV[x[0]].b+.12)}
X.sort((p,q)=>p[2].a-q[2].a);X.forEach((x,i)=>x[2].b=X[i+1]?X[i+1][2].a:TL.dur);X.forEach(x=>{const o=x[2];if(o.grp){const q=X.filter(y=>y[2].grp===o.grp);o.g0=q[0][2].a;o.gd=q[q.length-1][2].b-o.g0}});window.SHOTS=X.map(x=>[x[0],x[2].a,x[2].b]);
const shot=v=>{let k=X[0][2];for(const x of X)if(v>=x[2].a-1e-6)k=x[2];return k};
"""+s[c:]
# setup: new visibility + camera
i=s.index("function setup(v){");j=s.index(" col3(w.sky.a.value,m.sky[0])")
s=s[:i]+"""const HIDE=[...STG_H,...HE,...F4,...MG_,...CG,...BUCS,BUC,TRK,hat0,hat0.hole,nose,DNT,NTE,leafM,ropeG,bmb,...RVL,MUS,CV,...DD,fish,beam,STG,LAN,SUIT,RD_,STK_,w.plane,w.plan.m,w.clods,w.stove,w.shS,w.chS,w.faceA,w.faceB];const MAPS=[];
function setup(v){const S=shot(v);const m=MOOD[S.m];uT.value=v;S0=S.a;SD=S.b-S.a;let u=cl((v-S.a)/SD);const U=S.grp?cl((v-S.g0)/S.gd):u,t=v-(S.grp?S.g0:S.a);if(S.grp){S0=S.g0;SD=S.gd}
 for(const n in ST)ST[n].visible=false;for(const g of HIDE)g.visible=false;for(const n in RP)RP[n].visible=false;w.lid.forEach(g=>g.visible=false);for(const n in act)act[n].m.visible=false;w.P.forEach(p=>{p.intensity=0;p.color.setHex(0xffa050);p.decay=1.5});glows.forEach(g=>g.visible=false);gn=fn=pn=en=dn=rn=0;rnOn=0;drn=0;arN=0;RDT.count=0;VAL.flag.position.y=5.35;TAGS.length=0;CRV.forEach(m=>m.count=0);
 if(S.set==='sea')ST.sea.visible=true;if(S.set==='T'){ST.T.visible=true;w.faceB.visible=w.chS.visible=true;w.lid.forEach((g2,i)=>{g2.visible=true;const q=g2.userData;g2.position.set(q.x,.17,q.z+.1);g2.scale.setScalar(1.15);g2.rotation.set(0,q.r,0)})}if(S.set==='sky')ST.T.visible=false;seaM.color.setHex(m.sea||0x1c6f86);seaM.userData.wa.value=S.wa??1;
 const kk=S.trk?1-Math.pow(1-cl(u/.62),2.1):0,e0=ss(u,-.12,1.12),e_=e0,q0=S.c;const c={p:mv(q0[0],q0[3],S.trk?kk:e_),l:mv(q0[1],q0[4],S.trk?kk:e_),fov:mix(q0[2],q0[5],e_)};c.focus=S.fo||Math.hypot(...c.p.map((x,i)=>x-c.l[i]));c.ap=S.ap??(S.set==='room'||S.set==='cab'?.28:S.set==='map'?.22:.16);
"""+s[j:]
r("let{p,l,roll=0,fov=40,focus=6,ap=.5}=c;p=[...p];l=[...l];const sh=S.sh?S.sh(v):0;","let{p,l,roll=0,fov=40,focus=6,ap=.5}=c;p=[...p];l=[...l];const sh=(S.sh||0)+(S.sh2&&u>S.sh2+.03?.05*Math.max(0,1-(u-S.sh2-.03)*9):0)+(S.sh3?.03*Math.max(0,Math.sin(v*2.1)-.6)*2.5:0);")
r("w.skyM.position.copy(cam.position);","w.skyM.position.copy(cam.position);const fzT=S.frz?S.a+Math.min(t,1.5):v;")
r(" S.act(v);"," {const k0=TT;if(S.frz){TT=fzT;}S.act(U,t,SD);TT=k0}RN.count=rnOn;DRP.count=drn;DRP.instanceMatrix.needsUpdate=true;if(S.fl){const f=Math.max(0,Math.sin(v*1.7+1)*Math.sin(v*.9)-.93)*14;w.hemi.intensity+=f*2.2;w.L.intensity+=f*3}")
r("const ext=S.set==='C'?5:Math.max(7,Math.min(17,Math.abs(p[2])*1.25));","const ext={C:5,room:8,cab:6,port:5,map:11,sea:S.id[0]==='n'?16:S.id==='h4'||S.id[0]==='j'||S.id==='k1'?34:20,town:17,val:32,hill:12,sky:22}[S.set]||Math.max(8,Math.min(17,Math.abs(p[2])*1.6));")
r("w.L.target.position.set(p[0],S.set==='C'?0:Math.max(-7,Math.min(2,l[1])),S.set==='C'?0:-2);","w.L.target.position.set(...(S.set==='C'?[0,0,0]:S.set==='T'?[l[0],Math.max(-7,Math.min(2,l[1])),-2]:l));")
r("w.L.position.set(...m.sun[0]).normalize().multiplyScalar(60)","w.L.position.set(...m.sun[0]).normalize().multiplyScalar(S.set==='sea'||S.set==='val'?110:60)")
r("k.near=5;k.far=130;","k.near=2;k.far=240;")
# DoF a bit lighter
i=s.index("const PILL=");s=s[:i]+open('src/flat.part.js').read()+open('src/over.part.js').read()
open('src/main.js','w').write(s)
# data
tl=json.load(open('tl.json'));import timeline_pre as P
tl['pre']=P.PRE;geo=json.load(open('geo.json'))
from script import LINES
tl['x']=None
open('src/data.js','w').write('export const TL='+json.dumps(tl)+';export const GEO='+json.dumps(geo)+';export const CAP='+open('cap.json').read()+';')
