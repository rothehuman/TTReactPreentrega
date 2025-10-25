import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function CartView() {
  const { cartItems, clearCart } = useContext(CartContext);
  
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Carrito de Compras</h1>
      {cartItems.length === 0 ? (
        <p>Tu carrito está vacío. ¡Es hora de comprar!</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>

          <hr />
          <h2>Total: ${total.toFixed(2)}</h2>
          
          <button onClick={clearCart} style={{ marginTop: '10px' }}>
            Vaciar Carrito
          </button>
        </>
      )}
    </div>
  );
}
export default CartView;