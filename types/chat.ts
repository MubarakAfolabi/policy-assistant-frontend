export type ChatStatus = "ok" | "not_sure" | "unverified" | "declined" | "invalid";

export type Source = {
  n: number;
  title: string;
  issuer: string | null;
  page: number | null;
  url: string | null;
  excerpt: string;
  score: number;
};

// What POST /chat returns.
export type ChatResponse = {
  status: ChatStatus;
  answer: string;
  sources: Source[];
  disclaimer?: string;
  reason?: string;
};

export type ChatMessage =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; state: "pending" }
  | { id: string; role: "assistant"; state: "done"; response: ChatResponse }
  | { id: string; role: "assistant"; state: "error"; message: string; question: string };
