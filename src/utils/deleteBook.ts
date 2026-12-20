import path from "node:path";
import fs from "node:fs/promises";
import type { Book } from "../types/book.js";
import { getData } from "./getData.js";

export async function deleteBook(
  bookId: string,
  srcDirPath: string,
): Promise<Book> {
  const books = await getData(srcDirPath);

  const bookIndex = books.findIndex((book) => book.id === bookId);

  if (bookIndex === -1) {
    throw new Error("Book not found");
  }

  const deletedBook = books.splice(bookIndex, 1)[0]!;

  const filePath = path.join(srcDirPath, "data", "data.json");

  await fs.writeFile(filePath, JSON.stringify(books, null, 2), "utf8");

  return deletedBook;
}
