import type { ServerResponse } from "node:http";

export function sendResponse(
  resStatusCode: number,
  res: ServerResponse,
  content: string,
  contentType: string,
): void {
  res.statusCode = resStatusCode;
  res.setHeader("Content-Type", contentType);
  res.end(content);
}
