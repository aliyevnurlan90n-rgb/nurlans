# All sound effects and music are synthesised here; only the voice comes from Kokoro.
import sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;DUR=52.0;N=int(SR*DUR);rng=np.random.default_rng(4)
def bp(x,lo,hi):
    if lo and hi:s=butter(2,[lo,hi],'band',fs=SR,output='sos')
    elif hi:s=butter(2,hi,'low',fs=SR,output='sos')
    else:s=butter(2,lo,'high',fs=SR,output='sos')
    return sosfilt(s,x)
T=lambda d:np.arange(int(SR*d))/SR
noise=lambda d:rng.standard_normal(int(SR*d))
fx=np.zeros(N);mu=np.zeros(N)
def add(b,t,x,g=1.):
    i=int(t*SR);j=min(N,i+len(x));
    if i<N:b[i:j]+=x[:j-i]*g

import subprocess
P='/tmp/claude-0/s/548149178568/scratchpad/'
RT=1.06
v,r=sf.read('audio/voice.wav');sf.write(P+'v1.wav',v,r)
subprocess.run(['ffmpeg','-v','error','-y','-i',P+'v1.wav','-af','atempo=1.06,highpass=f=75,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=5:release=80','-ar',str(SR),'-ac','1',P+'v2.wav'],check=True)
v,_=sf.read(P+'v2.wav');vo=np.zeros(N);add(vo,0.0,v,.8/np.abs(v).max())
def whoosh(d,lo,hi):
    t=T(d);x=noise(d);k=np.sin(np.pi*t/d)**2;return bp(x,lo,hi)*k*3
def pop(f=420):t=T(.12);return np.sin(2*np.pi*(f*t+f*3*t*t))*np.exp(-t*32)
def boom(f=52,d=.7):t=T(d);return np.sin(2*np.pi*(f*t+30*(1-np.exp(-t*30))/30))*np.exp(-t*6)
def shot():t=T(.16);return bp(noise(.16),250,5200)*np.exp(-t*42)*1.1+np.sin(2*np.pi*(130*t-190*t*t))*np.exp(-t*30)*.9
def paper():t=T(.14);return bp(noise(.14),1800,9000)*np.exp(-t*26)*(1+.8*np.sin(t*420))*.6
def ting(f):t=T(.25);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.71*t))*np.exp(-t*24)*.3
def emu(d=.5):
    t=T(d);x=np.zeros_like(t)
    for k in range(3):
        u=np.clip(t-k*.15,0,None);x+=(t>=k*.15)*np.sin(2*np.pi*(88-k*4)*u)*np.exp(-u*17)*np.minimum(1,u*300)
    return np.tanh(x*2.2)
def squeak():t=T(.22);return np.sin(2*np.pi*(700*t+900*t*t))*np.sin(np.pi*t/.22)*.4

tt=np.arange(N)/SR; V=tt*RT           # narration clock
def A(v,x,g):add(fx,v/RT,x,g)
def env(pts):return np.interp(V,[p[0] for p in pts],[p[1] for p in pts])
# continuous beds
fireN=bp(noise(DUR),90,900)*(.7+.3*np.sin(tt*9))+.8*bp(noise(DUR),900,5000)*(rng.random(N)>.0)*.35
cr=np.zeros(N);ix=rng.integers(0,N-400,2600);cr[ix]=rng.standard_normal(2600)*6;cr=bp(cr,900,6500)
fx+=(fireN+cr)*env([(0,.30),(1.3,.30),(1.5,.42),(3.2,.30),(3.3,.10),(5.5,.08),(5.6,0),(15.8,0),(15.95,.30),(17.5,.22),(17.7,0),(34.0,0),(34.14,.34),(35.7,.2),(35.85,.45),(36.6,.42),(37.0,.18),(38,.16),(40.6,.12),(42.3,.12),(42.5,.07),(42.9,0),(60,0)])*.55
wind=bp(noise(DUR),180,800)*(.6+.4*np.sin(tt*1.7));fx+=wind*env([(0,.10),(5.6,.03),(13,.03),(13.3,.02),(17,.08),(21,.04),(24,0),(32.5,0),(32.7,.04),(37.5,.05),(38,.14),(42.9,.16),(43.2,.3),(43.8,.35),(43.9,.03),(50.2,.02),(50.3,0),(60,0)])
crick=np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*31*tt)>.2)*(np.sin(2*np.pi*1.4*tt)>.1);fx+=bp(crick,3000,6000)*env([(0,0),(20.9,0),(21.2,.022),(22.4,0),(32.6,0),(32.7,.02),(34,.0),(43.9,0),(44.2,.022),(49.4,.018),(49.7,0),(60,0)])
# scene changes
for t in(5.55,10.9,13.25,14.6,17.62,22.42,23.95,26.8,28.48,30.32,30.94,31.42):A(t-.2,whoosh(.42,300,4200),.42)
for t in(9.18,9.86,18.95,20.22,39.0,42.15,49.62,53.1):A(t-.05,whoosh(.36,250,2600),.3)
def rip(d=.45):t=T(d);return bp(noise(d),1200,8000)*(rng.random(len(t))*.6+.4)*np.exp(-t*7)*(np.sin(t*190)>-.4)
def fw(d=.9,c=5):t=T(d);return (bp(noise(d),60,700)*1.6+bp(noise(d),700,4000)*.5)*np.minimum(1,t*25)*np.exp(-t*c)
def scream(f0,d):
    t=T(d);p=2*np.pi*np.cumsum(f0*(1+.12*np.sin(2*np.pi*6*t)+.25*np.exp(-t*8)))/SR;x=sum(np.sin(p*k)/k for k in range(1,9));return (bp(x,700,1500)+.6*bp(x,2200,3400))*np.sin(np.pi*np.minimum(1,t/d))**.5*.35
def clank(f=310,k=9):t=T(.6);return sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*k*(1+i*.6))/(i+1) for i,m in enumerate((1,2.76,5.4,8.9)))*.6
def buzz():t=T(.42);return np.tanh(3*np.sin(2*np.pi*128*t))*np.minimum(1,(.42-t)*30)*.22
def ding(m):t=T(.6);f_=440*2**((m-69)/12);return (np.sin(2*np.pi*f_*t)+.35*np.sin(2*np.pi*f_*3*t))*np.exp(-t*9)*.3
def phone():t=T(.75);return (np.sin(2*np.pi*1450*t)+np.sin(2*np.pi*1720*t))*(np.sin(2*np.pi*22*t)>0)*.12*np.minimum(1,(.75-t)*20)
A(0,fw(1.1,3),.9);A(0,boom(60,.6),.6);A(.1,rip(),.35)
for t,f0,d in((.02,760,.6),(.12,590,.5),(1.75,820,.5),(1.85,640,.5)):A(t,scream(f0,d),.16)
A(1.36,fw(),1.);A(1.4,rip(),.4);A(1.38,boom(48,.8),.7)
A(4.62,whoosh(.3,200,1800),.5);A(4.92,clank(150,5),.9);A(4.92,boom(45,.9),.9);A(4.96,pop(300),.3)
hum=np.sin(2*np.pi*55*T(4.6))+.4*np.sin(2*np.pi*110*T(4.6));A(5.7,hum*np.sin(np.pi*T(4.6)/4.6),.05)
for i in range(6):A(8.64+i*.085,ding(60+i),.32)
A(8.64,boom(55,.5),.5);A(9.35,clank(520,12),.35);A(10.2,clank(230,14),.4);A(10.25,boom(50,.5),.5)
A(10.98,squeak(),.25);A(11.14,squeak(),.22);A(11.92,ding(84),.55);A(11.98,ding(88),.4)
for i in range(7):A(12.45+i*.075,pop(380+i*70),.2)
lk=bp(noise(1.1),2500,9000)*np.exp(-T(1.1)*1.6);A(13.4,lk,.22);A(14.05,buzz(),.7)
for i in range(3):A(14.75+i*.38,pop(210),.35)
A(15.3,buzz(),.8)
A(15.84,fw(1.3,2.5),1.3);A(15.86,boom(50,.8),.8);A(16.6,whoosh(1.1,120,1300),.7)
A(17.7,-np.concatenate([np.sin(2*np.pi*(900*T(.85)-330*T(.85)**2))*.18*np.sin(np.pi*T(.85)/.85)]),.7)
A(18.55,boom(42,.9),1.2);A(18.55,clank(170,7),.6);A(18.6,bp(noise(.7),100,1500)*np.exp(-T(.7)*5),.7);A(18.8,ding(65),.4)
for i in range(9):A(20.28+i*.07,ding(56+(i*5)%7),.35)
A(20.3,boom(38,1.2),1.1);
for i in range(5):A(20.6+i*.36,pop(940),.10)
for i in range(6):A(21.35+i*.19,pop(150),.16)
A(23.0,paper(),.7);A(23.1,rip(.25),.2);A(23.42,ding(58),.5);A(23.42,boom(48,.7),.7)
for i in range(16):A(24.05+i*.165,bp(noise(.05),2500,7000)*np.exp(-T(.05)*90),.22 if i%2 else .34)
A(25.1,ding(76),.45);A(27.38,squeak(),.35);A(27.7,phone(),.8)
for t in(28.62,30.44,31.06):A(t,paper(),.75);A(t+.05,ding(79),.45);A(t+.12,ding(84),.4)
t=31.45
while t<32.5:A(t,clank(640,60),.16);A(t,bp(noise(.03),1500,5000)*np.exp(-T(.03)*120),.25);t+=.062
A(33.74,bp(noise(.35),2500,9000)*np.exp(-T(.35)*12),.5);A(34.10,fw(1.5,2.2),1.5);A(34.12,boom(46,1.),1.)
A(34.95,rip(.2),.5);A(34.97,clank(240,9),.5);A(35.0,scream(760,.5),.15);A(35.1,scream(600,.5),.13)
A(35.8,fw(1.,3.5),1.3);A(35.82,boom(46,.8),.8);ex=bp(noise(.62),1800,10000)*np.minimum(1,T(.62)*30)*np.minimum(1,(.62-T(.62))*12);A(36.52,ex,.34)
A(37.05,rip(.2),.5);A(37.1,whoosh(1.1,120,2000),.9);A(37.15,boom(50,.8),.8)
A(38.3,ding(81),.35);A(39.2,ding(88),.35);A(40.75,whoosh(1.4,150,900),.4)
for t in(42.42,42.56,42.7):A(t,pop(130),.55)
A(42.9,-np.concatenate([bp(noise(.5),300,1500)*np.exp(-T(.5)*8)]),.4)
fall=T(.75);A(43.1,np.sin(2*np.pi*(1000*fall-400*fall*fall))*.16*np.minimum(1,(.75-fall)*20),.6);A(43.2,scream(700,.6),.16)
A(43.86,boom(38,1.3),1.7);A(43.86,clank(130,5),.9);A(43.86,bp(noise(1.1),80,1800)*np.exp(-T(1.1)*4),1.);A(43.95,paper(),.5)
for i in range(8):A([44.5,44.72,44.9,45.05,45.2,45.36,45.45,45.5][i],pop(300+i*45),.26)
A(46.68,clank(700,30),.3);A(46.7,bp(noise(.9),60,260)*np.exp(-T(.9)*2),.6)
for i in range(6):A(46.8+i*.17,bp(noise(.07),500,2600)*np.exp(-T(.07)*50),.3)
for b in range(3):A(49.66+b*.14,boom(70,.5),.55);A(49.7+b*.14,bp(noise(.8),2500,9000)*np.exp(-T(.8)*5)*(rng.random(int(SR*.8))>.6),.4)
for i,f0 in enumerate((420,520,660)):A(49.7+i*.05,scream(f0,.6),.09)
A(51.0,clank(330,10),.5);A(53.72,clank(260,8),.7);A(53.78,boom(46,.9),.8);A(53.95,squeak(),.28)
# ------------ score: minor-key chase, bass pulse + plucks + strings; sections follow the story
f=lambda m:440*2**((m-69)/12)
def bass(m,d):t=T(d);x=sum(np.sin(2*np.pi*f(m)*k*t)/k for k in range(1,7));return bp(x,None,700)*np.minimum(1,t*200)*np.exp(-t*7)
def pluck(m,d=.3):t=T(d);x=sum(np.sin(2*np.pi*f(m)*k*t)*np.exp(-t*(6+k*5))/k for k in(1,2,3,4,5));return x*np.minimum(1,t*400)
def strs(ms,d,c=1500):
    t=T(d);x=0
    for m in ms:
        for dt in(-.004,.0,.004):x=x+((t*f(m)*(1+dt)+rng.random())%1*2-1)
    return bp(x,120,c)*np.minimum(1,t*5)*np.minimum(1,(d-t)*6)/len(ms)*.4
def brass(m,d):t=T(d);x=sum(np.sin(2*np.pi*f(m)*k*t)/k**.9 for k in range(1,9));return bp(x,100,2200)*np.minimum(1,t*30)*np.exp(-t*2.4)*np.minimum(1,(d-t)*20)
def kick():t=T(.28);return np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*40))))*np.exp(-t*13)
def snr():t=T(.16);return bp(noise(.16),1200,8000)*np.exp(-t*26)+.5*np.sin(2*np.pi*185*t)*np.exp(-t*36)
def hat():t=T(.05);return bp(noise(.05),6500,14000)*np.exp(-t*90)
B=60/144
CH=[(38,[62,65,69]),(34,[58,62,65]),(41,[60,65,69]),(33,[61,64,69])]
# (start,end,intensity) on narration clock: 3 full drive, 2 pulse, 1 sparse
SEC=[(0,4.9,3),(5.6,10.9,2),(10.9,13.2,1),(13.25,15.75,4),(15.85,18.5,3),(20.35,22.4,1),(22.45,23.9,2),(23.95,28.4,2),(28.48,32.5,4),(32.7,34.05,1),(34.12,37.0,3),(37.1,42.3,5),(43.0,43.8,3),(44.4,48.8,1),(49.66,50.2,5),(50.35,53.65,4)]
for a,b,L in SEC:
    t=a/RT;i=0
    while t<b/RT-.05:
        bar=(i//8)%4;root,ch=CH[bar];e=i%8;left=b/RT-t
        if L==5:root,ch=[(34,[58,62,65]),(36,[60,64,67]),(38,[62,65,69]),(41,[60,65,69])][bar]
        if L in(2,3,5):add(mu,t,bass(root+(12 if e in(3,6)else 0),B*.5),.55 if L!=2 else .42)
        if L==4 and e%2==0:add(mu,t,bass(root+(7 if e%4 else 0),B*.6),.55)
        if L==4 and e%2==1:
            for m in ch:add(mu,t,pluck(m,.16),.13)
        if L in(2,3,5):add(mu,t,pluck(ch[[0,1,2,1,0,2,1,2][e]]+12,.25),.2)
        if L==4:add(mu,t,pluck(ch[[2,0,1,2,2,1,0,1][e]]+12,.2),.2)
        if L==1 and e%4==0:add(mu,t,pluck(ch[(i//4)%3],.6),.32);add(mu,t,kick(),.25)
        if L in(3,5):
            if e%2==0:add(mu,t,kick(),.8)
            if e%4==2:add(mu,t,snr(),.4)
            add(mu,t,hat(),.18)
        if L==4 and e%4==2:add(mu,t,snr(),.22)
        if e==0:
            d=min(left,B*4)
            if d>.25:
                if L in(1,2):add(mu,t,strs(ch,d,900),.35)
                if L in(3,5):add(mu,t,strs(ch,d,1900),.5)
                if L==5:add(mu,t,brass(ch[2],min(d,B*2)),.26);add(mu,t+B*2,brass(ch[1]+5,min(d,B*1.5)),.22) if d>B*3 else 0
        t+=B/2;i+=1
for m,dt in((62,0),(61,.16),(60,.32),(50,.5)):add(mu,53.98/RT+dt,pluck(m,.5),.5);add(mu,53.98/RT+dt,bass(m-24,.4),.6)
en=np.sqrt(np.convolve(vo**2,np.ones(4800)/4800,'same'));duck=1-.55*np.clip(en/.09,0,1)
m=vo+.43*fx*(1-.42*np.clip(en/.09,0,1))+.47*mu*duck
d=int(.011*SR);side=.36*mu*duck+.35*fx;L=m+.12*np.roll(side,d);R=m-.12*np.roll(side,d)
x=np.tanh(np.stack([L,R],1)*1.05);x[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
sf.write(P+'m.wav',x,SR);subprocess.run(['ffmpeg','-v','error','-y','-i',P+'m.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar',str(SR),'out/mix.wav'],check=True)
rms=lambda z:round(float(20*np.log10(np.sqrt(np.mean(z**2)))),1);print('voice/fx/music',rms(vo),rms(.43*fx),rms(.47*mu*duck),'peaks',np.abs(fx).max().round(2),np.abs(mu).max().round(2))
