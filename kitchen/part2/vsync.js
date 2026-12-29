// mouths and speech text follow the real start (v) and end (e) of each recording; the picture timing itself stays the same
{const VS=(ids,fn)=>{const k=ids.map(i=>LN[i]).filter(l=>l&&l.v!==undefined),o=k.map(l=>[l.a,l.b]);k.forEach(l=>{l.a=l.v;l.b=l.e});try{return fn()}finally{k.forEach((l,i)=>{[l.a,l.b]=o[i]})}};
talk=(f=>(t,id)=>VS([id],()=>f(t,id)))(talk);speak=(f=>(t,ids,...a)=>VS(ids,()=>f(t,ids,...a)))(speak);}
