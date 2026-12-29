exec(open('fix1.py').read().split("ed('src/toon.js'")[0])
ed('src/main.js',[
("let yw=0;if(S.wi)yw-=S.wi*(1-out(v,S.a,S.a+.30))*1.25;if(S.wo)yw+=S.wo*inn(v,S.b-.17,S.b)*1.25;","const yw=yawOf(S,v);"),
("function setup(v){","const yawOf=(S,v)=>{let y=0;if(S.wi)y-=S.wi*(1-out(v,S.a,S.a+.30))*1.25;if(S.wo)y+=S.wo*inn(v,S.b-.17,S.b)*1.25;return y};\nfunction setup(v){"),
("draw(u);c++;g.globalAlpha=1/c;g.drawImage(r.domElement,0,0)}","draw(u);const S=shot(u),dx=n>1?(yawOf(S,u+.75/n/FPS*RATE)-yawOf(S,u))*H/2/Math.tan(cam.fov*Math.PI/360):0,m=Math.abs(dx)>6*K?8:1;for(let j=0;j<m;j++){c++;g.globalAlpha=1/c;g.drawImage(r.domElement,dx*j/m,0)}}"),
("[54.6,'']","[56,'']"),("{p:[-.15,1.8,-6.5],l:[0,1.32,-1.9],fov:49","{p:[.0,1.8,-6.5],l:[.03,1.32,-1.9],fov:50"),
])
