// Five Caesars in the v3 style. caesarOpt('A'..'E') -> svg markup
const fs=require('fs'),{caesar}=require('./caesar3.js');
const src=fs.readFileSync(__dirname+'/caesar3.js','utf8');
const {ln,leaf,INK}=new Function(src.split('const HEAD=')[0]+';return {ln,leaf,INK}')();
const UP=[[286,424,-142],[284,398,-124],[298,372,-108],[324,350,-95],[360,334,-84],[402,324,-74],[448,322,-64],[496,326,-54],[544,336,-44],[588,352,-33]];
const LO=[[262,468,-66],[280,430,-44],[312,404,-24],[354,388,-12],[402,380,-4],[450,374,-1],[500,373,2],[550,376,5],[596,382,8]];
const H={
 round:'M470,236 C606,234 684,324 686,444 C688,566 612,656 474,658 C336,658 260,566 262,444 C264,322 346,238 470,236Z',
 long:'M462,196 C556,192 624,244 634,360 C640,440 642,520 630,596 C616,684 566,724 512,722 C440,718 372,650 340,564 C312,490 302,430 304,372 C308,266 374,200 462,196Z',
 square:'M470,214 C580,210 650,262 656,372 L662,566 C662,628 626,660 574,660 L404,656 C342,650 302,604 292,540 C284,480 282,430 286,372 C292,274 366,218 470,214Z',
 egg:'M470,214 C580,210 648,270 654,372 C658,430 656,500 648,560 C640,612 600,650 520,654 C430,658 350,628 322,560 C296,500 282,440 286,372 C292,274 366,218 470,214Z'};
const O={
 B:{head:'round',tf:'translate(-10 84) scale(1.03 .93)',px:-4,py:4,lid:1,mouth:'M520,584 C544,604 588,604 612,574 M606,568 C614,570 618,576 618,582',chin:'M508,622 C536,634 572,632 594,618',body:'fat',crown:'big',nose:.82},
 C:{head:'long',tf:'translate(-2 38) scale(1.02 .93)',px:12,py:-8,lid:1,mouth:'M540,626 C554,616 580,616 594,626',body:'thin',crown:'bald',nose:1.25,ex:-12},
 D:{head:'square',tf:'translate(-10 78) scale(1.03 .93)',px:12,py:6,lid:.4,brow:1,mouth:'M534,592 C556,578 592,578 612,590',body:'armour',crown:'big',nose:1},
 E:{head:'egg',tf:'translate(-10 66) scale(1.03 .95) rotate(-7 470 620)',px:14,py:8,lid:1.7,mouth:'M540,588 C562,592 592,588 608,572',body:'purple',crown:'tall',nose:1}};
const inner=(d,c='#5b4a3a',o=.34)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="44" opacity="${o}" filter="url(#b14)"/>`;
function body(k,id){
 const w={fat:[300,644,276,672],thin:[372,592,350,608],armour:[330,616,318,632],purple:[330,616,308,642]}[k],B=`M${w[0]},${k==='thin'?650:612} C${w[0]-6},760 ${w[2]},920 ${w[2]},1084 L${w[3]},1084 C${w[3]},920 ${w[1]+6},760 ${w[1]},${k==='thin'?650:612}Z`;
 const cap=(c1,c2)=>`<path d="M${w[0]+8},640 C${w[0]-34},740 ${w[2]-46},900 ${w[2]-58},1056 L${w[2]+12},1064 L${w[0]+44},660Z" fill="${c1}"/><path d="M${w[0]+8},640 C${w[0]-34},740 ${w[2]-46},900 ${w[2]-58},1056 L${w[2]-28},1060 C${w[2]-20},900 ${w[0]-12},760 ${w[0]+16},660Z" fill="${c2}"/>${ln(`M${w[0]+8},640 C${w[0]-34},740 ${w[2]-46},900 ${w[2]-58},1056 L${w[2]+8},1064`,6.5)}`;
 const far=ln(`M${w[1]+4},762 C${w[1]+34},800 ${w[1]+48},846 ${w[1]+42},898`,10),near=`M${w[0]+50},800 C${w[0]+34},850 ${w[0]+42},890 ${w[0]+74},904 C${w[0]+108},914 ${w[0]+144},900 ${w[0]+176},876`;
 const feet=`<path d="M250,1040 L700,1040 L700,1100 L250,1100Z" fill="#e0b08c"/>${ln('M250,1042 C420,1048 530,1048 700,1042 M476,1048 L476,1090',5.5)}`;
 const m=w[2],n=w[3];let s='';
 if(k==='fat')s=cap('#a3242c','#6f151c')+far+`<path d="${B}" fill="#f4f1ea"/><g clip-path="url(#b${id})">${feet}<path d="M${n},650 C620,800 480,900 ${m},930 L${m},1010 C480,1006 620,950 ${n},850Z" fill="#fffdf8"/>${ln(`M640,654 C616,800 480,896 ${m},926 M${n},850 C620,950 480,1006 ${m},1010`,5)}<path d="M652,672 C628,820 494,920 ${m},950" fill="none" stroke="#7b1a35" stroke-width="13"/>${ln('M430,860 C470,880 520,876 556,852',3,'#a79d8c')}${inner(B)}</g>`;
 if(k==='thin')s=far+`<path d="${B}" fill="#f4f1ea"/><g clip-path="url(#b${id})">${feet}<path d="M600,640 C584,800 480,880 340,912 L340,1000 C470,990 560,930 610,840Z" fill="#fffdf8"/>${ln('M590,650 C572,790 474,872 340,906 M610,836 C560,930 470,990 340,1000 M420,700 L416,850 M470,1000 L468,1036',4.5)}<path d="M600,672 C584,814 484,898 340,930" fill="none" stroke="#7b1a35" stroke-width="12"/>${inner(B)}</g>`;
 if(k==='armour')s=cap('#a3242c','#6f151c')+far+`<path d="${B}" fill="#a3242c"/><g clip-path="url(#b${id})">${feet}<path d="M300,600 L650,600 L650,900 C560,940 400,940 300,900Z" fill="#d9a63a"/><path d="M300,850 C400,892 560,892 650,850 L650,900 C560,940 400,940 300,900Z" fill="#a8761f"/>${ln('M300,900 C400,940 560,940 650,900 M300,852 C400,892 560,892 650,852',5)}${ln('M400,752 C420,790 470,794 492,764 C516,794 566,790 582,752 M492,766 L492,868 M446,824 C460,832 476,832 486,826 M500,826 C512,832 528,832 542,824',3.6,'#7a5312')}
   ${[322,370,418,466,514,562,610].map(x=>`<path d="M${x-22},908 L${x-20},1006 Q${x},1020 ${x+20},1006 L${x+22},908Z" fill="#8a4f2a"/>${ln(`M${x-22},912 L${x-20},1006 Q${x},1020 ${x+20},1006 L${x+22},912`,4)}<circle cx="${x}" cy="988" r="6" fill="#e3b740"/>`).join('')}<path d="M300,896 C400,936 560,936 650,896 L650,920 C560,960 400,960 300,920Z" fill="#7a1b22"/>${ln('M300,920 C400,960 560,960 650,920 M300,896 C400,936 560,936 650,896',4)}${inner(B)}</g>`;
 if(k==='purple')s=far+`<path d="${B}" fill="#6a2560"/><g clip-path="url(#b${id})">${feet}<path d="M660,630 C620,790 480,880 290,916 L290,1010 C480,1000 610,940 660,840Z" fill="#7f3173"/><path d="M606,640 C586,780 470,872 300,906" fill="none" stroke="#e3b740" stroke-width="20"/>${ln('M596,640 C576,772 464,862 300,896 M618,640 C598,790 478,884 300,918 M660,836 C610,940 480,1000 290,1008',4)}<path d="M290,1022 L660,1022" stroke="#e3b740" stroke-width="16"/>${ln('M640,760 C606,860 500,934 380,962 M410,720 C412,770 406,810 396,840',3.5,'#3f1239')}${inner(B,'#2a0a26',.5)}</g>`;
 s+=ln(B,6.5);
 if(k==='fat'||k==='armour'){const x=w[0];s+=`<path d="M${x-6},618 C${x-14},690 ${x+14},744 ${x+84},752 C${x+116},754 ${x+144},742 ${x+156},722 C${x+146},700 ${x+136},680 ${x+130},640Z" fill="#b52c34"/><path d="M${x-8},660 C${x-2},716 ${x+34},746 ${x+84},752 C${x+116},754 ${x+144},742 ${x+156},722 C${x+104},732 ${x+34},724 ${x-8},660Z" fill="#7a161e"/>${ln(`M${x-5},618 C${x-14},690 ${x+14},744 ${x+84},752 C${x+116},754 ${x+144},742 ${x+156},722`,6)}<circle cx="${x+160}" cy="722" r="23" fill="#e3b740"/><circle cx="${x+160}" cy="721" r="9" fill="#a3242c"/>${ln(`M${x+137},722 a23,23 0 1 0 46,0 a23,23 0 1 0 -46,0`,5)}`}
 s+=ln(near,11);return [s,B]}
function caesarOpt(id){
 if(id==='A')return caesar();
 const o=O[id],h=H[o.head],[bd,B]=body(o.body,id),ex=o.ex||0,n=o.nose;
 const lids=o.lid>.9?`<path d="M434,434 C434,366 534,366 534,430 C504,${o.lid>1.5?436:416} 464,${o.lid>1.5?438:418} 434,434Z M569,430 C570,372 648,374 648,430 C628,${o.lid>1.5?438:418} 590,${o.lid>1.5?438:418} 569,430Z" fill="#e3b797"/>${ln(`M433,434 C464,${o.lid>1.5?437:417} 504,${o.lid>1.5?436:416} 535,430 M568,431 C590,${o.lid>1.5?438:418} 628,${o.lid>1.5?438:418} 649,431`,6)}`:'';
 const brow=o.brow?`<path d="M424,376 L545,376 L545,436 L426,404Z M562,376 L655,376 L655,414 L566,462Z" fill="#e3b797"/><path d="M428,392 L540,430 L538,452 L426,414Z M568,452 L650,404 L654,424 L572,470Z" fill="#33261f"/>${ln('M428,392 L540,430 L538,452 L426,414Z M568,452 L650,404 L654,424 L572,470Z',4)}`:'';
 const cr=o.crown==='big'?UP.map(([x,y,a],i)=>leaf(x,y+16,a,168-Math.abs(5-i)*4,44,i%2?'#cf9f34':'#c4932b')).join('')+LO.map(([x,y,a],i)=>leaf(x,y,a,122-i*1.5,39,'#ecc24e')).join('')
  :o.crown==='tall'?UP.map(([x,y,a],i)=>leaf(x,y+16,-90+(i-5)*8,170+46*Math.cos((i-5)/3.4),42,i%2?'#cf9f34':'#c4932b')).join('')+LO.map(([x,y,a],i)=>leaf(x,y,a,122-i*1.5,39,'#ecc24e')).join('')
  :`<g transform="rotate(4 470 380) translate(4 -22) scale(.96 1)">${LO.map(([x,y,a],i)=>leaf(x,y,a-34,96,28,'#c4932b')).join('')}${LO.map(([x,y,a],i)=>leaf(x,y+4,a,118,36,'#ecc24e')).join('')}</g>`;
 const hair=o.crown==='bald'?`<path d="M270,380 L372,396 C380,440 366,470 356,500 C340,540 310,520 280,480Z" fill="#6b5a4c"/>${ln('M366,396 C376,440 366,470 356,500',4)}<path d="M540,216 C576,230 598,256 606,290 C586,262 564,242 536,232Z" fill="#fff" opacity=".8"/>`
  :`<path d="M240,200 L700,200 L700,384 C560,356 420,350 366,396 C376,440 366,470 356,500 C340,540 310,520 250,480Z" fill="#43332a"/>${ln('M366,396 C376,440 366,470 356,500',4)}`;
 return `<defs><clipPath id="h${id}"><path d="${h}"/></clipPath><clipPath id="b${id}"><path d="${B}"/></clipPath>
 <filter id="b14"><feGaussianBlur stdDeviation="15"/></filter><filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
 <g filter="url(#hand)">${bd}<g transform="${o.tf}"><path d="${h}" fill="#f2d3bb"/><g clip-path="url(#h${id})">${inner(h,'#b9724c')}${hair}</g>${ln(h,7)}
 ${o.crown==='bald'?ln('M360,262 C400,214 480,206 552,236 M352,284 C400,236 484,228 566,256 M350,306 C404,262 480,252 540,272',4):''}
 <path d="M372,470 C336,430 290,452 294,508 C298,562 340,596 372,572Z" fill="#f2d3bb"/><path d="M356,486 C332,470 314,484 318,514 C322,540 342,548 350,540 C338,520 344,500 356,486Z" fill="#d99c7c" opacity=".7"/>${ln('M372,470 C336,430 290,452 294,508 C298,562 340,596 372,572',5.5)}
 <g transform="translate(${ex} 0)"><g fill="#fff" stroke="${INK}" stroke-width="5"><ellipse cx="484" cy="430" rx="47" ry="46"/><ellipse cx="609" cy="432" rx="${ex?34:37}" ry="43"/></g>
 <circle cx="${484+o.px}" cy="${442+o.py}" r="13" fill="${INK}"/><circle cx="${609+o.px*.75}" cy="${443+o.py}" r="12" fill="${INK}"/>${lids}${brow}
 <path d="M452,490 C470,499 498,499 514,489 M592,488 C606,493 622,492 632,486" fill="none" stroke="#b9724c" stroke-width="4" stroke-linecap="round"/>
 <g transform="translate(580 432) scale(${n>1?1.08:n} ${n}) translate(-580 -432)"><path d="M560,432 C562,470 536,500 536,524 C538,546 560,546 574,542 C590,548 622,546 624,524 C622,500 592,476 584,432Z" fill="#edc4a6"/><path d="M560,440 C560,476 540,498 538,520 C546,512 566,500 568,440Z" fill="#c98a63" opacity=".45"/>${ln('M583,434 C590,474 622,498 624,522 C622,542 598,546 584,540',5)}${ln('M548,508 C532,518 534,544 556,544',4.5)}<path d="M556,540 C560,528 576,528 584,540 C576,546 564,546 556,540Z" fill="${INK}"/></g></g>
 ${ln(o.mouth,6)}${o.chin?ln(o.chin,4,'#b9724c'):''}${id==='C'?ln('M524,600 C514,614 510,630 516,646 M420,560 C440,580 450,604 450,630',4,'#b9724c'):ln('M528,556 C516,566 512,576 512,586',4,'#b9724c')}${cr}</g></g>`}
module.exports={caesarOpt};
if(require.main===module){const {chromium}=require('playwright');(async()=>{const s=+process.argv[3]||1,b=await chromium.launch(),p=await b.newPage({viewport:{width:2000,height:640},deviceScaleFactor:s});
 const N={A:'1  BORED',B:'2  CHUBBY AND SMUG',C:'3  SKINNY AND BALD',D:'4  ANGRY GENERAL',E:'5  THINKS HE IS A GOD'};let k='';
 for(const [i,id] of ['A','B','C','D','E'].entries())k+=`<div style="position:absolute;left:${i*400}px;top:0"><svg width="400" height="560" viewBox="100 90 760 1064">${caesarOpt(id)}</svg><div style="text-align:center;font:800 25px 'DejaVu Sans',sans-serif;color:#14100d">${N[id]}</div></div>`;
 await p.setContent('<body style="margin:0;background:#fff">'+k);await p.screenshot({path:process.argv[2]});await b.close()})()}
