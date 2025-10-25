import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

function ItemDetail({ product }) {
  const { addProduct } = useContext(CartContext);

  return (
    <div style={{ padding: '30px', border: '1px solid #ddd' }}>
      <h1>{product.name}</h1>
      <p>ID: {product.id}</p>
      <img src={product.imageURL} alt={product.name} style={{ maxWidth: '300px' }} />
      <p>
        **Descripción:** {product.description}
      </p>
      <h2>Precio: ${parseFloat(product.price).toFixed(2)}</h2>
      
      <button onClick={() => addProduct(product)}>
        Añadir al Carrito
      </button>
    </div>
  );
}
export default ItemDetail;