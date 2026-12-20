import type { IncomingMessage, ServerResponse } from "node:http";
import { parseJSONBody } from "../utils/parseJSONBody.js";
import { addNewBooks } from "../utils/addNewBook.js";
import { isCreateBook } from "../utils/isCreateBook.js";
import { InvalidJSONError } from "../utils/parseJSONBody.js";
import { sendResponse } from "../utils/sendResponse.js";

export async function createBook(
  req: IncomingMessage,
  res: ServerResponse,
  srcDirPath: string,
): Promise<void> {
  try {
    const newBook = await parseJSONBody(req);
    const validBook = isCreateBook(newBook);
    if (validBook) {
      const newAddedBook = await addNewBooks(newBook, srcDirPath);
      sendResponse(201, res, JSON.stringify(newAddedBook), "application/json");
    } else {
      sendResponse(
        400,
        res,
        JSON.stringify({ message: "the book format is not valid" }),
        "application/json",
      );
    }
  } catch (err) {
    if (err instanceof InvalidJSONError) {
      sendResponse(
        400,
        res,
        JSON.stringify({ message: "Invalid JSON format" }),
        "application/json",
      );
      return;
    }

    console.error(err);
    sendResponse(
      500,
      res,
      JSON.stringify({ message: "Internal Server Error" }),
      "application/json",
    );
  }
}
