const labels=['FISHING NET','PUFFER','SODA','OCTOPUS']
function drawItem(pos,r){return r<(pos>3?.4:.08)?3:Math.floor((r-(pos>3?.4:.08))/(pos>3?.6:.92)*3)}
function hit(k){
 if(k.spin||k.safe)return
 k.spin=.9;k.v*=.42;k.boost=k.charge=0;beep(87)
}
function rotation(k){return k.spin?T*(1-k.spin/.9):0}
function use(k){
 if(k.item==null||k.spin)return
 let type=k.item;k.item=null;beep(430)
 if(type<2)hazards.push({...pickPose(k),owner:k,type,t:0,x:k.x+(type?32:-40)*cos(k.a),y:k.y+(type?32:-40)*sin(k.a)})
 else{
 k.dir=k.a;k.boost=type===2?1.05:1.3
 if(type===3){let list=rank(),b=list[list.indexOf(k)-1];if(b){b.slow=1;k.link=b}}
 }}
function updateItems(dt){
 for(let h of hazards){
 h.t+=dt
 if(h.type){h.x+=365*dt*cos(h.a);h.y+=365*dt*sin(h.a)
 let p=road[nearest(h)]
 if(distance(h,p)>50&&!bridge(h))h.a=2*atan2(h.y-p.y,h.x-p.x)+PI-h.a}
 for(let k of cars)if(h.owner!==k&&h.t>(h.type?.09:.45)&&distance(k,h)<31&&!k.safe&&!k.spin){hit(k);h.t=10;break}
 }
 hazards=hazards.filter(h=>h.t<(h.type?3:8))
 for(let b of boxes)if(time>b.ready)for(let k of cars)if(k.item==null&&!k.roll&&distance(k,b)<31){
 k.roll=.48;b.ready=time+3;beep(910);break}
}
