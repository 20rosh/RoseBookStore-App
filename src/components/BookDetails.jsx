import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useBooks } from "../context/BooksContext";
import { addToCart } from "../ultis/cartSlice.js";

function BookDetails() {
  const { id } = useParams();
  const { books } = useBooks();
  const book = books.find((bookItem) => bookItem.id === Number(id));
  const dispatch = useDispatch();
  const isInCart = useSelector((state) =>
    state.cart.cartItems.some((item) => item.id === book?.id),
  );

  if (!book) {
    return (
      <>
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
            <p className="book-detail-author" > - {book.author}</p>
            <p className="book-detail-category"><span className="spanHeader">Category:</span> {book.category}</p>
            <p className="book-detail-genre"><span className="spanHeader">Genre:</span> {book.genres.join(", ")}</p>
            <p className="book-detail-description">{book.description}</p>
            <p className="book-price"><span className="spanHeader">Price:</span> ₹{book.price.toFixed(2)}</p>
            <dl className="book-detail-meta">
              <div>
                <span className="spanHeader">Published</span>
                <dd>{book.publishedDate}</dd>
              </div>
              <div>
                <span className="spanHeader">Pages</span>
                <dd>{book.pages}</dd>
              </div>
            </dl>
            <button
              className={`add-to-cart-button${isInCart ? " is-added" : ""}`}
              onClick={() => dispatch(addToCart(book))}
              aria-live="polite"
            >
              {isInCart ? "✓ Already in Cart" : "Add to Cart"}
            </button>
          </div>
        </article>
      </main>
    </>
  );
}

export default BookDetails;
