exec(open('fix1.py').read().split("ed('src/toon.js'")[0])
ed('src/main.js',[
("float w=mix(.36,.02,pow(v.y,1.15))*smoothstep(0.,.10,v.y)","float w=.40*pow(smoothstep(-.02,.26,v.y),.6)*pow(1.-v.y,.85)"),
("float c=smoothstep(.18,.24,f),e=smoothstep(.46,.52,f);","float c=smoothstep(.22,.30,f),e=smoothstep(.56,.64,f-.25*v.y);"),
("vec3(1.9,.32,.05),vec3(2.4,1.05,.14)","vec3(2.0,.26,.04),vec3(2.5,.88,.10)"),
("fireRing=(v,b,n=16,k=1)=>{","fireRing=(v,b,n=16,k=1)=>{n=Math.round(n*1.5);"),
("(.75+.5*h(i+8))*k,(1.2+1.1*h(i+4)+.3*Math.sin(v*17+i))*k","(.55+.45*h(i+8))*k,(1.1+1.3*h(i+4)+.3*Math.sin(v*17+i))*k"),
("{p:[1.5,y+2.3,-6.9],l:[-.45,y+2.55,-.4],fov:60,roll:.10}","{p:[1.2,y+2.2,-6.0],l:[-.35,y+2.0,-.4],fov:62,roll:.10}"),
("{p:[.7,2.6,-8.6],l:[-.75,3.45,-.5],fov:54","{p:[.5,2.6,-8.8],l:[-1.15,3.5,-.5],fov:58"),
("l:[.75-(v-21.27)*1.2","l:[.95-(v-21.27)*1.2"),
("show('dadB',[-.75,0,-1.6]","show('dadB',[-.6,0,-1.6]"),
("show('guard',[1.02,0,-2.5]","show('guard',[.9,0,-2.6]"),("show('cop2',[-1.02,0,-2.5]","show('cop2',[-.9,0,-2.6]"),
("l:[0,1.32,-1.9],fov:43","l:[0,1.32,-1.9],fov:49"),(",front:rifleless",""),
])
