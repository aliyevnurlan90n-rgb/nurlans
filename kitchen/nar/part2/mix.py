import json,subprocess,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
TL=json.load(open('tl.json'));SR=48000;N=int(SR*TL['dur']);rng=np.random.default_rng(4);M=TL['M'];L={l['id']:l for l in TL['L']}
a=open('../audio/mix.py').read();b=open('../long/mix.py').read()
for n in('bp','whoosh','pop','boom','shot','paper','ting','clank','ding'):
    m=re.search(r'^def %s\(.*?(?=^\S)'%n,a,re.S|re.M);T=lambda d:np.arange(int(SR*d))/SR;noise=lambda d:rng.standard_normal(int(SR*d));exec(m.group(0))
for n in('sea','wind','chop','crowd','jungle','cheer','splash','air','thud','tick','boing','step','slidew'):
    m=re.search(r'^def %s\(.*?(?=^\S)'%n,b,re.S|re.M);exec(m.group(0))
fx=np.zeros(N)
def ad(t,x,g=1.):
    i=int(max(0,t)*SR);j=min(N,i+len(x))
    if i<N:fx[i:j]+=x[:j-i]*g
def bed(gen,t0,t1,g,f=.15):
    d=t1-t0;x=gen(d);n=len(x);k=min(int(f*SR),n//3);e=np.ones(n);e[:k]=np.linspace(0,1,k);e[-k:]=np.linspace(1,0,k);ad(t0,x*e,g)
def knock(t,g=1.):
    for q in(0,.24,.48):ad(t+q,boom(105,.28)*1.1+bp(noise(.28),250,1500)*np.exp(-T(.28)*48)*1.2,g)
def creak(d=.5):t=T(d);f=240+130*t/d;return bp(np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR)*(np.sin(2*np.pi*34*t)>.2)),500,2600)*np.sin(np.pi*t/d)*.5
def gong(d=2.6):t=T(d);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)*g for f,k,g in((98,1.4,1),(147,1.7,.6),(233,2.2,.5),(311,3,.35),(466,4,.2)))*np.minimum(1,t*60)*.5
def tape(d):t=T(d);f=700+500*np.sin(2*np.pi*7*t)+900*t/d;return (np.sin(2*np.pi*np.cumsum(f)/SR)*(np.sin(2*np.pi*23*t)>-.2)*.25+bp(noise(d),1500,6000)*.3)*np.minimum(1,t*30)*np.minimum(1,(d-t)*30)
def drain(d=1.6):t=T(d);return bp(noise(d),120,900)*np.sin(np.pi*t/d)*1.1+np.sin(2*np.pi*np.cumsum(320-190*t/d+60*np.sin(2*np.pi*(6+9*t)*t))/SR)*np.sin(np.pi*t/d)*.22
def wood(f=90):return boom(f,.4)+bp(noise(.4),200,1700)*np.exp(-T(.4)*16)*1.1
def _wt(id,q):
    c=[id]+sorted(k for k in L if k[:-1]==id and k!=id)
    for k in c:
        if k in L and q in L[k]['x']:l=L[k];return l['a']+(l['b']-l['a'])*l['x'].index(q)/len(l['x'])*.95
    raise KeyError((id,q))
wt=_wt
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
exec(open('/home/user/nurlans/kitchen/sfx/sfx.py').read())

# no wind, birds, insects, waves, traffic or room hiss under the film: only sounds of things that happen on screen
_bed=bed;_off={id(q) for q in(globals().get(n) for n in('wind','jungle','field','night','dawn','window','room','camp','office','street','sea')) if q}
def bed(gen,t0,t1,g,f=.15):
    if id(gen) in _off or 'g_wind-1' in str(getattr(getattr(gen,'__code__',None),'co_consts','')):return
    _bed(gen,t0,t1,g,f)
# Mongols
sw(.02,.25);bed(wind,0,M['brake']+.3,.08)
ad(.05,gong(),.5)
for i,a in enumerate((.72,M['m2']+.35,M['m2']+1.75)):ad(a-.05,whoosh(.4,200,2600),.55+.1*i);ad(a,boom(50,.7),.6+.1*i);ad(a+.12,wood(80),.5)
gallop(.6,M['m2'],.13);gallop(M['m2'],M['brake'],.26);bed(wind,M['m2']+.4,M['brake'],.16)
ad(M['brake']-.05,whoosh(.45,300,3800),.5);ad(M['brake']+.06,brake(),.55);ad(M['brake']+.36,wood(80),.6)
ad(M['mg1']-.1,wood(110),.4);NB=wt('m3','and found')-.05
A0=M['md'];OP=A0+.52;SL=M['slm7'];CF=M['conf7'];bed(jungle,A0,SL,.40);ad(OP-.03,whoosh(.18,300,2600),.45);ad(OP,wood(70),1.0);ad(OP+.05,creak(.4),.5);[ad(SL-.42+i*.12,step(),.5) for i in range(3)];ad(SL-.10,whoosh(.12,300,3000),.5);ad(SL,wood(58),1.2);ad(SL,boom(52,.5),.9);ad(SL+.03,wood(130),.6);bed(wind,CF,M['city'],.22);hush(SL+.35,CF,.10);ad(CF+.72,tick(620),.25)
sw(M['city'],.4);gallop(M['city'],NB,.42);bed(crowd,M['city'],NB,.16);bed(wind,NB,M['ms1'],.30);ad(M['empty']-.1,cluck(2),.45);ad(M['empty']+.6,cluck(2),.4);bed(wind,M['ms1'],M['hen']+.8,.10)
ad(M['ms1']-.12,paper(),.7);ad(M['mg2']-.08,wood(130),.35)
ad(M['hen']+.12,cluck(1),.6);ad(M['hen']+.42,tick(700),.3);ad(M['hen']+.8,whoosh(.3,400,3000),.5);ad(M['hen']+.85,cluck(5),.8)
for i in range(6):ad(M['hen']+.85+i*.12,step(),.5)
bed(buzz,M['m4']-.05,M['m5']-.1,.38);bed(jungle,M['m4']-.05,M['m5']-.1,.30)
B=[M['m5'],wt('m5','and went home'),wt('m5','Then a third')];FT=wt('m5','up a very')-.05
for i,b in enumerate(B):ad(b+.08,slidew(*((300,600) if i!=1 else (600,260)),.5),.25);[ad(b+.1+j*.12,step(),.4) for j in range(5)]
ad(B[0]+.05,pop(330),.5);ad(B[2]+.05,pop(390),.6)
sw(FT,.35);bed(sea,FT,M['f0'],.18);ad(M['tide']+.02,drain(1.15),.65);H=M['tide']+1.0;bed(lambda d:bp(noise(d),200,2600)*(rng.random(int(d*SR))>.995)*3+bp(noise(d),80,700)*.4,M['tide']+.2,M['ma1'],.18)
for i,g in enumerate((1,.8,.7)):ad(H+.02+i*.12,wood(66+i*16),g);ad(H+.05+i*.12,creak(.45),.4)
for k in('vg1','vg2'):ad(M[k]-.12,tick(900),.25)
NS=wt('vg3','New')-.1;ad(NS-.02,whoosh(.16,400,3000),.5);ad(NS+.1,ting(1900),.75)
# France
for a,b in((M['fr0']-.25,M['again1']),(M['fr1']-.1,M['in58']+.1)):ad(a,whoosh(.5,90,900),.7);ad(a+.12,boom(48,.8),.55);ad(b-.42,whoosh(.35,200,2400),.5)
flipcard(M['again1']+.2);flipcard(M['in58']+.3);bed(jungle,M['again1'],M['fr1']-.1,.3);bed(jungle,M['in58']+.1,M['fr2'],.3)
bed(jungle,M['wait1'],M['in58'],.30);bed(crowd,M['wait1'],M['in58'],.05);ad(M['wait1']+.45,S('g_ding-2',1.,g=.3),.6);ad(M['wait1']+.95,cluck(1),.45);ad(M['wait1']+1.35,S('g_paper-3',.4,g=.5),.5)
bed(jungle,M['wait2'],TL['dur'],.30);ad(M['wait2']+.35,S('g_ding-2',1.,g=.4),.8);ad(M['wait2']+.35,S('f_mechanical-switch-heavy',.3,g=.5),.6);hush(M['wait2']+1.0,M['wait2']+1.7,.12)
bed(sea,M['fr2'],M['acc'],.22);ad(wt('fr2','1858')-.05,thud(),.9);ad(M['fr2']+1.75,horn(),.5)
bed(jungle,M['acc'],M['took'],.24);hush(M['acc']-.25,M['acc']+.1);knock(M['acc']+.12);ad(M['fb0']-.3,creak(.35),.6);squeeze(M['fb0']-.62,.55);flipcard(wt('fb0','to stay')-.02,.6);hush(M['fh']-.4,M['fh']+.02,.3)
FA=M['flag']+.42;ad(FA-.12,whoosh(.14,900,4200),.4);ad(FA,wood(160),.7);ad(FA+.02,boing(.6) if boing.__code__.co_argcount else boing(),.35);ad(FA+.08,ting(2100),.25)
ad(M['fs1']+.3,tick(1000),.3);ad(M['fs1']+.8,tick(1000),.3);bed(wind,M['fs1'],M['ff2'],.10);ad(M['fs2']+.35,tick(900),.3);ad(M['fs2']+.75,tick(900),.3)
ad(M['took'],whoosh(.25,400,2500),.4)
for q in('the land','the rubber','the salt'):a=wt('fr3',q)-.05;ad(a,whoosh(.14,900,4200),.35);ad(a+.1,wood(150),.65)
ad(M['fr4']+.1,whoosh(.65,200,2600),.6);bw=wt('fr4','bread')+.05;ad(bw,wood(75),.8);ad(bw+.18,wood(95),.35)
bed(jungle,M['bread'],M['k0'],.2);ad(M['bread']+.1,whoosh(.2,500,3000),.4)
for i,a in enumerate((.34,.54,.74,.94)):ad(M['bread']+a,splash(.25)[:int(SR*.12)],.4);ad(M['bread']+a,pop(280+i*50),.55)
ad(M['bread']+1.24,wood(120),.7)
for i,n in enumerate((72,76,79,84)):ad(M['bread']+1.3+i*.05,ding(n),.35);ad(M['angel']+i*.05,ding(n),.28)
# kitchen boy
EA=wt('h1','and ended')-.05;H2=M['h2']-.08;bed(sea,M['k0'],H2,.22);bed(wind,M['k0'],EA,.07);ad(M['k0']+.1,horn(.9),.3)
for i in range(6):ad(M['k0']+.5+i*.62,creak(.2),.14)
sw(EA,.35);ad(wt('h1','Paris')-.05,pop(420),.6);sw(H2,.35);bed(crowd,H2,M['paris'],.10)
for i in range(11):ad(H2+.2+i*.36,step(),.35)
ad(wt('h2','freedom')-.1,pop(360),.5);hush(M['paris']-.15,M['paris']+.18);knock(M['paris']+.2);ad(M['paris']+1.0,creak(.3),.6);bed(crowd,M['paris'],M['h3'],.03)
ad(M['slam']+.2,wood(58),1.1);ad(M['slam']+.2,boom(52,.6),.7);bed(wind,M['slam']+.4,M['look']+.8,.18)
ad(M['look']+.75,slidew(80,170,1.6),.45);ad(M['look']+.95,gong(),.35);ad(wt('h3','Ho Chi')-.05,wood(120),.4)
for i in range(6):ad(wt('h3','And yes')+.1+i*.35,step(),.4)
bed(wind,M['h3'],M['j40'],.07);ad(M['j40']+.05,thud(),1.);ad(M['j40']+.25,whoosh(.6,90,900),.8);ad(M['j40']+.3,boom(44,1.),.7)
knock(M['jk']+.08);bed(jungle,M['jk'],M['h4'],.22);SO=wt('h4','So Ho')-.05;SB=wt('h4','and somebody')-.05;LD=M['para']+.35
ad(M['h4']+.1,slidew(200,420,1.2),.2);sw(SO,.35);bed(jungle,SO,M['freeze'],.45);bed(wind,SB,LD,.18);ad(LD-.55,slidew(900,320,.55),.25);ad(LD,wood(70),.8);ad(LD+.1,whoosh(.6,150,1400),.4);ad(wt('am1','We')-.05,pop(380),.35)
ad(M['freeze']-.02,scratch(),.9);ad(M['freeze']+.05,clank(900,20)*.6,.3);ad(M['freeze']+.14,paper(),.6);BB=wt('h5b','spend')-.05;[ad(BB+i*.06,tick(900+i*40),.35) for i in range(16)];ad(BB+1.0,ding(84),.4);ad(M['unf']+.12,whoosh(.35,300,2600),.4)
OS=wt('h6','and he')-.05;bed(crowd,M['h6'],M['ho1'],.16);bed(cheer,M['h6']+.5,OS+.2,.17);bed(crowd,M['ho1'],M['h7'],.045)
ad(M['ho1']-.25,ting(700),.25);ad(M['ho2']+.35,wood(120),.45);ad(M['proud']+.33,ding(79),.45)
L2=[wt('h7','He wrote')+.25,wt('h7','Then he')+.2,wt('h7','And again')+.05]
for a in L2:ad(a,whoosh(.3,600,3600),.4);ad(a,pop(400),.35)
for i in range(1,6):ad(L2[2]+i*.13,whoosh(.2,700,3900),.28)
for i,a in enumerate([L2[0]+1.15,L2[1]+1.0]+[L2[2]+i*.13+.62 for i in range(6)]):ad(a,wood(150+i*18),.35);ad(a,paper(),.25)
bed(lambda d:bp(noise(d),60,300),M['ai1']-.1,M['k3'],.02);DR=M['drawer']+.55;ad(M['drawer']+.2,creak(.28),.55);ad(DR+.75,pop(520),.4);ad(DR,boom(60,.8),.9);ad(DR,whoosh(.6,200,3600),.9)
for i in range(26):ad(DR+.03+i*.075,paper(),.45*np.exp(-i*.05))
knock(M['k3']+.35);bed(jungle,M['k3'],M['wait2'],.26);ad(M['fb4']-.3,creak(.35),.6);squeeze(M['fb4']-.62,.55);flipcard(M['fb4']-.05,.5);ad(E('fb5')+.3,wood(120),.3)
bed(room,0,TL['dur'],.35);bed(window,M['fs1'],M['bread'],.9,.5);bed(window,M['freeze'],M['h6'],.8,.5);bed(office,M['ai1']-.1,M['k3'],.9,.3)

# guest book: page, pencil, stamped stars ; living countries: soft pops
def book(t,n):
    ad(t+.02,paper(),.6);ad(t+.28,whoosh(.3,300,2200),.3)
    for i in range(7):ad(t+.44+i*.085,scratch(.075),.20*(.7+.5*rng.random()))
    for j in range(n):ad(t+1.13+j*.16,wood(150+j*22),.55);ad(t+1.13+j*.16,ting(1500+j*170),.28)
    if n==0:ad(t+1.24,wood(70),.7)
book(M['gb3'],0);ad(wt('m2','on purpose')-.03,wood(130),.5)
# version 5: plantation, dock, money, prison, three doors
G2=wt('pl1','for almost')-.12;G3=wt('pl1','And the money')-.12;PR=wt('pl2','could put')-.05
bed(wind,M['pl1'],G2,.10);[ad(M['pl1']+.4+i*.9,S(['g_drip-1','g_drip-2'],.6,g=.5),.3) for i in range(int((G2-M['pl1'])/.9))];bed(sea,G2,M['pl2'],.13);[ad(G2+.1+i*.3,step(),.35) for i in range(int((G3-G2)/.3))];[ad(G2+.6+i*.9,wood(120),.35) for i in range(int((G3-G2)/.9))]
[ad(G3+.9+i*.10,S(['g_handleCoins','g_handleCoins2'],.4,g=.4),.4) for i in range(9)]
bed(room,M['pl2'],M['k0'],.9);ad(PR+.12,clank(260,9),.75);ad(PR+.14,boom(52,.7),.6);hush(PR+.9,M['k0']-.05,.4)
bed(room,M['hq1'],M['j40'],.7);W1=wt('hq1','The big')-.05;W2=wt('hq1','The communists')-.05;ad(M['hq1']+.15,pop(420),.4);knock(W1+.15,.6);knock(W1+1.0,.6);ad(W2+.1,creak(.5),.6);ft(W2+.9,M['j40']-.3,.3,.35)
holes()
P='/tmp/claude-0/s/548149178568/scratchpad/';d=int(.011*SR)
def lim(x):return np.tanh(x*1.1)
subprocess.run(['ffmpeg','-v','error','-y','-i','voice.wav','-af','highpass=f=75,equalizer=f=3200:t=q:w=1:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=80','-ar',str(SR),'-ac','1',P+'ovb.wav'],check=True)
v,_=sf.read(P+'ovb.wav');vo=np.zeros(N);n=min(N,len(v));vo[:n]=v[:n];vo*=.105/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
s=butter(2,9,'low',fs=SR,output='sos');en=np.maximum(0,sosfilt(s,np.abs(vo)));m=vo+.62*fx*(1-.62*np.clip(en/.09,0,1));side=.12*fx
sf.write(P+'o1b.wav',lim(np.stack([m+np.roll(side,d),m-np.roll(side,d)],1)),SR);sf.write(P+'o2b.wav',lim(np.stack([fx+.2*np.roll(fx,d),fx-.2*np.roll(fx,d)],1)*.8),SR)
import shutil;shutil.copy(P+'o1b.wav','final.wav');shutil.copy(P+'o2b.wav','fx.wav')
