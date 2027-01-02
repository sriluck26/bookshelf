import BookCard from "../components/BookCard";
import { useLibrary } from "../store/library";

export default function MyLoansPage() {
  const { books, loans, user, status } = useLibrary();
  if (status !== "ready") return <p role="status">Books are not available yet.</p>;

  const myBooks = books.filter((b) =>
    loans.some((l) => l.bookId === b.id && l.username === user?.username)
  );

  return (
    <section>
      <h1>My Loans</h1>
      {myBooks.length === 0 ? (
        <p>You have no borrowed books.</p>
      ) : (
        <div className="grid">
          {myBooks.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      )}
    </section>
  );
}