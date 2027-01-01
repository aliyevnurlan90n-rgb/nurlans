# real ElevenLabs voices -> one wav per line + mouth and word timing in lines.js.  python real.py <model dir> <wav dir>
# speed and sound are never changed: only silence between words longer than .2 s is shortened
import sys,os,re,json,subprocess,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));src=open(H+'/voices.py').read();exec(src[:src.index('R={}\n')])
SR=48000
CUT=dict(narrator='n1 0 1.113 n2 1.572 6.402 n3 6.911 8.038 n7 8.469 11.613 n9 12.003 13.781 nb 14.192 17.085 nc 17.568 19.670 nd 20.081 22.531 n4 22.902 25.174 n5 25.568 27.01',officer='p1 0 2.05 p2 2.412 3.164',
 soldier='s1 0 .639 s2 .882 1.742 s3 2.217 3.583 s4 3.914 4.643 s5 4.825 6.279 s6 6.623 7.164 s7 7.504 8.171',wilhelm='w3 0 .802 w5 1.288 2.579 w6 3.107 5.04 w8 5.447 6.466 w1 6.898 7.286 w9 7.671 8.755 wa 9.211 9.974 w2 10.309 10.66',mayor='m1 0 2.492',treasurer='t1 0 2.657 t2 3.179 4.5975')
T={l.split(' ',3)[0]:l.split(' ',3) for l in S.split('\n')};R={}
for f,c in CUT.items():
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{H}/voices_real/{f}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float);c=c.split()
    for i,a,b in zip(c[::3],c[1::3],c[2::3]):
        y=x[max(0,int((float(a)-.03)*SR)):int((float(b)+.05)*SR)].copy();m=SR//100
        e=np.array([np.sqrt((y[k:k+m]**2).mean()) for k in range(0,len(y),m)]);q=e<.02*e.max();keep=[];k=0;cut=0
        while k<len(e):
            j=k
            while j<len(e) and q[j]:j+=1
            n=j-k
            if n>20 and k>3 and j<len(e)-3:keep.append((k-0,k+10));keep.append((j-10,j));cut+=n-20
            elif n:keep.append((k,j))
            if j<len(e):
                k=j
                while j<len(e) and not q[j]:j+=1
                keep.append((k,j))
            k=j
        # joins sit in silence and get a 4 ms crossfade
        out=np.zeros(0);last=0;F=192
        for p,z in keep:
            s=y[p*m:z*m]
            if p!=last and len(out)>F:
                r=np.linspace(0,1,F);out[-F:]=out[-F:]*(1-r)+y[max(0,p*m-F):p*m]*r
            out=np.concatenate([out,s]);last=z
        y=out;g=min(240,len(y));y[:96]*=np.linspace(0,1,96);y[-g:]*=np.linspace(1,0,g)
        _,w,_,t=T[i];tt=re.sub(r"\b[A-Z']{3,}\b",lambda q:q[0].lower(),t).replace('1906','Nineteen oh six').replace('Voigt','Foaked');ph=K.tokenizer.phonemize(tt,'en-us')
        sf.write(f'{O}/{i}.wav',y,SR);mm,wd=align(ph,y,SR);R[i]=dict(w=w,d=round(len(y)/SR,3),x=t,m=mm,wd=wd);print(i,R[i]['d'],'pause -%.2f'%(cut/100),len(wd),len(ph.split()),wd)
open(H+'/lines.js','w').write('const LN='+json.dumps({l:R[l] for l in T},ensure_ascii=False)+';')
