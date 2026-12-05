import http from 'http';

const port = 3000;

const server = http.createServer((req, res) => {

    if (req.url === '/home' && req.method === 'GET') {
        res.writeHead(200, { "content-type": "plain/text" });
        res.write("welcome to home page");
        res.end();
    }

    else if (req.url === '/about' && req.method === 'GET') {
        res.writeHead(200, { "content-type": "plain/text" });
        res.write("welcome to about page");
        res.end();
    }

    else if (req.url === '/cart' && req.method === 'GET') {
        res.writeHead(200, { "content-type": "plain/text" });
        res.write("welcome to cart page");
        res.end();
    }

    else {
        res.writeHead(404, { "content-type": "text/plain" });
        res.write("Page Not Found");
        res.end();
    }

});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});