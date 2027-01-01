import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { useLibrary } from "../store/library";

export default function BookDetailsPage() {
  const { id } = useParams();
  const { books, status, load, user, deleteBook } = useLibrary();
  const navigate = useNavigate();
  const location = useLocation();
  const message = (location.state as { message?: string } | null)?.message;

  if (status === "loading") return <p role="status">Loading book details…</p>;
  if (status === "failed") {
    return (
      <section>
        <h1>Catalogue unavailable</h1>
        <p role="alert">Could not load the book details.</p>
        <button onClick={load}>Try again</button>
      </section>
    );
  }

  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <section>
        <small>404</small>
        <h1>Book not found</h1>
        <p>This book is not in the catalogue.</p>
        <Link to="/catalogue">← Back to Catalogue</Link>
      </section>
    );
  }

  function handleDelete(bookId: number, title: string) {
    if (!window.confirm(`Delete "${title}"?`)) return;
    deleteBook(bookId);
    navigate("/catalogue", { state: { message: `"${title}" was deleted.` } });
  }

  return (
    <>
      <Link to="/catalogue">← Back to Catalogue</Link>

      {message && (
        <p role="status" className="notice">
          {message}
        </p>
      )}

      <article className="details">
        <div aria-hidden="true" className={"cover c" + (book.id % 5)}>
          <span>{book.year}</span>
          <b>❧</b>
        </div>

        <div>
          <small>{book.category}</small>
          <h1>{book.title}</h1>
          <p>
            <strong>Author:</strong> {book.author} · <strong>Year:</strong>{" "}
            {book.year}
          </p>
          <p className="details-desc">{book.description}</p>

          {user?.role === "member" && (
            <div className="book-actions">
              <button type="button">Borrow book</button>
              <button type="button">Return book</button>
            </div>
          )}

          {user?.role === "admin" && (
            <div className="book-actions">
              <button
                type="button"
                onClick={() => navigate(`/books/${book.id}/edit`)}
              >
                Update book
              </button>
              <button type="button" onClick={() => handleDelete(book.id, book.title)}>
                Delete book
              </button>
            </div>
          )}
        </div>
      </article>
    </>
  );
}