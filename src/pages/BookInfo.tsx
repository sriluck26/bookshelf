import { useRef, useState } from "react";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { useLibrary } from "../store/library";

export default function BookDetailsPage() {
  const { id } = useParams();
  const { books, status, load, user, loans, deleteBook, borrowBook, returnBook } =
    useLibrary();
  const navigate = useNavigate();
  const location = useLocation();
  const message = (location.state as { message?: string } | null)?.message;
  const [feedback, setFeedback] = useState("");
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  if (status === "loading") return <p role="status">Loading book details…</p>;
  if (status === "failed") {
    return (
      <section>
        <h1>Catalogue unavailable</h1>
        <p role="alert">Could not load the book details.</p>
        <button type="button" onClick={load}>Try again</button>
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

  const loan = loans.find((l) => l.bookId === book.id);

  function handleBorrow(bookId: number) {
    setFeedback(
      borrowBook(bookId) ? "Book borrowed." : "Could not borrow this book."
    );
  }

  function handleReturn(bookId: number) {
    setFeedback(
      returnBook(bookId) ? "Book returned." : "Could not return this book."
    );
  }

  function confirmDelete(bookId: number, title: string) {
    deleteBook(bookId);
    navigate("/catalogue", { state: { message: `"${title}" was deleted.` } });
  }

  return (
    <>
      <Link to="/catalogue">← Back to Catalogue</Link>

      {(feedback || message) && (
        <p role="status" className="notice">
          {feedback || message}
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

          {user ? (
            <p>
              <strong>Status:</strong> {loan ? "On loan" : "Available"}
            </p>
          ) : (
            <p>
              <Link to="/login" state={{ from: location.pathname }}>
                Log in to see availability
              </Link>
            </p>
          )}

          {user?.role === "member" && (
            <div className="book-actions">
              {!loan && (
                <button type="button" onClick={() => handleBorrow(book.id)}>
                  Borrow book
                </button>
              )}
              {loan?.username === user.username && (
                <button type="button" onClick={() => handleReturn(book.id)}>
                  Return book
                </button>
              )}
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
              <button
                type="button"
                className="danger"
                disabled={Boolean(loan)}
                onClick={() => deleteDialogRef.current?.showModal()}
              >
                Delete book
              </button>
              {loan && <small>On loan, so it can't be deleted.</small>}
            </div>
          )}
        </div>
      </article>

      <dialog
        ref={deleteDialogRef}
        className="delete-modal"
        aria-labelledby="delete-modal-title"
      >
        <h2 id="delete-modal-title">Delete this book?</h2>
        <p>"{book.title}" will be removed from the catalogue.</p>
        <div className="book-actions">
          <button type="button" onClick={() => deleteDialogRef.current?.close()}>
            Cancel
          </button>
          <button
            type="button"
            className="danger"
            onClick={() => confirmDelete(book.id, book.title)}
          >
            Delete book
          </button>
        </div>
      </dialog>
    </>
  );
}