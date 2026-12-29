import re
exec(open('fix1.py').read().split("ed('src/toon.js'")[0])
s=open('src/main.js').read()
i=s.index("const CAP=");j=s.index("const Yl=");s=s[:i]+s[j:]
s="import {VT,CUT,CAP} from './t.js';\n"+s
s=re.sub(r"const WP=\[\[.*?\]\];","const WP=[[CUT[6],[190,204,236]]];",s,flags=re.S)
open('src/main.js','w').write(s)
ed('src/main.js',[
("SH.forEach((q,i)=>q.b=","SH.forEach((q,i)=>q.a=CUT[i]);SH.forEach((q,i)=>q.b="),
("const shot=v=>{let k=SH[0];","let FS=null;const shot=v=>{if(FS)return FS;let k=SH[0];"),
("const v=i/FPS;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;draw(v);g.drawImage(r.domElement,0,0);wipe(v);overlay(v);","const v=VT[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const dd=(v-CUT[2])/.2;if(Math.abs(dd)<1){FS=SH[1];draw(v);g.drawImage(r.domElement,0,0);g.globalAlpha=(dd+1)/2;FS=SH[2];draw(v);g.drawImage(r.domElement,0,0);FS=null;g.globalAlpha=1}else{draw(v);g.drawImage(r.domElement,0,0)}wipe(v);overlay(v,i/FPS);"),
("function overlay(v){","function overlay(v,tm){"),("if(v>=x[0]-.02)c=x;","if(tm>=x[0]-.02)c=x;"),("out(v,c[0]-.02,c[0]+.07)","out(tm,c[0]-.02,c[0]+.07)"),
# dads -> sky
("k=ss(v,5.6,11.2),j=ss(v,12.7,13.9);return{p:","k=ss(v,5.6,11.2),j=ss(v,13.2,14.15);return{p:"),
("mix(2.9,2.4,k)+.5*j","mix(2.9,2.4,k)+5.2*j"),("fov:mix(56,52,k)","fov:mix(56,52,k)+8*j"),
("const g2=ss(v,12.95,13.8)","const g2=ss(v,12.85,13.6)"),
# guard cloth -> shop cloth
("const d=lerpCam(j,lerpCam(k,a,b),c);d.focus=mix(10.5,6.6,j);","const z=inn(v,21.25,22.0);const d=lerpCam(z,lerpCam(j,lerpCam(k,a,b),c),{p:[-2.3,1.5,-2.3],l:[-3.1,.2,1.2],fov:44});d.focus=mix(mix(10.5,6.6,j),3.2,z);"),
("act:v=>{const L=16.1","act:v=>{const L=16.1"),
("k=ss(v,21.6,25.3),j=ss(v,25.2,26.4),e=lin(v,26.4,28.9);return{p:","k=ss(v,21.6,25.3),j=ss(v,25.2,26.4),e=lin(v,26.4,28.9),q=1-out(v,CUT[3],CUT[3]+1.1),z=inn(v,28.35,29.0);return mixCam(q,{p:[-1.0,1.95,-.2],l:[-.7,1.95,2.7],fov:40,focus:2.8,ap:.5},mixCam(z,{p:[.75,1.15,-2.5],l:[.62,.78,-1.3],fov:40,focus:1.3,ap:.5},{p:"),
("l:[mix(.1,-.05,k)-.05*j,mix(1.5,1.3,k)-.16*j,.4],fov:47,focus:mix(5.6,4.4,j),ap:.6,roll:0}}","l:[mix(.1,-.05,k)-.05*j,mix(1.5,1.3,k)-.16*j,.4],fov:47,focus:mix(5.6,4.4,j),ap:.6,roll:0}))}"),
("const k=lin(v,28.5,31.0);return{p:","const k=lin(v,28.5,31.3),q=1-out(v,CUT[4],CUT[4]+1.0);return mixCam(q,{p:[-.5,1.5,-.85],l:[-.35,1.0,.3],fov:42,focus:1.2,ap:.5,roll:.02},{p:"),
("roll:.02,focus:mix(2.5,4,k),ap:.6}}","roll:.02,focus:mix(2.5,4,k),ap:.6})}"),
("const NV=[","const mixCam=(k,b,a)=>{const c=lerpCam(k,a,b);c.focus=mix(a.focus,b.focus,k);c.ap=mix(a.ap,b.ap,k);return c};const NV=["),
("[4.9,5.7,","[4.9,5.95,"),("[27.75,28.65,","[27.75,28.75,"),("[43.3,44.65,","[43.3,44.9,"),
])
