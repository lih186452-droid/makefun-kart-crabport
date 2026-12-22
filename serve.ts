import {createServer} from 'node:http'
import {readFile} from 'node:fs'
createServer((req,res)=>{
 const path=req.url!.split('?')[0]
 if(!/^\/(index\.html|src\/\w+\.js)?$/.test(path)){res.writeHead(404).end();return}
 readFile('game'+(path==='/'?'/index.html':path),(err,data)=>{
 res.writeHead(err?404:200,{'Content-Type':path.endsWith('.js')?'text/javascript':'text/html;charset=utf-8'}).end(data)
 })
}).listen(8080,'127.0.0.1')
