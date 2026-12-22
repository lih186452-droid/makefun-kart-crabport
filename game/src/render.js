const screen=document.querySelector('canvas'),map=screen.cloneNode()
let c=map.getContext('2d'),seed=117
const ink='#152836',cream='#fff1c6',gold='#ffcb34',red='#d74632',sea='#186374'
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function at(x,y,a,fn,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()}
function fill(f,w){if(f){c.fillStyle=f;c.fill()}if(w){c.strokeStyle=ink;c.lineWidth=w;c.stroke()}}
function box(x,y,w,h,f,b=0,r=0){c.beginPath();c.roundRect(x,y,w,h,r);fill(f,b)}
function oval(x,y,w,h,f,b=0){c.beginPath();c.ellipse(x,y,w,h,0,0,T);fill(f,b)}
function line(f,w,...p){c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function text(str,x,y,size,f=cream,b=0){
 c.font='1000 '+size+'px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle'
 if(b){c.strokeStyle=ink;c.lineWidth=b;c.strokeText(str,x,y)}
 c.fillStyle=f;c.fillText(str,x,y)
}
function route(w,f,d=[]){
 c.beginPath();road.forEach(p=>c.lineTo(p.x,p.y));c.closePath()
 c.setLineDash(d);c.lineWidth=w;c.strokeStyle=f;c.stroke();c.setLineDash([])
}
function fish(x,y,f=cream){
 line(f,3,x-9,y-5,x-5,y,x-9,y+5);line(f,3,x-6,y,x+6,y)
 for(let i=-3;i<4;i+=5)line(f,2,x+i,y-5,x+i-2,y,x+i,y+5)
 oval(x+7,y,4,5,f);oval(x+8,y-1,1,1,ink)
}
function crate(x,y){at(x,y,rand()*.6-.3,()=>{
 box(-14,-11,28,26,'#995434',3);box(-14,-14,28,24,'#dc9a56',2)
 line('#84432e',4,-11,-11,11,7);line('#84432e',4,-10,7,10,-11)
})}
function market(x,y,a,col){at(x,y,a,()=>{
 box(-69,-27,146,89,'#16243070',0,7)
 box(-71,-36,136,84,'#ab6942',4)
 for(let i=-60;i<60;i+=40){box(i,17,34,23,'#85b6b9',3);fish(i+16,29)}
 for(let i=-4;i<4;i++){
 let f=i%2?cream:col
 box(i*18,-40,18,54,f,1)
 box(i*18,4,18,16,f,2,6)
 }
 line(ink,4,-73,-41,73,-41)
 box(-42,-31,84,26,ink,2);text('FISH  •  08',0,-17,16)
 crate(81,19);crate(-84,-11)
 for(let i=0;i<3;i++){oval(-53+i*27,65,12,14,'#9c5736',3);oval(-53+i*27,60,12,10,'#d9934c',3)}
})}
function boat(x,y,a){at(x,y,a,()=>{
 for(let i=-2;i<=2;i++)line('#80c7bd',3,-74,i*15,-40,i*13)
 oval(0,6,69,32,ink);oval(0,0,69,32,red,3);oval(0,-2,60,24,'#be8250',4)
 box(-41,-25,48,44,cream,3,7);box(-12,-19,13,31,sea,3)
 for(let i of [-1,1]){oval(19,i*27,9,9,ink);oval(19,i*27,4,4,cream)}
 crate(34,0);line(ink,3,-25,-10,-36,-57);line(cream,3,-36,-56,46,-4)
 box(-52,-57,17,11,red,2)
})}
function flags(x,y,a){at(x,y,a,()=>{
 for(let i=0;i<12;i++){
 let h=13*sin(i*PI/12)
 line(ink,2,i*15,h,i*15+15,13*sin((i+1)*PI/12))
 line([gold,cream,red,'#42c6b0'][i%4],6,i*15+4,h+3,i*15+8,h+13,i*15+11,h+4)
 }
})}
function harbor(){
 c.lineJoin='round'
 box(0,0,1280,800,sea)
 for(let i=0;i<2000;i++){
 let x=rand()*1280,y=rand()*800
 line(i%3?'#277888':'#549da0',1+rand()*3,x,y,x+9,y-2,x+22,y)
 }
 route(199,ink);route(190,'#816a58');route(176,'#c6b99c')
 for(let [x,y] of [[310,384],[949,380]]){
 oval(x,y,183,257,'#bdb59d')
 for(let i=-4;i<=4;i++)line('#968f80',2,x-150,y+i*44,x+147,y+i*44+6)
 }
 boat(628,103,-.23);boat(1235,382,1.34);boat(23,350,1.7);boat(775,754,.12)
 market(316,274,.13,red);market(311,475,-.14,'#307997')
 market(949,476,.21,red);market(953,255,-.19,'#259488')
 flags(226,186,.14);flags(857,370,-.14)
 for(let i=0;i<9;i++)crate(248+rand()*75,365+rand()*47)
 // Beacon and net floats
 at(371,381,-.16,()=>{
 oval(4,12,34,24,'#342d2b77')
 oval(0,0,28,24,cream,4)
 for(let i=0;i<5;i++)oval(0,-i*12,24-i*2,15,i%2?cream:red,2)
 box(-13,-76,26,24,gold,4);line(ink,3,0,-76,0,-54)
 oval(0,-78,21,8,red,3);line(ink,4,0,-85,0,-96)
 })
 for(let j=0;j<3;j++)for(let i=0;i<7;i++){
 let x=878+i*18+j*3,y=330+j*14
 oval(x,y,9,8,[red,cream,'#439386',gold][(j+i*3)%4],2)
 for(let u of [-4,4])oval(x+u,y-6,3,4,cream,1)
 }
 line(ink,5,865,368,1017,368)
 for(let i=0;i<10;i++){
 let x=555+rand()*171,y=rand()*186
 line(cream,3,x-9,y-4,x,y,x+8,y-6)
 }
 route(143,ink);route(136,red);route(126,ink);route(119,cream);route(119,red,[17,17]);route(103,ink);route(99,'#485360')
 for(let l of [-28,27]){
 c.beginPath();road.forEach((_,i)=>{let p=point(i,l+sin(i*.08)*3);c.lineTo(p.x,p.y)})
 c.strokeStyle='#303b4855';c.lineWidth=10;c.stroke()
 }
 for(let i=0;i<N;i+=12){let p=point(i,rand()*2-1);at(p.x,p.y,p.a,()=>box(-8,-2,17,4,'#edd796'))}
 for(let i=0;i<95000;i++){
 c.fillStyle=i%2?'#fff3ca28':'#04132330';c.fillRect(rand()*1280,rand()*800,rand()*3,rand()*1.8)
 }
 for(let i=0;i<10;i++)for(let j=0;j<3;j++)box(450+j*10,634+i*10,10,10,(i+j)%2?cream:ink)
 flags(380,549,-.05)
 box(384,572,163,38,red,4,6);text('CRABPORT',465,592,25,cream,3)
 for(let x=393;x<550;x+=143)line(ink,5,x,609,x,623)
 for(let x=480;x<800;x+=16){
 box(x,226+rand()*5,16,78,'#cc8b50',2)
 oval(x+7,235,2,2,ink);oval(x+7,298,2,2,ink)
 }
 box(498,241,286,50,'#85d7dd',2)
 for(let i=0;i<70;i++)at(511+rand()*260,249+rand()*34,rand(),()=>box(-7,-4,14,8,'#d0f7ed',0,2))
 for(let x=540;x<770;x+=47)line('#136477',6,x,255,x+11,266,x,277)
 for(let y of [221,309]){
 line(ink,5,525,y,748,y)
 for(let x=551;x<740;x+=22)box(x,y-8,22,15,x%4===1?cream:red,2,4)
 }
 for(let side of [-1,1])at(640,266+side*41,side===1?PI:0,()=>{
 for(let i=-5;i<5;i++){
 let h=13+Math.pow(abs(i+.5),2)*.87
 box(i*18,-h,18,h,i%2?cream:red,2,3)
 }
 line(ink,4,-96,-43,-96,6);line(ink,4,96,-43,96,6)
 line('#faf0d0',2,-95,-27,-19,-9,94,-24)
 })
 for(let x of [506,776])for(let y of [222,305])at(x,y,.3,()=>{
 box(-23,-4,44,8,'#bb7846',2);box(-9,-12,8,24,'#ecbc73',2)
 })
 for(let i=0;i<2;i++)line('#17242e99',5,470+i*20,188,479+i*19,225,510,252+i*18,551,256+i*18)
 c=screen.getContext('2d');c.lineJoin='round'
}
harbor()
function paint(){
 c.drawImage(map,0,0)
 at(cars[0].boost?sin(clock*76)*2:0,0,0,()=>{
 for(let b of boxes)if(b.ready<time){
 oval(b.x,b.y+12,17,7,'#10172788')
 at(b.x,b.y+3*sin(clock*5+b.x),-.11,()=>{
 box(-15,-16,30,33,'#ce7219',3,6);box(-15,-17,30,28,gold,2,5)
 fish(0,-3,'white');line(cream,2,-11,-10,-9,-13,-3,-13)
 })}
 hazards.forEach(drawHazard)
 for(let k of cars)drawTrail(k)
 ;[...cars].reverse().forEach(drawKart)
 })
 hud()
}
