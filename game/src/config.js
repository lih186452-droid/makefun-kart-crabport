export const names = ['CHILLI','COBALT','GINGER','MINT','PLUM','PEACH']
export const colors = ['#ff4025','#287cff','#ffbb18','#29e8a0','#ac64ff','#ff80ad']
export const ink = '#152331'
export const cream = '#fff1c4'
export const gold = '#ffcf32'
export const tau = Math.PI * 2
export const clamp = (x,a,b) => Math.max(a,Math.min(x,b))
export const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y)
export function randomizer(seed=88) {
  return () => (seed = seed * 16807 % 2147483647) / 2147483647
}
