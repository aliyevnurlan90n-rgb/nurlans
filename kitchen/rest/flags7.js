// ================= flags in the offices =================
const star7=(x,y,r,w,q='#fff')=>{c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.42:r;c.lineTo(x+k*Math.cos(a),y+k*Math.sin(a))}c.closePath();c.fillStyle=q;c.fill()};
let FU7=0;
const FLG7={us:()=>{for(let i=0;i<7;i++){c.fillStyle=i%2?'#f6f0e2':'#c0392f';c.beginPath();c.moveTo(-30+i*19,-620);c.lineTo(-11+i*19,-620);c.lineTo(-22+i*24,-150);c.lineTo(-46+i*24,-150);c.fill()}c.fillStyle='#2f4675';c.beginPath();c.moveTo(-40,-620);c.lineTo(120,-620);c.lineTo(120,-452);c.quadraticCurveTo(40,-392,-40,-412);c.fill();for(const[x,y]of[[6,-556],[42,-540],[74,-512],[2,-504],[38,-488],[72,-464],[2,-452],[38,-436]])star7(x,y,12,2,'#fff')},
 pr:()=>{c.fillStyle='#2f4675';c.fillRect(-60,-640,240,500);c.save();c.translate(42,-390);c.fillStyle='#e8d9a8';c.fill(E(0,0,40,48));c.fillStyle='#8a6a2c';c.fill(E(0,0,32,40));c.fillStyle='#fff';c.fill(E(0,-2,16,24));c.restore();for(let i=0;i<8;i++){const a=i/8*6.283;star7(42+56*Math.cos(a),-390+68*Math.sin(a),7,2,'#fff')}},
 sv:()=>{c.fillStyle='#f2c437';c.fillRect(-60,-640,240,500);c.fillStyle='#c4342a';for(const i of[0,1,2]){c.beginPath();c.moveTo(12+i*22,-620);c.lineTo(24+i*22,-620);c.lineTo(28+i*27,-150);c.lineTo(13+i*27,-150);c.fill()}},
 nv:()=>{c.fillStyle='#c4342a';c.fillRect(-60,-640,240,500);star7(42,-400,46,2,'#f7cf3f')},
 fr:()=>{['#2f4a8a','#f6f0e2','#c0392f'].forEach((q,i)=>{c.fillStyle=q;c.beginPath();c.moveTo([-60,28,62][i],-640);c.lineTo([28,62,180][i],-640);c.lineTo([28,72,180][i],-140);c.lineTo([-60,28,72][i],-140);c.fill()})}};
const DR7='M-6,-610 C40,-612 84,-580 92,-520 C98,-420 104,-320 114,-214 C96,-190 86,-216 68,-192 C52,-172 38,-204 20,-182 C6,-168 -6,-190 -22,-178 C-14,-320 -10,-470 -6,-610Z';
// one flag on a stand; s<0 turns it the other way
const stand7=(k,x,y,s=1)=>{const o=seed;seed=77;c.save();c.translate(x,y);c.scale(s,Math.abs(s));
 sh('M-46,-14 L46,-14 L58,8 L-58,8Z','#8a6a2c',{b:3,e:5,w:3.4});sh('M-7,-640 L7,-640 L8,-10 L-8,-10Z','#b98d3e',{b:2,e:3,w:3});sh('M0,-690 C12,-668 14,-656 0,-640 C-14,-656 -12,-668 0,-690Z','#e6b93f',{b:2,e:3,w:3});
 c.save();const p=new Path2D(DR7);c.clip(p);FLG7[k]();for(const[a,b,w]of[[16,20,13],[48,58,14],[78,92,12]]){c.fillStyle='rgba(20,14,40,.17)';c.beginPath();c.moveTo(a,-560);c.quadraticCurveTo(a+w*.4,-380,b,-170);c.lineTo(b+w,-170);c.quadraticCurveTo(a+w,-380,a+4,-560);c.fill()}c.fillStyle='rgba(255,250,225,.16)';c.beginPath();c.moveTo(-6,-610);c.lineTo(14,-610);c.lineTo(8,-170);c.lineTo(-22,-170);c.fill();c.restore();
 c.lineWidth=4.4;c.strokeStyle=K;c.lineJoin='round';c.stroke(p);c.restore();seed=o};
const FS7=(k,base,q)=>()=>{FU7++;return lay('fs7'+k,1920,1080,0,0,1.4,()=>{put(base());for(const f of q)stand7(...f)})};
const two7=(a,b=a,l=622,r=1298,y=812,s=1)=>[[a,l+36,y,-s],[b,r-36,y,s]];
const OFf=FS7('of',OF,[['us',790,806,-1],['pr',1130,806,1]]);
const hallU=FS7('hu',()=>hall(),two7('us')),salS=FS7('ss',salon,two7('sv')),salN=FS7('sn',salon,two7('nv')),nixU=FS7('nx',flg2,two7('us')),courU=FS7('co',court,two7('us','us',170,1750,850)),
 warU=FS7('wu',warroom,two7('us','us',280,1640,830)),warS=FS7('ws',warroom,two7('sv','sv',280,1640,830)),warF=FS7('wf',warroom,two7('fr','fr',440,1480,830));
const whU=()=>(FU7++,lay('fs7wh',1920,1080,0,0,1.3,()=>{put(WHL7());ink('M196,770 L196,140',9);c.save();c.translate(200,148);c.scale(1.6,1.6);const p=new Path2D('M0,0 C30,-10 60,10 104,-2 L104,60 C60,72 30,50 0,62Z');c.clip(p);for(let i=0;i<7;i++){c.fillStyle=i%2?'#f6f0e2':'#c0392f';c.fillRect(0,-10+i*12,110,12)}c.fillStyle='#2f4675';c.fillRect(0,-12,46,48);for(const[x,y]of[[12,8],[32,8],[22,18],[12,28],[32,28]])star7(x,y,5,1,'#fff');c.restore();c.save();c.translate(200,148);c.scale(1.6,1.6);c.lineWidth=4;c.strokeStyle=K;c.stroke(p);c.restore()}));
