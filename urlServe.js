import http from 'http'
import fs from 'fs/promises'

const server=http.createServer(async(req,res)=>{
    let data;
    if(req.url==='/home'){
        data='home.html'
    }
    else if(req.url==='/about'){
        data='about.html'
    }
    else if(req.url==='/help'){
        data='help.html'
    }
    else{
        res.statusCode=404;
        res.end('page not found')
    }

    const data3=await fs.readFile(data,'utf-8');
    res.writeHead(200,{"content-type":'text/html'})
    res.end(data3)
})

server.listen(3000)