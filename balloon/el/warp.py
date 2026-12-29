import json,numpy as np
from scipy.interpolate import PchipInterpolator as P
D=json.load(open('el/final.json'));Ls={a:(b,c) for a,b,c in D['lines']};END=49.4
def w(id,word,k=0):
    c=[x for i,y,x in D['words'] if i==id and y.lower().strip('.,!?"')==word.lower()];return c[k]
s=lambda i:Ls[i][0]
AN=[(0,0),(1.38,w('hook','fire')),(1.76,w('hook','with')),(2.84,w('hook','board')),(3.55,s('prison')),(4.53,w('prison','they',1)),(4.93,w('prison','prison')),(6.04,s('border')),(7.9,w('border','East')),(8.9,w('border','The')),(9.46,w('border','mines')),(10.14,w('border','fences')),(10.76,w('border','guards')),(11.55,s('idea')),(12.97,w('idea','fly')),(13.68,Ls['idea'][1]),(14.23,s('three')),(15.61,w('three','crashes')),(16.15,w('three','minefield')),(16.95,w('three','180')),(18.03,w('three','short')),(18.74,s('crept')),(19.32,w('crept','alive')),(20.14,w('crept','police')),(20.88,w('crept','balloon')),(21.95,s('race')),(23.07,w('race','they')),(23.69,w('race','thousand')),(24.97,w('race','fabric')),(25.56,s('shops')),(26.48,w('shops','suspicious')),(27.3,w('shops','they')-.1),(27.72,w('shops','shop')),(28.99,w('shops','then')),(29.57,w('shops','all')),(31.33,s('two')),(31.83,w('two','morning')),(32.59,w('two','take')),(33.48,s('tips')),(34.1,w('tips','fire')),(34.96,w('tips','but')),(35.5,w('tips','out')),(36.48,s('gas')),(37.96,w('gas','gas')),(38.48,w('gas','out')),(39.37,s('crash')),(39.95,w('crash','dark')),(40.71,w('crash','which')),(42.12,s('ask')),(42.86,Ls['ask'][1]),(43.3,w('ans','course')),(43.8,w('ans','where')),(45.04,s('end')),(47.9,w('end','weapon')),(48.70,w('end','fabric')),(49.55,END)]
v,t=np.array(AN).T;assert (np.diff(t)>0).all(),[AN[i] for i in np.where(np.diff(t)<=0)[0]]
f=P(t,v);g=P(v,t);N=int(END*30)
sl=np.diff(v)/np.diff(t);print('speed range',sl.min().round(2),sl.max().round(2),[(AN[i][0],round(x,2)) for i,x in enumerate(sl) if x>1.4 or x<.6])
cut=[0]+[float(f(x)) for x in(s('border')-.1,(Ls['idea'][1]+s('three'))/2,s('race')-.1,w('shops','then')-.05,s('two')-.1,s('gas')-.12,s('crash')-.1,s('end')-.1)]
CH='''hook:Their homemade|balloon|just caught fire,|with eight people|on board!
prison:If they land,|they go to|prison.
border:It's 1979,|East Germany.|The border has|mines,|fences,|and guards.
idea:So two dads|decide to|fly over it.
three:One family tries,|and crashes|in a minefield,|180 metres|short.
crept:They sneak out|alive,|but police|find the balloon.
race:Now it's|a race.|They need over|a thousand|square metres|of fabric.
shops:Buying that much|looks suspicious,|so they go|shop to shop,|then sew it|all together.
two:At two in|the morning,|they take off.
tips:The fabric|catches fire,|but they|put it out!
gas:Two_thousand|metres up,|the gas|runs out.
crash:They crash|in the dark.|Which country|is this?
ask:“Are we in|the West?”
ans:“Of course!|Where else?”
end:After that,|East Germany|cracked down|on a dangerous|new weapon:|fabric.'''
cap=[];seq=[l[0] for l in D['lines']]
for ln in CH.split('\n'):
    i,r=ln.split(':',1);ws=[x for x in D['words'] if x[0]==i];k=0
    for j,c in enumerate(r.split('|')):
        cap.append([round(ws[k][2] if j else Ls[i][0],2),c.replace('_',' ')]);k+=len(c.split())
    assert k==len(ws),(i,k,ws)
    n=seq.index(i)
    if n<len(seq)-1 and Ls[seq[n+1]][0]-Ls[i][1]>.3:cap.append([round(Ls[i][1]+.12,2),''])
cap.append([60,''])
open('src/t.js','w').write('export const VT=%s,CUT=%s,CAP=%s;'%(json.dumps([round(float(f(i/30)),4) for i in range(N)]),json.dumps([round(x,3) for x in cut]),json.dumps(cap,ensure_ascii=False)))
json.dump({'t':[i/100 for i in range(int(END*100)+1)],'v':[float(f(i/100)) for i in range(int(END*100)+1)]},open('el/warp.json','w'));print('frames',N,'cuts(v)',np.round(cut,2),'cuts(t)',[round(float(g(x)),2) for x in cut])
