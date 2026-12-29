import re,glob
B='/home/user/nurlans/kitchen/'
def R(f,L):
    s=open(B+f).read()
    for a,b in L:
        assert a in s,(f,a[:80]);s=s.replace(a,b)
    open(B+f,'w').write(s)
R('open/film.js',[("c.translate(1565,962);c.scale(.84,.84);pr('yr'","c.translate(480,850);c.scale(.8,.8);pr('yr'")])
s=open(B+'rest/s10.js').read()
s=s.replace("lab('CHINA',109,23.9,100)","lab('CHINA',104.9,23.7,88)").replace("cface(t,AX(111.2),AY(25.2),1.0,{h:'cn'","cface(t,AX(112.6),AY(23.7),1.0,{h:'cn'")
i=s.index("cface(t,AX(111.4),AY(15)+");j=s.index("sw:h?1:0})",i)+len("sw:h?1:0})")
s=s[:i]+"act('general',AX(111.6),AY(11.6)+(h?30*out4(cl((t-a-1.05)/.3)):0),{k:.95,l:1,f:!h?'smug':bb?'worry':'shock',ht:h?-.08:.04})"+s[j:]
open(B+'rest/s10.js','w').write(s)
# camera holds: tiny constant drifts almost gone
n=0
def g(m):
    global n
    v=float(m[2])
    if v>.065:return m[0]
    n+=1;return m[1]+('%.4f'%(v*.25)).lstrip('0')+m[3]
for f in ['open/film.js','open/more.js','open/mb.js','part2/film.js','part2/film_b.js']+[ 'rest/'+x for x in('s5.js','s6.js','s7.js','s8.js','s9.js','s10.js','s11.js','s12.js','s13.js','s14.js','s15.js','rev3.js','mb.js','man.js')]:
    try:s=open(B+f).read()
    except FileNotFoundError:print('no',f);continue
    s=re.sub(r"((?:cam|mp)\([\d.]+\+)(\.\d+)(\*(?:d\b|\(t-|D\(t))",g,s);open(B+f,'w').write(s)
print('drifts',n)
R('sfx/cam4.js',[("const n=mv?6:5","const n=mv?12:5"),("mv?.0052:.0065","mv?.0026:.0065")])
bk='''
# guest book: page, pencil, stamped stars ; living countries: soft pops
def book(t,n):
    ad(t+.02,paper(),.6);ad(t+.28,whoosh(.3,300,2200),.3)
    for i in range(7):ad(t+.44+i*.085,scratch(.075),.20*(.7+.5*rng.random()))
    for j in range(n):ad(t+1.13+j*.16,wood(150+j*22),.55);ad(t+1.13+j*.16,ting(1500+j*170),.28)
    if n==0:ad(t+1.24,wood(70),.7)
'''
def mix(p,add):
    s=open(B+p+'/mix.py').read();i=s.rindex('holes()');open(B+p+'/mix.py','w').write(s[:i]+(bk if p=='rest' or p=='part2' else "def scratch(d=.34):t=T(d);return bp(noise(d),500,5200)*np.abs(np.sin(2*np.pi*(3.2*t/d)))*np.exp(-t*3)*1.1\n"+bk)+add+'\n'+s[i:])
mix('open',"book(M['gb1'],1);ad(M['n5']+.62,pop(300),.35);ad(wt('n5','quick')-.06,pop(520),.4);ad(M['free']+.28,whoosh(.2,300,3000),.45);ad(M['free']+.34,boing(.6) if boing.__code__.co_argcount else boing(),.3)")
mix('part2',"book(M['gb2'],1);book(M['gb3'],0);ad(wt('m2','on purpose')-.03,wood(130),.5)")
mix('rest',"book(M['gb4'],2);book(M['gb5'],1);book(M['gb6'],2);ad(M['gb6']+1.74,scratch(.3),.45);book(M['gb7'],5);[ad(M['c3']+q,pop(300+40*i),.3) for i,q in enumerate((.9,1.5,2.1,2.7,3.2))];ad(M['yrs']+.12,pop(260),.35)")
