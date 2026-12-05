const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("Just in case!");
});

const port = 3000;
const hostname = "localhost";

server.listen(port, hostname, () => {
  console.log("server is runnig on 'localhost:3000'");
});
