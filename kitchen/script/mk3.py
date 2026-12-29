import re,html
L=open('vietnam_script_v3.txt').read().strip().split('\n');w=0;ns=0;o=[];sec=[]
C={'NARRATOR':'#1f5f99','FARMER':'#2f7d32'}
for l in L:
    if l[0]=='#':o.append(f'<h2>{html.escape(l[2:])}</h2>');sec.append([l[2:],0])
    elif l[0]=='>':o.append(f'<p class=s>{html.escape(l[2:])}</p>')
    else:
        a,b=l.split(': ',1);n=len(re.findall(r"[\w'’-]+",b));w+=n;sec[-1][1]+=n;ns+=a=='NARRATOR'
        o.append(f'<p class=l><b style="color:{C.get(a,"#a8432f")}">{a}</b> {html.escape(b)}</p>')
print(w,'spoken words',w/200,'min speech; sections',sec)
facts=[("China ruled about 1,000 years, ended 938, spikes in the river; the same trick beat the Mongols in 1288","https://en.wikipedia.org/wiki/Battle_of_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng_(938)"),
("The Mongols invaded three times and found the capital empty","https://en.wikipedia.org/wiki/Mongol_invasions_of_Vietnam"),
("University since 1076","https://en.wikipedia.org/wiki/Temple_of_Literature,_Hanoi"),
("Ho's letters to Truman were never answered","https://visit.archives.gov/whats-on/explore-exhibits/episode-1-truman-sides-france"),
("American team parachuted in to help Ho in 1945","https://theworld.org/stories/2017/09/18/little-known-story-ho-chi-minh-s-admiration-united-states"),
("Diem's 98.2%, and more votes than voters in Saigon","https://history.state.gov/historicaldocuments/frus1955-57v01/d278"),
("Colonel Thao, who ran the fenced villages, was a spy","https://en.wikipedia.org/wiki/Ph%E1%BA%A1m_Ng%E1%BB%8Dc_Th%E1%BA%A3o"),
("Johnson's swimming car prank","https://www.nps.gov/lyjo/planyourvisit/presidentialvehicles.htm"),
("The second Tonkin attack never happened","https://www.usni.org/magazines/naval-history/2008/february/truth-about-tonkin"),
("The people-smelling machine and the buckets","https://en.wikipedia.org/wiki/People_sniffer"),
("Making rain over the jungle path","https://en.wikipedia.org/wiki/Operation_Popeye"),
("The bridge that wouldn't fall","https://www.airandspaceforces.com/article/0310bombs/"),
("The table argument and the doughnut","https://paperspast.natlib.govt.nz/newspapers/CHP19681217.2.143"),
("Le Duc Tho refused the Nobel Peace Prize","https://nobelprize.org/prizes/peace/1973/tho/speedread"),
("Embassy attack: inside the wall, never inside the building","https://en.wikipedia.org/wiki/Tet_Offensive_attack_on_the_United_States_embassy"),
("American opinion: majority says mistake, August 1968","https://news.gallup.com/vault/191828/gallup-vault-hawks-doves-vietnam.aspx"),
("The wear-them-down plan and why it failed","https://www.wikipedia.com/wiki/Tet_Offensive"),
("A hill captured in May 1969, left in June, then taken back","https://www.history.com/this-day-in-history/june-5/u-s-troops-abandon-hamburger-hill"),
("The Ho Chi Minh Trail","https://www.airandspaceforces.com/article/1105trail"),
("Handing over the war, Cambodia and Laos","https://history.state.gov/milestones/1969-1976/ending-vietnam"),
("The 1973 deal let the North's army stay","https://en.wikipedia.org/wiki/Paris_Peace_Accords"),
("White Christmas signal","https://www.smithsonianmag.com/air-space-magazine/last-men-out-77127449/"),
("Major Buang's landing","https://www.history.navy.mil/content/history/museums/nnam/explore/collections/aircraft/o/o-1-bird-dog.html"),
("China's 1979 invasion","https://www.hoover.org/research/1979-sino-vietnamese-war-and-its-consequences")]
h='''<!doctype html><meta charset=utf8><style>@page{size:148mm 210mm;margin:13mm 12mm}body{font:11.5pt/1.45 "Liberation Sans",Arial,sans-serif;color:#1c1c1c}h1{font-size:22pt;margin:0 0 4px;line-height:1.15}h2{font-size:14pt;margin:22px 0 8px;padding-top:9px;border-top:2px solid #1c1c1c;break-after:avoid}p{margin:0 0 7px;break-inside:avoid}.s{color:#6b6b6b;font-style:italic;font-size:10pt;padding-left:10px;border-left:3px solid #ddd}.l b{font-size:9pt;letter-spacing:.3px;margin-right:4px}.f{font-size:10pt}.f a{font-size:8pt;word-break:break-all;color:#1f5f99}</style>
<h1>Somebody's at the Door</h1><p>The Vietnam War. Full script, version 3, about 14 to 15 minutes.</p><p class=s>Grey text is what you see. Everything else is spoken.</p>'''+''.join(o)+'<h2>TRUE STORIES USED</h2><p class=f>The conversations are invented. The events are real. Main sources:</p>'+''.join(f'<p class=f>{html.escape(t)}<br><a href="{u}">{html.escape(u)}</a></p>' for t,u in facts)
open('s.html','w').write(h)
