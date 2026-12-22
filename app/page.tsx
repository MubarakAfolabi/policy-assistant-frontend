import QuestionCard from "@/component/home/QuestionCard";
import QuestionForm from "@/component/home/QuestionForm";
import Header from "@/component/layout/Header";

const questionsArr = [
  {
    category: "Leave",
    question: "How many days of annual leave do I get?",
  },
  {
    category: "Sickness",
    question: "When do I need a medical certificate?",
  },
  {
    category: "Notice",
    question: "What notice applies during probation?",
  },
  {
    category: "Family",
    question: "How long is maternity leave?",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col gap-10 p-4">
      <Header />

      <section className="flex-1 flex flex-col gap-4">
        <h2 className="text-4xl font-serif">What does the policy say?</h2>
        <p className="text-lg text-muted">
          Ask in plain words. Each answer shows its source.
        </p>

        <ul className="flex flex-col gap-4">
          {questionsArr.map((question) => (
            <QuestionCard key={question.question} question={question} />
          ))}
        </ul>
      </section>

      <div className="space-y-2">
        <QuestionForm />
        <p className="text-sm text-center text-muted">
          General information from policy documents. Not legal or HR advice.
        </p>
      </div>
    </div>
  );
}
