const keys={}
function start(){
 audio??=new AudioContext();audio.resume()
 if(phase==='menu'||phase==='finish'){reset();phase='count';beep(340)}
}
onkeydown=e=>{
 keys[e.code]=true
 if(e.repeat)return
 if(e.code==='Enter')start()
 if(e.code==='KeyM')mute=!mute
 if(e.code==='KeyE'&&phase==='race')use(cars[0])
 if(e.code==='KeyR'){phase='menu';start()}
}
onkeyup=e=>keys[e.code]=false
onblur=()=>Object.keys(keys).forEach(k=>keys[k]=false)
document.querySelector('canvas').onclick=start
