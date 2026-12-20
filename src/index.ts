import http from "node:http";
import { handleResponse } from "./router.js";

const PORT = 8000;

const server = http.createServer((req, res) => {
  void handleResponse(req, res);
});

server.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
