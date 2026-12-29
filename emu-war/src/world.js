import * as T from 'three';import {mk,C} from './draw.js';import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
let seed=7;export const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const tex=(cv,rep)=>{const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
const paint=(w,h,base,f)=>{const c=mk(w,h),g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,w,h);f&&f(g,w,h);
  for(let i=0;i<w*h/60;i++){g.fillStyle=R()>.5?'rgba(255,240,210,.07)':'rgba(50,20,20,.07)';g.fillRect(R()*w,R()*h,1+R()*5,1+R()*2)}return c};
const M=(col,o={})=>new T.MeshStandardMaterial({color:col,roughness:.85,...o});
export function cardMat(map,glow=.32,o={}){return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:glow,alphaTest:.5,alphaToCoverage:true,side:T.DoubleSide,roughness:1,...o})}
export const cardGeo=(w,h,oy=0)=>{const g=new T.PlaneGeometry(w,h);g.translate(0,h/2-oy,0);const n=g.attributes.normal;for(let i=0;i<4;i++)n.setXYZ(i,0,.6,.8);return g};
const G=(geo,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{geo=geo.index?geo.toNonIndexed():geo;geo.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)));return geo};
const mesh=(gs,mat,p)=>{const m=new T.Mesh(gs.length?mergeGeometries(gs):gs,mat);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const box=(w,h,d,r=.02)=>new RoundedBoxGeometry(w,h,d,2,r),cyl=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n);
export const inst=(geo,mat,n,p,sh=true)=>{const m=new T.InstancedMesh(geo,mat,n);m.castShadow=sh;m.receiveShadow=true;m.frustumCulled=false;p.add(m);return m};
export const sun=new T.Vector3(-.72,.5,-.42).normalize();
export const uTime={value:0};
export function build(s){
  // sky
  const sky=new T.Mesh(new T.SphereGeometry(400,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec3 d;void main(){float h=normalize(d).y;vec3 a=vec3(1.,.72,.42),b=vec3(.36,.72,.80),c=vec3(.06,.32,.55);vec3 k=mix(a,b,smoothstep(-.02,.24,h));k=mix(k,c,smoothstep(.2,.8,h));gl_FragColor=vec4(k,1.);}'}));s.add(sky);
  s.fog=new T.Fog(new T.Color(1.,.70,.44),30,230);
  s.add(new T.HemisphereLight(0x9fcbe8,0xc07845,1.25));
  const L=new T.DirectionalLight(0xffdfae,3.5);L.position.copy(sun).multiplyScalar(60);L.castShadow=true;L.shadow.mapSize.set(4096,4096);L.shadow.bias=-.0006;L.shadow.normalBias=.03;L.shadow.radius=3;s.add(L,L.target);
  // ground
  const gt=paint(1024,1024,'#c96f3c',(g,w,h)=>{for(let i=0;i<500;i++){g.fillStyle=['rgba(226,140,76,.35)','rgba(150,66,38,.28)','rgba(240,178,104,.25)'][i%3];g.beginPath();g.ellipse(R()*w,R()*h,8+R()*60,4+R()*18,R(),0,7);g.fill()}for(let i=0;i<260;i++){g.fillStyle=i&1?'#8f4a2c':'#eab27a';g.beginPath();g.ellipse(R()*w,R()*h,2+R()*6,1+R()*4,R(),0,7);g.fill()}});
  const gg=new T.PlaneGeometry(600,600);gg.rotateX(-Math.PI/2);const gr=new T.Mesh(gg,M(0xffffff,{map:tex(gt,[100,100]),roughness:1}));gr.receiveShadow=true;s.add(gr);
  // far field sheet
  const ft=paint(512,512,'#dda23c',(g,w,h)=>{for(let y=0;y<h;y+=8){g.fillStyle=y&8?'rgba(255,214,110,.5)':'rgba(160,96,30,.45)';g.fillRect(0,y,w,4)}});
  const fg=new T.PlaneGeometry(150,95);fg.rotateX(-Math.PI/2);const ff=new T.Mesh(fg,M(0xffffff,{map:tex(ft,[30,34]),roughness:1}));ff.position.set(0,.05,-52);ff.receiveShadow=true;s.add(ff);
  // layered paper hills
  const hill=(z,h,col,sd,dir)=>{const sh=new T.Shape();sh.moveTo(-260,-2);for(let x=-260;x<=260;x+=4)sh.lineTo(x,h*(.55+.25*Math.sin(x*.021+sd)+.14*Math.sin(x*.057+sd*2.3)+.05*Math.sin(x*.19+sd)));sh.lineTo(260,-2);
    const g=new T.ShapeGeometry(sh);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:col,side:T.DoubleSide,fog:false}));m.position.z=z;s.add(m);const e=m.clone();e.material=new T.MeshBasicMaterial({color:C.cream,side:T.DoubleSide,fog:false});e.position.y=.55;e.position.z=z+dir*.6;s.add(e)};
  for(const d of[-1,1]){hill(d*205,38,0x9c7fa8,1+d,d);hill(d*165,25,0xc97a72,2.4+d,d);hill(d*130,13,0xd98a4e,4+d,d)}
  // clouds hung like cut paper
  const cc=mk(1024,420),g=cc.getContext('2d');const blobs=[[200,270,110],[340,200,140],[500,160,150],[660,210,130],[800,275,105]];
  const cl=(k,col,dy)=>{g.fillStyle=col;for(const[x,y,r]of blobs){g.beginPath();g.arc(x,y+dy,r*k,0,7);g.fill()}g.fillRect(190,265+dy,620,105*k)};
  cl(1,'#fffaf0',0);g.save();g.beginPath();g.rect(0,0,1024,420);g.clip();g.globalCompositeOperation='source-atop';cl(.86,'#ffe2bd',44);cl(.6,'#fbc795',95);g.restore();
  const ct=tex(cc),clouds=[];for(const[x,y,z,w]of[[-28,52,-150,52],[34,66,-170,64],[2,92,-160,44],[-30,46,125,50],[22,62,140,58],[2,88,150,40]]){const m=new T.Mesh(new T.PlaneGeometry(w,w*.41),new T.MeshBasicMaterial({map:ct,alphaTest:.5,alphaToCoverage:true,side:T.DoubleSide,fog:false}));m.position.set(x,y,z);s.add(m);clouds.push(m)}
  // gum trees: layered paper crowns
  const tree=(v)=>{const c=mk(700,900),g=c.getContext('2d');const art=(k)=>{g.lineCap='round';const st=(a,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(...a[0]);g.quadraticCurveTo(...a[1],...a[2]);g.stroke()};const e=k?26:0,q=k?C.cream:'#e8d3bd';
     st([[350,890],[320,650],[370,480]],46+e,q);st([[350,640],[250,520],[190,400]],26+e,q);st([[362,560],[470,470],[520,330]],24+e,q);if(!k)st([[362,890],[336,650],[382,480]],14,'#b08d78');
     const cr=[[190,360,120],[350,230,155],[520,310,125],[300,420,85],[440,430,80]];for(const[i,[x,y,r]]of cr.entries())for(let j=0;j<3;j++){if(k&&j)break;g.fillStyle=k?C.cream:['#476f4a','#6c9654','#a3b95e'][j];g.beginPath();for(let a=0;a<=40;a++){const t=a/40*6.283,rr=r*(1-j*.24)*(1+.07*Math.sin(a*2.4+i+v))+(k?13:0);const X=x-j*r*.13+Math.cos(t)*rr,Y=y-j*r*.16+Math.sin(t)*rr*.72;a?g.lineTo(X,Y):g.moveTo(X,Y)}g.fill()}};art(1);art(0);return cardMat(tex(c),.25)};
  const tm=[tree(0),tree(2)],tg=cardGeo(7,9,.1);const spots=[[-9,24,1],[10,30,1.2],[-20,34,1.3],[19,22,1],[3,46,1.2],[-34,40,1.4],[33,44,1.4],[-26,-62,1],[-12,-88,1.2],[9,-84,1.1],[27,-68,1.1],[-40,-80,1.3],[42,-84,1.3],[-3,-98,1.3],[17,-99,1.2]];
  spots.forEach(([x,z,k],i)=>{const m=new T.Mesh(tg,tm[i&1]);m.position.set(x,0,z);m.scale.setScalar(k);m.rotation.y=z>0?Math.PI:0;m.castShadow=true;s.add(m)});
  // wheat
  const wc=mk(512,640),w=wc.getContext('2d');for(let i=0;i<11;i++){const x=40+i*43+(R()-.5)*20,tx=x+(R()-.5)*50,h=90+R()*190,a=(tx-x)/600;w.lineCap='round';w.strokeStyle=['#b97a26','#d99c36','#e9b84c'][i%3];w.lineWidth=9;w.beginPath();w.moveTo(x,640);w.quadraticCurveTo(x,350,tx,h);w.stroke();
   if(i&1){w.lineWidth=11;w.beginPath();w.moveTo(x,560);w.quadraticCurveTo(x+(i%4-2)*26,420,x+(i%4-2)*44,455);w.stroke()}
   w.save();w.translate(tx,h);w.rotate(a*2);for(let k=0;k<7;k++)for(const q of[-1,1]){w.fillStyle='#b8741f';w.beginPath();w.ellipse(q*9,k*19-28,9,15,q*.5,0,7);w.fill();w.fillStyle=['#ffd566','#ffe493','#f3bb48'][i%3];w.beginPath();w.ellipse(q*9,k*19-31,6.5,12,q*.5,0,7);w.fill()}w.fillStyle='#ffe493';w.beginPath();w.ellipse(0,-46,7,16,0,0,7);w.fill();w.restore()}
  const wm=cardMat(tex(wc),.22);wm.onBeforeCompile=q=>{q.uniforms.uT=uTime;q.vertexShader='uniform float uT;varying float vNear;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    #ifdef USE_INSTANCING
    vec2 ip=instanceMatrix[3].xz;float sw=sin(uT*2.6+ip.x*.45+ip.y*.3)*.10+sin(uT*5.1+ip.x*1.7)*.03;transformed.x+=sw*uv.y*uv.y;transformed.y-=abs(sw)*.12*uv.y;vNear=distance(cameraPosition.xz,ip);
    #endif`);q.fragmentShader='varying float vNear;\n'+q.fragmentShader.replace('#include <map_fragment>','if(vNear<.62)discard;\n#include <map_fragment>\ndiffuseColor.rgb*=mix(.5,1.08,vMapUv.y);')};
  const wg=mergeGeometries([cardGeo(.8,1.0),(()=>{const g=cardGeo(.8,1.0);g.rotateY(1.57);const n=g.attributes.normal;for(let i=0;i<4;i++)n.setXYZ(i,0,.6,.8);return g})()]);
  const N=19000,wh=inst(wg,wm,N,s);const m4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();let n=0;while(n<N){const u=R(),z=-2.7-Math.pow(u,1.55)*62,half=3.5+(-z)*.52;const x=(R()*2-1)*half;if(Math.hypot(x,z)<2.6)continue;e.set(0,R()*3.14,0);q.setFromEuler(e);const k=.72+R()*.4+(-z>20?.15:0);m4.compose(new T.Vector3(x,0,z),q,new T.Vector3(k*(1+(-z)*.02),k,k));wh.setMatrixAt(n++,m4)}
  // sandbags
  const bt=tex(paint(256,256,'#d9bd86',(g,w,h)=>{g.strokeStyle='rgba(120,84,44,.33)';for(let i=0;i<256;i+=6){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.moveTo(0,i);g.lineTo(w,i);g.stroke()}}));
  const bg=new RoundedBoxGeometry(.62,.24,.36,5,.11),bags=inst(bg,M(0xffffff,{map:bt}),60,s);let b=0;for(let r=0;r<4;r++)for(let i=-4;i<=4;i++){if(r&1&&i===4)continue;const a=(i+(r&1?.5:0))*.2;e.set((R()-.5)*.1,-a*1.0+(R()-.5)*.12,(R()-.5)*.09);q.setFromEuler(e);m4.compose(new T.Vector3(Math.sin(a)*2.9,.12+r*.215,2.1-Math.cos(a)*2.9),q,new T.Vector3(1,1,1+(R()-.5)*.15));bags.setMatrixAt(b,m4);bags.setColorAt(b++,new T.Color().setHSL(.1,.35,.75+R()*.2))}bags.count=b;
  // Lewis gun: fat shroud, pan magazine, stock, tripod
  const gun=new T.Group(),steel=M(0x66758a,{metalness:.35,roughness:.42}),wood=M(0x8a4b24,{roughness:.6});
  mesh([G(cyl(.085,.085,.82,24),0,0,-.55,Math.PI/2),G(cyl(.1,.1,.05,24),0,0,-.95,Math.PI/2),G(cyl(.035,.045,.2),0,0,-1.05,Math.PI/2),G(box(.11,.15,.5),0,-.01,.05),G(cyl(.014,.014,.1),0,.12,-.9)],steel,gun);
  const pan=mesh([G(cyl(.21,.21,.075,32),0,0,0),G(cyl(.05,.05,.1),0,.02,0),...Array.from({length:12},(_,i)=>G(box(.02,.02,.13,.004),Math.cos(i*.5236)*.125,.045,Math.sin(i*.5236)*.125,0,-i*.5236+1.571))],M(0x4d596b,{metalness:.35,roughness:.38}),gun);pan.position.set(0,.13,-.04);
  mesh([G(box(.075,.14,.34),0,-.05,.45),G(box(.06,.16,.07),0,-.13,.2,-.3)],wood,gun);
  mesh([G(cyl(.018,.018,.62),-.17,-.3,-.45,0,0,-.55),G(cyl(.018,.018,.62),.17,-.3,-.45,0,0,.55)],steel,gun);gun.position.set(0,1.28,-.72);s.add(gun);
  // 1930s army truck
  const tr=new T.Group(),gn=M(0x5f7348,{roughness:.55}),dk=M(0x35302c),cr=M(0xf0dcae,{roughness:.35}),cv=M(0xd8bf8c);
  mesh([G(box(1.05,.72,1.35,.1),0,1.12,-1.75),G(box(1.55,.75,1.0,.06),0,1.1,-.62),G(box(1.6,.09,1.15,.04),0,2.12,-.6),G(box(.09,.7,.09),-.7,1.75,-1.08),G(box(.09,.7,.09),.7,1.75,-1.08),G(box(1.75,.55,2.6,.05),0,1.08,1.25),
   ...[-1,1].map(q=>G(box(.36,.09,1.15,.04),q*.75,1.02,-1.9,.12)),...[-1,1].map(q=>G(box(.36,.09,1.2,.04),q*.82,1.06,1.5))],gn,tr);
  mesh([G(box(.86,.6,.05,.02),0,1.13,-2.44),...[-1,1].map(q=>G(new T.SphereGeometry(.17,20,14),q*.56,1.32,-2.3,0,0,0,1,1,.7)),G(box(1.75,.13,.1,.04),0,.66,-2.62)],cr,tr);
  mesh([...Array.from({length:7},(_,i)=>G(box(.05,.5,.03,.01),-.3+i*.1,1.13,-2.47)),...[-1,1].flatMap(q=>[-1.9,1.5].map(z=>G(cyl(.44,.44,.22,28),q*.78,.44,z,0,0,Math.PI/2)))],dk,tr);
  mesh([-1,1].flatMap(q=>[-1.9,1.5].map(z=>G(cyl(.2,.2,.25,18),q*.78,.44,z,0,0,Math.PI/2))),cr,tr);
  const cg=new T.CylinderGeometry(.92,.92,2.6,20,1,false,0,Math.PI);cg.rotateZ(Math.PI/2);cg.rotateX(0);mesh([G(cg.clone(),0,1.45,1.25,-Math.PI/2)],cv,tr);tr.position.set(3.1,0,6.2);tr.rotation.y=.42;tr.scale.setScalar(1.12);s.add(tr);
  // windpump
  const wp=new T.Group(),iron=M(0xa9b4b6,{metalness:.4,roughness:.5}),H=8.2,gs=[];const bar=(a,b,r)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),g=cyl(r,r,d.length(),6).toNonIndexed();g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);gs.push(g)};
  const cor=(k,h)=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([x,z])=>[x*k,h,z*k]);for(let l=0;l<5;l++){const a=cor(1.1*(1-l/5.5),l/5*H),b2=cor(1.1*(1-(l+1)/5.5),(l+1)/5*H);for(let i=0;i<4;i++){bar(a[i],b2[i],.045);bar(a[i],b2[(i+1)%4],.022);bar(b2[i],b2[(i+1)%4],.03)}}mesh(gs,iron,wp);
  const fan=new T.Group();mesh(Array.from({length:18},(_,i)=>{const a=i/18*6.283;return G(box(.3,1.15,.03,.01),Math.sin(a)*1.05,Math.cos(a)*1.05,0,.0,.45,-a)}),M(0xe9eee6,{roughness:.5}),fan);mesh([G(cyl(.16,.16,.2),0,0,0,Math.PI/2),G(new T.TorusGeometry(1.2,.025,6,40),0,0,0)],iron,fan);fan.position.set(0,H+.3,-.5);wp.add(fan);
  mesh([G(box(.05,.9,1.3,.01),0,H+.3,1.6),G(box(.05,.05,1.6,.01),0,H+.3,.5)],M(0xc8412f),wp);wp.position.set(-4.6,0,15);s.add(wp);
  // homestead + tank
  const ho=new T.Group();const roof=tex(paint(256,256,'#c2553b',(g,w,h)=>{for(let i=0;i<w;i+=16){g.fillStyle='rgba(70,20,20,.35)';g.fillRect(i,0,6,h);g.fillStyle='rgba(255,200,160,.3)';g.fillRect(i+9,0,3,h)}}),[3,1]);
  mesh([G(box(6,2.5,4,.03),0,1.25,0)],M(0xf3dfb5),ho);for(const q of[-1,1]){const p=mesh([G(box(6.7,.08,2.9,.02),0,3.15,q*1.22,q*.5)],M(0xffffff,{map:roof}),ho)}mesh([G(box(6.7,.07,1.7,.02),0,2.3,-2.75,-.16)],M(0xffffff,{map:roof}),ho);
  mesh([-3.1,-1.05,1.05,3.1].map(x=>G(box(.12,2.2,.12),x,1.1,-3.4)),M(0xfff6e0),ho);mesh([G(box(.9,1.9,.06),0,.95,-2.02),G(box(1,.9,.06),-2,1.4,-2.02),G(box(1,.9,.06),2,1.4,-2.02)],M(0x3c6a72),ho);mesh([G(box(.6,1.6,.6),1.8,3.7,.4)],M(0xb0623f),ho);ho.position.set(5.5,0,20);ho.rotation.y=.2;s.add(ho);
  mesh([G(cyl(1.3,1.3,2.4,28),-8.2,1.6,17),...[0,1,2,3].map(i=>G(new T.TorusGeometry(1.31,.04,6,30),-8.2,.7+i*.6,17,Math.PI/2))],M(0x9fb3b5,{metalness:.35,roughness:.5}),s);
  // fence behind
  const fp=[],fw=[];for(let x=-26;x<=26;x+=2.6)fp.push(G(box(.13,1.25,.13,.02),x+(R()-.5)*.2,.6,10.8,(R()-.5)*.1,0,(R()-.5)*.12));for(const y of[.45,.8,1.1])fw.push(G(cyl(.012,.012,54,5),0,y,10.72,0,0,Math.PI/2));mesh(fp,M(0x9b7a5a),s);mesh(fw,iron,s);
  return{L,gun,pan,fan,clouds,wheat:wh,truck:tr};
}
