// White-headed ink stick figures + inked animals. Units: metres, origin at feet, y up.
export const K='#17101a';
export function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
export function paint(cv,ppm,ox,oy,fn){const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(ppm,0,0,-ppm,ox*cv.width,cv.height-oy*ppm);c.lineCap=c.lineJoin='round';fn(c)}
const lin=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const shp=(c,p,fill,lw=.022,close=true)=>{c.beginPath();p(c);if(close)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=K;c.stroke()}};
const ln=(c,p,w,col=K)=>{c.beginPath();c.moveTo(...p[0]);if(p.length===3)c.quadraticCurveTo(...p[1],...p[2]);else for(const q of p.slice(1))c.lineTo(...q);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
const dot=(c,x,y,r,f=K,ry=r)=>{c.beginPath();c.ellipse(x,y,r,ry,0,0,7);c.fillStyle=f;c.fill()};
export function slouch(c,x,y,s=1,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  shp(c,c=>{c.moveTo(-.4,.0);c.bezierCurveTo(-.25,-.07,.1,-.06,.27,0);c.bezierCurveTo(.4,.08,.4,.2,.33,.29);c.bezierCurveTo(.28,.2,.22,.1,.14,.06);c.lineTo(-.2,.06);c.quadraticCurveTo(-.32,.06,-.4,0)},lin(c,-.3,.1,.35,-.05,'#9b7a4c','#5f452b'));
  shp(c,c=>{c.moveTo(-.235,.04);c.bezierCurveTo(-.25,.31,-.13,.31,-.03,.255);c.bezierCurveTo(.09,.32,.25,.28,.225,.04);c.quadraticCurveTo(0,-.0,-.235,.04)},lin(c,-.2,.25,.25,.05,'#b8935d','#7a5a38','#553c28'));
  shp(c,c=>{c.moveTo(-.237,.04);c.lineTo(-.236,.105);c.quadraticCurveTo(0,.065,.232,.105);c.lineTo(.226,.04);c.quadraticCurveTo(0,0,-.237,.04)},'#e6c78c',.014);
  for(const q of[.012])ln(c,[[-.03,.25],[-.035,.2],[-.02,.16]],q,'#4a3322');
  // rising-sun style badge
  dot(c,.3,.185,.036,K);dot(c,.3,.185,.026,'#ffcf4a');dot(c,.292,.193,.009,'#fff6cf');c.restore()}
export function tin(c,x,y,s=1,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  shp(c,c=>{c.moveTo(-.25,.04);c.bezierCurveTo(-.24,.32,.24,.32,.25,.04)},lin(c,-.2,.28,.22,.02,'#9aa56b','#66733f','#3f4a2c'));
  shp(c,c=>{c.moveTo(-.38,-.015);c.quadraticCurveTo(-.25,.085,0,.075);c.quadraticCurveTo(.25,.085,.38,-.015);c.quadraticCurveTo(0,-.07,-.38,-.015)},lin(c,-.3,.05,.35,0,'#8a955c','#4c5834'));
  ln(c,[[-.15,.18],[-.11,.24],[-.04,.265]],.016,'#d4dca4');c.restore()}
export function man(c,o={}){
  const{look=.3,lookY=0,eyes='lid',brow=0,mouth='smirk',stache=true,hair='#7d4a26',hat=slouch,hatR=0,armL=[[-.32,.72],[-.13,.62]],armR=[[.32,.72],[.13,.62]],lean=0,tilt=0,bob=0,sit=false,sweat=0,step=0,behind,front,coat=['#c9a865','#a07c40','#6d5230'],medal=false}=o;
  c.save();c.rotate(lean);
  if(!sit){ln(c,[[-.07,.5],[-.1,.25],[-.13-step,.03]],.034);ln(c,[[.07,.5],[.09,.25],[.12+step,.03]],.034);for(const q of[-1,1]){const x=q*(.125+step);shp(c,c=>{c.moveTo(x-q*.035,.0);c.lineTo(x-q*.035,.075);c.quadraticCurveTo(x+q*.05,.08,x+q*.105,.03);c.lineTo(x+q*.1,0)},'#4b2f20',.014)}}
  c.translate(0,bob);behind&&behind(c);
  const arm=a=>{ln(c,[[Math.sign(a[0][0])*.15,.88],a[0],a[1]],.034);dot(c,...a[1],.043)};
  // bean torso
  shp(c,c=>{c.moveTo(-.1,1.0);c.bezierCurveTo(-.2,.9,-.24,.68,-.2,.55);c.bezierCurveTo(-.15,.43,.15,.43,.2,.55);c.bezierCurveTo(.24,.68,.2,.9,.1,1.0)},lin(c,-.2,.9,.22,.5,...coat),.026);
  c.save();c.beginPath();c.moveTo(-.1,1);c.bezierCurveTo(-.2,.9,-.24,.68,-.2,.55);c.bezierCurveTo(-.15,.43,.15,.43,.2,.55);c.bezierCurveTo(.24,.68,.2,.9,.1,1);c.clip();
  ln(c,[[0,.95],[.012,.48]],.007,'#4c3820');ln(c,[[-.21,.93],[.17,.6]],.045,K);ln(c,[[-.21,.93],[.17,.6]],.03,'#7a4a2a');
  c.fillStyle=K;c.fillRect(-.3,.585,.6,.068);c.fillStyle='#6b3f25';c.fillRect(-.3,.595,.6,.048);c.fillStyle=K;c.fillRect(-.048,.575,.096,.088);c.fillStyle='#ffc93f';c.fillRect(-.037,.586,.074,.066);c.fillStyle='#6b3f25';c.fillRect(-.018,.603,.036,.03);
  for(const y of[.87,.78,.7]){dot(c,.022,y,.014,K);dot(c,.02,y+.002,.009,'#ffd76a')}
  c.strokeStyle='#4c3820';c.lineWidth=.007;c.strokeRect(.07,.73,.085,.08);ln(c,[[.07,.785],[.155,.785]],.007,'#4c3820');
  if(medal){['#d6402f','#3f78b5','#f0c044'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(-.15+i*.027,.81,.024,.035)});dot(c,-.11,.775,.02,K);dot(c,-.11,.775,.014,'#ffd34d')}
  c.restore();
  // head
  c.save();c.translate(0,1.2);c.rotate(tilt);const X=look*.055;
  const hp=c=>{c.moveTo(0,.262);c.bezierCurveTo(.17,.262,.285,.13,.275,-.02);c.bezierCurveTo(.262,-.17,.13,-.245,.0,-.245);c.bezierCurveTo(-.15,-.245,-.255,-.16,-.268,-.01);c.bezierCurveTo(-.275,.14,-.16,.262,0,.262)};
  const g=c.createRadialGradient(-.07,.07,.05,0,0,.29);g.addColorStop(0,'#ffffff');g.addColorStop(.62,'#fbf8f6');g.addColorStop(.86,'#dcd6e2');g.addColorStop(1,'#b3a9c4');shp(c,hp,g,.03);
  c.save();c.beginPath();hp(c);c.clip();if(hair){const w=lin(c,0,.2,0,-.05,hair,'#4e2c18');shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,-.03);c.quadraticCurveTo(-.225,-.05,-.222+X*.4,.06);c.lineTo(-.2,.13);c.lineTo(.2,.13);c.quadraticCurveTo(.23,.02,.32,-.01);c.lineTo(.32,.3)},w,.014)}c.restore();
  const ey=.015;for(const q of[-1,1]){const x=X+q*.075;
    if(eyes==='wide'){dot(c,x,ey+.01,.07,K);dot(c,x,ey+.01,.057,'#fff');dot(c,x+look*.02,ey+.01+lookY*.022,.02)}
    else if(eyes==='shut'){ln(c,[[x-.042,ey-.005],[x+.042,ey-.005]],.015)}
    else if(eyes==='mad'){c.save();c.beginPath();c.moveTo(x-.07,ey+(q<0?.045:.005));c.lineTo(x+.07,ey+(q<0?.005:.045));c.lineTo(x+.07,-.1);c.lineTo(x-.07,-.1);c.clip();dot(c,x,ey-.005,.044,K);dot(c,x,ey-.005,.031,'#fff');dot(c,x+look*.012,ey-.007,.017);c.restore()}
    else{c.save();c.beginPath();c.rect(x-.08,ey-.1,.16,.107);c.clip();dot(c,x+look*.01,ey+.002,.036);dot(c,x-.012+look*.01,ey-.012,.007,'#fff');c.restore();ln(c,[[x-.05,ey+.009],[x+.05,ey+.009]],.014)}
    if(eyes!=='shut'){const by=ey+(eyes==='wide'?.115:.062);ln(c,[[x-.045,by+(q<0?-brow:brow)*.03*-1*(1)],[x,by+.012],[x+.045,by+(q<0?brow:-brow)*.03*-1]],.02,eyes==='wide'?K:K)}}
  const my=-.12;
  if(mouth==='o'){dot(c,X,my-.03,.035,K,.043);dot(c,X,my-.034,.024,'#7a2230',.03)}
  else if(mouth==='grit')shp(c,c=>c.roundRect(X-.075,my-.05,.15,.055,.02),'#fff',.013),[-.04,0,.04].forEach(d=>ln(c,[[X+d,my-.047],[X+d,my+.003]],.007)),ln(c,[[X-.07,my-.023],[X+.07,my-.023]],.007);
  else if(mouth==='sad')ln(c,[[X-.05,my-.055],[X,my-.015],[X+.05,my-.055]],.015);
  else if(mouth==='grin')shp(c,c=>{c.moveTo(X-.09,my);c.lineTo(X+.09,my);c.bezierCurveTo(X+.08,my-.1,X-.08,my-.1,X-.09,my)},'#7a2230',.014),shp(c,c=>c.rect(X-.07,my-.03,.14,.027),'#fff',.006);
  else ln(c,[[X-.03,my-.03],[X+.02,my-.034],[X+.055,my-.012]],.014);
  if(stache){const d=mouth==='sad'?-.055:.03;shp(c,c=>{c.moveTo(X,-.075);c.bezierCurveTo(X-.05,-.03,X-.11,-.07,X-.185,-.075+d);c.bezierCurveTo(X-.15,-.14,X-.05,-.145,X,-.115);c.bezierCurveTo(X+.05,-.145,X+.15,-.14,X+.185,-.075+d);c.bezierCurveTo(X+.11,-.07,X+.05,-.03,X,-.075)},lin(c,X,-.04,X,-.14,'#c26a2c','#7d3c17'),.014)}
  if(hat)hat(c,0,.115,1.04,hatR);else{for(const q of[-.07,-.02,.035,.08])ln(c,[[q,.25],[q*1.4,.31],[q*2.1-.01,.345]],.013,K)}
  if(sweat)for(let i=0;i<3;i++){const u=(sweat*1.4+i*.37)%1,x=[.33,-.33,.37][i];shp(c,c=>{const y=.17-u*.2;c.moveTo(x,y+.05);c.quadraticCurveTo(x+.035,y,x,y-.018);c.quadraticCurveTo(x-.035,y,x,y+.05)},'#aee3ff',.011)}
  c.restore();front&&front(c);arm(armL);arm(armR);c.restore()}
// ---------------- emu
const tuft=(c,x,y,s,w)=>{for(let i=-6;i<=6;i++){const a=i*.17+w*.1*Math.sin(i*2.1);ln(c,[[x+i*.011*s,y],[x+Math.sin(a)*.05*s,y+.06*s],[x+Math.sin(a*1.3)*.14*s,y+(.1+((i*i*7)%5)*.016)*s]],.013*s,K)}};
export function emuFace(c,x,y,s,o={}){const{lid=.45,look=0,lookY=0,w=0,tilt=0,shock=false}=o;c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s);tuft(c,0,.13,1,w);
  const hp=c=>{c.moveTo(0,.175);c.bezierCurveTo(.1,.175,.155,.1,.145,.02);c.bezierCurveTo(.13,-.09,.08,-.16,0,-.17);c.bezierCurveTo(-.08,-.16,-.13,-.09,-.145,.02);c.bezierCurveTo(-.155,.1,-.1,.175,0,.175)};
  const g=c.createRadialGradient(-.04,.05,.02,0,0,.19);g.addColorStop(0,'#a9d3e2');g.addColorStop(.6,'#7db0c6');g.addColorStop(1,'#4d7690');shp(c,hp,g,.022);
  c.save();c.beginPath();hp(c);c.clip();shp(c,c=>{c.moveTo(-.2,.2);c.lineTo(-.2,.08);c.quadraticCurveTo(-.1,.13,0,.05);c.quadraticCurveTo(.1,.13,.2,.08);c.lineTo(.2,.2)},'#3a2a30',.01);c.restore();
  for(const q of[-1,1]){const ex=q*.085,ey=.025,r=shock?.072:.066;dot(c,ex,ey,r+.012);dot(c,ex,ey,r,'#ffb52e');dot(c,ex,ey,r*.8,'#ff9416');dot(c,ex+look*.02,ey+lookY*.02,shock?.022:.03);dot(c,ex-.014+look*.02,ey+.014+lookY*.02,.009,'#fff');
    if(lid>0){c.save();c.beginPath();c.arc(ex,ey,r+.003,0,7);c.clip();c.fillStyle='#6c9db3';c.fillRect(ex-.09,ey+r-2*r*lid,.18,.2);c.restore();ln(c,[[ex-r,ey+r-2*r*lid+q*.006],[ex+r,ey+r-2*r*lid-q*.006]],.017)}}
  shp(c,c=>{c.moveTo(-.062,-.05);c.quadraticCurveTo(0,.025,.062,-.05);c.quadraticCurveTo(.055,-.155,0,-.205);c.quadraticCurveTo(-.055,-.155,-.062,-.05)},lin(c,-.05,-.02,.05,-.18,'#6d6068','#2f262e'),.016);
  for(const q of[-1,1])dot(c,q*.022,-.07,.008,K,.014);ln(c,[[-.045,-.13],[0,-.15],[.045,-.13]],.01);c.restore()}
export function emuBust(c,o){shp(c,c=>{c.moveTo(-.07,.66);c.bezierCurveTo(-.06,.42,-.12,.25,-.3,-.05);c.lineTo(.3,-.05);c.bezierCurveTo(.12,.25,.06,.42,.07,.66)},lin(c,-.12,.4,.12,.36,'#8fc0d4','#5e8ea6','#3d6078'),.024);
  shp(c,c=>{c.moveTo(-.15,.3);c.bezierCurveTo(-.27,.24,-.36,.1,-.42,-.05);c.lineTo(.42,-.05);c.bezierCurveTo(.36,.1,.27,.24,.15,.3)},'#5a3d2f',.024);for(let r=0;r<4;r++){const k=.36-r*.066;for(let i=-7;i<=7;i++){const x=i/7*k,y=-.04+r*.08-Math.abs(i)*.008;shp(c,c=>{c.moveTo(x*.86-.022,y+.13);c.quadraticCurveTo(x-.03,y+.04,x*1.04,y);c.quadraticCurveTo(x+.03,y+.04,x*.86+.022,y+.13)},['#5a3d2f','#6e4c39','#805a42','#6a4a3a'][(r*3+i+14)%4],.009)}}emuFace(c,0,.76,1,o)}
export function emu(c,o={}){const{run=null,peck=0,front=false,face={},hatY=null,hatR=0,w=0}=o;const by=.98+(run!=null?Math.abs(Math.sin(run*6.283))*.09:0);
  const leg=(ph,dk)=>{let kx,ky,fx,fy;const hx=-.02+(ph?.06:-.04),hy=by-.18;if(run==null){kx=hx+(ph?.05:-.05);ky=.45;fx=kx;fy=.03}else{const a=(run+ph*.5)*6.2832;fx=Math.cos(a)*.46;fy=.03+Math.max(0,Math.sin(a))*.36;kx=(hx+fx)/2-.13;ky=(hy+fy)/2+.02}
    shp(c,c=>{c.moveTo(hx-.1,hy+.05);c.lineTo(kx-.02,ky);c.lineTo(kx+.03,ky);c.lineTo(hx+.1,hy+.05)},dk?'#3d2a26':'#553a2f',.018);ln(c,[[kx,ky],[fx,fy]],.048);ln(c,[[kx,ky],[fx,fy]],.022,dk?'#77655e':'#a08c80');for(const d of[.13,.07,-.05])ln(c,[[fx,fy],[fx+d,fy-.015]],.026)};
  leg(1,true);const hx=.5+peck*.34+(run!=null?.13:0)-(front?.07:0),hy=(1-peck)*(by+.74-(run!=null?.1:0))+peck*.24;
  const nk=[[.24,by+.1],[.46+peck*.14,by+.2],[hx,hy]];ln(c,nk,.17);ln(c,nk,.13,'#64463a');const mx=.25*nk[0][0]+.5*nk[1][0]+.25*nk[2][0],m=.25*nk[0][1]+.5*nk[1][1]+.25*nk[2][1];ln(c,[[mx+.03,m],[(mx+hx)/2+.045,(m+hy)/2],[hx,hy]],.092,'#6f9fb6');ln(c,[[mx+.01,m+.02],[(mx+hx)/2+.02,(m+hy)/2],[hx-.02,hy]],.03,'#9cc8da');
  const body=c=>{c.moveTo(.42,by+.08);const n=34;for(let i=1;i<=n;i++){const a=i/n*6.283,k=i&1?1.1+.06*Math.sin(i*3.1+w):.97;c.lineTo(-.03+Math.cos(a)*.46*k,by+.03+Math.sin(a)*.3*k)}};
  shp(c,body,lin(c,-.1,by+.32,.05,by-.3,'#8f6a50','#6a4838','#38252a'),.026);
  for(let r=0;r<4;r++)for(let i=0;i<8;i++){const x=.27-i*.083-r*.025,y=by+.2-r*.115-i*.012;ln(c,[[x,y],[x-.05,y-.02],[x-.085,y-.085]],.014,(r+i)&1?'#a57d5f':'#3b2826')}
  leg(0,false);
  if(front){emuFace(c,hx,hy+.07,1.18,{...face,w});if(hatY!=null)slouch(c,hx,hy+.185+hatY,.98,hatR)}
  else{c.save();c.translate(hx,hy);c.rotate(peck*-1.1);tuft(c,-.03,.06,.7,w);shp(c,c=>{c.moveTo(.07,.05);c.lineTo(.27,-.025);c.lineTo(.06,-.065)},'#453a42',.016);shp(c,c=>c.ellipse(0,0,.112,.096,0,0,7),'#7db0c6',.022);shp(c,c=>{c.moveTo(-.105,.03);c.quadraticCurveTo(0,.06,.09,.055);c.bezierCurveTo(.04,.11,-.08,.11,-.105,.03)},'#3a2a30',0);dot(c,.035,.015,.045);dot(c,.035,.015,.034,'#ff9f1d');dot(c,.042,.015,.015);c.restore()}}
