// Caesar, hero drawing (3/4 to the right). Returns svg markup. Head pivot 460,630. Own design after the Tusculum/Berlin statue heads.
const INK='#17120f';
function leaf(x,y,a,l,w,dark){ // one gold laurel leaf, base at x,y, pointing along angle a (degrees)
  return `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0,0 C${l*.22},${-w} ${l*.68},${-w*.92} ${l},${-w*.08} C${l*.72},${w*.75} ${l*.25},${w*.8} 0,0Z" fill="${dark?'#b98a26':'#e0b544'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${l*.2},${-w*.5} Q${l*.5},${-w*.82} ${l*.82},${-w*.3} Q${l*.5},${-w*.5} ${l*.2},${-w*.5}Z" fill="#fbe39a" opacity=".85"/>
  <path d="M${l*.1},0 C${l*.35},${w*.72} ${l*.7},${w*.62} ${l*.95},${-w*.05} C${l*.65},${w*.1} ${l*.35},${w*.12} ${l*.1},0Z" fill="#8a5f14" opacity=".38"/>
  <path d="M${l*.12},${-w*.02} Q${l*.5},${-w*.14} ${l*.84},${-w*.06}" fill="none" stroke="#7a5312" stroke-width="2.6" stroke-linecap="round"/></g>`}
// hand drawn line: two strokes a little apart, so it swells on the shadow side and thins on the light side
const ln=(d,w,c=INK)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w*.72}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" transform="translate(${w*.16} ${w*.24})" fill="none" stroke="${c}" stroke-width="${w*.62}" stroke-linecap="round" stroke-linejoin="round"/>`;
// small gold leaves stitched on the purple border
const bz=(t,p)=>{const u=1-t;return [0,1].map(i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i])};
const dots=[...Array(13)].map((_,i)=>{const p=[[572,620],[552,730],[474,810],[300,868]],t=.1+i*.068,[x,y]=bz(t,p),[X,Y]=bz(t+.01,p),a=Math.atan2(Y-y,X-x)*57.3;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><path d="M-9,0 Q-2,-11 9,-7 Q4,1 -9,0Z M-9,0 Q-2,11 9,7 Q4,-1 -9,0Z" fill="#dcae3f"/></g>`}).join('');
const HEAD='M452,196 C540,186 612,226 634,304 C641,330 644,352 642,372 C640,392 631,400 632,414 C634,430 646,444 645,466 C643,500 628,530 621,560 C615,592 602,622 574,634 C540,646 494,640 462,622 C420,600 388,572 372,536 C316,530 276,452 280,372 C286,268 356,204 452,196Z';
const BODY='M400,620 C368,622 350,640 344,676 C330,770 322,900 316,1048 C420,1056 530,1056 634,1048 C630,900 622,770 610,676 C604,640 590,622 560,620Z';
function caesar(o={}){
  const wr=[];// wreath: from the back of the head to the forehead
  const B=[[296,440,-100],[298,396,-88],[308,352,-74],[328,312,-58],[358,280,-42],[396,258,-28],[440,246,-17],[486,244,-7],[532,250,3]];
  B.forEach(([x,y,a],i)=>{wr.push(leaf(x,y,a-40,108-i*2.6,31,1))});
  B.forEach(([x,y,a],i)=>{wr.push(leaf(x+4,y+10,a+16,100-i*2.6,30,0))});
  return `<defs>
  <clipPath id="cH"><path d="${HEAD}"/></clipPath><clipPath id="cB"><path d="${BODY}"/></clipPath>
  <filter id="b3"><feGaussianBlur stdDeviation="4"/></filter><filter id="b8"><feGaussianBlur stdDeviation="9"/></filter><filter id="b16"><feGaussianBlur stdDeviation="20"/></filter>
  <filter id="hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>
  <linearGradient id="gT" x1="0" x2="1"><stop offset="0" stop-color="#d3cbbd"/><stop offset=".45" stop-color="#f1ece2"/><stop offset="1" stop-color="#e6dfd2"/></linearGradient></defs><g filter="url(#hand)">
  <!-- cape behind -->
  <path d="M366,648 C312,672 282,770 256,1030 C272,1050 288,1038 300,1046 C316,1054 334,1042 350,1048 L420,660Z" fill="#9c222a"/>
  <path d="M352,664 C322,740 304,880 300,1046 C288,1038 272,1050 256,1030 C262,980 270,900 282,830 C296,760 320,690 352,664Z" fill="#6d141b"/>
  <path d="M330,700 C304,780 288,900 278,1036 C284,1036 290,1038 294,1042 C298,900 312,790 338,700Z" fill="#b9343b"/>
  <path d="M256,1030 C272,1050 288,1038 300,1046 C316,1054 334,1042 350,1048 L351,1034 C334,1028 316,1040 302,1032 C288,1024 274,1036 258,1014Z" fill="#dcae3f" stroke="${INK}" stroke-width="3"/>
  ${ln('M366,648 C312,672 282,770 256,1030 C272,1050 288,1038 300,1046 C316,1054 334,1042 350,1048',6)}
  ${ln('M342,690 C312,790 302,900 300,1030',3.5)}
  <!-- far arm: hangs down, second and last arm -->
  ${ln('M606,744 C636,776 654,820 650,872',9.5)}
  <!-- feet: skin strip, red straps -->
  <path d="M332,1040 L328,1084 Q328,1093 338,1093 L470,1093 L474,1040Z M482,1040 L482,1093 L614,1093 Q624,1093 623,1084 L620,1040Z" fill="#dba881"/>
  <path d="M330,1084 L471,1084 L471,1093 L338,1093 Q328,1093 330,1084Z M482,1084 L623,1084 Q624,1093 614,1093 L482,1093Z" fill="#7a2a1f"/>
  <path d="M340,1050 L352,1072 L372,1050 L392,1072 L412,1050 L432,1072 L456,1050 M494,1050 L512,1072 L532,1050 L552,1072 L572,1050 L592,1072 L612,1050" fill="none" stroke="#8f2b25" stroke-width="6" stroke-linejoin="round"/>
  ${ln('M332,1040 L328,1084 Q328,1093 338,1093 L470,1093 L474,1040 M482,1040 L482,1093 L614,1093 Q624,1093 623,1084 L620,1040',5)}
  <!-- tunic -->
  <path d="${BODY}" fill="#efe9dc"/>
  <g clip-path="url(#cB)">
   <path d="M300,930 L650,900 L650,1060 L300,1060Z" fill="#ded5c4"/>
   <path d="M352,960 L346,1050 L376,1052 L372,966Z M424,960 L420,1054 L452,1054 L444,950Z M500,936 L502,1054 L534,1054 L522,924Z M572,890 L584,1052 L612,1050 L594,870Z" fill="#c3b8a3"/>
   <path d="M300,1004 C420,1016 530,1016 650,1004 L650,1030 C530,1042 420,1042 300,1030Z" fill="#7d1b2c"/>
   <path d="M300,1004 C420,1016 530,1016 650,1004 M300,1030 C420,1042 530,1042 650,1030" fill="none" stroke="#dcae3f" stroke-width="4"/>
   <!-- tunic front folds -->
   <path d="M404,716 C400,750 404,790 398,824 L414,818 C420,780 414,750 420,722Z M446,730 C446,750 450,770 446,794 L460,786 C464,764 458,748 460,728Z" fill="#cfc5b2"/>
   <!-- toga sweep -->
   <path d="M650,620 L560,622 C540,720 470,800 300,858 L300,1000 C450,990 580,930 664,790Z" fill="#fbf8f1"/>
   <!-- fold shadows: wedge shapes, thick to thin -->
   <path d="M604,650 C592,760 492,868 306,916 L306,932 C500,888 606,776 614,650Z" fill="#cbbfab"/>
   <path d="M626,672 C606,800 500,902 312,948 L312,960 C510,922 622,806 634,690Z" fill="#d8cebc"/>
   <path d="M644,760 C600,870 480,944 330,972 L320,1000 C470,990 590,920 664,800Z" fill="#c3b6a0"/>
   <path d="M520,846 C470,890 400,916 330,934 C400,908 460,880 520,846Z M596,812 C560,868 500,906 440,930 C506,896 556,860 596,812Z" fill="#a99c86"/>
   <!-- purple border with gold thread -->
   <path d="M552,620 C532,716 462,794 300,850 L300,886 C488,828 572,742 592,620Z" fill="#7d1b2c"/>
   <path d="M578,640 C558,736 480,818 300,874 L300,886 C488,828 572,742 592,620Z" fill="#560e1b"/>
   <path d="M557,630 C538,722 466,801 300,857 M587,630 C567,740 484,821 300,879" fill="none" stroke="#dcae3f" stroke-width="4.5"/>
   ${dots}
   ${ln('M552,620 C532,716 462,794 300,850 M592,620 C572,742 488,828 300,886',2.6)}
   ${ln('M664,790 C580,930 450,990 300,1000',4)}
   <path d="M310,640 L350,640 C340,800 338,940 342,1052 L296,1052Z" fill="#4a3728" opacity=".42" filter="url(#b8)"/>
   <path d="M648,700 L622,700 C632,820 632,940 630,1056 L660,1056Z" fill="#4a3728" opacity=".25" filter="url(#b8)"/>
   <path d="M360,600 C400,680 560,684 612,600Z" fill="#5a4634" opacity=".5" filter="url(#b8)"/>
  </g>
  ${ln(BODY,6)}
  <!-- cape over the near shoulder, gathered into the pin -->
  <path d="M372,628 C392,664 430,686 474,692 C458,726 414,736 382,724 C350,712 332,694 336,670 C340,646 354,632 372,628Z" fill="#b32a32"/>
  <path d="M340,676 C352,708 410,726 466,700 C454,728 414,736 382,724 C350,712 336,696 340,676Z" fill="#7a161e"/>
  <path d="M358,646 C380,680 420,696 462,694 C424,692 388,674 366,638Z" fill="#d1494f"/>
  ${ln('M372,628 C392,664 430,686 474,692 C458,726 414,736 382,724 C350,712 332,694 336,670 C340,646 354,632 372,628Z',5)}
  ${ln('M352,656 C376,692 418,706 458,700 M348,684 C372,708 410,716 446,710',3)}
  <circle cx="474" cy="700" r="21" fill="#dcae3f"/><path d="M455,707 A21,21 0 0 0 494,707 A24,24 0 0 1 455,707Z" fill="#8a5f14"/><circle cx="474" cy="699" r="9" fill="#b32a32"/><circle cx="471" cy="696" r="3" fill="#f3b9a9"/>
  ${ln('M453,700 a21,21 0 1 0 42,0 a21,21 0 1 0 -42,0',4.5)}
  <!-- near arm: holds the toga like a senator -->
  ${ln('M384,764 C366,812 364,852 392,874 C422,890 462,878 498,850',10.5)}
  <!-- HEAD -->
  <g id="head">
  <path d="${HEAD}" fill="#e9bb97"/>
  <g clip-path="url(#cH)">
   <path d="M270,300 L392,300 C396,420 372,520 470,640 L250,660Z" fill="#a4623f" opacity=".5" filter="url(#b16)"/>
   <path d="M646,440 C640,520 616,560 606,640 L660,640 L668,430Z" fill="#a4623f" opacity=".28" filter="url(#b8)"/>
   <path d="M366,470 C392,500 398,548 440,590 C476,618 530,626 580,618 C576,632 566,644 560,650 L430,650 L340,540Z" fill="#c98a63" opacity=".55"/>
   <path d="M470,352 C520,340 580,344 612,356 C590,362 520,358 470,364Z M596,440 C612,446 624,448 634,446 C634,462 622,470 606,460Z M450,452 C480,472 512,474 528,462 C520,490 480,496 456,476Z" fill="#f9dcc0" opacity=".7" filter="url(#b3)"/>
   <!-- hollow cheek -->
   <path d="M430,476 C470,492 500,520 506,566 C480,590 440,580 412,552 C402,520 410,490 430,476Z" fill="#a4623f" opacity=".3" filter="url(#b8)"/>
   <!-- eye sockets and nose side -->
   <path d="M436,392 C470,372 530,378 556,398 L560,430 C530,440 470,446 440,428Z" fill="#8a4c30" opacity=".36" filter="url(#b8)"/>
   <path d="M582,394 L632,390 L630,424 L590,428Z" fill="#8a4c30" opacity=".34" filter="url(#b8)"/>
   <path d="M556,410 C556,440 548,470 548,494 L580,506 C574,470 570,440 572,410Z" fill="#a4623f" opacity=".42"/>
   <path d="M540,592 C560,586 590,586 604,592 C596,602 556,604 540,592Z" fill="#a4623f" opacity=".4"/>
   <!-- hair: short, brushed forward -->
   <path d="M452,190 C330,190 262,290 276,400 C284,470 318,526 372,540 C362,510 364,496 366,470 C380,470 392,462 398,440 C408,424 404,400 410,382 C426,366 436,344 428,322 C440,304 462,306 486,312 C500,322 520,306 540,314 C560,322 580,306 600,312 C616,318 628,308 640,312 C640,250 560,180 452,190Z" fill="#4a3a30" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
   <path d="M330,300 C300,350 290,420 312,476 C300,430 306,360 344,310Z M360,340 C330,390 330,440 350,486 C344,440 348,390 374,350Z M392,322 C372,356 370,390 382,420 C382,384 388,352 404,330Z M452,262 C440,284 440,300 446,314 C450,296 456,282 466,270Z M500,262 C494,284 496,300 506,316 C506,298 508,282 516,268Z M552,264 C550,284 552,300 560,314 C562,298 562,282 566,270Z M600,274 C600,290 602,302 608,314 C612,300 610,286 610,280Z" fill="#6d584a"/>
   <path d="M296,440 C308,484 330,512 356,526 M322,426 C326,464 342,494 360,506 M350,400 C348,436 356,458 368,470 M380,364 C374,390 380,410 390,422 M412,322 C404,340 404,354 406,366 M474,286 C470,300 472,308 478,314 M526,286 C522,300 524,308 530,314 M580,290 C578,300 580,308 586,314" fill="none" stroke="#1d1410" stroke-width="4" stroke-linecap="round"/>
  </g>
  <!-- ear -->
  <path d="M388,428 C366,410 344,424 346,454 C348,486 364,512 384,508 C394,504 392,488 396,474Z" fill="#dda680" stroke="${INK}" stroke-width="5"/>
  <path d="M380,442 C366,434 358,446 362,464 C366,476 374,474 376,484" fill="none" stroke="#7a4128" stroke-width="4" stroke-linecap="round"/>
  ${ln(HEAD,7)}
  <!-- eyes -->
  <path d="M452,420 C468,404 512,402 532,422 C514,436 474,438 452,420Z" fill="#f7f2ea"/>
  <path d="M590,420 C600,406 622,406 632,418 C624,432 602,434 590,420Z" fill="#f7f2ea"/>
  <g fill="#3a2a20"><path d="M500,406 L526,411 C530,424 522,433 512,433 C502,432 496,418 500,406Z"/><path d="M610,408 L629,411 C631,424 624,430 616,430 C608,428 606,416 610,408Z"/></g>
  <path d="M450,422 C468,400 512,398 534,422 C520,415 478,412 450,422Z M589,420 C600,402 624,402 633,417 C622,412 602,412 589,420Z" fill="#cf9871"/><path d="M448,423 C474,412 518,413 536,423 M588,421 C602,412 622,412 634,417" fill="none" stroke="#17120f" stroke-width="5.5" stroke-linecap="round"/><path d="M446,423 C462,402 514,398 538,424" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M586,422 C598,403 624,402 634,416" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M470,396 C486,390 506,391 522,398" fill="none" stroke="#7a4128" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M470,436 C488,442 508,441 522,434 M600,434 C608,438 618,437 625,433" fill="none" stroke="#7a4128" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M474,452 C492,460 512,458 524,450" fill="none" stroke="#a4623f" stroke-width="3.5" stroke-linecap="round"/>
  <!-- brows: low and heavy, near one a little raised -->
  <path d="M432,376 C454,348 506,350 548,382 C547,391 541,394 534,391 C504,369 464,367 438,386Z" fill="#33261f" stroke="${INK}" stroke-width="2"/>
  <path d="M582,392 C596,376 622,370 640,376 L640,386 C622,384 604,388 590,398Z" fill="#33261f" stroke="${INK}" stroke-width="2"/>
  <!-- frown and forehead -->
  <path d="M562,372 C558,382 560,390 564,396 M480,346 C520,336 580,340 616,350" fill="none" stroke="#9a5a3a" stroke-width="3.6" stroke-linecap="round"/>
  <!-- nose: long, small bump -->
  <path d="M572,414 C580,434 600,452 611,474 C618,488 612,500 598,502 C590,503 582,500 576,502" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M556,480 C546,488 546,502 558,506 C564,507 568,504 572,502" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
  <!-- cheek lines -->
  <path d="M540,500 C526,514 516,532 516,552" fill="none" stroke="#9a5a3a" stroke-width="4" stroke-linecap="round"/>
  <!-- mouth -->
  <path d="M528,552 C546,553 570,551 588,552 C598,550 606,551 611,554" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M528,550 C524,556 526,562 530,565 M556,574 C574,580 594,579 606,574" fill="none" stroke="#9a5a3a" stroke-width="4" stroke-linecap="round"/>
  <path d="M560,612 C574,606 588,606 598,611" fill="none" stroke="#9a5a3a" stroke-width="3.5" stroke-linecap="round"/>
  <g>${wr.join('')}</g>
  </g></g>`}
if(typeof module!=='undefined')module.exports={caesar};
