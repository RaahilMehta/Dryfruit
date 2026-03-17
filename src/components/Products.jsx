import ProductCard from "./ProductCard";
import "../styles/products.css";
import { categories } from "../data/categories";

export default function Products({ cart, addToCart, removeFromCart }) {
  return (
    <section id="products" className="products-section">

      <h2 className="section-heading">Our Categories</h2>

      <div className="products-grid">
        {categories.map((item) => (
          <ProductCard
            key={item.id}
            {...item}
            cart={cart}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        ))}
      </div>

      <div className="news-banner">
        <p>🚚 Free Pan India Delivery!</p>
      </div>

    </section>
  );
}