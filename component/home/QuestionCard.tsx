import { Question } from "@/types/questions";

type Props = {
  question: Question;
};

export default function QuestionCard({ question }: Props) {
  return (
    <li className="bg-surface border-2 border-line rounded-md p-4">
      <p className="text-muted">{question.category}</p>
      <p className="text-lg">{question.question}</p>
    </li>
  );
}
