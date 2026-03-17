import "../styles/cart.css";
import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
export default function Cart({ cart, addToCart, removeFromCart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // ✅ Empty cart UI
  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <h2>Your cart is empty</h2>
        <Link to="/" className="continue-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <h2>Your Shopping Cart</h2>

      <div className="cart-container">

        {/* LEFT SIDE */}
        <div className="cart-items">

          {cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="item-details">

  <button
    className="delete-btn"
    onClick={() => removeFromCart(item.id)}
  >
    <Trash2 size={16} />
  </button>

  <h3>{item.name}</h3>

  <p className="price">₹{item.price}</p>

  <div className="qty-controls">
    <button onClick={() => addToCart(item, -1)}>-</button>
    <span>{item.quantity}</span>
    <button onClick={() => addToCart(item, 1)}>+</button>
  </div>

</div>

              <div className="item-total">
                ₹{item.price * item.quantity}
              </div>

            </div>

          ))}

        </div>

        {/* RIGHT SIDE */}
        <div className="cart-summary">

          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{total}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            className="checkout-btn"
            disabled={totalItems === 0}
          >
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>
  );
}