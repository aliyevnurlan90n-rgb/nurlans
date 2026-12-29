def ed(p,prs):
    s=open(p).read()
    for a,b in prs:
        assert s.count(a)>=1,(p,a[:80]);s=s.replace(a,b)
    open(p,'w').write(s)
ed('src/tunnel.part.js',[
("const shell=(P,z)=>{const pos=[],uv=[];let d=0;for(let i=0;i<P.length;i++){","const shell=(P,z,open)=>{const pos=[],uv=[];let d=0;for(let i=0;i<P.length;i++){if(open&&(i===P.length/2-1||i===P.length-1))continue;"),
("const z0=-z*k/4,","const z0=k?-z*k/4:.07,"),
("return A.concat(B.reverse())}","const Q=A.concat(B.reverse());Q.open=1;return Q}"),("new T.Mesh(shell(P,z),eS)","new T.Mesh(shell(P,z,P.open),eS)"),
("(i%14===0))o.push([p.x,p.y])}return o}","(i%8===0||!o.length))o.push([p.x,p.y])}return o}"),
("[strip(cs(8.55,20),.36),.9],","[strip(cs(8.55,20),.36),.9],...[10.4,11.7,13.0,14.2].map((x,i)=>[strip([[x,-.98+.05*i],[x+.06,-.45],[x+.02,.12]],.13,.02),.5]),"),
("rr(3.9,8.4,-8.2,-6.1,.6,.07,5),rr(-9.2,-4.0,-5.6,-3.3,.7,.07,6),rr(-8.6,-4.2,-9.6,-7.4,.6,.07,7)","rr(2.95,7.4,-8.2,-6.1,.6,.07,5),rr(-8.2,-3.15,-5.4,-3.1,.7,.07,6),rr(-7.6,-3.2,-9.6,-7.4,.6,.07,7)"),
("[[-2.2,-3.9],[-3.0,-4.3],[-4.2,-4.6]]","[[-2.2,-4.05],[-2.75,-4.3],[-3.35,-4.75]]"),("[[1.9,-7.3],[2.9,-7.5],[4.1,-7.4]]","[[1.95,-7.45],[2.5,-7.6],[3.1,-7.6]]"),("[[-2.0,-9.9],[-3.2,-9.4],[-4.4,-8.9]]","[[-2.1,-10.0],[-2.7,-9.6],[-3.4,-9.0]]"),
("[6,-6.6,-1.6],[-6.4,-3.8,-1.6],[-6.3,-7.9,-1.6]","[4.1,-6.6,-1.6],[-4.6,-3.6,-1.6],[-4.4,-7.9,-1.6]"),
("jar(4.6,-8.15,-1.9,1.2),jar(5.2,-8.15,-2.1,.9)","jar(3.35,-8.15,-1.9,1.2),jar(5.2,-8.15,-2.1,.9)"),("-6.2,-9.5,-1.2)],mat","-4.6,-9.5,-1.2)],mat"),
("7.6,-7.9,-1.8),G(box(.6,.42,.5,.02),7.1,-7.9,-1.7),G(box(.55,.4,.5,.02),7.35,-7.48,-1.75)","6.6,-7.9,-1.8),G(box(.6,.42,.5,.02),6.0,-7.9,-1.7),G(box(.55,.4,.5,.02),6.3,-7.48,-1.75)"),
("m.position.set(-6.5,-4.05,-2.44)","m.position.set(-4.55,-4.15,-2.44)"),
("clay=M(0xb8653a","clay=M(0x9c5a3a"),
("new T.PlaneGeometry(.24,.12).toNonIndexed()","new T.CircleGeometry(.11,6).toNonIndexed().scale(1.5,.6,1)"),("[k*.42,k*.66,k*.22]","[k*.20,k*.36,k*.10]"),
])
ed('src/toon.js',[("for(const n of['dadA'","Object.assign(CAST,{v1:{...CAST.mom,coat:['#d99a3c','#a86f2a','#6a4420'],hat:null,hs:'bob'},v2:{...CAST.man,coat:['#6d8a94','#4a6470','#2c3f49']},v3:{...CAST.girl,coat:['#7fb07a','#4f7f52','#305038']},v4:{...CAST.boy2,coat:['#c98fb0','#97607f','#5f3b55']}});\nfor(const n of['dadA'")])
ed('src/pill.part.js',[("[['DAY 412:',Yl],['CASSAVA',N]]","[['TOMORROW:',Yl],['CASSAVA',N]]")])
s=open('src/story.part.js').read()
def r(a,b):
    global s
    assert a in s,a[:80];s=s.replace(a,b)
r("{p:[-.02,-1.25,8.9],l:[-.05,-1.5,-1],fov:55,focus:9.6,ap:.22}","{p:[-.20,-2.2,7.3],l:[-.22,-2.62,-1],fov:55,focus:8.2,ap:.25}")
r("l:[-.1,-5.75,0],fov:52","l:[-.1,-5.75,0],fov:56")
r("   famWait(v);","""   famWait(v);if(v<12.6){play('v1',[-3.75,-5.33,-1.3],v,11,[[0,{eyes:'happy',mouth:'smile',look:-.6,armL:PT(-1),armR:HIP(1)}],[10,{mouth:'grin'}]]);play('v2',[4.0,-8.13,-1.2],v,12,[[0,{eyes:'dot',mouth:'grit',armL:HUG(-1),armR:HUG(1),fn:o=>{o.walk=v*8}}]]);play('v3',[-1.35,-10.52,-1.2],v,13,[[0,{eyes:'dot',mouth:'smile',look:.7,armR:UP(1)}],[10.2,{armL:UP(-1),eyes:'happy'}]]);play('v4',[.75,-10.52,-1.2],v,14,[[0,{eyes:'happy',mouth:'grin',look:-.7,armL:UP(-1),fn:o=>{o.bob+=Math.abs(Math.sin(v*7))*.12}}]])}""")
r("if(v<11.0){show('gran',[6.2,-8.12,-1.1],{eyes:'happy',mouth:'smile'})}","")
r("roomLight(3,6.1,-6.7,.1,6);roomLight(4,-6.4,-4.0,.1,6);roomLight(5,-6.3,-8.2,.1,5)","roomLight(3,4.3,-6.7,.1,7);roomLight(4,-4.6,-3.8,.1,8);roomLight(5,-4.4,-8.1,.1,6)")
r("if(k>0)target(.95,-.75,mix(4.2,1.35,k),1.15*k+.35*hit(v,15.45,.4));","")
r("  wisps(v,ss(v","  if(v>30.5)for(let j=0;j<4;j++)for(let i=0;i<10;i++){const a=(v*.5+i/10+j*.13)%1;puff(V([10.4,11.7,13.0,14.2][j]+.04+Math.sin(i+v)*.03+a*.1,-.85+a*1.5,-.2),.24+a*.5,i+v*.4,.5*ss(v,30.5,32)*(1-a),[.82,.86,.92])}\n  wisps(v,ss(v")
r("g2.position.set(u.x,.05+(1-e)*2.6+b*.06,u.z)","g2.position.set(u.x,.17+(1-e)*2.6+b*.06,u.z+.1);g2.scale.setScalar(1.15)")
r("mix(3.0,.07+.06*h(i+7),e),-.12-h(i+3)*.62","mix(3.0,.13+.07*h(i+7),e),.02-h(i+3)*.5")
r("mx=10.15-wk","mx=11.25-wk");r("wx=14.45-wk","wx=13.75-wk")
r("play('pilot',[0,-.62,-.1],v,9,[[0,{","play('pilot',[0,-.50,-.1],v,9,[[0,{sit:true,")
r("[0,0,{p:[-.35,-2.95,4.3],l:[-.35,-3.4,-1.2],fov:47,focus:5.4,ap:.3}]","[0,0,{p:[-.40,-3.1,5.0],l:[-.40,-3.55,-1.2],fov:50,focus:6.1,ap:.3}]")
r("{p:[-.45,-3.35,3.5],l:[-.42,-3.62,-1.2],fov:46,focus:4.6,ap:.4}","{p:[-.50,-3.4,4.35],l:[-.48,-3.72,-1.2],fov:49,focus:5.4,ap:.35}")
r("{p:[-.25,-3.35,3.05],l:[-.25,-3.55,-1.2],fov:45,focus:4.2,ap:.4}","{p:[-.42,-3.4,3.85],l:[-.42,-3.66,-1.2],fov:49,focus:4.9,ap:.35}")
s=s.replace("cassava(.36,1.33,","cassava(.60,1.13,");r("armR:[[.38,1.0],[.36,1.24]],armL:HIP(-1),fn:o=>{o.front=cass","armR:[[.40,.86],[.54,1.06]],armL:HIP(-1),fn:o=>{o.front=cass")
open('src/story.part.js','w').write(s)
# 2D lock-on reticle over the smoke
s=open('src/pill.part.js').read()
if 'reticle' not in s:
    s+='''function reticle(v){if(v<14.35||v>16.28)return;const k=ss(v,14.4,15.0),q=V(.95,2.1,-.8).project(cam),x=(q.x*.5+.5)*1080,y=(.5-q.y*.5)*1920,R=mix(520,175,k)*(1+.10*hit(v,15.0,.25)),al=Math.min(1,k*3)*(v>15.05?(Math.sin(v*26)>-.3?1:.45):1);g.save();g.globalAlpha=al;g.translate(x,y);g.rotate((1-k)*1.6);g.lineCap='round';for(const[c,w2]of[['rgba(10,5,10,.75)',30],['#ff3b2a',15]]){g.strokeStyle=c;g.lineWidth=w2;g.beginPath();for(let i=0;i<4;i++){const a=i*Math.PI/2+.22;g.moveTo(Math.cos(a)*R,Math.sin(a)*R);g.arc(0,0,R,a,a+Math.PI/2-.44)}for(let i=0;i<4;i++){const a=i*Math.PI/2;g.moveTo(Math.cos(a)*R*.72,Math.sin(a)*R*.72);g.lineTo(Math.cos(a)*R*1.22,Math.sin(a)*R*1.22)}g.stroke()}g.fillStyle='#ff3b2a';g.beginPath();g.arc(0,0,13,0,7);g.fill();g.restore()}
'''
    open('src/pill.part.js','w').write(s)
m=open('mkmain.py').read()
if 'reticle' not in m:
    m=m.replace(".replace('translate(540,1420)'",".replace('g.scale(K,K);for(const[a,b,p,e]of PILL)','g.scale(K,K);reticle(v);for(const[a,b,p,e]of PILL)').replace('translate(540,1420)'");open('mkmain.py','w').write(m)
