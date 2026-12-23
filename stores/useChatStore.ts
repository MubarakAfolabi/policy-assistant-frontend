import { create } from "zustand";
import { askQuestion } from "@/lib/api";
import type { ChatMessage } from "@/types/chat";

type ChatStore = {
  messages: ChatMessage[];
  loading: boolean;
  ask: (question: string) => Promise<void>;
  retry: (id: string) => Promise<void>;
  reset: () => void;
};

let counter = 0;
const nextId = () => `m${Date.now()}-${counter++}`;

let controller: AbortController | null = null;

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  loading: false,

  ask: async (rawQuestion) => {
    const question = rawQuestion.trim();
    if (!question || get().loading) return;

    const pendingId = nextId();
    const mine = new AbortController();
    controller = mine;

    set((s) => ({
      loading: true,
      messages: [
        ...s.messages,
        { id: nextId(), role: "user", text: question },
        { id: pendingId, role: "assistant", state: "pending" },
      ],
    }));

    const replace = (message: ChatMessage) =>
      set((s) => ({
        messages: s.messages.map((m) => (m.id === pendingId ? message : m)),
      }));

    try {
      const response = await askQuestion(question, mine.signal);
      if (mine.signal.aborted) return;
      replace({ id: pendingId, role: "assistant", state: "done", response });
    } catch (err) {
      if (mine.signal.aborted) return;
      replace({
        id: pendingId,
        role: "assistant",
        state: "error",
        question,
        message:
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      if (controller === mine) {
        controller = null;
        set({ loading: false });
      }
    }
  },

  retry: async (id) => {
    const { messages, loading } = get();
    if (loading) return;
    const index = messages.findIndex((m) => m.id === id);
    const failed = messages[index];
    if (!failed || failed.role !== "assistant" || failed.state !== "error")
      return;
    set({
      messages: messages.filter((_, i) => i !== index && i !== index - 1),
    });
    await get().ask(failed.question);
  },

  reset: () => {
    controller?.abort();
    controller = null;
    set({ messages: [], loading: false });
  },
}));
