import json,os,soundfile as _s
_w=json.load(open('audio/warp.json')) if os.path.exists('audio/warp.json') else None
WV,WT=(_w['v'],_w['t']) if _w else ([0,60],[0,60])
DUR_=_w['dur'] if _w else 46.73
# All sound effects and music are synthesised here; only the voice comes from Kokoro.
import sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;DUR=DUR_;N=int(SR*DUR);rng=np.random.default_rng(4)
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
RT=1.
v,r=sf.read('el/voice.wav');sf.write(P+'v1.wav',v,r)
subprocess.run(['ffmpeg','-v','error','-y','-i',P+'v1.wav','-af','highpass=f=75,equalizer=f=3200:t=q:w=1:g=1.5,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=80','-ar',str(SR),'-ac','1',P+'v2.wav'],check=True)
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
inv=lambda v:float(np.interp(v,WV,WT))
def A(v,x,g):add(fx,inv(v),x,g)
def env(p):return np.interp(tt,[inv(a) for a,_ in p],[b for _,b in p])
def rip(d=.45):t=T(d);return bp(noise(d),1200,8000)*(rng.random(len(t))*.6+.4)*np.exp(-t*7)*(np.sin(t*190)>-.4)
def fw(d=.9,c=5):t=T(d);return (bp(noise(d),60,700)*1.6+bp(noise(d),700,4000)*.5)*np.minimum(1,t*25)*np.exp(-t*c)
def scream(f0,d):
    t=T(d);p=2*np.pi*np.cumsum(f0*(1+.12*np.sin(2*np.pi*6*t)+.25*np.exp(-t*8)))/SR;x=sum(np.sin(p*k)/k for k in range(1,9));return (bp(x,700,1500)+.6*bp(x,2200,3400))*np.sin(np.pi*np.minimum(1,t/d))**.5*.35
def clank(f=310,k=9):t=T(.6);return sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*k*(1+i*.6))/(i+1) for i,m in enumerate((1,2.76,5.4,8.9)))*.6
def buzz():t=T(.42);return np.tanh(3*np.sin(2*np.pi*128*t))*np.minimum(1,(.42-t)*30)*.22
def ding(m):t=T(.6);f_=440*2**((m-69)/12);return (np.sin(2*np.pi*f_*t)+.35*np.sin(2*np.pi*f_*3*t))*np.exp(-t*9)*.3
def phone():t=T(.75);return (np.sin(2*np.pi*1450*t)+np.sin(2*np.pi*1720*t))*(np.sin(2*np.pi*22*t)>0)*.12*np.minimum(1,(.75-t)*20)


fireN=bp(noise(DUR),90,900)*(.7+.3*np.sin(tt*9))+.28*bp(noise(DUR),900,5000)
cr=np.zeros(N);ix=rng.integers(0,N-400,2400);cr[ix]=rng.standard_normal(2400)*6;cr=bp(cr,900,6500)
fx+=(fireN+cr)*env([(0,.34),(3.2,.28),(4.2,.08),(5.6,.08),(6.4,.24),(8,.12),(13.3,.05),(13.4,.02),(16.2,.02),(16.3,.05),(21.2,.05),(21.3,.42),(22,.36),(23.3,.08),(25,.02),(27,0),(40.6,0),(40.7,.09),(46.7,.07)])*.55
# jungle: birds + insects on the surface
ins=np.sin(2*np.pi*5200*tt)*(np.sin(2*np.pi*23*tt)>.1)*(.6+.4*np.sin(tt*2.1));fx+=bp(ins,4000,7000)*env([(0,0),(3.8,0),(4.6,.012),(5.6,.012),(6.3,.003),(13.3,0),(13.4,.016),(16.2,.016),(16.3,0),(28.4,0),(29.4,.018),(38.9,.018),(39,0),(50,0)])
def bird(f,k=3):
    o=np.zeros(int(SR*.6))
    for q in range(k):
        t=T(.1);y=np.sin(2*np.pi*(f*t+f*1.6*t*t))*np.sin(np.pi*t/.1)*.18;a=int(q*.14*SR);o[a:a+len(y)]+=y
    return o
for t,f in((13.6,2300),(29.6,2100),(31.3,2700),(33.9,2300),(35.2,1900),(36.1,2600)):A(t,bird(f),.5)
wind=bp(noise(DUR),180,800);fx+=wind*env([(0,.03),(3.6,.05),(5,.09),(6,.03),(13.3,.02),(13.4,.07),(16.2,.07),(16.3,.01),(28.4,.01),(29.4,.05),(38.9,.06),(39,.16),(40.6,.16),(40.7,0),(50,0)])
hum=bp(noise(DUR),60,240);fx+=hum*env([(0,.03),(13.3,.03),(13.4,0),(16.3,.03),(28,.03),(29,0),(40.6,0),(40.7,.03),(50,.03)])
# spotter plane: propeller drone with doppler, level + pitch follow the picture
def engine(p,f):
    e=env(p);ff=np.interp(tt,[inv(a) for a,_ in f],[b for _,b in f]);ph=2*np.pi*np.cumsum(ff)/SR
    x=np.tanh(1.6*(np.sin(ph)+.7*np.sin(2*ph+.4)+.45*np.sin(3*ph)+.3*np.sin(5*ph)))*(.8+.2*np.sin(ph/2))
    return (x+.35*bp(noise(DUR),200,1800))*e
fx+=engine([(0,.10),(.8,.20),(1.4,.42),(2.1,.12),(2.5,.07),(4.2,.22),(5.05,.62),(5.6,.25),(7.2,.03),(8.5,0),(13.35,0),(13.4,.16),(15,.30),(16.25,.36),(16.3,0),(33,0),(35,.05),(37,.20),(38.25,.60),(38.95,.36),(39,.20),(40.6,.20),(40.66,.03),(43,0),(50,0)],[(0,96),(4.6,98),(5.6,78),(13.3,78),(13.4,92),(16.3,94),(33,96),(37.8,98),(38.8,80),(39,88),(50,88)])*.5
def air(d=1.0):t=T(d);return bp(noise(d),250,2400)*np.sin(np.pi*t/d)**2
# hook
gulp=np.sin(2*np.pi*(260*T(.16)-500*T(.16)**2))*np.sin(np.pi*T(.16)/.16);A(3.16,gulp,.55)
A(.30,air(1.3),.45);A(1.75,air(1.1),.22);A(0,rip(.35),.25);A(2.86,boom(62,.35),.5)
A(0,boom(55,.7),.8);A(0,fw(1.,3),.8)
for t,f0,d in((.05,620,.6),(.22,780,.5),(1.3,860,.45),(2.2,820,.5),(2.65,560,.5)):A(t,scream(f0,d),.13)
for i in range(13):A(.15+i*.2,whoosh(.16,500,2600),.13)
A(3.1,boom(44,.9),.9);A(4.72,boom(38,1.1),1.1);A(4.75,bp(noise(1.3),100,1400)*np.exp(-T(1.3)*2.5),.55)
for i in range(12):A(5.6+i*.09,bp(noise(.05),700,3200)*np.exp(-T(.05)*70),.16)
A(6.74,squeak(),.35);A(6.9,ding(74),.25);A(7.02,ding(79),.25)
A(7.3,air(1.6),.22)
for t,mm in((8.2,64),(8.8,67),(9.4,71),(10.0,76)):A(t,ding(mm),.16)
for i in range(3):A(12.36+i*.16,np.sin(2*np.pi*(95*T(.3)-60*T(.3)**2))*np.sin(np.pi*T(.3)/.3)*np.sin(2*np.pi*13*T(.3)),.35)   # empty stomach
A(12.2,clank(900,22),.2)
A(13.4,boom(50,.5),.4)
for i in range(4):A(14.45+i*.15,ding(80),.3)
A(15.0,buzz(),.8);A(15.45,boom(36,1.2),1.5);A(15.45,bp(noise(1.),60,900)*np.exp(-T(1.)*4),.9)
A(16.35,ding(76),.3)
for i in range(22):A(16.8+i*.155,bp(noise(.09),2200,6500)*np.sin(np.pi*T(.09)/.09),.13 if i%3 else .2)
A(18.5,pop(420),.25);A(19.72,squeak(),.22);A(20.15,ding(79),.35);A(20.25,ding(84),.35)
for t in(21.6,24.7,29.0):A(t,pop(300),.45);A(t+.04,ding(76),.32)
for i in range(7):A(22.0+i*.2,bp(noise(.1),80,900)*np.exp(-T(.1)*35),1.0);A(22.0+i*.2,boom(85,.2),.3)
A(23.2,clank(240,8),.5);A(23.9,ding(83),.3);A(23.35,bp(noise(.5),500,2500)*np.exp(-T(.5)*8),.2)
A(24.5,air(3.8),.42);A(26.0,air(2.4),.25);A(27.3,ding(88),.2);A(27.5,ding(91),.16)
for i in range(11):A(29.55+i*.13+.32,paper(),.55);A(29.55+i*.13+.32,bp(noise(.12),300,3000)*np.exp(-T(.12)*30),.3)
for i in range(16):A(31.2+i*.075,bp(noise(.09),70,700)*np.exp(-T(.09)*40),.8)
A(32.4,ding(81),.25);A(33.2,air(3.),.30)
for i in range(10):A(33.4+i*.31,bp(noise(.06),500,2600)*np.exp(-T(.06)*55),.16)
A(35.4,ding(88),.18);A(37.4,squeak(),.12);A(38.25,boom(40,1.),.8)
A(39.1,bp(noise(.09),1500,5000)*.5,.35);A(40.4,bp(noise(.09),1500,5000)*.5,.35)
bub=np.zeros(int(SR*6))
for i in range(60):
    a=int(rng.random()*5.8*SR);y=pop(160+rng.random()*160)*.12;bub[a:a+len(y)]+=y[:len(bub)-a]
A(40.7,bub,.8)
for i in range(3):A(40.9+i*.4,clank(820,16),.16)
for i in range(6):A(41.0+i*.42,pop(240+i%2*50),.14)
A(44.2,whoosh(.2,500,3000),.3);A(44.28,pop(360),.35)
A(45.02,boom(60,.4),.35)
for i,f0 in enumerate((330,294,247)):
    t=T(.42);A(45.3+i*.22,np.tanh(2*np.sin(2*np.pi*(f0*t-30*t*t)))*np.sin(np.pi*t/.42)*.12,.7)   # sad little trombone
d=int(.011*SR);x=np.tanh(np.stack([fx+.2*np.roll(fx,d),fx-.2*np.roll(fx,d)],1)*.6);x[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
sf.write(P+'fx.wav',x,SR);subprocess.run(['ffmpeg','-v','error','-y','-i',P+'fx.wav','-af','loudnorm=I=-20:TP=-2:LRA=14','-ar',str(SR),'out/fx.wav'],check=True)

en=np.sqrt(np.convolve(vo**2,np.ones(4800)/4800,'same'));m=vo+.40*fx*(1-.42*np.clip(en/.09,0,1));side=.3*fx
x=np.tanh(np.stack([m+.12*np.roll(side,d),m-.12*np.roll(side,d)],1)*1.05)
sf.write(P+'g.wav',x,SR);subprocess.run(['ffmpeg','-v','error','-y','-i',P+'g.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar',str(SR),'out/final.wav'],check=True)
