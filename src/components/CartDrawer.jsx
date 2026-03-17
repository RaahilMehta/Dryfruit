import "../styles/cartDrawer.css";
import { X, Trash2 } from "lucide-react";

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  addToCart,
  removeFromCart,
  removeItemCompletely,   // 👈 add this
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? "open" : ""}`}>

        {/* Header */}
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="cart-body">
          {cart.length === 0 ? (
            <p className="empty">Cart is empty</p>
          ) : (
            cart.map((item) => (
              <div className="drawer-item" key={item.id}>

                {/* Image */}
                <img src={item.image} alt={item.name} />

                {/* Content */}
                <div className="item-content">

                  {/* Top row */}
                  <div className="item-top">
                    <h4>{item.name}</h4>

                    <button
  className="delete-btn"
  onClick={() => removeItemCompletely(item.id)}
>
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Price */}
                  <p className="item-price">₹{item.price}</p>

                  {/* Bottom row */}
                  <div className="item-bottom">

                    <div className="qty-controls">
                      <button onClick={() => addToCart(item, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => addToCart(item, 1)}>+</button>
                    </div>

                    <span className="item-total">
                      ₹{item.price * item.quantity}
                    </span>

                  </div>

                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="cart-footer">
          <div className="total-row">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            className="checkout-btn"
            disabled={cart.length === 0}
          >
            Checkout
          </button>
        </div>

      </div>
    </>
  );
}