import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Contact from "./components/Contact";

import SeedsAndBerries from "./data/SeedsAndBerries";
import DryfruitsAndNuts from "./data/DryfruitsAndNuts";
import Mixes from "./data/Mixes";
import Snacks from "./data/Snacks";
import Gifting from "./data/Gifting";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
  setCart((prev) => {
    const existing = prev.find((item) => item.id === product.id);

    if (existing) {
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prev, { ...product, quantity: 1 }];
  });
};

  const removeFromCart = (id) => {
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


  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="font-sans">
      <Navbar cartCount={cartCount} />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Products
                cart={cart}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
              />
              <About />
              <Footer />
            </>
          }
        />

        {/* Category Pages */}
        <Route
          path="/seeds-and-berries"
          element={
            <SeedsAndBerries
              cart={cart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route
          path="/dryfruits-and-nuts"
          element={
            <DryfruitsAndNuts
              cart={cart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route
          path="/mixes"
          element={
            <Mixes
              cart={cart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route
          path="/snacks"
          element={
            <Snacks
              cart={cart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route
          path="/gifting"
          element={
            <Gifting
              cart={cart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;