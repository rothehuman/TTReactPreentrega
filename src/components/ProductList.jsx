import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function ProductList({ products }) {
  const { addProduct } = useContext(CartContext); 

  return (
    <section>
      <h2>Nuestros Productos Opal Beauty</h2>
      {products.map(product => (
        <div 
          key={product.id} 
          style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', width: '250px' }}
        >
          <Link to={`/product/${product.id}`}>
            <h3>{product.name}</h3>
          </Link>

          <p>
            Precio: ${parseFloat(product.price).toFixed(2)}
          </p>
          
          <button onClick={() => addProduct(product)}>
            Agregar al Carrito
          </button>
        </div>
      ))}
    </section>
  );
}
export default ProductList;