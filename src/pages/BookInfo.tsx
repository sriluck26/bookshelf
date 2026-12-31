import { Link, useParams } from "react-router-dom";
import { useLibrary } from "../store/library";

export default function BookDetailsPage() {
  const { id } = useParams();
  const { books, status, load } = useLibrary();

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

  return (
    <>
      <Link to="/catalogue">← Back to Catalogue</Link>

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
        </div>
      </article>
    </>
  );

}
