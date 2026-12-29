import re
s=open('src/help.part.js').read()
s=s.replace("puff(V(-3.5+7*h(i+3)+Math.sin(TT+i)*.2,4.0-a*3.6,-1.6+2.6*h(i+6)),.085+.05*h(i),i,.95*k,[1.15,1.15,1.2])","drop(-3.5+7*h(i+3)+Math.sin(TT+i)*.2,4.0-a*3.6,-1.6+2.6*h(i+6),(.022+.02*h(i))*k)")
s=s.replace("AC('dad',","AC('dad',")
open('src/help.part.js','w').write(s)
s=open('src/sets4.part.js').read()
s=s.replace("d.push(G(cyl(.032,.032,.02,12),0,y+(j-1)*.075,.0+(j-1)*.075))","d.push(G(cyl(.034,.034,.108,12),0,y+(j-1)*.085,(j-1)*.085,0,0,Math.PI/2))").replace("s.add(g);return g});\nconst doms","ms(d,dkM,g);s.add(g);return g});\nconst doms").replace("g.position.set(x0+i*dx,y,z);const e","g.position.set(x0+i*dx,y,z+(i-3.5)*dx*.5);const e").replace("g.rotation.set(0,-.35,0)","g.rotation.set(0,-.46,0)")
open('src/sets4.part.js','w').write(s)
# ---- shots
s=open('src/shots.part.js').read()
a=s.index("const splash=");b=s.index("const deckHeli=")
s=s[:a]+"""const splash=(x,z,t,k=1)=>{if(t<0||t>1.6)return;for(let i=0;i<44;i++){const a=h(i)*6.283,r=(.3+h(i+3)*1.9)*t*1.5*k,y=(3.2+5.2*h(i+5))*t*k-6.4*t*t*k;if(y<-.1)continue;const q=(.10+.20*h(i+7))*k*Math.min(1,t*8)*(1-t*.45);drop(x+Math.cos(a)*r,y+.3,z+Math.sin(a)*r,q,q*1.25)}for(let i=0;i<22;i++){const a=i/22*6.283,r=(.5+t*2.6)*k,q=.26*k*(1-t/1.6);drop(x+Math.cos(a)*r,.12+.1*Math.sin(i*3),z+Math.sin(a)*r*.8,q*(.8+.5*h(i)),q*.5)}};
"""+s[b:]
s=s.replace('HEL.visible=!!o.hel;','HEL.visible=!!o.hel;LBY??=LB.s.position.y;SHP.forEach(q=>{q.scale.setScalar(1);q.rotation.set(0,0,0)});TRK.rotation.set(0,0,0);DOM.forEach(q=>q.scale.setScalar(1));LB.s.position.y=LBY+(o.hel?.34:0);').replace('const mapBase=','let LBY;const mapBase=')
i=s.index("const FAMC=");j=s.index("const LEN=.33;")
s=s[:i]+'''const FAMC=[['k1',.30,.0,.02],['k2',-1.36,0,-.25],['k3',-1.12,0,.30],['k4',-1.95,.52,-.30],['k5',-.36,.34,.16]];
const cabin=(u,t,F)=>{ST.cab.visible=true;cabT(TT);roomLight(0,.4,2.0,1.6,8,0xffe0b8,8);const b=.03*Math.sin(TT*2.3);
  AC('dadp',[1.02,.02+b,-.12],1,F.dad||[[0,{f:'clench',look:.7,armL:[[.0,.84],[.56,.72]],armR:[[.36,.86],[.60,.86]],sit:true,sweat:1}]]);
  AC('wifp',[-.62,.02+b,-.12],2,(F.wife||[[0,{f:'dread',look:.6,armL:HUG(-1),armR:FACE(1)}]]).map(([a,k])=>[a,{...k,sit:true}]));
  if(!F.solo)FAMC.forEach(([n,x,y,z],i)=>AC(n,[x,y+b,z],10+i,(F[n]||F.kids?.(i)||[[0,{f:['shock','plead','curious','hungry','soft'][i],look:.5,armL:HUG(-1),armR:HUG(1)}]]).map(([a,k])=>[a,n==='k5'?{...k,sit:true}:k])))};
'''+s[j:]
# cabin: seated pilot with wheel, children can slide in
s=s.replace("AC('dad',[1.55,.42,-.15],1,","AC('dadp',[1.55,.42,-.10],1,").replace("FAMC.forEach(([n,x,y,z],i)=>AC(n,[x,(n==='k4'?.05:0)+y,z]","FAMC.forEach(([n,x,y,z],i)=>AC(n,[x+(o.kx?o.kx(i):0),y,z]")
i=s.index("const X=[");head,X=s[:i],s[i+len("const X=[\n"):]
E_=[l for l in re.split(r"\n(?=\['|// -)",X.rstrip().rstrip(';').rstrip(']').rstrip()+']') if l.strip()]
# last element fix
E_=[e.rstrip().rstrip(',') for e in E_]
D={}
for e in E_:
    m=re.match(r"\['(\w+)',([.\d]+),",e)
    if m:D.setdefault(m[1],[]).append(e)
def re_id(e,new,fr=None):
    m=re.match(r"\['(\w+)',([.\d]+),",e);return f"['{new}',{m[2] if fr is None else fr},"+e[m.end():]
def rp(e,*rs):
    for a,b in rs:
        assert a in e,(e[:40],a);e=e.replace(a,b)
    return e
O=[]
keep=lambda *ids:[O.append(e) for i in ids for e in D[i]]
new=lambda t:O.extend(x.strip().rstrip(',') for x in re.split(r"\n(?=\[')",t.strip()))
exec(open('newshots.py').read())
exec(open('newshots2.py').read())
open('src/shots3.part.js','w').write(head+"const X=[\n"+",\n".join(O)+"];\n")
import sys;sys.path.insert(0,'.')
from script import LINES
have={re.match(r"\['(\w+)'",e)[1] for e in O};ids=[l[0] for l in LINES]
print('shots',len(O),'missing',[i for i in ids if i not in have],'extra',[i for i in have if i not in ids])
