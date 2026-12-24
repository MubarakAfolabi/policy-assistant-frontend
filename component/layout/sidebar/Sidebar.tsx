"use client";

import { useEffect } from "react";
import { Plus, Upload } from "lucide-react";
import Library from "./Library";
import UploadButton from "@/component/library/UploadButton";
import UploadNotice from "@/component/library/UploadNotice";
import { useChatStore } from "@/stores/useChatStore";
import { useDocumentStore } from "@/stores/useDocumentStore";
import { useSidebarStore } from "@/stores/useSidebarStore";

export default function Sidebar() {
  const isOpen = useSidebarStore((state) => state.isOpen);
  const closeSidebar = useSidebarStore((state) => state.closeSidebar);
  const reset = useChatStore((state) => state.reset);

  const documents = useDocumentStore((state) => state.documents);
  const loaded = useDocumentStore((state) => state.loaded);
  const loadError = useDocumentStore((state) => state.loadError);
  const load = useDocumentStore((state) => state.load);
  const remove = useDocumentStore((state) => state.remove);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <aside
      className={`fixed inset-0 z-50 flex bg-black/50 md:static md:bg-transparent md:z-auto
      ${isOpen ? "visible" : "invisible md:visible"}`}
      onClick={closeSidebar}
    >
      <div
        className={`flex flex-col gap-10 bg-surface h-full w-[70%] max-w-md p-4 md:p-6
        transition-transform duration-300 md:translate-x-0 md:w-72 md:max-w-none md:shrink-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex justify-between">
          <h1 className="text-lg font-semibold">Policy Assistant</h1>

          <button
            onClick={closeSidebar}
            aria-label="Close menu"
            className="rotate-45 cursor-pointer md:hidden"
          >
            <Plus />
          </button>
        </header>

        <button
          type="button"
          onClick={() => {
            reset();
            closeSidebar();
          }}
          className="flex items-center justify-center gap-1 border-2 border-line w-full p-3 rounded-md cursor-pointer font-semibold"
        >
          <Plus />
          New question
        </button>

        <div className="min-h-0 overflow-y-auto">
          <div className="text-muted">In the library</div>

          {loadError ? (
            <div className="text-sm text-warning space-y-1 mt-2">
              <p>{loadError}</p>
              <button
                type="button"
                onClick={() => load()}
                className="underline cursor-pointer"
              >
                Try again
              </button>
            </div>
          ) : !loaded ? (
            <p className="text-sm text-muted mt-2">Loading…</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {documents.map((document) => (
                <Library
                  key={document.id ?? document.title}
                  document={document}
                  onDelete={remove}
                />
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-2 mt-auto">
          <UploadButton className="flex items-center justify-center gap-1 border-2 border-line w-full p-3 rounded-md cursor-pointer font-semibold">
            <Upload size={20} />
            Upload a document
          </UploadButton>

          <UploadNotice />

          <p className="text-center text-sm text-muted">
            Other visitors can&apos;t see it. Deleted after 24 hours. Don&apos;t
            upload confidential files.
          </p>
        </div>
      </div>
    </aside>
  );
}
