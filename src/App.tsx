import { useEffect } from "react";
import { useLibrary } from "./store/library";

export default function App() {
  const { books, status, load } = useLibrary();

  useEffect(() => {
    void load();
  }, [load]);

  if (status === "loading") return <p role="status">Loading books...</p>;

  if (status === "failed") {
    return (
      <main>
        <p role="alert">Could not load the catalogue.</p>
        <button onClick={load}>Try again</button>
      </main>
    );
  }

  return (
    <main>
      <h1>BookShelf</h1>
      <p>{books.length} books</p>
      {books.length === 0 && <p>The catalogue is empty.</p>}

      <ul>
        {books.map((b) => (
          <li key={b.id}>
            <h2>{b.title}</h2>
            <p>
              <strong>Author:</strong> {b.author} | <strong>Year:</strong>{" "}
              {b.year} | <strong>Category:</strong> {b.category}
            </p>
            <p>{b.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
