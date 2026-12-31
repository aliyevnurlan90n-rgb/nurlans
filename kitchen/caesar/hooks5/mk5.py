# five test openings: temporary voices + timelines (60 s each). python mk5.py <model> <voices>
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True);K=None;H=os.path.dirname(os.path.abspath(__file__))
V=dict(NA='am_michael',MW='bf_isabella',FA='bm_daniel',MO='bf_emma',VN='af_heart',BA='af_sky*1.25',KC='af_sky*1.12',SO='am_puck',PE='af_sky*1.5',TM='am_puck*1.35',DO='bm_fable',SA='bm_george',SB='bm_lewis',SC='bm_daniel*.92',KJ='bm_lewis*1.05',PH='bm_fable*.92')
S='''=1
.3 a1 MW 1.1 He's coming! He's coming!
2.9 a2 FA 1.1 Is everything okay?!
4.5 a3 MW 1.1 HE'S CROWNING!
6.4 a4 FA 1.0 HE'S WHAT?!
12.7 a5 CW 1.0 NO KINGS! NO KINGS! NO KINGS!
30.6 a6 FA .9 ...Oh no.
34.6 a7 MO 1.0 It's been twelve minutes.
37.4 n1 NA 1.15 The Romans had a bit of a thing about kings.
40.4 n2 NA 1.15 And this little guy was going to be a bit of a problem.
48.2 n3 NA 1.22 In 100 BC, Julius Caesar was born into one of Rome's oldest aristocratic families.
53 n4 NA 1.22 His family claimed they were descended from the goddess Venus.
57.3 v1 VN 1.1 I'm going to need a minute.
=2
.4 n1 NA 1.15 Julius Caesar suffered his first major military defeat at the age of six months.
5.4 a1 MO 1.1 Open wide! Here comes the little boat!
10.8 a2 BA 1.0 FIRE!
14.7 a3 SO 1.1 ABANDON SPOON!
17.2 a4 FA 1.1 How's breakfast going?
18.8 a5 MO 1.1 We've lost six ships and two hundred men.
21.7 a6 FA 1.05 What about the peas?
23.8 a7 MO .95 The peas have joined him.
27.2 a8 CP 1.0 CAESAR! CAESAR! CAESAR!
33.2 a9 MO .9 Right.
40.2 b1 MO 1.0 Now eat your vegetables.
43 b2 PE .95 You promised us independence.
46.7 b3 PE 1.0 NOOOO!
52.1 n2 NA 1.2 In 100 BC, Rome welcomed a child who would eventually conquer much of Gaul.
56.4 n3 NA 1.2 But first, he'd have to survive breakfast.
=3
.4 n1 NA 1.2 In 100 BC, Julius Caesar was born into a perfectly normal Roman family.
4.6 a1 FA 1.1 Who's a good little boy? Who's a good little boy?
7.8 a2 FA 1.1 Ha! I've got your nose!
11.5 a3 FA .9 It's... it's a game.
21.2 a4 FA 1.0 Where's the house?
25.2 a5 TM 1.0 What's happening?!
27.1 a6 MO 1.0 JULIUS!
28.1 a7 MO 1.1 Give your father his house back!
33.2 a8 FA 1.05 Okay. Let's never do that again.
43.4 a9 MO 1.0 JULIUS!
52.6 n2 NA 1.25 As you might have guessed, Julius would develop something of a reputation for taking other people's stuff.
57.8 n3 NA 1.2 Especially their countries.
=4
.3 a1 MO 1.1 GET HIM OUT!
1.6 a2 DO 1.15 Of course, madam. Immediately.
4.3 a3 DO 1.05 All those in favor of delivering the baby?
9 a4 SA 1.0 I OBJECT!
10.1 a5 MO 1.1 WHAT?!
10.9 a6 SA 1.25 We haven't discussed the economic consequences of another Roman citizen!
14.9 a7 SB 1.2 Before we proceed, I'd like to propose a committee.
17.6 a8 SC 1.1 A committee to discuss what?
19.3 a9 SB 1.05 Whether we need a committee.
22.4 n1 NA 1.2 You see, Rome was a republic.
24.2 n2 NA 1.2 And sometimes, making important decisions could take a little while.
34.4 b1 DO .95 All right. We've finally reached a decision.
38.9 b2 KJ 1.1 Mother, have you seen my sandals?
42.4 b3 SA 1.1 Wait... when were you born?!
44.4 b4 KJ 1.0 Eighteen years ago.
46.1 b5 SA 1.1 But we haven't approved that!
47.9 b6 KJ 1.0 Yeah, I noticed.
51.6 b7 MO .95 That's my boy.
56.6 n3 NA 1.2 Julius and the Senate had a complicated relationship.
=5
.3 n1 NA 1.25 Long before Julius Caesar conquered Gaul, he attempted something considerably more difficult.
5.6 a1 MO 1.1 No cookies before dinner, Julius.
8.1 a2 KC 1.0 Understood, Mother.
19.2 a3 MO .9 Julius.
21.2 a4 MO .95 Get out of the horse.
24 a5 SO 1.0 She's onto us, sir.
31.6 a6 PH 1.0 Where am I?
34.2 a7 MO 1.05 WHERE'S JULIUS?!
35.9 a8 SO 1.0 Oh. He's not in here.
38.2 a9 MO 1.0 What?
39.4 b1 SO .95 We're the distraction.
44.6 b2 KC .95 Excellent work, gentlemen.
48.4 b3 KC 1.1 RETREAT! RETREAT!
52 n2 NA 1.15 Unfortunately for Julius, his mother was also an excellent general.'''
def tts(v,s,x):
    global K
    K=K or Kokoro(D+'/k.onnx',D+'/voices.bin');v,_,p=v.partition('*');p=float(p or 1);x=re.sub(r"\b[A-Z']{3,}\b",lambda m:m[0].lower(),x).replace('100 bc','one hundred B C').replace('100 BC','one hundred B.C.').lstrip('.');x=x[0].upper()+x[1:]
    y,r=K.create(x,voice=v,speed=s/p,lang='en-gb' if v[0]=='b' else 'en-us')
    if p!=1:y=np.interp(np.arange(0,len(y),p),np.arange(len(y)),y)
    e=np.where(np.abs(y)>.012)[0];return y[max(0,e[0]-300):e[-1]+1200],r
def crowd(w,pea):
    n=0;out=None;rg=np.random.RandomState(3)
    for i,v in enumerate(['am_adam','am_onyx','bm_george','bm_lewis','am_fenrir','am_puck']):
        y,r=tts(v+'*%.2f'%(rg.uniform(1.5,1.9) if pea else rg.uniform(.85,1.12)),1.05,w)
        if out is None:out=np.zeros(int(3.2*r))
        for q in range(2):
            for k in range(3):a=int((k*1.0+rg.uniform(0,.08))*r);z=out[a:a+len(y)];z+=y[:len(z)]*rg.uniform(.5,1)
    return out/np.abs(out).max()*.6,r
for b in S.split('=')[1:]:
    n,*ls=b.strip().split('\n');t=0;L=[]
    for l in ls:
        a,i,w,s,x=l.split(' ',4);f=f'{O}/{n}_{i}.wav'
        if not os.path.exists(f):y,r=crowd('No kings!' if w=='CW' else 'Caesar!',w=='CP') if w in('CW','CP') else tts(V[w],float(s),x);sf.write(f,y,r)
        y,r=sf.read(f);a=max(float(a),t);d=len(y)/r;m=r//30;lv=[float(np.sqrt((y[k:k+m]**2).mean())) for k in range(0,len(y),m)];mx=max(lv);P=[];c='';k=0
        for q in x.split():
            if c and (len(c)+len(q)>22 or c[-1] in '.!?,'):P.append(c);c=q
            else:c=(c+' '+q).strip()
        P.append(c);tot=sum(map(len,P));o=[]
        for q in P:o.append([round(k/tot,3),q,1 if re.search(r"[A-Z]{3}",q) else 0]);k+=len(q)
        if a>float(l.split()[0])+.01:print(n,i,'late',round(a-float(l.split()[0]),2))
        L.append(dict(id=i,w=w,a=round(a,3),b=round(a+d,3),x=x,p=o,m=[round(v/mx,2) for v in lv]));t=a+d+.08
    print(n,'ends',round(t,2),flush=True);open(f'{H}/tl/{n}.js','w').write('var TL='+json.dumps(dict(sc='h'+n,dur=60,L=L,M={},K=[]))+';')
