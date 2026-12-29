import json
from script import S,LINES
tl={l['id']:l for l in json.load(open('tl.json'))['L']};T={l[0]:l for l in LINES};m=lambda t:f"{int(t)//60}:{int(t)%60:02d}"
name={"N":"NARRATOR","C":"MAN","J":"CHILD"}
who={'h8': 'pilot', 'h5': 'pilot', 'p3': 'pilot', 'p5': 'pilot', 'k9': 'pilot', 'a6': 'French officer', 'a7': 'Vietnamese man', 'a3': 'American officer', 'a10': 'American officer', 'b8': 'young French soldier', 'b9': 'young French soldier', 'b11': 'young French soldier', 'b2': 'French officer', 'b10': 'French officer', 'b6': 'man with the bicycle', 'm2': 'adviser', 'm11': 'adviser', 'm3': 'Diem', 'm5': 'Diem', 'm10': 'Diem', 'm7': 'young soldier', 'm8': 'general', 'c2': 'sonar operator', 'c8': 'sonar operator', 'c10': 'sonar operator', 'c7': 'captain', 'c9': 'captain', 'n2': 'sergeant', 'n5': 'sergeant', 'n4': 'young soldier', 'n6': 'young soldier', 'd4': 'cook', 'd7': 'young soldier', 'd8': 'sergeant', 'e12': 'general', 'e14': 'general', 'e4': 'general', 'e15': 'general', 'e16': 'general', 'e18': 'general', 'e13': 'young soldier', 'e8': 'young soldier', 'e17': 'young soldier', 'e10': 'fighter pilot', 'f2': 'TV man', 'g4': 'young man 1', 'g5': 'young man 2', 'g2': 'young man 3', 'i2': 'delegate 1', 'i7': 'delegate 1', 'i3': 'delegate 2', 'i4': 'delegate 3', 'j3': 'radio man', 'k3': 'sailor', 'k10': 'sailor', 'k4': 'captain', 'k11': 'captain', 'l3': 'tourist', 'a12': 'Chinese official', 'a15': 'Japanese officer', 'a16': 'Vietnamese man', 'm13': 'Vietnamese man', 'n9': 'general', 'n10': 'young soldier', 'e20': 'man from Laos', 'e21': 'truck driver', 'j6': 'northern soldier', 'j7': 'southern soldier'}
o=["THE VIETNAM WAR: THE ONE STORY THAT WAS FAKE","Final script, funny version. The times match the video.",""];v=["ELEVENLABS TEXT","","Copy one block = make one recording. Use the same voices as last time: Max, Callum, Joe.","Model: Eleven v3. Words in [brackets] are emotions, v3 does not read them out loud (older models may).","Keep the lines in the same order and leave a clear pause between them.",""];tot=0
def blk(n,voice,L):
    global tot
    b="\n\n".join(L);tot+=len(b);v.extend(["="*50,f"FILE {n}   VOICE: {voice}   ({len(b)} characters)","="*50,"",b,"",""])
for i,(k,h,L) in enumerate(S):
    ids=[q[0] for q in L];o+=[f"=== {h.replace('|',' ').strip()} ===   {m(tl[ids[0]]['a'])}",""]
    for q in ids:
        _,s,t,_x=T[q];o+=[f"{m(tl[q]['a'])}  {name[s]}{' ('+who[q]+')' if q in who else ''}: {t}",""]
    n=[T[q][3] for q in ids if T[q][1]=='N']
    if n:blk(f"{i+1:02d}-narrator ({h.split('|')[0].lower()})","Max",n)
blk(f"{len(S)+1}-men","Callum",[l[3] for l in LINES if l[1]=='C']);blk(f"{len(S)+2}-child","Joe",[l[3] for l in LINES if l[1]=='J'])
v.insert(6,f"Total: about {tot} characters.\n");open('SCRIPT.txt','w').write("\n".join(o));open('ELEVENLABS.txt','w').write("\n".join(v));print(tot,[q for q in who if T[q][1]!='C'],[l[0] for l in LINES if l[1]=='C' and l[0] not in who])
