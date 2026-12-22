export const names = ['CHILLI','COBALT','GINGER','MINT','PLUM','PEACH']
export const colors = ['#ff3925','#167aff','#ffb800','#18e8ac','#ad66ff','#ff79aa']
export const ink = '#171f29'
export const cream = '#fff1c4'
export const tau = 2*Math.PI
export const clamp = (x,a,b)=>Math.max(a,Math.min(x,b))
export const angle = x=>Math.atan2(Math.sin(x),Math.cos(x))
export const distance = (a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export function seeded(seed){
  return ()=>{
    seed = Math.imul(seed,1664525)+1013904223 | 0
    return (seed>>>0)/4294967296
  }
}
