let ctx
let muted = false
export function wake(){
  ctx ??= new AudioContext()
  if(ctx.state==='suspended') ctx.resume()
}
export function mute(){
  muted = !muted
}
export function sound(event){
  if(!ctx || muted) return
  const tunes = {pickup:[640,960],boost:[170,360,720],hit:[132,76],
    tick:[440],go:[880],finish:[523,659,784,1046]}
  tunes[event].forEach((hz,i)=>{
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime+i*.09
    osc.type = 'triangle'
    osc.frequency.value = hz
    gain.gain.setValueAtTime(.17,t)
    gain.gain.exponentialRampToValueAtTime(.001,t+.24)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t+.25)
  })
}
