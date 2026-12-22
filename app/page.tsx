import QuestionCard from "@/component/home/QuestionCard";
import QuestionForm from "@/component/home/QuestionForm";
import Header from "@/component/layout/Header";
import { questionsArr } from "@/data/questions";

export default function Home() {
  return (
    <div className="h-dvh flex flex-col gap-6 p-4 overflow-hidden">
      <Header />

      <section className="flex-1 min-h-0 flex flex-col gap-4">
        <h2 className="text-4xl font-serif">What does the policy say?</h2>

        <p className="text-lg text-muted">
          Ask in plain words. Each answer shows its source.
        </p>

        <ul className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-4">
          {questionsArr.map((question) => (
            <QuestionCard key={question.question} question={question} />
          ))}
        </ul>
      </section>

      <div className="space-y-2 shrink-0">
        <QuestionForm />
        <p className="text-sm text-center text-muted">
          General information from policy documents. Not legal or HR advice.
        </p>
      </div>
    </div>
  );
}
