import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Helper to safely extract numeric price
  const parsePrice = (priceInput) => {
    if (typeof priceInput === 'number') return priceInput;
    if (!priceInput) return 0;
    // Extract numbers from strings like "Rs. 300/-"
    const numericStr = String(priceInput).replace(/[^\d]/g, '');
    return numericStr ? parseInt(numericStr, 10) : 0;
  };

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id || item.name === product.name);
      
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id || item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { 
        ...product, 
        numericPrice: parsePrice(product.price || product.numericPrice), 
        quantity: 1 
      }];
    });
    
    // Automatically open cart when adding
    setIsCartOpen(true);
  };

  const removeFromCart = (identifier) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== identifier && item.name !== identifier));
  };

  const updateQuantity = (identifier, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(identifier);
      return;
    }
    
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === identifier || item.name === identifier
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const cartTotal = cartItems.reduce((total, item) => total + item.numericPrice * item.quantity, 0);

  const value = {
    cartItems,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleCart,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
