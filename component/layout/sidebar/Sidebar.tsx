"use client";

import { Plus, Upload } from "lucide-react";
import Library from "./Library";
import { documents } from "@/data/documents";
import { useSidebarStore } from "@/stores/useSidebarStore";

export default function Sidebar() {
  const isOpen = useSidebarStore((state) => state.isOpen);
  const closeSidebar = useSidebarStore((state) => state.closeSidebar);

  if (!isOpen) return null;

  return (
    <aside className="fixed inset-0 z-50 flex bg-black/50">
      <div className="flex flex-col gap-10 bg-surface h-full w-[70%] max-w-md p-4">
        <header className="flex justify-between">
          <h1 className="text-lg font-semibold">Policy Assistant</h1>
          <button onClick={closeSidebar} className="rotate-45 cursor-pointer">
            <Plus />
          </button>
        </header>

        <button className="flex items-center justify-center gap-1 border-2 border-line w-full p-3 rounded-md cursor-pointer font-semibold">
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

        <div className="space-y-2">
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
