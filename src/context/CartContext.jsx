import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({});

  const addProduct = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: { ...product, quantity: 1 },
    }));
  };

  const increase = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: { ...prev[id], quantity: prev[id].quantity + 1 },
    }));
  };

  const decrease = (id) => {
    setCart((prev) => {
      if (prev[id].quantity === 1) {
        const newCart = { ...prev };
        delete newCart[id];
        return newCart;
      }
      return {
        ...prev,
        [id]: { ...prev[id], quantity: prev[id].quantity - 1 },
      };
    });
  };

  return (
    <CartContext.Provider value={{ cart, addProduct, increase, decrease }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);