let ctx
let mute = false
export function unlock() {
  ctx ??= new AudioContext()
  if(ctx.state==='suspended') ctx.resume()
}
export function toggle() {
  mute = !mute
}
export function sound(event) {
  if(!ctx || mute) return
  const notes = {
    pickup:[659,988],boost:[180,360,720],hit:[147,73],
    count:[440],go:[880],finish:[523,659,784,1047]
  }
  notes[event].forEach((hz,i)=>{
    const at = ctx.currentTime+i*.105
    const tone = ctx.createOscillator()
    const gain = ctx.createGain()
    tone.type = 'triangle'
    tone.frequency.value = hz
    gain.gain.setValueAtTime(.19,at)
    gain.gain.exponentialRampToValueAtTime(.001,at+.25)
    tone.connect(gain).connect(ctx.destination)
    tone.start(at)
    tone.stop(at+.26)
  })
}
