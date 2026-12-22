function crab(f){
 for(let i of [-1,1]){
 line(ink,7,i*8,1,i*20,-8)
 oval(i*19,-11,9,11,f,2.6)
 line(ink,2,i*19,-22,i*17,-13,i*12,-18)
 oval(i*21,-15,2,3,cream)
 }
 oval(0,0,16,13,f,2.6)
 for(let i of [-1,1]){
 oval(i*7,-10,6.4,8,'white',2)
 oval(i*7,-13,3,4,ink)
 }
 line(ink,2,-5,1,0,4,5,1)
}
function drawKart(k){
 if(k.safe&&Math.floor(clock*13)%2)c.globalAlpha=.48
 let f=colors[k.id]
 const scale=1.12
 oval(k.x+3,k.y+6,26*scale,23*scale,'#09142095')
 at(k.x,k.y,k.a+PI/2+rotation(k),()=>{
 if(k.boost)for(let i of [-1,1]){
 line('#f63418',15,i*10,20,i*11,68+sin(clock*56)*6)
 line('#ff9220',10,i*10,21,i*11,54+sin(clock*56)*6)
 line('#ffef60',6,i*10,21,i*11,43)
 line(cream,2,i*22,12,i*22,83)
 }
 for(let i of [-1,1])for(let j of [-1,1]){
 box(i*17-6,j*15-9,12,19,'#101622',2,3)
 line('#61707b',2,i*17-4,j*15,i*17+4,j*15)
 }
 box(-16,-24,32,48,f,3,8);box(-14,12,28,10,'#b2642f',2)
 fish(0,17);oval(0,-12,10,8,ink)
 crab(f)
 box(-9,6,18,14,'white',1.6,4);text(k.id+1,0,14,13,ink)
 },scale)
 c.globalAlpha=1
 if(!k.id)at(k.x,k.y-42,0,()=>{
 c.beginPath();c.moveTo(-13,-17);c.lineTo(13,-17);c.lineTo(0,0);c.closePath()
 fill('#ffeb24',4)
 })
 if(k.item!=null||k.roll)at(k.x+26,k.y-30,0,()=>icon(k.roll?Math.floor(clock*12)%4:k.item),.6)
}
function icon(i){
 if(i===3)c.scale(1.15,1.15)
 if(i===0){
 oval(0,0,19,19,'#246478bb',3)
 for(let j=-12;j<=12;j+=6){line(cream,2,j,-14,j,14);line(cream,2,-14,j,14,j)}
 }else if(i===2){
 box(-12,-19,24,38,red,3,6);line(cream,4,7,-13,-5,0,5,0,-6,13)
 }else{
 if(i===1)for(let a=0;a<T;a+=PI/6)line(gold,5,0,0,22*cos(a),22*sin(a))
 else for(let j=-2;j<=2;j++)line('#fe77bd',5,j*6,2,j*8,17,j*11,10)
 oval(0,-3,17,16,i===1?gold:'#fd73be',3)
 for(let j of [-6,6]){oval(j,-5,5,6,cream);oval(j,-4,2,3,ink)}
 oval(0,3,3,3,ink)
 }}
function drawHazard(h){
 oval(h.x,h.y+6,20,11,'#10233388')
 at(h.x,h.y,clock,()=>{
 if(!h.type){
 c.setLineDash([9,5]);c.beginPath();c.arc(0,0,42,0,T)
 c.strokeStyle=ink;c.lineWidth=7;c.stroke()
 c.strokeStyle=gold;c.lineWidth=4;c.stroke();c.setLineDash([])
 }
 at(0,0,0,()=>icon(h.type),h.type?.84:min(1.8,.68+h.t*2.6))
 })}
function drawTrail(k){
 for(let p of k.trail)at(p.x,p.y,p.a,()=>{
 for(let j of [-19,19])box(-22,j-3.5,10,7,'#090e19cc')
 })
 if(k.charge||bridge(k)&&k.boost)at(k.x,k.y,k.dir,()=>{
 for(let i=0;i<43;i++){
 let x=-25-(i*17+clock*170)%64,y=(i%2?1:-1)*(10+i*7%27+(bridge(k)?12:0))
 line(bridge(k)?'#eaffff':tier(k.charge)===2?'#ff5033':tier(k.charge)?gold:cream,3+i%3,x,y,x+12,y*.85)
 }})
 if(k.link&&k.link.slow){let b=k.link;line('#ff78c4',9,k.x,k.y,(b.x+k.x)/2,b.y+17,b.x,b.y)}
}
