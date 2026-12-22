import assert from 'node:assert/strict'
import {distance,tau} from './game/src/config.js'
import {count,road,point,entry,exit,advance,locate} from './game/src/track.js'
import {kart,tier,drive,hit,rotation} from './game/src/physics.js'
import {race,step,octopusChance} from './game/src/items.js'
import {arrange} from './game/src/shots.js'
import {scene} from './game/src/render.js'
import {hud} from './game/src/hud.js'

function test(name,run){
  try{
    run()
    console.log('PASS',name)
  }catch(error){
    console.error('FAIL',name,error)
    process.exitCode = 1
  }
}
const dt = 1/60
const gas = {power:1,steer:0}
test('closed spline',()=>{
  assert(count>=600 && count<=900)
  assert.deepEqual(point(0),point(count))
  road.forEach((p,i)=>assert(distance(p,point(i+1))<10))
})
test('lap boundaries and reverse',()=>{
  const c = kart(0)
  for(let i=0;i<=3*count;i++){
    assert.equal(advance(c,i%count),i===3*count)
    assert.equal(c.lap,Math.min(3,1+Math.floor(i/count)))
  }
  advance(c,count-1)
  assert.equal(c.progress,3*count-1)
})
test('ice shortcut on every lap',()=>{
  const c = kart(0)
  for(let lap=0;lap<3;lap++){
    for(let i=0;i<=entry;i++) advance(c,i)
    for(let x=750;x>=510;x-=6){
      const previous = c.progress
      advance(c,locate({x,y:280}).index)
      assert(c.progress>=previous-2)
    }
    assert.equal(c.progress,lap*count+exit)
    for(let i=exit;i<=count;i++) advance(c,i%count)
    assert.equal(c.progress,(lap+1)*count)
  }
})
test('two drift releases',()=>{
  for(const [frames,level] of [[29,0],[30,1],[72,2]]){
    const c = kart(0)
    c.speed = 120
    for(let i=0;i<frames;i++) drive(c,{...gas,drift:true},dt)
    assert.equal(tier(c.charge),level)
    drive(c,gas,dt)
    assert.equal(c.boost,[0,.65,1.28][level])
  }
})
test('ice traction and boost',()=>{
  const cross = boost=>{
    const c = Object.assign(kart(0),{x:690,y:280,dir:Math.PI,heading:Math.PI,speed:220,boost})
    for(let i=0;i<15;i++) drive(c,gas,dt)
    return c.speed
  }
  assert(cross(0)<120)
  assert(cross(1)>350)
})
test('octopus comeback weighting',()=>{
  for(let i=1;i<6;i++) assert(octopusChance(i)<octopusChance(i+1))
})
test('one spin and two seconds of immunity',()=>{
  const c = kart(0)
  assert(hit(c))
  for(let i=0;i<54;i++){
    assert(Math.abs(rotation(c)-tau*i/54)<1e-8)
    drive(c,gas,dt)
  }
  assert(c.spin<1e-8)
  assert(!hit(c))
  for(let i=0;i<119;i++) drive(c,gas,dt)
  assert(!hit(c))
  drive(c,gas,dt)
  assert(hit(c))
})
test('five AI finish three laps',()=>{
  const g = race()
  for(let i=0;i<7200;i++) step(g,{power:0,steer:0},dt)
  for(const c of g.cars.slice(1)) assert(c.time>0 && c.progress>=count*3)
})
test('player finish locks time',()=>{
  const g = race()
  const c = g.cars[0]
  Object.assign(c,point(-1),{progress:count*3-1,speed:200})
  c.heading = c.dir
  step(g,gas,dt)
  step(g,gas,dt)
  assert(c.time>0)
  const time = c.time
  step(g,gas,dt)
  assert.equal(c.time,time)
})
test('render start and all staged races',()=>{
  const ctx = new Proxy({},{get:(obj,key)=>obj[key]??(()=>{})})
  globalThis.document = {createElement:()=>({getContext:()=>ctx})}
  for(const shot of ['start','hero','grid','shortcut','finish']){
    const g = race()
    const state = shot==='start'?'start':arrange(g,shot)
    if(shot==='hero') assert.equal(g.order[2].id,0)
    scene(ctx,g,1)
    hud(ctx,g,state)
  }
})
