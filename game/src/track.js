import {distance,clamp} from './config.js'
const anchors = [
 [650,658],[880,670],[1110,625],[1180,476],[1050,403],
 [930,325],[1090,209],[980,107],[799,144],[750,280],
 [736,445],[630,513],[531,438],[510,280],[450,133],
 [243,118],[104,233],[192,343],[341,409],[160,526],
 [244,657],[450,669]
]
export const count = anchors.length*36
export const wrap = i=>(i%count+count)%count
function spline(i){
  const k = Math.floor(i/36)
  const t = i/36-k
  function axis(j){
    const [a,b,c,d] = [-1,0,1,2].map(n=>anchors[(k+n+anchors.length)%anchors.length][j])
    return b+t*.5*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d)))
  }
  return {x:axis(0),y:axis(1)}
}
export const road = Array.from({length:count},(_,i)=>spline(i))
export function point(i,offset=0){
  const n = wrap(Math.round(i))
  const p = road[n]
  const q = road[wrap(n+1)]
  const dir = Math.atan2(q.y-p.y,q.x-p.x)
  return {x:p.x-offset*Math.sin(dir),y:p.y+offset*Math.cos(dir),dir}
}
export const entry = 324
export const exit = 468
export function locate(car){
  let best = Infinity
  let index = 0
  for(let i=0;i<count;i++){
    const p = road[i]
    const d = (p.x-car.x)**2+(p.y-car.y)**2
    if(d<best){
      best = d
      index = i
    }
  }
  const ice = car.x>561 && car.x<698 && Math.abs(car.y-280)<39
  if(ice) index = entry+(exit-entry)*(750-car.x)/240
  return {ice,index,d:Math.sqrt(best),center:road[Math.round(index)]}
}
export function advance(car,index){
  const delta = wrap(index-car.progress+count/2)-count/2
  car.progress += clamp(delta,-12,12)
  car.lap = clamp(Math.floor(car.progress/count)+1,1,3)
  return car.progress>=3*count
}
