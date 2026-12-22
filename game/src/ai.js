import {angle,clamp} from './config.js'
import {point} from './track.js'
export function pilot(c,player){
  const lane = [0,-19,13,-8,22,3][c.id]
  const aim = point(c.progress+9,lane)
  const bend = Math.abs(angle(point(c.progress+16).dir-aim.dir))
  const gap = clamp((player.progress-c.progress)*.16,-14,14)
  const error = angle(Math.atan2(aim.y-c.y,aim.x-c.x)-c.dir)
  return {
    power:1,
    limit:202-c.id*4+gap-Math.min(87,bend*103),
    steer:clamp(error*4,-1,1)
  }
}
