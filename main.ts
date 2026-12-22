import {mkdirSync,cpSync,writeFileSync} from 'node:fs'
import {buildDossier} from './vendor/makefun-game.ts'
const out=process.env.MAKEFUN_OUTPUT_DIR||'/output'
mkdirSync(out,{recursive:true})
for(const folder of ['game','screenshots'])cpSync(folder,out+'/'+folder,{recursive:true})
writeFileSync(out+'/dossier.json',buildDossier(out,{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144}}))
