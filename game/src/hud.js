import {rect,label,path,oval,local,c} from './render.js'
import {colors,names,ink,cream,gold} from './config.js'
import {road,N} from './track.js'
import {types} from './items.js'
import {icon,crab} from './karts.js'

function clock(t) {
  return Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0')
}
function panel(x,y,w,h) {
  rect(x+5,y+6,w,h,'#121b27ac')
  rect(x,y,w,h,ink,3)
  rect(x,y,6,h,gold)
}
function button(text) {
  rect(469,569,342,57,gold,4)
  label(text,640,600,29,ink)
}
function title() {
  rect(0,0,1280,800,'#09142c55')
  local(640,374,-.042,()=>{
    rect(-370,-184,740,380,ink,8)
    rect(-365,-179,730,370,cream)
    rect(-353,-167,706,346,ink)
    label('★   LOW TIDE    /    FISH MARKET CIRCUIT   ★',0,-137,20,gold)
    label('CRABPORT',0,-66,112,'#e84026')
    label('CRABPORT',-5,-73,112,cream)
    label('GRAND PRIX',0,18,86,gold)
    label('蟹 港 大 暴 走',0,83,36)
    label('WASD / 方向键  驾驶     SPACE / SHIFT  漂移',0,128,20)
    label('S  刹车 / 倒车      E  道具      M  静音',0,156,19)
  })
  button('START   ↵')
}
function podium(g) {
  rect(0,0,1280,800,'#08142899')
  panel(208,137,864,526)
  label('FINAL CATCH',640,204,78,gold)
  for(const [slot,rank] of [1,0,2].entries()) {
    const id = g.order[rank].id
    const x = 316+slot*137
    const y = 378+rank*47
    rect(x-68,y,136,540-y,rank?cream:gold,3)
    local(x,y-49,-Math.PI/2,()=>{
      c.scale(2.1,2.1)
      crab(colors[id])
    })
    label(rank+1,x,y+25,38,ink)
    label(names[id],x,y+53,17,ink)
  }
  g.order.forEach((p,i)=>{
    const y = 288+i*44
    rect(686,y-19,346,38,p.id?'#263948':'#663731')
    label(i+1,710,y,21,gold)
    label(names[p.id],807,y,22,colors[p.id])
    label(p.finish?clock(p.finish):'RACING',958,y,20)
  })
  button('RESTART   ↵')
}
export function hud(g) {
  if(g.mode==='title') return title()
  const player = g.cars[0]
  panel(19,17,168,66)
  label('POS',55,50,21,gold)
  label((g.order.indexOf(player)+1)+'/6',130,52,42)
  panel(1053,17,206,77)
  label('LAP  '+Math.min(3,Math.max(1,1+Math.floor(player.progress/N)))+'/3',1156,41,30,gold)
  label(clock(Math.max(0,g.time)),1156,75,24)
  panel(19,678,192,104)
  local(29,682,0,()=>{
    c.scale(.134,.122)
    path([...road,road[0]],cream,22)
    for(const p of [...g.cars].reverse()) oval(p.x,p.y,34,37,colors[p.id],8)
  })
  panel(1032,672,228,110)
  label(Math.round(Math.abs(player.speed)*.52),1106,704,46)
  label('KM/H',1202,709,19,gold)
  rect(1045,731,207,43,'#304452')
  const item = g.mode==='finish'?null:player.roll?types[Math.floor(player.roll*19)%4]:player.item
  if(item) icon(item,1074,753)
  label(item||'EMPTY',1169,754,18)
  if(g.mode==='finish') podium(g)
  else if(g.time<.8) label(g.time<0?Math.ceil(-g.time):'GO!',640,390,122,gold,14)
}
