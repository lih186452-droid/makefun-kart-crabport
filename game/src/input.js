export function controls(start,audio) {
  const held = new Set()
  let fire = false
  function begin() {
    audio.unlock()
    start()
  }
  window.addEventListener('pointerdown',begin)
  window.addEventListener('blur',()=>held.clear())
  window.addEventListener('keydown',e=>{
    if(e.repeat) return
    audio.unlock()
    held.add(e.code)
    if(e.code==='Enter') begin()
    if(e.code==='KeyE') fire = true
    if(e.code==='KeyM') audio.toggle()
  })
  window.addEventListener('keyup',e=>held.delete(e.code))
  const down = (...codes)=>codes.some(k=>held.has(k))
  return ()=>{
    const turn = Number(down('ArrowRight','KeyD'))-Number(down('ArrowLeft','KeyA'))
    const key = {
      turn,fire,gas:down('ArrowUp','KeyW'),brake:down('ArrowDown','KeyS'),
      drift:down('Space','ShiftLeft','ShiftRight')
    }
    fire = false
    return key
  }
}
