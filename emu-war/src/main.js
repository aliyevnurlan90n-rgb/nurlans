import * as T from 'three';import {mk,cutout,human,emuBust,emuSide,hat,C} from './draw.js';import {build,cardMat,cardGeo,tex,inst,uTime,R,sun} from './world.js';
export const FPS=30,DUR=11.3;const q=new URLSearchParams(location.search),K=+(q.get('k')||1),W=1080*K,H=1920*K;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(t,a,b)=>{t=cl((t-a)/(b-a));return t*t*t*(t*(t*6-15)+10)},out=(t,a,b)=>1-Math.pow(1-cl((t-a)/(b-a)),3),back=(t,a,b)=>{t=cl((t-a)/(b-a))-1;return 1+2.7*t*t*t+1.7*t*t};
const h=i=>{const x=Math.sin(i*127.1+3.3)*43758.5453;return x-Math.floor(x)};
// story beats (seconds), locked to the narration
export const S={a:0,b:3.02,c:5.02,d:7.48,e:9.36};
const shotOf=t=>t<S.b?'a':t<S.c?'b':t<S.d?'c':t<S.e?'d':'e';
const fire=t=>(t>6.5&&t<7.48)||(t>7.48&&t<8.95);
const r=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;
const s=new T.Scene(),cam=new T.PerspectiveCamera(40,9/16,.08,600),w=build(s);
const card=(pw,ph,mw,ox,oy,border,glow)=>{const cv=mk(pw,ph),ppm=pw/mw,t=tex(cv),m=new T.Mesh(cardGeo(mw,ph/ppm,oy),cardMat(t,glow));m.castShadow=m.receiveShadow=true;s.add(m);return{m,cv,t,draw(fn){cutout(cv,ppm,ox,oy,border,fn);t.needsUpdate=true}}};
const major=card(1024,1260,1.9,.5,.1,.028,.34),gunner=card(900,1230,1.7,.5,.1,.026,.34),mate=card(900,1230,1.7,.5,.1,.026,.34),bust=card(900,1260,.9,.5,.04,.014,.4),champ=card(1100,1500,1.9,.42,.08,.028,.36);
// herd: one instanced mesh per pose
const poses=[];for(let i=0;i<14;i++){const cv=mk(384,416);cutout(cv,190,.44,.1,.034,c=>i<8?emuSide(c,{run:i/8,w:i}):emuSide(c,{peck:(i-8)/5,w:i}));poses.push(inst(cardGeo(384/190,416/190,.1),cardMat(tex(cv),.62),620,s))}
const herd=[];for(let i=0;i<620;i++){const u=Math.pow(R(),1.25),z=-7-u*56;herd.push({x:(R()*2-1)*(2.2+(-z)*.36),z,p:R(),d:R()>.5?1:-1,k:.9+R()*.3})}
const runners=[];for(let i=0;i<34;i++)runners.push({z:-3.6-i*.6-R(),x:(R()*2-1)*9,v:(R()>.5?1:-1)*(5+R()*3),p:R(),k:.95+R()*.25});
// paper FX
const fx=(w0,h0,f)=>{const c=mk(w0,h0);f(c.getContext('2d'),w0,h0);return tex(c)};
const star=(g,x,y,a,b,n,col,ph=0)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<n*2;i++){const k=i&1?b:a*(.8+.3*h(i+ph)),t=i/n*Math.PI;g.lineTo(x+Math.cos(t)*k,y+Math.sin(t)*k)}g.fill()};
const flash=[0,1,2].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(1.1,1.1),new T.MeshBasicMaterial({map:fx(512,512,g=>{star(g,256,256,250,110,9,C.cream,i*7);star(g,256,256,225,95,9,'#ff7a1a',i*7);star(g,256,256,165,75,9,'#ffd23e',i*7+3);star(g,256,256,95,45,8,'#fffbe0',i)}),alphaTest:.5,side:T.DoubleSide,fog:false,color:new T.Color(1.7,1.6,1.5)}));s.add(m);return m});
const FL=new T.PointLight(0xffa040,0,9,1.6);s.add(FL);
const puffT=fx(512,512,g=>{const b=[[256,250,150],[140,290,95],[370,295,100],[200,170,95],[320,165,100],[256,350,110]];for(const[k,c,dy]of[[1.12,C.cream,0],[1,'#e2a56c',0],[.8,'#efc08c',-14],[.5,'#f8d9ae',-34]])for(const[x,y,rr]of b){g.fillStyle=c;g.beginPath();g.arc(256+(x-256)*k,256+(y-256)*k+dy,rr*k*.86,0,7);g.fill()}});
const puffs=inst(new T.PlaneGeometry(1,1),cardMat(puffT,.5,{roughness:1}),260,s,false);puffs.receiveShadow=false;
const tr=inst(new T.BoxGeometry(.035,.035,1.5),new T.MeshBasicMaterial({color:new T.Color(3,1.9,.6),fog:false}),40,s,false);
const casG=new T.CylinderGeometry(.013,.016,.085,10),cas=inst(casG,new T.MeshStandardMaterial({color:0xf2b33a,metalness:.6,roughness:.3,emissive:0x7a4a08}),160,s);
const M4=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),V2=new T.Vector3();const put=(m,i,x,y,z,k,ry=0,rx=0,rz=0,kz=k)=>{E.set(rx,ry,rz);Q.setFromEuler(E);M4.compose(V.set(x,y,z),Q,V2.set(Math.abs(k),Math.abs(k),kz));m.setMatrixAt(i,M4)};

function camera(t){const o={fov:40,focus:5,ap:1};const shot=shotOf(t);let p,l,roll=0;
 if(shot==='a'){const k=t/3.02,pu=out(t,2.42,2.9);p=[.55-.12*k,1.02+.1*k,-6.4+1.2*k-.0*pu];l=[.42-.02*k-.3*pu,1.72-.05*k-.1*pu,0];const wh=Math.pow(cl((t-2.9)/.12),2);l[0]-=wh*5;roll=.03*(1-k)-.05*pu;o.focus=mix(-p[2]-.4,1.45,ss(t,2.42,2.72));o.ap=1.25}
 if(shot==='b'){const k=out(t,3.02,5.1),wh=1-out(t,3.02,3.24);p=[-.6+.8*k,1.9+6.3*ss(t,3.0,4.9),-1.2+1.5*k];l=[wh*16,mix(1.4,-.8,k),-24];roll=.05*(1-k);o.focus=22;o.ap=.35;o.fov=43}
 if(shot==='c'){const k=(t-5.02)/2.46,z=back(t,6.42,6.72);p=[1.35-.2*k-.1*z,1.75-.02*k,-5.3+.35*k+.6*z];l=[.02,1.42+.03*z,.1];roll=-.05+.03*k+.06*z;o.focus=-p[2]-.5;o.ap=1.05}
 if(shot==='d'){const k=(t-7.48)/1.88;p=[.55-.15*k,2.1+.05*k,2.3-.3*k];l=[.12,1.0,-6];roll=.035;o.focus=5.5;o.ap=.7;o.fov=46}
 if(shot==='e'){const k=(t-9.36)/1.94,z=back(t,9.84,10.12);p=[.3-.1*k,1.4+.05*k,-6.9+.4*k+.55*z];l=[-.08,2.12-.02*z,0];roll=.02-.04*z;o.focus=-p[2]-.55;o.ap=1.1}
 let sh=0;if(fire(t))sh=.016;const im=t-9.9;if(im>0&&im<.25)sh=.03*(1-im/.25);const f=Math.floor(t*30);if(sh){l[0]+=(f&1?1:-1)*sh*2;l[1]+=(h(f)-.5)*sh*3;roll+=(f&1?1:-1)*sh*.3}
 cam.position.set(...p);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(...l);cam.fov=o.fov;cam.updateProjectionMatrix();return o}

function pose(t){const t2=Math.floor(t*15)/15,shot=shotOf(t);uTime.value=t;w.fan.rotation.z=t*1.6;w.clouds.forEach((c,i)=>c.position.x+=0);
 const blink=(n)=>((t2+n)%1.7)<.09?1:0,face=(m,x,y,z)=>{m.position.set(x,y,z);m.rotation.y=Math.atan2(cam.position.x-x,cam.position.z-z)};
 for(const c of[major,gunner,mate,bust,champ])c.m.visible=false;const ff=Math.floor(t*30),fr=fire(t)&&(ff%4<2);
 // gun
 w.gun.position.set(shot==='a'?-.95:0,shot==='c'?1.16:1.22,-.72+(fr?.05:0));w.gun.rotation.set(shot==='e'?-.0:0,shot==='a'?.25:shot==='c'?-.12+Math.sin(t*5)*.05:shot==='d'?Math.sin(t*3.2)*.13:.5,shot==='e'?.25:0);if(shot==='e')w.gun.position.x=-1.15;w.pan.rotation.y=t*(fire(t)?9:0);
 if(shot==='a'){major.m.visible=true;const sh=t>2.5;const j=sh?back(t,2.5,2.7)*.06*(1-ss(t,2.7,2.95)):0;const p1=ss(t2,1.2,1.5);
  major.draw(c=>human(c,{look:sh?[-1,-.5]:[mix(0,.5,p1),.25],lid:sh?0:Math.max(.32,blink(.4)),brow:sh?1.4:-.6,mouth:sh?'o':'flat',lean:sh?.05:Math.sin(t2*2)*.012,bob:j,
   armL:sh?[[-.42,1.12],[-.36,1.42]]:[[-.45,1.0],[-.2,.84]],armR:sh?[[.42,1.12],[.38,1.42]]:[mix2([.45,1.0],[.45,1.25],p1),mix2([.2,.84],[.68,1.5],p1)],
   prop:c=>{if(!sh){const a=mix2([.2,.84],[.68,1.5],p1);c.strokeStyle='#4a2b1c';c.lineWidth=.035;c.beginPath();c.moveTo(a[0]-.05,a[1]-.12);c.lineTo(a[0]+.13,a[1]+.38);c.stroke()}}}));face(major.m,.72,.86,-.72);
  if(t>2.36){bust.m.visible=true;const u=back(t2+.034,2.4,2.62);bust.draw(c=>emuBust(c,{lid:t2>2.72?.42:0,look:t2>2.72?[0,0]:[.0,.3],w:Math.sin(t2*9),tilt:.06*Math.sin(t2*5)}));face(bust.m,cam.position.x-.13,mix(-.55,.5,u),cam.position.z+1.45)}}
 if(shot==='c'||shot==='d'){const rise=(a)=>shot==='d'?1:back(t2+.03,a,a+.24);const bk=shot==='d',jit=fire(t)?(ff&1?.012:-.012):0;gunner.m.visible=true;mate.m.visible=major.m.visible=!bk;
  gunner.m.material.emissiveIntensity=bk?.75:.34;const f=fire(t);gunner.draw(c=>human(c,{back:bk,moust:false,look:[0,-.1],lid:f?.35:Math.max(.12,blink(.2)),brow:-1,mouth:f?'grit':'flat',legs:true,lean:jit,armL:bk?[[-.4,1.0],[-.3,.85]]:[[-.4,1.02],[-.13,1.12]],armR:bk?[[.42,1.12],[.5,1.2]]:[[.4,1.02],[.13,1.12]]}));face(gunner.m,.0,mix(-1.3,.3,rise(5.72)),bk?.35:.12);if(bk){gunner.m.position.set(-.5,.1,.35);gunner.m.visible=mate.m.visible=major.m.visible=false}
  mate.draw(c=>human(c,{back:bk,moust:false,look:[-.7,0],brow:f?1:0,mouth:f?'o':'flat',sweat:f?t2:0,lid:blink(.9),lean:-jit,armL:f?[[-.42,1.2],[-.25,1.55]]:[[-.36,1.0],[-.28,.8]],armR:f?[[.42,1.2],[.25,1.55]]:[[.36,1.0],[.28,.8]]}));if(!bk)face(mate.m,-.92,mix(-1.3,.2,rise(5.86)),.35);
  const pt=ss(t2,6.3,6.5);major.draw(c=>human(c,{back:bk,look:[.2,0],brow:-.8,mouth:f?'grit':'flat',lid:.2,armL:[[-.45,1.0],[-.2,.84]],armR:[mix2([.4,1.0],[.5,1.3],pt),mix2([.26,.8],[.72,1.55],pt)]}));face(major.m,.95,mix(-1.3,.3,rise(5.4)),.55);if(bk)major.m.visible=false}
 if(shot==='e'){const land=9.86,hy=t2<land?Math.max(0,2.2*(1-Math.pow(cl((t2-9.4)/(land-9.4)),2))):0,sq=t>land?Math.sin((t-land)*26)*Math.exp(-(t-land)*9)*.07:0;champ.m.visible=major.m.visible=true;
  champ.draw(c=>emuSide(c,{front:true,head:{lid:t2<land?.12:Math.max(.42,blink(.3)),look:t2<land-.05?[0,.9]:[0,0],tilt:t2>10.4?.09*Math.sin((t2-10.4)*6):0},hatY:hy<.9?hy:null,hatRot:t2<land?.35:-.06,w:Math.sin(t2*6)*.6}));face(champ.m,.42,.86,-.75);champ.m.scale.set(1+sq*.6,1-sq,1);
  const wv=Math.sin(t2*8)*.12;major.draw(c=>human(c,{hatOn:false,look:[-1,.7],lid:.35,brow:1.3,mouth:'sad',sweat:t2,armL:[[-.38,1.2],[-.42,1.55]],armR:[[.36,1.0],[.24,.8]],prop:c=>{c.save();c.translate(-.42,1.5);c.rotate(.12+wv);c.strokeStyle='#6d4526';c.lineWidth=.03;c.beginPath();c.moveTo(0,-.15);c.lineTo(0,.72);c.stroke();c.fillStyle='#fffdf5';c.beginPath();c.moveTo(0,.72);c.quadraticCurveTo(.14,.8,.4,.68+wv*.4);c.lineTo(.38,.4+wv*.4);c.quadraticCurveTo(.15,.5,0,.4);c.fill();c.strokeStyle='#d8c9b4';c.lineWidth=.012;c.stroke();c.restore()}}));face(major.m,-.72,.08,.1)}
 // herd / runners
 const cnt=poses.map(()=>0);
 if(shot==='d'){for(const e of runners){const tt=t-7.4,turn=Math.sin(tt*2.2+e.p*6),v=e.v;let x=e.x+v*tt+turn*.5;x=((x+11)%22+22)%22-11;const i=Math.floor(((t2*2.6+e.p)%1)*8);const m=poses[i];E.set(0,v>0?0:Math.PI,0);Q.setFromEuler(E);M4.compose(V.set(x,.35,e.z),Q,V2.set(e.k,e.k,1));m.setMatrixAt(cnt[i]++,M4)}}
 else{const run=shot==='b';for(const e of herd){let i;const cyc=(t2*.9+e.p*3)%2;const pk=cyc<1?ss(cyc,0,.35)*(1-ss(cyc,.75,1)):0;i=8+Math.round(pk*5);const hop=run?back(t,3.05+(-e.z)*.006,3.3+(-e.z)*.006):1;E.set(0,(e.d>0?0:Math.PI)+(e.p-.5)*.5,0);Q.setFromEuler(E);M4.compose(V.set(e.x,.3,e.z),Q,V2.set(e.k,e.k*Math.max(.01,hop),1));poses[i].setMatrixAt(cnt[i]++,M4)}}
 poses.forEach((m,i)=>{m.count=cnt[i];m.instanceMatrix.needsUpdate=true});
 // muzzle flash, tracers, casings, dust
 const mz=new T.Vector3(0,0,-1.2);w.gun.updateMatrixWorld();w.gun.localToWorld(mz);flash.forEach((m,i)=>{m.visible=fr&&(Math.floor(ff/4)%3===i);m.position.copy(mz);m.quaternion.copy(cam.quaternion);m.rotateZ(h(ff)*6);m.scale.setScalar((shot==='c'?.62:.8)*(ff%4?.8:1.1))});FL.position.copy(mz);FL.intensity=fr?3.5:0;
 let n=0;if(shot==='d')for(let i=0;i<22;i++){const t0=7.42+i*.0667,a=t-t0;if(a<0||a>.5||t0>8.95)continue;const yaw=Math.sin(t0*3.2)*.13,d=1+a*62;put(tr,n++,-Math.sin(yaw)*d,1.28-d*.006,-.9-Math.cos(yaw)*d,1,yaw)}tr.count=n;tr.instanceMatrix.needsUpdate=true;
 n=0;for(let i=0;i<75;i++){const t0=6.5+i*.0333,a=t-t0;if(a<0||shot==='a'||shot==='b'||(shot==='c'&&a>1))continue;const vx=.9+h(i)*1.5,vy=1.8+h(i+50)*1.3,vz=(h(i+90)-.3)*1.2;let y=1.35+vy*a-4.9*a*a,x=.08+vx*a,z=-.7+vz*a;const g=.03;if(y<g){y=g;const tl=(vy+Math.sqrt(vy*vy+4*4.9*1.32))/9.8;x=.08+vx*tl;z=-.7+vz*tl;put(cas,n++,x,y,z,1,h(i)*6,0,1.57)}else put(cas,n++,x,y,z,1,i,a*20+i,a*13)}cas.count=n;cas.instanceMatrix.needsUpdate=true;
 n=0;const dq=(x,y,z,k,rz)=>{M4.compose(V.set(x,y,z),Q.copy(cam.quaternion).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),rz)),V2.set(k,k,k));puffs.setMatrixAt(n++,M4)};
 if(shot==='d'){for(let i=0;i<46;i++){const t0=7.55+i*.033,a=t-t0;if(a<0)continue;const yaw=Math.sin(t0*3.2)*.13,d=6+h(i)*14;const g=back(a,0,.18);dq(-Math.sin(yaw)*d+(h(i+7)-.5)*3,.45+a*.8,-1-d,(.7+h(i+3)*.9)*g*(1+a*.8),h(i)*6)}
  for(let i=0;i<34;i++){const a=(t-8.82-h(i)*.22)/.26;if(a<=0)continue;const f=new T.Vector3((h(i+11)-.5)*1.7,(h(i+31)-.5)*2.9,-2.6+i*.012).applyMatrix4(cam.matrixWorld);dq(f.x,f.y,f.z,1.15*back(a,0,1),h(i)*6)}}
 if(shot==='e')for(let i=0;i<34;i++){const a=(t-9.36-h(i)*.1)/.55;if(a>=1)continue;const e=ss(a,0,1),X=(h(i+11)-.5)*1.7,Y=(h(i+31)-.5)*2.9;const f=new T.Vector3(X+Math.sign(X)*e*1.3,Y+e*.35,-2.6+i*.012).applyMatrix4(cam.matrixWorld);dq(f.x,f.y,f.z,1.15*(1-e*.9),h(i)*6+e)}
 // run-up dust under the running birds
 puffs.count=n;puffs.instanceMatrix.needsUpdate=true;
 // fit the sun shadow to the shot
 const f=shot==='b'?[0,-24,34]:shot==='d'?[0,-7,14]:[0,1.5,8.5];w.L.target.position.set(f[0],0,f[1]);w.L.position.copy(w.L.target.position).addScaledVector(sun,60);const c=w.L.shadow.camera;c.left=c.bottom=-f[2];c.right=c.top=f[2];c.near=5;c.far=130;c.updateProjectionMatrix()}
const mix2=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];

// ---- post: depth-of-field + soft AO, bloom, grade
const rt=(k,o={})=>new T.WebGLRenderTarget(Math.round(W*k),Math.round(H*k),{type:T.HalfFloatType,...o});
const A=rt(1,{samples:4,depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)}),D=rt(1),B1=rt(.25),B2=rt(.25);
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qm=new T.Mesh(new T.PlaneGeometry(2,2));qm.frustumCulled=false;qs.add(qm);
const sm=(u,f)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f});
const dof=sm({c:{value:A.texture},z:{value:A.depthTexture},foc:{value:5},ap:{value:1},px:{value:new T.Vector2(1/W,1/H)},K:{value:K}},`uniform sampler2D c,z;uniform float foc,ap,K;uniform vec2 px;
 float Z(vec2 u){float d=texture2D(z,u).x*2.-1.;return 2.*.08*600./(600.08-d*(599.92));}
 float coc(float d){return clamp(abs(1.-foc/d)*17.*ap,0.,15.)*K;}
 void main(){float d0=Z(v),c0=coc(d0);vec3 s=texture2D(c,v).rgb;float w=1.,ao=0.;float jr=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*6.28;
 for(int i=0;i<40;i++){float f=float(i)+.5,r=sqrt(f/40.),a=f*2.39996;vec2 o=vec2(cos(a),sin(a))*r;vec2 u=v+o*15.*K*px;float d=Z(u);float ci=coc(d);if(d>d0)ci=min(ci,c0*1.5);float k=smoothstep(r*15.*K-1.,r*15.*K+1.,ci);s+=texture2D(c,u).rgb*k;w+=k;}
 for(int i=0;i<12;i++){float f=float(i)+.5,a=f*2.4+jr;float rr=sqrt(f/12.)*clamp(150./d0,4.,60.)*K;float d=Z(v+vec2(cos(a),sin(a))*rr*px);float dd=d0-d;ao+=step(.02+d0*.004,dd)*(1.-smoothstep(.15,.7,dd));}
 s/=w;s*=mix(vec3(1.),vec3(.55,.42,.5),ao/12.*.75*(1.-smoothstep(25.,60.,d0)));gl_FragColor=vec4(s,1.);}`);
const br=sm({c:{value:null},d:{value:new T.Vector2()},th:{value:0}},'uniform sampler2D c;uniform vec2 d;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-12;i<=12;i++){float g=exp(-float(i*i)/50.);vec3 k=min(texture2D(c,v+d*float(i)).rgb,vec3(4.));s+=max(k-th,0.)*g;w+=g;}gl_FragColor=vec4(s/w,1.);}');
const gr=sm({c:{value:D.texture},b:{value:B2.texture}},`uniform sampler2D c,b;void main(){vec3 x=texture2D(c,v).rgb+texture2D(b,v).rgb*.55;x*=1.02;
 float l=dot(x,vec3(.2126,.7152,.0722));x=mix(vec3(l),x,1.12);x=max(x,0.);float m=max(x.r,max(x.g,x.b));float mm=m<.7?m:.7+(1.-exp(-(m-.7)/.34))*.3;x*=mm/max(m,1e-4);
 x=mix(x,x*vec3(.86,.93,1.12)+vec3(.006,.006,.016),1.-smoothstep(0.,.25,l));vec2 e=v-.5;x*=1.-dot(e,e)*.42;
 x=mix(x*12.92,1.055*pow(max(x,0.),vec3(1./2.4))-.055,step(.0031308,x));x=mix(x,x*x*(3.-2.*x),.22);gl_FragColor=vec4(x,1.);}`);
const pass=(m,t)=>{qm.material=m;r.setRenderTarget(t);r.render(qs,qc)};
function draw3d(t){const o=camera(t);cam.updateMatrixWorld();pose(t);r.setRenderTarget(A);r.render(s,cam);dof.uniforms.foc.value=o.focus;dof.uniforms.ap.value=o.ap;pass(dof,D);br.uniforms.c.value=D.texture;br.uniforms.th.value=.95;br.uniforms.d.value.set(4/W,0);pass(br,B1);br.uniforms.c.value=B1.texture;br.uniforms.th.value=0;br.uniforms.d.value.set(0,4/H);pass(br,B2);pass(gr,null)}

// ---- captions and paper tags
const oc=mk(W,H),g=oc.getContext('2d');document.body.append(oc);
const CAP=[[0,'In 1932,'],[1.31,'Australia'],[1.62,'went to'],[2.08,'WAR',1],[2.31,'with'],[2.5,'EMUS.',1],[3.1,'20,000',1],[3.68,'of them'],[3.92,'were eating'],[4.36,'the wheat,'],[5.08,'so the army'],[5.58,'sent'],[5.87,'soldiers'],[6.33,'with'],[6.58,'MACHINE GUNS.',1],[7.55,'Nearly'],[7.63,'10,000',1],[8.34,'bullets'],[8.57,'later...'],[9.45,'the emus'],[9.86,'WON.',1],[10.6,'']];
const F='"Lilita One"';
function tag(x,y,txt,size,k,rot,bg,fg){if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`${size}px ${F}`;const tw=g.measureText(txt).width+size*.9,th=size*1.45;const strip=(p,c)=>{g.fillStyle=c;g.beginPath();const n=16;for(let i=0;i<=n;i++)g.lineTo(-tw/2-p+(tw+2*p)*i/n,-th/2-p+(h(i)-.5)*5);for(let i=n;i>=0;i--)g.lineTo(-tw/2-p+(tw+2*p)*i/n,th/2+p+(h(i+40)-.5)*5);g.fill()};
 g.shadowColor='rgba(40,15,10,.45)';g.shadowBlur=18*K;g.shadowOffsetY=9*K;strip(11,C.cream);g.shadowColor='transparent';strip(0,bg);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,size*.04);g.restore()}
function overlay(t){g.save();g.scale(K,K);
 const life=(a,b)=>back(t,a,a+.2)*(1-ss(t,b-.13,b));
 if(t>.1&&t<2.35)tag(540,205,'WESTERN AUSTRALIA, 1932',62,life(.1,2.3),-.03,'#c8412f',C.cream);
 if(t>3.1&&t<5.02){const n=Math.round(20000*out(t,3.1,3.85)/100)*100;tag(540,270,n.toLocaleString('en-US')+' EMUS',98,life(3.1,5.02),.03,'#2f7a70',C.cream)}
 if(t>7.55&&t<9.3){const n=Math.round(9860*cl((t-7.55)/1.25));tag(540,270,n.toLocaleString('en-US')+' BULLETS',90,life(7.55,9.25),-.03,'#c8412f',C.cream)}
 if(t>10.05){tag(330,265,'EMUS 1',104,back(t,10.05,10.25),-.05,'#e9a21f','#33201c');tag(745,300,'ARMY 0',92,back(t,10.25,10.45),.05,'#5b6a72',C.cream)}
 let c=null;for(const x of CAP)if(t>=x[0]-.02)c=x;if(c&&c[1]){const k=.86+.14*back(t,c[0]-.02,c[0]+.12);g.translate(540,1395);g.scale(k,k);g.font=`${c[2]?122:98}px ${F}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=22;g.strokeStyle='#33201c';g.shadowColor='rgba(0,0,0,.35)';g.shadowOffsetY=6*K;g.shadowBlur=8*K;g.strokeText(c[1],0,0);g.shadowColor='transparent';g.fillStyle=c[2]?'#ffd04a':'#fffaf0';g.fillText(c[1],0,0)}g.restore()}
window.frame=async(i,mime='image/jpeg',ql=.96)=>{const t=i/FPS;const fast=(t>2.86&&t<3.3)||(t>6.42&&t<6.6),n=fast?5:1;g.setTransform(1,0,0,1,0,0);
 for(let k=0;k<n;k++){let tt=t+(k/n)*.55/FPS;if(shotOf(tt)!==shotOf(t))break;draw3d(tt);g.globalAlpha=1/(k+1);g.drawImage(r.domElement,0,0)}g.globalAlpha=1;overlay(t);return oc.toDataURL(mime,ql)};
document.fonts.load('60px "Lilita One"').then(()=>window.ready=true);
