# All sound effects and music are synthesised here; only the voice comes from Kokoro.
import sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;DUR=11.3;N=int(SR*DUR);rng=np.random.default_rng(4)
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
v,r=sf.read(sys.argv[1])
cut=[(3.15,3.45),(8.05,8.30)]
o=[];p=0
for a,b in cut:o.append(v[int(p*r):int(a*r)]);p=b
o.append(v[int(p*r):]);v=np.concatenate(o);sf.write('/tmp/v_cut.wav',v,r)
import subprocess,os
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/v_cut.wav','-af','atempo=1.04,highpass=f=75,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=5:release=80','-ar',str(SR),'-ac','1','/tmp/v2.wav'],check=True)
v,_=sf.read('/tmp/v2.wav');vo=np.zeros(N);add(vo,0.0,v,.8/np.abs(v).max())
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
wind=bp(noise(DUR),200,900)*(.6+.4*np.sin(np.arange(N)/SR*1.7));add(fx,0,wind,.035)
for t in(.1,3.1,7.55,10.05,10.25):add(fx,t,paper(),.5)
add(fx,2.4,pop(300),.45);add(fx,2.44,bp(noise(.3),900,6000)*np.exp(-T(.3)*12),.22);add(fx,2.52,squeak(),.35);add(fx,2.62,emu(),.75)
add(fx,2.86,whoosh(.42,300,4200),.5);add(fx,3.6,emu(),.35);add(fx,4.4,emu(),.3)
herd=bp(noise(1.9),60,260)*np.sin(np.pi*T(1.9)/1.9);add(fx,3.1,herd,.35)
for i,t in enumerate((5.42,5.74,5.88)):add(fx,t,pop(260+i*70),.4)
add(fx,6.38,whoosh(.2,500,5000),.35)
t=6.5
while t<8.95:
    add(fx,t,shot()*(1+.15*rng.standard_normal()),.42)
    if rng.random()<.55:add(fx,t+.42,ting(3100+rng.random()*2300),.16)
    t+=4/30
run=T(1.5);add(fx,7.5,bp(noise(1.5),70,340)*(1+np.sin(run*2*np.pi*11))*.5,.55)
add(fx,8.78,whoosh(.75,150,1600),.6);add(fx,8.98,pop(1200),.2);add(fx,9.08,pop(1200),.2)
add(fx,9.4,-squeak()[::-1],.22);add(fx,9.86,boom(),.8);add(fx,9.86,paper(),.6);add(fx,10.62,emu(),.95)
# music: cheeky march, 132 bpm; stops dead for the punchline
B=60/132;f=lambda m:440*2**((m-69)/12)
def tuba(m,d):t=T(d);x=sum(np.sin(2*np.pi*f(m)*k*t)/k**1.5 for k in(1,2,3,4));return x*np.minimum(1,t*90)*np.exp(-t*5)
def clar(m,d):t=T(d);vib=.004*np.sin(2*np.pi*5.5*t);x=sum(np.sin(2*np.pi*f(m)*k*(t+vib/6))/k for k in(1,3,5));return x*np.minimum(1,t*60)*np.minimum(1,(d-t)*40)*np.exp(-t*2)
def snare(g):t=T(.13);return (bp(noise(.13),1400,8500)*np.exp(-t*34)+.4*np.sin(2*np.pi*190*t)*np.exp(-t*45))*g
bass=[38,45,38,45,43,38,45,33];mel=[62,65,69,65,67,65,64,61, 62,65,69,74,72,69,70,67, 69,67,65,64,62,61,62,None]
t=0;i=0
while t<9.2:
    add(mu,t,tuba(bass[i%8],B*.9),.5);add(mu,t+B/2,clar(bass[i%8]+24+(3 if i%8 not in(4,)else 4),.09),.16);add(mu,t+B/2,clar(bass[i%8]+31,.09),.14)
    for k,g in((0,.35),(.5,.8),(.75,.4)):add(mu,t+k*B,snare(g),.34)
    for k in(0,1):
        m=mel[(i*2+k)%24]
        if m:add(mu,t+k*B/2,clar(m+12,B*.45),.13)
    t+=B;i+=1
mu*=np.interp(np.arange(N)/SR,[0,9.0,9.25,DUR],[1,1,0,0])
for k,(m,dt)in enumerate(((69,0),(65,.16),(62,.32),(74,.62))):add(mu,10.28+dt,clar(m,.14 if k<3 else .3),.22);add(mu,10.28+dt,tuba(m-31,.3),.35)
env=np.sqrt(np.convolve(vo**2,np.ones(4800)/4800,'same'));duck=1-.5*np.clip(env/.09,0,1)
m=vo+.55*fx*(1-.38*np.clip(env/.09,0,1))+.42*mu*duck
# small room width
d=int(.011*SR);side=.42*mu*duck+.4*fx;L=m+.12*np.roll(side,d);R=m-.12*np.roll(side,d)
x=np.stack([L,R],1);x=np.tanh(x*1.05);x[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR))[:,None]
sf.write('/tmp/m.wav',x,SR);subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/m.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=7','-ar',str(SR),'out/mix.wav'],check=True)
print('voice/fx/music rms during speech',[round(float(20*np.log10(np.sqrt(np.mean((z*g)[:int(9*SR)]**2)))),1) for z,g in((vo,1),(fx,.55),(mu*duck,.42))])
