const http = require('http')
const fs = require('node:fs')

const server = http.createServer( (req, res) => {
    res.writeHead(200, {'content-type' : 'text/html'})
    
    fs.readFile ( './index.html', (err, data) => {
        if (err){
            return
        }
        else{
            res.end(data)
        }
    })
})

const PORT = 3000
const hostname = '127.0.0.1'

server.listen(PORT, hostname, () => {
    console.log(`server is running on ${hostname}:${PORT}\n`)
})