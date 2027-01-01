import { useState } from "react";
import { useLocation } from "react-router-dom";
import { categories } from "../types/book";
import { useLibrary } from "../store/library";
import BookCard from "../components/BookCard";

export default function CataloguePage() {
  const { books, status, load } = useLibrary();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");
  const location = useLocation();
  const message = (location.state as { message?: string } | null)?.message;

  if (status === "loading") return <p role="status">Loading books…</p>;
  if (status === "failed") {
    return (
      <section>
        <h1>Catalogue unavailable</h1>
        <p role="alert">Could not load the books.</p>
        <button onClick={load}>Try again</button>
      </section>
    );
  }

  const filteredBooks = books.filter((book) => {
    const matchesCategory =
      selectedCategory === "All" || book.category === selectedCategory;

    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  return (
    <section>
      {message && (
        <p role="status" className="notice">
          {message}
        </p>
      )}

      <header>
        <h1>Book Catalogue</h1>
        <p>
          Showing {filteredBooks.length} of {books.length} books
        </p>
      </header>

      <div className="filters">
        <label>
          Search{" "}
          <input
            type="search"
            placeholder="Title or author..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <div role="group" aria-label="Filter by category">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredBooks.length > 0 ? (
        <div className="grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <p role="status">
          {books.length
            ? "No matches. Clear the filters to see all books."
            : "The catalogue is empty."}
        </p>
      )}
    </section>
  );
}
