function reset(){
 phase='menu';time=-3;hazards=[]
 cars=colors.map((_,id)=>{
 let s=-12-20*Math.floor((5-id)/2),p=point(s,id%2?23:-23)
 return {...p,id,s,dir:p.a,v:0,boost:0,charge:0,spin:0,safe:0,roll:0,slow:0,trail:[]}
 })
 boxes=[.14,.31,.72].flatMap(f=>[-34,0,34].map(l=>({...point(N*f,l),ready:-4})))
}
function tick(dt){
 if(phase==='menu'||phase==='finish')return
 time+=dt
 if(phase==='count'){
 if(Math.floor(time)!==Math.floor(time-dt))beep(time>=0?880:340)
 if(time<0)return
 phase='race'
 }
 for(let k of cars){
 for(let key of ['boost','safe','slow','roll','spin'])if(k[key]){
 k[key]=max(0,k[key]-dt)
 if(!k[key]&&key==='spin')k.safe=2
 if(!k[key]&&key==='roll')k.item=drawItem(rank().indexOf(k)+1,Math.random())
 }
 k.trail=k.trail.filter(p=>time-p.t<1.35)
 if(k.spin>.76)continue
 if(!k.spin){
 if(k.id)pilot(k,dt)
 else{
 drive(k,dt,+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0),+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),keys.Space||keys.ShiftLeft||keys.ShiftRight)
 if(k.slow)k.v=min(k.v,108)
 }}
 move(k,dt)
 }
 updateItems(dt)
 if(rank()[0].s>=3*N){phase='finish';beep(1100)}
}
reset()
const shot=new URLSearchParams(location.search).get('shot')
let last=performance.now()
function frame(now){
 let dt=min(.08,(now-last)/1000);last=now;clock+=dt
 while(dt>0){tick(min(dt,.012));dt-=.012}
 paint();requestAnimationFrame(frame)
}
if(shot){stage(shot);paint()}else requestAnimationFrame(frame)
