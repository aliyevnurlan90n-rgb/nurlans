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
const headP=c=>{c.moveTo(0,.262);c.bezierCurveTo(.17,.262,.285,.13,.275,-.02);c.bezierCurveTo(.262,-.17,.13,-.245,.0,-.245);c.bezierCurveTo(-.15,-.245,-.255,-.16,-.268,-.01);c.bezierCurveTo(-.275,.14,-.16,.262,0,.262)};
export function person(c,o={}){
  const{look=0,lookY=0,eyes='dot',brow=0,mouth='flat',stache=null,hair='#5b3720',hs='short',hat=null,hatR=0,armL=[[-.32,.72],[-.24,.52]],armR=[[.32,.72],[.24,.52]],lean=0,tilt=0,bob=0,sit=false,sweat=0,step=0,behind,front,coat=['#5f8f6a','#3f6b52','#274639'],scarf=null,uni=null,dress=false,k=1,glow=0,sq=0,walk=null,crouch=0}=o;
  const br=eyes==='mad'||eyes==='lid'?-Math.abs(brow):Math.abs(brow);c.save();c.scale(k*(1-sq*.55),k*(1+sq));c.rotate(lean);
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
  c.save();c.translate(0,1.2);c.rotate(tilt);const X=look*.055,H=lin(c,0,.25,.1,-.2,hair,'#2a1820');
  if(hs==='bob')shp(c,c=>{c.moveTo(-.02,.31);c.bezierCurveTo(-.36,.33,-.36,-.05,-.31,-.24);c.quadraticCurveTo(-.2,-.28,-.14,-.2);c.lineTo(.14,-.2);c.quadraticCurveTo(.22,-.28,.32,-.23);c.bezierCurveTo(.38,-.02,.35,.33,-.02,.31)},H,.026);
  if(hs==='pony')shp(c,c=>{c.moveTo(-.1,.27);c.bezierCurveTo(-.3,.42,-.52,.2,-.42,-.12);c.bezierCurveTo(-.38,-.04,-.3,.05,-.2,.1)},H,.024);
  if(hs==='curly')for(let i=0;i<13;i++){const a=-.45+i/12*4.05;dot(c,Math.cos(a)*.255,Math.sin(a)*.25+.02,.108)}if(hs==='curly')for(let i=0;i<13;i++){const a=-.45+i/12*4.05;dot(c,Math.cos(a)*.255,Math.sin(a)*.25+.02,.086,hair)}
  const g=c.createRadialGradient(-.07,.07,.05,0,0,.29);g.addColorStop(0,'#fff');g.addColorStop(.62,'#fbf8f6');g.addColorStop(.86,'#dcd6e2');g.addColorStop(1,'#b3a9c4');shp(c,headP,g,.03);
  c.save();c.beginPath();headP(c);c.clip();
  if(hs==='short'||hs==='spike')shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,-.03);c.quadraticCurveTo(-.225,-.05,-.222,.06);c.lineTo(-.19,.13);c.quadraticCurveTo(-.05,.2,.05,.13);c.quadraticCurveTo(.12,.17,.2,.11);c.quadraticCurveTo(.23,.02,.32,-.01);c.lineTo(.32,.3)},H,.014);
  if(hs==='bob'||hs==='pony')shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,-.0);c.quadraticCurveTo(-.2,.03,-.13,.14);c.quadraticCurveTo(.05,.09,.2,.13);c.quadraticCurveTo(.25,.05,.32,.0);c.lineTo(.32,.3)},H,.014);
  if(hs==='side')shp(c,c=>{c.moveTo(-.32,.3);c.lineTo(-.32,.02);c.quadraticCurveTo(-.22,.02,-.2,.12);c.quadraticCurveTo(.0,.09,.17,.17);c.quadraticCurveTo(.24,.1,.32,.03);c.lineTo(.32,.3)},H,.014);
  c.restore();
  if(hs==='spike'||hs==='side')for(const q of[-.08,-.02,.04,.09])ln(c,[[q,.25],[q*1.5,.3],[q*2.2-.02,.345]],.018,hair==='#e8c35a'?'#8a6420':K);
  const ey=.015;for(const q of[-1,1]){const x=X+q*.078;
    if(eyes==='wide'){dot(c,x,ey+.012,.074);dot(c,x,ey+.012,.06,'#fff');dot(c,x+look*.022,ey+.012+lookY*.026,.021)}
    else if(eyes==='shut')ln(c,[[x-.042,ey-.005],[x+.042,ey-.005]],.016);
    else if(eyes==='happy')ln(c,[[x-.045,ey-.012],[x,ey+.05],[x+.045,ey-.012]],.017);
    else if(eyes==='mad'){c.save();c.beginPath();c.moveTo(x-.07,ey+(q<0?.045:.005));c.lineTo(x+.07,ey+(q<0?.005:.045));c.lineTo(x+.07,-.1);c.lineTo(x-.07,-.1);c.clip();dot(c,x,ey-.005,.046);dot(c,x,ey-.005,.033,'#fff');dot(c,x+look*.012,ey-.007,.018);c.restore()}
    else if(eyes==='lid'){c.save();c.beginPath();c.rect(x-.08,ey-.1,.16,.107);c.clip();dot(c,x+look*.01,ey+.002,.038);c.restore();ln(c,[[x-.05,ey+.009],[x+.05,ey+.009]],.015)}
    else{dot(c,x+look*.01,ey+lookY*.015,.028,K,.038);dot(c,x+look*.01-.009,ey+.014+lookY*.015,.008,'#fff')}
    if(eyes!=='shut'){const by=ey+(eyes==='wide'?.118:eyes==='dot'||eyes==='happy'?.088:.064);ln(c,[[x-.045,by+q*br*.032],[x,by+.01],[x+.045,by-q*br*.032]],.02)}}
  const my=-.12;
  if(mouth==='o'){dot(c,X,my-.03,.036,K,.045);dot(c,X,my-.034,.025,'#7a2230',.032)}
  else if(mouth==='scream'){shp(c,c=>{c.moveTo(X-.075,my+.03);c.quadraticCurveTo(X,my+.05,X+.075,my+.03);c.bezierCurveTo(X+.095,my-.12,X-.095,my-.12,X-.075,my+.03)},'#7a2230',.018);c.fillStyle='#fff';c.fillRect(X-.05,my+.012,.1,.018);dot(c,X,my-.062,.032,'#e06a6a',.016)}
  else if(mouth==='grin')shp(c,c=>{c.moveTo(X-.095,my+.015);c.quadraticCurveTo(X,my-.01,X+.095,my+.015);c.bezierCurveTo(X+.08,my-.105,X-.08,my-.105,X-.095,my+.015)},'#7a2230',.016),shp(c,c=>c.rect(X-.065,my-.022,.13,.024),'#fff',.005);
  else if(mouth==='smile')ln(c,[[X-.06,my-.005],[X,my-.055],[X+.06,my-.005]],.016);
  else if(mouth==='sad')ln(c,[[X-.05,my-.05],[X,my-.01],[X+.05,my-.05]],.016);
  else if(mouth==='wob')ln(c,[[X-.06,my-.03],[X-.03,my-.015],[X,my-.035],[X+.03,my-.015],[X+.06,my-.03]],.014);
  else if(mouth==='grit'){shp(c,c=>c.roundRect(X-.075,my-.05,.15,.055,.02),'#fff',.013);for(const d of[-.04,0,.04])ln(c,[[X+d,my-.047],[X+d,my+.003]],.007);ln(c,[[X-.07,my-.023],[X+.07,my-.023]],.007)}
  else ln(c,[[X-.035,my-.025],[X+.035,my-.022]],.015);
  if(stache)shp(c,c=>{const y=mouth==='scream'?.028:0;c.moveTo(X,-.07+y);c.bezierCurveTo(X-.05,-.035+y,X-.1,-.06+y,X-.14,-.1+y);c.bezierCurveTo(X-.08,-.125+y,X-.04,-.12+y,X,-.105+y);c.bezierCurveTo(X+.04,-.12+y,X+.08,-.125+y,X+.14,-.1+y);c.bezierCurveTo(X+.1,-.06+y,X+.05,-.035+y,X,-.07+y)},stache,.014);
  if(hat)hat(c,0,.115,1.04,hatR);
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
export const cone=(a='#f2d58c',b='#b98a3e')=>(c,x,y,s=1,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);ln(c,[[-.2,.03],[-.19,-.2],[-.05,-.37]],.012,'#c23f3a');shp(c,c=>{c.moveTo(0,.36);c.quadraticCurveTo(.2,.2,.47,.0);c.quadraticCurveTo(0,-.09,-.47,.0);c.quadraticCurveTo(-.2,.2,0,.36)},lin(c,-.3,.3,.4,0,a,b),.026);for(const q of[.28,.52,.76])ln(c,[[-.47*q,.36-.36*q],[0,.36-.36*q-.10*q],[.47*q,.36-.36*q]],.008,'rgba(90,55,20,.55)');for(const q of[-.3,-.15,.02,.17,.32])ln(c,[[0,.35],[q*.6,.17],[q,-.03]],.006,'rgba(90,55,20,.35)');c.restore()};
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
Object.assign(CAST,{fmom:{...CAST.mom,coat:['#4f8fc4','#2f649a','#1f3f6b'],hat:cone('#ead9a8','#a98a4c')},fgirl:{...CAST.girl,coat:['#f0b840','#c98a2c','#8a5a24'],hs:'bob'},fboy:{...CAST.boy2,coat:['#e88a3c','#b95f2a','#7a3a22'],hs:'short'},v1:{...CAST.mom,coat:['#d99a3c','#a86f2a','#6a4420'],hat:null,hs:'bob'},v2:{...CAST.man,coat:['#6d8a94','#4a6470','#2c3f49']},v3:{...CAST.girl,coat:['#7fb07a','#4f7f52','#305038']},v4:{...CAST.boy2,coat:['#c98fb0','#97607f','#5f3b55']}});
for(const n of['dadA','dadB','momA','momB','teen','boy','kid','baby','guard','cop','cop2','shop','shop2','shop3'])delete CAST[n];
