import { create } from "zustand";
import { getBooks } from "../services/bookservice";
import type { Book, BookDraft } from "../types/book";

export type Role = "admin" | "member";

interface Library {
  books: Book[];
  status: "loading" | "ready" | "failed";
  load: () => Promise<void>;
  addBook: (draft: BookDraft) => Book;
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
  addBook: (draft) => {
    const currentBooks = get().books;
    const nextId =
      currentBooks.length > 0
        ? Math.max(...currentBooks.map((b) => b.id)) + 1
        : 1;

    const newBook: Book = { id: nextId, ...draft };
    set({ books: [newBook, ...currentBooks] });
    return newBook;
  },
}));
