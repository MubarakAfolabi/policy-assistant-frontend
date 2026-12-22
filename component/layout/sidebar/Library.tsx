import { SourceDocument } from "@/types/sourceDocument";

type Props = {
  document: SourceDocument;
};

export default function Library({ document }: Props) {
  return (
    <li>
      <p className="text-lg">{document.title}</p>
      <p className="text-muted text-sm">{document.organization}</p>
    </li>
  );
}
