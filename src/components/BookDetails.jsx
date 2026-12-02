import { Link, useParams } from "react-router-dom";
import { useBooks } from "../context/BooksContext";
import Header from "./Header";

function BookDetails() {
  const { id } = useParams();
  const { books } = useBooks();
  const book = books.find((bookItem) => bookItem.id === Number(id));

  if (!book) {
    return (
      <>
        <Header />
        <main className="info-page">
          <h1>Book Not Found</h1>
          <p>The book you are looking for does not exist.</p>
          <Link className="detail-back-link" to="/">
            Back to books
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="book-detail-page">
        <Link className="detail-back-link" to="/">
          &larr; Back to books
        </Link>
        <article className="book-detail-card">
          <div className="book-detail-cover-wrap">
            <img
              className="book-detail-cover"
              src={book.coverimagesrc}
              alt={`Cover of ${book.title}`}
            />
          </div>
          <div className="book-detail-content">
            <h1>{book.title}</h1>
            <p className="book-detail-author">by {book.author}</p>
            <p className="book-detail-description">{book.description}</p>
            <dl className="book-detail-meta">
              <div>
                <dt>Published</dt>
                <dd>{book.publishedDate}</dd>
              </div>
              <div>
                <dt>Pages</dt>
                <dd>{book.pages}</dd>
              </div>
            </dl>
          </div>
        </article>
      </main>
    </>
  );
}

export default BookDetails;
