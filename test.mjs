import assert from 'node:assert/strict'
import {N,point,advance,locate,bridge,road} from './game/src/track.js'
import {racer,drive,hit,timers,finish,tier} from './game/src/physics.js'
import {pilot} from './game/src/ai.js'
import {drawItem,types} from './game/src/items.js'
import {stage} from './game/src/shots.js'

function test(name,fn) {
  try {
    fn()
    console.log('PASS',name)
  } catch(error) {
    console.error('FAIL',name,error)
    process.exitCode = 1
  }
}
test('closed spline',()=>{
  assert.deepEqual(point(N),point(0))
  assert(road.every(p=>p.step>0 && p.step<13))
})
test('start grid and reverse crossing',()=>{
  const p = racer(0)
  advance(p,1)
  assert.equal(p.progress,1)
  advance(p,N-2)
  assert.equal(p.progress,-2)
})
test('three laps via bridge and player finish',()=>{
  const p = racer(0)
  for(let lap=0;lap<3;lap++) {
    for(let i=0;i<N;i++) {
      const pos = i>=160 && i<=224 ? bridge((i-160)/64) : point(i)
      const old = p.progress
      advance(p,locate(pos).index)
      assert(Math.abs(p.progress-old)<10)
      assert(!finish(p,42))
    }
    advance(p,0)
    assert.equal(p.progress,(lap+1)*N)
    assert.equal(finish(p,43),lap===2)
  }
})
const keys = {gas:true,turn:0}
for(const [charge,level,duration] of [[.49,0,0],[.5,1,.8],[1.2,2,1.55]]) {
  test('drift release '+level,()=>{
    const p = racer(0)
    p.speed = 180
    p.charge = charge-.01
    drive(p,{...keys,drift:true,turn:1},.01)
    assert.equal(tier(p),level)
    assert.notEqual(p.a,p.heading)
    drive(p,keys,.01)
    assert.equal(p.boost,duration)
    assert.equal(p.charge,0)
  })
}
test('ice slows unboosted driver',()=>{
  for(const boost of [0,1]) {
    const p = Object.assign(racer(0),bridge(.5),{speed:240,boost,progress:192})
    assert(locate(p).ice)
    drive(p,keys,.02)
    assert(boost?p.speed>240:p.speed<240)
  }
})
test('octopus comeback odds',()=>{
  const count = rank=>Array.from({length:100},(_,i)=>drawItem(rank,i/100)).filter(x=>x===types[3]).length
  assert(count(6)>count(1))
})
test('one spin and two second immunity',()=>{
  const p = racer(0)
  const a = p.a
  assert(hit(p))
  for(let i=0;i<90;i++) timers(p,.01)
  assert(Math.abs(p.a-a-2*Math.PI)<1e-8)
  assert.equal(p.guard,2)
  assert(!hit(p))
  timers(p,2)
  assert(hit(p))
})
test('all AI finish',()=>{
  const player = racer(0)
  for(let id=1;id<=5;id++) {
    const bot = racer(id)
    for(let i=1;i<=10800;i++) {
      pilot(bot,player,1/60)
      if(finish(bot,i/60)) break
    }
    assert(bot.finish)
  }
})
test('hero standings',()=>{
  const g = {cars:Array.from({length:6},(_,i)=>racer(i)),objects:[]}
  stage(g,'hero')
  assert.equal(g.cars.filter(c=>c.progress>g.cars[0].progress).length,2)
  assert.equal(g.cars[0].item,'OCTOPUS')
})

const context = new Proxy({},{
  get(target,key) {
    return target[key] ?? (()=>{})
  }
})
const canvas = {getContext:()=>context}
globalThis.document = {querySelector:()=>canvas,createElement:()=>canvas}
globalThis.window = {addEventListener:()=>{}}
for(const scene of ['hero','grid','shortcut','finish']) {
  globalThis.location = {search:'?shot='+scene}
  try {
    await import('./game/src/main.js?scene='+scene)
    console.log('PASS mock canvas',scene)
  } catch(error) {
    console.error('FAIL mock canvas',scene,error)
    process.exitCode = 1
  }
}
