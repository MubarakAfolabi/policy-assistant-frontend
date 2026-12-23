"use client";

import { useEffect, useRef } from "react";
import { useChatStore } from "@/stores/useChatStore";
import AnswerCard from "./AnswerCard";

export default function MessageList() {
  const messages = useChatStore((s) => s.messages);
  const retry = useChatStore((s) => s.retry);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [messages]);

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Conversation"
      className="flex-1 min-h-0 overflow-y-auto"
    >
      <ul className="flex flex-col gap-4 pb-2">
        {messages.map((m) => {
          if (m.role === "user") {
            return (
              <li
                key={m.id}
                className="self-end max-w-[85%] bg-ink text-white rounded-2xl px-4 py-2 text-lg whitespace-pre-line wrap-break-word"
              >
                {m.text}
              </li>
            );
          }
          if (m.state === "pending") {
            return (
              <li key={m.id} className="text-muted text-lg" role="status">
                <span className="motion-safe:animate-pulse">
                  Searching the policies… this can take up to a minute.
                </span>
              </li>
            );
          }
          if (m.state === "error") {
            return (
              <li
                key={m.id}
                className="bg-warning-bg text-warning rounded-md p-4 space-y-2"
              >
                <p className="text-lg">{m.message}</p>
                <button
                  type="button"
                  onClick={() => retry(m.id)}
                  className="font-semibold underline cursor-pointer"
                >
                  Try again
                </button>
              </li>
            );
          }
          return (
            <li key={m.id}>
              <AnswerCard id={m.id} response={m.response} />
            </li>
          );
        })}
      </ul>
      <div ref={endRef} />
    </div>
  );
}
