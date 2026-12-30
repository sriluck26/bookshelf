import { useLibrary } from "../store/library";
import BookCard from "../components/BookCard";

export default function CataloguePage() {
  const { books, status, load } = useLibrary();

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

  return (
    <section>
      <header>
        <small>All Books</small>
        <h1>Book Catalogue</h1>
        <p>{books.length} books</p>
      </header>

      {books.length > 0 ? (
        <div className="grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <p role="status">The catalogue is empty.</p>
      )}
    </section>
  );
}
