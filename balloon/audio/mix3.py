# All sound effects and music are synthesised here; only the voice comes from Kokoro.
import sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;DUR=49.4;N=int(SR*DUR);rng=np.random.default_rng(4)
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
import json
WR=json.load(open('el/warp.json'));inv=lambda v:float(np.interp(v,WR['v'],WR['t']))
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

fireN=bp(noise(DUR),90,900)*(.7+.3*np.sin(tt*9))+.35*.8*bp(noise(DUR),900,5000)
cr=np.zeros(N);ix=rng.integers(0,N-400,2600);cr[ix]=rng.standard_normal(2600)*6;cr=bp(cr,900,6500)
fx+=(fireN+cr)*env([(0,.34),(1.3,.32),(1.5,.42),(3.2,.30),(5.4,.2),(5.8,0),(30.7,0),(31,.08),(31.5,.3),(33.9,.22),(34.05,.45),(35,.42),(35.8,.18),(36.2,.12),(37.9,.12),(38.4,0),(50,0)])*.55
wind=bp(noise(DUR),180,800)*(.6+.4*np.sin(tt*1.7));fx+=wind*env([(0,.08),(5.7,.04),(13.8,.05),(16,.08),(21.6,.04),(21.8,0),(30.8,0),(31,.05),(35.6,.06),(36.2,.15),(38.4,.18),(39,.32),(39.55,.34),(39.7,.03),(44.6,.02),(44.8,0),(50,0)])
crick=np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*31*tt)>.2)*(np.sin(2*np.pi*1.4*tt)>.1);fx+=bp(crick,3000,6000)*env([(0,0),(5.9,0),(6.2,.012),(13.5,.012),(14,0),(17,0),(17.5,.02),(21.3,.02),(21.6,0),(39.9,0),(40.2,.022),(43.4,.018),(43.7,0),(50,0)])
hum=bp(noise(DUR),60,240);fx+=hum*env([(0,0),(21.7,0),(22,.03),(30.6,.03),(30.9,0),(44.7,0),(45,.03),(50,.03)])
def air(d=1.0):t=T(d);return bp(noise(d),250,2400)*np.sin(np.pi*t/d)**2
A(36.34-.5,air(),.5)
for t in(13.6,21.5,28.7):A(t-.3,air(.7),.16)
A(0,fw(1.1,3),.9);A(0,boom(60,.6),.6);A(.1,rip(),.35)
for t,f0,d in((.02,760,.6),(.12,590,.5),(1.62,820,.5),(1.72,640,.5),(2.7,700,.45)):A(t,scream(f0,d),.16)
A(1.36,fw(),1.);A(1.4,rip(),.4);A(1.38,boom(48,.8),.7)
A(4.6,whoosh(.32,200,1800),.45);A(4.93,clank(150,5),.9);A(4.93,boom(45,.9),.9)
for i in range(9):A(6.0+i*.52,bp(noise(.07),400,2200)*np.exp(-T(.07)*50),.16)
for i in range(6):A(9.46+i*.085,ding(60+i),.3)
A(9.46,boom(55,.5),.45);A(10.14,clank(520,12),.3);A(10.76,clank(230,14),.35);A(10.78,boom(50,.5),.4)
A(11.4,squeak(),.22);A(11.65,squeak(),.2);A(12.72,ding(84),.5);A(12.78,ding(88),.38)
for i in range(8):A(12.97+i*.1,pop(380+i*60),.17)
t=T(1.8);A(14.25,np.sin(2*np.pi*(820*t-190*t**2))*.16*np.sin(np.pi*t/1.8),.6);A(15.4,scream(640,.6),.13)
A(16.1,boom(42,.9),1.2);A(16.1,clank(170,7),.6);A(16.15,bp(noise(.7),100,1500)*np.exp(-T(.7)*5),.7)
for i in range(8):A(16.4+i*.08,ding(56+(i*5)%7),.3)
A(17.05,ding(65),.4)
for i in range(7):A(18.95+i*.2,pop(150),.15)
for i in range(4):A(20.0+i*.18,bp(noise(.07),400,2200)*np.exp(-T(.07)*50),.22)
A(20.75,paper(),.7);A(20.85,rip(.25),.2);A(21.1,ding(58),.45);A(21.1,boom(48,.7),.6)
for i in range(18):A(22.0+i*.2,bp(noise(.05),2500,7000)*np.exp(-T(.05)*90),.16 if i%2 else .24)
A(23.6,ding(76),.4)
for i in range(8):A(25.42+i*.135,paper(),.3)
A(26.35,squeak(),.32);A(26.4,ding(57),.35);A(27.4,pop(300),.25);A(27.6,paper(),.6);A(27.78,ding(79),.42);A(27.86,ding(84),.4)
t=28.9
while t<30.55:A(t,clank(640,60),.14);A(t,bp(noise(.03),1500,5000)*np.exp(-T(.03)*120),.22);t+=.07
A(31.42,fw(1.5,2.2),1.4);A(31.44,boom(46,1.),.9);A(32.4,rip(.2),.4);A(32.45,whoosh(1.3,120,1400),.5)
A(34.0,fw(1.,3.5),1.3);A(34.03,boom(46,.8),.8);A(34.1,rip(.4),.35);A(34.1,scream(760,.5),.15);A(34.2,scream(600,.5),.13)
ex=bp(noise(1.),1800,10000)*np.minimum(1,T(1.)*30)*np.minimum(1,(1.-T(1.))*6);A(34.96,ex,.3);A(35.75,ding(81),.35)
A(36.5,ding(81),.3);A(37.45,ding(88),.32)
for t in(37.95,38.12,38.3):A(t,pop(130),.55)
A(38.45,bp(noise(.5),300,1500)*np.exp(-T(.5)*8),.4)
fall=T(.8);A(38.8,np.sin(2*np.pi*(1000*fall-400*fall*fall))*.16*np.minimum(1,(.8-fall)*20),.6);A(38.8,scream(700,.6),.15)
A(39.6,boom(38,1.3),1.6);A(39.6,clank(130,5),.85);A(39.6,bp(noise(1.1),80,1800)*np.exp(-T(1.1)*4),.95)
for i,t in enumerate((40.05,40.25,40.4,40.55,40.65,40.8,40.9,41.0)):A(t,pop(300+i*45),.24)
A(41.35,clank(700,30),.28);A(41.3,bp(noise(.9),60,260)*np.exp(-T(.9)*2),.5)
for i in range(5):A(41.45+i*.18,bp(noise(.07),500,2600)*np.exp(-T(.07)*50),.26)
for b in range(3):A(43.72+b*.2,boom(70,.5),.5);A(43.78+b*.2,bp(noise(.8),2500,9000)*np.exp(-T(.8)*5)*(rng.random(int(SR*.8))>.6),.35)
for i,f0 in enumerate((420,520,660)):A(43.8+i*.05,scream(f0,.6),.08)
A(45.6,clank(330,10),.4);A(48.66,clank(260,8),.65);A(48.72,boom(46,.9),.75);A(49.0,squeak(),.25)

d=int(.011*SR);x=np.tanh(np.stack([fx+.2*np.roll(fx,d),fx-.2*np.roll(fx,d)],1)*.6);x[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
sf.write(P+'fx.wav',x,SR);subprocess.run(['ffmpeg','-v','error','-y','-i',P+'fx.wav','-af','loudnorm=I=-20:TP=-2:LRA=14','-ar',str(SR),'out/fx3.wav'],check=True)

en=np.sqrt(np.convolve(vo**2,np.ones(4800)/4800,'same'));m=vo+.40*fx*(1-.42*np.clip(en/.09,0,1));side=.3*fx
x=np.tanh(np.stack([m+.12*np.roll(side,d),m-.12*np.roll(side,d)],1)*1.05)
sf.write(P+'g.wav',x,SR);subprocess.run(['ffmpeg','-v','error','-y','-i',P+'g.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar',str(SR),'out/final.wav'],check=True)
