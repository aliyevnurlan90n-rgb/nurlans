import re
p='vo.py';s=open(p).read()
s=s.replace("guard one airport.',1.22),(0,.12),('g1','G','Quick job. In and out.',1.08),\n('yr4',.9),","guard one airport.',1.22),(0,.32),('g1','G','Quick job. In and out.',1.08),(0,.5),\n('yr4',1.5),")
s=s.replace("half a million American troops.',1.25),(0,.6),('g2','G','Slight change of plans.',.95),\n(0,.35),('r75',.6),","half a million American troops.',1.25),(0,1.15),('hit',1.5),('mess',1.0),('g2','G','Slight change of plans.',.95),\n(0,.6),('r75',.6),")
s=s.replace("('zoom',.75),('f1','F','How long have you got?',.95),('rew',1.7),","('zoom',1.1),('f1','F','How long have you got?',.95),(0,.95),('rew',2.8),")
s=s.replace("('f2','F','Oh.',.85),(0,.25)","('f2','F','Oh.',.85),(0,.35)").replace("('c2','C','Not long.',.98),\n('y1000',1.35),('f3','F','Any day now.',.82),(0,.4),","('c2','C','Not long.',.98),(0,.42),\n('y1000',2.75),('f3','F','Any day now.',.82),('f3z',.95),")
s=s.replace("('q2','Q','Big sticks.',.85),\n('river',.3),","('q2','Q','Big sticks.',.85),('lookup',1.75),\n('river',.45),").replace("('tide',1.45),('a1'","('tide',2.7),('a1'")
s=s.replace("(0,.18),('n12'","(0,.45),('n12'")
open(p,'w').write(s)
f='film.js';s=open(f).read()
a=s.index('const TA=wt(');b=s.index('// 3 rooftop')
new=open('../v3/open_new.js').read()
s=s[:a]+new+s[b:]
s=s.replace("""const L=[M.f1,M.n4,M.r75+1,M.g2+.5,M.n2+1.6,M.n1+3.4,M.n1+1]""","""const L=[M.f1,M.n4,M.r75+1,M.g2+.5,M.n2+1.6,M.n1+3.4,M.n1+1]""")
# helicopter: heavier, swaying, wind on the roof, others far away
s=s.replace("const HX=t=>1130+9*Math.sin(t*1.7),HY=t=>372+8*Math.sin(t*2.6);","const HX=t=>1130+15*Math.sin(t*1.25)+5*Math.sin(t*3.1),HY=t=>372+13*Math.sin(t*1.9)+4*Math.sin(t*4.3);\nconst farH=(t,x,y,k,l)=>{c.save();c.translate(x+6*Math.sin(t*1.4+x),y+8*Math.sin(t*1.1+x));c.scale(l?-k:k,k);c.rotate(-.06);c.globalAlpha=.8;put(lay('heliF',760,340,250,180,.6,heli));c.fillStyle='rgba(200,180,160,.45)';for(let i=0;i<2;i++)c.fill(E(0,-142,430*Math.abs(Math.cos(t*30+i))+20,8));c.restore()};\nconst gust=(t,x0,x1,y,n=9)=>{for(let i=0;i<n;i++){const q=(t*(.55+.07*(i%3))+i*.137)%1,x=mix(x1,x0,q),Y=y+(i*47%60);c.globalAlpha=.30*Math.sin(q*3.14);c.fillStyle='#d9c8a8';c.fill(E(x,Y,90+q*70,16+q*12))}c.globalAlpha=1};\nconst haze=a=>{const g=c.createLinearGradient(0,300,0,900);g.addColorStop(0,'rgba(214,190,170,0)');g.addColorStop(1,`rgba(214,190,170,${a})`);c.fillStyle=g;c.fillRect(-1000,300,3500,700)};")
s=s.replace("put(RF());smoke(250,700,t);smoke(1720,660,t+3);pr('lad'","put(RF());farH(t,mix(420,300,d/3),250,.17,0);farH(t,mix(1760,1650,d/3),190,.13,1);smoke(250,700,t);smoke(1720,660,t+3);haze(.35);pr('lad'")
s=s.replace("huey(t);papers(t,7,-60,1500,560,820,.8)","huey(t);gust(t,700,1500,520);papers(t,11,-60,1500,540,820,.8)")
s=s.replace("put(RW());smoke(-300,900,t,1.3);","put(RW());farH(t,-250-d*30,150,.30,0);farH(t,420-d*24,40,.22,0);farH(t,1950-d*40,130,.26,1);smoke(-300,900,t,1.3);haze(.4);")
# farmer looks at us, then at his bowl, then at us again
s=s.replace("[M.f1-.18,{f:'flat',lk:-26,ht:-.05}]]);const f=()=>roomS(t,{n:'0'","[M.f1-.62,{f:'flat',lk:-26,ht:-.05}],[M.f1+1.42,{f:'huh',lk:-22,ht:.05}]]);const f=()=>roomS(t,{n:'0'").replace("look=t>M.f1-.18","look=t>M.f1-.62")
# 1,000 years
i=s.index("shot(M.y1000,M.y1000+.95");j=s.index("// 9 history + Ngo Quyen")
s=s[:i]+"""shot(M.y1000,M.y1000+1.5,t=>{c.fillStyle='#15110e';c.fillRect(0,0,W,H);big(t,M.y1000+.1,'1,000 YEARS LATER',165)});
const N9M=wt('n9','China')-.12,BRD=M.y1000+1.5;
shot(BRD,N9M,t=>{const u=talk(t,'f3'),d=t-BRD,z=t>M.f3z?ease(cl((t-M.f3z)/.3)):0,p=pose(t,[[0,{f:'flat',lk:14}],[M.f3-.35,{f:'huh',lk:14}],[M.f3,{f:'smile',lk:14}],[M.f3z+.25,{f:'flat',lk:-22}]]);cam(mix(1.10+.03*d,1.75,z),mix(800,620,z),mix(585,690,z),()=>{old(t,{...p,ht:-.03+(p.ht||0)+u*.03,hy:-u*4});const b=back(cl((d-.55)/.2))*(1-cl((t-M.f3z-.75)/.12));if(b>0)mbAt(606,846-30*b+3*Math.abs(Math.sin(t*9)),.62*b,.05*Math.sin(t*8),()=>pr('nst',160,130,80,75,2.4,nestO,0,0))});speak(t,['f3'],1045,640,[860,600],[760,560],80,.35,380)});
"""+s[j:]
s=s.replace("const old=(t,o={})=>roomS(t,{dead:1,n:'0',open:1,farm:{still:1,f:'flat',","const nestO=()=>{for(let i=0;i<9;i++)ink(`M${-60+i*6},${10+(i%3)*8} Q0,${40+(i%4)*6} ${60-i*5},${6+(i%3)*9}`,5,i%2?'#7a5230':'#a07b3c');sh('M-24,-6 C-40,-40 0,-56 20,-40 C40,-44 44,-20 34,-6 C20,10 -14,10 -24,-6Z','#5b93ab',{b:5,e:8,w:3});sh('M38,-32 L58,-26 L38,-20Z','#e8b64a',{e:0,w:2.2});dot(26,-30,3.6)};\nconst old=(t,o={})=>roomS(t,{dead:1,n:'0',open:1,farm:{still:1,f:o.f||'flat',jp:o.jp,")
s=s.replace("shot(M.n9-.25,M.n10,t=>{const d=t-M.n9;","shot(N9M,M.n10,t=>{const d=t-N9M;").replace("ease(lin(t,M.n9+.95,LN.n9.b-.25))","ease(lin(t,N9M+.25,LN.n9.b-.2))").replace("if(t>M.n9+.9){c.save();c.translate(1565,962)","if(t>N9M+.2){c.save();c.translate(1565,962)")
# he looks up along the stick
s=s.replace("shot(M.q2-.14,M.river,","shot(M.q2-.14,M.lookup,")
s=s.replace("// 10 river\n","""shot(M.lookup,M.river,t=>{const d=t-M.lookup,u=ease(lin(d,.12,.85)),v=ease(lin(d,1.12,1.4));cam(mix(1.9,1.75,u),mix(1190,1060,u*(1-v)),mix(620,-190,u*(1-v)),()=>{c.fillStyle='#8cc3e0';c.fillRect(-200,-900,2300,1200);put(FL());stick(4.6,905,1300);NQ(t,{f:'smug',up:1,ht:-.05},{f:d<.12?'':d<1.12?'gog':'gog',ht:-.34*ease(lin(d,0,.4))*(1-.7*v)})},0,[0,-900,1920,1080])},.1);
// 10 river
const gauge=(t,wy)=>{mbAt(170,250,1,0,()=>{pr('gau',260,150,130,75,1.5,()=>sh('M-112,-54 L110,-57 L114,54 L-114,57Z','#fbf7ec',{b:5,e:8,w:4}),0,0);TXT(wy<700?'HIGH':'LOW',0,-4,60,wy<700?'#2f6f8f':'#a3322a',K,0);TXT('TIDE',0,46,46,'#2d3134',K,0)})};
""")
s=s.replace("t<M.n11+1.15?735:580,()=>river(t,560,b.f),0,[-190,-60,2110,1140])});","t<M.n11+1.15?735:580,()=>{river(t,560,b.f)},0,[-190,-60,2110,1140]);gauge(t,560)});")
s=s.replace("put(lay('fish',120,70,60,35,2,()=>{sh('M-44,0 C-20,-28 20,-24 34,0 C20,22 -20,26 -44,0Z','#e08a3c',{b:4,e:6,w:2.8});sh('M30,0 L54,-18 L50,0 L54,18Z','#e08a3c',{b:3,e:4,w:2.6});dot(-24,-5,4)}));c.restore()}})});","put(lay('fish',120,70,60,35,2,()=>{sh('M-44,0 C-20,-28 20,-24 34,0 C20,22 -20,26 -44,0Z','#e08a3c',{b:4,e:6,w:2.8});sh('M30,0 L54,-18 L50,0 L54,18Z','#e08a3c',{b:3,e:4,w:2.6});dot(-24,-5,4)}));c.restore()}});gauge(t,b.wy)});")
s=s.replace("shot(T1-.1,M.a1-.15,","shot(T1-.1,LKD,")
s=s.replace("const T1=M.n12,T2=M.tide;","const T1=M.n12,T2=M.tide,LKD=M.a1-1.05;")
s=s.replace("shot(M.a1-.15,M.free,","""shot(LKD,M.a1-.15,t=>{const d=t-LKD,q=ease(lin(d,.28,.6));cam(mix(2.3,1.75,q),mix(650,660,q),mix(440,690,q),()=>{river(t,905,()=>{boat(800,560,-.10,.86,{f:'shock',g:d<.25?'':'gog',lk:6,ht:.10+.24*q})})})},0);
shot(M.a1-.15,M.free,""")
# bird: no chirp clutter; labels handled in mix
open(f,'w').write(s)
h=open('f.html').read()
if 'mb.js' not in h:open('f.html','w').write(h.replace('<script src=film.js></script>','<script src=film.js></script>').replace('<script src=more.js></script>','<script src=more.js></script><script src=mb.js></script>'))
