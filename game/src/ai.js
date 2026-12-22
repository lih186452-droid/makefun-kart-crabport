function pilot(k,dt){
 let n=mod(k.s),cut=k.id===4&&n>=entry-25&&n<end-7
 let target=cut?{x:785,y:266}:point(n+17,[0,-22,19,-9,6,25][k.id]+5*sin(time+k.id))
 let delta=wrap(atan2(target.y-k.y,target.x-k.x)-k.dir)
 k.a=k.dir+=max(-4*dt,min(4*dt,delta))
 let curve=abs(wrap(point(n+27).a-point(n).a))
 let speed=175-k.id*3-curve*39+max(-17,min(17,(cars[0].s-k.s)*.16))
 if(cut&&n<entry&&n>entry-15)k.boost=1.25
 k.v+=((k.boost?315:ice(k)?84:speed)*(k.slow?.54:1)-k.v)*dt*4
 if(k.item!=null&&Math.random()<dt*.68)use(k)
}
