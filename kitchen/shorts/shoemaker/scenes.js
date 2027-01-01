// every shot of the film. NEW.x(u): u = seconds since the shot began
const bhead=(n,x,y,s,r=0)=>at(x,y,()=>per(n,FT,{x:0,y:0,s:1,noshadow:1,mute:1,q:{...D0,...attn(n),yaw:0,by:0,gx:0,back:1}}),r,s);
const topHalf=f=>{c.save();c.beginPath();c.rect(X0,Y0,WW,DK+4-Y0);c.clip();f();c.restore()};
// Wilhelm before the uniform: bent, tired. With the uniform: chest out, chin up
const BENT={hy:16,hd:10,lean:.07,hp:.25},TALL={hy:-6,lean:-.03,hp:-.3,sq:1.02};

// ==== 1 the impossible interrogation
const SLAM=.16,DK=-140;
const coins=(u)=>{const R=rnd('coin3');for(let i=0;i<11;i++){const vx=(R()-.5)*620,v0=420+R()*520,x0=50+(R()-.5)*90,G=2600;let t=u-SLAM,y=0,x=x0,v=v0;if(t<0)break;const T1=2*v0/G;if(t<T1){y=v0*t-G*t*t/2;x=x0+vx*t}else{const t2=t-T1,v1=v0*.38,T2=2*v1/G;x=x0+vx*T1+vx*.5*Math.min(t2,T2+.25);y=t2<T2?v1*t2-G*t2*t2/2:0}const sp=Math.abs(Math.cos(t*16+i));at(x,DK+6+(i%3)*9-y,()=>S(El(0,0,19,y>2?4+15*sp:7),i%3?'#e0b040':'#d3d6d8',4.5))}};
const police=(u,cam,o={})=>{put('police','back',cam);lamp(u,o.lamp??hit(u,SLAM,.05,.9));chairB(268,-10);
 if(!o.noso)act('so',u,{x:268,y:8},o.so||[[0,{yaw:-.5,by:-.35,gx:-.5,gy:-.05,...attn('so')}]],o.sof||[[0,'sincere']]);
 if(!o.nopo)act('po',u,{x:-268,y:12},o.po,o.pof);
 put('police','light',cam);at(0,DK,()=>put('police','desk',cam));
 const fl=o.slam?cl(u/SLAM)**2:1,j=o.slam?thud(u,SLAM,70,.36):o.bang!=null?thud(u,o.bang,60,.34):0,w=o.slam?SLAM:o.bang??9;
 at(mix(-50,58,fl),DK+4-(1-fl)*330+thud(u,w+.01,30,.22),()=>sack(1),(1-fl)*-.35+hit(u,w,.05));at(mix(-46,-92,fl),DK-2-(1-fl)*500+thud(u,w+.03,50,.28),()=>pick(.72,.3),(1-fl)*-.5+hit(u,w,.08,.4));
 at(-440,DK+5+j,()=>coffee(1.05),j*-.004);at(182,DK+26+j*1.25,()=>coffee(.9),j*.005);if(o.slam)coins(u);else for(const [x,y,i] of [[-10,30,1],[126,20,0],[150,36,2],[-172,34,1]])at(x,DK+y,()=>S(El(0,0,19,7),i?'#e0b040':'#d3d6d8',4.5))};
NEW.a1=u=>shot(kf(u,[0,-118],[.5,-4,.42])+hit(u,SLAM,16,.35),kf(u,[0,-352],[.5,-322,.42])+hit(u,SLAM+.01,26,.35),kf(u,[0,1.86],[.5,1.3,.42]),k=>police(u,k,{slam:1,
 po:[[0,{nb:1,yaw:.5,by:.3,gx:.7,gy:.1,lean:-.02,hy:-10,A:[70,-330,'rel',null,-1],B:[206,-350,'rel',null,1],az:1}],[.01,{A:[120,-76,'rel',null,1],B:[250,-82,'rel',null,-1],lean:.2,hy:22},SLAM-.01,'i'],[.34,{lean:.15,hy:8,A:[-118,-62,'rel',null,1]},.2],[.5,{B:[196,-170,'rel',null,-1],hr:.05},.16,'b'],[.86,{B:[150,-262,'rel',null,-1],A:[-160,-250,'rel',null,1],hr:-.04,lean:.1},.16,'b']],pof:[[0,'furious']],
 so:[[0,{yaw:-.5,by:-.35,gx:-.5,gy:-.05,...attn('so')}]],sof:[[0,'neutral'],[.9,'sincere',.2]]}));
const POL={po:[[0,{nb:1,yaw:.5,by:.3,gx:.7,lean:.1}]],pof:[[0,'angry']]};
NEW.a2=u=>shot(252,-366,2.05,k=>police(u,k,{...POL,lamp:0,so:[[0,{yaw:-.5,by:-.35,gx:-.5,...attn('so')}],[.05,{hp:.35},.1],[.18,{hp:-.1},.14]],sof:[[0,'sincere']]}));
NEW.a3=u=>shot(-236+hit(u,.1,7),-372+hit(u,.1,9),kf(u,[0,3.1],[.02,3.3,.5]),k=>police(u,k,{noso:1,lamp:0,bang:.08,po:[[0,{nb:1,yaw:.4,by:.3,gx:.4,hp:0,lean:0}],[.03,{lean:.1,hp:-.1,hr:-.05},.1,'b']],pof:[[0,'furious']]}));
NEW.a4=u=>shot(252,-362,1.86,k=>police(u,k,{...POL,lamp:0,so:[[0,{yaw:-.5,by:-.35,gx:-.5,...attn('so')}],[.34,{A:sal('so',-.5),az:2,hp:-.35,sq:1.015},.14,'o'],[.95,{gx:-.1,yaw:-.3},.15]],sof:[[0,'sincere'],[.5,'proud',.2]]}));
const work=(t,cam)=>{put('work','back',cam);const u=t,T=[.5];const L=[[0,{yaw:.3,by:.2,lean:.07,gx:.2,gy:.75,hp:.42,az:2,A:[-130,-150,'grip',-.7,1],B:[192,-88,'rel',2.5,-1]}]];for(const h of T)L.push([h-.24,{A:[-142,-204,'grip',-1.0,1],hr:-.03},.17,'o'],[h-.05,{A:[40,-150,'grip',1.56,1],hr:.03},.07,'i'],[h+.06,{A:[26,-158,'grip',1.25,1]},.12]);
 L.push([.95,{A:[-92,-110,'grip',-.35,1],gy:-.05,gx:.45,hp:0,yaw:.5,lean:.03},.4]);L.sort((a,b)=>a[0]-b[0]);act('wil',u,{x:-20,y:6,pA:()=>hammer(.86)},L,[[0,'tired'],[.95,'deadpan',.2]]);
 at(0,DK,()=>put('work','bench',cam));const k=T.reduce((a,h)=>a+thud(u,h,-6,.12),0);at(130,DK-99+k,()=>at(0,0,()=>boot(.7),Math.PI),0,-1,1);
 for(const h of T){const v=(u-h)/.2;if(v>0&&v<1)for(const a of [-2.3,-1.7,-1.1])Ln(`M${140+Math.cos(a)*(26+v*30)},${DK-130+Math.sin(a)*(26+v*30)} l${Math.cos(a)*16*(1-v)},${Math.sin(a)*16*(1-v)}`,6,'#fff3c4')}};


NEW.a5=u=>shot(18,-270+hit(u,.5,7,.2),kf(u,[0,1.62],[.7,1.5,.6]),k=>work(u,k));

// ==== 2 buying authority
NEW.b1=u=>shot(10,-120,1.14,k=>{put('street','sky',k,.5);put('street','back',k);const x=-300+u*480,w=x-420;
 // saluting lasts exactly as long as the captain
 const greet=(n,X,Y,s,K)=>{const a=(X-190+300)/480,b=(X+150+300)/480;act(n,u,{x:X,y:Y,s},[[0,{yaw:-.5,by:-.3,gx:-.7}],[a,{hp:-.35,sq:1.03,hy:-8,lean:-.05},.12,'o'],[a+.34,{yaw:.45,gx:.6},.3],[b,{hp:0,sq:1,hy:0,lean:0},.18],[b+.14,{yaw:.75,gx:.9,gy:-.5,hp:-.3},.2]],[[0,K],[a-.1,'sincere',.12],[b+.1,'deadpan',.15]])};
 greet('old',-330,88,.86,'neutral');greet('lad',-40,92,.86,'neutral');greet('gen',260,92,.88,'deadpan');put('street','lamp',k);
 per('off',u,{x,y:196,s:.98,walk:x/.98,S0:230,lift:34,q:{...D0,yaw:.62,by:.6,gx:.4,hp:-.35,lean:-.03,...swing('off',x/.98,230,1,60)},f:ex('confident')});
 per('wil',u,{x:w,y:236,s:1,walk:w*1.25,S0:130,lift:16,q:{...D0,...BENT,yaw:.5,by:.5,gx:Math.sin(u*3.4)>.3?-.8:.7,A:[-96,-50,'rel',null,1],B:[88,-44,'grip',.2,-1]},pB:()=>at(30,34,()=>boot(.55,'#6e4023'),.25),f:ex('tired')});
 dog(u,{x:330,y:352,s:.72,f:-1,yaw:.5,gx:.5,gy:-.5,lid:.4,hr:-.04,wag:.15})});
// shop front: the uniform stands outside
SETS.front=()=>{layer('front','back',()=>{B(X0,Y0,WW,1720,'#a8604a');for(let i=0;i<150;i++)B(X0+Math.floor(rn()*26)*78,Y0+Math.floor(rn()*48)*36,70,28,rn()<.5?'rgba(255,220,190,.1)':'rgba(60,10,10,.1)');
 B(-560,-1010,1120,1010,'#4f6b5f',8);B(-590,-1030,1180,170,'#33463d',8);B(-570,-1012,1140,134,'#3e5a4e',5);fs(86);c.fillStyle='#f0cf7a';c.fillText('SECOND-HAND CLOTHES',0,-915,1080);
 B(-510,-800,700,640,'#33463d',6);B(-486,-776,652,592,gr(-776,-184,'#5d7a80','#38505a'),5);c.save();c.beginPath();c.rect(-486,-776,652,592);c.clip();Ln('M-486,-640 H166',8,'#c9a25a');for(let i=0;i<8;i++){const x=-440+i*84,q=['#54604a','#7e3f4c','#3f5d73','#a3834c','#54485e','#8c5a3c','#5c6f66','#704050'][i];S(`M${x-34},-590 L${x},-626 L${x+34},-590 L${x+40},-250 L${x-40},-250Z`,q,5)}c.fillStyle='rgba(255,255,255,.1)';c.fill(new Path2D('M-420,-184 L-180,-776 L-60,-776 L-300,-184Z'));c.restore();B(-530,-160,740,40,'#33463d',5);
 B(250,-800,250,800,'#33463d',7);B(276,-774,198,420,'#7fa0a0',5);B(276,-320,198,290,'#3e5a4e',5);S(El(290,-350,11),'#dcae3c',4);B(-620,-30,1240,40,'#8d8273',6);B(X0,0,WW,54,'#cfc2a6',6);B(X0,54,WW,18,'#9a8d76',5);cobble(72,'#a79a8a','#857866')})};
const sale=(x,y,s=1,r=0)=>at(x,y,()=>{Ln('M-150,-150 L-60,-230 M150,-150 L60,-230',5,'#3b2c1d');S(RR(-235,-150,470,230,12),'#f4e7c6',8);Ln(RR(-218,-133,436,196,8),5,'#a9342f');fs(76);c.fillStyle=INK;c.fillText('AUTHORITY',0,-52,410);fs(94);c.fillStyle='#a9342f';c.fillText('50% OFF',0,42,410)},r,s);
const pole=(x,y)=>at(x,y,()=>{c.fillStyle='rgba(25,12,18,.25)';c.fill(El(0,4,90,13));Ln('M0,0 V-300',19);Ln('M0,0 V-300',12,'#8f6337');S(RR(-62,-13,124,16,8),'#8f6337',6.5);Ln('M-60,-300 H60',17);Ln('M-60,-300 H60',10,'#8f6337')});
const front=(u,cam,on)=>{put('front','back',cam);sale(64,-632,1,Math.sin(u*1.7)*.012);if(on)pole(64,110);else mannequin(64,110,.98,u)};
NEW.b2=u=>shot(10,-190,1.14,k=>{front(u,k);
 const x=600-250*sm((u-.95)/.75),mv=u>.95&&u<1.7;act('old',u,{x,y:170,s:1,...(mv?{walk:x,S0:140}:{})},[[0,{yaw:-.5,by:-.45,gx:-.5}],[1.72,{gy:-.2,hp:-.2},.12],[2.06,{A:sal('old',-.5),hp:-.35,sq:1.02,az:2},.13,'o']],[[0,'neutral'],[1.66,'shocked',.12],[2.0,'sincere',.2]]);
 const w=-560+270*sm(u/.8);act('wil',u,{x:w,y:180,...(u<.8?{walk:w*1.3,S0:120,lift:16}:{})},[[0,{nb:1,...BENT,yaw:.5,by:.45,gx:.5}],[.7,{gx:.9,gy:-.1},.15],[.95,{yaw:.6,hp:0,hy:6,lean:.03},.25],[2.3,{gx:1},.1]],[[0,'tired'],[.85,'confused',.2],[1.5,'suspicious',.25],[2.2,'blank',.15]])});
NEW.b3=u=>shot(-250,-212,2.0,k=>{front(u,k);act('wil',u,{x:-290,y:180},[[0,{nb:1,yaw:.55,by:.4,gx:1,gy:-.05,hy:6,hp:0,lean:.03}],[.24,{gx:.45,gy:.1},.1],[.46,{yaw:.05,gx:0,gy:0},.16],[.66,{hr:.04,hp:.08},.2]],[[0,'blank'],[.24,'suspicious',.12],[.6,'sly',.22]])});
NEW.b4=u=>shot(-250,-212,2.0,k=>{front(u,k,1);act('cap',u,{x:-290,y:180},[[0,{nb:1,yaw:.05,by:.05,gx:0,hy:4}],[.02,{...TALL},.18,'b'],[.25,{yaw:.3,gx:.5},.15]],[[0,'sly'],[.2,'confident',.15]])});

// the only one who is not impressed
NEW.b5=u=>shot(-20,kf(u,[0,-86],[.3,-62,.5]),kf(u,[0,1.2],[.3,1.3,.5]),k=>{put('front','back',k);sale(64,-632,1,Math.sin(u*1.7)*.012);act('cap',u,{x:-170,y:180},[[0,{nb:1,...TALL,yaw:.35,by:.3,gx:.4,gy:-.3}],[.34,{gx:.7,gy:.8},.1],[.84,{gx:-.7,gy:-.1,yaw:.1},.14]],[[0,'proud'],[.36,'nervous',.14]]);
 const D=TR(u,[[0,{yaw:.9,gx:.4,gy:-.5,hr:-.12,hy:0,hd:0,lid:.16,br:4}],[.16,{hr:.16,hy:44,hd:16,yaw:.95,gy:.1},.13],[.27,{hy:38},.05],[.34,{hy:45},.05],[.41,{hy:38},.05],[.48,{hy:0,hd:0,hr:-.14,gy:-.8,lid:.34},.14],[.76,{yaw:0,gx:0,gy:.1,hr:.05,lid:.5,br:-2},.14]]);dog(u,{x:150,y:286,s:.92,f:-1,...D,nb:1,wag:.02})});

// ==== 3 testing his new powers
const RX=[-316,-168,-20,126,258],RY=[92,72,96,74,98],RS=.74,CX=372,CY=455;
const salB=[126,-300,'flat',null,1];
const yard=(k)=>put('yard','back',k);
NEW.c1=u=>shot(18,-40,1.15,k=>{yard(k);const s0=.5;
 SLD.forEach((n,i)=>{const d=s0+i*.02,K={thin:[[0,{yaw:.7,gx:.8}]],mus:[[0,{yaw:-.6,gx:-.7}]],fat:[[0,{yaw:-.3,gx:.2,gy:.6,A:[38,-176,'grip',-.1,-1],az:2}]],sho:[[0,{yaw:-.3,gx:-.1,gy:.7,A:[20,-120,'grip',0,-1],B:[48,-112,'rel',null,1],az:1}]],so:[[0,{yaw:.5,gx:.6,A:[-60,-80,'rel',null,1]}]]}[n];
  K.push([d,{yaw:.45,gx:.8,gy:0,hp:-.25,sq:1.03,hy:-14},.06],[d+.08,{hy:0,sq:1},.08]);if(n==='fat')K.push([d+.02,{A:[-CH.fat.W*.9,-CH.fat.len-60,'flat',-.3,-1]},.12,'o']);else if(n==='so')K.push([d+.02,{A:sal('so',.45),az:2},.12,'o']);else if(n==='sho')K.push([d+.02,{A:[-70,-170,'rel',0,-1],B:[74,-176,'rel',0,1]},.08],[d+.42,{A:[-10,-116,'rel',0,-1],B:[36,-116,'rel',0,1],gy:.3},.1],[d+.6,{gy:0,gx:.8},.1]);else K.push([d+.02,attn(n),.1,'o']);
  act(n,u,{x:RX[i],y:RY[i],s:RS,pA:n==='fat'?()=>sand(.9):0},K,[[0,n==='fat'?'relieved':'neutral'],[d,'shocked',.06],[d+(n==='sho'?.5:.3),n==='fat'||n==='so'?'proud':'deadpan',.15]]);
  if(n==='sho'){const v=u-d,y=v<0?-148:v<.46?-148-Math.sin(v/.46*3.1416)*190+v*16:-140;at(RX[i]+10,RY[i]+y,()=>sand(.72),v>0&&v<.46?v*13.66:0)}});
 act('cap',u,{x:CX,y:CY},[[0,{nb:1,yaw:-.5,by:-.4,gx:-.6,hp:.1,hy:10}],[.24,{A:[-118,-205,'rel',null,-1]},.16,'b'],[.62,{gx:-.95,lean:-.03,hy:0},.1],[.8,{A:rest('cap',-1)},.25]],[[0,'nervous'],[.58,'shocked',.1]])});
// the domino: the last one tips over, everybody holds on to the next one, the first one goes down saluting
const DOM={sho:[1.02,-.92],fat:[1.2,-1.02],mus:[1.34,-1.14],thin:[1.48,-1.28],so:[1.66,-1.53]};
const fallen=(n,u)=>{const [a,e]=DOM[n],v=(u-a)/.52;if(v<0)return 0;if(v<1)return e*v**2.3;return e*(1-.07*Math.sin(Math.min(1,(v-1)/.35)*3.1416))};
const dominos=u=>{[4,3,2,1,0].forEach(i=>{const n=SLD[i],F=fallen(n,u),us=i%2?-1:1,d=.42+i*.03,a=DOM[n][0],q=TR(u,[[0,{...D0,...attn(n),yaw:.45,gx:.6,up:0,us,...(n==='so'?{B:salB,bz:2}:{})}],[d,{up:1,hp:-.1},.14,'b']]),w=n==='sho'&&u>d+.12&&F>-.05?Math.sin(u*19)*.1:0;
 if(n!=='so'&&u>a-.16){const g=sm((u-a+.16)/.12);q.A=[mix(q.A[0],-168,g),mix(q.A[1],-196,g),'rel',null,1];q.yaw=-.5;q.gx=-.7;q.az=2}if(n==='sho'&&w)q.B=[120,-190+Math.sin(u*19)*44,'rel',null,1];if(n==='so'&&u>a-.1)q.gx=.9;if(u>a-.34&&u<a+.5){const k=Math.sin(cl((u-a+.34)/.84)*3.1416);q.up=1+.45*k*Math.sin(u*23+i*2);q.hr=(q.hr||0)+.07*k*Math.sin(u*17+i);if(n!=='so'&&n!=='sho')q.B=[mix(q.B[0],128,k),mix(q.B[1],-196+Math.sin(u*21+i)*38,k),'rel',null,1]}
 if(u>2.2){q.up=1-sm((u-2.2)/.2)}
 per(n,u,{x:RX[i],y:RY[i],s:RS,noshadow:F<-.5,q:{...q,nb:1,lean:w/.62,fall:F},f:ex(n==='so'?'proud':u<a-.2?'deadpan':F<=DOM[n][1]*.97?'blank':'shocked')})});
 const z=(u-1.66-.5)/.5;if(z>0&&z<1){c.globalAlpha=(1-z)*.8;for(let e=0;e<6;e++)S(El(-700+e*90,RY[0]+12-z*14,26+z*18,15+z*8),'#dcc9a4',0);c.globalAlpha=1}};
NEW.c4=u=>shot(kf(u,[0,-15],[1.1,-286,1.05])+hit(u,2.17,7,.25),kf(u,[0,-60],[1.1,-96,1])+hit(u,2.17,14,.25),kf(u,[0,1.3],[1.1,1.03,1]),k=>{yard(k);dominos(u);act('cap',u,{x:CX,y:CY},[[0,{nb:1,yaw:-.5,by:-.4,gx:-.7,hp:-.15}],[.04,{A:[-100,-285,'rel',null,-1]},.14,'b'],[.8,{A:rest('cap',-1)},.25],[1.25,{gx:-.9,gy:.2},.2],[1.9,{gx:-1,gy:.5},.2]],[[0,'confident'],[1.1,'suspicious',.2],[1.5,'shocked',.14],[2.2,'blank',.1]])});
NEW.c5=u=>shot(0,-235,kf(u,[0,1.58],[.3,1.68,1.0]),k=>{put('yard','back',{x:0,y:0});at(268,-6,()=>dominos(2.9+u),0,.7);act('cap',u,{x:112,y:150},[[0,{nb:1,yaw:-.45,by:-.1,gx:-.9,gy:.5}],[.1,{yaw:.02,gx:-.02,gy:.05},.2],[.62,{hp:.1,B:[46,-196,'rel',null,1]},.25]],[[0,'blank'],[.2,'deadpan',.15],[1.1,'sly',.2]])});

// ==== 4 the takeover
NEW.d1=u=>shot(kf(u,[0,-70],[.05,-40,1.2]),kf(u,[0,-600],[.05,-470,1.2]),1.12,k=>{put('map','back');const q=mix(.2,.86,sm(u/1.2)),[x,y,a]=railAt(q);at(x,y-4,()=>train(u),a,1.05);label('BERLIN',-310,-1090,92);label('KÖPENICK',140,-470,92)});
const TEN=['cap','so','fat','mus','thin','k6','sho','k7','k8','k9','ka'];
NEW.d2=u=>shot(-85,-200,kf(u,[0,1.0],[.02,1.16,1.6]),k=>{put('hall','back',k);const s=.62;
 TEN.map((n,i)=>{const r=i?Math.ceil(i/2):0,b=i?(i%2):0,v=-120+u*430-(i?r*132+(b?0:40):0),p=cl(v/120);return [n,Math.min(0,v),mix(b?92:150,-22,p),p,v]}).sort((a,b)=>a[2]-b[2]).forEach(([n,x,y,p,v])=>{if(p>=1)return;per(n,u,{x,y,s:mix(s,s*.88,p),walk:v/s,S0:170,lift:34,noshadow:p>.3,q:{...D0,...(n==='cap'?TALL:{}),yaw:mix(.6,.1,p),by:mix(.6,.1,p),gx:.4,hp:-.25,...swing(n,v/s,170,1,48)},f:ex(n==='cap'?'confident':n==='so'?'proud':'deadpan')});if(p>0){c.save();c.beginPath();c.rect(-153,-480,306,446);c.clip();c.fillStyle=`rgba(45,31,28,${p*.9})`;c.fillRect(-153,-480,306,446);c.restore()}})});
const TT={e2:18.02,e3:19.12,e4:20.95,e5:22.1,e6:23.75};
const DX=560;const mayorTop=(t,K,F)=>{c.save();c.beginPath();c.rect(X0,Y0,WW,DK+4-Y0);c.clip();act('may',t,{x:DX,y:20,noshadow:1},K,F);c.restore()};
const CAPK=[[15,{nb:1,yaw:.5,by:.4,gx:.5,hp:-.2,A:[-96,-62,'fist',null,1],B:rest('cap',1)}],[19.55,{yaw:-.45,gx:-.5},.3],[21.02,{yaw:-.12,gx:-.1,hp:-.25},.2],[22.4,{yaw:.5,gx:.5},.3],[23.95,{B:[70,-196,'rel',null,1],bz:2,hp:-.2,gy:0,yaw:.3},.16],[24.2,{B:[96,-186,'rel',null,1]},.2],[24.5,{B:[66,-198,'rel',null,1]},.16],[24.75,{B:[98,-186,'rel',null,1]},.2]];
const CAPF=[[15,'confident'],[18.4,'deadpan'],[19.6,'suspicious',.2],[20.9,'deadpan',.15],[22.0,'confident',.3]];
const MAYK=[[15,{yaw:-.35,by:-.25,gx:-.4,A:[-120,-68,'rel',null,1],B:[124,-68,'rel',null,-1]}],[15.34,{A:[-176,-232,'open',-2.2,1],B:[176,-232,'open',-.95,-1],lean:-.03},.18,'b'],[16.0,{yaw:.3,gx:.4,hr:.05},.2],[16.45,{B:[40,-76,'rel',null,-1],A:[-196,-188,'point',3.05,1],yaw:-.55,gx:-.7,hr:-.05,lean:-.1},.18,'b'],[17.3,{A:[-184,-220,'open',-2.4,1],B:[150,-200,'open',-.8,-1],hr:.04},.2],[18.1,{A:[-120,-68,'rel',null,1],B:[124,-68,'rel',null,-1],lean:0},.3],[22.6,{gx:-.6,yaw:-.45},.2],[24.0,{hp:.5,gy:.6,yaw:-.2,lean:-.04},.3],[24.2,{hy:268,lean:-.13,hr:-.16,hp:1,A:[-196,-336,'rel',-2.9,1],B:[176,-336,'rel',-.2,-1]},.62,'i'],[24.86,{hy:254},.07],[24.93,{hy:268},.1]];
const MAYF=[[15,'shocked'],[15.3,'angry',.12],[16.1,'nervous',.2],[16.5,'furious',.15],[18.0,'angry',.2],[22.3,'blank',.15],[23.9,'despair',.35]];
const office=(t,cam)=>{put('office','back',cam);
 const look=(n,X,Y,s,yw,a,f0,f1)=>act(n,t,{x:X,y:Y,s},[[18,{yaw:.3,by:.2,gx:.3,...attn(n)}],[a,{gx:yw>0?.95:-.95},.12],[a+.16,{yaw:yw},.22],[a+.6,{gx:-yw*.9},.14],[a+.76,{yaw:-yw*.8},.2]],[[18,f0],[a,f1,.2]]);
 if(t<TT.e3+.01&&t>=TT.e2){look('thin',-770,60,.98,.6,18.2,'deadpan','suspicious');look('mus',-520,56,.98,-.6,18.3,'deadpan','confused');look('fat',-250,64,.98,-.6,18.16,'neutral','confused');look('sho',-690,250,1,.55,18.34,'blank','confused')}
 else if(t>=TT.e3){for(const [n,X] of [['thin',-820],['mus',-600]])act(n,t,{x:X,y:60,s:.98},[[18,{yaw:.45,by:.3,gx:.4,...attn(n)}]],[[18,'deadpan']])}
 // the main soldier steps out, asks, turns round, is proud
 const w=sm((t-19.14)/.58),sx=-480+160*w,mv=w>0&&w<1;
 if(t>=TT.e2)act('so',t,{x:sx,y:250-40*w,s:1,...(mv?{walk:sx,S0:170,lift:34}:{})},[[18,{yaw:.3,by:.3,gx:.3,...attn('so')}],[18.25,{gx:-.9},.12],[18.42,{yaw:-.5},.2],[18.72,{gx:.9},.12],[18.86,{yaw:.5},.18],[19.1,{yaw:.55,by:.5,gx:.5},.1],[19.7,{hp:-.2},.13,'o'],[20.85,{A:rest('so',-1,8,0,'flat'),az:1},.15],[22.14,{yaw:.6,by:.5,gx:.55,hp:-.25},.18],[22.78,{B:[116,-176,'thumb',null,-1],bz:2,hr:.05,hp:-.35},.16,'b'],[23.0,{hp:-.55,sq:1.035,gx:.1,yaw:.3},.16,'b']],[[18,'blank'],[18.25,'confused',.2],[19.1,'sincere',.2],[22.05,'sincere'],[22.85,'proud',.2]]);
 if(t>=TT.e3||t<TT.e2)act('cap',t,{x:-30,y:190},CAPK,CAPF);
 const top=()=>{at(DX,DK,()=>put('office','desk',cam))};top();mayorTop(t,MAYK,MAYF);
 // the head lands, the pen flies up, a soldier picks it out of the air
 const v=t-24.84,px0=DX-250,py0=DK-9,cx=238,cy=-352,C=.4,k=cl(v/C),pen=v<0?[px0,py0,0]:k<1?[mix(px0,cx,k),mix(py0,cy,k)-Math.sin(k*3.1416)*190,-k*7.2]:[cx,cy,-7.2];
 const penD=()=>at(pen[0],pen[1],()=>{S(RR(-44,-6,88,12,6),'#8c3a3f',5);S('M-44,-5 L-62,0 L-44,5Z','#eebf45',4)},pen[2]);
 if(t>=TT.e6){c.save();c.beginPath();c.rect(X0,Y0,WW,DK+4-Y0);c.clip();act('thin',t,{x:200,y:24,s:.9},[[23.8,{nb:1,yaw:.5,by:.3,gx:.6,...attn('thin')}],[24.98,{B:[50,-322,'grip',null,1],bz:2,gy:-.5},.24,'b'],[25.5,{yaw:.15,gx:.3}]],[[23.8,'deadpan'],[24.9,'shocked',.1],[25.2,'deadpan',.12]]);c.restore();top()}
 penD();
 if(v>0&&v<.2)for(const a of [-2.75,-2.3,-.85,-.4])Ln(`M${DX+Math.cos(a)*(150+v*300)},${DK-20+Math.sin(a)*(90+v*260)} l${Math.cos(a)*46*(1-v*4)},${Math.sin(a)*46*(1-v*4)}`,8,'#fff3c4');
 at(DX+300,DK+thud(t,24.85,54,.3),()=>{S(RR(-50,-26,100,28,6),'#d9b56c',6);S('M-18,-26 L18,-26 L12,-62 L-12,-62Z','#2b3f5c',6)});};


NEW.d3=u=>shot(kf(u,[0,290],[.3,335,.5],[1.5,395,.3]),kf(u,[0,-270],[1.5,-262,.3]),kf(u,[0,1.06],[.3,1.16,.5],[1.5,1.34,.3]),k=>{put('office','back',k);act('mus',u,{x:-205,y:40,s:.92},[[0,{yaw:.5,by:.4,gx:.6,...attn('mus')}]],[[0,'deadpan']]);
 const FL=1.56,CT=1.74,v=u-FL,plate=[572,DK-30],home=[478,DK-148];const m=v<0?0:v<CT-FL?1:2,fy=v>0?Math.min(CT-FL,v)**2*3000:0,cat=[home[0]-4,home[1]+(CT-FL)**2*3000],b=sm((u-CT-.12)/.28),sx=m<2?home[0]:mix(cat[0],plate[0],b),sy=m<2?home[1]+fy:mix(cat[1],plate[1],b)-Math.sin(b*3.14)*34;
 const hand=u<CT-.12?rest('thin',1):[((u<CT?mix(300,cat[0],sm((u-CT+.12)/.12)):sx)-262)/.9,((u<CT?mix(-158,cat[1]+10,sm((u-CT+.12)/.12)):sy+10)-24)/.9+90,'rel',null,1];if(u>CT+.48){const r=sm((u-CT-.48)/.2),g=rest('thin',1);hand[0]=mix(hand[0],g[0],r);hand[1]=mix(hand[1],g[1],r)}
 const soldierArm=u>CT-.12&&u<CT+.66;
 topHalf(()=>act('thin',u,{x:262,y:24,s:.9,noB:soldierArm},[[0,{nb:1,yaw:.5,by:.3,gx:.6,...attn('thin')}],[FL,{gx:.9,gy:.6},.08],[CT+.5,{gx:.4,gy:0},.1]],[[0,'deadpan'],[CT+.45,'sincere',.1]]));
 act('cap',u,{x:-16,y:200},[[0,{nb:1,...TALL,yaw:.55,by:.45,gx:.7}],[.44,{B:[190,-296,'rel',null,1],bz:2,lean:.05},.14,'b'],[1.66,{B:rest('cap',1)},.25]],[[0,'confident'],[.42,'angry',.12],[1.7,'deadpan',.2]]);
 topHalf(()=>act('may',u,{x:610,y:20,noshadow:1},[[-2,{nb:1,yaw:-.3,by:-.25,gx:-.1,gy:.5,B:[150,-70,'rel',null,-1],A:u<FL+.5?[-122,-122,'rel',null,1]:[-120,-70,'rel',null,1]}],[-.56,{hr:.05},.12],[-.42,{hr:-.03},.12],[-.28,{hr:.04},.1],[-.14,{gx:-.95,gy:0,hr:0},.08],[-.04,{yaw:-.5},.12],[.14,{gx:-.25,gy:-.3,yaw:-.3},.08],[.32,{gx:-.95,gy:0,yaw:-.5,hy:5},.08],[1.85,{gx:-.5,gy:.7},.12],[2.16,{gx:-.9,gy:0},.1]],[[-2,'relieved'],[-.12,'blank',.08],[.12,'confused',.1],[.32,'shocked',.08],[1.85,'disbelief',.14]]));
 at(DX,DK,()=>put('office','desk',k));at(606,DK-6,()=>{S(El(0,0,92,17),'#f0e9da',6);S(El(0,-3,62,10),'#dcd2bd',3.5);S(El(40,-8,26,10),'#c9a24a',4)});
 // the mayor's fork stays in the air, empty
 const fd=sm((u-2.05)/.25);if(u<FL+.5)at(488,DK-90,()=>fork(1),-.14);
 if(soldierArm){const X=262+.9*hand[0],Y=24+.9*(hand[1]-90);Ln(`M318,-196 Q${(318+X)/2},${Math.max(-196,Y)+44} ${X},${Y}`,7.6,'#1b1a22')}
 at(sx,sy,()=>sausage(.72),m===1?v*1.2:m===2?mix(.2,0,b):-.1)});

// ==== 5 the world's worst identity check (this room runs on its own clock)
const old=(a,b,T)=>u=>a+u/T*(b-a),LEN=Object.fromEntries(SH);
{const C={e1:[15.18,17.95],e2:[18.14,18.95],e3:[19.3,20.94],e4:[20.98,22.02],e5:[22.1,23.55],e6:[23.9,25.4]},V={
 e1:(t,f)=>{shot(DX-10,-320,kf(t,[15.1,1.45],[16.3,1.6,.5]),f);},
 e2:(t,f)=>shot(-480,-160,1.12,f),e3:(t,f)=>shot(-165,-165,1.34,f),e4:(t,f)=>shot(-34,-262,2.05,f,-.02),e5:(t,f)=>shot(-270,-216,kf(t,[22,1.9],[22.8,2.02,.6]),f),
 e6:(t,f)=>shot(hit(t,24.84,6,.2)+300,-240+hit(t,24.84,12,.25),kf(t,[23.7,1.12],[24.1,1.17,1]),f)};
for(const k in C)NEW[k]=u=>{const t=old(...C[k],LEN[k])(u);V[k](t,q=>office(t,q))}}

// ==== 6 the most polite robbery
const SAFEX=u=>{const d=EZ.o(cl((u-.12)/.34));SAFE(0);if(d<1)at(-500,0,()=>{S(RR(0,-560,340,570,10),'#5d6c69',8);S(El(170,-275,54),'#8d9a96',7);Ln('M170,-345 V-205 M100,-275 H240',11,'#39423f');S(El(170,-275,16),'#dcae3c',5)},0,Math.max(.02,1-d),1)};
const cash=(u,k,o,mid)=>{put('cash','back',k);SAFE(o);if(mid)mid()};const cdesk=k=>at(0,DK,()=>put('cash','desk',k));
const TREA=(u,K,F)=>topHalf(()=>act('tre',u,{x:-130,y:14,noshadow:1},K,F));
NEW.f1=u=>shot(-60,-250,1.1,k=>{put('cash','back',k);SAFEX(u);
 // one bag after the other: out of the safe, on the desk, over to Wilhelm
 const P0=[-300,-330],P1=[70,DK-2],a=sm((u-.5)/.3),b=sm((u-.95)/.3),pos=u<.5?P0:[mix(P0[0],P1[0],a),mix(P0[1],P1[1],a)-Math.sin(a*3.14)*50];
 TREA(u,[[0,{nb:1,yaw:-.5,by:-.3,gx:-.8,A:[-150,-180,'rel',null,1],B:[60,-62,'rel',null,-1]}],[.14,{A:[-250,-200,'rel',null,1]},.28,'o'],[.48,{yaw:.5,gx:.7,by:.3,B:[150,-110,'rel',null,1],A:[40,-120,'rel',null,1]},.3],[.95,{B:[78,-62,'rel',null,-1],A:[-76,-62,'rel',null,1]},.25]],[[0,'neutral'],[.9,'confused',.2]]);cdesk(k);
 act('cap',u,{x:255,y:150},[[0,{nb:1,...TALL,yaw:-.55,by:-.4,gx:-.7}],[.72,{A:[-150,-170,'rel',null,-1],az:2,lean:-.06},.18,'b'],[.98,{A:[-60,-130,'rel',null,-1],lean:0},.26],[1.05,{gx:.3},.15]],[[0,'confident'],[1.0,'sly',.2]]);
 if(u>.46){const x=mix(pos[0],190,b),y=mix(pos[1],30,b)-Math.sin(b*3.14)*30;at(x,y,()=>sack(.62),-.06*Math.sin(a*3.14))}for(const [x,y] of [[330,176]])at(x,y,()=>sack(.9))});
NEW.f2=u=>shot(-110,-345,kf(u,[0,1.95],[.45,2.15,.35]),k=>{cash(u,k,3);TREA(u,[[0,{nb:1,yaw:.5,by:.3,gx:-.4,A:[-76,-62,'rel',null,1],B:[78,-62,'rel',null,-1]}],[.05,{gx:.8},.1],[.12,{B:[100,-200,'rel',null,-1],hp:-.1},.14,'b'],[.5,{hr:.07,lean:.05},.2]],[[0,'neutral'],[.06,'shocked',.1],[.45,'suspicious',.15]]);cdesk(k)});
// over the treasurer's shoulder
NEW.f3=u=>{shot(206,-245,1.95,k=>{cash(u,k,3);act('cap',u,{x:225,y:150},[[0,{nb:1,yaw:-.45,by:-.35,gx:-.7}],[.02,{A:[30,-160,'rel',null,-1],az:2,hp:-.35,lean:.06},.14,'b'],[.72,{gx:.7},.08]],[[0,'shocked'],[.2,'angry',.14],[.66,'nervous',.15]])});bhead('tre',60,2330,2.05)};
NEW.f4=u=>shot(30,-275,1.5,k=>{cash(u,k,3);TREA(u,[[0,{nb:1,yaw:.5,by:.3,gx:.7,A:[-76,-62,'rel',null,1],B:[78,-62,'rel',null,-1]}],[.3,{B:[146,-150,'rel',0,-1],gy:-.1,gx:.9},.14],[.5,{B:[84,-104,'rel',0,-1],hp:.2,gy:.5,gx:.2,yaw:.3},.18],[.72,{gx:.75},.1],[.84,{gx:-.1,gy:.75},.1],[.96,{gx:.7},.1],[1.08,{gy:-.1,gx:.6,hp:-.25,yaw:.45},.12]],[[0,'suspicious'],[.5,'confused',.12],[1.06,'sincere',.1]]);cdesk(k);
 act('cap',u,{x:225,y:150},[[0,{nb:1,yaw:-.55,by:-.4,gx:-.7,A:[-50,-120,'rel',0,-1],az:2}],[.06,{A:[-198,-266,'rel',0,-1]},.16,'b'],[.54,{A:rest('cap',-1)},.2]],[[0,'deadpan'],[.1,'proud',.2]]);
 const a=TR(u,[[0,{p:[175,-90]}],[.06,{p:[24,-240]},.16,'b'],[.5,{p:[-44,-192]},.18]]).p;at(a[0],a[1]-20,()=>receipt(.85),Math.sin(u*9)*.04)});
NEW.f5=u=>shot(95,-240,1.06,k=>{cash(u,k,6);const tug=u<.95?Math.sin(u*17):0,G=1.0,go=Math.max(0,u-G-.24),sx=u<.5?650-180*sm(u/.5)*1:470+Math.max(0,go)**1.3*330,lift=sm((u-G)/.2);
 // Wilhelm pulls, nothing moves. A soldier helps
 const second=[mix(440,sx-4,lift),mix(112,-96,lift)];
 act('so',u,{x:sx,y:52,s:.92,...(u<.5||go>0?{walk:sx/.92,S0:140}:{})},[[0,{nb:1,yaw:-.5,by:-.4,gx:-.6,gy:.2}],[.62,{gy:.7},.1],[.86,{A:[-74,-50,'rel',null,1],B:[60,-50,'rel',null,-1],lean:-.06,az:2,bz:2},.16],[G,{A:[-84,-128,'rel',null,1],B:[84,-128,'rel',null,-1],lean:.04,gy:0},.2],[G+.2,{yaw:.5,gx:.6,by:.4},.16]],[[0,'sincere'],[G+.1,'proud',.15]]);
 if(lift>0)at(second[0],second[1]+20,()=>sack(.95));
 const cx=304+tug*3;per('cap',u,{x:cx,y:118,s:.95,q:{...D0,nb:1,...(u<1?{yaw:.3,by:.2,gx:.3,gy:.5,lean:tug*.05,hy:18+tug*5,A:[-112,-6+tug*9,'rel',null,1],B:[120,-8-tug*9,'rel',null,-1]}:TR(u,[[1,{yaw:.5,by:.3,gx:.95,gy:-.1,hy:8,A:[-112,-6,'rel',null,1],B:rest('cap',1)}],[1.5,{gx:.2},.1],[1.62,{yaw:.02,gx:0,gy:0,hy:0},.18]])),hp:.05},f:ex(u<1?'nervous':u<1.5?'blank':'deadpan')});
 at(196,136+Math.min(0,tug)*6,()=>sack(1),tug*.05);if(lift<=0)at(440,136-Math.max(0,tug)*6,()=>sack(1),tug*.05);
 TREA(u,[[0,{nb:1,yaw:.1,by:0,gx:.1,hp:-.1,A:[-40,-150,'rel',0,1],B:[48,-150,'rel',0,-1]}],[.95,{yaw:-.5,gx:-.5,gy:.7,hp:.3,A:[-150,-70,'rel',0,1],B:[40,-62,'rel',0,-1]},.3],[1.3,{A:[-120,-62,'rel',0,1]},.15],[1.5,{yaw:-.1,gx:0,gy:0,hp:-.3},.2]],[[0,'relieved'],[.9,'sincere',.2],[1.4,'proud',.2]]);const a=TR(u,[[0,{p:[-126,-206]}],[.95,{p:[-282,-160]},.3]]).p;if(u<1.36)at(a[0],a[1],()=>receipt(.8),.04);cdesk(k);S(RR(-345,DK-34,126,36,4),'#8d6440',6);fs(24);c.fillStyle='#f4e6c0';c.fillText('FILES',-282,DK-8)});

// ==== 7 excellent security
const guards=u=>{const X=[-330,-165,0,165,330],N=['thin','fat','so','mus','sho'];N.forEach((n,i)=>act(n,u,{x:X[i],y:118+(i%2)*10,s:.7},[[0,{yaw:i<2?-.3:i>2?.3:.05,by:0,gx:i<2?-.5:i>2?.5:0,hp:-.3,...attn(n)}],[1.1+i*.13,{gx:i<2?.6:-.6},.12],[1.6+i*.1,{gx:i<2?-.5:i>2?.5:0},.12]],[[0,n==='so'?'proud':'deadpan']]))};
NEW.g1=u=>shot(0,kf(u,[0,-118],[.55,-170,.8]),kf(u,[0,1.62],[.55,1.04,.8]),k=>{put('hall','back',k);guards(u)});
NEW.g2=u=>shot(kf(u,[0,10],[2.3,-70,.5]),kf(u,[0,-225],[2.3,-190,.5]),kf(u,[0,1.16],[2.3,1.24,.5]),k=>{at(0,20,()=>put('hall','back',{x:0,y:0}));
 const W0=1.25,wx=-20-Math.max(0,u-W0)*232-Math.max(0,u-2.62)**1.3*420,see=1.78;
 if(u>W0-.2)per('cap',u,{x:wx,y:48,s:.76,walk:wx/.76,S0:120,lift:20,q:{...D0,nb:1,yaw:u>2&&u<2.42?-.1:-.6,by:-.5,gx:u>2&&u<2.42?.5:u>2.55?.9:-.7,hy:6,lean:u>2.6?-.16:-.05,B:[96,-196,'rel',null,1],bz:0,...TR(u,[[0,{A:rest('cap',-1),az:1}],[2.02,{A:sal('cap',-.3),az:2},.14,'o'],[2.45,{A:rest('cap',-1)},.16]])},f:ex(u<2?'nervous':u<2.55?'confident':'shocked'),pB:()=>at(4,70,()=>sack(1.02),0)});
 const pup=b=>{if(u<1.9)return;const r=sm((u-1.95)/.55),x=mix(90,-262,r);if(b!==(r<.72))return;const D=TR(u,[[0,{yaw:.85,gx:.5,gy:-.3,lid:.1,mo:0,hr:0,hy:0,br:-5}],[2.5,{mo:1,hr:-.18,hy:-12},.05],[2.6,{mo:0,hr:0,hy:0},.07],[2.7,{mo:1,hr:-.18,hy:-12},.05],[2.8,{mo:0,hr:0,hy:0},.07],[2.95,{yaw:-.55,gx:-.7,gy:-.8,lid:.15,br:5},.12],[3.32,{yaw:0,gx:0,gy:.1,lid:.52,br:-2,hr:.06},.14]]);dog(u,{x,y:r<.72?118:mix(118,232,sm((r-.72)/.28)),s:.78,f:-1,...(r<1?{w:-x*1.3}:{}),...D,nb:1,wag:0})};pup(true);
 act('so',u,{x:8,y:150,s:1},[[0,{nb:1,yaw:.4,by:.25,gx:.5,...attn('so')}],[.5,{gx:.8},.1],[.6,{B:[96,-250,'rel',null,1],bz:2,hp:-.3},.14,'b'],[1.64,{B:rest('so',1),gx:-.9},.12],[see-.04,{yaw:-.5},.14],[see+.06,{A:sal('so',-.5),az:2,hp:-.25},.13,'o'],[2.72,{gy:.9,hp:.25},.1],[2.86,{A:[-176,-120,'rel',null,1],lean:-.07,hp:.3},.14,'b'],[3.0,{A:[-170,-150,'rel',null,1]},.08],[3.1,{A:[-178,-112,'rel',null,1]},.08],[3.22,{A:[-170,-146,'rel',null,1]},.08],[3.32,{A:[-178,-116,'rel',null,1]},.1]],[[0,'deadpan'],[.58,'angry',.12],[see-.05,'sincere',.12],[see+.3,'proud',.15],[2.74,'angry',.1]]);
 const gx=560-210*sm(u/.55);act('gen',u,{x:gx,y:172,s:.96,...(u<.55?{walk:gx/.96,S0:150}:{})},[[0,{nb:1,yaw:-.5,by:-.4,gx:-.6,hp:-.15}],[.55,{lean:.05,hy:6},.14],[1.9,{gx:-.95},.08],[2.9,{gx:-.6,gy:.6},.1]],[[0,'neutral'],[.6,'confused',.15],[1.9,'shocked',.1],[2.95,'disbelief',.12]]);
 // the dog runs after the thief and is told off
 pup(false)});


// ==== 8 what happened next
const cafe=(u,k)=>{put('room','back',k);const pIn=sm((u-.6)/.3);act('po',u,{x:mix(560,205,pIn),y:30},[[0,{nb:1,yaw:-.6,by:-.5,gx:-.7}],[.92,{A:[-148,-180,'rel',null,1],az:2,lean:-.06},.12,'b'],[1.66,{gy:-.6},.08],[1.84,{A:sal('po',-.5),lean:0,hp:-.35,sq:1.03,gy:-.3},.1,'o'],[2.34,{gx:0,yaw:-.1,gy:0},.1]],[[0,'angry'],[1.68,'shocked',.08],[1.9,'sincere',.1],[2.34,'disbelief',.1],[2.52,'furious',.1]]);
 // caught, he puts the helmet on. It works for half a second
 const H0=1.28,H1=1.66,up=sm((u-H0)/(H1-H0)),on=u>=H1;topHalf(()=>{act(on?'wch':'wci',u,{x:-90,y:6,noshadow:1},[[0,{nb:1,yaw:.1,by:0,gx:0,gy:.35,A:[-130,-120,'rel',0,1],B:[130,-120,'rel',0,-1]}],[.96,{gx:.95,gy:-.15},.08],[1.06,{yaw:.45,A:[-112,-70,'rel',null,1],B:[104,-64,'rel',null,-1]},.12],[H0,{A:[-132,-330,'rel',null,1],az:2,gy:-.4},H1-H0],[H1+.1,{A:[-112,-70,'rel',null,1],yaw:.5,gx:.8,gy:0,hp:-.2},.2]],[[0,'sly'],[.94,'shocked',.08],[1.14,'regret',.1],[1.34,'sly',.14],[H1+.16,'confident',.12],[2.4,'nervous',.1]]);if(u>H0&&!on)at(mix(-190,-84,up),mix(-60,-414,up),()=>pick(1.2,.4),mix(-.5,0,up))});
 at(0,DK,()=>put('room','desk',k));const dn=sm((u-.8)/.26);at(-90+dn*-40,DK-100+78*dn,()=>{c.save();c.beginPath();c.rect(-400,-400,800,500);c.clip();news(.95);c.restore()},.01,1,.9-.62*dn);at(-370,DK+8,()=>coffee(1))};
NEW.h1=u=>shot(-90,-290,1.85,k=>cafe(u,k));
NEW.h2=u=>shot(30,-345,1.42,k=>cafe(u+.72,k));
const pardon=(u,cal)=>{B(-600,-1700,1200,3200,gr(-900,900,'#7a5232','#56361f'));for(let i=0;i<9;i++)Ln(`M-600,${-880+i*210} q300,26 600,0 t600,4`,5,'rgba(40,18,6,.3)');
 // day block: the years fall off
 at(0,-540,()=>{S(RR(-215,-165,430,350,14),'#8c3a3f',8);S(RR(-190,-96,380,258,6),'#f6efda',6);for(const x of [-110,110])Ln(`M${x},-196 v64`,13);const k=Math.min(2,Math.floor(u/.2)),f=(u/.2)%1;fs(168);c.fillStyle=k===2?'#a9342f':INK;c.fillText(1906+k,0,98,350);fs(34);c.fillStyle='#f4e6c0';c.fillText('YEAR',0,-112);if(k<2&&f>.45){const q=(f-.45)/.55;at(q*60,q*150,()=>{S(RR(-190,-96,380,258,6),'#f6efda',6);fs(168);c.fillStyle=INK;c.fillText(1906+k,0,98,350)},q*.25,1-q*.1);}});
 if(!cal)at(0,120,()=>{S('M-360,-250 L360,-262 L366,330 L-354,340Z','#f2e7c8',7);fs(92);c.fillStyle='#5b2c24';c.fillText('PARDON',0,-130);S(RR(-300,-90,600,8,3),'#b99a5a',0);fs(50);c.fillStyle=INK;c.fillText('Wilhelm Voigt',0,-14);lines(-250,36,500,4,30);Ln('M90,210 q20,-50 44,-8 q10,26 34,-20 q16,-20 30,16 q20,20 60,-18',6,'#2f3f6b');S(El(-250,250,44),'#a9342f',6);S(El(-250,250,28),'#8c2a26',4);
  const s=u-.86;if(s>0)at(10,120,()=>{c.globalAlpha=.92;Ln(RR(-250,-66,500,132,14),13,'#a9342f');fs(92);c.fillStyle='#a9342f';c.fillText('APPROVED',0,32,450);c.globalAlpha=1},-.12);
  const h=s<0?-(1-cl((u-.66)/.2))*700-40:s<.1?0:-(s-.1)*(s-.1)*9000;if(u>.62&&h>-1000)at(10+(s>.1?(s-.1)*400:0),120+h,()=>{S(RR(-150,-64,300,74,10),'#4b3020',8);S('M-46,-60 C-60,-150 -40,-190 -54,-240 L54,-240 C40,-190 60,-150 46,-60Z','#70482c',8);S(El(0,-262,64,44),'#70482c',8)},-.12)})};
NEW.h3=u=>shot(0,-430,kf(u,[0,1.5],[0,1.58,.6]),()=>pardon(u,1));
NEW.h5=u=>shot(hit(u,.86,6,.2),120+hit(u,.86,12,.25),1.24,()=>pardon(u));
SETS.pal=()=>{layer('pal','back',()=>{B(X0,Y0,WW,1800,gr(-1400,0,'#5d2730','#8c3f46'));for(let i=0;i<14;i++)for(let j=0;j<11;j++){const x=X0+60+i*150+(j%2)*75,y=-1560+j*150;S(`M${x},${y-34} Q${x+24},${y} ${x},${y+34} Q${x-24},${y} ${x},${y-34}Z`,'rgba(238,190,90,.16)',0)}
 for(const x of [-560,440]){B(x,-1500,120,1500,'#e6d6b2',7);for(const o of [30,60,90])Ln(`M${x+o},-1480 V-10`,4,'rgba(120,90,50,.45)');B(x-20,-60,160,60,'#d2bc8c',6)}
 at(0,-110,()=>{S(RR(-250,-1180,500,560,18),'#dcae3c',9);S(RR(-214,-1144,428,488,10),'#7fa9b4',6);S('M-214,-800 Q-90,-880 30,-800 T214,-810 V-656 H-214Z','#6f8a4c',5)});
 for(const s of [-1,1])S(`M${s*600},-1700 L${s*330},-1700 C${s*340},-1200 ${s*420},-900 ${s*600},-760Z`,'#a9342f',7)})};
NEW.h4=u=>shot(0,-340,kf(u,[0,1.45],[0,1.52,.7]),k=>{put('pal','back',k);const L=0,j=0;
 topHalf(()=>act('kai',u,{x:0,y:10,noshadow:1},[[0,{nb:1,yaw:.15,by:.1,gx:0,gy:.5,A:[-130,-150,'rel',0,1],B:[130,-150,'rel',0,-1]}],[.12,{gy:0,hp:-.3},.12,'b'],[.3,{gx:.8,yaw:.35,hp:.15},.12]],[[0,'deadpan'],[.12,'blank',.08],[.3,'suspicious',.1]]));
 const d=sm((u-.1)/.16);at(0,DK-118+d*72+(L?-j*10:0),()=>{c.save();c.beginPath();c.rect(-400,-400,800,520);c.clip();news(.9);c.restore()},Math.sin(u*15)*.02*L,1,.9-.45*d);
 at(0,DK,()=>{B(-720,0,1440,44,'#8c5a34',8);B(-720,0,1440,12,'#b98350');B(-680,44,1360,620,gr(44,500,'#6d4226','#432614'),8);for(const x of [-600,-190,220])B(x,90,380,300,'#7d4d2c',6)});at(330,DK,()=>{S(RR(-50,-24,100,26,6),'#dcae3c',6);S('M-20,-24 L20,-24 L12,-58 L-12,-58Z','#2b3f5c',6)})});


// ==== 9 the hat (this square runs on its own clock)
const SQ=[['mus',.76],['thin',.74],['fat',.76],['sho',.82],['so',.82]];
const park=(t,cam)=>{put('park','sky',cam,.5);put('park','back',cam);const H=30.06,lead=668-270*(H-Math.min(t,H)),S0=170,sit=31.95;
 const dogHat=t>=29.52,wx=-312;
 (t<sit?SQ.map((q,i)=>[q,i]):SQ.map((q,i)=>[q,i]).reverse()).forEach(([[n,s],i])=>{const g=CH[n],x=lead-i*133,y=70+(i%2)*14+(i===4?14:0),on=t<H,sw=swing(n,x/s,S0,1,46);
  if(on)per(n,t,{x,y,s,walk:x/s,S0,lift:30,q:{...D0,yaw:.6,by:.6,gx:.4,hp:-.12,...sw},f:ex(n==='so'?'sincere':n==='thin'?'suspicious':'deadpan')});
  else{act(n,t,{x,y,s},[[H,{yaw:.6,by:.6,gx:.4,...sw}],[H+.02,{nb:1,yaw:-.55,by:-.35,gx:-.6,gy:.2,...attn(n),az:2,fa:[-g.he*.5,0,0],fb:[g.he*.5,0,0]},.16,'b'],[H+.26,{A:sal(n,-.5),hp:-.25},.13,'o'],[sit-.12,{drop:38,sq:.97,lean:-.05,...(n==='so'?{}:{A:[-96,-96,'rel',null,1],B:[96,-96,'rel',null,-1],az:1})},.16,'s'],[sit+.07,{drop:60,hy:22,ft:1},.12,'i'],[sit+.19,{sq:.93},.05],[sit+.25,{sq:1,lean:0},.16,'b'],[33.3+i*.05,{gy:.55,gx:-.75,hr:-.05,hp:.2},.25],[34.2+i*.012,{drop:0,hy:-26,ft:0,sq:1.05,hr:0,hp:-.35,gy:.35,...attn(n),...(n==='so'?{A:sal('so',-.5),az:2}:{})},.09,'o'],[34.3+i*.012,{hy:0,sq:1},.09,'i']],[[H,n==='so'?'sincere':'deadpan'],[H+.1,'sincere',.15],[33.25,n==='so'?'proud':'neutral',.3],[34.12,'shocked',.06],[34.5,n==='so'?'proud':'sincere',.14]])}});
 // Wilhelm tries to give orders, gives up, gives the helmet to the dog
 const hold=()=>at(10,14,()=>pick(.86,-.2),-.1);const WK=[[25,{nb:1,yaw:.45,by:.25,gx:.5,A:rest('wil',-1),B:[78,-78,'grip',.1,-1]}],[26.05,{A:[-196,-318,'open',-1.5,-1],yaw:.6,gx:.7,lean:-.03,az:1},.22,'b'],[26.95,{yaw:.15,gx:.85},.3],[27.35,{A:[-60,-190,'rel',null,1],yaw:.62,hr:.05,lean:0,az:1},.35],[27.8,{A:rest('wil',-1),hr:0,hp:.1},.3],
   [28.42,{gx:.5,gy:.95},.16],[28.56,{yaw:.5,hp:.6,hr:.08},.28],[28.95,{lean:.3,hy:34,B:[178,-108,'grip',.25,-1],A:[30,-60,'rel',null,1]},.36],[29.32,{B:[336,-128,'grip',.1,-1],lean:.36,hy:40},.2,'s'],[29.66,{B:[120,-110,'open',-.4,-1],lean:.06,hy:0,hp:.3},.34],[30.12,{gx:.8,gy:-.05,hp:0,yaw:.55,A:rest('wil',-1),B:rest('wil',1)},.25],[31.2,{gx:.55,gy:.9,hp:.45},.16],[31.9,{gx:.75,gy:.15,hp:0},.2]];
 act('wil',t,{x:wx,y:300,s:1.1,pB:t>=29.32?0:hold},WK,[[25,'confident'],[26.6,'confused',.25],[27.3,'tired',.3],[28.6,'suspicious',.3],[29.0,'sly',.3],[30.15,'shocked',.16],[30.7,'suspicious',.3],[31.2,'deadpan',.2],[32.05,'shocked',.14],[32.75,'confused',.3],[34.3,'shocked',.1]]);
 const D=TR(t,[[25,{yaw:.75,gx:.5,gy:-.2,hr:0,lid:.3,mo:0,hy:0,br:0}],[28.5,{yaw:-.35,gx:-.5,gy:-.8},.25],[29.5,{hy:12,lid:.6},.05],[29.6,{hy:0,lid:.42,yaw:0,gx:0,gy:.1},.2],[32.2,{gx:.95,gy:-.6,lid:.1,br:6},.1],[32.4,{yaw:.85,gx:.5,gy:-.75,lid:.16},.25],[33.5,{hr:.14,br:9},.25],[33.9,{mo:1,hr:-.16,hy:-12},.06],[34.08,{mo:0,hr:0,hy:0,br:3},.08],[34.5,{yaw:0,gx:0,gy:.05,lid:.3,hr:.08},.2]]);dog(t,{x:-4,y:336,s:.98,f:1,...D,hat:dogHat,hatr:dogHat?hit(t,29.54,.1,.35):0,wag:t<29.4?.2:.05});
 if(t>=29.32&&!dogHat){const k=(t-29.32)/.2;at(mix(-58,115,k),mix(112,118,k)-Math.sin(k*3.14)*70,()=>pick(mix(.94,.55,k),.1),mix(0,.25,Math.sin(k*3.14)))}
 if(t>sit+.13&&t<sit+.5){const k=(t-sit-.13)/.37;c.globalAlpha=(1-k)*.7;SQ.forEach(([n,s],i)=>{for(const q of [-1,1])S(El(lead-i*133+q*(80+k*34),78,24*(1-k*.5),13*(1-k*.4)),'#e2cda4',0)});c.globalAlpha=1}};


{const C={i1:[25.95,28.28],i2:[28.3,29.97],i3:[30.0,31.0],i4:[31.15,31.88],i5:[31.75,33.05],i6:[33.4,34.12],i7:[34.12,35.0]},V={
 i1:f=>shot(-60,-110,1.08,f),i2:(f,t)=>shot(-150,-10,kf(t,[28.2,1.34],[28.3,1.46,1.6]),f),i3:f=>shot(120,-100,1.04,f),i4:f=>shot(-290,-120,1.8,f),i5:(f,t)=>shot(150+hit(t,32.14,5,.25),-95+hit(t,32.14,16,.28),1.05,f),i6:f=>shot(110,20,1.62,f),i7:(f,t)=>shot(140,-95+hit(t,34.38,12,.24),1.05,f)};
for(const k in C)NEW[k]=u=>{const t=old(...C[k],LEN[k])(u);V[k](q=>park(t,q),t)}}

// the new commander leaves with his men
NEW.i8=u=>shot(kf(u,[0,0],[.1,88,1.3]),-70,1.06,k=>{put('park','sky',k,.5);put('park','back',k);const v=u*215;
 SQ.slice().reverse().forEach(([n],i)=>{const s=.72,x=150-i*128+v;per(n,u,{x,y:118+(i%2)*12,s,walk:x/s,S0:170,lift:36,q:{...D0,nb:1,yaw:.6,by:.6,gx:.5,hp:-.3,...swing(n,x/s,170,1,54)},f:ex(n==='so'?'proud':'deadpan')})});
 act('wil',u,{x:-335,y:300,s:1.1},[[0,{nb:1,yaw:.5,by:.3,gx:.8,...BENT,lean:0}],[.72,{gx:0},.1],[.82,{yaw:.02,gy:0},.18]],[[0,'shocked'],[.5,'blank',.15],[.95,'regret',.2]]);
 const x=108+v;dog(u,{x,y:250,s:.9,f:1,w:x*1.15,yaw:.85,gx:.5,gy:-.2,hr:-.1,lid:.34,br:3,hat:1,nb:1,tail:-.1,wag:.12})});

for(const k in WARP){const f=NEW[k],[a,s]=WARP[k];NEW[k]=u=>f(a+u*s)}
for(const k in RET){const f=NEW[k];NEW[k]=u=>f(ret(k,u))}
