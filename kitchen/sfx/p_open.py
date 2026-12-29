s=open('open/film.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]);s=s.replace(a,b)
i=s.index("shot(0,TA,t=>{");j=s.index("const GSOL=")
i2=s.index("put(lay('apbg',1920,1220");j2=s.index("}));\n const b=Math.max(.6")
apb=s[i2+4:j2+2]   # lay(...) expression
s=s[:i2]+"put(APB()"+s[j2+2:]
new=r"""const APB=()=>"""+apb+r""";
const TB1=wt('n1','three and')-.12,TMP=2.35;
// one figure = one hundred marines, in tidy rows
const block=(t,x,y,k,a,dx=62,dy=46)=>{for(let r=0;r<5;r++)for(let i=0;i<7;i++){const u=out(cl((t-a-r*.05-i*.012)/.14));if(u<=0)continue;act('gi',x+(i-3)*dx*k*3+(r%2)*14*k*3,y+(r-2)*dy*k*3-(1-u)*120,{k:k*(.92+r*.05),z:1.4,ns:1,f:(i+r)%3?'':'smile',sk:'abcd'[(i+r*2)%4],hy:-3*Math.abs(Math.sin(t*7+r))})}};
const nMar=(x,y,s,u)=>{if(u<=0)return;c.save();c.translate(x,y);c.scale(s*u,s*u);c.rotate(-.02);pr('nmr',820,250,410,125,1.5,()=>sh('M-360,-92 L356,-98 L362,84 L-364,90Z','#fdfaf2',{b:7,e:10,w:5}),0,0);TXT('3,500 MARINES',0,34,98,'#a3322a',K,0);c.restore()};
// 1a the general, very close, and his very small airport   1b the marines, all of them
shot(0,TMP,t=>{const q=ease(lin(t,TB1,TB1+.28)),z=mix(1.16-.10*out(cl(t/.3))+.035*t,1.0,q);cam(z,mix(1010,960,q),mix(520,600,q),()=>{put(APB());
 const b=1+.10*Math.exp(-Math.max(0,t-.25)*7)*Math.sin(t*26);c.save();c.translate(mix(470,300,q),mix(640,430,q));c.scale(.62*b*mix(1,.62,q),.62*b*mix(1,.62,q));put(lay('apt',960,640,480,370,1.9,airport));c.restore();
 if(q<.05){const u=back(cl((t-.42)/.16));if(u>0){c.save();c.translate(470,905);c.scale(u,u);TXT('(the airport)',0,0,58);c.restore()}}
 if(q>0)block(t,760,830,.36,TB1+.04);
 gen(t,mix(1390,1560,q),mix(1540,1300,q),mix(3.3,2.05,q),[[0,{f:'smug',gl:1,l:1,wave:1,ht:-.07}],[.62,{f:'smug',gl:1,l:1,hip:1,ht:.07}],[TB1,{f:'smile',gl:1,l:1,wave:1,ht:-.05}]])});
 nMar(760,190,1.12,back(cl((t-TB1-.12)/.16)))},0);
shot(TMP,TA,t=>{const u=ease(lin(t,TMP-.25,TA-.25)),z=mix(1.28,1.5,ease(lin(t,TMP,TA)))+4.0*Math.pow(lin(t,TA-.26,TA),2),e=lin(t,TA-.30,TA),x0=WX(236),y0=WY(38),x1=VX+16,y1=VY-6,mx=(x0+x1)/2,my=90,P=q=>[qb(q,x0,x1,mx),qb(q,y0,y1,my)];
 cam(z,mix(mix(1010,880,u),VX,e),mix(430,VY,e),()=>{put(world());const v=polys(WORLD.vn,WX,WY);c.lineWidth=5+3*Math.sin(t*8);c.lineJoin='round';c.strokeStyle='#fff';c.stroke(v);c.fillStyle='#ffb52e';c.fill(v);c.lineWidth=2;c.strokeStyle=K;c.stroke(v);
 arrow2(P,u,'#4d7d45',26);const[X,Y]=P(Math.min(.80,u*.93));for(let r=0;r<2;r++)for(let i=0;i<5;i++)act('gi',X+42+i*26+r*12,Y-4+r*22-7*Math.abs(Math.sin(t*10+i+r)),{k:.22,l:1,z:1.4,ns:1,f:i%2?'smile':'',sk:'abcd'[(i+r)%4],rot:.06*Math.sin(t*10+i)});
 if(e<.2)nMar(X+110,Y-116,.34,1);
 const rg=(t*1.3)%1;c.globalAlpha=1-rg;c.lineWidth=5;c.strokeStyle='#e4572e';c.beginPath();c.ellipse(VX,VY,18+50*rg,13+36*rg,0,0,7);c.stroke();c.globalAlpha=1;TXT('AMERICA',WX(261),WY(39),44);TXT('VIETNAM',WX(121),WY(13.5),40)})},.12);
"""
i=s.index("shot(0,TA,t=>{");j=s.index("const GSOL=")
s=s[:i]+new+s[j:]
# hen timings follow the shorter pause
R("st=t>M.n7+1.55","st=t>M.n7+1.3");R("[M.n7+1.3,{f:'shut'","[M.n7+1.12,{f:'shut'");R("[M.n7+.95,{f:'smile',up","[M.n7+.8,{f:'smile',up");R("lin(t,M.n7+.42,M.n7+.9)","lin(t,M.n7+.35,M.n7+.78)")
R("shot(M.y1000,M.y1000+1.1,","shot(M.y1000,M.y1000+.95,");R("shot(M.y1000+1.1,","shot(M.y1000+.95,")
R("c.rotate(o.ht||0);c.translate(0,230);put(lay('beard'","c.rotate(o.ht||0);c.translate(0,230);put(lay('beard'")
R("farm:{f:'flat',lk:o.lk??14,","farm:{still:1,f:'flat',lk:o.lk??14,")
# n9: marching soldiers instead of three more arrows
R("if(d<1.15)for(let i=0;i<3;i++){c.globalAlpha=cl((1.15-d)*4);arrow(AX(103.4+i*1.3),AY(25.4),AX([104.4,105.4,106.4][i]),AY(18.6),[-.1,0,.1][i],v,'#c8463a',34);c.globalAlpha=1}","for(let i=0;i<9;i++){const q=ease(lin(d,.05+i*.06,.75+i*.06)),r=Math.floor(i/3),j=i%3;act('china',mix(AX(103.6+j*1.5+r*.5),AX(104.2+j*.75+r*.2),q),mix(AY(25.6+r*.9),AY(19.0+r*1.35-j*.2),q)-5*Math.abs(Math.sin(t*9+i))*(q<1),{k:.25,z:1.4,ns:1,sol:i!==4||undefined,f:q<1?'':'smile'})}")
# conversations: other angles
R("cam(1.85+.02*(t-M.f2),640,650,","cam(t<M.f2b-.12?2.35:1.7+.02*(t-M.f2),t<M.f2b-.12?590:650,t<M.f2b-.12?680:640,")
R("cam(1.9,1250,540,","cam(2.15+.05*(t-M.o1),1290,530,")
R("cam(2.5,650,440,","cam(2.5+.12*(t-M.a1),650,440,")
open('open/film.js','w').write(s)
