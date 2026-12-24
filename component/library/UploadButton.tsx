"use client";

import { useRef } from "react";
import { useDocumentStore } from "@/stores/useDocumentStore";

type Props = { className: string; children: React.ReactNode };

export default function UploadButton({ className, children }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const upload = useDocumentStore((s) => s.upload);
  const uploading = useDocumentStore((s) => s.uploading);

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void upload(file);
        }}
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className={`${className} disabled:opacity-60 disabled:cursor-not-allowed`}
      >
        {uploading ? "Reading your document…" : children}
      </button>
    </>
  );
}
