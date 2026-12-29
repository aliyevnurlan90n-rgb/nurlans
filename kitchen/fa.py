import re
def ed(p,prs):
    s=open(p).read()
    for a,b in prs:
        assert s.count(a)>=1,(p,a[:70]);s=s.replace(a,b)
    open(p,'w').write(s)
ed('src/tunnel.part.js',[
("vec3(.60,.235,.105),vec3(.40,.155,.085)","vec3(.47,.245,.145),vec3(.33,.165,.105)"),("vec3(.27,.12,.085)","vec3(.225,.12,.095)"),("vec3(.74,.36,.17)","vec3(.62,.38,.22)"),
("b=vn(u*120,v*120),c=vn(u*38+4,v*38)","b=fbm(u*60,v*60,3),c=vn(u*38+4,v*38)*.75+vn(u*90,v*90)*.25"),("p=c>.80?1.22:1","p=1+.2*Math.max(0,Math.min(1,(c-.74)*14))"),("(c>.8?1.3:0)","1.2*Math.max(0,Math.min(1,(c-.74)*14))"),
("const chan=[[strip(CH,.36),.9],","const cs=(a,b)=>{const c=new T.CatmullRomCurve3(CH.map(p=>S3(p[0],p[1],0))),o=[];for(let i=0;i<=400;i++){const p=c.getPointAt(i/400);if(p.x>=a&&p.x<=b&&(i%14===0))o.push([p.x,p.y])}return o};const chan=[[strip(cs(1.66,3.68),.36),.9],[strip(cs(5.20,7.2),.36),.9],[strip(cs(8.55,20),.36),.9],"),
("[[.92,-1.95],[.95,-1.0]","[[.92,-1.86],[.95,-1.0]"),
("x=(R()-.5)*(f?80:210),z=f?-12-R()*24:-34-R()*95","x=(R()-.5)*(f?90:210),z=f?-25-R()*22:-42-R()*90"),
(":-9-R()*62,h=3.6+R()*3.2",":-24-R()*52,h=i<9?2.6+R()*1.1:3.6+R()*3.2"),("[-3.4,-5.2,-3.6,-5,-5.6,-4,-9,-9,-8.5][i]","[-6.4,-9.2,-10.6,-8,-9.6,-9,-15,-14,-14.5][i]"),
("x=f?[-4.6,3.3,8.9,","x=f?[-5.6,5.3,9.9,"),
("ms([g.toNonIndexed()],clay,st);","ms([g.toNonIndexed()],clay,st);W.pipe=ms([tube([[.45,.30,.05],[.62,.62,.2],[.78,.86,.45],[1.05,.93,.72]],.13,20,12)],clay,st);"),
])
s=open('src/story.part.js').read()
s=s.replace("{p:[.15,-.75,8.9],l:[.10,-.95,-1],fov:50,focus:9.6,ap:.25}","{p:[-.02,-1.25,8.9],l:[-.05,-1.5,-1],fov:55,focus:9.6,ap:.22}")
s=s.replace("{p:[-.35,-3.15,3.7],l:[-.32,-3.55,-1.1],fov:47,focus:4.9,ap:.35,roll:.02}","{p:[-.42,-3.35,4.0],l:[-.42,-3.72,-1.1],fov:50,focus:5.2,ap:.35,roll:.02}")
s=s.replace("{p:[.35,1.0,8.2],l:[.55,2.55,-2.5],fov:56,focus:9,ap:.2,roll:-.03}","{p:[.3,.9,8.6],l:[.45,3.5,-2.5],fov:60,focus:10,ap:.15,roll:-.03}")
s=s.replace("{p:[-.1,-1.3,8.6],l:[-.15,-1.55,-1],fov:52,focus:9.4,ap:.25}","{p:[-.1,-2.1,7.6],l:[-.12,-2.55,-1],fov:52,focus:8.6,ap:.25}")
s=s.replace("{p:[-.1,-4.9,15.6],l:[-.1,-5.15,0]","{p:[-.1,-5.4,15.6],l:[-.1,-5.75,0]")
s=s.replace("{p:[-.05,-6.75,4.4],l:[-.05,-7.0,-1],fov:46,focus:5.4,ap:.4}","{p:[-.05,-6.85,4.9],l:[-.05,-7.2,-1],fov:48,focus:5.9,ap:.35}")
# overhead pass higher, closer to clear sky
s=s.replace("mix(-62,-2.0,Math.pow(e,1.5)):-2.0+(v-5.05)*34,y=v<5.05?mix(12.5,3.5,Math.pow(e,1.1)):3.5+(v-5.05)*2.2","mix(-75,-2.5,Math.pow(e,1.35)):-2.5+(v-5.05)*30,y=v<5.05?mix(17,5.2,Math.pow(e,1.15)):5.2+(v-5.05)*2.6")
s=s.replace("w.P[0].intensity=15*k","w.P[0].intensity=9.5*k").replace("w.P[0].intensity=mix(24,5,bury)","w.P[0].intensity=mix(12,4,bury)")
# surface
s=s.replace("plane(mix(15,-4.5,e),mix(9.5,6.0,e),mix(-34,-10,e),Math.PI+.62,-.42,-.05,v)","plane(mix(9,-1.6,e),mix(9.0,6.4,e),mix(-30,-7,e),Math.PI+.75,-.50,-.06,v)").replace(".055*al)}}",".085*al)}}").replace("y:.12","y:.12")
s=s.replace("glowRed(x+Math.cos(a)*R,.12,","glowRed(x+Math.cos(a)*R,.42,")
# plan
s=s.replace("p:[mix(-.95,-.45,k),mix(-3.35,-3.1,k),mix(3.5,3.95,k)],l:[mix(-.75,-.5,k),mix(-3.45,-3.35,k),-1.6],fov:47,focus:mix(4.6,5.1,k)","p:[mix(-.75,-.30,k),mix(-3.35,-3.2,k),mix(3.7,4.5,k)],l:[mix(-.65,-.32,k),mix(-3.6,-3.55,k),-1.6],fov:51,focus:mix(4.9,5.8,k)")
s=s.replace("play('girl',[.55,YK,-.75],v,6,[[0,{eyes:'dot',mouth:'flat'","play('girl',[.25,YK,-.75],v,6,[[0,{eyes:'dot',mouth:'flat'").replace("play('man',[1.25,YK,-1.35],v,3","play('man',[1.05,YK,-1.35],v,3")
s=s.replace("c.moveTo(...p[0]);for(let j=1;j<=Math.ceil(m);j++){const f=Math.min(1,m-j+1),a=p[j-1],b=p[j];c.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f)}c.stroke()","const cv=new T.CatmullRomCurve3(p.map(q=>V(q[0],q[1],0)),false,'catmullrom',i===2||i===8||i===0?0:.5),N2=40;c.moveTo(...p[0]);for(let j=1;j<=N2*e;j++){const q=cv.getPoint(j/N2);c.lineTo(q.x,q.y)}c.stroke()")
# stove shot
s=s.replace("{p:[.35,-3.45,3.35],l:[.55,-3.75,-1.1],fov:46,focus:4.3,ap:.4}","{p:[.15,-3.4,3.9],l:[.12,-3.78,-1.1],fov:48,focus:4.9,ap:.35}").replace("{p:[.9,-3.35,3.0],l:[.95,-3.7,-1.1],fov:46,focus:4.0,ap:.4}","{p:[.35,-3.4,3.75],l:[.33,-3.80,-1.1],fov:47,focus:4.8,ap:.35}")
open('src/story.part.js','w').write(s)
