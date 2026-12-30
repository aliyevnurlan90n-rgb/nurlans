# numbered recording list + short scene list from the final script -> voice_lines.html (print to PDF)
import re,html,collections
T=[l for l in open('iran_script_v3.1.txt').read().split('\n') if l.strip()]
PL={'0':'Operations room 2025, Tehran gifts, dark airport, carpet shop','1':'Shop 1901, palace, map 1, desert oil well, map 2','2':'Shop, map 3, hill with a gate, palace door','3':'Shop, money picture (map 4), Mossadegh\'s bedroom, America\'s desk','4':'Shop, border post, midnight door, runway, map 5, Rome restaurant','5':'Photo album, shop, jet shop, golden tents in the desert','6':'Shop, checkpoint, New Year dinner, streets, airport','7':'Plane, shop, split screen, embassy gate, Vietnam hut, window','8':'Embassy room with shredder, Washington office','9':'CIA office, quiet kitchen, airport','10':'Desert at night, shop','11':'Map 6, Saddam\'s office, mosque door, map room','12':'Dark airport 1986, guards, map 7','13':'Map 8, sea, radar screen (serious)','14':'Shop, post office, underground hall, air base','15':'Vienna hotel, shop','16':'Shop, very long table','17':'Maps 9, two living rooms, night sky (serious)','18':'Shop with ladder, maps 10 and 11','19':'Table over a hill, map 12, operations room, shop','20':'Quiet pictures, maps 13 and 14 (serious)','21':'Shop at night, video call, the whole carpet'}
S=[];L=[];cap={}
for l in T:
    if l[0]=='#':m=re.match(r'# (\d+)\. (.*)',l);S.append([m[1],m[2],[],0])
    elif l[0] not in '>~':
        w,x=l.split(': ',1);L.append((len(L)+1,w,x,S[-1][0]));S[-1][3]+=len(x.split())
        if w not in S[-1][2] and w!='NARRATOR':S[-1][2].append(w)
G=collections.OrderedDict()
for n,w,x,s in L:G.setdefault(w,[]).append((n,x,s))
o=sorted(G,key=lambda w:-len(G[w]));e=html.escape
nice=lambda w:w.capitalize() if ' ' not in w else ' '.join(p.capitalize() for p in w.split())
h='<meta charset=utf8><style>@page{size:A4;margin:16mm}body{font:11.5pt/1.45 Georgia,serif;color:#222}h1{font-size:20pt;margin:0 0 4pt}h2{font-size:14pt;margin:18pt 0 4pt;border-bottom:1.5pt solid #8e2a2c;break-after:avoid}table{border-collapse:collapse;width:100%}td{vertical-align:top;padding:3pt 6pt 3pt 0;border-bottom:.4pt solid #ddd}tr{break-inside:avoid}.n{width:30pt;font-weight:bold;color:#8e2a2c}.s{width:54pt;color:#777;font-size:9.5pt}p{margin:4pt 0}</style>'
h+=f'<h1>How America and Iran Became Enemies</h1><p>Voice lines to record, and a short scene list. {len(L)} lines, {len(G)} voices.</p><p>Please save each line as its number, for example <b>014.mp3</b>. The numbers follow the film, so the same character has gaps between numbers. That is normal. One file per line is best.</p><h2>Scenes</h2><table>'
for n,t,c,w in S:h+=f'<tr><td class=n>{n}</td><td style="width:150pt"><b>{e(t.capitalize().replace('israel','Israel').replace('baghdad','Baghdad').replace('Kermit','Kermit'))}</b></td><td>{e(PL[n])}</td><td class=s>about {max(1,round(w/2677*20.1*60/5)*5)} s</td></tr>'
h+='</table>'
for w in o:
    h+=f'<h2>{e(nice(w))} ({len(G[w])})</h2><table>'+''.join(f'<tr><td class=n>{n:03d}</td><td>{e(x)}</td><td class=s>scene {s}</td></tr>' for n,x,s in G[w])+'</table>'
open('voice_lines.html','w').write(h);open('voice_lines.txt','w').write('\n'.join(f'{n:03d}\t{w}\t{x}' for n,w,x,s in L));print(len(L),len(G))
