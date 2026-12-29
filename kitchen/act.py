import re
# ---- toon: squash/stretch, walking legs, hat lag
p='src/toon.js';s=open(p).read()
if 'sq=0' not in s:
    s=s.replace("k=1,glow=0}=o;","k=1,glow=0,sq=0,walk=null,crouch=0}=o;")
    s=s.replace("c.save();c.scale(k,k);c.rotate(lean);","c.save();c.scale(k*(1-sq*.55),k*(1+sq));c.rotate(lean);")
    s=s.replace("if(!sit){for(const q of[-1,1]){const x=q*.12+step*q;ln(c,[[q*.07,.5],[q*.095,.25],[x,.03]],.034);","if(!sit){for(const q of[-1,1]){const w=walk==null?0:Math.sin(walk+(q>0?0:3.14)),wl=walk==null?0:Math.max(0,Math.cos(walk+(q>0?0:3.14)));const x=q*(.12+crouch*.10)+step*q+w*.17;c.save();c.translate(0,wl*.09);ln(c,[[q*.07,.5-crouch*.24],[q*(.095+crouch*.2)+w*.08+.03*wl,.25-crouch*.08],[x,.03]],.034);")
    s=s.replace("c.lineTo(x+q*.1,0)},'#3b2a2c',.014)}}","c.lineTo(x+q*.1,0)},'#3b2a2c',.014);c.restore()}}")
    s=s.replace("c.translate(0,bob);behind","c.translate(0,bob-crouch*.24+(walk==null?0:Math.abs(Math.sin(walk))*.03));behind")
    open(p,'w').write(s)
s=open('src/story.part.js').read()
A='''// ---- acting: ks = [[time,{pose}],...]; poses accumulate, limbs ease with anticipation + overshoot, faces react a beat later
const NUM=['look','lookY','tilt','lean','bob','brow','crouch','hatR'];const BASE={look:0,lookY:0,tilt:0,lean:0,bob:0,brow:0,crouch:0,hatR:0,eyes:'dot',mouth:'flat',armL:DN(-1),armR:DN(1),sweat:0};
const perf=(v,sd,ks)=>{let i=0;while(i<ks.length-1&&ks[i+1][0]<=v)i++;let a={...BASE},b={...BASE};for(let j=0;j<=i;j++){if(j<i)Object.assign(a,ks[j][1]);Object.assign(b,ks[j][1])}if(i===0)a=b;const t=ks[i][0],d=v-t,k=i?back(v,t+.05,t+.40):1,ke=i?ss(v,t,t+.30):1,o={...b};
 for(const n of NUM)o[n]=mix(a[n],b[n],n==='look'||n==='lookY'?ke:k);o.armL=A2(a.armL,b.armL,k);o.armR=A2(a.armR,b.armR,k);if(i&&d<.09){o.eyes=a.eyes;o.mouth=a.mouth;o.front=a.front}
 let sq=.010*Math.sin(v*2.3+sd*2);if(i&&d<1){const big=b.big??1;sq+=big*(d<.10?-.075*Math.sin(d/.10*1.57):-.075*Math.exp(-(d-.10)*7)*Math.cos((d-.10)*19)+.0)}o.sq=sq+(b.sq||0);
 o.tilt+=.018*Math.sin(v*1.7+sd*3);o.lean+=.010*Math.sin(v*1.3+sd);o.hatR+=-.5*(o.tilt)*.3+.05*Math.sin(v*2.1+sd);
 const c=(v+sd*1.37)%2.9;if(c<.11&&o.eyes!=='happy'&&o.eyes!=='lid')o.eyes='shut';const gz=Math.floor(v*1.1+sd*.7);o.look+=.14*(h(gz+sd*9)-.5)*2;
 if(b.shake)Object.assign(o,{tilt:o.tilt+.045*b.shake*Math.sin(v*23+sd),lean:o.lean+.018*b.shake*Math.sin(v*27+sd*2)});if(b.fn)b.fn(o,v);if(o.sweat)o.sweat=v+sd*.3;return o};
const play=(n,pos,v,sd,ks,roll=0)=>show(n,pos,perf(v,sd,ks),roll);
const talk=(v,id)=>{const e=TALK[id];if(!e)return null;const j=Math.floor((v-e[0])*30);const a=e[1][j]||0;return a>.62?'scream':a>.22?'o':a>.06?'flat':null};
const lips=(o,v,id)=>{const m=talk(v,id);if(m){o.mouth=m;o.tilt+=.04*Math.sin(v*13)}};
const UPL=[[-.3,1.02],[-.30,1.36]],CROSS=s=>[[s*.34,.80],[-s*.10,.80]],HEAD=s=>[[s*.36,1.02],[s*.17,1.38]],BELLY=s=>[[s*.33,.78],[s*.06,.68]],PROUD=s=>[[s*.40,.84],[s*.20,.66]],THUMB=[[.36,.86],[.46,1.10]],SHRUG=s=>[[s*.34,.78],[s*.50,1.0]],HUG=s=>[[s*.36,.84],[s*.46,.74]];
'''
if 'const perf=' not in s: s=s.replace("const SH=[\n",A+"const SH=[\n")
def rep(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# hook
rep("  const L=v<5.55;","  if(v<8.6){const e=",'''  const FR=(k,x)=>({shake:k,sweat:1,...x});
  play('man',[-1.75,YK,-1.6],v,3,[[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.7,lookY:.6,armL:HEAD(-1),armR:PT(1)})],[1.5,FR(1,{armR:HEAD(1),look:.1})],[3.5,FR(.4,{lookY:1,mouth:'o',armL:FACE(-1),armR:FACE(1)})],[4.72,FR(1.4,{crouch:.75,eyes:'shut',mouth:'grit',armL:HEAD(-1),armR:HEAD(1)})],[5.75,{shake:0,crouch:0,eyes:'dot',mouth:'wob',lookY:.8,armL:DN(-1),armR:FACE(1)}],[6.35,{eyes:'lid',mouth:'flat',look:.9,lookY:0,armR:HIP(1),armL:HIP(-1)}]]);
  play('mom',[-1.02,YK,-1.45],v,0,[[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.5,lookY:.7,armL:UP(-1),armR:FACE(1)})],[1.9,FR(.8,{armL:FACE(-1),look:-.3,mouth:'o'})],[3.6,FR(.4,{lookY:1,armL:HUG(-1),armR:HUG(1)})],[4.80,FR(1.2,{crouch:.6,eyes:'shut',mouth:'grit'})],[5.85,{shake:0,crouch:0,eyes:'wide',mouth:'flat',lookY:.6}],[6.45,{eyes:'mad',brow:.6,look:.9,lookY:0,mouth:'flat',armL:HIP(-1),armR:HIP(1)}]]);
  play('girl',[-1.32,YK,-.62],v,1,[[0,FR(1,{eyes:'wide',mouth:'o',brow:-.7,look:.8,lookY:.4,armL:UP(-1),armR:UP(1)})],[2.2,FR(1,{mouth:'scream',look:0,lookY:.1})],[3.4,FR(.4,{lookY:1,mouth:'o',armL:FACE(-1),armR:FACE(1)})],[4.66,FR(1.5,{crouch:1,eyes:'shut',mouth:'wob',armL:HEAD(-1),armR:HEAD(1)})],[5.95,{shake:0,crouch:0,eyes:'dot',mouth:'flat',look:.7,armL:DN(-1),armR:DN(1)}],[6.5,{armL:BELLY(-1),armR:BELLY(1),mouth:'smile'}]]);
  play('boy2',[-.66,YK,-.55],v,4,[[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.7,lookY:.3,armL:FACE(-1),armR:PT(1)})],[1.3,FR(1,{armR:UP(1),armL:UP(-1)})],[2.5,FR(.9,{look:-.4,mouth:'o'})],[3.45,FR(.4,{lookY:1,armL:DN(-1),armR:PT(1)})],[4.76,FR(1.5,{crouch:1,eyes:'shut',mouth:'grit',armL:HEAD(-1),armR:HEAD(1)})],[6.05,{shake:0,crouch:0,eyes:'happy',mouth:'grin',look:.8,armL:DN(-1),armR:PT(1)}]]);
  {const fl=Math.sin(v*19),fn=o=>{o.front=fan(-.75+.55*fl);o.armR=[[.34,.92+.03*fl],[.42,1.0+.04*fl]];o.lean+=.05*Math.sin(v*9.5)};
  play('cook',[-.12,YK,-1.15],v,2,[[0,{eyes:'wide',mouth:'scream',look:.7,lookY:-.3,brow:-.7,sweat:1,armL:FACE(-1),fn}],[1.6,{look:-.2,lookY:.9,mouth:'grit',armL:UP(-1),fn}],[2.6,{look:.6,lookY:.2,mouth:'scream',armL:FACE(-1),fn}],[4.70,{crouch:.8,eyes:'shut',mouth:'grit',armL:HEAD(-1),armR:HEAD(1),fn:null,shake:1.3,front:undefined}],[5.72,{crouch:0,shake:0,eyes:'wide',lookY:1,mouth:'wob',armL:DN(-1),armR:DN(1)}],[6.22,{eyes:'dot',look:0,lookY:0,mouth:'smile',brow:-.5,tilt:.10,armL:SHRUG(-1),armR:SHRUG(1)}]])}
  if(v>4.6&&v<6.3)for(let i=0;i<46;i++){const a=(v-4.7-h(i)*.6)*1.5;if(a>0&&a<1.5)puff(V(-2+3.4*h(i+3),-1.95-a*a*1.7,-.3-h(i+6)*1.2),.12+.2*h(i+1),i,.75*(1-a/1.5),[.62,.34,.2])}
''')
# family
rep("const famWait=","const target=",'''const famWait=v=>{const T=(x,y=.78,r=0)=>(o)=>{o.front=c=>{c.save();c.translate(x,y);c.rotate(r);bowl(0,0,1.1,0)(c);c.restore()}};
 play('gran',[-1.35,-7.86,-1.35],v,5,[[0,{eyes:'dot',mouth:'smile',armL:HIP(-1),armR:HUG(1)}],[11.6,{eyes:'dot',mouth:'sad',brow:-.7,look:.8,lookY:-.4}],[12.75,{eyes:'shut',mouth:'sad',tilt:.10,armR:SHRUG(1),armL:SHRUG(-1)}]]);
 play('girl',[-.48,-7.86,-.75],v,6,[[0,{armL:FWD(-1),armR:FWD(1),mouth:'flat',fn:T(0)}],[11.5,{mouth:'sad',brow:-.7,look:-.8,lookY:.6,fn:T(-.05)}],[12.35,{armL:BELLY(-1),armR:BELLY(1),look:0,lookY:-.5,mouth:'wob',lean:.07,fn:null}]]);
 play('boy2',[.46,-7.86,-.8],v,7,[[0,{armL:FWD(-1),armR:FWD(1),fn:T(0)}],[11.7,{eyes:'wide',lookY:-.8,mouth:'o',fn:T(0)}],[12.15,{armL:[[-.3,.86],[-.14,.98]],armR:[[.3,.86],[.14,.98]],tilt:-.08,fn:T(0,1.0,2.9)}],[12.95,{eyes:'wide',look:0,lookY:.1,mouth:'sad',brow:-.8,fn:T(0,.95,2.9)}]]);
 play('mom',[1.28,-7.86,-1.35],v,8,[[0,{armL:HUG(-1),armR:HIP(1),mouth:'smile',look:-.4}],[11.9,{eyes:'dot',mouth:'sad',brow:-.7,look:-.9,lookY:-.5}],[12.7,{armR:FACE(1),lookY:1}]])};
''')
# cook plan
rep("const dr=v<20.2;","// 5. THREE",'''const u=lin(v,16.75,20.2);
  play('cook',[-1.42,YK,-1.55],v,2,[[0,{eyes:'dot',mouth:'smile',look:.9,lookY:.5,brow:.3,armL:HIP(-1),fn:o=>{o.armR=[[.40,1.0+.04*Math.sin(v*7)],[.50+.16*u+.05*Math.sin(v*9),1.12+.16*Math.sin(v*6.1)]];o.lean+=-.05*Math.sin(v*3)}}],[18.4,{look:0,lookY:0,eyes:'happy',mouth:'grin'}],[19.0,{eyes:'dot',look:.9,lookY:.5,mouth:'smile'}],[20.15,{eyes:'happy',mouth:'grin',look:.1,armL:PROUD(-1),armR:PT(1),fn:null,tilt:-.08}]]);
  play('girl',[.55,YK,-.75],v,6,[[0,{eyes:'dot',mouth:'flat',look:-.7,lookY:.6}],[17.2,{tilt:.16,mouth:'o',armR:FACE(1)}],[18.5,{eyes:'wide',tilt:-.05,look:-.3,mouth:'o',armL:FACE(-1),armR:FACE(1)}],[19.7,{eyes:'happy',mouth:'grin',armL:UP(-1),armR:UP(1),fn:o=>{const j=Math.abs(Math.sin((v-19.7)*7.5));o.bob+=j*.13;o.sq+=(.5-j)*-.07}}]]);
  play('man',[1.25,YK,-1.35],v,3,[[0,{eyes:'lid',mouth:'flat',look:-.8,lookY:.3,armL:CROSS(-1),armR:CROSS(1),brow:.3}],[17.9,{eyes:'dot',brow:-.6,tilt:-.10,lookY:.7}],[18.9,{eyes:'wide',mouth:'o',armR:FACE(1),armL:HIP(-1)}],[20.0,{eyes:'happy',mouth:'smile',armR:THUMB,fn:o=>{o.tilt+=.07*Math.sin(v*8)}}]])}},
''')
# bury
rep("   show('cook',[-.42,YK,-1.05],{eyes:v<23.2","  if(f>0)smokeChan",'''   {const pt=Math.sin(v*13),pat=o=>{o.armR=[[.36,.74],[.54,.52+.09*pt]];o.armL=[[-.1,.70],[.38,.46-.09*pt]];o.lean+=-.13-.02*pt;o.crouch=.35};
   play('cook',[-.36,YK,-1.05],v,2,[[0,{eyes:'dot',mouth:'grit',look:.8,lookY:-.5,brow:.4,armL:FWD(-1),armR:PT(1)}],[21.95,{eyes:'mad',mouth:'grit',fn:pat,sweat:1}],[23.35,{eyes:'shut',mouth:'o',armR:HEAD(1),armL:HIP(-1),fn:null,crouch:0}],[23.85,{eyes:'happy',mouth:'grin',look:.2,sweat:0,armR:THUMB,armL:PROUD(-1)}]]);
   play('boy2',[-1.35,YK,-1.35],v,7,[[0,{eyes:'shut',mouth:'grit',armL:FACE(-1),armR:[[.34,.98],[.12,1.24]],tilt:-.08}],[22.7,{eyes:'dot',look:.7,mouth:'o',armR:DN(1),armL:DN(-1),tilt:.05}],[23.6,{eyes:'wide',mouth:'grin',armL:UP(-1),armR:UP(1),fn:o=>{o.bob+=Math.abs(Math.sin(v*8))*.09}}]])}}
''')
rep("  if(v>28.8&&v<33.4){const th=","  wisps(v,",'''  if(v>28.2&&v<38.9){const cy=(v*2.05)%1,th=v>29.2&&v<32.2?(cy<.45?ss(cy,0,.45):1-ss(cy,.45,1)):0,toss=o=>{o.armR=[[.36,mix(.70,1.02,th)],[mix(.34,.60,th),mix(.52,1.28,th)]];o.armL=[[-.30,mix(.70,.95,th)],[mix(-.05,.10,th),mix(.50,1.2,th)]];o.lean+=mix(-.16,.10,th);o.sq+=.05*(th-.5)};
   const wk=(a,b,sp)=>v>a?(Math.min(v,b)-a)*sp:0,run=v>33.3;const mx=10.15-wk(33.35,37.2,1.75),wx=14.45-wk(33.5,37.6,.55);
   play('man',[mx,.02,-1.15],v,3,[[0,{eyes:'mad',look:.7,lookY:-.4,mouth:'grit',brow:.4,sweat:1,fn:toss}],[32.35,{eyes:'dot',mouth:'flat',look:.4,lookY:1,armR:[[.36,1.0],[.16,1.30]],armL:HIP(-1),fn:null}],[33.3,{eyes:'dot',look:-.9,lookY:.2,mouth:'grit',lean:.10,armL:[[-.3,.92],[-.22,1.1]],armR:[[.3,.92],[.2,1.1]],fn:o=>{o.walk=(v-33.3)*10}}]]);
   play('mom',[wx,.02,-1.2],v,0,[[0,{eyes:'dot',look:-.6,lookY:-.6,mouth:'smile',armR:HIP(1),fn:o=>{const q=Math.sin(v*14);o.armL=[[-.36,.72],[-.52,.50+.10*q]];o.crouch=.30;o.lean+=.10}}],[32.2,{crouch:0,eyes:'happy',mouth:'smile',look:-.2,lookY:0,armL:PROUD(-1),armR:PROUD(1),fn:null}],[33.4,{eyes:'wide',lookY:1,mouth:'o',look:-.4,armR:FACE(1)}],[34.6,{eyes:'dot',look:-.8,lookY:.6,mouth:'flat',crouch:.35,armL:FACE(-1)}],[37.35,{eyes:'shut',crouch:1,mouth:'grit',armL:HEAD(-1),armR:HEAD(1),shake:1}],[38.75,{eyes:'wide',shake:0}]])}
''')
# pilot
rep("const tk=v>39.15","for(let i=0;i<22;i++){const z=-14",'''play('pilot',[0,-.62,-.1],v,9,[[0,{eyes:'lid',mouth:'flat',look:-.9,lookY:-.5,tilt:.10,armL:[[-.36,.62],[-.24,.5]],armR:[[.36,.62],[.24,.5]]}],[39.12,{look:.1,lookY:0,eyes:'dot',tilt:-.03,armR:[[.38,.86],[.24,1.02]],fn:o=>lips(o,v,'pilot')}],[39.75,{eyes:'lid',look:.7,tilt:.10,armL:SHRUG(-1),fn:o=>lips(o,v,'pilot')}]]);''')
# breakfast
rep("  const an=v>45.2,j=","];\nSH.forEach",'''  const hop=(k,s0)=>o=>{const j=Math.abs(Math.sin(v*k+s0));o.bob+=j*.10;o.sq+=-.06*(.5-j)},bw=(x=0,y=.78,k=1.1,f2=null)=>o=>{o.front=bowl(x,y,k,0);f2&&f2(o)};
  play('mom',[-1.85,YK,-1.6],v,0,[[0,{eyes:'happy',mouth:'smile',look:.5,armL:FWD(-1),armR:FWD(1),fn:bw()}],[43.3,{eyes:'dot',look:.8}],[45.62,{eyes:'lid',mouth:'flat',look:0,tilt:.09,fn:bw(0,.72)}]]);
  play('cook',[.10,YK,-1.45],v,2,[[0,{eyes:'happy',mouth:'smile',look:.5,armL:HIP(-1),fn:o=>{const q=Math.sin(v*5);o.armR=[[.38,.92],[.45+.05*q,.95+.04*q]];o.front=ladle(-.5+.25*q)}}],[42.2,{look:-.3,mouth:'grin',tilt:-.05,fn:o=>{o.armR=[[.38,.92],[.45,.95]];o.front=ladle(-.5)}}],[43.35,{eyes:'dot',look:-.7,lookY:-.5,mouth:'smile'}],[44.18,{eyes:'dot',mouth:'flat',armR:[[.38,1.0],[.36,1.24]],armL:HIP(-1),fn:o=>{o.front=cassava(.36,1.33,back(v,44.2,44.45),.25+.12*Math.sin(v*6));lips(o,v,'ans')}}],[45.0,{eyes:'lid',mouth:'flat',tilt:.08,look:0,lookY:0,armL:SHRUG(-1),fn:o=>{o.front=cassava(.36,1.33,1,.25);lips(o,v,'ans')}}]]);
  play('girl',[-1.22,YK,-.72],v,6,[[0,{eyes:'happy',mouth:'grin',look:.4,lookY:.4,armL:FWD(-1),armR:FWD(1),fn:bw(0,.78,1.1,hop(7,0))}],[44.55,{eyes:'wide',mouth:'grin',look:.8,lookY:.6,fn:bw()}],[45.28,{eyes:'lid',mouth:'sad',look:.2,tilt:.12,crouch:.18,fn:bw(0,.66)}]]);
  play('boy2',[-.50,YK,-.58],v,7,[[0,{eyes:'wide',mouth:'grin',look:.6,lookY:.8,armL:UP(-1),armR:FWD(1),fn:bw(.08,.78,1.1,hop(8.5,1))}],[43.2,{armL:UP(-1),look:.5,lookY:1,fn:bw(.08,.78,1.1,o=>{hop(10,0)(o);lips(o,v,'kid')})}],[44.25,{eyes:'wide',mouth:'o',fn:bw(.08,.78)}],[45.42,{eyes:'lid',mouth:'sad',look:0,lookY:-.4,tilt:-.14,crouch:.28,armL:DN(-1),fn:bw(.08,.62)}]])}}''')
s=s.replace("a('man',-1.75,-1.6,3);","")
open('src/story.part.js','w').write(s)
m=open('mkmain.py').read().replace("import {VT,CUT,CAP}","import {VT,CUT,CAP,TALK}");open('mkmain.py','w').write(m)
