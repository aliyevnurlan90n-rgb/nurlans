import os;HERE=os.path.dirname(os.path.abspath(__file__))+'/';NAME='s2';exec(open(HERE+'../vlib/mixlib.py').read())
# hook
engine(0,M['frz'],70,150,.032);s('m_tire-screech_174',.0,.10,1.0);s('g_impactMetal_medium_001',.5,.12);s('f_mechanical-shutter-heavy',M['frz'],.5);s('g_impactWood_heavy_001',M['frz']+.06,.5)
# who he was
s('f_whoosh-medium-soft',M['frz']+.36,.2);s('f_foley-paper-slide',M['frz']+.5,.25);s('g_crow-1',W('n1','loud')+.02,.10,.6);s('g_ding-1',W('n1','brilliant'),.16,.7)
a=W('n1','very');s('g_creak1',a-.05,.3,.4);s('f_zip-in-medium',a+.42,.28,1.2,.6);s('g_creak3',a+.45,.25,.9);loop('g_wind-4',a+.7,A('n2')-.1,.03,.4,.1);s('g_airplane-1',a+.8,.18,1.6,1,0,.4)
# the joke
s('f_whoosh-fast-soft',A('n2')-.12,.2);s('g_ding-2',W('n2','joke')+.2,.14,.8);s('g_car_start-1',W('n2','he',1)-.1,.22,1.2);engine(W('n2','he',1),W('n2','drive')-.05,48,62,.028)
d=W('n2','drive')-.05;s('f_whoosh-slow-medium',d+.2,.35,1.6);engine(d,W('n2','scream')-.18,60,160,.045);s('g_impactWood_medium_002',W('n2','lake')-.1,.3);s('g_breath-1',W('n2','scream')-.05,.4,.7)
engine(A('d2')-.06,M['splash']+.2,90,190,.034);s('m_tire-screech_174',A('d2')-.05,.12,1.6);s('f_whoosh-fast-hard',M['splash'],.3)
sp=M['splash']+.22;s('g_splash-1',sp,.9,2.0);s('g_splash-3',sp+.03,.8,1.8);s('f_impact-deep-hard',sp,.5,1);loop('g_bubbles-1',sp+.1,sp+.68,.09);s('g_splash-2',sp+.64,.5,1.2);s('g_pop-1',sp+.68,.3)
loop('g_water_flow-1',sp+.7,M['key']-.3,.016);s('g_duck-1',Z('d3')+.22,.24,.5)
s('g_wood_chop-2',W('d4','face'),.2);w=W('d5','swim');s('f_whoosh-fast-soft',w-.45,.12);s('g_impactSoft_medium_001',w-.02,.35);s('g_duck-2',w+.22,.28,.5);s('g_impactWood_heavy_001',W('d5','true')-.02,.45)
# the key
b=W('d13n','broad')-.32;s('f_whoosh-medium-medium',M['key']-.3,.22);s('g_chain-1',b,.3,.8);s('f_impact-heavy-hard',b+.28,.6);s('g_impactBell_heavy_001',b+.28,.3,1.6);s('g_ding-3',b+.6,.14);s('f_foley-fabric-slide',Z('d13n')-.2,.4);s('g_pop-1',Z('d13n')-.16,.3)
# the second hill
engine(M['road']-.06,M['dark']+.1,80,130,.032);loop('g_wind-4',M['road'],M['dark']+.8,.03);s('m_tire-screech_174',A('d14')-.04,.16,1.4);s('f_cinematic-thunder-big',M['road']+.1,.32,2.6);s('f_whoosh-fast-medium',M['road']-.05,.3)
s('g_heartbeat-1',M['stare']+.35,.35,1.1);s('f_bass-sub-drop-medium',Z('d16')+.1,.45,1.2);s('f_whoosh-medium-hard',M['dark']-.04,.35);s('f_whoosh-slow-medium',M['dark']+.1,.35,.75)
# music
m('Kool Kats',0,M['frz'],.065);m('Americana',M['frz']+.4,A('d2')-.3,.045);m('Kool Kats',A('d2')-.1,sp,.065,2);m('Bumbly March',A('d3')+.55,M['key']-.35,.034)
m('Expeditionary',M['key']-.25,M['road']-.08,.042);m('Faceoff',M['road']-.05,A('d15')+2.55,.05,0,.05,.5)
# the channel's ending
s('f_whoosh-medium-soft',M['cta']-.02,.32);s('g_impactPlank_medium_001',M['cta']+.26,.4);s('g_pop-1',M['cta']+.22,.35);s('g_ding-1',M['cta']+.44,.22,1.0)
m('Exotic Battle',M['cta'],M['end']-.02,.06,6,.04,.35)
finish()
