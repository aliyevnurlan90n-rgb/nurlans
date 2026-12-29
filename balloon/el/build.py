import soundfile as sf,numpy as np,json,subprocess
SR=48000;TP=1.06
L={n:sf.read(f'el/{n}.wav')[0] for n in('nar','callum','sawyer')}
W=json.load(open('el/words.json'))
# id, source, raw from, raw to, gap after
C=[('hook','nar',0,3.60,.26),('prison','nar',3.86,6.05,.34),('border','nar',6.50,12.13,.28),('idea','nar',12.32,14.88,.40),('three','nar',15.10,20.05,.26),('crept','nar',20.30,23.54,.34),('race','nar',23.79,27.54,.22),('shops','nar',27.83,32.84,.34),('two','nar',33.14,35.26,.25),('tips','nar',35.45,38.08,.40),('gas','nar',38.22,40.77,.32),('crash','nar',40.97,43.80,.22),('ask','callum',0,1.55,.16),('ans','sawyer',0,2.62,.30),('end','nar',44.05,48.62,0)]
out=[];t=0;lines=[];words=[]
for id,src,a,b,gap in C:
    x=L[src][int(a*SR):int(b*SR)].copy();off=a
    e=np.array([np.sqrt(np.mean(x[i:i+480]**2)) for i in range(0,len(x),480)]);on=np.where(e>.010)[0];s0=max(0,on[0]-2);s1=min(len(e),on[-1]+7)
    # map raw->kept with inner gaps squeezed
    keep=np.zeros(len(e),bool);keep[s0:s1]=True;lim=34 if id=="end" else 20;st=None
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
    sf.write('el/a.wav',y,SR);subprocess.run(['ffmpeg','-v','error','-y','-i','el/a.wav','-af',f'rubberband=tempo={TP}:pitchq=quality' if RB else f'atempo={TP}','-ar',str(SR),'el/b.wav'],check=True) if (RB:='rubberband' in subprocess.run(['ffmpeg','-hide_banner','-filters'],capture_output=True,text=True).stdout) or True else 0
    y,_=sf.read('el/b.wav');lines.append((id,round(t,3),round(t+len(y)/SR,3)))
    for w,ws,we in W[src]:
        if a-.15<=ws<b-.1:
            k=min(len(e)-1,max(0,int((ws-off)*100)))
            while k<len(e)-1 and k<int((ws-off)*100)+45 and e[k]<.010:k+=1
            words.append((id,w,round(t+cum[k]/100/TP,2)))
    out+=[y,np.zeros(int(gap*SR))];t+=len(y)/SR+gap
v=np.concatenate(out);sf.write('el/voice.wav',v,SR);json.dump({'lines':lines,'words':words},open('el/final.json','w'))
print('speech ends',round(t,2));cur=None
for id,s,e_ in lines:print(id,s,e_,' '.join(f'{w}@{x}' for i,w,x in words if i==id))
x=L['sawyer'];print('sawyer env',' '.join(str(int(1000*np.sqrt(np.mean(x[i:i+2400]**2)))) for i in range(0,len(x),2400)))
