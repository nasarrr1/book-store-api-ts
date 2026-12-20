import fs from "node:fs/promises";
import path from "node:path";
import type { Book } from "../types/book.js";

export async function getData(srcPath: string): Promise<Book[]> {
  const dataPath = path.join(srcPath, "data", "data.json");
  try {
    const data = await fs.readFile(dataPath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    throw new Error(
      `Failed to get data: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}
