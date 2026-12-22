import {road,point,wrap} from './track.js'
import {clamp} from './config.js'

export function pilot(c,player,dt) {
  const p = road[wrap(Math.floor(c.progress))]
  const bend = point(c.progress+12).a-p.a
  const pace = 210+c.id*4-52*(1-Math.cos(bend))
  const rubber = clamp((player.progress-c.progress)*.15,-32,20)
  const target = c.boost ? 345 : (pace+rubber)*(c.slow?.57:1)
  c.speed += (target-c.speed)*dt*2
  c.progress += dt*c.speed/p.step
  const lane = c.lane*.8+12*Math.sin(c.progress*.038+c.id)
  const q = point(Math.floor(c.progress),lane)
  const next = point(Math.floor(c.progress)+1,lane)
  const t = c.progress%1+Number(c.progress%1<0)
  c.x = q.x+(next.x-q.x)*t
  c.y = q.y+(next.y-q.y)*t
  c.a = q.a
}
