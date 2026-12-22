import {point,wrap} from './track.js'
import {distance} from './config.js'
import {hit} from './physics.js'

export const types = ['FISHING NET','PUFFER','SODA','OCTOPUS']
export function drawItem(rank,r) {
  const chance = rank>=4 ? .4 : .09
  return r<chance ? types[3] : types[Math.floor((r-chance)*3/(1-chance))]
}
export function boxes() {
  return [98,385,645].flatMap(i=>[-32,0,32].map(lane=>({...point(i,lane),wait:0})))
}
function use(g,c) {
  const ahead = g.order.filter(p=>!p.finish && p.progress>c.progress).pop()
  switch(c.item) {
    case types[0]:
      g.objects.push({...point(c.progress-5),owner:c,life:7,net:true,x:c.x-38*Math.cos(c.a),y:c.y-38*Math.sin(c.a)})
      break
    case types[1]:
      g.objects.push({x:c.x,y:c.y,owner:c,life:2,index:c.progress,a:c.a})
      break
    case types[3]:
      if(ahead) {
        c.target = ahead
        c.link = .8
        if(!ahead.guard) ahead.slow = 1.45
      }
      c.boost = 1.45
      break
    default:
      c.boost = 1.1
  }
  if(c.boost) g.sound('boost')
  c.item = null
}
export function items(g,dt,fire) {
  for(const b of g.boxes) b.wait -= dt
  for(const c of g.cars) {
    if(c.spin || c.finish) continue
    if(!c.item) {
      const b = g.boxes.find(b=>b.wait<=0 && distance(b,c)<28)
      if(b) {
        b.wait = 2
        c.item = drawItem(g.order.indexOf(c)+1,g.random())
        c.roll = .65
        if(!c.id) g.sound('pickup')
      }
    }
    c.roll = Math.max(0,c.roll-dt)
    if(c.item && !c.roll && (c.id ? g.random()<dt*.43 : fire)) use(g,c)
  }
  for(const o of g.objects) {
    o.life -= dt
    if(!o.net) {
      const goal = point(o.index+9)
      o.a = Math.atan2(goal.y-o.y,goal.x-o.x)
      o.x += Math.cos(o.a)*dt*393
      o.y += Math.sin(o.a)*dt*393
      if(distance(goal,o)<32) o.index = wrap(o.index+5)
    }
    const victim = g.cars.find(c=>c!==o.owner && distance(o,c)<33 && hit(c))
    if(victim) {
      g.sound('hit')
      o.life = 0
    }
  }
  g.objects = g.objects.filter(o=>o.life>0)
}
