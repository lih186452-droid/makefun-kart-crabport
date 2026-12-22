const fs = require('node:fs/promises')
const path = require('node:path')
const tools = path.resolve(__dirname,'../../tools')
const {chromium} = require(require.resolve('playwright',{paths:[tools]}))
const shots = require('./shots.json')

async function capture() {
  const browser = await chromium.launch({
    args:['--single-process','--no-zygote','--disable-gpu']
  })
  try {
    const page = await browser.newPage({viewport:{width:1280,height:800},offline:true})
    const errors = []
    page.on('pageerror',error=>errors.push(error))
    await page.route('**/*',async route=>{
      const url = new URL(route.request().url())
      if(url.origin!=='http://crabport.local') return route.abort()
      const file = path.join(__dirname,'game',url.pathname)
      await route.fulfill({path:file})
    })
    await fs.mkdir('screenshots',{recursive:true})
    for(const [scene,file] of Object.entries(shots)) {
      await page.goto('http://crabport.local/index.html?shot='+scene)
      await page.evaluate(()=>document.fonts.ready.then(()=>true))
      if(errors.length) throw errors[0]
      let bytes
      for(let quality=94;quality>=2;quality-=4) {
        bytes = await page.screenshot({type:'jpeg',quality})
        if(bytes.length<262144) break
      }
      if(bytes.length>=262144) throw Error(file+' exceeds budget')
      await fs.writeFile(path.join('screenshots',file),bytes)
      console.log(file,bytes.length)
    }
  } finally {
    await browser.close()
  }
}
capture().catch(error=>{
  console.error(error)
  process.exitCode = 1
})
