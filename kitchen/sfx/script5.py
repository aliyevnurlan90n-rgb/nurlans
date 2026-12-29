import json,re
old=open('rest/out/elevenlabs_whole_film_v3.txt').read()
norm=lambda x:re.sub(r'[^a-z0-9]+',' ',re.sub(r'\[[^\]]*\]','',x).lower().replace('noh kwen','ngo quyen')).strip()
F=[l for p in('open','part2','rest') for l in json.load(open(p+'/tl.json'))['L']]
off={};o=0
for p in('open','part2','rest'):
    T=json.load(open(p+'/tl.json'))
    for l in T['L']:l2=[x for x in F if x['id']==l['id'] and abs(x['a']-l['a'])<1e-6][0];l2['T']=l['a']+o
    o+=T['dur']
print('dur',o)
secs=re.split(r'\n=+\n',old);head=secs[0];S=[s.split('\n') for s in secs[1:]]
olds={norm(x):x for s in S for x in s if x.strip()}
hold=' | '.join(olds)
new=[l for l in F if norm(l['x']) not in hold]
print(len(F),'lines; not in the old file:');[print(' ',l['s'],l['id'],'SIL' if l.get('sil') else 'REC',round(l['T'],1),l['x']) for l in new]
allF=' | '.join(norm(l['x']) for l in F)
print('in the old file but gone from the film:');[print('  ',s[0],'|',x) for s in S for x in s if x.strip() and not x.startswith(('Voice','.')) and norm(x) and norm(x) not in allF and s[0]!=x]
print([s[0] for s in S])
TN={'n2':'','nv1':'','nv2':'[dramatic]','nq1':'','pl1':'[serious, quiet]','pl2':'[serious]','hq1':'','cw1':'[serious]','b1n':'','b2n':'[quiet]','b4n':'[dry]','b15':'[serious]','c0':'[serious]','c3n':'','sv1':'[tired]','d13n':'[serious]','ck1':'[dry]','tn1':'[impressed]','ko1':'[serious]','su1':'','i5':'[serious]','i6b':'[serious]','j7n':'[dry]','j11n':'[serious]','j11':'[quiet, serious]','k1n':'[serious]','k5':'[quiet, slow]','l2':'[quiet, serious]','l6b':'[serious]'}
tag={norm(x):(re.match(r'\s*(\[[^\]]*\])',x).group(1) if x.strip().startswith('[') else '') for x in olds.values()}
def tone(l):
    if l['id'] in TN and (l.get('sil') or norm(l['x']) not in hold):return TN[l['id']]
    n=norm(l['x']);
    for k,v in tag.items():
        if k==n:return v
    for k,v in tag.items():
        if n and k.startswith(n):return v
    return ''
fix=lambda x:x.replace('Noh Kwen','Ngo Quyen')
line=lambda l,mark=0:((tone(l)+' ') if tone(l) else '')+fix(l['x'])
Nl=[l for l in F if l['s']=='N'];NEW=[l for l in F if l.get('sil')]
RW=[l for l in F if l.get('new') and not l.get('sil')]
print('new',len(NEW),'reworded',[l['id'] for l in RW])
mm=lambda t:'%d:%02d'%divmod(int(t),60)
V=[s for s in S if s[0].startswith('01')];vv=[x for x in V[0] if x.startswith('Voice')][0]
out=['BAD IDEA MUSEUM - "SOMEBODY\'S AT THE DOOR"','ElevenLabs text for VERSION 5 of the film (this replaces every older file)','',
'WHICH PART DO I NEED?','- You already like your old recordings: record only section 00. Those are the new sentences.','- You want to record everything again: skip section 00 and record sections 01 to 14.','',
'HOW TO USE','1. Model: Eleven v3. It reads the words in [brackets] as emotions and does not say them.','2. Make ONE mp3 for each section. Lines are in film order, so please keep the order.','3. Paste only the lines under the dotted line.','4. Name each mp3 like its title, for example 00_narrator_new_lines, and send them to me. I will fit them to the picture.','5. Speed: 1.1 for the narrator, 1.0 for everybody else. Fast and dry is funnier than loud.','6. Leave an empty line between sentences, so there is a short pause.','7. Names: Ngo Quyen sounds like "Noh Kwen". If a name comes out wrong, write it like that.','']
bar='='*62;dot='.'*62
def sec(t,v,L,ex=()):out.extend([bar,t,v,*ex,dot]);[out.extend([x,'']) for x in L]
sec('00_narrator_new_lines',vv,[line(l) for l in NEW+RW],['These %d lines are new. In the film they are silent now, with a small caption at the bottom.'%len(NEW)]+(['The last line replaces an old one (Kent State, new wording).'] if RW else []))
B=[0]+[next(l['T'] for l in F if l['id']==k and l['s']=='N' and l['T']>270) for k in('a1','d2' if 0 else 'd6','h1','j3')]+[1e9]
for i in range(5):sec('01_narrator_part%d'%(i+1),vv,[line(l) for l in Nl if B[i]<=l['T']<B[i+1]])
for s in S:
    if not s[0].startswith('01'):out.append(bar);out.extend(s)
open('rest/out/elevenlabs_whole_film_v5.txt','w').write('\n'.join(out).rstrip()+'\n')
t=norm(' '.join(out));miss=[l['x'] for l in F if norm(l['x']) not in t];print('missing from file:',miss)
open('/tmp/claude-0/s/548149178568/scratchpad/new5.json','w').write(json.dumps([[l['T'],l['T']+l['b']-l['a'],fix(l['x'])] for l in NEW]))
