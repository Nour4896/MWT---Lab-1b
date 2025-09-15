const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    console.log(req.url);
    console.log(req.method);
    
    if (req.url === '/') {
        fs.readFile('./index.html', (error, data) => {
            if (error) {
                res.statusCode = 500;
                res.end('Error Loading Page');
            } else {
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }
        })
    } else if (req.url === '/about') {
        fs.readFile('./about.html', (error, data) => {
            if (error) {
                res.statusCode = 500;
                res.end('Error Loading Page');
            } else {
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }
        })  
    } else if (req.url === '/contact') {
        fs.readFile('./contact.html', (error, data) => {
            if (error) {
                res.statusCode = 500;
                res.end('Error Loading Page');
            } else {
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }
        })
    } else {
        res.statusCode = 404;
        res.end('Page Not Found')
    }
})
server.listen(3000, () => console.log('Server Is Now Running'))