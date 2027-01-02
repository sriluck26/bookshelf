import { Link } from "react-router-dom";
import { useLibrary } from "../store/library";
import BookCard from "../components/BookCard";

export default function HomePage() {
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
    <>
      <section className="hero">
        <div>
          <small>Welcome to BookShelf Library</small>
          <h1>Discover More. Read More.</h1>
          <p>Explore our collection of English and Sri Lankan books.</p>
          <Link to="/catalogue" className="hero-button">
            Browse all {books.length} books →
          </Link>
        </div>

        <img src={`${import.meta.env.BASE_URL}books_img.png`} alt="" className="hero-image" />
      </section>
      

      <section>
        <h2>Featured Books</h2>
        {books.length > 0 ? (
          <div className="grid">
            {books.slice(0, 6).map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <p role="status">No books available.</p>
        )}
      </section>
    </>
  );
}
