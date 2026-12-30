# sound effects + temporary voices, no music. python mix.py out.wav <voice folder>
import re,json,sys,os,glob,numpy as np,soundfile as sf
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../sfx/bank/';SR=48000
D=float(re.search(r'"dur": ([\d.]+)',open(H+'/tl.js').read()).group(1));W=json.load(open(H+'/warp.json'));w=lambda t:float(np.interp(t,W['D'],W['R']));A=np.zeros((int(round(w(D)*SR)),))
def S(n,mx=None,rate=1.0):
    x,r=sf.read(B+n+'.wav',always_2d=True);x=x.mean(1);r=int(r*rate);g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g)
    i=np.argmax(np.abs(x)>.02*np.abs(x).max());x=x[max(0,i-60):]
    if mx:x=x[:int(mx*SR)].copy();f=min(len(x),int(.06*SR));x[-f:]*=np.linspace(1,0,f)
    return x/(np.abs(x).max()+1e-9)
def ad(t,n,g=.3,mx=None,rate=1.0):
    x=S(n,mx,rate)*g;i=int(w(t)*SR);x=x[:max(0,len(A)-i)];A[i:i+len(x)]+=x
def bed(n,a,b,g):
    a,b=w(a),w(b);x=S(n);N=int((b-a)*SR);x=np.tile(x,N//len(x)+1)[:N].copy();f=int(.15*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);i=int(a*SR);A[i:i+N]+=x*g
# operations room
ad(.27,'f_impact-heavy-hard',.75,.9);ad(.29,'g_impactWood_heavy_001',.5);ad(.36,'g_impactGlass_light_001',.12)
for i in range(4):ad(3.05+i*.09,'f_foley-fabric-touch',.10)
ad(5.6,'f_whoosh-fast-soft',.16);ad(8.0,'f_foley-paper-slide',.45);ad(8.38,'f_foley-paper-touch',.35);ad(8.72,'f_whoosh-fast-medium',.22);ad(12.88,'g_pop-2',.22)
# presents
ad(13.9,'f_whoosh-fast-medium',.25);ad(14.0,'g_ground_slam-2',.55,1.1);ad(14.35,'g_ding-1',.18,1.0)
ad(17.5,'f_whoosh-fast-hard',.3);ad(17.7,'g_impactMetal_heavy_001',.45);ad(17.72,'g_ground_slam-1',.4,.9)
bed('g_crickets-1',18.75,20.95,.09);ad(18.74,'f_mechanical-switch-heavy',.4)
for i in range(6):ad(18.99+i*.27,'g_creak1' if i%2 else 'f_foley-wood-slide',.16,.25)
bed('g_wind-1',20.98,22.6,.07);ad(21.12,'f_whoosh-fast-soft',.2);ad(22.42,'g_ding-3',.12,.6)
# the photo tears
ad(26.05,'f_foley-paper-touch',.3);ad(27.9,'m_paper-tear_163',.65,1.1);ad(28.35,'f_whoosh-slow-soft',.2)
ad(29.4,'f_whoosh-medium-hard',.35)
bed('g_clock_tick-1',30.0,32.95,.10);ad(30.3,'g_scissors-1',.35,.6);ad(32.96,'m_explosion_034',.75,1.0);ad(33.2,'g_impactGlass_light_003',.18);ad(33.25,'g_impactWood_light_001',.25)
for i in range(18):ad(33.78+i*.165*(1-.006*i),'g_clock_tick-2',.22,.12,1+.05*i)
ad(33.72,'f_whoosh-slow-hard',.45,3.1);ad(36.9,'g_bell-1',.30,1.3)
# 1901
for i in range(3):ad(37.74+i*.13,'g_handleCoins',.28,.3,1+.08*i)
for t in(38.24,38.44,38.62):ad(t,'m_pencil-write_165',.32,.17)
ad(42.45,'f_whoosh-fast-soft',.2);ad(42.52,'g_pop-1',.3);ad(42.95,'g_pop-3',.18)
bed('g_crowd-1',43.62,45.95,.06)
for t in(43.95,44.25,45.05,45.35,46.15,46.5):ad(t,'g_pop-4' if t in(43.95,45.05,46.15) else 'g_pop-2',.28)
for t in(43.62,44.85,45.95):ad(t,'g_clock_tick-3',.35,.3)
bed('g_crickets-2',45.95,47.6,.08);ad(49.2,'g_creak2',.4,.45)
ad(50.72,'f_whoosh-fast-soft',.2);ad(53.0,'g_paper-1',.4,.7)
# the pencil
ad(56.98,'f_writing-marker-draw',.35,.45)
for i in range(6):ad(57.92+i*.35,'f_writing-marker-write' if i%2 else 'f_writing-marker-draw',.36,.36)
ad(60.05,'f_mechanical-latch-light',.2);ad(61.76,'g_pop-5',.25)
for t in(.95,4.3,31.1,50.95,52.95):ad(t,'f_foley-card-slide',.22,.35)
# music by Kevin MacLeod (incompetech.com, CC BY 4.0); it stops dead for the jokes
import subprocess
def mus(n,a,b,off,g,fade=.02):
    a,b=w(a),w(b);f=f"{sys.argv[3]}/mus_{n}.mp3";r=subprocess.run(['ffmpeg','-v','error','-ss',str(off),'-t',str(b-a),'-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.float32).astype(float);x=x*(g/np.sqrt((x**2).mean()));k=int(.12*SR);x[:k]*=np.linspace(0,1,k);k=int(fade*SR);x[-k:]*=np.linspace(1,0,k);i=int(a*SR);x=x[:len(A)-i];Mu[i:i+len(x)]+=x
Mu=np.zeros_like(A)
if len(sys.argv)>3:
    if os.environ.get('MUS')=='B':
        mus('Investigations',.4,3.02,0,.055);mus('Marty_Gots_a_Plan',13.62,20.98,20,.08);mus('I_Knew_a_Guy',25.95,27.88,10,.06)
    else:
        mus('Covert_Affair',.4,3.02,20,.055);mus('Bumbly_March',13.62,18.72,20,.08);mus('Bumbly_March',25.95,27.88,28,.06)
    mus('Digya',42.45,49.15,0,.08);mus('Fast_Talkin',56.95,60.02,6,.085)
# temporary voices, all equally loud; the effects step back while somebody talks
s=open(H+'/tl.js').read();Vo=np.zeros_like(A);dk=np.ones_like(A)
for l in json.loads(s[len('const TL='):s.index(';window.MO')])['L']:
    x,r=sf.read(f"{sys.argv[2]}/{l['id']}.wav");x=resample_poly(x,2,1) if r==24000 else x;q=np.abs(x);x=x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()));x=np.tanh(x*1.4)/1.4*(1.2 if l['id'] in('g1','g2') else 1);i=int(w(l['a'])*SR);x=x[:len(A)-i];Vo[i:i+len(x)]+=x;dk[max(0,i-2400):i+len(x)+2400]=.5
k=2400;dk=np.convolve(dk,np.ones(k)/k,'same');A=A*dk*.8+Vo+Mu*np.where(dk<1,.35+(dk-.5)*1.3,1)
A=np.tanh(A*1.1)/1.1;A*=.8/max(.8,np.abs(A).max());sf.write(sys.argv[1],np.stack([A,A],1),SR)
