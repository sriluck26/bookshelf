import { create } from "zustand";
import { getBooks } from "../services/bookservice";
import type { Book } from "../types/book";

interface Library {
  books: Book[];
  status: "loading" | "ready" | "failed";
  load: () => Promise<void>;
}

export const useLibrary = create<Library>((set, get) => ({
  books: [],
  status: "loading",
  load: async () => {
    if (get().status === "ready") return;

    set({ status: "loading" });
    try {
      set({ books: await getBooks(), status: "ready" });
    } catch {
      set({ status: "failed" });
    }
  },
}));
