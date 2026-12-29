import re
L=open('/home/user/balloon/src/main.js').read()
eng1=L[L.index("import * as T"):L.index("const MOOD={")]
eng2=L[L.index("const NAMES="):L.index("// ---- rig helpers")]
post=L[L.index("// ---- post"):L.index("const PILL=")]
tail1=L[L.index("const mark=("):L.index("window.frame=")].replace('g.scale(K,K);for(const[a,b,p,e]of PILL)','g.scale(K,K);reticle(v);for(const[a,b,p,e]of PILL)').replace('translate(540,1420)','translate(540,1450)')
story=open('src/story.part.js').read()
mood,story=story.split("//==STORY==\n")
eng2=eng2.replace("800,980","800,980").replace("new Float32Array(420)","new Float32Array(1100)").replace("pg,pm,420","pg,pm,1100").replace("pn>=420","pn>=1100").replace("[0,1,2,3].map(()=>{const m=flashM","[0,1,2,3,4,5,6,7].map(()=>{const m=flashM").replace("if(gn>3)return","if(gn>7)return")
eng1=eng1.replace("build,uT","build,uT").replace(",flat}","}")
eng1=eng1.replace('person,','person,faceOf,F0,') if 'person,' in eng1 else eng1.replace('person','person,faceOf,F0',1)
eng2=eng2.replace('mk(800,980)','mk(800,1200)').replace('980/pp','1200/pp')
open('src/main.js','w').write("import {VT,CUT,CAP,TALK,EV} from './t.js';\n"+eng1+mood+eng2+story+post+"\n"+open('src/pill.part.js').read()+tail1+"window.frame=async(i,mime='image/jpeg',ql=.96)=>{const v=VT[i];TT=i/FPS;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;draw(v);g.drawImage(r.domElement,0,0);if(!q.get('clean'))overlay(v,i/FPS);return oc.toDataURL(mime,ql)};window.clip=i=>{TT=i/FPS;setup(VT[i]);return NAMES.filter(n=>act[n].m.visible&&act[n].cv.getContext('2d').getImageData(0,220,800,1).data.some((x,j)=>j%4===3&&x>100))};window.ready=true}\ninit();\n")
