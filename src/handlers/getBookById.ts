import type { ServerResponse } from "node:http";
import { getData } from "../utils/getData.js";
import { sendResponse } from "../utils/sendResponse.js";

export async function getBookById(
  res: ServerResponse,
  srcDirPath: string,
  id: string | undefined,
): Promise<void> {
  try {
    const books = await getData(srcDirPath);
    if (!id) {
      sendResponse(
        400,
        res,
        JSON.stringify({ message: "Book ID is required" }),
        "application/json",
      );
      return;
    }
    const bookId = decodeURIComponent(id).toLowerCase();

    const foundBook = books.find((book) => book.id.toLowerCase() === bookId);
    if (!foundBook) {
      sendResponse(
        404,
        res,
        JSON.stringify({ message: "Book not found" }),
        "application/json",
      );
      return;
    }
    sendResponse(
      200,
      res,
      JSON.stringify(foundBook, null, 2),
      "application/json",
    );
  } catch (err) {
    console.error("Failed to retrieve book:", err);

    sendResponse(
      500,
      res,
      JSON.stringify({ message: "Internal Server Error" }),
      "application/json",
    );
  }
}
