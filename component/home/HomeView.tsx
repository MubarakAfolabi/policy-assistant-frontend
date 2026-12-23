"use client";

import DocumentUpload from "@/component/home/DocumentUpload";
import QuestionCard from "@/component/home/QuestionCard";
import QuestionForm from "@/component/home/QuestionForm";
import MessageList from "@/component/chat/MessageList";
import Header from "@/component/layout/Header";
import { questionsArr } from "@/data/questions";
import { useChatStore } from "@/stores/useChatStore";

// One layout, two modes. Before the first question it is the start screen (on large screens the
// form sits in the middle with example questions). Once a question is asked, the examples go
// away and the form drops to the bottom. The form stays in the same place in the tree, so it
// keeps focus and whatever the user has typed.
export default function HomeView() {
  const started = useChatStore((s) => s.messages.length > 0);

  return (
    <div
      className={`h-dvh flex flex-col gap-6 p-4 overflow-hidden ${
        started ? "" : "lg:items-center lg:justify-center"
      }`}
    >
      <Header />

      <section
        className={`flex-1 min-h-0 flex flex-col gap-4 ${
          started ? "w-full max-w-3xl mx-auto" : "lg:flex-none"
        }`}
      >
        {started ? (
          <MessageList />
        ) : (
          <>
            <h2 className="text-4xl font-serif">What does the policy say?</h2>

            <p className="text-lg text-muted">
              Ask in plain words. Each answer shows its source.
            </p>

            <ul className="lg:hidden flex-1 min-h-0 overflow-y-auto flex flex-col gap-4">
              {questionsArr.map((question) => (
                <QuestionCard key={question.question} question={question} />
              ))}
            </ul>
          </>
        )}
      </section>

      <div
        className={`w-full space-y-2 shrink-0 ${started ? "" : "lg:space-y-6"}`}
      >
        <QuestionForm />

        {!started && (
          <>
            <ul className="hidden lg:grid lg:grid-cols-2 w-full max-w-3xl mx-auto gap-4">
              {questionsArr.map((question) => (
                <QuestionCard key={question.question} question={question} />
              ))}
            </ul>

            <div className="hidden lg:block">
              <DocumentUpload />
            </div>
          </>
        )}

        <p className="text-sm text-center text-muted">
          General information from policy documents. Not legal or HR advice.
        </p>
      </div>
    </div>
  );
}
