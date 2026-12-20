import type { ServerResponse } from "node:http";
import { deleteBook } from "../utils/deleteBook.js";
import { sendResponse } from "../utils/sendResponse.js";

export async function handleDeleteBook(
  res: ServerResponse,
  srcDirPath: string,
  id: string | undefined,
): Promise<void> {
  if (!id) {
    sendResponse(
      400,
      res,
      JSON.stringify({ message: "Book ID is required" }),
      "application/json",
    );
    return;
  }

  try {
    const deletedBook = await deleteBook(id, srcDirPath);

    sendResponse(200, res, JSON.stringify(deletedBook), "application/json");
  } catch (err) {
    if (err instanceof Error && err.message === "Book not found") {
      sendResponse(
        404,
        res,
        JSON.stringify({ message: "Book not found" }),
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
