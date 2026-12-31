// Caesar v3: simple and funny. Few big shapes, a crown that is too big, round bored eyes, tiny mouth. Head pivot 470,620.
const INK='#14100d';
const ln=(d,w,c=INK)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w*.75}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" transform="translate(${w*.14} ${w*.2})" fill="none" stroke="${c}" stroke-width="${w*.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
const leaf=(x,y,a,l,w,c)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0,0 C${l*.2},${-w} ${l*.66},${-w*.95} ${l},0 C${l*.7},${w*.9} ${l*.22},${w*.9} 0,0Z" fill="${c}"/><path d="M0,0 C${l*.22},${w*.9} ${l*.7},${w*.9} ${l},0 C${l*.66},${w*.4} ${l*.3},${w*.3} 0,0Z" fill="#7d5410" opacity=".35"/>${ln(`M0,0 C${l*.2},${-w} ${l*.66},${-w*.95} ${l},0 C${l*.7},${w*.9} ${l*.22},${w*.9} 0,0Z`,5)}<path d="M${l*.16},0 L${l*.78},0" stroke="#7d5410" stroke-width="3" stroke-linecap="round"/></g>`;
const HEAD='M470,214 C580,210 648,270 654,372 C658,430 656,500 648,560 C640,612 600,650 520,654 C430,658 350,628 322,560 C296,500 282,440 286,372 C292,274 366,218 470,214Z';
const BODY='M336,612 C330,760 322,920 318,1084 L632,1084 C628,920 618,760 610,612Z';
// eyes: look = pupil offset, lid = how much of the eye is covered from above (0..1)
// hair seen above a real wreath
const HAIR=`<path d="M330,300 C350,256 400,226 450,220 C410,246 376,280 362,326Z M430,260 C470,226 530,222 566,232 C520,240 480,262 462,300Z M560,262 C590,250 616,262 630,286 C604,280 584,286 570,306Z" fill="#6b5546" opacity=".8"/>`+ln('M352,300 C372,262 408,236 444,226 M420,300 C440,262 480,238 520,232 M500,300 C520,270 560,254 596,262 M306,372 C308,348 316,330 326,316',4,'#1d1410');
// laurel wreath: near branch from the back of the head to the forehead, far branch comes to meet it. n leaves, l length, w width, sp spread, dy height
function wreath({n=9,l=104,w=30,sp=30,dy=0,c1='#ecc24e',c2='#cf9f34',bow=1,gem=0,rot=0}={}){
  const bz=(p,t,i)=>{const u=1-t;return u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i]};
  const row=(p,n,k)=>{let s='';for(let i=0;i<n;i++){const t=i/n,x=bz(p,t,0),y=bz(p,t,1)+dy,a=Math.atan2(bz(p,t+.02,1)-bz(p,t,1),bz(p,t+.02,0)-bz(p,t,0))*57.3,L=l*k*(.92+.12*Math.sin(t*3.1)),f=p===F?-1:1;
    s+=leaf(x,y,a-sp*f,L,w*k,c2)+leaf(x,y,a+sp*.8*f,L*.96,w*k,c2)+leaf(x,y,a-3*f,L*1.02,w*k*.95,c1)}return s};
  const N=[[262,486],[268,350],[440,322],[560,372]],F=[[680,424],[664,396],[636,384],[612,384]];
  return `<g transform="rotate(${rot} 470 400)">${bow?`<path d="M268,${476+dy} C236,${498+dy} 218,${540+dy} 214,${590+dy} L240,${574+dy} L252,${600+dy} C254,${556+dy} 266,${520+dy} 284,${492+dy}Z M262,${470+dy} C226,${474+dy} 190,${500+dy} 172,${540+dy} L200,${538+dy} L204,${562+dy} C218,${526+dy} 246,${500+dy} 278,${488+dy}Z" fill="#a3242c"/>${ln(`M262,${470+dy} C226,${474+dy} 190,${500+dy} 172,${540+dy} L200,${538+dy} L204,${562+dy} C218,${526+dy} 246,${500+dy} 278,${488+dy}`,5)}${ln(`M256,${492+dy} C230,${516+dy} 218,${550+dy} 214,${590+dy} L240,${574+dy} L252,${600+dy} C254,${556+dy} 266,${520+dy} 284,${492+dy}`,5)}`:''}
  ${row(F,2,.72)}${row(N,n,1)}${gem?`<circle cx="614" cy="${376+dy}" r="24" fill="#e3b740"/><circle cx="614" cy="${376+dy}" r="13" fill="#a3242c"/><circle cx="609" cy="${371+dy}" r="4" fill="#f3b9a9"/>${ln(`M590,${376+dy} a24,24 0 1 0 48,0 a24,24 0 1 0 -48,0`,5)}`:''}</g>`}
const EAR=`<path d="M372,470 C336,430 290,452 294,508 C298,562 340,596 372,572Z" fill="#f2d3bb"/><path d="M356,486 C332,470 314,484 318,514 C322,540 342,548 350,540 C338,520 344,500 356,486Z" fill="#d99c7c" opacity=".7"/>${ln('M372,470 C336,430 290,452 294,508 C298,562 340,596 372,572',5.5)}`;
// open crown like the marble statues: two branches from behind the ears, open over the forehead, curly hair and fringe
function openCrown({n=6,l=112,w=30,sp=36,brow=1}={}){
  const O=[[306,470],[282,430],[277,384],[288,336],[312,292],[350,256],[400,229],[454,213],[508,208],[560,217],[604,240],[638,274],[657,318]];
  const I=[[618,322],[580,320],[542,324],[504,322],[466,328],[430,334],[404,358],[392,392],[386,428],[368,452],[336,458]];
  const arc=(a,b)=>{const q=(Math.hypot(b[0]-a[0],b[1]-a[1])*.74).toFixed(1);return `A${q},${q} 0 0 1 ${b[0]},${b[1]}`};
  // scalp: smooth shape under the locks
  const d='M'+O[0]+O.slice(1).map((q,i)=>arc(O[i],q)).join(' ')+'L652,326 C600,306 480,306 436,334 C424,356 410,396 390,440 L336,458Z';
  // one lock: root at 0,0, hangs along +y, pointed tip curls to +x (k<0: other side). No line at the root, so all locks grow out of one mass
  const LK='M-18,-10 C-21,14 -15,36 2,50 C10,56 20,58 31,54 C21,46 18,34 19,18 L18,-10Z',LO='M-18,2 C-20,18 -14,37 2,50 C10,56 20,58 31,54 C21,46 18,34 19,18';
  const lk=([x,y,a,k=1,m=1,w=4.6])=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k} ${Math.abs(k)*m})"><path d="${LK}" fill="#46352b"/><path d="M-9,4 C-10,20 -3,36 10,47 C4,32 0,18 1,2 C-2,-2 -8,0 -9,4Z" fill="#80664f" opacity=".8"/>${ln(LO,w,'#17100c')}</g>`;
  // strand inside the mass: a light sweep with a thin dark line under it
  const st=([x,y,a,k=1])=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M-34,8 C-20,-14 12,-18 36,0 C16,-8 -10,-6 -34,8Z" fill="#80664f" opacity=".8"/>${ln('M-30,14 C-12,-2 14,-6 38,6','3','#17100c')}</g>`;
  const L=[[628,300,-8,.86,.9],[600,300,-16,.96,1],[566,296,-20,1,1.08],[530,296,-26,.95,1],[498,298,16,-.92,1.02],[466,300,26,-1,1],[434,312,34,-.92,.95],
   [404,338,-58,.9,1],[388,374,-66,.92,1],[368,410,-70,.85,.95]];
  const S=[[474,240,-14,.95],[540,234,6,1],[600,258,30,.85],[436,272,-24,.85],[506,268,-4,.9],[570,272,18,.8],[372,316,-44,.9],[334,356,-58,.9],[330,410,-66,.7]];
  const bz=(p,t,i)=>{const u=1-t;return u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i]};
  const branch=(p,n,k)=>{let s='',b='';for(let i=0;i<n;i++){const t=i/n,x=bz(p,t,0),y=bz(p,t,1),a=Math.atan2(bz(p,t+.02,1)-y,bz(p,t+.02,0)-x)*57.3,L=l*k*(1-.12*t);
    s+=leaf(x,y,a-sp,L,w*k,'#cf9f34')+leaf(x,y,a+sp,L,w*k,'#cf9f34')+(i===n-1?leaf(x,y,a,L*1.1,w*k,'#ecc24e'):leaf(x,y,a+(i%2?9:-9),L*.92,w*k*.9,'#ecc24e'));
    b+=`<circle cx="${x+4}" cy="${y-2}" r="${11*k}" fill="#f3d26a" stroke="${INK}" stroke-width="4"/>`}return s+b};
  return `<g>${branch([[668,392],[690,330],[668,262],[616,206]],4,.66)}</g>
  <path d="${d}" fill="#43332a"/>${ln(d,5)}${S.map(st).join('')}${L.map(lk).join('')}${EAR}
  ${ln('M452,372 C500,362 560,362 612,370',3.2,'#b9724c')}
  ${brow?`<path d="M428,400 C456,376 510,378 542,398 L540,410 C508,396 462,394 434,411Z M572,402 C592,384 628,382 650,394 L649,405 C628,396 596,398 578,412Z" fill="#33261f"/>`:''}
  ${branch([[284,488],[262,384],[334,290],[474,236]],n,1)}`}
function caesar(o={}){
  const {px=13,py=-6,mouth='M546,584 C558,574 584,573 600,582'}=o;
  const up=[[286,424,-142],[284,398,-124],[298,372,-108],[324,350,-95],[360,334,-84],[402,324,-74],[448,322,-64],[496,326,-54],[544,336,-44],[588,352,-33]];
  const lo=[[262,468,-66],[280,430,-44],[312,404,-24],[354,388,-12],[402,380,-4],[450,374,-1],[500,373,2],[550,376,5],[596,382,8]];
  return `<defs><clipPath id="cH"><path d="${HEAD}"/></clipPath><clipPath id="cB"><path d="${BODY}"/></clipPath>
  <filter id="b14"><feGaussianBlur stdDeviation="15"/></filter><filter id="b6"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
  <g filter="url(#hand)">
  <!-- cape hanging behind -->
  <path d="M344,640 C304,740 276,900 262,1056 L330,1064 L380,660Z" fill="#a3242c"/><path d="M344,640 C304,740 276,900 262,1056 L290,1060 C300,900 322,760 352,660Z" fill="#6f151c"/>${ln('M344,640 C304,740 276,900 262,1056 L326,1064',6.5)}
  ${ln('M612,762 C644,800 658,846 652,898',10)}
  <!-- body: one white block -->
  <path d="${BODY}" fill="#f4f1ea"/>
  <g clip-path="url(#cB)">
   <path d="M300,1040 L650,1040 L650,1100 L300,1100Z" fill="#e0b08c"/>${ln('M310,1040 C420,1048 530,1048 640,1040 M476,1046 L476,1090',5.5)}
   <!-- toga: one sweep -->
   <path d="M625,640 C600,780 480,872 316,906 L316,1000 C480,990 590,930 640,830Z" fill="#fffdf8"/>
   ${ln('M610,650 C590,780 476,868 314,902',5)}
   <path d="M622,668 C602,800 490,892 314,926" fill="none" stroke="#7b1a35" stroke-width="13"/>
   ${ln('M640,828 C590,930 480,990 312,1000',5)}
   ${ln('M632,756 C600,850 500,926 380,954 M400,744 C402,780 398,810 390,836 M520,986 L526,1034 M420,1004 L418,1034',3,'#a79d8c')}
   <path d="${BODY}" fill="none" stroke="#5b4a3a" stroke-width="44" opacity=".34" filter="url(#b14)"/>
  </g>
  ${ln(BODY,6.5)}
  <!-- cape over the near shoulder and the pin -->
  <path d="M330,618 C322,690 350,744 420,752 C452,754 480,742 492,722 C480,700 470,680 466,640Z" fill="#b52c34"/><path d="M328,660 C334,716 370,746 420,752 C452,754 480,742 492,722 C440,732 370,724 328,660Z" fill="#7a161e"/>
  ${ln('M331,618 C322,690 350,744 420,752 C452,754 480,742 492,722',6)}${ln('M372,656 C390,694 430,716 474,718',3.5)}
  <circle cx="496" cy="722" r="23" fill="#e3b740"/><circle cx="496" cy="721" r="9" fill="#a3242c"/><path d="M475,732 A23,23 0 0 0 518,730 A28,28 0 0 1 475,732Z" fill="#8a5f14"/>${ln('M473,722 a23,23 0 1 0 46,0 a23,23 0 1 0 -46,0',5)}
  ${ln('M386,800 C370,850 378,890 410,904 C444,914 480,900 512,876',11)}
  <!-- head -->
  <g id="head" transform="translate(-10 78) scale(1.03 .93)">
  <path d="${HEAD}" fill="#f2d3bb"/>
  <g clip-path="url(#cH)">
   <path d="${HEAD}" fill="none" stroke="#b9724c" stroke-width="46" opacity=".34" filter="url(#b14)"/>
   ${o.crown===openCrown?'':`<path d="M280,200 L660,200 L660,384 C560,356 420,350 366,396 C376,440 366,470 356,500 C340,540 310,520 280,480Z" fill="#43332a"/>
   ${o.crown?HAIR:''}${ln('M366,396 C376,440 366,470 356,500',4)}`}
  </g>
  ${ln(HEAD,7)}
  <!-- ear -->
  ${EAR}
  <!-- eyes: round, the crown cuts off the top -->
  <g fill="#fff" stroke="${INK}" stroke-width="5"><ellipse cx="484" cy="430" rx="47" ry="46"/><ellipse cx="609" cy="432" rx="37" ry="43"/></g>
  <circle cx="${484+px}" cy="${436+py}" r="13" fill="${INK}"/><circle cx="${609+px*.75}" cy="${437+py}" r="12" fill="${INK}"/>
  <!-- heavy lids: bored -->
  <path d="M434,434 C434,366 534,366 534,430 C504,416 464,418 434,434Z M569,430 C570,372 648,374 648,430 C628,418 590,418 569,430Z" fill="#e3b797"/>
  ${o.crown===openCrown?'':`<g clip-path="url(#cH)"><path d="M392,398 C460,390 580,396 670,430 L670,440 C590,422 480,414 392,424Z" fill="#b9724c" opacity=".4" filter="url(#b6)"/></g>`}
  ${ln('M433,434 C464,417 504,416 535,430 M568,431 C590,418 628,418 649,431',6)}
  <path d="M452,490 C470,499 498,499 514,489 M592,488 C606,493 622,492 632,486" fill="none" stroke="#b9724c" stroke-width="4" stroke-linecap="round"/>
  <!-- the nose: long and Roman -->
  <path d="M560,432 C562,470 536,500 536,524 C538,546 560,546 574,542 C590,548 622,546 624,524 C622,500 592,476 584,432Z" fill="#edc4a6"/>
  <path d="M560,440 C560,476 540,498 538,520 C546,512 566,500 568,440Z" fill="#c98a63" opacity=".45"/>
  ${ln('M583,434 C590,474 622,498 624,522 C622,542 598,546 584,540',5)}${ln('M548,508 C532,518 534,544 556,544',4.5)}
  <path d="M556,540 C560,528 576,528 584,540 C576,546 564,546 556,540Z" fill="${INK}"/>
  <!-- tiny mouth -->
  ${ln(mouth,6)}
  <path d="M530,560 C520,574 518,588 522,600 M560,616 C572,610 586,610 594,614" fill="none" stroke="#b9724c" stroke-width="4" stroke-linecap="round"/>
  <!-- the crown: too big for him -->
  ${o.crown?o.crown():`${up.map(([x,y,a],i)=>leaf(x,y+16,a,168-Math.abs(5-i)*4,44,i%2?'#cf9f34':'#c4932b')).join('')}
  ${lo.map(([x,y,a],i)=>leaf(x,y,a,122-i*1.5,39,'#ecc24e')).join('')}`}
  </g></g>`}
if(typeof module!=='undefined')module.exports={caesar,wreath,openCrown};
