import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const ctx=vm.createContext({console,performance,URLSearchParams,location:{search:''},requestAnimationFrame(){},document:{querySelector:()=>({})},AudioContext:class{resume(){}}})
const run=code=>vm.runInContext(code,ctx)
for(const name of ['config','track','physics','items','ai','input','main'])run(readFileSync('game/src/'+name+'.js','utf8'))
let pass=0,fail=0
function check(name,code){
 try{if(!run(code))throw Error('false');pass++;console.log('PASS',name)}
 catch(e){fail++;console.error('FAIL',name,e.message)}
}
run('let audio;function beep(){};Math.random=()=>.5')
check('closed spline','distance(spline(0),spline(18))===0&&distance(road[0],road.at(-1))<4')
check('forward and reverse seam','progress(N-2,2)===N+2&&progress(2,N-2)===-2&&lap(N)===2&&lap(-1)===1')
check('drift levels','[.49,.5,1.19,1.2].map(tier).join()==="0,1,1,2"')
check('drift release','let p=cars[0];p.v=180;for(let i=0;i<130;i++)drive(p,.01,1,1,true);drive(p,.01,1,0,false);p.boost>.9&&p.v>300')
check('ice','Object.assign(p,{x:655,y:266,boost:0});drive(p,.01,1,0,false);let v=p.v;p.boost=1;drive(p,.01,1,0,false);v===92&&p.v===343')
check('octopus catchup','[1,6].map(n=>Array.from({length:100},(_,i)=>drawItem(n,i/100)).filter(x=>x===3).length).join()==="8,40"')
check('single spin and immunity','reset();p=cars[0];hit(p);p.spin=.45;hit(p);let half=rotation(p);p.spin=.0001;let full=rotation(p);phase="race";time=1;tick(.01);hit(p);half===PI&&abs(full-T)<.001&&!p.spin&&p.safe===2')
check('menu enter countdown drive','reset();onkeydown({code:"Enter"});let counting=phase==="count";for(let i=0;i<301;i++)tick(.01);onkeydown({code:"ArrowUp"});for(let i=0;i<250;i++)tick(.01);counting&&phase==="race"&&cars[0].s>0')
check('AI finishes','for(let i=0;i<9500&&phase!=="finish";i++)tick(.01);console.log(time,cars.map(k=>Math.round(k.s/N*100)));phase==="finish"')
check('player wins','reset();phase="race";cars[0].s=N*3-1;Object.assign(cars[0],point(1));tick(.01);phase==="finish"&&rank()[0].id===0')
// Exercise every script in HTML order even on hosts without a display.
const noop=()=>{}
const surface=new Proxy({},{get:(obj,key)=>obj[key]??noop})
const canvas={cloneNode:()=>canvas,getContext:()=>surface}
class AudioStub {
 resume(){}
 createOscillator(){return {frequency:{},connect:noop,start:noop,stop:noop}}
 createGain(){return {gain:{exponentialRampToValueAtTime:noop},connect:noop}}
}
let nextFrame
const page=vm.createContext({performance:{now:()=>0},URLSearchParams,location:{search:''},
 document:{querySelector:()=>canvas},AudioContext:AudioStub,requestAnimationFrame:f=>nextFrame=f})
for(const file of readFileSync('game/index.html','utf8').match(/src\/\w+\.js/g))
 vm.runInContext(readFileSync('game/'+file,'utf8'),page)
nextFrame(0)
page.onkeydown({code:'Enter'})
for(let i=1;i<=390;i++){
 if(i===185)page.onkeydown({code:'KeyW'})
 if(i===278)page.onkeydown({code:'KeyD'})
 if(i===296)page.onkeyup({code:'KeyD'})
 nextFrame(i*1000/60)
}
console.log(vm.runInContext("[phase,time,cars[0].s]",page))
ctx.smoke=vm.runInContext("phase==='race'&&time>3&&cars[0].s>0",page)
check('full scripts with mock canvas and audio','smoke')
console.log(pass,'PASS',fail,'FAIL')
process.exitCode=fail?1:0
