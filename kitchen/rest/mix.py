import json,subprocess,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
TL=json.load(open('tl.json'));SR=48000;N=int(SR*TL['dur']);rng=np.random.default_rng(4);M=TL['M'];L={l['id']:l for l in TL['L']}
a=open('../audio/mix.py').read();b=open('../long/mix.py').read()
for n in('bp','whoosh','pop','boom','shot','paper','ting','clank','ding'):
    m=re.search(r'^def %s\(.*?(?=^\S)'%n,a,re.S|re.M);T=lambda d:np.arange(int(SR*d))/SR;noise=lambda d:rng.standard_normal(int(SR*d));exec(m.group(0))
for n in('sea','wind','chop','crowd','jungle','cheer','splash','air','thud','tick','boing','step','slidew','jetN','fire','bub','ping','chalk','snore','steps','rainN','storm','thunder','hum','tvh'):
    m=re.search(r'^def %s\(.*?(?=^\S)'%n,b,re.S|re.M);exec(m.group(0))
fx=np.zeros(N)
def ad(t,x,g=1.):
    i=int(max(0,t)*SR);j=min(N,i+len(x))
    if i<N:fx[i:j]+=x[:j-i]*g
def bed(gen,t0,t1,g,f=.15):
    d=max(.2,t1-t0);x=gen(d);x=x(d) if callable(x) else x;n=len(x);k=min(int(f*SR),n//3);e=np.ones(n);e[:k]=np.linspace(0,1,k);e[-k:]=np.linspace(1,0,k);ad(t0,x*e,g)
def knock(t,g=1.):
    for q in(0,.24,.48):ad(t+q,boom(105,.28)*1.1+bp(noise(.28),250,1500)*np.exp(-T(.28)*48)*1.2,g)
def creak(d=.5):t=T(d);f=240+130*t/d;return bp(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)*(np.sin(2*np.pi*34*t)>.2)),500,2600)*np.sin(np.pi*t/d)*.5
def gong(d=2.6):t=T(d);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)*g for f,k,g in((98,1.4,1),(147,1.7,.6),(233,2.2,.5),(311,3,.35),(466,4,.2)))*np.minimum(1,t*60)*.5
def tape(d):t=T(d);f=700+500*np.sin(2*np.pi*7*t)+900*t/d;return (np.sin(2*np.pi*np.cumsum(f)/SR)*(np.sin(2*np.pi*23*t)>-.2)*.25+bp(noise(d),1500,6000)*.3)*np.minimum(1,t*30)*np.minimum(1,(d-t)*30)
def drain(d=1.6):t=T(d);return bp(noise(d),120,900)*np.sin(np.pi*t/d)*1.1+np.sin(2*np.pi*np.cumsum(320-190*t/d+60*np.sin(2*np.pi*(6+9*t)*t))/SR)*np.sin(np.pi*t/d)*.22
def wood(f=90):return boom(f,.4)+bp(noise(.4),200,1700)*np.exp(-T(.4)*16)*1.1
sw=lambda t,g=.35:ad(t,whoosh(.32,400,2600),g)

def reed(f,d,g=1.):
    t=T(d);x=sum(np.tanh(2.2*np.sin(2*np.pi*f*q*t+.6*np.sin(2*np.pi*5.5*t))) for q in(1,1.006,2.003))/3;return bp(x,250,4200)*np.minimum(1,t*18)*np.minimum(1,(d-t)*14)*.32*g
def squeeze(t,g=1.):   # accordion wheeze: a door-opening gag sound, not music
    for i,(f,d) in enumerate(((392,.22),(494,.22),(587,.5))):ad(t+i*.2,reed(f,d),g);ad(t+i*.2,reed(f*.75,d),g*.6)
def brake(d=.7):
    t=T(d);f=2300-900*t/d+60*np.sin(2*np.pi*38*t);return bp(np.sin(2*np.pi*np.cumsum(f)/SR)*.4+noise(d)*.25,900,6000)*np.minimum(1,t*30)*(1-t/d)
def gallop(t0,t1,g=.4):
    t=t0
    while t<t1:
        for q in(0,.09,.18):ad(t+q,thud()[:int(SR*.14)],g*(.7+.3*rng.random()))
        t+=.38
def cluck(n=3):
    x=np.zeros(int(SR*(.2*n+.1)))
    for i in range(n):
        t=T(.09);z=np.tanh(2*np.sin(2*np.pi*(620*t+900*t*t)))*np.sin(np.pi*t/.09)*.3;k=int(i*.2*SR);x[k:k+len(z)]+=z
    return bp(x,400,3200)
def buzz(d):t=T(d);return bp(np.sin(2*np.pi*np.cumsum(560+70*np.sin(2*np.pi*1.3*t)+30*np.sin(2*np.pi*7*t))/SR)**3,400,3500)*(.6+.4*np.sin(2*np.pi*.9*t))*.3
def horn(d=1.1):t=T(d);return bp(np.tanh(3*sum(np.sin(2*np.pi*f*t) for f in(116,146,174))/3),80,900)*np.minimum(1,t*8)*np.minimum(1,(d-t)*6)*.4
def scratch(d=.34):t=T(d);return bp(noise(d),500,5200)*np.abs(np.sin(2*np.pi*(3.2*t/d)))*np.exp(-t*3)*1.1
def flipcard(t,g=.7):ad(t,paper(),g);ad(t+.05,wood(190),.55*g)
E=lambda id:L[id]['b']

def _wt(id,q):
    c=[id]+sorted(k for k in L if k[:-1]==id and k!=id)
    for k in c:
        if k in L and q in L[k]['x']:l=L[k];return l['a']+(l['b']-l['a'])*l['x'].index(q)/len(l['x'])*.95
    raise KeyError((id,q))
wt=_wt
def tr(f,*a):
    try:return f(*a)
    except TypeError:return f()
def ringp(d=.62):t=T(d);return (np.sin(2*np.pi*440*t)+np.sin(2*np.pi*480*t))*(np.sin(2*np.pi*20*t)>-.3)*.22*np.minimum(1,t*60)*np.minimum(1,(d-t)*40)
def beep(f=1200,d=.09):t=T(d);return np.sin(2*np.pi*f*t)*.3*np.minimum(1,(d-t)*60)*np.minimum(1,t*200)
def prop(d):t=T(d);return bp(np.tanh(3*np.sin(2*np.pi*78*t)+1.5*np.sin(2*np.pi*39*t))+noise(d)*.3,60,1400)*.35
def motor(d):t=T(d);return bp(np.tanh(2.5*np.sin(2*np.pi*(62+9*np.sin(2*np.pi*.7*t))*t))+noise(d)*.35,50,1100)*.35
def tankN(d):t=T(d);return bp(noise(d),50,420)*1.2+bp(noise(d),900,3200)*(np.sin(2*np.pi*11*t)>.3)*.25
def horn2(d=.35):t=T(d);return bp(np.tanh(2*np.sin(2*np.pi*520*t)+2*np.sin(2*np.pi*640*t)),300,3000)*.18*np.minimum(1,t*60)*np.minimum(1,(d-t)*60)
def bell(f=2600,n=2):
    x=np.zeros(int(SR*(.2*n+.6)))
    for i in range(n):t=T(.6);z=(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.41*t))*np.exp(-t*9)*.3;k=int(i*.2*SR);x[k:k+len(z)]+=z
    return x
def bang(t,g=1.):ad(t,boom(46,1.2),1.1*g);ad(t,whoosh(.9,60,1800),.8*g);ad(t+.02,bp(noise(1.),60,900)*np.exp(-T(1.)*4),.9*g)
def ft(t0,t1,dt=.25,g=.35):
    while t0<t1:ad(t0,step(),g*(.8+.4*rng.random()));t0+=dt
def quack(t,g=.5):
    for i in range(2):q=T(.13);ad(t+i*.2,bp(np.tanh(4*np.sin(2*np.pi*(260-300*q)*q)),500,2600)*np.sin(np.pi*q/.13)*.5,g)
exec(open('/home/user/nurlans/kitchen/sfx/sfx.py').read())

# no wind, birds, insects, waves, traffic or room hiss under the film: only sounds of things that happen on screen
_bed=bed;_off={id(q) for q in(globals().get(n) for n in('wind','jungle','field','night','dawn','window','room','camp','office','street','sea')) if q}
def bed(gen,t0,t1,g,f=.15):
    if id(gen) in _off or 'g_wind-1' in str(getattr(getattr(gen,'__code__',None),'co_consts','')):return
    _bed(gen,t0,t1,g,f)
WP={"hat":1.2,"saw":1.25,"stamp":1.42,"splash":1.22,"rope":1.2,"ding":1.35,"lei":1.3,"pic":1.32,"brg":1,"tun":1.32,"hole":1.3,"cal":1.32,"pop":1.3,"yrs":1.38,"noans":1.36,"push":1.31,"land":1.23,"kids":1.19,"years":1.33,"car0":1.15,"plan":1.27,"news":1.2}
for k in M:
    M[k]=Mk(M[k]);M[k].w=WP.get(k,1.)
W=wt;m=M
# 5
sw(m['a1'],.3);sw(m['a1']+2,.25)
for i in range(9):ad(m['dom']+.05+i*.09,wood(200+i*22),.5)
ad(m['dom']+.95,ting(1500),.35);ad(m['drawn']+.05,chalk(),.6);ad(m['drawn']+.35,chalk(),.6)
bed(wind,m['valley'],m['rope'],.14);bed(jungle,m['valley'],m['rope'],.22)
for i in range(7):ad(m['rope']+.1+i*.3,creak(.26),.3)
bed(jungle,m['rope'],m['night'],.22);ad(m['ding']+.35,bell(),.6);ad(m['ding']+.95,bell(),.4)
bed(night,m['night'],m['a12'],.55)
for i in range(9):ad(m['lights']+i*.03,tick(1100+i*90),.35)
ad(m['lights']+.75,gong(),.35)
for q,g_ in((.05,.9),(.32,.45),(.62,1.),(.95,.4),(1.2,.7),(1.5,.6),(1.8,1.),(2.05,.5)):bang(m['siege']+q,g_)
bed(rainN,m['lights']+.6,m['a12']+1.6,.10,.6);bed(lambda d:loop(['g_turret-1','g_turret-3'],d,hi=650),m['siege'],m['a12'],.12)
for i in range(5):bang(m['a12']+.5+i*.7+sr2.uniform(0,.2),[.3,.2,.25,.2,.3][i])
[ad(m['desk']+q,wood(170),.4) for q in(.1,.68,1.25,1.82)];ad(m['desk']+.35,S(['g_cloth1','g_cloth2'],.4,g=.4),.5);ad(m['desk']+2.72,S('f_props-book-close',.6,g=.9),1.);bed(office,m['desk'],m['one'],.8,.3);hush(float(m['desk'])+3.0,float(m['one'])-.05,.3)
bed(lambda d:loop(['g_turret-1','g_turret-3'],d,hi=500),m['a12']+.3,m['hat'],.10)
hush(m['hat']-.25,m['hat']+.05)
bed(wind,m['a12']+.2,m['hat'],.09);sw(W('a12','Almost'),.3)
for q in('ropes','bicycles','a lot'):ad(W('a12',q)-.05,pop(330),.5)
ft(m['hat']+.75,m['hat']+1.5,.18);ad(m['hat']+.1,creak(.3),.3);flipcard(m['one']+.2);ad(m['kn1']+.05,wood(100),1.);ad(m['kn1']+.05,boom(105,.28),1.)
# 6
bed(crowd,m['b1'],W('b1','and cut'),.05);c0=W('b1','and cut')
for i in range(5):ad(c0+.1+i*.13,paper(),.45)
ad(W('b1','Communist')-.05,wood(140),.5);ad(W('b1','Not-comm')-.05,wood(180),.5);ad(W('b1','temporary')-.05,pop(420),.5)
for i in range(4):ad(m['saw']+.08+i*.09,scratch(.1),.7)
ad(m['saw']+.6,pop(260),.5);ad(W('b2','election')-.05,pop(400),.45);sw(m['b2m'],.35);ft(m['b2m']+.3,m['b2l']-.5,.17,.3)
sw(W('b3','America'),.3);ad(W('b3','Ngo')-.05,wood(120),.5);ad(W('b3','because he was')+.15,paper(),.6)
for i in range(12):ad(m['b4']+.2+i*.24,paper(),.22);ad(m['b4']+.3+i*.24,wood(230),.10)
ad(m['env']+.05,paper(),.6);ad(m['env']+.65,ting(1300),.5);ad(m['b10z']+.05,tick(700),.3);ad(m['b11']+.02,pop(420),.5)
ad(m['stamp']+.27,wood(70),1.);ad(m['stamp']+1.0,boom(42,.9),1.1);ad(m['stamp']+1.0,wood(55),1.);ad(m['stamp']+1.45,cluck(1),.2)
for i in range(3):t=T(.12);ad(m['stamp']+1.5+i*.16,np.sin(2*np.pi*(3200+900*np.sin(2*np.pi*18*t))*t)*np.sin(np.pi*t/.12)*.25,.45)
# 7
bed(jungle,m['adv'],m['c3'],.22)
for i in range(7):ad(m['c1']+.7+i*.14,pop(280+i*20),.3)
sw(W('c1','And President'),.3);ad(W('c1','some advisers')-.05,pop(420),.5);ad(m['adv']+.4,thud(),.8);ad(m['adv']+.42,clank(300,14),.35)
bang(m['boom1']+.35,1.);bang(m['boom1']+.55,.7)
for i in range(8):ad(m['c3']+.5+i*.2,tick(900+i*30),.22)
bed(jungle,m['c4'],m['c11'],.2)
for i in range(8):ad(m['c4']+.6+i*.38,wood(150+10*(i%3)),.55)
ad(m['c4']+5.2,wood(80),.6);ad(W('c8','spy')-.08,slidew(120,300,.3),.4);ad(W('c10','Time')-.08,slidew(120,300,.3),.4);ad(m['spy2']+.3,pop(500),.4)
bed(crowd,m['c11'],W('c11','By November'),.13);ad(m['chair']+.02,boom(40,1.4),.35);bed(wind,m['chair'],m['c12']+1,.06)
ad(W('c12','And the war')+.95,wood(60),.9);ad(W('c12','And the war')+.95,paper(),.5)
# 8
def car(a,b,g):bed(motor,a,b,g);bed(lambda d:bp(noise(d),80,900),a,b,g*.5)
car(m['car0'],m['splash']+.18,.35);ad(m['car0']+.25,horn2(),.8);bed(cheer,m['d2']-.1,m['splash'],.05)
ad(m['splash']+.16,splash(1.),1.1);ad(m['splash']+.16,boom(50,.8),.8);bed(sea,m['splash']+.3,m['ton'],.14);quack(m['splash']+1.2);quack(m['d3z']+.3,.6);quack(W('d5','Remember')-.4,.35);bed(bub,m['splash']+.4,m['d3'],.15)
ad(m['d5']+.1,wood(130),.4)
b=W('d6','Two days');bed(sea,m['ton'],b,.12)
for i in range(4):bang(W('d6','attacked an')+i*.12,.25)
bed(storm if 'storm' in globals() else wind,b,m['d11'],.22);bed(sea,b,m['d11'],.12);[ad(q,thunder(),.6) for q in(b+.3,m['d7']+.9,m['d9']+1.4)]
for i in range(6):ad(m['d7']-.05+i*.32,beep(900,.12),.25)
for i in range(3):ad(m['squeak']+.05+i*.4,creak(.28),.5)
bed(wind,m['d11'],W('d11','A few'),.10);ad(W('d11','never')-.02,wood(80),.7);bed(sea,W('d11','flying'),m['fish'],.1);[ad(W('d11','flying')+.2+i*.35,splash(.25)[:int(SR*.15)],.35) for i in range(4)]
ad(m['fish']+.1,wood(70),.8);ad(m['fish']+.35,wood(70),.8);ad(m['fish2']+.25,pop(700),.35)
for i in range(6):ad(W('d13','Five hundred')+i*.16,tick(1000+i*60),.25)
ad(W('d13','to two')-.05,pop(300),.6);ad(m['d13n']+.1,paper(),.6);[ad(m['d13n']+q,S(['f_writing-marker-tick','f_writing-pencil-draw'],.3,g=.5),.7) for q in(.45,.9)];ad(m['ton2']+.1,paper(),.7);hush(float(m['ton2'])+.5,float(m['ton2'])+1.1,.3)
car(m['car1'],m['dark']+.42,.35);bed(wind,m['stare'],m['dark'],.10);ad(m['dark']+.05,brake(.4),.5);bang(m['dark']+.42,.8);ad(m['dark']+.45,clank(280,8),.5)
# 9
bed(sea,m['e1'],m['e5'],.14);ft(m['e1'],m['lei'],.1,.4);ad(m['lei']+.02,scratch(),.5);bed(crowd,m['lei']+.2,m['e2'],.07);[ad(m['lei']+.3+i*.12,ting(1200+i*180),.25) for i in range(4)]
sw(m['e5'],.3);[ad(W('e5','somebody')+i*.14,pop(300+i*20),.35) for i in range(12)]
[ad(m['spin']+i*.12,tick(800+i*110),.4) for i in range(12)];ad(m['spin']+1.45,whoosh(.5,200,3000),.8);bed(fire,m['spin']+1.45,m['e11'],.25)
ad(m['e11']+.05,paper(),.7);ad(m['e11']+.3,wood(110),.5);bed(wind,m['e11'],m['ping'],.09);ad(m['pic']+.95,whoosh(1.,100,900),.4);bed(jungle,m['pic']+1,m['e15'],.18)
ad(m['ping']+.10,shot(),.4);ad(m['ping']+.12,ting(2300),.9);ad(m['ping']+1.1,clank(420,10),.3)
sw(m['e15'],.3);ad(W('e15','it tried')-.05,ding(76),.5);bed(chop(),W('e15','It built'),m['buck'],.18);bed(jungle,m['buck'],m['e19'],.32)
[ad(m['e16']+i*.21,beep(1200+200*(i%3)),.35) for i in range(int((m['buck']-m['e16'])/.21))];[ad(m['buck']+.1+i*.8,creak(.3),.2) for i in range(3)]
for a in(m['e19']+.5,m['e19']+2.4,m['brg']-.35,m['brg']+.45,m['brg']+3.0):ad(a,whoosh(1.,200,3000),.55)
for a in(m['e19']+1.2,m['e19']+3.1,m['brg']+.05,m['brg']+.85,m['brg']+3.67):bang(a,.95)
hush(float(m['brg'])+1.45,float(m['brg'])+3.0,.25);HO2=1;ad(m['brg']+4.05,splash(1.),.9);bed(sea,m['brg']+3.6,m['e20'],.12);bed(crowd,m['e20'],m['tap'],.05);hush(m['tap']-.35,m['tap'],.04);[under(m['tap']+i*.42,.85) for i in range(5)];[under(m['e21']+.2+i*.42,.32) for i in range(9)]
bed(lambda d:loop(['g_wind-1'],d,hi=350),m['tun']+.1,m['tun']+2.4,.35);[under(m['tun']+q,.5) for q in(.5,1.0,1.4)];[ad(m['tun']+q,S(['g_drip-1','g_drip-2','g_drip-3'],.6,g=.5),.4) for q in(.8,1.6,2.0)];bed(lambda d:loop('g_crowd-1',d,hi=700),m['tun']+.7,m['tun']+2.05,.22);[ad(m['tun']+q,S(['g_dishes-1','g_dishes-3'],.5,hi=1600,g=.4),.4) for q in(1.1,1.8)];ad(m['tun']+2.05,bp(noise(.5),2500,8000)*np.sin(np.pi*T(.5)/.5),.35)
# 10
[ad(q+i*.12,chalk(),.45) for q in(m['g1']+.1,m['g1']+1.) for i in range(3)];ad(W('g1','America wouldn')+1.1,scratch(),.6);[ad(W('g1','in case')+i*.05,pop(300+i*30),.3) for i in range(9)];ad(m['noch']+.1,slidew(110,90,.8),.3)
[ad(W('g2',q)+i*.1,chalk(),.45) for q in('wear','Beat them','replace','until') for i in range(3)];[(ad(W('g2','And to know')+.25+i*.18,wood(160),.5),ad(W('g2','And to know')+.5+i*.18,slidew(200,700,1.),.15)) for i in range(4)]
ad(m['sum']+.02,gong(),.4);[ad(m['sum']+.4+i*.1,chalk(),.5) for i in range(3)]
[ad(W('g7',q)-.05,pop(360),.5) for q in('More people','more rice','more bullets')];a=W('g7','America bombed');bang(a+.5,1.1);bed(jungle,a+1.5,m['g8'],.3);ad(W('g7','And by')+.1,slidew(200,500,.7),.3);ad(m['hole']+.25,bell(),.6);ad(m['hole']+.8,bell(),.4)
ad(m['g8']+.2,whoosh(2.2,150,2000),.5);r=W('g8','For five');bed(lambda d:bp(noise(d),500,7000),r,m['g9'],.13);ad(r+.2,thunder(),.6);ad(m['umb']+.35,whoosh(.2,500,4000),.6);ad(m['umb']+.4,wood(200),.4)
ft(m['g9'],m['g10'],.09,.4);bed(wind,m['g9'],m['g17'],.06);ad(m['g10']-.1,ringp(.3),.3);sw(m['g12']+.4,.3);sw(m['g14']+.3,.4)
[ad(m['g17']+1.7+i*.35,ting(1400+i*120),.4) for i in range(5)];bed(wind,W('g17','And it paid'),m['door2'],.14);knock(m['door2']+.1);ad(m['door2']+.85,creak(.3),.6);bed(jungle,m['door2']+.9,m['h1'],.13)
# 11: only air, insects far away and rain-soft wind; nothing funny until the date is on the screen
bed(wind,m['h1'],m['quiet'],.12,.8);bed(jungle,m['h1'],W('h2','for a country'),.09,.8);bed(night,W('h2','for a country'),m['h3'],.10,.8)
bed(wind,m['quiet'],float(m['quiet'])+4.0,.10,.9);ft(float(m['quiet'])+.6,float(m['quiet'])+1.95,.36,.20);ad(float(m['quiet'])+2.15,S('f_foley-wood-touch',.3,hi=1500,g=.4),.3)
# 12
bed(crowd,m['i1']+.2,m['i2'],.09,.9);[ad(m['i1']+q,S(['g_camera-1','g_camera-2','g_camera-3'],.4,g=.4),.35) for q in(2.2,2.9,4.6)];ad(W('i1','So in')+1.2,whoosh(1.2,150,1600),.4);[ad(m['i2']-.6+i*.35,tick(2400),.45) for i in range(5)]
[ad(m['cal']+i*.115,paper(),.6) for i in range(11)];ad(m['cal']+1.2,wood(120),.5);bed(tvh if 'tvh' in globals() else wind,m['i3'],m['i5'],.05)
[ad(m['pop']+.15+i*.13,pop(300+(i*53)%400),.6) for i in range(12)];bed(crowd,m['pop']+.2,m['i4'],.06);[bang(m['i5']+1.7+i*.33+sr2.uniform(0,.12),[.2,.35,.22,.5,.2,.24,.4,.2,.25][i]) for i in range(9)];bed(lambda d:loop(['g_turret-1','g_turret-3'],d,hi=700),m['i5']+1.7,W('i5','A small'),.12)
ft(W('i5','A small')+.4,W('i5','A small')+2.6,.13,.35);[ad(W('i5','A small')+1.4+i*.5,shot(),.18) for i in range(5)];ad(W('i5','It failed')-.02,wood(70),.9)
ad(m['news']+.3,paper(),.7);ad(m['news']+.85,slidew(200,900,.25),.4);bed(wind,m['i7'],W('i7','By that'),.05);ad(W('i7','By that')-.05,wood(130),.5);ad(W('i7','By that')+1.6,slidew(200,600,1.),.25)
bed(room,m['two2'],m['under'],.5);ad(m['two2']+.55,wood(120),.4);ad(m['two2']+1.25,wood(110),.4);bed(bub,m['under'],m['i10'],.35);bed(lambda d:bp(noise(d),40,260),m['under'],m['i10'],.4);ad(m['under'],boom(40,1.4),.4)
bed(crowd,W('i10','And both'),W('i10','until'),.06);ad(m['tab']+.02,wood(58),1.);[ad(m[k]-.12,wood(120),.4) for k in('i12','i14','i16')];[ad(m['carp']+.05+i*.2,wood(150+i*30),.45) for i in range(4)];ad(m['i17']+.1,pop(300),.6)
bed(crowd,m['i18'],W('i18','The doughnut'),.13);[ad(m['i18']+.5+i*.2,tick(900),.3) for i in range(9)];ad(W('i18','The doughnut')-.05,pop(280),.6);bed(wind,m['still'],m['nix'],.1);[bang(m['i19']+.1+i*.45,.13) for i in range(5)]
# 13
ad(m['nix']+.02,whoosh(.35,300,3000),.6);ad(m['nix']+.3,boing(),.35);bed(cheer,m['nix']+.3,m['j2'],.06);[ad(m['yrs']+i*.72,wood(140-12*i),.7) for i in range(4)];bed(wind,m['j2b'],m['j3'],.09)
[ad(W('j3','American')+.1+i*.06,whoosh(.5,300,2500),.10) for i in range(8)];ad(W('j3','called')-.02,wood(110),.5);ad(m['j4']-.15,clank(260,9),.7);ad(m['j4'],clank(330,9),.5);bed(jungle,m['j4']-.2,m['j9'],.15)
bed(chop(),m['j8'],W('j8','But to'),.14);[bang(W('j8','secretly')+i*.28,.35) for i in range(8)];bed(crowd,m['j9']-.1,m['j10'],.05);[ad(m['j9']+.3+i*.5,tick(2400),.35) for i in range(4)]
bed(crowd,m['j11'],W('j11','At Kent'),.18,.6);bed(wind,W('j11','At Kent')-.3,m['j12']+1.2,.10,.9)
ft(W('j12','the South went'),W('j12','It went'),.12,.3);ad(W('j12','It went'),scratch(),.6);a,b=W('j12','the North'),W('j12','The South held');bed(tankN,a,b,.4);bed(jetN,b,m['plan'],.12);[bang(b+.5+i*.42+sr2.uniform(0,.15),[1,.4,.7,.25,.9,.5,.22][i]) for i in range(7)]
bed(jetN,m['plan'],m['j13'],.13);ad(m['plan']+.5,tick(800),.4);ad(m['plan']+.95,slidew(300,900,.25),.35);[ad(W('j13',q)+.3,ting(1500),.45) for q in('America leaves','the prisoners','the shooting')];ad(m['j13'],paper(),.5)
ad(W('j18','won the')-.05,ding(84),.5);ad(W('j18','won the')+.1,ding(88),.4);ad(m['ring']+.05,ringp(.35),.8);ad(m['ring']+.5,ringp(.35),.8);ad(m['click']+.02,wood(210),.9);ad(m['click']+.04,tick(700),.6)
bed(prop,m['j23'],m['y8'],.09);ad(m['y8']+.1,boom(48,.8),.6);ad(m['y8']+.7,creak(.4),.5)
ad(m['tick2']+.02,whoosh(.3,300,3000),.4);bed(camp,m['tick2'],m['k1'],.55);ad(m['tick2']+1.0,S(['f_writing-marker-tick','f_writing-chalk-draw'],.45,g=.6),1.);hush(float(m['tick2'])+1.5,float(m['tick2'])+2.5,.45);ad(m['tick2']+2.45,air(1.),.5)
# 14
ft(W('k1','Nixon had'),W('k1','Congress'),.38,.3);bed(chop(),W('k1','Nixon had'),W('k1','Congress'),.07);ad(W('k1','and cut')-.02,paper(),.8);ad(W('k1','and cut')+.05,wood(90),.5);bed(tankN,W('k1','So when')+.5,W('k1','the South picked'),.22)
kE=W('k1','So when')+.25;kn=(W('k1','the South picked')-kE+.25)/4.3
[(bang(kE+[0,1.6,2.55,3.2][i]*kn,[.6,.7,.85,1.][i]),ad(kE+[0,1.6,2.55,3.2][i]*kn+.05,S('g_drum-%d'%(i+1),.7,p=.7,hi=900,g=.7),.5)) for i in range(4)];bed(crowd,kE,m['noans'],.05);bed(lambda d:loop(['g_turret-1','g_turret-3'],d,hi=450),kE,m['noans'],.10)
bang(m['k2']+.45,.8);bed(lambda d:loop('g_heartbeat-1',d,hi=300),m['k2']+.5,W('k2','The Americans'),.22);[bang(m['k2']+q,.2) for q in(1.2,1.9,2.7)]
kS=W('k4','to the ships');bed(crowd,m['k4'],kS,.20);[bang(m['k4']+q,g_) for q,g_ in((.4,.24),(1.3,.5),(2.1,.2))];ft(m['k4'],kS,.07,.35);bed(lambda d:loop('g_siren-1',d,hi=900),m['k4'],kS,.05)
ad(m['noans'],ringp(3.0),.8);hush(float(m['noans'])+1.95,float(m['k2'])-.05,.05);bed(wind,m['noans'],m['k2'],.05);bed(tankN,m['k2']+.2,W('k2','The Americans'),.2);bed(lambda d:bp(noise(d),900,4000),W('k2','the radio'),m['xmas'],.05)
[ad(m['xmas']+.05+i*.21,bell(3600+300*(i%2),1),.35) for i in range(8)];bed(motor,m['xmas'],m['walk'],.10);ft(m['walk'],m['k4'],.055,.4)
bed(chop(),m['k4'],W('k4','And then'),.34);bed(sea,m['k4'],m['note'],.09);bed(prop,W('k4','saw'),m['k5'],.05);bed(prop,m['k5'],W('k5','So he'),.13);bed(lambda d:bp(noise(d),1200,5200)*(rng.random(int(d*SR))>.3),W('k5','His radio')+.4,W('k5','So he'),.18)
[ad(W('k5','So he')+.1+i*.12,scratch(.1),.25) for i in range(10)];ad(W('k5','and dropped')+.05,prop(1.6),.35);ad(W('k5','and dropped')+1.6,paper(),.8);bed(sea,m['note'],m['l1'],.10);[ad(m['note']+.2+i*.16,scratch(.12),.2) for i in range(6)];[ad(m['k6']+i*.13,scratch(.1),.18) for i in range(7)];bed(prop,m['k7'],m['push'],.05)
for s in range(3):
    a=m['push']+s*1.67;ft(a,a+.85,.05,.45);ad(a+.05,creak(.5),.5);ad(a+.8,whoosh(.4,200,2200),.5);ad(a+1.28,splash(1.),1.1);ad(a+1.28,boom(46,.8),.8)
bed(prop,m['land'],m['land']+5,.22);bed(wind,m['land'],m['land']+5,.14);[ (ad(m['land']+q,brake(.25),.45),ad(m['land']+q,thud(),.9)) for q in(2.6,3.15)];ad(m['land']+3.5,brake(1.2),.25);ad(m['kids']+.2,creak(.25),.6)
[ad(m['kids']+.85+i*.5/1.19,step(),.7) for i in range(5)];bed(sea,m['kids'],m['l1'],.12);bed(wind,m['kids'],m['l1'],.08);bed(cheer,m['kids']+3.15,m['l1']+.3,.34,.35)
# 15
bed(tankN,m['l1']+.4,m['l1']+3.2,.35);ad(m['l1']+2.5,clank(150,6),.8);ad(m['l1']+2.5,boom(50,.7),.7);bed(wind,W('l1','America still'),m['l3'],.09);bed(sea,W('l2','And many'),m['l3'],.12);bed(wind,m['l3'],float(m['dark2'])+1.4,.05,1.2);bed(night,float(m['l3'])+1,float(m['dark2'])+2.2,.10,1.6);bed(dawn,float(m['dark2'])+.9,m['kn2']-.05,.42,1.5);ad(float(m['dark2'])+2.0,S('g_rooster-2',1.8,hi=2500,g=.4),.22);ad(m['sits']+1.2,S('g_porcelain-3',.4,g=.4),.4);hush(m['kn2']-.28,m['kn2']+.03)
knock(m['kn2']+.05);ad(m['opn'],creak(.35),.6);bed(jungle,m['opn'],m['l10'],.16);ad(m['l10'],slidew(200,400,.6),.3);ad(W('l10','left after'),slidew(400,200,.7),.3);ad(W('l10','and both')+.2,pop(400),.5);ad(W('l10','that they'),pop(340),.5)
y=float(m['years']);[ad(y+.7+i*.24,S(['f_mechanical-ratchet-light','f_foley-card-touch'],.2,g=.4),.35) for i in range(16)];[ad(y+1.0+i*.42,S(['g_hammer-1','g_hammer-3','g_wood_chop-2','g_sawing-1'],.5,hi=3500,g=.5),.35) for i in range(6)];bed(street,y+1.5,m['kn3'],.26,1.);[ad(y+2.3+i*.8,horn2(.25),.4) for i in range(3)]
hush(m['kn3']-.25,m['kn3']+.03);knock(m['kn3']+.05);ad(m['kn3']+1.35,creak(.35),.6);bed(street,m['kn3']+1.4,m['eat'],.15,.4);[ad(q,horn2(.12),.18) for q in(m['l11']+.8,m['think']+.7)];ad(m['chk']+.4,creak(.4),.35);ad(m['chk']+1.3,wood(180),.35);hush(m['chk']+2.5,m['chk']+4.1,.22)
e=float(m['eat']);k=float(m['cta']);z=TL['dur'];bed(street,e,m['wk'],.07,1.);bed(dawn,e,m['wk'],.40,.4);bed(dawn,m['sit2'],z,.40,1.)
ad(e+.8,S(['g_porcelain-1','g_dishes-2'],.6,g=.5),.55);ad(e+.95,S('f_foley-wood-slide',.3,g=.4),.4);[ad(q,S(['g_eat-1','g_eat-2','g_eat-3','g_eat-5'],.45,hi=5000,g=.4),.35) for q in(e+1.7,e+2.3,float(m['sit2'])+1.0,float(m['sit2'])+1.5,k+1.1,k+1.6)];ad(e+3.0,S(['g_porcelain-3'],.4,g=.4),.4);hush(float(m['l15'])-.35,float(m['l15'])+.02,.3)
ad(k+1.3,cluck(1),.35);ad(k+2.0,S('g_impactPlank_medium_002',.35,g=.5),.5);ad(k+2.42,S('f_mechanical-switch-light',.2,g=.5),.5);ad(k+2.52,S('g_ding-1',1.1,g=.3),.55)
g_=np.ones(N);q=int(.9*SR);g_[-q:]=np.linspace(1,0,q);fx*=g_
bed(room,0,m['h3'],.35);bed(room,m['i1'],float(m['dark2'])+1,.35,.8);bed(room,m['sits'],TL['dur'],.35,1.)
[bed(office,m[a],m[b],.9,.4) for a,b in(('a1','valley'),('g1','g7'),('g10','g17'),('i2','cal'),('j9','j12'),('j19','j23'))];[bed(street,m[a],m[b],.045,.4) for a,b in(('b3','b4'),('b11','b12'),('j13','j19'))];[bed(window,m[a],m[b],.9,.4) for a,b in(('b3','c1'),('e5','e11'),('i7','under'),('i10','i18'),('j13','j19'),('k3','k4'))]
for q,a in(('a8',.35),('b13',.4),('c10',.0),('d12',.3),('e4' if 'e4' in m else 'e5',.0),('g6',.35),('j5',.4),('j17',.35),('l12' if 'l12' in m else 'l11',.3)):
    if a:hush(float(m[q])-a,float(m[q])+.05,.08)

# guest book: page, pencil, stamped stars ; living countries: soft pops
def book(t,n):
    ad(t+.02,paper(),.6);ad(t+.28,whoosh(.3,300,2200),.3)
    for i in range(7):ad(t+.44+i*.085,scratch(.075),.20*(.7+.5*rng.random()))
    for j in range(n):ad(t+1.13+j*.16,wood(150+j*22),.55);ad(t+1.13+j*.16,ting(1500+j*170),.28)
    if n==0:ad(t+1.24,wood(70),.7)
book(M['gb4'],2);book(M['gb5'],1);book(M['gb6'],2);ad(M['gb6']+1.74,scratch(.3),.45);book(M['gb7'],5);[ad(M['c3']+q,pop(300+40*i),.3) for i,q in enumerate((.9,1.5,2.1,2.7,3.2))];ad(M['yrs']+.12,pop(260),.35)
ad(M['cta']+.95,ding(79),.4);ad(M['cta']+1.05,ding(86),.4)
# version 5: new scenes
# version 6: the door again
END=lambda i:float(next(l['b'] for l in TL['L'] if l['id']==i))
A0=float(m['sd']);bed(jungle,A0,m['sigh'],.40);ad(A0+.47,whoosh(.18,300,2600),.45);ad(A0+.5,wood(70),1.0);ad(A0+.55,creak(.4),.5);hush(END('e4')+.05,float(m['sigh'])+.95,.12)
F0=float(m['sigh'])+1.0;F1=END('fls')+.12;ad(F0-.12,whoosh(.4,200,2600),.8);ad(F0+.02,boom(52,.9),.6);bed(wind,F0,F1,.30);ad(F1-.10,whoosh(.35,300,3200),.6);bed(jungle,F1,m['e5'],.22);ad(F1+.42,tick(620),.2)
[ad(float(m['e5'])+.6+i*.022*3,step(),.25) for i in range(14)];ad(W('e5','One airport')+.66,scratch(.3),.45)
Y4=float(m['yr4']);HT=float(m['hit']);Y0_=Y4+.55;ad(Y4+.05,wood(110),.5);bed(sea,Y4,HT,.10)
for i in range(1,5):
    t_=Y0_+(HT-Y0_)*i/5*.98;ad(t_,wood(150-14*i),.45+.06*i);ad(t_+.05,whoosh(.35,400,2600),.4)
ad(HT,wood(62),1.0);ad(HT,boom(46,.9),.8);hush(HT+.6,float(m['ck1'])-.12,.05)
hush(float(m['kn2'])+.75,m['opn'],.08);ad(float(m['put2'])+.42,S('g_porcelain-3',.4,g=.4),.45);[ad(float(m['put2'])+q,wood(230),.32) for q in(1.02,1.09)];hush(float(m['put2'])+1.15,float(m['l7'])-.05,.2);hush(END('l8')+.05,float(m['l10'])-.1,.08);ad(float(m['sil2'])+1.0,tick(620),.22)
hush(END('t2')+.15,float(m['fbk'])-.02,.04)
for i in range(4):
    t_=float(m['fbk'])+i*(float(m['ter'])-float(m['fbk']))/4;ad(t_-.05,whoosh(.2,300,3000),.6);ad(t_,boom(56-3*i,.5),.8);ad(t_,wood(90-8*i),.7)
ad(m['ter'],boom(44,.9),.7);hush(float(m['ter'])+.5,float(m['chk'])-.02,.12)
ad(m['wk'],thud(),1.0);hush(float(m['wk'])+.45,float(m['t3'])-.25,.05);G0=float(m['gone'])+.35;bed(street,float(m['t3'])-.2,m['gb7'],.15,.3);[ad(G0+.1+i*.19,step(),.45*(1-i/9)) for i in range(8)];hush(END('l16')+.05,float(m['gb7'])-.03,.12)
S_=lambda q:max(0,float(q))
sw(W('cw1','America feared'),.3);[ad(W('cw1','America feared')+.4+i*.55,whoosh(.35,200,1800),.4) for i in range(3)]
ad(m['turn']+1.15,S('f_foley-wood-slide',.4,g=.4),.6);ft(m['turn']+1.75,m['turn']+2.35,.2,.4);ad(m['turn']+4.3,wood(150),.6);ad(m['turn']+4.32,S('g_impactPlank_medium_002',.35,g=.5),.5);hush(m['turn']+3.0,m['turn']+4.2,.3)
[ad(W('b1n',q)-.05,pop(f),.45) for q,f in(('Ho Chi',340),('An anti',300))];bed(wind,m['b2n'],m['b3'],.12)
[ad(W('b4n',q)-.05,pop(320),.4) for q in('Diem','against')];ad(W('b15','never held')+.05,wood(66),1.);ad(W('b15','never held')+.05,boom(50,.7),.6)
ad(m['c0']+.2,paper(),.35);v=W('c0','inside South');[ad(v+.4+i*.12,pop(300+i*18),.28) for i in range(10)];[ad(W('c0',q)-.05,wood(140),.45) for q in('weapons','supplies','and men')];sw(W('c0','And North')+1.1,.35);bed(jungle,m['c0'],m['c1'],.12)
[ad(W('c3n',q)-.05,wood(130),.5) for q in('South','America','North','the Viet')]
R0=float(m['sv1'])+.1;RS=(float(m['car0'])-R0)/5.55
for i in range(5):ad(R0+(i+.72)*RS,creak(.4),.6);ad(R0+(i+.78)*RS,whoosh(.3,300,2200),.5);ad(R0+(i+1.0)*RS,wood(110),.6)
JT=lambda i:float(m['ck1'])+1.0+(i-1)*.92
bed(camp,m['ck1'],m['e11'],.5)
for i in range(1,7):ad(JT(i),S(['f_writing-chalk-draw','f_writing-marker-tick'],.4,g=.6),.8);ad(JT(i)+.12,wood(150-13*i),.4+.07*i)
ad(JT(6)+.75,scratch(.4),.6)
bed(lambda d:loop(['g_wind-1'],d,hi=350),m['tn1'],m['hush'],.35);[ad(W('tn1',q)-.05,pop(300),.35) for q in('Beds','kitchens','storerooms','hidden')];[under(W('tn1','You could')+.6+i*.3,.8) for i in range(6)];[ad(m['tn1']+q,S(['g_drip-1','g_drip-2'],.6,g=.5),.4) for q in(.8,2.1,3.3)]
k1_=W('ko1','In Korea');k2_=W('ko1','and China');sw(k1_+.5,.4);ad(k2_+.2,boom(46,1.2),.7);[ad(k2_+.2+i*.1,whoosh(.4,120,1500),.45) for i in range(5)];ft(k2_+.4,m['g2'],.09,.3)
sw(m['su1']+.3,.35);[ad(m['su1']+q,wood(130),.5) for q in(.9,1.5,2.1)];bed(motor,m['su1']+.5,W('g7','America bombed'),.05)
bed(room,m['i6b'],m['news'],.5);[ad(W('j7n',q)-.03,f,.6) for q,f in(('Weapons',clank(400,10)),('money',paper()))];bed(jetN,W('j7n','and planes'),m['j8'],.22)
sw(m['j11n'],.3);[ad(m['j11n']+.2+i*.15,whoosh(.35,200,1800),.4) for i in range(3)];bed(crowd,W('j11n','protests'),m['j11']-.3,.16)
[ad(W('k1n',q)-.3+i*.13,S(['f_foley-wood-slide','f_foley-card-slide'],.35,g=.4),.5) for q in('shells','fuel','spare') for i in range(5)];bed(room,m['k1n'],m['k1c'],.7);ad(W('k1n','spare')+.8,air(.9),.4)
a_=W('l6b','Vietnam had');b_=W('l6b','And China');sw(a_+.2,.35);[ad(b_+.2+i*.1,whoosh(.4,150,1600),.4) for i in range(3)];hush(float(m['hold'])+1.0,float(m['dark2'])+.4,.22)
holes()
P='/tmp/claude-0/s/548149178568/scratchpad/';d=int(.011*SR)
def lim(x):return np.tanh(x*1.1)
subprocess.run(['ffmpeg','-v','error','-y','-i','voice.wav','-af','highpass=f=75,equalizer=f=3200:t=q:w=1:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=80','-ar',str(SR),'-ac','1',P+'ovc.wav'],check=True)
v,_=sf.read(P+'ovc.wav');vo=np.zeros(N);n=min(N,len(v));vo[:n]=v[:n];vo*=.105/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
s=butter(2,9,'low',fs=SR,output='sos');en=np.maximum(0,sosfilt(s,np.abs(vo)));m=vo+.62*fx*(1-.62*np.clip(en/.09,0,1));side=.12*fx
sf.write(P+'o1c.wav',lim(np.stack([m+np.roll(side,d),m-np.roll(side,d)],1)),SR);sf.write(P+'o2c.wav',lim(np.stack([fx+.2*np.roll(fx,d),fx-.2*np.roll(fx,d)],1)*.8),SR)
import shutil;shutil.copy(P+'o1c.wav','final.wav');shutil.copy(P+'o2c.wav','fx.wav')
