import type { ServerResponse, IncomingMessage } from "node:http";
import type { Book } from "../types/book.js";
import { getData } from "./getData.js";
import { sendResponse } from "./sendResponse.js";
import { getDataByQueryParams } from "./getDataByParams.js";
import { parseJSONBody } from "./parseJSONBody.js";
import { addNewBooks } from "./addNewBook.js";
import { isCreateBook } from "./isCreateBook.js";
import { InvalidJSONError } from "./parseJSONBody.js";

export async function getBooks(
  res: ServerResponse,
  srcDirPath: string,
  queryObj: Partial<Record<keyof Book, string>>,
): Promise<void> {
  try {
    const books = await getData(srcDirPath);
    const responseData =
      Object.keys(queryObj).length === 0
        ? books
        : getDataByQueryParams(books, queryObj);
    sendResponse(
      200,
      res,
      JSON.stringify(responseData, null, 2),
      "application/json",
    );
  } catch (err) {
    console.error(err);
    sendResponse(
      500,
      res,
      JSON.stringify({ message: "Internal Server Error" }),
      "application/json",
    );
  }
}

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
