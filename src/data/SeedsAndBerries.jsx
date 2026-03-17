import React from "react";
import SingleProductCard from "../components/SingleProductCard";
import { seedsProducts } from "../data/products/seeds";
import { berriesProducts } from "../data/products/berries";

export default function SeedsAndBerries({ addToCart, removeFromCart }) {

  const products = [...seedsProducts, ...berriesProducts];

  return (
    <section className="products-section">

      <h2 className="section-heading">Seeds & Berries</h2>

      <div className="products-grid">

        {products.map((item) => (
          <SingleProductCard
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        ))}

      </div>

    </section>
  );
}