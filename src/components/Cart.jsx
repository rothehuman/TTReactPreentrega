function Cart({ items }) {
  return (
    <aside style={{ border: '2px solid pink', padding: '15px', height: 'fit-content' }}>
      <h2>Tu Carrito</h2>
      {items.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <ul>
          {items.map((item, index) => (

            <li key={index}>
              {item.name} - ${parseFloat(item.price).toFixed(2)}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
export default Cart;