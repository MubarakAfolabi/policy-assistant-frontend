"use client";

export default function QuestionForm() {
  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <form
      className="flex gap-2 border-2 border-ink rounded-2xl p-3"
      onSubmit={onSubmit}
    >
      <input
        id="question"
        name="question"
        type="text"
        placeholder="Ask a question"
        className="flex-1 text-lg outline-none"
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
