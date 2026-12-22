import {count,point} from './track.js'
import {rankCars} from './items.js'
export function arrange(g,shot){
  if(shot==='grid') return 'race'
  const hero = shot==='hero'
  const indices = hero?[380,399,411,365,168,511-count]:[395,374,420,310,521,580]
  g.clock = 37.42
  g.cars.forEach((k,i)=>{
    const n = indices[i]
    Object.assign(k,point(n,[20,-23,18,-15,0,0][i]))
    k.progress = count+n
    k.speed = 202
    k.lap = n<0?1:2
  })
  const p = g.cars[0]
  p.item = 3
  if(hero){
    p.dir += .52
    p.charge = 1.34
    p.marks = Array.from({length:31},(_,i)=>point(350+i,20))
    g.objects.push({...point(395,20),item:0})
    g.boxes.push(...[-32,0,32].map(l=>({...point(436,l),wait:0})))
  }else{
    Object.assign(p,{x:624,y:280,dir:Math.PI,boost:1,speed:370,item:2})
  }
  rankCars(g)
  if(shot==='finish'){
    g.clock = 83.42
    g.order.forEach((k,i)=>{
      k.time = g.clock+i*1.38
      k.lap = 3
      k.item = null
    })
    return 'finish'
  }
  return 'race'
}
