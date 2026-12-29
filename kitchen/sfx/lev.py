import soundfile as sf,numpy as np,json
for d in('open','part2','rest'):
    x,sr=sf.read(f'/home/user/nurlans/kitchen/{d}/fx.wav');x=x.mean(1);TL=json.load(open(f'/home/user/nurlans/kitchen/{d}/tl.json'));M=sorted((v,k) for k,v in TL['M'].items())
    w=sr//2;n=len(x)//w;r=20*np.log10(np.sqrt((x[:n*w].reshape(n,w)**2).mean(1))+1e-6);pk=20*np.log10(np.abs(x[:n*w].reshape(n,w)).max(1)+1e-6)
    nm=lambda t:[k for v,k in M if v<=t][-1:] or ['-']
    o=np.argsort(-r)[:16];print(d,'median',round(np.median(r),1),'loud',[(round(i/2,1),nm(i/2)[0],round(r[i],1)) for i in sorted(o)])
    print('  low',[(round(i/2,1),nm(i/2)[0],round(r[i],1)) for i in range(n) if r[i]<-52][:40])
