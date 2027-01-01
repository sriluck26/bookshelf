import { useState, type SubmitEvent } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import { categories, type Book } from "../types/book";
import { useLibrary } from "../store/library";

export default function AddBookPage({ mode = "add" }: { mode?: "add" | "edit" }) {
  const { id } = useParams();
  const { books, status, load } = useLibrary();

  if (status === "loading") return <p role="status">Loading book…</p>;
  if (status === "failed") {
    return (
      <section>
        <h1>Catalogue unavailable</h1>
        <p role="alert">Could not load the book.</p>
        <button onClick={load}>Try again</button>
      </section>
    );
  }

  const existing =
    mode === "edit" ? books.find((b) => b.id === Number(id)) : undefined;

  if (mode === "edit" && !existing) {
    return (
      <section>
        <h1>Book not found</h1>
        <Link to="/catalogue">← Back to Catalogue</Link>
      </section>
    );
  }

  return <BookFormInner key={existing?.id ?? "new"} mode={mode} existing={existing} />;
}

function BookFormInner({
  mode,
  existing,
}: {
  mode: "add" | "edit";
  existing?: Book;
}) {
  const { addBook, updateBook } = useLibrary();
  const navigate = useNavigate();

  const [title, setTitle] = useState(existing?.title ?? "");
  const [author, setAuthor] = useState(existing?.author ?? "");
  const [category, setCategory] = useState<string>(existing?.category ?? categories[0]);
  const [year, setYear] = useState(existing ? String(existing.year) : "");
  const [description, setDescription] = useState(existing?.description ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const numericYear = Number(year);
    const currentYear = new Date().getFullYear();
    const nextErrors: Record<string, string> = {};

    if (!title.trim()) nextErrors.title = "Title is required.";
    if (!author.trim()) nextErrors.author = "Author is required.";
    if (!Number.isInteger(numericYear) || numericYear < 1000 || numericYear > currentYear) {
      nextErrors.year = `Enter a year from 1000 to ${currentYear}.`;
    }
    if (description.trim().length < 10) {
      nextErrors.description = "Description needs at least 10 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const draft = {
      title: title.trim(),
      author: author.trim(),
      category,
      year: numericYear,
      description: description.trim(),
    };

    const saved =
      mode === "edit" && existing
        ? updateBook(existing.id, draft)
        : addBook(draft);

    navigate(`/books/${saved.id}`, {
      state: {
        message: `Book ${mode === "edit" ? "updated" : "added"}.`,
      },
    });
  }

  return (
    <section>
      <h1>{mode === "edit" ? "Update Book" : "Add a New Book"}</h1>

      <form onSubmit={handleSubmit} className="book-form" noValidate>
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          {errors.title && <span role="alert" className="error">{errors.title}</span>}
        </label>

        <label>
          Author
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
          {errors.author && <span role="alert" className="error">{errors.author}</span>}
        </label>

        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Publication Year
          <input type="number" value={year} onChange={(e) => setYear(e.target.value)} />
          {errors.year && <span role="alert" className="error">{errors.year}</span>}
        </label>

        <label>
          Description
          <textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
          {errors.description && <span role="alert" className="error">{errors.description}</span>}
        </label>

        <div className="form-actions">
          <button type="submit">
            {mode === "edit" ? "Update Book" : "Add Book"}
          </button>
          <Link to={mode === "edit" && existing ? `/books/${existing.id}` : "/catalogue"}>
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}
