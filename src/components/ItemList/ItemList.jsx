import React from 'react';
import Item from '../Item/Item';

function ItemList({ items }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px' }}>
      {items.map(product => (
        <Item key={product.id} product={product} />
      ))}
    </div>
  );
}
export default ItemList;