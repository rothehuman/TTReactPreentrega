import React, { createContext, useState } from 'react';


export const CartContext = createContext();


export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  
  const addProduct = (product) => {
    const newItem = {
      ...product,
      price: parseFloat(product.price),
    };
    setCartItems(prevItems => [...prevItems, newItem]);
    console.log(`Producto agregado al Context: ${product.name}`);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const value = { 
    cartItems, 
    addProduct, 
    clearCart,
    cartCount: cartItems.length,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}