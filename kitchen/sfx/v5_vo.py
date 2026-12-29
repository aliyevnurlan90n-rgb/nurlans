# one-time: puts the version 5 timeline into the three vo.py files
import re
def main(p,fast):
    s=open(p).read();i=s.index("if __name__=='__main__':")
    return s[:i]+f"if __name__=='__main__':\n    # voices are never made here any more: only the timing is rebuilt\n    sys.path.insert(0,'../sfx');from tlb import build;build(T{fast})\n"
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a);return s.replace(a,b)
# ---- open
p='open/vo.py';s=main(p,',FAST').replace('import subprocess,json,','import sys,subprocess,json,')
i=s.index("('yr4',1.5)");j=s.index("('zoom',1.1)")
s=s[:i]+"""('yr4',.35),('n2','N','Over the next four years, that number kept growing. By 1969 it was more than half a million.',0),(0,.15),('hit',1.7),('mess',1.9),('g2','G','Slight change of plans.',.95),
(0,.75),('r75',1.05),('n3','N','And ten years after that quick job, the most powerful country on Earth was leaving by helicopter.',1.22),(0,.35),('n4','N','So, how did that happen?',1.1),
"""+s[j:]
s=rep(s,"('zoom',1.1),('f1'","('zoom',1.2),('f1'")
s=rep(s,"quick visit.',1.16),(0,.1),","quick visit.',1.16),(0,.25),('nv1','N','This is Vietnam. Good rice land, busy ports, and one very large neighbour. China.',0),(0,.35),('nv2','N','In 111 BC, the Chinese empire decided it wanted them too.',0),(0,.3),")
s=rep(s,"('f3z',.95),","('f3z',1.05),")
s=rep(s,"thousand years.',1.24),(0,.12),","thousand years.',1.24),(0,.55),")
s=rep(s,"had an idea.',1.16),\n('snap',.4)","had an idea.',1.16),(0,.25),('nq1','N','He was a Vietnamese commander, and a Chinese fleet was on its way to take the country back.',0),(0,.15),\n('snap',.4)")
s=rep(s,"('lookup',1.75),\n('river',.45)","('lookup',1.75),\n('stk1',2.5),('river',.45)")
s=rep(s,"('a1','A','Where did the river go?',.95),('free',2.0)","('a1','A','Where did the river go?',.95),(0,.45),('atk',2.7),('free',2.0)")
open(p,'w').write(s)
# ---- part 2
p='part2/vo.py';s=main(p,'')
s=rep(s,"(0,.1),('gb2',2.3),('m5'","(0,.15),('m5'")
s=rep(s,"fixed.',1.05),('angel',.65),","fixed.',1.05),('angel',.75),\n('pl1','N','But most of it wasn\\'t funny. Vietnamese workers grew the rubber and dug the coal, for almost nothing. And the money sailed to France.',0),(0,.25),('pl2','N','People who asked for a say in their own country could end up in prison.',0),(0,.5),")
s=rep(s,"('j40',1.05)","(0,.3),('hq1','N','He wanted one thing. A free Vietnam. The big powers didn\\'t listen. The communists said they would.',0),(0,.6),\n('j40',1.15)")
open(p,'w').write(s)
# ---- rest
p='rest/vo.py';s=main(p,'')
def R(a,b):
    global s;s=rep(s,a,b)
R("America had a theory.',1.12),('dom',0.75)","America had a theory.',1.12),(0,.2),('cw1','N','This was the Cold War. The Soviet Union was communist. So, now, was China. And America feared one country after another would be next.',0),(0,.2),('dom',0.75)")
R("('drawn',0.6),","('drawn',0.7),('turn',5.6),")
R("Correct.',.92),(0,.18)","Correct.',.92),(0,.4)")
R("('rope',1.65),('ding',1.2),('night',0.7)","('ropeq',.75),('rope',2.6),('ding',1.35),('night',0.8)")
R("('lights',1.05),('siege',2.3)","('lights',1.9),('siege',2.5)")
R("('hat',1.3),('desk',4.1)","('hat',1.3),('desk',4.8)")
R("only temporary.',1.14),('saw',1.15),","only temporary.',1.14),(0,.4),('b1n','N','Ho Chi Minh\\'s communists ran the North, from Hanoi. An anti-communist government ran the South, from Saigon.',0),(0,.3),('saw',1.25),")
i=s.index("('b2','N'");j=s.index("('b3','N'")
s=s[:i]+"""('b2','N','In two years there\\'d be an election, and the country would join back together.',1,None,('b2',0,3.86)),(0,.7),
('b2m','N','Meanwhile, almost a million people moved south,',1,None,('b2',3.88,6.60)),(0,.2),('b2n','N','Many were Catholics, or had worked with the French. They were afraid of life under communism.',0),(0,.6),
('b2l','N','and in the North, thousands were executed in a campaign against landowners.',1,'In the North, thousands were executed in a campaign against landowners.',('b2',6.72,99)),(0,.9),
"""+s[j:]
R("he should be in charge.'),(0,.2),","he should be in charge.'),(0,.15),('b4n','N','Only the South voted. Diem, against the old emperor, Bao Dai.',0),(0,.25),")
R("democracy.',1.02),('stamp',1.6),","democracy.',1.02),(0,.3),('b15','N','So the election to reunite Vietnam was never held. And the temporary line became a border.',0),(0,.2),('stamp',1.9),")
i=s.index("('c1','N'");j=s.index("('adv',0.55)")
s=s[:i]+"""('c0','N','Meanwhile, inside South Vietnam, an insurgency was growing against the southern government. These fighters became known as the Viet Cong. And North Vietnam was increasingly helping them with weapons, supplies and men.',0),(0,.5),
('c1','N','And President Kennedy sent the South some advisers. Not soldiers! Advisers.',1,None,('c1',6.12,99)),"""+s[j:]
R("a lot of advice.'),(0,.15),('c4'","a lot of advice.'),(0,.3),('c3n','N','So these were the two sides. South Vietnam and America, against North Vietnam and the Viet Cong.',0),(0,.7),('c4'")
R("('s7e',0.7),","('s7e',0.8),('sv1','N','Without Diem, South Vietnam kept changing leaders. Then changing them again. It\\'s hard to win a war like that.',0),('rev',2.3),")
i=s.index("('d6','N'");j=s.index("('d7','SA'")
s=s[:i]+"""('d6','N','In August nineteen sixty-four, North Vietnamese boats attacked an American ship.',1,'In August 1964, North Vietnamese boats attacked an American ship.',('d6',0,4.4)),(0,.55),
('d6b','N','Two days later, on a dark and stormy night, they attacked again! Probably. Maybe.',1,None,('d6',4.5,99)),(0,.15),"""+s[j:]
i=s.index("('d13','N'");j=s.index("('ton2',2.5)")
s=s[:i]+"""('d13','N','But by then, Congress had already voted. Five hundred and four, to two.',1,None,('d13',0,4.05)),(0,.35),('d13n','N','Congress gave President Johnson broad authority to use military force in Southeast Asia.',0),(0,.3),"""+s[j:]
R("('spin',1.6),","('spin',1.9),('ck1','N','And his little list of jobs got longer.',0),('ckl',6.6),")
R("('tun',2.55),","('tun',1.9),('tn1','N','Under the base were miles of tunnels. Beds, kitchens, storerooms, hidden doors. You could bomb the jungle flat, and miss all of it.',0),(0,.3),('hush',1.3),")
R("('noch',0.85),","('noch',0.95),('ko1','N','It had happened before. In Korea, American troops got close to China\\'s border, and China sent in a huge army.',0),(0,.45),")
R("Bigger.',.92),('sum',1.2),","Bigger.',.92),('sum',1.3),('su1','N','North Vietnam got weapons from the Soviet Union and China.',0),(0,.25),")
R("('pop',1.5)","('pop',1.6)")
R("nobody joined us.',1.0),('news',1.4)","nobody joined us.',1.0),(0,.3),('i6b','N','But it changed the war.',0),(0,.15),('news',1.4)")
R("('two2',2.7)","('two2',4.2)")
R("('j7z',0.55),","('j7z',0.6),('j7n','N','America still paid for much of it. Weapons, money, and planes in the sky.',0),(0,.4),")
i=s.index("('j11','N'");j=s.index("('four',2.4)")
s=s[:i]+"""('j11','N','Back home, students filled the streets. At Kent State University, soldiers opened fire on a protest, and four students were killed.',1,None,None,'When the United States expanded the war into Cambodia, protests erupted across America. At Kent State University, National Guardsmen shot and killed four students.'),"""+s[j:]
i=s.index("('j12','N'");j=s.index("('plan',1.1)")
s=s[:i]+"""('j12','N','Then came the test. In nineteen seventy-one, the South went into Laos without American ground troops, to finally cut the Trail. It went badly.',1,'Then came the test. In 1971, the South went into Laos without American ground troops, to finally cut the Trail. It went badly.',('j12',0,7.6)),(0,.8),
('j12b','N','In nineteen seventy-two, the North attacked with tanks. The South held, with a lot of help from American planes. Everyone noticed that last part.',1,'In 1972, the North attacked with tanks. The South held, with a lot of help from American planes. Everyone noticed that last part.',('j12',7.66,99)),"""+s[j:]
i=s.index("('k1','N'");j=s.index("('noans',2.3)")
s=s[:i]+"""('k1','N','And that promise to come back? Nixon had to resign, over a completely different disaster.',1,None,('k1',0,4.6)),(0,.45),
('k1b','N','Congress was tired of the war, and cut the money.',1,None,('k1',4.62,7.25)),(0,.25),('k1n','N','The North still had help. The South began to run short of shells, fuel and spare parts.',0),(0,.5),
('k1c','N','So when the North came south in nineteen seventy-five, with everything it had, the South picked up the phone.',1,'So when the North came south in 1975, with everything it had, the South picked up the phone.',('k1',7.3,99)),(0,.1),"""+s[j:]
R("('note2',1.2)","('note2',1.7)")
R("('hold',7.6),\n('dark2',2.6),('sits',2.4),('kn2',1.0)","('hold',8.6),\n('dark2',2.8),('l6b','N','Four years later, Vietnam had overthrown Cambodia\\'s Khmer Rouge regime, an ally of China. And China sent an army over Vietnam\\'s northern border.',0),(0,.5),('sits',2.0),('kn2',1.0)")
R("(0,.2),('l6','N','Nineteen seventy-nine.',1.05,'1979.'),(0,.15)","(0,.35)")
open(p,'w').write(s)
