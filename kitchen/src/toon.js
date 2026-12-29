// White-headed ink stick figures + inked animals. Units: metres, origin at feet, y up.
export const K='#17101a';
export function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
export function paint(cv,ppm,ox,oy,fn){const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(ppm,0,0,-ppm,ox*cv.width,cv.height-oy*ppm);c.lineCap=c.lineJoin='round';fn(c)}
export const lin=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
export const shp=(c,p,fill,lw=.022,close=true)=>{c.beginPath();p(c);if(close)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=K;c.stroke()}};
export const ln=(c,p,w,col=K)=>{c.beginPath();c.moveTo(...p[0]);if(p.length===3)c.quadraticCurveTo(...p[1],...p[2]);else for(const q of p.slice(1))c.lineTo(...q);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
export const dot=(c,x,y,r,f=K,ry=r)=>{c.beginPath();c.ellipse(x,y,r,ry,0,0,7);c.fillStyle=f;c.fill()};

export const beanie=(a,b,pom)=>(c,x,y,s=1,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);if(pom)shp(c,c=>c.ellipse(0,.265,.05,.05,0,0,7),pom,.018);shp(c,c=>{c.moveTo(-.262,.0);c.bezierCurveTo(-.27,.33,.27,.33,.262,.0)},lin(c,-.2,.25,.25,0,a,b));for(let i=-3;i<=3;i++)ln(c,[[i*.07,.05],[i*.058,.15],[i*.03,.225]],.008,'rgba(20,10,20,.35)');shp(c,c=>c.roundRect(-.275,-.035,.55,.085,.035),lin(c,-.25,.04,.25,0,b,a),.02);c.restore()};
export const flat=(a,b)=>(c,x,y,s=1,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);shp(c,c=>{c.moveTo(-.27,.0);c.bezierCurveTo(-.33,.19,-.05,.25,.12,.2);c.bezierCurveTo(.27,.18,.34,.09,.38,.0);c.quadraticCurveTo(.2,-.055,.0,-.03);c.quadraticCurveTo(-.15,-.04,-.27,0)},lin(c,-.2,.2,.3,0,a,b));ln(c,[[-.02,.215],[.05,.1],[.03,-.02]],.009,'rgba(20,10,20,.45)');shp(c,c=>{c.moveTo(.08,.0);c.quadraticCurveTo(.26,.045,.41,-.02);c.quadraticCurveTo(.26,-.07,.08,-.035)},b,.018);c.restore()};
export const peaked=(a,b,band,badge)=>(c,x,y,s=1,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);shp(c,c=>{c.moveTo(-.235,.07);c.bezierCurveTo(-.36,.16,-.3,.27,-.05,.265);c.bezierCurveTo(.2,.29,.36,.2,.25,.07)},lin(c,-.2,.27,.28,.05,a,b));shp(c,c=>{c.moveTo(-.24,.0);c.lineTo(-.238,.09);c.quadraticCurveTo(0,.045,.25,.09);c.lineTo(.245,.0);c.quadraticCurveTo(0,-.05,-.24,0)},band,.016);shp(c,c=>{c.moveTo(-.2,-.01);c.quadraticCurveTo(.05,-.05,.27,-.0);c.quadraticCurveTo(.3,-.055,.2,-.075);c.quadraticCurveTo(0,-.1,-.2,-.01)},'#1c1820',.012);dot(c,.02,.15,.034);dot(c,.02,.15,.024,badge);dot(c,.012,.158,.008,'#fff');c.restore()};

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
 yawn:{t:-.12,b:-.22,by:.05,ba:-.7,mw:.068,mc:-.062,mu:.012,ml:-.185,te:.35,bl:.3},
 puff:{t:-.25,b:-.34,by:.03,ba:-.7,mw:.034,mc:-.026,mu:.0,ml:-.040},
 hot:{t:.45,b:-.5,sl:.36,pu:.7,by:-.028,ba:1.2,mw:.098,mc:-.026,mu:.018,ml:-.060,gr:1},
 chill:{t:.06,b:-.62,by:.03,ba:-.3,mw:.085,mc:.032,mu:-.022,ml:-.032},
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
  const X=look*.066,ey=.004+lookY*.012,R=.060*f.r,sp=(.081+(f.r-1)*.045)*(1-.07*Math.abs(look));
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
  if(f.pa>.3)for(const q of[-1,1])ln(c,[[X+q*sp-R*.7,ey-R*1.28],[X+q*sp,ey-R*1.48],[X+q*sp+R*.7,ey-R*1.28]],.007,`rgba(60,50,90,${.6*f.pa})`);
  if(f.ba>.8)for(const q of[-1,1])ln(c,[[X+q*.014,ey+.062],[X+q*.010,ey+.030]],.009,'rgba(23,16,26,.7)');
  // eyes
  for(const q of[-1,1]){const far=1-.17*Math.max(0,q*look),x=X+q*sp,cl=q>0?f.wk:0,T_=f.t*(1-cl)-.3*cl,B_=f.b*(1-cl)-.36*cl,sl=f.sl;
    if(f.sq>.5){const k=f.sq;ln(c,[[x+q*.050,ey+.034],[x-q*.040,ey],[x+q*.050,ey-.032]],.019);continue}
    const yi=(q<0?1:-1),L=[x-R,ey+(q>0?-sl:sl)*R*.55*1],RR=[x+R,ey+(q>0?sl:-sl)*R*.55];L[1]+=0;
    L[0]=x-R*far;RR[0]=x+R*far;const eyeP=c=>{c.moveTo(...L);c.bezierCurveTo(L[0]+R*.12,ey+(L[1]-ey)+T_*R*1.30,RR[0]-R*.12,ey+(RR[1]-ey)+T_*R*1.30,...RR);c.bezierCurveTo(RR[0]-R*.12,ey+(RR[1]-ey)*.3+B_*R*1.30,L[0]+R*.12,ey+(L[1]-ey)*.3+B_*R*1.30,...L)};
    if(T_-B_<.24){c.beginPath();c.moveTo(...L);c.quadraticCurveTo(x,ey+(T_+B_)*R*.85,...RR);c.lineWidth=.021;c.strokeStyle=K;c.stroke();if(cl>.5||f.t<0)ln(c,[[RR[0]*(q>0)+L[0]*(q<0),ey],[x+q*(R+.014),ey+.008]],.012);continue}
    shp(c,eyeP,'#fff',0);c.save();c.beginPath();eyeP(c);c.clip();
    const pr=.031*f.pu,px=x+look*(R-pr*.75)*.62,py=ey+lookY*(R-pr*.75)*.62+(T_+B_)*R*.18;dot(c,px,py,pr);dot(c,px-pr*.34,py+pr*.38,pr*.30,'#fff');if(f.wt>.05){dot(c,px+pr*.32,py-pr*.40,pr*.20*f.wt,'#fff');dot(c,x,ey-R*.95,R*.8,`rgba(150,215,255,${.75*f.wt})`,R*.28)}
    c.strokeStyle='rgba(60,40,80,.22)';c.lineWidth=.022;c.beginPath();c.moveTo(L[0],L[1]);c.bezierCurveTo(L[0]+R*.12,L[1]+T_*R*1.2,RR[0]-R*.12,RR[1]+T_*R*1.2,...RR);c.stroke();c.restore();shp(c,eyeP,null,.013);
    c.beginPath();c.moveTo(...L);c.bezierCurveTo(L[0]+R*.12,L[1]+T_*R*1.30,RR[0]-R*.12,RR[1]+T_*R*1.30,...RR);c.lineWidth=.020;c.strokeStyle=K;c.stroke();
    if(f.b>-.7&&f.t>f.b+.3&&f.mc>.01)ln(c,[[x-R*.6,ey-R*.92],[x,ey-R*1.08],[x+R*.6,ey-R*.92]],.007,'rgba(23,16,26,.55)')}
  if(f.tr>.02){const x=X-sp-.02,y=ey-R-.01-f.tr*.09;shp(c,c=>{c.moveTo(x,y+.045);c.quadraticCurveTo(x+.030,y,x,y-.014);c.quadraticCurveTo(x-.030,y,x,y+.045)},'#aee3ff',.010)}
}
function drawBrows(c,f,look){look=Math.max(-1,Math.min(1,look));const X=look*.066,sp=(.081+(f.r-1)*.045)*(1-.07*Math.abs(look));for(const q of[-1,1]){const x=X+q*sp,y=.004+.060*f.r*Math.max(.55,f.sq>.5?.75:f.t)+.034+f.by*.55+(q>0?f.as*.028:-Math.abs(f.as)*.008),i=-f.ba*.026;ln(c,[[x-q*.052,y+i],[x+q*.008,y+.018-Math.abs(f.ba)*.006],[x+q*.056,y-i*.9-.004]],.024)}}
const headP0=j=>c=>{c.moveTo(0,.262);c.bezierCurveTo(.17,.262,.285,.13,.275,-.02);c.bezierCurveTo(.262,-.17-j*.7,.13,-.245-j,.0,-.245-j);c.bezierCurveTo(-.15,-.245-j,-.255,-.16-j*.7,-.268,-.01);c.bezierCurveTo(-.275,.14,-.16,.262,0,.262)};
const headP_old=c=>{c.moveTo(0,.262);c.bezierCurveTo(.17,.262,.285,.13,.275,-.02);c.bezierCurveTo(.262,-.17,.13,-.245,.0,-.245);c.bezierCurveTo(-.15,-.245,-.255,-.16,-.268,-.01);c.bezierCurveTo(-.275,.14,-.16,.262,0,.262)};
export function person(c,o={}){
  const{look=0,lookY=0,eyes='dot',brow=0,mouth='flat',stache=null,hair='#5b3720',hs='short',hat=null,hatR=0,armL=[[-.32,.72],[-.24,.52]],armR=[[.32,.72],[.24,.52]],lean=0,tilt=0,bob=0,sit=false,sweat=0,step=0,behind,front,coat=['#5f8f6a','#3f6b52','#274639'],scarf=null,uni=null,dress=false,k=1,glow=0,sq=0,walk=null,crouch=0}=o;
  const br=eyes==='mad'||eyes==='lid'?-Math.abs(brow):Math.abs(brow);if(o.ghost){const f=faceOf(o);c.save();c.translate(lean*2,.86+bob);c.rotate(tilt);c.scale(2.15*(1-sq),2.15*(1+sq));drawFace(c,f,look,lookY,null);drawBrows(c,f,look);if(sweat)for(let i=0;i<4;i++){const u=(sweat*1.4+i*.29)%1,x=[.21,-.21,.25,-.25][i],y=.12-u*.16;shp(c,c=>{c.moveTo(x,y+.035);c.quadraticCurveTo(x+.024,y,x,y-.012);c.quadraticCurveTo(x-.024,y,x,y+.035)},'#aee3ff',.008)}c.restore();return}
  c.save();c.scale(k*(1-sq*.55),k*(1+sq));c.rotate(lean);
  if(!sit){for(const q of[-1,1]){const w=walk==null?0:Math.sin(walk+(q>0?0:3.14)),wl=walk==null?0:Math.max(0,Math.cos(walk+(q>0?0:3.14)));const x=q*(.12+crouch*.10)+step*q+w*.17;c.save();c.translate(0,wl*.09);ln(c,[[q*.07,.5-crouch*.24],[q*(.095+crouch*.2)+w*.08+.03*wl,.25-crouch*.08],[x,.03]],.034);shp(c,c=>{c.moveTo(x-q*.035,0);c.lineTo(x-q*.035,.075);c.quadraticCurveTo(x+q*.05,.08,x+q*.105,.03);c.lineTo(x+q*.1,0)},'#3b2a2c',.014);c.restore()}}
  c.translate(0,bob-crouch*.24+(walk==null?0:Math.abs(Math.sin(walk))*.03));behind&&behind(c);
  const arm=a=>{ln(c,[[Math.sign(a[0][0])*.15,.88],a[0],a[1]],.036);dot(c,...a[1],.045)};
  const tor=c=>{if(dress){c.moveTo(-.09,1);c.bezierCurveTo(-.17,.9,-.22,.62,-.27,.42);c.quadraticCurveTo(0,.34,.27,.42);c.bezierCurveTo(.22,.62,.17,.9,.09,1)}else{c.moveTo(-.1,1);c.bezierCurveTo(-.2,.9,-.24,.68,-.2,.55);c.bezierCurveTo(-.15,.43,.15,.43,.2,.55);c.bezierCurveTo(.24,.68,.2,.9,.1,1)}};
  shp(c,tor,lin(c,-.2,.9,.22,.5,...coat),.028);c.save();c.beginPath();tor(c);c.clip();
  ln(c,[[0,.97],[.012,.4]],.009,'rgba(20,10,25,.6)');
  if(uni){c.fillStyle=K;c.fillRect(-.3,.6,.6,.06);c.fillStyle='#4a2c1c';c.fillRect(-.3,.608,.6,.044);c.fillStyle='#ffd050';c.fillRect(-.032,.6,.064,.06);for(const y of[.88,.79,.71])dot(c,.03,y,.013,'#ffd76a');for(const q of[-1,1]){shp(c,c=>c.rect(q*.115-.045,.74,.09,.08),null,.008);c.fillStyle=uni;c.fillRect(q*.1-.04,.9,.08,.045)}}
  else{for(const y of[.84,.73,.62]){dot(c,.035,y,.015);dot(c,.033,y+.002,.009,'#f4e3b8')}for(const q of[-1,1])ln(c,[[q*.07,.62],[q*.15,.655]],.01,'rgba(20,10,25,.6)')}
  c.restore();
  if(scarf){shp(c,c=>{c.moveTo(-.13,.95);c.quadraticCurveTo(0,.87,.13,.95);c.lineTo(.12,1.02);c.lineTo(-.12,1.02)},scarf,.018);shp(c,c=>{c.moveTo(.05,.93);c.lineTo(.12,.92);c.lineTo(.13,.72);c.lineTo(.06,.72)},scarf,.016)}
  const f=faceOf(o),headP=headP0(Math.max(0,-f.ml-.055)*.42);c.save();c.translate(0,1.0);c.scale(1.15,1.15);c.translate(0,.215);c.rotate(tilt);const X=look*.055,H=lin(c,0,.25,.1,-.2,hair,'#2a1820');
  if(hs==='bob')shp(c,c=>{c.moveTo(-.02,.31);c.bezierCurveTo(-.36,.33,-.36,-.05,-.31,-.24);c.quadraticCurveTo(-.2,-.28,-.14,-.2);c.lineTo(.14,-.2);c.quadraticCurveTo(.22,-.28,.32,-.23);c.bezierCurveTo(.38,-.02,.35,.33,-.02,.31)},H,.026);
  if(hs==='pony')shp(c,c=>{c.moveTo(-.1,.27);c.bezierCurveTo(-.3,.42,-.52,.2,-.42,-.12);c.bezierCurveTo(-.38,-.04,-.3,.05,-.2,.1)},H,.024);
  if(hs==='curly')for(let i=0;i<13;i++){const a=-.45+i/12*4.05;dot(c,Math.cos(a)*.255,Math.sin(a)*.25+.02,.108)}if(hs==='curly')for(let i=0;i<13;i++){const a=-.45+i/12*4.05;dot(c,Math.cos(a)*.255,Math.sin(a)*.25+.02,.086,hair)}
  const g=c.createRadialGradient(-.07,.07,.05,0,0,.29);g.addColorStop(0,'#fff');g.addColorStop(.62,'#fbf8f6');g.addColorStop(.86,'#dcd6e2');g.addColorStop(1,'#b3a9c4');shp(c,headP,g,.03);
  c.save();c.beginPath();headP(c);c.clip();
  if(hs==='short'||hs==='spike')shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,-.03);c.quadraticCurveTo(-.225,-.05,-.222,.06);c.lineTo(-.19,.13);c.quadraticCurveTo(-.05,.23,.05,.17);c.quadraticCurveTo(.12,.20,.2,.13);c.quadraticCurveTo(.23,.02,.32,-.01);c.lineTo(.32,.3)},H,.014);
  if(hs==='bob'||hs==='pony')shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,-.0);c.quadraticCurveTo(-.23,.05,-.15,.175);c.quadraticCurveTo(.05,.14,.2,.165);c.quadraticCurveTo(.25,.05,.32,.0);c.lineTo(.32,.3)},H,.014);
  if(hs==='side')shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,.02);c.quadraticCurveTo(-.22,.02,-.2,.12);c.quadraticCurveTo(.0,.09,.17,.17);c.quadraticCurveTo(.24,.1,.32,.03);c.lineTo(.32,.3)},H,.014);
  c.restore();
  if(hs==='spike'||hs==='side')for(const q of[-.08,-.02,.04,.09])ln(c,[[q,.25],[q*1.5,.3],[q*2.2-.02,.345]],.018,hair==='#e8c35a'?'#8a6420':K);
  c.save();c.beginPath();headP(c);c.clip();drawFace(c,f,look,lookY,stache);c.restore();
  if(hat)hat(c,0,(o.sit?.112:.150)+Math.max(0,f.by)*.25+(o.pop||0)*.13,1.04,hatR);drawBrows(c,f,look);
  if(o.zap>.02)for(let i=0;i<7;i++){const a=.35+i/6*2.44,z=o.zap,r0=.47+.10*(1-z)+(hat?.10:0),r1=r0+.13*z;ln(c,[[Math.cos(a)*r0,Math.sin(a)*r0+.03],[Math.cos(a)*r1,Math.sin(a)*r1+.03]],.026,'#17101a');ln(c,[[Math.cos(a)*r0,Math.sin(a)*r0+.03],[Math.cos(a)*r1,Math.sin(a)*r1+.03]],.012,'#fff3c4')}

  if(sweat)for(let i=0;i<3;i++){const u=(sweat*1.4+i*.37)%1,x=[.35,-.35,.39][i];shp(c,c=>{const y=.17-u*.2;c.moveTo(x,y+.05);c.quadraticCurveTo(x+.035,y,x,y-.018);c.quadraticCurveTo(x-.035,y,x,y+.05)},'#aee3ff',.011)}
  c.restore();front&&front(c);arm(armL);arm(armR);c.restore()}
// the cast (our own designs; not portraits of the real people)
export const CAST={
 dadA:{hair:'#4a2e20',hs:'short',stache:'#4a2e20',coat:['#d9573f','#a53a33','#6d2530'],hat:flat('#8d8069','#4f463f')},
 dadB:{hair:'#e8c35a',hs:'side',coat:['#4f8fc4','#2f649a','#1f3f6b'],scarf:'#f0c044'},
 momA:{hair:'#b5482a',hs:'curly',coat:['#f0b840','#c98a2c','#8a5a24'],dress:true,scarf:'#2f8f86'},
 momB:{hair:'#3a2533',hs:'bob',coat:['#4fb3a0','#2f8478','#1e554f'],dress:true},
 teen:{hair:'#4a2e20',hs:'spike',coat:['#8d6bb8','#654a92','#3f2e63'],k:.88},
 boy:{hair:'#b5482a',hs:'short',coat:['#e88a3c','#b95f2a','#7a3a22'],hat:beanie('#4f9f5a','#2f6b40','#f4e3b8'),k:.72},
 kid:{hair:'#e8c35a',hs:'side',coat:['#e0625f','#ae3d46','#702a38'],k:.6},
 baby:{hair:'#e8c35a',hs:'none',coat:['#f3e3c0','#d3b98e','#94785a'],hat:beanie('#f2c14e','#c98a2c','#e0625f'),k:.5},
 guard:{hair:'#3a3030',hs:'short',coat:['#7d8a7c','#566356','#363f3a'],hat:peaked('#8a9788','#4f5b50','#3f7a4a','#e8e0c8'),uni:'#3f7a4a'},
 cop:{hair:'#7a5a3a',hs:'short',coat:['#6f9a4c','#4c7236','#2f4a26'],hat:peaked('#7fae58','#46692f','#2f4a26','#f2f2f2'),uni:'#e8e8d8',stache:'#7a5a3a'},
 cop2:{hair:'#33262a',hs:'short',coat:['#6f9a4c','#4c7236','#2f4a26'],hat:peaked('#7fae58','#46692f','#2f4a26','#f2f2f2'),uni:'#e8e8d8'},
 shop:{hair:'#8f8a96',hs:'bob',coat:['#c98fb0','#97607f','#5f3b55'],dress:true},
 shop2:{hair:'#6a4a30',hs:'none',coat:['#9fb0c8','#6a7c98','#424f68'],stache:'#8f8a96'},
 shop3:{hair:'#d98a3c',hs:'curly',coat:['#7fb07a','#4f7f52','#305038'],dress:true}};
// ---- kitchen cast
export const cone=(a='#f2d58c',b='#b98a3e')=>(c,x,y,s=1,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);shp(c,c=>{c.moveTo(0,.36);c.quadraticCurveTo(.2,.2,.47,.0);c.quadraticCurveTo(0,-.09,-.47,.0);c.quadraticCurveTo(-.2,.2,0,.36)},lin(c,-.3,.3,.4,0,a,b),.026);for(const q of[.28,.52,.76])ln(c,[[-.47*q,.36-.36*q],[0,.36-.36*q-.10*q],[.47*q,.36-.36*q]],.008,'rgba(90,55,20,.55)');for(const q of[-.3,-.15,.02,.17,.32])ln(c,[[0,.35],[q*.6,.17],[q,-.03]],.006,'rgba(90,55,20,.35)');c.restore()};
export const band=(a,b)=>(c,x,y,s=1,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);shp(c,c=>{c.moveTo(-.268,.05);c.quadraticCurveTo(0,.12,.272,.04);c.lineTo(.276,-.045);c.quadraticCurveTo(0,.03,-.274,-.035)},a,.02);for(let i=-4;i<=4;i++)ln(c,[[i*.058,.075-.004*i*i*.3],[i*.058,.005]],.014,b);shp(c,c=>{c.moveTo(.26,.02);c.lineTo(.39,.08);c.lineTo(.36,-.0);c.lineTo(.41,-.07);c.lineTo(.27,-.03)},a,.016);c.restore()};
export const helmet=(c,x,y,s=1,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);shp(c,c=>{c.moveTo(-.30,-.10);c.bezierCurveTo(-.36,.32,.36,.32,.30,-.10);c.quadraticCurveTo(.25,.02,.2,.045);c.quadraticCurveTo(0,.085,-.2,.045);c.quadraticCurveTo(-.25,.02,-.30,-.10)},lin(c,-.2,.25,.3,0,'#eef0ea','#a9adb0'),.026);shp(c,c=>c.roundRect(-.035,.06,.07,.16,.03),'#d9573f',.012);for(const q of[-1,1]){shp(c,c=>c.ellipse(q*.285,-.13,.055,.09,0,0,7),'#3a3d46',.018)}ln(c,[[.27,-.18],[.22,-.32],[.10,-.27]],.018);dot(c,.09,-.265,.026);c.restore()};
Object.assign(CAST,{
 cook:{hair:'#2a2028',hs:'short',stache:'#2a2028',coat:['#7f9a5c','#58733f','#344a2a'],hat:band('#f4ead2','#3a3a4a')},
 mom:{hair:'#2a2028',hs:'bob',coat:['#8e6bb0','#66478a','#3d2a5c'],hat:cone()},
 gran:{hair:'#b9b4bf',hs:'side',coat:['#9a6a4a','#734a34','#492c22']},
 man:{hair:'#2a2028',hs:'short',coat:['#4a4f63','#33374a','#1f2130'],hat:cone('#e6cf96','#a37c3c')},
 girl:{hair:'#2a2028',hs:'pony',coat:['#e0625f','#ae3d46','#702a38'],k:.74},
 boy2:{hair:'#2a2028',hs:'spike',coat:['#3fa39a','#2b776f','#1a4b49'],k:.66},
 pilot:{hair:'#7a5a3a',hs:'none',coat:['#8a9660','#626d43','#3f472c'],hat:helmet}});
Object.assign(CAST,{sm1:{ghost:true},sm2:{ghost:true},fmom:{...CAST.mom,coat:['#4f8fc4','#2f649a','#1f3f6b'],hat:cone('#ead9a8','#a98a4c')},fgirl:{...CAST.girl,coat:['#f0b840','#c98a2c','#8a5a24'],hs:'bob'},fboy:{...CAST.boy2,coat:['#e88a3c','#b95f2a','#7a3a22'],hs:'short'},v1:{...CAST.mom,coat:['#d99a3c','#a86f2a','#6a4420'],hat:null,hs:'bob'},v2:{...CAST.man,coat:['#6d8a94','#4a6470','#2c3f49']},v3:{...CAST.girl,coat:['#7fb07a','#4f7f52','#305038']},v4:{...CAST.boy2,coat:['#c98fb0','#97607f','#5f3b55']}});
for(const n of['dadA','dadB','momA','momB','teen','boy','kid','baby','guard','cop','cop2','shop','shop2','shop3'])delete CAST[n];
