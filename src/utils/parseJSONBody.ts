import type { IncomingMessage } from "node:http";

export class InvalidJSONError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidJSONError";
  }
}

export async function parseJSONBody(
  request: IncomingMessage,
): Promise<unknown> {
  let rawBody = "";
  for await (const chunk of request) {
    rawBody += chunk.toString();
  }
  try {
    return JSON.parse(rawBody);
  } catch (err) {
    throw new InvalidJSONError(
      `Invalid JSON format: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}
