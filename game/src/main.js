import {randomizer} from './config.js'
import {racer,drive,timers,finish} from './physics.js'
import {pilot} from './ai.js'
import {items,boxes} from './items.js'
import {scenery} from './render.js'
import {actors} from './karts.js'
import {hud} from './hud.js'
import {stage} from './shots.js'
import {controls} from './input.js'
import * as audio from './audio.js'

function race(mode) {
  const cars = Array.from({length:6},(_,i)=>racer(i))
  return {
    mode,cars,order:cars.slice(),time:-3,boxes:boxes(),objects:[],
    random:randomizer(),sound:audio.sound
  }
}
let g = race('title')
const read = controls(()=>{
  if(g.mode==='race') return
  g = race('race')
  audio.sound('count')
},audio)
function rank() {
  g.order.sort((a,b)=>{
    if(a.finish || b.finish) return (a.finish??Infinity)-(b.finish??Infinity)
    return b.progress-a.progress
  })
}
function tick(dt) {
  if(g.mode!=='race') return
  const before = Math.floor(g.time)
  g.time += dt
  if(before<0 && Math.floor(g.time)!==before) audio.sound(g.time>=0?'go':'count')
  if(g.time<0) return
  const key = read()
  for(const car of g.cars) {
    if(car.finish || timers(car,dt)) continue
    if(car.id) pilot(car,g.cars[0],dt)
    else drive(car,key,dt,audio.sound)
    if(finish(car,g.time)) {
      car.speed = 0
      if(!car.id) {
        g.mode = 'finish'
        audio.sound('finish')
      }
    }
  }
  rank()
  items(g,dt,key.fire)
}
function paint() {
  scenery()
  actors(g)
  hud(g)
}
let last = performance.now()
function frame(now) {
  let dt = Math.min(.1,(now-last)/1000)
  last = now
  while(dt>0) {
    const step = Math.min(dt,1/90)
    tick(step)
    dt -= step
  }
  paint()
  requestAnimationFrame(frame)
}
const shot = new URLSearchParams(location.search).get('shot')
if(shot) {
  stage(g,shot)
  rank()
  paint()
} else requestAnimationFrame(frame)
