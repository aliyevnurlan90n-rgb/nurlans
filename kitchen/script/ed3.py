s=open('vietnam_script_v2.txt').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
r("In 1965, America sent three and a half thousand Marines to Vietnam.","In 1965, America sent three and a half thousand Marines to Vietnam, to guard one airport.")
r("Four years later, there were more than half a million.","Four years later, there were more than half a million American troops.")
r("NARRATOR: Three and a half thousand men landed that day, to guard one airport. Then somebody had to guard the guards.","NARRATOR: So that's the quick job. One airport. But then somebody had to guard the guards.")
r("> 385,000... 485,000... 543,000. The counter catches fire.",'''> 385,000... 485,000... 543,000. The counter catches fire.
NARRATOR: Oh, and remember this picture?
> The frozen picture from 1945: the cheerful American and Ho Chi Minh's fighter, arm in arm, thumbs up. The camera pulls back. The same two men, twenty years older, each behind a sandbag, staring at each other.
AMERICAN: ...You look well.
FIGHTER: You taught me to shoot.
AMERICAN: Yeah. I'm hearing that.
> A shot knocks his helmet off.''')
r("GENERAL: Every single battle, sir.","GENERAL: Nearly every battle, sir.")
r("America could win every battle and still not be finished. It had to win. The North only had to still be there tomorrow.","America could win almost every battle and still not be finished. America had to win. The North just had to not give up. And it paid a terrible price for that.")
r("In April 1975, only Saigon was left. The Americans still there had a secret signal.","By the end of April, the North was at the edge of Saigon. The Americans still there had a secret signal.")
r("faster and faster, and stops at one last yellow dot. Saigon.","faster and faster, and stops right at the edge of Saigon.")
r("America hadn't run out of bombs. It had run out of reasons. Vietnam was one country.","America still had plenty of bombs. What it didn't have any more was a country that wanted to use them. Vietnam was one country again.")
r("NARRATOR: Remember this picture.","NARRATOR: Hold on to this picture.")
open('vietnam_script_v3.txt','w').write(s)
