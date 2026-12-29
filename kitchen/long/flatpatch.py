import re
# marks the shots that are drawn as flat maps; run after patch3.py
s=open('src/shots3.part.js').read();f=open('src/flat.part.js').read()
P={'h6':[1,2],'a1':[0],'a11':[0],'a13':[0],'a14':[0],'a17':[1],'a5':[0],'b1':[0],'b7':[0,1,2],'m6':[1],'m9':[0,1],'m12':[0,1],'c1':[0],'n7':[0,1],'n8':[0],'d1':[0],'e1':[0,1],'e19':[0,1],'f3':[1,2],'f4':[0],'j8':[0],'k1':[0],'e11':[0,1],'c3':[1,2],'i6':[0]}
n={};out=[]
for l in s.split('\n'):
    m=re.match(r"\['(\w+)',([\d.]+),\{",l)
    if m:
        k=n.get(m[1],0);n[m[1]]=k+1
        if k in P.get(m[1],[]):l=l[:m.end()]+'pol:%d,'%(k+1)+l[m.end():]
    out.append(l)
open('src/shots3.part.js','w').write('\n'.join(out))
m=open('mk.py').read()
if 'flat.part' not in m:
    m=m.replace("s=s[:i]+open('src/over.part.js').read()","s=s[:i]+open('src/flat.part.js').read()+open('src/over.part.js').read()")
    open('mk.py','w').write(m)
o=open('src/over.part.js').read()
if 'flatOf' not in o:
    o=o.replace("draw(v);g.drawImage(r.domElement,0,0);","{const S=shot(v),F=flatOf(S);if(F){TAGS.length=0;g.save();g.scale(K,K);g.lineJoin=g.lineCap='round';F(g,cl((v-S.a)/(S.b-S.a)),v-S.a,S);g.restore()}else{draw(v);g.drawImage(r.domElement,0,0)}}")
    open('src/over.part.js','w').write(o)
