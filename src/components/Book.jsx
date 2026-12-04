import DetailButton from "./detailButton";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../ultis/cartSlice.js";

function Book({ bookDetails }) {
  const dispatch = useDispatch();
  const isInCart = useSelector((state) =>
    state.cart.cartItems.some((item) => item.id === bookDetails.id),
  );

  function handleAddToCart() {
    dispatch(addToCart(bookDetails));
  }

  return (
    <article className="book-card">
      <div className="book-title-wrap">
        <h2 className="book-title">{bookDetails.title}</h2>
      </div>
      <div className="book-cover-wrap">
        <img
          className="book-cover"
          src={bookDetails.coverimagesrc}
          alt={`Cover of ${bookDetails.title}`}
        />
      </div>
      <p className="book-author">{bookDetails.author}</p>
      <p className="book-description">{bookDetails.description}</p>
      <p className="book-price">₹{Number(bookDetails.price).toFixed(2)}</p>

      <DetailButton bookDetails={bookDetails} />
      <button
        className={`add-to-cart-button${isInCart ? " is-added" : ""}`}
        onClick={handleAddToCart}
        aria-live="polite"
      >
        {isInCart ? "✓ Added to Cart" : "Add to Cart"}
      </button>
    </article>    
  );
}

export default Book;
