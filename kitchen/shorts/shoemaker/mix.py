# sound: voices + music + real physical sounds only. python mix.py -> $P/smm/mix.wav nomusic.wav
import json,os,re,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
P=os.environ['P'];H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../sfx/bank/';SR=48000;O=P+'/smm';os.makedirs(O,exist_ok=True)
J=json.loads(subprocess.run(['node',H+'/tl.js'],capture_output=True,text=True,check=True).stdout);AT=J['AT'];SH=J['SH'];SAY=J['SAY'];DUR=J['end'];N=int(round(DUR*SR))
OC=dict(e1=(15.18,17.95),e2=(18.14,18.95),e3=(19.3,20.94),e4=(20.98,22.02),e5=(22.1,23.55),e6=(23.9,25.4),i1=(25.95,28.28),i2=(28.3,29.97),i3=(30.0,31.0),i4=(31.15,31.88),i5=(31.75,33.05),i6=(33.4,34.12),i7=(34.12,35.0));LEN={s[0]:s[1] for s in SH}
def T(x):
    # 'c4+.5' = half a second into shot c4.  'e6@24.84' = a moment on the own clock of the office and the square
    if '@' in x:a,b=x.split('@');p,q=OC[a];return AT[a]+(float(b)-p)/(q-p)*LEN[a]
    a,_,b=x.partition('+');w,s=J['WARP'].get(a,(0,1));u=(float(b)-w)/s if b and float(b) else 0;L=J['RET'].get(a)
    if L and u>L[-1][1]:u+=L[-1][0]-L[-1][1]
    elif L:u=float(np.interp(u,[q[1] for q in L],[q[0] for q in L]))
    return AT[a]+u
FX='''a1+.02 f_foley-fabric-slide .4;a1+.16 g_impactWood_heavy_001 1;a1+.16 f_impact-deep-firm .4;a1+.17 g_handleCoins .4;a1+.19 g_impactTin_medium_001 .35;a1+.3 g_porcelain-2 .2 .4;a1+.52 g_handleCoins .2;a1+.72 g_handleCoins .12
a3+.08 g_impactWood_heavy_002 1;a3+.08 f_impact-deep-firm .6;a4+.34 g_cloth1 .6;a4+.48 g_impactSoft_medium_001 .35;a5+.5 g_impactWood_medium_001 1;a5+.5 f_impact-deep-firm .45
b1+.3 g_cloth2 .35;b1+.85 g_cloth1 .35;b1+1.3 g_cloth3 .35;b2+.1 f_props-shop-bell .25 .9;b2+2.06 g_cloth1 .6;b2+2.18 g_impactSoft_medium_001 .3;b4+.02 g_cloth2 .7;b4+.05 g_handleSmallLeather .4
c1+.52 g_impactSoft_heavy_001 1;c1+.54 g_impactSoft_heavy_002 .7;c1+.57 g_cloth1 .6;c1+.97 g_impactSoft_medium_001 .5
c4+.5 g_cloth1 .5;c4+.9 g_cloth4 .5;c4+1.1 g_cloth3 .5;c4+1.34 g_cloth2 .5;c4+1.5 g_impactSoft_medium_000 .6;c4+1.7 g_impactSoft_medium_001 .7;c4+1.86 g_impactSoft_heavy_003 .8;c4+2.02 g_impactSoft_heavy_002 .9;c4+2.17 g_impactSoft_heavy_001 1;c4+2.17 f_impact-deep-soft .8
d3+.44 g_cloth2 .5;d3+1.74 g_impactSoft_medium_001 .4;d3+2.14 g_porcelain-2 .55 .4
e1@15.3 g_cloth3 .3;e1@16.45 g_cloth2 .3;e3@19.7 g_cloth1 .5;e5@22.78 g_cloth3 .4;e6@24.84 g_impactWood_medium_000 1;e6@24.84 f_impact-deep-soft .7;e6@25.24 g_impactSoft_medium_001 .35
f1+.05 f_mechanical-latch-heavy .6;f1+.16 g_creak1 .3 .4;f1+.5 g_handleCoins .5;f1+.8 g_impactSoft_medium_001 .5;f1+1.2 g_handleCoins .5;f3+.04 g_cloth2 .4;f4+.08 f_foley-paper-slide .7;f4+.62 f_foley-paper-touch .6;f5+.2 g_handleCoins .4;f5+.6 g_handleCoins .4;f5+1.02 g_handleCoins .6;f5+.98 f_foley-paper-slide .6 .3;f5+1.28 f_foley-wood-slide .35 .25
h1+.02 f_foley-paper-touch .4
i2@29.5 g_impactTin_medium_002 .35;i2@29.51 g_dropLeather .6;i3@30.07 g_impactSoft_heavy_001 .9;i3@30.1 g_impactSoft_heavy_002 .6;i3@30.32 g_cloth1 .7;i5@32.14 g_impactSoft_heavy_001 1;i5@32.14 f_impact-deep-soft .9;i5@32.16 g_impactSoft_heavy_003 .8;i6@33.9 g_dog-1 1 .5
b5+.2 f_foley-fabric-slide .2 .2;g2+1.84 g_cloth1 .5;g2+1.4 g_handleCoins .2;g2+2.1 g_cloth2 .3;g2+2.3 g_handleCoins .2;g2+2.5 g_dog-1 .9 .2;g2+2.7 g_dog-1 1 .3;g2+2.88 g_cloth1 .4
h2+.1 f_foley-paper-slide .5 .3;h2+.2 g_impactSoft_heavy_001 .8;h2+.56 g_cloth2 .5;h2+.94 g_impactTin_medium_002 .4;h2+1.12 g_cloth1 .7;h2+1.2 g_impactSoft_heavy_002 .7;h3+.09 f_foley-paper-slide .5 .25;h3+.29 f_foley-paper-slide .5 .25;h5+.86 g_impactWood_heavy_001 1;h5+.86 f_impact-deep-firm .6;h4+.1 f_foley-paper-touch .5
i8+.1 g_cloth2 .5;i8+.63 g_metalClick .5;i8+.9 g_metalClick .5;i8+.93 g_ding-1 .35;i7@34.2 g_cloth1 .8;i7@34.22 g_cloth2 .7;i7@34.38 g_impactSoft_heavy_001 1;i7@34.4 g_impactSoft_heavy_002 .8'''.replace('\n',';')
sf2=lambda s,a,b,d,g,n:''.join(f';{s}+{x:.3f} {n}{i%3} {g}' for i,x in enumerate(np.arange(a,b,d)))
fc,im='g_footstep_concrete_00','g_impactSoft_medium_00'
FX+=sf2('b1',.05,1.6,.24,.35,fc)+sf2('b2',.95,1.7,.2,.25,fc)+sf2('d2',.03,1.0,.13,.5,im)+sf2('d2',.03,1.0,.26,.35,fc)+sf2('e3',.02,.33,.15,.35,'g_footstep_wood_00')+sf2('f5',1.3,2.1,.22,.3,'g_footstep_wood_00')+sf2('g2',.05,.55,.2,.3,fc)+sf2('g2',1.3,2.9,.22,.2,fc)+sf2('i8',.03,1.58,.27,.6,im)+sf2('i1',.03,2.0,.27,.5,im)+sf2('i2',.05,1.3,.27,.35,im)
# music: Investigations under talking, Marty carries the story, nothing under the punchlines
MU='Investigations a1+0 a4+.02 0 .7;Marty_Gots_a_Plan a5+.5 b5+.1 0 1;Investigations c1+0 c4+.95 20 .7;Marty_Gots_a_Plan c5+1.4 d3+.45 24 1;Investigations e1+0 e3+.1 20 .65;Marty_Gots_a_Plan f1+0 f2+.05 40 .95;Marty_Gots_a_Plan f5+.1 g2+.62 48 .95;Marty_Gots_a_Plan h1+0 h2+.9 60 1;Marty_Gots_a_Plan h3+0 i3+.0 66 1;Marty_Gots_a_Plan i8+0 i8+1.6 0 1.25'
C={}
def S(n):
    if n not in C:
        x,r=sf.read(B+n+'.wav');x=x.mean(1) if x.ndim>1 else x;g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g) if r!=SR else x;C[n]=x/max(1e-6,np.abs(x).max())*.5
    return C[n]
V,M,A=np.zeros(N),np.zeros(N),np.zeros(N);d=np.ones(N)
for q in FX.split(';'):
    t,n,g,*m=q.split();x=S(n)[:int(float(m[0])*SR) if m else None].copy();f=min(len(x),2400);x[-f:]*=np.linspace(1,0,f);t=T(t)
    if t is None or t>=DUR:continue
    i=int(t*SR);x=x[:N-i];A[i:i+len(x)]+=x*float(g)*.6
for q in MU.split(';'):
    n,a,b,o,g=q.split();a,b,g=T(a),T(b),float(g);r=subprocess.run(['ffmpeg','-v','error','-stream_loop','2','-ss',o,'-t',str(b-a+4),'-i',f'{P}/mus_{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.float32).astype(float);x=x[int(np.argmax(np.abs(x)>.02)):][:int((b-a)*SR)];x=x*.055*g/np.sqrt((x**2).mean());f=int(.18*SR);e=int(.02*SR);x[:e]*=np.linspace(0,1,e);x[-f:]*=np.linspace(1,0,f);i=int(a*SR);x=x[:N-i];M[i:i+len(x)]+=x
for l,a in SAY:
    x,r=sf.read(f"{P}/smv/{l}.wav");g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);q=np.abs(x);x=np.tanh(x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()))*1.4)/1.4*(1.2 if l in('p1','p2') else 1);
    if l=='s7':
        y=np.zeros(int(len(x)*1.3)+4000)
        for k,o,g in((1,0,1),(.88,500,.7),(1.13,900,.6),(.8,1300,.6)):z_=np.interp(np.arange(0,len(x)-1,k),np.arange(len(x)),x);y[o:o+len(z_)]+=z_*g
        x=np.tanh(y*.75)
    i=int(float(a)*SR);x=x[:N-i];V[i:i+len(x)]+=x;d[max(0,i-2400):i+len(x)]=.5
rg=np.random.default_rng(3).normal(size=N);air=np.convolve(rg,np.ones(90)/90,'same')*.006;A+=air
z=9600;c=np.cumsum(np.pad(d,(z//2,z//2),'edge'));d=((c[z:]-c[:-z])/z)[:N];M*=d;A*=.4+.6*d
for n,x in(('mix',V+M+A),('nomusic',V+A)):sf.write(f'{O}/{n}.wav',np.tanh(x*2.9)*.84,SR)
print('sound ok',DUR)
