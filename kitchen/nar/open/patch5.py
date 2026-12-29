import re
def ed(f,rs):
    s=open(f).read()
    for a,b in rs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(f,'w').write(s)
s=open('vo.py').read();i=s.index("('n5','N'");j=s.index("('c1','C'")
s=s[:i]+"('n5','N','You see, America wasn\\'t the first country to think this would be a quick visit.',1.16),(0,.1),('n7',1.75),\n('knock',1.3),('n8',.8),"+s[j:]
open('vo.py','w').write(s)
ed('vo.py',[("('zoom',.95)","('zoom',.75)"),("'Hello!'","'Hello.'"),("('y1000',2.0)","('y1000',1.75)"),("(0,.55),('n9'","(0,.4),('n9'"),("('snap',.45)","('snap',.4)"),("(0,.9),('o1'","(0,.8),('o1'"),("('river',.4)","('river',.3)"),("('tide',1.9)","('tide',1.65)"),
("    if 'new' in sys.argv:\n     with ProcessPoolExecutor(3) as p:list(p.map(go,[L[i::3] for i in range(3)]))","    go([x for x in L if x[0] in sys.argv[1:]]) if sys.argv[1:] else 0   # only the named lines are made again"),
("a,r=sf.read(f'vo/{x[0]}.wav');","a,r=sf.read(f'vo/{x[0]}.wav')\n            if x[0] in FAST:subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f'vo/{x[0]}.wav','-af',f'atempo={FAST[x[0]]}','fast.wav'],check=True);a,r=sf.read('fast.wav')\n            "),
("import json,","import subprocess,json,"),("def go(ch):","FAST=dict(n9=1.08,n10=1.07,n11=1.07)   # history part a little quicker, original files untouched\ndef go(ch):")])
s=open('film.js').read()
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
cut("// 4 snap zoom on","const fEat=","// 4 farmer\n")
r("shot(M.zoom+.52,M.rew,t=>{const d=t-M.zoom-.52,","shot(M.zoom,M.rew,t=>{const d=t-M.zoom,")
r("const u=out(d/.15);TXT('1975',330,mix(-40,210,u),180)});","place(d)});")
r("const E1=wt(","const place=d=>{const u=out(cl((d-.12)/.25));c.save();c.translate(mix(-420,330,u),130);pr('plc',620,150,310,75,1.4,()=>sh('M-262,-50 L258,-53 L263,49 L-264,52Z','#2d3134',{b:5,e:8,w:4}),0,0);TXT('Saigon, 1975',0,21,62);c.restore()};\nconst E1=wt(")
r("c.fillStyle='rgba(70,60,60,.10)';c.fillRect(0,0,W,H)});","c.fillStyle='rgba(70,60,60,.10)';c.fillRect(0,0,W,H);place(9)});")
i=s.index("shot(E2,M.zoom,");j=s.index("papers(t,16,",i);k=s.index("[-1000,-150,2500,1850])});",j);s=s[:k]+"[-1000,-150,2500,1850]);place(9)});"+s[k+len("[-1000,-150,2500,1850])});"):]
# new intro
r("shot(M.n5,M.n6,t=>{const d=t-M.n5,u=out(cl(d/.42));cam(mix(1.0,1.62,u)+.05*d,mix(960,AX(108.6),u),mix(500,AY(16.6),u),()=>{","const W1=wt('n5','first')-.1,W2=wt('n5','quick')-.08;\nshot(M.n5,M.n7,t=>{const d=t-M.n5,u=out(cl(d/.42)),g=ease(lin(t,W1-.15,W1+.35));cam(mix(mix(1.0,1.6,u),1.5,g)+.03*d,mix(960,AX(108.8),u),mix(mix(500,AY(16.6),u),AY(20.4),g),()=>{")
r("put(lay('ship',760,720,370,540,1.4,ship))}c.restore()})},0,[0,0,1920,1220])},.2);","put(lay('ship',760,720,370,540,1.4,ship))}c.restore()});\n [[104.6,24.7,.16],[113.4,24.5,.24],[109.0,23.9,0]].forEach(([lo,la,dl],i)=>{const a=back(cl((t-W1-.05-dl)/.2));if(a<=0)return;const v=i===2,q=t>W2;c.save();c.translate(AX(lo),AY(la));c.scale(1,Math.max(.05,a));act('china',0,0,{k:v?.66:.5,z:2.2,ns:1,l:1,f:q||v?'smile':'',...(v?{[q?'point':'hip']:1}:{sol:1}),ht:q?(v?-.09:.05):(v?.05:-.03),hy:-3*Math.abs(Math.sin(t*4+i))});c.restore()})},0,[0,0,1920,1220])},.2);")
cut("const w6=","const henP=","")
r("lin(t,M.n7+.2,M.knock+.36)","lin(t,M.n7,M.knock+.2)");r("st=t>M.n7+1.9","st=t>M.n7+1.55")
r("[M.n7+1.45,{f:'smile',up:1,ht:.07}],[M.n7+1.95,","[M.n7+.95,{f:'smile',up:1,ht:.07}],[M.n7+1.3,");r("lin(t,M.n7+.75,M.n7+1.3)","lin(t,M.n7+.42,M.n7+.9)")
r("shot(M.n8,M.red,","shot(M.n8,M.c1-.25,");cut("// 6 China comes down","// 7 at the door","")
r("M.y1000+1.35","M.y1000+1.1",2)
# conquest now happens on the history map
r("cam(1.02+.02*d,960,600,()=>{put(asia());vnp=vnp||VNP();north(vnp);","const v=ease(lin(d,.05,.65));cam(1.16+.025*d,960,580,()=>{put(asia());vnp=vnp||VNP();north(vnp,mix(AY(23.6),AY(16.2),v));if(d<1.15)for(let i=0;i<3;i++){c.globalAlpha=cl((1.15-d)*4);arrow(AX(103.4+i*1.3),AY(25.4),AX([104.4,105.4,106.4][i]),AY(18.6),[-.1,0,.1][i],v,'#c8463a',34);c.globalAlpha=1}")
r("lin(t,M.n9+1.1,LN.n9.b+.1)","lin(t,M.n9+.95,LN.n9.b-.25)");r("if(t>M.n9+1){","if(t>M.n9+.9){");r("c.translate(1480,960)","c.translate(1440,930)")
r("t>M.n10+2.0","t>M.n10+1.8");r("e=t-M.n10-2;","e=t-M.n10-1.8;");r("M.n10+2.9","M.n10+2.6")
open('film.js','w').write(s)
s=open('mix.py').read()
r("ad(M['zoom']+.02,whoosh(.5,300,4200),.75);ad(M['zoom']+.5,thud(),.7);bed(jungle,M['zoom']+.55,","bed(jungle,M['zoom'],")
s=re.sub(r"for q in\('Beaches'.*\n","W1=wt('n5','first')-.1\nfor i in range(3):ad(W1+.05+i*.1,pop(260+i*50),.4)\n",s)
r("M['y1000']+1.35","M['y1000']+1.1");r("(3 if 0 else 0)","") if "(3 if 0 else 0)" in s else 0
r("M['n10']+2.0,.4","M['n10']+1.8,.4");r("M['n10']+2.16","M['n10']+1.96");r("M['n10']+2,","M['n10']+1.8,")
r("ad(M['n7']+1.35,","ad(M['n7']+1.1,")
r("t=M['n9']+1.1+(L['n9']['b']-M['n9']-1)*i/30","t=M['n9']+.95+(L['n9']['b']-M['n9']-1.2)*i/30")
open('mix.py','w').write(s)
