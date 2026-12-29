import json
J=lambda d:json.load(open(f'/home/user/nurlans/kitchen/{d}/tl.json'))['L']
ALL=[(d,l) for d in('open','part2','rest') for l in J(d)]
fix=lambda x:x.replace('Noh Kwen','Ngo Quyen')
E=dict(n3='serious',n4='curious',n5='dry',n9='deadpan',n12='slow',n13='happily',m1='impressed',m3='dramatic',m5='tired',fr1='sighs',fr2='suspicious',fr5='proud',h3='quietly',h5='slow',h5b='serious',h7='dry',
g1='confident',g2='nervous',f1='tired',f2='flat',f2b='flat',f3='very tired, old',c1='cheerful',c1b='cheerful',c2='smiling',q1='proud',q2='very proud',o1='doubtful',a1='confused',mg1='bored, confident',ms1='reading slowly',mg2='shocked',ma1='thinking',vg1='calm',ma2='worried',vg2='calm',ma3='scared',vg3='proud',
fb1='cheerful, French accent',ff1='flat',ff2='flat',fb2='embarrassed, French accent',ff3='hopeful',fb3='polite, French accent',y1='hopeful',d1='cold',jf='annoyed',am1='excited',ho1='serious',am2='impressed',ho2='calm',ai1='whispering',tr1='busy',ai2='whispering',tr2='not interested',fb4='cheerful, French accent',ff4='suspicious',fb5='smiling, French accent')
R=dict(a3='dramatic, getting faster',a4='confused',a5='worried',a7='worried, French accent',a8='proud, French accent',a9='worried, French accent',a10='laughs',a11='nervous, French accent',a13='tired, firm',
b5='friendly',b6='proud',b7='awkward',b8='smug',b9='confused',b10='calm, smug',b12='curious',b13='flat',b14='quickly',c2='deep, calm',c5='impressed',c6='laughing, proud',c7='happily',c9='relieved',
d2='screaming',d3='laughing',d4='laughing hard',d7='panicking',d8='angry',d9='panicking',d10='slowly realising',d12='very serious lawyer',d14='screaming, joking',d15='laughing',d16='quiet, scared',
e1='shouting',e2='confused',e3='flat',e4='cheerful',e6='confident',e7='worried',e8='proud',e9='annoyed',e10='as if it is obvious',e12='awkward',e13='calm',e14='embarrassed',e16='excited, shouting',e17='curious',e18='disgusted',e21='nervous',e22='relaxed',e23='flat',
g3='hopeful',g4='proud',g5='hopeful',g6='ashamed',g10='proud, shouting',g11='excited',g12='flat',g13='worried',g14='flat',g15='angry, slow',g16='desperate',g18='suspicious',g19='polite, careful',
i2='confident speech',i3='happy',i4='dry',i6='exhausted',i8='flat',i9='very tired',i11='angry',i12='angrier',i13='helpful',i14='suspicious',i15='tired',i16='confused, loud',i17='shy',
j1='confident politician',j4='cheerful',j5='tired, cold',j6='worried',j7='cheerful',j9='suspicious',j10='very sure',j14='hopeful',j15='embarrassed',j16='shocked',j17='quietly, smiling',j19='very quickly, happy',j20='calm',j21='embarrassed',j22='polite',j24='old, tired, proud',
k3='whispering, scared',k7='worried',k8='calm',k9='shocked',k10='calm',l4='flat',l5='cheerful',l7='tired',l8='cheerful',l9='impressed',l11='very suspicious',l12='very cheerful',l13='hopeful',l14='long pause, warm',l15='disappointed')
NE=dict(a1='dry',a12='serious',b1='quick',b2='dry',b4='dry',b11='dry',c1='serious',c3='dry',c4='curious',c8='amused',c10='amused',c11='serious',c12='quiet, serious',d1='amused',d5='amused',d6='serious',d11='dry',d13='serious',e5='quick',e11='slow, serious',e15='amused',e19='dry',e20='cheerful',g1='curious',g2='serious',g7='impressed',g8='amused',g9='dry',g17='serious',
h1='quiet, serious',h2='quiet, serious',h3='quiet, very serious',i1='dry',i5='serious',i7='serious',i10='hopeful',i18='amused',i19='quiet, serious',j2='dry',j2b='quiet',j3='dry',j8='dry',j11='quiet, serious',j12='serious',j13='serious',j18='serious',j23='calm',k1='serious',k2='amused',k4='quiet',k5='quiet, slow',k6='very quiet',l1='serious',l2='quiet, serious',l3='very quiet, slow',l6='deadpan',l10='dry')
# several small parts share one voice, so only 14 files are needed
V=[('01_narrator','Max (the same narrator as before). Calm, quick, a little sarcastic. Scene 11 and the sad lines: slow and serious.',['N']),
('02_farmer','Old, tired, patient man. Never shouts. The most important voice in the film.',['F','VF']),
('03_general','Callum. Loud, overconfident American general.',['G']),
('04_johnson','Big, loud Texan man. An ordinary actor voice, not a copy of the real president.',['LJ']),
('05_nixon','Deep, serious, slightly nervous man. An ordinary voice, not a copy of the real president.',['NX','TR','KI']),
('06_american_man','Friendly, slightly awkward American office man.',['US','AS','AI','PR','RP','OF','DA','BP','CA']),
('07_american_soldier','Young American soldier.',['S1','MR','SA','PI']),
('08_second_soldier','Another young American, relaxed and deep.',['S2','AD','CP','CT']),
('09_chinese_and_mongol_general','Polite, cheerful, deep voice. Normal English.',['C','MG','A']),
('10_vietnamese_man','Calm, clever man. Normal English, no funny accent.',['Q','VG','DI','SP','SS','VO']),
('11_vietnamese_man_2','Softer, older, polite man. Normal English, no funny accent.',['H','Y','NO','SO','LT','TH']),
('12_french','Cheerful man, light French accent.',['FR','FG']),
('13_nervous_man','Thin, nervous or very serious voice.',['O','MS','MA','DM','LW','NM']),
('14_mum','Ordinary American woman, dry.',['MU'])]
WHO=dict(F='Farmer',VF='Old fighter',G='General',LJ='Johnson',NX='Nixon',TR='Truman',KI='Kissinger',US='American',AS='Adviser',AI='Office worker',PR='President',RP='Reporter',OF='Ship officer',DA='Dad',BP='Backpacker',CA='Carpenter',S1='Soldier',MR='Marine',SA='Sonar man',PI='Pilot',S2='Second soldier',AD='Big adviser',CP='Ship captain',CT='Carrier captain',C='Chinese general',MG='Mongol general',A='Admiral',Q='Ngo Quyen',VG='Vietnamese general',DI='Diem',SP='South president',SS='South soldier',VO='Viet Cong officer',H='Ho Chi Minh',Y='Young Ho',NO='North man',SO='South man',LT='Le Duc Tho',TH='Officer Thao',FR='French officer',FG='French general',O='Young officer',MS='Mongol soldier',MA='Mongol admiral',DM='Doorman',LW='Lawyer',NM='Nobel man',MU='Mum')
used=sorted({l['s'] for _,l in ALL});cov=[s for v in V for s in v[2]];assert sorted(cov)==used,(set(used)^set(cov))
o=['BAD IDEA MUSEUM - "SOMEBODY\'S AT THE DOOR"','ElevenLabs text for the WHOLE film (this replaces the older file)','','HOW TO USE','1. Model: Eleven v3. It understands the words in [brackets] as emotions and does not read them out.','2. Make ONE mp3 for each voice below (14 files). Small parts share a voice, so you need fewer files.','3. Paste only the lines under the dotted line. Lines are in film order, so please keep the order.','4. Name each mp3 like its title, for example 02_farmer. Then send them to me and I will fit them to the picture.','5. Speed: 1.1 for the narrator, 1.0 for everybody else. Fast and dry is funnier than loud.','6. The narrator is long, so it is split into parts. Make one mp3 for each part.','7. Leave a short pause between lines. An empty line is enough.','']
cnt=0;chars=0
for name,desc,ss in V:
    L=[(d,l) for d,l in ALL if l['s'] in ss]
    if name=='01_narrator':
        parts=[];cur=[];n=0
        for d,l in L:
            if n+len(l['x'])>2300:parts.append(cur);cur=[];n=0
            cur.append((d,l));n+=len(l['x'])
        parts.append(cur)
    else:parts=[L]
    for i,p in enumerate(parts):
        o+=['='*62,name+(f'_part{i+1}' if len(parts)>1 else ''),'Voice: '+desc]
        if len(ss)>1:
            order=[]
            for _,l in p:
                if not order or order[-1]!=WHO[l['s']]:order.append(WHO[l['s']])
            o+=['Who is talking, in order: '+', '.join(order)]
        o+=['.'*62]
        for d,l in p:
            e=(NE if d=='rest' else E).get(l['id'],'') if l['s']=='N' else (R if d=='rest' else E).get(l['id'],'')
            o+=[(f'[{e}] ' if e else '')+fix(l['x']),''];cnt+=1;chars+=len(l['x'])
open('../script/elevenlabs_whole_film.txt','w').write('\n'.join(o))
print(cnt,'of',len(ALL),'lines',chars,'characters; no emotion:',[l['id'] for d,l in ALL if l['s']!='N' and l['id'] not in (R if d=='rest' else E)])
