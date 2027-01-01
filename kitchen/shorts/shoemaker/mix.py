# sound: voices + music + real physical sounds only. python mix.py -> $P/smm/mix.wav nomusic.wav
import json,os,re,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
P=os.environ['P'];H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../sfx/bank/';SR=48000;O=P+'/smm';os.makedirs(O,exist_ok=True)
F=open(H+'/film.js').read();LN=json.loads(open(H+'/lines.js').read()[9:-1]);SAY=re.findall(r"\['(\w+)',([\d.]+)\]",re.search(r'SAY=\[(.*?)\];',F)[1]);DUR=float(re.search(r'end:([\d.]+)',F)[1]);N=int(DUR*SR)
FX='''.28 f_foley-fabric-slide .4;.45 g_impactWood_heavy_001 1;.45 f_impact-deep-firm .6;.47 g_handleCoins .8;.49 g_impactTin_medium_001 .35
3.5 f_foley-fabric-touch .4;3.93 g_impactWood_heavy_002 1;3.93 f_impact-deep-firm .7;3.96 g_porcelain-2 .5 .4;5.84 g_cloth1 .6;5.97 g_impactSoft_medium_001 .35
7.56 g_impactWood_medium_001 .75;8.16 g_impactWood_medium_002 .75;8.76 g_impactWood_medium_001 .75;9.69 g_impactWood_medium_003 .75
10.9 g_cloth2 .4;11.26 g_cloth1 .4;12.12 f_props-shop-bell .35 .9;12.84 g_cloth1 .55;15.3 g_cloth3 .3;16.45 g_cloth2 .3
18.0 g_clock_tick-1 .35 1.1;19.68 g_cloth1 .55;19.84 g_impactSoft_medium_001 .35;20.85 g_cloth2 .3;22.14 g_cloth3 .35;24.05 g_cloth4 .3;24.45 g_cloth2 .3;24.84 g_impactWood_medium_000 1;24.84 f_impact-deep-soft .7;24.97 f_foley-wood-slide .45 .6
26.05 g_cloth1 .35;29.0 g_handleSmallLeather .4;29.5 g_impactTin_medium_002 .3;29.51 g_dropLeather .5;30.07 g_impactSoft_heavy_001 .9;30.1 g_impactSoft_heavy_002 .6;30.32 g_cloth1 .7;30.35 g_cloth2 .5;32.08 g_impactSoft_heavy_001 1;32.1 f_impact-deep-soft .8;32.11 g_impactSoft_heavy_003 .8;33.9 g_dog-1 .9 .5;26.6 g_bird-1 .12 .6;32.75 g_bird-2 .15 .6'''.replace('\n',';')
st=lambda a,b,d,g,n:''.join(f';{x:.3f} {n}{"012"[i%3]} {g}' for i,x in enumerate(np.arange(a,b,d)))
FX+=st(10.66,12.08,.164,.35,'g_footstep_concrete_00')+st(12.16,12.6,.15,.3,'g_footstep_wood_00')+st(19.2,19.72,.15,.35,'g_footstep_wood_00')+st(25.8,30.0,.258,.5,'g_impactSoft_medium_00')+st(25.82,30.0,.258,.3,'g_footstep_concrete_00')
MU='Investigations 0 5.0 0 .75;Marty_Gots_a_Plan 7.15 15.1 0 1;Investigations 15.15 21.1 20 .7;Marty_Gots_a_Plan 24.95 31.15 40 1;Marty_Gots_a_Plan 32.1 34.5 48 .9'
C={}
def S(n):
    if n not in C:
        x,r=sf.read(B+n+'.wav');x=x.mean(1) if x.ndim>1 else x;g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g) if r!=SR else x;C[n]=x/max(1e-6,np.abs(x).max())*.5
    return C[n]
V,M,A=np.zeros(N),np.zeros(N),np.zeros(N);d=np.ones(N)
for q in FX.split(';'):
    t,n,g,*m=q.split();x=S(n)[:int(float(m[0])*SR) if m else None].copy();f=min(len(x),2400);x[-f:]*=np.linspace(1,0,f);i=int(float(t)*SR);x=x[:N-i];A[i:i+len(x)]+=x*float(g)*.6
for q in MU.split(';'):
    n,a,b,o,g=q.split();a,b,g=float(a),float(b),float(g);r=subprocess.run(['ffmpeg','-v','error','-stream_loop','2','-ss',o,'-t',str(b-a+4),'-i',f'{P}/mus_{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.float32).astype(float);x=x[int(np.argmax(np.abs(x)>.02)):][:int((b-a)*SR)];x=x*.055*g/np.sqrt((x**2).mean());f=int(.18*SR);e=int(.02*SR);x[:e]*=np.linspace(0,1,e);x[-f:]*=np.linspace(1,0,f);i=int(a*SR);x=x[:N-i];M[i:i+len(x)]+=x
for l,a in SAY:
    x,r=sf.read(f"{P}/smv/{l}.wav");g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);q=np.abs(x);x=np.tanh(x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()))*1.4)/1.4*(1.2 if l=='p2' else 1);i=int(float(a)*SR);x=x[:N-i];V[i:i+len(x)]+=x;d[max(0,i-2400):i+len(x)]=.5
z=9600;c=np.cumsum(np.pad(d,(z//2,z//2),'edge'));d=((c[z:]-c[:-z])/z)[:N];M*=d;A*=.65+.35*d
for n,x in(('mix',V+M+A),('nomusic',V+A)):sf.write(f'{O}/{n}.wav',np.tanh(x*2.9)*.84,SR)
print('sound ok',DUR)
