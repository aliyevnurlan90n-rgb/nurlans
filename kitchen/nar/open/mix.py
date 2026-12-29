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
exec(open('/home/user/nurlans/kitchen/sfx/sfx.py').read())

# (kept only in the first half minute, before the story of Vietnam starts)
# no wind, birds, insects, waves, traffic or room hiss under the film: only sounds of things that happen on screen
_bed=bed;_off={id(q) for q in(globals().get(n) for n in('wind','jungle','field','night','dawn','window','room','camp','office','street','sea')) if q}
def bed(gen,t0,t1,g,f=.15):
    if t0>=M['rew']-.5 and (id(gen) in _off) or t0>=M['rew']-.5 and 'g_wind-1' in str(getattr(getattr(gen,'__code__',None),'co_consts','')):return
    if id(gen) in _off:t1=min(t1,M['rew']+.3)
    _bed(gen,t0,t1,g,f)
# version 6 opening: a quiet lunch, the door, the answer, black, the army, his conclusion, the plan
def burst(t):ad(t-.03,whoosh(.18,300,2600),.45);ad(t,wood(70),1.0);ad(t+.02,boom(60,.35),.5);ad(t+.05,creak(.4),.5)
def lunch(a,b,g=.42):bed(jungle,a,b,g)
for a0,hi,q,r,e in((M['d0'],'w1','wf','w2',M['y4']),(M['n7'],'c1','f2b','c2',M['y1000'])):
    op=a0+.52;lunch(a0,op,.45);ad(a0+.18,S(['g_eat-1','g_eat-2'],.35,hi=5000,g=.4),.35);burst(op);lunch(op+.1,L[r]['a'],.22);ad(L[r]['b']+.30,S('g_porcelain-3',.4,g=.4),.38);hush(L[r]['b']+.02,e-.02,.10)
ad(M['sus']+1.30,tick(700),.18);bed(crowd,M['c1'],M['f2'],.05);ad(M['c1b']+.35,wood(190),.55);ad(M['c1b']-.05,clank(420,12),.18);[ad(M['tru']+q,S(['g_eat-1','g_eat-3'],.4,hi=5000,g=.4),.35) for q in(1.0,1.4)]
ad(M['y4']+.02,thud(),1.1);hush(M['y4']+.5,M['rv']-.02,.05)
R0=M['rv'];Z0=R0+1.35;Z1=Z0+1.25;lunch(R0,Z0,.40);ad(R0+.05,creak(.3),.4);[ad(R0+.12+i*.16,step(),.3) for i in range(2)]
ad(Z0-.05,whoosh(1.3,120,2600),.9);bed(chop(11),Z0+.25,M['mess'],.26,.6);bed(lambda d:loop('g_crowd-1',d,hi=900),Z0+.5,M['mess'],.10,.6);bed(prop,Z0+.3,M['lk7'],.10,.6);ad(Z0+.55,whoosh(1.0,200,3500),.55)
for i in range(16):ad(Z0+.35+i*.17,step(),.5)
ad(Z1-.03,wood(110),.6);ad(Z1+.30,wood(58),1.0);ad(Z1+.30,boom(46,.9),.8)
[ad(M['lk7']+q,tick(f),.28) for q,f in((.22,620),(.72,700),(1.14,520))];hush(M['ai']-.30,M['ai']+.02,.25);hush(L['ai']['b']+.04,M['mess']-.05,.22)
bed(camp,M['mess'],M['r75'],.6);[ad(M['mess']+.02+i*.09,paper(),.3) for i in range(3)];ad(M['mess']+.42,creak(.35),.35);hush(M['mess']+.7,M['g2']-.02,.12);ad(L['g2']['b']+.1,air(.8),.45)
E1=M['r75']+1.55;E2=M['r75']+2.65
def dull(f):return lambda d:bp(chop(11)(d),None,260)
[bang(M['r75']+q,.2) for q in(.7,2.3,4.1)];bed(chop(11),M['r75'],E1,.46);bed(dull(1),E1-.1,E2+.1,.38);bed(chop(11),E2,M['zoom'],.24);bed(wind,E1,M['zoom'],.12);bed(crowd,M['r75'],E1,.07);bed(crowd,E2,M['zoom'],.17,.5);bed(lambda d:loop('g_siren-1',d,hi=700),M['r75']+.5,M['zoom'],.025,.6);ad(M['r75'],thud(),.7)
bed(jungle,M['zoom'],M['rew'],.4);hush(M['f1']-.62,M['f1']+.02,.15);hush(L['f1']['b']+.05,M['rew']-.03,.3)
ad(M['f1']-.62,tick(900),.3);ad(M['rew'],tape(.95),.55);ad(M['rew']+.95,thud(),1.)
# scene 1
bed(jungle,M['nv1'],M['nch']-.4,.28);sw(M['nv1'],.3)
def cluck(n=3):
    x=np.zeros(int(SR*(.2*n+.1)))
    for i in range(n):
        t=T(.09);z=np.tanh(2*np.sin(2*np.pi*(620*t+900*t*t)))*np.sin(np.pi*t/.09)*.3;k=int(i*.2*SR);x[k:k+len(z)]+=z
    return bp(x,400,3200)
ad(M['y1000']+.1,gong(),.9);bed(field,M['y1000']+1.5,wt('n9','China'),.3);hush(L['c3']['b']+.05,M['f3z']+1.9,.12);ad(M['f3z']+.35,creak(.6),.22)
sw(M['n9']-.25,.3)
for i in range(30):
    t=wt('n9','China')+.2+(L['n9']['b']-wt('n9','China')-.3)*i/30;ad(t,step(),.28)
ad(M['n10']+.15,thud(),1.);sw(M['n10']+1.8,.4);ad(M['n10']+1.96,wood(120),.4);bed(jungle,M['n10']+1.8,M['river'],.35)
ad(M['snap'],whoosh(.28,400,3500),.6);ad(M['q1']-.12,whoosh(.14,900,4200),.4);ad(M['q1'],wood(140),.6)
ad(M['q2']-.06,whoosh(.2,150,1500),.7);ad(M['q2']+.1,boom(50,1.),.5);ad(M['q2']+.12,wood(80),.4);hush(M['lookup']-.05,M['lookup']+1.1,.25);ad(M['lookup']+.15,creak(.7),.3);ad(M['lookup']+1.2,air(.5),.35)
bed(sea,M['river'],M['a1']-.1,.2);sw(M['n11']+1.1,.3);bed(sea,M['n11']+1.2,M['n12'],.10)
ad(M['n12']+.5,drain(M['tide']-M['n12']-.2),.6)
for i,g in enumerate((1,.8,.7)):ad(M['tide']+.02+i*.13,wood(66+i*16),g);ad(M['tide']+.05+i*.13,creak(.45),.4)
for i in range(6):ad(M['tide']+.55+i*.30,splash(.25)[:int(SR*.2)],.35)
bed(wind,M['tide']+.4,M['free'],.12);hush(M['a1']-.8,M['a1'],.2);ad(M['a1']+1.2,creak(.5),.25)
ad(M['free']+.1,pop(300),.8);bed(cheer,M['free']+.1,M['n13']+.25,.20);ad(M['free']+.12,ding(76),.7);ad(M['free']+.22,ding(83),.7)
bed(jungle,M['n13'],M['knock2']+.1,.40);ad(M['n14']+.1,wood(190),.6);ad(M['n14']+.9,ting(1300),.5)
hush(M['knock2']-.45,M['knock2']+.08);knock(M['knock2']+.1,1.15);ad(M['end'],thud(),.8)
bed(room,0,TL['dur'],.35)
def scratch(d=.34):t=T(d);return bp(noise(d),500,5200)*np.abs(np.sin(2*np.pi*(3.2*t/d)))*np.exp(-t*3)*1.1

# guest book: page, pencil, stamped stars ; living countries: soft pops
def book(t,n):
    ad(t+.02,paper(),.6);ad(t+.28,whoosh(.3,300,2200),.3)
    for i in range(7):ad(t+.44+i*.085,scratch(.075),.20*(.7+.5*rng.random()))
    for j in range(n):ad(t+1.13+j*.16,wood(150+j*22),.55);ad(t+1.13+j*.16,ting(1500+j*170),.28)
    if n==0:ad(t+1.24,wood(70),.7)
book(M['gb1'],1);ad(M['free']+.28,whoosh(.2,300,3000),.45);ad(M['free']+.34,boing(.6) if boing.__code__.co_argcount else boing(),.3)
ad(M['n14']+.8,ding(79),.4);ad(M['n14']+.9,ding(86),.4)
# version 5: the place, the ports, the stakes, the attack
FE=wt('nv1','fertile')-.06;RI=wt('nv1','rice')-.06;[ad(FE+i*.12,pop(260+i*40),.3) for i in range(4)];[ad(RI+i*.1,pop(380+i*40),.35) for i in range(3)];CHN=M['nch'];bed(wind,wt('nv1','one rather'),CHN,.12,.8);hush(L['nv1']['b']+.05,CHN-.08,.35);ad(CHN-.04,gong(2.2),.85);ad(CHN-.04,boom(48,.9),.7)
ad(M['nv2']+.02,wood(90),.6);GO=M['nv2']+.5;bed(lambda d:loop('g_crowd-1',d,hi=700),GO,M['n7'],.12);[ad(GO+i*.17,step(),.45) for i in range(int((M['n7']-GO)/.17))];[ad(GO+.2+i*.3,whoosh(.35,200,1800),.35) for i in range(3)]
bed(sea,M['nq1'],M['snap'],.13);ad(M['nq1']+.05,pop(320),.4);sw(wt('nq1','Chinese fleet')-.35,.35);ad(wt('nq1','Chinese fleet')+.85,ting(1400),.4)
bed(sea,M['stk1'],M['river'],.12);[ad(M['stk1']+.25+i*.24,wood(110+i*9),.75) for i in range(8)]
bed(lambda d:loop('g_crowd-1',d),M['atk'],M['free'],.20);[ad(M['atk']+.2+i*.17+sr2.uniform(0,.06),S(['g_arrow-1','g_arrow-2'],.4,g=.5),.5) for i in range(13)];[ad(M['atk']+.5+i*.4,splash(.5),.35) for i in range(5)];ad(M['atk']+.02,boom(50,.8),.5)
holes()
P='/tmp/claude-0/s/548149178568/scratchpad/';d=int(.011*SR)
def lim(x):return np.tanh(x*1.1)
subprocess.run(['ffmpeg','-v','error','-y','-i','voice.wav','-af','highpass=f=75,equalizer=f=3200:t=q:w=1:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=80','-ar',str(SR),'-ac','1',P+'ova.wav'],check=True)
v,_=sf.read(P+'ova.wav');vo=np.zeros(N);n=min(N,len(v));vo[:n]=v[:n];vo*=.105/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
s=butter(2,9,'low',fs=SR,output='sos');en=np.maximum(0,sosfilt(s,np.abs(vo)));m=vo+.62*fx*(1-.62*np.clip(en/.09,0,1));side=.12*fx
sf.write(P+'o1a.wav',lim(np.stack([m+np.roll(side,d),m-np.roll(side,d)],1)),SR);sf.write(P+'o2a.wav',lim(np.stack([fx+.2*np.roll(fx,d),fx-.2*np.roll(fx,d)],1)*.8),SR)
import shutil;shutil.copy(P+'o1a.wav','final.wav');shutil.copy(P+'o2a.wav','fx.wav')
