s=open('vietnam_script_v2.txt').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# cold open
s='''# 0. SLIGHT CHANGE OF PLANS
> Bright map. America, huge. Vietnam, tiny. A general draws one small, neat arrow between them.
NARRATOR: In 1965, America sent three and a half thousand Marines to Vietnam.
GENERAL: Quick job. In and out.
> Text: 4 YEARS LATER. The map is completely covered in arrows. The general is stuck inside them.
NARRATOR: Four years later, there were more than half a million.
GENERAL: Slight change of plans.
> Text: 1975. A rooftop. A helicopter. A very long queue.
NARRATOR: And ten years after that quick job, the most powerful country on Earth was leaving by helicopter. So how did that happen?
> Snap zoom across the map into Vietnam. A farmer, a table, a bowl of rice. He looks up at us.
FARMER: How long have you got?
> Everything rewinds. Text: 2,000 YEARS EARLIER. Same farmer. Same table. Same lunch.
'''+s
r("> Bright map. Zoom into Vietnam. Birds, sun, rice fields. A FARMER sits down with a bowl of rice. Behind him a wooden sign: DAYS SINCE LAST INVASION.\nNARRATOR: This is Vietnam. It has beaches, mountains, and some of the best food on the planet. And for two thousand years, it's had one problem.",
"> Birds, sun, rice fields. Behind the farmer, a wooden sign: DAYS SINCE LAST INVASION.\nNARRATOR: This is Vietnam. Beaches, mountains, and some of the best food on the planet. And for two thousand years, it's had one problem.")
# trims
r("They'd beaten China. They'd beaten Persia. They'd invaded Russia in the winter, on purpose, and won.","They'd invaded Russia in the winter, on purpose, and won.")
r("NARRATOR: France took over the whole place, and took control of the salt, the alcohol, and the opium. They built railways and grand boulevards, mostly for the French, mostly by the Vietnamese. And they brought bread.","NARRATOR: France took the land, the rubber, and yes, really, the salt. In return, Vietnam got bread.")
r("NARRATOR: China tried again. And again. And then, in 1858, somebody knocked on a completely different door.","NARRATOR: China tried again. And again. And then, in 1858, somebody new.")
r("NARRATOR: By 1963 there were sixteen thousand of them. That's a lot of advice.\n","NARRATOR: By 1963 there were sixteen thousand of them. That's a lot of advice.\n")
r("NARRATOR: They tried moving farmers into fenced villages, to keep the communists out. And the officer in charge worked so fast. Everybody loved him.","NARRATOR: They built fenced villages, to keep the communists out. And the man in charge was so fast.")
r("AMERICAN: Amazing! How do you build so many?","AMERICAN: How do you build so many?")
# tech scene: shorter, the trail moves to the new scene
r("America had the biggest, richest, most advanced army in the world. So naturally, it tried science. It built a machine","America had the most advanced army in the world. So naturally, it tried science. It built a machine")
r("NARRATOR: Then America tried to control the weather. Really. For five years, planes made it rain on that jungle path, to turn it into mud.\n> Rain. The farmer opens an umbrella and keeps pushing the bicycle. Ding ding.\n","")
# new scene
r("# 10. THE PART THAT ISN'T FUNNY",'''# 10. THE MATHS
> Blackboard. The general, a pointer, and one enormous sum.
NARRATOR: So with all that power, why wasn't America winning? Well, here was the plan. America wouldn't invade the North, in case China joined in. And nobody wanted China to join in.
> The farmer, from the back of the room, shakes his head very slowly.
NARRATOR: So instead of taking land, the plan was to wear the enemy down. Beat them faster than they could replace their soldiers, until they gave up. And to know if it was working, they counted. Everything.
> A wall of charts. All of them go up.
JOHNSON: So we're winning?
GENERAL: Every single battle, sir.
JOHNSON: And the enemy's smaller?
GENERAL: No, sir. Bigger.
> Everyone turns to look at the sum again.
NARRATOR: Because the North just kept sending more. More people, more rice, more bullets, down a secret network of jungle roads called the Ho Chi Minh Trail. America bombed it for years. By morning, there was a road around the hole.
> BOOM. A hole. Night. Little lamps. Ding ding. Morning: a neat new road curving round the hole.
NARRATOR: So America tried to control the weather. Really. For five years, planes made it rain on the Trail, to turn it into mud.
> Rain. The farmer opens an umbrella and keeps pushing his bicycle.
NARRATOR: And down in the South, it went like this.
GENERAL: Great news, sir! We've captured the hill!
JOHNSON: Wonderful! What happens now?
GENERAL: We leave the hill.
JOHNSON: ...And then?
GENERAL: They come back to the hill.
JOHNSON: ...And then?
GENERAL: Sir, do you like the hill?
NARRATOR: And that was the whole problem. America could win every battle and still not be finished. It had to win. The North only had to still be there tomorrow.
> The farmer's door. A soldier from each side is standing there. Both smile at him.
SOLDIER: Whose side are you on?
FARMER: Which of you is here tonight?
# 11. THE PART THAT ISN'T FUNNY''')
r("# 11. THE END IS IN VIEW","# 12. THE END IS IN VIEW");r("# 13. ROOM FOR ONE MORE","# 14. ROOM FOR ONE MORE");r("# 14. LUNCH","# 15. LUNCH")
r("They even got inside the American embassy. And here's the strange part. It failed. They lost nearly every battle.","A small team even broke through the wall of the American embassy, though they never got inside the building. And here's the strange part. It failed. They lost nearly every battle.")
r("NARRATOR: But Americans had just been told it was nearly over. And that was the day they stopped believing it.",'''NARRATOR: Because Americans had just been told it was nearly over. They'd been losing faith for a while. Now they'd seen it with their own eyes, on their own sofas. By that summer, for the first time, most of them said sending troops had been a mistake.''')
cut("# 12. LEAVING IS HARD","# 14. ROOM",'''# 13. LEAVING IS HARD
> Richard Nixon slides in with two big smiles.
NIXON: I'm going to end this war!
NARRATOR: Said Nixon, in 1968.
> Text: 1969. 1970. 1971. 1972. Nixon in the same pose, sweating more each time.
NARRATOR: His plan was called Vietnamization. American soldiers would go home, and South Vietnamese soldiers would take over the fighting.
> A US soldier hands a South Vietnamese soldier a huge pile of guns, keys, and a helicopter.
AMERICAN: Congratulations. The war's all yours!
SOUTH SOLDIER: It was always ours.
AMERICAN: ...
SOUTH SOLDIER: Is there a manual?
AMERICAN: Yep! It's in English.
NARRATOR: And the Americans really did go home. But to buy time, Nixon secretly bombed Cambodia, the country next door. Then he invaded it.
REPORTER: Sir, how is that leaving?
NIXON: We're leaving through Cambodia.
NARRATOR: Back home, students filled the streets. At Kent State University, soldiers opened fire on a protest, and four students were killed.
> Silence. Two seconds. Four empty chairs in a classroom.
NARRATOR: Then came the test. In 1971, the South went into Laos without American ground troops, to finally cut the Trail. It went badly. In 1972, the North attacked with tanks. The South held, with a lot of help from American planes. Everyone noticed that last part.
> A South Vietnamese officer looks up at the planes. Then at a calendar. Then at the planes.
NARRATOR: Finally, in January 1973, there was a deal. America leaves, the prisoners come home, and the shooting stops.
SOUTH PRESIDENT: And the North's army goes home too?
NIXON: Ah. No. They're staying.
SOUTH PRESIDENT: In my country?
NIXON: Just in some of the rooms.
NARRATOR: Nixon promised that if the North broke the deal, America would come back. And the two men who made it, Henry Kissinger and Le Duc Tho, won the Nobel Peace Prize.
> Phone rings. Split screen.
KISSINGER: I'll take it!
LE DUC THO: Is there peace?
NOBEL MAN: ...Not really, no.
LE DUC THO: Then no, thank you.
> Click.
NARRATOR: In March, the last American combat troops flew out. The farmer walked them to the door.
MARINE: Told you. Not long.
> Text: 8 YEARS LATER. The marine now has a moustache and a bad back.
''')
r("NARRATOR: Two years later, the North came south with everything it had. City after city. The South ran low on fuel, ammunition, and friends.",'''NARRATOR: And that promise to come back? Nixon had to resign over a completely different disaster. Congress was tired of the war and cut the money. So when the North came south in 1975 with everything it had, the South picked up the phone.
> A phone rings in an empty office in Washington. And rings. And rings.''')
r("NARRATOR: On the thirtieth of April, 1975, the war was over. Vietnam was one country. It","NARRATOR: On the thirtieth of April, 1975, the war was over. America hadn't run out of bombs. It had run out of reasons. Vietnam was one country. It")
open('vietnam_script_v2.txt','w').write(s)
m=open('mk.py').read()
m=m.replace('vietnam_script_v1.txt','vietnam_script_v2.txt').replace('about 12 minutes','version 2, about 14 minutes')
m=m.replace('("White Christmas signal"','''("Embassy attack: inside the wall, never inside the building","https://en.wikipedia.org/wiki/Tet_Offensive_attack_on_the_United_States_embassy"),
("American opinion: majority says mistake, August 1968","https://news.gallup.com/vault/191828/gallup-vault-hawks-doves-vietnam.aspx"),
("The wear-them-down plan and why it failed","https://www.wikipedia.com/wiki/Tet_Offensive"),
("A hill captured in May 1969, left in June, then taken back","https://www.history.com/this-day-in-history/june-5/u-s-troops-abandon-hamburger-hill"),
("The Ho Chi Minh Trail","https://www.airandspaceforces.com/article/1105trail"),
("Handing over the war, Cambodia and Laos","https://history.state.gov/milestones/1969-1976/ending-vietnam"),
("The 1973 deal let the North's army stay","https://en.wikipedia.org/wiki/Paris_Peace_Accords"),
("White Christmas signal"''')
m=m.replace('''<a href="{u}">{html.escape(t)}</a></p>\'''','''{html.escape(t)}<br><a href="{u}">{html.escape(u)}</a></p>\'''').replace('.f a{','.f a{font-size:8pt;word-break:break-all;')
open('mk2.py','w').write(m)
s=open('vietnam_script_v2.txt').read()
r("NARRATOR: That's not a joke. China ruled Vietnam, on and off, for about a thousand years. Until the year 938, when China sent a fleet up this river, and a man named Ngo Quyen had an idea.","NARRATOR: That's not a joke. China ruled Vietnam, on and off, for about a thousand years. Until 938, when a man named Ngo Quyen had an idea.")
r("He hid giant spikes under the water, waited for the ships to sail in at high tide, and then the tide went out.","He hid giant spikes in a river, let the Chinese fleet sail in at high tide, and then the tide went out.")
r("In 1911, a young man left Vietnam, working in the kitchen of a French ship. He ended up in Paris. And when the First World War finished and all the world leaders came to town to talk about freedom, he thought: oh, great. We'd like some of that.","In 1911, a young man left Vietnam in the kitchen of a French ship, and ended up in Paris. And when the First World War finished, all the world leaders came to town to talk about freedom.")
r("In World War Two, Japan moved in. So Ho went into the jungle to fight them, and a small team of friendly foreigners jumped out of the sky to help him. Guess who.","In World War Two, Japan moved in. So Ho went into the jungle to fight them, and somebody jumped out of the sky to help him.")
r("So now France is fighting Ho Chi Minh, and America has to choose. On one side, a man who quotes Thomas Jefferson. On the other side, France, who would like some money. But Ho was a communist. And America had just come up with a theory.","So France is fighting Ho Chi Minh, and America has to choose. A man who quotes Thomas Jefferson, or France, who would like some money. But Ho was a communist. And America had a theory.")
r("In two years there'd be an election, and the country would join back together. Simple! Meanwhile, almost a million people ran south, and in the North, thousands were executed for the crime of owning land. Less simple.","In two years there'd be an election, and the country would join back together. Meanwhile, almost a million people ran south, and in the North, thousands were executed in a campaign against landowners.")
open('vietnam_script_v2.txt','w').write(s)
