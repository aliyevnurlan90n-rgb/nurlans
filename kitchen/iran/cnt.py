import re
L=[l for l in open('iran_script_v3.1.txt').read().strip().split('\n') if l];S=[]
for l in L:
    if l[0]=='#':S.append([l[2:],0,0,0])
    elif l[0] not in '>~':
        a,b=l.split(': ',1);n=len(re.findall(r"[\w'’-]+",b));S[-1][1]+=n;S[-1][2]+=n*(a=='NARRATOR')
    elif l[0]=='>':S[-1][3]+=1
T=sum(s[1] for s in S)
if __name__=='__main__':
    for s in S:print(s)
    print(T,sum(s[2] for s in S),'2015+',sum(s[1] for s in S[15:21]))
