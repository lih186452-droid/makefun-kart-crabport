import {colors,ink,cream,tau} from './config.js'
import {rotation,tier} from './physics.js'
export const yellow = '#ffce25'
export function box(c,x,y,w,h,color,border=0){
  c.fillStyle = color
  c.fillRect(x,y,w,h)
  if(border){
    c.strokeStyle = ink
    c.lineWidth = border
    c.strokeRect(x,y,w,h)
  }
}
export function oval(c,x,y,w,h,color,border=2){
  c.beginPath()
  c.ellipse(x,y,w,h,0,0,tau)
  c.fillStyle = color
  c.fill()
  if(border){
    c.lineWidth = border
    c.strokeStyle = ink
    c.stroke()
  }
}
export function path(c,points,color,width=0){
  c.beginPath()
  for(const p of points) c.lineTo(...p)
  if(width){
    c.strokeStyle = color
    c.lineWidth = width
    c.stroke()
  }else{
    c.fillStyle = color
    c.fill()
  }
}
export function type(c,text,x,y,size,color=cream,stroke=0){
  c.font = 'italic 1000 '+size+'px Arial, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  if(stroke){
    c.strokeStyle = ink
    c.lineWidth = stroke
    c.strokeText(text,x,y)
  }
  c.fillStyle = color
  c.fillText(text,x,y)
}
export function local(c,x,y,r,paint){
  c.save()
  c.translate(x,y)
  c.rotate(r)
  paint()
  c.restore()
}
export function crab(c,id){
  const color = colors[id]
  for(const side of [-1,1]){
    for(let j=-1;j<=1;j++){
      path(c,[[side*8,j*5],[side*15,j*6+4]],ink,3)
    }
    oval(c,side*16,-6,7,8,color)
    path(c,[[side*11,-13],[side*16,-6],[side*18,-15]],ink)
  }
  oval(c,0,0,13,10,color)
  for(const s of [-6,6]){
    oval(c,s,-8,4,5,cream)
    oval(c,s+1,-9,2,3,ink,0)
  }
  path(c,[[-4,2],[0,4],[4,2]],ink,2)
}
export function drawCar(c,k,t){
  const color = colors[k.id]
  const level = tier(k.charge)
  for(const s of [-11,11]){
    path(c,k.marks.map(p=>[p.x-s*Math.sin(p.dir),p.y+s*Math.cos(p.dir)]),'#161923a6',5)
  }
  local(c,k.x,k.y,k.dir+rotation(k),()=>{
    if(k.immune && !k.spin && Math.floor(t*10)%2) c.globalAlpha = .5
    oval(c,-2,4,28,21,'#12152188',0)
    for(const s of [-1,1]){
      if(k.boost){
        const y = s*9
        const end = -63+8*Math.sin(45*t)
        path(c,[[-18,y-9],[end,y+2],[-18,y+9]],'#ff5022')
        path(c,[[-18,y-5],[end+13,y],[-18,y+5]],cream)
      }
      if(level){
        for(let n=0;n<8;n++){
          const x = 9+(n*17+t*95)%36
          const y = s*(11+n*2)
          path(c,[[-x,y],[-x-10,y+s*5]],level===2?'#ff4521':yellow,3)
          oval(c,-x,y,1.6,1.6,cream,0)
        }
      }
      for(const x of [-21,8]){
        box(c,x,s*16-5,15,10,ink)
        box(c,x+2,s*16-3,8,2,'#667075')
      }
    }
    box(c,-22,-13,46,26,color,3)
    box(c,15,-11,5,22,cream)
    box(c,-24,-12,10,24,'#c08149',2)
    for(const y of [-7,1,7]) oval(c,-19,y,5,2,'#bbe7df',1)
    local(c,3,0,Math.PI/2,()=>crab(c,k.id))
    oval(c,-10,0,8,8,cream)
    type(c,k.id+1,-10,1,13,ink)
  })
  if(!k.id) type(c,'▼',k.x,k.y-39,24,yellow,5)
}
export function icon(c,id,x,y){
  local(c,x,y,0,()=>{
    if(id===0){
      oval(c,0,0,15,15,'#85beb3')
      for(let i=-10;i<=10;i+=5){
        path(c,[[i,-11],[i,11]],ink,2)
        path(c,[[-11,i],[11,i]],ink,2)
      }
    }else if(id===1){
      for(let i=0;i<10;i++){
        local(c,0,0,i*tau/10,()=>path(c,[[9,-5],[19,0],[9,5]],ink))
      }
      oval(c,0,0,13,13,yellow)
      oval(c,4,-4,4,4,cream)
      oval(c,6,-4,2,2,ink)
      oval(c,12,3,4,3,'#ed5028')
    }else if(id===2){
      local(c,0,0,.28,()=>{
        box(c,-10,-16,20,32,'#ff492a',3)
        box(c,-9,-15,18,4,cream)
        type(c,'ϟ',0,3,24,yellow,2)
      })
    }else if(id===3){
      for(let i=-2;i<=2;i++){
        path(c,[[i*4,3],[i*6,13],[i*8,9]],'#c18aff',5)
      }
      oval(c,0,-4,13,12,'#c18aff')
      for(const s of [-5,5]) oval(c,s,-3,3,4,cream)
    }else{
      path(c,[[-12,-7],[-12,7],[-5,0]],'white')
      path(c,[[-8,0],[9,0]],'white',3)
      for(const i of [-4,1]) path(c,[[i-2,-6],[i,0],[i-2,6]],'white',2)
      oval(c,9,0,4,6,'white',0)
      oval(c,10,-1,1,1,ink,0)
    }
  })
}
