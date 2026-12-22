const path = require('node:path')
const fs = require('node:fs/promises')
const shots = require('./shots.json')
const tools = path.resolve(__dirname,'../../tools')
const {chromium} = require(require.resolve('playwright',{paths:[tools,__dirname]}))

async function capture(){
  const browser = await chromium.launch({
    args:['--single-process','--no-zygote','--disable-gpu']
  })
  try{
    const page = await browser.newPage({offline:true,viewport:{width:1280,height:800}})
    const errors = []
    page.on('pageerror',error=>errors.push(error))
    await page.route('**/*',route=>{
      const url = new URL(route.request().url())
      if(url.hostname!=='crab.test') return route.abort()
      const file = url.pathname==='/'?'/index.html':url.pathname
      if(!/^\/(index\.html|src\/[a-z]+\.js)$/.test(file)) return route.abort()
      return route.fulfill({path:path.join(__dirname,'game',file)})
    })
    for(const [shot,name] of Object.entries(shots)){
      await page.goto('http://crab.test/?shot='+shot)
      await page.evaluate(()=>document.fonts.ready.then(()=>true))
      if(errors.length) throw errors[0]
      let bytes
      for(let quality=95;quality>=5;quality-=3){
        bytes = await page.screenshot({type:'jpeg',quality})
        if(bytes.length<262144) break
      }
      if(errors.length) throw errors[0]
      if(bytes.length>=262144) throw Error(name+' exceeds 256 KiB')
      await fs.writeFile(path.join(__dirname,'screenshots',name),bytes)
      console.log(name,bytes.length,'bytes')
    }
  }finally{
    await browser.close()
  }
}
capture().catch(error=>{
  console.error(error)
  process.exitCode = 1
})
