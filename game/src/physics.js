function tier(t){return t>=1.2?2:t>=.5?1:0}
function ice(k){return bridge(k)&&!k.boost}
function drive(k,dt,gas,turn,slide){
 let drift=slide&&k.v>107&&(turn||k.charge)
 if(drift)k.charge+=dt
 else{
 let level=tier(k.charge)
 if(level&&!slide){k.boost=.36*level+.22;k.dir=k.a;beep(610)}
 k.charge=0
 }
 k.a+=turn*dt*(drift?3.6:2.95)*min(1,abs(k.v)/65)*(k.v<0?-1:1)
 k.dir+=wrap(k.a-k.dir)*min(1,dt*(ice(k)?2:drift?5:16))
 k.v=max(-86,min(225,k.v+dt*(gas?gas*(gas<0?260:160):-k.v*1.6)))
 if(k.boost)k.v=343
 if(ice(k)){k.v=min(92,k.v);k.dir+=dt*sin(time*9)}
 if(drift||k.boost)k.trail.push({...pickPose(k),t:time})
}
function pickPose({x,y,a}){return {x,y,a}}
function move(k,dt){
 k.x+=cos(k.dir)*dt*k.v;k.y+=sin(k.dir)*dt*k.v
 let n=nearest(k),p=road[n],d=distance(k,p)
 if(bridge(k)){
 n=Math.round(entry+(end-entry)*max(0,min(1,(k.x-500)/285)))
 }else if(d>49){
 k.v*=Math.exp(-4*dt)
 if(d>56){
 let x=(k.x-p.x)/d,y=(k.y-p.y)/d
 k.x=p.x+x*52;k.y=p.y+y*52
 let dot=cos(k.dir)*x+sin(k.dir)*y
 if(dot>0){k.dir=atan2(sin(k.dir)-1.4*y*dot,cos(k.dir)-1.4*x*dot);k.a+=wrap(k.dir-k.a)*.38;k.v*=.76}
 }}
 k.s=progress(k.s,n)
 for(let b of cars)if(k.id<b.id){
 let r=distance(k,b)
 if(r<38&&r>0)for(let axis of ['x','y']){
 let push=(k[axis]-b[axis])*(38-r)/r*.5;k[axis]+=push;b[axis]-=push}
 }
}
