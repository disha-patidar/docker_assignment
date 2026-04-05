const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello Disha! Docker is working.");
});

server.listen(3000, () => {
  console.log("Server running on port 3001");
});
