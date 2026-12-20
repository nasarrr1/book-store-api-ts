import type { ServerResponse } from "node:http";
import type { Book } from "../types/book.js";
import { getData } from "../utils/getData.js";
import { sendResponse } from "../utils/sendResponse.js";
import { getDataByQueryParams } from "../utils/getDataByParams.js";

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
