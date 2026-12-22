const {chromium}=require(require.resolve('playwright',{paths:['../tools','../../tools']}))
const url=require('node:url').pathToFileURL(process.cwd()+'/game/index.html').href
;(async()=>{
 const browser=await chromium.launch({args:['--single-process','--no-zygote','--disable-gpu']})
 try{
 const p=await browser.newPage({viewport:{width:1280,height:800},offline:true})
 let errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 for(let [shot,file] of Object.entries(require('./shots.json'))){
 await p.goto(url+'?shot='+shot)
 for(let quality=94;quality;quality--){
 let data=await p.screenshot({type:'jpeg',quality})
 if(data.length<262144){require('fs').writeFileSync('screenshots/'+file,data);console.log(file,data.length);break}
 }}
 await p.goto(url)
 await p.waitForFunction("phase==='menu'")
 await p.keyboard.press('Enter')
 await p.waitForFunction("phase==='count'")
 await p.waitForFunction("phase==='race'")
 await p.keyboard.down('ArrowUp');await p.waitForTimeout(2500)
 console.log(await p.evaluate(()=>[phase,time,cars[0].s]))
 if(!await p.evaluate(()=>cars[0].s>0)||errors.length)throw Error(errors.join()||'no movement')
 }finally{await browser.close()}
})()
