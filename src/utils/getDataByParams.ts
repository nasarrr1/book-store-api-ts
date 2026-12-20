import type { Book } from "../types/book.js";

export function getDataByQueryParams(
  books: Book[],
  queryObj: Partial<Record<keyof Book, string>>,
): Book[] {
  const entries = Object.entries(queryObj) as [keyof Book, string][];

  return books.filter((book) =>
    entries.every(([key, value]) =>
      book[key].toLowerCase().includes(value.toLowerCase()),
    ),
  );
}
