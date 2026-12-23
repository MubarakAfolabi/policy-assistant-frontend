import { create } from "zustand";
import {
  ApiError,
  MAX_UPLOAD_MB,
  deleteDocument,
  fetchDocuments,
  uploadDocument,
} from "@/lib/api";
import type { SourceDocument } from "@/types/sourceDocument";

type Notice = { kind: "success" | "error"; text: string } | null;

type DocumentStore = {
  documents: SourceDocument[];
  loaded: boolean;
  loadError: string | null;
  uploading: boolean;
  notice: Notice;
  load: () => Promise<void>;
  upload: (file: File) => Promise<void>;
  remove: (id: number) => Promise<void>;
};

const ALLOWED = [".pdf", ".txt", ".md"];
const message = (err: unknown, fallback: string) =>
  err instanceof ApiError || err instanceof Error ? err.message : fallback;

export const useDocumentStore = create<DocumentStore>((set, get) => {
  // Show a message, and clear a success message after a few seconds.
  const showNotice = (notice: Notice) => {
    set({ notice });
    if (notice?.kind === "success") {
      setTimeout(() => {
        if (get().notice === notice) set({ notice: null });
      }, 6000);
    }
  };

  return {
    documents: [],
    loaded: false,
    loadError: null,
    uploading: false,
    notice: null,

    load: async () => {
      try {
        const documents = await fetchDocuments();
        set({ documents, loaded: true, loadError: null });
      } catch (err) {
        set({ loaded: true, loadError: message(err, "Could not load the library.") });
      }
    },

    upload: async (file) => {
      if (get().uploading) return;
      const name = file.name.toLowerCase();
      if (!ALLOWED.some((ext) => name.endsWith(ext))) {
        return showNotice({ kind: "error", text: "Upload a PDF, .txt or .md file." });
      }
      if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
        return showNotice({ kind: "error", text: `That file is too large (limit ${MAX_UPLOAD_MB} MB).` });
      }
      if (file.size === 0) {
        return showNotice({ kind: "error", text: "That file is empty." });
      }

      set({ uploading: true, notice: null });
      try {
        await uploadDocument(file);
        await get().load();
        showNotice({ kind: "success", text: `Added "${file.name}". You can ask about it now.` });
      } catch (err) {
        showNotice({ kind: "error", text: message(err, "Could not process that file.") });
      } finally {
        set({ uploading: false });
      }
    },

    remove: async (id) => {
      try {
        await deleteDocument(id);
        set((s) => ({ documents: s.documents.filter((d) => d.id !== id) }));
      } catch (err) {
        showNotice({ kind: "error", text: message(err, "Could not delete that document.") });
      }
    },
  };
});
