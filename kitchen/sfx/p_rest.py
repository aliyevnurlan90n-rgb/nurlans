import re
F={}
def L(f):
    if f not in F:F[f]=open('rest/'+f).read()
    return F[f]
def R(f,a,b,n=1):
    s=L(f);assert s.count(a)==n,(f,s.count(a),a[:90]);F[f]=s.replace(a,b)
# ---- timing: shorter pauses play the same movement a little faster
R('lib2.js',"const D=(t,k)=>t-M[k]","""const WP={hat:1.2,saw:1.25,stamp:1.42,splash:1.22,rope:1.2,ding:1.35,lei:1.3,pic:1.32,brg:1.34,tun:1.32,hole:1.3,cal:1.32,pop:1.3,yrs:1.38,noans:1.36,push:1.31,land:1.23,kids:1.19,years:1.33,car0:1.15,plan:1.27,news:1.2};
const D=(t,k)=>(t-M[k])*(WP[k]||1)""")
R('s14.js',"M.push+s*1.67+1.28","M.push+(s*1.67+1.28)/WP.push");R('s14.js',"real(t,M.kids+3.35,","real(t,M.kids+3.35/WP.kids,")
R('s9.js',"[M.brg-.35,M.brg+.65]","[M.brg-.35,M.brg+.45]");R('s9.js',"blast(t,M.brg+b,820","blast(t,M.brg+b/WP.brg,820");R('s9.js',"blast(t,M.brg+b+.12,","blast(t,M.brg+b/WP.brg+.12,")
R('s13.js',"[M.plan+.95,","[M.plan+.78,");R('s13.js',"[M.plan+.5,","[M.plan+.4,")
R('s5.js',"pop1(t,M.ding+.35)","pop1(d,.35)")
# ---- listeners listen, and the camera changes size
R('man.js',"act(kd,m.x??x,(m.y??y),{k:m.k??k,l,...op,...e,...p,...(m.p||{}),","""let hr=0,hw=null;for(const q of Object.keys(o.cast))if(q!==a)for(const i of IDS[q]){const g=LN[i];if(t>=g.a-.05&&t<g.b+.15){hr=t-g.a;hw=q}}if(hw&&!u){const X=(o.move&&o.move[hw]?o.move[hw](t).x:0)||o.cast[hw][1],me=m.x??x,g=LN[IDS[hw].find(i=>t<LN[i].b+.2)]||{b:t};if(p.lk===undefined&&!op.gl)p.lk=(X>me?1:-1)*(l?-1:1)*7;p.ht=(p.ht||0)+.035*Math.exp(-Math.pow((hr-(g.b-g.a)*.55)/.16,2));if(hr>.35&&hr<.95&&p.brow===undefined)p.brow=1}act(kd,m.x??x,(m.y??y),{k:m.k??k,l,...op,...e,...p,...(m.p||{}),""")
R('man.js',"z=zz/(m.k??k)*(1+.018*d);if(z<1)z=1;","z=zz*(Q.length===a.length?[1,1.13,.93,1.2][i%4]:1)/(m.k??k)*(1+.03*Math.min(d,3));if(z<1)z=1;")
# ---- closer for the punchlines
for f,ids in {'s5.js':dict(a8='FG!',a10='FG+'),'s6.js':dict(b6='DI+',b8='DI!',b10='DI!',b13='DI!',c6='TH+'),'s9.js':dict(),'s10.js':dict(g6='G+'),'s12.js':{},'s13.js':dict(j5='SS!',j10='NX+',j15='NX+',j16='SP+',j17='NX!',j24='MR+')}.items():
    for k,v in ids.items():
        s,n=re.subn(r"\['%s','%s[+!]?',"%(k,v[:-1]),"['%s','%s',"%(k,v),L(f));print(k,n,end=' ')
        F[f]=s
# ---- maps: pieces that move instead of the same arrows
R('s13.js',"arrow(AX(107.4),AY(16.6),AX(105.9),AY(16.75),.1,u,'#d9a520',26);","for(let i=0;i<7;i++){const q=ease(cl(u*1.5-i*.07)),bk=t>a?ease(lin(t,a+.5,a+1.9)):0;act('gi',mix(mix(AX(107.75),AX(105.7+i*.24),q),AX(107.9),bk),AY(16.62)+(i%2)*13+(q>0&&q<1?-5*Math.abs(Math.sin(t*11+i)):0),{k:.17,z:1.4,ns:1,l:bk>0?0:1,sk:'a',br:21,f:bk>0?'worry':'angry'})}")
i=L('s13.js').index("if(t>b){arrow(AX(107.2)");j=L('s13.js').index("'#4d6fae',20)}",i)+len("'#4d6fae',20)}")
F['s13.js']=F['s13.js'][:i]+"if(t>b)for(let i=0;i<3;i++){const q=ease(lin(t,b+i*.12,b+.8+i*.12));tnk(mix(AX(107.4),AX(105.2-(i%2)*.4),q),AY([12.3,11.5,10.9][i])-3*Math.abs(Math.sin(t*22+i))*(q<1),.085,1)}"+F['s13.js'][j:]
# ---- after My Lai: dark, quiet, then a clear date
R('s11.js',"front:()=>bowlT()});eve(.38)});else","front:()=>bowlT()});eve(.38+.45*ease(lin(t,b-1.0,b)))});else")
s=L('s11.js');i=s.index("narr('quiet','i1'");F['s11.js']=s[:i]+"""const blk=a=>{if(a<=0)return;c.save();c.globalAlpha=cl(a);c.fillStyle='#07070a';c.fillRect(-300,-300,2600,1800);c.restore()};
narr('quiet','i1',t=>{const d=D(t,'quiet'),x=mix(980,520,ease(lin(d,.5,2.0))),s=d>2.1;if(d<3.75){cam(1.4+.02*d,700,660,()=>{if(s)roomS(t,{n:'0',ns:1,farm:{f:'sad',nb:1,ht:.10+.01*Math.sin(t)},front:()=>bowlT(650)});else roomS(t,{n:'0',ns:1,farm:NOF,behind:()=>act('farmer',x,968+walk(t,7,4).y,{k:1.32,l:1,nb:1,ns:1,f:'sad',ht:.08}),front:()=>bowlT(650)});eve(.3)});blk(Math.max(1-lin(d,0,.7),ease(lin(d,2.9,3.7))))}else{blk(1);c.fillStyle='#07070a';c.fillRect(-60,-60,2040,1200);const g=ease(lin(d,3.8,4.25));c.save();c.globalAlpha=g;TXT('Four months before My Lai',960,480,72,'#b9b3a4',K,.06);c.globalAlpha=g*ease(lin(d,4.2,4.6));TXT('NOVEMBER 1967',960,620,128,'#f3ead2',K,.08);c.restore()}},0);
"""
R('s12.js',"if(t>a)year(t,a+.2,'November 1967',330,110,560)},.2);","if(t>a)year(t,a+.2,'November 1967',330,110,560);blk(1-ease(lin(t,M.i1,M.i1+.55)))},0);")
open('/dev/null')
for f,s in F.items():open('rest/'+f,'w').write(s)
print('ok')
