import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ItemDetail from '../ItemDetail/ItemDetail';

const API_ENDPOINT = 'https://68fc1d4496f6ff19b9f441ca.mockapi.io/api/productos';

function ItemDetailContainer() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_ENDPOINT}/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Producto no encontrado');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setError(null);
      })
      .catch(err => {
        setError('No se pudo cargar el detalle del producto.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>Cargando detalle del producto... 🧖‍♀️</h2>;
  if (error || !product) return <h2 style={{ color: 'red' }}>{error || "Detalle no disponible."}</h2>;

  return (
    <ItemDetail product={product} />
  );
}
export default ItemDetailContainer;