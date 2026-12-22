import {c,rect,oval,path,label,local} from './render.js'
import {ink,cream,gold,colors} from './config.js'
import {tier} from './physics.js'
import {types} from './items.js'

export function crab(color) {
  for(const side of [-1,1]) {
    const y = side*17
    path([[0,0],[4,y],[14,y]],ink,8)
    oval(13,y,10,8,color,2.5)
    path([[24,y-4],[15,y],[24,y+3]],ink)
    path([[0,y/3],[10,y/2]],ink,6)
  }
  oval(-2,0,12,14,color,3)
  oval(-5,-6,5,2,'#ffffff88')
  for(const y of [-7,7]) {
    oval(9,y,6,5,cream,2)
    oval(12,y,2,3,ink)
  }
}
function kart(p,time) {
  const color = colors[p.id]
  if(p.guard && Math.floor(time*12)%2) c.globalAlpha = .55
  oval(p.x+3,p.y+6,27,21,'#10132294')
  local(p.x,p.y,p.a,()=>{
    for(const side of [-1,1]) {
      const y = side*11
      if(p.boost) {
        path([[-19,y-8],[-70+7*Math.sin(time*42),y],[-19,y+8]],'#ff5722')
        path([[-19,y-5],[-49,y],[-19,y+5]],gold)
      }
      if(tier(p)) {
        for(let j=0;j<9;j++) {
          const x = -24-(j*17+time*90)%43
          const dy = y+side*(j*9%25)
          path([[x,dy],[x-10,dy+side*4]],j%2?cream:tier(p)>1?'#ff5018':gold,3)
        }
      }
      for(const x of [-22,10]) {
        rect(x,y*1.48-5,15,10,ink,2)
        rect(x+4,y*1.48-4,3,8,'#58606b')
      }
    }
    rect(-23,-14,46,28,color,3)
    rect(20,-13,6,26,cream,2)
    rect(-25,-12,12,24,'#bd7841',2)
    for(let i=0;i<3;i++) oval(-20,-7+i*7,5,2,'#99c9bf',1)
    crab(color)
    rect(-16,-7,12,14,cream,1)
    label(p.id+1,-10,1,12,ink)
  })
  c.globalAlpha = 1
  if(!p.id) {
    path([[p.x-12,p.y-46],[p.x+12,p.y-46],[p.x,p.y-28]],ink)
    path([[p.x-8,p.y-44],[p.x+8,p.y-44],[p.x,p.y-32]],gold)
  }
}
export function icon(type,x,y) {
  local(x,y,0,()=>{
    if(type===types[0]) {
      oval(0,0,17,17,'#6dc9cc77',2)
      for(let i=-10;i<=10;i+=5) {
        path([[i,-12],[i,12]],cream,2)
        path([[-12,i],[12,i]],cream,2)
      }
    } else if(type===types[1]) {
      for(let i=0;i<10;i++) local(0,0,i*.628,()=>path([[9,-4],[20,0],[9,4]],gold))
      oval(0,0,13,13,gold,2)
      oval(5,-4,4,4,ink)
      oval(9,6,5,3,'#ef5337')
    } else if(type===types[2]) {
      rect(-10,-15,20,30,'#15c4bb',2)
      rect(-10,-16,20,4,cream)
      label('⚡',0,3,18,gold)
    } else if(type===types[3]) {
      for(let i=-2;i<=2;i++) path([[i*4,3],[i*7,14],[i*9,10]],'#ef83ff',4)
      oval(0,-4,14,14,'#dc68ef',2)
      for(const i of [-5,5]) oval(i,-3,3,4,ink)
    }
  })
}
export function actors(g) {
  for(const b of g.boxes) {
    if(b.wait>0) continue
    oval(b.x,b.y+10,15,7,'#10152777')
    local(b.x,b.y-4+3*Math.sin(g.time*5+b.x),-.13,()=>{
      rect(-13,-13,26,26,gold,3)
      rect(-11,8,22,4,'#ee8420')
      path([[-10,-6],[-4,0],[-10,6]],'white')
      rect(-7,-1,15,2,'white')
      for(const x of [-3,1]) rect(x,-6,2,12,'white')
      oval(7,0,4,5,'white')
      oval(8,-1,1,1,ink)
    })
  }
  for(const o of g.objects) {
    oval(o.x,o.y+6,18,8,'#10152388')
    if(o.net) {
      c.setLineDash([6,4])
      c.beginPath()
      c.arc(o.x,o.y,27,0,Math.PI*2)
      c.strokeStyle = gold
      c.lineWidth = 3
      c.stroke()
      c.setLineDash([])
    }
    icon(types[o.net?0:1],o.x,o.y-(o.net?0:22*Math.abs(Math.sin(o.life*9))))
  }
  for(const p of g.cars) {
    if(p.link) path([p,[(p.x+p.target.x)/2,p.y+30],p.target],'#ef83ff',7)
    for(const y of [-13,13]) {
      path(p.trail.map(q=>[q.x-y*Math.sin(q.a),q.y+y*Math.cos(q.a)]),'#101523a6',5)
    }
  }
  for(const p of [...g.cars].reverse()) kart(p,g.time)
}
