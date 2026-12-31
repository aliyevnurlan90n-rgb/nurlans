// Caesar, hero drawing (3/4 to the right). Returns svg markup. Head pivot 460,630. Own design after the Tusculum/Berlin statue heads.
const INK='#17120f';
function leaf(x,y,a,l,w,dark){ // one gold laurel leaf, base at x,y, pointing along angle a (degrees)
  return `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0,0 C${l*.22},${-w} ${l*.68},${-w*.92} ${l},${-w*.08} C${l*.72},${w*.75} ${l*.25},${w*.8} 0,0Z" fill="${dark?'#b98a26':'#e0b544'}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M${l*.1},0 C${l*.35},${w*.72} ${l*.7},${w*.62} ${l*.95},${-w*.05} C${l*.65},${w*.1} ${l*.35},${w*.12} ${l*.1},0Z" fill="#8a5f14" opacity=".38"/>
  <path d="M${l*.12},${-w*.02} Q${l*.5},${-w*.14} ${l*.84},${-w*.06}" fill="none" stroke="#7a5312" stroke-width="2.6" stroke-linecap="round"/></g>`}
const HEAD='M452,196 C540,186 612,226 634,304 C641,330 644,352 642,372 C640,392 631,400 632,414 C634,430 646,444 645,466 C643,500 628,530 621,560 C615,592 602,622 574,634 C540,646 494,640 462,622 C420,600 388,572 372,536 C316,530 276,452 280,372 C286,268 356,204 452,196Z';
const BODY='M400,620 C368,622 350,640 344,676 C330,770 322,900 316,1048 C420,1056 530,1056 634,1048 C630,900 622,770 610,676 C604,640 590,622 560,620Z';
function caesar(o={}){
  const wr=[];// wreath: from the back of the head to the forehead
  const B=[[296,440,-100],[298,396,-88],[308,352,-74],[328,312,-58],[358,280,-42],[396,258,-28],[440,246,-17],[486,244,-7],[532,250,3]];
  B.forEach(([x,y,a],i)=>{wr.push(leaf(x,y,a-40,108-i*2.6,31,1))});
  B.forEach(([x,y,a],i)=>{wr.push(leaf(x+4,y+10,a+16,100-i*2.6,30,0))});
  return `<defs>
  <clipPath id="cH"><path d="${HEAD}"/></clipPath><clipPath id="cB"><path d="${BODY}"/></clipPath>
  <filter id="b8"><feGaussianBlur stdDeviation="9"/></filter><filter id="b16"><feGaussianBlur stdDeviation="20"/></filter>
  <linearGradient id="gT" x1="0" x2="1"><stop offset="0" stop-color="#d3cbbd"/><stop offset=".45" stop-color="#f1ece2"/><stop offset="1" stop-color="#e6dfd2"/></linearGradient></defs>
  <!-- cape behind -->
  <path d="M366,648 C314,672 288,770 266,1034 C300,1050 340,1046 380,1040 L420,660Z" fill="#8e1f26" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M340,700 C312,790 300,900 296,1036 M322,820 C314,900 314,970 316,1040" fill="none" stroke="#4e0d13" stroke-width="5" stroke-linecap="round"/>
  <!-- far arm -->
  <path d="M606,752 C640,790 660,836 652,884" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
  <!-- feet strip -->
  <path d="M330,1046 L326,1084 Q326,1092 336,1092 L618,1092 Q627,1092 626,1084 L624,1046Z" fill="#d9a67f" stroke="${INK}" stroke-width="6"/>
  <path d="M476,1056 L476,1090" stroke="${INK}" stroke-width="4"/>
  <path d="M330,1066 L472,1066 M480,1066 L624,1066" stroke="#6b3a1e" stroke-width="7"/>
  <!-- tunic and toga -->
  <path d="${BODY}" fill="url(#gT)"/>
  <g clip-path="url(#cB)">
   <path d="M300,1012 C420,1022 530,1022 650,1012 L650,1034 C530,1044 420,1044 300,1034Z" fill="#7d1b2c"/>
   <!-- toga sweep: over the far shoulder, across, round the near hip -->
   <path d="M640,620 L560,628 C540,720 470,800 300,858 L300,1000 C450,990 580,930 660,800Z" fill="#faf7f0"/>
   <path d="M560,628 C540,720 470,800 300,858 L300,884 C484,828 566,742 586,628Z" fill="#7d1b2c"/>
   <path d="M560,628 C540,720 470,800 300,858 M586,628 C566,742 484,828 300,884" fill="none" stroke="${INK}" stroke-width="4"/>
   <path d="M612,640 C600,760 500,872 312,918 M632,690 C606,810 500,912 316,956 M640,780 C600,880 480,954 330,984" fill="none" stroke="#a89c89" stroke-width="4" stroke-linecap="round"/>
   <path d="M660,800 C580,930 450,990 300,1000" fill="none" stroke="${INK}" stroke-width="4.5"/>
   <path d="M440,1000 L436,1020 M520,972 L524,1020 M580,934 L590,1020" fill="none" stroke="#a89c89" stroke-width="4" stroke-linecap="round"/>
   <path d="M314,640 L346,640 C338,800 336,940 340,1052 L300,1052Z" fill="#5a4a3a" opacity=".42" filter="url(#b8)"/>
   <path d="M340,610 C400,690 560,690 620,610 L620,560 L340,560Z" fill="#6b5a48" opacity=".45" filter="url(#b8)"/>
  </g>
  <path d="${BODY}" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linejoin="round"/>
  <!-- cape over near shoulder + brooch -->
  <path d="M372,628 C392,664 430,686 474,692 C456,724 414,732 382,722 C352,712 334,694 336,672 C340,646 354,632 372,628Z" fill="#a8252d" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
  <path d="M362,668 C386,694 418,708 446,706" fill="none" stroke="#5c1016" stroke-width="4" stroke-linecap="round"/>
  <circle cx="470" cy="700" r="19" fill="#e0b544" stroke="${INK}" stroke-width="5"/><circle cx="470" cy="700" r="8" fill="#a8252d" stroke="#7a5312" stroke-width="3"/>
  <!-- near arm -->
  <path d="M382,760 C366,812 366,852 392,872 C420,888 458,882 492,868" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
  <!-- HEAD -->
  <g id="head">
  <path d="${HEAD}" fill="#e9bb97"/>
  <g clip-path="url(#cH)">
   <path d="M270,300 L392,300 C396,420 372,520 470,640 L250,660Z" fill="#a4623f" opacity=".5" filter="url(#b16)"/>
   <path d="M646,440 C640,520 616,560 606,640 L660,640 L668,430Z" fill="#a4623f" opacity=".28" filter="url(#b8)"/>
   <!-- hollow cheek -->
   <path d="M430,476 C470,492 500,520 506,566 C480,590 440,580 412,552 C402,520 410,490 430,476Z" fill="#a4623f" opacity=".3" filter="url(#b8)"/>
   <!-- eye sockets and nose side -->
   <path d="M436,392 C470,372 530,378 556,398 L560,430 C530,440 470,446 440,428Z" fill="#8a4c30" opacity=".36" filter="url(#b8)"/>
   <path d="M582,394 L632,390 L630,424 L590,428Z" fill="#8a4c30" opacity=".34" filter="url(#b8)"/>
   <path d="M556,410 C556,440 548,470 548,494 L580,506 C574,470 570,440 572,410Z" fill="#a4623f" opacity=".42"/>
   <path d="M540,592 C560,586 590,586 604,592 C596,602 556,604 540,592Z" fill="#a4623f" opacity=".4"/>
   <!-- hair: short, brushed forward -->
   <path d="M452,190 C330,190 262,290 276,400 C284,470 318,526 372,540 C362,510 364,496 366,470 C380,470 392,462 398,440 C408,424 404,400 410,382 C426,366 436,344 428,322 C440,304 462,306 486,312 C500,322 520,306 540,314 C560,322 580,306 600,312 C616,318 628,308 640,312 C640,250 560,180 452,190Z" fill="#4a3a30" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
   <path d="M300,440 C312,480 330,508 352,522 M322,430 C330,464 342,486 356,496 M348,420 C352,440 358,452 366,460 M372,372 C370,396 376,414 386,424 M400,350 C394,366 394,376 398,388 M470,300 C466,312 462,318 454,322 M520,296 C518,308 514,314 508,318 M570,296 C570,306 566,314 560,318" fill="none" stroke="#241a15" stroke-width="4" stroke-linecap="round"/>
   <path d="M310,410 C318,440 326,452 334,466 M392,320 C384,336 382,346 384,360 M494,292 C492,302 488,308 482,312" fill="none" stroke="#85705f" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <!-- ear -->
  <path d="M388,428 C366,410 344,424 346,454 C348,486 364,512 384,508 C394,504 392,488 396,474Z" fill="#dda680" stroke="${INK}" stroke-width="5"/>
  <path d="M380,442 C366,434 358,446 362,464 C366,476 374,474 376,484" fill="none" stroke="#7a4128" stroke-width="4" stroke-linecap="round"/>
  <path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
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
  <path d="M434,384 C458,362 508,360 548,386 C546,394 540,396 534,394 C504,378 466,378 438,392Z" fill="#33261f" stroke="${INK}" stroke-width="2"/>
  <path d="M582,392 C596,376 622,370 640,376 L640,386 C622,384 604,388 590,398Z" fill="#33261f" stroke="${INK}" stroke-width="2"/>
  <!-- frown and forehead -->
  <path d="M562,372 C558,382 560,390 564,396 M480,346 C520,336 580,340 616,350" fill="none" stroke="#9a5a3a" stroke-width="3.6" stroke-linecap="round"/>
  <!-- nose: long, small bump -->
  <path d="M572,414 C580,434 600,452 611,474 C618,488 612,500 598,502 C590,503 582,500 576,502" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M556,480 C546,488 546,502 558,506 C564,507 568,504 572,502" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
  <!-- cheek lines -->
  <path d="M540,500 C526,514 516,532 516,552" fill="none" stroke="#9a5a3a" stroke-width="4" stroke-linecap="round"/>
  <!-- mouth -->
  <path d="M530,556 C552,548 574,550 588,552 C598,550 606,551 611,554" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M528,550 C524,556 526,562 530,565 M556,574 C574,580 594,579 606,574" fill="none" stroke="#9a5a3a" stroke-width="4" stroke-linecap="round"/>
  <path d="M560,612 C574,606 588,606 598,611" fill="none" stroke="#9a5a3a" stroke-width="3.5" stroke-linecap="round"/>
  <g>${wr.join('')}</g>
  </g>`}
if(typeof module!=='undefined')module.exports={caesar};
