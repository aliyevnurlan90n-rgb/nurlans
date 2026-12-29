# runs after faces.py: stronger hook + stronger faces
s=open('src/toon.js').read()
def r(a,b):
    global s
    assert a in s,a[:80];s=s.replace(a,b)
# head turn: features slide further round the head, far eye narrows, nod up/down
r("const X=look*.045,ey=.004,R=.060*f.r,sp=.081+(f.r-1)*.045;","const X=look*.066,ey=.004+lookY*.012,R=.060*f.r,sp=(.081+(f.r-1)*.045)*(1-.07*Math.abs(look));")
r("const x=X+q*sp,cl=q>0?f.wk:0,","const far=1-.17*Math.max(0,q*look),x=X+q*sp,cl=q>0?f.wk:0,")
r("const eyeP=c=>{","L[0]=x-R*far;RR[0]=x+R*far;const eyeP=c=>{")
r("const X=look*.045,sp=.081+(f.r-1)*.045;for(const q","const X=look*.066,sp=(.081+(f.r-1)*.045)*(1-.07*Math.abs(look));for(const q")
r("  // eyes\n","""  if(f.pa>.3)for(const q of[-1,1])ln(c,[[X+q*sp-R*.7,ey-R*1.28],[X+q*sp,ey-R*1.48],[X+q*sp+R*.7,ey-R*1.28]],.007,`rgba(60,50,90,${.6*f.pa})`);
  if(f.ba>.8)for(const q of[-1,1])ln(c,[[X+q*.014,ey+.062],[X+q*.010,ey+.030]],.009,'rgba(23,16,26,.7)');
  // eyes\n""")
r(",1.04,hatR);drawBrows(c,f,look);",",1.04,hatR);".replace(",1.04","+(o.pop||0)*.13,1.04")+"""drawBrows(c,f,look);
  if(o.zap>.02)for(let i=0;i<7;i++){const a=.35+i/6*2.44,z=o.zap,r0=.47+.10*(1-z)+(hat?.10:0),r1=r0+.13*z;ln(c,[[Math.cos(a)*r0,Math.sin(a)*r0+.03],[Math.cos(a)*r1,Math.sin(a)*r1+.03]],.026,'#17101a');ln(c,[[Math.cos(a)*r0,Math.sin(a)*r0+.03],[Math.cos(a)*r1,Math.sin(a)*r1+.03]],.012,'#fff3c4')}""")
open('src/toon.js','w').write(s)
s=open('src/story.part.js').read()
r("o.F=F}","o.F=F;if(i&&d<.55){const big=['terror','shock','awe','betrayed','thrill'].includes(b.f)&&a.f!==b.f?1:0;if(big){o.pop=(o.pop||0)+Math.max(0,Math.sin(cl((d-.06)/.34)*3.14));o.zap=b.nz||v<7.4?0:Math.sin(cl((d-.08)/.34)*3.14)*.95;const e2=Math.exp(-Math.max(0,d-.1)*8)*(d>.1?1:0);F.r*=1+.16*e2;F.by+=.03*e2}}}")
r("1+.10*Math.exp(-(d-.05-ks_)*9)","1+.17*Math.exp(-(d-.05-ks_)*8)")
# ---- hook camera: huge terrified face -> pull out to the smoke, the sky and the plane -> in on the family -> they stare at us
i=s.index("  [0,0,{p:[-.20,-2.25,6.9]");j=s.index("  [3.15,4.85,")
s=s[:i]+"""  [0,0,{p:[.13,-3.28,1.30],l:[.11,-3.38,-1.15],fov:50,focus:2.4,ap:.35,roll:-.045}],
  [.55,1.45,{p:[-.16,-2.25,6.9],l:[-.18,-2.36,-1],fov:55,focus:7.8,ap:.2}],
  [1.75,2.85,{p:[-.62,-3.35,3.55],l:[-.62,-3.62,-1.1],fov:50,focus:4.7,ap:.35,roll:.02}],
"""+s[j:]
r("[3.15,4.85,","[3.42,4.92,")
r("if(v<1.6){const e=v/1.6;","if(v<2.4){const e=(v-.75)/1.35;")
r("f:'clench',armR:HEAD(1),look:.1})],[3.3,FR(.4","f:'clench',armR:HEAD(1),look:.1})],[2.92,FR(.15,{f:'dread',look:.1,lookY:0})],[3.5,FR(.4")
r("look:-.1,lookY:-.7,f:'dread'})],[3.35,","look:-.1,lookY:-.7,f:'dread'})],[2.86,FR(.15,{f:'alert',look:0,lookY:0})],[3.55,")
r("[2.35,FR(1,{f:'terror',look:0,lookY:.0,","[2.30,FR(1,{f:'terror',look:.6,lookY:.5,");r("[3.25,FR(.4,{lookY:1,f:'shock',","[2.90,FR(.15,{f:'plead',look:0,lookY:0})],[3.46,FR(.4,{lookY:1,f:'shock',")
r("[2.45,FR(.9,{look:0,f:'dread',lookY:.1})],[3.30,","[2.35,FR(.9,{look:.5,f:'terror',lookY:.3})],[2.95,FR(.15,{look:0,f:'dread',lookY:0,armL:HEAD(-1),armR:HEAD(1)})],[3.50,")
# cook: eyes chase the smoke up, look at us, scream, freeze
r("play('cook',[-.12,YK,-1.15],v,2,[[0,{f:'terror',look:.7,lookY:-.3,sweat:1,armL:FACE(-1),fn}],[1.55,{look:-.2,lookY:.9,f:'clench',armL:UP(-1),fn}],[2.5,{look:0,lookY:.05,f:'terror',armL:FACE(-1),fn}]",
"play('cook',[-.12,YK,-1.15],v,2,[[0,{f:'shock',look:.95,lookY:.1,sweat:1,shake:.8,armL:FACE(-1),fn}],[.24,{look:.8,lookY:1,f:'terror',nz:1,shake:1,fn}],[1.25,{look:.5,lookY:.9,f:'clench',armL:UP(-1),shake:.8,fn}],[2.05,{look:.9,lookY:.1,f:'terror',armL:FACE(-1),fn}],[2.88,{look:0,lookY:0,f:'clench',shake:.1,armL:HUG(-1),armR:HUG(1),fn:null,front:undefined}],[3.55,{lookY:1,f:'shock',shake:.4}]")
# plane passes: camera nearer so the mother's face reads
r("[32.9,36.3,{p:[11.4,2.1,10.4],l:[11.6,2.3,-3],fov:54,focus:11.2","[32.9,36.3,{p:[11.9,1.5,7.0],l:[11.9,2.0,-3],fov:54,focus:8.2")
r("[36.7,38.9,{p:[11.3,1.9,11.4],l:[11.6,3.6,-3],fov:58,focus:12","[36.7,38.9,{p:[11.7,1.35,7.4],l:[11.8,3.0,-3],fov:58,focus:8.6")
r("[3.50,FR(.4,{lookY:1,f:'awe',","[3.50,FR(.4,{lookY:1,f:'shock',") # BOYSHOCK
open('src/story.part.js','w').write(s)
m=open('audio/mix.py').read();a="# hook\nA(0,boom"
if 'gulp' not in m:
    assert a in m;m=m.replace(a,"""# hook\ngulp=np.sin(2*np.pi*(260*T(.16)-500*T(.16)**2))*np.sin(np.pi*T(.16)/.16);A(3.16,gulp,.55)
A(.30,air(1.3),.45);A(1.75,air(1.1),.22);A(0,rip(.35),.25);A(2.86,boom(62,.35),.5)\nA(0,boom""")
    m=m.replace("engine([(0,.24),(.7,.30),(1.5,.08),(2.5,.07)","engine([(0,.10),(.8,.20),(1.4,.42),(2.1,.12),(2.5,.07)").replace("for i in range(16):A(.15+i*.2,whoosh","for i in range(13):A(.15+i*.2,whoosh")
    if 'def rip' not in m:m=m.replace("# hook\n","def rip(d=.45):t=T(d);return bp(noise(d),1200,8000)*(rng.random(len(t))*.6+.4)*np.exp(-t*7)\n# hook\n",1)
    open('audio/mix.py','w').write(m)
