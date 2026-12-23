import DocumentUpload from "@/component/home/DocumentUpload";
import QuestionCard from "@/component/home/QuestionCard";
import QuestionForm from "@/component/home/QuestionForm";
import Header from "@/component/layout/Header";
import { questionsArr } from "@/data/questions";

export default function Home() {
  return (
    <div className="h-dvh flex flex-col lg:items-center lg:justify-center gap-6 p-4 overflow-hidden">
      <Header />

      <section className="flex-1 lg:flex-none min-h-0 flex flex-col gap-4">
        <h2 className="text-4xl font-serif">What does the policy say?</h2>

        <p className="text-lg text-muted">
          Ask in plain words. Each answer shows its source.
        </p>

        <ul className="lg:hidden flex-1 min-h-0 overflow-y-auto flex flex-col gap-4">
          {questionsArr.map((question) => (
            <QuestionCard key={question.question} question={question} />
          ))}
        </ul>
      </section>

      <div className="w-full space-y-2 lg:space-y-6 shrink-0">
        <QuestionForm />

        <ul className="hidden flex-1 min-h-0 overflow-y-auto lg:grid lg:grid-cols-2 w-full max-w-3xl mx-auto gap-4">
          {questionsArr.map((question) => (
            <QuestionCard key={question.question} question={question} />
          ))}
        </ul>

        <div className="hidden lg:block">
          <DocumentUpload />
        </div>

        <p className="text-sm text-center text-muted">
          General information from policy documents. Not legal or HR advice.
        </p>
      </div>
    </div>
  );
}
