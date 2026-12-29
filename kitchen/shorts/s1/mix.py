import os,json,subprocess,numpy as np,soundfile as sf
P=os.environ['P']+'/';K='/home/user/nurlans/kitchen/';B=K+'sfx/bank/';R=48000;D=json.load(open('t.json'));M=D['M'];L={l['id']:l for l in D['L']}
v,_=sf.read('vo.wav');N=len(v);v=np.stack([v,v],1);fx=np.zeros((N,2));mu=np.zeros((N,2))
def rd(f):
    a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-']),np.float32).reshape(-1,2).astype(float);return a
def s(n,t,g,mx=2.,sp=0):
    f=B+n+'.wav';f=f if os.path.exists(f) else B+n+'.wav.wav';x=rd(f);i0=np.argmax(np.abs(x).max(1)>.03*np.abs(x).max());x=x[i0:i0+int(mx*R)];x=x/np.abs(x).max()*g;f=min(len(x),int(.12*R));x[-f:]*=np.linspace(1,0,f)[:,None];i=int(max(0,t)*R);x=x[:N-i];fx[i:i+len(x)]+=x
def m(n,a,b,g,off=0,fi=.05,fo=.25):
    x=rd(P+f'mus/tr/{n}.mp3');e=np.abs(x).max(1);x=x[np.argmax(e>.03)+int(off*R):];k=int((b-a)*R);x=x[:k]*1.;x*=g/np.sqrt((x**2).mean());q=int(fi*R);x[:q]*=np.linspace(0,1,q)[:,None];q=int(fo*R);x[-q:]*=np.linspace(1,0,q)[:,None];i=int(a*R);x=x[:N-i];mu[i:i+len(x)]+=x
A=lambda i:L[i]['a'];Z=lambda i:L[i]['b']
s('g_ocean_wave-1',0,.12,4.4);s('g_creak1',.1,.10,.8);s('g_drum-1',0,.3);s('g_impactWood_heavy_001',.33,.5);s('f_whoosh-fast-soft',1.2,.12)
s('g_gasp-1',Z('h1a')+.0,.12,.5)
s('g_wood_chop-2',A('q1')-.03,.28);s('g_ground_slam-3',A('Q2a')+.04,.6);s('g_impactWood_heavy_003',A('Q2a')+.04,.4)
s('f_whoosh-medium-soft',A('n9')-.12,.15)
for i in range(16):s(f'g_clock_tick-{i%4+1}',A('n9')+.1+i*.19,.13,.18)
for q in(1.02,2.05):s('g_pop-1',A('n9')+q,.2)
s('g_ding-1',A('n10')+2.95,.22,1.2);s('g_water_flow-1',A('nq1')-.05,.12,1.5)
s('g_ocean_wave-2',Z('nq1'),.10,2);s('m_gong_179',Z('nq1')+.25,.16,1.6)
for i in range(5):
    for q in range(3):s(f'g_hammer-{(i+q)%5+1}',M['build']+.17+i*.30+q*.16,.24,.25)
s('g_splash-1',M['build']+.2,.12);hi=A('n11')+2.0;s('g_water_flow-1',hi,.14,1.6);s('g_bubbles-1',hi+.1,.12,1.2)
s('g_water_flow-2',A('n12')+.55,.24,2.0);s('g_impactWood_heavy_001',M['tide']+.1,.6);s('g_wood_chop-2',M['tide']+.12,.4);s('g_creak3',M['tide']+.35,.28,.9)
s('g_creak1',Z('a1')+.05,.22,.6)
s('g_drum-3',M['atk'],.5);s('g_crowd-1',M['atk']+.05,.22,1.9)
for i in range(9):s(f'g_arrow-{i%2+1}',M['atk']+.1+i*.16,.16,.5);s(f'g_impactWood_medium_00{i%5}',M['atk']+.55+i*.14,.16,.4)
s('f_celebration-confetti',M['free']+.45,.10);s('g_eat-1',Z('n14')-.55,.14,.5)
for q in(0,.24,.48):s('g_impactWood_heavy_000',M['knock']+q,.7,.25)
s('g_bookFlip1',M['flip']-.02,.4,.4);s('g_impactWood_medium_001',M['flip']+.12,.35,.3);s('f_whoosh-fast-soft',M['cta']-.05,.16)
m('Exotic Battle',0,A('q1')-.12,.075,0,.01,.12)
m('Sneaky Snitch',A('n9')-.1,A('n12')+.45,.060,0,.03,.3)
m('Exotic Battle',M['atk'],M['free']+.1,.10,6,.02,.15);m('Exotic Battle',M['free'],A('n14')-.05,.06,8.5,.1,.3);m('Digya',A('n14'),M['knock']-.02,.05,2,.1,.03)
m('Exotic Battle',M['flip']+.3,M['end']-.02,.085,6,.04,.35)
e=np.convolve(np.abs(v[:,0]),np.ones(4800)/4800,'same');duck=1-.42*np.clip(e/.05,0,1);mu*=duck[:,None]
sf.write('mix0.wav',v+fx*.55+mu,R)
subprocess.run(['ffmpeg','-v','error','-y','-i','mix0.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','mix.wav'],check=True)
rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
for l in D['L']:
    a,b=int(l['a']*R),int(l['b']*R);print(l['id'],'voice over rest dB',round(rm(v[a:b])-rm((fx*.55+mu)[a:b]),1))
