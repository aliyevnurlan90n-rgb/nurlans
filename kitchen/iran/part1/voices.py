# temporary voices + phoneme timing -> lines.js.  python voices.py <model dir> <wav dir>
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D,O=sys.argv[1:3];os.makedirs(O,exist_ok=True);H=os.path.dirname(os.path.abspath(__file__));K=Kokoro(D+'/k.onnx',D+'/voices.bin')
V=dict(NA='am_michael',TR='am_adam*.95',TH='bf_emma*.97',IR='am_fenrir*.96',FA='af_bella*1.03',AM='am_eric*1.02',KI='bm_lewis*1.08',BR='bm_george*1.04',RU='am_onyx*.88',SU='am_liam*1.0',PR='bm_fable*1.1',SH='am_puck*1.12',MO='bm_daniel*.84')
# id who speed text
S='''a1 TR 1.02 He has a nuclear reactor.
a2 TH 1.0 And where did he get it?
a3 IR .98 It was a gift.
a4 TR 1.12 A GIFT?! What kind of complete IDIOT would give him a
a5 TH .98 To my best friend. Love, America.
a6 TR .84 Beautiful handwriting.
a7 TH 1.0 Any other gifts?
a8 TH .98 Oh, that's sweet.
a9 TH 1.0 How many are there?
b1 IR .95 Seventy-nine.
b2 FA 1.05 Chicken or fish?
b3 TR .92 Fish.
b4 TH 1.0 Did you keep the receipt?
b5 IR .95 I ordered eighty.
b6 TH 1.02 So. You were best friends. When did it all go wrong?
b7 TR 1.0 Nineteen seventy-nine.
b8 IR 1.0 Nineteen fifty-three.
b9 TR .95 What happened in nineteen fifty-three?
n1 NA 1.16 Today, Iran and America are enemies. But once, they really were best friends.
n2 NA 1.14 To see what went wrong, you need two facts. Iran never forgets. And America never remembers.
c1 AM 1.12 Hi! Have we met?
c2 IR .95 Seventy-nine jets.
n3 NA 1.2 Our story starts in 1901. Iran had oil. It just didn't know it yet. It also had a king, who loved expensive holidays, and had run out of money.
c3 IR 1.0 Where's my horse?
c4 KI 1.05 What horse?
n4 NA 1.18 Then a British man arrived, with a suitcase full of cash.
d1 BR 1.05 Your Majesty. For all your oil, for sixty years, we can offer
d2 KI 1.15 FIFTY pounds!
d3 BR 1.05 Sorry?
d4 KI 1.1 Fine! FORTY!
d5 BR 1.1 Sir, you're going down.
d6 KI 1.12 You're good. THIRTY, and I'll give you the chair!
d7 KI 1.05 TEN! And the PIANO!
d8 KI .9 Five.
d9 BR 1.16 TWENTY thousand! Take it! Go HOME!
e1 KI .9 Destroyed him.
n5 NA 1.2 And that was the real deal. Twenty thousand pounds, some shares, and sixteen percent of the profit. For sixty years.
n6 NA 1.18 The British searched for seven years. They found sand. So London said, stop. Come home. And then
e2 IR 1.0 I'd like it back, please.
e3 BR .95 No.
e4 IR 1.0 Could I see how much you're making?
e5 BR .95 No.
e6 IR .98 Why not?
e7 BR .95 You'd be upset.
e8 TR 1.0 And that was nineteen fifty-three?
e9 IR .95 Nineteen oh eight.
f1 TR .98 There's MORE?
n7 NA 1.18 On the other side was Russia. Russia already had more land than it could use. So, naturally, it wanted more.
f2 RU .95 Nice garden.
f3 IR 1.0 Thank you.
f4 RU .98 Why are you in my house?
f5 BR 1.1 We agreed he'd be in MY house!
n8 NA 1.18 In 1907, they divided Iran on a map. Iran got a letter about it. Afterwards.
n9 NA 1.2 Iran needed an army. An army needs money. Money needs taxes. And the rich had a very clever way of not paying taxes. They didn't pay them.
na NA 1.14 So Iran asked for help from somebody honest. Somebody who didn't want anything. America.
nb NA 1.05 Yes. That was a real sentence once.
g1 SU .98 Hello. I'm here about the tax.
nc NA 1.18 This is Morgan Shuster, from Washington. He didn't bring soldiers. He brought something much worse. A list.
g2 SU 1.05 You owe eleven years of tax.
g3 PR 1.05 I'm a painting.
g4 SU .98 The painting is sweating.
g5 PR 1.08 It's a WATERCOLOUR.
nd NA 1.16 And it worked! Iran loved him. Russia did not.
g6 RU 1.0 We are the RUSSIAN ARMY!
g7 SU .95 Take a number.
g8 SU 1.0 How old is he?
g9 RU .95 Six.
h1 SU 1.0 Then I need a parent's signature.
h2 RU .85 Hello, Missus Cannon.
ne NA 1.18 Russia really did send an army to remove one tax man. But Iran remembered him.
h3 IR .92 America. Nice.
h4 TR 1.05 So THAT was nineteen fifty-three!
h5 IR .95 Nineteen eleven.
nf NA 1.18 Skip thirty years. World War Two. Iran said, we're neutral. Please leave us alone.
ng NA 1.2 Britain and Russia needed the railway. So they threw out the king, and gave the job to his son. Different king. Same chair.
i1 SH 1.02 So, I'm the boss?
nh NA 1.14 Remember him. He's going to run away. Twice.
ni NA 1.18 After the war, Russia forgot to leave. So America asked nicely.
i2 AM .95 Get OUT.
i3 IR .92 America. VERY nice.
nj NA 1.2 But Britain still had the oil. Some years, the British government made more from it than Iran did.
i4 BR 1.0 Sorry. That's mine too.
nk NA 1.18 So in 1951, parliament voted. The oil is ours. And Iran chose a leader who wasn't going to ask nicely.
nl NA 1.14 Mohammad Mossadegh. He was brilliant, he was honest, and he really did run the country from his bed. In pyjamas.
j1 BR 1.12 Stand up and say that!
j2 MO .9 No. You lie down and hear it.
j3 BR 1.05 I have WARSHIPS.
j4 MO .9 I have the blanket.
j5 AM 1.0 I LOVE this guy.
nm NA 1.18 America really did like him. Time magazine made him Man of the Year. And for the first time ever, Iran didn't write zero.
nn NA 1.18 But Britain did have warships. They stopped people from buying the oil. So Iran was rich. And broke.
k1 IR .9 Will they let us keep it?
k2 MO .85 No.
k3 IR .9 Then why try?
k4 MO .82 Because it's ours.
no NA 1.12 But Britain wanted him gone. And it couldn't do it alone. So it called Iran's best friend.
k5 TR .88 Oh no.
k6 IR .85 Nineteen fifty-three.'''
def say(v,s,x):
    v,_,p=v.partition('*');p=float(p or 1);x=re.sub(r"\b[A-Z']{3,}\b",lambda m:m[0].lower(),x).replace('1901','nineteen oh one').replace('1907','nineteen oh seven').replace('1951','nineteen fifty-one').replace('Mossadegh','Mosaddeck');x=x[0].upper()+x[1:]
    la='en-gb' if v[0]=='b' else 'en-us';ph=K.tokenizer.phonemize(x,la);y,r=K.create(ph,voice=v,speed=s/p,lang=la,is_phonemes=True,trim=False)
    if p!=1:y=np.interp(np.arange(0,len(y),p),np.arange(len(y)),y)
    e=np.where(np.abs(y)>.012)[0];return y[max(0,e[0]-240):e[-1]+1200],r,ph
# mouth shapes: . closed rest, M pressed, F lip under teeth, A wide, E smile, O round, U small round, S narrow teeth, L tongue
MAP={**dict.fromkeys('mbp','M'),**dict.fromkeys('fv','F'),**dict.fromkeys('ɑaæʌɐA','A'),**dict.fromkeys('eɛiɪIəɜɚEᵻ','E'),**dict.fromkeys('ɔoɒOYQ','O'),**dict.fromkeys('uʊwWɹr','U'),**dict.fromkeys('szʃʒʤʧtdnkɡgŋhjT','S'),**dict.fromkeys('lðθɾ','L')}
W=dict(M=.8,F=.9,A=1.5,E=1.05,O=1.5,U=.95,S=.75,L=.7)
def align(ph,y,r):
    # words share voiced time; commas and full stops take the real pauses of the recording
    m=r//100;e=np.array([np.sqrt((y[i:i+m]**2).mean()) for i in range(0,len(y),m)]);e/=e.max();quiet=e<.06
    groups=[g for g in re.split(r'[.,?!;:—]+',ph) if g.strip()];runs=[];i=0
    while i<len(e):
        if quiet[i]:
            j=i
            while j<len(e) and quiet[j]:j+=1
            if i>3 and j<len(e)-3:runs.append((j-i,i,j))
            i=j
        else:i+=1
    import itertools
    A0=int(np.argmax(~quiet));Z0=len(e)-int(np.argmax(~quiet[::-1]));wt=[sum(W[MAP[q]] for q in g if q in MAP)+.6 for g in groups];best=None
    for C in itertools.combinations(sorted(runs,reverse=True)[:9],len(groups)-1):
        C=sorted(C,key=lambda q:q[1]);p=A0;L=[]
        for _,i,j in C:L.append(i-p);p=j
        L.append(Z0-p);z=sum(L);er=sum((l/z-w/sum(wt))**2 for l,w in zip(L,wt))*40-sum(q[0] for q in C)/100
        if best is None or er<best[0]:best=(er,C)
    cut=best[1] if best else [];a=int(np.argmax(~quiet));z=len(e)-int(np.argmax(~quiet[::-1]));seg=[];p=a
    for _,i,j in cut:seg.append((p,i));p=j
    seg.append((p,z));out=[[0,'.']]
    if len(seg)!=len(groups):groups=[' '.join(groups)];seg=[(a,z)]
    words=[]
    for g,(i,j) in zip(groups,seg):
        L=[];ws=g.split()
        for wi,w in enumerate(ws):
            first=True
            for ch in w:
                if ch=='ː' and L:L[-1][1]*=1.35
                elif ch=='ˈ':pass
                elif ch in MAP:L.append([MAP[ch],W[MAP[ch]],first]);first=False
        if L:L[-1][1]*=1.5
        tot=sum(l[1] for l in L);t=i
        for s,w,f in L:
            if f:words.append(round(t/100,3))
            if out[-1][1]!=s:out.append([round(t/100,3),s])
            t+=w/tot*(j-i)
        out.append([round(j/100,3),'.'])
    return out,words
R={};ONLY=sys.argv[3:]
if ONLY:R=json.loads(open(H+'/lines.js').read()[9:-1])
ORD=[l.split(' ',1)[0] for l in S.split('\n')]
for l in S.split('\n'):
    i,w,s,x=l.split(' ',3)
    if ONLY and i not in ONLY:continue
    y,r,ph=say(V[w],float(s),x);sf.write(f'{O}/{i}.wav',y,r);m,wd=align(ph,y,r);R[i]=dict(w=w,d=round(len(y)/r,3),x=x,m=m,wd=wd)
open(H+'/lines.js','w').write('const LN='+json.dumps({k:R[k] for k in ORD},ensure_ascii=False)+';')
print('total speech',sum(R[k]['d'] for k in ORD),{k:R[k]['d'] for k in ORD})
