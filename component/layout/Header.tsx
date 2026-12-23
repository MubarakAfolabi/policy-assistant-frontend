"use client";

import { useSidebarStore } from "@/stores/useSidebarStore";
import { Menu } from "lucide-react";

export default function Header() {
  const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);

  return (
    <header className="md:hidden flex items-center justify-between">
      <h1 className="text-lg font-semibold">Policy Assistant</h1>
      <button
        onClick={toggleSidebar}
        aria-label="Open menu"
        className="bg-surface border border-line p-1 rounded-md cursor-pointer"
      >
        <Menu />
      </button>
    </header>
  );
}
