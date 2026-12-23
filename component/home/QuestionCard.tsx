"use client";

import { useChatStore } from "@/stores/useChatStore";
import { Question } from "@/types/questions";

type Props = {
  question: Question;
};

export default function QuestionCard({ question }: Props) {
  const ask = useChatStore((s) => s.ask);

  return (
    <li>
      <button
        type="button"
        onClick={() => ask(question.question)}
        className="w-full text-left bg-surface border-2 border-line rounded-md p-4 cursor-pointer hover:border-ink focus-visible:outline-2 focus-visible:outline-ink"
      >
        <span className="block text-muted">{question.category}</span>
        <span className="block text-lg">{question.question}</span>
      </button>
    </li>
  );
}
