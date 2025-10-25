import React, { useState, useEffect } from 'react';
import ItemList from '../ItemList/ItemList';

const API_ENDPOINT = 'https://68fc1d4496f6ff19b9f441ca.mockapi.io/api/productos';

function ItemListContainer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    fetch(API_ENDPOINT)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setError(null);
      })
      .catch(err => {
        setError('Error al cargar los productos.');
        console.error("Error al hacer fetch:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Cargando productos... ⏳</h2>;
  if (error) return <h2 style={{ color: 'red' }}>Error: {error}</h2>;

  // Renderiza el componente presentacional y le pasa el estado
  return (
    <section>
      <ItemList items={products} /> 
    </section>
  );
}
export default ItemListContainer;