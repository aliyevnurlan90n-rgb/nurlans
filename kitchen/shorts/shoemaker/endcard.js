// logo + like + subscribe over the last shot (u = seconds since i8 starts). Adds no time to the film
const endcard=u=>{if(u<0)return;const pop=(a,d=.2)=>{const k=cl((u-a)/d);return k<=0?0:1+2.2*(k-1)**3+1.2*(k-1)**2},press=a=>{const k=(u-a)/.18;return k<0||k>1?1:1-.12*Math.sin(k*Math.PI)};
 const pill=(x,w,a,pr,col,f)=>{const k=pop(a)*press(pr);if(k<=0)return;at(x,612,()=>{S(RR(-w/2,-52,w,104,52),col,9);f()},0,k)};
 const txt=(t,x,col)=>{c.font='700 50px Talk';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,3);c.textBaseline='alphabetic'};
 const k=pop(.05,.24);if(k>0)at(540,350,()=>{c.save();c.beginPath();c.arc(0,0,186,0,7);c.fillStyle=INK;c.fill();c.beginPath();c.arc(0,0,179,0,7);c.clip();c.drawImage(LOGO,-184,-184,368,368);c.restore()},0,k);
 const L=u>.68,B=u>.95;
 pill(322,270,.2,.6,L?'#2f6fe0':'#fff',()=>{const q=L?'#fff':INK;at(-72,0,()=>{c.fillStyle=q;c.beginPath();c.roundRect(-32,-8,15,36,4);c.fill();c.beginPath();c.moveTo(-12,-6);c.lineTo(2,-34);c.quadraticCurveTo(16,-34,13,-18);c.lineTo(10,-8);c.lineTo(28,-8);c.quadraticCurveTo(37,-6,34,4);c.lineTo(28,22);c.quadraticCurveTo(26,28,18,28);c.lineTo(-12,28);c.closePath();c.fill()});txt('LIKE',36,q)});
 pill(690,410,.3,.87,B?'#6b6b6b':'#e02020',()=>txt(B?'SUBSCRIBED':'SUBSCRIBE',0,'#fff'))};
