# ElevenLabs text for version 6, built from the film's own timeline
import json,re
B='/home/user/nurlans/kitchen/';old=open(B+'rest/out/elevenlabs_whole_film_v5.txt').read()
norm=lambda x:re.sub(r'[^a-z0-9]+',' ',re.sub(r'\[[^\]]*\]','',x).lower().replace('noh kwen','ngo quyen')).strip()
bar='='*62;dot='.'*62;S=[]
for s in old.split(bar)[1:]:
    h,b=s.split(dot);h=h.strip().split('\n');S.append((h[0],h[1],[x for x in b.split('\n') if x.strip()]))
tag={};line={}
for t,v,L in S:
    for x in L:
        m=re.match(r'\s*(\[[^\]]*\])',x);tag.setdefault((t[:2] if t[0]!='0' or t[:2] not in('00','01') else '01',norm(x)),m.group(1) if m else '')
F=[];o=0
for p in('open','part2','rest'):
    T=json.load(open(B+p+'/tl.json'))
    for l in T['L']:F.append({**l,'T':l['a']+o,'p':p})
    o+=T['dur']
sp={'N':'01','MR':'07'}
for l in F:
    if l['s'] in sp:continue
    c=[k[0] for k in tag if k[1]==norm(l['x'])]
    if len(c)==1:sp[l['s']]=c[0]
print('speakers without section',{l['s'] for l in F if l['s'] not in sp})
print(sorted((v,k) for k,v in sp.items()))
TN={'w1':'[friendly, cheerful]','w2':'[friendly, quick]','ai':'[flat, dry]','g2':'[embarrassed]','n4':'','nv1':'[warm]','nch':'[slow, dramatic]','nv2':'','c1':'[friendly, cheerful]','c2':'[friendly, quick]','c3':'[cheerful, old]','mh':'[friendly, fast, cut off]','fb0':'[proud]','fh':'[surprised, flat]','fb1':'[proud]','e4':'[friendly, quick]','fls':'[friendly, quick]','e5':'','e5b':'[dry]','n2':'','l5':'[cheerful]','l7':'[friendly, cut off]','l8':'[flat, tired]','t1':'[happy]','t2':'[happy, quick]','t3':'[happy]','l16':'[slow, cannot believe it]','l15':'[flat]'}
def show(l):
    k=(sp[l['s']],norm(l['x']));t=TN.get(l['id']) if l['id'] in TN else tag.get(k,tag.get(('01',k[1]),''));return ((t+' ') if t else '')+l['x']
O={(l['s'],l['x']) for p in('open','part2','rest') for l in json.load(open(f'{B}v5_3_backup/{p}/tl.json'))['L'] if not l.get('sil')}
NEW=[l for l in F if (l['s'],l['x']) not in O]
voice={t[:2]:(t,v) for t,v,_ in S};voice['01']=('01_narrator',voice['01'][1])
mm=lambda t:'%d:%02d'%divmod(int(t),60)
out=['HISTORYLITE - "SOMEBODY\'S AT THE DOOR"','ElevenLabs text for VERSION 6 of the film (this replaces every older file)','','WHICH PART DO I NEED?',
'- PART A: only the new or changed sentences. Use this if you already have recordings for version 5.','- PART B: the whole film. Use this if you want to record everything.','','HOW TO USE',
'1. Model: Eleven v3. It reads the words in [brackets] as emotions and does not say them.','2. Make ONE mp3 for each section. Lines are in film order, so please keep the order.','3. Paste only the lines under the dotted line.',
'4. Name each mp3 like its title and send them to me. I will fit them to the picture.','5. Speed: 1.1 for the narrator, 1.0 for everybody else. Fast and dry is funnier than loud.','6. Leave an empty line between sentences, so there is a short pause.',
'7. Names: Ngo Quyen sounds like "Noh Kwen". If a name comes out wrong, write it like that.','8. IMPORTANT for the running joke: the Marine, the Chinese general and the tourist must all say "Not long." in the same friendly, quick way.','','PART A - NEW AND CHANGED SENTENCES','']
def sec(t,v,L):out.extend([bar,t,v,dot]);[out.extend([show(l),'']) for l in L]
n=0
for k in sorted(voice):
    if k=='00':continue
    L=[l for l in NEW if sp[l['s']]==k]
    if L:n+=len(L);sec('A_'+voice[k][0]+'_new',voice[k][1],L)
out+=[bar,'','PART B - THE WHOLE FILM','']
Bk=[0]+[next(l['T'] for l in F if l['id']==k and l['s']=='N' and l['p']=='rest') for k in('a1','d6','h1','j3')]+[1e9]
for i in range(5):sec('01_narrator_part%d'%(i+1),voice['01'][1],[l for l in F if l['s']=='N' and Bk[i]<=l['T']<Bk[i+1]])
for k in sorted(voice):
    if k>'01':sec(voice[k][0],voice[k][1],[l for l in F if sp[l['s']]==k])
open(B+'rest/out/elevenlabs_whole_film_v6.txt','w').write('\n'.join(out).rstrip()+'\n')
t=norm(' '.join(out));print('new',n,len(NEW),'lines',len(F),'missing',[l['x'] for l in F if norm(l['x']) not in t])
