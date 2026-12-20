import http from "node:http";

const PORT = 8000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ message: "hello from typescript" }));
});

server.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
