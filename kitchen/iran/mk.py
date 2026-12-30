import re,html
L=[l for l in open('iran_script_v2.txt').read().strip().split('\n') if l];w=0;o=[];sec=[]
C={'NARRATOR':'#1f5f99','CARPET SELLER':'#2f7d32'};e=html.escape
for l in L:
    if l[0]=='#':o.append(f'<h2>{e(l[2:])}</h2>');sec.append([l[2:],0])
    elif l[0]=='>':o.append(f'<p class=s>{e(l[2:])}</p>')
    else:
        a,b=l.split(': ',1);n=len(re.findall(r"[\w'’-]+",b));w+=n;sec[-1][1]+=n
        o.append(f'<p class=l><b style="color:{C.get(a,"#a8432f")}">{a}</b> {e(b)}</p>')
print(w,sec)
W='https://en.wikipedia.org/wiki/'
F=[("The 1901 oil deal: nearly all the country, 60 years, 16 percent",W+"D'Arcy_Concession"),
("The driller told to stop, just before he struck oil in 1908","https://explorer.aapg.org/story/articleid/47495/the-first-oil-field-in-the-middle-east"),
("Britain earned more than twice what Iran did from the oil in 1950",W+"Nationalization_of_the_Iranian_oil_industry"),
("Mossadegh's pink pyjamas","https://time.com/archive/6617464/iran-progress-in-pink-pajamas/"),
("Kermit and 'Scar on Right Forehead' (from his own book)","https://catalogimages.wiley.com/images/db/pdf/0471265179.ch01.pdf"),
("The coup that failed, then worked",W+"1953_Iranian_coup_d'%C3%A9tat"),
("The CIA admits its role","https://www.cnn.com/2013/08/19/politics/cia-iran-1953-coup"),
("America's reactor for Iran, 1967","https://www.npr.org/sections/parallels/2015/09/18/440567960/born-in-the-u-s-a-how-america-created-irans-nuclear-program"),
("Iran's F-14s and the shredded American ones","https://www.npr.org/2026/03/24/nx-s1-5752380/f14-tomcats-iran-us-israel-airstrikes-top-gun"),
("The 1971 desert party","https://www.alimentarium.org/en/magazine/history/most-expensive-party-ever"),
("Carter's 'island of stability'",W+"Island_of_Stability_(speech)"),
("The Qom protest, nine days later",W+"1978_Qom_protest"),
("Khomeini says 'Nothing'",W+"Ruhollah_Khomeini%27s_return_to_Iran"),
("Shredded embassy papers, carpet weavers, 77 volumes",W+"Embassy_of_the_United_States,_Tehran"),
("The fake film, the wrong visa date, 26 scripts","https://www.cia.gov/stories/story/argo-the-ingenious-exfiltration-of-the-canadian-six"),
("The desert rescue and the bus",W+"Operation_Eagle_Claw"),
("Hostages freed after 444 days","https://www.history.com/this-day-in-history/January-20/iran-hostage-crisis-ends"),
("The chocolate cake with a key","https://www.upi.com/Archives/1987/01/15/McFarlane-says-there-was-a-cake/6776537685200/"),
("Iran Air Flight 655",W+"Iran_Air_Flight_655"),
("The students planned to stay about two days","https://www.nbcnews.com/news/world/iran-student-leader-says-he-regrets-1979-u-s-embassy-n1075626"),
("America's secret information for Iraq","https://foreignpolicy.com/2013/08/26/exclusive-cia-files-prove-america-helped-saddam-as-he-gassed-iran/"),
("The Beirut bomb (Iran is widely blamed; historians still argue about it)",W+"1983_Beirut_barracks_bombings"),
("The fake film's real adverts","https://www.cia.gov/legacy/museum/artifact/argo-ads-and-articles-in-variety"),
("The Shah's official holiday","https://www.brookings.edu/articles/the-iranian-revolution-a-timeline-of-events"),
("The computer virus","https://foreignpolicy.com/2013/11/19/stuxnets-secret-twin/"),
("The nuclear deal and what came after","https://thebulletin.org/2025/06/a-simple-timeline-of-irans-nuclear-program/"),
("The 2026 war",W+"2026_Iran_war"),
("The school in Minab","https://airwars.org/citations/ap-cites-airwars-minab-documentation")]
D=["Hundreds killed on the day of the 1953 coup: the usual estimate, but I could not confirm the number","The telegram joke: the order to stop is real, the wording is ours, and some sources say it had not reached the driller yet","Everything in the 2026 chapter, because the news is still changing"]
h='''<!doctype html><meta charset=utf8><style>@page{size:148mm 210mm;margin:13mm 12mm}body{font:11.5pt/1.45 "Liberation Sans",Arial,sans-serif;color:#1c1c1c}h1{font-size:22pt;margin:0 0 4px;line-height:1.15}h2{font-size:14pt;margin:22px 0 8px;padding-top:9px;border-top:2px solid #1c1c1c;break-after:avoid}p{margin:0 0 7px;break-inside:avoid}.s{color:#6b6b6b;font-style:italic;font-size:10pt;padding-left:10px;border-left:3px solid #ddd}.l b{font-size:9pt;letter-spacing:.3px;margin-right:4px}.f{font-size:10pt}.f a{font-size:8pt;word-break:break-all;color:#1f5f99}</style>
<h1>Iran vs America, Simply Explained</h1><p>Full script, version 2. About LEN minutes.</p><p class=s>Grey text is what you see. Everything else is spoken.</p>'''.replace('LEN',f'{round(w/2804*20-1)} to {round(w/2804*20+1)}')+''.join(o)+'<h2>TRUE STORIES USED</h2><p class=f>The conversations are invented. The events are real. Main sources:</p>'+''.join(f'<p class=f>{e(t)}<br><a href="{u}">{e(u)}</a></p>' for t,u in F)+'<h2>STILL TO CHECK BEFORE RECORDING</h2>'+''.join(f'<p class=f>• {e(t)}</p>' for t in D)
open('s.html','w').write(h)
