import { create } from "zustand";

type QuestionStore = {
  question: string;
  setQuestion: (question: string) => void;
};

export const useQuestionStore = create<QuestionStore>((set) => ({
  question: "",
  setQuestion: (question) => set({ question }),
}));
