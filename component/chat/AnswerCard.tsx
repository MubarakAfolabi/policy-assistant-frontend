"use client";

import { useState } from "react";
import { splitCitations } from "@/lib/citations";
import type { ChatResponse } from "@/types/chat";

type Props = { id: string; response: ChatResponse };

// How each non-answer status is presented. Only "ok" is a normal cited answer.
const NOTICE: Record<string, { label: string; style: string }> = {
  not_sure: { label: "Not sure", style: "bg-info-bg text-ink" },
  declined: { label: "Can't advise on this", style: "bg-info-bg text-ink" },
  unverified: { label: "Couldn't verify", style: "bg-warning-bg text-warning" },
  invalid: { label: "Check your question", style: "bg-info-bg text-ink" },
};

export default function AnswerCard({ id, response }: Props) {
  const [openN, setOpenN] = useState<number | null>(null);
  const { status, answer, sources } = response;
  const notice = NOTICE[status];

  const parts = splitCitations(
    answer,
    sources.map((s) => s.n),
  );

  const openSource = (n: number) => {
    setOpenN(n);
    document
      .getElementById(`${id}-source-${n}`)
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  return (
    <div
      className={`rounded-md p-4 space-y-3 ${
        notice ? notice.style : "bg-surface border-2 border-line"
      }`}
    >
      {notice && <p className="text-sm font-semibold">{notice.label}</p>}

      <p className="text-lg whitespace-pre-line">
        {parts.map((part, i) =>
          part.type === "text" ? (
            <span key={i}>{part.value}</span>
          ) : (
            <button
              key={i}
              type="button"
              onClick={() => openSource(part.n)}
              aria-label={`Show source ${part.n}`}
              className={`mx-0.5 rounded px-1.5 text-sm font-semibold align-baseline cursor-pointer focus-visible:outline-2 focus-visible:outline-ink ${
                openN === part.n ? "bg-highlight" : "bg-info-bg"
              }`}
            >
              {part.n}
            </button>
          ),
        )}
      </p>

      {sources.length > 0 && (
        <div>
          <p className="text-sm text-muted mb-2">Sources</p>
          <ol className="list-none space-y-2">
            {sources.map((s) => {
              const open = openN === s.n;
              return (
                <li
                  key={s.n}
                  id={`${id}-source-${s.n}`}
                  className={`rounded-md border border-line ${open ? "bg-paper" : ""}`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenN(open ? null : s.n)}
                    className="w-full text-left p-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-ink"
                  >
                    <span className="font-semibold">
                      <span className="mr-2 inline-block rounded bg-info-bg px-1.5 text-sm">
                        {s.n}
                      </span>
                      {s.title}
                    </span>
                    <span className="block text-sm text-muted">
                      {[s.issuer, s.page ? `page ${s.page}` : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </button>
                  {open && (
                    <div className="px-3 pb-3 space-y-2">
                      <blockquote className="font-serif text-base border-l-4 border-highlight pl-3 whitespace-pre-line">
                        {s.excerpt}
                      </blockquote>
                      {s.url && (
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm underline"
                        >
                          Open the original document
                        </a>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
