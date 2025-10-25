import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

function Item({ product }) {
  const { addProduct } = useContext(CartContext);

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', width: '280px' }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
        <h3>{product.name}</h3>
      </Link>

      <p>Precio: ${parseFloat(product.price).toFixed(2)}</p>
      
      <button onClick={() => addProduct(product)}>
        Agregar al Carrito
      </button>
    </div>
  );
}
export default Item;