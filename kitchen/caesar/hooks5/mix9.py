# sound of the five test openings: voices, music and effects as separate files + both mixes
import json,os,re,subprocess,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
P=os.environ['P'];H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../sfx/bank/';SR=48000;N=int(69.2*SR);O=P+'/h5a';os.makedirs(O,exist_ok=True)
FX={1:'''0.1 g_clothBelt .2;2.9 g_footstep_wood_001 .3;3.2 g_footstep_wood_002 .3;6.3 f_impact-heavy-hard .5;10.1 g_magic-2 .2;10.2 g_sting-1 .35;12 m_explosion_034 .7;12.2 g_wood_chop-2 .4;12.3 g_crowd-1 .3 4;17.3 f_foley-wood-touch .3;17.4 g_applause-1 .4 1.9;17.4 g_crowd-1 .3 1.9;19.4 g_scream-1 .35 1.2;19.4 g_gasp-1 .4;20.8 g_applause-1 .4 1.4;25 g_impactSoft_heavy_001 .5;27.05 f_whoosh-slow-hard .4;29.2 g_impactBell_heavy_001 .5;29.5 f_impact-medium-hard .4;32 g_scream-1 .4 1.6;32 g_crowd-1 .4 2.3;37 g_crowd-1 .1 6;44.1 f_cinematic-slam-big .6;45.3 g_impactBell_heavy_002 .5;45.8 f_whoosh-fast-hard .4;48.8 f_zip-in-medium .3;53.6 g_magic-3 .25''',
2:'''0 g_drum-1 .5;0.7 g_drum-1 .5;1.4 g_drum-1 .5;2.1 g_drum-1 .5;.4 m_explosion_033 .4;2 m_explosion_034 .4;3.6 m_explosion_035 .4;0 g_crowd-1 .3 4.9;5 f_whoosh-fast-hard .4;9.5 g_impactMetal_medium_001 .4;11.6 g_spring-2 .5;11.65 f_whoosh-fast-medium .4;12.85 m_explosion_034 .85;14.2 g_bubbles-1 .3;14.2 g_campfire-1 .2 2.8;17 g_campfire-1 .25 9;26 g_crowd-1 .3 4.8;31.6 g_cloth2 .4;32.2 g_cloth3 .4;33.1 f_impact-heavy-hard .5;37 f_writing-pen-write .35;48.1 f_cinematic-slam-big .6;49 g_squish-1 .3;49.4 g_squish-2 .3;49.8 g_squish-3 .3;56 f_foley-wood-slide .4;56.4 f_impact-medium-hard .5''',
3:'''0 g_bird-1 .2 4;4 g_bird-2 .15 3;8 g_pop-1 .4;11 f_bass-rumble-short .3;13.6 g_cloth1 .4;14.2 f_bass-rumble-long .7;14.4 g_impactPlate_heavy_001 .4;15 g_impactWood_heavy_001 .4;15.5 g_impactGlass_heavy_001 .4;16 f_bass-rumble-long .6;17.6 f_whoosh-slow-hard .5;18.3 g_wind-1 .25 4.5;19.4 g_chicken-1 .4;30.6 g_pop-3 .5;30.7 f_impact-heavy-firm .5;36.2 f_whoosh-slow-medium .4;39 g_wind-2 .25 2;45.4 g_magic-1 .3;45.8 m_explosion_033 .3;46.3 g_laugh-1 .001;49.1 f_cinematic-slam-big .6;50.3 g_pop-2 .5;55.2 f_foley-wood-slide .4;56 g_creak1 .4''',
4:'''7 f_whoosh-medium-hard .5;7.3 g_sting-1 .25;9 g_gavel-1 .5;20.6 g_applause-1 .5 1.6;27 g_clock_tick-1 .5 5;27 f_whoosh-slow-hard .3;28 g_page_turn-1 .4;29 g_page_turn-2 .4;30 g_page_turn-3 .4;30.4 f_impact-heavy-hard .5;32.5 g_crowd-1 .2 1.8;38 g_doorOpen_1 .5;39 g_footstep_wood_001 .3;42.2 g_gasp-1 .4;49.1 f_whoosh-fast-hard .4;49.3 g_scream-1 .3 1.4;49.7 m_explosion_033 .15;49.6 g_impactGlass_heavy_001 .5;49.9 f_whoosh-fast-hard .35;50.1 g_impactGlass_heavy_002 .4;50.4 f_whoosh-fast-hard .35;50.7 g_impactGlass_heavy_003 .4;52.4 g_scream-1 .15 1;53 g_page_turn-1 .3;54.1 f_cinematic-slam-big .6;55.2 f_whoosh-fast-hard .4;55.2 g_scream-1 .25 1''',
5:'''0 g_drum-1 .45;.7 g_drum-1 .45;1.4 g_drum-1 .45;2.1 g_drum-1 .45;0 g_chain-1 .3 2.4;2.6 g_paper-1 .4;5.1 f_foley-wood-touch .3;6.2 g_impactWood_medium_001 .3;11.4 g_creak1 .5;12.4 g_creak2 .5;13.4 g_creak3 .5;14.3 g_creak1 .5;15 g_footstep_wood_001 .4;18 g_creak2 .5;23.3 g_doorOpen_1 .4;25.7 g_doorClose_1 .5;27 g_crowd-1 .3 7;27.2 g_chain-1 .3 2;28.6 g_horse-1 .4;30 g_trumpet-1 .3;33 g_impactWood_heavy_001 .3;42.2 f_whoosh-slow-soft .3;43.5 g_eat-1 .4;44 g_eat-2 .4;47.1 g_slap-1 .3;47.2 g_gasp-1 .3;48.4 g_scream-1 .35 1.6;48.4 g_crowd-1 .4 3;49 g_impactMetal_heavy_001 .3;50 g_impactWood_heavy_002 .3;56.1 f_cinematic-slam-big .6;57.3 f_impact-medium-soft .5;58.7 f_swish-hard .5'''}
MU={1:'Marty_Gots_a_Plan 0 6.2 0;Heroic_Age 10.2 12 0;Hall_of_the_Mountain_King 22.2 27 120;Marty_Gots_a_Plan 32 34.3 40;Investigations 36.8 44 0;Heroic_Age 44 48 10;Marty_Gots_a_Plan 48 57 60',
2:'Five_Armies 0 5 24;Investigations 5.1 10.6 0;Marty_Gots_a_Plan 14 23.6 0;Heroic_Age 26 31 10;Investigations 35 42.8 20;Five_Armies 48 52 70;Marty_Gots_a_Plan 52 56 40',
3:'Carefree 0 9.3 0;Marty_Gots_a_Plan 23 31.8 0;Investigations 32 36 0;Dark_Times 36.2 43.3 20;Heroic_Age 45 52.4 10;Marty_Gots_a_Plan 52.4 60 40',
4:'Marty_Gots_a_Plan 0 7 0;Investigations 10.8 20.5 0;Marty_Gots_a_Plan 22.2 27 50;Hall_of_the_Mountain_King 27 32.3 126;Investigations 32.4 42 30;Marty_Gots_a_Plan 49 54 64;Heroic_Age 54 60 10',
5:'Five_Armies 0 5 24;Carefree 5.1 9 0;Exotic_Battle 9.6 15 0;Investigations 23 27 0;Marty_Gots_a_Plan 27 34 40;Investigations 35.8 39.3 20;Marty_Gots_a_Plan 42.2 47 0;Hall_of_the_Mountain_King 48.3 51.9 126;Investigations 52 56 40;Heroic_Age 56 60 10'}
C={}
FX={6:'''1.0 g_impactSoft_medium_001 .3;2.45 f_whoosh-slow-soft .2;3.0 g_heartbeat-1 .3 1;5.9 g_pop-2 .7;5.95 g_trumpet-1 .3 1.2;9.25 g_pop-1 .5;9.6 f_foley-paper-touch .4;10.2 f_foley-paper-slide .4;15.05 f_whoosh-medium-medium .3;15.4 g_pop-3 .4;15.6 g_footstep_wood_001 .3;16.0 g_footstep_wood_002 .3;16.35 g_footstep_wood_003 .3;18.9 f_impact-heavy-firm .5;20.3 f_impact-heavy-firm .5;21.4 f_impact-heavy-firm .5;22.75 g_doorOpen_1 .5;23.7 g_cloth1 .4;26.3 f_bass-sub-drop-medium .5;26.6 g_footstep_wood_001 .5;27.4 f_cinematic-slam-big .5;27.75 f_whoosh-fast-hard .4;28 f_impact-heavy-hard .5;28.3 g_impactPlank_medium_001 .4;30.65 f_whoosh-slow-medium .3;31.05 g_whip-1 .5;31.1 f_whoosh-fast-hard .5;31.75 g_scream-1 .4 1.4;31.75 g_crowd-1 .4 1.6;31.9 g_footstep_wood_001 .4;32.3 f_whoosh-fast-medium .45;32.7 f_whoosh-fast-medium .4;33.3 f_whoosh-fast-soft .35;33.8 f_whoosh-fast-soft .35;34.3 f_whoosh-fast-soft .35;34.8 f_whoosh-fast-soft .35;35.3 f_whoosh-fast-soft .35;36.1 g_breath-1 .35;36.95 f_whoosh-medium-soft .3;37.68 g_slap-1 .8;37.7 g_impactWood_heavy_001 .6;37.75 g_spring-1 .35;38.5 g_ding-2 .4;38.5 g_applause-1 .2 2;47.95 g_pop-1 .4;48.05 g_pop-2 .4;48.15 g_pop-3 .4;48.25 g_pop-1 .4;48.35 g_pop-2 .4;53 f_whoosh-medium-medium .35;58.85 g_wood_chop-2 .8;58.9 m_explosion_034 .6;59.1 f_cinematic-thunder-big .3 2;59.55 f_cinematic-slam-big .6;60.85 g_pop-2 .4'''}
MU={6:'Marty_Gots_a_Plan 0 3.9 0;Investigations 7.1 13.2 0;Heroic_Age 15.3 18.5 10;Five_Armies 18.6 23.6 70;Investigations 25.5 27.3 20;Exotic_Battle 27.4 29.7 36;Hall_of_the_Mountain_King 31.7 35.95 126;Marty_Gots_a_Plan 38.4 42 40;Investigations 42 47.3 0;Marty_Gots_a_Plan 50.2 53 64;Investigations 53 57 30;Heroic_Age 59.5 62.4 10'}
sh=lambda s,f:';'.join(f(q.split()) for q in s.split(';') if f(q.split()))
def fx(q):
    t=float(q[0]);z=2.7 if 27.3<t<28.5 else 1.7 if t>30.6 else None
    return z and ' '.join([f'{t+z:.2f}']+q[1:])
def mu(q):
    a,b=float(q[1]),float(q[2]);z=2.7 if 27.3<a<28 else 1.7 if a>31 else None
    return z and f'{q[0]} {a+z:.2f} {b+z:.2f} {q[3]}'
FX[7]='''.05 g_impactSoft_medium_001 .3;.35 g_pop-2 .7;.75 g_spring-1 .25;3.2 g_pop-1 .8;3.25 g_squish-1 .25;5.55 f_whoosh-fast-soft .25;6.1 g_crickets-1 .3 .8;9.75 f_whoosh-fast-hard .5;10.0 f_props-tape .5;10.12 g_pop-3 .8;10.35 f_whoosh-fast-medium .4;10.6 g_pop-2 .5;14.2 f_cinematic-thunder-big .25 2;14.2 g_rain-1 .22 8;16.0 g_doorClose_1 .8;16.75 g_doorClose_2 .7;17.05 g_doorClose_1 .7;17.35 g_doorClose_2 .8;19.9 f_whoosh-slow-medium .3;20.2 g_footstep_wood_001 .4;20.5 g_footstep_wood_002 .4;20.8 g_footstep_wood_001 .4;21.1 g_footstep_wood_002 .4;21.4 g_footstep_wood_001 .4;22 g_magic-2 .25;22.2 g_bird-1 .15 2;24.35 f_bass-rumble-short .4;24.75 g_doorOpen_1 .8;24.8 f_cinematic-thunder-big .5 2;26 g_gasp-1 .35;28.6 g_clock_tick-1 .3 .5;29.55 g_gasp-1 .6;29.6 f_bass-sub-drop-medium .5;39.55 f_whoosh-slow-soft .2;41.2 g_pop-1 .7;41.75 g_pop-3 .6;'''+sh(FX[6],fx)
MU[7]='Marty_Gots_a_Plan 0 5.5 0;Investigations 7.0 9.7 0;Marty_Gots_a_Plan 10.6 13.0 40;Investigations 14.3 20 20;Five_Armies 20.1 21.9 70;Heroic_Age 22 24.6 10;Investigations 27 28.5 40;'+sh(MU[6],mu)
def late(s,a=24.3):return ';'.join(q for q in s.split(';') if float(q.split()[1 if q[0].isupper() else 0])>=a)
_sp=[17.2,17.5,17.65,17.9,18.05,18.2,18.4,18.6,18.75,18.95]+[19.15+.1*i for i in range(24)]
_w=['f_whoosh-fast-soft','f_whoosh-fast-medium','f_swish-medium'];_h=['g_impactWood_heavy_001','g_impactPlate_heavy_001','g_impactMetal_medium_001','g_impactWood_medium_001','g_impactPlank_medium_001','g_impactSoft_heavy_001','g_dishes-1','g_impactGlass_heavy_001']
FX[8]='''.05 g_impactSoft_medium_001 .3;.33 g_pop-2 .8;.4 f_whoosh-medium-medium .4;.96 g_impactWood_medium_001 .5;1.0 g_spring-1 .25;5.2 f_whoosh-fast-soft .4;5.46 g_squish-1 .5;5.55 g_creak2 .6 .55;6.12 g_slap-1 .6;6.12 g_spring-2 .7;6.15 f_whoosh-fast-medium .4;6.55 g_squish-2 .8;6.56 g_pop-1 .5;7.6 g_crickets-1 .2 .8;9.86 f_whoosh-fast-hard .5;10.16 f_props-tape .6 .4;10.18 g_pop-3 .8;10.25 f_whoosh-fast-medium .4;10.62 g_pop-2 .5;12.16 f_whoosh-fast-hard .4;12.45 g_cloth1 .7;12.5 f_whoosh-slow-medium .5;12.75 f_whoosh-fast-soft .4;17.05 f_whoosh-slow-hard .3;18.9 g_sheep-1 .5;19.1 g_horse-1 .6;19.4 f_bass-rumble-long .4 2.4;20.95 g_horse-1 .5;21.55 f_whoosh-fast-hard .6;22.1 g_impactSoft_heavy_001 .7;22.35 g_bird-1 .15 1.8;'''+';'.join(f'{t:.2f} {_w[i%3]} .3;{t+.62:.2f} {_h[i%8]} {.42 if i<10 else .26}' for i,t in enumerate(_sp))+';'+late(FX[7])
MU[8]='Marty_Gots_a_Plan 0 5.1 0;Investigations 7.1 9.8 0;Marty_Gots_a_Plan 10.7 14 40;Hall_of_the_Mountain_King 17 22.2 126;Heroic_Age 22.35 24.6 10;Investigations 27 28.5 40;'+late(MU[7],29)
FX[8]=';'.join(q for q in FX[8].split(';') if not 5.1<float(q.split()[0])<12.95)
FX[9]='-4.9 f_foley-fabric-slide .3;3.08 g_pop-1 .7;5.55 g_crickets-1 .28 .6;6.05 g_sting-1 .3;6.75 g_cloth2 .3;8.78 g_pop-2 .7;10.85 g_sting-1 .3;11.9 g_cloth1 .6;14.0 g_sting-1 .3;-2 g_creak1 .4;-1.2 g_creak2 .4;-.9 g_drumroll-1 .4 1.2;-.4 g_creak3 .5;'+FX[8]+';33.35 f_cinematic-slam-big .5;33.5 g_impactPlate_heavy_001 .6;33.6 g_impactWood_heavy_001 .6;33.7 g_impactMetal_medium_001 .5;33.8 g_impactPlate_heavy_001 .5;33.9 g_impactWood_medium_001 .5;34.0 g_dishes-1 .5;34.1 g_impactPlate_heavy_001 .4;23.2 f_whoosh-slow-soft .4'
MU[9]='Investigations -5 .2 0;Marty_Gots_a_Plan .75 5.4 0;Investigations 6.95 8.65 20;Marty_Gots_a_Plan 8.8 10.35 30;Marty_Gots_a_Plan 11.9 13.45 44;'+late(MU[8],16.5)
def S(n):
    if not os.path.exists(B+n+'.wav'):print('NO SOUND',n);return np.zeros(99)
    if n not in C:
        x,r=sf.read(B+n+'.wav',always_2d=True);x=x.mean(1);g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);i=np.argmax(np.abs(x)>.02*np.abs(x).max());x=x[max(0,i-60):];C[n]=x/(np.abs(x).max()+1e-9)
    return C[n]
for k in map(int,sys.argv[1:] or '12345'):
    A,M,V=np.zeros(N),np.zeros(N),np.zeros(N);d=np.ones(N);s=open(f'{H}/tl/{k}.js').read();L=json.JSONDecoder().raw_decode(s[s.index('{'):])[0]['L']
    for q in FX[k].split(';'):
        t,n,g,*m=q.split();x=S(n)[:int(float(m[0])*SR) if m else None].copy();f=min(len(x),2400);x[-f:]*=np.linspace(1,0,f);i=int((float(t)+5*(k==9))*SR);x=x[:N-i];A[i:i+len(x)]+=x*float(g)*.6
    if k==1:   # the crown goes on and off, faster and faster
        a,z,on=22.4,.72,1
        while a<26.6:
            x=S('g_gasp-1' if on else 'g_applause-1')[:int(z*SR)]*(.3 if on else .32);i=int(a*SR);A[i:i+len(x)]+=x
            if on:x=S('g_scream-1')[:int(z*SR)]*.22;A[i:i+len(x)]+=x
            x=S('f_foley-wood-touch')*.2;A[i:i+len(x)]+=x;a+=z;z*=.88;on^=1
    for q in MU[k].split(';'):
        n,a,b,o=q.split();a,b=float(a),float(b);r=subprocess.run(['ffmpeg','-v','error','-stream_loop','2','-ss',o,'-t',str(b-a+4),'-i',f'{P}/mus_{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
        x=np.frombuffer(r,np.float32).astype(float);x=x[int(np.argmax(np.abs(x)>.02)):][:int((b-a)*SR)];x=x*.055/np.sqrt((x**2).mean());f=int(.12*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);i=int((a+5*(k==9))*SR);M[i:i+len(x)]+=x[:N-i]
    for l in L:
        x,r=sf.read(f"{P}/h5v/{k}_{l['id']}.wav");g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);
        if k>=7 and l['id'] in('f2','f3'):   # no nose: a blocked voice
            from scipy.signal import butter,sosfilt
            x=sosfilt(butter(2,[280,1500],'band',fs=SR,output='sos'),x)+1.2*sosfilt(butter(2,[700,1100],'band',fs=SR,output='sos'),x)
        q=np.abs(x);x=np.tanh(x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()))*1.4)/1.4;i=int((l['a']+5*(k==9))*SR);x=x[:N-i];V[i:i+len(x)]+=x;d[max(0,i-2400):i+len(x)]=.5
    z=9600;c=np.cumsum(np.pad(d,(z//2,z//2),'edge'));d=((c[z:]-c[:-z])/z)[:N];M*=d;A*=.6+.4*d
    G=lambda x:np.tanh(x*(2.9 if k>=7 else 2.05))*.86
    for n,x in(('voices',V),('music',M),('effects',A),('mix',V+M+A),('nomusic',V+A)):sf.write(f'{O}/{k}_{n}.wav',G(x),SR)
    print(k,'ok',flush=True)
