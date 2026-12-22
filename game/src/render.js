import {ink,cream,seeded,colors} from './config.js'
import {road,point} from './track.js'
import {box,path,oval,type,local,drawCar,icon,yellow} from './karts.js'
const red = '#df412b'
function stall(c,x,y,r){
  local(c,x,y,r,()=>{
    box(c,-74,-31,154,90,ink)
    box(c,-70,0,140,48,'#b07247')
    for(let j=-3;j<=3;j++){
      const tint = j%2?red:cream
      box(c,j*20-10,-35,20,49,tint)
      oval(c,j*20,14,10,9,tint,1)
      oval(c,j*19,35,9,4,'#9acfc3')
    }
    box(c,-58,-44,116,32,'#183d45',3)
    type(c,'FISH · 08',0,-27,22,cream)
  })
}
function boat(c,x,y,r){
  local(c,x,y,r,()=>{
    oval(c,4,7,78,32,'#0b484e',0)
    oval(c,0,0,76,30,'#a93627',4)
    oval(c,0,0,63,22,'#cb8752')
    box(c,-39,-19,44,38,cream,3)
    box(c,-32,-13,28,9,'#24646e')
    oval(c,37,0,12,12,red,4)
    oval(c,37,0,6,6,cream)
  })
}
function harbor(c,rand){
  box(c,0,0,1280,800,'#126673')
  for(let i=0;i<1600;i++){
    const x = rand()*1280
    const y = rand()*800
    path(c,[[x,y],[x+8,y-3],[x+18,y]],i%4?'#105963':'#58aca6',2)
  }
  const loop = [...road,road[0]].map(p=>[p.x,p.y])
  c.lineJoin = 'round'
  path(c,loop,ink,196)
  path(c,loop,'#b09370',188)
  path(c,loop,'#e1bc89',168)
  for(let j=0;j<road.length;j+=8){
    const p = point(j,-92)
    const q = point(j,92)
    path(c,[[p.x,p.y],[q.x,q.y]],'#826e55',1)
  }
  boat(c,634,117,-1.34)
  boat(c,293,253,.19)
  boat(c,1093,514,.1)
  stall(c,396,550,-.07)
  stall(c,866,527,.09)
  stall(c,1221,308,-1.5)
  for(const [x,y] of [[360,253],[304,555],[949,552],[826,431],[444,454],[1150,332]]){
    box(c,x-22,y-19,44,38,'#a66636',3)
    for(let j=-1;j<=1;j++) oval(c,x,y+j*10,18,5,'#94caca')
    oval(c,x+32,y+14,16,16,'#c07939',4)
    oval(c,x+32,y+14,11,11,'#92562e')
  }
  for(let i=0;i<6;i++){
    box(c,614+i*2,372-i*17,46-i*4,18,i%2?cream:red,2)
  }
  box(c,616,265,42,24,yellow,4)
  path(c,[[606,265],[637,239],[669,265]],red)
  for(let i=0;i<18;i++){
    const x = 100+i*63
    const y = 21+14*Math.sin(i*.7)
    path(c,[[x,y],[x+63,21+14*Math.sin((i+1)*.7)]],ink,2)
    path(c,[[x,y],[x+23,y],[x+6,y+23]],colors[i%6])
  }
  box(c,414,740,460,60,ink)
  for(let i=0;i<170;i++){
    oval(c,421+rand()*445,748+rand()*53,5,6,i%3?colors[i%6]:cream)
  }
  for(const [x,y] of [[78,436],[118,416],[1150,75],[1190,99],[535,50]]){
    path(c,[[x-15,y-5],[x,y+2],[x+13,y-7]],cream,4)
  }
  path(c,loop,ink,135)
  path(c,loop,red,129)
  path(c,loop,ink,120)
  path(c,loop,cream,116)
  c.setLineDash([19,19])
  path(c,loop,red,116)
  c.setLineDash([])
  path(c,loop,'#414249',108)
  for(let i=0;i<4800;i++){
    const p = point(rand()*road.length,rand()*98-49)
    const len = rand()*19
    path(c,[[p.x,p.y],[p.x+len*Math.cos(p.dir),p.y+len*Math.sin(p.dir)]],
      i%2?'#21232b55':'#b3a99733',rand()*3+.2)
  }
  c.setLineDash([22,21])
  path(c,loop,'#efcf88',3)
  c.setLineDash([])
  for(let i=0;i<road.length;i+=24){
    const p = point(i,44)
    local(c,p.x,p.y,p.dir,()=>path(c,[[-6,-5],[3,0],[-6,5]],cream,3))
  }
  for(const y of [245,315]){
    for(let x=550;x<710;x+=14) box(c,x,y-8,14,17,'#cc8849',2)
  }
  box(c,551,252,158,56,'#8ed8ea')
  for(let i=0;i<16;i++){
    const x = 554+rand()*130
    path(c,[[x,303],[x+21,258]],'#cff5ed',2)
  }
  for(const x of [584,630,676]){
    path(c,[[x+8,266],[x-6,280],[x+8,294]],'#197595',8)
  }
  path(c,[[688,244],[719,235],[708,278],[697,257]],red)
  for(const y of [272,290]){
    path(c,[[701,y],[741,y-6],[760,y-39]],'#15172388',4)
  }
  for(let j=0;j<10;j++){
    for(let k=0;k<3;k++) box(c,638+k*10,608+j*10,10,10,(j+k)%2?cream:ink)
  }
  box(c,539,723,218,37,red,4)
  type(c,'CRABPORT',648,743,31,cream,3)
  for(let i=0;i<72000;i++){
    box(c,rand()*1280,rand()*800,1.5,1.5,i%2?'#fff0ae22':'#110f2126')
  }
}
let backdrop
export function scene(c,g,t){
  if(!backdrop){
    backdrop = document.createElement('canvas')
    backdrop.width = 1280
    backdrop.height = 800
    harbor(backdrop.getContext('2d'),seeded(842))
  }
  c.drawImage(backdrop,0,0)
  for(const b of g.boxes){
    if(b.wait) continue
    oval(c,b.x,b.y+11,16,7,'#11152177',0)
    local(c,b.x,b.y+Math.sin(t*4+b.x)*3,-.1,()=>{
      box(c,-15,-15,30,30,'#ef9314',3)
      box(c,-13,-13,26,21,yellow)
      icon(c,4,0,0)
    })
  }
  for(const o of g.objects){
    oval(c,o.x,o.y+8,19,8,'#12142888',0)
    if(!o.item){
      c.setLineDash([6,5])
      oval(c,o.x,o.y,29,29,'#ffd34233',0)
      c.strokeStyle = yellow
      c.lineWidth = 3
      c.stroke()
      c.setLineDash([])
    }
    icon(c,o.item,o.x,o.y-(o.item?Math.abs(Math.sin(t*10))*18:0))
  }
  for(const k of g.cars){
    if(k.link){
      c.beginPath()
      c.moveTo(k.x,k.y)
      c.quadraticCurveTo(k.x,k.link.y+54,k.link.x,k.link.y)
      c.strokeStyle = '#cb89ff'
      c.lineWidth = 8
      c.stroke()
    }
  }
  for(const k of g.cars.slice().reverse()) drawCar(c,k,t)
}
