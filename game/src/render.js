import {ink,cream,gold,tau,randomizer} from './config.js'
import {road,point,bridge} from './track.js'

export const canvas = document.querySelector('canvas')
export let c = canvas.getContext('2d')
export function rect(x,y,w,h,color,border=0) {
  c.fillStyle = color
  c.fillRect(x,y,w,h)
  if(border) {
    c.strokeStyle = ink
    c.lineWidth = border
    c.strokeRect(x,y,w,h)
  }
}
export function oval(x,y,w,h,color,border=0) {
  c.beginPath()
  c.ellipse(x,y,w,h,0,0,tau)
  c.fillStyle = color
  c.fill()
  if(border) {
    c.lineWidth = border
    c.strokeStyle = ink
    c.stroke()
  }
}
export function path(points,color,width=0) {
  c.beginPath()
  for(const p of points) c.lineTo(p.x??p[0],p.y??p[1])
  if(width) {
    c.strokeStyle = color
    c.lineWidth = width
    c.stroke()
  } else {
    c.fillStyle = color
    c.fill()
  }
}
export function label(str,x,y,size,color=cream,border=0) {
  c.font = 'italic 1000 '+size+'px Arial, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  if(border) {
    c.lineWidth = border
    c.strokeStyle = ink
    c.strokeText(str,x,y)
  }
  c.fillStyle = color
  c.fillText(str,x,y)
}
export function local(x,y,a,draw) {
  c.save()
  c.translate(x,y)
  c.rotate(a)
  draw()
  c.restore()
}
const red = '#da442d'
const sea = '#12616a'
const rand = randomizer()
function market(x,y,a) {
  local(x,y,a,()=>{
    rect(-80,-25,172,88,ink)
    rect(-80,-36,160,80,'#ab673a',4)
    for(let i=-4;i<4;i++) {
      const color = i%2 ? cream : red
      rect(i*20,-36,20,46,color)
      oval(i*20+10,10,10,9,color)
      rect(i*20+1,-33,3,36,'#ffffff40')
    }
    rect(-54,-29,108,29,ink)
    label('FISH · 08',0,-13,20)
    for(let i=-2;i<=2;i++) {
      rect(i*31-14,23,28,23,'#e6a94d',2)
      for(let j=0;j<3;j++) oval(i*31-8+j*8,34,3,9,'#91d2c7',1)
    }
    for(let i=0;i<3;i++) {
      oval(102,32-i*32,16,16,'#ae6439',3)
      oval(102,32-i*32,11,11,'#713d2b',2)
    }
  })
}
function boat(x,y,a) {
  local(x,y,a,()=>{
    oval(6,9,80,28,'#103a49')
    path([[-68,-24],[34,-29],[83,0],[34,29],[-68,24]],ink)
    path([[-64,-20],[33,-25],[76,0],[33,25],[-64,20]],red)
    rect(-47,-17,55,34,cream,3)
    rect(-10,-13,13,26,sea,2)
    oval(38,0,14,14,cream,2)
    oval(38,0,8,8,red)
    for(let i=0;i<3;i++) rect(-94-i*6,i*12-13,20,3,'#79c9bc')
  })
}
function harbor() {
  rect(0,0,1280,800,sea)
  for(let i=0;i<3200;i++) {
    const x = rand()*1280
    const y = rand()*800
    path([[x,y],[x+7,y-2],[x+16,y]],i%4?'#216e72':'#4a9790',2)
  }
  c.lineJoin = 'round'
  const loop = [...road,road[0]]
  for(const [color,w] of [[ink,182],['#bba781',172],['#e2cc9f',159],[ink,132],[red,125],[ink,116],[cream,110]]) {
    path(loop,color,w)
  }
  c.setLineDash([19,19])
  path(loop,red,110)
  c.setLineDash([])
  path(loop,'#39434a',95)
  path(loop,'#454e52',75)
  for(let i=0;i<8500;i++) {
    const p = point(rand()*768,rand()*92-46)
    rect(p.x,p.y,rand()*4,1,i%2?'#11172548':'#ffe8c02b')
  }
  c.setLineDash([24,24])
  path(loop,'#ffe3a084',3)
  c.setLineDash([])
  for(let i=0;i<768;i+=5) {
    for(const side of [-60,60]) {
      const p = point(i,side)
      oval(p.x,p.y,3,3,cream,1)
    }
  }
  market(334,190,-.07)
  market(325,390,.04)
  boat(740,518,.96)
  boat(1060,542,-.35)
  boat(1250,325,1.4)
  local(650,344,0,()=>{
    oval(9,18,48,45,ink)
    oval(0,0,44,44,'#b69666',3)
    path([[-32,15],[-20,-80],[20,-80],[32,15]],cream)
    rect(-26,-39,52,24,red)
    oval(0,14,32,13,red,2)
    rect(-21,-88,42,30,gold,4)
    path([[-32,-88],[0,-115],[32,-88]],red)
    rect(-3,-87,6,28,ink)
  })
  for(let x=465;x<863;x+=12) {
    for(let y=573;y<603;y+=12) {
      oval(x,y,6,6,[cream,red,gold,'#59bfae'][Math.floor(rand()*4)],2)
    }
  }
  path([[444,534],[650,561],[868,534]],ink,3)
  for(let i=0;i<18;i++) {
    const x = 444+i*24
    const y = 561-Math.abs(x-650)*.13
    path([[x,y],[x+20,y],[x+9,y+22]],[red,gold,cream][i%3])
  }
  for(const [x,y] of [[55,390],[90,413],[1207,280],[780,302],[714,426]]) {
    path([[x-14,y-5],[x-4,y-3],[x,y+3],[x+5,y-3],[x+14,y-6]],cream,3)
  }
  for(let i=0;i<10;i++) {
    for(let j=0;j<3;j++) rect(637+j*9,639+i*9,9,9,(i+j)%2?ink:cream)
  }
  rect(541,600,218,36,red,4)
  label('★ CRABPORT ★',650,619,23)
  for(let i=0;i<6;i++) {
    const p = point(-7-10*Math.floor(i/2),i%2?-25:25)
    path([[p.x-24,p.y-20],[p.x+24,p.y-20],[p.x+24,p.y+20],[p.x-24,p.y+20]],'#ffffff65',2)
  }
  local(914,435,bridge(0).a,()=>{
    for(const y of [-10,10]) path([[-53,y+31],[-18,y+10],[28,y]],'#172333a8',5)
    for(let i=0;i<13;i++) rect(i*12+16,-41,12,82,'#be804c',2)
    rect(10,-33,170,66,'#80dae8',2)
    for(let i=0;i<24;i++) {
      const x = 20+rand()*140
      const y = rand()*50-25
      path([[x,y],[x+15,y-6]],'#dfffff',2)
    }
    for(const x of [36,82,128]) path([[x,-19],[x+16,0],[x,19]],cream,8)
    path([[12,-41],[72,-41],[21,-18]],red)
    path([[12,41],[60,41],[19,22]],cream)
  })
  for(let i=0;i<58000;i++) rect(rand()*1280,rand()*800,1.5,1.5,i%2?'#fff4cc19':'#100c191c')
}
const background = document.createElement('canvas')
background.width = 1280
background.height = 800
c = background.getContext('2d')
harbor()
c = canvas.getContext('2d')
c.lineJoin = 'round'
export function scenery() {
  c.drawImage(background,0,0)
}
