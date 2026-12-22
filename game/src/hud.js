function panel(x,y,w,h){
 box(x+4,y+6,w,h,'#091c27aa',0,13)
 box(x,y,w,h,ink,3,13);box(x+5,y+5,w-10,h-10,cream,0,10)
 box(x+8,y+8,w-16,h-16,ink,0,8)
}
function hud(){
 let k=cars[0],list=rank(),stamp=max(0,time).toFixed(2)+' s'
 panel(14,13,161,82);text('POS',54,55,21,gold);text(list.indexOf(k)+1,103,56,54);text('/6',142,62,23)
 panel(1101,13,165,87);text('LAP',1146,44,21,gold);text(lap(k.s)+' / 3',1215,43,29);text(stamp,1183,76,18)
 panel(14,677,175,110)
 at(17,678,0,()=>{
 route(26,'#94a8a8')
 for(let b of [...cars].reverse())oval(b.x,b.y,b.id?39:57,b.id?39:57,colors[b.id],12)
 },.132)
 panel(1048,691,218,96)
 const finished=phase==='finish'
 if(!finished)at(1084,751,0,()=>{if(k.item!=null||k.roll)icon(k.roll?Math.floor(clock*12)%4:k.item);else text('?',0,0,32)})
 text(Math.round(abs(k.v)*.42)+' KM/H',1162,717,22,gold)
 text(finished?'EMPTY':k.roll?'...':labels[k.item]||'EMPTY',finished?1157:1174,751,17)
 if(phase==='count'||phase==='race'&&time<.7)text(time<0?Math.ceil(-time):'GO!',640,370,88,gold,12)
 if(phase==='race'||phase==='count')return
 box(0,0,1280,800,'#061d3066')
 let win=finished
 panel(340,110,600,570)
 flags(361,124,-.04);flags(737,117,.04)
 if(!win){
 at(640,192,0,()=>crab(red),2)
 text('CRABPORT',640,286,90,gold)
 text('G R A N D   P R I X',640,351,38)
 text('3 LAPS   /   6 RACERS   /   ONE LAST BOAT',640,412,20,gold)
 text('WASD or arrows to drive    •    S to brake / reverse',640,465,20)
 text('Hold SHIFT / SPACE in turns, release to boost',640,506,21)
 text('E  use item      M  mute      R  restart',640,546,19)
 }else{
 text('FINAL CATCH',640,177,55,gold)
 for(let i of [1,0,2]){
 let x=[640,475,805][i],y=291+i*29
 at(x,y-25,0,()=>crab(colors[list[i].id]),1.95)
 box(x-76,y,152,393-y,[gold,'#acc1c8','#dc905d'][i],3)
 text(i+1,x,y+24,35,ink)
 }
 list.forEach((b,i)=>text((i+1)+'   '+names[b.id]+(b.id?'':'  (YOU)'),i<3?500:772,431+i%3*39,22,colors[b.id]))
 text('RACE TIME    '+stamp,640,558,22)
 }
 box(456,592,368,58,red,3,12);text((win?'RESTART':'START')+'    [ ENTER ]',640,622,28)
}
