import { create } from "zustand";
import { getBooks } from "../services/bookservice";
import type { Book, BookDraft, Loan } from "../types/book";

export type Role = "admin" | "member";

const users: { username: string; role: Role }[] = [
  { username: "admin", role: "admin" },
  { username: "member1", role: "member" },
  { username: "member2", role: "member" },
];

interface Library {
  books: Book[];
  status: "loading" | "ready" | "failed";
  user: { username: string; role: Role; token: string } | null;
  loans: Loan[];
  load: () => Promise<void>;
  addBook: (draft: BookDraft) => Book;
  updateBook: (id: number, draft: BookDraft) => Book;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  deleteBook: (id: number) => void;
  borrowBook: (bookId: number) => boolean;
  returnBook: (bookId: number) => boolean;
}

export const useLibrary = create<Library>((set, get) => ({
  books: [],
  status: "loading",
  user: null,
  loans: [],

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
    if (get().user?.role !== "admin") {
      throw new Error("Sign in as an administrator.");
    }

    const books = get().books;
    const id = Math.max(0, ...books.map((b) => b.id)) + 1;
    const newBook: Book = { id, ...draft };
    set({ books: [newBook, ...books] });
    return newBook;
  },

  updateBook: (id, draft) => {
    if (get().user?.role !== "admin") {
      throw new Error("Sign in as an administrator.");
    }

    const existing = get().books.find((book) => book.id === id);
    if (!existing) {
      throw new Error("Book not found.");
    }

    const updated: Book = { id, ...draft };
    set({
      books: get().books.map((book) => (book.id === id ? updated : book)),
    });
    return updated;
  },

  deleteBook: (id) => {
  if (get().user?.role !== "admin") return;
  if (get().loans.some((l) => l.bookId === id)) return;
  set({ books: get().books.filter((book) => book.id !== id) });
},

  borrowBook: (bookId) => {
    const { user, loans } = get();
    if (user?.role !== "member") return false;           // members only
    if (loans.some((l) => l.bookId === bookId)) return false; // already borrowed
    set({ loans: [...loans, { bookId, username: user.username }] });
    return true;
},

  returnBook: (bookId) => {
    const { user, loans } = get();
    if (user?.role !== "member") return false;
    const isMine = (l: Loan) => l.bookId === bookId && l.username === user.username;
    if (!loans.some(isMine)) return false;            
    set({ loans: loans.filter((l) => !isMine(l)) });
    return true;
},
  

  login: (username, password) => {
    const found = users.find((u) => u.username === username);
    if (!found || password !== "demo123") return false;
    set({ user: { ...found, token: crypto.randomUUID() } });
    return true;
  },

  logout: () => set({ user: null }),
}));
