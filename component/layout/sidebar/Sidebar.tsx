"use client";

import { Plus, Upload } from "lucide-react";
import Library from "./Library";
import { documents } from "@/data/documents";
import { useChatStore } from "@/stores/useChatStore";
import { useSidebarStore } from "@/stores/useSidebarStore";

export default function Sidebar() {
  const isOpen = useSidebarStore((state) => state.isOpen);
  const closeSidebar = useSidebarStore((state) => state.closeSidebar);
  const reset = useChatStore((state) => state.reset);

  return (
    <aside
      className={`fixed inset-0 z-50 flex bg-black/50 md:static md:bg-transparent md:z-auto
      ${isOpen ? "visible" : "invisible md:visible"}`}
    >
      <div
        className={`flex flex-col gap-10 bg-surface h-full w-[70%] max-w-md p-4 md:p-6
        transition-transform duration-300 md:translate-x-0 md:w-72 md:max-w-none md:shrink-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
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

        <div>
          <div className="text-muted">In the library</div>

          <ul className="flex flex-col gap-2">
            {documents.map((document) => (
              <Library key={document.title} document={document} />
            ))}
          </ul>
        </div>

        <div className="space-y-2 mt-auto">
          <button className="flex items-center justify-center gap-1 border-2 border-line w-full p-3 rounded-md cursor-pointer font-semibold">
            <Upload size={20} />
            Upload a document
          </button>

          <p className="text-center text-sm text-muted">
            Only you see it. Deleted after 24 hours.
          </p>
        </div>
      </div>
    </aside>
  );
}
