s=open('src/toon.js').read()
def r(a,b,n=None):
    global s
    assert a in s,a[:80];s=s.replace(a,b)
r(" bored:{"," yawn:{t:-.12,b:-.22,by:.05,ba:-.7,mw:.068,mc:-.062,mu:.012,ml:-.185,te:.35,bl:.3},\n puff:{t:-.25,b:-.34,by:.03,ba:-.7,mw:.034,mc:-.026,mu:.0,ml:-.040},\n hot:{t:.45,b:-.5,sl:.36,pu:.7,by:-.028,ba:1.2,mw:.098,mc:-.026,mu:.018,ml:-.060,gr:1},\n chill:{t:.06,b:-.62,by:.03,ba:-.3,mw:.085,mc:.032,mu:-.022,ml:-.032},\n bored:{")
r("c.save();c.scale(k*(1-sq*.55),k*(1+sq));c.rotate(lean);","if(o.ghost){const f=faceOf(o);c.save();c.translate(lean*2,.86+bob);c.rotate(tilt);c.scale(2.15*(1-sq),2.15*(1+sq));drawFace(c,f,look,lookY,null);drawBrows(c,f,look);if(sweat)for(let i=0;i<4;i++){const u=(sweat*1.4+i*.29)%1,x=[.21,-.21,.25,-.25][i],y=.12-u*.16;shp(c,c=>{c.moveTo(x,y+.035);c.quadraticCurveTo(x+.024,y,x,y-.012);c.quadraticCurveTo(x-.024,y,x,y+.035)},'#aee3ff',.008)}c.restore();return}\n  c.save();c.scale(k*(1-sq*.55),k*(1+sq));c.rotate(lean);")
r("fmom:{...CAST.mom,","sm1:{ghost:true},sm2:{ghost:true},fmom:{...CAST.mom,")
open('src/toon.js','w').write(s)
s=open('src/story.part.js').read()
r('[.62,.50,.44]','[.86,.44,.26]')
# springs, blinks and lips run on real time; story keys stay on the story clock
r("const perf=(v,sd,ks)=>{let i=0;","let TT=0;const IT=x=>{if(x<=VT[0])return 0;let a=0,b=VT.length-1;if(x>=VT[b])return b/30+(x-VT[b]);while(b-a>1){const m=a+b>>1;VT[m]<=x?a=m:b=m}return(a+(x-VT[a])/(VT[b]-VT[a]))/30};\nconst perf=(sv,sd,ks0)=>{const ks=ks0.map(k=>[IT(k[0]),k[1]]),v=TT;let i=0;")
r("if(b.fn)b.fn(o,v);","if(b.fn)b.fn(o,sv);")
r("const x=(v-e[0])*30;","const x=(TT-e[0])*30;if(e[1][Math.floor(x)]===-1)return;")
r("const at=q=>e[1][Math.max(0,Math.min(e[1].length-1,q))]||0","const at=q=>Math.max(0,e[1][Math.max(0,Math.min(e[1].length-1,q))]||0)")
r("Math.sin(v*21+1);F.ml","Math.sin(TT*21+1);F.ml")
i=s.index("[39.72,{f:'bored'");j=s.index("}]]);",i)+5
s=s[:i]+"""[EV.preyawn,{f:'bored',look:.5,tilt:.04,armR:[[.38,.80],[.34,.96]]}],[EV.yawn,{f:'yawn',look:0,lookY:.3,tilt:-.13,bob:.05,armR:[[.40,.84],[.26,1.02]],armL:SHRUG(-1),fn:o=>{o.lean+=.03}}],[EV.fog,{f:'bored',look:.7,lookY:0,tilt:.10,bob:0,armR:[[.38,.86],[.24,1.02]],armL:SHRUG(-1),fn:o=>lips(o,v,'pilot')}]]);"""+s[j:]
i=s.index("[45.0,{f:'dry'");s=s[:i]+"[EV.sigh,{f:'puff',slow:.3,look:0,crouch:.14,tilt:.10,fn:o=>{o.front=cassava(.62,1.20,.85,1.05)}}],[EV.again,{crouch:.05,"+s[i+len("[45.0,{"):]
r("  roomLight(2,4.45,-2.35,","""  if(false){play('sm1',[4.45+.05*Math.sin(v*2.1),-3.36,-.10],v,3,[[0,{f:'hot',look:.5,lookY:.1,shake:1,sweat:1}],[26.6,{f:'puff',shake:0,sweat:0,slow:.4}]]);
   play('sm2',[7.88+.06*Math.sin(v*1.6),-2.66,-.10],v,8,[[0,{f:'chill',look:-.5,lookY:0,fn:o=>{o.bob+=.03*Math.sin(v*3);o.tilt+=.06*Math.sin(v*2)}}],[28.15,{f:'joy',look:.4,fn:o=>{o.bob+=.03*Math.sin(v*3);o.sq+=-.04}}]])}
  roomLight(2,4.45,-2.35,""")
open('src/story.part.js','w').write(s)
m=open('mkmain.py').read()
if 'TT=i/FPS' not in m:m=m.replace("CAP,TALK}","CAP,TALK,EV}").replace("const v=VT[i];g.set","const v=VT[i];TT=i/FPS;g.set");open('mkmain.py','w').write(m)
m=open('audio/mix.py').read();open('audio/mix.py','w').write(m.replace("sf.read('audio/voice.wav')","sf.read('el/voice.wav')").replace("'audio/voice.wav'","'el/voice.wav'"))
