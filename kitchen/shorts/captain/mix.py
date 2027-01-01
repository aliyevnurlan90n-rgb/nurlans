# sound of the Fake Captain short: voices, music, effects, two mixes. Times are film times; the picture holds .5 s on the door first
import json,os,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
P=os.environ['P'];H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../sfx/bank/';SR=48000;DUR=59.7;N=int(DUR*SR);O=P+'/capm';os.makedirs(O,exist_ok=True)
Z=lambda t:t+.5 if t>=.9 else t
FX='''.02 g_eat-1 .6 .38;.4 m_explosion_034 .8;.42 g_impactPlank_medium_001 1;.44 f_impact-heavy-hard .9;.5 g_impactWood_heavy_001 .8;.52 f_whoosh-fast-hard .7;.66 g_reload-1 .5;.72 g_impactWood_heavy_002 .5
.93 f_impact-deep-firm .5;1.15 f_whoosh-fast-medium .7;1.16 g_pop-2 .6;1.3 f_foley-paper-slide .4;2.5 f_whoosh-fast-soft .3;3.18 g_impactSoft_heavy_001 .7;3.2 g_spring-1 .35;3.95 g_drip-1 .5;4.05 g_drip-2 .5;5.3 g_crickets-1 .25 .38
5.7 g_camera-1 .8;5.72 f_bass-sub-drop-medium .5;6.5 f_cinematic-slam-big .6;7.1 g_pop-3 .9;7.12 f_whoosh-fast-soft .5;8.45 g_footstep_wood_001 .2
9.75 g_cloth1 .7;9.76 g_pop-1 .7;10.55 g_cloth2 .8;10.56 g_impactSoft_medium_001 .5;10.8 g_bird-1 .25 .6;11.2 g_pop-2 .6;11.5 g_bird-2 .25 .7
12.75 g_chime-1 .5;12.8 f_whoosh-slow-soft .4;14.0 f_whoosh-fast-hard .7;14.05 f_impact-deep-firm .6;14.1 g_trumpet-1 .45 1.1;14.5 g_ding-1 .4;14.55 g_spring-2 .3
14.95 g_impactSoft_heavy_001 .5;15.1 f_whoosh-medium-medium .5;15.3 g_dog-1 .6 .5;15.95 g_impactWood_heavy_001 .5;18.5 g_impactWood_heavy_002 .7;18.55 g_reload-1 .5
20.6 g_impactSoft_medium_001 .4;21.45 g_gasp-1 .5 .5;21.62 f_whoosh-fast-soft .5;21.8 g_impactSoft_heavy_001 .7;21.9 g_impactSoft_heavy_001 .5;22.1 g_squish-1 .5;22.45 g_pop-1 .5;22.55 g_pop-2 .5;24.72 g_creak1 .5
27.07 g_reload-1 .5;27.1 f_impact-medium-firm .5;29.5 g_crickets-1 .3 .4;30.6 g_pop-3 .6;31.4 f_whoosh-medium-medium .6;31.45 g_eat-2 .6 .8;32.3 g_handleCoins .7;32.8 g_handleCoins2 .7;33.3 g_handleCoins .7;33.7 g_cash-1 .6
35.6 g_crickets-1 .25 .35;36.95 f_foley-paper-slide .7;37.35 g_pop-1 .6;38.1 f_writing-pen-write .9 .7;39.15 f_impact-medium-hard .7;40.5 g_impactWood_heavy_001 .7;40.53 g_impactWood_heavy_002 .6;42.4 g_clock_tick-1 .5 2.4;42.95 f_whoosh-slow-soft .5
45.4 g_drink-1 .6 .5;45.95 f_whoosh-fast-hard .6;46.05 g_slap-1 .5;46.1 g_dishes-1 .5;46.85 g_foley .0;46.9 f_foley-paper-slide .5;48.35 f_foley-paper-touch .7;48.5 g_drumroll-1 .6 .7;49.2 f_celebration-confetti .4;49.22 g_laugh-1 1 1.8;49.5 g_laugh-2 .8 1.5
51.6 f_whoosh-medium-hard .5;52.35 f_cinematic-slam-big .9;52.36 f_impact-heavy-hard .7;52.9 g_ding-2 .4;54.75 g_cloth1 .7;54.76 g_pop-1 .7;56.0 g_impactSoft_medium_001 .6;56.05 g_pop-2 .8;56.95 g_impactWood_heavy_001 .7;57.1 g_dog-1 .7 .5;58.5 g_dog-2 .5 .5'''.replace('\n',';')
st=lambda a,b,d,g,n='g_impactSoft_heavy_001':';'+';'.join(f'{x:.2f} {n} {g}' for x in np.arange(a,b,d))
FX+=st(7.35,8.4,.11,.35,'g_dropLeather')+st(8.8,9.9,.37,.25,'g_footstep_concrete_001')+st(16.4,17.7,.33,.5)+st(19.15,20.5,.33,.5)+st(19.25,20.6,.33,.35)+st(25.1,26.9,.2,.35)+st(31.45,32.2,.22,.4)+st(41.45,42.3,.24,.25,'g_footstep_wood_001')+st(42.95,43.7,.12,.35,'g_footstep_wood_002')+st(57.2,59.1,.31,.5)
MU='Marty_Gots_a_Plan -1 .42 0;Hall_of_the_Mountain_King .9 3.5 126;Investigations 3.9 5.68 0;Marty_Gots_a_Plan 7.15 12.6 0;Heroic_Age 13.95 16.2 10;Five_Armies 16.3 19 70;Marty_Gots_a_Plan 19.1 23.2 40;Investigations 23.3 24.9 20;Hall_of_the_Mountain_King 25.1 28.5 126;Investigations 29.5 31.3 30;Marty_Gots_a_Plan 31.4 35.5 64;Marty_Gots_a_Plan 36.9 42.2 0;Investigations 42.4 45.1 40;Marty_Gots_a_Plan 45.25 45.95 20;Investigations 46.9 48.5 0;Heroic_Age 51.1 53.6 10;Investigations 53.75 55.9 30;Marty_Gots_a_Plan 56.5 59.2 40'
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
    x=S(n)[:int(float(m[0])*SR) if m else None].copy();f=min(len(x),2400);x[-f:]*=np.linspace(1,0,f);i=int(Z(float(t))*SR);x=x[:N-i];A[i:i+len(x)]+=x*float(g)*.6
for q in MU.split(';'):
    n,a,b,o=q.split();a,b=max(0,Z(float(a))),Z(float(b));r=subprocess.run(['ffmpeg','-v','error','-stream_loop','2','-ss',o,'-t',str(b-a+4),'-i',f'{P}/mus_{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.float32).astype(float);x=x[int(np.argmax(np.abs(x)>.02)):][:int((b-a)*SR)];x=x*.055/np.sqrt((x**2).mean());f=int(.1*SR);e=int(.02*SR) if a==0 else f;x[:e]*=np.linspace(0,1,e);x[-f:]*=np.linspace(1,0,f);i=int(a*SR);x=x[:N-i];M[i:i+len(x)]+=x
for l in L:
    x,r=sf.read(f"{P}/capv/1_{l['id']}.wav");g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);q=np.abs(x);x=np.tanh(x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()))*1.4)/1.4;i=int(Z(l['a'])*SR);x=x[:N-i];V[i:i+len(x)]+=x;d[max(0,i-2400):i+len(x)]=.5
z=9600;c=np.cumsum(np.pad(d,(z//2,z//2),'edge'));d=((c[z:]-c[:-z])/z)[:N];M*=d;A*=.6+.4*d
for n,x in(('mix',V+M+A),('nomusic',V+A)):sf.write(f'{O}/{n}.wav',np.tanh(x*2.9)*.84,SR)
r=np.array([np.sqrt((M[i:i+4800]**2).mean()) for i in range(0,N,4800)]);print('ok; no music (out s):',[round(i/10,1) for i in range(len(r)) if r[i]<.002])
