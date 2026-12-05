import http from 'http'
import fs from 'fs/promises'
const port=3000;

const server=http.createServer(async(req,res)=>{
    const data=await fs.readFile('index.html','utf-8')
    res.writeHead(200,{"content-type":'html/plain'})
    res.end(data)
})

server.listen(port,()=>{
    console.log(`server is running in ${port}`);
    
})