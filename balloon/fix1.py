import re
def ed(f,L):
    s=open(f).read()
    for a,b in L:
        n=s.count(a)
        if n!=1: print(f,n,a[:70])
        s=s.replace(a,b)
    open(f,'w').write(s)
ed('src/toon.js',[
("c.save();c.scale(k,k);c.rotate(lean);","const br=eyes==='mad'||eyes==='lid'?-Math.abs(brow):Math.abs(brow);c.save();c.scale(k,k);c.rotate(lean);"),
("by+q*brow*.032","by+q*br*.032"),("by-q*brow*.032","by-q*br*.032"),
("if(hs==='short')shp(c,c=>{c.moveTo(-.32,.3)","if(hs==='short'||hs==='spike')shp(c,c=>{c.moveTo(-.32,.3)"),
])
ed('src/world.js',[
(",rod([-1.05,1.0,0],[1.05,1.0,0],.02),rod([0,1.0,-1.05],[0,1.0,1.05],.02)",""),
("rod([x,1.05,z],[x*.68,4.2,z*.68],.022),rod([x,1.05,z],[x*.95*.35,4.2,z],.014)","rod([x,1.05,z],[x*.68,4.2,z*.68],.024)"),
("]),rope,env)}\n  // basket","]),rope,env);W.envR=env.children.slice(1)}\n  // basket"),
("inst(new T.CylinderGeometry(.012,.024,.3,6),dkT,","inst(new T.CylinderGeometry(.012,.024,.3,6),M(0x5a4a44,{roughness:1}),"),
("setHSL(.2+R()*.08,.45,.45+R()*.3)","setHSL(.22+R()*.08,.42,.25+R()*.2)"),
("mix(1.75,.42,smoothstep(0.,.75,hh2))*vec3(1.15,.86,.6)","mix(1.05,.26,smoothstep(0.,.7,hh2))*vec3(1.1,.9,.72)"),
("wall=M(0xc9a988,","wall=M(0xb7aeb4,"),("color:0xb8937a,","color:0xb5a9ae,"),
("new T.MeshBasicMaterial({color:new T.Color(2.6,.35,.25),transparent:true,opacity:.9,fog:false});for","new T.MeshBasicMaterial({color:new T.Color(2.2,.35,.25),transparent:true,opacity:.9,fog:false});for"),
("CylinderGeometry(.05,.05,3.6,10),jm","CylinderGeometry(.03,.03,3.6,10),jm"),("TorusGeometry(1.95,.07,","TorusGeometry(1.95,.045,"),
("[.33,.32]" if 0 else "M(0xd9483b,{roughness:.55}),W.hero","M(0xc43c34,{roughness:.8,envMapIntensity:.4}),W.hero"),
])
ed('src/main.js',[
("gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v,s;","vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);p.xyz*=.84;gl_Position=projectionMatrix*p;}',fragmentShader:`varying vec2 v,s;"),
("new T.MeshBasicMaterial({color:C3(4,1.7,.4),fog:false}),260,s,false);let en=0;const ember=(p,k=1)=>{if(en<260)setI(EM,en++,","new T.MeshBasicMaterial({color:C3(1,1,1),fog:false}),260,s,false);let en=0;const EC=C3(4,1.7,.4);const ember=(p,k=1,c=EC)=>{if(en<260)EM.setColorAt(en,c);if(en<260)setI(EM,en++,"),
("PU.instanceColor.needsUpdate=true;","PU.instanceColor.needsUpdate=true;if(EM.instanceColor)EM.instanceColor.needsUpdate=true;"),
("depthWrite:false,depthTest:false,blending:T.AdditiveBlending,fog:false}));const glows","depthWrite:false,blending:T.AdditiveBlending,fog:false}));const glows"),
("w.env.visible=env;","w.env.visible=env;w.envR.forEach(q=>q.visible=true);"),
# hook
("lerpCam(k,{p:[2.0,y+1.9,-4.6],l:[-.35,y+3.5,-.4],fov:50,roll:.16},{p:[4.4,y-1.6,-10.8],l:[-.1,y+5.0,0],fov:54,roll:-.05})","lerpCam(k,{p:[1.5,y+2.3,-6.9],l:[-.45,y+2.55,-.4],fov:60,roll:.10},{p:[4.2,y-1.2,-11.6],l:[-.1,y+3.9,0],fov:58,roll:-.05})"),
("{p:[.7,y+1.55,-4.3],l:[.0,y+1.72,0],fov:46,roll:.05}","{p:[.5,y+1.6,-5.0],l:[.0,y+1.25,0],fov:47,roll:.05}"),
("b=1.15+.9*out(v,.0,1.5)","b=1.45+.6*out(v,.0,1.5)"),
("l:[-.1,13.2,.1],fov:46","l:[-.1,12.75,.1],fov:48"),
# border
("l:[mix(-.5,-.2,k),mix(2.6,1.2,k),4],fov:46","l:[mix(1.3,.6,k),mix(4.6,2.4,k),6],fov:58"),
("c={p:[1.6,5.9,1.0],l:[5.3,9.5,10],fov:34,roll:.03}","c={p:[3.5,9.75,4.1],l:[4.95,9.1,10],fov:42,roll:.03}"),
("show('guard',[4.75,8.3,9.55]","show('guard',[4.95,8.35,9.7]"),
("{p:[mix(-.2,-.4,j),1.5,mix(-14.4,-13.7,j)],l:[-.35,1.55,-8],fov:38}","{p:[mix(-.1,-.25,j),1.6,mix(-15,-14.5,j)],l:[-.2,1.15,-9.9],fov:42}"),
("{p:[-.7,2.0,-15.2],l:[-.2,3.6,0],fov:50}","{p:[-.4,1.9,-15.8],l:[-.1,3.0,0],fov:54}"),
("glowDot(-.35+Math.sin(a*2)*.6,2.4+Math.sin(a*Math.PI)*6.2,-8+a*20,.045+.05*a)","glowDot(2.1-5.4*a,2.3+Math.sin(a*Math.PI)*5.2,-8+a*20,.05+.07*a)"),
# balloon 1
("{p:[mix(2.8,2.1,k),2.3,mix(-10.4,-9.4,k)],l:[-.35,1.8,0],fov:44,focus:8.6","{p:[mix(1.4,.6,k),2.3,mix(-12.6,-11.8,k)],l:[-.1,1.35,0],fov:46,focus:8"),
("w.basket.visible=false;w.env.position.y=-.1;","w.basket.visible=false;w.env.position.y=-.1;w.envR.forEach(q=>q.visible=false);for(let j=0;j<7;j++)for(let i=0;i<8;i++){const a=((v*1.8+i/8)%1),x=-2.6+j*.88,sd=x>0?1:-1;glowDot(x+sd*a*.5*Math.abs(x)*.5,2.0+.5*h(j)+a*2.1,-1.7-a*.6,.075*(1-a*.75))}"),
("show('dadA',[1.75,0,-3.3]","show('dadA',[1.2,0,-4.6]"),("show('dadB',[-1.9,0,-3.1]","show('dadB',[-1.3,0,-4.5]"),
("l:[-.1,5.6-.3*k,0],fov:56","l:[-.1,4.6-.3*k,0],fov:60"),
("l:[0,mix(3.0,4.4,k)+y*.95,0],fov:mix(48,56,k)","l:[0,mix(2.6,3.2,k)+y*.95,0],fov:mix(50,58,k)"),
("glowDot(-.2-.1*a,.35,.3+a*7.4,.07)","glowDot(-1.5-.1*a,.3,.4+a*7.3,.075)"),
("{p:[mix(3.2,1.6,k),1.15,-10.6],l:[mix(-.2,-1.2,k),1.0,-3],fov:44,focus:6.6,ap:.8}","{p:[1.3-(v-21.27)*1.2,2.0,-9.6],l:[.75-(v-21.27)*1.2,.55,-4.4],fov:52,focus:5.3,ap:.7}"),
("x=2.0-i*.95-u*1.25","x=1.95-i*.82-u*1.25"),
("{p:[mix(2.2,1.7,k),1.75,mix(-6.4,-5.4,k)],l:[-.05,1.05,.0],fov:42","{p:[mix(1.6,1.0,k),1.75,mix(-7.0,-6.1,k)],l:[.2,.8,.0],fov:45"),
("{p:[mix(-1.9,1.5,k),mix(1.9,2.25,k),mix(-5.6,-5.0,k)],l:[mix(.2,-.1,k),1.5,.6],fov:46","{p:[mix(-1.4,1.1,k),mix(1.9,2.2,k),mix(-5.85,-5.6,k)],l:[mix(.05,-.05,k),1.15,.0],fov:52"),
("w.P[0].position.set(0,2.5,0);w.P[0].intensity=22","w.P[0].position.set(0,2.4,-.9);w.P[0].intensity=9"),
("show('dadA',[.95,0,-1.5],{hat:null","show('dadA',[.8,0,-1.5],{hat:null"),("show('dadB',[-1.0,0,-1.6]","show('dadB',[-.75,0,-1.6]"),
("l:[mix(-.25,-.35,k),1.5,.3],fov:43","l:[mix(-.1,-.15,k),1.12,.3],fov:46"),
("p:[1.5-.35*u,1.8,-4.9+.35*u],l:[-.15,1.5,.4],fov:44","p:[1.4-.35*u,1.85,-5.1+.35*u],l:[-.12,1.12,.4],fov:46"),
("{p:[mix(-.75,-1.5,k),mix(1.75,2.2,k),mix(-1.35,-3.5,k)],l:[mix(-.2,-.1,k),mix(1.22,1.35,k),.5],fov:44","{p:[mix(-.75,-1.2,k),mix(1.9,2.5,k),mix(-1.7,-3.6,k)],l:[mix(-.1,.15,k),mix(1.15,1.0,k),.5],fov:48"),
("w.P[0].position.set(0,2.4,-.3);w.P[0].intensity=20","w.P[0].position.set(0,2.4,-.9);w.P[0].intensity=8"),
("mix(.05,1.6,d),mix(.10,1.5,d),mix(.32,1.3,d)","mix(.05,.85,d),mix(.10,.9,d),mix(.32,.95,d)"),
("w.pile[2].scale.set(.24+.05*g,.24+.55*g,.3);w.pile[0].scale.set(.36+.12*g,.9+1.1*g,.4);w.pile[1].scale.set(.3+.14*g,.8+1.1*g,.4)","w.pile[2].scale.set(.24+.03*g,.2+.14*g,.27);w.pile[0].scale.set(.36+.08*g,.7+.65*g,.4);w.pile[1].scale.set(.3+.08*g,.6+.7*g,.4)"),
# launch
("p:[mix(3.4,2.4,k)+.9*z,mix(1.2,1.5,k)-.3*z,mix(-9.4,-6.8,k)-3.4*z],l:[-.1,mix(1.7,1.9,k)+2.7*z,0],fov:46+9*z","p:[mix(3.0,1.8,k)+.6*z,mix(1.3,1.6,k)-.1*z,mix(-9.8,-7.8,k)-3.2*z],l:[-.35,mix(1.5,1.5,k)+1.7*z,0],fov:46+12*z"),
("{p:[3.6,2.1,-6.8],l:[0,2.0+.2*k,0],fov:46,roll:.1*k},{p:[1.3,1.9,-7.6],l:[-.7,5.0,-.5],fov:50,roll:-.08}","{p:[3.4,2.1,-7.6],l:[0,1.85+.2*k,0],fov:46,roll:.1*k},{p:[1.6,1.9,-9.4],l:[-.55,3.8,-.5],fov:56,roll:-.08}"),
("{p:[-3.9,4.6,-6.6],l:[-1.6,5.3,-1.4],fov:42,roll:.06,focus:6","{p:[.7,2.6,-8.6],l:[-.75,3.45,-.5],fov:54,roll:.04,focus:7"),
("const o=V(-3.0,3.7,-4.3),t2=at(-1.9,5.6,-3.0)","const o=at(-1.0,1.75,-1.15),t2=at(-1.9,5.6,-3.4)"),("w.ext.rotation.set(.2,2.2,-.7);w.ext.scale.setScalar(1.8)","w.ext.rotation.set(.2,.4,.35);w.ext.scale.setScalar(1.7)"),
("mix(6.6,y*.9+6,ss(v,37.1,37.7))","mix(5.2,y*.95+4.2,ss(v,37.1,37.7))"),
("fireRing(v,b,15,(1.2+.5*hit(v,35.82,.6))*(1-ex))","fireRing(v,b,Math.round(15*(1-ex)),1.2+.5*hit(v,35.82,.6))"),
("  crew(v,ALL,(n,i)=>fl?{eyes:'happy'","  if(v>36.5&&!fl)show('dadB',at(-.78,.08,-.96),{eyes:'mad',mouth:'grit',look:.5,lookY:1,armL:[[-.36,.92],[-.3,1.1]],armR:[[.36,1.0],[.3,1.32]]},w.rig.rotation.z,[1.04,.86,.70]);crew(v,v>36.5&&!fl?ALL.filter(n=>n!=='kid'&&n!=='dadB'):ALL,(n,i)=>fl?{eyes:'happy'"),
("l:[0,5.9,0],fov:54},{p:[2.1,2.3,-4.7],l:[-.05,1.15,0]","l:[0,4.9,0],fov:58},{p:[2.1,2.3,-5.0],l:[-.05,.95,0]"),
("l:[.2,2.8,0],fov:56,roll:-.06},{p:[1.5,2.55,-4.7],l:[-.02,2.0,0],fov:44","l:[.2,2.2,0],fov:58,roll:-.06},{p:[1.5,2.55,-5.4],l:[-.02,1.35,0],fov:45"),
("{p:[mix(3.4,1.4,k),mix(1.7,1.65,k),mix(-9.6,-6.9,k)],l:[-.1,mix(1.9,.95,ss(v,43.6,44.0)),0],fov:46","{p:[mix(3.0,1.0,k),1.7,mix(-9.8,-8.0,k)],l:[-.15,mix(1.9,.65,ss(v,43.6,44.0)),0],fov:51"),
("const f=inn(v,43.5,43.86),ld=v>43.86;","const f=inn(v,43.5,43.86),ld=v>43.86;w.audi.visible=false;"),
("const on=ss(v,46.68,46.8);","const on=ss(v,46.68,46.8);w.audi.visible=true;"),
("{p:[2.8,1.7,-8.2],l:[-1.3,1.25,2],fov:46},{p:[2.2,1.7,-7.4],l:[-1.0,1.25,2],fov:44}","{p:[2.2,1.7,-9.2],l:[-.75,.95,1],fov:52},{p:[1.6,1.7,-8.6],l:[-.6,.95,1],fov:50}"),
("{p:[.4,1.5,-5.2],l:[.75,1.35,-1],fov:36,roll:.03}","{p:[.5,1.5,-5.4],l:[.85,1.08,-1],fov:36,roll:.03}"),
("{p:[-.3,1.45,-4.7],l:[-1.35,1.36,-.6],fov:34,roll:-.03}","{p:[-.5,1.45,-5.2],l:[-1.4,1.1,-.6],fov:35,roll:-.03}"),
("{p:[.9,1.3,-9.6],l:[-.1,2.6,0],fov:50}","{p:[.6,1.5,-10.6],l:[.1,1.7,0],fov:56}"),
("halo(p,2.6*on,1.1*on)","halo(p,1.7*on,.7*on)"),
("const q=i/46*6.283*3,g=Math.acos(1-2*(i+.5)/46),rr=2.7*out(a,0,.8);","const q=h(i+b*50)*6.283,g=Math.acos(1-2*h(i+b*70+9)),rr=(1.9+1.1*(i%3)/2)*out(a,0,.8);"),
(",4.2*(1-a))}}}",",5.5*(1-a),FC[b])}}}"),
("let[" if 0 else "// ================= SHOTS","const FC=[C3(4,.8,.6),C3(3.6,2.6,.6),C3(.7,2.2,3.6)];\n// ================= SHOTS"),
("{p:[3.0,1.9,-7.4],l:[-.1,1.6,-1],fov:42},{p:[-1.6,1.8,-6.5],l:[-.05,1.6,-1.6],fov:42,roll:.02}","{p:[2.6,2.0,-7.9],l:[-.05,1.25,-1.8],fov:46},{p:[-1.1,1.9,-7.5],l:[-.02,1.25,-1.9],fov:46,roll:.02}"),
("{p:[-.35,1.75,-4.25],l:[0,1.66,-1.9],fov:38,roll:-.03}","{p:[-.15,1.8,-6.5],l:[0,1.32,-1.9],fov:43,roll:-.03}"),
("d.focus=mix(5.2,2.4,z)","d.focus=mix(5.5,4.4,z)"),("w.P[0].intensity=8+22*g","w.P[0].intensity=6+5*g"),("halo(V(0,1.65,-1.9),2.6*g,.35*g)","halo(V(0,1.65,-1.9),2.6*g,.16*g)"),
("show('guard',[1.25,0,-2.3]","show('guard',[1.02,0,-2.5]"),("show('cop2',[-1.25,0,-2.2]","show('cop2',[-1.02,0,-2.5]"),
("g.translate(540,1390)","g.translate(540,1420)"),
])
