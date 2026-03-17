import React from "react";
import SingleProductCard from "../components/SingleProductCard";
import "../styles/products.css";
import { giftingProducts } from "../data/products/gifting";

export default function Gifting({ addToCart, removeFromCart }) {

  return (
    <section className="products-section">

      <h2 className="section-heading">Gifting</h2>

      <div className="products-grid">

        {giftingProducts.map((product) => (
          <SingleProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            image={product.image}
            price={product.price}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        ))}

      </div>

    </section>
  );
}