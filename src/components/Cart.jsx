import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function CartLink() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link className="cart-link" to="/cart">
      Cart ({itemCount})
    </Link>
  );
}

export default CartLink;
