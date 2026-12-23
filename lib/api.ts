import type { ChatResponse } from "@/types/chat";
import { getSessionId } from "./session";

export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"
).replace(/\/$/, "");

// The local model can take up to a minute, so wait a while before giving up.
const TIMEOUT_MS = 120_000;

export class ApiError extends Error {}

export async function askQuestion(
  question: string,
  signal?: AbortSignal,
): Promise<ChatResponse> {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIMEOUT_MS);
  signal?.addEventListener("abort", () => controller.abort());

  try {
    let res: Response;
    try {
      res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Session-Id": getSessionId(),
        },
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });
    } catch (err) {
      if (signal?.aborted) throw err; // cancelled on purpose, the caller ignores it
      if (timedOut) {
        throw new ApiError("That took too long. Please try again in a moment.");
      }
      throw new ApiError(
        "Can't reach the server. Check your connection and try again.",
      );
    }

    if (!res.ok) {
      if (res.status === 429) {
        throw new ApiError("Too many questions at once. Please wait a moment and try again.");
      }
      let message = "Something went wrong. Please try again.";
      try {
        const body = await res.json();
        if (typeof body?.error === "string") message = body.error;
      } catch {
        /* keep the default message */
      }
      throw new ApiError(message);
    }

    return (await res.json()) as ChatResponse;
  } finally {
    clearTimeout(timer);
  }
}
