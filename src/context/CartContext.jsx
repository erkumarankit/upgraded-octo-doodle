import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const addToCart = (course) => {
    setItems((current) => {
      if (current.some((item) => item.id === course.id)) {
        return current;
      }
      return [...current, { ...course, quantity: 1 }];
    });
  };

  const removeFromCart = (courseId) => {
    setItems((current) => current.filter((item) => item.id !== courseId));
  };

  const clearCart = () => setItems([]);

  const cartTotals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    return {
      subtotal,
      tax,
      total
    };
  }, [items]);

  const value = {
    items,
    addToCart,
    removeFromCart,
    clearCart,
    cartCount: items.length,
    ...cartTotals
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
};
