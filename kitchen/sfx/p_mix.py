import re
INC="exec(open('/home/user/nurlans/kitchen/sfx/sfx.py').read())\n"
def r(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]);return s.replace(a,b)
END="P='/tmp/claude-0/s/548149178568/scratchpad/';d=int(.011*SR)"
def common(s,tag):
    s=r(s,END,"holes()\n"+END);s=s.replace("P+'ov.wav'","P+'ov%s.wav'"%tag).replace("'o1.wav'","'o1%s.wav'"%tag).replace("'o2.wav'","'o2%s.wav'"%tag)
    return r(s,"m=vo+.46*fx*(1-.55*np.clip(en/.09,0,1))","m=vo+.62*fx*(1-.62*np.clip(en/.09,0,1))")
# ---- open
s=open('open/mix.py').read()
s=r(s,"# scene 0\n",INC+"# scene 0\n")
s=r(s,"bed(sea,0,TA,.06);sw(.02,.25);ad(.1,slidew(300,900,2.2),.22);ad(.95,pop(300),.25)","bed(jungle,0,2.4,.30);bed(prop,0,2.4,.10);ad(1.25,wood(120),.5);bed(sea,2.35,TA,.20);sw(2.3,.4)")
s=r(s,"for i in range(16):ad(.15+i*.17,step(),.24)","for i in range(13):ad(1.3+i*.21,S(['g_footstep_concrete_000','g_footstep_concrete_002','g_footstep_concrete_004'],.3,p=.8,g=.7),.40)")
s=r(s,"t=n0+(HIT-n0)*(d0+dl*i/n);ad(t,whoosh(.16,700,3600),.12);ad(t,tick(1300+900*(d0+dl*i/n)),.2)","t=n0+(HIT-n0)*(d0+dl*i/n)\n        if i%3==0:ad(t,S(['g_arrow-1','g_arrow-2','f_swish-soft','f_swish-medium'],.4,g=.5),.30+.4*(d0+dl*i/n))")
s=r(s,"ad(HIT+.02,ding(72),.3)","hush(HIT+.7,M['g2']-.02)")
s=r(s,"ad(M['g2']+.55,slidew(900,380,1.0),.12)","ad(M['g2']+.75,air(.8),.5)")
s=r(s,"bed(chop(11),M['r75'],E1,.30)","[bang(M['r75']+q,.2) for q in(.7,2.3,4.1)];bed(chop(11),M['r75'],E1,.46)")
s=r(s,"bed(jungle,M['zoom'],M['rew'],.4)","bed(jungle,M['zoom'],M['rew'],.4);hush(M['f1']-.5,M['f1']+.02,.15)")
s=r(s,"ad(t,tick(1900),.22)","ad(t,step(),.35)")
s=r(s,"for i in range(5):ad(M['y1000']+1.5+i*.5,tick(3800),.10)","ad(M['f3']-.4,S('g_creak3',.6,g=.4),.4)")
s=r(s,"knock(M['knock2']+.1,1.15)","hush(M['knock2']-.45,M['knock2']+.08);knock(M['knock2']+.1,1.15)")
s=r(s,"knock(M['knock']+.12)","hush(M['knock']-.30,M['knock']+.10);knock(M['knock']+.12)")
s=common(s,'a');open('open/mix.py','w').write(s)
# ---- part2
s=open('part2/mix.py').read()
s=r(s,"# Mongols\n",INC+"# Mongols\n")
s=r(s,"ad(M['m2']+.1,slidew(140,520,3.2),.22);","")
s=r(s,"bed(crowd,M['city'],NB,.10);bed(wind,NB,M['ms1'],.24)","bed(crowd,M['city'],NB,.16);bed(wind,NB,M['ms1'],.30)")
s=r(s,"bed(sea,M['fr2'],M['acc'],.22)","""bed(jungle,M['wait1'],M['in58'],.30);bed(crowd,M['wait1'],M['in58'],.05);ad(M['wait1']+.45,S('g_ding-2',1.,g=.3),.6);ad(M['wait1']+.95,cluck(1),.45);ad(M['wait1']+1.35,S('g_paper-3',.4,g=.5),.5)
bed(jungle,M['wait2'],TL['dur'],.30);ad(M['wait2']+.35,S('g_ding-2',1.,g=.4),.8);ad(M['wait2']+.35,S('f_mechanical-switch-heavy',.3,g=.5),.6);hush(M['wait2']+1.0,M['wait2']+1.7,.12)
bed(sea,M['fr2'],M['acc'],.22)""")
s=r(s,"ad(E('fb5')+.5,wood(120),.4)","ad(E('fb5')+.3,wood(120),.3)")
s=r(s,"bed(jungle,M['k3'],TL['dur'],.26)","bed(jungle,M['k3'],M['wait2'],.26)")
s=r(s,"knock(M['acc']+.12)","hush(M['acc']-.25,M['acc']+.1);knock(M['acc']+.12)").replace("knock(M['paris']+.2)","hush(M['paris']-.15,M['paris']+.18);knock(M['paris']+.2)")
s=common(s,'b');open('part2/mix.py','w').write(s)
# ---- rest
s=open('rest/mix.py').read()
WP=re.search(r'const WP=(\{.*?\});',open('rest/lib2.js').read()).group(1);WP=re.sub(r'(\w+):',r'"\1":',WP)
s=r(s,"W=wt;m=M\n",INC+"WP="+WP+"\nfor k in M:\n    M[k]=Mk(M[k]);M[k].w=WP.get(k,1.)\nW=wt;m=M\n")
s=r(s,"bed(jungle,m['night'],m['a12'],.35)","bed(night,m['night'],m['a12'],.55)")
s=r(s,"for i in range(4):bang(m['a12']+.2+i*.55,.35)","for i in range(7):bang(m['a12']+.2+i*.5+sr2.uniform(0,.2),[.5,.2,.35,.22,.6,.2,.3][i])\nbed(lambda d:loop(['g_turret-1','g_turret-3'],d,hi=500),m['a12']+.3,m['hat'],.10)\nhush(m['hat']-.25,m['hat']+.05)")
s=r(s,"[ad(m['tap']+i*.42,wood(170),.6) for i in range(5)];[ad(m['e21']+.2+i*.42,wood(170),.18) for i in range(9)]","hush(m['tap']-.35,m['tap'],.04);[under(m['tap']+i*.42,.85) for i in range(5)];[under(m['e21']+.2+i*.42,.32) for i in range(9)]")
s=r(s,"ad(m['tun']+.15,whoosh(1.3,80,1400),.7);bed(crowd,m['tun']+.7,m['tun']+2.05,.12)","bed(lambda d:loop(['g_wind-1'],d,hi=350),m['tun']+.1,m['tun']+2.4,.35);[under(m['tun']+q,.5) for q in(.5,1.0,1.4)];[ad(m['tun']+q,S(['g_drip-1','g_drip-2','g_drip-3'],.6,g=.5),.4) for q in(.8,1.6,2.0)];bed(lambda d:loop('g_crowd-1',d,hi=700),m['tun']+.7,m['tun']+2.05,.22);[ad(m['tun']+q,S(['g_dishes-1','g_dishes-3'],.5,hi=1600,g=.4),.4) for q in(1.1,1.8)]")
# after the serious scenes: air only
i=s.index("# 11: only air and wind");j=s.index("# 12\n");s=s[:i]+"""# 11: only air, insects far away and rain-soft wind; nothing funny until the date is on the screen
bed(wind,m['h1'],m['quiet'],.12,.8);bed(jungle,m['h1'],W('h2','for a country'),.09,.8);bed(night,W('h2','for a country'),m['h3'],.10,.8)
bed(wind,m['quiet'],float(m['quiet'])+4.0,.10,.9);ft(float(m['quiet'])+.6,float(m['quiet'])+1.95,.36,.20);ad(float(m['quiet'])+2.15,S('f_foley-wood-touch',.3,hi=1500,g=.4),.3)
"""+s[j:]
s=r(s,"bed(crowd,m['i1'],m['i2'],.10);","bed(crowd,m['i1']+.2,m['i2'],.09,.9);[ad(m['i1']+q,S(['g_camera-1','g_camera-2','g_camera-3'],.4,g=.4),.35) for q in(2.2,2.9,4.6)];")
s=r(s,"[ad(m['pop']+.15+i*.05,pop(300+(i*53)%400),.5) for i in range(34)]","[ad(m['pop']+.15+i*.13,pop(300+(i*53)%400),.6) for i in range(12)];bed(crowd,m['pop']+.2,m['i4'],.06)")
s=r(s,"[bang(m['i5']+1.7+i*.3,.22) for i in range(9)]","[bang(m['i5']+1.7+i*.33+sr2.uniform(0,.12),[.2,.35,.22,.5,.2,.24,.4,.2,.25][i]) for i in range(9)];bed(lambda d:loop(['g_turret-1','g_turret-3'],d,hi=700),m['i5']+1.7,W('i5','A small'),.12)")
s=r(s,"bed(crowd,m['j11'],W('j11','At Kent'),.18);bed(wind,W('j11','At Kent'),m['j12'],.10)","bed(crowd,m['j11'],W('j11','At Kent'),.18,.6);bed(wind,W('j11','At Kent')-.3,m['j12']+1.2,.10,.9)")
s=r(s,"ad(W('j12','the South went'),slidew(200,420,.9),.25)","ft(W('j12','the South went'),W('j12','It went'),.12,.3)")
s=r(s,"[bang(b+.5+i*.4,.5) for i in range(7)]","[bang(b+.5+i*.42+sr2.uniform(0,.15),[1,.4,.7,.25,.9,.5,.22][i]) for i in range(7)]")
s=r(s,"[ad(m['noans']+i*1.05,ringp(.62),[.9,.7,.5][i]) for i in range(3)]","""kE=W('k1','So when')+.25;kn=(W('k1','the South picked')-kE+.25)/4.3
[(bang(kE+i*kn,[.75,.5,.9,.6][i]),ad(kE+i*kn+.05,S('g_drum-%d'%(i+1),.7,p=.7,hi=900,g=.7),.5)) for i in range(4)];bed(crowd,kE,m['noans'],.05);bed(lambda d:loop(['g_turret-1','g_turret-3'],d,hi=450),kE,m['noans'],.10)
bang(m['k2']+.45,.8);bed(lambda d:loop('g_heartbeat-1',d,hi=300),m['k2']+.5,W('k2','The Americans'),.22);[bang(m['k2']+q,.2) for q in(1.2,1.9,2.7)]
kS=W('k4','to the ships');bed(crowd,m['k4'],kS,.20);[bang(m['k4']+q,g_) for q,g_ in((.4,.24),(1.3,.5),(2.1,.2))];ft(m['k4'],kS,.07,.35);bed(lambda d:loop('g_siren-1',d,hi=900),m['k4'],kS,.05)
ad(m['noans'],ringp(3.0),.8);hush(float(m['noans'])+1.95,float(m['k2'])-.05,.05)""")
s=r(s,"bed(chop,m['k4'],W('k4','And then'),.12)","bed(chop(),m['k4'],W('k4','And then'),.34)")
s=s.replace("bed(chop,","bed(chop(),")
i=s.index("[(ad(m['kids']+.45");j=s.index("bed(cheer,m['kids']+3.15");s=s[:i]+"[ad(m['kids']+.85+i*.5/1.19,step(),.7) for i in range(5)];bed(sea,m['kids'],m['l1'],.12);bed(wind,m['kids'],m['l1'],.08);"+s[j:]
s=s.replace("bed(cheer,m['kids']+3.15,m['l1']+.3,.4,.2)","bed(cheer,m['kids']+3.15,m['l1']+.3,.34,.35)")
s=r(s,"bed(wind,m['l3'],m['sits'],.05)","bed(wind,m['l3'],float(m['dark2'])+1.4,.05,1.2);bed(night,float(m['l3'])+1,float(m['dark2'])+2.2,.10,1.6);bed(dawn,float(m['dark2'])+.9,m['kn2']-.05,.42,1.5);ad(float(m['dark2'])+2.0,S('g_rooster-2',1.8,hi=2500,g=.4),.22);ad(m['sits']+1.2,S('g_porcelain-3',.4,g=.4),.4);hush(m['kn2']-.28,m['kn2']+.03)")
s=r(s,"ad(m['sits']+.7,wood(200),.2);","")
i=s.index("[ad(m['years']+.9");j=s.index("knock(m['kn3']+.05)");s=s[:i]+"""y=float(m['years']);[ad(y+.7+i*.24,S(['f_mechanical-ratchet-light','f_foley-card-touch'],.2,g=.4),.35) for i in range(16)];[ad(y+1.0+i*.42,S(['g_hammer-1','g_hammer-3','g_wood_chop-2','g_sawing-1'],.5,hi=3500,g=.5),.35) for i in range(6)];bed(street,y+1.5,m['kn3'],.26,1.);[ad(y+2.3+i*.8,horn2(.25),.4) for i in range(3)]
hush(m['kn3']-.25,m['kn3']+.03);"""+s[j:]
s=r(s,"bed(motor,m['kn3']+1.4,m['eat'],.05);bed(crowd,m['kn3']+1.4,m['eat'],.03)","bed(street,m['kn3']+1.4,m['eat'],.15,.4)")
s=r(s,"m['chk']+1.6,","");s=r(s,"ad(m['chk']+.35,creak(.3),.3);ad(m['chk']+1.,pop(440),.45)","ad(m['chk']+.4,creak(.4),.35);ad(m['chk']+1.3,wood(180),.35);hush(m['chk']+2.5,m['chk']+4.1,.22)")
i=s.index("[ad(m['eat']+.9+i*.3");j=s.index(END);s=s[:i]+"""e=float(m['eat']);k=float(m['cta']);z=TL['dur'];bed(street,e,z,.07,1.);bed(dawn,e,z,.40,1.);bed(lambda d:loop('g_crickets-1',d,lo=300),e+1,z,.05,1.5)
ad(e+.8,S(['g_porcelain-1','g_dishes-2'],.6,g=.5),.55);ad(e+.95,S('f_foley-wood-slide',.3,g=.4),.4);[ad(q,S(['g_eat-1','g_eat-2','g_eat-3','g_eat-5'],.45,hi=5000,g=.4),.35) for q in(e+1.7,e+2.3,k+1.5,k+2.1)];ad(e+3.0,S(['g_porcelain-3'],.4,g=.4),.4);hush(float(m['l15'])-.35,float(m['l15'])+.02,.3)
ad(k+1.3,cluck(1),.35);ad(k+2.5,S('g_impactPlank_medium_002',.35,g=.5),.5);ad(k+3.12,S('f_mechanical-switch-light',.2,g=.5),.5);ad(k+3.22,S('g_ding-1',1.1,g=.3),.55)
g_=np.ones(N);q=int(.9*SR);g_[-q:]=np.linspace(1,0,q);fx*=g_
"""+s[j:]
# silences before the punchlines
s=r(s,END,"for q,a in(('a8',.35),('b13',.4),('c10',.0),('d12',.3),('e4' if 'e4' in m else 'e5',.0),('g6',.35),('j5',.4),('j17',.35),('l12' if 'l12' in m else 'l11',.3)):\n    if a:hush(float(m[q])-a,float(m[q])+.05,.08)\n"+END)
s=common(s,'c');open('rest/mix.py','w').write(s)
