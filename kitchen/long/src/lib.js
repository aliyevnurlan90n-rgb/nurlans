import * as T from 'three';import {mk} from './toon.js';import {mergeGeometries as MG} from 'three/examples/jsm/utils/BufferGeometryUtils.js';import {RoundedBoxGeometry as RB} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export{MG};
let seed=11;export const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
export const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(hs(i,j)*(1-u)+hs(i+1,j)*u)*(1-v)+(hs(i,j+1)*(1-u)+hs(i+1,j+1)*u)*v};
export const fbm=(x,y,o=5)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*vn(x,y);x=x*2.03+7;y=y*2.03+3;a*=.5}return s};
export const tex=(c,rep,srgb=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
// colour + normal map from a per-pixel function returning [r,g,b,height]
export const bake=(n,f,str,rep)=>{const a=mk(n,n),b=mk(n,n),A=a.getContext('2d'),B=b.getContext('2d'),I=A.createImageData(n,n),J=B.createImageData(n,n),H=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=f(x/n,y/n),i=(y*n+x)*4;for(let k=0;k<3;k++)I.data[i+k]=v[k];I.data[i+3]=255;H[y*n+x]=v[3]}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const h=(q,w)=>H[((w+n)%n)*n+(q+n)%n],dx=(h(x-1,y)-h(x+1,y))*str,dy=(h(x,y+1)-h(x,y-1))*str,l=Math.hypot(dx,dy,1),i=(y*n+x)*4;J.data[i]=127+127*dx/l;J.data[i+1]=127+127*dy/l;J.data[i+2]=127+127/l;J.data[i+3]=255}
  A.putImageData(I,0,0);B.putImageData(J,0,0);return{map:tex(a,rep),normalMap:tex(b,rep,false)}};
export const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.7,...o});
export const G=(g,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)));return g};
export const ms=(gs,mat,p)=>{const m=new T.Mesh(MG(gs),mat);m.castShadow=m.receiveShadow=true;p.add(m);return m};
export const box=(w,h,d,r=.015,s=2)=>new RB(w,h,d,s,Math.min(r,w/2.01,h/2.01,d/2.01)),cyl=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n);
export const rod=(a,b,r,n=8)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),g=cyl(r,r,d.length(),n).toNonIndexed();g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));g.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);return g};
export const tube=(pts,r,n=24,k=8)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,k).toNonIndexed();
export const inst=(g,m,n,p,sh=true)=>{const q=new T.InstancedMesh(g,m,n);q.castShadow=sh;q.receiveShadow=true;q.frustumCulled=false;p.add(q);return q};

const m4=new T.Matrix4(),q4=new T.Quaternion(),eu=new T.Euler();
export const setI=(m,i,x,y,z,sx,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>{eu.set(rx,ry,rz);q4.setFromEuler(eu);m4.compose(new T.Vector3(x,y,z),q4,new T.Vector3(sx,sy,sz));m.setMatrixAt(i,m4)};
