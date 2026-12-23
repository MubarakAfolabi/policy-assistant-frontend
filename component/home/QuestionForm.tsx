"use client";

import { useQuestionStore } from "@/stores/useQuestionStore";

export default function QuestionForm() {
  const { question, setQuestion } = useQuestionStore();

  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <form
      className="flex gap-2 border-2 border-ink rounded-2xl p-3 w-full max-w-3xl mx-auto"
      onSubmit={onSubmit}
    >
      <input
        id="question"
        name="question"
        type="text"
        placeholder="Ask a question"
        className="flex-1 text-lg outline-none"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button
        type="submit"
        className="bg-ink text-white font-semibold py-2 px-4 rounded-lg cursor-pointer"
      >
        Ask
      </button>
    </form>
  );
}
