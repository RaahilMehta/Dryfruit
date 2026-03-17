import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  // Load from localStorage
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Add / Increment / Decrement
  const addToCart = (product, change = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.name === product.name
      );

      if (existing) {
        const newQty = existing.quantity + change;

        // Remove if quantity becomes 0
        if (newQty <= 0) {
          return prevCart.filter(
            (item) => item.name !== product.name
          );
        }

        return prevCart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: newQty }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // ✅ Cleaner API
  const increment = (product) => addToCart(product, 1);
  const decrement = (product) => addToCart(product, -1);

  // ✅ Remove item completely
  const removeFromCart = (name) => {
    setCart((prev) => prev.filter((item) => item.name !== name));
  };

  // ✅ Clear cart
  const clearCart = () => setCart([]);

  // ✅ Totals
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ Persist cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increment,
        decrement,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}