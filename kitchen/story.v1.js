const MOOD={
 dawn:{sky:[[1.02,.66,.40],[.62,.58,.66],[.20,.34,.58]],star:.1,moon:[0,1,0],mk:0,cl:[1.0,.70,.55],ck:.8,sun:[[-.62,.62,.62],0xffc890,3.3],hemi:[0x8fa4ee,0x6a4a3c,1.05],fog:[[.64,.52,.48],16,120],env:.45,tint:[1,.95,.90],ex:1.04},
 mist:{sky:[[.92,.72,.56],[.62,.66,.74],[.26,.42,.62]],star:0,moon:[0,1,0],mk:0,cl:[.95,.82,.72],ck:.7,sun:[[-.62,.55,.62],0xffd4a4,2.9],hemi:[0x9fb4f0,0x6a5246,1.1],fog:[[.66,.62,.60],10,85],env:.45,tint:[1,.96,.93],ex:1.03},
 under:{sky:[[1.02,.66,.40],[.62,.58,.66],[.20,.34,.58]],star:.1,moon:[0,1,0],mk:0,cl:[1.0,.70,.55],ck:.8,sun:[[-.55,.6,.75],0xffcf9c,1.9],hemi:[0x8a94d8,0x6a4634,.95],fog:[[.64,.52,.48],16,120],env:.35,tint:[1,.93,.86],ex:1.08},
 air:{sky:[[.95,.70,.52],[.55,.64,.80],[.18,.36,.66]],star:0,moon:[0,1,0],mk:0,cl:[1.0,.86,.78],ck:.9,sun:[[-.6,.6,.7],0xffdcb0,3.2],hemi:[0xa0b8f8,0x6a5a50,1.1],fog:[[.7,.66,.64],40,400],env:.5,tint:[1,.96,.93],ex:1.02}};
//==STORY==
const lerpCam=(k,a,b)=>({p:mv(a.p,b.p,k),l:mv(a.l,b.l,k),fov:mix(a.fov||40,b.fov||40,k),roll:mix(a.roll||0,b.roll||0,k),focus:mix(a.focus||6,b.focus||6,k),ap:mix(a.ap??.5,b.ap??.5,k)});
const path=(v,ks)=>{let c=ks[0][2];for(const[a,b,q]of ks)if(v>a)c=a===b?q:lerpCam(ss(v,a,b),c,q);return c};
const YK=-4.52;                          // kitchen floor
const curve=new T.CatmullRomCurve3(w.CH.map(p=>V(p[0],p[1],-.42)));
const plane=(x,y,z,yaw=0,bank=0,pitch=0,v=0)=>{w.plane.visible=true;w.plane.position.set(x,y,z);w.plane.rotation.set(0,yaw,0);w.plane.rotateX(bank);w.plane.rotateZ(pitch);w.blade.rotation.x=v*47;w.blade.visible=true};
const embers=(v,o,n=30,sp=1,up=1)=>{for(let i=0;i<n;i++){const a=((v*(.5+h(i)*.6)+h(i+9))%1);ember(V(o.x+(h(i+2)-.5)*.6*sp+Math.sin(v*4+i)*.08,o.y+a*up*1.4,o.z+(h(i+6)-.5)*.4),(1-a)*.8)}};
const mist=(v,n,x0,x1,y,z0,z1,al,col,k=3)=>{for(let i=0;i<n;i++)puff(V(x0+(x1-x0)*h(i)+Math.sin(v*.25+i)*.6,y+h(i+3)*.5*k*.4,z0+(z1-z0)*h(i+7)),k*(.7+.7*h(i+5)),h(i)*6+v*.04*(i%2?1:-1),al*(.6+.4*h(i+2)),col)};
// open smoky fire: smoke climbs, pools under the ceiling and goes up the shaft
const smokeOpen=(v,o,al,out0=1)=>{const D=[.30,.27,.29];for(let i=0;i<34;i++){const a=((v*.55+i/34)%1),y=o.y+.5+a*2.3;puff(V(o.x+Math.sin(i*2.1+v)*.10*(1+a),y,o.z+.15),.45+a*.75,i+v*.5,al*.85*Math.min(1,a*6),[.34+a*.1,.30+a*.1,.31+a*.1])}
 for(let i=0;i<30;i++)puff(V(-1.7+3.1*h(i)+Math.sin(v*.5+i)*.2,-2.15-h(i+4)*.45,-.5-h(i+8)*1.2),.8+h(i+2)*.5,h(i)*6+v*.2,al*.36,D);
 for(let i=0;i<26;i++){const a=((v*.62+i/26)%1);puff(V(.93+Math.sin(i*1.7+v*2)*.08,-2.1+a*2.4,-.55),.72,i+v*.6,al*.85,[.36,.32,.33])}
 for(let i=0;i<60*out0;i++){const a=((v*.26+i/60)%1);puff(V(.93+Math.sin(i*1.9+v*.6)*(.12+a*.6)+a*a*1.3,.1+a*8.5,-.65-a*.8),.8+a*2.7,i+v*.3,al*.8*Math.min(1,(1-a)*2.2),[.36+a*.2,.32+a*.17,.33+a*.15])}};
// tamed smoke in the channels; f = how far the front has travelled 0..1
const smokeChan=(v,f,al=1)=>{const n=130;for(let i=0;i<n;i++){const u=((v*.045+i/n)%1);if(u>f)continue;const p=curve.getPointAt(u),k=cl(u*1.45),ed=cl((f-u)*14),wob=Math.sin(i*3.1+v*2)*.05;puff(V(p.x+wob,p.y+Math.sin(i*1.7+v*1.6)*.05,-.40+.1*Math.sin(i)),.50+.12*h(i),i+v*(1.2-k*.8),al*ed*mix(.95,.42,k),[mix(.62,.72,k),mix(.33,.80,k),mix(.20,.90,k)])}
 [[w.CB1,.17,[.62,.50,.44],.62],[w.CB2,.50,[.62,.70,.80],.44]].forEach(([b,u0,c,a0],j)=>{const e=cl((f-u0)*7);if(e<=0)return;for(let i=0;i<34;i++){const a=v*(.5-.15*j)+i*2.4,r=.12+.5*Math.sqrt(h(i+j*50));puff(V((b[0]+b[1])/2+Math.cos(a)*r*1.35,(b[2]+b[3])/2+Math.sin(a)*r*.95,-.45-h(i+5)*.7),.75+.4*h(i+3),i+v*.6,al*a0*e,c)}})};
const wisps=(v,al,x0=9.4,x1=15.4)=>{for(let i=0;i<54;i++){const a=((v*.13+h(i*3))%1),x=x0+(x1-x0)*h(i+11);puff(V(x+Math.sin(v*.4+i)*.25+a*.7,.08+a*1.25,-.2-h(i+2)*1.0),.45+a*1.7,i+v*.15,al*Math.sin(a*3.14)*.5,[.86,.86,.90])}};
const lamps=(k=1)=>{};
const kitFire=(v,k=1,x=.80,z=-.95)=>{for(let i=0;i<5;i++)fire(V(x+(i-2)*.13,YK+.02,z+.05*(i%2)),.42*k,(.75+.3*h(i)+.12*Math.sin(v*19+i*2))*k);w.P[0].position.set(x-.1,YK+.8,z+.75);w.P[0].intensity=9.5*k*(1+.14*Math.sin(v*31)+.08*Math.sin(v*47));w.P[0].distance=9};
const roomLight=(i,x,y,z,k,c=0xffb060,d=7)=>{const p=w.P[i];p.color.setHex(c);p.position.set(x,y,z);p.intensity=k;p.distance=d};
const G2=(c,p,f,lw=.02)=>{c.beginPath();p(c);c.closePath();c.fillStyle=f;c.fill();c.lineWidth=lw;c.strokeStyle=INK;c.stroke()};
const bowl=(x=.0,y=.80,k=1,full=1)=>c=>{c.save();c.translate(x,y);c.scale(k,k);if(full)for(const[a,b,r]of[[-.07,.07,.3],[.06,.08,-.4],[0,.11,.1]]){c.save();c.translate(a,b);c.rotate(r);G2(c,c=>c.roundRect(-.085,-.035,.17,.07,.03),'#fff6dd',.012);c.restore()}G2(c,c=>{c.moveTo(-.18,.06);c.quadraticCurveTo(-.15,-.11,0,-.115);c.quadraticCurveTo(.15,-.11,.18,.06);c.quadraticCurveTo(0,.02,-.18,.06)},'#7fb0c8',.02);c.restore()};
const cassava=(x,y,k=1,r=0)=>c=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);G2(c,c=>{c.moveTo(-.34,.02);c.bezierCurveTo(-.2,.13,.12,.14,.36,.0);c.bezierCurveTo(.14,-.12,-.2,-.11,-.34,.02)},'#9a6238',.022);c.lineCap='round';for(const q of[-.18,-.05,.09,.2]){c.strokeStyle='rgba(60,30,15,.7)';c.lineWidth=.012;c.beginPath();c.moveTo(q,.07);c.quadraticCurveTo(q+.03,0,q,-.06);c.stroke()}G2(c,c=>c.ellipse(-.335,.02,.028,.045,0,0,7),'#fff6dd',.012);c.restore()};
const fan=(a)=>c=>{c.save();c.translate(.40,.98);c.rotate(a);G2(c,c=>{c.moveTo(-.02,0);c.lineTo(-.2,.34);c.quadraticCurveTo(0,.46,.2,.34);c.lineTo(.02,0)},'#e8cf90',.02);c.restore()};
const ladle=(a)=>c=>{c.save();c.translate(.4,.95);c.rotate(a);c.strokeStyle='#c89a50';c.lineWidth=.035;c.beginPath();c.moveTo(0,-.1);c.lineTo(0,.42);c.stroke();G2(c,c=>c.ellipse(0,.47,.075,.06,0,0,7),'#b9c0c8',.016);c.restore()};
const chalk=(c)=>{c.save();c.translate(.42,1.12);c.fillStyle='#fff';c.fillRect(-.02,-.02,.09,.035);c.restore()};
const scared=(v,i,lv=1)=>({eyes:'wide',mouth:i%3===1?'o':'scream',brow:-.7,look:.3*Math.sin(v*3+i),lookY:.9,tilt:.07*Math.sin(v*10+i*1.9)*lv,lean:.03*Math.sin(v*8+i)*lv,armL:i&1?UP(-1):FACE(-1),armR:i%4===2?FACE(1):UP(1),sweat:v+i*.2,bob:Math.abs(Math.sin(v*7+i*1.3))*.04*lv});
// chalk drawing on the wall: fire pit, long channel, chambers, covered end
const PL=[[[90,560],[330,560]],[[110,556],[130,470],[210,430],[290,470],[310,556]],[[170,540],[205,480],[215,520],[235,470],[255,540]],[[300,500],[390,440],[430,400]],[[430,400],[440,330],[530,320],[600,350],[600,420],[520,450],[440,430],[430,400]],[[600,380],[690,320],[720,290]],[[720,290],[735,220],[820,215],[870,260],[850,320],[770,335],[720,290]],[[870,250],[940,190],[985,180]],[[40,150],[300,142],[620,152],[985,140]],[[930,140],[925,95],[945,70]],[[960,140],[965,90],[950,60]]];
const drawPlan=u=>{const c=w.plan.cv.getContext('2d');c.clearRect(0,0,1024,768);c.lineCap=c.lineJoin='round';const T0=PL.length;for(let i=0;i<T0;i++){const e=cl(u*T0-i);if(e<=0)break;const p=PL[i],m=(p.length-1)*e;for(const[wd,al]of[[17,.28],[9,.95]]){c.strokeStyle=(i===2?`rgba(255,150,70,${al})`:`rgba(255,250,235,${al})`);c.lineWidth=wd;c.beginPath();const cv=new T.CatmullRomCurve3(p.map(q=>V(q[0],q[1],0)),false,'catmullrom',i===2||i===8||i===0?0:.5),N2=40;c.moveTo(...p[0]);for(let j=1;j<=N2*e;j++){const q=cv.getPoint(j/N2);c.lineTo(q.x,q.y)}c.stroke()}}w.plan.t.needsUpdate=true;w.plan.m.visible=true};
const lids=(v,t0)=>{w.lid.forEach((g2,i)=>{const a=t0+i*.13,e=inn(v,a,a+.32);g2.visible=v>a-.02;const u=g2.userData,b=hit(v,a+.32,.25);g2.position.set(u.x,.17+(1-e)*2.6+b*.06,u.z+.1);g2.scale.setScalar(1.15);g2.rotation.set((1-e)*1.6,u.r,(1-e)*1.1)});for(let i=0;i<90;i++){const a=t0+1.35+h(i)*1.15,e=inn(v,a,a+.34),x=9.5+h(i+40)*6.0;setI(w.clods,i,x,mix(3.0,.13+.07*h(i+7),e),.02-h(i+3)*.5,v>a?(.07+.09*h(i+9)):.0001,v>a?(.06+.05*h(i+5)):.0001,v>a?.12:.0001,h(i)*3,h(i+1)*3,0)}w.clods.instanceMatrix.needsUpdate=true;w.clods.visible=true};
const famWait=v=>{const T=(x,y=.78,r=0)=>(o)=>{o.front=c=>{c.save();c.translate(x,y);c.rotate(r);bowl(0,0,1.1,0)(c);c.restore()}};
 play('gran',[-1.35,-7.86,-1.35],v,5,[[0,{eyes:'dot',mouth:'smile',armL:HIP(-1),armR:HUG(1)}],[11.6,{eyes:'dot',mouth:'sad',brow:-.7,look:.8,lookY:-.4}],[12.75,{eyes:'shut',mouth:'sad',tilt:.10,armR:SHRUG(1),armL:SHRUG(-1)}]]);
 play('fgirl',[-.48,-7.86,-.75],v,6,[[0,{armL:FWD(-1),armR:FWD(1),mouth:'flat',fn:T(0)}],[11.5,{mouth:'sad',brow:-.7,look:-.8,lookY:.6,fn:T(-.05)}],[12.35,{armL:BELLY(-1),armR:BELLY(1),look:0,lookY:-.5,mouth:'wob',lean:.07,fn:null}]]);
 play('fboy',[.46,-7.86,-.8],v,7,[[0,{armL:FWD(-1),armR:FWD(1),fn:T(0)}],[11.7,{eyes:'wide',lookY:-.8,mouth:'o',fn:T(0)}],[12.15,{armL:[[-.3,.86],[-.14,.98]],armR:[[.3,.86],[.14,.98]],tilt:-.08,fn:T(0,1.0,2.9)}],[12.95,{eyes:'wide',look:0,lookY:.1,mouth:'sad',brow:-.8,fn:T(0,.95,2.9)}]]);
 play('fmom',[1.28,-7.86,-1.35],v,8,[[0,{armL:HUG(-1),armR:HIP(1),mouth:'smile',look:-.4}],[11.9,{eyes:'dot',mouth:'sad',brow:-.7,look:-.9,lookY:-.5}],[12.7,{armR:FACE(1),lookY:1}]])};
const target=(x,z,k,al)=>{for(let j=0;j<3;j++)for(let i=0;i<22;i++){const a=i/22*6.283+v0*.5*(j%2?1:-1),R=k*(.5+j*.55);glowRed(x+Math.cos(a)*R,.42,z+Math.sin(a)*R,.085*al)}};let v0=0;
const RD=inst(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:C3(3.4,.35,.2),fog:false}),90,s,false);let rn=0;const glowRed=(x,y,z,k)=>{if(rn<90)setI(RD,rn++,x,y,z,k)};
// ---- acting: ks = [[time,{pose}],...]; poses accumulate, limbs ease with anticipation + overshoot, faces react a beat later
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
const SH=[
// 1. HOOK: smoke -> faces -> up the shaft -> plane roars over -> 2. pull back over the whole hidden village -> empty bowls
{a:0,m:'under',face:'A',cam:v=>path(v,[
  [0,0,{p:[-.20,-2.2,7.3],l:[-.22,-2.62,-1],fov:55,focus:8.2,ap:.25}],
  [.55,2.35,{p:[-.42,-3.35,4.0],l:[-.42,-3.72,-1.1],fov:50,focus:5.2,ap:.35,roll:.02}],
  [3.35,5.05,{p:[.3,.9,8.6],l:[.45,3.5,-2.5],fov:60,focus:10,ap:.15,roll:-.03}],
  [5.25,6.45,{p:[-.1,-2.1,7.3],l:[-.12,-2.55,-1],fov:52,focus:8.6,ap:.25}],
  [7.3,10.4,{p:[-.1,-5.4,15.6],l:[-.1,-5.75,0],fov:56,focus:15.8,ap:.12}],
  [11.2,13.2,{p:[-.05,-6.85,4.9],l:[-.05,-7.2,-1],fov:48,focus:5.9,ap:.35}]]),
 sh:v=>.02*hit(v,0,.5)+.05*Math.max(0,1-Math.abs(v-5.0)/.8),
 act:v=>{const pn2=v<5.4?1:0;kitFire(v,.95+.15*Math.sin(v*2));embers(v,V(.8,YK+.6,-.9),20,1,1.2);smokeOpen(v+4,V(.80,YK,-.95),v<7.4?1:mix(1,.55,ss(v,7.4,10)),1);
  const FR=(k,x)=>({shake:k,sweat:1,...x});
  play('man',[-1.75,YK,-1.6],v,3,[[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.7,lookY:.6,armL:HEAD(-1),armR:PT(1)})],[1.5,FR(1,{armR:HEAD(1),look:.1})],[3.5,FR(.4,{lookY:1,mouth:'o',armL:FACE(-1),armR:FACE(1)})],[4.72,FR(1.4,{crouch:.75,eyes:'shut',mouth:'grit',armL:HEAD(-1),armR:HEAD(1)})],[6.42,{shake:0,crouch:0,eyes:'dot',mouth:'wob',lookY:.8,armL:DN(-1),armR:FACE(1)}],[6.95,{eyes:'lid',mouth:'flat',look:.9,lookY:0,armR:HIP(1),armL:HIP(-1)}]]);
  play('mom',[-1.02,YK,-1.45],v,0,[[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.5,lookY:.7,armL:UP(-1),armR:FACE(1)})],[1.9,FR(.8,{armL:FACE(-1),look:-.3,mouth:'o'})],[3.6,FR(.4,{lookY:1,armL:HUG(-1),armR:HUG(1)})],[4.80,FR(1.2,{crouch:.6,eyes:'shut',mouth:'grit'})],[6.36,{shake:0,crouch:0,eyes:'wide',mouth:'flat',lookY:.6}],[6.85,{eyes:'mad',brow:.6,look:.9,lookY:0,mouth:'flat',armL:HIP(-1),armR:HIP(1)}]]);
  play('girl',[-1.32,YK,-.62],v,1,[[0,FR(1,{eyes:'wide',mouth:'o',brow:-.7,look:.8,lookY:.4,armL:UP(-1),armR:UP(1)})],[2.2,FR(1,{mouth:'scream',look:0,lookY:.1})],[3.4,FR(.4,{lookY:1,mouth:'o',armL:FACE(-1),armR:FACE(1)})],[4.66,FR(1.5,{crouch:1,eyes:'shut',mouth:'wob',armL:HEAD(-1),armR:HEAD(1)})],[6.50,{shake:0,crouch:0,eyes:'dot',mouth:'flat',look:.7,armL:DN(-1),armR:DN(1)}],[7.05,{armL:BELLY(-1),armR:BELLY(1),mouth:'smile'}]]);
  play('boy2',[-.66,YK,-.55],v,4,[[0,FR(1,{eyes:'wide',mouth:'scream',brow:-.7,look:.7,lookY:.3,armL:FACE(-1),armR:PT(1)})],[1.3,FR(1,{armR:UP(1),armL:UP(-1)})],[2.5,FR(.9,{look:-.4,mouth:'o'})],[3.45,FR(.4,{lookY:1,armL:DN(-1),armR:PT(1)})],[4.76,FR(1.5,{crouch:1,eyes:'shut',mouth:'grit',armL:HEAD(-1),armR:HEAD(1)})],[6.58,{shake:0,crouch:0,eyes:'happy',mouth:'grin',look:.8,armL:DN(-1),armR:PT(1)}]]);
  {const fl=Math.sin(v*19),fn=o=>{o.front=fan(-.75+.55*fl);o.armR=[[.34,.92+.03*fl],[.42,1.0+.04*fl]];o.lean+=.05*Math.sin(v*9.5)};
  play('cook',[-.12,YK,-1.15],v,2,[[0,{eyes:'wide',mouth:'scream',look:.7,lookY:-.3,brow:-.7,sweat:1,armL:FACE(-1),fn}],[1.6,{look:-.2,lookY:.9,mouth:'grit',armL:UP(-1),fn}],[2.6,{look:.6,lookY:.2,mouth:'scream',armL:FACE(-1),fn}],[4.70,{crouch:.8,eyes:'shut',mouth:'grit',armL:HEAD(-1),armR:HEAD(1),fn:null,shake:1.3,front:undefined}],[6.30,{crouch:0,shake:0,eyes:'wide',lookY:1,mouth:'wob',armL:DN(-1),armR:DN(1)}],[6.72,{eyes:'dot',look:0,lookY:0,mouth:'smile',brow:-.5,tilt:.10,armL:SHRUG(-1),armR:SHRUG(1)}]])}
  if(v>4.6&&v<7.1)for(let i=0;i<46;i++){const a=(v-5.3-h(i)*.9)*1.5;if(a>0&&a<1.5)puff(V(-2+3.4*h(i+3),-1.95-a*a*1.7,-.3-h(i+6)*1.2),.12+.2*h(i+1),i,.75*(1-a/1.5),[.62,.34,.2])}
  if(v<8.6){const e=cl((v-0)/5.05);const z=v<5.05?mix(-75,-2.5,Math.pow(e,1.35)):-2.5+(v-5.05)*30,y=v<5.05?mix(17,5.2,Math.pow(e,1.15)):5.2+(v-5.05)*2.6;plane(mix(-2.2,.5,e),y,z,-Math.PI/2,.10*Math.sin(v*1.7),v>5?.05:-.06,v)}
  if(v>7.2){roomLight(1,-.05,-6.5,.1,9,0xffb060,7);roomLight(2,-.2,-9.35,.1,7,0xffa050,7);
   
   famWait(v);if(v<12.6){play('v1',[-3.75,-5.33,-1.3],v,11,[[0,{eyes:'happy',mouth:'smile',look:-.6,armL:PT(-1),armR:HIP(1)}],[10,{mouth:'grin'}]]);play('v2',[4.0,-8.13,-1.2],v,12,[[0,{eyes:'dot',mouth:'grit',armL:HUG(-1),armR:HUG(1),fn:o=>{o.walk=v*8}}]]);play('v3',[-1.35,-10.52,-1.2],v,13,[[0,{eyes:'dot',mouth:'smile',look:.7,armR:UP(1)}],[10.2,{armL:UP(-1),eyes:'happy'}]]);play('v4',[.75,-10.52,-1.2],v,14,[[0,{eyes:'happy',mouth:'grin',look:-.7,armL:UP(-1),fn:o=>{o.bob+=Math.abs(Math.sin(v*7))*.12}}]])}roomLight(3,4.3,-6.7,.1,7);roomLight(4,-4.6,-3.8,.1,8);roomLight(5,-4.4,-8.1,.1,6)}}},
// 3. SURFACE: the smoke gives them away
{a:13.40,m:'dawn',face:'A',cam:v=>{const k=ss(v,13.2,16.4);return{p:[mix(-2.9,-2.3,k),mix(1.7,2.1,k),mix(8.6,7.6,k)],l:[mix(.9,.8,k),mix(4.1,3.5,k),-3],fov:58,focus:9.5,ap:.2,roll:.02*Math.sin(v)}},sh:v=>.012+.09*hit(v,15.45,.8),
 act:v=>{smokeOpen(v+4,V(.8,YK,-.95),1,1);const e=lin(v,13.3,16.5);plane(mix(9,-1.6,e),mix(9.0,6.4,e),mix(-30,-7,e),Math.PI+.75,-.50,-.06,v);v0=v;const k=ss(v,14.45,14.95);if(v>15.4)halo(V(.95,.5,-.6),7,.55*hit(v,15.4,.85),[1,.35,.2]);kitFire(v)}},
// 4. THE COOK'S IDEA: chalk plan on the wall
{a:16.28,m:'under',face:'B',cam:v=>{const k=ss(v,16.2,20.9);return{p:[mix(-.75,-.42,k),mix(-3.35,-3.2,k),mix(3.5,4.05,k)],l:[mix(-.65,-.42,k),mix(-3.6,-3.55,k),-1.6],fov:51,focus:mix(4.9,5.8,k),ap:.35}},
 act:v=>{roomLight(0,.9,-2.9,.5,11,0xffb868,9);roomLight(1,-1.2,-2.6,-.9,7,0xffa850,6);drawPlan(lin(v,16.75,20.2));w.stove.visible=false;const u=lin(v,16.75,20.2);
  play('cook',[-1.42,YK,-1.55],v,2,[[0,{eyes:'dot',mouth:'smile',look:.9,lookY:.5,brow:.3,armL:HIP(-1),fn:o=>{o.armR=[[.40,1.0+.04*Math.sin(v*7)],[.50+.16*u+.05*Math.sin(v*9),1.12+.16*Math.sin(v*6.1)]];o.lean+=-.05*Math.sin(v*3)}}],[18.4,{look:0,lookY:0,eyes:'happy',mouth:'grin'}],[19.0,{eyes:'dot',look:.9,lookY:.5,mouth:'smile'}],[20.15,{eyes:'happy',mouth:'grin',look:.1,armL:PROUD(-1),armR:PT(1),fn:null,tilt:-.08}]]);
  play('girl',[.05,YK,-.75],v,6,[[0,{eyes:'dot',mouth:'flat',look:-.7,lookY:.6}],[17.2,{tilt:.16,mouth:'o',armR:FACE(1)}],[18.5,{eyes:'wide',tilt:-.05,look:-.3,mouth:'o',armL:FACE(-1),armR:FACE(1)}],[19.7,{eyes:'happy',mouth:'grin',armL:UP(-1),armR:UP(1),fn:o=>{const j=Math.abs(Math.sin((v-19.7)*7.5));o.bob+=j*.13;o.sq+=(.5-j)*-.07}}]]);
  play('man',[.72,YK,-1.35],v,3,[[0,{eyes:'lid',mouth:'flat',look:-.8,lookY:.3,armL:CROSS(-1),armR:CROSS(1),brow:.3}],[17.9,{eyes:'dot',brow:-.6,tilt:-.10,lookY:.7}],[18.9,{eyes:'wide',mouth:'o',armR:FACE(1),armL:HIP(-1)}],[20.0,{eyes:'happy',mouth:'smile',armR:THUMB,fn:o=>{o.tilt+=.07*Math.sin(v*8)}}]])}},
// 5. THREE STEPS, one long glide: fire -> tunnels -> cover -> mist -> plane passes
{a:21.30,m:'under',face:'B',m2:'mist',cam:v=>path(v,[
  [0,0,{p:[.15,-3.4,3.9],l:[.12,-3.78,-1.1],fov:48,focus:4.9,ap:.35}],
  [22.0,24.4,{p:[.35,-3.4,3.75],l:[.33,-3.80,-1.1],fov:47,focus:4.8,ap:.35}],
  [24.5,26.4,{p:[4.3,-2.35,4.6],l:[4.4,-2.45,-.5],fov:47,focus:5.0,ap:.25}],
  [26.35,28.75,{p:[8.4,-1.5,5.2],l:[8.4,-1.45,-.5],fov:48,focus:5.7,ap:.25}],
  [28.65,30.3,{p:[12.3,1.15,5.6],l:[12.35,.15,-.5],fov:49,focus:6.1,ap:.25}],
  [32.9,36.3,{p:[11.4,2.1,10.4],l:[11.6,2.3,-3],fov:54,focus:11.2,ap:.15}],
  [36.7,38.9,{p:[11.3,1.9,11.4],l:[11.6,3.6,-3],fov:58,focus:12,ap:.1}]]),
 sh:v=>.045*Math.max(0,1-Math.abs(v-38.2)/.7),
 act:v=>{const bury=ss(v,21.95,23.3),f=v<33?lin(v,23.6,31.3):1;w.stove.visible=bury>.01;w.stove.scale.set(.75+.25*bury,Math.max(.01,bury),.75+.25*bury);w.pot.visible=bury>.85;
  if(v<33){const fx=mix(.92,.80,bury);if(bury<.96)for(let i=0;i<6;i++)fire(V(fx+(i-2.5)*.14,YK+.02,-.95+.05*(i%2)),.45,(1.15*(1-bury*.75))*(.8+.3*h(i)+.1*Math.sin(v*19+i)),1);if(bury>.5){for(let i=0;i<3;i++)fire(V(.80+(i-1)*.07,YK+.13,-.50),.20,.27*(1+.15*Math.sin(v*21+i*2)),cl(bury*2-1))}
   w.P[0].position.set(.75,YK+mix(1,.35,bury),mix(.1,-.1,bury));w.P[0].color.setHex(0xff9a48);w.P[0].intensity=mix(12,4,bury)*(1+.12*Math.sin(v*31));w.P[0].distance=mix(12,4,bury);
   roomLight(1,-1.0,-2.7,-.6,mix(5,9,bury),0xffc890,8);
   if(bury<.7)for(let i=0;i<24;i++){const a=((v*.5+i/24)%1);puff(V(.92+Math.sin(i*2+v)*.12*(1+a),YK+.8+a*1.7,-.9),.4+a*.7,i+v*.4,.6*(1-bury/.7)*Math.min(1,a*5),[.36,.32,.33])}
   {const pt=Math.sin(v*13),pat=o=>{o.armR=[[.36,.74],[.54,.52+.09*pt]];o.armL=[[-.1,.70],[.38,.46-.09*pt]];o.lean+=-.13-.02*pt;o.crouch=.35};
   play('cook',[-.36,YK,-1.05],v,2,[[0,{eyes:'dot',mouth:'grit',look:.8,lookY:-.5,brow:.4,armL:FWD(-1),armR:PT(1)}],[21.95,{eyes:'mad',mouth:'grit',fn:pat,sweat:1}],[23.35,{eyes:'shut',mouth:'o',armR:HEAD(1),armL:HIP(-1),fn:null,crouch:0}],[23.85,{eyes:'happy',mouth:'grin',look:.2,sweat:0,armR:THUMB,armL:PROUD(-1)}]]);
   play('boy2',[-1.35,YK,-1.35],v,7,[[0,{eyes:'shut',mouth:'grit',armL:FACE(-1),armR:[[.34,.98],[.12,1.24]],tilt:-.08}],[22.7,{eyes:'dot',look:.7,mouth:'o',armR:DN(1),armL:DN(-1),tilt:.05}],[23.6,{eyes:'wide',mouth:'grin',armL:UP(-1),armR:UP(1),fn:o=>{o.bob+=Math.abs(Math.sin(v*8))*.09}}]])}}
  if(f>0)smokeChan(v,f,1);
  roomLight(2,4.45,-2.35,.9,3.2,0xffa060,5);roomLight(3,7.85,-1.7,.9,3.0,0x9fc4ff,5);
  if(v>28.2)lids(v,29.55);else{w.lid.forEach(g=>g.visible=false)}
  if(v>28.4&&v<30.6){for(let i=0;i<30;i++){const a=((v*.5+i/30)%1);puff(V(9.8+h(i)*5.2,-.5+a*1.9,-.35),.5+a*.8,i+v*.3,.34*(1-ss(v,29.9,30.6))*Math.sin(a*3.14),[.80,.83,.88])}}
  if(v>28.2&&v<38.9){const cy=(v*2.05)%1,th=v>29.2&&v<32.2?(cy<.45?ss(cy,0,.45):1-ss(cy,.45,1)):0,toss=o=>{o.armR=[[.36,mix(.70,1.02,th)],[mix(.34,.60,th),mix(.52,1.28,th)]];o.armL=[[-.30,mix(.70,.95,th)],[mix(-.05,.10,th),mix(.50,1.2,th)]];o.lean+=mix(-.16,.10,th);o.sq+=.05*(th-.5)};
   const wk=(a,b,sp)=>v>a?(Math.min(v,b)-a)*sp:0,run=v>33.3;const mx=11.25-wk(33.35,37.2,1.75),wx=13.75-wk(33.5,37.6,.55);
   play('man',[mx,.02,-1.15],v,3,[[0,{eyes:'mad',look:.7,lookY:-.4,mouth:'grit',brow:.4,sweat:1,fn:toss}],[32.35,{eyes:'dot',mouth:'flat',look:.4,lookY:1,armR:[[.36,1.0],[.16,1.30]],armL:HIP(-1),fn:null}],[33.3,{eyes:'dot',look:-.9,lookY:.2,mouth:'grit',lean:.10,armL:[[-.3,.92],[-.22,1.1]],armR:[[.3,.92],[.2,1.1]],fn:o=>{o.walk=(v-33.3)*10}}]]);
   play('mom',[wx,.02,-1.2],v,0,[[0,{eyes:'dot',look:-.6,lookY:-.6,mouth:'smile',armR:HIP(1),fn:o=>{const q=Math.sin(v*14);o.armL=[[-.36,.72],[-.52,.50+.10*q]];o.crouch=.30;o.lean+=.10}}],[32.2,{crouch:0,eyes:'happy',mouth:'smile',look:-.2,lookY:0,armL:PROUD(-1),armR:PROUD(1),fn:null}],[33.4,{eyes:'wide',lookY:1,mouth:'o',look:-.4,armR:FACE(1)}],[34.6,{eyes:'dot',look:-.8,lookY:.6,mouth:'flat',crouch:.35,armL:FACE(-1)}],[37.35,{eyes:'shut',crouch:1,mouth:'grit',armL:HEAD(-1),armR:HEAD(1),shake:1}],[38.75,{eyes:'wide',shake:0}]])}
  if(v>30.5)for(let j=0;j<4;j++)for(let i=0;i<10;i++){const a=(v*.5+i/10+j*.13)%1;puff(V([10.4,11.7,13.0,14.2][j]+.04+Math.sin(i+v)*.03+a*.1,-.85+a*1.5,-.2),.24+a*.5,i+v*.4,.5*ss(v,30.5,32)*(1-a),[.82,.86,.92])}
  wisps(v,ss(v,31.2,33.4)*mix(.75,1,ss(v,33.4,35)));
  if(v>32.2){const k=ss(v,32.2,35.6);mist(v,60,0,24,.3,-2,-18,.36*k,[.93,.88,.86],3.6);mist(v+9,22,3,20,.15,.2,-2.5,.24*k,[.95,.92,.92],2.0)}
  if(v>35.3){const e=(v-38.25);const z=e<0?-3+e*24:-3+e*30;plane(11.9+Math.sin(v)*.1,5.6-.0*e,z,-Math.PI/2,.04*Math.sin(v*2),0,v)}}},
// 6. PILOT
{a:38.98,m:'air',set:'C',cam:v=>{const k=ss(v,38.9,40.7);return{p:[mix(.55,.25,k),mix(.95,.92,k),mix(3.1,2.75,k)],l:[0,.62,-.2],fov:40,focus:3.0,ap:.35,roll:.03*Math.sin(v*2)}},sh:v=>.008,
 act:v=>{play('pilot',[0,-.50,-.1],v,9,[[0,{sit:true,eyes:'lid',mouth:'flat',look:-.9,lookY:-.5,tilt:.10,armL:[[-.36,.62],[-.24,.5]],armR:[[.36,.62],[.24,.5]]}],[39.12,{look:.1,lookY:0,eyes:'dot',tilt:-.03,armR:[[.38,.86],[.24,1.02]],fn:o=>lips(o,v,'pilot')}],[39.75,{eyes:'lid',look:.7,tilt:.10,armL:SHRUG(-1),fn:o=>lips(o,v,'pilot')}]]);for(let i=0;i<22;i++){const z=-14-h(i)*40,x=(h(i+3)-.5)*46;puff(V(x+Math.sin(v+i)*.5,-7+h(i+5)*5+((v*2+i)%3),z),9+h(i)*8,i,.45,[.96,.88,.82])}}},
// 7. BREAKFAST
{a:40.64,m:'under',face:'B',cam:v=>path(v,[
  [0,0,{p:[-.40,-3.1,5.0],l:[-.40,-3.55,-1.2],fov:50,focus:6.1,ap:.3}],
  [41,43.6,{p:[-.50,-3.4,4.35],l:[-.48,-3.72,-1.2],fov:49,focus:5.4,ap:.35}],
  [44.2,47,{p:[-.34,-3.4,3.5],l:[-.34,-3.68,-1.2],fov:49,focus:4.9,ap:.35}]]),
 act:v=>{w.stove.visible=w.pot.visible=true;w.stove.scale.set(1,1,1);for(let i=0;i<3;i++)fire(V(.80+(i-1)*.07,YK+.13,-.50),.20,.27*(1+.15*Math.sin(v*21+i*2)));w.P[0].position.set(.7,YK+.4,-.0);w.P[0].color.setHex(0xff9a48);w.P[0].intensity=6*(1+.12*Math.sin(v*31));w.P[0].distance=5;roomLight(1,-.9,-2.6,.3,13,0xffc890,9);smokeChan(v,1,1);
  for(let i=0;i<12;i++){const a=((v*.4+i/12)%1);puff(V(.92+Math.sin(i*2+v)*.12,YK+1.0+a*.9,-1.1),.25+a*.5,i+v*.3,.30*Math.sin(a*3.14),[1,.97,.92])}
  const hop=(k,s0)=>o=>{const j=Math.abs(Math.sin(v*k+s0));o.bob+=j*.10;o.sq+=-.06*(.5-j)},bw=(x=0,y=.78,k=1.1,f2=null)=>o=>{o.front=bowl(x,y,k,0);f2&&f2(o)};
  play('mom',[-1.62,YK,-1.6],v,0,[[0,{eyes:'happy',mouth:'smile',look:.5,armL:FWD(-1),armR:FWD(1),fn:bw()}],[43.3,{eyes:'dot',look:.8}],[45.62,{eyes:'lid',mouth:'flat',look:0,tilt:.09,fn:bw(0,.72)}]]);
  play('cook',[.10,YK,-1.45],v,2,[[0,{eyes:'happy',mouth:'smile',look:.5,armL:HIP(-1),fn:o=>{const q=Math.sin(v*5);o.armR=[[.38,.92],[.45+.05*q,.95+.04*q]];o.front=ladle(-.5+.25*q)}}],[42.2,{look:-.3,mouth:'grin',tilt:-.05,fn:o=>{o.armR=[[.38,.92],[.45,.95]];o.front=ladle(-.5)}}],[43.35,{eyes:'dot',look:-.7,lookY:-.5,mouth:'smile'}],[44.18,{eyes:'dot',mouth:'flat',armR:[[.40,.86],[.54,1.06]],armL:HIP(-1),fn:o=>{o.front=cassava(.47,1.16,.8*back(v,44.2,44.45),.25+.12*Math.sin(v*6));lips(o,v,'ans')}}],[45.0,{eyes:'lid',mouth:'flat',tilt:.08,look:0,lookY:0,armL:SHRUG(-1),fn:o=>{o.front=cassava(.47,1.16,.8,.25);lips(o,v,'ans')}}]]);
  play('girl',[-1.05,YK,-.72],v,6,[[0,{eyes:'happy',mouth:'grin',look:.4,lookY:.4,armL:FWD(-1),armR:FWD(1),fn:bw(0,.78,1.1,hop(7,0))}],[44.55,{eyes:'wide',mouth:'grin',look:.8,lookY:.6,fn:bw()}],[45.28,{eyes:'lid',mouth:'sad',look:.2,tilt:.12,crouch:.18,fn:bw(0,.66)}]]);
  play('boy2',[-.50,YK,-.58],v,7,[[0,{eyes:'wide',mouth:'grin',look:.6,lookY:.8,armL:UP(-1),armR:FWD(1),fn:bw(.08,.78,1.1,hop(8.5,1))}],[43.2,{armL:UP(-1),look:.5,lookY:1,fn:bw(.08,.78,1.1,o=>{hop(10,0)(o);lips(o,v,'kid')})}],[44.25,{eyes:'wide',mouth:'o',fn:bw(.08,.78)}],[45.42,{eyes:'lid',mouth:'sad',look:0,lookY:-.4,tilt:-.14,crouch:.28,armL:DN(-1),fn:bw(.08,.62)}]])}}];
SH.forEach((q,i)=>q.a=CUT[i]);const shot=v=>{let k=SH[0];for(const x of SH)if(v>=x.a)k=x;return k};
const col3=(u,c)=>u.setRGB(...c),mm=(a,b,k)=>typeof a==='number'?mix(a,b,k):mv(a,b,k);
function setup(v){const S=shot(v);let m=MOOD[S.m];uT.value=v;const c=S.cam(v);if(S.m2){const k=ss(c.p[1],-1.2,1.2),b=MOOD[S.m2];const hx=(a,b)=>'#'+C3(0,0,0).setHex(a).lerp(C3(0,0,0).setHex(b),k).getHexString();m={sky:m.sky.map((q,i)=>mv(q,b.sky[i],k)),star:0,moon:m.moon,mk:0,cl:mv(m.cl,b.cl,k),ck:mix(m.ck,b.ck,k),sun:[mv(m.sun[0],b.sun[0],k),parseInt(hx(m.sun[1],b.sun[1]).slice(1),16),mix(m.sun[2],b.sun[2],k)],hemi:[parseInt(hx(m.hemi[0],b.hemi[0]).slice(1),16),parseInt(hx(m.hemi[1],b.hemi[1]).slice(1),16),mix(m.hemi[2],b.hemi[2],k)],fog:[mv(m.fog[0],b.fog[0],k),mix(m.fog[1],b.fog[1],k),mix(m.fog[2],b.fog[2],k)],env:mix(m.env,b.env,k),tint:mv(m.tint,b.tint,k),ex:mix(m.ex,b.ex,k)}}
 w.set.T.visible=S.set!=='C';w.set.C.visible=S.set==='C';const B=S.face==='B';w.faceA.visible=w.shS.visible=!B;w.faceB.visible=w.chS.visible=B;w.stove.visible=w.plan.m.visible=w.clods.visible=w.plane.visible=false;w.lid.forEach(g=>g.visible=false);for(const n of NAMES)act[n].m.visible=false;w.P.forEach(p=>{p.intensity=0;p.color.setHex(0xffa050)});glows.forEach(g=>g.visible=false);gn=fn=pn=en=dn=rn=0;
 col3(w.sky.a.value,m.sky[0]);col3(w.sky.b.value,m.sky[1]);col3(w.sky.c.value,m.sky[2]);w.sky.star.value=m.star;w.sky.moon.value.set(...m.moon);w.sky.mk.value=m.mk;col3(w.sky.cl.value,m.cl);w.sky.ck.value=m.ck;w.hemi.color.setHex(m.hemi[0]);w.hemi.groundColor.setHex(m.hemi[1]);w.hemi.intensity=m.hemi[2];w.L.color.setHex(m.sun[1]);w.L.intensity=m.sun[2];s.fog.color.setRGB(...m.fog[0]);s.fog.near=m.fog[1];s.fog.far=m.fog[2];s.environmentIntensity=m.env;TINT=m.tint;
 let{p,l,roll=0,fov=40,focus=6,ap=.5}=c;p=[...p];l=[...l];const sh=S.sh?S.sh(v):0;if(sh){const a=Math.sin(v*41)+.5*Math.sin(v*67+1),b=Math.sin(v*47+2)+.5*Math.sin(v*73);l[0]+=a*sh*1.3;l[1]+=b*sh*1.5;roll+=a*sh*.25}
 l[0]+=.025*Math.sin(v*1.3);l[1]+=.02*Math.sin(v*1.9);p[0]+=.04*Math.sin(v*1.1);cam.position.set(...p);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(...l);cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld();w.skyM.position.copy(cam.position);
 S.act(v);FI.count=fn;PU.count=pn;EM.count=en;DT.count=dn;RD.count=rn;for(const x of[FI,PU,EM,DT,RD])x.instanceMatrix.needsUpdate=true;if(PU.instanceColor)PU.instanceColor.needsUpdate=true;if(EM.instanceColor)EM.instanceColor.needsUpdate=true;pa.needsUpdate=fg.attributes.sd.needsUpdate=true;
 const ext=S.set==='C'?5:Math.max(7,Math.min(17,Math.abs(p[2])*1.25));w.L.target.position.set(p[0],S.set==='C'?0:Math.max(-7,Math.min(2,l[1])),S.set==='C'?0:-2);w.L.position.set(...m.sun[0]).normalize().multiplyScalar(60).add(w.L.target.position);const k=w.L.shadow.camera;k.left=k.bottom=-ext;k.right=k.top=ext;k.near=5;k.far=130;k.updateProjectionMatrix();return{focus,ap,ex:m.ex}}
