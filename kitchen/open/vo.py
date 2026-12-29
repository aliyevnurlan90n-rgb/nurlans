# temporary voices + timeline -> tl.json, voice.wav
import sys,subprocess,json,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
D='/tmp/claude-0/s/548149178568/scratchpad/voice/'
V=dict(N='bm_george',G='am_fenrir',F='bm_lewis',C='am_onyx',Q='am_michael',O='am_puck',A='am_eric')
T=[('d0',.92),('w1','MR',"Hi! We're here to protect the airport.",1.02),(0,.30),('wf','F','How long are you staying?',1,None,('f2b',0,9)),(0,.32),('w2','MR','Not long.',.92),(0,.12),('sus',1.75),
('y4',1.55),('rv',5.5),('lk7',1.55),('ai','F','Must be a pretty important airport.',.92),(0,1.05),('mess',1.25),('g2','G','There have been some complications.',1,None,('g2x',0,9)),(0,.85),
('r75',4.2),('n4','N','So... how did we get here?',1,None,('n4x',0,9)),(0,.35),
('zoom',1.2),('f1','F','How long have you got?',.95),(0,.95),('rew',2.45),
('nv1','N','This is Vietnam. A beautiful country, with fertile land, plenty of rice, and one rather unfortunate geographical problem.',1,None,('v1',0,99)),(0,.85),('nch','N','China.',1,None,('v1c',0,9)),(0,1.0),('nv2','N','In 111 BC, the Chinese empire came to visit.',1,None,('v2',0,99)),(0,.35),
('n7',.92),('c1','C','Hello!',1,None,('c1',0,9)),(0,.05),('c1b','C','We own this now.',1.05),(0,.5),('f2','F','Oh.',.85),(0,.35),('f2b','F','How long are you staying?',1.0),(0,.32),('c2','C','Not long.',.98),(0,.12),('tru',1.75),
('y1000',2.75),('c3','C','Any day now.',.85),('f3z',2.0),('n9','N','That\'s not a joke. China ruled Vietnam, on and off, for about a thousand years.',1.24),(0,.55),('n10','N','Until 938, when a man named Noh Kwen had an idea.',1.16),(0,.25),('nq1','N','He was a Vietnamese commander, and a Chinese fleet was on its way to take the country back.',0),(0,.15),
('snap',.4),('q1','Q','Sticks.',.85),(0,.8),('o1','O','That\'s the whole idea?',1.0),(0,.55),('q2','Q','Big sticks.',.85),('lookup',1.75),
('stk1',2.5),('river',.45),('n11','N','He hid giant spikes in a river, let the Chinese fleet sail in at high tide,',1.18),(0,.45),('n12','N','and then, the tide went out.',1.02),
('tide',2.7),('a1','A','Where did the river go?',.95),(0,.45),('atk',2.7),('free',2.0),('gb1',2.35),('n13','N','Vietnam was free!',1.1),(0,.15),('n14','N','The farmer could finally eat his lunch.',1.08),('eat',1.1),('knock2',1.7),('end',.35)]
FAST=dict(n9=1.08,n10=1.07,n11=1.07)   # history part a little quicker, original files untouched
def go(ch):
    from kokoro_onnx import Kokoro
    k=Kokoro(D+'k.onnx',D+'v.bin')
    for id,s,x,sp in ch:
        v=V[s];sp*=1.12 if s=='N' else 1.04;a,r=k.create(x,voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us');a=np.asarray(a,np.float64)
        e=np.convolve(np.abs(a),np.ones(240)/240,'same');w=np.where(e>.012)[0];a=a[max(0,w[0]-240):min(len(a),w[-1]+1400)]
        f=int(.006*r);a[:f]*=np.linspace(0,1,f);a[-f*4:]*=np.linspace(1,0,f*4);a*=.12/np.sqrt(np.mean(a[np.abs(a)>.004]**2));sf.write(f'vo/{id}.wav',np.clip(a,-1,1),r)
if __name__=='__main__':
    # voices are never made here any more: only the timing is rebuilt
    sys.path.insert(0,'../sfx');from tlb import build;build(T,FAST)
