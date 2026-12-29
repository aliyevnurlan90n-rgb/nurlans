import re
old="""const bang=(t,a)=>{[0,.24,.48].forEach((q,i)=>{const d=t-a-q;if(d<0||d>.9-q*.6)return;c.save();c.translate([1330,1480,1370][i],[380,500,650][i]);c.rotate([-.14,.1,-.05][i]);const u=back(d/.12)*1.25;c.scale(u,u);TXT('KNOCK',0,20,84,'#ffd23f');c.restore()})};"""
new="""const bang=(t,a)=>{const m=c.getTransform();[0,.24,.48].forEach((q,i)=>{const d=t-a-q;if(d<0||d>.9-q*.6)return;const p=m.transformPoint(new DOMPoint([1330,1480,1370][i],[380,500,650][i])),X=cl(p.x,360,1920-330),Y=cl(p.y,150+i*130,680+i*130);c.save();c.setTransform(1,0,0,1,X,Y);c.rotate([-.14,.1,-.05][i]);const u=back(d/.12)*1.55;c.scale(u,u);TXT('KNOCK',0,20,84,'#ffd23f');c.restore()})};"""
for f in['open/film.js','part2/base.js','rest/base.js']:
    s=open(f).read();print(f,s.count(old));s=s.replace(old,new);open(f,'w').write(s)
