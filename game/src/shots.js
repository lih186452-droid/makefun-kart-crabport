function stage(mode){
 phase='race';time=mode==='grid'?.12:24.76
 if(mode==='grid')return
 function place(i,n,l=0){
 Object.assign(cars[i],point(n,l),{s:N+n,v:192})
 }
 let bend=nearest({x:643,y:449})
 ;[[bend-6,10],[bend+42,21],[bend+21,-28],[bend-45,21],[N*.78,15],[N*.19,-22]].forEach(([n,l],i)=>place(i,n,l))
 let k=cars[0];k.item=3
 if(mode==='hero'){
 cars[4].s-=N;k.dir=k.a;k.a-=.49;k.charge=.88
 for(let i=0;i<68;i++)k.trail.push({...point(bend-i-6,10+sin(i/20)*8),t:time-i*.014})
 cars[1].item=0;use(cars[1]);hazards[0].t=.23
 boxes.push(...[-33,0,33].map(l=>({...point(bend+107,l),ready:0})))
 }else if(mode==='shortcut'){
 Object.assign(k,{x:658,y:265,dir:0,a:0,boost:1,v:343,s:N+(entry+end)/2})
 place(1,bend-20);place(2,bend+22)
 }else{
 phase='finish';time=57.28;k.s=N*3;k.v=0
 }
}
