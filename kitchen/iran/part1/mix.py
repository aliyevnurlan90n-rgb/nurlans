# sound: voices + music + sound effects. P=scratch python mix.py <voice dir> -> $P/irm/mix.wav nomusic.wav
# times: 'h4+.5' = half a second into shot h4, '_a4+.1' = after line a4 begins, '_a4e+.1' = after it ends
import json,os,re,sys,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
P=os.environ['P'];VD=sys.argv[1];H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../sfx/bank/';SR=48000;O=P+'/irm';os.makedirs(O,exist_ok=True)
J=json.loads(subprocess.run(['node',H+'/info.js','1'],capture_output=True,text=True,check=True).stdout);AT=J['AT'];ST=J['ST'];DUR=J['end'];N=int(round(DUR*SR))
LN=json.loads(open(H+'/lines.js').read()[9:-1])
def T(x):
    m=re.match(r'^(_?)(\w+?)(e?)([+-][\d.]+)?$',x) if not x.startswith('_') else re.match(r'^(_)(\w\w?)(e?)([+-][\d.]+)?$',x);l,n,e,o=m.groups()
    if not l:n=n+e
    return (ST[n]+(LN[n]['d'] if e else 0) if l else AT[n])+float(o or 0)
jet=' '.join(f'h5+{2.62+i*.17:.2f}:g_pop-{i%5+1}:{.5+.02*i:.2f}' for i in range(15))
FX='''_a1-.1:g_cloth1:.3 _a4:g_cloth2:.4 _a4e-.9:f_foley-fabric-slide:.3 h2+.02:f_foley-card-slide:.8 h2+.26:f_foley-card-touch:.9 h4+1.35:g_impactWood_light_001:.5 h4+.95:f_foley-card-slide:.4
_a8e+.2:f_props-box-open:.5 _a8e+1.22:g_pop-1:1 _a8e+1.3:g_spring-2:.35:1.0 _a8e+1.3:g_plastic-2:.5:1.5 _a8e+1.9:g_spring-4:.3 _a8e+2.95:g_pop-3:.9 _a8e+3.0:g_impactMetal_heavy_001:.5 _a8e+4.72:g_metalClick:.8
h6+.1:g_impactTin_medium_001:.3 h6+.75:g_ding-1:.45 _b3e+.08:g_dishes-1:.4 _b7e+.3:g_creak1:.3:.6 h9+.1:g_airplane-1:.35:1.6 h9+.45:g_clock_tick-1:.5 h9+.72:g_clock_tick-2:.5 h9+.99:g_clock_tick-3:.5 h9+.7:f_bass-rumble-medium:.8:1 ti+0:m_explosion_033:1 ti+.02:f_cinematic-slam-massive:.9 ti+.6:f_boom-hit-strong:.6
m1+.15:g_pop-2:.4 m1+2.45:f_mechanical-shutter-light:.7 m1+3.15:f_mechanical-shutter-light:.7 m2+2.3:g_pop-4:.3 m2+3.9:g_pop-4:.3 m2+3.0:f_writing-pencil-write:.5:.9 m2+4:g_footstep_wood_001:.3 _c1-.2:g_whoosh-1:.3
k1+.4:g_hammer-1:.5 k1+.7:g_hammer-2:.5 k1+1.15:g_pop-3:.5 k1+2.6:g_squish-1:.4 k1+2.9:g_squish-2:.4 k1+3.1:g_bubbles-1:.35:1 k2+.1:g_impactSoft_medium_001:.3 k2+1.9:g_zipper-1:.3 k2+2.2:g_wing_flap-1:.4:.8 k2+2.6:g_pop-1:.45 k2+2.75:g_pop-2:.45 k2+2.9:g_pop-3:.45 k2+3.03:g_pop-4:.45
k3+.05:g_bird-1:.25:1 _c4+.1:g_horse-1:.35:.5 k4+.3:g_doorOpen_1:.5 _d1-.9:g_dropLeather:.6 _d2:g_cloth1:.5 _d4:g_cloth2:.5 _d6+.9:g_creak2:.5:.6 _d6+1.1:f_whoosh-fast-soft:.5
k6+.02:g_splash-1:.6 k6+.5:g_splash-2:.5 k6+1.0:g_splash-3:.35 _d7-.6:g_swim-1:.4:1.5 _d7e:g_splash-4:.6 k7+.35:f_mechanical-lock-heavy:.9 k7+.58:f_mechanical-lock-heavy:.9 k7+.8:f_mechanical-lock-heavy:.9 k7+1.0:f_mechanical-lock-heavy:.9 k7+1.17:f_mechanical-latch-heavy:1 k7+1.6:g_breath-1:.6 k7+1.95:g_frying_sizzle-1:.6:1 k8+0:g_frying_sizzle-2:.35:1.3
_d9+.05:g_impactSoft_heavy_001:.7 _d9+.9:g_dropLeather:.7 k9+.1:f_foley-paper-touch:.6 k9+.25:f_foley-paper-touch:.6 k9+.4:f_foley-paper-touch:.6 _e1e+.1:g_cash-1:.5 k10+.05:f_foley-paper-slide:.6 _n5e-1.0:g_impactWood_heavy_001:.9
k11+.2:g_dig-1:.5 k11+.9:g_dig-1:.5 k11+1.6:g_dig-1:.5 k11+2.3:g_dig-1:.45 k11+3:f_foley-paper-touch:.5 _n6e-.7:f_bass-rumble-medium:.9:.8 k12+0:f_boom-hit-strong:.9 k12+.02:g_water_flow-1:.9:1.4 k12+.1:g_steam_whistle-1:.25:.9 k12+1.1:g_wing_flap-1:.5:.45 k12+1.52:g_squish-3:1 k12+1.9:g_drip-1:.6 k12+2.2:g_drip-2:.6
k13+0:g_rain-1:.25:9 _e2:g_metalPot1:.25 _e7e:g_drip-3:.6 k14+.45:f_writing-eraser:.8 k14+1.05:f_writing-marker-draw:.7 k15+.15:g_eat-1:.5 _e9-.14:f_whoosh-fast-soft:.3
r1+1.2:g_pop-2:.4 _n7e-.9:f_swish-medium:.4 _n7e-.78:f_swish-medium:.4 _n7e-.66:f_swish-medium:.4 r2+0:g_bird-2:.3:1.5 r2+.1:g_water_flow-2:.2:2.4 _f3e+.28:f_swish-hard:.5 _f3e+.38:g_impactWood_medium_001:.9 r3+.02:f_swish-hard:.5 r3+.1:g_water_flow-2:.25:1.4 _f5-.15:g_fridge-1:.7 _f5-.1:g_doorOpen_2:.4
r4+1.2:f_writing-marker-draw:.7 r4+1.5:f_writing-marker-draw:.6 _n8+3.4:f_foley-paper-slide:.8 r5+.5:g_pop-1:.5 r5+1.4:g_pop-2:.5 r5+2.6:g_pop-3:.5 r5+4.1:g_footstep_wood_002:.5 r5+4.3:g_leaves-1:.5 r6+.1:f_phone-keypad:.25:.5 r6+.5:g_pop-2:.4 r6+1.42:g_impactWood_heavy_002:.7 r6+2.3:g_pop-3:.4 r6+3.22:g_impactWood_heavy_002:.7 _nae-.55:g_chime-1:.6 _nae-.5:g_magic-1:.35
r7+.1:f_whoosh-slow-medium:.6 r7+.2:g_hiss-1:.3:.8 _nce-.5:f_foley-paper-slide:.9 _nce-.2:f_whoosh-medium-soft:.4 r9+.1:g_doorOpen_1:.6 r9+.3:g_gasp-1:.6 r9+.48:g_impactWood_medium_003:.9 _g4+.3:g_drip-1:.6 _g4+.9:g_drip-2:.6 _g5+.5:g_drip-3:.6
r10+.25:f_writing-marker-draw:.5 _nd+1.0:g_cloth3:.5 _nde-.8:g_impactWood_heavy_002:.6 r11+.27:g_impactWood_heavy_001:1 r11+.28:f_impact-deep-hard:.9 r11+.6:g_impactPlank_medium_001:.9 r11+0:f_writing-pencil-write:.35:.25 _g7+.1:g_bell-1:.5 r12+.05:g_typewriter-1:.3:.4 r12+.1:f_writing-pencil-write:.4:.8 _h1:f_writing-pencil-tick:.5
_h1e+.33:m_explosion_034:.9 _h1e+.35:g_ground_slam-1:.9 _h1e+.5:g_impactMining_001:.7 _h1e+.8:g_creak3:.4 r13+0:m_explosion_035:1 r13+.02:f_boom-hit-strong:1 r13+.5:f_whoosh-slow-hard:.5 r13+1.2:f_writing-pencil-write:.5:1.5 r13+2:g_seagull-1:.3:1.2
r14+.1:g_arrow-1:.4 r14+.55:g_twig_snap-1:.8 _h3-.1:f_writing-pencil-write:.6:1.3 r15+0:f_whoosh-fast-soft:.25 _h5-.14:f_whoosh-fast-soft:.25
_nf+2.7:g_hammer-1:.5 _nfe-.1:g_generator-1:.5:1.7 _nfe+.1:g_chain-1:.5:1.2 _nfe+.62:g_impactWood_heavy_003:1 _nfe+.64:f_impact-deep-hard:.7 _nfe+1.2:g_impactWood_light_002:.6 s2+2.55:f_whoosh-fast-hard:.7 s2+2.7:g_scream-1:.25:.6 s2+4.2:g_spring-1:.45 s2+5:g_pop-2:.4 s2+5.9:g_pop-3:.4
_i1e+.3:g_cloth1:.5 _i1e+.7:g_crickets-1:.3:.9 s4+1.1:g_footstep00:.5 s4+1.25:g_footstep01:.5 s4+1.4:g_footstep02:.5 s4+1.55:g_footstep03:.5 _nhe-.55:g_ding-2:.5 s5+0:g_snore-1:.5:1.4 _ni+2.2:g_doorOpen_1:.45:.8 _i2e+.35:g_cloth2:.6 _i2e+.5:g_footstep_wood_001:.5 _i2e+.75:g_footstep_wood_002:.5 _i2e+1.0:g_footstep_wood_003:.5 s6+.25:f_writing-pencil-write:.6:1.3
s7+.3:g_handleCoins:.6 s7+.8:g_handleCoins2:.6 s7+1.4:g_handleCoins:.5 _i4+.1:g_handleCoins2:.7 _nk+1.6:g_cloth1:.4 _nk+2.3:f_celebration-applause-small:.5:2.2 _nk+2.35:g_pop-2:.5
s9+0:g_siren-1:.5:2.6 s9+.85:g_car_start-1:.35:.9 s9+1.2:f_whoosh-slow-hard:.6 s10+0:g_wind-1:.1:6.5 _nl+2.6:g_impactPlate_light_001:.5 _nle-.55:g_ding-1:.35
s11+.3:g_tire_skid-1:.4:.6 s11+1.0:g_creak1:.35:.5 s11+1.78:g_slap-1:.5 s11+1.95:g_generator-2:.5:.6 s11+2.55:g_ding-3:.6 s11+2.62:m_tire-screech_174:.9:1.0 s11+2.7:f_whoosh-fast-hard:.8 s11+3.1:g_squish-2:.6 s11+3.25:g_spring-1:.2
s12+.02:g_footstep_wood_001:.3 _j1:g_impactSoft_medium_001:.4 s13+0:g_cloth3:.6 s13+.35:g_clock_tick-1:.5 s13+.6:g_clock_tick-2:.5 _j4e+.1:f_foley-fabric-slide:1 _j4e+.15:f_whoosh-fast-hard:.8 _j4e+.42:g_impactPlank_medium_002:1 _j4e+.43:f_impact-deep-hard:.9 _j4e+1.15:g_splash-5:.9
s15+.2:f_whoosh-medium-medium:.5 s15+.45:f_impact-medium-firm:.7 _nm+2.6:g_camera-1:.7 _nm+3.2:g_camera-2:.6 _nme-.1:f_writing-marker-draw:.8 _nme+.12:f_celebration-popper:.8 _nme+.2:f_celebration-applause-small:.5:1
s16+0:g_ocean_wave-1:.4:3 _nn+1.7:g_steam_whistle-2:.3:.8 _nn+1.9:g_impactWood_heavy_002:.7 _nne-.5:g_impactPlate_light_002:.5 s17+0:g_crickets-2:.22:9 _k4e+.45:g_cloth1:.7 _k4e+.8:g_cloth3:.5 s18+.9:f_mechanical-switch-light:.5 s18+1.1:f_phone-keypad:.35:1.2 _noe-.9:g_phone_ring-1:.8:.8 _noe+.05:f_mechanical-switch-light:.6 s19+0:g_sting-1:.25 _k6e+.45:f_boom-hit-strong:.9'''.split()+jet.split()
# music [name, from, to, second in the song, loudness]. Investigations under talking, Marty carries the story, silence under the punchlines
MU='''Investigations h1+0 _a4e-.02 0 .8|Investigations h4+.15 _a8+.1 24 .7|Local_Forecast_-_Elevator h6+.15 h7+.1 0 1|Investigations _b6-.1 _b7-.05 40 .65|Hall_of_the_Mountain_King h9+0 h9+1.5 0 .0|Faceoff ti+.3 ti+2.9 0 1
Marty_Gots_a_Plan m1+0 _c1-.05 0 1|Digya k1+0 k2+0 0 1|Marty_Gots_a_Plan k2+0 _c3-.1 24 1|Exotic_Battle k4+0 _d1-.1 0 .9|Investigations _d1 _d2-.05 60 .7|Fast_Talkin _d2+.05 k7+1.4 0 .95|Investigations k9+.1 _e1e+.05 20 .7|Marty_Gots_a_Plan k10+0 _n6e-.7 48 1|Fluffing_a_Duck k12+1.1 _e2-.1 0 .8|Investigations _e2e+0 _e6e+.1 10 .6|Investigations k15+0 _e9-.1 70 .7
Bumbly_March r1+0 _f2-.1 0 1|Carefree r2+.1 _f3e+.3 0 .8|Investigations r3+.2 _f5-.2 30 .65|Marty_Gots_a_Plan r4+0 _n9e-1.1 72 1|Americana r6+.05 _nbe-1.6 0 .95|Hitman r7+0 _g1-.05 0 .9|Marty_Gots_a_Plan _nc-.05 r9+.25 96 1|Investigations _g2-.1 _g5+1.2 14 .7|Carefree r10+0 _nde-.75 20 .95|Five_Armies r11+.3 _g7-.15 0 .9|Local_Forecast_-_Elevator r12+0 _h1e+.3 8 .9|Dances_and_Dames r13+.45 _ne+2.9 0 1|Ibn_Al-Noor r14+.2 r15+0 0 1|Investigations r15+0 _h5-.15 84 .7
Digya s1+0 _nfe-.1 30 1|Five_Armies _nfe+0 _nfe+1.4 20 .9|Marty_Gots_a_Plan s2+0 _i1-.1 0 1|Investigations _i1e+.05 _i1e+.9 4 .6|Marty_Gots_a_Plan s4+0 _i2-.1 30 1|Ibn_Al-Noor s6+0 s7+0 12 1|Marty_Gots_a_Plan s7+0 _i4-.15 54 1|Heroic_Age s8+0 s9+.3 0 1|Hard_Boiled s9+.75 _nle-.7 0 .75|Hitman s11+.3 s11+2.5 8 .9|Investigations s12+0 _j2+.1 36 .7|Investigations s13+.5 _j3+.1 50 .6|Marty_Gots_a_Plan s15+0 _nne-.6 80 1|Ibn_Al-Noor s17+.3 s18+0 0 .8|Covert_Affair s18+0 _k6-.1 0 1'''.replace('\n','|')
C={};MISS=set()
NM=set(f[:-4] for f in os.listdir(B))
def fix(n):
    if n in NM:return n
    for k in NM:
        if re.sub(r'[_\-]?0*','',k)==re.sub(r'[_\-]?0*','',n):return k
    b=re.sub(r'[_\-]?\d+$','',n);q=sorted(k for k in NM if k.startswith(b));
    if q:return q[0]
    MISS.add(n)
def S(n):
    if n not in C:
        x,r=sf.read(B+n+'.wav');x=x.mean(1) if x.ndim>1 else x;g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g) if r!=SR else x;q=np.abs(x);s=int(np.argmax(q>.03*q.max()));x=x[max(0,s-100):];C[n]=x/max(1e-6,q.max())*.5
    return C[n]
V,M,A=np.zeros(N),np.zeros(N),np.zeros(N);d=np.ones(N)
for q in FX:
    t,n,g,*m=q.split(':');n=fix(n)
    if not n:continue
    L=float(m[0]) if m else 2.2;x=S(n)[:int(L*SR)].copy();f=min(len(x),int(.12*SR));x[-f:]*=np.linspace(1,0,f);t=T(t)
    if t>=DUR:continue
    i=int(t*SR);x=x[:N-i];A[i:i+len(x)]+=x*float(g)*.5
for q in MU.split('|'):
    n,a,b,o,g=q.split();a,b,g=T(a),T(b),float(g)
    if b-a<.3:print('short music',q);continue
    r=subprocess.run(['ffmpeg','-v','error','-stream_loop','2','-ss',o,'-t',str(b-a+5),'-i',f'{P}/mus_{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.float32).astype(float);x=x[int(np.argmax(np.abs(x)>.02)):][:int((b-a)*SR)];x=x*.055*g/np.sqrt((x**2).mean());f=int(min(.22,(b-a)/3)*SR);e_=int(.02*SR);x[:e_]*=np.linspace(0,1,e_);x[-f:]*=np.linspace(1,0,f);i=int(a*SR);x=x[:N-i];M[i:i+len(x)]+=x
LOUD=set('a4 d2 d4 d9 g6 i2 j1'.split())
for l,a in J['SAY']:
    x,r=sf.read(f"{VD}/{l}.wav");g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);q=np.abs(x);x=np.tanh(x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()))*1.4)/1.4*(1.2 if l in LOUD else 1)
    i=int(float(a)*SR);x=x[:N-i];V[i:i+len(x)]+=x;d[max(0,i-2400):i+len(x)]=.5
A+=np.convolve(np.random.default_rng(3).normal(size=N),np.ones(90)/90,'same')*.005
z=9600;c=np.cumsum(np.pad(d,(z//2,z//2),'edge'));d=((c[z:]-c[:-z])/z)[:N];M*=d;A*=.45+.55*d
k=int((T('_k6e')+.45+1.0)*SR)
for n,x in(('mix',V+M+A),('nomusic',V+A)):sf.write(f'{O}/{n}.wav',np.tanh(x*2.9)*.84,SR)
print('sound ok',DUR,'missing',MISS)
