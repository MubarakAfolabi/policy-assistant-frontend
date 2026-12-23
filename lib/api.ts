import type { ChatResponse } from "@/types/chat";
import type { SourceDocument } from "@/types/sourceDocument";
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

// ---- Documents -------------------------------------------------------------------------------

export const MAX_UPLOAD_MB = 5; // keep in step with UPLOAD_MAX_MB on the API
const UPLOAD_TIMEOUT_MS = 180_000; // every section is embedded locally, so long files take a while

async function readError(res: Response, fallback: string): Promise<string> {
  try {
    const body = await res.json();
    if (typeof body?.error === "string") return body.error;
  } catch {
    /* no JSON body */
  }
  return fallback;
}

async function request(
  path: string,
  init: RequestInit,
  fallback: string,
  timeoutMs = 30_000,
): Promise<Response> {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  try {
    let res: Response;
    try {
      res = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: { "X-Session-Id": getSessionId(), ...init.headers },
        signal: controller.signal,
      });
    } catch {
      throw new ApiError(
        timedOut
          ? "That took too long. Please try again."
          : "Can't reach the server. Check your connection and try again.",
      );
    }
    if (!res.ok) throw new ApiError(await readError(res, fallback));
    return res;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchDocuments(): Promise<SourceDocument[]> {
  const res = await request("/documents", {}, "Could not load the library.");
  const body = await res.json();
  return Array.isArray(body?.documents) ? body.documents : [];
}

export async function uploadDocument(file: File): Promise<void> {
  await request(
    "/upload",
    {
      method: "POST",
      headers: {
        "X-Filename": encodeURIComponent(file.name),
        "Content-Type": file.type || "application/octet-stream",
      },
      body: file,
    },
    "Could not process that file. Please try again.",
    UPLOAD_TIMEOUT_MS,
  );
}

export async function deleteDocument(id: number): Promise<void> {
  await request(`/documents/${id}`, { method: "DELETE" }, "Could not delete that document.");
}
