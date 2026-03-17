import React, { useState } from "react";
import "../styles/ProductCard.css";

export default function SingleProductCard({
  id,
  name,
  image,
  price,
  addToCart,
  removeFromCart,
}) {
  const [quantity, setQuantity] = useState(0);

  const handleAdd = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    addToCart({
  id,
  name,
  price,
  image
});
  };

  const handleRemove = () => {
    if (quantity > 0) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      removeFromCart(id);
    }
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />

      <h3 className="product-name">{name}</h3>
      <p className="product-price">₹{price}</p>

      <div className="product-buttons">
        {quantity === 0 ? (
          <button className="cart-button" onClick={handleAdd}>
            Add to Cart
          </button>
        ) : (
          <div className="quantity-controls">
            <button onClick={handleRemove}>-</button>
            <span>{quantity}</span>
            <button onClick={handleAdd}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}