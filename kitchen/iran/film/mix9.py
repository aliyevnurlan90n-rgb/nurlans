# whole-film sound. P=.. python mix9.py -> $P/snd/{fx,vo,mu}.npy ; then "join" writes film_music.wav / film_nomusic.wav
import re,json,sys,os,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__));P=os.environ['P'];B=H+'/../../sfx/bank/';SR=48000
W=json.load(open(H+'/warp.json'));w=lambda t:float(np.interp(t,W['D'],W['R']))
# opening = part 0 (new, tl0.js) with the old presents scene (17.35-22.62) inside it, then the old opening from 26.0 on
TL={0:json.JSONDecoder().raw_decode((lambda q:q[q.index('{'):])(open(H+'/tl0.js').read()))[0]};P0=round(TL[0]['dur']*30)/30;F_=lambda t:round(w(t)*30)/30
O1=P0+.8+(1988/30-F_(37.0));OFF={0:0,1:0};o=O1
for p in range(2,14):
    s=open(f'{H}/tl{p}.js').read();TL[p]=json.JSONDecoder().raw_decode(s[s.index('{'):])[0]
    OFF[p]=o;n=os.popen(f"ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 {P}/fin/{p}.mp4 2>/dev/null").read().strip();o+=int(n)/30 if n.isdigit() else round(TL[p]['dur']*30)/30
TOT=o;NS=int(TOT*SR)+SR//10
def T(p,a):
    if p==1:return TL[0]['M']['old1']+w(a)-F_(17.35) if 17.35<=a<=22.62 else P0+.8+w(a)-F_(37.0) if a>=37.0 else None
    if isinstance(a,str):
        m=re.match(r'^([^+-]+)([+-].*)?$',a);M=TL[p]['M'];a=M.get(m[1],M.get(m[1]+'a'));assert a is not None,(p,m[1]);a+=float(m[2] or 0)
    return OFF[p]+a
A=np.zeros(NS);Mu=np.zeros(NS);Vo=np.zeros(NS);dk=np.ones(NS);C={}
def S(n,mx=None,rate=1.0):
    k=(n,mx,rate)
    if k in C:return C[k]
    x,r=sf.read(B+n+'.wav',always_2d=True);x=x.mean(1);r=int(r*rate);g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);i=np.argmax(np.abs(x)>.02*np.abs(x).max());x=x[max(0,i-60):]
    if mx:x=x[:int(mx*SR)].copy();f=min(len(x),int(.06*SR));x[-f:]*=np.linspace(1,0,f)
    C[k]=x/(np.abs(x).max()+1e-9);return C[k]
def ad(p,t,n,g=.3,mx=None,rate=1.0):
    if T(p,t) is None:return
    x=S(n,mx,rate)*g;i=max(0,int(T(p,t)*SR));x=x[:max(0,NS-i)];A[i:i+len(x)]+=x
def bed(p,n,a,b,g):
    a,b=T(p,a),T(p,b)
    if a is None or b is None:return
    x=S(n);N=int((b-a)*SR);x=np.tile(x,N//len(x)+1)[:N].copy();f=int(.25*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);i=int(a*SR);A[i:i+N]+=x*g
# ---- opening effects: the old list from mix.py
src=open(H+'/mix.py').read();a=src.index('# operations room');b=src.index('# music by Kevin');ns={'ad':lambda t,*k,**q:ad(1,t,*k,**q),'bed':lambda n,a,b,g:bed(1,n,a,b,g)}
exec(src[a:b],ns)
# ---- labels, pins, arrows, name cards of parts 2-13 (list made by ev9.js)
EV=json.load(open(P+'/ev.json'));quiet=[(8,14.8,22.9),(9,37.3,67.1),(12,0,52),(12,53.9,107),(12,138,172),(13,0,105)]
for p in [0,*range(2,14)]:
    q=lambda t:any(a==p and b<=t<c for a,b,c in quiet);last={}
    for e in sorted(EV[str(p)]['ev'],key=lambda e:float(e.split()[1])):
        k,t=e.split();t=float(t)
        if t-last.get('x',-9)<.07:continue
        last['x']=t
        if k=='arr':ad(p,t,'f_whoosh-fast-medium',.10 if q(t) else .24)
        elif q(t):continue
        elif k=='pin':ad(p,t,'g_pop-3',.2)
        else:ad(p,t,['g_pop-2','g_pop-4','g_pop-1'][int(t*10)%3],.17)
    for t in EV[str(p)]['card']:
        ad(p,t,'f_foley-card-slide',.10 if q(t) else .22,.35)
# ---- every action a small sound: part|mark|sound|loudness|length|speed
L='''0|slam|f_impact-heavy-hard|.7|.9
0|slam+.02|g_impactWood_heavy_001|.5
0|h1-.05|g_gasp-1|.15
0|h3|g_ground_slam-1|.35|.8
0|away|g_footstep_wood_001|.4
0|away+.13|g_footstep_wood_002|.4
0|away+.27|g_footstep_wood_003|.4
0|away+.4|g_footstep_wood_001|.4
0|away+.55|g_footstep_wood_002|.35
0|fly+.35|g_pop-2|.3
0|fly+.75|f_whoosh-slow-soft|.3
0|fly+3.05|g_pop-1|.35
0|y67+.4|f_whoosh-slow-soft|.25
0|drop-.05|f_whoosh-fast-hard|.4
0|drop+.34|g_ground_slam-2|.7|1.2
0|drop+.36|g_impactWood_heavy_002|.4
0|drop+.5|f_celebration-applause-small|.2|2.2
0|drop+.45|f_celebration-popper|.35
0|h8+.8|g_ding-2|.3
0|back|f_whoosh-fast-hard|.2
0|hide+.95|f_foley-paper-slide|.45
0|hide+1.6|g_impactWood_medium_001|.3
0|best|f_foley-paper-touch|.35
0|tear+.3|m_paper-tear_163|.45
0|rew+.05|f_mechanical-switch-heavy|.35
0|rew+.7|f_whoosh-fast-hard|.35
0|end-.05|g_ding-2|.35
3|66d+.2|g_snore-1|.3
3|66d+1.8|g_snore-2|.3
2|24+.2|g_cash-1|.3
2|27+2.4|g_typing-1|.12|1.2
2|gush|f_bass-rumble-medium|.35|2.4
2|gush+.1|g_splash-1|.35
2|gush+.9|g_splash-3|.3
2|34c+.4|g_impactPunch_heavy_001|.35
2|hill|g_wind-1|.1|2
2|38+.7|g_crickets-1|.12|1
2|door|g_doorClose_2|.45
2|swap|g_impactWood_medium_001|.3
3|shop|f_props-shop-bell|.25
3|coin+.4|g_handleCoins|.3
3|coin+1.1|g_handleCoins2|.28
3|46-.3|f_props-book-close|.4
3|49+1.2|g_crickets-2|.12|.8
3|55-.2|g_impactWood_medium_003|.3
3|58+.2|g_gasp-1|.22
3|59+2.0|f_mechanical-switch-heavy|.4
3|blk+.15|f_foley-fabric-slide|.35
3|blk+.95|f_foley-fabric-slide|.35
3|306+1.5|f_bass-rumble-medium|.4|1.2
3|304-.1|g_handleCoins|.35
3|buy|g_wind-1|.08|4
2|301+.4|g_crickets-1|.12|.6
2|302-.4|f_foley-paper-touch|.3
3|nat+1.6|g_gavel-1|.4
3|308+.3|f_bass-rumble-short|.3
3|call|f_phone-ring-classic|.2|1
3|65+.3|g_airplane-1|.28|1.8
4|67b+1.9|g_frog-1|.35
4|look|f_whoosh-slow-soft|.18
4|69-.4|f_writing-pen-write|.3|.6
4|70+.4|f_writing-pencil-tick|.2
4|let+.4|f_writing-pen-write|.3|.8
4|mid|g_clock_tick-1|.25|1.2
4|72-.5|g_doorOpen_1|.35
4|73b+.4|f_mechanical-latch-heavy|.35
4|73c+1.6|g_airplane-1|.26|2
4|hat+.1|f_foley-fabric-slide|.3
4|74d+.3|g_crowd-1|.12|3.8
4|74f+.1|g_generator-1|.14|2
4|bedq|g_wind-1|.10|2
4|rest|g_dishes-1|.2
4|77-.3|g_footstep_wood_002|.3
4|78+.2|g_porcelain-2|.3
4|bin+.5|f_foley-wood-slide|.3
4|bin+1|g_impactWood_heavy_002|.3
5|alb|f_props-page-turn|.3
5|82a+.6|g_camera-1|.3
5|82b+.6|g_camera-2|.3
5|gift|f_celebration-popper|.35
5|gift+.2|g_ding-2|.2
5|85+2.0|g_ding-3|.12
5|cart|g_creak2|.25|.6
5|drw|f_mechanical-slider-heavy|.35
5|drw+1.1|g_doorClose_1|.35
5|89+.2|f_props-page-turn|.25
5|curt|g_airplane-2|.25|1.4
5|curt+.3|f_foley-fabric-slide|.35
5|tent+1|f_celebration-fireworks|.2|3
5|tent+3.4|f_celebration-applause-small|.12|1.6
5|96+.8|g_crickets-1|.12|.7
5|100+.5|g_heartbeat-1|.3|1
5|cold|g_wind-2|.10|3
5|103c+3.5|g_gate-1|.35
5|look2-.1|f_props-shop-bell|.25
6|cas+.2|f_mechanical-latch-light|.3
6|107c+.5|g_plastic-1|.28
6|chk|g_generator-1|.10|7
6|play+.3|f_mechanical-switch-heavy|.35
6|play+3.4|f_mechanical-switch-heavy|.3
6|ny+.4|f_celebration-fireworks|.18|3.5
6|clink|f_foley-glass-touch|.4
6|clink+.05|g_impactGlass_light_001|.25
6|114b+.1|g_crowd-1|.14|1.8
6|go|g_crowd-1|.10|2
6|119b+.6|g_airplane-1|.25|2.2
6|120+.1|f_foley-fabric-slide|.25
6|fly|g_airplane-2|.2|2
6|123+.9|g_crickets-2|.12|1.1
6|fam|f_props-shop-bell|.22
6|addr+.3|f_writing-pencil-write|.35|.9
6|129+3.5|f_foley-paper-slide|.25
6|gate|g_chain-1|.25|.7
6|viet|f_whoosh-medium-hard|.3
7|emb|g_gate-2|.35
7|132c+.8|g_crowd-1|.12|2.4
7|shred|g_generator-2|.14|1.5
7|134|g_clang-1|.25
7|136+.9|g_electric-1|.15|.6
7|137+.4|f_foley-paper-slide|.3
7|hero|g_magic-2|.16
7|139b+.1|f_props-tape|.28
7|139c+.1|f_props-tape|.25
7|139e+.1|f_props-book-close|.4
7|140|g_impactWood_heavy_001|.4
7|six|f_mechanical-shutter-heavy|.3
7|ofc|g_doorOpen_1|.3
7|holly+1|g_camera-3|.3
7|148b+.6|f_writing-marker-tick|.25
7|148c+.7|g_page_turn-3|.3
7|150b+.2|f_writing-pen-write|.3|.5
7|line|g_crowd-1|.07|3.5
7|air|g_airplane-1|.3|2.2
7|152b+1.2|f_foley-paper-slide|.3
7|152b+1.9|f_foley-paper-touch|.3
7|tow-.1|g_doorOpen_2|.35
7|154+1.6|g_dog-1|.3
8|des|g_helicopter-1|.16|5.5
8|156|g_wind-3|.1|2.4
8|bus|g_car_horn-1|.22|.8
8|bus+.3|g_traffic-1|.14|1.6
8|dust|g_wind-4|.2|3
8|helm|g_wind-1|.12|2.8
8|159c+3|g_airplane-2|.25|2.4
8|dark|f_mechanical-switch-heavy|.3
8|dark+.2|f_bass-sub-drop-medium|.3
8|160d+.7|f_impact-deep-firm|.35
8|161+.4|f_props-page-turn|.25
8|cals+.2|g_page_turn-1|.3
8|cals+.7|g_page_turn-2|.3
8|cals+1.2|g_page_turn-3|.3
8|cals+1.7|g_page_turn-4|.3
8|war+.4|f_impact-deep-soft|.3
8|shoes|g_wind-1|.12|2.2
8|163b+1|f_foley-paper-slide|.25
8|room|f_foley-paper-touch|.3
8|166+.2|g_impactWood_medium_002|.3
8|169+.4|g_crickets-1|.12|.9
9|170d+.4|g_creak1|.25
9|cake+.1|g_ding-1|.2
9|172+1|g_crickets-2|.14|1
9|173+1.5|g_crickets-1|.10|.4
9|174b+.7|g_eat-1|.3
9|175+1|g_eat-3|.2
9|176a+.6|f_impact-medium-firm|.3
9|176c+.7|f_impact-deep-firm|.4
9|zoom+.1|f_whoosh-slow-hard|.4|2.2
9|gulf|g_ocean_wave-1|.10|5
9|sea|g_ocean_wave-2|.12|4
9|wv+.2|f_foley-fabric-slide|.12
10|sh10+1.5|f_foley-wood-slide|.25
10|182b+1|g_camera-1|.25
10|183b+.3|f_writing-marker-draw|.3|.6
10|183e+.5|f_impact-medium-firm|.28
10|183e+.95|f_impact-medium-firm|.28
10|183e+1.4|f_impact-medium-firm|.28
10|183e+1.85|f_impact-medium-firm|.3
10|post|f_props-doorbell|.18
10|189-.5|g_typewriter-1|.25|.4
10|190-.1|f_writing-pencil-draw|.2
10|191b+1|f_impact-deep-firm|.4
10|hall|g_fridge-1|.08|12
10|192+1.6|g_pop-5|.4
10|bang1+.05|m_explosion_033|.5|1
10|bang1+.5|g_impactMetal_light_001|.3
10|bang1+1.4|g_impactMetal_light_003|.22
10|bang2+.05|m_explosion_034|.65|1.2
10|bang2+.1|g_impactGlass_heavy_001|.4
10|198a+1.5|g_electric-1|.14|1
10|198b+.6|f_bass-sub-drop-short|.35
10|base+1.4|g_generator-2|.14|3.4
10|crunch|g_car_crash-1|.5|1.2
10|crunch+.8|g_clang-3|.25
11|205-.3|f_foley-wood-slide|.3
11|206-.3|f_foley-wood-slide|.3
11|207-.3|f_foley-wood-slide|.3
11|wait-.3|f_foley-wood-slide|.3
11|wait|g_traffic-1|.06|4.6
11|deal+.3|f_celebration-applause-small|.25|2
11|210b+1.5|f_writing-pencil-tick|.3
11|210b+2.5|f_writing-pencil-tick|.3
11|210b+3.7|f_writing-pencil-tick|.3
11|jan|f_props-page-turn|.3
11|214b+.9|g_ding-2|.25
11|run+.4|f_whoosh-fast-hard|.3
11|run+.8|g_footstep_concrete_001|.3
11|run+1.05|g_footstep_concrete_002|.3
11|run+1.3|g_footstep_concrete_003|.3
11|run+1.55|g_footstep_concrete_001|.3
11|run+1.8|g_footstep_concrete_002|.3
11|run+2.05|g_footstep_concrete_003|.3
11|run+2.4|f_props-shop-bell|.3
11|cut|g_scissors-1|.3|.5
11|close+.1|f_zip-in-medium|.16
11|row+.35|f_foley-fabric-slide|.4
11|row+.8|g_cloth2|.35
11|row+1.7|g_page_turn-1|.35
11|row+2.7|g_page_turn-3|.35
11|bell|f_props-shop-bell|.45
11|221-.2|g_impactSoft_heavy_001|.35
11|224c+.3|g_footstep_wood_001|.3
11|224c+.7|g_footstep_wood_002|.3
11|224c+1.1|g_doorClose_2|.4
11|224d+.3|f_foley-paper-touch|.25
11|225b+1|f_impact-medium-firm|.3
11|tab2+.2|f_foley-paper-slide|.4
11|227+1.4|g_crickets-1|.12|.7
12|sky|g_wind-1|.06|7
12|wv2+.9|f_foley-fabric-slide|.12
12|lad+.2|f_foley-wood-slide|.25
12|lad+.7|g_creak1|.2
12|talks|g_bird-1|.10|2
12|240|g_wind-2|.10|1
12|walk|g_footstep_grass_001|.22
12|walk+.5|g_footstep_grass_002|.22
12|walk+1.0|g_footstep_grass_003|.22
12|walk+1.5|g_footstep_grass_001|.22
12|walk+2.0|g_footstep_grass_002|.22
12|walk+.8|g_wing_flap-1|.2
12|243+.6|g_crickets-2|.12|1
12|cup|g_porcelain-1|.2
12|cup+.3|g_porcelain-3|.22
12|cup+.7|g_porcelain-1|.2
12|cup|f_bass-rumble-medium|.3|1.4
12|ops|f_foley-paper-slide|.3
12|ribb|f_foley-paper-touch|.3
12|gen-.15|f_props-shop-bell|.3
12|pock+.2|f_foley-fabric-touch|.35
12|pock+.9|f_foley-fabric-touch|.35
12|pock+1.7|f_foley-fabric-touch|.3
12|rec+.2|f_mechanical-slider-light|.3
12|rec+.6|f_foley-paper-slide|.4
12|haton+1.7|g_footstep_wood_001|.25
12|haton+2.1|g_footstep_wood_002|.22
12|haton+2.6|g_doorClose_1|.3
13|251b+.2|g_crowd-1|.07|3
13|play13|g_creak1|.08
13|play13+1.8|g_creak2|.08
13|night+.2|g_doorOpen_1|.12
13|ring|f_phone-ring-modern|.3|1.4
13|call13-.1|g_pop-1|.2
13|rcp+.05|f_foley-paper-slide|.3
13|tea+1.7|g_pour-1|.25|.8
13|tea+2.7|g_pour-2|.25|.8
13|hold|g_clock_tick-1|.08|3.2
2|27+.3|g_crowd-1|.05|3
4|wash+.2|f_celebration-applause-small|.12|1.4
7|132c+1|g_crowd-1|.10|2.8
9|170c+.3|g_camera-1|.2
9|170c+1.0|g_camera-2|.2
9|170c+1.7|g_camera-1|.18
9|176c+.2|g_gavel-1|.35
10|183d|g_crowd-1|.07|1.6
11|210d+.6|g_crowd-1|.08|1.8'''
for l in L.split('\n'):
    q=l.split('|');ad(int(q[0]),q[1],q[2],float(q[3]),float(q[4]) if len(q)>4 else None,float(q[5]) if len(q)>5 else 1.0)
bed(12,'g_clock_tick-1','gen','end-.3',.10);bed(11,'g_clock_tick-1','cut+1','row',.05);bed(13,'g_campfire-1','night','port',.03)
# ---- music, all Kevin MacLeod (incompetech.com, CC BY 4.0): track|from|to|start second|loudness
MU='''Investigations|0:.3|0:fly|0|.05
Marty_Gots_a_Plan|0:fly|0:rew+.6|67.6|.05
Marty_Gots_a_Plan|0:rew+.7|1:37.0|86|.055|R
Digya|1:37.3|1:56.6|0|.05
Investigations|1:56.7|2:25-.05|0|.05
Marty_Gots_a_Plan|2:26a-.3|2:33b+1.4|102.3|.05
Exotic_Battle|2:drop+1.6|2:hill|0|.05
Investigations|2:hill+.05|2:39-.1|0|.05
Dances_and_Dames|2:39+.9|3:coin|0|.05
Sneaky_Snitch|3:coin|3:bed|0|.05
Investigations|3:bed+.05|3:58-.05|0|.05
Investigations|3:blk+.15|3:59-.1|26|.05
Faceoff|3:nat|3:309-.1|0|.048
Marty_Gots_a_Plan|3:309|3:66d-.1|67.6|.05
Covert_Affair|3:66d+.3|3:end|0|.045
Sneaky_Snitch|4:0|4:69-.1|0|.05
Investigations|4:let|4:72-.1|0|.05
Heroic_Age|4:73a|4:74g|30|.05
Long_Note_One|4:74g|4:78-.1|0|.024
Digya|4:bin|4:wash|24|.045
Dark_Times|4:wash|4:end|0|.04
Carefree|5:0|5:cart|20|.05
Local_Forecast_-_Elevator|5:cart|5:91-.1|0|.047
Expeditionary|5:tent|5:97-.1|0|.045
Night_Cave|5:dg|5:102-.1|0|.045
The_Chamber|5:cold|5:106-.1|0|.036
Desert_City|6:0|6:110-.1|20|.043
Dances_and_Dames|6:ny|6:clink|40|.045
Exotic_Battle|6:street|6:118-.1|0|.045
Fast_Talkin|6:go|6:123-.3|20|.045
Constance|6:rev|6:124c-.1|0|.035
Long_Note_One|6:124d|6:gate|30|.026
Faceoff|7:0|7:135-.1|10|.045
Investigations|7:137a|7:138-.1|0|.048
Digya|7:strip|7:142-.1|0|.045
Covert_Affair|7:six|7:holly|20|.048
Kool_Kats|7:holly|7:149-.1|20|.047
Hard_Boiled|7:150a|7:air|0|.047
Outfoxing_the_Fox|7:air|7:154-.1|0|.047
Expeditionary|8:0|8:bus|0|.043
Constance|8:159a|8:dark|0|.036
Lightless_Dawn|8:irq|8:161-.1|0|.04
Dark_Times|8:war|8:162d-.1|0|.036
Marty_Gots_a_Plan|8:163a|8:168-.1|20|.046
Investigations|9:0|9:173-.1|20|.046
Fluffing_a_Duck|9:guards|9:176a|0|.048
Covert_Affair|9:176a|9:178-.1|40|.046
Invariance|10:0|10:fuel|0|.04
Minima|10:fuel|10:post|20|.043
Local_Forecast_-_Elevator|10:post|10:189-.1|30|.046
Bumbly_March|10:191a|10:hall|20|.047
I_Knew_a_Guy|10:hall|10:195-.1|0|.046
Mystic_Force|10:198a|10:base|0|.042
Americana|10:base|10:201-.1|20|.045
Five_Armies|11:0|11:tab|20|.045
Kool_Kats|11:tab|11:209-.1|40|.046
Carefree|11:deal|11:212-.1|0|.045
Hall_of_the_Mountain_King|11:jan|11:cut|50|.06
Digya|11:row|11:223-.1|34|.04
Invariance|11:left|11:226-.1|40|.042
Aftermath|12:0|12:230b-.1|0|.036
The_Chamber|12:two|12:oct|0|.034
Long_Note_One|12:oct|12:lamp|0|.022
Fluffing_a_Duck|12:talks|12:239-.1|20|.046
Fluffing_a_Duck|12:walk|12:242-.1|26|.048
Fluffing_a_Duck|12:244|12:ref|32|.045
Mystic_Force|12:ref|12:cup|0|.04
Exotic_Battle|12:war12|12:246f-.1|30|.038
Night_Cave|12:ops|12:gen-.3|30|.042
Digya|12:250+1|12:end|0|.04
Invariance|13:0|13:251b+1.8|40|.026
Earth_Prelude|13:252a|13:252c-.1|0|.028
Long_Note_One|13:27.0|13:cls|40|.018
Invariance|13:horm|13:pics|20|.028
Aftermath|13:emp|13:night|20|.026
Digya|13:port|13:ring|0|.036
Desert_City|13:whole|13:263-.1|0|.044
Digya|13:black|13:end-.3|0|.05'''
def at_(s):
    p,a=s.split(':');return T(int(p),float(a) if a=='0' or re.match(r'^\d*\.\d+$',a) else a)
Q=[];ML=MU.split('\n')
for j,l in enumerate(ML):
    q=l.split('|');n,a,b,of,g=q[:5];a,b=at_(a),at_(b);assert b>a,l
    r=subprocess.run(['ffmpeg','-v','error','-stream_loop','2','-ss',of,'-t',str(b-a+25),'-i',f'{P}/mus_{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.float32).astype(float);k=SR//20;h=np.sqrt((x[:len(x)//k*k].reshape(-1,k)**2).mean(1));x=x[max(0,int(np.argmax(h>.3*np.sqrt((h**2).mean())))-1)*k:][:int((b-a+.4)*SR)]   # skip the silent start of a track
    k=SR//2;m=len(x)//k*k;e=np.sqrt((x[:m].reshape(-1,k)**2).mean(1));g=float(g)/max(1e-4,np.sqrt((e[e>.2*e.max()]**2).mean()));x=np.clip(x*g,-.3,.3)
    if 'R' in q[5:]:x=x[::-1].copy()
    stop=j+1==len(ML) or at_(ML[j+1].split('|')[1])-b>.35     # a real stop is short and sharp, a change of piece overlaps
    if stop:x=x[:int((b-a+.1)*SR)]
    k=int(.08*SR);x[:k]*=np.linspace(0,1,k);k=int((.18 if stop else .4)*SR);x[-k:]*=np.linspace(1,0,k);i=int(a*SR);x=x[:NS-i];Mu[i:i+len(x)]+=x;Q.append((a,b))
    if len(x)<(b-a)*SR-SR:print('SHORT',l)
# quiet room air where the music stops, so it never sounds broken
from scipy.signal import lfilter
rm=lfilter([1],[1,-.97],np.random.default_rng(4).normal(0,1,NS));rm*=.0045/rm.std();ga=np.ones(NS);[ga.__setitem__(slice(int(a*SR),int(b*SR)),.0) for a,b in Q];k=SR//4;cs=np.cumsum(np.pad(ga,(k//2,k//2),'edge'));A+=rm*((cs[k:]-cs[:-k])/k)[:NS]
g_=[(b,Q[i+1][0]-b) for i,(a,b) in enumerate(Q[:-1]) if Q[i+1][0]-b>.35];L_=sorted(b-a for a,b in Q)
print('music',round(sum(L_)/TOT*100),'% pieces',len(Q),'per min',round(len(Q)/TOT*60,1),'median',round(L_[len(L_)//2],1),'longest',round(L_[-1],1),'stops',len(g_),'median stop',round(sorted(x for _,x in g_)[len(g_)//2],1));print('long stops',[(round(a,1),round(x,1)) for a,x in g_ if x>8])
# ---- voices
def voice(t,f,k=1):
    x,r=sf.read(f);x=x if x.ndim==1 else x.mean(1);g=np.gcd(r,SR);x=resample_poly(x,SR//g,r//g);q=np.abs(x);x=x*(.115/np.sqrt((x[q>.05*q.max()]**2).mean()));x=np.tanh(x*1.4)/1.4*k;i=int(t*SR);x=x[:NS-i];Vo[i:i+len(x)]+=x;dk[max(0,i-2400):i+len(x)]=.5
s=open(H+'/tl.js').read()
for l in json.loads(s[len('const TL='):s.index(';window.MO')])['L']:
    if T(1,l['a']) is not None and l['id'] not in('n1','a2') and l['a']>=37:voice(T(1,l['a']),f"{P}/tvo/{l['id']}.wav",1.2 if l['id'] in('g1','g2') else 1)
for p in TL:
    for l in TL[p]['L']:voice(OFF[p]+l['a'],f"{P}/tv9/{l['id']}.wav",1.2 if l['id'] in('h1','h3','h6') else 1)
k=9600;cs=np.cumsum(np.pad(dk,(k//2,k//2),'edge'));dk=(cs[k:]-cs[:-k])/k;dk=dk[:NS]
os.makedirs(P+'/snd',exist_ok=True)
for nm,X in(('music',A[:len(dk)]*dk*.85+Vo[:len(dk)]+Mu[:len(dk)]*(.8+(dk-.5)*.4)),('nomusic',A[:len(dk)]*dk*.85+Vo[:len(dk)])):
    X=np.tanh(X*1.1)/1.1;X=np.stack([X,X],1);sf.write(f'{P}/snd/{nm}.wav',X/max(1,np.abs(X).max()),SR)
json.dump({'off':OFF,'tot':TOT,'O1':O1},open(P+'/snd/off.json','w'));print('total',TOT,'opening',O1,{k:round(v,2) for k,v in OFF.items()})
