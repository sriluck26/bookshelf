import { Link } from "react-router-dom";
import type { Book } from "../types/book";
import "./BookCard.css";

export default function BookCard({ book }: { book: Book }) {
  return (
    <article className="card">
      <div aria-hidden="true" className={"cover c" + (book.id % 5)}>
        <span>{book.year}</span>
        <b>❧</b>
      </div>

      <div className="card-body">
        <small>{book.category}</small>
        <h2>
          <Link to={"/books/" + book.id}>{book.title}</Link>
        </h2>
        <p className="author">{book.author}</p>
      </div>
    </article>
  );
}