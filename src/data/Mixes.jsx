import React from "react";
import SingleProductCard from "../components/SingleProductCard";
import "../styles/products.css";
import { mixesProducts } from "../data/products/mixes";

export default function Mixes({ addToCart, removeFromCart }) {
  return (
    <section className="products-section">

      <h2 className="section-heading">Mixes</h2>

      <div className="products-grid">

        {mixesProducts.map((product) => (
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