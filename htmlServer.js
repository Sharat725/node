import http from 'http'
const port=3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {'content-type':'text/html'});
    res.end(`<h1>Welcome to Node.js</h1>
            <p>This is my first HTTP server.</p>`);
})

server.listen(port,()=>{
    console.log(`server running at http://localhost:${port}/`);
    
})