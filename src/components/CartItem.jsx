import { useDispatch } from "react-redux";
import {
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "../ultis/cartSlice.js";

function CartItem({ book }) {
  const dispatch = useDispatch();
  const price = Number(book.price || 0);

  return (
    <article className="cart-item">
      <img src={book.coverimagesrc} alt={`Cover of ${book.title}`} />
      <div className="cart-item-details">
        <h2>{book.title}</h2>
        <p>by {book.author}</p>
        <p className="cart-item-description">{book.description}</p>
        <strong>₹{price.toFixed(2)} each</strong>
        <div className="cart-quantity" aria-label={`Quantity for ${book.title}`}>
          <button
            onClick={() => dispatch(decrementQuantity(book.id))}
            disabled={book.quantity <= 1}
            aria-label={`Decrease ${book.title} quantity`}
          >
            −
          </button>
          <span>{book.quantity}</span>
          <button
            onClick={() => dispatch(incrementQuantity(book.id))}
            aria-label={`Increase ${book.title} quantity`}
          >
            +
          </button>
          <strong className="cart-line-total">
            ₹{(price * book.quantity).toFixed(2)}
          </strong>
        </div>
      </div>
      <button
        className="cart-remove-button"
        onClick={() => dispatch(removeFromCart(book.id))}
        aria-label={`Remove ${book.title} from cart`}
      >
        Remove
      </button>
    </article>
  );
}

export default CartItem;
