"use client";

import { useChatStore } from "@/stores/useChatStore";
import { useQuestionStore } from "@/stores/useQuestionStore";

export default function QuestionForm() {
  const { question, setQuestion } = useQuestionStore();
  const ask = useChatStore((s) => s.ask);
  const loading = useChatStore((s) => s.loading);

  const canAsk = question.trim() !== "" && !loading;

  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canAsk) return;
    const text = question;
    setQuestion("");
    void ask(text);
  };

  return (
    <form
      className="flex gap-2 border-2 border-ink rounded-2xl p-3 w-full max-w-3xl mx-auto focus-within:ring-2 focus-within:ring-highlight"
      onSubmit={onSubmit}
    >
      <label htmlFor="question" className="sr-only">
        Your question
      </label>
      <input
        id="question"
        name="question"
        type="text"
        placeholder="Ask a question"
        maxLength={500}
        autoComplete="off"
        className="flex-1 min-w-0 text-lg outline-none"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button
        type="submit"
        disabled={!canAsk}
        className="bg-ink text-white font-semibold py-2 px-4 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Asking…" : "Ask"}
      </button>
    </form>
  );
}
