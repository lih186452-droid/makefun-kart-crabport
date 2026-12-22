import {names,colors,cream,ink} from './config.js'
import {road} from './track.js'
import {labels} from './items.js'
import {path,box,type,oval,local,icon,crab,yellow} from './karts.js'
function timer(t){
  return Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0')
}
function badge(c,x,y,w,h){
  path(c,[[x+12,y],[x+w,y],[x+w-12,y+h],[x,y+h]],ink)
  path(c,[[x,y+h],[x+w-12,y+h]],yellow,4)
}
function action(c,text,y){
  local(c,640,y,0,()=>{
    box(c,-146,-26,300,61,ink)
    box(c,-150,-33,300,60,yellow,4)
    type(c,text,0,-1,29,ink)
  })
}
function poster(c){
  box(c,0,0,1280,800,'#10182777')
  local(c,640,262,-.055,()=>{
    badge(c,-417,-169,834,334)
    type(c,'★   LOW TIDE   /   FISH MARKET CIRCUIT   ★',0,-130,23,yellow)
    type(c,'CRABPORT',0,-37,126,'#e44329',9)
    type(c,'CRABPORT',0,-47,126,cream)
    type(c,'GRAND PRIX',0,57,98,yellow,5)
    type(c,'蟹 港 大 暴 走',0,128,32,cream)
    for(const s of [-1,1]){
      local(c,s*315,124,s*.18,()=>{
        c.scale(2.8,2.8)
        crab(c,s===1?1:0)
      })
    }
  })
  badge(c,263,454,754,98)
  type(c,'WASD / ↑ ← ↓ →   DRIVE     •     S / ↓   BRAKE & REVERSE',640,483,22)
  type(c,'SPACE / SHIFT   DRIFT     •     E   ITEM     •     M   SOUND',640,524,22,yellow)
  action(c,'START   ↵',601)
}
function podium(c,g){
  box(c,0,0,1280,800,'#14162899')
  badge(c,231,46,818,702)
  type(c,'FINAL CATCH',640,113,78,yellow)
  for(const i of [1,0,2]){
    const x = [640,453,827][i]
    const y = 251+i*37
    const car = g.order[i]
    box(c,x-91,y,182,373-y,[yellow,'#b4d6d4','#d77d44'][i],4)
    type(c,i+1,x,y+26,41,ink)
    local(c,x,y-35,0,()=>{
      c.scale(3.2,3.2)
      crab(c,car.id)
    })
  }
  g.order.forEach((k,i)=>{
    const y = 404+i*43
    box(c,348,y-19,584,38,k.id?'#303843':'#9d3229')
    type(c,i+1,384,y,22,yellow)
    oval(c,432,y,11,11,colors[k.id])
    type(c,names[k.id],550,y,24)
    type(c,k.time===null?'RACING':timer(k.time),835,y,23)
  })
  action(c,'RESTART   ↵',697)
}
export function hud(c,g,state){
  const p = g.cars[0]
  if(state==='start') return poster(c)
  badge(c,13,13,216,72)
  type(c,'POS',65,51,24,yellow)
  type(c,g.order.indexOf(p)+1,131,52,62)
  type(c,'/6',184,56,30)
  badge(c,969,13,299,72)
  type(c,'LAP',1018,51,22,yellow)
  type(c,p.lap+'/3',1082,51,36)
  type(c,timer(g.clock),1192,51,26)
  badge(c,12,664,232,119)
  local(c,22,657,0,()=>{
    const coords = road.map(q=>[q.x*.164,q.y*.164])
    path(c,coords,'#848984',7)
    for(const k of g.cars.slice().reverse()){
      oval(c,k.x*.164,k.y*.164,k.id?5:7,k.id?5:7,colors[k.id])
    }
  })
  badge(c,955,706,312,72)
  badge(c,1054,640,213,62)
  type(c,Math.round(Math.abs(p.speed)*.66),1124,673,45)
  type(c,'KM/H',1212,675,20,yellow)
  const item = state==='finish'?null:p.roll?Math.floor(g.clock*12)%4:p.item
  if(item!==null) icon(c,item,1006,744)
  type(c,labels[item]||'EMPTY',1132,744,25,yellow)
  if(state==='finish') podium(c,g)
  if(g.clock<.8 && state!=='finish'){
    type(c,g.clock<0?Math.ceil(-g.clock):'GO!',640,394,139,yellow,14)
  }
}
