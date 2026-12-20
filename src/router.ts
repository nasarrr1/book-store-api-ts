import type { IncomingMessage, ServerResponse } from "node:http";
import { getBooks } from "./handlers/getBooks.js";
import { getBookById } from "./handlers/getBookById.js";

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
  } else if (urlObj.pathname.startsWith("/api/books/")) {
    const id = urlObj.pathname.split("/").pop();
    if (req.method === "GET") {
      await getBookById(res, __dirname, id);
    }
    // else if (req.method === "DELETE") {
    //   await deleteBook(res, id, __dirname);
    // }
  }
}
