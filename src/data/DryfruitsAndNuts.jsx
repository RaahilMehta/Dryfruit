import React from "react";
import SingleProductCard from "../components/SingleProductCard";
import { nutsProducts } from "../data/products/nuts";

export default function DryfruitsAndNuts({ addToCart, removeFromCart }) {

  return (
    <section className="products-section">

      <h2 className="section-heading">Dryfruits & Nuts</h2>

      <div className="products-grid">

        {nutsProducts.map((item) => (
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