import { Trash2 } from "lucide-react";
import { timeLeft } from "@/lib/time";
import { SourceDocument } from "@/types/sourceDocument";

type Props = {
  document: SourceDocument;
  onDelete?: (id: number) => void;
};

export default function Library({ document, onDelete }: Props) {
  const mine = document.uploaded && document.id !== undefined;

  return (
    <li className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="text-lg wrap-break-word">{document.title}</p>
        <p className="text-muted text-sm">
          {mine && document.expires_at
            ? `Your upload · ${timeLeft(document.expires_at)}`
            : document.issuer}
        </p>
      </div>
      {mine && onDelete && (
        <button
          type="button"
          onClick={() => onDelete(document.id as number)}
          aria-label={`Delete ${document.title}`}
          className="p-1 rounded-md text-muted hover:text-ink cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-ink"
        >
          <Trash2 size={18} />
        </button>
      )}
    </li>
  );
}
