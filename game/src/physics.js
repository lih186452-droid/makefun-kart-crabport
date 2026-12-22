import {clamp,tau} from './config.js'
import {point,locate,advance,N} from './track.js'

export function racer(id) {
  const progress = -7-10*Math.floor(id/2)
  const lane = id%2 ? -25 : 25
  const pos = point(progress,lane)
  return {...pos,progress,id,lane,heading:pos.a,speed:0,charge:0,
    boost:0,spin:0,guard:0,slow:0,roll:0,item:null,trail:[],link:0}
}
export function hit(c) {
  if(c.guard || c.spin || c.finish) return false
  c.spin = .9
  c.speed *= .2
  c.boost = 0
  c.charge = 0
  c.origin = c.a
  return true
}
export function timers(c,dt) {
  for(const k of ['guard','boost','slow','link']) c[k] = Math.max(0,c[k]-dt)
  if(!c.spin) return false
  c.spin = Math.max(0,c.spin-dt)
  if(c.spin<1e-8) {
    c.spin = 0
    c.guard = 2
  }
  c.a = c.origin+tau*(1-c.spin/.9)
  return true
}
export const tier = c => c.charge>=1.2 ? 2 : Number(c.charge>=.5)
export function drive(c,key,dt,sound=()=>{}) {
  const surface = locate(c)
  const drift = key.drift && c.speed>90
  if(drift) {
    c.charge += dt
    c.trail.push({x:c.x,y:c.y,a:c.a})
  } else {
    if(tier(c)) {
      c.boost = tier(c)===2 ? 1.55 : .8
      sound('boost')
    }
    c.charge = 0
    c.trail.shift()
  }
  if(c.trail.length>70) c.trail.shift()
  const ice = surface.ice && !c.boost
  const limit = c.boost ? 438 : ice ? 124 : surface.gap>50 ? 110 : 277
  const target = key.brake ? -108 : key.gas || c.boost ? limit*(c.slow?.56:1) : 0
  c.speed += (target-c.speed)*Math.min(1,dt*(key.brake?3:ice?4:1.65))
  c.a += key.turn*dt*(drift?3.65:2.96)*clamp(c.speed/85,-1,1)
  const slip = c.a-c.heading
  c.heading += Math.atan2(Math.sin(slip),Math.cos(slip))*Math.min(1,dt*(ice?2:drift?5:15))
  c.x += Math.cos(c.heading)*dt*c.speed
  c.y += Math.sin(c.heading)*dt*c.speed
  const s = locate(c)
  if(s.gap>57) {
    const nx = (c.x-s.center.x)/s.gap
    const ny = (c.y-s.center.y)/s.gap
    c.x = s.center.x+nx*51
    c.y = s.center.y+ny*51
    c.speed *= .56
    const normal = Math.atan2(ny,nx)
    c.heading = normal+Math.PI/2+.22*Math.sign(Math.sin(c.heading-normal))
    if(Math.sin(c.a-normal)<0) c.heading = normal-Math.PI/2-.22
  }
  advance(c,s.index)
}
export function finish(c,time) {
  if(c.progress>=3*N && !c.finish) c.finish = time
  return Boolean(c.finish)
}
