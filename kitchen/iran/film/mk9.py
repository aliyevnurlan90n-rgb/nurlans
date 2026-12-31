# timelines for parts 2-12, made from the voices.  python mk9.py tts <model> <voice out> | python mk9.py tl <voice out>
import re,json,sys,os,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__))
SPK={}
def S(a,b,m):
    for i in range(a,b+1):SPK[i]=m
L={}
for l in open(H+'/../voice_lines.txt'):
    i,s,x=l.rstrip('\n').split('\t');L[int(i)]=(s,x)
C={'BUYER':'BU9','NARRATOR':'N','KING':'KG','CARPET SELLER':'CS','ASSISTANT':'AS9','DRILLER':'DR','BRITISH OFFICER':'BO','SOVIET OFFICER':'SO9','REZA SHAH':'RS','YOUNG SHAH':'YS',"CUSTOMER'S SON":'CU9','MINISTER':'MN','OIL MAN':'OM','AMERICAN':'US9','MOSSADEGH':'MQ','BRITISH MAN':'BM','BRITAIN':'BM','AMERICA':'US9','BORDER GUARD':'BG','KERMIT':'KR','REPORTER':'RP9','SHAH':'SH','SALESMAN':'SL','QUEEN':'QN','MAN IN DARK GLASSES':'DG','SOLDIER':'SD','TEENAGER':'TN','CARTER':'CT9','STUDENT':'STU','WORKER':'WK','RELIGIOUS MAN':'RM','KHOMEINI':'KH',"CUSTOMER'S GRANDSON":'CU7','WORKER 1':'WA','WORKER 2':'WB','GENERAL':'G','ADVISER':'AV','CIA MAN':'CI','BOSS':'BS','CANADIAN':'CN9','GUARD':'GD','SADDAM':'SA9','IRANIAN OFFICER':'IO','CLERK':'CK','APPRENTICE':'AP','SCIENTIST 1':'SC1','SCIENTIST 2':'SC2','IRAN':'IR9','CUSTOMER':'CU5','TRUMP':'TR','DIPLOMAT':'DP','AMERICAN DIPLOMAT':'AD9','IRANIAN DIPLOMAT':'IR9','OMANI DIPLOMAT':'OD','YOUNG WOMAN':'YW'}
V=dict(BU9='am_puck',N='am_michael',KG='bm_george',CS='bm_lewis',AS9='bm_daniel',DR='bm_fable',BO='bm_daniel',SO9='am_onyx',RS='am_onyx',YS='am_liam',CU9='bm_daniel',MN='am_eric',OM='bm_george',US9='am_adam',MQ='bm_george',BM='bm_fable',BG='am_echo',KR='am_liam',RP9='am_puck',SH='am_eric',SL='am_puck',QN='bf_emma',DG='am_onyx',SD='am_echo',TN='am_liam',CT9='am_adam',STU='am_liam',WK='am_adam',RM='am_eric',KH='bm_george',CU7='bm_daniel',WA='am_echo',WB='am_liam',G='am_fenrir',AV='am_puck',CI='am_adam',BS='am_onyx',CN9='am_eric',GD='am_echo',SA9='am_onyx',IO='am_eric',CK='bm_daniel',AP='af_sky',SC1='am_echo',SC2='bm_daniel',IR9='bm_george',CU5='bm_daniel',TR='am_santa',DP='bm_fable',AD9='am_adam',OD='am_eric',YW='af_heart')
SAY={'36':'What are you doing here?','44':'My father said, Thursday.','54':'I said, don\'t mention it.','137b':'And nobody has the patience to put that back together.','101':'From one, to ten?','70b':'Mister Scar On Right Forehead, was my father.','99':'Do you love the Shah?','124a':'Many thought they had won their freedom.'}
SPD={'N':1.12}
def sents(i):
    s,x=L[i]
    if s!='NARRATOR':return [(str(i),x)]
    q=re.findall(r'.+?(?:[.?!:](?=\s)|\.\.\.$|$)\s*',x);out=[]
    for a in q:
        a=a.strip()
        if a:out.append(a)
    return [(str(i)+(chr(97+k) if len(out)>1 else ''),a) for k,a in enumerate(out)]
# n = line, +s = wait, @x = mark
PT={
2:"+.35 20 21 22 +.35 23 +.7 24 +.45 25 +.55 @sand 26 +.4 27 +.35 28 +.1 29 +.45 301 +.35 30 +.2 @gush +1.5 302 +.8 @pipe 33 +.2 @drop +2.6 @s2 +.7 34 @map3 35 +.35 @hill 36 +.15 37 38 +1.0 39 +.7 @door 40 +.1 41 42 43 +1.2 303 +.8 @swap +1.4",
3:"@shop +.9 44 +1.3 @coin 45 +.2 @acc 46 47 48 +.25 49 +.8 @half 50 +.25 304 +.9 @up 305 +.3 @bed +.4 51 52 53 54 +.2 55 +.1 56 57 +.35 58 +.7 @blk +1.7 59 +1.2 @nat 60 +.4 @buy +.35 306 +1.5 307 +.9 @war 308 +.2 309 +.2 @call 61 62 63 +.7 64 +.12 65 +.7 @not 66 +.4",
4:"@spy 67 @look +1.5 68 +.2 @bord 69 70 +.7 @let 71 +.3 @mid +1.3 72 +.6 @fled 73 +.2 @hat +1.9 @rome 74 +.2 @bedq +2.0 75 +.9 @rest 76 +.1 77 +.9 78 +.35 79 +.3 @bin +1.7 80 +.7 @wash 81 +.9",
5:"@alb +.3 82 +.2 @gift 83 84 +1.5 @smile 85 +.3 @cart 86 87 +.35 @drw +1.9 88 +.3 @jets 89 90 91 92 +.5 @curt +1.0 93 +.5 @cnt +1.7 @tent 94 +.4 95 96 97 98 +.15 @dg 99 100 101 +1.9 102 +.9 @cold 103 +.6 @look2 104 105 106 +.9",
6:"@cas 107 +.3 @chk 108 109 110 @play +4.2 111 +.7 @ny 112 113 +.3 @clink +1.5 @street 114 +.2 115 116 117 118 +.8 @go 119 +.2 120 +.9 @fly 121 +.15 122 +1.8 123 +1.6 @rev 124 +.6 @fam +.8 125 126 127 +.4 @addr +2.6 @ill 128 @split 129 +.9 @gate 130 131 +.6 @viet +2.6",
7:"@emb 132 +.3 @win +3.2 @shred 133 134 135 +.1 136 +.5 137 +.15 @hero +1.7 138 +.7 @strip 139 +.4 @dc 140 141 142 143 +.7 @six 144 +.25 @ofc 145 146 +.1 147 +.6 @holly 148 +.3 @kit 149 +1.2 150 +.4 @line +1.0 151 +.8 @air +1.4 152 +.3 @tow 153 +.15 154 +.9",
8:"@des 155 +.3 156 +.4 @bus +1.4 157 +.9 @dust 158 @helm +3.0 159 +.3 @dark +1.8 @irq 160 +.3 161 +.2 @cals +2.4 @war 162 +.2 @shoes +2.4 163 +.2 @room 164 165 166 167 168 +.2 169 +.9",
9:"@why 170 +.3 @cake 171 +.2 172 +1.2 173 +.6 @guards 174 +.3 175 +.7 176 +.2 @nic 177 +.2 @zoom +2.3 178 +.7 @gulf 179 +.7 180 +.9 @out +.7 181 @sea +4.0 @wv +3.0",
10:"@sh10 182 +.2 @fuel 183 +.3 @post +.9 184 185 186 187 +.3 188 +.7 189 +.3 190 +1.1 191 +.4 @hall 192 +.2 193 194 @bang1 +1.5 195 196 @bang2 +1.3 197 +.6 198 +.3 @base 199 @crunch +1.3 200 201 +.4 202 +.9 @end10",
11:"@vien 203 +.2 @tab 204 205 206 207 +.3 @wait +.6 208 209 +.5 @deal 210 +.2 211 212 +.5 213 +.5 @jan 214 @run +3.2 @cut +1.7 215 216 +.3 217 +.4 @close +1.7 218 +1.0 219 +.5 @row +3.8 220 +.35 @bell +.8 221 222 +.2 223 +.6 @left 224 +.25 225 +.25 @tab2 +1.7 226 +.15 227 +.9",
12:"@reg 228 +.3 @bag 229 +.3 @fire 230 +.7 @sky 231 @wv2 +3.6 @why2 232 +.2 233 +.2 @lad +1.6 @two 234 +.4 @oct 235 +.5 @lamp 236 +.6 237 +1.0 @talks 238 +.2 @hear 239 +1.0 240 +.3 241 @walk +2.6 242 243 +1.5 244 +.4 @ref 245 +.4 @cup +1.3 @war12 246 +.4 @ops 247 @ribb +1.9 @gen +1.7 248 +.2 249 @pock +2.6 @rec +1.5 250 @haton +3.6",
13:"@y26 +.5 251 @cand +2.2 252 +.4 @war13 253 +.5 @cls +1.0 254 @play13 +4.0 @horm 255 +.4 @pics +3.2 @emp 256 +.5 257 @night +3.4 @port +.6 258 +.4 259 +.4 260 +2.0 @ring +1.5 @call13 261 @rcp +3.0 @whole +11.5 262 @tea +5.0 263 @hold +3.4 @black +2.0 @logo +4.0",
}
def items(p):
    for q in PT[p].split():
        if q[0]=='+':yield 'w',float(q[1:])
        elif q[0]=='@':yield 'm',q[1:]
        else:
            for k,(i,x) in enumerate(sents(int(q))):yield 'l',i,x,C[L[int(q)][0]],k
if __name__=='__main__':
    if sys.argv[1]=='tts':
        from kokoro_onnx import Kokoro
        from concurrent.futures import ThreadPoolExecutor
        D,O=sys.argv[2:4];os.makedirs(O,exist_ok=True);K=Kokoro(D+'/k.onnx',D+'/voices.bin')
        J=[q for p in PT for q in items(p) if q[0]=='l' and not os.path.exists(f"{O}/{q[1]}.wav")]
        def one(q):
            _,i,x,s,_k=q;v=V[s];t=SAY.get(i,x).replace('"','').replace('F-14s','F fourteens').replace('F-14','F fourteen');t=re.sub(r'^\.\.\.','',t)
            t=' '.join(w.capitalize() if len(w)>4 and w.isupper() else w for w in t.split())
            y,r=K.create(t,voice=v,speed=SPD.get(s,1.05),lang='en-gb' if v[0]=='b' else 'en-us');e=np.abs(y);z=np.where(e>.02*e.max())[0];y=y[max(0,z[0]-int(.02*r)):z[-1]+int(.07*r)];sf.write(f"{O}/{i}.wav",y,r)
        with ThreadPoolExecutor(4) as e:list(e.map(one,J))
        print('made',len(J))
    else:
        O=sys.argv[2];tot=0
        for p in PT:
            t=0.;M={};LL=[];MO={};prev=None
            for q in items(p):
                if q[0]=='w':t+=q[1];prev=None
                elif q[0]=='m':M[q[1]]=round(t,3)
                else:
                    _,i,x,s,k=q;y,r=sf.read(f"{O}/{i}.wav");d=len(y)/r
                    if prev:t+=.16 if k else .3
                    LL.append(dict(id=i,s=s,x=x,a=round(t,3),b=round(t+d,3)));M[i]=round(t,3);t+=d;prev=1
                    h=r/12;e=np.array([np.sqrt((y[int(j*h):int((j+1)*h)]**2).mean()+1e-12) for j in range(int(np.ceil(len(y)/h)))]);e/=np.percentile(e,92);z=[0 if u<.16 else 1 if u<.45 else 2 if u<.82 else 3 for u in e]
                    for j in range(1,len(z)):
                        if z[j]==z[j-1] and z[j]>1 and j%2:z[j]-=1
                    MO[i]=''.join(map(str,z))
            t+=.05;M['end']=round(t,3);tot+=t
            open(f"{H}/tl{p}.js",'w').write('window.PART=%d;const TL='%p+json.dumps(dict(L=LL,M=M,dur=M['end']))+';window.MO='+json.dumps(MO)+';')
            print(p,len(LL),round(t,1))
        print('total',round(tot,1),'+66.4')
