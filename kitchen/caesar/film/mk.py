# voices + timelines. python mk.py <model folder> <voice folder> [ids to say again]   part a = birth, part b = pirates
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
H=os.path.dirname(os.path.abspath(__file__));D,O=sys.argv[1:3];K=None;os.makedirs(O,exist_ok=True)
V=dict(NA='am_michael',NU='bf_emma',FA='am_puck',MO='af_bella',NE='bm_fable',BB='af_sky',JC='bm_lewis',CA='am_santa',BP='am_onyx')
A="""0
+.12
a1 NU 1.12 One more push!
+.12
@cry
+1.55
a2 NU 1.05 Congratulations! It's a BOY!
+.3
a3 FA 1.0 My son!
+.4
a4 NU 1.0 That's twenty coins.
+.12
@stop
+.95
@eye
+1.0
a5 JC .82 Twenty?
+.25
@tow
+1.15
a6 JC .92 Do you know who I AM?
+.3
a7 FA 1.08 NO! You're four MINUTES old!
+.55
a8 JC .95 FIFTY.
+.45
a9 FA 1.12 You can't go UP! I'M paying!
+.45
b1 NU .95 I like him.
+.35
@purse
+2.3
@chair
+1.25
b2 FA .9 No.
+.4
@c1
+.8
@c2
+.8
@c3
+1.0
b3 MO .95 Am I included?
+1.35
@empty
+1.5
b4 FA .92 He's four minutes old. And I'm BROKE.
+1.9
b5 FA .95 Well, at least he can't do this to all of Rome.
+.55
@turn
+1.5
@smile
+1.8
@title
+3.2
n1 NA 1.15 Okay. Babies can't talk. But the rest is worse.
+.25
@city
n2 NA 1.15 That baby really did spend everybody's money.
+.2
n3 NA 1.12 He really did take all of Rome.
+.35
n4 NA 1.05 And then, he broke it.
+1.3"""
B="""0
+.12
p1 CA 1.08 Twenty talents of silver! Or you NEVER go home!
+.7
p2 JC .9 ...Twenty?
+.65
p3 CA .95 Too much?
+.45
p4 JC .95 Do you know who I AM?
+.4
p5 CA 1.0 No.
+.5
p6 JC 1.0 FIFTY!
+1.1
p7 BP .95 Can he DO that?
+.5
@d5
+1.7
@snz
+1.0
p8 JC .9 Shhh.
+.35
@tip
+2.4
@d20
+1.1
q1 JC .85 O sea. You are wet.
+.6
q2 JC .9 The end.
+1.3
q3 JC .9 Barbarians.
+.5
q4 BP .95 I liked the WET part.
+.6
@d38
+1.7
r1 CA .95 You are free.
+.5
r2 CA .92 Will you write to us?
+.45
r3 JC .98 No. I will come back with ships, and arrest ALL of you.
+1.1
@lol
+2.0
r4 CA 1.0 He's SO funny!
+.3
@bye
+3.4
@ret
+1.7
r5 BP .95 Aww. He forgot something.
+.5
@one
+1.1
@all
+2.4
r6 JC .85 Hello.
+1.2
@title
+3.1
n1 NA 1.15 That really happened. And he wasn't joking.
+1.2"""
again=set(sys.argv[3:])
def say(i,s,x,sp):
    global K;f=f'{O}/{i}.wav'
    if os.path.exists(f) and i not in again:return sf.read(f)
    K=K or Kokoro(D+'/k.onnx',D+'/voices.bin')
    y=x.replace('...',' ').strip();y=re.sub(r"\b[A-Z]{2,}\b",lambda m:m[0].lower(),y);y=y[0].upper()+y[1:]
    a,r=K.create(y,voice=V[s],speed=sp,lang='en-gb' if V[s][0]=='b' else 'en-us')
    if s=='BB':a=np.interp(np.arange(0,len(a),1.5),np.arange(len(a)),a)
    e=np.abs(a);z=np.where(e>.02*e.max())[0];a=a[max(0,z[0]-int(.02*r)):z[-1]+int(.07*r)];sf.write(f,a,r);return a,r
for n,src in(('a',A),('b',B)):
    t=0;M={};L=[];MO={};wc=0
    for q in src.split('\n')[1:]:
        if q[0]=='+':t+=float(q[1:]);continue
        if q[0]=='@':M[q[1:]]=round(t,3);continue
        i,s,sp,x=q.split(' ',3);y,r=say(i,s,x,float(sp));d=len(y)/r
        L.append(dict(id=i,s=s,x=x,a=round(t,3),b=round(t+d,3)));M[i]=round(t,3);t+=d;wc+=len(x.split())
        h=r/12;e=np.array([np.sqrt((y[int(j*h):int((j+1)*h)]**2).mean()+1e-12) for j in range(int(np.ceil(len(y)/h)))]);e/=np.percentile(e,92);MO[i]=''.join('0' if u<.16 else '1' if u<.45 else '2' if u<.82 else '3' for u in e)
    M['end']=round(t,3);open(f'{H}/tl{n}.js','w').write('window.PART=.5;const TL='+json.dumps(dict(L=L,M=M,dur=M['end']))+';window.MO='+json.dumps(MO)+';')
    print(n,M['end'],'s',wc,'words')
