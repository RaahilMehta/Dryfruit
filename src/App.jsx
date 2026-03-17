import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Contact from "./components/Contact";
import CartDrawer from "./components/CartDrawer";

import SeedsAndBerries from "./data/SeedsAndBerries";
import DryfruitsAndNuts from "./data/DryfruitsAndNuts";
import Mixes from "./data/Mixes";
import Snacks from "./data/Snacks";
import Gifting from "./data/Gifting";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ➕ Add / increment
  const addToCart = (product, change = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        const newQty = existing.quantity + change;

        if (newQty <= 0) {
          return prev.filter((item) => item.id !== product.id);
        }

        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: newQty }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // ➖ Decrement
  const decrementItem = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // 🗑 Remove completely
  const removeItemCompletely = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="font-sans">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        addToCart={addToCart}
        removeFromCart={decrementItem}
        removeItemCompletely={removeItemCompletely}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Products
                cart={cart}
                addToCart={addToCart}
                removeFromCart={decrementItem}
              />
              <About />
              <Footer />
            </>
          }
        />

        <Route path="/contact" element={<Contact />} />

        <Route
          path="/seeds-and-berries"
          element={
            <SeedsAndBerries
              cart={cart}
              addToCart={addToCart}
              removeFromCart={decrementItem}
            />
          }
        />

        <Route
          path="/dryfruits-and-nuts"
          element={
            <DryfruitsAndNuts
              cart={cart}
              addToCart={addToCart}
              removeFromCart={decrementItem}
            />
          }
        />

        <Route
          path="/mixes"
          element={
            <Mixes
              cart={cart}
              addToCart={addToCart}
              removeFromCart={decrementItem}
            />
          }
        />

        <Route
          path="/snacks"
          element={
            <Snacks
              cart={cart}
              addToCart={addToCart}
              removeFromCart={decrementItem}
            />
          }
        />

        <Route
          path="/gifting"
          element={
            <Gifting
              cart={cart}
              addToCart={addToCart}
              removeFromCart={decrementItem}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;