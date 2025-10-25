import React from 'react';

function Login({ onAuth }) {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Iniciar Sesión en Opal Beauty</h1>
      <p>Página requerida para acceder al carrito (Ruta Protegida).</p>
      
      <button 
        onClick={onAuth} 
        style={{ padding: '10px', marginTop: '15px' }}
      >
        Simular Inicio de Sesión
      </button>
    </div>
  );
}

export default Login;