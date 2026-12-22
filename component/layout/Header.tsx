import { Upload } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-lg font-semibold">Policy Assistant</h1>
      <button className="bg-surface border border-line p-1 rounded-md cursor-pointer">
        <Upload />
      </button>
    </header>
  );
}
