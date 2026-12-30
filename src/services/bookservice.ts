import { type Book} from "../types/book";


export async function getBooks(): Promise<Book[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/books.json`);
  
  if (!response.ok) {
    throw new Error(
      "Could not load the catalogue. Check your connection and try again."
    );
  }

  const data: Book[] = await response.json();
  
  if (!Array.isArray(data)) {
    throw new Error("Expected a list of books.");
  }

  return data;
}
