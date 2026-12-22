export function controls(canvas,start,wake,mute){
  const keys = new Set()
  let fire = false
  window.onkeydown = e=>{
    if(e.repeat) return
    wake()
    keys.add(e.code)
    if(e.code==='Enter') start()
    if(e.code==='KeyM') mute()
    if(e.code==='KeyE') fire = true
    if(e.code==='Space' || e.code.startsWith('Arrow')) e.preventDefault()
  }
  window.onkeyup = e=>keys.delete(e.code)
  window.onblur = ()=>keys.clear()
  canvas.onclick = ()=>{
    wake()
    start()
  }
  const held = (...codes)=>codes.some(k=>keys.has(k))
  return ()=>{
    const use = fire
    fire = false
    return {use,drift:held('Space','ShiftLeft','ShiftRight'),
      steer:held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),
      power:held('KeyW','ArrowUp')-held('KeyS','ArrowDown')}
  }
}
