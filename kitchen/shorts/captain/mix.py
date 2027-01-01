# sound of the Fake Captain short: voices, music, effects, two mixes. Effect times = scene letter + seconds (scenes.js)
import json,os,re,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
P=os.environ['P'];H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../sfx/bank/';SR=48000
SC={k:float(v) for k,v in re.findall(r'(\w+):([\d.]+)',open(H+'/scenes.js').read().split('{')[1])};DUR=SC['end'];N=int(DUR*SR);O=P+'/capm';os.makedirs(O,exist_ok=True)
Z=lambda q:SC[q[0]]+float(q[1:]) if q[0].isalpha() else float(q)
FX='''A.3 g_impactWood_heavy_001 1;A.3 f_impact-deep-firm .5;A.72 g_creak1 .6 .25;A.74 f_whoosh-fast-medium .6;A.97 f_impact-heavy-hard 1;A.97 g_impactPlank_medium_001 .9;A.98 f_boom-hit-strong .6;A1.0 g_impactWood_heavy_002 .7
C.05 f_impact-deep-firm .5;C.16 f_whoosh-fast-hard .7;C.17 g_pop-2 .6;D1.08 f_whoosh-fast-soft .4;D1.38 g_impactSoft_heavy_001 .7;D1.4 g_spring-1 .3;E.48 g_footstep_wood_001 .0;E.7 g_drip-1 .5;E1.9 g_crickets-1 .3 .2
F0 g_camera-1 .8;F.02 f_bass-sub-drop-medium .5;F.6 f_cinematic-slam-big .6;F1.4 f_whoosh-fast-soft .6;F1.46 g_pop-3 .8;G.95 g_impactSoft_heavy_001 .8;G.96 g_dropLeather .7;G.97 g_spring-2 .2
H1.3 g_cloth1 .7;H1.31 g_pop-1 .6;H2.25 g_cloth2 .8;H2.26 g_impactSoft_medium_001 .5;H2.65 g_bird-1 .25 .4;H3.05 g_pop-2 .5;H3.2 g_bird-2 .25 .5
I.5 g_chime-1 .5;I1.7 f_whoosh-fast-soft .5;J0 g_pop-3 .8;J.05 g_trumpet-1 .45 .8;J.45 g_ding-1 .4
K.16 g_gasp-1 .4 .3;K.36 g_cloth1 .6;K.45 f_whoosh-fast-soft .3;K.85 g_dog-1 .5 .5;L1.15 g_impactSoft_heavy_001 .6;L2.1 g_impactWood_heavy_002 .6;L2.14 g_reload-1 .4
M.95 g_impactSoft_medium_001 .5;M1.08 g_impactSoft_medium_001 .5;M1.25 g_cloth1 .3;M1.95 g_pop-1 .5;M2.08 g_pop-2 .5;M2.5 f_whoosh-fast-soft .3;M2.63 f_whoosh-fast-soft .3;M2.8 f_whoosh-fast-soft .3;M2.93 f_whoosh-fast-soft .3;N1.45 g_creak1 .5
P.14 g_reload-1 .5;P.1 f_impact-medium-firm .4;R1.24 g_pop-3 .6;S0 f_whoosh-medium-medium .4;T.1 g_handleCoins .7;T.6 g_handleCoins2 .7;T1.1 g_handleCoins .7;T1.55 g_cash-1 .5
U1.3 g_crickets-1 .3 .4;V0 f_foley-paper-slide .7;V.4 g_pop-1 .5;V1.05 f_writing-pen-write .9 .75;V2.37 f_impact-medium-hard .7;W1.16 g_impactWood_heavy_001 .6;W1.2 g_impactWood_heavy_002 .6;X0 g_clock_tick-1 .5 3
Y.2 g_drink-1 .6 .4;Y.82 f_whoosh-fast-medium .6;Y.9 g_slap-1 .4;Y.92 g_dishes-1 .4;Z0 f_foley-paper-slide .5;Z1.2 f_foley-paper-touch .7;Z1.5 g_drumroll-1 .6 .65;Z2.2 f_foley-paper-slide .6;Z2.22 g_laugh-1 1 1.6;Z2.5 g_laugh-2 .7 1.3
a1.12 f_whoosh-fast-medium .5;a1.28 f_cinematic-slam-big .9;a1.29 f_impact-heavy-hard .7;a1.75 g_ding-2 .4;b.8 g_cloth1 .7;b.81 g_pop-1 .7;d.6 g_impactSoft_medium_001 .6;d.63 g_pop-2 .7;d1.5 g_cloth1 .4;d2.0 g_dog-1 .7 .5;d2.9 g_dog-2 .4 .5'''.replace('\n',';')
st=lambda s,a,b,d,g,n='g_impactSoft_heavy_001':';'+';'.join(f'{SC[s]+x:.2f} {n} {g}' for x in np.arange(a,b,d))
W=np.pi/10
FX+=st('G',.3,.95,.11,.3,'g_dropLeather')+st('H',.65,1.15,.16,.25,'g_footstep_concrete_001')+st('H',1.65,2.1,.16,.2,'g_footstep_concrete_001')+st('L',0,1.15,W,.5)+st('M',0,.95,W*.91,.5)+st('M',.13,1.05,W*.91,.35)+st('O',0,1.7,W*.83,.35)+st('S',0,.95,W*.91,.4)+st('W',1.3,2.15,W*.67,.25,'g_footstep_wood_001')+st('X',.45,1.3,W*.67,.3,'g_footstep_wood_002')+st('d',.8,1.4,W*.91,.4)+st('d',2.4,3.3,W*.91,.45)
# the picture stays silent of music only for a beat before a joke
MU='Marty_Gots_a_Plan A0 A.3 0;Hall_of_the_Mountain_King A.98 D1.0 126;Investigations E0 E1.75 0;Marty_Gots_a_Plan G.05 H3.7 0;Heroic_Age J0 K1.5 10;Five_Armies L0 L2.95 70;Marty_Gots_a_Plan M0 M3.35 40;Investigations N0 N1.65 20;Hall_of_the_Mountain_King O0 Q1.05 126;Investigations R0 R2.1 30;Marty_Gots_a_Plan S0 U1.25 64;Marty_Gots_a_Plan V0 W2.15 0;Investigations X0 X3.0 40;Marty_Gots_a_Plan Y0 Y.85 20;Investigations Z0 Z1.5 0;Heroic_Age a0 a2.45 10;Investigations b0 b1.65 30;Marty_Gots_a_Plan d.6 d3.4 40'
C={}
def S(n):
    if not os.path.exists(B+n+'.wav'):print('NO SOUND',n);return np.zeros(99)
    if n not in C:
        x,r=sf.read(B+n+'.wav',always_2d=True);x=x.mean(1);g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);i=np.argmax(np.abs(x)>.02*np.abs(x).max());x=x[max(0,i-60):];C[n]=x/(np.abs(x).max()+1e-9)
    return C[n]
A,M,V=np.zeros(N),np.zeros(N),np.zeros(N);d=np.ones(N);s=open(H+'/tl/1.js').read();L=json.JSONDecoder().raw_decode(s[s.index('{'):])[0]['L']
for q in FX.split(';'):
    t,n,g,*m=q.split()
    if float(g)==0:continue
    x=S(n)[:int(float(m[0])*SR) if m else None].copy();f=min(len(x),2400);x[-f:]*=np.linspace(1,0,f);i=int(Z(t)*SR);x=x[:N-i];A[i:i+len(x)]+=x*float(g)*.6
for q in MU.split(';'):
    n,a,b,o=q.split();a,b=Z(a),Z(b);r=subprocess.run(['ffmpeg','-v','error','-stream_loop','2','-ss',o,'-t',str(b-a+4),'-i',f'{P}/mus_{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.float32).astype(float);x=x[int(np.argmax(np.abs(x)>.02)):][:int((b-a)*SR)];x=x*.055/np.sqrt((x**2).mean());f=int(.1*SR);e=int(.02*SR) if a==0 else f;x[:e]*=np.linspace(0,1,e);x[-f:]*=np.linspace(1,0,f);i=int(a*SR);x=x[:N-i];M[i:i+len(x)]+=x
for l in L:
    x,r=sf.read(f"{P}/capv/1_{l['id']}.wav");g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);q=np.abs(x);x=np.tanh(x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()))*1.4)/1.4;i=int(l['a']*SR);x=x[:N-i];V[i:i+len(x)]+=x;d[max(0,i-2400):i+len(x)]=.5
z=9600;c=np.cumsum(np.pad(d,(z//2,z//2),'edge'));d=((c[z:]-c[:-z])/z)[:N];M*=d;A*=.6+.4*d
for n,x in(('mix',V+M+A),('nomusic',V+A)):sf.write(f'{O}/{n}.wav',np.tanh(x*2.9)*.84,SR)
r=np.array([np.sqrt((M[i:i+4800]**2).mean()) for i in range(0,N,4800)]);print('ok; no music (out s):',[round(i/10,1) for i in range(len(r)) if r[i]<.002])
