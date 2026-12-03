const http = require('http')
const fs = require('node:fs')
const url = require('url')

const server = http.createServer( (req, res) => {
    res.writeHead(200, {'content-type' : 'text/html'})
    
    let html;
    const parsedurl = url.parse(req.url)
    if (parsedurl.pathname === '/contact'){
        html = './contact.html'
    }
    else{
        html = './index.html'
    }
    fs.readFile (html, (err, data) => {
        if (err) {
            return
        } else {
            res.end(data)
        }
    })
})

const PORT = 3000
const hostname = '127.0.0.1'

server.listen(PORT, hostname, () => {
    console.log(`server is running on ${hostname}:${PORT}\n`)
})