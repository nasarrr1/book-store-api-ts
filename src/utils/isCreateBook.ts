import type { CreateBook } from "../types/book.js";

export function isCreateBook(value: unknown): value is CreateBook {
  if (!(typeof value === "object" && value !== null && !Array.isArray(value))) {
    return false;
  }

  if (!("title" in value && "author" in value && "genre" in value)) {
    return false;
  }

  if (
    !Object.values(value).every(
      (value) => typeof value === "string" && value.trim() !== "",
    )
  ) {
    return false;
  }

  return true;
}
