import json,soundfile as sf,numpy as np
D=json.load(open('audio/words.json'));ls=D['lines'];ws=dict(D['words'])
w=ws['plane'];i=[k for k,x in enumerate(w) if x[0].lower()=='they'];
if i and w[i[0]+1][0]=='are':del w[i[0]+1]
N=int(46.76*30);CUT=[0,13.40,16.28,21.30,38.98,40.64]
CH='''hook:If this smoke|reaches the sky,|everyone down here|is dead.
plane:A spotter plane|is right|above them.|And they're|cooking breakfast.
cuchi:This is Cu Chi,|in the Vietnam War.|Whole villages|are living|underground.
eat:They have to eat.|But fire|makes smoke,|and smoke|brings bombs.
cook:But years earlier,|an army cook|had invented|a kitchen|that hides|its own smoke.
one:First,|bury the fire,|so no light|gets out.
twoo:Next,|send the smoke|down long tunnels,|where it cools|and spreads out.
three:Then cover them|with branches|and wet earth,|so only a little|escapes.
mist:Far from the kitchen,|it comes up|looking like|morning mist.
over:The plane flies|straight over.
pilot:“Nothing here.|Just fog.”
ready:And underground,|breakfast|is ready.
kid:“What are we|having?”
ans:“Cassava.|Again.”'''
cap=[];I=[l[0] for l in ls];T={l[0]:l for l in ls}
for ln in CH.split('\n'):
    i,r=ln.split(':',1);w=ws[i];k=0
    for j,c in enumerate(r.split('|')):cap.append([w[k][1] if j else T[i][1],c]);k+=len(c.split())
    assert k==len(w),(i,k,w);n=I.index(i)
    if n<len(I)-1 and T[I[n+1]][1]-T[i][2]>.3:cap.append([round(T[i][2]+.12,2),''])
cap.append([60,''])
x,r=sf.read('audio/voice.wav');TK={}
for i in('pilot','kid','ans'):
    a,b=T[i][1:];e=[float(np.sqrt(np.mean(x[int((a+q/30)*r):int((a+(q+1)/30)*r)]**2))) for q in range(int((b-a)*30))];m=max(e);TK[i]=[a,[round(q/m,2) for q in e]]
open('src/t.js','w').write('export const VT=%s,CUT=%s,TALK=%s,CAP=%s;'%(json.dumps([round(i/30,3) for i in range(N)]),json.dumps(CUT),json.dumps(TK),json.dumps(cap,ensure_ascii=False)))
