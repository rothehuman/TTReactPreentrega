import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

function Nav() {
  const { cartCount } = useContext(CartContext);
  
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-around', padding: '15px', backgroundColor: '#f4f4f4' }}>
      <Link to="/">Inicio</Link>
      <Link to="/shop">Tienda</Link>
      <Link to="/about">Nosotros</Link>
      
      <Link to="/cart">Carrito ({cartCount})</Link> 
    </nav>
  );
}
export default Nav;