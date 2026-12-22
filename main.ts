import {cp,mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {buildDossier} from './vendor/makefun-game.ts'

const root = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const caps = {
  text_max_bytes:163840,
  screenshots:{max:4,max_bytes:262144},
  game_max_files:993,
  game_max_bytes:50331648,
  game_path_max_bytes:1000
}
await mkdir(root,{recursive:true})
for(const dir of ['game','screenshots']){
  await cp(dir,join(root,dir),{recursive:true})
}
const dossier = await buildDossier(root,caps)
await writeFile(join(root,'dossier.json'),dossier)
console.log('Built',root,dossier.length,'bytes')
