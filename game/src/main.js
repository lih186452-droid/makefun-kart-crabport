import {race,step} from './items.js'
import {controls} from './input.js'
import {scene} from './render.js'
import {hud} from './hud.js'
import {wake,mute,sound} from './audio.js'
import {arrange} from './shots.js'

const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')
const shot = new URLSearchParams(location.search).get('shot')
let game = race(sound)
let state = shot?arrange(game,shot):'start'
const read = controls(canvas,()=>{
  if(state==='race' || shot) return
  game = race(sound)
  state = 'race'
  game.clock = -3
  sound('tick')
},wake,mute)

let previous = performance.now()
let debt = 0
function frame(now){
  debt += Math.min(.1,(now-previous)/1000)
  previous = now
  while(debt>=1/60){
    debt -= 1/60
    if(shot || state!=='race') continue
    if(game.clock<0){
      const before = Math.ceil(-game.clock)
      game.clock += 1/60
      if(game.clock>=0) sound('go')
      else if(Math.ceil(-game.clock)!==before) sound('tick')
    }else{
      step(game,read(),1/60)
      if(game.cars[0].time!==null){
        state = 'finish'
        game.sound = ()=>{}
        // Resolve the remaining AI places without making the player wait.
        for(let i=0;i<7200 && game.order[5].time===null;i++){
          step(game,{},1/60)
        }
        game.clock = game.cars[0].time
      }
    }
  }
  scene(c,game,shot?1.25:now/1000)
  hud(c,game,state)
  if(!shot) requestAnimationFrame(frame)
}
frame(previous)
