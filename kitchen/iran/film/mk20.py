# voices + timelines for the new opening (script v4, chapters 0-3 = parts 20-23).  python mk20.py <model folder> <voice folder> [ids to say again]
import sys,os,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
H=os.path.dirname(os.path.abspath(__file__));D,O=sys.argv[1:3];K=None
V=dict(NA='am_michael',TR='am_santa',IR='am_onyx',TH='bf_emma',DM='am_puck',SU='am_fenrir',RK='bm_fable',BM='bm_george',KG='bm_lewis',CS='bm_daniel',MQ='bm_lewis',PH='am_puck',IK='am_adam',BG='am_echo',KR='am_liam',YS='am_eric',SH='am_eric',RP='am_puck',MN='am_echo',TU='am_onyx',AM='am_liam')
NS=1.24
S20="""0
+.12
z1 TR 1.12 HE STARTED IT!
=z2 IR 1.05 HE STARTED IT!
+.75
z3 TH .92 ...I only said hello.
+.65
a2 TR 1.0 He has a nuclear program.
+.4
a3 TH .98 I see. And where did he get that?
+.6
@quiet
+.35
a4 IR .92 It was a present.
+.3
a5 TR 1.0 From WHO?!
+.75
a6 IR .85 ...You.
+.25
@pen
+1.0
a7 TH 1.0 You gave him a nuclear REACTOR?
+.45
a8 TR .98 Did I sign the card?
+.25
@pho
+.5
a9 IR .9 "To my best friend."
+1.3
@phx
+1.45
b1 TH 1.0 Okay. Any other presents?
+.35
b2 IR .88 Some jets.
+.45
@jet1
+2.0
b3 TH .98 HOW many jets?
+.4
b4 IR .92 Seventy-nine.
+.3
@jets
+3.3
b5 TR .97 Well, at least we never gave him MISSILES.
+.5
@look
+1.5
@mis
+2.3
b6 TR 1.0 WE GAVE HIM MISSILES?!
+.35
b7 IR .9 They came with a cake.
+.35
@door
+1.1
b8 DM 1.0 Cake for Iran?
+.75
@full
+2.5
@pop
+.5
b9 TH .9 And when did it all go wrong?
+.35
c1 TR .9 1979.
=c2 IR .9 1953.
+.35
@eye
+1.35
c3 TH .95 ...Let's rewind.
+.35
@title
+3.0
@real
+.1
n1 NA 1.24 The reactor. The jets. The missiles. The cake. All of that really happened.
+.12
@war
n2 NA 1.24 And now these two are at war. So what went wrong?
+.2
@rew
+2.3"""
S21="""0
+.35
d1 NA 1.24 Once, Iran really liked Americans.
+.15
d2 NA 1.24 In 1911, Iran was broke.
+.35
@moth
+.5
d3 NA 1.24 So it hired a man from Washington, to fix its money. His name was Morgan Shuster.
+.3
@rich
+.25
e1 SU 1.0 Rich people should pay tax.
+.3
e2 RK .95 What's tax?
+.2
e3 SU 1.0 You give money to the country.
+.75
e4 RK .92 ...And then it gives it back?
+.7
@eight
d4 NA 1.24 He lasted eight months.
+.2
@emp
d5 NA 1.24 The two big empires next door, Russia and Britain, forced him out.
+.75
@nice
d6 NA 1.22 But Iranians remembered. The American was the nice one.
+.6"""
S22="""0
+.1
f1 NA 1.24 Forty years later, Iran was sitting on a sea of oil.
+.2
@pipe
f2 NA 1.24 But a British company got most of the money.
+.25
q1 MN 1.0 How much is ours?
+.2
q2 BM .98 A little.
+.2
q3 MN 1.0 Can we see the numbers?
+.25
q4 BM .92 No.
+.35
@sold
f3 NA 1.24 An old king had sold it the rights. He was not good at this.
+.2
@king
f4 BM 1.0 Twenty thousand pounds.
+.12
f5 KG 1.05 DONE!
+.15
f6 CS 1.1 You didn't even pretend to walk away!
+.45
@mq
f7b NA 1.24 So Iran chose a new prime minister. Mohammad Mossadegh.
+.2
@bal
f9b MQ 1.0 The oil is OURS!
+1.3
f10 MQ .95 Good. Back to bed.
+.35
@bed
f8b NA 1.24 He really did run Iran from his bed. In pajamas.
+.35
@sea
g1 NA 1.24 Britain was furious. It sent warships, and scared away the buyers.
+.12
@lect
g2 NA 1.2 And that's all you need to know about Britain.
+.3
g3 BM 1.0 I had a speech.
+.2
g4 NA 1.1 Bye, Britain.
+.9
@usa
g5b NA 1.24 But America liked him.
+.75
@tru
+.2
t1 TU 1.0 Nice pajamas.
+.2
t2 MQ .95 Thank you.
+.3
@lib
g7 NA 1.24 He visited the Liberty Bell.
+.2
t3 MQ .95 It's broken.
+.25
t4 AM 1.0 We know.
+.35
@pho
+.3
h1 PH 1.05 Could you stand up for the photo, sir?
+.4
h2 MQ .92 No.
+.3
h3 PH 1.0 PERFECT!
+.35
@cov
g8b NA 1.24 Time magazine made him Man of the Year.
+.4
@off
h4b NA 1.24 America and Iran were friends. Then America did what it does every few years.
+.25
@spin
+1.5
h5 NA 1.15 It changed presidents.
+.45
h6 BM 1.0 Psst. That man in the pajamas. Communist.
+.25
h7 IK 1.0 He's a COMMUNIST?!
+.3
h8 BM .95 He might be. One day. If it's raining.
+.45
h9 IK 1.05 GET THE PLANE!
+.3
i1 NA 1.1 I said BYE, Britain.
+.85
@sov
i2b NA 1.24 He wasn't a communist. But America was scared of the Soviets. And they lived right next door.
+.15
@plan
i3 NA 1.2 So it made a secret plan. To get rid of its own Man of the Year.
+.9"""
S23="""0
+.15
j1 NA 1.2 The CIA sent one of its best men. His name was Kermit.
+1.5
@bord
j2 NA 1.24 At the border, he later said, a sleepy guard copied his name from the wrong line of his passport.
+.3
j3 BG .92 Welcome to Iran, Mister... Scar On Right Forehead.
+.55
j4 KR 1.0 Please. Mister Scar On Right Forehead was my father.
+.6
@shah
j5 NA 1.24 Iran also had a king. The Shah. He was young, he was nervous, and only he could fire Mossadegh.
+.3
@car
j5b NA 1.24 Kermit says he came to see him at night, hiding under a blanket.
+.7
j6b KR 1.0 You only have to sign one letter.
+.25
j7 YS 1.0 What if it goes wrong?
+.3
j8 KR 1.0 Do you own a plane?
+.4
j9 YS .95 ...Yes.
+.25
k1 KR 1.05 Then it can't go wrong.
+.5
@mid
k2 NA 1.24 He signed. At midnight, an officer took the letter to Mossadegh's house. A total surprise.
+.3
@knk
+1.0
k3 MQ .95 You're late.
+.6
@arr
k4 NA 1.24 He already knew. The officer was arrested. And the Shah did what any brave king would do.
+.3
@fly
+1.9
@home
k5 NA 1.24 Washington told Kermit to come home.
+.3
k6 KR 1.0 Sorry. Bad line.
+1.1
@crowd
k7 NA 1.18 Days later, the streets filled with crowds. Some were paid. Some really wanted the Shah.
+.2
@tank
k8 NA 1.12 Then came tanks. Around two to three hundred people were killed.
+.3
@jail
k9 NA 1.15 Mossadegh went to prison, and then stayed locked in his home until he died.
+.7
@rome
l1 NA 1.24 In Rome, reporters found the Shah having lunch.
+.25
l2 RP 1.05 Your Majesty! You won!
+.75
l3 SH 1.05 I knew it! They love me!
+.35
l4 NA 1.24 That's pretty much what he said.
+.4
@room
+.3
m1 TH 1.0 You removed his prime minister. Did you ever tell him it was you?
+.4
m2 IK 1.0 I was going to.
+.25
m3 TH 1.0 When?
+.4
m4 IK .95 Sixty years later.
+.25
m5 IR 1.05 I KNEW IT WAS YOU!
+.6
@day
l5 NA 1.08 Remember this day. Iran did.
+1.3"""
again=set(sys.argv[3:])
def say(i,s,x,sp):
    global K;f=f'{O}/{i}.wav'
    if os.path.exists(f) and i not in again:return sf.read(f)
    K=K or Kokoro(D+'/k.onnx',D+'/voices.bin')
    y=x.replace('"','').replace('...',' ' if x[:3]=='...' else ', ').strip();y=re.sub(r"\b[A-Z]{3,}\b",lambda m:m[0] if m[0]=='CIA' else m[0].lower(),y);y=y[0].upper()+y[1:]
    y=y.replace('1979','Nineteen seventy-nine').replace('1953','Nineteen fifty-three').replace('1911','nineteen eleven').replace('Shuster','Shooster').replace('Mossadegh','Mosadeck').replace('mr.','mister')
    a,r=K.create(y,voice=V[s],speed=sp,lang='en-gb' if V[s][0]=='b' else 'en-us');e=np.abs(a);z=np.where(e>.02*e.max())[0];a=a[max(0,z[0]-int(.02*r)):z[-1]+int(.07*r)];sf.write(f,a,r);return a,r
for n,src in((20,S20),(21,S21),(22,S22),(23,S23)):
    t=0;M={};L=[];MO={};la=0;wc=0
    for q in src.split('\n')[1:]:
        if q[0]=='+':t+=float(q[1:]);continue
        if q[0]=='@':M[q[1:]]=round(t,3);continue
        same=q[0]=='=';i,s,sp,x=q.lstrip('=').split(' ',3);y,r=say(i,s,x,float(sp));d=len(y)/r;a=la if same else t;la=a
        L.append(dict(id=i,s=s,x=x,a=round(a,3),b=round(a+d,3)));M[i]=round(a,3);t=max(t,a+d);wc+=len(x.split())
        h=r/12;e=np.array([np.sqrt((y[int(j*h):int((j+1)*h)]**2).mean()+1e-12) for j in range(int(np.ceil(len(y)/h)))]);e/=np.percentile(e,92);MO[i]=''.join('0' if u<.16 else '1' if u<.45 else '2' if u<.82 else '3' for u in e)
    M['end']=round(t,3);open(f'{H}/tl{n}.js','w').write('window.PART=.5;const TL='+json.dumps(dict(L=L,M=M,dur=M['end']))+';window.MO='+json.dumps(MO)+';')
    print(n,M['end'],'s',wc,'words',round(wc/M['end']*60),'wpm')
