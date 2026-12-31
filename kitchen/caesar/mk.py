import re,html
p='caesar_script_v7.txt';s=open(p).read()
e=html.escape;out=[];cur=None;T=0;D=0;tab=[]
def end():
    global cur
    if cur:tab.append(cur)
for l in s.split('\n'):
    if l.startswith('# '):
        end();t=l[2:].split(' | ');cur=[t[0],0,0]
        out.append(f'<h2>{e(t[0])}<span>{e(t[1])}</span></h2>')
    elif l.startswith('~ '):cur[2]+=1.6;out.append(f'<p class=s>{e(l[2:])}</p>')
    elif l.strip():
        w,t=l.split(': ',1);n=len(re.sub(r'\([^)]*\)','',t).split());cur[1]+=n
        out.append(f'<p class="l{" n" if w=="NARRATOR" else ""}"><b>{e(w)}</b> {e(t)}</p>')
end()
rows='';clock=0;W=0
for n,w,d in tab:
    sec=w/165*60+d+(18 if n.startswith('HOOK') else 0)
    rows+=f'<tr><td>{e(n)}</td><td>{int(clock//60)}:{int(clock%60):02d}</td><td>{sec:.0f} s</td></tr>';clock+=sec;W+=w
F=[("The talking baby and the twenty coins","Our own joke","Invented, and the narrator says so. But he really did live on other people's money. Caesar was born in 100 BC in the Subura, a loud, cheap area."),
("Pirates: 20 talents, his own offer of 50, 38 days, told them to be quiet, read them poems, promised to punish them, came back with ships","Plutarch, Caesar 1-2; Suetonius, Julius 4","The comic dialogue and the poem are invented. The return with ships is true. The size of the fleet is a joke. Caesar had the pirates he caught put to death; the film only says it did not end well."),
("Refused to divorce his wife for Sulla, hid while ill, new place almost every night","Suetonius 1; Plutarch 1",""),
("Cried because Alexander had conquered so much at his age","Suetonius 7 (statue); Plutarch 11 (book)","The two writers tell it differently. We use the statue."),
("“Rather first here than second in Rome”","Plutarch 11",""),
("320 pairs of gladiators; Bibulus paid too and got no credit","Plutarch 5; Suetonius 10",""),
("The love letter in the Senate, and Cato's insult","Plutarch, Brutus 5 and Cato the Younger 24",""),
("Clodius dressed as a woman; “above suspicion”","Plutarch 9-10","The voice that gave him away is also in Plutarch."),
("Crassus and the burning houses; paid Caesar's debts","Plutarch, Crassus 2 (through Wikipedia); Plutarch, Caesar 11","The chapter in Crassus was not read directly."),
("Basket of dung on Bibulus; stayed home; “Julius and Caesar”","Plutarch, Pompey 48; Suetonius 20",""),
("Rhine bridge in 10 days, 18 days across, then destroyed; the trip to Britain","Wikipedia, Gallic Wars; Suetonius 25 and 47",""),
("Alesia, two walls","Plutarch 27; Wikipedia, Battle of Alesia","Ancient army numbers are probably too high. We say 80,000, Caesar's own number for the town."),
("One million dead, one million slaves","Plutarch 15","Modern historians doubt it. The narrator says so."),
("Vote of 370 to 22","Wikipedia, Caesar's civil war",""),
("Left dinner, got lost, the Rubicon, the dice","Suetonius 31-32; Plutarch 32","The duck is ours. “Bad for me, bad for everyone” is from Appian, Civil Wars 2.35, made simpler."),
("Pompey: “stamp my foot”","Plutarch, Pompey 57-60","Real quote, shortened."),
("Bibulus guarding the sea, Caesar got past","Wikipedia, Bibulus",""),
("The ring speech and the men in the last row","Suetonius 33",""),
("Affairs with the wives of Crassus and Pompey","Suetonius 50","Pompey had already divorced his wife. The soldiers did sing about Caesar and other men's wives, but not about these two by name."),
("The horse with toes","Suetonius 61","He said the hoofs were split and looked like toes."),
("“Aim for the face”; feast tables in Pompey's camp","Plutarch 45; Pompey 69 and 72","The words on the cake are ours."),
("Cleopatra in a bed bag, not a carpet","Plutarch 49","Another ancient writer, Dio, does not have the bag."),
("Swimming with his papers in one hand","Plutarch 49",""),
("“I came, I saw, I conquered”","Plutarch 50; Suetonius 37",""),
("40 elephants; the bald song; combing his hair forward; the crown of leaves","Suetonius 37, 45, 51","The song is made cleaner. Changing the words is our joke."),
("The 445-day year","Suetonius 40; Wikipedia, 46 BC",""),
("Did not stand up for the Senate; the crown refused, paid claps","Suetonius 78-79; Plutarch 60-61",""),
("“Are you asleep, Brutus?”","Plutarch 62; Brutus 9",""),
("Calpurnia's dream, Decimus, the letter, 23 wounds, one deadly","Plutarch 63-66; Suetonius 81-82",""),
("The man with the bill; bargaining with the pirates","Our own jokes","The debts, the offer of fifty and the money in the will are real."),
("The soldiers waiting at the gate like dogs; sixty hands going up","Our own jokes","The rule itself is real: a general could not bring his army into Rome."),
("Dictator for ten years, then for life", "Wikipedia, Dictator perpetuo","It happened in 46 and 44 BC."),
("The will: money for every citizen","Suetonius 83",""),]
f=''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td><td>{e(c)}</td></tr>' for a,b,c in F)
h=f'''<meta charset=utf8><style>@page{{size:A4;margin:17mm 16mm}}body{{font:11pt/1.45 "DejaVu Sans",Arial;color:#1c1c1c}}h1{{font-size:23pt;margin:0 0 4px}}h2{{font-size:14.5pt;margin:20px 0 7px;padding-bottom:3px;border-bottom:2px solid #a3262a;break-after:avoid}}h2 span{{float:right;font-size:10pt;font-weight:400;color:#777;padding-top:5px}}p{{margin:0 0 6px;break-inside:avoid}}.s{{color:#6a6a6a;font-style:italic;font-size:9.6pt;padding-left:9px;border-left:3px solid #ddd}}.l b{{font-size:8.6pt;color:#a3262a;margin-right:4px}}.n b{{color:#888}}table{{border-collapse:collapse;width:100%;font-size:8.8pt}}td,th{{text-align:left;vertical-align:top;padding:3px 7px 3px 0;border-bottom:1px solid #ddd}}tr{{break-inside:avoid}}.pb{{break-before:page}}</style>
<h1>Julius Caesar: The Man Who Broke Rome</h1><p>Script, version 7. Only seven people to remember: Caesar, Bibulus, Brutus, Crassus, Pompey, Cleopatra and, at the end, Octavian. {W:,} spoken words. About {round(clock/60)} minutes.</p><p class=s>Grey text is what you see. Everything else is spoken.</p>{''.join(out)}
<h2 class=pb>Time plan</h2><table><tr><th>Chapter<th>Starts<th>Length</tr>{rows}</table><p class=s>An estimate: 165 words a minute, plus time for the pictures.</p>
<h2>What is true, and where it comes from</h2><p>Suetonius and Plutarch wrote about 150 years after Caesar, so some of these are old stories and nobody can prove them. Most conversations are invented jokes around a true event.</p><table><tr><th>In the film<th>Source<th>Note</tr>{f}</table>'''
open('/tmp/claude-0/s/811571991243/scratchpad/caesar/s.html','w').write(h);print(W,clock/60);[print(t) for t in tab]
