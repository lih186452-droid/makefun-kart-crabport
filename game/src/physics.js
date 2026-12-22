import {tau,angle,clamp} from './config.js'
import {point,locate,advance} from './track.js'
export function kart(id){
  const progress = -5-Math.floor(id/2)*13
  const p = point(progress,id%2?23:-23)
  return {...p,id,progress,lap:1,speed:0,heading:p.dir,spin:0,immune:0,
    charge:0,boost:0,slow:0,marks:[],item:null,roll:0,time:null}
}
const epsilon = 1e-9
export const tier = t=>t+epsilon>=1.2?2:t+epsilon>=.5?1:0
export function hit(c){
  if(c.immune>0 || c.time!==null) return false
  c.spin = .9
  c.immune = 2.9
  c.speed *= .27
  c.charge = c.boost = 0
  return true
}
export const rotation = c=>c.spin>0?tau*(1-c.spin/.9):0
export function drive(c,key,dt){
  for(const field of ['spin','immune','boost','slow']){
    c[field] = c[field]<=dt+epsilon?0:c[field]-dt
  }
  const {ice,d,center} = locate(c)
  const drift = key.drift && c.speed>80 && !c.spin
  if(drift){
    c.charge += dt
    c.marks.push({x:c.x,y:c.y,dir:c.dir})
  }else{
    const level = tier(c.charge)
    if(level) c.boost = level===2?1.28:.65
    c.charge = 0
    c.marks.splice(0,2)
  }
  if(c.marks.length>64) c.marks.shift()
  const power = c.spin?0:key.power
  let limit = c.boost?395:(key.limit||242)
  if(ice && !c.boost) limit = 85
  if(c.slow) limit *= .55
  if(!ice && d>49) limit *= .54
  const target = c.spin?0:c.boost?limit:power<0?-94:limit*power
  const rate = c.boost?1100:power<0 || c.speed>limit?500:power?196:103
  c.speed += clamp(target-c.speed,-rate*dt,rate*dt)
  if(!c.spin){
    const turn = clamp(c.speed/60,-1,1)
    c.dir += key.steer*dt*(drift?4.7:3.45)*turn
  }
  c.heading += angle(c.dir-c.heading)*Math.min(1,dt*(ice?2:drift?5:17))
  c.x += Math.cos(c.heading)*c.speed*dt
  c.y += Math.sin(c.heading)*c.speed*dt
  if(!ice && d>57){
    const normal = Math.atan2(center.y-c.y,center.x-c.x)
    c.x += Math.cos(normal)*(d-53)
    c.y += Math.sin(normal)*(d-53)
    c.heading = normal
    c.speed = Math.abs(c.speed)*.59
  }
  return advance(c,locate(c).index)
}
