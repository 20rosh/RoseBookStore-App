import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart } from "../ultis/cartSlice.js";
import CartItem from "./CartItem.jsx";

function CartPage() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const total = cartItems.reduce(
    (sum, book) => sum + Number(book.price || 0) * book.quantity,
    0,
  );
  const itemCount = cartItems.reduce((sum, book) => sum + book.quantity, 0);

  return (
    <main className="cart-page">
      <h1 className="page-title">Your Cart ({itemCount})</h1>
      {cartItems.length === 0 ? (
        <section className="cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/">Browse books</Link>
        </section>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((book) => (
              <CartItem book={book} key={book.id} />
            ))}
          </div>
          <div className="cart-summary">
            <strong>Total: ₹{Number(total).toFixed(2)}</strong>
            <button onClick={() => dispatch(clearCart())}>Clear cart</button>
          </div>
        </>
      )}
    </main>
  );
}

export default CartPage;
