import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'

createServer(async(req,res)=>{
  const path = new URL(req.url||'/','http://localhost').pathname
  const file = path==='/'?'/index.html':path
  try{
    if(!/^\/(index\.html|src\/[a-z]+\.js)$/.test(file)) throw Error()
    const body = await readFile('game'+file)
    res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':'text/html; charset=utf-8')
    res.end(body)
  }catch{
    res.writeHead(404)
    res.end()
  }
}).listen(8080,()=>console.log('http://localhost:8080'))
