const knots=[[465,684],[235,662],[108,530],[165,363],[115,205],[267,105],[453,144],[535,365],[643,449],[750,365],[821,133],[1025,104],[1166,220],[1090,389],[1170,550],[1018,661],[856,625],[686,591]]
function spline(i){
 const j=Math.floor(i),u=i-j
 const [x,y]=[0,1].map(k=>{
 let [a,b,c,d]=[-1,0,1,2].map(h=>knots[(j+h+18)%18][k])
 return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*b-a-3*c+d)))})
 return {x,y}
}
const road=[]
for(let i=0;i<18000;i++){
 let p=spline(i/1000)
 if(!road.length||distance(p,road.at(-1))>=3)road.push(p)
}
const N=road.length,mod=i=>(Math.round(i)%N+N)%N
function point(i,l=0){
 let p=road[mod(i)],q=road[mod(i+2)],a=atan2(q.y-p.y,q.x-p.x)
 return {x:p.x-l*sin(a),y:p.y+l*cos(a),a}
}
function nearest(k){
 let best=Infinity,n
 road.forEach((p,i)=>{let d=(p.x-k.x)**2+(p.y-k.y)**2;if(d<best){best=d;n=i}})
 return n
}
const entry=nearest({x:500,y:266}),end=nearest({x:785,y:266})
function bridge(k){return k.x>490&&k.x<795&&abs(k.y-266)<37}
function progress(s,n){let d=mod(n-s);return s+(d>N/2?d-N:d)}
function lap(s){return max(1,min(3,1+Math.floor(s/N)))}
