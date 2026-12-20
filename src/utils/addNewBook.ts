import path from "node:path";
import fs from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { getData } from "./getData.js";
import type { Book, CreateBook } from "../types/book.js";

export async function addNewBooks(
  newBooks: CreateBook,
  srcDirPath: string,
): Promise<Book> {
  try {
    const data = await getData(srcDirPath);
    const newBook: Book = {
      ...newBooks,
      id: randomUUID(),
    };
    data.push(newBook);

    const filePath = path.join(srcDirPath, "data", "data.json");
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
    return newBook;
  } catch (err) {
    throw new Error(
      `Adding Failed: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}
