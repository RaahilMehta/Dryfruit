import React from "react";
import SingleProductCard from "../components/SingleProductCard";
import "../styles/products.css";
import { snacksProducts } from "../data/products/snacks";

export default function Snacks({ addToCart, removeFromCart }) {
  return (
    <section className="products-section">
      <h2 className="section-heading">Snacks</h2>

      <div className="products-grid">
        {snacksProducts.map((product) => (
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