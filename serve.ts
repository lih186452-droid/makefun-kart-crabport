import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'

createServer(async (req,res)=>{
  const url = new URL(req.url || '/', 'http://localhost')
  const file = url.pathname==='/' ? '/index.html' : url.pathname
  if(!/^\/(index\.html|src\/[a-z]+\.js)$/.test(file)) {
    res.writeHead(404).end()
    return
  }
  try {
    const data = await readFile('game'+file)
    const mime = file.endsWith('.js') ? 'text/javascript' : 'text/html'
    res.writeHead(200,{'Content-Type':mime+'; charset=utf-8'})
    res.end(data)
  } catch {
    res.writeHead(404).end()
  }
}).listen(8080,'127.0.0.1',()=>console.log('http://127.0.0.1:8080'))
