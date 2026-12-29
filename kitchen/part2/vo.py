# scenes 2-4: temporary voices + timeline. `python vo.py all` or `python vo.py id id` makes lines again; without names only the timing
import json,sys,numpy as np,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
D='/tmp/claude-0/s/548149178568/scratchpad/voice/'
V=dict(N='bm_george',MG='am_onyx',MS='am_puck',MA='am_eric',VG='am_michael',FR='bm_fable',F='bm_lewis',Y='am_adam',DM='bm_daniel',H='am_adam',US='am_liam',AI='am_puck',TR='am_echo')
# id, who, spoken text, speed, (text on screen when different)
T=[('s2',.08),('m1','N','The Mongols. Largest land empire in history.',1.12),(0,.1),('m2','N','They\'d invaded Russia in the winter, on purpose, and won.',1.12),
('brake',.78),('mg1','MG','This one will take an afternoon.',1.0),(0,.12),('md',.92),('mh','MG','Hello! We\'re just here to',1,'Hello! We\'re just here to--',('mh',0,1.16)),('slm7',1.25),('conf7',1.6),('city',.28),('m3','N','They rode into the capital, ready for a fight, and found nobody.',1.16),
('empty',0.85),('ms1','MS','It says, gone out. Took the food.',1.0,'It says, "Gone out. Took the food."'),(0,.22),('mg2','MG','All the food?',.92,'ALL the food?'),('hen',1.2),
('m4','N','Hungry, hot, and covered in mosquitoes, they went home.',1.16),(0,.15),('m5','N','Then they came back, and went home. Then a third time, up a very familiar river.',1.16),
('tide',1.3),('ma1','MA','Wait. Hasn\'t somebody done this trick before?',1.02),(0,.28),('vg1','VG','Yes.',.85),(0,.22),('ma2','MA','In this river?',1.0),(0,.2),('vg2','VG','Yes.',.85),(0,.22),('ma3','MA','With these sticks?',.98),(0,.45),('vg3','VG','No, no. New sticks.',.92),
('gb3',2.1),('adm',0.5),('f0',0.4),('fr0','N','China tried again.',1.08),('again1',0.6),('fr1','N','And again.',1.05),('wait1',2.1),('in58',.6),('fr2','N','And then, in 1858, somebody new.',1.1),
('acc',1.45),('fb0','FR','Bonjour! We\'re here to stay.',1.0),(0,.55),('fh','F','Well... at least you\'re honest.',.9),(0,.6),('fb1','FR','We are also here to civilise you.',1,None,('fb1x',0,9)),('flag',0.7),('ff1','F','We\'ve had a university since ten seventy six.',1.0,'We\'ve had a university since 1076.'),('fs1',0.8),('ff2','F','That\'s older than yours.',.95),('fs2',1.05),('fb2','FR','We have cheese.',.95),(0,.4),('ff3','F','Is it free?',.95),(0,.3),('fb3','FR','No. And from today, neither is your salt.',1.0),
('took',.45),('fr3','N','France took the land, the rubber, and yes, really, the salt.',1.1),(0,.2),('fr4','N','In return, Vietnam got bread.',1.05),('bread',1.4),('fr5','N','Which Vietnam immediately fixed.',1.05),('angel',.75),
('pl1','N','But most of it wasn\'t funny. Vietnamese workers grew the rubber and dug the coal, for almost nothing. And the money sailed to France.',0),(0,.25),('pl2','N','Asking for a say in your own country could put you in prison.',0),(0,.5),
('k0',.15),('h1','N','In 1911, a young man left Vietnam in the kitchen of a French ship, and ended up in Paris.',1.16),(0,.12),('h2','N','And when the First World War finished, all the world leaders came to town to talk about freedom.',1.18),
('paris',1.25),('y1','Y','Hello! I heard you\'re giving out freedom.',1.05),(0,.4),('d1','DM','That\'s for the other countries.',.98),('slam',0.8),('look',1.5),('h3','N','You may know him as Ho Chee Min. And yes, this was probably a bad day to ignore him.',1.14,'You may know him as Ho Chi Minh. And yes, this was probably a bad day to ignore him.'),
(0,.3),('hq1','N','He wanted one thing. A free Vietnam. The big powers didn\'t listen. The communists said they would.',0),(0,.6),
('j40',1.15),('jk',0.95),('jf','F','Oh, come on.',.9,'Oh, come ON.'),(0,.35),('h4','N','In World War Two, Japan moved in. So Ho went into the jungle to fight them, and somebody jumped out of the sky to help him.',1.17),
('para',1.0),('am1','US','Hi! America! We\'re gonna be best friends!',1.02),('freeze',.75),('h5','N','Hold on to this picture.',1.0),(0,.12),('h5b','N','In nineteen forty-five, America was helping the very man it would spend billions trying to defeat.',1.12,'In 1945, America was helping the very man it would spend billions trying to defeat.'),('unf',0.65),
('h6','N','Japan lost, Ho declared independence, and he opened his big speech with this.',1.16),(0,.35),('ho1','H','All men are created equal.',.92,'All men are created equal...'),(0,.4),('am2','US','Hey, that\'s a good line. Who wrote that?',1.02),(0,.5),('ho2','H','You did.',.88),('proud',0.9),
('h7','N','He wrote to President Truman, asking for help. Then he wrote again. And again.',1.12),('post',0.35),
('ai1','AI','Sir, it\'s Ho Chee Min.',1.0,'Sir, it\'s Ho Chi Minh.'),(0,.35),('tr1','TR','Who?',.9),(0,.3),('ai2','AI','The one who keeps quoting us.',1.02),(0,.4),('tr2','TR','Oh. Put it with the others.',.95),('drawer',1.95),
('k3',1.5),('fb4','FR','Bonjour! We forgot some things.',.98),(0,.35),('ff4','F','What things?',.92),(0,.45),('fb5','FR','The country.',.9),('wait2',1.9),('end',.3)]
def go(ch):
    from kokoro_onnx import Kokoro
    k=Kokoro(D+'k.onnx',D+'v.bin')
    for x in ch:
        id,s,tx,sp=x[:4];v=V[s];sp*=1.12 if s=='N' else 1.04;a,r=k.create(tx,voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us');a=np.asarray(a,np.float64)
        e=np.convolve(np.abs(a),np.ones(240)/240,'same');w=np.where(e>.012)[0];a=a[max(0,w[0]-240):min(len(a),w[-1]+1400)]
        f=int(.006*r);a[:f]*=np.linspace(0,1,f);a[-f*4:]*=np.linspace(1,0,f*4);a*=.12/np.sqrt(np.mean(a[np.abs(a)>.004]**2));sf.write(f'vo/{id}.wav',np.clip(a,-1,1),r)
if __name__=='__main__':
    # voices are never made here any more: only the timing is rebuilt
    sys.path.insert(0,'../sfx');from tlb import build;build(T)
