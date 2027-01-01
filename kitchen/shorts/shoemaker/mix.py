# sound: voices + music + real physical sounds only. python mix.py -> $P/smm/mix.wav nomusic.wav
import json,os,re,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
P=os.environ['P'];H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../sfx/bank/';SR=48000;O=P+'/smm';os.makedirs(O,exist_ok=True)
J=json.loads(subprocess.run(['node',H+'/tl.js'],capture_output=True,text=True,check=True).stdout);AT=J['AT'];SH=J['SH'];SAY=J['SAY'];DUR=J['end'];N=int(round(DUR*SR))
def T(x):
    # 'h2+.5' = inside a shot. A bare number = the own clock of the old scenes
    if x[0].isalpha():a,_,b=x.partition('+');return AT[a]+float(b or 0)
    v=float(x)
    for s in SH:
        if len(s)>2 and s[2]-.07<=v<=s[3]+.09:return AT[s[0]]+(v-s[2])/(s[3]-s[2])*s[1]
    return None
FX='''.28 f_foley-fabric-slide .4;.45 g_impactWood_heavy_001 1;.45 f_impact-deep-firm .6;.47 g_handleCoins .8;.49 g_impactTin_medium_001 .35
3.5 f_foley-fabric-touch .4;3.93 g_impactWood_heavy_002 1;3.93 f_impact-deep-firm .7;3.96 g_porcelain-2 .5 .4;5.84 g_cloth1 .6;5.97 g_impactSoft_medium_001 .35
7.56 g_impactWood_medium_001 .75;8.16 g_impactWood_medium_002 .75;8.76 g_impactWood_medium_001 .75;9.69 g_impactWood_medium_003 .75
10.9 g_cloth2 .4;11.26 g_cloth1 .4;12.12 f_props-shop-bell .35 .9;12.84 g_cloth1 .55
g2+.12 g_cloth1 .6;g2+.18 g_impactSoft_heavy_001 .5
g3+.55 g_impactSoft_heavy_001 1;g3+.57 g_impactSoft_heavy_002 .7;g3+.6 g_cloth1 .6;g3+.98 g_impactSoft_medium_001 .5
h1+.68 g_cloth2 .6;h1+.72 g_impactSoft_heavy_002 .7;h1+1.1 g_impactSoft_medium_001 .6;h2+.85 g_cloth1 .6;h2+.9 f_foley-fabric-slide .4;h2+2.02 g_impactSoft_heavy_001 1;h2+2.02 f_impact-deep-soft .8
i3+1.18 g_cloth2 .5;i3+2.28 g_porcelain-2 .7 .5;i3+2.28 g_impactSoft_medium_001 .6
15.3 g_cloth3 .3;16.45 g_cloth2 .3;18.25 g_clock_tick-1 .35 .7;19.68 g_cloth1 .55;22.14 g_cloth3 .35;24.05 g_cloth4 .3;24.45 g_cloth2 .3;24.84 g_impactWood_medium_000 1;24.84 f_impact-deep-soft .7;24.97 f_foley-wood-slide .45 .6
j1+.6 g_cloth1 .4;j3+.06 g_cloth2 .4;j4+.12 f_foley-fabric-touch .5;j4+.7 f_foley-fabric-slide .4;j5+.2 g_handleCoins .6;j5+.75 g_handleCoins .5;j5+1.4 f_foley-wood-slide .5 .4;j5+1.35 g_handleCoins .4
k2+.5 g_handleCoins .35;k2+1.2 g_handleCoins .3;k3+.3 g_handleCoins .25;k3+.9 g_handleCoins .2
l1+.52 f_foley-fabric-slide .6;l1+.9 g_impactSoft_heavy_001 .7;l2+.15 f_foley-fabric-slide .5 .25;l2+.45 f_foley-fabric-slide .5 .25;l2+.86 g_impactWood_heavy_001 1;l2+.86 f_impact-deep-firm .7;l3+.05 f_foley-wood-slide .4 .6;l3+.25 g_cloth1 .5;l3+.3 g_bird-1 .15 .5
26.05 g_cloth1 .35;29.0 g_handleSmallLeather .4;29.5 g_impactTin_medium_002 .3;29.51 g_dropLeather .5;30.07 g_impactSoft_heavy_001 .9;30.1 g_impactSoft_heavy_002 .6;30.32 g_cloth1 .7;32.08 g_impactSoft_heavy_001 1;32.1 f_impact-deep-soft .8;32.11 g_impactSoft_heavy_003 .8;33.9 g_dog-1 .9 .5;32.75 g_bird-2 .15 .6'''.replace('\n',';')
st=lambda a,b,d,g,n:''.join(f';{x:.3f} {n}{"012"[i%3]} {g}' for i,x in enumerate(np.arange(a,b,d)))
sf2=lambda s,a,b,d,g,n:''.join(f';{s}+{x:.3f} {n}{i%3} {g}' for i,x in enumerate(np.arange(a,b,d)))
FX+=st(10.66,12.08,.164,.35,'g_footstep_concrete_00')+st(12.16,12.6,.15,.3,'g_footstep_wood_00')+st(19.2,19.72,.15,.35,'g_footstep_wood_00')+st(25.8,30.0,.258,.5,'g_impactSoft_medium_00')+st(25.82,30.0,.258,.3,'g_footstep_concrete_00')
FX+=sf2('g1',.05,1.25,.22,.3,'g_footstep_concrete_00')+sf2('h4',.05,1.3,.2,.5,'g_impactSoft_medium_00')+sf2('i2',.05,1.45,.2,.45,'g_impactSoft_medium_00')+sf2('j5',.1,1.8,.24,.35,'g_footstep_wood_00')+sf2('k2',.3,2.0,.3,.2,'g_footstep_concrete_00')+sf2('l3',.1,.9,.25,.35,'g_footstep_concrete_00')+''.join(f';i1+{x:.2f} g_impactTin_medium_00{i%3} .22' for i,x in enumerate(np.arange(.1,1.4,.16)))
# music: Marty carries the story, Investigations sits under the talking, silence for the punchlines
MU='Investigations a+0 a3+.05 0 .75;Marty_Gots_a_Plan b+0 g3+.25 0 1;Marty_Gots_a_Plan g4+0 h1+0 16 .8;Investigations h1+.55 h3+.1 20 .75;Marty_Gots_a_Plan h4+0 i3+1.2 24 1;Investigations e+0 e4+.1 20 .7;Marty_Gots_a_Plan j1+0 j2+.05 40 .95;Investigations j2+.6 j5+0 4 .7;Marty_Gots_a_Plan j5+.1 k3+.05 48 1;Marty_Gots_a_Plan l1+0 f4+0 60 1;Marty_Gots_a_Plan f5+.15 f6+.55 48 .9'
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
    x,r=sf.read(f"{P}/smv/{l}.wav");g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);q=np.abs(x);x=np.tanh(x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()))*1.4)/1.4*(1.2 if l=='p2' else 1);i=int(float(a)*SR);x=x[:N-i];V[i:i+len(x)]+=x;d[max(0,i-2400):i+len(x)]=.5
z=9600;c=np.cumsum(np.pad(d,(z//2,z//2),'edge'));d=((c[z:]-c[:-z])/z)[:N];M*=d;A*=.65+.35*d
for n,x in(('mix',V+M+A),('nomusic',V+A)):sf.write(f'{O}/{n}.wav',np.tanh(x*2.9)*.84,SR)
print('sound ok',DUR)
