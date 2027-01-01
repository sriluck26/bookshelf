import { useState, type SubmitEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { categories } from "../types/book";
import { useLibrary } from "../store/library";

export default function AddBookPage() {
  const addBook = useLibrary((state) => state.addBook);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: categories[0],
    year: "",
    description: "",
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const year = Number(form.year);
  const currentYear = new Date().getFullYear();
  const errors: Record<string, string> = {};
  if (!form.title.trim()) errors.title = "Title is required.";
  if (!form.author.trim()) errors.author = "Author is required.";
  if (!Number.isInteger(year) || year < 1000 || year > currentYear)
    errors.year = `Enter a year from 1000 to ${currentYear}.`;
  if (form.description.trim().length < 10)
    errors.description = "Description needs at least 10 characters.";

  const invalid = Object.keys(errors).length > 0;

  const field = (name: keyof typeof form) => ({
    value: form[name],
    onChange: (e: { target: { value: string } }) =>
      setForm({ ...form, [name]: e.target.value }),
    onBlur: () => setTouched({ ...touched, [name]: true }),
  });

  const showError = (name: string) =>
    touched[name] && errors[name] && (
      <span role="alert" className="error">{errors[name]}</span>
    );

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (invalid) return;
    const created = addBook({
      ...form,
      title: form.title.trim(),
      author: form.author.trim(),
      description: form.description.trim(),
      year,
    });
    navigate(`/books/${created.id}`);
  }

  return (
    <section>
      <h1>Add a New Book</h1>
      <form onSubmit={handleSubmit} className="book-form" noValidate>
        <label>
          Title
          <input {...field("title")} />
          {showError("title")}
        </label>
        <label>
          Author
          <input {...field("author")} />
          {showError("author")}
        </label>
        <label>
          Category
          <select {...field("category")}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Publication Year
          <input type="number" {...field("year")} />
          {showError("year")}
        </label>
        <label>
          Description
          <textarea rows={4} {...field("description")} />
          {showError("description")}
        </label>
        <button type="submit" disabled={invalid}>Add Book</button>{" "}
        <Link to="/catalogue">Cancel</Link>
      </form>
    </section>
  );
}