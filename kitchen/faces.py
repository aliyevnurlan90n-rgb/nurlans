import re
# ---------- 1. new continuous face rig in toon.js
s=open('toon.v1.js').read()
rig=r'''
// ---- face rig: every expression is a set of numbers, so faces melt into each other instead of swapping
// eyes: t/b lid heights, r size, sl slant, pu pupil, wk one-eye close, sq squeezed shut, wt watery | brows: by raise, ba angle(+angry -sad), as one-up
// mouth: mw width, mc corners, mu/ml lips, sk smirk, te teeth, gr clenched, wo wobble | bl blush, pa pale, tr tear
export const F0={t:.9,b:-.9,r:1,sl:0,pu:1,by:0,ba:0,as:0,wk:0,sq:0,wt:0,mw:.055,mc:0,mu:.002,ml:-.004,sk:0,te:0,gr:0,wo:0,bl:0,pa:0,tr:0};
export const FACE={
 neutral:{},soft:{t:.78,b:-.62,by:.01,mw:.07,mc:.022,mu:-.020,ml:-.026,bl:.5},
 terror:{r:1.34,t:1,b:-1,pu:.42,by:.05,ba:-.85,mw:.088,mc:-.03,mu:.022,ml:-.125,te:.8,pa:1},
 shock:{r:1.38,t:1,b:-1,pu:.5,by:.065,ba:-.35,mw:.040,mc:-.035,mu:.012,ml:-.085,pa:.7},
 dread:{r:1.24,t:1,b:-.95,pu:.55,by:.03,ba:-1.1,mw:.075,mc:-.028,mu:-.012,ml:-.018,wo:1,pa:.9},
 clench:{r:1.2,t:1,b:-.8,pu:.5,by:.03,ba:-1,mw:.095,mc:-.018,mu:.012,ml:-.052,gr:1,pa:.7},
 squeeze:{sq:1,t:.1,b:-.1,by:-.022,ba:.5,mw:.090,mc:-.012,mu:.014,ml:-.046,gr:1},
 peek:{r:1.2,t:1,b:-.8,pu:.6,wk:1,by:.03,ba:-.8,as:-.5,mw:.05,mc:-.02,mu:-.006,ml:-.012,wo:.9,pa:.4},
 phew:{t:-.30,b:-.36,by:.03,ba:-.7,mw:.028,mc:-.028,mu:.0,ml:-.055,bl:.3},
 sheep:{r:1.05,t:.9,b:-.55,pu:.8,by:.045,ba:-1.1,as:.4,mw:.105,mc:.030,mu:-.004,ml:-.040,gr:1,bl:1},
 glare:{t:.22,b:-.55,sl:.34,pu:.85,by:-.028,ba:1.15,mw:.050,mc:-.026,mu:-.008,ml:-.014,sk:-.2},
 skeptic:{t:.30,b:-.6,pu:.9,by:.0,ba:.35,as:1.1,mw:.055,mc:-.010,mu:-.002,ml:-.008,sk:.38},
 hungry:{r:1.12,t:.9,b:-.9,pu:1.35,wt:1,by:.02,ba:-1.1,mw:.042,mc:-.030,mu:-.006,ml:-.012,wo:.4},
 plead:{r:1.32,t:1,b:-.92,pu:1.45,wt:1,by:.04,ba:-1.2,mw:.040,mc:-.026,mu:-.004,ml:-.010,wo:1},
 sad:{t:.48,b:-.85,sl:-.30,by:.01,ba:-1.1,mw:.060,mc:-.042,mu:-.006,ml:-.012},
 curious:{r:1.12,pu:1.15,by:.03,as:1.0,mw:.026,mc:-.024,mu:.0,ml:-.042},
 awe:{r:1.36,t:1,b:-1,pu:1.35,wt:1,by:.06,ba:-.3,mw:.062,mc:-.006,mu:.006,ml:-.095,te:.6,bl:.5},
 joy:{t:.80,b:.60,by:.045,ba:-.2,mw:.108,mc:.032,mu:.004,ml:-.112,te:1,bl:1},
 thrill:{r:1.30,t:1,b:-.85,pu:1.4,wt:1,by:.055,ba:-.2,mw:.108,mc:.030,mu:.004,ml:-.108,te:1,bl:1},
 proud:{t:.42,b:-.42,by:.01,as:.8,mw:.085,mc:.030,mu:-.024,ml:-.040,sk:.35,bl:.5},
 explain:{r:1.08,pu:1.1,by:.035,as:.5,mw:.075,mc:.016,mu:.0,ml:-.058,te:1},
 effort:{t:.38,b:-.38,sl:.32,pu:.8,by:-.026,ba:1.1,mw:.092,mc:-.012,mu:.014,ml:-.044,gr:1,bl:.5},
 alert:{r:1.25,t:1,b:-1,pu:.6,by:.05,ba:-.2,mw:.030,mc:-.014,mu:-.004,ml:-.010},
 bored:{t:.02,b:-.75,by:.0,ba:0,mw:.060,mc:-.018,mu:.0,ml:-.005},
 sigh:{t:-.05,b:-.75,by:.02,ba:-.6,mw:.050,mc:-.030,mu:.004,ml:-.030},
 dry:{t:.04,b:-.75,by:.0,ba:.15,as:1.0,mw:.062,mc:-.004,mu:-.002,ml:-.007,sk:.30},
 letdown:{t:.18,b:-.9,sl:-.34,pu:.95,by:.01,ba:-.9,mw:.070,mc:-.052,mu:-.004,ml:-.012},
 betrayed:{r:1.28,t:.98,b:-.95,sl:-.2,pu:.8,by:.03,ba:-1.2,mw:.058,mc:-.030,mu:.006,ml:-.066,wo:.12}};
const EYE={wide:FACE.shock,dot:F0,shut:FACE.phew,happy:FACE.joy,mad:FACE.effort,lid:FACE.bored},MTH={o:FACE.shock,scream:FACE.terror,grin:FACE.joy,smile:FACE.soft,sad:FACE.sad,wob:FACE.dread,grit:FACE.effort,flat:F0},MK=['mw','mc','mu','ml','sk','te','gr','wo'];
export const faceOf=o=>{if(o.F)return o.F;if(o.f)return{...F0,...FACE[o.f]};const e={...F0,...EYE[o.eyes||'dot']},m={...F0,...MTH[o.mouth||'flat']};for(const k of MK)e[k]=m[k];if(o.brow)e.ba=(o.eyes==='mad'||o.eyes==='lid'?1:-1)*Math.abs(o.brow);return e};
const SKIN='#f6f2f3';
function drawFace(c,f,look,lookY,stache){
  look=Math.max(-1,Math.min(1,look));lookY=Math.max(-1,Math.min(1,lookY));
  const X=look*.045,ey=.004,R=.060*f.r,sp=.081+(f.r-1)*.045;
  if(f.pa>.02){const g=c.createLinearGradient(0,.26,0,.02);g.addColorStop(0,`rgba(96,120,190,${.55*f.pa})`);g.addColorStop(1,'rgba(96,120,190,0)');c.fillStyle=g;c.fillRect(-.3,.0,.6,.27)}
  if(f.bl>.02)for(const q of[-1,1]){const x=X+q*.168,g=c.createRadialGradient(x,-.075,.005,x,-.075,.062);g.addColorStop(0,`rgba(240,95,95,${.62*f.bl})`);g.addColorStop(1,'rgba(240,95,95,0)');c.fillStyle=g;c.fillRect(x-.07,-.145,.14,.14)}
  // mouth
  const my=stache?-.135:-.128,N=18,up=[],lo=[],full=f.mu-f.ml;
  for(let i=0;i<=N;i++){const u=i/N*2-1,x=X+u*f.mw,a=1-u*u,d=Math.pow(1-u*u*u*u,.6),w=f.wo*.010*Math.sin(u*9)*(1-Math.abs(u)*.3),y=my+f.mc*(u*u)*1+f.sk*u*.035+w;up.push([x,y+f.mu*a]);lo.push([x,y+f.ml*(full>.03?d:a)])}
  const mp=c=>{up.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));for(let i=N;i>=0;i--)c.lineTo(...lo[i])};
  if(full>.018){shp(c,mp,'#6d1c2a',0);c.save();c.beginPath();mp(c);c.clip();
    if(f.gr<.5&&full>.045){dot(c,X,my+f.ml*1.02+f.mc*.2,f.mw*.62,'#e56f72',full*.34)}
    if(f.te>.02||f.gr>.02){const k=Math.max(f.te*.26,f.gr);c.fillStyle='#fff';c.beginPath();up.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));for(let i=N;i>=0;i--)c.lineTo(up[i][0],up[i][1]+(lo[i][1]-up[i][1])*Math.min(1,k*1.02));c.closePath();c.fill();
      if(f.gr>.4){const al=(f.gr-.4)/.6;for(let i=3;i<N;i+=3)ln(c,[up[i],lo[i]],.0065,`rgba(23,16,26,${al})`);ln(c,up.map((p,i)=>[p[0],(p[1]+lo[i][1])/2]).filter((_,i)=>i%2===0).slice(0,99).concat([[up[N][0],(up[N][1]+lo[N][1])/2]]),.0065,`rgba(23,16,26,${al})`)}}
    c.restore();shp(c,mp,null,.016)}
  else{const m=up.map((p,i)=>[p[0],(p[1]+lo[i][1])/2]);c.beginPath();m.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.lineWidth=.018;c.strokeStyle=K;c.stroke()}
  if(f.mc>.018)for(const q of[-1,1]){const x=X+q*(f.mw+.012),y=my+f.mc+f.sk*q*.035;ln(c,[[x-q*.004,y+.016],[x+q*.012,y+.002],[x-q*.002,y-.014]],.010)}
  if(stache)shp(c,c=>{const y=-.012+f.mu*.8,e=f.mc*.9,k=f.sk*.03;c.moveTo(X,-.068+y);c.bezierCurveTo(X-.05,-.035+y,X-.1,-.06+y,X-.145,-.1+y+e-k);c.bezierCurveTo(X-.08,-.125+y,X-.04,-.12+y,X,-.105+y);c.bezierCurveTo(X+.04,-.12+y,X+.08,-.125+y,X+.145,-.1+y+e+k);c.bezierCurveTo(X+.1,-.06+y,X+.05,-.035+y,X,-.068+y)},stache,.014);
  // eyes
  for(const q of[-1,1]){const x=X+q*sp,cl=q>0?f.wk:0,T_=f.t*(1-cl)-.3*cl,B_=f.b*(1-cl)-.36*cl,sl=f.sl;
    if(f.sq>.5){const k=f.sq;ln(c,[[x+q*.050,ey+.034],[x-q*.040,ey],[x+q*.050,ey-.032]],.019);continue}
    const yi=(q<0?1:-1),L=[x-R,ey+(q>0?-sl:sl)*R*.55*1],RR=[x+R,ey+(q>0?sl:-sl)*R*.55];L[1]+=0;
    const eyeP=c=>{c.moveTo(...L);c.bezierCurveTo(L[0]+R*.12,ey+(L[1]-ey)+T_*R*1.30,RR[0]-R*.12,ey+(RR[1]-ey)+T_*R*1.30,...RR);c.bezierCurveTo(RR[0]-R*.12,ey+(RR[1]-ey)*.3+B_*R*1.30,L[0]+R*.12,ey+(L[1]-ey)*.3+B_*R*1.30,...L)};
    if(T_-B_<.24){c.beginPath();c.moveTo(...L);c.quadraticCurveTo(x,ey+(T_+B_)*R*.85,...RR);c.lineWidth=.021;c.strokeStyle=K;c.stroke();if(cl>.5||f.t<0)ln(c,[[RR[0]*(q>0)+L[0]*(q<0),ey],[x+q*(R+.014),ey+.008]],.012);continue}
    shp(c,eyeP,'#fff',0);c.save();c.beginPath();eyeP(c);c.clip();
    const pr=.031*f.pu,px=x+look*(R-pr*.75)*.62,py=ey+lookY*(R-pr*.75)*.62+(T_+B_)*R*.18;dot(c,px,py,pr);dot(c,px-pr*.34,py+pr*.38,pr*.30,'#fff');if(f.wt>.05){dot(c,px+pr*.32,py-pr*.40,pr*.20*f.wt,'#fff');dot(c,x,ey-R*.95,R*.8,`rgba(150,215,255,${.75*f.wt})`,R*.28)}
    c.strokeStyle='rgba(60,40,80,.22)';c.lineWidth=.022;c.beginPath();c.moveTo(L[0],L[1]);c.bezierCurveTo(L[0]+R*.12,L[1]+T_*R*1.2,RR[0]-R*.12,RR[1]+T_*R*1.2,...RR);c.stroke();c.restore();shp(c,eyeP,null,.013);
    c.beginPath();c.moveTo(...L);c.bezierCurveTo(L[0]+R*.12,L[1]+T_*R*1.30,RR[0]-R*.12,RR[1]+T_*R*1.30,...RR);c.lineWidth=.020;c.strokeStyle=K;c.stroke();
    if(f.b>-.7&&f.t>f.b+.3&&f.mc>.01)ln(c,[[x-R*.6,ey-R*.92],[x,ey-R*1.08],[x+R*.6,ey-R*.92]],.007,'rgba(23,16,26,.55)')}
  if(f.tr>.02){const x=X-sp-.02,y=ey-R-.01-f.tr*.09;shp(c,c=>{c.moveTo(x,y+.045);c.quadraticCurveTo(x+.030,y,x,y-.014);c.quadraticCurveTo(x-.030,y,x,y+.045)},'#aee3ff',.010)}
}
function drawBrows(c,f,look){look=Math.max(-1,Math.min(1,look));const X=look*.045,sp=.081+(f.r-1)*.045;for(const q of[-1,1]){const x=X+q*sp,y=.004+.060*f.r*Math.max(.55,f.sq>.5?.75:f.t)+.034+f.by*.55+(q>0?f.as*.028:-Math.abs(f.as)*.008),i=-f.ba*.026;ln(c,[[x-q*.052,y+i],[x+q*.008,y+.018-Math.abs(f.ba)*.006],[x+q*.056,y-i*.9-.004]],.024)}}
'''
s=s.replace("const headP=c=>{",rig+"const headP0=j=>c=>{c.moveTo(0,.262);c.bezierCurveTo(.17,.262,.285,.13,.275,-.02);c.bezierCurveTo(.262,-.17-j*.7,.13,-.245-j,.0,-.245-j);c.bezierCurveTo(-.15,-.245-j,-.255,-.16-j*.7,-.268,-.01);c.bezierCurveTo(-.275,.14,-.16,.262,0,.262)};\nconst headP_old=c=>{")
s=s.replace("c.save();c.translate(0,1.2);c.rotate(tilt);const X=look*.055,","const f=faceOf(o),headP=headP0(Math.max(0,-f.ml-.055)*.42);c.save();c.translate(0,1.0);c.scale(1.15,1.15);c.translate(0,.215);c.rotate(tilt);const X=look*.055,")
a=s.index("  const ey=.015;for(const q");b=s.index("  if(hat)hat(c,0,.115,1.04,hatR);")
s=s[:a]+"  c.save();c.beginPath();headP(c);c.clip();drawFace(c,f,look,lookY,stache);c.restore();\n  if(hat)hat(c,0,(o.sit?.112:.150)+Math.max(0,f.by)*.25,1.04,hatR);drawBrows(c,f,look);\n"+s[b+len("  if(hat)hat(c,0,.115,1.04,hatR);"):]
s=s.replace("ln(c,[[-.2,.03],[-.19,-.2],[-.05,-.37]],.012,'#c23f3a');","")
# hair a bit higher so brows have room
s=s.replace("if(hs==='bob'||hs==='pony')shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,-.0);c.quadraticCurveTo(-.2,.03,-.13,.14);c.quadraticCurveTo(.05,.09,.2,.13)","if(hs==='bob'||hs==='pony')shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,-.0);c.quadraticCurveTo(-.23,.05,-.15,.175);c.quadraticCurveTo(.05,.14,.2,.165)")
s=s.replace("c.quadraticCurveTo(-.05,.2,.05,.13);c.quadraticCurveTo(.12,.17,.2,.11)","c.quadraticCurveTo(-.05,.23,.05,.17);c.quadraticCurveTo(.12,.20,.2,.13)")
open('src/toon.js','w').write(s)

# ---------- 2. acting: morphing faces, soft blinks, continuous lip-sync, expression per beat
s=open('story.v1.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:90];s=s.replace(a,b)
r("for(let j=0;j<=i;j++){if(j<i)Object.assign(a,ks[j][1]);Object.assign(b,ks[j][1])}if(i===0)a=b;",
  "const put=(q,k)=>{if(!k.f&&(k.eyes||k.mouth))q.f=null;Object.assign(q,k)};for(let j=0;j<=i;j++){if(j<i)put(a,ks[j][1]);put(b,ks[j][1])}if(i===0)a=b;")
r("if(i&&d<.09){o.eyes=a.eyes;o.mouth=a.mouth;o.front=a.front}",
  "{const fa=faceOf(a),fb=faceOf(b),ks_=b.slow||.17,e=i?cl((d-.05)/ks_):1,q=e>=1?1+.10*Math.exp(-(d-.05-ks_)*9)*Math.cos((d-.05-ks_)*16)*(i?1:0):e*e*(3-2*e)*1.08,F={};for(const n in F0)F[n]=mix(fa[n],fb[n],n==='sq'||n==='wk'||n==='gr'||n==='wo'?cl(q):q);if(i&&e>0&&e<1&&d<.16&&!(b.slow)&&F.sq<.5){F.t=mix(F.t,-.2,.5*Math.sin(e*3.14));}for(const n of['te','gr','wo','bl','pa','wt','tr','wk'])F[n]=cl(F[n]);F.mu+=.0015*Math.sin(v*5+sd);F.by+=.006*Math.sin(v*1.9+sd*2)+.010*Math.max(0,Math.sin(v*2.7+sd*1.7)-.8)*5*.5;if(F.pa>.4){const n=.006*F.pa;F.mw+=n*Math.sin(v*31+sd);F.ml-=n*Math.sin(v*24+sd*2);F.pu*=1+.10*Math.sin(v*37+sd)}o.F=F}")
r("const c=(v+sd*1.37)%2.9;if(c<.11&&o.eyes!=='happy'&&o.eyes!=='lid')o.eyes='shut';",
  "const c=(v+sd*1.37)%3.1;if(c<.17&&o.F.sq<.3&&o.F.b<.2&&o.F.pa<.5&&o.F.wk<.3&&!(i&&d<.4)){const k=Math.sin(c/.17*3.14),q=Math.min(1,k*1.25);o.F.t=mix(o.F.t,-.32,q);o.F.b=mix(o.F.b,-.40,q);o.F.by-=.010*q}")
r("const lips=(o,v,id)=>{const m=talk(v,id);if(m){o.mouth=m;o.tilt+=.04*Math.sin(v*13)}};",
  "const lips=(o,v,id,am=1)=>{const e=TALK[id];if(!e)return;const x=(v-e[0])*30;if(x<-1||x>e[1].length+1)return;const at=q=>e[1][Math.max(0,Math.min(e[1].length-1,q))]||0,j=Math.floor(x),a=mix(at(j),at(j+1),x-j),sm=(at(j-1)+at(j)*2+at(j+1))/4,F=o.F,rn=.5+.5*Math.sin(v*21+1);F.ml=mix(Math.max(F.ml,-.02),-.115,a)*am;F.mu=.004+.010*a;F.mw=mix(.080,.050,rn*.8)*(1-.12*a);F.mc=F.mc*.5+.004;F.te=.9;F.gr=0;F.wo=0;F.sk*=.5;F.by+=.030*sm;o.tilt+=.035*Math.sin(v*11)*sm;o.bob-=.012*sm;o.sq+=.02*sm};")
s=s.replace("const NUM=","const NUM=",1)
# hook
r("[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.7,lookY:.6,armL:HEAD(-1),armR:PT(1)})],[1.5,FR(1,{armR:HEAD(1),look:.1})],[3.5,FR(.4,{lookY:1,mouth:'o',","[0,FR(1,{f:'terror',look:.7,lookY:.6,armL:HEAD(-1),armR:PT(1)})],[1.5,FR(1,{f:'clench',armR:HEAD(1),look:.1})],[3.3,FR(.4,{lookY:1,f:'shock',")
r("crouch:.75,eyes:'shut',mouth:'grit',","crouch:.75,f:'squeeze',")
r("[6.42,{shake:0,crouch:0,eyes:'dot',mouth:'wob',lookY:.8,","[6.05,{shake:.4,f:'peek',lookY:.9}],[6.42,{shake:0,crouch:0,f:'dread',lookY:.8,")
r("[6.95,{eyes:'lid',mouth:'flat',look:.9,","[6.95,{f:'skeptic',look:.9,")
r("[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.5,lookY:.7,","[0,FR(1,{f:'terror',look:.5,lookY:.7,")
r("[1.9,FR(.8,{armL:FACE(-1),look:-.3,mouth:'o'})],[3.6,FR(.4,{lookY:1,","[1.75,FR(.8,{armL:FACE(-1),look:-.1,lookY:-.7,f:'dread'})],[3.35,FR(.4,{lookY:1,f:'shock',")
r("crouch:.6,eyes:'shut',mouth:'grit'","crouch:.6,f:'squeeze'")
r("[6.36,{shake:0,crouch:0,eyes:'wide',mouth:'flat',lookY:.6}],[6.85,{eyes:'mad',brow:.6,look:.9,lookY:0,mouth:'flat',","[6.30,{shake:0,crouch:0,f:'alert',lookY:.8}],[6.80,{f:'glare',look:.95,lookY:0,")
r("[0,FR(1,{eyes:'wide',mouth:'o',brow:-.7,look:.8,lookY:.4,armL:UP(-1),armR:UP(1)})],[2.2,FR(1,{mouth:'scream',look:0,lookY:.1})],[3.4,FR(.4,{lookY:1,mouth:'o',","[0,FR(1,{f:'shock',look:.8,lookY:.4,armL:UP(-1),armR:UP(1)})],[1.45,FR(1,{f:'plead',look:.5,lookY:.8,armL:FACE(-1),armR:FACE(1)})],[2.35,FR(1,{f:'terror',look:0,lookY:.0,armL:FACE(-1),armR:FACE(1)})],[3.25,FR(.4,{lookY:1,f:'shock',")
r("crouch:1,eyes:'shut',mouth:'wob',","crouch:1,f:'squeeze',")
r("[6.50,{shake:0,crouch:0,eyes:'dot',mouth:'flat',look:.7,armL:DN(-1),armR:DN(1)}],[7.05,{armL:BELLY(-1),armR:BELLY(1),mouth:'smile'}]","[6.20,{shake:.4,crouch:.5,f:'peek',lookY:.8,look:.2}],[6.62,{shake:0,crouch:0,f:'phew',armL:DN(-1),armR:DN(1)}],[7.12,{f:'hungry',look:.9,lookY:0,armL:BELLY(-1),armR:BELLY(1)}]")
r("[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.7,lookY:.3,","[0,FR(1,{f:'terror',look:.7,lookY:.3,")
r("[1.3,FR(1,{armR:UP(1),armL:UP(-1)})],[2.5,FR(.9,{look:-.4,mouth:'o'})],[3.45,FR(.4,{lookY:1,","[1.3,FR(1,{armR:UP(1),armL:UP(-1),f:'clench',look:-.6})],[2.45,FR(.9,{look:0,f:'dread',lookY:.1})],[3.30,FR(.4,{lookY:1,f:'awe',")
r("crouch:1,eyes:'shut',mouth:'grit',","crouch:1,f:'squeeze',")
r("[6.58,{shake:0,crouch:0,eyes:'happy',mouth:'grin',look:.8,","[6.15,{shake:.3,crouch:.4,f:'peek',lookY:.9}],[6.58,{shake:0,crouch:0,f:'thrill',look:.8,lookY:0,")
r("[0,{eyes:'wide',mouth:'scream',look:.7,lookY:-.3,brow:-.7,","[0,{f:'terror',look:.7,lookY:-.3,")
r("[1.6,{look:-.2,lookY:.9,mouth:'grit',","[1.55,{look:-.2,lookY:.9,f:'clench',")
r("[2.6,{look:.6,lookY:.2,mouth:'scream',","[2.5,{look:0,lookY:.05,f:'terror',")
r("crouch:.8,eyes:'shut',mouth:'grit',","crouch:.8,f:'squeeze',")
r("[6.30,{crouch:0,shake:0,eyes:'wide',lookY:1,mouth:'wob',","[6.10,{crouch:.2,shake:.3,f:'dread',lookY:1,")
r("[6.72,{eyes:'dot',look:0,lookY:0,mouth:'smile',brow:-.5,tilt:.10,","[6.72,{f:'sheep',look:-.75,lookY:-.1,tilt:.10,")
# family waiting
r("{eyes:'dot',mouth:'smile',armL:HIP(-1),armR:HUG(1)}],[11.6,{eyes:'dot',mouth:'sad',brow:-.7,","{f:'soft',armL:HIP(-1),armR:HUG(1)}],[11.6,{f:'sad',slow:.4,")
r("[12.75,{eyes:'shut',mouth:'sad',tilt:.10,","[12.7,{f:'sigh',slow:.3,tilt:.10,")
r("armR:FWD(1),mouth:'flat',fn:T(0)}],[11.5,{mouth:'sad',brow:-.7,","armR:FWD(1),f:'hungry',fn:T(0)}],[11.5,{f:'sad',slow:.35,")
r("look:0,lookY:-.5,mouth:'wob',lean:.07","look:.1,lookY:.35,f:'plead',slow:.3,lean:.07")
r("[11.7,{eyes:'wide',lookY:-.8,mouth:'o',fn:T(0)}]","[11.6,{f:'curious',lookY:-.9,fn:T(0)}]")
r("tilt:-.08,fn:T(0,1.0,2.9)}],[12.95,{eyes:'wide',look:0,lookY:.1,mouth:'sad',brow:-.8,fn:T(0,.95,2.9)}]","tilt:-.08,f:'hungry',fn:T(0,.76,2.9)}],[12.75,{f:'plead',slow:.25,look:0,lookY:.25,tilt:.10,fn:T(0,.72,2.9)}]")
r("[[-.3,.86],[-.14,.98]],armR:[[.3,.86],[.14,.98]]","[[-.33,.80],[-.17,.76]],armR:[[.33,.80],[.17,.76]]")
r("mouth:'smile',look:-.4}],[11.9,{eyes:'dot',mouth:'sad',brow:-.7,","f:'soft',look:-.4}],[11.9,{f:'sad',slow:.35,")
r("[12.7,{armR:FACE(1),lookY:1}]","[12.7,{armR:FACE(1),lookY:.9,f:'dread',slow:.3}]")
# chalk plan
r("[0,{eyes:'dot',mouth:'smile',look:.9,lookY:.5,brow:.3,armL:HIP(-1),","[0,{f:'explain',look:.9,lookY:.5,armL:HIP(-1),")
r("[18.4,{look:0,lookY:0,eyes:'happy',mouth:'grin'}],[19.0,{eyes:'dot',look:.9,lookY:.5,mouth:'smile'}],[20.15,{eyes:'happy',mouth:'grin',look:.1,","[17.5,{f:'effort',look:.9,lookY:.7}],[18.35,{look:.1,lookY:0,f:'joy'}],[19.0,{f:'explain',look:.9,lookY:.6}],[20.15,{f:'proud',look:.3,lookY:0,")
r("[0,{eyes:'dot',mouth:'flat',look:-.7,lookY:.6}],[17.2,{tilt:.16,mouth:'o',armR:FACE(1)}],[18.5,{eyes:'wide',tilt:-.05,look:-.3,mouth:'o',","[0,{f:'soft',look:-.7,lookY:.6}],[17.1,{tilt:.20,f:'curious',armR:FACE(1)}],[18.45,{f:'awe',tilt:-.05,look:-.5,lookY:.6,")
r("[19.7,{eyes:'happy',mouth:'grin',armL:UP(-1)","[19.7,{f:'joy',armL:UP(-1)")
r("[0,{eyes:'lid',mouth:'flat',look:-.8,lookY:.3,armL:CROSS(-1),armR:CROSS(1),brow:.3}],[17.9,{eyes:'dot',brow:-.6,tilt:-.10,lookY:.7}],[18.9,{eyes:'wide',mouth:'o',","[0,{f:'skeptic',look:-.8,lookY:.3,armL:CROSS(-1),armR:CROSS(1)}],[17.9,{f:'curious',tilt:-.10,lookY:.7}],[18.95,{f:'awe',")
r("[20.0,{eyes:'happy',mouth:'smile',armR:THUMB","[20.0,{f:'joy',armR:THUMB")
r("play('girl',[.05,YK,-.75]","play('girl',[-.22,YK,-.75]");r("play('man',[.72,YK,-1.35],v,3","play('man',[.52,YK,-1.35],v,3")
# bury the fire
r("[0,{eyes:'dot',mouth:'grit',look:.8,lookY:-.5,brow:.4,armL:FWD(-1)","[0,{f:'alert',look:.9,lookY:-.3,armL:FWD(-1)")
r("{eyes:'mad',mouth:'grit',fn:pat,sweat:1}],[23.35,{eyes:'shut',mouth:'o',","{f:'effort',look:.8,lookY:-.6,fn:pat,sweat:1}],[23.35,{f:'phew',")
r("[23.85,{eyes:'happy',mouth:'grin',look:.2,","[23.85,{f:'proud',look:-.1,lookY:.1,")
r("[0,{eyes:'shut',mouth:'grit',armL:FACE(-1)","[0,{f:'squeeze',armL:FACE(-1)");r("[22.7,{eyes:'dot',look:.7,mouth:'o',","[22.7,{f:'curious',look:.7,");r("[23.6,{eyes:'wide',mouth:'grin',armL:UP(-1)","[23.6,{f:'thrill',armL:UP(-1)")
# cover + plane
r("[0,{eyes:'mad',look:.7,lookY:-.4,mouth:'grit',brow:.4,sweat:1,fn:toss}],[32.35,{eyes:'dot',mouth:'flat',look:.4,","[0,{f:'effort',look:.7,lookY:-.4,sweat:1,fn:toss}],[32.3,{f:'phew',look:.4,")
r("[33.3,{eyes:'dot',look:-.9,lookY:.2,mouth:'grit',","[33.3,{f:'clench',look:-.9,lookY:.2,")
r("[0,{eyes:'dot',look:-.6,lookY:-.6,mouth:'smile',armR","[0,{f:'effort',look:-.6,lookY:-.6,armR")
r("[32.2,{crouch:0,eyes:'happy',mouth:'smile',","[32.2,{crouch:0,f:'proud',")
r("[33.4,{eyes:'wide',lookY:1,mouth:'o',","[33.4,{f:'awe',lookY:.4,");r("[34.6,{eyes:'dot',look:-.8,lookY:.6,mouth:'flat',","[35.0,{f:'alert',look:-.8,lookY:.9,");r("[37.35,{eyes:'shut',crouch:1,mouth:'grit',","[37.35,{f:'squeeze',crouch:1,")
# pilot
r("{sit:true,eyes:'lid',mouth:'flat',look:-.9,lookY:-.5,","{sit:true,f:'skeptic',look:-.9,lookY:-.6,")
r("[39.12,{look:.1,lookY:0,eyes:'dot',tilt:-.03,","[39.14,{look:.15,lookY:0,f:'neutral',tilt:-.03,");r("[39.75,{eyes:'lid',look:.7,tilt:.10,","[39.72,{f:'bored',look:.7,tilt:.10,")
# breakfast
r("[0,{eyes:'happy',mouth:'smile',look:.5,armL:FWD(-1),armR:FWD(1),fn:bw()}],[43.3,{eyes:'dot',look:.8}],[45.62,{eyes:'lid',mouth:'flat',look:0,","[0,{f:'joy',look:.5,armL:FWD(-1),armR:FWD(1),fn:bw()}],[43.3,{f:'soft',look:.8}],[45.62,{f:'dry',look:.7,lookY:-.1,")
r("[0,{eyes:'happy',mouth:'smile',look:.5,armL:HIP(-1),fn","[0,{f:'proud',look:.5,armL:HIP(-1),fn")
r("[42.2,{look:-.3,mouth:'grin',","[42.0,{look:-.3,f:'joy',")
r("[43.35,{eyes:'dot',look:-.7,lookY:-.5,mouth:'smile'}],[44.18,{eyes:'dot',mouth:'flat',armR:[[.40,.86],[.54,1.06]],","[43.35,{f:'curious',look:-.7,lookY:-.5}],[43.92,{f:'sheep',look:.7,lookY:.1}],[44.18,{f:'neutral',look:-.4,lookY:-.3,armR:[[.42,.84],[.60,1.04]],")
r("cassava(.47,1.16,.8*back(v,44.2,44.45),.25+.12*Math.sin(v*6))","cassava(.62,1.26,.85*back(v,44.2,44.45),1.25+.12*Math.sin(v*6))")
r("[45.0,{eyes:'lid',mouth:'flat',tilt:.08,look:0,","[45.0,{f:'dry',tilt:.08,look:-.2,");r("cassava(.47,1.16,.8,.25)","cassava(.62,1.26,.85,1.25)")
r("[0,{eyes:'happy',mouth:'grin',look:.4,lookY:.4,armL:FWD(-1)","[0,{f:'joy',look:.4,lookY:.4,armL:FWD(-1)")
r("[44.55,{eyes:'wide',mouth:'grin',look:.8,lookY:.6,fn:bw()}],[45.28,{eyes:'lid',mouth:'sad',look:.2,tilt:.12,crouch:.18,","[43.6,{f:'thrill',look:.8,lookY:.5,fn:bw()}],[44.75,{f:'betrayed',look:.8,lookY:.6,fn:bw()}],[45.38,{f:'letdown',slow:.35,look:0,lookY:-.1,tilt:.14,crouch:.18,")
r("[0,{eyes:'wide',mouth:'grin',look:.6,lookY:.8,armL:UP(-1)","[0,{f:'thrill',look:.6,lookY:.7,armL:UP(-1)")
r("[44.25,{eyes:'wide',mouth:'o',fn:bw(.08,.78)}],[45.42,{eyes:'lid',mouth:'sad',look:0,lookY:-.4,tilt:-.14,crouch:.28,","[44.22,{f:'awe',look:.7,lookY:.9,fn:bw(.08,.78)}],[44.88,{f:'betrayed',look:.7,lookY:.6}],[45.55,{f:'letdown',slow:.4,look:0,lookY:.0,tilt:-.16,crouch:.28,")
r("[mix(.34,.60,th),mix(.52,1.28,th)]","[mix(.34,.66,th),mix(.52,1.12,th)]");r("[mix(-.05,.10,th),mix(.50,1.2,th)]","[mix(-.05,-.40,th),mix(.50,1.12,th)]")
i=s.index("[45.0,{f:'dry'");s=s[:i]+s[i:].replace("armL:SHRUG(-1)","armL:HIP(-1)",1)
# ---------- cameras: closer where faces act; plane visible from the first frame
r("{p:[-.20,-2.2,7.3],l:[-.22,-2.62,-1],fov:55,focus:8.2,ap:.25}","{p:[-.20,-2.25,6.9],l:[-.22,-2.40,-1],fov:55,focus:7.8,ap:.2}")
r("[.55,2.35,{p:[-.42,-3.35,4.0],l:[-.42,-3.72,-1.1],fov:50,focus:5.2","[.55,2.1,{p:[-.62,-3.35,3.7],l:[-.62,-3.66,-1.1],fov:50,focus:4.6")
r("[3.35,5.05,","[3.15,4.85,")
r("[5.25,6.45,{p:[-.1,-2.1,7.3],l:[-.12,-2.55,-1],fov:52,focus:8.6,ap:.25}],\n  [7.3,10.4,","[5.2,6.25,{p:[-.45,-3.2,4.1],l:[-.45,-3.66,-1.1],fov:50,focus:5.3,ap:.3}],\n  [6.3,7.3,{p:[-.62,-3.2,3.9],l:[-.62,-3.66,-1.1],fov:50,focus:5.0,ap:.3}],\n  [7.45,10.4,")
r("p:[-.05,-6.85,4.9],l:[-.05,-7.2,-1],fov:48,focus:5.9","p:[-.03,-6.85,5.3],l:[-.03,-7.2,-1],fov:48,focus:6.3")
r("{p:[-.34,-3.4,3.5],l:[-.34,-3.68,-1.2],fov:49,focus:4.9","{p:[-.50,-3.45,3.35],l:[-.50,-3.70,-1.2],fov:48,focus:4.7")
r("if(v<8.6){","if(v<1.6){const e=v/1.6;plane(mix(-2.0,2.6,e),mix(1.28,1.42,e),-1.2,0,.05*Math.sin(v*5),.03,v);w.plane.scale.setScalar(.17)}else if(v<8.6){w.plane.scale.setScalar(1);")
r("plane=(x,y,z,yaw=0,bank=0,pitch=0,v=0)=>{","plane=(x,y,z,yaw=0,bank=0,pitch=0,v=0)=>{w.plane.scale.setScalar(1);")
open('src/story.part.js','w').write(s)
m=open('mkmain.py').read()
if 'faceOf' not in m:m=m.replace("open('src/main.js','w').write(","eng1=eng1.replace('person,','person,faceOf,F0,') if 'person,' in eng1 else eng1.replace('person','person,faceOf,F0',1)\nopen('src/main.js','w').write(",1);open('mkmain.py','w').write(m)
# ---------- cockpit less empty
s=open('tunnel.v1.js').read()
s=s.replace("ms(dl,M(0xe8e4d4,","ms([G(box(.05,2.3,.05,.02),-.52,.9,-1.35,0,0,.06),G(box(.05,2.3,.05,.02),.52,.9,-1.35,0,0,-.06),G(box(2.4,.05,.05,.02),0,1.18,-1.35),G(box(2.8,1.7,.12,.05),0,-.80,-1.3)],od,ck);ms([G(cyl(.03,.03,.5,10),.62,1.42,.1,0,0,.5),G(box(.34,.2,.14,.03),-.62,1.36,.05),G(box(.05,.5,.04,.02),-.18,.72,-.52),G(box(.05,.5,.04,.02),.18,.72,-.52)],bk2,ck);ms(dl,M(0xe8e4d4,",1)
open('src/tunnel.part.js','w').write(s)
