import "../styles/cart.css";

export default function Cart({ cart, addToCart, removeFromCart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h2>Your Shopping Cart</h2>

      <div className="cart-container">

        {/* Left side - Cart items */}
        <div className="cart-items">

          {cart.length > 0 ? (
            cart.map((item) => (

              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="item-info">
                  <h3>{item.name}</h3>

                  <p>₹{item.price}</p>

                  <div className="cart-qty">
                    <button onClick={() => removeFromCart(item.id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => addToCart(item)}>
                      +
                    </button>
                  </div>

                </div>

                <p className="item-total">
                  ₹{item.price * item.quantity}
                </p>

              </div>

            ))
          ) : (
            <p>Your cart is empty.</p>
          )}

        </div>

        {/* Right side - Order summary */}
        <div className="cart-summary">

          <h3>Order Summary</h3>

          <p>Total Items: {totalItems}</p>

          <p>
            Total Price: <strong>₹{total}</strong>
          </p>

          <button className="checkout-btn">
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>
  );
}