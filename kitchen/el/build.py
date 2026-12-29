import soundfile as sf,numpy as np,json,subprocess
SR=48000;TP=1.06
L={n:sf.read(f'el/{n}.wav')[0] for n in('nar','b','c','d')}
W=json.load(open('el/words.json'))
# id, source, raw from, raw to, gap after
C=[('hook','nar',0,4.30,.36),('plane','nar',4.52,8.40,.40),('cuchi','nar',8.65,13.70,.32),('eat','nar',13.85,18.60,.36),('cook','nar',18.72,23.35,.38),('one','nar',23.48,26.45,.30),('twoo','nar',26.62,31.05,.36),('three','nar',31.22,35.30,.36),('mist','nar',35.48,38.95,.36),('over','nar',39.10,40.95,.28),('pilot','b',0,4.12,.36),('ready','nar',41.06,43.40,.28),('kid','c',0,1.64,.26),('ans','d',0,3.23,0)]
out=[];t=0;lines=[];words=[]
for id,src,a,b,gap in C:
    x=L[src][int(a*SR):int(b*SR)].copy();off=a
    e=np.array([np.sqrt(np.mean(x[i:i+480]**2)) for i in range(0,len(x),480)]);on=np.where(e>.010)[0];s0=max(0,on[0]-2);s1=min(len(e),on[-1]+7)
    # map raw->kept with inner gaps squeezed
    keep=np.zeros(len(e),bool);keep[s0:s1]=True;lim=34 if id=="hook" else 20;st=None
    for i in range(s0,s1+1):
        q=i<s1 and e[i]<.008
        if q and st is None:st=i
        if not q and st is not None:
            if i-st>lim:keep[st+lim//2:i-(lim-lim//2)]=False
            st=None
    cum=np.cumsum(keep)-1;segs=[];i=0
    while i<len(keep):
        if keep[i]:
            j=i
            while j<len(keep) and keep[j]:j+=1
            y=x[i*480:j*480].copy();f=min(240,len(y)//2);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);segs.append(y);i=j
        else:i+=1
    y=np.concatenate(segs);y*=.11/np.sqrt(np.mean(y[np.abs(y)>.004]**2))
    sf.write('el/tmpa.wav',y,SR);subprocess.run(['ffmpeg','-v','error','-y','-i','el/tmpa.wav','-af',f'rubberband=tempo={TP}:pitchq=quality' if RB else f'atempo={TP}','-ar',str(SR),'el/tmpb.wav'],check=True) if (RB:='rubberband' in subprocess.run(['ffmpeg','-hide_banner','-filters'],capture_output=True,text=True).stdout) or True else 0
    y,_=sf.read('el/tmpb.wav');lines.append((id,round(t,3),round(t+len(y)/SR,3)))
    for w,ws,we in W[src]:
        if (a-.30<=ws<b-.35):
            k=min(len(e)-1,max(0,int((ws-off)*100)))
            while k<len(e)-1 and k<int((ws-off)*100)+45 and e[k]<.010:k+=1
            words.append((id,w,round(t+cum[k]/100/TP,2)))
    out+=[y,np.zeros(int(gap*SR))];t+=len(y)/SR+gap
v=np.concatenate(out);sf.write('el/voice.wav',v,SR);json.dump({'lines':lines,'words':words},open('el/final.json','w'))
print('speech ends',round(t,2));cur=None
for id,s,e_ in lines:print(id,s,e_,' '.join(f'{w}@{x}' for i,w,x in words if i==id))
x=L['d'];0 and print('x',' '.join(str(int(1000*np.sqrt(np.mean(x[i:i+2400]**2)))) for i in range(0,len(x),2400)))
