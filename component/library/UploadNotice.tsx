"use client";

import { useDocumentStore } from "@/stores/useDocumentStore";

// Progress, success and error messages for uploads. Always rendered so screen readers announce changes.
export default function UploadNotice() {
  const notice = useDocumentStore((s) => s.notice);
  const uploading = useDocumentStore((s) => s.uploading);

  const text = uploading
    ? "Reading and indexing your document. Long files can take a minute."
    : (notice?.text ?? "");
  const style = !uploading && notice?.kind === "error" ? "text-warning" : "text-success";

  return (
    <p role="status" className={`text-sm ${uploading ? "text-muted" : style}`}>
      {text}
    </p>
  );
}
