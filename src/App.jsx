import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';
import Nav from './components/Nav/Nav';
import Footer from './components/Footer/Footer';

import ItemListContainer from './components/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer';

import CartView from './views/CartView';
import Login from './views/Login'; 

import RutaProtegida from './components/RutaProtegida';

function App() {
  // Simulación de Autenticación
  const [isAuthenticated, setIsAuthenticated] = useState(false); 

  return (
    <div className="app-container">
      <Header />
      <Nav />
      
      <main className="main-content">
        <Routes>
          <Route path="/shop" element={<ItemListContainer />} /> 
          <Route path="/" element={<ItemListContainer />} /> 

          <Route path="/product/:id" element={<ItemDetailContainer />} /> 
          

          <Route path="/login" element={<Login onAuth={() => setIsAuthenticated(true)} />} />
          <Route path="/about" element={<h1>Acerca de Opal Beauty</h1>} />
          
          {/* Ruta protegida */}
          <Route 
            path="/cart" 
            element={
              <RutaProtegida isAuthenticated={isAuthenticated}>
                <CartView /> 
              </RutaProtegida>
            } 
          />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}
export default App;