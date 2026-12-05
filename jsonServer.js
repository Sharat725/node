import http from 'http'
const port=3000;

const server = http.createServer((req, res) => {
    let obj={
        name:"abc",
        place:"hubli"
    }

    res.writeHead(200, {'content-type':'application/json'});
    res.end(JSON.stringify(obj));
})

server.listen(port,()=>{
    console.log(`server running at http://localhost:${port}/`);
    
})