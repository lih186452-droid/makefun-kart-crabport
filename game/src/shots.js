import {point,N,bridge} from './track.js'
import {types} from './items.js'

export function stage(g,name) {
  const p = g.cars[0]
  g.mode = 'race'
  g.time = 0
  if(name==='grid') return
  g.time = 38.47
  const positions = name==='shortcut'?[192,204,181,144,107,86]:[184,196,210,171,130,100]
  g.cars.forEach((car,i)=>{
    car.progress = N+positions[i]
    Object.assign(car,point(car.progress,[19,-20,14,-17,10,-14][i]))
    car.speed = 239
  })
  if(name==='hero') {
    p.a += .59
    p.charge = 1.34
    p.item = types[3]
    for(let i=154;i<=184;i++) p.trail.push(point(i,19))
    g.objects.push({...point(199,31),net:true,life:3})
  }
  if(name==='shortcut') {
    Object.assign(p,bridge(.54))
    p.boost = 1
    p.speed = 428
    p.item = types[2]
  }
  if(name==='finish') {
    g.mode = 'finish'
    g.cars.forEach((car,i)=>{
      car.progress = N*3
      car.finish = 71.26+i*1.34
    })
    g.time = p.finish
    p.speed = 0
  }
}
