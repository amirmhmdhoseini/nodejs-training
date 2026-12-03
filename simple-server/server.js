const { generateResponse } = require('./response')
const http = require('node:http')

const server = http.createServer( (req, res) => {
    res.writeHead(200, {'content-type' : 'text/plain'})
    res.end(generateResponse())
})

const PORT = 3000
const hostname = 'localhost'

server.listen(PORT, hostname, () => {
    console.log('server is runnig on "localhost:3000"')
})