import {distance,seeded} from './config.js'
import {point} from './track.js'
import {hit,kart,drive} from './physics.js'
import {pilot} from './ai.js'
export const labels = ['FISHING NET','PUFFER','SODA','OCTOPUS']
export const octopusChance = rank=>.04+.066*(rank-1)
export function race(sound=()=>{}){
  const cars = Array.from({length:6},(_,i)=>kart(i))
  const boxes = [96,285,609].flatMap(n=>[-33,0,33].map(l=>({...point(n,l),wait:0})))
  return {cars,boxes,objects:[],order:cars.slice(),clock:0,random:seeded(123),sound}
}
export function use(g,c){
  if(c.item===null || c.roll || c.spin) return
  const item = c.item
  c.item = null
  if(item<2){
    const gap = item?32:-36
    g.objects.push({item,owner:c.id,dir:c.dir,age:0,
      x:c.x+gap*Math.cos(c.dir),y:c.y+gap*Math.sin(c.dir)})
  }else{
    c.boost = 1.45
    if(item===3){
      const target = g.order[g.order.indexOf(c)-1]
      if(target && !target.immune){
        c.link = target
        target.slow = 1.6
      }
    }
  }
  g.sound('boost')
}
export function rankCars(g){
  g.order.sort((a,b)=>(a.time??Infinity)-(b.time??Infinity)||b.progress-a.progress)
}
export function step(g,input,dt){
  g.clock += dt
  for(const b of g.boxes) b.wait = Math.max(0,b.wait-dt)
  for(const c of g.cars){
    if(c.time!==null) continue
    const key = c.id?pilot(c,g.cars[0]):input
    const previousBoost = c.boost
    const finished = drive(c,key,dt)
    if(!c.id && c.boost>previousBoost) g.sound('boost')
    if(finished){
      c.time = g.clock
      c.item = null
      if(!c.id) g.sound('finish')
      continue
    }
    if(!c.boost) c.link = null
    c.roll = Math.max(0,c.roll-dt)
    if(c.item===null){
      const b = g.boxes.find(p=>!p.wait && distance(c,p)<29)
      if(b){
        b.wait = 2
        c.roll = .72
        c.item = g.random()<octopusChance(g.order.indexOf(c)+1)?3:Math.floor(g.random()*3)
        if(!c.id) g.sound('pickup')
      }
    }
    if(c.id?g.random()<dt*.49:key.use) use(g,c)
  }
  for(const o of g.objects){
    o.age += dt
    if(o.item){
      o.x += 408*dt*Math.cos(o.dir)
      o.y += 408*dt*Math.sin(o.dir)
    }
    for(const c of g.cars){
      if(c.id!==o.owner && distance(c,o)<34 && hit(c)){
        g.sound('hit')
        o.age = 20
        break
      }
    }
  }
  g.objects = g.objects.filter(o=>o.age<(o.item?2:9))
  rankCars(g)
}
