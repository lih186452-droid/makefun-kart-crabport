import {clamp,distance} from './config.js'

const knots = [
  [650,684],[960,684],[1140,605],[1180,440],[1070,374],
  [914,435],[814,354],[931,246],[1150,210],[1120,108],
  [820,100],[655,202],[523,108],[245,95],[108,188],
  [145,320],[343,284],[523,315],[581,469],[415,522],
  [205,461],[98,559],[216,674],[438,684]
]
export const N = knots.length*32
export const wrap = i => (i%N+N)%N
function sample(i) {
  const j = Math.floor(i/32)
  const t = i/32-j
  function axis(k) {
    const [a,b,c,d] = [-1,0,1,2].map(n=>knots[(j+n+knots.length)%knots.length][k])
    return b+t/2*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d)))
  }
  return {x:axis(0),y:axis(1)}
}
export const road = Array.from({length:N},(_,i)=>sample(i))
road.forEach((p,i)=>{
  const q = road[wrap(i+1)]
  p.a = Math.atan2(q.y-p.y,q.x-p.x)
  p.step = distance(p,q)
})
export function point(i,lane=0) {
  const p = road[wrap(Math.round(i))]
  return {x:p.x-Math.sin(p.a)*lane,y:p.y+Math.cos(p.a)*lane,a:p.a}
}
export const start = 160
export const end = 224
export function bridge(t) {
  return {x:914+17*t,y:435-189*t,a:Math.atan2(-189,17)}
}
export function locate(p) {
  let best = Infinity
  let index = 0
  road.forEach((q,i)=>{
    const d = (q.x-p.x)**2+(q.y-p.y)**2
    if(d<best) {
      best = d
      index = i
    }
  })
  const t = clamp((435-p.y)/189,0,1)
  const q = bridge(t)
  const gap = distance(q,p)
  if(gap<39 && t>0 && t<1 && (gap*gap<best || t>.23 && t<.77)) {
    return {index:start+t*(end-start),center:q,gap,ice:true}
  }
  return {index,center:road[index],gap:Math.sqrt(best),ice:false}
}
export function advance(car,index) {
  const delta = wrap(index-car.progress+N/2)-N/2
  if(Math.abs(delta)<60) car.progress += delta
}
