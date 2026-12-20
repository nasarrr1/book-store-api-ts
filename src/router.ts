import type { IncomingMessage, ServerResponse } from "node:http";
import { getBooks } from "./utils/handleRequest.js";

export async function handleResponse(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  const __dirname = import.meta.dirname;

  const urlObj = new URL(req.url ?? "/", `http://${req.headers.host}`);
  const queryObj = Object.fromEntries(urlObj.searchParams);

  if (urlObj.pathname === "/api/books") {
    if (req.method === "GET") {
      await getBooks(res, __dirname, queryObj);
    }
  }
}
