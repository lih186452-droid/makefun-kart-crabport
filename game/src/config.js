const {sin,cos,atan2,hypot,PI,min,max,abs}=Math,T=2*PI
const colors=['#ff3422','#218aff','#ffbb09','#25ed97','#a769ff','#ff66af'],names=['CHILLI','COBALT','GINGER','MINT','PLUM','PEACH']
const distance=(a,b)=>hypot(a.x-b.x,a.y-b.y),wrap=a=>atan2(sin(a),cos(a))
let cars,boxes,hazards,time,phase,clock=0
function rank(){return [...cars].sort((a,b)=>b.s-a.s)}
